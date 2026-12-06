/* ==== A TOWN'S EDGE IS PLAIN TO SEE; WASD WALKS THE PARTY (WORLD 28, 12/6/26; VAMILY rule 534 (a)(b), 533 (a)(b), 545 (c), 499(h),
   495(b), 512, 480(c)). Record (written before this build, rule 556): records/BOHEMIA_WORLD_TWENTY_EIGHT_A_TOWNS_EDGE_AND_WASD_12_6_26.md.
   PAOLO 12/6: 'all settlements are strange with it, sometimes so weird with the tiles entering the city, you're not quite sure where the
   territory of the clickable stuff starts... if I'm on my mouse or using a keyboard, could I press WASD to move my team around'.
   BATTLE BROTHERS FIRST: a settlement under the mouse lights and names itself and the cursor says what a click does; WASD there is the
   camera (ours walks, on his ask: the arrows keep the camera, slices/bohemia_ui_materials.js __BATTLE_BROTHERS_KEYS__).
   ONE MODULE, the page only calls draw():
     THE EDGE    a town a click would open (the map's own answer, BohemiaMapFinger.which: the tap's rule, so lit means a click enters)
                 under the mouse, under a finger held down, or the town his crew stands on or beside, lights the edge of the ground it
                 is painted on (one pixel in its own colour over a dark one; THE BORDER IS ONE PIXEL WHERE HE SEES IT, COLOUR IS
                 TERRITORY), a ring on the block it is entered by, and a line round its name. Never under the fog.
     THE CURSOR  a hand over anything a click does something with (a town, a party, a post, a job's mark, a boss's door), the arrow
                 over bare ground, where a click only walks.
     WASD        on a computer W A S D walk his crew a block at a time while held (up, left, down, right on the glass; two held, the
                 diagonal between), on the map's own walk (its minutes, its roads, the camera with him), aimed at the ground so a walk
                 opens nothing it only passes beside (rule 533's root 2); a step into a town's own block enters it. Let go, he stops at
                 the next block.
   [bb] the settlement lights and names itself under the mouse; the cursor says what a click does.
   [analog horror] the edge is a thin tracking line of the town's colour across the tape: the town is there, nothing glows.
   Gate: gates/a_towns_edge_and_wasd_gate.js. ==== */
(function (root) {
  'use strict';
  var TE = root.BohemiaTownEdge = { on: true, hover: null, press: null, party: null, cursor: '', drew: null, door: {}, walk: { held: {}, t: 0, steps: 0, entered: null, last: null } };

  function up(s) { return String(s == null ? '' : s).toUpperCase(); }
  function canvas() { try { return document.getElementById('cv'); } catch (e) { return null; } }
  function toCv(e) { var c = canvas(); if (!c) return null; var r = c.getBoundingClientRect(); if (!r.width) return null;
    return { x: (e.clientX - r.left) * CVW / r.width, y: (e.clientY - r.top) * CVH / r.height }; }
  function onMap() { try { return MODE === 'city' && !SKY && !(LOOP && LOOP.frame && LOOP.frame.style.display === 'block'); } catch (e) { return false; } }
  /* what a click at (sx, sy) would do: the map's own answer (the finger's), never a second rule */
  function whichAt(sx, sy) { try { return root.BohemiaMapFinger && BohemiaMapFinger.which ? BohemiaMapFinger.which(sx, sy) : null; } catch (e) { return null; } }
  function townOf(w) { if (!w || w.what !== 'town') return null; var t = w.t || {}; return t.name ? { name: t.name, x: t.x | 0, y: t.y | 0, tier: t.tier || null, real: t.real || null } : null; }
  function same(a, b) { return (!a && !b) || (a && b && a.name === b.name); }

  /* ---------- the pointer: a mouse's move lights, a finger held lights; the cursor says what a click does ---------- */
  function pointer() {
    var c = canvas(); if (!c || c.__townEdge) return !!c; c.__townEdge = 1;
    var pend = null, queued = false;
    c.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || e.buttons) return;   /* a drag is the camera's */
      pend = e; if (queued) return; queued = true;
      requestAnimationFrame(function () { queued = false; var ev = pend; pend = null; if (!ev) return;
        var p = toCv(ev), w = p && onMap() ? whichAt(p.x, p.y) : null, t = townOf(w);
        var cur = w ? 'pointer' : ''; if (cur !== TE.cursor) { TE.cursor = cur; c.style.cursor = cur; }
        if (!same(t, TE.hover)) { TE.hover = t; try { render(); } catch (e2) {} } });
    });
    c.addEventListener('pointerleave', function () { if (TE.hover) { TE.hover = null; try { render(); } catch (e) {} } if (TE.cursor) { TE.cursor = ''; c.style.cursor = ''; } });
    c.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' || !onMap()) return;
      var p = toCv(e), t = p ? townOf(whichAt(p.x, p.y)) : null; if (!same(t, TE.press)) { TE.press = t; try { render(); } catch (e2) {} } });
    var off = function () { if (TE.press) { TE.press = null; try { render(); } catch (e) {} } };
    c.addEventListener('pointerup', off); c.addEventListener('pointercancel', off);
    return true;
  }

  /* ---------- the edge ---------- */
  function partyTown() { try { var t = townAtDoor(city.x | 0, city.y | 0); return t && t.name ? { name: t.name, x: t.x | 0, y: t.y | 0, tier: t.tier || null } : null; } catch (e) { return null; } }
  function doorOf(t) {   /* the block a walk to it enters by: the map's own (townDoorWalk), kept while he stands still */
    var k = t.name + '@' + (city.x | 0) + ',' + (city.y | 0), d = TE.door[k];
    if (d === undefined) { var w = null; try { w = townDoorWalk(t); } catch (e) {} d = TE.door[k] = w ? w.door : null;
      var ks = Object.keys(TE.door); if (ks.length > 24) delete TE.door[ks[0]]; }
    return d;
  }
  /* its own colour, unless that colour would vanish on the night-dark city (a black or a deep colour): then the map's bone */
  function colourOf(name) {
    var c = null; try { c = mapFactionColour(name); } catch (e) {}
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(c || ''));
    if (!m) return '#f0b44c';
    var L = (0.299 * parseInt(m[1], 16) + 0.587 * parseInt(m[2], 16) + 0.114 * parseInt(m[3], 16)) / 255;
    return L < 0.42 ? '#f2e6c8' : c;
  }
  function edge(t, ox, oy, why) {
    var f = null; try { f = townFoot(t); } catch (e) { f = null; } if (!f) return false;
    try { if (fogHides(t.x, t.y)) return false; } catch (e) {}
    var a = iso(f.x0, f.y0, ox, oy), b = iso(f.x0 + f.n, f.y0, ox, oy), c = iso(f.x0 + f.n, f.y0 + f.n, ox, oy), d = iso(f.x0, f.y0 + f.n, ox, oy);
    if (Math.max(a.sx, b.sx, c.sx, d.sx) < -20 || Math.min(a.sx, b.sx, c.sx, d.sx) > CVW + 20 || Math.max(a.sy, c.sy) < -20 || Math.min(a.sy, c.sy) > CVH + 20) return false;
    var path = function () { g.beginPath(); g.moveTo(Math.round(a.sx) + 0.5, Math.round(a.sy) + 0.5); g.lineTo(Math.round(b.sx) + 0.5, Math.round(b.sy) + 0.5);
      g.lineTo(Math.round(c.sx) + 0.5, Math.round(c.sy) + 0.5); g.lineTo(Math.round(d.sx) + 0.5, Math.round(d.sy) + 0.5); g.closePath(); };
    g.save();
    g.lineJoin = 'miter'; g.globalAlpha = 0.8; g.strokeStyle = 'rgba(8,6,4,0.85)'; g.lineWidth = 3; path(); g.stroke();
    g.globalAlpha = (why === 'party') ? 0.75 : 1; g.strokeStyle = colourOf(t.name); g.lineWidth = 1; path(); g.stroke();
    /* the door it is entered by: a thin ring on that block's ground */
    var dr = why === 'party' ? [city.x | 0, city.y | 0] : doorOf(t);
    if (dr) { var q = iso(dr[0], dr[1], ox, oy), fy = q.sy + TH / 2;
      g.globalAlpha = 0.9; g.strokeStyle = 'rgba(8,6,4,0.8)'; g.lineWidth = 3; g.beginPath(); g.ellipse(q.sx, fy, Math.max(5, TW * 0.32), Math.max(2.5, TW * 0.16), 0, 0, 7); g.stroke();
      g.strokeStyle = '#f2e6c8'; g.lineWidth = 1; g.beginPath(); g.ellipse(q.sx, fy, Math.max(5, TW * 0.32), Math.max(2.5, TW * 0.16), 0, 0, 7); g.stroke(); }
    /* its name, outlined where the map drew it */
    try { for (var i = 0; i < MAP_TOWN_HIT.length; i++) { var h = MAP_TOWN_HIT[i]; if (!h || h.name !== t.name || !h.plate) continue; var P = h.plate;
      g.globalAlpha = 1; g.strokeStyle = colourOf(t.name); g.lineWidth = 1; g.strokeRect(Math.round(P.x) - 0.5, Math.round(P.y) - 0.5, Math.round(P.w) + 1, Math.round(P.h) + 1); break; } } catch (e) {}
    g.restore();
    return { name: t.name, why: why, foot: [f.x0, f.y0, f.n], door: dr ? dr.slice() : null };
  }
  function draw(ox, oy) {
    TE.drew = []; if (!TE.on) return false; pointer();
    if (!onMap()) return false;
    TE.party = partyTown();
    var lit = [], seen = {};
    [[TE.press, 'finger'], [TE.hover, 'mouse'], [TE.party, 'party']].forEach(function (p) { if (p[0] && !seen[p[0].name]) { seen[p[0].name] = 1; lit.push(p); } });
    lit.forEach(function (p) { var r = edge(p[0], ox, oy, p[1]); if (r) TE.drew.push(r); });
    try { MAP_DREW.edges = TE.drew.slice(); } catch (e) {}
    return TE.drew.length > 0;
  }

  /* ---------- WASD: the crew walks while a key is held ---------- */
  var WALK_KEY = { w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0] };
  /* the keys held, read on the glass, turned into one block step on the ground (iso: x - y runs across, x + y runs down) */
  function stepOf(held) {
    var vx = 0, vy = 0; for (var k in held) { vx += WALK_KEY[k][0]; vy += WALK_KEY[k][1]; }
    if (!vx && !vy) return null;
    var gx = vx / 2 + vy, gy = vy - vx / 2, m = Math.max(Math.abs(gx), Math.abs(gy));
    return [Math.round(gx / m), Math.round(gy / m)];
  }
  var TURN = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function groundTown(x, y) { try { var t = townAtDoor(x, y, true); return t && t.name ? t : null; } catch (e) { return null; } }
  /* one way (dx, dy) from where he stands: a town walked into, or a straight run on the ground he can stand on (8 blocks at most, never
     onto a town's ground past the first block: the next press decides that) */
  function plan(dx, dy) {
    var cx = city.x | 0, cy = city.y | 0, nx = cx + dx, ny = cy + dy, here = groundTown(cx, cy), t = null, walk = false;
    try { walk = !!cityWalkable(nx, ny); } catch (e) {}
    t = groundTown(nx, ny) || (walk ? null : (function () { try { return loopTownAt(nx, ny, 0); } catch (e) { return null; } })());
    if (t && t.name && cheb(nx, ny, t.x | 0, t.y | 0) < cheb(cx, cy, t.x | 0, t.y | 0)) return { town: t };   /* a step onto its ground, toward its middle: in */
    if (!walk) return null;
    var end = null, k;
    for (k = 1; k <= 8; k++) { var x = cx + dx * k, y = cy + dy * k; try { if (!cityWalkable(x, y)) break; } catch (e) { break; }
      var tk = groundTown(x, y); if (k > 1 && tk && (!here || here.name !== tk.name)) break; end = [x, y]; }
    if (!end) return null;
    var p = null; try { p = cityRoute(cx, cy, end[0], end[1]); } catch (e) { p = null; }
    if (!p || p.length < 2 || p.length > cheb(cx, cy, end[0], end[1]) + 3) return null;   /* no long way round: the keys walk straight */
    return { path: p, to: end };
  }
  function go(P) {
    if (P.town) { TE.walk.entered = P.town.name; TE.walk.held = {}; try { travelStop(); } catch (e) {} try { townTap(P.town); } catch (e) {} return true; }
    var ok = false, run = function () { return travelPath(P.path, P.to, false); };
    try { ok = root.BohemiaMapFinger && BohemiaMapFinger.ground ? BohemiaMapFinger.ground(run) : run(); } catch (e) { ok = false; }
    if (ok) { try { TE.walk.trav = TRAVEL; } catch (e) {} TE.walk.steps += P.path.length - 1; TE.walk.last = P.to.slice(); }
    return ok;
  }
  /* a key let go, or another one pressed: the walk ends at the next block (the step under way is finished, the rest let go) */
  function cut() {
    try { if (TRAVEL && TRAVEL === TE.walk.trav && TRAVEL.path && TRAVEL.i + 1 < TRAVEL.path.length) {
      TRAVEL.path = TRAVEL.path.slice(0, TRAVEL.i + 1); TRAVEL.to = TRAVEL.path[TRAVEL.path.length - 1].slice(); TE.walk.cuts = (TE.walk.cuts | 0) + 1; } } catch (e) {}
  }
  function tick() {
    TE.walk.t = 0;
    var s = stepOf(TE.walk.held); if (!s) return;
    if (!onMap()) { TE.walk.held = {}; return; }
    try { if (MEET && MEET.up) { TE.walk.held = {}; return; } } catch (e) {}
    var busy = false; try { busy = !!TRAVEL; } catch (e) {}
    if (!busy) {
      var i = 0; for (var k = 0; k < 8; k++) if (TURN[k][0] === s[0] && TURN[k][1] === s[1]) i = k;
      var P = plan(s[0], s[1]) || plan(TURN[(i + 1) % 8][0], TURN[(i + 1) % 8][1]) || plan(TURN[(i + 7) % 8][0], TURN[(i + 7) % 8][1]);   /* a wall ahead: the ways either side of it */
      if (P) go(P); else { TE.walk.blocked = (TE.walk.blocked | 0) + 1; }
    }
    if (stepOf(TE.walk.held)) TE.walk.t = setTimeout(tick, busy ? 60 : 160);
  }
  /* the keys' door (slices/bohemia_ui_materials.js keyMap / keyOff): true when the key is a walk key and was taken */
  function walkKey(k, down, repeat) {
    k = String(k || '').toLowerCase(); if (!WALK_KEY[k]) return false;
    if (!down) { var was = stepOf(TE.walk.held); delete TE.walk.held[k]; var now = stepOf(TE.walk.held);
      if (!now || !was || now[0] !== was[0] || now[1] !== was[1]) cut(); if (now && !TE.walk.t) tick(); return true; }
    if (!onMap()) return false;
    if (repeat && TE.walk.held[k]) return true;
    var before = stepOf(TE.walk.held); TE.walk.held[k] = 1; TE.walk.entered = null;
    var after = stepOf(TE.walk.held); if (before && after && (before[0] !== after[0] || before[1] !== after[1])) cut();
    if (!TE.walk.t) tick();
    return true;
  }
  function status() { return { hover: TE.hover && TE.hover.name, press: TE.press && TE.press.name, party: TE.party && TE.party.name, cursor: TE.cursor, drew: TE.drew, walk: { held: Object.keys(TE.walk.held), steps: TE.walk.steps, entered: TE.walk.entered, last: TE.walk.last, cuts: TE.walk.cuts | 0, blocked: TE.walk.blocked | 0 } }; }
  TE.draw = draw; TE.walkKey = walkKey; TE.stepOf = stepOf; TE.status = status; TE.whichAt = whichAt;
  if (typeof module !== 'undefined' && module.exports) module.exports = TE;
})(typeof window !== 'undefined' ? window : this);
