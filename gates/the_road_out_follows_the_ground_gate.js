/* THE ROAD OUT FOLLOWS THE GROUND (OUTSIDE ONE 12/15, ask row 1236; VAMILY rule 664).
   PAOLO 12/15, his screen records/paolo_screens/PAOLO_THE_ROAD_THROUGH_THE_MOUNTAIN_12_15_26.png: 'BRO LIKE LOOK AT THE STICK FIGUIRE OF
   THIS FUCKED UP ASS OUT OF CITY ROAD CLIPPING THROUGH THE MOUNTAIN ITS SO FUCKING UGLYY!!!!!!!!!! SO MUCH FUCKING SLOP'.
   On the demo, his late save (the fog on, the valley crossed), the phone held upright (or --profile <name>):
     O1 HIS MEN ARE WHOLE ON THE ROADS OUT: the party put down on every pass the roads out cut through the valley's rim mountain, and on
        the road-out blocks near the rim with the most mountain round them, at three zooms: never his outline, and out on the region
        nothing of him cut (every depth cut made while his own pieces are drawn is counted; at the rim a freeway deck or a house in front
        of his legs may still cut them, rule 196(b), so there only the outline is read)
     O2 THE LAND NEVER STANDS IN FRONT OF A MAN: in the painting's depth (VBC.dep, and every close tile on the glass), no pixel owned by
        a mountain says it stands toward the camera (a man on the ground he walks is never behind that ground)
     R1 THE ROAD CLIMBS ON ITS GRADE: along every piece of every road out (the drawn links, block to block), the land under the road
        rises or falls no more than the road's grade (VB_ROAD_OUT.grade, 6 percent at the painting's vertical: 0.13 a block) and a hair;
        the land cut to it (a pass, a cut, a fill); the floor: at least 1,000 pieces read and the land's own carve says it cut
     R2 THE ROAD IS DRAWN ON THE GROUND: the band is drawn on the land (R.roadsDrawn.ground), and THE PIXEL TEST: at pieces of road that
        climb (a block and a half or more over the valley) the glass at the land's height over the piece is the band's own asphalt,
        lit by its slope; some pieces stand behind a ridge and are not drawn
     R3 THE RIM'S PASSES ARE PASSES: in the valley's painting no block of the rim's mountain near a pass road stands over the pass's bank
        (VB_RIM_PASS: 0.42 a block from the pass), so the road through the rim runs through a gap, never under a wall
     R4 nothing threw
   PLANTED REDS, each through the same check, each must go red:
     P1 window.__TERRAIN_HIDES_THE_PARTY (the painting's mountain stands in front of a man again; the painting baked again): O2 and O1
     P2 window.__ROADS_FLAT_OVER_THE_LAND (the land not cut for the roads and the band flat at height 0; the land painted again): R1, R2
     P3 window.__RIM_PASS_WALLS (the rim not opened at its passes; the painting baked again): R3
   node gates/the_road_out_follows_the_ground_gate.js [--profile phone_portrait|phone_landscape|widescreen]   About 6 min */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = (process.argv.indexOf('--profile') > 0 && process.argv[process.argv.indexOf('--profile') + 1]) || 'phone_portrait';
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 400) + ']' : '')); };
const done = () => { console.log('=== THE ROAD OUT FOLLOWS THE GROUND: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* in the map's frame: the spots (each rim pass's middle block, then the road-out blocks near the rim with the most mountain round them) */
const SPOTS = (n) => {
  const R = BOH_REGION, L = VB.last, D = L.D, K = L.K, N = om.n, Hh = (x, y) => { const i = x + K, j = y + K; return (i < 0 || j < 0 || i >= D || j >= D) ? 0 : L.H[j * D + i]; };
  const out = [], seen = {};
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const t = om.at(x, y); if (!t || !t.passRoad || t.passWas !== 'mountain' || seen[t.passRoad]) continue;
    const run = []; for (let yy = 0; yy < N; yy++) for (let xx = 0; xx < N; xx++) { const u = om.at(xx, yy); if (u && u.passRoad === t.passRoad && u.passWas === 'mountain') run.push([xx, yy]); }
    if (run.length < 2) continue; seen[t.passRoad] = 1; const mid = run[run.length >> 1]; out.push({ x: mid[0], y: mid[1], pass: t.passRoad }); }
  const c = [];
  for (let y = -30; y < N + 30; y++) for (let x = -30; x < N + 30; x++) {
    if (R.inCity(x, y) || R.passAt(x, y) !== 1) continue;
    let m = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) m = Math.max(m, Hh(x + dx, y + dy));
    c.push({ x, y, m }); }
  c.sort((a, b) => b.m - a.m);
  const far = []; for (const s of c) { if (far.length >= n) break; if (far.some(o => Math.abs(o.x - s.x) + Math.abs(o.y - s.y) < 30)) continue; far.push(s); }
  return out.concat(far);
};
/* one spot, one zoom: every depth cut made while HIS party is drawn (his own body, the men beside him, the cart and its men) is
   counted, and every outline: the depth's own counters read round each of his pieces (mapDepthBlit wrapped, nothing else changed) */
const SHOT = ([s, f]) => {
  if (!window.__RO_WRAP) { window.__RO_WRAP = true; const orig = window.mapDepthBlit;
    window.mapDepthBlit = function () { const his = MAP_CREW_DRAWING || MAP_DEPTH.youDrawing === true;
      const m0 = MAP_DEPTH.masked | 0, g0 = MAP_DEPTH.ghosted | 0, r = orig.apply(this, arguments);
      if (his && window.__RO_COUNT) { window.__RO_COUNT.pieces++; window.__RO_COUNT.cut += (MAP_DEPTH.masked | 0) - m0; window.__RO_COUNT.ghost += (MAP_DEPTH.ghosted | 0) - g0; }
      return r; }; }
  city.x = s.x; city.y = s.y; panX = 0; panY = 0; try { TRAVEL = null; } catch (e) {}
  const b = zoomBounds(); setZoomAt(Math.exp(Math.log(b[0]) + f * (Math.log(b[1]) - Math.log(b[0]))), innerWidth / 2, innerHeight / 2); panX = 0; panY = 0;
  try { MAP_GROUND.key = ''; } catch (e) {}
  render();
  window.__RO_COUNT = { pieces: 0, cut: 0, ghost: 0 }; render(); const c = window.__RO_COUNT; window.__RO_COUNT = null;
  return { pieces: c.pieces, cut: c.cut, ghosted: c.ghost, tw: +TW.toFixed(1) };
};
/* the painting's depth: pixels owned by a mountain block that say they stand toward the camera */
const DEPTH_ON_MOUNTAIN = () => {
  let n = 0, all = 0;
  const N = om.n, isM = (bx, by) => { const t = om.at(Math.floor(bx), Math.floor(by)); return !!t && t.district === 'mountain'; };
  const read = (D, S, P, org) => { for (let v = 0; v < P; v += 2) for (let u = 0; u < P; u += 2) { const k = D[v * P + u]; if (!k) continue; all++;
    const bx = org[0] + (u + k + 0.5) / S, by = org[1] + (v + k + 0.5) / S; if (bx < 0 || by < 0 || bx >= N || by >= N) continue; if (isM(bx, by)) n++; } };
  if (VBC.dep) { const pad = VBC.PAD != null ? VBC.PAD : 2; read(VBC.dep, VBC.S, VBC.P, [-pad, -pad]); }
  let tiles = 0; if (VBT.onGlass) for (const T of VBT.onGlass) { if (!T || !T.dep) continue; tiles++; read(T.dep, T.S, T.P, T.org); }
  return { mountainFront: n, standing: all, tiles };
};
/* R1: the land's rise along every drawn piece of road (type 1), a block at a time */
const GRADE = () => {
  const R = BOH_REGION, L = VB.last, inp = R.roadsOutInput(), S = inp.segs, sl = [];
  for (let i = 0; i < S.length; i += 5) { if (S[i + 4] !== 1) continue; const ax = S[i], ay = S[i + 1], bx = S[i + 2], by = S[i + 3], len = Math.hypot(bx - ax, by - ay); if (len < 0.2) continue;
    sl.push(Math.abs(vbLandHt(L, bx, by) - vbLandHt(L, ax, ay)) / len); }
  sl.sort((a, b) => a - b);
  return { n: sl.length, p95: +(sl[Math.floor(sl.length * 0.95)] || 0).toFixed(3), max: +(sl[sl.length - 1] || 0).toFixed(3), over: sl.filter(v => v > VB_ROAD_OUT.grade[0] + 0.02).length, grade: VB_ROAD_OUT.grade[0], carve: L.roadsOut };
};
/* R2: the band on the glass at the land's height over pieces that climb, the party put down beside each */
const BAND = () => {
  const R = BOH_REGION, RG = R.roadGround, out = { tried: 0, band: 0, ground: null, hidden: 0, pieces: 0, miss: [] };
  render(); out.ground = !!(R.roadsDrawn && R.roadsDrawn.ground);
  if (!RG || !RG.segs || !RG.segs.length) return out;
  out.hidden = RG.hidden; out.pieces = RG.pieces;
  const high = RG.segs.filter(p => (p[2] + p[5]) / 2 > 1.5 && Math.hypot(p[3] - p[0], p[4] - p[1]) > 0.2);
  const pick = []; for (let i = 0; i < high.length && pick.length < 14; i += Math.max(1, Math.floor(high.length / 14))) pick.push(high[i]);
  const C = STREETS_JOIN.day, hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)], asph = hex(C.asph);
  const cv = document.getElementById('cv'), x = cv.getContext('2d'), k = CV_DPR || 1, cx0 = city.x, cy0 = city.y;
  for (const p of pick) {
    /* OUTSIDE TWO 12/16 (__THE_ROAD_IS_A_ROAD__, ask row 1295): a curved road's piece carries a spot on its asphalt beside the middle line
       (p[7], p[8]; a freeway's median and a route's centre dashes run down the middle); the old band's pieces have none */
    const mx = p.length > 8 ? p[7] : (p[0] + p[3]) / 2, my = p.length > 8 ? p[8] : (p[1] + p[4]) / 2, h = (p[2] + p[5]) / 2, sh = p[6];
    /* the party put down three blocks off the piece (so the piece is on the glass, three blocks' width beside him, never under him) */
    city.x = Math.round(mx) + 3; city.y = Math.round(my) - 3; panX = 0; panY = 0; try { TRAVEL = null; } catch (e) {}
    try { MAP_GROUND.key = ''; } catch (e) {} render();
    const ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY), q = iso(mx, my, ox, oy);
    const X = Math.round(q.sx * k), Y = Math.round((q.sy + TH / 2 - h * TH) * k), d = x.getImageData(X - 1, Y - 1, 3, 3).data;
    let best = 1e9; for (let i = 0; i < d.length; i += 4) { const e = Math.abs(d[i] - asph[0] * sh) + Math.abs(d[i + 1] - asph[1] * sh) + Math.abs(d[i + 2] - asph[2] * sh); if (e < best) best = e; }
    out.tried++; if (best <= 60) out.band++; else if (out.miss.length < 4) out.miss.push([+mx.toFixed(1), +my.toFixed(1), +h.toFixed(1), best]);
  }
  panX = 0; panY = 0; city.x = cx0; city.y = cy0; render();
  return out;
};
/* R3: the rim's mountain near a pass, against the pass's bank */
const RIM = () => {
  const N = om.n, cap = (function(){ const was = window.__RIM_PASS_WALLS; window.__RIM_PASS_WALLS = false; try { return vbRimCapValley(); } finally { window.__RIM_PASS_WALLS = was; } })(), out = { passes: VB_RIM_PASS.passes, near: 0, over: 0, worst: 0 };
  if (!cap || !VBC.blk) return out;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = y * N + x; if (cap[k] > 1.5) continue; const t = om.at(x, y); if (!t || t.district !== 'mountain') continue;
    /* the painter reads a block's middle between it and its next blocks (its own bilinear, x + 1 and y + 1) and lays a texel or two of
       rock noise on it: the bank there is the highest of the four, and a tenth of a block of noise */
    const c4 = Math.max(cap[k], x + 1 < N ? cap[k + 1] : 0, y + 1 < N ? cap[k + N] : 0, x + 1 < N && y + 1 < N ? cap[k + N + 1] : 0);
    out.near++; const h = VBC.blk[k] / (VBC.S || 24); if (h > c4 + 0.12) { out.over++; out.worst = Math.max(out.worst, +(h - c4).toFixed(2)); } }
  return out;
};
const RELAND = async (fr, page) => {
  await fr.evaluate(() => { window.__RL_WAS = VB.last; VB.busy = true; VB.worker.postMessage(vbInput()); });
  await fr.waitForFunction(() => VB.last && VB.last !== window.__RL_WAS && VB.last.roadsOut, null, { timeout: 120000 }).catch(() => {});
  await fr.evaluate(() => { try { MAP_GROUND.key = ''; } catch (e) {} render(); });
  await page.waitForTimeout(1500);
};
const REPAINT = async (fr, page) => {
  await fr.evaluate(() => { window.__RP_WAS = VBC.ms + ':' + VBC.key; VBC.key = null; VBC.checked = 0; try { VBT.tiles.clear(); } catch (e) {} try { MAP_GROUND.key = ''; } catch (e) {} render(); });
  /* the painting is asked on a draw: draw until it lands */
  await fr.waitForFunction(() => { if (VBC.key && (VBC.ms + ':' + VBC.key) !== window.__RP_WAS && !VBC.busy) return true; VBC.checked = 0; try { MAP_GROUND.key = ''; } catch (e) {} render(); return false; }, null, { timeout: 90000, polling: 1000 }).catch(() => {});
  await fr.evaluate(() => { try { MAP_GROUND.key = ''; } catch (e) {} render(); });
  await page.waitForTimeout(2500);
};

(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: true, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      const own = {}; (LOOP.start.company || []).forEach(m => { if (m && m.look) own[m.look] = 1; });
      const pool = ((window.BOHEMIA_PEOPLE_MIX && BOHEMIA_PEOPLE_MIX.people) || []).filter(p => p && p.fight && !p.company && p.sex !== 'f' && !own[p.look]);
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map((h, i) => ({ name: h[0], background: h[1], level: h[2], look: pool.length ? pool[(i * 5 + 3) % pool.length].look : undefined }))));
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save'); try { MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0; } catch (e) {}
    }, [HIRES]);
    try { await fr.waitForFunction(() => window.LOOP && LOOP.startPaid, null, { timeout: 30000 }); } catch (e) {}
    await page.waitForTimeout(1500);
    await fr.evaluate(() => { try { FOG.all = true; FOG.ready = true; } catch (e) {} });
    for (let tr = 0; tr < 6; tr++) { let still = false;
      for (const f of page.frames()) { try { const L = f.locator('button.lv'); if (await L.count() && await L.first().isVisible()) { still = true; await L.first().click({ timeout: 4000, force: true }); break; } } catch (e) {} }
      if (!still) break; await page.waitForTimeout(2500); }
    await fr.waitForFunction(() => window.BOH_REGION && BOH_REGION.ready && BOH_REGION.real && window.VB && VB.last && VB.last.H && VB.last.realRoads && VBC.dep, null, { timeout: 120000 });
    await page.waitForTimeout(3000);
    const spots = await fr.evaluate(SPOTS, 3);
    console.log('  spots ' + JSON.stringify(spots.map(s => [s.x, s.y, s.pass || 'road out'])));
    ok('the spots: a pass through the rim and roads out by the mountains', spots.filter(s => s.pass).length >= 1 && spots.length >= 3, spots.length);
    const ZS = [0.55, 0.75, 0.92];
    const shoot = async () => { const res = []; for (const s of spots) for (const z of ZS) { res.push(Object.assign({ at: [s.x, s.y], z }, await fr.evaluate(SHOT, [s, z]))); await page.waitForTimeout(150); } return res; };
    /* O1, O2 */
    let shots = await shoot();
    /* never his outline anywhere; out on the region (nothing built there) nothing of him cut either; at the rim a freeway deck or a
       house in front of his legs may still cut them (rule 196(b), walking behind the freeway), so there only the outline is read */
    const out = (r) => r.at[0] < 0 || r.at[1] < 0 || r.at[0] >= 96 || r.at[1] >= 96;
    const bad = shots.filter(r => r.ghosted > 0 || !r.pieces || (out(r) && r.cut > 0));
    const fixedHits = shots.reduce((a, r) => a + r.cut + r.ghosted, 0);
    ok('O1 his men whole on the roads out (never his outline; nothing of him cut out on the region), ' + shots.length + ' pictures', !bad.length, JSON.stringify(bad.slice(0, 4)));
    let dm = await fr.evaluate(DEPTH_ON_MOUNTAIN);
    ok('O2 no pixel of a mountain stands in front of a man (the painting and ' + dm.tiles + ' close tiles)', dm.mountainFront === 0 && dm.standing > 1000, JSON.stringify(dm));
    /* P1: the old way, the painting baked again with the mountain in front */
    await fr.evaluate(() => { window.__TERRAIN_HIDES_THE_PARTY = true; });
    await REPAINT(fr, page);
    dm = await fr.evaluate(DEPTH_ON_MOUNTAIN);
    shots = await shoot();
    const plantHits = shots.reduce((a, r) => a + r.cut + r.ghosted, 0);
    ok('P1 planted __TERRAIN_HIDES_THE_PARTY: O2 goes red', dm.mountainFront > 500, JSON.stringify(dm));
    ok('P1 planted __TERRAIN_HIDES_THE_PARTY: O1 goes red (more of him cut or outlined than the build)', plantHits > fixedHits, plantHits + ' against ' + fixedHits);
    await fr.evaluate(() => { window.__TERRAIN_HIDES_THE_PARTY = false; });
    await REPAINT(fr, page);
    /* R1, R2, R3 */
    let gr = await fr.evaluate(GRADE);
    ok('R1 every road out climbs on its grade (' + gr.n + ' pieces, the land under them never steeper than ' + gr.grade + ' a block)', gr.n >= 1000 && gr.over === 0 && gr.carve && gr.carve.cutMax > 1 && !gr.carve.flat, JSON.stringify(gr));
    await fr.evaluate(() => { const b = zoomBounds(); setZoomAt(Math.exp(Math.log(b[0]) + 0.7 * (Math.log(b[1]) - Math.log(b[0]))), innerWidth / 2, innerHeight / 2); });
    let bd = await fr.evaluate(BAND);
    ok('R2 the band drawn on the ground: at climbing pieces the glass over the land is the band (' + bd.band + ' of ' + bd.tried + '), ' + bd.hidden + ' pieces behind a ridge', bd.ground && bd.tried >= 6 && bd.band >= Math.ceil(bd.tried * 0.6) && bd.hidden > 0, JSON.stringify(bd));
    let rim = await fr.evaluate(RIM);
    ok('R3 the rim opens at its passes (' + rim.near + ' rim blocks near ' + rim.passes + ' pass blocks)', rim.passes > 0 && rim.near > 20 && rim.over === 0, JSON.stringify(rim));
    /* P3: the rim's walls back */
    await fr.evaluate(() => { window.__RIM_PASS_WALLS = true; });
    await REPAINT(fr, page);
    rim = await fr.evaluate(RIM);
    ok('P3 planted __RIM_PASS_WALLS: R3 goes red', rim.over > 10, JSON.stringify(rim));
    await fr.evaluate(() => { window.__RIM_PASS_WALLS = false; });
    await REPAINT(fr, page);
    /* P2: the land not cut, the band flat */
    await fr.evaluate(() => { window.__ROADS_FLAT_OVER_THE_LAND = true; });
    await RELAND(fr, page);
    gr = await fr.evaluate(GRADE);
    ok('P2 planted __ROADS_FLAT_OVER_THE_LAND: R1 goes red', gr.over > 100, JSON.stringify(gr));
    bd = await fr.evaluate(BAND);
    ok('P2 planted __ROADS_FLAT_OVER_THE_LAND: R2 goes red', !bd.ground, JSON.stringify(bd));
    await fr.evaluate(() => { window.__ROADS_FLAT_OVER_THE_LAND = false; });
    await RELAND(fr, page);
    ok('R4 nothing threw', !errs.length, JSON.stringify(errs.slice(0, 3)));
  } catch (e) { ok('the gate ran', false, String(e).slice(0, 300)); }
  await d.close();
  done();
})();
