/* ==========================================================================
   THE REGION (RUN, 10/16/26, VAMILY [the map at Battle Brothers' size], rules 109 and 110)

   PAOLO 10/16: "our map has to be as big as fucking Battle Brothers and that's still not the case ... I don't know if
   we need to break the grid ... a larger grid or something ... I'm choosing Battle Brothers."

   MEASURED FIRST. The map's travel grid was the valley, 96 x 96 blocks (9,216 cells), and the camera stopped at its rim.
   Battle Brothers' world is about 140 x 140 tiles (community-measured: the game's world.nut SizeX/SizeY 140, a map
   tool counting 19,400 tiles; the same size every campaign; about seventeen settlements, Global Map, the wiki). And the
   picture of the land around the valley was already there, 496 blocks across: the map's own land painting (vbCore) runs
   200 blocks past every rim, with the Spring Mountains, Mt Charleston, Lake Mead and the roads out. It was a backdrop:
   nobody could walk on it and nothing lived there.

   NOW (this file, loaded after the map's own script, wrapping its functions by name so the valley's own behaviour is
   byte for byte what it was):
     - THE GRID BREAKS INTO TWO, his words: the valley keeps its 96 x 96 street grid, and around it a REGION grid of the
       same blocks, 496 x 496 (246,016 cells; Battle Brothers' is about 19,600), read off the land painting itself:
       open desert, roads (the I-15, the 95, the 93 out to the edge), rough hills, and what cannot be crossed (the lake,
       the peaks). The party walks off the valley's roads onto it and back.
     - A CROSSING TAKES DAYS: a block of open desert costs the street's own rough-going time, a road half that, hills
       nearly double. Rim to rim across the region is printed by the check.
     - PLACES OUT THERE ARE DESTINATIONS: twelve real ones around Las Vegas (Henderson, Boulder City, the Hoover Dam,
       the Lake Mead marina, Jean, Primm, Searchlight, Indian Springs, the Mt Charleston lodge, Pahrump, Moapa,
       Mesquite), set by their real bearing from the city and pulled onto their road or open ground, drawn as the
       map's own settlement art (placeholders, rule 101), and opened as a settlement screen on arrival, like any other.
     - THE CAMERA PULLS OUT TWICE AS FAR AND PANS OVER THE WHOLE REGION: the far stop shows about 200 blocks across
       (Battle Brothers' whole map is about 140 wide), the camera pans to the region's rim; the near stop is unchanged.
   ========================================================================== */
(function(){
  'use strict';
  if (typeof om === 'undefined' || typeof cityWalkable !== 'function') return;
  var R = window.BOH_REGION = { on: true, ready: false, N: 0, K: 0, D: 0, pass: null, places: [], steps: 0,
    mins: 0, version: 1 };

  /* the region's own blocks: 0 open ground, 1 road, 2 rough (hills, a wash), 3 cannot be crossed (the lake, a peak) */
  var COST = [1, PAVED_SPEED_FACTOR(), 1.8];
  COST[3] = Infinity; COST[4] = 3.0;   /* 4: a peak, crossed at the mountain pace (WORLD 11/2, ask line 288; the land's speeds.mountain) */
  function PAVED_SPEED_FACTOR(){ try { return (typeof PAVED_SPEED !== 'undefined' && PAVED_SPEED.factor) || 0.5; } catch(_e){ return 0.5; } }
  function inCity(x, y){ return x >= 0 && y >= 0 && x < om.n && y < om.n; }
  function inRegion(x, y){ return !!R.pass && x >= -R.K && y >= -R.K && x < R.N + R.K && y < R.N + R.K; }
  function passAt(x, y){ return inRegion(x, y) ? R.pass[(y + R.K) * R.D + (x + R.K)] : 3; }
  R.passAt = passAt; R.inCity = inCity;

  /* ---- the land arrives from the map's own painter (vbLand), with its passability ---- */
  var _vbLand = vbLand;
  vbLand = function(r){
    var out = _vbLand.apply(this, arguments);
    try {
      if (r && r.pass && r.D && r.seed === om.seed) {
        R.pass = r.pass; R.D = r.D; R.K = r.K; R.N = om.n; R.ready = true; R.compass = r.compass || null;
        R.lastLand = r;
        if (!adoptRealLand(r)) placeTowns(r);
        else if (!r.realLake || roadsWanted(r)) paintTheRealLake();   /* __THE_ROAD_OUT_FOLLOWS_THE_GROUND__: and the land cut to the real roads */
        try { if (typeof render === 'function') render(); } catch(_e){}
      }
    } catch(_e){}
    return out;
  };
  /* __THE_REGION_NEVER_MISSES_THE_LAND__ (WORLD 10/25, found driving [the PC playtest: the jobs' part]): MEASURED on the demo, the
     land's painting came back from its worker 3 s after boot, BEFORE this file had wrapped vbLand, and the region then never turned
     on (BOH_REGION.ready false for the whole sitting: no PRIMM, no HOOVER DAM, no road out; three runs in five on this box). The
     land is asked once more, quietly, the same picture painted again into the wrapper; nothing is cleared while it comes. */
  try {
    if (typeof VB !== 'undefined' && VB.day && !VB.busy && !R.ready && typeof vbInput === 'function') {
      R.reasked = true;
      if (VB.worker) { VB.asked = performance.now(); VB.worker.postMessage(vbInput()); }
      else if (typeof vbCore === 'function') setTimeout(function(){ vbLand(vbCore(vbInput())); }, 0);
    }
  } catch(_e){}

  /* ---- THE REAL LAND (RUN 10/18, round two; WORLD [the region] c6df0bd + c1aaeb8, engine/BOHEMIA_REGION_LAND.json) ----
     WORLD wrote the real Las Vegas region on this grid (the lake east on every seed, the highways in three classes, the
     real places at their real kilometres) and the pass grid in this file's own codes, so the swap is: the party walks on
     WORLD's land, the twelve made-up TOWNS give way to its places, and a block costs the data's minutes.
     THE ONE SCALE NUMBER (the coordinator at AM: 'settle it with WORLD, one number') was already law and WORLD settled it
     (c1aaeb8, laws/BOHEMIA_ADDENDUM_VALLEY_SCALE_LAW_7_6_26.md): A BLOCK IS 384 m OF REAL GROUND (96 m drawn, the 7/6
     law's 1:4), the region 190 km across, and a block costs THE VALLEY'S OWN MINUTES on the valley's own 1,440-minute
     clock (10.752 open, half that on a road, 1.8 times in the hills or a wash). So out there is the same clock as in
     here: the data's minutes are used as they come, nothing scaled. What that gives: the real I-15 rim to rim 3.05 days,
     the 95 to the 93 3.38, open ground straight 3.7; Battle Brothers 2 to 4 (players' reports, EYES 10/17).
     (This round first picked 333 m and a twelve-hour marching day; WORLD's ruling landed the same hour, it is the law's,
     and this file follows it.) ECONOMY's 'four times too close' (its page 3c) was round one's implied 96 m block.
     The painter keeps painting its own land until COOK's tiles come; where the two disagree the party walks on the real
     one. Until the data arrives (a fetch), or if it never does, round one's land and twelve TOWNS stand as they were. */
  var CLOCK_PER_MARCH = 1;   /* the data's minutes are the valley's clock minutes (WORLD c1aaeb8) */
  R.metresPerBlock = 384; R.real = false; R.land = null;
  (function loadRealLand(){
    try {
      if (typeof document === 'undefined' || typeof fetch !== 'function') return;
      var s = document.createElement('script'); s.src = '../engine/bohemia_region_land.js';
      s.onload = function(){
        fetch('../engine/BOHEMIA_REGION_LAND.json').then(function(r){ return r.json(); }).then(function(j){
          if (typeof BohemiaRegionLand === 'undefined') return;
          R.land = BohemiaRegionLand.load(j); R.metresPerBlock = R.land.metresPerCell || 384;
          if (R.lastLand && adoptRealLand(R.lastLand)) { try { if (!R.lastLand.realLake || roadsWanted(R.lastLand)) paintTheRealLake(); } catch(_e){} try { if (typeof render === 'function') render(); } catch(_e){} }   /* the land came after the first painting: the lake is asked for here too (WORLD 18) */
        }).catch(function(){});
      };
      (document.head || document.documentElement).appendChild(s);
    } catch(_e){}
  })();
  /* ==== __THE_PASSES__ (WORLD 11/2 round 3, ask line 303, rule 310; Paolo 11/2: 'there should always be, in the middle of any
     mountain outside of Vegas, a street going out from it, so I'm confused why I had to walk all the way across'). The real roads
     through the ranges were already on the region from real coordinates (tools/bohemia_world_region.py: I-15 north past Apex and
     south past Jean to Primm, US-95 north-west past Indian Springs and south-east to Searchlight, I-11 / US-93 through the River
     Mountains to Boulder City and the dam, NV-160 over Mountain Springs to Pahrump, NV-159 past Red Rock, NV-157 up Kyle Canyon,
     NV-147 Lake Mead Boulevard through the gap by Frenchman and Sunrise), and each meets the valley's box at its PORTAL. But the
     valley rolls its own rim, and where a portal met the rim's mountain or its open ground there was no road on the valley's side:
     the walk crossed the mountain to reach the pass road. NOW each portal is joined, through the rim, to the nearest of the valley's
     own roads: the shortest way over the rim's mountain and open ground (straight in first) becomes road, the road the pass comes
     down (t.passRoad names it, t.passWas keeps what it was). A portal that lands on the valley's road already costs nothing. ==== */
  function cutThePasses(C){
    var N = om.n, out = [], CP = (typeof CITY_PAVED !== 'undefined') ? CITY_PAVED : { freeway: 1, arterial: 1, strip: 1, beltway: 1, interchange: 1 };
    var soft = function(d){ return d === 'mountain' || (typeof TERRAIN_GOING !== 'undefined' && !!TERRAIN_GOING[d]); };
    var P = (R.land && R.land.portals) ? R.land.portals(C) : [];
    P.forEach(function(p){
      var sx = Math.max(0, Math.min(N - 1, p.x)), sy = Math.max(0, Math.min(N - 1, p.y)), t0 = om.at(sx, sy);
      if (!t0) return;
      if (!CP[t0.district] && !soft(t0.district) && !t0.passRoad) {   /* the portal lands on a works or a farm: the nearest block beside it along the edge that is road or ground */
        var lx = (p.y < 0 || p.y >= N) ? 1 : 0, ly = 1 - lx;
        for (var o = 1; o <= 4; o++) { var ok2 = false; [o, -o].forEach(function(s2){ if (ok2) return; var ax = sx + lx * s2, ay = sy + ly * s2, ta = om.at(ax, ay);
          if (ta && (CP[ta.district] || soft(ta.district) || ta.passRoad)) { sx = ax; sy = ay; t0 = ta; ok2 = true; } }); if (ok2) break; }
      }
      if (t0.passRoad) { out.push({ road: p.road, x: sx, y: sy, cut: 0, shared: t0.passRoad }); return; }
      if (CP[t0.district]) { out.push({ road: p.road, x: sx, y: sy, cut: 0 }); return; }
      if (!soft(t0.district)) { out.push({ road: p.road, x: sx, y: sy, cut: -1, why: t0.district }); return; }
      var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], inw = p.x < 0 ? 0 : p.x >= N ? 1 : p.y < 0 ? 2 : 3;
      D4 = [D4[inw]].concat(D4.filter(function(_d, i){ return i !== inw; }));
      var from = {}, q = [[sx, sy]], seen = {}, hit = null; seen[sx + ',' + sy] = 1;
      for (var h = 0; h < q.length && !hit && h < 6000; h++) { var c = q[h];
        for (var d = 0; d < 4; d++) { var nx = c[0] + D4[d][0], ny = c[1] + D4[d][1], k = nx + ',' + ny;
          if (nx < 0 || ny < 0 || nx >= N || ny >= N || seen[k]) continue; seen[k] = 1;
          var t = om.at(nx, ny); if (!t) continue;
          if (CP[t.district]) { hit = c; break; }
          if (!soft(t.district)) continue;
          from[k] = c; q.push([nx, ny]); } }
      if (!hit) { out.push({ road: p.road, x: sx, y: sy, cut: -1, why: 'no road within reach' }); return; }
      var path = [], cur = hit; while (cur) { path.push(cur); cur = from[cur[0] + ',' + cur[1]]; }
      var mt = 0; path.forEach(function(b){ var t = om.at(b[0], b[1]); if (t.district === 'mountain') mt++; t.passWas = t.district; t.passRoad = p.road; t.district = 'arterial'; });
      out.push({ road: p.road, x: sx, y: sy, cut: path.length, mountain: mt });
    });
    if (out.some(function(o){ return o.cut > 0; })) {   /* the painting, the tiles and the join masks read the districts once: again */
      try { VB_STF.seed = null; } catch(_e){} try { VBC.key = null; VBT.tiles.clear(); } catch(_e){} try { MAP_GROUND.key = ''; } catch(_e){}
    }
    return out;
  }
  function adoptRealLand(r){
    var L = R.land; if (!L || L.D !== r.D || L.K !== r.K || L.N !== om.n) return false;
    var C = r.compass || { n: 'y0', s: 'y1', e: 'x1', w: 'x0' };
    try { R.stitched = L.stitch(r.roads || [], C); } catch(_e){ R.stitched = null; }
    R.pass = L.passGrid(C); R.compass = C; R.real = true;
    try { R.passes = cutThePasses(C); } catch(_e){ R.passes = { err: String(_e && _e.message || _e) }; }   /* __THE_PASSES__ */
    R.places = L.places(C).filter(function(p){ return !inCity(p.x, p.y) && inRegion(p.x, p.y) && passAt(p.x, p.y) < 3; })
      .map(function(p){ return { name: p.name, x: p.x, y: p.y, tier: p.tier, role: p.role, km: p.km, road: passAt(p.x, p.y) === 1, what: p.what }; });
    return true;
  }
  /* THE REAL LAKE ON THE PAINTING (WORLD 18, 11/30, VAMILY rule 501(a)): the land painter drew its own lake past the valley's
     corner while the party walked on this file's real one; Lake Mead's marinas (BOULDER BEACH, CALLVILLE BAY, ECHO BAY) stood on dry
     painted ground beside water that was only a wall in the pass grid. waterMask() is that water (the pass grid's 3: the lake; a
     peak is 4) for the painter's input (vbInput); when the real land lands after the first painting, the land is painted once
     more with it (off the main thread, in the painter's worker), and the painting's own tiles are dropped so they repaint. */
  R.waterMask = function () {
    if (!R.real || !R.pass || !R.D) return null;
    var m = new Uint8Array(R.D * R.D), n = 0;
    for (var k = 0; k < m.length; k++) if (R.pass[k] === 3) { m[k] = 1; n++; }
    R.waterCells = n;
    return n ? m : null;
  };
  /* THE SOLAR SIDE ON THE PAINTING (SOLAR ONE 12/15, VAMILY rule 647, ask row 1183; Paolo 12/15: 'I want to see way more flat land
     on the side of the map that the solar panels are on... make the solar panels look good when it's on the map'). The real land
     carries the flat lobe south of the valley and its plants (engine/BOHEMIA_REGION_LAND.json solarSide); the painter's input
     (vbInput) takes them beside the lake, so the ground he sees is the ground the party walks: flat, and fenced plants of panels. */
  R.solarSide = function () {
    if (!R.real || !R.land || !R.land.solarSide) return null;
    var key = (R.compass && R.compass.e) || 'x1';
    if (R.solarKey !== key) { R.solarKey = key; R.solar = R.land.solarSide(R.compass); }
    return R.solar;
  };
  /* THE ONE BIG COURSE (SOLAR ONE 12/15, rule 650): eighteen holes by Lake Bohemia, kept green, to the painter the same way */
  R.golfCourse = function () {
    if (!R.real || !R.land || !R.land.golfCourse) return null;
    var key = (R.compass && R.compass.e) || 'x1';
    if (R.golfKey !== key) { R.golfKey = key; R.golf = R.land.golfCourse(R.compass); }
    return R.golf;
  };
  function paintTheRealLake() {
    /* one ask at a time; a painting without the lake that lands after one with it (the boot's own re-ask racing ours) is asked over */
    if (R.lakeAsking === om.seed && performance.now() - (R.lakeAskedAt || 0) < 8000) return;
    R.lakeAsking = om.seed; R.lakeAsks = (R.lakeAsks | 0) + 1;
    try {
      if (typeof vbInput !== 'function') return;
      var inp = vbInput(); if (!inp.water) return;
      R.lakeAskedAt = performance.now();
      if (typeof VB !== 'undefined' && VB.worker) { VB.busy = true; VB.worker.postMessage(inp); }
      else if (typeof vbCore === 'function') setTimeout(function () { vbLand(vbCore(inp)); }, 0);
    } catch (_e) { R.lakeErr = String(_e && _e.message || _e); }
  }
  R.paintTheRealLake = paintTheRealLake;
  /* __THE_ROAD_OUT_FOLLOWS_THE_GROUND__: a land painted without the real roads cut into it is asked again, twice at most a valley (a land
     that cannot take them is never asked in a loop) */
  function roadsWanted(r){
    if (!r || r.realRoads || !R.real) return false;
    R.roadAsks = R.roadAsks || {}; var n = R.roadAsks[om.seed] | 0; if (n >= 2) return false;
    R.roadAsks[om.seed] = n + 1; return true;
  }
  var _vbLandLake = vbLand;
  vbLand = function (r) {
    var out = _vbLandLake.apply(this, arguments);
    try { if (r && r.realLake && r.seed === om.seed) { R.lakePainted = om.seed; R.lakeAsking = null; R.lakeMs = R.lakeAskedAt ? Math.round(performance.now() - R.lakeAskedAt) : null;
      try { VB_STF.seed = null; } catch (_e) {} try { VBC.key = null; VBT.tiles.clear(); } catch (_e) {} } } catch (_e) {}
    return out;
  };

  /* the minutes on the clock for one block out there, the real land's way */
  function realMins(x, y){
    var a = R.land.at(x, y, R.compass); if (!a || a.minutes == null) return null;
    var dm = 1;
    try { if (typeof BohemiaFollowers !== 'undefined' && typeof CT_FOLLOWERS !== 'undefined') dm = BohemiaFollowers.travelMultiplier(CT_FOLLOWERS); } catch(_e){}
    /* WORLD 4 [a job's time is the truth]: the caravan's pace out here too (the valley's own clock carries it; out past the valley a
       caravan walked at a man's pace, so 'about 20 hours to PRIMM' was walked in 14) */
    try { if (window.BohemiaJobKinds) dm *= BohemiaJobKinds.pace(); } catch(_e){}
    return a.minutes * CLOCK_PER_MARCH * dm;
  }

  /* ---- the places: a real bearing and distance from the city, pulled onto ground he can stand on ---- */
  /* east / north in blocks past the city's middle; the map's own compass says which way is which (north is y = 0) */
  var TOWNS = [
    ['HENDERSON',          62,  -78, 'town'],
    ['BOULDER CITY',      122, -128, 'town'],
    ['HOOVER DAM',        178, -112, 'fortress'],
    ['LAKE MEAD MARINA',  150,  -30, 'camp'],
    ['JEAN',              -14, -150, 'camp'],
    ['PRIMM',             -30, -215, 'town'],
    ['SEARCHLIGHT',        64, -228, 'camp'],
    ['INDIAN SPRINGS',   -150,  150, 'fortress'],
    ['MT CHARLESTON LODGE',-130, 70, 'camp'],
    ['PAHRUMP',          -222,   10, 'town'],
    ['MOAPA',             118,  170, 'camp'],
    ['MESQUITE',          212,  218, 'town']
  ];
  function placeTowns(r){
    var C = r.compass || { n: 'y0', s: 'y1', e: 'x1', w: 'x0' }, sx = C.e === 'x1' ? 1 : -1, mid = (om.n - 1) / 2, lim = R.K - 8;
    R.places = [];
    TOWNS.forEach(function(t){
      var x = Math.round(mid + sx * t[1]), y = Math.round(mid - t[2]);
      x = Math.max(-lim, Math.min(om.n - 1 + lim, x)); y = Math.max(-lim, Math.min(om.n - 1 + lim, y));
      /* on its road when one runs within twelve blocks, else the nearest open ground; never in the city's own box */
      var best = null, bd = 1e9;
      for (var r2 = 0; r2 <= 24; r2++) for (var dy = -r2; dy <= r2; dy++) for (var dx = -r2; dx <= r2; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r2) continue;
        var px = x + dx, py = y + dy; if (inCity(px, py) || !inRegion(px, py)) continue;
        var p = passAt(px, py); if (p === 3 || p === 4) continue;   /* never a town on a peak */
        var score = r2 + (p === 1 ? 0 : (r2 <= 12 ? 12 : 0)) + (p === 2 ? 6 : 0);
        if (score < bd) { bd = score; best = [px, py]; }
      }
      if (best) R.places.push({ name: t[0], x: best[0], y: best[1], tier: t[3], road: passAt(best[0], best[1]) === 1 });
    });
  }
  R.placeAt = function(x, y, rr){
    var best = null, bd = 1e9;
    R.places.forEach(function(p){ var d = Math.max(Math.abs(p.x - x), Math.abs(p.y - y));
      if (d <= (rr == null ? 1 : rr) && d < bd) { bd = d; best = { name: p.name, x: p.x, y: p.y, tier: p.tier, role: p.role || 'base', region: true }; } });
    return best;
  };

  /* ---- where he can stand, what a step costs ---- */
  var _walk = cityWalkable;
  cityWalkable = function(x, y){
    if (inCity(x, y)) return _walk(x, y);
    var p = passAt(x, y); return R.on && R.ready && (p < 3 || (p === 4 && !(typeof TERRAIN_GOING !== 'undefined' && TERRAIN_GOING.on === false)));   /* __OVER_THE_MOUNTAIN__: a peak is slow going, never a wall */
  };
  var _mins = cityStepMins;
  cityStepMins = function(x, y){
    if (inCity(x, y) || !R.ready) return _mins(x, y);
    if (R.real) { var rm = realMins(x, y); if (rm != null) return rm; }
    var base = _mins(x, y);   /* the street's own rough-going block, with the scout's multiplier */
    var p = passAt(x, y);
    var m = base * (p === 1 ? COST[1] : p === 2 ? COST[2] : p === 4 ? COST[4] : COST[0]);
    return m;
  };

  /* ---- a step he actually took out there (counted where the party moves, not where a route is costed) ---- */
  var _step = stepOnce;
  stepOnce = function(di){
    var moved = _step.apply(this, arguments);
    try { if (moved && !inCity(city.x, city.y)) { R.steps++; R.lastOut = [city.x, city.y]; } } catch(_e){}
    return moved;
  };

  /* ---- the route: inside the valley exactly as before; anything that leaves it, by cost over both grids ---- */
  var _route = cityRoute;
  cityRoute = function(ax, ay, bx, by){
    if (!R.ready || (inCity(ax, ay) && inCity(bx, by))) return _route(ax, ay, bx, by);
    if (!cityWalkable(bx, by)) return null;
    return regionRoute(ax, ay, bx, by);
  };
  function stepCost(x, y){
    if (inCity(x, y)) { try { var tv = om.at(x, y), pf = (typeof PAVED_SPEED !== 'undefined' && PAVED_SPEED.factor) || 0.5;   /* __OVER_THE_MOUNTAIN__: the valley's own going, a road 1 */
      if (tv && typeof TERRAIN_GOING !== 'undefined' && TERRAIN_GOING.on !== false && TERRAIN_GOING[tv.district] && !(typeof CITY_PAVED !== 'undefined' && CITY_PAVED[tv.district])) return TERRAIN_GOING[tv.district] / pf; } catch (_e) {} return 1; }
    if (R.real) { var a = R.land.at(x, y, R.compass); if (a && a.minutes != null) return a.minutes / 5.376; }   /* a road block is 1 */
    var p = passAt(x, y); return p === 1 ? 1 : p === 2 ? 4 : p === 4 ? 6 : 2;
  }
  function regionRoute(ax, ay, bx, by){
    var K = R.K, D = R.D, NN = D * D;
    var idx = function(x, y){ return (y + K) * D + (x + K); };
    var g = new Float32Array(NN).fill(Infinity), from = new Int32Array(NN).fill(-1), closed = new Uint8Array(NN);
    var heap = [], push = function(f, i){ heap.push([f, i]); var c = heap.length - 1;
      while (c > 0) { var p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; var t = heap[p]; heap[p] = heap[c]; heap[c] = t; c = p; } };
    var pop = function(){ var top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; var c = 0;
      for (;;) { var l = 2 * c + 1, r = l + 1, m = c; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === c) break; var t = heap[m]; heap[m] = heap[c]; heap[c] = t; c = m; } } return top; };
    var h = function(x, y){ return Math.max(Math.abs(x - bx), Math.abs(y - by)); };
    var s = idx(ax, ay), goal = idx(bx, by); g[s] = 0; push(h(ax, ay), s);
    var DIRS4 = (typeof DIRS !== 'undefined') ? DIRS : [[1,0],[-1,0],[0,1],[0,-1]];
    var n = 0;
    while (heap.length) {
      var cur = pop()[1]; if (closed[cur]) continue; closed[cur] = 1;
      if (cur === goal) break;
      if (++n > 400000) return null;
      var cx = (cur % D) - K, cy = ((cur / D) | 0) - K;
      for (var d = 0; d < DIRS4.length; d++) {
        var nx = cx + DIRS4[d][0], ny = cy + DIRS4[d][1];
        if (!inRegion(nx, ny) && !inCity(nx, ny)) continue;
        if (!cityWalkable(nx, ny)) continue;
        var ni = idx(nx, ny); if (closed[ni]) continue;
        var ng = g[cur] + stepCost(nx, ny);
        if (ng < g[ni]) { g[ni] = ng; from[ni] = cur; push(ng + h(nx, ny), ni); }
      }
    }
    if (from[goal] < 0 && goal !== s) return null;
    var path = [], c2 = goal;
    while (c2 !== -1) { path.push([(c2 % D) - K, ((c2 / D) | 0) - K]); if (c2 === s) break; c2 = from[c2]; }
    path.reverse();
    return path.length > 1 ? path : null;
  }
  R.route = regionRoute;

  /* ---- a tap out past the valley names a region block ---- */
  var _cell = CBcellAt;
  CBcellAt = function(sx, sy){
    var c = _cell(sx, sy); if (c || !R.ready) return c;
    var ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY);
    var dx = sx - ox, dy = sy - oy - TH / 2;
    var x = Math.round(dx / TW + dy / TH), y = Math.round(dy / TH - dx / TW);
    return inRegion(x, y) ? [x, y] : null;
  };

  /* ---- the camera pulls out twice as far as the valley's stop, and pans over the whole region ----
     The first cut fit all 496 blocks to the glass: on a phone held upright the region became a thin strip in a sea of
     sand. Battle Brothers' own camera does not show its whole world either; its far zoom shows part of it and you pan.
     So the far stop shows twice what the valley's did (about 200 blocks across, more than Battle Brothers' whole map is
     wide), and the camera pans to the region's rim. */
  var _zb = zoomBounds;
  R.valleyFar = function(){ return _zb()[0]; };   /* the valley's own far stop, the far end he liked (rule 104f) */
  zoomBounds = function(){
    var b = _zb();
    if (!R.ready) return b;
    var D = R.D, fitAll = Math.min(CVW / ((D + 1) * TW0), CVH / ((D + 1) * TH0)) * 0.96;
    return [Math.max(fitAll, b[0] * 0.5), b[1]];
  };
  var _cp = clampPan;
  clampPan = function(){
    if (!R.ready) return _cp();
    var D = R.D, hx2 = (D * TW0 * CZOOM) / 2 + CVW * 0.5, hy2 = (D * TH0 * CZOOM) / 2 + CVH * 0.5;
    panX = Math.max(-hx2, Math.min(hx2, panX)); panY = Math.max(-hy2, Math.min(hy2, panY));
  };

  /* ---- arrival: a region place opens as a settlement, the same screen as every other ---- */
  var _town = loopTownAt;
  loopTownAt = function(x, y, r){
    var t = _town(x, y, r); if (t) return t;
    return R.ready ? R.placeAt(x, y, r) : null;
  };

  /* ---- __THE_ROADS_OUT_JOIN__ (RUN [the districts connect on the map], 10/18) ----
     PAOLO 10/18: "doesn't look like shit's connected." MEASURED: 31 of the 34 places out here stand ON a road
     (3,298 road blocks in the pass grid), but the roads were only the land picture's faint lines, so a town read
     as a stamp on sand. Now the roads are drawn the way the valley's streets are (__THE_STREETS_JOIN__): one dark
     band block to block, joined to the valley's own roads at the rim, and the three places off a road get a dirt
     track to the nearest one. Painted inside the cached ground, so it costs nothing while the camera slides. */
  var RJ = { key: null, segs: null, tracks: null };
  function roadsOutBuild(){
    if (RJ.key === R.pass) return;
    RJ.key = R.pass; RJ.segs = []; RJ.tracks = [];
    var J = (typeof STREETS_JOIN !== 'undefined') ? STREETS_JOIN.J : { freeway: 1, arterial: 1 };
    var isRoad0 = function(x, y){ if (inCity(x, y)) { var t = om.at(x, y); return !!(t && J[t.district]); } return passAt(x, y) === 1; };
    /* __THE_ROAD_OUT_FOLLOWS_THE_GROUND__ (OUTSIDE ONE 12/15, ask row 1236): ONE LINE DOWN A WIDE ROAD. Where the pass grid holds a road two
       or three blocks wide (the I-15 north of the rim, the interchanges), every block linked to every neighbour drew a ladder of diamonds
       (his late save, the I-15 N pass, sideways: records/outside_one/04). The drawing (never the walking: the pass grid is untouched) reads
       a road thinned to its middle line: blocks peeled from each side in turn while the road stays joined the same way (a block goes
       only when its road neighbours still join round it, never an end, never a place's own block). window.__ROAD_LADDERS: the old way. */
    var D = R.D, KK = R.K, TM = new Uint8Array(D * D), keep = {};
    R.places.forEach(function(p){ keep[p.x + ',' + p.y] = 1; });
    for (var ty = -KK; ty < R.N + KK; ty++) for (var tx = -KK; tx < R.N + KK; tx++) if (!inCity(tx, ty) && passAt(tx, ty) === 1) TM[(ty + KK) * D + (tx + KK)] = 1;
    var isRoad = function(x, y){ if (inCity(x, y)) return isRoad0(x, y); if (x < -KK || y < -KK || x >= R.N + KK || y >= R.N + KK) return false; return TM[(y + KK) * D + (x + KK)] === 1; };
    if (!window.__ROAD_LADDERS) {
      var RING = [[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]], DIRS4 = [[-1,0],[1,0],[0,-1],[0,1]], peeled = 0;
      /* two roads braided a block apart leave one-block holes, and a hole is a loop no peeling can open: filled first (for the drawing) */
      for (var hf = 0; hf < 2; hf++) for (var hy = -KK + 1; hy < R.N + KK - 1; hy++) for (var hx = -KK + 1; hx < R.N + KK - 1; hx++) {
        if (inCity(hx, hy)) continue; var hk = (hy + KK) * D + (hx + KK); if (TM[hk] || passAt(hx, hy) >= 3) continue;
        var hn = 0; for (var hq = 0; hq < 4; hq++) if (isRoad(hx + DIRS4[hq][0], hy + DIRS4[hq][1])) hn++;
        if (hn >= 3) TM[hk] = 1; }
      var joined = function(x, y){   /* do the road neighbours of (x, y) stay one piece round it without it (through the corners) */
        var on = RING.map(function(d){ return isRoad(x + d[0], y + d[1]); }), groups = 0, n4 = 0;
        for (var i = 0; i < 8; i += 2) if (on[i]) n4++;
        if (n4 < 2) return false;
        for (var j = 0; j < 8; j += 2) { if (!on[j]) continue; var prev = (j + 6) % 8, prev2 = (j + 7) % 8; if (on[prev] && on[prev2]) continue; groups++; }
        return groups === 1; };
      for (var it = 0; it < 12; it++) { var changed = 0;
        for (var dd = 0; dd < 4; dd++) { var dx0 = DIRS4[dd][0], dy0 = DIRS4[dd][1];
          for (var y1 = -KK; y1 < R.N + KK; y1++) for (var x1 = -KK; x1 < R.N + KK; x1++) {
            var k1 = (y1 + KK) * D + (x1 + KK); if (!TM[k1] || keep[x1 + ',' + y1]) continue;
            if (isRoad(x1 + dx0, y1 + dy0)) continue;   /* only a block on this side's edge of the road */
            if (!joined(x1, y1)) continue;
            TM[k1] = 0; changed++; } }
        peeled += changed; if (!changed) break; }
      RJ.peeled = peeled;
      /* the stubs the peeling leaves (a block or two sticking off the line, each a little diamond in the drawing) are cut back to
         the line; a real dead end is longer, and a place's own block always stays */
      var n4 = function(x, y){ var c = 0; for (var q = 0; q < 4; q++) if (isRoad(x + DIRS4[q][0], y + DIRS4[q][1])) c++; return c; }, stubs = 0;
      for (var pass2 = 0; pass2 < 2; pass2++) for (var y2 = -KK; y2 < R.N + KK; y2++) for (var x2 = -KK; x2 < R.N + KK; x2++) {
        var k2 = (y2 + KK) * D + (x2 + KK); if (!TM[k2] || keep[x2 + ',' + y2] || n4(x2, y2) !== 1) continue;
        var walk = [[x2, y2]], cx = x2, cy = y2, px = null, py = null, base = false;
        for (var st2 = 0; st2 < 3; st2++) { var nx = null, ny = null;
          for (var q2 = 0; q2 < 4; q2++) { var ax = cx + DIRS4[q2][0], ay = cy + DIRS4[q2][1]; if ((ax === px && ay === py) || !isRoad(ax, ay)) continue; nx = ax; ny = ay; }
          if (nx === null) break; if (n4(nx, ny) >= 3) { base = true; break; } if (st2 === 2) break;
          if (inCity(nx, ny) || keep[nx + ',' + ny]) break; px = cx; py = cy; cx = nx; cy = ny; walk.push([cx, cy]); }
        if (!base || walk.length > 2) continue;
        walk.forEach(function(w){ if (!inCity(w[0], w[1])) TM[(w[1] + KK) * D + (w[0] + KK)] = 0; }); stubs += walk.length; }
      RJ.stubs = stubs; R.roadThin = { TM: TM, peeled: RJ.peeled, stubs: stubs };
    }
    /* each block draws from the middle of each road edge it shares: a block with two links at a right angle draws
       the straight cut between the two edge middles, so a staircase of blocks reads as one diagonal road; any other
       block draws its links through its own middle. The valley's own blocks are the valley's (__THE_STREETS_JOIN__);
       only the half of a rim link on this side is drawn here. */
    var NB = [[1,0],[-1,0],[0,1],[0,-1]];
    for (var y = -R.K; y < R.N + R.K; y++) for (var x = -R.K; x < R.N + R.K; x++) {
      if (inCity(x, y) || !isRoad(x, y)) continue;
      var ln = [];
      for (var k = 0; k < 4; k++) if (isRoad(x + NB[k][0], y + NB[k][1])) ln.push([x + NB[k][0] / 2, y + NB[k][1] / 2]);
      if (ln.length === 2 && ln[0][0] !== ln[1][0] && ln[0][1] !== ln[1][1]) { RJ.segs.push([ln[0][0], ln[0][1], ln[1][0], ln[1][1]]); continue; }
      for (var m = 0; m < ln.length; m++) RJ.segs.push([x, y, ln[m][0], ln[m][1]]);
    }
    R.places.forEach(function(p){
      if (passAt(p.x, p.y) === 1) return;
      var best = null, bd = 1e9;
      for (var dy = -40; dy <= 40; dy++) for (var dx = -40; dx <= 40; dx++) {
        var d = Math.abs(dx) + Math.abs(dy); if (d >= bd) continue;
        if (isRoad(p.x + dx, p.y + dy)) { bd = d; best = [p.x + dx, p.y + dy]; } }
      if (!best) return;
      var path = null; try { path = regionRoute(p.x, p.y, best[0], best[1]); } catch(_e){}
      if (path) RJ.tracks.push(path);
    });
    R.roadsOut = { segments: RJ.segs.length, tracks: RJ.tracks.length };
    var tc0 = performance.now();
    try { roadCurves(isRoad, keep); } catch (_e) { RJ.curves = null; RJ.curveErr = String(_e && _e.message || _e); }   /* __THE_ROAD_IS_A_ROAD__ */
    RJ.curveMs = Math.round(performance.now() - tc0); if (R.roadCurves) R.roadCurves.ms = RJ.curveMs;
  }
  /* ==== __THE_ROAD_IS_A_ROAD__ (OUTSIDE TWO 12/16, ask row 1295; VAMILY rule 664; Paolo 12/15 on the first version: 'LOOK AT THE STICK
     FIGUIRE OF THIS FUCKED UP ASS OUT OF CITY ROAD... SO MUCH FUCKING SLOP'). MEASURED from his late save on the three glasses (BUILD
     12/16f): the road out was drawn block to block, a thin line from one block's edge to the next, so a road that runs at a slant across the
     square blocks was a staircase of right angles (the I-15 north to Apex, the 95 past Corn Creek, NV-160 to Blue Diamond), a pale kerb
     each side: a stick on the ground, at every zoom. A real desert highway bends in long curves through its passes (the I-15 through the
     gap at Apex, NV-160 up to Mountain Springs), and the blocks are only the real road's line put on a square grid (WORLD's data: the
     real coordinates, rasterised one block at a time).
     NOW the drawn road is the real road's line again: the road's blocks (thinned to one line, OUTSIDE ONE) are joined into whole runs
     between their junctions, ends and the valley's rim; each run is laid at a quarter block and smoothed (a Gaussian a block and a third
     wide, shrinking to nothing at a run's two ends so every junction and the rim join stay exactly where they were), which takes the
     square grid's teeth out and keeps every bend a real road makes. The land is cut along that same line (the carve, R.roadsOutInput),
     the road is drawn on it at its class's width as the camera sees it (R.drawRoads, below), and a man walking a road block out there
     walks on the line (R.roadSnap: his drawn feet and his men round him, the cart's and every party's; never the camera, which every place, tap
     and name out there is laid from). window.__ROAD_STAIRS: the old way. ==== */
  var ROAD_CURVE = { step: 0.25, sigma: 1.35 };
  function roadCurves(isRoad0, keep){
    var KK = R.K, N4 = [[1,0],[-1,0],[0,1],[0,-1]], seen = {}, runs = [], cut = {}; RJ.spurCut = 0;
    /* a short spur that ends in nothing (no place, not the rim, not the land's edge) is a road to nowhere (slop list kind 3): the
       thinning leaves them where two real roads braid; under seven blocks it is not drawn (the walking grid keeps it) */
    var isRoad = function(x, y){ return !cut[x + ',' + y] && isRoad0(x, y); };
    var blocks0 = []; for (var yb = -KK; yb < R.N + KK; yb++) for (var xb = -KK; xb < R.N + KK; xb++) if (!inCity(xb, yb) && isRoad0(xb, yb)) blocks0.push(xb, yb);   /* the road's own blocks, once (rule 668(b): the build walks these, never the whole grid) */
    for (var pass = 0; pass < 3; pass++) { var nc = 0;
      for (var bi = 0; bi < blocks0.length; bi += 2) { var x0 = blocks0[bi], y0 = blocks0[bi + 1];
        if (!isRoad(x0, y0) || (keep && keep[x0 + ',' + y0]) || x0 <= -KK || y0 <= -KK || x0 >= R.N + KK - 1 || y0 >= R.N + KK - 1) continue;
        var deg = 0, nx0 = null; for (var q0 = 0; q0 < 4; q0++) { var ax0 = x0 + N4[q0][0], ay0 = y0 + N4[q0][1]; if (isRoad(ax0, ay0)) { deg++; nx0 = [ax0, ay0]; } }
        if (deg !== 1) continue;
        var spur = [[x0, y0]], px0 = x0, py0 = y0, cx0 = nx0[0], cy0 = nx0[1], base = false;
        for (var st0 = 0; st0 < 7; st0++) {
          if (inCity(cx0, cy0)) break;
          var nb0 = []; for (var q1 = 0; q1 < 4; q1++) { var ax1 = cx0 + N4[q1][0], ay1 = cy0 + N4[q1][1]; if (isRoad(ax1, ay1) && !(ax1 === px0 && ay1 === py0)) nb0.push([ax1, ay1]); }
          if (nb0.length >= 2) { base = true; break; }
          if (nb0.length === 0 || (keep && keep[cx0 + ',' + cy0])) break;
          spur.push([cx0, cy0]); px0 = cx0; py0 = cy0; cx0 = nb0[0][0]; cy0 = nb0[0][1]; }
        if (!base) continue;
        spur.forEach(function(b){ cut[b[0] + ',' + b[1]] = 1; }); nc += spur.length; }
      RJ.spurCut = (RJ.spurCut | 0) + nc; if (!nc) break; }
    var nbs = function(x, y){ var o = []; for (var q = 0; q < 4; q++) { var ax = x + N4[q][0], ay = y + N4[q][1]; if (isRoad(ax, ay)) o.push([ax, ay]); } return o; };
    var ek = function(ax, ay, bx, by){ var a = ax + ',' + ay, b = bx + ',' + by; return a < b ? a + '|' + b : b + '|' + a; };
    var out = function(x, y){ return !inCity(x, y) && isRoad(x, y); };
    var walk = function(x0, y0, x1, y1){
      var pts = [[x0, y0]], px = x0, py = y0, cx = x1, cy = y1; seen[ek(px, py, cx, cy)] = 1;
      for (var guard = 0; guard < 6000; guard++) {
        if (inCity(cx, cy)) { pts.push([(px + cx) / 2, (py + cy) / 2]); return pts; }   /* the rim: the valley's own road takes it from the shared edge */
        pts.push([cx, cy]);
        var nb = nbs(cx, cy); if (nb.length !== 2) return pts;
        var nx = (nb[0][0] === px && nb[0][1] === py) ? nb[1] : nb[0], k = ek(cx, cy, nx[0], nx[1]);
        if (seen[k]) { if (!inCity(nx[0], nx[1])) pts.push([nx[0], nx[1]]); return pts; }
        seen[k] = 1; px = cx; py = cy; cx = nx[0]; cy = nx[1];
      }
      return pts;
    };
    var blocks = [];
    for (var bj = 0; bj < blocks0.length; bj += 2) if (out(blocks0[bj], blocks0[bj + 1])) blocks.push([blocks0[bj], blocks0[bj + 1]]);
    /* from every junction and end, every way out; then the runs that join the rim to the rim; then loops */
    blocks.forEach(function(b){ var nb = nbs(b[0], b[1]); if (nb.length === 2) return;
      nb.forEach(function(n){ if (!seen[ek(b[0], b[1], n[0], n[1])]) runs.push(walk(b[0], b[1], n[0], n[1])); }); });
    blocks.forEach(function(b){ var nb = nbs(b[0], b[1]); if (nb.length !== 2) return;
      var c = nb.filter(function(n){ return inCity(n[0], n[1]); }); if (!c.length || seen[ek(b[0], b[1], c[0][0], c[0][1])]) return;
      seen[ek(b[0], b[1], c[0][0], c[0][1])] = 1;
      var o = nb[0] === c[0] ? nb[1] : nb[0], mid = [(b[0] + c[0][0]) / 2, (b[1] + c[0][1]) / 2];
      if (inCity(o[0], o[1])) { seen[ek(b[0], b[1], o[0], o[1])] = 1; runs.push([mid, [b[0], b[1]], [(b[0] + o[0]) / 2, (b[1] + o[1]) / 2]]); return; }
      runs.push([mid].concat(walk(b[0], b[1], o[0], o[1]))); });
    blocks.forEach(function(b){ nbs(b[0], b[1]).forEach(function(n){ if (!inCity(n[0], n[1]) && !seen[ek(b[0], b[1], n[0], n[1])]) runs.push(walk(b[0], b[1], n[0], n[1])); }); });
    /* the tracks to the places off a road: dirt, smoothed the same way */
    var curves = [], cls = function(pts){ var c = [0, 0, 0, 0]; pts.forEach(function(p){ if (p[0] !== Math.round(p[0]) || p[1] !== Math.round(p[1])) return;
        var a = null; try { a = R.real && R.land ? R.land.at(p[0], p[1], R.compass) : null; } catch (_e) {} c[(a && a.road) || 0]++; });
      var tot = c[1] + c[2] + c[3]; return c[1] > 0 && c[1] >= 0.25 * tot ? 1 : c[3] > c[2] ? 3 : 2; };   /* a freeway braided with a road beside it (the I-15 and Las Vegas Boulevard north of the rim) is the freeway */
    /* THROUGH A JUNCTION THE ROAD GOES ON: at a block where three or four runs meet, the two that run on most nearly straight (and are
       the same class of road) are one road and are smoothed as one; the road that meets it is laid onto its line after (below) */
    var whole = function(p){ return p[0] === Math.round(p[0]) && p[1] === Math.round(p[1]); };
    var jdeg = function(p){ return whole(p) && !inCity(p[0], p[1]) ? nbs(p[0], p[1]).length : 0; };
    var R2 = runs.filter(function(r){ return r.length >= 2; }).map(function(r){ return { pts: r, cls: cls(r) }; }), joins = 0;
    var away = function(o, start){ var P = o.pts, n = P.length, a = start ? P[0] : P[n - 1], b = start ? P[Math.min(n - 1, 4)] : P[Math.max(0, n - 5)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
    for (var it2 = 0; it2 < 600; it2++) {
      var at = {}, did = false;
      R2.forEach(function(o, i){ if (!o) return; var P = o.pts; [[P[0], true], [P[P.length - 1], false]].forEach(function(e){ if (jdeg(e[0]) < 3) return; var k = e[0][0] + ',' + e[0][1]; (at[k] = at[k] || []).push({ i: i, start: e[1] }); }); });
      for (var key in at) { var Lk = at[key]; if (Lk.length < 2) continue; var best = null, bd = -0.55;
        for (var a1 = 0; a1 < Lk.length; a1++) for (var b1 = a1 + 1; b1 < Lk.length; b1++) { var A = Lk[a1], B = Lk[b1]; if (A.i === B.i || R2[A.i].cls !== R2[B.i].cls) continue;
          var da = away(R2[A.i], A.start), db = away(R2[B.i], B.start), dot = da[0] * db[0] + da[1] * db[1]; if (dot < bd) { bd = dot; best = [A, B]; } }
        if (!best) continue;
        var A2 = best[0], B2 = best[1], pa = R2[A2.i].pts.slice(), pb = R2[B2.i].pts.slice();
        if (A2.start) pa.reverse(); if (!B2.start) pb.reverse();
        R2[A2.i] = { pts: pa.concat(pb.slice(1)), cls: R2[A2.i].cls }; R2[B2.i] = null; joins++; did = true; break; }
      if (!did) break; }
    RJ.joins = joins;
    R2.forEach(function(o){ if (o) { var c = curveOf(o.pts, o.cls, 0); c.n0 = jdeg(o.pts[0]) >= 3; c.n1 = jdeg(o.pts[o.pts.length - 1]) >= 3; curves.push(c); } });
    /* a road that meets another at a junction is laid onto the other's smoothed line, the shift tapered over its last two blocks */
    var meet = 0, mi = {};   /* the smoothed lines' points by block, for the meets */
    curves.forEach(function(c, ci){ var P = c.p, n = P.length >> 1; for (var i = 0; i < n - 1; i++) { var key = Math.round(P[2 * i]) + ',' + Math.round(P[2 * i + 1]); (mi[key] = mi[key] || []).push(ci, i); } });
    curves.forEach(function(c, ci){ [0, 1].forEach(function(end){ if (!(end ? c.n1 : c.n0)) return;
      var P = c.p, n = P.length >> 1, ex = end ? P[2 * n - 2] : P[0], ey = end ? P[2 * n - 1] : P[1], best = null, bd = 1.1, bx0 = Math.round(ex), by0 = Math.round(ey);
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) { var Lm = mi[(bx0 + dx) + ',' + (by0 + dy)]; if (!Lm) continue;
        for (var q = 0; q < Lm.length; q += 2) { if (Lm[q] === ci) continue; var Q = curves[Lm[q]].p, j = Lm[q + 1], ax = Q[2 * j], ay = Q[2 * j + 1], vx = Q[2 * j + 2] - ax, vy = Q[2 * j + 3] - ay, vv = vx * vx + vy * vy || 1e-9;
          var t = Math.max(0, Math.min(1, ((ex - ax) * vx + (ey - ay) * vy) / vv)), qx = ax + t * vx, qy = ay + t * vy, d = Math.hypot(ex - qx, ey - qy); if (d < bd) { bd = d; best = [qx, qy]; } } }
      if (!best || bd < 1e-3) return;
      var sx = best[0] - ex, sy = best[1] - ey, M = Math.min(n - 1, 8);
      for (var k = 0; k <= M; k++) { var w = 1 - k / (M || 1), ii = end ? n - 1 - k : k; P[2 * ii] += sx * w; P[2 * ii + 1] += sy * w; }
      meet++; }); });
    RJ.meets = meet;
    (RJ.tracks || []).forEach(function(t){ if (t.length >= 2) curves.push(curveOf(t, 3, 1)); });
    /* how far the line moved off the blocks' own middles (the walking grid), and the index the walkers snap by */
    var idx = new Map(), D0 = R.D, ik = function(x, y){ return (y + KK) * D0 + (x + KK); };   /* a block's number, never a string (rule 668(b)) */
    curves.forEach(function(c, ci){ var P = c.p, n = P.length >> 1;
      for (var i = 0; i < n; i++) { var key = ik(Math.round(P[2 * i]), Math.round(P[2 * i + 1])), Lk = idx.get(key); if (!Lk) idx.set(key, Lk = []); Lk.push(ci, i); } });
    RJ.ik = ik;
    /* how far the line moved off the blocks' own middles: read by a checker, never at the build */
    var worstOff = function(){ var worst = 0; curves.forEach(function(c, ci){ var P = c.p; c.src.forEach(function(s){ var bd = 1e9;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) { var L = idx.get(ik(s[0] + dx, s[1] + dy)); if (!L) continue;
        for (var q = 0; q < L.length; q += 2) { if (L[q] !== ci) continue; var d = Math.hypot(P[2 * L[q + 1]] - s[0], P[2 * L[q + 1] + 1] - s[1]); if (d < bd) bd = d; } }
      if (bd < 1e9 && bd > worst) worst = bd; }); }); return +worst.toFixed(3); };
    RJ.curves = curves; RJ.cidx = idx; R.roadRuns = curves;
    R.roadCurves = { runs: curves.length, points: curves.reduce(function(a, c){ return a + (c.p.length >> 1); }, 0), worstOff: worstOff, joins: RJ.joins | 0, meets: RJ.meets | 0, spurCut: RJ.spurCut | 0 };
  }
  /* one run: laid at a quarter block, then the Gaussian (its reach shrinks to nothing at both ends, so the ends stay put) */
  function curveOf(pts, cls, track){
    var st = ROAD_CURVE.step, L = [pts[0][0], pts[0][1]], carry = 0;
    for (var i = 1; i < pts.length; i++) { var ax = pts[i - 1][0], ay = pts[i - 1][1], bx = pts[i][0], by = pts[i][1], len = Math.hypot(bx - ax, by - ay); if (len < 1e-6) continue;
      var t = st - carry; while (t < len - 1e-6) { L.push(ax + (bx - ax) * t / len, ay + (by - ay) * t / len); t += st; } carry = len - (t - st); }
    var lx = pts[pts.length - 1][0], ly = pts[pts.length - 1][1];
    if (Math.hypot(L[L.length - 2] - lx, L[L.length - 1] - ly) > st * 0.3) L.push(lx, ly); else { L[L.length - 2] = lx; L[L.length - 1] = ly; }
    /* past each end the line is mirrored through the end point, so the end stays exactly where it is and the steps beside it are
       smoothed like any other (a reach shrinking to nothing at the ends left the grid's last steps as a kink at the rim) */
    var n = L.length >> 1, S = ROAD_CURVE.sigma / st, P = new Float32Array(n * 2), rr = Math.round(S * 2.5);
    var GW = ROAD_CURVE.w || (ROAD_CURVE.w = (function(){ var w = new Float64Array(2 * rr + 1); for (var q = -rr; q <= rr; q++) w[q + rr] = Math.exp(-q * q / (2 * S * S)); return w; })());   /* the weights, once */
    var at = function(j, c){ if (j < 0) return 2 * L[c] - L[2 * Math.min(n - 1, -j) + c]; if (j > n - 1) return 2 * L[2 * (n - 1) + c] - L[2 * Math.max(0, 2 * (n - 1) - j) + c]; return L[2 * j + c]; };
    for (var j = 0; j < n; j++) {
      if (j === 0 || j === n - 1) { P[2 * j] = L[2 * j]; P[2 * j + 1] = L[2 * j + 1]; continue; }
      var sx = 0, sy = 0, sw = 0;
      if (j > rr && j < n - 1 - rr) { for (var k = -rr; k <= rr; k++) { var w = GW[k + rr], o2 = 2 * (j + k); sx += w * L[o2]; sy += w * L[o2 + 1]; sw += w; } }
      else for (var k = -rr; k <= rr; k++) { var w = GW[k + rr]; sx += w * at(j + k, 0); sy += w * at(j + k, 1); sw += w; }
      P[2 * j] = sx / sw; P[2 * j + 1] = sy / sw; }
    return { p: P, cls: cls, track: !!track, src: pts.filter(function(q){ return q[0] === Math.round(q[0]) && q[1] === Math.round(q[1]); }) };
  }
  /* the nearest point of the road's line to a walker out there on a road block (null in the valley, off a road, or the old way) */
  R.roadSnap = function(x, y){
    if (window.__ROAD_STAIRS || !RJ.curves || !RJ.cidx) return null;
    var bx = Math.round(x), by = Math.round(y); if (inCity(bx, by) || passAt(bx, by) !== 1) return null;
    var best = null, bd = 0.95, seenK = {};
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var L = RJ.cidx.get(RJ.ik(bx + dx, by + dy)); if (!L) continue;
      for (var q = 0; q < L.length; q += 2) { var c = RJ.curves[L[q]], i = L[q + 1], P = c.p, n = P.length >> 1;
        for (var e = Math.max(0, i - 1); e <= Math.min(n - 2, i); e++) { var kk = L[q] * 100000 + e; if (seenK[kk]) continue; seenK[kk] = 1;
          var ax = P[2 * e], ay = P[2 * e + 1], vx = P[2 * e + 2] - ax, vy = P[2 * e + 3] - ay, vv = vx * vx + vy * vy || 1e-9;
          var t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / vv)), qx = ax + t * vx, qy = ay + t * vy, d = Math.hypot(x - qx, y - qy);
          if (d < bd) { bd = d; best = [qx, qy]; } } } }
    return best;
  };
  function roadSnapP(p){
    if (!p || window.__ROAD_STAIRS || !RJ.curves) return p;
    var s = null; try { s = R.roadSnap(p.x, p.y); } catch (_e) {}
    if (!s) return p;
    var q = {}; for (var k in p) q[k] = p[k]; q.x = s[0]; q.y = s[1]; q.snapped = true; return q;
  }
  R.roadSnapG = roadSnapP;   /* his own feet (the map's draw, never its camera: the places, the taps and the names are all laid from his block) */
  try { if (typeof partyGlidePos === 'function') { var _pgp = partyGlidePos; partyGlidePos = function(){ return roadSnapP(_pgp.apply(this, arguments)); }; } } catch (_e) {}
  /* the real roads out for the land's painter (vbInput.roadsOut, __THE_ROAD_OUT_FOLLOWS_THE_GROUND__ in the map's script): every piece
     in the painter's ground (a block's middle at +0.5), the roads type 1, the tracks type 2, and the places out here (each on a flat pad) */
  R.roadsOutInput = function(){
    if (!R.real || !R.pass) return null;
    roadsOutBuild();
    var segs = [], pl = [];
    if (RJ.curves && !window.__ROAD_STAIRS) {   /* __THE_ROAD_IS_A_ROAD__: the land cut along the road's own smoothed line (every other point, half a block) */
      RJ.curves.forEach(function(c){ var P = c.p, n = P.length >> 1, ty = c.track ? 2 : 1, prev = 0;
        for (var i = 2; i < n + 1; i += 2) { var j = Math.min(n - 1, i); if (j === prev) continue; segs.push(P[2 * prev] + 0.5, P[2 * prev + 1] + 0.5, P[2 * j] + 0.5, P[2 * j + 1] + 0.5, ty); prev = j; } });
    } else {
      RJ.segs.forEach(function(q){ segs.push(q[0] + 0.5, q[1] + 0.5, q[2] + 0.5, q[3] + 0.5, 1); });
      RJ.tracks.forEach(function(t){ for (var i = 1; i < t.length; i++) segs.push(t[i - 1][0] + 0.5, t[i - 1][1] + 0.5, t[i][0] + 0.5, t[i][1] + 0.5, 2); });
    }
    R.places.forEach(function(p){ pl.push(p.x + 0.5, p.y + 0.5); });
    return { segs: new Float32Array(segs), places: new Float32Array(pl), flat: !!window.__ROADS_FLAT_OVER_THE_LAND, curved: !!(RJ.curves && !window.__ROAD_STAIRS) };
  };
  /* ==== __THE_ROAD_OUT_FOLLOWS_THE_GROUND__ (OUTSIDE ONE 12/15, ask row 1236; Paolo 12/15: 'OUT OF CITY ROAD CLIPPING THROUGH THE
     MOUNTAIN ITS SO FUCKING UGLYY'). The band was one flat stroke at height 0 over the land's ranges. NOW every piece of it (half a link,
     a quarter of a block or less) stands at the land's own height where it runs (vbLandHt, the one formula the painting and his feet
     use; the land is cut to the road's grade by the painter), takes the land's light from the slope it climbs (the painting's own
     banded light), and a piece the land in front of it rises over (or the valley's rim) is not drawn: it is behind the hill. Read once a
     land (the zoom never changes what stands in front of what). The old way: window.__ROADS_FLAT_OVER_THE_LAND. ==== */
  var RG = { key: null, segs: null, tracks: null, hidden: 0, pieces: 0 };
  /* the land's height under a block out here, in CSS px (a place's pad, a road's bed), 0 the old way or before the land is cut */
  R.landLift = function(x, y){ try { var L = (typeof VB !== 'undefined') ? VB.last : null; if (!L || !L.H || !L.realRoads || window.__ROADS_FLAT_OVER_THE_LAND || (L.seed != null && L.seed !== om.seed)) return 0; return vbLandHt(L, x + 0.5, y + 0.5) * TH; } catch (_e) { return 0; } };
  R.roadGround = RG;
  function rgLand(L, x, y){ return vbLandHt(L, x + 0.5, y + 0.5); }
  function rgCity(x, y){ var B = (typeof VBC !== 'undefined') ? VBC.blk : null, N = om.n, i = Math.round(x), j = Math.round(y); if (!B || i < 0 || j < 0 || i >= N || j >= N) return 0; return (B[j * N + i] || 0) / ((VBC && VBC.S) || 24); }
  function rgHidden(L, x, y, h, top){
    for (var t = 0.35; t <= Math.min(80, top - h + 1); t += 0.3) { var qx = x + t, qy = y + t, hq = inCity(Math.round(qx), Math.round(qy)) ? rgCity(qx, qy) : rgLand(L, qx, qy);
      if (hq - h > t) return true; }
    return false;
  }
  function rgShade(L, x, y){ var E = 0.5, h = rgLand(L, x, y), sl = (rgLand(L, x + E, y) - h) / E, sv = (rgLand(L, x, y + E) - h) / E;
    return Math.max(0.4, Math.min(1.6, Math.round((1 + 0.42 * Math.max(-1, Math.min(1, sl * 0.9)) - 0.12 * Math.max(-1, Math.min(1, sv * 0.5))) * 5) / 5)); }
  function rgBuild(){
    var L = (typeof VB !== 'undefined') ? VB.last : null;
    if (!L || !L.H || (L.seed != null && L.seed !== om.seed) || !L.realRoads) return false;
    var key = RJ.key; if (RG.key === key && RG.L === L && RG.blk === VBC.blk) return true;
    RG.key = key; RG.L = L; RG.blk = VBC.blk; RG.segs = []; RG.tracks = []; RG.hidden = 0; RG.pieces = 0;
    var top = Math.max(4, (VB.peak || 16) + 2), piece = function(ax, ay, bx, by, out){
      var mx = (ax + bx) / 2, my = (ay + by) / 2, ha = rgLand(L, ax, ay), hb = rgLand(L, bx, by), hm = rgLand(L, mx, my), hid = rgHidden(L, mx, my, hm, top);
      RG.pieces++; if (hid) { RG.hidden++; return; }
      out.push([ax, ay, ha, bx, by, hb, rgShade(L, mx, my)]); };
    RJ.segs.forEach(function(q){ var mx = (q[0] + q[2]) / 2, my = (q[1] + q[3]) / 2; piece(q[0], q[1], mx, my, RG.segs); piece(mx, my, q[2], q[3], RG.segs); });
    RJ.tracks.forEach(function(t){ for (var i = 1; i < t.length; i++) piece(t[i - 1][0], t[i - 1][1], t[i][0], t[i][1], RG.tracks); });
    return true;
  }
  function rgRgb(c){ c = String(c || '#333'); if (c[0] === '#') { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
    var m = c.match(/\d+/g); return m ? [+m[0], +m[1], +m[2]] : [51, 51, 51]; }
  function rgCol(c, k){ return 'rgb(' + Math.min(255, Math.round(c[0] * k)) + ',' + Math.min(255, Math.round(c[1] * k)) + ',' + Math.min(255, Math.round(c[2] * k)) + ')'; }
  /* ==== __THE_ROAD_IS_A_ROAD__, the drawing: each run of the road's smoothed line at the land's height, as wide as it is seen through the
     camera (a road across the glass is as wide as it is, a road running away from the camera foreshortened the way the land is), its class's true width on the map's own scale (a block is 96 m drawn: a divided
     interstate 38 m, a state route 23 m, a dirt track 11 m) and never thinner than a road can be seen (3.2, 2.4 and 1.6 points). Under it
     the ditch's shadow on the side away from the sun, then its gravel shoulder, then the asphalt; close in, the freeway's dirt median, its
     lane dashes and edge lines, the state route's yellow centre dashes, the track's two ruts. Lit by the slope it climbs, in the land's
     own banded light; a piece behind a ridge is not drawn. ==== */
  var ROAD_LOOK = { hw: [0, 0.2, 0.12, 0.055], shoulder: [0, 0.045, 0.035, 0], minHalf: [0, 1.6, 1.2, 0.8] };
  var RC = { curves: null, L: null, blk: null, per: null, hidden: 0, pieces: 0 };
  function rcBuild(){
    var L = (typeof VB !== 'undefined') ? VB.last : null;
    if (!L || !L.H || (L.seed != null && L.seed !== om.seed) || !L.realRoads || !RJ.curves) return false;
    if (RC.curves === RJ.curves && RC.L === L && RC.blk === VBC.blk) return true;
    RC.curves = RJ.curves; RC.L = L; RC.blk = VBC.blk; RC.per = []; RC.hidden = 0; RC.pieces = 0;
    var top = Math.max(4, (VB.peak || 16) + 2);
    RJ.curves.forEach(function(c){ var P = c.p, n = P.length >> 1, H = new Float32Array(n), SH = new Float32Array(n), HD = new Uint8Array(n);
      for (var i = 0; i < n; i++) { H[i] = rgLand(L, P[2 * i], P[2 * i + 1]); SH[i] = rgShade(L, P[2 * i], P[2 * i + 1]); }
      for (var j = 0; j < n; j += 2) { var hd = rgHidden(L, P[2 * j], P[2 * j + 1], H[j], top) ? 1 : 0; HD[j] = hd; if (j + 1 < n) HD[j + 1] = hd; RC.pieces++; if (hd) RC.hidden++; }
      RC.per.push({ h: H, sh: SH, hid: HD }); });
    /* the same pieces in the old band's own form, for every checker that reads the band (R.roadGround: [ax, ay, ha, bx, by, hb, light,
       and a spot ON THE ASPHALT beside the middle line, clear of a freeway's median and a route's centre dashes]) */
    RG.key = 'curved'; RG.L = L; RG.blk = VBC.blk; RG.segs = []; RG.tracks = []; RG.hidden = RC.hidden; RG.pieces = RC.pieces;
    RJ.curves.forEach(function(c, ci){ var P = c.p, n = P.length >> 1, per = RC.per[ci], hw = ROAD_LOOK.hw[c.track ? 3 : c.cls || 2], out = (c.track || c.cls === 3) ? RG.tracks : RG.segs;   /* a dirt road is packed dirt, with the tracks */
      for (var i = 0; i + 2 < n; i += 2) { if (per.hid[i] || per.hid[i + 2]) continue;
        var tx = P[2 * i + 4] - P[2 * i], ty = P[2 * i + 5] - P[2 * i + 1], tl = Math.hypot(tx, ty) || 1, mx = (P[2 * i] + P[2 * i + 4]) / 2, my = (P[2 * i + 1] + P[2 * i + 5]) / 2;
        out.push([P[2 * i], P[2 * i + 1], per.h[i], P[2 * i + 4], P[2 * i + 5], per.h[i + 2], Math.round(((per.sh[i] + per.sh[i + 2]) / 2) * 5) / 5, mx - ty / tl * hw * 0.4, my + tx / tl * hw * 0.4]); } });
    return true;
  }
  /* RULE 668 (b) (OUTSIDE TWO 12/16, measured at phone speed, x4 CPU, pixel ratio 3, his late save on the I-15 north): the first cut drew
     each piece as a filled quad, 150 to 180 ms a ground paint against the old band's 2 to 6. NOW the same road as strokes: one path a
     class, a light and a slant (the camera makes a road across the glass wider than one running up it: the iso width, in five steps),
     round joins, the runs off the glass skipped whole by their box: 0.4 to 2 ms a ground paint there, under the old band's own. */
  function rcBox(c){ if (c.box) return c.box; var P = c.p, n = P.length >> 1, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (var i = 0; i < n; i++) { var x = P[2 * i], y = P[2 * i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return (c.box = [x0, y0, x1, y1]); }
  function rcDraw(ox, oy, night, C){
    var hx = TW / 2, hy = TH / 2, mg = 120, st = ROAD_CURVE.step, top = ((VB.peak || 16) + 2) * TH;
    var stride = Math.max(1, Math.floor(6 / Math.max(0.05, st * TW * 0.6)));
    var asph = rgRgb(C.asph), grav = rgRgb(night ? '#3a342b' : '#857b67'), dirt = rgRgb(night ? '#3e3528' : '#8d7a5c'), med = rgRgb(night ? '#3a332a' : '#7d725f');
    var P2 = {}, keys = [], path = function(k){ var p = P2[k]; if (!p) { p = P2[k] = new Path2D(); p.lx = null; p.ly = null; keys.push(k); } return p; };
    var seg = function(k, ax, ay, bx, by){ var p = path(k); if (p.lx !== ax || p.ly !== ay) p.moveTo(ax, ay); p.lineTo(bx, by); p.lx = bx; p.ly = by; };
    var drawn = 0, lined = { dash: 0, edge: 0, yellow: 0, rut: 0 }, sun = Math.max(0.8, TW * 0.012), skipped = 0;
    RJ.curves.forEach(function(c, ci){
      var b = rcBox(c), q0 = iso(b[0], b[1], ox, oy), q1 = iso(b[2], b[3], ox, oy), q2 = iso(b[0], b[3], ox, oy), q3 = iso(b[2], b[1], ox, oy);
      var sx0 = Math.min(q0.sx, q1.sx, q2.sx, q3.sx), sx1 = Math.max(q0.sx, q1.sx, q2.sx, q3.sx), sy0 = Math.min(q0.sy, q1.sy, q2.sy, q3.sy) - top, sy1 = Math.max(q0.sy, q1.sy, q2.sy, q3.sy) + TH;
      if (sx1 < -mg || sx0 > CVW + mg || sy1 < -mg || sy0 > CVH + mg) { skipped++; return; }
      var P = c.p, n = P.length >> 1, per = RC.per[ci], cls = c.track ? 3 : c.cls || 2;
      var hw = ROAD_LOOK.hw[cls], mh = ROAD_LOOK.minHalf[cls];
      var px = null, py = null, pi = -1;
      for (var i = 0; i < n; i += stride) {
        var q = iso(P[2 * i], P[2 * i + 1], ox, oy), x = q.sx, y = q.sy + hy - per.h[i] * TH;
        if (pi >= 0 && !per.hid[i] && !per.hid[pi] && !((x < -mg && px < -mg) || (x > CVW + mg && px > CVW + mg) || (y < -mg && py < -mg) || (y > CVH + mg && py > CVH + mg))) {
          var tx = P[2 * i] - P[2 * pi], ty = P[2 * i + 1] - P[2 * pi + 1], tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
          var ex = (-ty - tx) * hx, ey = (-ty + tx) * hy, sxv = (tx - ty) * hx, syv = (tx + ty) * hy, sl = Math.hypot(sxv, syv) || 1;
          var across = Math.abs((sxv * ey - syv * ex) / sl) / TW, ab = Math.max(0, Math.min(4, Math.round((across - 0.354) / 0.088)));   /* the slant, 0.35 to 0.71 of a block's width */
          var k = Math.round(((per.sh[i] + per.sh[pi]) / 2) * 5), base = cls + '|' + ab;
          seg('w' + base, px, py, x, y);
          if (cls !== 3) seg('s' + base + '|' + k, px, py, x, y);
          seg('a' + base + '|' + k, px, py, x, y);
          var halfPx = Math.max(hw * (0.354 + ab * 0.088) * TW, mh);
          if (cls === 1 && halfPx >= 6) seg('m' + base, px, py, x, y);
          if ((cls === 1 && halfPx >= 9) || (cls === 2 && halfPx >= 5) || (cls === 3 && halfPx >= 3)) {
            var nxs = -(y - py), nys = (x - px), nl = Math.hypot(nxs, nys) || 1; nxs /= nl; nys /= nl;
            var off = function(f){ return [px + nxs * halfPx * f, py + nys * halfPx * f, x + nxs * halfPx * f, y + nys * halfPx * f]; }, o;
            if (cls === 1) { [0.58, -0.58].forEach(function(f){ o = off(f); seg('Ld', o[0], o[1], o[2], o[3]); }); [0.92, -0.92, 0.2, -0.2].forEach(function(f){ o = off(f); seg('Le', o[0], o[1], o[2], o[3]); }); lined.dash++; }
            else if (cls === 2) { o = off(0); seg('Ly', o[0], o[1], o[2], o[3]); [0.88, -0.88].forEach(function(f){ o = off(f); seg('Le', o[0], o[1], o[2], o[3]); }); lined.yellow++; }
            else { [0.42, -0.42].forEach(function(f){ o = off(f); seg('Lr', o[0], o[1], o[2], o[3]); }); lined.rut++; } }
          drawn++; }
        px = x; py = y; pi = i;
        if (i !== n - 1 && i + stride > n - 1) i = n - 1 - stride;   /* and the run's own end, always */
      }
    });
    var widthOf = function(cls, ab, layer){ var hw = ROAD_LOOK.hw[cls], shw = ROAD_LOOK.shoulder[cls], mh = ROAD_LOOK.minHalf[cls], a = (0.354 + ab * 0.088) * TW;
      var half = Math.max(hw * a, mh), sh = Math.max(shw * a, cls === 3 ? 0 : 0.6);
      return layer === 'w' ? 2 * (half + sh) + 1.6 : layer === 's' ? 2 * (half + sh) : layer === 'm' ? 2 * half * 0.14 : 2 * half; };
    g.save(); g.globalAlpha = 1; g.lineJoin = 'round'; g.lineCap = 'round';
    ['w', 's', 'a', 'm'].forEach(function(L){ keys.forEach(function(key){ if (key[0] !== L) return; var parts = key.slice(1).split('|'), cls = +parts[0], ab = +parts[1], k = parts[2] != null ? +parts[2] / 5 : 1;
      g.lineWidth = widthOf(cls, ab, L);
      if (L === 'w') { g.strokeStyle = night ? 'rgba(4,3,2,0.42)' : 'rgba(26,20,14,0.26)'; g.save(); g.translate(0, sun); g.stroke(P2[key]); g.restore(); return; }
      g.strokeStyle = L === 's' ? rgCol(grav, k) : L === 'm' ? rgCol(med, 1) : rgCol(cls === 3 ? dirt : asph, k);
      g.stroke(P2[key]); }); });
    var lw = Math.max(1, TW * 0.011); g.lineCap = 'butt';
    if (P2.Le) { g.lineWidth = lw; g.strokeStyle = night ? 'rgba(120,114,100,0.45)' : 'rgba(214,206,186,0.5)'; g.stroke(P2.Le); }
    if (P2.Ld) { g.setLineDash([Math.max(3, TW * 0.05), Math.max(5, TW * 0.08)]); g.lineWidth = lw; g.strokeStyle = night ? 'rgba(140,134,118,0.6)' : 'rgba(232,226,208,0.7)'; g.stroke(P2.Ld); }
    if (P2.Ly) { g.setLineDash([Math.max(3, TW * 0.05), Math.max(4, TW * 0.06)]); g.lineWidth = lw; g.strokeStyle = night ? 'rgba(130,108,52,0.7)' : 'rgba(214,176,74,0.8)'; g.stroke(P2.Ly); }
    if (P2.Lr) { g.setLineDash([]); g.lineWidth = Math.max(1, TW * 0.008); g.strokeStyle = night ? 'rgba(20,16,12,0.35)' : 'rgba(70,56,40,0.35)'; g.stroke(P2.Lr); }
    g.restore();
    R.roadsDrawn = { pieces: drawn, hidden: RC.hidden, of: RC.pieces, ground: true, curved: true, stride: stride, lined: lined, skipped: skipped, paths: keys.length };
  }
  R.drawRoads = function(ox, oy, night){
    if (!R.ready || !R.pass || window.__STREETS_OFF) return;
    roadsOutBuild();
    var C = (typeof STREETS_JOIN !== 'undefined') ? (night ? STREETS_JOIN.night : STREETS_JOIN.day) : { asph: '#34322f', edge: '#a39a84' };
    if (!window.__ROADS_FLAT_OVER_THE_LAND && !window.__ROAD_STAIRS && RJ.curves && rcBuild()) { rcDraw(ox, oy, night, C); return; }   /* __THE_ROAD_IS_A_ROAD__ */
    var ctr = function(x, y){ var q = iso(x, y, ox, oy); return [q.sx, q.sy + TH / 2]; };
    var w = Math.max(1.2, TW * 0.17), kb = TW >= 6 ? Math.max(1, Math.round(TW * 0.05)) : 0;
    if (!window.__ROADS_FLAT_OVER_THE_LAND && rgBuild()) {
      var off = function(a, b){ return (a[0] < -240 && b[0] < -240) || (a[0] > CVW + 240 && b[0] > CVW + 240) || (a[1] < -240 && b[1] < -240) || (a[1] > CVH + 240 && b[1] > CVH + 240); };
      var at = function(x, y, h){ var q = ctr(x, y); q[1] -= h * TH; return q; };
      var bands = {}, drawn = 0;
      RG.segs.forEach(function(p){ var a = at(p[0], p[1], p[2]), b = at(p[3], p[4], p[5]); if (off(a, b)) return; (bands[p[6]] = bands[p[6]] || []).push(a, b); drawn++; });
      var asph = rgRgb(C.asph), edge = rgRgb(C.edge), ks = Object.keys(bands);
      var stroke = function(list, col, lw){ g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (var i = 0; i < list.length; i += 2) { g.moveTo(list[i][0], list[i][1]); g.lineTo(list[i + 1][0], list[i + 1][1]); } g.stroke(); };
      g.save(); g.lineCap = 'square'; g.globalAlpha = 1;
      if (kb) ks.forEach(function(k){ stroke(bands[k], rgCol(edge, +k), w + 2 * kb); });
      ks.forEach(function(k){ stroke(bands[k], rgCol(asph, +k), w); });
      g.lineCap = 'butt'; g.strokeStyle = night ? '#4a3e2c' : '#7a6444'; g.lineWidth = Math.max(1, w * 0.6); g.setLineDash([Math.max(2, TW * 0.4), Math.max(1.5, TW * 0.25)]);
      g.beginPath(); RG.tracks.forEach(function(p){ var a = at(p[0], p[1], p[2]), b = at(p[3], p[4], p[5]); if (off(a, b)) return; g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); });
      g.stroke(); g.restore();
      R.roadsDrawn = { pieces: drawn, hidden: RG.hidden, of: RG.pieces, ground: true };
      return;
    }
    R.roadsDrawn = { ground: false };
    var path = function(){ g.beginPath();
      for (var i = 0; i < RJ.segs.length; i++) { var s = RJ.segs[i], a = ctr(s[0], s[1]), b = ctr(s[2], s[3]);
        if ((a[0] < -240 && b[0] < -240) || (a[0] > CVW + 240 && b[0] > CVW + 240) || (a[1] < -240 && b[1] < -240) || (a[1] > CVH + 240 && b[1] > CVH + 240)) continue;
        g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } };
    g.save(); g.lineCap = 'square'; g.globalAlpha = 1;
    if (kb) { g.strokeStyle = C.edge; g.lineWidth = w + 2 * kb; path(); g.stroke(); }
    g.strokeStyle = C.asph; g.lineWidth = w; path(); g.stroke();
    /* the tracks: packed dirt, dashed, half the road's width */
    g.strokeStyle = night ? '#4a3e2c' : '#7a6444'; g.lineWidth = Math.max(1, w * 0.6); g.setLineDash([Math.max(2, TW * 0.4), Math.max(1.5, TW * 0.25)]);
    g.beginPath();
    RJ.tracks.forEach(function(t){ for (var i = 0; i < t.length; i++) { var c = ctr(t[i][0], t[i][1]); if (i) g.lineTo(c[0], c[1]); else g.moveTo(c[0], c[1]); } });
    g.stroke(); g.restore();
  };

  /* ---- the places drawn: the map's own settlement art, named ---- */
  var _rc = renderCity;
  R.landAfterPlaces = true;   /* RUN 10/26 (__NO_NAME_COVERS_ANOTHER__, [eyes: names on names]): the land's names are painted after these places */
  renderCity = function(){
    var out = _rc.apply(this, arguments);
    try { if (R.ready && typeof MODE !== 'undefined' && MODE === 'city') { landmarkTick(); drawLandmarks(); } } catch(_e){ LM.err = String(_e && _e.message || _e); }   /* __SEVEN_MAGIC_MOUNTAINS__: under the places' names */
    try { if (R.ready && typeof MODE !== 'undefined' && MODE === 'city') drawPlaces(); } catch(_e){}
    try { if (window.mapNamesLate) window.mapNamesLate(); } catch(_e){}   /* RUN 10/26: then the land's names, which step aside for every place */
    return out;
  };
  function drawPlaces(){
    var ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY);
    var drawn = 0, named = 0, boxes = [], jobNamed = 0, names = [];
    R.waiting = 0;   /* __NO_STAND_IN_ON_THE_FAR_LAND__: this frame's places still waiting on their painting, drawn as nothing */
    g.save();
    R.places.forEach(function(p){
      if (window.fogHides && window.fogHides(p.x, p.y)) return;   /* RUN 10/25 __A_FRESH_START_AND_A_FOG_OF_WAR__: not on his map yet */
      var q = iso(p.x, p.y, ox, oy); if (q.sx < -60 || q.sx > CVW + 60 || q.sy < -60 || q.sy > CVH + 60) return;
      var foot = q.sy + TH / 2 + 6 - R.landLift(p.x, p.y), ps = null;   /* __THE_ROAD_OUT_FOLLOWS_THE_GROUND__: on its pad at its ground's height */
      try { ps = mapBaseDraw(p.tier, p.name, q.sx, foot, false, mapArtBeat()); } catch(_e){ ps = null; }
      /* __NO_STAND_IN_ON_THE_FAR_LAND__ (SLOP HUNT MAP 12/15, ask row 1226; standing screen laws 13 and 15, rule 634(d)). MEASURED from his
         late save on the three glasses: while a far place's painted patch was still being painted on the pool (up to about 15 s after a
         pinch out on the laptop, every far place at once), it stood on the far land as a flat tan box on a dark oval (#c8a558, 10 x 12),
         19 of them at once on the phone's far stop: a placeholder box. The valley's towns already wait invisible (rule 634(d), the map's
         own mapBaseDraw caller); the region's places now do the same: nothing is drawn until the painting is in, and it appears once, as
         itself. The name and the tap keep their place. */
      if (!ps) { if (window.__SLOP_STAND_IN_BACK) { g.fillStyle = 'rgba(14,11,8,0.6)'; g.beginPath(); g.ellipse(q.sx, foot - 4, 14, 5, 0, 0, 7); g.fill();
        g.fillStyle = '#c8a558'; g.fillRect(q.sx - 5, foot - 16, 10, 12); }   /* the gate's planted red only */
        try { R.waiting = (R.waiting || 0) + 1; } catch (_e) {} }
      /* __A_JOB_NAMES_ITS_PLACE__ (WORLD, rule 164 item 3): a place a held job names is always named, lit, and the one it sends
         him to next wears the lit ring (slices/bohemia_job_kinds.js) */
      var job = null; try { job = (window.BohemiaJobKinds && BohemiaJobKinds.names) ? BohemiaJobKinds.names(p.name) : null; } catch(_e){}
      if (job === 'next') { g.save(); g.globalAlpha = 0.55 + 0.35 * ((mapArtBeat() % 2) ? 1 : 0); g.strokeStyle = '#f0b44c'; g.lineWidth = 2;
        g.beginPath(); g.ellipse(q.sx, foot - 2, 30, 11, 0, 0, 7); g.stroke(); g.restore(); }
      /* WORLD [eyes: a place that is nothing] (EYES round 2, new 18: 'a click on SLOAN... on arrival nothing opens'): MEASURED, a
         click on a place's name or building out here walked to the ground under the finger (SLOAN's name: block 50,96, six blocks
         off); the place now answers a tap the way a valley town does (the map's MAP_TOWN_HIT: its building, then its name), so the
         click goes to its gate and its screen opens */
      var bw = (ps && ps.width) || 40, bh = ps ? ps.height : 16, hitE = { name: p.name, x: p.x, y: p.y, plate: null, region: true,
        bld: { x: q.sx - bw / 2, y: foot - bh, w: bw, h: bh + 8 } };
      try { MAP_TOWN_HIT.push(hitE); } catch(_e){}
      names.push({ p: p, q: q, foot: foot, h: bh, job: job, hit: hitE });
      drawn++;
    });
    /* THE NAMES AFTER EVERY BUILDING, a job's places first (WORLD [eyes: a place that is nothing], EYES round 2: 'PRIMM's own name
       sits under IVANPAH SOLAR's plate'): a building drawn later never covers a name, and the place a job names keeps its spot;
       a neighbour moves up around it */
    names.sort(function(a, b){ return (b.job ? 1 : 0) - (a.job ? 1 : 0); });
    if (window.__MAP_BARE) names = [];   /* COMBAT FIVE 11/26 __THE_MEN_COME_INTO_FOCUS__: the dive's in-between pictures carry no names (drawn at one size, a picture scaled up made them fill the glass) */
    names.forEach(function(n){
      var p = n.p, q = n.q, job = n.job;
      g.font = 'bold 10px ui-monospace, monospace'; g.textAlign = 'center';
      var w = g.measureText(p.name).width + 8, ty = Math.round(n.foot - n.h - 10);
      /* a name never sits on another: nudged up a line at a time, three tries, else the place stands unnamed */
      var bx = Math.round(q.sx - w / 2), free = false;
      /* WORLD THIRTY-TWO 12/12 (__THE_MAP_SAYS_LESS__, VAMILY rule 608(a)): a place off the glass has no name at the glass's edge (its
         building was drawn from 60 px out and its name with it, cut by the edge); a place on the glass has its whole name on it, a job's
         too (slices/bohemia_map_says_less.js glassFit) */
      var ML = window.BohemiaMapLess && window.BohemiaMapLess.on ? window.BohemiaMapLess : null;
      if (ML) { var fx = ML.glassFit(bx, ty - 10, w, 13, q.sx, n.foot - 4); if (fx == null) return; bx = Math.round(fx); }
      /* __A_NAME_STAYS_BY_ITS_PLACE__ (SLOP HUNT MAP 12/15, ask row 1226, VAMILY rule 608 'way too much text on screen'): MEASURED from his
         late save at the phone's far stop, about 30 names on the upright glass, and a name nudged up three lines stood 42 px over another
         place (MT CHARLESTON LODGE / RED ROCK / BLUE DIAMOND stacked in a column, each far from its own ground): a name he cannot tie to
         its place. NOW a name may step up ONE line to clear another; if that is taken too, the place stands unnamed (its building and its
         tap stay; the hover card names it). A job's place keeps its name, as before. window.__NAMES_STACK: the old three steps. */
      var ty0 = ty, maxTries = window.__NAMES_STACK ? 4 : 2;
      for (var tries = 0; tries < maxTries && !free; tries++) {
        /* a name is 13 tall, from ty - 10 to ty + 3 (WORLD 10/25: the test let two overlap by up to 10, PRIMM under IVANPAH SOLAR) */
        free = boxes.every(function(b){ return bx + w <= b[0] || bx >= b[0] + b[2] || ty + 3 <= b[1] || ty - 10 >= b[1] + 13; })
          && (!window.mapNameFree || window.mapNameFree([bx, ty - 10, w, 13]));   /* RUN 10/26 (__NO_NAME_COVERS_ANOTHER__): never on a town's plate, his crew or the phone */
        if (!free) ty -= 14; }
      if (!free && !job) return;
      if (ML && !ML.boxOn([bx, ty - 10, w, 13])) return;   /* __THE_MAP_SAYS_LESS__: stepped off the glass, it waits */
      boxes.push([bx, ty - 10, w, p.name, ty0 - ty, !!job]);   /* __A_NAME_STAYS_BY_ITS_PLACE__: how far it stepped up, for the gate */
      try { if (window.mapNameTake) window.mapNameTake([bx, ty - 10, w, 13], p.name, 'place'); } catch(_e){}
      n.hit.plate = { x: bx, y: ty - 10, w: w, h: 13 };
      g.fillStyle = 'rgba(14,11,8,0.82)'; g.fillRect(bx, ty - 10, Math.round(w), 13);
      g.fillStyle = job ? '#ffd27a' : '#e8dcc0'; g.fillText(p.name, Math.round(bx + w / 2), ty);   /* centred on its plate (slid inside the glass, 608(a)) */
      if (job) jobNamed++;
      named++;
    });
    g.restore();
    R.drawn = drawn; R.named = named; R.jobNamed = jobNamed; R.nameBoxes = boxes;
  }

  /* ==== __SEVEN_MAGIC_MOUNTAINS__ (the coordinator 11/5, VAMILY rule 410, ask line 459; Paolo 11/5: 'Las Vegas actually has an
     art exhibit like the seven magic mountains... definitely implement this in the game'). The real piece (Ugo Rondinone, 2016):
     seven stacks of 33 painted limestone boulders, 25 to 35 feet tall, beside Las Vegas Boulevard between Sloan and Jean, at
     35.839 N, 115.271 W. THE FIRST LANDMARK: not a settlement (no screen, no parties, never on the jobs, never in R.places); a
     thing in the desert he sees from far off and walks to. The data is records/target/bb/landmarks.json (a modder adds the next).
       SEEN FROM FAR: once he is within seeBlocks (16, about 6 km) it stands through the fog for the rest of the game (the fog's
         own memory keeps it: its block is cleared like a town's under REVEAL THE TOWNS).
       CLIMB IT AND LOOK: on the stack the horizon is about 12 km out on the flat, so arriving lifts the fog lookBlocks (30) round
         it, once a game (Battle Brothers' high place that shows the land round it, at the real distance).
       A POST ON THE FEED the first time he stands on it (draft words).
     THE LOOK: drawn from its own boulders, the real count (7 stacks, 33 stones), the day-glo paint a third of the way to the
     playa's dust because nobody repaints it now, a shadow on the sand, darker at night. Its final picture is COOK FOUR's golden
     piece (rule 408); the stacks, the count, the spot and what it does stay. ==== */
  var LM = R.landmarks = { list: [], loaded: false, drawn: 0, named: 0, posts: 0, st: { seen: {}, climbed: {} }, key: 'bohemia.landmarks.v1' };
  try { var lmSt = JSON.parse(localStorage.getItem(LM.key) || 'null'); if (lmSt && lmSt.seen && lmSt.climbed) LM.st = lmSt; } catch(_e){}
  function lmSave(){ try { localStorage.setItem(LM.key, JSON.stringify(LM.st)); } catch(_e){} }
  R.landmarksUse = function(list){ LM.list = (list || []).slice(); LM.loaded = true; };   /* the check's door, and the loader's */
  (function loadLandmarks(){
    try {
      if (typeof fetch !== 'function') return;
      fetch('../records/target/bb/landmarks.json').then(function(r){ return r.json(); }).then(function(j){
        R.landmarksUse((j && j.landmarks) || []);
        try { if (typeof render === 'function') render(); } catch(_e){}
      }).catch(function(){});
    } catch(_e){}
  })();
  /* a new game's map has seen nothing and climbed nothing (the fog's own new game) */
  try {
    if (typeof fogNewGame === 'function') { var _fng = fogNewGame;
      fogNewGame = function(){ LM.st = { seen: {}, climbed: {} }; lmSave(); return _fng.apply(this, arguments); }; }
  } catch(_e){}
  function lmXY(m){ var C = R.compass || { e: 'x1' }; return { x: C.e === 'x0' ? om.n - 1 - m.x : m.x, y: m.y }; }
  R.landmarkAt = function(id){ for (var i = 0; i < LM.list.length; i++) if (LM.list[i].id === id) { var p = lmXY(LM.list[i]); return { id: id, name: LM.list[i].name, x: p.x, y: p.y }; } return null; };
  function landmarkTick(){
    if (!LM.list.length || typeof city === 'undefined') return;
    var cx = city.x, cy = city.y;
    LM.list.forEach(function(m){
      var p = lmXY(m), d = Math.sqrt((p.x - cx) * (p.x - cx) + (p.y - cy) * (p.y - cy));
      if (d <= (m.seeBlocks || 16) && !LM.st.seen[m.id]) { LM.st.seen[m.id] = 1; lmSave();
        try { if (window.BohemiaCamp && BohemiaCamp.did && BohemiaCamp.did('legendary', m.id) && window.cartographerPay) window.cartographerPay({ n: m.name || m.id, x: p.x, y: p.y }, true); } catch(_e){} }   /* STAFF 4 (rule 499(h)): the Cartographer's 'Discover 1 of the Legendary Locations' */
      if (LM.st.seen[m.id]) { try { if (window.fogHides && window.fogHides(p.x, p.y) && typeof fogReveal === 'function') fogReveal(p.x, p.y, 1.6); } catch(_e){} }
      if (d <= 1.5 && !LM.st.climbed[m.id]) {
        LM.st.climbed[m.id] = 1; lmSave();
        try { if (typeof fogReveal === 'function') fogReveal(p.x, p.y, m.lookBlocks || 30); } catch(_e){}
        var f = m.feed;
        if (f) { try { if (window.BOHEMIA_FEED) { window.BOHEMIA_FEED.push({ who: f.who, txt: f.txt, kind: f.kind || 'world', draft: true }); LM.posts++; } } catch(_e){} }
      }
    });
  }
  R.landmarkTick = landmarkTick;
  function lmMix(a, b, t){
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), o = [16, 8, 0].map(function(s){
      return Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t); });
    return 'rgb(' + o.join(',') + ')';
  }
  function lmShade(c, k){   /* k < 0 darker, k > 0 toward white */
    var m = /rgb\((\d+),(\d+),(\d+)\)/.exec(c); if (!m) return c;
    var v = [1, 2, 3].map(function(i){ var x = +m[i]; return Math.max(0, Math.min(255, Math.round(k < 0 ? x * (1 + k) : x + (255 - x) * k))); });
    return 'rgb(' + v.join(',') + ')';
  }
  function lmHash(i){ var h = (i * 2654435761) >>> 0; h ^= h >>> 13; h = (h * 1274126177) >>> 0; return (h >>> 8) / 16777216; }
  function drawLandmarks(){
    LM.drawn = 0; LM.named = 0;
    if (!LM.list.length) return;
    var ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY);
    var night = false; try { night = typeof isNight === 'function' && isNight(); } catch(_e){}
    g.save();
    /* __NO_STONE_ON_A_NAME__ (SLOP HUNT MAP 12/15, ask row 1226): MEASURED from his late save at the phone's far stop, the Seven Magic
       Mountains' painted stones stood over the CHURCH town's name ('CH' under a pink and yellow stack): the landmark is drawn after the
       city, so over the town names the city had already painted. A name is read over the world, never under it (the town plates are
       drawn over everybody walking, __THE_ICONS_ARE_THE_GAME'S_OWN_ART__): the stones are drawn round every name on the glass this frame.
       window.__LANDMARK_OVER_NAMES: the old way (the gate's planted red). */
    LM.clipped = 0; LM.at = []; LM.under = [];
    if (!window.__LANDMARK_OVER_NAMES) { try { var NB = (typeof MAP_NAMES !== 'undefined' && MAP_NAMES.drawn) || [];
      if (NB.length) { g.beginPath(); g.rect(-8, -8, CVW + 16, CVH + 16); NB.forEach(function(e){ var b = e && e.b; if (b) { g.rect(b[0], b[1], b[2], b[3]); LM.under.push(b.slice(0, 4)); } }); g.clip('evenodd'); LM.clipped = NB.length; } } catch(_e){} }
    else { try { ((typeof MAP_NAMES !== 'undefined' && MAP_NAMES.drawn) || []).forEach(function(e){ if (e && e.b) LM.under.push(e.b.slice(0, 4)); }); } catch(_e){} }
    LM.list.forEach(function(m){
      var p = lmXY(m);
      if (window.fogHides && window.fogHides(p.x, p.y) && !LM.st.seen[m.id]) return;
      /* HOW BIG: glass pixels a metre. Up close, THE HOUSES' OWN SCALE (slices/bohemia_map_houses.js: TW / (sqrt 2 x 36)), so a
         stack of ten metres stands over a house the way the real ones stand over a car. Under that, a floor tied to his men (the
         person never shrinks with the zoom, the 9/21 law): from the middle zooms in, the tallest stack is about one and a third
         of a man and more (about 100 px), so they read as mountains beside the crew, never pebbles (the real ones are five men
         tall); far out it shrinks with the land to a mark about the size of a town's picture (24 px). */
      var q = iso(p.x, p.y, ox, oy), u = Math.max(Math.max(2.4, Math.min(10, TW * 0.24)), TW / (Math.SQRT2 * 36));
      var stacks = m.stacks || [6, 5, 4, 5, 4, 5, 4], n = stacks.length, gap = 4.3 * u;
      if (q.sx < -n * gap - 60 || q.sx > CVW + n * gap + 60 || q.sy < -16 * u || q.sy > CVH + 8 * u) return;
      var foot = q.sy + TH / 2, cols = m.colours || ['#ff4fb0', '#fff01e', '#2f8cff'], fade = m.fade == null ? 0.36 : m.fade, dust = m.dust || '#cdb99a';
      (LM.at || (LM.at = [])).push([Math.round(q.sx), Math.round(foot), Math.round(n * gap), Math.round(7 * u)]);   /* __NO_STONE_ON_A_NAME__: where its stones stand, for the gate */
      var lime = night ? '#4a463f' : '#9d958a';   /* the grey limestone where the paint has gone */
      /* the shadow on the sand, the sun high and to the left (the land's own north-west sun) */
      g.fillStyle = night ? 'rgba(6,5,4,0.35)' : 'rgba(30,22,14,0.30)';
      g.beginPath(); g.ellipse(q.sx + 2.5 * u, foot + 0.5 * u, (n * gap) / 2 + 2.5 * u, 2.4 * u, -0.22, 0, 7); g.fill();
      /* one stone: a lumpy outline from ten radii (a real boulder, not a disc), resting flatter top and bottom */
      function stoneAt(cx, cy, rw, rh, seed){
        var pts = [];
        for (var i = 0; i < 10; i++) {
          var a = i / 10 * Math.PI * 2, j = 0.86 + lmHash(seed * 10 + i) * 0.22, flat = Math.abs(Math.sin(a)) > 0.8 ? 0.93 : 1;
          pts.push([cx + Math.cos(a) * rw * j, cy + Math.sin(a) * rh * j * flat]);
        }
        g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
        for (var t = 0; t < 10; t++) { var a2 = pts[t], b2 = pts[(t + 1) % 10]; g.quadraticCurveTo(a2[0], a2[1], (a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2); }
        g.closePath();
      }
      var k = 0, top = foot;
      for (var s = 0; s < n; s++) {
        /* the seven stand in a loose line across the iso ground, the back ones higher on the glass */
        var bx = q.sx + (s - (n - 1) / 2) * gap, by = foot - (s - (n - 1) / 2) * gap * 0.24 + (lmHash(s + 91) - 0.5) * u * 1.5, y = by;
        for (var b = 0; b < stacks[s]; b++, k++) {
          /* a chunky stone, nearly as tall as it is wide (the real ones are about 2 to 3 m), the upper ones a little smaller */
          var rw = (0.95 + lmHash(k + 7) * 0.4) * u * (1 - b * 0.05), rh = (0.78 + lmHash(k + 31) * 0.3) * u,
              col = lmMix(cols[Math.floor(lmHash(k + 3) * cols.length)], dust, fade);
          if (night) col = lmShade(col, -0.55);
          var cy2 = y - rh, cx2 = bx + (lmHash(k + 57) - 0.5) * u * 0.6;
          stoneAt(cx2 + 0.12 * u, cy2 + 0.1 * u, rw, rh, k); g.fillStyle = lmShade(col, -0.45); g.fill();   /* the side away from the sun */
          g.save(); stoneAt(cx2, cy2, rw * 0.97, rh * 0.95, k); g.clip();
          g.fillStyle = col; g.fillRect(cx2 - rw * 1.2, cy2 - rh * 1.2, rw * 2.4, rh * 2.4);
          if (lmHash(k + 13) < 0.22) {   /* a striped stone, as some of the real ones are */
            var sc = lmMix(cols[Math.floor(lmHash(k + 77) * cols.length)], dust, fade);
            g.fillStyle = night ? lmShade(sc, -0.55) : sc; g.fillRect(cx2 - rw * 1.2, cy2 - rh * 0.22, rw * 2.4, rh * 0.44);
          }
          g.fillStyle = lmShade(col, -0.3); g.globalAlpha = 0.55;   /* the round of it turning away, right and under */
          g.beginPath(); g.ellipse(cx2 + rw * 0.55, cy2 + rh * 0.35, rw * 0.75, rh * 0.8, 0, 0, 7); g.fill(); g.globalAlpha = 1;
          if (lmHash(k + 41) < 0.55) {   /* where the paint has gone and the grey stone shows (nobody repaints it now) */
            var px2 = cx2 + (lmHash(k + 43) - 0.5) * rw, py2 = cy2 + (lmHash(k + 47) - 0.3) * rh, pr = (0.18 + lmHash(k + 49) * 0.22) * rw;
            stoneAt(px2, py2, pr, pr * 0.6, k + 500); g.fillStyle = lime; g.fill();
          }
          g.fillStyle = lmShade(col, 0.35); g.globalAlpha = 0.7;   /* the sun on its top-left */
          g.beginPath(); g.ellipse(cx2 - rw * 0.35, cy2 - rh * 0.42, rw * 0.32, rh * 0.22, -0.3, 0, 7); g.fill(); g.globalAlpha = 1;
          g.restore();
          stoneAt(cx2, cy2, rw * 0.97, rh * 0.95, k); g.strokeStyle = 'rgba(20,14,10,0.45)'; g.lineWidth = 1; g.stroke();
          y -= rh * 1.78;   /* the next stone sits down into this one */
        }
        top = Math.min(top, y);
      }
      LM.drawn++;
      /* the name, after the stones, never over another name (the map's own list) */
      g.font = 'bold 10px ui-monospace, monospace'; g.textAlign = 'center';
      var tw = g.measureText(m.name).width + 8, tx = Math.round(q.sx - tw / 2), ty = Math.round(top - 8), free = false;
      /* __A_NAME_STAYS_BY_ITS_PLACE__ (SLOP HUNT MAP 12/15, ask row 1226, VAMILY rule 608 'way too much text on screen'): MEASURED from his
         late save at the phone's far stop, about 30 names on the upright glass, and a name nudged up three lines stood 42 px over another
         place (MT CHARLESTON LODGE / RED ROCK / BLUE DIAMOND stacked in a column, each far from its own ground): a name he cannot tie to
         its place. NOW a name may step up ONE line to clear another; if that is taken too, the place stands unnamed (its building and its
         tap stay; the hover card names it). A job's place keeps its name, as before. window.__NAMES_STACK: the old three steps. */
      var ty0 = ty, maxTries = window.__NAMES_STACK ? 4 : 2;
      for (var tries = 0; tries < maxTries && !free; tries++) {
        free = !window.mapNameFree || window.mapNameFree([tx, ty - 10, tw, 13]);
        if (!free) ty -= 14;
      }
      if (free) {
        try { if (window.mapNameTake) window.mapNameTake([tx, ty - 10, tw, 13], m.name, 'place'); } catch(_e){}
        g.fillStyle = 'rgba(14,11,8,0.82)'; g.fillRect(tx, ty - 10, Math.round(tw), 13);
        if (!window.__MAP_BARE) { g.fillStyle = '#e8dcc0'; g.fillText(m.name, Math.round(q.sx), ty); LM.named++; }
      }
    });
    g.restore();
  }
  /* ==== /__SEVEN_MAGIC_MOUNTAINS__ ==== */

  /* ---- what the map says out loud while he is out there ---- */
  R.where = function(){
    if (inCity(city.x, city.y)) return null;
    var p = passAt(city.x, city.y);
    return p === 1 ? 'THE ROAD OUT' : p === 2 ? 'THE HILLS' : 'THE DESERT';
  };

  /* ---- the four numbers, printed beside Battle Brothers' (rule 109c) ---- */
  R.numbers = function(){
    if (!R.ready) return null;
    var base = _mins(Math.floor(om.n / 2), Math.floor(om.n / 2));
    var crossOpen = R.D * base * COST[0], crossRoad = R.D * base * COST[1];
    if (R.real) { var sp = R.land.json.speeds; crossOpen = R.D * sp.open.minutesPerCell * CLOCK_PER_MARCH; crossRoad = R.D * sp.paved.minutesPerCell * CLOCK_PER_MARCH; }
    var vb = (typeof ctBases === 'function' && ctBases()) ? Object.keys(ctBases()).length : 0;
    var zb = zoomBounds();
    return {
      tilesAcross: R.D, tiles: R.D * R.D, bbTilesAcross: 140, bbTiles: 19600,
      daysAcrossOpen: +(crossOpen / 1440).toFixed(1), daysAcrossRoad: +(crossRoad / 1440).toFixed(1), bbDaysAcross: [2, 4], bbDaysAcrossSource: 'players\' reports, no official figure (EYES 10/17, records/BOHEMIA_EYES_THE_MAPS_FOUR_NUMBERS_OURS_BESIDE_BATTLE_BROTHERS_10_17_26.md)',
      realLand: R.real, metresPerBlock: R.metresPerBlock, kmAcross: Math.round(R.D * R.metresPerBlock / 100) / 10,
      realCrossings: R.real && R.land.numbers ? (R.land.numbers().daysAcross || null) : null,
      settlements: vb + R.places.length, regionPlaces: R.places.length, bbSettlements: 17,
      zoomFar: +zb[0].toFixed(3), zoomNear: +zb[1].toFixed(2),
      farShowsBlocksAcross: Math.round(CVW / (TW0 * zb[0])), nearShowsBlocksAcross: +(CVW / (TW0 * zb[1])).toFixed(1)
    };
  };
})();
