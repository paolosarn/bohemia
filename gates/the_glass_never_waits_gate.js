#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE TIMES FRAMES, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE GLASS NEVER WAITS (SPEED ONE, 12/15/26; ask rows 1221, 1222, 1227; VAMILY rules 400, 529, 662(g); Paolo 12/15: 'i want this shit
   to feel like 60 fps this shit is wayy to choppy man!!!'; records/BOHEMIA_SPEED_ONE_THE_GLASS_NEVER_WAITS_12_15_26.md).
   THE WALK (tools/bohemia_speed_one_measure.js): his late save (the coordinator's: day 52, 44,000 batteries, nine hires), the valley
   pinned, the canvas on a GPU process (SwiftShader as a Vulkan GPU: the page's thread records, the GPU paints, as a phone and a laptop do),
   on THE LAPTOP (1920 x 1080 at 1x, the page's thread at this box's speed) and THE PHONE (390 x 844 at 3x, touch, the page's thread
   slowed 4x). Each stretch held 10 s: the map standing, then a road fight off the town on AUTO. Read on each:
     the page's LONG TASKS (each over 50 ms, every frame of the game listening, each counted once) and its longest;
     the page's PIXEL READS (every getImageData, timed): a read of a picture the GPU holds makes the page wait for the whole GPU queue.
   SwiftShader paints slower than any phone's or laptop's graphics (the phone's 3x glass is 3 million pixels a frame in software), so the
   frames it delivers are printed, never judged; what is judged is what the page's own thread does, which travels to his phone as it is.
     M1 THE MAP STANDING HOLDS (laptop): no task over LIMIT.map_task ms, the long tasks at most LIMIT.map_long_ms of the 10 s (the
        danger planner's own pieces, up to about 260 ms here, and its backlog after a save loads, a new day or a hire, 1 to 4.1 s of
        10 measured, are the next round's: the line comes down when they do)
     M2 THE MAP STANDING HOLDS (phone, 4x): no task over LIMIT.map_task_phone ms
     B1 THE PHONE'S JOB BOARD READS THE PLACES ONCE A DEAL: its paint (once a second on the map, forced five times after the map
        stretch) at most LIMIT.board_ms at the median (laptop; it was 50 to 115 ms, the places made again for every place)
     D1 A MAN'S COVER IS KEPT WHILE THE MAP IS DRAGGED (laptop, a finger dragging the map four ways for 10 s): at least LIMIT.cc_share
        of the covers asked are kept answers (the page's own work a frame printed beside it: 30.7 ms before, about 18 after)
     D2 THE SAME ANSWERS: with the checker's switch (window.__DEPTH_CC_VERIFY) every kept cover is read again where it is used over a
        dozen drags: none differs; and with every kept answer spoiled on purpose the same check catches them (bad > 0)
     D3 THE CUT IS A FEW RECTANGLES (__THE_CUT_IS_A_FEW_RECTANGLES__): on the same moment, the slow-read way, the glass with the cut's
        rows merged equals the glass cut row by row (window.__CUT_ROW_BY_ROW, the old way) on every trial where neither way moves by
        itself; a cut planted one cell short (window.__CUT_PLANT_SHIFT) differs: the check sees a wrong cut
     F1 THE FIGHT WAS REACHED on both: his men and theirs on the board, AUTO on
     F2 THE FIGHT NEVER WAITS ON A PICTURE (both): the page's pixel reads in 10 s at most LIMIT.reads_ms in all, none over LIMIT.read_max
     F3 THE FIGHT'S LONGEST TASK at most LIMIT.fight_task (laptop) and LIMIT.fight_task_phone (phone, 4x)
     F4 NO PLANS UNDER THE FIGHT: a new day dealt as the fight's stretch begins puts plans in the planner's line; the planner does no
        work (no slice, no plan made or dropped) while the fight is on the glass (its own counts, BohemiaJobDanger.state())
     E1 nothing threw
     P1 PLANT the fight's sheets, the in-betweens and a bleeding face built on the GPU again (window.__SHEETS_BUILT_ON_THE_GPU,
        __MIX_ON_THE_GPU, __FACE_BLOOD_ON_THE_GPU, the way they were): F2 reads red (laptop)
     P2 PLANT the job board's places read once per place (window.__MAP_PLACES_EVERY_CALL, the way it was): B1 reads red (laptop)
     P4 PLANT every man's cover read every frame (window.__DEPTH_EVERY_FRAME, the way it was): D1 reads red
     P3 PLANT the plans under the fight (window.__PLANS_UNDER_THE_FIGHT, the way it was): F4 reads red when a plan was waiting
   About 12 minutes. node gates/the_glass_never_waits_gate.js [--quick: the laptop only, no plants]
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const S1 = require(path.join(ROOT, 'tools', 'bohemia_speed_one_measure.js'));
const LIMIT = { cc_share: 0.6, map_task: 400, map_long_ms: 5000, map_task_phone: 700, board_ms: 25, reads_ms: 150, read_max: 30, fight_task: 350, fight_task_phone: 700 };
/* the gate's own look around each stretch: the planner's counts (the map's frame), and after the map stretch five forced board paints */
const PROBE = async (name, d, when) => {
  /* before the fight's stretch: a new day on the map's clock and the phone's board dealt for it (forced, as a checker may), so every job
     in the valley is asked again and the plans past the board's budget wait in the planner's line: something for F4 to hold back */
  if (when === 'before' && /road fight/.test(name)) await d.fr.evaluate(() => { try { DAY.day += 1; BohemiaPhoneBoard.paint(); } catch (e) {} }).catch(() => null);
  const plans = await d.fr.evaluate(() => { try { return BohemiaJobDanger.state().plans; } catch (e) { return null; } }).catch(() => null);
  let board = null;
  if (when === 'after' && /the map, idle/.test(name)) board = await d.fr.evaluate(() => { try { const t = []; for (let i = 0; i < 5; i++) { const t0 = performance.now(); BohemiaPhoneBoard.paint(); t.push(performance.now() - t0); } t.sort((a, b) => a - b); return { median: +t[2].toFixed(1), all: t.map(x => +x.toFixed(1)) }; } catch (e) { return { err: String(e).slice(0, 80) }; } }).catch(() => null);
  /* the drag: the cover cache's own counts around it; after it, every kept answer read again where it is used (the checker's switch,
     a dozen drags by the map's own pan), then the kept answers deliberately spoiled and read again (the check must see it), then let go */
  let cc = null, verify = null;
  if (/the map, panning/.test(name)) {
    cc = await d.fr.evaluate(() => { try { return { hit: MAP_DEPTH_CC.hit, miss: MAP_DEPTH_CC.miss, skip: MAP_DEPTH_CC.skip }; } catch (e) { return null; } }).catch(() => null);
    if (when === 'after') verify = await d.fr.evaluate(() => { try {
      const run = () => { const b0 = MAP_DEPTH_CC.bad | 0, v0 = MAP_DEPTH_CC.verified | 0; window.__DEPTH_CC_VERIFY = true;
        for (let i = 0; i < 12; i++) { panX += (i % 2 ? -23 : 31); panY += (i % 3 ? 7 : -13); clampPan(); render(); render(); }
        window.__DEPTH_CC_VERIFY = false; return { verified: (MAP_DEPTH_CC.verified | 0) - v0, bad: (MAP_DEPTH_CC.bad | 0) - b0 }; };
      const honest = run();
      MAP_DEPTH_CC.m.forEach(v => { if (v.cc) { for (let q = 0; q < v.cc.length; q++) v.cc[q] ^= 1; v.nc = -1; } else v.open = !v.open; });   /* the plant: every kept answer wrong */
      const spoiled = run(); MAP_DEPTH_CC.m.clear();
      /* the cut as a few rectangles against the cut row by row, on the same moment (the clock held), the slow-read way (where the cut is
         a clip: every phone): five draws a trial, row / row / merged / merged / row; a trial whose own two row draws or two merged draws
         differ is the scene moving (another layer), not read; then a cut planted one cell short must differ */
      const cv = document.getElementById('cv') || document.querySelector('canvas'), W0 = cv.width, H0 = cv.height;
      const snap = () => { const c = document.createElement('canvas'); c.width = W0; c.height = H0; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(cv, 0, 0); return x.getImageData(0, 0, W0, H0).data; };
      const dd = (x, y) => { let n = 0; for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) n++; return n; };
      const trial = (plant) => { const T = performance.now, T0 = T.call(performance); performance.now = () => T0; const slow = MAP_DEPTH.readSlow; MAP_DEPTH.readSlow = true;
        try { const E = (row) => { window.__CUT_ROW_BY_ROW = row; window.__CUT_PLANT_SHIFT = plant && !row; render(); return snap(); };
          const e1 = E(true), e2 = E(true), c1 = E(false), c2 = E(false), e3 = E(true);
          return { clean: dd(e1, e2) === 0 && dd(c1, c2) === 0, diff: dd(e2, c1) + dd(c2, e3) };
        } finally { performance.now = T; MAP_DEPTH.readSlow = slow; window.__CUT_ROW_BY_ROW = false; window.__CUT_PLANT_SHIFT = false; } };
      const cut = { clean: 0, diff: 0, rects: 0 }, planted = { clean: 0, diff: 0 };
      for (let i = 0; i < 3; i++) { const r = trial(false); if (r.clean) { cut.clean++; cut.diff += r.diff; } panX += 19; panY -= 7; clampPan(); }
      cut.rects = MAP_DEPTH_CC.rects | 0;
      for (let i = 0; i < 2; i++) { const r = trial(true); if (r.clean) { planted.clean++; planted.diff += r.diff; } panX -= 13; panY += 5; clampPan(); }
      return { honest, spoiled, cut, planted }; } catch (e) { return { err: String(e).slice(0, 120) }; } }).catch(e => ({ err: String(e).slice(0, 120) }));
  }
  return { plans: plans && { planned: plans.planned, dropped: plans.dropped | 0, slices: plans.slices | 0, waiting: plans.waiting, fightWaited: plans.fightWaited | 0 }, board, cc, verify };
};
/* the cover cache's share of answers kept during the drag */
const ccOf = (s) => { const b = s && s.probe && s.probe.before && s.probe.before.cc, a = s && s.probe && s.probe.after && s.probe.after.cc; if (!b || !a) return null; const hit = a.hit - b.hit, miss = a.miss - b.miss; return { hit, miss, share: hit + miss ? +(hit / (hit + miss)).toFixed(2) : 0 }; };
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const quick = process.argv.includes('--quick');
const got = (o, re) => (o.stretches || []).find(s => re.test(s.name) && !s.missing);
const say = (s) => s ? s.name + ': longest ' + s.longest + ' ms, ' + s.long + ' long tasks ' + s.longMs + ' ms, reads ' + (s.reads ? s.reads.n + ' / ' + s.reads.ms + ' ms / max ' + s.reads.max : '?') + ', ' + s.fps + ' fps delivered, the page ' + s.pageMs + ' ms a frame' : 'NOT REACHED';

(async () => {
  const L = await S1.measure({ profile: 'laptop', only: ['idle', 'pan', 'fight'], secs: 10, probe: PROBE });
  console.log(S1.report(L));
  const P = quick ? null : await S1.measure({ profile: 'phone', only: ['idle', 'fight'], secs: 10, probe: PROBE });
  if (P) console.log(S1.report(P));
  const lm = got(L, /the map, idle/), lf = got(L, /road fight/), pm = P && got(P, /the map, idle/), pf = P && got(P, /road fight/);
  ok('M1 THE MAP STANDING HOLDS (laptop): no task over ' + LIMIT.map_task + ' ms, long tasks at most ' + LIMIT.map_long_ms + ' ms of 10 s', !!lm && lm.longest <= LIMIT.map_task && lm.longMs <= LIMIT.map_long_ms, say(lm));
  if (P) ok('M2 THE MAP STANDING HOLDS (phone, 4x): no task over ' + LIMIT.map_task_phone + ' ms', !!pm && pm.longest <= LIMIT.map_task_phone, say(pm));
  const boardOf = (s) => s && s.probe && s.probe.after && s.probe.after.board;
  ok('B1 THE PHONE\'S JOB BOARD READS THE PLACES ONCE A DEAL: a forced paint at most ' + LIMIT.board_ms + ' ms at the median (laptop)', !!boardOf(lm) && boardOf(lm).median <= LIMIT.board_ms, JSON.stringify(boardOf(lm)));
  const lp = got(L, /the map, panning/), vf = lp && lp.probe && lp.probe.after && lp.probe.after.verify;
  ok('D1 A MAN\'S COVER IS KEPT WHILE THE MAP IS DRAGGED (laptop): at least ' + LIMIT.cc_share * 100 + ' in 100 of the covers asked are kept answers', !!ccOf(lp) && ccOf(lp).share >= LIMIT.cc_share,
    JSON.stringify(ccOf(lp)) + '; ' + say(lp));
  ok('D2 THE SAME ANSWERS: every kept cover, read again where it is used over a dozen drags, is the same; and the kept answers spoiled on purpose are caught', !!vf && !vf.err && vf.honest.verified > 50 && vf.honest.bad === 0 && vf.spoiled.verified > 50 && vf.spoiled.bad > 0,
    JSON.stringify(vf));
  ok('D3 THE CUT IS A FEW RECTANGLES, THE SAME PIXELS: the glass with the cut merged equals the cut row by row on every still trial; a cut planted one cell short differs',
    !!vf && !vf.err && vf.cut && vf.cut.clean >= 1 && vf.cut.diff === 0 && vf.cut.rects > 0 && vf.planted && vf.planted.clean >= 1 && vf.planted.diff > 0, JSON.stringify(vf && { cut: vf.cut, planted: vf.planted, err: vf.err }));
  ok('F1 THE FIGHT WAS REACHED (his men and theirs on the board)', !!lf && lf.men && lf.men.mine > 0 && lf.men.theirs > 0 && (!P || (!!pf && pf.men && pf.men.mine > 0 && pf.men.theirs > 0)), say(lf) + (P ? ' | ' + say(pf) : ''));
  const readsOk = (s) => !!s && !!s.reads && s.reads.ms <= LIMIT.reads_ms && s.reads.max <= LIMIT.read_max;
  ok('F2 THE FIGHT NEVER WAITS ON A PICTURE: pixel reads at most ' + LIMIT.reads_ms + ' ms in 10 s, none over ' + LIMIT.read_max + ' ms', readsOk(lf) && (!P || readsOk(pf)),
    'laptop ' + JSON.stringify(lf && lf.reads) + (P ? ' | phone ' + JSON.stringify(pf && pf.reads) : ''));
  ok('F3 THE FIGHT\'S LONGEST TASK at most ' + LIMIT.fight_task + ' ms (laptop), ' + LIMIT.fight_task_phone + ' ms (phone, 4x)', !!lf && lf.longest <= LIMIT.fight_task && (!P || (!!pf && pf.longest <= LIMIT.fight_task_phone)),
    'laptop ' + (lf && lf.longest) + (P ? ', phone ' + (pf && pf.longest) : ''));
  /* plans made while the fight was on the glass: the planner's own count before and after the fight's stretch */
  const plansIn = (s) => { const b = s && s.probe && s.probe.before && s.probe.before.plans, a = s && s.probe && s.probe.after && s.probe.after.plans; return b && a ? { made: (a.planned - b.planned) + (a.dropped - b.dropped) + (a.slices - b.slices), planned: a.planned - b.planned, dropped: a.dropped - b.dropped, slices: a.slices - b.slices, waiting: b.waiting, waited: a.fightWaited } : null; };
  ok('F4 NO PLANS UNDER THE FIGHT: plans waiting when it began, and the planner did no work (no slice, no plan made or dropped) while the fight was on the glass', !!plansIn(lf) && plansIn(lf).made === 0 && plansIn(lf).waiting > 0 && (!P || (!!plansIn(pf) && plansIn(pf).made === 0)),
    'laptop ' + JSON.stringify(plansIn(lf)) + (P ? ' | phone ' + JSON.stringify(plansIn(pf)) : ''));
  const errs = (L.errs || []).concat(P ? P.errs || [] : []);
  ok('E1 nothing threw', !errs.length, errs.slice(0, 3).join(' | ') || 'no page error');
  if (!quick) {
    const Q = await S1.measure({ profile: 'laptop', only: ['idle', 'pan', 'fight'], secs: 10, probe: PROBE, arm: 'window.__SHEETS_BUILT_ON_THE_GPU = true; window.__MIX_ON_THE_GPU = true; window.__FACE_BLOOD_ON_THE_GPU = true; window.__MAP_PLACES_EVERY_CALL = true; window.__PLANS_UNDER_THE_FIGHT = true; window.__DEPTH_EVERY_FRAME = true;' });
    const qm = got(Q, /the map, idle/), qf = got(Q, /road fight/);
    ok('P1 PLANT the fight\'s sheets built on the GPU (the way it was): F2 reads red', !!qf && !readsOk(qf), say(qf));
    ok('P2 PLANT the places read once per place (the way it was): B1 reads red', !!boardOf(qm) && !(boardOf(qm).median <= LIMIT.board_ms), JSON.stringify(boardOf(qm)));
    const qd = got(Q, /the map, panning/);
    ok('P4 PLANT every man\'s cover read every frame (window.__DEPTH_EVERY_FRAME, the way it was): D1 reads red', !!qd && !(ccOf(qd) && ccOf(qd).share >= LIMIT.cc_share), JSON.stringify(ccOf(qd)) + '; ' + say(qd) + ' (this build: ' + (lp ? lp.pageMs : '?') + ' ms a frame)');
    const qp = plansIn(qf);
    ok('P3 PLANT the plans under the fight (the way it was): F4 reads red (the planner worked under the fight)', !!qp && qp.made > 0, JSON.stringify(qp));
  }
  console.log('\nTHE GLASS NEVER WAITS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nTHE GLASS NEVER WAITS: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
