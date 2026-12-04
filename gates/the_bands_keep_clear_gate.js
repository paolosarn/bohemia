#!/usr/bin/env node
/* THE BANDS KEEP CLEAR (WORLD 23, 12/4/26; VAMILY rules 502(b), 499(h); WORLD 21's NEXT (1) 'the roaming parties stepping away from a
   far stronger company'). Paolo 11/30: 'I'm just getting a bunch of killers, racking them up, getting more and more, and then I'm still
   facing like one or two enemies.' Battle Brothers first: its roaming parties avoid a stronger party on the map ('make it avoid
   stronger parties', bb_all/0626_Developer Posts.txt L528), and none sees farther than you by day. BEFORE (measured on the demo, twelve
   killers of level 10, day 20): a band under his company's line walked straight at him and through him (closest 0 blocks); it only
   scattered at the touch of a chase. Record: records/BOHEMIA_WORLD_TWENTY_THREE_THE_BANDS_KEEP_CLEAR_12_4_26.md.

   THE FILES (no browser):
     K1 THE STEP (engine/bohemia_parties.js shy): a band that sees and fears him steps one block farther from him each step, straight
        before slanted, nearest its own way among the outward steps; once it loses sight it keeps clear `after` more steps from where it
        last saw him, then walks its way again; cornered at the valley's edge it stands; with no company out (him null) every side step
        is gone; it says which bands turned, once
     K2 ADVANCE: a side step is never read as arriving (arriving is read against where it was going); a band nobody frightened walks
        exactly as before (the sign step, the turn for home)
     K3 ONE THING, ONE PLACE: the living map's settle reads the side step (targetOf) and the map carries the module byte for byte; the
        page hands shy its three reads (his cell, the map's own sight mapSees, BESTIARY's weaker) and types no number and no word
     K4 THE DATA: the felt number in the one table (records/target/bb/party_math.json roaming.stands.keeps_clear_steps), the words in
        records/target/BOHEMIA_THE_BANDS_KEEP_CLEAR.json (draft, plain English, no number typed)
   THE REAL PAGE (the demo, a phone upright, no fog, day 20, his company swapped as the crew screen keeps it):
     K5 TWELVE KILLERS OF LEVEL 10: three of the valley's bands under his line, each set walking down a stretch of open ground (13
        blocks, no town's) with him standing four blocks up it, the map's own clock 30 blocks: each turns before it reaches him
        (closest 2 or more), its plate says the file's word, the road line names it
     P1 PLANTED: the step count taken out of the table in memory: the same bands walk to him (closest 1 or less)
     K6 A CARAVAN NEVER RUNS (BESTIARY's never_runs): a caravan up the same way walks to him
     K7 THE ONE HE CHASES: his man says the file's line with his face when the band he is chasing turns
     K8 A NEW CREW (the recruits the demo starts with): nobody fears them; nothing turns
     K9 nothing threw
   node gates/the_bands_keep_clear_gate.js        CLEAR_FILES=1 the files only. About 2 minutes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nTHE BANDS KEEP CLEAR: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const P = require(path.join(ROOT, 'engine/bohemia_parties.js'));
const cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
const band = (id, x, y, tx, ty, agenda) => ({ id, agenda: agenda || 'patrol', from: { faction: 'Reds', x: 0, y: 0 }, to: { x: tx, y: ty }, at: { x, y }, arrived: false, left: false });
{
  /* K1 the step */
  const him = { x: 13, y: 10 }, seesR = (r) => (p) => cheb(p.at, him) <= r, o = { n: 96, after: 3, sees: seesR(4), fears: () => true };
  const a = [band('a', 10, 10, 20, 10)], trail = [], turned = [];
  for (let s = 0; s < 9; s++) { turned.push(P.shy(a, him, o).length); P.advance(a, 1, 1); trail.push([a[0].at.x, a[0].at.y]); }
  const away = trail.slice(0, 5).every((t, i) => t[0] === 9 - i && t[1] === 10);   /* straight back along its own row, five steps (seen at 4, then 3 more, then the last) */
  const back = trail[5][0] === 6 && trail[5][1] === 10;                             /* then its way again */
  const once = turned[0] === 1 && turned.slice(1, 5).every(n => n === 0);
  /* a slanted band side-steps toward its way: walking to (10,20) from (10,10) with him at (13,10): the outward steps that keep nearest (10,20) */
  const b = [band('b', 10, 10, 10, 20)]; P.shy(b, him, o); const side = b[0].flee;
  /* cornered at the edge: nowhere farther, it stands */
  const c = [band('c', 0, 0, 20, 20)], hc = { x: 1, y: 1 }; P.shy(c, hc, { n: 96, after: 3, sees: () => true, fears: () => true });
  const stands = c[0].flee && c[0].flee.x === 0 && c[0].flee.y === 0;
  /* no company out: every side step gone */
  const e = [band('e', 10, 10, 20, 10)]; P.shy(e, him, o); const had = !!e[0].flee; P.shy(e, null, {}); const gone = had && !e[0].flee && !e[0].wary;
  /* a band he does not frighten, or that cannot see him, never side-steps */
  const f = [band('f', 10, 10, 20, 10)]; P.shy(f, him, { n: 96, after: 3, sees: seesR(4), fears: () => false }); const g = [band('g', 2, 10, 20, 10)]; P.shy(g, him, o);
  ok('K1 THE STEP: seen at 4 blocks, it steps straight back ' + JSON.stringify(trail.slice(0, 5)) + ', keeps clear 3 steps out of sight, then its way again ' + JSON.stringify(trail[5]) +
     '; turned once (' + turned.join('') + '); a slanted band side-steps toward its way ' + JSON.stringify(side) + '; cornered it stands (' + stands + '); no company: gone (' + gone + '); unfrightened or unseen: none (' + (!f[0].flee) + ', ' + (!g[0].flee) + ')',
     away && back && once && side && side.x === 9 && side.y === 11 && stands && gone && !f[0].flee && !g[0].flee);
  /* K2 advance */
  const h = [band('h', 10, 10, 11, 10)]; h[0].flee = { x: 9, y: 10 }; P.advance(h, 1, 1); const notArr = h[0].at.x === 9 && !h[0].arrived;
  const i0 = [band('i', 10, 10, 9, 10)]; i0[0].flee = { x: 9, y: 10 }; P.advance(i0, 1, 1); const arrOnWay = i0[0].arrived === true;   /* a side step that lands on its own goal is an arrival */
  const plain = [band('j', 10, 10, 14, 13)], ref = { x: 10, y: 10 }, R = [];
  for (let s = 0; s < 12; s++) { P.advance(plain, 1, 1); const tgt = s < 4 ? { x: 14, y: 13 } : { x: 0, y: 0 }; ref.x += Math.sign((s < 4 ? 14 : 0) - ref.x); ref.y += Math.sign((s < 4 ? 13 : 0) - ref.y); R.push(plain[0].at.x === ref.x && plain[0].at.y === ref.y); }
  ok('K2 ADVANCE: a side step away from its goal is not an arrival (' + notArr + '), one onto its goal is (' + arrOnWay + '); a band nobody frightened walks the sign step and turns for home as before (' + R.filter(Boolean).length + ' of 12)',
     notArr && arrOnWay && R.every(Boolean));
  /* K3 one thing, one place */
  const LM = rd('engine/bohemia_livingmap.js'), MAP = rd('slices/BOHEMIA_CITY_WORLD.html');
  const i = MAP.indexOf('/* ==== engine/bohemia_livingmap.js ==== */\n'), j = MAP.indexOf('\n/* ==== /engine/bohemia_livingmap.js ==== */');
  const byte = i >= 0 && j > i && MAP.slice(i + '/* ==== engine/bohemia_livingmap.js ==== */\n'.length, j) === LM.replace(/\n+$/, '');
  const settle = /function targetOf\(p\) \{ return p\.flee \|\| \(p\.arrived \? p\.from : p\.to\); \}/.test(LM);
  const a0 = MAP.indexOf('function partiesKeepClear()'), a1 = MAP.indexOf('function partiesKeepClearStep('), glue = MAP.slice(a0, MAP.indexOf('\n}\n', a1) + 3);
  const reads = /BohemiaParties\.shy\(/.test(glue) && /mapSees\(x, y\)/.test(glue) && /BohemiaBandStands\.weaker\(/.test(glue) && /keeps_clear_steps/.test(glue) && /KEEP_CLEAR\.words/.test(glue);
  const typed = /(after|steps)\s*[:=]\s*\d/.test(glue) || /'[A-Z][A-Z ]{6,}'/.test(glue) || /they have seen you/i.test(glue);
  const steps = /livingMapSteps[\s\S]{0,700}partiesKeepClearStep\(ps, kc\); var r = BohemiaLivingMap\.step/.test(MAP);
  ok('K3 ONE THING, ONE PLACE: settle reads the side step (' + settle + '), the map carries the module byte for byte (' + byte + '); the page hands shy his cell, mapSees and weaker each step (' + (reads && steps) + ') and types no number or word (' + !typed + ')',
     settle && byte && reads && steps && !typed);
  /* K4 the data */
  const PM = JSON.parse(rd('records/target/bb/party_math.json')), K = PM.roaming.value.stands.keeps_clear_steps;
  const W = JSON.parse(rd('records/target/BOHEMIA_THE_BANDS_KEEP_CLEAR.json')), w = W.words || {};
  const SPANISH = /\b(jefe|s[ií]|claro|amigo|mira|bueno|gracias|v[aá]monos|hermano|vato|pues|oye|ese|mijo|cabr[oó]n|pinche|qu[eé])\b|[¿¡ñáéíóú]/i;
  const all = [w.plate, w.road, w.man, w.tag];
  ok('K4 THE DATA: ' + K + ' steps in the one table (' + !!PM.roaming.keeps_clear_why + '); the words draft (' + W.draft + '), all four, {who} on the road, plain English, no number',
     K > 0 && PM.roaming.keeps_clear_ours === true && W.draft === true && all.every(t => typeof t === 'string' && t.length > 3) && /\{who\}/.test(w.road) && !all.some(t => SPANISH.test(t) || /\d/.test(t)));
}
if (process.env.CLEAR_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ keepCards: true, engage: true, fog: false }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  /* the scene: day 20; a stretch of open ground (13 blocks in a row, none of it a town's) is found once; each band (under his line, or
     any, or a caravan) is set walking down it from its west end toward its east end, he stands four blocks up it, the clock runs 30
     blocks of the map's own advance; the band is the valley's own (its faction, its men by the map's own size, its plate); every
     band is put back after */
  const SCENE = (o) => fr.evaluate((o) => {
    T.day = 20; DAY.day = 20; window.__COMPANY_STRENGTH = null; HUNT = null; PARTY_CHASE = null; try { travelStop(); } catch (e) {}
    var S = partyV('roaming').stands, keep = S.keeps_clear_steps; if (o.off) delete S.keeps_clear_steps;
    var ps = partiesAll(), home = [city.x, city.y], said = [], TEN = window.BohemiaMaterials && BohemiaMaterials.ten, say0 = TEN && TEN.say;
    if (TEN) TEN.say = function (m) { said.push(m); return say0 ? say0.apply(this, arguments) : null; };
    if (!window.__KC_ROW) { var N = om.n;
      for (var y = 8; y < N - 8 && !window.__KC_ROW; y++) for (var x = 8; x < N - 22 && !window.__KC_ROW; x++) {
        var clear = true; for (var k = -6; k <= 18 && clear; k++) for (var dy2 = -6; dy2 <= 6 && clear; dy2++) if (townGround(x + k, y + dy2)) clear = false;
        if (clear) window.__KC_ROW = [x, y]; } }
    var R0 = window.__KC_ROW; if (!R0) return { none: true };
    var pm = partyMath('roaming', { x: R0[0] + 4, y: R0[1] }), out = [], t0 = KEEP_CLEAR.turned;
    for (var i = 0; i < ps.length && out.length < o.most; i++) {
      var p = ps[i], n = partySizeOf(p), car = p.agenda === 'caravan';
      if (o.caravan ? !car : (car || (!o.any && !BohemiaBandStands.weaker(n, pm, p.agenda, partyV('roaming'))))) continue;
      var keepAll = ps.map(function (q) { return JSON.stringify(q); });
      ps.forEach(function (q) { if (q !== p) { q.at.x = 0; q.at.y = 0; } });   /* the rest of the valley out of the way, put back after */
      p.at.x = R0[0]; p.at.y = R0[1]; p.to = { x: R0[0] + 12, y: R0[1] }; p.arrived = false; delete p.flee; delete p.wary;
      city.x = R0[0] + 4; city.y = R0[1]; KEEP_CLEAR.said = {}; if (o.chase) PARTY_CHASE = p.id;
      var closest = 99, plate = null, line = null, el = document.getElementById('packline'); if (el) el.textContent = '';
      for (var b = 0; b < 30; b++) { advance(10); var dd = Math.max(Math.abs(p.at.x - city.x), Math.abs(p.at.y - city.y)); if (dd < closest) closest = dd; if (!plate && p.flee) plate = partyGoing(p); }
      line = el ? el.textContent : null; PARTY_CHASE = null;
      out.push({ id: p.id, men: n, closest: closest, plate: plate, line: line });
      ps.forEach(function (q, k) { var z = JSON.parse(keepAll[k]); Object.keys(q).forEach(function (kk) { delete q[kk]; }); Object.assign(q, z); });
    }
    city.x = home[0]; city.y = home[1]; if (o.off) S.keeps_clear_steps = keep; if (TEN) TEN.say = say0;
    return { row: R0, line: pm.line, turned: KEEP_CLEAR.turned - t0, out: out, said: said.filter(function (m) { return /^keepclear:/.test(m.id || ''); }).map(function (m) { return { line: m.line, tag: m.tag, who: !!m.who }; }) };
  }, o);
  try {
    await fr.waitForFunction(() => typeof partyMath === 'function' && window.PARTY_MATH && PARTY_MATH.loaded && typeof partiesAll === 'function' && partiesAll() && partiesAll().length && KEEP_CLEAR.words && window.BohemiaBandStands, null, { timeout: 300000 });
    await fr.evaluate(drive.offTheTown).catch(() => null);
    const W = JSON.parse(rd('records/target/BOHEMIA_THE_BANDS_KEEP_CLEAR.json')).words;
    /* K8 the recruits first (the demo's own crew) */
    const r0 = await SCENE({ most: 3, any: true });
    ok('K8 A NEW CREW: their line ' + (r0.line && r0.line.stands) + ' men; ' + r0.out.length + ' bands that would fear a strong crew walk on (closest ' + r0.out.map(x => x.closest).join(', ') + '), nothing turned (' + r0.turned + ')',
       r0.line && r0.line.stands < 2 && r0.out.length >= 2 && r0.turned === 0 && r0.out.every(x => !x.plate && x.closest <= 1));
    const co = JSON.parse(rd('banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json'));
    await page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); }, co);
    const r1 = await SCENE({ most: 3 });
    const k5 = r1.out.length >= 2 && r1.out.every(x => x.closest >= 2 && x.plate === W.plate) && r1.out.some(x => x.line && x.line.indexOf(W.road.split('{who}')[1].trim().slice(0, 12)) >= 0);
    ok('K5 TWELVE KILLERS OF LEVEL 10 (line ' + (r1.line && r1.line.stands) + '): ' + r1.out.length + ' bands under it, each turned before it reached him (closest ' + r1.out.map(x => x.closest).join(', ') + '), the plate ' + JSON.stringify(r1.out.map(x => x.plate)) + ', the road ' + JSON.stringify((r1.out.find(x => x.line) || {}).line), k5);
    const p1 = await SCENE({ most: 3, off: true });
    ok('P1 PLANTED: the step count out of the table: the same bands walk to him (closest ' + p1.out.map(x => x.closest).join(', ') + '), none turned (' + p1.turned + ')',
       p1.out.length >= 2 && p1.out.every(x => x.closest <= 1) && p1.turned === 0);
    const r6 = await SCENE({ most: 2, caravan: true });
    ok('K6 A CARAVAN NEVER RUNS: ' + r6.out.length + ' caravans up the same way walk to him (closest ' + r6.out.map(x => x.closest).join(', ') + ')', r6.out.length >= 1 && r6.out.every(x => x.closest <= 1 && !x.plate));
    const r7 = await SCENE({ most: 1, chase: true });
    ok('K7 THE ONE HE CHASES: his man says it with his face ' + JSON.stringify(r7.said), r7.said.length >= 1 && r7.said[0].line === W.man && r7.said[0].tag === W.tag && r7.said[0].who);
  } catch (e) { ok('the page ran [' + String(e && e.message || e).slice(0, 300) + ']', false); }
  const real = errs.filter(e => !/favicon|ResizeObserver/.test(e));
  ok('K9 nothing threw', real.length === 0, real.slice(0, 3).join(' | '));
  try { await d.browser.close(); } catch (e) {}
  done();
})();
