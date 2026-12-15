/* ============================================================================
   BOHEMIA -- THE REGION'S LAND, READ (10/17/26, WORLD lane).  Row [the region], rules 109, 110, 46, 33, 77, 40g.

   engine/BOHEMIA_REGION_LAND.json is the real Las Vegas region on RUN's 496-block grid
   (tools/bohemia_world_region.py writes it; nothing in it is drawn). This file reads it
   for whoever paints or walks on it, in THE VALLEY'S OWN COORDINATES:
     x, y in blocks, the valley at 0..95, the region -200..295 (slices/bohemia_region.js).

   THE ONE THING IT KNOWS THAT THE DATA DOES NOT: the compass. The data is real (north is
   y = 0, east is +x). The valley rolls its east-west mirror per seed (vbCore: east is x1
   when the 15 runs west of the Strip, else x0), so when the compass says east is x0 this
   file mirrors x. y never mirrors: north is north on every seed, the painter's own rule.

   WHAT IT GIVES
     at(x, y, compass)        -> { code, kind, road, pass, minutes, speed }   rule 46's kind, rule 33's cost
     edgesAt(x, y, compass)   -> [n, e, s, w]  four typed edges (rule 77, TILES ARE LEGOS): what runs out of
                                 each side, symmetric by construction, so A's east is always B's west
     stitch(exits, compass)   -> the valley's rolled freeway exits joined to the real highways' portals, so a
                                 road out of the valley never ends in sand; returns the connector cells
     passGrid(compass)        -> Uint8Array D*D in RUN's layout and codes (0 open, 1 road, 2 rough, 3 cannot, 4 a peak: slow)
     places(compass), placeAt(x, y, r, compass), numbers()
     districtAt(x, y, compass) -> { id, name, kind, seat }   the real district a block is in (10/18)
     districtSides(x, y, compass) -> [n, e, s, w]  null, or the id across a district line, or 'rim'
     districts(), lineCrossings(compass), roadEnds(compass)   where every road crosses a line, named
                              on both sides, and what every road end really stops at

   Headless-safe: no canvas, no DOM. In node: require() and pass the JSON (or call load() with no
   argument and it reads the file beside it). In a page: fetch the JSON and pass it to load().
   ============================================================================ */
(function (root) {
  'use strict';

  var FAMILY = { '.': 'desert', 'h': 'hills', '^': 'hills', '~': 'water', 's': 'shore', 'f': 'city', 'b': 'city',
    'i': 'city', 'a': 'city', 'p': 'city', 'l': 'city', 'g': 'city', 't': 'city', 'x': 'city', 'V': 'valley' };
  var ROADCLS = { '-': 0, 'F': 1, 'S': 2, 'D': 3 };

  function decodeRows(rows, D, map) {
    var out = new Uint8Array(D * D), j, i, k, n, c, run;
    for (j = 0; j < rows.length; j++) {
      var s = rows[j]; i = 0; k = j * D;
      for (n = 0; n < s.length;) {
        run = 0;
        while (s.charCodeAt(n) >= 48 && s.charCodeAt(n) <= 57) { run = run * 10 + (s.charCodeAt(n) - 48); n++; }
        if (!run) run = 1;
        c = map(s.charAt(n)); n++;
        while (run-- > 0) { out[k + i] = c; i++; }
      }
      if (i !== D) throw new Error('region row ' + j + ' decodes to ' + i + ' cells, not ' + D);
    }
    return out;
  }

  function load(json) {
    if (!json) {
      if (typeof require !== 'function') throw new Error('region land: pass the JSON in a page');
      json = require('./BOHEMIA_REGION_LAND.json');
    }
    var N = json.N, K = json.K, D = json.D;
    var CODES = Object.keys(json.legend);
    var codeIndex = {}; CODES.forEach(function (c, i) { codeIndex[c] = i + 1; });
    var KIND = decodeRows(json.rows, D, function (ch) { return codeIndex[ch] || 0; });
    var ROAD = decodeRows(json.roadRows, D, function (ch) { return ROADCLS[ch] || 0; });
    var speeds = json.speeds;
    var L = { json: json, N: N, K: K, D: D, metresPerCell: json.metresPerCell, extra: {} };

    function mirrored(compass) { return !!(compass && compass.e === 'x0'); }
    function realX(x, compass) { return mirrored(compass) ? (N - 1 - x) : x; }
    function inGrid(x, y) { return x >= -K && y >= -K && x < N + K && y < N + K; }
    function inValley(x, y) { return x >= 0 && y >= 0 && x < N && y < N; }
    function index(x, y, compass) { return (y + K) * D + (realX(x, compass) + K); }
    function key(compass) { return mirrored(compass) ? 'x0' : 'x1'; }

    function codeAt(x, y, compass) { if (!inGrid(x, y)) return null; return CODES[KIND[index(x, y, compass)] - 1] || null; }
    function roadAt(x, y, compass) {
      if (!inGrid(x, y)) return 0;
      var k = index(x, y, compass), ex = L.extra[key(compass)];
      var r = ROAD[k]; if (ex && ex[k]) r = r ? Math.min(r, ex[k]) : ex[k];
      return r;
    }
    function speedOf(code, road) {
      if (road === 1 || road === 2) return 'paved';
      if (road === 3) return 'dirt';
      if (code === '.') return 'open';
      if (code === 's') return 'wash';
      if (code === 'h') return 'hills';
      if (code === '^') return speeds.mountain ? 'mountain' : null;   /* WORLD 11/2 (ask line 288): a peak is crossed, slowly */
      if (code === '~') return null;
      if (code === 'V' && speeds.valley) return 'valley';   /* the valley's own paved streets (10/18, one clock) */
      return 'streets';
    }
    function passOf(code, road) {
      if (road) return 1;
      var p = json.pass[code]; return p == null ? 3 : p;
    }
    L.at = function (x, y, compass) {
      var code = codeAt(x, y, compass); if (!code) return null;
      var road = roadAt(x, y, compass), sp = speedOf(code, road);
      return { x: x, y: y, code: code, kind: json.legend[code], road: road, pass: passOf(code, road),
        speed: sp, minutes: sp ? speeds[sp].minutesPerCell : null, water: code === '~', peak: code === '^', valley: code === 'V' };
    };
    /* rule 77: what runs out of each side. Two neighbours of one family share that family's edge; a road on both
       sides is a road edge (the lane lines continue); otherwise the edge is the pair, sorted, so it reads the same
       from either cell. 'rim' is the edge of the world. */
    function edgeBetween(x, y, nx, ny, compass) {
      var a = codeAt(x, y, compass), b = codeAt(nx, ny, compass);
      if (!a) return null; if (!b) return 'rim';
      if (roadAt(x, y, compass) && roadAt(nx, ny, compass)) return 'road';
      var fa = FAMILY[a], fb = FAMILY[b];
      if (fa === fb) return fa;
      return fa < fb ? fa + '|' + fb : fb + '|' + fa;
    }
    L.edgesAt = function (x, y, compass) {
      if (!inGrid(x, y)) return null;
      return [edgeBetween(x, y, x, y - 1, compass), edgeBetween(x, y, x + 1, y, compass),
        edgeBetween(x, y, x, y + 1, compass), edgeBetween(x, y, x - 1, y, compass)];
    };

    /* the valley's own freeway exits (vbCore's roads list: { edge, c, w, name }) joined to the real highways'
       portals on the same side. A connector is laid two blocks out, along the rim band, and in to the portal;
       with no portal within forty blocks the exit runs straight out to the world's edge, the painter's old way,
       and is reported as unstitched so the gate can count it. */
    L.stitch = function (exits, compass) {
      var ex = {}, out = [], m = mirrored(compass);
      function flip(edge) { return m ? (edge === 'x0' ? 'x1' : edge === 'x1' ? 'x0' : edge) : edge; }
      var portals = (json.portals || []).map(function (p) { return { road: p.road, cls: p.cls, edge: flip(p.edge), x: m ? N - 1 - p.x : p.x, y: p.y }; });
      function lay(x, y, cls) { if (!inGrid(x, y) || inValley(x, y)) return; var k = index(x, y, compass); if (!ex[k] || cls < ex[k]) ex[k] = cls; out.push({ x: x, y: y, cls: cls }); }
      (exits || []).forEach(function (e) {
        var edge = e.edge, c = Math.round((e.c || 0) - 0.5), cls = 1;
        var along = edge[0] === 'x' ? 'y' : 'x';
        var ox = edge === 'x0' ? -1 : edge === 'x1' ? 1 : 0, oy = edge === 'y0' ? -1 : edge === 'y1' ? 1 : 0;
        var sx = edge === 'x0' ? -1 : edge === 'x1' ? N : c, sy = edge === 'y0' ? -1 : edge === 'y1' ? N : c;
        var best = null, bd = 1e9;
        portals.forEach(function (p) { if (p.edge !== edge) return; var d = Math.abs((along === 'x' ? p.x : p.y) - c); if (d < bd) { bd = d; best = p; } });
        if (!best || bd > 40) {
          var t; for (t = 0; t < K; t++) lay(sx + ox * t, sy + oy * t, 1);
          out.push({ unstitched: true, edge: edge, c: c, name: e.name || null });
          return;
        }
        cls = best.cls;
        var pc = along === 'x' ? best.x : best.y, step = pc > c ? 1 : -1, i;
        for (i = 0; i <= 2; i++) lay(sx + ox * i, sy + oy * i, cls);                    /* out two */
        for (i = c; i !== pc; i += step) lay(along === 'x' ? i : sx + ox * 2, along === 'x' ? sy + oy * 2 : i, cls);   /* along the band */
        for (i = 2; i >= 0; i--) lay(along === 'x' ? pc : sx + ox * i, along === 'x' ? sy + oy * i : pc, cls);         /* in to the portal */
        out.push({ stitched: true, edge: edge, c: c, to: best.road, cells: Math.abs(pc - c) + 6 });
      });
      L.extra[key(compass)] = ex;
      return out;
    };

    L.passGrid = function (compass) {
      var P = new Uint8Array(D * D), x, y, ex = L.extra[key(compass)];
      for (y = -K; y < N + K; y++) for (x = -K; x < N + K; x++) {
        var k = index(x, y, compass), code = CODES[KIND[k] - 1];
        var road = ROAD[k]; if (ex && ex[k]) road = road ? Math.min(road, ex[k]) : ex[k];
        P[(y + K) * D + (x + K)] = passOf(code, road);
      }
      return P;
    };
    L.places = function (compass) {
      return json.places.map(function (p) { var q = {}; for (var k in p) q[k] = p[k]; q.x = mirrored(compass) ? N - 1 - p.x : p.x; return q; });
    };
    L.placeAt = function (x, y, r, compass) {
      var best = null, bd = 1e9;
      L.places(compass).forEach(function (p) { var d = Math.max(Math.abs(p.x - x), Math.abs(p.y - y)); if (d <= (r == null ? 1 : r) && d < bd) { bd = d; best = p; } });
      return best;
    };
    L.beyond = function (compass) {
      return json.beyond.map(function (b) { var q = {}; for (var k in b) q[k] = b[k]; if (q.rimX != null) q.rimX = mirrored(compass) ? N - 1 - b.rimX : b.rimX; return q; });
    };
    L.portals = function (compass) {
      var m = mirrored(compass);
      return json.portals.map(function (p) { return { road: p.road, cls: p.cls, x: m ? N - 1 - p.x : p.x, y: p.y,
        edge: m ? (p.edge === 'x0' ? 'x1' : p.edge === 'x1' ? 'x0' : p.edge) : p.edge }; });
    };
    L.numbers = function () { return json.numbers; };

    /* THE DISTRICTS ([the districts as data, joined], WORLD 10/18): every block's real district (a basin, a
       range, the lake, past a state line), where its lines run, and where a road crosses one with its name on
       each side. Same compass rule as the land: x mirrors, y never does. */
    var DLET = json.districtLegend ? Object.keys(json.districtLegend) : [];
    var dIndex = {}; DLET.forEach(function (c, i) { dIndex[c] = i + 1; });
    var DIST = json.districtRows ? decodeRows(json.districtRows, D, function (ch) { return dIndex[ch] || 0; }) : null;
    var DBY = {}; (json.districts || []).forEach(function (d) { DBY[d.id] = d; });
    function districtIdAt(x, y, compass) { if (!DIST || !inGrid(x, y)) return null; return DLET[DIST[index(x, y, compass)] - 1] || null; }
    function mirrorXs(list, compass, keys) {
      var m = mirrored(compass);
      return (list || []).map(function (c) { var q = {}, k; for (k in c) q[k] = c[k]; if (m) keys.forEach(function (kk) { if (q[kk] != null) q[kk] = N - 1 - q[kk]; }); return q; });
    }
    L.districtAt = function (x, y, compass) {
      var d = DBY[districtIdAt(x, y, compass)];
      return d ? { id: d.id, name: d.name, kind: d.kind, seat: d.seat } : null;
    };
    /* [n, e, s, w]: null where the neighbour is the same district, its id where a line runs, 'rim' at the world's edge */
    L.districtSides = function (x, y, compass) {
      var id = districtIdAt(x, y, compass); if (!id) return null;
      return [[0, -1], [1, 0], [0, 1], [-1, 0]].map(function (o) { var n = districtIdAt(x + o[0], y + o[1], compass); return n === null ? 'rim' : (n === id ? null : n); });
    };
    L.districts = function () { return json.districts || []; };
    L.lineCrossings = function (compass) { return mirrorXs(json.lineCrossings, compass, ['x', 'fromX']); };
    L.roadEnds = function (compass) { return mirrorXs(json.roadEnds, compass, ['x']); };
    /* THE SOLAR SIDE (SOLAR ONE 12/15, VAMILY rule 647, ask row 1183): the flat lobe south of the valley and the plants
       on it, in the painter's layout (k = (y + K) * D + (x + K), x mirrored by the compass like everything here).
         lobe   Uint8Array D*D: 0 off the side, 1 the side's flat ground, 2 a plant's panels
         plant  Int16Array D*D: the plant's index + 1 on its cells
         plants [{ id, x0, y0, x1, y1, rows: 'ew' (fixed racks, east-west rows tilted south) | 'ns' (trackers, frozen),
                  worn, stripped, sub: [x, y] (its substation's cell), subTo: [x, y] (where its drop meets the feeder) }]
         lines  [{ name, kv, pts: [[x, y], ...] }] in blocks (continuous), hub: [x, y]
       null when the land carries no solar side (an old file). */
    var SOLAR = json.solarSide || null, SLOBE = null;
    if (SOLAR && SOLAR.lobeRows) SLOBE = decodeRows(SOLAR.lobeRows, D, function (ch) { return ch === 'L' ? 1 : 0; });
    L.solarSide = function (compass) {
      if (!SOLAR || !SLOBE) return null;
      var m = mirrored(compass), lobe = new Uint8Array(D * D), plant = new Int16Array(D * D), x, y;
      function mx(v) { return m ? N - 1 - v : v; }
      function mp(v) { return m ? N - v : v; }
      var plants = (SOLAR.plants || []).map(function (p) {
        return { id: p.id, x0: m ? N - 1 - p.x1 : p.x0, x1: m ? N - 1 - p.x0 : p.x1, y0: p.y0, y1: p.y1, rows: p.rows, worn: p.worn,
          stripped: !!p.stripped, cells: p.cells, sub: [mx(p.sub[0]), p.sub[1]], subTo: p.subTo ? [mp(p.subTo[0]), p.subTo[1]] : null };
      });
      for (y = -K; y < N + K; y++) for (x = -K; x < N + K; x++) {
        var src = (y + K) * D + (realX(x, compass) + K), dst = (y + K) * D + (x + K);
        if (!SLOBE[src]) continue;
        lobe[dst] = CODES[KIND[src] - 1] === 'p' ? 2 : 1;
      }
      plants.forEach(function (p, i) {
        for (y = p.y0; y <= p.y1; y++) for (x = p.x0; x <= p.x1; x++) { var k = (y + K) * D + (x + K); if (lobe[k] === 2) plant[k] = i + 1; }
      });
      return { lobe: lobe, plant: plant, plants: plants, hub: [mx(SOLAR.hub[0]), SOLAR.hub[1]],
        lines: (SOLAR.lines || []).map(function (l) { return { name: l.name, kv: l.kv, pts: l.pts.map(function (q) { return [mp(q[0]), q[1]]; }) }; }),
        numbers: SOLAR.numbers };
    };
    /* THE ONE BIG COURSE (SOLAR ONE 12/15, VAMILY rule 650, ask row 1188): eighteen holes by LAKE BOHEMIA, kept green, in the
       painter's continuous block coordinates (x mirrored by the compass); rect is its cells, inclusive. null on an old file. */
    var GOLF = json.golfCourse || null;
    L.golfCourse = function (compass) {
      if (!GOLF) return null;
      var m = mirrored(compass);
      function px(v) { return m ? N - v : v; }
      function pt(q) { return [px(q[0]), q[1]]; }
      function box(b) { return m ? [N - b[2], b[1], N - b[0], b[3]] : b.slice(); }
      var rect = m ? [N - 1 - GOLF.rect[2], GOLF.rect[1], N - 1 - GOLF.rect[0], GOLF.rect[3]] : GOLF.rect.slice(), cells = [], x, y;
      for (y = rect[1]; y <= rect[3]; y++) for (x = rect[0]; x <= rect[2]; x++) if (codeAt(x, y, compass) === 'g') cells.push((y + K) * D + (x + K));   /* the course's own ground: a wash through it stays a wash */
      return { name: GOLF.name, by: GOLF.by, kept: GOLF.kept, par: GOLF.par, rect: rect, cells: cells,
        holes: GOLF.holes.map(function (h) { return { n: h.n, par: h.par, tee: pt(h.tee), mid: pt(h.mid), green: pt(h.green) }; }),
        bunkers: GOLF.bunkers.map(function (b) { return [px(b[0]), b[1], b[2]]; }), ponds: GOLF.ponds.map(function (b) { return [px(b[0]), b[1], b[2]]; }),
        trees: GOLF.trees.map(pt), paths: GOLF.paths.map(function (p) { return p.map(pt); }),
        clubhouse: box(GOLF.clubhouse), parking: box(GOLF.parking), range: box(GOLF.range) };
    };
    L.inGrid = inGrid; L.inValley = inValley; L.mirrored = mirrored;
    return L;
  }

  var API = { load: load, FAMILY: FAMILY };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.BohemiaRegionLand = API;
})(typeof window !== 'undefined' ? window : this);
