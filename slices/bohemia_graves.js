/* ==== GRAVES WHERE YOU FOUGHT (SMALL TWO 12/12/26; VAMILY rule 619(l)) ====
   Paolo: 'simple but I want it to feel so good: economic apocalypse, realistic and morbid.' THE RULE: after a fight with deaths, a few
   small crosses stay on that map spot for some days, then fade. NO TEXT (rule 608: the map says less). Never gore (rule 526).
   WHAT: a fight that ends with people dead (his men, or theirs: never a beast, never the pit) leaves crosses on the block beside the
   fight (the carcass's own way, never under his feet): one for each of his own dead, one more for theirs (two for four or more),
   at most GRAVE_MOST. They stand GRAVE_DAYS of the map's clock, the last day fading, then they are gone. At most GRAVE_SITES spots
   at once (the oldest goes first) and every cross drawn asks the map's cap (BohemiaAmbient 'graves', rule 431(b)).
   HOW IT IS DRAWN: two weathered slats each, old pale wood with one lit edge (his own men's the darker), a low mound, drawn at the MAP's scale (full from a
   block 72 px wide, smaller as he pulls out, gone far out: the carcass's own mapScale, rule 476(b)); his own men's are the darker.
   THE HOOKS (BOHEMIA_CITY_WORLD.html): advance() calls tick(mins); loopJobsDraw() calls draw(ox, oy) under the carcass.
   The felt numbers are in the tuning table (records/BOHEMIA_TUNING_NUMBERS_TABLE_DRAFT_9_28_26.json small.grave_*).
   Read hooks: window.__GRAVES (the last thing it did), BohemiaGraves.list(). ==== */
(function (root) {
  'use strict';
  if (typeof document === 'undefined' || !root.addEventListener) { root.BohemiaGraves = { node: true }; return; }
  var KEY = 'bohemia.graves.v1', GRAVE_DAYS = 5, GRAVE_FADE_H = 24, GRAVE_MOST = 4, GRAVE_SITES = 8, S = null, LAST = { born: [], drew: 0, capped: 0 };
  root.__GRAVES = LAST;
  function worldSeed() { try { return typeof seed !== 'undefined' ? seed : null; } catch (e) { return null; } }
  function st() {
    if (!S) { try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; } }
    if (!S || S.v !== 1) S = { v: 1, seed: worldSeed(), n: 0, list: [], seen: deadNow() };   /* the dead from before this file are never buried late */
    var ws = worldSeed(); if (ws != null && S.seed != null && S.seed !== ws) S = { v: 1, seed: ws, n: 0, list: [], seen: [] };   /* a different valley: its dead are not here */
    if (S.seed == null) S.seed = ws;
    if (!Array.isArray(S.list)) S.list = []; if (!Array.isArray(S.seen)) S.seen = [];
    return S;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function deadNow() { try { return (typeof crewDead === 'function' ? crewDead() : []).map(function (n) { return String(n && n.name || n).toUpperCase(); }); } catch (e) { return []; } }
  /* the men already buried somewhere (or dead before this file ever ran) are never buried twice */
  function freshDead() { var s = st(), out = []; deadNow().forEach(function (n) { if (s.seen.indexOf(n) < 0) { s.seen.push(n); out.push(n); } }); if (s.seen.length > 200) s.seen.splice(0, s.seen.length - 200); return out; }
  function spotNear(x, y, salt) {
    var D = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]], k = Math.abs(salt | 0) % 8;
    for (var i = 0; i < 8; i++) { var q = D[(i + k) % 8], nx = x + q[0], ny = y + q[1]; try { if (cityWalkable(nx, ny) && !(typeof townGround === 'function' && townGround(nx, ny))) return [nx, ny]; } catch (e) {} }
    var f = D[k]; return [x + f[0], y + f[1]];   /* nothing reads as open ground: still the next block, never under his feet */
  }
  /* ---------- a fight came home ---------- */
  function fightHome(d) {
    var o = (d && d.outcome) || {}, s = st();
    if (o.withdrew || o.arena) { freshDead(); save(); return null; }   /* nobody fought, or the pit: no grave on the map */
    var mine = freshDead().length, theirs = 0;
    if (Array.isArray(o.bodies)) o.bodies.forEach(function (b) { if (b && !b.beast) theirs++; });
    else if (!(o.bodies) && (o.dead | 0) > 0) { var f = ''; try { f = (root.__HANDED && root.__HANDED.party && root.__HANDED.party.faction) || ''; } catch (e) {} if (!/beast|coyote|lion|hog|bear|wolf/i.test(f)) theirs = o.dead | 0; }
    var n = Math.min(GRAVE_MOST, mine + (theirs > 0 ? (theirs >= 4 ? 2 : 1) : 0));
    if (!n) { save(); return null; }
    var at = d.at && d.at.gx != null ? [d.at.gx | 0, d.at.gy | 0] : null; if (!at) { try { at = [city.x | 0, city.y | 0]; } catch (e) { return null; } }
    var g0 = { id: 'g' + (++s.n), at: spotNear(at[0], at[1], s.n + 5), n: n, mine: Math.min(n, mine), age: 0 };
    s.list.push(g0); if (s.list.length > GRAVE_SITES) s.list.splice(0, s.list.length - GRAVE_SITES);
    LAST.born.push({ id: g0.id, n: n, mine: g0.mine, theirs: theirs, at: g0.at.slice() }); if (LAST.born.length > 12) LAST.born.shift();
    save(); return g0;
  }
  root.addEventListener('message', function (ev) { var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_CITY_COMBAT_END') return;
    setTimeout(function () { try { (root.BohemiaGraves && root.BohemiaGraves.fightHome || fightHome)(d); } catch (e) { LAST.err = String(e && e.message || e); } }, 600); });   /* through the public hook, so a mod (or a gate's plant) can take it */   /* after the shell's own afterFight wrote the dead */
  /* ---------- the clock: they stand GRAVE_DAYS, the last GRAVE_FADE_H hours fading, then they are gone ---------- */
  function tick(mins) {
    if (!(mins > 0)) return; var s = st(), keep = GRAVE_DAYS * 1440, n0 = s.list.length;
    s.list.forEach(function (x) { x.age += mins; });
    s.list = s.list.filter(function (x) { return x.age < keep; });
    if (s.list.length !== n0 || mins >= 30) save();
  }
  function fadeOf(x) { var left = GRAVE_DAYS * 1440 - x.age, f = GRAVE_FADE_H * 60; return left >= f ? 1 : Math.max(0, left / f); }
  /* ---------- the drawing: weathered slats, no words ---------- */
  function mapScale() { try { return { z: Math.max(0, Math.min(1, TW / 72)), a: Math.max(0, Math.min(1, (TW - 10) / 20)) }; } catch (e) { return { z: 1, a: 1 }; } }
  function onGlass(p, m) { m = m == null ? 60 : m; try { return !(p.sx < -m || p.sx > CVW + m || p.sy < -m - 40 || p.sy > CVH + m); } catch (e) { return true; } }
  /* __THE_MAP_MARKERS_ARE_REAL__ (MARKERS ONE 12/15, ask row 1229): a grave is a mound of turned dirt and a cross of two weathered slats
     lashed with wire, his own man's with his helmet hung on it, modelled at the map's camera (slices/bohemia_map_markers_real.js); the
     painted slats below are the way before (MARKERS.on = false) */
  function realGrave(cx, by, mine) {
    var RM = root.BohemiaMarkers && root.MARKERS && root.MARKERS.on !== false ? root.BohemiaMarkers : null; if (!RM || !RM.ready()) return RM ? 'wait' : false;
    var b = RM.draw(mine ? 'grave_mine' : 'grave', cx, by, { lights: false });
    if (b && !b.off) { try { var M = g.getTransform(), P = M.transformPoint(new DOMPoint(b.x, b.y)), sc = Math.hypot(M.a, M.b) || 1;   /* the canvas's own pixels, as the slats' box was */
      BOX.push({ x: Math.round(P.x), y: Math.round(P.y), w: Math.round(b.w * sc), h: Math.round(b.h * sc) }); } catch (e) { BOX.push({ x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.w), h: Math.round(b.h) }); } }
    return true;
  }
  function cross(cx, by, u, mine, lean) {
    var rg = realGrave(cx, by, mine); if (rg) return;   /* 'wait': the sheet on its way, nothing stands in */
    var dark = mine ? '#4a3a2b' : '#6b5a45', lit = mine ? '#7a6650' : '#9c8768', h = Math.max(6, Math.round(10 * u)), w = Math.max(4, Math.round(7 * u)), t = Math.max(2, Math.round(2 * u));   /* weathered pale wood reads on the dark map; his own the darker */
    g.save(); g.translate(Math.round(cx), Math.round(by)); g.rotate(lean);
    g.fillStyle = 'rgba(38,30,22,0.55)'; g.fillRect(-Math.round(w * 0.7), -t, Math.round(w * 1.4), t + 1);   /* the low mound */
    g.fillStyle = dark; g.fillRect(-Math.floor(t / 2), -h, t, h); g.fillRect(-Math.floor(w / 2), -Math.round(h * 0.72), w, t);
    g.fillStyle = lit; g.fillRect(-Math.floor(t / 2), -h, 1, h - 1); g.fillRect(-Math.floor(w / 2), -Math.round(h * 0.72), w, 1);   /* one lit edge */
    g.restore();
    try { var M = g.getTransform(), P = M.transformPoint(new DOMPoint(cx, by)), sc = Math.hypot(M.a, M.b) || 1; BOX.push({ x: Math.round(P.x - w * sc), y: Math.round(P.y - h * sc - 2), w: Math.round(2 * w * sc), h: Math.round(h * sc + 4) }); } catch (e) {}   /* where it landed on the canvas, for the gate's read */
  }
  var BOX = [];
  function draw(ox, oy) {
    var s = st(), ms = mapScale(), drew = 0, capped = 0; BOX = [];
    try { if (root.BohemiaAmbient) BohemiaAmbient.frame('graves'); } catch (e) {}
    if (ms.a <= 0 || !s.list.length) { LAST.drew = 0; return; }
    var u = Math.max(0.7, ms.z * 1.25);
    s.list.forEach(function (x) {
      var p = iso(x.at[0], x.at[1], ox, oy); if (!onGlass(p)) return;
      var want = x.n, may = want; try { if (root.BohemiaAmbient) may = BohemiaAmbient.allow('graves', want); } catch (e) {}
      capped += want - may; if (!may) return;
      var a = fadeOf(x) * ms.a, ga = g.globalAlpha; g.globalAlpha = ga * a * 0.92;
      var gap = (root.BohemiaMarkers && root.MARKERS && root.MARKERS.on !== false) ? 14 * Math.max(0.55, Math.min(1, TW / TW0)) : 9 * u;   /* the real graves a body apart */
      try { for (var i = 0; i < may; i++) { var dx = (i - (may - 1) / 2) * gap, dy = (i % 2) * 2 * u, lean = ((x.n * 7 + i * 13) % 5 - 2) * 0.04;
          cross(p.sx + dx, p.sy + TH / 2 - 2 * u + dy, u, i < x.mine, lean); drew++; } }
      finally { g.globalAlpha = ga; }
    });
    LAST.drew = drew; LAST.capped = capped; LAST.boxes = BOX.slice(0, 16);
    try { MAP_DREW.graves = drew; } catch (e) {}
  }
  root.BohemiaGraves = { fightHome: fightHome, tick: tick, draw: draw, list: function () { return st().list.slice(); }, fade: fadeOf,
    DAYS: GRAVE_DAYS, FADE_H: GRAVE_FADE_H, MOST: GRAVE_MOST, SITES: GRAVE_SITES, clear: function () { S = { v: 1, seed: worldSeed(), n: 0, list: [], seen: deadNow() }; save(); } };
})(typeof window !== 'undefined' ? window : this);
