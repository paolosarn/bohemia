/* ==========================================================================
   WHAT THE FINGER IS ON (FIXES TEN 12/6/26; VAMILY rule 533 (a) (b) (e), rule 534 (a), rule 495 (a) (b))

   PAOLO 12/6: 'clicking to join a settlement has always been this weird, unsure clicking thing, but now it's really messing things
   up: the Mob Museum, the pot and the kitchen and an animal shelter are too close to each other, so when I'm trying to click on the
   pot people or the animal shelter or the kitchen, it registers my click to enter the not-customized settlement of the Mob Museum.'
   EYES SIX, the same root: a finger on the raft opened the town under it.

   MEASURED FIRST (a stranger's game on the demo, a phone upright, THE POT found on the block beside THE MOB MUSEUM, the map's own
   tap code asked at the centre of each thing as drawn), at a block 24 px and 40 px:
     a finger on THE POT's picture           opened THE MOB MUSEUM (both zooms)
     a finger on the ANIMAL SHELTER          opened THE BANK at 24 px (the bank's name plate lies over the shelter's roof)
   THREE ROOTS, each where it lives:
     (1) THE ORDER, NOT THE FINGER, DECIDED. The map asked every town's name plate first, then every town's building, then the
         raft, the posts, the kills and the jobs, each only when nothing before it answered; the first box that held the finger
         won, however far its middle. A boss's place was never asked at all, so a finger on it fell through to the ground.
     (2) THE WALK OPENED WHAT IT ENDED BESIDE. A walk that ended within a block of any town or place opened it (loopArrived's
         loopTownAt(x, y, 1)), whatever the walk was for: the walk to THE POT's door ended beside the museum and the museum opened.
     (3) THE PLACER PILED THEM UP: a boss stood anywhere three blocks from a FACTION town, nothing kept him off a real place, and
         his painting was put on the museum's own block (slices/bohemia_bosses.js placeAt); the real places kept only a block
         between them (THE BANK two blocks from THE MOB MUSEUM, the ANIMAL SHELTER three).
   WHAT THIS FILE OWNS (the one answer to 'what is the finger on', asked by the map's tap, its held finger and every checker):
     - EVERY DRAWN THING THAT ANSWERS A TAP IS A MARK, read from what the frame drew (the map's MAP_TOWN_HIT and MAP_PARTY_HIT, the
       hunters, the raft's, the posts' and the envoys' hits, the kills, the jobs' marks, the bosses' painted places, his map's skulls and fallen
       places). Nothing here draws.
     - THE NEAREST MARK UNDER THE FINGER WINS (533(a)): of the marks whose box holds the finger, the one whose middle is nearest it
       (a name plate is read along its line, so a finger anywhere on the word is on its middle). A small place beside a big town
       wins on its own picture; the town's wide box never swallows it. A NAME IS DRAWN OVER EVERYTHING: a finger on one name is on
       that thing (measured on the strat's tower: Network's name over its gate's post asked which one, and the name is on top).
     - TOO CLOSE TO TELL, A STRIP ASKS (533(b)): when the next mark is within tie_css of the same distance, a small strip over the
       finger asks which one, each with its picture as the map drew it and its name; one tap picks; a tap anywhere else closes it
       and goes nowhere. Never a guess.
     - A WALK REMEMBERS WHAT IT WAS FOR (the arrival, root 2): while a mark's own answer runs, aiming() names it; the map's walk
       keeps it (TRAVEL.aim) and its arrival opens only the town the walk was aimed at, never one it merely ends beside. A tap on
       the bare ground (walk()) only walks (534(a): he always knows where a tap enters and where it only walks).
     - THE THUMB, for the placer (533(c)): apart(a, b) says two blocks' middles stand a thumb apart at the zoom the game opens on
       (play_tw_css, a block 18 px: the same thumb BOSSES FOUR's placer keeps in blocks, boss_map.json apart); the places' restamp
       asks it (engine/bohemia_overmap.js restampRealPlaces, slices/bohemia_real_places.js).
   The numbers are records/target/bb/map_finger.json (the mods law); DEF must equal it (the gate checks).
   ========================================================================== */
(function (root) {
  'use strict';
  var DEF = { thumb_css: 44, tie_css: 12, play_tw_css: 18, picker_max: 4, picker_pic_css: 40 };
  var MF = root.BohemiaMapFinger = { DEF: DEF, N: {}, loaded: false, aim: null, last: null, taps: 0, asked: 0, picked: 0, closed: 0,
    walked: 0, strip: null, open: null, err: null };
  Object.keys(DEF).forEach(function (k) { MF.N[k] = DEF[k]; });
  (function load() {
    try {
      if (typeof fetch !== 'function' || typeof document === 'undefined') return;
      fetch('../records/target/bb/map_finger.json').then(function (r) { return r.json(); }).then(function (j) {
        Object.keys(DEF).forEach(function (k) { if (typeof j[k] === 'number' && j[k] > 0) MF.N[k] = j[k]; });
        MF.loaded = true;
      }).catch(function () {});
    } catch (e) {}
  })();

  /* ---------- the measures ---------- */
  function inBox(b, x, y, pad) { pad = pad || 0; return !!b && b.w > 0 && b.h > 0 && x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad; }
  function mid(b) { return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }
  function rectD(b, x, y) { var m = mid(b); return Math.hypot(x - m.x, y - m.y); }
  /* a name plate is read along its line: a finger anywhere on the word is on its middle (its distance is off the line, and past
     the word's ends) */
  function plateD(b, x, y) { var m = mid(b), half = Math.max(0, b.w / 2 - b.h / 2); return Math.hypot(Math.max(0, Math.abs(x - m.x) - half), y - m.y); }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function up(s) { return String(s == null ? '' : s).toUpperCase(); }

  /* ---------- every mark under the finger, one per thing (its nearest mark), nearest first ---------- */
  function gather(sx, sy) {
    var by = {}, out = [];
    function add(key, kind, name, box, d, go, extra) {
      var c = by[key];
      if (!c) { c = by[key] = { key: key, kind: kind, name: name, d: d, box: box, pic: null, go: go, onName: false }; out.push(c); }
      else if (d < c.d) { c.d = d; c.box = box; }
      if (extra && extra.name === true) { c.onName = c.onName || inBox(box, sx, sy, 0); delete extra.name; }
      if (extra && extra.pic && (!c.pic || extra.pic.w * extra.pic.h > c.pic.w * c.pic.h)) c.pic = extra.pic;
      if (extra) Object.keys(extra).forEach(function (k) { if (k !== 'pic' && c[k] == null) c[k] = extra[k]; });
      return c;
    }
    var cell = null; try { cell = CBcellAt(sx, sy); } catch (e) { cell = null; }
    /* the towns, the valley's places and the region's (the map's own list, what this frame drew) */
    try {
      for (var i = 0; i < MAP_TOWN_HIT.length; i++) { var t = MAP_TOWN_HIT[i]; if (!t) continue;
        var key = t.real ? 'place:' + t.real : 'town:' + up(t.name);
        var go = (function (tt) { return function () { return townTap(tt); }; })(t);
        if (t.plate && inBox(t.plate, sx, sy, 4)) add(key, 'town', t.name, t.plate, plateD(t.plate, sx, sy), go, { t: t, name: true });
        /* a building's picture is taller than its blocks: it is the town's only where the block under the finger is within two of
           the town (its tall art over the blocks behind it), never the open road beside it (RUN 10/24's measurement, kept) */
        if (t.bld && inBox(t.bld, sx, sy, 2) && !(cell && cheb(cell[0], cell[1], t.x, t.y) > 2)) add(key, 'town', t.name, t.bld, rectD(t.bld, sx, sy), go, { t: t, pic: t.bld });
      }
    } catch (e) { MF.err = 'towns: ' + (e && e.message || e); }
    /* the crew coming for him, and the roaming parties */
    try {
      if (typeof HUNT !== 'undefined' && HUNT) {
        var hb = HUNT.box && inBox(HUNT.box, sx, sy, 6) ? HUNT.box : null, hp = HUNT.plateBox && inBox(HUNT.plateBox, sx, sy, 4) ? HUNT.plateBox : null;
        var hh = { id: HUNT.id, hunt: true }, hgo = function () { return partyTap(hh); };
        if (hb) add('party:' + HUNT.id, 'party', HUNT.name, hb, rectD(hb, sx, sy), hgo, { h: hh, pic: hb });
        if (hp) add('party:' + HUNT.id, 'party', HUNT.name, hp, plateD(hp, sx, sy), hgo, { h: hh, name: true });
      }
      for (var j = 0; j < MAP_PARTY_HIT.length; j++) { var p = MAP_PARTY_HIT[j]; if (!p) continue;
        var pgo = (function (ph) { return function () { return partyTap(ph); }; })(p), pname = partyName(p);
        if (p.box && inBox(p.box, sx, sy, 4)) add('party:' + p.id, 'party', pname, p.box, rectD(p.box, sx, sy), pgo, { h: p, pic: p.box });
        if (p.plateBox && inBox(p.plateBox, sx, sy, 4)) add('party:' + p.id, 'party', pname, p.plateBox, plateD(p.plateBox, sx, sy), pgo, { h: p, name: true });
      }
    } catch (e) { MF.err = 'parties: ' + (e && e.message || e); }
    /* the raft and the lake boat (slices/bohemia_rain_raft.js): its own tap, asked at the mark's middle */
    try { var RR = root.BohemiaRainRaft; if (RR && RR.hits) RR.hits.forEach(function (h) { if (!h || !h.s || !inBox(h.box, sx, sy, 6)) return;
      var s = h.s, nm = s.kind === 'boat' ? up(s.name || 'the boat') : 'THE RAFT' + (s.towns && s.towns[0] && s.towns[0].name ? ' · ' + up(s.towns[0].name) : '');
      add('raft:' + s.id, 'raft', nm, h.box, rectD(h.box, sx, sy), moduleGo(function () { return RR.tap; }, h.box), { pic: h.box }); }); } catch (e) { MF.err = 'raft: ' + (e && e.message || e); }
    /* a gang's post (slices/bohemia_gang_posts.js) */
    try { var GP = root.BohemiaGangPosts; if (GP && GP.hits) GP.hits.forEach(function (h) { if (!h) return;
      var nm = up((h.P && h.P.town) || 'a gang') + ' POST', g0 = moduleGo(function () { return GP.tap; }, h.box);   /* WORLD 28 12/6 (rule 545): a road's checkpoint only; a town's gate is not a thing (no hit is made for it) */
      if (h.box && inBox(h.box, sx, sy, 0)) add('post:' + h.id, 'post', nm, h.box, rectD(h.box, sx, sy), g0, { pic: h.box });
      if (h.plate && inBox(h.plate, sx, sy, 4)) add('post:' + h.id, 'post', nm, h.plate, plateD(h.plate, sx, sy), moduleGo(function () { return GP.tap; }, h.plate), { name: true }); }); } catch (e) { MF.err = 'posts: ' + (e && e.message || e); }
    /* a leader's people on the road (slices/bohemia_envoys.js, WORLD 27 12/6s): the first tap reads them, the second goes after them */
    try { var EN = root.BohemiaEnvoys; if (EN && EN.hits) EN.hits.forEach(function (h) { if (!h || !h.box) return;
      var nm = 'THE ENVOYS'; try { if (EN.plate && h.e) nm = up(EN.plate(h.e)); } catch (e) {}
      if (inBox(h.box, sx, sy, 0)) add('envoy:' + h.id, 'envoy', nm, h.box, rectD(h.box, sx, sy), moduleGo(function () { return EN.tap; }, h.box), { pic: h.box });
      if (h.plate && inBox(h.plate, sx, sy, 4)) add('envoy:' + h.id, 'envoy', nm, h.plate, plateD(h.plate, sx, sy), moduleGo(function () { return EN.tap; }, h.plate), { name: true }); }); } catch (e) { MF.err = 'envoys: ' + (e && e.message || e); }
    /* the wild's bands, their carts and their homes (slices/bohemia_wild_bands.js, WORLD THIRTY-ONE, rule 604): the first tap reads a
       band, the second goes after it */
    try { var WBm = root.BohemiaWild; if (WBm && WBm.hits) {
      WBm.hits.forEach(function (h) { if (!h || !h.box) return; var nm = 'THE WILD'; try { nm = up(WBm.kindWord(h.b, WBm.menOf(h.b))); } catch (e) {}
        if (inBox(h.box, sx, sy, 2)) add('wild:' + h.id, 'wild', nm, h.box, rectD(h.box, sx, sy), moduleGo(function () { return WBm.tap; }, h.box), { pic: h.box });
        if (h.plate && inBox(h.plate, sx, sy, 4)) add('wild:' + h.id, 'wild', nm, h.plate, plateD(h.plate, sx, sy), moduleGo(function () { return WBm.tap; }, h.plate), { name: true }); });
      (WBm.cartHits || []).forEach(function (h) { if (!h || !h.box || !inBox(h.box, sx, sy, 2)) return; add('wildcart:' + h.id, 'wild', 'THEIR CART', h.box, rectD(h.box, sx, sy), moduleGo(function () { return WBm.tap; }, h.box), { pic: h.box }); });
      (WBm.homeHits || []).forEach(function (h) { if (!h || !h.box || !inBox(h.box, sx, sy, 2)) return; add('wildhome:' + h.id, 'wild', up(h.h && h.h.name), h.box, rectD(h.box, sx, sy), moduleGo(function () { return WBm.tap; }, h.box), { pic: h.box }); }); } } catch (e) { MF.err = 'wild: ' + (e && e.message || e); }
    /* a kill (slices/bohemia_carcass.js) */
    try { var CA = root.BohemiaCarcass; if (CA && CA.hits) CA.hits().forEach(function (h) { if (!h || !inBox(h, sx, sy, 0)) return;
      var b = { x: h.x, y: h.y, w: h.w, h: h.h };
      add('kill:' + ((h.what && h.what.kill) || (h.x + ',' + h.y)), 'kill', 'THE KILL', b, rectD(b, sx, sy), moduleGo(function () { return CA.tap; }, b), { pic: b }); }); } catch (e) { MF.err = 'kills: ' + (e && e.message || e); }
    /* a job's mark (slices/bohemia_job_kinds.js): the lit card's town is that town; a pack, a camp, a quest's place its own */
    try { var JK = root.BohemiaJobKinds; if (JK && JK.hits) JK.hits().forEach(function (h) { if (!h || !inBox(h, sx, sy, 4)) return;
      var b = { x: h.x, y: h.y, w: h.w, h: h.h }, gj = moduleGo(function () { return JK.tap; }, b);
      if (h.town && h.town.name) { add('town:' + up(h.town.name), 'town', h.town.name, b, rectD(b, sx, sy), gj, { pic: b }); return; }
      var qid = h.quest ? (h.quest.id || h.quest) : '';
      add('job:' + (h.job || '') + ':' + qid + ':' + (h.pack == null ? '' : h.pack), 'job', jobName(h), b, rectD(b, sx, sy), gj, { pic: b }); }); } catch (e) { MF.err = 'jobs: ' + (e && e.message || e); }
    /* a boss's place: the bosses' painting (slices/bohemia_bosses.js), his map's skull and his fallen place's door (bohemia_his_map.js).
       The finger walks to the door he is fought at; standing there, the fight starts (his map's own tick) */
    try { var BB = root.BohemiaBosses, L = BB && BB.last ? BB.last() : null, PL = (L && L.drew && L.drew.places) || [];
      PL.forEach(function (P) { if (!P || !(P.w > 0)) return; var b = { x: P.x, y: P.y, w: P.w, h: P.h }; if (!inBox(b, sx, sy, 0)) return;
        add('boss:' + P.n, 'boss', bossName(P.n, P.down), b, rectD(b, sx, sy), bossGo(P.n), { pic: b }); }); } catch (e) { MF.err = 'bosses: ' + (e && e.message || e); }
    try { var HM = root.BohemiaHisMap, HL = HM && HM.last ? HM.last() : null, D = (HL && HL.drew) || {};
      (D.boss || []).forEach(function (B) { if (!B || !B.box || !inBox(B.box, sx, sy, 2)) return; add('boss:' + B.n, 'boss', bossName(B.n, B.down), B.box, rectD(B.box, sx, sy), bossGo(B.n), { pic: B.box }); });
      (D.placeMarks || []).forEach(function (P) { if (!P || !P.box || !inBox(P.box, sx, sy, 2)) return; add('boss:' + P.n, 'boss', up(P.name), P.box, rectD(P.box, sx, sy), bossGo(P.n), { pic: P.box }); }); } catch (e) { MF.err = 'his map: ' + (e && e.message || e); }
    out.sort(function (a, b) { return a.d - b.d; });
    return out;
  }
  /* a module's own tap, asked at its mark's middle as drawn when the finger came down (the module knows its own first and second tap) */
  function moduleGo(tapOf, box) { var m = mid(box); return function () { var f = tapOf(); return typeof f === 'function' ? f(m.x, m.y) : false; }; }
  function bossGo(n) {
    return function () {
      var HM = root.BohemiaHisMap, S = HM && HM.state ? HM.state() : null, f = S && S.boss && S.boss.found ? S.boss.found[n] : null;
      if (!f) return false;
      try { travelStop(); } catch (e) {}
      return travelTo(0, 0, [f.x | 0, f.y | 0]) || true;
    };
  }
  function bossName(n, down) {
    try { var BB = root.BohemiaBosses, D = BB && BB.data ? BB.data() : null, r = null;
      ((D && D.bosses) || []).forEach(function (x) { if (x && x.n === n) r = x; });
      var place = r && r.place && r.place.name; if (place && down) return up(place);
      if (place) return up(n) + ' · ' + up(place); } catch (e) {}
    return up(n);
  }
  function partyName(p) {
    try { var q = p.p || (typeof partyById === 'function' ? partyById(p.id) : null), f = q && q.from && q.from.faction; if (f) return up(f); } catch (e) {}
    return 'A PARTY';
  }
  function jobName(h) {
    try { var nm = null; if (typeof LOOP !== 'undefined' && LOOP && LOOP.held) LOOP.held.forEach(function (j) { if (j && j.id === h.job) nm = j.title || j.what || null; }); if (nm) return up(nm); } catch (e) {}
    return h.quest ? 'THE QUEST' : 'THE JOB';
  }

  /* ---------- the answer ---------- */
  function run(c) {
    MF.aim = { kind: c.kind, key: c.key, name: c.name };
    try { return c.go() || true; } catch (e) { MF.err = 'go ' + c.key + ': ' + (e && e.message || e); return true; } finally { MF.aim = null; }
  }
  function record(sx, sy, C, how) {
    MF.last = { sx: Math.round(sx), sy: Math.round(sy), how: how, cands: C.map(function (c) { return { key: c.key, kind: c.kind, name: c.name, d: Math.round(c.d * 10) / 10 }; }) };
    try { var w = C[0] || null; root.__MAP_TAP = { sx: Math.round(sx), sy: Math.round(sy), what: w ? w.kind : 'ground', name: w ? w.name : null, key: w ? w.key : null, how: how,
      cands: MF.last.cands.length, towns: MAP_TOWN_HIT.length, parties: MAP_PARTY_HIT.length }; } catch (e) {}
  }
  /* a name is drawn over everything under it: a finger ON one name (inside its plate, no reach) is on that thing alone; on two names
     at once, or on no name, the nearest middles decide and a near-tie asks */
  function tied(C) {
    var named = C.filter(function (c) { return c.onName; });
    if (named.length === 1) return [named[0]];
    var L = named.length > 1 ? named : C, tie = MF.N.tie_css, out = L.filter(function (c) { return c.d - L[0].d < tie; });
    return out.slice(0, MF.N.picker_max);
  }
  /* the map's tap: true when something under the finger answered (the map's ground walk is walk(), below) */
  function tap(sx, sy) {
    MF.taps++;
    try { var RR = root.BohemiaRainRaft; if (RR && RR.ride) { record(sx, sy, [], 'riding'); return true; } } catch (e) {}   /* on the water nothing on the map answers a finger (the raft's own rule) */
    if (MF.open) close('a new tap');
    /* WORLD THIRTY-TWO 12/12 (__THE_MAP_SAYS_LESS__, VAMILY rule 608(b)): a finger on a town's one news mark (the amber diamond after its
       name, slices/bohemia_map_says_less.js) asks what is new there: the map's line says it in words; it does not walk him to the town */
    try { var MLs = root.BohemiaMapLess, nh = MLs && MLs.hitAt ? MLs.hitAt(sx, sy) : null;
      if (nh) { var cN = { key: 'news:' + up(nh.name), kind: 'news', name: up(nh.name), d: 0, go: function () { return MLs.tapMark(nh); } }; record(sx, sy, [cN], 'news'); return run(cN); } } catch (e) { MF.err = 'news: ' + (e && e.message || e); }
    var C = gather(sx, sy);
    if (!C.length) { record(sx, sy, C, 'ground'); return false; }   /* WORLD 28 12/6 (rule 545(c)): a land's name is not a target; the ground under it walks */
    var T = C.length > 1 ? tied(C) : [C[0]];
    if (T.length > 1) { record(sx, sy, C, 'asked'); ask(T, sx, sy); return true; }
    record(sx, sy, C, T[0].onName && T[0] !== C[0] ? 'name' : 'nearest');
    return run(T[0]);
  }
  /* the same question without answering it: the nearest thing under the finger (the held finger, the tower's tap, the checkers) */
  function which(sx, sy) {
    var C = gather(sx, sy), c = C.length > 1 ? tied(C)[0] : C[0]; if (!c) return null;
    if (c.kind === 'town') return { what: 'town', t: c.t || { name: c.name }, name: c.name, key: c.key };
    if (c.kind === 'party') return { what: 'party', h: c.h, name: c.name, key: c.key };
    return { what: c.kind, name: c.name, key: c.key };
  }
  /* a finger on the bare ground: it walks there, and the walk opens nothing it was not aimed at */
  function walk(sx, sy) { MF.walked++; var r = false; run({ kind: 'ground', key: 'ground', name: null, go: function () { r = travelTo(sx, sy); return r; } }); return r; }
  function aiming() { return MF.aim; }
  /* WORLD 28 12/6 (rule 534(b)): a walk another file sets going on the bare ground (the keys' walk, slices/bohemia_town_edge.js) is
     aimed at the ground the way a finger's is: its arrival opens nothing it only ends beside */
  function ground(fn) { MF.walked++; var r = false; run({ kind: 'ground', key: 'ground', name: null, go: function () { r = fn(); return r; } }); return r; }
  /* two blocks a thumb apart at the zoom he plays (their middles on the glass): the placer's question */
  function apart(ax, ay, bx, by, thumb) {
    var tw = MF.N.play_tw_css, th = tw / 2, dx = ((ax - ay) - (bx - by)) * tw / 2, dy = ((ax + ay) - (bx + by)) * th / 2;
    return Math.hypot(dx, dy) >= (thumb || MF.N.thumb_css);
  }

  /* ---------- the strip: which one? ---------- */
  function face() { try { return typeof FACE === 'function' ? FACE('casing') : 'monospace'; } catch (e) { return 'monospace'; } }
  function picOf(c, P) {
    var cv = document.createElement('canvas'), dpr = root.devicePixelRatio || 1; cv.width = Math.round(P * dpr); cv.height = Math.round(P * dpr);
    cv.style.cssText = 'width:' + P + 'px;height:' + P + 'px;display:block;margin:0 auto 3px;background:#0c0a07';
    try { var src = g.canvas, k = src.width / CVW, b = c.pic || c.box, s = Math.min(cv.width / (b.w * k), cv.height / (b.h * k)), w = b.w * k * s, h = b.h * k * s;
      var x = cv.getContext('2d'); x.imageSmoothingEnabled = true;
      x.drawImage(src, Math.round(b.x * k), Math.round(b.y * k), Math.max(1, Math.round(b.w * k)), Math.max(1, Math.round(b.h * k)), (cv.width - w) / 2, (cv.height - h) / 2, w, h); } catch (e) {}
    return cv;
  }
  function ask(T, sx, sy) {
    MF.asked++;
    var el = MF.strip;
    if (!el) {
      el = MF.strip = document.createElement('div'); el.id = 'mapfinger';
      el.style.cssText = 'position:fixed;z-index:8900;display:none;flex-direction:column;padding:5px 6px 6px;background:linear-gradient(#241c13,#120e09);' +
        'border:1px solid rgba(232,220,192,0.55);box-shadow:0 2px 0 #000,inset 0 1px 0 rgba(255,240,210,0.18);color:#e8dcc0;letter-spacing:1px;touch-action:none;user-select:none;-webkit-user-select:none';
      ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'wheel'].forEach(function (ev) { el.addEventListener(ev, function (e) { e.stopPropagation(); }); });
      document.body.appendChild(el);
      /* a tap anywhere else closes it and goes nowhere (it is swallowed: the map never sees it) */
      document.addEventListener('pointerdown', function (e) { if (!MF.open || el.contains(e.target)) return; e.stopPropagation(); e.preventDefault(); close('a tap elsewhere'); }, true);
      document.addEventListener('keydown', function (e) { if (MF.open && e.key === 'Escape') close('escape'); });
    }
    var F = face(), P = MF.N.picker_pic_css;
    el.innerHTML = '';
    var head = document.createElement('div'); head.textContent = 'WHICH ONE?';   /* draft:true */
    head.style.cssText = 'font:700 9px ' + F + ';opacity:0.75;margin:0 1px 4px'; el.appendChild(head);
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:5px'; el.appendChild(row);
    T.forEach(function (c, i) {
      var b = document.createElement('button'); b.type = 'button'; b.dataset.key = c.key; b.dataset.i = i;
      b.style.cssText = 'width:76px;min-height:' + (P + 30) + 'px;padding:4px 3px 5px;background:linear-gradient(#2e251a,#191309);border:1px solid rgba(232,220,192,0.35);' +
        'box-shadow:inset 0 1px 0 rgba(255,240,210,0.16),0 1px 0 #000;color:#e8dcc0;font:700 9px ' + F + ';line-height:1.2;letter-spacing:0.5px;text-align:center;cursor:pointer;word-break:break-word';
      b.appendChild(picOf(c, P));
      var nm = document.createElement('div'); nm.textContent = up(c.name); b.appendChild(nm);
      b.addEventListener('click', function (e) { e.stopPropagation(); pick(c); });
      row.appendChild(b);
    });
    el.style.display = 'flex';
    /* over the finger, never under it, kept on the glass */
    var R = null; try { R = g.canvas.getBoundingClientRect(); } catch (e) {}
    var fx = R ? R.left + sx * R.width / CVW : sx, fy = R ? R.top + sy * R.height / CVH : sy, W = el.offsetWidth, H = el.offsetHeight;
    var vw = root.innerWidth || 390, vh = root.innerHeight || 780, left = Math.max(6, Math.min(vw - W - 6, fx - W / 2)), top = fy - H - 30;
    if (top < 6) top = Math.min(vh - H - 6, fy + 30);
    el.style.left = Math.round(left) + 'px'; el.style.top = Math.round(top) + 'px';
    MF.open = { at: [Math.round(sx), Math.round(sy)], keys: T.map(function (c) { return c.key; }), names: T.map(function (c) { return up(c.name); }), sx: sx, sy: sy,
      box: { left: Math.round(left), top: Math.round(top), w: W, h: H } };
  }
  /* one tap picks: the thing is asked again where the finger was (a mark that moved answers where it is now) */
  function pick(c) {
    var O = MF.open; close(null); MF.picked++;
    var now = null; try { if (O) gather(O.sx, O.sy).forEach(function (x) { if (x.key === c.key) now = x; }); } catch (e) {}
    MF.lastPick = { key: c.key, name: c.name, fresh: !!now };
    return run(now || c);
  }
  function close(why) { if (MF.strip) MF.strip.style.display = 'none'; if (MF.open && why) { MF.closed++; MF.closedWhy = String(why); } MF.open = null; return true; }
  function pickKey(key) { if (!MF.open || !MF.strip) return false; var bs = MF.strip.querySelectorAll('button'); for (var i = 0; i < bs.length; i++) if (bs[i].dataset.key === key) { bs[i].click(); return true; } return false; }

  MF.gather = gather; MF.tap = tap; MF.which = which; MF.walk = walk; MF.aiming = aiming; MF.ground = ground; MF.apart = apart; MF.close = close; MF.pickKey = pickKey;
  MF.plateD = plateD; MF.rectD = rectD;
})(typeof window !== 'undefined' ? window : this);
