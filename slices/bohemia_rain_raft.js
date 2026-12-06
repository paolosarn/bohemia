/* ==== THE RAIN RAFT AND THE LAKE BOAT (WORLD 18, 11/30/26) ====
   VAMILY rule 501 (Paolo 11/30: 'Vegas has a huge wash and sewer system... if it's raining in the city, maybe that allows people
   to fast travel between the settlements, and it's this creepy sewage boat thing, hop on some makeshift ass economic apocalypse
   raft... in Battle Brothers... only 3 through 4 are on the coast... we could play with Lake Mead a little bit, maybe make it a
   little bigger'). Rule 495: one thing, one place: this module owns the raft, the boat, the water in the washes and the rain on
   the map; the map page calls BohemiaRainRaft.draw once a frame (the parties' pass) and .tap from its tap resolver, nothing more.
   Data: records/target/BOHEMIA_RAIN_RAFT.json. Pictures: slices/map_markers/rain_raft.webp (tools/bohemia_world_eighteen_the_rain_raft_bake.py).
   Record: records/BOHEMIA_WORLD_EIGHTEEN_THE_RAIN_RAFT_11_30_26.md. Gate: gates/the_rain_raft_gate.js.

   (a) THE LAKE BOAT, ALWAYS. Battle Brothers' harbor (bb_all/1763): Lake Mead's three marinas on the region's real land (BOULDER
       BEACH, CALLVILLE BAY, ECHO BAY) each have a pier out to the water (the drawdown left them short of it: the pier is how a real
       marina followed the water down) and a boat tied at its end, every hour of every day. A tap on the boat (or on the town when
       he stands at it) and the boatman says where he goes and what it costs; a choice and the boat crosses the lake on the glass,
       the clock paying the crossing, and he lands at the other town's door and walks in.
   (b) THE WASH RAFT, ONLY WHILE THE WASHES RUN. engine/bohemia_weather.js flow() > 0 (the rain and three hours after): the open
       wash fills with brown water, and every town within reach of the wash or a storm-drain trunk (om.under.storm, the valley's
       own) has a raft at its landing. The same card, the same crossing: in the open the raft rides the channel with his crew on
       it; under the street the crew is gone from the glass and only the raft's one bulb moves under the grates.
   (c) A LITTLE MORE RAIN: engine/bohemia_weather.js (11/30). And the rain is SEEN on the map now: a light layer of its own over
       the map (the map does not redraw for it), sparse streaks and a darker sky, only while it rains.
   (d) THE RIDE CAN STOP: real flash floods are deadly. A ride may meet one of the file's events halfway, through the road's own
       mouth card (BohemiaRoadEvents.card / apply): the grate, the body in the rack, the woman on the ledge, the wall of water,
       and on the lake the drifting houseboat, the man on the intake tower. Some put him ashore where he is.
   THE PRICE is ECONOMY's (rule 501(e)), set 12/1 by ECONOMY SIX: the file's 'price' block, Battle Brothers' harbor (a man's fare by
   the straight distance, the boat one battery for 40 blocks, the raft one for 25, at least one a head, times the men).
   [bb] the harbor: instant travel between ports, a base price by distance times the men; ours crosses on the glass in seconds.
   [analog horror] one bulb on a pole moving under the street in the dark, and nobody on the raft you can see.
   ==== */
(function (root) {
  'use strict';
  var RR = root.BohemiaRainRaft = { on: true, toLake: true, data: null, ride: null, pending: null, hits: [], drew: { water: 0, rafts: 0, boats: 0, rain: 0 },
    netKey: null, net: null, docksKey: null, docks: null, wasFlow: null, err: null, rides: 0, events: 0 };
  var SHEET = { state: 0, im: null, j: null };
  function get(u, cb) { try { fetch(u).then(function (r) { return r.ok ? r.json() : null; }).then(cb).catch(function () { cb(null); }); } catch (e) { cb(null); } }
  get('../records/target/BOHEMIA_RAIN_RAFT.json', function (j) { if (j && j.raft && j.lake) RR.data = j; });
  function sheet() {
    if (!SHEET.state) { SHEET.state = 1;
      get('map_markers/rain_raft.json', function (j) { SHEET.j = j; });
      var im = new Image(); im.decoding = 'async'; im.onload = function () { SHEET.im = im; SHEET.state = 2; }; im.onerror = function () { SHEET.state = 3; }; im.src = 'map_markers/rain_raft.webp'; }
    return SHEET.state === 2 && SHEET.j ? SHEET : null;
  }

  /* ---------------- THE CLOCK AND THE WATER ---------------- */
  function seed() { try { return BOH_ONE_SEED() >>> 0; } catch (e) { return 0; } }
  function dayT() { try { return { day: T.day | 0, t: (+T.min || 0) / 1440 }; } catch (e) { return { day: 0, t: 0 }; } }
  function flowNow() { var W = root.BohemiaWeather; if (!W || !W.flow) return 0; var d = dayT(); return W.flow(seed(), d.day, d.t); }
  function rainNow() { var W = root.BohemiaWeather; if (!W) return false; var d = dayT(); try { return !!W.at(seed(), d.day, d.t).raining; } catch (e) { return false; } }
  RR.flow = flowNow; RR.raining = rainNow;

  /* ---------------- THE WASH NETWORK AND ITS LANDINGS (per valley) ---------------- */
  function K(x, y) { return x + ',' + y; }
  function walk(x, y) { try { return cityWalkable(x, y); } catch (e) { return false; } }
  function townsNow() {
    var out = [], bs = null; try { bs = ctBases(); } catch (e) { bs = null; }
    if (!bs) return out;
    for (var nm in bs) { var b = bs[nm]; if (!b) continue; var tier = 'town'; try { tier = mapTierOf(nm) || 'town'; } catch (e) {}
      out.push({ name: nm, x: b.x | 0, y: b.y | 0, tier: tier }); }
    return out;
  }
  function footDist(t, x, y) { try { return townFootDist(townFoot(t), x, y); } catch (e) { return Math.max(Math.abs(t.x - x), Math.abs(t.y - y)); } }
  function buildNet() {
    var n = 0; try { n = om.n | 0; } catch (e) { return null; }
    if (!n || !RR.data) return null;
    var cells = {}, list = [];
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { var t = om.at(x, y); if (t && t.district === 'wash') { cells[K(x, y)] = { x: x, y: y, open: true }; list.push(cells[K(x, y)]); } }
    /* where a street crosses the wash the water goes under it in a culvert (the real valley's box culverts): the wash's own line, block
       by block (its legs are straight, 90 degrees), joins the open pieces under every crossing */
    try { var WL = (om.layout && om.layout.wash) || []; for (var li = 1; li < WL.length; li++) { var a0 = WL[li - 1], a1 = WL[li], sx = Math.sign(a1[0] - a0[0]), sy = Math.sign(a1[1] - a0[1]);
      for (var cx0 = a0[0], cy0 = a0[1], gd = 0; gd < 400; gd++) { var kk0 = K(cx0, cy0); if (!cells[kk0] && cx0 >= 0 && cy0 >= 0 && cx0 < n && cy0 < n) { cells[kk0] = { x: cx0, y: cy0, open: false }; list.push(cells[kk0]); }
        if (cx0 === a1[0] && cy0 === a1[1]) break; if (cx0 !== a1[0]) cx0 += sx; else cy0 += sy; } } } catch (e) {}
    try { (om.under && om.under.storm ? Array.from(om.under.storm) : []).forEach(function (k) { if (cells[k]) return; var p = k.split(','), cx = +p[0], cy = +p[1];
      if (cx < 0 || cy < 0 || cx >= n || cy >= n) return; cells[k] = { x: cx, y: cy, open: false }; list.push(cells[k]); }); } catch (e) {}
    if (!list.length) return null;
    /* the main water: the biggest connected run (4 ways) */
    var comp = {}, best = null, bestN = 0, cid = 0;
    list.forEach(function (c) { var k0 = K(c.x, c.y); if (comp[k0] != null) return; var q = [c], m = 0; comp[k0] = cid;
      while (q.length) { var a = q.pop(); m++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var kk = K(a.x + d[0], a.y + d[1]); if (cells[kk] && comp[kk] == null) { comp[kk] = cid; q.push(cells[kk]); } }); }
      if (m > bestN) { bestN = m; best = cid; } cid++; });
    var C = {}; list.forEach(function (c) { if (comp[K(c.x, c.y)] === best) C[K(c.x, c.y)] = c; });
    /* the open wash flows to its far end: each open cell's distance from the end, so the water's streaks run downhill */
    var reach = RR.data.raft.reach_blocks | 0 || 4, merge = RR.data.raft.merge_blocks | 0 || 3, stops = [], towns = townsNow();
    var drains = townDrains(C, towns, reach, RR.data.raft.drain_blocks | 0, n);
    towns.forEach(function (t) {
      var bc = null, bd = 1e9;
      for (var k in C) { var c = C[k], d = footDist(t, c.x, c.y); if (d > reach) continue;
        var score = d * 10 + (c.open ? 0 : 3) + Math.max(Math.abs(c.x - t.x), Math.abs(c.y - t.y)) * 0.01;
        if (score < bd) { bd = score; bc = c; } }
      if (!bc) return;
      /* the landing: the cell he steps off onto, walkable, nearest the town (the stop's own cell if he can stand on it) */
      var land = null, ld = 1e9;
      for (var r = 0; r <= 3 && !land; r++) for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; var lx = bc.x + dx, ly = bc.y + dy; if (!walk(lx, ly)) continue;
        var dd = footDist(t, lx, ly) * 4 + r; if (dd < ld) { ld = dd; land = [lx, ly]; } }
      if (!land) return;
      var near = null; stops.forEach(function (s) { if (Math.max(Math.abs(s.at[0] - bc.x), Math.abs(s.at[1] - bc.y)) <= merge) near = s; });
      if (near) { near.towns.push(t); return; }
      stops.push({ id: 'w' + bc.x + '_' + bc.y, kind: 'raft', at: [bc.x, bc.y], open: bc.open, land: land, towns: [t] });
    });
    stops.forEach(function (s) { s.name = s.towns.map(function (t) { return String(t.name).toUpperCase(); }).join(' · '); });
    return openWater({ key: om.seed, cells: C, stops: stops, n: Object.keys(C).length, drains: drains, towns: towns.length });
  }
  /* THE TOWN'S OWN DRAIN (WORLD 25, 12/5/26; ask row 874, EYES FIVE: 'A STRANGER'S FIRST RAIN HAS NO RAFT NEAR HIM; 2 OF 13 TOWNS
     HAVE A LANDING'). Rule 501(b), his words: 'all settlements next to a wash and sewer system, which is most of them'.
     MEASURED (40 new games' valleys, the seeded bases on the real map): the network served 3.5 of 14 towns on average, 1 at the
     least, 6 at the most. The reach was measured 11/30 on the old fixed valley (7 of 13); since A NEW VALLEY EVERY GAME (11/2) seats
     the towns by the campaign code, most of them stand away from the valley's five storm trunks, so a stranger's first town had none.
     REAL: the valley's flood system is not five pipes; every street drains (curb to curb, the drop inlet, the storm drain under
     the arterial) into a channel, and the channels into the Las Vegas Wash; the big washes (Flamingo, Tropicana, Duck Creek) run 3
     to 5 km apart. A town is a drain's end, never its own water: its drain runs under the streets (90 degrees, the valley's own way
     underground, lPath) to the nearest water there already is, and a drain is water the next town's drain may join (drains feed
     drains: the shape of every real drainage tree), the nearest town first, up to the file's drain_blocks. The valley's trunks are
     built before anybody is seated (the bases are read off the built valley), so the town's own drain lives here, where both are
     read. A drain is under the street (closed): the raft's one bulb under the grates; its landing is the flooded street at the
     town's door (WORLD 22's flood). */
  function townDrains(C, towns, reach, most, n) {
    var out = [], laid = 0;
    if (!(most > 0) || !towns.length) return { n: 0, cells: 0, list: out };
    var feet = towns.map(function (t) { try { return townFoot(t); } catch (e) { return null; } });
    var dOf = function (i, x, y) { var f = feet[i]; if (f) { try { return townFootDist(f, x, y); } catch (e) {} } return Math.max(Math.abs(towns[i].x - x), Math.abs(towns[i].y - y)); };
    /* each town's nearest water, kept as the water grows (only the new blocks are read again) */
    var best = towns.map(function () { return { d: 1e9, c: null }; });
    var see = function (cells) { towns.forEach(function (t, i) { if (best[i].d <= reach) return; cells.forEach(function (c) { var d = dOf(i, c.x, c.y); if (d < best[i].d) best[i] = { d: d, c: c }; }); }); };
    var all = []; for (var k0 in C) all.push(C[k0]); see(all);
    for (var guard = 0; guard < towns.length; guard++) {
      var bi = -1; towns.forEach(function (t, i) { if (best[i].d > reach && best[i].c && (bi < 0 || best[i].d < best[bi].d)) bi = i; });
      if (bi < 0 || best[bi].d > most) break;
      /* from the water to the town's door: vertical first, then across (lPath's order), stopping on the street beside its ground */
      var a = best[bi].c, t = towns[bi], x = a.x, y = a.y, sy = Math.sign(t.y - y), sx = Math.sign(t.x - x), added = [], steps = 0;
      while (dOf(bi, x, y) > 1 && steps++ < 4 * n) {
        if (y !== t.y) y += sy; else x += sx;
        if (x < 0 || y < 0 || x >= n || y >= n) break;
        var kk = K(x, y); if (C[kk]) continue; C[kk] = { x: x, y: y, open: false, drain: t.name }; added.push(C[kk]); }
      out.push({ town: t.name, from: [a.x, a.y], to: [x, y], blocks: added.length });
      laid += added.length; best[bi].d = dOf(bi, x, y); best[bi].c = C[K(x, y)] || best[bi].c;
      see(added);
    }
    return { n: out.length, cells: laid, list: out };
  }
  /* the water the frame draws: the open blocks once, never a walk through every drain under the streets each frame */
  function openWater(N) { var L = []; for (var k in N.cells) if (N.cells[k].open) L.push(N.cells[k]); N.open = L; return N; }
  function basesNow() { try { return ctBases(); } catch (e) { return null; } }
  function net() { var k = null; try { k = om.seed; } catch (e) {} if (!RR.data) return null;
    var bs = basesNow(); if (RR.netKey !== k || !RR.net || RR.netBases !== bs) { RR.net = buildNet(); RR.netKey = k; RR.netBases = bs; }   /* WORLD 25: the seated towns are part of the key (a net built before the bases were worked out had no landing for good) */
    if (RR.net && RR.net.out === undefined && !RR.net.outAsked && region()) { var N0 = RR.net; N0.outAsked = true;   /* WORLD 21: the wash to the lake, once the real land is in, in idle time (a one-time 30 ms read off the frame) */
      var job = function () { if (RR.net !== N0) return; var t0 = performance.now(); try { N0.out = outflow(N0) || null; } catch (e) { N0.out = null; RR.err = 'outflow: ' + String(e && e.message || e); } openWater(N0); RR.outMs = Math.round(performance.now() - t0); try { render(); } catch (e) {} };
      try { if (root.requestIdleCallback) requestIdleCallback(job, { timeout: 3000 }); else setTimeout(job, 0); } catch (e) { setTimeout(job, 0); } }
    return RR.net; }
  function netRoute(a, b) {
    var N = net(); if (!N) return null; var C = N.cells, s = K(a[0], a[1]), e = K(b[0], b[1]); if (!C[s] || !C[e]) return null;
    var from = {}, q = [s], h = 0; from[s] = '';
    while (h < q.length) { var k = q[h++]; if (k === e) break; var c = C[k];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var kk = K(c.x + d[0], c.y + d[1]); if (C[kk] && from[kk] == null) { from[kk] = k; q.push(kk); } }); }
    if (from[e] == null) return null;
    var path = [], cur = e; while (cur) { var cc = C[cur]; path.push([cc.x, cc.y, cc.open ? 1 : 0]); cur = from[cur]; }
    return path.reverse();
  }

  /* ---------------- THE DOCKS (the region's real land) ---------------- */
  function region() { var R = root.BOH_REGION; return R && R.ready && R.real && R.pass ? R : null; }
  function isWater(R, x, y) { try { return R.passAt(x, y) === 3; } catch (e) { return false; } }
  function buildDocks() {
    var R = region(); if (!R || !RR.data) return null;
    var out = [];
    (RR.data.lake.docks || []).forEach(function (d) {
      var p = null; (R.places || []).forEach(function (q) { if (q.name === d.place) p = q; }); if (!p) return;
      var w = null, wd = 1e9, max = RR.data.lake.pier_max | 0 || 8;
      for (var r = 1; r <= max && !w; r++) for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; if (!isWater(R, p.x + dx, p.y + dy)) continue;
        var dd = Math.hypot(dx, dy); if (dd < wd) { wd = dd; w = [p.x + dx, p.y + dy]; } }
      if (!w) return;
      /* the pier: straight from the town's block to the water, one plank-run a block (Bresenham) */
      var pier = [], x0 = p.x, y0 = p.y, x1 = w[0], y1 = w[1], ddx = Math.abs(x1 - x0), ddy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = ddx - ddy;
      for (var guard = 0; guard < 40; guard++) { pier.push([x0, y0]); if (x0 === x1 && y0 === y1) break; var e2 = 2 * err; if (e2 > -ddy) { err -= ddy; x0 += sx; } if (e2 < ddx) { err += ddx; y0 += sy; } }
      /* where he steps off: the first block of the pier he can stand on past the town's own (so a walk to the boat does not open the town) */
      var land = [p.x, p.y]; for (var pi = 1; pi < pier.length; pi++) { if (isWater(R, pier[pi][0], pier[pi][1])) break; try { if (cityWalkable(pier[pi][0], pier[pi][1])) { land = pier[pi]; break; } } catch (e) {} }
      out.push({ id: 'd' + d.place.replace(/\W+/g, '_'), kind: 'boat', place: p, at: w, land: land, pier: pier, who: d.who, name: d.place, towns: [{ name: p.name, x: p.x, y: p.y, tier: p.tier, region: true }] });
    });
    return out;
  }
  function docks() { var R = region(); var k = R ? (om.seed + ':' + (R.lakePainted || 0) + ':' + (R.places || []).length) : null; if (!R) return []; if (RR.docksKey !== k || !RR.docks) { RR.docks = buildDocks() || []; RR.docksKey = k; } return RR.docks; }
  function lakeRoute(a, b) {
    var R = region(); if (!R) return null; var s = K(a[0], a[1]), e = K(b[0], b[1]), from = {}, q = [a], h = 0; from[s] = '';
    while (h < q.length && h < 20000) { var c = q[h++], kc = K(c[0], c[1]); if (kc === e) break;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; var nx = c[0] + dx, ny = c[1] + dy, kk = K(nx, ny);
        if (from[kk] != null || !isWater(R, nx, ny)) continue; if (dx && dy && !(isWater(R, nx, c[1]) && isWater(R, c[0], ny))) continue; from[kk] = kc; q.push([nx, ny]); } }
    if (from[e] == null) return null;
    var path = [], cur = e; while (cur) { var p = cur.split(','); path.push([+p[0], +p[1], 1]); cur = from[cur]; }
    return path.reverse();
  }
  /* ---------------- THE WASH TO THE LAKE (WORLD 21, 12/4/26; WORLD 18's NEXT: 'the Las Vegas Wash out of the valley to Lake Mead') ----------------
     Real: the Las Vegas Wash carries the whole valley's storm water east through the wetlands into Lake Mead's Las Vegas Bay; in a
     flash flood it runs bank to bank. MEASURED (the demo valley K7QM9X): the rolled valley's open wash turned south and never left the
     valley; the region's real wash (tools/bohemia_world_region.py WASHES 'Las Vegas Wash to the Bay', code 's') ran from the bay's
     shore to 33 blocks short of it; no raft went past the valley, so the rain raft and the lake boat were two networks that never met.
     NOW, once the real land is in: the wet wash (every block of the region's wash and shore that touches the lake, found from the
     water's side, never a scan of the whole region) is joined to the valley's own water at their nearest blocks: under the valley's
     streets the run is a storm trunk (the real valley's drains empty into the wash: the raft's one bulb under the grates), out on the
     open ground the flood runs on top; then down the real wash to its mouth on the bay. Those blocks join the network's water, so the
     map's own band of brown water (draw) runs out to the lake while the washes run, and a raft at any landing offers the lake's
     marinas too: down the wash, out across the bay to the marina's pier. ONE WAY, downstream: a flood does not carry a raft back up
     (the boat never offers the wash). Gate: gates/the_wash_to_the_lake_gate.js. */
  function outflow(N) {
    var R = region(); if (!R || !R.land || !R.compass || !R.pass || !N) return null;
    var n = om.n | 0, C = R.compass, inV = function (x, y) { return x >= 0 && y >= 0 && x < n && y < n; };
    var code = function (x, y) { if (inV(x, y)) return null; var a = null; try { a = R.land.at(x, y, C); } catch (e) { a = null; } return a ? a.code : null; };
    /* the lake: the water the marinas float on (8 ways from the first dock's own water), never a pond in the wetlands beside it */
    var dk = docks(); if (!dk.length) return null;
    var lake = {}, ql = [dk[0].at], nl = 0; lake[K(dk[0].at[0], dk[0].at[1])] = 1;
    while (ql.length && nl < 200000) { var cl = ql.pop(); nl++; for (var ly = -1; ly <= 1; ly++) for (var lx = -1; lx <= 1; lx++) { var x9 = cl[0] + lx, y9 = cl[1] + ly, k9 = K(x9, y9); if (lake[k9] || !isWater(R, x9, y9)) continue; lake[k9] = 1; ql.push([x9, y9]); } }
    var wet = function (x, y) { return !!lake[K(x, y)]; };
    var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    /* the wet wash: the region's wash blocks that touch the lake, and every wash block joined to them */
    var comp = {}, seeds = [], cid = 0, sizes = [];
    for (var kl in lake) { var pl = kl.split(','), wx = +pl[0], wy = +pl[1];
      D4.forEach(function (d) { var x = wx + d[0], y = wy + d[1]; if (code(x, y) === 's') seeds.push([x, y]); }); }
    seeds.forEach(function (sd) { var kk = K(sd[0], sd[1]); if (comp[kk] != null) return; var q = [sd], m = 0; comp[kk] = cid;
      while (q.length && m < 20000) { var c = q.pop(); m++; D4.forEach(function (d) { var x = c[0] + d[0], y = c[1] + d[1], k2 = K(x, y); if (comp[k2] == null && code(x, y) === 's') { comp[k2] = cid; q.push([x, y]); }   /* a road over the wash is still the wash (the code, never the pass) */ }); }
      sizes.push(m); cid++; });
    if (!cid) return null;
    /* the nearest pair: a block of the valley's water and a block of the wet wash (a real channel, not a lone shore block: the bigger one wins a tie) */
    var cells = []; for (var kc in N.cells) cells.push(N.cells[kc]);
    var best = null; for (var kw in comp) { var p = kw.split(','), bx = +p[0], by = +p[1], sz = sizes[comp[kw]];
      if (sz < 8) continue;
      for (var i = 0; i < cells.length; i++) { var c0 = cells[i], dd = Math.max(Math.abs(c0.x - bx), Math.abs(c0.y - by)) - Math.min(sz, 400) / 4000;
        if (!best || dd < best.d) best = { d: dd, a: [c0.x, c0.y], b: [bx, by], id: comp[kw] }; } }
    if (!best) return null;
    /* the run between them, 4 ways, over anything but the lake and the peaks (a short BFS, bounded) */
    var A = best.a, B = best.b, from = {}, q2 = [A], h = 0; from[K(A[0], A[1])] = '';
    while (h < q2.length && h < 12000) { var c1 = q2[h++], k1 = K(c1[0], c1[1]); if (c1[0] === B[0] && c1[1] === B[1]) break;
      D4.slice().sort(function (u, v) { return (Math.abs(c1[0] + u[0] - B[0]) + Math.abs(c1[1] + u[1] - B[1])) - (Math.abs(c1[0] + v[0] - B[0]) + Math.abs(c1[1] + v[1] - B[1])); }).forEach(function (d) {
        var x = c1[0] + d[0], y = c1[1] + d[1], k3 = K(x, y); if (from[k3] != null) return; var ps = R.passAt(x, y); if (ps === 3 || ps === 4) return; from[k3] = k1; q2.push([x, y]); }); }
    if (from[K(B[0], B[1])] == null) return null;
    var run = [], cur = K(B[0], B[1]); while (cur) { var pp = cur.split(','); run.push([+pp[0], +pp[1]]); cur = from[cur]; } run.reverse();
    /* down the wet wash to its mouth: the nearest block of it beside the lake, and the lake block it opens into */
    var from2 = {}, q3 = [B], h2 = 0, M = null, Wm = null; from2[K(B[0], B[1])] = '';
    while (h2 < q3.length && h2 < 20000) { var c2 = q3[h2++];
      for (var j = 0; j < 4 && !Wm; j++) { var wx2 = c2[0] + D4[j][0], wy2 = c2[1] + D4[j][1]; if (wet(wx2, wy2)) { M = c2; Wm = [wx2, wy2]; } }
      if (Wm) break;
      D4.forEach(function (d) { var x = c2[0] + d[0], y = c2[1] + d[1], k4 = K(x, y); if (from2[k4] == null && comp[k4] === best.id) { from2[k4] = K(c2[0], c2[1]); q3.push([x, y]); } }); }
    if (!M) return null;
    var down = [], cur2 = K(M[0], M[1]); while (cur2) { var p2 = cur2.split(','); down.push([+p2[0], +p2[1]]); cur2 = from2[cur2]; } down.reverse();
    /* into the network's water: under the valley's streets a storm trunk (closed), out on the open ground the flood on top */
    var added = 0, under = 0, open = 0;
    run.concat(down.slice(1)).forEach(function (c) { var kk2 = K(c[0], c[1]); if (N.cells[kk2]) return; var op = !inV(c[0], c[1]); N.cells[kk2] = { x: c[0], y: c[1], open: op, out: true }; added++; if (op) open++; else under++; });
    return { a: A, b: B, m: M, w: Wm, run: run.length, down: down.length, added: added, under: under, open: open, gap: Math.round(best.d) };
  }
  RR.outflow = function () { var N = net(); return N && N.out ? { a: N.out.a, m: N.out.m, w: N.out.w, run: N.out.run, down: N.out.down, added: N.out.added, under: N.out.under, open: N.out.open, gap: N.out.gap } : null; };
  /* a raft from a landing down the wash, out across the bay, to a marina's pier */
  function raftToDock(from, to) {
    var N = net(); if (!RR.toLake || !N || !N.out || to.kind !== 'boat' || !to.pier) return null;
    var r1 = netRoute(from.at, N.out.m); if (!r1) return null;
    var w = lakeRoute(N.out.w, to.at); if (!w) return null;
    var b = to.pier.slice().reverse().map(function (c) { return [c[0], c[1], 1]; });
    return r1.concat(w).concat(b.slice(1));
  }
  function route(from, to) {
    if (from.kind === 'raft') return to.kind === 'boat' ? raftToDock(from, to) : netRoute(from.at, to.at);
    var w = lakeRoute(from.at, to.at); if (!w) return null;
    var a = from.pier.map(function (c) { return [c[0], c[1], 1]; }), b = to.pier.slice().reverse().map(function (c) { return [c[0], c[1], 1]; });
    return a.slice(0, -1).concat(w).concat(b.slice(1));
  }
  RR.route = route;

  /* ---------------- THE PRICE (ECONOMY's, rule 501(e): ECONOMY SIX 12/1, Battle Brothers' harbor, distance times men) ----------------
     The file's price block is the whole rule (records/target/BOHEMIA_RAIN_RAFT.json price: a man's fare is `batteries` for every
     `blocks` straight blocks between the stops, the boat's and the raft's own, never under min_per_man; times the men; a whole battery,
     Battle Brothers' ten crowns). fare() is pure and is the one place it is worked: the card, the ride and gate THE WATER FARE all call it. */
  var FLOOR = { v: null };
  get('../records/target/bb/price_table.json', function (j) { if (j && j.conversion) FLOOR.v = +j.conversion.floorBatteries; });
  function men() { try { return Math.max(1, crewCount() | 0); } catch (e) { return 1; } }
  function purse() { try { return loopBats() | 0; } catch (e) { return 0; } }
  function fare(P, kind, blocks, m, floor) {
    var R = P && P[kind === 'raft' ? 'raft' : 'lake']; if (!R || !(+R.blocks > 0)) return null;
    var each = Math.max(+((P.min_per_man || {}).value) || 0, (+R.batteries || 0) * (+blocks || 0) / +R.blocks);
    return Math.max(floor == null ? 1 : +floor, Math.round(Math.max(1, m | 0) * each));
  }
  RR.fare = fare;
  function priceOf(from, to, m) {
    var P = RR.data && RR.data.price; if (!P) return null;
    return fare(P, from.kind === 'raft' ? 'raft' : 'lake', Math.hypot(to.at[0] - from.at[0], to.at[1] - from.at[1]), m == null ? men() : m, FLOOR.v);
  }
  RR.price = priceOf;
  function rideMins(kind, cells) { var D = RR.data && RR.data[kind === 'raft' ? 'raft' : 'lake']; return D ? cells * (+D.mins_per_block || 2) : 0; }
  function hm(m) { m = Math.round(m); return m >= 60 ? (Math.round(m / 6) / 10) + ' H' : m + ' MIN'; }

  /* ---------------- WHERE HE IS ---------------- */
  function stopsNow() { var out = []; if (flowNow() > 0) { var N = net(); if (N) out = out.concat(N.stops); } return out.concat(docks()); }
  function near(s) { try { if (Math.max(Math.abs(city.x - s.land[0]), Math.abs(city.y - s.land[1])) <= 2) return true; for (var i = 0; i < s.towns.length; i++) if (footDist(s.towns[i], city.x, city.y) <= 1) return true; } catch (e) {} return false; }
  RR.stops = stopsNow; RR.near = near;

  /* ---------------- THE CARD: who rows, where he goes, what it costs ---------------- */
  function words() { return (RR.data && RR.data.words) || {}; }
  function fill(t, c) { return root.BohemiaMoneyWords.fill(t, c); }   /* ECONOMY SEVEN 12/4: the one line filler, the price agreeing */
  /* the fare said in the raftman's mouth (WORLD 22, ask row 838, EYES 3: 'a man alone still reads "1 batteries"'): one battery is 'one
     battery', a man alone is 'just you'; the words are the file's (draft), the count is said the one way (ECONOMY SEVEN 12/4,
     engine/bohemia_money_words.js bat(p, 'one'), rule 495(b)) */
  function priceLine(m, p) {
    var W = words(), bats = p == null ? '' : root.BohemiaMoneyWords.bat(p, 'one');
    return fill(m === 1 && W.price_line_alone ? W.price_line_alone : W.price_line, { men: m, price: p, bats: bats });
  }
  RR.priceLine = priceLine;
  function offer(s) {
    var E = root.BohemiaRoadEvents; if (!E || !E.card || !RR.data) return false;
    var W = words(), all = s.kind === 'raft' ? ((net() || {}).stops || []).concat(RR.toLake && (net() || {}).out ? docks() : []) : docks(), m = men(), have = purse();   /* WORLD 21: down the wash to the lake's marinas too (one way) */
    var dests = all.filter(function (o) { return o !== s && o.id !== s.id; }).map(function (o) { var r = route(s, o); return r ? { s: o, r: r, p: priceOf(s, o, m), mins: rideMins(s.kind, r.length - 1) } : null; })
      .filter(Boolean).sort(function (a, b) { return a.mins - b.mins; });
    if (s.kind === 'raft') { var lake = dests.filter(function (d) { return d.s.kind === 'boat'; }).slice(0, 2);   /* WORLD 21: the two nearest marinas always on the card, after the landings */
      dests = dests.filter(function (d) { return d.s.kind !== 'boat'; }).slice(0, 5 - lake.length).concat(lake); }
    else dests = dests.slice(0, 5);
    if (!dests.length) return false;
    var who = s.kind === 'raft' ? RR.data.raft.who : (s.who || {}), first = dests[0];
    var says = (s.kind === 'raft' ? W.raft_says : W.boat_says) || [''];
    var li = (((RR.rides + (s.at[0] | 0)) % says.length) + says.length) % says.length;   /* ECONOMY SIX 12/1: a dock west of the valley sits at a negative block (BOULDER BEACH -37), and -37 % 2 is -1 in JS: the boatman said nothing, his fare line with it */
    var text = fill(says[li], { town: first.s.name, price_line: priceLine(m, first.p) });
    var opts = dests.map(function (d) {
      var short = d.p != null && have < d.p;
      return { t: fill((s.kind === 'raft' && d.s.kind === 'boat' && W.to_lake) || W.to || 'TO {to}', { to: d.s.name }),   /* WORLD 21: down the wash to a marina */ tag: (d.p != null ? d.p + ' BAT · ' : '') + hm(d.mins), off: short || d.p == null,
        fn: function () { try { E.close(false); } catch (e) {} go(s, d); } };
    });
    opts.push({ t: W.not_today || 'Not today.', fn: function () { try { E.close(); } catch (e) {} } });
    E.card({ look: who.look, name: who.name, from: who.from, head: s.kind === 'raft' ? (W.raft_head || 'THE WASH') : (W.boat_head || 'THE DOCK') + ' · ' + s.name, text: text, opts: opts });
    RR.offered = { stop: s.id, kind: s.kind, dests: dests.map(function (d) { return { to: d.s.name, id: d.s.id, kind: d.s.kind, price: d.p, mins: Math.round(d.mins), cells: d.r.length - 1 }; }), men: m, have: have };
    return true;
  }
  RR.offer = function (id) { var s = stopsNow().filter(function (x) { return x.id === id; })[0]; return s ? offer(s) : false; };

  /* ---------------- THE RIDE ---------------- */
  var KEY = 'bohemia.rainraft.ride.v1';
  function go(s, d) {
    var E = root.BohemiaRoadEvents; if (!d || !d.r || RR.ride) return false;
    if (d.p != null && d.p > 0) { if (purse() < d.p) { say(fill(words().cant_pay, { price: d.p })); return false; }
      try { if (E && E.apply) E.apply({ bats: -d.p }, { id: 'rainraft', why: (s.kind === 'raft' ? 'the raft to ' : 'the boat to ') + d.s.name }); } catch (e) { RR.err = String(e && e.message || e); } }
    try { if (typeof travelStop === 'function') travelStop(); } catch (e) {}
    var D = RR.data[s.kind === 'raft' ? 'raft' : 'lake'], n = d.r.length - 1, lo = D.ride_ms[0] / Math.max(1, n), hi = D.ride_ms[1] / Math.max(1, n);
    var ms = Math.max(lo, Math.min(hi, +D.ms_per_block || 100));
    var ride = { kind: s.kind, from: s, to: d.s, path: d.r, i: 0, t0: performance.now(), ms: ms, minsPer: +D.mins_per_block || 2, acc: 0, mins: 0, lastAdv: performance.now(), held: false, ev: null, evAt: -1, price: d.p };
    /* an event halfway, maybe (rule 501(d)) */
    var evs = ((RR.data.events || {})[s.kind] || []).filter(function (e) { if (/UNDER/.test(e.head || '') && !d.r.some(function (c) { return !c[2]; })) return false; return true; });
    if (evs.length && Math.random() < (+D.event_chance || 0)) { ride.ev = evs[Math.floor(Math.random() * evs.length)];
      var under = [], lo2 = Math.floor(n * 0.3), hi2 = Math.max(lo2 + 1, Math.floor(n * 0.7));
      for (var i = lo2; i < hi2; i++) if (!d.r[i][2]) under.push(i);
      ride.evAt = /UNDER/.test(ride.ev.head || '') && under.length ? under[Math.floor(Math.random() * under.length)] : lo2 + Math.floor(Math.random() * (hi2 - lo2)); }
    RR.ride = ride; RR.rides++;
    try { localStorage.setItem(KEY, JSON.stringify({ to: d.s.land, seed: om.seed })); } catch (e) {}
    try { camHold(); } catch (e) {}
    requestAnimationFrame(tick);
    return true;
  }
  RR.go = function (fromId, toId) { var all = stopsNow(), s = all.filter(function (x) { return x.id === fromId; })[0], t = all.filter(function (x) { return x.id === toId; })[0];
    if (!s || !t) return false; var r = route(s, t); return r ? go(s, { s: t, r: r, p: priceOf(s, t), mins: rideMins(s.kind, r.length - 1) }) : false; };
  function payClock(force) {
    var R = RR.ride; if (!R || R.acc <= 0) return; var now = performance.now();
    if (!force && now - R.lastAdv < 220) return;
    var m = R.acc; R.acc = 0; R.lastAdv = now; R.mins += m;
    try { advance(m); } catch (e) { RR.err = String(e && e.message || e); }
  }
  function cellOf(R) { return R.path[Math.min(R.i, R.path.length - 1)]; }
  /* THE WATER, HEARD (SOUNDS FOUR 12/4, rule 501): what the shell's ear needs, read here where it is known (the rain, the washes'
     flow, the ride and whether its cell runs under the street, as __MAP_YOU_AWAY reads it). The map's state carries it
     (mapState().water, BOHEMIA_CITY_WORLD.html) and engine/bohemia_water_heard.js plays it. n counts rides, so two rides a
     moment apart are heard as two. */
  RR.heard = function () { var R = RR.ride, c = R ? cellOf(R) : null;
    return { raining: rainNow(), flow: Math.round(flowNow() * 100) / 100,
      ride: R ? { kind: R.kind, under: !!(R.kind === 'raft' && c && !c[2]), held: !!R.held, n: RR.rides } : null }; };
  function tick() { RR.inTick = true; try { tickBody(); } finally { RR.inTick = false; } }
  function tickBody() {
    var R = RR.ride; if (!R) return;
    try { if (typeof MODE !== 'undefined' && MODE !== 'city') { land(cellOf(R), true); return; } } catch (e) {}
    try { if (typeof LOOP !== 'undefined' && LOOP.fighting) { land(cellOf(R), true); return; } } catch (e) {}
    try { if (typeof TRAVEL !== 'undefined' && TRAVEL) travelStop(); } catch (e) {}
    if (R.held) { requestAnimationFrame(tick); return; }
    var now = performance.now(), target = Math.min(R.path.length - 1, Math.floor((now - R.t0) / R.ms));
    while (R.i < target) {
      R.i++; var c = R.path[R.i];
      try { city.x = c[0]; city.y = c[1]; } catch (e) {}
      R.acc += R.minsPer;
      if (R.i === R.evAt && R.ev && !R.evDone) { R.evDone = true; payClock(true); event(R); break; }
    }
    root.__MAP_YOU_AWAY = R.kind === 'raft' && !cellOf(R)[2];
    payClock(false);
    try { render(); } catch (e) {}
    if (!RR.ride) return;
    if (R.i >= R.path.length - 1 && !R.held) { land(R.to.land, false); return; }
    requestAnimationFrame(tick);
  }
  function nearestLand(c) {
    for (var r = 0; r <= 6; r++) for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; if (walk(c[0] + dx, c[1] + dy)) return [c[0] + dx, c[1] + dy]; }
    return null;
  }
  function land(at, early, line) {
    var R = RR.ride; if (!R) return;
    payClock(true);
    var to = (early ? nearestLand(at) : at) || R.from.land;
    try { city.x = to[0]; city.y = to[1]; } catch (e) {}
    root.__MAP_YOU_AWAY = false; RR.ride = null;
    try { localStorage.removeItem(KEY); } catch (e) {}
    RR.last = { kind: R.kind, from: R.from.name, to: R.to.name, mins: Math.round(R.mins), cells: R.path.length - 1, early: !!early, ev: R.ev ? R.ev.id : null, price: R.price };
    var W = words();
    say(line || (early ? (W.ashore || '') : fill(R.kind === 'raft' ? W.landed_raft : W.landed_boat, { to: R.to.name, mins: hm(R.mins) })));
    try { if (typeof saveNow === 'function') setTimeout(function () { try { saveNow('raft'); } catch (e) {} }, 0); } catch (e) {}
    try { render(); } catch (e) {}
    /* he arrives where he paid to go: the town opens, as any walk to a town does (Battle Brothers' port: you are in the town) */
    if (!early) setTimeout(function () { try { var t = R.to.towns && R.to.towns[0], moving = typeof TRAVEL !== 'undefined' && !!TRAVEL;
      if (t && typeof townTap === 'function' && !RR.ride && !moving && city.x === to[0] && city.y === to[1]) townTap(t); } catch (e) {} }, 650);   /* only if he is still standing where he landed */
  }
  function say(s) { try { if (s && typeof travelSay === 'function') travelSay(s); } catch (e) {} }
  /* a crash, a closed tab: a ride that never landed puts him on its landing at the next load */
  try { var lost = JSON.parse(localStorage.getItem(KEY) || 'null'); if (lost && lost.to) { RR.lost = lost; setTimeout(function () { try { if (om && om.seed === lost.seed && !RR.ride) { city.x = lost.to[0]; city.y = lost.to[1]; } localStorage.removeItem(KEY); } catch (e) {} }, 4000); } } catch (e) {}

  /* the ride's event: the road's own mouth card, the file's words */
  function crewName() { try { var M = root.BohemiaRoadMore && root.BohemiaRoadMore.men ? root.BohemiaRoadMore.men() : []; if (M.length) return M[Math.floor(Math.random() * M.length)].name; } catch (e) {} return 'the new one'; }
  function event(R) {
    var E = root.BohemiaRoadEvents, ev = R.ev; if (!E || !E.card) return;
    R.held = true; R.heldAt = performance.now(); RR.events++;
    var dock = R.kind === 'boat' ? (R.from.who || {}) : {}, cx = { man: crewName(), dockman: dock.name || 'THE BOATMAN', docklook: dock.look || 'cast_widebrim' };
    var fx = function (o) { try { return JSON.parse(fill(JSON.stringify(o.fx || {}), cx)); } catch (e) { return o.fx || {}; } };
    var need = function (n) { if (!n) return true; if (n.food) { try { var w = wagonGet(); if (!w || (w.food | 0) < n.food) return false; } catch (e) { return false; } } return true; };
    var tag = function (f) { if (f.ashore) return 'GET OFF HERE'; if (f.fight || (f.chance && f.chance.no && f.chance.no.fight)) return 'MAYBE A FIGHT'; if (f.chance) return 'A CHANCE'; if (f.food) return (f.food > 0 ? '+' : '') + f.food + ' FOOD'; if (f.mins) return hm(f.mins); return ''; };
    var who = ev.who || {};
    E.card({ quiet: !!ev.quiet, look: fill(who.look, cx), name: fill(who.name, cx), from: fill(who.from, cx), head: ev.head, text: fill(ev.says, cx),
      opts: (ev.opts || []).map(function (o) { var f = fx(o); return { t: fill(o.t, cx), tag: tag(f), off: !need(o.need), fn: function () { chose(R, ev, f); } }; }) });
    RR.lastEvent = { id: ev.id, at: R.i, of: R.path.length - 1, kind: R.kind };
  }
  function chose(R, ev, f) {
    var E = root.BohemiaRoadEvents, ashore = !!f.ashore, f2 = {}; Object.keys(f).forEach(function (k) { if (k !== 'ashore') f2[k] = f[k]; });
    var r = { say: f.say || '', got: [], fight: false };
    try { r = E.apply(f2, { id: ev.id, name: (ev.who || {}).name, why: R.kind === 'raft' ? 'the wash' : 'the lake' }); } catch (e) { RR.err = String(e && e.message || e); }
    try { E.close(false); } catch (e) {}
    var line = (r.say || '') + (r.got && r.got.length ? ' (' + r.got.join(', ') + ')' : '');
    RR.chosen = { id: ev.id, ashore: ashore, fight: !!r.fight, got: r.got || [] };
    if (!RR.ride) return;
    if (ashore || r.fight) { land(cellOf(R), true, line); return; }
    R.t0 += performance.now() - (R.heldAt || performance.now()); R.held = false; say(line);
    if (!RR.inTick) requestAnimationFrame(tick);   /* a quiet event answers inside the frame that met it: that frame goes on */
  }

  /* ---------------- THE TAP ---------------- */
  function tap(sx, sy) {
    if (RR.ride) return true;   /* on the water nothing on the map answers a finger */
    for (var i = RR.hits.length - 1; i >= 0; i--) { var h = RR.hits[i], b = h.box;
      if (sx < b.x - 6 || sx > b.x + b.w + 6 || sy < b.y - 6 || sy > b.y + b.h + 6) continue;
      if (near(h.s)) { RR.pending = null; return offer(h.s) || true; }
      RR.pending = { s: h.s, at: performance.now() };
      try { if (typeof townTap === 'function' && h.s.towns && h.s.towns[0] && h.s.kind === 'boat') { RR.pending.town = true; } } catch (e) {}
      try { travelTo(0, 0, h.s.land); } catch (e) { RR.pending = null; }
      return true; }
    return false;
  }
  /* WORLD 27 (rule 533(a)): where a finger is on a drawn vessel, how far from its middle, and what a tap there does; nothing changes */
  RR.hitAt = function (sx, sy) { if (RR.ride) return null; var best = null;
    for (var i = RR.hits.length - 1; i >= 0; i--) { var b = RR.hits[i].box; if (sx < b.x - 6 || sx > b.x + b.w + 6 || sy < b.y - 6 || sy > b.y + b.h + 6) continue;
      var d = Math.hypot(sx - (b.x + b.w / 2), sy - (b.y + b.h / 2)); if (!best || d < best.d) best = { d: d }; }
    return best ? { d: best.d, go: function () { return tap(sx, sy); } } : null; };
  RR.tap = tap;

  /* ---------------- THE DRAWING (the parties' pass, once a frame) ---------------- */
  function onGlass(s, pad) { return !(s.sx < -pad || s.sx > CVW + pad || s.sy < -pad || s.sy > CVH + pad); }
  function hidden(x, y) { try { return typeof fogHides === 'function' && fogHides(x, y); } catch (e) { return false; } }
  function manPx() { try { return 56 * MAP_PERSON_K * MAP_PEOPLE_K * 100 / 112; } catch (e) { return 50; } }
  function nightNow() { try { return !!isNight(); } catch (e) { return false; } }
  /* a vessel: its picture along '\' (block x) or mirrored for '/' (block y), the waterline on (sx, fy) */
  /* where a vessel's pixels fall (the picture, its waterline, its bulb's glow), worked once: the drawing reads it, and so does the
     depth cut round a landing's raft (WORLD 25 12/5: measured on the phone slowed 4x, the cut, not the drawing, is the cost, about
     0.7 microseconds a CSS pixel of its box; the raft's box was a fixed 120 x 100 round a raft of 81 x 67 at the map's own zoom) */
  function vesselGeo(S, cell, sx, fy, along, bob) {
    var q = S.j.cells[cell]; if (!q) return null;
    var z = manPx() / (1.75 * S.j.px_per_m), w = q.rect[2] * z, h = q.rect[3] * z, ax = q.anchor[0] * z, ay = q.anchor[1] * z, flip = along === 'y';
    var x0 = flip ? sx - (w - ax) : sx - ax, y0 = fy - ay + (bob || 0), eh = Math.max(3, h * 0.12), nt = nightNow();
    var X0 = Math.min(x0, sx - w * 0.42), Y0 = y0, X1 = Math.max(x0 + w, sx + w * 0.42), Y1 = Math.max(y0 + h, fy + 1 + eh), bulb = null, bm = q.marks && q.marks.bulb;
    if (bm) { bulb = { x: flip ? x0 + (w - bm[0] * z) : x0 + bm[0] * z, y: y0 + bm[1] * z, r: (nt ? 22 : 10) * z * 0.8 + 4 };
      X0 = Math.min(X0, bulb.x - bulb.r); Y0 = Math.min(Y0, bulb.y - bulb.r); X1 = Math.max(X1, bulb.x + bulb.r); Y1 = Math.max(Y1, bulb.y + bulb.r); }
    return { q: q, z: z, w: w, h: h, x0: x0, y0: y0, flip: flip, sx: sx, fy: fy, eh: eh, nt: nt, bulb: bulb, box: { x: Math.floor(X0) - 1, y: Math.floor(Y0) - 1, w: Math.ceil(X1 - X0) + 2, h: Math.ceil(Y1 - Y0) + 2 } };
  }
  function vessel(S, cell, sx, fy, along, bob, V) {
    V = V || vesselGeo(S, cell, sx, fy, along, bob); if (!V) return null;
    var q = V.q, w = V.w, h = V.h, x0 = V.x0, y0 = V.y0;
    g.save(); g.imageSmoothingEnabled = false;
    /* the hull sits IN the water: a dark band at the waterline */
    g.fillStyle = 'rgba(16,14,12,0.35)'; g.beginPath(); g.ellipse(V.sx, V.fy + 1, w * 0.42, V.eh, 0, 0, 7); g.fill();
    if (V.flip) { g.translate(x0 + w, y0); g.scale(-1, 1); g.drawImage(S.im, q.rect[0], q.rect[1], q.rect[2], q.rect[3], 0, 0, w, h); }
    else g.drawImage(S.im, q.rect[0], q.rect[1], q.rect[2], q.rect[3], x0, y0, w, h);
    g.restore();
    var B = V.bulb; if (B) { var bx = B.x, by = B.y, rr = B.r;
      g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createRadialGradient(bx, by, 0, bx, by, rr);
      gr.addColorStop(0, 'rgba(255,214,140,' + (V.nt ? 0.55 : 0.25) + ')'); gr.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = gr; g.fillRect(bx - rr, by - rr, rr * 2, rr * 2); g.restore(); }
    return { x: x0, y: y0, w: w, h: h };
  }
  function diamond(s, k, fill) { var hw = TW / 2 * k, hh = TH / 2 * k; g.beginPath(); g.moveTo(s.sx, s.sy - hh); g.lineTo(s.sx + hw, s.sy); g.lineTo(s.sx, s.sy + hh); g.lineTo(s.sx - hw, s.sy); g.closePath(); g.fillStyle = fill; g.fill(); }
  /* THE STREET FLOODS AT THE LANDING (WORLD 22, 12/4; ask row 838, EYES 3 12/2: 'THE WATER IS NOT SEEN: in K7QM9X 0 blocks painted
     at both landings, the open wash all in the dark... the landings mostly sit where it dives under a street'). MEASURED, two causes:
     the water was painted only where the channel is open to the sky (an under-street landing got a dark diamond, a stain), and what
     water there was lay UNDER the raft and his men, who stand on the landing's own block (a raft is wider than a block). Real: Las Vegas
     builds its streets to carry the flood, curb to curb (the Regional Flood Control District's own design: the street is the first
     channel, the drop inlets take it to the culvert), so in the rain a landing stands in a flooded street: every road block within two of
     the landing under brown water, deepest at the inlet, shallowing out, the grey sky's sheen on it and the rain ringing it, the inlet
     swallowing it. Wider than the raft, so it is seen round the raft and his men. The same brown and foam as the channel (one water),
     stepped on the beat (mapArtBeat, never a frame of its own), each row cut by whatever stands in front of it (mapDepthBlit). */
  /* how far the flood reaches, in blocks: at least two, and always past the raft and his men, who are drawn a man's size at every zoom
     (THE GROUND MAY ZOOM, THE PERSON MAY NOT): at the map's own zoom a raft spans four blocks and a two-block flood lay under it */
  var FLOOD_R = 2, FLOOD_MAX = 6;
  function floodReach() { var R = FLOOD_R; try { R = Math.ceil(manPx() * 1.6 / TW); } catch (e) {} return Math.max(FLOOD_R, Math.min(FLOOD_MAX, R)); }
  function floodCells(st, R) {
    var A = st.land || st.at, B = st.at, out = [], seen = {}, add = function (x, y, d) { var k = K(x, y); if (seen[k] != null) { if (d < out[seen[k]].d) out[seen[k]].d = d; return; } seen[k] = out.length; out.push({ x: x, y: y, d: d }); };
    add(B[0], B[1], 0); add(A[0], A[1], 0);
    for (var dy = -R; dy <= R; dy++) for (var dx = -R; dx <= R; dx++) { var x = B[0] + dx, y = B[1] + dy; if (!walk(x, y)) continue;
      add(x, y, Math.min(Math.max(Math.abs(dx), Math.abs(dy)), Math.max(Math.abs(x - A[0]), Math.abs(y - A[1])))); }
    return out;
  }
  /* THE FLOOD IS PAINTED ONCE (rule 480(c), measured: drawn shape by shape and cut row by row every frame it cost 8 to 34 ms of a frame on
     the phone slowed 4x). Each landing's flood is one picture, made once for its size (the block's width in steps of a quarter, so a pinch
     reuses a few and scales them), its night and the fog's hold on its blocks (24 kept at most); a frame draws it and a few live strokes (the rain ringing it) with one
     depth cut against the farthest of its blocks (whatever stands in front of the water covers it). */
  var FLOOD_PIC = { map: {}, n: 0, made: 0 };
  function floodPic(st, FR, nt, a, cells, K) {
    var TWq = 18 * Math.pow(1.25, Math.round(Math.log(TW / 18) / Math.log(1.25))), THq = TWq / 2;
    var hk = ''; cells.forEach(function (c) { hk += c.hide ? '1' : '0'; });
    var key = st.id + ':' + TWq.toFixed(2) + ':' + FR + ':' + (nt ? 1 : 0) + ':' + a.toFixed(2) + ':' + K + ':' + hk;
    var P = FLOOD_PIC.map[key]; if (P) return { P: P, s: TW / TWq };
    if (FLOOD_PIC.n >= 24) { FLOOD_PIC.map = {}; FLOOD_PIC.n = 0; }   /* at most 24 kept (the landings on the glass, a size or two each): a few MB */
    var at = st.at, q0 = { sx: (at[0] - at[1]) * TWq / 2, sy: (at[0] + at[1]) * THq / 2 }, pts = [], X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9;
    cells.forEach(function (c) { if (c.hide) return; var x = (c.x - c.y) * TWq / 2 - q0.sx, y = (c.x + c.y) * THq / 2 - q0.sy; pts.push({ x: x, y: y, c: c }); X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); });
    if (!pts.length) return null;
    X0 -= TWq * 0.7; X1 += TWq * 0.7; Y0 -= THq * 0.7; Y1 += THq * 0.7;
    var cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil((X1 - X0) * K)); cv.height = Math.max(1, Math.ceil((Y1 - Y0) * K));
    var x = cv.getContext('2d'); x.scale(K, K); x.translate(-X0, -Y0);
    var edgeC = nt ? [30, 27, 22] : [70, 58, 44], fillC = nt ? [74, 70, 62] : [142, 128, 104], sheen = nt ? 'rgba(130,136,142,0.5)' : 'rgba(226,230,232,0.72)';
    var rgba = function (c, al) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + al.toFixed(2) + ')'; };
    pts.sort(function (p, q) { return (p.c.x + p.c.y) - (q.c.x + q.c.y); });   /* far rows first */
    pts.forEach(function (p) { var w = Math.max(0.3, 1 - 0.65 * p.c.d / FR); x.fillStyle = rgba(edgeC, a * 0.5 * w); x.beginPath(); x.ellipse(p.x, p.y, TWq * 0.56, THq * 0.56, 0, 0, 7); x.fill(); });   /* the wet edge */
    pts.forEach(function (p) { var w = Math.max(0.3, 1 - 0.65 * p.c.d / FR); x.fillStyle = rgba(fillC, a * w); x.beginPath(); x.ellipse(p.x, p.y, TWq * 0.5, THq * 0.5, 0, 0, 7); x.fill(); });
    x.lineCap = 'round';
    pts.forEach(function (p) { var c = p.c, h = (c.x * 31 + c.y * 17) % 7, w = Math.max(0.3, 1 - 0.65 * c.d / FR);
      x.strokeStyle = sheen; x.globalAlpha = w; x.lineWidth = Math.max(1, TWq * 0.03); x.beginPath();   /* two streaks of the grey sky, along the street */
      x.moveTo(p.x - TWq * (0.22 - h * 0.01), p.y - THq * 0.04); x.lineTo(p.x + TWq * (0.06 + h * 0.015), p.y - THq * 0.2);
      x.moveTo(p.x - TWq * 0.02, p.y + THq * 0.16); x.lineTo(p.x + TWq * (0.14 + h * 0.01), p.y + THq * 0.04); x.stroke(); });
    x.globalAlpha = 1;
    if (!cells[0].hide) {   /* the inlet at the landing */
      var gw = Math.max(3, TWq * 0.16), gh = Math.max(2, THq * 0.24);
      x.fillStyle = 'rgba(12,10,8,0.92)'; x.beginPath(); x.moveTo(-gw, 0); x.lineTo(0, -gh); x.lineTo(gw, 0); x.lineTo(0, gh); x.closePath(); x.fill(); }
    /* where the rain rings it, drawn live (a few strokes a frame): the pools nearest the landing */
    var rings = pts.slice().sort(function (p, q) { return p.c.d - q.c.d; }).slice(0, 7).map(function (p) { var h = (p.c.x * 31 + p.c.y * 17) % 7; return { x: p.x + (h - 3) * TWq * 0.05, y: p.y + ((h * 3) % 5 - 2) * THq * 0.06, h: h, w: Math.max(0.3, 1 - 0.65 * p.c.d / FR) }; });
    P = { cv: cv, x0: X0, y0: Y0, w: X1 - X0, h: Y1 - Y0, far: pts[0].c, pools: pts.length, rings: rings, inlet: !cells[0].hide };
    FLOOD_PIC.map[key] = P; FLOOD_PIC.n++; FLOOD_PIC.made++;
    return { P: P, s: TW / TWq };
  }
  function flood(st, ox, oy, f, nt, a, col, hi) {
    var beat = 0; try { beat = mapArtBeat() | 0; } catch (e) {}
    var FR = floodReach(), cells = floodCells(st, FR); if (!cells.length) return;
    cells.forEach(function (c) { c.hide = hidden(c.x, c.y); });
    var K = 1; try { K = Math.max(1, Math.min(2, Math.round(g.getTransform().a))); } catch (e) {}   /* up to twice the CSS pixels: sharp enough, and light on the phone's memory */
    var R = floodPic(st, FR, nt, Math.round(a * 20) / 20, cells, K); if (!R) return;   /* the level in steps of a twentieth: a rising flow does not repaint it every frame */
    var P = R.P, s = R.s, q = iso(st.at[0], st.at[1], ox, oy), x0 = q.sx + P.x0 * s, y0 = q.sy + TH / 2 + P.y0 * s, w = P.w * s, h = P.h * s;
    MAP_DEPTH.ref = mapDepthRef(P.far.x, P.far.y);
    var cx0 = q.sx, cy0 = q.sy + TH / 2;
    mapDepthBlit(function () { g.drawImage(P.cv, x0, y0, w, h);
      g.save(); g.strokeStyle = hi; g.lineWidth = Math.max(1, TW * 0.02);   /* the rain ringing it, one step a beat; the foam closing on the inlet */
      P.rings.forEach(function (r) { var ph = ((beat + r.h) % 3) / 3; g.globalAlpha = r.w * (0.95 - 0.55 * ph); g.beginPath(); g.ellipse(cx0 + r.x * s, cy0 + r.y * s, TW * (0.05 + 0.12 * ph), TH * (0.05 + 0.12 * ph), 0, 0, 7); g.stroke(); });
      if (P.inlet) { var gw = Math.max(3, TW * 0.16), gh = Math.max(2, TH * 0.24); for (var r2 = 0; r2 < 2; r2++) { var ph2 = 1 - (((beat + r2 * 2) % 4) / 4); g.globalAlpha = 0.35 + 0.5 * (1 - ph2); g.beginPath(); g.ellipse(cx0, cy0, gw * (1.3 + 3.2 * ph2), gh * (1.3 + 3.2 * ph2), 0, 0, 7); g.stroke(); } }
      g.restore(); }, x0, y0, w, h, true);
    MAP_DEPTH.ref = null; RR.drew.flood += P.pools;
  }
  RR.floodPics = function () { return { n: FLOOD_PIC.n, made: FLOOD_PIC.made }; };
  /* THE PHONE SAYS WHERE (WORLD 25, 12/5/26, ask row 874: 'let a stranger find the nearest raft'). When the washes start, @thewash
     names the landing nearest him (his feet to its landing, blocks, the longer side), and the dark opens over it the way a job's
     place opens once the phone has named it (slices/bohemia_job_kinds.js lightTheDark: the fog's own reveal, SHOW THE TOWNS' circle,
     kept with the game: once the phone told him where it is, he knows where it is). The land between stays dark (the real fog,
     Paolo 11/22). RR.told: what was told, for a checker. */
  function tellNearest() {
    var N = net(); if (!N || !N.stops.length) return null;
    var cx = 0, cy = 0; try { cx = city.x | 0; cy = city.y | 0; } catch (e) { return null; }
    var b = null, bd = 1e9; N.stops.forEach(function (s) { var d = Math.max(Math.abs(s.land[0] - cx), Math.abs(s.land[1] - cy)); if (d < bd) { bd = d; b = s; } });
    if (!b) return null;
    /* the hole is the landing's and the raft's: SHOW THE TOWNS' circle on the landing, and up the glass over the blocks the raft's picture
       stands over (a raft is a man's size at every zoom, THE GROUND MAY ZOOM, THE PERSON MAY NOT: at the map's own zoom it rises about
       seven blocks up the glass, and the real fog's cover laid over those blocks cut it off at the waterline), at most four */
    var up = 3; try { var S0 = sheet(), V0 = S0 && vesselGeo(S0, 'raft', 0, 0, 'x', 0); if (V0) up = Math.max(1, Math.min(4, Math.ceil(V0.h / TH))); } catch (e) {}
    var lit = 0, cells = [b.at, b.land]; for (var k = 1; k <= up; k++) cells.push([b.at[0] - k, b.at[1] - k]);
    cells.forEach(function (c, i) { try { if (hidden(c[0], c[1]) && typeof root.fogReveal === 'function') { root.fogReveal(c[0], c[1], 1.6); if (i < 2 && !hidden(c[0], c[1])) lit++; } } catch (e) {} });
    RR.told = { id: b.id, town: b.towns[0].name, blocks: bd, lit: lit, day: dayT().day };
    return RR.told;
  }
  RR.tellNearest = tellNearest;
  /* THE LANDING THE PHONE NAMED WEARS A PLATE (WORLD 25, 12/5/26, row 874), in the map's own pen (MAP_PLATES: a town's name, a job's, a
     band's): at the map's own zoom a landing at his town's door stands behind his crew (nothing is drawn over the crew), so its name is
     what his eye finds. The map steps it clear of his crew and of every other name (__NO_NAME_COVERS_ANOTHER__, it yields like a town's);
     a tap on it is a tap on the raft. One plate, the landing he was told of, while the washes run; the word is the file's (draft). */
  var PLATE_COL = '#bfd2cf';   /* wet concrete under a grey sky: not a town's, not a job's, not a foe's */
  function namePlate(st, sx, fy, bx) {
    var t = words().plate; if (!t || typeof MAP_PLATES === 'undefined' || !MAP_PLATES.push) return;
    try { g.font = '700 9px ' + FACE('casing'); } catch (e) { return; }
    var w = g.measureText(t).width, ly = bx.y - 13, box = { x: sx - w / 2 - 3, y: ly, w: w + 6, h: 11 }, px = sx;
    /* over the raft, unless his crew stands in front of it there (the map would step the name under their feet, onto ground the fog
       may still hold: measured at the map's own zoom at his town's door): then at the waterline, on the raft's side away from them */
    var Y = null; try { var gp = cityGlidePos(performance.now()), q = iso(gp.x, gp.y, OX, OY), yf = q.sy + TH / 2; try { yf -= mapStandLift(gp.x, gp.y); } catch (e) {}
      Y = { x: q.sx, y: yf, h: 72 * Math.max(0.6, +MAP_PEOPLE_K || 1) }; } catch (e) { Y = null; }   /* where he stands this frame, from his own cell (the map writes MAP_DREW.you after this layer draws) */
    if (Y && isFinite(Y.x) && box.x < Y.x + 44 && box.x + box.w > Y.x - 44 && box.y < Y.y + 12 && box.y + box.h > Y.y - (Y.h || 72) - 8) {
      var right = bx.x + bx.w / 2 >= Y.x; box.x = right ? Math.max(bx.x + bx.w - 4, Y.x + 46) : Math.min(bx.x + 4, Y.x - 46) - box.w; box.y = ly = fy - 8; px = box.x + box.w / 2; }
    MAP_PLATES.push({ t: t, lx: box.x, ly: ly, w: w, col: PLATE_COL, sx: px, cy: fy, r: fy - bx.y, box: box });
    RR.hits.push({ box: box, s: st }); RR.drew.plate++;
  }
  function along(path, i) { var a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)]; return Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]) ? 'x' : 'y'; }
  var OX = 0, OY = 0;   /* this frame's camera, for the plate's read of where he stands */
  function draw(ox, oy) {
    OX = ox; OY = oy;
    RR.hits = []; RR.drew = { water: 0, rafts: 0, boats: 0, piers: 0, ride: 0, landWater: 0, flood: 0, plate: 0 };
    if (!RR.on || root.__MAP_BARE || !RR.data) return false;
    var f = flowNow(), S = sheet(), anim = false, t0 = performance.now(), ms = RR.ms = { water: 0, rafts: 0, docks: 0, ride: 0, all: 0 };
    /* the feed hears the water come and go (rule 371's way: a post, never a card) */
    var fl = f > 0; if (RR.wasFlow !== null && fl !== RR.wasFlow) { var W = words(), p = fl ? W.feed_rain : W.feed_dry, txt = p && p.txt;
      if (fl && p && p.txt_near) { var nr = tellNearest(), nm = nr && nr.town; try { if (nm && root.BohemiaFeed && root.BohemiaFeed.shownTown) nm = root.BohemiaFeed.shownTown(nm); } catch (e) {}   /* the feed's own name for a place (his place is never its canon key) */
        if (nm) txt = fill(p.txt_near, { near: String(nm).toLowerCase() }); }   /* WORLD 25: the post names the landing nearest him */
      try { if (txt && root.BohemiaFeed && root.BohemiaFeed.mouth) root.BohemiaFeed.mouth({ who: p.who, txt: txt, kind: 'world', draft: true }); } catch (e) {} RR.feedSaid = (RR.feedSaid | 0) + 1; }
    RR.wasFlow = fl;
    /* (b) THE WATER IN THE WASH: brown, the banks left showing, its level the flow's */
    if (fl) { var N = net(); if (N) { var tw = performance.now();
      /* flood water in a concrete channel is chocolate brown and fast, with dirty foam on it (the 2012 and 1999 floods' own pictures) */
      var nt0 = nightNow(), a = 0.7 + 0.25 * f, col = nt0 ? 'rgba(52,46,38,' + a.toFixed(2) + ')' : 'rgba(118,98,72,' + a.toFixed(2) + ')',
        hi = nt0 ? 'rgba(120,114,100,' + (0.45 * f).toFixed(2) + ')' : 'rgba(218,208,186,' + (0.55 * f).toFixed(2) + ')', lw = Math.max(1, TW * 0.025);
      /* ONE CHANNEL, NOT TILES (WORLD 18 12/1, the coordinator's 'the raft and the lake boat polished'; the first cut drew a diamond a
         block and the water read as stepping stones): the water is a band down the middle of the channel, each block's half reaching
         to each block of the wash beside it, so the run is one water; foam runs with it; where the next block is under a street the band
         stops at a dark culvert mouth (the box culvert the water dives into). */
      var bw = Math.max(3, TW * 0.36), segs = [], mouths = [], gp = function (x, y) { var q = iso(x, y, ox, oy); return { x: q.sx, y: q.sy + TH / 2 }; };
      for (var oi = 0, OL = N.open || []; oi < OL.length; oi++) { var c = OL[oi]; var s0 = iso(c.x, c.y, ox, oy); if (!onGlass(s0, TW)) continue; if (hidden(c.x, c.y)) continue;
        var cc = gp(c.x, c.y), any = false;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nb = N.cells[K(c.x + d[0], c.y + d[1])]; if (!nb) return; any = true;
          var e = gp(c.x + d[0] * 0.5, c.y + d[1] * 0.5); segs.push([cc, e, (c.x * 7 + c.y * 13 + d[0] * 3 + d[1] * 5) % 5]); if (!nb.open) mouths.push(e); });
        if (!any) segs.push([cc, cc, 0]);
        RR.drew.water++; }
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = nt0 ? 'rgba(30,27,22,' + a.toFixed(2) + ')' : 'rgba(84,70,52,' + a.toFixed(2) + ')'; g.lineWidth = bw * 1.22; g.beginPath();   /* the wet concrete edge */
      segs.forEach(function (sg) { g.moveTo(sg[0].x, sg[0].y); g.lineTo(sg[1].x, sg[1].y); }); g.stroke();
      g.strokeStyle = col; g.lineWidth = bw; g.stroke();
      g.strokeStyle = hi; g.lineWidth = lw; g.beginPath();   /* the foam, running with the water */
      segs.forEach(function (sg) { var dx = sg[1].x - sg[0].x, dy = sg[1].y - sg[0].y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, o = (sg[2] - 2) * bw * 0.12;
        g.moveTo(sg[0].x + dx * 0.15 + nx * o, sg[0].y + dy * 0.15 + ny * o); g.lineTo(sg[0].x + dx * 0.7 + nx * o, sg[0].y + dy * 0.7 + ny * o); }); g.stroke();
      mouths.forEach(function (m) { g.fillStyle = 'rgba(14,12,10,0.9)'; g.beginPath(); g.ellipse(m.x, m.y - bw * 0.15, bw * 0.62, bw * 0.42, 0, Math.PI, 0); g.closePath(); g.fill(); });   /* the culvert's mouth */
      g.restore();
      ms.water = performance.now() - tw; tw = performance.now();
      /* the landings: a flooded drain where the stop is under the street, and the raft tied at it */
      N.stops.forEach(function (st) { var s1 = iso(st.at[0], st.at[1], ox, oy); if (!onGlass(s1, 80) || hidden(st.at[0], st.at[1])) return;
        var fy = s1.sy + TH / 2; if (RR.flood !== false) flood(st, ox, oy, f, nt0, a, col, hi);   /* open or under a street, the street at a landing floods (RR.flood = false: the way it was, for the gate's planted leg) */
        RR.drew.landWater++;   /* every landing he can see stands in water: the channel's band where it is open, the flooded street where it is not */
        if (!S || (RR.ride && RR.ride.from === st)) return;
        MAP_DEPTH.ref = mapDepthRef(st.at[0], st.at[1]);
        var bob = (mapArtBeat() & 1) ? 1 : 0, bx = null;
        var alx = !!(N.cells[K(st.at[0] + 1, st.at[1])] || N.cells[K(st.at[0] - 1, st.at[1])]);   /* it lies along its channel */
        var V = vesselGeo(S, 'raft', s1.sx, fy, alx ? 'x' : 'y', bob), vb = V && V.box;   /* WORLD 25: the cut on the raft's own box, not a fixed 120 x 100 */
        if (V) mapDepthBlit(function () { bx = vessel(S, 'raft', s1.sx, fy, alx ? 'x' : 'y', bob, V); }, vb.x, vb.y, vb.w, vb.h, true);
        MAP_DEPTH.ref = null;
        if (bx) { RR.hits.push({ box: { x: bx.x, y: bx.y, w: bx.w, h: bx.h }, s: st }); RR.drew.rafts++; if (RR.told && RR.told.id === st.id) namePlate(st, s1.sx, fy, bx); } });   /* WORLD 25: the landing the phone named wears its name */
      ms.rafts = performance.now() - tw;
    } }
    var td = performance.now();
    /* (a) THE DOCKS: the pier to the water, the boat at its end, every hour */
    docks().forEach(function (d) {
      var s1 = iso(d.at[0], d.at[1], ox, oy); if (!onGlass(s1, 140)) return; if (hidden(d.at[0], d.at[1]) && hidden(d.land[0], d.land[1])) return;
      /* the planks, block by block, on posts */
      g.save(); for (var i = 0; i < d.pier.length; i++) { var c = d.pier[i], s2 = iso(c[0], c[1], ox, oy), n2 = d.pier[Math.min(d.pier.length - 1, i + 1)], s3 = iso(n2[0], n2[1], ox, oy);
        var y2 = s2.sy + TH / 2, y3 = s3.sy + TH / 2, wdt = Math.max(2, TW * 0.08);
        g.strokeStyle = nightNow() ? '#3a3026' : '#6e5c46'; g.lineWidth = wdt; g.lineCap = 'butt'; g.beginPath(); g.moveTo(s2.sx, y2); g.lineTo(s3.sx, y3); g.stroke();
        g.strokeStyle = nightNow() ? '#211b15' : '#4a3d2e'; g.lineWidth = Math.max(1, wdt * 0.25); g.beginPath(); g.moveTo(s2.sx, y2 + wdt * 0.6); g.lineTo(s3.sx, y3 + wdt * 0.6); g.stroke(); }
      g.restore(); RR.drew.piers++;
      if (!S || (RR.ride && RR.ride.from === d)) return;
      var last = d.pier.length > 1 ? d.pier[d.pier.length - 2] : d.land, al = Math.abs(d.at[0] - last[0]) >= Math.abs(d.at[1] - last[1]) ? 'x' : 'y';
      var bx = vessel(S, 'boat', s1.sx, s1.sy + TH / 2, al, (mapArtBeat() & 1) ? 1 : 0);
      if (bx) { RR.hits.push({ box: { x: bx.x, y: bx.y, w: bx.w, h: bx.h }, s: d }); RR.drew.boats++; }
    });
    ms.docks = performance.now() - td; td = performance.now();
    /* THE RIDE: the vessel under his crew where the crew is drawn (the glide); under the street only the bulb moves */
    var R = RR.ride; if (R && S) { anim = true;
      var gp = null; try { gp = cityGlidePos(performance.now()); } catch (e) { gp = { x: city.x, y: city.y }; }
      var c0 = cellOf(R), s4 = iso(gp.x, gp.y, ox, oy), fy4 = s4.sy + TH / 2;
      try { fy4 -= mapStandLift(gp.x, gp.y); } catch (e) {}   /* the boat under his feet wherever the map stands him */
      if (R.kind === 'raft' && !c0[2]) { var rr = 26; g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createRadialGradient(s4.sx, fy4 - 6, 0, s4.sx, fy4 - 6, rr);
        gr.addColorStop(0, 'rgba(255,210,140,0.5)'); gr.addColorStop(1, 'rgba(255,210,140,0)'); g.fillStyle = gr; g.fillRect(s4.sx - rr, fy4 - 6 - rr, rr * 2, rr * 2); g.restore(); }
      else { diamond({ sx: s4.sx, sy: fy4 }, 0.5, 'rgba(70,64,52,0.55)'); vessel(S, R.kind === 'raft' ? 'raft' : 'boat', s4.sx, fy4 + 2, along(R.path, R.i), 0); }
      RR.drew.ride = 1; }
    /* a tap that walked him to a landing: the card when he gets there */
    if (RR.pending) { var P = RR.pending; var moving = false; try { moving = !!TRAVEL; } catch (e) {}
      if (!moving) { RR.pending = null; if (near(P.s) && (P.s.kind === 'boat' || flowNow() > 0)) setTimeout(function () { offer(P.s); }, 0); } }
    ms.ride = performance.now() - td;
    rainLayer(rainNow());
    ms.all = performance.now() - t0;
    return anim;
  }
  RR.draw = draw;

  /* ---------------- THE RAIN ON THE MAP: its own light layer over the map, only while it rains ---------------- */
  var RAIN = { cv: null, raf: 0, on: false, last: 0, frames: 0 };
  function rainLayer(on) {
    var mapOn = false; try { mapOn = typeof MODE !== 'undefined' && MODE === 'city'; } catch (e) {}
    on = on && mapOn && RR.on && !root.__MAP_BARE;
    if (on === RAIN.on) return; RAIN.on = on;
    if (on) { if (!RAIN.cv) { var base = document.getElementById('cv'); if (!base || !base.parentNode) { RAIN.on = false; return; }
        RAIN.cv = document.createElement('canvas'); RAIN.cv.id = 'rainraft-rain'; RAIN.cv.setAttribute('aria-hidden', 'true');
        RAIN.cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none';
        base.parentNode.insertBefore(RAIN.cv, base.nextSibling); }
      RAIN.cv.style.display = 'block'; if (!RAIN.raf) RAIN.raf = requestAnimationFrame(rainFrame); }
    else if (RAIN.cv) { RAIN.cv.style.display = 'none'; var x = RAIN.cv.getContext('2d'); x.clearRect(0, 0, RAIN.cv.width, RAIN.cv.height); }
  }
  function rainFrame(now) {
    RAIN.raf = 0; if (!RAIN.on || !RAIN.cv) return;
    try { if (typeof MODE !== 'undefined' && MODE !== 'city') { rainLayer(false); return; } } catch (e) {}
    if (now - RAIN.last < 33) { RAIN.raf = requestAnimationFrame(rainFrame); return; }   /* 30 a second is rain enough; the map keeps its own frames */
    RAIN.last = now; RAIN.frames++;
    var cv = RAIN.cv, r = cv.getBoundingClientRect(), dpr = Math.min(2, root.devicePixelRatio || 1), W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var x = cv.getContext('2d'), nt = nightNow(), t = now / 1000;
    x.clearRect(0, 0, W, H);
    x.fillStyle = nt ? 'rgba(6,8,12,0.22)' : 'rgba(28,32,40,0.20)'; x.fillRect(0, 0, W, H);   /* the sky comes down */
    var n = Math.round(W * H / (dpr * dpr) / 2000), L = 16 * dpr;
    x.strokeStyle = nt ? 'rgba(150,160,170,0.32)' : 'rgba(210,214,218,0.40)'; x.lineWidth = Math.max(1, dpr * 0.75); x.beginPath();
    for (var i = 0; i < n; i++) { var h1 = (Math.sin(i * 12.9898) * 43758.5453) % 1, h2 = (Math.sin(i * 78.233) * 12345.6789) % 1; h1 = h1 < 0 ? h1 + 1 : h1; h2 = h2 < 0 ? h2 + 1 : h2;
      var sp = 0.9 + h2 * 0.6, px = (h1 * W + t * 60 * dpr * sp) % W, py = ((h2 * H + t * 520 * dpr * sp) % (H + L)) - L;
      x.moveTo(px, py); x.lineTo(px - L * 0.18, py + L); }
    x.stroke();
    /* the tape: now and then one band of the picture goes grey for a frame (the analog horror is in the signal, not on top of it) */
    if ((Math.floor(t * 3) % 17) === 0) { var by = ((Math.sin(Math.floor(t * 3)) * 9999) % 1 + 1) % 1 * H; x.fillStyle = 'rgba(180,184,186,0.06)'; x.fillRect(0, by, W, 3 * dpr); }
    RR.drew.rain = RAIN.frames;
    RAIN.raf = requestAnimationFrame(rainFrame);
  }
  RR.rainLayer = function () { return { on: RAIN.on, frames: RAIN.frames, el: !!RAIN.cv }; };
})(typeof window !== 'undefined' ? window : this);
