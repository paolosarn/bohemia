/* BOHEMIA -- THE PERK TREE  (PERKS ONE, 12/13/26; ask row 1117)

   PAOLO 12/13: 'The perk tree is still ugly as fuck. I know you try to do some research and whatnot into the design of it. Did you come
   up with any solutions, bro?'  The design, its three looks and why B leads: records/BOHEMIA_PERKS_ONE_THE_PERK_TREE_12_13_26.md.

   WHAT HE SEES: Battle Brothers' tree on the tape. Seven rows by tier, ROW 1 at the top, every perk ONE drawn thing (51 icons drawn
   for this, 16 x 16 at whole multiples, slices/perk_icons_tape/, tools/bohemia_perks_one_icons.py). Row 4's twelve weapons stand as
   two lines of six. Each row floats on its own strip of the tape's 40% ghost (screen law 3): no box over the world, nothing under the
   phone. THE LOOK B, COLOUR IS HIS (Battle Brothers' own device): what he HAS is in colour on a gold underline; everything else is in
   black and white like old tape; what a point can take NOW wears the tape's white key frame; an open row with no point is dimmer; a
   shut row is a ghost with its gate written ('AFTER 3 PERKS'). The other two looks are his to choose (rule 580, the VOTE card
   perks-one-the-tree-12-13): A THE CAMCORDER MENU (white on-screen glyphs, his own in gold, rows centred), C THE NIGHT CAMERA (a wall
   of green security monitors, his own lit with REC, the shut rows NO SIGNAL). localStorage 'bohemia.perks.look' = A | B | C.

   THE HAND (rule 626(d), 531(a)): ONE tap reads a perk (its card: the drawn thing big, its name, its row, ten words with the number,
   and what to do); a SECOND tap on the lit one takes it, so a double tap picks; a finger held reads and never takes. A mouse resting on
   a perk reads it (Battle Brothers' tooltip). The card is the PHONE's (the crew page carries it with its TAKE IT key, rule 238); with
   no phone up it stands in the screen's own line.

   ONE CALL:  BohemiaPerkTree.draw(host, o)
     o.rows    [{ tier, perks: [{ id, name, short, state: 'had'|'taken'|'can'|'open'|'shut' }] }] (BohemiaRoster.perkTree's rows)
     o.name, o.main, o.points, o.spent, o.lit (id), o.look ('A'|'B'|'C'), o.teach (a node for the line under the count)
     o.onRead(card|null)  o.onTake(id)  o.say(card)  (card: { id, name, tier, state, short, needs, spent, main, icon })
   BohemiaPerkTree.cardEl(doc, card, look)  the card as one element (the screen's line, the phone's glass)
   BohemiaPerkTree.iconCanvas(doc, id, look, state, css)  one perk's drawn icon, crisp at whole multiples
   ============================================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaPerkTree) return;
  var W = window, BASE = (function () { try { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^/]*$/, '') : ''; } catch (e) { return ''; } })();
  var LOOKS = ['A', 'B', 'C'], DEFAULT = 'B', HOLD_MS = 450, N = 16;
  function look(o) { if (o && /^[ABC]$/.test(o)) return o; try { var v = localStorage.getItem('bohemia.perks.look'); if (/^[ABC]$/.test(v || '')) return v; } catch (e) {} return DEFAULT; }
  function st(s) { return s === 'taken' ? 'had' : s; }

  /* ---- THE ICONS: one 16 x 16 drawing a perk, loaded once; nothing shows until it is in (screen law 15: no stand-in) ---- */
  var IMG = {}, PIX = {}, WAIT = {};
  function load(id, cb) {
    if (PIX[id]) { cb && cb(); return; }
    (WAIT[id] = WAIT[id] || []).push(cb || function () {});
    if (IMG[id]) return;
    var im = IMG[id] = new Image(); im.decoding = 'async';
    im.onload = function () { try { var c = document.createElement('canvas'); c.width = c.height = N; var g = c.getContext('2d'); g.drawImage(im, 0, 0, N, N); PIX[id] = g.getImageData(0, 0, N, N).data; } catch (e) { PIX[id] = null; }
      var q = WAIT[id] || []; WAIT[id] = []; q.forEach(function (f) { try { f(); } catch (e) {} }); };
    im.onerror = function () { WAIT[id] = []; };
    im.src = BASE + 'perk_icons_tape/' + id + '.png';
  }
  function lum(r, g, b) { return 0.3 * r + 0.59 * g + 0.11 * b; }
  /* each look's own treatment of the one drawing, pixel by pixel (the outline is the darkest ink and stays the edge) */
  var RAMP = {
    osd: [[244, 243, 236], [201, 198, 187], [143, 140, 132]], osdGold: [[248, 203, 94], [220, 156, 44], [154, 106, 24]],
    phos: [[214, 255, 200], [141, 224, 127], [63, 154, 72], [29, 74, 36]]
  };
  function treat(src, lk, s) {
    var o = new Uint8ClampedArray(src.length);
    for (var i = 0; i < src.length; i += 4) {
      var r = src[i], g = src[i + 1], b = src[i + 2], a = src[i + 3]; if (!a) continue;
      var L = lum(r, g, b), edge = L < 34, out;
      if (lk === 'B') {
        if (s === 'had') out = [r, g, b];
        else { var v = edge ? 12 : 46 + L * 0.8; out = [v - 3, v, v + 7]; }   /* old tape: black and white, a hair cold */
      } else if (lk === 'A') {
        var R = s === 'had' ? RAMP.osdGold : RAMP.osd; out = edge ? [0, 0, 0] : L > 168 ? R[0] : L > 96 ? R[1] : R[2];
      } else {
        out = edge ? [4, 16, 8] : L > 168 ? RAMP.phos[0] : L > 108 ? RAMP.phos[1] : L > 62 ? RAMP.phos[2] : RAMP.phos[3];
      }
      o[i] = out[0]; o[i + 1] = out[1]; o[i + 2] = out[2]; o[i + 3] = a;
    }
    return o;
  }
  var DONE = {};
  function small(id, lk, s) {
    var k = id + '|' + lk + '|' + (lk === 'B' ? (s === 'had' ? 'c' : 'm') : lk === 'A' ? (s === 'had' ? 'g' : 'w') : 'p');
    if (DONE[k]) return DONE[k]; var src = PIX[id]; if (!src) return null;
    var c = document.createElement('canvas'); c.width = c.height = N; var g = c.getContext('2d'), d = g.createImageData(N, N);
    d.data.set(treat(src, lk, s)); g.putImageData(d, 0, 0); return (DONE[k] = c);
  }
  /* crisp: the drawing at the biggest WHOLE multiple of 16 device pixels that fits, centred (2x on a plain glass, 4x on a phone's) */
  function paint(cv, id, lk, s, css) {
    var dpr = Math.max(1, Math.min(4, W.devicePixelRatio || 1)), k = Math.max(1, Math.floor(Math.round(css * dpr) / N)), dev = k * N;
    if (cv.width !== dev) { cv.width = cv.height = dev; } cv.style.width = cv.style.height = (dev / dpr) + 'px'; cv.dataset.scale = k;   /* the canvas IS the drawing at k device pixels a pixel: nothing in between is ever smoothed */
    var go = function () { var sm = small(id, lk, s); if (!sm) return; var g = cv.getContext('2d'); g.clearRect(0, 0, dev, dev); g.imageSmoothingEnabled = false;
      if (lk === 'A') { g.globalAlpha = 0.42; g.drawImage(sm, Math.max(1, k >> 1), 0, dev, dev); }   /* the camcorder's letters bleed a pixel late */
      g.globalAlpha = 1; g.drawImage(sm, 0, 0, dev, dev); cv.dataset.drawn = '1'; };
    if (PIX[id]) go(); else load(id, go);
  }
  function iconCanvas(doc, id, lk, s, css) { var cv = (doc || document).createElement('canvas'); cv.className = 'bpt-ic'; cv.dataset.icon = id; cv.setAttribute('aria-hidden', 'true'); paint(cv, id, look(lk), st(s), css || 32); return cv; }

  /* ---- THE CSS: THE STANDARD's tape (slices/bohemia_ui_standard.css), nothing of its own colour but the looks' inks ---- */
  var CSS = ''
    + '.bpt{--pk:var(--bpt-pk,30px);display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin-top:6px;padding:0;background:none!important;box-shadow:none!important;border:0;max-width:100%;box-sizing:border-box;'
    +   'font:400 10px/12px var(--u-f-label,"BohemiaCasing",ui-monospace,monospace);letter-spacing:var(--u-track,.1em);color:var(--u-osd,#f4f3ec);text-shadow:var(--u-osd-halo,0 0 2px #000)}'
    + '.bpt .phd,.bpt .prow,.bpt .grow{background:var(--u-tape-ghost);box-shadow:var(--u-tape-ghost-edge);border-radius:var(--u-tape-r,1px)}'
    + '.bpt .phd{display:flex;align-items:baseline;gap:10px;padding:3px 6px 2px;white-space:nowrap;min-width:0;max-width:100%;box-sizing:border-box}'
    + '.bpt .phd b{font-weight:400;color:var(--u-osd,#f4f3ec);overflow:hidden;text-overflow:ellipsis}'
    + '.bpt .phd em{font-style:normal;color:var(--u-osd-2,#c9c6bb)}.bpt .phd em.pts{color:var(--u-tape-go-hi,#f8cb5e)}'
    + '.bpt .phd em.pts::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--u-osd-red,#ff5236);margin-right:5px;vertical-align:1px;box-shadow:0 0 0 1px #000}'
    + '.bpt .grow{padding:1px 6px 2px;font:400 9px/11px var(--u-f-say,"BohemiaBody",sans-serif);letter-spacing:0;color:var(--u-osd-2,#c9c6bb);max-width:100%;box-sizing:border-box}'
    + '.bpt .prow{position:relative;display:flex;align-items:center;gap:3px;padding:1px 5px 1px 0;min-height:var(--pk);box-sizing:content-box;flex-wrap:nowrap;overflow:visible;border-top:0}'
    + '.bpt .prow>i{flex:0 0 16px;width:16px;position:static;transform:none;font:400 10px/1 var(--u-f-num,"BohemiaROM",monospace);font-style:normal;text-align:center;color:var(--u-osd,#f4f3ec)}'
    + '.bpt .prow.cont>i{visibility:hidden}'
    + '.bpt .prow.shut>i{color:var(--u-osd-2,#c9c6bb);opacity:.7}'
    + '.bpt .prow.nogate>em{display:none}'
    + '.bpt .prow>em{font-style:normal;font-size:9px;line-height:10px;white-space:nowrap;color:var(--u-osd-2,#c9c6bb);padding:0 2px 0 4px;flex:0 0 auto}'
    + '.bpt .pk{position:relative;flex:0 0 var(--pk);width:var(--pk);height:var(--pk);margin:0;padding:0;border:0;border-radius:var(--u-tape-r,1px);background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;display:flex;align-items:center;justify-content:center;outline:0}'
    + '.bpt .pk::after{content:"";position:absolute;inset:-1px;pointer-events:auto}'   /* the finger reads a pixel past the drawn square and never over the next (rule 238(b): the gap is 3) */
    + '.bpt .pk canvas{display:block;pointer-events:none;image-rendering:pixelated}'
    /* THE CURSOR: a camcorder's focus brackets round the perk being read */
    + '.bpt .pk.lit{z-index:2;background-image:linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec)),linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec)),linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec)),linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec)),'
    +   'linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec)),linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec)),linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec)),linear-gradient(var(--u-osd,#f4f3ec),var(--u-osd,#f4f3ec));'
    +   'background-size:7px 2px,2px 7px,7px 2px,2px 7px,7px 2px,2px 7px,7px 2px,2px 7px;background-repeat:no-repeat;background-position:0 0,0 0,100% 0,100% 0,0 100%,0 100%,100% 100%,100% 100%}'
    /* B, COLOUR IS HIS */
    + '.bpt[data-look=B] .pk.had{box-shadow:inset 0 -2px 0 var(--u-tape-go-hi,#f8cb5e),inset 0 0 0 1px rgba(248,203,94,.55);background-color:rgba(248,203,94,.10)}'
    + '.bpt[data-look=B] .pk.had canvas{filter:drop-shadow(1px 0 0 rgba(255,46,72,.45)) drop-shadow(-1px 0 0 rgba(40,200,255,.32))}'
    + '.bpt[data-look=B] .pk.can{box-shadow:var(--u-tape-keyghost-edge,inset 0 0 0 1px rgba(244,243,236,.58));background-color:rgba(14,15,19,.55)}'
    + '.bpt[data-look=B] .pk.open canvas{opacity:.62}'
    + '.bpt[data-look=B] .pk.shut canvas{opacity:.26}'
    /* A, THE CAMCORDER MENU: glyphs only, rows centred, his own in gold, the read one on the inverted bar */
    + '.bpt[data-look=A]{align-items:stretch}.bpt[data-look=A] .prow{justify-content:center;padding-right:16px}'
    + '.bpt[data-look=A] .prow>i{position:absolute;left:0;top:50%;transform:translateY(-50%)}'
    + '.bpt[data-look=A] .pk.open canvas{opacity:.5}.bpt[data-look=A] .pk.shut canvas{opacity:.18}'
    + '.bpt[data-look=A] .pk.can::before{content:"";position:absolute;left:50%;bottom:-1px;width:6px;height:2px;margin-left:-3px;background:var(--u-osd,#f4f3ec)}'
    + '.bpt[data-look=A] .pk.lit{background:var(--u-tape-key);box-shadow:var(--u-tape-key-edge)}'
    /* C, THE NIGHT CAMERA: a wall of monitors */
    + '.bpt[data-look=C] .prow{gap:2px}'
    + '.bpt[data-look=C] .pk{background:repeating-linear-gradient(to bottom,rgba(0,0,0,0) 0 2px,rgba(0,0,0,.35) 2px 3px),radial-gradient(ellipse at 50% 45%,#0f2a14,#030a05 75%);box-shadow:inset 0 0 0 1px #4a4d52,inset 0 0 0 2px #0b0c0e}'
    + '.bpt[data-look=C] .pk canvas{filter:drop-shadow(0 0 2px rgba(141,224,127,.55))}'
    + '.bpt[data-look=C] .pk.open canvas,.bpt[data-look=C] .pk.can canvas{opacity:.55;filter:none}'
    + '.bpt[data-look=C] .pk.can{box-shadow:inset 0 0 0 1px #c9c6bb,inset 0 0 0 2px #0b0c0e}'
    + '.bpt[data-look=C] .pk.had::before{content:"";position:absolute;right:3px;top:3px;width:4px;height:4px;border-radius:50%;background:var(--u-osd-red,#ff5236);z-index:1}'
    + '.bpt[data-look=C] .pk.shut{background:repeating-linear-gradient(115deg,#141518 0 1px,#0a0b0d 1px 3px,#1c1d21 3px 4px,#08090a 4px 6px)}.bpt[data-look=C] .pk.shut canvas{opacity:0}'
    /* THE CARD: the drawn thing big, its name, its row, its ten words, what to do */
    + '.bpt-card{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:7px;row-gap:1px;align-items:center;color:var(--u-osd,#f4f3ec);text-shadow:var(--u-osd-halo,0 0 2px #000);font:400 10px/12px var(--u-f-label,"BohemiaCasing",monospace);letter-spacing:var(--u-track,.1em)}'
    + '.bpt-card .bpt-ic{grid-row:1/span 2;image-rendering:pixelated}'
    + '.bpt-card b{font-weight:400;color:var(--u-osd,#f4f3ec);white-space:normal;overflow-wrap:anywhere;align-self:end}'
    + '.bpt-card small{font:inherit;font-size:9px;color:var(--u-osd-2,#c9c6bb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;align-self:start}'
    + '.bpt-card p{grid-column:1/-1;margin:2px 0 0;font:400 11px/13px var(--u-f-say,"BohemiaBody",sans-serif);letter-spacing:0;color:var(--u-osd,#f4f3ec)}'
    + '.bpt-card u{grid-column:1/-1;text-decoration:none;font-size:9px;color:var(--u-osd-2,#c9c6bb)}.bpt-card u.go{color:var(--u-tape-go-hi,#f8cb5e)}.bpt-card u.had{color:var(--u-tape-go-hi,#f8cb5e)}'
    + '';
  function css(doc) { doc = doc || document; if (doc.getElementById('bpt-css')) return; var s = doc.createElement('style'); s.id = 'bpt-css'; s.textContent = CSS; (doc.head || doc.documentElement).appendChild(s); }

  /* ---- THE WORDS on the card (draft:true, WORDS owns the voice) ---- */
  function doWhat(c) {
    var who = c.main ? 'YOU HAVE IT' : 'HE HAS IT';
    if (c.state === 'had') return { t: who, k: 'had' };
    if (c.state === 'shut') return { t: 'ROW ' + c.tier + ' OPENS AFTER ' + (c.tier - 1) + (c.tier === 2 ? ' PERK' : ' PERKS') + ' (' + (c.spent | 0) + ' TAKEN)', k: 'shut' };
    if (c.state === 'open') return { t: 'NO POINT TO SPEND: ONE COMES EVERY LEVEL', k: 'open' };
    return { t: 'TAP AGAIN TO TAKE IT', k: 'go' };
  }
  function cardEl(doc, c, lk, px) {
    doc = doc || document; css(doc);
    var el = doc.createElement('div'); el.className = 'bpt-card'; el.dataset.perkcard = c.id; el.dataset.state = c.state;
    el.appendChild(iconCanvas(doc, c.id, lk || look(), c.state === 'shut' ? 'open' : c.state, px || 32));
    var b = doc.createElement('b'); b.textContent = String(c.name || '').toUpperCase(); el.appendChild(b);
    var s = doc.createElement('small'); s.textContent = 'ROW ' + c.tier + (c.state === 'had' ? ' · TAKEN' : c.state === 'can' ? ' · OPEN' : c.state === 'shut' ? ' · SHUT' : ''); el.appendChild(s);
    var p = doc.createElement('p'); p.textContent = c.short || ''; el.appendChild(p);
    var d = doWhat(c), u = doc.createElement('u'); u.className = d.k; u.textContent = d.t; el.appendChild(u);
    return el;
  }

  /* ---- THE TREE ---- */
  function draw(host, o) {
    if (!host) return null; o = o || {}; css(host.ownerDocument);
    var lk = look(o.look), doc = host.ownerDocument, rows = o.rows || [], spent = o.spent | 0, outer = host;
    outer.textContent = ''; host = doc.createElement('div'); host.id = 'ptree'; host.className = 'ptree bpt'; host.dataset.look = lk;   /* #ptree: the box every older check of the tree reads */
    host.setAttribute('role', 'group'); host.setAttribute('aria-label', 'his perks, seven rows'); outer.appendChild(host);
    host.setAttribute('data-no-tip', '');   /* the tree's read is its own card on the phone: the shell's held-finger tooltip (bohemia_ui_nothing_pops.js) steps aside, one read in one place */
    var hd = doc.createElement('div'); hd.className = 'phd';
    var nm = doc.createElement('b'); nm.textContent = o.main ? 'YOUR PERKS' : String(o.name || '').split(' ')[0].toUpperCase() + "'S PERKS"; hd.appendChild(nm);
    var pts = doc.createElement('em'); if (o.points > 0) { pts.className = 'pts'; pts.textContent = o.points + (o.points === 1 ? ' POINT TO SPEND' : ' POINTS TO SPEND'); } else pts.textContent = spent + ' TAKEN';
    hd.appendChild(pts); host.appendChild(hd);
    if (o.teach) host.appendChild(o.teach);   /* TEACH ONE's one line under the count (rule 635(b)) */
    var all = [];
    rows.forEach(function (row) {
      var t = row.tier, ps = (row.perks || []).map(function (p) { return Object.assign({}, p, { state: st(p.state), tier: t }); });
      var shut = ps.length && ps.every(function (p) { return p.state === 'shut'; });
      var lines = ps.length > 9 ? [ps.slice(0, Math.ceil(ps.length / 2)), ps.slice(Math.ceil(ps.length / 2))] : [ps];   /* row 4: two lines of six */
      lines.forEach(function (line, li) {
        var rw = doc.createElement('div'); rw.className = 'prow' + (shut ? ' shut' : '') + (li ? ' cont' : ''); rw.dataset.tier = t;
        var lab = doc.createElement('i'); lab.textContent = t; rw.appendChild(lab);
        line.forEach(function (p) {
          var b = doc.createElement('button'); b.type = 'button'; b.className = 'pk ' + p.state + (o.lit === p.id ? ' lit' : ''); b.dataset.perk = p.id; b.dataset.state = p.state;
          b.setAttribute('aria-label', p.name + (p.state === 'had' ? ', taken' : p.state === 'can' ? ', can take' : p.state === 'shut' ? ', row closed' : ''));
          b.appendChild(iconCanvas(doc, p.id, lk, p.state, 32)); rw.appendChild(b);
          all.push({ el: b, p: p });
        });
        if (shut && li === 0) { var g = doc.createElement('em'); g.textContent = 'AFTER ' + (t - 1) + (t === 2 ? ' PERK' : ' PERKS'); rw.appendChild(g); }   /* draft:true */
        host.appendChild(rw);
      });
    });
    /* THE HAND: one tap reads, the second takes, a held finger reads, a resting mouse reads */
    var cardOf = function (p) { return { id: p.id, name: p.name, tier: p.tier, state: p.state, short: p.short || p.says || '', needs: p.needs, spent: spent, main: !!o.main, icon: 'perk_icons_tape/' + p.id + '.png' }; };
    var lit = o.lit || null, held = false, ht = 0;
    var light = function (a) { lit = a ? a.p.id : null; all.forEach(function (x) { x.el.classList.toggle('lit', !!a && x === a); }); try { o.onRead && o.onRead(a ? cardOf(a.p) : null); } catch (e) {} };
    all.forEach(function (a) {
      a.el.addEventListener('pointerdown', function (e) { held = false; clearTimeout(ht); if (e.pointerType === 'mouse') return; ht = setTimeout(function () { held = true; light(a); }, HOLD_MS); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { a.el.addEventListener(k, function () { clearTimeout(ht); }); });
      a.el.addEventListener('contextmenu', function (e) { e.preventDefault(); if (e.pointerType === 'mouse' || (!e.pointerType && e.button === 2 && !held)) return; clearTimeout(ht); if (!held) { held = true; light(a); } });   /* a phone's long press is the read, never the browser's menu */
      a.el.addEventListener('click', function () {
        if (held) { held = false; return; }   /* the finger that held only read */
        if (lit === a.p.id && a.p.state === 'can') { try { o.onTake && o.onTake(a.p.id, cardOf(a.p)); } catch (e) {} return; }
        light(a);
      });
      a.el.addEventListener('mouseenter', function () { if (!lit && o.say) { try { o.say(cardOf(a.p)); } catch (e) {} } });
    });
    fit(host);
    return host;
  }
  /* ---- THE FIT: the biggest square size with nothing under the phone, nothing past the glass, no scroll (rules 238(b), 542) ---- */
  function phoneBox(doc) {
    var R = doc.documentElement; if (!R.classList.contains('boh-phone-on')) return null;
    var cs = getComputedStyle(R), v = function (k) { return parseFloat(cs.getPropertyValue(k)) || 0; };
    var l = v('--boh-phone-left'), t = v('--boh-phone-top'), w = v('--boh-phone-w'), h = v('--boh-phone-h');
    return w > 0 && h > 0 ? { l: l, t: t, r: l + w, b: t + h } : null;
  }
  /* 30 at the most (rule 543, Paolo 12/6: 'you have the UI of the perks way too big'; THE ROSTER AND THE POSTS LOOK holds it) */
  var SIZES = [30, 28, 26, 24, 22];
  function hits(r, P, Wd, H) { return r.right > Wd - 2 || r.bottom > H - 2 || (P && r.left < P.r + 4 && r.right > P.l - 4 && r.top < P.b + 4 && r.bottom > P.t - 4); }
  function gates(host, P, Wd, H) { [].forEach.call(host.querySelectorAll('.prow'), function (r) { r.classList.remove('nogate'); });
    /* a shut row's gate words ('AFTER 3 PERKS') step aside where they would meet the phone or the glass's edge: the dim row says shut,
       a tap says when it opens; the squares never shrink for words */
    [].forEach.call(host.querySelectorAll('.prow>em'), function (e) { if (hits(e.getBoundingClientRect(), P, Wd, H)) e.parentNode.classList.add('nogate'); }); }
  function fit(host) {
    var doc = host.ownerDocument, win = doc.defaultView || W; if (!host.isConnected) return;
    var P = phoneBox(doc), H = win.innerHeight, Wd = win.innerWidth, se = doc.scrollingElement || doc.documentElement, best = SIZES[SIZES.length - 1];
    for (var i = 0; i < SIZES.length; i++) {
      host.style.setProperty('--bpt-pk', SIZES[i] + 'px'); gates(host, P, Wd, H);
      var ok = se.scrollHeight <= H + 1, kids = host.querySelectorAll('.pk, .phd');   /* the page never scrolls (rule 402) */
      for (var j = 0; j < kids.length && ok; j++) { var r = kids[j].getBoundingClientRect(); if (r.width >= 1 && hits(r, P, Wd, H)) ok = false; }
      if (ok) { best = SIZES[i]; break; }
    }
    host.style.setProperty('--bpt-pk', best + 'px'); host.dataset.pk = best; gates(host, P, Wd, H);
    repaint(host);
    /* the crew screen's own fit may step the squares down after this (its .ns-d2 / .ns-d3, the UI SIZE's zoom): the drawings follow */
    if (W.ResizeObserver && !host.__bptRO) { var first = host.querySelector('.pk'); if (first) { host.__bptRO = new ResizeObserver(function () { repaint(host); }); host.__bptRO.observe(first); } }
  }
  function repaint(host) {
    var first = host.querySelector('.pk'); if (!first) return; var px = Math.round(first.getBoundingClientRect().width / (parseFloat(getComputedStyle(host.ownerDocument.body).zoom) || 1)) || +host.dataset.pk || 30;
    if (host.__bptPx === px) return; host.__bptPx = px; host.dataset.px = px;
    [].forEach.call(host.querySelectorAll('.pk canvas'), function (cv) { var b = cv.parentNode; paint(cv, b.dataset.perk, host.dataset.look, b.dataset.state, px - 2); });
  }
  /* his letter on the VOTE card perks-one-the-tree-12-13 (rule 580): one value, nothing rebuilt; the next draw wears it */
  function take(x) { if (/^[ABC]$/.test(x || '')) { try { localStorage.setItem('bohemia.perks.look', x); } catch (e) {} } return look(); }
  W.BohemiaPerkTree = { draw: draw, fit: fit, cardEl: cardEl, iconCanvas: iconCanvas, look: look, take: take, LOOKS: LOOKS, DEFAULT: DEFAULT, doWhat: doWhat, preload: function (ids) { (ids || []).forEach(function (id) { load(id); }); } };
})();
