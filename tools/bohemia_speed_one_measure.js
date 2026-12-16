#!/usr/bin/env node
/* ============================================================================
   SPEED ONE (12/15/26; ask rows 1221, 1222, 1227; VAMILY rules 400, 529, 662): WHERE THE FREEZES COME FROM.
   Paolo 12/15: 'i want this shit to feel like 60 fps this shit is wayy to choppy man!!!'.
   His late save (the coordinator's: day 52, 44,000 batteries, nine hires at level 7 to 9), the valley pinned, on
     phone   his phone held upright (390 x 844 at 3x, touch), the page's thread slowed 4x (a phone's core against this server's)
     laptop  his widescreen laptop (1920 x 1080 at 1x, a mouse), the page's thread at this box's speed
   with the canvas on a GPU process when this browser gives one (gpu 'vk': SwiftShader as a Vulkan GPU, PLUMBER 16: the page's thread
   records the drawing, the GPU process paints it on its own cores, as a phone and a laptop do; the browser's own feature list is printed
   so a run says which path it got). Every stretch:
     FRAMES   every frame the top page got (requestAnimationFrame), the gap between two: median, p95, worst, how many over 16.7 / 33 ms
     LONG     every task of the page's thread over 50 ms (the page's own observer, every frame of the game armed before its code)
     WHAT     (--trace) a trace of the stretch: every task over 50 ms on the page's thread taken apart into what ran inside it (picture
              decode, canvas draws, layout, style, garbage collection, a read-back from the GPU, the game's own functions by name from
              the trace's own sampling profiler), summed over the stretch
   Stretches: idle (the map standing), pan (a finger or the mouse dragging the map), pinch (two fingers, or the wheel, out and in),
   travel (a long walk by the map's own travelTo), town (the nearest town open, standing), fight (a road fight off the town on AUTO).
   USE: node tools/bohemia_speed_one_measure.js --profile phone|laptop [--only idle,pan,pinch,travel,town,fight] [--secs 8]
        [--trace 1] [--json out.json] [--gpu vk|none] [--arm '<js run in every page first>']
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const PROFILES = { phone: { profile: 'phone_portrait', throttle: 4 }, laptop: { profile: 'widescreen', throttle: 1 } };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* the frame counter in the top page: the time of every frame it gets (one thread for the page and its frames) */
const COUNTER = () => { if (window.__S1) return; window.__S1 = { t: [], on: false };
  const tick = (t) => { if (window.__S1.on) window.__S1.t.push(t); requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
/* every page's long tasks into the top's list, armed in every page before its own code */
/* a long task is told to EVERY frame on the thread (measured: 384 entries and 40 s of 'long tasks' in 10 s with the game's frames all
   listening): each is kept once, by its start on the top's clock and its length */
const ARM_LT = "(function(){ try { var T = window.top; if (!T.__S1LT) T.__S1LT = []; if (!T.__S1LK) T.__S1LK = {}; new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { try { var W = window.top, L = W.__S1LT; if (!L || !W.__S1 || !W.__S1.on) return; var s = Math.round(e.startTime + performance.timeOrigin - W.performance.timeOrigin), k = Math.round(s / 4) + ':' + Math.round(e.duration / 4); if (W.__S1LK[k]) return; W.__S1LK[k] = 1; L.push([s, Math.round(e.duration)]); } catch (x) {} }); }).observe({ entryTypes: ['longtask'] }); } catch (x) {} })();";

/* every read of pixels off a picture (getImageData), timed, by what asked for it: the read of a picture the GPU holds makes the page wait
   for the whole GPU queue (the fight's 8.6 s of every 10, BUILD 12/15 SPEED ONE), so the waits are counted where they happen */
const ARM_GID = "(function(){ try { var P = CanvasRenderingContext2D.prototype, o = P.getImageData; if (o.__s1) return; var w = function(){ var W = window.top, t0 = performance.now(), r = o.apply(this, arguments), dt = performance.now() - t0; try { if (W.__S1 && W.__S1.on) { var G = W.__S1G || (W.__S1G = { n: 0, ms: 0, max: 0, by: {} }); G.n++; G.ms += dt; if (dt > G.max) G.max = dt; if (dt > 4) { var st = (new Error().stack || '').split('\\n')[2] || '?'; st = st.trim().replace(/^at /, '').replace(/\\(?https?:[^)]*\\/([^/)]+)\\)?/, '$1').slice(0, 90); var b = G.by[st] || (G.by[st] = [0, 0]); b[0]++; b[1] += dt; } } } catch (e) {} return r; }; w.__s1 = true; P.getImageData = w; } catch (e) {} })();";
const TRACE_CATS = ['toplevel', 'devtools.timeline', 'disabled-by-default-devtools.timeline', 'v8', 'v8.execute', 'blink', 'cc', 'gpu',
  'disabled-by-default-v8.gc', 'disabled-by-default-v8.cpu_profiler', 'blink.image_decode', 'disabled-by-default-devtools.timeline.frame', 'renderer.scheduler', 'blink.console'];

async function traceStart(cdp) {
  await cdp.send('Tracing.start', { transferMode: 'ReturnAsStream', traceConfig: { recordMode: 'recordAsMuchAsPossible', includedCategories: TRACE_CATS } });
}
async function traceStop(cdp) {
  const done = new Promise(res => cdp.once('Tracing.tracingComplete', res));
  await cdp.send('Tracing.end');
  const ev = await done;
  let s = '';
  for (;;) { const r = await cdp.send('IO.read', { handle: ev.stream, size: 1 << 22 }); s += r.base64Encoded ? Buffer.from(r.data, 'base64').toString('utf8') : r.data; if (r.eof) break; }
  await cdp.send('IO.close', { handle: ev.stream });
  const j = JSON.parse(s); return Array.isArray(j) ? j : (j.traceEvents || []);
}

/* the trace taken apart: every task over 50 ms on the page's thread, what ran inside it by self time */
function parseTrace(events) {
  const names = {}; events.forEach(e => { if (e.ph === 'M' && e.name === 'thread_name') names[e.pid + ':' + e.tid] = e.args && e.args.name; });
  const count = {}; events.forEach(e => { const k = e.pid + ':' + e.tid; if (names[k] === 'CrRendererMain') count[k] = (count[k] || 0) + 1; });
  const main = Object.keys(count).sort((a, b) => count[b] - count[a])[0];
  if (!main) return { error: 'no CrRendererMain' };
  /* complete events on the main thread, B/E paired */
  const xs = []; const open = [];
  events.forEach(e => { if (e.pid + ':' + e.tid !== main) return;
    if (e.ph === 'X' && e.dur != null) xs.push({ n: e.name, ts: e.ts, dur: e.dur, a: e.args });
    else if (e.ph === 'B') open.push(e);
    else if (e.ph === 'E') { for (let i = open.length - 1; i >= 0; i--) if (open[i].name === e.name || !e.name) { const b = open.splice(i, 1)[0]; xs.push({ n: b.name, ts: b.ts, dur: e.ts - b.ts, a: b.args }); break; } } });
  xs.sort((a, b) => a.ts - b.ts || b.dur - a.dur);
  const stack = []; const tops = [];
  for (const x of xs) {
    while (stack.length && stack[stack.length - 1].ts + stack[stack.length - 1].dur <= x.ts) stack.pop();
    const par = stack[stack.length - 1];
    x.self = x.dur; x.top = par ? par.top : x; if (par) par.self -= Math.min(x.dur, par.self);
    if (!par) tops.push(x);
    stack.push(x);
  }
  xs.forEach(x => { if (x.n === 'CpuProfiler::StartProfiling' && x.dur > 0.5 * x.top.dur) x.top.profStart = true; });
  const longTops = tops.filter(t => t.dur >= 50000 && !t.profStart);
  const byName = {}, perTask = [];
  const label = (x) => {
    if (x.n === 'FunctionCall' && x.a && x.a.data) return 'JS ' + (x.a.data.functionName || '(anon)') + ' ' + String(x.a.data.url || '').split('/').pop().slice(0, 40) + ':' + x.a.data.lineNumber;
    if ((x.n === 'TimerFire' || x.n === 'FireAnimationFrame' || x.n === 'EventDispatch') && x.a && x.a.data) return x.n + (x.a.data.type ? ' ' + x.a.data.type : '');
    return x.n;
  };
  const longSet = new Set(longTops);
  for (const x of xs) { if (!longSet.has(x.top)) continue; const l = label(x); byName[l] = (byName[l] || 0) + x.self / 1000; }
  /* the sampling profiler: samples inside the long tasks, by leaf function and by every game function on the stack */
  const prof = {}; let mainTid = +main.split(':')[1], mainPid = +main.split(':')[0];
  events.forEach(e => { if (e.name === 'Profile' && e.pid === mainPid) { prof[e.id] = { tid: e.tid, t: e.args.data.startTime, nodes: {}, samples: [] }; } });
  events.filter(e => e.name === 'ProfileChunk' && prof[e.id]).sort((a, b) => a.ts - b.ts).forEach(e => { const P = prof[e.id], c = e.args.data.cpuProfile || {};
    (c.nodes || []).forEach(n => { P.nodes[n.id] = n; });
    const dt = e.args.data.timeDeltas || []; (c.samples || []).forEach((s, i) => { P.t += dt[i] || 0; P.samples.push([P.t, s]); }); });
  const leaf = {}, incl = {}; let sampled = 0;
  const wins = longTops.map(t => [t.ts, t.ts + t.dur]);
  const inLong = (t) => { for (const w of wins) if (t >= w[0] && t <= w[1]) return true; return false; };
  Object.values(prof).filter(P => P.tid === mainTid).forEach(P => {
    const fn = (n) => { const cf = n.callFrame || {}; return (cf.functionName || '(anon)') + ' ' + String(cf.url || '').split('/').pop().slice(0, 40) + (cf.url ? ':' + cf.lineNumber : ''); };
    for (let i = 0; i < P.samples.length; i++) { const [t, id] = P.samples[i]; if (!inLong(t)) continue; const nx = P.samples[i + 1]; const w = nx ? Math.min(nx[0] - t, 5000) / 1000 : 0.1; sampled += w;
      let n = P.nodes[id]; if (!n) continue; const l = fn(n); leaf[l] = (leaf[l] || 0) + w; const seen = {};
      while (n) { const f = fn(n); if (!seen[f]) { seen[f] = 1; incl[f] = (incl[f] || 0) + w; } n = n.parent != null ? P.nodes[n.parent] : null; } }
  });
  /* parents: nodes give children, not parent; fill parent */
  const top = (o, k) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k).map(([n, v]) => [n, Math.round(v)]);
  longTops.forEach(t => { const kids = {}; xs.filter(x => x.top === t).forEach(x => { const l = label(x); kids[l] = (kids[l] || 0) + x.self / 1000; });
    perTask.push({ ms: Math.round(t.dur / 1000), top: top(kids, 4) }); });
  return { mainThread: main, tasks: tops.length, long: longTops.length, longMs: Math.round(longTops.reduce((a, t) => a + t.dur, 0) / 1000),
    byName: top(byName, 18), leaf: top(leaf, 14), incl: top(incl, 24), sampledMs: Math.round(sampled), perTask: perTask.slice(0, 12) };
}
/* the profiler's nodes carry children; give each its parent once (a chunk lists new nodes with parent ids already in recent Chromes) */
function fixParents(events) {
  events.forEach(e => { if (e.name !== 'ProfileChunk') return; const c = e.args && e.args.data && e.args.data.cpuProfile; if (!c || !c.nodes) return;
    c.nodes.forEach(n => { if (n.children) n.children.forEach(ch => { const k = c.nodes.find(m => m.id === ch); if (k && k.parent == null) k.parent = n.id; }); }); });
}

async function stretch(d, cdp, prof, name, secs, action, opts) {
  const p = d.page;
  /* a caller's own look at the game around a stretch (a gate's: the planner's counts, a forced board paint), before and after */
  const before = opts.probe ? await opts.probe(name, d, 'before').catch(e => ({ err: String(e).slice(0, 120) })) : null;
  await p.evaluate(() => { window.__S1.t = []; window.__S1LT = []; window.__S1LK = {}; window.__S1G = { n: 0, ms: 0, max: 0, by: {} }; window.__S1.on = true; });
  if (opts.trace) await traceStart(cdp);
  if (prof.throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: prof.throttle });
  const metric = async () => { const m = (await cdp.send('Performance.getMetrics')).metrics, o = {}; m.forEach(x => { o[x.name] = x.value; }); return o; };
  const m0 = await metric();
  const w0 = Date.now();
  if (action) await action(secs); else await sleep(secs * 1000);
  const wall = Date.now() - w0;
  const m1 = await metric();
  if (prof.throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const got = await p.evaluate(() => { window.__S1.on = false; const t = window.__S1.t, iv = []; for (let i = 1; i < t.length; i++) iv.push(t[i] - t[i - 1]);
    const G = window.__S1G || { n: 0, ms: 0, max: 0, by: {} }; return { iv, lt: (window.__S1LT || []).slice(), heap: performance.memory ? performance.memory.usedJSHeapSize : 0, gid: { n: G.n, ms: Math.round(G.ms), max: Math.round(G.max), by: Object.entries(G.by).sort((a, b) => b[1][1] - a[1][1]).slice(0, 5).map(e => [e[0], e[1][0], Math.round(e[1][1])]) } }; });
  let tr = null;
  if (opts.trace) { const ev = await traceStop(cdp); fixParents(ev); tr = parseTrace(ev); }
  const after = opts.probe ? await opts.probe(name, d, 'after').catch(e => ({ err: String(e).slice(0, 120) })) : null;
  const so = got.iv.slice().sort((a, b) => a - b), q = (f) => +(so[Math.min(so.length - 1, Math.floor(so.length * f))] || 0).toFixed(1);
  const sum = got.iv.reduce((a, b) => a + b, 0);
  return { name, secs, wallMs: wall, frames: got.iv.length, fps: sum ? +(got.iv.length / (sum / 1000)).toFixed(1) : 0, median: q(0.5), p95: q(0.95), p99: q(0.99),
    worst: +(so[so.length - 1] || 0).toFixed(1), over16: so.filter(x => x > 17.5).length, over33: so.filter(x => x > 34).length, over50: so.filter(x => x > 50).length,
    long: got.lt.length, longMs: got.lt.reduce((a, b) => a + b[1], 0), longest: got.lt.reduce((a, b) => Math.max(a, b[1]), 0), heapMB: Math.round(got.heap / 1048576), reads: got.gid,
    /* THE PAGE: the page's own thread (every task of the game's pages, the browser's count) a frame and its share of the wall: what a
       real phone's or laptop's GPU cannot take away (this box's SwiftShader paints far slower than either: the frames above are a floor) */
    probe: opts.probe ? { before, after } : undefined, busy: +(((m1.TaskDuration - m0.TaskDuration) * 1000) / wall).toFixed(2), pageMs: got.iv.length ? +(((m1.TaskDuration - m0.TaskDuration) * 1000) / got.iv.length).toFixed(1) : null, trace: tr };
}

async function measure(opts) {
  const prof = PROFILES[opts.profile || 'laptop']; const only = opts.only || ['idle', 'pan', 'pinch', 'travel', 'town', 'fight']; const secs = opts.secs || 8;
  const seed = "try { if (!sessionStorage.getItem('s1.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(opts.world || 'K7QM9X') + "); sessionStorage.setItem('s1.seeded', '1'); } } catch (e) {}";
  const lateArm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const out = { profile: opts.profile, viewport: prof.profile, throttle: prof.throttle, gpu: opts.gpu, world: opts.world || 'K7QM9X', stretches: [], errs: [] };
  const d = await D.open({ profile: prof.profile, gpu: opts.gpu === 'none' ? undefined : (opts.gpu || 'vk'), fog: false, engage: true, door: 300000, arm: seed + lateArm + ARM_LT + ARM_GID + (opts.arm || '') });
  const p = d.page, fr = d.fr;
  p.on('pageerror', e => out.errs.push(String(e && e.message || e).slice(0, 160)));
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable');
  try {
    try { const b = await p.context().browser().newBrowserCDPSession(); const si = await b.send('SystemInfo.getInfo'); const fs2 = si.gpu && si.gpu.featureStatus || {};
      out.gpuStatus = { '2d_canvas': fs2['2d_canvas'], rasterization: fs2.rasterization, gpu_compositing: fs2.gpu_compositing, webgl: fs2.webgl, device: ((si.gpu.devices || [])[0] || {}).deviceString }; } catch (e) { out.gpuStatus = 'unread: ' + String(e).slice(0, 80); }
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && typeof travelTo === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
    const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
    if (await townOpen()) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await waitFor(async () => !(await townOpen()), 15000); }
    await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} });
    await fr.evaluate(D.offTheTown).catch(() => null);
    await p.evaluate(COUNTER);
    await sleep(opts.settle || 6000);
    /* the map's glass, in page pixels */
    const glass = async () => { const h = await fr.frameElement(); const fb = await h.boundingBox(); const r = await fr.evaluate(() => { const c = document.getElementById('cv') || document.querySelector('canvas'); const b = c.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }); return { x: fb.x + r.x, y: fb.y + r.y, w: r.w, h: r.h }; };
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, i) => ({ x: q[0], y: q[1], id: i })) });
    const say = (s) => { out.stretches.push(s); if (opts.live) console.log(line(s)); };
    if (only.includes('idle')) say(await stretch(d, cdp, prof, 'the map, idle', secs, null, opts));
    if (only.includes('pan')) say(await stretch(d, cdp, prof, 'the map, panning', secs, async (s) => {
      const g = await glass(); const cx = g.x + g.w / 2, cy = g.y + g.h / 2, A = Math.min(g.w, g.h) * 0.3; const t0 = Date.now(); let k = 0;
      const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
      while (Date.now() - t0 < s * 1000) { const [dx, dy] = dirs[k++ % 4]; const steps = 30;
        if (prof.profile === 'widescreen') { await p.mouse.move(cx, cy); await p.mouse.down(); for (let i = 1; i <= steps; i++) { await p.mouse.move(cx + dx * A * i / steps, cy + dy * A * i / steps); await sleep(16); } await p.mouse.up(); }
        else { await touch('touchStart', [[cx, cy]]); for (let i = 1; i <= steps; i++) { await touch('touchMove', [[cx + dx * A * i / steps, cy + dy * A * i / steps]]); await sleep(16); } await touch('touchEnd', []); }
        await sleep(120); }
    }, opts));
    if (only.includes('pinch')) say(await stretch(d, cdp, prof, 'the map, pinching out and in', secs, async (s) => {
      const g = await glass(); const cx = g.x + g.w / 2, cy = g.y + g.h / 2; const t0 = Date.now(); let out2 = true;
      while (Date.now() - t0 < s * 1000) {
        if (prof.profile === 'widescreen') { await p.mouse.move(cx, cy); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, out2 ? 120 : -120); await sleep(220); } }
        else { const a0 = out2 ? 140 : 40, a1 = out2 ? 40 : 140, steps = 24; await touch('touchStart', [[cx - a0, cy], [cx + a0, cy]]);
          for (let i = 1; i <= steps; i++) { const a = a0 + (a1 - a0) * i / steps; await touch('touchMove', [[cx - a, cy], [cx + a, cy]]); await sleep(18); } await touch('touchEnd', []); }
        out2 = !out2; await sleep(400); }
    }, opts));
    if (only.includes('travel')) {
      say(await stretch(d, cdp, prof, 'the map, travelling', secs, async (s) => {
        await fr.evaluate(() => { HUNT = null; try { contactClear(); } catch (_e) {}
          let best = null, bd = 0; for (let dy = -24; dy <= 24; dy += 3) for (let dx = -24; dx <= 24; dx += 3) { const x = city.x + dx, y = city.y + dy;
            if (x < 1 || y < 1 || x >= om.n - 1 || y >= om.n - 1 || !cityWalkable(x, y)) continue; const dd = Math.abs(dx) + Math.abs(dy); if (dd > bd) { bd = dd; best = [x, y]; } }
          if (best) travelTo(0, 0, best); });
        await sleep(s * 1000); }, opts));
      await fr.evaluate(() => { try { if (typeof travelStop === 'function') travelStop(); } catch (e) {} }).catch(() => {}); await sleep(1500);
    }
    if (only.includes('town')) {
      const t = await fr.evaluate(() => { const bs = ctBases(); const n = Object.keys(bs).map(k => ({ name: k, x: bs[k].x | 0, y: bs[k].y | 0, d: Math.abs((bs[k].x | 0) - city.x) + Math.abs((bs[k].y | 0) - city.y) })).sort((a, b) => a.d - b.d)[0]; return n || null; });
      if (t) {
        await fr.evaluate((t) => { try { loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: mapTierOf(t.name) }); } catch (e) {} }, t);
        const up = await waitFor(townOpen, 20000); await sleep(5000);
        if (up) say(await stretch(d, cdp, prof, 'a town, open (' + t.name + ')', secs, null, opts)); else say({ name: 'a town', missing: true });
        await fr.evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {}); await waitFor(async () => !(await townOpen()), 15000); await sleep(3000);
      }
    }
    if (only.includes('fight')) {
      const f = await D.roadFightOffTheTown(d, null, 120000).catch(() => null);
      if (!f) say({ name: 'a road fight', missing: true });
      else {
        await waitFor(() => p.evaluate(() => { const B = window.BohemiaMotion; return !(B && B.dive && B.dive.state && B.dive.state() !== 'off'); }), 90000);
        await sleep(3000);
        const men = await f.evaluate(() => ({ mine: FIGHT.S.units.filter(u => u.side !== 'them').length, theirs: FIGHT.S.units.filter(u => u.side === 'them').length })).catch(() => null);
        await f.evaluate(() => { const b = document.getElementById('bauto'); if (b && !/ON|STOP/i.test(b.textContent)) b.click(); }).catch(() => {});
        await sleep(2000);
        const s = await stretch(d, cdp, prof, 'a road fight on AUTO', secs, null, opts); s.men = men; say(s);
      }
    }
  } catch (e) { out.errs.push('TOOL ' + String(e).slice(0, 300)); }
  finally { try { await d.close(); } catch (e) {} }
  return out;
}

function line(s) {
  if (s.missing) return '  ' + s.name.padEnd(34) + ' NOT REACHED';
  return '  ' + s.name.padEnd(34) + String(s.fps).padStart(6) + String(s.median).padStart(8) + String(s.p95).padStart(8) + String(s.worst).padStart(8) + String(s.over16).padStart(6) + String(s.over33).padStart(6)
    + String(s.long).padStart(6) + String(s.longMs).padStart(8) + String(s.longest).padStart(8) + String(s.heapMB).padStart(6) + (s.reads ? String(s.reads.n + '/' + s.reads.ms + '/' + s.reads.max).padStart(16) : '') + String(s.busy).padStart(6) + String(s.pageMs).padStart(8) + (s.men ? '  ' + JSON.stringify(s.men) : '');
}
function report(o) {
  const L = ['SPEED ONE: ' + o.profile + ' (' + o.viewport + ', the page\'s thread ' + o.throttle + 'x, gpu ' + o.gpu + ') ' + JSON.stringify(o.gpuStatus),
    '  stretch                              fps  median     p95   worst  >16ms >33ms  long  longMs longest heapMB  reads n/ms/max  busy  pageMs'];
  o.stretches.forEach(s => L.push(line(s)));
  o.stretches.forEach(s => { if (!s.trace) return; const t = s.trace; L.push('\n  WHAT, ' + s.name + ': ' + t.long + ' tasks over 50 ms, ' + t.longMs + ' ms (profiler samples inside them ' + t.sampledMs + ' ms)');
    L.push('    by kind (self ms): ' + t.byName.map(x => x[0] + ' ' + x[1]).join(' | '));
    L.push('    JS leaf (ms): ' + t.leaf.map(x => x[0] + ' ' + x[1]).join(' | '));
    L.push('    JS inclusive (ms): ' + t.incl.map(x => x[0] + ' ' + x[1]).join(' | '));
    t.perTask.forEach(k => L.push('    task ' + k.ms + ' ms: ' + k.top.map(x => x[0] + ' ' + x[1]).join(' | '))); });
  if (o.errs.length) L.push('  errors: ' + o.errs.slice(0, 4).join(' | '));
  return L.join('\n');
}
module.exports = { measure, report, line, parseTrace, COUNTER, ARM_LT, ARM_GID, PROFILES };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  measure({ profile: arg('--profile') || 'laptop', only: arg('--only') ? arg('--only').split(',') : null, secs: +(arg('--secs') || 8), trace: arg('--trace') === '1',
    gpu: arg('--gpu') || 'vk', arm: arg('--arm') || '', live: true, world: arg('--world') || null }).then(o => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1)); console.log(report(o)); process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
