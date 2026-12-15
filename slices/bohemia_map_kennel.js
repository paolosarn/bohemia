/* ==========================================================================
   __EVERY_KENNEL_ON_THE_MAP_SELLS_DOGS__ (DOGS THREE, 12/12/26; VAMILY rule 630 as corrected)

   PAOLO 12/12: "Bro, the dogs still aren't fucking fixed yet... Why can't I have dogs yet? Why can't they just work like items do?"
   and "Bro, there are kennels in the city. What the fuck are you talking about? ... I've seen like 5, 4, 3 kennels."

   MEASURED BY PLAY (records/BOHEMIA_DOGS_THREE_EVERY_KENNEL_SELLS_DOGS_12_12_26.md s1, a fresh demo game at phone size): five kennels
   stand on the map. Three are town kennels (the Anarchists, the Homeless, the Trades: the town screen's 'dogs' building), and they sold
   one Guard Dog each through their own list and their own two taps. The ANIMAL SHELTER on Mojave Road (THE KENNEL KEEPER, 'in the
   kennel runs') offered a fight, the keeper as a man and feeding the dogs: NO DOG FOR SALE. THE DOGS' kennel was his lair; once he
   falls the map draws THE KENNEL (slices/bohemia_his_map.js fell, falls.place) and nothing answered a tap on it.

   NOW:
     - THE TOWN KENNELS are shops like any other (slices/BOHEMIA_SETTLEMENT_SCREEN.html shopSheet 'kennel'): the dog on THEIR SHELF
       beside YOUR BAG, the shop's own double tap, onto a man's ACCESSORY or to the stash; sold back the same way.
     - THE ANIMAL SHELTER'S card carries the keeper's dogs on a shelf under her choices (this file): one or two a delivery on the
       shops' own clock (engine/bohemia_stall_prices.js shopClock), at the kennel's price (records/target/bb/hounds.json
       shops.value.kennel: 0.75 times the dog's worth, ten to one like every piece). A double tap buys one: the batteries through the
       road's own purse (BohemiaRoadEvents.apply bats, the way a place sells its goods) and the dog into the stash as ONE ITEM, the
       town kennel's shape, so the crew screen puts it on a man's ACCESSORY like any dog. Bought stays bought this delivery.
     - THE DOGS' KENNEL: before he falls it is his (the boss fight, unchanged). Once he falls his kennel answers a tap and an arrival
       like any place (the map's one door, loopTownAt, finds it; slices/bohemia_place_visits.js shows its card,
       records/target/bb/locations.json region 'THE KENNEL') and its card carries the same shelf.
   Which places are kennels is DATA (a place's visit.kennel: per_delivery, head, empty), so a modder adds one in the files.
     BohemiaMapKennel.is(p)            a place whose card carries a dog shelf (the shelter; THE KENNEL once THE DOGS fell)
     BohemiaMapKennel.stock(p)         the dogs on its shelf now, as items
     BohemiaMapKennel.buy(p, i)        a double tap on dog i: the money, the stash, the shelf
     BohemiaMapKennel.status()         the gates' door: every kennel on the map and what it sells now
   ========================================================================== */
(function (root) {
  'use strict';
  if (typeof loopOpenTown !== 'function') return;
  var H = null, SP = null, KEY = 'bohemia.mapkennel.v1', BOSS = 'THE DOGS';
  var MK = root.BohemiaMapKennel = { bought: [], err: null, said: null };
  try { fetch('../records/target/bb/hounds.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { H = j; }).catch(function () {}); } catch (e) {}
  try { fetch('../records/target/bb/stall_prices.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { SP = j; }).catch(function () {}); } catch (e) {}
  function st() { var s = null; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} if (!s || typeof s !== 'object') s = {}; if (!s.sold || typeof s.sold !== 'object') s.sold = {}; return s; }
  function put(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  try { if (typeof fogNewGame === 'function') { var _fng = fogNewGame; fogNewGame = function () { put({}); return _fng.apply(this, arguments); }; } } catch (e) {}
  function day() { try { return loopDay() | 0; } catch (e) { return 0; } }
  function bats() { try { return loopBats() | 0; } catch (e) { return 0; } }
  function RE() { return root.BohemiaRoadEvents || null; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(a) { return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function slots() { try { return root.BohemiaCamp && BohemiaCamp.stashSlots ? BohemiaCamp.stashSlots() : 99; } catch (e) { return 99; } }   /* __THE_CART_IS_THE_STASH__ (CART ONE, rule 656) */
  function bag() { try { var b = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return Array.isArray(b) ? b : []; } catch (e) { return []; } }

  /* ---- which places are kennels: the data's visit.kennel; THE KENNEL only once THE DOGS fell ---- */
  function hm() { try { return root.BohemiaHisMap && BohemiaHisMap.state ? BohemiaHisMap.state() : null; } catch (e) { return null; } }
  function bossDown() { var h = hm(); return !!(h && h.boss && h.boss.fallen && h.boss.fallen[BOSS]); }
  function kennelOf(p) { return p && p.visit && p.visit.kennel ? p.visit.kennel : null; }
  function is(p) { var K = kennelOf(p); return !!K && (!K.boss || bossDown()); }

  /* ---- the shelf: one or two a delivery on the shops' clock, at the kennel's price ---- */
  function clock(p) {
    var C = root.BohemiaStallPrices, d = day();
    if (C && C.shopClock && SP) { try { var c = C.shopClock(SP, String(p.name), d); if (c && c.period != null) return c; } catch (e) {} }
    return { period: Math.floor(d / 3), left: 3 - d % 3, today: d % 3 === 0 };
  }
  function when(c) { return c.today ? 'New dogs today' : c.left === 1 ? 'New dogs tomorrow' : 'New dogs in ' + c.left + ' days'; }   /* draft:true */
  function dogItem(d, P, place) {
    var n = d.numbers || {}, b = d.bite_numbers || {}, worth = ((d.price && d.price.crowns) || 0) * (+P || 0.75);
    return { id: d.id, kind: 'dog', name: d.name, price: Math.max(1, Math.round(worth / 10)), icon: (d.look && d.look.icon) || null, line: d.line, keep: true, from: place,
             nums: 'bite ' + ((b.damage || [])[0] || 0) + '-' + ((b.damage || [])[1] || 0) + '  hits ' + (n.hp || 0) };
  }
  function stock(p) {
    if (!is(p) || !H) return [];
    var K = kennelOf(p), sh = (H.shops && H.shops.value && H.shops.value.kennel) || {}, c = clock(p), R = rng(hash(p.id + ':dogs:' + c.period));
    var per = Array.isArray(K.per_delivery) ? K.per_delivery : [1, 1], lo = Math.max(0, per[0] | 0), hi = Math.max(lo, per[1] | 0), n = lo + Math.floor(R() * (hi - lo + 1));
    var rows = (H.dogs || []).filter(function (d) { return d && d.id && !d.armored; }), out = [];   /* the armoured dogs are later (hounds.json armored_later) */
    for (var i = 0; i < n && rows.length; i++) out.push(dogItem(rows[i % rows.length], sh.P, p.name));
    return out.slice(st().sold[p.id + ':' + c.period] | 0);
  }

  /* ---- the buy: the money through the road's purse, the dog into the stash as one item ---- */
  function buy(p, i) {
    var L = stock(p), it = L[i | 0], c = clock(p);
    if (!it) return (MK.said = 'That dog is gone.');   /* draft:true */
    if (bats() < it.price) return (MK.said = 'That one is ' + it.price + ' batteries, and you have ' + bats() + '.');
    var b = bag(); if (b.length >= slots()) return (MK.said = 'Your stash is full. Make room and he is yours.');
    var E = RE(); if (!E || !E.apply) return (MK.said = null);
    E.apply({ bats: -it.price }, { id: 'kennel:' + p.id, name: String(p.name), opt: 'dog', why: String(p.name).toLowerCase() + ': a ' + it.name.toLowerCase() });
    it.paid = it.price; b.push(it);
    try { localStorage.setItem('bohemia.bag.v1', JSON.stringify(b)); } catch (e) { MK.err = String(e && e.message || e); }
    var s = st(), k = p.id + ':' + c.period; s.sold[k] = (s.sold[k] | 0) + 1; put(s);
    var dogs = b.filter(function (x) { return x && x.kind === 'dog'; }).length;
    MK.said = 'Sold. He waits in your stash' + (dogs > 1 ? ' with ' + (dogs - 1) + ' more' : '') + '. Put him on a man\'s belt in CREW, ACCESSORY, and let him go when they close in.';   /* draft:true */
    MK.bought.push({ place: p.id, id: it.id, price: it.price, day: day() });
    root.__MAP_DOG_BOUGHT = { place: p.id, name: p.name, id: it.id, price: it.price, dogs: dogs, said: MK.said, n: ((root.__MAP_DOG_BOUGHT || {}).n | 0) + 1 };
    try { if (typeof DAY !== 'undefined' && DAY.happened) DAY.happened('Bought a ' + it.name + ' at ' + p.name, 'place'); } catch (e) {}
    return MK.said;
  }

  /* ---- the shelf on the card (THE STANDARD's pieces, the shop's tile: the dog's picture, its name, its price) ---- */
  (function () { try { if (document.getElementById('mapkennel-css')) return; var s = document.createElement('style'); s.id = 'mapkennel-css';
    s.textContent = '#placecard .pcdogs{margin:0 0 var(--u-s2,6px)}#placecard .pcdogs .u-label{margin:0 0 4px}'
      + '#placecard .pcdg{display:flex;gap:6px;flex-wrap:wrap}'
      + '#placecard .pcdog{position:relative;width:68px;height:74px;padding:2px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;border:1px solid var(--u-line,rgba(220,200,160,.35));background:rgba(12,10,8,.32);color:inherit;font:inherit;cursor:pointer}'
      + '#placecard .pcdog img{width:44px;height:44px;object-fit:contain;image-rendering:pixelated}'
      + '#placecard .pcdog .nm{font-size:var(--u-t1,11px);line-height:1.05;text-align:center}'
      + '#placecard .pcdog .u-price{font-size:var(--u-t1,11px)}'
      + '#placecard .pcdog.sel{outline:2px solid var(--u-gold,#d9b45a);outline-offset:-2px}#placecard .pcdog.dear .u-price{color:#e0604a}'
      + '#placecard .pcdsay{font-size:var(--u-t1,11px);margin:4px 0 0;opacity:.9}';
    (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
  function html(p) {
    var K = kennelOf(p) || {}, L = stock(p), c = clock(p), you = bats();
    var head = esc(K.head || 'DOGS FOR SALE') + ' · ' + esc(when(c).toUpperCase());
    var tiles = L.map(function (it, i) {
      return '<button class="pcdog' + (it.price > you ? ' dear' : '') + '" data-dog="' + i + '" data-id="' + esc(it.id) + '" aria-label="' + esc(it.name + ', ' + it.price + ' batteries. Tap twice to buy') + '">'
        + (it.icon ? '<img alt="" src="' + esc(it.icon) + '">' : '') + '<span class="nm">' + esc(it.name) + '</span><span class="u-price">' + it.price + '</span></button>';
    }).join('');
    var say = MK.said || (L.length ? (L[0].nums || '').toUpperCase() + '. Tap a dog twice to buy him.' : String(K.empty || 'No dogs to sell right now.').replace('{when}', when(c)));   /* draft:true */
    return '<div class="pcdogs" data-kennel="' + esc(p.id) + '"><div class="u-label">' + head + '</div><div class="pcdg">' + tiles + '</div><p class="pcdsay" data-draft="true">' + esc(say) + '</p></div>';
  }
  /* one tap picks a dog and says what it does; a double tap (or a right click) buys it, the shop's way; the card's first beat takes no press */
  function wire(el, p) {
    var box = el.querySelector('.pcdogs'); if (!box) return;
    var born = Date.now(), TAP = { i: -1, t: 0 };
    var redraw = function () { var nb = document.createElement('div'); nb.innerHTML = html(p); var n = nb.firstChild; box.parentNode.replaceChild(n, box); MK.said = null; wire(el, p); };
    Array.prototype.forEach.call(box.querySelectorAll('[data-dog]'), function (b) {
      var i = b.getAttribute('data-dog') | 0;
      var go = function (now, force) {
        if (Date.now() - born < 500 && !force) return;
        var twice = force || (TAP.i === i && now - TAP.t < 450); TAP.i = i; TAP.t = now;
        if (twice) { TAP.i = -1; buy(p, i); redraw(); return; }
        Array.prototype.forEach.call(box.querySelectorAll('.pcdog'), function (x) { x.classList.toggle('sel', x === b); });
      };
      b.addEventListener('pointerup', function (ev) { ev.stopPropagation(); ev.preventDefault(); go(ev.timeStamp || Date.now(), false); });
      b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); ev.stopPropagation(); go(0, true); });
    });
  }

  /* ---- THE DOGS' kennel, once he fell: the map's one door finds it (a tap on it, an arrival on it) ---- */
  function bossKennelAt(x, y, r) {
    if (!bossDown()) return null; var h = hm(), P = ((h && h.places) || []).filter(function (q) { return q && q.n === BOSS; })[0]; if (!P) return null;
    if (Math.max(Math.abs((P.x | 0) - (x | 0)), Math.abs((P.y | 0) - (y | 0))) > Math.max(0, r | 0)) return null;
    return { name: String(P.name || 'THE KENNEL'), x: P.x | 0, y: P.y | 0, role: 'place', region: true, kennel: BOSS };
  }
  if (typeof loopTownAt === 'function') { var _at = loopTownAt; loopTownAt = function (x, y, r) { var t = _at.apply(this, arguments); if (t) return t; try { return bossKennelAt(x, y, r); } catch (e) { return null; } }; }

  /* ---- the gates' door: every kennel on the map, where it stands and what it sells now ---- */
  function status() {
    var out = { ready: !!H, bossDown: bossDown(), kennels: [] }, RP = root.BOH_REAL_PLACES, PV = root.BohemiaPlaceVisits;
    ((RP && RP.list) || []).forEach(function (p) { if (!kennelOf(p)) return; var c = ((RP.cells || []).filter(function (q) { return q && q.id === p.id; })[0]) || {};
      out.kennels.push({ id: p.id, name: p.name, x: c.x, y: c.y, open: is(p), dogs: stock(p).map(function (d) { return { id: d.id, price: d.price }; }) }); });
    var h = hm(), B = ((h && h.places) || []).filter(function (q) { return q && q.n === BOSS; })[0];
    if (B && PV && PV.placeOf) { var bp = PV.placeOf({ name: B.name, x: B.x, y: B.y, role: 'place', region: true }); if (bp) out.kennels.push({ id: bp.id, name: bp.name, x: B.x, y: B.y, open: is(bp), boss: BOSS, dogs: stock(bp).map(function (d) { return { id: d.id, price: d.price }; }) }); }
    return out;
  }
  MK.is = is; MK.stock = stock; MK.buy = buy; MK.html = html; MK.wire = wire; MK.status = status; MK.at = bossKennelAt; MK.ready = function () { return !!H; };
})(window);
