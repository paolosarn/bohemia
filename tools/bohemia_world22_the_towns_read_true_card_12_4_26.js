#!/usr/bin/env node
/* WORLD 22's VOTE card picture (12/4/26; EYES 3's two fixes, ask rows 837 and 838): THE TOWNS READ TRUE. The demo on his phone upright
   (390 x 844 at 3), the stranger's game (fog on), the same moment twice, BEFORE | AFTER:
     row 1, a town with shops it did not roll: the ruin's planks (window.__SHUT_AS_PLANKS, the way it was) | SHUT: the steel shutter down
            and padlocked, the shop's own sign dead off one hook with a red X over what it sold;
     row 2, a raft landing in the valley's first rain (its own clock), zoom 2.6: no flood (BohemiaRainRaft.flood = false, the way it was)
            | the street flooded round the raft and his men;
     row 3, the map: a held finger on a town's building where it stands over the blocks in front: the old block-distance (PIN IT, nothing)
            | the tap's own town (its shops).
   Writes records/target/WORLD22_THE_TOWNS_READ_TRUE_12_4.webp and records/target/vote_first/world22-the-towns-read-true-12-4.webp (row 1, after).
   Run: node tools/bohemia_world22_the_towns_read_true_card_12_4_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'world22_the_towns_read_true');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [], shots = [], holdShots = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const clip = async (name, y0) => { const file = path.join(OUT, name + '.png'); await pg.screenshot({ path: file, clip: { x: 0, y: Math.max(34, Math.min(844 - 420, Math.round(y0))), width: 390, height: 420 } }); return file; };
  let info = {};
  try {
    for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!window.BohemiaRainRaft && !!BohemiaRainRaft.data)) break; await pg.waitForTimeout(500); }
    const Z0 = await fr.evaluate(() => CZOOM);   /* the map's zoom as the game opened it: row 3 holds the finger there */
    /* three towns walked into first (his map remembers what each had), as THE TOWNS READ TRUE P1 does */
    const seenT = await fr.evaluate(() => { const A = townMixAll(), S = BohemiaHisMap.state().shops || {}; return Object.keys(A).filter(n => !S[n]).slice(0, 3); });
    for (const t of seenT) await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) });
      for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 250)); if (BohemiaHisMap.state().shops[nm]) break; } loopClose(); }, t);
    await pg.waitForTimeout(800);
    /* ---- row 3: a held finger on a town's building ---- */
    const hold = (useTown) => fr.evaluate(async (a) => { const Z0 = a.Z0; const sl = ms => new Promise(r => setTimeout(r, ms));
            const S = BohemiaHisMap.state().shops || {}; let best = null;
      for (const nm of Object.keys(S)) { const b = ctBases()[nm]; if (!b) continue; city.x = b.x | 0; city.y = (b.y | 0) + 2; CITY_GLIDE.tx = null; setZoomAt(Z0); camHold(); render(); await sl(500); render();
        for (const h of MAP_TOWN_HIT) { if (h.name !== nm) continue; for (const R of [h.bld, h.plate]) { if (!R) continue;
          for (let y = R.y + 2; y < R.y + R.h - 1 && !best; y += 2) for (let x = R.x + 2; x < R.x + R.w - 1 && !best; x += 2) { let w = null; try { w = mapTapWhich(x, y); } catch (e) {} if (!w || w.what !== 'town' || w.name !== nm) continue;
            const c = CBcellAt(x, y); if (!c) continue; const s0 = BohemiaHisMap.shopsAt(c[0], c[1]); if (s0 && s0.name === nm) continue; best = { nm, x, y, c }; }  } }
        if (best) break; }
      if (!best) return null;
      const cv = document.getElementById('cv').getBoundingClientRect(), fb = window.frameElement ? window.frameElement.getBoundingClientRect() : { left: 0, top: 0 };
      BohemiaHisMap.menu(best.c, cv.left + best.x, cv.top + best.y, a.useTown ? BohemiaHisMap.townUnder({ x: best.x, y: best.y }) : undefined);
      await sl(300); const m = document.getElementById('hismapmenu');
      return { nm: best.nm, y: fb.top + cv.top + best.y, menu: m ? m.innerText.replace(/\s+/g, ' ').slice(0, 120) : null }; }, { useTown, Z0 });
    const h0 = await hold(false);
    if (h0) { const p0 = await clip('hold_before', h0.y - 150); await fr.evaluate(() => BohemiaHisMap.close());
      const h1 = await hold(true), p1 = await clip('hold_after', h1.y - 150); await fr.evaluate(() => BohemiaHisMap.close());
      holdShots.push({ label: 'BEFORE  A HELD FINGER ON ' + h0.nm.toUpperCase(), file: p0 });
      holdShots.push({ label: 'AFTER  IT SAYS WHAT IT HAD', file: p1 });
      info.hold = { before: h0, after: h1 }; }
    else info.hold = 'no point on a town\'s building the old way missed, on this valley';
    /* ---- row 1: the town ---- */
    const nm = await fr.evaluate(() => { const A = townMixAll(); return Object.keys(A).filter(n => A[n].tier !== 'camp').sort((a, b) => A[a].open.length - A[b].open.length)[0]; });
    const town = (asPlanks) => fr.evaluate(async (a) => { try { loopClose(); } catch (e) {} const b = ctBases()[a.nm]; loopOpenTown({ name: a.nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(a.nm) });
      const W = LOOP.frame.contentWindow; W.__SHUT_AS_PLANKS = a.asPlanks; await new Promise(r => setTimeout(r, 5000));
      try { W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}   /* the one-time arrival card, off the camera */
      await new Promise(r => setTimeout(r, 700)); return { shut: Object.keys(W.BohemiaSettlement.shut()), boarded: (W.__TOWN_MIX_HERE || {}).boarded }; }, { nm, asPlanks });
    const t0 = await town(true), f0 = await clip('town_before', 34);
    const t1 = await town(false), f1 = await clip('town_after', 34);
    const mix = await fr.evaluate((nm) => townMixOpen(nm), nm);
    const W = { smith: 'GUNS', armourer: 'ARMOUR', bar: 'BAR', barber: 'BARBER', clinic: 'DOCTOR', arms: 'GUNS+ARMOUR' };
    shots.push({ label: 'BEFORE  ' + nm.toUpperCase() + ': PLANKS, LIKE THE RUIN', file: f0 });
    shots.push({ label: 'AFTER  NO ' + t1.boarded.map(k => W[k]).join(', NO ') + ': SHUT', file: f1 });
    info.town = { nm, mix, before: t0, after: t1 };
    /* ---- row 2: the landing in the first rain ---- */
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    const land = (flood) => fr.evaluate(async (fl) => { const sl = ms => new Promise(r => setTimeout(r, ms));
      const Wt = BohemiaWeather, nf = Wt.nextFlow(BOH_ONE_SEED() >>> 0, 1, 0, 60); DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync(); await sl(400);
      const st = BohemiaRainRaft.stops().filter(s => s.kind === 'raft').sort((a, b) => (a.open ? 1 : 0) - (b.open ? 1 : 0))[0];   /* one under a street first: EYES' case */
      BohemiaRainRaft.flood = fl; city.x = st.land[0]; city.y = st.land[1]; CITY_GLIDE.tx = null; setZoomAt(2.6); camHold(); render(); await sl(1500); render();
      const h = (BohemiaRainRaft.hits.find(q => q.s === st) || {}).box, cv = document.getElementById('cv').getBoundingClientRect(), fb = window.frameElement ? window.frameElement.getBoundingClientRect() : { top: 0 };
      return { stop: st.name, open: st.open, y: h ? fb.top + cv.top + h.y + h.h / 2 : 400, drew: Object.assign({}, BohemiaRainRaft.drew) }; }, flood);
    const l0 = await land(false); await pg.waitForTimeout(800); const g0 = await clip('wash_before', l0.y - 210);
    const l1 = await land(true); await pg.waitForTimeout(800); const g1 = await clip('wash_after', l1.y - 210);
    shots.push({ label: 'BEFORE  THE RAIN AT ' + l0.stop.split(' ')[0] + ': NO WATER', file: g0 });
    shots.push({ label: 'AFTER  THE STREET FLOODS', file: g1 });
    info.wash = { before: l0, after: l1 };
  } finally { await d.close(); }
  shots.push(...holdShots);
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 22)
except Exception: F = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
ims = [(x, im.resize((im.width // 2, im.height // 2), Image.LANCZOS)) for x, im in ims]
W = max(i[1].width for i in ims); H = max(i[1].height for i in ims); G = 12; T = 36; R = (len(ims) + 1) // 2
sheet = Image.new('RGB', (W * 2 + G, R * (H + T + G)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for k, (x, im) in enumerate(ims):
    col, row = k % 2, k // 2; X = col * (W + G); Y = row * (H + T + G)
    d.text((X + 6, Y + 7), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
sheet.save(a['out'], 'WEBP', quality=78, method=6)
ims[1][1].save(a['first'], 'WEBP', quality=85, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [W + G, T, ims[1][1].width, ims[1][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'WORLD22_THE_TOWNS_READ_TRUE_12_4.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'world22-the-towns-read-true-12-4.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  try { fs.rmdirSync(OUT); } catch (e) {}
  console.log(JSON.stringify(info));
  console.log('errors', JSON.stringify(errs));
})();
