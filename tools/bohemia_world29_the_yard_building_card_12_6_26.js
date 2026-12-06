#!/usr/bin/env node
/* WORLD 29's VOTE card pictures (12/6/26; VAMILY rules 546(d), 545, 565(d)): THE YARD IS A BUILDING, AND THE SHUT BARBER UPSTAIRS.
   The town screen as the demo frames it (slices/BOHEMIA_SETTLEMENT_SCREEN.html), on his phone upright (390 x 844) and on a cheap
   laptop (1366 x 768), brought to the yard (or to the gun shop, for the barber shut over it).
     node tools/bohemia_world29_the_yard_building_card_12_6_26.js shot <tag> <Town> <phone|laptop> <train|smith> [shut]
         one picture into records/target/world29_yard_card/<tag>_<Town>_<size>_<focus>.png ('shut': the barber shut over an open gun shop);
         the BEFORE pictures are taken on main's tree before the build ships its pictures, the AFTER on the build's
     node tools/bohemia_world29_the_yard_building_card_12_6_26.js sheet <card> <layout.json>
         the card: rows of [label, file] pairs; writes records/target/<CARD>.webp and records/target/vote_first/<card>.webp (the first AFTER) */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'records', 'target', 'world29_yard_card');
const SIZES = { phone: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, laptop: { width: 1366, height: 768, deviceScaleFactor: 1 } };
const TIER = { Caravans: 'fortress', Cartel: 'fortress', Mob: 'fortress', Network: 'fortress', Remnants: 'fortress' };
function serve() { const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
  const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv))); }
async function shot(tag, town, size, focus, shut) {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await serve(), PORT = srv.address().port, { chromium } = require('playwright'), b = await chromium.launch(), vp = SIZES[size];
  try {
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.deviceScaleFactor, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch });
    const p = await ctx.newPage();
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 30000 });
    const mix = shut ? ['smith', 'armourer', 'bar', 'clinic', 'train'] : ['smith', 'armourer', 'bar', 'barber', 'clinic', 'train'];
    const pl = { tier: TIER[town] || 'fortress', name: town, mixFor: town, mix, shops: mix.map(k => k === 'train' ? 'training' : k), posts: [] };
    await p.evaluate(pl => BohemiaSettlement.open({ place: pl, traits: [], batteries: 400, held: false }), pl); await p.waitForTimeout(3500);
    await p.evaluate(k => BohemiaSettlement.where(k), focus); await p.waitForTimeout(1500);
    const f = path.join(OUT, tag + '_' + town + '_' + size + '_' + focus + (shut ? '_shut' : '') + '.png');
    await p.screenshot({ path: f });
    const info = await p.evaluate(() => ({ src: BohemiaSettlement.drawnSrc(), shut: BohemiaSettlement.shut() }));
    console.log(path.basename(f), JSON.stringify(info).slice(0, 300));
    await ctx.close();
  } finally { await b.close(); srv.close(); }
}
function sheet(card, layout) {
  const py = `
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); L = json.load(open(a['layout'])); D = a['dir']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 17)
except Exception: F = ImageFont.load_default()
G, T = 12, 30
rows = []
for row in L['rows']:
    ims = []
    for lab, fn in row:
        im = Image.open(os.path.join(D, fn)).convert('RGB')
        if im.width == 780: im = im.resize((390, 844), Image.LANCZOS)
        ims.append((lab, im))
    rows.append(ims)
W = max(sum(im.width for _, im in r) + G * (len(r) - 1) for r in rows); H = sum(T + max(im.height for _, im in r) + G for r in rows)
S = Image.new('RGB', (W, H), (14, 12, 10)); d = ImageDraw.Draw(S); y = 0; first = None
for r in rows:
    x = 0
    for lab, im in r:
        d.text((x + 6, y + 6), lab, fill=(216, 182, 87), font=F); S.paste(im, (x, y + T))
        if first is None and lab.startswith('AFTER') and im.width == 390: first = (x, y + T, im)
        x += im.width + G
    y += T + max(im.height for _, im in r) + G
S.save(a['out'], 'WEBP', quality=76, method=6)
if first: first[2].save(a['first'], 'WEBP', quality=84, method=6)
print(json.dumps({'sheet': [W, H], 'first': [first[0], first[1], 390, 844] if first else None}))
`;
  const name = card.toUpperCase().replace(/-/g, '_');
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ dir: OUT, layout, out: path.join(ROOT, 'records/target', name + '.webp'), first: path.join(ROOT, 'records/target/vote_first', card + '.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
}
(async () => { const a = process.argv.slice(2);
  if (a[0] === 'shot') await shot(a[1], a[2], a[3], a[4], a[5] === 'shut'); else if (a[0] === 'sheet') sheet(a[1], a[2]); })();
