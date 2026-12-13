#!/usr/bin/env node
/* ============================================================================
   NO OLD ASSET GATE (ASSETS ONE, 12/13/26; VAMILY rule 634(d), his standing screen law 15; ask row 1114).
   PAOLO 12/13, a roaming band on the map drawn with the first 3-D test mannequins pulling a wagon: 'What's up with these old ass ugly
   assets, bruh? ... go on a hunt for these old ass assets throughout the game too... like when we first started off with the 3D shit, I
   see these guys load in before some of the other shit too.'
   Record: records/BOHEMIA_ASSETS_ONE_EVERY_OLD_ASSET_12_13_26.md. The dead list: records/target/BOHEMIA_DEAD_ASSETS.json.

   THE FILES (no browser):
     F1 NO DEAD LOOK IS DEALT: no look in the dead list stands in any pool the fight deals (records/target/bb/ours.json people_looks), in
        the map's looks (records/target/bb/map_looks.json, current with the fight's data: tools/bohemia_assets_one_map_looks.py --check),
        or as a quoted name in a live page or script (slices/*.js and the pages the game opens)
     F2 NO DRAW FALLS BACK TO A STAND-IN: the map never reads the 10/19 people sheet for a person (rigSheetSet(RIG_PEOPLE / RIG_CAST)
        outside the old switch's own function), never calls rigSetOf() (the 13 gangs' one look of 10/18) for a person, never draws COOK's
        flat marks (mapArtDraw) for a person or a town, never stands his old baked body (PLAYER_CV) in for him outside the before-picture
        switch; the wild bands, the posts and the collectors draw from the current looks and wait (mapCrewOf, mapPoolIn)
     F3 THE ONE WHO SAW IT: the wild bands no longer ask mapPeopleOf('job') for a band's men and wait for the whole band (mapCrewOf); the
        'job' pool is the fight's own default men, the crowd waits for the town's own people, his men never borrow the barber's
   THE REAL PAGE (the demo, his phone upright, the stranger's fog lifted for the look):
     P1 EVERY PERSON THE MAP DRAWS IS CURRENT: on the busiest open block and through twenty frames of his real travel, every person the
        map draws (mapPersonDraw) is counted by the sheet it came from; none from BOHEMIA_RIG_PEOPLE or BOHEMIA_RIG_CAST, no COOK mark,
        and the wild bands among them, people bands drawn in the fight's own looks of their faction
     P2 A BAND APPEARS ONCE, AS ITSELF: a band whose looks are let go and asked again is not drawn at all while they load (no figure of
        it, no flag, no skulls), then is drawn whole: every man of it in the same frame
   node gates/no_old_asset_gate.js        NO_OLD_FILES=1 the files only. About 3 minutes.
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const done = () => { console.log('\nNO OLD ASSET: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const noComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"\\])\/\/[^\n]*/g, '$1');
const DEAD = JSON.parse(rd('records/target/BOHEMIA_DEAD_ASSETS.json'));
const deadLooks = Object.keys(DEAD.looks);

/* the live pages and scripts the game opens: every slices/*.js and the pages a player reaches */
const PAGES = ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html', 'slices/BOHEMIA_CITY_WORLD.html', 'slices/BOHEMIA_FIGHT.html', 'slices/BOHEMIA_SPOILS_SCREEN.html'];
const SCRIPTS = fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /\.js$/.test(f) && !/^sw\.js$/.test(f)).map(f => 'slices/' + f);

/* ---------------- F1 ---------------- */
{
  const ours = JSON.parse(rd('records/target/bb/ours.json')), pl = ours.people_looks.value, inPools = [];
  const walk = (x, p) => { if (Array.isArray(x)) x.forEach((v, i) => { if (typeof v === 'string' && deadLooks.indexOf(v) >= 0) inPools.push(p + ':' + v); else walk(v, p + '[' + i + ']'); });
    else if (x && typeof x === 'object') Object.keys(x).forEach(k => walk(x[k], p + '.' + k)); };
  walk(pl, 'people_looks');
  const ML = JSON.parse(rd('records/target/bb/map_looks.json')), inMap = [];
  [ML.job, ML.mechanic || []].concat(Object.keys(ML.by_faction).map(k => ML.by_faction[k])).forEach(L => L.forEach(l => { if (deadLooks.indexOf(l) >= 0) inMap.push(l); }));
  let current = false; try { require('child_process').execFileSync('python3', [path.join(ROOT, 'tools/bohemia_assets_one_map_looks.py'), '--check'], { stdio: 'pipe' }); current = true; } catch (e) { current = false; }
  /* a quoted dead name in live code: only the names nobody else uses (the generic ones, 'thug', 'body', are read through F2's draws) */
  const SPECIFIC = deadLooks.filter(l => /_/.test(l));
  const quoted = [];
  PAGES.concat(SCRIPTS).forEach(f => { let s; try { s = noComments(rd(f)); } catch (e) { return; }
    SPECIFIC.forEach(l => { const re = new RegExp('[\'"]' + l + '[\'"]'); if (re.test(s)) quoted.push(f + ':' + l); }); });
  ok('F1 NO DEAD LOOK IS DEALT: none of the ' + deadLooks.length + ' dead looks in the fight\'s pools (' + (inPools.join(', ') || 'none') + '), the map\'s looks (' + (inMap.join(', ') || 'none') + '; current with the fight\'s data: ' + current + '), or quoted in ' + (PAGES.length + SCRIPTS.length) + ' live files (' + (quoted.join(', ') || 'none') + ')',
     !inPools.length && !inMap.length && current && !quoted.length);
}

/* ---------------- F2 ---------------- */
const MAP = rd('slices/BOHEMIA_CITY_WORLD.html'), M0 = noComments(MAP);
const WB = noComments(rd('slices/bohemia_wild_bands.js')), TR = noComments(rd('slices/bohemia_map_traffic.js')), WK = noComments(rd('slices/bohemia_map_work.js'));
{
  const live = [M0].concat(SCRIPTS.map(f => noComments(rd(f)))).join('\n');
  const oldSheetReads = (live.match(/rigSheetSet\(\s*RIG_(PEOPLE|CAST)\b/g) || []).length - (/function rigSetOf\(fac\)\{[\s\S]{0,200}rigSheetSet\(RIG_CAST/.test(live) ? 1 : 0);
  const gangOneLook = (live.match(/(?<!function )(?<![\w.])rigSetOf\(/g) || []).length;   /* a call, never its own definition */
  const marks = (live.match(/(?<!function )(?<![\w.])mapArtDraw\(/g) || []).length;
  const oldBody = /\(FINAL_ONLY\s*\?\s*null\s*:\s*PLAYER_CV\)/.test(live) || /\|\|\s*PLAYER_CV\s*[;)]/.test(live.replace(/__RIG_CAST_OFF\s*\?\s*null\s*:\s*PLAYER_CV/g, ''));
  const youOld = /rigSheetSet\(RIG_PEOPLE,\s*'body'\)/.test(live), companyOld = /mapPeopleOf\('company'/.test(live.replace(/if \(window\.__RIG_CAST_OFF\) return mapPeopleOf\('company'[^;]*;/, ''));
  ok('F2 NO DRAW FALLS BACK TO A STAND-IN: reads of the 10/19 and 10/18 sheets for a person ' + oldSheetReads + ', calls of the gangs\' one look ' + gangOneLook + ', COOK\'s flat marks drawn ' + marks + ', his old body standing in ' + oldBody + ', the 10/19 body for him ' + youOld + ', the barber\'s man for his ' + companyOld,
     oldSheetReads === 0 && gangOneLook === 0 && marks === 0 && !oldBody && !youOld && !companyOld);
}

/* ---------------- F3 ---------------- */
{
  const bandsNew = !/mapPeopleOf\('job'/.test(WB) && /mapCrewOf\(looks, 'wild:' \+ b\.id/.test(WB) && /if \(!crew \|\| \(!crew\.length/.test(WB) && /mapBandLooks\(b\.fac\)/.test(WB);
  const jobPool = /else if \(pool === 'job'\) \{ var js = mapCrewOf\(mapJobLooks\(\), 'job', 0\)/.test(M0) && !/RIG_POOLS\[pool\]/.test(M0);
  const crowd = /if \(pool === 'crowd'\) \{ if \(mapPoolIn\('town'\) === true\)/.test(M0);
  const posts = /mapPoolIn\(L\.faction\)/.test(TR) && /if \(!b0 \|\| !a0\) return;/.test(TR);
  const coll = /gin = typeof mapPoolIn === 'function' \? mapPoolIn\(g0\)/.test(WK);
  const loads = /fetch\('\.\.\/records\/target\/bb\/map_looks\.json'\)/.test(M0) && /SH\.load\('fight_rig\/' \+ L\.file\)/.test(M0);
  ok('F3 THE ONE WHO SAW IT: the bands\' men are the fight\'s own looks of their faction and wait for the whole band (' + bandsNew + '); the job pool is the fight\'s own men (' + jobPool + '); the crowd waits for the town\'s people (' + crowd + '); the posts (' + posts + ') and collectors (' + coll + ') wait for their gang; the looks load through the one sheet reader (' + loads + ')',
     bandsNew && jobPool && crowd && posts && coll && loads);
}
/* ---------------- F4 (build 2) ---------------- */
{
  const loads = (M0.match(/rigSheetLoad\(\s*RIG_(PEOPLE|CAST)\b/g) || []).length + (/function rigCastLoad\(\)\{ rigSheetLoad/.test(M0) ? 1 : 0);
  const waits = /function rigAllReady\(\)\{[^}]*RIG_(CAST|PEOPLE)\.state/.test(M0) || /function rigWaiting\(\)\{[\s\S]{0,200}RIG_(CAST|PEOPLE)\.state/.test(M0);
  const finalAlpha = /var FINAL_ONLY = \(function\(\)\{[\s\S]{0,260}frameElement\.id === 'cityFrame'\) && !window\.__BOH_THE_BENCH_WALKS/.test(M0);
  ok('F4 THE DEAD SHEETS ARE NEVER FETCHED, AND THE ALPHA WAITS LIKE THE DEMO: the map asks for BOHEMIA_RIG_PEOPLE or BOHEMIA_RIG_CAST ' + loads + ' times, waits on them ' + waits + '; inside any shell\'s city frame (the alpha\'s too) nothing old stands in while the real art loads (' + finalAlpha + ')',
     loads === 0 && !waits && finalAlpha);
}
if (process.env.NO_OLD_FILES) done();

/* ---------------- THE REAL PAGE ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const CENSUS = `(() => {
  if (window.__OLDC) return window.__OLDC;
  var C = window.__OLDC = { by: {}, wild: 0, marks: 0, frames: 0 };
  var sheetOf = function (set) {
    var hunt = function (S) { if (S && S.sets) for (var k in S.sets) if (S.sets[k] === set) return k; return null; };
    var k = hunt(RIG_PEOPLE); if (k) return 'BOHEMIA_RIG_PEOPLE:' + k;
    k = hunt(RIG_CAST); if (k) return 'BOHEMIA_RIG_CAST:' + k;
    k = hunt(RIG_YOU); if (k) return 'BOHEMIA_RIG_YOU:' + k;
    for (var n in RIG_MIX.sheets) { k = hunt(RIG_MIX.sheets[n]); if (k) return 'rig_mix/' + n; }
    if (window.MAP_ROBOT && set === MAP_ROBOT.set) return 'fight_rig/robot';
    if (window.MAP_FIGHT_LOOKS) for (var l in MAP_FIGHT_LOOKS.sets) if (MAP_FIGHT_LOOKS.sets[l] === set) return 'fight_rig/' + l;
    k = typeof RIG_MAIN !== 'undefined' ? hunt(RIG_MAIN) : null; if (k) return 'made:' + k;
    return 'other';
  };
  var P0 = mapPersonDraw; mapPersonDraw = function (set) { if (set) { var k = sheetOf(set); C.by[k] = (C.by[k] || 0) + 1; if (window.__IN_WILD) C.wild++; } return P0.apply(this, arguments); };
  var A0 = mapArtDraw; mapArtDraw = function () { C.marks++; return A0.apply(this, arguments); };
  var D0 = BohemiaWild.draw; BohemiaWild.draw = function () { window.__IN_WILD = 1; try { return D0.apply(this, arguments); } finally { window.__IN_WILD = 0; } };
  return C;
})()`;
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ fog: true, profile: 'phone_portrait' }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const deadAsked = []; page.on('request', r => { const u = r.url(); if (/BOHEMIA_RIG_(PEOPLE|CAST)[^/]*\.(png|webp|json)/.test(u)) deadAsked.push(u.replace(/^https?:\/\/[^/]+\//, '')); });
  try {
    await fr.waitForFunction(() => window.BohemiaWild && BohemiaWild.ensure && BohemiaWild.ensure() && typeof partyMath === 'function' && window.PARTY_MATH && PARTY_MATH.loaded, null, { timeout: 300000 });
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    try { await d.toMap(); } catch (e) {}
    await fr.evaluate(CENSUS);
    /* the busiest open block in his sight, the fog lifted for the look */
    const at = await fr.evaluate(() => {
      var L = BohemiaWild.list(), N = om.n, best = null;
      for (var y = -24; y < N + 24; y += 2) for (var x = -24; x < N + 24; x += 2) { if (!cityWalkable(x, y)) continue; var inV = x >= 0 && y >= 0 && x < N && y < N; if (inV && !sightAtOpen(x, y)) continue;
        city.x = x; city.y = y; var n = 0; L.forEach(function (b) { if (BohemiaWild.heSees(b) && b.kind !== 'beasts' && !(b.at.x === b.home.x && b.at.y === b.home.y)) n++; }); if (!best || n > best.n) best = { x: x, y: y, n: n }; }
      city.x = best.x; city.y = best.y; try { CITY_GLIDE.tx = null; } catch (e) {} FOG.all = true; HUNT_T0 = performance.now() - 120000;
      try { render(); } catch (e) {} return best;
    });
    /* let the looks come in, then twenty frames of real time on the map */
    await fr.waitForFunction(() => { try { render(); } catch (e) {} var dr = BohemiaWild.status().drew || {}; return (dr.drawn | 0) >= 2; }, null, { timeout: 90000, polling: 1000 }).catch(() => null);
    await fr.evaluate(() => { var C = window.__OLDC; C.by = {}; C.wild = 0; C.marks = 0; });
    for (let i = 0; i < 20; i++) { await fr.evaluate(() => { try { advance(6); } catch (e) {} try { render(); } catch (e) {} }); await page.waitForTimeout(150); }
    const c1 = await fr.evaluate(() => { var C = window.__OLDC, dr = BohemiaWild.status().drew || {}; return { by: C.by, wild: C.wild, marks: C.marks, drew: dr, kinds: dr.kinds || {} }; });
    const keys = Object.keys(c1.by), dead = keys.filter(k => /^BOHEMIA_RIG_(PEOPLE|CAST)/.test(k));
    const fightLooks = keys.filter(k => /^fight_rig\/enemy_/.test(k)), mix = keys.filter(k => /^rig_mix\//.test(k));
    ok('P1 EVERY PERSON THE MAP DRAWS IS CURRENT: on the busiest open block ' + JSON.stringify(at) + ' over twenty frames: ' + JSON.stringify(c1.by) + '; ' + c1.wild + ' drawn in the wild bands (' + JSON.stringify(c1.kinds) + '); none off the 10/19 or 10/18 sheets (' + (dead.join(', ') || 'none') + '), COOK\'s marks ' + c1.marks,
       dead.length === 0 && c1.marks === 0 && c1.wild >= 4 && (mix.length + fightLooks.length) >= 2 && (c1.drew.drawn | 0) >= 2);
    /* P2: let one people band's looks go, draw: nothing of it; then whole */
    const p2 = await fr.evaluate(() => {
      var h = BohemiaWild.hits.filter(function (q) { return q.b.kind !== 'beasts'; })[0]; if (!h) return { none: true };
      var b = h.b, looks = mapBandLooks(b.fac), keep = {};
      /* forget every look of it, as if its sheets had never come */
      looks.forEach(function (l) { if (/^person_/.test(l)) { var sh = RIG_MIX.index.sheets; for (var n in sh) if (sh[n].indexOf(l) >= 0 && RIG_MIX.sheets[n] && !(n in keep)) { keep[n] = RIG_MIX.sheets[n]; RIG_MIX.sheets[n] = { state: 1, meta: null, img: null, sets: {}, drew: 0 }; } }
        else { keep['f:' + l] = [MAP_FIGHT_LOOKS.state[l], MAP_FIGHT_LOOKS.sets[l]]; MAP_FIGHT_LOOKS.state[l] = 1; delete MAP_FIGHT_LOOKS.sets[l]; } });
      var C = window.__OLDC; C.by = {}; C.wild = 0;
      try { render(); } catch (e) {}
      var stillHit = BohemiaWild.hits.some(function (q) { return q.id === b.id; }), whileWild = C.wild;
      /* they land: put them back */
      Object.keys(keep).forEach(function (k) { if (k.indexOf('f:') === 0) { var l = k.slice(2); MAP_FIGHT_LOOKS.state[l] = keep[k][0]; if (keep[k][1]) MAP_FIGHT_LOOKS.sets[l] = keep[k][1]; } else RIG_MIX.sheets[k] = keep[k]; });
      var n0 = 0, P0 = mapPersonDraw; window.__P2 = b.id;
      try { render(); } catch (e) {}
      var back = BohemiaWild.hits.filter(function (q) { return q.id === b.id; })[0];
      return { id: b.id, kind: b.kind, fac: b.fac, looks: looks, gone: !stillHit, back: !!back, figures: (BohemiaWild.status().drew || {}).figures | 0 };
    });
    ok('P2 A BAND APPEARS ONCE, AS ITSELF: ' + JSON.stringify(p2) + ': with its looks on their way it is not drawn at all (no figure, flag or skulls; its tap mark gone), and with them in it is drawn whole again',
       !p2.none && p2.gone && p2.back);
    ok('P3 nothing threw (' + errs.length + (errs.length ? ': ' + errs[0] : '') + '), and no dead sheet was asked for from the title to here (' + (deadAsked.slice(0, 3).join(', ') || 'none') + ')', errs.length === 0 && deadAsked.length === 0);
  } catch (e) { ok('the page run [' + String(e.stack || e).slice(0, 300) + ']', false); }
  try { await d.close(); } catch (e) {}
  done();
})();
