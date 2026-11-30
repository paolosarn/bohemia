#!/usr/bin/env node
/* THE RAIN RAFT, FILMED (WORLD 18, 11/30/26; VAMILY rule 501; record records/BOHEMIA_WORLD_EIGHTEEN_THE_RAIN_RAFT_11_30_26.md).
   The demo on a phone upright, the dark lifted, from the game's own camera: the valley's first rain by its own clock (the weather's
   nextFlow, not a switch), the water in the wash and a raft at his landing; a real tap on the raft, the raftman's card; a real tap on
   the longest ride; the raft down the wash with his crew on it and under the street (only its bulb); then a dry morning at Boulder
   Beach, a real tap on the boat, its card, a real tap on Echo Bay and the boat across Lake Mead. Filmed off the compositor (CDP
   screencast) with each frame's own time.
   node tools/bohemia_world_eighteen_the_rain_raft_clip.js <outdir>
   Writes <outdir>/frames/*.jpg, <outdir>/the_rain_raft.mp4 and <outdir>/sheet.jpg (four moments). */
'use strict';
const path = require('path'), fs = require('fs');
const { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = path.resolve(process.argv[2] || path.join(require('os').tmpdir(), 'rain_raft_' + process.pid));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
  for (const f of fs.readdirSync(path.join(OUT, 'frames'))) fs.unlinkSync(path.join(OUT, 'frames', f));
  const d = await D.open({ keepCards: true, profile: 'phone_portrait', fog: false });
  const fr = d.fr, errs = [];
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.BohemiaRainRaft && BohemiaRainRaft.data && window.VB && VB.realLake && window.BohemiaRoadEvents)).catch(() => false)) break; await sleep(500); }
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
  const cv = await fr.evaluate(() => { const r = document.getElementById('cv').getBoundingClientRect(); return { x: r.left, y: r.top }; });
  /* the first rain, at the Anarchists' landing */
  const from = await fr.evaluate(() => { BohemiaRainRaft.data.raft.event_chance = 0; BohemiaRainRaft.data.lake.event_chance = 0;
    const W = BohemiaWeather, nf = W.nextFlow(BOH_ONE_SEED() >>> 0, 1, 0, 60); DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
    const st = BohemiaRainRaft.stops().filter(s => s.kind === 'raft').sort((a, b) => b.at[1] - a.at[1])[0];
    city.x = st.land[0] + 1; city.y = st.land[1] + 1; CITY_GLIDE.tx = null; setZoomAt(2.6); camHold(); render(); return st; });
  await sleep(3000); await fr.evaluate(() => render()); await sleep(500);

  const frames = []; let seq = 0, t0 = null, film = true;
  d.cdp.on('Page.screencastFrame', async (f) => {
    try { await d.cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {}
    if (!film) return;
    const ts = f.metadata && f.metadata.timestamp; if (t0 == null) t0 = ts;
    const name = 'f' + String(seq++).padStart(5, '0') + '.jpg';
    fs.writeFileSync(path.join(OUT, 'frames', name), Buffer.from(f.data, 'base64'));
    frames.push({ name, t: Math.round((ts - t0) * 1000) });
  });
  await d.cdp.send('Page.startScreencast', { format: 'jpeg', quality: 82, everyNthFrame: 1 });
  const mark = {};
  await sleep(2200);
  /* a real tap on the raft beside him */
  const hit = await fr.evaluate((id) => { const h = BohemiaRainRaft.hits.find(x => x.s.id === id) || BohemiaRainRaft.hits[0]; return h ? h.box : null; }, from.id);
  mark.pre = frames.length;
  if (hit) await d.tapAt(cv.x + hit.x + hit.w / 2, cv.y + hit.y + hit.h * 0.6);
  await sleep(1200); mark.card = frames.length;
  /* a real tap on the longest ride */
  const btn = await fr.evaluate(() => { const bs = Array.from(document.querySelectorAll('#roadcard button')); const b = bs[bs.length - 2]; if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: b.textContent }; });
  await sleep(800);
  if (btn) await d.tapAt(btn.x, btn.y);
  await sleep(400); mark.ride = frames.length;
  for (let i = 0; i < 120; i++) { const s = await fr.evaluate(() => ({ ride: !!BohemiaRainRaft.ride, away: !!window.__MAP_YOU_AWAY })); if (s.away && !mark.under) mark.under = frames.length; if (!s.ride && i > 3) break; await sleep(100); }
  await sleep(1800);   /* the town opens where he landed */
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')); if (!t && i > 2) break; if (t) await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(300); }
  /* a dry morning at Boulder Beach: the boat */
  await fr.evaluate(() => { DAY.day = 1; DAY.min = 9 * 60; daySync(); const b = BohemiaRainRaft.stops().find(s => s.name === 'BOULDER BEACH'); city.x = b.land[0]; city.y = b.land[1]; CITY_GLIDE.tx = null; setZoomAt(1.5); camHold(); render(); });
  await sleep(2200); await fr.evaluate(() => render()); await sleep(600); mark.dock = frames.length;
  const bh = await fr.evaluate(() => { const h = BohemiaRainRaft.hits.find(x => x.s.name === 'BOULDER BEACH'); return h ? h.box : null; });
  if (bh) await d.tapAt(cv.x + bh.x + bh.w / 2, cv.y + bh.y + bh.h * 0.6);
  await sleep(1300);
  const eb = await fr.evaluate(() => { const b = Array.from(document.querySelectorAll('#roadcard button')).find(x => /ECHO/.test(x.textContent)); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  console.log('dock tap', JSON.stringify(bh), 'echo button', JSON.stringify(eb), JSON.stringify(await fr.evaluate(() => ({ offered: BohemiaRainRaft.offered && BohemiaRainRaft.offered.stop, pending: !!BohemiaRainRaft.pending, town: !!(LOOP.frame && LOOP.frame.style.display === 'block') }))));
  await sleep(600);
  if (eb) await d.tapAt(eb.x, eb.y);
  await sleep(300); mark.boat = frames.length;
  for (let i = 0; i < 140; i++) { const s = await fr.evaluate(() => !!BohemiaRainRaft.ride); if (!s && i > 3) break; if (i === 30) mark.lake = frames.length; await sleep(100); }
  await sleep(1400);
  film = false;
  await d.cdp.send('Page.stopScreencast').catch(() => {});
  const last = await fr.evaluate(() => ({ last: BohemiaRainRaft.last, offered: BohemiaRainRaft.offered }));
  console.log('rode: ' + JSON.stringify(last.last) + ' | errors: ' + errs.length);
  const CW = 390, CH = 640, cx = 0, cy = 70;
  const list = [];
  for (let i = 0; i < frames.length; i++) { const dur = i + 1 < frames.length ? (frames[i + 1].t - frames[i].t) / 1000 : 0.8; list.push("file 'frames/" + frames[i].name + "'"); list.push('duration ' + Math.max(0.001, Math.min(1.5, dur)).toFixed(3)); }
  if (frames.length) list.push("file 'frames/" + frames[frames.length - 1].name + "'");
  fs.writeFileSync(path.join(OUT, 'concat.txt'), list.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'frames.json'), JSON.stringify({ from: from.name, mark, last: last.last, frames: frames.length, errors: errs }, null, 1));
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'concat.txt'), '-vsync', 'cfr', '-r', '30',
      '-vf', 'crop=' + CW + ':' + CH + ':' + cx + ':' + cy + ',scale=' + (Math.round(CW * 0.75) * 2) + ':' + (Math.round(CH * 0.75) * 2) + ':flags=neighbor', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '34', '-movflags', '+faststart', path.join(OUT, 'the_rain_raft.mp4')]);
    console.log('clip: ' + path.join(OUT, 'the_rain_raft.mp4') + ' (' + frames.length + ' frames, ' + ((frames.length ? frames[frames.length - 1].t : 0) / 1000).toFixed(1) + ' s)');
  } catch (e) { console.log('ffmpeg failed: ' + String(e).slice(0, 300)); }
  try {
    const pick = [mark.pre - 1, mark.card + 6, (mark.under || mark.ride + 20) + 12, mark.lake || mark.boat + 20].map(k => frames[Math.max(0, Math.min(frames.length - 1, k | 0))]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error'].concat(...pick.map(f => ['-i', path.join(OUT, 'frames', f.name)]),
      ['-filter_complex', pick.map((f, i) => '[' + i + ':v]crop=' + CW + ':' + CH + ':0:' + cy + '[v' + i + ']').join(';') + ';' + pick.map((f, i) => '[v' + i + ']').join('') + 'hstack=inputs=4',
       '-q:v', '4', path.join(OUT, 'sheet.jpg')]));
    console.log('sheet: ' + path.join(OUT, 'sheet.jpg'));
  } catch (e) { console.log('sheet failed: ' + String(e).slice(0, 300)); }
  await d.close();
})();
