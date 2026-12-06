#!/usr/bin/env node
/* ECONOMY ELEVEN's second VOTE card picture (12/6/26; VAMILY rule 522(d): 'sold quietly to the stew vendors... refused by the Church').
   The town screen on his phone upright, his stash three pistols, a cut of bull meat and a sack, the sack tapped in the gear shop's bag:
     1 BEFORE (main before this build, from a clean worktree when one is given): the Remnants' armourer buys the sack for 1
     2 NOW: the Remnants (no stew pot): the sack's tile says NO, NOBODY HERE BUYS IT, the stew pots do
     3 NOW: the Mob's smith (a stew town): it sells
   Writes records/target/ECONOMY_ELEVEN_THE_SACK_STAYS_12_6.webp and records/target/vote_first/economy11-the-sack-stays-12-6.webp.
   Run: node tools/bohemia_economy_eleven_the_sack_card_12_6_26.js [<a clean worktree of main before the build>] */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), BEFORE = process.argv[2] && fs.existsSync(process.argv[2]) ? path.resolve(process.argv[2]) : null;
const OUT = path.join(require('os').tmpdir(), 'bohemia_economy11_sack_card');
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FORT = { tier: 'fortress', name: 'Remnants', mixFor: 'Remnants', mix: ['smith', 'armourer', 'bar'], shops: ['armourer', 'bar', 'smith', 'training'], posts: ['stone_watchtower', 'fortified_outpost'] };
const KENNEL = { tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs'], shops: ['bar', 'dogs'], posts: [] };

function serve(root) {
  const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]); const f = path.join(root, u.replace(/^\/+/, ''));
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
/* his stash: three pistols looted off a fight, a cut of bull meat and a sack (WORLD 27's cuts) */
const SEED = () => { const S = BohemiaSettlement.state, gun = (S.stock.smith || []).find(it => /pistol/i.test(it.id)) || (S.stock.smith || [])[0];
  const pistol = n => Object.assign(JSON.parse(JSON.stringify(gun)), { name: 'Pistol', looted: true, keep: false, paid: undefined, cond: n, condMax: 100 });
  const cut = { id: 'meat', kind: 'meat', meat: 'meat', beast: 'feral_bull', kg: 40, base: 10, name: 'feral bull meat, fresh, 19h', nums: 'FRESH FERAL BULL MEAT. ANY STALL BUYS IT. IT TURNS IN ABOUT A DAY.', fresh: 1140, keep: false };
  const sack = { id: 'mystery_meat', kind: 'meat', meat: 'mystery', kg: 31, base: 62, name: 'meat in a sack, 19h', nums: 'MEAT IN A SACK. THE STEW POTS BUY IT AND DON\'T ASK.', fresh: 1140, keep: false };
  S.stash = [pistol(100), pistol(60), pistol(55), cut, sack]; try { localStorage.setItem('bohemia.bag.v1', JSON.stringify(S.stash)); } catch (e) {} };

async function shotsFrom(root, which) {
  const srv = await serve(root), b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }), p = await ctx.newPage();
  const errs = [], out = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear(); } } catch (e) {} });
  try {
    await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.__THE_DOG_FOR_SALE && window.BohemiaDogStall && BohemiaDogStall.ready(), null, { timeout: 60000 });
    const open = async pl => { await p.evaluate(pl => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); BohemiaSettlement.open({ place: pl, traits: [], day: 1, batteries: 400 }); }, pl); await sleep(1500); };
    const sheetShot = async (label, focus) => {
      const clip = await p.evaluate(f => { const sh = document.getElementById('sheet'); if (!sh) return null; const el = f ? document.querySelector(f) : null; if (el) el.scrollIntoView({ block: 'end' });
        const r = sh.getBoundingClientRect(); return { x: r.left, y: Math.max(0, r.top), width: r.width, height: Math.min(844, r.bottom) - Math.max(0, r.top) }; }, focus);
      await sleep(500); if (!clip) return; const file = path.join(OUT, which + out.length + '.png'); await p.screenshot({ path: file, clip }); out.push({ label, file }); };
    const sackShot = async (pl, shop, label) => {
      await open(pl); await p.evaluate(SEED);
      await p.evaluate(k => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); BohemiaSettlement._sheet(k); }, shop); await sleep(900);
      await p.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].find(e => e.dataset.id === 'mystery_meat'); if (t) { t.scrollIntoView({ block: 'center' }); t.click(); } }); await sleep(700);
      await p.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].find(e => e.dataset.id === 'mystery_meat'); if (t) t.scrollIntoView({ block: 'center' }); }); await sleep(400);
      await sheetShot(label, null); };
    await sackShot(FORT, 'armourer', which === 'before' ? 'BEFORE: THE ARMOURER BUYS THE SACK' : 'NOW: NOBODY HERE BUYS THE SACK');
    if (which === 'now') await sackShot({ tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'armourer', 'bar'], shops: ['armourer', 'bar', 'smith'], posts: [] }, 'smith', 'NOW: THE MOB\'S STEW TOWN TAKES IT');
  } finally { await b.close(); srv.close(); }
  return { out, errs };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const shots = [], errs = [];
  if (BEFORE) { const r = await shotsFrom(BEFORE, 'before'); shots.push(...r.out); errs.push(...r.errs); }
  const r = await shotsFrom(ROOT, 'now'); shots.push(...r.out); errs.push(...r.errs);
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 22)
except Exception: F = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
W = 560; G = 16; T = 42
ims = [(x, im.resize((W, max(1, int(im.height * W / im.width))))) for (x, im) in ims]
H = max(im.height for (_, im) in ims) + T
sheet = Image.new('RGB', (len(ims) * W + (len(ims) - 1) * G, H), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for i, (x, im) in enumerate(ims):
    X = i * (W + G); d.text((X + 6, 10), x['label'][:40], fill=(216, 182, 87), font=F); sheet.paste(im, (X, T))
sheet.save(a['out'], 'WEBP', quality=78, method=6)
first = [im for (x, im) in ims if x['label'].startswith('NOW')][0]
first.save(a['first'], 'WEBP', quality=84, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [first.width, first.height], 'n': len(ims)}))
`;
  const o = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'ECONOMY_ELEVEN_THE_SACK_STAYS_12_6.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'economy11-the-sack-stays-12-6.webp') })], { encoding: 'utf8' });
  console.log(o.stdout.trim(), o.stderr.trim().slice(0, 400));
  console.log('errors', JSON.stringify(errs));
})();
