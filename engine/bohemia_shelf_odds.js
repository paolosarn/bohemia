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

  /* a row that Battle Brothers' shop lists deal by its own rarity: never in the value band's roll */
  function own(r) { return !!(r && r.shop && Array.isArray(r.shop.rolls) && r.shop.rolls.length); }

  /* fillStash: on the shelf when rand(0, 100) >= R, 101 outcomes; u a 0..1 draw */
  function stocked(R, u) { return Math.floor(u * 101) >= R; }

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
  function rare(rows, at, rnd, place) {
    var out = [];
    (rows || []).forEach(function (r) {
      if (!own(r) || r.shop.at !== at) return;
      var hit = false, rolls = r.shop.rolls.concat(beside(r, place));
      for (var i = 0; i < rolls.length; i++) if (stocked(rolls[i], rnd())) hit = true;
      if (hit) out.push(r);
    });
    return out;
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

  var API = { trades: trades, own: own, stocked: stocked, rare: rare, beside: beside, chance: chance, dogs: dogs };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaShelfOdds = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
