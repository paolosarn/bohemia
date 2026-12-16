/* ==== __THE_MAP_MARKERS_ARE_REAL__ (MARKERS ONE, 12/15/26; ask row 1229; standing screen law 13, no placeholder ever; COLOUR IS TERRITORY)
   PAOLO 12/15, over his screen of the map with six markers circled in red: 'LOOK BROT THESE FUCKING SLOP LOGOS I COLORED IN RED ARE SO
   DOGSHIT MAN COME THE FUCK ON'. Every one was a few flat squares painted with fillRect: the road blocks (an orange-and-cream pixel bar,
   a cream slab, grey dashes, a sand triangle), the lairs (a rust slab with four bone pixels: his brown bus), the camps (a grey triangle,
   a square of the flag's colour, an orange square), the robot yards, the ruins and masts (pixel columns), and every flag a black stick
   with a rectangle on it.

   NOW each is a real thing in the valley: modelled in Blender and rendered at the map's own camera (30 degrees up, the grid at 45, the
   master rig's sun, film and wear, its contact shadow caught on the ground) by tools/bohemia_markers_one_the_map_markers_are_real_12_15_26.py
   into ONE sheet (map_markers/real/markers.webp, .json). ONE FAMILY, ONE RULER: every marker is half its true size beside his men and is
   drawn with the men's own ruler (the wagon's: a man at full size is 98 art px; MAP_PERSON_K x MAP_PEOPLE_K), so it shrinks and grows
   with the people at every zoom and reads the same on the phone and the laptop. COLOUR IS TERRITORY: a camp's tarps and every banner
   are a second, white layer (markers_tint.webp) multiplied by the owner's colour here, live, so one picture is every faction's.
   What lives is drawn live on the beat: a camp's fire and a drum's flicker, a dead machine's red eye, a work lamp, a mast's red light.
   NOTHING STANDS IN (screen law 15): until the sheet is in, a marker is not drawn at all; the sheet is asked once the door is open
   (never under the title), 2 pictures, about 0.5 MB.

   BohemiaMarkers.draw(id, sx, footY, o)   o: { tint: '#hex', gx, gy (the block, for depth with the city), alpha, k (a size factor) }
                                           -> the box it drew { x, y, w, h, fire: [x, y] } or null (not in yet)
   BohemiaMarkers.banner(px, footY, tall, col, beat)   a banner on its pole, its foot at (px, footY), the pole 'tall' CSS px
   BohemiaMarkers.ready()                  the sheet is in
   MARKERS.on = false is the way before (the painted squares), for a checker's red only.
   Gate: gates/the_map_markers_are_real_gate.js. Record: records/BOHEMIA_MARKERS_ONE_THE_MAP_MARKERS_ARE_REAL_12_15_26.md. ==== */
(function (root) {
  'use strict';
  var M = root.MARKERS = root.MARKERS || { on: true };
  var S = { state: 0, j: null, im: null, tim: null, cache: new Map(), drew: {}, tinted: 0, err: null };
  root.BohemiaMarkersState = S;
  var BASE = 'map_markers/real/';
  function behindDoor() { try { return typeof mapBehindTheDoor === 'function' && mapBehindTheDoor(); } catch (e) { return false; } }
  function load() {
    if (S.state) return S.state === 2;
    if (behindDoor()) return false;
    S.state = 1;
    var got = 0, j = null, im = new Image(), tim = new Image();
    function one() { if (++got < 3) return; S.j = j; S.im = im; S.tim = tim; S.state = 2; try { if (typeof render === 'function' && typeof MODE !== 'undefined' && MODE === 'city') render(); } catch (e) {} }
    function bad(e) { S.state = 3; S.err = String(e && e.message || e || 'load'); }
    try {
      fetch(BASE + 'markers.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (!d || !d.cells) return bad('json'); j = d; one(); }, bad);
      im.decoding = 'async'; tim.decoding = 'async';
      im.onload = one; tim.onload = one; im.onerror = bad; tim.onerror = bad;
      im.src = BASE + 'markers.webp'; tim.src = BASE + 'markers_tint.webp';
    } catch (e) { bad(e); }
    return false;
  }
  function ready() { return M.on !== false && load(); }
  /* the men's ruler: the size a 98-px man is drawn at (the wagon's own: slices/bohemia_map_work.js mapWagonPart) */
  function ruler() {
    var pk = 2 / 3, k = 1;
    try { pk = MAP_PERSON_K; } catch (e) {}
    try { k = MAP_PEOPLE_K; } catch (e) {}
    return 56 * pk * k * 100 / 112 / ((S.j && S.j.man_px) || 98);
  }
  /* a cell with its cloth in the owner's colour: the white cloth multiplied by the colour, cut to the cloth, laid over the cell */
  function tinted(id, c, col) {
    var key = id + '|' + col, hit = S.cache.get(key); if (hit) { S.cache.delete(key); S.cache.set(key, hit); return hit; }
    var cv = document.createElement('canvas'); cv.width = c.w; cv.height = c.h;
    var x = cv.getContext('2d'); x.imageSmoothingEnabled = false;
    x.drawImage(S.im, c.x, c.y, c.w, c.h, 0, 0, c.w, c.h);
    var t = document.createElement('canvas'); t.width = c.w; t.height = c.h;
    var y = t.getContext('2d'); y.imageSmoothingEnabled = false;
    y.drawImage(S.tim, c.x, c.y, c.w, c.h, 0, 0, c.w, c.h);
    y.globalCompositeOperation = 'multiply'; y.fillStyle = col; y.fillRect(0, 0, c.w, c.h);
    y.globalCompositeOperation = 'destination-in'; y.drawImage(S.tim, c.x, c.y, c.w, c.h, 0, 0, c.w, c.h);
    x.drawImage(t, 0, 0);
    S.cache.set(key, cv); S.tinted++;
    while (S.cache.size > 48) S.cache.delete(S.cache.keys().next().value);
    return cv;
  }
  function G() { try { return g; } catch (e) { return null; } }   /* the map's own context: a page-level binding, not a window property */
  function beatNow() { try { return mapArtBeat() | 0; } catch (e) { return 0; } }
  function nightNow() { try { return !!isNight(); } catch (e) { return false; } }
  /* the live light: a fire's flicker on the beat, a red eye, a lamp, a mast's blink; drawn over the thing, in light */
  function lights(c, x0, y0, z, b) {
    var gl = c.glows || []; if (!gl.length) return;
    var g = G(); if (!g) return;
    var night = nightNow();
    g.save();
    for (var i = 0; i < gl.length; i++) {
      var L = gl[i], px = x0 + L.at[0] * z, py = y0 + L.at[1] * z;
      if (L.fire) {
        var fl = 0.75 + 0.25 * ((b * 7 + i * 3) % 4) / 3, r = Math.max(2, L.r_px * z * (night ? 1.5 : 0.8)) * fl;
        var gr = g.createRadialGradient(px, py, 0, px, py, r);
        gr.addColorStop(0, 'rgba(255,214,120,' + (night ? 0.75 : 0.55) * fl + ')'); gr.addColorStop(0.35, 'rgba(255,128,40,' + (night ? 0.42 : 0.28) * fl + ')'); gr.addColorStop(1, 'rgba(255,90,20,0)');
        g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill();
        g.globalCompositeOperation = 'source-over';
        g.fillStyle = (b % 2) ? '#ffd27a' : '#ff8a2a'; var f = Math.max(1, Math.round(2 * z * 3) / 3); g.fillRect(Math.round(px - f), Math.round(py - f * 2), f * 2, f * 2);
      } else if (L.blink) {
        if (b % 2) { var rr = Math.max(2, 5 * z * 3); var gb = g.createRadialGradient(px, py, 0, px, py, rr); gb.addColorStop(0, 'rgba(255,60,40,0.95)'); gb.addColorStop(1, 'rgba(255,40,30,0)');
          g.globalCompositeOperation = 'lighter'; g.fillStyle = gb; g.beginPath(); g.arc(px, py, rr, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; }
      } else if (L.eye) {
        if ((b + i) % 3) { g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,60,40,' + (night ? 0.9 : 0.5) + ')'; g.beginPath(); g.arc(px, py, Math.max(1.5, 3 * z * 3), 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; }
      } else if (L.lamp && night) {
        var rl = Math.max(3, L.r_px * z * 4); var gl2 = g.createRadialGradient(px, py, 0, px, py, rl); gl2.addColorStop(0, 'rgba(255,230,170,0.6)'); gl2.addColorStop(1, 'rgba(255,220,150,0)');
        g.globalCompositeOperation = 'lighter'; g.fillStyle = gl2; g.beginPath(); g.arc(px, py, rl, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over';
      }
    }
    g.restore();
  }
  function draw(id, sx, footY, o) {
    o = o || {};
    if (!ready()) return null;
    var c = S.j.cells[id]; if (!c) return null;
    var g = G(); if (!g) return null;
    var z = ruler() * (o.k || 1), w = c.w * z, h = c.h * z;
    var x0 = sx - c.foot[0] * z, y0 = footY - c.foot[1] * z;
    try { if (x0 > CVW + 20 || y0 > CVH + 20 || x0 + w < -20 || y0 + h < -20) return { x: x0, y: y0, w: w, h: h, off: true }; } catch (e) {}
    var src = (c.tint && o.tint) ? tinted(id, c, o.tint) : null, b = beatNow();
    var dpr = 1; try { dpr = (typeof CV_DPR === 'number' && CV_DPR) || 1; } catch (e) {}
    var down = z * dpr < 0.75;   /* drawn smaller than its own pixels (a laptop at one device pixel a point): averaged, never a shimmer of dropped pixels */
    var paint = function () {
      g.imageSmoothingEnabled = down; if (down) g.imageSmoothingQuality = 'high';
      var a0 = g.globalAlpha; if (o.alpha != null) g.globalAlpha = a0 * o.alpha;
      if (src) g.drawImage(src, 0, 0, c.w, c.h, x0, y0, w, h);
      else g.drawImage(S.im, c.x, c.y, c.w, c.h, x0, y0, w, h);
      g.globalAlpha = a0;
    };
    var had = null;
    try { if (o.gx != null && typeof mapDepthRef === 'function' && typeof MAP_DEPTH !== 'undefined') { had = MAP_DEPTH.ref; MAP_DEPTH.ref = mapDepthRef(o.gx, o.gy); } } catch (e) {}
    try { if (typeof mapDepthBlit === 'function') mapDepthBlit(paint, x0, y0, w, h, true); else paint(); } catch (e) { paint(); }
    try { if (o.gx != null) MAP_DEPTH.ref = had; } catch (e) {}
    if (o.lights !== false) lights(c, x0, y0, z, b);
    S.drew[id] = (S.drew[id] | 0) + 1;
    try { if (typeof MAP_DREW !== 'undefined' && MAP_DREW) MAP_DREW.markers = (MAP_DREW.markers | 0) + 1; } catch (e) {}
    var fire = null; (c.glows || []).forEach(function (L) { if (L.fire && !fire) fire = [x0 + L.at[0] * z, y0 + L.at[1] * z]; });
    return { x: x0, y: y0, w: w, h: h, z: z, fire: fire };
  }
  /* a banner on a real pole, for every flag the map stands (mapFlagDraw): the pole as tall as it was asked, the cloth in the colour */
  function banner(px, footY, tall, col, beat) {
    if (!ready()) return null;
    var id = (beat | 0) % 2 ? 'banner_1' : 'banner_0', c = S.j.cells[id]; if (!c) return null;
    var g = G(); if (!g) return null;
    var z = Math.max(0.05, tall / Math.max(1, c.foot[1] - 2)), w = c.w * z, h = c.h * z, x0 = px - c.foot[0] * z, y0 = footY - c.foot[1] * z;
    var src = tinted(id, c, col || '#8f8672');
    var dpr = 1; try { dpr = (typeof CV_DPR === 'number' && CV_DPR) || 1; } catch (e) {}
    var m = g.getTransform ? g.getTransform() : null, sc = m ? Math.abs(m.a) : 1;
    g.save(); g.imageSmoothingEnabled = z * sc < 0.75; if (z * sc < 0.75) g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.w, c.h, x0, y0, w, h); g.restore();
    S.drew[id] = (S.drew[id] | 0) + 1;
    return { x: x0, y: y0, w: w, h: h };
  }
  /* smoke that stands up off a fire or a burned roof: soft puffs rising on the clock and leaning off the wind, never a column of squares
     (WORLD 7's camps, a raided town's roofs); its size on the men's ruler like everything here */
  function smoke(sx, sy, o) {
    o = o || {}; var g = G(); if (!g) return false;
    var z = ruler() * (o.k || 1) * 3, t = ((root.performance && performance.now()) || 0) / 1000, lean = o.lean == null ? 1 : o.lean, a0 = o.alpha == null ? 0.8 : o.alpha;
    var dark = o.dark ? 0.55 : 1, N = 9;
    g.save();
    for (var i = 0; i < N; i++) {
      var u = ((i / N) + t * 0.09 + (o.seed || 0) * 0.137) % 1, rise = u * 62 * z, r = (3 + u * 13) * z;
      var x = sx + lean * Math.pow(u, 1.6) * 22 * z + Math.sin(t * 0.7 + i * 1.7) * 1.5 * z, y = sy - 4 * z - rise;
      var tone = o.light ? Math.round(88 + u * 118) : Math.round((78 + u * 70) * dark), al = a0 * (u < 0.08 ? u / 0.08 : 1) * (1 - u) * 0.85;   /* o.light (OUTSIDE TWO 12/16, ask row 1295): a camp's wood smoke, sooty and dense at the fire, pale where it thins and catches the light: part of it reads on any ground */
      var gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(' + tone + ',' + (tone - 4) + ',' + (tone - 8) + ',' + al + ')'); gr.addColorStop(1, 'rgba(' + tone + ',' + (tone - 4) + ',' + (tone - 8) + ',0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    g.restore();
    S.drew.smoke = (S.drew.smoke | 0) + 1;
    return true;
  }
  /* one place, one look: a lair or a camp picks its variant from its own block (the same place is the same wreck every time he passes;
     no two neighbours the same thing a dozen times over the map) */
  var VARIANTS = { lair: ['lair', 'lair_pickup', 'lair_sedan'], camp: ['camp', 'camp_carts'] };
  function pick(base, x, y) {
    var L = VARIANTS[base]; if (!L) return base;
    var h = Math.imul((x | 0) * 73856093 ^ (y | 0) * 19349663, 2654435761) >>> 0, id = L[h % L.length];
    return (S.j && S.j.cells[id]) ? id : base;
  }
  root.BohemiaMarkers = { draw: draw, banner: banner, smoke: smoke, ready: ready, ruler: ruler, pick: pick, variants: VARIANTS, state: S, cell: function (id) { return S.j && S.j.cells[id] || null; } };
})(typeof window !== 'undefined' ? window : this);
