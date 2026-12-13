/* ==== __HIS_GROUND_DRESSED__ (BOSSES TEN 12/13, VAMILY rule 638 (a)(d)(e); Paolo 12/13: 'even when I fight the boss, bro, like their
   map tiles, it's not even like a semi-customized version of the combat map we already have. It's just the same. Like for the tap, for
   the cook, for any of the rest of the bosses... Not even a fucking little bit would go a long way'; then 'Each boss doesn't need its own
   fight map. Just even some customization to the maps already... maybe once in a blue moon, you'll see some similar map from an old boss
   after you kill the boss... not before you kill the boss, only after'; records/BOHEMIA_BOSSES_TEN_HIS_GROUND_DRESSED_12_13_26.md).
   MEASURED BEFORE (tools/bohemia_bosses_ten_shots.js, the demo upright, records/target/bosses_ten/before_*): THE POT's fight was dealt
   'suburb + lots + main' (82 pieces: walls, sheds, dead cars, rubble, two pumps) and THE TAP's 'strip + suburb + lots' (80: the same
   cars and walls); not one thing of a kitchen or a pump house on either; his men a column on their start line, like any band.
   NOW the board the fight already deals is DRESSED for him from one data file, records/target/bb/boss_boards.json (a row a boss):
     front  his trade's things in a row across his front, cover for his men (THE POT's serving line: tables, the condiments, a bench)
     back   his place behind his line (THE POT's stoves, the hot case, the cooler; THE TAP's pump, the tower's tank, the manifold)
     high   a raised thing set as high ground (THE TAP's tower legs, THE SURVEYOR's stairs): the tile is high ground, his shooters go up
     fires  his fires, live all night (THE POT's cook fires, THE BURN's barrels); lamps: his side's lamps all live or all dead
     crew   where the lesson plays: who stands up high, who stands back behind the line
   The litter nearest each spot (a dead car, a heap of rubble) is swapped for his thing first, so the board keeps its share of cover;
   an open tile is taken only where no litter is. Every piece is a FINISHED piece of the insides' kits (COOK FIVE's to COOK NINE's art,
   slices/fight_ground/<inside>/): no stand-in, no placeholder, nothing drawn new for this (screen laws 13, 15). A blocking piece never
   stands on either start line and never cuts the board in two (the fight checks the walk and takes it back).
   (e) THE ECHO: after he falls only, an ordinary fight within echo.near blocks of his old place is dealt dressed like his (his things,
   his fires; no crew of his), one fight in echo.one_in (TUNING's shape); the roll is the fight's own cell and day, so a fight that
   is dressed stays dressed if it is fought again; never for a boss who still stands (echoFor reads only the map's fallen list).
   Pure: no window, no DOM; the fight (slices/BOHEMIA_FIGHT.html __HIS_GROUND_DRESSED__) and the map (slices/bohemia_bosses.js) call it,
   gates/his_ground_dressed_gate.js runs it in node. ==== */
(function (root) {
  'use strict';
  function hash(s) { var h = 2166136261 >>> 0; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function rngOf(seed) { var s = (seed >>> 0) || 1; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  var LITTER = /^(car_|rubble_|rock_|litter|cover_car|cover_rubble|cover_tyre|cover_cone|cover_bin|cover_pallet)/;
  var OPEN = { flat: 1, rough: 1, debris: 1 };

  /* the row for a boss (or null) */
  function rowOf(D, n) { var B = D && D.bosses; return B && n && B[n] ? B[n] : null; }

  /* DRESS ONE BOARD. ctx: { w, h, cols [his front, their front], mid, terrain (rows, changed in place), cover (list, changed in
     place), lights (list, changed in place), tm, pxm, pym, def(piece) -> {kind, blocks_move, size [w, h, foot x, foot y]} or null,
     seed (a string: the board's own), row (the boss's row), echo (true: an ordinary fight wearing his things: no crew, no high) }.
     Answers what it did: { n, placed [{piece, tx, ty, zone, swapped}], high [[x, y]], fires, lamps, skipped [{piece, why}] } */
  function dress(ctx) {
    var R = ctx.row, out = { placed: [], high: [], fires: 0, lamps: 0, skipped: [] };
    if (!R || !ctx.terrain || !ctx.cover) return out;
    var W = ctx.w, H = ctx.h, c0 = ctx.cols[0], c1 = ctx.cols[1], mid = Math.round(ctx.mid != null ? ctx.mid : (H - 1) / 2), tm = ctx.tm;
    var rnd = rngOf(hash(ctx.seed + ':' + (R.his || '')));
    var tileOf = function (c) { return { x: c.tx != null ? c.tx : Math.floor(c.x_m / tm), y: c.ty != null ? c.ty : Math.floor(c.y_m / tm) }; };
    var on = {};   /* the cover on each tile, by its index in the list */
    ctx.cover.forEach(function (c, i) { var t = tileOf(c); on[t.y * W + t.x] = i; });
    var used = {};
    var inB = function (x, y) { return x >= 0 && y >= 0 && x < W && y < H; };
    var ground = function (x, y) { return inB(x, y) && !!OPEN[ctx.terrain[y][x]]; };
    /* a tile his thing may stand on: open ground, nothing of his there yet, and no cover but litter */
    var free = function (x, y) {
      if (!ground(x, y) || used[y * W + x]) return false;
      var i = on[y * W + x]; return i == null || LITTER.test(String(ctx.cover[i].piece));
    };
    var place = function (piece, x, y, zone) {
      var d = ctx.def(piece); if (!d || !d.size) { out.skipped.push({ piece: piece, why: 'no finished picture' }); return false; }
      var s = d.size, e = { piece: piece, x_m: Math.round(((x + 0.5) * tm - s[2] / ctx.pxm) * 100) / 100, y_m: Math.round(((y + 0.85) * tm - s[3] / ctx.pym) * 100) / 100, tx: x, ty: y, boss: R.n || true, zone: zone };
      if (d.blocks_move) e.blocking = true;
      var i = on[y * W + x], sw = i != null;
      if (sw) ctx.cover[i] = e; else { on[y * W + x] = ctx.cover.length; ctx.cover.push(e); }
      used[y * W + x] = true;
      out.placed.push({ piece: piece, tx: x, ty: y, zone: zone, swapped: sw, blocking: !!d.blocks_move });
      return true;
    };
    /* the best free tile for a spot: nearest the spot, ties by the board's own roll; within the zone's columns */
    var best = function (tx, ty, x0, x1, ok, far) {
      var b = null, bd = 1e9;
      for (var y = 0; y < H; y++) for (var x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) {
        if (!free(x, y) || (ok && !ok(x, y)) || (far && Math.max(Math.abs(x - tx), Math.abs(y - ty)) > far)) continue;
        var dd = Math.abs(x - tx) * 1.6 + Math.abs(y - ty) + rnd() * 0.01;
        if (dd < bd) { bd = dd; b = [x, y]; }
      }
      return b;
    };
    var notBlock = function (p) { var d = ctx.def(p); return !!d && !d.blocks_move; };
    /* front: a row across his front, the tile in front of his line (or the one before it), the rows one after another from his middle
       out (a serving line reads as a line); never a blocking piece, never on his men's own columns */
    var line = function (k) { var r = [mid]; for (var j = 1; r.length < k; j++) { r.push(mid - j); r.push(mid + j); } return r; };
    var fl = (R.front || []).slice(), ff = line(fl.length), fx = Math.max(c0 + 3, c1 - 1);
    fl.forEach(function (p, i) {
      if (!notBlock(p)) { out.skipped.push({ piece: p, why: 'blocks a step: never across his front' }); return; }
      var t = best(fx, ff[i], c0 + 3, c1 - 1, null, 4); if (t) place(p, t[0], t[1], 'front'); else out.skipped.push({ piece: p, why: 'no open ground in front of him' });
    });
    /* back: his place behind his line, one cluster round two tiles behind his middle; a blocking piece only from two behind his line
       (his men stand on his line and the one behind) */
    var bl = (R.back || []).slice(), ring = [[2, 0], [2, -1], [2, 1], [3, 0], [3, -1], [3, 1], [2, -2], [2, 2], [4, 0], [3, -2], [3, 2], [4, -1], [4, 1]];
    bl.forEach(function (p, i) {
      var blk = !notBlock(p), lo = blk ? c1 + 2 : c1 + 1, q = ring[i % ring.length];
      var t = best(c1 + q[0], mid + q[1], lo, W - 1, null, 5); if (!t && !blk) t = best(c1 + 1, mid + q[1], c1 - 1, W - 1, null, 6);
      if (t) place(p, t[0], t[1], 'back'); else out.skipped.push({ piece: p, why: 'no ground behind him' });
    });
    /* deco: the small things of his trade (the record of the board's kinds: DRESSING): each on an open tile next to one of his things
       (his ground fills out), else in among one of his things on its tile, one to a tile at most (the sixth votes: 'one car some,
       three cars more' holds); never a blocking piece */
    var mains = out.placed.slice(), shared = {};
    (R.deco || []).forEach(function (p, i) {
      if (!mains.length) return;
      if (!notBlock(p)) { out.skipped.push({ piece: p, why: 'deco never blocks' }); return; }
      var d = ctx.def(p); if (!d || !d.size) { out.skipped.push({ piece: p, why: 'no finished picture' }); return; }
      var m = mains[i % mains.length], t = null;
      [[1, 0], [0, 1], [0, -1], [-1, 0], [1, 1], [1, -1]].some(function (q) { var x = m.tx + q[0], y = m.ty + q[1];
        if (x >= c1 - 1 && free(x, y) && on[y * W + x] == null) { t = [x, y]; return true; } return false; });
      if (t) { place(p, t[0], t[1], 'deco'); return; }
      if (shared[m.ty * W + m.tx]) { out.skipped.push({ piece: p, why: 'no room by his things' }); return; }
      shared[m.ty * W + m.tx] = true;
      var s = d.size, ax = i % 2 ? 0.22 : 0.78, ay = 0.45 + 0.2 * ((i >> 1) % 2);
      var e = { piece: p, x_m: Math.round(((m.tx + ax) * tm - s[2] / ctx.pxm) * 100) / 100, y_m: Math.round(((m.ty + ay) * tm - s[3] / ctx.pym) * 100) / 100, tx: m.tx, ty: m.ty, boss: R.n || true, zone: 'deco' };
      var k = on[m.ty * W + m.tx]; ctx.cover.splice(k, 0, e);   /* before the tile's own piece, so the tile still names his piece */
      for (var key in on) if (on[key] >= k) on[key]++;
      out.placed.push({ piece: p, tx: m.tx, ty: m.ty, zone: 'deco', swapped: false, blocking: false });
    });
    /* high: a raised thing on his flank by his line; its tile is high ground (the fight's one terrain effect, Battle Brothers' height) */
    if (!ctx.echo) (R.high || []).forEach(function (p, i) {
      if (!notBlock(p)) { out.skipped.push({ piece: p, why: 'a man must stand on high ground' }); return; }
      var ty = mid + (i % 2 ? 1 : -1) * (3 + 2 * Math.floor(i / 2));
      var t = best(c1, ty, c1 - 1, Math.min(W - 1, c1 + 2), function (x, y) { return ctx.terrain[y][x] === 'flat' || ctx.terrain[y][x] === 'rough'; });
      if (!t) { out.skipped.push({ piece: p, why: 'no ground to raise' }); return; }
      if (place(p, t[0], t[1], 'high')) { ctx.terrain[t[1]][t[0]] = 'height'; out.high.push(t); }
    });
    /* his fires: live all night, by his place (a drum with a fire in it: the board's own light) */
    var nf = R.fires | 0;
    for (var f = 0; f < nf; f++) {
      var fy = mid + (f % 2 ? 1 : -1) * (1 + 2 * Math.floor(f / 2)), t = null;
      for (var dx = 1; dx <= 3 && !t; dx++) { var x = c1 + dx; if (inB(x, fy) && ground(x, fy) && on[fy * W + x] == null && !used[fy * W + x]) t = [x, fy]; }
      if (!t) t = best(c1 + 1, fy, c1, W - 1, function (x, y) { return on[y * W + x] == null; });
      if (!t) continue;
      used[t[1] * W + t[0]] = true;
      ctx.lights.push({ kind: 'drum', src: 'light_oil_drum.webp', x_m: Math.round((t[0] + 0.5) * tm * 100) / 100, y_m: Math.round((t[1] + 0.7) * tm * 100) / 100, live: true, radius_m: 7, circuit: 'fire', boss: R.n || true });
      out.fires++;
    }
    /* his lamps: on his side of the board, all live (his plant has power) or all dead (he decides who gets light) */
    if (R.lamps === 'live' || R.lamps === 'dead') ctx.lights.forEach(function (l) {
      if (l.boss || l.kind !== 'lamp' || l.x_m / tm < c1 - 3) return;
      var v = R.lamps === 'live'; if (l.live !== v) { l.live = v; out.lamps++; }
    });
    out.n = R.n || null;
    return out;
  }

  /* where his men start (the fight's place() stood them first): who goes up high, whether he stands behind his line. units: the band
     [{kind, boss, x, y}]; free(x, y): a tile a man may start on (passable, nobody there, his side's ground); high(x, y): high ground;
     pref: the tiles his own raised things made high (taken first).
     Answers the moves made [{kind, from, to, why}] */
  function crew(row, units, c1, W, H, free, high, pref) {
    var C = row && row.crew, moves = [];
    if (!C) return moves;
    var mine = {}; (pref || []).forEach(function (t) { mine[t[1] * W + t[0]] = true; });   /* his own raised things first (the tower's legs, the stairs) */
    var near = function (u, ok, x0, x1) {
      var b = null, bd = 1e9;
      for (var y = 0; y < H; y++) for (var x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) {
        if (!ok(x, y) || !free(x, y)) continue;
        var dd = Math.abs(x - u.x) + Math.abs(y - u.y) - (mine[y * W + x] ? 100 : 0); if (dd < bd) { bd = dd; b = [x, y]; } }
      return b;
    };
    var go = function (u, t, why) { if (!t) return; moves.push({ kind: u.kind, boss: !!u.boss, from: [u.x, u.y], to: t, why: why }); u.x = t[0]; u.y = t[1]; };
    var ups = C.high || [];
    units.forEach(function (u) {
      if (u.boss ? C.boss === 'high' : ups.indexOf(u.kind) >= 0) go(u, near(u, high, c1 - 2, W - 1), 'up high, where his lesson plays');
    });
    if (C.boss === 'back') units.forEach(function (u) { if (u.boss) go(u, near(u, function (x) { return x >= c1 + 1 && x <= c1 + 2; }, c1 + 1, c1 + 2), 'behind his line'); });
    return moves;
  }

  /* THE ECHO (638(e)): an ordinary fight's dressing after a boss fell, or null. o: { at [x, y] the fight's cell, day, fallen {n: {x, y,
     day}}, data (the file) }. Never a boss who still stands: only the map's fallen list is read. The roll is the cell and the day */
  function echoFor(o) {
    var D = o && o.data, E = D && D.echo; if (!E || !o.at || !o.fallen) return null;
    var oneIn = Math.max(1, +E.one_in || 20), near = Math.max(1, +E.near_blocks || 6), best = null;
    Object.keys(o.fallen).forEach(function (n) {
      var f = o.fallen[n]; if (!f || f.x == null || !rowOf(D, n) || rowOf(D, n).fight === false) return;
      if (o.day != null && f.day != null && +o.day <= +f.day) return;   /* not the day he fell: the valley takes his mark after */
      var d = Math.max(Math.abs(f.x - o.at[0]), Math.abs(f.y - o.at[1])); if (d > near) return;
      if (!best || d < best.d) best = { n: n, d: d };
    });
    if (!best) return null;
    var roll = hash('echo:' + best.n + ':' + o.at[0] + ',' + o.at[1] + ':' + (o.day | 0)) % oneIn;
    return roll === 0 ? { n: best.n, d: best.d, fallen: true, one_in: oneIn } : null;
  }

  var API = { dress: dress, crew: crew, echoFor: echoFor, rowOf: rowOf, hash: hash, LITTER: LITTER, v: 'bosses-ten-12-13' };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (root) root.BohemiaBossBoards = API;
})(typeof window !== 'undefined' ? window : null);
