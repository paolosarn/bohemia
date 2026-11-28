#!/usr/bin/env node
/* THE ROADS' OWN LIFE, FILMED (WORLD 16, 11/28/26; the routine 'the roads' own life (other caravans, patrols, wrecks), never choppy';
   record records/BOHEMIA_WORLD_SIXTEEN_THE_ROADS_OWN_LIFE_11_28_26.md; the module slices/bohemia_map_traffic.js).
   The demo on a phone upright, the dark lifted, his crew standing by the middle of the valley's first truck line, the camera on him at a
   near zoom, the map's clock stepped ten minutes every half second as a journey steps it (the parties stepped with it), 09:40 to 11:40,
   filmed off the compositor with each frame's own time; the middle of the glass drawn twice the size.
   node tools/bohemia_world_sixteen_the_roads_own_life_clip.js <outdir> [--zoom 2.4]
   Writes <outdir>/frames/*.jpg, <outdir>/the_roads_own_life.mp4 and <outdir>/sheet.jpg. */
'use strict';
const path = require('path'), fs = require('fs');
const { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const args = process.argv.slice(2);
const OUT = args[0] && !/^--/.test(args[0]) ? path.resolve(args[0]) : path.join(require('os').tmpdir(), 'roads_life_' + process.pid);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const Z = +opt('zoom', 2.4);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
  for (const f of fs.readdirSync(path.join(OUT, 'frames'))) fs.unlinkSync(path.join(OUT, 'frames', f));
  const d = await D.open({ keepCards: true, profile: 'phone_portrait', fog: false });
  const fr = d.fr, errs = [];
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.om && om.n && window.BohemiaTraffic)).catch(() => false)) break; await sleep(400); }
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(500); }
  await fr.evaluate(() => { mapCaravanSheet(); render(); });
  for (let i = 0; i < 60; i++) { if (await fr.evaluate(() => { render(); return !!BohemiaTraffic.plan && MAP_CARAVAN.state >= 2; })) break; await sleep(300); }
  const L = await fr.evaluate((z) => { const P = BohemiaTraffic.plan, L = P.lines[0], c = L.path[Math.floor(L.path.length / 2)];
    city.x = c[0] - 2; city.y = c[1] - 2; CITY_GLIDE.tx = null; DAY.min = 580; T.min = 580; setZoomAt(z); try { camHold(); } catch (e) {} render();
    return { a: L.a, b: L.b, n: L.path.length, wrecks: P.wrecks.length }; }, Z);
  console.log('the line ' + L.a + ' to ' + L.b + ', ' + L.n + ' blocks; ' + L.wrecks + ' wrecks in the valley');
  await sleep(2500);
  const frames = []; let seq = 0, t0 = null, film = true;
  d.cdp.on('Page.screencastFrame', async (f) => {
    try { await d.cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {}
    if (!film) return; const ts = f.metadata && f.metadata.timestamp; if (t0 == null) t0 = ts;
    const name = 'f' + String(seq++).padStart(5, '0') + '.jpg'; fs.writeFileSync(path.join(OUT, 'frames', name), Buffer.from(f.data, 'base64'));
    frames.push({ name, t: Math.round((ts - t0) * 1000) });
  });
  await d.cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80, everyNthFrame: 1 });
  const seen = await fr.evaluate(() => new Promise((res) => { let last = performance.now(), most = 0; const t0 = performance.now();
    const step = (t) => { if (t - last >= 500) { last = t; DAY.min += 10; T.min = DAY.min; try { partiesAdvance(10); } catch (e) {} } render(); most = Math.max(most, BohemiaTraffic.drew);
      if (DAY.min < 700) requestAnimationFrame(step); else setTimeout(() => res({ most, ms: Math.round(performance.now() - t0) }), 600); };
    requestAnimationFrame(step); }));
  film = false; await d.cdp.send('Page.stopScreencast').catch(() => {});
  const CW = 390, CH = 460, cx = 0, cy = 80, list = [];
  for (let i = 0; i < frames.length; i++) { const dur = i + 1 < frames.length ? (frames[i + 1].t - frames[i].t) / 1000 : 0.8; list.push("file 'frames/" + frames[i].name + "'"); list.push('duration ' + Math.max(0.001, Math.min(1, dur)).toFixed(3)); }
  if (frames.length) list.push("file 'frames/" + frames[frames.length - 1].name + "'");
  fs.writeFileSync(path.join(OUT, 'concat.txt'), list.join('\n') + '\n');
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'concat.txt'), '-vsync', 'cfr', '-r', '30',
      '-vf', 'crop=' + CW + ':' + CH + ':' + cx + ':' + cy + ',scale=' + (CW * 2) + ':' + (CH * 2) + ':flags=neighbor', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '33', '-movflags', '+faststart', path.join(OUT, 'the_roads_own_life.mp4')], { cwd: OUT });
    const pick = [0.15, 0.5, 0.85].map(k => frames[Math.min(frames.length - 1, Math.floor(frames.length * k))]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error'].concat(...pick.map(f => ['-i', path.join(OUT, 'frames', f.name)]),
      ['-filter_complex', pick.map((f, i) => '[' + i + ':v]crop=' + CW + ':' + CH + ':' + cx + ':' + cy + '[v' + i + ']').join(';') + ';' + pick.map((_, i) => '[v' + i + ']').join('') + 'hstack=inputs=' + pick.length, path.join(OUT, 'sheet.jpg')]));
    console.log('clip: ' + path.join(OUT, 'the_roads_own_life.mp4') + ' (' + frames.length + ' frames, ' + (seen.ms / 1000).toFixed(1) + ' s; at most ' + seen.most + ' trucks on the glass at once)');
  } catch (e) { console.log('ffmpeg failed: ' + String(e).slice(0, 200)); }
  console.log('page errors ' + errs.length + (errs.length ? ' ' + errs[0] : ''));
  await d.close();
})().catch(e => { console.error(e); process.exit(1); });
