#!/usr/bin/env node
/* WORLD 26's VOTE card picture (12/5/26; ask rows 871, 872, 873): THE KENNEL AND THE YARD OPEN, A SHUT SHOP GOES DARK. The demo on his
   phone upright (390 x 844), the stranger's game (fog on), the same moment twice, BEFORE | AFTER:
     row 1, a finger on the kennel (Anarchists): nothing opened (the way it was; the finger drawn where it lands) | the dog man and his war dog;
     row 2, a finger on the yard (the Remnants): nothing | the yard's three lessons and his men's prices;
     row 3, a town with its doctor and barber shut: their fronts lit as COOK drew them (window.__DEAD_SIGNS_LIT, the way it was) | the
            fronts off, the shutters down, and the hall's sign its men.
   Writes records/target/WORLD26_THE_KENNEL_AND_THE_YARD_12_5.webp and records/target/vote_first/world26-the-kennel-and-the-yard-12-5.webp
   (row 1, after). Run: node tools/bohemia_world26_the_kennel_and_the_yard_card_12_5_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'world26_the_kennel_and_the_yard');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [], shots = [], info = {};
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async (name) => { const file = path.join(OUT, name + '.png'); await pg.screenshot({ path: file }); return file; };
  try {
    for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!townMixAll())) break; await pg.waitForTimeout(500); }
    /* into a town through the map's own door, the town's pictures and people in; the door k on the glass */
    const into = (nm, k, tapIt, lit) => fr.evaluate(async (a) => { const sl = ms => new Promise(r => setTimeout(r, ms));
      try { loopClose(); } catch (e) {} const b = ctBases()[a.nm]; loopOpenTown({ name: a.nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(a.nm) });
      const W = LOOP.frame.contentWindow; for (let i = 0; i < 80; i++) { await sl(250); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === a.nm) break; }
      W.__DEAD_SIGNS_LIT = !!a.lit; await sl(4500); try { W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
      try { W.BohemiaSettlement._hide(); } catch (e) {} await sl(300);
      const fb = window.frameElement ? window.frameElement.getBoundingClientRect() : { left: 0, top: 0 }, sf = LOOP.frame.getBoundingClientRect();
      let pt = a.k ? W.BohemiaSettlement.where(a.k) : null; await sl(500); pt = a.k ? W.BohemiaSettlement.where(a.k) : null;
      if (a.tapIt && pt) { const cv = W.document.getElementById('cv'), cr = cv.getBoundingClientRect(), o = { clientX: pt.x, clientY: pt.y, pointerId: 9, bubbles: true, isPrimary: true, pointerType: 'touch' };
        cv.dispatchEvent(new W.PointerEvent('pointerdown', o)); await sl(60); W.dispatchEvent(new W.PointerEvent('pointerup', o)); await sl(1800); }
      return { open: W.BohemiaSettlement.state.open, mix: W.__TOWN_MIX_HERE, x: pt ? fb.left + sf.left + pt.x : null, y: pt ? fb.top + sf.top + pt.y : null, kennel: W.__THE_KENNEL || null, yard: W.__TOWN_YARD || null, dead: W.__DEAD_SIGNS_DRAWN || null }; }, { nm, k, tapIt, lit });
    /* row 1: the kennel */
    const k0 = await into('Anarchists', 'dogs', false), a0 = await shot('kennel_before');
    const k1 = await into('Anarchists', 'dogs', true), a1 = await shot('kennel_after');
    shots.push({ label: 'BEFORE  TAP THE KENNEL: NOTHING', file: a0, finger: k0.x != null ? [k0.x, k0.y] : null });
    shots.push({ label: 'AFTER  THE DOG MAN SELLS A WAR DOG', file: a1 });
    info.kennel = { before: k0.open, after: k1.open, dogs: k1.kennel };
    /* row 2: the yard */
    const y0 = await into('Remnants', 'train', false), b0 = await shot('yard_before');
    const y1 = await into('Remnants', 'train', true), b1 = await shot('yard_after');
    shots.push({ label: 'BEFORE  TAP THE YARD: NOTHING', file: b0, finger: y0.x != null ? [y0.x, y0.y] : null });
    shots.push({ label: 'AFTER  THREE LESSONS, PRICED BY LEVEL', file: b1 });
    info.yard = { before: y0.open, after: y1.open, yard: y1.yard };
    /* row 3: a shut shop goes dark: the town with the most of its doctor, barber and bar shut */
    const shutTown = await fr.evaluate(() => { const A = townMixAll(), L = ['clinic', 'barber', 'bar']; return Object.keys(A).filter(n => A[n].tier !== 'fortress').sort((a, b) => L.filter(k => A[b].open.indexOf(k) < 0).length - L.filter(k => A[a].open.indexOf(k) < 0).length)[0]; });
    const s0 = await into(shutTown, 'hall', false, true), c0 = await shot('shut_before');
    const s1 = await into(shutTown, 'hall', false, false), c1 = await shot('shut_after');
    await fr.evaluate(() => { try { LOOP.frame.contentWindow.__DEAD_SIGNS_LIT = false; } catch (e) {} });
    shots.push({ label: 'BEFORE  SHUT, BUT THE SIGNS STILL LIT', file: c0 });
    shots.push({ label: 'AFTER  SHUT SHOPS DARK, THE HALL: MEN', file: c1 });
    info.shut = { town: shutTown, shut: (s1.mix || {}).boarded, dead: s1.dead };
  } finally { await d.close(); }
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 17)
except Exception: F = ImageFont.load_default()
ims = []
for x in s:
    im = Image.open(x['file']).convert('RGB'); k = im.width / 390.0
    if x.get('finger'):
        dr = ImageDraw.Draw(im); fx, fy = x['finger'][0] * k, x['finger'][1] * k; R = 22 * k
        dr.ellipse((fx - R, fy - R, fx + R, fy + R), outline=(255, 214, 90), width=int(3 * k))
    ims.append((x, im.resize((390, int(im.height / k)), Image.LANCZOS)))
W = max(i[1].width for i in ims); H = max(i[1].height for i in ims); G = 12; T = 30; R = (len(ims) + 1) // 2
sheet = Image.new('RGB', (W * 2 + G, R * (H + T + G)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for k, (x, im) in enumerate(ims):
    col, row = k % 2, k // 2; X = col * (W + G); Y = row * (H + T + G)
    d.text((X + 6, Y + 6), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
sheet.save(a['out'], 'WEBP', quality=76, method=6)
ims[1][1].save(a['first'], 'WEBP', quality=82, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [W + G, T, ims[1][1].width, ims[1][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'WORLD26_THE_KENNEL_AND_THE_YARD_12_5.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'world26-the-kennel-and-the-yard-12-5.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} }
  try { fs.rmdirSync(OUT); } catch (e) {}
  console.log(JSON.stringify(info).slice(0, 1500));
  console.log('errors', JSON.stringify(errs));
})();
