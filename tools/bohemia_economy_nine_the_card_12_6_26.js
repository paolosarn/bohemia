#!/usr/bin/env node
/* ECONOMY NINE's VOTE card picture (12/6/26; the coordinator's VAMILY: 'WORLD TWENTY-SIX opened the kennel (BUY about 40): check the
   dog's price against Battle Brothers' kennel, in the one battery table'; ECONOMY SEVEN's NEXT (d): a town with three working places
   beside it reads 1.19 on the page). The town screen on his phone upright (slices/BOHEMIA_SETTLEMENT_SCREEN.html, 390 x 844):
     1 Anarchists' kennel: the dog man, the Guard Dog at its price (Battle Brothers' kennel: three quarters of the dog's worth, the town's
       own on top)
     2 a fortress's gun shop with no working places beside it (x1.10)
     3 the same gun shop, the same delivery, with three working places beside it and one burned (x1.19: every price up)
   Writes records/target/ECONOMY_NINE_THE_DOG_AND_THE_PLACES_BESIDE_12_6.webp and
   records/target/vote_first/economy9-the-dog-at-the-kennel-12-6.webp (picture 1).
   Run: node tools/bohemia_economy_nine_the_card_12_6_26.js */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(require('os').tmpdir(), 'bohemia_economy9_card');
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]); const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }), p = await ctx.newPage();
  const errs = [], shots = [], log = {};
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  const shootSheet = async (name, label) => { const file = path.join(OUT, name + '.png');
    const r = await p.evaluate(() => { const sh = document.getElementById('sheet').getBoundingClientRect(), bag = [...document.querySelectorAll('#sheet .gridh')].find(h => /YOUR BAG/.test(h.textContent));
      const bt = bag ? bag.getBoundingClientRect().top : sh.top + 520; return { x: sh.left, y: Math.max(0, sh.top), w: sh.width, h: Math.min(844 - Math.max(0, sh.top), Math.max(160, bt - sh.top + 4)) }; });
    await p.screenshot({ path: file, clip: { x: r.x, y: r.y, width: r.w, height: r.h } }); shots.push({ label, file }); return file; };
  const open = async (pl, cash) => { await p.evaluate(([pl, c]) => { const x = document.getElementById('close'); if (BohemiaSettlement.state.open && x) x.click(); BohemiaSettlement.open({ place: pl, traits: [], day: 1, batteries: c || 400 }); }, [pl, cash]); await sleep(2500); };
  const finger = async k => { for (let t = 0; t < 4; t++) { const w = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!w) return false; await p.touchscreen.tap(w.x, w.y); await sleep(1300); if (await p.evaluate(k => BohemiaSettlement.state.open === k, k)) return true; } return false; };
  try {
    await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaDogStall && BohemiaDogStall.ready(), null, { timeout: 60000 });
    /* 1 THE KENNEL */
    await open({ tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs'], shops: ['bar', 'dogs'], posts: [] });
    log.kennel = await finger('dogs');
    await sleep(2500);   /* the dog man's words type out */
    log.dog = await p.evaluate(() => window.__THE_KENNEL || null);
    if (log.kennel) await shootSheet('kennel', 'THE KENNEL: A TRAINED DOG, ' + ((log.dog && log.dog.dogs[0]) ? log.dog.dogs[0].price : '?') + ' BATTERIES');
    /* 2 and 3 a fortress's gun shop, then the same with three working places beside it and one burned */
    const FORT = { tier: 'fortress', name: 'BLUE DIAMOND' };
    for (const [name, att, label] of [['none', [], 'A FORTRESS GUN SHOP, NOTHING BESIDE: x1.10'],
      ['three', [{ id: 'ore_smelters', active: true }, { id: 'stone_watchtower', active: true }, { id: 'wheat_fields', active: true }, { id: 'lumber_camp', active: false }], 'THE SAME, 3 PLACES WORKING BESIDE: x1.19']]) {
      await open(Object.assign({ attached: att }, FORT), 3000);
      if (!(await finger('smith'))) continue;
      await p.evaluate(() => { const g = document.getElementById('shelfgrid'); if (g) g.scrollIntoView({ block: 'center' }); });
      await sleep(600);
      log[name] = await p.evaluate(() => { const R = BohemiaSettlement._price(null), S = BohemiaSettlement.state; return { attached: R.ctx.attached, mult: BohemiaStallPrices.townMult(R.file, R.ctx), items: (S.stock.smith || []).map(it => it.id + ' ' + it.base + '->' + it.price) }; });
      await shootSheet(name, label);
    }
  } finally { await b.close(); srv.close(); }
  console.log(JSON.stringify(log).slice(0, 1800));
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 22)
except Exception: F = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
W = 720; G = 16; T = 42
ims = [(x, im.resize((W, max(1, int(im.height * W / im.width))))) for (x, im) in ims]
H = max(im.height for (_, im) in ims) + T
sheet = Image.new('RGB', (len(ims) * W + (len(ims) - 1) * G, H), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for i, (x, im) in enumerate(ims):
    X = i * (W + G); d.text((X + 6, 10), x['label'][:52], fill=(216, 182, 87), font=F); sheet.paste(im, (X, T))
sheet.save(a['out'], 'WEBP', quality=80, method=6)
ims[0][1].save(a['first'], 'WEBP', quality=86, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [ims[0][1].width, ims[0][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'ECONOMY_NINE_THE_DOG_AND_THE_PLACES_BESIDE_12_6.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'economy9-the-dog-at-the-kennel-12-6.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  console.log('errors', JSON.stringify(errs));
})();
