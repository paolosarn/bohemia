/* MARKERS ONE (12/15/26, ask row 1229): the map's markers, looked at from his late save, close, at several zooms, on any glass.
   Paolo 12/15 over his screen of the map: 'LOOK BROT THESE FUCKING SLOP LOGOS I COLORED IN RED ARE SO DOGSHIT MAN COME THE FUCK ON'.

   node tools/bohemia_markers_one_eyes.js <profile> <outdir> [list|kinds] [zooms]
     profile  phone_portrait | phone_landscape | widescreen (1920x1080)
     list     print every marker the map has in this game (kind, where), nothing shot
     kinds    comma list of the marker kinds to shoot (default: every kind found): ws_camp ws_lair ws_ruin ws_legend
              road_truck road_overpass road_slide road_barricade pass_slide pass_barricade home_camp home_robot home_beasts
     zooms    comma list of block widths in CSS px (default 18,40,90): the map's opening zoom is 18
   Out: <outdir>/<profile>_<kind>_<tw>.png (the whole glass), and <outdir>/<profile>_<kind>_<tw>_close.png (the 360 x 240 round it).
   The same late save as tools/bohemia_coordinator_late_save_eyes.js (his day-52 company), fog off so every marker can be found. */
'use strict';
const path = require('path'), fs = require('fs'), ROOT = path.join(__dirname, '..');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'widescreen', OUT = process.argv[3] || '/tmp/markers_eyes', WHAT = process.argv[4] || '', ZOOMS = (process.argv[5] || '18,40,90').split(',').map(Number);
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
fs.mkdirSync(OUT, { recursive: true });

/* every marker the map has right now, read off the modules that draw them */
const LIST = () => {
  const out = [];
  try { const S = BohemiaWorldStateMap.state(); if (S) {
    S.marks.forEach(m => out.push({ kind: 'ws_' + m.kind, x: m.x, y: m.y, name: m.name, look: m.look }));
    S.roads.forEach(r => out.push({ kind: 'road_' + r.kind, x: r.x, y: r.y, name: r.name }));
    (BohemiaWorldStateMap.passes() || []).filter(p => !p.open && p.x >= 0 && p.y >= 0 && p.x < om.n && p.y < om.n).forEach(p => out.push({ kind: 'pass_' + (p.kind === 'slide' ? 'slide' : 'barricade'), x: p.x, y: p.y, name: p.name }));
  } } catch (e) { out.push({ err: 'ws ' + e.message }); }
  try { (BohemiaWild.homes || []).forEach(h => { if (h.mark) return; const k = (BohemiaWild.D && BohemiaWild.D.kinds && BohemiaWild.D.kinds[h.kind]) || {};
    out.push({ kind: h.kind === 'beasts' ? 'home_beasts' : k.look === 'robot' ? 'home_robot' : 'home_camp', x: h.x, y: h.y, name: h.name, fac: h.kind }); }); } catch (e) { out.push({ err: 'wild ' + e.message }); }
  return out;
};
/* the camera on a block: the zoom first, then the pan that puts the block in the middle of the glass */
const LOOK = ([x, y, tw]) => {
  try { if (typeof CAMF !== 'undefined') CAMF.on = false; } catch (e) {}
  try { const zb = zoomBounds(); let z = tw / TW0; z = Math.max(zb[0], z); setZoomAt(z, CVW / 2, CVH / 2); } catch (e) { return 'zoom ' + e.message; }
  for (let i = 0; i < 3; i++) {
    try { render(); } catch (e) {}
    const o = window.__MAP_OXY; if (!o) return 'no oxy';
    const p = iso(x + 0.5, y + 0.5, o.ox, o.oy);
    panX += CVW / 2 - p.sx; panY += CVH / 2 - p.sy;
  }
  try { render(); } catch (e) {}
  const o = window.__MAP_OXY, p = iso(x + 0.5, y + 0.5, o.ox, o.oy);
  return { tw: TW, sx: p.sx, sy: p.sy, cvw: CVW, cvh: CVH };
};

(async () => {
  /* a world code, so the valley's own camps, lairs, ruins, masts and shut roads stand (the bench's way: fog off reads this code) */
  const SEED = process.env.MARKERS_SEED || 'K7QM9X';
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}"
    + (SEED !== 'none' ? " try { localStorage.setItem('bohemia.world.bench.v1', '" + SEED + "'); } catch (e) {}" : '');
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(3000);
    const L = await fr.evaluate(LIST);
    const kinds = {}; L.forEach(m => { if (m.kind) (kinds[m.kind] = kinds[m.kind] || []).push(m); });
    console.log('markers', JSON.stringify(Object.keys(kinds).map(k => k + ':' + kinds[k].length)));
    if (WHAT === 'staged') {
      /* the things a fight or the late game leaves, staged beside his company: graves (his men's and theirs), the bundle of their dead
         under tarps, the late game's siege on the nearest town; then the camera on each */
      const st = await fr.evaluate(() => {
        const out = {}; const X = city.x | 0, Y = city.y | 0;
        try { out.grave = BohemiaGraves.fightHome({ outcome: { victory: true, bodies: [{ kind: 'thug' }, { kind: 'thug' }, { kind: 'thug' }, { kind: 'thug' }] }, at: { gx: X + 3, gy: Y + 1 } }); } catch (e) { out.graveErr = e.message; }
        try { out.bundle = BohemiaCarcass.fightHome({ outcome: { victory: true, bodies: [{ kind: 'thug' }, { kind: 'thug' }, { kind: 'thug' }] }, at: { gx: X - 2, gy: Y + 3 } }); } catch (e) { out.bundleErr = e.message; }
        try { out.crisis = BohemiaCrisis.startNow(); for (let i = 0; i < 40; i++) { try { DAY.day++; } catch (e) {} try { BohemiaCrisis.tick(); } catch (e) {} } out.status = BohemiaCrisis.status(); } catch (e) { out.crisisErr = e.message; }
        return JSON.parse(JSON.stringify(out, (k, v) => typeof v === 'function' ? undefined : v));
      });
      console.log('staged', JSON.stringify(st).slice(0, 900));
      const spots = [];
      if (st.grave && st.grave.at) spots.push(['staged_graves', st.grave.at[0], st.grave.at[1]]);
      const bl = await fr.evaluate(() => { try { const s = BohemiaCarcass.state(); return s.list.filter(c => c.people).map(c => c.at); } catch (e) { return []; } });
      if (bl.length) spots.push(['staged_bundle', bl[bl.length - 1][0], bl[bl.length - 1][1]]);
      const sg = await fr.evaluate(() => { try { const S = BohemiaCrisis.status() || {}; const towns = S.towns || {}; const bs = ctBases(); for (const n in towns) { if (bs[n]) return [n, bs[n].x, bs[n].y, towns[n].state]; } } catch (e) {} return null; });
      console.log('siege', JSON.stringify(sg));
      if (sg) spots.push(['staged_town_' + sg[3], sg[1], sg[2]]);
      for (const [name, x, y] of spots) for (const tw of ZOOMS) {
        const r = await fr.evaluate(LOOK, [x, y, tw]); await page.waitForTimeout(900); await fr.evaluate(() => { try { render(); } catch (e) {} }); await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(OUT, PROFILE + '_' + name + '_' + tw + '.png') });
        const fb = await (await page.$('iframe')).boundingBox().catch(() => null), vp = page.viewportSize(), W = 360, H = 240;
        if (r && r.sx != null) await page.screenshot({ path: path.join(OUT, PROFILE + '_' + name + '_' + tw + '_close.png'), clip: { x: Math.max(0, Math.min(vp.width - W, Math.round((fb ? fb.x : 0) + r.sx - W / 2))), y: Math.max(0, Math.min(vp.height - H, Math.round((fb ? fb.y : 0) + r.sy - H * 0.62))), width: W, height: H } });
        console.log('shot', name, tw);
      }
    }
    else if (WHAT === 'list') { L.forEach(m => console.log(JSON.stringify(m))); }
    else {
      const want = WHAT ? WHAT.split(',') : Object.keys(kinds);
      const box = await fr.evaluate(() => { const r = document.querySelector('canvas').getBoundingClientRect(); return { x: r.x, y: r.y }; }).catch(() => ({ x: 0, y: 0 }));
      const fb = await (await page.$('iframe')).boundingBox().catch(() => null);
      for (const k of want) {
        const m = (kinds[k] || [])[0]; if (!m) { console.log('none of', k); continue; }
        for (const tw of ZOOMS) {
          const r = await fr.evaluate(LOOK, [m.x, m.y, tw]);
          await page.waitForTimeout(900);
          await fr.evaluate(() => { try { render(); } catch (e) {} });
          await page.waitForTimeout(300);
          const fn = path.join(OUT, PROFILE + '_' + k + '_' + tw + '.png');
          await page.screenshot({ path: fn });
          if (r && r.sx != null) {
            const ox = (fb ? fb.x : 0) + r.sx, oy = (fb ? fb.y : 0) + r.sy, W = 360, H = 240;
            const vp = page.viewportSize();
            const cx = Math.max(0, Math.min(vp.width - W, Math.round(ox - W / 2))), cy = Math.max(0, Math.min(vp.height - H, Math.round(oy - H * 0.62)));
            await page.screenshot({ path: path.join(OUT, PROFILE + '_' + k + '_' + tw + '_close.png'), clip: { x: cx, y: cy, width: Math.min(W, vp.width), height: Math.min(H, vp.height) } });
          }
          console.log('shot', k, '@', m.x + ',' + m.y, 'tw', tw, JSON.stringify(r));
        }
      }
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
