/* ==========================================================================
   __A_PLACE_IS_ITS_ONE_THING__ (WORLD THIRTY B, 12/6/26; VAMILY rule 559: NO MINI SETTLEMENTS)
   (was __THE_PLACES_OWN_VISITS__, WORLD 14 11/8, rule 436(b): the visit card, kept and turned into the place's whole answer)

   PAOLO 12/6: "you have a bunch of like radiant locations like the animal shelter for some reason that I can enter and it's like a
   mini settlement. No, I don't fucking want that. The settlements are the settlements. My home, my base is a settlement that's
   custom and cool... It's either a full-on settlement or not, bro. Wasting my time. There's nothing that it offers."

   MEASURED BEFORE (records/BOHEMIA_WORLD_30_THE_PLACES_ARE_LOCATIONS_12_6_26.md s1): 19 real places and all 38 region places opened
   the town screen, a borrowed picture's stalls under the place's name; the visit card showed once a day with 'Walk in.' pointing at
   that screen; under automation it never showed at all; the fights paid 0 to 12, the searches less than the crew burns.

   NOW, BATTLE BROTHERS' LOCATION (rule 499(h): you arrive, ONE thing is in front of you, you can see what it costs and might pay, you
   choose, and you can always walk away):
     - NOTHING HERE OPENS THE SETTLEMENT SCREEN. The map's door asks the line (engine/bohemia_locations.js isSettlement: his camp, the
       fourteen faction towns, his own planted place); every other place answers here.
     - ARRIVING, the place's face talks and offers its first TWO choices left (records/target/bb/real_places.json 'visit', the region's in
       records/target/bb/locations.json) and always 'Walk on.' (costs nothing, the place waits). A fight goes through the one door
       (cityHandOver), its words naming who (rule 554); a search passes its hours and may cut a man.
     - THE PAY IS WORTH THE TRIP, computed (BohemiaLocations.fightPay / searchPay, the job table's own sum) and added to the place's
       own finds; the chip says the whole of it before he presses.
     - THE PRIZE, ONCE A GAME: the first win of the place's fight pays a thing he cannot get any other way (a named gun, a man, a build
       for his place); the chip names it while it waits.
     - IT COMES BACK: a place whose choices are spent rests (rest_days) and says so in one line on the map and the feed, nothing to
       decide (rule 398); then a crew moves back in and its thing is there again.
     - THE CARD IS THE STANDARD'S (rule 565): .u-panel, .u-head, .u-who, .u-say, .u-row.u-pick, .u-btn.u-quiet (slices/
       bohemia_ui_standard.css, linked into the map by this file), worn by the kit like every screen.
   A SCRIPTED BROWSER IS NOT A PLAYER (CONTENT's rule for the road's cards, kept): under automation the card shows only when a checker
   asks (window.__PLACE_VISITS_ON = true, as gates/no_mini_settlements_gate.js does), so the hundred gates that walk the map are not
   stopped by it; a checker that did not ask, or sets window.__PLACE_CARD_OFF, meets NOTHING at a place (never the screen: the old
   pass opened the mini settlement for them). On a phone (navigator.webdriver false) it always talks.

   Loaded by BOHEMIA_CITY_WORLD.html after bohemia_road_events.js (apply, the chip's heard words) and bohemia_real_places.js (the list).
     BohemiaPlaceVisits.placeOf(t)         the place a map record is (a valley place by id, a region place by name)
     BohemiaPlaceVisits.options(id, t)     the choices on its card now (two at most), each { id, t, off, tag, price, danger, prize }
     BohemiaPlaceVisits.arrive(t)          his arrival: the card, or the resting line ('card' | 'rest' | 'off' | null)
     BohemiaPlaceVisits.show(t)            the card now (the check's door)
     BohemiaPlaceVisits.choose(id, optId)  a choice, as a tap on it ('walk' is the way out)
     BohemiaPlaceVisits.status()           what was shown, chosen, fought, paid, walked away from and rested
   ========================================================================== */
(function (root) {
  'use strict';
  if (typeof loopOpenTown !== 'function') return;
  var KEY = 'bohemia.placevisits.v1', FOES = null, FIGHT = null, UP = null, REG = {};
  var PV = root.BohemiaPlaceVisits = { shown: 0, chosen: [], fought: [], paid: [], prizes: [], walked: 0, rested: 0, back: 0, last: null, err: null, ON: true };

  /* THE STANDARD in this frame: the type, the sizes, the pieces (the kit already dresses .u- here, slices/bohemia_ui_materials.js) */
  (function () { try { if (document.querySelector('link[href*="bohemia_ui_standard.css"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'bohemia_ui_standard.css'; (document.head || document.documentElement).appendChild(l); } catch (e) {} })();
  (function () { try { if (document.getElementById('placecard-css')) return; var s = document.createElement('style'); s.id = 'placecard-css';
    s.textContent = '#placecard{--bm-batt:url(supply_icons/small/batteries.png);position:fixed;inset:0;z-index:72;display:flex;align-items:center;justify-content:center;background:rgba(8,6,4,.46);pointer-events:auto}'
      + '#placecard .pc{box-sizing:border-box;overflow:auto;filter:var(--u-shadow);border:1px solid var(--u-line)}'
      + '#placecard .pch{margin:0 0 var(--u-s2)}'
      + '#placecard .u-head{align-items:center}'
      + '#placecard .pcwho{min-width:0;display:flex;flex-direction:column;gap:2px}'
      + '#placecard .u-say{margin:var(--u-s3) 0 0}'
      + '#placecard .pcb{display:flex;flex-direction:column;margin-top:var(--u-s3)}'
      + '#placecard .u-row.u-pick{min-height:var(--u-row);padding-top:var(--u-s1);padding-bottom:var(--u-s1);border:0}'
      + '#placecard .u-name{white-space:normal;overflow:visible}'
      + '#placecard .u-tag .u-price,#placecard .u-tag .u-danger{font-size:var(--u-t1);vertical-align:middle}'
      + '#placecard .pcprize{color:#8a5a12}'
      + '#placecard .pcwalk{align-self:stretch;margin-top:var(--u-s1)}'
      + '#placecard.wide .pc{display:flex;gap:var(--u-s4);align-items:flex-start}'
      + '#placecard.wide .pcl{flex:1 1 0;min-width:0}'
      + '#placecard.wide .pcb{flex:0 0 42%;min-width:0;margin-top:0}'
      + '#placecard .pcfeed{display:block;width:100%;margin:0 0 var(--u-s2);border:1px solid var(--u-line);image-rendering:pixelated}';   /* COOK ELEVEN: the place's own camera */
    (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

  function st() {
    var s = null; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') s = {};
    ['done', 'seen', 'spent', 'prize'].forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; });
    return s;
  }
  function put(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  try {   /* a new game forgets what was done at the places, the way the road forgets */
    if (typeof fogNewGame === 'function') { var _fng = fogNewGame;
      fogNewGame = function () { put({}); return _fng.apply(this, arguments); }; }
  } catch (e) {}
  PV.reset = function () { put({}); FIGHT = null; };
  PV.state = st;

  function day() { try { return loopDay() | 0; } catch (e) { return 0; } }
  function food() { try { var w = wagonGet(); return w ? (w.food | 0) : 0; } catch (e) { return 0; } }
  function bats() { try { return loopBats() | 0; } catch (e) { return 0; } }
  function men() { try { return crewCount() | 0; } catch (e) { return 1; } }
  function needOk(n) { if (!n) return true; if (n.bats && bats() < n.bats) return false; if (n.food && food() < n.food) return false; if (n.men && men() < n.men) return false; return true; }
  function RE() { return root.BohemiaRoadEvents || null; }
  function RP() { return root.BOH_REAL_PLACES || null; }
  function LOC() { return root.BohemiaLocations || null; }
  function feed(who, txt) {
    try { if (root.BohemiaFeed && root.BohemiaFeed.mouth) { root.BohemiaFeed.mouth({ who: who, txt: txt, kind: 'world', draft: true }); return; } } catch (e) {}
    try { if (root.BOHEMIA_FEED) root.BOHEMIA_FEED.push({ who: who, txt: txt, kind: 'world', draft: true }); } catch (e) {}
  }
  function say(line) { try { if (line && typeof loopSay === 'function') loopSay(line); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  (function () { try { fetch('../records/target/bb/bohemia_enemies.json').then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (j && j.factions) { FOES = {}; Object.keys(j.factions).forEach(function (k) { FOES[k] = !!j.factions[k].beast; }); } }).catch(function () {}); } catch (e) {} })();
  function beastFoe(f) { if (f === 'beasts') return true; if (FOES && f in FOES) return FOES[f];
    return /^(coyotes|lions|hogs|camels|bulls|wolves|hyenas|bears|sloths|sabres|prides|bison|horses|teratorns|dogs|goats|cheetahs|jaguars|llamas|longhorns|shrub_oxen|mammoths|stilts)$/.test(String(f)); }

  /* ---- THE LINE, as the map hands it (engine/bohemia_locations.js) ---- */
  function line() { var L = { seats: null, mine: null }; try { L.seats = (typeof ctBases === 'function') ? ctBases() : null; } catch (e) {} try { if (typeof lotIsMine === 'function') L.mine = lotIsMine; } catch (e) {} return L; }
  function isPlace(t) {
    if (!t || t.camp) return false;
    var C = LOC(); if (C) return !C.isSettlement(t, line());
    var mine = false; try { mine = typeof lotIsMine === 'function' && lotIsMine(t.name); } catch (e) {}
    return !mine && !!(t.real || t.region || t.role === 'place');
  }
  PV.isPlace = isPlace;

  /* ---- the place a map record is ---- */
  function regionRow(name) { var G = root.BOH_REGION, out = null; try { ((G && G.places) || []).forEach(function (q) { if (!out && q && q.name === name) out = q; }); } catch (e) {} return out; }
  function placeOf(t) {
    if (!t) return null;
    var R = RP(), p = null;
    if (t.real && R && R.byId) p = R.byId[t.real] || null;
    if (!p && t.name && R && R.list) R.list.forEach(function (q) { if (!p && q && q.where === 'region' && q.name === t.name) p = q; });
    if (p && p.visit) return p;
    var C = LOC(); if (!t.name || !C || !isPlace(t)) return null;
    var id = 'region:' + C.slug(t.name);
    if (!REG[id]) { var g = regionRow(t.name) || {}, v = C.visitOf(t.name, t.role || g.role, g.what); if (!v) return null;
      REG[id] = { id: id, name: String(t.name), where: 'region', visit: v }; }
    return REG[id];
  }
  PV.placeOf = placeOf;
  function byId(id) { var R = RP(); return (R && R.byId && R.byId[id]) || REG[id] || null; }

  /* the line at the unemployment office: who is at the front today (a new one every_days), and the words filled from him */
  function manOf(p) {
    var v = p.visit, L = v.line; if (!L || !L.length) return null;
    var k = Math.floor(day() / Math.max(1, v.every_days || 4));
    return { k: k, m: L[((k % L.length) + L.length) % L.length] };
  }
  function fill(x, m) {
    if (x == null) return x;
    if (typeof x === 'string') return x.replace(/\{(name|says|look|bg|yes|man|found|days)\}/g, function (a, f) { return m && m[f] != null ? String(m[f]) : a; });
    if (Array.isArray(x)) return x.map(function (y) { return fill(y, m); });
    if (typeof x === 'object') { var o = {}; Object.keys(x).forEach(function (k) { o[k] = fill(x[k], m); }); return o; }
    return x;
  }
  function doneKey(p, o, man) { return p.id + ':' + o.id + (o.per_man && man ? ':' + man.k : ''); }
  function left(p, o, s, man) {
    var d = s.done[doneKey(p, o, man)];
    if (d == null) return true;
    if (o.once === true) return false;
    if (o.once === 'won') return d !== 'won';
    if (o.every_days) return typeof d === 'number' && day() - d >= o.every_days;
    if (o.per_man) return false;
    return true;
  }

  /* ---- what a choice can really do here today (never a chip that promises what will not come) ---- */
  function signUp() { try { var H = root.BohemiaHisMap, S = H && H.state ? H.state() : null; return !!(S && S.boss && S.boss.sign); } catch (e) { return false; } }
  function hiddenNear() { try { var M = root.BohemiaRoadMore, h = M && M.hidden ? M.hidden() : []; return h && h.length ? h[0] : null; } catch (e) { return null; } }
  function aMan() {   /* one of his men by name, never YOU: who the search cut */
    var names = []; try { (typeof campCompany === 'function' ? campCompany() : []).forEach(function (c, i) { if (i > 0 && c && c.name) names.push(String(c.name)); }); } catch (e) {}
    return names.length ? names[Math.floor(Math.random() * names.length)] : null;
  }
  function payCtx(t, skulls) {
    var C = LOC(), P = { blocks: 0, men: 0, add: 0, mult: 1, renown: 1 };
    try { var bs = (typeof ctBases === 'function') ? ctBases() : null; if (bs && t) P.blocks = C.blocksFrom(t.x | 0, t.y | 0, bs); } catch (e) {}
    try { P.men = partyMath('job', { skulls: skulls || 1 }).count | 0; } catch (e) {}
    try { if (LOOP.start) { P.add = LOOP.start.pay | 0; P.mult = LOOP.start.mult || 1; } } catch (e) {}
    try { if (root.BohemiaRenown && BohemiaRenown.payMult) P.renown = BohemiaRenown.payMult(); } catch (e) {}
    return P;
  }
  function isSearch(fx) { return !!(fx && !fx.fight && (fx.chance || (fx.mins > 0 && fx.bats > 0)) && !(fx.bats < 0) && !(fx.food < 0) && !fx.man && !fx.goods); }
  function evBats(fx) { var b = +fx.bats || 0; if (fx.chance) { var c = fx.chance, p = +c.p || 0.5; b += p * (+((c.yes || {}).bats) || 0) + (1 - p) * (+((c.no || {}).bats) || 0); } return Math.round(b); }
  function risky(fx) { var c = fx.chance; return !!(c && ((c.no && (c.no.wound || c.no.bats < 0 || c.no.food < 0 || c.no.gear === -1)) || (c.yes && c.yes.wound))); }
  function hrs(m) { return m >= 60 ? (Math.round(m / 6) / 10) + ' H' : m + ' MIN'; }
  function prizeOn(p) { var v = p.visit; if (v.prize_on) return v.prize_on; var f = (v.opts || []).filter(function (o) { return o.fx && o.fx.fight; })[0]; return f ? f.id : ((v.opts || [])[0] || {}).id; }
  function prizeWaits(p) { return !!(p.visit.prize && st().prize[p.id] == null); }
  /* the choice made ready: the place's own fx with the pay folded in, what it needs filled, and the chip's words */
  function prepare(p, o, t, m) {
    var fx = JSON.parse(JSON.stringify(fill(o.fx || {}, m) || {})), C = LOC(), price = null, danger = 0, parts = [], cost = [];
    if (fx.know) { var h = hiddenNear(); if (!h) return null; fx.open = { id: h.id }; delete fx.know; fx = fill(fx, { found: h.name }); fx.found = h.name; }
    if (fx.boss && !signUp()) { if (o.boss_door) return null; delete fx.boss; }
    if (fx.fight) {
      var f = fx.fight, pay = C ? C.fightPay(f, payCtx(t, f.skulls)) : { pay: 0 };
      f.win = f.win || {}; f.win.bats = (f.win.bats | 0) + (pay.pay | 0); f.pay = pay;
      price = f.win.bats; danger = Math.max(1, Math.min(3, f.skulls | 0 || 1));
      parts.push('A FIGHT');
      if (fx.mins) parts.push(hrs(fx.mins));
    } else if (isSearch(fx)) {
      var sp = C ? C.searchPay(fx.mins || 60, payCtx(t, 1)) : { pay: 0 };
      fx.bats = (fx.bats | 0) + (sp.pay | 0); fx.searchPay = sp.pay | 0;
      price = evBats(fx); if (fx.mins) parts.push(hrs(fx.mins)); if (risky(fx)) parts.push('A RISK');
    } else {
      if (fx.bats < 0) cost.push(fx.bats + ' BAT');
      if (fx.food < 0) cost.push(fx.food + ' FOOD');
      if (fx.man && fx.man.n > 0) parts.push('+1 MAN');
      if (fx.bats > 0) price = fx.bats;
      if (fx.food > 0) parts.push('+' + fx.food + ' FOOD');
      if (fx.goods) parts.push((fx.goods.n | 0 || 1) + ' ' + String(fx.goods.id || 'GOODS').replace(/_/g, ' ').toUpperCase());
      if (fx.gear && fx.gear !== -1) parts.push('+GEAR');
      if (fx.open || (fx.boss && fx.boss.find)) parts.push('A PLACE ON YOUR MAP');
      if (fx.home) parts.push('FOR YOUR PLACE');
      if (fx.mins) parts.push(hrs(fx.mins));
    }
    var heard = ''; try { heard = (!fx.chance && RE() && RE().heardTag) ? RE().heardTag(fx.fight ? fx.fight.win && fx.fight.win.mood : fx.mood) : ''; } catch (e) { heard = ''; }
    var prize = (o.id === prizeOn(p) && prizeWaits(p)) ? String(p.visit.prize.name || 'A PRIZE').toUpperCase() : null;
    var search = !fx.fight && fx.searchPay != null;
    return { fx: fx, price: price, danger: danger, cost: cost, parts: parts, heard: heard, prize: prize, about: search && !!fx.chance, gain: price > 0 && !fx.fight && !search };
  }
  function needSays(n) { var t = []; if (!n) return '';
    if (n.food && food() < n.food) t.push('NEED ' + n.food + ' FOOD'); if (n.bats && bats() < n.bats) t.push('NEED ' + n.bats + ' BAT'); if (n.men && men() < n.men) t.push('NEED ' + n.men + ' MEN');
    return t.join(' · '); }
  function priceWord(r) { return r.price == null ? '' : (r.about ? 'ABOUT ' : (r.gain ? '+' : '')); }
  function chipText(r) { return r.cost.concat(r.parts).concat(r.price != null ? [priceWord(r) + r.price + ' BAT'] : []).concat(r.prize ? ['+ ' + r.prize] : []).concat(r.heard ? [r.heard] : []).join(' \u00b7 '); }

  /* the choices on the card now: the first TWO left, in the place's order (a third waits behind them), never 'Walk in.' */
  function options(id, t) {
    var p = byId(id); if (!p || !p.visit) return [];
    var s = st(), man = manOf(p), m = man ? man.m : null, out = [];
    (p.visit.opts || []).forEach(function (o) {
      if (out.length >= 2 || o['in'] || !left(p, o, s, man)) return;
      var r = prepare(p, o, t, m); if (!r) return;
      var off = !needOk(o.need);   /* rule 438: never a silent button; a choice he cannot pay for says what it needs */
      out.push({ id: o.id, t: fill(o.t, m), off: off, tag: off ? needSays(o.need) : chipText(r), price: r.price, danger: r.danger, prize: r.prize, cost: r.cost, parts: r.parts, heard: r.heard, fight: !!r.fx.fight, r: r });
    });
    return out;
  }
  PV.options = function (id, t) { return options(id, t).map(function (o) { var x = {}; Object.keys(o).forEach(function (k) { if (k !== 'r') x[k] = o[k]; }); return x; }); };

  /* ---- THE REST: spent, the place waits; then a crew moves back in ---- */
  function spentNow(p, s) { var man = manOf(p); return !(p.visit.opts || []).some(function (o) { return !o['in'] && left(p, o, s, man); }); }
  function restLeft(p, s) { var C = LOC(), d = C ? C.restDays(p.visit) : 5, at = s.spent[p.id]; return at == null ? d : Math.max(0, d - (day() - at)); }
  function comeBack(p, s) {
    if (s.spent[p.id] == null || restLeft(p, s) > 0) return false;
    Object.keys(s.done).forEach(function (k) { if (k.indexOf(p.id + ':') === 0) delete s.done[k]; });
    delete s.spent[p.id]; put(s); PV.back++;
    feed('@theroad', 'Somebody moved back into ' + p.name + '.');   /* draft:true */
    return true;
  }
  function markSpent(p) { var s = st(); if (s.spent[p.id] == null && spentNow(p, s)) { s.spent[p.id] = day(); put(s); } }

  function scripted() { try { return !!(root.navigator && root.navigator.webdriver) && !root.__PLACE_VISITS_ON; } catch (e) { return false; } }
  /* ---- arriving: the place's one thing, or its one resting line; never the settlement screen ---- */
  /* DOGS THREE (rule 630): a kennel's card carries its dogs (slices/bohemia_map_kennel.js), so it shows even with its choices spent */
  function kennelCard(p) { var K = root.BohemiaMapKennel; return !!(K && K.is && K.is(p)); }
  function arrive(t) {
    PV.arrivals = (PV.arrivals | 0) + 1;
    var p = placeOf(t); if (!p) { PV.none = (PV.none | 0) + 1; return null; }
    try { var R0 = RP(); if (R0 && R0.firstHere) R0.firstHere(t); } catch (e) {}   /* the feed's first post about it (WORLD TEN) */
    if (root.__PLACE_CARD_OFF || !PV.ON || scripted()) { PV.off = (PV.off | 0) + 1; return 'off'; }
    try { if (typeof travelStop === 'function') travelStop(); } catch (e) {}
    var s = st(); comeBack(p, s); s = st();
    if (!options(p.id, t).length && !kennelCard(p)) {
      if (s.spent[p.id] == null && spentNow(p, s)) { s.spent[p.id] = day(); put(s); }
      var C = LOC(), man = manOf(p), who = fill(p.visit.who || {}, man ? man.m : null), d = restLeft(p, st());
      var tx = fill(p.visit.rest || ((C && C.resting()) || {}).say || 'Nothing for you here right now. Come back in about {days} days.', { days: Math.max(1, d) });
      PV.rested++; PV.last = { id: p.id, rest: true, at: Date.now(), line: tx };
      say((who.name ? who.name + ': ' : '') + tx); feed('@' + String(p.name).toLowerCase().replace(/[^a-z0-9]+/g, ''), tx);
      return 'rest';
    }
    return show(t) ? 'card' : null;
  }
  PV.arrive = arrive;

  /* ==== COOK ELEVEN __THE_PLACES_OWN_NIGHT_WATER__ (12/13/26, VAMILY rule 617; Paolo 12/12: 'that nighttime water with like a light
     in it, like that Lake Mead intake, is really, really good looking... we can lean into that'). A place by the water opens with its
     own camera across the top of its card: the title's night-water feeds, one file (slices/crashbox/crashbox.json feed.places: THE
     INTAKE its own intake, untouched; HOOVER DAM the tailrace under the powerhouse; BOULDER BEACH and CALLVILLE BAY the marina; BOHEMIA
     BAY and ECHO BAY the shoreline the lake left; LAKE BOHEMIA the lake and its one lit window). Battle Brothers' way: a location's
     window carries the place's picture over its words. The wide sheet, cover-fit, its pictures on the beat (twelve keys a bar at 120
     BPM), the camera's own readout in its corners in his letters (the title's way, bohemia_ui_crashbox.js osdText). His standing law
     15: nothing is drawn until the picture is in; its room is kept, so the choices never move under his thumb. ==== */
  var NW = { D: null, ims: {}, shown: [] };
  PV.nightWater = NW;
  try { if (root.fetch) fetch('crashbox/crashbox.json').then(function (r) { return r.json(); }).then(function (j) { NW.D = j && j.feed; }).catch(function () {}); } catch (e) {}
  function nightFeed(p) {
    var F = NW.D; if (!F || !F.places || !p || !p.name) return null;
    var k = F.places[String(p.name).toUpperCase()], o = k && F.options && F.options[k];
    return o && o.wide ? { k: k, o: o } : null;
  }
  function nightIm(src) { var im = NW.ims[src]; if (!im) { im = NW.ims[src] = new Image(); im.decoding = 'async'; im.src = src; } return im; }
  function nightStill() { try { return !!(root.BOHEMIA_SETTINGS && BOHEMIA_SETTINGS.motion && BOHEMIA_SETTINGS.motion()); } catch (e) { return false; } }
  function nightText(g, s, x, y, align, font) {   /* the camera's letters: cream, a hard pixel of black round each, never a glow */
    g.font = '10px ' + (font ? 'BohemiaROM' : 'monospace'); g.textBaseline = 'top'; g.textAlign = align || 'left';
    g.fillStyle = '#050403'; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) { g.fillText(s, x + d[0], y + d[1]); });
    g.fillStyle = '#efe6d2'; g.fillText(s, x, y); g.textAlign = 'left';
    return g.measureText(s).width;
  }
  function nightBand(el, p) {
    /* upright over the words; sideways over the choices (the left column is the face and its words, the right has the room) */
    var wide = /\bwide\b/.test(el.className || ''), nf = nightFeed(p), host = el.querySelector(wide ? '.pcb' : '.pcl'), pc = el.querySelector('.pc');
    if (!nf || !host || !pc) return null;
    var c = document.createElement('canvas'); c.className = 'pcfeed'; c.setAttribute('aria-hidden', 'true'); c.style.visibility = 'hidden';
    host.insertBefore(c, host.firstChild);
    var VH = root.innerHeight || 640;
    var cw = Math.max(120, host.clientWidth | 0), ch = Math.round(Math.min(cw * 9 / 16, VH * (wide ? 0.30 : 0.24)));
    c.style.height = ch + 'px';
    /* THE CHOICES WIN: the card never scrolls because of its picture. Measured now, before anything is drawn: the band gives back what
       the card overflows by, and if that leaves it under 64 px it is not put up at all (no room, no picture; nothing stands in) */
    /* the room is the panel's own, or, when the card cannot stand beside the phone, the room over it (THE UI's NOTHING POPS caps a
       card there: slices/bohemia_ui_nothing_pops.js fitOne, the phone's top less three of its 8 px margins) */
    var room = pc.clientHeight | 0, P2 = null;
    try { P2 = root.BOH_PHONE_RECT ? root.BOH_PHONE_RECT() : null; } catch (e) { P2 = null; }
    if (P2 && P2.on !== false && P2.width > 4) { var Rb = pc.getBoundingClientRect(), VW2 = root.innerWidth || 360;
      var besideL = Rb.width + 16 <= P2.left, besideR = P2.right + Rb.width + 16 <= VW2, under = (root.innerHeight || 640) - P2.bottom - 24 >= pc.scrollHeight;
      if (!besideL && !besideR && !under) room = Math.min(room, Math.floor(P2.top - 24)); }
    var over = (pc.scrollHeight | 0) - room;
    var mode = 'band';
    if (over > 0) { ch -= over + 2; c.style.height = Math.max(0, ch) + 'px'; }
    if (ch < 64) {
      /* NO ROOM: the camera goes BEHIND the card's head instead (the place's name, the face, who and where), costing no height; dimmed
         under the words to his 20 to 40 percent backing (standing law 3), the readout moved to the right where the name is not */
      var head = el.querySelector('.pcl .u-head'), lab = el.querySelector('.pcl .pch'), col = el.querySelector('.pcl');
      if (!head || !lab || !col) { c.remove(); NW.shown.push({ place: String(p.name), feed: nf.k, skipped: 'no room', over: over }); return null; }
      if (c.parentNode !== col) col.insertBefore(c, col.firstChild);
      col.style.position = 'relative'; lab.style.position = 'relative'; lab.style.zIndex = '1'; head.style.position = 'relative'; head.style.zIndex = '1';
      c.style.position = 'absolute'; c.style.left = '0'; c.style.top = '0'; c.style.margin = '0'; c.style.zIndex = '0'; c.style.border = '0';
      cw = Math.max(120, col.clientWidth | 0); ch = Math.round(head.getBoundingClientRect().bottom - col.getBoundingClientRect().top + 6);
      c.style.width = cw + 'px'; c.style.height = ch + 'px'; mode = 'head';
    }
    var dpr = Math.min(2, root.devicePixelRatio || 1); c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr);
    var o = nf.o, im = nightIm(o.wide), t0 = (root.performance ? performance.now() : Date.now()), last = '', font = false, W = cw, H = ch, n = o.frames || 6;
    try { if (document.fonts) document.fonts.load('10px BohemiaROM').then(function () { font = true; last = ''; }); } catch (e) {}
    var rec = { place: String(p.name), feed: nf.k, src: o.wide, w: cw, h: ch, mode: mode, drawn: 0 };
    NW.shown.push(rec); root.__PLACE_NIGHT_WATER = rec;
    var paint = function (key, beat) {
      var g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = true;
      var fw = im.naturalWidth, fh = im.naturalHeight / n, f = Math.min(n - 1, Math.floor(key * n / 12));
      var s = Math.max(W / fw, H / fh), sw = W / s, sh = H / s;
      var cy = W / H > 2.2 ? 0.6 : 0.5;   /* a thin strip of a feed keeps the water and its light: they sit low in every one of these frames */
      g.drawImage(im, (fw - sw) / 2, f * fh + Math.max(0, Math.min(fh - sh, fh * cy - sh / 2)), sw, sh, 0, 0, W, H); g.imageSmoothingEnabled = false;
      if (mode === 'head') { g.fillStyle = 'rgba(5,4,3,0.38)'; g.fillRect(0, 0, W, H); }   /* under words: the backing, never a box */
      var on = nightStill() || beat % 4 < 2, pad = 8, RX = mode === 'head' ? W - pad : pad, AL = mode === 'head' ? 'right' : 'left';
      if (o.top_left === 'rec' || !o.cam) {   /* a camcorder: the red dot and REC */
        var rx = mode === 'head' ? RX - 34 : pad;
        g.fillStyle = '#050403'; g.fillRect(rx - 1, pad, 9, 9); g.fillStyle = on ? '#d8341f' : '#3a1a14'; g.fillRect(rx, pad + 1, 7, 7);
        nightText(g, 'REC', rx + 13, pad, 'left', font);
      } else { nightText(g, o.cam, RX, mode === 'head' ? pad + 14 : pad, AL, font); if (mode !== 'head') nightText(g, o.place || '', pad, pad + 13, 'left', font); }
      var d = new Date(), clock = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2);
      nightText(g, clock, W - pad, H - pad - 10, 'right', font);
      rec.drawn++;
    };
    var tick = function () {
      if (!el.isConnected || !c.isConnected) return;   /* while this card is on the glass (it registers itself as UP after the band starts) */
      if (im.complete && im.naturalWidth) {
        var beat = ((root.performance ? performance.now() : Date.now()) - t0) / 500, key = nightStill() ? 0 : Math.floor(beat * 3) % 12;
        var sig = [Math.floor(key * n / 12), Math.floor(beat) % 4 < 2, font, Math.floor(Date.now() / 1000)].join('|');
        if (sig !== last) { last = sig; paint(key, Math.floor(beat)); }
        if (c.style.visibility === 'hidden') c.style.visibility = 'visible';   /* appears once, as itself */
      }
      (root.requestAnimationFrame || function (fn) { return setTimeout(fn, 33); })(tick);
    };
    tick();
    return rec;
  }
  PV.nightFeed = nightFeed;

  /* ======================= THE CARD (THE STANDARD's pieces) ======================= */
  function close(resume) {
    var u = UP; UP = null; if (!u) return;
    try { u.el.remove(); } catch (e) {}
    try { document.removeEventListener('keydown', u.key, true); } catch (e) {}
    if (resume !== false && !FIGHT) { try { if (typeof TRAVEL !== 'undefined' && TRAVEL && typeof travelGoes === 'function') travelGoes(); } catch (e) {} }
    try { if (typeof render === 'function') render(); } catch (e) {}
  }
  PV.close = close;
  PV.up = function () { return !!UP; };
  function show(t) {
    var p = placeOf(t); if (!p) return false;
    var v = p.visit, man = manOf(p), m = man ? man.m : null, who = fill(v.who || {}, m), opts = options(p.id, t);
    if (!opts.length && !kennelCard(p)) return false;
    var s = st(); s.seen[p.id] = day(); put(s);
    PV.shown++; PV.last = { id: p.id, at: Date.now(), man: m ? m.name : null, opts: opts.map(function (o) { return o.id; }) };
    if (UP) close(false);
    try { if (typeof travelInterrupt === 'function') travelInterrupt('event'); } catch (e) {}
    var VW = root.innerWidth || 360, VH = root.innerHeight || 640, WIDE = VW > VH && (VH < 560 || VW >= 900);
    var PR = null; try { PR = root.BOH_PHONE_RECT ? root.BOH_PHONE_RECT() : null; } catch (e) { PR = null; }
    if (!(PR && PR.on !== false && PR.width > 2 && PR.height > 2 && PR.width < VW / 2)) PR = null;
    var k = VW >= 1000 && VH >= 600 ? 1.2 : 1;   /* the standard's --u-k */
    var W = WIDE ? Math.min(Math.round(760 * k), Math.max(420, VW - 32 - (PR ? Math.round(PR.width) + 24 : 0))) : Math.min(Math.round(372 * k), Math.max(260, VW - 24));
    var el = document.createElement('div'); el.id = 'placecard'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', String(p.name)); el.setAttribute('data-place', p.id);
    if (WIDE) el.className = 'wide';
    var row = function (o, i) {
      var tag = o.off ? '<span class="u-tag">' + esc(o.tag) + '</span>'
        : '<span class="u-tag">' + (o.danger ? '<span class="u-danger" title="danger">' + new Array(o.danger + 1).join('<i></i>') + '</span> ' : '')
          + esc(o.cost.concat(o.parts).join(' \u00b7 ')) + (o.price != null ? (o.cost.length || o.parts.length ? ' \u00b7 ' : '') + esc(priceWord(o.r)) + '<span class="u-price">' + o.price + '</span>' : '')
          + (o.prize ? ' · <span class="pcprize">+ ' + esc(o.prize) + '</span>' : '') + (o.heard ? ' · ' + esc(o.heard) : '') + '</span>';
      return '<button class="u-row u-pick" data-place-opt="' + i + '"' + (o.off ? ' disabled' : '') + '><span class="u-body"><span class="u-name">' + esc(o.t) + '</span>' + tag + '</span></button>';
    };
    el.innerHTML = '<div class="pc u-panel" style="width:' + W + 'px;max-height:' + Math.round(VH - 24) + 'px">'
      + '<div class="pcl"><div class="u-label pch">' + esc(v.head || p.name) + '</div>'
      + '<div class="u-head"><canvas class="u-face" width="128" height="128"></canvas><div class="pcwho"><div class="u-who">' + esc(who.name) + '</div>'
      + (who.from ? '<div class="u-tag">' + esc(who.from) + '</div>' : '') + '</div></div>'
      + '<p class="u-say" data-draft="true">' + esc(fill(v.says, m)) + '</p></div>'
      + '<div class="pcb">' + (kennelCard(p) ? root.BohemiaMapKennel.html(p) : '') + opts.map(row).join('') + '<button class="u-btn u-quiet pcwalk" data-place-opt="walk">' + esc(LOC() ? LOC().walkOn() : 'Walk on.') + '</button></div></div>';
    var GUARD_MS = 500, now0 = function () { return (root.performance && performance.now) ? performance.now() : Date.now(); }, born = now0();
    var pick = function (i) { if (!UP || UP.el !== el) return; if (i === 'walk') return choose(p.id, 'walk', t); var o = opts[i]; if (!o || o.off) return; choose(p.id, o.id, t); };
    var box = el.querySelector('.pcb'); box.style.opacity = '.5'; setTimeout(function () { try { box.style.opacity = '1'; } catch (e) {} }, GUARD_MS);   /* the choices light when they will answer */
    Array.prototype.forEach.call(el.querySelectorAll('[data-place-opt]'), function (b) {
      var i = b.getAttribute('data-place-opt'); i = i === 'walk' ? 'walk' : (i | 0);
      /* a card takes no press in its first beat (FIXES 2's rule, ask row 611): the thumb already on its way lands on nothing */
      b.addEventListener('pointerdown', function () { b.__early = now0() - born < GUARD_MS; });
      b.addEventListener('pointerup', function (ev) { ev.stopPropagation(); ev.preventDefault(); var early = b.__early || now0() - born < GUARD_MS; b.__early = false;
        if (early) { PV.early = (PV.early | 0) + 1; return; } try { pick(i); } catch (e) { PV.err = String(e && e.message || e); close(); } });
    });
    ['pointerdown', 'touchstart', 'touchmove', 'touchend', 'wheel'].forEach(function (tp) { el.addEventListener(tp, function (ev) { ev.stopPropagation(); }, { passive: true }); });
    document.body.appendChild(el);
    try { nightBand(el, p); } catch (e) { PV.err = String(e && e.message || e); }   /* COOK ELEVEN: a place by the water opens on its own camera */
    if (kennelCard(p)) { try { root.BohemiaMapKennel.wire(el, p); } catch (e) { PV.err = String(e && e.message || e); } }   /* DOGS THREE: the shelf's double tap */
    var key = function (ev) { if (now0() - born < GUARD_MS) return; var kk = String(ev.key || ''), n = parseInt(kk, 10);
      if (n >= 1 && n <= opts.length) { ev.preventDefault(); ev.stopPropagation(); pick(n - 1); }
      else if (n === opts.length + 1 || kk === 'Escape') { ev.preventDefault(); ev.stopPropagation(); pick('walk'); } };
    document.addEventListener('keydown', key, true);
    UP = { el: el, key: key, p: p.id };
    /* the face says it: PORTRAIT's head, the mouth on the beat, the game's one voice (the road card's way) */
    var cv = el.querySelector('.u-face'), said = String(fill(v.says, m) || '').split('\n')[0].slice(0, 220);
    var face = function () { try { var FF = root.BohemiaCrewFaces; if (!FF || !who.look || !FF.has(who.look)) return; if (!FF.talk(cv, who.look, said)) FF.draw(cv.getContext('2d'), who.look, 128); } catch (e) {} };
    if (root.BohemiaCrewFaces) face(); else { try { var sc = document.createElement('script'); sc.src = '../engine/bohemia_crew_faces.js'; sc.onload = function () { try { BohemiaCrewFaces.ready(face); } catch (e) { face(); } }; document.head.appendChild(sc); } catch (e) {} }
    root.__PLACE_CARD = { id: p.id, name: p.name, who: who.name, opts: opts.map(function (o) { return o.t; }).concat(['walk']), tags: opts.map(function (o) { return o.tag; }), at: Date.now() };
    return true;
  }
  PV.show = show;

  /* ---- a choice ---- */
  function choose(id, optId, t) {
    var p = byId(id); if (!p || !p.visit) return null;
    if (optId === 'walk') { PV.walked++; PV.chosen.push({ id: id, opt: 'walk', day: day() }); close(); return { walked: true }; }   /* the place waits; the march goes on */
    var o = (p.visit.opts || []).filter(function (x) { return x.id === optId; })[0]; if (!o || o['in']) return null;
    var s = st(), man = manOf(p), m = man ? man.m : null;
    if (!left(p, o, s, man) || !needOk(o.need)) return null;
    t = t || (function () { var c = null; try { c = (RP().cellsNow() || []).filter(function (q) { return q.id === id; })[0]; } catch (e) {} return c ? { name: c.name, x: c.x, y: c.y, real: c.id } : { name: p.name }; })();
    var r = prepare(p, o, t, m); if (!r) return null;
    var who = fill(p.visit.who || {}, m), E = RE(), fx = r.fx, key = doneKey(p, o, man);
    PV.chosen.push({ id: id, opt: optId, day: day(), man: m ? m.name : null, price: r.price });
    try { if (typeof DAY !== 'undefined' && DAY.happened) DAY.happened(who.name + ' at ' + p.name + ': ' + fill(o.t, m), 'place'); } catch (e) {}
    if (o.once === true || o.every_days || o.per_man) { s.done[key] = day(); put(s); }
    if (fx.fight) {
      close(false);
      var f = fx.fight; delete fx.fight;
      ['found', 'searchPay'].forEach(function (k2) { delete fx[k2]; });
      if (Object.keys(fx).length && E) E.apply(fx, { id: 'place:' + id, name: who.name, opt: optId });
      return fightAt(p, o, f, who, key, o.id === prizeOn(p) && prizeWaits(p));
    }
    close(false);
    fx = luck(fx);
    var cut = null; if (fx.wound) { cut = aMan(); if (cut) fx = fill(fx, { man: cut }); else { delete fx.wound; fx.say = String(fx.say || '').replace(/\{man\}/g, 'one of you'); } }
    var post = fx.post || null; delete fx.post; delete fx.found; delete fx.searchPay;
    var goods = fx.goods || null; delete fx.goods;
    var res = E ? E.apply(fx, { id: 'place:' + id, name: who.name, opt: optId, why: p.name.toLowerCase() + ': ' + String(fill(o.t, m)).toLowerCase() }) : { say: fx.say || '', got: [] };
    if (goods) { var gn = goodsIn(goods, p.name, (o.fx && o.fx.bats < 0) ? Math.round(-o.fx.bats / Math.max(1, goods.n | 0)) : null); if (gn) res.got.push(gn); }
    if (o.id === prizeOn(p) && prizeWaits(p)) prizePay(p, who, res);
    PV.paid.push({ id: id, opt: optId, got: res.got || [], cut: cut });
    if (post && post.txt) feed(post.who || '@' + id, post.txt);
    markSpent(p);
    var ln = (who.name ? who.name + ': ' : '') + (res.say || 'Done.') + (res.got && res.got.length ? ' (' + res.got.join(', ') + ')' : '');
    say(ln); feed('@theroad', ln);   /* the answer in the same face's mouth, on the map and the feed (draft:true) */
    try { if (typeof travelGoes === 'function' && typeof TRAVEL !== 'undefined' && TRAVEL) travelGoes(); } catch (e) {}
    try { if (typeof render === 'function') render(); } catch (e) {}
    return res;
  }
  PV.choose = choose;

  /* a chance is rolled HERE and its branch laid over the choice's own cost (its hours, its walking pay) */
  function luck(fx) {
    if (!fx || !fx.chance) return fx;
    var c = fx.chance, b = Math.random() < (+c.p || 0.5) ? (c.yes || {}) : (c.no || {}), o = {};
    Object.keys(fx).forEach(function (k) { if (k !== 'chance') o[k] = fx[k]; });
    Object.keys(b).forEach(function (k) { o[k] = (typeof o[k] === 'number' && typeof b[k] === 'number' && k !== 'mins') ? o[k] + b[k] : b[k]; });
    PV.rolled = (PV.rolled | 0) + 1;
    return o;
  }
  PV.luck = luck;

  /* trade goods into the bag, ECONOMY's own item (BohemiaStallPrices.tradeItem, the stall's shape): what the scrap mill sells at its price */
  var STALLP = null;
  try { fetch('../records/target/bb/stall_prices.json').then(function (r) { return r.json(); }).then(function (j) { STALLP = j; }).catch(function () {}); } catch (e) {}
  function goodsIn(g, place, paid) {
    var n = Math.max(1, g.n | 0), got = 0;
    try { var b = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); if (!Array.isArray(b)) b = [];
      for (var i = 0; i < n; i++) { var it = (STALLP && root.BohemiaStallPrices && BohemiaStallPrices.tradeItem) ? BohemiaStallPrices.tradeItem(STALLP, g.id, { place: place, day: day(), paid: paid }) : null;
        if (!it) it = { id: 'trade_' + g.id, trade: g.id, kind: 'trade', name: String(g.id).replace(/_/g, ' '), paid: paid, keep: true, from: place };
        it.from = place; b.push(it); got++; }
      localStorage.setItem('bohemia.bag.v1', JSON.stringify(b)); } catch (e) { PV.err = String(e && e.message || e); }
    return got ? '+' + got + ' ' + String(g.id).replace(/_/g, ' ').toUpperCase() : null;
  }
  /* THE PRIZE, once a game: paid through the road's own seams (gear into the bag, a man, a build for his place, a sign read) */
  function prizePay(p, who, res) {
    var z = p.visit.prize; if (!z || !z.fx) return;
    var s = st(); if (s.prize[p.id] != null) return; s.prize[p.id] = day(); put(s);
    var r = RE() ? RE().apply(JSON.parse(JSON.stringify(z.fx)), { id: 'place:' + p.id + ':prize', name: who.name, opt: 'prize' }) : { got: [] };
    var nm = String(z.name || 'A PRIZE').toUpperCase();
    res.got = (res.got || []).concat(r.got && r.got.length ? r.got.filter(function (x) { return x !== '+1 GEAR'; }).concat(z.fx.gear ? ['+ ' + nm] : []) : ['+ ' + nm]);
    res.say = (res.say ? res.say + ' ' : '') + (z.say || '');
    PV.prizes.push({ id: p.id, name: nm, day: day() });
  }

  /* ---- a fight here, through the one door (the job system's way: the game's party math, the foe's own kind, rule 554's words) ---- */
  function fightAt(p, o, f, who, key, prize) {
    var w = [0, 0]; try { w = [city.x | 0, city.y | 0]; w = roadWhere(); } catch (e) {}
    var party = null; try { party = partyMath('job', { skulls: f.skulls || 1 }); } catch (e) { party = { count: 3, days: 1, difficulty: 1 }; }
    var n = f.n === 'party' ? party.count : ((f.n | 0) || party.count);
    /* __THE_BEAST_GROWS_WITH_YOU__ (WILD ONE 12/13, VAMILY rule 637(c), Paolo 12/13: 'I'm still going around killing one cheap ass lion'):
       a place's one animal (Red Rock's lion, the lodge's bear) was ONE whatever his company, though the pay below was the math's count;
       a beast is asked at the math's count and the fight's band maker stands as many as that animal's kind does (a lion two or three,
       a giant one) and makes the strongest its kind's champion when the company outweighs them */
    if (beastFoe(f.foe || 'brigands') && (party.count | 0) > n) n = party.count | 0;
    party.count = Math.max(1, n | 0); try { party.word = partyWord(party.count); } catch (e) {}
    party.faction = f.foe || 'brigands';
    var beast = beastFoe(party.faction), roster = [];
    for (var i = 0; i < party.count; i++) roster.push({ arch: beast ? 'beast' : 'human' });
    FIGHT = { id: p.id, opt: o.id, f: f, who: who, key: key, won: o.once === 'won', prize: !!prize, at: Date.now() };
    /* the place's own name for its enemy rides to the end screen (FIXES 11/10, ask row 551); the board deals that kind (rule 554) */
    var msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: f.label || p.name, foe: f.label || null, faction: null, draft: true,
      told: root.BohemiaTold ? BohemiaTold.ofFoe(party.faction) : null,
      packageId: (typeof LOOP !== 'undefined' && LOOP.start && LOOP.start.pkg != null) ? LOOP.start.pkg : 1, roster: roster, party: party, street: true,
      why: 'place:' + p.id + ':' + o.id, at: { gx: w[0] | 0, gy: w[1] | 0 } };
    PV.lastFight = { id: p.id, opt: o.id, faction: party.faction, n: party.count, beast: beast, label: msg.label, pay: f.win && f.win.bats, prize: !!prize };
    var ok = false; try { ok = cityHandOver(msg); } catch (e) { PV.err = String(e && e.message || e); ok = false; }
    if (!ok) { FIGHT = null; return false; }
    PV.fought.push({ id: p.id, opt: o.id, faction: party.faction, n: party.count, pay: f.win && f.win.bats });
    return true;
  }
  function ended(o) {
    if (!FIGHT) return null;
    var F = FIGHT; FIGHT = null; o = o || {};
    var won = !!(o.victory || o.result === 'win') && !((o.alive | 0) > 0 && o.withdrew);
    var fx = won ? (F.f.win || {}) : (F.f.lose || {});
    if (o.withdrew || o.retreated) fx = {};   /* a run for the edge is no loss (RUN SIX, rule 413(d)), the road's own rule */
    if (won && F.won) { var s = st(); s.done[F.key] = 'won'; put(s); }
    fx = luck(JSON.parse(JSON.stringify(fx))); var post = fx.post || null; delete fx.post;
    var r = RE() ? RE().apply(fx, { id: 'place:' + F.id, name: F.who.name, opt: F.opt + ':end' }) : { say: fx.say || '', got: [] };
    var p = byId(F.id);
    if (won && F.prize && p) prizePay(p, F.who, r);
    if (post && post.txt) feed(post.who || '@' + F.id, post.txt);
    PV.paid.push({ id: F.id, opt: F.opt, won: won, got: r.got || [] });
    if (p) markSpent(p);
    var ln = (F.who.name ? F.who.name + ': ' : '') + (r.say || (won ? 'They are down.' : 'You got out of it.')) + (r.got && r.got.length ? ' (' + r.got.join(', ') + ')' : '');
    setTimeout(function () { say(ln); }, 900);   /* draft:true */
    feed('@theroad', ln);
    return { won: won, got: r.got || [] };
  }
  PV.ended = ended;
  root.addEventListener && root.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_CITY_COMBAT_END' || !FIGHT) return;
    try { if (LOOP.fighting) return; } catch (e) {}
    ended(d.outcome || {});
  });

  /* ---- THE DOOR: a place answers here and never reaches the settlement screen (the map's own loopOpenTown holds the same line) ---- */
  var _open = loopOpenTown;
  loopOpenTown = function (t) {
    if (isPlace(t)) { var r = null; try { r = arrive(t); } catch (e) { PV.err = String(e && e.message || e); } return r; }
    return _open.apply(this, arguments);
  };

  /* ---- THE LAB READS AS A LAB: a region place may name the look it borrows ('region_trade' in the file) ----
     MEASURED (WORLD 14): the region paints its places from their words and the lab's words matched nothing, so it stood as a hill
     town. Reuse first (rule 430): it borrows the region's own compound look until COOK FOUR's golden piece (rule 408). */
  (function () {
    if (typeof vbRegionTrade !== 'function') return;
    var _trade = vbRegionTrade;
    function tradeOf(name) { var R = RP(), out = null; ((R && R.list) || []).forEach(function (q) { if (!out && q && q.where === 'region' && q.name === name && q.region_trade) out = q.region_trade; }); return out; }
    vbRegionTrade = function (p) { var t = p && p.name ? tradeOf(p.name) : null; return t || _trade.apply(this, arguments); };
    PV.tradeOf = tradeOf;
    var tries = 0, iv = setInterval(function () {
      var R = RP(); if (++tries > 120) { clearInterval(iv); return; }
      if (!R || !R.loaded) return;
      clearInterval(iv);
      try { if (typeof VBT !== 'undefined' && VBT.tiles) { var drop = []; VBT.tiles.forEach(function (v, k) { (R.list || []).forEach(function (q) { if (q.region_trade && String(k).indexOf('rp:' + q.name + ':') === 0) drop.push(k); }); });
        drop.forEach(function (k) { VBT.tiles['delete'](k); }); PV.repainted = drop.length; if (drop.length && typeof render === 'function') render(); } } catch (e) {}
    }, 500);
  })();

  PV.status = function () {
    var R = RP(), out = { shown: PV.shown, walked: PV.walked, rested: PV.rested, back: PV.back, arrivals: PV.arrivals | 0, chosen: PV.chosen.slice(-20), fought: PV.fought.slice(-10), paid: PV.paid.slice(-20),
      prizes: PV.prizes.slice(), last: PV.last, lastFight: PV.lastFight || null, err: PV.err, card: !!UP, places: [] };
    ((R && R.list) || []).forEach(function (p) { if (p.visit) out.places.push({ id: p.id, name: p.name, left: options(p.id).map(function (o) { return o.id; }) }); });
    return out;
  };
})(window);
