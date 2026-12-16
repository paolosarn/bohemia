/* BOHEMIA -- THE PLACE'S OWN THINGS (TOWN THREE 12/13/26, VAMILY rule 634 (a)(b)(c); his standing screen laws 13 and 14).
 * Paolo 12/13: 'You can't just fucking put like a black sign with a black stick underneath and call it a day for our game. Like,
 * look at these three... where to recruit people, where you could get a drink to boost morale, or you can scavenge. It can never
 * happen like this ever again, bro. Ever.'
 * The design, written before this file: records/BOHEMIA_TOWN_THREE_REAL_THINGS_NOT_SIGNS_12_13_26.md.
 *
 * Every spot he taps in a place is a REAL THING of that world, drawn in depth with the people:
 *   hall  THE MEN WHO WANT WORK: an oil drum burning trash, torn cardboard with their asks in marker, one board hung on the front
 *         man's chest; the fire moves, sparks lift on the beat, at night it throws a pool of light on the men.
 *   bar   A PLANK ON TWO DRUMS: bottles in a row, a stack of coolers, a string of bulbs on a wire behind the barman (one dead, one
 *         that drops out on the beat), in a camp a blue tarp roof behind him.
 *   lot   AN OPEN DUMPSTER AND A GUTTED CAR: a glint hops across the metal on the beat; at night a dropped flashlight burns in the
 *         dumpster; picked clean, no glint, no light, the trash pulled out onto the ground.
 * The pieces are the game's own 3D renders on the rig's camera, sun and wear (the fight board's props, at 57 px a metre, a man 98
 * px: the camp kit's ruler), drawn at personH / 98 like CAMP TWO's pieces. What no model exists for (the flame, the cardboard, the
 * plank, the bottles, the bulbs, the wire, the tarp) is drawn here at the same pixel, in the pieces' palette, never smoothed.
 * A piece not loaded is not drawn (screen law 15: no stand-in while loading).
 * No plate, no frame, no pole with a sign, no word drawn on the picture except the men's own marker on their own cardboard.
 * The words on the cardboard are draft:true.
 */
(function (root) {
  'use strict';
  /* the files each spot draws from (the gate reads this list and finds every file on disk) */
  var ART = {
    hall: ['fight_ground/light_oil_drum.webp'],
    bar: ['fight_ground/warehouse/wh_drums.webp', 'fight_ground/swapmeet/sm_coolers.webp'],
    lot: ['fight_ground/cover_dumpster.webp', 'fight_ground/kit_cover/cover_car_burned.webp']
  };
  /* rect [x, y, w, h] on its file, source pixels */
  var PIECE = {
    burnDrum: { src: 'fight_ground/light_oil_drum.webp', r: [0, 30, 37, 44] },      /* the drum, its baked flame cut away: the fire is drawn alive */
    drum: { src: 'fight_ground/warehouse/wh_drums.webp', r: [133, 17, 37, 57], solid: 200 },    /* one rusted drum standing alone: its body only (its neighbours' shadows cut away), its own shadow drawn here */
    coolers: { src: 'fight_ground/swapmeet/sm_coolers.webp', r: [0, 0, 125, 89] },   /* the stacked coolers, whole */
    dumpster: { src: 'fight_ground/cover_dumpster.webp', r: [0, 0, 112, 102] },
    car: { src: 'fight_ground/kit_cover/cover_car_burned.webp', r: [0, 0, 213, 133] }
  };
  var USES = { hall: ['burnDrum'], bar: ['drum', 'coolers'], lot: ['dumpster', 'car'] };
  var MAN_PX = 98;   /* the rig's ruler: a man 98 px at 57 px a metre */
  var IM = {}, BASE = '';
  function load(base) {
    BASE = base || '';
    Object.keys(PIECE).forEach(function (k) { var s = PIECE[k].src; if (IM[s]) return; var im = new Image(); im.decoding = 'async'; im.src = BASE + s; IM[s] = im; });
  }
  function inIm(s) { var im = IM[s]; return !!(im && im.complete && im.naturalWidth); }
  function ready(kind) { return (USES[kind] || []).every(function (p) { return inIm(PIECE[p].src); }); }
  var SOLID = {};
  function solidOf(p) {   /* a piece kept to its own opaque pixels (a crop out of a group carries its neighbours' soft shadows) */
    if (SOLID[p]) return SOLID[p]; var P = PIECE[p], im = IM[P.src], r = P.r, c = document.createElement('canvas'); c.width = r[2]; c.height = r[3];
    /* SPEED ONE 12/15 (ask rows 1221, 1227; rule 662(g)): MEASURED, the town's first frames on the laptop with the canvas on a GPU: this
       read waited 349 ms for the whole GPU queue (getImageData of a canvas the GPU draws). A canvas held in memory reads at once: the
       same pixels. window.__SPOTS_READ_ON_THE_GPU: the old way */
    var g = window.__SPOTS_READ_ON_THE_GPU ? c.getContext('2d') : c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
    try { var d = g.getImageData(0, 0, r[2], r[3]), a = d.data; for (var i = 3; i < a.length; i += 4) if (a[i] < P.solid) a[i] = 0; g.putImageData(d, 0, 0); } catch (e) {}
    return (SOLID[p] = c);
  }
  function put(g, p, x, y, alpha) { var P = PIECE[p], im = IM[P.src]; if (!im) return; var r = P.r; if (alpha != null) g.globalAlpha = alpha;
    if (P.solid) g.drawImage(solidOf(p), x, y); else g.drawImage(im, r[0], r[1], r[2], r[3], x, y, r[2], r[3]); g.globalAlpha = 1; }

  /* ---------------------------------------------------------------- a seeded die */
  function seedOf(s) { var h = 2166136261 >>> 0; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hex(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }
  function px(g, c, x, y, w, h) { g.fillStyle = typeof c === 'string' ? c : hex(c); g.fillRect(x, y, w || 1, h || 1); }

  /* ---------------------------------------------------------------- the marker: a 3 by 5 letter, wobbling like a hand */
  var GLYPH = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100',
    G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111',
    M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101',
    S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101',
    Y: '101101010010010', Z: '111001010100111', '0': '111101101101111', '1': '010110010010111', '2': '110001010100111', '3': '110001010001110',
    '4': '101101111001001', '5': '111100110001110', '6': '011100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001110',
    '+': '000010111010000', '!': '010010010000010',
    W: '1000110001101011010101010', M: '1000111011101011000110001' };   /* W and M five pixels wide, or a W reads as an N */
  function gw(ch) { var g = GLYPH[ch]; return g ? g.length / 5 : 3; }
  function markerWidth(t) { var w = 0; for (var i = 0; i < t.length; i++) w += gw(t[i]) + 1; return Math.max(0, w - 1); }
  function marker(g, t, x, y, ink, seed, q) {
    var R = rng(seed || 7), cx = x; q = q || 1;
    for (var i = 0; i < t.length; i++) { var gl = GLYPH[t[i]], dy = Math.round((R() - .5) * 1.4 * q);
      var w = gw(t[i]); if (gl) for (var b = 0; b < gl.length; b++) if (gl[b] === '1' && R() > .04) px(g, ink, cx + (b % w) * q, y + dy + Math.floor(b / w) * q, q, q);
      cx += (w + 1) * q; }
  }
  /* a piece of torn cardboard with the man's ask on it, at the marker's own pixel (w x h) */
  function cardboard(words, seed, w, h, q) {
    q = q || 1;
    var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'), R = rng(seed);
    var body = [178, 146, 98], dark = [128, 100, 64], edge = [96, 74, 48];
    px(g, body, 0, 0, w, h);
    for (var i = 0; i < w * h * .18; i++) { var x = Math.floor(R() * w), y = Math.floor(R() * h), d = R() < .5 ? -14 : 10; px(g, [body[0] + d, body[1] + d, body[2] + d], x, y); }   /* its grain */
    for (var y2 = 2; y2 < h - 1; y2 += 3) for (var x2 = 0; x2 < w; x2++) if (R() < .35) px(g, [body[0] - 9, body[1] - 9, body[2] - 8], x2, y2);   /* the flutes under the face */
    px(g, edge, 0, 0, w, 1); px(g, edge, 0, h - 1, w, 1); px(g, dark, 0, 0, 1, h); px(g, dark, w - 1, 0, 1, h);
    g.clearRect(w - 3, 0, 3, 1); g.clearRect(w - 2, 1, 2, 1); g.clearRect(0, h - 2, 2, 2); g.clearRect(Math.floor(w * .4), 0, 2, 1);   /* torn corners */
    var lines = words.length > 5 && words.indexOf(' ') > 0 ? words.split(' ') : [words];
    var top = Math.max(q, Math.round((h - lines.length * 6 * q + q) / 2));
    lines.forEach(function (l, i) { marker(g, l, Math.round((w - markerWidth(l) * q) / 2), top + i * 6 * q, [24, 18, 14], seed + i * 31, q); });
    return c;
  }

  /* ---------------------------------------------------------------- the fire, six keys, three a beat (the camp fire's rhythm) */
  var FLAME = null, FLAME_W = 22, FLAME_H = 30;
  function flames() {
    if (FLAME) return FLAME; FLAME = [];
    var PAL = [[200, 64, 28], [242, 134, 42], [255, 204, 74], [255, 242, 176]];
    for (var f = 0; f < 6; f++) {
      var c = document.createElement('canvas'); c.width = FLAME_W; c.height = FLAME_H; var g = c.getContext('2d'), R = rng(911 + f * 77);
      var T = []; for (var i = 0; i < 4; i++) T.push({ x: FLAME_W / 2 + (i - 1.5) * 3.6 + (R() - .5) * 3, h: 12 + R() * 16, w: 3.6 + R() * 2.6, k: R() * 6.28 });
      for (var y = 0; y < FLAME_H; y++) for (var x = 0; x < FLAME_W; x++) {
        var v = 0; T.forEach(function (t) { var u = (FLAME_H - 1 - y) / t.h; if (u < 0 || u > 1) return; var hw = t.w * Math.pow(1 - u, .7) * (1 + .25 * Math.sin(t.k + u * 7)); if (hw <= 0) return;
          var d = Math.abs(x + .5 - (t.x + Math.sin(t.k + u * 5) * u * 2)) / hw; if (d < 1) v = Math.max(v, (1 - d) * Math.pow(1 - u, .45)); });
        v += (R() - .5) * .12;
        var ci = v > .72 ? 3 : v > .48 ? 2 : v > .26 ? 1 : v > .1 ? 0 : -1; if (ci >= 0) px(g, PAL[ci], x, y);
      }
      FLAME.push(c);
    }
    return FLAME;
  }

  /* ---------------------------------------------------------------- the three things, made once a kind (source pixels) */
  var BAKED = {};
  function bake(kind, v) {
    var key = kind + ':' + (v || ''); if (BAKED[key]) return BAKED[key];
    if (!ready(kind)) return null;
    var o = kind === 'hall' ? bakeHall(v) : kind === 'bar' ? bakeBar(v) : kind === 'lot' ? bakeLot(v) : null;
    if (o) { o.kind = kind; o.v = v || ''; BAKED[key] = o; }
    return o;
  }
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'); g.imageSmoothingEnabled = false; return { c: c, g: g }; }

  /* THE HALL: the burn barrel and the cardboard propped at its foot. v = the word on the propped cardboard */
  function bakeHall(v) {
    var W = 64, H = 84, K = canvas(W, H), g = K.g;
    var dx = 14, dy = 38;   /* the drum's crop sits here; its body is x 19..46, its mouth at y 39 */
    put(g, 'burnDrum', dx, dy);
    /* the mouth: a dark ring over what the flame lit, embers in it */
    g.fillStyle = 'rgb(30,22,18)'; g.beginPath(); g.ellipse(32.5, 40, 13, 3.6, 0, 0, 7); g.fill();
    g.fillStyle = 'rgb(70,52,40)'; g.beginPath(); g.ellipse(32.5, 39.4, 13, 3.6, 0, Math.PI, 7); g.lineWidth = 1; g.strokeStyle = 'rgb(84,70,58)'; g.stroke();
    var R = rng(41); for (var i = 0; i < 14; i++) px(g, R() < .5 ? [255, 150, 60] : [200, 70, 30], Math.round(22 + R() * 21), Math.round(39 + (R() - .5) * 4));
    /* scorch up the drum's front under the rim */
    for (var j = 0; j < 40; j++) { var sx = Math.round(20 + R() * 26), sy = Math.round(42 + R() * 9); g.fillStyle = 'rgba(20,14,10,' + (.25 + R() * .3).toFixed(2) + ')'; g.fillRect(sx, sy, 1, 1); }
    /* the cardboard propped against the drum's front left, leaning back */
    var word = v || 'WORK', cb = cardboard(word, seedOf('hall:' + word), markerWidth(word) * 2 + 8, 16, 2);   /* the marker at two pixels, so the word reads on a phone */
    g.save(); g.translate(0, 60); g.transform(1, 0, -.12, 1, 0, 0); g.drawImage(cb, 0, 0); g.restore();
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, 60 + cb.height, cb.width + 2, 2);   /* its shadow on the ground */
    return { c: K.c, w: W, h: H, foot: [32, 81], hot: [0, 6, 52, 82], mouth: [32.5, 40], fire: true };
  }

  /* THE BAR: front (the counter: two drums, a plank, bottles, the coolers) and back (poles, the wire of bulbs, in a camp the tarp) */
  function bakeBar(v) {
    var camp = v === 'camp';
    var W = 272, H = 112, K = canvas(W, H), g = K.g, R = rng(73);
    put(g, 'coolers', 144, 22);
    [20, 92].forEach(function (dx) { g.fillStyle = 'rgba(0,0,0,.26)'; g.beginPath(); g.ellipse(dx + 24, 107, 15, 4, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.14)'; g.beginPath(); g.ellipse(dx + 34, 104, 12, 3.5, 0, 0, 7); g.fill(); });   /* each drum's own shadow, falling right like the town's */
    put(g, 'drum', 20, 52); put(g, 'drum', 92, 52);
    g.fillStyle = 'rgba(40,20,10,.18)'; g.fillRect(92 + 3, 54, 26, 50);   /* the second drum a shade older */
    /* the plank: its top face (seen from above at 45) and its front edge, wood grain, a knot, a crack */
    var x0 = 12, x1 = 146, yt = 50;
    for (var x = x0; x < x1; x++) for (var y = yt; y < yt + 9; y++) { var n = (R() - .5) * 16, gr = (Math.sin(x * .21 + y * 1.7) > .82) ? -18 : 0; px(g, [138 + n + gr, 106 + n + gr, 68 + n * .6 + gr], x, y); }
    for (var xx = x0; xx < x1; xx++) { px(g, [168, 134, 90], xx, yt); px(g, [80, 58, 38], xx, yt + 9, 1, 4); if (R() < .3) px(g, [64, 46, 30], xx, yt + 10); }
    px(g, [64, 46, 30], x0, yt, 1, 13); px(g, [64, 46, 30], x1 - 1, yt, 1, 13);
    g.fillStyle = 'rgb(84,60,36)'; g.beginPath(); g.ellipse(58, yt + 4, 2.4, 1.3, 0, 0, 7); g.fill();   /* a knot */
    for (var c2 = 0; c2 < 18; c2++) px(g, [86, 62, 40], 100 + c2, yt + 5 + Math.round(Math.sin(c2 * .7)));   /* a crack along the grain */
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x0, yt + 13, x1 - x0, 2);
    /* the bottles: homebrew in whatever bottle was left, a rag in one neck, two glasses */
    var BOT = [[[110, 62, 22], [196, 132, 70]], [[44, 86, 48], [110, 168, 116]], [[150, 166, 158], [226, 240, 232]], [[78, 48, 26], [150, 104, 60]], [[44, 86, 48], [110, 168, 116]], [[110, 62, 22], [196, 132, 70]], [[150, 166, 158], [226, 240, 232]]];
    var bx = [20, 29, 37, 46, 58, 68, 79, 90, 101, 112, 124, 134], glints = [];
    bx.forEach(function (x2, i) {
      if (i === 4 || i === 9) { px(g, [190, 196, 190], x2, yt - 1, 4, 4); px(g, [236, 240, 236], x2, yt - 1, 4, 1); px(g, [120, 90, 50], x2 + 1, yt + 1, 2, 2); return; }   /* a glass with a finger of it */
      var c = BOT[i % BOT.length], h = 10 + Math.round(R() * 6), w = 4, by = yt + 4;
      px(g, c[0], x2, by - h, w, h); px(g, c[1], x2 + 1, by - h + 1, 1, h - 3); px(g, [Math.max(0, c[0][0] - 30), Math.max(0, c[0][1] - 30), Math.max(0, c[0][2] - 30)], x2 + w - 1, by - h, 1, h);
      px(g, c[0], x2 + 1, by - h - 4, 2, 4); px(g, [40, 30, 22], x2 + 1, by - h - 5, 2, 1);   /* the neck and a cap */
      if (i === 6) { px(g, [214, 204, 186], x2, by - h - 8, 3, 3); px(g, [176, 160, 140], x2 + 1, by - h - 9, 2, 1); }   /* a rag in its neck */
      glints.push([x2 + 1, by - h + 2]);
    });
    var back = bakeBarBack(camp);
    return { c: K.c, w: W, h: H, foot: [110, 108], hot: [10, 10, 268, 110], glints: glints, back: back };
  }
  function bakeBarBack(camp) {
    var W = 230, H = 190, K = canvas(W, H), g = K.g, R = rng(91);
    var pl = 10, pr = 150, top = 52, foot = 184;   /* two poles behind the barman, their feet on the ground at foot */
    if (camp) {   /* the tarp: a blue poly roof over and behind the barman, its front hem on the pole tops, sagging, creased, roped back */
      var fy = top + 1, by2 = top - 40, L = pl - 9, Rr = pr + 13;
      g.strokeStyle = 'rgba(30,26,22,.85)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(L + 2, by2 + 1); g.lineTo(L - 6, by2 - 9); g.moveTo(Rr - 2, by2 + 1); g.lineTo(Rr + 7, by2 - 10); g.stroke();   /* the back corners roped out to stakes */
      /* pitched over a ridge rope: the back slope faces away (dark, short), the front slope faces the sun and the lens (lit), the
         belly between the grommets sags; the front hem is a darker fold */
      var yr = by2 + 15;
      for (var y = by2; y <= fy + 4; y++) for (var x = L; x <= Rr; x++) {
        var u = (x - L) / (Rr - L), sag = Math.sin(u * Math.PI);
        var sc = Math.sin(Math.PI * (((x - L + 4) % 11) / 11)), fe = fy + Math.round(sag * 3.5 + sc * 1.6), be = by2 + Math.round(sag * 2 + u * 5) + (R() < .07 ? 1 : 0), ry = yr + Math.round(sag * 2.5 + u * 2);   /* the hem droops between its grommets; the right back corner is tied lower */
        if (y > fe + 2 || y < be) continue;
        var sh, wr = .05 * Math.sin((x - L) * .55 + (y - ry) * 1.3) * (1 - Math.abs(((x - L) % 11) - 5.5) / 5.5);   /* wrinkles pulled toward each grommet */
        if (y < ry) sh = .66 + .08 * (y - be) / Math.max(1, ry - be) + (R() - .5) * .03;   /* the back slope, away from the sun */
        else if (y === ry) sh = 1.18;   /* the ridge catches the light */
        else if (y > fe - 1) sh = .48 + (R() - .5) * .04;   /* the hem's fold */
        else { var t = (y - ry) / Math.max(1, fe - ry); sh = 1.04 - .10 * t - .14 * sag * Math.sin(t * Math.PI) + wr + (R() - .5) * .045; }
        var dust = .5 + .5 * Math.sin(x * .09 + 1.3) * Math.sin(y * .21 + x * .03);   /* sun-faded, dust settled in the low parts */
        var front = y > ry, c0 = [Math.round(78 * sh), Math.round(108 * sh), Math.round(146 * sh)], mix = front ? Math.max(0, Math.min(.4, dust * .24 + (R() < .05 ? .14 : 0))) : dust * .08;
        px(g, [Math.round(c0[0] + (150 - c0[0]) * mix), Math.round(c0[1] + (132 - c0[1]) * mix), Math.round(c0[2] + (104 - c0[2]) * mix)], x, y);
      }
      [[L + 34, yr + 6, 7, 5], [L + 101, yr + 9, 9, 4]].forEach(function (st) { g.fillStyle = 'rgba(96,74,44,.32)'; g.beginPath(); g.ellipse(st[0], st[1], st[2], st[3], .2, 0, 7); g.fill(); });   /* water stains */
      px(g, [128, 126, 118], L + 62, yr + 4, 7, 5); px(g, [150, 148, 140], L + 62, yr + 4, 7, 1);   /* a square of duct tape over a hole */
      for (var rx = L - 4; rx <= Rr + 4; rx++) if (rx < L || rx > Rr) px(g, [36, 30, 24], rx, yr + Math.round(Math.sin(Math.max(0, Math.min(1, (rx - L) / (Rr - L))) * Math.PI) * 2.5));   /* the ridge rope past the tarp's ends */
      for (var gx = L + 4; gx < Rr - 2; gx += 11) px(g, [210, 206, 194], gx, fy + Math.round(Math.sin(((gx - L) / (Rr - L)) * Math.PI) * 3.5));   /* grommets on the hem */
      for (var tx = Rr - 22; tx < Rr - 6; tx++) if (R() < .6) g.clearRect(tx, by2 + Math.round(Math.sin(((tx - L) / (Rr - L)) * Math.PI) * 5), 1, 1 + Math.round(R() * 2));   /* a torn bite in the back edge */
      g.fillStyle = 'rgba(0,0,0,.16)'; g.beginPath(); g.moveTo(L + 6, foot - 4); g.lineTo(Rr + 10, foot - 4); g.lineTo(Rr + 22, foot - 34); g.lineTo(L + 18, foot - 34); g.closePath(); g.fill();   /* its shade on the ground behind the counter */
    }
    [pl, pr].forEach(function (x) { px(g, [86, 66, 44], x, top, 3, foot - top); px(g, [120, 94, 64], x, top, 1, foot - top); px(g, [52, 38, 26], x + 2, top, 1, foot - top); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 3, foot - 2, 9, 2); });
    /* the wire, sagging between the pole tops, the bulbs hanging off it */
    var bulbs = [];
    for (var x3 = pl + 2; x3 <= pr; x3++) { var u3 = (x3 - pl) / (pr - pl), y3 = top + 4 + Math.round(Math.sin(u3 * Math.PI) * 9); px(g, [24, 20, 18], x3, y3); }
    for (var b = 0; b < 7; b++) { var ub = (b + .6) / 7.2, xb = Math.round(pl + ub * (pr - pl)), yb = top + 4 + Math.round(Math.sin(ub * Math.PI) * 9);
      px(g, [24, 20, 18], xb, yb + 1, 1, 2); px(g, [60, 52, 44], xb - 1, yb + 3, 3, 1); bulbs.push([xb, yb + 5, b === 2 ? 'dead' : b === 5 ? 'flicker' : 'on']); }
    return { c: K.c, w: W, h: H, foot: [110, foot], bulbs: bulbs };
  }

  /* THE SCAVENGE GROUND: the gutted car behind, the open dumpster in front of its tail, the trash round them. v 'clean' = picked */
  function bakeLot(v) {
    var clean = v === 'clean', W = 300, H = 176, K = canvas(W, H), g = K.g, R = rng(clean ? 67 : 61);
    put(g, 'car', 0, 16);
    if (clean) {   /* the dumpster gone through: darker, on its own pixels only (never a box over the ground) */
      var T = canvas(PIECE.dumpster.r[2], PIECE.dumpster.r[3]); put(T.g, 'dumpster', 0, 0);
      T.g.globalCompositeOperation = 'source-atop'; T.g.fillStyle = 'rgba(14,10,8,.34)'; T.g.fillRect(0, 0, T.c.width, T.c.height);
      T.g.fillStyle = 'rgba(8,6,5,.45)'; T.g.fillRect(0, 0, T.c.width, 34);   /* its mouth emptied, dark inside */
      g.drawImage(T.c, 176, 66);
    } else put(g, 'dumpster', 176, 66);
    /* the trash round them: bags, a tyre, cans, paper; picked clean, everything that was in the dumpster is out on the ground */
    var bags = clean ? [[150, 150], [168, 160], [118, 164], [254, 166], [232, 172], [140, 170], [196, 172]] : [[156, 156], [170, 164]];
    bags.forEach(function (b, i) { var w = 17 + Math.round(R() * 6), h = 9 + Math.round(R() * 3);   /* a black trash bag slumped on the ground: a wide body, a small tied neck, plastic shine */
      g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(b[0] + 3, b[1], w * .6, h * .28, 0, 0, 7); g.fill();
      g.fillStyle = 'rgb(38,42,40)'; g.beginPath(); g.ellipse(b[0], b[1] - h * .36, w * .5, h * .4, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(b[0] + w * .1, b[1] - h * .55, w * .3, h * .28, .2, 0, 7); g.fill();
      px(g, [26, 28, 28], Math.round(b[0] + w * .18), Math.round(b[1] - h * .92), 2, 2); px(g, [52, 56, 54], Math.round(b[0] + w * .22), Math.round(b[1] - h * 1.04), 2, 1);   /* the tied neck */
      px(g, [104, 112, 108], Math.round(b[0] - w * .3), Math.round(b[1] - h * .78), 3, 1); px(g, [86, 94, 90], Math.round(b[0] - w * .34), Math.round(b[1] - h * .6), 2, 1); px(g, [70, 76, 72], Math.round(b[0] + w * .14), Math.round(b[1] - h * .48), 3, 1);   /* plastic shine */
      if (clean && i % 2 === 0) { px(g, [190, 180, 160], Math.round(b[0] + w * .3), Math.round(b[1] - 1), 3, 2); px(g, [150, 60, 40], Math.round(b[0] - w * .4), b[1], 2, 2); }   /* torn open, what was in it spilled */
    });
    g.strokeStyle = 'rgb(22,20,18)'; g.lineWidth = 3; g.beginPath(); g.ellipse(64, 156, 9, 4, 0, 0, 7); g.stroke(); g.strokeStyle = 'rgb(56,52,48)'; g.lineWidth = 1; g.beginPath(); g.ellipse(64, 155, 9, 4, 0, Math.PI, 7); g.stroke();   /* a tyre */
    for (var i = 0; i < (clean ? 22 : 10); i++) { var x = Math.round(30 + R() * 250), y = Math.round(150 + R() * 22); var k = R(); px(g, k < .4 ? [150, 150, 140] : k < .7 ? [176, 160, 120] : [120, 46, 34], x, y, k < .7 ? 2 : 1, 1); }   /* cans, paper, rags */
    var glints = clean ? [] : [[84, 42], [118, 36], [150, 50], [44, 74], [206, 70], [258, 78], [232, 92], [104, 108]];
    return { c: K.c, w: W, h: H, foot: [150, 170], hot: [4, 16, 292, 174], glints: glints, flash: clean ? null : [236, 80] };
  }

  /* ---------------------------------------------------------------- drawing, every frame */
  function beatOf(t0, now) { return (now - (t0 || 0)) / 500; }   /* 120 BPM */
  function hash(a, b) { return ((Math.imul((a | 0) + 1, 2654435761) ^ Math.imul((b | 0) + 7, 40503)) >>> 0); }
  /* o: {x, y (the foot, on the glass), k (glass px per source px), night, now, t0, dusk(canvas)->canvas, seed} */
  function drawBack(cx, B, o) {
    var k = o.k, x = o.x - B.foot[0] * k, y = o.y - B.foot[1] * k;
    soft(cx, k, true); cx.drawImage(o.night && o.dusk ? o.dusk(B.c) : B.c, Math.round(x), Math.round(y), Math.round(B.w * k), Math.round(B.h * k)); soft(cx, k, false);
    var bt = beatOf(o.t0, o.now), six = Math.floor(bt * 4);
    cx.save(); cx.globalCompositeOperation = 'lighter';
    B.bulbs.forEach(function (b, i) {
      var on = b[2] === 'on' || (b[2] === 'flicker' && hash(six, i * 13 + (o.seed | 0)) % 5 !== 0);
      var bx = x + b[0] * k, by = y + b[1] * k, r = (o.night ? 9 : 4) * k;
      if (!on) return;
      var a = (o.night ? .55 : .22) * (b[2] === 'flicker' ? .7 + .3 * Math.sin(bt * 9) : 1);
      var gr = cx.createRadialGradient(bx, by, 0, bx, by, r); gr.addColorStop(0, 'rgba(255,200,120,' + a.toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,160,80,0)');
      cx.fillStyle = gr; cx.fillRect(bx - r, by - r, r * 2, r * 2);
    });
    cx.restore();
    B.bulbs.forEach(function (b, i) {   /* the glass of each bulb, over its glow */
      var on = b[2] === 'on' || (b[2] === 'flicker' && hash(six, i * 13 + (o.seed | 0)) % 5 !== 0);
      cx.fillStyle = on ? (o.night ? 'rgb(255,236,190)' : 'rgb(250,222,160)') : 'rgb(58,52,46)';
      cx.fillRect(Math.round(x + (b[0] - 1) * k), Math.round(y + (b[1] - 1) * k), Math.max(1, Math.round(2 * k)), Math.max(1, Math.round(3 * k)));
    });
  }
  function soft(cx, k, on) { var d = (root.devicePixelRatio || 1); if (on && k * d > 2.05) { cx.imageSmoothingEnabled = true; try { cx.imageSmoothingQuality = 'medium'; } catch (e) {} } else cx.imageSmoothingEnabled = false; }   /* past twice its own pixels, softened as a camcorder's digital zoom is (CAMP FOUR's rule for the camp's ground) */
  function drawFront(cx, A, o) {
    var k = o.k, x = o.x - A.foot[0] * k, y = o.y - A.foot[1] * k, bt = beatOf(o.t0, o.now);
    soft(cx, k, true);
    cx.drawImage(o.night && o.dusk ? o.dusk(A.c) : A.c, Math.round(x), Math.round(y), Math.round(A.w * k), Math.round(A.h * k));
    soft(cx, k, false);
    if (A.fire) {   /* the fire: six keys, three a beat, out of the drum's mouth; sparks on the beat */
      var F = flames(), f = Math.floor(bt * 3) % 6, im = F[(f + (o.seed | 0)) % 6], fw = FLAME_W * k, fh = FLAME_H * k;
      var mx = x + A.mouth[0] * k, my = y + A.mouth[1] * k;
      cx.drawImage(im, Math.round(mx - fw / 2), Math.round(my - fh + 2 * k), Math.round(fw), Math.round(fh));
      for (var s = 0; s < 3; s++) { var ph = (bt + s / 3) % 1, sx = mx + ((hash(Math.floor(bt + s / 3), s) % 13) - 6) * k + Math.sin(ph * 5 + s) * 2 * k, sy = my - (8 + ph * 34) * k;
        cx.fillStyle = 'rgba(255,' + (200 - Math.round(ph * 90)) + ',90,' + (1 - ph).toFixed(2) + ')'; cx.fillRect(Math.round(sx), Math.round(sy), Math.max(1, Math.round(k)), Math.max(1, Math.round(k))); }
    }
    if (A.glints && A.glints.length) {   /* something in there catches the light: one glint a beat, hopping */
      var beat = Math.floor(bt), u = bt - beat, gi = A.glints[hash(beat, o.seed | 0) % A.glints.length];
      if (u < .45) { var gx = x + gi[0] * k, gy = y + gi[1] * k, e = Math.sin(u / .45 * Math.PI), L = (1.5 + 2.5 * e) * k, r2 = Math.max(2, 3.5 * k);
        cx.save(); cx.globalCompositeOperation = 'lighter';
        var gg = cx.createRadialGradient(gx, gy, 0, gx, gy, r2 * 1.6); gg.addColorStop(0, 'rgba(255,248,225,' + (.75 * e).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,240,210,0)'); cx.fillStyle = gg; cx.fillRect(gx - r2 * 1.6, gy - r2 * 1.6, r2 * 3.2, r2 * 3.2);
        cx.fillStyle = 'rgba(255,250,235,' + (.35 * e).toFixed(2) + ')'; var t1 = Math.max(1, Math.round(k * .6));
        cx.fillRect(Math.round(gx - L), Math.round(gy), Math.round(L * 2), t1); cx.fillRect(Math.round(gx), Math.round(gy - L), t1, Math.round(L * 2)); cx.restore(); }
    }
    if (A.flash && o.night) {   /* a flashlight dropped in the dumpster, still burning, its beam across the heap; it drops out now and then */
      var six = Math.floor(bt * 4); if (hash(six, 5) % 19 !== 0) {
        var fx = x + A.flash[0] * k, fy = y + A.flash[1] * k;
        cx.save(); cx.globalCompositeOperation = 'lighter';
        var gr = cx.createRadialGradient(fx, fy, 0, fx, fy, 70 * k); gr.addColorStop(0, 'rgba(230,236,255,.42)'); gr.addColorStop(1, 'rgba(200,210,255,0)');
        cx.fillStyle = gr; cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(fx - 78 * k, fy + 40 * k); cx.lineTo(fx - 50 * k, fy + 74 * k); cx.closePath(); cx.fill(); cx.restore();
        cx.fillStyle = 'rgb(240,244,255)'; cx.fillRect(Math.round(fx - k), Math.round(fy - k), Math.max(1, Math.round(2 * k)), Math.max(1, Math.round(2 * k)));
      }
    }
  }
  /* the light a thing throws on the ground (drawn before the people stand on it) and on the people (after them) */
  function light(cx, A, o, over) {
    var k = o.k, x = o.x - A.foot[0] * k, y = o.y - A.foot[1] * k, bt = beatOf(o.t0, o.now);
    if (A.fire) { var mx = x + A.mouth[0] * k, my = y + A.mouth[1] * k, fl = .85 + .15 * Math.sin(bt * 7.3) * Math.sin(bt * 3.1);
      var a = (o.night ? (over ? .18 : .5) : (over ? 0 : .08)) * fl; if (a <= 0) return;
      var r = (over ? 90 : 150) * k, cyy = over ? my + 6 * k : o.y - 4 * k;
      cx.save(); cx.globalCompositeOperation = 'lighter';
      var gr = cx.createRadialGradient(mx, cyy, 0, mx, cyy, r); gr.addColorStop(0, 'rgba(255,150,60,' + a.toFixed(3) + ')'); gr.addColorStop(.55, 'rgba(220,100,40,' + (a * .35).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(200,80,30,0)');
      cx.fillStyle = gr; if (over) cx.fillRect(mx - r, cyy - r, r * 2, r * 2); else { cx.save(); cx.translate(mx, cyy); cx.scale(1, .55); cx.translate(-mx, -cyy); cx.fillRect(mx - r, cyy - r, r * 2, r * 2); cx.restore(); }
      cx.restore(); }
  }
  /* the board on the front man's chest (a sandwich board: front and back), lifted a little on the beat: he holds it up to you */
  var BOARDS = {};
  function boardIm(word) { return BOARDS[word] || (BOARDS[word] = cardboard(word, seedOf('board:' + word), Math.max(17, (word.indexOf(' ') > 0 ? Math.max.apply(null, word.split(' ').map(markerWidth)) : markerWidth(word)) + 5), word.indexOf(' ') > 0 ? 14 : 9)); }
  function board(cx, fx, fy, H, word, dir, o) {
    var im = boardIm(word), side = dir === 'E' || dir === 'W', bt = beatOf(o.t0, o.now), lift = (Math.floor(bt) % 2 === 0 && bt % 1 < .25) ? Math.max(1, Math.round(H * .015)) : 0;
    var w = side ? H * .07 : H * .30, h = H * .21, x = fx - w / 2 + (dir === 'E' ? H * .03 : dir === 'W' ? -H * .03 : 0), y = fy - H * .66 - lift;
    cx.strokeStyle = 'rgba(40,30,22,.9)'; cx.lineWidth = Math.max(1, H * .008); cx.beginPath(); cx.moveTo(x + w * .2, y + 1); cx.lineTo(fx, fy - H * .80 - lift); cx.lineTo(x + w * .8, y + 1); cx.stroke();   /* the string round his neck */
    if (side) { cx.fillStyle = o.night ? 'rgb(84,68,46)' : 'rgb(150,120,80)'; cx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.round(h)); return; }
    cx.drawImage(o.night && o.dusk ? o.dusk(im) : im, Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  /* the thing itself catching the light (under his finger, or the first visit's glow): its own pixels, added */
  function lit(cx, A, o, a) {
    var k = o.k; cx.save(); cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a;
    if (A.back) { var B = A.back; cx.drawImage(B.c, Math.round(o.x - B.foot[0] * k), Math.round((o.backY != null ? o.backY : o.y) - B.foot[1] * k), Math.round(B.w * k), Math.round(B.h * k)); }
    cx.drawImage(A.c, Math.round(o.x - A.foot[0] * k), Math.round(o.y - A.foot[1] * k), Math.round(A.w * k), Math.round(A.h * k)); cx.restore();
  }
  /* the words the men write on their cardboard: draft:true */
  var WORDS = ['ANY WORK', 'WILL FIGHT', 'HAVE BOOTS', 'WORK 4 FOOD', '2 KIDS', 'CAN SHOOT', 'NO PAY OK'];
  function words(seed) { return WORDS[seed % WORDS.length]; }

  root.BohemiaPlaceSpots = { ART: ART, PIECE: PIECE, USES: USES, MAN_PX: MAN_PX, load: load, ready: ready, bake: bake, drawFront: drawFront, drawBack: drawBack,
    light: light, board: board, lit: lit, words: words, seedOf: seedOf, flames: flames };
})(typeof window !== 'undefined' ? window : this);
