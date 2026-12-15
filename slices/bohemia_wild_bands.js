/* ==== __THE_WILD_IS_FULL_OF_BANDS__ (WORLD THIRTY-ONE, 12/11/26; VAMILY rule 604 (a)-(e), 589(c), 536, 499(h)) ====
   PAOLO 12/11: 'I never just see enemies roaming in the wild, like ever, like raider groups or orc groups, undead groups, nomad,
   brigands. That's what I see in Battle Brothers, and I never see anything ever in our game.'
   THE PURE HALF IS engine/bohemia_wild_bands.js (where the homes stand, which band each has out, where it walks). THIS IS THE MAP'S:
     THE HOMES      every hostile kind's camps and lairs, read off the real valley and the land past its edge (records/target/bb/
                    wild_bands.json, the numbers party_math.json 'wild'); the valley's own camps and lairs (WORLD 7's smoke and
                    wrecks) are homes first. A home is a place: drawn where the fog has lifted, its name over it.
     THE BANDS      out from their homes on the clock whether he looks or not, walking their roam and the same way back; drawn the
                    map's own way only inside his sight (mapShows, rule 536): the road crews, the water people, the kids, the
                    heavies and the keepers as their men under their flag (a band of cart_from men or more pulls its cart, rule
                    589(c)), the Mechanic as his robot and him, the Old Order as two of its machines, a lair's beasts as the beasts.
                    Over each band its skulls against his company at a glance (one: fewer than his men; two: about his; three: more).
     A TAP          the first reads it (how many in Battle Brothers' words, what they are, what they are doing, the skulls); the
                    second goes after it. Walking into it is the meet card (who, why, their men against his as faces) and ENGAGE
                    is a fight with exactly those men: the band is rolled once by the fight's own band maker (BohemiaJobDanger.roll,
                    rule 208(e): the band read is the band met) and handed whole.
     THEY SEE HIM   no band sees farther than he does by day (Battle Brothers' developer, records/BOHEMIA_FACTIONS_HOW_FAR_A_COMPANY_
                    SEES_ON_BATTLE_BROTHERS_MAP_10_18_26.md); the beasts and the machines keep their day sight at night. A band that
                    sees him and fears him keeps clear (BohemiaBandStands.weaker, the line his company reads); one that does not
                    comes for him from a minute after the door (nothing forced in the first minute), never past its roam and a
                    little more, never onto a town's ground (a town is safe), and gives up when it has lost him. FALL BACK and it
                    holds off a while.
     BEATEN         a band he beats is gone (kept with the game, by the campaign's code); its home sends the next after a while;
                    an organized band's cart stays on the road with what it carried, one tap takes it (rule 589(c)).
   [bb] Battle Brothers' camps and lairs send roaming parties that wander near home and raid the roads, hunt a weaker company and
   avoid a stronger one; a party reads by its size words; you see only what is in your circle. [analog horror] a band that stands
   still too long at the edge of the circle; a cart left on the road at noon with its lamps on.
   Gate: gates/the_wild_is_full_of_bands_gate.js. Record: records/BOHEMIA_WORLD_THIRTY_ONE_THE_WILD_IS_FULL_OF_BANDS_12_11_26.md.
   ==== */
(function (root) {
  'use strict';
  var WB = root.BohemiaWild = { on: true, D: null, JK: null, BK: null, W: null, homes: null, key: null, slots: {}, bands: {}, react: {}, sizes: {}, rolls: {},
    sel: null, chase: null, chaseT0: 0, hits: [], homeHits: [], cartHits: [], homeSel: null, drew: null, dead: {}, carts: [], said: {}, met: {}, log: [], err: null,
    seenKinds: {}, contacts: 0, lastMeet: null };
  var E = function () { return root.BohemiaWildBands || null; };
  function get(u, k) { try { fetch(u).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) { WB[k] = j; WB.key = null; } }).catch(function () {}); } catch (e) {} }
  get('../records/target/bb/wild_bands.json', 'D');
  get('../records/target/BOHEMIA_JOB_KINDS.json', 'JK');
  get('../records/target/BOHEMIA_BOARD_KINDS.json', 'BK');
  var STORE = 'bohemia.wild.v1';

  /* ---------- small reads of the page ---------- */
  function P() { try { return typeof partyV === 'function' ? partyV('wild') : null; } catch (e) { return null; } }
  function now() { try { return (T.day | 0) * 1440 + (+T.min || 0); } catch (e) { return 0; } }
  function codeOf() { try { return String((typeof WORLD_SEED !== 'undefined' && WORLD_SEED) ? WORLD_SEED : om.seed); } catch (e) { return '0'; } }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function night() { try { return !!isNight(); } catch (e) { return false; } }
  function K(kind) { return (WB.D && WB.D.kinds && WB.D.kinds[kind]) || {}; }
  function Wd(k) { return (WB.D && WB.D.words && WB.D.words[k]) || ''; }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (_m, k) { return o[k] == null ? '' : o[k]; }); }
  function him() { try { return { x: city.x | 0, y: city.y | 0 }; } catch (e) { return { x: 0, y: 0 }; } }
  function townAt(x, y) { try { return typeof townGround === 'function' && !!townGround(x, y); } catch (e) { return false; } }

  /* ---------- the land, as the engine reads it ---------- */
  var RAIL = { rail: 1 };
  function groundOfDistrict(d) {
    var L = WB.BK && WB.BK.districts; if (!L) return null;
    if (!WB.BKmap) { WB.BKmap = {}; L.forEach(function (r) { if (r && r.district) WB.BKmap[r.district] = r.ground; }); }
    return WB.BKmap[d] || null;
  }
  function ground(x, y) {
    var n = om.n | 0;
    if (x >= 0 && y >= 0 && x < n && y < n) {
      var t = om.at(x, y); if (!t) return null; var d = t.district;
      var k = (CITY_PAVED[d] || RAIL[d]) ? 'road' : (TERRAIN_GOING[d] || d === 'wash') ? (d === 'mountain' ? 'rough' : 'open') : 'city';
      return { k: k, d: d, g: groundOfDistrict(d) };
    }
    var R = root.BOH_REGION; if (!R || !R.ready || typeof R.passAt !== 'function') return null;
    var p = R.passAt(x, y), k2 = p === 1 ? 'road' : p === 0 ? 'open' : (p === 2 || p === 4) ? 'rough' : 'water';
    var BG = WB.D && WB.D.beast_ground;
    return { k: k2, d: null, g: (BG && BG.region && BG.region[k2]) || (BG && BG.fallback) || 'open_desert' };
  }
  /* his minutes a block on that ground (the map's own going, without his own scout or his cargo: those are his) */
  function minsAt(x, y) {
    var base = 10.752; try { base = (typeof MIN_PER_CELL === 'number' ? MIN_PER_CELL : 0.084) * (typeof FN === 'number' ? FN : 128); } catch (e) {}
    var g = ground(x, y); if (!g) return base;
    if (g.k === 'road') { var f = 0.5; try { f = PAVED_SPEED.factor || 0.5; } catch (e) {} return base * f; }
    if (g.d) { var tg = TERRAIN_GOING[g.d]; return base * (tg > 0 ? tg : 1); }
    return base * (g.k === 'rough' ? 1.8 : 1);
  }
  function walk(x, y) { try { return !!cityWalkable(x, y); } catch (e) { return false; } }
  function world() {
    var towns = [], places = [], marks = [];
    try { var bs = ctBases() || {}; Object.keys(bs).forEach(function (k) { var b = bs[k]; if (b && k !== 'Custom') towns.push([b.x | 0, b.y | 0]); }); } catch (e) {}
    try { (root.BOH_REGION.places || []).forEach(function (p) { if (p) places.push([p.x | 0, p.y | 0]); }); } catch (e) {}
    try { var S = root.__WORLD_STATE; if (S && S.marks) S.marks.forEach(function (m) { if (m && (m.kind === 'camp' || m.kind === 'lair')) marks.push({ kind: m.kind, x: m.x, y: m.y, name: m.name }); }); } catch (e) {}
    var P0 = P() || {};
    return { n: om.n | 0, ring: P0.ring | 0, walk: walk, ground: ground, mins: minsAt, towns: towns, places: places, marks: marks };
  }

  /* ---------- the homes, once a valley ---------- */
  function ensure() {
    if (!WB.on || !E() || !WB.D || !WB.JK || !WB.BK) return false;
    var P0 = P(); if (!P0) return false;
    var R = root.BOH_REGION; if (!R || !R.ready) return false;
    try { if (typeof om === 'undefined' || !om.n) return false; } catch (e) { return false; }
    var S = root.__WORLD_STATE, key = codeOf() + ':' + om.n + ':' + (R.K | 0) + ':' + (S && S.key ? S.key : '-');
    if (WB.key === key && WB.homes) return true;
    var t0 = (root.performance && performance.now()) || 0;
    WB.W = world();
    try { WB.homes = E().homes(WB.W, WB.D, P0, codeOf(), { beastTable: WB.JK.beasts_by_ground }); } catch (e) { WB.err = 'homes: ' + (e && e.message || e); WB.homes = []; }
    WB.key = key; WB.slots = {}; WB.bands = {}; WB.react = {}; WB.sizes = {}; WB.rolls = {}; WB.sel = null; WB.chase = null;
    WB.ms = Math.round((((root.performance && performance.now()) || 0) - t0) * 10) / 10;
    load();
    return true;
  }
  function load() {
    WB.dead = {}; WB.carts = [];
    try { var s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s && s.code === codeOf()) { WB.dead = s.dead || {}; WB.carts = s.carts || []; } } catch (e) {}
  }
  function save() { try { localStorage.setItem(STORE, JSON.stringify({ code: codeOf(), dead: WB.dead, carts: WB.carts })); } catch (e) {} }

  /* ---------- the bands out now, where they stand ---------- */
  function list() {
    if (!ensure()) return [];
    var t = now(), P0 = P(), C = { M: P0, dead: WB.dead, t0: 1440, code: codeOf() }, out = [], live = {};
    WB.homes.forEach(function (h) {
      var ns = (P0.slots && P0.slots[h.kind]) || 1;
      for (var s = 0; s < ns; s++) {
        var sk = h.id + '#' + s, st = WB.slots[sk] || (WB.slots[sk] = {});
        if (st.L != null && st.L > t) { st.k = null; st.L = null; }   /* the clock went back (a game loaded): walk the slot from its start */
        var b0 = E().bandAt(h, s, t, C, st); if (!b0) continue;
        var b = WB.bands[b0.id];
        if (!b) { b = WB.bands[b0.id] = b0; try { b.path = E().path(b, WB.W, P0, WB.D); } catch (e) { WB.err = 'path: ' + (e && e.message || e); b.path = null; } }
        var r = WB.react[b.id], pos = E().posAt(b, t);
        if (r && r.at) pos = { x: r.at.x, y: r.at.y, fx: r.at.x, fy: r.at.y, dx: r.dx | 0, dy: r.dy | 0, back: false, moving: !!r.moving, mode: r.mode };
        b.at = pos; live[b.id] = 1; out.push(b);
      }
    });
    if (++WB.prune > 400 || WB.prune == null) { WB.prune = 0; Object.keys(WB.bands).forEach(function (id) { if (!live[id]) { delete WB.bands[id]; delete WB.react[id]; } }); }
    return out;
  }
  function byId(id) { var L = list(); for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }

  /* ---------- how many, rolled once by the fight's own band maker ---------- */
  function sizeOf(b) {
    if (WB.sizes[b.id]) return WB.sizes[b.id];
    var P0 = P() || {}, pm = null, n = 3;
    try { pm = partyMath('roaming', { x: b.home.x, y: b.home.y, key: 'wild:' + b.id }); n = pm.count; } catch (e) { pm = null; }
    n = Math.max(2, Math.round(n * ((P0.size && P0.size[b.kind]) || 1)));
    try { var cc = crewCount(); if (loopDay() <= 1 && n > cc + 1) n = cc + 1; } catch (e) {}   /* the first day's line (every party's): the company plus one */
    var want = n;   /* __THE_BEAST_GROWS_WITH_YOU__ (WILD ONE 12/13, rule 637(c)): what the math sends, the roll's ask; the pack is the band maker's */
    try { if (b.kind === 'beasts') { var BL = WB.JK.beast_looks && WB.JK.beast_looks[b.fac]; if (BL && BL.pack_max) n = Math.min(n, BL.pack_max | 0); } } catch (e) {}
    return (WB.sizes[b.id] = { n: n, pm: pm, want: want });
  }
  function rolled(b) {
    if (WB.rolls[b.id]) return WB.rolls[b.id];
    var JD = root.BohemiaJobDanger; if (!JD || !JD.ready || !JD.ready()) { try { if (JD && JD.engine) JD.engine(); } catch (e) {} return null; }
    var z = sizeOf(b), pm = z.pm || {}, r = null;
    try { r = JD.roll({ count: (b.kind === 'beasts' && z.want > z.n) ? z.want : z.n, faction: b.fac || 'brigands', days: pm.days || 1, difficulty: pm.difficulty | 0, over: pm.over || 1, told: b.fac || null }, { key: 'wild:' + b.id, district: districtOf(b.home) }); } catch (e) { r = null; }
    if (!r || !r.band || !r.band.length) return null;
    return (WB.rolls[b.id] = r);
  }
  function districtOf(h) { try { var t = om.at(h.x, h.y); return t ? t.district : null; } catch (e) { return null; } }
  function menOf(b) { var r = WB.rolls[b.id]; return r ? r.band.length : sizeOf(b).n; }
  function wordOf(n) { try { return partyWord(n); } catch (e) { return E().word(n); } }
  function skullsOf(n) { try { return partySkulls(n); } catch (e) { return 2; } }
  function kindWord(b, n) {
    if (b.kind === 'beasts') { try { var r = WB.rolls[b.id], kw = r && root.BohemiaJobDanger && BohemiaJobDanger.kindWord ? BohemiaJobDanger.kindWord(r.band, r.faction) : null; if (kw && !/^MEN?$/.test(kw)) return kw; } catch (e) {}
      var BW = WB.D && WB.D.beast_words; return String((BW && BW[b.fac]) || b.fac || 'BEASTS').toUpperCase(); }
    var k = K(b.kind); return (n === 1 ? k.name : k.names) || String(b.kind).toUpperCase();
  }
  function doingOf(b) {
    var r = WB.react[b.id];
    if (r && r.mode === 'hunt') return Wd('doing_hunt');
    if (r && r.mode === 'flee') return Wd('doing_flee');
    if (r && r.mode === 'held') return Wd('doing_held');
    if (b.at && b.at.back) return Wd('doing_home');
    return K(b.kind).roads ? Wd('doing_raid') : Wd('doing_roam');
  }

  /* ---------- the sight: his, both ways; the night hunters keep their day sight ---------- */
  function heSees(b) { try { return typeof mapSees !== 'function' || !!mapSees(b.at.x, b.at.y); } catch (e) { return true; } }
  function seesHim(b) {
    if (heSees(b)) return true;
    if (!K(b.kind).night_sight || !night()) return false;
    var r = 6; try { r = fogRadius() * 2; } catch (e) {}
    var h = him(); return cheb(b.at.x, b.at.y, h.x, h.y) <= r;
  }

  /* ---------- DRAWN, the map's own way ---------- */
  var FACE = { '1,0': 'SE', '0,1': 'SW', '1,1': 'S', '1,-1': 'E', '-1,0': 'NW', '0,-1': 'NE', '-1,-1': 'N', '-1,1': 'W' };
  function faceOf(b) { var h = him(), dx = b.at.dx, dy = b.at.dy, r = WB.react[b.id];
    if (r && r.mode === 'hunt') { dx = Math.sign(h.x - b.at.x); dy = Math.sign(h.y - b.at.y); }
    return FACE[(dx | 0) + ',' + (dy | 0)] || 'SW'; }
  /* a beast off its own fight sheet, as the hunts draw one */
  function animal(look, face, frame, sx, footY) {
    var JKm = root.BohemiaJobKinds; if (!JKm || !JKm.beastPic) return false;
    var pic = JKm.beastPic(look), im = pic && pic.im, m = pic && pic.m; if (!im || !m) return false;
    var kp = 1, kk = 1; try { kp = MAP_PEOPLE_K; kk = MAP_PERSON_K; } catch (e) {}
    var s = 0.5 * kk * kp * (m.k || 1), row = Math.max(0, ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'].indexOf(face)), w = m.w * s, h = m.h * s;
    g.fillStyle = 'rgba(10,8,6,0.4)'; g.beginPath(); g.ellipse(sx, footY, w * 0.26, w * 0.07, 0, 0, 7); g.fill();
    var sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false;
    if (root.BohemiaSheets) root.BohemiaSheets.draw(g, im, frame * m.w, row * m.h, m.w, m.h, Math.round(sx - m.foot[0] * s), Math.round(footY - m.foot[1] * s), w, h);
    else g.drawImage(im, frame * m.w, row * m.h, m.w, m.h, Math.round(sx - m.foot[0] * s), Math.round(footY - m.foot[1] * s), w, h);
    g.imageSmoothingEnabled = sm;
    try { MAP_DREW.beasts = (MAP_DREW.beasts | 0) + 1; } catch (e) {}
    return { h: h };
  }
  /* how many of them stand on the glass: Battle Brothers draws one figure a party; ours draws their size (two for a few, three for
     some, four for many and more), so a band reads at a glance */
  function figures(n) { var CW = null; try { CW = partyV('count_words'); } catch (e) {} if (!CW || !CW.length) return 2; for (var i = 0; i < CW.length; i++) if (n <= CW[i].hi) return Math.min(SPOTS.length, 2 + i); return SPOTS.length; }
  var SPOTS = [[-3, 1], [7, -2], [-12, -4], [15, -5]];
  function drawBand(b, idx, sx, footY, gq) {
    var kp = 1; try { kp = MAP_PEOPLE_K; } catch (e) {}
    var k = K(b.kind), n = menOf(b), f = faceOf(b), beat = 0; try { beat = mapArtBeat() + idx; } catch (e) {}
    var moving = !!(b.at.moving || (gq && gq.u < 1)), ph = moving ? (((b.at.fx + b.at.fy) * 2) % 1 + 1) % 1 : null, top = 30 * kp, show = figures(n);
    var P0 = P() || {};
    if (k.look === 'beast') {
      var fr = moving ? 1 + ((beat | 0) % 6) : 0, sh = Math.min(3, Math.max(1, Math.min(n, show))), any = false;
      for (var s = sh - 1; s >= 0; s--) { var a = animal(b.fac, f, s === 0 ? fr : (moving ? 1 + ((beat + s * 2) % 6) : 0), sx + SPOTS[s][0] * kp, footY + SPOTS[s][1] * kp); if (a) { any = true; if (s === 0) top = a.h * 0.6; } }   /* a beast's frame is mostly air over its back: the skulls sit just over the animal */   /* sight: a helper: its caller asks (rule 536(f)) */
      return any ? { top: top, kind: 'beast' } : null;   /* its sheet still on the way: nothing, never a skull over nothing */
    }
    /* __NO_OLD_ASSET__ (ASSETS ONE 12/13, rule 634(d), screen law 15; Paolo 12/13: 'What's up with these old ass ugly assets, bruh?'):
       the band's men were BOHEMIA_RIG_PEOPLE's thug, marksman and poacher, COOK THREE's first 3-D tests (10/19: the pink box head, the
       bucket helmet, the pith helmet). Now they are the men the fight itself dresses this faction in (records/target/bb/map_looks.json:
       the kids the kids, the water crew the water crew), and the band appears ONCE, all its men at once, never one by one and never as
       somebody older while their sheets load (mapCrewOf: nobody until every one of them is in) */
    var many = Math.min(show, 4), robot = null, crew = null;
    if (k.look === 'robot') { robot = typeof mapRobotSet === 'function' ? mapRobotSet() : null; if (!robot) return null; }
    if (!(robot && k.two_machines)) {
      var looks = typeof mapBandLooks === 'function' ? mapBandLooks(b.fac) : null;
      if (robot && looks) looks = looks.filter(function (l) { return l !== 'robot'; });
      crew = typeof mapCrewOf === 'function' ? mapCrewOf(looks, 'wild:' + b.id, robot ? many - 1 : many) : null;
      if (!crew || (!crew.length && many > (robot ? 1 : 0))) return null;   /* their sheets still on the way (or none came): nothing, never a stand-in */
    }
    var people = function (i) { var j = robot ? i - 1 : i; return crew && crew.length ? crew[((j % crew.length) + crew.length) % crew.length] : null; };
    var cart = k.cart && P0.cart_from > 0 && n >= P0.cart_from && typeof mapWagonPart === 'function' ? { load: ['gear', 'rounds', 'food', 'meds'][idx % 4] } : null;
    var lead = null;
    for (var i = many - 1; i >= 0; i--) {
      var set = robot && (i === 0 || k.two_machines) ? robot : people(i);
      if (!set) continue;
      if (i === 0 && cart) mapWagonPart(cart, f, sx + SPOTS[0][0] * kp, footY + SPOTS[0][1] * kp, 'back');
      var L = mapPersonDraw(set, f, beat + i, sx + SPOTS[i][0] * kp, footY + SPOTS[i][1] * kp, ph == null ? null : (ph + i * 0.37) % 1);   /* sight: a helper: its caller asks (rule 536(f)) */
      if (i === 0) { lead = L; if (cart) mapWagonPart(cart, f, sx + SPOTS[0][0] * kp, footY + SPOTS[0][1] * kp, 'front'); }
    }
    if (!lead) return null;   /* the people's sheets still on the way: nothing, never a flag over nobody */
    top = lead.h + 8 * kp;
    try { mapFlagDraw(sx - 11 * kp, footY + kp, top, k.flag || '#6b5b44', beat, moving); } catch (e) {}
    try { if (MAP_DREW && MAP_DREW.art) MAP_DREW.art.partyPeople += Math.min(show, 4); } catch (e) {}
    return { top: top, kind: k.look, cart: !!cart };
  }
  /* the skulls over a band, always (his company against them at a glance): pale one, amber two, red three */
  var SK = ['#cdb98e', '#cdb98e', '#e2b45a', '#ff6a4f'];
  /* __THE_MAP_MARKERS_ARE_REAL__ (MARKERS ONE 12/15, ask row 1229: information rides as the map's own label, never a glyph floating
     over a man): the skulls are the map's tape, the party plate's own (UI FIFTEEN's black strip, the colour a pixel late), its skulls
     after nothing, one strip, the colour the danger's; MARKERS.on = false is the way before (a dark square behind each skull) */
  function skullsAt(sx, y, n) {
    var c = skullsOf(n), w = c * 8;
    if (root.MARKERS && root.MARKERS.on === false) { for (var i = 0; i < c; i++) { try { g.fillStyle = 'rgba(14,11,8,0.7)'; g.fillRect(Math.round(sx - w / 2 + i * 8) - 1, Math.round(y) - 1, 8, 9); mapSkull(Math.round(sx - w / 2 + i * 8), Math.round(y) - 1, SK[c]); } catch (e) {} } return c; }
    try { var x0 = Math.round(sx - w / 2) - 3, y0 = Math.round(y) - 2;
      g.fillStyle = 'rgba(15,16,19,0.86)'; g.fillRect(x0, y0, w + 5, 10);
      for (var j = 0; j < c; j++) { mapSkull(x0 + 3 + j * 8 + 1, y0 + 1, 'rgba(255,46,72,.4)'); mapSkull(x0 + 3 + j * 8, y0 + 1, SK[c]); }
      WB.tapes = (WB.tapes | 0) + 1; } catch (e) {}
    return c;
  }
  /* a home: a place, drawn where the fog has lifted (Battle Brothers marks a camp once found); the valley's own landmark homes are
     already drawn by their painter (WORLD 7), so only the name of whose they are rides there */
  function drawHome(h, ox, oy) {
    var q = iso(h.x, h.y, ox, oy); if (q.sx < -40 || q.sx > CVW + 40 || q.sy < -60 || q.sy > CVH + 60) return null;
    var u = Math.max(1, Math.min(4, Math.round(TW / 9))), fy = q.sy + TH / 2, k = K(h.kind), col = k.flag || '#6b5b44';
    /* __THE_MAP_MARKERS_ARE_REAL__ (MARKERS ONE 12/15, ask row 1229; Paolo, his red circles round three of these: 'THESE FUCKING SLOP
       LOGOS'): a camp is its tents, its fire and its banner in the band's own colour with two of its men at the fire; a robot yard its
       dead machines, its lamp and its banner; a lair the van the beast dragged off the road, the bones and the dug hollow; modelled and
       rendered at the map's own camera (slices/bohemia_map_markers_real.js). Nothing stands in while the sheet loads (screen law 15) */
    var RM = root.BohemiaMarkers && root.MARKERS && root.MARKERS.on !== false ? root.BohemiaMarkers : null;
    if (!h.mark && RM) {
      var rid = h.kind === 'beasts' ? 'lair' : k.look === 'robot' ? 'yard' : 'camp';
      var rb = RM.draw(RM.pick(rid, h.x, h.y), q.sx, fy, { tint: h.kind === 'beasts' ? null : col, gx: h.x, gy: h.y });
      if (rb && !rb.off && rid === 'camp') keepers(h, rb);
      if (rb && !rb.off) { var bx0 = { x: rb.x, y: rb.y, w: rb.w, h: rb.h };
        if (WB.homeSel === h.id) { var who0 = h.kind === 'beasts' ? kindWord({ kind: 'beasts', fac: h.fac, id: '' }, 2) : (K(h.kind).names || h.kind);
          var pb0 = plate(fill(Wd('home_plate'), { name: h.name, kind: String(who0).toUpperCase() }), q.sx, rb.y, h.kind === 'beasts' ? '#ff8f7a' : '#efe6d2');
          if (pb0) bx0 = { x: Math.min(bx0.x, pb0.x), y: pb0.y, w: Math.max(bx0.w, pb0.w), h: rb.y + rb.h - pb0.y }; }
        return bx0; }
      return null;
    }
    if (!h.mark && !RM) {
      g.save();
      if (h.kind === 'beasts') {   /* a lair: a dragged wreck, bones round it */
        g.fillStyle = '#6b3b22'; g.fillRect(Math.round(q.sx - 5 * u), Math.round(fy - 3 * u), 10 * u, 3 * u); g.fillStyle = '#8e5634'; g.fillRect(Math.round(q.sx - 4 * u), Math.round(fy - 4 * u), 7 * u, u);
        g.fillStyle = '#d9d1bd'; [[-7, 0], [6, -1], [3, 1], [-2, 1]].forEach(function (p) { g.fillRect(Math.round(q.sx + p[0] * u), Math.round(fy + p[1] * u), u, u); });
      } else if (k.look === 'robot') {   /* a yard of dead machines: two grey hulks and a lamp */
        g.fillStyle = '#3e3a36'; g.fillRect(Math.round(q.sx - 6 * u), Math.round(fy - 4 * u), 5 * u, 4 * u); g.fillRect(Math.round(q.sx + 1 * u), Math.round(fy - 3 * u), 5 * u, 3 * u);
        g.fillStyle = '#7d7a73'; g.fillRect(Math.round(q.sx - 5 * u), Math.round(fy - 5 * u), 3 * u, u);
        g.fillStyle = night() ? '#9fe08a' : '#4d6b4f'; g.fillRect(Math.round(q.sx + 3 * u), Math.round(fy - 6 * u), u, u);
      } else {   /* a camp: a tarp, a fire */
        g.fillStyle = '#5c5144'; g.beginPath(); g.moveTo(q.sx - 6 * u, fy); g.lineTo(q.sx - 1 * u, fy - 6 * u); g.lineTo(q.sx + 4 * u, fy); g.closePath(); g.fill();
        g.fillStyle = col; g.fillRect(Math.round(q.sx - 2 * u), Math.round(fy - 6 * u), u, u);
        g.fillStyle = night() ? '#ffd27a' : '#ff8a2a'; g.fillRect(Math.round(q.sx + 5 * u), Math.round(fy - 2 * u), 2 * u, 2 * u);
      }
      /* its flag on a pole: whose ground this is */
      g.fillStyle = '#1f1b19'; g.fillRect(Math.round(q.sx - 8 * u), Math.round(fy - 12 * u), u, 12 * u);
      if (h.kind !== 'beasts') { g.fillStyle = col; g.fillRect(Math.round(q.sx - 7 * u), Math.round(fy - 12 * u), 4 * u, 3 * u); }
      g.restore();
    }
    var box = { x: q.sx - 10 * u, y: fy - 14 * u, w: 20 * u, h: 16 * u };
    /* WORLD THIRTY-TWO 12/12 (__THE_MAP_SAYS_LESS__, VAMILY rule 608(c), Battle Brothers first: a camp or a lair carries no words on its
       map; pointing at it says what it is): its name only once he taps it (was: every home named from TW 14, 'THE LONG TABLE · THE FLOCK') */
    if (WB.homeSel === h.id) {   /* its name, through the map's own plates (a name never covers another: __NO_NAME_COVERS_ANOTHER__) */
      var who = h.kind === 'beasts' ? kindWord({ kind: 'beasts', fac: h.fac, id: '' }, 2) : (K(h.kind).names || h.kind);
      var pb = plate(fill(Wd('home_plate'), { name: h.name, kind: String(who).toUpperCase() }), q.sx, fy - 14 * u, h.kind === 'beasts' ? '#ff8f7a' : '#efe6d2');
      if (pb) box = { x: Math.min(box.x, pb.x), y: pb.y, w: Math.max(box.w, pb.w), h: box.y + box.h - pb.y };
    }
    return box;
  }
  /* __THE_MAP_MARKERS_ARE_REAL__: a camp's keepers, two of the band's own men at its fire, at the camp's own scale (half a man beside
     a band on the road, like every marker), idling on the beat; they appear with the camp's sheet and theirs, never as anybody else */
  function keepers(h, rb) {
    if (typeof mapCrewOf !== 'function' || typeof mapBandLooks !== 'function' || typeof mapPersonDraw !== 'function' || !rb.fire) return 0;
    var crew = null; try { crew = mapCrewOf(mapBandLooks(h.kind), 'home:' + h.id, 2); } catch (e) { crew = null; }
    if (!crew || !crew.length) return 0;
    var k0 = 1; try { k0 = MAP_PEOPLE_K; } catch (e) {}
    var kz = rb.z * 98 / (56 * (typeof MAP_PERSON_K === 'number' ? MAP_PERSON_K : 2 / 3) * 100 / 112) * 0.5, beat = 0; try { beat = mapArtBeat(); } catch (e) {}
    var spots = [[-10, 3, 'SE'], [9, -3, 'SW']], n = 0;
    try { root.MAP_PEOPLE_K = kz; } catch (e) {}
    try { for (var i = 0; i < Math.min(2, crew.length); i++) { var sx = rb.fire[0] + spots[i][0] * rb.z * 3, sy = rb.fire[1] + spots[i][1] * rb.z * 3;
      if (mapPersonDraw(crew[i % crew.length], spots[i][2], beat + i * 2, sx, sy)) n++; } } catch (e) {}
    try { root.MAP_PEOPLE_K = k0; } catch (e) {}
    WB.keepers = (WB.keepers | 0) + n;
    return n;
  }
  /* a name on the map, the map's own way: into its plates, which keep every name off every other and off his crew */
  function plate(t, sx, topY, col) {
    try { g.font = '700 9px ' + FACE_FONT(); var w = g.measureText(t).width, box = { x: sx - w / 2 - 3, y: topY - 13, w: w + 6, h: 11 };
      MAP_PLATES.push({ t: t, lx: sx - w / 2 - 3, ly: topY - 13, w: w, col: col, sx: sx, cy: topY, r: 6, box: box, wild: true }); return box; } catch (e) { return null; }
  }
  function FACE_FONT() { try { return typeof FACE === 'function' ? FACE('casing') : 'monospace'; } catch (e) { return 'monospace'; } }
  /* a cart left on the road after a band he beat */
  function drawCart(c, ox, oy) {
    var q = iso(c.x, c.y, ox, oy); if (q.sx < -40 || q.sx > CVW + 40 || q.sy < -60 || q.sy > CVH + 60) return null;
    var kp = 1; try { kp = MAP_PEOPLE_K; } catch (e) {}
    var fy = q.sy + TH / 2 + 2, ok = typeof mapWagonPart === 'function' && mapWagonPart({ load: 'gear' }, 'SW', q.sx, fy, 'back');
    if (ok) mapWagonPart({ load: 'gear' }, 'SW', q.sx, fy, 'front');
    else { g.fillStyle = '#6b3b22'; g.fillRect(Math.round(q.sx - 8 * kp), Math.round(fy - 8 * kp), 16 * kp, 7 * kp); }
    var py = fy - 34 * kp;   /* __THE_MAP_SAYS_LESS__ (rule 608(c)): the cart is its own mark, no 'THEIR CART' over it; a tap takes it */
    return { x: q.sx - 18 * kp, y: py, w: 36 * kp, h: fy - py + 4 };
  }

  function draw(ox, oy) {
    WB.hits = []; WB.homeHits = []; WB.cartHits = [];
    if (!ensure()) return false;
    var L = list(), moving = false, dr = { out: L.length, places: 0, drawn: 0, hid: 0, fog: 0, kinds: {}, hunting: 0, carts: 0, figures: 0 }, kp = 1, nowMs = (root.performance && performance.now()) || 0;
    try { kp = MAP_PEOPLE_K; } catch (e) {}
    /* the homes (places) and the carts (things), where the fog has lifted */
    WB.homes.forEach(function (h) { try { if (typeof fogHides === 'function' && fogHides(h.x, h.y)) return; } catch (e) {} var bx = drawHome(h, ox, oy); if (bx) { dr.places++; WB.homeHits.push({ id: h.id, h: h, box: bx }); } });
    var t = now(); WB.carts = WB.carts.filter(function (c) { return c && t < c.until; });
    WB.carts.forEach(function (c) { try { if (typeof fogHides === 'function' && fogHides(c.x, c.y)) return; } catch (e) {} var bx = drawCart(c, ox, oy); if (bx) { dr.carts++; WB.cartHits.push({ id: c.id, c: c, box: bx }); } });
    /* __NO_OLD_ASSET__ (ASSETS ONE 12/13, rule 634(d)): a band waits, invisible, until all its men are in; so the men of every band near
       him (three times his sight) are asked before it walks into his sight, and it appears as itself the moment it does */
    var H0 = him(), warmR = 18; try { warmR = Math.max(12, Math.round(fogRadius() * 3)); } catch (e) {}
    L.forEach(function (b, i) {
      var p = b.at;
      try { if (b.kind !== 'beasts' && cheb(p.x, p.y, H0.x, H0.y) <= warmR && typeof mapCrewOf === 'function') { var kw = K(b.kind);
          if (kw.look === 'robot' && typeof mapRobotSet === 'function') mapRobotSet();
          if (!(kw.look === 'robot' && kw.two_machines)) mapCrewOf(mapBandLooks(b.fac), 'wild:' + b.id, Math.min(figures(menOf(b)), 4)); } } catch (e) {}
      try { if (typeof fogHides === 'function' && fogHides(p.x, p.y)) { dr.fog++; return; } } catch (e) {}
      var seen = heSees(b);
      if (!(typeof mapShows === 'function' ? mapShows('wild', p.x, p.y, seen) : seen)) { dr.hid++; return; }   /* rule 536: only inside his sight */
      if (cheb(p.x, p.y, b.home.x, b.home.y) === 0 && !p.moving && !WB.react[b.id]) return;   /* at home: part of its camp */
      var gq = { x: p.fx, y: p.fy, u: 1 };
      try { if (typeof partyGlidePos === 'function') { gq = partyGlidePos('wild:' + b.id, p.x, p.y, nowMs); if (gq.u < 1) moving = true; } } catch (e) {}
      var q = iso(gq.x, gq.y, ox, oy); if (q.sx < -40 || q.sx > CVW + 40 || q.sy < -60 || q.sy > CVH + 80) return;
      var fy = q.sy + TH / 2; try { fy -= mapStandLift(p.x, p.y); } catch (e) {}
      try { MAP_DEPTH.ref = mapDepthRef(p.x, p.y); } catch (e) {}
      var d = null; try { d = drawBand(b, i, q.sx, fy + 2, gq); } catch (e) { WB.err = 'draw: ' + (e && e.message || e); }
      try { MAP_DEPTH.ref = null; } catch (e) {}
      if (!d) return;
      rolled(b);   /* the band is rolled once the first time it is seen, so what he reads is what he meets (a few ms, once a band) */
      var n = menOf(b), topY = fy - d.top - 2;
      skullsAt(q.sx, topY - 9, n);
      dr.drawn++; dr.kinds[b.kind] = (dr.kinds[b.kind] | 0) + 1; dr.figures += figures(n); WB.seenKinds[b.kind] = (WB.seenKinds[b.kind] | 0) + 1;
      var r = WB.react[b.id]; if (r && r.mode === 'hunt') dr.hunting++;
      var box = { x: q.sx - 20 * kp, y: topY - 10, w: 40 * kp, h: fy - topY + 14 }, hh = { id: b.id, b: b, box: box, plate: null };
      if (WB.sel === b.id || (r && r.mode === 'hunt')) {
        try { hh.plate = partyPlatePush('wild:' + b.id, q.sx, topY - 10, { count: wordOf(n) + ' ' + kindWord(b, n), skulls: skullsOf(n), going: doingOf(b) });
          if (r && r.mode === 'hunt' && MAP_PLATES.length) MAP_PLATES[MAP_PLATES.length - 1].col = '#ff8f7a'; } catch (e) {}
      }
      WB.hits.push(hh);
    });
    WB.drew = dr; try { MAP_DREW.wild = dr; } catch (e) {}
    return moving;
  }

  /* ---------- a finger: read it, then go after it ---------- */
  function inBox(b, sx, sy, pad) { pad = pad || 0; return !!b && sx >= b.x - pad && sx <= b.x + b.w + pad && sy >= b.y - pad && sy <= b.y + b.h + pad; }
  function tap(sx, sy) {
    /* the band under the finger nearest its middle (boxes overlap where bands stand close) */
    var pick = null; WB.hits.forEach(function (q) { if (!inBox(q.box, sx, sy, 2) && !inBox(q.plate, sx, sy, 4)) return; var bx = inBox(q.plate, sx, sy, 4) ? q.plate : q.box, dd = Math.hypot(sx - (bx.x + bx.w / 2), sy - (bx.y + bx.h / 2)) - (bx === q.plate ? 1000 : 0); if (!pick || dd < pick.d) pick = { h: q, d: dd }; });
    if (pick) { var b = pick.h.b;
      if (WB.sel !== b.id) { WB.sel = b.id; WB.homeSel = null; var n = menOf(b); root.__WILD_LOOK = { id: b.id, kind: b.kind, fac: b.fac, men: n, word: wordOf(n), what: kindWord(b, n), skulls: skullsOf(n), doing: doingOf(b), home: b.home.name, rolled: !!WB.rolls[b.id] }; try { render(); } catch (e) {} return true; }
      WB.sel = null; WB.chase = b.id; WB.chaseT0 = now();
      var p = b.at; if (cheb(p.x, p.y, city.x, city.y) <= 1) { contact(b, 'chase'); return true; }
      try { travelStop(); travelTo(0, 0, [p.x, p.y]); } catch (e) {} return true; }
    for (var j = WB.cartHits.length - 1; j >= 0; j--) { var c = WB.cartHits[j]; if (!inBox(c.box, sx, sy, 2)) continue;
      if (cheb(c.c.x, c.c.y, city.x, city.y) <= 1) { takeCart(c.c); return true; }
      WB.toCart = c.c.id; try { travelStop(); travelTo(0, 0, [c.c.x, c.c.y]); } catch (e) {} return true; }
    for (var k = WB.homeHits.length - 1; k >= 0; k--) { var hm = WB.homeHits[k]; if (!inBox(hm.box, sx, sy, 2)) continue;
      WB.homeSel = WB.homeSel === hm.id ? null : hm.id; WB.sel = null; root.__WILD_HOME_LOOK = { id: hm.id, name: hm.h.name, kind: hm.h.kind, fac: hm.h.fac }; try { render(); } catch (e) {} return true; }
    return false;
  }
  /* rule 533(a): how far the finger is from the middle of the nearest of this file's marks under it */
  function hitAt(sx, sy) {
    var best = null; var all = WB.hits.concat(WB.cartHits).concat(WB.homeHits);
    all.forEach(function (h) { var b = h.box; if (!inBox(b, sx, sy, 2) && !(h.plate && inBox(h.plate, sx, sy, 4))) return; var d = Math.hypot(sx - (b.x + b.w / 2), sy - (b.y + b.h / 2)); if (!best || d < best.d) best = { d: d, h: h }; });
    if (!best) return null;
    var h = best.h, name = h.b ? (wordOf(menOf(h.b)) + ' ' + kindWord(h.b, menOf(h.b))) : h.c ? Wd('cart_name') : (h.h && h.h.name) || 'THE WILD';
    return { d: best.d, name: name, key: 'wild:' + (h.id || ''), box: h.box, go: function () { return tap(sx, sy); } };
  }

  /* ---------- THEY SEE HIM: the hunt and the keeping clear, on the clock ---------- */
  function started() { var H = (P() || {}).hunt || {}; try { return H.from_s != null && !!HUNT_T0 && performance.now() - HUNT_T0 >= H.from_s * 1000; } catch (e) { return false; } }
  function busy() { try { if (LOOP.fighting || (typeof MEET !== 'undefined' && MEET.up) || CITY_CONTACT_POSTED) return true; } catch (e) {} try { if (LOOP.frame && LOOP.frame.style.display === 'block' && !(typeof CAMP !== 'undefined' && CAMP && CAMP.on)) return true; } catch (e) {} return false; }
  function tick(mins) {
    if (!(mins > 0) || !ensure() || busy()) return;
    heardTheCard();
    var P0 = P(), H = P0.hunt || {}, me = him(), t = now(), L = list(), pm = null, st = started(), Rm = null;
    try { pm = partyMath('roaming', { x: me.x, y: me.y }); Rm = partyV('roaming'); } catch (e) { pm = null; }
    L.forEach(function (b) {
      var p = b.at, d = cheb(p.x, p.y, me.x, me.y), r = WB.react[b.id];
      if (d > 30 && !r) return;
      var n = menOf(b), sees = seesHim(b), fears = false, more = false;
      try { fears = !!(pm && root.BohemiaBandStands && BohemiaBandStands.weaker(n, pm, 'wild', Rm)); } catch (e) {}
      more = skullsOf(n) >= 3;   /* Battle Brothers: it hunts a weaker company and runs from a stronger one; about even, it goes by (three skulls: more than his men and one) */
      var rr = P0.roam && P0.roam[b.kind]; if (!rr) return;
      var leash = rr[1] + (H.leash_more | 0), mode = null, calm = r && r.calm && t < r.calm;
      if (sees && fears) mode = 'flee';
      else if (sees && more && st && !calm && hunter(b) && t >= (WB.quiet || 0) && cheb(p.x, p.y, b.home.x, b.home.y) <= leash && !townAt(me.x, me.y)) mode = 'hunt';
      else if (r && r.mode === 'hunt' && sees && !calm) mode = 'hunt';   /* one already coming keeps coming while it sees him */
      if (mode) {
        if (!r) r = WB.react[b.id] = { at: { x: p.x, y: p.y }, carry: 0, lost: 0 };
        if (r.mode !== mode) { r.mode = mode; r.since = t; said(b, mode); }
        r.lost = 0;
      } else if (r && (r.mode === 'hunt' || r.mode === 'flee')) { if (++r.lost > (H.lost_steps | 0)) r.mode = 'back'; }   /* lost him: back to its own way */
      if (!r) return;
      if (r.mode === 'held' && t >= (r.until || 0)) r.mode = 'back';
      r.carry += mins; r.moving = false;
      var pace = (P0.pace && P0.pace[b.kind]) || 1;
      for (var guard = 0; guard < 16; guard++) {
        var cost = minsAt(r.at.x, r.at.y) * pace; if (r.carry < cost) break;
        var nx = null;
        if (r.mode === 'hunt') { if (cheb(r.at.x, r.at.y, me.x, me.y) <= 1) { r.carry = 0; break; }
          nx = E().stepFrom(r.at, me, true, WB.W, townAt); if (nx && cheb(nx.x, nx.y, b.home.x, b.home.y) > leash) nx = null; }
        else if (r.mode === 'flee') nx = E().stepFrom(r.at, me, false, WB.W, townAt);
        else if (r.mode === 'back') { var pp = E().posAt(b, t); if (cheb(r.at.x, r.at.y, pp.x, pp.y) <= 1) { delete WB.react[b.id]; r = null; break; }
          nx = E().stepFrom(r.at, pp, true, WB.W, null); if (!nx) { delete WB.react[b.id]; r = null; break; } }
        if (!nx) { r.carry = 0; break; }
        r.dx = nx.x - r.at.x; r.dy = nx.y - r.at.y; r.at = nx; r.carry -= cost; r.moving = true;
      }
    });
    meetIfNear(false);
  }
  /* only a share of the bands are hunters (its own die, never the page's): the rest go by */
  function hunter(b) { var H = (P() || {}).hunt || {}, sh = +H.share || 0; return (E().hash('hunts:' + b.id) % 1000) / 1000 < sh; }
  /* the road line says it once a band a day: a band that turned to come for him or to keep clear (nothing pops up) */
  function said(b, mode) {
    if (mode !== 'hunt' && mode !== 'flee') return;
    var key = b.id + ':' + mode; if (WB.said[key]) return; WB.said[key] = 1;
    var n = menOf(b), t = fill(Wd('seen_road'), { word: wordOf(n), kind: kindWord(b, n), home: b.home.name }) + ' ' + (mode === 'hunt' ? Wd('doing_hunt') : Wd('doing_flee')) + '.';
    try { if (typeof travelSay === 'function' && heSees(b)) travelSay(t.charAt(0) + t.slice(1).toLowerCase()); } catch (e) {}
    WB.log.push({ id: b.id, mode: mode, t: now() }); if (WB.log.length > 40) WB.log.shift();
  }

  /* ---------- the meeting: the meet card, then the fight with exactly those men ---------- */
  function meetIfNear(walked) {
    if (busy()) return false;
    var me = him(); if (townAt(me.x, me.y)) return false;   /* a town is safe: they wait off its ground */
    var L = list(), t = now();
    L = L.filter(function (q) { return q.id === WB.chase; }).concat(L.filter(function (q) { return q.id !== WB.chase; }));   /* the one he went after first */
    for (var i = 0; i < L.length; i++) { var b = L[i], r = WB.react[b.id], d = cheb(b.at.x, b.at.y, me.x, me.y);
      if (d > 1) continue;
      var mine = WB.chase === b.id, hunting = r && r.mode === 'hunt';
      if (!mine && !hunting) continue;
      if (WB.met[b.id] && t - WB.met[b.id] < 60) continue;
      return contact(b, mine ? 'chase' : 'hunt');
    }
    /* the one he went after: walked on when it moved */
    if (WB.chase) { var c = byId(WB.chase);
      if (!c) { WB.chase = null; }
      else if (t - WB.chaseT0 > 240 || (!heSees(c) && t - WB.chaseT0 > 60)) { WB.chase = null; try { travelStop(); loopSay('Lost them.'); } catch (e) {} }
      else if (walked) { try { var to = TRAVEL && TRAVEL.to; if (!to || cheb(to[0], to[1], c.at.x, c.at.y) > 1) travelTo(0, 0, [c.at.x, c.at.y]); } catch (e) {} } }
    if (WB.toCart) { var cc = WB.carts.filter(function (q) { return q.id === WB.toCart; })[0]; if (!cc) WB.toCart = null; else if (cheb(cc.x, cc.y, me.x, me.y) <= 1) takeCart(cc); }
    return false;
  }
  function step(walked) { if (!ensure()) return false; heardTheCard(); return meetIfNear(!!walked); }
  function contact(b, how) {
    var r0 = rolled(b), n = r0 ? r0.band.length : sizeOf(b).n, z = sizeOf(b), pm = {};
    try { pm = JSON.parse(JSON.stringify(z.pm || partyMath('roaming', { x: b.at.x, y: b.at.y }))); } catch (e) { pm = {}; }
    pm.count = n; pm.word = wordOf(n); pm.faction = r0 ? r0.faction : (b.fac || 'brigands'); pm.told = b.fac || null;
    if (r0) { pm.band = r0.band.slice(); pm.rolled = true; }
    var beast = b.kind === 'beasts', roster = []; for (var i = 0; i < n; i++) roster.push({ arch: beast ? 'beast' : 'human' });
    var label = fill(Wd('meet_label'), { kind: kindWord(b, n), home: b.home.name });
    var msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: label, faction: null, draft: true, roster: roster, party: pm, told: b.fac || null, street: true,
      why: 'wild:' + b.id, at: { gx: city.x | 0, gy: city.y | 0 }, wild: { id: b.id, kind: b.kind, home: b.home.name, how: how } };
    WB.met[b.id] = now(); WB.chase = null; WB.sel = null;
    var ok = false;
    try { travelStop(); } catch (e) {}
    try { MEET.walk++; } catch (e) {}
    try { ok = !!cityHandOver(msg); } catch (e) { WB.err = 'hand: ' + (e && e.message || e); } finally { try { MEET.walk--; } catch (e) {} }
    if (ok) { var Hq = (P() || {}).hunt || {}; WB.quiet = now() + (+Hq.quiet_h || 0) * 60; WB.contacts++; WB.lastMeet = { id: b.id, kind: b.kind, men: n, band: pm.band || null, faction: pm.faction, how: how, t: now() }; root.__WILD_MET = WB.lastMeet; try { CITY_CONTACT_POSTED = true; } catch (e) {} }
    return ok;
  }
  /* FALL BACK from their card: they hold off a while (read off the card's own last answer, nothing of the card touched) */
  function heardTheCard() {
    var M = root.__MEET_LAST; if (!M || !M.why || !/^wild:/.test(String(M.why)) || M.__wild) return;
    M.__wild = true; if (M.go) return;
    var id = String(M.why).slice(5), r = WB.react[id], b = WB.bands[id]; if (!b) return;
    if (!r) r = WB.react[id] = { at: { x: b.at.x, y: b.at.y }, carry: 0, lost: 0 };
    var H = (P() || {}).hunt || {}; r.mode = 'held'; r.until = now() + (+H.hold_h || 0) * 60; r.calm = r.until;
  }
  /* the fight's end: a band he beat is gone, and an organized band's cart stays on the road */
  root.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_CITY_COMBAT_END') return;
    try {
      var st = String(root.FIGHT_STAMP || ''); if (!/^wild:/.test(st)) return;
      var id = st.slice(5).split('@')[0], o = d.outcome || {}, won = !!(o.victory || o.result === 'win') && !o.withdrew && !o.retreated, b = WB.bands[id];
      WB.last = { id: id, won: won, at: now() };
      if (!won) { if (b) { var H = (P() || {}).hunt || {}, r = WB.react[id] || (WB.react[id] = { at: { x: b.at.x, y: b.at.y }, carry: 0, lost: 0 }); r.mode = 'held'; r.until = now() + (+H.hold_h || 0) * 60; r.calm = r.until; } return; }
      WB.dead[id] = now();
      if (b) {
        var P0 = P() || {}, k = K(b.kind), n = menOf(b);
        if (k.cart && P0.cart_from > 0 && n >= P0.cart_from && P0.cart_bats) {
          var R = E().rng(E().hash('cart:' + id)), CB = P0.cart_bats, bats = Math.round(CB[0] + R() * (CB[1] - CB[0]));
          WB.carts.push({ id: 'cart:' + id, x: b.at.x, y: b.at.y, bats: bats, kind: b.kind, home: b.home.name, until: now() + (+P0.cart_keep_h || 0) * 60 });
          try { travelSay(Wd('cart_left')); } catch (e) {}
        }
        try { setTimeout(function () { try { travelSay(fill(Wd('beat_road'), { home: b.home.name.charAt(0) + b.home.name.slice(1).toLowerCase() })); } catch (e) {} }, 1600); } catch (e) {}
      }
      delete WB.react[id]; delete WB.bands[id];
      save();
    } catch (e) { WB.err = 'end: ' + (e && e.message || e); }
  });
  function takeCart(c) {
    var i = WB.carts.indexOf(c); if (i < 0) return false;
    WB.carts.splice(i, 1); WB.toCart = null;
    try { if (typeof loopSettleBats === 'function') loopSettleBats(loopBats() + (c.bats | 0), 'their cart'); } catch (e) {}
    try { if (typeof billPublish === 'function') billPublish(); } catch (e) {}
    try { travelSay(Wd('cart_took') + ' +' + (c.bats | 0)); } catch (e) {}
    WB.took = { id: c.id, bats: c.bats, at: now() }; root.__WILD_CART = WB.took;
    save(); try { render(); } catch (e) {}
    return true;
  }

  /* ---------- for the gates and EYES ---------- */
  function status() {
    var L = list(), kinds = {}, out = {}; (WB.homes || []).forEach(function (h) { kinds[h.kind] = (kinds[h.kind] | 0) + 1; });
    L.forEach(function (b) { out[b.kind] = (out[b.kind] | 0) + 1; });
    return { ready: !!WB.homes && !!WB.homes.length, homes: (WB.homes || []).length, homeKinds: kinds, out: L.length, outKinds: out, drew: WB.drew, sel: WB.sel, chase: WB.chase,
      contacts: WB.contacts, lastMeet: WB.lastMeet, dead: Object.keys(WB.dead).length, carts: WB.carts.length, err: WB.err, ms: WB.ms, react: Object.keys(WB.react).map(function (k) { return { id: k, mode: WB.react[k].mode }; }) };
  }
  WB.list = list; WB.draw = draw; WB.tap = tap; WB.hitAt = hitAt; WB.tick = tick; WB.step = step; WB.status = status; WB.contact = contact; WB.rolled = rolled; WB.sizeOf = sizeOf;
  WB.byId = byId; WB.ensure = ensure; WB.takeCart = takeCart; WB.seesHim = seesHim; WB.heSees = heSees; WB.menOf = menOf; WB.kindWord = kindWord; WB.doingOf = doingOf;
})(typeof window !== 'undefined' ? window : this);
