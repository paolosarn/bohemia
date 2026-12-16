#!/usr/bin/env node
/* ============================================================================
   MAP ENGINE ONE (12/16/26; VAMILY rule 668, ask rows 1299 and 1300): WHERE EVERY FRAME OF THE MAP GOES, ON HIS PHONE.
   Paolo 12/16: 'its almost like unplayable on my phone rn combat and map so choppy like for me this is a phone game first'.
   His late save (the coordinator's own setup in tools/bohemia_coordinator_phone_fps.js: day 52, 44,000 batteries, nine hires), the
   valley pinned (K7QM9X, so two runs see the same land), the fog off as the coordinator measures it, on a phone held upright or on its
   side (pixel ratio 3, touch) or his 1920 x 1080 laptop, the page's thread slowed --cpu times (4: a mid phone's core against this box).
   Every stretch (default 6 s):
     still   the map standing, the opening zoom
     drag    one finger dragging the map four ways (the mouse on the laptop)
     pinch   two fingers squeezing out to the far stop and back in to the near stop and out again (the wheel on the laptop)
     travel  a long walk by the map's own travelTo
   On each: every frame (requestAnimationFrame in the map's own page: median, p95, worst, frames over 16.7 / 33 / 125 ms (a beat at 120 BPM
   is 500 ms; a frame over 125 ms is a quarter of it)); the page's thread (the browser's own TaskDuration) a frame; the JS heap; every
   canvas alive in every page (its pixels, the memory a phone must hold); and (--prof 1) the sampling profiler over the stretch, every
   sample charged to the LAYER of the map that was drawing it: the direct child of renderCity it sat under (the land, the roads, the
   towns, the parties, the names, the fog, the HUD...), or the task outside the map's draw it sat in (the clock's beat, the phone's board,
   the planner, garbage collection, the browser's own drawing).
   USE: node tools/bohemia_map_engine_measure.js [--profile phone_portrait|phone_landscape|widescreen] [--cpu 4] [--only still,drag,pinch,travel]
        [--secs 6] [--prof 1] [--fog 1] [--gpu none|vk] [--json out.json] [--arm '<js in every page first>'] [--shots dir]
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let FOCUS = null, FOCUS_DEPTH = 3;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* every canvas made in every page, held weakly, so the pixels alive can be counted (a phone's Safari caps the canvases' memory) */
const ARM_CANVAS = "(function(){ try { if (window.__MECV) return; var L = window.__MECV = []; var oc = Document.prototype.createElement; Document.prototype.createElement = function(n){ var e = oc.apply(this, arguments); try { if (String(n).toLowerCase() === 'canvas') L.push(new WeakRef(e)); } catch (_e) {} return e; }; if (window.OffscreenCanvas) { var O = window.OffscreenCanvas; var N = function(w, h){ var c = new O(w, h); try { L.push(new WeakRef(c)); } catch (_e) {} return c; }; N.prototype = O.prototype; window.OffscreenCanvas = N; } } catch (e) {} })();";
const CANVAS_COUNT = () => { let n = 0, px = 0, big = 0; const seen = new Set(); const add = (c) => { if (!c || seen.has(c)) return; seen.add(c); const p = (c.width | 0) * (c.height | 0); if (!p) return; n++; px += p; if (p > big) big = p; };
  (window.__MECV || []).forEach(w => add(w.deref())); document.querySelectorAll('canvas').forEach(add); return { n, mb: Math.round(px * 4 / 1048576), bigMb: Math.round(big * 4 / 1048576 * 10) / 10 }; };

/* the profile taken apart: every sample charged to a layer (the child of renderCity it sat under, else its task's top function) */
function layers(profile) {
  const nodes = new Map(); profile.nodes.forEach(n => nodes.set(n.id, n));
  const parent = new Map(); profile.nodes.forEach(n => (n.children || []).forEach(c => parent.set(c, n.id)));
  const name = (n) => n.callFrame.functionName || ('(anon ' + (n.callFrame.url || '').split('/').pop().slice(0, 30) + ':' + n.callFrame.lineNumber + ')');
  const where = (n) => name(n) + (n.callFrame.functionName && n.callFrame.url ? ' @' + n.callFrame.url.split('/').pop().slice(0, 28) + ':' + n.callFrame.lineNumber : '');
  const layerOf = new Map(), selfOf = new Map();
  const charge = (id) => { if (layerOf.has(id)) return layerOf.get(id);
    const chain = []; let k = id; while (k != null) { chain.push(nodes.get(k)); k = parent.get(k); }
    /* chain[0] is the leaf, chain[last] is (root) */
    /* the innermost renderCity (the map's draw is wrapped by later lanes under the same name) */
    let L = null; for (let i = 0; i < chain.length; i++) { if (name(chain[i]) === 'renderCity') { L = 'renderCity > ' + (i > 0 ? name(chain[i - 1]) : '(self)') + (i > 1 ? ' > ' + name(chain[i - 2]) : ''); break; } }
    if (!L) { const top = chain[chain.length - 2]; L = top ? (top.callFrame.functionName && !/^\(/.test(top.callFrame.functionName) ? 'task ' : '') + where(top) : '(root)';
      /* a task's own top is often an anonymous timer or rAF wrapper: say what it ran */
      if (/anon|^task $/.test(L) && chain.length > 2) L = 'task ' + name(chain[chain.length - 2]) + ' > ' + where(chain[Math.max(0, chain.length - 3)]); }
    layerOf.set(id, L); return L; };
  const by = {}, self = {}; let tot = 0;
  const td = profile.timeDeltas || []; const smp = profile.samples || [];
  for (let i = 0; i < smp.length; i++) { const dt = (td[i + 1] != null ? td[i + 1] : td[i] || 0) / 1000; const n = nodes.get(smp[i]); if (!n) continue; tot += dt;
    const L = charge(smp[i]); by[L] = (by[L] || 0) + dt; const s = name(n) + (n.callFrame.url ? ' @' + n.callFrame.url.split('/').pop().slice(0, 28) + ':' + n.callFrame.lineNumber : ''); self[s] = (self[s] || 0) + dt; }
  const top = (o, k) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k).map(([a, b]) => [a, Math.round(b)]);
  /* --focus: inside one function, the path of the next FOCUS_DEPTH frames under it, inclusive */
  const foc = {}; if (FOCUS) for (let i = 0; i < smp.length; i++) { const dt = (td[i + 1] != null ? td[i + 1] : td[i] || 0) / 1000;
    const chain = []; let k = smp[i]; while (k != null) { chain.push(nodes.get(k)); k = parent.get(k); }
    for (let j = chain.length - 1; j >= 0; j--) if (name(chain[j]) === FOCUS) { const path = []; for (let q = j - 1; q >= Math.max(0, j - FOCUS_DEPTH); q--) path.push(name(chain[q])); const key = path.join(' > ') || '(self)'; foc[key] = (foc[key] || 0) + dt; break; } }
  return { totalMs: Math.round(tot), layers: top(by, 30), self: top(self, 30), focus: FOCUS ? top(foc, 40) : undefined };
}

async function stretch(d, cdp, opts, nm, secs, act) {
  const fr = d.fr;
  await fr.evaluate(() => { const S = window.__ME = { t: [], on: false }; const k = (t) => { if (S.on) S.t.push(t); if (window.__ME === S) requestAnimationFrame(k); }; requestAnimationFrame(k); });
  const m0 = (await cdp.send('Performance.getMetrics')).metrics.reduce((o, m) => (o[m.name] = m.value, o), {});
  if (opts.prof) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 200 }); await cdp.send('Profiler.start'); }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: opts.cpu });
  const z0 = await fr.evaluate(() => ({ z: +CZOOM.toFixed(3), tw: +TW.toFixed(1) })).catch(() => null);
  const w0 = Date.now(); await fr.evaluate(() => { window.__ME.on = true; });
  const run = act ? act(secs) : sleep(secs * 1000); await run; if (!act) {}
  await fr.evaluate(() => { window.__ME.on = false; });
  const wall = Date.now() - w0;
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  let prof = null; if (opts.prof) { const r = await cdp.send('Profiler.stop'); prof = layers(r.profile); await cdp.send('Profiler.disable'); }
  const m1 = (await cdp.send('Performance.getMetrics')).metrics.reduce((o, m) => (o[m.name] = m.value, o), {});
  const t = await fr.evaluate(() => window.__ME.t.slice());
  const z1 = await fr.evaluate(() => ({ z: +CZOOM.toFixed(3), tw: +TW.toFixed(1) })).catch(() => null);
  const gaps = []; for (let i = 1; i < t.length; i++) gaps.push(t[i] - t[i - 1]); const sg = gaps.slice().sort((a, b) => a - b);
  const q = (p) => sg.length ? Math.round(sg[Math.min(sg.length - 1, Math.floor(p * sg.length))] * 10) / 10 : null;
  let cv = { n: 0, mb: 0, bigMb: 0 }; for (const f of d.page.frames()) { try { const c = await f.evaluate(CANVAS_COUNT); cv.n += c.n; cv.mb += c.mb; cv.bigMb = Math.max(cv.bigMb, c.bigMb); } catch (e) {} }
  const span = t.length > 1 ? (t[t.length - 1] - t[0]) : 1;
  return { name: nm, frames: gaps.length, fps: Math.round(gaps.length / (span / 1000) * 10) / 10, median: q(0.5), p95: q(0.95), worst: sg.length ? Math.round(sg[sg.length - 1]) : null,
    over16: gaps.filter(x => x > 17.5).length, over33: gaps.filter(x => x > 34).length, over125: gaps.filter(x => x > 125).length,
    pageMs: gaps.length ? Math.round(((m1.TaskDuration - m0.TaskDuration) * 1000) / gaps.length * 10) / 10 : null, busy: Math.round((m1.TaskDuration - m0.TaskDuration) * 1000 / wall * 100) / 100,
    heapMB: Math.round(m1.JSHeapUsedSize / 1048576), canvases: cv, zoom: [z0, z1], prof };
}

async function measure(opts) {
  opts.cpu = opts.cpu || 4; const secs = opts.secs || 6; const only = opts.only || ['still', 'drag', 'pinch', 'travel'];
  const seed = "try { if (!sessionStorage.getItem('me.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(opts.world || 'K7QM9X') + "); sessionStorage.setItem('me.seeded', '1'); } } catch (e) {}";
  const lateArm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const out = { profile: opts.profile, cpu: opts.cpu, gpu: opts.gpu || 'none', fog: !!opts.fog, stretches: [], errs: [] };
  const d = await D.open({ profile: opts.profile, gpu: (!opts.gpu || opts.gpu === 'none') ? undefined : opts.gpu, fog: !!opts.fog, engage: false, arm: seed + lateArm + ARM_CANVAS + (opts.arm || '') });
  const p = d.page, fr = d.fr;
  p.on('pageerror', e => out.errs.push((String(e && e.message || e).slice(0, 160) + ' @ ' + String(e && e.stack || '').split('\n').slice(1, 4).map(x => x.trim()).join(' < ')).slice(0, 400)));
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable');
  try {
    out.dpr = await p.evaluate(() => devicePixelRatio); out.viewport = p.viewportSize();
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && typeof travelTo === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    /* the map itself on the glass (a fresh fog's game can open in a town; SPEED ONE's way off it) */
    const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
    for (let i = 0; i < 3 && await townOpen(); i++) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(3000); }
    await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} }).catch(() => {});
    await fr.evaluate(D.offTheTown).catch(() => null);
    out.townOpenAtStart = await townOpen();
    await sleep(opts.settle || 5000);
    const glass = async () => { const h = await fr.frameElement(); const fb = await h.boundingBox(); const r = await fr.evaluate(() => { const c = document.getElementById('cv') || document.querySelector('canvas'); const b = c.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }); return { x: fb.x + r.x, y: fb.y + r.y, w: r.w, h: r.h }; };
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, i) => ({ x: q[0], y: q[1], id: i + 1 })) });
    const wide = opts.profile === 'widescreen';
    const shot = async (n) => { if (!opts.shots) return; fs.mkdirSync(opts.shots, { recursive: true }); await p.screenshot({ path: path.join(opts.shots, opts.profile + '_' + n + '.png') }).catch(() => {}); };
    const say = (s) => { out.stretches.push(s); if (opts.live) console.log(line(s)); };
    await shot('still');
    if (only.includes('still')) say(await stretch(d, cdp, opts, 'still', secs, null));
    if (only.includes('drag')) say(await stretch(d, cdp, opts, 'drag', secs, async (s) => {
      const g = await glass(); const cx = g.x + g.w / 2, cy = g.y + g.h * 0.45, A = Math.min(g.w, g.h) * 0.3; const t0 = Date.now(); let k = 0;
      const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
      while (Date.now() - t0 < s * 1000) { const [dx, dy] = dirs[k++ % 4]; const steps = 24;
        if (wide) { await p.mouse.move(cx, cy); await p.mouse.down(); for (let i = 1; i <= steps; i++) { await p.mouse.move(cx + dx * A * i / steps, cy + dy * A * i / steps); await sleep(16); } await p.mouse.up(); }
        else { await touch('touchStart', [[cx, cy]]); for (let i = 1; i <= steps; i++) { await touch('touchMove', [[cx + dx * A * i / steps, cy + dy * A * i / steps]]); await sleep(16); } await touch('touchEnd', []); }
        await sleep(80); }
    }));
    if (only.includes('pinch')) say(await stretch(d, cdp, opts, 'pinch', secs, async (s) => {
      const g = await glass(); const cx = g.x + g.w / 2, cy = g.y + g.h * 0.45; const t0 = Date.now(); let k = 0;
      /* out twice (to the far stop), in four times (to the near stop), out twice: the whole range */
      const seq = ['out', 'out', 'in', 'in', 'in', 'in', 'out', 'out'];
      const R = Math.min(g.w, g.h) * 0.36;
      while (Date.now() - t0 < s * 1000) { const o = seq[k++ % seq.length] === 'out';
        if (wide) { await p.mouse.move(cx, cy); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, o ? 120 : -120); await sleep(120); } }
        else { const a0 = o ? R : R * 0.3, a1 = o ? R * 0.3 : R, steps = 20; await touch('touchStart', [[cx, cy - a0], [cx, cy + a0]]);
          for (let i = 1; i <= steps; i++) { const a = a0 + (a1 - a0) * i / steps; await touch('touchMove', [[cx, cy - a], [cx, cy + a]]); await sleep(16); } await touch('touchEnd', []); }
        await sleep(150); }
    }));
    if (only.includes('pinch')) { await fr.evaluate(() => { try { recenter(); } catch (e) {} }).catch(() => {}); await sleep(1500); }
    if (only.includes('travel')) {
      say(await stretch(d, cdp, opts, 'travel', secs, async (s) => {
        await fr.evaluate(() => { HUNT = null; try { contactClear(); } catch (_e) {}
          let best = null, bd = 0; for (let dy = -24; dy <= 24; dy += 3) for (let dx = -24; dx <= 24; dx += 3) { const x = city.x + dx, y = city.y + dy;
            if (x < 1 || y < 1 || x >= om.n - 1 || y >= om.n - 1 || !cityWalkable(x, y)) continue; const dd = Math.abs(dx) + Math.abs(dy); if (dd > bd) { bd = dd; best = [x, y]; } }
          if (best) travelTo(0, 0, best); });
        await sleep(s * 1000); }));
      await shot('travel');
      await fr.evaluate(() => { try { if (typeof travelStop === 'function') travelStop(); } catch (e) {} }).catch(() => {});
    }
    /* a gate's own legs in the same page (THE MAP HOLDS ON HIS PHONE) */
    if (opts.hook) out.hook = await opts.hook({ d, p, fr, cdp, glass, touch, wide, stretch: (nm, s2, act) => stretch(d, cdp, opts, nm, s2, act) });
  } catch (e) { out.errs.push('TOOL ' + String(e).slice(0, 300)); }
  finally { try { await d.close(); } catch (e) {} }
  return out;
}

function line(s) {
  return '  ' + s.name.padEnd(8) + String(s.fps).padStart(6) + String(s.median).padStart(7) + String(s.p95).padStart(7) + String(s.worst).padStart(7) + String(s.over16).padStart(6) + String(s.over33).padStart(6) + String(s.over125).padStart(6)
    + String(s.pageMs).padStart(8) + String(s.busy).padStart(6) + String(s.heapMB).padStart(6) + String(s.canvases.mb + '/' + s.canvases.n).padStart(10) + '  z ' + JSON.stringify(s.zoom.map(z => z && z.z));
}
function report(o) {
  const L = ['MAP ENGINE ONE: ' + o.profile + ' ' + JSON.stringify(o.viewport) + ' dpr ' + o.dpr + ', the page\'s thread ' + o.cpu + 'x, gpu ' + o.gpu + ', fog ' + (o.fog ? 'on' : 'off'),
    '  stretch    fps median    p95  worst  >16  >33  >125  pageMs  busy  heap  canvasMB/n'];
  o.stretches.forEach(s => L.push(line(s)));
  o.stretches.forEach(s => { if (!s.prof) return; L.push('\n  WHERE THE TIME WENT, ' + s.name + ' (' + s.prof.totalMs + ' ms sampled):');
    s.prof.layers.forEach(x => L.push('    ' + String(x[1]).padStart(6) + '  ' + x[0]));
    L.push('  self:'); s.prof.self.slice(0, 22).forEach(x => L.push('    ' + String(x[1]).padStart(6) + '  ' + x[0]));
    if (s.prof.focus) { L.push('  inside ' + FOCUS + ':'); s.prof.focus.forEach(x => L.push('    ' + String(x[1]).padStart(6) + '  ' + x[0])); } });
  if (o.errs.length) L.push('  errors: ' + o.errs.slice(0, 4).join(' | '));
  return L.join('\n');
}
module.exports = { measure, report, line, layers };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  FOCUS = arg('--focus'); FOCUS_DEPTH = +(arg('--depth') || 3);
  measure({ profile: arg('--profile') || 'phone_portrait', cpu: +(arg('--cpu') || 4), only: arg('--only') ? arg('--only').split(',') : null, secs: +(arg('--secs') || 6),
    prof: arg('--prof') === '1', fog: arg('--fog') === '1', gpu: arg('--gpu') || 'none', arm: arg('--arm') || '', live: true, world: arg('--world') || null, shots: arg('--shots') }).then(o => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1)); console.log(report(o)); process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
