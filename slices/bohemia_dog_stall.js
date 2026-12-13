/* ============================================================================
   THE DOG FOR SALE (CAMP FIVE, 12/4/26; VAMILY rule 499(f), his note 5: 'I also got a dog that can be my accessory that I can release
   at any time'; rule 499(h), Battle Brothers first; CAMP FOUR's NEXT (1) and ARMORY 4's NEXT 'the dog for sale').
   MEASURED: the fight lets a dog go off a man's belt (COMBAT SEVEN) and the camp lays it by the fire (CAMP FOUR), but no shelf in the
   valley sold one, so no game had a dog.
   BATTLE BROTHERS: 'Wardogs can occasionally be purchased from ordinary Markets in settlements with Barracks and Stone Watchtower'
   (bb_all/1033_Hounds.txt); a kennel sells them every delivery, and kennels stand only in small and medium forts, which this valley
   has none of (its forts are large).
   NOW the stall of a place with a watch beside it (the map's roll: a stone watchtower or a fortified outpost, records/target/bb/
   town_mix.json posts, engine/bohemia_town_mix.js posts) shows THE DOG when its delivery has one (R 60 for each watch,
   engine/bohemia_shelf_odds.js dogs, from records/target/bb/hounds.json shops); two taps buy it and it goes on a man's belt (Battle
   Brothers' accessory slot, hounds.json slot): the man the shop's strip shows, else YOU, else the next man with an empty belt (rule
   210: what you buy goes on the man, the town screen's wearBought); every belt full, or no company known yet, the stash. A watch with
   no dog this delivery says when the next comes. The words are draft:true.
   ECONOMY ELEVEN 12/6/26 (VAMILY rule 550, Paolo 12/6 with his screenshot of the stall's 'A DOG FROM THE WATCH': 'why the fuck am I
   able to buy dogs from stalls? ... You can only buy them when you see kennels.'; records/BOHEMIA_ECONOMY_ELEVEN_THE_STALL_IS_FOOD_AND_
   THE_DOG_IS_THE_KENNELS_12_6_26.md): A DOG IS SOLD ONLY AT A KENNEL. The watch's market door is gone from the roll (engine/
   bohemia_shelf_odds.js dogs), the data (hounds.json shops.value: the kennel; Battle Brothers' market row kept beside it as bb_market,
   a source) and this module (no stall lines, no watch); the kennel, every delivery at 0.75, is the one door (three in every game).
   ONE THING, ONE PLACE (rule 495(b)(c)): the dog's stall lives here, not as a patch in the town screen; the screen hands it what it
   borrows (slices/BOHEMIA_SETTLEMENT_SCREEN.html DOG_STALL, the way the camp's part of the crew screen borrows CREW_CAMP) and asks it
   for the delivery's dogs (restock) and the stall's dog lines (stallSheet). Gate: gates/the_dog_for_sale_gate.js.
   FIXES TWELVE 12/7/26 (VAMILY rule 581, Paolo 12/7: 'Bro I just bought 5 dogs, they go in the inventory slot like anything else, where
   tf are the dogs I bought'; records/BOHEMIA_FIXES_TWELVE_EVERY_DOG_HE_BUYS_12_7_26.md). REPRODUCED on the demo, a crew of three, five
   dogs bought at the Anarchists' kennel: the buy itself chose where each went: dogs one to three onto the first man with an empty
   ACCESSORY (YOU, DESI, RAUL, unasked), four and five to the end of the stash; the inventory he opens shows only the stash and the one
   man he is looking at, so of five he paid for he met two pictures at the end of the stash and nothing that said where the rest were.
   THE CAUSE WAS HERE, in buy(): a dog took its own path (the 'first empty belt' pick) instead of the way a bought thing lands.
   NOW a bought dog is ONE ITEM IN THE STASH, every time, five bought is five in the stash; the inventory opens on it at once (the crew
   screen on INVENTORY, on the man ONE TAP on a dog in the stash gives it to, his ACCESSORY lit, and his line saying how many dogs wait
   there); he puts each in the ACCESSORY of the man he picks (the crew screen's tap, rule 519(b)). A full stash refuses the buy before
   any money moves: nothing he pays for vanishes. Gate: gates/every_dog_he_buys_gate.js.
   FIXES THIRTEEN 12/7/26 (rule 581(c), 'Bro, how are dogs in my inventory not fixed [in] the update'): the dogs the OLD buy put on his men
   are mended into the stash once when an old game loads (engine/bohemia_dog_belt.js stashOnce), and the line the inventory says over
   the stash's dogs is that module's (stashLine), for this buy and for the mending alike. Gate: gates/every_dog_in_an_old_save_gate.js.
   ============================================================================ */
(function (root) {
  'use strict';
  var H = null, HOST = null, SAID = null;
  try { fetch('../records/target/bb/hounds.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { H = j; again(); }).catch(function () {}); } catch (e) {}
  /* the dog's file arrived: the shelf is rolled again, and an open kennel drawn again */
  function again() { if (!HOST || !H) return; try { HOST.restock(); var o = HOST.S().open; if (o === 'dogs') HOST.openB(o); } catch (e) {} }
  function place() { var S = HOST.S(); return S && S.place; }

  /* the dogs this delivery, as shelf pieces: the dog's worth (hounds.json price, at ten to one like every piece) times its shop's P;
     the shelf's price loop puts the town's own on it (restock) */
  /* WORLD 26 12/5 (ask row 871): the delivery's dogs (engine/bohemia_shelf_odds.js dogs), THE KENNEL's (kennelStock, S.stock.kennel);
     ECONOMY ELEVEN (rule 550): the kennel is the only door, so the roll is the kennel's and nothing else */
  function kennelStock(host) { return roll(host).filter(function (d) { return d.at === 'kennel'; }); }
  function roll(host) {
    HOST = host || HOST; var SO = root.BohemiaShelfOdds, S = HOST && HOST.S(); if (!SO || !SO.dogs || !H || !S || S.camp || !S.place) return [];
    var per = HOST.period(), R = HOST.rng(HOST.seedOf(S.place.name + ':stock:dogs' + (per ? ':' + per : '')));
    return SO.dogs(S.place, H, R).map(function (x) { var d = x.dog, n = d.numbers || {}, b = d.bite_numbers || {};
      return { id: d.id, kind: 'dog', name: d.name, price: HOST.priceOf(((d.price && d.price.crowns) || 0) * x.P), at: x.at, post: x.post, icon: (d.look && d.look.icon) || null,
               line: d.line, nums: 'bite ' + ((b.damage || [])[0] || 0) + '-' + ((b.damage || [])[1] || 0) + '  hits ' + (n.hp || 0) }; });
  }
  /* FIXES TWELVE (rule 581): the man the crew screen opens on after a buy, the one ONE TAP on a dog in the stash gives it to: YOU while
     your ACCESSORY is empty, else the first man whose is, else YOU (a tap then swaps, the old dog to the stash). Nobody is given a dog
     here: the buy only ever puts it in the stash */
  function taker() { var crew = HOST.crew(), free = crew.filter(function (m) { return !(m.gear && m.gear.belt); }), you = function (m) { return m.main; };
    return free.filter(you)[0] || free[0] || crew.filter(you)[0] || crew[0] || null; }
  function dogsInStash() { var b = (HOST.S() || {}).stash; return Array.isArray(b) ? b.filter(function (x) { return x && x.kind === 'dog'; }).length : 0; }
  /* DOGS THREE 12/12 (VAMILY rule 630, Paolo 12/12: 'Why can't they just work like items do?'): THE KENNEL IS A SHOP. Its dogs sit on
     THEIR SHELF beside YOUR BAG and are bought and sold with the shop's own double tap (slices/BOHEMIA_SETTLEMENT_SCREEN.html shopSheet
     'kennel', shopBuy, shopSell): onto the ACCESSORY of the man the compare shows (a man with an empty one first), or to the stash. The
     kennel's own list, two taps and its own buy (CAMP FIVE, WORLD 26, FIXES TWELVE) are deleted; what stays here is the roll, the dog
     as an item, and the gates' door. */
  /* a dog as an item, by its id (the dog a man already carries, sent to the stash when another takes his ACCESSORY) */
  function itemOf(id) {
    var d = ((H && H.dogs) || []).filter(function (x) { return x && x.id === id; })[0]; if (!d) return id ? { id: id, kind: 'dog', name: String(id).replace(/_/g, ' '), keep: true } : null;
    var n = d.numbers || {}, b = d.bite_numbers || {};
    return { id: d.id, kind: 'dog', name: d.name, price: (d.price && d.price.crowns) || 0, icon: (d.look && d.look.icon) || null, line: d.line, keep: true,
             nums: 'bite ' + ((b.damage || [])[0] || 0) + '-' + ((b.damage || [])[1] || 0) + '  hits ' + (n.hp || 0) };
  }
  /* the shop bought a dog (shopBuy calls this after the money, the shelf and the bag moved): the gates' door, what it cost and where */
  function bought(it, man, said) {
    if (!HOST) return;
    var S = HOST.S(), n = dogsInStash(), m = taker();
    SAID = said || null;
    root.__DOG_BOUGHT = { id: it.id, price: it.price, man: man ? man.name : null, stash: !man, dogs: n, opensOn: m ? m.name : null, main: !!(man && man.main), said: said, told: said,
                          at: 'kennel', place: S.place && S.place.name, n: ((root.__DOG_BOUGHT || {}).n | 0) + 1 };
  }
  /* the screen hands what it borrows once; the gate's door: o.day moves the map's day (a later delivery: restock), o.cash puts
     batteries in the purse, o.kennel opens THE KENNEL (rule 550: the only door; o.stall opens THE STALL, which sells no dog). The kennel's keeper is the shop's
     (the town screen's speak 'dogs'); his sheet is the shop's (rule 630) */
  function attach(host) {
    HOST = host; again();
    root.__THE_DOG_FOR_SALE = function (o) { o = o || {}; var S = HOST.S();
      if (typeof o.day === 'number') { S.mapDay = o.day; HOST.restock(); }
      if (o.cash > 0) HOST.cash(o.cash);
      if (o.stall) HOST.openB('stall');
      if (o.kennel) HOST.openB('dogs');
      var m = taker(), P = S.place || {};
      return { bats: HOST.bats(), open: S.open, said: S.open === 'dogs' ? (S.shopSaid || SAID) : S.stallSaid, day: S.mapDay, place: P.name, posts: P.posts,
               kennel: Array.isArray(P.mix) && P.mix.indexOf('dogs') >= 0 && P.mixFor === P.name,
               dogs: ((S.stock && S.stock.kennel) || []).map(function (d) { return { id: d.id, price: d.price, at: d.at }; }), man: m ? m.name : null }; };
  }
  root.BohemiaDogStall = { attach: attach, kennelStock: kennelStock, itemOf: itemOf, bought: bought, ready: function () { return !!H; } };
})(typeof window !== 'undefined' ? window : this);
