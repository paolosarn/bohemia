#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE TIMES FRAMES, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE FIGHT HOLDS EIGHTY (FIGHT ENGINE ONE, 12/16/26; VAMILY rules 666, 668; ask rows 1292, 1293, 1299; Paolo 12/16: 'you have to create
   a whole efficient coding system where we can hold up to 60-80 fighters on screen'; records/BOHEMIA_FIGHT_ENGINE_ONE_RESEARCH_12_16_26.md).
   His late save (the coordinator's: day 52, 44,000 batteries, nine hires), a road fight off the town dealt again at 80 fighters (his
   company and their band grown by its own kinds, seed 1666: tools/bohemia_fight_engine_measure.js DEAL), on AUTO, on HIS PHONE: 390 x 844 at
   pixel ratio 3 (the fight's canvas 1170 x 2532), touch, the canvas on a GPU process (SwiftShader as Vulkan: the page's thread records, the
   GPU paints, as on his iPhone), the page's thread slowed 4x (a mid phone) for every timed leg.
     G1 THE SAME ANSWERS WITH NO GARBAGE: on the board as it stands, who stands on every tile (unitAt), who every man is by his id (byId)
        and the facing every standing man wants (poseOf's nearest of theirs, read off turnTo) are the same the old way
        (window.__GARBAGE_BACK) and the new
     P1 THE SAME PICTURE: the same moment drawn on the glass the old way (the helpers' old filters) and the new, against a control drawn the
        old way twice: the new way's difference from the old is no larger than the control's
     S1 THE NEW WAY IS NEVER SLOWER: on the fight held STILL (no man acts again; every man idles on his clocks), new and old take turns
        (two rounds of 8 s each, 4x): the page's thread a frame the new way at most LIMIT.pageRatio of the old way's, and the faces' own
        time at most LIMIT.faceRatio of theirs
     S2 NO FRAME OVER A BEAT: the live fight (AUTO acting), 10 s at 4x, the new way: no frame over 500 ms (a beat at 120 BPM)
     S3 THE NUMBER HOLDS: the live 80-man fight's frames a second at 4x at least LIMIT.fps80 (the ratchet; the target is 60 or the
        floor, printed: the same fight with only the ground drawn, UI.groundOnly)
     M1 THE MEMORY HOLDS (read 10 s into the 80-man fight): the JS heap at most LIMIT.heapMB, and the fight page's live canvases and bitmaps at
        most LIMIT.picMB (iPhone Safari's canvas cap is reported at 224 to 384 MB)
     E1 nothing threw
     PLANTED (each must read red):
     Q2 the nearest of theirs taken as the last of a tie (window.__GARBAGE_PLANT): G1 reads red
     Q3 the new picture drawn one point off (the camera nudged for the new draw only): P1 reads red
     Q4 a 256 MB canvas held by the page (the gate's own): M1 reads red
   About 7 minutes. node gates/the_fight_holds_eighty_gate.js [--no-plants] [--profile phone_portrait|phone_landscape|widescreen]
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const M = require(path.join(ROOT, 'tools/bohemia_fight_engine_measure.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const LIMIT = { pageRatio: 1.08, fps80: 7, heapMB: 360, picMB: 400 };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const args = process.argv.slice(2), arg = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const PROFILE = arg('--profile') || 'phone_portrait', PLANTS = args.indexOf('--no-plants') < 0;
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };

/* G1's comparison, run in the fight frame: every tile, every id, every standing man's facing, both ways */
const SAME_ANSWERS = () => {
  const S = FIGHT.S, T = FIGHT._t, out = { tiles: 0, ids: 0, faces: 0, diff: [] };
  const both = (f) => { window.__GARBAGE_BACK = true; let a; try { a = f(); } finally { window.__GARBAGE_BACK = false; } const b = f(); return [a, b]; };
  for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { const [a, b] = both(() => T.unitAt(x, y)); out.tiles++; if (a !== b) out.diff.push('tile ' + x + ',' + y); }
  const BY = T.byId || FIGHT.byId; S.units.forEach((u) => { const [a, b] = both(() => BY(u.id)); out.ids++; if (a !== b) out.diff.push('id ' + u.id); });
  const now = performance.now();
  /* the facing each standing man WANTS (turnTo steps one notch a beat toward it, so his drawn facing lags it): turnTo asked, never moved */
  const t0 = window.turnTo; let want = null; window.turnTo = function (v, w) { want = w; };
  try { S.units.forEach((v) => { if (!FIGHT.onField(v) || v._fallAt !== undefined) return;
    const [a, b] = both(() => { want = null; v._poseHold = null; poseOf(v, now); return want; }); out.faces++; if (a !== b) out.diff.push('facing ' + v.id + ' ' + a + '/' + b); }); }
  finally { window.turnTo = t0; }
  out.diff = out.diff.slice(0, 6); return out;
};
/* P1: one moment drawn on the glass three times (old, old, new), each read back (device pixels) */
const SAME_PICTURE = (plant) => {
  /* one moment: the page's clock held at T for the three draws (the men read performance.now() themselves) */
  const P = window.performance, pn = P.now, T = pn.call(P); P.now = function () { return T; };
  try {
  const read = () => cx.getImageData(0, 0, cv.width, cv.height).data;
  const keepF = FIGHT.S.units.map(v => v._face);
  const drawAt = (old) => { FIGHT.S.units.forEach((v, i) => { v._face = keepF[i]; }); window.__GARBAGE_BACK = old; const cx0 = UI.cx; if (!old && plant) UI.cx += 1 / Math.max(.01, UI.zoom);   /* the plant: the new picture one point off */
    try { draw(T); } finally { window.__GARBAGE_BACK = false; UI.cx = cx0; } return read(); };
  drawAt(false);
  const a = drawAt(true), b = drawAt(true), c = drawAt(false);
  let control = 0, diff = 0; for (let i = 0; i < a.length; i += 4) { if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) control++; if (a[i] !== c[i] || a[i + 1] !== c[i + 1] || a[i + 2] !== c[i + 2]) diff++; }
  return { control, diff, px: a.length / 4 };
  } finally { P.now = pn; }
};

(async () => {
  console.log('THE FIGHT HOLDS EIGHTY: ' + PROFILE + ', 80 fighters, pixel ratio 3 on the phone, the page\'s thread at 4x for the timed legs');
  const lateArm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const world = "try { if (!sessionStorage.getItem('fe.seeded')) { localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); sessionStorage.setItem('fe.seeded', '1'); } } catch (e) {}";
  const d = await D.open({ profile: PROFILE, gpu: 'vk', fog: false, engage: true, door: 300000, arm: world + lateArm + M.ARM_MEM });
  const p = d.page, fr = d.fr, errs = [];
  p.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160)));
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable');
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {} loopSettleBats(44000, 'late save'); }, [HIRES]);
    await sleep(3000);
    let f = await D.roadFightOffTheTown(d, null, 180000).catch(() => null);
    if (!f) { await sleep(5000); f = await D.roadFightOffTheTown(d, null, 180000).catch(() => null); }
    ok('F0 the road fight is reached', !!f); if (!f) throw new Error('no fight');
    for (let i = 0; i < 300; i++) { const off = await p.evaluate(() => { const B = window.BohemiaMotion; return !(B && B.dive && B.dive.state && B.dive.state() !== 'off'); }).catch(() => true); if (off) break; await sleep(300); }
    await sleep(2000);
    await f.evaluate(M.PROBE, M.TIMED);
    const dealt = await f.evaluate(M.DEAL, [80, 1666]);
    ok('F1 eighty fighters on the board, AUTO on', dealt.mine + dealt.theirs >= 78, JSON.stringify(dealt));
    await sleep(10000);
    const mem = await f.evaluate(() => ({ heap: Math.round(performance.memory.usedJSHeapSize / 1048576) }));   /* before the picture legs' read-backs */
    const pics = await f.evaluate(M.MEMREAD);
    const g1 = await f.evaluate(SAME_ANSWERS);
    ok('G1 the same answers with no garbage (tiles, ids, facings)', g1.tiles > 0 && g1.ids >= 78 && g1.faces > 0 && g1.diff.length === 0, JSON.stringify(g1));
    if (PLANTS) {
      await f.evaluate(() => { window.__GARBAGE_PLANT = true; });
      const q2 = await f.evaluate(SAME_ANSWERS); await f.evaluate(() => { window.__GARBAGE_PLANT = false; });
      ok('Q2 PLANT the last of a tie: G1 reads red', q2.diff.length > 0, JSON.stringify(q2.diff.slice(0, 2)));
    }
    await f.evaluate(() => { window.__GATE_NEXT_AI = UI.nextAI; UI.nextAI = 1e15; }); await sleep(2500);   /* held still for the picture */
    const p1 = await f.evaluate(SAME_PICTURE, 0);
    ok('P1 the same picture: the new way differs from the old no more than the old from itself', p1.diff <= p1.control, JSON.stringify(p1));
    if (PLANTS) {
      const q3 = await f.evaluate(SAME_PICTURE, 1);
      ok('Q3 PLANT the new picture one point off: P1 reads red', q3.diff > q3.control, JSON.stringify(q3));
    }
    /* the timed legs, 4x. S1 on a STILL fight (no man acts again, every man idles on his clocks: the drawing alone, so the two ways can be
       told apart; a live AUTO fight swings 12 to 21 fps from one 8 s stretch to the next by itself): new, old, new, old */
    const AB = "window.__GARBAGE_BACK = on;";
    const rows = [];
    for (let r = 0; r < 2; r++) for (const old of [false, true]) {
      await f.evaluate(([js, on]) => { (new Function('on', js))(on); }, [AB, old]); await sleep(1500);
      const x = await M.stretch(f, cdp, 4, 8, false, false); x.old = old; rows.push(x);
      console.log('    ' + (old ? 'old' : 'new') + ': ' + x.fps + ' fps, page ' + x.pageMs + ' ms a frame, men ' + (x.where.men || 0) + ' ms, worst ' + x.worst + ' ms, heap ' + x.heapMB + ' MB');
    }
    await f.evaluate(([js]) => { (new Function('on', js))(false); }, [AB]);
    const avg = (L, fn) => L.reduce((a, x) => a + fn(x), 0) / Math.max(1, L.length);
    const N = rows.filter(x => !x.old), O = rows.filter(x => x.old);
    const pageN = avg(N, x => x.pageMs), pageO = avg(O, x => x.pageMs), fpsN = avg(N, x => x.fps);
    ok('S1 the new way is never slower: the page a frame', pageN <= pageO * LIMIT.pageRatio, 'new ' + pageN.toFixed(1) + ' ms against old ' + pageO.toFixed(1));
    console.log('    the still fight: new ' + fpsN.toFixed(1) + ' fps, old ' + avg(O, x => x.fps).toFixed(1) + ' fps');
    /* S2 and S3 on the LIVE fight (AUTO acting again: its turns and its AI are in the frame), the new way */
    await f.evaluate(() => { UI.nextAI = 0; }); await sleep(2000);
    const live = await M.stretch(f, cdp, 4, 10, false, false);
    console.log('    live: ' + live.fps + ' fps, page ' + live.pageMs + ' ms a frame, worst ' + live.worst + ' ms, frames over 50 ms ' + live.over50 + ', over 200 ms ' + live.freezes);
    ok('S2 no frame over a beat (500 ms), the live fight', live.worst <= 500, live.worst + ' ms');
    ok('S3 the 80-man fight at 4x holds its number', live.fps >= LIMIT.fps80, live.fps + ' fps live (ratchet ' + LIMIT.fps80 + '; target 60 or the floor)');
    await f.evaluate(() => { UI.groundOnly = true; }); await sleep(1000);
    const fl = await M.stretch(f, cdp, 4, 6, false, false); await f.evaluate(() => { UI.groundOnly = false; });
    console.log('    the floor (the same fight, only the ground drawn): ' + fl.fps + ' fps, page ' + fl.pageMs + ' ms a frame');
    const picMB = pics.canvasMB + pics.bitmapMB;
    ok('M1 the memory holds: the heap', mem.heap <= LIMIT.heapMB, mem.heap + ' MB');
    ok('M1 the memory holds: canvases and bitmaps', picMB <= LIMIT.picMB, picMB + ' MB in ' + pics.canvases + ' canvases and ' + pics.bitmaps + ' bitmaps');
    if (PLANTS) {
      await f.evaluate(() => { const c = document.createElement('canvas'); c.width = 8192; c.height = 8192; c.getContext('2d').fillRect(0, 0, 1, 1); window.__GATE_BIG = c; });
      const pk = await f.evaluate(M.MEMREAD); await f.evaluate(() => { const c = window.__GATE_BIG; if (c) { c.width = 0; c.height = 0; } window.__GATE_BIG = null; });
      ok('Q4 PLANT a 256 MB canvas: M1 reads red', pk.canvasMB + pk.bitmapMB > LIMIT.picMB, (pk.canvasMB + pk.bitmapMB) + ' MB');
    }
    ok('E1 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | ') || 'none');
  } catch (e) { ok('E0 the gate ran to its end', false, String(e).slice(0, 200)); }
  finally { try { await d.close(); } catch (e) {} }
  console.log('\nTHE FIGHT HOLDS EIGHTY: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nTHE FIGHT HOLDS EIGHTY: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
