/* BOHEMIA -- THE PHONE POP: EVERY SCREEN POPS OUT OF THE PHONE  (TRANSITIONS ONE, 12/12/26; VAMILY rule 609, ask row 1063)

   PAOLO 12/12: 'when you're doing transitions in and out of one thing to another, when in doubt, you can always start the transition
   from the phone screen and pop it out.'  Rule 609(a): one small engine; every screen opens out of the cracked iPhone and closes back
   into it, on the beat, under half a second, a quiet VHS tracking roll, never blocking a tap.
   Research first (rule 556): records/BOHEMIA_TRANSITIONS_ONE_EVERY_SCREEN_POPS_OUT_OF_THE_PHONE_12_12_26.md (measured before: every
   screen door 556 to 1,102 ms, three engines, four origins; Battle Brothers' fade, Fallout 1's Pip-Boy, Apple's fluid interfaces,
   NN/g's 100 to 400 ms, the VCR's tracking roll).

   ONE ENGINE, IN THE TOP PAGE, SHARED BY EVERY FRAME (a frame that loads this file uses the top's). Two calls, nothing else moves a screen:
     BohemiaPop.open({ id, el, ready, picture, label, onEnd })   the screen comes OUT of the phone's glass to its own place
     BohemiaPop.close({ id, el, keep, box, picture, label, onEnd }) and goes back INTO the phone's glass
   el: the real screen (any same-origin frame). It is moved itself (transform and opacity, one Web Animation: the compositor's, smooth
   while the page's thread works), live from its first frame, so a tap on it lands on it.
   ready (open): a screen that is not drawn yet (the town draws itself in ~0.7 s) does not hold the pop: a TAPE PLATE (picture: the
   place as the map shows it, label: its name in the tape's letters) pops out of the phone on the same clock and the real screen locks in
   under it the moment it is drawn; that wait is the screen's own, logged apart (waitedReady), never inside the pop's time.
   close: el with keep(el, put) holds a screen its owner already hid on the glass while it goes (put(k, v): a style the engine takes
   back at the end); el without keep, or box (+ picture): the screen is already gone, so its plate goes back into the phone.

   THE CLOCK: it lands ON THE MUSIC'S GRID (BOHEMIA_BEAT, SOUNDS; 120 BPM: a sixteenth is 125 ms): the first heard sixteenth at least
   IN_MIN after the tap (OUT_MIN closing), never later than CEIL. CEIL is 450 ms: under half a second, every time.
   THE POP (Apple's fluid interfaces, the research s2): the first frame is the phone's glass, then a fast-out curve, a 2% overshoot and
   the settle; closing accelerates into the glass and fades on its last third. Drawn every frame, never held poses (a quarter second of
   held poses is three frames: a cut).
   THE TAPE (rule 597(f)): the phone's glass ticks (one white tracking line, gone in two frames) where it starts and where it lands; ONE
   quiet tracking band rolls through the screen as it moves, its edges the colour a pixel late (red one way, cyan the other); a plate
   wears the tape's scan lines. Quiet: no flash of the world, no shake, no inversion.
   A TAP NEVER WAITS: the screen is live from its first frame; a tap during a pop lands on what is drawn under the finger (the moving
   screen itself where it is drawn: the browser reads a moving thing where it is, the way a phone reads its own); the screen holds its
   pose while the finger is down so the press and the lift land on the same button, and lands the moment the tap is through (the stop
   cord, every page armed in the capture phase). A screen going away takes no finger: it lands at once.
   REDUCED MOTION (the settings' MOTION LESS, else the phone's own): a quick fade in place, no travel, no band.

   THE RECORD: BohemiaPop.log, one row per move { n, id, dir, how: 'real'|'plate', from: 'phone', at: [x, y] the phone glass's centre
   on the top glass, box, t0, planned, ms, land, grid, waitedReady, skipped, frames, worst, reduced }. The gate EVERY SCREEN POPS OUT OF
   THE PHONE reads it and watches the glass. window.__POP_OFF = true: the doors go back to MOTION's old moves (the gate's planted fail).
   ============================================================================================================================== */
(function () {
  'use strict';
  try { if (window.top !== window && window.top.BohemiaPop) { window.BohemiaPop = window.top.BohemiaPop; return; } } catch (e) {}
  if (window.BohemiaPop) return;
  var W = window, D = document;
  var IN_MIN = 160, OUT_MIN = 140, CEIL = 450, READY_MAX = 4000, SLOW = 1;
  /* THE TAKES (his VOTE card transitions-one-the-pop-12-12, rule 580: the look is his): A the quiet tracking band (worn), B a clean pop
     with no band (the glass still ticks), C the tape rolls harder (a thicker band and a second one trailing, the colour further off) */
  var TAKE = 'A'; try { var tk = localStorage.getItem('bohemia.pop.take'); if (/^[ABC]$/.test(tk || '')) TAKE = tk; } catch (e) {}

  function now() { return performance.timeOrigin + performance.now(); }
  /* the music's grid, else our own 120 BPM */
  var OWN = null;
  function beat() {
    var B = W.BOHEMIA_BEAT;
    try { if (B && B.now && B.epoch) { var s = B.now(), e = B.epoch(); if (s && s.beatMs > 0 && isFinite(e)) return { e: e, bm: s.beatMs, src: s.src || 'beat' }; } } catch (x) {}
    if (OWN === null) OWN = now();
    return { e: OWN, bm: 500, src: 'own' };
  }
  /* the first SIXTEENTH of the music at least min after t0 (125 ms at 120 BPM: a pop lands 160 to 285 ms after it starts, the 200 to
     300 ms the research names for a change of screen, and a screen's own work before its first frame still leaves it under half a
     second), never past CEIL: { ms, land, grid } (grid: the step it lands on) */
  function plan(t0, min) {
    var g = beat(), h = g.bm / 4, t = t0 + min, at = g.e + Math.ceil((t - g.e) / h - 1e-6) * h;
    if (at - t0 > CEIL) at = t0 + CEIL;
    return { ms: Math.max(60, at - t0) * SLOW, land: at, grid: h, src: g.src, e: g.e };
  }
  function reduced() {
    try { if (W.BOHEMIA_SETTINGS && W.BOHEMIA_SETTINGS.motion) return !!W.BOHEMIA_SETTINGS.motion(); } catch (e) {}
    try { return !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    return false;
  }
  function isEl(x) { return !!x && typeof x === 'object' && typeof x.getBoundingClientRect === 'function'; }

  /* ---------------------------------------------------------------- where things are, on the top glass and in a page */
  function scaleOf(fe) { var r = fe.getBoundingClientRect(), iw = fe.clientWidth, ih = fe.clientHeight; return { r: r, sx: iw ? (r.width - 2 * fe.clientLeft) / iw : 1, sy: ih ? (r.height - 2 * fe.clientTop) / ih : 1 }; }
  function upFrom(doc, b) {
    var w = doc && doc.defaultView;
    while (w && w !== W) { var fe = null; try { fe = w.frameElement; } catch (e) {} if (!fe) break; var k = scaleOf(fe);
      b = { x: k.r.left + fe.clientLeft + b.x * k.sx, y: k.r.top + fe.clientTop + b.y * k.sy, w: b.w * k.sx, h: b.h * k.sy }; w = fe.ownerDocument && fe.ownerDocument.defaultView; }
    return b;
  }
  function downTo(doc, b) { var o = upFrom(doc, { x: 0, y: 0, w: 1000, h: 1000 }), k = (o.w / 1000) || 1, q = (o.h / 1000) || 1; return { x: (b.x - o.x) / k, y: (b.y - o.y) / q, w: b.w / k, h: b.h / q }; }
  /* the screen's own place in its page, read off the layout (no transform of anybody's) */
  function restBox(el) {
    var x = el.offsetLeft, y = el.offsetTop, op = el.offsetParent;
    if (op) { var r = op.getBoundingClientRect(); x += r.left + op.clientLeft - (op.scrollLeft || 0); y += r.top + op.clientTop - (op.scrollTop || 0); }
    var w = el.offsetWidth, h = el.offsetHeight;
    if (!(w > 1) || !(h > 1)) { try { var q = el.getBoundingClientRect(); x = q.left; y = q.top; w = q.width; h = q.height; } catch (e) {} }
    return { x: x, y: y, w: w, h: h };
  }
  /* THE PHONE'S GLASS: the cracked iPhone's screen where it stands (the shell's one phone, UI TWO), else where it last stood on a glass
     of this shape, else its own corner at its size on a phone (rule 448(b): the same spot even where the phone is not drawn) */
  var SPOT = {};
  function shownTop(el) { try { if (!el || !el.isConnected) return false; var r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false; var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false; for (var p = el.parentElement; p; p = p.parentElement) if (getComputedStyle(p).display === 'none') return false; return true; } catch (e) { return false; } }
  function phone() {
    var key = W.innerWidth > W.innerHeight ? 'wide' : 'tall';
    try {
      var ph = D.getElementById('bohphone'), scr = ph && ph.querySelector('.scr');
      if (ph && shownTop(ph) && !ph.classList.contains('behind')) { var r = (scr && shownTop(scr) ? scr : ph).getBoundingClientRect();
        /* a phone stepped off the glass (a building's sheet slides it down out of the way) is not where it lives: its own spot is */
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        if (cx > 0 && cx < W.innerWidth && cy > 0 && cy < W.innerHeight) { SPOT[key] = { x: r.left, y: r.top, w: r.width, h: r.height, seen: true }; return SPOT[key]; } }
    } catch (e) {}
    try { var T = W.BOH_PHONE_RECT ? W.BOH_PHONE_RECT() : null; if (T && T.on && T.width > 4) { SPOT[key] = { x: T.left + 8, y: T.top + 13, w: T.width - 16, h: T.height - 29, seen: true }; return SPOT[key]; } } catch (e) {}
    if (SPOT[key]) return { x: SPOT[key].x, y: SPOT[key].y, w: SPOT[key].w, h: SPOT[key].h, seen: false };
    var VW = W.innerWidth, VH = W.innerHeight, pw = Math.min(124, VW * 0.32), phh = Math.min(VH - 20, pw * 2.2);
    return { x: VW - 10 - pw + 8, y: VH - 10 - phh + 13, w: pw - 16, h: phh - 29, seen: false };
  }

  /* ---------------------------------------------------------------- the layer, the tape */
  var LAYER = null, NOISE = null;
  function layer() {
    if (LAYER && LAYER.isConnected) return LAYER;
    LAYER = D.createElement('div'); LAYER.id = 'bpop'; LAYER.setAttribute('aria-hidden', 'true');
    LAYER.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;overflow:visible;z-index:2147483601;pointer-events:none';
    (D.body || D.documentElement).appendChild(LAYER);
    if (!D.getElementById('bpopcss')) {
      var st = D.createElement('style'); st.id = 'bpopcss';
      st.textContent = '#bpop,#bpop *{pointer-events:none!important;user-select:none!important;-webkit-user-select:none!important;box-sizing:border-box}'
        + '#bpop .bp-w{position:fixed;transform-origin:0 0;overflow:visible;will-change:transform}'
        + '#bpop .bp-b{position:absolute;left:0;top:0;width:100%;will-change:transform;opacity:.34;background-repeat:repeat;'
        +   'box-shadow:-2px -1px 0 rgba(255,46,36,.5),2px 1px 0 rgba(36,214,255,.42)}'
        + '#bpop .bp-p{position:fixed;transform-origin:0 0;overflow:hidden;will-change:transform,opacity;background:#0c0a08;border-radius:7px}'
        + '#bpop .bp-p canvas{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;filter:saturate(.55) contrast(1.05) brightness(.78)}'
        + '#bpop .bp-s{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 1px,transparent 1px 3px)}'
        + '#bpop .bp-l{position:absolute;left:8%;top:7%;font:13px/1 "BohemiaCasing",ui-monospace,monospace;letter-spacing:2px;color:#f2efe6;'
        +   'text-shadow:-1px 0 0 rgba(255,46,36,.6),1px 0 0 rgba(36,214,255,.5),0 1px 0 #000,1px 1px 0 #000;white-space:nowrap}'
        + '#bpop .bp-t{position:fixed;overflow:hidden;border-radius:7px;will-change:opacity}'
        + '#bpop .bp-t i{position:absolute;left:0;right:0;height:2px;background:rgba(246,244,236,.85);box-shadow:0 -1px 0 rgba(255,46,36,.55),0 1px 0 rgba(36,214,255,.5)}';
      (D.head || D.documentElement).appendChild(st);
    }
    return LAYER;
  }
  /* the band's noise: one seeded tile, grey snow with the tape's lines, made once */
  function noise() {
    if (NOISE !== null) return NOISE;
    try {
      var c = D.createElement('canvas'); c.width = 64; c.height = 16; var g = c.getContext('2d'), s = 90127;
      var rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
      g.fillStyle = 'rgba(214,210,198,.55)'; g.fillRect(0, 0, 64, 16);
      for (var i = 0; i < 520; i++) { var v = rnd() < .5 ? 20 : 250; g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (.3 + rnd() * .6).toFixed(2) + ')'; g.fillRect(rnd() * 64 | 0, rnd() * 16 | 0, 1 + (rnd() * 3 | 0), 1); }
      for (var y = 0; y < 16; y += 2) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y, 64, 1); }
      NOISE = c.toDataURL();
    } catch (e) { NOISE = ''; }
    return NOISE;
  }
  function div(cls, css, parent) { var d = D.createElement('div'); d.className = cls; if (css) d.style.cssText = css; (parent || layer()).appendChild(d); return d; }
  function gone(el) { if (el && el.length && !el.tagName) { for (var k = 0; k < el.length; k++) gone(el[k]); return; } try { var cs = el.tagName === 'CANVAS' ? [el] : el.querySelectorAll('canvas'); for (var i = 0; i < cs.length; i++) { cs[i].width = 0; cs[i].height = 0; } } catch (e) {} try { if (el.parentNode) el.parentNode.removeChild(el); } catch (e) {} }
  /* the glass ticks: one white tracking line across the phone's screen, gone in two frames (where a move starts, and where it lands) */
  function tick(p, down) {
    if (!p || reduced()) return null;
    var t = div('bp-t', 'left:' + p.x.toFixed(1) + 'px;top:' + p.y.toFixed(1) + 'px;width:' + p.w.toFixed(1) + 'px;height:' + p.h.toFixed(1) + 'px');
    var i = D.createElement('i'); i.style.top = (down ? 28 : 62) + '%'; t.appendChild(i);
    var j = D.createElement('i'); j.style.top = (down ? 31 : 65) + '%'; j.style.opacity = '.45'; t.appendChild(j);
    try { var a = t.animate([{ opacity: 1 }, { opacity: .7, offset: .45 }, { opacity: 0 }], { duration: 110, easing: 'linear', fill: 'forwards' }); a.onfinish = function () { gone(t); }; } catch (e) { setTimeout(function () { gone(t); }, 120); }
    setTimeout(function () { gone(t); }, 400);
    return t;
  }
  /* the transform that lays a rest box b over the box p (both in the same page's points), the origin at the top left */
  function onto(b, p) { return 'translate(' + (p.x - b.x).toFixed(1) + 'px,' + (p.y - b.y).toFixed(1) + 'px) scale(' + Math.max(0.01, p.w / b.w).toFixed(4) + ',' + Math.max(0.01, p.h / b.h).toFixed(4) + ')'; }
  function part(b, p, f) { return onto(b, { x: b.x + (p.x - b.x) * f, y: b.y + (p.y - b.y) * f, w: b.w + (p.w - b.w) * f, h: b.h + (p.h - b.h) * f }); }
  function over(b, k) { return 'translate(' + (-(k - 1) * b.w / 2).toFixed(1) + 'px,' + (-(k - 1) * b.h / 2).toFixed(1) + 'px) scale(' + k + ')'; }
  /* THE POP: out of the glass on a fast-out curve, 2% over, settle; and back in, accelerating, fading on its last third */
  /* the box between the phone's glass (f 0) and the screen's own (f 1) that covers that share of the way in AREA: a screen that grows by
     even shares of the glass never jumps a third of it in one frame (MEASURED by THE UI MORPHS EVERYWHERE on the shop's sheet, 89% of the
     glass: the first cut's fast-out curve put 55% of the glass in one drawn frame) */
  function byArea(b, p, f) {
    var A = function (q) { return (p.w + (b.w - p.w) * q) * (p.h + (b.h - p.h) * q); }, a0 = A(0), a1 = A(1), want = a0 + (a1 - a0) * f, lo = 0, hi = 1;
    for (var i = 0; i < 24; i++) { var mid = (lo + hi) / 2; if (A(mid) < want) lo = mid; else hi = mid; }
    return part(b, p, 1 - (lo + hi) / 2);
  }
  /* THE POP. In: the screen wakes in the phone's glass first (HOLD, the anticipation: two or three frames, and the frame that lays the
     screen's own layer falls there, never in the travel), springs out by even shares of the glass (a little faster first), 2% over, settles.
     Out: it accelerates back by even shares into the glass, fading over its last third. */
  var HOLD = 45;
  function keys(dir, b, p, red, ms) {
    if (red) return dir === 'in' ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }];
    var h = Math.min(0.2, HOLD * SLOW / Math.max(1, ms || 250));
    if (dir === 'in') {
      var out = [{ offset: 0, transform: onto(b, p), opacity: .6 }, { offset: h, transform: onto(b, p), opacity: 1 }], g = 0.82 - h;
      [[.25, .27], [.5, .53], [.75, .78], [1, 1]].forEach(function (k) { out.push({ offset: +(h + g * k[0]).toFixed(4), transform: k[1] >= 1 ? 'none' : byArea(b, p, k[1]), opacity: 1 }); });
      out[out.length - 1].transform = over(b, 1.02);
      out.push({ offset: 1, transform: 'none', opacity: 1 });
      return out;
    }
    return [
      { offset: 0, transform: 'none', opacity: 1 },
      { offset: .3, transform: byArea(b, p, .8), opacity: 1 },
      { offset: .56, transform: byArea(b, p, .52), opacity: .95 },
      { offset: .8, transform: byArea(b, p, .22), opacity: .6 },
      { offset: 1, transform: onto(b, p), opacity: 0 }];
  }
  /* ONE quiet tracking band rolling through the screen as it moves. MEASURED (THE PHONE IS THE DOOR's L2, a building's sheet sideways):
     the first cut put the band in a see-through wrapper the size of the screen making the screen's move, and that second full-screen
     layer cost a 67 ms frame against the sheet's 17 ms with no move. Now the band is ONE small layer the width of the screen: it makes
     the screen's own move (the same keys) on a carrier with no height (its layer is only the band it carries) and the band rolls inside
     it on its own animation (both the compositor's: an ADDED roll measured spikes of 50 and 83 ms, the main thread's), so it is only
     ever inside the screen and nothing the size of the glass is laid for it */
  function band(B, P, dir, ms, red) {
    if (red || TAKE === 'B' || !B || B.w < 8 || B.h < 8) return null;
    var hard = TAKE === 'C', bh = Math.max(10, Math.min(46, B.h * 0.075)) * (hard ? 1.8 : 1), u = noise(), as = [];
    /* the carrier: the screen's width, NO height (so its layer is only what it carries), making the screen's own move */
    var w = div('bp-w', 'left:' + B.x.toFixed(1) + 'px;top:' + B.y.toFixed(1) + 'px;width:' + B.w.toFixed(1) + 'px;height:0');
    try { as.push(w.animate(keys(dir, B, P, false, ms).map(function (k) { var o = {}; for (var x in k) if (x !== 'opacity') o[x] = k[x]; return o; }), { duration: ms, fill: 'both' })); } catch (e) {}
    var mk = function (h, extra, y0, y1, dx) {
      var b = div('bp-b', 'height:' + h.toFixed(1) + 'px;' + (extra || '') + (u ? 'background-image:url(' + u + ');background-size:64px ' + Math.max(8, h).toFixed(0) + 'px;' : 'background:rgba(214,210,198,.6);'), w);
      try { as.push(b.animate([{ transform: 'translate(0,' + y0.toFixed(1) + 'px)' }, { transform: 'translate(' + dx + 'px,' + ((y0 + y1) / 2).toFixed(1) + 'px)', offset: .5 }, { transform: 'translate(0,' + y1.toFixed(1) + 'px)' }], { duration: ms, easing: 'linear', fill: 'both' })); } catch (e) {}
    };
    mk(bh, hard ? 'opacity:.52;box-shadow:-4px -1px 0 rgba(255,46,36,.6),4px 1px 0 rgba(36,214,255,.55);' : '', dir === 'in' ? -bh : B.h, dir === 'in' ? B.h : -bh, 3);
    if (hard) mk(bh * 0.4, 'opacity:.3;', dir === 'in' ? -bh * 2.2 : B.h + bh, dir === 'in' ? B.h - bh : -bh * 1.5, -4);
    return { el: w, anims: as };
  }
  /* a plate: the screen's stand-in when the screen is not drawn yet (open) or already gone (close): the tape's black, its picture graded
     like a worn tape, the scan lines, the place's name in the tape's letters */
  function plate(B, o) {
    var p = div('bp-p', 'left:' + B.x.toFixed(1) + 'px;top:' + B.y.toFixed(1) + 'px;width:' + B.w.toFixed(1) + 'px;height:' + B.h.toFixed(1) + 'px');
    if (o.id) p.setAttribute('data-for', o.id);   /* the screen it stands in for (a recorder counts it as that screen) */
    var pic = typeof o.picture === 'function' ? (function () { try { return o.picture(); } catch (e) { return null; } })() : o.picture;
    if (pic && pic.tagName === 'CANVAS') p.appendChild(pic);
    div('bp-s', '', p);
    if (o.label && !o.out) { var l = div('bp-l', '', p); l.textContent = '▶ PLAY  ' + String(o.label).toUpperCase(); }
    return p;
  }

  /* ---------------------------------------------------------------- the moves */
  var LIVE = [], LOG = [], SEQ = 0, RAF = 0;
  var KEYS = ['transform', 'transform-origin', 'transition', 'opacity', 'pointer-events', 'will-change', 'display', 'visibility', 'content-visibility', 'animation'];
  function save(el) { var s = {}; KEYS.forEach(function (k) { s[k] = [el.style.getPropertyValue(k), el.style.getPropertyPriority(k)]; }); return s; }
  function put(m, k, v) { try { m.el.style.setProperty(k, v, 'important'); m.mine[k] = v; } catch (e) {} }
  /* the screen goes back to its own styles with no transition between (a slide from the last pose to its place is the very pop this
     stops); the owner's own transition comes back two frames later; a style the owner wrote over ours while it moved is his */
  function restore(m) {
    var el = m.el, s = m.saved; if (!el || !s) return; m.saved = null;
    KEYS.forEach(function (k) { if (k === 'transition' || m.mine[k] === undefined) return; if (el.style.getPropertyPriority(k) !== 'important') return; if (s[k][0]) el.style.setProperty(k, s[k][0], s[k][1]); else el.style.removeProperty(k); });
    try { el.style.setProperty('transition', 'none', 'important'); el.ownerDocument.defaultView.getComputedStyle(el).transform; } catch (e) {}
    var w = el.ownerDocument.defaultView, tr = s.transition;
    w.requestAnimationFrame(function () { w.requestAnimationFrame(function () { if (el.__bpopMove) return; if (tr && tr[0]) el.style.setProperty('transition', tr[0], tr[1]); else el.style.removeProperty('transition'); }); });
  }
  function begin(o, dir, how) {
    var t0 = now(), red = reduced(), P = phone(), pl = plan(t0, dir === 'in' ? IN_MIN : OUT_MIN);
    if (red) pl.ms = Math.min(pl.ms, 140 * SLOW);
    var m = { n: ++SEQ, id: o.id || ('pop' + SEQ), dir: dir, how: how, o: o, t0: t0, P: P, plan: pl, red: red, anims: [], frames: 0, last: 0, worst: 0, done: false, mine: {} };
    m.row = { n: m.n, id: m.id, dir: dir, how: how, from: 'phone', at: [Math.round(P.x + P.w / 2), Math.round(P.y + P.h / 2)], phone: [P.x, P.y, P.w, P.h].map(Math.round), seen: P.seen,
      t0: Math.round(t0), planned: Math.round(pl.ms), land: Math.round(pl.land), grid: pl.grid, beat0: pl.e, clock: pl.src, reduced: red };
    return m;
  }
  function start(m) {
    LIVE.slice().forEach(function (x) { if (x !== m && !x.done && ((m.el && x.el === m.el) || (x.id === m.id && x.how === 'plate' && m.dir === 'out'))) end(x, true); });   /* one screen, one move */
    LIVE.push(m); LOG.push(m.row); if (LOG.length > 300) LOG.splice(0, LOG.length - 300);
    armAll();
    if (!RAF) RAF = W.requestAnimationFrame(frame);
    return m;
  }
  function frame() {
    RAF = 0; var t = now();
    LIVE.slice().forEach(function (m) {
      m.frames++; if (m.last) m.worst = Math.max(m.worst, t - m.last); m.last = t;
      /* the pop itself (the screen, or its plate, out of or into the glass) has landed: its own time, apart from any wait for a drawing,
         read off the animation's own clock (its start on the glass plus its length: what the compositor shows, however late this page's
         own frames come) */
      if (m.pending) {
        var ok0 = false; try { ok0 = !!m.o.ready(); } catch (e) { ok0 = true; }
        if (!ok0 && t - m.t0 < (m.o.waitMs || READY_MAX)) return;
        m.pending = false; m.row.waitedReady = Math.round(t - m.t0); m.t0 = t;   /* the pop's own clock starts here; its row keeps the door's time */
        m.plan = plan(t, IN_MIN); m.row.planned = Math.round(m.plan.ms); m.row.land = Math.round(m.plan.land); m.row.beat0 = m.plan.e;
        try { var s0 = m.saved.opacity; if (s0 && s0[0]) m.el.style.setProperty('opacity', s0[0], s0[1]); else m.el.style.removeProperty('opacity'); delete m.mine.opacity; } catch (e) {}
        play(m, m.el, m.B, 'in', m.docBox, downTo(m.doc, m.P)); return;
      }
      fit(m, t);
      landed(m, t);
      if (m.waiting && m.row.popMs == null) return;   /* the plate lands before the screen locks in under it: never a jump */
      if (m.waiting) { var ok = false; try { ok = !!m.o.ready(); } catch (e) { ok = true; } if (ok || t - m.t0 > (m.o.waitMs || READY_MAX)) lockIn(m, t); return; }
      if (m.frozen) { if (t - m.frozen > 2000) end(m, true); return; }   /* his finger is on it (never held past two seconds) */
      if (!m.anims.length || m.anims.every(function (a) { return a.playState === 'finished' || a.playState === 'idle'; }) || t > m.t0 + m.plan.ms + 2500) end(m, false);
    });
    if (LIVE.length) RAF = W.requestAnimationFrame(frame);
  }
  /* A SCREEN'S OWN FIRST PAINT IS NOT THE POP'S TIME TO SPEND: the move starts on the glass when the page draws its first frame after the
     door (the camp's page laid out, the crew screen's frame put up: 100 to 200 ms here, more on a phone). On that first frame, a move
     that would now land past the ceiling is made shorter so it still lands by it (never under 120 ms of motion); at its first frame its
     progress is nothing, so nothing jumps */
  /* the animation's own clock, in the epoch: when its first frame went to the glass (startTime, set by the frame that drew it) */
  function startOf(a) {
    try { if (!a || a.startTime == null) return null; var tg = a.effect && a.effect.target, w = tg && tg.ownerDocument && tg.ownerDocument.defaultView; return (w ? w.performance.timeOrigin : performance.timeOrigin) + a.startTime; } catch (e) { return null; }
  }
  function fit(m, t) {
    var a = m.anims[0], st = startOf(a); if (m.fitted || st == null) return; m.fitted = true;
    try {
      var started = st - m.t0, lim = CEIL * SLOW; m.row.started = Math.round(started);
      if (started + m.plan.ms <= lim + 1 || lim - started < 120 * SLOW) return;
      var d = lim - started; m.anims.forEach(function (x) { try { if (x.effect && x.effect.getTiming().duration === m.plan.ms) x.effect.updateTiming({ duration: d }); } catch (e) {} });
      m.row.fitted = Math.round(d); m.row.land = Math.round(m.t0 + started + d); m.plan = { ms: d, land: m.t0 + started + d, grid: m.plan.grid, src: m.plan.src };
    } catch (e) {}
  }
  /* the pop on the glass: from the door to its last frame, by the animation's own start and length (what the compositor shows, however
     late this page's own frames come); a page's own work before the first frame is in 'started' */
  function landed(m, t) {
    var a = m.anims[0]; if (!a || m.row.popMs != null) return;
    if (a.playState !== 'finished' && !m.done) return;
    var st = startOf(a), dur = m.plan.ms;
    if (st == null) { m.row.popMs = Math.round(t - m.t0); return; }
    if (m.row.started == null) m.row.started = Math.round(st - m.t0);
    m.row.popMs = Math.max(0, Math.round(Math.min(t, st + dur) - m.t0));
    if (LASTTAP && LASTTAP < m.t0 && m.t0 - LASTTAP < 1500) m.row.fromTap = Math.round(Math.min(t, st + dur) - LASTTAP);
  }
  function play(m, target, B, dir, docBox, docP) {
    var red = m.red, ms = m.plan.ms;
    try { m.anims.push(target.animate(keys(dir, docBox, docP, red, ms), { duration: ms, fill: 'both' })); m.row.hold = dir === 'in' && !red ? Math.round(Math.min(0.2 * ms, HOLD * SLOW)) : 0; } catch (e) { m.row.err = 'no animate: ' + String(e && e.message || e).slice(0, 60); }
    var bd = band(B, m.P, dir, ms, red); if (bd) { m.band = bd.el; m.anims = m.anims.concat(bd.anims); }
    if (dir === 'in') tick(m.P, true);
    else m.tickAt = setTimeout(function () { tick(phone(), false); }, Math.max(0, ms - 40));
  }
  /* the real screen locks in under the plate the moment it is drawn (the tape catching its tracking) */
  function lockIn(m, t) {
    m.waiting = false; m.row.waitedReady = Math.round(t - m.t0);
    if (m.el && m.saved) { var s = m.saved.opacity; try { if (s && s[0]) m.el.style.setProperty('opacity', s[0], s[1]); else m.el.style.removeProperty('opacity'); delete m.mine.opacity; } catch (e) {} }
    var pl = m.plateEl; if (pl) { try { var a = pl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: m.red ? 80 : 180, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });   /* SMOOTH TWO (rule 662(f)): the plate gives way to the drawn town in one glide, never three held poses */ m.anims.push(a); } catch (e) { gone(pl); m.plateEl = null; } }
    if (!m.red && m.B) { var bd = band(m.B, m.B, 'in', 160, false); if (bd) { if (m.band) gone(m.band); m.band = bd.el; m.anims = m.anims.concat(bd.anims); } }
  }
  function end(m, skipped) {
    if (m.done) return; m.done = true;
    var i = LIVE.indexOf(m); if (i >= 0) LIVE.splice(i, 1);
    if (!skipped) landed(m, now());
    if (m.waiting) { m.waiting = false; lockIn(m, now()); }
    try { clearTimeout(m.tickAt); } catch (e) {}
    m.anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    if (m.el) { try { m.el.__bpopMove = null; } catch (e) {} restore(m); }
    if (m.band) gone(m.band); if (m.plateEl) gone(m.plateEl);
    var t = now();
    if (m.row.popMs == null && !skipped) landed(m, t);
    m.row.t1 = Math.round(t); m.row.ms = Math.round(t - m.t0); if (m.row.popMs == null) m.row.popMs = m.row.ms; m.row.skipped = !!skipped; m.row.frames = m.frames; m.row.worst = Math.round(m.worst);
    if (m.dir === 'out' && (skipped || m.red)) tick(m.P, false);
    if (m.o.onEnd) { try { m.o.onEnd(!!skipped, m.row); } catch (e) {} }
  }
  /* OUT OF THE PHONE */
  function open(o) {
    o = o || {}; var el = o.el;
    if (!isEl(el) || !el.isConnected || typeof el.animate !== 'function') { if (o.onEnd) try { o.onEnd(true, null); } catch (e) {} return null; }
    LIVE.filter(function (x) { return x.el === el && !x.done; }).forEach(function (x) { end(x, true); });
    var doc = el.ownerDocument, m = begin(o, 'in', 'real'); m.el = el; m.saved = save(el); el.__bpopMove = m;
    put(m, 'transition', 'none'); put(m, 'animation', 'none'); put(m, 'transform-origin', '0 0'); put(m, 'will-change', 'transform, opacity');
    var b = restBox(el); if (!(b.w > 1) || !(b.h > 1)) { end(m, true); return null; }
    var B = upFrom(doc, b); m.B = B; m.row.box = [B.x, B.y, B.w, B.h].map(Math.round);
    var notYet = false; if (o.ready) { try { notYet = !o.ready(); } catch (e) { notYet = false; } }
    if (notYet && o.waitFirst) {
      /* WAIT FIRST (the fight's end: no tap to answer, and the fight's own board stays on the glass): the screen is laid unseen until it is
         drawn, then it pops out of the phone itself, in calm frames, never during the heaviest frames of the change */
      m.pending = true; m.row.how = 'real'; put(m, 'opacity', '0'); m.docBox = b; m.doc = doc;
      return start(m);
    }
    if (notYet) {
      /* the screen is laid at its place (it takes a finger) and unseen; its plate pops out of the phone on the same clock */
      m.how = m.row.how = 'plate'; m.waiting = true; put(m, 'opacity', '0');
      var pl = plate(B, { id: m.id, picture: o.picture, label: o.label }); m.plateEl = pl; play(m, pl, B, 'in', { x: B.x, y: B.y, w: B.w, h: B.h }, m.P);
    } else play(m, el, B, 'in', b, downTo(doc, m.P));
    return start(m);
  }
  /* BACK INTO THE PHONE */
  function close(o) {
    o = o || {}; var el = o.el, m;
    var held = isEl(el) && el.isConnected && typeof el.animate === 'function' && (o.keep || o.held);
    if (held) {
      LIVE.filter(function (x) { return x.el === el && !x.done; }).forEach(function (x) { end(x, true); });
      var doc = el.ownerDocument; m = begin(o, 'out', 'real'); m.el = el; m.saved = save(el); el.__bpopMove = m;
      put(m, 'transition', 'none'); put(m, 'animation', 'none'); put(m, 'transform-origin', '0 0'); put(m, 'will-change', 'transform, opacity'); put(m, 'pointer-events', 'none');
      if (o.keep) { try { o.keep(el, function (k, v) { put(m, k, v); }); } catch (e) {} }
      var b = restBox(el); if (!(b.w > 1) || !(b.h > 1)) { end(m, true); return null; }
      var B = upFrom(doc, b); m.B = B; m.row.box = [B.x, B.y, B.w, B.h].map(Math.round);
      play(m, el, B, 'out', b, downTo(doc, m.P));
      return start(m);
    }
    /* the screen is already gone: its plate goes back into the phone */
    var B2 = o.box || (isEl(el) && el.isConnected ? (function () { var q = restBox(el); return upFrom(el.ownerDocument, q); })() : null) || { x: 0, y: 0, w: W.innerWidth, h: W.innerHeight };
    m = begin(o, 'out', 'plate'); m.B = B2; m.row.box = [B2.x, B2.y, B2.w, B2.h].map(Math.round);
    var pl = plate(B2, { id: m.id, picture: o.picture, out: true }); m.plateEl = pl;
    if (o.remove) {
      try { o.remove(); } catch (e) {}
      /* the owner's close took the thread (the map drawn again under LEAVE, 100 ms here, four times that on a phone): the move is planned
         from now, landing on the grid no later than CEIL after the tap when the stall leaves room, never shorter than 120 ms of motion */
      var tn = now(), st = tn - m.t0; if (st > 16) { m.row.stall = Math.round(st); var p2 = plan(tn, Math.max(120, OUT_MIN - st)); if (p2.land - m.t0 > CEIL && CEIL - st >= 120) p2.ms = (CEIL - st) * SLOW; m.plan = { ms: p2.ms, land: tn + p2.ms, grid: p2.grid, src: p2.src }; m.row.planned = Math.round(p2.ms); m.row.land = Math.round(tn + p2.ms); m.row.beat0 = p2.e; }
    }
    play(m, pl, B2, 'out', { x: B2.x, y: B2.y, w: B2.w, h: B2.h }, m.P);
    return start(m);
  }
  /* the tape alone over the glass, for a door that keeps its own move (the fight's zoom down, his ruling): the glass ticks and one band
     rolls once down the whole glass, so every change in the game carries the one signature */
  function tape(o) {
    o = o || {}; if (reduced()) return null;
    var P = phone(), B = { x: 0, y: 0, w: W.innerWidth, h: W.innerHeight }, ms = plan(now(), IN_MIN).ms;
    tick(P, true);
    var bd = band(B, B, 'in', ms, false); if (!bd) return null;
    var row = { n: ++SEQ, id: o.id || 'tape', dir: 'tape', how: 'tape', from: 'phone', at: [Math.round(P.x + P.w / 2), Math.round(P.y + P.h / 2)], t0: Math.round(now()), planned: Math.round(ms) };
    LOG.push(row);
    setTimeout(function () { gone(bd.el); row.ms = Math.round(now() - row.t0); }, ms + 30);
    return row;
  }
  function finishAll(why) {
    LIVE.slice().forEach(function (m) {
      if (m.waiting) {   /* not drawn yet: the plate lands where it is going, and keeps waiting for the screen */
        m.anims.forEach(function (a) { try { a.finish(); } catch (e) {} }); m.row.tapped = 1; return; }
      end(m, true);
    });
  }

  /* ---------------------------------------------------------------- THE STOP CORD: every page, before anything in it sees the tap */
  /* A FINGER HOLDS IT (the press and the lift land on the same button, on a phone and with a mouse): a screen coming in that a finger
     goes down on holds its pose until the tap is through (its click, or 60 ms after the lift when the page swallows the click), then lands;
     a screen going away takes no finger and lands at once; a plate still waiting for its screen lands where it is going */
  function hold(m) { if (m.frozen || m.done) return; m.frozen = now(); m.row.frozen = 1; m.anims.forEach(function (a) { try { a.pause(); } catch (e) {} }); }
  function letGo(minMs) { LIVE.slice().forEach(function (m) { if (m.frozen && now() - m.frozen >= (minMs || 0)) end(m, true); }); }
  function armDoc(doc) {
    try {
      if (!doc || doc.__bpopArmed) return; doc.__bpopArmed = true;
      var hit = function (e) { if (e.type === 'pointerdown') LASTTAP = now(); if (!LIVE.length) return; var tg = e.target; TAPS.push({ t: Math.round(now()), ids: LIVE.map(function (m) { return m.id + ':' + m.dir; }), landed: tg && tg.id ? '#' + tg.id : (tg && tg.tagName ? tg.tagName.toLowerCase() : '?'), type: e.type,
          onScreen: LIVE.some(function (m) { try { return !!(m.el && tg && (m.el === tg || m.el.contains(tg))); } catch (x) { return false; } }) }); if (TAPS.length > 100) TAPS.splice(0, TAPS.length - 100);
        if (e.type !== 'pointerdown') { finishAll('key'); return; }
        LIVE.slice().forEach(function (m) {
          if (m.pending) return;   /* not out yet: nothing of it is on the glass to hold */
          if (m.waiting) { m.anims.forEach(function (a) { try { a.finish(); } catch (x) {} }); m.row.tapped = 1; return; }
          if (m.dir === 'in' && !m.red) hold(m); else end(m, true);
        }); };
      doc.addEventListener('pointerdown', hit, true);
      doc.addEventListener('keydown', hit, true);
      doc.addEventListener('click', function () { setTimeout(function () { letGo(0); }, 0); }, true);
      doc.addEventListener('pointercancel', function () { setTimeout(function () { letGo(0); }, 0); }, true);
      doc.addEventListener('pointerup', function () { setTimeout(function () { letGo(0); }, 60); }, true);   /* a page that swallows the click (a card's own touch handling) never keeps it held past the lift */
    } catch (e) {}
  }
  var TAPS = [], LASTTAP = 0;
  function armAll() {
    var visit = function (w, d) { if (d > 5) return; try { if (!w.document) return; armDoc(w.document); } catch (e) { return; } try { for (var i = 0; i < w.frames.length; i++) visit(w.frames[i], d + 1); } catch (e) {} };
    visit(W, 0);
  }
  setInterval(armAll, 700);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', armAll); else armAll();

  W.BohemiaPop = {
    version: '12/12 transitions one',
    open: open, close: close, tape: tape, phone: phone, finish: finishAll,
    on: function () { try { return !W.__POP_OFF; } catch (e) { return true; } },
    busy: function () { return LIVE.length; },
    live: function () { return LIVE.map(function (m) { return { id: m.id, dir: m.dir, how: m.how, waiting: !!(m.waiting || m.pending) }; }); },   /* SMOOTH TWO: a real screen held back for its drawing is waiting too */
    log: LOG, taps: TAPS,
    budget: { inMin: IN_MIN, outMin: OUT_MIN, ceiling: CEIL, under: 500 },
    clock: function () { var g = beat(); return { src: g.src, beatMs: g.bm, gridMs: g.bm / 4 }; },
    /* FOR THE CAMERA ONLY: a tool that photographs a pop mid-flight slows it by this factor; the game never sets it, the gate checks at 1 */
    slowly: function (k) { SLOW = Math.max(1, +k || 1); return SLOW; },
    /* the look's take (his VOTE card): 'A' the quiet band (worn), 'B' no band, 'C' the harder roll; kept on this phone */
    take: function (x) { if (/^[ABC]$/.test(x || '')) { TAKE = x; try { localStorage.setItem('bohemia.pop.take', x); } catch (e) {} } return TAKE; }
  };
})();
