// BOHEMIA STALL PRICES -- WHAT THE STALL CHARGES AND WHAT IT PAYS, FOR HIS SUPPLIES (10/26/26, ECONOMY)
// VAMILY ECONOMY [buy versus sell], rule 242 (Paolo 10/26: 'at the stall where a dose of med six rounds
// food and water are available, I should also be able to sell... how much you can make, buy versus sell').
// records/BOHEMIA_ECONOMY_DAY_82_BUY_VERSUS_SELL_THE_STALL_PAYS_HALF_AND_A_TOWN_IN_NEED_PAYS_THE_DIFFERENCE_10_26_26.md
//
// THE RULE IN FOUR LINES (every number in records/target/bb/stall_prices.json, sourced):
//   1. BUY  = the good's price x the town's need for it x (1 - the standing's cut) x the town's buy knob
//            (the stall's own arithmetic today, plus the standing the gear already gets), never under one.
//   2. SELL = the good's price x (need - the stall's cut + the standing's add) x the town's sell knob:
//            a calm town pays HALF; a town in need pays the rise, the stall keeps the same cut; a glut pays nothing.
//   3. A TOWN'S NEED IS A NUMBER OF UNITS a week: past it the town is calm for that good again.
//   4. A SALE PAYS WHOLE BATTERIES, floored, and never as much as the same count would cost to buy here.
// AND (rules 265, 266, Paolo 10/26): every price moves with the place's size; a stall never refuses; the tape shelf
// holds at least a stack every visit; trade goods are cheap where they are made and dear everywhere else.
//
// MECHANISM-MINE / CONTENTS-PAOLO'S: this file types no felt number; the caller hands it the price file
// and the town (its knobs, its need, how much of the need is already sold). Pure functions, no DOM.
// node: require('./bohemia_stall_prices.js')   Gate: gates/buy_versus_sell_gate.js
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');

  function num(row, dflt) { return row && typeof row.value === 'number' ? row.value : dflt; }
  function goodOf(file, good) { return (file && file.goods && file.goods[good]) || null; }

  /* the share of the calm buy price the stall keeps: what it pays a calm town is (1 - cut) */
  function cutOf(file) { return 1 - num(file && file.sell_share, 0.5); }

  /* ctx: {tier, need, buyMult, sellMult, relBuySub, relSellAdd, soldToNeed}
     need      the town's multiplier on this good (Sickness food 2, meds 3; 1 when calm; under 1 a glut)
     buyMult   the town's general buy knob (traitMult().buy), sellMult its sell knob (traitMult().sell)
     relBuySub, relSellAdd  the standing (relPrice(): up to 0.15 off the buy, 0.02 onto the sell, of worth)
     soldToNeed  units of this good already sold into this town's need this week */
  function needUnits(file, good, tier, need) {
    if (!(need > 1)) return 0;
    var t = file && file.need_units && file.need_units.value && file.need_units.value[good];
    if (!t) return 0;
    return t[tier] != null ? t[tier] : (t.town != null ? t.town : 0);
  }

  /* rule 265(b): the place's size moves every price it charges and pays (Battle Brothers' base multiplier by settlement
     level: small, medium, large); a tier the file does not name is 1 */
  function sizeOf(file, tier) {
    var s = file && file.size_mult && file.size_mult.value;
    return (s && s[tier] != null) ? s[tier] : 1;
  }
  /* ---- RULE 503 (ECONOMY SIX 12/1, Paolo 12/1: 'Not all of them have armory... There's a mix'; priced the Battle Brothers way) ----
     THE TOWN'S OWN MULTIPLIER, on everything it sells and buys: Battle Brothers' Game Guide (bb_all/0827): 'The base price multiplier
     is defined by the settlement level: small 95%, medium 102%, large 110%. To that value is added the number of attached locations x
     3%' (the standing is added to or taken from that same base; the situations multiply the result). ctx.attached is how many attached
     places the town keeps working (WORLD 24 12/4 rolls them, engine/bohemia_town_mix.js attached, the town screen counts the working ones; 0 adds nothing). Every price in this file reads it. */
  function townMult(file, ctx) {
    ctx = ctx || {};
    return sizeOf(file, ctx.tier) + num(file && file.attached_add, 0) * Math.max(0, ctx.attached | 0);
  }
  /* THE SHOP'S OWN: Battle Brothers' Settlement buildings (bb_all/1763): the armorer, the weaponsmith and the fletcher sell 'about 25%
     higher than a similar item in the Market'; ours stall_prices.json shop_mult (a town's gun shop and armour shop; a camp's one arms
     stall is the market). A shop the file does not name is the market, 1. */
  function shopMult(file, shop) {
    var m = file && file.shop_mult && file.shop_mult.value;
    return (m && shop && m[shop] != null) ? m[shop] : 1;
  }
  /* WHAT A GEAR SHOP CHARGES for a piece worth `worth` batteries (its catalog value at ten to one): the worth x (the town's multiplier
     less the standing's cut, Battle Brothers adds them) x the shop's own x the town's card, a whole battery, never under the floor.
     ctx: {tier, attached, shop: 'arms' | 'smith' | 'armourer', relBuySub, buyMult} */
  function gearBuy(file, worth, ctx) {
    ctx = ctx || {};
    var v = (+worth || 0) * (townMult(file, ctx) - (ctx.relBuySub || 0)) * shopMult(file, ctx.shop) * (ctx.buyMult || 1);
    return Math.max(num(file && file.buy_floor, 1), Math.round(v));
  }

  function buyEach(file, good, ctx) {
    var g = goodOf(file, good); if (!g) return null;
    ctx = ctx || {};
    var need = ctx.need > 0 ? ctx.need : 1;
    return num(g.buy, 1) * townMult(file, ctx) * need * (1 - (ctx.relBuySub || 0)) * (ctx.buyMult || 1);
  }
  /* what the stall shows and charges for ONE unit: the stall's own rounding today (round, floor at one) */
  function buyShown(file, good, ctx) {
    var b = buyEach(file, good, ctx); if (b == null) return null;
    return Math.max(num(file && file.buy_floor, 1), Math.round(b));
  }

  /* the value of one unit sold, before the floor, at a need of `need` (1 is calm); the cap reads the town's card
     need (`cardNeed`), what the stall charges */
  function sellEachAt(file, good, ctx, need, cardNeed) {
    var g = goodOf(file, good); if (!g) return null;
    ctx = ctx || {};
    var cut = cutOf(file), model = (file && file.need_model && file.need_model.value) || 'constant_cut', share;
    if (model === 'proportional') share = need * (1 - cut) + (ctx.relSellAdd || 0);   /* Battle Brothers' own: need moves both sides alike */
    else share = need - cut + (ctx.relSellAdd || 0);                                  /* the realistic: the stall keeps the same cut, the rise is yours */
    var v = num(g.buy, 1) * townMult(file, ctx) * Math.max(0, share) * (ctx.sellMult || 1);
    /* the stall always keeps something: never more than sell_share_max of what it charges a stranger for the same
       unit (the standing left out, so a company it likes is never paid LESS for being liked) */
    var stranger = buyEach(file, good, Object.assign({}, ctx, { need: cardNeed || need, relBuySub: 0 }));
    /* rule 265(b), it never refuses: even a glut pays Battle Brothers' price for any other thing, a share of what
       it charges a stranger on a calm day */
    var floor = num(file && file.sell_floor_share, 0) * buyEach(file, good, Object.assign({}, ctx, { need: 1, relBuySub: 0 }));
    return Math.min(Math.max(v, floor), num(file && file.sell_share_max, 0.85) * stranger);
  }
  /* the need the i-th unit sold into this week's card meets: the card's full need for the first, easing in even
     steps to calm at the last of the town's units (need_eases), or the full need for all of them; calm past them */
  function needAt(file, good, ctx, i) {
    var need = ctx.need > 0 ? ctx.need : 1, units = needUnits(file, good, ctx.tier, need);
    if (i >= units) return Math.min(need, 1);
    var eases = !(file && file.need_eases && file.need_eases.value === false);
    return eases ? 1 + (need - 1) * (1 - i / units) : need;
  }
  /* what the NEXT unit brings, before the floor */
  function sellEach(file, good, ctx) {
    ctx = ctx || {};
    return sellEachAt(file, good, ctx, needAt(file, good, ctx, ctx.soldToNeed || 0), ctx.need > 0 ? ctx.need : 1);
  }

  /* what k units bring, in whole batteries: each one at the need it meets (the first at the card's, easing to calm);
     floored; and never as much as k units cost to buy at this same stall */
  function pays(file, good, ctx, k) {
    ctx = ctx || {}; k = Math.max(0, k | 0); if (!k) return 0;
    var cardNeed = ctx.need > 0 ? ctx.need : 1, from = ctx.soldToNeed || 0, v = 0;
    for (var j = 0; j < k; j++) v += sellEachAt(file, good, ctx, needAt(file, good, ctx, from + j), cardNeed);
    var p = Math.floor(v + 1e-9);
    return Math.max(0, Math.min(p, k * buyShown(file, good, ctx) - 1));
  }

  /* the smallest handful that brings one whole battery (one unit when a unit already does); 0 = the stall
     will not take it here (a glut) */
  function handful(file, good, ctx) {
    var most = num(file && file.handful_max, 12);
    for (var k = 1; k <= most; k++) if (pays(file, good, ctx, k) >= 1) return k;
    return 0;
  }

  /* the whole line, as the stall shows it: buy for one, what a handful brings, the need and how much of
     it is left, and the word's key when the town is short (rule 242(c)) or full (a glut) */
  function line(file, good, ctx) {
    ctx = ctx || {};
    var g = goodOf(file, good); if (!g) return null;
    var need = ctx.need > 0 ? ctx.need : 1, units = needUnits(file, good, ctx.tier, need);
    var h = handful(file, good, ctx), wordAt = num(file && file.need_word_at, 1.25);
    return {
      good: good, unit: g.unit, buy: buyShown(file, good, ctx),
      handful: h, handfulPays: h ? pays(file, good, ctx, h) : 0,
      sellEach: sellEach(file, good, ctx),
      need: need, needLeft: Math.max(0, units - (ctx.soldToNeed || 0)), needUnits: units,
      word: need >= wordAt && units - (ctx.soldToNeed || 0) > 0 ? 'short' : (need < 1 ? 'plenty' : null)
    };
  }

  /* rule 242(a): a sale of food that leaves the wagon under a night for every man warns first */
  function warns(file, good, foodAfter, crew) {
    if (good !== 'food') return false;
    return (foodAfter | 0) < num(file && file.warn_food_nights, 1) * Math.max(1, crew | 0);
  }

  /* ---- THE TAPE SHELF (rule 265(a)): every stall, every visit, at least a stack; more in a bigger place, double where
     the place makes it (Battle Brothers' workshop); a town's card thins or fills it, never under the floor; restocked
     every few days; past the shelf the keeper sells from the back at a dearer price, never sold out.
     ctx: {place, tier, stockMult (traitMult().stock), soldThisRestock} */
  function tapeShelf(file, ctx) {
    var t = file && file.tape_shelf; if (!t || !t.value) return 0;
    ctx = ctx || {};
    var n = t.value[ctx.tier] != null ? t.value[ctx.tier] : t.value.camp;
    if (t.made_by && ctx.place && t.made_by.value && t.made_by.value.indexOf(ctx.place) >= 0) n *= num(t.made_mult, 2);
    n = Math.round(n * (ctx.stockMult > 0 ? ctx.stockMult : 1));
    return Math.max(num(t.min, 20), n);
  }
  /* the price of the next roll: the stall's own buy while the shelf holds, the back room's past it */
  function tapePrice(file, ctx) {
    ctx = ctx || {};
    var base = buyShown(file, 'tape', ctx), t = file && file.tape_shelf;
    if ((ctx.soldThisRestock || 0) < tapeShelf(file, ctx)) return base;
    return Math.max(base + 1, Math.round(base * num(t && t.back_room_mult, 2)));
  }

  /* ---- TRADE GOODS (rule 266(a)): Battle Brothers' rule. A good is cheap where it is made and the maker buys it back
     for little; anywhere else it costs half again and sells at a premium. The place's size and the standing move the
     base (small 0.95, medium 1.02, large 1.10; up to 0.15 off buying and onto selling at Allied); the town's card
     multiplies after.  ctx: {place, tier, buyMult, sellMult, relBase (0 to 0.15)} */
  function tradeGood(file, id) {
    var list = file && file.trade && file.trade.goods; if (!list) return null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function madeHere(file, id, place) {
    var g = tradeGood(file, id); return !!(g && place && (g.made_by || []).indexOf(place) >= 0);
  }
  function makes(file, place) {
    var list = (file && file.trade && file.trade.goods) || [];
    return list.filter(function (g) { return (g.made_by || []).indexOf(place) >= 0; }).map(function (g) { return g.id; });
  }
  function tradeSides(file, id, ctx) {
    var T = file.trade, m = madeHere(file, id, ctx.place) ? T.made_here.value : T.not_made.value;
    return m;
  }
  /* the swing (rule 528(b), below) on this good at this town today: 1 when the caller hands no day (the calm price) */
  function swingMult(file, id, ctx) { return (ctx && typeof ctx.day === 'number' && isFinite(ctx.day)) ? tradeSwing(file, id, ctx).mult : 1; }
  function tradeBuy(file, id, ctx) {
    var g = tradeGood(file, id); if (!g) return null;
    ctx = ctx || {};
    var v = g.worth * (townMult(file, ctx) - (ctx.relBase || 0)) * tradeSides(file, id, ctx).buy * (ctx.buyMult || 1) * swingMult(file, id, ctx);
    return Math.max(num(file.buy_floor, 1), Math.round(v));
  }
  /* what one unit brings, whole batteries, never as much as the same stall charges for it */
  function tradeSell(file, id, ctx) {
    var g = tradeGood(file, id); if (!g) return null;
    ctx = ctx || {};
    var v = g.worth * (townMult(file, ctx) + (ctx.relBase || 0)) * tradeSides(file, id, ctx).sell * (ctx.sellMult || 1) * swingMult(file, id, ctx);
    /* rule 265(b): a stall pays less, never nothing (trade.sold_floor, 1); where the stall's own price is the floor too, it pays
       back exactly what it charges, so a buy and a sell at one stall can never make a battery */
    return Math.max(num(file.trade.sold_floor, 0), Math.min(Math.floor(v + 1e-9), tradeBuy(file, id, ctx) - 1));
  }
  /* ECONOMY [trade goods carried] (rule 425(b), 266(a)): one unit of a good as the piece that rides in the stash, one slot
     (trade.slot), Battle Brothers' one item a good. ctx: {place, paid, day}. The words are the file's (draft:true, WORDS) */
  function tradeItem(file, id, ctx) {
    var g = tradeGood(file, id); if (!g) return null;
    ctx = ctx || {};
    var nm = String(g.name || id).toLowerCase();
    return { id: 'trade_' + id, trade: id, kind: 'trade', name: (g.unit || 'a sack') + ' of ' + nm, icon: g.icon || null,
             from: ctx.place || null, paid: ctx.paid != null ? ctx.paid : null, day: ctx.day != null ? ctx.day : null, keep: true,
             nums: 'TRADE GOOD. ' + (g.what || nm).toUpperCase() + '. MADE BY THE ' + String((g.made_by || [])[0] || '').toUpperCase(),
             draft: true };
  }
  /* how many of its own good a maker's stall holds each restock (none of a good it does not make: that is carried in) */
  function tradeStock(file, id, ctx) {
    ctx = ctx || {};
    if (!madeHere(file, id, ctx.place)) return 0;
    var s = file.trade.stock.value, n = s[ctx.tier] != null ? s[ctx.tier] : s.camp;
    /* rule 528(b): the maker's own batch is small while its good is short and big in a glut (trade.swing.stock) */
    var W = swingOf(file), sw = (W && typeof ctx.day === 'number') ? tradeSwing(file, id, ctx) : null, rolled = sw && sw.roll ? sw.roll.id : null;
    var sm = (rolled && W.stock && W.stock.value && W.stock.value[rolled]) || 1;
    return Math.max(1, Math.round(n * (ctx.stockMult > 0 ? ctx.stockMult : 1) * sm)) + Math.max(0, ctx.more | 0);   /* STAFF 4 12/1: ctx.more, Battle Brothers' Trader: one more of each good a place makes (bb_all/1975) */
  }

  /* ---- THE CRAFTSMAN'S PRICE (rule 277(b)): a smith or armourer mends a piece without his tape: the tape that much damage
     takes at this town's stall (one roll for every 15 points, Battle Brothers') plus his hands, the town's size and buy knob
     on it; at least the floor a piece. ctx: {tier, buyMult}; missing: durability points the piece lacks */
  function mendPrice(file, missing, ctx) {
    var m = file && file.mend; if (!m || !(missing > 0)) return 0;
    ctx = ctx || {};
    var rolls = missing / num(m.durability_per_roll, 15);
    var tape = rolls * num(file.goods.tape.buy, 1) * townMult(file, ctx) * (ctx.buyMult || 1);
    var price = Math.max(num(m.min_a_piece, 1), Math.round(tape * (1 + num(m.hands, 1))));
    /* ECONOMY THREE 11/26 (rule 480(b): a player never sees a number that feels wrong): a mend never costs more than the same
       piece new at this stall (ctx.worth). Measured: 3 of 204 pieces (a cultist hood, a headscarf, a leather headband) cost 1 to 2
       AA more to mend from broken than to buy */
    if (ctx.worth > 0) price = Math.max(1, Math.min(price, Math.round(ctx.worth)));
    return price;
  }

  /* ---------------------------------------------------------------------------
     THE STALL'S DAY (ECONOMY THREE 11/27, VAMILY rule 485(b): 'the city's money moves whether he is there or not, and he can see it:
     stalls open, sell out and close... prices move with what is scarce'). records/BOHEMIA_ECONOMY_THREE_THE_RUNNING_CITY_11_27_26.md.
     A stall puts out a day's stock at first light (the_day.stock, by the place's size) and the town's own people buy it down while it
     is open, faster where the town is short (ctx.need, the town's card) and by the day's own luck (seeded by place and day, so one
     town's rice is gone by noon and the next one's lasts to dusk). What he bought this visit comes off it too. The price climbs as
     the shelf empties (the last unit at 1 + climb times the dawn price). Shut at night (the_day.open). Tape is not on it: tape keeps
     its own shelf and back room (rule 271). Returns null where the good has no day (the stall then sells as before).
       ctx: { tier, min (the map's minute of the day), day, seed (the place's name), need, bought (units he bought this visit),
              stockMult (the town's card: what it has out, Battle Brothers' items available) }
     --------------------------------------------------------------------------- */
  function seedOf(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }
  function theDay(file, good, ctx) {
    var D = file && file.the_day; ctx = ctx || {};
    if (!D || typeof ctx.min !== 'number' || !isFinite(ctx.min)) return null;
    var st = D.stock && D.stock.value && D.stock.value[good]; if (!st) return null;
    var full = +st[ctx.tier || 'town'] || +st.town || 0; if (!(full > 0)) return null;
    if (ctx.stockMult > 0 && ctx.stockMult !== 1) full = Math.max(1, Math.round(full * ctx.stockMult));   /* the town's card: Battle Brothers' 'items available' (Raided -50%, Good Harvest +100% food) */
    var hours = (D.open && D.open.value) || [360, 1200], m = ((ctx.min % 1440) + 1440) % 1440;
    var open = m >= hours[0] && m < hours[1];
    /* ECONOMY FOUR __THE_VALLEY_AT_THE_STALL__: a caravan that got in while the stall was open put the shelf back to its dawn count,
       so the town buys it down from the hour it came in (ctx.restockMin, the minute of today it arrived) */
    var from = hours[0], rs = typeof ctx.restockMin === 'number' && isFinite(ctx.restockMin) ? ctx.restockMin : null;
    if (rs != null && rs > hours[0] && rs <= m && rs < hours[1]) from = rs;
    var f = Math.max(0, Math.min(1, (m - from) / Math.max(1, hours[1] - hours[0])));
    var luck = 1 + num(D.spread, 0) * (seedOf(String(ctx.seed || '') + ':' + good + ':' + (ctx.day | 0)) * 2 - 1);
    var LC = D.left_at_close, lc = (LC && LC.by_good && typeof LC.by_good[good] === 'number') ? LC.by_good[good] : num(LC, 0.25);   /* rule 602: a good may keep more at dusk (meds 0.4) */
    var burn = full * (1 - lc) * f * luck * (ctx.need > 0 ? ctx.need : 1);
    var left = Math.max(0, Math.round(full - burn - (ctx.bought | 0)));
    var climb = 1 + num(D.climb, 1) * (1 - left / full);
    return { open: open, full: full, left: left, climb: climb, gone: left <= 0, restocked: from !== hours[0] };
  }

  /* ---------------------------------------------------------------------------
     THE VALLEY AT THE STALL (ECONOMY FOUR 11/27, VAMILY rule 485(b): 'prices move with what is scarce'; the handoff's job 1: the
     map's trading hub and the stall's day are one story). records/BOHEMIA_ECONOMY_FOUR_THE_VALLEY_AT_THE_STALL_11_27_26.md.
     The valley keeps one ledger of what it has left (engine/bohemia_economy.js: days of food, water and meds for everybody in it,
     eaten down every night); the map hands the town those days and whether a caravan comes to it. A town OFF the caravan roads feels
     the whole of the valley running down (dearer, and less on the shelf: Battle Brothers' Ambushed Trade Routes, at the bottom a
     raided town's half); a town ON a road feels a quarter of it and the convoy's Well Supplied card (Battle Brothers 2199: -10%
     buying and selling, +15% items). Calm at 30 days of supply or more (the ledger's own price is flat there).
       valley: { days: {food, water, meds: days of supply left in the valley}, road: a caravan is sent to this town }
     Returns { need, shelf, down, days, road } (need and shelf multiply the town's own card), or null where the good has no
     reading (rounds: the valley keeps no ledger of them; rule 478 keeps them scarce on their own shelf).
     --------------------------------------------------------------------------- */
  function valleyCard(file, good, valley) {
    var V = file && file.the_valley; if (!V || !valley || !valley.days) return null;
    var reads = V.reads && V.reads.value && V.reads.value[good]; if (!reads || !reads.length) return null;
    var d = Infinity;
    for (var i = 0; i < reads.length; i++) { var x = valley.days[reads[i]]; if (typeof x === 'number' && isFinite(x)) d = Math.min(d, Math.max(0, x)); }
    if (!isFinite(d)) return null;
    var calm = num(V.calm_days, 30), down = Math.max(0, Math.min(1, (calm - d) / Math.max(1, calm)));
    var road = !!valley.road, keeps = road ? num(V.road_keeps, 0.25) : 1;
    var need = (1 + num(V.short_need_add, 1) * down * keeps) * (road ? num(V.road_need, 0.9) : 1);
    var shelf = (1 - num(V.short_shelf_cut, 0.5) * down * keeps) * (road ? num(V.road_items, 1.15) : 1);
    return { need: Math.round(need * 1000) / 1000, shelf: Math.round(shelf * 1000) / 1000, down: Math.round(down * 1000) / 1000, days: d, road: road };
  }
  /* the minute of today a caravan's arrival `agoMin` minutes before `min` falls on, or null if it came before first light
     (the night's arrival is the dawn's stock anyway) or the stall was shut when it came */
  function restockMin(file, min, agoMin) {
    var D = file && file.the_day; if (!D || typeof min !== 'number' || typeof agoMin !== 'number' || !(agoMin >= 0)) return null;
    var hours = (D.open && D.open.value) || [360, 1200], m = ((min % 1440) + 1440) % 1440, at = m - agoMin;
    return (at > hours[0] && at < hours[1] && at <= m) ? at : null;
  }

  /* ---- RULE 504(a) (ECONOMY SIX 12/1, Paolo 12/1: 'make it clear to the player that it takes a certain amount of time for... settlements
     to get new [stock]... you plan your route'): THE SHOPS' CLOCK, one place for it. Battle Brothers' Game Guide (bb_all/0827): 'Shops
     resupply every 3 days'; its Settlement buildings (bb_all/1763): the market 'usually refreshes every 3 days'; and each settlement keeps
     its own clock (scripts/entity/world/settlement.nut, the coordinator's read 12/1, rule 504(a)). Ours: file.shop_restock: every `days`,
     each place's clock offset by its own name, so the valley's towns do not all restock the same night and a round can be planned.
     Returns { period: the delivery number (the shelf's seed and what was bought from it), days, from: the day this delivery came,
     next: the day the next one comes, left: days until it, today: it came today }. day is the map's whole day (0 the first). */
  function shopClock(file, place, day) {
    var R = file && file.shop_restock, n = Math.max(1, num(R && R.days, 3) | 0), d = Math.max(0, Math.floor(+day || 0));
    var off = (R && R.own_clock && R.own_clock.value === false) ? 0 : Math.floor(seedOf('restock:' + String(place == null ? '' : place)) * n);
    var period = Math.floor((d + off) / n), from = period * n - off, next = from + n;
    return { period: period, days: n, from: Math.max(0, from), next: next, left: next - d, today: d > 0 && from === d };
  }

  /* ---- VAMILY rule 528(a) (UI NINE 12/6, Paolo 12/6 with his screenshot: 'these plus numbers should be red as fuck as long as you are
     not making the same amount you paid, or more... I don't want the +1, +4 profit; just show me red until it's really making a buck';
     'I bought the bottle of pharmacy stock for like 75' and the stall's SELL said +52 in green): A SALE READ AGAINST WHAT HE PAID, one
     arithmetic for every sell box (the stall's goods and gear, the smith's and the armourer's bag, the crew screen's best towns).
     gain = got - paid; GREEN only when the gain is a real buck, at least file.sell_green_at of what he paid (the one table's number,
     ECONOMY's to move); RED for a loss, even, or a thin gain. paid null: a piece he never paid for (a find off a fight, his first kit)
     makes its whole price, and the bar is the same share of what it is WORTH (worth, the piece's own price): his first pistol sold for
     3 is +3 and red, it is worth 40. A file with no number reads nothing green: the screens never guess a threshold. ---- */
  function sellRead(file, paid, got, worth) {
    var at = num(file && file.sell_green_at, NaN), p = paid == null || !(+paid >= 0) ? 0 : Math.round(+paid), g = Math.round(+got || 0) - p;
    var w = paid == null && +worth > 0 ? Math.round(+worth) : 0, basis = p > 0 ? p : w;
    var green = isFinite(at) && g > 0 && g >= at * basis;
    return { got: Math.round(+got || 0), paid: paid == null ? null : p, worth: w || null, gain: g, green: green, share: p > 0 ? +(g / p).toFixed(3) : null,
             word: (g > 0 ? '+' : g < 0 ? '-' : '') + Math.abs(g) };
  }

  /* ---------------------------------------------------------------------------
     RULE 528(b), PRICES SWING HARD (ECONOMY TEN 12/6; Paolo 12/6: 'fluctuate the price a lot more... if it's gonna be positive, it
     has to really feel great, instantly'). records/BOHEMIA_ECONOMY_TEN_PRICES_SWING_HARD_12_6_26.md. Every number is the file's
     (stall_prices.json trade.swing). A trade good's price at a town is moved by its causes, each a multiplier on BOTH sides:
       short / glut   the town's own roll for the good this period (seeded: the map's code, the place, the good, the period)
       robbed         a caravan bound here was robbed this period: one maker's goods (seeded per place; or ctx.robbed, makers the map saw)
       road_cut       the road to the good's maker is cut (ctx.cut: makers, the canon wars and FACTIONS' feuds, handed in by the map)
       season         the valley's year (ctx.season, else the map day's own)
     Only a good carried in from elsewhere feels a robbed caravan or a cut road. The product is clamped (swing.clamp).
     ctx: { place, day (the map's whole day: no day, no swing), code (the map's seed), cut: [maker], robbed: [maker], season }
     --------------------------------------------------------------------------- */
  function swingOf(file) { return file && file.trade && file.trade.swing; }
  /* the swing's dice: the name's hash, then mixed (murmur3's finalizer), so the next period's roll is a fresh roll: the plain hash of two
     names that differ only in the last digit lands close together, and a town kept the same price for weeks (measured: 15 of 156
     town-goods moved from day 0 to day 1, against about 39 a 4-day period should) */
  function roll(str) { var h = Math.floor(seedOf(str) * 4294967296) >>> 0; h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function tradeSeason(file, day, given) {
    var S = swingOf(file); S = S && S.season; if (!S) return null;
    var order = (S.order && S.order.value) || ['winter', 'spring', 'summer', 'fall'];
    if (given && order.indexOf(given) >= 0) return given;
    var n = Math.max(1, num(S.days, 90)), at = Math.max(0, order.indexOf((S.start && S.start.value) || order[0]));
    return order[(at + Math.floor(Math.max(0, +day || 0) / n)) % order.length];
  }
  function swingPeriod(W, key, day) {
    var P = Math.max(1, num(W.period_days, 4) | 0), off = Math.floor(roll('swing-clock:' + key) * P);
    return Math.floor((Math.max(0, Math.floor(+day || 0)) + off) / P);
  }
  function makersOf(g) { return (g && g.made_by) || []; }
  function tradeSwing(file, id, ctx) {
    var W = swingOf(file), g = tradeGood(file, id); ctx = ctx || {};
    var out = { mult: 1, roll: null, causes: [], top: null, season: null };
    if (!W || !g || typeof ctx.day !== 'number' || !isFinite(ctx.day)) return out;
    var code = String(ctx.code == null ? '' : ctx.code), place = String(ctx.place == null ? '' : ctx.place), here = madeHere(file, id, ctx.place);
    /* short or glut: the town's own roll for this good this period */
    var per = swingPeriod(W, place + ':' + id, ctx.day), r = roll(code + ':swing:' + place + ':' + id + ':' + per);
    var so = num(W.short && W.short.odds, 0), go = num(W.glut && W.glut.odds, 0), span = function (row) { var v = (row && row.mult && row.mult.value) || [1, 1]; return v[0] + (v[1] - v[0]) * roll(code + ':swing-size:' + place + ':' + id + ':' + per); };
    if (r < so) out.roll = { id: 'short', mult: span(W.short) };
    else if (r < so + go) out.roll = { id: 'glut', mult: span(W.glut) };
    if (out.roll) out.causes.push({ id: out.roll.id, mult: out.roll.mult, maker: here });
    if (!here) {
      var mk = makersOf(g);
      /* the road to every maker of it is cut */
      var cut = (ctx.cut || []).map(String);
      if (mk.length && mk.every(function (m) { return cut.indexOf(String(m)) >= 0; })) out.causes.push({ id: 'road_cut', mult: num(W.road_cut && W.road_cut.mult, 2), maker: mk[0] });
      /* a caravan bound here robbed: the map's own sighting, else this place's roll this period (one maker's load) */
      var robbed = (ctx.robbed || []).map(String), rw = null;
      for (var i = 0; i < mk.length && !rw; i++) if (robbed.indexOf(String(mk[i])) >= 0) rw = mk[i];
      if (!rw && W.robbed) {
        var rp = swingPeriod(W, 'robbed:' + place, ctx.day);
        if (roll(code + ':robbed:' + place + ':' + rp) < num(W.robbed.odds, 0)) {
          var all = [];
          ((file.trade && file.trade.goods) || []).forEach(function (x) { makersOf(x).forEach(function (m) { if (all.indexOf(m) < 0 && m !== place) all.push(m); }); });
          all.sort();
          var who = all[Math.floor(roll(code + ':robbed-who:' + place + ':' + rp) * all.length)];
          if (mk.indexOf(who) >= 0) rw = who;
        }
      }
      if (rw) out.causes.push({ id: 'robbed', mult: num(W.robbed && W.robbed.mult, 1.5), maker: rw });
    }
    /* the season */
    var sea = tradeSeason(file, ctx.day, ctx.season), sg = W.season && W.season.goods && W.season.goods.value && W.season.goods.value[id];
    out.season = sea;
    if (sg && sea && sg[sea] != null && sg[sea] !== 1) out.causes.push({ id: 'season', mult: sg[sea], season: sea });
    var m = 1; out.causes.forEach(function (c) { m *= c.mult; });
    var cl = (W.clamp && W.clamp.value) || [0, Infinity];
    out.mult = Math.round(Math.max(cl[0], Math.min(cl[1], m)) * 1000) / 1000;
    out.causes.sort(function (a, b) { return Math.abs(Math.log(b.mult)) - Math.abs(Math.log(a.mult)); });
    out.top = out.causes[0] || null;
    return out;
  }
  /* how a move is said: 'doubled', 'went up by half', 'halved' (the file's own words, draft:true) */
  function tradeMoved(file, mult) {
    var W = swingOf(file), L = (W && W.moved && W.moved.value) || [];
    for (var i = 0; i < L.length; i++) if (mult >= L[i][0]) return L[i][1];
    return null;
  }
  function loud(file, mult) { var W = swingOf(file), v = (W && W.loud && W.loud.value) || [0.7, 1.4]; return mult <= v[0] || mult >= v[1]; }
  function cap1(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  /* WHY THE PRICE MOVED, as the stall says it: { text, tag, cause, mult, maker } for a loud move, else null.
     names: { town (the place as the map says it), maker(id) -> as the map says it } (optional) */
  function tradeWhy(file, id, ctx, names) {
    var g = tradeGood(file, id), W = swingOf(file); if (!g || !W) return null;
    var sw = tradeSwing(file, id, ctx); if (!sw.top || !loud(file, sw.mult)) return null;
    names = names || {};
    var c = sw.top, here = madeHere(file, id, ctx && ctx.place), key = c.id + ((c.id === 'short' || c.id === 'glut') && here ? '_maker' : '');
    var Wd = (W.words && W.words.value) || {}, t = Wd[key] || Wd[c.id] || '', moved = tradeMoved(file, sw.mult) || '';
    var maker = c.maker && c.maker !== true ? (names.maker ? names.maker(c.maker) : c.maker) : '';
    var good = g.say || String(g.name || id).toLowerCase(), town = names.town || (ctx && ctx.place) || '';
    var fill = function (s) { return String(s).replace(/\{good\}/g, good).replace(/\{town\}/g, town).replace(/\{maker\}/g, maker).replace(/\{moved\}/g, moved)
      .replace(/\{Season\}/g, cap1(c.season || sw.season)).replace(/\{SEASON\}/g, String(c.season || sw.season || '').toUpperCase()); };
    var tg = (W.tag && W.tag.value && W.tag.value[c.id]) || '';
    return { text: cap1(fill(t)), tag: (fill(tg) + ': ' + moved.replace(/^went /, '')).toUpperCase(), cause: c.id, mult: sw.mult, maker: c.maker === true ? null : (c.maker || null), season: c.season || null };
  }
  /* THE FEED'S NEWS (the map asks once a day): every loud move that started today at these towns, strongest first.
     towns: [{ name, tier, attached }]; ctx: { code, cutFor(name) -> [maker], robbedFor(name) -> [maker], season }
     each: { place, good, cause, maker, mult, made, now, was } (now and was: what the town pays for one today and on a calm
     day; for a glut or a good made there, what it charges) */
  function tradeSwingNews(file, towns, day, ctx) {
    ctx = ctx || {}; var list = (file && file.trade && file.trade.goods) || [], out = [], seasonSaid = {};
    (towns || []).forEach(function (t) {
      if (!t || !t.name) return;
      var base = { place: t.name, tier: t.tier, attached: t.attached | 0, code: ctx.code, season: ctx.season,
                   cut: ctx.cutFor ? ctx.cutFor(t.name) || [] : [], robbed: ctx.robbedFor ? ctx.robbedFor(t.name) || [] : [] };
      list.forEach(function (g) {
        var a = tradeWhy(file, g.id, Object.assign({}, base, { day: day })); if (!a) return;
        var b = day > 0 ? tradeWhy(file, g.id, Object.assign({}, base, { day: day - 1 })) : null;
        if (b && b.cause === a.cause && tradeMoved(file, b.mult) === tradeMoved(file, a.mult)) return;   /* not news: it was so yesterday */
        if (a.cause === 'season') { if (seasonSaid[g.id]) return; seasonSaid[g.id] = 1; }
        var made = madeHere(file, g.id, t.name), buySide = made || a.mult < 1, calm = Object.assign({}, base); delete calm.day;
        var nowCtx = Object.assign({}, base, { day: day });
        out.push({ place: t.name, good: g.id, say: g.say || String(g.name).toLowerCase(), cause: a.cause, maker: a.maker, season: a.season, mult: a.mult, made: made, text: a.text,
                   now: buySide ? tradeBuy(file, g.id, nowCtx) : tradeSell(file, g.id, nowCtx), was: buySide ? tradeBuy(file, g.id, calm) : tradeSell(file, g.id, calm),
                   sellNow: tradeSell(file, g.id, nowCtx) });
      });
    });
    out.sort(function (x, y) { return Math.abs(Math.log(y.mult)) - Math.abs(Math.log(x.mult)); });
    return out;
  }
  /* ---------------------------------------------------------------------------
     RULE 522, THE MEAT SELLS FRESH (ECONOMY TEN 12/6; Paolo 12/6: 'you have to sell it very quickly before it goes bad... maybe you
     have like a day'). Every number is the file's (stall_prices.json meat). THE CUT IS WORLD's (WORLD 27, carcass.json meat_stash:
     about 40 kilos, its own clock, TURNING its last hours): meatWorth prices a cut of kg kilos of a beast; meatPays is what a counter
     pays for it here: its share of the worth, the town's size on top, a hungry town more, half once it turns, nothing once gone.
     MYSTERY MEAT (kind 'mystery'): the stew vendors pay best, quietly; every other counter buys it at its own share (rule 659(f), 12/15);
     the Church refuses it.
     --------------------------------------------------------------------------- */
  function meatOf(file) { return file && file.meat; }
  function meatWorth(file, kind, kg) {
    var M = meatOf(file); if (!M) return null;
    kg = Math.max(0, +kg || 0);
    if (kind === 'mystery') return kg * num(M.mystery && M.mystery.per_kg, 0);
    var t = (M.per_kg && M.per_kg.value) || {};
    return kg * (t[kind] != null ? t[kind] : (t['default'] || 0));
  }
  /* ctx: { kg (the cut's), place, tier, attached, turning, gone, need (the town's food need card), buyer: 'stall' | 'bar' | 'stew' } */
  function meatPays(file, kind, ctx) {
    var M = meatOf(file); if (!M) return null;
    ctx = ctx || {};
    var place = String(ctx.place == null ? '' : ctx.place), worth = meatWorth(file, kind, ctx.kg);
    var stew = ((M.mystery && M.mystery.stew_vendors && M.mystery.stew_vendors.value) || []).indexOf(place) >= 0;
    var base = { worth: worth, pays: 0, refused: false, nobody: false, buyer: null, turning: !!ctx.turning };
    if (ctx.gone) return base;
    var share, need = 1;
    if (kind === 'mystery') {
      if (((M.mystery.refused_by && M.mystery.refused_by.value) || []).indexOf(place) >= 0) { base.refused = true; return base; }
      /* STORE FIVE 12/15 (VAMILY rule 659(f), Paolo: 'wtf is this convaluted stew pot requiremnet man'): fresh meat is food when the
         money is dead, so every town's counter buys it; the stew pot pays best (mystery.pays), any other counter its own share
         (mystery.stall_pays), a hungry town more, half once it turns. Only the Church refuses it (refused_by). 'nobody' never happens */
      base.buyer = stew ? 'stew' : 'stall'; share = stew ? num(M.mystery.pays, 0.35) : num(M.mystery.stall_pays, 0.2);
      need = Math.max(1, Math.min(num(M.hungry_most, 2), +ctx.need || 1));
    } else {
      base.buyer = ctx.buyer || (stew ? 'stew' : 'stall');
      share = ((M.buyers && M.buyers.value) || {})[base.buyer]; if (share == null) share = num(file.sell_share, 0.5);
      need = Math.max(1, Math.min(num(M.hungry_most, 2), +ctx.need || 1));
    }
    base.pays = Math.max(1, Math.round(worth * share * townMult(file, ctx) * need * (ctx.turning ? num(M.turning_pays, 0.5) : 1)));
    return base;
  }

  var API = { sellRead: sellRead, shopClock: shopClock, mendPrice: mendPrice,
              tradeSwing: tradeSwing, tradeSeason: tradeSeason, tradeMoved: tradeMoved, tradeWhy: tradeWhy, tradeSwingNews: tradeSwingNews,
              meatWorth: meatWorth, meatPays: meatPays,
              theDay: theDay, valleyCard: valleyCard, restockMin: restockMin, buyEach: buyEach, buyShown: buyShown, sellEach: sellEach, sellEachAt: sellEachAt, pays: pays,
              handful: handful, line: line, needUnits: needUnits, needAt: needAt, warns: warns, cutOf: cutOf, sizeOf: sizeOf, townMult: townMult, shopMult: shopMult, gearBuy: gearBuy,
              tapeShelf: tapeShelf, tapePrice: tapePrice,
              tradeGood: tradeGood, madeHere: madeHere, makes: makes, tradeBuy: tradeBuy, tradeSell: tradeSell, tradeStock: tradeStock,
              tradeItem: tradeItem };
  if (HASREQ) module.exports = API;
  if (typeof window !== 'undefined') window.BohemiaStallPrices = API;
})(this);
