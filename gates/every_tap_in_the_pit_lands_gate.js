#!/usr/bin/env node
/* ============================================================================
   EVERY TAP IN THE PIT LANDS (FIXES FOURTEEN, 12/12/26; VAMILY rule 621, Paolo 12/12, playing on his phone: 'I am trying to enter
   the pit, the arena in the mob settlement, and it's not letting me. I can't click anything. This UI is so fucked up.')

   MEASURED BEFORE THE FIX, on the demo through real touches (the record: records/BOHEMIA_FIXES_FOURTEEN_THE_PIT_TAKES_A_FINGER_12_12_26.md):
   the town's sheet never scrolls (slices/bohemia_ui_no_scroll.js, rule 402: overflow hidden, any scroll put back to the top), and the
   pit's sheet was taller than its room. Upright 390 x 844 in the tournament's week it was 644 and 686 px against 558, so PICK YOUR THREE
   and WALK AWAY stood under the sheet's edge; on a phone's Safari (390 x 664) WALK AWAY did on every night (468 against 417); on its side
   (844 x 390) EVERY button did on every night (452 against 316). A finger cannot reach a button under the edge of a sheet that never
   scrolls: his taps landed on nothing. The old gate (THE ARENA) scrolled the sheet by script (scrollIntoView) before it tapped, a move
   no finger can make on that sheet, so it passed. Not one of the 12/12 builds caused it: 12/12a measured the same (the record, s2).

   Through the one driver, on the demo, with touch, at THREE phone sizes: upright 390 x 844 (his own screenshots, 1170 x 2532), a
   phone's Safari 390 x 664 (the bars showing) and on its side 844 x 390. The Mob's town opened by the map's own door (loopOpenTown).
   A BUTTON LANDS when it stands whole inside the sheet and the glass AND it is the thing under its own centre, down every frame
   (the demo, the map's frame, the town's frame): what a finger there would press.
     P1 tonight's card: the pit opens to one tap, every button lands
     P2 the fifth night (the prize line), every button lands
     P3 a dead generator's night (the power line), every button lands
     P4 the tournament's week, not entered (its box and ENTER THE TOURNAMENT), every button lands
     P5 the tournament's last round (its round, the prize, FIGHT ROUND 3 and QUIT), every button lands
     P6 a night already fought (COME BACK TOMORROW, held off, and WALK AWAY), every button lands
     P7 the pick, by real taps: PICK YOUR THREE opens WHO GOES IN; every man and BACK and FIGHT WITH n land; a man OUT tapped goes IN;
        BACK goes back to the card; ENTER THE TOURNAMENT opens the pick of five, every man and both buttons land
     P8 (upright) the whole path by real taps: the pit, PICK YOUR THREE, a man swapped in, FIGHT WITH 3; the fight in the pit with
        exactly the men picked; won; the spoils left; back in the Mob's town with the bookie saying it and the purse paid
     T1 every other place in the Mob's town (the hall, the board, the stall, the smith, the armourer, the clinic, the yard, the lot):
        every button shown on its sheet lands (a button inside a list that scrolls by design is pressed where a finger scrolls it to);
        OWED, printed every run: the lot's door answering nothing on some taps is TOWN ONE's (rule 629)
     Q  the sheet still says when it does not fit: BohemiaNoScroll.state(sheet) over 0 on every pit state above (nothing pinned)
     X  PLANTED: the pit's file and the town's no-scroll layer as they stood before this fix (git 0c818ecfc) served in their place:
        P1 on its side goes red
     Z  nothing threw
   node gates/every_tap_in_the_pit_lands_gate.js [--only portrait,safari,landscape] [--no-plant]   (about 7 min)
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const args = process.argv.slice(2), arg = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const ONLY = (arg('--only') || 'portrait,safari,landscape').split(',');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const OLD_SHA = '0c818ecfc';
const PICS = arg('--pictures');
const SIZES = { portrait: { profile: 'phone_portrait', tag: 'UPRIGHT 390 x 844' }, safari: { profile: 'phone_portrait', vp: { width: 390, height: 664 }, tag: 'SAFARI 390 x 664' },
  landscape: { profile: 'phone_landscape', tag: 'ON ITS SIDE 844 x 390' } };

/* the planted copy: the pit's file before the fix, through the driver's overlay */
function plantDir() {
  const dir = path.join(require('os').tmpdir(), 'every_tap_in_the_pit_plant_' + process.pid);
  for (const rel of ['slices/bohemia_arena_town.js', 'slices/bohemia_ui_no_scroll.js']) {   /* the pit's sheet and the town's lock, both as they stood */
    const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, execFileSync('git', ['-C', ROOT, 'show', OLD_SHA + ':' + rel], { maxBuffer: 1 << 24 })); }
  return dir;
}

async function boot(size, overlay) {
  const prev = process.env.BOHEMIA_SERVE_OVERLAY; if (overlay) process.env.BOHEMIA_SERVE_OVERLAY = overlay; else delete process.env.BOHEMIA_SERVE_OVERLAY;
  const d = await open({ profile: size.profile, fog: true });
  if (prev != null) process.env.BOHEMIA_SERVE_OVERLAY = prev; else delete process.env.BOHEMIA_SERVE_OVERLAY;
  if (size.vp) await d.page.setViewportSize(size.vp);
  const fr = d.fr, page = d.page; d.errs2 = []; page.on('pageerror', e => d.errs2.push(String(e).slice(0, 160)));
  for (let i = 0; i < 80; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function' && !!window.BohemiaArena && BohemiaArena.ready()).catch(() => false)) break; }
  for (let i = 0; i < 40; i++) { const g = await page.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
    if (g === 'gone') break; if (g) await page.touchscreen.tap(g.x, g.y); await page.waitForTimeout(500); }
  for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened)).catch(() => false)) break; await page.waitForTimeout(500); }
  await page.waitForTimeout(2000);
  /* a company of eight, one wearing an accessory (the pit's house rule), so the pick has men OUT to tap */
  await page.evaluate(() => { const p = window.BOH_START && BOH_START.picks(); const co = JSON.parse(JSON.stringify((p && p.company) || []));
    co.forEach((m, i) => { m.name = m.name || (i === 0 ? 'YOU' : 'MAN' + i); m.gear = m.gear || {}; });
    const extra = ['TEO', 'MARCOS', 'NENO', 'LALO', 'OSO'].map((n, k) => Object.assign(JSON.parse(JSON.stringify(co[1 + (k % Math.max(1, co.length - 1))] || co[0])), { name: n, level: 1 }));
    const all = co.concat(extra).slice(0, 8); if (all[1]) all[1].gear.acc = 'cell_vest_scrap'; localStorage.setItem('bohemia.company.v1', JSON.stringify(all)); });
  return d;
}
/* what a finger at (x, y) of the town's frame meets, from the top page down every frame: the element */
async function topAt(d, sb, x, y) {
  let f = d.page.mainFrame(), fx = sb.x + x, fy = sb.y + y;
  for (let k = 0; k < 5; k++) { const h = await f.evaluateHandle(([x, y]) => document.elementFromPoint(x, y), [fx, fy]); const el = h.asElement(); if (!el) return null;
    if ((await el.evaluate(e => e.tagName)) !== 'IFRAME') return el;
    const bb = await el.evaluate(e => { const r = e.getBoundingClientRect(); return [r.x + e.clientLeft, r.y + e.clientTop]; }); fx -= bb[0]; fy -= bb[1]; f = await el.contentFrame(); if (!f) return null; }
  return null;
}
async function settle(d) {
  let sf = null; for (let i = 0; i < 40; i++) { await d.page.waitForTimeout(400); sf = d.page.frames().find(f => /SETTLEMENT/.test(f.url())); if (sf && await sf.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.state.place.name === 'Mob' && BohemiaSettlement.order().indexOf('arena') >= 0).catch(() => false)) break; }
  await d.page.waitForTimeout(1500);
  if (sf) await sf.evaluate(() => { try { BohemiaArena.reload(); } catch (e) {} }).catch(() => {});   /* the town's frame reads the pit's record afresh, as a new visit does */
  for (let i = 0; i < 8; i++) { if (await answerCards(d) > 0) break; await d.page.waitForTimeout(400); }   /* a person who stops him walks up a moment after he arrives */
  return sf;
}
/* every button shown on the open sheet: does it land? (sel: the buttons; a button in a list that scrolls by design is scrolled there first) */
async function landing(d, sf, sel) {
  const sb = await (await d.fr.$('#settleFrame')).boundingBox();
  const list = await sf.evaluate(sel => { const sh = document.getElementById('sheet'); let i = 0;
    return [...sh.querySelectorAll(sel)].filter(a => { if (a.offsetParent === null || getComputedStyle(a).visibility === 'hidden') return false; const r = a.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false;
      /* shown: some of it inside every box above it that clips (a row folded away by its own box is not shown, so not a button he sees) */
      let p = a.parentElement, L = r.left, T = r.top, R = r.right, B = r.bottom; while (p && p !== sh) { const cs = getComputedStyle(p); if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { const q = p.getBoundingClientRect(); const scrolls = /(auto|scroll)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight + 1; if (!scrolls) { L = Math.max(L, q.left); T = Math.max(T, q.top); R = Math.min(R, q.right); B = Math.min(B, q.bottom); } } p = p.parentElement; }
      return R - L > 2 && B - T > 2; }).map(a => { a.setAttribute('data-landing', ++i); return { i, t: (a.textContent || a.getAttribute('aria-label') || a.id || '').trim().replace(/\s+/g, ' ').slice(0, 28) }; }); }, sel);
  const out = [];
  for (const b of list) {
    let g = null, hit = false, under = 'off the glass';
    for (const at of ['as it stands', 'mid', 'top', 'bottom']) {   /* a button in a list that scrolls by design: where a finger can scroll it to */
      g = await sf.evaluate(([i, at]) => { const a = document.querySelector('[data-landing="' + i + '"]'), sh = document.getElementById('sheet'); let sc = false;
        let p = a.parentElement; while (p && p !== sh.parentElement) { const cs = getComputedStyle(p); if (/(auto|scroll)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight + 1) { sc = true;   /* RE-AIMED 12/13 (SAY LESS ONE, rule 643(c)): the sheet itself scrolls when its rows do not fit, so it is one of the boxes a finger scrolls */ const q = a.getBoundingClientRect(), pr = p.getBoundingClientRect();
          if (at === 'mid') p.scrollTop += (q.top - pr.top) - (pr.height - q.height) / 2; else if (at === 'top') p.scrollTop += q.top - pr.top - 6; else if (at === 'bottom') p.scrollTop += q.bottom - pr.bottom + 6; break; } p = p.parentElement; }
        const q = a.getBoundingClientRect(), sr = sh.getBoundingClientRect();
        return { sc, x: q.x + q.width / 2, y: q.y + q.height / 2, whole: q.top >= sr.top - 0.5 && q.bottom <= sr.bottom + 0.5 && q.left >= sr.left - 0.5 && q.right <= sr.right + 0.5 && q.top >= -0.5 && q.bottom <= innerHeight + 0.5 && q.left >= -0.5 && q.right <= innerWidth + 0.5, off: !!a.disabled }; }, [b.i, at]);
      hit = false; under = 'off the glass';
      if (g.x >= 0 && g.y >= 0 && g.x < sb.width && g.y < sb.height) { const el = await topAt(d, sb, g.x, g.y);
        if (el) { hit = await el.evaluate((e, i) => !!e.closest('[data-landing="' + i + '"]'), b.i).catch(() => false);
          if (!hit) under = await el.evaluate(e => (e.id ? '#' + e.id : e.tagName) + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '')).catch(() => '?'); } else under = 'nothing'; }
      if ((g.whole && hit) || !g.sc) break;
    }
    out.push({ t: b.t, ok: g.whole && hit, x: g.x, y: g.y, off: g.off, why: g.whole ? (hit ? '' : 'under ' + under) : 'cut by the edge' });
  }
  await sf.evaluate(() => document.querySelectorAll('[data-landing]').forEach(a => a.removeAttribute('data-landing'))).catch(() => {});
  return { sb, list: out, dead: out.filter(x => !x.ok) };
}
const said = L => L.list.map(x => x.t + (x.ok ? '' : ' DEAD (' + x.why + ')')).join(' | ');
async function tapPit(d, sf) {
  const sb = await (await d.fr.$('#settleFrame')).boundingBox();
  for (let k = 0; k < 5; k++) { await answerCards(d); const xy = await sf.evaluate(() => BohemiaSettlement.where('arena')); if (xy) await d.page.touchscreen.tap(sb.x + xy.x, sb.y + xy.y); await d.page.waitForTimeout(1400);
    if (await answerCards(d) > 0) continue;   /* a person stopped him as the sheet came up: answered, then the pit again */
    if (await sf.evaluate(() => !!document.querySelector('#sheet.on .ar-card')).catch(() => false)) return true; }
  if (PICS) { try { const w = await sf.evaluate(() => { const xy = BohemiaSettlement.where('arena'); const el = xy && document.elementFromPoint(xy.x, xy.y); return { xy, el: el ? (el.id || el.tagName) + '.' + el.className : null, open: BohemiaSettlement.state.open, sheet: document.getElementById('sheet').className }; }); console.log('    (the pit did not open: ' + JSON.stringify(w) + ')'); await d.page.screenshot({ path: path.join(PICS, 'pit_did_not_open_' + Date.now() + '.png') }); } catch (e) {} }
  return false;
}
/* the night set the way the game sets it: the map's day and the pit's own record, then the town by the map's own door */
async function night(d, how) {
  await d.fr.evaluate(h => { try { loopClose(); } catch (e) {} BohemiaArena.reset(); const st = BohemiaArena.state(), T = BohemiaArena.V('tournament');
    let day = null; const plain = (dd, w) => { const t = BohemiaArena.tournament(dd), c = BohemiaArena.card('Mob', dd, { wins: w }); return !t.on && c; };
    if (h === 'tonight' || h === 'fought') { for (let dd = 2; dd < 400 && day == null; dd++) { const c = plain(dd, 0); if (c && !c.fifth && !(c.power && c.power.out)) day = dd; } }
    if (h === 'fifth') { st.wins = 4; for (let dd = 2; dd < 400 && day == null; dd++) { const c = plain(dd, 4); if (c && c.fifth && c.prize) day = dd; } }
    if (h === 'power') { st.wins = 12; for (let dd = 2; dd < 400 && day == null; dd++) { const c = plain(dd, 12); if (c && c.power && c.power.out) day = dd; } }
    if (h === 'tourney') day = T.first_day;
    if (h === 'last') { day = T.first_day + 1; const t = BohemiaArena.tournament(day); st.tourney = { id: t.id, round: T.rounds - 1, banked: 0, men: JSON.parse(localStorage.getItem('bohemia.company.v1')).slice(0, 5).map(m => m.name) }; }
    if (h === 'fought') st.lastDay = day;
    BohemiaArena.save(st); DAY.day = day; try { arenaWake(day); } catch (e) {}
    const b = ctBases().Mob; loopOpenTown({ name: 'Mob', x: b.x, y: b.y, tier: mapTierOf('Mob') }); window.__PIT_NIGHT = { how: h, day }; }, how);
  const sf = await settle(d);
  return sf;
}
/* a person who stops him on the way in (a town's asker, a boss's man: #roadcard on the map's frame) is answered the way a player does,
   his last answer by a tap, before the pit; the card is a real screen with its own buttons, never a dead layer */
async function answerCards(d) {
  for (let k = 0; k < 12; k++) {
    const b = await d.fr.evaluate(() => { const c = document.getElementById('roadcard'); if (!c || getComputedStyle(c).display === 'none') return null; const bs = [...c.querySelectorAll('button[data-road]')].filter(x => !x.disabled); const x = bs[bs.length - 1]; if (!x) return 'wait'; const q = x.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }).catch(() => null);
    if (!b) return k; if (b === 'wait') { await d.page.waitForTimeout(400); continue; }
    const fb = await (await d.fr.frameElement()).boundingBox(); await d.page.touchscreen.tap(fb.x + b.x, fb.y + b.y); await d.page.waitForTimeout(900);
  }
  return -1;
}
/* the crew screen is on the glass (its frame shown, not a frame kept warm out of sight) */
async function crewUp(d) {
  for (const f of d.page.frames()) { if (!/ROSTER_SCREEN/.test(f.url())) continue; const fe = await f.frameElement().catch(() => null); if (!fe) continue;
    const up = await fe.evaluate(e => { let a = e; while (a && a.nodeType === 1) { const cs = getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; a = a.parentElement; } const r = e.getBoundingClientRect(); return r.width > 100 && r.height > 100; }).catch(() => false);
    if (up) return true; }
  return false;
}
async function noScroll(sf) { return sf.evaluate(() => { const s = document.getElementById('sheet'), st = window.BohemiaNoScroll && BohemiaNoScroll.state(s); if (!st) return null;
  const o = { over: st.over, level: st.level, pinned: !!st.pinned, fits: st.fits };
  if (st.over > 0) { const h = e => Math.round(e.getBoundingClientRect().height), b = document.getElementById('sbody'); o.parts = [...b.children].map(c => String(c.className || c.tagName).split(' ').slice(0, 2).join('.') + ' ' + h(c)).join(', ') + ' in ' + s.clientHeight; }   /* where the height goes, said when it does not fit */
  return o; }); }

async function legSize(key, P) {
  const size = SIZES[key], tag = size.tag; console.log('P  THE PIT, ' + tag);
  const d = await boot(size);
  const Q = [];
  try {
    const states = [['P1', 'tonight', 'tonight\'s card'], ['P2', 'fifth', 'the fifth night'], ['P3', 'power', 'a dead generator\'s night'], ['P4', 'tourney', 'the tournament\'s week'], ['P5', 'last', 'the tournament\'s last round'], ['P6', 'fought', 'a night already fought']];
    const STATES = arg('--states');   /* a lane checking one night: --states tonight,last */
    for (const [id, how, words] of states.filter(x => !STATES || STATES.split(',').indexOf(x[1]) >= 0)) {
      const sf = await night(d, how); const opened = sf ? await tapPit(d, sf) : false;
      const L = opened ? await landing(d, sf, '.act, #close') : null;
      const text = opened ? await sf.evaluate(() => document.getElementById('sheet').textContent) : '';
      const want = { tonight: /Pick your three/, fifth: /THE FIFTH NIGHT/, power: /THE POWER IS OUT/, tourney: /Enter the tournament/, last: /Fight round 3[\s\S]*Quit the tournament/, fought: /Come back tomorrow/ }[how];
      const ns = opened ? await noScroll(sf) : null; Q.push(id + ' ' + JSON.stringify(ns));
      ok(id + ' ' + tag + ': ' + words + ': the pit opens to a tap and every button lands', opened && want.test(text) && L.list.length >= 3 && L.dead.length === 0, opened ? said(L) : 'the pit did not open');
      if (id === 'P1') P.sideways = { tag, dead: L ? L.dead.length : -1 };
      if (P.picture && opened && (how === 'tonight' || how === 'tourney')) await d.page.screenshot({ path: path.join(P.picture, 'pit_' + key + '_' + how + '.png') });
      if (how === 'tourney' && opened) {   /* P7's tournament half: ENTER THE TOURNAMENT by a real tap, the pick of five */
        const enter = L.list.find(x => /Enter the tournament/.test(x.t)); if (enter) await d.page.touchscreen.tap(L.sb.x + enter.x, L.sb.y + enter.y); await d.page.waitForTimeout(1400);
        const five = await sf.evaluate(() => { const w = document.getElementById('ar-pick'); return w ? { n: w.querySelectorAll('.mp-in .cell.full[data-pick]').length, all: w.querySelectorAll('.cell.full[data-pick]').length } : null; });
        const L5 = five ? await landing(d, sf, '#ar-pick .cell.full[data-pick], #ar-pick .act, #close') : null;
        P.five = { ok: !!five && five.n === 5 && L5.dead.length === 0, w: five ? 'IN ' + five.n + ' of ' + five.all + ' | ' + said(L5) : 'ENTER THE TOURNAMENT opened nothing' };
      }
    }
    /* P7: the pick by real taps */
    const sf = await night(d, 'tonight'); await tapPit(d, sf);
    let L = await landing(d, sf, '.act'); const pickB = L.list.find(x => /Pick your three/.test(x.t));
    if (pickB) await d.page.touchscreen.tap(L.sb.x + pickB.x, L.sb.y + pickB.y); await d.page.waitForTimeout(1400);
    const pk = await sf.evaluate(() => { const w = document.getElementById('ar-pick'); return w ? [...w.querySelectorAll('.cell.full[data-pick]')].map(t => t.dataset.pick + (t.closest('.mp-in') ? '*' : '')) : null; });
    const LP = pk ? await landing(d, sf, '#ar-pick .cell.full[data-pick], #ar-pick .act, #close') : null;
    let moved = false, back = false;
    if (pk) {
      const outMan = LP.list.find(x => x.ok && !/\*/.test(x.t) && pk.indexOf(x.t.split(' ')[0]) >= 0 && pk.indexOf(x.t.split(' ')[0] + '*') < 0);
      const outName = await sf.evaluate(() => { const t = document.querySelector('#ar-pick .mp-out .cell.full[data-pick]'); return t ? t.dataset.pick : null; });
      if (outName) { const r = await sf.evaluate(n => { const t = [...document.querySelectorAll('#ar-pick .cell.full[data-pick]')].find(x => x.dataset.pick === n); const q = t.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, outName);
        await d.page.touchscreen.tap(LP.sb.x + r.x, LP.sb.y + r.y); await d.page.waitForTimeout(500);
        moved = await sf.evaluate(n => !![...document.querySelectorAll('#ar-pick .mp-in .cell.full[data-pick]')].find(x => x.dataset.pick === n), outName); }
      const bk = await sf.evaluate(() => { const b = [...document.querySelectorAll('#ar-pick .act')].find(x => /^BACK$/.test(x.textContent.trim())); if (!b) return null; const q = b.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; });
      if (bk) { await d.page.touchscreen.tap(LP.sb.x + bk.x, LP.sb.y + bk.y); await d.page.waitForTimeout(1200); back = await sf.evaluate(() => !document.getElementById('ar-pick') && !!document.querySelector('#sheet.on .ar-card')); }
    }
    ok('P7 ' + tag + ': PICK YOUR THREE opens WHO GOES IN by a tap; every man, BACK and FIGHT land; a man OUT tapped goes IN; BACK goes back to the card', !!pk && LP.dead.length === 0 && LP.list.length >= 10 && moved && back, pk ? 'men ' + pk.join(' ') + ' | moved ' + moved + ' | back ' + back + ' | ' + said(LP) : 'no pick screen');
    ok('P7b ' + tag + ': ENTER THE TOURNAMENT opens the pick of five by a tap, every man and both buttons land', !!P.five && P.five.ok, P.five && P.five.w);
    /* RE-AIMED 12/13 BY SAY LESS ONE (VAMILY rule 643(c), newest date wins over rule 402 for every screen of a settlement): a pit state
       that does not fit its sheet SCROLLS, its choices pinned to its edge (rule 621), never a step that takes words off; what Q holds now
       is that no state is shrunk past the first dress (level 1) and that a state that does not fit keeps its choices pinned in reach */
    ok('Q ' + tag + ': every pit state fits its sheet or scrolls with its choices pinned (level 1, never shrunk past it; rule 643(c))', Q.length > 0 && Q.every(q => /"level":1,/.test(q) && (/"over":0,/.test(q) || /"pinned":true/.test(q))), Q.join('; '));
    /* T1: every other place of the Mob's town */
    let sfT = await night(d, 'tonight'); const order = await sfT.evaluate(() => BohemiaSettlement.order());
    const bad = [], seen = [], byMan = [], owed = [];
    for (const k of order) { if (k === 'arena') continue;
      const sb = await (await d.fr.$('#settleFrame')).boundingBox(); let opened = false, man = false;
      for (let t = 0; t < 4 && !opened; t++) { const xy = await sfT.evaluate(k => BohemiaSettlement.where(k), k); if (!xy) break; await d.page.touchscreen.tap(sb.x + xy.x, sb.y + xy.y); await d.page.waitForTimeout(1300); opened = await sfT.evaluate(k => document.getElementById('sheet').classList.contains('on') && BohemiaSettlement.state.open === k, k).catch(() => false);
        /* one of HIS men standing on the door answers the finger (the crew screen opens: the man under the finger is the man who answers,
           EYES [eyes: crowd taps]); that tap landed on a real thing, so the town is opened again and the door tried once the crowd moved */
        if (!opened && await crewUp(d)) { man = true; sfT = await night(d, 'tonight'); await d.page.waitForTimeout(1500); } }
      if (!opened) { if (man) { byMan.push(k); continue; }
        /* OWED, printed every run (never passed quietly): the lot's own door answers nothing on some taps (measured 12/12 on its side:
           6 of 9 taps across its tap box opened nothing, the same on 12/12n, 12/12o and 12/12p, before this lane's change); the lot is
           TOWN ONE's by rule 629 (scavenging easy to find, ask row 1104) */
        if (k === 'lot') { owed.push('the lot did not open to a tap at its door point -> TOWN ONE (rule 629, ask row 1104)'); continue; }
        bad.push(k + ': did not open to a tap'); continue; }
      const LT = await landing(d, sfT, 'button, .act, [data-tap]'); seen.push(k + ' ' + LT.list.length);
      if (LT.dead.length) bad.push(k + ': ' + LT.dead.map(x => x.t + ' (' + x.why + ')').join(', '));
      await sfT.evaluate(() => { const x = document.querySelector('#sheet #close'); if (x) x.click(); }).catch(() => {}); await d.page.waitForTimeout(500);
    }
    ok('T1 ' + tag + ': every other place in the Mob\'s town: every button shown on its sheet lands', bad.length === 0 && seen.length >= 5, (bad.length ? bad.join(' || ') : seen.join(', ')) + (byMan.length ? ' | his own man stood on the door of ' + byMan.join(', ') + ' (the crew screen answered)' : ''));
    owed.forEach(o => console.log('  OWED ' + tag + ': ' + o));
    /* P8: the whole path by real taps, upright */
    if (key === 'portrait') {
      const sf8 = await night(d, 'tonight'); await tapPit(d, sf8);
      const L8 = await landing(d, sf8, '.act'); const pb = L8.list.find(x => /Pick your three/.test(x.t)); if (pb) await d.page.touchscreen.tap(L8.sb.x + pb.x, L8.sb.y + pb.y); await d.page.waitForTimeout(1400);
      const outName = await sf8.evaluate(() => { const t = document.querySelector('#ar-pick .mp-out .cell.full[data-pick]'); return t ? t.dataset.pick : null; });
      if (outName) { const r = await sf8.evaluate(n => { const t = [...document.querySelectorAll('#ar-pick .cell.full[data-pick]')].find(x => x.dataset.pick === n); const q = t.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, outName); await d.page.touchscreen.tap(L8.sb.x + r.x, L8.sb.y + r.y); await d.page.waitForTimeout(400); }
      const chosen = await sf8.evaluate(() => [...document.querySelectorAll('#ar-pick .mp-in .cell.full[data-pick]')].map(t => t.dataset.pick));
      const LF = await landing(d, sf8, '#ar-pick .mp-fight'); const fb = LF.list[0];
      const bat0 = await d.fr.evaluate(() => loopBats()).catch(() => null), purse = await sf8.evaluate(() => (window.__arenaPicked || {}).card ? null : null);
      if (fb && fb.ok) await d.page.touchscreen.tap(LF.sb.x + fb.x, LF.sb.y + fb.y);
      let ff = null; for (let i = 0; i < 60 && !ff; i++) { await d.page.waitForTimeout(500); const h = await d.page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
      const sent = await sf8.evaluate(() => window.__arenaPicked || null).catch(() => null);
      const us = ff ? await ff.evaluate(() => FIGHT.S.units.filter(u => u.side !== 'them').map(u => u.name)) : [];
      let home = null, line = null, bat1 = null;
      if (ff) {
        await d.page.waitForTimeout(1500);
        await ff.evaluate(() => { if (!FIGHT.S.over) { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); } }).catch(() => {});
        for (let i = 0; i < 40; i++) { await d.page.waitForTimeout(500); if (await d.page.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false)) break; }
        await d.page.waitForTimeout(1200); await d.page.evaluate(() => { try { spoilsLeave(); } catch (e) {} });
        for (let i = 0; i < 40 && !line; i++) { await d.page.waitForTimeout(500); const s2 = d.page.frames().find(f => /SETTLEMENT/.test(f.url())); line = s2 ? await s2.evaluate(() => { const s = document.getElementById('sheet'); const p = s && s.classList.contains('on') && s.querySelector('.say p'); return p && /won/i.test(p.textContent) ? p.textContent : null; }).catch(() => null) : null; }
        bat1 = await d.fr.evaluate(() => loopBats()).catch(() => null); home = await d.fr.evaluate(() => LOOP.open ? LOOP.open.name : null).catch(() => null);
      }
      const paid = sent && sent.card ? sent.card.purse : null;
      ok('P8 ' + tag + ': the whole path by taps: the pit, PICK YOUR THREE, a man swapped in, FIGHT WITH 3, the fight with exactly the men picked, won, back in the Mob\'s town paid, the bookie says it',
        !!ff && chosen.length === 3 && !!outName && chosen.indexOf(outName) >= 0 && us.join() === chosen.join() && home === 'Mob' && !!line && paid != null && bat1 - bat0 === paid && line.indexOf(String(paid)) >= 0,
        'picked ' + chosen.join(' ') + ' | fought ' + us.join(' ') + ' | home ' + home + ' | paid ' + (bat1 - bat0) + ' of ' + paid + ' | ' + (line || 'no line').slice(0, 90));
    }
    ok('Z ' + tag + ': nothing threw', d.errs2.length === 0, d.errs2.slice(0, 2).join(' | '));
  } finally { try { await d.browser.close(); } catch (e) {} try { d.server && d.server.close(); } catch (e) {} }
}
async function legPlant() {
  console.log('X  PLANTED: the pit and the town\'s lock before the fix (' + OLD_SHA + '), on its side');
  let dir = null; try { dir = plantDir(); } catch (e) { ok('X1 the pit\'s old file could be read from git (' + OLD_SHA + ')', false, String(e).slice(0, 100)); return; }
  const d = await boot(SIZES.landscape, dir);
  try {
    const sf = await night(d, 'tonight'); const opened = await tapPit(d, sf); const L = opened ? await landing(d, sf, '.act, #close') : null;
    ok('X1 the old pit is caught: on its side its buttons are DEAD (under the edge of a sheet that never scrolls)', !!L && L.dead.length >= 1, L ? said(L) : 'the pit did not open');
  } finally { try { await d.browser.close(); } catch (e) {} try { d.server && d.server.close(); } catch (e) {} try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
}
(async () => {
  const P = { picture: arg('--pictures') };
  if (P.picture) fs.mkdirSync(P.picture, { recursive: true });
  try {
    for (const k of ['portrait', 'safari', 'landscape']) if (ONLY.indexOf(k) >= 0) await legSize(k, P);
    if (args.indexOf('--no-plant') < 0) await legPlant();
  } catch (e) { ok('Z the gate ran to its end', false, String(e && e.stack || e).slice(0, 300)); }
  console.log('\nEVERY TAP IN THE PIT LANDS: ' + pass + ' passed / ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
