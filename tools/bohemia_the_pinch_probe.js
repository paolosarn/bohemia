#!/usr/bin/env node
/* ============================================================================
   THE PINCH PROBE (PLUMBER 11, 11/30/26; ask row 803, rule 480(c): 'the map with its pan and pinch... no slideshow, no hitch';
   rule 495: the fix at its root, measured before and after).
   PLUMBER 10 took the pinch out to the far stop apart with probes that lived in a scratchpad (gone with the box). This is them, kept:
   one boot of the demo on the slowed phone (390 x 844 at 3, touch, the CPU slowed 4x, the canvas on a GPU process: the census's phone),
   out of the town onto the map, the census's own gestures (the pinch in to the street x3, then the pinch out to the far stop x4), and
   for the pinch out:
     every map draw: how long it took (renderCity, timed inside the map's frame) and which way the ground came onto the glass:
       'build:<why>' painted whole (the why is MAP_GROUND's own: still / key / margin / age / first), 'slide' (the travel's picture slid),
       'zoom' (the last picture grown or shrunk, __THE_ZOOM_SLIDES_THE_LAST_PICTURE__), 'gesture' (the last picture laid under the
       fingers, __THE_PINCH_MOVES_THE_PICTURE__), 'none' (no ground drawn: the look, the street, the sky)
     the top page's frames: frames a second over the step, frames past 50 ms, and how many of those had the page's own code in them
     AFTER THE FINGERS LIFT: the last draw of each gesture, whether the glass settled on a picture painted whole (it must: a settled
     map is the exact one) and how long after the lift it came.
     THE QUIET LIFT: on the far stop with nothing else drawing, one frame laid from the last picture and the lift through the map's own
     pointerup: the lift alone must bring the exact paint (a map nobody else redraws would otherwise keep the pinch's picture).
   USE: node tools/bohemia_the_pinch_probe.js [--throttle 4] [--dpr1] [--profile] [--rows] [--plants] [--arm 'js'] [--json out.json]
        --plants   the gate's two plants in the same boot: the old way (MAP_GROUND.zoomSlide = false), then a lift that owes nothing
        --profile  a CPU profile of the pinch out (the page's functions by their own time and by all they called)
        --dpr1  the same phone at one pixel a point (what is pixels and what is code: PLUMBER 10's split)
   It is the measuring half of gates/the_pinch_moves_the_picture_gate.js.
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = process.env.BOHEMIA_CENSUS_ROOT || path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const C = require(path.join(path.dirname(__dirname), 'tools/bohemia_freeze_census.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/* armed in the map's frame once the map stands: every renderCity timed, and the way its ground came, from MAP_GROUND's own counters */
const ARM_DRAWS = function () {
  if (window.__PP) return true;
  const P = window.__PP = { on: false, d: [], lifts: [], downs: [] };
  const MG = window.MAP_GROUND, n = () => [MG.builds | 0, MG.reuses | 0, MG.zoomReuses | 0, MG.gestureReuses | 0, Object.assign({}, MG.why || {})];
  const inner = renderCity;
  renderCity = function () {
    if (!P.on) return inner.apply(this, arguments);
    const a = n(), t0 = performance.now(), f0 = [typeof ZGEST !== 'undefined' && ZGEST.down ? 1 : 0, window.ONE_RENDER && ONE_RENDER.inFrame() ? 1 : 0];
    try { return inner.apply(this, arguments); } finally {
      const t1 = performance.now(), b = n();
      let how = 'none';
      if (b[0] > a[0]) { const w = Object.keys(b[4]).filter(k => (b[4][k] | 0) > (a[4][k] | 0))[0]; how = 'build:' + (w || '?'); }
      else if (b[3] > a[3]) how = 'gesture'; else if (b[2] > a[2]) how = 'zoom'; else if (b[1] > a[1]) how = 'slide';
      if (MG.cv) P.maxPx = Math.max(P.maxPx | 0, MG.cv.width * MG.cv.height);
      P.d.push([t0, Math.round((t1 - t0) * 10) / 10, how, +CZOOM.toFixed(4), f0[0], f0[1], MG.M | 0, P.lay, (window.MAP_DREW && MAP_DREW.art) ? [MAP_DREW.art.crowdPeople | 0, MAP_DREW.art.partyPeople | 0, MAP_DREW.parties | 0] : null, P.who ? String(new Error().stack || '').split('\n').slice(2, 9).map(l => l.trim().replace(/^at /, '').replace(/\(?(https?|file):[^ )]*\//, '(').replace(/:\d+\)?$/, ')')).join(' < ').slice(0, 400) : undefined]); P.lay = null;
    }
  };
  /* why a pinch's picture ran out: the last lay's numbers (k and the glass it left bare) */
  if (typeof mapGroundLay === 'function') { const lay = mapGroundLay; mapGroundLay = function (ox, oy, k) { const MG2 = MAP_GROUND, X0 = ox + (-MG2.M - MG2.ox) * k, Y0 = oy + (-MG2.M - MG2.oy) * k;
    const bare = !(X0 <= 0 && Y0 <= 0 && X0 + (CVW + 2 * MG2.M) * k >= CVW && Y0 + (CVH + 2 * MG2.M) * k >= CVH), u0 = MG2.unders | 0;
    const r = lay.apply(this, arguments); P.lay = [+k.toFixed(3), Math.round(X0), Math.round(Y0), Math.round(X0 + (CVW + 2 * MG2.M) * k - CVW), Math.round(Y0 + (CVH + 2 * MG2.M) * k - CVH), r ? 1 : 0];
    /* an edge left bare by the geometry (worked out here, not read from the map) and whether the land went under it */
    if (r && bare) { P.bare = (P.bare | 0) + 1; if ((MG2.unders | 0) > u0) P.filled = (P.filled | 0) + 1; }
    return r; }; }
  /* the fingers, as the map's own window sees them */
  window.addEventListener('pointerdown', () => { if (P.on) P.downs.push(performance.now()); }, true);
  window.addEventListener('pointerup', () => { if (P.on) P.lifts.push(performance.now()); }, true);
  return true;
};

/* the map draw's own time split by what it called: every sample inside renderCity (the city page's) given to the function renderCity
   called directly, and that one's own callees one level down (where a draw's milliseconds go) */
function underMap(pr) {
  const byId = new Map(); pr.nodes.forEach(n => byId.set(n.id, n)); const parent = new Map(); pr.nodes.forEach(n => (n.children || []).forEach(c => parent.set(c, n.id)));
  const nm = n => (n.callFrame.functionName || '(anon)') + ':' + (n.callFrame.lineNumber + 1) + (/CITY_WORLD/.test(n.callFrame.url) ? '' : ' ' + n.callFrame.url.split('/').pop().split('?')[0]);
  const isMap = n => n.callFrame.functionName === 'renderCity' && /BOHEMIA_CITY_WORLD\.html/.test(n.callFrame.url);
  const one = new Map(), two = new Map(); let all = 0;
  for (let i = 0; i < pr.samples.length; i++) { const us = pr.timeDeltas[i + 1] || 0; const chain = []; let cur = pr.samples[i];
    while (cur != null) { chain.push(byId.get(cur)); cur = parent.get(cur); }
    const at = chain.findIndex(isMap); if (at < 0) continue; all += us;
    const c1 = at > 0 ? nm(chain[at - 1]) : '(renderCity itself)', c2 = at > 1 ? c1 + ' > ' + nm(chain[at - 2]) : c1;
    one.set(c1, (one.get(c1) || 0) + us); two.set(c2, (two.get(c2) || 0) + us); }
  const top = (m, n) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, us]) => Math.round(us / 1000) + ' ' + k);
  return { ms: Math.round(all / 1000), byCallee: top(one, 18), byTwo: top(two, 25) };
}

const q = (a, f) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * f))]; };

async function probe(opts) {
  opts = opts || {};
  const throttle = opts.throttle || 4;
  const base = { profile: 'phone_portrait', door: 180000, engage: true, pages: true, throttle, gpu: true, fog: false };
  const d = await D.open(Object.assign({ arm: C.CLOCK + (opts.arm || '') }, base));
  const p = d.page, fr = d.fr, out = { throttle, dpr: opts.dpr1 ? 1 : 3 };
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
  try {
    if (opts.dpr1) await d.cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await waitFor(() => fr.evaluate(() => !!document.getElementById('bmtb')), 20000);
    await sleep(1500);
    const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block'));
    if (await townOpen()) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(3500); }
    await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} });
    await sleep(2500);
    await fr.evaluate(ARM_DRAWS);
    out.armed = await fr.evaluate(() => !!window.__PP && typeof MAP_GROUND === 'object');
    /* ONE ROUND: the census's gestures, in its order: in to the street first (so the pinch out has the whole ladder to cross), then out */
    const round = async (label) => {
      const o = {};
      try { await fr.evaluate(() => { try { if (typeof SKY !== 'undefined' && SKY) skyExit(); } catch (e) {} }); } catch (e) {}
      for (let i = 0; i < 3; i++) await d.pinchIn();
      await sleep(1500);
      o.zoomBefore = await fr.evaluate(() => ({ CZOOM, zmin: zoomBounds()[0], street: !!(typeof streetIsOn === 'function' && streetIsOn()) }));
      await p.evaluate((n) => __FZ.mark(n), 'the pinch out ' + label);
      await fr.evaluate((who) => { __PP.d = []; __PP.lifts = []; __PP.downs = []; __PP.maxPx = 0; __PP.bare = 0; __PP.filled = 0; __PP.on = true; __PP.who = who; __PP.t0 = performance.now(); }, !!opts.rows);
      if (opts.profile && label === 'main') { try { await d.cdp.send('Profiler.enable'); await d.cdp.send('Profiler.setSamplingInterval', { interval: 1000 }); await d.cdp.send('Profiler.start'); } catch (e) {} }
      for (let i = 0; i < 4; i++) await d.pinchOut();
      await sleep(2000);
      if (opts.profile && label === 'main') { try { const { profile } = await d.cdp.send('Profiler.stop'); o.prof = C.profTop(profile); o.inMap = underMap(profile); } catch (e) { o.prof = String(e); } }
      const r = await fr.evaluate(() => { __PP.on = false; return { d: __PP.d, lifts: __PP.lifts, downs: __PP.downs, t0: __PP.t0, CZOOM, zmin: zoomBounds()[0],
        sky: !!(typeof SKY !== 'undefined' && SKY), edges: { bare: __PP.bare | 0, filled: __PP.filled | 0 }, px: { most: __PP.maxPx | 0, glass: Math.round(CVW * CV_DPR) * Math.round(CVH * CV_DPR), cap: Math.round((CVW + 440) * CV_DPR) * Math.round((CVH + 440) * CV_DPR) }, MG: { M: MAP_GROUND.M, builds: MAP_GROUND.builds, why: MAP_GROUND.why, zoomSlide: !!MAP_GROUND.zoomSlide } }; });
      await p.evaluate((n) => __FZ.mark(n), 'after ' + label);
      /* the draws, counted by how the ground came */
      const how = {}; r.d.forEach(x => { how[x[2]] = (how[x[2]] || 0) + 1; });
      const ms = r.d.map(x => x[1]), whole = r.d.filter(x => /^build/.test(x[2])).map(x => x[1]), light = r.d.filter(x => !/^build/.test(x[2])).map(x => x[1]);
      /* each gesture: from its second finger down to the last lift; the draws inside it, and the draws in the 1.5 s after its lift */
      const lifts = r.lifts.slice().sort((x, y) => x - y), downs = r.downs.slice().sort((x, y) => x - y), gests = [];
      let li = 0;
      for (let i = 0; i < downs.length; i++) {
        const st = downs[i]; if (gests.length && st < gests[gests.length - 1].end) continue;
        while (li < lifts.length && lifts[li] < st) li++;
        /* a gesture's end is its last lift before the next gesture's first finger */
        let e = null; for (let k = li; k < lifts.length; k++) { const nx = downs.find(x => x > lifts[k]); if (nx == null || nx - lifts[k] > 300) { e = lifts[k]; li = k + 1; break; } }
        if (e == null) break;
        const inG = r.d.filter(x => x[0] >= st && x[0] <= e), after = r.d.filter(x => x[0] > e && x[0] < e + 1500);
        const firstWhole = after.filter(x => /^build/.test(x[2]))[0];
        const settled = after.length ? after[after.length - 1] : (inG.length ? inG[inG.length - 1] : null);
        gests.push({ start: st, end: e, draws: inG.length, whole: inG.filter(x => /^build/.test(x[2])).length, laid: inG.filter(x => x[2] === 'gesture').length,
          settledHow: settled ? settled[2] : null, settledAfterMs: firstWhole ? Math.round(firstWhole[0] - e) : null, after: after.length,
          zoom: [inG.length ? inG[0][3] : null, settled ? settled[3] : null] });
      }
      Object.assign(o, {
        zoomAfter: { CZOOM: r.CZOOM, zmin: r.zmin, sky: r.sky }, MG: r.MG, px: r.px, edges: r.edges,
        draws: r.d.length, how, wholeDraws: whole.length,
        ms: { p50: q(ms, 0.5), p90: q(ms, 0.9), max: q(ms, 1) },
        wholeMs: { p50: q(whole, 0.5), p90: q(whole, 0.9), max: q(whole, 1) },
        lightMs: { p50: q(light, 0.5), p90: q(light, 0.9), max: q(light, 1) },
        gestures: gests, rows: opts.rows ? r.d.map(x => [Math.round(x[0] - r.t0)].concat(x.slice(1))) : undefined });
      return o;
    };
    /* THE QUIET LIFT: on a map nobody else is drawing (the far stop, the sky left, a moment after the pinch), one frame laid from the
       last picture the way a pinch lays it, then the lift through the map's own pointerup: the lift alone must bring the exact paint */
    const quietLift = async () => {
      await fr.evaluate(() => { try { if (typeof SKY !== 'undefined' && SKY) skyExit(); } catch (e) {} });
      await sleep(2000);
      return fr.evaluate(() => new Promise(res => {
        const MG = MAP_GROUND, raf = (f) => requestAnimationFrame(f), b0 = MG.builds, g0 = MG.gestureReuses | 0;
        ZGEST.down = true; ZGEST.fresh = true; ZGEST.z0 = CZOOM;
        raf(() => { const z = CZOOM * 1.1, k = z / CZOOM; panX = panX * k; panY = panY * k; CZOOM = z; TW = TW0 * z; TH = TH0 * z; render();
          const laid = { builds: MG.builds - b0, laid: (MG.gestureReuses | 0) - g0, fromGesture: !!MG.fromGesture };
          const b1 = MG.builds;
          cv.dispatchEvent(new PointerEvent('pointerup', { pointerId: 999, bubbles: true }));
          let n = 0; (function wait() { raf(() => { if (++n < 4) return wait(); res({ laid, afterLift: { builds: MG.builds - b1, fromGesture: !!MG.fromGesture, down: !!ZGEST.down } }); }); })();
        });
      }));
    };
    /* THE QUIET EDGE: the glass painted a colour nothing in the game uses, then one frame of a pinch out laid from the last picture
       (shrunk off the glass): no pixel of that colour may be left at the glass's four corners (the land and the painting went under) */
    const quietEdge = async () => {
      await fr.evaluate(() => { try { if (typeof SKY !== 'undefined' && SKY) skyExit(); } catch (e) {} });
      await sleep(1500);
      return fr.evaluate(() => new Promise(res => {
        const MG = MAP_GROUND, raf = (f) => requestAnimationFrame(f), zoomTo = (z) => { const k = z / CZOOM; panX = panX * k; panY = panY * k; CZOOM = z; TW = TW0 * z; TH = TH0 * z; };
        if (CZOOM < zoomBounds()[0] * 1.6) zoomTo(zoomBounds()[0] * 1.6);
        MG.key = ''; render();   /* outside a frame: the exact picture at this zoom */
        ZGEST.down = true; ZGEST.fresh = true; ZGEST.z0 = CZOOM;
        const z0 = CZOOM, x = cv.getContext('2d');
        /* a frame that already drew once moves a second draw to the next frame (the one-draw rule): try up to three frames */
        const attempt = (n) => raf(() => {
          x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#ff00fe'; x.fillRect(0, 0, cv.width, cv.height); x.restore();
          zoomTo(z0 * 0.85); const u0 = MG.unders | 0, l0 = MG.gestureReuses | 0; render();
          const laid = (MG.gestureReuses | 0) - l0;
          if (!laid && n < 3) return attempt(n + 1);
          const W = cv.width, H = cv.height, at = [[2, 2], [W - 3, 2], [2, H - 3], [W - 3, H - 3]];
          const px = at.map(q => Array.from(x.getImageData(q[0], q[1], 1, 1).data));
          const left = px.filter(c => c[0] === 255 && c[1] === 0 && c[2] === 254).length;
          cv.dispatchEvent(new PointerEvent('pointerup', { pointerId: 998, bubbles: true }));
          raf(() => raf(() => res({ laid, under: (MG.unders | 0) - u0, tries: n, corners: px, testColourLeft: left })));
        });
        attempt(1);
      }));
    };
    Object.assign(out, await round('main'));
    out.quietEdge = await quietEdge();
    out.quietLift = await quietLift();
    /* THE PLANTS (the gate's): the old way (MAP_GROUND.zoomSlide = false: every move painted whole), then the lift that owes nothing */
    if (opts.plants) {
      await fr.evaluate(() => { MAP_GROUND.zoomSlide = false; });
      out.plantOldWay = await round('the old way');
      await fr.evaluate(() => { MAP_GROUND.zoomSlide = true; window.__PLANT_END = mapGroundGestureEnd; mapGroundGestureEnd = function () {}; });
      out.plantNoSettle = await quietLift();
      await fr.evaluate(() => { mapGroundGestureEnd = window.__PLANT_END; window.__PLANT_UNDER = mapGroundUnder; mapGroundUnder = function () {}; });
      out.plantNoUnder = await quietEdge();
      await fr.evaluate(() => { mapGroundUnder = window.__PLANT_UNDER; });
    }
    const fz = await p.evaluate(() => ({ t: __FZ.t.slice(), marks: __FZ.marks.slice(), long: __FZ.long.slice(), origin: performance.timeOrigin }));
    /* UNDER THE FINGERS: the top page's frames between each gesture's first finger and its lift (the frame's clock moved onto the top's) */
    const shift = (await fr.evaluate(() => performance.timeOrigin)) - fz.origin;
    const under = (o) => { if (!o || !o.gestures) return; const all = [];
      o.gestures.forEach(gs => { const a = gs.start + shift, b = gs.end + shift, ts = fz.t.filter(x => x >= a && x <= b), gaps = [];
        for (let k = 1; k < ts.length; k++) gaps.push(ts[k] - ts[k - 1]);
        const lt = fz.long.filter(l => l[0] < b && l[0] + l[1] > a);
        gs.fingers = { ms: Math.round(b - a), frames: gaps.length, fps: gaps.length ? +(1000 * gaps.length / (ts[ts.length - 1] - ts[0])).toFixed(1) : 0,
          worst: gaps.length ? Math.round(Math.max.apply(null, gaps)) : null, over50: gaps.filter(x => x > 50).length, longMs: Math.round(lt.reduce((q2, l) => q2 + l[1], 0)) };
        all.push.apply(all, gaps); });
      const sp = all.reduce((q2, x) => q2 + x, 0);
      o.fingers = { frames: all.length, fps: sp ? +(1000 * all.length / sp).toFixed(1) : 0, over50: all.filter(x => x > 50).length, worst: all.length ? Math.round(Math.max.apply(null, all)) : null,
        p50: q(all, 0.5) != null ? Math.round(q(all, 0.5)) : null, p90: q(all, 0.9) != null ? Math.round(q(all, 0.9)) : null }; };
    under(out); under(out.plantOldWay);
    const endAt = await p.evaluate(() => performance.now());
    const steps = C.census(fz, endAt), st = steps.filter(x => /^the pinch out main/.test(x.step))[0] || null, st2 = steps.filter(x => /^the pinch out the old way/.test(x.step))[0] || null;
    const fr2 = (x) => x ? { fps: x.fps, over50: x.over50, over50page: x.over50page, worstPage: x.worstPage, worst: x.worst, p50: x.p50 } : null;
    out.frames = fr2(st); if (out.plantOldWay) out.plantOldWay.frames = fr2(st2);
    out.errs = d.errs.slice(0, 5);
  } finally { try { await d.close(); } catch (e) {} }
  return out;
}

function report(o) {
  const L = [];
  L.push('THE PINCH PROBE: the pinch out to the far stop, the demo upright, CPU ' + o.throttle + 'x, ' + o.dpr + ' pixel(s) a point');
  L.push('  zoom ' + (o.zoomBefore && o.zoomBefore.CZOOM.toFixed(3)) + ' -> ' + (o.zoomAfter && o.zoomAfter.CZOOM.toFixed(3)) + ' (the far stop ' + (o.zoomAfter && o.zoomAfter.zmin.toFixed(3)) + ', sky ' + (o.zoomAfter && o.zoomAfter.sky) + ')');
  L.push('  map draws ' + o.draws + ', painted whole ' + o.wholeDraws + ': ' + JSON.stringify(o.how));
  if (o.edges) L.push('  frames laid with an edge of the glass bare (the geometry): ' + o.edges.bare + ', the land and the painting laid under it: ' + o.edges.filled);
  if (o.px) L.push('  the ground\'s picture: the biggest ' + (o.px.most / 1e6).toFixed(2) + ' million px (the glass ' + (o.px.glass / 1e6).toFixed(2) + ', the travel\'s cap ' + (o.px.cap / 1e6).toFixed(2) + ')');
  L.push('  a draw ms (renderCity): median ' + (o.ms && o.ms.p50) + ', 90th ' + (o.ms && o.ms.p90) + ', most ' + (o.ms && o.ms.max)
    + ' | painted whole: ' + JSON.stringify(o.wholeMs) + ' | from the last picture: ' + JSON.stringify(o.lightMs));
  (o.gestures || []).forEach((g, i) => L.push('  gesture ' + (i + 1) + ': ' + g.draws + ' draws, ' + g.whole + ' painted whole; settled on ' + g.settledHow
    + (g.settledAfterMs != null ? ' (' + g.settledAfterMs + ' ms after the lift)' : '') + ', zoom ' + JSON.stringify(g.zoom) + (g.fingers ? '; under the fingers ' + JSON.stringify(g.fingers) : '')));
  if (o.fingers) L.push('  UNDER THE FINGERS (every gesture, first finger to lift, the top page\'s frames): ' + JSON.stringify(o.fingers));
  if (o.quietLift) L.push('  the quiet lift: a frame laid ' + JSON.stringify(o.quietLift.laid) + '; after the lift ' + JSON.stringify(o.quietLift.afterLift));
  if (o.frames) L.push('  the top page: ' + o.frames.fps + ' frames a second, ' + o.frames.over50 + ' past 50 ms (' + o.frames.over50page + ' with the page\'s code, the worst ' + o.frames.worstPage + ' ms), median frame ' + o.frames.p50 + ' ms');
  if (o.prof) L.push('  the CPU profile (the pinch out): ' + JSON.stringify(o.prof, null, 1));
  if (o.inMap) L.push('  inside the map draw (' + o.inMap.ms + ' ms): ' + JSON.stringify(o.inMap, null, 1));
  if (o.plantOldWay && o.plantOldWay.fingers) L.push('  PLANT the old way, UNDER THE FINGERS: ' + JSON.stringify(o.plantOldWay.fingers));
  if (o.plantOldWay) L.push('  PLANT the old way (zoomSlide false): ' + o.plantOldWay.draws + ' draws, painted whole ' + o.plantOldWay.wholeDraws + ' ' + JSON.stringify(o.plantOldWay.how)
    + '; gestures ' + (o.plantOldWay.gestures || []).map(g => g.laid + '/' + g.draws + ' laid').join(', ') + (o.plantOldWay.frames ? '; the top page ' + o.plantOldWay.frames.fps + ' fps, ' + o.plantOldWay.frames.over50page + ' page hitches' : ''));
  if (o.quietEdge) L.push('  the quiet edge (a pinch out frame over a glass painted #ff00fe): ' + JSON.stringify(o.quietEdge));
  if (o.plantNoUnder) L.push('  PLANT nothing under the picture: ' + JSON.stringify(o.plantNoUnder));
  if (o.plantNoSettle) L.push('  PLANT the lift owes nothing: a frame laid ' + JSON.stringify(o.plantNoSettle.laid) + '; after the lift ' + JSON.stringify(o.plantNoSettle.afterLift));
  if (o.errs && o.errs.length) L.push('  page errors: ' + o.errs.join(' | '));
  return L.join('\n');
}

module.exports = { probe, report, ARM_DRAWS };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  probe({ throttle: +(arg('--throttle') || 4), dpr1: a.includes('--dpr1'), profile: a.includes('--profile'), rows: a.includes('--rows'), plants: a.includes('--plants'), arm: arg('--arm') || '' }).then(o => {
    console.log(report(o));
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1));
    process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
