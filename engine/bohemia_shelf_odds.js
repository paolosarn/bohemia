// BOHEMIA THE SHELF'S ODDS -- what a town's own shops put on their shelves, the Battle Brothers way (ARMORY 4, 12/1/26)
//
// VAMILY rule 503 (Paolo 12/1, playing Battle Brothers: 'Not all of them have armory. Not all of them have weapons. There's a mix.
// That's why you want to go explore.'), rule 499(h) (Battle Brothers first, then ours). WORLD 19 rolls each town's shops once a game
// (engine/bohemia_town_mix.js) and the map hands the town screen what it rolled (place.shops, for place.mixFor). MEASURED BEFORE this
// file: the shelf rolled a gun shelf, an armour shelf and a camp's stall of both for EVERY place, whatever it rolled, so a camp that
// rolled only Battle Brothers' armorer sold guns at its one stall.
//
// BATTLE BROTHERS FIRST (its own decompiled scripts, ninkjin/battle-brothers-scripts,
// scripts/entity/world/settlements/buildings/*_building.nut onUpdateShopList and building.nut fillStash): every shop keeps its own
// list, each piece with a rarity R, and a piece is on the shelf when rand(0, 100) >= R. The weaponsmith sells the weapons, the
// armorer the armour and the shields, the fletcher the ranged ones; the Greatsword is on the weaponsmith's list at R 60 and on no
// other shop's (the marketplace and the armorer never sell one); an ore smelter beside a fort adds a second roll at R 45.
//
// ONE THING, ONE PLACE (rule 495): this file says which halves of the trade a place has and deals the pieces that carry their own
// roll (weapons.json 'shop', written by tools/bohemia_armory.py from records/target/bb/armory.json shop_odds); the town screen's
// restock (slices/BOHEMIA_SETTLEMENT_SCREEN.html) asks it. Gate: gates/the_guns_grow_up_gate.js, THE SHELF READS THE TOWN legs.
// node: require('./bohemia_shelf_odds.js')
(function (root) {
  'use strict';

  /* which halves of the gear trade a place has: guns where it rolled a gun shop (Battle Brothers' weaponsmith or fletcher, ours
     'smith'), armour where it rolled an armour shop (its armorer, ours 'armourer'), dogs where it rolled a kennel; null for a place the
     map did not roll (his own place, the bench with the fog off, an old message): every shelf, as before */
  function trades(place) {
    if (!place || !Array.isArray(place.shops) || place.mixFor !== place.name) return null;
    var has = function (k) { return place.shops.indexOf(k) >= 0; };
    return { guns: has('smith'), armour: has('armourer'), dogs: has('dogs') };
  }

  /* ==== THE SHOP'S OWN LIST (ARMORY 7, 12/6, VAMILY rule 517(d)(e), the job board's row 927; rule 499(h)). MEASURED (tools/
     bohemia_armory_the_gear_we_hand_out.js --before): the gun shop dealt seven pieces from one ladder of worth cut by the place's
     size (a camp the cheapest 40 in 100, a town the 15th to the 75th, a fort the 30th up), across every weapon in the game, so a
     town's gun shop NEVER sold the dearest quarter (the greataxe, the two-handed hammer, the noble sword, the warhammer: the weapons
     that drop a Brigand Leader in 4 to 5) and half its shelf was loot Battle Brothers never sells (an orc's axe, a goblin's pike).
     BATTLE BROTHERS FIRST: every shop keeps its own list and each piece on it rolls its own rarity every delivery, whatever the
     town's size (weaponsmith_building.nut, fletcher_building.nut, marketplace_building.nut onUpdateShopList; building.nut
     fillStash, rand(0, 100) * RarityMult >= R). Ours now the same: every row on a list carries its rolls per shop (weapons.json
     'shop' {smith: [R..], arms: [R..], beside}, written by tools/bohemia_armory.py from armory.json shop_odds), the gun shop
     ('smith') is the weaponsmith's and the fletcher's lists, a camp's one stall ('arms') the marketplace's, and the valley's own
     pieces roll their Battle Brothers neighbours' rarity, a fort's piece only on a fort's shelf. Nothing else is sold. ==== */
  /* a row's rolls at a shop ('smith', 'arms', 'armourer'): [] when that shop never sells it */
  function rollsAt(r, at) { var S = r && r.shop; return S && Array.isArray(S[at]) ? S[at] : []; }
  /* a row that a shop list deals by its own rarity (any shop) */
  function own(r) { var S = r && r.shop; if (!S) return false; for (var k in S) if (Array.isArray(S[k]) && S[k].length) return true; return false; }
  /* the valley's own piece keeps its tier (armory.json 'tier': camp, town, fort or fortress): a fort's piece on a fort's shelf, a
     town's on a town's or a fort's; Battle Brothers' own rows have no tier (any shop that keeps the list) */
  var TIER_AT = { camp: 0, town: 1, fortress: 2, fort: 2 };
  function tierOk(r, tier) { var t = r && r.armory && r.armory.tier; if (!t || !(t in TIER_AT)) return true; return TIER_AT[t] <= (TIER_AT[tier] == null ? 2 : TIER_AT[tier]); }

  /* fillStash: on the shelf when rand(0, 100) * RarityMult >= R, 101 outcomes; u a 0..1 draw; mult the town's (a trait's items_mult,
     Battle Brothers' RarityMult: a raided town's lists thin, a fair's fill), 1 when not given */
  function stocked(R, u, mult) { return Math.floor(u * 101) * (mult == null ? 1 : mult) >= R; }

  /* the rows a shop ('smith' or 'armourer') deals by their own rolls this delivery; rnd the shelf's seeded stream (per place and
     delivery), so a visit reads the same shelf until the next delivery. A row with two rolls (a smelter's) is on it if either comes.
     WORLD 24 12/4 (Battle Brothers' attached_location/ore_smelters_location.nut: the smelter beside a town adds the greatsword a second
     roll at R 45): a row's 'beside' rolls once more for each such place working beside the town (place.attached, WORLD's roll,
     engine/bohemia_town_mix.js attached); a place the map did not roll (no place, his own place, the bench) has none */
  function beside(r, place) {
    var B = r.shop.beside, A = place && Array.isArray(place.attached) && place.mixFor === place.name ? place.attached : null, out = [];
    if (!B || !A) return out;
    A.forEach(function (a) { if (a && a.active !== false && B[a.id] != null) out.push(B[a.id]); });
    return out;
  }
  /* deal(rows, at, rnd, place, opts): the rows the shop 'at' puts on its shelf this delivery, each by its own rolls (a row listed
     twice, the dagger, rolls twice and is on it if either comes); opts.tier the place's size (the valley's pieces' gate), opts.mult
     the town's RarityMult. One draw per roll in the rows' order, so a delivery reads the same every visit */
  function deal(rows, at, rnd, place, opts) {
    opts = opts || {};
    var out = [], tier = opts.tier || (place && place.tier) || null;
    (rows || []).forEach(function (r) {
      var rolls = rollsAt(r, at); if (!rolls.length) return;
      if (at === 'smith') rolls = rolls.concat(beside(r, place));
      var hit = false;
      for (var i = 0; i < rolls.length; i++) if (stocked(rolls[i], rnd(), opts.mult)) hit = true;
      if (hit && tierOk(r, tier)) out.push(r);
    });
    return out;
  }
  /* the old name, the same deal (the gates of ARMORY 4 and WORLD 24 ask it for the greatsword) */
  function rare(rows, at, rnd, place) { return deal(rows, at, rnd, place); }

  /* shelf(rows, opts): what one delivery of a shop puts on its shelf, the rows the town screen's restock turns into tiles (it adds
     the names, the prices and what he sold back). opts.at the list or lists it keeps ('smith'; a camp's stall that sells guns
     ['arms', 'smith']: the marketplace's and, a village with a weaponsmith, the weaponsmith's; rule 503); opts.tier the place's
     size; opts.mult its RarityMult; opts.rnd the delivery's seeded stream. A named piece is on no shelf (rule 493(c)). Dearest
     first: the shelf's own order (rule 452), and the best piece under a shared name is the one the screen keeps */
  function shelf(rows, opts) {
    opts = opts || {};
    var ats = Array.isArray(opts.at) ? opts.at : [opts.at || 'smith'], seen = {}, got = [];
    var sold = (rows || []).filter(function (r) { return r && r.value != null && !(r.armory && r.armory.named); });
    ats.forEach(function (at) { deal(sold, at, opts.rnd, opts.place || null, { tier: opts.tier, mult: opts.mult }).forEach(function (r) { if (!seen[r.id]) { seen[r.id] = 1; got.push(r); } }); });
    /* the shelf holds opts.holds at most (weapons.json '_shop' holds: what a phone on its side shows at once beside his 36-slot bag,
       SCROLLING IS ILLEGAL). When more came, the room is shared by the cheap, the middle and the dear third of what came (by worth),
       opts.share of it to the first two (weapons.json '_shop' share), each third's pieces drawn evenly (a seeded partial shuffle): a
       poor crew always finds something it can pay for, and the dear third, where the weapons that drop a Leader in 4 to 5 live, has
       the most of the room (rule 517) */
    var H = opts.holds | 0;
    if (H > 0 && got.length > H) {
      got.sort(function (a, c) { return (a.value || 0) - (c.value || 0); });
      var n = got.length, cut = [0, Math.round(n / 3), Math.round(2 * n / 3), n], sh = opts.share || [1 / 3, 1 / 3], r0 = Math.floor(H * sh[0]), r1 = Math.floor(H * sh[1]), room = [r0, r1, H - r0 - r1], kept = [];
      for (var g = 0; g < 3; g++) { var part = got.slice(cut[g], cut[g + 1]), m = Math.min(room[g], part.length);
        for (var i = 0; i < m; i++) { var j = i + Math.floor(opts.rnd() * (part.length - i)), x = part[i]; part[i] = part[j]; part[j] = x; }
        kept = kept.concat(part.slice(0, m)); }
      got = kept;
    }
    return got.sort(function (a, c) { return (c.value || 0) - (a.value || 0); });
  }

  /* the chance a delivery carries it, from its rolls (the gate's yardstick): 1 - every roll missing */
  function chance(rolls) {
    var none = 1;
    (rolls || []).forEach(function (R) { none *= Math.max(0, Math.min(101, R)) / 101; });
    return 1 - none;
  }

  /* THE DOG FOR SALE (CAMP FIVE 12/4, rule 499(f)(h), CAMP FOUR's NEXT (1), ARMORY 4's NEXT): Battle Brothers' two doors for a war dog,
     read from the dog's own file (records/target/bb/hounds.json shops): a kennel (place.shops 'dogs') sells it every delivery (R 0) at
     0.75 times; the MARKET of a place with a stone watchtower or a fortified outpost beside it (place.posts, WORLD's roll,
     engine/bohemia_town_mix.js posts) rolls R 60 once for each such watch. A place the map did not roll (his own place, the bench)
     has neither. Returns [{ dog: the hounds.json row, at: 'kennel' | 'market', P, post }] this delivery; rnd the shelf's seeded stream */
  function dogs(place, hounds, rnd) {
    var S = hounds && hounds.shops && hounds.shops.value, rows = (hounds && hounds.dogs) || [], out = [];
    if (!S || !rows.length || !place || place.mixFor !== place.name) return out;
    rows.forEach(function (d) {
      if (!d || !d.id || d.armored) return;   /* the armoured dogs are later (hounds.json armored_later) */
      var K = S.kennel, M = S.market;
      if (K && Array.isArray(place.shops) && place.shops.indexOf(K.shop) >= 0 && stocked(K.R, rnd())) out.push({ dog: d, at: 'kennel', P: K.P, post: null });
      if (M && Array.isArray(place.posts)) place.posts.forEach(function (p) { if ((M.posts || []).indexOf(p) >= 0 && stocked(M.R, rnd())) out.push({ dog: d, at: 'market', P: M.P, post: p }); });
    });
    return out;
  }

  var API = { trades: trades, own: own, rollsAt: rollsAt, tierOk: tierOk, stocked: stocked, deal: deal, rare: rare, shelf: shelf, beside: beside, chance: chance, dogs: dogs };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaShelfOdds = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
