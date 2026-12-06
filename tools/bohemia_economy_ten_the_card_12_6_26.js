#!/usr/bin/env node
/* ECONOMY TEN's VOTE card picture (12/6/26; VAMILY rule 528(b), Paolo 12/6: 'fluctuate the price a lot more... if it's gonna be
   positive, it has to really feel great, instantly'). The town screen's stall on his phone upright (slices/BOHEMIA_SETTLEMENT_SCREEN.html,
   390 x 844), the trade goods, one good tapped so the strip says why:
     1 the Cartel, a roll of hides carried in, the road to the Remnants cut (the canon war): ROAD CUT: DOUBLED
     2 the Mob's fortress, pawnshop gold carried in, the Mob ran out of it: SHORT HERE: MORE THAN DOUBLED
     3 the Reds, who make the gold, a big batch in: A GLUT HERE: HALVED (cheap to buy)
   Writes records/target/ECONOMY_TEN_PRICES_SWING_HARD_12_6.webp and records/target/vote_first/economy10-prices-swing-hard-12-6.webp.
   Run: node tools/bohemia_economy_ten_the_card_12_6_26.js */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(require('os').tmpdir(), 'bohemia_economy10_card');
const SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js')), F = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/stall_prices.json'), 'utf8'));
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const CODE = 'CARD';
/* find the days from the engine itself, so the card shows what the game would */
function dayOf(good, place, tier, cause, cut, min) {
  for (let d = 0; d < 400; d++) { const c = { place, tier, day: d, code: CODE, cut: cut || [], season: 'spring' }, w = SP.tradeWhy(F, good, c);
    if (w && w.cause === cause && (!min || w.mult >= min)) return d; }
  return 0;
}
const SHOTS = [
  { label: 'ROAD CUT: THE CARTEL, HIDES', place: { tier: 'town', name: 'Cartel' }, good: 'hides', from: 'Remnants', paid: 30, side: 'sell', cut: ['Remnants'], day: dayOf('hides', 'Cartel', 'town', 'road_cut', ['Remnants']) },
  { label: 'SHORT: THE MOB, GOLD', place: { tier: 'fortress', name: 'Mob' }, good: 'pawn_gold', from: 'Reds', paid: 53, side: 'sell', cut: [], day: dayOf('pawn_gold', 'Mob', 'fortress', 'short', [], 2.2) },
  { label: 'A GLUT: THE REDS MAKE GOLD', place: { tier: 'town', name: 'Reds' }, good: 'pawn_gold', from: null, paid: null, side: 'buy', cut: [], day: dayOf('pawn_gold', 'Reds', 'town', 'glut', []) }
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]); const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }), p = await ctx.newPage();
  const errs = [], shots = [], log = [];
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  try {
    await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 60000 });
    await sleep(800);
    for (const s of SHOTS) {
      const bag = s.from ? [SP.tradeItem(F, s.good, { place: s.from, paid: s.paid, day: 0 })] : [];
      const tap = await p.evaluate(async ([s, bag, code]) => { const x = document.getElementById('close'); if (BohemiaSettlement.state.open && x) x.click();
        BohemiaSettlement.open({ place: s.place, traits: [], day: s.day, batteries: 400, bag: bag, valley: { seed: code, cut: s.cut, robbed: [], season: 'spring', days: {} } });
        await new Promise(r => setTimeout(r, 1500)); return BohemiaSettlement.where ? BohemiaSettlement.where('stall') : null; }, [s, bag, CODE]);
      if (tap) { await p.touchscreen.tap(tap.x, tap.y); await sleep(1500); }
      const box = await p.evaluate(([good, side]) => { const ln = document.querySelector('#stallgoods .tgline[data-good="' + good + '"]'); if (!ln) return null; ln.scrollIntoView({ block: 'center' });
        const sb = ln.querySelector('.sb.' + side); return sb ? sb.getBoundingClientRect().toJSON() : null; }, [s.good, s.side]);
      if (box) { await p.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await sleep(600); }
      const r = await p.evaluate((good) => { const ln = document.querySelector('#stallgoods .tgline[data-good="' + good + '"]'), sh = document.getElementById('sheet'), w = document.querySelector('.st-what');
        const lr = ln ? ln.getBoundingClientRect() : null, gr = document.getElementById('stallgoods') ? document.getElementById('stallgoods').getBoundingClientRect() : null, st = document.getElementById('stallstrip'), sr = st ? st.getBoundingClientRect() : null;
        return { tag: ln && ln.querySelector('.tgwhy') ? ln.querySelector('.tgwhy').textContent : null, buy: ln ? ln.dataset.buy : null, sell: ln ? ln.dataset.sell : null, said: w ? w.textContent : null,
                 clip: gr ? { top: Math.min(gr.top, sr ? sr.top : gr.top), bottom: Math.max(gr.bottom, sr ? sr.bottom : gr.bottom), left: sh.getBoundingClientRect().left, width: sh.getBoundingClientRect().width } : null }; }, s.good);
      log.push(Object.assign({ label: s.label, day: s.day }, r));
      if (r.clip) { const top = Math.max(0, r.clip.top - 8), h = Math.min(844 - top, Math.max(140, r.clip.bottom - top + 8)), file = path.join(OUT, shots.length + '.png');
        await p.screenshot({ path: file, clip: { x: r.clip.left, y: top, width: r.clip.width, height: h } }); shots.push({ label: s.label, file }); }
    }
  } finally { await b.close(); srv.close(); }
  console.log(JSON.stringify(log, null, 1).slice(0, 2500));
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
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'ECONOMY_TEN_PRICES_SWING_HARD_12_6.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'economy10-prices-swing-hard-12-6.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  console.log('errors', JSON.stringify(errs));
})();
