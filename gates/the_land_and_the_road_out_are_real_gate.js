/* THE LAND AND THE ROAD OUT ARE REAL (OUTSIDE TWO 12/16, ask row 1295; VAMILY rule 664; the coordinator's read of OUTSIDE ONE's own
   after-pictures of BUILD 12/16f, records/outside_one/03, 07, 10). Paolo 12/15 on the first version: 'LOOK AT THE STICK FIGUIRE OF THIS
   FUCKED UP ASS OUT OF CITY ROAD CLIPPING THROUGH THE MOUNTAIN ITS SO FUCKING UGLYY... SO MUCH FUCKING SLOP'.
   On the demo, his late save (day 52, twelve men, the cart), out of the town by the phone's LEAVE key, the dark lifted, the party put down
   on the I-15 north, the US-95 north-west and NV-160 toward Mountain Springs, past the valley's rim, at three zooms (or --profile <name>):
     L1 NO FLAT BLOCK BIGGER THAN THE LAND'S GRAIN, AT THE FIRST LOOK: 350 ms after the camera stops at a new zoom (what he sees before
        the sharp land is painted), on the map's own canvas, the land past the valley (the roads off, the lake left out): no more than two
        percent of the land's pixels sit in a patch of one flat colour four points square (the mosaic of BUILD 12/16f read 11 to 54)
     L2 AND SETTLED: the same once the sharp land has landed (the grain of the close zooms read 11 percent: diamonds a third of a block)
     R1 THE ROAD BENDS, IT NEVER STEPS: the road out is drawn as runs of a smoothed line (R.roadsDrawn.curved), and along every run the
        heading turns no more than 40 degrees in any block of road (a staircase turns 90 every half block)
     R2 THE ROAD HAS ITS WIDTH AND ITS SHOULDER: at each spot, across the road at his feet on the glass, the asphalt is at least the
        width it is drawn at (a divided interstate 38 m, a state route 23 m, never under 3.2 or 2.4 points) and lighter gravel lies at
        its edge before the land
     R3 HIS MEN WALK ON THE ROAD: on a road block out there his drawn feet (the camera's own glide) are on the road's line
     R4 THE LAND UNDER THE ROAD HOLDS ITS GRADE: along every piece of the smoothed line the land rises no faster than the grade and a hair
        (p95), the carve of OUTSIDE ONE following the line
     S1 SMOKE IS SMOKE: at a camp that smokes, at two zooms, with the markers' sheet held back as if still on its way, the smoke stands
        up soft and never as a column of grey squares
     E1 nothing threw
   PLANTED REDS, each through the same check, each must go red:
     P1 window.__LAND_MOSAIC (the bake laid as blocks, no quick pass, no last land kept, the old grain): L1 or L2
     P2 window.__ROAD_STAIRS (the old block-to-block band): R1
     P3 window.__SMOKE_SQUARES (the old squares): S1
   node gates/the_land_and_the_road_out_are_real_gate.js [--profile phone_portrait|phone_landscape|widescreen] [--shots <dir>]   About 6 min */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const FLAT_MAX = 0.02, PROFILE = arg('--profile', 'phone_portrait'), SHOTS = arg('--shots', null), ZOOMS = (arg('--zooms', '0.35,0.6,0.85')).split(',').map(Number);
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 500) + ']' : '')); };
const done = () => { console.log('=== THE LAND AND THE ROAD OUT ARE REAL: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const LAND = JSON.parse(fs.readFileSync(path.join(ROOT, 'engine/BOHEMIA_REGION_LAND.json'), 'utf8'));
/* the spots, in the real land's own blocks (mirrored in the page when the valley is): fourteen blocks out on each road */
const REAL = [
  { road: 'I-15 N', at: LAND.freewayPaths['I-15 N'].path[14] },
  { road: 'US-95 NW', at: LAND.freewayPaths['US-95 NW'].path[14] },
  { road: 'NV-160', at: [-40, 66] } ];

/* in the map's frame: the share of the land's pixels past the valley in a flat patch w points square */
const FLAT = (wPts) => {
  const cv = document.getElementById('cv'), x = cv.getContext('2d'), W = cv.width, H = cv.height, k = CV_DPR || 1, w = Math.max(2, Math.round(wPts * k));
  const d = x.getImageData(0, 0, W, H).data, N = om.n, R = BOH_REGION;
  const ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY);
  const land = new Uint8Array(W * H);
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const a = (X / k - ox) / (TW / 2), b = (Y / k - oy - TH / 2) / (TH / 2), gu = (a + b) / 2, gv = (b - a) / 2;
    if (gu > -2.5 && gv > -2.5 && gu < N + 1.5 && gv < N + 1.5) continue;
    const bx = Math.round(gu), by = Math.round(gv); if (R.passAt(bx, by) === 3) continue;   /* the lake: water is flat */
    land[Y * W + X] = 1; }
  const c = new Uint32Array(W * H); for (let i = 0; i < W * H; i++) c[i] = (d[4 * i] << 16) | (d[4 * i + 1] << 8) | d[4 * i + 2];
  const run = new Uint16Array(W * H);
  for (let Y = 0; Y < H; Y++) { let r = 0; for (let X = W - 1; X >= 0; X--) { const i = Y * W + X; r = (X < W - 1 && c[i] === c[i + 1]) ? Math.min(65535, r + 1) : 1; run[i] = r; } }
  const V = new Uint16Array(W * H); let flat = 0, n = 0;
  for (let X = 0; X < W; X++) for (let Y = H - 1; Y >= 0; Y--) { const i = Y * W + X; const A = run[i] >= w;
    V[i] = A ? ((Y < H - 1 && run[i + W] >= w && c[i + W] === c[i]) ? V[i + W] + 1 : 1) : 0;
    if (land[i] && X <= W - w && Y <= H - w) { n++; if (V[i] >= w) flat++; } }
  return { share: n ? +(flat / n).toFixed(4) : 0, land: n, w, tw: +TW.toFixed(1) };
};
/* the camera on a spot at a zoom (the party put down on it) */
const PUT = ([s, f]) => {
  city.x = s.x; city.y = s.y; panX = 0; panY = 0; try { TRAVEL = null; } catch (e) {}
  const b = zoomBounds(); setZoomAt(Math.exp(Math.log(b[0]) + f * (Math.log(b[1]) - Math.log(b[0]))), innerWidth / 2, innerHeight / 2); panX = 0; panY = 0;
  try { MAP_GROUND.key = ''; } catch (e) {} render();
  return { tw: +TW.toFixed(1), lands: VBV.lands | 0 };
};
/* R1: the heading along every drawn run, the most it turns in any block of road */
const TURN = () => {
  const R = BOH_REGION; render();
  const out = { curved: !!(R.roadsDrawn && R.roadsDrawn.curved), runs: 0, worst: 0, at: null };
  if (!out.curved || !R.roadRuns) return out;
  R.roadRuns.forEach((c, ci) => { const P = c.p, n = P.length >> 1; if (n < 9) return; out.runs++;
    const hd = []; for (let i = 0; i + 1 < n; i++) hd.push(Math.atan2(P[2 * i + 3] - P[2 * i + 1], P[2 * i + 2] - P[2 * i]));
    for (let i = 0; i + 4 < hd.length; i++) { let t = Math.abs(hd[i + 4] - hd[i]); if (t > Math.PI) t = 2 * Math.PI - t; const deg = t * 180 / Math.PI; if (deg > out.worst) { out.worst = +deg.toFixed(1); out.at = [ci, +P[2 * i].toFixed(1), +P[2 * i + 1].toFixed(1)]; } } });
  return out;
};
/* R2 and R3 at the spot: his drawn feet on the line, and the asphalt and its shoulder across the road at his feet */
const ACROSS = () => {
  const R = BOH_REGION, L = VB.last, now = performance.now(); render();
  const ya = (typeof MAP_DREW !== 'undefined' && MAP_DREW.youAt) || null, p = ya ? { x: ya[0], y: ya[1] } : cityGlidePos(now), sn = R.roadSnap(city.x, city.y), out = { snapped: !!(ya && sn), off: null, dark: 0, want: 0, shoulder: false, cls: null };
  if (sn) out.off = +Math.hypot(p.x - sn[0], p.y - sn[1]).toFixed(3);
  /* the nearest run and its direction at his feet */
  let best = null, bd = 9; (R.roadRuns || []).forEach(c => { const P = c.p, n = P.length >> 1; for (let i = 0; i + 1 < n; i++) { const d = Math.hypot(P[2 * i] - p.x, P[2 * i + 1] - p.y); if (d < bd) { bd = d; best = { c, i }; } } });
  if (!best) return out;
  const c = best.c, P = c.p, n0 = P.length >> 1, i = Math.min(n0 - 2, best.i + 10 < n0 - 1 ? best.i + 10 : Math.max(0, best.i - 10)), tx = P[2 * i + 2] - P[2 * i], ty = P[2 * i + 3] - P[2 * i + 1], tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl, cls = c.track ? 3 : c.cls;
  out.cls = cls;
  const ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY), h = vbLandHt(L, P[2 * i] + 0.5, P[2 * i + 1] + 0.5);
  const scr = (gx, gy) => { const q = iso(gx, gy, ox, oy); return [q.sx, q.sy + TH / 2 - h * TH]; };
  const c0 = scr(P[2 * i], P[2 * i + 1]), e = scr(P[2 * i] + nx, P[2 * i + 1] + ny), ex = e[0] - c0[0], ey = e[1] - c0[1];
  const s0 = scr(P[2 * i] + tx / tl, P[2 * i + 1] + ty / tl), sx = s0[0] - c0[0], sy = s0[1] - c0[1], sl = Math.hypot(sx, sy) || 1, across = Math.abs((sx * ey - sy * ex) / sl) || 1;
  const hw = [0, 0.2, 0.12, 0.055][cls], minH = [0, 1.6, 1.2, 0.8][cls], half = Math.max(hw * across, minH);
  out.want = +(2 * half).toFixed(1);
  /* the profile: straight across the road on the glass (the screen's own normal to the road), two and a half blocks along the road
     from his feet (his men stand on it), from the road's own line */
  const nxs = -sy / sl, nys = sx / sl, cv = document.getElementById('cv'), k = CV_DPR || 1, x2 = cv.getContext('2d');
  const span = Math.ceil(half * 3 + 6), prof = [];
  for (let t = -span; t <= span; t += 0.5) { const X = Math.round((c0[0] + nxs * t) * k), Y = Math.round((c0[1] + nys * t) * k), q = x2.getImageData(X, Y, 1, 1).data; prof.push({ t, l: 0.3 * q[0] + 0.59 * q[1] + 0.11 * q[2] }); }
  const landL = prof.slice(0, 6).concat(prof.slice(-6)).reduce((a, q) => a + q.l, 0) / 12;
  /* the asphalt's span edge to edge (a freeway's median and its lane lines run inside it, lighter) */
  const dk = prof.filter(q => Math.abs(q.t) <= half + 2 && q.l < landL * 0.72);
  out.dark = dk.length ? +(dk[dk.length - 1].t - dk[0].t + 0.5).toFixed(1) : 0; out.land = Math.round(landL); out.at = [Math.round(c0[0]), Math.round(c0[1])]; out.prof = prof.filter((q, j) => j % 2 === 0).map(q => Math.round(q.l)).join(',');
  /* the shoulder: past the asphalt's edge (either side), a band lighter than the asphalt before the land */
  const edgeL = prof.filter(q => Math.abs(q.t) > half - 0.5 && Math.abs(q.t) < half + Math.max(2.5, 0.05 * across)).map(q => q.l);
  const asphL = prof.filter(q => Math.abs(q.t) < half * 0.5).map(q => q.l).sort((a, b) => a - b)[0] || 0;
  out.shoulder = cls === 3 || edgeL.some(l => l > asphL + 18);
  return out;
};
/* R4: the land's rise along the smoothed line */
const GRADE = () => {
  const R = BOH_REGION, L = VB.last, inp = R.roadsOutInput(), S = inp.segs, sl = [];
  for (let i = 0; i < S.length; i += 5) { if (S[i + 4] !== 1) continue; const ax = S[i], ay = S[i + 1], bx = S[i + 2], by = S[i + 3], len = Math.hypot(bx - ax, by - ay); if (len < 0.2) continue;
    sl.push(Math.abs(vbLandHt(L, bx, by) - vbLandHt(L, ax, ay)) / len); }
  sl.sort((a, b) => a - b);
  return { curved: !!inp.curved, n: sl.length, p95: +(sl[Math.floor(sl.length * 0.95)] || 0).toFixed(3), grade: VB_ROAD_OUT.grade[0] };
};
/* S1: the camps' smoke with the markers' sheet held back */
const SMOKE = ([z]) => {
  const W = window.BohemiaWorldStateMap, S = W && W.state(), out = { camp: null, smoke: 0, squares: 0 };
  if (!S || !S.marks) return out;
  const m = S.marks.filter(q => q.look === 'smoke').sort((a, b) => Math.hypot(a.x - om.n / 2, a.y - om.n / 2) - Math.hypot(b.x - om.n / 2, b.y - om.n / 2))[0];
  if (!m) return out;
  out.camp = [m.x, m.y, m.name];
  const MS = window.BohemiaMarkersState, was = MS ? MS.state : null;
  city.x = m.x + 3; city.y = m.y + 3; panX = 0; panY = 0; try { TRAVEL = null; } catch (e) {}   /* the camp up the glass from his men, clear of them */
  const b = zoomBounds(); setZoomAt(Math.exp(Math.log(b[0]) + z * (Math.log(b[1]) - Math.log(b[0]))), innerWidth / 2, innerHeight / 2); panX = 0; panY = 0;
  try { if (MS) MS.state = 1; try { MAP_GROUND.key = ''; } catch (e) {} render(); const d = W.last.drew || {}; out.smoke = d.smoke | 0; out.squares = d.squares | 0; }
  finally { if (MS) MS.state = was; }
  return out;
};

(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: true, engage: false, arm });   /* a game of his own (the world's camps are rolled for one), the dark lifted below */
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const shot = async (name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, PROFILE + '_' + name + '.png') }); };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
      try { MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0; } catch (e) {}
    }, [HIRES]);
    try { await fr.waitForFunction(() => window.LOOP && LOOP.startPaid, null, { timeout: 30000 }); } catch (e) {}
    await page.waitForTimeout(1500);
    await fr.evaluate(() => { try { FOG.all = true; FOG.ready = true; } catch (e) {} });
    for (let tr = 0; tr < 6; tr++) { let still = false;
      for (const f of page.frames()) { try { const Lc = f.locator('button.lv'); if (await Lc.count() && await Lc.first().isVisible()) { still = true; await Lc.first().click({ timeout: 4000, force: true }); break; } } catch (e) {} }
      if (!still) break; await page.waitForTimeout(2500); }
    await fr.waitForFunction(() => window.BOH_REGION && BOH_REGION.ready && BOH_REGION.real && BOH_REGION.roadRuns && window.VB && VB.last && VB.last.H && VB.last.roadsOut, null, { timeout: 150000 });
    await page.waitForTimeout(3000);
    /* the spots in this valley's own blocks: the nearest road block to each real spot */
    const spots = await fr.evaluate((REAL) => {
      const R = BOH_REGION, m = R.compass && R.compass.e === 'x0';
      return REAL.map(s => { const x0 = m ? om.n - 1 - s.at[0] : s.at[0], y0 = s.at[1]; let best = null, bd = 1e9;
        for (let dy = -8; dy <= 8; dy++) for (let dx = -8; dx <= 8; dx++) { const x = x0 + dx, y = y0 + dy; if (R.inCity(x, y) || R.passAt(x, y) !== 1) continue; const dd = Math.hypot(dx, dy); if (dd < bd) { bd = dd; best = { road: s.road, x, y }; } }
        return best || { road: s.road, miss: true }; });
    }, REAL);
    console.log('  spots ' + JSON.stringify(spots));
    const land = { first: [], settled: [] };
    const settle = async () => { await fr.waitForFunction(() => { render(); return VBV.key === vbViewKey() && !VBV.quick && !VBV.busy; }, null, { timeout: 25000, polling: 400 }).catch(() => {}); await page.waitForTimeout(300); };
    const measure = async (s, z, tag) => {
      await fr.evaluate(() => { window.__STREETS_OFF = true; });
      await fr.evaluate(PUT, [s, z]); await page.waitForTimeout(350);
      const a = await fr.evaluate(FLAT, 4); await shot(tag + '_first');
      await settle(); const b = await fr.evaluate(FLAT, 4);
      await fr.evaluate(() => { window.__STREETS_OFF = false; try { MAP_GROUND.key = ''; } catch (e) {} render(); }); await page.waitForTimeout(250); await shot(tag + '_settled');
      return [a, b];
    };
    for (const s of spots) { if (s.miss) continue;
      for (const z of ZOOMS) { const [a, b] = await measure(s, z, s.road.replace(/[^A-Z0-9]/gi, '') + '_z' + z);
        land.first.push({ road: s.road, z, share: a.share, land: a.land, tw: a.tw }); land.settled.push({ road: s.road, z, share: b.share, land: b.land }); } }
    const worst = L => L.reduce((m, q) => q.share > m.share ? q : m, { share: 0 });
    ok('L1 NO FLAT BLOCK BIGGER THAN THE LAND\'S GRAIN, AT THE FIRST LOOK (' + land.first.length + ' pictures)', land.first.length >= 6 && land.first.every(q => q.share <= FLAT_MAX && q.land > 2000), JSON.stringify(worst(land.first)) + ' of ' + JSON.stringify(land.first.map(q => q.share)));
    ok('L2 AND SETTLED', land.settled.length >= 6 && land.settled.every(q => q.share <= FLAT_MAX && q.land > 2000), JSON.stringify(worst(land.settled)) + ' of ' + JSON.stringify(land.settled.map(q => q.share)));
    const tr = await fr.evaluate(TURN);
    ok('R1 THE ROAD BENDS, IT NEVER STEPS', tr.curved && tr.runs >= 10 && tr.worst <= 40, JSON.stringify(tr));
    const ac = [];
    for (const s of spots) { if (s.miss) continue; await fr.evaluate(PUT, [s, 0.6]); await page.waitForTimeout(300); ac.push(Object.assign({ road: s.road }, await fr.evaluate(ACROSS))); }
    ok('R2 THE ROAD HAS ITS WIDTH AND ITS SHOULDER', ac.length >= 3 && ac.every(q => q.dark >= Math.max(2.5, 0.7 * q.want) && q.shoulder), JSON.stringify(ac.map(q => [q.road, q.cls, q.dark, q.want, q.shoulder, q.at, q.land, q.prof])));
    ok('R3 HIS MEN WALK ON THE ROAD', ac.length >= 3 && ac.every(q => q.snapped && q.off !== null && q.off <= 0.02), JSON.stringify(ac.map(q => [q.road, q.snapped, q.off])));
    const gr = await fr.evaluate(GRADE);
    ok('R4 THE LAND UNDER THE ROAD HOLDS ITS GRADE', gr.curved && gr.n >= 1000 && gr.p95 <= gr.grade + 0.02, JSON.stringify(gr));
    const sm = []; for (const z of [0.6, 0.85]) { sm.push(await fr.evaluate(SMOKE, [z])); await shot('smoke_z' + z); }
    ok('S1 SMOKE IS SMOKE', sm.length === 2 && sm.every(q => q.camp && q.smoke >= 1 && q.squares === 0), JSON.stringify(sm));
    /* the planted reds */
    {
      await fr.evaluate(() => { window.__LAND_MOSAIC = true; });
      const s = spots.filter(q => !q.miss)[0], [a, b] = await measure(s, 0.75, 'P1_mosaic');   /* a zoom not looked at yet: nothing of the last land to lay */
      await fr.evaluate(() => { window.__LAND_MOSAIC = false; });
      ok('P1 PLANTED __LAND_MOSAIC: L1 or L2 goes red', a.share > FLAT_MAX || b.share > FLAT_MAX, JSON.stringify([a, b]));
      await settle();
    }
    {
      await fr.evaluate(() => { window.__ROAD_STAIRS = true; });
      const t2 = await fr.evaluate(TURN);
      await fr.evaluate(() => { window.__ROAD_STAIRS = false; try { MAP_GROUND.key = ''; } catch (e) {} render(); });
      ok('P2 PLANTED __ROAD_STAIRS: R1 goes red', !(t2.curved && t2.runs >= 10 && t2.worst <= 40), JSON.stringify(t2));
    }
    {
      await fr.evaluate(() => { window.__SMOKE_SQUARES = true; });
      const q = await fr.evaluate(SMOKE, [0.85]);
      await fr.evaluate(() => { window.__SMOKE_SQUARES = false; });
      ok('P3 PLANTED __SMOKE_SQUARES: S1 goes red', !(q.camp && q.smoke >= 1 && q.squares === 0), JSON.stringify(q));
    }
  } catch (e) { ok('the gate ran', false, String(e).slice(0, 400)); }
  ok('E1 NOTHING THREW', errs.length === 0, JSON.stringify(errs.slice(0, 4)));
  await d.close();
  done();
})();
