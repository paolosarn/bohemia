/* BOWL THREE 12/15/26 (ask row 1210, a bug of VAMILY rule 649(c)): HIS LATE SAVE, EVERY TOWN WITH THE FREEWAY AT ITS CORNERS, ONE GLASS.
   node tools/bohemia_bowl_three_eyes.js <profile> <outdir> [town,town,...] [--night]
   Loads his day-52 company the way tools/bohemia_coordinator_late_save_eyes.js does, then opens each town (the map's freeway towns as the map
   says; any other town with the freeway forced, the gate's eye only: a new game's valley puts the freeway by other towns, and his Church town
   had it), waits for both decks, photographs the whole screen, and prints what stands under each deck: the town's things (the bar, the barrel,
   the heap), its people, and the piers. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '.';
const ONLY = (process.argv[4] && !process.argv[4].startsWith('--')) ? process.argv[4].split(',') : null;
const NIGHT = process.argv.includes('--night');
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && typeof ctBases === 'function' && ctBases() && typeof townFreeway === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    const who = await fr.evaluate(() => { const B = ctBases(), r = {}; for (const k in B) { const b = B[k]; r[k] = !!townFreeway({ name: k, x: b.x, y: b.y, tier: mapTierOf(k) }); } return r; });
    console.log('towns', JSON.stringify(who));
    const sf = () => page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    const names = ONLY || Object.keys(who);
    const report = [];
    for (const n of names) {
      if (!(n in who)) { console.log('NO TOWN', n); continue; }
      await fr.evaluate(n => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; loopOpenTown({ name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n), blocks: 0 }); }, n);
      let r = null;
      for (let k = 0; k < 90; k++) {
        await page.waitForTimeout(250); const f = sf(); if (!f) continue;
        r = await f.evaluate(([force, night]) => { const C = window.BohemiaFreewayCorners; if (!C) return null; C.force = force;
          if (night && !window.__B3_NIGHT) { window.__B3_NIGHT = 1; try { BohemiaSettlement.open({ night: true }); } catch (e) {} }
          let sp = null; try { sp = spotsNow(); } catch (e) {}
          const P = {}; for (const id in (C.plans || {})) { const pl = C.plans[id]; P[id] = { held: pl.held, slide: pl.slide, piers: (pl.piers || []).map(q => q.s + '/' + q.n + (q.seen ? 'S' : '') + (q.onGlass ? 'G' : '') + ' v' + q.vis) }; }
          return { drew: C.drew, src: C.src, g: C.g, under: C.under || null, spots: sp, night: !!C.night, plans: P, cover: C.coverLog || null, shaded: window.__UNDER_THE_DECK | 0 }; }, [!who[n], NIGHT]).catch(e => ({ err: String(e).slice(0, 200) }));
        if (r && r.err && k % 20 === 0) console.log('evalerr', r.err);
        if (r && r.drew && r.drew.length >= 2 && k > 8) break;
      }
      await page.waitForTimeout(1200);
      const file = path.join(OUT, PROFILE + (NIGHT ? '_night' : '') + '_' + n.replace(/[^A-Za-z0-9]+/g, '_') + '.png');
      await page.screenshot({ path: file });
      report.push({ town: n, fw: who[n], src: r && r.src, drew: r && r.drew && r.drew.map(p => ({ id: p.id, x: p.x, y: p.y, w: p.w, h: p.h, slide: p.slide, piers: p.piers.map(q => q.s + '/' + q.n + ' vis' + q.vis + ' @' + q.foot) })), plans: r && r.plans, cover: r && r.cover, shaded: r && r.shaded, spots: r && r.spots && Object.keys(r.spots).map(k => k + ':' + JSON.stringify(r.spots[k].glass)) });
      console.log(JSON.stringify(report[report.length - 1]));
    }
    fs.writeFileSync(path.join(OUT, PROFILE + (NIGHT ? '_night' : '') + '_report.json'), JSON.stringify(report, null, 1));
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
