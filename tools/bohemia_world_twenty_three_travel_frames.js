#!/usr/bin/env node
/* TRAVEL'S FRAMES ON A SLOWED PHONE, AND WHERE THEY GO (WORLD 23, 12/4/26; VAMILY rule 480(c), 512; EYES 4's row 731: travel 7.8 fps,
   worst 417 ms on the 4x phone, 'the main thing a Battle Brothers player does and the choppiest screen').
   The demo on a phone held upright, the CPU throttled (the knob DevTools uses), off the first town, the party sent on a long walk by the
   map's own travelTo; then for --secs seconds: every frame's time (requestAnimationFrame in the map's frame) and a CPU profile of the
   map's thread (Chrome's own sampling profiler), folded by function: self time, and the time under each of the map's big draw calls.
     node tools/bohemia_world_twenty_three_travel_frames.js [--throttle 4] [--secs 6] [--json out.json] [--gpu] [--top 30] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const THR = +arg('--throttle', 4), SECS = +arg('--secs', 6), OUT = arg('--json', null), TOP = +arg('--top', 30), GPU = process.argv.includes('--gpu-vk') ? 'vk' : process.argv.includes('--gpu');   /* --gpu-vk: the driver's real GPU canvas (PLUMBER 16) */
/* PLUMBER 16 12/5 (ask row 870, rule 512(c)): --profile laptop walks it on EYES 5's cheap laptop (1366 x 768 at 1x, a mouse; with --gpu
   its integrated graphics) and --stripped on the code the deploy serves; unset, the phone upright as before */
const PROFILE = arg('--profile', 'phone_portrait'), STRIPPED = process.argv.includes('--stripped');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function measure(o) {
  o = o || {};
  const d = await drive.open(Object.assign({ profile: o.profile || PROFILE, keepCards: true, engage: true }, GPU ? { gpu: GPU } : {}, STRIPPED ? { stripped: true } : {}));
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await fr.waitForFunction(() => typeof travelTo === 'function' && typeof om !== 'undefined' && om && om.n && typeof partiesAll === 'function' && partiesAll(), null, { timeout: 300000 });
  await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} }).catch(() => null);   /* LEAVE: the town's screen shut, as its LEAVE does */
  await fr.evaluate(drive.offTheTown).catch(() => null);
  await sleep(3000);
  if (o.before) await fr.evaluate(o.before).catch(() => null);
  /* a long walk: the walkable cell farthest from him within 30 blocks, by the map's own walk */
  const go = await fr.evaluate(() => {
    HUNT = null; try { if (window.BohemiaRoadEvents) window.__ROADEV_ON = false; } catch (e) {}
    var best = null, bd = 0;
    for (var dy = -24; dy <= 24; dy += 3) for (var dx = -24; dx <= 24; dx += 3) { var x = city.x + dx, y = city.y + dy;
      if (x < 1 || y < 1 || x >= om.n - 1 || y >= om.n - 1 || !cityWalkable(x, y)) continue; var dd = Math.abs(dx) + Math.abs(dy); if (dd > bd) { bd = dd; best = [x, y]; } }
    if (!best) return null; travelTo(0, 0, best); return { from: [city.x, city.y], to: best, path: TRAVEL && TRAVEL.path ? TRAVEL.path.length : 0 };
  });
  const cdp = await page.context().newCDPSession(page);
  if (THR > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: THR });
  await sleep(1500);
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 });
  await fr.evaluate(() => { window.__TF = []; var last = performance.now(); (function tick(t) { window.__TF.push(t - last); last = t; if (window.__TF_ON !== false) requestAnimationFrame(tick); })(performance.now()); });
  await cdp.send('Profiler.start');
  await sleep(SECS * 1000);
  const prof = (await cdp.send('Profiler.stop')).profile;
  const fr0 = await fr.evaluate(() => { window.__TF_ON = false; return { f: window.__TF.slice(1), going: !!(TRAVEL && TRAVEL.i < TRAVEL.path.length), at: [city.x, city.y] }; });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  /* fold the profile: self time per function, and total time under named roots */
  const byId = new Map(); prof.nodes.forEach(n => byId.set(n.id, n));
  const dt = {}; for (let i = 0; i < prof.samples.length; i++) { const id = prof.samples[i], t = (prof.timeDeltas[i] || 0) / 1000; dt[id] = (dt[id] || 0) + t; }
  const parent = new Map(); prof.nodes.forEach(n => (n.children || []).forEach(c => parent.set(c, n.id)));
  const key = (n) => (n.callFrame.functionName || '(anon)') + ' ' + (n.callFrame.url || '').split('/').pop() + ':' + (n.callFrame.lineNumber + 1);
  const self = {}, total = {}; let all = 0;
  for (const [id, t] of Object.entries(dt)) {
    const n = byId.get(+id); if (!n) continue; all += t;
    const k = key(n); self[k] = (self[k] || 0) + t;
    const seen = new Set(); let cur = +id; while (cur != null) { const m = byId.get(cur); const kk = key(m); if (!seen.has(kk)) { seen.add(kk); total[kk] = (total[kk] || 0) + t; } cur = parent.get(cur); }
  }
  const idle = self['(idle) :0'] || 0;
  /* the canvas's own calls (restore, drawImage, fill, ...) charged to the function of ours that made them */
  const natives = {}, NAT = /^(restore|drawImage|fill|putImageData|getImageData|clip|stroke|fillRect|save|setTransform|toDataURL|checkVisibility|getBoundingClientRect) :0$/;
  for (const [id, t] of Object.entries(dt)) { const n = byId.get(+id); if (!n) continue; const k = key(n); if (!NAT.test(k)) continue;
    const pk = parent.has(+id) ? key(byId.get(parent.get(+id))) : '?'; const kk = k.split(' ')[0] + ' <- ' + pk; natives[kk] = (natives[kk] || 0) + t; }
  const top = (o2) => Object.entries(o2).sort((a, b) => b[1] - a[1]).slice(0, TOP).map(([k, v]) => [k, +v.toFixed(1)]);
  const f = fr0.f.filter(x => x > 0), sum = f.reduce((a, b) => a + b, 0), sorted = f.slice().sort((a, b) => a - b);
  const out = { throttle: THR, secs: SECS, go, frames: f.length, fps: +(f.length / (sum / 1000)).toFixed(1), median: +(sorted[sorted.length >> 1] || 0).toFixed(1),
    worst: +(sorted[sorted.length - 1] || 0).toFixed(1), over50: f.filter(x => x > 50).length, profMs: +all.toFixed(0), idleMs: +idle.toFixed(0), stillGoing: fr0.going,
    self: top(self), total: top(total), natives: top(natives), errs: errs.slice(0, 3) };
  await d.close();
  return out;
}
if (require.main === module) {
  measure().then(r => {
    console.log('TRAVEL on the ' + PROFILE + ', ' + r.throttle + 'x CPU, ' + r.secs + ' s: ' + r.frames + ' frames, ' + r.fps + ' fps, median ' + r.median + ' ms, worst ' + r.worst + ' ms, ' + r.over50 + ' over 50 ms; profile ' + r.profMs + ' ms (idle ' + r.idleMs + '); walking ' + JSON.stringify(r.go) + ' still going ' + r.stillGoing);
    console.log('SELF:'); r.self.forEach(([k, v]) => console.log('  ' + String(v).padStart(8) + '  ' + k));
    console.log('TOTAL:'); r.total.forEach(([k, v]) => console.log('  ' + String(v).padStart(8) + '  ' + k));
    console.log('THE CANVAS CALLS, BY WHO MADE THEM:'); r.natives.forEach(([k, v]) => console.log('  ' + String(v).padStart(8) + '  ' + k));
    if (r.errs.length) console.log('errs', r.errs);
    if (OUT) fs.writeFileSync(OUT, JSON.stringify(r, null, 1));
    process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
module.exports = { measure };
