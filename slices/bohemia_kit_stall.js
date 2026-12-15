/* ============================================================================
   THE KIT AT THE STALL (HARVEST TWO, 12/15/26; VAMILY rule 654(b) and (e), ask rows 1197 and 1199).
   PAOLO 12/15: 'very early in the game you should be able to get a meat harvesting kit you know type shit'; 'and remember we are in an
   economic apolcolypse'.
   MEASURED BEFORE: no shelf in the valley had anything to dress a kill with; the harvest (rule 648) used no tool at all.
   NOW the stall shows A FIELD DRESSING ROLL under the trade goods when this delivery has one (engine/bohemia_field_kit.js stallOffer:
   seeded by the place and the shops' restock, a camp's stall 35 in 100, a town 55, a fortress 70; records/target/bb/field_kit.json
   stall), priced in batteries (14, the town's buy knob on it); nobody brought one in, the line says so and the next delivery may. It is
   scrounged, never a neat kit (rule 654(e)): a kitchen knife, a stone, a bedsheet cut into game bags, dish gloves, baling twine, rolled
   in a drop cloth. One tap lights it and the strip says what it is; two taps buy it (rule 249, the stall's own way); it goes in the stash
   as one piece in one slot (its own picture, market_icons/k_field_kit.png). A full stash says so before any money moves. A better piece
   (a gut hook, a hacksaw) is never sold here: it is a find off a dead man (the end screen's WHAT THEY LEFT).
   [bb Battle Brothers: Tools and Supplies 'Can be bought at a Marketplace... Large settlements have higher availability'
    (bb_all/2014_Tools and Supplies.txt); shops resupply every 3 days (bb_all/0827_Game Guide.txt).]
   ONE THING, ONE PLACE (rule 495(b)(c)): the kit's stall lives here, the town screen hands it what it borrows (KIT_STALL in
   slices/BOHEMIA_SETTLEMENT_SCREEN.html, the dog stall's way) and asks it for its line in the stall's sheet. Gate:
   gates/the_kit_and_the_hours_gate.js.
   ============================================================================ */
(function (root) {
  'use strict';
  var F = null, H = null, TAP = { key: null, t: 0 }, SOLD = 'bohemia.kit.sold.v1';
  try { fetch('../records/target/bb/field_kit.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { F = j; again(); }).catch(function () {}); } catch (e) {}
  function again() { try { if (H && H.S().open === 'stall') H.refresh(); } catch (e) {} }
  function W(k, o) { var w = (F && F.words) || {}; return String(w[k] == null ? '' : w[k]).replace(/\{(\w+)\}/g, function (_, x) { return o && o[x] != null ? String(o[x]) : ''; }); }
  function key() { var S = H.S(); return S.place.name + ':' + H.period(); }
  function soldAll() { try { var a = JSON.parse(localStorage.getItem(SOLD) || '{}'); return a && typeof a === 'object' ? a : {}; } catch (e) { return {}; } }
  function sold() { return soldAll()[key()] | 0; }
  function took() { var a = soldAll(), k = key(), place = H.S().place.name; Object.keys(a).forEach(function (x) { if (x !== k && x.slice(0, x.lastIndexOf(':')) === place) delete a[x]; }); a[k] = (a[k] | 0) + 1; try { localStorage.setItem(SOLD, JSON.stringify(a)); } catch (e) {} }
  /* this delivery's roll: in stock or not, how many left, its price */
  function offer() {
    var K = root.BohemiaFieldKit; if (!K || !F || !H) return null; var S = H.S();
    var o = K.stallOffer(F, { place: S.place.name, tier: S.place.tier, period: H.period(), camp: !!S.camp, buyMult: H.buyMult(), day: H.day() });
    o.left = Math.max(0, o.n - sold()); return o;
  }
  function box(o) {
    var b = document.createElement('button'); b.type = 'button'; b.dataset.side = 'buy'; var off = !o.inStock || o.left <= 0 || H.bats() < o.price || H.full();
    b.className = 'sb buy' + (off ? ' off' : '') + (o.inStock && o.left > 0 && H.bats() < o.price ? ' poor' : ''); b.dataset.p = o.inStock ? o.price : '';
    if (off) b.setAttribute('aria-disabled', 'true');
    var cap = document.createElement('small'); cap.textContent = !o.inStock ? W('stall_cap_none') : o.left <= 0 ? W('stall_cap_gone') : W('stall_buy'); b.appendChild(cap);   /* law 18: the words file's */
    var pr = document.createElement('span'); pr.className = 'sp';
    if (o.inStock) { var bi = document.createElement('img'); bi.src = 'supply_icons/batteries.png'; bi.alt = ''; pr.appendChild(bi); pr.appendChild(document.createTextNode(String(o.price))); }
    b.appendChild(pr);
    b.setAttribute('aria-label', W('stall_line') + (o.inStock ? ', ' + H.money(o.price) : ', ' + W('stall_none')));
    b.addEventListener('click', function (e) { tap(false, e); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); tap(true); });
    return b;
  }
  /* the stall's line: the roll's own picture, its name, what is in it, in stock or not, the BUY box */
  function line() {
    var w = document.createElement('div'); w.className = 'stgoods stkit'; w.id = 'stallkit';
    var o = offer(); if (!o) return w;
    var ln = document.createElement('div'); ln.className = 'act tgline kitline'; ln.dataset.key = 'kit:roll'; ln.dataset.in = o.inStock ? '1' : '0'; ln.dataset.left = o.left; ln.dataset.price = o.inStock ? o.price : '';
    var im = document.createElement('img'); im.className = 'pk'; im.alt = ''; im.src = (F && F.icon) || 'market_icons/k_field_kit.png'; ln.appendChild(im);
    var l = document.createElement('span'); l.className = 'stl'; l.textContent = W('stall_line');
    var s1 = document.createElement('small'); s1.textContent = W('stall_sub'); l.appendChild(s1);
    var s2 = document.createElement('small'); s2.textContent = o.inStock ? (o.left > 0 ? W('stall_left', { n: o.left }) : W('stall_none')) : W('stall_none'); l.appendChild(s2);
    var sp = box(o); ln.appendChild(l); ln.appendChild(sp);
    var mirror = sp.cloneNode(true); mirror.className = 'sb sell'; mirror.style.visibility = 'hidden'; mirror.setAttribute('aria-hidden', 'true'); mirror.tabIndex = -1; mirror.dataset.side = 'none'; ln.appendChild(mirror);   /* the BUY box stands in the BUY column, as every line above */
    w.appendChild(ln);
    return w;
  }
  function tap(now1, e) {
    var S = H.S(), id = 'kit:roll:buy', t = H.finger(e), twice = now1 || (TAP.key === id && t - TAP.t < 450);
    TAP.key = id; TAP.t = t;
    if (!(S.stallSel && S.stallSel.id === id)) S.stallSel = { id: id, key: 'kit:roll', side: 'buy', at: t };
    var o = offer();
    if (twice) { TAP.key = null; return buy(o); }
    S.stallSaid = !o || !o.inStock || o.left <= 0 ? W('stall_gone') : W('stall_what', { price: H.money(o.price) });
    H.refresh();
  }
  function buy(o) {
    var S = H.S(), K = root.BohemiaFieldKit;
    if (!o || !o.inStock || o.left <= 0) { S.stallSaid = W('stall_gone'); return H.refresh(); }
    if (H.full()) { S.stallSaid = W('stall_full'); H.teach(); return H.refresh(); }
    if (H.bats() < o.price) { S.stallSaid = null; return H.refresh(); }
    var it = K.newKit(F, 'roll', { seed: key(), place: S.place.name, paid: o.price, day: H.day(), at: Date.now() });
    H.pay(o.price, 'stall:kit'); H.stash(it); took();
    H.post('buyKit', { cost: o.price, kit: it.kit, uid: it.uid });
    S.stallSaid = W('stall_bought'); S.stallSel = null;
    window.__KIT_DID = { price: o.price, uid: it.uid, n: ((window.__KIT_DID || {}).n | 0) + 1 };
    H.sfx('pickup'); H.refresh();
  }
  /* STORE FIVE 12/15 (VAMILY rule 659(a)(b)): the stall draws the roll's row with its four keys (BUY 1, BUY MAX) like every good and asks
     here for n rolls at once; each roll is its own piece in its own slot, the money and the slot checked before each one */
  function buyN(n) {
    var S = H.S(), K = root.BohemiaFieldKit, got = 0, cost = 0, stop = null;
    for (var i = 0; i < Math.max(0, n | 0); i++) {
      var o = offer();
      if (!o || !o.inStock || o.left <= 0) { stop = 'gone'; break; }
      if (H.full()) { stop = 'full'; H.teach(); break; }
      if (H.bats() < o.price) { stop = 'poor'; break; }
      var it = K.newKit(F, 'roll', { seed: key(), place: S.place.name, paid: o.price, day: H.day(), at: Date.now() + i });
      H.pay(o.price, 'stall:kit'); H.stash(it); took();
      H.post('buyKit', { cost: o.price, kit: it.kit, uid: it.uid });
      got++; cost += o.price;
      window.__KIT_DID = { price: o.price, uid: it.uid, n: ((window.__KIT_DID || {}).n | 0) + 1 };
    }
    return { n: got, cost: cost, stop: stop, said: got ? W('stall_bought') : stop === 'full' ? W('stall_full') : stop === 'gone' ? W('stall_gone') : null };
  }
  root.BohemiaKitStall = { attach: function (host) { H = host; }, line: line, offer: offer, data: function () { return F; }, words: W, buy: buyN };
})(typeof window !== 'undefined' ? window : this);
