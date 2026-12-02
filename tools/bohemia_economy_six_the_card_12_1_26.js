#!/usr/bin/env node
/* ECONOMY SIX's VOTE card picture (12/1/26; VAMILY rules 501(e), 503, 504(a)): THE WATER FARE, AND THE SHOP BY SIZE.
   The demo on his phone upright, his game as a stranger starts it (fog off so the towns can be reached by the driver):
     row 1: the raftman's card on the first rain (the wash raft, three men) | the boatman's card at BOULDER BEACH (the lake boat):
            each destination's fare, Battle Brothers' harbor (distance times men);
     row 2: a camp's arms stall (the market, x0.95) | a town's gun shop (x1.02 x1.25);
     row 3: a fortress's gun shop (x1.10 x1.25) with the shelf's clock (NEW STOCK ...) | the same fortress's armour shop.
   Writes records/target/ECONOMY_SIX_THE_WATER_FARE_AND_THE_SHOP_BY_SIZE_12_1.webp and
   records/target/vote_first/economy6-the-water-fare-and-the-shop-by-size-12-1.webp (row 2, the town's gun shop).
   Run: node tools/bohemia_economy_six_the_card_12_1_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'economy6_the_card');
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* the label: the size, the shop's own, the town's card, the standing (each only when it moves the price) */
const words = i => 'x' + i.size.toFixed(2) + ' SIZE' + (i.shop !== 1 ? ' x' + i.shop.toFixed(2) + ' SHOP' : ' MARKET') + (Math.abs(i.card - 1) > 1e-6 ? ' x' + (+i.card).toFixed(2) + ' CARD' : '') + (Math.abs(i.rel) > 1e-6 ? ' -' + i.rel.toFixed(2) + ' STANDING' : '');

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await D.open({ keepCards: true, profile: 'phone_portrait', fog: false });
  const fr = d.fr, pg = d.page, errs = [], shots = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shoot = async (name, loc, label) => { const file = path.join(OUT, name + '.png'); await loc.screenshot({ path: file }); shots.push({ label, file }); return file; };
  /* a shop: from the sheet's top to where his bag begins (the shelf, its clock and its prices; the empty bag left out) */
  const shootShop = async (name, sf, label) => { const file = path.join(OUT, name + '.png'), fb = await (await sf.frameElement()).boundingBox();
    const r = await sf.evaluate(() => { const sh = document.getElementById('sheet').getBoundingClientRect(), bag = [...document.querySelectorAll('#sheet .gridh')].find(h => /YOUR BAG/.test(h.textContent));
      const b = bag ? bag.getBoundingClientRect().top : sh.top + 420; return { x: sh.left, y: sh.top, w: sh.width, h: Math.max(120, b - sh.top + 4) }; });
    await pg.screenshot({ path: file, clip: { x: fb.x + r.x, y: fb.y + r.y, width: r.w, height: r.h } }); shots.push({ label, file }); return file; };
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => !!(window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.lakePainted === om.seed && window.BohemiaRoadEvents && typeof ctBases === 'function' && ctBases())).catch(() => false)) break; await sleep(500); }
    for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
    /* row 1: the raft on the first rain, then the boat */
    const raft = await fr.evaluate(() => { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
      DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
      const st = BohemiaRainRaft.stops().filter(s => s.kind === 'raft'); city.x = st[0].land[0]; city.y = st[0].land[1]; CITY_GLIDE.tx = null; setZoomAt(2.4); camHold(); render();
      BohemiaRainRaft.offer(st[0].id); return { from: st[0].name, o: BohemiaRainRaft.offered }; });
    await sleep(1500);
    await shoot('raft', fr.locator('#roadcard'), 'THE RAFT, FIRST RAIN, ' + raft.o.men + ' MEN');
    await fr.evaluate(() => { try { BohemiaRoadEvents.close(); } catch (e) {} });
    await sleep(600);
    const boat = await fr.evaluate(() => { const b = BohemiaRainRaft.stops().find(s => s.name === 'BOULDER BEACH'); city.x = b.land[0]; city.y = b.land[1]; CITY_GLIDE.tx = null; render(); BohemiaRainRaft.offer(b.id); return { o: BohemiaRainRaft.offered }; });
    await sleep(4500);   /* the boatman's words type out */
    await shoot('boat', fr.locator('#roadcard'), 'THE BOAT, BOULDER BEACH, ' + boat.o.men + ' MEN');
    await fr.evaluate(() => { try { BohemiaRoadEvents.close(); } catch (e) {} });
    console.log('raft', JSON.stringify(raft.o.dests), 'boat', JSON.stringify(boat.o.dests));
    /* rows 2 and 3: the gear shops in a camp, a town, a fortress (places whose own roll opens them) */
    const pick = await fr.evaluate(() => { const A = townMixAll(), out = {};
      for (const n in A) { const t = A[n].tier, o = A[n].open; if (t === 'camp' && o.indexOf('arms') >= 0 && !out.camp) out.camp = [n, 'arms'];
        if (t === 'town' && o.indexOf('smith') >= 0 && !out.town) out.town = [n, 'smith'];
        if (t === 'fortress' && o.indexOf('smith') >= 0 && o.indexOf('armourer') >= 0 && !out.fortress) out.fortress = [n, 'smith']; }
      return out; });
    console.log('pick', JSON.stringify(pick));
    const into = async (nm, k) => {
      await fr.evaluate(async nm => { try { loopClose(); } catch (e) {} const bs = ctBases(), b = bs[nm]; city.x = b.x | 0; city.y = b.y | 0; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); }, nm);
      let sf = null; for (let i = 0; i < 50 && !sf; i++) { await sleep(400); for (const x of pg.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) if (await x.evaluate(n => { try { return BohemiaSettlement.ready() && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n; } catch (e) { return false; } }, nm).catch(() => false)) sf = x; }
      if (!sf) return null; await sleep(1500);
      await sf.evaluate(() => { try { document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {} });
      const w = await sf.evaluate(k => BohemiaSettlement.where(k), k), fb = await (await sf.frameElement()).boundingBox();
      for (let t = 0; t < 4 && w; t++) { await pg.touchscreen.tap(fb.x + w.x, fb.y + w.y); await sleep(1300); if (await sf.evaluate(k => BohemiaSettlement.state.open === k, k)) break; await sleep(800); }
      const info = await sf.evaluate(() => { const S = BohemiaSettlement.state, R = BohemiaSettlement._price(null), h = document.getElementById('newstock');
        return { open: S.open, tier: S.place.tier, size: BohemiaStallPrices.townMult(R.file, R.ctx), shop: BohemiaStallPrices.shopMult(R.file, S.open), card: R.ctx.buyMult, rel: R.ctx.relBuySub, head: h ? h.textContent : '',
          items: (S.stock[S.open] || []).slice(0, 4).map(it => it.base + '->' + it.price) }; });
      await sf.evaluate(() => { const g = document.getElementById('shelfgrid'); if (g) g.scrollIntoView({ block: 'center' }); });
      await sleep(500);
      return { sf, info };
    };
    for (const [tier, label] of [['camp', 'CAMP STALL'], ['town', 'TOWN GUN SHOP'], ['fortress', 'FORT GUN SHOP']]) {
      if (!pick[tier]) continue; const r = await into(pick[tier][0], pick[tier][1]); if (!r) continue; console.log(tier, pick[tier][0], JSON.stringify(r.info));
      await shootShop(tier, r.sf, label + ' (' + pick[tier][0].toUpperCase() + '): ' + words(r.info));
    }
    if (pick.fortress) { const r = await into(pick.fortress[0], 'armourer'); if (r) { console.log('armourer', JSON.stringify(r.info)); await shootShop('fortress_armour', r.sf, 'FORT ARMOUR SHOP: ' + words(r.info)); } }
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  } finally { await d.close(); }
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 26)
except Exception: F = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
W = 1080
ims = [(x, im.resize((W, max(1, int(im.height * W / im.width))))) for (x, im) in ims]
G = 16; T = 44; R = (len(ims) + 1) // 2
rows = [max(ims[i][1].height for i in range(r * 2, min(len(ims), r * 2 + 2))) for r in range(R)]
sheet = Image.new('RGB', (W * 2 + G, sum(rows) + R * (T + G)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
Y = 0
for r in range(R):
    for c in range(2):
        k = r * 2 + c
        if k >= len(ims): continue
        x, im = ims[k]; X = c * (W + G)
        d.text((X + 8, Y + 8), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
    Y += rows[r] + T + G
sheet.save(a['out'], 'WEBP', quality=78, method=6)
first = ims[3][1] if len(ims) > 3 else ims[0][1]
first.save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'ECONOMY_SIX_THE_WATER_FARE_AND_THE_SHOP_BY_SIZE_12_1.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'economy6-the-water-fare-and-the-shop-by-size-12-1.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ shots, errors: errs }, null, 1));
  console.log('errors', JSON.stringify(errs));
})();
