/* COORDINATOR, 12/16 (VAMILY rule 668(c)): THE PHONE'S TWO NUMBERS, from his late save at phone speed (pixel ratio 3, CPU slowed
   RATE times, default 4): the map standing and dragged, and a road fight on AUTO. node tools/bohemia_coordinator_phone_fps.js [profile] [outdir]
   (profile default phone_portrait). Prints one line: MAP fps / worst ms, FIGHT fps / worst ms. Built from the late-save eyes tool.
COORDINATOR 12/13 (ask rows 1139, 1140; standing screen law 17): load his day-52 company (44,000 batteries, ten killers) on any
   screen size and walk a list of steps, no new game first. node tools/bohemia_coordinator_late_save_eyes.js <profile> <outdir> <steps.json>
   profiles: phone_portrait, phone_landscape, widescreen (1920x1080), laptop (1366x768). Steps: o:<js in the game frame>, t:<tap exact text>,
   x:<x,y click>, w:<ms>, s:<shot name>, C:x (list every frame's visible words). Open a town: o:loopOpenTown(startTownPick()). */
'use strict';
const path = require('path'), ROOT = '/home/user/bohemia';
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || require('os').tmpdir(), STEPS = process.argv[4] ? JSON.parse(require('fs').readFileSync(process.argv[4], 'utf8')) : [];
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm, alpha: process.argv[5] === 'alpha' });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    const RATE = +(process.env.RATE || 4);
    const cdp = await page.context().newCDPSession(page);
    const meter = (f, ms, drag) => f.evaluate(([ms]) => new Promise(r => { let n = 0, worst = 0, last = performance.now(), t0 = last; function k() { const t = performance.now(); worst = Math.max(worst, t - last); last = t; n++; if (t - t0 < ms) requestAnimationFrame(k); else r({ fps: Math.round(n / ((t - t0) / 1000) * 10) / 10, worst: Math.round(worst) }); } requestAnimationFrame(k); }), [ms]);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: RATE });
    const mapStill = await meter(fr, 6000);
    const vw = page.viewportSize(); const dragP = (async () => { await page.mouse.move(vw.width * 0.5, vw.height * 0.4); await page.mouse.down(); for (let i = 0; i < 30; i++) { await page.mouse.move(vw.width * (0.5 - i * 0.008), vw.height * (0.4 + i * 0.004)); await page.waitForTimeout(120); } await page.mouse.up(); })();
    const mapDrag = await meter(fr, 4000); await dragP.catch(() => {});
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const c = await drive.roadFightOffTheTown(d, null, 60000);
    let fight = null;
    if (c) { await page.waitForTimeout(3000);
      for (const f of page.frames()) { const L = f.getByText(/^\s*AUTO\s*$/); if (await L.count().catch(() => 0)) { await L.first().click({ timeout: 4000 }).catch(() => {}); break; } }
      await page.waitForTimeout(2000); await cdp.send('Emulation.setCPUThrottlingRate', { rate: RATE }); fight = await meter(c, 8000); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); }
    console.log('PHONE SPEED (' + PROFILE + ', CPU x' + RATE + ', pixel ratio ' + await page.evaluate(() => devicePixelRatio) + '): MAP standing ' + mapStill.fps + ' fps (worst ' + mapStill.worst + ' ms), dragged ' + mapDrag.fps + ' fps (worst ' + mapDrag.worst + ' ms); FIGHT on AUTO ' + (fight ? fight.fps + ' fps (worst ' + fight.worst + ' ms)' : 'did not start'));
  } catch (e) { console.log('ERR', String(e).slice(0, 300)); }
  finally { if (errs.length) console.log('page errors', errs.slice(0, 3)); process.exit(0); }
})();
