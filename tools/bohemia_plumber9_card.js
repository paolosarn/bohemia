#!/usr/bin/env node
/* ============================================================================
   PLUMBER 9's VOTE CARD (PLUMBER NINE D, 12/5/26; VAMILY rule 495(c)(d), COOK EVERY ROUND: a round ends with a thing he
   can see in the VOTE tab). The rounds before drew their before-and-after card by hand in a scratchpad; this is the one
   way, so every round's card reads the same: a title, the build, BEFORE (what sat pasted in a page, one bar each), AFTER
   (the same pieces as file tags), the numbers that moved, and one plain note. Eighth-grade words in the spec, never a path.

     node tools/bohemia_plumber9_card.js spec.json records/target/PLUMBER9_<NAME>.webp

   spec.json: { "title", "build", "page", "before": {"label","mb"}, "after": {"label","mb"}, "pieces": ["desert", ...],
                "rows": [["the city page", "5.99 -> 5.49 MB"], ...], "note": "..." }
   Drawn in Chromium at 780 px wide (the VOTE tab's card width), saved as PNG, packed to WebP by Pillow (quality 90).
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const [specPath, outPath] = process.argv.slice(2);
if (!specPath || !outPath) { console.error('usage: node tools/bohemia_plumber9_card.js spec.json out.webp'); process.exit(2); }
const S = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
:root{--bg:#141210;--ink:#e8dfc8;--dim:#9a9184;--rust:#a8532e;--rust2:#c9714a;--tag:#d6cf8a;--line:#3a3630;--good:#cfd68a}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px ui-monospace,"DejaVu Sans Mono",monospace}
.c{width:780px;padding:32px}
h1{font-size:28px;letter-spacing:3px;line-height:1.3;margin:0 0 8px;font-weight:700}
.sub{color:var(--dim);font-size:17px;margin-bottom:28px}
.cols{display:flex;gap:20px;align-items:flex-start}.col{flex:1}
.h{color:var(--dim);letter-spacing:3px;font-size:16px;margin-bottom:10px}
.box{border:2px solid var(--line);padding:12px}
.bt{font-size:16px;margin:2px 0 12px}
.bar{background:var(--rust);border-bottom:2px solid var(--bg);padding:2px 7px;font-size:13px}
.tags{display:flex;flex-wrap:wrap;gap:5px}.tag{border:1px solid var(--tag);color:var(--tag);padding:2px 5px;font-size:13px}
.rows{border-top:2px solid var(--line);margin-top:24px;padding-top:12px}
.r{display:flex;justify-content:space-between;font-size:17px;padding:5px 0}
.note{color:var(--good);font-size:17px;line-height:1.55;margin-top:12px}
</style></head><body><div class="c">
<h1>${esc(S.title)}</h1><div class="sub">${esc(S.build)}. The code a publisher's engineer reads.</div>
<div class="cols">
 <div class="col"><div class="h">BEFORE</div><div class="box"><div class="bt">${esc(S.before.label)} (${esc(S.before.mb)} MB)</div>
  ${S.pieces.map(p => `<div class="bar">${esc(p)}</div>`).join('')}</div></div>
 <div class="col"><div class="h">AFTER</div><div class="box"><div class="bt">${esc(S.after.label)} (${esc(S.after.mb)} MB)</div>
  <div class="tags">${S.pieces.map(p => `<span class="tag">${esc(p)}</span>`).join('')}</div></div></div>
</div>
<div class="rows">${S.rows.map(r => `<div class="r"><span>${esc(r[0])}</span><span>${esc(r[1]).replace('-&gt;', '&rarr;')}</span></div>`).join('')}</div>
<div class="note">${esc(S.note)}</div>
</div></body></html>`;

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 780, height: 400 }, deviceScaleFactor: 1 });
  await p.setContent(html);
  const png = outPath.replace(/\.webp$/i, '') + '.tmp.png';
  await p.screenshot({ path: png, fullPage: true });
  await b.close();
  const r = spawnSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],"WEBP",quality=90)', png, outPath]);
  fs.unlinkSync(png);
  if (r.status !== 0) { console.error(String(r.stderr)); process.exit(1); }
  console.log('wrote ' + path.relative(process.cwd(), outPath) + ' (' + fs.statSync(outPath).size + ' bytes)');
})();
