#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE TIMES FRAMES, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN (PLUMBER 16, 12/5/26; VAMILY rules 480(c), 512(c); ask row 870, EYES 5: 'ON A CHEAP
   LAPTOP CROSSING THE MAP IS 4 TO 5 FRAMES A SECOND'; records/BOHEMIA_PLUMBER_SIXTEEN_THE_TAB_AND_THE_FRAMES_12_5_26.md).
   THE ROOT, MEASURED (the cheap laptop: 1366 x 768 at 1x, a mouse, the code as the deploy serves it, the CPU slowed 4x; a long walk by
   the map's own travelTo; the ground's paints counted with MAP_GROUND.why, every landing wrapped): the slide of the ground picture under
   him is a whole-pixel copy (0.3 ms); the cost was the ground PAINTED WHOLE AGAIN 11 to 12 times in 8 s of walking, 1.1 to 1.3 s of the
   8, frames of up to 132 ms, every one 'key': the land past the valley (the worker's sharp picture of it for one camera) landed, blanked
   the ground, the ground was painted at the camera he had walked on to, the land was asked again for that camera, landed, blanked
   the ground... A laptop's glass is 76 blocks of a 96-block valley wide, so that land is nearly always on it. And on every block he
   walked into, HIS PLACE's best-spot search (625 blocks probed) ran for a line only the open panel says: 1.1 s of the 8.
   THE CHECKS (the laptop, the bench's valley, 8 s of a long walk at 4x; then the same boot with the old ways planted, a second walk):
     R1 THE GROUND IS PAINTED AT MOST 4 TIMES IN 8 s OF WALKING (main: 11 to 12; this build 2): the land is asked where he is going
        (vbViewAhead) and a land that lands mid-walk waits for the ground's next paint (BOHEMIA_CITY_WORLD.html
        __THE_LAND_IS_ASKED_WHERE_HE_IS_GOING__)
     R2 THE SEARCH WAITS WHILE HE WALKS: homeCandidates never runs while a route walks (HOME BASE 8's 12/5j homeState: one search
        where he stops; held here because it was 1.1 s of the laptop's 8)
     R3 THE FRAMES (this box draws the canvas in software on the page's thread, so a frame here is a floor, not his laptop's number;
        the line is THE MAP CROSSES' ratchet, gates/BOHEMIA_TAB_BUDGET.json travel_median_ms, only down): the median frame of the walk
        at most the line (main 183 ms, 4.6 to 4.8 a second; this build 117 to 133 ms, 5.7 to 7.5 a second)
     P1 PLANT window.__VIEW_LAND_EACH (every land repaints the ground at once, the old way): R1's test reads red
   About 3 minutes. node gates/the_map_crosses_without_painting_itself_again_gate.js
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const BUDGET = JSON.parse(fs.readFileSync(path.join(ROOT, 'gates', 'BOHEMIA_TAB_BUDGET.json'), 'utf8'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const SECS = 8, THR = 4;

/* one long walk: the walkable block farthest from him within 24 (the map's own walk), the counters zeroed at its start */
async function walkOnce(d, cdp, plant) {
  const fr = d.fr;
  await fr.evaluate((plant) => {
    window.__VIEW_LAND_EACH = !!plant;
    var S = window.__XG = { builds0: MAP_GROUND.builds | 0, why0: JSON.parse(JSON.stringify(MAP_GROUND.why || {})), cand: 0, ahead0: VBV.ahead | 0, lands0: VBV.lands | 0, f: [] };
    if (!window.__XG_WRAPPED) { window.__XG_WRAPPED = true; var hc = homeCandidates; homeCandidates = function(){ if (window.__XG) window.__XG.cand++; return hc.apply(this, arguments); }; }
    try { HOME.here = null; } catch (_e) {}   /* every walk starts with his block measured afresh */
    HUNT = null; try { contactClear(); } catch (_e) {}
    var best = null, bd = 0;
    for (var dy = -24; dy <= 24; dy += 3) for (var dx = -24; dx <= 24; dx += 3) { var x = city.x + dx, y = city.y + dy;
      if (x < 1 || y < 1 || x >= om.n - 1 || y >= om.n - 1 || !cityWalkable(x, y)) continue; var dd = Math.abs(dx) + Math.abs(dy); if (dd > bd) { bd = dd; best = [x, y]; } }
    if (!best) return null;
    travelTo(0, 0, best);
    var last = performance.now(); (function tick(t){ S.f.push(t - last); last = t; if (window.__XG === S && !S.stop) requestAnimationFrame(tick); })(performance.now());
    return best;
  }, plant);
  if (THR > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: THR });
  await sleep(SECS * 1000);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  return fr.evaluate(() => { var S = window.__XG; S.stop = true; var f = S.f.slice(1).filter(function(x){ return x > 0; }), so = f.slice().sort(function(a, b){ return a - b; });
    var why = {}; Object.keys(MAP_GROUND.why || {}).forEach(function(k){ var n = (MAP_GROUND.why[k] | 0) - (S.why0[k] | 0); if (n) why[k] = n; });
    return { paints: (MAP_GROUND.builds | 0) - S.builds0, why: why, cand: S.cand, ahead: (VBV.ahead | 0) - S.ahead0, lands: (VBV.lands | 0) - S.lands0,
      frames: f.length, fps: +(f.length / (f.reduce(function(a, b){ return a + b; }, 0) / 1000)).toFixed(1), median: +(so[so.length >> 1] || 0).toFixed(1), worst: +(so[so.length - 1] || 0).toFixed(1),
      going: !!(TRAVEL && TRAVEL.i < TRAVEL.path.length), planted: !!(HOME && HOME.rec && HOME.rec.planted) }; });
}

(async () => {
  console.log('THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN (rule 480(c), 512(c), ask row 870): the cheap laptop, ' + SECS + ' s of a long walk at ' + THR + 'x');
  const d = await D.open({ profile: 'laptop', gpu: true, stripped: true, keepCards: true, engage: true });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160)));
  try {
    const fr = d.fr;
    await fr.waitForFunction(() => typeof travelTo === 'function' && typeof om !== 'undefined' && om && om.n && typeof partiesAll === 'function' && partiesAll() && typeof homeCandidates === 'function', null, { timeout: 300000 });
    await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} });
    await fr.evaluate(D.offTheTown).catch(() => null);
    await sleep(3000);
    const cdp = await d.page.context().newCDPSession(d.page);
    const a = await walkOnce(d, cdp, false);
    console.log('  this build: ' + a.paints + ' ground paints ' + JSON.stringify(a.why) + ', the land asked ahead ' + a.ahead + ' (landed ' + a.lands + '), the search ' + a.cand + ', ' + a.fps + ' fps, median ' + a.median + ' ms, worst ' + a.worst + ' ms, still walking ' + a.going);
    ok('R1 THE GROUND IS PAINTED AT MOST 4 TIMES IN ' + SECS + ' s OF WALKING (main 11 to 12)', a.paints <= 4 && a.going, a.paints + ' paints ' + JSON.stringify(a.why));
    ok('R2 THE SEARCH WAITS WHILE HE WALKS (homeCandidates not run while a route walks: HOME BASE 8)', a.planted || a.cand === 0, a.planted ? 'his place is planted: nothing to search' : a.cand + ' searches');
    ok('R3 THE MEDIAN FRAME AT MOST ' + BUDGET.travel_median_ms + ' ms (this box draws in software: a floor; main 183)', a.median > 0 && a.median <= BUDGET.travel_median_ms, a.median + ' ms median, ' + a.fps + ' fps');
    /* the same boot, the old ways planted, back where he started and walked again */
    await sleep(1500);
    const b = await walkOnce(d, cdp, true);
    console.log('  planted:    ' + b.paints + ' ground paints ' + JSON.stringify(b.why) + ', ' + b.fps + ' fps, median ' + b.median + ' ms');
    ok('P1 PLANT __VIEW_LAND_EACH: R1 reads red (more than 4 paints)', b.paints > 4, b.paints + ' paints');
    ok('E1 NO PAGE ERROR', errs.length === 0, errs.slice(0, 2).join(' | ') || 'none');
  } catch (e) { ok('the walk', false, String(e && e.message || e).slice(0, 200)); }
  finally { try { await d.close(); } catch (e) {} }
  console.log('THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
