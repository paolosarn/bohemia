#!/usr/bin/env node
/* ECONOMY SEVEN's VOTE card picture (12/4/26; EYES 3's ask row 838, VAMILY rule 504(a), rule 495): THE SHELF FOLLOWS THE CLOCK, AND ONE
   BATTERY IS ONE BATTERY. The demo on his phone upright, THE LONE WOLF (one man), fog off so the driver can reach a town:
     1 the boatman's card at a Lake Mead dock for a man alone: 'Just you, so it's one battery a trip' (EYES heard '1 of you... 1 batteries')
     2 a town's gun shop the day before its delivery: NEW STOCK TOMORROW over this delivery's shelf
     3 the same gun shop after he rests there into the delivery day (the map's rest clock, the message the map sends while he heals in a
       town): NEW STOCK TODAY over the delivery's new roll (it was the old roll under a TODAY sign)
   Writes records/target/ECONOMY_SEVEN_THE_SHELF_AND_ONE_BATTERY_12_4.webp and
   records/target/vote_first/economy7-the-shelf-follows-the-clock-12-4.webp (picture 3).
   Run: node tools/bohemia_economy_seven_the_card_12_4_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'economy7_the_card');
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await D.open({ keepCards: true, profile: 'phone_portrait', fog: false, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'wolf'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, pg = d.page, errs = [], shots = [], log = {};
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shoot = async (name, loc, label) => { const file = path.join(OUT, name + '.png'); await loc.screenshot({ path: file }); shots.push({ label, file }); return file; };
  const shootShop = async (name, sf, label) => { const file = path.join(OUT, name + '.png'), fb = await (await sf.frameElement()).boundingBox();
    const r = await sf.evaluate(() => { const sh = document.getElementById('sheet').getBoundingClientRect(), bag = [...document.querySelectorAll('#sheet .gridh')].find(h => /YOUR BAG/.test(h.textContent));
      const b = bag ? bag.getBoundingClientRect().top : sh.top + 420; return { x: sh.left, y: sh.top, w: sh.width, h: Math.max(120, b - sh.top + 4) }; });
    await pg.screenshot({ path: file, clip: { x: fb.x + r.x, y: fb.y + r.y, width: r.w, height: r.h } }); shots.push({ label, file }); return file; };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && typeof crewCount === 'function' && window.BohemiaRainRaft && BohemiaRainRaft.data && window.BohemiaRoadEvents && typeof ctBases === 'function' && ctBases() && window.TOWN_CLOCK && TOWN_CLOCK.data, null, { timeout: 300000 });
    for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
    await sleep(1500);
    /* 1 the boatman, a man alone: the dock whose line carries the fare */
    const boat = await fr.evaluate(() => { try { loopSettleBats(Math.max(loopBats(), 400), 'the card'); } catch (e) {}
      const RR = BohemiaRainRaft, docks = RR.stops().filter(s => s.kind === 'boat');
      for (let r = 0; r < 2; r++) for (const s of docks) { RR.rides = r; city.x = s.land[0]; city.y = s.land[1]; CITY_GLIDE.tx = null; render();
        if (!RR.offer(s.id)) continue; const el = document.getElementById('roadcard'); if (el && /a trip/.test(el.textContent) && (RR.offered.dests[0] || {}).price === 1) return { dock: s.name, men: crewCount(), o: RR.offered, rides: r };
        try { BohemiaRoadEvents.close(); } catch (e) {} }
      return null; });
    log.boat = boat;
    await sleep(4500);   /* the boatman's words type out */
    if (boat) await shoot('boat', fr.locator('#roadcard .rc'), 'THE BOATMAN, A MAN ALONE: "ONE BATTERY"');
    await fr.evaluate(() => { try { BohemiaRoadEvents.close(); } catch (e) {} BohemiaRainRaft.rides = 0; });
    await sleep(600);
    /* 2 and 3 a town's gun shop the day before its delivery, then rested into it */
    const pick = await fr.evaluate(() => { const A = townMixAll(), F = TOWN_CLOCK.data, C = BohemiaTownClock;
      for (const n in A) { const o = A[n].open; if (o.indexOf('smith') < 0) continue; const nx = C.next(F, 'stock', n, 4); return { name: n, tier: A[n].tier, before: nx - 1, dIn: nx }; } return null; });
    log.pick = pick;
    let sf = null;
    if (pick) {
      await fr.evaluate(p => { DAY.day = p.before; DAY.min = 10 * 60; daySync(); try { loopClose(); } catch (e) {} const b = ctBases()[p.name]; city.x = b.x | 0; city.y = b.y | 0; loopOpenTown({ name: p.name, x: b.x | 0, y: b.y | 0, tier: mapTierOf(p.name) }); }, pick);
      for (let i = 0; i < 50 && !sf; i++) { await sleep(400); for (const x of pg.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) if (await x.evaluate(n => { try { return BohemiaSettlement.ready() && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n; } catch (e) { return false; } }, pick.name).catch(() => false)) sf = x; }
    }
    if (sf) {
      await sleep(1500);
      await sf.evaluate(() => { try { document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {} });
      const w = await sf.evaluate(() => BohemiaSettlement.where('smith')), fb = await (await sf.frameElement()).boundingBox();
      for (let t = 0; t < 4 && w; t++) { await pg.touchscreen.tap(fb.x + w.x, fb.y + w.y); await sleep(1300); if (await sf.evaluate(() => BohemiaSettlement.state.open === 'smith')) break; await sleep(800); }
      const read = () => sf.evaluate(() => { const S = BohemiaSettlement.state, h = document.getElementById('newstock'); return { day: S.mapDay, head: h ? h.textContent : '', items: (S.stock.smith || []).map(it => it.id + ' ' + it.price) }; });
      await sf.evaluate(() => { const g = document.getElementById('shelfgrid'); if (g) g.scrollIntoView({ block: 'center' }); });
      await sleep(500);
      log.before = await read();
      await shootShop('before', sf, 'GUN SHOP, DAY ' + pick.before + ': ' + log.before.head);
      /* he rests here into the delivery day: the message the map's rest clock sends the town he heals in */
      await fr.evaluate(p => { DAY.day = p.dIn; DAY.min = 10 * 60; daySync(); LOOP.frame.contentWindow.postMessage({ type: 'BOHEMIA_CAMP_TIME', day: p.dIn, min: 600, night: false, hours: 24, town: p.name }, '*'); }, pick);
      await sleep(1800);
      await sf.evaluate(() => { const g = document.getElementById('shelfgrid'); if (g) g.scrollIntoView({ block: 'center' }); });
      await sleep(500);
      log.after = await read();
      await shootShop('after', sf, 'RESTED A DAY: ' + log.after.head + ', NEW SHELF');
    }
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  } finally { await d.close(); }
  console.log(JSON.stringify(log).slice(0, 1600));
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 24)
except Exception: F = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
W = 720; G = 16; T = 42
ims = [(x, im.resize((W, max(1, int(im.height * W / im.width))))) for (x, im) in ims]
left = ims[:1]; right = ims[1:]
HR = sum(im.height + T for (_, im) in right) + G * max(0, len(right) - 1)
HL = sum(im.height + T for (_, im) in left)
cols = 2 if right else 1
sheet = Image.new('RGB', (cols * W + (cols - 1) * G, max(HL, HR)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
def put(x, im, X, Y):
    d.text((X + 6, Y + 9), x['label'][:46], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
Y = 0
for (x, im) in left: put(x, im, 0, Y); Y += im.height + T
Y = 0
for (x, im) in right: put(x, im, W + G, Y); Y += im.height + T + G
sheet.save(a['out'], 'WEBP', quality=82, method=6)
ims[-1][1].save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [ims[-1][1].width, ims[-1][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'ECONOMY_SEVEN_THE_SHELF_AND_ONE_BATTERY_12_4.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'economy7-the-shelf-follows-the-clock-12-4.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ shots, log, errors: errs }, null, 1));
  console.log('errors', JSON.stringify(errs));
})();
