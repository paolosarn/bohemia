/* ==== __THE_FIELD_DRESSING_KIT__ (HARVEST TWO 12/15/26; VAMILY rule 654 with (e), ask rows 1197 and 1199; builds on rule 648) ====
   PAOLO 12/15: 'very early in the game you should be able to get a meat harvesting kit you know type shit some real research on what a
   rudimentary meat harvesting kit should be'; 'and remember we are in an economic apolcolypse'.
   THE KIT, and nothing else: what a field dressing kit is in this valley (records/target/bb/field_kit.json: its pieces and what each
   really does, researched in records/BOHEMIA_HARVEST_TWO_THE_KIT_AND_THE_HOURS_12_15_26.md), where it comes from and how it wears.
   Nobody sells a neat hunting kit off a shelf after the dollar died (rule 654(e)): the stall's keeper has, some deliveries, a ROLL somebody
   scrounged together (a kitchen knife, a stone, a bedsheet cut into game bags, dish gloves, baling twine, all rolled in an old drop
   cloth), priced in batteries and not always in stock; a man whose trade is butchering or hunting walks in with his OWN roll on his
   belt (Battle Brothers' backgrounds bring their own gear); a real gut hook or a hacksaw for a bone saw is a FIND off a dead man, never a
   shelf item. Every kit WEARS: the edge dulls with the kilos it cuts and the stone hones it back (the stone wears too); the cloth, the
   bags and the gloves wear with the meat they carry until the roll falls apart.
   Pure: no storage, no page. The end screen's harvest (slices/BOHEMIA_SPOILS_SCREEN.html __THE_HARVEST__) reads the company's kits through
   it, engine/bohemia_harvest.js prices the hours with them, the stall (slices/bohemia_kit_stall.js) asks it for the delivery's roll, the
   map's carcass (slices/bohemia_carcass.js __THE_HARVEST__) writes the wear with the fight (rule 646). Node can require it (the gate).
   [bb Battle Brothers: Tools and Supplies are bought at a Marketplace ('Large settlements have higher availability'), looted after
    battle, and used up a point for every 15 points of durability mended (bb_all/2014_Tools and Supplies.txt); a background brings its
    own gear. Ours: the kit is a thing in the bag (one slot, a roll) or on the man who brought it, it wears with use, and the stall has
    one only some deliveries.]
   [analog horror: a knife from somebody's kitchen drawer and a bedsheet with a faded flower print, doing a job they were never for.] ==== */
(function (root) {
  'use strict';
  function V(D, path, dflt) { var o = D; String(path).split('.').forEach(function (k) { o = o == null ? undefined : o[k]; }); if (o && typeof o === 'object' && 'value' in o && !Array.isArray(o)) o = o.value; return o == null ? dflt : o; }
  function hash(s) { var h = 2166136261 >>> 0; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function dice(seed) { var x = (seed >>> 0) || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* a man's trade, read off his background (the hall's background id or its name): 'skilled' (he dresses game for a living), 'handy' (he
     has killed and cut up an animal: a farmhand at the hog, a shepherd at the lamb), else 'green' */
  function tradeOf(F, bg) {
    var b = String(bg || '').toLowerCase().replace(/[^a-z]+/g, '_');
    if (!b) return 'green';
    var sk = V(F, 'trade.skilled', []), hd = V(F, 'trade.handy', []);
    if (sk.some(function (t) { return b.indexOf(t) >= 0; })) return 'skilled';
    if (hd.some(function (t) { return b.indexOf(t) >= 0; })) return 'handy';
    return 'green';
  }
  /* the pieces of a kit, each a row of the file: { id, name, does } */
  function piece(F, id) { var P = V(F, 'pieces', {}) || {}; var r = P[id]; return r ? Object.assign({ id: id }, r) : null; }
  /* a new roll off the stall (or a man's own): the bag item the stash carries; one slot */
  function newKit(F, kind, ctx) {
    ctx = ctx || {};
    var K = V(F, 'kits.' + kind, null) || V(F, 'kits.roll', {}), r = dice(hash(String(ctx.seed || kind) + ':' + kind));
    var pieces = (K.pieces || []).slice();
    (K.maybe || []).forEach(function (m) { if (r() < (+m.odds || 0)) pieces.push(m.id); });
    var e = K.edge || [70, 85], edge = Array.isArray(e) ? Math.round(e[0] + r() * (e[1] - e[0])) : +e;
    return { id: 'field_kit', kind: 'kit', kit: kind, name: String(K.name || 'a field dressing roll'), icon: V(F, 'icon', 'market_icons/k_field_kit.png'), base: +K.worth || 60,
      pieces: pieces, edge: clamp(edge, 0, 100), stone: pieces.indexOf('stone') >= 0 ? V(F, 'wear.stone_hones', 40) : 0, cond: 100,
      uid: 'kit' + hash(String(ctx.seed || '') + ':' + kind + ':' + (ctx.at || 0)).toString(36), from: ctx.place || null, paid: ctx.paid != null ? ctx.paid : null,
      day: ctx.day != null ? ctx.day : null, keep: true, draft: true };
  }
  /* a single find (a gut hook, a hacksaw): its own small item in the bag; the harvest pools it with the rolls */
  function findItem(F, id, ctx) {
    var p = piece(F, id); if (!p) return null; ctx = ctx || {};
    return { id: 'kit_' + id, kind: 'kit', kit: 'find', name: String(p.name || id), icon: 'harvest_kit/' + id + '.png', base: +p.worth || 60, pieces: [id], edge: 90, stone: 0, cond: 100,
      uid: 'kit' + hash(String(ctx.seed || '') + ':' + id).toString(36), from: ctx.from || 'a find', keep: true, draft: true };
  }
  /* a tradesman's own roll: a butcher or a hunter walks in with it on his belt (rule 654(b)); seeded by his name so it is always the same
     roll; its wear lives in the company's own record (store.own[name]) once it has cut anything */
  function ownKit(F, man, store) {
    if (!man || !man.name || man.dead) return null;
    var bg = String(man.background || man.bg || man.backgroundId || '').toLowerCase(), t = tradeOf(F, bg), O = V(F, 'own', {}) || {};
    var kind = null; Object.keys(O).forEach(function (k) { if (!kind && k !== '_about' && k !== 'skilled' && k !== 'handy' && bg.indexOf(k) >= 0) kind = O[k]; });
    if (!kind) kind = O[t] || null; if (!kind) return null;
    var it = newKit(F, kind, { seed: 'own:' + man.name });
    var w = store && store.own && store.own[man.name];
    if (w) { if (w.gone) return null; it.edge = w.edge != null ? w.edge : it.edge; it.stone = w.stone != null ? w.stone : it.stone; it.cond = w.cond != null ? w.cond : it.cond; }
    it.own = man.name; it.uid = 'own:' + man.name; it.name = String(V(F, 'words.own_name', "{name}'s own roll")).replace('{name}', man.name);
    return it;
  }
  /* every kit the company has to work with: the rolls and finds in the bag, then each tradesman's own */
  function kitsOf(F, bag, crew, store) {
    var out = [];
    (bag || []).forEach(function (it, i) { if (it && it.kind === 'kit') out.push(Object.assign({}, it, { src: 'bag', at: i })); });
    (crew || []).forEach(function (m) { if (!m || m.dead || m.down) return; var k = ownKit(F, m, store); if (k) { k.src = 'man'; out.push(k); } });
    return out;
  }
  /* what the company's kits can do, pooled: how many hands work at a kit's speed (each roll with a blade equips two: one on the knife,
     one holding the leg and pulling the hide with the gloves and the twine), the best edge on them, what the pieces give */
  function tools(F, kits) {
    var has = {}, hands = 0, edges = [], per = V(F, 'hands_a_kit', 2);
    (kits || []).forEach(function (k) {
      (k.pieces || []).forEach(function (p) { has[p] = (has[p] | 0) + 1; });
      if ((k.pieces || []).indexOf('knife') >= 0 && (k.cond == null || k.cond > 0)) { hands += per; for (var i = 0; i < per; i++) edges.push(k.edge == null ? 80 : k.edge); }
    });
    edges.sort(function (a, b) { return b - a; });
    return { has: has, hands: hands, edges: edges, any: hands > 0, n: (kits || []).length };
  }
  /* the wear of one kit after a harvest: its share of the kilos cut. A stone hones the edge back whenever it drops under hone_below (a
     few minutes and one hone off the stone); without one the edge only goes down. The cloth, the bags and the gloves wear with the meat */
  function wear(F, kit, kg) {
    kg = Math.max(0, +kg || 0);
    var k = { edge: kit.edge == null ? 80 : kit.edge, stone: kit.stone | 0, cond: kit.cond == null ? 100 : kit.cond, honed: 0, gone: false };
    var dull = V(F, 'wear.edge_a_kg', 0.08), below = V(F, 'wear.hone_below', 60), to = V(F, 'wear.hone_to', 90), step = 10, left = kg;
    while (left > 0) {
      var cut = Math.min(step, left); left -= cut;
      k.edge = Math.max(0, k.edge - cut * dull);
      if (k.edge < below && k.stone > 0 && (kit.pieces || []).indexOf('stone') >= 0) { k.edge = to; k.stone--; k.honed++; }
    }
    k.cond = Math.max(0, k.cond - kg * V(F, 'wear.cond_a_kg', 0.035));
    if (k.cond <= 0) k.gone = true;
    k.edge = Math.round(k.edge); k.cond = Math.round(k.cond * 10) / 10;
    return k;
  }
  /* the stall's roll this delivery: in stock or not, seeded by the place and the restock period (Battle Brothers' 3 days); a camp's
     stall has one less often than a town's; the price in batteries off the file, a town's buy knob on it */
  function stallOffer(F, ctx) {
    ctx = ctx || {};
    var tier = ctx.tier || 'town', odds = V(F, 'stall.odds', {})[tier], r = dice(hash(String(ctx.place || '') + ':kit:' + (ctx.period | 0)));
    if (odds == null) odds = V(F, 'stall.odds', {}).town || 0.5;
    var early = typeof ctx.day === 'number' && ctx.day < V(F, 'stall.first_days', 0) && tier !== 'camp';   /* very early (rule 654(a)): the first days every town has one */
    var inStock = (early || r() < odds) && !ctx.camp;
    var n = inStock ? Math.max(1, Math.round(V(F, 'stall.n', {})[tier] || 1)) : 0;
    var base = V(F, 'stall.price', 14), price = Math.max(1, Math.round(base * (ctx.buyMult > 0 ? ctx.buyMult : 1) * (0.85 + r() * 0.3)));
    var salt = r() < V(F, 'stall.salt_odds', 0.25);
    return { inStock: inStock, n: n, price: price, kind: 'roll', salt: salt, early: early };
  }
  /* a dead man's pockets: a gut hook or a hacksaw now and then (rule 654(e): a better piece is a find); seeded by the fight */
  function finds(F, men, seed) {
    var out = [], r = dice((seed >>> 0) ^ 0x51f1), odds = V(F, 'find.odds_a_man', 0.05), list = V(F, 'find.pieces', ['gut_hook', 'saw']);
    for (var i = 0; i < (men | 0); i++) if (r() < odds) out.push(list[Math.floor(r() * list.length) % list.length]);
    return out.slice(0, V(F, 'find.most', 1));
  }
  root.BohemiaFieldKit = { tradeOf: tradeOf, piece: piece, newKit: newKit, findItem: findItem, ownKit: ownKit, kitsOf: kitsOf, tools: tools, wear: wear,
    stallOffer: stallOffer, finds: finds, V: V, hash: hash };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaFieldKit;
})(typeof window !== 'undefined' ? window : this);
