#!/usr/bin/env node
/* ============================================================================
   PLUMBER 17's VOTE card (12/6/26; rule 512(c)): his path on the cheap laptop, the tab read every 300 ms (the operating system's count)
   for main and this build, the fights shaded, the 400 MB target; three numbers beside it. Drawn as a page and photographed.
   USE: node tools/bohemia_plumber_seventeen_card.js <main_series.json> <build_series.json> <out.jpg> '<json of the three tiles>'
        a series file is the probe's: { series: [[epoch ms, phase, tab MB, renderer, gpu], ...] }
   ============================================================================ */
'use strict';
const fs = require('fs');
const { chromium } = require('playwright');
const [mainF, buildF, out, tilesJ] = process.argv.slice(2);
const tiles = JSON.parse(tilesJ || '[]');
const load = (f) => { const s = JSON.parse(fs.readFileSync(f, 'utf8')).series || []; const t0 = s.length ? s[0][0] : 0; return s.map(r => ({ t: (r[0] - t0) / 1000, ph: r[1], mb: r[2] })); };
const A = load(mainF), B = load(buildF);
const W = 1200, H = 560, L = 70, R = 40, T = 30, Bm = 60, tMax = Math.max(A.length ? A[A.length - 1].t : 0, B.length ? B[B.length - 1].t : 0, 1), yMax = 2200;
const X = (t) => L + (W - L - R) * t / tMax, Y = (mb) => T + (H - T - Bm) * (1 - mb / yMax);
const line = (S, col) => '<polyline fill="none" stroke="' + col + '" stroke-width="3" stroke-linejoin="round" points="' + S.map(p => X(p.t).toFixed(1) + ',' + Y(p.mb).toFixed(1)).join(' ') + '"/>';
const bands = (S, col) => { let o = '', s = null; S.forEach((p, i) => { const f = p.ph === 'fight'; if (f && s == null) s = p.t; if ((!f || i === S.length - 1) && s != null) { o += '<rect x="' + X(s).toFixed(1) + '" y="' + T + '" width="' + Math.max(2, X(p.t) - X(s)).toFixed(1) + '" height="' + (H - T - Bm) + '" fill="' + col + '"/>'; s = null; } }); return o; };
let grid = ''; for (let v = 0; v <= 2000; v += 500) grid += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="#e6e6e6"/><text x="' + (L - 10) + '" y="' + (Y(v) + 5) + '" text-anchor="end" font-size="16" fill="#555">' + v.toLocaleString('en-US') + '</text>';
for (let t = 0; t <= tMax; t += 30) grid += '<text x="' + X(t) + '" y="' + (H - Bm + 24) + '" text-anchor="middle" font-size="15" fill="#555">' + t + ' s</text>';
const most = (S) => S.reduce((q, p) => Math.max(q, p.mb), 0);
const svg = '<svg width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">' + bands(A, 'rgba(232,112,42,0.08)') + bands(B, 'rgba(42,120,220,0.10)') + grid
  + '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(400) + '" y2="' + Y(400) + '" stroke="#111" stroke-dasharray="7 6" stroke-width="2"/><text x="' + (W - R - 4) + '" y="' + (Y(400) - 8) + '" text-anchor="end" font-size="16">target 400</text>'
  + line(A, '#e8702a') + line(B, '#2a78dc')
  + '<text x="' + (L + 10) + '" y="' + (Y(most(A)) - 10) + '" font-size="17" fill="#e8702a" font-weight="700">before (main): most ' + most(A).toLocaleString('en-US') + ' MB</text>'
  + '<text x="' + (L + 10) + '" y="' + (Y(1100) + 60) + '" font-size="17" fill="#2a78dc" font-weight="700">now: most ' + most(B).toLocaleString('en-US') + ' MB</text>'
  + '<text x="' + ((W + L - R) / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="16" fill="#555">seconds into his path; the shaded stretches are inside a fight (orange before, blue now)</text>'
  + '<text transform="translate(18,' + ((H - Bm + T) / 2) + ') rotate(-90)" text-anchor="middle" font-size="16" fill="#555">MB the tab holds</text></svg>';
const tile = (x) => '<div class="tile"><div class="k">' + x.k + '</div><div class="v"><span class="a">' + x.a + ' &rarr; </span><b>' + x.b + '</b></div><div class="s">' + x.s + '</div></div>';
const html = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:Inter,Arial,sans-serif;color:#111}'
  + '.wrap{padding:34px 40px;width:1920px}.h{font-size:44px;font-weight:800;margin:0 0 8px}.sub{font-size:22px;color:#555;margin-bottom:20px}.row{display:flex;gap:30px;align-items:flex-start}'
  + '.side{display:flex;flex-direction:column;gap:18px;width:620px}.tile{border:2px solid #e3e3e3;border-radius:18px;padding:20px 24px}.k{font-size:18px;letter-spacing:2px;color:#555;text-transform:uppercase}'
  + '.v{font-size:52px;margin:6px 0}.a{color:#666;font-size:40px}.s{font-size:19px;color:#444}.foot{font-size:18px;color:#555;margin-top:18px}</style></head><body><div class="wrap">'
  + '<div class="h">' + (tiles.title || '') + '</div><div class="sub">' + (tiles.sub || '') + '</div><div class="row"><div>' + svg + '</div><div class="side">' + (tiles.tiles || []).map(tile).join('') + '</div></div>'
  + '<div class="foot">' + (tiles.foot || '') + '</div></div></body></html>';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2000, height: 900 }, deviceScaleFactor: 1.2 });
  await p.setContent(html); await p.waitForTimeout(300);
  const el = await p.$('.wrap'); await el.screenshot({ path: out, type: 'jpeg', quality: 88 });
  await b.close(); console.log('card: ' + out);
})();
