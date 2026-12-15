#!/usr/bin/env node
/* SMOOTH ONE (VAMILY rule 662(b)): ONE MAN'S IDLE, FRAME BY FRAME, BEFORE AND AFTER. The real engine (engine/bohemia_idles.js) in a
   real browser draws the same look, seed and clock twice, the old way (window.__SMOOTH_OFF, every pose held to its key) and the new
   (the in-betweens), at 60 frames a second of the game's clock, and lays every frame side by side at three device pixels an art
   pixel (his phone): a still strip to look at, a count of the distinct pictures a second, and the largest step between two frames.
   node tools/bohemia_smooth_one_strip.js <look> <out.png> [seconds] [face] [set]      e.g. fight_cast_apron /tmp/strip.png 4 0 bare */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const LOOK = process.argv[2] || 'cast_apron', OUT = process.argv[3] || '/tmp/smooth_strip.png', SECS = +(process.argv[4] || 4), FACE = +(process.argv[5] || 0), SET = process.argv[6] || 'bare';
const MIME = { '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.html': 'text/html' };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 400, height: 300 } });
  await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html?__smooth_probe').catch(() => null);
  await p.setContent('<!doctype html><body style="margin:0;background:#222"><script>window.BOHEMIA_IDLES_BASE="/slices/rig_idles/";</script><script src="/engine/bohemia_idles.js"></script></body>');
  const r = await p.evaluate(async ([LOOK, SECS, FACE, SET]) => {
    const B = window.BohemiaIdles; await new Promise(res => B.load(res));
    B.betweenTable();
    const t0 = performance.now(); while (performance.now() - t0 < 8000) { await new Promise(res => setTimeout(res, 100)); B.has(LOOK); const c = B.frame(LOOK, 'strip', 1000, FACE, { set: SET }); if (c && B.smooth().table === 2) break; }
    /* every frame of SECS seconds of the clock, from a breath's start, both ways */
    const run = (off) => { window.__SMOOTH_OFF = off; const out = []; for (let i = 0; i < SECS * 60; i++) { const now = 40000 + i * 1000 / 60; const c = B.frame(LOOK, 'strip', now, FACE, { set: SET }); out.push(c); } return out; };
    let tries = 0, A, Z; do { A = run(true); Z = run(false); await new Promise(res => setTimeout(res, 200)); tries++; } while (Z.some(c => !c) && tries < 30);
    const sig = (c) => { if (!c) return 'none'; const cv = document.createElement('canvas'); cv.width = 200; cv.height = 200; const g = cv.getContext('2d'); g.drawImage(c.img, c.x, c.y, c.w, c.h, c.dx + 40, c.dy + 40, c.w, c.h); const d = g.getImageData(0, 0, 200, 200).data; let h = 0; for (let i = 0; i < d.length; i += 7) h = (h * 31 + d[i]) >>> 0; return { h, d }; };
    const stats = (L) => { let changes = 0, maxStep = 0, last = null; const S = L.map(sig); for (let i = 1; i < S.length; i++) { if (S[i].h !== S[i - 1].h) { changes++; let diff = 0; for (let j = 3; j < S[i].d.length; j += 4) diff += Math.abs(S[i].d[j] - S[i - 1].d[j]); maxStep = Math.max(maxStep, diff / 255); } } return { distinctPerSec: Math.round(changes / SECS * 10) / 10, maxStepPx: Math.round(maxStep) }; };
    /* the strip: every 3rd frame (20 a second), both rows, at 3 device px an art px */
    const n = Math.ceil(SECS * 20), cw = 70, chh = 120, k = 3, cv = document.createElement('canvas'); cv.width = Math.min(n, 60) * cw * k; cv.height = 2 * chh * k + 6; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#2a231a'; g.fillRect(0, 0, cv.width, cv.height);
    const first = Z.find(c => c); const ox = -first.dx + 10, oy = -first.dy + 6;
    [A, Z].forEach((L, row) => { for (let i = 0; i < Math.min(n, 60); i++) { const c = L[i * 3]; if (!c) continue; g.drawImage(c.img, c.x, c.y, c.w, c.h, (i * cw + ox + c.dx - (first.dx - first.dx)) * k, (row * (chh + 2) + oy + c.dy) * k, c.w * k, c.h * k); } });
    return { before: stats(A), after: stats(Z), smooth: B.smooth(), png: cv.toDataURL('image/png') };
  }, [LOOK, SECS, FACE, SET]);
  fs.writeFileSync(OUT, Buffer.from(r.png.split(',')[1], 'base64'));
  delete r.png; console.log(JSON.stringify(r));
  await b.close(); srv.close();
})();
