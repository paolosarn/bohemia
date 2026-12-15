#!/usr/bin/env node
/* SMOOTH ONE (VAMILY rule 662, ask rows 1222 and 1224; Paolo 12/15: 'this game is not fucking smooth and its choppy as fuck', then 'smooth a').
   THE RULER: every picture the game draws, every frame, on every canvas, from his late save (day 52, 44,000 batteries, ten killers),
   on any of the three glasses (screen law 17). It answers two questions per moving thing, by what was drawn and never by the code:
     1. HOW LONG IS ONE DRAWING HELD? A man's sheet cell (the source rectangle on his sheet) is followed frame to frame; a run of frames
        on the same cell is one held drawing. Six keys a second is a drawing held 167 ms; smooth (rule 662(b)) is 24 and up, 42 ms.
     2. DOES HIS PLACE MOVE EVERY FRAME? The same man's place on the glass (the transform's x, y) frame to frame: a man who walks
        and whose place changes only on some frames is stepping (rule 662(a)).
   And the glass itself: how many frames a second anything is drawn on each visible canvas (a screen that only redraws on a key is
   a slideshow whatever its men do).

   HOW: an init script wraps CanvasRenderingContext2D.prototype.drawImage in every document (the shell, the map frame, the fight frame,
   the settlement screen) before any page script; for the window asked it logs [frame, sheet, sx, sy, sw, sh, x, y, w, h, canvas].
   A follower pairs each frame's calls of one sheet with the last frame's by nearest place (a man is one track while he lives).

   node tools/bohemia_smooth_one_measure.js <profile> <surface> <outdir> [seconds] [--rec]
     profile: phone_portrait | phone_landscape | widescreen      surface: map | travel | town | camp | fight | scavenge
     --rec: also records the glass (the browser's own screencast, every frame it composites) into <outdir>/<profile>_<surface>_rec/
   Writes <outdir>/<profile>_<surface>.json (the report) and prints it. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', SURFACE = process.argv[3] || 'map', OUT = process.argv[4] || '/tmp/smooth';
const SECS = +(process.argv[5] || 3) || 3, REC = process.argv.indexOf('--rec') > 0, ALPHA = process.argv.indexOf('--alpha') > 0;
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* the probe, in every document before its own scripts */
const PROBE = `(function(){
  if (window.__SMOOTH) return;
  var S = window.__SMOOTH = { on: false, f: 0, calls: [], frames: [], n: 0, cap: 900000 };
  var ids = new WeakMap();
  function idOf(o) { var v = ids.get(o); if (v) return v;
    try { if (typeof HTMLImageElement !== 'undefined' && o instanceof HTMLImageElement) v = 'img:' + String(o.currentSrc || o.src || '').split('/').slice(-2).join('/').split('?')[0].slice(-70);
      else if (typeof HTMLCanvasElement !== 'undefined' && o instanceof HTMLCanvasElement) v = (o.isConnected ? 'CANVAS' : 'cv') + (++S.n) + ':' + o.width + 'x' + o.height + (o.id ? '#' + o.id : '');
      else v = String(o && o.constructor && o.constructor.name || 'x').slice(0, 4) + (++S.n) + ':' + o.width + 'x' + o.height; } catch (e) { v = 'x' + (++S.n); }
    ids.set(o, v); return v; }
  S.idOf = idOf;
  var P = CanvasRenderingContext2D.prototype, di = P.drawImage;
  P.drawImage = function (img, a, b, c, d, e, f, g, h) {
    if (S.on && S.calls.length < S.cap) { try {
      var n = arguments.length, sx = 0, sy = 0, sw = img.width, sh = img.height, dx, dy, dw, dh;
      if (n >= 9) { sx = a; sy = b; sw = c; sh = d; dx = e; dy = f; dw = g; dh = h; } else if (n >= 5) { dx = a; dy = b; dw = c; dh = d; } else { dx = a; dy = b; dw = sw; dh = sh; }
      var m = this.getTransform(), X = m.a * dx + m.c * dy + m.e, Y = m.b * dx + m.d * dy + m.f;
      S.calls.push([S.f, idOf(img), sx | 0, sy | 0, sw | 0, sh | 0, Math.round(X * 100) / 100, Math.round(Y * 100) / 100, Math.round(dw * m.a), Math.round(dh * m.d), idOf(this.canvas), Math.round(this.globalAlpha * 100) / 100]);
    } catch (err) {} }
    return di.apply(this, arguments);
  };
  var raf0 = window.requestAnimationFrame.bind(window), gen = 0;
  /* the frame clock is started with the window (a page may cancel animation frames it did not ask for, and a loop begun at boot
     died in the map's frame: 0 frames counted while its own draws went on) */
  function loop(g) { function tick(t) { if (g !== gen || !S.on) return; S.frames.push(t); S.f++; raf0(tick); } raf0(tick); }
  S.start = function () { S.calls = []; S.frames = []; S.f = 0; S.on = true; S.t0 = performance.now(); loop(++gen); };
  S.stop = function () { S.on = false; var vis = [];
    try { document.querySelectorAll('canvas').forEach(function (c) { var r = c.getBoundingClientRect(), st = getComputedStyle(c);
      if (r.width > 40 && r.height > 40 && st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0) vis.push(idOf(c)); }); } catch (e) {}
    return { calls: S.calls, frames: S.frames, visible: vis, url: location.pathname.split('/').pop() }; };
})();`;

/* ---- the follower: one track per moving thing, per sheet, per canvas ---- */
function analyse(doc) {
  const F = doc.frames, nF = F.length; if (nF < 3) return { url: doc.url, frames: nF, note: 'no frames' };
  const ms = (F[nF - 1] - F[0]), fps = (nF - 1) / (ms / 1000);
  const byFrame = new Map();
  for (const c of doc.calls) { if (!byFrame.has(c[0])) byFrame.set(c[0], []); byFrame.get(c[0]).push(c); }
  /* the glass: frames a second anything lands on each visible canvas */
  const glass = {};
  for (const v of doc.visible) { let n = 0; for (let f = 0; f < nF; f++) { const L = byFrame.get(f); if (L && L.some(c => c[10] === v)) n++; } glass[v] = Math.round(n / (ms / 1000) * 10) / 10; }
  /* tracks: per (canvas, sheet), each call paired with the nearest call of the last frame */
  const live = new Map(), done = [];
  for (let f = 0; f < nF; f++) {
    const L = (byFrame.get(f) || []).filter(c => c[4] <= 1024 && c[5] <= 1024 && c[4] > 2 && c[5] > 2);   /* a cell of a sheet, not a whole board */
    const groups = new Map();
    for (const c of L) { const k = c[10] + '|' + c[1]; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); }
    const seen = new Set();
    for (const [k, cs] of groups) {
      const prev = live.get(k) || [];
      const pairs = [];
      cs.forEach((c, i) => prev.forEach((t, j) => { const d = Math.abs(c[6] + c[8] / 2 - t.x - t.w / 2) + Math.abs(c[7] + c[9] - t.y - t.h); if (d < 60) pairs.push([d, i, j]); }));
      pairs.sort((a, b) => a[0] - b[0]);
      const ui = new Set(), uj = new Set(), next = [];
      for (const [d, i, j] of pairs) { if (ui.has(i) || uj.has(j)) continue; ui.add(i); uj.add(j); const t = prev[j], c = cs[i];
        t.seq.push([f, c[2] + ',' + c[3] + ',' + c[4] + ',' + c[5], c[6], c[7], c[11]]); t.x = c[6]; t.y = c[7]; t.w = c[8]; t.h = c[9]; next.push(t); }
      cs.forEach((c, i) => { if (!ui.has(i)) next.push({ key: k, sheet: c[1], canvas: c[10], x: c[6], y: c[7], w: c[8], h: c[9], seq: [[f, c[2] + ',' + c[3] + ',' + c[4] + ',' + c[5], c[6], c[7], c[11]]] }); });
      prev.forEach((t, j) => { if (!uj.has(j)) done.push(t); });
      live.set(k, next); seen.add(k);
    }
    for (const [k, ts] of live) if (!seen.has(k)) { ts.forEach(t => done.push(t)); live.delete(k); }
  }
  for (const ts of live.values()) ts.forEach(t => done.push(t));
  const frameMs = ms / (nF - 1);
  const tracks = done.filter(t => t.seq.length >= Math.min(30, nF * 0.5)).map(t => {
    const S = t.seq, span = (S[S.length - 1][0] - S[0][0] + 1) * frameMs;
    let changes = 0, moved = 0, still = 0, holds = [], run = 1, frac = 0, jumps = 0;
    for (let i = 1; i < S.length; i++) {
      if (S[i][1] !== S[i - 1][1]) { changes++; holds.push(run); run = 1; } else run++;
      const dd = Math.abs(S[i][2] - S[i - 1][2]) + Math.abs(S[i][3] - S[i - 1][3]);
      if (dd > 0.01) moved++; else still++;
      if ((S[i][2] % 1) || (S[i][3] % 1)) frac++;
    }
    holds.push(run);
    const cells = new Set(S.map(s => s[1])).size;
    holds.sort((a, b) => a - b);
    return { sheet: t.sheet, canvas: t.canvas, frames: S.length, ms: Math.round(span), cells, keysPerSec: Math.round(changes / (span / 1000) * 10) / 10,
      holdMedianMs: Math.round(holds[holds.length >> 1] * frameMs), holdMaxMs: Math.round(holds[holds.length - 1] * frameMs),
      movedShare: Math.round(moved / Math.max(1, S.length - 1) * 100) / 100, at: [Math.round(S[0][2]), Math.round(S[0][3])], w: t.w, h: t.h };
  });
  /* a man kept in his own little canvas (the fight's __A_MAN_IS_DRAWN_ONCE__): the glass draws the canvas every frame and the canvas is
     repainted from his sheets only when his drawing changes, so his held drawing is the time between two repaints of his canvas */
  const repaint = {};
  for (let f = 0; f < nF; f++) { const L = byFrame.get(f) || []; const seen = new Set();
    for (const c of L) { if (doc.visible.indexOf(c[10]) >= 0 || !/^img:/.test(c[1])) continue; if (seen.has(c[10])) continue; seen.add(c[10]); (repaint[c[10]] = repaint[c[10]] || []).push(f); } }
  const caches = Object.keys(repaint).map(k => { const R = repaint[k]; const gaps = []; for (let i = 1; i < R.length; i++) gaps.push((R[i] - R[i - 1]) * frameMs); gaps.sort((a, b) => a - b);
    return { canvas: k, repaints: R.length, perSec: Math.round(R.length / (ms / 1000) * 10) / 10, gapMedianMs: gaps.length ? Math.round(gaps[gaps.length >> 1]) : null, gapMaxMs: gaps.length ? Math.round(gaps[gaps.length - 1]) : null }; })
    .filter(c => c.repaints >= 2 && /^cv/.test(c.canvas));
  const animated = tracks.filter(t => t.cells > 1);
  const moving = tracks.filter(t => t.movedShare > 0);
  const sheets = {};
  for (const t of animated) { const s = sheets[t.sheet] || (sheets[t.sheet] = { tracks: 0, keys: [], holdMed: [], holdMax: 0 }); s.tracks++; s.keys.push(t.keysPerSec); s.holdMed.push(t.holdMedianMs); s.holdMax = Math.max(s.holdMax, t.holdMaxMs); }
  const med = (a) => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };
  for (const k in sheets) { const s = sheets[k]; s.keysPerSec = med(s.keys); s.holdMedianMs = med(s.holdMed); delete s.keys; delete s.holdMed; }
  return { url: doc.url, frames: nF, ms: Math.round(ms), fps: Math.round(fps * 10) / 10, glass, tracks: tracks.length, animated: animated.length,
    keysPerSecMedian: med(animated.map(t => t.keysPerSec)), holdMedianMs: med(animated.map(t => t.holdMedianMs)), holdMaxMs: Math.max(0, ...animated.map(t => t.holdMaxMs)),
    movingTracks: moving.length, movedShareMedian: med(moving.map(t => t.movedShare)), sheets,
    caches: caches.length, cacheRepaintsPerSecMedian: med(caches.map(c => c.perSec)), cacheGapMedianMs: med(caches.map(c => c.gapMedianMs).filter(x => x != null)), cacheList: caches.slice(0, 40) };
}

async function framesOf(page) { return page.frames(); }

(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}\n" + PROBE;
  const d = await drive.open({ profile: PROFILE, fog: false, engage: true, arm, alpha: ALPHA });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const report = { profile: PROFILE, surface: SURFACE, secs: SECS, at: new Date().toISOString(), docs: [] };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await sleep(2500);
    let target = fr;
    if (SURFACE === 'travel') {
      /* he taps a spot a few blocks off: his party glides there (the map's own tap-to-travel) */
      const r = await fr.evaluate(() => { try { const free = (x, y) => { try { return !townGround(x, y) && (typeof cityWalkable !== 'function' || cityWalkable(x, y)); } catch (e) { return true; } };
        for (let rr = 6; rr < 30; rr++) for (let a = 0; a < 16; a++) { const x = Math.round(city.x + Math.cos(a * Math.PI / 8) * rr), y = Math.round(city.y + Math.sin(a * Math.PI / 8) * rr); if (free(x, y)) { const ok = travelTo(0, 0, [x, y]); return { to: [x, y], ok: String(ok) }; } }
      } catch (e) { return String(e); } return null; });
      console.log('travel', JSON.stringify(r)); await sleep(400);
    }
    if (SURFACE === 'town') {
      console.log('town', JSON.stringify(await fr.evaluate(() => { try { return loopOpenTown(startTownPick()); } catch (e) { return String(e); } })));
      for (let k = 0; k < 60; k++) { const f = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())); if (f) { target = f; break; } await sleep(500); }
      await sleep(5000);
    }
    if (SURFACE === 'camp') {
      await fr.evaluate(drive.offTheTown).catch(() => null);
      console.log('camp', JSON.stringify(await fr.evaluate(() => { try { return BohemiaMapCamp.make(); } catch (e) { return String(e); } })));
      for (let k = 0; k < 60; k++) { const f = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())); if (f && await f.evaluate(() => !!window.__CAMP_SAID || !!window.BohemiaCampLook).catch(() => false)) { target = f; break; } await sleep(500); }
      await sleep(6000);
    }
    if (SURFACE === 'fight') {
      const ff = await drive.roadFightOffTheTown(d, null, 90000).catch(e => null);
      console.log('fight', ff ? 'up' : 'none');
      if (ff) { target = ff; await sleep(3000);
        /* the lineup closes and the fight plays itself, so men walk, swing and fall while the ruler runs */
        await ff.evaluate(() => { try { if (FIGHT.S.deploy && typeof fightNow === 'function') fightNow(); } catch (e) {} try { UI.auto = true; } catch (e) {} }).catch(() => null);
        await sleep(4000); }
    }
    if (SURFACE === 'scavenge') {
      console.log('town', JSON.stringify(await fr.evaluate(() => { try { return loopOpenTown(startTownPick()); } catch (e) { return String(e); } })));
      await sleep(6000);
      for (const t of ['SEARCH THE LOT', 'SCAVENGE']) { for (const f of page.frames()) { const loc = f.getByText(t, { exact: true }); if (await loc.count().catch(() => 0)) { await loc.first().click({ timeout: 3000 }).catch(() => null); console.log('tapped', t); break; } } }
      for (let k = 0; k < 40; k++) { const f = page.frames().find(x => /SCAVENGE/.test(x.url())); if (f) { target = f; break; } await sleep(500); }
      await sleep(5000);
    }
    /* the glass, recorded by the browser itself while the ruler runs */
    let cdp = null, recN = 0, recT = [];
    const recDir = path.join(OUT, PROFILE + '_' + SURFACE + '_rec');
    if (REC) { fs.mkdirSync(recDir, { recursive: true }); cdp = await page.context().newCDPSession(page);
      cdp.on('Page.screencastFrame', async (e) => { const n = recN++; recT.push(e.metadata.timestamp); fs.writeFileSync(path.join(recDir, String(n).padStart(4, '0') + '.jpg'), Buffer.from(e.data, 'base64')); try { await cdp.send('Page.screencastFrameAck', { sessionId: e.sessionId }); } catch (x) {} });
      await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80, everyNthFrame: 1 }); }
    const all = page.frames();
    for (const f of all) await f.evaluate(() => { try { window.__SMOOTH && __SMOOTH.start(); } catch (e) {} }).catch(() => null);
    await sleep(SECS * 1000);
    const raw = [];
    for (const f of all) { const r = await f.evaluate(() => window.__SMOOTH ? __SMOOTH.stop() : { url: location.pathname.split('/').pop(), frames: [], calls: [], visible: [], none: 1 }).catch((e) => ({ url: f.url().split('/').pop(), frames: [], calls: [], visible: [], err: String(e).slice(0, 120) })); if (r) raw.push(r); }
    if (cdp) { await cdp.send('Page.stopScreencast').catch(() => null); const dt = recT.length > 1 ? (recT[recT.length - 1] - recT[0]) : 0; report.rec = { dir: recDir, frames: recN, perSec: dt ? Math.round((recN - 1) / dt * 10) / 10 : null }; }
    report.raw = raw.map(r => ({ url: r.url, frames: r.frames.length, calls: r.calls.length, visible: r.visible.length }));
    for (const r of raw) { const a = analyse(r); if (a.tracks || (a.glass && Object.keys(a.glass).length)) report.docs.push(a); }
    report.target = target === fr ? 'map' : target.url().split('/').pop();
    if (SURFACE === 'fight') report.fight = await target.evaluate(() => ({ round: FIGHT.S.round, men: FIGHT.S.units.filter(u => FIGHT.onField(u)).length, auto: !!UI.auto, heldBetween: UI.between | 0, frameMs: Math.round((UI.frameMs || 0) * 10) / 10, manc: window.__MANCACHE_STATS ? { kept: __MANCACHE_STATS.kept, made: __MANCACHE_STATS.made, plain: __MANCACHE_STATS.plain } : null })).catch(() => null);
    report.smooth = await target.evaluate(() => window.BohemiaIdles && BohemiaIdles.smooth ? BohemiaIdles.smooth() : null).catch(() => null);
    if (SURFACE === 'camp') report.camp = await target.evaluate(() => window.BohemiaCampLook && BohemiaCampLook.restState ? BohemiaCampLook.restState() : null).catch(() => null);
    try { report.heapMB = Math.round((await page.evaluate(() => performance.memory ? performance.memory.usedJSHeapSize : 0)) / 1048576); } catch (e) {}
  } catch (e) { report.err = String(e).slice(0, 400); }
  report.errs = errs.slice(0, 5);
  fs.writeFileSync(path.join(OUT, PROFILE + '_' + SURFACE + '.json'), JSON.stringify(report, null, 1));
  console.log(JSON.stringify(report, null, 1).slice(0, 6000));
  await d.close();
})();
