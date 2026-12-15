/* ==== __THE_KILL_GOES_IN_THE_STASH__ (WORLD 12, 11/7/26; VAMILY rule 426(e), ask line 496; it REPLACES WORLD 11's carcass of 11/6,
   which he voted NO; and rule 431(a), ask line 510: the map's vultures are off the map, every one) ====
   PAOLO 11/6, on the old build: 'Maybe you're not really making it like simplified bro you're adding information you're making some
   bullshit for some car shit like I just wanna easy. Quick interaction shit... Maybe they do end up in our storage... I said something
   about like a shopping cart to pick up the bodies, but like that was an example and you just really ran with him.'
   His first words, 11/4 (rule 392): 'their corpse has so much meat that could feed people... this could help you get some extra
   batteries'. And 11/7 (rule 431): 'there's too many vultures on screen on the map. They don't even look like vultures... this shit
   is nonstop... I thought they would be like an enemy type'; his answer B, then 'just another animal we can fight'.
   NOW, AND NOTHING ELSE (draft:true, his to change):
   - a won fight with beasts in it leaves the kill on the map beside where the fight was: the animal's own fight picture on its side,
     no plate, no words, no clock;
   - ONE TAP on it puts what it gives in our storage: its MEAT in the company's FOOD (the supplies the top bar counts: two nights a
     man, what the company eats before it turns; the night's food bill is that much smaller, and any stall buys food), and its HIDE
     in the STASH as a roll of ECONOMY's own trade good HIDES (rule 425(b): every stall buys it at the town's price, the map marks
     where it sells best). Beside it: taken at once. Off from it: the crew walks there and takes it when it arrives, still one tap.
     The food and hides icons rise off the kill into the air, so he sees it went somewhere (under the map's cap,
     slices/bohemia_map_ambient.js 'kill_rise'); a stash with no room takes the meat and leaves the hide on the kill with one line;
     a kill nobody takes is gone after two game days, quietly.
   - NO VULTURES (rule 431(a)(f)): nothing circles a kill, nothing follows him. The vulture is a beast he meets and fights, never a
     sign on the map; the cap's table holds 'vulture' at nought.
   STRIPPED FROM THE OLD BUILD (WORLD 11, none of it asked for): the shopping cart and its slower walk, the plate with the kilos and the
   FRESH / TURNING / GONE clock, the three ways (HAUL IT and its hours of knives, TELL a town and its carts, LEAVE IT and the den that
   started the next hunt), EAT IT, the butcher and the stew, the clean-kill share, the feed posts, the men's dead stains, and every
   vulture (over a kill, over a boss's yard, following a company that kills, the wing's shadow across the glass, the bird that does
   not fly). The kill's picture is the animal's own fight sheet (BohemiaJobKinds.beastPic), laid on its side.
   Numbers: records/target/bb/carcass.json (the mods law). Hooks in BOHEMIA_CITY_WORLD.html (__THE_CARCASS__): the draw, the tap, the
   clock (advance: two days and it is gone), a walk's end (loopArrived: the walk to a kill takes it); the fight's bodies come home in
   the outcome (one marked line in the shell's nfOverIn). Gate: gates/the_kill_goes_in_the_stash_gate.js. ==== */
(function (root) {
  'use strict';
  if (typeof document === 'undefined' || !root.addEventListener) { root.BohemiaCarcass = { node: true }; return; }
  var KEY = 'bohemia.carcass.v2', BAG = 'bohemia.bag.v1', DATA = null, S = null, HITS = [], LAST = { drew: {}, born: [], taken: [], full: 0 }, FLY = [];
  try { localStorage.removeItem('bohemia.carcass.v1'); } catch (e) {}   /* the old build's carts and clocks: nothing reads them now */
  fetch('../records/target/bb/carcass.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) { DATA = j; try { render(); } catch (e) {} }).catch(function () {});
  function V(path, dflt) { var o = DATA; String(path).split('.').forEach(function (k) { o = o == null ? undefined : o[k]; }); if (o && typeof o === 'object' && 'value' in o && !Array.isArray(o)) o = o.value; return o == null ? dflt : o; }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function now() { try { return (T.day | 0) * 1440 + (T.min | 0); } catch (e) { return 0; } }
  function worldSeed() { try { return typeof seed !== 'undefined' ? seed : null; } catch (e) { return null; } }
  function fresh() { return { v: 2, seed: worldSeed(), n: 0, list: [] }; }
  function st() {
    if (!S) { try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; } }
    if (!S || S.v !== 2) S = fresh();
    var ws = worldSeed(); if (ws != null && S.seed != null && S.seed !== ws) S = fresh();   /* a different valley: its kills are not here */
    if (S.seed == null) S.seed = ws;
    if (!Array.isArray(S.list)) S.list = [];
    return S;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  /* ---------- what it is, and what it gives ---------- */
  function kindRow(id) { var K = (DATA && DATA.kinds) || {}; return K[id] || K['default'] || { faction: 'beasts', label: 'BEAST', kg: 60 }; }
  function idOfFaction(f) { var B = (DATA && DATA.by_faction) || {}; return f && f !== '_about' ? B[f] || null : null; }
  function kindId(k) { return (DATA && DATA.kinds && DATA.kinds[k] && k !== '_about') ? k : (idOfFaction(k) || 'default'); }
  /* WHAT A KILL GIVES (draft:true): its MEAT goes in the company's food (the supplies the top bar counts, the wagon's food: a man's
     night a half kilo, as much as the company eats before it turns, two nights a man), and its HIDE is ECONOMY's own trade good,
     HIDES ('hides off the escaped lab beasts, rolled', records/target/bb/stall_prices.json trade): one roll a kill, in the stash, made
     by ECONOMY's own tradeItem so every stall buys it at the town's price and the map marks where it sells best (rule 425(b)) */
  function owTrophy() { try { var W = root.top && root.top.BohemiaOriginWays; var x = W && W.does().trophy_extra_pct; return x > 0 ? +x : 0; } catch (e) { return 0; } }
  function goodsOf(by) {
    var kg = 0, meat = 0; Object.keys(by || {}).forEach(function (id) { var w = (kindRow(id).kg || 60) * Math.max(1, by[id] | 0); kg += w;
      meat += w * (kindRow(id).share > 0 ? +kindRow(id).share : V('meat_share', 0.45)); });   /* BESTIARY TEN (rule 522(f)): the meat is the animal's own share of it (carcass.json kinds[].share, else meat_share) */
    /* __EACH_ORIGIN_ITS_OWN__ (ORIGINS, rule 427(c)): the hunters take an extra hide half the time (Battle Brothers' Beast Slayers: '50% chance to
       get additional beast trophies'; records/target/bb/origins.json personal.rule.does.trophy_extra_pct) */
    /* BESTIARY 2 11/26 (rule 482, 'its drops make sense'): the rolls follow the animal (carcass.json hide.kg_a_roll, at least one, hide.most
       at most): a lion is one roll, a 700 kg bull three; with no kg_a_roll in the file, one roll a kill as before */
    var kgR = V('hide.kg_a_roll', 0), most = Math.max(1, V('hide.most', 1) | 0);
    var hides = kgR > 0 ? Math.max(1, Math.min(most, Math.round(kg / kgR))) : Math.max(1, V('hide.rolls_a_kill', 1) | 0), xp = owTrophy(); if (xp > 0 && Math.random() * 100 < xp) hides++;
    return [{ what: 'meat', kg: Math.round(meat) }, { what: 'hide', good: V('hide.good', 'hides'), n: hides }];
  }
  var STALLP = null, PIC = {};
  fetch('../records/target/bb/stall_prices.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) { STALLP = j; }).catch(function () {});
  function pic(src) { if (!src) return null; if (!PIC[src]) { var im = new Image(); im.src = src; PIC[src] = im; } return PIC[src]; }
  pic('market_icons/s_food.png'); pic('market_icons/g_hides.png');
  function hideItem(good) { try { if (STALLP && root.BohemiaStallPrices && BohemiaStallPrices.tradeItem) { var it = BohemiaStallPrices.tradeItem(STALLP, good, { place: null, day: (typeof loopDay === 'function' ? loopDay() : null) }); if (it) { it.from = 'a kill'; return it; } } } catch (e) {} return null; }
  function crewN() { try { return Math.max(1, crewCount() | 0); } catch (e) { return 3; } }
  function foodOf(g) { return Math.max(0, Math.min(crewN() * V('meat.nights_a_man', 2), Math.floor((g.kg || 0) / V('meat.kg_a_night', 0.5)))); }
  function bagGet() { try { var b = JSON.parse(localStorage.getItem(BAG) || '[]'); return Array.isArray(b) ? b : []; } catch (e) { return []; } }
  function bagPut(b) { try { localStorage.setItem(BAG, JSON.stringify(b)); } catch (e) {} }
  function bagRoom() { var cap = 99; try { if (root.BohemiaCamp && BohemiaCamp.stashSlots) cap = BohemiaCamp.stashSlots() | 0 || 99; }   /* __THE_CART_IS_THE_STASH__ (CART ONE, rule 656) */ catch (e) {} return Math.max(0, cap - bagGet().length); }
  function spotNear(x, y, salt) {   /* the block beside where the fight was, never under his feet: the board is a piece of the city round that spot */
    var D = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]], k = Math.abs(salt | 0) % 8;
    for (var i = 0; i < 8; i++) { var q = D[(i + k) % 8], nx = x + q[0], ny = y + q[1]; try { if (cityWalkable(nx, ny) && !(townGround && townGround(nx, ny))) return [nx, ny]; } catch (e) {} }
    return [x, y];
  }

  /* ---------- 1. A FIGHT WON: the beasts that died lie where they fell ---------- */
  var JUST = { kill: null, people: null, at: 0 };   /* HARVEST ONE: the kill and the tarp the fight that just ended made (its harvest takes them) */
  function fightHome(d) {
    JUST = { kill: null, people: null, at: now() };
    var o = (d && d.outcome) || {};
    if (o.withdrew || o.arena || o.retreated || !(o.victory || o.result === 'win')) return null;   /* he ran, he lost, or the pit: no kill */
    var at = d.at && d.at.gx != null ? [d.at.gx | 0, d.at.gy | 0] : null; if (!at) { try { at = [city.x | 0, city.y | 0]; } catch (e) { return null; } }
    var s = st(), handed = null; try { handed = root.__HANDED || null; } catch (e) {}
    var bodies = Array.isArray(o.bodies) ? o.bodies : null, by = {}, n = 0, men = 0;
    var noMeat = V('people.no_meat', []) || [];   /* BESTIARY TEN (rule 522(d)(f)): a child, a machine, a ghost gives none (carcass.json people.no_meat) */
    if (bodies) bodies.forEach(function (b) { if (b && b.beast) { var id = kindId(b.kind); by[id] = (by[id] | 0) + 1; n++; } else if (b && noMeat.indexOf(b.kind) < 0) men++; });
    else if ((o.dead | 0) > 0) { var f = handed && handed.party && handed.party.faction, id0 = idOfFaction(f); if (id0) { by[id0] = o.dead | 0; n = o.dead | 0; } }
    /* WORLD 27 (rule 522(d)): the people who fell leave one bundle under a tarp beside the fight; it gives MYSTERY MEAT the same way, never
       gore (the 388 attitude: 'they fed us'); a fight with nobody of theirs dead leaves none */
    if (men > 0 && V('people.kg_a_man', 0) > 0) { var sp = spotNear(at[0], at[1], ++s.n + 3);
      var cp = { id: 'k' + s.n, at: sp, kind: 'people', people: true, faction: null, n: men, by: { people: men }, goods: [{ what: 'mystery', kg: Math.round(men * V('people.kg_a_man', 70) * V('people.meat_share', V('meat_share', 0.45))) }], born: now(), age: 0, want: false };
      s.list.push(cp); JUST.people = cp.id; LAST.born.push({ id: cp.id, n: men, people: true, at: sp.slice() }); if (LAST.born.length > 12) LAST.born.shift(); }
    if (!n) { if (men > 0) { if (s.list.length > 12) s.list.splice(0, s.list.length - 12); save(); try { render(); } catch (e) {} } return null; }
    var top = Object.keys(by).sort(function (a, b) { return kindRow(b).kg * by[b] - kindRow(a).kg * by[a]; })[0];
    var spot = spotNear(at[0], at[1], ++s.n);
    var c = { id: 'k' + s.n, at: spot, kind: top, faction: kindRow(top).faction, n: n, by: by, goods: goodsOf(by), born: now(), age: 0, want: false };
    s.list.push(c); JUST.kill = c.id; if (s.list.length > 12) s.list.splice(0, s.list.length - 12);
    LAST.born.push({ id: c.id, n: n, by: by, at: spot.slice(), bodies: !!bodies }); if (LAST.born.length > 12) LAST.born.shift();
    save(); try { render(); } catch (e) {}
    return c;
  }
  /* WORLD 27 (rule 522(a)): BUTCHER on the fight's end screen (FIGHT SCREEN's button) posts BOHEMIA_BUTCHER; the newest kill from that
     fight is taken where it lies, the same hour, no walk */
  root.addEventListener('message', function (ev) { var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_BUTCHER') return;
    setTimeout(function () { try { var L = st().list, c = L[L.length - 1]; if (c) take(c.id); } catch (e) { root.__CARCASS_ERR = String(e && e.message || e); } }, d.wait | 0 || 400); });
  root.addEventListener('message', function (ev) { var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_CITY_COMBAT_END') return;
    var hv = d.outcome && d.outcome.harvest && !root.__HARVEST_AT_THE_MAP_OFF ? d.outcome.harvest : null;   /* HARVEST ONE: the gate's planted before (never set by the game) */
    try { if (DATA) { fightHome(d); if (hv) harvestTake(hv); } else setTimeout(function () { try { fightHome(d); if (hv) harvestTake(hv); } catch (e) {} }, 1500); } catch (e) { root.__CARCASS_ERR = String(e && e.message || e); } });

  /* ==== __THE_HARVEST__ (HARVEST ONE 12/15/26; VAMILY rule 648, ask row 1184; rule 646) ====
     PAOLO 12/15: 'anytime you kill anything that's living maybe at the end screen like there's [loot] and there's camp and like maybe
     there could be like a harvest meat button... if you just wanna harvest you don't wanna like open up the whole camp'.
     The end screen's HARVEST (slices/BOHEMIA_SPOILS_SCREEN.html __THE_HARVEST__) played the field dressing and showed what it gives,
     WRITING NOTHING (rule 646). Its plan rides here with the fight's end (the shell's nfHome puts it in outcome.harvest) and is taken
     at once, in the same message as the kill is made and before the save that commits the fight (engine/bohemia_fight_start.js home):
     the minutes come off the map's own clock (advance: the world steps with them, as the kill's hour does), the plan's cuts go in the
     stash with their clock (cutItem: it turns in about a day; eaten first at nightfall, smoked by the cook, sold at any stall), its
     hides as ECONOMY's HIDES, the sacks only when he said THEM TOO; whatever the plan did not carry stays on the kill (the map's own
     one-tap kill, rule 522); a kill harvested whole is gone from the map. The first harvest is kept (told.harvest): SKIP from then on.
     records/target/bb/harvest.json; the gate: gates/the_harvest_gate.js. ==== */
  var HDATA = null;
  fetch('../records/target/bb/harvest.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) { HDATA = j; }).catch(function () {});
  function harvestTake(P) {
    if (!P || !P.v || !DATA) return null;
    var s = st(), out = { mins: Math.max(0, P.mins | 0), cuts: 0, hides: 0, sacks: 0, left: 0, at: now(), people: !!P.people, kill: JUST.kill, tarp: JUST.people };
    if (out.mins > 0) try { if (typeof advance === 'function') advance(out.mins); } catch (e) {}
    var c = JUST.kill ? byId(JUST.kill) : null, cp = JUST.people ? byId(JUST.people) : null, b = bagGet(), room = bagRoom();
    /* HARVEST TWO (rules 654, 655): the salt the harvest used leaves the bag first (its slot is the room the end screen counted) */
    var X = P.v2 || null;
    if (X && (X.sacks | 0) > 0) { var gone = 0; b = b.filter(function (it) { if (gone < (X.sacks | 0) && it && it.trade === 'salt') { gone++; return false; } return true; }); room += gone; out.salt = gone; }
    var label = P.label || (c ? String(kindRow(c.kind).label || 'beast') : 'beast'), kgMeat = 0;
    (P.cuts || []).forEach(function (kg, i) { if (room <= 0) { out.left++; return; } var it = cutItem('meat', label, +kg || kgCut({ what: 'meat' }), P.top || (c && c.kind) || null);
      if (X && X.keeps && X.keeps[i] > 0) { it.fresh = X.keeps[i] | 0; if (i < (X.salted | 0)) { it.salted = true; } it.turning = (it.fresh | 0) <= V('meat_stash.turning_h', 6) * 60; it.name = cutName(it); }   /* each cut keeps what the harvest made it keep */
      b.push(it); room--; out.cuts++; kgMeat += +kg || 0; });
    for (var i = 0; i < (P.hides | 0); i++) { var it = room > 0 ? hideItem(P.good || V('hide.good', 'hides')) : null; if (!it) { out.left++; continue; } b.push(it); room--; out.hides++; }
    var shortKg = 0;   /* HARVEST THREE: a sack the bag has no room for at the map goes back on the tarp, never nowhere */
    if (P.people) (P.sacks || []).forEach(function (kg, i) { if (room <= 0) { out.left++; shortKg += +kg || 0; return; } var it = cutItem('mystery', 'people', +kg || kgCut({ what: 'mystery' }));
      if (X && X.sackKeeps && X.sackKeeps[i] > 0) { it.fresh = X.sackKeeps[i] | 0; it.turning = (it.fresh | 0) <= V('meat_stash.turning_h', 6) * 60; it.name = cutName(it); }   /* each sack keeps what the harvest made it keep */
      b.push(it); room--; out.sacks++; });
    /* HARVEST TWO: the kits wore (the bag's rolls by their own mark, a tradesman's own in the company's record); a roll worn through is gone */
    if (X && X.wears && X.wears.length) {
      var KS = 'bohemia.fieldkit.v1', ks = {}; try { ks = JSON.parse(localStorage.getItem(KS) || '{}') || {}; } catch (e) { ks = {}; } ks.own = ks.own || {};
      X.wears.forEach(function (w) {
        if (w.src === 'man' && w.own) { ks.own[w.own] = { edge: w.edge, stone: w.stone, cond: w.cond, gone: !!w.gone }; return; }
        for (var j = 0; j < b.length; j++) { var it = b[j]; if (it && it.kind === 'kit' && it.uid === w.uid) { if (w.gone) { b.splice(j, 1); out.wornOut = (out.wornOut || []).concat([it.name]); } else { it.edge = w.edge; it.stone = w.stone; it.cond = w.cond; } break; } }
      });
      try { localStorage.setItem(KS, JSON.stringify(ks)); } catch (e) {}
    }
    /* HARVEST TWO: the share they ate on the spot is tonight's food (the wagon's FOOD, bohemia.supplies.v1) */
    if (X && (X.nights | 0) > 0) { try { var sp = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || 'null') || { food: 0, tape: 0, meds: 0, rounds: 0 }; sp.food = (sp.food | 0) + (X.nights | 0); localStorage.setItem('bohemia.supplies.v1', JSON.stringify(sp)); out.ate = X.nights | 0; } catch (e) {} }
    if (X) { out.lost = X.lost | 0; out.risk = X.risk || null; out.on = X.on; out.watch = X.watch; }
    bagPut(b);
    /* the kill: what he took leaves it; the rest stays for a tap on the map (rule 522) */
    if (c) { var keep = [];
      (c.goods || []).forEach(function (g) {
        if (g.what === 'meat') {
          if (X && X.leftCuts != null) { if ((X.leftCuts | 0) > 0) keep.push({ what: 'meat', kg: Math.min(g.kg, (X.leftCuts | 0) * kgCut(g)) }); return; }   /* HARVEST TWO: what he could not or would not carry stays on the kill */
          var want = cutsOf(g), took = Math.min(want, out.cuts); if (took < want) keep.push({ what: 'meat', kg: Math.round(g.kg * (want - took) / want) }); }
        else if (g.what === 'hide') { var nh = Math.max(0, (g.n | 0) - out.hides); if (nh > 0) keep.push({ what: 'hide', good: g.good, n: nh }); }
        else keep.push(g); });
      c.goods = keep; c.want = false; if (!keep.length) s.list = s.list.filter(function (q) { return q !== c; }); }
    /* HARVEST THREE (ask row 1218): THEM as the harvest left them. The bodies he left where they lie (no room, or his call) stay under
       the tarp for a tap later; the ones the heat turned and the sacks a crew walked off with are gone; nothing else leaves it. Before,
       the tarp was taken off the map whole once three sacks were in, whatever was left on it. */
    if (cp && P.people) { var gp = (cp.goods || [])[0], LT = X && X.leftThem ? X.leftThem : null, each = X && X.each > 0 ? +X.each : 0, keepKg = 0;
      if (gp && LT && each > 0) keepKg = Math.round(((LT.room | 0) + (LT.chose | 0)) * each + shortKg + (X.sacksShort | 0) * kgCut({ what: 'mystery' }));
      else if (gp) { var wantP = cutsOf(gp); keepKg = out.sacks < wantP ? Math.round(gp.kg * (wantP - out.sacks) / wantP) : 0; }
      if (gp && keepKg > 0) { cp.goods = [{ what: 'mystery', kg: Math.min(gp.kg, keepKg) }]; cp.n = Math.max(1, Math.round(cp.goods[0].kg / (each || 24.5))); out.tarpKg = cp.goods[0].kg; }
      else s.list = s.list.filter(function (q) { return q !== cp; }); }
    s.told = s.told || {}; s.told.harvest = s.told.harvest || now(); s.told.harvests = (s.told.harvests | 0) + 1;
    if (P.asked) s.told.asked = (s.told.asked | 0) + 1;
    if (P.people) { s.told.people = (s.told.people | 0) + 1; if (P.refuse && P.refuse.length) s.told.refused = (s.told.refused || []).concat(P.refuse).slice(-24); }
    save();
    LAST.harvested = out; LAST.harvests = (LAST.harvests || []).concat([out]).slice(-12);
    try { if (typeof billPublish === 'function') billPublish(); } catch (e) {} try { if (typeof updHud === 'function') updHud(); } catch (e) {} try { if (typeof root.__barPaintRead === 'function') root.__barPaintRead(); } catch (e) {}
    try { render(); } catch (e) {}
    return out;
  }
  /* ==== end __THE_HARVEST__ ==== */

  /* ---------- 2. THE CLOCK: a kill nobody takes is gone after two game days, with no clock shown ---------- */
  function tick(mins) {
    if (!DATA || !(mins > 0)) return;
    var s = st(), keep = V('keep_h', 48) * 60, n0 = s.list.length;
    s.list.forEach(function (c) { c.age += mins; });
    s.list = s.list.filter(function (c) { return c.age < keep && c.goods && c.goods.length; });
    if (s.list.length !== n0) { save(); try { render(); } catch (e) {} }
    spoil(mins);
  }
  /* WORLD 27 (rule 522(b)): THE MEAT SPOILS IN ABOUT A DAY. Each cut in the stash keeps its own minutes (counted on the clock's own steps,
     never T.day x 1440, which jumps a day at 22:00); its name on the stash tile says FRESH or TURNING and the hours left; at nought it is
     gone, with one line */
  function cutName(it) { var h = Math.max(1, Math.ceil((it.fresh | 0) / 60)), w = V('words', {}), turning = (it.fresh | 0) <= V('meat_stash.turning_h', 6) * 60;
    return root.BohemiaMoneyWords.fill(turning ? (it.meat === 'mystery' ? w.mystery_turning : w.cut_turning) : (it.meat === 'mystery' ? w.mystery_fresh : w.cut_fresh), { label: it.label || 'beast', h: h }); }
  /* one cut, 'mins' older: its minutes, its FRESH / TURNING mark, its name; false when it is gone. The one clock a cut keeps, wherever it
     lies (the stash below; HOME BASE 9 12/6, rule 535(b): the cool place at his place ages its cuts here too, at its own slower pace) */
  function age(it, mins) { it.fresh = (it.fresh | 0) - mins; if (it.fresh <= 0) return false;
    it.turning = (it.fresh | 0) <= V('meat_stash.turning_h', 6) * 60; it.name = cutName(it);
    if (it.meat === 'mystery') { var wm = V('words', {}).mystery_nums; if (wm) it.nums = wm; }   /* STORE FIVE 12/15 (rule 659(f)): a sack's card reads today's words (an old save's 'THE CHURCH WON'T TOUCH IT' goes with its next hour) */
    return true; }
  function spoil(mins) {
    var b = bagGet(), gone = 0, changed = false;
    b = b.filter(function (it) { if (!it || it.kind !== 'meat') return true; changed = true; if (!age(it, mins)) { gone++; return false; } return true; });
    if (changed) bagPut(b);
    if (gone) { LAST.spoiled = (LAST.spoiled | 0) + gone; var W1 = V('words', {}); try { travelSay(root.BohemiaMoneyWords.fill(W1.spoiled, { cuts: gone === 1 ? W1.one_cut : root.BohemiaMoneyWords.fill(W1.n_cuts, { n: gone }) })); } catch (e) {} }
  }
  /* BOSSES FOUR 12/6 (THE COLD's CHILL, the ladder's 23rd: 'chill meat, medicine and culture, which no granary can hold'): every cut in
     the stash back on ice, 'mins' more to keep, never past 'cap'; its name says FRESH again. What it did: the cuts it reached. */
  function chill(mins, cap) {
    var b = bagGet(), n = 0; mins = Math.max(0, mins | 0); cap = Math.max(0, cap | 0);
    b.forEach(function (it) { if (!it || it.kind !== 'meat') return; var f0 = it.fresh | 0, f1 = cap ? Math.max(f0, Math.min(cap, f0 + mins)) : f0 + mins; if (f1 > f0) n++;
      it.fresh = f1; it.turning = f1 <= V('meat_stash.turning_h', 6) * 60; it.name = cutName(it); });
    if (n) bagPut(b);
    return n;
  }
  /* CAMP EIGHT 12/6 (VAMILY rule 522(c), CAMP SEVEN's NEXT (1); records/BOHEMIA_CAMP_EIGHT_THE_MEAT_GOES_FIRST_12_6_26.md; Battle
     Brothers' Provisions, bb_all/1608: the food that spoils first is eaten first): at nightfall the crew eats the beast meat in the
     stash before the wagon (the map's bill asks here first), the cut with the fewest minutes left first; a cut feeds
     meat_stash.smoked.nights_a_cut men a night (the cook's smoking's own count, value-level with selling it), what is left of it stays
     on the cut (it.left) for the next night; the sacks of people are never eaten here (rule 522(d): the stew's, his call).
     Returns { fed, cuts, labels, line } */
  function eat(n) {
    n = Math.max(0, n | 0); var out = { fed: 0, cuts: 0, labels: [], line: '' }; if (!n || !DATA) return out;
    var per = Math.max(1, +V('meat_stash.smoked.nights_a_cut', 5) | 0), b = bagGet();
    /* STORE FIVE 12/15 (VAMILY rule 659(f): 'he can still eat it himself, it counts as food'): the sacks are meat like any cut and are
       eaten the same way, the one that turns first first; amends this function's own 'the sacks of people are never eaten here' */
    b.filter(function (it) { return it && it.kind === 'meat' && (it.meat === 'meat' || it.meat === 'mystery'); }).sort(function (a, c) { return (a.fresh | 0) - (c.fresh | 0); }).forEach(function (it) {
      if (out.fed >= n) return; var left = it.left != null ? Math.max(0, it.left | 0) : per, take = Math.min(left, n - out.fed); if (!(take > 0)) return;
      out.fed += take; it.left = left - take; var lb = it.meat === 'mystery' ? V('words.sack_label', 'meat in the sack') : it.label; if (out.labels.indexOf(lb) < 0) out.labels.push(lb); if (it.left <= 0) { it.eaten = true; out.cuts++; } });
    if (!(out.fed > 0)) return out;
    bagPut(b.filter(function (it) { return !(it && it.eaten); }));
    try { out.line = root.BohemiaMoneyWords.fill(out.labels.length > 1 ? V('words.ate_meat_n', 'The crew ate the {label} before they turned.') : V('words.ate_meat', 'The crew ate the {label} before it turned.'), { label: out.labels.join(' and the ') }); } catch (e) { out.line = ''; }
    LAST.eaten = (LAST.eaten || []).concat([{ fed: out.fed, cuts: out.cuts, labels: out.labels.slice(), at: now() }]).slice(-12);
    return out;
  }
  function meatCuts() { return bagGet().filter(function (it) { return it && it.kind === 'meat'; }).length; }
  /* a cut for the stash: its own item, worth what the data says (ECONOMY's to set), sold at any stall, junk by default (one tap sells it) */
  /* ECONOMY TEN 12/6 (rule 522(c)): what a cut is worth is ECONOMY's, the beast's kilo times the cut's kilos (BohemiaStallPrices.meatWorth
     over stall_prices.json meat); the cut keeps its beast so the town pays its own price for it (meatPays) */
  function cutWorth(kind, beast, kg) { var SP = root.BohemiaStallPrices, v = (SP && SP.meatWorth && STALLP) ? SP.meatWorth(STALLP, kind === 'mystery' ? 'mystery' : (beast || 'default'), kg) : null; return Math.max(1, Math.round(v || 1)); }
  function cutItem(kind, label, kg, beast) {
    var M = kind === 'mystery' ? V('people.stash', {}) : V('meat_stash', {}), w = V('words', {});
    var it = { id: kind === 'mystery' ? 'mystery_meat' : 'meat', kind: 'meat', meat: kind, label: String(label || 'beast').toLowerCase(), kg: kg, beast: kind === 'mystery' ? null : (beast || null), base: cutWorth(kind, beast, kg),
      icon: M.icon || null, from: 'a kill', day: (typeof loopDay === 'function' ? loopDay() : null), keep: false, fresh: (+(M.keep_h && M.keep_h.value || M.keep_h) || 24) * 60,
      refused_by: M.refused_by || null, nums: kind === 'mystery' ? w.mystery_nums : root.BohemiaMoneyWords.fill(w.cut_nums, { label: String(label || 'beast').toUpperCase() }), draft: true };
    it.turning = (it.fresh | 0) <= V('meat_stash.turning_h', 6) * 60; it.name = cutName(it); return it;
  }
  function kgCut(g) { var M = g.what === 'mystery' ? V('people.stash', {}) : V('meat_stash', {}); return +(M.kg_a_cut && M.kg_a_cut.value || M.kg_a_cut) || 40; }
  /* HARVEST THREE (rule 655, ask row 1218): as many cuts as the meat makes, each about the cut's kilos, every kilo in one (it was three at
     most, 'most', and the rest was left behind with no word) */
  function cutsOf(g) { var M = g.what === 'mystery' ? V('people.stash', {}) : V('meat_stash', {}), kgc = +(M.kg_a_cut && M.kg_a_cut.value || M.kg_a_cut) || 40;
    return Math.max(1, Math.ceil(Math.round(g.kg || 0) / kgc - 1e-9)); }

  /* ---------- 3. ONE TAP: into the stash ---------- */
  function byId(id) { var c = null; st().list.forEach(function (q) { if (q.id === id) c = q; }); return c; }
  function near(c) { try { return cheb(city.x, city.y, c.at[0], c.at[1]) <= V('stash.reach_blocks', 1); } catch (e) { return false; } }
  /* CAMP SEVEN 12/6 (VAMILY rule 522(e), at camp the cook butchers it faster; Battle Brothers' Cook, bb_all/1952: 'makes sure that no
     provisions go to waste'): the camp's cook, when she is with the company (BohemiaCamp.has: the camp is the caravan, rule 515(b)), as
     the person who does the job now (her name and face, or the new cook's after a death); she handles only the kinds her data names
     (meat_stash.smoked.kinds: the beasts' meat, never the sacks) */
  function cook() { try { var C = root.BohemiaCamp; if (!C || !C.has || !C.has('cook')) return null; var p = C.person ? C.person('cook') : C.row('cook');
    return p && p.look && p.name ? { name: String(p.name).toUpperCase(), look: p.look } : null; } catch (e) { return null; } }
  function cookDoes(what) { var K = V('meat_stash.smoked.kinds', ['meat']); return Array.isArray(K) && K.indexOf(what === 'mystery' ? 'mystery' : 'meat') >= 0; }
  /* the butchering's minutes: the data's hour, times the cook's own number when she does it (records/target/bb/retinue.json cook
     nums.butcher, read through the camp book's mult like her food and her heal) */
  function butcherMins(people) { var m = 1; try { if (cook() && cookDoes(people ? 'mystery' : 'meat')) m = +root.BohemiaCamp.mult('butcher') || 1; } catch (e) {} return Math.max(1, Math.round(V('meat_stash.butcher_mins', 60) * m)); }
  /* her line, from her mouth with her face (the 9/20 law: the map's one voice, BohemiaMaterials.ten.say, waits for a card, a place, a
     fight); the pack's line when there is no voice to carry it */
  function cookSay(by, line, id) { var said = false; try { var TEN = root.BohemiaMaterials && root.BohemiaMaterials.ten; if (TEN && TEN.say) said = !!TEN.say({ id: id, kind: 'camp', who: by, line: line, tag: V('words', {}).cook_tag || 'THE COOK', prio: 2, ttl: 30 }); } catch (e) {}
    if (!said) try { travelSay(line); } catch (e) {} return said; }
  function take(id, o) {
    o = o || {};
    var s = st(), c = byId(id); if (!c || !c.goods || !c.goods.length) return false;
    var icons = [], food = 0, rolls = 0, cuts = 0, full = false, keep = [], mins = 0, label = c.people ? 'people' : String(kindRow(c.kind).label || 'beast');
    /* WORLD 27 (rule 522(a)): THE MEAT TAKES AN HOUR. Butchering it is one hour on the map's own clock (advance: the world steps with it),
       then its cuts go in the stash as a good any stall buys, beside the hides; a cut the stash has no room for stays on the kill */
    /* HARVEST THREE (rule 655, ask row 1218): no flat three a tap; every cut that fits goes in, and each is the data's hour (a bigger kill
       is more hours, never one flat hour for any size) */
    var nCut = 0; c.goods.forEach(function (g) { if (g.what === 'meat' || g.what === 'mystery') nCut += cutsOf(g); }); nCut = Math.min(nCut, bagRoom());
    if (c.goods.some(function (g) { return (g.what === 'meat' || g.what === 'mystery') && bagRoom() > 0; })) {
      mins = butcherMins(c.people) * Math.max(1, nCut); if (o.clock !== false) try { if (typeof advance === 'function') advance(mins); } catch (e) {} c = byId(id) || c; }   /* CAMP SEVEN: a camp's hour already runs its own clock (o.clock false) */
    c.goods.forEach(function (g) {
      if (g.what === 'meat' || g.what === 'mystery') {
        var want = cutsOf(g), b = bagGet(), room = bagRoom(), put = 0;
        while (put < want && room > 0) { b.push(cutItem(g.what === 'mystery' ? 'mystery' : 'meat', label, Math.min(kgCut(g), Math.round(g.kg / want)), c.kind));   /* ECONOMY TEN: a cut is what a man carries, about 40 kilos; the rest is left on the kill */ put++; room--; }
        if (put) { bagPut(b); cuts += put; icons.push(pic((g.what === 'mystery' ? V('people.stash', {}) : V('meat_stash', {})).icon || 'market_icons/s_food.png')); }
        if (put < want) { keep.push({ what: g.what, kg: Math.round(g.kg * (want - put) / want) }); full = true; }
        return; }
      if (g.what === 'hide') {   /* into the stash: a slot a roll */
        var b = bagGet(), room = bagRoom(), it = null;
        while (g.n > 0 && room > 0 && (it = hideItem(g.good))) { b.push(it); g.n--; room--; rolls++; }
        if (rolls) { bagPut(b); icons.push(pic((it && it.icon) || 'market_icons/g_hides.png')); }
        if (g.n > 0) { keep.push(g); if (room <= 0) full = true; }
        return; }
    });
    c.goods = keep; c.want = false;
    if (!c.goods.length) s.list = s.list.filter(function (q) { return q !== c; });
    save();
    if (full) { LAST.full++; try { travelSay('Your stash is full.'); } catch (e) {} }   /* draft:true: the one line, only when the hide could not go in */
    var by = cuts && cookDoes(c.people ? 'mystery' : 'meat') ? cook() : null, line = '';   /* CAMP SEVEN: the cook did it, so she says it */
    if (!full && cuts) { var W0 = V('words', {}), many = mins >= 120 && (W0.took_meat_n || W0.took_mystery_n); try { line = root.BohemiaMoneyWords.fill(by && W0.cook_took ? W0.cook_took : W0[(c.people ? 'took_mystery' : 'took_meat') + (many ? '_n' : '')], { cuts: cuts === 1 ? W0[c.people ? 'one_sack' : 'one_cut'] : root.BohemiaMoneyWords.fill(W0[c.people ? 'n_sacks' : 'n_cuts'], { n: cuts }), label: label.toLowerCase(), h: Math.round(V('meat_stash.keep_h', 24)), m: mins, hrs: Math.round(mins / 60) });
      if (!o.quiet) { if (by) cookSay(by, line, 'cook:took:' + c.id); else travelSay(line); } } catch (e) {} }
    /* CAMP SEVEN (VAMILY rule 535(a), Paolo 12/6, the straw trick): the first time she butchers for this company she shows him, once, in
       her own words; never a card. Kept with the kills (a new valley starts it fresh) */
    var straw = ''; if (by && line && !(s.told && s.told.straw)) { s.told = s.told || {}; s.told.straw = now(); straw = String(V('words', {}).cook_straw || ''); save(); if (straw && !o.quiet) cookSay(by, straw, 'cook:straw'); }
    LAST.taken.push({ id: c.id, food: food, rolls: rolls, cuts: cuts, mins: mins, people: !!c.people, left: c.goods.length, at: now(), by: by ? 'cook' : null, line: line, straw: straw }); if (LAST.taken.length > 12) LAST.taken.shift();
    if (!food && !rolls && !cuts) return false;
    try { if (typeof billPublish === 'function') billPublish(); } catch (e) {} try { if (typeof updHud === 'function') updHud(); } catch (e) {} try { if (typeof root.__barPaintRead === 'function') root.__barPaintRead(); } catch (e) {}   /* the top bar's food counts up */
    try { var A = root.BohemiaAmbient; if (c._p && (!A || A.appear('kill_rise'))) FLY.push({ x: c._p.x, y: c._p.y, kp: c._p.kp, t0: null, icons: icons });   /* its clock starts at its first frame, so a slow phone still sees the whole rise */ } catch (e) {}   /* under the map's cap (rule 431(b)) */
    try { if (typeof saveNow === 'function') saveNow('the kill'); } catch (e) {}
    try { if (root.parent && root.parent !== root) root.parent.postMessage({ type: 'BOHEMIA_SFX', ev: 'pickup' }, '*'); } catch (e) {}   /* the shop's own pickup sound, the map's way (the shell plays it) */
    try { render(); } catch (e) {} skyGo();
    return true;
  }
  /* CAMP SEVEN 12/6 (VAMILY rule 522(e)): AT CAMP THE COOK SMOKES WHAT IS TURNING. Battle Brothers' Cook makes all provisions last 3 extra
     days (bb_all/1952); ours: every cut in the stash that is TURNING (under meat_stash.turning_h) of a kind she handles comes out of the
     stash and goes in the wagon's FOOD (bohemia.supplies.v1, which never spoils), meat_stash.smoked.nights_a_cut a cut; a fresh cut she
     leaves for the stall. Returns what she did and her line (the caller says it: the camp's own screen at camp) */
  function smoke() {
    var by = cook(), out = { cuts: 0, food: 0, line: '', who: by }; if (!by || !DATA) return out;
    try { if (!(root.BohemiaCamp.plus('smoke') > 0)) return out; } catch (e) { return out; }
    var turn = V('meat_stash.turning_h', 6) * 60, per = Math.max(0, +V('meat_stash.smoked.nights_a_cut', 5) | 0), labels = [], b = bagGet();
    b = b.filter(function (it) { if (!it || it.kind !== 'meat' || !cookDoes(it.meat) || (it.fresh | 0) > turn) return true; out.cuts++; if (labels.indexOf(it.label) < 0) labels.push(it.label); return false; });
    if (!out.cuts) return out;
    out.food = out.cuts * per; bagPut(b);
    var w = null; try { w = typeof wagonGet === 'function' ? wagonGet() : null; } catch (e) {} w = w || {}; w.food = (w.food | 0) + out.food; try { if (typeof wagonPut === 'function') wagonPut(w); } catch (e) {}
    var W = V('words', {}), M = root.BohemiaMoneyWords;
    try { out.line = out.cuts === 1 || labels.length === 1 && W.cook_smoked ? M.fill(W.cook_smoked, { label: String(labels[0] || 'meat').toLowerCase(), n: out.food }) : M.fill(W.cook_smoked_n, { cuts: M.fill(W.n_cuts, { n: out.cuts }), n: out.food }); } catch (e) {}
    LAST.smoked = (LAST.smoked || []).concat([{ cuts: out.cuts, food: out.food, at: now(), by: by.name }]).slice(-12);
    try { if (typeof billPublish === 'function') billPublish(); } catch (e) {} try { if (typeof updHud === 'function') updHud(); } catch (e) {} try { if (typeof root.__barPaintRead === 'function') root.__barPaintRead(); } catch (e) {}   /* the top bar's food counts up */
    try { if (typeof saveNow === 'function') saveNow('the cook'); } catch (e) {}
    return out;
  }
  /* the camp's hour (BOHEMIA_CITY_WORLD.html campHour, CAMP's): with the cook in the camp, a kill within reach of the fire is butchered
     where it lies (his 12/6 'maybe take it to camp': a camp made off a fight's end stands on its board, the kill beside it), inside the
     camp's own hour unless the camp's clock is stopped (everyone whole: then her minutes run), then what is turning is smoked */
  function atCamp(at, clock) {
    var by = cook(), r = { took: 0, cuts: 0, mins: 0, smoked: 0, food: 0, line: '', who: by }; if (!by || !DATA || !at) return r;
    var lines = [];
    st().list.slice().forEach(function (c) { if (!c || !c.at || cheb(at[0], at[1], c.at[0], c.at[1]) > V('stash.reach_blocks', 1) || !cookDoes(c.people ? 'mystery' : 'meat')) return;
      if (!c.goods.some(function (g) { return g.what === 'meat' || g.what === 'mystery'; })) return;
      if (take(c.id, { clock: !!clock, quiet: true })) { var t = LAST.taken[LAST.taken.length - 1] || {}; r.took++; r.cuts += t.cuts | 0; r.mins += t.mins | 0; if (t.line) lines.push(t.line); if (t.straw) lines.push(t.straw); } });
    var sm = smoke(); r.smoked = sm.cuts; r.food = sm.food; if (sm.line) lines.push(sm.line);
    r.line = lines.join(' ');
    if (r.took || r.smoked) { LAST.camp = { took: r.took, cuts: r.cuts, mins: r.mins, smoked: r.smoked, food: r.food, line: r.line, at: now(), clock: !!clock }; }
    return r;
  }
  /* off from it: the crew walks there, and the walk's end takes it (loopArrived calls arrived) */
  function goTake(c) {
    if (near(c)) return take(c.id);
    st().list.forEach(function (q) { q.want = false; }); c.want = true; save();
    try { travelStop(); } catch (e) {}
    var went = false; try { went = !!travelTo(0, 0, c.at); } catch (e) {}
    if (!went) c.want = false;
    return true;
  }
  function arrived() { var hit = false; st().list.slice().forEach(function (c) { if (c.want && near(c)) hit = take(c.id) || hit; }); return hit; }

  /* ---------- 4. DRAWN ON THE MAP (the map's own pen): the animal on its side, a pool under it; no words, no birds ---------- */
  function k() { try { return Math.max(0.55, Math.min(2.2, (MAP_PEOPLE_K || 1))); } catch (e) { return 1; } }
  function onGlass(p, m) { m = m == null ? 80 : m; try { return !(p.sx < -m || p.sx > CVW + m || p.sy < -m - 60 || p.sy > CVH + m); } catch (e) { return true; } }
  /* the animal on its side: its own fight sheet, the idle frame pressed flat to the ground about its feet, darkened, a pool under it */
  function heap(c, sx, fy, kp) {
    var box = { w: 60 * kp, h: 24 * kp };
    if (c.people) return bundle(c, sx, fy, kp, box);
    g.save();
    g.fillStyle = 'rgba(92,18,12,0.7)'; g.beginPath(); g.ellipse(sx, fy, 30 * kp, 9 * kp, 0, 0, 7); g.fill();
    var drew = false;
    try { var B = root.BohemiaJobKinds && BohemiaJobKinds.beastPic ? BohemiaJobKinds.beastPic(c.faction) : null;
      if (B && B.im && B.m) { var m = B.m, sc = 0.5 * MAP_PERSON_K * MAP_PEOPLE_K * (m.k || 1) * (kp / Math.max(0.01, k())), w = m.w * sc, h = m.h * sc;   /* BESTIARY 11/17: as tall as it stood; WORLD 15 11/22: at the map's scale (kp carries it) */
        g.save(); g.translate(Math.round(sx), Math.round(fy)); g.scale(1.1, 0.55); g.rotate(0.05);
        var sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false; g.filter = 'brightness(0.6) saturate(0.7)';
        if (root.BohemiaSheets) root.BohemiaSheets.draw(g, B.im, 0, 2 * m.h, m.w, m.h, -m.foot[0] * sc, -m.foot[1] * sc, w, h);   /* the beast's atlas (PLUMBER 14, rule 512) */
        else g.drawImage(B.im, 0, 2 * m.h, m.w, m.h, -m.foot[0] * sc, -m.foot[1] * sc, w, h);
        g.filter = 'none'; g.imageSmoothingEnabled = sm; g.restore(); drew = true; box.w = Math.max(box.w, w * 1.1); box.h = Math.max(box.h, h * 0.55); } } catch (e) { try { g.filter = 'none'; } catch (e2) {} }
    if (!drew) {   /* the sheet not in yet: ribs in the sand */
      g.strokeStyle = 'rgba(214,204,182,0.8)'; g.lineWidth = Math.max(1, kp);
      for (var i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(sx + i * 3 * kp, fy - 1); g.quadraticCurveTo(sx + i * 3 * kp + 2 * kp, fy - 7 * kp, sx + i * 3 * kp + 4 * kp, fy - 1); g.stroke(); }
    }
    g.restore();
    return box;
  }
  /* WORLD 27 (rule 522(d)): the people who fell, under a tarp by the road: no blood, no face, a shape and its ropes (analog horror at the
     source: a bundle nobody claims); one a man, three at most, drawn at the map's scale like the beasts */
  function bundle(c, sx, fy, kp, box) {
    var n = Math.max(1, Math.min(3, c.n | 0));
    /* __THE_MAP_MARKERS_ARE_REAL__ (MARKERS ONE 12/15, ask row 1229): each one wrapped in its own tarp, tied at the neck, the waist and the
       knees, a boot showing, modelled at the map's camera (slices/bohemia_map_markers_real.js); the painted ovals below the way before */
    var RM = root.BohemiaMarkers && root.MARKERS && root.MARKERS.on !== false ? root.BohemiaMarkers : null;
    if (RM) { var rb = RM.ready() ? RM.draw(n > 1 ? 'bundle_3' : 'bundle_1', sx, fy, { lights: false }) : null;
      if (rb && !rb.off) { box.w = Math.max(box.w, rb.w); box.h = Math.max(box.h, rb.h); } return box; }
    g.save();
    g.fillStyle = 'rgba(12,10,8,0.45)'; g.beginPath(); g.ellipse(sx, fy, 22 * kp, 7 * kp, 0, 0, 7); g.fill();
    for (var i = 0; i < n; i++) { var x = sx + (i - (n - 1) / 2) * 9 * kp, y = fy - 3 * kp - i * 1.5 * kp, w = 26 * kp, h = 7 * kp;
      g.fillStyle = i % 2 ? '#4f5038' : '#5b5c42'; g.beginPath(); g.ellipse(x, y, w / 2, h / 2, -0.12, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,248,220,0.10)'; g.beginPath(); g.ellipse(x - 2 * kp, y - 1.5 * kp, w / 2.6, h / 4, -0.12, 0, 7); g.fill();
      g.strokeStyle = '#2a2618'; g.lineWidth = Math.max(1, kp * 0.9);
      [-0.3, 0, 0.3].forEach(function (u) { g.beginPath(); g.moveTo(x + u * w - 1 * kp, y - h / 2); g.lineTo(x + u * w + 1 * kp, y + h / 2); g.stroke(); }); }
    g.restore();
    box.w = Math.max(box.w, 30 * kp + n * 9 * kp); box.h = Math.max(box.h, 14 * kp);
    return box;
  }
  /* ---------- THE SKY: the two icons rising off a kill he took play on their own thin layer over the map, for 0.9 s; the map itself
     draws only when it would anyway (WORLD 11 measured it: 33 ms a redraw, eight a second, the other way). Nothing circles. ---------- */
  var SKY = { cv: null, x: null, raf: 0, frames: 0, ms: 0 };
  function skyCanvas() {
    if (SKY.cv && SKY.cv.isConnected) return SKY.cv;
    var base = document.getElementById('cv'); if (!base || !base.parentNode) return null;
    var c = document.createElement('canvas'); c.id = 'killrise'; c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:1;image-rendering:pixelated';
    base.parentNode.insertBefore(c, base.nextSibling); SKY.cv = c; SKY.x = c.getContext('2d'); return c;
  }
  function here(gx, gy, kp) { var M = null; try { M = g.getTransform(); } catch (e) {} var P = M ? M.transformPoint(new DOMPoint(gx, gy)) : { x: gx, y: gy }, sc = M ? Math.hypot(M.a, M.b) || 1 : 1; return { x: P.x, y: P.y, kp: kp * sc }; }
  function skyDraw() {
    SKY.raf = 0;
    var t1 = performance.now(); FLY = FLY.filter(function (f) { return f.t0 == null || t1 - f.t0 < 900; });
    var on = FLY.length; if (!on && !SKY.cv) { LAST.skyWhy = 'nothing'; return; }
    var c = skyCanvas(), base = document.getElementById('cv'); if (!c || !base) { LAST.skyWhy = 'no canvas'; return; }
    var hidden = false; try { hidden = document.hidden || (typeof MODE !== 'undefined' && MODE !== 'city'); } catch (e) {}
    LAST.skyWhy = hidden ? 'hidden' : on ? 'drew' : 'clear';
    /* at the glass's plain points, never its device pixels (RUN's budget for the map: nothing glass-sized at the phone's pixels) */
    var r = base.getBoundingClientRect(), W = Math.max(1, Math.round(r.width)), Hc = Math.max(1, Math.round(r.height)), k0 = base.width / Math.max(1, r.width);
    if (c.width !== W || c.height !== Hc) { c.width = W; c.height = Hc; }
    c.style.left = r.left + 'px'; c.style.top = r.top + 'px'; c.style.width = r.width + 'px'; c.style.height = r.height + 'px';
    var x = SKY.x; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
    if (!on || hidden) return;
    x.setTransform(1 / k0, 0, 0, 1 / k0, 0, 0);   /* the queue is in the map canvas's own pixels */
    var now0 = performance.now(), A = root.BohemiaAmbient;
    /* what he took rises off the kill and is gone: the stash's own icons, no words, never more at once than the map's cap */
    try { if (A) A.frame('kill_rise'); } catch (e) {}
    FLY.forEach(function (f) { if (f.t0 == null) f.t0 = now0; var u = (now0 - f.t0) / 900, kp = f.kp || 1, sz = 30 * kp, n = f.icons.length;
      try { if (A) n = A.allow('kill_rise', n); } catch (e) {}
      x.save(); x.globalAlpha = Math.max(0, 1 - u * u); var sm = x.imageSmoothingEnabled; x.imageSmoothingEnabled = false;
      f.icons.slice(0, n).forEach(function (ic, i) { if (!ic || (ic.complete === false) || ic.naturalWidth === 0) return; var ox = (i - (n - 1) / 2) * sz * 1.15; x.drawImage(ic, Math.round(f.x + ox - sz / 2), Math.round(f.y - 20 * kp - u * 70 * kp - sz), sz, sz); });
      x.imageSmoothingEnabled = sm; x.restore(); LAST.flew = (LAST.flew | 0) + 1; });
    SKY.frames++; SKY.ms = Math.round((performance.now() - now0) * 100) / 100;
    if (FLY.length) SKY.raf = requestAnimationFrame(skyDraw);
  }
  function skyGo() { if (!SKY.raf) SKY.raf = requestAnimationFrame(skyDraw); }
  /* __THE_DEAD_SHRINK_WITH_THE_MAP__ (WORLD 15, 11/22, rule 476(b), ask row 717; Paolo 11/22: 'all the other animals I killed, as I zoom
     out their blood pool is so big when I zoomed out, it's so ugly'). MEASURED: the kill and its pool were drawn at the PEOPLE's size
     (MAP_PEOPLE_K, which never goes under 0.55: the person may not zoom), so at the far stop a pool 60 px wide lay over blocks 18 px wide.
     The dead are not people standing: they are drawn at the MAP's scale, full from a block DEAD_FULL px (the close zooms, as before) and
     smaller as he pulls out, never bigger; and far out they fade away (gone under a block DEAD_GONE px), never a blot. */
  var DEAD_FULL = 72, DEAD_GONE = 10, DEAD_SEEN = 30;
  function mapScale() { try { return { z: Math.max(0, Math.min(1, TW / DEAD_FULL)), a: Math.max(0, Math.min(1, (TW - DEAD_GONE) / (DEAD_SEEN - DEAD_GONE))) }; } catch (e) { return { z: 1, a: 1 }; } }
  function draw(ox, oy) {
    HITS = []; var s = st(); if (!DATA) return; var ms = mapScale(), kp = k() * ms.z;
    var drew = { carcass: 0, words: 0, scale: Math.round(ms.z * 100) / 100, alpha: Math.round(ms.a * 100) / 100 };
    LAST.drew = drew;
    if (ms.a <= 0) { root.__CARCASS_DREW = drew; try { MAP_DREW.carcass = 0; } catch (e) {} return; }   /* far out: gone, never a blot */
    s.list.forEach(function (c, i) {
      var p = iso(c.at[0], c.at[1], ox, oy); if (!onGlass(p, 200)) return; var fy = p.sy + TH / 2 + 2;
      c._p = here(p.sx, fy, kp);
      if (onGlass(p)) {
        var ga = g.globalAlpha; g.globalAlpha = ga * ms.a; var bx; try { bx = heap(c, p.sx, fy, kp); } finally { g.globalAlpha = ga; } drew.carcass++;
        /* the finger's box: the animal and its pool, never under a 48 x 44 point target */
        var w = Math.max(48, bx.w + 8), h = Math.max(44, bx.h + 18);
        HITS.push({ x: p.sx - w / 2, y: fy - h + 10, w: w, h: h, what: { kill: c.id } });
      }
    });
    root.__CARCASS_DREW = drew;
    try { MAP_DREW.carcass = drew.carcass; } catch (e) {}
  }
  /* a tap on a kill */
  function tap(sx, sy) {
    for (var i = HITS.length - 1; i >= 0; i--) { var h = HITS[i]; if (sx < h.x || sx > h.x + h.w || sy < h.y || sy > h.y + h.h) continue;
      var c = byId(h.what.kill); if (!c) continue;
      root.__CARCASS_TAP = { id: c.id, near: near(c), at: now() };
      return goTake(c) || true;
    }
    return false;
  }

  /* rule 533(a): where a finger is on a drawn kill, how far from its middle */
  function hitAt(sx, sy) { var best = null; HITS.forEach(function (h) { if (sx < h.x || sx > h.x + h.w || sy < h.y || sy > h.y + h.h) return;
      var d = Math.hypot(sx - (h.x + h.w / 2), sy - (h.y + h.h / 2)); if (!best || d < best.d) best = { d: d }; });
    return best ? { d: best.d, go: function () { return tap(sx, sy); } } : null; }

  /* QUEST LINES ONE 12/6 (rule 525, the meeting WORLD TWENTY-SEVEN and QUEST LINES wrote down): the meat in the stash for a buyer who
     asks how fresh (the sausage maker on the Mob's stew row buys the mystery meat). meatHeld(meat) lists that meat's cuts ('mystery' or
     'meat') with how long ago each was taken, on the cuts' own clock (their keep less what is left); handMeat(meat, n, maxAge) hands the
     n freshest taken inside maxAge minutes over, out of the stash, and says how many and how heavy */
  function keepMin(meat) { var M = meat === 'mystery' ? V('people.stash', {}) : V('meat_stash', {}); return (+(M.keep_h && M.keep_h.value || M.keep_h) || 24) * 60; }
  function meatHeld(meat) { var k = keepMin(meat);
    return bagGet().filter(function (it) { return it && it.kind === 'meat' && it.meat === meat && (it.fresh | 0) > 0; }).map(function (it) { return { age: Math.max(0, k - (it.fresh | 0)), kg: +it.kg || 0 }; }); }
  function handMeat(meat, n, maxAge) {
    var k = keepMin(meat), b = bagGet(), lim = maxAge == null ? k : +maxAge, pick = [];
    b.forEach(function (it, i) { if (it && it.kind === 'meat' && it.meat === meat && (it.fresh | 0) > 0 && k - (it.fresh | 0) < lim) pick.push(i); });
    pick.sort(function (x, y) { return (b[y].fresh | 0) - (b[x].fresh | 0); }); pick = pick.slice(0, Math.max(0, n | 0));
    var kg = 0; pick.forEach(function (i) { kg += +b[i].kg || 0; });
    if (pick.length) bagPut(b.filter(function (it, i) { return pick.indexOf(i) < 0; }));
    return { n: pick.length, kg: kg };
  }

  root.BohemiaCarcass = {
    draw: draw, tap: tap, hitAt: hitAt, tick: tick, arrived: arrived, fightHome: fightHome, take: take, spoil: spoil, cutItem: cutItem, age: age, /* HOME BASE 9 12/6: the stash the cuts lie in, the one reader and writer of it here */ bag: bagGet, bagPut: bagPut, bagRoom: bagRoom,
    /* BOSSES FOUR 12/6: THE COLD's CHILL */ chill: chill, meatCuts: meatCuts,
    /* CAMP SEVEN (rule 522(e)): the camp's cook */ butcherMins: butcherMins, smoke: smoke, atCamp: atCamp, cook: cook,
    /* CAMP EIGHT (rule 522(c)): the meat goes first at nightfall */ eat: eat,
    /* QUEST LINES ONE (rule 525): the mystery meat for a buyer who asks how fresh */ meatHeld: meatHeld, handMeat: handMeat,
    /* WORLD 21 12/4: the kill a job sends him to (the meat's THE KILL, slices/bohemia_gate_stand.js) is this same picture, at the same
       scale and fade, never a second drawing of a beast on its side (rule 495(b)); null far out, where the dead are not drawn */
    heapAt: function (faction, sx, fy) { var ms = mapScale(); if (ms.a <= 0) return null; var ga = g.globalAlpha; g.globalAlpha = ga * ms.a; try { return heap({ faction: faction }, sx, fy, k() * ms.z); } finally { g.globalAlpha = ga; } },
    /* HARVEST ONE (rule 648): the end screen's harvest, taken with the fight's end; its numbers for the shell */ harvestTake: harvestTake, harvestData: function () { return HDATA; }, just: function () { return JUST; },
    /* reading, for the gate */
    data: function () { return DATA; }, ready: function () { return !!DATA && !!STALLP; }, state: function () { return st(); }, goodsOf: goodsOf, hideItem: hideItem, foodOf: foodOf, last: function () { return LAST; },
    hits: function () { return HITS.slice(); }, sky: function () { return { px: SKY.cv ? [SKY.cv.width, SKY.cv.height] : null, birds: 0, frames: SKY.frames, ms: SKY.ms, flying: FLY.length }; },
    reset: function () { S = fresh(); save(); FLY = []; }
  };
})(typeof window !== 'undefined' ? window : this);
