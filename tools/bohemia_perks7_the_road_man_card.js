#!/usr/bin/env node
/* THE ROAD MAN'S STARS, THE VOTE CARD'S PICTURE (PERKS SEVEN, 12/6/26; VAMILY rule 541; records/BOHEMIA_PERKS_SEVEN_THE_STARS_LEAD_THE_LEVEL_UP_12_6_26.md).
   The real crew screen on his phone upright (390 x 844), a man who joined on the road, his first LEVEL UP:
     BEFORE  the road's old join (stars {}, served planted): no stars, every pick on the no-star column
     AFTER   the road's join as it is: his three stars beside their picks
   Both come through the game's own pages (the road's apply({man}), the crew door, afterFight), never drawn by hand.
   node tools/bohemia_perks7_the_road_man_card.js  ->  records/target/perks7_the_stars_12_6/the_road_man.webp */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const T = require('./bohemia_perks7_the_stars_in_play.js');
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const OUT = path.join(ROOT, 'records/target/perks7_the_stars_12_6');
async function shot(plant, file) {
  const srv = await T.serve(plant), base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  try {
    const p = await ctx.newPage();
    await p.goto(base + '/__road.html'); await p.waitForFunction(() => window.BohemiaRoadEvents);
    await p.evaluate(() => { Object.keys(localStorage).forEach(k => localStorage.removeItem(k)); BohemiaRoadEvents.apply({ man: { n: 1, name: 'THE TOLL MAN', bg: 'brawler' } }, { name: 'the road' }); });
    await p.waitForTimeout(900);
    const picks = await p.evaluate(async () => { await new Promise(r => { const s = document.createElement('script'); s.src = 'engine/bohemia_origin_start.js'; s.onload = r; document.head.appendChild(s); });
      await BohemiaOriginStart.load('records/target/bb/'); return { company: BohemiaOriginStart.company('newcrew', 'full'), roster: 20, cap: 12, origin: 'newcrew' }; });
    const fr = await T.openCrew(p, base, picks, 4);
    await fr.evaluate(() => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => m.name === 'THE TOLL MAN'), m = S.crew[i];
      BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: BohemiaRoster.xpFor(2) + 1 }]); BohemiaRosterScreen.choose(i); });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: file });
    return await fr.evaluate(() => { const m = BohemiaRosterScreen.state.crew.find(x => x.name === 'THE TOLL MAN'); return { stars: m.stars, gains: (m.rolls || [])[0] && m.rolls[0].gains }; });
  } finally { await b.close(); srv.close(); }
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = path.join(require('os').tmpdir(), 'perks7_card'); fs.mkdirSync(tmp, { recursive: true });
  const before = await shot({ '/slices/bohemia_road_events.js': [['stars: RO ? RO.talents(R) : {}', 'stars: {}']], '/engine/bohemia_hire_lock.js': [["d.from === 'road' && RO && RO.talents", "false && RO"]] }, path.join(tmp, 'before.png'));
  const after = await shot(null, path.join(tmp, 'after.png'));
  console.log('before', JSON.stringify(before)); console.log('after', JSON.stringify(after));
  execFileSync('python3', ['-c', `
from PIL import Image, ImageDraw, ImageFont
a=Image.open('${path.join(tmp, 'before.png')}').convert('RGB'); b=Image.open('${path.join(tmp, 'after.png')}').convert('RGB')
w,h=a.size; pad=24; top=70
im=Image.new('RGB',(w*2+pad*3,h+top+pad),(18,14,10)); im.paste(a,(pad,top)); im.paste(b,(w+pad*2,top))
d=ImageDraw.Draw(im)
try: f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',30)
except Exception: f=ImageFont.load_default()
d.text((pad,18),'BEFORE: THE ROAD MAN, NO STARS',fill=(200,90,70),font=f)
d.text((w+pad*2,18),'NOW: HIS THREE STARS',fill=(226,180,90),font=f)
im=im.resize((im.width//2, im.height//2))
im.save('${path.join(OUT, 'the_road_man.webp')}','WEBP',quality=82)
`]);
  console.log('wrote', path.relative(ROOT, path.join(OUT, 'the_road_man.webp')));
})().catch(e => { console.error(e); process.exit(1); });
