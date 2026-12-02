#!/usr/bin/env node
/* WORLD 19's VOTE card picture (12/1/26; VAMILY rule 504(a), Paolo 12/1: 'make it clear it takes a certain amount of time for quests to
   recharge and settlements to get new recruits... you plan your route'): THE ROUND OF THE TOWNS. The demo on his phone upright, the
   stranger's game (fog on), the same moments twice:
     row 1, a town's hall: BEFORE (the clock off, as on main: the men changed once a week, nobody said when) | AFTER (the keeper says when
            the next men come, Battle Brothers' every two days, each town on its own day);
     row 2, the map on the day the next men come: BEFORE (the plate is the name) | AFTER (the plate says NEW MEN, a held finger says when
            the rest comes).
   Writes records/target/WORLD19_THE_ROUND_OF_THE_TOWNS_12_1.webp and records/target/vote_first/world19-the-round-of-the-towns-12-1.webp.
   Run: node tools/bohemia_world19_the_round_of_the_towns_card_12_1_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'world19_the_round_of_the_towns');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [], shots = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  let nm = null, info = {};
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!TOWN_CLOCK.data && !!window.BohemiaTownClock && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    nm = await fr.evaluate(() => { const A = ctBases(), V = BohemiaHisMap.state().visited || {}, ns = Object.keys(A).filter(n => !V[n] && mapTierOf(n) === 'town'); return ns[0] || Object.keys(A).filter(n => !V[n])[0]; });
    const hall = (clock) => fr.evaluate(async (a) => {
      try { loopClose(); } catch (e) {} const b = ctBases()[a.nm]; loopOpenTown({ name: a.nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(a.nm) });
      const W = LOOP.frame.contentWindow;
      for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 250)); if (W.__TOWN_CLOCK_HERE && W.__TOWN_CLOCK_HERE().place === a.nm && W.__TOWN_CLOCK_HERE().on) break; }
      if (!a.clock) { W.__W19C = W.BohemiaTownClock; W.BohemiaTownClock = null; }   /* BEFORE: the clock off, the screen as on main */
      await new Promise(r => setTimeout(r, 2500));
      try { W.document.querySelectorAll('#arrive').forEach(el => { el.style.display = 'none'; }); } catch (e) {}   /* the one-time arrival card, off the camera */
      W.BohemiaSettlement._hall(); await new Promise(r => setTimeout(r, 1800));
      const h = W.__TOWN_CLOCK_HERE(), t = W.document.querySelector('#sheet .talk, #sheet .say, #sheet [class*="speak"]');
      const sh = W.document.querySelector('#sheet'), r = sh ? sh.getBoundingClientRect() : null, fb = LOOP.frame.getBoundingClientRect(), fo = (window.frameElement || {}).getBoundingClientRect ? window.frameElement.getBoundingClientRect() : { left: 0, top: 0 };
      const out = { men: h.men, say: h.say, line: t ? t.textContent.slice(0, 200) : null, top: r ? r.top + fb.top + fo.top : 300 };
      if (!a.clock) W.BohemiaTownClock = W.__W19C;
      return out; }, { nm, clock });
    const shoot = async (name, y0, h) => { const file = path.join(OUT, name + '.png'); y0 = Math.max(0, Math.min(844 - h, y0 | 0)); await pg.screenshot({ path: file, clip: { x: 0, y: y0, width: 390, height: h } }); return file; };
    const h0 = await hall(false), f0 = await shoot('hall_before', h0.top - 10, 400);
    const h1 = await hall(true), f1 = await shoot('hall_after', h1.top - 10, 400);
    info.hall = { before: h0, after: h1 }; console.log('hall', JSON.stringify(info.hall));
    shots.push({ label: 'BEFORE  ' + nm.toUpperCase() + "'S HALL: NO WHEN", file: f0 });
    shots.push({ label: 'AFTER  THE KEEPER SAYS WHEN', file: f1 });
    /* row 2: the map on the day the next men come */
    const map = (clock, held) => fr.evaluate(async (a) => {
      try { loopClose(); } catch (e) {} const b = ctBases()[a.nm], F = TOWN_CLOCK.data, C = window.__W19K || window.BohemiaTownClock; window.__W19K = C;
      if (window.__W19D == null) window.__W19D = DAY.day; DAY.day = C.next(F, 'men', a.nm, window.__W19D);
      window.BohemiaTownClock = a.clock ? C : null;   /* BEFORE: the clock off, the plate as on main */
      city.x = (b.x | 0) + 2; city.y = (b.y | 0) + 2; setZoomAt(3, CVW / 2, CVH / 2); panX = 0; panY = 0; for (let i = 0; i < 10; i++) { MAP_GROUND.key = ''; render(); await new Promise(r => setTimeout(r, 150)); }
      const g = btwAt((b.x | 0) + 0.5, (b.y | 0) + 0.5), fb = (window.frameElement || {}).getBoundingClientRect ? window.frameElement.getBoundingClientRect() : { left: 0, top: 0 }, q = { sx: g.x, sy: g.y };   /* the town on the glass, as the map last drew it */
      if (a.held) { BohemiaHisMap.menu([b.x | 0, b.y | 0], q.sx + fb.left, q.sy + fb.top + 70);   /* the finger just under the town, so the menu sits below its plate */ await new Promise(r => setTimeout(r, 300)); }
      const el = document.querySelector('#hismapmenu [data-k="clock"]');
      return { sy: q.sy + fb.top, plate: townPlateText(a.nm), line: el ? el.textContent : null, day: DAY.day }; }, { nm, clock, held });
    const m0 = await map(false, false), g0 = await shoot('map_before', Math.max(112, m0.sy - 130), 400);   /* under the top bar */
    const m1 = await map(true, true), g1 = await shoot('map_after', Math.max(112, m1.sy - 130), 400);
    await fr.evaluate(() => { try { BohemiaHisMap.close(); } catch (e) {} window.BohemiaTownClock = window.__W19K; if (window.__W19D != null) DAY.day = window.__W19D; });
    info.map = { before: m0, after: m1 }; console.log('map', JSON.stringify(info.map));
    shots.push({ label: 'BEFORE  REFILL DAY: ' + m0.plate, file: g0 });
    shots.push({ label: 'AFTER  ' + m1.plate, file: g1 });
  } finally { await d.close(); }
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']; K = 0.5
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 14)
except Exception: F = ImageFont.load_default()
ims = []
for x in s:
    im = Image.open(x['file']).convert('RGB'); ims.append((x, im.resize((int(im.width * K), int(im.height * K)), Image.LANCZOS)))
W = max(i[1].width for i in ims); H = max(i[1].height for i in ims); G = 10; T = 26; R = (len(ims) + 1) // 2
sheet = Image.new('RGB', (W * 2 + G, R * (H + T + G)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for k, (x, im) in enumerate(ims):
    col, row = k % 2, k // 2; X = col * (W + G); Y = row * (H + T + G)
    d.text((X + 5, Y + 5), x['label'][:44], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
sheet.save(a['out'], 'WEBP', quality=78, method=6)
ims[1][1].save(a['first'], 'WEBP', quality=85, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [W + G, T, ims[1][1].width, ims[1][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'WORLD19_THE_ROUND_OF_THE_TOWNS_12_1.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'world19-the-round-of-the-towns-12-1.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ town: nm, info, shots, errors: errs }, null, 1));
  console.log('errors', JSON.stringify(errs));
})();
