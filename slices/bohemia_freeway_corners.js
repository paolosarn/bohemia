/* ==========================================================================
   THE FREEWAY AT A FREEWAY TOWN'S CORNERS (BOWL ONE 12/15/26, VAMILY rule 649(c), ask row 1186)
   AND IT STANDS ON ITS OWN FEET (BOWL TWO 12/15/26, ask row 1195)

   PAOLO 12/15 (his screen records/paolo_screens/PAOLO_THE_FREEWAY_CORNERS_HIGHLIGHTER_12_15_26.png, the CARAVANS' settlement screen
   with its top-left and bottom-right corners coloured yellow): 'any settlement that gets that freeway shit, I don't know if it's just
   the caravans or it could be anyone, whatever you think is best... If I play on my laptop or I flip my phone sideways... no matter
   what the angle... the different corner angles can just have some of that freeway vibe on that, and then there's, like, a little more
   shadows'.
   PAOLO 12/15, BOWL ONE's corner on the Remnants' screen (records/paolo_screens/PAOLO_THE_FREEWAY_LEG_ON_A_WALL_12_15_26.png):
   'this looks decent just keep in mind that freeway leg doesnt look organic especially when just slappen ontop of a buildings wall
   and shit not looking pysically possible pls'.

   Every town whose ground on the map touches a freeway (the map says so when it opens the town: place.freeway, from the town's own
   blocks and the blocks round them, slices/BOHEMIA_CITY_WORLD.html townFreeway) wears two pieces of the freeway at the corners of
   whatever the glass shows: the top-left, the mainline coming down off its viaduct; the bottom-right, the freeway's lanes with a gantry
   and its green sign hanging from one bolt. Each deck is a 3-D render at the town pictures' own camera and pixel, laid with its anchor
   on the corner of the glass in the picture's own pixels, worked out once for each picture and each size of glass (the phone upright,
   sideways, a laptop), so a pan moves it with the town and a turn of the glass lays it again.
   BOWL TWO: THE DECK'S LEGS ARE NOT IN ITS PICTURE. They were baked in at fixed places, so wherever the glass sat on a town a leg stood
   on whatever was there (the barber's roof edge and wall). Now the screen stands them: it knows the deck's line in the ground's metres
   (freeway_corners.json geometry), so for every metre along it, and a few metres either side of its middle (a hammerhead may sit off
   centre), it knows where a pier's foot would land on the town picture. A foot may land only where its whole footing (the pad, the
   dirt round it, the lean-to at its base) is out of every building, wall, roof, stall and prop the picture holds (COOK's measured
   boxes, the same ones the town's people walk round) and off every shop's front. Piers go 16 to 46 m apart, about 34 (the real
   viaducts' 25 to 60), chosen together so the deck is held end to end, a leg on the glass wherever the ground lets one stand; a deck with no room for a leg anywhere along a stretch slides
   a few metres along its line, or a little toward its corner, until it has. Then: the shade on the ground, the piers back to front
   (each cut at the deck's underside), the deck over them. The footings join the town's blocks so nobody walks through them.
   Nothing is drawn until its own picture is in (standing screen law 15). No tap, no word.
   The town screen calls BohemiaFreewayCorners.draw(cx, view, s, VAR, night) once a frame, after the picture and NEON ONE's pieces,
   before the people. BohemiaFreewayCorners.on = false is the page test's switch, never the game's; .force = true draws it on a town
   the map did not mark (the gate's eye only); .plant = 'wall' puts a leg back on a building (the gate's planted red, never the game's).
   [analog horror] one sodium head over a road nobody drives still comes on at dusk; it buzzes, and on the beat it drops out. A tally
   of days scratched on a pier at the height a man can reach.
   ========================================================================== */
(function (root) {
  'use strict';
  var FC = root.BohemiaFreewayCorners = { on: true, force: false, plant: null, data: null, ims: {}, fw: false, camp: false, key: null, g: null, drew: [], plans: {}, err: null };
  var BASE = 'freeway_corners/';
  var N_TRY = [0, -1.5, 1.5, -3, 3, -4.5, -5.5];                /* metres off the deck's middle a column may stand (a 15 m deck, a 2.4 m column; minus is the near side, toward the glass) */
  var SLIDES = [[0, 0], [4, 0], [-4, 0], [0, 2], [8, 0], [-8, 0], [4, 2], [-4, 2], [0, 4], [8, 2], [-8, 2], [4, 4], [-4, 4], [8, 4], [-8, 4]];   /* metres along the deck's line, and toward its own corner: never so far its picture leaves the glass's corner (its anchor's 380 px, BR's 270) */
  var MARGIN = 6;                                                /* px of clear ground round a footing, in the picture's pixels */
  try {
    fetch(BASE + 'freeway_corners.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { FC.data = j; FC.key = null; }).catch(function (e) { FC.err = String(e); });
  } catch (e) { FC.err = String(e); }
  /* the map's word on this town: is its ground by a freeway (a new place is not, until the map says so) */
  root.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'BOHEMIA_SETTLEMENT_OPEN') { FC.fw = !!(d.place && d.place.freeway); FC.camp = !!d.camp; FC.key = null; if (FC.tierSet) { FC.tierSet = null; FC.walkDirty = true; } FC.setBlocks = null; }
  });
  function img(f) { var im = FC.ims[f]; if (!im) { im = FC.ims[f] = new Image(); im.decoding = 'async'; im.src = BASE + f; } return im; }
  function inIm(im) { return !!(im && im.complete && im.naturalWidth); }
  function hash(a, b) { return ((Math.imul((a | 0) + 1, 2654435761) ^ Math.imul((b | 0) + 7, 40503)) >>> 0) / 4294967296; }

  /* the town's own blocks (never the footings this put there itself) and its shop fronts, in the picture's pixels */
  /* COOK's measured boxes for the picture on the glass: a town's own picture carries them (VAR.pic.blocks, the arena's pit added), a
     tier's picture reads them from settlement_walk.json (the screen's own walkBlocks, which is not on the window) */
  try { fetch('settlement_walk.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { FC.tierWalk = j && j.pictures || null; FC.key = null; }).catch(function () {}); } catch (e) {}
  function rawBlocks(VAR) {
    if (!VAR) return null;
    if (VAR.pic) return VAR.pic.blocks || null;
    var t = FC.tierWalk && FC.tierWalk[VAR.src]; return t ? (FC.tierSet && FC.tierSet.src === VAR.src ? FC.tierSet.blocks : t.blocks) : null;
  }
  function townBlocks(VAR) { return (rawBlocks(VAR) || []).filter(function (b) { return b && !b.fwFoot; }); }
  function townFronts(VAR) {
    var out = [], B = (VAR && VAR.boxes) || {};
    for (var k in B) { var b = B[k]; if (!b || b.length !== 4 || k === 'lot' || k === 'build') continue; out.push([b[0], b[3] - 4, b[2], b[3] + 64]); }   /* the keeper and his customers stand just under a door's box */
    return out;
  }
  function hits(r, list) { for (var i = 0; i < list.length; i++) { var b = list[i]; if (r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]) return true; } return false; }

  /* the glass in the picture's pixels, once a picture and a size of glass */
  function glass(view, s, VAR) {
    var pw = VAR.px ? VAR.px[0] : 2060, ph = VAR.px ? VAR.px[1] : 1092;
    var F = root.FIT, g = F && F.glassPic && F.glassPic.length === 4 ? F.glassPic : [(0 - view.ox) / s, (0 - view.oy) / s, (view.W - view.ox) / s, (view.H - view.oy) / s];
    return [Math.max(0, g[0]), Math.max(0, g[1]), Math.min(pw, g[2]), Math.min(ph, g[3])];
  }

  /* one deck on one picture: where it lies, where its piers stand */
  function planPiece(p, g, pw, ph, BL, FR, piers) {
    var G = p.geometry, ppm = p.ppm, ax = p.corner === 'br' ? g[2] : g[0], ay = p.corner === 'br' ? g[3] : g[1];
    var O = [ax - p.anchor[0], ay - p.anchor[1]];
    if (!G || !piers || !piers.variants || !piers.variants.length) return { origin: O, slide: [0, 0], piers: [], held: true, legacy: true };
    var V = piers.variants, fb = V.reduce(function (a, v) { var b = v.foot_box; return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]; }, V[0].foot_box.slice()), cw = V[0].column_px,   /* whichever of them stands there, its ground is clear */ sp = piers.span_m || [16, 34, 46];
    var X = function (x) { return (x - G.x_left) * ppm; }, Y = function (y, z) { return (G.v_top - G.sq * y - z) * ppm; };
    function at(s, n) { return [G.p0[0] + G.ax[0] * s + G.nx[0] * n, G.p0[1] + G.ax[1] * s + G.nx[1] * n]; }
    function tryOne(du, dv, maxSpan) {
      var sx = (G.ax[0] * du + G.nx[0] * dv) * ppm, sy = -G.sq * (G.ax[1] * du + G.nx[1] * dv) * ppm, ox = O[0] + sx, oy = O[1] + sy;
      var S0 = G.s0, S1 = G.s1, cand = [];
      for (var s = S0; s <= S1; s++) {
        var zu = G.z_under[s - S0], best = null;
        /* the deck's middle here, drawn or not: a pier may stand only under deck that is in the piece's picture (or off the town altogether) */
        var c = at(s, 0), dx = X(c[0]), dy = Y(c[1], zu + 0.85);
        var deckInPiece = dx > 8 && dx < p.size[0] - 8 && dy > 8 && dy < p.size[1] - 8;
        for (var k = 0; k < N_TRY.length; k++) {
          var n = N_TRY[k], q = at(s, n), fx = ox + X(q[0]), fy = oy + Y(q[1], 0);
          /* how much of the column shows under the deck: at 45 degrees a wide deck hides a column under its middle unless it is high.
             The deck's near edge's underside at the foot's own x (s2 along) stands vis metres above the foot on the glass */
          var s2 = Math.round(s + G.nx[0] * (G.w / 2 + n) / G.ax[0]), zu2 = G.z_under[Math.max(0, Math.min(S1 - S0, s2 - S0))];
          var vis = zu2 + G.sq * (G.w / 2 + n) * (G.ax[1] * G.nx[0] / G.ax[0] - G.nx[1]);
          var R = [fx + fb[0] - MARGIN, fy + fb[1] - MARGIN, fx + fb[2] + MARGIN, fy + fb[3] + MARGIN];
          var colR = [fx + cw[0], fy - zu * ppm, fx + cw[1], fy];
          var B0 = [fx + fb[0], fy + fb[1], fx + fb[2], fy + fb[3]];
          var seen = !(B0[2] <= 0 || B0[0] >= pw || B0[3] <= 0 || B0[1] >= ph) || !(colR[2] <= 0 || colR[0] >= pw || colR[3] <= 0 || colR[1] >= ph);
          /* on the glass he holds: 40 px of its column at least (a pan can show the rest of the picture, so 'seen' is the picture's) */
          var onGl = Math.min(colR[2], g[2]) - Math.max(colR[0], g[0]) >= 40 && Math.min(colR[3], g[3]) - Math.max(colR[1], g[1]) >= 60;
          var deckOnTown = ox + dx > 0 && ox + dx < pw && oy + dy > 0 && oy + dy < ph;
          if (seen && !deckInPiece && deckOnTown) continue;     /* a column under nothing drawn */
          if (seen && (hits(R, BL) || hits(R, FR))) continue;   /* its footing on a building, a wall, a stall, a prop or a shop's front */
          var shows = seen && onGl && vis >= 1.8, own = Math.abs(n) * 0.5 + (shows ? -2.5 - Math.min(3, vis) * 0.3 : seen ? 0.5 : 0);
          if (!best || own < best.own) best = { s: s, n: n, fx: fx, fy: fy, zu: zu, seen: seen, onGlass: shows, vis: Math.round(vis * 10) / 10, own: own, box: B0 };
        }
        if (best) cand.push(best);
      }
      /* the piers together: the deck held from end to end, 16 to maxSpan m apart, near the ideal, near the middle, shown ones fewer */
      var N = cand.length, cost = new Array(N), prev = new Array(N), ends = [];
      for (var i = 0; i < N; i++) {
        var ci = cand[i], own = ci.own;   /* near the deck's middle; a leg he can see, where the ground lets it stand, is the freeway standing */
        cost[i] = Infinity; prev[i] = -1;
        if (ci.s - S0 <= maxSpan) { cost[i] = own + (ci.s - S0 < sp[0] ? 0 : 0); }   /* the deck's own end, past the town, is held off it */
        for (var j = i - 1; j >= 0; j--) {
          var gap = ci.s - cand[j].s; if (gap > maxSpan) break; if (gap < sp[0] || cost[j] === Infinity) continue;
          var cc = cost[j] + own + (gap - sp[1]) * (gap - sp[1]) * 0.02;
          if (cc < cost[i]) { cost[i] = cc; prev[i] = j; }
        }
        if (cost[i] < Infinity && S1 - ci.s <= maxSpan) ends.push(i);
      }
      if (!ends.length) return null;
      var bi = ends[0]; for (var e = 1; e < ends.length; e++) if (cost[ends[e]] < cost[bi]) bi = ends[e];
      var out = []; for (var t = bi; t >= 0; t = prev[t]) out.unshift(cand[t]);
      return { origin: [ox, oy], slide: [du, dv], piers: out, held: true, cost: cost[bi] + Math.abs(du) * 0.4 + Math.abs(dv) * 1.2, maxSpan: maxSpan };
    }
    var dvs = p.corner === 'br' ? -1 : 1;   /* toward its own corner, never over more of the town */
    for (var pass = 0; pass < 2; pass++) {
      var ms = pass ? 60 : sp[2];
      for (var k2 = 0; k2 < SLIDES.length; k2++) { var r = tryOne(SLIDES[k2][0], SLIDES[k2][1] * dvs, ms); if (r) return r; }
    }
    return { origin: O, slide: [0, 0], piers: [], held: false };   /* no room anywhere: the deck is not drawn at all (never a deck on nothing) */
  }

  FC._planPiece = function (p, g, pw, ph, BL, FR) { return planPiece(p, g, pw, ph, BL, FR, FC.data && FC.data.piers); };   /* the gate's and the record's own eye */
  function plant(pl, p, BL) {
    /* THE GATE'S PLANTED RED: one shown leg moved back onto a building, the way BOWL ONE's stood */
    if (!pl || !pl.piers || !pl.piers.length) return;
    var any = pl.piers.some(function (q) { return q.seen; });
    for (var i = 0; i < pl.piers.length; i++) { var q = pl.piers[i]; if (!q.seen && any) continue;
      q.seen = true;   /* a leg past the glass is brought onto it, onto a building (the glass upright shows none of its own) */
      var best = null; BL.forEach(function (b) { var bx = (b[0] + b[2]) / 2, by = b[3] - 20, d = Math.hypot(bx - q.fx, by - q.fy); if (!best || d < best.d) best = { d: d, x: bx, y: by }; });
      if (best) { var dx = best.x - q.fx, dy = best.y - q.fy; q.fx += dx; q.fy += dy; q.box = [q.box[0] + dx, q.box[1] + dy, q.box[2] + dx, q.box[3] + dy]; q.planted = true; }
      return; }
  }

  function plans(VAR, g, pw, ph) {
    var BL = townBlocks(VAR), FR = townFronts(VAR), P = FC.data.pieces, out = {};
    for (var id in P) { out[id] = planPiece(P[id], g, pw, ph, BL, FR, FC.data.piers); if (FC.plant === 'wall') plant(out[id], P[id], BL); }
    /* the footings join the town's blocks: nobody walks through a pier */
    try {
      var feet = []; for (var k in out) (out[k].piers || []).forEach(function (q) { if (!q.seen) return; var b = [Math.round(q.box[0]), Math.round(q.box[1] + (q.box[3] - q.box[1]) * 0.35), Math.round(q.box[2]), Math.round(q.box[3])]; b.fwFoot = 1; feet.push(b); });
      var mine = BL.concat(feet);
      if (VAR.pic) VAR.pic.blocks = mine;
      else FC.tierSet = { src: VAR.src, blocks: mine };   /* the screen's walkBlocks reads it for a tier's picture */
      FC.setBlocks = mine; FC.walkDirty = true;   /* the town screen drops its walk grid on this (its WALK is not on the window) */
    } catch (e) { FC.setBlocks = FC.setBlocks || BL; }
    FC.blocksUsed = BL.length; FC.frontsUsed = FR.length; FC.blocksSeen = BL; FC.frontsSeen = FR;   /* what the gate reads back */
    return out;
  }

  /* how many footings the town's own walk reads (the gate's eye: the screen's walkBlocks is not on the window) */
  FC.walkFeet = function () { var V = FC.lastVAR, b = V && V.pic ? V.pic.blocks : (V && FC.tierSet && FC.tierSet.src === V.src ? FC.tierSet.blocks : null); return b ? b.filter(function (q) { return q && q.fwFoot; }).length : -1; };
  FC.draw = function (cx, view, s, VAR, night) {
    FC.drew = []; FC.night = !!night; FC.lastVAR = VAR;
    if (!FC.on || !(FC.fw || FC.force) || FC.camp || !FC.data || !FC.data.pieces || !VAR) { if (FC.tierSet) { FC.tierSet = null; FC.walkDirty = true; } return; }   /* no freeway here: no footings in its walk */
    var pw = VAR.px ? VAR.px[0] : 2060, ph = VAR.px ? VAR.px[1] : 1092, src = (VAR.pic && VAR.pic.src) || VAR.src || '';
    var g = glass(view, s, VAR), bl = rawBlocks(VAR);
    if (!bl) return;   /* the town's ground is not measured yet: no deck before its legs can be stood (law 15) */
    var key = src + '|' + g.map(Math.round).join(',') + '|' + pw + 'x' + ph + '|' + (FC.plant || '') + '|' + Object.keys(VAR.boxes || {}).length;
    if (FC.key !== key || (bl && FC.setBlocks && bl !== FC.setBlocks) || (bl && !FC.setBlocks)) { FC.g = g; FC.plans = plans(VAR, g, pw, ph); FC.key = key; FC.src = src; FC.srcKind = VAR.pic ? 'towns' : 'tier'; FC.pw = pw; FC.ph = ph; }
    var now = performance.now(), P = FC.data.pieces, PV = FC.data.piers, when = night ? 'night' : 'day';
    for (var id in P) {
      var p = P[id], pl = FC.plans[id], f = p.files[when];
      if (!pl || !pl.held) continue;   /* a deck with nowhere to stand is not drawn */
      var legacy = typeof f === 'string';
      var deck = img(legacy ? f : f.deck), shade = legacy ? null : img(f.shade);
      if (!inIm(deck) || (shade && !inIm(shade))) continue;   /* no stand-in while loading */
      var x0 = view.ox + pl.origin[0] * s, y0 = view.oy + pl.origin[1] * s, w = p.size[0] * s, h = p.size[1] * s;
      cx.save(); cx.imageSmoothingEnabled = s < 0.999;
      if (shade) cx.drawImage(shade, x0, y0, w, h);
      /* the piers, back to front, each cut a little inside the deck's underside (the deck covers the cut) */
      var shown = [];
      if (!legacy && PV) {
        var ps = (pl.piers || []).filter(function (q) { return q.seen; }).sort(function (a, b) { return a.fy - b.fy; });
        for (var i = 0; i < ps.length; i++) {
          var q = ps[i], vv = PV.variants[Math.floor(hash(q.s * 7 + 3, id.length + i) * PV.variants.length) % PV.variants.length], pim = img(vv.files[when]);
          if (!inIm(pim)) continue;
          var cut = Math.max(0, vv.foot[1] - (q.zu + 0.35) * PV.ppm), sh2 = vv.size[1] - cut;
          var dx = view.ox + (q.fx - vv.foot[0]) * s, dy = view.oy + (q.fy - vv.foot[1] + cut) * s;
          cx.drawImage(pim, 0, cut, vv.size[0], sh2, dx, dy, vv.size[0] * s, sh2 * s);
          shown.push({ s: q.s, n: q.n, vis: q.vis, foot: [Math.round(q.fx), Math.round(q.fy)], box: q.box.map(Math.round), zu: q.zu, v: vv.variant, planted: !!q.planted });
        }
      }
      cx.drawImage(deck, x0, y0, w, h); cx.restore();
      FC.drew.push({ id: id, corner: p.corner, x: Math.round(x0), y: Math.round(y0), w: Math.round(w), h: Math.round(h), slide: pl.slide, piers: shown, all: (pl.piers || []).length });
      if (!night || !p.glows) continue;
      /* the sodium head: a warm pool that buzzes, and on the beat (120 BPM) now and then drops out for a key */
      var beat = Math.floor(now / 500), key3 = Math.floor(now / (500 / 3));
      for (var gi = 0; gi < p.glows.length; gi++) {
        var G = p.glows[gi], off = hash(beat, gi + 17) < 0.12 && (key3 % 3) === 1, buzz = 0.86 + 0.14 * hash(key3, gi + 3);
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
