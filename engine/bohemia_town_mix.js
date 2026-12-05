// BOHEMIA TOWN MIX -- NOT EVERY TOWN HAS THE SAME STUFF (WORLD 19, 12/1/26)
//
// VAMILY rule 503 (Paolo 12/1, playing Battle Brothers: 'I go from settlement to settlement in Battle Brothers. There's diversity.
// Not all cities and settlements have the same stuff... That's why you want to go explore. Not all of them have armory. Not all of
// them have weapons. There's a mix.'). MEASURED before (slices/settlement_ground_towns/settlement_ground.json): all fourteen places
// opened the same shops by their size: every town and fortress a gun shop, an armour shop, a bar, a barber and a doctor; every camp
// the one stall, a bar, a barber and a doctor.
//
// BATTLE BROTHERS FIRST (rule 499(h)): each settlement rolls its own buildings in its file's onBuild(), by its size and its kind
// (the coordinator's count of the decompiled scripts, records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md): gear lives in forts
// (armorer 71%, weaponsmith 67%), comfort in villages (a tavern in every medium and large one, a temple in every large one), size
// unlocks (training halls only in large places), small places are thin (under one shop on average), and there are only four shop
// slots. records/target/bb/town_mix.json holds every northern file's rolls, translated to our shops, and each of our places' kind.
//
// ONE THING, ONE PLACE (rule 495(b)): this module rolls; the map (slices/BOHEMIA_CITY_WORLD.html) asks it once a game and hands each
// town its shops when he walks in; the town screen (slices/BOHEMIA_SETTLEMENT_SCREEN.html) opens only those; his map
// (slices/bohemia_his_map.js) remembers what a town had once he has been there. Gate: gates/not_every_town_has_the_same_stuff_gate.js.
// node: require('./bohemia_town_mix.js')
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');

  /* the seeded rolls are the world seed's own (engine/bohemia_world_seed.js: FNV-1a and mulberry32, one place for every seeded roll in
     the game, rule 495(b)): the same game, the same mix; a new game, a new one */
  var WS = root.BohemiaWorldSeed || null;
  if (!WS && HASREQ) { try { WS = require('./bohemia_world_seed.js'); } catch (_e) { WS = null; } }
  function seedApi() { return WS || root.BohemiaWorldSeed; }
  function hashStr(s) { return seedApi().hash(s); }
  function rng(seed) { return seedApi().rng(seed); }

  /* one Battle Brothers file's onBuild(), as the file records it: the buildings in the order they are added (their slot order) */
  function build(steps, r) {
    var out = [];
    for (var i = 0; i < steps.length; i++) {
      var st = steps[i];
      if (st[0] === 'always') out.push(st[1]);
      else if (st[0] === 'chance') { if (r() < st[2]) out.push(st[1]); }
      else if (st[0] === 'one') { var x = r(), acc = 0, pick = null, L = st[1];
        for (var j = 0; j < L.length; j++) { acc += L[j][1]; if (x < acc || j === L.length - 1) { pick = L[j][0]; break; } }
        if (pick) out.push(pick); }
    }
    return out;
  }
  /* the buildings into our shops: the slots first (Battle Brothers drops a building past them, slot and all), then the translation
     (a building with no shop of ours still took its slot) */
  function shopsOf(F, bbList, coastal, always) {
    var slots = coastal ? 3 : 4, kept = bbList.slice(0, slots), tr = F.translate || {}, shops = {};
    for (var i = 0; i < kept.length; i++) { var s = tr[kept[i]]; if (s) shops[s] = 1; }
    (always || []).forEach(function (s) { shops[s] = 1; });
    return shops;
  }
  /* what the town screen opens: its stations, by its tier (a camp's one stall for guns and armour) */
  function stations(F, tier, shops) {
    var map = (F.stations || {})[tier] || (F.stations || {}).town || {}, out = [];
    for (var s in shops) { var k = map[s]; if (k && out.indexOf(k) < 0) out.push(k); }
    var order = (F.stations || {}).rolled || [];
    return out.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
  }

  /* THE ROLL, once a game: places [{ name, tier, coastal }], seed (the valley's). Returns { name: { tier, size, kind, twin, bb, shops,
     open } }: bb the Battle Brothers buildings rolled, shops ours (dogs and training kept though no town opens them yet), open the
     town screen's stations. A place with no kind (his own place) is not in it. No two places read the same (their open stations). */
  function twinOf(F, p) {
    var k = (F.kinds || {})[p.name]; if (!k || !k.kind) return null;
    var size = (F.size_of_tier || {})[p.tier] || 'medium', twin = size + '_' + k.kind, files = F.files || {};
    if (!files[twin] && F.missing && F.missing[twin]) twin = F.missing[twin];   /* Battle Brothers has no such file: the data names its stand-in */
    return files[twin] ? { k: k, size: size, twin: twin, steps: files[twin] } : null;
  }
  /* how many different shop sets a place can open (its file, its slots, its always): a place that cannot vary rolls first, so the ones
     that can make room for it (measured: the Remnants' mountains fort always opens guns, armour and a bar, and the Cartel took that set
     before them in one game in three) */
  function variety(F, p, T) {
    var r = rng(hashStr('variety:' + p.name + ':' + p.tier)), seen = {}, n = 0;
    for (var i = 0; i < 48; i++) { var o = stations(F, p.tier, shopsOf(F, build(T.steps, r), !!p.coastal, T.k.always)).join(','); if (!seen[o]) { seen[o] = 1; n++; } }
    return n;
  }
  function roll(F, places, seed, opts) {
    var uniq = !(opts && opts.unique === false);   /* unique:false, Battle Brothers' own odds (the gate's check) */
    var list = (places || []).map(function (p, i) { var T = twinOf(F, p); return T ? { p: p, T: T, i: i, v: uniq ? variety(F, p, T) : 0 } : null; }).filter(Boolean);
    /* each place's rolls in turn (its own seed, then its next ones): the first is its natural Battle Brothers roll; the different shop
       sets in the order they come are its choices, best first */
    list.forEach(function (L) {
      L.ch = []; var have = {};
      for (var t = 0; t < (uniq ? 25 : 1); t++) {
        var r = rng(hashStr(seed + ':' + L.p.name + ':' + t)), bb = build(L.T.steps, r), sh = shopsOf(F, bb, !!L.p.coastal, L.T.k.always), op = stations(F, L.p.tier, sh), key = op.join(',');
        if (have[key]) continue; have[key] = 1;
        L.ch.push({ tier: L.p.tier, size: L.T.size, kind: L.T.k.kind, twin: L.T.twin, bb: bb, shops: sh, open: op, tries: t + 1, coastal: !!L.p.coastal, key: key });
      }
    });
    list.sort(function (a, b) { return a.v - b.v || a.i - b.i; });   /* the places that can vary least choose first */
    /* NO TWO ALIKE, WHERE THE ROLLS ALLOW IT: every place its first choice no place before it holds, and when one is cornered the places
       before it give way, one choice at a time (a search over a handful of choices each); if no way exists, the greedy pick, a repeat */
    var pick = new Array(list.length), taken = {}, steps = 0, LIMIT = 20000;
    function place(n) {
      if (n === list.length) return true;
      var ch = list[n].ch;
      for (var c = 0; c < ch.length; c++) { if (++steps > LIMIT) return false; if (uniq && taken[ch[c].key]) continue;
        taken[ch[c].key] = 1; pick[n] = ch[c]; if (place(n + 1)) return true; delete taken[ch[c].key]; }
      return false;
    }
    if (!place(0)) { taken = {}; list.forEach(function (L, n) { var c = L.ch.filter(function (x) { return !taken[x.key]; })[0] || L.ch[0]; taken[c.key] = 1; pick[n] = c; }); }
    var out = {}; list.forEach(function (L, n) { var e = pick[n]; out[L.p.name] = { tier: e.tier, size: e.size, kind: e.kind, twin: e.twin, bb: e.bb, shops: e.shops, open: pictured(F, L.p.name, e.shops, e.open), tries: e.tries, coastal: e.coastal, posts: posts(F, e.twin, seed, L.p.name), attached: attached(F, e.twin, seed, L.p.name) }; });
    var ordered = {}; (places || []).forEach(function (p) { if (out[p.name]) ordered[p.name] = out[p.name]; });   /* in the places' own order */
    return ordered;
  }
  /* THE KENNEL AND THE YARD OPEN (WORLD 26 12/5, ask row 871, rules 503(c), 499(h)): the stations a town opens only where its picture
     draws the door (town_mix.json stations.pictured: 'dogs' THE KENNEL, 'train' THE YARD), added after the no-two-alike pick so the
     shops' roll never moves (its key is the six rolled stations). A town with the shop and no door drawn keeps the shop (the shelf's
     reading) and opens no door; the town screen and his map read the same list. */
  function pictured(F, name, shops, open) {
    var P = (F && F.stations && F.stations.pictured) || {}, out = (open || []).slice();
    Object.keys(P).forEach(function (k) { var e = P[k]; if (k.charAt(0) === '_' || !e || !e.shop) return;
      if (shops && shops[e.shop] && (e.towns || []).indexOf(name) >= 0 && out.indexOf(k) < 0) out.push(k); });
    return out;
  }
  /* THE PLACES BESIDE A TOWN (WORLD 24 12/4, WORLD 22's NEXT (1); rules 503, 504(a), 499(h), 495(b)). Battle Brothers builds small
     places outside a settlement (its attached locations: a watchtower, a smelter, a pig farm), up to its file's cap, and every one that
     works lets one more man stand in the hall, adds 3% to the town's prices and changes its shops and its market. town_mix.json
     'attached' (tools/bohemia_world24_attached_places.py, from the record's s5): each file's cap and its places in the record's order
     with the raw chance that, stopped at the cap, gives back the record's chance. Rolled once a game, on a stream of its own so the
     shops' roll never moves; a usable place that is not military starts burned out 8% of the time (Battle Brothers' 'Ruins at start').
     Returns [{ id, active }] in the roll's order; [] for a place with no file (his own place). */
  function attached(F, twin, seed, name) {
    var A = F && F.attached, T = A && A.files && A.files[twin]; if (!T) return [];
    var r = rng(hashStr(seed + ':attached:' + name)), out = [], n = 0, mil = A.military || [], skip = (A.skip && A.skip.value) || [],
      ruin = ((A.start_ruined && A.start_ruined.value) || 0) / 100;
    for (var i = 0; i < T.roll.length; i++) {
      var id = T.roll[i][0], u = r(), w = r();   /* two draws a place, always, so one place's roll never moves another's */
      if (n >= T.cap || !(u * 100 < T.roll[i][2])) continue;
      n++; if (skip.indexOf(id) < 0) out.push({ id: id, active: mil.indexOf(id) >= 0 || w >= ruin });   /* a skipped one (the dock) still takes its room, as it does in the file */
    }
    return out;
  }
  /* THE WATCH BESIDE A TOWN (CAMP FIVE 12/4, rule 499(f)(h): the dog sold, Battle Brothers first): the military places among the
     town's own places (one roll, rule 495(b): attached() above), the ones standing. ['stone_watchtower', ...]; [] for a place with none
     (a village's farms are not posts). A stone watchtower or a fortified outpost puts the war dog on the market
     (engine/bohemia_shelf_odds.js dogs). Without the 'attached' block, CAMP FIVE's own chances (town_mix.json posts), each alone */
  function posts(F, twin, seed, name) {
    if (F && F.attached && F.attached.files) {
      var mil = F.attached.military || [];
      return attached(F, twin, seed, name).filter(function (a) { return a.active && mil.indexOf(a.id) >= 0; }).map(function (a) { return a.id; });
    }
    var P = F && F.posts && F.posts.files && F.posts.files[twin]; if (!P) return [];
    var r = rng(hashStr(seed + ':posts:' + name)), out = [];
    Object.keys(P).forEach(function (k) { if (r() * 100 < P[k]) out.push(k); });
    return out;
  }
  /* his words for the places beside a town (draft:true): 'the scrap smelter', the keeper's 'the foundry, the tannery and two more' */
  function attachedWords(F, list) {
    var W = (F && F.attached && F.attached.words) || {};
    return (list || []).map(function (a) { var id = a && a.id != null ? a.id : a; return W[id] || String(id).replace(/_/g, ' '); });
  }
  /* his words for what a place has, in the town screen's order (the map's memory, his map's held finger) */
  var WORDS = { arms: 'GUNS AND ARMOUR', smith: 'GUNS', armourer: 'ARMOUR', bar: 'BAR', barber: 'BARBER', clinic: 'DOCTOR', dogs: 'KENNEL', train: 'YARD' };   /* draft:true */
  function words(open) { return (open || []).map(function (k) { return WORDS[k] || String(k).toUpperCase(); }); }

  var API = { roll: roll, build: build, shopsOf: shopsOf, stations: stations, twinOf: twinOf, variety: variety, words: words, WORDS: WORDS, hashStr: hashStr, posts: posts,
    attached: attached, attachedWords: attachedWords, pictured: pictured };
  if (HASREQ) module.exports = API;
  root.BohemiaTownMix = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
