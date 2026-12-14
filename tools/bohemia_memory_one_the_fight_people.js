#!/usr/bin/env node
/* MEMORY ONE 12/14 (ask row 1170; Paolo 12/14 on his iPhone: 'when i use the formation that people like showed up invisible bro was
   mad strange'). WHAT A FULL COMPANY'S FIGHT DECODES, AND WHAT THE MAP HOLDS UNDER IT, measured on his late save.

   His day-52 company (the coordinator's late save: tools/bohemia_coordinator_late_save_eyes.js, the same seeding) with twelve men, a
   road fight off the town against the band the road deals (or --band N men, the most the road may send), the fight's board standing.
   Then, in the fight's frame and in the map's frame under it, every decoded picture is counted once:
     sheets   every people sheet the fight holds (UI.imgs fight_rig/...): its kind (packed atlas, whole sheet, night copy), its pixels
     guns     the guns in their hands sheets, the own guns
     board    the ground, the houses, the cover, everything else in UI.imgs
     canvas   every canvas alive in the frame (the board's own, the men's kept pictures, the night copies) counted by where it was made
     bitmaps  every ImageBitmap alive (a packed atlas is one)
     images   every <img> alive, one decoded copy a file
   and the tab's resident memory from the operating system (every renderer process).

     node tools/bohemia_memory_one_the_fight_people.js [--profile phone_portrait] [--band 16] [--out <json>] [--men 12]
   The numbers go to records/target/memory_one/fight_people_<profile>.json (or --out). */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const { ARM } = require(path.join(__dirname, 'bohemia_run_the_crash_hunt.js'));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const PROFILE = arg('profile', 'phone_portrait'), BAND = +arg('band', 0), MEN = +arg('men', 12), AUTO_S = +arg('auto', 15);
const OUT = arg('out', path.join(ROOT, 'records/target/memory_one/fight_people_' + PROFILE + '.json'));
const EXTRA = arg('arm', '') + (process.argv.indexOf('--whole') > 0 ? '\nwindow.__SHEETS_HELD_WHOLE = true;' : '');   /* a line of page code armed before the game (a gate's plant); --whole: the sheets held whole, the old way */
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7],['THE BRAWLER','brawler',7],['THE MILLER','miller',6]];

function procTree(rootPid) {
  const kids = {};
  for (const p of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(p)) continue;
    try { const st = fs.readFileSync('/proc/' + p + '/stat', 'utf8'); const pp = +st.slice(st.lastIndexOf(')') + 2).split(' ')[1]; (kids[pp] = kids[pp] || []).push(+p); } catch (e) {}
  }
  const out = [], q = [rootPid];
  while (q.length) { const p = q.shift(); out.push(p); (kids[p] || []).forEach((k) => q.push(k)); }
  return out;
}
function rss() {
  const r = { renderer: 0, gpu: 0 };
  for (const p of procTree(process.pid)) {
    try { const cmd = fs.readFileSync('/proc/' + p + '/cmdline', 'utf8'); const m = /VmRSS:\s+(\d+)/.exec(fs.readFileSync('/proc/' + p + '/status', 'utf8')); if (!m) continue;
      if (/--type=renderer/.test(cmd)) r.renderer += +m[1] / 1024; else if (/--type=gpu-process/.test(cmd)) r.gpu += +m[1] / 1024; } catch (e) {}
  }
  r.renderer = Math.round(r.renderer); r.gpu = Math.round(r.gpu); return r;
}

/* the fight's own pictures, one decoded copy each (the page's table: UI.imgs), by what they are */
const FIGHT_HELD = () => {
  const MB = (n) => +(n / 1048576).toFixed(2);
  const px = (o) => { if (!o || typeof o !== 'object') return 0;
    if (o.atlas) return px(o.atlas);                                 /* a packed sheet: its atlas is what is decoded */
    if (o.base && o.lift !== undefined) return px(o.base);           /* a night sheet: its base */
    if (o.naturalWidth) return o.naturalWidth * o.naturalHeight * 4;  /* an <img> */
    if (o.width > 0 && o.height > 0) return o.width * o.height * 4;   /* a bitmap or a canvas */
    return 0; };
  const kind = (o) => !o ? 'none' : o.atlas ? 'packed' : (o.base && o.lift !== undefined) ? 'night' : (typeof HTMLImageElement !== 'undefined' && o instanceof HTMLImageElement) ? 'img'
    : (typeof ImageBitmap !== 'undefined' && o instanceof ImageBitmap) ? 'bitmap' : o.getContext ? 'canvas' : typeof o;
  const seen = new Set(), rows = [];
  const imgs = (typeof UI !== 'undefined' && UI.imgs) || {};
  for (const k of Object.keys(imgs)) {
    const o = imgs[k]; if (!o || typeof o !== 'object') continue;
    const back = o.atlas || o; if (seen.has(back)) continue; seen.add(back);
    const g = /^fight_rig\/.*_guns\.webp$|^fight_rig\/own_guns\//.test(k) ? 'guns' : /^fight_rig\/faces/.test(k) ? 'faces' : /^fight_rig\//.test(k) ? 'people' : 'board';
    rows.push({ k: k, g: g, kind: kind(o), w: (o.atlas || o).width || o.naturalWidth || 0, h: (o.atlas || o).height || o.naturalHeight || 0, MB: MB(px(o)) });
  }
  const by = {}; rows.forEach((r) => { by[r.g] = +((by[r.g] || 0) + r.MB).toFixed(2); });
  const men = (typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units) || [];
  return { by: by, total: +rows.reduce((s, r) => s + r.MB, 0).toFixed(1), n: rows.length, rows: rows.sort((a, b) => b.MB - a.MB),
    men: { all: men.length, ours: men.filter((v) => v.side === 'you' || v.team === 'you' || v.ours).length, looks: [...new Set(men.map((v) => { try { return lookOf(v).file; } catch (e) { return '?'; } }))].length },
    packed: window.__PACKED ? { used: window.__PACKED.used, whole: window.__PACKED.whole } : null };
};


/* which cells are drawn from each picture (every draw of a sheet goes through the fight's sheetDraw): the used area against the held */
const USE_ARM = () => {
  if (window.__MEM1_USE) return 'armed';
  const U = window.__MEM1_USE = new Map();   /* backing picture -> { src, w, h, rects: Set } */
  const back = (o) => { for (let i = 0; i < 4 && o; i++) { if (o.atlas || o.t) return o; if (o.base && (o.lift !== undefined || o.lv !== undefined)) { o = o.base; continue; } break; } return o; };
  const d0 = sheetDraw;
  sheetDraw = function (ctx, a) {
    try { const img = back(a[0]);
      if (img && typeof img === 'object' && a.length >= 9) {
        const key = img.atlas || img; let e = U.get(key);
        if (!e) { e = { src: String(img.src || (img.atlas && img.atlas.src) || '?').replace(/^https?:\/\/[^/]+\//, ''), w: key.width, h: key.height, rects: new Set(), packed: !!img.atlas }; U.set(key, e); }
        if (img.atlas && img.t) {   /* the cells the source rectangle crosses, by the table */
          const c0 = Math.floor(a[1] / img.cw), r0 = Math.floor(a[2] / img.ch), c1 = Math.ceil((a[1] + a[3]) / img.cw) - 1, r1 = Math.ceil((a[2] + a[4]) / img.ch) - 1;
          for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) { const i = (r * img.cols + c) * 6; if (img.t[i + 4]) e.rects.add(img.t[i] + ',' + img.t[i + 1] + ',' + img.t[i + 4] + ',' + img.t[i + 5]); }
        } else e.rects.add(Math.round(a[1]) + ',' + Math.round(a[2]) + ',' + Math.round(a[3]) + ',' + Math.round(a[4]));
      } } catch (e) {}
    return d0.apply(this, arguments);
  };
  return 'armed';
};
const USE_READ = () => {
  const U = window.__MEM1_USE; if (!U) return null;
  const out = [];
  U.forEach((e, key) => { let used = 0; e.rects.forEach((r) => { const q = r.split(',').map(Number); used += q[2] * q[3]; });
    const alive = key.width > 0; out.push({ src: e.src, w: e.w, h: e.h, alive: alive, heldMB: +(e.w * e.h * 4 / 1048576).toFixed(2), usedMB: +(used * 4 / 1048576).toFixed(2), cells: e.rects.size, packed: e.packed }); });
  return out.sort((a, b) => b.heldMB - a.heldMB);
};
/* every canvas alive in the frame, by size and where it was made (the counter armed before the page) */
const CANVAS_READ = () => {
  const L = window.__LEAK; if (!L) return null;
  const rows = L.canv.map((x) => ({ o: x.r.deref(), at: x.at })).filter((x) => x.o && x.o.width > 0 && x.o.height > 0)
    .map((x) => ({ w: x.o.width, h: x.o.height, MB: +(x.o.width * x.o.height * 4 / 1048576).toFixed(2), on: x.o.isConnected, id: x.o.id || '', at: x.at.slice(0, 160) }));
  return rows.sort((a, b) => b.MB - a.MB).slice(0, 25);
};

(async () => {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}\n" + ARM + '\n' + EXTRA;
  const d = await drive.open({ profile: PROFILE, fog: false, engage: true, arm });
  const fr = d.fr, page = d.page, errs = [], R = { profile: PROFILE, when: new Date().toISOString(), band: BAND || 'the road', men: MEN };
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  const cdp = await d.ctx.newCDPSession(page);
  const gc = async () => { await cdp.send('HeapProfiler.collectGarbage').catch(() => {}); await page.waitForTimeout(400); await cdp.send('HeapProfiler.collectGarbage').catch(() => {}); };
  const snapFrames = async () => { const o = {}; for (const f of page.frames()) { try { const s = await f.evaluate(() => window.__LEAK && __LEAK.snap ? __LEAK.snap() : null); if (s) o[f.url().split('/').pop().split('?')[0] || 'top'] = { canvasMB: s.canvas.MB, canvasAlive: s.canvas.alive, canvasAt: s.canvas.MBAt, imagesMB: s.images.MB, images: s.images.files, imagesBiggest: s.images.biggest, imagesByDir: s.images.byDir, bitmapsMB: s.bitmaps.MB, bitmaps: s.bitmaps.alive, bitmapsByDir: s.bitmaps.byDir }; } catch (e) {} } return o; };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    const hires = HIRES.slice(0, Math.max(0, MEN - 3));
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [hires]);
    await page.waitForTimeout(3000);
    if (BAND > 0) {   /* the biggest band the road may send (the map's frame deals it; its party math answers BAND men) */
      for (const f of page.frames()) await f.evaluate((n) => { if (typeof partyMath !== 'function' || window.__MEM1_BAND) return; window.__MEM1_BAND = 1; const pm = partyMath;
        window.partyMath = partyMath = function (k, c) { const r = pm.apply(this, arguments); if (k === 'roaming' && r) r.count = n; return r; }; }, BAND).catch(() => {});
    }
    await gc(); R.mapBefore = { rss: rss(), frames: await snapFrames() };
    const ff = await drive.roadFightOffTheTown(d, null, 120000).catch(() => null);
    if (!ff) throw new Error('no road fight came up');
    /* the board stands and every man's sheet is in (the fight asks for them all before turn one) */
    await ff.waitForFunction(() => { try { return FIGHT.S.units.every((v) => !!UI.imgs['fight_rig/' + lookOf(v).file]); } catch (e) { return false; } }, null, { timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(5000);
    R.fightStanding = { rss: rss(), held: await ff.evaluate(FIGHT_HELD), frames: await snapFrames() };
    await gc();
    R.fightAfterGc = { rss: rss(), held: await ff.evaluate(FIGHT_HELD), frames: await snapFrames() };
    /* a few rounds on AUTO: the aim, the swing, the hit and the fall decode (a night copy, a man struck) */
    await ff.evaluate(USE_ARM).catch(() => {});
    /* the held cells' misses: when, and how long a facing waited from its first miss to its first draw */
    await ff.evaluate(() => { if (typeof cellGet !== 'function' || window.__MEM1_MISS) return; const M = window.__MEM1_MISS = { t0: performance.now(), bySec: {}, open: {}, waits: [] }; const cg = cellGet;
      cellGet = function (url, cells, i) { const r = cg.apply(this, arguments); const D = window.__CELLS.dirs[url], k = url + ':' + (D && D[i] >= 0 ? D[i] : 'c' + i), now = performance.now();
        if (!r) { const s_ = Math.floor((now - M.t0) / 1000); M.bySec[s_] = (M.bySec[s_] || 0) + 1; if (M.open[k] === undefined) M.open[k] = now; }
        else if (M.open[k] !== undefined) { M.waits.push(Math.round(now - M.open[k])); delete M.open[k]; }
        return r; };
      M.fell = M.fell || {}; M.held = M.held || {};
      if (window.__SHEETS_HELD_WHOLE) {   /* the old way's own falls: a held or melee sheet not in, an idle's sheet not in */
        const hi = holdImg; holdImg = function (file, dir) { const o = hi.apply(this, arguments); if (!o && (!dir || dir === 'rig_hold/' || dir === 'rig_melee/')) { const s_ = Math.floor((performance.now() - M.t0) / 1000); M.fell[s_] = (M.fell[s_] || 0) + 1; } return o; };
        const B = window.BohemiaIdles; if (B) { ['frame', 'gun'].forEach((n) => { const f0 = B[n]; B[n] = function (look) { const o = f0.apply(this, arguments); if (!o && B.has(look)) { const s_ = Math.floor((performance.now() - M.t0) / 1000); M.fell[s_] = (M.fell[s_] || 0) + 1; } return o; }; }); } }
      if (typeof cellsMan === 'function' && !window.__SHEETS_HELD_WHOLE) { const cm = cellsMan;
        cellsMan = function (url, r) { const o = cm.apply(this, arguments), s_ = Math.floor((performance.now() - M.t0) / 1000);
          if (!r && !o) { M.fell[s_] = (M.fell[s_] || 0) + 1; if (s_ >= 6) { const v = UI.manNow, k = String(url).split('/')[0] + ':' + (v ? (v._cm === 'hit' ? 'after-a-new-layer' : 'no-last') : 'no-man'); M.why = M.why || {}; M.why[k] = (M.why[k] || 0) + 1; } }
          else if (!r && o) M.held[s_] = (M.held[s_] || 0) + 1; return o; }; } }).catch(() => {});
    R.autoOn = await ff.evaluate(() => { let w = ''; try { if (FIGHT.S.deploy && FIGHT.startFight) { FIGHT.startFight(); w += 'start '; } } catch (_e) {} try { UI.auto = true; w += 'auto'; } catch (_e) {} return w; }).catch((e) => String(e));
    R.peak = { total: 0, at: 0 }; R.curve = [];
    for (let t = 0; t < AUTO_S; t += 3) { await page.waitForTimeout(3000);
      const h = await ff.evaluate(FIGHT_HELD).catch(() => null); if (!h) break;
      const c = await ff.evaluate(() => { const L = window.__LEAK; return L ? L.snap() : null; }).catch(() => null);
      const all = h.total + (c ? c.canvas.MB + c.bitmaps.MB * 0 : 0);
      R.curve.push({ s: t + 3, held: h.total, by: h.by, canvasMB: c && c.canvas.MB, bitmapsMB: c && c.bitmaps.MB, alive: await ff.evaluate(() => FIGHT.S.units.filter((v) => !v.dead).length).catch(() => -1) });
      if (c && c.bitmaps.MB + c.canvas.MB > R.peak.total) R.peak = { total: +(c.bitmaps.MB + c.canvas.MB).toFixed(1), bitmaps: c.bitmaps.MB, canvas: c.canvas.MB, at: t + 3 }; }
    R.cells = await ff.evaluate(() => { const C = window.__CELLS; if (!C) return null; let n = 0, mb = 0; Object.keys(C.by).forEach((u) => { const E = C.by[u]; if (E.P && E.P.atlas && E.P.atlas.width) { n++; mb += E.P.atlas.width * E.P.atlas.height * 4 / 1048576; } });
      return { sheets: n, heldMB: +mb.toFixed(1), heldBack: C.heldBack, built: C.built, hit: C.hit, missed: C.missed, failed: C.failed, swept: C.swept, missRate: +(C.missed / Math.max(1, C.hit + C.missed)).toFixed(4) }; }).catch(() => null);
    R.misses = await ff.evaluate(() => { const M = window.__MEM1_MISS; if (!M) return null; const w = M.waits.slice().sort((a, b) => a - b), q = (p) => w.length ? w[Math.min(w.length - 1, Math.floor(p * w.length))] : 0;
      return { why: M.why, fell: M.fell, held: M.held, bySec: M.bySec, waits: w.length, p50: q(.5), p90: q(.9), max: w.length ? w[w.length - 1] : 0, stillOpen: Object.keys(M.open).length }; }).catch(() => null);
    R.use = await ff.evaluate(USE_READ).catch(() => null);
    R.canvases = await ff.evaluate(CANVAS_READ).catch(() => null);
    await gc();
    R.fightPlayed = { rss: rss(), held: await ff.evaluate(FIGHT_HELD).catch(() => null), frames: await snapFrames() };
    try { await page.screenshot({ path: path.join(path.dirname(OUT), 'fight_' + PROFILE + '.png') }); } catch (e) {}
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 8);
  fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  const s = R.fightAfterGc || {};
  console.log('map before:', JSON.stringify(R.mapBefore && R.mapBefore.rss));
  if (s.held) console.log('fight holds', s.held.total, 'MB in', s.held.n, 'pictures', JSON.stringify(s.held.by), 'men', JSON.stringify(s.held.men), 'packed', JSON.stringify(s.held.packed));
  if (s.rss) console.log('rss standing', JSON.stringify(s.rss));
  console.log('peak', JSON.stringify(R.peak), 'cells', JSON.stringify(R.cells));
  console.log('misses', JSON.stringify(R.misses));
  console.log('wrote', OUT, R.err || '');
  await d.close();
})();
