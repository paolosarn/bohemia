#!/usr/bin/env node
/* WORLD 29's VOTE card picture (12/6/26; VAMILY rules 546, 547(b), 545, 565(d)): THE YARD, ONE LESSON, BY THE MAN.
   BEFORE: his own screenshot (records/paolo_screens/BOHEMIA_PAOLO_THE_YARD_HAS_NO_BUILDING_12_6_26.png: three lessons listed before
   the men). AFTER, the live demo, the stranger's game (fog on), walked into the Remnants through the map's own door and its yard opened
   with a real finger, then his second man tapped once in the one picker: on his phone upright (390 x 844) and on a cheap laptop
   (1366 x 768), rule 565(d)'s two sizes.
   Writes records/target/WORLD29_THE_YARD_ONE_LESSON_12_6.webp and records/target/vote_first/world29-the-yard-one-lesson-12-6.webp
   (the phone, after). Run: node tools/bohemia_world29_the_yard_card_12_6_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'world29_the_yard_card');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

async function walk(profile, file) {
  const d = await open({ profile, fog: true });
  const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  let info = null;
  try {
    for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!townMixAll())) break; await pg.waitForTimeout(500); }
    info = await fr.evaluate(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), nm = 'Remnants';
      try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) });
      const W = LOOP.frame.contentWindow; for (let i = 0; i < 80; i++) { await sl(250); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === nm) break; }
      await sl(4500); try { W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
      try { W.BohemiaSettlement._hide(); } catch (e) {} await sl(300);
      let pt = W.BohemiaSettlement.where('train'); await sl(500); pt = W.BohemiaSettlement.where('train');
      if (pt) { const cv = W.document.getElementById('cv'), o = { clientX: pt.x, clientY: pt.y, pointerId: 9, bubbles: true, isPrimary: true, pointerType: 'touch' };
        cv.dispatchEvent(new W.PointerEvent('pointerdown', o)); await sl(60); W.dispatchEvent(new W.PointerEvent('pointerup', o)); await sl(2500); }
      const cells = Array.from(W.document.querySelectorAll('#yard-pick .cell[data-pick]')), c = cells[1] || cells[0];
      if (c) { c.click(); await sl(900); }
      const btn = W.document.querySelector('#yard-pick .mp-go button.mp-fight');
      return { open: W.BohemiaSettlement.state.open, yard: W.__TOWN_YARD || null, picked: c ? c.dataset.pick : null, button: btn ? btn.textContent : null, said: (W.document.querySelector('#sbody .say p') || {}).textContent || '' }; });
    await pg.screenshot({ path: file });
  } finally { await d.close(); }
  return { info, errs };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const phone = path.join(OUT, 'phone.png'), laptop = path.join(OUT, 'laptop.png');
  const a = await walk('phone_portrait', phone), b = await walk('laptop', laptop);
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1])
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 17)
except Exception: F = ImageFont.load_default()
before = Image.open(a['before']).convert('RGB'); ph = Image.open(a['phone']).convert('RGB'); lp = Image.open(a['laptop']).convert('RGB')
H = 844; bw = round(before.width * H / before.height); before = before.resize((bw, H), Image.LANCZOS); ph = ph.resize((390, 844), Image.LANCZOS)
lw = 1366; lh = 768
G, T = 12, 30
W = max(bw + G + 390, lw); sheet = Image.new('RGB', (W, T + H + G + T + lh), (14, 12, 10)); d = ImageDraw.Draw(sheet)
d.text((6, 6), 'BEFORE  YOUR SCREENSHOT: THREE LESSONS FIRST', fill=(216, 182, 87), font=F)
d.text((bw + G + 6, 6), 'AFTER  PICK A MAN, ONE LESSON', fill=(216, 182, 87), font=F)
sheet.paste(before, (0, T)); sheet.paste(ph, (bw + G, T))
y = T + H + G; d.text((6, y + 6), 'AFTER  THE SAME YARD ON A CHEAP LAPTOP (1366 x 768)', fill=(216, 182, 87), font=F); sheet.paste(lp, (0, y + T))
sheet.save(a['out'], 'WEBP', quality=78, method=6)
ph.save(a['first'], 'WEBP', quality=84, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [bw + G, T, 390, 844]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ before: path.join(ROOT, 'records/paolo_screens/BOHEMIA_PAOLO_THE_YARD_HAS_NO_BUILDING_12_6_26.png'), phone, laptop,
    out: path.join(ROOT, 'records', 'target', 'WORLD29_THE_YARD_ONE_LESSON_12_6.webp'), first: path.join(ROOT, 'records', 'target', 'vote_first', 'world29-the-yard-one-lesson-12-6.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const f of [phone, laptop]) { try { fs.unlinkSync(f); } catch (e) {} }
  try { fs.rmdirSync(OUT); } catch (e) {}
  console.log('phone', JSON.stringify(a.info).slice(0, 700)); console.log('laptop', JSON.stringify(b.info).slice(0, 700));
  console.log('errors', JSON.stringify(a.errs.concat(b.errs)));
})();
