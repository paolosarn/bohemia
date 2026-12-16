#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE TIMES FRAMES ON A SLOWED PAGE, SO IT RUNS WITH THE BOX TO ITSELF.
   THE FIGHT RUNS ON HIS PHONE (SPEED TWO 12/16, ask row 1283; VAMILY rules 662(f)(g); Paolo 12/16 on his phone after BUILD 12/15zy:
   'anyway on my phone combat is like slow stuttering and choppy'). Record: records/BOHEMIA_SPEED_TWO_THE_FIGHT_ON_HIS_PHONE_12_16_26.md.
   The builds: slices/BOHEMIA_FIGHT.html __THE_BRAIN_ASKS_ONCE__, __THE_BAR_IS_READ_WHEN_IT_MOVES__, __THE_SHEETS_ARE_CUT_OFF_THE_GLASS__,
   __A_FACE_IS_DRAWN_ONCE__. The instrument: tools/bohemia_speed_two_measure.js.

   His late save (day 52, his twelve against the road's eleven), a road fight off the town, the phone upright (390 x 844 at 3x, touch),
   the canvas on a GPU process (SwiftShader as Vulkan: its painting is far slower than a phone's GPU, so frames DELIVERED here are a
   floor under his; what travels to his phone as it is, is the page's own thread), the page's thread slowed 4x (a mid phone):
     H1 BY HAND: three walks by real taps (the first shows the way, the second walks it): the first tap answered on the glass within
        ANSWER_MS, and each walk done within OVER_MS of what the beat asks (its wait to the grid point and its steps)
     H2 THEIR TURNS: from his END TURN to his next man's turn with theirs having acted, no more than EXTRA_PER_ACT_MS a motion of
        theirs past what their motions ask (the waits between turns only as long as the beat asks)
     A1 ON AUTO, 10 s: the page's own work a frame at most PAGE_MS; one act's thinking at most THINK_MED_MS at the median; the page's
        heap under HEAP_MB; delivered frames at least FPS_FLOOR (this box's floor; his phone draws far faster)
     A2 THE WAYS THEY TAKE: faces kept (one draw) at least FACE_KEPT of face draws; sheets built off the page at least CELLS_OFF of builds;
        the bar's edges read on at most HUD_READS of frames
     B1 THE SAME BRAIN: AUTO's brain alone, six whole fights from the fight's own start, the old way and the new in the same page: the
        logs and the men equal to the byte, the new way at least BRAIN_FASTER times as quick (warm)
     S1 THE SAME PIXELS: every face drawn both ways on the glass, 0 bytes different; a sheet's atlas from the worker against the page's,
        0 bytes different
     P1 PLANTED (a second boot, every old way armed: window.__UNIT_AT_LIST, __HUD_EVERY_FRAME, __CELLS_ON_THE_PAGE,
        __FACE_DRAWN_EVERY_FRAME, __KEEP_MEN_WHOLE): A2's three counters, B1's speed and K1's copy each RED
     K1 A MAN IS KEPT BY HIS NAME (ask row 1291, 'i end the auto combat and try to click and its not working'): a man of his holding
        AUTO's planned blow on a man of theirs (u.gang, its target a man who carries GRIP ONE's note on himself), the fight's state is
        copied without a throw; and every walk by tap after AUTO was booked (no 'circular structure')
     E1 the fight page threw nothing it did not throw before
   node gates/the_fight_runs_on_his_phone_gate.js [--quick (no plant boot)] [--profile phone_portrait|phone_landscape] [--throttle 4]
   (about 9 minutes; --quick about 5) */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const M = require(path.join(ROOT, 'tools/bohemia_speed_two_measure.js'));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const QUICK = process.argv.includes('--quick'), PROFILE = arg('profile', 'phone_portrait'), THROTTLE = +arg('throttle', 4);
/* the lines, from the measurements in the record (s4): every one between the build's own runs and the old build's */
const ANSWER_MS = 600, OVER_MS = 600, EXTRA_PER_ACT_MS = 1200, PAGE_MS = 180, THINK_MED_MS = 60, HEAP_MB = 200, FPS_FLOOR = 6.0;
const FACE_KEPT = 0.8, CELLS_OFF = 0.9, HUD_READS = 0.5, BRAIN_FASTER = 1.25;
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };

/* AUTO's brain alone from the fight's start, the old way and the new: the same logs, and how long each took (warm: the second passes) */
const BRAIN = `(async () => { const sl = (ms) => new Promise(r => setTimeout(r, ms));
  UI.board = null; UI.anim = []; await sl(100);
  const S = FIGHT.S, snap = window.__S2_START, seed0 = window.__S2_SEED;
  if (!snap) return { err: 'no start kept' };
  const hash = (L) => { let h = 2166136261; const s = L.map(e => JSON.stringify(e)).join(';'); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); };
  const pass = (old) => { const was = window.__UNIT_AT_LIST; if (old !== null) window.__UNIT_AT_LIST = old; const out = []; let ms = 0;
    for (let r = 0; r < 6; r++) { FIGHT.thaw(snap, false); SEED = (seed0 + r * 7919) >>> 0; S.deploy = false; S.byHand = false; let g = 0;
      while (!S.over && g < 4000) { const v = FIGHT.current(); if (!v) break; const a = performance.now(); try { FIGHT.aiStep(v); } catch (e) { out.push('THROW ' + String(e).slice(0, 80)); break; } ms += performance.now() - a; S.events = []; g++; }
      out.push(hash(S.log) + '/' + hash(FIGHT.freeze().units) + '/' + g); }
    window.__UNIT_AT_LIST = was; return { out, ms: Math.round(ms) }; };
  const planted = !!window.__UNIT_AT_LIST;
  pass(true); pass(planted ? null : false);   /* warm both */
  const a = pass(true), b = pass(planted ? null : false);
  return { same: JSON.stringify(a.out) === JSON.stringify(b.out), oldMs: a.ms, newMs: b.ms, fights: a.out.length, sample: b.out.slice(0, 2) };
})()`;
/* the fight's own start kept, before anything moves (the brain's six fights start from it) */
const KEEP_START = `(() => { if (FIGHT.S.deploy) { window.__S2_START = FIGHT.freeze(); window.__S2_SEED = SEED; } return !!window.__S2_START; })()`;
/* every face on the glass drawn both ways at one moment, compared byte for byte */
const FACES = `(() => { const now = performance.now(); let total = 0, diff = 0, n = 0; const was = window.__FACE_DRAWN_EVERY_FRAME;
  FIGHT.S.units.filter(v => v._seenBox && v._faceBox && v._faceBox.w > 0).forEach(v => {
    const sb = v._seenBox, h = sb.h, F0 = v._faceBox, x0 = Math.max(0, Math.floor((F0.x - 8) * DPR)), y0 = Math.max(0, Math.floor((F0.y - 8) * DPR)),
      w = Math.min(cv.width - x0, Math.ceil((F0.w + 16) * DPR)), hh = Math.min(cv.height - y0, Math.ceil((F0.h + 16) * DPR)); if (w <= 0 || hh <= 0) return;
    const one = (old) => { window.__FACE_DRAWN_EVERY_FRAME = old; cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#3a2f22'; cx.fillRect(x0, y0, w, hh); cx.restore(); drawFace(v, sb.x, sb.feet + (h - headH(v, h)), h, now, v.side === 'you', false); return cx.getImageData(x0, y0, w, hh).data; };
    /* the old way; then the new way three frames running: drawn straight (new), painted into his picture (the same again), kept (one draw) */
    const A = one(true); UI.faceFrame++; const B0 = one(false); UI.faceFrame++; const B1 = one(false); UI.faceFrame++; const B2 = one(false);
    n++; [B0, B1, B2].forEach(B => { total += A.length; for (let i = 0; i < A.length; i++) if (A[i] !== B[i]) diff++; }); });
  window.__FACE_DRAWN_EVERY_FRAME = was; return { faces: n, bytes: total, diff }; })()`;
/* a sheet's cells cut in the worker and on the page, the same cells to the same places, compared byte for byte */
const ATLAS = `(async () => { if (window.__CELLS_ON_THE_PAGE) return { skipped: 'planted' };
  const Es = Object.values(CELLS.by).filter(E => E.blob).slice(0, 3); let n = 0, diff = 0, bytes = 0;
  for (const E of Es) { const ops = []; let x = 0, y = 0, rowH = 0; const W = 2048;
    for (let i = 0; i < Math.min(E.n, 40); i++) { const c = E.cells[i]; if (!c || !(c[2] > 0)) continue; if (x + c[2] > W) { x = 0; y += rowH; rowH = 0; } ops.push([c[0], c[1], c[2], c[3], x, y]); x += c[2]; rowH = Math.max(rowH, c[3]); }
    const H = Math.max(1, y + rowH), a = await cellsOffPage(E.blob, W, H, ops), whole = await createImageBitmap(E.blob), cv2 = document.createElement('canvas'); cv2.width = W; cv2.height = H;
    const g = cv2.getContext('2d', { willReadFrequently: true }), d0 = sheetNative(g); ops.forEach(q => d0.call(g, whole, q[0], q[1], q[2], q[3], q[4], q[5], q[2], q[3])); whole.close();
    const rd = (bm) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(bm, 0, 0); return q.getImageData(0, 0, W, H).data; };
    const A = rd(a), B = rd(cv2); n++; bytes += A.length; for (let i = 0; i < A.length; i++) if (A[i] !== B[i]) diff++; }
  return { sheets: n, bytes, diff }; })()`;
/* a man of his holding a planned blow on a man of theirs, that man drawn (GRIP ONE's note on him), the state copied */
const KEEP = `(() => { const S = FIGHT.S, mine = S.units.find(u => u.side === 'you'), theirs = S.units.find(u => u.side === 'them'); if (!mine || !theirs) return { err: 'no men' };
  const was = mine.gang, g0 = theirs._gripB; theirs._gripB = { clip: 'stand', k: 0, f: 0, at: theirs }; mine.gang = { t: theirs, value: 1, why: 'the gate' };
  let err = null, n = 0; try { n = JSON.stringify(FIGHT.freeze()).length; } catch (e) { err = String(e).slice(0, 120); }
  mine.gang = was; theirs._gripB = g0; return { err, bytes: n }; })()`;
/* what each way took over the AUTO stretch (the counters, before and after) */
const COUNT = `(() => ({ face: Object.assign({}, window.__FACE_PEN || {}), cells: { built: CELLS.built, off: CELLS.off | 0, onPage: CELLS.onPage | 0 }, hud: Object.assign({}, window.__HUDW ? { reads: __HUDW.reads, skipped: __HUDW.skipped } : {}) }))()`;

async function boot(plant) {
  const armPlant = plant ? 'window.__UNIT_AT_LIST = true; window.__HUD_EVERY_FRAME = true; window.__CELLS_ON_THE_PAGE = true; window.__FACE_DRAWN_EVERY_FRAME = true; window.__KEEP_MEN_WHOLE = true;' : '';
  return M.measure({ profile: PROFILE, throttle: THROTTLE, secs: 10, moves: 3, only: plant ? ['auto'] : ['hand', 'auto'], arm: armPlant,
    probe: [KEEP_START, COUNT], post: [COUNT, FACES, ATLAS, KEEP, BRAIN] });
}
function counters(o) {
  const a = o.probe && o.probe[1], b = o.post && o.post[0]; if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return null;
  const d = (x, y) => (y | 0) - (x | 0);
  const kept = d(a.face.kept, b.face.kept), painted = d(a.face.painted, b.face.painted), straight = d(a.face.straight, b.face.straight);
  const off = d(a.cells.off, b.cells.off), built = d(a.cells.built, b.cells.built), reads = d(a.hud.reads, b.hud.reads), skipped = d(a.hud.skipped, b.hud.skipped);
  return { faceKept: kept / Math.max(1, kept + painted + straight), faceN: kept + painted + straight, cellsOff: off / Math.max(1, built), built, hudReads: reads / Math.max(1, reads + skipped), frames: reads + skipped };
}

(async () => {
  console.log('THE FIGHT RUNS ON HIS PHONE: ' + PROFILE + ' at ' + THROTTLE + 'x' + (QUICK ? ' (quick)' : ''));
  const o = await boot(false);
  console.log(M.report(o).split('\n').map(l => '    ' + l).join('\n'));
  ok('F1 the fight reached, a full company (his ten-plus against theirs)', !!(o.men && o.men.mine >= 10 && o.men.theirs >= 5), JSON.stringify(o.men));
  const H = o.hand || {}, mv = (H.moves || []).filter(m => !m.none);
  ok('H1 three walks by touch were played', mv.length >= 3, mv.length);
  mv.forEach((m, i) => {
    ok('H1 walk ' + (i + 1) + ': the first tap answered on the glass within ' + ANSWER_MS + ' ms', m.answerMs !== null && m.answerMs <= ANSWER_MS, m.answerMs);
    ok('H1 walk ' + (i + 1) + ': done within ' + OVER_MS + ' ms of what the beat asks (its wait ' + m.beatWaitMs + ' ms, its steps ' + m.walkAskMs + ' ms)', m.overMs !== null && m.overMs <= OVER_MS, 'tap to done ' + m.toDoneMs + ' ms, over ' + m.overMs);
  });
  const G = (H.gaps || []).filter(g => g && g.acts > 0);
  ok('H2 their turns were seen after his END TURN', G.length >= 1, JSON.stringify(H.gaps || []));
  G.forEach((g, i) => ok('H2 their turns ' + (i + 1) + ': at most ' + EXTRA_PER_ACT_MS + ' ms a motion past what their motions ask', g.extraMs / Math.max(1, g.acts) <= EXTRA_PER_ACT_MS, g.ms + ' ms for ' + g.acts + ' motions asking ' + g.ask + ' ms: ' + Math.round(g.extraMs / Math.max(1, g.acts)) + ' a motion'));
  const A = o.auto || {};
  ok('A1 on AUTO the page\'s own work at most ' + PAGE_MS + ' ms a frame', A.pageMs > 0 && A.pageMs <= PAGE_MS, A.pageMs);
  ok('A1 one act\'s thinking at most ' + THINK_MED_MS + ' ms at the median', A.thinks && A.thinks.n > 0 && A.thinks.median <= THINK_MED_MS, A.thinks && JSON.stringify(A.thinks));
  ok('A1 the heap under ' + HEAP_MB + ' MB', A.heapUsedMB > 0 && A.heapUsedMB < HEAP_MB, A.heapUsedMB + ' MB of ' + A.heapTotalMB);
  ok('A1 delivered frames at least ' + FPS_FLOOR + ' a second (this box\'s GPU floor)', A.fps >= FPS_FLOOR, A.fps + ' fps, worst ' + A.worst + ' ms, gc ' + JSON.stringify(A.gc));
  const C = counters(o);
  ok('A2 faces kept: at least ' + FACE_KEPT + ' of face draws one draw', !!C && C.faceN > 50 && C.faceKept >= FACE_KEPT, C && C.faceKept.toFixed(2) + ' of ' + C.faceN);
  ok('A2 sheets built off the page: at least ' + CELLS_OFF + ' of builds', !!C && C.built > 0 && C.cellsOff >= CELLS_OFF, C && C.cellsOff.toFixed(2) + ' of ' + C.built);
  ok('A2 the bar\'s edges read on at most ' + HUD_READS + ' of frames', !!C && C.frames > 20 && C.hudReads <= HUD_READS, C && C.hudReads.toFixed(2) + ' of ' + C.frames);
  const F = o.post && o.post[1], T = o.post && o.post[2], K = o.post && o.post[3], B = o.post && o.post[4];
  ok('K1 a man holding a planned blow on a drawn man: the fight\'s state copied without a throw', !!K && !K.err && K.bytes > 0, K && JSON.stringify(K));
  ok('K1 every walk by tap after AUTO was booked (no throw)', mv.length >= 3 && mv.every(m => m.toBookedMs !== null) && !(o.errs || []).some(e => /circular/i.test(e)), mv.map(m => m.toBookedMs).join(', '));
  ok('S1 every face drawn both ways: 0 bytes different', !!F && F.faces >= 10 && F.diff === 0, F && JSON.stringify(F));
  ok('S1 a sheet\'s atlas from the worker against the page\'s: 0 bytes different', !!T && T.sheets >= 1 && T.diff === 0, T && JSON.stringify(T));
  ok('B1 the same brain: six fights\' logs and men equal to the byte, old way and new', !!B && B.same === true && B.fights === 6, B && JSON.stringify({ same: B.same, sample: B.sample }));
  ok('B1 the new brain at least ' + BRAIN_FASTER + 'x as quick (warm)', !!B && B.newMs > 0 && B.oldMs / B.newMs >= BRAIN_FASTER, B && B.oldMs + ' ms -> ' + B.newMs + ' ms');
  ok('E1 the fight page threw nothing', !(o.errs || []).some(e => !/ResizeObserver/.test(e)), JSON.stringify((o.errs || []).slice(0, 3)));
  if (!QUICK) {
    console.log('  PLANTED: every old way armed (a second boot)');
    const p = await boot(true);
    console.log(M.report(p).split('\n').map(l => '    ' + l).join('\n'));
    const Cp = counters(p), Kp = p.post && p.post[3], Bp = p.post && p.post[4];
    ok('P1 planted men copied whole: K1 RED (the copy throws)', !!Kp && !!Kp.err && /circular/i.test(Kp.err), Kp && JSON.stringify(Kp));
    ok('P1 planted faces drawn every frame: A2 RED', !!Cp && Cp.faceKept < FACE_KEPT, Cp && Cp.faceKept.toFixed(2));
    ok('P1 planted sheets on the page: A2 RED', !!Cp && Cp.cellsOff < CELLS_OFF, Cp && Cp.cellsOff.toFixed(2) + ' of ' + Cp.built);
    ok('P1 planted the bar read every frame: A2 RED', !!Cp && Cp.hudReads > HUD_READS, Cp && Cp.hudReads.toFixed(2));
    ok('P1 planted the brain\'s list: B1 RED', !!Bp && Bp.newMs > 0 && Bp.oldMs / Bp.newMs < BRAIN_FASTER, Bp && Bp.oldMs + ' ms vs ' + Bp.newMs + ' ms');
    ok('P1 planted: the page\'s work a frame higher than the build\'s', p.auto && o.auto && p.auto.pageMs > o.auto.pageMs, p.auto && (o.auto.pageMs + ' -> ' + p.auto.pageMs + ' ms a frame'));
  }
  console.log('THE FIGHT RUNS ON HIS PHONE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('THE FIGHT RUNS ON HIS PHONE could not run: ' + (e && e.stack || e)); process.exit(1); });
