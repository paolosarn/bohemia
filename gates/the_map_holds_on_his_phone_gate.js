#!/usr/bin/env node
/* ============================================================================
   THE MAP HOLDS ON HIS PHONE (MAP ENGINE ONE 12/16/26; VAMILY rule 668 (a), (b), (e); ask rows 1299, 1300).
   Paolo 12/16: 'its almost like unplayable on my phone rn combat and map so choppy like for me this is a phone game first and ur
   breaking my heart be smart research deep dive learn and fix this slow ass fucking game please'; 'the graphics be glitching'.
   His late save (the coordinator's own setup: day 52, 44,000 batteries, nine hires), the valley pinned, the fog off as the coordinator
   measures, the phone upright (390 x 844 at pixel ratio 3, touch; --profile phone_landscape or widescreen for the other two glasses),
   the page's thread slowed 4x (tools/bohemia_map_engine_measure.js, the same meter as the coordinator's hourly number).
     F1 THE MAP NEVER GETS SLOWER ON HIS PHONE (rule 668(b)): the map standing and dragged at phone speed hold the floor this lane has
        reached (records/map_engine_one/ratchet.json: frames a second at least, the JS heap and every canvas alive at most); the floor
        only rises.
     G1 THE GROUND SCROLLS UNDER HIS FINGER: a real one-finger drag at phone speed moves the ground's picture (MAP_GROUND.scrolls) and
        paints it whole at most twice (was: every frame of the drag, 'still').
     G2 THE SAME PICTURE (rule 664, 668(e)): at four zooms, one step of the map under his hand: the moved part of the picture is the
        last whole paint moved, pixel for pixel, and the strip that came in is the whole paint at the new camera, pixel for pixel (a
        float tie on a texel edge allowed at 1 in 200 of the strip).
     G3 NO PLANS UNDER HIS HAND: a new day dealt puts plans in the planner's line; while his finger drags the map the planner makes none.
     G4 A CARD WITH A READ NEVER WAITS FOR THE NEXT: a phone card whose job has a read is asked on a new day: no plan is made at once.
     G5 THE BOARD WAITS WHILE THE MAP MOVES: the phone board's once-a-second deal waits under the drag.
   PLANTED, each in the same page by its own switch, each must read red: P1 the ground painted whole under the hand
   (__GROUND_REPAINTS_UNDER_THE_HAND: G1), P2 the plans while the map moves (__PLANS_WHILE_THE_MAP_MOVES: G3), P3 a card plans at once
   (__CARD_PLANS_AT_ONCE: G4), P4 the board ticks while the map moves (__BOARD_TICKS_WHILE_THE_MAP_MOVES: G5), P5 the picture moved
   three device pixels wrong (__SCROLL_PLANT_SHIFT: G2).
   Record: records/BOHEMIA_MAP_ENGINE_ONE_THE_MAP_HOLDS_ON_HIS_PHONE_12_16_26.md. About 5 min. --profile <p> for another glass.
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const ME = require(path.join(ROOT, 'tools', 'bohemia_map_engine_measure.js'));
const RATCHET = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'map_engine_one', 'ratchet.json'), 'utf8'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
const PROFILE = arg('--profile') || 'phone_portrait';
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else fail++; console.log((cond ? '  PASS ' : '  FAIL ') + name + (info ? '   ' + info : '')); };

/* one step of the map under his hand at a zoom: the last whole paint P0, one scroll A, the whole paint B at the same camera */
const SAME = (zs) => (async (zs) => {
  const MG = MAP_GROUND, out = [];
  const wait = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const px = () => MG.x.getImageData(0, 0, MG.cv.width, MG.cv.height).data;
  try { camLetGo(); } catch (e) {}
  for (const z of zs) {
    try { setZoomAt(z); } catch (e) {}
    MG.hand = false; MG.key = ''; render(); await wait(); await new Promise(r => setTimeout(r, 2500));
    MG.hand = false; MG.key = ''; render(); const P0 = px(), W = MG.cv.width, H = MG.cv.height, q = CV_DPR || 1, ox0 = MG.ox, oy0 = MG.oy, sc0 = MG.scrolls | 0;
    MG.hand = true; panX += 7; panY -= 5; clampPan(); render(); const A = px(); MG.hand = false;
    const sx = Math.round((MG.ox - ox0) * q), sy = Math.round((MG.oy - oy0) * q), scrolled = (MG.scrolls | 0) - sc0;
    MG.key = ''; render(); const B = px();
    let moved = 0, movedN = 0, strip = 0, stripN = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4, xs = x - sx, ys = y - sy, inOld = xs >= 0 && ys >= 0 && xs < W && ys < H;
      if (inOld) { const j = (ys * W + xs) * 4; movedN++; if (A[i] !== P0[j] || A[i + 1] !== P0[j + 1] || A[i + 2] !== P0[j + 2] || A[i + 3] !== P0[j + 3]) moved++; }
      else { stripN++; if (A[i] !== B[i] || A[i + 1] !== B[i + 1] || A[i + 2] !== B[i + 2] || A[i + 3] !== B[i + 3]) strip++; }
    }
    out.push({ z: +CZOOM.toFixed(2), TW: +TW.toFixed(1), step: [sx, sy], scrolled, moved, movedN, strip, stripN });
  }
  try { setZoomAt(1); } catch (e) {}
  return out;
})(zs);

(async () => {
  const hook = async (c) => {
    const { fr, cdp, glass, touch, wide, p } = c, H = {};
    const fstate = () => fr.evaluate(() => { const MG = MAP_GROUND, P = (window.BohemiaJobDanger && BohemiaJobDanger.state().plans) || {};
      return { scrolls: MG.scrolls | 0, still: (MG.why && MG.why.still) | 0, key: (MG.why && MG.why.key) | 0, reuses: MG.reuses | 0, builds: MG.builds | 0, draws: (window.ONE_RENDER && ONE_RENDER.drawn) | 0, slices: P.slices | 0, planned: P.planned | 0, waiting: P.waiting | 0, moveWaited: P.moveWaited | 0, board: window.__BOARD_WAITED_FOR_THE_MAP | 0 }; });
    /* a real drag at phone speed, with a new day dealt first (plans in the line) */
    const drag = async (secs) => {
      /* a new day dealt (plans in the line), its first answers let land (the painting's lights asked again), then the finger */
      await fr.evaluate(() => { try { DAY.day += 1; BohemiaPhoneBoard.paint(); } catch (e) {} });
      await sleep(2500);
      const g = await glass(), cx = g.x + g.w / 2, cy = g.y + g.h * 0.45, A = Math.min(g.w, g.h) * 0.25;
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      let k = 0; const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
      if (wide) { await p.mouse.move(cx, cy); await p.mouse.down(); } else await touch('touchStart', [[cx, cy]]);
      let px = cx, py = cy;
      const mv = async () => { const [dx, dy] = dirs[(k++ >> 4) % 4]; px += dx * A / 16; py += dy * A / 16; if (wide) await p.mouse.move(px, py); else await touch('touchMove', [[px, py]]); await sleep(30); };
      for (let i = 0; i < 3; i++) await mv();   /* his finger is on the map: counted from here */
      await fr.waitForFunction(() => MAP_GROUND.hand === true, null, { timeout: 5000 }).catch(() => {});
      const s0 = await fstate(), t0 = Date.now();
      while (Date.now() - t0 < secs * 1000) await mv();
      const s1 = await fstate();
      if (wide) await p.mouse.up(); else await touch('touchEnd', []);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
      return { scrolls: s1.scrolls - s0.scrolls, still: s1.still - s0.still, key: s1.key - s0.key, reuses: s1.reuses - s0.reuses, builds: s1.builds - s0.builds, draws: s1.draws - s0.draws, slices: s1.slices - s0.slices, planned: s1.planned - s0.planned, waitingAtStart: s0.waiting, moveWaited: s1.moveWaited - s0.moveWaited, board: s1.board - s0.board };
    };
    /* the soft card: a job on the phone read, a new day, its card asked again */
    const card = () => fr.evaluate(async () => {
      const a = (BohemiaPhoneBoard.asks() || [])[0]; if (!a) return { err: 'no ask' };
      BohemiaJobDanger.read(a, a.place); let R = null; const t0 = Date.now();
      while (Date.now() - t0 < 90000) { R = BohemiaJobDanger.read(a, a.place); if (R && R.state === 'read') break; await new Promise(r => setTimeout(r, 400)); }
      if (!R || R.state !== 'read') return { err: 'never read', state: R && R.state };
      DAY.day += 1; const P0 = BohemiaJobDanger.state().plans.planned | 0, el = document.createElement('div'); document.body.appendChild(el);
      const t1 = performance.now(); const R2 = BohemiaJobDanger.bleed(el, a, a.place, null, true); const ms = performance.now() - t1; el.remove();
      return { planned: (BohemiaJobDanger.state().plans.planned | 0) - P0, deferred: !!(R2 && R2.plan), ms: +ms.toFixed(1), state: R2 && R2.state, prev: !!(R2 && R2.prev) };
    });
    H.same = await fr.evaluate(SAME, [1, 0.6, 2, 4]);
    H.drag = await drag(3);
    H.card = await card();
    /* the plants, in the same page */
    await fr.evaluate(() => { window.__GROUND_REPAINTS_UNDER_THE_HAND = true; window.__PLANS_WHILE_THE_MAP_MOVES = true; window.__BOARD_TICKS_WHILE_THE_MAP_MOVES = true; });
    H.dragPlanted = await drag(3);
    await fr.evaluate(() => { window.__GROUND_REPAINTS_UNDER_THE_HAND = false; window.__PLANS_WHILE_THE_MAP_MOVES = false; window.__BOARD_TICKS_WHILE_THE_MAP_MOVES = false; window.__CARD_PLANS_AT_ONCE = true; });
    H.cardPlanted = await card();
    await fr.evaluate(() => { window.__CARD_PLANS_AT_ONCE = false; window.__SCROLL_PLANT_SHIFT = true; });
    H.samePlanted = await fr.evaluate(SAME, [1]);
    await fr.evaluate(() => { window.__SCROLL_PLANT_SHIFT = false; });
    return H;
  };
  const o = await ME.measure({ profile: PROFILE, cpu: 4, only: ['still', 'drag'], secs: 6, prof: false, gpu: 'none', hook });
  console.log(ME.report(o));
  const R = RATCHET[PROFILE] || RATCHET.phone_portrait, st = o.stretches.find(s => s.name === 'still'), dr = o.stretches.find(s => s.name === 'drag'), H = o.hook || {};
  console.log('THE MAP HOLDS ON HIS PHONE (' + PROFILE + ', CPU 4x, the coordinator\'s meter)');
  ok('F1 the map standing holds its floor: at least ' + R.still_fps + ' frames a second', !!st && st.fps >= R.still_fps, st && JSON.stringify({ fps: st.fps, worst: st.worst }));
  ok('F1 the map dragged holds its floor: at least ' + R.drag_fps + ' frames a second', !!dr && dr.fps >= R.drag_fps, dr && JSON.stringify({ fps: dr.fps, worst: dr.worst, median: dr.median }));
  ok('F1 the JS heap at most ' + R.heap_mb + ' MB and every canvas alive at most ' + R.canvas_mb + ' MB (the iPhone\'s old line 224)', !!dr && dr.heapMB <= R.heap_mb && dr.canvases.mb <= R.canvas_mb, dr && JSON.stringify({ heap: dr.heapMB, canvas: dr.canvases }));
  const d0 = H.drag || {}, dp = H.dragPlanted || {};
  ok('G1 THE GROUND SCROLLS UNDER HIS FINGER: the drag moved the picture (at least 8 scrolls) and painted it whole at most three times (a world change may land)', d0.scrolls >= 8 && d0.still + d0.key <= 3, JSON.stringify(d0));
  const sm = H.same || [], spl = (H.samePlanted || [])[0] || {};
  ok('G2 THE SAME PICTURE: at every zoom the step scrolled, the moved part is the last paint moved pixel for pixel, the strip is the whole paint (1 in 200 at most)',
    sm.length === 4 && sm.every(x => x.scrolled === 1 && x.moved === 0 && x.stripN > 0 && x.strip <= x.stripN / 200), JSON.stringify(sm));
  ok('G3 NO PLANS UNDER HIS HAND: plans waiting when the drag began, none made under it, the planner said it waited', d0.waitingAtStart > 0 && d0.slices === 0 && d0.planned === 0 && d0.moveWaited > 0, JSON.stringify({ waiting: d0.waitingAtStart, slices: d0.slices, planned: d0.planned, waited: d0.moveWaited }));
  const cd = H.card || {}, cp = H.cardPlanted || {};
  ok('G4 A CARD WITH A READ NEVER WAITS FOR THE NEXT: its new day asked, its plan left for the gaps (none made at once), the last read stands', !cd.err && cd.planned === 0 && cd.deferred === true && cd.prev === true, JSON.stringify(cd));
  ok('G5 THE BOARD WAITS WHILE THE MAP MOVES: the board held its deal under the drag', d0.board > 0, JSON.stringify({ board: d0.board }));
  ok('P1 PLANT the ground painted whole under the hand: G1 reads red', dp.scrolls === 0 && dp.still + dp.key > 3, JSON.stringify({ scrolls: dp.scrolls, still: dp.still, key: dp.key }));
  ok('P2 PLANT the plans while the map moves: G3 reads red (the planner worked under the drag)', dp.slices > 0, JSON.stringify({ slices: dp.slices, planned: dp.planned }));
  ok('P3 PLANT a card plans at once: G4 reads red (planned in the ask itself)', !cp.err && cp.deferred === false, JSON.stringify(cp));
  ok('P4 PLANT the board ticks while the map moves: G5 reads red', dp.board === 0, JSON.stringify({ board: dp.board }));
  ok('P5 PLANT the picture moved three device pixels wrong: G2 reads red', spl.scrolled === 1 && spl.moved > 0, JSON.stringify(spl));
  ok('E1 no page error', !o.errs.length, o.errs.slice(0, 3).join(' | '));
  console.log('THE MAP HOLDS ON HIS PHONE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
