/* BOHEMIA -- THE GLASS'S RATE: EVERY MOVE BETWEEN TWO THINGS AT 60, EVERY COUNTER ROLLS, NOTHING WAITS ON THE GLASS
   (SMOOTH TWO, 12/15/26; VAMILY rule 662(f)(g), ask rows 1227 and 1228; builds on rules 400(d), 529(a) and 609)

   PAOLO 12/15: 'from the way texts loads on screen to the numbers going up on my battery count to movement to combat i want this shit
   to feel like 60 fps this shit is wayy to choppy man!!!' and 'AND ESPECIALLY THE TRANISITONS FROM ONE THING TO ANOTHER NO MATTER
   WHAT... ITS FEELING SO FUCKING CHOPPYY!!!!! STORE TRANSITIONS AND UI TRANSITIONS CHOPPY ASF!!!'

   MEASURED FIRST (tools/bohemia_smooth_two_measure.js, his late save, every frame's time and the browser's own recording of the glass;
   records/BOHEMIA_SMOOTH_TWO_EVERY_TRANSITION_AT_SIXTY_12_15_26.md):
   - THE STEPS WERE ON PURPOSE. The phone's pages, its rise and sink, the town's sheet fading its signs, the plate's lock-in, the feed's
     posts, the bar's tape tear: each a CSS or Web Animation with steps() (rule 115(d)'s stop-motion, six poses a second). At any frame
     rate they were a slideshow. Rule 662 amends 115(d) for everything on the glass.
   - THE MOVE SHARED ITS FRAMES. While a shop's sheet grew, the phone's 200 ms tick dealt the whole town's board again (townRound, 120 to
     180 ms here), the job planner ran its slices and the town drew its crowd under the sheet: the tap waited 350 ms and the move drew 5
     frames.
   - THE TOWN CAME IN BLANK. The door called a town 'ready' when its NAME was up; its picture landed 0.6 to 1 s later, so he saw a dark
     screen, then the town. The first town of a game also loaded its whole page (250 files) at his tap: a plate held 2 to 3 s.

   WHAT THIS FILE DOES (one copy in the top page, like BohemiaPop; every same-origin frame is adopted from here):
   1. STEPS TO GLIDES. A one-shot move or fade drawn with steps() (a CSS animation or transition, a Web Animation) is drawn at the glass's
      rate instead: a pose list (three keyframes or more) is joined straight through its poses, so every pose still lands on its beat;
      two keyframes ease out. What is left stepped on purpose: a loop (a blinking REC dot, a lamp on the beat, a reel of digits) and a
      sprite strip (a background or a content stepping through frames). window.__GLASS_STEPS = true: the steps as they were (the
      gate's planted fail).
   2. A SCREEN MOVING OWNS THE FRAME. BohemiaGlass.quiet(who) says whether a page's own heavy work should hold this frame while a screen
      moves (BohemiaPop's moves, MOTION's): the town's own drawing under a sheet or a screen coming over it, the phone's tick, the job
      planner. Each asks it in one marked line in its own file; a hold never lasts past MAX_HOLD, and a screen still being drawn (the town
      coming in) never holds itself. window.__GLASS_SHARES = true: nobody holds (the old way).
   3. COUNTERS ROLL. BohemiaGlass.roll(root) rolls every whole number in the bar's counts (batteries, food, water, meds, rounds, the
      FOLLOWERS) from what was on the glass to the new number at the glass's rate (about a third of a second, eased), so a buy or a pay
      never jumps; the clock's minutes run between two paints the same way. window.__GLASS_JUMPS = true: the numbers jump (the old way).
   4. THE NEXT SCREEN IS READY BEFORE THE MOVE. The town's page is made the moment his first walk to a town sets out (never under a fight
      or a move) instead of at the town's door; and the town his walk is going to has its picture fetched and unpacked off the thread while he walks
      (the settlement's own BohemiaSettlement.warm), let go if he does not go in. window.__GLASS_COLD = true: nothing ahead.
   THE RECORD: BohemiaGlass.stats() { steps: {css, waapi, kept}, holds: {who: n}, rolls, warmed, made }.
   ============================================================================================================================== */
(function () {
  'use strict';
  try { if (window.top !== window && window.top.BohemiaGlass) { window.BohemiaGlass = window.top.BohemiaGlass; try { window.top.BohemiaGlass.adopt(window); } catch (e) {} return; } } catch (e) {}
  if (window.BohemiaGlass) return;
  var W = window;
  var EASE = 'cubic-bezier(.2,.7,.2,1)', MAX_HOLD = 900;
  var ST = { steps: { css: 0, waapi: 0, kept: 0, sheets: 0 }, holds: {}, rolls: 0, warmed: 0, made: 0, adopted: 0 };
  function now() { return performance.timeOrigin + performance.now(); }
  function stepsOff() { return !!W.__GLASS_STEPS; }

  /* ------------------------------------------------------------------ 1. STEPS TO GLIDES */
  var SPRITE = /background|content|object-position|mask-position|list-style/i;
  function kfSprite(kf) {
    try {
      if (Array.isArray(kf)) return kf.some(function (k) { return k && Object.keys(k).some(function (p) { return SPRITE.test(p); }); });
      if (kf && typeof kf === 'object') return Object.keys(kf).some(function (p) { return SPRITE.test(p); });
    } catch (e) {}
    return false;
  }
  function kfMany(kf) {
    try { if (Array.isArray(kf)) return kf.length > 2 || kf.some(function (k) { return k && k.offset != null; }); var n = 0; for (var p in kf) if (Array.isArray(kf[p])) n = Math.max(n, kf[p].length); return n > 2; } catch (e) { return false; }
  }
  function patchAnimate(win) {
    var EP = win.Element && win.Element.prototype; if (!EP || !EP.animate || EP.animate.__glass) return;
    var orig = EP.animate;
    var f = function (kf, opt) {
      try {
        if (!stepsOff()) {
          if (opt && typeof opt === 'object' && typeof opt.easing === 'string' && /steps\s*\(/i.test(opt.easing)) {
            if (opt.iterations === Infinity || kfSprite(kf)) ST.steps.kept++;
            else { var o2 = {}; for (var k in opt) o2[k] = opt[k]; o2.easing = kfMany(kf) ? 'linear' : EASE; opt = o2; ST.steps.waapi++; }
          }
          if (Array.isArray(kf) && kf.some(function (k) { return k && typeof k.easing === 'string' && /steps\s*\(/i.test(k.easing); }) && !kfSprite(kf) && !(opt && opt.iterations === Infinity)) {
            kf = kf.map(function (k) { if (!k || typeof k.easing !== 'string' || !/steps\s*\(/i.test(k.easing)) return k; var c = {}; for (var q in k) c[q] = k[q]; c.easing = 'linear'; return c; }); ST.steps.waapi++;
          }
        }
      } catch (e) {}
      return orig.call(this, kf, opt);
    };
    f.__glass = true; EP.animate = f;
  }
  /* split a CSS list on its top-level commas (a cubic-bezier has commas of its own) */
  function splitList(s) { var out = [], d = 0, cur = ''; for (var i = 0; i < s.length; i++) { var c = s[i]; if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += c; } if (cur.trim()) out.push(cur.trim()); return out; }
  function keyframesOf(doc) {
    var m = {};
    var walk = function (rules) { for (var i = 0; i < rules.length; i++) { var r = rules[i]; try {
      if (r.type === 7 || (r.constructor && /Keyframes/.test(r.constructor.name))) { var stops = r.cssRules.length, sprite = false; for (var j = 0; j < r.cssRules.length; j++) { var st = r.cssRules[j].style; for (var p = 0; p < st.length; p++) if (SPRITE.test(st[p])) sprite = true; } m[r.name] = { n: stops, sprite: sprite }; }
      else if (r.cssRules) walk(r.cssRules); } catch (e) {} } };
    for (var i = 0; i < doc.styleSheets.length; i++) { try { walk(doc.styleSheets[i].cssRules); } catch (e) {} }
    return m;
  }
  function sweepRules(rules, KF) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      try {
        if (r.cssRules && !(r.style)) { sweepRules(r.cssRules, KF); continue; }
        var s = r.style; if (!s) continue;
        var tt = s.transitionTimingFunction;
        if (tt && /steps\s*\(/i.test(tt)) {
          var tl = splitList(tt).map(function (x) { return /steps\s*\(/i.test(x) ? EASE : x; });
          if (!r.__glassT) r.__glassT = tt; s.setProperty('transition-timing-function', tl.join(', '), s.getPropertyPriority('transition-timing-function')); ST.steps.css++;
        }
        var at = s.animationTimingFunction;
        if (at && /steps\s*\(/i.test(at)) {
          var names = splitList(s.animationName || ''), its = splitList(s.animationIterationCount || '1'), list = splitList(at), changed = false;
          list = list.map(function (x, k) {
            if (!/steps\s*\(/i.test(x)) return x;
            var nm = names[k % Math.max(1, names.length)] || '', it = its[k % Math.max(1, its.length)] || '1', K = KF[nm];
            if (/infinite/i.test(it) || (K && K.sprite)) { ST.steps.kept++; return x; }
            changed = true; return K && K.n > 2 ? 'linear' : EASE;
          });
          if (changed) { if (!r.__glassA) r.__glassA = at; s.setProperty('animation-timing-function', list.join(', '), s.getPropertyPriority('animation-timing-function')); ST.steps.css++; }
        }
      } catch (e) {}
    }
  }
  var SWEPT = typeof WeakSet === 'function' ? new WeakSet() : null;
  function sweepDoc(doc) {
    if (!doc || stepsOff()) return;
    var KF = null;
    for (var i = 0; i < doc.styleSheets.length; i++) {
      var sh = doc.styleSheets[i], n = 0; try { n = sh.cssRules.length; } catch (e) { continue; }
      if (SWEPT && SWEPT.has(sh) && sh.__glassN === n) continue;
      if (!KF) KF = keyframesOf(doc);
      try { sweepRules(sh.cssRules, KF); } catch (e) {}
      if (SWEPT) SWEPT.add(sh); sh.__glassN = n; ST.steps.sheets++;
    }
  }
  /* the steps put back (the planted fail turned on after a sweep, and the gate's before) */
  function unsweepDoc(doc) {
    var walk = function (rules) { for (var i = 0; i < rules.length; i++) { var r = rules[i]; try { if (r.cssRules && !r.style) { walk(r.cssRules); continue; }
      if (r.__glassT) { r.style.setProperty('transition-timing-function', r.__glassT); r.__glassT = null; } if (r.__glassA) { r.style.setProperty('animation-timing-function', r.__glassA); r.__glassA = null; } } catch (e) {} } };
    for (var i = 0; i < doc.styleSheets.length; i++) { try { walk(doc.styleSheets[i].cssRules); if (SWEPT) SWEPT.delete(doc.styleSheets[i]); } catch (e) {} }
  }
  var ADOPTED = typeof WeakSet === 'function' ? new WeakSet() : null;
  function adopt(win) {
    try {
      if (!win || !win.document || (ADOPTED && ADOPTED.has(win.document))) return;   /* by its DOCUMENT: a frame's window outlives the page it loads */
      var doc = win.document; if (ADOPTED) ADOPTED.add(doc); ST.adopted++;
      patchAnimate(win);
      var go = function () { try { sweepDoc(doc); } catch (e) {} };
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', go); go();
      win.addEventListener('load', go);
      if (win.MutationObserver) {
        var pend = false, mo = new win.MutationObserver(function (list) {
          if (pend) return; var hit = false;
          for (var i = 0; i < list.length && !hit; i++) { var t = list[i].target; if (t && (t.nodeName === 'STYLE' || t.nodeName === 'HEAD' || (t.parentNode && t.parentNode.nodeName === 'STYLE'))) hit = true; var a = list[i].addedNodes; for (var j = 0; a && j < a.length && !hit; j++) if (a[j].nodeName === 'STYLE' || a[j].nodeName === 'LINK') hit = true; }
          if (!hit) return; pend = true; win.setTimeout(function () { pend = false; go(); }, 0);
        });
        var arm = function () { try { mo.observe(doc.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {} };
        if (doc.documentElement) arm();
      }
    } catch (e) {}
  }
  function frames(win, out) { out = out || []; try { for (var i = 0; i < win.frames.length; i++) { var f = win.frames[i]; try { if (f.document) { out.push(f); frames(f, out); } } catch (e) {} } } catch (e) {} return out; }
  function adoptAll() { adopt(W); heard(W); frames(W).forEach(function (f) { adopt(f); heard(f); }); }

  /* ------------------------------------------------------------------ 2. A SCREEN MOVING OWNS THE FRAME */
  function moves() {
    var out = [];
    try { var P = W.BohemiaPop; if (P && P.live) out = out.concat(P.live()); } catch (e) {}
    try { var M = W.BohemiaMotion; if (M && M.busy && M.busy()) out.push({ id: 'motion', dir: 'in', how: 'motion' }); } catch (e) {}
    return out;
  }
  var HOLD = {};
  /* who: 'town' (the settlement's drawing), 'phone' (its tick), 'plans' (the job planner), 'map' (the map's idle drawing) */
  function quiet(who) {
    if (W.__GLASS_SHARES) return false;
    var L = moves(), t = now();
    /* the town (or the camp) still being drawn under its plate: nobody sees it, it draws four times a second (enough to have its picture
       laid when it locks in), and the rest of the page's thread goes to making it (MEASURED: its crowd drawn every frame under the plate,
       1.3 s of the 4.6 s after a town's door) */
    if (who === 'town' && L.some(function (m) { return (m.id === 'town' || m.id === 'camp') && m.waiting; })) {
      if (t - (HOLD.townDrew || 0) >= 250) { HOLD.townDrew = t; return false; }
      ST.holds.under = (ST.holds.under | 0) + 1; return true;
    }
    var mine = L.filter(function (m) {
      if (m.waiting) return who === 'map' || who === 'plans';   /* a screen still being drawn: only what is under it holds */
      if (who === 'town') return m.id !== 'town' && m.id !== 'camp';   /* the town never holds its own coming in */
      return true;
    });
    if (!mine.length) { HOLD[who] = 0; return false; }
    if (!HOLD[who]) HOLD[who] = t;
    if (t - HOLD[who] > MAX_HOLD) return false;   /* never held past MAX_HOLD: a stuck move does not freeze the game */
    ST.holds[who] = (ST.holds[who] | 0) + 1;
    return true;
  }

  /* ------------------------------------------------------------------ 3. COUNTERS ROLL */
  var ROLL_MS = 340;
  function ease(u) { return 1 - Math.pow(1 - u, 3); }
  function numOf(s) { if (typeof s !== 'string') return null; var t = s.trim(); if (!/^-?\d{1,3}([,.   ]?\d{3})*$|^-?\d+$/.test(t)) return null; return parseInt(t.replace(/[^\d-]/g, ''), 10); }
  function fmtLike(n, like) { var sep = (/\d([,.   ])\d{3}/.exec(like) || [])[1]; var s = String(Math.abs(n)); if (sep) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, sep); return (n < 0 ? '-' : '') + s; }
  var ROLLS = {};   /* key -> { from, to, shown, t0, like } */
  var RAF = 0;
  function rollFrame() {
    RAF = 0; var t = now(), any = false;
    for (var k in ROLLS) {
      var r = ROLLS[k], u = Math.min(1, (t - r.t0) / ROLL_MS), v = Math.round(r.from + (r.to - r.from) * ease(u));
      r.shown = v; var el = r.el;
      if (el && el.isConnected) { var tx = fmtLike(v, r.like); if (el.firstChild && el.firstChild.nodeType === 3 && el.childNodes.length === 1) { if (el.firstChild.nodeValue !== tx) el.firstChild.nodeValue = tx; } else if (el.textContent !== tx) el.textContent = tx; el.__glassShown = tx; }
      if (u >= 1) { if (el && el.isConnected) { var fin = r.like; if (el.textContent !== fin) el.textContent = fin; el.__glassShown = null; } delete ROLLS[k]; } else any = true;
    }
    if (any) RAF = W.requestAnimationFrame(rollFrame);
  }
  /* roll(root, sel): every element under root matching sel (default: the bar's counts) whose text is a whole number rolls from what
     the glass last showed for its key to its new text. Called right after the page wrote the new text (the bar's hudLay). */
  var LAST = {};
  function roll(root, sel) {
    if (!root || W.__GLASS_JUMPS) return 0;
    var els = root.querySelectorAll(sel || '[data-f] > b'), n = 0, t = now();
    for (var i = 0; i < els.length; i++) {
      var el = els[i], host = el.parentElement, key = (root.id || 'r') + ':' + (host && host.getAttribute('data-f') || i), tx = el.textContent, to = numOf(tx);
      if (host && host.classList && host.classList.contains('counting')) { delete ROLLS[key]; delete LAST[key]; el.__glassShown = null; continue; }   /* the bar's own count (its ticks on the beat) runs its figure itself */
      /* the text on it is the roll's own in-between number (the page laid the bar again with nothing new): the roll goes on to its end */
      if (el.__glassShown != null && tx === el.__glassShown) { if (ROLLS[key]) ROLLS[key].el = el; continue; }
      if (to == null) { delete LAST[key]; continue; }
      var live = ROLLS[key], was = live ? live.shown : LAST[key];
      LAST[key] = to;
      if (live && live.to === to) { live.el = el; live.like = tx; el.textContent = fmtLike(live.shown, tx); el.__glassShown = el.textContent; continue; }   /* the bar laid again mid-roll: the roll goes on */
      if (was == null || was === to) { if (live) delete ROLLS[key]; el.__glassShown = null; continue; }
      if (Math.abs(to - was) > 5e6) continue;
      ROLLS[key] = { from: was, to: to, shown: was, t0: t, like: tx, el: el }; el.textContent = fmtLike(was, tx); el.__glassShown = el.textContent; n++; ST.rolls++;
    }
    if (n && !RAF) RAF = W.requestAnimationFrame(rollFrame);
    else if (!RAF && Object.keys(ROLLS).length) RAF = W.requestAnimationFrame(rollFrame);
    return n;
  }
  function rolling() { return Object.keys(ROLLS).length; }

  /* ------------------------------------------------------------------ 4. THE NEXT SCREEN IS READY BEFORE THE MOVE */
  function cityWin() { try { var f = W.document.getElementById('cityFrame') || W.document.querySelector('iframe[src*="CITY_WORLD"]'); return f && f.contentWindow; } catch (e) { return null; } }
  var AHEAD = { framed: false, warmFor: null, warmAt: 0, firstSeen: 0, touch: 0 };
  /* his last touch anywhere (every same-origin page reports to the top): the page is made only while his hands are off */
  function heard(win) { try { if (win.__glassHeard) return; win.__glassHeard = 1; var h = function () { AHEAD.touch = now(); }; ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (n) { win.document.addEventListener(n, h, true); }); } catch (e) {} }
  function aheadTick() {
    if (W.__GLASS_COLD) return;
    var cw = cityWin(); if (!cw) return;
    try {
      var L = cw.LOOP; if (!L || !L.start || typeof cw.loopFrame !== 'function') return;
      if (!AHEAD.firstSeen) AHEAD.firstSeen = now();
      var fighting = !!L.fighting || !!W.document.body.classList.contains('nf-on');
      /* the town's page, made once, the moment his first walk to a town sets out (making it is one long piece of the page's work, about
         0.7 s here: paid while the party walks and his hands are off the glass, never at his first tap on a town's door). MEASURED: made in
         his idle seconds instead, it landed on his next tap elsewhere (the settings card, THE PHONE POPS's L5), so the walk it is. */
      var TR = cw.TRAVEL, to = TR && TR.town && TR.town.name ? TR.town : null;
      if (!L.frame && to && !fighting && !moves().length && !AHEAD.framed) {
        AHEAD.framed = true;
        W.setTimeout(function () { try { if (!cw.LOOP.frame && !cw.LOOP.fighting) { cw.loopFrame(); ST.made++; } } catch (e) {} }, 60);
      }
      /* the town his walk is going to: its picture fetched and unpacked while he walks */
      if (to && L.frame && L.ready && !fighting && AHEAD.warmFor !== to.name) {
        var sw = L.frame.contentWindow;
        if (sw && sw.BohemiaSettlement && sw.BohemiaSettlement.warm) { var ok = false; try { ok = sw.BohemiaSettlement.warm(to.name, to.tier || (cw.mapTierOf ? cw.mapTierOf(to.name) : null)); } catch (e) {} if (ok) { AHEAD.warmFor = to.name; AHEAD.warmAt = now(); ST.warmed++; } }
      }
      if (!to && AHEAD.warmFor && L.open && L.open.name === AHEAD.warmFor) AHEAD.warmFor = null;   /* he went in: the next walk warms again */
    } catch (e) {}
  }

  var G = W.BohemiaGlass = {
    adopt: adopt, sweep: function () { adoptAll(); frames(W).concat([W]).forEach(function (w) { try { sweepDoc(w.document); } catch (e) {} }); },
    unsweep: function () { frames(W).concat([W]).forEach(function (w) { try { unsweepDoc(w.document); } catch (e) {} }); },
    quiet: quiet, moves: moves, roll: roll, rolling: rolling, ease: EASE,
    stats: function () { return JSON.parse(JSON.stringify(ST)); },
    ahead: function () { return { framed: AHEAD.framed, warmFor: AHEAD.warmFor }; }
  };
  adoptAll();
  /* frames come and go (the map, a town, a fight, the crew screen): every one adopted as it lands, its styles swept as they arrive */
  W.setInterval(function () { try { adoptAll(); aheadTick(); } catch (e) {} }, 500);
  try { W.addEventListener('load', adoptAll); } catch (e) {}
})();
