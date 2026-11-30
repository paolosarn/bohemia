#!/usr/bin/env node
/* WORLD 19's VOTE card picture (11/30/26; WORLD 17's NEXT, VAMILY rule 485(a), 482(b)): THE TIME OF NIGHT.
   Boots the demo on his phone upright (390 x 844 at 3), valley VEGAS7, and shoots the map's own picture, the camera still, round the
   spot with the most lived-in houses (powered and not) and a gang's own block in five by five blocks:
     row 1, the SAME frame at one in the morning: BEFORE (main's way: every lived-in house lit all night, as painted) | AFTER (the hours:
            most homes in bed, the fires banked to their coals, the gang's block and the Strip still up);
     row 2, AFTER through the night: half past seven (the lamps coming on) | half past ten (half the houses gone to bed);
     row 3, AFTER through the night: three (the coals and the gang's block) | half past five (the early risers, the fires stoked).
   BEFORE swaps the module's two hour-laying calls for nothing, so the lights picture stays exactly as the painter made it (main's look).
   Writes records/target/WORLD19_THE_TIME_OF_NIGHT_11_30.webp and its first picture
   records/target/vote_first/world19-the-time-of-night-11-30.webp (AFTER at one in the morning); shots.json keeps what each frame was.
   Run: node tools/bohemia_world19_the_time_of_night_card_11_30_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'world19_the_time_of_night');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: false, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'vegas7'); } catch (e) {}" });
  const fr = d.fr, pg = d.page, errs = [], shots = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  let spot = null;
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.VBC)) break; await pg.waitForTimeout(500); }
    try { await d.toMap(); } catch (e) { console.log('toMap', e.message); }
    await pg.waitForTimeout(1500);
    /* the spot: lived-in houses with power and without, and a gang's own lived-in block, in five by five */
    spot = await fr.evaluate(() => { const G = vbDistrictGrids(), n = om.n; let best = null;
      const hs = (x, y) => vbClassOf((om.at(x, y) || {}).district) === VB_CLASS.houses;
      for (let y = 4; y < n - 4; y++) for (let x = 4; x < n - 4; x++) { let fed = 0, fire = 0, own = 0, big = 0;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const X = x + dx, Y = y + dy, k = Y * n + X, c = vbClassOf((om.at(X, Y) || {}).district);
          if (c === VB_CLASS.casino || c === VB_CLASS.tower) big++;
          if (!hs(X, Y) || !G.occ[k]) continue; if (G.live[k]) { fed++; if (G.own && G.own[k]) own++; } else fire += G.occ[k]; }   /* a settlement's fires count most: more of its houses burn one */
        const sc = 2 * fed + 3 * fire + 2 * Math.min(own, 3) + Math.min(big, 2); if (fed && fire >= 3 && (!best || sc > best.sc)) best = { x, y, fed, fire, own, big, sc }; }
      return best; });
    console.log('spot', JSON.stringify(spot));
    const aim = (min, before, move) => fr.evaluate(async (a) => {
      try { loopClose(); } catch (e) {} try { travelStop(); } catch (e) {}
      const L = BohemiaDistrictLook; if (!window.__W19) window.__W19 = { b: L.nightBytes, a: L.nightApply };
      L.nightBytes = a.before ? () => 0 : window.__W19.b; L.nightApply = a.before ? () => 0 : window.__W19.a;
      DAY.min = a.min; try { T.min = a.min; } catch (e) {}
      if (a.move) { city.x = a.x + 4; city.y = a.y; setZoomAt(a.z, CVW / 2, CVH / 2); panX = 0; panY = 0; }
      VBC.key = null; VBC.checked = 0; try { VBT.tiles.clear(); } catch (e) {}   /* painted afresh: the hour laid in as it lands */
      for (let i = 0; i < 80; i++) { MAP_GROUND.key = ''; vbCityReady(); render(); await new Promise(r => setTimeout(r, 200)); if (VBC.key && !VBC.busy && i > 6) break; }
      for (let w = 0, last = '', still = 0; w < 120; w++) { await new Promise(r => setTimeout(r, 150)); render(); const now = MAP_DEPTH.ox + ',' + MAP_DEPTH.oy + ':' + (VBT.fly | 0) + ':' + VBT.queue.length;
        still = (now === last && !(VBT.fly | 0) && !VBT.queue.length) ? still + 1 : 0; if (still >= 4) break; last = now; }
      if (a.move) for (let t = 0; t < 4; t++) { const q = iso(a.x + 0.5, a.y + 0.5, MAP_DEPTH.ox, MAP_DEPTH.oy); panX -= q.sx - CVW / 2; panY -= q.sy - CVH * 0.42; try { clampPan(); } catch (e) {} render(); await new Promise(r => setTimeout(r, 120)); }
      for (let i = 0; i < 12; i++) { render(); await new Promise(r => setTimeout(r, 120)); }   /* any change left over carried by a few frames */
      const p = iso(a.x + 0.5, a.y + 0.5, MAP_DEPTH.ox, MAP_DEPTH.oy), S = VBC.homes, c = S ? L.nightCount(S, L.nightStep(a.min)) : null;
      return { sx: p.sx, sy: p.sy, CVW, CVH, TW: Math.round(TW), homes: S ? S.n : 0, count: c, step: L.nightStep(a.min) };
    }, { x: spot.x, y: spot.y, z: +(process.env.W19_Z || 5), min, before, move });
    const shoot = async (name, at) => {
      const el = await pg.$('iframe'), bb = el ? await el.boundingBox() : null, b = bb || { x: 0, y: 0, width: 390, height: 844 };
      const k = b.width / at.CVW, w = 380, h = 330;
      const cx = Math.max(w / 2, Math.min(at.CVW - w / 2, at.sx)), cy = Math.max(h / 2 + 40, Math.min(at.CVH - h / 2 - 220, at.sy));
      const file = path.join(OUT, name + '.png');
      await pg.screenshot({ path: file, clip: { x: b.x + (cx - w / 2) * k, y: b.y + (cy - h / 2) * k, width: w * k, height: h * k } });
      return file;
    };
    const frames = [['before_01_00', 25 * 60 - 1440, true, true, 'BEFORE  1 AM, EVERY HOME LIT ALL NIGHT'], ['after_01_00', 60, false, false, 'AFTER  1 AM'],
      ['after_19_30', 19.5 * 60, false, false, 'AFTER  7:30 PM'], ['after_22_30', 22.5 * 60, false, false, 'AFTER  10:30 PM'],
      ['after_03_00', 3 * 60, false, false, 'AFTER  3 AM'], ['after_05_30', 5.5 * 60, false, false, 'AFTER  5:30 AM']];
    for (const [name, min, before, move, label] of frames) {
      const at = await aim(min, before, move), file = await shoot(name, at);
      shots.push({ name, label, file, min, TW: at.TW, homes: at.homes, count: at.count, step: at.step });
      console.log(name, at.TW, JSON.stringify(at.count));
    }
    await fr.evaluate(() => { const L = BohemiaDistrictLook; if (window.__W19) { L.nightBytes = window.__W19.b; L.nightApply = window.__W19.a; } });
  } finally { await d.close(); }
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ spot, shots, errors: errs }, null, 1));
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
print(json.dumps({'sheet': [sheet.width, sheet.height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'WORLD19_THE_TIME_OF_NIGHT_11_30.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'world19-the-time-of-night-11-30.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }   /* the raw shots are in the sheet */
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ spot, shots, errors: errs }, null, 1));
  console.log('errors', JSON.stringify(errs));
})();
