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
   ============================================================================ */
(function (root) {
  'use strict';
  var H = null, HOST = null, TAP = { i: -1, t: 0, sel: -1 }, SAID = null;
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
  /* whose ACCESSORY, in his words (UI NINE 12/6 __THE_DOG_HE_CAN_FIND__, rule 519(a): the line names him or your slot) */
  function whose(m) { return m.main ? 'your' : String(m.name).charAt(0) + String(m.name).slice(1).toLowerCase() + '\'s'; }
  /* what the inventory says when it opens on the bought dog (rule 581(b): where it is, how many wait there, the one tap). draft:true */
  function tell(it, n, m) {
    var where = n > 1 ? n + ' dogs are in your stash now.' : 'The ' + it.name + ' is in your stash.';
    if (!m) return where + ' Tap one to put it in a man\'s ACCESSORY.';
    return where + (m.gear && m.gear.belt ? ' Every ACCESSORY has one: tap a dog to swap it into ' + whose(m) + '.' : ' Tap ' + (n > 1 ? 'one' : 'it') + ' to put it in ' + whose(m) + ' ACCESSORY.');
  }
  function bought() { var S = HOST.S(); return ((S.sold || {})[HOST.soldKey()] || []).some(function (x) { return /^kennel:/.test(x); }); }

  /* THE KENNEL's dog lines: a heading, each dog with its picture, its words and BUY */
  function lines(host) {
    HOST = host || HOST; var at = 'kennel';
    var S = HOST.S(), w = document.createElement('div'); w.className = 'stgear stdogs'; w.id = 'kenneldogs';
    var L = (S.stock && S.stock.kennel) || [];
    var h = document.createElement('div'); h.className = 'slots';
    h.textContent = L.length ? 'WAR DOGS, BRED HERE' : (bought() ? 'YOU BOUGHT THE KENNEL\'S LAST DOG. ' : 'NO DOGS LEFT. ') + HOST.clockWords();   /* draft:true */
    w.appendChild(h);
    L.forEach(function (it, i) {
      var ln = document.createElement('div'); ln.className = 'act stline stgline stdog'; ln.dataset.dog = it.id; ln.dataset.price = it.price; ln.dataset.at = it.at;
      var ic = HOST.icon(it); if (ic) ln.appendChild(ic);
      var l = document.createElement('span'); l.className = 'stl'; l.textContent = it.name;
      var wd = document.createElement('small'); wd.textContent = 'IT GOES IN YOUR STASH. IN A MAN\'S ACCESSORY IT ATTACKS WHEN YOU LET IT GO. ' + it.nums.toUpperCase(); l.appendChild(wd); ln.appendChild(l);   /* draft:true; FIXES TWELVE (rule 581): where it lands */
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sb buy' + (TAP.sel === i ? ' sel' : '') + (HOST.bats() < it.price ? ' poor' : ''); b.dataset.side = 'buy'; b.dataset.p = it.price;
      var cap = document.createElement('small'); cap.textContent = 'BUY'; b.appendChild(cap);
      var pr = document.createElement('span'); pr.className = 'sp'; var bi = document.createElement('img'); bi.src = 'supply_icons/batteries.png'; bi.alt = ''; pr.appendChild(bi); pr.appendChild(document.createTextNode(String(it.price))); b.appendChild(pr);
      b.setAttribute('aria-label', 'Buy the ' + it.name + ', ' + HOST.money(it.price));
      b.addEventListener('click', function (e) { tap(i, it, false, e); });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); tap(i, it, true, null); });
      ln.appendChild(b); w.appendChild(ln);
    });
    return w;
  }
  /* one tap lights it and the dog man says where it goes; two buy it (rule 249, the stall's way) */
  function tap(i, it, now1, e) {
    var now = HOST.finger(e), twice = now1 || (TAP.i === i && now - TAP.t < 450), said;
    TAP.i = i; TAP.t = now;
    if (twice) { TAP.i = -1; TAP.sel = -1; said = buy(it); }
    else { TAP.sel = i; said = 'The ' + it.name + ': ' + HOST.money(it.price) + '. It goes in your stash, and from there in any man\'s ACCESSORY. Tap it twice to buy.'; }   /* draft:true; FIXES TWELVE (rule 581) */
    SAID = said; HOST.openB('dogs', said);   /* WORLD 26: the dog man says it, from his own mouth (rule 19) */
  }
  /* the buy (FIXES TWELVE, rule 581): the money, the shelf, and the dog in the STASH, one item like any other; the inventory opens on it
     (the crew screen's INVENTORY, the man one tap gives it to, his ACCESSORY lit, the line saying how many dogs wait there: UI NINE's
     door, rule 519(a)). A full stash refuses the buy before any money moves */
  function buy(it) {
    var S = HOST.S(), sk = 'kennel', live = HOST.live(sk, it); if (!live) return 'That dog is gone.';   /* draft:true; the kennel's shelf, the only door (rule 550) */
    it = live; if (HOST.bats() < it.price) return 'That costs ' + HOST.money(it.price) + ', and you only have ' + HOST.bats() + '.';
    if (HOST.full()) return 'Your stash is full. Make room in it and he\'s yours.';   /* draft:true */
    HOST.pay(it.price, 'buy:' + it.id);
    var ix = S.stock[sk].indexOf(it); if (ix >= 0) S.stock[sk].splice(ix, 1);
    S.sold = S.sold || {}; (S.sold[HOST.soldKey()] = S.sold[HOST.soldKey()] || []).push(sk + ':' + it.id);   /* [the shelf restocks]: bought stays bought this delivery */
    var item = { id: it.id, kind: 'dog', name: it.name, base: it.base, price: it.price, paid: it.price, from: S.place && S.place.name, icon: it.icon, line: it.line, nums: it.nums, keep: true };   /* UI NINE (rule 528): what it cost */
    HOST.stash(item); HOST.post('buyArms', { item: item }); HOST.sfx('pickup');
    var n = dogsInStash(), m = taker(), told = tell(item, n, m);
    var said = n > 1 ? 'Sold. That\'s ' + n + ' of mine waiting in your stash. Put each in a man\'s ACCESSORY and let it go when they close in.' : 'Sold. He waits in your stash. Put him in a man\'s ACCESSORY and let him go when they close in.';   /* the dog man's own words. draft:true */
    root.__DOG_BOUGHT = { id: item.id, price: item.price, man: null, stash: true, dogs: n, opensOn: m ? m.name : null, main: !!(m && m.main), said: said, told: told, at: it.at, place: S.place && S.place.name, n: ((root.__DOG_BOUGHT || {}).n | 0) + 1 };
    HOST.shelf();
    /* the inventory, at once: the stash with the dog in it, on the man a tap gives it to, his ACCESSORY lit (the slot opens INVENTORY,
       rule 549(b)) */
    if (HOST.crewOn) try { HOST.crewOn(m ? m.name : null, told, 'belt'); } catch (e) {}
    return said;
  }
  /* the screen hands what it borrows once; the gate's door: o.day moves the map's day (a later delivery: restock), o.cash puts
     batteries in the purse, o.kennel opens THE KENNEL (rule 550: the only door; o.stall opens THE STALL, which sells no dog) */
  /* THE KENNEL (WORLD 26 12/5, ask row 871, EYES FIVE 3(a): 'a stranger sees dogs in runs and cannot buy one there'; rule 499(h)):
     Battle Brothers' kennel sells war dogs every delivery (the kennel's row R 0 at 0.75, hounds.json shops.kennel, rolled by
     engine/bohemia_shelf_odds.js dogs where the town has 'dogs': town_mix.json stations.pictured). The dog man speaks; his dogs are
     sold the stall's way (one tap says where it goes, two buy it), and what he says after a tap comes from his mouth */
  function kennel(host, body, acts, line) {
    HOST = host || HOST; var S = HOST.S(), L = (S.stock && S.stock.kennel) || [];
    body.appendChild(HOST.speak('dogs', line || (L.length ? 'I breed them mean and train them to come back. Keep one with you and let the fucker loose when they close in.' : "I sold my last one. Come back when the next litter's ready.")));   /* draft:true */
    /* FIXES TWELVE (rule 581): no man's face says he has the dog (UI NINE's whoSays): nobody does until he puts it on one; the dog man
       says where it is, and the inventory opens on it */
    acts.appendChild(lines(HOST));
    root.__THE_KENNEL = { place: S.place && S.place.name, dogs: L.map(function (d) { return { id: d.id, price: d.price, at: d.at }; }), man: (taker() || {}).name || null };
  }
  function attach(host) {
    HOST = host; again();
    root.__THE_DOG_FOR_SALE = function (o) { o = o || {}; var S = HOST.S();
      if (typeof o.day === 'number') { S.mapDay = o.day; HOST.restock(); }
      if (o.cash > 0) HOST.cash(o.cash);
      if (o.stall) HOST.openB('stall');
      if (o.kennel) HOST.openB('dogs');
      var m = taker(), P = S.place || {};
      return { bats: HOST.bats(), open: S.open, said: S.open === 'dogs' ? SAID : S.stallSaid, day: S.mapDay, place: P.name, posts: P.posts,
               kennel: Array.isArray(P.mix) && P.mix.indexOf('dogs') >= 0 && P.mixFor === P.name,
               dogs: ((S.stock && S.stock.kennel) || []).map(function (d) { return { id: d.id, price: d.price, at: d.at }; }), man: m ? m.name : null }; };
  }
  root.BohemiaDogStall = { attach: attach, kennelStock: kennelStock, lines: lines, kennel: kennel, ready: function () { return !!H; } };
})(typeof window !== 'undefined' ? window : this);
