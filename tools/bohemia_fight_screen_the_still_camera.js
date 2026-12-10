#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN ELEVEN: THE FIGHT CAMERA HOLDS STILL, AND HE SEES EVERY ENEMY THE WHOLE FIGHT (12/10/26; VAMILY rule 588, Paolo 12/7:
   'during combat the camera be moving way too much, bro... I'm not even a big fan of the sight shit, bro. I feel like you can see
   everything at all times... Fuck it, bro, you just can see them').
   Record: records/BOHEMIA_FIGHT_SCREEN_ELEVEN_THE_STILL_CAMERA_AND_NO_SIGHT_12_10_26.md.

   node tools/bohemia_fight_screen_the_still_camera.js <laptop|phone> <out> [--before <an old copy of the fight page>]

   THE REAL PAGE (slices/BOHEMIA_FIGHT.html served as Pages serves it), his phone (390 x 844, a finger, the phone up in its corner the
   way the shell puts it up) or the cheap laptop (1366 x 768, a mouse). Three runs:
     auto    a rolled fight on AUTO from the bell to the end (or 70 s): every frame the page draws is read through the page's own
             draw. Counted: every glide the camera starts (from where, to where, how long, and whether some man stood off the glass
             or a walk was about to take him off when it started), every frame the camera moved with no glide and no touch (a snap),
             every frame a man of theirs on the field was not drawn (FIGHT.shown), the most tiles wearing the dark (UI.fogDark), the
             most last-seen rings (UI.fogLost), every frame a living fighter stood off the open area.
     touch   the same fight; at the second round his finger pans the board (the phone: a real touch drag through the browser's
             input) or his wheel turns (the laptop); from then to the end: every frame the camera moved with no new touch of his.
     night   the same fight at night, by hand, the men of theirs put on the board's far side behind the houses: every one of them
             drawn (FIGHT.shown and FIGHT.sideSees), no dark on any tile, the pinch's far stop shows the whole board.
   Writes <out>/still.json and pictures <out>/<way>_*.png. STILL_PLANT=1 serves the page with the camera chasing every man again
   (window.__CAM_FOLLOWS, the old auto-frame kept for this plant); SIGHT_PLANT=1 with a crew that sees only four tiles. --before serves
   an old page for the before numbers (its legs are not judged).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const WAY = process.argv[2] === 'phone' ? 'phone_portrait' : 'laptop', OUT = process.argv[3] || path.join(os.tmpdir(), 'fight_still');
const BI = process.argv.indexOf('--before'), BEFORE = BI > 0 ? path.resolve(process.argv[BI + 1]) : null;
const SEED = +(process.env.STILL_SEED || 5), KIND = process.env.STILL_KIND || 'suburb', SPEED = +(process.env.STILL_SPEED || 2);
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
if (BEFORE) serve['/slices/BOHEMIA_FIGHT.html'] = BEFORE;
if (process.env.SIGHT_PLANT) {
  const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'return true;   /* __NO_SIGHT_IN_THE_FIGHT__ */';
  if (src.indexOf(a) < 0) throw new Error('SIGHT_PLANT: the fight no longer carries sideSees\' one line');
  const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'sightplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, 'return t.side === side || S.units.some(function (u) { return u.side === side && onField(u) && dist(u, t) <= 4; });'));
  serve['/slices/BOHEMIA_FIGHT.html'] = o;
}
const PLANT_CAM = !!process.env.STILL_PLANT;
const ONLY = process.env.STILL_ONLY ? process.env.STILL_ONLY.split(',') : null, runs = (k) => !ONLY || ONLY.indexOf(k) >= 0;   /* STILL_ONLY=auto,touch,night */

/* ---- in the page: the phone up in its corner, the way the shell's _paint hands it to every frame (THE FIGHT AS CLOSE AS IT CAN BE's) ---- */
const PHONE_UP = () => {
  if (typeof BohemiaPhone === 'undefined' || !window.BOH_PHONE_RECT) return null;
  const r = BOH_PHONE_RECT(); if (!r) return null;
  BohemiaPhone._paint({ on: true, side: r.side, screen: 'fight', rect: { left: r.left, top: r.top, right: r.left + r.width, bottom: r.bottom, width: r.width, height: r.height, cls: r.cls } });
  return BOH_PHONE_RECT();
};
/* ---- in the page: the sampler, wrapped round the page's own draw, and the glides as they are asked ---- */
const SAMPLER = () => {
  const U = FIGHT_UI, C = window.__STILL = { frames: 0, glides: [], snaps: 0, snapWhy: [], moved: 0, hiddenFrames: 0, hiddenMost: 0, hiddenWho: [], fogMost: 0, lostMost: 0,
    offFrames: 0, offGlidingFrames: 0, offWhy: [], touchAt: null, afterTouchMoved: 0, afterTouchFrames: 0, afterTouchWhy: [], prev: null, rounds: 0, open: null };
  const g0 = window.glideTo;
  window.glideTo = function (x, y, z, ms, hold, at) {
    const before = U.glide, off = !allFramed();
    g0(x, y, z, ms, hold, at);
    if (U.glide && U.glide !== before) {
      const st = (new Error().stack || '').split('\n').slice(2, 4).map(s => (s.match(/at (\w+)/) || [])[1]).filter(Boolean).join('<');
      C.glides.push({ t: Math.round(performance.now()), round: FIGHT.S.round, fz: +U.glide.fz.toFixed(4), tz: +z.toFixed(4), ms: Math.round(ms), beats: +(ms / beatMs()).toFixed(2),
        hold: !!hold, off: off, zoomIn: z > U.glide.fz * 1.002, by: st, bell: !!(window.__BELL_AT && performance.now() - window.__BELL_AT < 50) });
    }
  };
  const orig = window.draw;
  window.draw = function (now) {
    const g = U.glide;
    orig(now);
    if (!U.board || FIGHT.S.over || FIGHT.S.deploy) return;
    C.frames++; C.rounds = FIGHT.S.round;
    if (!C.open) C.open = { framed: allFramed(), z: +U.zoom.toFixed(4), near: +U.near.toFixed(4), far: +U.far.toFixed(4), men: FIGHT.S.units.filter(v => FIGHT.onField(v)).length };
    const cam = { z: U.zoom, x: U.cx, y: U.cy, n: U.touches || 0 };
    if (C.prev) {
      const mv = Math.max(Math.abs(Math.log(cam.z / C.prev.z)) * 100, Math.abs(cam.x - C.prev.x) * cam.z, Math.abs(cam.y - C.prev.y) * cam.z);
      if (mv > 0.05) {
        C.moved++;
        if (!g && !U.glide && cam.n === C.prev.n) { C.snaps++; if (C.snapWhy.length < 4) C.snapWhy.push(mv.toFixed(2) + ' r' + FIGHT.S.round); }
        if (C.touchAt !== null && cam.n === C.touchN) { C.afterTouchMoved++; if (C.afterTouchWhy.length < 4) C.afterTouchWhy.push(mv.toFixed(2) + ' r' + FIGHT.S.round + (U.glide ? ' gliding' : '')); }
      }
    }
    if (C.touchAt !== null) C.afterTouchFrames++;
    C.prev = cam;
    const hid = FIGHT.S.units.filter(v => v.side !== 'you' && FIGHT.onField(v) && !FIGHT.shown(v));
    if (hid.length) { C.hiddenFrames++; C.hiddenMost = Math.max(C.hiddenMost, hid.length); if (C.hiddenWho.length < 4) C.hiddenWho.push(hid.map(v => v.id + '@' + v.x + ',' + v.y).join(' ') + ' r' + FIGHT.S.round); }
    C.fogMost = Math.max(C.fogMost, U.fogDark || 0); C.lostMost = Math.max(C.lostMost, U.fogLost || 0);
    if (!U.pinched && !allFramed()) { C.offFrames++; if (U.glide) C.offGlidingFrames++; else if (C.offWhy.length < 4) C.offWhy.push('r' + FIGHT.S.round + ' ' + FIGHT.S.units.filter(v => FIGHT.onField(v)).map(v => v.id + '@' + v.x + ',' + v.y).slice(0, 3).join(' ')); }
  };
};

const ARM = (o) => "try{localStorage.clear()}catch(e){}" + (PLANT_CAM ? 'window.__CAM_FOLLOWS=true;' : '') + 'window.FIGHT_OPTS=' + JSON.stringify(o) + ';';

async function fightPage(o) {
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: ARM(o) });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160)));
  await p.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.units, null, { timeout: 90000 });
  if (WAY !== 'laptop') await p.evaluate(PHONE_UP);
  await p.evaluate(SAMPLER);
  return { d, p, errs };
}
const stats = (p) => p.evaluate(() => { const C = window.__STILL; const o = Object.assign({}, C); delete o.prev; o.over = !!FIGHT.S.over; o.round = FIGHT.S.round; o.beatMs = beatMs(); return o; });
const shot = async (p, name) => { const f = path.join(OUT, WAY + '_' + name + '.png'); await p.screenshot({ path: f }); return f; };
const runFor = async (p, ms, until) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.evaluate(until).catch(() => false)) return true; await p.waitForTimeout(250); } return false; };

(async () => {
  const R = { way: WAY, before: !!BEFORE, plant: { cam: PLANT_CAM, sight: !!process.env.SIGHT_PLANT }, seed: SEED, kind: KIND };
  /* ---- 1. AUTO, the bell to the end ---- */
  if (runs('auto')) {
    const { d, p, errs } = await fightPage({ seed: SEED, kind: KIND, speed: SPEED, auto: true, teach: false, odds: false });
    try {
      await p.waitForFunction(() => performance.now() > FIGHT_UI.openUntil && FIGHT.S.round >= 1, null, { timeout: 60000 });
      await p.waitForTimeout(400); R.openShot = await shot(p, 'auto_open');
      const done = await runFor(p, 70000, () => FIGHT.S.over || FIGHT.S.round >= 9);
      R.autoShot = await shot(p, 'auto_late');
      R.auto = await stats(p); R.auto.finished = done; R.auto.errs = errs.slice(0, 4);
      log('auto:', R.auto.frames, 'frames,', R.auto.glides.length, 'glides,', R.auto.snaps, 'snaps,', R.auto.hiddenFrames, 'frames with a hidden man (most', R.auto.hiddenMost + '),', 'dark tiles most', R.auto.fogMost + ',', 'off the glass', R.auto.offFrames, '(gliding', R.auto.offGlidingFrames + '), rounds', R.auto.rounds);
    } finally { await d.close(); }
  }
  /* ---- 2. HIS TOUCH at the second round, then nothing moves it ---- */
  if (runs('touch')) {
    const { d, p, errs } = await fightPage({ seed: SEED, kind: KIND, speed: SPEED, auto: true, teach: false, odds: false });
    try {
      await p.waitForFunction(() => performance.now() > FIGHT_UI.openUntil && FIGHT.S.round >= 2 && !FIGHT_UI.glide, null, { timeout: 60000 });
      const c = await p.evaluate(() => ({ x: Math.round(OX), y: Math.round(OY), z: FIGHT_UI.zoom, cx: FIGHT_UI.cx, cy: FIGHT_UI.cy, n: FIGHT_UI.touches || 0 }));
      if (WAY === 'laptop') { await p.mouse.move(c.x, c.y); await p.mouse.wheel(0, 240); await p.waitForTimeout(120); }
      else {
        const s = await p.context().newCDPSession(p);
        await s.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x, y: c.y }] });
        for (let i = 1; i <= 8; i++) { await s.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: c.x + i * 9, y: c.y + i * 6 }] }); await p.waitForTimeout(16); }
        await s.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      }
      await p.waitForTimeout(150);
      const t = await p.evaluate((c0) => { const U = FIGHT_UI, C = window.__STILL; C.touchAt = FIGHT.S.round; C.touchN = U.touches || 0; C.afterTouchMoved = 0; C.afterTouchFrames = 0;
        return { moved: Math.abs(U.zoom - c0.z) > 1e-6 || Math.abs(U.cx - c0.cx) > 1e-3 || Math.abs(U.cy - c0.cy) > 1e-3, mine: !!U.pinched, touches: U.touches || 0, round: FIGHT.S.round }; }, c);
      await runFor(p, 45000, () => FIGHT.S.over || FIGHT.S.round >= window.__STILL.touchAt + 3);
      R.touchShot = await shot(p, 'touch_late');
      const s2 = await stats(p);
      R.touch = { took: t.moved && t.mine, at: t.round, until: s2.round, frames: s2.afterTouchFrames, movedAfter: s2.afterTouchMoved, why: s2.afterTouchWhy, stillHis: await p.evaluate(() => !!FIGHT_UI.pinched), errs: errs.slice(0, 4) };
      log('touch:', JSON.stringify(R.touch));
    } finally { await d.close(); }
  }
  /* ---- 3. NIGHT: theirs on the far side behind the houses, every one drawn; the far stop holds the whole board ---- */
  if (runs('night')) {
    const { d, p, errs } = await fightPage({ seed: SEED, kind: KIND, speed: 1, deploy: false, formation: null, night: true, teach: false, odds: false });
    try {
      await p.waitForFunction(() => performance.now() > FIGHT_UI.openUntil && FIGHT.S.round >= 1, null, { timeout: 60000 });
      const N = await p.evaluate(() => {
        const S = FIGHT.S, mine = S.units.filter(v => v.side === 'you' && FIGHT.onField(v)), them = S.units.filter(v => v.side !== 'you' && FIGHT.onField(v));
        /* his men on the board's west edge, theirs as far east as the board goes, on free tiles */
        const free = (x, y) => FIGHT._t.passable(x, y) && !S.units.some(o => FIGHT.onField(o) && o.x === x && o.y === y);
        let k = 0; for (let x = 0; x < S.w && k < mine.length; x++) for (let y = 0; y < S.h && k < mine.length; y++) if (free(x, y)) { mine[k].x = x; mine[k].y = y; k++; }
        k = 0; for (let x = S.w - 1; x >= 0 && k < them.length; x--) for (let y = S.h - 1; y >= 0 && k < them.length; y--) if (free(x, y)) { them[k].x = x; them[k].y = y; them[k].lurking = false; k++; }
        const far = them.map(t => Math.min.apply(null, mine.map(m => Math.max(Math.abs(m.x - t.x), Math.abs(m.y - t.y)))));
        return { night: !!S.night, w: S.w, h: S.h, them: them.length, mostTilesAway: Math.max.apply(null, far), sees: them.filter(t => FIGHT.sideSees('you', t)).length, shown: them.filter(t => FIGHT.shown(t)).length };
      });
      /* the pinch's far stop, as his fingers would leave it */
      await p.evaluate(() => { camMine(); FIGHT_UI.zoom = FIGHT_UI.far; FIGHT_UI.cx = FIGHT.S.w * FIGHT_UI.tw / 2; FIGHT_UI.cy = FIGHT.S.h * FIGHT_UI.th / 2; clampCam(); hud(); });
      await p.waitForTimeout(700);
      const F = await p.evaluate(() => {
        const S = FIGHT.S, U = FIGHT_UI, them = S.units.filter(v => v.side !== 'you' && FIGHT.onField(v));
        let inGlass = 0, all = 0; for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { all++; const X = sx((x + .5) * U.tw), Y = sy((y + .5) * U.th); if (X >= 0 && X <= innerWidth && Y >= 0 && Y <= innerHeight) inGlass++; }
        const drawn = them.filter(v => { const X = sx((dx(v) + .5) * U.tw), Y = sy((dy(v) + .9) * U.th); return FIGHT.shown(v) && X >= 0 && X <= innerWidth && Y >= 0 && Y <= innerHeight; }).length;
        return { tilesOnGlass: inGlass, tiles: all, themDrawnOnGlass: drawn, them: them.length, fogDark: U.fogDark || 0, fogLost: U.fogLost || 0, zoom: +U.zoom.toFixed(4), far: +U.far.toFixed(4) };
      });
      R.nightShot = await shot(p, 'night_far_stop');
      R.night = Object.assign(N, F, { errs: errs.slice(0, 4) });
      log('night:', JSON.stringify(R.night));
    } finally { await d.close(); }
  }
  fs.writeFileSync(path.join(OUT, 'still.json'), JSON.stringify(R, null, 1));
  log('wrote', path.join(OUT, 'still.json'));
  process.exit(0);
})().catch(e => { console.error(e && e.stack || e); process.exit(2); });
