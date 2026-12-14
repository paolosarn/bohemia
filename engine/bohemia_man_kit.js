/* ============================================================================
   BOHEMIA -- THE MAN IS PARTS (CHARACTER TEN, 12/6/26, VAMILY rule 518; Paolo 12/6: 'the character customization is bullshit and
   dog shit. It's terrible'; records/BOHEMIA_PAOLO_THE_CHARACTER_MAKER_IS_DOG_SHIT_12_6_26.md)

   THE ROOT, MEASURED: the chair (rule 263) picked one of 45 men rendered whole, because 'there is no renderer in the game'. A
   tap showed the nearest whole man who wore the part, so he never got his own hair on his own face in his own skin.
   NOW THE GAME PUTS HIM TOGETHER. tools/bohemia_character_the_kit.py rendered the main man ONCE on the one master rig with every
   part on him as its own layer (the base: him with a buzz and nothing else on his head; his own hair; the barber's cuts; the
   beards; the marks), every frame the game draws him in: the eight stills, the fight's eight columns, ANIMATION's breathing
   idle, and the head at portrait size with its four speaking mouths. This file lays the layers he picked on the base, frame by
   frame, and tints them: COLOUR BY TINT AT RUN TIME (518(b)): the rig's surfaces are light falling on paint and nothing
   else (the guide: roughness 1, no shine), so another paint is the same pixel times new over old, per channel, in linear
   light; the hair was rendered in one grey (kit.refs.hair), the skin in YOU's own (kit.refs.skin); the base's alpha says which
   pixels are skin (254) and which the scalp's buzz (253). Any skin, any hair colour, every combination a whole man.

   ONE ID, ONE WHOLE PERSON: the made man is the look 'main'. Every screen that draws a man by his look asks this file for
   'main' and gets HIS sheets, in the very formats it reads for anybody else:
     fight()    the fight's sheet: 25 columns by 8 facings in YOU's cell (144 x 161, his feet at 66, 110), so YOU's gun sheet
                sits in his hands (the kit is framed exactly as the fight's YOU: kit.fight.iou, measured at pack), packed as an
                atlas with its table (BohemiaSheets' and the fight's PackedSheet shape)
     idles()    ANIMATION's idle data for him (rig_idles' shape: cells [x, y, w, h, dx, dy] in the fight cell) and its picture
     stills()   his eight standing turns (BohemiaRigBodies' shape)
     map()      the map's people sheet (BOHEMIA_RIG_YOU's shape: the stand and six walk keys, eight turns)
     face(key, size) / faceSrc(key, size)   his talking head (rest A E O M), cut the way PORTRAIT hands a face off (1.25 heads
                square from the top of the head), at 64 and 128
   Nothing is composed until a page asks for the made man; a page with no made man never loads a byte of the kit (rule 512).
   THE CLOTHES ARE PARTS (CHARACTER ELEVEN 12/6, rule 518(a)): each outfit on the rail (THE MAKER'S RAIL, a data file a modder
   edits, beside the barber's book) is a base of its own, rendered by the same master rig in the same
   frame as YOU (the kit's tool checks the render size and the ground at pack), so every cut, beard and mark lies on it the
   same way and YOU's guns sit in his hands; the made man loads only the outfit he wears. kit.rail holds every outfit's front
   still for the maker's CLOTHES tiles (still()). A layer's tint is 'hair', 'skin' or 'none' (the clouded eye's milk).

     BohemiaManKit.load(cb)                  kit.json (cb(ok))
     BohemiaManKit.rows()                    what he can pick: outfit, skin, hair, colour, beard, mark ({id, label, hex?} each)
     BohemiaManKit.own()                     YOU as he stands (the origin's man): the default parts
     BohemiaManKit.random(seed)              a whole man by a seed
     BohemiaManKit.want(parts, cb)           every picture those parts need, in; cb()
     BohemiaManKit.frame(parts, name)        one body frame composed (a canvas on the kit's body box), or null
     BohemiaManKit.still(parts)              the whole man standing, facing us, from the rail (a CLOTHES tile), or null
     BohemiaManKit.face(parts, key, size)    his face, or null;  tile(parts, row, value, size) a maker tile's face
     BohemiaManKit.make(parts, cb)           every sheet of the made man, composed now (cb(ok)); the products below after
     BohemiaManKit.ready()                   the made man's sheets are composed
     BohemiaManKit.record()                  the record (localStorage bohemia.main.v1) when it is a made man, else null
   Words are attempts, draft:true. window.__MAN_KIT: what was composed and how long it took (the gate reads it).
   ============================================================================ */
(function (root) {
  'use strict';
  if (root.BohemiaManKit) return;
  var KEY = 'bohemia.main.v1', LOOK = 'main';
  var me = root.document && root.document.currentScript && root.document.currentScript.src;
  function base() { return root.BOHEMIA_MAN_KIT_BASE || (me ? me.replace(/engine\/bohemia_man_kit\.js.*$/, 'slices/man_kit/') : 'man_kit/'); }
  var K = null, kstate = 0, kwait = [];
  var T = root.__MAN_KIT = { loads: 0, made: 0, ms: 0, frames: 0, errors: [] };
  function load(cb) {
    if (kstate === 2 || kstate === 3) { if (cb) cb(kstate === 2); return; }
    if (cb) kwait.push(cb);
    if (kstate === 1) return;
    kstate = 1;
    var done = function (ok) { kstate = ok ? 2 : 3; var w = kwait; kwait = []; w.forEach(function (f) { try { f(ok); } catch (e) {} }); };
    try { fetch(base() + 'kit.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { K = j; if (j) prep(); done(!!j); }, function () { done(false); }); }
    catch (e) { done(false); }
  }
  /* the tables: six numbers a frame [atlas x, atlas y, w, h, x on the box, y on the box], little-endian uint16 */
  function table(b64) { var b = atob(b64), u = new Uint16Array(b.length >> 1); for (var i = 0; i < u.length; i++) u[i] = b.charCodeAt(i * 2) | (b.charCodeAt(i * 2 + 1) << 8); return u; }
  var FIDX = {}, BW = 0, BH = 0, FW = 0, FH = 0;
  function prep() {
    K.body_frames.forEach(function (n, i) { FIDX[n] = i; });
    K.face_frames.forEach(function (n, i) { FIDX['face:' + n] = i; });
    BW = K.body_box[2] - K.body_box[0]; BH = K.body_box[3] - K.body_box[1]; FW = K.face_box[2] - K.face_box[0]; FH = K.face_box[3] - K.face_box[1];
    K.base.t = table(K.base.cells); K.base.ft = table(K.base.face_cells);
    if (K.tiles) K.tiles.t = table(K.tiles.cells);
    /* THE CLOTHES ARE PARTS (CHARACTER ELEVEN, rule 518(a)): each outfit on the rail is a base of its own, framed as YOU's, so
       every cut, beard and mark lies on it the same; his own (the jacket) is the kit's base */
    (K.outfits || []).forEach(function (o) { if (!o.own) { o.t = table(o.cells); o.ft = table(o.face_cells); } });
    if (K.rail) K.rail.t = table(K.rail.cells);
  }
  function outfitOf(id) { var L = K && K.outfits || []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  /* the base he is laid on: his outfit's, or the kit's own (the jacket) */
  function baseOf(p) {
    var o = outfitOf(p && p.outfit);
    return o && !o.own && o.file ? { file: o.file, face_file: o.face_file, t: o.t, ft: o.ft } : { file: K.base.file, face_file: K.base.face_file, t: K.base.t, ft: K.base.ft };
  }

  /* ---- colour: the same pixel times new over old, per channel, in linear light ---- */
  var LIN = (function () { var t = new Float32Array(256); for (var i = 0; i < 256; i++) { var c = i / 255; t[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); } return t; })();
  function srgb(l) { if (l <= 0) return 0; if (l >= 1) return 255; return Math.round((l <= 0.0031308 ? l * 12.92 : 1.055 * Math.pow(l, 1 / 2.4) - 0.055) * 255); }
  function rgb(h) { h = String(h).replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  var LUTS = {};
  function lut(from, to, mul) {
    var k = from + '>' + to + '*' + (mul || 1); if (LUTS[k]) return LUTS[k];
    var a = rgb(from), b = rgb(to), out = [];
    for (var c = 0; c < 3; c++) { var r = LIN[b[c]] / Math.max(1e-4, LIN[a[c]]) * (mul || 1), u = new Uint8ClampedArray(256); for (var i = 0; i < 256; i++) u[i] = srgb(LIN[i] * r); out.push(u); }
    return (LUTS[k] = out);
  }

  /* ---- what he can pick (the barber's book through kit.json: a data file a modder edits) ---- */
  function rows() {
    if (!K) return null;
    var L = function (row) { return K.rows[row].map(function (id) { return { id: id, label: K.layers[id].label }; }); };
    var hair = [{ id: 'buzz', label: 'BUZZ' }, { id: 'bald', label: 'BALD' }].concat(L('hair'));
    var outfit = (K.outfits && K.outfits.length ? K.outfits : [{ id: 'jacket', label: 'LEATHER JACKET', own: true }]).map(function (o) { return { id: o.id, label: o.label }; });
    return { outfit: outfit, skin: K.skins, hair: hair, colour: K.hair_colours, beard: [{ id: null, label: 'NO BEARD' }].concat(L('beard')), mark: [{ id: null, label: 'NO MARK' }].concat(L('mark')) };
  }
  function own() { return { outfit: (K && K.own.outfit) || 'jacket', skin: K ? K.own.skin : 'chalk', hair: 'own', colour: K ? K.own.colour : 'platinum', beard: null, mark: null }; }
  /* THE DICE: a whole man from a number (the same number, the same man); the barber's book's odds: a beard 45 in 100, a mark 25 */
  function random(seed) {
    var R = rows(), st = (Math.floor(Number(seed) || 0) >>> 0) || 1;
    var u = function () { st = (st + 0x6D2B79F5) >>> 0; var t = Math.imul(st ^ (st >>> 15), st | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    var pick = function (a) { return a[Math.floor(u() * a.length) % a.length]; };
    var h = u(), skin = pick(R.skin).id, hair = h < 0.08 ? 'buzz' : h < 0.12 ? 'bald' : pick(R.hair.slice(2)).id, colour = pick(R.colour).id;
    var p = { skin: skin, hair: hair, colour: colour, beard: u() < 0.45 ? pick(R.beard.slice(1)).id : null, mark: u() < 0.25 ? pick(R.mark.slice(1)).id : null };
    p.outfit = pick(R.outfit).id;   /* drawn last, so a seed rolls the same head it always did */
    return p;
  }
  function hexOf(list, id, dflt) { for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i].hex; return dflt; }
  function clean(p) {
    var R = rows(), o = own(); p = p || {};
    var ok = function (list, v) { return list.some(function (x) { return x.id === v; }); };
    return { outfit: ok(R.outfit, p.outfit) ? p.outfit : o.outfit, skin: ok(R.skin, p.skin) ? p.skin : o.skin, hair: ok(R.hair, p.hair) ? p.hair : o.hair,
      colour: ok(R.colour, p.colour) ? p.colour : o.colour, beard: ok(R.beard, p.beard) ? p.beard : null, mark: ok(R.mark, p.mark) ? p.mark : null };
  }

  /* ---- the pictures: decoded once into pixels, let go after a make ---- */
  var PIX = {};
  function pix(file, cb) {
    var e = PIX[file];
    if (e && e.d) { cb(e); return; }
    if (e && e.bad) { cb(null); return; }
    if (!e) {
      e = PIX[file] = { d: null, w: [cb], bad: false }; T.loads++;
      var im = new root.Image(); im.crossOrigin = 'anonymous';
      im.onload = function () {
        try { var c = root.document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
          e.width = c.width; e.d = x.getImageData(0, 0, c.width, c.height).data; } catch (er) { e.bad = true; T.errors.push(String(er)); }
        var w = e.w; e.w = []; w.forEach(function (f) { f(e.bad ? null : e); });
      };
      im.onerror = function () { e.bad = true; T.errors.push('no ' + file); var w = e.w; e.w = []; w.forEach(function (f) { f(null); }); };
      im.src = base() + file;
      return;
    }
    e.w.push(cb);
  }
  var LT = {};
  function layerT(id, cb) {
    if (LT[id]) { cb(LT[id]); return; }
    fetch(base() + K.layers[id].json).then(function (r) { return r.json(); }).then(function (j) { LT[id] = { t: table(j.cells), ft: table(j.face_cells) }; cb(LT[id]); }, function () { cb(null); });
  }
  function active(p) {
    var out = [];
    if (p.hair && K.layers[p.hair]) out.push(p.hair);
    if (p.beard && K.layers[p.beard]) out.push(p.beard);
    if (p.mark && K.layers[p.mark]) out.push(p.mark);
    return out;
  }
  /* every picture these parts need: the base, and each part's sheet and table (body, face, or both); 'tile' is the front face
     only, every part from the one sheet of front faces (kit.tiles) but those named in `own` (what he wears, from their own sheets) */
  function want(p, cb, which, own) {
    if (!K) { load(function (ok) { if (ok) want(p, cb, which, own); else cb(false); }); return; }
    p = clean(p); which = which || 'both';
    var files = [], B = baseOf(p), ids = active(p);
    if (which === 'still') {   /* a CLOTHES tile: the rail (every outfit's front still) and his parts' own body sheets */
      files.push(K.rail ? K.rail.file : K.base.file); which = 'body';
    } else {
      if (which !== 'face' && which !== 'tile') files.push(B.file); if (which !== 'body') files.push(B.face_file);
    }
    if (which === 'tile') { files.push(K.tiles.file); ids = ids.filter(function (id) { return (own && own.indexOf(id) >= 0) || K.tiles.order.indexOf(id) < 0; }); which = 'face'; }
    ids.forEach(function (id) { if (which !== 'face') files.push(K.layers[id].file); if (which !== 'body') files.push(K.layers[id].face_file); });
    var n = files.length + ids.length, bad = false, fin = function (ok) { if (!ok) bad = true; if (--n === 0) cb(!bad); };
    if (!n) { cb(true); return; }
    files.forEach(function (f) { pix(f, function (e) { fin(!!e); }); });
    ids.forEach(function (id) { layerT(id, function (t) { fin(!!t); }); });
  }

  /* ---- one frame: the base, its skin and buzz tinted, the parts laid on in order, the ring round the whole man ---- */
  var RING = 8;
  function compose(p, idx, face, still, hd) {
    var W = hd ? hd.W : face ? FW : BW, H = hd ? hd.H : face ? FH : BH, out = new Uint8ClampedArray(W * H * 4), B = hd ? hd.base : baseOf(p);
    var skinHex = hexOf(K.skins, p.skin, K.refs.skin), hairHex = hexOf(K.hair_colours, p.colour, K.refs.hair);
    var SK = lut(K.refs.skin, skinHex), HR = lut(K.refs.hair, hairHex);
    var BZ = p.hair === 'bald' ? lut(K.refs.hair, skinHex, 0.9) : HR;   /* bald: the buzz shaved to his skin, a shade under it */
    var lay = function (file, t, at, tint, isBase) {
      var e = PIX[file]; if (!e || !e.d) return false;
      var i = at * 6, w = t[i + 2], h = t[i + 3]; if (!w) return true;
      var ax = t[i], ay = t[i + 1], ox = t[i + 4], oy = t[i + 5], src = e.d, sw = e.width;
      for (var y = 0; y < h; y++) {
        var so = ((ay + y) * sw + ax) * 4, dy = oy + y; if (dy < 0 || dy >= H) continue;
        var dofs = (dy * W + ox) * 4;
        for (var x = 0; x < w; x++, so += 4, dofs += 4) {
          var a = src[so + 3]; if (!a) continue;
          var L = tint;
          if (isBase) L = a === 254 ? SK : a === 253 ? BZ : null;
          if (L) { out[dofs] = L[0][src[so]]; out[dofs + 1] = L[1][src[so + 1]]; out[dofs + 2] = L[2][src[so + 2]]; }
          else { out[dofs] = src[so]; out[dofs + 1] = src[so + 1]; out[dofs + 2] = src[so + 2]; }
          out[dofs + 3] = 255;
        }
      }
      return true;
    };
    if (hd) { if (!lay(B.file, B.t, idx, null, true)) return null; }
    else if (still && K.rail) { var ri = K.rail.order.indexOf(p.outfit); if (ri < 0 || !lay(K.rail.file, K.rail.t, ri, null, true)) return null; }
    else if (!lay(face ? B.face_file : B.file, face ? B.ft : B.t, idx, null, true)) return null;
    /* where a part's pixels are: its own sheet, else (his front face only) the one sheet of every part's front face */
    var src = function (id) {
      var L = K.layers[id], lt = LT[id];
      if (hd) { var hl = HD.layers[id]; return hl && PIX['hd/' + hl.file] && PIX['hd/' + hl.file].d ? ['hd/' + hl.file, hl.t, idx] : null; }   /* a part with no 4x sheet is left off, never drawn at 1x on a 4x man */
      if (face) {
        if (lt && PIX[L.face_file] && PIX[L.face_file].d) return [L.face_file, lt.ft, idx];
        if (idx === FIDX['face:portrait_S'] && K.tiles && PIX[K.tiles.file] && PIX[K.tiles.file].d) { var j = K.tiles.order.indexOf(id); if (j >= 0) return [K.tiles.file, K.tiles.t, j]; }
        return null;
      }
      return lt && PIX[L.file] && PIX[L.file].d ? [L.file, lt.t, idx] : null;
    };
    var ids = active(p);
    if (p.hair === 'bald' || p.hair === 'buzz') ids = ids.filter(function (id) { return K.layers[id].row !== 'hair'; });
    /* the order a head is dressed in: the marks on the skin, the beard over them, the hair over all */
    ids.sort(function (a, b) { var o = { mark: 0, beard: 1, hair: 2 }; return o[K.layers[a].row] - o[K.layers[b].row]; });
    for (var j = 0; j < ids.length; j++) { var L = K.layers[ids[j]], at = src(ids[j]); if (!at) { T.missing = (T.missing | 0) + 1; continue; }
      lay(at[0], at[1], at[2], L.tint === 'skin' ? SK : L.tint === 'none' ? null : HR, false); }
    if (!face) {   /* THE RING (the rig's own, guide field: the silhouette's outer pixel N values darker), round the whole man as put together */
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var o = (y * W + x) * 4; if (!out[o + 3]) continue;
        if (x === 0 || y === 0 || x === W - 1 || y === H - 1 || !out[o - 1] || !out[o + 7] || !out[o - W * 4 + 3] || !out[o + W * 4 + 3]) {
          out[o] = Math.max(0, out[o] - RING); out[o + 1] = Math.max(0, out[o + 1] - RING); out[o + 2] = Math.max(0, out[o + 2] - RING); }
      }
    }
    T.frames++;
    return { w: W, h: H, d: out };
  }
  function canvasOf(f) {
    var c = root.document.createElement('canvas'); c.width = f.w; c.height = f.h;
    var x = c.getContext('2d'); var im = x.createImageData(f.w, f.h); im.data.set(f.d); x.putImageData(im, 0, 0); return c;
  }
  function frame(p, name) {
    if (!K || FIDX[name] === undefined) return null;
    var f = compose(clean(p), FIDX[name], false); return f ? canvasOf(f) : null;
  }
  /* ---- WIDE ONE 12/14 (ask row 1172; Paolo on his laptop: 'why is our guy so tiny on this big ass screen'): HIS EIGHT STANDING TURNS
     AT FOUR TIMES, for the barber's mirror on a big glass. The same parts rendered by the same rig at 4x its pixels
     (tools/bohemia_wide_one_the_mirror_at_four.py into man_kit/hd/), composed by the same code with the same tints. Loaded only when
     a mirror on a big glass asks; a phone never loads a byte of it. An outfit or a part with no 4x sheet: frameHD answers null and
     the mirror keeps the 1x kit. ---- */
  var HD = null, hdstate = 0, hdwait = [];
  function hdLoad(cb) {
    if (hdstate === 2 || hdstate === 3) { cb(hdstate === 2); return; }
    hdwait.push(cb); if (hdstate === 1) return; hdstate = 1;
    var done = function (ok) { hdstate = ok ? 2 : 3; var w = hdwait; hdwait = []; w.forEach(function (f) { try { f(ok); } catch (e) {} }); };
    try { fetch(base() + 'hd/hd.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j) { HD = j; HD.t = table(j.base.cells); Object.keys(j.outfits || {}).forEach(function (k) { j.outfits[k].t = table(j.outfits[k].cells); });
        Object.keys(j.layers || {}).forEach(function (k) { j.layers[k].t = table(j.layers[k].cells); }); HD.W = j.body_box[2] - j.body_box[0]; HD.H = j.body_box[3] - j.body_box[1]; }
      done(!!j); }, function () { done(false); }); } catch (e) { done(false); }
  }
  function hdBase(p) {
    var o = outfitOf(p.outfit);
    if (!o || o.own) return { file: 'hd/' + HD.base.file, t: HD.t };
    var h = HD.outfits[o.id]; return h ? { file: 'hd/' + h.file, t: h.t } : null;
  }
  function wantHD(p, cb) {
    load(function (ok) { if (!ok) { cb(false); return; } hdLoad(function (ok2) {
      if (!ok2) { cb(false); return; } p = clean(p); var b = hdBase(p); if (!b) { cb(false); return; }
      var files = [b.file].concat(active(p).filter(function (id) { return HD.layers[id]; }).map(function (id) { return 'hd/' + HD.layers[id].file; }));
      var n = files.length, bad = false; files.forEach(function (f) { pix(f, function (e) { if (!e) bad = true; if (--n === 0) cb(!bad); }); });
    }); });
  }
  function frameHD(p, facing) {
    if (!K || !HD) return null; p = clean(p); var i = HD.frames.indexOf(facing), b = hdBase(p); if (i < 0 || !b) return null;
    var f = compose(p, i, false, false, { W: HD.W, H: HD.H, base: b }); return f ? canvasOf(f) : null;
  }
  /* a CLOTHES tile: the whole man standing, facing us, in that outfit (the rail's front still) with his own head on */
  function still(p) {
    if (!K || FIDX.S === undefined) return null;
    var f = compose(clean(p), FIDX.S, false, true); return f ? canvasOf(f) : null;
  }
  /* THE FACE HANDED OFF THE WAY PORTRAIT HANDS IT OFF (tools/bohemia_portrait_the_head_from_the_model.py hand_off_window): a square
     1.25 heads wide from the top of what is drawn, centred on the head; widened when a wide cut would touch its sides */
  function window_(f) {
    var hp = K.face.head_px, side = Math.min(f.w, Math.round(hp * 1.25)), top = f.h, x0 = f.w, x1 = -1;
    for (var y = 0; y < f.h; y++) for (var x = 0; x < f.w; x++) if (f.d[(y * f.w + x) * 4 + 3]) { if (y < top) top = y; }
    var hx0 = f.w, hx1 = -1;
    for (var y2 = top; y2 < Math.min(f.h, top + hp); y2++) for (var x2 = 0; x2 < f.w; x2++) if (f.d[(y2 * f.w + x2) * 4 + 3]) { if (x2 < hx0) hx0 = x2; if (x2 > hx1) hx1 = x2; }
    if (hx1 < 0) return [0, 0, side];
    side = Math.max(side, Math.min(f.w, f.h - top, hx1 - hx0 + 3));
    for (var y3 = top; y3 < Math.min(f.h, top + side); y3++) for (var x3 = 0; x3 < f.w; x3++) if (f.d[(y3 * f.w + x3) * 4 + 3]) { if (x3 < x0) x0 = x3; if (x3 > x1) x1 = x3; }
    var cx = (hx1 - hx0 + 2 > Math.round(hp * 1.25)) ? ((hx0 + hx1 + 1) >> 1) : ((x0 + x1 + 1) >> 1);
    return [Math.max(0, Math.min(f.w - side, cx - (side >> 1))), top, side];
  }
  function faceFrom(f, win, size) {
    var c = canvasOf(f), o = root.document.createElement('canvas'); o.width = o.height = size;
    var x = o.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(c, win[0], win[1], win[2], win[2], 0, 0, size, size); return o;
  }
  function face(p, key, size) {
    if (!K) return null; p = clean(p);
    var nm = 'face:portrait_S' + (key && key !== 'rest' ? '_' + key : ''), idx = FIDX[nm]; if (idx === undefined) return null;
    var rest = compose(p, FIDX['face:portrait_S'], true); if (!rest) return null;
    var f = idx === FIDX['face:portrait_S'] ? rest : compose(p, idx, true); if (!f) return null;
    return faceFrom(f, window_(rest), size || 128);
  }
  /* a maker tile: the part on HIS head in his colours (the tiles sheet holds every part's front face; the base under it) */
  function tile(p, row, value, size) {
    if (!K) return null; p = clean(p);
    var q = { skin: p.skin, hair: p.hair, colour: p.colour, beard: p.beard, mark: p.mark };
    if (row === 'skin') q.skin = value; else if (row === 'colour') q.colour = value; else q[row] = value;
    return face(q, 'rest', size || 96);
  }

  /* ---- the made man's sheets, in the formats the screens read ---- */
  var MADE = null;
  function dirFrame(col, d) {   /* a fight column and a facing -> the kit's frame name */
    var m = /^([a-z]+)(?:@(\d+))?$/.exec(col), k = m[2] ? ('0' + m[2]).slice(-2) : '00';
    var clip = { stand: null, walk: 'Anim_0', aim: 'Aim', swing: 'Swing', hit: 'Hit', fall: 'Fall', carry: 'Carry', carrywalk: 'CarryWalk' }[m[1]];
    return clip ? clip + '_' + d + '_k' + k : d;
  }
  function packAtlas(cells, width) {   /* cells: [{f (frame), x0, y0 (where its box sits in the cell)}] -> atlas canvas + table */
    var P = 2, x = 0, y = 0, shelf = 0, at = [];
    cells.forEach(function (c) {
      if (!c || !c.w) { at.push(null); return; }
      if (x + c.w + P > width) { x = 0; y += shelf + P; shelf = 0; }
      at.push([x + 1, y + 1]); x += c.w + P; shelf = Math.max(shelf, c.h);
    });
    var H = y + shelf + P, A = root.document.createElement('canvas'); A.width = width; A.height = Math.max(4, H);
    var ax = A.getContext('2d'), im = ax.createImageData(A.width, A.height), D = im.data, t = new Uint16Array(cells.length * 6);
    cells.forEach(function (c, i) {
      var a = at[i]; if (!a) return;
      for (var yy = 0; yy < c.h; yy++) D.set(c.px.subarray(yy * c.w * 4, (yy + 1) * c.w * 4), ((a[1] + yy) * A.width + a[0]) * 4);
      t[i * 6] = a[0]; t[i * 6 + 1] = a[1]; t[i * 6 + 2] = c.ox; t[i * 6 + 3] = c.oy; t[i * 6 + 4] = c.w; t[i * 6 + 5] = c.h;
    });
    ax.putImageData(im, 0, 0);
    return { atlas: A, t: t };
  }
  /* a composed frame laid in a fight cell (cw x ch, YOU's): the cell pixel (cx, cy) is the kit's (cx + origin[0], cy + origin[1]);
     the fight's one-pixel day rim painted round him (COMBAT's pack, the rim colour from fight_rig.json); trimmed to what is drawn */
  function inCell(f, rim) {
    var F = K.fight, cw = F.w, ch = F.h, o = F.origin, x0 = cw, y0 = ch, x1 = -1, y1 = -1;
    var cell = new Uint8ClampedArray(cw * ch * 4);
    for (var y = 0; y < f.h; y++) { var cy = y - o[1]; if (cy < 1 || cy >= ch - 1) continue;
      for (var x = 0; x < f.w; x++) { var s = (y * f.w + x) * 4; if (!f.d[s + 3]) continue; var cx = x - o[0]; if (cx < 1 || cx >= cw - 1) continue;
        var d = (cy * cw + cx) * 4; cell[d] = f.d[s]; cell[d + 1] = f.d[s + 1]; cell[d + 2] = f.d[s + 2]; cell[d + 3] = 255; } }
    if (rim) for (var y2 = 0; y2 < ch; y2++) for (var x2 = 0; x2 < cw; x2++) {
      var q = (y2 * cw + x2) * 4; if (cell[q + 3] === 255) continue;
      var n = (x2 > 0 && cell[q - 1] === 255) || (x2 < cw - 1 && cell[q + 7] === 255) || (y2 > 0 && cell[q - cw * 4 + 3] === 255) || (y2 < ch - 1 && cell[q + cw * 4 + 3] === 255);
      if (n) { cell[q] = rim[0]; cell[q + 1] = rim[1]; cell[q + 2] = rim[2]; cell[q + 3] = rim[3]; }
    }
    for (var y3 = 0; y3 < ch; y3++) for (var x3 = 0; x3 < cw; x3++) if (cell[(y3 * cw + x3) * 4 + 3]) { if (x3 < x0) x0 = x3; if (x3 > x1) x1 = x3; if (y3 < y0) y0 = y3; if (y3 > y1) y1 = y3; }
    if (x1 < 0) return { w: 0 };
    var w = x1 - x0 + 1, h = y1 - y0 + 1, px = new Uint8ClampedArray(w * h * 4);
    for (var yy = 0; yy < h; yy++) px.set(cell.subarray(((y0 + yy) * cw + x0) * 4, ((y0 + yy) * cw + x1 + 1) * 4), yy * w * 4);
    return { w: w, h: h, ox: x0, oy: y0, px: px, full: cell };
  }
  /* NEVER CHOPPY (rule 480(c)): the work is cut into slices of a few milliseconds with the page's own turn between them (a message
     channel: a hidden frame is never throttled), so a phone slowed four times never holds a frame past 50 ms while he is made */
  var SLICE_MS = 6;
  function later(f) { try { if (typeof MessageChannel !== 'undefined') { var ch = new MessageChannel(); ch.port1.onmessage = function () { ch.port1.close(); f(); }; ch.port2.postMessage(0); return; } } catch (e) {} setTimeout(f, 0); }
  function now() { return root.performance ? performance.now() : Date.now(); }
  function slices(tasks, done) {
    var i = 0, step = function () { var t = now(); try { while (i < tasks.length && now() - t < SLICE_MS) tasks[i++](); } catch (e) { T.errors.push(String(e && e.stack || e)); done(false); return; }
      T.slices = (T.slices | 0) + 1; if (i < tasks.length) later(step); else done(true); };
    later(step);
  }
  function make(p, cb) {
    var t0 = now();
    want(p, function (ok) {
      if (!ok) { if (cb) cb(false); return; }
      p = clean(p);
      var F = K.fight, rim = F.rim, cache = {}, tasks = [];
      var get = function (name) { return cache[name] || (cache[name] = compose(p, FIDX[name], false)); };
      /* the fight: YOU's 25 columns, his 8 facings */
      var cells = [], fullCells = {};
      F.dirs.forEach(function (d, r) { F.cols.forEach(function (col, c) { tasks.push(function () { var fr = get(dirFrame(col, d)); var ce = fr ? inCell(fr, rim) : { w: 0 }; cells[r * F.cols.length + c] = ce; if (c <= 6) fullCells[r + ':' + c] = ce; }); }); });
      /* the idle: ANIMATION's poses in his eight facings, cut to what is drawn, placed back in the fight cell */
      var icells = [], poses = {};
      K.idles.forEach(function (pose, pi) { poses[pose] = [];
        K.dirs.forEach(function (d) { var at = icells.length; icells.push(null); poses[pose].push(at);
          tasks.push(function () { var fr = get('IdleBare_' + d + '_k' + ('0' + pi).slice(-2)); icells[at] = fr ? inCell(fr, null) : { w: 0 }; }); }); });
      /* the stills: his eight turns standing (the rig's stills, his fight stand) */
      var stills = {};
      K.dirs.forEach(function (d) { tasks.push(function () { var fr = get(d); if (!fr) return; var ce = inCell(fr, null); var c = root.document.createElement('canvas'); c.width = ce.w; c.height = ce.h;
        var cx = c.getContext('2d'), im = cx.createImageData(ce.w, ce.h); im.data.set(ce.px); cx.putImageData(im, 0, 0);
        c.foot = ce.h; c.mid = F.foot[0] - ce.ox; stills[d] = c; }); });   /* foot: his soles' row (the trim's bottom), mid: his feet's column */
      /* his face: rest and the four mouths, at 64 and 128 */
      var faces = {};
      ['rest', 'A', 'E', 'O', 'M'].forEach(function (k) { [64, 128].forEach(function (sz) { tasks.push(function () { var c = face(p, k, sz); if (c) faces[k + '_' + sz] = c; }); }); });
      var fight = null, idles = null, map = null;
      tasks.push(function () { var fp = packAtlas(cells, 1024);
        fight = { meta: { w: F.w * F.cols.length, h: F.h * F.dirs.length, cw: F.w, ch: F.h, cols: F.cols.length, rows: F.dirs.length, t: fp.t, look: LOOK, made: 'kit' }, atlas: fp.atlas }; });
      tasks.push(function () { if (!icells.length) return;   /* no idle in this kit: every screen stands him in his still, as for any man with no idle pictures */
        var ip = packAtlas(icells, 2048), icell = [];
        for (var i = 0; i < icells.length; i++) { var q = i * 6; icell.push([ip.t[q], ip.t[q + 1], ip.t[q + 4], ip.t[q + 5], ip.t[q + 2], ip.t[q + 3]]); }
        idles = { data: { fight: LOOK + '.webp', foot: F.foot, sheets: { bare: { file: LOOK + '_bare.webp', cells: icell } }, poses: { bare: poses }, made: 'kit' }, img: ip.atlas }; });
      /* the map: RUN's cut of the fight's YOU into the people's format (tools/bohemia_run_the_main_man_on_the_map.py), from his own cells */
      tasks.push(function () {
        var MW = 98, MH = 143, MF = 135, dx = (MW >> 1) - F.foot[0], dy = (MF - 2) - (F.foot[1] + 8);
        var mc = root.document.createElement('canvas'); mc.width = MW * 7; mc.height = MH * F.dirs.length;
        var mx = mc.getContext('2d'), mim = mx.createImageData(mc.width, mc.height), MD = mim.data;
        F.dirs.forEach(function (d, r) { for (var c = 0; c < 7; c++) { var ce = fullCells[r + ':' + c]; if (!ce || !ce.w) continue;
          for (var yy = 0; yy < F.h; yy++) { var ty = yy + dy; if (ty < 0 || ty >= MH) continue;
            for (var xx = 0; xx < F.w; xx++) { var tx = xx + dx; if (tx < 0 || tx >= MW) continue; var s0 = (yy * F.w + xx) * 4; if (!ce.full[s0 + 3]) continue;
              var o2 = ((r * MH + ty) * mc.width + c * MW + tx) * 4; MD[o2] = ce.full[s0]; MD[o2 + 1] = ce.full[s0 + 1]; MD[o2 + 2] = ce.full[s0 + 2]; MD[o2 + 3] = ce.full[s0 + 3]; } } } });
        mx.putImageData(mim, 0, 0);
        map = { meta: { what: 'the made man on the map (CHARACTER TEN, rule 518): his own stand and walk, cut as RUN cuts the fight\'s YOU', walks: ['you'], w: MW, h: MH, foot: MF, cols: 7, gangs: ['you'], dirs: F.dirs, made: 'kit' }, img: mc }; });
      slices(tasks, function (good) {
        if (!good || !fight) { if (cb) cb(false); return; }
        cells = icells = fullCells = cache = null;
        var old = MADE;
        MADE = { parts: p, fight: fight, idles: idles, stills: stills, map: map, faces: faces, urls: {}, at: Date.now(), recAt: (record() || {}).at || null };
        if (old) try { Object.keys(old.urls || {}).forEach(function (k) { if (/^blob:/.test(old.urls[k])) URL.revokeObjectURL(old.urls[k]); }); } catch (e) {}
        /* a face is handed to the screens as an address (BohemiaCrewFaces draws by address): each canvas as a blob */
        var keys = Object.keys(faces), n = keys.length;
        var fin = function () { T.made++; T.ms = Math.round(now() - t0); T.parts = p; release(); if (cb) cb(true);
          try { (root.__MAN_KIT_WAIT || []).splice(0).forEach(function (f) { f(); }); } catch (e) {} };
        if (!n || !faces.rest_128.toBlob) { keys.forEach(function (k) { MADE.urls[k] = faces[k].toDataURL('image/png'); }); fin(); return; }
        keys.forEach(function (k) { faces[k].toBlob(function (b) { try { MADE.urls[k] = b ? URL.createObjectURL(b) : faces[k].toDataURL('image/png'); } catch (e) { MADE.urls[k] = faces[k].toDataURL('image/png'); } if (--n === 0) fin(); }); });
      });
    }, 'both');
  }
  /* the pixels of the parts let go once his sheets are made (rule 512: a phone keeps his sheets, never the kit) */
  function release() { Object.keys(PIX).forEach(function (k) { if (PIX[k].d) delete PIX[k]; }); }

  function record() { try { var m = JSON.parse(root.localStorage.getItem(KEY) || 'null'); return m && m.look === LOOK && m.parts ? m : null; } catch (e) { return null; } }
  /* THE SCREENS ASK, THE KIT MAKES: a screen that draws 'main' asks ready(); the first ask on a page with a made man loads the kit
     and makes his sheets (the screen draws him the frame they land); a record written since (the barber) makes him again, and
     until then the screens keep the man they had */
  var RQ = { at: 0, r: null }, MAKING = false;
  function rec() { var t = Date.now(); if (t - RQ.at > 500) { RQ.at = t; RQ.r = record(); } return RQ.r; }
  function ready() {
    var r = rec();
    if (r && !MAKING && (!MADE || MADE.recAt !== r.at)) {
      MAKING = true;
      load(function (ok) { if (!ok) { MAKING = false; return; } make(r.parts, function () { MAKING = false; }); });
    }
    return !!MADE;
  }
  function owns(look) { return look === LOOK; }
  /* a screen that needs him before he is made: cb() once he is */
  function whenReady(cb) { if (MADE) { cb(); return; } (root.__MAN_KIT_WAIT = root.__MAN_KIT_WAIT || []).push(cb); ready(); }
  function boot() { ready(); }
  /* THE FIGHT (slices/BOHEMIA_FIGHT.html): his look is YOU's entry with his own sheet (YOU's cell, YOU's feet, YOU's guns), his sheet
     the fight's own PackedSheet over his composed atlas, his face on the turn strip his composed face at the strip's size */
  function intoFight(rig) { if (!rig || !rig.looks || !rig.looks.you || rig.looks[LOOK]) return; rig.looks[LOOK] = Object.assign({}, rig.looks.you, { file: LOOK + '.webp', kind: 'made', rig: 'slices/man_kit/kit.json' }); }
  /* every screen gets its OWN picture of his atlas (a bitmap, decoded once, drawn straight from the GPU's copy, as the fight holds its
     sheets): a screen that lets its sheets go closes its own, never the one the next screen is handed */
  function fightSheet(PS, src) {
    return new Promise(function (res) {
      if (!record()) { res(null); return; }
      whenReady(function () { var F = MADE.fight;
        var give = function (A) { var P = new PS(F.meta, A, src); try { A.src = src; } catch (e) {} res(P); };
        if (typeof root.createImageBitmap === 'function') root.createImageBitmap(F.atlas).then(give, function () { give(copy(F.atlas)); }); else give(copy(F.atlas)); });
    });
  }
  function copy(c) { var o = root.document.createElement('canvas'); o.width = c.width; o.height = c.height; o.getContext('2d').drawImage(c, 0, 0); return o; }
  function faceCanvas(size) {
    if (!MADE || !MADE.faces.rest_128) return null; size = size || 128; var k = 'rest_' + size; if (MADE.faces[k]) return MADE.faces[k];
    var c = root.document.createElement('canvas'); c.width = c.height = size; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(MADE.faces.rest_128, 0, 0, size, size);
    return (MADE.faces[k] = c);
  }
  function faceSrc(key, size) { if (!MADE) return null; var k = (key || 'rest') + '_' + ((size || 128) > 64 ? 128 : 64); return MADE.urls[k] || MADE.urls['rest_' + ((size || 128) > 64 ? 128 : 64)] || null; }

  root.BohemiaManKit = { KEY: KEY, LOOK: LOOK, load: load, loaded: function () { return K; }, rows: rows, own: own, random: random, clean: clean,
    want: want, frame: frame, still: still, face: face, tile: tile, wantHD: wantHD, frameHD: frameHD, hd: function () { return HD; }, outfit: function (id) { return outfitOf(id); }, make: make, ready: ready, owns: owns, record: record, boot: boot, whenReady: whenReady,
    fight: function () { return MADE && MADE.fight; }, idles: function () { return MADE && MADE.idles; }, stills: function () { return MADE && MADE.stills; },
    map: function () { return MADE && MADE.map; }, faceSrc: faceSrc, faceCanvas: faceCanvas, intoFight: intoFight, fightSheet: fightSheet, made: function () { return MADE; } };
  try { if (root.document && record()) setTimeout(ready, 0); } catch (e) {}
})(typeof window !== 'undefined' ? window : this);
