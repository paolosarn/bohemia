#!/usr/bin/env node
/* WORLD 19's VOTE card picture (12/1/26; VAMILY rule 503, Paolo 12/1: 'Not all of them have armory. Not all of them have weapons. There's
   a mix. That's why you want to go explore.'): NOT EVERY TOWN HAS THE SAME STUFF. The demo on his phone upright (390 x 844 at 3), the
   stranger's game (fog on), the same moment twice:
     rows 1 to 3, three towns of the same size walked into, BEFORE (every town of a size opened the same shops: the map hands no mix) |
            AFTER (each its own roll, engine/bohemia_town_mix.js): a shop it did not roll has no keeper and no bench at its door;
     row 4, the map: a held finger on a town he has walked into, BEFORE (nothing remembered) | AFTER (what it had).
   Writes records/target/WORLD19_THE_TOWN_MIX_12_1.webp and records/target/vote_first/world19-the-town-mix-12-1.webp (row 1, after).
   Run: node tools/bohemia_world19_the_town_mix_card_12_1_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'world19_the_town_mix');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [], shots = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  let towns = null, mix = null;
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    const r = await fr.evaluate(() => { const A = townMixAll(), S = BohemiaHisMap.state().shops || {}, o = {}; for (const n in A) o[n] = A[n].open;
      const ts = Object.keys(A).filter(n => A[n].tier === 'town' && !S[n]); return { towns: ts.slice(0, 3), mix: o }; });
    towns = r.towns; mix = r.mix; console.log('towns', towns, JSON.stringify(mix));
    const visit = (nm, before) => fr.evaluate(async (a) => {
      try { loopClose(); } catch (e) {} if (!window.__W19M) window.__W19M = TOWN_MIX.data;
      TOWN_MIX.data = a.before ? null : window.__W19M; TOWN_MIX.key = null; TOWN_MIX.all = null;   /* BEFORE: the map hands no mix, as on main */
      const bs = ctBases(), b = bs[a.nm]; loopOpenTown({ name: a.nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(a.nm) });
      const W = LOOP.frame.contentWindow; await new Promise(r => setTimeout(r, 5000));
      try { W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}   /* the one-time arrival card, off the camera */
      await new Promise(r => setTimeout(r, 600));
      return { order: W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === a.nm ? W.__TOWN_MIX_HERE.order : null };
    }, { nm, before });
    const shootTown = async (name) => { const file = path.join(OUT, name + '.png'); await pg.screenshot({ path: file, clip: { x: 0, y: 34, width: 390, height: 420 } }); return file; };
    for (const nm of towns) {
      const b0 = await visit(nm, true), f0 = await shootTown(nm + '_before');
      await fr.evaluate(() => { try { BohemiaHisMap.state().shops = {}; } catch (e) {} });
      const b1 = await visit(nm, false), f1 = await shootTown(nm + '_after');
      shots.push({ label: 'BEFORE  ' + nm.toUpperCase() + ': EVERY SHOP', file: f0 });
      shots.push({ label: 'AFTER  ' + nm.toUpperCase() + ': ' + (mix[nm].length ? mix[nm].map(k => ({ arms: 'GUNS+ARMOUR', smith: 'GUNS', armourer: 'ARMOUR', bar: 'BAR', barber: 'BARBER', clinic: 'DOCTOR' })[k]).join(' ') : 'NOTHING'), file: f1 });
      console.log(nm, b0.order, b1.order);
    }
    /* row 4: the map, a held finger on the last town */
    const nm = towns[towns.length - 1];
    const held = (keep) => fr.evaluate(async (a) => { try { loopClose(); } catch (e) {} const bs = ctBases(), b = bs[a.nm]; if (!a.keep) { window.__W19S = BohemiaHisMap.state().shops; BohemiaHisMap.state().shops = {}; } else if (window.__W19S) BohemiaHisMap.state().shops = window.__W19S;
      city.x = (b.x | 0) + 2; city.y = (b.y | 0) + 2; setZoomAt(3, CVW / 2, CVH / 2); panX = 0; panY = 0; for (let i = 0; i < 10; i++) { MAP_GROUND.key = ''; render(); await new Promise(r => setTimeout(r, 150)); }
      const q = iso((b.x | 0) + 0.5, (b.y | 0) + 0.5, MAP_DEPTH.ox, MAP_DEPTH.oy), fb = (window.frameElement || {}).getBoundingClientRect ? window.frameElement.getBoundingClientRect() : { left: 0, top: 0 };
      BohemiaHisMap.menu([b.x | 0, b.y | 0], q.sx + fb.left, q.sy + fb.top); await new Promise(r => setTimeout(r, 300)); return { sx: q.sx, sy: q.sy }; }, { nm, keep });
    const shootMap = async (name, at) => { const file = path.join(OUT, name + '.png'); const y0 = Math.max(34, Math.min(844 - 420, at.sy - 160)); await pg.screenshot({ path: file, clip: { x: 0, y: y0, width: 390, height: 420 } }); return file; };
    const a0 = await held(false), m0 = await shootMap('map_before', a0);
    await fr.evaluate(() => BohemiaHisMap.close());
    const a1 = await held(true), m1 = await shootMap('map_after', a1);
    await fr.evaluate(() => { BohemiaHisMap.close(); if (window.__W19M) { TOWN_MIX.data = window.__W19M; TOWN_MIX.key = null; } });
    shots.push({ label: 'BEFORE  THE MAP, A HELD FINGER', file: m0 });
    shots.push({ label: 'AFTER  IT REMEMBERS ' + nm.toUpperCase(), file: m1 });
  } finally { await d.close(); }
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 30)
except Exception: F = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
W = max(i[1].width for i in ims); H = max(i[1].height for i in ims); G = 16; T = 48; R = (len(ims) + 1) // 2
sheet = Image.new('RGB', (W * 2 + G, R * (H + T + G)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for k, (x, im) in enumerate(ims):
    col, row = k % 2, k // 2; X = col * (W + G); Y = row * (H + T + G)
    d.text((X + 8, Y + 8), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
sheet.save(a['out'], 'WEBP', quality=80, method=6)
ims[1][1].save(a['first'], 'WEBP', quality=90, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [W + G, T, ims[1][1].width, ims[1][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'WORLD19_THE_TOWN_MIX_12_1.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'world19-the-town-mix-12-1.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ towns, mix, shots, errors: errs }, null, 1));
  console.log('errors', JSON.stringify(errs));
})();
