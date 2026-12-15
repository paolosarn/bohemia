#!/usr/bin/env node
/* ==========================================================================
   HIS PLACE IS EARNED  (HOME BASE 6, 11/28/26, VAMILY rule 497)

   PAOLO 11/28: 'How are buildings in my settlement unlocked... are they tied to killing like the bosses around town... I definitely
   don't want it [where] you just have all buildings unlocked at the very start of the game.' MEASURED BEFORE: all 12 of his buildings
   could go up from the first night; only the kitchen, the main and the purifier came from bosses.
   THE RULING (rule 497): a few basics at the start (garden, wall, tank, shed); the rest earned, realism first (a boss beaten hands over
   what he ran, a person who joins opens the place they would run, a job kind done opens its trade); every locked building greyed on
   the BUILD list with one line from a face saying how to get it; the progress seen at his place. The table is data
   (records/target/bb/home_base.json 'unlocks'), the engine reads it (engine/bohemia_home.js locks()), the map measures what he did.

   DATA (no browser):
     E1  THE TABLE: the start is exactly garden, wall, tank, shed; every other building of his (the lot builds and his own places) has a
         row with at least one way in, a 'short' for the greyed row (22 letters at most) and a 'how' line for the face (160 at most);
         every way is a kind the engine reads, every boss way a verb a boss of act one hands over (boss_act_one.json), every person
         way a follower of the camp (retinue.json), every job way a job kind the board plays (bohemia_job_kinds.js BUILT), every found way a material and a count (ECONOMY FIVE's
         home_worth.json names them; nothing hands one yet);
         P0 PLANTED: a way naming a verb no boss hands reads red
     E2  THE ENGINE: nothing done opens the four and nothing else; each way in the table opens its building on its own; P1 PLANTED: the
         old table (every building open) reads red on the first half
   ON THE DEMO, a phone upright and sideways, a NEW GAME (nothing beaten, nobody hired, nobody living there), his place planted:
     D1  THE BUILD LIST: a real tap on a middle plot opens BUILD (and on MORE: HOME BASE 7's plan G, the first desk is three until one is bought); the eight not earned are greyed, each saying how in its own short
         words, the four basics are not; the progress reads 4 OF 14 BUILDINGS OPEN (13 from BOSSES 11/29: THE SOIL's FIELDS, 14 from BOSSES TWO 12/4: THE SEED's STORE, rule 497; the words read off the table); P2 PLANTED: the old desk (nothing locked) reads red
     D2  A TAP SAYS HOW: a real tap on the greyed FORGE has the desk's face say the forge's line (THE SMITH), and nothing goes up
         (no forge at his place, no battery, no tape); P3 PLANTED: a forge put up reads red
     D2b ROW 804 (HOME BASE 8 12/5): THE SMITH found beside his place, the tap on FORGE says where too ('THE SMITH is right next door. On
         your map.') and his map has a FORGE pin there; THE SMITH hidden: no pin, no where; P planted: a pin for the hidden one reads red
     D3  THE MAP REFUSES IT TOO: the map's own build and pay calls say LOCKED for the forge and the pump
     D4  EARNED: THE SMITH beaten out in the world (his verb, the way a boss hands it), he comes home: the forge is open on the list
         (1 BATTERY), the progress reads 5 OF 14, and a real tap on it puts it up; P4 PLANTED: the forge still greyed reads red
   Run: node gates/his_place_is_earned_gate.js [--data] [--only phone_portrait|phone_landscape]
   ========================================================================== */
'use strict';
const DESK = require(require('path').join(__dirname, '../tools/bohemia_home_desk.js'));
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 900) + ']' : '')); };
const done = () => { console.log('HIS PLACE IS EARNED: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };

/* ---------------- DATA ---------------- */
console.log('DATA');
const HB = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8'));
const BOSS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_act_one.json'), 'utf8'));
const RET = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/retinue.json'), 'utf8'));
const JK = fs.readFileSync(path.join(ROOT, 'slices/bohemia_job_kinds.js'), 'utf8');
const H = require(path.join(ROOT, 'engine/bohemia_home.js'));
const U = HB.unlocks || {};
const real = o => Object.keys(o || {}).filter(k => k.charAt(0) !== '_' && o[k] && typeof o[k] === 'object' && !Array.isArray(o[k]));
const mine = real(HB.builds).filter(k => HB.builds[k].name || HB.builds[k].gives || HB.builds[k].cost || HB.builds[k].line).concat(real(HB.places).filter(k => k !== 'words'));
const START = ['garden', 'wall', 'tank', 'shed'];
const verbs = {}; (BOSS.bosses || []).forEach(b => { if (b.verb && b.verb.id) verbs[b.verb.id] = b.n; });
const fol = {}; ((RET.followers || {}).value || []).forEach(f => { fol[f.id] = f.name; });
const built = {}; ((JK.match(/var BUILT = \{([^}]*)\}/) || [])[1] || '').replace(/'([\w-]+)'/g, (m, k) => { built[k] = 1; });
const KINDS = ['boss', 'lives_there', 'clout', 'job', 'hired', 'found', 'dogs', 'dead'];   /* HOME BASE THIRTEEN 12/13 (rule 633(b)): the kennel opens on a dog to breed from, the memorial wall on one of his dead */
function tableBad(U) {
  const bad = [], st = real(U).filter(k => U[k].start).sort();
  if (st.join(',') !== START.slice().sort().join(',')) bad.push('start ' + st.join(','));
  mine.forEach(id => { const u = U[id]; if (!u) { bad.push(id + ' no row'); return; } if (u.start) return;
    if (!(u.by || []).length) bad.push(id + ' no way in');
    if (!u.short || u.short.length > 22) bad.push(id + ' short "' + u.short + '"');
    if (!u.how || u.how.length > 160) bad.push(id + ' how ' + (u.how || '').length);
    (u.by || []).forEach(w => { if (KINDS.indexOf(w.kind) < 0) bad.push(id + ' kind ' + w.kind);
      if (w.kind === 'boss' && !verbs[w.verb]) bad.push(id + ' verb ' + w.verb);
      if (w.kind === 'hired' && !fol[w.who]) bad.push(id + ' follower ' + w.who);
      if (w.kind === 'job' && !built[w.plays]) bad.push(id + ' job ' + w.plays);
      if (w.kind === 'found' && !(w.what && (w.n || 1) >= 1)) bad.push(id + ' found ' + JSON.stringify(w)); }); });
  return bad;
}
const tb = tableBad(U);
const ways = mine.filter(id => U[id] && !U[id].start).map(id => id + ' (' + U[id].by.map(w => w.kind === 'boss' ? verbs[w.verb] : w.kind === 'hired' ? fol[w.who] : w.kind === 'job' ? w.plays : w.kind === 'clout' ? w.at + ' clout' : w.kind === 'found' ? (w.n || 1) + ' ' + w.what + ' found' : w.why || 'somebody').join(' / ') + ')');
ok('E1 THE TABLE: ' + mine.length + ' buildings, the start ' + START.join(', ') + '; earned: ' + ways.join('; '), mine.length === 18 && tb.length === 0, JSON.stringify(tb));   /* 16 to 18: HOME BASE THIRTEEN 12/13 (rule 633(b)), THE KENNEL and THE MEMORIAL WALL join the table; 15 to 16: BOSSES FOUR 12/6, THE COLD ROOM joins the table; 14 to 15: BOSSES THREE 12/5, THE VAT joins the table; 13 to 14: BOSSES TWO 12/4, THE SEED's store joins the table (BOSSES 11/29 brought it 12 to 13 for THE SOIL's fields) */
const Ubad = JSON.parse(JSON.stringify(U)); Ubad.forge.by = Ubad.forge.by.concat([{ kind: 'boss', verb: 'nobody_hands_this' }]);
ok('P0 planted: a way naming a verb no boss hands reads red on E1', tableBad(Ubad).length > 0);
H.setData(HB);
const openOf = f => { const L = H.locks(f); return Object.keys(L).filter(k => L[k].open).sort(); };
const none = openOf({});
const factsFor = w => w.kind === 'boss' ? { verbs: { [w.verb]: 1 } } : w.kind === 'hired' ? { hired: { [w.who]: true } } : w.kind === 'job' ? { plays: { [w.plays]: w.n || 1 } }
  : w.kind === 'clout' ? { clout: w.at } : w.kind === 'found' ? { found: { [w.what]: w.n || 1 } } : w.kind === 'dogs' ? { dogs: w.n || 1 } : w.kind === 'dead' ? { dead: w.n || 1 } : { residents: Array.from({ length: w.n || 1 }, () => ({ why: w.why || 'came' })) };
const each = []; mine.forEach(id => { if (U[id] && !U[id].start) U[id].by.forEach(w => { const o = openOf(factsFor(w)); each.push([id, w.kind, o.indexOf(id) >= 0]); }); });
const noneOk = L => L.join(',') === START.slice().sort().join(',');
ok('E2 THE ENGINE: nothing done opens ' + none.join(', ') + '; each of the ' + each.length + ' ways opens its building on its own (' + each.filter(e => e[2]).length + ' do)', noneOk(none) && each.length >= 8 && each.every(e => e[2]), JSON.stringify(each.filter(e => !e[2])));
const allOpen = JSON.parse(JSON.stringify(HB)); Object.keys(allOpen.unlocks).forEach(k => { if (allOpen.unlocks[k] && typeof allOpen.unlocks[k] === 'object' && !Array.isArray(allOpen.unlocks[k])) allOpen.unlocks[k].start = true; });
H.setData(allOpen); const was = openOf({}); H.setData(HB);
ok('P1 planted: the old table (every building open, ' + was.length + ') reads red on E2', !noneOk(was));
if (process.argv.includes('--data')) done();

/* ---------------- ON THE DEMO ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));
const LOCKED = mine.filter(id => !U[id].start).sort();
const deskOk = (desk, locked) => { const L = desk.filter(r => r.locked).map(r => r.id).sort();
  return L.join(',') === locked.join(',') && desk.filter(r => r.locked).every(r => r.grey && r.em.indexOf(U[r.id].short) === 0) && desk.filter(r => START.indexOf(r.id) >= 0).every(r => !r.locked); };
(async () => {
  for (const prof of PROFS) {
    console.log('ON THE DEMO, ' + prof);
    const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr, errs = [];
    P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap)).catch(() => false)) break; await P.waitForTimeout(250); }
    const openHis = async () => {
      await F.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
      let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on) && !!window.__HOME_PLOTS_DRAWN(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
      if (fr) { for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); } await P.waitForTimeout(2500); }
      return fr; };
    /* a new game: nothing beaten, nobody hired, nobody living there; his place planted on the first good ground */
    const fresh = await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
      for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 30; wagonPut(w);
      const S = BohemiaBosses.state(), L = BohemiaHomeMap.locks();
      return { verbs: Object.keys((S && S.verbs) || {}), hired: Object.keys((window.BohemiaCamp && BohemiaCamp.hired()) || {}), res: BohemiaHomeMap.rec().residents.length, open: Object.keys(L).filter(k => L[k].open).sort() }; });
    ok('D0 a new game: ' + fresh.verbs.length + ' bosses beaten, ' + fresh.hired.length + ' hired, ' + fresh.res + ' living there; the map opens ' + fresh.open.join(', '), noneOk(fresh.open), JSON.stringify(fresh));
    let fr = await openHis();
    if (!fr) { ok('his place opened on the demo', false); await d.close(); continue; }
    let fb = await (await fr.frameElement()).boundingBox();
    /* AMENDED HOME BASE 7 12/4 (plan G: until his first build the desk is three and MORE): a player who wants the whole list taps MORE */
    /* RE-AIMED 12/13 by HOME BASE THIRTEEN (VAMILY rule 633(a), one plan; rule 497(c) kept): the desk shows what he can build now, three at a
       time; what is not earned yet is one tap off it, NEXT TO EARN, every shut building greyed there with its own short words, a tap has his own
       say how (and where), and N OF M OPEN is read there. tapPlot(n, earn): the plot, then (earn) a real tap on NEXT TO EARN */
    const toEarn = async () => { const b = await fr.evaluate(() => { const e = document.querySelector('#sbody .act[data-earn]'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); if (!b) return false; await P.touchscreen.tap(fb.x + b[0], fb.y + b[1]); await P.waitForTimeout(1200); return true; };
    const pageTo = sel => fr.evaluate(sel => { for (let i = 0; i < 8 && !document.querySelector(sel); i++) { const e = document.querySelector('#sbody [data-home=else]'); if (!e) break; e.click(); } return !!document.querySelector(sel); }, sel);
    const tapPlot = async (n, earn) => { const p = await fr.evaluate(n => window.__HOME_PLOT_AT(n), n); if (!p) return null; await P.touchscreen.tap(fb.x + p.x, fb.y + p.y); await P.waitForTimeout(1400); await DESK.more(P, fr); if (earn !== false) await toEarn(); return p; };
    /* RE-AIMED 12/15 by YOUR PLACE TWO (VAMILY rule 652(a)(c)): a new place owns the near row and one lot behind it (the rest are locked and say how
       they open), and where his people sleep takes that one; the build list is opened on an EMPTY plot of his, any row (it was a middle plot) */
    const plotFor = async () => { for (const n of [6, 7, 5, 8, 2, 3, 1, 4]) { const p = await fr.evaluate(n => { const q = window.__HOME_PLOT_AT(n), Y = window.__YP2 ? window.__YP2() : null; return q && q.empty && (!Y || Y.owned.indexOf(n) >= 0) ? q : null; }, n); if (!p) continue; const vis = await fr.evaluate(p => { const e = document.elementFromPoint(p.x, p.y); return !!e && e.id === 'hfeed'; }, p); if (vis) return n; } return 6; };
    const desk = () => fr.evaluate(() => [...document.querySelectorAll('#sbody .act[data-build], #sbody .act[data-place]')].map(e => ({ id: e.dataset.build || e.dataset.place, locked: !!e.dataset.locked, grey: e.classList.contains('hlock') && /inset/.test(getComputedStyle(e).boxShadow) && (() => { const c = getComputedStyle((e.querySelector('em.hcost span') || e)).color.match(/\d+/g).map(Number); return c[0] + c[1] + c[2] > 400; })(), dis: !!e.disabled, bat: ((e.querySelector('.ypc s[data-good=batteries]') || {}).textContent || ''), em: ((e.querySelector('em') || {}).textContent || '').trim() })));
    const earned = () => fr.evaluate(() => { const e = document.querySelector('#sbody .hearned'); return e ? e.textContent.trim() : null; });
    const tapRow = async q => { for (let t = 0; t < 3; t++) { const w = await fr.evaluate(q => { const e = document.querySelector(q); if (!e) return null; e.scrollIntoView({ block: 'center' }); return true; }, q); if (!w) return false; await P.waitForTimeout(500);
      if (/data-(build|place)=/.test(q) && await fr.evaluate(q => { const e = document.querySelector(q); return !!(e && e.classList.contains('ypt')); }, q)) { await DESK.buy(P, fr, q, 1300); return true; }   /* YOUR PLACE ONE (rule 645(b)): a picture picked, then put up */
      const r = await fr.evaluate(q => { const e = document.querySelector(q); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, q); await P.touchscreen.tap(fb.x + r[0], fb.y + r[1]); await P.waitForTimeout(1300); return true; } return false; };
    const closeS = async () => { const c = await fr.evaluate(() => { const x = document.getElementById('close'); if (!x || !document.getElementById('sheet').classList.contains('on')) return null; const r = x.getBoundingClientRect(); return r.width > 1 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) { await P.touchscreen.tap(fb.x + c[0], fb.y + c[1]); await P.waitForTimeout(900); } };
    const mid = await plotFor();
    await tapPlot(mid);
    const d1 = await desk(), e1 = await earned(), o1 = await fr.evaluate(() => BohemiaSettlement.state.open);
    ok('D1 THE BUILD LIST (a real tap on plot ' + mid + ', ' + o1 + '): greyed ' + d1.filter(r => r.locked).map(r => r.id + ' "' + r.em.split(/(?=[A-Z0-9]+\/DAY|\+)/)[0].slice(0, 22) + '"').join(', ') + '; open ' + d1.filter(r => !r.locked).map(r => r.id).join(', ') + '; it reads "' + e1 + '"',
       (o1 === 'build' || o1 === 'hearn') && deskOk(d1, LOCKED) && e1 === START.length + ' OF ' + mine.length + ' BUILDINGS OPEN', JSON.stringify({ d1, e1 }));
    ok('P2 planted: the old desk (nothing locked) reads red on D1', !deskOk(d1.map(r => Object.assign({}, r, { locked: false })), LOCKED));
    const before = await F.evaluate(() => ({ places: (BohemiaHomeMap.rec().places || []).map(p => p.id), tape: (wagonGet() || {}).tape | 0, bats: BohemiaPurse.balance(purseGet(), 'electricity') }));
    await tapRow('#sbody .act[data-place="forge"]');
    const said = await fr.evaluate(() => { const w = document.querySelector('#sbody .who'); const p = w && w.querySelector('.say p'); return { line: p ? p.textContent : null, face: !!(w && w.querySelector('canvas, img')), nm: w && w.querySelector('.nm') ? w.querySelector('.nm').textContent : null, open: BohemiaSettlement.state.open }; });
    const after = await F.evaluate(() => ({ places: (BohemiaHomeMap.rec().places || []).map(p => p.id), tape: (wagonGet() || {}).tape | 0, bats: BohemiaPurse.balance(purseGet(), 'electricity') }));
    const d2ok = (s, a) => /SMITH/.test(s.line || '') && s.face && a.places.indexOf('forge') < 0 && a.tape === before.tape && a.bats === before.bats;
    ok('D2 A TAP SAYS HOW: a real tap on the greyed FORGE: ' + said.nm + ' says "' + said.line + '"; nothing goes up (' + after.places.length + ' built, tape ' + before.tape + ' -> ' + after.tape + ', batteries ' + before.bats + ' -> ' + after.bats + ')', d2ok(said, after), JSON.stringify({ said, before, after }));
    ok('P3 planted: a forge put up reads red on D2', !d2ok(said, Object.assign({}, after, { places: after.places.concat(['forge']) })));
    /* D2b ROW 804 (HOME BASE 8 12/5, rule 497(c) 'the map can point to where'): THE SMITH found on his map (the sign read, the state the
       sign writes) right beside his place; a real tap on the greyed FORGE: the face says how, then where (THE SMITH, next door) and
       'On your map.', and his map carries a FORGE pin on THE SMITH's block. P planted: THE SMITH still hidden: no pin there, and the
       line never names where he is (a hidden boss is found by a sign, never by the desk) */
    const where = async (found) => { const sp = await F.evaluate(found => { const r = BohemiaHomeMap.rec(), S = BohemiaHisMap.state(), at = [r.planted.x + 1, r.planted.y];
        if (found) S.boss.found['THE SMITH'] = { x: at[0], y: at[1] }; else delete S.boss.found['THE SMITH']; try { BohemiaHisMap.lift(at[0], at[1]); } catch (e) {} return at; }, found);
      await tapRow('#sbody .act[data-place="forge"]');   /* the desk D2 left open: the same row, tapped again */
      const s2 = await fr.evaluate(() => { const w = document.querySelector('#sbody .who'); const p = w && w.querySelector('.say p'); return { line: p ? p.textContent : null }; });
      const pin = await F.evaluate(at => BohemiaHisMap.pins().filter(p => p.x === at[0] && p.y === at[1])[0] || null, sp);
      await F.evaluate(at => { delete BohemiaHisMap.state().boss.found['THE SMITH']; try { BohemiaHisMap.lift(at[0], at[1]); } catch (e) {} }, sp);
      return { at: sp, line: s2.line, pin }; };
    const w1 = await where(true), w0 = await where(false);
    const d2bOk = (a, b) => /SMITH/.test(a.line || '') && /THE SMITH is right next door\. On your map\./.test(a.line || '') && !!a.pin && a.pin.k === 'word' && a.pin.w === 'FORGE'
      && !b.pin && !/THE SMITH is /.test(b.line || '');
    ok('D2b (row 804) THE SMITH found beside his place, a tap on FORGE: "' + w1.line + '"; his map\'s pin there: ' + JSON.stringify(w1.pin) + '; THE SMITH hidden: "' + w0.line + '", pin ' + JSON.stringify(w0.pin), d2bOk(w1, w0), JSON.stringify({ w1, w0 }));
    ok('P planted: the pin dropped for a hidden SMITH, and a line with no where, each read red on D2b', !d2bOk(w1, Object.assign({}, w0, { pin: { k: 'word', w: 'FORGE' } })) && !d2bOk(Object.assign({}, w1, { line: 'No forge without somebody who knows metal.' }), w0));
    const d3 = await F.evaluate(() => ({ build: BohemiaHomeMap.placeBuild('forge'), pay: BohemiaHomeMap.payGoods('pump') }));
    ok('D3 THE MAP REFUSES IT TOO: the forge ' + JSON.stringify(d3.build.why || d3.build) + ', the pump ' + (d3.pay.locked ? 'locked: "' + d3.pay.how + '"' : JSON.stringify(d3.pay)), d3.build && d3.build.why === 'LOCKED' && d3.pay && d3.pay.locked === true && !!d3.pay.how, JSON.stringify(d3));
    await closeS();
    /* THE SMITH beaten out in the world: his verb, the way a boss hands it (bohemia_bosses.js grant); he comes home */
    await F.evaluate(() => { const S = BohemiaBosses.state(); const r = (BohemiaBosses.data().bosses || []).filter(b => b.verb && b.verb.id === 'smelt')[0]; S.verbs.smelt = { from: r ? r.n : 'THE SMITH', day: DAY.day, last: null, uses: 0 }; });
    fr = await openHis();
    if (!fr) { ok('D4 his place opened again', false); await d.close(); continue; }
    fb = await (await fr.frameElement()).boundingBox();
    await tapPlot(await plotFor(), false); await pageTo('#sbody .act[data-place="forge"]');
    const d4 = await desk(), fg = d4.filter(r => r.id === 'forge')[0] || {};
    await fr.evaluate(() => { try { openB('build'); } catch (e) {} }); await P.waitForTimeout(500); await toEarn();
    const dl4 = await desk(), e4 = await earned();
    const bk4 = await fr.evaluate(() => { const e = document.querySelector('#sbody [data-home=back]'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    if (bk4) { await P.touchscreen.tap(fb.x + bk4[0], fb.y + bk4[1]); await P.waitForTimeout(1200); }   /* BACK, the plan: as a thumb goes back from the list */
    const back4 = await fr.evaluate(() => BohemiaSettlement.state.open); await pageTo('#sbody .act[data-place="forge"]');
    for (let i = 0, a = null; i < 30; i++) { const b = await fr.evaluate(() => { const e = document.querySelector('#sbody .act[data-place="forge"]'); if (!e) return null; const r = e.getBoundingClientRect(); return Math.round(r.top) + ',' + Math.round(r.left); }); if (b && b === a) break; a = b; await P.waitForTimeout(150); }   /* the sheet stops sliding first, as a thumb waits */
    const d4ok = (fg, e) => !fg.locked && !fg.dis && (/^1 BATTERY/.test(fg.em) || fg.bat === '1') && e === (START.length + 1) + ' OF ' + mine.length + ' BUILDINGS OPEN';   /* RE-AIMED 12/13 by YOUR PLACE ONE (rule 645(e)): its price is the battery's picture and a 1 (it was the words 1 BATTERY) */
    const hit4 = await fr.evaluate(() => { const e = document.querySelector('#sbody .act[data-place="forge"]'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { r: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], at: h ? (h.closest('.act') || h).textContent.slice(0, 30) : null, vh: innerHeight }; });
    await tapRow('#sbody .act[data-place="forge"]');
    const said4 = await fr.evaluate(() => ({ open: BohemiaSettlement.state.open, line: ((document.querySelector('#sbody .say p') || {}).textContent || ''), bought: window.__HOME_BOUGHT || null }));
    const up = await F.evaluate(() => (BohemiaHomeMap.rec().places || []).map(p => p.id));
    ok('D4 EARNED: THE SMITH beaten, the forge reads "' + fg.em + '", the list "' + e4 + '"; a real tap puts it up (' + up.join(', ') + ')', d4ok(fg, e4) && up.indexOf('forge') >= 0 && deskOk(dl4, LOCKED.filter(k => k !== 'forge')), JSON.stringify({ fg, e4, up, back4, hit4, said4, d4, dl4 }));
    ok('P4 planted: the forge still greyed reads red on D4', !d4ok(Object.assign({}, fg, { locked: true }), e4));
    ok('D5 no page error while he does it', errs.length === 0, JSON.stringify(errs));
    await P.screenshot({ path: path.join(require('os').tmpdir(), 'hb6_earned_' + prof + '.png') });
    await d.close();
  }
  done();
})().catch(e => { console.error(e); process.exit(1); });
