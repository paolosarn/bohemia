/* ==========================================================================
   THE FREEWAY AT A FREEWAY TOWN'S CORNERS (BOWL ONE 12/15/26, VAMILY rule 649(c), ask row 1186)

   PAOLO 12/15 (his screen records/paolo_screens/PAOLO_THE_FREEWAY_CORNERS_HIGHLIGHTER_12_15_26.png, the CARAVANS' settlement screen
   with its top-left and bottom-right corners coloured yellow): 'any settlement that gets that freeway shit, I don't know if it's just
   the caravans or it could be anyone, whatever you think is best... If I play on my laptop or I flip my phone sideways... no matter
   what the angle... the different corner angles can just have some of that freeway vibe on that, and then there's, like, a little more
   shadows'.

   Every town whose ground on the map touches a freeway (the map says so when it opens the town: place.freeway, from the town's own
   blocks and the blocks round them, slices/BOHEMIA_CITY_WORLD.html townFreeway) wears two pieces of the freeway at the corners of
   whatever the glass shows: the top-left, the mainline on its columns with a slip ramp coming down under its shade; the bottom-right,
   the freeway's lanes with a gantry and its green sign hanging from one bolt. Each is a 3-D render at the town pictures' own camera
   and pixel (tools/bohemia_bowl_one_the_freeway_corners_12_15_26.py, day and night, its shade caught on the ground under it), laid
   with its anchor on the corner of the glass in the picture's own pixels, worked out once for each picture and each size of glass
   (the phone upright, sideways, a laptop), so a pan moves it with the town and a turn of the glass lays it again. Nothing is drawn
   until its own picture is in (standing screen law 15). No tap, no word.
   The town screen calls BohemiaFreewayCorners.draw(cx, view, s, VAR, night) once a frame, after the picture and NEON ONE's pieces,
   before the people. BohemiaFreewayCorners.on = false is the page test's switch, never the game's; .force = true draws it on a town
   the map did not mark (the gate's eye only).
   [analog horror] one sodium head over a road nobody drives still comes on at dusk; it buzzes, and on the beat it drops out.
   ========================================================================== */
(function (root) {
  'use strict';
  var FC = root.BohemiaFreewayCorners = { on: true, force: false, data: null, ims: {}, fw: false, camp: false, key: null, g: null, drew: [], err: null };
  var BASE = 'freeway_corners/';
  try {
    fetch(BASE + 'freeway_corners.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { FC.data = j; }).catch(function (e) { FC.err = String(e); });
  } catch (e) { FC.err = String(e); }
  /* the map's word on this town: is its ground by a freeway (a new place is not, until the map says so) */
  root.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'BOHEMIA_SETTLEMENT_OPEN') { FC.fw = !!(d.place && d.place.freeway); FC.camp = !!d.camp; FC.key = null; }
  });
  function img(f) { var im = FC.ims[f]; if (!im) { im = FC.ims[f] = new Image(); im.decoding = 'async'; im.src = BASE + f; } return im; }
  function inIm(im) { return !!(im && im.complete && im.naturalWidth); }
  function hash(a, b) { return ((Math.imul((a | 0) + 1, 2654435761) ^ Math.imul((b | 0) + 7, 40503)) >>> 0) / 4294967296; }

  /* the glass in the picture's pixels, once a picture and a size of glass */
  function glass(view, s, VAR) {
    var pw = VAR.px ? VAR.px[0] : 2060, ph = VAR.px ? VAR.px[1] : 1092, src = (VAR.pic && VAR.pic.src) || VAR.src || '';
    var key = src + '|' + Math.round(view.W) + 'x' + Math.round(view.H) + '|' + pw + 'x' + ph;
    if (FC.key !== key) {
      var F = root.FIT, g = F && F.glassPic && F.glassPic.length === 4 ? F.glassPic : [(0 - view.ox) / s, (0 - view.oy) / s, (view.W - view.ox) / s, (view.H - view.oy) / s];
      FC.g = [Math.max(0, g[0]), Math.max(0, g[1]), Math.min(pw, g[2]), Math.min(ph, g[3])]; FC.key = key;
    }
    return FC.g;
  }

  FC.draw = function (cx, view, s, VAR, night) {
    FC.drew = []; FC.night = !!night;
    if (!FC.on || !(FC.fw || FC.force) || FC.camp || !FC.data || !FC.data.pieces || !VAR) return;
    var g = glass(view, s, VAR), now = performance.now(), P = FC.data.pieces;
    for (var id in P) {
      var p = P[id], im = img(night ? p.files.night : p.files.day);
      if (!inIm(im)) continue;   /* no stand-in while loading */
      var ax = p.corner === 'br' ? g[2] : g[0], ay = p.corner === 'br' ? g[3] : g[1];
      var x0 = view.ox + (ax - p.anchor[0]) * s, y0 = view.oy + (ay - p.anchor[1]) * s, w = p.size[0] * s, h = p.size[1] * s;
      cx.save(); cx.imageSmoothingEnabled = s < 0.999; cx.drawImage(im, x0, y0, w, h); cx.restore();
      FC.drew.push({ id: id, corner: p.corner, x: Math.round(x0), y: Math.round(y0), w: Math.round(w), h: Math.round(h) });
      if (!night || !p.glows) continue;
      /* the sodium head: a warm pool that buzzes, and on the beat (120 BPM) now and then drops out for a key */
      var beat = Math.floor(now / 500), key3 = Math.floor(now / (500 / 3));
      for (var i = 0; i < p.glows.length; i++) {
        var G = p.glows[i], off = hash(beat, i + 17) < 0.12 && (key3 % 3) === 1, buzz = 0.86 + 0.14 * hash(key3, i + 3);
        if (off) continue;
        var gx = x0 + G.at[0] * s, gy = y0 + G.at[1] * s, r = Math.max(6, G.r_px * s * 2.2), rgb = G.rgb || [255, 170, 80];
        cx.save(); cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = 0.5 * buzz;
        var gr = cx.createRadialGradient(gx, gy, 0, gx, gy, r);
        gr.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.55)'); gr.addColorStop(0.35, 'rgba(' + rgb[0] + ',' + Math.round(rgb[1] * 0.8) + ',' + Math.round(rgb[2] * 0.6) + ',0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = gr; cx.fillRect(gx - r, gy - r, 2 * r, 2 * r); cx.restore();
      }
    }
  };
})(typeof window !== 'undefined' ? window : this);
