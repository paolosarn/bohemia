#!/usr/bin/env node
/* ============================================================================
   FIGHT ENGINE ONE (12/16/26; VAMILY rule 666, ask rows 1292, 1293). WHERE A BIG FIGHT'S FRAME GOES.
   Paolo 12/16: 'you have to create a whole efficient coding system where we can hold up to 60-80 fighters on screen'.
   His late save (the coordinator's: day 52, 44,000 batteries, nine hires at level 7 to 9), a road fight off the town, then the SAME
   fight dealt again at N fighters (his company as handed, their band grown to N by repeating its own kinds; a fixed seed so two
   builds deal the same board), on AUTO, on a phone-shaped browser:
     PROFILE  phone_portrait (390 x 844 at 3x), phone_landscape (844 x 390 at 3x), widescreen (1920 x 1080 at 1x)
     CPU      the page's thread slowed 4x (a mid phone) and 6x (an older one): Emulation.setCPUThrottlingRate
     GPU      'vk' (default): SwiftShader as a Vulkan GPU, so the page's thread RECORDS the drawing and the GPU process paints it,
              as on his iPhone; 'none': this box's software canvas ON the page's thread (every pixel slowed by the throttle too)
   Every stretch:
     FRAMES   every frame the fight frame got (its own requestAnimationFrame): fps, median, p95, worst, over 16.7 / 33 / 50 ms,
              FREEZES (gaps over 200 ms)
     WHERE    every frame's time inside the fight's own functions, self time (a function's time less the timed functions it called):
              the sim and AI (tick), the ground, the men, the fallen, the faces and bars, the effects, the white flash, the HUD
     GC       the garbage collector's time on the page's thread (the trace's MinorGC and MajorGC)
     MEMORY   the JS heap; every live canvas, image and bitmap the page made (width x height x 4: what the iPhone counts against its
              canvas cap)
     FLASH    how many frames the full-glass white (#shotflash) was up, its peak
   USE: node tools/bohemia_fight_engine_measure.js --profile phone_portrait|phone_landscape|widescreen [--n 0,40,60,80] [--cpu 4,6]
        [--secs 8] [--gpu vk|none] [--json out.json] [--shots dir] [--arm '<js in every page first>'] [--trace 1]
   --n 0 means the fight as the road dealt it.
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* every canvas, image and bitmap a page makes, kept by a weak reference, so a stretch can say what is alive and how big (the iPhone
   counts every canvas's backing store against one cap, and every decoded picture against the tab) */
const ARM_MEM = "(function(){ try { if (window.__FE_MEM) return; var M = window.__FE_MEM = { c: [], i: [], b: [] }; var WR = window.WeakRef; if (!WR) return;"
  + " var ce = Document.prototype.createElement; Document.prototype.createElement = function (t) { var e = ce.apply(this, arguments); try { var k = String(t).toLowerCase(); if (k === 'canvas') M.c.push(new WR(e)); else if (k === 'img') M.i.push(new WR(e)); } catch (x) {} return e; };"
  + " if (window.OffscreenCanvas) { var O0 = window.OffscreenCanvas; var O1 = function (w, h) { var e = new O0(w, h); try { M.c.push(new WR(e)); } catch (x) {} return e; }; O1.prototype = O0.prototype; window.OffscreenCanvas = O1; }"
  + " if (window.createImageBitmap) { var cb = window.createImageBitmap; window.createImageBitmap = function () { return cb.apply(this, arguments).then(function (b) { try { M.b.push(new WR(b)); } catch (x) {} return b; }); }; }"
  + " } catch (e) {} })();";

/* the fight frame's own functions timed (self time, the timed functions inside a call taken off it), every frame of a stretch */
const PROBE = (names) => {
  if (window.__FE) return Object.keys(window.__FE.fn).length;
  const FE = window.__FE = { on: false, fn: {}, stack: [], frames: [], t0: 0, flash: { up: 0, peak: 0 } };
  const wrap = (n) => {
    const f = window[n]; if (typeof f !== 'function' || f.__fe) return;
    const rec = FE.fn[n] = { self: 0, incl: 0, calls: 0 };
    const w = function () {
      if (!FE.on) return f.apply(this, arguments);
      const fr = { kids: 0 }; FE.stack.push(fr); const t0 = performance.now();
      try { return f.apply(this, arguments); }
      finally { const dt = performance.now() - t0; FE.stack.pop(); rec.incl += dt; rec.self += dt - fr.kids; rec.calls++; const up = FE.stack[FE.stack.length - 1]; if (up) up.kids += dt; }
    };
    w.__fe = true; try { window[n] = w; } catch (e) {}
  };
  names.forEach(wrap);
  /* the fight's own frames: requestAnimationFrame here, the white's state with each */
  const tick = (t) => { if (FE.on) { FE.frames.push(t); const el = document.getElementById('shotflash'); const a = el ? +el.style.opacity || 0 : 0; if (a > 0) { FE.flash.up++; FE.flash.peak = Math.max(FE.flash.peak, a); } } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  return Object.keys(FE.fn).length;
};
const TIMED = ['tick', 'draw', 'drawGround', 'groundOn', 'ringCanvas', 'campOnBoard', 'keepLayers', 'goreTick', 'drawStains', 'drawFire', 'drawCalled', 'drawDroneGround',
  'drawStanding', 'drawFlood', 'drawBody', 'drawMan', 'blitMan', 'drawFace', 'drawPortrait', 'roundsMark', 'drawDrops', 'drawDust', 'drawSmoke', 'drawLash', 'drawDrones', 'drawCeiling',
  'mkOutline', 'noWords', 'placeTurn', 'placePick', 'placeTag', 'placeBreath', 'placeWinds', 'placeHeals', 'placeHurts', 'hud', 'tickShot', 'tickPool', 'tickWhy', 'tickVet', 'tickCall',
  'oddsTick', 'keptTick', 'hauntTick', 'teachNext', 'roundSkip', 'armsKeepAll', 'poseSweep', 'sheetsHeldSweep', 'standingSheets', 'groundFullCheck', 'autoFrame', 'stepGlide',
  'camLeft', 'glassJolt', 'cutStep', 'cutAfter', 'shotBarrel'];
/* where each timed function's self time is filed, for the table */
const BUCKET = { tick: 'sim + AI (tick)', oddsTick: 'sim + AI (tick)', roundSkip: 'sim + AI (tick)', keptTick: 'sim + AI (tick)',
  drawGround: 'ground', groundOn: 'ground', ringCanvas: 'ground', campOnBoard: 'ground', groundFullCheck: 'ground', drawStanding: 'ground', drawFlood: 'ground',
  drawMan: 'men', blitMan: 'men', keepLayers: 'men', armsKeepAll: 'men (sheets kept)', poseSweep: 'men (sheets kept)', sheetsHeldSweep: 'men (sheets kept)', standingSheets: 'men (sheets kept)',
  drawBody: 'the fallen', goreTick: 'the fallen', drawStains: 'the fallen',
  drawFace: 'faces + bars', drawPortrait: 'faces + bars', roundsMark: 'faces + bars',
  drawDrops: 'effects', drawDust: 'effects', drawSmoke: 'effects', drawLash: 'effects', drawDrones: 'effects', drawCeiling: 'effects', drawFire: 'effects', drawCalled: 'effects', drawDroneGround: 'effects', shotBarrel: 'effects',
  tickShot: 'white flash', glassJolt: 'camera', autoFrame: 'camera', stepGlide: 'camera', camLeft: 'camera', cutStep: 'camera', cutAfter: 'camera',
  mkOutline: 'board marks', draw: 'draw (the rest)', noWords: 'HUD + words', placeTurn: 'HUD + words', placePick: 'HUD + words', placeTag: 'HUD + words', placeBreath: 'HUD + words',
  placeWinds: 'HUD + words', placeHeals: 'HUD + words', placeHurts: 'HUD + words', hud: 'HUD + words', tickPool: 'HUD + words', tickWhy: 'HUD + words', tickVet: 'HUD + words', tickCall: 'HUD + words',
  hauntTick: 'HUD + words', teachNext: 'HUD + words' };

/* the fight dealt again at n fighters, the same seed every build, on AUTO */
const DEAL = async ([n, seed]) => {
  const S0 = FIGHT.S, mine = S0.units.filter(u => u.side !== 'them').length;
  const kinds = (window.__FE_KINDS = window.__FE_KINDS || S0.units.filter(u => u.side === 'them').map(u => u.kind));
  const o = Object.assign({}, window.__FE_OPTS || (window.__FE_OPTS = Object.assign({}, window.FIGHT_OPTS || {})));
  const p0 = o.party && !Array.isArray(o.party) ? o.party : {};
  if (n > 0) { const band = []; for (let i = 0; band.length < Math.max(1, n - mine); i++) band.push(kinds[i % kinds.length]); o.party = Object.assign({}, p0, { band, count: band.length, parties: n >= 40 ? 3 : (p0.parties || 1) }); }
  o.seed = seed; o.auto = true; delete o.deal;
  window.FIGHT_OPTS = o;
  const st = await Promise.race([start().then(() => 'ok', e => 'threw ' + String(e).slice(0, 120)), new Promise(r => setTimeout(() => r('start() still running after 120 s'), 120000))]);
  const t0 = performance.now();
  while (performance.now() - t0 < 60000) { if (UI.board && document.getElementById('load').style.display === 'none') break; await new Promise(r => setTimeout(r, 200)); }
  if (!UI.auto) { const b = document.getElementById('bauto'); if (b) b.click(); }
  return { mine: FIGHT.S.units.filter(u => u.side !== 'them' && FIGHT.onField(u)).length, theirs: FIGHT.S.units.filter(u => u.side === 'them' && FIGHT.onField(u)).length,
    board: [FIGHT.S.w, FIGHT.S.h], canvas: [cv.width, cv.height], dpr: DPR, start: st };
};

const MEMREAD = () => {
  const M = window.__FE_MEM; const out = { canvases: 0, canvasMB: 0, images: 0, imageMB: 0, bitmaps: 0, bitmapMB: 0, biggest: [] };
  if (!M) return out;
  const live = (L) => L.map(r => r.deref()).filter(Boolean);
  live(M.c).forEach(c => { const b = (c.width | 0) * (c.height | 0) * 4; if (b > 0) { out.canvases++; out.canvasMB += b; out.biggest.push([c.width, c.height]); } });
  live(M.i).forEach(i => { if (i.complete && i.naturalWidth) { out.images++; out.imageMB += i.naturalWidth * i.naturalHeight * 4; } });
  live(M.b).forEach(b => { if (b.width) { out.bitmaps++; out.bitmapMB += b.width * b.height * 4; } });
  out.biggest = out.biggest.sort((a, b) => b[0] * b[1] - a[0] * a[1]).slice(0, 4);
  ['canvasMB', 'imageMB', 'bitmapMB'].forEach(k => { out[k] = Math.round(out[k] / 1048576); });
  return out;
};

async function traceGC(cdp, on) {
  if (on) { await cdp.send('Tracing.start', { transferMode: 'ReturnAsStream', traceConfig: { recordMode: 'recordAsMuchAsPossible', includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'v8'] } }); return null; }
  const done = new Promise(res => cdp.once('Tracing.tracingComplete', res));
  await cdp.send('Tracing.end'); const ev = await done; let s = '';
  for (;;) { const r = await cdp.send('IO.read', { handle: ev.stream, size: 1 << 22 }); s += r.base64Encoded ? Buffer.from(r.data, 'base64').toString('utf8') : r.data; if (r.eof) break; }
  await cdp.send('IO.close', { handle: ev.stream });
  const j = JSON.parse(s), E = Array.isArray(j) ? j : (j.traceEvents || []);
  const names = {}; E.forEach(e => { if (e.ph === 'M' && e.name === 'thread_name') names[e.pid + ':' + e.tid] = e.args && e.args.name; });
  const cnt = {}; E.forEach(e => { const k = e.pid + ':' + e.tid; if (names[k] === 'CrRendererMain') cnt[k] = (cnt[k] || 0) + 1; });
  const main = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
  const out = { minorMs: 0, minorN: 0, majorMs: 0, majorN: 0, worstGc: 0, paintMs: 0, paintN: 0, compositeMs: 0, layerMs: 0 };
  E.forEach(e => { if (e.pid + ':' + e.tid !== main || e.ph !== 'X' || e.dur == null) return; const ms = e.dur / 1000;
    if (e.name === 'MinorGC') { out.minorMs += ms; out.minorN++; out.worstGc = Math.max(out.worstGc, ms); }
    else if (e.name === 'MajorGC') { out.majorMs += ms; out.majorN++; out.worstGc = Math.max(out.worstGc, ms); }
    else if (e.name === 'Paint') { out.paintMs += ms; out.paintN++; }
    else if (e.name === 'CompositeLayers' || e.name === 'Commit') out.compositeMs += ms;
    else if (e.name === 'UpdateLayerTree' || e.name === 'Layerize' || e.name === 'PrePaint') out.layerMs += ms; });
  Object.keys(out).forEach(k => { out[k] = +out[k].toFixed(1); });
  return out;
}

/* the sampling profiler's self time by function and file, over a stretch: what the timers above do not cover (the shell's own frames,
   the browser's work the page waits on) */
async function profStart(cdp) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start'); }
async function profStop(cdp, frames) {
  const { profile: P } = await cdp.send('Profiler.stop'); const byId = {}, par = {}; P.nodes.forEach(n => { byId[n.id] = n; (n.children || []).forEach(c => { par[c] = n.id; }); });
  const self = {}, file = {}, incl = {}; const dt = P.timeDeltas || []; let tot = 0;
  const nm = (n) => { const cf = n.callFrame || {}; const fl = String(cf.url || '').split('/').pop().slice(0, 40) || '(' + (cf.functionName || 'native') + ')'; return [(cf.functionName || '(anon)') + ' ' + fl + (cf.url ? ':' + cf.lineNumber : ''), fl]; };
  (P.samples || []).forEach((id, i) => { const w = (dt[i + 1] || 0) / 1000; tot += w; const n = byId[id]; if (!n) return;
    const [k, fl] = nm(n); self[k] = (self[k] || 0) + w; file[fl] = (file[fl] || 0) + w;
    const seen = {}; let q = n; while (q) { const kk = nm(q)[0]; if (!seen[kk]) { seen[kk] = 1; incl[kk] = (incl[kk] || 0) + w; } q = par[q.id] != null ? byId[par[q.id]] : null; } });
  const top = (o, k) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k).map(([n, v]) => [n, +(v / Math.max(1, frames)).toFixed(2)]);
  return { totalMs: Math.round(tot), selfPerFrame: top(self, 40), filePerFrame: top(file, 12), inclPerFrame: top(incl, 80) };
}

async function stretch(f, cdp, cpu, secs, trace, prof) {
  await f.evaluate(() => { const FE = window.__FE; FE.frames = []; FE.flash = { up: 0, peak: 0 }; Object.values(FE.fn).forEach(r => { r.self = r.incl = r.calls = 0; }); FE.stack = []; FE.on = true; });
  if (trace) await traceGC(cdp, true);
  if (prof) await profStart(cdp);
  if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  const m = async () => { const x = (await cdp.send('Performance.getMetrics')).metrics, o = {}; x.forEach(q => { o[q.name] = q.value; }); return o; };
  const m0 = await m(); const w0 = Date.now();
  await sleep(secs * 1000);
  const wall = Date.now() - w0; const m1 = await m();
  if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const got = await f.evaluate(() => { const FE = window.__FE; FE.on = false; const t = FE.frames, iv = []; for (let i = 1; i < t.length; i++) iv.push(t[i] - t[i - 1]);
    const fn = {}; Object.keys(FE.fn).forEach(k => { const r = FE.fn[k]; if (r.calls) fn[k] = { self: r.self, incl: r.incl, calls: r.calls }; });
    return { iv, fn, flash: FE.flash, heap: performance.memory ? performance.memory.usedJSHeapSize : 0, heapTotal: performance.memory ? performance.memory.totalJSHeapSize : 0,
      units: FIGHT.S.units.filter(u => FIGHT.onField(u)).length, round: FIGHT.S.round, over: !!FIGHT.S.over, zoom: UI.zoom, ground: UI.groundMode, manc: MANC && MANC.mode,
      kept: window.__MAN_KEPT ? { made: window.__MAN_KEPT.made, kept: window.__MAN_KEPT.kept, straight: window.__MAN_KEPT.straight, plain: window.__MAN_KEPT.plain, miss: Object.assign({}, window.__MAN_KEPT.miss || {}) } : null,
      faces: window.__FACE_KEPT ? { made: window.__FACE_KEPT.made, kept: window.__FACE_KEPT.kept, straight: window.__FACE_KEPT.straight } : null }; });
  const gc = trace ? await traceGC(cdp, false) : null;
  const pr = prof ? await profStop(cdp, got.iv.length) : null;
  const mem = await f.evaluate(MEMREAD).catch(() => null);
  const so = got.iv.slice().sort((a, b) => a - b), q = (k) => +(so[Math.min(so.length - 1, Math.floor(so.length * k))] || 0).toFixed(1);
  const sum = got.iv.reduce((a, b) => a + b, 0), frames = got.iv.length;
  const where = {}; Object.keys(got.fn).forEach(k => { const b = BUCKET[k] || k; where[b] = (where[b] || 0) + got.fn[k].self; });
  Object.keys(where).forEach(k => { where[k] = frames ? +(where[k] / frames).toFixed(2) : 0; });
  const per = {}; Object.keys(got.fn).forEach(k => { per[k] = { selfMs: frames ? +(got.fn[k].self / frames).toFixed(2) : 0, calls: frames ? +(got.fn[k].calls / frames).toFixed(1) : 0 }; });
  return { cpu, secs, wallMs: wall, frames, fps: sum ? +(frames / (sum / 1000)).toFixed(1) : 0, median: q(0.5), p95: q(0.95), worst: +(so[so.length - 1] || 0).toFixed(1),
    over16: so.filter(x => x > 17.5).length, over33: so.filter(x => x > 34).length, over50: so.filter(x => x > 50).length, freezes: so.filter(x => x > 200).length,
    busy: +(((m1.TaskDuration - m0.TaskDuration) * 1000) / wall).toFixed(2), pageMs: frames ? +(((m1.TaskDuration - m0.TaskDuration) * 1000) / frames).toFixed(1) : null,
    timedMs: frames ? +(Object.values(got.fn).reduce((a, r) => a + r.self, 0) / frames).toFixed(1) : null,
    heapMB: Math.round(got.heap / 1048576), heapTotalMB: Math.round(got.heapTotal / 1048576), units: got.units, round: got.round, over: got.over, zoom: +(got.zoom || 0).toFixed(3), groundMode: got.ground, manc: got.manc,
    flash: got.flash, where, per, gc, mem, prof: pr, kept: got.kept, faces: got.faces };
}

async function measure(opts) {
  const ns = opts.n || [0, 40, 60, 80], cpus = opts.cpu || [4], secs = opts.secs || 8, seed = opts.seed || 1666;
  const lateArm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const world = "try { if (!sessionStorage.getItem('fe.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(opts.world || 'K7QM9X') + "); sessionStorage.setItem('fe.seeded', '1'); } } catch (e) {}";
  const out = { profile: opts.profile, gpu: opts.gpu, seed, rows: [], errs: [] };
  const d = await D.open({ profile: opts.profile, gpu: opts.gpu === 'none' ? undefined : (opts.gpu || 'vk'), fog: false, engage: true, door: 300000, arm: world + lateArm + ARM_MEM + (opts.arm || '') });
  const p = d.page, fr = d.fr;
  p.on('pageerror', e => out.errs.push(String(e && e.message || e).slice(0, 160)));
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable');
  try {
    try { const b = await p.context().browser().newBrowserCDPSession(); const si = await b.send('SystemInfo.getInfo'); const g = si.gpu && si.gpu.featureStatus || {}; out.gpuStatus = { '2d_canvas': g['2d_canvas'], rasterization: g.rasterization, gpu_compositing: g.gpu_compositing }; } catch (e) { out.gpuStatus = 'unread'; }
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
    if (await townOpen()) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(3000); }
    await sleep(3000);
    const f = await D.roadFightOffTheTown(d, null, 180000).catch(() => null);
    if (!f) { out.errs.push('TOOL no road fight'); return out; }
    for (let i = 0; i < 300; i++) { const off = await p.evaluate(() => { const B = window.BohemiaMotion; return !(B && B.dive && B.dive.state && B.dive.state() !== 'off'); }).catch(() => true); if (off) break; await sleep(300); }
    await sleep(2500);
    out.probes = await f.evaluate(PROBE, TIMED);
    for (const n of ns) {
      let dealt = null;
      try { dealt = await f.evaluate(DEAL, [n, seed]); } catch (e) { out.errs.push('DEAL ' + n + ' ' + String(e).slice(0, 200)); continue; }
      await sleep(opts.settle || 4000);
      /* A STILL FIGHT (--still 1): no man of either side acts again (the AI's next turn never comes), every man still idles, breathes and
         turns his head on his own clocks: the drawing measured with nothing else changing, so two ways of drawing can be told apart */
      if (opts.still) await f.evaluate(() => { UI.nextAI = 1e15; window.__FE_STILL = true; });
      for (const cpu of cpus) {
        /* A AGAINST B IN ONE FIGHT (--ab '<js that turns the old way on>'): the new way and the old way take turns on the same board, new,
           old, new, old, each stretch secs long, so the fight's drift (men falling, the AI's turns) lands on both alike */
        if (opts.ab) {
          for (let r = 0; r < (opts.abRounds || 2); r++) for (const old of [false, true]) {
            await f.evaluate(([js, on]) => { (new Function('on', js))(on); }, [opts.ab, old]); await sleep(1500);
            const x = await stretch(f, cdp, cpu, secs, opts.trace, opts.prof); x.n = n; x.dealt = dealt; x.ab = old ? 'OLD' : 'NEW'; x.abRound = r;
            out.rows.push(x); if (opts.live) console.log(line(x, out.profile + ' ' + x.ab));
          }
          await f.evaluate(([js]) => { (new Function('on', js))(false); }, [opts.ab]);
          continue;
        }
        const s = await stretch(f, cdp, cpu, secs, opts.trace, opts.prof);
        s.n = n; s.dealt = dealt; out.rows.push(s); if (opts.live) console.log(line(s, out.profile));
        /* THE FLOOR: the same fight, the board's ground drawn and nothing over it (UI.groundOnly): what the page, the shell and the
           browser cost a frame with no man, no face and no mark; the engine can never be faster than this on this glass */
        if (opts.floor) { await f.evaluate(() => { UI.groundOnly = true; }); await sleep(1500);
          const fl = await stretch(f, cdp, cpu, secs, opts.trace, opts.prof); fl.n = n; fl.dealt = Object.assign({}, dealt, { floor: true }); fl.floor = true;
          await f.evaluate(() => { UI.groundOnly = false; }); out.rows.push(fl); if (opts.live) console.log(line(fl, out.profile + ' FLOOR')); }
      }
      if (opts.shots) { fs.mkdirSync(opts.shots, { recursive: true }); await d.page.screenshot({ path: path.join(opts.shots, out.profile + '_n' + (n || 'road') + '.png') }).catch(() => {}); }
    }
  } catch (e) { out.errs.push('TOOL ' + String(e).slice(0, 300)); }
  finally { try { await d.close(); } catch (e) {} }
  return out;
}

function line(s, prof) {
  const w = Object.entries(s.where).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([k, v]) => k + ' ' + v).join(', ');
  return '  ' + (prof || '').padEnd(16) + ('n=' + (s.n || 'road') + ' (' + (s.dealt ? s.dealt.mine + '+' + s.dealt.theirs : '?') + ')').padEnd(16) + (s.cpu + 'x').padStart(4)
    + String(s.fps).padStart(7) + String(s.median).padStart(8) + String(s.p95).padStart(8) + String(s.worst).padStart(8) + String(s.over50).padStart(5) + String(s.freezes).padStart(4)
    + String(s.pageMs).padStart(8) + String(s.timedMs).padStart(8) + String(s.heapMB).padStart(6) + (s.mem ? String(s.mem.canvasMB + '/' + s.mem.imageMB + '/' + s.mem.bitmapMB).padStart(14) : '')
    + (s.gc ? String(s.gc.minorMs + s.gc.majorMs).padStart(8) + String(s.gc.worstGc).padStart(7) : '') + '  flash ' + s.flash.up + '@' + s.flash.peak + '  z' + s.zoom + ' ' + s.groundMode + ' ' + s.manc + '\n      ms/frame: ' + w
    + (s.prof ? '\n      sampled files ms/frame: ' + s.prof.filePerFrame.map(x => x[0] + ' ' + x[1]).join(', ') + '\n      sampled self ms/frame: ' + s.prof.selfPerFrame.slice(0, 16).map(x => x[0] + ' ' + x[1]).join(' | ') : '')
    + (s.gc ? '\n      trace: ' + JSON.stringify(s.gc) : '');
}
function abSum(o) {
  const g = {}; o.rows.filter(s => s.ab).forEach(s => { const k = s.n + '|' + s.cpu + '|' + s.ab; (g[k] = g[k] || []).push(s); });
  const avg = (L, f) => +(L.reduce((a, s) => a + f(s), 0) / L.length).toFixed(1);
  return Object.keys(g).map(k => { const L = g[k]; return '  A/B ' + k + ': fps ' + avg(L, s => s.fps) + ', page ms ' + avg(L, s => s.pageMs) + ', men ' + avg(L, s => s.where.men || 0) + ', faces ' + avg(L, s => s.where['faces + bars'] || 0)
    + ', sim+AI ' + avg(L, s => s.where['sim + AI (tick)'] || 0) + ', over 50 ms ' + avg(L, s => s.over50) + ', freezes ' + avg(L, s => s.freezes) + ', worst ' + avg(L, s => s.worst); });
}
function report(o) {
  return [...abSum(o), 'FIGHT ENGINE ONE: ' + o.profile + ', gpu ' + o.gpu + ' ' + JSON.stringify(o.gpuStatus) + ', seed ' + o.seed,
    '  profile         fighters        cpu    fps  median     p95   worst  >50 frz  pageMs timedMs heapMB  canvas/img/bmp MB  gcMs  worstGc',
    ...o.rows.map(s => line(s, o.profile)), o.errs.length ? '  errors: ' + o.errs.slice(0, 5).join(' | ') : ''].join('\n');
}
module.exports = { measure, report, stretch, TIMED, BUCKET, PROBE, DEAL, ARM_MEM, MEMREAD };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  measure({ profile: arg('--profile') || 'phone_portrait', n: arg('--n') ? arg('--n').split(',').map(Number) : null, cpu: arg('--cpu') ? arg('--cpu').split(',').map(Number) : null,
    secs: +(arg('--secs') || 8), gpu: arg('--gpu') || 'vk', arm: arg('--arm') || '', trace: arg('--trace') === '1', prof: arg('--prof') === '1', floor: arg('--floor') === '1', still: arg('--still') === '1', ab: arg('--ab'), abRounds: arg('--ab-rounds') ? +arg('--ab-rounds') : null, shots: arg('--shots'), live: true, settle: arg('--settle') ? +arg('--settle') : null }).then(o => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1)); console.log(report(o)); process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
