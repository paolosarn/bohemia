#!/usr/bin/env node
/* THE MAP'S MARKERS ARE REAL (MARKERS ONE 12/15/26, ask row 1229). Paolo 12/15, over his screen of the map with six markers circled in
   red (records/paolo_screens/PAOLO_THE_SLOP_MAP_MARKERS_12_15_26.png): 'LOOK BROT THESE FUCKING SLOP LOGOS I COLORED IN RED ARE SO DOGSHIT
   MAN COME THE FUCK ON'. Record: records/BOHEMIA_MARKERS_ONE_THE_MAP_MARKERS_ARE_REAL_12_15_26.md.

   M1 THE SHEET: every marker kind the map draws has its picture (barricade x/y, truck x/y, overpass x/y, slide, three lairs, two camps,
      yard, ruin, mast, banner in two winds), rendered at the map's own camera (30 degrees up, the grid turned 45), with one ruler (half a man, the
      men's 98 px)                                                                      planted: the camp's cell taken out, red
   M2 A REAL THING, NEVER A FLAT CHIP: every cell is a render: hundreds of colours, light and shade across it, a soft contact shadow under
      it, five parts or more                                                            planted: a cell cut to three flat colours, red
   M3 THE PAINTERS: the map's camps, lairs, ruins, masts and road blocks (slices/bohemia_world_state_map.js), the wild's camps, yards
      and lairs (slices/bohemia_wild_bands.js) and every flag (mapFlagDraw) go through the real drawer; the painted squares are reachable
      only with MARKERS.on = false; the drawer is on the page                           planted: mapFlagDraw without the banner, red
   M3b THE REST: the graves, the bundle of the fallen, a siege's camps, the taker's flag, a raid's smoke, a job's camp, the valley
      camps' smoke, the skulls on the map's tape                                         planted: the graves' painted slats back, red
   M4 ON THE GLASS, FROM HIS LATE SAVE WITH A WORLD CODE (the laptop): at the far zoom, the opening zoom and close, the camera on one of
      every kind the game has, each is drawn by the real drawer, reads (at least 12 CSS px tall at the far end, never past 170 close),
      and what is on the glass where it stands is a render (many colours)
   M5 THE BEFORE, PLANTED ON THE GLASS: MARKERS.on = false and the same frame: the real drawer draws nothing and the old chip is back
      (fewer colours where the marker stands): the legs bite
   M6 nothing threw
   Run: node gates/the_map_markers_are_real_gate.js [--static]     (about 3 min; --static 1 s) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + (msg || '')); return ok; };
const KINDS = ['barricade_x', 'barricade_y', 'truck_x', 'truck_y', 'overpass_x', 'overpass_y', 'slide', 'lair', 'lair_pickup', 'lair_sedan', 'camp', 'camp_carts', 'yard', 'ruin', 'mast', 'banner_0', 'banner_1', 'grave', 'grave_mine', 'bundle_1', 'bundle_3'];
const J = path.join(ROOT, 'slices/map_markers/real/markers.json');

function sheetLegs(data, pixels, W, tag) {
  const miss = KINDS.filter(k => !data.cells[k]);
  const cam = data.camera || {};
  const m1 = !miss.length && cam.tilt === 60 && cam.grid_turn === 45 && data.man_px === 98 && data.scale_vs_men === 0.5;
  const bad = [];
  for (const k of KINDS) {
    const c = data.cells[k]; if (!c) continue;
    const cols = new Set(); let soft = 0, opaque = 0, lum = [];
    for (let y = c.y; y < c.y + c.h; y++) for (let x = c.x; x < c.x + c.w; x++) {
      const i = (y * W + x) * 4, a = pixels[i + 3]; if (!a) continue;
      if (a === 255) { opaque++; cols.add((pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2]); lum.push(0.3 * pixels[i] + 0.59 * pixels[i + 1] + 0.11 * pixels[i + 2]); }
      else if (pixels[i] < 40 && pixels[i + 1] < 40 && pixels[i + 2] < 40) soft++;
    }
    const mean = lum.reduce((a, b) => a + b, 0) / Math.max(1, lum.length), sd = Math.sqrt(lum.reduce((a, b) => a + (b - mean) * (b - mean), 0) / Math.max(1, lum.length));
    const need = k.startsWith('banner') ? 60 : (k.startsWith('grave') || k.startsWith('bundle')) ? 80 : 150;
    if (!(cols.size >= need && sd >= 10 && soft >= 20 && (c.objects | 0) >= 5)) bad.push(k + ' (' + cols.size + ' colours, spread ' + sd.toFixed(1) + ', shadow ' + soft + ' px, ' + c.objects + ' parts)');
  }
  return { m1, miss, bad };
}

(async () => {
  const t0 = Date.now(), errs = [];
  /* ---- M1, M2: the sheet ---- */
  let data = null, img = null;
  try { data = JSON.parse(fs.readFileSync(J, 'utf8')); } catch (e) { errs.push('json ' + e.message); }
  const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const browser = await chromium.launch();
  try {
    const pg = await browser.newPage();
    const b64 = fs.readFileSync(path.join(ROOT, 'slices/map_markers/real/markers.webp')).toString('base64');
    img = await pg.evaluate(async (src) => { const im = new Image(); im.src = src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: Array.from(x.getImageData(0, 0, im.width, im.height).data) }; }, 'data:image/webp;base64,' + b64);
    await pg.close();
  } catch (e) { errs.push('sheet ' + e.message); }
  if (data && img) {
    const r = sheetLegs(data, img.d, img.w, 'real');
    check(r.m1, 'M1 THE SHEET', 'every kind (' + KINDS.length + ') at the map camera (tilt 60, grid 45), one ruler (98 px, half a man)' + (r.miss.length ? '; missing ' + r.miss.join(',') : ''));
    check(!r.bad.length, 'M2 A REAL THING, NEVER A FLAT CHIP', r.bad.length ? r.bad.join('; ') : 'every cell a render: colours, shade, a soft shadow, five parts or more');
    /* planted: the camp taken out; a cell cut to three flat colours */
    const d2 = JSON.parse(JSON.stringify(data)); delete d2.cells.camp;
    const p1 = sheetLegs(d2, img.d, img.w);
    check(!p1.m1, 'M1p PLANTED the camp taken out', 'red as it must be (missing ' + p1.miss.join(',') + ')');
    const flat = img.d.slice(), c = data.cells.lair, pal = [[107, 59, 34], [142, 86, 52], [217, 209, 189]];
    for (let y = c.y; y < c.y + c.h; y++) for (let x = c.x; x < c.x + c.w; x++) { const i = (y * img.w + x) * 4; if (!flat[i + 3]) continue; const q = pal[(x + y) % 3 === 0 ? 2 : (y % 2)]; flat[i] = q[0]; flat[i + 1] = q[1]; flat[i + 2] = q[2]; flat[i + 3] = 255; }
    const p2 = sheetLegs(data, flat, img.w);
    check(p2.bad.some(b => b.startsWith('lair')), 'M2p PLANTED the lair cut to three flat colours (the old rust slab)', 'red as it must be');
  } else { check(false, 'M1 THE SHEET', errs.join('; ')); }

  /* ---- M3: the painters ---- */
  const ws = fs.readFileSync(path.join(ROOT, 'slices/bohemia_world_state_map.js'), 'utf8');
  const wb = fs.readFileSync(path.join(ROOT, 'slices/bohemia_wild_bands.js'), 'utf8');
  const page = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
  const flagFn = (p) => (p.match(/function mapFlagDraw\([\s\S]*?\n\}/) || [''])[0];
  const painters = (wsS, wbS, pageS) => {
    const out = [];
    if (!/RM\.draw\(RM\.pick\('camp'/.test(wsS) || !/RM\.draw\(RM\.pick\('lair'/.test(wsS) || !/RM\.draw\('ruin'/.test(wsS) || !/RM\.draw\('mast'/.test(wsS) || !/RM\.draw\(roadId\(r\.kind/.test(wsS)) out.push('the valley\'s marks');
    if (!/else \{ var rb = roadblock\(r\.kind, u\)/.test(wsS) || !/if \(RM\) RM\.draw\(RM\.pick\('lair'[^\n]*else \{ var wk = wreck\(u\)/.test(wsS)) out.push('the valley\'s painted squares reachable with the drawer on');
    if (!/RM\.draw\(RM\.pick\(rid, h\.x, h\.y\), q\.sx, fy/.test(wbS) || !/if \(!h\.mark && !RM\) \{/.test(wbS)) out.push('the wild\'s homes');
    const f = flagFn(pageS); if (!/BohemiaMarkers\.banner\(px, footY, tall, col/.test(f) || f.indexOf('return; }\n  var top = footY - tall;') < 0) out.push('mapFlagDraw');
    if (pageS.indexOf('<script src="bohemia_map_markers_real.js"></script>') < 0) out.push('the drawer\'s script on the page');
    return out;
  };
  /* batch two: the graves, the bundle of the fallen, the siege's camps and the taker's flag, a job's camp, the smoke, the skulls' tape */
  const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
  const two = (gr, ca, cr, jk, wbS, wsS) => {
    const out = [];
    if (!/RM\.draw\(mine \? 'grave_mine' : 'grave'/.test(gr) || !/var rg = realGrave\(cx, by, mine\); if \(rg\) return;/.test(gr)) out.push('the graves');
    if (!/RM\.draw\(n > 1 \? 'bundle_3' : 'bundle_1'/.test(ca)) out.push('the bundle of the fallen');
    if (!/RM\.draw\(RM\.pick\('camp'[^\n]*tint: ink\(t\.by\)/.test(cr) || !/RM\.banner\(q\.sx - 18 \* kp, fy, 40 \* kp, ink\(t\.holder\)/.test(cr) || !/RM\.smoke\(/.test(cr)) out.push('the siege, the taker\'s flag, the raid\'s smoke');
    if (!/RM\.draw\(RM\.pick\('camp', c\.x, c\.y\), q\.sx, fy, \{ tint: '#c4553f'/.test(jk)) out.push('a job\'s camp');
    if (!/RM\.smoke\(fp\.sx, fp\.sy/.test(wsS)) out.push('the valley camps\' smoke');   /* OUTSIDE TWO 12/16 (__SMOKE_IS_SMOKE__, ask row 1295): the soft smoke now stands up before the sheet too */
    if (!/g\.fillStyle = 'rgba\(15,16,19,0\.86\)'; g\.fillRect\(x0, y0, w \+ 5, 10\)/.test(wbS)) out.push('the skulls on the map\'s tape');
    return out;
  };
  const m3b = two(rd('slices/bohemia_graves.js'), rd('slices/bohemia_carcass.js'), rd('slices/bohemia_crisis.js'), rd('slices/bohemia_job_kinds.js'), wb, ws);
  check(!m3b.length, 'M3b THE REST OF THE MAP\'S MARKS', m3b.length ? 'still painted: ' + m3b.join(', ') : 'graves, the bundle, the siege, the taker\'s flag, a raid\'s smoke, a job\'s camp, the camps\' smoke and the skulls\' tape through the real drawer');
  const m3bp = two(rd('slices/bohemia_graves.js').replace('var rg = realGrave(cx, by, mine); if (rg) return;', ''), rd('slices/bohemia_carcass.js'), rd('slices/bohemia_crisis.js'), rd('slices/bohemia_job_kinds.js'), wb, ws);
  check(m3bp.indexOf('the graves') >= 0, 'M3bp PLANTED the graves\' painted slats back', 'red as it must be');
  const m3 = painters(ws, wb, page);
  check(!m3.length, 'M3 THE PAINTERS', m3.length ? 'not through the real drawer: ' + m3.join(', ') : 'the valley\'s marks, the wild\'s homes and every flag go through the real drawer; the squares only with MARKERS.on = false');
  const m3p = painters(ws, wb, page.replace(/  if \(window\.BohemiaMarkers && window\.MARKERS && MARKERS\.on !== false\) \{ try \{ BohemiaMarkers\.banner[^\n]*\n/, ''));
  check(m3p.indexOf('mapFlagDraw') >= 0, 'M3p PLANTED mapFlagDraw without the banner (the stick and rectangle)', 'red as it must be');

  if (process.argv.includes('--static')) { await browser.close(); console.log('THE MAP\'S MARKERS ARE REAL: ' + pass + ' passed, ' + fail + ' failed (static)'); process.exit(fail ? 1 : 0); }
  await browser.close();

  /* ---- M4, M5: on the glass, from his late save with a world code ---- */
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9]];
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.bench.v1', 'K7QM9X'); } catch (e) {}";
  let d = null;
  try {
    d = await drive.open({ profile: 'widescreen', fog: false, engage: false, arm });
    d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function' && window.BohemiaWorldStateMap && window.BohemiaWild, null, { timeout: 180000 });
    await d.fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] })))); DAY.day = 52; loopSettleBats(44000, 'late save'); }, [HIRES]);
    await d.page.waitForTimeout(3000);
    const res = await d.fr.evaluate(async () => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms));
      for (let i = 0; i < 40 && !(window.BohemiaMarkers && BohemiaMarkers.ready()); i++) { try { render(); } catch (e) {} await wait(250); }
      const S = BohemiaWorldStateMap.state(), out = { ready: BohemiaMarkers.ready(), kinds: {}, plant: {} };
      const targets = [];
      const one = (kind, id, x, y) => { if (!targets.some(t => t.kind === kind)) targets.push({ kind, id, x, y }); };
      if (S) { S.marks.forEach(m => one('ws_' + m.kind, { camp: 'camp', lair: 'lair', ruin: 'ruin', legend: 'mast' }[m.kind], m.x, m.y)); S.roads.forEach(r => one('road_' + r.kind, r.kind, r.x, r.y)); }
      (BohemiaWorldStateMap.passes() || []).filter(p => !p.open).forEach(p => one('pass_' + (p.kind === 'slide' ? 'slide' : 'barricade'), p.kind === 'slide' ? 'slide' : 'barricade', p.x, p.y));
      (BohemiaWild.homes || []).forEach(h => { if (h.mark) return; const k = BohemiaWild.D.kinds[h.kind] || {}; one('home_' + (h.kind === 'beasts' ? 'beasts' : k.look === 'robot' ? 'robot' : 'camp'), h.kind === 'beasts' ? 'lair' : k.look === 'robot' ? 'yard' : 'camp', h.x, h.y); });
      const look = (x, y, tw) => { try { CAMF.on = false; } catch (e) {} const zb = zoomBounds(); setZoomAt(Math.max(zb[0], Math.min(zb[1], tw / TW0)), CVW / 2, CVH / 2);
        for (let i = 0; i < 3; i++) { render(); const o = window.__MAP_OXY, p = iso(x + 0.5, y + 0.5, o.ox, o.oy); panX += CVW / 2 - p.sx; panY += CVH / 2 - p.sy; } render(); };
      const dpr = (typeof CV_DPR === 'number' && CV_DPR) || 1, cvx = document.getElementById('cv').getContext('2d');
      const colours = (bx) => { if (!bx) return 0; const x = Math.max(0, Math.floor(bx.x * dpr)), y = Math.max(0, Math.floor(bx.y * dpr)), w = Math.max(1, Math.min(Math.ceil(bx.w * dpr), cvx.canvas.width - x)), h = Math.max(1, Math.min(Math.ceil(bx.h * dpr), cvx.canvas.height - y));
        const d = cvx.getImageData(x, y, w, h).data, s = new Set(); for (let i = 0; i < d.length; i += 4) s.add((d[i] >> 2 << 12) | (d[i + 1] >> 2 << 6) | (d[i + 2] >> 2)); return s.size; };
      /* the box the drawer drew for this block, read off the drawer itself (it returns its box): one call at the frame's own camera */
      const boxOf = (t) => { const o = window.__MAP_OXY, p = iso(t.x, t.y, o.ox, o.oy); return { sx: p.sx, sy: p.sy + TH / 2 }; };
      for (const t of targets) {
        const row = out.kinds[t.kind] = { id: t.id, zooms: {} };
        for (const tw of [5, 18, 90]) {
          look(t.x, t.y, tw);
          const ids = (t.id === 'truck' || t.id === 'overpass' || t.id === 'barricade') ? [t.id + '_x', t.id + '_y'] : (BohemiaMarkers.variants[t.id] || [t.id]);
          const S0 = Object.assign({}, BohemiaMarkers.state.drew); render(); const S1 = BohemiaMarkers.state.drew;
          let drew = 0; ids.forEach(k => { drew += (S1[k] | 0) - (S0[k] | 0); });
          const g0 = boxOf(t), id = t.id === 'truck' || t.id === 'overpass' || t.id === 'barricade' ? null : BohemiaMarkers.pick(t.id, t.x, t.y);
          const c = BohemiaMarkers.cell(id || (t.id + '_x')), z = BohemiaMarkers.ruler();
          const bx = c ? { x: g0.sx - c.foot[0] * z, y: g0.sy - c.foot[1] * z, w: c.w * z, h: c.h * z } : null;
          row.zooms[tw] = { drew, h: bx ? Math.round(bx.h) : 0, cols: colours(bx), TW: Math.round(TW) };
        }
        if (!Object.keys(out.plant).length) {   /* M5: the before, planted on the same frame */
          look(t.x, t.y, 90); const g0 = boxOf(t), c = BohemiaMarkers.cell(t.id === 'truck' || t.id === 'overpass' || t.id === 'barricade' ? t.id + '_x' : BohemiaMarkers.pick(t.id, t.x, t.y)), z = BohemiaMarkers.ruler();
          const bx = { x: g0.sx - c.foot[0] * z, y: g0.sy - c.foot[1] * z, w: c.w * z, h: c.h * z };
          const realCols = colours(bx); const S0 = Object.assign({}, BohemiaMarkers.state.drew);
          MARKERS.on = false; render(); let drew = 0; for (const k in BohemiaMarkers.state.drew) drew += (BohemiaMarkers.state.drew[k] | 0) - (S0[k] | 0);
          out.plant = { kind: t.kind, drewOff: drew, realCols, offCols: colours(bx) }; MARKERS.on = true; render();
        }
      }
      return out;
    });
    const rows = Object.entries(res.kinds);
    const bad4 = [];
    for (const [k, r] of rows) {
      const z = r.zooms, far = z[5], mid = z[18], near = z[90];
      if (!(far.drew > 0 && mid.drew > 0 && near.drew > 0)) bad4.push(k + ' not drawn by the real drawer (' + [far.drew, mid.drew, near.drew] + ')');
      if (!(far.h >= 12 && near.h <= 170)) bad4.push(k + ' does not read (far ' + far.h + ' px, close ' + near.h + ' px)');
      if (!(near.cols >= 60)) bad4.push(k + ' close is ' + near.cols + ' colours where it stands');
    }
    check(res.ready && rows.length >= 8 && !bad4.length, 'M4 ON THE GLASS, THREE ZOOMS', bad4.length ? bad4.slice(0, 6).join('; ') : rows.length + ' kinds in this game (' + rows.map(([k, r]) => k + ' ' + r.zooms[5].h + '/' + r.zooms[18].h + '/' + r.zooms[90].h + ' px').join(', ') + ')');
    const P = res.plant;
    check(P && P.drewOff === 0 && P.realCols > P.offCols, 'M5 THE BEFORE, PLANTED ON THE GLASS (MARKERS.on = false)', P ? P.kind + ': the real drawer drew ' + P.drewOff + '; ' + P.realCols + ' colours real, ' + P.offCols + ' with the old chip' : 'no plant');
  } catch (e) { check(false, 'M4 ON THE GLASS', String(e && e.message || e).slice(0, 300)); }
  if (d) await d.close().catch(() => {});
  check(!errs.length, 'M6 NOTHING THREW', errs.slice(0, 3).join(' | '));
  console.log('THE MAP\'S MARKERS ARE REAL: ' + pass + ' passed, ' + fail + ' failed (' + Math.round((Date.now() - t0) / 1000) + ' s)');
  process.exit(fail ? 1 : 0);
})();
