// BOHEMIA DISTRICT LOOK -- WHOSE STREETS THEY ARE, WHETHER THEY STILL HAVE POWER, AND WHAT A PLACE'S MONEY LOOKS LIKE (WORLD 17, 11/27/26)
//
// VAMILY rule 485(a) (Paolo 11/26: 'Lets go cyberpunk vibes but their world has a running economy vibes!'): 'every district reads who
// lives there and why without a word (the money it has or lost, whose streets they are ...), the dead Strip and the half-built luxury
// the money walked away from beside the blocks that still have power, each gang's streets carrying its look and its code (COLOUR IS
// TERRITORY, the runway law)'. Rule 485(b), ECONOMY FOUR's calls (records/BOHEMIA_ECONOMY_FOUR_A_PLACE_EARNS_OR_GOES_DARK_11_27_26.md
// s5): 'a broke town and a well-off one can LOOK it (the verdict is on the town's S.wealth: broke, getting_by, well_off)'.
// Rule 495(b): ONE THING, ONE PLACE. This is the one module the map's painter asks how a block looks for who holds it, whether it has
// power, and what its place can pay for. The painter (vbCityCore in slices/BOHEMIA_CITY_WORLD.html) calls it; it carries no copy.
// Record: records/BOHEMIA_WORLD_17_WHOSE_STREETS_AND_WHAT_THE_MONEY_LOOKS_LIKE_11_27_26.md. Gate: gates/whose_streets_gate.js.
//
// WHAT IT PAINTS (nothing new stands up, no icon, no word: the same texels the painter already paints, read off facts it already has):
//   1. WHOSE STREETS. A block on a wire a faction runs (engine/bohemia_powergrid.js: every live circuit is OWNED, 'light = territory';
//      POWER.at(x, y).faction, the Network's lit grid included) carries that faction's tags along the foot of its walls, in the
//      faction's own colour as the map already draws it (mapFactionColour, the banners off his wardrobe). A neighbourhood's own lights
//      and a lone panel are nobody's, so they carry nothing. At night, where that wire still has power, its neon and its casino floors
//      glow in that colour (a saturated faction; a drab one keeps the street's own light, its drabness is its statement).
//   2. THE BLOCKS THAT STILL HAVE POWER (moved here from WORLD 15's 11/27 painter lines, pixel for pixel): by day a casino or a tower
//      on a block with no power reads dead (its gold and neon dull dust, its windows black, its walls grimed).
//   3. WHAT THE PLACE CAN PAY FOR (ECONOMY FOUR's verdict, engine/bohemia_place_book.js, handed in per town): a BROKE town's windows are
//      boarded, its roofs and tarps gone to dust, a third of its floors lit at night; a town GETTING BY is as it was; a WELL-OFF town
//      is putting panels on its roofs (the reclaimed look the valley's rebuilt blocks already wear) and lights more floors.
//
// THE PAGE HALF (pure, no DOM): palette(), markOf(), wealthOf(). THE PAINTER HALF: vbDistrictDay and vbDistrictLit, self-contained
// (they call nothing but each other and the painter's own vbHash), handed to the painter's worker as source (WORKER).
// node: require('./bohemia_district_look.js')
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');

  function hexRgb(h) {
    var s = String(h || '').replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(s)) return null;
    return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
  }
  /* HSV: the tag keeps the faction's own colour; a light is that hue at full value (a lamp is not a garment) */
  function hsv(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, hh = 0;
    if (d > 0) hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(hh * 60 + 360) % 360, mx > 0 ? d / mx : 0, mx];
  }
  function rgbOf(h, s, v) {
    var c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c, r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }
  /* a faction is DRAB when its colour carries under this much saturation (COLOUR IS TERRITORY test 2: drab is legal when drabness
     is the statement); a drab faction's tags are its own grey, its light is the street's */
  var DRAB = 0.22;

  /* THE PAINTER'S MARKS, one per faction, index 0 none. names: the factions in the map's own order; colourOf(name): its hex (the
     map's mapFactionColour). Returns { names, tag: [null, rgb...], light: [null, rgb | null...], key } */
  var PAL_CACHE = {};
  function palette(names, colourOf) {
    var ns = (names || []).slice(), cols = ns.map(function (n) { try { return colourOf ? colourOf(n) : null; } catch (_e) { return null; } });
    var key = ns.map(function (n, i) { return n + '=' + (cols[i] || ''); }).join(';');
    if (PAL_CACHE[key]) return PAL_CACHE[key];
    var tag = [null], light = [null], drab = [false];
    for (var i = 0; i < ns.length; i++) {
      var c = hexRgb(cols[i]);
      if (!c) { tag.push(null); light.push(null); drab.push(false); continue; }
      var q = hsv(c), dr = q[1] < DRAB;
      tag.push(c);
      light.push(dr ? null : rgbOf(q[0], Math.min(0.85, Math.max(0.6, q[1])), 0.96));
      drab.push(dr);
    }
    var out = { names: ns, tag: tag, light: light, drab: drab, key: 'd1:' + hash(key) };
    PAL_CACHE[key] = out;
    return out;
  }
  function hash(s) { var h = 2166136261 >>> 0; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); }

  /* WHOSE STREET A BLOCK IS, as the palette's index: the faction that runs its wire (POWER.at's faction: a faction's own circuit, or
     the Network's lit grid), else, on a wire that is lit or was lit and lost, the faction whose ground it runs under (the same answer
     ECONOMY FOUR's book gives: that faction keeps it lit, collects there, and loses it when it cannot feed its men); 0 for a wire that
     was never lit on nobody's ground, or ground no wire runs down */
  function markOf(pal, cell) {
    if (!pal || !cell || !(cell.id >= 0)) return 0;
    var who = cell.faction || ((cell.live || cell.doused) ? cell.ground : null);
    if (!who) return 0;
    var f = String(who).toUpperCase();
    for (var i = 0; i < pal.names.length; i++) if (String(pal.names[i]).toUpperCase() === f) return pal.tag[i + 1] ? i + 1 : 0;
    return 0;
  }

  /* THE VALLEY'S TWO GRIDS FOR THE PAINTER, one pass (n x n blocks):
       live: WHETHER A BLOCK HAS POWER. MEASURED (the demo, 11/27): the grid's wires run only down the roads (arterials, the Strip's
         boulevard, the freeway), so the painter read every building as unpowered: by day every casino and tower in the valley was
         dulled dead (WORLD 15's dead Strip had nothing to stand beside) and at night not one tower window was lit. A feeder feeds the
         buildings along its street: a building has power when a street it faces (not the freeway: its lamps are its own) carries a
         live wire; a wire's own block, when its circuit is live.
       turf: WHOSE STREET IT IS (markOf), and a building is its street's: the mark of the lit street it faces, else of any marked
         street it faces (N, E, S, W, the same answer every time).
       own (WORLD 19, 11/30): 1 where that mark is the wire's OWN faction's (a faction's circuit, the Network's grid), 0 where it is only
         the ground a neighbourhood's wire runs under: a gang's block, as the time of night reads it.
     cellAt(x, y): the grid's answer (POWER.at); streetAt(x, y): a street a building can face; deadAt(x, y) (optional): a block that
     cannot take power whatever its street carries (a burned shell, a frame the money left: WORLD 15's 'never powered'). Returns { live, turf, n } */
  function grids(pal, n, cellAt, streetAt, deadAt) {
    var N = n | 0, live = new Uint8Array(N * N), turf = new Uint8Array(N * N), st = new Uint8Array(N * N), lit0 = new Uint8Array(N * N), own = new Uint8Array(N * N);
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var k = y * N + x, c = null; try { c = cellAt(x, y); } catch (_e) { c = null; }
      lit0[k] = c && c.live ? 1 : 0; turf[k] = pal ? markOf(pal, c) : 0;
      own[k] = turf[k] && c && c.faction ? 1 : 0;   /* the mark is the wire's own faction's (its circuit), not only the ground it runs under */
      try { st[k] = streetAt(x, y) ? 1 : 0; } catch (_e) { st[k] = 0; }
    }
    var D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    for (var y2 = 0; y2 < N; y2++) for (var x2 = 0; x2 < N; x2++) {
      var k2 = y2 * N + x2; live[k2] = lit0[k2];
      if (st[k2] || lit0[k2]) continue;
      var litMark = 0, anyMark = 0, litOwn = 0, anyOwn = 0;
      for (var i = 0; i < 4; i++) { var nx = x2 + D[i][0], ny = y2 + D[i][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        var q = ny * N + nx; if (!st[q]) continue;
        if (lit0[q]) { live[k2] = 1; if (!litMark && turf[q]) { litMark = turf[q]; litOwn = own[q]; } }
        if (!anyMark && turf[q]) { anyMark = turf[q]; anyOwn = own[q]; } }
      if (!turf[k2]) { turf[k2] = litMark || anyMark; own[k2] = litMark ? litOwn : anyOwn; }
    }
    if (deadAt) for (var k3 = 0; k3 < N * N; k3++) { var dx3 = k3 % N, dy3 = (k3 / N) | 0; try { if (live[k3] && !st[k3] && !lit0[k3] && deadAt(dx3, dy3)) live[k3] = 0; } catch (_e) {} }   /* a building only: a street keeps its own lamps as it always did */
    return { live: live, turf: turf, own: own, n: N };
  }

  /* WHAT A PLACE CAN PAY FOR, as the painter reads it: 0 broke, 1 getting by (or no verdict yet: as it always looked), 2 well off.
     w: the town's verdict ({ verdict }) or the verdict word itself */
  function wealthOf(w) {
    var v = w && typeof w === 'object' ? w.verdict : w;
    return v === 'broke' ? 0 : v === 'well_off' ? 2 : 1;
  }

  /* WHO LIVES THERE, a block at a time, from the one census (engine/bohemia_population.js, Paolo 7/29: about 300 people in all the
     valley, 'some clusters, some no mans lands, some random spread'): 3 a settlement (a cluster's neighbourhood), 2 a few houses
     with people (spread), 1 one household (a loner), 0 nobody. nbOf(x, y) -> the census's neighbourhood [nx, ny]; zoneAt(x, y) and
     headsAt(x, y) are the census's own answers (asked once a neighbourhood). The census has always known; the map never showed it:
     by day every house looked the same and at night every house on a lit street burned, the empty ones too. */
  function occupancy(n, nbOf, zoneAt, headsAt) {
    var N = n | 0, occ = new Uint8Array(N * N), memo = {};
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var nb = null; try { nb = nbOf(x, y); } catch (_e) { nb = null; } if (!nb) continue;
      var key = nb[0] + ',' + nb[1], m = memo[key];
      if (m === undefined) { var z = null, hd = 0; try { z = zoneAt(x, y); hd = z && z !== 'empty' ? (headsAt(x, y) | 0) : 0; } catch (_e) { z = null; }
        m = memo[key] = !hd ? 0 : z === 'cluster' ? 3 : z === 'spread' ? 2 : 1; }
      occ[y * N + x] = m;
    }
    return occ;
  }

  /* ---- THE PAINTER HALF (runs in the painter's worker as source: self-contained) ----
     One texel's daylight colour. b: the colour the painter has so far; K: 1 casino, 2 tower, 3 a house or a roof, 4 a town's own box;
     neon / win: the texel is the block's neon or its window; top / roof: a top face, and one that stands a storey up; lift: texels
     above the ground; Q: the painter's scale (texels a twelfth of a block); lit: the block has power; ws: the valley's state of the
     block (0 none, 1 burned, 2 looted, 3 rebuilt, 4 a frame the money left); tag: the faction's tag colour or null; wl: the town's
     money (0 broke, 1 getting by, 2 well off; -1 not a town); u, v: the texel's ground coordinates in the valley; sd: the painter's
     seed; dust: the painter's dust grey; occ: who lives in this house (0 nobody .. 3 a settlement; -1 not a house or not known); yard:
     the texel is a house lot's own ground; pool: the texel is an estate's swimming pool */
  function vbDistrictDay(b, K, neon, win, top, roof, lift, Q, lit, ws, tag, wl, u, v, sd, dust, occ, yard, pool, hold, bk, hq) {
    /* THE DEAD STRIP BY DAY (WORLD 15, 11/27, moved here as it was): a casino or a tower on a block with no power, the valley's state
       not on it, reads dead in daylight */
    if (!ws && !lit && (K === 1 || K === 2)) {
      if (neon || (top && K === 1)) { var k1 = 0.62; return [(b[0] * (1 - k1) + dust * k1) * 0.78, (b[1] * (1 - k1) + dust * k1) * 0.76, (b[2] * (1 - k1) + dust * k1) * 0.74]; }
      if (win) return [b[0] * 0.18 + 24, b[1] * 0.18 + 23, b[2] * 0.18 + 22];
      var k2 = 0.2; b = [(b[0] * (1 - k2) + dust * k2) * 0.84, (b[1] * (1 - k2) + dust * k2) * 0.83, (b[2] * (1 - k2) + dust * k2) * 0.82];
    }
    /* THE HOLDER'S COLOUR IS ON ITS BUILDINGS (CITY ONE 12/12/26, VAMILY rule 622(c), COLOUR IS TERRITORY in its new form; Paolo 12/12:
       'I'd rather just see buildings with that settlement's color on them pretty much'). The border lines are gone; whose ground a block
       is (hold: the holder's colour, bk: this building's one roll, 0 to 1, hq: its height) shows on its buildings: a third of the houses
       and half of everything bigger wear the holder's paint on the roof (a painted roof, a tarp, a sheet), and a tower or a casino hangs
       its banner down a face; worn quiet in the tape's palette (a fifth of the way to grey, rule 597(f)), never on a burned shell or a
       frame the money left. One roll a building, so a building is the holder's whole or not at all, never a speckle. */
    if (hold && bk >= 0 && K >= 1 && K <= 3 && ws !== 1 && ws !== 4 && bk < (K === 3 ? 0.34 : 0.5)) {
      var hL = hold[0] * 0.3 + hold[1] * 0.59 + hold[2] * 0.11, hm = [(hL + (hold[0] - hL) * 0.8) * 0.94, (hL + (hold[1] - hL) * 0.8) * 0.94, (hL + (hold[2] - hL) * 0.8) * 0.94];
      if (top && roof) return [b[0] * 0.3 + hm[0] * 0.7, b[1] * 0.3 + hm[1] * 0.7, b[2] * 0.3 + hm[2] * 0.7];
      if (!top && K <= 2 && hq > 0 && lift > hq * 0.42 && lift < hq - Q * 0.5 && ((((u + v) / Q) % 6) + 6) % 6 < 1.3) return [b[0] * 0.2 + hm[0] * 0.8, b[1] * 0.2 + hm[1] * 0.8, b[2] * 0.2 + hm[2] * 0.8];
    }
    /* WHOSE STREETS: the faction's tags along the foot of the walls on its blocks, in dashes two storeys of paint high at most; not on
       a burned block or a frame (nobody tags char or bare rebar) */
    if (tag && K >= 1 && K <= 3 && !top && lift >= 1 && lift <= 2 * Q && ws !== 1 && ws !== 4) {
      var seg = (((u + v * 3) / (2 * Q)) | 0), hs = (Math.imul(seg ^ 0x2c1b3c6d, 0x297a2d39) ^ (sd | 0)) >>> 0;
      if ((hs & 7) < 4 && !(lift > Q && ((hs >>> 3) & 3) === 0) && vbHash(u, v + lift * 5, (sd | 0) + 43) < 0.82)   /* sprayed: a few texels of wall show through */
        return [b[0] * 0.28 + tag[0] * 0.72, b[1] * 0.28 + tag[1] * 0.72, b[2] * 0.28 + tag[2] * 0.72];
    }
    /* and its colour, faded, on a share of the roofs along its street (tarps, tanks, a sheet over a hole): the way every town already
       wears its own (EVERY TOWN ITS OWN), and the one face of a building the map always shows */
    if (tag && !hold && K >= 1 && K <= 3 && roof && ws !== 1 && ws !== 4) {   /* (a held block's roofs are its holder's, above) */
      var hr = (Math.imul(((u / (3 * Q)) | 0) ^ 0x51ed27, 0x2c1b3c6d) ^ Math.imul((v / (3 * Q)) | 0, 0x297a2d39) ^ (sd | 0)) >>> 0;
      if (hr % 100 < 14) return [b[0] * 0.45 + tag[0] * 0.55, b[1] * 0.45 + tag[1] * 0.55, b[2] * 0.45 + tag[2] * 0.55];
    }
    /* WHO LIVES THERE: a house with people in it shows it from above (Paolo 7/29: 'turn parks and their houses into farms'): a tarp
       over the roof where it leaks, water barrels, and the yard dug into rows (dark turned dirt and pale furrows, never green: rule
       341, no water for a lawn); a settlement's yards nearly all dug, a lone household's one in four; an empty house is left as it is */
    /* WHY THEY LIVE THERE (11/29): the census only seats a settlement where there is power or water (bohemia_population.js zoneAt), and an
       estate's pool is the water: where people live it is kept full, their tank (dark water, the light on it now and then); where
       nobody lives it is dry, cracked, the dirt blown into its deep end (it was one wet in five at random, people or none) */
    if (pool && K === 3 && occ >= 0 && ws !== 1 && ws !== 4) {
      var hp = vbHash(u, v, (sd | 0) + 79);
      if (occ > 0) return hp < 0.12 ? [98, 118, 132] : [56, 74, 90];
      return hp < 0.2 ? [110, 104, 96] : [158, 154, 146];
    }
    if (occ > 0 && K === 3 && ws !== 1 && ws !== 4) {
      if (roof) { var ht = (Math.imul(((u / (3 * Q)) | 0) ^ 0x6b43a9b5, 0x2c1b3c6d) ^ Math.imul((v / (3 * Q)) | 0, 0x1b873593) ^ ((sd | 0) + 61)) >>> 0;
        if (ht % 100 < 12) return (ht >>> 8) & 1 ? [80, 104, 130] : [122, 98, 72]; }   /* a tarp: faded blue or brown */
      if (yard) { var hy = (Math.imul(((u / (4 * Q)) | 0) ^ 0x3c6ef372, 0x2c1b3c6d) ^ Math.imul((v / (4 * Q)) | 0, 0x297a2d39) ^ ((sd | 0) + 67)) >>> 0;
        if (hy % 100 < (occ === 3 ? 70 : occ === 2 ? 40 : 25)) return (((v / Q) | 0) % 2) ? [94, 76, 58] : [138, 116, 88]; }   /* the yard dug into rows */
    }
    /* WHAT THE PLACE CAN PAY FOR, on a town's own box */
    if (K === 4 && wl === 0) {
      var hb = vbHash(u, v + lift * 7, (sd | 0) + 41);
      if (!top && lift > 1 && (lift % 2) === 1 && hb < 0.45) return hb < 0.3 ? [100, 80, 58] : [82, 66, 50];   /* a boarded window: weathered plywood, never a warm light */
      if (top) {
        if (roof) { var hh = vbHash((u / Q) | 0, (v / Q) | 0, (sd | 0) + 47);
          if (hh < 0.13) return [34, 30, 28];   /* a hole where the roof went */
          if (hh < 0.21) return [96, 98, 100]; }   /* a sheet of tin weighed down over one */
        var kt = roof ? 0.42 : 0.18, L = b[0] * 0.3 + b[1] * 0.59 + b[2] * 0.11;   /* dust on the roofs, the colour gone out of its tarps */
        return [(b[0] * 0.5 + L * 0.5) * (1 - kt) + 150 * kt, (b[1] * 0.5 + L * 0.5) * (1 - kt) + 140 * kt, (b[2] * 0.5 + L * 0.5) * (1 - kt) + 122 * kt]; }
      return [(b[0] * 0.78 + dust * 0.22) * 0.9, (b[1] * 0.78 + dust * 0.22) * 0.9, (b[2] * 0.78 + dust * 0.22) * 0.9];   /* the walls grimed */
    }
    if (K === 4 && wl === 2) {
      if (roof && (((u >> 1) + (v >> 2)) % 2) === 0) { var pu = ((u >> 1) + v) % 4; return pu === 0 ? [132, 172, 200] : pu === 3 ? [46, 80, 122] : [64, 104, 146]; }   /* panels going up on the roofs */
      if (!top) return [Math.min(255, b[0] * 1.06), Math.min(255, b[1] * 1.06), Math.min(255, b[2] * 1.06)];   /* the walls kept */
    }
    return b;
  }
  /* WHICH HOUSE LIGHTS AT NIGHT: 0 dark, 1 its own lamps (the grid's power), 2 a fire (a stove, a candle, a barrel: people and no
     power). occ: who lives there (-1 not known: as it always was, its lamps when it has power); fed: its street carries power; u, v,
     Q, sd: the texel, the painter's scale and seed (one roll a house lot, so a house is lit or dark whole). An empty house burns
     nothing, whatever its street carries: the light on the map is people. */
  function vbDistrictLight(occ, fed, u, v, Q, sd) {
    if (occ < 0) return fed ? 1 : 0;
    if (!occ) return 0;
    if (fed) return 1;
    var hf = (Math.imul(((u / (3 * Q)) | 0) ^ 0x7f4a7c15, 0x2c1b3c6d) ^ Math.imul((v / (3 * Q)) | 0, 0x297a2d39) ^ ((sd | 0) + 71)) >>> 0;
    return (hf % 100) < (occ === 3 ? 55 : occ === 2 ? 35 : 25) ? 2 : 0;
  }
  /* the share of a town's tall floors lit at night where it has power, by its money (getting by: the 0.3 it always had) */
  function vbDistrictLit(wl) { return wl === 0 ? 0.12 : wl === 2 ? 0.55 : 0.3; }

  /* ---- THE TIME OF NIGHT (WORLD 19, 11/30; WORLD 17's NEXT: 'lit at dusk, most houses dark past one in the morning, the gangs' blocks
     and the Strip on all night, the fires last longest'). A home's light has hours. Everything else the painter lights (a street's
     lamps, the Strip's neon and casino floors, a tower's floors, a town's own fires, a rebuilt block's panels, the embers in the char)
     is left on all night, as it was. REALISM FIRST (records/BOHEMIA_WORLD_19_THE_TIME_OF_NIGHT_11_30_26.md s2): a lamp costs a battery,
     and batteries are the money, so a house on the grid lights at dusk and goes to bed early (half by about half past ten, nearly nine
     in ten by one); a house on a faction's wire keeps late hours (the light is theirs, and so is the show of it); a fire is not put out
     but BANKED, covered with its ash to keep the coals till morning (the old curfew, couvre-feu: cover the fire), so it burns low through
     the small hours and is stoked up again before dawn; a few lamps come back on before six (the early risers).
     Times are four-minute steps from dusk (18:00 is 0, 06:00 is 180). Packed on | bank << 8 | off << 16 | wake << 24, 255 'never'.
     kind 1 its lamps, 2 a fire; mk the faction mark of its street (0 nobody); hx, hy the home's cell on the VALLEY's own grid (four a
     block a side, so the far painting and the close tiles roll the same home the same way); sd the painter's seed. */
  function vbDistrictHours(kind, mk, hx, hy, sd) {
    var s = sd | 0, h1 = vbHash(hx, hy, s + 89), h2 = vbHash(hx + 7, hy, s + 97), h3 = vbHash(hx, hy + 5, s + 101), h4 = vbHash(hx + 3, hy + 11, s + 103);
    var on, bank = 255, off = 255, wake = 255;
    if (kind === 2) {
      on = (h1 * 11) | 0;                                                     /* lit for the cooking before it is dark: 18:00 to 18:40 */
      bank = mk ? 90 + ((h3 * 60) | 0) : 38 + ((Math.pow(h3, 1.2) * 62) | 0);  /* banked at bedtime, 20:30 to 00:40 (a faction's block: midnight to 04:00) */
      if (h2 < 0.45) off = Math.max(bank + 8, 105 + ((h4 * 70) | 0));          /* nearly half go out between 01:00 and 05:40; the rest glow till dawn */
      if (vbHash(hx, hy + 13, s + 107) < 0.3) wake = 158 + ((h1 * 15) | 0);    /* stoked again from 04:30 */
    } else {
      on = (h1 * 21) | 0;                                                     /* the lamps come on through the first hour of dark: 18:00 to 19:20 */
      if (mk) { if (h2 >= 0.35) off = 90 + ((h3 * 68) | 0); }                /* a faction's street: bed from midnight to half past four, a third up till dawn */
      else if (h2 >= 0.06) off = 38 + ((Math.pow(h3, 1.3) * 75) | 0);       /* the grid's houses: bed from 20:30 to 01:30, one in sixteen up all night */
      if (off !== 255 && vbHash(hx, hy + 17, s + 109) < 0.12) wake = 158 + ((h4 * 19) | 0);   /* the early risers: 04:30 to 05:45 */
    }
    if (off !== 255 && off <= on) off = on + 1;
    if (bank !== 255 && off !== 255 && bank >= off) bank = 255;
    if (wake !== 255 && off !== 255 && wake <= off) wake = 255;
    return ((on & 255) | ((bank & 255) << 8) | ((off & 255) << 16) | ((wake & 255) << 24)) >>> 0;
  }
  /* the home lights the painter wrote, grouped by home and run-length coded: ti the texel indices (row * P + column, each once), tk each
     one's home key (its cell and its hours), ts its hours, P the picture's width, L the lights bytes. Returns { n homes, sch hours a
     home, rs a home's first run (n + 1), ri a run's first texel, rl its length (same row, same colour) } */
  function vbDistrictHomes(ti, tk, ts, P, L) {
    var m = ti.length, ids = new Map(), hs = [], cnt = [], hid = new Int32Array(m);
    for (var i = 0; i < m; i++) { var h = ids.get(tk[i]); if (h === undefined) { h = hs.length; ids.set(tk[i], h); hs.push(ts[i]); cnt.push(0); } hid[i] = h; cnt[h]++; }
    var n = hs.length, st = new Uint32Array(n + 1);
    for (var a = 0; a < n; a++) st[a + 1] = st[a] + cnt[a];
    var fill = st.slice(0, n), flat = new Uint32Array(m);
    for (var j = 0; j < m; j++) flat[fill[hid[j]]++] = ti[j];
    var ri = [], rl = [], rs = new Uint32Array(n + 1);
    for (var b = 0; b < n; b++) {
      var seg = flat.subarray(st[b], st[b + 1]); seg.sort(); rs[b] = ri.length;
      for (var k = 0; k < seg.length; k++) {
        var t = seg[k], q = ri.length - 1, o1 = t * 4, o0 = o1 - 4;
        if (q >= rs[b] && ri[q] + rl[q] === t && (t % P) !== 0 && rl[q] < 65535 && L[o0] === L[o1] && L[o0 + 1] === L[o1 + 1] && L[o0 + 2] === L[o1 + 2] && L[o0 + 3] === L[o1 + 3]) rl[q]++;
        else { ri.push(t); rl.push(1); }
      }
    }
    rs[n] = ri.length;
    return { n: n, sch: Uint32Array.from(hs), rs: rs, ri: Uint32Array.from(ri), rl: Uint16Array.from(rl) };
  }

  /* ---- THE TIME OF NIGHT, THE PAGE HALF: the one lights picture is edited in place, a home's runs cleared when it goes dark and put
     back when it lights, a few hundred runs a frame (a second whole lights layer would be 23 MB on a 2,400-texel painting: PLUMBER 10's
     iPhone count stood at 269 MB of canvas against 256, so the hours ride on a list of a few hundred KB instead) ---- */
  var LOW = 0.3;   /* a banked fire: its coals under the ash, under a third of the flame's light */
  /* the hour as four-minute steps from dusk; min: the map clock's minute of the day */
  function nightStep(min) { var m = (((+min || 0) - 1080) % 1440 + 1440) % 1440; return (m / 4) | 0; }
  /* what a home shows at step nm: 0 dark, 1 lit, 2 banked low */
  function hoursWant(s, nm) {
    var on = s & 255, bank = (s >>> 8) & 255, off = (s >>> 16) & 255, wake = (s >>> 24) & 255;
    if (wake !== 255 && nm >= wake) return 1;
    if (nm < on) return 0;
    if (off !== 255 && nm >= off) return 0;
    if (bank !== 255 && nm >= bank) return 2;
    return 1;
  }
  /* a picture's homes, ready to edit: L the lights bytes as painted (P wide), H the painter's homes, crop [x0, y0, w, h] the part kept
     (a close tile keeps only its own blocks), or null for the whole picture. Every home starts as painted: lit */
  function nightStore(L, P, H, crop) {
    if (!H || !H.n || !L) return null;
    var x0 = crop ? crop[0] : 0, y0 = crop ? crop[1] : 0, cw = crop ? crop[2] : P, ch = crop ? crop[3] : P;
    var R = H.ri.length, rx = new Uint16Array(R), ry = new Uint16Array(R), rw = new Uint16Array(R), rc = new Uint32Array(R), rs = new Uint32Array(H.n + 1), k = 0;
    for (var h = 0; h < H.n; h++) {
      rs[h] = k;
      for (var r = H.rs[h]; r < H.rs[h + 1]; r++) {
        var t = H.ri[r], x = (t % P) - x0, y = ((t / P) | 0) - y0, w = H.rl[r];
        if (y < 0 || y >= ch) continue;
        if (x < 0) { w += x; x = 0; }
        if (x + w > cw) w = cw - x;
        if (w <= 0) continue;
        var o = ((y + y0) * P + x + x0) * 4;
        rx[k] = x; ry[k] = y; rw[k] = w; rc[k] = ((L[o] << 24) | (L[o + 1] << 16) | (L[o + 2] << 8) | L[o + 3]) >>> 0; k++;
      }
    }
    rs[H.n] = k;
    var st = new Uint8Array(H.n); st.fill(1);
    return { n: H.n, sch: H.sch, rs: rs, rx: rx.slice(0, k), ry: ry.slice(0, k), rw: rw.slice(0, k), rc: rc.slice(0, k), w: cw, st: st, nm: -1, pend: [], pi: 0, cc: {},
             bytes: k * 10 + H.n * 9, runs: k, ops: 0 };
  }
  /* the hour laid straight into the bytes, before they become a picture (a close tile's lights wait as bytes until night asks) */
  function nightBytes(S, B, nm) {
    if (!S || !B) return 0;
    var did = 0;
    for (var h = 0; h < S.n; h++) {
      var w = hoursWant(S.sch[h], nm); if (w === S.st[h]) continue;
      for (var r = S.rs[h]; r < S.rs[h + 1]; r++) {
        var c = S.rc[r], a = w === 0 ? 0 : w === 2 ? Math.round((c & 255) * LOW) : (c & 255);
        for (var x = S.rx[r], o = (S.ry[r] * S.w + x) * 4, e = o + S.rw[r] * 4; o < e; o += 4) { B[o] = c >>> 24; B[o + 1] = (c >>> 16) & 255; B[o + 2] = (c >>> 8) & 255; B[o + 3] = a; }
        did++;
      }
      S.st[h] = w;
    }
    S.nm = nm; S.pend.length = 0; S.pi = 0;
    return did;
  }
  /* the hour on a picture already made: the homes whose light differs from the hour change, at most `budget` runs this call; returns
     the runs changed (the rest wait for the next frame, so a jump of hours never stalls a frame) */
  function nightApply(S, ctx, nm, budget) {
    if (!S || !ctx) return 0;
    if (nm !== S.nm) { S.nm = nm; S.pend.length = 0; S.pi = 0; for (var h = 0; h < S.n; h++) if (hoursWant(S.sch[h], nm) !== S.st[h]) S.pend.push(h); }
    var used = 0, lim = budget > 0 ? budget : 1e9;
    while (S.pi < S.pend.length && used < lim) {
      var hh = S.pend[S.pi++], w = hoursWant(S.sch[hh], nm);
      for (var r = S.rs[hh]; r < S.rs[hh + 1]; r++) {
        ctx.clearRect(S.rx[r], S.ry[r], S.rw[r], 1);
        if (w) { var c = S.rc[r], kk = c + ':' + w, f = S.cc[kk];
          if (!f) f = S.cc[kk] = 'rgba(' + (c >>> 24) + ',' + ((c >>> 16) & 255) + ',' + ((c >>> 8) & 255) + ',' + (((c & 255) / 255) * (w === 2 ? LOW : 1)).toFixed(3) + ')';
          ctx.fillStyle = f; ctx.fillRect(S.rx[r], S.ry[r], S.rw[r], 1); }
        used++;
      }
      S.st[hh] = w;
    }
    S.ops += used;
    return used;
  }
  /* how many homes show at step nm: [dark, lit, low] (the gate's and the record's count) */
  function nightCount(S, nm) { var c = [0, 0, 0]; if (S) for (var h = 0; h < S.n; h++) c[hoursWant(S.sch[h], nm)]++; return c; }

  var API = { palette: palette, markOf: markOf, grids: grids, occupancy: occupancy, wealthOf: wealthOf, day: vbDistrictDay, lit: vbDistrictLit, light: vbDistrictLight,
              hours: vbDistrictHours, homes: vbDistrictHomes, nightStep: nightStep, want: hoursWant, nightStore: nightStore, nightBytes: nightBytes,
              nightApply: nightApply, nightCount: nightCount, LOW: LOW,
              WORKER: [vbDistrictDay, vbDistrictLit, vbDistrictLight, vbDistrictHours, vbDistrictHomes], DRAB: DRAB };
  if (HASREQ) module.exports = API;
  root.BohemiaDistrictLook = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
