/* THE ROAD OUT FOLLOWS THE GROUND (OUTSIDE ONE 12/15, ask row 1236; VAMILY rule 664).
   PAOLO 12/15, his screen records/paolo_screens/PAOLO_THE_ROAD_THROUGH_THE_MOUNTAIN_12_15_26.png: 'BRO LIKE LOOK AT THE STICK FIGUIRE OF
   THIS FUCKED UP ASS OUT OF CITY ROAD CLIPPING THROUGH THE MOUNTAIN ITS SO FUCKING UGLYY!!!!!!!!!! SO MUCH FUCKING SLOP'.
   On the demo, his late save (the fog on, the valley crossed), the phone held upright (or --profile <name>):
     O1 HIS MEN ARE WHOLE ON THE ROADS OUT: the party put down on every pass the roads out cut through the valley's rim mountain, and on
        the road-out blocks near the rim with the most mountain round them, at three zooms: no man of his drawn as his outline (the
        frame's MAP_DEPTH.ghosted), and his box on the glass the same with the city's depth on as off (nothing of him cut)
     O2 THE LAND NEVER STANDS IN FRONT OF A MAN: in the painting's depth (VBC.dep, and every close tile on the glass), no pixel owned by
        a mountain says it stands toward the camera (a man on the ground he walks is never behind that ground)
     R4 nothing threw
   PLANTED REDS, each through the same check, each must go red:
     P1 window.__TERRAIN_HIDES_THE_PARTY (the painting's mountain stands in front of a man again, as before; the painting baked again
        with it): O2 and O1
   node gates/the_road_out_follows_the_ground_gate.js [--profile phone_portrait|phone_landscape|widescreen]   About 4 min */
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
    await fr.waitForFunction(() => window.BOH_REGION && BOH_REGION.ready && BOH_REGION.real && window.VB && VB.last && VB.last.H && VBC.dep, null, { timeout: 120000 });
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
    ok('R4 nothing threw', !errs.length, JSON.stringify(errs.slice(0, 3)));
  } catch (e) { ok('the gate ran', false, String(e).slice(0, 300)); }
  await d.close();
  done();
})();
