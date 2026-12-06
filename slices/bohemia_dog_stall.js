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
  /* who takes it: a man with an empty belt, the shop strip's man first, else YOU, else the first (rule 210) */
  function man() { var S = HOST.S(), crew = HOST.crew(), free = crew.filter(function (m) { return !(m.gear && m.gear.belt); });
    return free.filter(function (m) { return m.name === S.shopMan; })[0] || free.filter(function (m) { return m.main; })[0] || free[0] || null; }
  /* UI NINE 12/6 __THE_DOG_HE_CAN_FIND__ (VAMILY rule 519(a), Paolo 12/6: 'I bought a dog idk how to equip it'): the buy says WHO has
     it, by name, from his own face (whoSays), never 'you keep the dog' from the dog man's mouth. draft:true */
  function whoHas(m, it) { return (m.main ? 'The ' + it.name + ' is in your ACCESSORY.' : m.name + ' has the ' + it.name + ' in his ACCESSORY.') + ' In a fight, tap LET GO and it goes for them.'; }   /* FIXES ELEVEN (rule 540): the slot's one name, the crew screen's ACCESSORY */
  function mine(m, it) { return (m.main ? 'The ' + it.name + ' is with me.' : 'I have the ' + it.name + '.') + ' When I LET GO in a fight, it bites the hell out of them.'; }   /* from his own mouth */
  /* his face and his name over the line, under the dog man's (the screen's own mouth, HOST.manSays) */
  function whoSays(body) { var b = root.__DOG_BOUGHT; if (!b || !b.man || !HOST.manSays || b.shown === b.n) return; b.shown = b.n;
    try { body.appendChild(HOST.manSays({ name: b.man, main: b.main, look: b.look }, b.mine || b.said)); } catch (e) {} }
  /* where it goes with no free belt: every man's is full, or the shop knows no company yet (the crew screen puts it on a belt) */
  function noBelt() { return HOST.crew().length ? 'Every ACCESSORY is full, so the dog waits in your stash.' : 'It waits in your stash. Put it in a man\'s ACCESSORY on the crew screen.'; }   /* draft:true */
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
      var wd = document.createElement('small'); wd.textContent = 'IT GOES IN A MAN\'S ACCESSORY AND ATTACKS WHEN YOU LET IT GO. ' + it.nums.toUpperCase(); l.appendChild(wd); ln.appendChild(l);   /* draft:true */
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
    var m = man();
    if (twice) { TAP.i = -1; TAP.sel = -1; said = buy(it, 'kennel'); var b0 = root.__DOG_BOUGHT; if (b0 && b0.man && b0.said === said) said = "Sold. He's trained to the leash, and he bites like a motherfucker."; }   /* UI NINE: the dog man's own word; WHO has it is said by that man's face (whoSays). draft:true */
    else { TAP.sel = i; said = 'The ' + it.name + ': ' + HOST.money(it.price) + '. ' + (m ? (m.main ? 'It goes in your ACCESSORY.' : 'It goes in ' + HOST.manWord(m) + '\'s ACCESSORY.') : noBelt()) + ' Tap it twice to buy.'; }   /* draft:true */
    SAID = said; HOST.openB('dogs', said);   /* WORLD 26: the dog man says it, from his own mouth (rule 19) */
  }
  /* the buy: the money, the shelf, the man (rule 210's one door, the screen's wearBought: the hand-over, a hire's card, the climb and the
     shop's lines all hold it), else the stash */
  function buy(it, at) {
    var S = HOST.S(), sk = 'kennel', live = HOST.live(sk, it); if (!live) return 'That dog is gone.';   /* draft:true; the kennel's shelf, the only door (rule 550) */
    it = live; if (HOST.bats() < it.price) return 'That costs ' + HOST.money(it.price) + ', and you only have ' + HOST.bats() + '.';
    var m = man(); if (!m && HOST.full()) return 'Every ACCESSORY is full and so is your stash.';
    HOST.pay(it.price, 'buy:' + it.id);
    var ix = S.stock[sk].indexOf(it); if (ix >= 0) S.stock[sk].splice(ix, 1);
    S.sold = S.sold || {}; (S.sold[HOST.soldKey()] = S.sold[HOST.soldKey()] || []).push(sk + ':' + it.id);   /* [the shelf restocks]: bought stays bought this delivery */
    var item = { id: it.id, kind: 'dog', name: it.name, base: it.base, price: it.price, paid: it.price, from: S.place && S.place.name, icon: it.icon, line: it.line, nums: it.nums, keep: true }, said;   /* UI NINE (rule 528): what it cost */
    if (m) { HOST.wear(item, m, { slot: 'belt', was: null, drops: null }); HOST.post('buyArms', { item: item, wornBy: m.name, slot: 'belt' }); HOST.sfx('equip'); said = whoHas(m, item); }
    else { HOST.stash(item); HOST.post('buyArms', { item: item }); HOST.sfx('pickup'); said = "It's yours. " + noBelt(); }   /* draft:true */
    root.__DOG_BOUGHT = { id: item.id, price: item.price, man: m ? m.name : null, main: !!(m && m.main), look: m ? m.look || null : null, said: said, mine: m ? mine(m, item) : null, at: it.at, place: S.place && S.place.name, n: ((root.__DOG_BOUGHT || {}).n | 0) + 1 };
    HOST.shelf();
    /* UI NINE __THE_DOG_HE_CAN_FIND__ (rule 519(a)): the crew screen opens on the man who has it, his belt lit, the line saying it */
    if (m && HOST.crewOn) try { HOST.crewOn(m.name, said, 'belt'); } catch (e) {}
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
    whoSays(acts);   /* UI NINE: who has the dog just bought, his own face. WORLD 29 12/6 (EYES 8, the cheap laptop: 'KORINNE SALCEDO, AT
                        THE KENNEL wrapped into her line, and two lines in one place'): his words go at the head of the kennel's own column, never a
                        second speaker in the keeper's (the wide sheet stands every speaker of #sbody in one grid cell, so two were drawn on one another) */
    acts.appendChild(lines(HOST));
    root.__THE_KENNEL = { place: S.place && S.place.name, dogs: L.map(function (d) { return { id: d.id, price: d.price, at: d.at }; }), man: (man() || {}).name || null };
  }
  function attach(host) {
    HOST = host; again();
    root.__THE_DOG_FOR_SALE = function (o) { o = o || {}; var S = HOST.S();
      if (typeof o.day === 'number') { S.mapDay = o.day; HOST.restock(); }
      if (o.cash > 0) HOST.cash(o.cash);
      if (o.stall) HOST.openB('stall');
      if (o.kennel) HOST.openB('dogs');
      var m = man(), P = S.place || {};
      return { bats: HOST.bats(), open: S.open, said: S.open === 'dogs' ? SAID : S.stallSaid, day: S.mapDay, place: P.name, posts: P.posts,
               kennel: Array.isArray(P.mix) && P.mix.indexOf('dogs') >= 0 && P.mixFor === P.name,
               dogs: ((S.stock && S.stock.kennel) || []).map(function (d) { return { id: d.id, price: d.price, at: d.at }; }), man: m ? m.name : null }; };
  }
  root.BohemiaDogStall = { attach: attach, kennelStock: kennelStock, lines: lines, kennel: kennel, ready: function () { return !!H; } };
})(typeof window !== 'undefined' ? window : this);
