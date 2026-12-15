/* ==========================================================================
   THE TOWNS GET A LITTLE CYBERPUNK (NEON ONE 12/15/26, VAMILY rule 651, ask row 1189)

   PAOLO 12/15: 'I'm fucking with the vibes of everything we've done so far. It really is giving economic apocalypse... just give
   like the buildings like cyberpunk like accessories... That would make sense in our world... I don't want it to look like steampunk
   shit, but like, you know, Cyberpunk 2077... 1 or 2 building accessories or like... floor accessories... each different main
   settlement'. CYBERPUNK 2077 for the dressing only (rule 651): never its story, names, art or words.

   Every main town wears one or two pieces of 2050 hardware the crash left half working, in its faction's colour, for its own reason
   (slices/neon_pieces/neon_pieces.json says who, what and why; the pictures are 3-D renders at the town's own camera and pixel,
   tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py). This file lays each piece on its town's picture where the
   json says (at[<picture src>], so the upright and the sideways pictures each carry their own place) and draws what moves, live, on
   the beat (120 BPM, three keys a beat): the ticker's words scrolling, static, the cross through the snow, the holo-ad's eye, the
   cameras' red eyes, the charge climbing a battery, the drone pad's ring, the candle flames, the neon buzzing, and every glow at
   night. Nothing is drawn until its own picture is in (standing screen law 15: no stand-in while loading). No tap, no word on the
   picture: what the ticker and the digits show are the json's words by id (rule 644), draft:true.
   The town screen calls BohemiaNeonPieces.draw(cx, view, s, VAR, night) once a frame, after the picture and before the people.
   BohemiaNeonPieces.on = false is the page test's switch, never the game's. Gate: gates/the_towns_get_a_little_cyberpunk_gate.js.
   [analog horror] the ticker scrolls rates to a town with no market; the camera's red eye records a street nobody walks; the static
   rolls a tracking band; teal light leaks up a storm grate from servers nobody knows are there.
   ========================================================================== */
(function (root) {
  'use strict';
  var NP = root.BohemiaNeonPieces = { on: true, data: null, ims: {}, drew: [], err: null, lang: 'en' };
  var BASE = 'neon_pieces/';
  function get() {
    try {
      fetch(BASE + 'neon_pieces.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { NP.data = j; }).catch(function (e) { NP.err = String(e); });
    } catch (e) { NP.err = String(e); }
  }
  get();
  function img(f) { var im = NP.ims[f]; if (!im) { im = NP.ims[f] = new Image(); im.decoding = 'async'; im.src = BASE + f; } return im; }
  function inIm(im) { return !!(im && im.complete && im.naturalWidth); }
  function word(id) { var W = NP.data && NP.data.words, L = W && (W[NP.lang] || W.en); return (L && L[id]) || ''; }

  /* ---------------------------------------------------------------- a seeded die, the beat */
  function hash(a, b) { return ((Math.imul((a | 0) + 1, 2654435761) ^ Math.imul((b | 0) + 7, 40503)) >>> 0); }
  function die(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }   /* a proper die: the hash in a row draws a weave */
  function beats(now) { return now / 500; }   /* 120 BPM */
  function key(now) { return Math.floor(now / (500 / 3)); }   /* three keys a beat */

  /* ---------------------------------------------------------------- static: six frames of snow, made once, at the glass's own pixel
     (a screen takes a window of it the size it is drawn, so one grain is one pixel on his glass, never a dotted grille); every row
     carries its own brightness too, the tape's horizontal streaks */
  var SNOW = null, SW = 320, SH = 200;
  function snow() {
    if (SNOW) return SNOW; SNOW = [];
    for (var f = 0; f < 6; f++) {
      var c = document.createElement('canvas'); c.width = SW; c.height = SH; var g = c.getContext('2d'), d = g.createImageData(SW, SH), a = d.data, rnd = die(911 + f * 7919);
      for (var y = 0; y < SH; y++) {
        var row = rnd(), streak = row > 0.93 ? 70 : row < 0.05 ? -60 : 0;
        for (var x = 0; x < SW; x++) { var i = y * SW + x, h = Math.floor(rnd() * 256), v = (h < 120 ? h * 0.3 : h) * 0.8 + row * 40 + streak; v = v < 0 ? 0 : v > 255 ? 255 : v;
          a[i * 4] = v; a[i * 4 + 1] = v; a[i * 4 + 2] = v; a[i * 4 + 3] = 255; }
      }
      g.putImageData(d, 0, 0); SNOW.push(c);
    }
    return SNOW;
  }
  function snowDraw(cx, im, R, ky, seed) {   /* a window of the snow as big as the screen is on the glass, wandering a little each key */
    var dpr = root.devicePixelRatio || 1, w = Math.max(1, Math.min(SW, Math.ceil(R.w * dpr))), h = Math.max(1, Math.min(SH, Math.ceil(R.h * dpr)));
    var sx = hash(ky, seed) % Math.max(1, SW - w + 1), sy = hash(ky + 7, seed) % Math.max(1, SH - h + 1);
    cx.imageSmoothingEnabled = false; cx.drawImage(im, sx, sy, w, h, R.x, R.y, R.w, R.h);
  }

  /* ---------------------------------------------------------------- the LED face: five by seven, the panel's own dots */
  var F57 = {
    A: '01110100011000111111100011000110001', B: '11110100011000111110100011000111110', C: '01110100011000010000100001000101110',
    D: '11110100011000110001100011000111110', E: '11111100001000011110100001000011111', F: '11111100001000011110100001000010000',
    G: '01110100011000010111100011000101111', H: '10001100011000111111100011000110001', I: '01110001000010000100001000010001110',
    J: '00111000100001000010000101001001100', K: '10001100101010011000101001001010001', L: '10000100001000010000100001000011111',
    M: '10001110111010110101100011000110001', N: '10001100011100110101100111000110001', O: '01110100011000110001100011000101110',
    P: '11110100011000111110100001000010000', Q: '01110100011000110001101011001001101', R: '11110100011000111110101001001010001',
    S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100', U: '10001100011000110001100011000101110',
    V: '10001100011000110001100010101000100', W: '10001100011000110101101011010101010', X: '10001100010101000100010101000110001',
    Y: '10001100010101000100001000010000100', Z: '11111000010001000100010001000011111',
    '0': '01110100011001110101110011000101110', '1': '00100011000010000100001000010001110', '2': '01110100010000100010001000100011111',
    '3': '11111000100010000010000011000101110', '4': '00010001100101010010111110001000010', '5': '11111100001111000001000011000101110',
    '6': '00110010001000011110100011000101110', '7': '11111000010001000100010000100001000', '8': '01110100011000101110100011000101110',
    '9': '01110100011000101111000010001001100', '.': '00000000000000000000000000110001100', '%': '11000110010001000100010001001100011',
    '-': '00000000000000011111000000000000000', '+': '00000001000010011111001000010000000', ':': '00000011000110000000011000110000000'
  };
  var COLS = {};
  function columns(text) {   /* the line as dot columns, one blank between letters, made once a line */
    if (COLS[text]) return COLS[text];
    var out = [];
    for (var i = 0; i < text.length; i++) {
      var g = F57[text[i].toUpperCase()];
      if (!g) { out.push(0, 0, 0); continue; }
      for (var x = 0; x < 5; x++) { var col = 0; for (var y = 0; y < 7; y++) if (g[y * 5 + x] === '1') col |= 1 << y; out.push(col); }
      out.push(0);
    }
    return (COLS[text] = out);
  }

  /* ---------------------------------------------------------------- seven segments */
  var SEG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcfgd', '-': 'g' };
  function sevenSeg(cx, text, x, y, w, h, rgb, now, seed, alpha) {
    var n = 0; for (var i = 0; i < text.length; i++) if (text[i] !== '.') n++;
    var cw = w / Math.max(1, n), t = Math.max(1, Math.min(cw, h) * 0.16), k = 0;
    cx.fillStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + alpha.toFixed(3) + ')';
    for (var j = 0; j < text.length; j++) {
      var ch = text[j];
      if (ch === '.') { cx.fillRect(x + k * cw - t * 1.6, y + h - t, t, t); continue; }
      var on = SEG[ch] || '', X = x + k * cw + cw * 0.12, W = cw * 0.66, H = h;
      for (var s = 0; s < on.length; s++) {
        var sg = on[s]; if (hash(seed * 31 + k, sg.charCodeAt(0)) % 7 === 0) continue;   /* a dead segment, always the same one */
        if (sg === 'a') cx.fillRect(X + t, y, W - 2 * t, t); if (sg === 'g') cx.fillRect(X + t, y + H / 2 - t / 2, W - 2 * t, t); if (sg === 'd') cx.fillRect(X + t, y + H - t, W - 2 * t, t);
        if (sg === 'f') cx.fillRect(X, y + t, t, H / 2 - t); if (sg === 'b') cx.fillRect(X + W - t, y + t, t, H / 2 - t);
        if (sg === 'e') cx.fillRect(X, y + H / 2, t, H / 2 - t); if (sg === 'c') cx.fillRect(X + W - t, y + H / 2, t, H / 2 - t);
      }
      k++;
    }
  }

  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
  function glowAt(cx, x, y, r, c, a) {
    if (a <= 0.003 || r <= 0.5) return;
    var g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(c, a)); g.addColorStop(0.45, rgba(c, a * 0.35)); g.addColorStop(1, rgba(c, 0));
    cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function deadCut(cx, R, dead) {   /* a screen's dead part stays dark: clip it out (fractions of the rect: [x0, y0, x1, y1] or [[a, b], ...] across) */
    if (!dead) return;
    cx.beginPath(); cx.rect(R.x, R.y, R.w, R.h);
    if (typeof dead[0] === 'number') cx.rect(R.x + dead[0] * R.w, R.y + dead[1] * R.h + (dead[3] - dead[1]) * R.h, (dead[2] - dead[0]) * R.w, -(dead[3] - dead[1]) * R.h);
    else dead.forEach(function (d) { cx.rect(R.x + d[1] * R.w, R.y, -(d[1] - d[0]) * R.w, R.h); });
    cx.clip('evenodd');
  }

  /* ---------------------------------------------------------------- what each screen shows */
  function screen(cx, S, R, now, night, seed, k) {
    var bt = beats(now), ky = key(now), sn = snow(), c = S.rgb || [255, 255, 255];
    cx.save(); cx.beginPath(); cx.rect(R.x, R.y, R.w, R.h); cx.clip(); deadCut(cx, R, S.dead);
    var lit = night ? 1 : 0.6;
    if (S.kind === 'ticker') {
      var cols = columns(word(S.words) || ' '), dot = R.h / 9, n = Math.ceil(R.w / dot), off = Math.floor(bt * 8) % cols.length;
      cx.fillStyle = rgba(c, 0.08 * lit); cx.fillRect(R.x, R.y, R.w, R.h);
      cx.fillStyle = rgba(c, 0.95 * lit + 0.05);
      for (var i = 0; i < n; i++) { var col = cols[(off + i) % cols.length]; if (!col) continue;
        for (var y = 0; y < 7; y++) if (col & (1 << y)) cx.fillRect(R.x + i * dot + dot * 0.1, R.y + (y + 1) * dot + dot * 0.1, Math.max(0.8, dot * 0.8), Math.max(0.8, dot * 0.8)); }
    } else if (S.kind === 'digits' || S.kind === 'temp') {
      var fl = hash(ky, seed) % 23 === 0 ? 0.25 : 1;
      sevenSeg(cx, word(S.words) || '', R.x + R.w * 0.08, R.y + R.h * 0.14, R.w * 0.84, R.h * 0.72, c, now, seed, (0.85 * lit + 0.15) * fl);
    } else if (S.kind === 'kiosk_lcd') {
      cx.fillStyle = rgba(c, 0.35 * lit + 0.1); cx.fillRect(R.x, R.y, R.w, R.h);
      if (Math.floor(bt) % 2 === 0) { cx.fillStyle = rgba([235, 245, 255], 0.8); cx.fillRect(R.x + R.w * 0.2, R.y + R.h * 0.55, R.w * 0.3, Math.max(0.6, R.h * 0.14)); }
    } else if (S.kind === 'leak') {
      var a = night ? 0.28 + 0.12 * Math.sin(bt * 0.9) : 0.04;
      cx.save(); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = rgba(c, a); cx.fillRect(R.x, R.y, R.w, R.h); cx.restore();
    } else {
      /* the snow every dead-channel screen is made of, a frame a key; a tracking band rolling down it */
      var im = sn[(ky + seed) % sn.length], base = S.kind === 'holo' ? 0.0 : 0.55;
      var dark = S.kind === 'channel' && S.mode === 'bars';
      if (S.kind === 'channel' && S.mode === 'bars') {
        var BARS = [[190, 190, 190], [190, 190, 0], [0, 190, 190], [0, 190, 0], [190, 0, 190], [190, 0, 0], [0, 0, 190]];
        for (var b = 0; b < 7; b++) { cx.fillStyle = rgba(BARS[b], 0.85 * lit + 0.1); cx.fillRect(R.x + b * R.w / 7, R.y, R.w / 7 + 0.5, R.h * 0.78); }
        cx.fillStyle = rgba([20, 20, 30], 0.9); cx.fillRect(R.x, R.y + R.h * 0.78, R.w, R.h * 0.22);
      } else if (S.kind !== 'holo') {
        cx.globalAlpha = S.kind === 'cross' ? 0.45 * lit + 0.2 : (S.kind === 'channel' && S.mode === 'roll' ? 0.45 : 0.62 * lit + 0.3);
        snowDraw(cx, im, R, ky, seed); cx.globalAlpha = 1;
        if (S.kind === 'mobstatic') { cx.fillStyle = 'rgba(255,190,140,.10)'; cx.fillRect(R.x, R.y, R.w, R.h); }   /* the casino's warm cast */
      }
      if (S.kind === 'channel' && S.mode === 'roll') { var ry = R.y + ((bt * 0.35) % 1) * R.h; cx.fillStyle = 'rgba(230,230,240,.45)'; cx.fillRect(R.x, ry, R.w, Math.max(1, R.h * 0.12)); }
      if (S.kind === 'cross') {   /* a gold cross nobody sent, coming up through the snow and going */
        var p = 0.5 + 0.5 * Math.sin(bt * Math.PI / 4), cw = R.h * 0.16, cxm = R.x + R.w * 0.4, cym = R.y + R.h * 0.5;
        if (hash(Math.floor(bt * 3), 77) % 9 !== 0) {
          cx.save(); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = rgba(c, (0.35 + 0.55 * p) * (night ? 1 : 0.7));
          cx.fillRect(cxm - cw / 2, R.y + R.h * 0.14, cw, R.h * 0.72); cx.fillRect(cxm - R.h * 0.26, R.y + R.h * 0.32, R.h * 0.52, cw);
          cx.restore();
        }
      }
      if (S.kind === 'mobstatic') {   /* the cards and the dice rolling through the snow */
        var sy = R.y + ((bt * 0.5) % 1.4 - 0.2) * R.h, pip = Math.max(1, R.h * 0.07), w = R.w * 0.16;
        cx.save(); cx.globalCompositeOperation = 'lighter';
        for (var d = 0; d < 3; d++) {
          var dx = R.x + R.w * (0.1 + d * 0.2), col = d === 1 ? [255, 60, 50] : c;
          cx.fillStyle = rgba(col, night ? 0.75 : 0.5); cx.fillRect(dx, sy, w, w * 1.3);
          cx.fillStyle = 'rgba(10,8,8,.9)';
          var pp = [[0.5, 0.5], [0.25, 0.25], [0.75, 0.75], [0.25, 0.75], [0.75, 0.25]], m = 1 + (hash(Math.floor(bt / 2), d) % 5);
          for (var q = 0; q < m; q++) cx.fillRect(dx + pp[q][0] * w - pip / 2, sy + pp[q][1] * w * 1.3 - pip / 2, pip, pip);
        }
        cx.restore();
      }
      if (S.kind === 'holo') {   /* light in the air: scanlines, snow, the eye rolling through, dropping out a beat in nine */
        if (hash(Math.floor(bt), seed) % 9 !== 0) {
          cx.save(); cx.globalCompositeOperation = 'lighter';
          var ha = night ? 0.5 : 0.3;
          cx.globalAlpha = ha * 0.45; snowDraw(cx, im, R, ky, seed); cx.globalAlpha = 1;
          cx.fillStyle = rgba(c, ha * 0.18); cx.fillRect(R.x, R.y, R.w, R.h);
          var lh = Math.max(1, R.h / 24); cx.fillStyle = rgba(c, ha * 0.35);
          for (var L = 0; L < 24; L += 2) cx.fillRect(R.x, R.y + L * lh + ((ky % 2) * lh), R.w, lh * 0.5);
          var ey = R.y + R.h * 0.5 + Math.sin(bt * 0.7) * R.h * 0.08 + (((bt * 0.25) % 1) < 0.12 ? R.h * 0.3 : 0), ex = R.x + R.w * 0.5, er = R.h * 0.26;
          cx.strokeStyle = rgba(c, ha * 1.4); cx.lineWidth = Math.max(1, R.h * 0.05);
          cx.beginPath(); cx.moveTo(ex - er * 1.6, ey); cx.quadraticCurveTo(ex, ey - er * 1.2, ex + er * 1.6, ey); cx.quadraticCurveTo(ex, ey + er * 1.2, ex - er * 1.6, ey); cx.stroke();
          cx.fillStyle = rgba(c, ha * 1.6); cx.beginPath(); cx.arc(ex + Math.sin(bt * 0.5) * er * 0.4, ey, er * 0.42, 0, 7); cx.fill();
          cx.fillStyle = 'rgba(0,0,0,.6)'; cx.beginPath(); cx.arc(ex + Math.sin(bt * 0.5) * er * 0.4, ey, er * 0.16, 0, 7); cx.fill();
          cx.restore();
        }
      }
      if (S.kind !== 'holo' && !dark) {   /* the tracking band */
        var tb = R.y + ((bt * 0.21 + seed * 0.13) % 1) * R.h;
        cx.fillStyle = 'rgba(255,255,255,.12)'; cx.fillRect(R.x, tb, R.w, Math.max(1, R.h * 0.08));
        cx.fillStyle = 'rgba(0,0,0,.25)'; cx.fillRect(R.x, tb + R.h * 0.08, R.w, Math.max(1, R.h * 0.04));
      }
    }
    cx.restore();
  }

  /* ---------------------------------------------------------------- the small lights */
  function ledOn(L, now, seed) {
    var bt = beats(now), ph = (L.phase || 0), u = ((bt + ph) % 1 + 1) % 1, b = Math.floor(bt + ph);
    switch (L.blink) {
      case 'beat': return u < 0.5;
      case 'rec': return (b % 2 === 0) && u < 0.7;
      case 'slow': return (Math.floor((bt + ph) / 2) % 2 === 0);
      case 'strobe': return (b % 2 === 0) && u < 0.09;
      case 'chase': return Math.floor(bt * 4) % (L.of || 8) === (L.i | 0) || (Math.floor(bt * 4) + 1) % (L.of || 8) === (L.i | 0);
      case 'charge': return (Math.floor(bt * 2) + (L.bay | 0) * 3) % 5 > (L.seg | 0) + ((L.bay | 0) % 3 === 2 ? 1 : 0);
      case 'police': return Math.floor(bt * 4) % 2 === 0;
      default: return true;
    }
  }

  /* ---------------------------------------------------------------- one piece */
  function drawPiece(cx, P, view, s, night, now, alpha) {
    var im = img(P.files[night ? 'night' : 'day']); img(P.files[night ? 'day' : 'night']); if (!inIm(im)) return false;   /* law 15: nothing until it is itself; the other light asked too, so dusk never waits */
    var at = P._at, x0 = view.ox + (at[0] - P.origin[0]) * s, y0 = view.oy + (at[1] - P.origin[1]) * s;
    var W = view.W || 99999, H = view.H || 99999;
    if (x0 > W || y0 > H || x0 + P.size[0] * s < 0 || y0 + P.size[1] * s < 0) return false;   /* off the glass */
    P._glass = [Math.round(x0), Math.round(y0), Math.round(P.size[0] * s), Math.round(P.size[1] * s)];   /* where it stands on the glass (the gate's eyes) */
    var seed = hash(P.id.length * 131, P.id.charCodeAt(0));
    if (alpha != null && alpha < 1) { cx.save(); cx.globalAlpha = alpha; }
    var was = cx.imageSmoothingEnabled; cx.imageSmoothingEnabled = false;
    /* the light it throws on the wall and the ground, under it (night; a breath of it by day) */
    cx.save(); cx.globalCompositeOperation = 'lighter';
    (P.glows || []).forEach(function (g) {
      var gx = x0 + g.at[0] * s, gy = y0 + g.at[1] * s, fl = g.candles ? 0.8 + 0.2 * Math.sin(now / 90) * Math.sin(now / 37) : 1;
      if (g.beam) { if (!night) return; var bg = cx.createLinearGradient(gx, gy, gx, gy + g.r_px * s * 1.6); bg.addColorStop(0, rgba(g.rgb, 0.22)); bg.addColorStop(1, rgba(g.rgb, 0));
        cx.fillStyle = bg; cx.beginPath(); cx.moveTo(gx - 3 * s, gy); cx.lineTo(gx + 3 * s, gy); cx.lineTo(gx + g.r_px * s * 0.6, gy + g.r_px * s * 1.6); cx.lineTo(gx - g.r_px * s * 0.5, gy + g.r_px * s * 1.6); cx.closePath(); cx.fill(); return; }
      if (g.strip) { var sg = cx.createLinearGradient(0, gy - g.r_px * s * 0.5, 0, gy + g.r_px * s * 0.5); var a0 = night ? 0.22 : 0.03; sg.addColorStop(0, rgba(g.rgb, 0)); sg.addColorStop(0.5, rgba(g.rgb, a0)); sg.addColorStop(1, rgba(g.rgb, 0));
        cx.fillStyle = sg; cx.fillRect(gx - g.strip * 42.9 * s * 0.55, gy - g.r_px * s * 0.5, g.strip * 42.9 * s * 1.1, g.r_px * s); return; }
      glowAt(cx, gx, gy, g.r_px * s * (night ? 1 : 0.6), g.rgb, (night ? (g.faint ? 0.2 : 0.4) : (g.faint ? 0.04 : 0.07)) * fl);
    });
    cx.restore();
    cx.drawImage(im, x0, y0, P.size[0] * s, P.size[1] * s);
    var live = 0;
    (P.screens || []).forEach(function (S, i) {
      var R = { x: x0 + S.rect[0] * s, y: y0 + S.rect[1] * s, w: S.rect[2] * s, h: S.rect[3] * s };
      if (R.w < 1 || R.h < 0.5) return; screen(cx, S, R, now, night, seed + i * 7 + (S.n | 0) * 3, i); live++;
    });
    cx.save(); cx.globalCompositeOperation = 'lighter';
    (P.neon || []).forEach(function (N) {   /* the tube's own light, buzzing: a key in eleven it drops out */
      live++;
      if (hash(key(now) + (N.buzz | 0) * 5, seed) % 11 === 0) return;
      cx.strokeStyle = rgba(N.rgb, night ? 0.5 : 0.18); cx.lineWidth = Math.max(1, 3.2 * s); cx.lineJoin = 'round';
      cx.beginPath(); N.line.forEach(function (p, j) { var X = x0 + p[0] * s, Y = y0 + p[1] * s; if (j) cx.lineTo(X, Y); else cx.moveTo(X, Y); }); cx.stroke();
      if (night) { cx.strokeStyle = rgba(N.rgb, 0.12); cx.lineWidth = Math.max(2, 10 * s); cx.stroke(); }
    });
    (P.flames || []).forEach(function (f, j) {
      var fx = x0 + f.at[0] * s, fy = y0 + f.at[1] * s, h = (3 + (hash(key(now), j + seed) % 3)) * s, w = Math.max(1, 1.6 * s);
      glowAt(cx, fx, fy - h * 0.4, 7 * s * (night ? 1.4 : 0.8), [255, 160, 60], night ? 0.35 : 0.12);
      cx.fillStyle = 'rgba(255,200,90,.95)'; cx.fillRect(fx - w / 2, fy - h, w, h);
      cx.fillStyle = 'rgba(255,248,220,.95)'; cx.fillRect(fx - w / 4, fy - h * 0.55, Math.max(0.8, w / 2), h * 0.45);
      live++;
    });
    (P.leds || []).forEach(function (L) {
      live++;   /* a light counts whether this key has it on or off: it is still a light that blinks */
      if (!ledOn(L, now, seed)) return;
      var lx = x0 + L.at[0] * s, ly = y0 + L.at[1] * s, d = Math.max(1, 1.8 * s);
      glowAt(cx, lx, ly, (night ? 7 : 4) * s + 1, L.rgb, night ? 0.55 : 0.25);
      cx.fillStyle = rgba(L.rgb, 1); cx.fillRect(lx - d / 2, ly - d / 2, d, d);
    });
    cx.restore();
    cx.imageSmoothingEnabled = was;
    if (alpha != null && alpha < 1) cx.restore();
    return live;
  }

  /* what the town screen calls, once a frame: every piece of this picture */
  NP.draw = function (cx, view, s, VAR, night, alpha) {
    var D = NP.data; NP.drew = [];
    if (!NP.on || !D || !VAR || !VAR.pic || !VAR.pic.src) return 0;
    var src = VAR.pic.src, now = performance.now(), n = 0, live = {}, glass = {};
    for (var id in D.pieces) {
      var P = D.pieces[id], at = P.at && P.at[src]; if (!at) continue;
      P.id = id; P._at = at;
      var l = drawPiece(cx, P, view, s, !!night, now, alpha);
      if (l !== false) { NP.drew.push(id); live[id] = l; glass[id] = P._glass; n++; }
    }
    root.__NEON = { src: src, night: !!night, drew: NP.drew.slice(), live: live, glass: glass, at: Date.now() };   /* what the gate reads */
    return n;
  };
  /* what this picture carries, drawn or not (the gate's question) */
  NP.list = function (src) { var D = NP.data, o = []; if (!D) return o; for (var id in D.pieces) if (D.pieces[id].at && D.pieces[id].at[src]) o.push(id); return o; };
  /* every picture of a town asks its pieces' two pictures early, so the first frame of the town has them */
  NP.warm = function (VAR) { var D = NP.data; if (!D || !VAR || !VAR.pic) return; for (var id in D.pieces) { var P = D.pieces[id]; if (P.at && P.at[VAR.pic.src]) { img(P.files.day); img(P.files.night); } } };
})(typeof window !== 'undefined' ? window : this);
