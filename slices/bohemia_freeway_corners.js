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
  var SLIDES = [[0, 0], [4, 0], [-4, 0], [0, 2], [8, 0], [-8, 0], [4, 2], [-4, 2], [0, 4], [8, 2], [-8, 2], [4, 4], [-4, 4], [8, 4], [-8, 4],
    [0, 6], [4, 6], [-4, 6], [0, 8], [4, 8], [-4, 8], [0, 10], [4, 10], [-4, 10], [0, 12]];   /* BOWL THREE: the last ten only to uncover a door or a thing he taps (below) */
  var COVER_MAX = 0.34;          /* BOWL THREE (ask row 1210): of a door's front or a thing's lower half, at most a third may lie under the deck */   /* metres along the deck's line, and toward its own corner: never so far its picture leaves the glass's corner (its anchor's 380 px, BR's 270) */
  var MARGIN = 6;
  var SHOW_K = 2.5;              /* BOWL THREE: a leg he sees is worth more than an even span (Paolo 12/15: no pier in sight under the span read as a band painted on the town) */                                                /* px of clear ground round a footing, in the picture's pixels */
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
    /* BOWL THREE 12/15 (ask row 1210): the town's own things (the bar, the barrel, the heap: COOK's boxes never held them) and every man
       who stands at his post keep their ground: a pier never stands on the bar's counter or on its barman */
    var C = (VAR && VAR.spotAt) || {}; for (var k2 in C) { var r = C[k2] && C[k2].r; if (r && r.length === 4) out.push([r[0] - 8, r[1], r[2] + 8, r[3] + 12]); }
    ((VAR && VAR.folk) || []).forEach(function (q) { if (q && typeof q.x === 'number' && typeof q.y === 'number') out.push([q.x - 22, q.y - 14, q.x + 22, q.y + 10]); });
    return out;
  }
  function hits(r, list) { for (var i = 0; i < list.length; i++) { var b = list[i]; if (r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]) return true; } return false; }

  /* the glass in the picture's pixels, once a picture and a size of glass */
  function glass(view, s, VAR) {
    var pw = VAR.px ? VAR.px[0] : 2060, ph = VAR.px ? VAR.px[1] : 1092;
    var F = root.FIT, g = F && F.glassPic && F.glassPic.length === 4 ? F.glassPic : [(0 - view.ox) / s, (0 - view.oy) / s, (view.W - view.ox) / s, (view.H - view.oy) / s];
    return [Math.max(0, g[0]), Math.max(0, g[1]), Math.min(pw, g[2]), Math.min(ph, g[3])];
  }

  /* BOWL THREE 12/15 (ask row 1210): the deck now hides what stands under it, so it must never hide a door or a thing he taps (the bar,
     the barrel, the heap: on the Church town upright the bar stood wholly under the deck). Each deck's picture is read once at a sixth of
     its pixels (its alpha); a door's front (its lowest 40 percent) and a thing's lower half are sampled through it */
  var MASK_K = 6;
  function maskOf(im) {
    if (!inIm(im)) return null; if (im.__fcMask) return im.__fcMask;
    try { var w = Math.ceil(im.naturalWidth / MASK_K), h = Math.ceil(im.naturalHeight / MASK_K), c = document.createElement('canvas'); c.width = w; c.height = h;
      var g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h); var d = g.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h); for (var i = 0; i < w * h; i++) a[i] = d[i * 4 + 3];
      im.__fcMask = { w: w, h: h, a: a }; FC.masks = (FC.masks | 0) + 1; } catch (e) { im.__fcMask = null; }
    return im.__fcMask;
  }
  function deckMask(p) { var f = p.files[FC.night ? 'night' : 'day']; return f && typeof f !== 'string' ? maskOf(img(f.deck)) : null; }
  function coverFrac(M, ox, oy, r) {
    if (!M) return 0; var n = 0, hit = 0;
    for (var i = 0; i < 7; i++) for (var j = 0; j < 5; j++) {
      var x = r[0] + (i + 0.5) / 7 * (r[2] - r[0]) - ox, y = r[1] + (j + 0.5) / 5 * (r[3] - r[1]) - oy; n++;
      var mx = Math.floor(x / MASK_K), my = Math.floor(y / MASK_K); if (mx < 0 || my < 0 || mx >= M.w || my >= M.h) continue;
      if (M.a[my * M.w + mx] > 128) hit++;
    }
    return n ? hit / n : 0;
  }
  function keepSeen(VAR) {   /* what must not lie under a deck: each door's front, each thing's lower half (picture px) */
    var out = [], B = (VAR && VAR.boxes) || {};
    for (var k in B) { var b = B[k]; if (!b || b.length !== 4 || k === 'lot' || k === 'build') continue; out.push({ k: k, r: [b[0], b[3] - 0.4 * (b[3] - b[1]), b[2], b[3]] }); }
    var C = (VAR && VAR.spotAt) || {}; for (var k2 in C) { var r = C[k2] && C[k2].r; if (r && r.length === 4) out.push({ k: 'spot:' + k2, r: [r[0], (r[1] + r[3]) / 2, r[2], r[3]] }); }
    return out;
  }
  /* one deck on one picture: where it lies, where its piers stand */
  function planPiece(p, g, pw, ph, BL, FR, piers, KEEP) {
    var G = p.geometry, ppm = p.ppm, ax = p.corner === 'br' ? g[2] : g[0], ay = p.corner === 'br' ? g[3] : g[1];
    var O = [ax - p.anchor[0], ay - p.anchor[1]];
    if (!G || !piers || !piers.variants || !piers.variants.length) return { origin: O, slide: [0, 0], piers: [], held: true, legacy: true };
    var V = piers.variants, fb = V.reduce(function (a, v) { var b = v.foot_box; return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]; }, V[0].foot_box.slice()), cw = V[0].column_px,   /* whichever of them stands there, its ground is clear */ sp = piers.span_m || [16, 34, 46];
    var X = function (x) { return (x - G.x_left) * ppm; }, Y = function (y, z) { return (G.v_top - G.sq * y - z) * ppm; };
    function at(s, n) { return [G.p0[0] + G.ax[0] * s + G.nx[0] * n, G.p0[1] + G.ax[1] * s + G.nx[1] * n]; }
    var M = KEEP && KEEP.length ? deckMask(p) : null;
    function covers(du, dv) {   /* the worst-hidden door or thing at this slide, and which */
      var sx = (G.ax[0] * du + G.nx[0] * dv) * ppm, sy = -G.sq * (G.ax[1] * du + G.nx[1] * dv) * ppm, w = { f: 0, k: null };
      if (M) KEEP.forEach(function (q) { var f = coverFrac(M, O[0] + sx, O[1] + sy, q.r); if (f > w.f) w = { f: f, k: q.k }; });
      return w;
    }
    /* BOWL THREE: a leg in front of a door or a thing he taps hides it as surely as the deck would: never more than 30 percent of one */
    function hidesKeep(rects) {
      if (!KEEP || !KEEP.length) return false;
      for (var i = 0; i < KEEP.length; i++) { var r = KEEP[i].r, A = Math.max(1, (r[2] - r[0]) * (r[3] - r[1])), o = 0;
        for (var j = 0; j < rects.length; j++) { var q = rects[j], w = Math.min(r[2], q[2]) - Math.max(r[0], q[0]), h = Math.min(r[3], q[3]) - Math.max(r[1], q[1]); if (w > 0 && h > 0) o += w * h; }
        if (o / A > 0.3) return true; }
      return false;
    }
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
          if (FC.debug && du === 0 && dv === FC.debug.dv && p.id === FC.debug.id) FC.debug.c.push([s, n, Math.round(fx), Math.round(fy), seen ? 1 : 0, onGl ? 1 : 0, Math.round(vis * 10) / 10, seen && !deckInPiece && deckOnTown ? 'nodeck' : seen && hits(R, BL) ? 'block' : seen && hits(R, FR) ? 'front' : 'ok']);
          if (seen && !deckInPiece && deckOnTown) continue;     /* a column under nothing drawn */
          if (seen && (hits(R, BL) || hits(R, FR))) continue;   /* its footing on a building, a wall, a stall, a prop or a shop's front */
          if (seen && onGl && vis >= 1.8 && hidesKeep([[fx + cw[0], fy - vis * ppm, fx + cw[1], fy]])) continue;   /* its column in front of a door */
          var shows = seen && onGl && vis >= 1.8, own = Math.abs(n) * 0.5 + (shows ? -2.5 - SHOW_K - Math.min(3, vis) * 0.3 : seen ? 0.5 : 0);
          if (!best || own < best.own) best = { s: s, n: n, fx: fx, fy: fy, zu: zu, seen: seen, onGlass: shows, vis: Math.round(vis * 10) / 10, own: own, box: B0 };
        }
        /* BOWL THREE: the C-bent, on open ground beside the deck's near edge, its cap reaching under the girders: only where he sees it */
        var BV = FC.data && FC.data.bents;
        if (BV && BV.variants && BV.variants.length && BV.cap && !(best && best.onGlass)) {
          for (var bk = 0; bk < [].concat(BV.n).length; bk++) {
          var nb = [].concat(BV.n)[bk], qb = at(s, nb), bx = ox + X(qb[0]), by = oy + Y(qb[1], 0), colTop = zu - BV.cap.cap[2], bfb = BV.variants.reduce(function (a, v) { var b = v.foot_box; return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]; }, BV.variants[0].foot_box.slice()), bcw = BV.variants[0].column_px;
          var bR = [bx + bfb[0] - MARGIN, by + bfb[1] - MARGIN, bx + bfb[2] + MARGIN, by + bfb[3] + MARGIN], bcol = [bx + bcw[0], by - colTop * ppm, bx + bcw[1], by];
          var bOn = Math.min(bcol[2], g[2]) - Math.max(bcol[0], g[0]) >= 40 && Math.min(bcol[3], g[3]) - Math.max(bcol[1], g[1]) >= 90 && by <= g[3] + 4;
          var bSeen = !(bR[2] <= 0 || bR[0] >= pw || bR[3] <= 0 || bR[1] >= ph);
          var vv2 = Math.abs(nb) - G.w / 2, ex = bx - 0.816 * vv2 * ppm, ey = by - zu * ppm - 0.408 * vv2 * ppm;
          var capR = [Math.min(ex, bx) - 20, Math.min(ey, by - zu * ppm) - 10, Math.max(ex, bx) + bcw[1], Math.max(ey, by - zu * ppm) + 1.5 * ppm];
          if (FC.debug && du === 0 && dv === FC.debug.dv && p.id === FC.debug.id) FC.debug.c.push([s, 'bent' + nb, Math.round(bx), Math.round(by), bSeen ? 1 : 0, bOn ? 1 : 0, Math.round(colTop * 10) / 10, !deckInPiece ? 'nodeck' : hits(bR, BL) ? 'block' : hits(bR, FR) ? 'front' : hidesKeep([bcol, capR]) ? 'hides' : 'ok']);
          if (colTop >= 3.5 && deckInPiece && bSeen && bOn && !hits(bR, BL) && !hits(bR, FR) && !hidesKeep([bcol, capR])) {
            var ownB = -2.5 - SHOW_K - Math.min(3, colTop) * 0.3 + 0.35 + bk * 0.3;   /* a hammerhead under the deck first, where one shows as well */
            if (!best || ownB < best.own) best = { s: s, n: nb, kind: 'bent', fx: bx, fy: by, zu: zu, seen: true, onGlass: true, vis: Math.round(colTop * 10) / 10, own: ownB, box: [bx + bfb[0], by + bfb[1], bx + bfb[2], by + bfb[3]] };
          }
          }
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
    /* BOWL THREE: a slide that hides a door's front or a thing he taps is passed over; the deck goes toward its corner until neither is
       hidden (the first fifteen slides as BOWL TWO had them, then up to 12 m); if none clears them all, the one that hides the least */
    /* and of the slides that hide nothing, the one whose legs cost least (a leg he sees is worth a few metres of slide: on the Church
       upright no slide BOWL TWO would take first shows one) */
    var fallback = null;
    for (var pass = 0; pass < 2; pass++) {
      var ms = pass ? 60 : sp[2], pick = null;
      for (var k2 = 0; k2 < SLIDES.length; k2++) {
        var du0 = SLIDES[k2][0], dv0 = SLIDES[k2][1] * dvs, cv = covers(du0, dv0);
        if (k2 >= 15 && cv.f === 0 && !M) continue;
        if (cv.f > COVER_MAX) { if (!fallback || cv.f < fallback.cv.f - 1e-6) { var rf = tryOne(du0, dv0, ms); if (rf) { rf.cover = cv; fallback = { r: rf, cv: cv }; } } continue; }
        var r = tryOne(du0, dv0, ms); if (r) { r.cover = cv; if (!pick || r.cost < pick.cost) pick = r; }
      }
      if (pick) return pick;
    }
    if (fallback) { fallback.r.coverOver = true; return fallback.r; }
    return { origin: O, slide: [0, 0], piers: [], held: false };   /* no room anywhere: the deck is not drawn at all (never a deck on nothing) */
  }

  FC._planPiece = function (p, g, pw, ph, BL, FR, KEEP) { return planPiece(p, g, pw, ph, BL, FR, FC.data && FC.data.piers, KEEP); };
  FC._coverAt = function (id, r) { var pl = FC.plans && FC.plans[id], p = FC.data && FC.data.pieces[id]; return pl && p ? coverFrac(deckMask(p), pl.origin[0], pl.origin[1], r) : 0; };   /* the gate's eye */   /* the gate's and the record's own eye */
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
    var BL = townBlocks(VAR), FR = townFronts(VAR), P = FC.data.pieces, out = {}, KEEP = FC.plant === 'hide' ? [] : keepSeen(VAR);
    for (var id in P) { out[id] = planPiece(P[id], g, pw, ph, BL, FR, FC.data.piers, KEEP); if (FC.plant === 'wall') plant(out[id], P[id], BL); }
    FC.coverLog = Object.keys(out).map(function (id) { var o = out[id]; return id + ' ' + (o.cover ? Math.round(o.cover.f * 100) + '% ' + (o.cover.k || '') : '-') + (o.coverOver ? ' OVER' : '') + ' slide ' + (o.slide || []).join(','); });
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

  /* ==== BOWL THREE 12/15/26 (ask row 1210, a bug of rule 649(c)): THE DECK IS IN THE AIR, SO IT IS DRAWN OVER WHAT IS UNDER IT ====
     PAOLO 12/15 (records/paolo_screens/PAOLO_THE_STALL_ON_TOP_OF_THE_FREEWAY_12_15_26.png, the Church town): 'look at this fucking ai
     slop man cmon'. The bar stall, its barman, bottles, string lights and stools were drawn ON TOP of the deck, and two of the town's
     people walked on it: the whole freeway (shade, piers, deck) was laid once, after the picture and before the people, so everything
     at ground level was painted over a road eight metres up.
     NOW, three passes a frame:
       FC.draw   (before the people)  the deck's shade on the ground, MULTIPLIED into it (the street keeps its stones and lines, only
                                      darker: an alpha wash of grey had flattened it to one band), and the piers' plan;
       FC.items  (in the people's list) each pier in depth with everybody: a man behind a column is hidden by it, a man in front of it
                                      covers it;
       FC.over   (after everything that stands on the ground, before the words) the deck itself and its lamp: it hides whatever stands
                                      under or behind it, the way a road in the air does from a camera looking down at 45 degrees.
     FC.shadeOf(x, y): how deep in the deck's shade a point of the town's ground is (0 to 1), from the deck's own line in metres; the
     town screen darkens a man, a stall or a prop standing there by it, so the shade falls on them, not only on the ground.
     window.__FREEWAY_FLAT = true: the way it was (all three laid before the people, the shade a wash), the gate's planted red. */
  function drawPiers(cx, view, s, only) {
    var PV = FC.data && FC.data.piers, when = FC.night ? 'night' : 'day', out = [];
    if (!PV) return out;
    for (var id in FC.plans) {
      var pl = FC.plans[id], p = FC.data.pieces[id]; if (!pl || !pl.held || !p || typeof p.files[when] === 'string') continue;
      var ps = (pl.piers || []).filter(function (q) { return q.seen; }).sort(function (a, b) { return a.fy - b.fy; });
      for (var i = 0; i < ps.length; i++) {
        var q = ps[i]; if (only && only !== q) continue;
        if (q.kind === 'bent') { var bd = drawBent(cx, view, s, q, when, i, id); if (bd) out.push(bd); continue; }
        var vv = PV.variants[Math.floor(hash(q.s * 7 + 3, id.length + i) * PV.variants.length) % PV.variants.length], pim = img(vv.files[when]);
        if (!inIm(pim)) continue;
        var cut = Math.max(0, vv.foot[1] - (q.zu + 0.35) * PV.ppm), sh2 = vv.size[1] - cut;
        var dx = view.ox + (q.fx - vv.foot[0]) * s, dy = view.oy + (q.fy - vv.foot[1] + cut) * s;
        cx.drawImage(pim, 0, cut, vv.size[0], sh2, dx, dy, vv.size[0] * s, sh2 * s);
        out.push({ id: id, s: q.s, n: q.n, vis: q.vis, onGlass: !!q.onGlass, foot: [Math.round(q.fx), Math.round(q.fy)], box: q.box.map(Math.round), zu: q.zu, v: vv.variant, planted: !!q.planted,
                   glass: [Math.round(dx), Math.round(dy), Math.round(dx + vv.size[0] * s), Math.round(dy + sh2 * s)] });
      }
    }
    return out;
  }
  /* the C-bent: its column cut at its cap's underside, then the cap laid with its top at the deck's underside (the deck covers what of it
     runs under the girders) */
  function drawBent(cx, view, s, q, when, i, id) {
    var BV = FC.data.bents, vv = BV.variants[Math.floor(hash(q.s * 5 + 1, id.length + i) * BV.variants.length) % BV.variants.length], cap = BV.cap;
    var pim = img(vv.files[when]), cim = img(cap.files[when]); if (!inIm(pim) || !inIm(cim)) return null;
    var colTop = q.zu - cap.cap[2] + 0.25, cut = Math.max(0, vv.foot[1] - colTop * vv.ppm), sh2 = vv.size[1] - cut;
    var dx = view.ox + (q.fx - vv.foot[0]) * s, dy = view.oy + (q.fy - vv.foot[1] + cut) * s;
    cx.drawImage(pim, 0, cut, vv.size[0], sh2, dx, dy, vv.size[0] * s, sh2 * s);
    var cdx = view.ox + (q.fx - cap.foot[0]) * s, cdy = view.oy + (q.fy - cap.foot[1] + (cap.top_m - q.zu) * cap.ppm) * s;
    cx.drawImage(cim, cdx, cdy, cap.size[0] * s, cap.size[1] * s);
    return { id: id, kind: 'bent', s: q.s, n: q.n, vis: q.vis, onGlass: !!q.onGlass, foot: [Math.round(q.fx), Math.round(q.fy)], box: q.box.map(Math.round), zu: q.zu, v: vv.variant, planted: !!q.planted,
             glass: [Math.round(dx), Math.round(dy), Math.round(dx + vv.size[0] * s), Math.round(dy + sh2 * s)] };
  }
  FC.draw = function (cx, view, s, VAR, night) {
    FC.drew = []; FC.night = !!night; FC.lastVAR = VAR; FC.active = false; FC.frameItems = false; FC.frameOver = false; FC.view = view; FC.s = s;
    FC.alpha = cx.globalAlpha;
    if (!FC.on || !(FC.fw || FC.force) || FC.camp || !FC.data || !FC.data.pieces || !VAR) { if (FC.tierSet) { FC.tierSet = null; FC.walkDirty = true; } return; }   /* no freeway here: no footings in its walk */
    var pw = VAR.px ? VAR.px[0] : 2060, ph = VAR.px ? VAR.px[1] : 1092, src = (VAR.pic && VAR.pic.src) || VAR.src || '';
    var g = glass(view, s, VAR), bl = rawBlocks(VAR);
    if (!bl) return;   /* the town's ground is not measured yet: no deck before its legs can be stood (law 15) */
    for (var pid0 in FC.data.pieces) deckMask(FC.data.pieces[pid0]);   /* BOWL THREE: read once its picture is in, and the plan made again with it */
    var key = src + '|' + g.map(Math.round).join(',') + '|' + pw + 'x' + ph + '|' + (FC.plant || '') + '|' + Object.keys(VAR.boxes || {}).length + '|' + thingsKey(VAR) + '|' + (FC.masks | 0) + (FC.night ? 'n' : 'd');
    if (FC.key !== key || (bl && FC.setBlocks && bl !== FC.setBlocks) || (bl && !FC.setBlocks)) { FC.g = g; FC.plans = plans(VAR, g, pw, ph); FC.key = key; FC.src = src; FC.srcKind = VAR.pic ? 'towns' : 'tier'; FC.pw = pw; FC.ph = ph; }
    var P = FC.data.pieces, when = night ? 'night' : 'day', flat = !!root.__FREEWAY_FLAT;
    FC.lay = [];
    for (var id in P) {
      var p = P[id], pl = FC.plans[id], f = p.files[when];
      if (!pl || !pl.held) continue;   /* a deck with nowhere to stand is not drawn */
      var legacy = typeof f === 'string';
      var deck = img(legacy ? f : f.deck), shade = legacy ? null : img(f.shade);
      if (!inIm(deck) || (shade && !inIm(shade))) continue;   /* no stand-in while loading */
      var x0 = view.ox + pl.origin[0] * s, y0 = view.oy + pl.origin[1] * s, w = p.size[0] * s, h = p.size[1] * s;
      if (shade) {
        cx.save(); cx.imageSmoothingEnabled = s < 0.999;
        if (!flat) { cx.globalCompositeOperation = 'multiply'; cx.globalAlpha = FC.alpha * SHADE_K; }   /* the street under it keeps its stones, darker */
        cx.drawImage(shade, x0, y0, w, h); cx.restore();
      }
      FC.lay.push({ id: id, p: p, pl: pl, deck: deck, x0: x0, y0: y0, w: w, h: h });
      FC.active = true;
    }
    if (flat) { FC.frameItems = true; var pp = drawPiers(cx, view, s); overDecks(cx, pp); }
  };
  var SHADE_K = 0.78;            /* the shade image is near black at 0.79 alpha: multiplied at this, the ground keeps 0.46 of its light */
  function thingsKey(VAR) { var C = VAR.spotAt || {}, n = 0, a = 0; for (var k in C) { n++; a += (C[k].x | 0) + (C[k].y | 0); } return n + ':' + a + ':' + ((VAR.folk || []).length); }
  /* the piers in depth with the town's people (the town screen hands its list) */
  FC.items = function (items, cx) {
    /* the gate's markers only (FC.marks, never the game's): a plain block standing on the town's ground, drawn like a man through the
       town's own canvas, so the gate can see whether the deck hides it and whether the shade falls on it */
    (FC.marks || []).forEach(function (m) { items.push({ y: 1e7, sy: m.y, x: m.x, draw: function () { var c = root.__FW_CX || cx, v = FC.view, s = FC.s; if (!v) return;
      c.fillStyle = m.fill; c.fillRect(v.ox + (m.x - 9) * s, v.oy + (m.y - 72) * s, 18 * s, 72 * s); } }); });
    if (!FC.active || root.__FREEWAY_FLAT) return;
    FC.frameItems = true; FC.pierDrew = [];
    for (var id in FC.plans) { var pl = FC.plans[id]; if (!pl || !pl.held) continue;
      (pl.piers || []).forEach(function (q) { if (!q.seen) return;
        items.push({ y: q.fy, x: q.fx, fw: true, draw: function () { FC.pierDrew = FC.pierDrew.concat(drawPiers(cx, FC.view, FC.s, q)); } }); }); }
  };
  function overDecks(cx, piersDrawn) {
    var now = performance.now();
    for (var i = 0; i < FC.lay.length; i++) {
      var L = FC.lay[i], p = L.p, pl = L.pl;
      cx.save(); cx.globalAlpha = FC.alpha; cx.imageSmoothingEnabled = FC.s < 0.999;
      cx.drawImage(L.deck, L.x0, L.y0, L.w, L.h); cx.restore();
      FC.drew.push({ id: L.id, corner: p.corner, x: Math.round(L.x0), y: Math.round(L.y0), w: Math.round(L.w), h: Math.round(L.h), slide: pl.slide,
                     piers: piersDrawn.filter(function (q) { return q.id === L.id; }), all: (pl.piers || []).length });
      if (!FC.night || !p.glows) continue;
      /* the sodium head: a warm pool that buzzes, and on the beat (120 BPM) now and then drops out for a key */
      var beat = Math.floor(now / 500), key3 = Math.floor(now / (500 / 3)), s = FC.s;
      for (var gi = 0; gi < p.glows.length; gi++) {
        var G = p.glows[gi], off = hash(beat, gi + 17) < 0.12 && (key3 % 3) === 1, buzz = 0.86 + 0.14 * hash(key3, gi + 3);
        if (off) continue;
        var gx = L.x0 + G.at[0] * s, gy = L.y0 + G.at[1] * s, r = Math.max(6, G.r_px * s * 2.2), rgb = G.rgb || [255, 170, 80];
        cx.save(); cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = 0.5 * buzz * FC.alpha;
        var gr = cx.createRadialGradient(gx, gy, 0, gx, gy, r);
        gr.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.55)'); gr.addColorStop(0.35, 'rgba(' + rgb[0] + ',' + Math.round(rgb[1] * 0.8) + ',' + Math.round(rgb[2] * 0.6) + ',0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = gr; cx.fillRect(gx - r, gy - r, 2 * r, 2 * r); cx.restore();
      }
    }
  }
  /* the deck over everything that stands on the ground (the town screen calls it after its people, its things and what is being built) */
  FC.over = function (cx) {
    if (!FC.active || FC.frameOver || root.__FREEWAY_FLAT) return;
    FC.frameOver = true;
    var pp = FC.frameItems ? (FC.pierDrew || []) : drawPiers(cx, FC.view, FC.s);   /* nobody in the town to stand them in depth with */
    overDecks(cx, pp);
  };
  /* how deep in the deck's shade a point of the town's ground stands, 0 to 1 (picture px): under the deck in plan, within the shade's
     picture; its edge eased over 0.8 m (the shade's own soft edge) */
  FC.shadeOf = function (x, y) {
    if (!FC.active || !FC.lay) return 0;
    var best = 0;
    for (var i = 0; i < FC.lay.length; i++) {
      var L = FC.lay[i], p = L.p, G = p.geometry, o = L.pl.origin; if (!G) continue;
      var X = x - o[0], Y = y - o[1]; if (X < 0 || Y < 0 || X > p.size[0] || Y > p.size[1]) continue;
      var gx = X / p.ppm + G.x_left, gy = (G.v_top - Y / p.ppm) / G.sq, dx = gx - G.p0[0], dy = gy - G.p0[1];
      var u = dx * G.ax[0] + dy * G.ax[1], n = dx * G.nx[0] + dy * G.nx[1];
      if (u < G.s0 - 0.5 || u > G.s1 + 0.5) continue;
      var e = Math.max(0, Math.min(1, (G.w / 2 + 0.4 - Math.abs(n)) / 0.8));
      if (e > best) best = e;
    }
    return best;
  };
  /* how dark a thing standing there is drawn: the same light the ground under it keeps */
  FC.shadeDark = function (d) { return d * SHADE_K * 0.79 * 0.93 * (FC.night ? 0.7 : 1); };
})(typeof window !== 'undefined' ? window : this);
