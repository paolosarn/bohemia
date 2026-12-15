#!/usr/bin/env node
/* SMOOTH ONE (VAMILY rule 662; screen law 17): THE GLASS RECORDED, THE OLD WAY AND THE NEW, THE SAME PEOPLE A FEW SECONDS APART. His
   late save, one screen (a town, a fight with his men waiting, the camp), the browser's own screencast of every frame it composites:
   SECS seconds with window.__SMOOTH_OFF (every pose held to its key), then SECS without. Then the man whose picture changed most often
   in the new recording is cropped from both, frame by frame, side by side (top: before, bottom: after, at the glass's pixels x2), and
   both are written as animated pictures to look at.
   node tools/bohemia_smooth_one_recording.js <profile> <town|fight|camp> <outdir> [secs] */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', SURFACE = process.argv[3] || 'town', OUT = process.argv[4] || '/tmp/smooth_rec', SECS = +(process.argv[5] || 4);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  const dir = path.join(OUT, PROFILE + '_' + SURFACE); fs.mkdirSync(path.join(dir, 'off'), { recursive: true }); fs.mkdirSync(path.join(dir, 'on'), { recursive: true });
  const d = await drive.open({ profile: PROFILE, fog: false, engage: true });
  const fr = d.fr, page = d.page, errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  let info = {};
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] })))); try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {} DAY.day = 52; loopSettleBats(44000, 'late save'); }, [HIRES]);
    await sleep(2500);
    let T = fr;
    const settle = async () => { for (let k = 0; k < 80 && T === fr; k++) { const f = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())); if (f) T = f; else await sleep(500); } };
    if (SURFACE === 'town') { await fr.evaluate(() => loopOpenTown(startTownPick())); await settle(); await sleep(20000); }
    if (SURFACE === 'camp') { await fr.evaluate(drive.offTheTown).catch(() => null); await fr.evaluate(() => BohemiaMapCamp.make()); await settle(); await sleep(15000); }
    if (SURFACE === 'fight') { const ff = await drive.roadFightOffTheTown(d, null, 120000); if (!ff) throw new Error('no fight'); T = ff; await sleep(3000); await ff.evaluate(() => { try { if (FIGHT.S.deploy && typeof fightNow === 'function') fightNow(); } catch (e) {} UI.auto = false; }); await sleep(12000); }
    const cdp = await page.context().newCDPSession(page);
    for (const way of ['off', 'on']) {
      await T.evaluate((off) => { window.__SMOOTH_OFF = off; }, way === 'off');
      let n = 0; const ts = [];
      const h = async (e) => { const i = n++; ts.push(e.metadata.timestamp); fs.writeFileSync(path.join(dir, way, String(i).padStart(4, '0') + '.jpg'), Buffer.from(e.data, 'base64')); try { await cdp.send('Page.screencastFrameAck', { sessionId: e.sessionId }); } catch (x) {} };
      cdp.on('Page.screencastFrame', h);
      await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 85, everyNthFrame: 1 });
      await sleep(SECS * 1000);
      await cdp.send('Page.stopScreencast'); cdp.off('Page.screencastFrame', h); await sleep(300);
      info[way] = { frames: n, perSec: ts.length > 1 ? Math.round((n - 1) / (ts[ts.length - 1] - ts[0]) * 10) / 10 : null };
    }
    await T.evaluate(() => { window.__SMOOTH_OFF = false; });
    info.smooth = await T.evaluate(() => window.BohemiaIdles && BohemiaIdles.smooth ? BohemiaIdles.smooth() : null).catch(() => null);
    info.heldBetween = await T.evaluate(() => typeof UI !== 'undefined' ? UI.between | 0 : null).catch(() => null);
  } catch (e) { info.err = String(e).slice(0, 300); }
  info.errs = errs.slice(0, 4);
  await d.close();
  try { info.crop = execFileSync('python3', [path.join(ROOT, 'tools/bohemia_smooth_one_recording_crop.py'), dir], { encoding: 'utf8' }).trim(); } catch (e) { info.cropErr = String(e).slice(0, 300); }
  fs.writeFileSync(path.join(dir, 'info.json'), JSON.stringify(info, null, 1));
  console.log(PROFILE, SURFACE, JSON.stringify(info));
})();
