/* THE HARVEST (HARVEST ONE, 12/15/26; VAMILY rule 648, ask row 1184; with rules 388, 522 and 646).
   PAOLO 12/15: 'anytime you kill anything that's living maybe at the end screen like there's [loot] and there's camp and like maybe
   there could be like a harvest meat button... we have to show a little like harvesting meat some love real... make it awesome and
   don't give me ugly ass UI... make it work UI UI UI'. Record: records/BOHEMIA_HARVEST_ONE_THE_HARVEST_12_15_26.md.
   ON THE END SCREEN, ON ITS OWN (slices/BOHEMIA_SPOILS_SCREEN.html, the phone upright):
     H1 THE BUTTON ONLY WHEN SOMETHING LIVING DIED: two hogs dead: HARVEST stands beside LOOT ALL with its minutes; only machines and
        kids dead (the bestiary's no_meat): no HARVEST; the hogs but the fight lost: no HARVEST; a hog that ran (not dead): no HARVEST
     H2 THE SCENE PLAYS ON THE BEAT: a tap opens the tape; the five steps bleed, open, skin, quarter, cool, each on its own beat
        (two beats, 1,000 ms apart within 350), the frame drawn (frames, not one colour), each step said by one of his men from the
        words file; no SKIP the first time; once the map has kept a harvest, SKIP stands and ends it
     H3 FOOD WITH A SPOIL CLOCK: when it ends YOUR STASH shows the cuts with their clock (HARVEST TWO: each its own, what the card said:
        a day in bags in the shade, less for the hours in the heat, more on the twine, days salted) and
        the hide, HARVEST stays where it stood, HARVESTED, and the strip says the minutes
     H4 NOTHING IS WRITTEN ON THE END SCREEN (rule 646): every game key byte for byte the same before the tap and after the harvest
     H5 THE DEAD MEN (rule 388): a man dead: 'And them?' from a face (HARVEST THREE: on the card, before he commits); THEM TOO puts the
        sacks in, some men refuse in their words; LEAVE THEM puts none
   IN THE GAME (his late save, the phone upright, a hog fight off the town, won, HARVEST tapped where it is drawn):
     H6 AT THE MAP: after LEAVE and the fight's one commit, the stash holds the cuts (each a day on its clock) and the hide, the
        clock moved the fight's hour and the harvest's minutes, and the kill is gone from the map
     H7 A REFRESH BEFORE THE MAP: the same harvest, the page closed on the end screen and opened again: no cut in the stash, the clock
        where it was, the fight handed again
     R  nothing threw
   PLANTED (--plant=X, each must turn its leg red): button (a machine counts as living: H1), scene (the tape ends at once: H2),
   save (the screen writes the bag as it ends: H4), clock (the map ignores the harvest: H6).
   node gates/the_harvest_gate.js [--plant=button|scene|save|clock] [--bench]   (about three minutes; --bench: H1 to H5 only) */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PLANT = ((process.argv.find(a => a.startsWith('--plant=')) || '').split('=')[1]) || '';
const BENCH = process.argv.includes('--bench');
let pass = 0, fail = 0; const errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 600) + ']' : '')); }
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(every || 200); } return null; }
const BOOT = () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^boh/i.test(k)) o[k] = localStorage.getItem(k); } return o; };

async function bench() {
  const d = await D.open({ file: 'BOHEMIA_SPOILS_SCREEN.html', bare: true, profile: 'phone_portrait' });
  const p = d.page; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await p.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.ready && BohemiaSpoilsScreen.state.fight && window.__HARVEST && __HARVEST.data, null, { timeout: 60000 });
    await p.evaluate(() => { try { localStorage.removeItem('bohemia.carcass.v2'); localStorage.removeItem('bohemia.bag.v1'); } catch (e) {} });
    if (PLANT === 'button') await p.evaluate(() => { const P0 = BohemiaHarvest.plan; BohemiaHarvest.plan = function (b, C, H, x) { const r = P0.call(this, b, C, H, x); r.living = true; return r; }; });
    if (PLANT === 'scene') await p.evaluate(() => { BohemiaHarvestScene.play = function (cv, o) { setTimeout(function () { if (o.onDone) o.onDone(); }, 10); return { stop() {}, skip() {}, state() { return { frames: 0, stepAt: [] }; } }; }; });
    if (PLANT === 'save') await p.evaluate(() => { const F0 = BohemiaHarvest.fit; BohemiaHarvest.fit = function (P, room, people) { const r = F0.call(this, P, room, people); try { localStorage.setItem('bohemia.bag.v1', JSON.stringify([{ id: 'meat', kind: 'meat', planted: true }])); } catch (e) {} return r; }; });
    const OPEN = (o) => p.evaluate((o) => { const F = JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE)); F.spoils.recap.head = ''; F.spoils.recap.call = null; F.result = o.lost ? 'lost' : 'won';
      F.spoils.bodies = o.bodies; BohemiaSpoilsScreen.open({ fight: F, seed: 9, seq: Date.now() + Math.floor(Math.random() * 1000) }); }, o);
    const BTN = () => p.evaluate(() => { const b = document.getElementById('harvest'), r = b.getBoundingClientRect(); return { shown: !b.hidden && getComputedStyle(b).display !== 'none' && r.width > 40, text: b.textContent, min: b.dataset.min | 0, w: Math.round(r.width), h: Math.round(r.height),
      next: (b.previousElementSibling || {}).id || null }; });
    const HOG = { kind: 'feral_hog', beast: true, dead: true, name: 'HOG' };
    await OPEN({ bodies: [HOG, HOG] }); await wait(900); const b1 = await BTN();
    await OPEN({ bodies: [{ kind: 'oo_patrol', dead: true, machine: true }, { kind: 'kids_horn', dead: true }] }); await wait(600); const b2 = await BTN();
    await OPEN({ bodies: [HOG, HOG], lost: true }); await wait(600); const b3 = await BTN();
    await OPEN({ bodies: [{ kind: 'feral_hog', beast: true, dead: false, fled: true }] }); await wait(600); const b4 = await BTN();
    ok('H1 THE BUTTON ONLY WHEN SOMETHING LIVING DIED: two hogs ' + JSON.stringify(b1) + '; machines and kids ' + b2.shown + '; lost ' + b3.shown + '; a hog that ran ' + b4.shown,
      b1.shown && b1.min > 0 && /HARVEST/.test(b1.text) && b1.next === 'lootrow' && b1.h >= 44 && !b2.shown && !b3.shown && !b4.shown);
    /* H2 to H4: two hogs, the first harvest ever */
    await OPEN({ bodies: [HOG, HOG] });
    await waitFor(() => p.evaluate(() => document.documentElement.classList.contains('sp-live')), 8000);
    await waitFor(() => p.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return !!(h.beast && (h.beast.src || h.beast.from === null)); }), 3000);
    const keys0 = await p.evaluate(BOOT);
    await p.click('#harvest'); await wait(500);
    await p.click('#hvgo');   /* HARVEST TWO (rule 655(e)): the card first, START plays the tape */
    await wait(600);
    const ov = await p.evaluate(() => ({ open: !document.getElementById('hv').hidden, skip: !document.getElementById('hvskip').hidden }));
    const pix = [];
    for (let i = 0; i < 3; i++) { await wait(900); pix.push(await p.evaluate(() => { const c = document.getElementById('hvcv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let mn = 999, mx = 0, h = 0; for (let k = 0; k < d.length; k += 16) { const v = d[k] + d[k + 1] + d[k + 2]; if (v < mn) mn = v; if (v > mx) mx = v; h = (h * 31 + v) >>> 0; } return [mn, mx, h]; })); }
    await waitFor(() => p.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 12000);
    const st = await p.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return { done: h.done, said: h.said, scene: h.scene, mins: h.mins, items: h.items, fit: h.fit,
      words: __HARVEST.data.words, tiles: [...document.querySelectorAll('#stash .slot.hv')].map(t => ({ hv: t.dataset.hv, fresh: +t.dataset.fresh || 0, text: t.textContent, shown: getComputedStyle(t).display !== 'none' })),
      btn: { text: document.getElementById('harvest').textContent, done: document.getElementById('harvest').classList.contains('done'), next: (document.getElementById('harvest').previousElementSibling || {}).id },
      strip: document.getElementById('said').textContent, keep: (function () { const k = __HARVEST.carcass.meat_stash.keep_h; return (k && k.value != null ? k.value : k) * 60; })(), keeps: (h.work && h.work.keeps) || [], hours: BohemiaSpoilsScreen.hours(h.mins) }; });
    const steps = ['bleed', 'open', 'skin', 'quarter', 'cool'], at = (st.scene && st.scene.stepAt) || [];
    const onBeat = at.length === 5 && at.every((t, i) => Math.abs(t - i * 1000) <= 350);
    const lines = steps.map(s => st.words['say_' + s]), saidOk = lines.every(l => st.said.some(x => x.line === l)) && st.said.every(x => x.who && x.who !== '');
    const moved = pix.length === 3 && pix.every(q => q[1] - q[0] > 60) && new Set(pix.map(q => q[2])).size === 3;
    ok('H2 THE SCENE PLAYS ON THE BEAT: the tape ' + (ov.open ? 'open' : 'NOT OPEN') + ', SKIP ' + (ov.skip ? 'SHOWN THE FIRST TIME' : 'hidden the first time') + '; the steps at ' + JSON.stringify(at) + ' ms; ' + (st.scene ? st.scene.frames : 0) + ' frames; the picture ' + JSON.stringify(pix.map(q => q[1] - q[0])) + '; the men said ' + st.said.length,
      ov.open && !ov.skip && onBeat && (st.scene && st.scene.frames >= 30) && moved && saidOk);
    const cuts = st.tiles.filter(t => t.hv === 'meat:meat'), hides = st.tiles.filter(t => t.hv === 'hide');
    ok('H3 FOOD WITH A SPOIL CLOCK: ' + cuts.length + ' cuts (' + cuts.map(c => c.fresh + ' min ' + c.text).join(', ') + ', a day is ' + st.keep + '), ' + hides.length + ' hide; HARVEST ' + JSON.stringify(st.btn) + '; the strip "' + st.strip + '"',
      st.done && cuts.length >= 1 && cuts.every((c, i) => c.fresh === st.keeps[i] && c.fresh > 0 && c.shown && /\d+H/.test(c.text)) && hides.length >= 1 && st.btn.done && /HARVESTED/.test(st.btn.text) && st.btn.next === 'lootrow' && st.strip.indexOf(st.hours) >= 0);
    const keys1 = await p.evaluate(BOOT), diff = Object.keys(Object.assign({}, keys0, keys1)).filter(k => keys0[k] !== keys1[k]);
    ok('H4 NOTHING IS WRITTEN ON THE END SCREEN: ' + Object.keys(keys0).length + ' game keys before, ' + (diff.length ? 'CHANGED ' + diff.join(', ') : 'the same after'), diff.length === 0);
    /* SKIP once the map has kept a harvest */
    await p.evaluate(() => localStorage.setItem('bohemia.carcass.v2', JSON.stringify({ v: 2, seed: null, n: 0, list: [], told: { harvest: 1 } })));
    await OPEN({ bodies: [HOG] }); await waitFor(() => p.evaluate(() => document.documentElement.classList.contains('sp-live')), 8000); await wait(400);
    await p.click('#harvest'); await wait(500); await p.click('#hvgo'); await wait(700);
    const sk = await p.evaluate(() => !document.getElementById('hvskip').hidden);
    if (sk) await p.click('#hvskip');
    const skipped = await waitFor(() => p.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return h.done && h.scene && h.scene.skipped; }), 3000);
    ok('H2b SKIP ONCE HE HAS SEEN ONE: SKIP ' + (sk ? 'stands' : 'MISSING') + ', the tape ' + (skipped ? 'ended at the tap' : 'DID NOT END'), sk && !!skipped);
    /* H5 the dead men */
    await p.evaluate(() => localStorage.removeItem('bohemia.carcass.v2'));
    const MAN = { kind: 'thug', dead: true, name: 'THUG' };
    /* HARVEST THREE 12/15 (ask row 1218): the quiet ask moved onto the card, before he commits (rule 655(e)): his man asks 'And them?'
       with his face on the card, THEM TOO / LEAVE THEM are the card's, the hours are said with them; the tape plays the answer */
    const people = async (take) => { await OPEN({ bodies: [HOG, MAN] }); await waitFor(() => p.evaluate(() => document.documentElement.classList.contains('sp-live')), 8000); await wait(400);
      await p.click('#harvest'); await wait(500);
      const asked = await waitFor(() => p.evaluate(() => !document.getElementById('hvcsay').hidden && document.getElementById('hvcline').textContent), 9000);
      await p.click(take ? '#hvthem' : '#hvthemleave'); await wait(300); await p.click('#hvgo');
      await waitFor(() => p.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 14000);
      return p.evaluate((a) => { const h = BohemiaSpoilsScreen.harvestState(); return { asked: a, people: h.people, sacks: h.fit && h.fit.sacks, said: h.said.slice(-3), out: BohemiaSpoilsScreen.harvestOut(), face: !!document.querySelector('#hvcsay canvas') && !!document.querySelector('#hvsay canvas') }; }, asked); };
    const t1 = await people(true), t2 = await people(false);
    ok('H5 THE DEAD MEN: asked "' + t1.asked + '"; THEM TOO: ' + t1.sacks + ' sack(s), said ' + JSON.stringify(t1.said.map(s => s.who + ': ' + s.line)) + '; LEAVE THEM: ' + t2.sacks + ' sack(s), "' + (t2.said[t2.said.length - 1] || {}).line + '"',
      t1.asked === 'And them?' && t1.people === true && t1.sacks >= 1 && t1.out && t1.out.people && t1.out.sacks.length >= 1 && t1.face && t2.people === false && t2.sacks === 0 && t2.out && !t2.out.people && t2.out.sacks.length === 0);
  } catch (e) { ok('BENCH ran', false, e && e.message); }
  await d.close();
}

async function game() {
  const L = require(path.join(ROOT, 'tools/bohemia_save_one_late_fight.js'));
  const mapRead = (d) => d.fr.evaluate(() => { const C = window.BohemiaCarcass, bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]');
    return { min: (T.day | 0) * 1440 + (T.min | 0), kills: C ? C.state().list.length : -1, meat: bag.filter(x => x && x.kind === 'meat').map(x => x.fresh | 0), hides: bag.filter(x => x && /hide/i.test(String(x.id || x.good || x.name))).length }; });
  const toEnd = async (d) => {
    await d.fr.evaluate(L.D.offTheTown).catch(() => null);
    await d.fr.evaluate(() => { const w = roadWhere(); return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'the hogs', faction: null, draft: true, roster: [{ arch: 'beast' }, { arch: 'beast' }], party: { faction: 'hogs', count: 2, days: 1, comes: true }, street: true, why: 'road:harvest-gate', at: { gx: w[0] | 0, gy: w[1] | 0 } }); });
    const ff = await L.boardOn(d, 120000); if (!ff) throw new Error('no fight board');
    const at = await mapRead(d);   /* the map as the fight was handed over: the clock it stopped at */
    await L.startLine(ff); await wait(500);
    await L.win(ff); if (!await L.toSpoils(d)) throw new Error('no end screen');
    const sp = L.spoilsFrame(d);
    await waitFor(() => sp.evaluate(() => document.documentElement.classList.contains('sp-live') && !document.getElementById('harvest').hidden), 15000);
    await waitFor(() => sp.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return !!(h.beast && h.beast.src); }), 5000);
    const fh = await d.page.$('iframe[src*="SPOILS"]'), fb = await fh.boundingBox(), r = await sp.evaluate(() => { const q = document.getElementById('harvest').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; });
    await d.page.mouse.click(fb.x + r[0], fb.y + r[1]);   /* a real tap where it is drawn */
    await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().planning), 5000);
    const g = await sp.evaluate(() => { const q = document.getElementById('hvgo').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; });
    await d.page.mouse.click(fb.x + g[0], fb.y + g[1]);   /* HARVEST TWO: START where it is drawn */
    await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 15000);
    const o = await sp.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return { done: h.done, mins: h.mins, fit: h.fit, beast: h.beast, keeps: (h.work && h.work.keeps) || [] }; }); o.at = at; return o;
  };
  let d = await L.late('phone_portrait');
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    const end = await toEnd(d), before = end.at;
    if (PLANT === 'clock') await d.fr.evaluate(() => { window.__HARVEST_AT_THE_MAP_OFF = true; });
    const hours = await d.page.evaluate(() => (NF.over && NF.over.hours) || 0);
    await L.leave(d);
    await waitFor(() => d.page.evaluate(() => !localStorage.getItem('bohemia.fight.start.v1')), 40000, 300);
    await wait(2000);
    const after = await mapRead(d), mins = after.min - before.min, want = Math.round(hours * 60) + end.mins;
    ok('H6 AT THE MAP: the harvest ' + JSON.stringify({ mins: end.mins, fit: end.fit, beast: end.beast && end.beast.from }) + '; the stash: ' + after.meat.length + ' cut(s) ' + JSON.stringify(after.meat) + ', ' + after.hides + ' hide; the clock moved ' + mins + ' min (the fight ' + Math.round(hours * 60) + ' + the harvest ' + end.mins + '); kills on the map ' + before.kills + ' -> ' + after.kills,
      end.done && after.meat.length === end.fit.cuts && after.meat.every((f, i) => f === end.keeps[i]) && after.hides === end.fit.hides && (hours > 0 ? mins === want : mins >= end.mins) && after.kills === before.kills);
    /* H7: again, and the page closed on the end screen after the harvest */
    const e2 = await toEnd(d), b2 = e2.at;
    d = await L.reopen(d, 'close', 'phone_portrait');
    d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await waitFor(() => d.fr.evaluate(() => typeof T !== 'undefined' && window.BohemiaCarcass && BohemiaCarcass.ready()), 120000, 500);
    const again = await waitFor(() => d.page.evaluate(() => !!window.CITYFIGHT || !!document.getElementById('fightFrame')), 60000, 500);
    const r2 = await d.page.evaluate(() => { const B = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return { meat: B.filter(x => x && x.kind === 'meat').length }; });
    ok('H7 A REFRESH BEFORE THE MAP: harvested ' + JSON.stringify(e2.fit) + ' on the end screen, the page closed; the stash has ' + r2.meat + ' cut(s) (it had ' + b2.meat.length + '), the fight ' + (again ? 'handed again' : 'NOT handed again'),
      e2.done && r2.meat === b2.meat.length && !!again);
  } catch (e) { ok('GAME ran', false, e && e.message); }
  await d.close();
}

(async () => {
  console.log('\nTHE HARVEST (rule 648)' + (PLANT ? ', PLANTED: ' + PLANT : '') + (BENCH ? ', the bench only' : ''));
  await bench();
  if (!BENCH) await game();
  ok('R nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
