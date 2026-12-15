/* NOTHING STANDS IN ON THE MAP (SLOP HUNT MAP 12/15, ask row 1226; standing screen laws 13 and 15, rule 634(d), ONE ID ONE WHOLE PERSON).
   PAOLO 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO CLEAN IT UP'. The map's finds, each held:
     M1 NO BOX ON THE FAR LAND: his late save (fog on, the valley crossed), the map pinched to its far stop: while the far places' paintings
        are still coming (BOH_REGION.waiting > 0 on some frame: the window is real), no frame of the map's glass carries the old stand-in,
        a flat tan box (#c8a558, 10 x 12 CSS px) on a dark oval; read off the map canvas's own pixels, every 150 ms for 2.4 s
     M2 THE HINT WEARS WHAT HE WEARS: the map's hint ('Tap anywhere on the map...') is said by his veteran with the map's face maker (the
        log row says 'map'), and the face as first drawn is the very picture the map's own face maker draws of that look at that size
        (what the man wears on the map, his helmet), pixel for pixel within 2 percent
     M4 A NAME STAYS BY ITS PLACE: at the far stop no place's name stands more than one line (14 px) above its own spot (the region's
        places and the real places); before, names stacked up to three lines into columns away from their places
     M5 NO STONE ON A NAME: a test name laid right over the landmark's stones (with the town plates, before the landmark is drawn),
        and every name already on the glass then, drawn with the landmarks and without: not one pixel inside them changes
     M3 nothing threw
   PLANTED REDS, each through the same check, each must go red: window.__SLOP_STAND_IN_BACK (the box drawn again, M1);
   window.__HINT_OWN_FACES (the hint draws with the outer page's face maker, bare-headed, M2); window.__NAMES_STACK (three steps up, M4);
   window.__LANDMARK_OVER_NAMES (the stones over the names, M5).
   node gates/nothing_stands_in_on_the_map_gate.js [--profile widescreen|phone_portrait|phone_landscape]   About 3 min */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = (process.argv.indexOf('--profile') > 0 && process.argv[process.argv.indexOf('--profile') + 1]) || 'widescreen';
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 400) + ']' : '')); };
const done = () => { console.log('=== NOTHING STANDS IN ON THE MAP: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* in the map's frame: pinch to the far stop about the focus and watch the glass for the tan box while the far places paint */
const FAR_WATCH = async (fr, page, planted) => {
  await fr.evaluate((pl) => { window.__SLOP_STAND_IN_BACK = !!pl; try { VBT.tiles.clear && VBT.tiles.clear(); } catch (e) {}
    const b = zoomBounds(); setZoomAt(b[1] * 0.5, innerWidth / 2, innerHeight / 2); }, planted);
  await page.waitForTimeout(900);
  await fr.evaluate(() => { const b = zoomBounds(); setZoomAt(b[0], innerWidth / 2, innerHeight / 2); });
  let boxes = 0, waitMax = 0, frames = 0;
  for (let i = 0; i < 16; i++) {
    await page.waitForTimeout(150);
    const r = await fr.evaluate(() => {
      try { if (typeof renderCity === 'function') renderCity(); } catch (e) {}
      const cv = document.querySelector('canvas#cv') || document.querySelector('canvas'); if (!cv) return { err: 'no canvas' };
      const x = cv.getContext('2d'), W = cv.width, H = cv.height, d = x.getImageData(0, 0, W, H).data, q = (typeof CV_DPR === 'number' && CV_DPR) || 1;
      const isTan = (px, py) => { if (px < 0 || py < 0 || px >= W || py >= H) return false; const k = (py * W + px) * 4; return d[k] === 200 && d[k + 1] === 165 && d[k + 2] === 88; };
      /* a SOLID block 8 x 8 CSS px of the tan (the box is 10 x 12): a town's name is painted in the same tan, and its letters' strokes
         are never solid that wide (measured on the phone at 3x: a corner test 6 px apart hit the CHURCH plate twice) */
      let n = 0; const s = Math.round(2 * q);
      const solid = (px, py) => { for (let j = 0; j <= 4; j++) for (let i = 0; i <= 4; i++) if (!isTan(px + i * s, py + j * s)) return false; return true; };
      for (let y = 0; y < H - 4 * s; y += 2) for (let xx = 0; xx < W - 4 * s; xx += 2) if (isTan(xx, y) && solid(xx, y)) { n++; xx += 12 * q; }
      return { n: n, waiting: (window.BOH_REGION && BOH_REGION.waiting) || 0 };
    });
    if (r.err) return { err: r.err };
    frames++; boxes += r.n; waitMax = Math.max(waitMax, r.waiting);
  }
  await fr.evaluate(() => { window.__SLOP_STAND_IN_BACK = false; });
  return { boxes: boxes, waitMax: waitMax, frames: frames };
};

/* the hint said on the map, and its face compared with the map's own face maker's picture of that look */
const HINT_FACE = async (page, fr, planted) => {
  await page.evaluate((pl) => { window.__HINT_OWN_FACES = !!pl; }, planted);
  for (let i = 0; i < 60; i++) { const busy = await page.evaluate(() => { try { return !!(window.BohemiaCrashbox && BohemiaCrashbox.say('map', true)); } catch (e) { return false; } }); if (busy) break; await page.waitForTimeout(1000); }
  await page.waitForTimeout(400);
  const r = await page.evaluate(async () => {
    const C = window.BohemiaCrashbox, hf = C && C.hintFace && C.hintFace(); if (!hf || !hf.first) return { err: 'no hint face' };
    const row = C.log.filter(r => r.id === 'hint').pop();
    const cf = document.getElementById('cityFrame'), cw = cf && cf.contentWindow, MF = cw && cw.BohemiaCrewFaces; if (!MF) return { err: 'no map face maker' };
    const a = document.createElement('canvas'); a.width = a.height = hf.size; MF.draw(a.getContext('2d'), hf.look, hf.size);
    await new Promise(res => setTimeout(res, 300));
    const b = document.createElement('canvas'); b.width = b.height = hf.size; MF.draw(b.getContext('2d'), hf.look, hf.size);   /* again, once its pictures are in */
    const im = new Image(); im.src = hf.first; await new Promise(res => { im.onload = res; im.onerror = res; });
    const c = document.createElement('canvas'); c.width = c.height = hf.size; c.getContext('2d').drawImage(im, 0, 0);
    const da = b.getContext('2d').getImageData(0, 0, hf.size, hf.size).data, dc = c.getContext('2d').getImageData(0, 0, hf.size, hf.size).data;
    let diff = 0, lit = 0;
    for (let k = 0; k < da.length; k += 4) { const on = da[k + 3] > 20 || dc[k + 3] > 20; if (!on) continue; lit++; if (Math.abs(da[k] - dc[k]) + Math.abs(da[k + 1] - dc[k + 1]) + Math.abs(da[k + 2] - dc[k + 2]) + Math.abs(da[k + 3] - dc[k + 3]) > 40) diff++; }
    return { faces: row && row.faces, who: row && row.who, look: hf.look, diff: lit ? diff / lit : 1, lit: lit };
  });
  await page.evaluate(() => { window.__HINT_OWN_FACES = false; });
  for (let i = 0; i < 20; i++) { const up = await page.evaluate(() => { const h = document.getElementById('cbxsay'); return !!(h && h.style.display !== 'none' && h.offsetWidth > 0); }); if (!up) break; await page.waitForTimeout(500); }
  await page.waitForTimeout(600);
  return r;
};


/* M4: every drawn name's step up from its own spot, at the far stop */
const NAME_STEPS = (fr, planted) => fr.evaluate((pl) => {
  window.__NAMES_STACK = !!pl; const b = zoomBounds(); setZoomAt(b[0], innerWidth / 2, innerHeight / 2); renderCity();
  const R = window.BOH_REGION, P = window.BOH_REAL_PLACES;
  const reg = (R.nameBoxes || []).filter(x => !x[5]).map(x => [x[3], x[4]]), real = ((P && P.steps) || []).map(x => [x[0], x[1]]);
  window.__NAMES_STACK = false; renderCity();
  const all = reg.concat(real); return { named: all.length, worst: all.reduce((m, x) => Math.max(m, x[1]), 0), far: all.filter(x => x[1] > 14).map(x => x[0] + ' ' + x[1]) };
}, planted);
/* M5: a test name laid on the glass right over the landmark's stones (drawn with the town plates, before the landmark), then the
   names that were on the glass before the stones (LM.under) drawn with the landmarks and without, compared pixel for pixel */
const STONES_ON_NAMES = (fr, planted) => fr.evaluate((pl) => {
  window.__LANDMARK_OVER_NAMES = !!pl; const LM = BOH_REGION.landmarks, keep = LM.list;
  const cv = document.getElementById('cv'), x = cv.getContext('2d'), q = (typeof CV_DPR === 'number' && CV_DPR) || 1;
  const b = zoomBounds(); setZoomAt(b[0], innerWidth / 2, innerHeight / 2);   /* the far stop: the whole valley on the glass, the landmark with it */
  renderCity(); const at = (LM.at || [])[0]; if (!at) { window.__LANDMARK_OVER_NAMES = false; return { err: 'the landmark is not on the glass', landmarks: keep.length }; }
  const FAKE = [at[0] - 30, at[1] - Math.max(14, at[3]), 60, 13];
  const orig = window.mapPlatesDraw;
  window.mapPlatesDraw = function () { const r = orig.apply(this, arguments); try { g.save(); g.fillStyle = '#0e0b08'; g.fillRect(FAKE[0], FAKE[1], FAKE[2], FAKE[3]); g.restore(); MAP_NAMES.drawn.push({ b: FAKE, t: 'TEST NAME', kind: 'plate' }); MAP_NAMES.boxes.push({ b: FAKE, t: 'TEST NAME', kind: 'plate' }); } catch (e) {} return r; };
  let changed = 0, boxes = 0; const hit = [];
  try {
    LM.list = []; renderCity(); const names = (LM.under || []).length ? LM.under.map(n => n.slice()) : (MAP_NAMES.drawn || []).map(e => e.b.slice());
    const grab = n => x.getImageData(Math.round(n[0] * q), Math.round(n[1] * q), Math.max(1, Math.round(n[2] * q)), Math.max(1, Math.round(n[3] * q))).data;
    const all = names.concat([FAKE]); const without = all.map(grab);
    LM.list = keep; renderCity();
    all.forEach((n, i) => { boxes++; const d = grab(n), w0 = without[i]; let c = 0;
      for (let k = 0; k < d.length; k += 4) if (Math.abs(d[k] - w0[k]) + Math.abs(d[k + 1] - w0[k + 1]) + Math.abs(d[k + 2] - w0[k + 2]) > 30) c++;
      if (c > 2) { changed++; if (hit.length < 6) hit.push((i === all.length - 1 ? 'TEST NAME' : 'name ' + i) + ' ' + c); } });
  } finally { window.mapPlatesDraw = orig; LM.list = keep; window.__LANDMARK_OVER_NAMES = false; renderCity(); }
  return { boxes: boxes, changed: changed, hit: hit, landmarks: keep.length, at: at };
}, planted);

(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: true, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && window.BOH_REGION && BOH_REGION.ready, null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    try { await fr.waitForFunction(() => window.LOOP && LOOP.startPaid, null, { timeout: 30000 }); } catch (e) {}   /* BEGIN's fresh start lays a new fog: after it */
    await page.waitForTimeout(1500);
    await fr.evaluate(() => { try { FOG.all = true; FOG.ready = true; } catch (e) {} });
    await page.waitForTimeout(2500);
    for (const f of page.frames()) { try { const L = f.locator('button.lv'); if (await L.count()) { await L.first().click({ timeout: 4000, force: true }); break; } } catch (e) {} }
    await page.waitForTimeout(3000);

    const m1 = await FAR_WATCH(fr, page, false);
    ok('M1 no box on the far land while its places paint (' + PROFILE + ')', !m1.err && m1.boxes === 0 && m1.waitMax > 0, JSON.stringify(m1));
    const m1p = await FAR_WATCH(fr, page, true);
    ok('M1 PLANTED: the stand-in drawn again is seen', !m1p.err && m1p.boxes > 0, JSON.stringify(m1p));

    await fr.evaluate(() => { const b = zoomBounds(); setZoomAt(1, innerWidth / 2, innerHeight / 2); });
    await page.waitForTimeout(1500);
    const m2 = await HINT_FACE(page, fr, false);
    ok('M2 the map hint is drawn by the map\'s face maker', !m2.err && m2.faces === 'map', JSON.stringify(m2));
    ok('M2 the hint\'s face is the picture the map draws of him (what he wears), within 2%', !m2.err && m2.diff <= 0.02 && m2.lit > 200, JSON.stringify(m2));
    const m2p = await HINT_FACE(page, fr, true);
    ok('M2 PLANTED: the outer page\'s face maker is caught (bare-headed, a different picture)', !m2p.err && (m2p.faces === 'own' && m2p.diff > 0.02), JSON.stringify(m2p));

    const m4 = await NAME_STEPS(fr, false), m4p = await NAME_STEPS(fr, true);
    ok('M4 a name stays by its place: none more than one line over its spot at the far stop', m4.named > 3 && m4.worst <= 14, JSON.stringify(m4));
    ok('M4 PLANTED: three steps up stack names away from their places', m4p.worst > 14, JSON.stringify(m4p));
    const m5 = await STONES_ON_NAMES(fr, false), m5p = await STONES_ON_NAMES(fr, true);
    ok('M5 no stone on a name: every name under the stones the same with the landmarks drawn and without (a test name laid on them)', !m5.err && m5.boxes > 0 && m5.changed === 0 && m5.landmarks > 0, JSON.stringify(m5));
    ok('M5 PLANTED: the stones over the names are caught', m5p.changed > 0, JSON.stringify(m5p));

    ok('M3 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('the walk ran', false, String(e).slice(0, 300)); }
  await d.close();
  done();
})();
