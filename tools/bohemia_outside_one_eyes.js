/* OUTSIDE ONE (ask row 1236; Paolo 12/15: 'BRO LIKE LOOK AT THE STICK FIGUIRE OF THIS FUCKED UP ASS OUT OF CITY ROAD CLIPPING THROUGH
   THE MOUNTAIN ITS SO FUCKING UGLYY'). Look at the map OUTSIDE the city, the way he plays it: his late save (day 52, twelve men, the cart),
   the fog on with the valley crossed, and the party put down on the roads out where they meet the ranges.
     node tools/bohemia_outside_one_eyes.js <profile> <outdir> [spots=6] [zooms=0.35,0.6,0.85,1]
   For each spot (the road-out blocks with the most mountain round them, one per road, plus a walk off the valley's rim) and each zoom:
   the whole glass (<profile>_<spot>_<zoom>.png) and the party's own numbers: was he drawn as his outline (MAP_DEPTH.ghosted), how
   much of him was cut, his lift off the ground. Prints one JSON line a picture; the last line is the verdict:
   OUTLINES n (pictures where his party drew as the outline) and the roads' worst climb. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const [PROFILE = 'phone_portrait', OUT = '/tmp/outside_one', SPOTS = '6', ZS = '0.35,0.6,0.85,1'] = process.argv.slice(2);
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: true, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  let outlines = 0;
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      const own = {}; (LOOP.start.company || []).forEach(m => { if (m && m.look) own[m.look] = 1; });
      const pool = ((window.BOHEMIA_PEOPLE_MIX && BOHEMIA_PEOPLE_MIX.people) || []).filter(p => p && p.fight && !p.company && p.sex !== 'f' && !own[p.look]);
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map((h, i) => ({ name: h[0], background: h[1], level: h[2], look: pool.length ? pool[(i * 5 + 3) % pool.length].look : undefined }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
      try { MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0; } catch (e) {}
    }, [HIRES]);
    try { await fr.waitForFunction(() => window.LOOP && LOOP.startPaid, null, { timeout: 30000 }); } catch (e) {}
    await page.waitForTimeout(1500);
    await fr.evaluate(() => { try { FOG.all = true; FOG.ready = true; } catch (e) {} });
    /* out of the town he starts in, by the phone's own LEAVE key */
    for (let tr = 0; tr < 6; tr++) { let still = false;
      for (const f of page.frames()) { try { const L = f.locator('button.lv'); if (await L.count() && await L.first().isVisible()) { still = true; await L.first().click({ timeout: 4000, force: true }); break; } } catch (e) {} }
      if (!still) break; await page.waitForTimeout(2500); }
    await fr.waitForFunction(() => window.BOH_REGION && BOH_REGION.ready && BOH_REGION.real && window.VB && VB.last && VB.last.H, null, { timeout: 120000 });
    await page.waitForTimeout(4000);
    /* the spots: a road-out block (the pass grid's 1) with the most painted mountain within two blocks, one per stretch */
    const spots = await fr.evaluate((n) => {
      const R = BOH_REGION, L = VB.last, D = L.D, K = L.K, N = om.n, Hh = (x, y) => { const i = x + K, j = y + K; return (i < 0 || j < 0 || i >= D || j >= D) ? 0 : L.H[j * D + i]; };
      const c = [];
      for (let y = -R.K; y < R.N + R.K; y++) for (let x = -R.K; x < R.N + R.K; x++) {
        if (R.inCity(x, y) || R.passAt(x, y) !== 1) continue;
        let m = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) m = Math.max(m, Hh(x + dx, y + dy));
        c.push({ x, y, h: +Hh(x, y).toFixed(2), m: +m.toFixed(2) });
      }
      c.sort((a, b) => b.m - a.m);
      const out = [];
      /* first the rim's own passes (the valley's rim mountain cut to road where a road out comes down, __THE_PASSES__), the middle
         block of each cut, then the road-out blocks near the rim with the most mountain round them */
      const seen = {};
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const t = om.at(x, y); if (!t || !t.passRoad || t.passWas !== 'mountain' || seen[t.passRoad]) continue;
        const run = []; for (let yy = 0; yy < N; yy++) for (let xx = 0; xx < N; xx++) { const u = om.at(xx, yy); if (u && u.passRoad === t.passRoad && u.passWas === 'mountain') run.push([xx, yy]); }
        if (run.length < 3) continue; seen[t.passRoad] = 1; const mid = run[run.length >> 1]; out.push({ x: mid[0], y: mid[1], h: 0, m: 0, pass: t.passRoad }); }
      out.splice(Math.max(1, n >> 1));
      const near = c.filter(s => Math.max(-s.x, s.x - N + 1, -s.y, s.y - N + 1) <= 30);
      for (const s of near) { if (out.length >= n) break; if (out.some(o => Math.abs(o.x - s.x) + Math.abs(o.y - s.y) < 40)) continue; out.push(s); }
      return { spots: out, roadBlocks: c.length, over1: c.filter(s => s.m > 1).length, over3: c.filter(s => s.m > 3).length };
    }, +SPOTS);
    console.log(JSON.stringify({ roadBlocks: spots.roadBlocks, nearMountain1: spots.over1, nearMountain3: spots.over3 }));
    const zs = ZS.split(',').map(Number);
    for (let si = 0; si < spots.spots.length; si++) {
      const s = spots.spots[si];
      for (const z of zs) {
        const info = await fr.evaluate(([s, f]) => {
          city.x = s.x; city.y = s.y; panX = 0; panY = 0; try { TRAVEL = null; } catch (e) {}
          const b = zoomBounds(); const zz = Math.exp(Math.log(b[0]) + f * (Math.log(b[1]) - Math.log(b[0]))); setZoomAt(zz, innerWidth / 2, innerHeight / 2);
          panX = 0; panY = 0;
          const g0 = MAP_DEPTH.ghosted | 0, m0 = MAP_DEPTH.masked | 0;
          render();
          return { tw: TW, ghosted: (MAP_DEPTH.ghosted | 0) - g0, masked: (MAP_DEPTH.masked | 0) - m0, last: MAP_DEPTH.last };
        }, [s, z]);
        await page.waitForTimeout(1200);
        await fr.evaluate(() => { try { MAP_GROUND.key = ''; } catch (e) {} render(); });
        await page.waitForTimeout(1500);
        const info2 = await fr.evaluate(() => { const g0 = MAP_DEPTH.ghosted | 0, m0 = MAP_DEPTH.masked | 0; render(); return { ghosted: (MAP_DEPTH.ghosted | 0) - g0, masked: (MAP_DEPTH.masked | 0) - m0 }; });
        const f = path.join(OUT, PROFILE + '_s' + si + '_z' + z + '.png');
        await page.screenshot({ path: f });
        if (info2.ghosted > 0) outlines++;
        console.log(JSON.stringify({ spot: si, at: [s.x, s.y], pass: s.pass || null, h: s.h, m: s.m, zoom: z, tw: info.tw, ghosted: info2.ghosted, masked: info2.masked, pic: path.basename(f) }));
      }
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  console.log('OUTLINES ' + outlines);
  await d.close();
})();
