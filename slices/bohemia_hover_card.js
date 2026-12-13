/* ==========================================================================
   THE CARD UNDER THE FINGER (HOVER ONE, 12/12/26; VAMILY rule 618, ask row 1086; rules 499(h), 565, 597(f), 605, 607, 615).
   Research first (rule 556): records/BOHEMIA_HOVER_ONE_THE_CARD_UNDER_THE_FINGER_12_12_26.md.

   PAOLO 12/12: 'Battle Brothers, when I'm on mouse and keyboard and I hover my mouse over one of my crew members or over a settlement,
   it will show me shit, do we have anything like that in place?' Then: 'Go'.

   ONE SMALL CARD, THE SAME EVERYWHERE. Battle Brothers first: its pointer shows a settlement, a party, a brother and an item in a
   tooltip. Ours is that tooltip in our tape: the camera's own white words with their black edge over a low black GHOST (THE
   STANDARD's --u-tape-ghost, black at about 40%, faint scan lines, the colour a few pixels late off its sides), never an opaque box,
   so the world stays behind it (rule 607). It grows and shrinks with the UI SIZE setting (bohemia.uisize.v1) and the laptop's 1.2.
     ON A COMPUTER  the mouse rests MOUSE_MS on a thing: its card, below and right of the pointer first (Battle Brothers' side); the
                    mouse onto another thing swaps it at once; off it, a click or the wheel: gone.
     ON A PHONE     a finger held still HOLD_MS on a thing: its card ABOVE the finger (the thumb covers below), beside the thing, never
                    over it. Let go: gone. The finger drifts more than SLOP px: gone, and the drag is the page's again (a pan, a carry).
                    A second finger is a pinch: no card. HOLD_MS beats both systems' own long press (Android 400 ms, iOS 500 ms), the
                    callout and the selection are off on the surface, and the menu the system raises is eaten while the card stands.
                    A hold that showed a card is never a tap: the click after it is eaten, and the page is told (took).
     NEVER OVER WHAT HE LOOKS AT  the card is placed off the thing's own box, off the phone and the top bar, inside the glass.

   ONE MODULE, every page loads it and says only WHAT IS UNDER THE POINTER:
     BohemiaHover.bind(el, ask, o)    el: the surface (a canvas, a list); ask(x, y, ev) -> a card or null, x and y the page's client
                                      pixels; o.took(ev) the page's tap must not fire (a hold showed a card); o.gave() the finger
                                      moved off a card it showed (the gesture is the page's again); o.mouse false: no hover there
     a card: { key, kind, box:{left,top,right,bottom} (the thing on the glass, client px), over:'ui' (over the game's own screens, not
               the world: a darker tape), title, tag, face:{url, word, ink},
               skulls, rows:[[label, value, tone]], stats:[{ab, n, stars, lit}], bars:[{word, v, of, ink}], lines:[...] }
     BohemiaHover.show(card, x, y, how) / hide(why) / html(card) / status()   the gates' and the pages' hands
   Every word a page writes here is draft:true.
   [bb] the settlement, the party, the brother and the item tooltips under the mouse.
   [analog horror] the camera's caption burnt over the tape: white letters, a black edge, the colour a pixel late; the world behind it.
   Gate: gates/the_card_under_the_finger_gate.js.
   ========================================================================== */
(function (root) {
  'use strict';
  if (root.BohemiaHover || !root.document) return;
  var D = root.document;
  var H = root.BohemiaHover = { MOUSE_MS: 250, HOLD_MS: 350, SLOP: 10, EAT_MS: 700, key: null, how: null, card: null, shown: 0, hid: 0,
    by: { mouse: 0, touch: 0 }, ate: { click: 0, menu: 0 }, last: null, why: null, err: null, bound: 0, place: null };
  var SIZES = [0.92, 1, 1.15, 1.3];   /* SMALL, NORMAL, LARGE, LARGEST (slices/bohemia_ui_no_scroll.js SIZES: what a size grows a screen by) */
  var EL = null, ateUntil = 0, holdUp = false;

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function now() { return (root.performance && performance.now()) || Date.now(); }
  function uiSize() { try { var v = root.localStorage.getItem('bohemia.uisize.v1'); var n = v == null ? 1 : +v; return n >= 0 && n < SIZES.length ? n | 0 : 1; } catch (e) { return 1; } }
  function laptop() { try { return root.matchMedia && root.matchMedia('(min-width:1000px) and (min-height:600px)').matches; } catch (e) { return false; } }
  function zoom() { return SIZES[uiSize()] * (laptop() ? 1.2 : 1); }
  function reduced() { try { if (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) return true; } catch (e) {}
    try { var t = root.top && root.top.document; var m = t && t.getElementById('bohmotion'); if (m && /LESS/i.test(m.textContent || '')) return true; } catch (e) {} return false; }

  /* ---------------- THE LOOK (THE STANDARD's tokens, each with its own value under it so a page without the kit still reads) ---------------- */
  var CSS = [
    '#bhcard{position:fixed;left:0;top:0;z-index:2147483000;display:none;pointer-events:none;box-sizing:border-box;',
    ' width:max-content;max-width:calc(232px * var(--bh-z,1));min-width:calc(132px * var(--bh-z,1));padding:calc(6px * var(--bh-z,1)) calc(8px * var(--bh-z,1)) calc(7px * var(--bh-z,1));',
    ' background:var(--u-tape-ghost,repeating-linear-gradient(to bottom,transparent 0 2px,rgba(0,0,0,.26) 2px 3px),linear-gradient(rgba(18,19,24,.46),rgba(8,9,12,.40)));',
    ' box-shadow:var(--u-tape-ghost-edge,inset 0 1px 0 rgba(244,243,236,.12)),2px 0 0 rgba(255,46,72,.10),-2px 0 0 rgba(40,200,255,.08);',
    ' color:var(--u-osd,#f4f3ec);text-shadow:var(--u-osd-edge,1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000),var(--u-osd-halo,0 0 2px #000,0 0 4px rgba(0,0,0,.95));',
    ' font-family:var(--u-f-say,ui-sans-serif,system-ui,sans-serif);font-size:calc(var(--u-t1,10px) * var(--bh-s,1));line-height:1.3;letter-spacing:0;',
    ' -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;contain:layout paint}',
    '#bhcard.on{display:block}',
    /* over the game's own screens (the crew screen's slots and keys) the card is not over the world: rule 607's low ghost is for data over
       the world, so over the UI it stands on a darker tape and stays read in the sun */
    '#bhcard.ui{background:var(--u-band,none),var(--u-scan,none),linear-gradient(rgba(14,15,19,.86),rgba(8,9,12,.8))}',
    '#bhcard.tear{animation:bh-tear .24s steps(1,end) 1}',
    '@keyframes bh-tear{0%{transform:translateX(2px)}40%{transform:translateX(-1px)}70%{transform:none}}',
    '#bhcard .bh-h{display:flex;align-items:center;gap:calc(6px * var(--bh-z,1));min-width:0}',
    '#bhcard .bh-f{width:calc(14px * var(--bh-z,1));height:calc(16px * var(--bh-z,1));flex:none;image-rendering:pixelated;object-fit:contain;filter:drop-shadow(1px 0 0 rgba(255,46,72,.35))}',
    '#bhcard .bh-t{font-family:var(--u-f-label,ui-sans-serif,system-ui,sans-serif);font-size:calc(var(--u-t2,13.3333px) * var(--bh-s,1));letter-spacing:.1em;text-transform:uppercase;line-height:1.15;',
    ' white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1 1 auto}',
    '#bhcard .bh-sk{display:inline-flex;gap:1px;flex:none}',
    '#bhcard .bh-sk i{width:calc(7px * var(--bh-z,1));height:calc(7px * var(--bh-z,1));display:block;image-rendering:pixelated;',
    " background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 6 6' shape-rendering='crispEdges' fill='%23ff6a55'%3E%3Cpath d='M1 0h4v1H1zM0 1h6v1H0zM0 2h1v1H0zM2 2h2v1H2zM5 2h1v1H5zM0 3h6v1H0zM1 4h4v1H1zM1 5h1v1H1zM4 5h1v1H4z'/%3E%3C/svg%3E\") center/contain no-repeat;filter:drop-shadow(0 1px 0 #000)}",
    '#bhcard .bh-g{font-family:var(--u-f-label,ui-sans-serif,system-ui,sans-serif);font-size:calc(var(--u-t1,10px) * var(--bh-s,1));letter-spacing:.1em;text-transform:uppercase;color:var(--u-osd-2,#c9c6bb);margin:1px 0 0}',
    '#bhcard .bh-r{display:flex;justify-content:space-between;gap:calc(10px * var(--bh-z,1));margin-top:calc(3px * var(--bh-z,1));align-items:baseline}',
    '#bhcard .bh-k{font-family:var(--u-f-label,ui-sans-serif,system-ui,sans-serif);font-size:calc(var(--u-t1,10px) * var(--bh-s,1));letter-spacing:.1em;text-transform:uppercase;color:var(--u-osd-2,#c9c6bb);flex:none}',
    '#bhcard .bh-v{font-family:var(--u-f-num,ui-monospace,monospace);font-size:calc(var(--u-t1,10px) * var(--bh-s,1));text-align:right;min-width:0}',
    '#bhcard .bh-v.w{font-family:var(--u-f-label,ui-sans-serif,system-ui,sans-serif);letter-spacing:.06em;text-transform:uppercase;font-size:calc(var(--u-t1,10px) * var(--bh-s,1))}',
    '#bhcard .bad{color:var(--u-osd-red,#ff5236)} #bhcard .good{color:#9fe08a} #bhcard .gold{color:var(--u-gold,#d9a85a)} #bhcard .dim{color:var(--u-osd-2,#c9c6bb)}',
    '#bhcard .bh-st{display:grid;grid-template-columns:repeat(4,auto);column-gap:calc(8px * var(--bh-z,1));row-gap:calc(2px * var(--bh-z,1));margin-top:calc(5px * var(--bh-z,1))}',
    '#bhcard .bh-s{display:flex;align-items:baseline;gap:calc(3px * var(--bh-z,1));white-space:nowrap}',
    '#bhcard .bh-s em{font-style:normal;font-family:var(--u-f-label,ui-sans-serif,system-ui,sans-serif);font-size:calc(var(--u-t1,10px) * var(--bh-s,1));letter-spacing:.08em;color:var(--u-osd-2,#c9c6bb)}',
    '#bhcard .bh-s em u{text-decoration:none;color:var(--u-osd,#f4f3ec)}',
    '#bhcard .bh-s b{font-weight:400;font-family:var(--u-f-num,ui-monospace,monospace);font-size:calc(var(--u-t1,10px) * var(--bh-s,1))}',
    '#bhcard .bh-s .u-star,#bhcard .bh-s .bh-star{width:calc(5px * var(--bh-z,1));height:calc(5px * var(--bh-z,1));flex:0 0 auto;display:inline-block;align-self:center;margin-left:-1px}',
    '#bhcard .bh-b{display:flex;align-items:center;gap:calc(6px * var(--bh-z,1));margin-top:calc(3px * var(--bh-z,1))}',
    '#bhcard .bh-b .bh-k{width:calc(52px * var(--bh-z,1))}',
    '#bhcard .bh-b s{position:relative;flex:1 1 auto;height:calc(4px * var(--bh-z,1));background:rgba(0,0,0,.55);box-shadow:0 0 0 1px rgba(0,0,0,.8);text-decoration:none;display:block;min-width:calc(60px * var(--bh-z,1))}',
    '#bhcard .bh-b s i{position:absolute;left:0;top:0;bottom:0;display:block}',
    '#bhcard .bh-b b{font-weight:400;font-family:var(--u-f-num,ui-monospace,monospace);font-size:calc(var(--u-t1,10px) * var(--bh-s,1));width:calc(44px * var(--bh-z,1));text-align:right;flex:none}',
    '#bhcard .bh-l{margin:calc(4px * var(--bh-z,1)) 0 0;font-size:calc(var(--u-t1,10px) * var(--bh-s,1));line-height:1.3;white-space:normal}',
    '#bhcard .bh-l.dim{color:var(--u-osd-2,#c9c6bb)}'
  ].join('\n');
  function standard() {
    try { if (D.querySelector('link[href*="bohemia_ui_standard.css"]')) return;
      var me = D.querySelector('script[src*="bohemia_hover_card.js"]'), href = me ? me.getAttribute('src').replace(/bohemia_hover_card\.js.*$/, 'bohemia_ui_standard.css') : 'bohemia_ui_standard.css';
      var l = D.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.id = 'u-standard'; (D.head || D.documentElement).appendChild(l); } catch (e) {}
  }
  function el() {
    if (EL && EL.isConnected) return EL;
    if (!D.getElementById('bh-css')) { var st = D.createElement('style'); st.id = 'bh-css'; st.textContent = CSS; (D.head || D.documentElement).appendChild(st); standard(); }
    EL = D.getElementById('bhcard');
    if (!EL) { EL = D.createElement('div'); EL.id = 'bhcard'; EL.setAttribute('role', 'tooltip'); EL.setAttribute('aria-live', 'polite'); (D.body || D.documentElement).appendChild(EL); }
    return EL;
  }

  /* ---------------- WHAT IT SAYS ---------------- */
  function starHTML(n) { var s = ''; for (var i = 0; i < Math.min(3, n | 0); i++) s += '<i class="u-star bh-star"></i>'; return s; }
  function html(c) {
    var h = '<div class="bh-h">' + (c.face && c.face.url ? '<img class="bh-f" alt="" src="' + esc(c.face.url) + '">' : '')
      + '<span class="bh-t' + (c.gold ? ' gold' : '') + '">' + esc(c.title || '') + '</span>';
    if (c.skulls) { h += '<span class="bh-sk" aria-label="' + (c.skulls | 0) + ' skulls">'; for (var i = 0; i < Math.min(3, c.skulls | 0); i++) h += '<i></i>'; h += '</span>'; }
    h += '</div>';
    var tag = [c.tag, c.face && c.face.word].filter(Boolean).join(' · ');
    if (tag) h += '<div class="bh-g">' + esc(tag) + '</div>';
    (c.bars || []).forEach(function (b) { if (!b || !(b.of > 0)) return; var p = Math.max(0, Math.min(1, b.v / b.of));
      h += '<div class="bh-b"><span class="bh-k">' + esc(b.word) + '</span><s><i style="width:' + Math.round(p * 100) + '%;background:' + esc(b.ink || '#d8cdb0') + '"></i></s><b>' + Math.round(b.v) + '/' + Math.round(b.of) + '</b></div>'; });
    if (c.stats && c.stats.length) { h += '<div class="bh-st">'; c.stats.forEach(function (s) {
      var ab = esc(s.ab || ''); h += '<span class="bh-s"><em><u>' + ab.slice(0, 1) + '</u>' + ab.slice(1) + '</em><b' + (s.tone ? ' class="' + esc(s.tone) + '"' : '') + '>' + (s.n == null ? '-' : Math.round(s.n)) + '</b>' + starHTML(s.stars) + '</span>'; }); h += '</div>'; }
    (c.rows || []).forEach(function (r) { if (!r || r[1] == null || r[1] === '') return;
      h += '<div class="bh-r"><span class="bh-k">' + esc(r[0]) + '</span><span class="bh-v' + (r[3] ? ' w' : '') + (r[2] ? ' ' + esc(r[2]) : '') + '">' + esc(r[1]) + '</span></div>'; });
    (c.lines || []).forEach(function (l) { if (!l) return; var t = typeof l === 'string' ? { t: l } : l;
      h += '<p class="bh-l' + (t.tone ? ' ' + esc(t.tone) : '') + '">' + esc(t.t) + '</p>'; });
    return h;
  }

  /* ---------------- WHERE IT GOES ---------------- */
  /* a rect of another document, in this one's pixels (the frames between them added up) */
  function hereOf(r, win) {
    var x = r.left, y = r.top;
    try { var w = root; var chain = []; while (w && w !== win && w.frameElement) { chain.push(w.frameElement); w = w.parent; } if (w !== win) return null;
      chain.forEach(function (fe) { var b = fe.getBoundingClientRect(); x -= b.left; y -= b.top; }); } catch (e) { return null; }
    return { left: x, top: y, right: x + (r.right - r.left), bottom: y + (r.bottom - r.top) };
  }
  /* what stands over the glass and must never be covered: the phone, the top bar (the top page's), and what the page names */
  function obstacles(extra) {
    var out = [], top = null; try { top = root.top; } catch (e) { top = null; }
    var add = function (doc, win, sel) { try { var e = doc && doc.querySelector(sel); if (!e) return; var st = win.getComputedStyle(e); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0) return;
      var r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8) return; var q = win === root ? { left: r.left, top: r.top, right: r.right, bottom: r.bottom } : hereOf(r, win); if (q) out.push(q); } catch (e2) {} };
    try { if (top && top.document) ['#bohphone', '#bmtb'].forEach(function (s) { add(top.document, top, s); }); } catch (e) {}
    if (top !== root) ['#bohphone', '#bmtb'].forEach(function (s) { add(D, root, s); });
    (extra || []).forEach(function (q) { if (q) out.push(q); });
    return out.filter(function (q) { return q.right - q.left < innerWidth * 0.98 || q.bottom - q.top < innerHeight * 0.5; });   /* a frame-sized box is the page itself, never a thing on it */
  }
  function overlap(a, b) { var w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return w > 0 && h > 0 ? w * h : 0; }
  function place(e, x, y, how, box, avoid) {
    var W = innerWidth, Hh = innerHeight, w = e.offsetWidth, h = e.offsetHeight, m = 6, z = zoom();
    var thing = box || { left: x - 18, top: y - 18, right: x + 18, bottom: y + 18 };
    var obs = obstacles(avoid), gap = 12 * z, finger = 34 * z;
    var C = how === 'touch'
      ? [[x - w / 2, Math.min(y, thing.top) - h - gap - 8], [thing.right + gap, y - h - finger * 0.4], [thing.left - w - gap, y - h - finger * 0.4], [x - w / 2, Math.max(y + finger, thing.bottom + gap)]]
      : [[x + 14, y + 20], [Math.min(x - 12, thing.left), thing.top - h - gap], [x - w - 12, y + 20], [x + 14, y - h - 12], [x - w - 12, y - h - 12], [thing.right + gap, thing.top], [thing.left - w - gap, thing.top]];   /* below and right of the pointer (Battle Brothers'), else over the thing's head, never on it */
    var best = null;
    C.forEach(function (p, i) {
      var l = Math.max(m, Math.min(W - w - m, p[0])), t = Math.max(m, Math.min(Hh - h - m, p[1])), r = { left: l, top: t, right: l + w, bottom: t + h };
      var s = overlap(r, thing) * 6 + obs.reduce(function (a, q) { return a + overlap(r, q) * 3; }, 0) + Math.hypot(l - p[0], t - p[1]) * 2 + i;
      if (!best || s < best.s) best = { s: s, l: l, t: t, i: i, over: overlap(r, thing), obs: obs.reduce(function (a, q) { return a + overlap(r, q); }, 0) };
    });
    e.style.left = Math.round(best.l) + 'px'; e.style.top = Math.round(best.t) + 'px';
    H.place = { left: Math.round(best.l), top: Math.round(best.t), w: w, h: h, pick: best.i, overThing: Math.round(best.over), overObs: Math.round(best.obs), how: how, z: +z.toFixed(2),
      thing: { left: Math.round(thing.left), top: Math.round(thing.top), right: Math.round(thing.right), bottom: Math.round(thing.bottom) }, obstacles: obs.length };
  }

  /* ---------------- SHOW, HIDE ---------------- */
  function show(c, x, y, how, avoid) {
    if (!c) return hide('nothing');
    try {
      var e = el(), same = H.key === c.key && e.classList.contains('on');
      e.style.setProperty('--bh-z', String(zoom())); e.style.setProperty('--bh-s', String(SIZES[uiSize()])); e.classList.toggle('ui', c.over === 'ui');   /* boxes by --bh-z (the size and the laptop), letters by THE STANDARD's --u-t1/--u-t2 (the laptop already in them) times the size */
      if (!same || H.sig !== (c.sig || c.key)) { e.innerHTML = html(c); H.sig = c.sig || c.key; }
      e.style.visibility = 'hidden'; e.classList.add('on');
      place(e, x, y, how, c.box, avoid);
      e.style.visibility = '';
      if (!same) { H.shown++; H.by[how === 'touch' ? 'touch' : 'mouse']++;
        if (!reduced()) { e.classList.remove('tear'); void e.offsetWidth; e.classList.add('tear'); } }
      H.key = c.key; H.how = how; H.card = c;
      H.last = { key: c.key, kind: c.kind || null, title: c.title || '', how: how, at: [Math.round(x), Math.round(y)], text: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 400), place: H.place, t: Math.round(now()) };
      return true;
    } catch (err) { H.err = String(err && err.message || err); return false; }
  }
  function hide(why) {
    if (EL && EL.classList.contains('on')) { EL.classList.remove('on', 'tear'); H.hid++; }
    if (H.key) H.why = why || 'gone';
    H.key = null; H.how = null; H.card = null; holdUp = false;
    return true;
  }

  /* ---------------- A TAP NEVER LEAVES A CARD (EYES ONE 12/13, the coordinator's eyes item 3; records/BOHEMIA_EYES_ONE_THE_TAP_AND_THE_BARBER_12_13_26.md)
     A card waiting on its timer shows only if the surface is still the top thing under the pointer, through every frame up to the
     glass (a screen that opened over it says no); a glass with no input that hovers (a phone) never shows the mouse's card; and a lift
     anywhere in this page ends the finger's wait, not only a lift on the surface. ---------------- */
  function canHover() { try { return !!root.matchMedia('(any-hover: hover)').matches; } catch (e) { return true; } }
  function onTop(surface, x, y) {
    try {
      if (!surface || !surface.isConnected) return false;
      var hit = D.elementFromPoint(x, y); if (!hit || !(hit === surface || surface.contains(hit))) return false;
      var w = root;
      while (w.frameElement && w.parent && w.parent !== w) { var fe = w.frameElement, r = fe.getBoundingClientRect(); x += r.left; y += r.top;
        var ph = w.parent.document.elementFromPoint(x, y); if (!ph || !(ph === fe || fe.contains(ph))) return false; w = w.parent; }
      return true;
    } catch (e) { return true; }   /* a frame that cannot be read never blocks a card */
  }
  H.onTop = onTop;

  /* ---------------- THE TRIGGERS ---------------- */
  function bind(surface, ask, o) {
    if (!surface || typeof ask !== 'function' || surface.__bhBound) return false;
    surface.__bhBound = true; H.bound++; o = o || {};
    try { surface.style.webkitTouchCallout = 'none'; surface.style.webkitUserSelect = 'none'; surface.style.userSelect = 'none'; } catch (e) {}
    var asked = function (x, y, ev) { try { return ask(x, y, ev) || null; } catch (err) { H.err = 'ask: ' + (err && err.message || err); return null; } };
    var M = { t: 0, x: 0, y: 0, key: null, q: false, ev: null }, T = { id: null, t: 0, x0: 0, y0: 0, fingers: {}, shown: false };
    var avoid = function () { try { return o.avoid ? o.avoid() : null; } catch (e) { return null; } };
    /* the mouse */
    if (o.mouse !== false) {
      var look = function () { M.q = false; var ev = M.ev; if (!ev) return; var c = asked(M.x, M.y, ev);
        if (!c) { clearTimeout(M.t); M.key = null; if (H.how === 'mouse') hide('off'); return; }
        if (H.how === 'mouse' && H.key) { show(c, M.x, M.y, 'mouse', avoid()); return; }   /* a card is up: the next thing swaps at once, the same one follows */
        if (M.key === c.key) return;
        M.key = c.key; clearTimeout(M.t);
        M.t = setTimeout(function () { if (!onTop(surface, M.x, M.y)) return; var c2 = asked(M.x, M.y, M.ev); if (c2 && c2.key === M.key) show(c2, M.x, M.y, 'mouse', avoid()); }, H.MOUSE_MS); };
      surface.addEventListener('pointermove', function (ev) {
        if (ev.pointerType !== 'mouse' || !canHover()) return;
        if (ev.buttons) { clearTimeout(M.t); M.key = null; if (H.how === 'mouse') hide('drag'); return; }
        M.x = ev.clientX; M.y = ev.clientY; M.ev = ev; if (!M.q) { M.q = true; (root.requestAnimationFrame || setTimeout)(look); }
      });
      var off = function (why) { return function (ev) { if (ev && ev.pointerType && ev.pointerType !== 'mouse') return; clearTimeout(M.t); M.key = null; if (H.how === 'mouse') hide(why); }; };
      surface.addEventListener('pointerleave', off('left'));
      surface.addEventListener('pointerdown', off('click'));
      surface.addEventListener('wheel', off('wheel'), { passive: true });
    }
    /* the finger */
    var cancel = function () { clearTimeout(T.t); T.t = 0; };
    surface.addEventListener('pointerdown', function (ev) {
      if (ev.pointerType === 'mouse') return;
      T.fingers[ev.pointerId] = 1;
      if (Object.keys(T.fingers).length > 1) { cancel(); if (H.how === 'touch') { hide('pinch'); if (o.gave) try { o.gave(); } catch (e) {} } T.id = null; return; }
      T.id = ev.pointerId; T.x0 = ev.clientX; T.y0 = ev.clientY; T.shown = false; cancel();
      var ev0 = ev;
      T.t = setTimeout(function () { T.t = 0; if (T.id !== ev0.pointerId || Object.keys(T.fingers).length !== 1) return;
        if (!onTop(surface, T.x0, T.y0)) { T.id = null; T.fingers = {}; return; }   /* a screen opened under the finger: no card */
        var c = asked(T.x0, T.y0, ev0); if (!c) return;
        if (show(c, T.x0, T.y0, 'touch', avoid())) { T.shown = true; holdUp = true; if (o.took) try { o.took(ev0, c); } catch (e) { H.err = 'took: ' + (e && e.message || e); } } }, H.HOLD_MS);
    });
    surface.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'mouse' || ev.pointerId !== T.id) return;
      if (Math.abs(ev.clientX - T.x0) + Math.abs(ev.clientY - T.y0) <= H.SLOP) return;
      cancel();
      if (T.shown) { T.shown = false; hide('moved'); ateUntil = 0; if (o.gave) try { o.gave(); } catch (e) {} }
    });
    var lift = function (ev) {
      if (ev.pointerType === 'mouse') return;
      delete T.fingers[ev.pointerId];
      if (ev.pointerId !== T.id) return;
      cancel(); T.id = null;
      if (T.shown) { T.shown = false; hide('let go'); ateUntil = now() + H.EAT_MS; }
    };
    surface.addEventListener('pointerup', lift); surface.addEventListener('pointercancel', lift);
    /* a lift anywhere in this page is the finger's lift too (a press that moved the page under it lifts somewhere else) */
    root.addEventListener('pointerup', function (ev) { if (ev.pointerType !== 'mouse' && (ev.pointerId === T.id || T.fingers[ev.pointerId])) lift(ev); }, true);
    root.addEventListener('pointercancel', function (ev) { if (ev.pointerType !== 'mouse' && (ev.pointerId === T.id || T.fingers[ev.pointerId])) lift(ev); }, true);
    return true;
  }
  /* a hold that showed a card is not a tap and opens no system menu (the click after it, the long press's own menu) */
  function eat(kind) { return function (ev) { if (!(holdUp || now() < ateUntil)) return; ev.preventDefault(); ev.stopImmediatePropagation(); H.ate[kind]++; if (kind === 'click') ateUntil = 0; }; }
  try { root.addEventListener('click', eat('click'), true); root.addEventListener('contextmenu', eat('menu'), true); } catch (e) {}
  try { root.addEventListener('blur', function () { hide('blur'); }); D.addEventListener('visibilitychange', function () { if (D.hidden) hide('hidden'); }); } catch (e) {}

  function status() { return { key: H.key, how: H.how, shown: H.shown, hid: H.hid, by: H.by, ate: H.ate, last: H.last, why: H.why, err: H.err, bound: H.bound, place: H.place,
    on: !!(EL && EL.classList.contains('on')), holding: holdUp, z: zoom(), size: uiSize() }; }
  H.bind = bind; H.show = show; H.hide = hide; H.html = html; H.status = status; H.zoom = zoom; H.esc = esc;
  H.up = function () { return !!(EL && EL.classList.contains('on')); };
  H.holding = function () { return holdUp; };
})(typeof window !== 'undefined' ? window : this);
