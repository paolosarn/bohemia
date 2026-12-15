#!/usr/bin/env node
/* SMOOTH ONE (VAMILY rule 662(d)): WHAT THE IN-BETWEENS COST, MEASURED IN ONE SESSION. His late save, one screen (a town, the camp,
   a fight on AUTO), then the same screen with window.__SMOOTH_OFF (the old way) and without, in turns (OFF ON OFF ON ...), each
   turn SECS seconds: the frame times (p50, p95, the worst), the frames over 33 ms, and the in-betweens made. Same screen, same
   men, same box, a few seconds apart: the difference is the in-betweens and nothing else.
   node tools/bohemia_smooth_one_ab.js <profile> <town|camp|fight> [secs] [turns] [--throttle N] */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', SURFACE = process.argv[3] || 'town', SECS = +(process.argv[4] || 3), TURNS = +(process.argv[5] || 3);
const TH = (() => { const i = process.argv.indexOf('--throttle'); return i > 0 ? +process.argv[i + 1] : 0; })();
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  const o = { profile: PROFILE, fog: false, engage: true }; if (TH) o.throttle = TH;
  const d = await drive.open(o);
  const fr = d.fr, page = d.page, out = { profile: PROFILE, surface: SURFACE, throttle: TH, turns: [] };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] })))); try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {} DAY.day = 52; loopSettleBats(44000, 'late save'); }, [HIRES]);
    await sleep(2500);
    let T = fr;
    if (SURFACE === 'town') { await fr.evaluate(() => loopOpenTown(startTownPick())); for (let k = 0; k < 80 && T === fr; k++) { const f = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())); if (f) T = f; else await sleep(500); } await sleep(20000); }
    if (SURFACE === 'camp') { await fr.evaluate(drive.offTheTown).catch(() => null); await fr.evaluate(() => BohemiaMapCamp.make()); for (let k = 0; k < 80 && T === fr; k++) { const f = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())); if (f) T = f; else await sleep(500); } await sleep(8000); }
    if (SURFACE === 'fight') { const ff = await drive.roadFightOffTheTown(d, null, 120000); if (!ff) throw new Error('no fight'); T = ff; await sleep(3000); await ff.evaluate((auto) => { try { if (FIGHT.S.deploy && typeof fightNow === 'function') fightNow(); } catch (e) {} UI.auto = auto; }, process.argv.indexOf('--wait') < 0); await sleep(3000); }
    for (let i = 0; i < TURNS * 2; i++) {
      const off = i % 2 === 0;
      const r = await T.evaluate(([off, secs]) => new Promise(res => { window.__SMOOTH_OFF = off; const B = window.BohemiaIdles, s0 = B && B.smooth ? B.smooth() : null, ts = []; const t0 = performance.now();
        (function k(t) { ts.push(t); if (performance.now() - t0 < secs * 1000) requestAnimationFrame(k); else { const dt = []; for (let j = 1; j < ts.length; j++) dt.push(ts[j] - ts[j - 1]); dt.sort((a, b) => a - b);
          const s1 = B && B.smooth ? B.smooth() : null; const camp = window.BohemiaCampLook && BohemiaCampLook.restState ? BohemiaCampLook.restState() : null;
          res({ off, frames: dt.length, fps: Math.round(dt.length / secs * 10) / 10, p50: Math.round(dt[dt.length >> 1] * 10) / 10, p95: Math.round(dt[Math.floor(dt.length * 0.95)] * 10) / 10, worst: Math.round(dt[dt.length - 1]), over33: dt.filter(x => x > 33.4).length,
            made: s1 && s0 ? s1.made - s0.made : null, fight: typeof FIGHT !== 'undefined' && FIGHT.S ? { over: !!FIGHT.S.over, round: FIGHT.S.round, idle: Object.keys(UI.clipSeen || {}).filter(k => /^(idle|hold)/.test(k)).map(k => k + '=' + UI.clipSeen[k]).slice(0, 8) } : null, hit: s1 && s0 ? s1.hit - s0.hit : null, mb: s1 ? s1.mb : null, camp: camp, between: typeof UI !== 'undefined' ? UI.between | 0 : null }); } })(performance.now()); }), [off, SECS]);
      out.turns.push(r); console.log(JSON.stringify(r));
    }
    await T.evaluate(() => { window.__SMOOTH_OFF = false; });
    const med = (a) => { a = a.slice().sort((x, y) => x - y); return a[a.length >> 1]; };
    const pick = (off, k) => med(out.turns.filter(t => t.off === off).map(t => t[k]));
    out.summary = { off: { fps: pick(true, 'fps'), p50: pick(true, 'p50'), p95: pick(true, 'p95'), over33: pick(true, 'over33') }, on: { fps: pick(false, 'fps'), p50: pick(false, 'p50'), p95: pick(false, 'p95'), over33: pick(false, 'over33') } };
    try { out.heapMB = Math.round((await page.evaluate(() => performance.memory ? performance.memory.usedJSHeapSize : 0)) / 1048576); } catch (e) {}
  } catch (e) { out.err = String(e).slice(0, 300); }
  console.log('SUMMARY ' + JSON.stringify(out.summary || out.err) + ' heap ' + out.heapMB);
  await d.close();
})();
