#!/usr/bin/env node
/* ============================================================================
   SPEED TWO (12/16/26; ask row 1283; VAMILY rules 662(f)(g)): THE FIGHT ON HIS PHONE.
   Paolo 12/16, on his phone after BUILD 12/15zy (SPEED ONE's fight fix, measured on the laptop) went live: 'anyway on my phone combat
   is like slow stuttering and choppy'. SPEED ONE measured the laptop; this measures A PHONE: his late save (day 52, a full company),
   a road fight off the town, on
     phone_portrait   390 x 844 at 3x (an iPhone draws at 3x: a canvas sized to the glass is nine times the css pixels), touch
     phone_landscape  844 x 390 at 3x, touch
     widescreen       1920 x 1080 at 1x, a mouse (the laptop, for the third glass)
   with the page's thread slowed by Emulation.setCPUThrottlingRate (--throttle 4 a mid phone, 6 an older one) and the canvas on a GPU
   process (gpu 'vk', PLUMBER 16 / SPEED ONE: the page's thread records, SwiftShader paints on other cores; its painting is far slower
   than a phone's GPU, so DELIVERED frames are a floor; the page's own thread is what travels to his phone as it is).
   Two stretches:
     AUTO    the fight on AUTO for --secs: every frame (median, p95, worst, the five worst), every long task, every garbage collection
             (a trace of the GC events only: count, total, the longest pause), the heap, what each act's thinking cost (UI.thinks),
             the page's own milliseconds a frame (the browser's TaskDuration)
     HAND    AUTO off, his own men by touch: --moves walks, each a real tap on a tile two or three away (the first tap shows the way,
             the second walks it): the tap to the next frame drawn (the answer), the second tap to the walk begun and to the walk
             done, against what the beat asks (the wait to its grid point and the steps' own durations); then END TURN and the time
             until his next man's turn is his again, against the motion their turns asked for (the 'slow': the waits between turns)
   USE: node tools/bohemia_speed_two_measure.js --profile phone_portrait|phone_landscape|widescreen [--throttle 4] [--secs 10]
        [--moves 3] [--only auto,hand] [--trace 1 (the profiler too)] [--json out.json] [--arm '<js in every page first>']
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const S1 = require(path.join(ROOT, 'tools/bohemia_speed_one_measure.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const GC_CATS = ['devtools.timeline', 'v8', 'disabled-by-default-v8.gc'];
const PROF_CATS = ['toplevel', 'devtools.timeline', 'disabled-by-default-devtools.timeline', 'v8', 'v8.execute', 'blink', 'cc', 'gpu',
  'disabled-by-default-v8.gc', 'blink.image_decode', 'renderer.scheduler'];
/* every task on the page's thread taken apart by self time, by the trace's own names (style, layout, paint, the canvas's flush, GC, the
   game's scripts by their caller), the whole stretch, not only the long tasks */
function kindsOf(events) {
  const names = {}; events.forEach(e => { if (e.ph === 'M' && e.name === 'thread_name') names[e.pid + ':' + e.tid] = e.args && e.args.name; });
  const count = {}; events.forEach(e => { const k = e.pid + ':' + e.tid; if (names[k] === 'CrRendererMain') count[k] = (count[k] || 0) + 1; });
  const main = Object.keys(count).sort((a, b) => count[b] - count[a])[0]; if (!main) return null;
  const xs = []; events.forEach(e => { if (e.pid + ':' + e.tid === main && e.ph === 'X' && e.dur != null) xs.push({ n: e.name, ts: e.ts, dur: e.dur, a: e.args }); });
  xs.sort((a, b) => a.ts - b.ts || b.dur - a.dur);
  const stack = [], self = {}; let tops = 0;
  const label = (x) => { if (x.n === 'FunctionCall' && x.a && x.a.data) return 'JS ' + (x.a.data.functionName || '(anon)') + ' ' + String(x.a.data.url || '').split('/').pop().slice(0, 30) + ':' + x.a.data.lineNumber; return x.n; };
  for (const x of xs) { while (stack.length && stack[stack.length - 1].ts + stack[stack.length - 1].dur <= x.ts) stack.pop(); const par = stack[stack.length - 1]; x.self = x.dur; if (par) par.self -= Math.min(x.dur, par.self); else tops += x.dur; stack.push(x); }
  xs.forEach(x => { const l = label(x); self[l] = (self[l] || 0) + x.self / 1000; });
  return { topMs: Math.round(tops / 1000), self: Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([n, v]) => [n, Math.round(v)]) };
}

async function traceStart(cdp, cats) { await cdp.send('Tracing.start', { transferMode: 'ReturnAsStream', traceConfig: { recordMode: 'recordAsMuchAsPossible', includedCategories: cats } }); }
async function traceStop(cdp) {
  const done = new Promise(res => cdp.once('Tracing.tracingComplete', res));
  await cdp.send('Tracing.end'); const ev = await done; let s = '';
  for (;;) { const r = await cdp.send('IO.read', { handle: ev.stream, size: 1 << 22 }); s += r.base64Encoded ? Buffer.from(r.data, 'base64').toString('utf8') : r.data; if (r.eof) break; }
  await cdp.send('IO.close', { handle: ev.stream }); const j = JSON.parse(s); return Array.isArray(j) ? j : (j.traceEvents || []);
}
/* a whole stretch's sampling profile (every frame, not only the long tasks): self and inclusive time by function, ms of the slowed thread */
function cpuOf(P) {
  const nodes = {}; P.nodes.forEach(n => { nodes[n.id] = n; }); P.nodes.forEach(n => (n.children || []).forEach(c => { if (nodes[c]) nodes[c].parent = n.id; }));
  const fn = (n) => { const cf = n.callFrame || {}; return (cf.functionName || '(anon)') + ' ' + String(cf.url || '').split('/').pop().slice(0, 32) + (cf.url ? ':' + (cf.lineNumber + 1) : ''); };
  const self = {}, incl = {}; let total = 0; const dts = P.timeDeltas || [];
  for (let i = 0; i < P.samples.length; i++) { const w = (dts[i + 1] !== undefined ? dts[i + 1] : 250) / 1000; let n = nodes[P.samples[i]]; if (!n) continue; total += w;
    const l = fn(n); self[l] = (self[l] || 0) + w; const seen = {}; while (n) { const f = fn(n); if (!seen[f]) { seen[f] = 1; incl[f] = (incl[f] || 0) + w; } n = n.parent != null ? nodes[n.parent] : null; } }
  const top = (o, k) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k).map(([n, v]) => [n, Math.round(v)]);
  return { totalMs: Math.round(total), self: top(self, 30), incl: top(incl, 60) };
}
/* the garbage collections on the page's thread: every GC event, the overlapping ones merged into pauses */
function gcOf(events) {
  const names = {}; events.forEach(e => { if (e.ph === 'M' && e.name === 'thread_name') names[e.pid + ':' + e.tid] = e.args && e.args.name; });
  const count = {}; events.forEach(e => { const k = e.pid + ':' + e.tid; if (names[k] === 'CrRendererMain') count[k] = (count[k] || 0) + 1; });
  const main = Object.keys(count).sort((a, b) => count[b] - count[a])[0]; if (!main) return null;
  const iv = [];
  events.forEach(e => { if (e.pid + ':' + e.tid !== main || e.ph !== 'X' || !(e.dur > 0)) return;
    if (/^(MinorGC|MajorGC|V8\.GC_|V8\.GCScavenger|V8\.GCFinalizeMC|V8\.GCIncrementalMarking|V8\.GCCompactor|BlinkGC\.)/.test(e.name)) iv.push([e.ts, e.ts + e.dur, e.name]); });
  iv.sort((a, b) => a[0] - b[0]); const m = [];
  iv.forEach(x => { const l = m[m.length - 1]; if (l && x[0] <= l[1]) { l[1] = Math.max(l[1], x[1]); l[2].add(x[2].split(/[._]/)[0] === 'V8' ? x[2].replace(/^V8\./, '').slice(0, 18) : x[2]); } else m.push([x[0], x[1], new Set([x[2]])]); });
  const ms = m.map(x => (x[1] - x[0]) / 1000);
  return { pauses: m.length, ms: Math.round(ms.reduce((a, b) => a + b, 0)), longest: +Math.max(0, ...ms).toFixed(1), over10: ms.filter(x => x > 10).length, over4: ms.filter(x => x > 4).length };
}

async function measure(opts) {
  const profile = opts.profile || 'phone_portrait', throttle = opts.throttle || 4, secs = opts.secs || 10, only = opts.only || ['auto', 'hand'];
  const seed = "try { if (!sessionStorage.getItem('s2.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(opts.world || 'K7QM9X') + "); sessionStorage.setItem('s2.seeded', '1'); } } catch (e) {}";
  const lateArm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const out = { profile, throttle, gpu: opts.gpu || 'vk', world: opts.world || 'K7QM9X', arm: opts.arm || '', auto: null, hand: null, errs: [] };
  const d = await D.open({ profile, gpu: opts.gpu === 'none' ? undefined : (opts.gpu || 'vk'), fog: false, engage: true, door: 300000, arm: seed + lateArm + S1.ARM_LT + S1.ARM_GID + (opts.arm || '') });
  const p = d.page, fr = d.fr;
  p.on('pageerror', e => out.errs.push(String(e && e.message || e).slice(0, 160)));
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable');
  const metric = async () => { const m = (await cdp.send('Performance.getMetrics')).metrics, o = {}; m.forEach(x => { o[x.name] = x.value; }); return o; };
  const slow = (r) => cdp.send('Emulation.setCPUThrottlingRate', { rate: r });
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && typeof travelTo === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
    const waitFor = async (fn, ms, step) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(step || 250); } return null; };
    if (await townOpen()) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await waitFor(async () => !(await townOpen()), 15000); }
    await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} });
    await p.evaluate(S1.COUNTER);
    await sleep(opts.settle || 5000);
    const f = await D.roadFightOffTheTown(d, null, 150000).catch(() => null);
    if (!f) { out.errs.push('NO FIGHT'); return out; }
    await waitFor(() => p.evaluate(() => { const B = window.BohemiaMotion; return !(B && B.dive && B.dive.state && B.dive.state() !== 'off'); }), 120000);
    await sleep(3000);
    if (opts.probe && opts.cpuOut) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 200 }); await cdp.send('Profiler.start'); }
    if (opts.probe) { for (const js of [].concat(opts.probe)) { try { out.probe = (out.probe || []).concat([await f.evaluate(js)]); } catch (e) { out.probe = (out.probe || []).concat(['ERR ' + String(e).slice(0, 200)]); } } }
    if (opts.probe && opts.cpuOut) { const r = await cdp.send('Profiler.stop'); fs.writeFileSync(opts.cpuOut + '.probe.cpuprofile', JSON.stringify(r.profile)); await cdp.send('Profiler.disable'); }
    out.men = await f.evaluate(() => ({ mine: FIGHT.S.units.filter(u => u.side !== 'them').length, theirs: FIGHT.S.units.filter(u => u.side === 'them').length, w: FIGHT.S.w, h: FIGHT.S.h, canvas: [cv.width, cv.height], dpr: DPR })).catch(() => null);
    /* the frame's own clock in the fight's page: every frame's start and the work it did, for the five worst */
    await f.evaluate(() => { if (window.__S2F) return; window.__S2F = { on: false, f: [] }; const tick = (t) => { if (window.__S2F.on) window.__S2F.f.push(t); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    const win = async (name, fn) => {   /* one stretch: frames, long tasks, GC, heap, the page's time */
      await p.evaluate(() => { window.__S1.t = []; window.__S1LT = []; window.__S1LK = {}; window.__S1G = { n: 0, ms: 0, max: 0, by: {} }; window.__S1.on = true; });
      const th0 = await f.evaluate(() => (UI.thinks || []).length + ':' + (UI.thinkN = UI.thinkN || 0)).catch(() => '0');
      await f.evaluate(() => { UI.__s2think = []; const T = UI.thinks || (UI.thinks = []); if (!T.__s2) { const push = T.push.bind(T); T.push = function (x) { (UI.__s2think || []).push(x); return push(x); }; T.__s2 = true; } }).catch(() => {});
      await traceStart(cdp, opts.inval ? GC_CATS.concat(['disabled-by-default-devtools.timeline.stack', 'disabled-by-default-devtools.timeline.invalidationTracking']) : opts.trace ? PROF_CATS : GC_CATS);
      if (opts.cpuprof) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 250 }); await cdp.send('Profiler.start'); }
      await slow(throttle);
      const m0 = await metric(), w0 = Date.now();
      const extra = await fn();
      const wall = Date.now() - w0, m1 = await metric();
      await slow(1);
      let cpu = null; if (opts.cpuprof) { const r = await cdp.send('Profiler.stop'); cpu = cpuOf(r.profile); if (opts.cpuOut) fs.writeFileSync(opts.cpuOut + '.' + name.replace(/\W+/g, '_') + '.cpuprofile', JSON.stringify(r.profile)); await cdp.send('Profiler.disable'); }
      const got = await p.evaluate(() => { window.__S1.on = false; const t = window.__S1.t, iv = []; for (let i = 1; i < t.length; i++) iv.push(t[i] - t[i - 1]);
        const G = window.__S1G || { n: 0, ms: 0, max: 0, by: {} };
        return { iv, lt: (window.__S1LT || []).slice(), heap: performance.memory ? performance.memory.usedJSHeapSize : 0, reads: { n: G.n, ms: Math.round(G.ms), max: Math.round(G.max), by: Object.entries(G.by).sort((a, b) => b[1][1] - a[1][1]).slice(0, 5).map(e => [e[0], e[1][0], Math.round(e[1][1])]) } }; });
      const ev = await traceStop(cdp);
      const gc = gcOf(ev); let tr = null; let inval = null;
      if (opts.inval) { const by = {}; ev.forEach(e => { if (!/^(ScheduleStyleRecalculation|InvalidateLayout|StyleRecalcInvalidationTracking|StyleInvalidatorInvalidationTracking|LayoutInvalidationTracking)$/.test(e.name)) return;
          const d = e.args && e.args.data || {}; const st = d.stackTrace || []; const f = st[0] ? (st[0].functionName || '(anon)') + ' ' + String(st[0].url || '').split('/').pop().slice(0, 30) + ':' + st[0].lineNumber : '(no stack) ' + (d.frame ? '' : '') + (d.reason || ''); const k = e.name.replace('InvalidationTracking', '') + ' | ' + f; by[k] = (by[k] || 0) + 1; });
        inval = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 40); } if (opts.trace) { try { tr = kindsOf(ev); } catch (e) { tr = { error: String(e).slice(0, 100) }; } }
      const thinks = await f.evaluate(() => (UI.__s2think || []).slice()).catch(() => []);
      const look = await f.evaluate(() => { const H = window.__HUDW, M = window.__MANCACHE_STATS, C = window.__CELLS, I = window.BohemiaIdles && BohemiaIdles.smooth ? BohemiaIdles.smooth() : null;
        return { hud: H ? { reads: H.reads, skipped: H.skipped } : null, manc: M ? { kept: M.kept, made: M.made, plain: M.plain } : null, cells: C ? { built: C.built, ms: Math.round(C.ms) } : null, mix: I ? { made: I.made, hit: I.hit, late: I.late } : null }; }).catch(() => null);
      const so = got.iv.slice().sort((a, b) => a - b), q = (k) => +(so[Math.min(so.length - 1, Math.floor(so.length * k))] || 0).toFixed(1), sum = got.iv.reduce((a, b) => a + b, 0);
      const ts = thinks.slice().sort((a, b) => a - b);
      void th0;
      return Object.assign({ name, wallMs: wall, frames: got.iv.length, fps: sum ? +(got.iv.length / (sum / 1000)).toFixed(1) : 0, median: q(0.5), p95: q(0.95), worst: +(so[so.length - 1] || 0).toFixed(1),
        worst5: so.slice(-5).reverse().map(x => Math.round(x)), over33: so.filter(x => x > 34).length, over50: so.filter(x => x > 50).length, over100: so.filter(x => x > 100).length,
        long: got.lt.length, longMs: got.lt.reduce((a, b) => a + b[1], 0), longest: got.lt.reduce((a, b) => Math.max(a, b[1]), 0),
        heapMB: Math.round(got.heap / 1048576), reads: got.reads, heapUsedMB: Math.round((m1.JSHeapUsedSize || 0) / 1048576), heapTotalMB: Math.round((m1.JSHeapTotalSize || 0) / 1048576), gc,
        thinks: { n: ts.length, median: Math.round(ts[Math.floor(ts.length / 2)] || 0), max: Math.round(ts[ts.length - 1] || 0), sum: Math.round(ts.reduce((a, b) => a + b, 0)) },
        busy: +(((m1.TaskDuration - m0.TaskDuration) * 1000) / wall).toFixed(2), pageMs: got.iv.length ? +(((m1.TaskDuration - m0.TaskDuration) * 1000) / got.iv.length).toFixed(1) : null,
        trace: tr, cpu, inval, look }, extra || {});
    };
    const autoIs = () => f.evaluate(() => !!UI.auto).catch(() => false);
    if (only.includes('auto')) {
      if (!(await autoIs())) await f.evaluate(() => document.getElementById('bauto').click()).catch(() => {});
      await sleep(2000);
      out.auto = await win('a road fight on AUTO', async () => { await sleep(secs * 1000); return {}; });
    }
    if (only.includes('hand')) {
      if (await autoIs()) await f.evaluate(() => document.getElementById('bauto').click()).catch(() => {});
      /* the fight opens on his line-up (rule 110b): FIGHT, as the big button does */
      if (await f.evaluate(() => !!FIGHT.S.deploy).catch(() => false)) { await f.evaluate(() => document.getElementById('bend').onclick()).catch(() => {}); await sleep(1500); }
      const ff = await p.$('#fightFrame'), box = await ff.boundingBox();
      const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q2, i) => ({ x: q2[0], y: q2[1], id: i })) });
      const tap = async (x, y) => { if (profile === 'widescreen') { await p.mouse.click(x, y); } else { await touch('touchStart', [[x, y]]); await sleep(40); await touch('touchEnd', []); } };
      /* the fight's page counts every tap: its pointerup and the next two frames (the frame that drew the answer has ended by the second) */
      await f.evaluate(() => { if (window.__S2T) return; window.__S2T = []; window.addEventListener('pointerup', function (e) { const r = { up: performance.now(), ev: e.timeStamp }; window.__S2T.push(r); requestAnimationFrame(function (t1) { r.f1 = t1; requestAnimationFrame(function (t2) { r.f2 = t2; }); }); }, true); });
      const mine = () => f.evaluate(() => { const u = FIGHT.current(); return !!(u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over && !FIGHT.S.deploy && !UI.cut && performance.now() >= UI.openUntil); }).catch(() => false);
      out.hand = await win('his own men by touch', async () => {
        const moves = [], gaps = [];
        const n = opts.moves || 3;
        let ready = await waitFor(mine, 90000, 100);
        for (let i = 0; i < n && ready; i++) {
          /* a tile two or three steps away that is on the glass, clear of the bars and the phone */
          const pick = await f.evaluate(() => {
            const u = FIGHT.current(), S = FIGHT.S, f0 = FIGHT.reach(u, null, true), pr = (window.top.BOH_PHONE_RECT && window.top.BOH_PHONE_RECT()) || null;
            const fe = window.frameElement ? window.frameElement.getBoundingClientRect() : { left: 0, top: 0 };
            const c = [];
            Object.keys(f0.best).forEach(function (k) { k = Number(k); const x = k % S.w, y = Math.floor(k / S.w); const pth = FIGHT.pathTo(u, x, y, f0); if (!pth) return;
              const L = pth.length; if (L < 1 || L > 4) return; if (S.units.some(function (v) { return FIGHT.onField(v) && v.x === x && v.y === y; })) return;
              const X = sx((x + .5) * UI.tw), Y = sy((y + .55) * UI.th);
              if (X < 20 || X > W - 20 || Y < TOPH + 20 || Y > H - BOTH - 20) return;
              if (pr && pr.on && X + fe.left >= pr.left - 8 && X + fe.left <= pr.right + 8 && Y + fe.top >= pr.top - 8 && Y + fe.top <= pr.bottom + 8) return;
              const t = tileAt(X, Y); if (t.x !== x || t.y !== y) return;
              c.push({ x: x, y: y, X: X, Y: Y, L: L, zoc: ringAt(u, x, y).length }); });
            c.sort(function (a, b) { return a.zoc - b.zoc || Math.abs(a.L - 2.5) - Math.abs(b.L - 2.5); });
            return c[0] ? Object.assign(c[0], { id: u.id, from: [u.x, u.y] }) : null;
          }).catch(e => ({ err: String(e).slice(0, 120) }));
          if (!pick || pick.err) {   /* no free tile on the glass for this man (ringed, or at the glass's edge): his turn passes to his next man, up to four */
            const passed = (moves.skips = (moves.skips | 0) + 1) <= 4 && await f.evaluate(() => { const u = FIGHT.current(); if (!u || !crewControlled(u)) return false; UI.pend = null; FIGHT.endTurn(u); take(); hud(); return true; }).catch(() => false);
            if (passed) { i--; ready = await waitFor(mine, 30000, 100); continue; }
            moves.push({ none: true, err: pick && pick.err }); break; }
          const X = box.x + pick.X, Y = box.y + pick.Y;
          await f.evaluate(() => { window.__S2T.length = 0; });
          await tap(X, Y);
          await waitFor(() => f.evaluate(() => window.__S2T[0] && window.__S2T[0].f2 !== undefined), 8000, 30);
          await sleep(300);
          /* the second tap walks it: when the walk is booked, begins, and ends, read every frame in the fight's page */
          await f.evaluate((pk) => { const r = window.__S2W = { pk: pk, t: 0, booked: null, ask: null, began: null, done: null };
            const look = function () { const u = FIGHT.byId(pk.id);
              if (r.t && r.booked === null && UI.anim.length) { r.booked = performance.now(); r.ask = UI.anim.filter(function (a) { return a.k === 'step'; }).reduce(function (s, a) { return s + a.dur; }, 0); }
              if (r.booked !== null && r.began === null && UI.anim[0] && UI.anim[0].at !== undefined) { r.began = performance.now(); r.at0 = UI.anim[0].at; }
              if (r.booked !== null && r.done === null && !UI.anim.some(function (a) { return a.k === 'step'; }) && u && u.x === pk.x && u.y === pk.y) { r.done = performance.now(); return; }
              requestAnimationFrame(look); };
            requestAnimationFrame(look); }, pick);
          await f.evaluate(() => { window.__S2T.length = 0; });
          const t2 = Date.now();
          await tap(X, Y);
          await f.evaluate(() => { const r = window.__S2W; const T = window.__S2T[0]; r.t = T ? T.up : performance.now(); });
          await waitFor(() => f.evaluate(() => window.__S2W.done !== null), 20000, 50);
          const w = await f.evaluate(() => { const r = window.__S2W, T = window.__S2T[0] || {}; return { up: T.up, f1: T.f1, f2: T.f2, booked: r.booked, began: r.began, at0: r.at0, done: r.done, ask: r.ask }; });
          const first = await f.evaluate(() => 0).catch(() => 0); void first; void t2;
          moves.push({ L: pick.L, answerMs: w.f2 != null ? Math.round(w.f2 - w.up) : null, toBookedMs: w.booked != null ? Math.round(w.booked - w.up) : null,
            toBeganMs: w.began != null ? Math.round(w.began - w.up) : null, beatWaitMs: w.at0 != null ? Math.round(w.at0 - w.up) : null, walkAskMs: Math.round(w.ask || 0),
            toDoneMs: w.done != null ? Math.round(w.done - w.up) : null, overMs: w.done != null && w.at0 != null ? Math.round(w.done - w.at0 - (w.ask || 0)) : null });
          /* his turn ends: how long until his next man is his again with theirs having acted between (his own men who come first end
             their turns at once, as he would), against the motion their acts asked for: the 'slow' between turns */
          await sleep(200);
          await f.evaluate(() => { const r = window.__S2G = { t0: performance.now(), ask: 0, acts: 0, ends: 0, seen: new Set(), done: null, thinks0: (UI.thinks || []).length };
            const end = function () { const u = FIGHT.current(); if (u && crewControlled(u) && !UI.anim.length) { UI.pend = null; r.ends++; FIGHT.endTurn(u); take(); hud(); } };
            const look = function () { UI.anim.forEach(function (a) { if (!r.seen.has(a)) { r.seen.add(a); if (a.side !== undefined) {} r.ask += a.dur || 0; if (a.k === 'step' || a.k === 'attack' || a.k === 'note') r.acts++; } });
              const u = FIGHT.current(); if (FIGHT.S.over) { r.done = performance.now(); return; }
              if (u && crewControlled(u) && !UI.anim.length && performance.now() > r.t0 + 50) { if (r.acts > 0 || r.ends >= 6) { r.done = performance.now(); return; } end(); }
              requestAnimationFrame(look); };
            end(); requestAnimationFrame(look); return true; }).catch(e => String(e).slice(0, 100));
          await waitFor(() => f.evaluate(() => window.__S2G.done !== null), 90000, 100);
          const gg = await f.evaluate(() => { const r = window.__S2G; return { ms: Math.round(r.done - r.t0), ask: Math.round(r.ask), acts: r.acts, ends: r.ends, over: FIGHT.S.over, extraMs: Math.round(r.done - r.t0 - r.ask) }; }).catch(() => null);
          gaps.push(gg || {});
          if (!gg || gg.over) break;
          ready = await waitFor(mine, 30000, 100);
        }
        return { moves, gaps };
      });
    }
    if (opts.post) { for (const js of [].concat(opts.post)) { try { out.post = (out.post || []).concat([await f.evaluate(js)]); } catch (e) { out.post = (out.post || []).concat(['ERR ' + String(e).slice(0, 200)]); } } }
  } catch (e) { out.errs.push('TOOL ' + String(e).slice(0, 300)); }
  finally { try { await d.close(); } catch (e) {} }
  return out;
}

function line(s) {
  if (!s) return '  (not measured)';
  const g = s.gc || {};
  return '  ' + s.name.padEnd(26) + ' fps ' + String(s.fps).padStart(5) + '  median ' + String(s.median).padStart(6) + '  p95 ' + String(s.p95).padStart(6) + '  worst ' + String(s.worst).padStart(6)
    + '  >50ms ' + String(s.over50).padStart(3) + '  long ' + s.long + '/' + s.longMs + 'ms max ' + s.longest + '  gc ' + (g.pauses || 0) + '/' + (g.ms || 0) + 'ms max ' + (g.longest || 0)
    + '  heap ' + s.heapUsedMB + '/' + s.heapTotalMB + 'MB  think n' + s.thinks.n + ' med ' + s.thinks.median + ' max ' + s.thinks.max + '  page ' + s.pageMs + 'ms/f busy ' + s.busy
    + '\n     reads ' + JSON.stringify(s.reads) + '\n     worst five ' + JSON.stringify(s.worst5) + (s.look ? '  look ' + JSON.stringify(s.look) : '');
}
function report(o) {
  const L = (o.probe ? ['PROBE ' + JSON.stringify(o.probe, null, 1)] : []).concat(['SPEED TWO: ' + o.profile + ' at ' + o.throttle + 'x (gpu ' + o.gpu + ') men ' + JSON.stringify(o.men)]);
  if (o.auto) L.push(line(o.auto));
  if (o.hand) { L.push(line(o.hand)); (o.hand.moves || []).forEach((m, i) => L.push('     move ' + (i + 1) + ': ' + JSON.stringify(m))); (o.hand.gaps || []).forEach((m, i) => L.push('     their turns ' + (i + 1) + ': ' + JSON.stringify(m))); }
  [o.auto, o.hand].forEach(s => { if (!s || !s.inval) return; L.push('\n  INVALIDATIONS, ' + s.name + ':'); s.inval.forEach(x => L.push('    ' + String(x[1]).padStart(6) + ' ' + x[0])); });
  [o.auto, o.hand].forEach(s => { if (!s || !s.cpu) return; L.push('\n  CPU, ' + s.name + ': ' + s.cpu.totalMs + ' ms sampled');
    L.push('    self: ' + s.cpu.self.map(x => x[0] + ' ' + x[1]).join(' | ')); L.push('    inclusive: ' + s.cpu.incl.map(x => x[0] + ' ' + x[1]).join(' | ')); });
  [o.auto, o.hand].forEach(s => { if (!s || !s.trace || s.trace.error) return; const t = s.trace;
    L.push('\n  KINDS, ' + s.name + ': every task on the page\'s thread ' + t.topMs + ' ms; self by kind: ' + t.self.map(x => x[0] + ' ' + x[1]).join(' | ')); });
  if (o.errs.length) L.push('  errors: ' + o.errs.slice(0, 4).join(' | '));
  return L.join('\n');
}
module.exports = { measure, report, line, gcOf };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  measure({ profile: arg('--profile') || 'phone_portrait', throttle: +(arg('--throttle') || 4), secs: +(arg('--secs') || 10), moves: +(arg('--moves') || 3),
    only: arg('--only') ? arg('--only').split(',') : null, trace: arg('--trace') === '1', cpuprof: arg('--cpuprof') === '1' || !!arg('--cpuout'), inval: arg('--inval') === '1', cpuOut: arg('--cpuout'), probe: arg('--probe') ? fs.readFileSync(arg('--probe'), 'utf8').split('\n//----\n') : null, gpu: arg('--gpu') || 'vk', arm: arg('--arm') || '', world: arg('--world') || null }).then(o => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1)); console.log(report(o)); process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
