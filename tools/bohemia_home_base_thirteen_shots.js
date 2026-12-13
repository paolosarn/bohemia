#!/usr/bin/env node
/* HOME BASE THIRTEEN 12/13/26 (VAMILY rule 633): PLAY HIS PLACE AND PHOTOGRAPH EVERY SCREEN OF THE ONE PLAN, the way he meets it, with
   real taps on the glass at phone size, upright and sideways. A new game on the demo; at the door the crew's name is TYPED
   ('LOS PERROS'); his place planted near him; a shed, a garden, a wall, a kennel and a memorial standing, the training yard up; a dog in
   the bag and one man of his dead (so the kennel and the wall of names are earned the way the game earns them); two people living there;
   somebody at his gate; a raid that got in while he was away (--raid) or none. Then: the map, the walk in (what one of his people says),
   the place, an empty lot (THE DESK: three, SOMETHING ELSE, NEXT TO EARN, HOW IT WORKS), SOMETHING ELSE pressed, HOW IT WORKS, the kennel,
   the wall of names, the wall, the yard, a burned lot, where they sleep, the stranger at the gate and LET THEM IN.
   Every visible word of every screen is read back; any 'Custom' and any unfilled '{word}' is listed.
   Writes records/target/home_base_thirteen/<tag>_<n>_<what>_<profile>.jpg and <tag>_words_<profile>.json.
   node tools/bohemia_home_base_thirteen_shots.js --tag after [--only phone_portrait|phone_landscape] [--before] (TWELVE's walk only) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'records/target/home_base_thirteen');
fs.mkdirSync(OUT, { recursive: true });
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const TAG0 = arg('--tag') || 'after', NAME = arg('--name') || 'LOS PERROS', RAID0 = process.argv.includes('--raid') || TAG0 === 'after';
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));

async function words(P) {
  const out = [];
  for (const f of P.frames()) { try { const t = await f.evaluate(() => { const r = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) { const s = n.textContent.trim(); if (!s) continue; const e = n.parentElement; if (!e) continue; const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || /^(SCRIPT|STYLE)$/.test(e.tagName)) continue; const b = e.getBoundingClientRect(); if (b.width < 1 || b.height < 1) continue; r.push(s); }
      return r; }); out.push(...t.map(s => s.slice(0, 200))); } catch (e) {} }
  return out;
}
async function run(prof, o) { o = o || {}; const TAG = o.tag || TAG0, RAID = o.raid != null ? o.raid : RAID0, SHOTS = o.shots !== false, DAYT = o.day != null ? !!o.day : process.argv.includes('--day');
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800);
    for (let i = 0; i < 40; i++) { if (await pg.$('#newconame')) break; await pg.waitForTimeout(250); }
    const inp = await pg.$('#newconame'); if (inp) { await inp.fill(NAME); await pg.evaluate(() => document.getElementById('newconame').blur()); await pg.waitForTimeout(400); } } });
  const P = d.page, F = d.fr, said = {}, log = [];
  for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap)).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  let n = 0; const shot = async (what) => { const k = String(++n).padStart(2, '0'); if (SHOTS) await P.screenshot({ path: path.join(OUT, TAG + '_' + k + '_' + what + '_' + prof + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' }); said[k + '_' + what] = await words(P); log.push(k + '_' + what); };
  /* planted near him; a dog in the bag and one man of his dead (the kennel and the wall are earned, rule 497); five things up; two live there */
  const setup = await F.evaluate(([raid, dayt]) => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 80; w.food = 20; wagonPut(w);
    try { const bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []; bag.push({ id: 'guard_dog', kind: 'dog', name: 'guard dog', keep: true }); localStorage.setItem('bohemia.bag.v1', JSON.stringify(bag)); } catch (e) {}
    try { let co = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; if (!co.length && window.CREW_DEFS) co = (CREW_DEFS.men || []).map((m, i) => ({ name: m.name, look: (CREW_DEFS.looks || [])[i], level: m.level, xp: m.xp, main: i === 0 || !!m.main }));
      co.push({ name: 'MANNY', dead: true, level: 2 }); localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); } catch (e) {}
    const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 600, 'shots', 'shots', DAY.day);
    [['shed', 4], ['garden', 6], ['wall', 0], ['kennel', 5], ['memorial', 2]].forEach(([id, x]) => { try { BohemiaLotBuild.start(bk, P0, { x: x, y: 0 }, id, DAY.day, lotHoldFor(BohemiaBetween.mine())); } catch (e) {} });
    const r = homeRec(); try { BohemiaHome.buildPlace(r, 'yard', 1, DAY.day); } catch (e) {}
    ['RAMON', 'LUPE'].forEach(nm => { try { BohemiaHome.addResident(r, { name: nm, why: 'came', day: 1 }); } catch (e) {} });
    for (const k in bk.lots) bk.lots[k].done = true; DAY.day = DAY.day + 1; try { lotWake(); } catch (e) {}
    r.kennel = { since: DAY.day - 7, ready: 0 }; DAY.day = DAY.day + 4; r.lastMorning = null; try { homeMorning(); } catch (e) {}   /* a few mornings: the kennel's first dog, the wall's lift */
    r.toured = 1; r.gate = { name: 'MARISOL', line: 'They put us out of the church shelter three days ago. I have a boy, he\'s eight. He\'s quiet.', day: DAY.day, until: DAY.day + 2 };
    let hit = null; if (raid) { try { BohemiaHomeMap.raidResolve({ base: BohemiaBetween.mine(), by: 'Colorful', power: 40, n: 1 }); hit = window.__HOME_RAID; } catch (e) { hit = String(e); } }
    T.min = (dayt ? 13 : 21) * 60; homeSave();   /* --day: his camera under the sun (the day renders) */ const bs = ctBases(), m = BohemiaBetween.mine(); city.x = bs[m].x; city.y = bs[m].y + 3; try { render(); } catch (e) {}
    return { lots: Object.keys(bk.lots).map(k => k + ':' + bk.lots[k].id), kennel: r.kennel, hit: hit, radio: (window.__HOME_RADIO || []).map(x => x.txt), mood: window.__HOME_MEMORIAL || null, tier: homeTier() }; }, [RAID, DAYT]);
  console.log(prof + ' setup', JSON.stringify(setup).slice(0, 700));
  await P.waitForTimeout(2500); await shot('map');
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) { console.log(prof + ': his place did not open'); await d.browser.close(); return { prof, opened: false }; }
  for (let i = 0; i < 40; i++) { const up = await fr.evaluate(() => !!document.getElementById('arrive')).catch(() => false), tape = await P.evaluate(() => !!document.querySelector('.bp-p, .bp-w')).catch(() => false); if (up && !tape) break; await P.waitForTimeout(150); }
  await P.waitForTimeout(300); await shot('walk_in');
  const arrive = await fr.evaluate(() => window.__HOME_ARRIVE);
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.waitForTimeout(3500); await shot('inside');
  const folk = await fr.evaluate(() => window.__HOME_FOLK_NOW ? window.__HOME_FOLK_NOW() : null);
  console.log(prof + ' folk', JSON.stringify(folk));
  const fb = await (await fr.frameElement()).boundingBox();
  const tapAt = async (pt) => { if (!pt) return false; await P.touchscreen.tap(pt[0], pt[1]); await P.waitForTimeout(1500); return true; };
  const inFrame = async (fn, a) => { const p = await fr.evaluate(fn, a).catch(() => null); return p ? [p[0], p[1]] : null; };   /* __HOME_FEED_AT gives the page's own coordinates inside the frame */
  const pageAt = async (fn, a) => { const p = await inFrame(fn, a); return p ? [fb.x + p[0], fb.y + p[1]] : null; };
  const close = async () => { const c = await pageAt(() => { const e = document.getElementById('close'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) { await P.touchscreen.tap(c[0], c[1]); await P.waitForTimeout(900); } };
  const lotOf = async (key) => fr.evaluate((key) => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n in S0) if (S0[n].key === key || (key === 'dwell' && S0[n].kind === 'dwell')) return +n; return null; }, key);
  const tapLot = async (n) => pageAt((n) => { const q = window.__HOME_FEED_AT && window.__HOME_FEED_AT(n); return q ? [q.x, q.y] : null; }, n);
  const btn = async (sel) => pageAt((sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }, sel);
  /* THE DESK: an empty plot */
  const empty = await fr.evaluate(() => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n of [6, 7, 8, 5, 10, 11, 9, 12, 1, 2, 3, 4]) if (!S0[n] && window.__HOME_PLOT_AT && window.__HOME_PLOT_AT(n)) { const p = window.__HOME_PLOT_AT(n), e = document.elementFromPoint(p.x, p.y); if (e && e.id === 'hfeed') return n; } return null; });   /* a middle plot first, as a thumb would: most of what he needs stands there */
  const ep = empty ? await pageAt((n) => { const q = window.__HOME_PLOT_AT(n); return q ? [q.x, q.y] : null; }, empty) : null;
  let desk = null;
  const deskDom = () => fr.evaluate(() => { const b = document.getElementById('sbody'); if (!b) return null; const q = s => [...b.querySelectorAll(s)].filter(e => e.getBoundingClientRect().width > 1);
    return { tiles: q('.act[data-build], .act[data-place]').map(e => e.dataset.build || e.dataset.place), else: q('[data-home=else]').length, earn: q('.act.hearn').length, how: q('[data-home=how]').length,
             old: q('.hcan, .hdesk, .hearned, .hplanrow, .act.hlock').length, buttons: q('.act').length, text: b.innerText.slice(0, 600) }; });
  let deskA = null, deskB = null;
  if (await tapAt(ep)) { await shot('desk'); desk = await fr.evaluate(() => window.__HOME_PLAN1); deskA = await deskDom();
    if (await tapAt(await btn('[data-home=else]'))) { await shot('desk_something_else'); deskB = await deskDom(); }
    if (await tapAt(await btn('[data-home=how]'))) { await shot('how_it_works'); }
    await close(); }
  const sheets = {};
  for (const id of ['kennel', 'memorial', 'wall', 'garden']) { const L = await fr.evaluate((id) => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n in S0) if (S0[n].id === id && S0[n].kind === 'build') return +n; return null; }, id);
    const yc0 = await fr.evaluate(() => (window.__YC_TAKEN || {}).at || 0);
    if (L && await tapAt(await tapLot(L))) {
      /* YOUR PLACE ONE 12/13 (VAMILY rule 645(c)): a thing with something waiting on it is TAKEN by the tap (its bubble: the kennel's dog
         into the bag, a shelf's goods into the store); the next tap opens its detail. The kennel's dog taken that way is TAKE THE DOG's */
      const took = await fr.evaluate((t0) => { const T = window.__YC_TAKEN; return T && T.at !== t0 ? T : null; }, yc0);
      if (took) { if (id === 'kennel' && took.got && took.got.dog) { await shot('lot_kennel_took'); sheets.kennelTook = await fr.evaluate(() => ({ took: window.__HOME_DOG_TAKEN || null, by: 'bubble', dogs: (JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []).filter(x => x && x.kind === 'dog').length })); }
        await tapAt(await tapLot(L)); }
      await shot('lot_' + id); sheets[id] = await fr.evaluate(() => { const s = document.getElementById('sbody'); return s ? s.innerText.slice(0, 400) : null; });
      sheets[id + '_rank'] = await fr.evaluate(() => { const b = document.getElementById('sbody'); return b ? [...b.querySelectorAll('[data-rank]')].map(e => e.dataset.rank + ':' + e.innerText.replace(/\s+/g, ' ')) : []; });
      if (id === 'kennel' && !sheets.kennelTook && await tapAt(await btn('[data-kennel=take]'))) { await shot('lot_kennel_took'); sheets.kennelTook = await fr.evaluate(() => ({ took: window.__HOME_DOG_TAKEN || null, dogs: (JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []).filter(x => x && x.kind === 'dog').length })); }
      if (id === 'memorial' && await tapAt(await btn('[data-memorial=leave]'))) { await shot('lot_memorial_left'); sheets.light = await fr.evaluate(() => window.__HOME_LIGHT_LEFT || null); }
      await close(); } }
  const yard = await fr.evaluate(() => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n in S0) if (S0[n].id === 'yard') return +n; return null; });
  if (yard && await tapAt(await tapLot(yard))) { await shot('lot_yard'); await close(); }
  const burned = await fr.evaluate(() => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n in S0) if (S0[n].kind === 'burned') return +n; return null; });
  if (burned && await tapAt(await tapLot(burned))) { await shot('lot_burned'); await close(); }
  const dw = await lotOf('dwell');
  if (dw && await tapAt(await tapLot(dw))) { await shot('where_they_sleep'); await close(); }
  const gate = await pageAt(() => { const q = window.__HOME_GATE_AT && window.__HOME_GATE_AT(); return q ? [q.x, q.y] : null; });
  let gateSaid = null;
  let gateIn = null;
  if (await tapAt(gate)) { await shot('the_gate'); if (await tapAt(await btn('[data-gate=in]'))) { await shot('let_them_in'); gateSaid = await fr.evaluate(() => window.__HOME_GATE_SAID || null);
    gateIn = await F.evaluate(() => { const r = homeRec(); return { residents: (r.residents || []).map(x => x.name), gate: r.gate || null }; }); } await close(); }
  const drawn = await fr.evaluate(() => { const S0 = (window.__HOME_FEED || {}).slots || {}, o = {}; for (const n in S0) o[n] = (S0[n].kind || '') + ':' + (S0[n].pid || S0[n].id || ''); return o; });
  const errs = (d.errs || []).slice(0, 8);
  const custom = {}, braces = {}; Object.keys(said).forEach(k => { const c = said[k].filter(s => /custom/i.test(s)); if (c.length) custom[k] = c; const b = said[k].filter(s => /\{[a-zA-Z]+\}/.test(s)); if (b.length) braces[k] = b; });
  const res = { name: NAME, prof, opened: true, setup, arrive, desk, deskA, deskB, sheets, gateSaid, gateIn, drawn, custom, braces, shots: log, errs, said };
  if (SHOTS) fs.writeFileSync(path.join(OUT, TAG + '_words_' + prof + '.json'), JSON.stringify(res, null, 1));
  console.log(prof + ': ' + n + ' shots ' + log.join(' ') + '; Custom on ' + Object.keys(custom).length + ' ' + JSON.stringify(custom).slice(0, 300) + '; braces ' + JSON.stringify(braces).slice(0, 300) + '; errors ' + errs.length + ' ' + JSON.stringify(errs).slice(0, 400));
  console.log(prof + ' arrive', JSON.stringify(arrive).slice(0, 400)); console.log(prof + ' desk', JSON.stringify(desk)); console.log(prof + ' gate', gateSaid);
  await d.browser.close(); if (d.server) try { d.server.close(); } catch (e) {}
  return res;
}
module.exports = { run };
if (require.main === module) (async () => { for (const p of PROFS) await run(p); process.exit(0); })().catch(e => { console.error(e); process.exit(1); });
