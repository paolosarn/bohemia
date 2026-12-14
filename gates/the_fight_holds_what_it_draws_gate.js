#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE READS MEMORY AND COUNTS FRAMES ON A REAL FIGHT, SO IT RUNS WITH THE BOX TO ITSELF.
   THE FIGHT HOLDS WHAT IT DRAWS (MEMORY ONE 12/14, ask row 1170; Paolo 12/14 on his iPhone: 'when i use the formation that people like
   showed up invisible'; the coordinator's brief: 'every people sheet... only the moves a man uses in a fight... never decode what is not
   on the glass... a full company's road fight decodes under a budget you set from the measurement (aim well under half), planted red
   with the old sheets... nothing may look worse'). Record: records/BOHEMIA_MEMORY_ONE_THE_FIGHT_HOLDS_WHAT_IT_DRAWS_12_14_26.md.
   The build: slices/BOHEMIA_FIGHT.html __THE_FIGHT_HOLDS_WHAT_IT_DRAWS__ and engine/bohemia_idles.js (root.BOHEMIA_IDLES_CELL).

   MEASURED BEFORE (tools/bohemia_memory_one_the_fight_people.js, his late save, twelve of his against the road's band, 23 men, on AUTO):
   the people's pictures the fight's frame held peaked at PEOPLE_BEFORE_MB (the held, idle and melee sheets whole, eight facings of every
   move; the men drew from about 7% of their cells). After: 166 to 177 MB (333 the whole sheets in the same fight), of it 94 MB the body
   atlases (fight_rig), held whole: the budget is BUDGET_MB with room for a fight's luck; it comes down when the body atlases are held by
   facing (the record's s5).

   Played on the demo from his late save (day 52, twelve men, the coordinator's seeding), a road fight off the town, AUTO:
     G1 THE BUDGET: every 2 s for AUTO_S seconds, the people's pictures the fight's frame holds (every bitmap of a people sheet:
        slices/fight_rig, rig_idles, rig_hold, rig_melee, rig_crawl, a held sheet's cells): the peak is under BUDGET_MB
     G2 NEVER AS NOTHING: after the first 8 s, every man standing has his body's sheet at every sample (the bug class of 1170)
     G2 RARELY AS BEFORE: after the first 8 s (the sheets coming in, as they always did) a man drawn as before because a cell of his
        was not in yet (his still, his carry, the fight sheet's own clip) no more than FELL_TIMES times the whole sheets' own rate in the
        same fight (their sheets let go after 20 s come back the same way), FELL_FLOOR a minute allowed; his last cell held for a
        moment covers the rest
     G3 AS SHARP: the same frame (the clock held, his man's turn, the glass's loop stopped, every man drawn fresh) drawn back to back
        from the held cells and from the whole sheets, three times each: outside the frame's own noise (a torn man's static is new
        every draw), the glass the same (at most SAME_MAX of its pixels differ)
     P1 PLANTED: window.__SHEETS_HELD_WHOLE = true (the whole sheets, the old way): G1's measure over the budget, RED
     A1 the fight page threw nothing
   node gates/the_fight_holds_what_it_draws_gate.js [--profile phone_portrait|phone_landscape|widescreen] [--shoot <dir>]   (about 8 minutes) */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { ARM } = require(path.join(ROOT, 'tools/bohemia_run_the_crash_hunt.js'));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const PROFILE = arg('profile', 'phone_portrait'), SHOOT = arg('shoot', '');
const PEOPLE_BEFORE_MB = 328, BUDGET_MB = 200, AUTO_S = 40, FELL_FLOOR = 300, FELL_TIMES = 3, SAME_MAX = 0.0005;
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* the people's pictures alive in this frame (the counter armed before the page), MB */
const PEOPLE = () => {
  const L = window.__LEAK; if (!L) return null;
  let mb = 0, n = 0; const by = {};
  L.bmp.forEach((x) => { const o = x.r.deref(); if (!o || !(o.width > 0)) return; const s = String(o.src || '');
    const m = /\/(fight_rig|rig_idles|rig_hold|rig_melee|rig_crawl)\//.exec(s); if (!m) return;
    const k = m[1] + (/#cells$/.test(s) ? ' cells' : ''); const v = o.width * o.height * 4 / 1048576; mb += v; n++; by[k] = +((by[k] || 0) + v).toFixed(1); });
  return { mb: +mb.toFixed(1), n: n, by: by };
};
/* a man drawn as before because a cell of his was not in (the held cells' way), or a sheet not in (the old way), a second at a time */
const FELL_ARM = () => {
  if (window.__G_FELL) return; const M = window.__G_FELL = { t0: performance.now(), fell: {}, held: 0 };
  const at = () => Math.floor((performance.now() - M.t0) / 1000);
  if (window.__SHEETS_HELD_WHOLE) {
    const hi = holdImg; holdImg = function (file, dir) { const o = hi.apply(this, arguments); if (!o && (!dir || dir === 'rig_hold/' || dir === 'rig_melee/')) M.fell[at()] = (M.fell[at()] || 0) + 1; return o; };
    const B = window.BohemiaIdles; if (B) ['frame', 'gun'].forEach((n) => { const f0 = B[n]; B[n] = function (look) { const o = f0.apply(this, arguments); if (!o && B.has(look)) M.fell[at()] = (M.fell[at()] || 0) + 1; return o; }; });
  } else if (typeof cellsMan === 'function') {
    const cm = cellsMan; cellsMan = function (url, r) { const o = cm.apply(this, arguments); if (!r && !o) M.fell[at()] = (M.fell[at()] || 0) + 1; else if (!r && o) M.held++; return o; };
  }
};
const FELL_READ = (from) => { const M = window.__G_FELL; if (!M) return null; let n = 0, s = 0; Object.keys(M.fell).forEach((k) => { if (+k >= from) n += M.fell[k]; s = Math.max(s, +k); });
  return { after: n, secs: Math.max(1, s - from + 1), held: M.held }; };

async function run(plant) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}\n"
    + ARM + (plant ? '\nwindow.__SHEETS_HELD_WHOLE = true;' : '');
  const d = await drive.open({ profile: PROFILE, fog: false, engage: true, arm });
  const fr = d.fr, page = d.page, errs = [], R = { curve: [] };
  page.on('pageerror', (e) => { if (/BOHEMIA_FIGHT|bohemia_idles/.test(String(e.stack || ''))) errs.push(String(e).slice(0, 160)); });
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map((h) => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach((m) => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
      localStorage.removeItem('bohemia.lines.v1');   /* EVERYONE: the full company stands */
    }, [HIRES]);
    await page.waitForTimeout(3000);
    const ff = await drive.roadFightOffTheTown(d, null, 120000);
    if (!ff) throw new Error('no road fight came up');
    await ff.waitForFunction(() => { try { return FIGHT.S.units.every((v) => !!UI.imgs['fight_rig/' + lookOf(v).file]); } catch (e) { return false; } }, null, { timeout: 90000 }).catch(() => {});
    R.men = await ff.evaluate(() => FIGHT.S.units.length);
    await ff.evaluate(FELL_ARM);
    await ff.evaluate(() => { try { if (FIGHT.S.deploy && FIGHT.startFight) FIGHT.startFight(); } catch (_e) {} UI.auto = true; });
    R.nothing = 0;
    for (let t = 0; t < AUTO_S; t += 2) { await page.waitForTimeout(2000); const p = await ff.evaluate(PEOPLE).catch(() => null); if (p) R.curve.push(p);
      if (t >= 8) R.nothing += await ff.evaluate(() => FIGHT.S.units.filter((v) => !v.dead && !v.fled && v.x >= 0 && !v.machine && !UI.imgs['fight_rig/' + lookOf(v).file]).length).catch(() => 0); }
    R.peak = R.curve.reduce((a, p) => (p.mb > a.mb ? p : a), { mb: 0 });
    R.fell = await ff.evaluate(FELL_READ, 8);
    R.cells = await ff.evaluate(() => { const C = window.__CELLS; return C ? { built: C.built, failed: C.failed, copyMs: Math.round(C.ms), copyMaxMs: +C.msMax.toFixed(1), heldBack: C.heldBack } : null; }).catch(() => null);
    if (SHOOT) await page.screenshot({ path: path.join(SHOOT, 'held_cells_' + PROFILE + (plant ? '_planted' : '') + '.png') });
    if (!plant) {
      /* G3: the same frame from the held cells and from the whole sheets */
      R.same = await ff.evaluate(async () => {
        UI.auto = false; window.__MAN_DRAWN_EVERY_FRAME = true;
        const wait = (ms) => new Promise((r) => setTimeout(r, ms)), ours = () => { try { const u = FIGHT.byId(FIGHT.S.order[FIGHT.S.idx]); return !!u && u.side === 'you' && !FIGHT.S.over; } catch (e) { return false; } };
        for (let i = 0; i < 60 && !ours(); i++) await wait(500);   /* his man's turn: the fight waits on him, nobody moves */
        await wait(3000);   /* the camera at rest */
        const raf = window.requestAnimationFrame; window.requestAnimationFrame = function () { return 0; };   /* only these draws */
        await wait(300);
        const T = performance.now(), g = cv.getContext('2d'), whole = (w) => { window.__SHEETS_HELD_WHOLE = w; };
        const shot = (w) => { whole(w); draw(T); return g.getImageData(0, 0, cv.width, cv.height).data; };
        for (let i = 0; i < 14; i++) { whole(i % 2 === 1); draw(T); await wait(400); }   /* both ways' pictures in */
        /* drawn back to back, nothing between: held, whole, held, whole, held, whole; what differs between two draws of the SAME way is
           the frame's own noise (a torn man's static is new every draw) and is left out */
        const A = [], B = []; for (let k = 0; k < 3; k++) { A.push(shot(false)); B.push(shot(true)); }
        whole(false); window.requestAnimationFrame = raf;
        const n = A[0].length / 4, noise = new Uint8Array(n);
        const ne = (x, y, i) => x[i] !== y[i] || x[i + 1] !== y[i + 1] || x[i + 2] !== y[i + 2];
        for (let p = 0, i = 0; p < n; p++, i += 4) if (ne(A[0], A[1], i) || ne(A[0], A[2], i) || ne(B[0], B[1], i) || ne(B[0], B[2], i)) noise[p] = 1;
        let diff = 0, noisy = 0; for (let p = 0, i = 0; p < n; p++, i += 4) { if (noise[p]) { noisy++; continue; } if (ne(A[0], B[0], i)) diff++; }
        return { ours: ours(), px: n, noise: noisy, diff: diff, frac: +(diff / n).toFixed(5) };
      }).catch((e) => ({ err: String(e).slice(0, 200) }));
    }
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs;
  await d.close();
  return R;
}

(async () => {
  console.log('THE FIGHT HOLDS WHAT IT DRAWS (' + PROFILE + ')');
  const A = await run(false);
  if (A.err) console.log('  run: ' + A.err);
  const P = await run(true), pp = P.peak || {};
  const pk = A.peak || {}, rate = (f) => (f && f.after !== undefined ? Math.round(f.after * 60 / f.secs) : 1e9), perMin = rate(A.fell), oldMin = rate(P.fell), cap = Math.max(FELL_FLOOR, FELL_TIMES * oldMin);
  ok('G1 THE BUDGET: a full company\'s road fight holds its people\'s pictures under ' + BUDGET_MB + ' MB (the whole sheets: ' + (pp.mb || '?') + ' MB in this run, ' + PEOPLE_BEFORE_MB + ' measured)', A.men >= 16 && pk.mb > 0 && pk.mb < BUDGET_MB,
    A.men + ' men, peak ' + pk.mb + ' MB ' + JSON.stringify(pk.by || {}) + '; the cells ' + JSON.stringify(A.cells || {}));
  ok('G2 NEVER AS NOTHING: after 8 s every man standing has his body\'s sheet, every sample', A.nothing === 0 && A.curve.length >= 10, 'missing ' + A.nothing + ' in ' + A.curve.length + ' samples');
  ok('G2 RARELY AS BEFORE: after 8 s, drawn as before at most ' + FELL_TIMES + 'x the whole sheets\' own rate (and at least ' + FELL_FLOOR + ' a minute allowed)', perMin <= cap,
    perMin + ' a minute (held back on his last cell ' + (A.fell && A.fell.held) + '), the whole sheets ' + oldMin + ' a minute');
  const sm = A.same || {};
  ok('G3 AS SHARP: the same frame from the held cells and the whole sheets is the same glass, outside the frame\'s own noise', sm.px > 0 && sm.frac <= SAME_MAX, JSON.stringify(sm));
  ok('A1 the fight page threw nothing', !(A.errs || []).length, JSON.stringify((A.errs || []).slice(0, 3)));
  ok('P1 PLANTED (the whole sheets, the old way): G1 goes red', pp.mb >= BUDGET_MB, 'peak ' + pp.mb + ' MB ' + JSON.stringify(pp.by || {}));
  try { fs.mkdirSync(path.join(ROOT, 'records/target/memory_one'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'records/target/memory_one/held_cells_gate_' + PROFILE + '.json'), JSON.stringify({ when: new Date().toISOString(), held: A, whole: P }, null, 1)); } catch (e) {}
  console.log((fail ? 'FAIL' : 'PASS') + ' ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
