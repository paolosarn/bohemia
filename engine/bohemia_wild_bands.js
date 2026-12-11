/* ==== THE WILD IS FULL OF BANDS: THE HOMES AND THEIR BANDS (WORLD THIRTY-ONE, 12/11/26; VAMILY rule 604, 589(c), 499(h)) ====
   PAOLO 12/11: 'I never just see enemies roaming in the wild, like ever, like raider groups or orc groups, undead groups, nomad,
   brigands. That's what I see in Battle Brothers, and I never see anything ever in our game.'
   MEASURED BEFORE (the demo, a new game, records/BOHEMIA_WORLD_THIRTY_ONE_THE_WILD_IS_FULL_OF_BANDS_12_11_26.md s1): the map's only
   roaming people were the fourteen seats' own business (engine/bohemia_parties.js: 28 caravans, patrols and crews), and on the
   first morning off the town not one of them was in his sight; nothing lived in the wild at all. The valley's camps and lairs
   (WORLD 7's landmarks) stood there and sent nobody.
   BATTLE BROTHERS FIRST (the library, reference/library/battle_brothers/01_WORLDMAP.md; bb_all/0828_Game Mechanics.txt,
   bb_all/0299_Brigands.txt): every hostile location buys parties out of what it has and sends them out; a camp is weaker while
   its party is out; players report a group every one to two days; brigands roam the wild near their hidden camps and along the
   roads where they raid; roaming parties scale with distance to civilization and time.
   THIS FILE IS THE PURE HALF: where the homes stand, which band each home has out at a given minute, and where that band is.
     homes(W, D, M, code)        every hostile kind's camps or lairs in and around the valley, from the campaign's code alone
     bandAt(home, slot, t, C, s) the band a home has out on that slot at minute t (null: it is at home); s carries a slot's walk
                                 through its bands forward between calls (the page's cache), never a different answer
     path(b, W, M, D)            where that band walks: out from its home along walkable lines, never past its roam, and the
                                 same way home (half its time out, half back)
     posAt(b, t)                 where it stands at minute t, between two blocks, and which way it faces
     word(n, CW)                 Battle Brothers' size words for n men
   NO CLOCK, NO Math.random, NO PAGE: the same code gives the same homes and the same bands on every device and every reload, so
   nothing here is ever saved; the page keeps only the bands he beat (and when), and hands them in (C.dead).
   W: { n, ring, walk(x,y), ground(x,y) -> { k: 'road'|'open'|'rough'|'city'|'water', d, g }, mins(x,y) (his minutes a block on
   that ground), towns: [[x,y]], places: [[x,y]], marks: [{ kind: 'camp'|'lair', x, y, name }] }
   D: records/target/bb/wild_bands.json   M: records/target/bb/party_math.json 'wild' (its value)
   node: require('./bohemia_wild_bands.js')   Gate: gates/the_wild_is_full_of_bands_gate.js ==== */
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports);

  /* ---------- dice of our own (FNV-1a into a small generator), never the page's ---------- */
  function hash(s) { s = String(s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function lerp(r, u) { return Array.isArray(r) ? r[0] + (r[1] - r[0]) * u : +r || 0; }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function far(list, x, y, d) { for (var i = 0; i < list.length; i++) if (cheb(list[i][0], list[i][1], x, y) < d) return false; return true; }
  function V(M) { return (M && M.value) ? M.value : (M || {}); }

  /* ---------- THE HOMES ---------- */
  /* a beast's lair holds the animals of its ground (the hunt's own weights by ground; the giants are never in them) */
  function beastOf(ground, table, R) {
    var T = (table && (table[ground] || table.open_desert)) || null; if (!T) return null;
    var ks = Object.keys(T).filter(function (k) { return k.charAt(0) !== '_' && +T[k] > 0; }).sort(), tot = 0;
    ks.forEach(function (k) { tot += +T[k]; }); if (!(tot > 0)) return null;
    var r = R() * tot; for (var i = 0; i < ks.length; i++) { r -= +T[ks[i]]; if (r < 0) return ks[i]; }
    return ks[ks.length - 1];
  }
  function homes(W, D, M, code, opt) {
    opt = opt || {};
    var P = V(M), n = W.n | 0, ring = P.ring | 0, out = [], at = [], R = rng(hash(String(code) + ':wild:homes'));
    if (!n || !D || !D.kinds) return out;
    var towns = W.towns || [], places = W.places || [];
    /* the land, read once: every walkable block in the valley by its district, every walkable block of the ring by its kind */
    var valley = {}, region = {};
    for (var y = -ring; y < n + ring; y++) for (var x = -ring; x < n + ring; x++) {
      var inV = x >= 0 && y >= 0 && x < n && y < n, g = W.ground(x, y); if (!g || !W.walk(x, y)) continue;
      if (inV) { if (g.k === 'city') continue; (valley[g.d] || (valley[g.d] = [])).push([x, y]); }   /* a road block is a home only for a kind that names its district (a crew under the overpass) */
      else if (g.k === 'open' || g.k === 'rough') (region[g.k] || (region[g.k] = [])).push([x, y]);
    }
    var ok = function (x, y) { return far(towns, x, y, P.from_towns | 0) && far(places, x, y, P.from_places | 0) && far(at, x, y, P.apart | 0); };
    /* the valley's own camps and lairs (WORLD 7's landmarks) are homes first: the smoke he sees is somebody's */
    var marks = (W.marks || []).slice(), used = {};
    var order = (D.order || Object.keys(D.kinds)), got = {};
    var kindName = function (K, k) { var L = (K.home_names || []).slice(); while (L.length) { var j = Math.floor(R() * L.length) % L.length, nm = L.splice(j, 1)[0]; if (!used[nm]) { used[nm] = 1; return nm; } } return (K.home || k).toUpperCase() + ' ' + (out.length + 1); };
    var mkHome = function (kind, x, y, where, name, ground) {
      var K = D.kinds[kind], g0 = got[kind] | 0;
      var h = { id: kind + ':' + g0, kind: kind, fac: K.fac || null, x: x, y: y, where: where, name: name || kindName(K, kind), ground: ground || null };
      if (kind === 'beasts') { h.fac = beastOf(ground, opt.beastTable, rng(hash(String(code) + ':lair:' + h.id))); if (!h.fac) return null; }
      at.push([x, y]); out.push(h); got[kind] = g0 + 1; return h;
    };
    var wantOf = function (kind) { return (P.homes && P.homes[kind]) | 0; };
    /* FIRST the valley's own camps and lairs (WORLD 7's landmarks): the smoke he sees is somebody's. A camp goes to the people's kinds
       in their order, one each round; a lair to the beasts */
    var people = order.filter(function (k) { return D.kinds[k] && D.kinds[k].look !== 'beast'; }), pi = 0;
    marks.forEach(function (m) {
      if (!m || !W.walk(m.x, m.y) || !ok(m.x, m.y)) return;
      var gm = W.ground(m.x, m.y), kind = null;
      if (m.kind === 'lair' && D.kinds.beasts && (got.beasts | 0) < wantOf('beasts')) kind = 'beasts';
      else if (m.kind === 'camp') for (var q = 0; q < people.length && !kind; q++) { var k2 = people[(pi + q) % people.length]; if ((got[k2] | 0) < wantOf(k2)) { kind = k2; pi = (pi + q + 1) % people.length; } }
      var hm = kind ? mkHome(kind, m.x, m.y, 'valley', m.name, gm && gm.g) : null;
      if (hm) { hm.mark = true; used[m.name] = 1; }   /* its landmark is already drawn by its own painter */
    });
    order.forEach(function (kind) {
      var K = D.kinds[kind]; if (!K) return;
      var want = wantOf(kind), inV = Math.round(want * (P.valley_share == null ? 0.5 : P.valley_share));
      /* then the land: inside the valley on its own open ground, the rest out past its edge */
      var pool = function (lists) { var all = []; lists.forEach(function (L) { if (L) all = all.concat(L); }); return all; };
      var VP = pool((K.valley || []).map(function (d) { return valley[d]; })), RP = pool((K.region || []).map(function (k) { return region[k]; }));
      var take = function (P0, where, need) {
        for (var t = 0; t < 400 && need > 0 && P0.length; t++) {
          var c = P0[Math.floor(R() * P0.length) % P0.length]; if (!ok(c[0], c[1])) continue;
          var g = W.ground(c[0], c[1]); if (mkHome(kind, c[0], c[1], where, null, g && g.g)) need--;
        }
        return need;
      };
      var inNow = out.filter(function (h) { return h.kind === kind && h.where === 'valley'; }).length;
      take(VP, 'valley', Math.max(0, inV - inNow));
      var left = take(RP, 'edge', Math.max(0, want - (got[kind] | 0)));
      if (left > 0) take(VP, 'valley', left);   /* no room out past the edge: the valley takes the rest */
    });
    return out;
  }

  /* ---------- WHICH BAND A HOME HAS OUT ---------- */
  /* C: { M, dead: { bandId: minute he beat it }, t0: the campaign's first minute, code }. Band k of a slot leaves at L, is out for
     out minutes (out half, back half), rests at home rest minutes and the next leaves; a band he beat is gone from that minute and
     the next leaves after the longer of its rest and the after-a-loss wait. The first band of every slot is already out somewhere
     in its walk at the campaign's first minute (Battle Brothers' world is running when you arrive). */
  function bandAt(home, slot, t, C, s) {
    var P = V(C.M), code = String(C.code), k = 0, L = null;
    if (s && s.k != null && s.L != null && s.L <= t) { k = s.k; L = s.L; }
    if (L == null) { var R0 = rng(hash(code + ':' + home.id + ':' + slot)); L = (C.t0 || 0) - R0() * lerp(P.out_days, 1) * 1440; }
    for (var guard = 0; guard < 600; guard++) {
      var Rk = rng(hash(code + ':' + home.id + ':' + slot + ':' + k)), out = lerp(P.out_days, Rk()) * 1440, rest = lerp(P.rest_days, Rk()) * 1440;
      var id = home.id + '/' + slot + '/' + k, end = L + out, dk = C.dead ? C.dead[id] : null, gone = (dk != null && dk >= L && dk < end) ? dk : null;
      if (s) { s.k = k; s.L = L; }
      if (t < L) return null;
      if (t < (gone != null ? gone : end)) return { id: id, home: home, slot: slot, k: k, L: L, out: out, end: end, kind: home.kind, fac: home.fac };
      L = gone != null ? gone + Math.max(rest, (P.after_loss_days || 0) * 1440) : end + rest; k++;
    }
    return null;
  }

  /* ---------- WHERE A BAND WALKS ---------- */
  var DIR8 = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]];
  /* out from its home along lines it can walk (a street, the open desert), a leg at a time, never past its roam; a diagonal only
     across open ground (never cutting a building's corner, the map's own route rule); a crew that raids the roads leans to a road;
     one inside its roam's near edge leans out. Then it stands a while and looks round again. Half its time out, the same way back */
  function path(b, W, M, D) {
    var P = V(M), K = (D && D.kinds && D.kinds[b.kind]) || {}, home = b.home, R = rng(hash('path:' + b.id));
    var rr = (P.roam && P.roam[b.kind]) || [2, 10], leg = P.leg || [2, 7], pz = P.pause_min || [15, 60], pace = (P.pace && P.pace[b.kind]) || 1;
    var half = b.out / 2, x = home.x, y = home.y, tt = 0, cells = [{ x: x, y: y, t: 0 }], last = -1;
    var cost = function (cx, cy) { var m = +W.mins(cx, cy); return (m > 0 ? m : 10.75) * pace; };
    for (var legs = 0; legs < 80 && tt < half; legs++) {
      var best = null, want = Math.round(lerp(leg, R()));
      for (var d = 0; d < 8; d++) {
        var D8 = DIR8[d], cx = x, cy = y, got = 0, roads = 0;
        for (var s = 0; s < want; s++) {
          var nx = cx + D8[0], ny = cy + D8[1];
          if (!W.walk(nx, ny) || cheb(nx, ny, home.x, home.y) > rr[1]) break;
          if (D8[0] && D8[1] && (!W.walk(cx + D8[0], cy) || !W.walk(cx, cy + D8[1]))) break;   /* a diagonal only between two open sides */
          cx = nx; cy = ny; got++; var g = W.ground(cx, cy); if (g && g.k === 'road') roads++;
        }
        if (!got) continue;
        var near0 = cheb(x, y, home.x, home.y), near1 = cheb(cx, cy, home.x, home.y);
        var sc = got + R() * 3 + (near0 < rr[0] ? (near1 - near0) * 2 : 0) + (K.roads ? roads * 0.6 : 0) - (last >= 0 && ((last + 2) % 4 === d % 4) && (last < 4) === (d < 4) ? 4 : 0) - (d >= 4 ? 0.5 : 0);
        if (!best || sc > best.sc) best = { d: d, n: got, sc: sc };
      }
      if (!best) break;   /* nowhere to go: it stands where it is until it turns home */
      last = best.d;
      for (var s2 = 0; s2 < best.n && tt < half; s2++) { x += DIR8[best.d][0]; y += DIR8[best.d][1]; tt += cost(x, y); cells.push({ x: x, y: y, t: tt }); }
      if (tt < half) { tt += lerp(pz, R()); cells.push({ x: x, y: y, t: tt }); }
    }
    return { cells: cells, half: half, top: tt };
  }
  /* where it stands at minute t: out along its walk, then back the same way (its time out mirrored), between two blocks */
  function posAt(b, t) {
    var c = b.path && b.path.cells; if (!c || !c.length) return { x: b.home.x, y: b.home.y, fx: b.home.x, fy: b.home.y, dx: 0, dy: 0, back: false, moving: false };
    var tau = t - b.L, back = tau > b.out / 2, s = back ? b.out - tau : tau; s = Math.max(0, Math.min(s, c[c.length - 1].t));
    var lo = 0, hi = c.length - 1; while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (c[mid].t <= s) lo = mid; else hi = mid - 1; }
    var a = c[lo], z = c[Math.min(c.length - 1, lo + 1)], span = z.t - a.t, u = span > 0 ? Math.max(0, Math.min(1, (s - a.t) / span)) : 0;
    var moving = (a.x !== z.x || a.y !== z.y) && span > 0, dx = (z.x - a.x) * (back ? -1 : 1), dy = (z.y - a.y) * (back ? -1 : 1);
    var fx = a.x + (z.x - a.x) * u, fy = a.y + (z.y - a.y) * u;
    return { x: Math.round(fx), y: Math.round(fy), fx: fx, fy: fy, dx: dx, dy: dy, back: back, moving: moving };
  }

  /* ---------- Battle Brothers' size words (bb_all/0828: A few 2-3, Some 4-6, Many 7-10, Lots 11-13, A plethora 14+) ---------- */
  function word(n, CW) {
    var L = CW || [{ word: 'A FEW', lo: 2, hi: 3 }, { word: 'SOME', lo: 4, hi: 6 }, { word: 'MANY', lo: 7, hi: 10 }, { word: 'LOTS', lo: 11, hi: 13 }, { word: 'A PLETHORA', lo: 14, hi: 999 }];
    if ((n | 0) <= 1) return 'ONE';
    for (var i = 0; i < L.length; i++) if (n >= L[i].lo && n <= L[i].hi) return L[i].word;
    return L[L.length - 1].word;
  }
  /* one step for a band that has seen him: toward him (a hunter) or away (a band that fears him), straight before slanted, onto a
     block it can walk; null when it cannot. Never onto a block `no` refuses (a town's ground: a town is safe) */
  function stepFrom(at, him, toward, W, no) {
    var sx = Math.sign(him.x - at.x) * (toward ? 1 : -1), sy = Math.sign(him.y - at.y) * (toward ? 1 : -1);
    if (!sx && !sy) { if (toward) return null; sx = 1; }
    var tries = [[sx, sy], [sx, 0], [0, sy]];
    if (!toward) tries = tries.concat([[sx, -sy], [-sx, sy]]);
    for (var i = 0; i < tries.length; i++) { var t = tries[i]; if (!t[0] && !t[1]) continue;
      var nx = at.x + t[0], ny = at.y + t[1];
      if (!W.walk(nx, ny) || (no && no(nx, ny))) continue;
      if (t[0] && t[1] && (!W.walk(at.x + t[0], at.y) || !W.walk(at.x, at.y + t[1]))) continue;
      if (!toward && cheb(nx, ny, him.x, him.y) <= cheb(at.x, at.y, him.x, him.y)) continue;
      return { x: nx, y: ny }; }
    return null;
  }

  var API = { homes: homes, bandAt: bandAt, path: path, posAt: posAt, word: word, stepFrom: stepFrom, beastOf: beastOf, hash: hash, rng: rng, cheb: cheb };
  if (HASREQ) module.exports = API;
  root.BohemiaWildBands = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
