#!/usr/bin/env node
/* ============================================================================
   THE ROADS' OWN LIFE (WORLD 16 11/28, VAMILY rules 485(b), 494, 482, 495; the routine 'the roads' own life (other caravans, patrols,
   wrecks), never choppy'; records/BOHEMIA_WORLD_SIXTEEN_THE_ROADS_OWN_LIFE_11_28_26.md; the module slices/bohemia_map_traffic.js).

   MEASURED BEFORE (the demo, main fe64954eb): the one vehicle on the roads was an 18-point truck facing south-west sliding down one map
   column (the old I-15 line) whatever the valley's freeway did, a block at a time, day and night, and its tween drew the whole map for
   420 ms on every step.

     D1 THE LINES: found in idle time (the longest piece a slice cannot split under 12 ms even slowed 4x), at least four, each a chain of
        paved blocks a step apart between two towns that are not feuding; at least one wreck, never two within six blocks, each a block
        off its line or on it
     D2 BY DAY, NOT BY NIGHT (the whole valley on the glass): trucks drawn at 10:00 and 16:40, none at 03:00 or 22:30; every drawn truck on
        a paved block of its line; the wrecks drawn day and night
     D3 NEVER CHOPPY: the clock stepping ten minutes every half second (as a journey steps it), every frame sampled: trucks move, and none
        moves a block or more between two frames
     D4 THE OLD ONE-COLUMN TRUCK IS GONE: its state and its picture are not on the page; a step's tween draws no 420 ms loop with no plane
     D5 THE CAP: 'road_truck' and 'road_wreck' rows in the caps file and its default; PLANTED BohemiaTraffic.on = false: no truck drawn
     D6 the alpha on its side: trucks at 10:00, nothing threw on either page

   Run: node gates/the_roads_own_life_gate.js     (about 2 minutes)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else fail++; console.log((cond ? '  ok   ' : '  FAIL ') + name + (info ? '  [' + info + ']' : '')); return cond; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function boot(d) {
  const fr = d.fr;
  for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.om && om.n && window.BohemiaTraffic && window.MAP_CARAVAN)).catch(() => false)) break; await sleep(400); }
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(500); }
  await fr.evaluate(() => { try { travelStop(); } catch (e) {} mapCaravanSheet(); render(); });
  for (let i = 0; i < 60; i++) { if (await fr.evaluate(() => { render(); return !!BohemiaTraffic.plan && MAP_CARAVAN.state >= 2 && !!(BohemiaTraffic.burnt && BohemiaTraffic.burnt.state >= 2); })) break; await sleep(300); }
}
const at = (fr, m) => fr.evaluate((m) => { DAY.min = m; T.min = m; const zb = zoomBounds(); setZoomAt(zb[0]); try { camHold(); } catch (e) {} render(); render();
  const P = BohemiaTraffic.plan, on = {}; for (const k in BohemiaTraffic.at) { const a = BohemiaTraffic.at[k], L = P.lines[+k.split(':')[0]];
    on[k] = L.path.some((c) => c[0] === Math.round(a[0]) && c[1] === Math.round(a[1])) && (() => { try { const t = om.at(Math.round(a[0]), Math.round(a[1])); return !!(t && CITY_PAVED[t.district]); } catch (e) { return false; } })(); }
  return { m, drew: BohemiaTraffic.drew, wrecks: BohemiaTraffic.wreckDrew, on, err: MAP_DREW.trafficErr || null }; }, m);

(async () => {
  let d; const errs = [];
  try { d = await open({ keepCards: true, profile: 'phone_portrait' }); } catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); }
  if (d) {
    d.page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    const fr = d.fr;
    try {
      await boot(d);
      /* D1 */
      const P = await fr.evaluate(() => { const T0 = BohemiaTraffic, P = T0.plan, seats = turfSeats();
        const feud = (a, b) => { try { const e = BohemiaBetween.between(a, b, null); return !!(e && e.init < 0); } catch (x) { return false; } };
        const paved = (x, y) => { try { const t = om.at(x, y); return !!(t && CITY_PAVED[t.district]); } catch (e) { return false; } };
        return { unit: T0.unit, ms: T0.ms, slices: T0.slices, lines: P.lines.map((L) => ({ a: L.a, b: L.b, n: L.path.length, chain: L.path.every((c, i) => i === 0 || Math.max(Math.abs(c[0] - L.path[i - 1][0]), Math.abs(c[1] - L.path[i - 1][1])) === 1), paved: L.path.every((c) => paved(c[0], c[1])), feud: feud(L.a, L.b) })),
          wrecks: P.wrecks.map((w) => ({ w, line: P.lines[w.line].path.some((c) => Math.max(Math.abs(c[0] - w.x), Math.abs(c[1] - w.y)) <= 1) })),
          apart: P.wrecks.every((w, i) => P.wrecks.every((o, j) => i === j || Math.max(Math.abs(o.x - w.x), Math.abs(o.y - w.y)) >= 6)) }; });
      const badL = P.lines.filter((l) => !(l.chain && l.paved && !l.feud));
      ok('D1 THE LINES: ' + P.lines.length + ' (' + P.lines.map((l) => l.a + '-' + l.b + ' ' + l.n).join(', ') + '), found in ' + P.slices + ' idle slices (' + P.ms + ' ms in all, the longest piece ' + P.unit + ' ms); every line paved, a chain, between towns not feuding; ' + P.wrecks.length + ' wrecks, each by its line, ' + (P.apart ? 'none within six blocks of another' : 'TWO TOO CLOSE'),
        P.lines.length >= 4 && badL.length === 0 && P.unit * 4 < 12 && P.wrecks.length >= 1 && P.wrecks.every((w) => w.line) && P.apart, badL.length ? JSON.stringify(badL[0]) : '');
      /* D2 */
      const r3 = await at(fr, 180), r10 = await at(fr, 600), r16 = await at(fr, 1000), r22 = await at(fr, 1350);
      const offRoad = [r10, r16].reduce((n, r) => n + Object.values(r.on).filter((v) => !v).length, 0);
      ok('D2 BY DAY, NOT BY NIGHT: trucks 03:00 ' + r3.drew + ', 10:00 ' + r10.drew + ', 16:40 ' + r16.drew + ', 22:30 ' + r22.drew + '; off their paved line ' + offRoad + '; wrecks day ' + r10.wrecks + ', night ' + r22.wrecks,
        r3.drew === 0 && r22.drew === 0 && r10.drew + r16.drew >= 2 && offRoad === 0 && r10.wrecks >= 1 && r22.wrecks >= 1 && !r10.err);
      /* D3 */
      const S = await fr.evaluate(() => new Promise((res) => { DAY.min = 600; T.min = 600; let last = performance.now(), prev = {}, worst = 0, moved = 0, n = 0; const t0 = performance.now();
        const step = (t) => { if (t - last >= 500) { last = t; DAY.min += 10; T.min = DAY.min; } render(); const A = BohemiaTraffic.at;
          for (const k in A) if (prev[k]) { const dd = Math.max(Math.abs(A[k][0] - prev[k][0]), Math.abs(A[k][1] - prev[k][1])); if (dd > worst) worst = dd; moved += dd; n++; }
          prev = JSON.parse(JSON.stringify(A)); if (t - t0 < 5000) requestAnimationFrame(step); else res({ worst: +worst.toFixed(3), moved: +moved.toFixed(2), n }); };
        requestAnimationFrame(step); }));
      ok('D3 NEVER CHOPPY: the clock stepping ten minutes every half second, ' + S.n + ' truck-frames: moved ' + S.moved + ' blocks in all, the most between two frames ' + S.worst, S.n >= 20 && S.moved > 1 && S.worst < 1);
      /* D4 */
      const G = await fr.evaluate(() => { let cargoGone = false; try { cargoGone = typeof cargo === 'undefined'; } catch (e) { cargoGone = true; }
        const src = String(moversAdvance); return { cargoGone, truckPic: !!window.__RIG_TRUCK, early: /if\(!plane\)\{[^}]*return;/.test(src.replace(/\s/g, '')) }; });
      ok('D4 THE OLD ONE-COLUMN TRUCK IS GONE: its state ' + (G.cargoGone ? 'gone' : 'STILL THERE') + ', its picture ' + (G.truckPic ? 'STILL MADE' : 'not made') + ', a step with no plane draws once and returns', G.cargoGone && !G.truckPic && G.early);
      /* D5 */
      const J = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/map_ambient.json'), 'utf8')).kinds, amb = fs.readFileSync(path.join(ROOT, 'slices/bohemia_map_ambient.js'), 'utf8');
      const pl = await fr.evaluate(() => { BohemiaTraffic.on = false; DAY.min = 600; T.min = 600; render(); const n = BohemiaTraffic.drew; BohemiaTraffic.on = true; return n; });
      ok('D5 THE CAP: road_truck ' + (J.road_truck && J.road_truck.at_once) + ' and road_wreck ' + (J.road_wreck && J.road_wreck.at_once) + ' in the caps file and its default; PLANTED (the traffic off): ' + pl + ' trucks',
        !!J.road_truck && !!J.road_wreck && /road_truck:/.test(amb) && /road_wreck:/.test(amb) && pl === 0);
    } catch (e) { ok('the demo legs ran [' + String(e.message).slice(0, 160) + ']', false); }
    ok('D6a nothing threw on the demo', errs.length === 0, errs[0] || '');
    await d.close();
  }
  let a; const errs2 = [];
  try { a = await open({ keepCards: true, profile: 'phone_landscape', alpha: true }); } catch (e) { ok('the alpha boots [' + String(e.message).slice(0, 120) + ']', false); }
  if (a) {
    a.page.on('pageerror', (e) => errs2.push(String(e).slice(0, 160)));
    try { await boot(a); const r = await at(a.fr, 600), r2 = await at(a.fr, 1000);
      ok('D6 THE ALPHA ON ITS SIDE: trucks at 10:00 ' + r.drew + ', 16:40 ' + r2.drew + ', wrecks ' + r.wrecks + ', nothing threw', r.drew + r2.drew >= 1 && errs2.length === 0, errs2[0] || ''); }
    catch (e) { ok('the alpha legs ran [' + String(e.message).slice(0, 160) + ']', false); }
    await a.close();
  }
  console.log("\nTHE ROADS' OWN LIFE: " + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
