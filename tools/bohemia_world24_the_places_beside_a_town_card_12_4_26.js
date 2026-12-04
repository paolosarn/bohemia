#!/usr/bin/env node
/* WORLD 24's VOTE card picture (12/4/26; WORLD 22's NEXT (1) and (2)): THE PLACES BESIDE A TOWN. The demo on his phone upright (390 x 844),
   the stranger's game (fog on), the same moment twice, BEFORE | AFTER:
     row 1, the hall of the town with the most places working beside it: the map hands no places (townMixAttached, the way it was: the
            size's men, the keeper says nothing of them) | its own places: more men, and the keeper says where they walked in from and
            which one burned;
     row 2, his map's held finger on that town after the visit: its shops | its shops and the places beside it (Battle Brothers'
            settlement tooltip);
     row 3, a finger on a shut shop: nothing answered (the way it was; the finger drawn where it lands) | the nearest one in the street
            steps up and says where the nearest open one is.
   Writes records/target/WORLD24_THE_PLACES_BESIDE_A_TOWN_12_4.webp and records/target/vote_first/world24-the-places-beside-a-town-12-4.webp
   (row 1, after). Run: node tools/bohemia_world24_the_places_beside_a_town_card_12_4_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'world24_the_places_beside_a_town');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [], shots = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async (name) => { const file = path.join(OUT, name + '.png'); await pg.screenshot({ path: file }); return file; };
  const info = {};
  try {
    for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && !!TOWN_CLOCK.data && typeof ctBases === 'function' && !!ctBases() && !!townMixAll())) break; await pg.waitForTimeout(500); }
    /* two towns walked into first, so the neighbour can say 'you know the place' as he would after a round */
    const pickHall = await fr.evaluate(() => { const A = townMixAll(); return Object.keys(A).filter(n => A[n].tier !== 'camp').sort((a, b) => (A[b].attached || []).filter(x => x.active).length - (A[a].attached || []).filter(x => x.active).length || (A[b].attached || []).length - (A[a].attached || []).length)[0]; });
    const hall = (asWas) => fr.evaluate(async (a) => { const sl = ms => new Promise(r => setTimeout(r, ms));
      if (!window.__TMA) window.__TMA = townMixAttached;
      townMixAttached = a.asWas ? function () { return null; } : window.__TMA;   /* BEFORE: the map hands no places, as it was */
      try { loopClose(); } catch (e) {} const b = ctBases()[a.nm]; loopOpenTown({ name: a.nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(a.nm) });
      const W = LOOP.frame.contentWindow; for (let i = 0; i < 80; i++) { await sl(250); if (W.__BESIDE_HERE && W.__BESIDE_HERE().place === a.nm && W.__TOWN_CLOCK_HERE && W.__TOWN_CLOCK_HERE().on) break; }
      await sl(4000); try { W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
      W.BohemiaSettlement._hall(); await sl(1500); W.BohemiaSettlement._hall(); await sl(1500);   /* the second look: the keeper's own words, not the town's news */
      const p = W.document.querySelector('#sbody .say p') || W.document.querySelector('#sbody .say');
      return { men: W.__TOWN_CLOCK_HERE().men, attached: (W.__BESIDE_HERE().attached || []).map(x => x.name + (x.active ? '' : ' (burned)')), line: p ? p.textContent : '' }; }, { nm: pickHall, asWas });
    /* his map's held finger on the town, after the visit (Battle Brothers' settlement tooltip lists its attached places) */
    const held = (name) => fr.evaluate(async (nm) => { const sl = ms => new Promise(r => setTimeout(r, ms)); try { loopClose(); } catch (e) {}
      const b = ctBases()[nm]; city.x = b.x | 0; city.y = (b.y | 0) + 2; CITY_GLIDE.tx = null; camHold(); render(); await sl(700); render();
      BohemiaHisMap.menu([b.x | 0, b.y | 0], 195, 330, nm); await sl(400);
      const m = document.getElementById('hismapmenu'), fb = window.frameElement ? window.frameElement.getBoundingClientRect() : { top: 0 }, q = m ? m.getBoundingClientRect() : { top: 330 };
      return { y: fb.top + q.top, text: m ? m.innerText.replace(/\s+/g, ' ').slice(0, 160) : null }; }, name);
    const clip = async (name, y0) => { const file = path.join(OUT, name + '.png'); await pg.screenshot({ path: file, clip: { x: 0, y: Math.max(34, Math.min(844 - 300, Math.round(y0))), width: 390, height: 300 } }); return file; };
    const h0 = await hall(true), f0 = await shot('hall_before');
    const m0 = await held(pickHall), c0 = await clip('held_before', m0.y - 60); await fr.evaluate(() => BohemiaHisMap.close());
    const h1 = await hall(false), f1 = await shot('hall_after');
    const m1 = await held(pickHall), c1 = await clip('held_after', m1.y - 60); await fr.evaluate(() => BohemiaHisMap.close());
    info.held = { before: m0, after: m1 };
    shots.push({ label: 'BEFORE  ' + pickHall.toUpperCase() + ': ' + h0.men + ' MEN', file: f0 });
    shots.push({ label: 'AFTER  ' + h1.men + ' MEN, ' + h1.attached.length + ' PLACES BESIDE IT', file: f1 });
    info.hall = { town: pickHall, before: h0, after: h1 };
    shots.push({ label: 'BEFORE  HOLD A FINGER ON IT', file: c0 });
    shots.push({ label: 'AFTER  IT SAYS WHAT IS BESIDE IT', file: c1 });
    /* ---- row 2: a finger on a shut shop ---- */
    const shutTown = await fr.evaluate(() => { const A = townMixAll(); return Object.keys(A).filter(n => A[n].tier !== 'camp' && A[n].open.indexOf('smith') < 0).sort((a, b) => A[a].open.length - A[b].open.length)[0] || Object.keys(A).filter(n => A[n].tier !== 'camp').sort((a, b) => A[a].open.length - A[b].open.length)[0]; });
    const near = await fr.evaluate((nm) => { const n = townMixNear(nm) || {}; const k = Object.keys(n).filter(x => n[x])[0]; return { all: n }; }, shutTown);
    for (const t of Object.keys(near.all || {}).map(k => near.all[k] && near.all[k].name).filter(Boolean).slice(0, 2))
      await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) });
        for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 250)); if (BohemiaHisMap.state().visited[nm]) break; } loopClose(); }, t);
    const tap = (doTap) => fr.evaluate(async (a) => { const sl = ms => new Promise(r => setTimeout(r, ms));
      try { loopClose(); } catch (e) {} const b = ctBases()[a.nm]; loopOpenTown({ name: a.nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(a.nm) });
      const W = LOOP.frame.contentWindow; for (let i = 0; i < 80; i++) { await sl(250); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === a.nm && (W.__TOWN_MIX_HERE.boarded || []).length) break; }
      await sl(4000); try { W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
      try { W.BohemiaSettlement._hide(); } catch (e) {}
      const shut = W.__TOWN_MIX_HERE.boarded || [], k = ['smith', 'armourer', 'clinic', 'bar', 'barber'].filter(x => shut.indexOf(x) >= 0)[0] || shut[0];
      W.BohemiaSettlement._shutAt(k); await sl(400); const pt = W.BohemiaSettlement._shutAt(k); if (!pt) return null;
      const fb = window.frameElement ? window.frameElement.getBoundingClientRect() : { left: 0, top: 0 }, sf = LOOP.frame.getBoundingClientRect();
      if (a.doTap) { const cv = W.document.getElementById('cv'), o = { clientX: pt.x, clientY: pt.y, pointerId: 9, bubbles: true, isPrimary: true, pointerType: 'touch' };
        cv.dispatchEvent(new W.PointerEvent('pointerdown', o)); await sl(60); W.dispatchEvent(new W.PointerEvent('pointerup', o)); await sl(1600); }
      return { k, x: fb.left + sf.left + pt.x, y: fb.top + sf.top + pt.y, said: W.__SHUT_TAPPED }; }, { nm: shutTown, doTap });
    const s0 = await tap(false), g0 = await shot('shut_before');
    const s1 = await tap(true), g1 = await shot('shut_after');
    const KW = { smith: 'THE GUN SHOP', armourer: 'THE ARMOUR SHOP', clinic: 'THE DOCTOR', bar: 'THE BAR', barber: 'THE BARBER', arms: 'THE STALL' };   /* the labels at most 34 letters: a column is 390 px */
    shots.push({ label: 'BEFORE  TAP ' + (KW[s0 && s0.k] || 'A SHUT SHOP') + ': NOTHING', file: g0, finger: s0 ? [s0.x, s0.y] : null });
    shots.push({ label: 'AFTER  A NEIGHBOUR SAYS WHERE', file: g1 });
    info.shut = { town: shutTown, before: s0, after: s1 };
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
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'WORLD24_THE_PLACES_BESIDE_A_TOWN_12_4.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'world24-the-places-beside-a-town-12-4.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  try { fs.rmdirSync(OUT); } catch (e) {}
  console.log(JSON.stringify(info));
  console.log('errors', JSON.stringify(errs));
})();
