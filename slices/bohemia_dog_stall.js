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
   ONE THING, ONE PLACE (rule 495(b)(c)): the dog's stall lives here, not as a patch in the town screen; the screen hands it what it
   borrows (slices/BOHEMIA_SETTLEMENT_SCREEN.html DOG_STALL, the way the camp's part of the crew screen borrows CREW_CAMP) and asks it
   for the delivery's dogs (restock) and the stall's dog lines (stallSheet). Gate: gates/the_dog_for_sale_gate.js.
   ============================================================================ */
(function (root) {
  'use strict';
  var H = null, HOST = null, TAP = { i: -1, t: 0, sel: -1 };
  try { fetch('../records/target/bb/hounds.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { H = j; again(); }).catch(function () {}); } catch (e) {}
  /* the dog's file arrived: the shelf is rolled again, and an open stall drawn again */
  function again() { if (!HOST || !H) return; try { HOST.restock(); var o = HOST.S().open; if (o === 'stall' || o === 'dogs') HOST.openB(o); } catch (e) {} }
  function place() { var S = HOST.S(); return S && S.place; }

  /* the dogs this delivery, as shelf pieces: the dog's worth (hounds.json price, at ten to one like every piece) times its shop's P;
     the shelf's price loop puts the town's own on it (restock) */
  /* WORLD 26 12/5 (ask row 871): the delivery's dogs in one roll (engine/bohemia_shelf_odds.js dogs: the kennel's first, then each
     watch's), split by where they are sold: THE STALL keeps the watch's (stock), THE KENNEL its own (kennelStock, S.stock.kennel) */
  function stock(host) { return roll(host).filter(function (d) { return d.at !== 'kennel'; }); }
  function kennelStock(host) { return roll(host).filter(function (d) { return d.at === 'kennel'; }); }
  function roll(host) {
    HOST = host || HOST; var SO = root.BohemiaShelfOdds, S = HOST && HOST.S(); if (!SO || !SO.dogs || !H || !S || S.camp || !S.place) return [];
    var per = HOST.period(), R = HOST.rng(HOST.seedOf(S.place.name + ':stock:dogs' + (per ? ':' + per : '')));
    return SO.dogs(S.place, H, R).map(function (x) { var d = x.dog, n = d.numbers || {}, b = d.bite_numbers || {};
      return { id: d.id, kind: 'dog', name: d.name, price: HOST.priceOf(((d.price && d.price.crowns) || 0) * x.P), at: x.at, post: x.post, icon: (d.look && d.look.icon) || null,
               line: d.line, nums: 'bite ' + ((b.damage || [])[0] || 0) + '-' + ((b.damage || [])[1] || 0) + '  hits ' + (n.hp || 0) }; });
  }
  /* a watch beside this place that puts dogs on its market, in words ('a stone watchtower'), or null */
  function watch() {
    var S = HOST.S(), P = S.place && S.place.posts, M = H && H.shops && H.shops.value && H.shops.value.market;
    if (S.camp || !Array.isArray(P) || !M || S.place.mixFor !== S.place.name) return null;
    var w = P.filter(function (p) { return (M.posts || []).indexOf(p) >= 0; })[0]; if (!w) return null;
    return w === 'stone_watchtower' ? 'a stone watchtower' : w === 'fortified_outpost' ? 'a fortified outpost' : w.replace(/_/g, ' ');   /* draft:true */
  }
  /* who takes it: a man with an empty belt, the shop strip's man first, else YOU, else the first (rule 210) */
  function man() { var S = HOST.S(), crew = HOST.crew(), free = crew.filter(function (m) { return !(m.gear && m.gear.belt); });
    return free.filter(function (m) { return m.name === S.shopMan; })[0] || free.filter(function (m) { return m.main; })[0] || free[0] || null; }
  /* UI NINE 12/6 __THE_DOG_HE_CAN_FIND__ (VAMILY rule 519(a), Paolo 12/6: 'I bought a dog idk how to equip it'): the buy says WHO has
     it, by name, from his own face (whoSays), never 'you keep the dog' from the dog man's mouth. draft:true */
  function whoHas(m, it) { return (m.main ? 'The ' + it.name + ' is on your belt.' : m.name + ' has the ' + it.name + ' on his belt.') + ' In a fight, LET GO sets it on them.'; }
  function mine(m, it) { return (m.main ? 'The ' + it.name + ' is on my belt.' : 'I have the ' + it.name + ' on my belt.') + ' In a fight, LET GO and it bites.'; }   /* from his own mouth */
  /* his face and his name over the line, under the dog man's (the screen's own mouth, HOST.manSays) */
  function whoSays(body) { var b = root.__DOG_BOUGHT; if (!b || !b.man || !HOST.manSays || b.shown === b.n) return; b.shown = b.n;
    try { body.appendChild(HOST.manSays({ name: b.man, main: b.main, look: b.look }, b.mine || b.said)); } catch (e) {} }
  /* where it goes with no free belt: every man's is full, or the shop knows no company yet (the crew screen puts it on a belt) */
  function noBelt() { return HOST.crew().length ? 'Every belt is full: it waits in your stash.' : 'It waits in your stash. Put it on a man\'s belt on the crew screen.'; }   /* draft:true */
  function bought(at) { var S = HOST.S(), re = at === 'kennel' ? /^kennel:/ : /^dogs:/; return ((S.sold || {})[HOST.soldKey()] || []).some(function (x) { return re.test(x); }); }
  function shelfOf(at) { return at === 'kennel' ? 'kennel' : 'dogs'; }   /* S.stock's key, and the sold list's word */

  /* THE STALL's dog lines: a heading, each dog with its picture, its words and BUY; nothing at a place with no watch */
  function lines(host, at) {
    HOST = host || HOST; at = at === 'kennel' ? 'kennel' : 'market';
    var S = HOST.S(), w = document.createElement('div'); w.className = 'stgear stdogs'; w.id = at === 'kennel' ? 'kenneldogs' : 'stalldogs';
    var L = (S.stock && S.stock[shelfOf(at)]) || [], wt = at === 'kennel' ? null : watch(); if (!L.length && !wt && at !== 'kennel') return w;
    var h = document.createElement('div'); h.className = 'slots';
    if (at === 'kennel') h.textContent = L.length ? 'WAR DOGS, BRED HERE' : (bought('kennel') ? 'YOU TOOK THE KENNEL\'S DOG. ' : 'NO DOGS LEFT. ') + HOST.clockWords();   /* draft:true */
    else h.textContent = L.length ? 'A DOG FROM THE WATCH' : (bought() ? 'YOU TOOK THE WATCH\'S DOG. ' : 'NO DOG THIS TIME. ') + 'THE WATCH SELLS ONE NOW AND THEN, ' + HOST.clockWords();   /* draft:true */
    w.appendChild(h);
    L.forEach(function (it, i) {
      var ln = document.createElement('div'); ln.className = 'act stline stgline stdog'; ln.dataset.dog = it.id; ln.dataset.price = it.price; ln.dataset.at = it.at;
      var ic = HOST.icon(it); if (ic) ln.appendChild(ic);
      var l = document.createElement('span'); l.className = 'stl'; l.textContent = it.name;
      var wd = document.createElement('small'); wd.textContent = 'ON A BELT. LET GO, IT FIGHTS. ' + it.nums.toUpperCase(); l.appendChild(wd); ln.appendChild(l);   /* draft:true */
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sb buy' + (TAP.sel === i ? ' sel' : '') + (HOST.bats() < it.price ? ' poor' : ''); b.dataset.side = 'buy'; b.dataset.p = it.price;
      var cap = document.createElement('small'); cap.textContent = 'BUY'; b.appendChild(cap);
      var pr = document.createElement('span'); pr.className = 'sp'; var bi = document.createElement('img'); bi.src = 'supply_icons/batteries.png'; bi.alt = ''; pr.appendChild(bi); pr.appendChild(document.createTextNode(String(it.price))); b.appendChild(pr);
      b.setAttribute('aria-label', 'Buy the ' + it.name + ', ' + HOST.money(it.price));
      b.addEventListener('click', function (e) { tap(i, it, false, e, at); });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); tap(i, it, true, null, at); });
      ln.appendChild(b); w.appendChild(ln);
    });
    return w;
  }
  /* one tap lights it and the strip says where it goes; two buy it (rule 249, the stall's way) */
  function tap(i, it, now1, e, at) {
    var S = HOST.S(), now = HOST.finger(e), twice = now1 || (TAP.i === i && TAP.at === at && now - TAP.t < 450), said;
    TAP.i = i; TAP.t = now; TAP.at = at; if (at !== 'kennel') { S.stallSel = null; HOST.gearOff(); }
    var m = man();
    if (twice) { TAP.i = -1; TAP.sel = -1; said = buy(it, at); var b0 = root.__DOG_BOUGHT; if (at === 'kennel' && b0 && b0.man && b0.said === said) said = 'Sold. He knows the belt, and he knows the bite.'; }   /* UI NINE: the dog man's own word; WHO has it is said by that man's face (whoSays). draft:true */
    else { TAP.sel = i; said = 'The ' + it.name + ': ' + HOST.money(it.price) + '. ' + (m ? (m.main ? 'It goes on your belt.' : 'It goes on ' + HOST.manWord(m) + '\'s belt.') : noBelt()) + ' Tap it twice to buy.'; }   /* draft:true */
    if (at === 'kennel') { HOST.openB('dogs', said); return; }   /* WORLD 26: the dog man says it, from his own mouth (rule 19) */
    S.stallSaid = said;
    HOST.mark(); var g = document.getElementById('stalldogs'); if (g) g.replaceWith(lines());   /* after the stall's marks, so the dog lit stays lit */
    HOST.strip();
  }
  /* the buy: the money, the shelf, the man (rule 210's one door, the screen's wearBought: the hand-over, a hire's card, the climb and the
     shop's lines all hold it), else the stash */
  function buy(it, at) {
    var S = HOST.S(), sk = shelfOf(at), live = HOST.live(sk, it); if (!live) return 'That dog is gone.';   /* draft:true */
    it = live; if (HOST.bats() < it.price) return 'You are short. ' + it.price + ', and you have ' + HOST.bats() + '.';
    var m = man(); if (!m && HOST.full()) return 'Every belt is full and so is your stash.';
    HOST.pay(it.price, 'buy:' + it.id);
    var ix = S.stock[sk].indexOf(it); if (ix >= 0) S.stock[sk].splice(ix, 1);
    S.sold = S.sold || {}; (S.sold[HOST.soldKey()] = S.sold[HOST.soldKey()] || []).push(sk + ':' + it.id);   /* [the shelf restocks]: bought stays bought this delivery */
    var item = { id: it.id, kind: 'dog', name: it.name, base: it.base, price: it.price, paid: it.price, from: S.place && S.place.name, icon: it.icon, line: it.line, nums: it.nums, keep: true }, said;   /* UI NINE (rule 528): what it cost */
    if (m) { HOST.wear(item, m, { slot: 'belt', was: null, drops: null }); HOST.post('buyArms', { item: item, wornBy: m.name, slot: 'belt' }); HOST.sfx('equip'); said = whoHas(m, item); }
    else { HOST.stash(item); HOST.post('buyArms', { item: item }); HOST.sfx('pickup'); said = 'Yours. ' + noBelt(); }   /* draft:true */
    root.__DOG_BOUGHT = { id: item.id, price: item.price, man: m ? m.name : null, main: !!(m && m.main), look: m ? m.look || null : null, said: said, mine: m ? mine(m, item) : null, at: it.at, place: S.place && S.place.name, n: ((root.__DOG_BOUGHT || {}).n | 0) + 1 };
    HOST.shelf();
    /* UI NINE __THE_DOG_HE_CAN_FIND__ (rule 519(a)): the crew screen opens on the man who has it, his belt lit, the line saying it */
    if (m && HOST.crewOn) try { HOST.crewOn(m.name, said, 'belt'); } catch (e) {}
    return said;
  }
  /* the screen hands what it borrows once; the gate's door: o.day moves the map's day (a later delivery: restock), o.cash puts
     batteries in the purse, o.stall opens THE STALL */
  /* THE KENNEL (WORLD 26 12/5, ask row 871, EYES FIVE 3(a): 'a stranger sees dogs in runs and cannot buy one there'; rule 499(h)):
     Battle Brothers' kennel sells war dogs every delivery (the kennel's row R 0 at 0.75, hounds.json shops.kennel, rolled by
     engine/bohemia_shelf_odds.js dogs where the town has 'dogs': town_mix.json stations.pictured). The dog man speaks; his dogs are
     sold the stall's way (one tap says where it goes, two buy it), and what he says after a tap comes from his mouth */
  function kennel(host, body, acts, line) {
    HOST = host || HOST; var S = HOST.S(), L = (S.stock && S.stock.kennel) || [];
    body.appendChild(HOST.speak('dogs', line || (L.length ? 'Bred mean, trained to come back. One on a belt, you let it go when they close in.' : 'Sold my last one. Come back for the next litter.')));   /* draft:true */
    whoSays(body);   /* UI NINE: who has the dog just bought, his own face */
    acts.appendChild(lines(HOST, 'kennel'));
    root.__THE_KENNEL = { place: S.place && S.place.name, dogs: L.map(function (d) { return { id: d.id, price: d.price, at: d.at }; }), man: (man() || {}).name || null };
  }
  function attach(host) {
    HOST = host; again();
    root.__THE_DOG_FOR_SALE = function (o) { o = o || {}; var S = HOST.S();
      if (typeof o.day === 'number') { S.mapDay = o.day; HOST.restock(); }
      if (o.cash > 0) HOST.cash(o.cash);
      if (o.stall) HOST.openB('stall');
      var m = man();
      return { bats: HOST.bats(), open: S.open, said: S.stallSaid, day: S.mapDay, place: S.place && S.place.name, posts: S.place && S.place.posts, watch: watch(),
               dogs: ((S.stock && S.stock.dogs) || []).map(function (d) { return { id: d.id, price: d.price, at: d.at, post: d.post }; }), man: m ? m.name : null }; };
  }
  root.BohemiaDogStall = { attach: attach, stock: stock, kennelStock: kennelStock, lines: lines, kennel: kennel, ready: function () { return !!H; } };
})(typeof window !== 'undefined' ? window : this);
