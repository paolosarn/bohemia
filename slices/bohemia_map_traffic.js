/* ==== THE ROADS' OWN LIFE: TRUCKS BETWEEN THE TOWNS, AND THE WRECKS THE ROADS KEEP (WORLD 16, 11/28/26) ====
   VAMILY rules 485(b) ('deliveries and caravans cross the map'), 494 and the routine 'the roads' own life (other caravans, patrols,
   wrecks), never choppy', 482 (improve what is there), 495 (one thing, one place: this module owns the map's road traffic; the map page
   calls BohemiaTraffic.draw once a frame and nothing of it lives in the page). Record:
   records/BOHEMIA_WORLD_SIXTEEN_THE_ROADS_OWN_LIFE_11_28_26.md. Gate: gates/the_roads_own_life_gate.js.
   MEASURED BEFORE (the demo, main fe64954eb): the only vehicle on the valley's roads was one 18-point picture of a truck facing south-west,
   sliding down one map column (the old I-15 line, om.layout.fwyX) whatever the valley's freeway did, a block at a time, never stopping,
   day and night. The valley's own caravans walk cross-country with their wagons (the parties); nothing drove the roads between towns.
   NOW:
   - THE TRUCKS: each town's nearest town it is not feuding with (BohemiaParties.friendliesOf, the parties' own trade partners) is a line,
     the nearest LINES of them with a road between; on each line two trucks (the truck he voted UP, its eight facings, the map's sheet
     MAP_CARAVAN shares) run town to town and back on the paved road only (freeway, arterial, Strip, beltway, interchange: a truck does
     not cross the desert), at one and a half times a walker's pace on the road (a loaded truck picking its way through a broken city;
     faster read as cars racing across the map), by day only (06:00 to 21:00: no one drives at night; a trip that
     would end after dark is not started), each parked in its town a while between trips (out of sight inside the town).
   - SMOOTH ON THE CLOCK: where a truck is comes from the map's clock and the valley alone, and the clock is read SMOOTHED (it moves in
     steps of a block's minutes; between two steps it is eased over the time a step takes, the parties' own gap), so a truck rolls
     between blocks on every frame and never jumps; when the clock stops it stands; a jump of more than an hour (sleep, camp) is cut to.
   - THE WRECKS: on some lines a burnt car stands off the road's edge (the fight kit's own burned car, cover_car_burned), the same
     blocks on every load of a valley.
   - The cap (rule 431(b)): BohemiaAmbient 'road_truck' and 'road_wreck' (records/target/bb/map_ambient.json). The fog hides them where
     he has not been; they walk in depth with the city (cut where a building stands in front). BohemiaTraffic.on / .wrecks = false: off.
   ==== */
(function (root) {
  'use strict';
  var TR = root.BohemiaTraffic = { on: true, wrecks: true, lines: 6, truckK: 1.5, dayFrom: 360, dayTo: 1260, dwell: 60, key: null, plan: null, build: null, ms: 0, unit: 0, slices: 0,
    drew: 0, wreckDrew: 0, at: {}, clock: null, burnt: { state: 0, im: null } };
  /* ---- THE CLOCK, SMOOTHED: absolute minutes (day x 1440 + minute), eased between the map's steps ---- */
  var CK = { to: null, from: 0, t0: 0, dur: 500, last: 0, gap: 500 };
  function clockNow() {
    var abs = 0, now = performance.now(); try { abs = (T.day | 0) * 1440 + (+T.min || 0); } catch (e) { return 0; }
    if (CK.to === null) { CK.to = CK.from = abs; CK.t0 = now; }
    else if (abs !== CK.to) {
      var g = now - CK.last; if (g > 30 && g < 4000) CK.gap = CK.gap * 0.6 + g * 0.4; CK.last = now;
      if (Math.abs(abs - CK.to) > 60 || abs < CK.to) { CK.from = CK.to = abs; CK.t0 = now; }   /* a sleep, a camp, a load: cut to it */
      else { CK.from = eased(now); CK.to = abs; CK.t0 = now; CK.dur = Math.max(80, Math.min(1500, CK.gap)); }
    }
    return eased(now);
  }
  function eased(now) { var u = Math.min(1, Math.max(0, (now - CK.t0) / CK.dur)); return CK.from + (CK.to - CK.from) * u; }
  function moving() { return CK.to !== null && performance.now() - CK.t0 < CK.dur; }
  /* ---- THE LINES: found once a valley, a line a slice in idle time ---- */
  function hash(a, b, c) { var h = (Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663) ^ Math.imul(c | 0, 83492791)) >>> 0; h ^= h >>> 13; h = Math.imul(h, 2246822507) >>> 0; return (h ^ (h >>> 16)) >>> 0; }
  function paved(x, y) { try { var t = om.at(x, y); return !!(t && CITY_PAVED[t.district]); } catch (e) { return false; } }
  function minsPerBlock() { var base = (typeof MIN_PER_CELL === 'number' ? MIN_PER_CELL : 0.084) * (typeof FN === 'number' ? FN : 128); return base * (PAVED_SPEED.factor || 0.5) / TR.truckK; }
  function nearestPaved(x, y, n) { for (var r = 0; r <= 3; r++) for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; var a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < n && b < n && paved(a, b)) return [a, b]; } return null; }
  /* the shortest drive on paved blocks (the routes' own order and corner rule), at most 'cap' blocks */
  function drive(n, a, b, cap) {
    var k0 = a[1] * n + a[0], kb = b[1] * n + b[0], from = new Map(), q = [k0], head = 0, dist = new Map();
    var ok = function (x, y) { return x >= 0 && y >= 0 && x < n && y < n && paved(x, y); };
    from.set(k0, -1); dist.set(k0, 0);
    while (head < q.length) {
      var k = q[head++]; if (k === kb) break; var x = k % n, y = (k / n) | 0, d = dist.get(k); if (d >= cap) continue;
      for (var o = 0; o < ROUTE_ORDER.length; o++) { var D = DIRS[ROUTE_ORDER[o]], nx = x + D[0], ny = y + D[1], kk = ny * n + nx;
        if (!ok(nx, ny) || from.has(kk) || routeCutsCorner(x, y, D[0], D[1], ok)) continue; from.set(kk, k); dist.set(kk, d + 1); q.push(kk); }
    }
    if (!from.has(kb)) return null;
    var path = [], c = kb; while (c !== -1) { path.push([c % n, (c / n) | 0]); c = from.get(c); }
    return path.reverse();
  }
  function plan() {
    var key = seed + ':' + ((om && om.n) | 0) + ':' + (typeof WORLD_SEED !== 'undefined' ? WORLD_SEED : '');
    if (TR.key === key && TR.plan) return TR.plan;
    var B = TR.build;
    if (!B || B.key !== key) {
      var seats = null; try { seats = turfSeats(); } catch (e) {}
      if (!seats || !seats.length || !root.BohemiaParties) return null;
      var pairs = [], seen = {};
      seats.forEach(function (s) { (BohemiaParties.friendliesOf(s, seats, null) || []).slice(0, 2).forEach(function (f) {
        var id = [s.faction, f.faction].sort().join('|'); if (seen[id]) return; seen[id] = 1;
        pairs.push({ a: s, b: f, d: Math.max(Math.abs(s.x - f.x), Math.abs(s.y - f.y)), id: id }); }); });
      pairs.sort(function (p, q) { return p.d - q.d || (p.id < q.id ? -1 : 1); });
      B = TR.build = { key: key, n: om.n | 0, todo: pairs, i: 0, plan: { lines: [], wrecks: [] }, ms: 0, slices: 0, unit: 0 };
      later(B);
    }
    return null;
  }
  function later(B) {
    var go = function (dl) {
      if (TR.build !== B) return;
      var t0 = performance.now();
      try {
        do {
          var tu = performance.now(), P = B.todo[B.i++]; if (!P) break;
          var a = nearestPaved(P.a.x, P.a.y, B.n), b = nearestPaved(P.b.x, P.b.y, B.n), path = a && b ? drive(B.n, a, b, 90) : null;
          if (path && path.length >= 8) {
            var mpb = minsPerBlock(), L = { id: B.plan.lines.length, a: P.a.faction, b: P.b.faction, path: path, mins: (path.length - 1) * mpb, mpb: mpb, h: hash(P.a.x, P.b.y, path.length) };
            B.plan.lines.push(L);
            /* a wreck on two lines in three: a burnt car off the road's edge, a third to two thirds of the way */
            if (L.h % 3) { var k = Math.floor(path.length * (0.3 + 0.4 * ((L.h >>> 8) % 100) / 100)), c = path[k], side = null;
              for (var s = 0; s < 8 && !side; s++) { var D = DIRS[(s + (L.h >>> 4)) % 8], x = c[0] + D[0], y = c[1] + D[1]; if (x >= 0 && y >= 0 && x < B.n && y < B.n && !paved(x, y) && cityWalkable(x, y)) side = [x, y]; }
              var W = side || c, near = B.plan.wrecks.some(function (o) { return Math.max(Math.abs(o.x - W[0]), Math.abs(o.y - W[1])) < 6; });
              if (!near) B.plan.wrecks.push({ line: L.id, x: W[0], y: W[1] }); }   /* never two within six blocks: a road keeps a wreck, not a junkyard (MEASURED: three lines out of one town put three side by side) */
          }
          B.unit = Math.max(B.unit, performance.now() - tu);
        } while (B.plan.lines.length < TR.lines && B.i < B.todo.length && dl && dl.timeRemaining && dl.timeRemaining() > 6);
      } catch (e) { B.err = String(e && e.message || e); }
      B.ms += performance.now() - t0; B.slices++;
      if (B.plan.lines.length < TR.lines && B.i < B.todo.length && !B.err) return later(B);
      TR.ms = Math.round(B.ms * 10) / 10; TR.unit = Math.round(B.unit * 10) / 10; TR.slices = B.slices; TR.key = B.key; TR.plan = B.plan;
      try { mapBarsRepaint(); } catch (e) {}
    };
    try { if (typeof requestIdleCallback === 'function') { requestIdleCallback(go, { timeout: 1500 }); return; } } catch (e) {}
    setTimeout(go, 30);
  }
  /* ---- WHERE A TRUCK IS: truck i of line L at absolute minute S: null (parked in a town) or { x, y (fractional), face } ---- */
  function truckAt(L, i, S) {
    var day = Math.floor(S / 1440), m = S - day * 1440, per = 2 * L.mins + 2 * TR.dwell, ph = (hash(L.id, i, 7) % 1000) / 1000 * per;
    if (m < TR.dayFrom || m >= TR.dayTo) return null;
    var e = m - TR.dayFrom + ph, trip = Math.floor(e / per), t = e - trip * per;
    var back = t >= L.mins + TR.dwell; if (i) back = !back;   /* the second truck runs the other way */
    var leg = t < L.mins ? t : (t >= L.mins + TR.dwell && t < 2 * L.mins + TR.dwell ? t - L.mins - TR.dwell : -1);
    if (leg < 0) return null;
    var legStart = m - leg; if (m - leg + L.mins > TR.dayTo) return null;   /* a trip that would end after dark is not started */
    if (legStart < TR.dayFrom) return null;
    var f = leg / L.mpb, P = L.path, N = P.length - 1, k = Math.min(N - 1, Math.floor(f)), u = Math.min(1, f - k);
    var a = back ? P[N - k] : P[k], b = back ? P[N - k - 1] : P[k + 1];
    var dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]);
    return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, face: MAP_FACE_OF[dx + ',' + dy] || 'S' };
  }
  function burntCar() {
    var B = TR.burnt;
    if (!B.state) { B.state = 1; var im = new Image(); im.decoding = 'async'; im.onload = function () { B.im = im; B.state = 2; }; im.onerror = function () { B.state = 3; }; im.src = 'fight_ground/kit_cover/cover_car_burned.webp'; }
    return B.state === 2 ? B.im : null;
  }
  /* ---- THE DRAW, once a frame in the parties' pass; true while a truck rolls (the map keeps drawing until the clock settles) ---- */
  /* ---- THE BAND THAT GETS OFF THE ROAD (WORLD 20, 12/2; rule 502's road side: Battle Brothers SHOWS a weaker party leaving a strong
     company, bb_all/0626 L528 'make it avoid stronger parties'). A road event's fx.scatter (slices/bohemia_road_more.js) puts n of them a
     block and a half up his road, and they walk off the way they face, away from his crew, over about ten beats, then they are gone.
     Their walk is the clock of the glass (real time), not the map's: it is a few seconds of the road's life while he reads the card. ---- */
  TR.leaving = null;
  function leave(o) {
    var f = 'S', v = [1, 1]; try { f = mapFaceNow(); v = MAP_VEC_OF[f] || v; } catch (e) {}
    var n = Math.max(1, Math.min(6, (o && o.n) | 0 || 3)), x = city.x | 0, y = city.y | 0;
    TR.leaving = { n: n, at: [x, y], v: [v[0], v[1]], face: f, t0: performance.now(), dur: (typeof BEAT === 'number' ? BEAT : 500) * 10, drew: 0, seen: 0 };
    TR.left = (TR.left | 0) + 1; root.__ROAD_LEFT = { n: n, at: [x, y], face: f, t: Date.now() };
    try { render(); } catch (e) {}
    return TR.leaving;
  }
  function leavingDraw(ox, oy) {
    var B = TR.leaving; if (!B) return false;
    var now = performance.now(), u = (now - B.t0) / B.dur; if (u >= 1) { TR.leaving = null; return false; }
    if (typeof mapPeopleOf !== 'function' || !mapPeopleOf('job', 0)) return true;
    var vx = B.v[0], vy = B.v[1], vl = Math.hypot(vx, vy) || 1; vx /= vl; vy /= vl;
    var d = 1.5 + 3.5 * u, spots = [];
    for (var i = 0; i < B.n; i++) { var o = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.36, back = (i % 3) * 0.22, gx = B.at[0] + vx * (d - back) - vy * o, gy = B.at[1] + vy * (d - back) + vx * o;
      if (typeof fogHides === 'function' && fogHides(Math.round(gx), Math.round(gy))) continue;
      if (typeof mapShows === 'function' && !mapShows('leaving', gx, gy)) continue;   /* WORLD 28 12/6 (rule 536(f)): they walk out of his sight and are gone */
      var s = iso(gx, gy, ox, oy); if (s.sx < -60 || s.sx > CVW + 60 || s.sy < -80 || s.sy > CVH + 80) continue;
      spots.push({ sx: s.sx, fy: s.sy + TH / 2 - mapStandLift(Math.round(gx), Math.round(gy)) + 2, gx: gx, gy: gy, i: i }); }
    spots.sort(function (a, b) { return a.fy - b.fy; });
    var ph = (now - B.t0) / ((typeof BEAT === 'number' ? BEAT : 500) * 2), fade = u > 0.8 ? (1 - u) / 0.2 : 1;
    g.save(); g.globalAlpha = Math.max(0, Math.min(1, fade));
    spots.forEach(function (p) { MAP_DEPTH.ref = mapDepthRef(p.gx, p.gy); if (mapPersonDraw(mapPeopleOf('job', 17 + p.i), B.face, mapArtBeat() + p.i, p.sx, p.fy, ph + p.i * 0.3)) B.drew++; MAP_DEPTH.ref = null; });
    g.restore();
    B.seen = Math.max(B.seen, spots.length);
    try { (MAP_DREW.leaving = MAP_DREW.leaving || []).push(spots.length); } catch (e) {}
    return true;   /* they walk: the map keeps drawing */
  }
  function draw(ox, oy) {
    TR.drew = 0; TR.wreckDrew = 0; TR.at = {};
    if (!TR.on || root.__MAP_BARE) return false;
    var walking = false; try { walking = leavingDraw(ox, oy); } catch (e) { TR.err = String(e && e.message || e); }
    return draw0(ox, oy) || walking;
  }
  function draw0(ox, oy) {
    var P = plan(); if (!P) return false;
    var C = typeof mapCaravanSheet === 'function' ? mapCaravanSheet() : null;
    var S = clockNow(), man = 56 * MAP_PERSON_K * MAP_PEOPLE_K * 100 / 112, A = root.BohemiaAmbient;
    TR.clock = Math.round(S * 10) / 10;
    var blit = function (im, sx, sy, sw, shh, x0, y0, w, h, gx, gy) {
      MAP_DEPTH.ref = mapDepthRef(gx, gy);
      mapDepthBlit(function () { g.imageSmoothingEnabled = false; g.drawImage(im, sx, sy, sw, shh, x0, y0, w, h); }, x0, y0, w, h, true);
      MAP_DEPTH.ref = null;
    };
    var on = function (x, y, pad) { var s = iso(x, y, ox, oy); return (s.sx < -pad || s.sx > CVW + pad || s.sy < -pad || s.sy > CVH + pad) ? null : s; };
    /* the wrecks first (they stand; the trucks pass them) */
    if (TR.wrecks) { var bc = burntCar(); if (bc) { if (A) A.frame('road_wreck');
      P.wrecks.forEach(function (w) {
        if (fogHides(w.x, w.y)) return; var s = on(w.x, w.y, 60); if (!s) return; if (A && !A.allow('road_wreck', 1)) return;
        var z = man / KIT_MAN * 0.6, ww = bc.naturalWidth * z, hh = bc.naturalHeight * z, fy = s.sy + TH / 2 - mapStandLift(w.x, w.y) + 2;   /* the kit's own ruler (42.9 px a metre), at the truck's 0.6 */
        var x0 = mapSnap(s.sx - ww / 2), y0 = mapSnap(fy - hh + 8 * z);   /* the kit's anchor: the sprite's bottom middle on the ground (8 px of air under it) */
        blit(bc, 0, 0, bc.naturalWidth, bc.naturalHeight, x0, y0, ww, hh, w.x, w.y);
        TR.wreckDrew++; }); } }
    if (!C) return false;
    if (A) A.frame('road_truck');
    var z = man / (C.j.man_px || 98);
    P.lines.forEach(function (L) { for (var i = 0; i < 2; i++) {
      var at = truckAt(L, i, S); if (!at) continue;
      if (fogHides(Math.round(at.x), Math.round(at.y))) continue;
      if (typeof mapShows === 'function' && !mapShows('truck', at.x, at.y)) continue;   /* WORLD 28 12/6 (rule 536(f)): a truck is its driver and its load: seen only in his sight */
      var s = on(at.x, at.y, 60); if (!s) continue;
      if (A && !A.allow('road_truck', 1)) continue;
      var q = C.j.cells[at.face] || C.j.cells.SW, fy = s.sy + TH / 2 - mapStandLift(at.x, at.y) + 2;
      var bob = (moving() && (mapArtBeat() & 1)) ? 1 : 0;
      blit(C.im, q[0], q[1], q[2], q[3], mapSnap(s.sx - q[4] * z), mapSnap(fy - q[5] * z - bob), q[2] * z, q[3] * z, at.x, at.y);
      TR.drew++; TR.at[L.id + ':' + i] = [Math.round(at.x * 100) / 100, Math.round(at.y * 100) / 100, at.face];
    } });
    return TR.drew > 0 && moving();
  }
  /* ---- A TOLL CREW ON THE ROAD (11/29, the map's side of JOBS 2's road crews, rule 494(d)): a job's leg that is a fight sitting ON the
     road is drawn where it waits: a barricade and a stack of tyres across the road, two of the job's men behind it facing him,
     standing (they breathe: the map's idles), in depth with the city. The plate and the tap are the job's. Returns where it stands. ---- */
  var KIT = {}, KIT_MAN = 1.72 * 42.916666666666664;   /* the fight kit's ruler: a man 1.72 m at 42.9 px a metre (kit_cover.json) */
  function kit(name) { var B = KIT[name] || (KIT[name] = { state: 0, im: null });
    if (!B.state) { B.state = 1; var im = new Image(); im.decoding = 'async'; im.onload = function () { B.im = im; B.state = 2; try { mapBarsRepaint(); } catch (e) {} }; im.onerror = function () { B.state = 3; }; im.src = 'fight_ground/kit_cover/cover_' + name + '.webp'; }
    return B.state === 2 ? B.im : null; }
  function tollDraw(L, ox, oy, bt, kp, n) {
    if (!TR.on || root.__MAP_BARE || !L || L.x == null) return null;
    /* WORLD 28 12/6 (rule 536(f), ask row 955): a post or a job's crew is men; out of his sight nothing of it is drawn (no men, no
       flag, no barrier), and it is asked first so it costs the frame nothing */
    if (typeof mapShows === 'function' && !mapShows(L.post ? 'post' : 'toll_crew', L.x, L.y)) return { off: true, hid: true };
    var s = iso(L.x, L.y, ox, oy); if (s.sx < -60 || s.sx > CVW + 60 || s.sy < -60 || s.sy > CVH + 80) return { sx: s.sx, fy: s.sy, hh: 30 * kp, off: true };
    if (fogHides(L.x, L.y)) return { sx: s.sx, fy: s.sy, hh: 30 * kp, off: true };
    var man = 56 * MAP_PERSON_K * MAP_PEOPLE_K * 100 / 112, z = man / KIT_MAN * 0.7, fy = s.sy + TH / 2 - mapStandLift(L.x, L.y) + 2;
    var f = MAP_FACE_OF[Math.sign(city.x - L.x) + ',' + Math.sign(city.y - L.y)] || 'S', toward = { x: Math.sign(city.x - L.x), y: Math.sign(city.y - L.y) };
    var dx = (toward.x - toward.y) * 6 * kp, dy = (toward.x + toward.y) * 3 * kp;   /* the barrier stands on his side of them */
    MAP_DEPTH.ref = mapDepthRef(L.x, L.y);
    var men = 0, H = 30 * kp;
    /* WORLD 27 12/6 (rule 520(b), slices/bohemia_gang_posts.js): a gang's post hands its faction (L.faction) and its kit (L.kit): its two
       men wear the gang's own clothes (the rig, two of the gang, never one man twice) and its colours stand on a pole beside them
       (mapFlagDraw standing); without a faction they are the job's road crew as before */
    /* __NO_OLD_ASSET__ (ASSETS ONE 12/13, rule 634(d), screen law 15): the gang's own rolled men (mapPoolIn(L.faction)), never its 10/18
       one look standing in while they load; nobody until both are in */
    var rig = null; try { rig = L.faction && typeof mapPoolIn === 'function' ? mapPoolIn(L.faction) : null; } catch (e) { rig = null; }
    var drawMen = function () { if (typeof mapPeopleOf !== 'function' || rig === false || (!rig && !mapPeopleOf('job', 0))) return;
      var b0 = rig ? rigMixFor(L.faction, 'post:' + (n | 0) + ':1', (n | 0) * 2 + 1) : mapPeopleOf('job', 11 + (n | 0));
      var a0 = rig ? rigMixFor(L.faction, 'post:' + (n | 0) + ':0', (n | 0) * 2) : mapPeopleOf('job', 13 + (n | 0));
      if (!b0 || !a0) return;
      mapPersonDraw(b0, f, bt + 2, s.sx + 8 * kp - dx * 0.3, fy - 3 * kp - dy * 0.3, null);   /* sight: asked at the top of tollDraw (rule 536(f)) */
      var a = mapPersonDraw(a0, f, bt, s.sx - 6 * kp - dx * 0.3, fy - 1 * kp - dy * 0.3, null); if (a) H = a.h; men = 2;   /* sight: asked at the top of tollDraw (rule 536(f)) */
      if (L.faction && typeof mapFlagDraw === 'function') try { mapFlagDraw(s.sx - 14 * kp - dx * 0.3, fy - dy * 0.3, H + 8 * kp, mapFactionColour(L.faction), bt, false); } catch (e) {} };
    var drawKit = function () { (L.kit || [['barricade', 0, 0], ['tyres', 13, 2]]).forEach(function (p) { var im = kit(p[0]); if (!im) return;
      var w = im.naturalWidth * z, h = im.naturalHeight * z, x0 = mapSnap(s.sx + dx + p[1] * kp - w / 2), y0 = mapSnap(fy + dy + p[2] * kp - h + 8 * z);
      mapDepthBlit(function () { g.imageSmoothingEnabled = false; g.drawImage(im, x0, y0, w, h); }, x0, y0, w, h, true); }); };
    /* what is farther up the glass is drawn first: the barrier on his side stands behind them when he comes from up the glass (MEASURED:
       drawn always after them, it hid both men when he came from the north-east) */
    if (dy < 0) { drawKit(); drawMen(); } else { drawMen(); drawKit(); }
    MAP_DEPTH.ref = null;
    if (L.post) { TR.posts = (TR.posts | 0) + 1; return { sx: s.sx, fy: fy, hh: H, men: men, face: f }; }   /* a gang's post is not a job's toll crew: counted apart (BohemiaGangPosts) */
    TR.tolls = (TR.tolls | 0) + 1;
    try { (MAP_DREW.tolls = MAP_DREW.tolls || []).push({ at: [L.x, L.y], face: f, men: men, kit: !!(KIT.barricade && KIT.barricade.state === 2) }); } catch (e) {}
    return { sx: s.sx, fy: fy, hh: H };
  }
  TR.draw = draw; TR.truckAt = truckAt; TR.clockNow = clockNow; TR.planNow = plan; TR.tollDraw = tollDraw; TR.leave = leave;
  TR.paved = paved;   /* WORLD 21 12/4: the one read of a paved block, for the ambush's convoy (slices/bohemia_gate_stand.js), never a second copy */
})(typeof window !== 'undefined' ? window : this);
