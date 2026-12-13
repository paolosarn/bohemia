/* HIS MAP (WORLD TWO [the best of both maps], 10/26/26, rule 243).
   PAOLO 10/26: 'think about Valheim's map and how Battle Brothers' map is, let's do the best of both worlds... there are
   supposed to be bosses in this game where you're able to alter the map and what's going on in the world around you,
   that's gonna be super important.' Research first: records/BOHEMIA_WORLD_TWO_THE_BEST_OF_BOTH_MAPS_10_26_26.md.
   RUN's map (BOHEMIA_CITY_WORLD.html) keeps its painting, its travel, its fog and its fights; this file is Valheim's half,
   drawn over it through five marked hooks (__HIS_MAP__), and every one of them does nothing if this file is missing:
     (1) THE MAP FILLS IN WHERE HE HAS BEEN. RUN's fog (rule 155) decides WHAT he has seen; this file decides how the unseen
         LOOKS: the city is still there, grey and dark under crawling tape static, its shape (the blocks, the freeway, the
         towers) and none of its detail (no colour; RUN's fog already keeps the towns, their names and every walker off it).
         The seen city stays painted. Never a black void: the whole valley reads on one screen at the far stop.
     (2) HIS OWN PINS. Hold a finger (or the mouse) on the map: CAMP, DANGER, LOOT, SHOP or A WORD of his own. Drawn at one
         size at every zoom, kept with the game. Hold a pin to take it off. When one of his men dies the map drops a cross
         where it happened, with his name (Valheim's tombstone; ours stays, Battle Brothers' dead stay dead).
     (3) THE BOSS IS FOUND. The next boss on HIS ladder (records/target/bb/boss_map.json, his order) has a sign in the world
         near him: a tag, a flyer, the radio, a man at a bar (Valheim's runestone). Walk to it and his place is marked on the
         map, the static round it cleared (Battle Brothers' Ancient Spire clears the fog in a circle).
     (4) THE BOSS CHANGES THE MAP. At his place the fight comes through RUN's one door (cityHandOver, the meet card first);
         when he falls, his part of the city changes the next time the map is drawn, by the table's row: the lights come back
         on, a place appears, a wall comes down (the walk goes through it), the map opens, a home base changes hands ('boss',
         one of his four ways). The next boss's sign turns up where this one fell. Every row is draft:true and his.
   THE BENCH (localStorage bohemia.fog.off, what every gate before rule 155 measures) gets none of (1), (3) or (4): those are
   the stranger's game, and RUN's checkers measure the painting without them. His pins draw everywhere.
   Gate: gates/his_map_gate.js (phone and computer, on the live demo). */
(function (root) {
  'use strict';
  var KEY = 'bohemia.hismap.v1', DATA_URL = '../records/target/bb/boss_map.json';
  var DATA = null, S = null, BOUND = false, MENU = null, OPEN = null, PLACING = false;
  var GLY = {}, FAINT = { on: true, cv: null, x: null, snow: null, pat: null, beat: -1, far: null };
  var LAST = { ox: 0, oy: 0, tw: 0, th: 0, drew: {} };
  var KINDS = ['camp', 'danger', 'loot', 'shop', 'word'];
  var WORDS = { camp: 'CAMP', danger: 'DANGER', loot: 'LOOT', shop: 'SHOP', word: 'A WORD' };   /* draft:true */

  /* ---------- small things ---------- */
  function has(n) { try { return typeof root[n] !== 'undefined'; } catch (e) { return false; } }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  function hash(a, b) { var h = 2166136261 ^ (a | 0); h = Math.imul(h, 16777619) ^ (b | 0); h = Math.imul(h, 16777619); return h >>> 0; }
  function N() { try { return (om && om.n) | 0; } catch (e) { return 0; } }
  function here() { try { return [city.x | 0, city.y | 0]; } catch (e) { return null; } }
  function bench() { try { return !FOG.on; } catch (e) { return true; } }
  function fogOn() { try { return FOG.on && FOG.ready && !FOG.all; } catch (e) { return false; } }
  function hidden(x, y) { try { return typeof fogHides === 'function' && fogHides(x, y); } catch (e) { return false; } }
  function walk(x, y) { try { return cityWalkable(x, y); } catch (e) { return false; } }
  function dist(x, y) { try { var t = om.at(x, y); return t ? t.district : null; } catch (e) { return null; } }
  function day() { try { return loopDay(); } catch (e) { return 0; } }
  function say(t) { try { if (typeof travelSay === 'function') travelSay(t); } catch (e) {} }
  function moving() { try { return !!(TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length); } catch (e) { return false; } }
  function bases() { try { return ctBases() || {}; } catch (e) { return {}; } }
  function nearTown(x, y, r) { var bs = bases(); for (var n in bs) { var b = bs[n]; if (b && cheb(b.x | 0, b.y | 0, x, y) <= r) return n; } return null; }
  function font(px) { var f = 'monospace'; try { if (typeof FACE === 'function') f = FACE('casing'); } catch (e) {} return '700 ' + px + 'px ' + f; }

  /* ---------- the state, kept with the game (RUN's fog keeps its own the same way) ---------- */
  function fresh() {
    /* __A_NEW_VALLEY_EVERY_GAME__ (WORLD 6, rule 318): a seeded campaign's boss signs and places come off its code, so the same code is the same world */
    var ws = null; try { if (root.WORLD_SEED && root.BohemiaWorldSeed) ws = root.BohemiaWorldSeed.hash(root.WORLD_SEED + ':bosses'); } catch (e) {}
    return { v: 1, seed: ws != null ? ws : (Math.floor(Math.random() * 0x7fffffff) ^ (Date.now() & 0x7fffffff)) >>> 0, pins: [], crosses: [], deadSeen: {},
      boss: { i: 0, sign: null, found: {}, fallen: {} }, open: [], lit: [], places: [], fighting: null, prices: {}, heard: {}, shops: {}, visited: {} };
  }
  function load() {
    var st = null; try { st = JSON.parse(root.localStorage.getItem(KEY) || 'null'); } catch (e) { st = null; }
    S = (st && st.v === 1) ? st : fresh();
    ['pins', 'crosses', 'open', 'lit', 'places'].forEach(function (k) { if (!Array.isArray(S[k])) S[k] = []; });
    if (!S.deadSeen) S.deadSeen = {}; if (!S.boss) S.boss = fresh().boss;
    if (!S.boss.found) S.boss.found = {}; if (!S.boss.fallen) S.boss.fallen = {};
    S.fighting = null;   /* a fight is never carried across a reload: the fight saves at its start (rule 233) and comes home once */
    if (!S.prices || typeof S.prices !== 'object') S.prices = {}; if (!S.heard || typeof S.heard !== 'object') S.heard = {};
    if (!S.shops || typeof S.shops !== 'object') S.shops = {};   /* WORLD 19 (rule 503): what each town he walked into had */
    if (!S.visited || typeof S.visited !== 'object') S.visited = {};   /* WORLD 19 (rule 504(a)): the day he was last in each town */
    openMap();
    if (!st) seedDead();
  }
  function save() { try { root.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  /* a new game: everything here belongs to the old company (called from RUN's fogNewGame, its hook) */
  function newGame() { S = fresh(); openMap(); seedDead(); save(); }
  /* the men dead before this file saw them get no cross (we never knew where) */
  function seedDead() { try { (BohemiaCondition.get().dead || []).forEach(function (d) { if (d && d.name) S.deadSeen[d.name] = 1; }); } catch (e) {} }

  /* ---------- the table (his, draft) ---------- */
  function loadData() {
    if (DATA || typeof fetch === 'undefined') return;
    fetch(DATA_URL).then(function (r) { return r.json(); }).then(function (j) { if (j && Array.isArray(j.bosses)) DATA = j; }).catch(function () {});
  }
  function row(n) { if (!DATA) return null; for (var i = 0; i < DATA.bosses.length; i++) if (DATA.bosses[i].n === n) return DATA.bosses[i]; return null; }
  function nextRow() { return DATA && S ? (DATA.bosses[S.boss.i] || null) : null; }

  /* ---------- (4) a wall down: the blocks the walk may now cross (RUN's cityWalkable reads window.__HIS_MAP_OPEN, its hook) ---------- */
  function openMap() {
    var n = N() || 96, a = null;
    if (S && S.open.length) { a = new Uint8Array(n * n); S.open.forEach(function (k) { if (k >= 0 && k < n * n) a[k] = 1; }); }
    root.__HIS_MAP_OPEN = a; root.__HIS_MAP_N = n;
  }

  /* ================= (3) THE BOSS IS FOUND ================= */
  /* a street block r0..r1 from (x, y), inside what he can see, next to a wall to carry a tag */
  function streetNear(x, y, r0, r1, R, anyWalk) {
    var c = [];
    for (var dy = -r1; dy <= r1; dy++) for (var dx = -r1; dx <= r1; dx++) {
      var d = Math.max(Math.abs(dx), Math.abs(dy)); if (d < r0 || d > r1) continue;
      var a = x + dx, b = y + dy; if (!walk(a, b) || hidden(a, b) || nearTown(a, b, 1)) continue;
      if (!anyWalk && walk(a + 1, b) && walk(a - 1, b) && walk(a, b + 1) && walk(a, b - 1)) continue;   /* a crossing has no wall */
      c.push([a, b]);
    }
    /* __THE_SIGN_ON_HIS_SIDE_OF_THE_WALL__ (WORLD 15, 11/26, rule 480(b)): a block he can walk to from where he stands. Measured: the
       valley keeps walkable pockets sealed by walls (66,7; 29,34; 21,23 in three new games); a pick in one took every route with it
       (the boss's place and the fallback both route from the sign), placeSign said no, and the same seeded pick came up every tick while
       he stood: no sign after a fall (WORLD TWO's map gate, B6 on the computer). The first pick is the same as before when he can reach
       it; a sealed one is passed over, at most 12 looked at. */
    for (var t = 0; t < 12 && c.length; t++) {
      var i = Math.floor(R() * c.length) % c.length, p = c[i];
      if (reach(x, y, p[0], p[1])) return p;
      c.splice(i, 1);
    }
    return null;
  }
  function reach(ax, ay, bx, by) {
    if (ax === bx && ay === by) return true;
    try { return typeof cityRoute !== 'function' || !!cityRoute(ax, ay, bx, by); } catch (e) { return true; }
  }
  function placeSign() {
    var r = nextRow(), h = here(); if (!r || !h || !N()) return false;
    var R = rng(hash(S.seed, S.boss.i + 7)), sight = 6;
    try { sight = fogRadius(); } catch (e) {}
    var at = streetNear(h[0], h[1], 2, Math.max(2, Math.min(5, sight - 1)), R) || streetNear(h[0], h[1], 1, 6, R)
      || streetNear(h[0], h[1], 1, 6, R, true);   /* __THE_SIGN_ALWAYS_TURNS_UP__ (WORLD 14, 11/17): a block in sight that is no street's side, the last resort */
    if (!at) return false;
    var place = bossPlace(r, at, R) || bossPlace(r, at, R, 50); if (!place) return false;   /* __THE_SIGN_ALWAYS_TURNS_UP__: his district kind past 30 blocks */
    S.boss.sign = { n: r.n, x: at[0], y: at[1], kind: (r.sign && r.sign.kind) || 'tag', boss: place };
    save();
    return true;
  }
  /* __A_THUMB_APART__ (BOSSES FOUR 12/6, VAMILY rule 533(c); Paolo 12/6: 'the Mob Museum, the pot and the kitchen and an animal shelter
     are too close to each other, so when I'm trying to click on the pot people or the animal shelter or the kitchen, it registers my
     click to enter the not-customized settlement of the Mob Museum'): a boss's place stands a thumb from every other drawn place, a
     town, a real place (the museum, the shelter), another boss's place. The thumb in blocks is boss_map.json's apart (44 px, the
     [phone readable] floor, at the zoom the game opens on: a block steps 9 px down the glass, measured on the demo upright); WORLD
     owns the taps (533(a)(b)), this is only where a boss lands */
  function apartOf() { var a = DATA && DATA.apart && +DATA.apart.value; return a > 0 ? a | 0 : 5; }
  function crowded(x, y) {
    var k = apartOf(); if (nearTown(x, y, k)) return true;
    var rp = []; try { rp = (root.BOH_REAL_PLACES && BOH_REAL_PLACES.cellsNow) ? BOH_REAL_PLACES.cellsNow() : ((om.layout && om.layout.realPlaces) || []); } catch (e) { rp = []; }
    for (var i = 0; i < rp.length; i++) if (rp[i] && rp[i].x != null && cheb(rp[i].x, rp[i].y, x, y) < k) return true;
    var F = (S && S.boss && S.boss.found) || {};
    for (var n in F) { var f = F[n]; if (f && (cheb(f.x, f.y, x, y) < k || (f.bx != null && cheb(f.bx, f.by, x, y) < k))) return true; }
    return false;
  }
  /* the boss stands at the street block nearest a block of his district kind, 8 to 30 blocks from the sign, reachable */
  function bossPlace(r, from, R, far) {
    var n = N(), kinds = r.district || [], best = null, FAR = far || 30;
    var route = function (p) { try { return !!cityRoute(from[0], from[1], p[0], p[1]); } catch (e) { return false; } };
    for (var ki = 0; ki < kinds.length && !best; ki++) {
      var c = [];
      for (var y = 1; y < n - 1; y++) for (var x = 1; x < n - 1; x++) {
        if (dist(x, y) !== kinds[ki]) continue;
        var d = cheb(x, y, from[0], from[1]); if (d < 8 || d > FAR || crowded(x, y)) continue;
        c.push([d + R() * 3, x, y]);
      }
      c.sort(function (a, b) { return a[0] - b[0]; });
      for (var i = 0; i < c.length && i < 12 && !best; i++) {
        var door = doorOf(c[i][1], c[i][2]);
        if (door && route(door) && !crowded(door[0], door[1])) best = { x: door[0], y: door[1], dk: kinds[ki], bx: c[i][1], by: c[i][2] };
      }
    }
    if (!best) {   /* none of his kinds within reach: a street 10 to 20 blocks out, said in the state */
      for (var t = 0; t < 200 && !best; t++) {
        var a = from[0] + Math.floor((R() * 2 - 1) * 20), b = from[1] + Math.floor((R() * 2 - 1) * 20);
        if (cheb(a, b, from[0], from[1]) < 10 || !walk(a, b) || crowded(a, b)) continue;
        if (route([a, b])) best = { x: a, y: b, dk: dist(a, b), bx: a, by: b, fallback: true };
      }
    }
    return best;
  }
  function doorOf(x, y) {
    if (walk(x, y)) return [x, y];
    for (var r = 1; r <= 2; r++) for (var a = -r; a <= r; a++) for (var b = -r; b <= r; b++)
      if (Math.max(Math.abs(a), Math.abs(b)) === r && walk(x + a, y + b)) return [x + a, y + b];
    return null;
  }
  function readSign() {
    var s = S.boss.sign, r = row(s.n); if (!r) return;
    S.boss.found[s.n] = s.boss; S.boss.sign = null;
    try { fogReveal(s.boss.x, s.boss.y, 1.6); } catch (e) {}   /* the Ancient Spire's circle: his place shows through the static */
    save();
    say(((r.sign && r.sign.says) || r.n) + ' Marked on your map.');   /* draft:true */
    try { if (root.parent && root.parent !== root) root.parent.postMessage({ type: 'BOHEMIA_SFX', ev: 'boss_found' }, '*'); } catch (e) {}   /* __THE_PUNCH_HEARD__ (SOUNDS 11/3): the boss is marked */
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-found', { detail: { n: r.n, at: [s.boss.x, s.boss.y] } })); } catch (e) {}
    try { if (typeof render === 'function') render(); } catch (e) {}
  }

  /* ================= (4) THE BOSS CHANGES THE MAP ================= */
  /* his door's encounter, the one way it is built (startFight hands it over; BohemiaHisMap.doorMsg reads it for a gate, nothing sent) */
  function doorMsg(r, at) {
    var party = null;
    try { party = partyMath('job', { skulls: (DATA.fight && DATA.fight.skulls) || 3 }); } catch (e) { party = null; }
    party = party || { count: 6, days: 1, difficulty: 1 };
    party.count = Math.max(1, party.count | 0);
    try { party.word = partyWord(party.count); } catch (e) {}
    party.faction = r.faction || (DATA.fight && DATA.fight.faction) || 'brigands';
    var roster = []; for (var i = 0; i < party.count; i++) roster.push({ arch: 'human' });
    var w = at; try { w = roadWhere(); } catch (e) {}
    var pkg = 1; try { if (LOOP.start && LOOP.start.pkg != null) pkg = LOOP.start.pkg; } catch (e) {}
    /* __THE_FIGHT_WAITS_FOR_HIM__ (BOSSES FIVE 12/6, VAMILY rule 560(b); Paolo 12/6: 'if I run away from the battle and try to do it like
       20 days later... it's not letting me start combat'; records/BOHEMIA_BOSSES_FIVE_NOTHING_DRAGS_HIM_THE_FIGHT_WAITS_12_6_26.md).
       MEASURED: after a RETREAT or a FALL BACK, RUN's get-away hold kept 'boss:<his name>' for 1e9 steps and lets it fight again only if
       the walk that just ended is still flagged as aimed; this door is handed over by the tick below a frame after the walk ends, so the
       flag was always gone and every later arrival was refused with nothing said. A boss never comes after him: he stands at his door
       (Battle Brothers' camp, there tomorrow with the men who lived). The message says so, waits: true, and RUN's hold reads it */
    var msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: r.n, faction: null, draft: true, packageId: pkg, roster: roster, party: party,
      told: root.BohemiaTold ? BohemiaTold.ofFoe(party.faction) : null,   /* rule 554: the boss's own (the bosses' dress puts his row's) */
      street: true, why: 'boss:' + r.n, at: { gx: w[0] | 0, gy: w[1] | 0 }, waits: true };
    try { if (root.BohemiaBosses && root.BohemiaBosses.dress) root.BohemiaBosses.dress(msg, r); } catch (e) {}   /* __THE_BOSSES__ (BOSSES 11/2, rule 302): the man, his crew, his board (slices/bohemia_bosses.js) */
    return msg;
  }
  function startFight(r, at) {
    var msg = doorMsg(r, at), ok = false;
    S.fighting = { n: r.n, fb: root.__MEET_FELL_BACK | 0, t: Date.now() };
    /* __THE_BOSSES__ (BOSSES 11/8, rule 437(a), marked): his card first, ENGAGE or FALL BACK (boss_map.json how_known.fight). Measured 11/8
       (gates/bosses_act_one_gate.js A2, gates/the_first_boss_changes_the_map_gate.js B0): RUN's door shows the meet card only for what his
       WALKING meets (MEET.walk), and this tick runs between steps, so THE POT's fight opened with no card, no face, no way to fall back.
       RUN's own meetWalk says it is his walk that met him; without it (an older map) the door is as before. */
    try { ok = (typeof meetWalk === 'function') ? meetWalk(function () { return cityHandOver(msg); }) : cityHandOver(msg); } catch (e) { ok = false; }
    LAST.door = { n: r.n, ok: !!ok, day: day(), at: [at[0] | 0, at[1] | 0], t: Date.now() };   /* rule 560(b): every arrival at a door and what it did, for the gate */
    if (!ok) { S.fighting = null; return false; }
    try { CITY_CONTACT_POSTED = true; } catch (e) {}
    root.__BOSS_FIGHTS = (root.__BOSS_FIGHTS | 0) + 1;
    return true;
  }
  /* __A_WON_FIGHT_STAYS_WON__ (COMBAT FIFTEEN 12/13, ask row 1132; Paolo: 'it wants me to like do the boss battle twice... It doesn't
     recognize that I just won the fight'). The boss whose fight ended is read off the end itself (the shell sends the hand-over's why,
     'boss:<his name>'), never only off S.fighting (a flag in memory, gone with a page that died), and a won one is written into the
     save THE MOMENT the end arrives (S.endDue), before the shell's save and its clearing of the bell: his fall itself still comes 400 ms
     later as before (after CAMP's list has the dead), and a page that dies in between finds the win due at its next load */
  function bossOfEnd(why) { var m = /^boss:(.+)$/.exec(String(why || '')); return m ? m[1] : null; }
  function wonEnd(o) { return !!(o && (o.victory || o.result === 'win')) && !((o && o.alive) | 0); }
  function endDue(d) {
    var o = (d && d.outcome) || {}, n = d && d.why ? bossOfEnd(d.why) : (S.fighting && S.fighting.n) || null;
    if (n && wonEnd(o) && !S.boss.fallen[n]) { S.endDue = { n: n, day: day(), t: Date.now() }; save(); }
    return n;
  }
  function fightEnded(o, why) {
    /* an end that names another fight (a road crew, a job) is never his fall: a flag left standing from his card (MAKE CAMP NEARBY) is
       let go, so his door asks again the next time he stands at it */
    var f = S && S.fighting, n = why ? bossOfEnd(why) : (f && f.n) || null;
    if (S.endDue && S.endDue.n !== n && !S.boss.fallen[S.endDue.n]) { var due = S.endDue.n; S.endDue = null; fell(due); }   /* an older won end that never landed */
    if (!f && !n) return;
    S.fighting = null;
    if (n && wonEnd(o)) { S.endDue = null; fell(n); } else { if (S.endDue && S.endDue.n === n) S.endDue = null; save(); }
  }
  /* at load: a won end that was written but never landed (the page died inside the 400 ms) lands now, once */
  function endDueCatchUp() { if (!S || !S.endDue || !DATA) return; var n = S.endDue.n; S.endDue = null; if (n && !S.boss.fallen[n]) fell(n); else save(); }
  /* he fell: the row's changes, on the map the next time it is drawn */
  function fell(n) {
    var r = row(n), f = S.boss.found[n]; if (!r || !f || S.boss.fallen[n]) return null;
    var fx = r.falls || {}, done = [];
    S.boss.fallen[n] = { day: day(), x: f.x, y: f.y };
    if (fx.lights) { S.lit.push({ x: f.bx != null ? f.bx : f.x, y: f.by != null ? f.by : f.y, r: fx.lights | 0, n: n }); done.push('lights'); }
    if (fx.place) { S.places.push({ x: f.x, y: f.y, name: String(fx.place), n: n }); done.push('place'); }
    if (fx.wall) { var o = wallsDown(f, fx.wall | 0); if (o.length) done.push('wall'); }
    if (fx.reveal) { try { if (typeof fogShowTowns === 'function') { fogShowTowns(); fogSave(); } } catch (e) {} done.push('reveal'); }
    if (fx.holds) { var hb = holds(f, fx.holds, n); if (hb) done.push('holds'); }
    try { fogReveal(f.x, f.y, Math.max(3, (fx.lights | 0) + 1)); } catch (e) {}   /* he sees what changed */
    S.boss.fallen[n].did = done;
    S.boss.i = Math.max(S.boss.i, DATA.bosses.indexOf(r) + 1);
    S.boss.sign = null;   /* the next sign turns up near here, the next time the map ticks */
    openMap(); save();
    /* where, in his words: the side of the nearest town ('the Cartel side'), else the block */
    var bs = bases(), tn = null, td = 1e9; for (var bn in bs) { var bb = bs[bn]; if (!bb) continue; var dd = cheb(bb.x | 0, bb.y | 0, f.x, f.y); if (dd < td) { td = dd; tn = bn; } }
    var word = (tn && td <= 14) ? 'the ' + tn + ' side' : 'that block';
    try { if (root.BOHEMIA_FEED && r.feed) root.BOHEMIA_FEED.push({ who: '@valleyradio', txt: String(r.feed).replace(/\{district\}/g, word), kind: 'world', draft: true }); } catch (e) {}
    var what = { lights: 'The lights are back on.', place: (fx.place ? String(fx.place) + ' opens.' : ''), wall: 'A wall came down.', reveal: 'Every town is on your map.', holds: 'Who holds it changed.' };
    say((r.how === 'meet' ? 'You met ' + r.n + '. ' : r.n + ' is down. ') + done.slice(0, 2).map(function (k) { return what[k]; }).join(' '));   /* draft:true; BOSSES 11/21: a boss you meet (THE MIDWIFE) is met, never 'down' */
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-fell', { detail: { n: n, at: [f.x, f.y], did: done } })); } catch (e) {}
    try { if (typeof saveNow === 'function') saveNow('boss:' + n); } catch (e) {}
    try { if (typeof render === 'function') { if (root.ONE_RENDER && ONE_RENDER.soon) ONE_RENDER.soon(render); else render(); } } catch (e) {}   /* BOSSES 11/26, rule 480(c): the redraw on the next frame, merged with it (the fall runs in a timer after the fight; a draw forced here was a second whole map in that frame) */
    return done;
  }
  /* a wall comes down: the nearest short run (one to three blocks) between two streets near him, never a town's ground, never water
     or the freeway, and only where it is a real new way through (the map's own walk round it is at least two blocks longer) */
  function wallsDown(f, k) {
    var n = N(), cands = [];
    var bad = function (x, y) { if (x < 1 || y < 1 || x >= n - 1 || y >= n - 1 || walk(x, y) || nearTown(x, y, 2)) return true;
      var dk = dist(x, y); return !dk || /lake|water|reservoir|basin|freeway|interchange|exits|mountain|dam/.test(dk); };
    for (var dy = -12; dy <= 12; dy++) for (var dx = -12; dx <= 12; dx++) {
      var x = f.x + dx, y = f.y + dy;
      for (var dir = 0; dir < 2; dir++) {
        var ax = dir ? 0 : 1, ay = dir ? 1 : 0;
        if (!walk(x - ax, y - ay)) continue;
        for (var len = 1; len <= 3; len++) {
          var run = [], okR = true;
          for (var t = 0; t < len; t++) { var px = x + ax * t, py = y + ay * t; if (bad(px, py)) { okR = false; break; } run.push([px, py]); }
          if (!okR) break;
          if (walk(x + ax * len, y + ay * len)) { cands.push({ d: Math.max(Math.abs(dx), Math.abs(dy)) + len, run: run, a: [x - ax, y - ay], b: [x + ax * len, y + ay * len] }); break; }
        }
      }
    }
    cands.sort(function (a, b) { return a.d - b.d; });
    var out = [];
    for (var i = 0; i < cands.length && out.length < k && i < 24; i++) {
      var c = cands[i], p = null; try { p = cityRoute(c.a[0], c.a[1], c.b[0], c.b[1]); } catch (e) { p = null; }
      if (p && p.length - 1 < c.run.length + 1 + 2) continue;   /* the street already goes round close by: not a new way */
      if (c.run.some(function (q) { return S.open.indexOf(q[1] * n + q[0]) >= 0; })) continue;
      c.run.forEach(function (q) { S.open.push(q[1] * n + q[0]); });
      out.push(c.run);
      openMap();
    }
    return out;
  }
  /* who holds what: the nearest home base changes hands by 'boss' (WORLD's ledger, engine/bohemia_homebases.js) */
  function holds(f, to, n) {
    var bs = bases(), best = null, bd = 1e9;
    for (var k in bs) { var b = bs[k]; if (!b) continue; var d = cheb(b.x | 0, b.y | 0, f.x, f.y); if (d < bd) { bd = d; best = k; } }
    if (!best) return null;
    try { var rec = hbRec(); var res = BohemiaHomeBases.took(rec, { base: best, to: to === 'you' ? 'you' : String(to), by: 'boss', why: n, day: day() });
      if (res && res.applied) { S.boss.fallen[n].holds = { base: best, to: res.entry.to, from: res.entry.from }; return best; } } catch (e) {}
    return null;
  }

  /* ================= (2) HIS PINS, AND THE CROSS ================= */
  function pinAt(x, y) { for (var i = 0; i < S.pins.length; i++) if (S.pins[i].x === x && S.pins[i].y === y) return i; return -1; }
  function crossAt(x, y) { for (var i = 0; i < S.crosses.length; i++) if (S.crosses[i].x === x && S.crosses[i].y === y) return i; return -1; }
  function drop(x, y, k, w) {
    if (KINDS.indexOf(k) < 0) return false;
    var i = pinAt(x, y), p = { x: x | 0, y: y | 0, k: k, w: k === 'word' ? String(w || '').toUpperCase().replace(/[^A-Z0-9 '!?.-]/g, '').slice(0, 14) : null, t: Date.now() };
    if (k === 'word' && !p.w) return false;
    if (i >= 0) S.pins[i] = p; else S.pins.push(p);
    if (S.pins.length > 200) S.pins.shift();
    save(); try { if (typeof render === 'function') render(); } catch (e) {}
    return true;
  }
  function lift(x, y) {
    var i = pinAt(x, y); if (i >= 0) { S.pins.splice(i, 1); save(); try { render(); } catch (e) {} return true; }
    var c = crossAt(x, y); if (c >= 0) { S.crosses.splice(c, 1); save(); try { render(); } catch (e) {} return true; }
    return false;
  }
  /* the dead: CAMP's list (engine/bohemia_condition.js) names who; this file saw where the fight was */
  var FIGHT_AT = null, HANDOVER_SEEN = null;
  function deadCheck() {
    var list = []; try { list = BohemiaCondition.get().dead || []; } catch (e) { return; }
    var at = FIGHT_AT || here(); if (!at) return;
    var added = 0;
    list.forEach(function (d) {
      if (!d || !d.name || S.deadSeen[d.name]) return;
      S.deadSeen[d.name] = 1;
      var k = S.crosses.filter(function (c) { return c.x === at[0] && c.y === at[1]; }).length;
      S.crosses.push({ x: at[0], y: at[1], name: String(d.shown || d.name).toUpperCase(), day: d.day != null ? d.day : day(), k: k });
      added++;
    });
    if (added) { save(); try { render(); } catch (e) {} }
  }

  /* ================= THE TICK (every frame the map draws; cheap) ================= */
  function tick() {
    if (!S) return;
    bind();
    /* where the fight is: the moment RUN's one door hands one over (its __LAST_HANDOVER), he is standing at it */
    try { var h = root.__LAST_HANDOVER; if (h && h !== HANDOVER_SEEN) { HANDOVER_SEEN = h; FIGHT_AT = here(); } } catch (e) {}
    if (S.fighting && (root.__MEET_FELL_BACK | 0) > S.fighting.fb) S.fighting = null;   /* FALL BACK: no fight, no end */
    if (bench() || !DATA || !N()) return;
    if (S.endDue && Date.now() - (S.endDue.t || 0) > 3000) { try { endDueCatchUp(); } catch (e) {} }   /* __A_WON_FIGHT_STAYS_WON__: a win the last page never landed */
    /* __A_WON_FIGHT_STAYS_WON__: while the shell still holds a fight the last page died in (a win being handed home, or a fight to open
       again), no door asks: measured, the page opened again on his door put his card up two seconds before the win it had already won landed */
    try { var P0 = root.parent; if (P0 && P0 !== root && (P0.__FIGHT_START_WON || P0.__FIGHT_START_PENDING)) return; } catch (e) {}
    var h2 = here(); if (!h2) return;
    try { if (!FOG.ready) return; } catch (e) { return; }
    /* the sign is placed off the frame (a few walks of the map's own route), never in the first second (the second votes) */
    /* BOSSES 11/26, rule 480(c): never while a boss's beat plays or his card is up (measured on the slowed phone: the placing is one
       frame of 0.8 to 1.1 s, and 1.5 s after a fall it landed inside the camera's move) */
    var bossBusy = false; try { bossBusy = !!(root.BohemiaBosses && BohemiaBosses.busy && BohemiaBosses.busy()); } catch (e) {}
    if (!S.boss.sign && nextRow() && !S.boss.found[nextRow().n] && !moving() && !PLACING && !bossBusy) {
      PLACING = true;
      setTimeout(function () { PLACING = false; try { if (root.BohemiaBosses && BohemiaBosses.busy && BohemiaBosses.busy()) return; } catch (e) {} try { if (!S.boss.sign && !moving() && placeSign()) { if (root.ONE_RENDER && ONE_RENDER.soon) ONE_RENDER.soon(render); else render(); } } catch (e) {} }, 1500);   /* BOSSES 11/26, rule 480(c): the redraw on the next frame, merged with it (measured: the draw forced here was 63 to 81 ms a placing, 235 to 282 ms on the slowed phone, on top of the frame's own) */
    }
    var s = S.boss.sign;
    if (s && cheb(h2[0], h2[1], s.x, s.y) <= 1) { var sgn = s.n, sgb = s.boss || {}, sgr = row(sgn) || {}; readSign();
      /* STAFF 4 12/1 (VAMILY rule 499(h)): a boss's place is Battle Brothers' 'location' (its camps, ruins and lairs; the towns are its
         settlements): found by reading its sign on his own walk (a sign told on the road is not his find) it counts for the Lookout
         ('Discovered 10 locations on your own') and the Cartographer pays for it (the map's cartographerPay) */
      try { if (root.BohemiaCamp && root.BohemiaCamp.did && root.BohemiaCamp.did('discovered', 'boss:' + sgn) && root.cartographerPay) root.cartographerPay({ n: String(sgr.n || sgn), x: sgb.x | 0, y: sgb.y | 0 }, false); } catch (e) {} }
    for (var n in S.boss.found) {
      if (S.boss.fallen[n]) continue;
      var f = S.boss.found[n];
      if (cheb(h2[0], h2[1], f.x, f.y) >= 2) { f.armed = true; continue; }
      if (h2[0] !== f.x || h2[1] !== f.y || moving() || S.fighting || f.armed === false) continue;
      try { if (LOOP.fighting || (MEET && MEET.up)) continue; } catch (e) {}
      var r = row(n); if (!r) continue;
      f.armed = false;
      if (r.how === 'meet') fell(n); else startFight(r, [f.x, f.y]);
    }
  }

  /* ================= DRAWING ================= */
  var PAL = { o: 'rgba(14,11,8,0.9)', W: '#e8dcc0', w: '#e8dcc0', r: '#d23a2a', R: '#8e1d14', y: '#ffd27a', g: '#8a8478', k: '#2a241c', b: '#6f9ab8' };
  var GLYPHS = {
    camp:   ['....o....', '...owo...', '..owrwo..', '.owwrwwo.', 'owwwrwwwo', 'ooooooooo'],
    danger: ['....o....', '...ooo...', '..orwro..', '..orwro..', '.orrwrro.', '.orrrrro.', 'orrrwrrro', 'ooooooooo'],
    loot:   ['.ooooooo.', 'owwwwwwwo', 'oooowoooo', 'owwwwwwwo', 'owwwwwwwo', '.ooooooo.'],
    shop:   ['...oo....', '.oooooo..', 'owwwwwwo.', 'owyyyywoo', 'owyyyywo.', 'owwwwwwo.', '.oooooo..'],
    word:   ['oo.......', 'owooooo..', 'owwwwwwo.', 'owwwwwwo.', 'owooooo..', 'oo.......', 'oo.......', 'oo.......'],
    cross:  ['..ooo..', '..owo..', 'oooworo', 'owwwwwo', 'ooowooo', '..owo..', '..owo..', '..owo..', '.ooooo.'],
    skull:  ['.ooooooo.', 'orrrrrrro', 'orwwrwwro', 'orwwrwwro', 'orrrrrrro', '.orrwrro.', '.orororo.', '..ooooo..'],
    dead:   ['.ooooooo.', 'oggggggwo', 'ogkkgwwgo', 'ogkkwkkgo', 'oggwggggo', '.owgkgko.', 'w.ogogo..', '..ooooo..'],
    tag:    ['ooooooooo', 'okkkkkkko', 'okrkkkrko', 'okkrkrkko', 'okkkrkkko', 'okkrkrkko', 'okrkkkrko', 'ooooooooo'],
    flyer:  ['ooooooo.', 'owwwwwo.', 'owrrrwo.', 'owwwwwo.', 'owrwrwo.', 'owwwwwo.', 'ooooooo.'],
    radio:  ['.....o...', '....o.o..', '.....o...', 'ooooooooo', 'okkkkwkko', 'okrrkwkwo', 'okkkkwkko', 'ooooooooo'],
    bar:    ['.ooooo..', 'owwwwwoo', 'oyyyyyo.o', 'oyyyyyo.o', 'oyyyyyoo.', 'oyyyyyo.', '.ooooo..'],
    rubble: ['....o....', '..ogo.o..', '.oggo.ogo', 'oggggoggo', 'ogkggggko', 'ooooooooo'],
    door:   ['.ooooo.', 'owwwwwo', 'owkkkwo', 'owkkkwo', 'owkkywo', 'owkkkwo', 'ooooooo'],
    battery:['..ooo..', '.oyyyo.', 'okkkkko', 'okyyyko', 'okyyyko', 'okyyyko', 'okyyyko', 'ooooooo'],
    ask:    ['.ooooo.', 'owwwwwo', 'owoooWo', '...owwo', '..owwo.', '..owo..', '..ooo..', '..owo..', '..ooo..'] };
  function glyph(name, s) {
    var k = name + ':' + s; if (GLY[k]) return GLY[k];
    var rows = GLYPHS[name] || GLYPHS.camp, h = rows.length, w = 0; rows.forEach(function (r) { w = Math.max(w, r.length); });
    var c = document.createElement('canvas'); c.width = w * s; c.height = h * s; var x = c.getContext('2d');
    for (var j = 0; j < h; j++) for (var i = 0; i < rows[j].length; i++) { var ch = rows[j][i]; if (ch === '.') continue; x.fillStyle = PAL[ch] || PAL.w; x.fillRect(i * s, j * s, s, s); }
    GLY[k] = c; return c;
  }
  function scale() { var W = 390; try { W = CVW; } catch (e) {} return W >= 900 ? 3 : 2; }
  /* DIRECTION 11/2 [every icon through the rig] (Paolo: 'why do all the icons you made have to be five pixels by five pixels'):
     each marker is a small model put through the master rig (tools/bohemia_direction_every_icon_through_the_rig_11_2_26.py
     writes slices/map_markers/<name>.png, 96 high), drawn MARKER_PT points tall and smoothed; the hand grid above stays only
     as the picture for the second before the file loads (and for a name the rig has not made) */
  var MARKER = {}, MARKER_PT = { 2: 26, 3: 34 };
  function marker(name) {
    var m = MARKER[name];
    if (m === undefined) { m = MARKER[name] = (GLYPHS[name] ? new Image() : null); if (m) m.src = 'map_markers/' + name + '.png'; }
    return m && m.complete && m.naturalWidth ? m : null;
  }
  function blit(gx, name, sx, sy, a) {
    var m = marker(name), c;
    gx.globalAlpha = a == null ? 1 : a;
    if (m) {
      var h = MARKER_PT[scale()] || 26, w = Math.round(m.naturalWidth * h / m.naturalHeight), sm = gx.imageSmoothingEnabled;
      gx.imageSmoothingEnabled = true; try { gx.imageSmoothingQuality = 'high'; } catch (e) {}
      gx.drawImage(m, Math.round(sx - w / 2), Math.round(sy - h), w, h); gx.imageSmoothingEnabled = sm;
      c = { width: w, height: h };
    } else { c = glyph(name, scale()); gx.drawImage(c, Math.round(sx - c.width / 2), Math.round(sy - c.height)); }
    gx.globalAlpha = 1; return c;
  }
  function plate(gx, t, sx, sy, col, bg, o) {
    var fnt = font(scale() === 3 ? 11 : 9); gx.font = fnt; gx.textAlign = 'center'; gx.textBaseline = 'alphabetic';
    var w = gx.measureText(t).width + 6, h = scale() === 3 ? 13 : 11;
    /* WORLD THIRTY-TWO 12/12 (__THE_MAP_SAYS_LESS__, rule 608(a)): a mark off the glass has no plate cut by the glass's edge; one on the
       glass has its whole plate on it (slices/bohemia_map_says_less.js glassFit) */
    var ML = root.BohemiaMapLess && root.BohemiaMapLess.on ? root.BohemiaMapLess : null;
    if (ML) { var fx = ML.glassFit(sx - w / 2, sy, w, h, sx, sy); if (fx == null) { gx.textAlign = 'start'; return null; } sx = fx + w / 2; }
    /* MAP TWO 12/13 (__THE_NAMES_ARE_DRAWN_LAST__, BOHEMIA_CITY_WORLD.html): the plate is painted in the map's late pass with every other
       name, after the crew (a boss's count stands where it is; any other steps up or waits when a name is there); a page without the
       map paints it now, as before. The box below is where it is laid, for the finger, either way. */
    var paint = function (x, dy) {
      x.font = fnt; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.fillStyle = bg || 'rgba(14,11,8,0.82)'; x.fillRect(Math.round(sx - w / 2), Math.round(sy + dy), Math.round(w), h);
      x.fillStyle = col || PAL.w; x.fillText(t, Math.round(sx), Math.round(sy + dy + h - 3));
      x.textAlign = 'start';
    };
    if (!(typeof root.mapLatePlate === 'function' && root.mapLatePlate([Math.round(sx - w / 2), Math.round(sy), Math.round(w), h], paint, Object.assign({ rank: 1, t: t }, o || {})))) paint(gx, 0);
    gx.textAlign = 'start';
    return { x: Math.round(sx - w / 2), y: Math.round(sy), w: Math.round(w), h: h };   /* where it went (the finger's mark, slices/bohemia_map_finger.js) */
  }
  /* FIXES TEN 12/6 (rule 533(a)): what a mark drew, as one box (a skull and its plate, a door and its plate), for the finger */
  function boxOf(a, b) { if (!a) return b || null; if (!b) return a; var x = Math.min(a.x, b.x), y = Math.min(a.y, b.y); return { x: x, y: y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y }; }
  function blitBox(c, sx, sy) { return c ? { x: Math.round(sx - c.width / 2), y: Math.round(sy - c.height), w: c.width, h: c.height } : null; }
  function onGlass(p, m) { var W = 390, H = 736; try { W = CVW; H = CVH; } catch (e) {} m = m || 30; return p.sx > -m && p.sx < W + m && p.sy > -m && p.sy < H + m; }
  function ground(x, y, ox, oy) { var p = iso(x, y, ox, oy); return { sx: p.sx, sy: p.sy + TH * 0.5 }; }

  /* the lights back on: warm windows over his district's buildings (a soft warm glow when the city is small) */
  function drawLit(gx, ox, oy, beat) {
    var night = false; try { night = isNight(); } catch (e) {}
    S.lit.forEach(function (L) {
      /* __THE_BOSSES__ (BOSSES 11/2, rule 330; Paolo: 'there's a bunch of bright pixels on the part of the map where I killed the boss...
         I'm so confused'): where his place is painted (slices/bohemia_bosses.js), the painted place shows the change itself (the
         kitchen's windows lit), so the dots stand down; and the far zoom's one-pixel dots were the stray bright pixels: none */
      try { if (root.BohemiaBosses && root.BohemiaBosses.paints && root.BohemiaBosses.paints(L.n)) return; } catch (e) {}
      if (TW < 6) return;
      for (var dy = -L.r; dy <= L.r; dy++) for (var dx = -L.r; dx <= L.r; dx++) {
        var x = L.x + dx, y = L.y + dy; if (walk(x, y) || hidden(x, y)) continue;
        var p = ground(x, y, ox, oy); if (!onGlass(p, 60)) continue;
        var h0 = hash(x * 31 + 7, y * 17 + 3);
        if ((h0 & 3) === 0) continue;   /* not every building: a quarter stay dark, the power is back, not everywhere */
        var k = 1 + ((h0 >>> 4) & 1), hh = TH * 2.2, s = Math.max(1, Math.round(TW / 9));
        for (var i = 0; i < k; i++) {
          var u = ((h0 >>> (i * 3 + 6)) & 7) / 7 - 0.5, v = 0.25 + ((h0 >>> (i * 3 + 14)) & 7) / 10;
          var wx = Math.round(p.sx + u * TW * 0.5), wy = Math.round(p.sy - TH * 0.4 - v * hh);
          var on = ((h0 >>> (i + 20)) + beat) % 13 !== 0;   /* one in thirteen flickers on the beat */
          gx.globalAlpha = on ? (night ? 0.95 : 0.75) : 0.2; gx.fillStyle = PAL.y;
          gx.fillRect(wx, wy, s, s + 1);
          if (night && on) { gx.globalAlpha = 0.18; gx.fillRect(wx - s, wy - s, s * 3, s * 3 + 1); }   /* the glow round a lit window at night */
        }
      }
    });
    gx.globalAlpha = 1;
    LAST.drew.lit = S.lit.length;
  }
  function draw(ox, oy) {
    if (!S) return;
    try { tick(); } catch (e) {}
    var gx = null; try { gx = g; } catch (e) { return; }
    LAST.ox = ox; LAST.oy = oy; LAST.tw = TW; LAST.th = TH; LAST.drew = {};
    var beat = 0; try { beat = mapArtBeat(); } catch (e) {}
    gx.save(); gx.imageSmoothingEnabled = false;
    try {
      var stranger = !bench();
      if (stranger) {
        if (S.lit.length) drawLit(gx, ox, oy, beat);
        S.open.forEach(function (k) { var n = N() || 96, x = k % n, y = Math.floor(k / n); var p = ground(x, y, ox, oy); if (onGlass(p)) { blit(gx, 'rubble', p.sx, p.sy + 2); LAST.drew.open = (LAST.drew.open | 0) + 1; } });
        /* __THE_BOSSES__ (BOSSES FIX 11/3, rule 338; Paolo: 'I don't like the map icons after I kill a boss too, like wtf'): where the boss's
           place is painted (slices/bohemia_bosses.js), the changed place IS the mark: no door, no plate, no skull on top of it */
        var painted = function (n) { try { return !!(n && root.BohemiaBosses && root.BohemiaBosses.paints && root.BohemiaBosses.paints(n)); } catch (e) { return false; } };
        S.places.forEach(function (P) { if (painted(P.n)) { LAST.drew.places = (LAST.drew.places | 0) + 1; LAST.drew.placesPainted = (LAST.drew.placesPainted | 0) + 1; return; } var p = ground(P.x, P.y, ox, oy); if (!onGlass(p)) return; var dx = p.sx + 6 * scale() / 2, dc = blit(gx, 'door', dx, p.sy - 2), pr = plate(gx, P.name, p.sx, p.sy + 1, PAL.y);
          (LAST.drew.placeMarks = LAST.drew.placeMarks || []).push({ n: P.n, name: P.name, at: [P.x, P.y], box: boxOf(blitBox(dc, dx, p.sy - 2), pr) });   /* FIXES TEN (rule 533(a)): the finger's mark */ LAST.drew.places = (LAST.drew.places | 0) + 1; });
        var s = S.boss.sign;
        if (s && !hidden(s.x, s.y)) { var ps = ground(s.x, s.y, ox, oy); if (onGlass(ps)) { blit(gx, s.kind, ps.sx, ps.sy - 2, (beat % 2) ? 1 : 0.7); LAST.drew.sign = { x: Math.round(ps.sx), y: Math.round(ps.sy) }; } }
        /* __NO_BOSS_AT_THE_EDGE__ (WORLD 15, 11/22, rule 473(d): 'I don't want waypoints... I have like 14 white points on my map'; keep
           an edge name only if a ruling stands behind it): no ruling does. Rule 243(b)(3) marks a found boss ON HIS MAP where he stands
           (his skull on his place, the static cleared round it), never a pointer at the glass's edge; so a found boss off the glass waits
           where he is, found by looking or by pulling out, the way side work is now (473(b)). edge() below has no caller since. */
        var offB = [];
        for (var n in S.boss.found) {
          var f = S.boss.found[n], down = !!S.boss.fallen[n], pb = ground(f.x, f.y, ox, oy);
          if (onGlass(pb, 0)) {
            var placed = down && S.places.some(function (P) { return P.n === n; }), quiet = down && painted(n);   /* __THE_BOSSES__ (rule 338): his changed place is the mark */
            var mk = null;   /* FIXES TEN (rule 533(a)): the skull and its plate as drawn, the finger's mark */
            /* __HE_CAN_TELL_BEFORE_HE_GOES__ (BOSSES SIX 12/8, VAMILY rule 599(d)): a standing boss's mark says how many stand there (his plate)
               and how they compare to the company now (one to three skulls: the fight played, not guessed, slices/bohemia_bosses.js warn) */
            var wn = null; if (!down) { try { wn = root.BohemiaBosses && BohemiaBosses.warn ? BohemiaBosses.warn(n) : null; } catch (e) { wn = null; } }
            var nk = wn && wn.skulls > 1 ? wn.skulls : 1, pt = n + (wn && wn.men ? ' \u00b7 ' + wn.men : '');
            if (!quiet) { var kx = placed ? pb.sx - 14 * scale() / 2 : pb.sx, kw = (MARKER_PT[scale()] || 26) * 0.62;
              for (var ki = 0; ki < nk; ki++) { var kxi = kx + (ki - (nk - 1) / 2) * kw; mk = boxOf(mk, blitBox(blit(gx, down ? 'dead' : 'skull', kxi, pb.sy - 2, down ? 0.9 : ((beat % 2) ? 1 : 0.8)), kxi, pb.sy - 2)); }
              /* MAP TWO 12/13: his skull's room is kept in the names' list, so a name up close steps over it, never onto it */
              if (mk && typeof root.mapLatePlate === 'function') root.mapLatePlate([mk.x, mk.y, mk.w, mk.h], function () {}, { rank: 0, stands: true, kind: 'mark', t: n });
              if (!placed) mk = boxOf(mk, plate(gx, pt, pb.sx, pb.sy, down ? PAL.g : '#ff6a55', null, { rank: 0, stands: true })); }   /* MAP TWO: his count stands */   /* a fallen boss whose place stands there gives his plate to the place */
            LAST.drew.boss = LAST.drew.boss || []; LAST.drew.boss.push({ n: n, x: Math.round(pb.sx), y: Math.round(pb.sy), down: down, quiet: quiet, box: mk, skulls: down ? 0 : nk, men: wn ? wn.men : null, plate: placed ? null : pt });
          } else if (!down) offB.push({ p: pb, n: n, i: (row(n) || {}).i != null ? row(n).i : 99 });
        }
        if (offB.length) LAST.drew.offFound = offB.length;   /* found, not killed, off the glass: marked where he stands, nothing at the edge */
      }
      /* his pins and the crosses: every zoom, one size, the game's own ink */
      S.crosses.forEach(function (c) {
        var p = ground(c.x, c.y, ox, oy); p.sx += (c.k | 0) * 9 * (scale() / 2); if (!onGlass(p)) return;
        blit(gx, 'cross', p.sx, p.sy);
        if (TW >= 12) plate(gx, c.name, p.sx, p.sy + 1, PAL.w);
        LAST.drew.crosses = (LAST.drew.crosses | 0) + 1;
      });
      try { drawSell(gx, ox, oy); } catch (e) { LAST.sellErr = String(e && e.message || e); }   /* (5) where it sells best */
      S.pins.forEach(function (P) {
        var p = ground(P.x, P.y, ox, oy); if (!onGlass(p)) return;
        blit(gx, P.k, p.sx, p.sy);
        if (P.k === 'word' && P.w) plate(gx, P.w, p.sx + 6, p.sy + 1, PAL.w);
        LAST.drew.pins = (LAST.drew.pins | 0) + 1;
      });
    } catch (e) { LAST.err = String(e && e.message || e); }
    gx.restore();
  }
  /* a found boss off the glass: his name waits at the edge of the OPEN glass (RUN's mapOpenArea: the glass less the phone's margin,
     rule 213(c)), on the line from the focus to him (the jobs' way), never under the phone */
  function edge(gx, p, n) {
    var A = null; try { A = typeof root.mapOpenArea === 'function' ? root.mapOpenArea() : null; } catch (e) { A = null; }
    var x0 = A ? A.x0 : 0, y0 = A ? A.y0 : 0, x1 = A ? A.x1 : CVW, y1 = A ? A.y1 : CVH, cx = A ? A.cx : CVW / 2, cy = A ? A.cy : CVH / 2;
    var dx = p.sx - cx, dy = p.sy - cy;
    var tx = dx > 0 ? (x1 - 34 - cx) / dx : dx < 0 ? (x0 + 34 - cx) / dx : 1e9, ty = dy > 0 ? (y1 - 40 - cy) / dy : dy < 0 ? (y0 + 40 - cy) / dy : 1e9;
    var t = Math.max(0, Math.min(tx, ty)), ex = cx + dx * t, ey = cy + dy * t;
    blit(gx, 'skull', ex, ey, 0.85); plate(gx, n, ex, ey + 1, '#ff6a55');
    LAST.drew.edge = (LAST.drew.edge | 0) + 1; LAST.drew.edgeAt = { x: Math.round(ex), y: Math.round(ey), open: A ? [A.x0, A.y0, A.x1, A.y1] : null };
  }

  /* ================= (1) THE UNSEEN CITY, FAINT UNDER STATIC ================= */
  /* the tape: grey snow with scanlines and a tracking line. SOFT when the whole city is on the glass (a block a few pixels wide): the
     same tape with half the grain, so the valley's shape reads from the far stop (Pocket City 2's whole city, rule 6) */
  function snowTile(soft) {
    var key = soft ? 'snowSoft' : 'snow'; if (FAINT[key]) return FAINT[key];
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var x = c.getContext('2d'), im = x.createImageData(128, 128), d = im.data, r = 90210, amp = soft ? 22 : 44, line = soft ? 7 : 14;
    for (var j = 0; j < 128; j++) for (var i = 0; i < 128; i++) {
      r = (r * 1103515245 + 12345) >>> 0;
      var v = 112 + (soft ? 11 : 0) + ((r >>> 24) % amp) - ((j % 2) ? 0 : line);   /* grey tape snow, every other line darker (scanlines); grey, so no colour comes through it */
      if (j % 64 === 7) v += 30;                            /* a tracking line */
      var k = (j * 128 + i) * 4; d[k] = v; d[k + 1] = v; d[k + 2] = v; d[k + 3] = 255;
    }
    x.putImageData(im, 0, 0); FAINT[key] = c; return c;
  }
  /* RUN's fogDraw hands over here; true means it is drawn and RUN's dark fill is not.
     ONE SMALL CANVAS, ONE DRAW BACK. The painted land already on the glass is copied DOWN into a canvas a third of the
     glass each way (one pixel of the tape for every three of the glass: the map's own pixels on the phone, 390 x 736; 480 x 279 on
     the computer), and
     everything happens there: SATURATION with grey (the colour goes: who is there, what is open, whose paint), MULTIPLY with
     the tape snow (the shape stays, dark, grained, scanlined), DESTINATION-IN with RUN's own fog mask (only what he has not
     seen is kept). Then it goes back over the glass in one plain draw, three glass pixels to one: the unseen city is drawn
     with a third of the pixels, which is what 'its shape and not its detail' means on the glass. MEASURED: blending the full
     glass twice cost 12 ms a frame more than RUN's dark on the phone and 20 more on the computer (the gate's software glass);
     this way the heavy work is done on a ninth of the pixels. */
  function fogDraw(ox, oy) {
    if (!FAINT.on || !S) return false;
    var F; try { F = FOG; } catch (e) { return false; }
    if (!F || !F.cv) return false;
    var gx = g, cnv = gx.canvas, GW = cnv.width, GH = cnv.height;
    var K3 = 3, q = 1 / K3;   /* one pixel of the tape for every three of the glass, on every device: the phone's own map pixel */
    var W = Math.max(1, Math.ceil(GW / K3)), H = Math.max(1, Math.ceil(GH / K3));
    if (!FAINT.cv || FAINT.cv.width !== W || FAINT.cv.height !== H) {
      FAINT.cv = document.createElement('canvas'); FAINT.cv.width = W; FAINT.cv.height = H; FAINT.x = FAINT.cv.getContext('2d'); FAINT.pat = null; FAINT.far = null;
    }
    var x = FAINT.x, m = gx.getTransform(), S2 = F.S, K = F.K, n = F.N, beat = 0; try { beat = mapArtBeat(); } catch (e) {}
    var soft = TW < 6;
    if (!FAINT.pat || FAINT.soft !== soft) { FAINT.pat = x.createPattern(snowTile(soft), 'repeat'); FAINT.soft = soft; }
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
    x.globalCompositeOperation = 'copy'; x.imageSmoothingEnabled = true; x.drawImage(cnv, 0, 0, W * K3, H * K3, 0, 0, W, H);   /* the land, down */
    x.globalCompositeOperation = 'saturation'; x.fillStyle = '#808080'; x.fillRect(0, 0, W, H);                        /* no colour */
    x.globalCompositeOperation = 'multiply'; x.fillStyle = FAINT.pat; x.fillRect(0, 0, W, H);                          /* the tape */
    x.globalCompositeOperation = 'destination-in'; x.imageSmoothingEnabled = true;                                     /* only the unseen */
    x.setTransform(m.a * q, m.b * q, m.c * q, m.d * q, m.e * q, m.f * q);
    x.transform(TW / 2 / S2, TH / 2 / S2, -TW / 2 / S2, TH / 2 / S2, ox, oy - K * TH);
    x.drawImage(F.cv, 0, 0);
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
    gx.save(); gx.setTransform(1, 0, 0, 1, 0, 0); gx.imageSmoothingEnabled = false; gx.globalAlpha = 1;
    gx.drawImage(FAINT.cv, 0, 0, W, H, 0, 0, W * K3, H * K3);
    /* the tracking band: a brighter strip of the same tape rolling down the glass on the beat */
    var bh = Math.max(3, Math.round(H * 0.035)), by = (beat * 29) % (H + bh) - bh, y0 = Math.max(0, by), y1 = Math.min(H, by + bh);
    if (y1 > y0) { gx.globalCompositeOperation = 'screen'; gx.globalAlpha = (beat % 2) ? 0.3 : 0.24; gx.drawImage(FAINT.cv, 0, y0, W, y1 - y0, 0, y0 * K3, W * K3, (y1 - y0) * K3); }
    gx.restore();
    /* past the region's own square (the far fill, RUN's): the same tape, darker, as one path with the square cut out */
    try {
      if (!FAINT.far) { var fc = document.createElement('canvas'); fc.width = fc.height = 128; var fx = fc.getContext('2d'); fx.drawImage(snowTile(), 0, 0); fx.globalCompositeOperation = 'multiply'; fx.fillStyle = '#5a5a5a'; fx.fillRect(0, 0, 128, 128); FAINT.far = gx.createPattern(fc, 'repeat'); }
      var c1 = iso(-K, -K, ox, oy), c2 = iso(n + K, -K, ox, oy), c3 = iso(n + K, n + K, ox, oy), c4 = iso(-K, n + K, ox, oy);
      gx.save(); gx.beginPath(); gx.rect(-4, -4, CVW + 8, CVH + 8); gx.moveTo(c1.sx, c1.sy); gx.lineTo(c2.sx, c2.sy); gx.lineTo(c3.sx, c3.sy); gx.lineTo(c4.sx, c4.sy); gx.closePath();
      gx.fillStyle = FAINT.far; gx.fill('evenodd'); gx.restore();
    } catch (e) {}
    LAST.faint = (LAST.faint | 0) + 1;
    return true;
  }

  /* ================= (5) WHERE IT SELLS BEST (rule 266(b), Paolo 10/26: 'is there a way we can visually let people know from map
     mode... one of the more frustrating parts of my Battle Brothers experience, I didn't know off the bat which city has the best
     selling price of my goods') =================
     WHAT HE KNOWS, never the valley for free (realism first): a town's stall tells him what it pays when he stands in it (RUN TWO's
     screen posts 'prices' on arrival, ECONOMY's own BohemiaStallPrices.tradeSell with that town's knobs that day), and a price he
     HEARD (the feed's or the bar's post: mapPriceHeard) counts too. mapSellMarks(good) marks every town on his map by what it would
     pay for one, best first: a battery that grows with the price, the number on it, the best one ringed; a price fades as it ages
     (a month and it is a rumour); a town he has seen but never priced wears a question mark; a town under the static is not on his
     map at all unless he heard of it. The stash's tap (RUN TWO, NOTE) calls mapSellMarks(id) and mapSellMarks(null). */
  var SELL = { good: null, file: null, asked: false, at: 0 };
  function sellFile(cb) {
    if (SELL.file) return cb && cb(SELL.file);
    if (SELL.asked || typeof fetch === 'undefined') return; SELL.asked = true;
    fetch('../records/target/bb/stall_prices.json').then(function (r) { return r.json(); }).then(function (j) { SELL.file = j; if (cb) cb(j); try { render(); } catch (e) {} }).catch(function () { SELL.asked = false; });
  }
  function goodName(id) { try { var g = (SELL.file.trade.goods || []).filter(function (x) { return x.id === id; })[0]; return g ? (g.name || id) : id; } catch (e) { return String(id).replace(/_/g, ' ').toUpperCase(); } }
  /* (6) NOT EVERY TOWN HAS THE SAME STUFF (WORLD 19, 12/1, VAMILY rule 503: 'the map shows what a place has once he has been there';
     Battle Brothers shows a known town's buildings over it, Valheim's map fills in where you have been): the map tells this file what a
     town opened when he walked in (open: the town screen's stations, engine/bohemia_town_mix.js), and a held finger on that town says it
     (rule 433: a detail when he asks for it, never at rest) */
  function shopsSeen(place, open, at, beside) {
    if (!S || !place || !Array.isArray(open)) return false;
    S.shops[place] = { open: open.slice(), at: Array.isArray(at) ? [at[0] | 0, at[1] | 0] : null, day: day() };
    /* WORLD 24 12/4 (rules 503, 433; Battle Brothers' settlement tooltip lists its attached locations): the places beside the town he
       saw, [{ name, active }] (the map's townMixAttached), kept with what it had */
    if (Array.isArray(beside)) S.shops[place].beside = beside.map(function (a) { return { name: String(a.name || a.id || ''), active: a.active !== false }; });
    save(); return true;
  }
  /* (7) THE ROUND OF THE TOWNS (WORLD 19, 12/1, rule 504(a)): the day he was last in a town, so the map can say what came in since */
  function visitedSeen(place, dayN, at) {
    if (!S || !place) return false;
    S.visited[place] = { day: +dayN || 0, at: Array.isArray(at) ? [at[0] | 0, at[1] | 0] : null }; save(); return true;
  }
  /* a town named (the one under the finger, (9)) answers for itself, and only itself: a finger on a town he never walked into never
     borrows a neighbour's line */
  function visitedAt(x, y, town) {
    if (!S || !S.visited) return null;
    if (town) return S.visited[town] && S.visited[town].at ? String(town) : null;
    var best = null, bd = 3;
    for (var n in S.visited) { var e = S.visited[n]; if (!e || !e.at) continue; var d = cheb(x, y, e.at[0], e.at[1]); if (d < bd) { bd = d; best = n; } }
    return best;
  }
  function shopsAt(x, y, town) {
    if (!S || !S.shops) return null;
    if (town) { var e0 = S.shops[town]; return e0 && e0.at ? { name: String(town), open: e0.open, day: e0.day, beside: e0.beside || null } : null; }
    var best = null, bd = 3;
    for (var n in S.shops) { var e = S.shops[n]; if (!e || !e.at) continue; var d = cheb(x, y, e.at[0], e.at[1]); if (d < bd) { bd = d; best = { name: n, open: e.open, day: e.day, beside: e.beside || null }; } }
    return best;
  }
  /* WORLD 24: 'BESIDE IT: PIG FARM · TRAPPERS · 2 BURNED' (draft:true); '' for a town with none or seen before the places were rolled */
  function besideLine(t) {
    var B = t && t.beside; if (!B || !B.length) return '';
    var up = B.filter(function (a) { return a.active; }).map(function (a) { return a.name.replace(/^the /i, '').toUpperCase(); }), down = B.length - up.length;
    return 'BESIDE IT: ' + up.concat(down ? [down + ' BURNED'] : []).join(' \u00b7 ');
  }
  function shopsLine(t) {
    var W = (root.BohemiaTownMix && root.BohemiaTownMix.words) ? root.BohemiaTownMix.words(t.open) : t.open.map(function (k) { return String(k).toUpperCase(); });
    return String(t.name).toUpperCase() + ': ' + (W.length ? W.join(' \u00b7 ') : 'NOTHING TO BUY');   /* draft:true */
  }
  function pricesSeen(place, day, goods, src) {
    if (!S || !place || !goods) return false;
    S.prices[place] = { day: +day || 0, src: src || 'visit', goods: goods };
    save(); try { if (SELL.good) render(); } catch (e) {}
    return true;
  }
  function priceHeard(place, good, value, dayN) {
    if (!S || !place || !good || !(value >= 0)) return false;
    var h = S.heard[place] || (S.heard[place] = {});
    h[good] = { v: Math.round(value), day: dayN != null ? +dayN : day() };
    save(); try { if (SELL.good) render(); } catch (e) {}
    return true;
  }
  /* what he knows a town pays for one: the newer of what its stall told him and what he heard */
  function knownPrice(place, good) {
    var a = S.prices[place], b = S.heard[place] && S.heard[place][good], v = null;
    if (a && a.goods && a.goods[good] != null) v = { v: a.goods[good], day: a.day, src: 'visit' };
    if (b && (!v || b.day > v.day)) v = { v: b.v, day: b.day, src: 'heard' };
    return v;
  }
  function sellMarks(good) {
    SELL.good = good || null; SELL.at = Date.now();
    if (good) sellFile();
    root.__HIS_MAP_SELL = { good: SELL.good };
    try { render(); } catch (e) {}
    return sellRank(good);
  }
  /* the towns on his map for one good, best first: {name, x, y, v, day, age, src} or {name, x, y, unknown} */
  function sellRank(good) {
    if (!good || !S) return [];
    var bs = bases(), out = [], today = day();
    for (var n in bs) {
      var b = bs[n]; if (!b) continue;
      var k = knownPrice(n, good), seen = !hidden(b.x | 0, b.y | 0);
      if (k) out.push({ name: n, x: b.x | 0, y: b.y | 0, v: k.v, day: k.day, age: Math.max(0, today - k.day), src: k.src });
      else if (seen) out.push({ name: n, x: b.x | 0, y: b.y | 0, unknown: true });
    }
    out.sort(function (a, b2) { if (a.unknown !== b2.unknown) return a.unknown ? 1 : -1; return (b2.v || 0) - (a.v || 0); });
    out.forEach(function (o, i) { if (!o.unknown) o.rank = i + 1; });
    return out;
  }
  function drawSell(gx, ox, oy) {
    if (!SELL.good) return;
    var R = sellRank(SELL.good), known = R.filter(function (o) { return !o.unknown; }), top = known.length ? known[0].v : 1;
    var drawn = [], you = null; try { you = ground(city.x, city.y, ox, oy); } catch (e) {}
    R.forEach(function (o) {
      var p = ground(o.x, o.y, ox, oy);
      /* his own body stands over the town he is in: the mark steps aside, never under him */
      if (you && Math.abs(p.sx - you.sx) < 34 && p.sy - you.sy > -90 && p.sy - you.sy < 40) p = { sx: p.sx + (p.sx >= you.sx ? 44 : -44), sy: p.sy };
      /* WORLD THIRTY-TWO 12/12 (__THE_MAP_SAYS_LESS__, VAMILY rule 608(a): 'way too much text on screen showing me the offscreen map
         locations'): a town off the glass has no mark at the glass's edge (was: the best one's battery and 'BEST 40 PRIMM' pinned there);
         he pulls out to see the valley's prices, the way the rest of the map is read */
      if (!onGlass(p, 0)) { drawn.push({ name: o.name, off: true }); return; }
      if (o.unknown) { blit(gx, 'ask', p.sx, p.sy - 30); drawn.push({ name: o.name, unknown: true }); return; }
      var fade = Math.max(0.35, 1 - o.age / 30), big = 0.6 + 0.8 * (top > 0 ? o.v / top : 0);   /* a month and it is a rumour */
      var c = glyph('battery', Math.max(2, Math.round(scale() * big + 0.4)));
      gx.globalAlpha = fade; gx.drawImage(c, Math.round(p.sx - c.width / 2), Math.round(p.sy - 30 - c.height)); gx.globalAlpha = 1;
      if (o.rank === 1) { gx.strokeStyle = PAL.y; gx.lineWidth = 2; gx.globalAlpha = fade; gx.strokeRect(Math.round(p.sx - c.width / 2) - 3, Math.round(p.sy - 30 - c.height) - 3, c.width + 6, c.height + 6); gx.globalAlpha = 1; }
      plate(gx, (o.rank === 1 ? 'BEST ' : '') + o.v + (o.src === 'heard' ? ' HEARD' : ''), p.sx, p.sy - 28, o.rank === 1 ? PAL.y : PAL.w, null, { stands: true });   /* MAP TWO: the sell overlay he asked for stands */
      drawn.push({ name: o.name, v: o.v, rank: o.rank, alpha: +fade.toFixed(2), size: c.width, src: o.src });
    });
    /* the good's name, once, at the top of the open glass (never under the phone) */
    var A = null; try { A = typeof root.mapOpenArea === 'function' ? root.mapOpenArea() : null; } catch (e) {}
    plate(gx, 'WHERE ' + goodName(SELL.good) + ' SELLS', A ? (A.x0 + A.x1) / 2 : CVW / 2, (A ? A.y0 : 0) + 8, PAL.y, null, { stands: true });
    LAST.drew.sell = drawn;
  }
  /* ================= THE FINGER: hold to pin ================= */
  var HOLD = null, FINGERS = {};
  function toCanvas(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * CVW / r.width, y: (e.clientY - r.top) * CVH / r.height }; }
  function blockAt(c) { try { var b = CBcellAt(c.x, c.y); return b ? [b[0] | 0, b[1] | 0] : null; } catch (e) { return null; } }
  function bind() {
    if (BOUND) return; var el = null; try { el = cv; } catch (e) { return; } if (!el || !el.addEventListener) return;
    BOUND = true;
    var cancel = function () { if (HOLD && HOLD.t) clearTimeout(HOLD.t); HOLD = null; };
    el.addEventListener('pointerdown', function (e) {
      FINGERS[e.pointerId] = 1;
      if (Object.keys(FINGERS).length > 1) { cancel(); return; }   /* two fingers is a pinch */
      try { if (MODE !== 'city') return; } catch (_e) { return; }
      if (e.button != null && e.button > 0) return;
      cancel();
      var c = toCanvas(e);
      HOLD = { id: e.pointerId, c: c, x: e.clientX, y: e.clientY, t: setTimeout(function () { held(HOLD); }, 550) };
    });
    el.addEventListener('pointermove', function (e) { if (HOLD && e.pointerId === HOLD.id && Math.abs(e.clientX - HOLD.x) + Math.abs(e.clientY - HOLD.y) > 9) cancel(); });
    var up = function (e) { delete FINGERS[e.pointerId]; if (HOLD && e.pointerId === HOLD.id) cancel(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('contextmenu', function (e) {   /* the computer's right button is the same as a held finger */
      e.preventDefault(); cancel(); try { if (MODE !== 'city') return; } catch (_e) { return; }
      if (MENU && MENU.style.display !== 'none') return;
      held({ c: toCanvas(e), x: e.clientX, y: e.clientY });
    });
  }
  function held(h) {
    if (!h) return; HOLD = null;
    try { if (h.t && root.BohemiaHover && BohemiaHover.holding && BohemiaHover.holding()) return; } catch (e) {}   /* HOVER ONE 12/12 (rule 618): a finger held on a thing shows its card; the pin menu waits for the bare ground, and the right button (h.t is the held finger, never the right button) */
    try { CB._tapStart = null; } catch (e) {}   /* RUN's tap never fires for a held finger: holding is not travelling */
    var b = blockAt(h.c); if (!b) return;
    menu(b, h.x, h.y, townUnder(h.c));
  }
  /* (9) THE HOLD ASKS WHAT THE TAP ASKS (WORLD 22, 12/4, ask row 837, EYES 3 12/2: 'a held finger says the shops 75 in 100 on
     Anarchists, 84 on Caravans... the tap and the hold ask two different things'). The map draws a town's building standing up over the
     blocks in front of it, and a TAP calls the town anywhere on its plate, its building or its painted ground (the page's own two
     answers: mapTapWhich, then townAtDoor on the block); the hold asked only 'within 3 blocks of the town's own block', so a finger on
     the roof a tap took for the town held to PIN IT and nothing. Now the hold asks the tap's town first; the block's distance answers
     only where no town is under the finger. One question, asked one way, for both fingers. */
  function townUnder(c) {
    if (!c) return null;
    try { var r = typeof mapTapWhich === 'function' ? mapTapWhich(c.x, c.y) : null; if (r && r.what === 'town' && r.name) return String(r.name); } catch (e) {}
    try { var b = CBcellAt(c.x, c.y), t = b && typeof townAtDoor === 'function' ? townAtDoor(b[0] | 0, b[1] | 0, true) : null; if (t && t.name) return String(t.name); } catch (e) {}
    return null;
  }
  /* what stands over the map's corners (the phone, the bar, the heal button), in this page or the shell's, in this page's pixels */
  function obstacles() {
    var out = [], add = function (q, dx, dy) { out.push({ left: q.left - dx, top: q.top - dy, right: q.right - dx, bottom: q.bottom - dy }); };
    var look = function (D, pts, dx, dy, skip) {
      pts.forEach(function (pt) { var els = []; try { els = D.elementsFromPoint(pt[0], pt[1]) || []; } catch (e) {}
        for (var i = 0; i < els.length; i++) { var el = els[i]; if (skip.indexOf(el) >= 0 || el === D.body || el === D.documentElement) break;
          var q = el.getBoundingClientRect(); if (q.width >= 60 && q.height >= 40 && q.width < innerWidth * 0.85) { add(q, dx, dy); break; } } }); };
    var corners = function (L, T, R, B) { return [[R - 24, T + 60], [L + 24, T + 60], [R - 24, B - 50], [L + 24, B - 50], [R - 90, B - 40], [L + 90, B - 40]]; };
    try { look(document, corners(0, 0, innerWidth, innerHeight), 0, 0, [cv, MENU]); } catch (e) {}
    try { var fe = root.frameElement, P = root.parent && root.parent !== root ? root.parent.document : null;
      if (fe && P) { var f = fe.getBoundingClientRect(); look(P, corners(f.left, f.top, f.right, f.bottom), f.left, f.top, [fe]); } } catch (e) {}
    return out;
  }
  function menu(b, cx, cy, town) {
    if (!MENU) {
      MENU = document.createElement('div'); MENU.id = 'hismapmenu';
      MENU.style.cssText = 'position:fixed;z-index:9000;display:none;background:#16120d;border:1px solid rgba(232,220,192,0.55);box-shadow:0 2px 0 #000;padding:6px;font:700 10px monospace;color:#e8dcc0;letter-spacing:1px;touch-action:none;user-select:none';
      ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend'].forEach(function (ev) { MENU.addEventListener(ev, function (e) { e.stopPropagation(); }); });
      document.body.appendChild(MENU);
      document.addEventListener('pointerdown', function (e) { if (MENU.style.display !== 'none' && !MENU.contains(e.target)) close(); }, true);
    }
    try { MENU.style.fontFamily = font(10).replace(/^700 10px /, ''); } catch (e) {}
    OPEN = { x: b[0], y: b[1] };
    MENU.innerHTML = '';
    var pi = pinAt(b[0], b[1]), ci = crossAt(b[0], b[1]);
    var head = document.createElement('div'); head.style.cssText = 'margin:0 2px 5px;opacity:0.8';
    head.textContent = ci >= 0 ? S.crosses[ci].name : (pi >= 0 ? (S.pins[pi].w || WORDS[S.pins[pi].k]) : 'PIN IT');   /* draft:true */
    var tw = shopsAt(b[0], b[1], town);   /* (6) a town he has walked into: what it had ((9): the town the tap would call, first) */
    if (tw) { var sl = document.createElement('div'); sl.dataset.k = 'shops'; sl.style.cssText = 'margin:0 2px 6px;color:#d8b657;max-width:260px;line-height:1.35';
      sl.textContent = shopsLine(tw); MENU.appendChild(sl);
      var bl0 = besideLine(tw); if (bl0) { var be = document.createElement('div'); be.dataset.k = 'beside'; be.style.cssText = 'margin:-3px 2px 6px;color:#b9a77a;max-width:260px;line-height:1.35'; be.textContent = bl0; MENU.appendChild(be); } }   /* WORLD 24: the places beside it (Battle Brothers' tooltip) */
    var vn = visitedAt(b[0], b[1], town), cl = null; try { cl = vn && root.townClockLine ? root.townClockLine(vn) : null; } catch (e) { cl = null; }   /* (7) when it refills */
    if (cl) { var cle = document.createElement('div'); cle.dataset.k = 'clock'; cle.style.cssText = 'margin:0 2px 6px;color:#e8dcc0;opacity:0.85;max-width:260px;line-height:1.35';
      cle.textContent = (tw ? '' : String(vn).toUpperCase() + ': ') + cl; MENU.appendChild(cle); }
    try { var jl = vn && root.townJobsLine ? root.townJobsLine(vn) : ''; if (jl) { var jc = document.createElement('div'); jc.dataset.k = 'jobs'; jc.style.cssText = 'margin:-3px 2px 6px;color:#e8dcc0;max-width:260px;line-height:1.35'; jc.textContent = (tw || cl ? '' : String(vn).toUpperCase() + ': ') + jl; MENU.appendChild(jc); } } catch (e) {}   /* (8) JOBS 3 __THE_ROUND_OF_THE_TOWNS__ (rule 504(d)): its board, how many and when the next (the map's townJobsLine); draft */
    try { var bt0 = root.loopTownAt ? root.loopTownAt(b[0], b[1], 1) : null, bn = bt0 ? bt0.name : vn, bl = bn && root.townBossesLine ? root.townBossesLine(bn) : '';   /* (9) UI SEVEN __THE_BIG_HOUSES_SAY_THEIR_PRICE__ (rule 506): a big place's bosses, been or not: everybody knows who runs a fortress; draft */
      if (bl) { var bo = document.createElement('div'); bo.dataset.k = 'bosses'; bo.style.cssText = 'margin:-3px 2px 6px;color:#d0745c;max-width:260px;line-height:1.35'; bo.textContent = (MENU.childNodes.length ? '' : String(bn).toUpperCase() + ': ') + bl;   /* the first line names the town */ MENU.appendChild(bo); } } catch (e) {}
    MENU.appendChild(head);
    var rowEl = document.createElement('div'); rowEl.style.cssText = 'display:flex;gap:4px';
    KINDS.forEach(function (k) {
      var bt = document.createElement('button'); bt.dataset.k = k;
      bt.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:3px;min-width:44px;min-height:44px;padding:5px 3px;background:#231d16;border:1px solid rgba(232,220,192,0.3);color:#e8dcc0;font:inherit;font-size:8px;letter-spacing:1px';
      var gc = glyph(k, 3), im = document.createElement('canvas'); im.width = gc.width; im.height = gc.height; im.getContext('2d').drawImage(gc, 0, 0); im.style.imageRendering = 'pixelated';
      bt.appendChild(im); var t = document.createElement('span'); t.textContent = k === 'word' ? 'WORD' : WORDS[k]; bt.appendChild(t);
      bt.addEventListener('click', function () { if (k === 'word') return askWord(); drop(OPEN.x, OPEN.y, k); close(); });
      rowEl.appendChild(bt);
    });
    MENU.appendChild(rowEl);
    if (pi >= 0 || ci >= 0) {
      var rm = document.createElement('button'); rm.dataset.k = 'remove'; rm.textContent = 'TAKE IT OFF';   /* draft:true */
      rm.style.cssText = 'margin-top:5px;width:100%;min-height:36px;background:#2b1410;border:1px solid #8e1d14;color:#ff8a7a;font:inherit';
      rm.addEventListener('click', function () { lift(OPEN.x, OPEN.y); close(); });
      MENU.appendChild(rm);
    }
    MENU.style.display = 'block';
    var r = MENU.getBoundingClientRect(), W = innerWidth, H = innerHeight, obs = obstacles();
    /* below his finger first (the phone sits up in his corner), then above; never under the phone or the bar (rule 213(c)) */
    var hits = function (l, t) { var a = 0; obs.forEach(function (q) { var w = Math.min(l + r.width, q.right) - Math.max(l, q.left), h = Math.min(t + r.height, q.bottom) - Math.max(t, q.top); if (w > 0 && h > 0) a += w * h; }); return a; };
    var left = Math.max(6, Math.min(W - r.width - 6, cx - r.width / 2)), best = null;
    [cy + 26, cy - r.height - 26].concat(obs.map(function (q) { return q.bottom + 6; }), obs.map(function (q) { return q.top - r.height - 6; })).forEach(function (t) {
      t = Math.max(6, Math.min(H - r.height - 6, t)); var a = hits(left, t), d = Math.abs(t - cy);
      if (!best || a < best.a || (a === best.a && d < best.d)) best = { t: t, a: a, d: d }; });
    MENU.style.left = Math.round(left) + 'px'; MENU.style.top = Math.round(best.t) + 'px';
    LAST.menuHits = best.a; LAST.menuObs = obs.length;
    root.__HIS_MAP_MENU = { at: [b[0], b[1]], open: true };
  }
  function askWord() {
    var box = document.createElement('div'); box.style.cssText = 'display:flex;gap:4px;margin-top:5px';
    var inp = document.createElement('input'); inp.maxLength = 14; inp.placeholder = 'YOUR WORD'; inp.id = 'hismapword';
    inp.style.cssText = 'flex:1;min-height:36px;background:#0e0b08;border:1px solid rgba(232,220,192,0.5);color:#e8dcc0;font:inherit;font-size:12px;padding:0 6px;text-transform:uppercase;user-select:text;-webkit-user-select:text';
    var ok = document.createElement('button'); ok.textContent = 'PIN'; ok.dataset.k = 'wordok';
    ok.style.cssText = 'min-width:44px;min-height:36px;background:#231d16;border:1px solid rgba(232,220,192,0.5);color:#e8dcc0;font:inherit';
    var go = function () { if (drop(OPEN.x, OPEN.y, 'word', inp.value)) close(); };
    ok.addEventListener('click', go); inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') go(); });
    box.appendChild(inp); box.appendChild(ok); MENU.appendChild(box);
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 0);
  }
  function close() { if (MENU) MENU.style.display = 'none'; OPEN = null; root.__HIS_MAP_MENU = { open: false }; }

  /* ---------- a fight's end: the boss, and the dead ---------- */
  if (typeof document === 'undefined' || !root.addEventListener) { root.BohemiaHisMap = { node: true }; return; }   /* a page file: under node it says so and stops */
  /* (5) a town's stall told him what it pays (RUN TWO's screen, on arrival) */
  root.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_SETTLEMENT' || d.act !== 'prices' || !S) return;
    pricesSeen(d.place, d.day, d.goods, 'visit');
  });
  root.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_CITY_COMBAT_END' || !S) return;
    var o = d.outcome || {}, why = d.why || null, n0 = null;
    try { n0 = endDue(d); } catch (e) {}   /* __A_WON_FIGHT_STAYS_WON__: a won boss is in the save at once */
    root.__HIS_MAP_LAST_END = { o: o, fighting: S.fighting ? S.fighting.n : null, why: why, due: n0, back: !!d.back, at: Date.now() };   /* what the fight said, for the gate */
    setTimeout(function () { try { deadCheck(); } catch (e) {} try { fightEnded(o, why); } catch (e) {} FIGHT_AT = null; }, 400);   /* after CAMP's list has the dead */
  });

  load(); loadData();
  root.BohemiaHisMap = {
    /* RUN's hooks (__HIS_MAP__) */
    fogDraw: fogDraw, draw: draw, newGame: newGame,
    /* reading, for the gate and for RUN, WORLD, UI */
    state: function () { return S; }, data: function () { return DATA; }, last: function () { return LAST; },
    faint: function (on) { if (on != null) FAINT.on = !!on; return FAINT.on; },
    size: function () { return FAINT.cv ? { w: FAINT.cv.width, h: FAINT.cv.height, bytes: FAINT.cv.width * FAINT.cv.height * 4 + 4 * 128 * 128 * 4 } : null; },
    drop: drop, lift: lift, pins: function () { return S ? S.pins.slice() : []; }, crosses: function () { return S ? S.crosses.slice() : []; },
    fell: fell, next: nextRow, placeSign: placeSign, deadCheck: deadCheck, menu: menu, close: close,
    doorMsg: function (n) { var r = row(n), f = S && S.boss && (S.boss.found[n] || (S.boss.sign && S.boss.sign.n === n ? S.boss.sign.boss : null)); return r ? doorMsg(r, f ? [f.x, f.y] : (here() || [0, 0])) : null; },   /* rule 560(b): his door's message as it would be sent, for a gate (nothing sent) */
    /* __THE_ROAD_MORE__ (WORLD 14, 11/11): somebody on the road tells him where the boss is: the sign read the sign's own way (found,
       his place out of the dark, kept); null when no sign is up */
    readSign: function () { if (!S || !S.boss || !S.boss.sign) return null; var sg = S.boss.sign, b = sg.boss || {}; readSign(); return { n: sg.n, x: b.x, y: b.y }; },
    reload: load, KEY: KEY,
    /* (5) where it sells best: the stash calls sellMarks(id) and sellMarks(null); the feed calls priceHeard */
    sellMarks: sellMarks, sellRank: sellRank, priceHeard: priceHeard, pricesSeen: pricesSeen, knownPrice: function (p, g) { return S ? knownPrice(p, g) : null; },
    /* (6) what a town he walked into had (WORLD 19, rule 503) */
    shopsSeen: shopsSeen, shopsAt: shopsAt, shopsLine: shopsLine, besideLine: besideLine,
    /* (7) the day he was last in each town (WORLD 19, rule 504(a)) */
    visitedSeen: visitedSeen, visitedAt: visitedAt,
    /* (9) the town a finger at canvas point {x, y} is on, as the tap answers it (WORLD 22, row 837) */
    townUnder: townUnder
  };
  root.mapSellMarks = sellMarks; root.mapPriceHeard = priceHeard;
})(typeof window !== 'undefined' ? window : this);
