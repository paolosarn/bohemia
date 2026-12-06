#!/usr/bin/env node
/* ==========================================================================
   THE COOL PLACE  (HOME BASE 9, 12/6/26, VAMILY rule 535(b); rules 522(b), 343, 495, 542, 556)

   PAOLO 12/6 (rule 535): 'vacuum sealing a piece of meat in plastic with just a straw in a Ziploc bag... maybe this means something to
   us'; 535(b): 'sealed and kept cool (the storm drains, a cooler, a cellar at his place) longer still; the numbers in ECONOMY's one
   table'. Research and the cooked design: records/BOHEMIA_HOME_BASE_THE_COOL_PLACE_12_6_26.md. MEASURED BEFORE: a cut taken home
   turned in a day like one carried; THE COLD ROOM, whose line says 'nothing turns in here', kept nothing.

   ENGINE (engine/bohemia_home.js cool*, pure; the numbers carcass.json meat_stash.cool):
     C1  the cool places are the builds whose row names one (the water tank's pit cellar, the cold room); the best standing sets the
         pace; a cut in the hold ages its minutes / the pace (x the sealed number when sealed); none standing, PUT refused
     C2  PUT takes only the meat out of the stash; TAKE brings up the cut that turns first, as many as the stash has room for
   ON THE DEMO, upright and sideways (his place planted, a water tank standing, three cuts in the stash), every finger a real tap:
     C3  a tap on the water tank: its sheet says the cellar and its days, PUT THE MEAT IN and TAKE THE MEAT on the glass at 44 points;
         sideways along the bottom (rule 498's next), never under the phone (it steps aside)
     C4  PUT THE MEAT IN: the stash's cuts go down, the line says so, TAKE says how many and when the first turns
     C5  THE CLOCK: a day passes (the map's own advance): a control cut left in the stash is GONE; the cuts down there are still there
         with half their day left
     C6  TAKE THE MEAT: they come back to the stash, their names reading FRESH or TURNING with the hours, the hold empty
     C7  THE COLD ROOM standing beside it: the hold's pace is the cold room's (4), its sheet says 4 days
   PLANTED: the hold aged at the stash's pace (the place's number taken out): C5 reads red (the cuts down there gone too).
   Run: node gates/the_cool_place_gate.js [--engine] [--only phone_portrait]
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 700) + ']' : '')); };
const done = () => { console.log('THE COOL PLACE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };

/* ---------------- ENGINE ---------------- */
const H = require(path.join(ROOT, 'engine/bohemia_home.js'));
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8'));
const MEAT = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/carcass.json'), 'utf8')).meat_stash;
H.setData(DATA);
const K = MEAT.cool;
console.log('ENGINE');
{ const kinds = H.coolKinds(), none = H.coolHere(['garden', 'wall'], K), cel = H.coolHere(['garden', 'tank'], K), cold = H.coolHere(['tank', 'coldroom'], K);
  ok('C1 the cool places are the rows that name one (' + JSON.stringify(kinds) + '); a garden and a wall: none; the tank: the cellar x' + (cel && cel.pace) + '; the tank and the cold room: the cold room x' + (cold && cold.pace),
    kinds.tank === 'cellar' && kinds.coldroom === 'coldroom' && !none && cel && cel.kind === 'cellar' && cel.pace === K.cellar.value && cold && cold.kind === 'coldroom' && cold.pace === K.coldroom.value && K.coldroom.value > K.cellar.value && K.cellar.value > 1);
  /* the one clock, as the stash keeps it (bohemia_carcass.js age: minutes off, gone at nought) */
  const age = (it, m) => { it.fresh -= m; return it.fresh > 0; };
  const r = H.make('C'); H.plant(r, { x: 1, y: 1 }, 2, null);
  const cut = (f, sealed) => ({ id: 'meat', kind: 'meat', meat: 'meat', label: 'bison', fresh: f, sealed: !!sealed });
  const no = H.coolPut(r, [cut(1440)], null);
  const p = H.coolPut(r, [cut(1440), { id: 'tape', kind: 'goods' }, cut(1440, true), cut(600)], cel);
  ok('C2 PUT: none standing refused (' + no.why + '); with the cellar the three cuts go down, the tape stays in the stash (' + p.n + ' down, ' + (p.bag || []).map(x => x.id).join(',') + ' kept)', !no.ok && no.why === 'NO_COOL_PLACE' && p.ok && p.n === 3 && p.bag.length === 1 && p.bag[0].id === 'tape' && H.coolHeld(r).length === 3);
  const g1 = H.coolAge(r, 1440, cel, K, age), f = H.coolHeld(r).map(x => x.fresh);
  ok('C1 a day at the cellar: the plain cut keeps ' + f[0] + ' of 1440 (x' + K.cellar.value + '), the sealed one ' + f[1] + ' (x' + (K.cellar.value * K.sealed.value) + '), the 600 one gone (' + g1 + ' gone)',
    g1 === 1 && f.length === 2 && f[0] === 1440 - 1440 / K.cellar.value && Math.round(f[1]) === Math.round(1440 - 1440 / (K.cellar.value * K.sealed.value)));
  const t1 = H.coolTake(r, 1), t2 = H.coolTake(r, 0);
  ok('C2 TAKE with room for one: the one that turns first comes up (' + t1.up.map(x => x.fresh).join(',') + '), the other stays; no room: STASH_FULL', t1.ok && t1.n === 1 && t1.up[0].fresh === f[0] && H.coolHeld(r).length === 1 && !t2.ok && t2.why === 'STASH_FULL');
  const back = H.load(H.save(r), 'C'); ok('C2 the hold is kept with his place (saved and loaded: ' + (back.cool || []).length + ')', (back.cool || []).length === 1); }
if (process.argv.includes('--engine')) done();

/* ---------------- ON THE DEMO ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const ONLY = arg('--only');
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !ONLY || p === ONLY);
async function setUp(F) {
  return F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2;
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 60; w.food = 12; wagonPut(w);
    const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 20, 'gate', 'gate', DAY.day);
    try { BohemiaLotBuild.start(bk, P0, { x: 0, y: 0 }, 'tank', DAY.day, lotHoldFor(BohemiaBetween.mine())); } catch (e) {}
    for (let q = 0; q < 2; q++) { for (const k in bk.lots) bk.lots[k].done = true; DAY.day = DAY.day + 1; try { lotWake(); } catch (e) {} }
    const C = BohemiaCarcass, b = C.bag().filter(it => it && it.kind !== 'meat'); b.push(C.cutItem('meat', 'bison', 40, 'bison'), C.cutItem('meat', 'boar', 40, 'boar'));
    C.bagPut(b); return { at, cuts: C.bag().filter(it => it.kind === 'meat').length, cool: BohemiaHomeMap.cool() }; });
}
async function openHis(P, F) {
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) return null;
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => !document.getElementById('arrive')).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.waitForTimeout(3500); return fr;
}
const SHEET = () => { const sc = document.getElementById('scene').getBoundingClientRect(), sh = document.getElementById('sheet').getBoundingClientRect();
  const cut = (e) => [e].concat([...e.querySelectorAll('*')]).some(x => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).overflowX !== 'visible');
  const cuts = [...document.querySelectorAll('#sbody .acts .act')].filter(e => e.offsetParent && cut(e)).map(e => e.textContent.replace(/\s+/g, ' ').trim().slice(0, 30));
  const b = q => { const e = document.querySelector(q); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return { t: e.textContent.replace(/\s+/g, ' ').trim(), h: Math.round(r.height), off: !!e.disabled, on: r.left >= sc.left - 1 && r.right <= sc.right + 1 && r.top >= sc.top - 1 && r.bottom <= sc.bottom + 1, x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const say = document.querySelector('#sbody .say p') || document.querySelector('#sbody .who p') || document.querySelector('#sbody .who');
  return { side: sc.width > sc.height, W: Math.round(sc.width), H: Math.round(sc.height), S: [sh.left - sc.left, sh.top - sc.top, sh.right - sc.left, sh.bottom - sc.top].map(Math.round), say: say ? say.textContent.replace(/\s+/g, ' ').trim() : '', put: b('#sbody [data-cool="put"]'), take: b('#sbody [data-cool="take"]'), thing: window.__HOME_THING || null, cuts: cuts, phone: (function () { try { const ph = window.top.document.getElementById('bohphone'); if (!ph) return false; const cs = window.top.getComputedStyle(ph); return !ph.classList.contains('away') && cs.display !== 'none' && +cs.opacity > .05; } catch (e) { return false; } })() }; };   /* rule 542: the phone steps aside while a sheet is open */

(async () => {
  for (const prof of PROFS) {
    console.log('ON THE DEMO, ' + prof);
    const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr;
    for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap && window.BohemiaCarcass && BohemiaCarcass.ready())).catch(() => false)) break; await P.waitForTimeout(250); }
    const set = await setUp(F);
    const fr = await openHis(P, F);
    ok('C3 his place opens with the tank standing and ' + set.cuts + ' cuts in the stash (the hold: ' + JSON.stringify(set.cool && { kind: set.cool.kind, pace: set.cool.pace, stash: set.cool.stash }) + ')', !!fr && set.cuts === 2 && set.cool && set.cool.kind === 'cellar', JSON.stringify(set));
    if (!fr) { await d.close(); continue; }
    const fb = async () => (await fr.frameElement()).boundingBox();
    const tapAt = async (w) => { const b = await fb(); await P.touchscreen.tap(b.x + w.x, b.y + w.y); };
    const tank = await fr.evaluate(() => { const bk = window.parent.lotBookFor(window.parent.BohemiaBetween.mine()); for (const k in bk.lots) if (bk.lots[k].id === 'tank') return 'h' + parseInt(k, 10); return null; });
    const openTank = async () => { for (let t = 0; t < 3; t++) { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? { x: x.x, y: x.y } : null; }, tank); if (w) await tapAt(w); for (let i = 0; i < 15; i++) { await P.waitForTimeout(200); if (await fr.evaluate(k => BohemiaSettlement.state.open === k && !!document.querySelector('#sbody [data-cool="put"]'), tank)) { await P.waitForTimeout(900); return true; } } } return false; };
    const SHOT = async (nm) => { if (process.env.COOL_SHOTS) await P.screenshot({ path: path.join(process.env.COOL_SHOTS, prof + '_' + nm + '.png') }); };   /* the card's pictures, when asked */
    const o3 = await openTank(), s3 = await fr.evaluate(SHEET); await SHOT('1_tank');
    const days = await F.evaluate(() => BohemiaHomeMap.cool().daysOf.cellar);
    const laid = s3.side ? s3.S[2] - s3.S[0] >= s3.W * .9 && s3.S[3] >= s3.H - 2 : s3.S[3] >= s3.H - 2;
    ok('C3 a real tap on the water tank: "' + s3.say.slice(0, 140) + '"; PUT "' + (s3.put && s3.put.t) + '" ' + (s3.put && s3.put.h) + ' px, TAKE "' + (s3.take && s3.take.t) + '" ' + (s3.take && s3.take.h) + ' px, on the glass, laid along the bottom, the phone stepped aside, no words cut (' + (s3.cuts.join(' | ') || 'none') + ')',
      o3 && new RegExp('Meat keeps ' + days + ' days').test(s3.say) && s3.put && !s3.put.off && s3.put.on && s3.put.h >= 44 && /2 FROM THE STASH/.test(s3.put.t) && s3.take && s3.take.off && s3.take.on && s3.take.h >= 44 && laid && !s3.phone && !s3.cuts.length, JSON.stringify(s3));
    /* C4 PUT */
    if (s3.put) await tapAt(s3.put);
    for (let i = 0; i < 15; i++) { await P.waitForTimeout(200); if (await F.evaluate(() => BohemiaHomeMap.cool().held.length === 2)) break; }
    await P.waitForTimeout(900);
    const s4 = await fr.evaluate(SHEET), c4 = await F.evaluate(() => { const c = BohemiaHomeMap.cool(); return { held: c.held.length, stash: c.stash, first: c.first }; });
    await SHOT('2_put');
    ok('C4 PUT THE MEAT IN: both cuts down (' + c4.held + ' held, ' + c4.stash + ' in the stash); "' + s4.say + '"; TAKE "' + (s4.take && s4.take.t) + '"',
      c4.held === 2 && c4.stash === 0 && /Down it goes/.test(s4.say) && s4.take && !s4.take.off && /2 DOWN THERE/.test(s4.take.t) && new RegExp(c4.first + 'H').test(s4.take.t), JSON.stringify({ c4, s4 }));
    /* C5 THE CLOCK: a control cut in the stash, then a day on the map's own clock */
    const clock = async (planted) => F.evaluate(async (planted) => {
      const C = BohemiaCarcass, b = C.bag(); b.push(C.cutItem('meat', 'coyote', 40, 'coyote')); C.bagPut(b);
      const K = C.data().meat_stash.cool, keep = K.cellar.value; if (planted) K.cellar.value = 1;   /* the place's own number taken out */
      try { for (let i = 0; i < 24; i++) advance(60); } finally { K.cellar.value = keep; }
      const c = BohemiaHomeMap.cool(); return { stash: C.bag().filter(it => it.kind === 'meat').map(it => it.label + ':' + it.fresh), held: c.held.map(h => h.label + ':' + h.fresh), first: c.first }; }, planted);
    const c5 = await clock(false);
    ok('C5 A DAY PASSES: the control cut in the stash is gone (' + (c5.stash.join(',') || 'none') + '); down there ' + c5.held.join(', ') + ', the first turns in ' + c5.first + ' h',
      c5.stash.length === 0 && c5.held.length === 2 && c5.held.every(h => +h.split(':')[1] > 0 && +h.split(':')[1] <= 1440 - 1440 / (K.cellar.value + .01)), JSON.stringify(c5));
    /* C6 TAKE */
    await fr.evaluate(() => { const c = document.getElementById('close'); if (c && BohemiaSettlement.state.open) c.click(); }); await P.waitForTimeout(700);
    await fr.evaluate(() => { window.postMessage({ type: 'BOHEMIA_HOME', home: JSON.parse(JSON.stringify(window.parent.BohemiaHomeMap.state())), plan: null }, '*'); }); await P.waitForTimeout(700);
    const o6 = await openTank(), s6a = await fr.evaluate(SHEET);
    if (s6a.take) await tapAt(s6a.take);
    for (let i = 0; i < 15; i++) { await P.waitForTimeout(200); if (await F.evaluate(() => BohemiaHomeMap.cool().held.length === 0)) break; }
    await P.waitForTimeout(800);
    const s6 = await fr.evaluate(SHEET), c6 = await F.evaluate(() => ({ held: BohemiaHomeMap.cool().held.length, names: BohemiaCarcass.bag().filter(it => it.kind === 'meat').map(it => it.name) }));
    ok('C6 TAKE THE MEAT: the hold empty (' + c6.held + '), the stash holds ' + c6.names.map(n => '"' + n + '"').join(', ') + '; "' + s6.say + '"',
      o6 && c6.held === 0 && c6.names.length === 2 && c6.names.every(n => /\d+h/.test(n)) && /Up it comes/.test(s6.say), JSON.stringify({ c6, s6 }));
    /* C7 THE COLD ROOM */
    const c7 = await F.evaluate(() => { const bk = lotBookFor(BohemiaBetween.mine()); let free = 0; while (bk.lots[free + ',0']) free++; bk.lots[free + ',0'] = { id: 'coldroom', done: true, day: DAY.day }; const c = BohemiaHomeMap.cool(); delete bk.lots[free + ',0']; return { kind: c.kind, pace: c.pace, days: c.days }; });
    ok('C7 THE COLD ROOM standing beside the tank: the hold is the cold room\'s (' + c7.kind + ', x' + c7.pace + ', ' + c7.days + ' days)', c7.kind === 'coldroom' && c7.pace === K.coldroom.value && c7.days === Math.round(MEAT.keep_h.value * K.coldroom.value / 24), JSON.stringify(c7));
    /* PLANTED: the hold at the stash's pace */
    const back = await F.evaluate(() => { const r = BohemiaHomeMap.rec(), C = BohemiaCarcass; const meat = C.bag().filter(it => it.kind === 'meat'); C.bagPut(C.bag().filter(it => it.kind !== 'meat')); r.cool = meat.map(it => Object.assign(it, { fresh: 1440 })); return r.cool.length; });
    const c8 = await clock(true);
    ok('P planted: the hold aged at the stash\'s pace, the cuts down there are gone too (' + (c8.held.join(',') || 'none') + '): C5 reads red', back === 2 && !(c8.stash.length === 0 && c8.held.length === 2), JSON.stringify(c8));
    await d.close();
  }
  done();
})().catch(e => { console.error(e); process.exit(1); });
