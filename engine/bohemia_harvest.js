/* ==== __THE_HARVEST__ (HARVEST ONE 12/15/26; VAMILY rule 648, ask row 1184; builds on rules 388, 522 and 646) ====
   PAOLO 12/15: 'anytime you kill anything that's living maybe at the end screen like there's [loot] and there's camp and like maybe
   there could be like a harvest meat button... we have to show a little like harvesting meat some love real... if you just wanna
   harvest you don't wanna like open up the whole camp... make it awesome and don't give me ugly ass UI'.
   THE PLAN, and nothing else: a pure reading of a won fight's dead (the end screen's fight.spoils.bodies, or the shell's
   outcome.bodies) against records/target/bb/carcass.json (the meat, the hides, the sacks: the SAME math slices/bohemia_carcass.js
   takes a kill with, goodsOf / cutsOf, so the end screen shows exactly what the map will put in the bag) and
   records/target/bb/harvest.json (the real minutes, the hands, the dead men's choice). No storage, no page, no clock: the end screen
   (slices/BOHEMIA_SPOILS_SCREEN.html) shows it, the shell hands it to the map with the fight's end, the map's carcass takes it
   (__THE_HARVEST__ there), committed with the fight in one step (rule 646). Node can require it (the gate).
   [bb Battle Brothers: a slain beast drops its trophy by chance (a direwolf: an Unusually Large Wolf Pelt 35 in 100, an Adrenaline
    Gland 15, Strange Meat 16.5; bb_all/0629_Direwolf.txt) and the loot screen hands it over; ours: every kill gives its meat by its
    real weight and its hide by its size (carcass.json), and the harvest is its own press with its own minutes.]
   [analog horror: a camcorder left running by a lantern at night; nothing is shown that a hunter would not film.] ==== */
(function (root) {
  'use strict';
  function V(D, path, dflt) { var o = D; String(path).split('.').forEach(function (k) { o = o == null ? undefined : o[k]; }); if (o && typeof o === 'object' && 'value' in o && !Array.isArray(o)) o = o.value; return o == null ? dflt : o; }
  function hash(s) { var h = 2166136261 >>> 0; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function dice(seed) { var x = (seed >>> 0) || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; }
  /* the carcass's own readings (slices/bohemia_carcass.js kindRow, kindId, idOfFaction), over the same file */
  function kindRow(C, id) { var K = (C && C.kinds) || {}; return K[id] || K['default'] || { faction: 'beasts', label: 'BEAST', kg: 60 }; }
  function idOfFaction(C, f) { var B = (C && C.by_faction) || {}; return f && f !== '_about' ? B[f] || null : null; }
  function kindId(C, k) { return (C && C.kinds && C.kinds[k] && k !== '_about') ? k : (idOfFaction(C, k) || 'default'); }
  /* what counts as living and gives meat: a beast always; a fallen man unless the bestiary says he gives none (a child, a machine,
     the battery man, a ghost: carcass.json people.no_meat) */
  function sortDead(C, bodies) {
    var noMeat = V(C, 'people.no_meat', []) || [], by = {}, n = 0, men = 0, none = 0;
    (bodies || []).forEach(function (b) {
      if (!b || b.dead === false || b.fled) return;
      if (b.beast) { var id = kindId(C, b.kind); by[id] = (by[id] | 0) + 1; n++; }
      else if (b.machine || b.ghost || noMeat.indexOf(b.kind) >= 0) none++;
      else men++;
    });
    return { by: by, n: n, men: men, none: none };
  }
  /* the beasts' one kill, as the carcass makes it (fightHome: the heaviest kind names it; goodsOf: the meat by each kind's own share,
     the hides by the whole weight; cutsOf: forty-kilo cuts, three at most) */
  function beastGoods(C, by) {
    var kg = 0, meat = 0, top = null, topW = -1;
    Object.keys(by).forEach(function (id) { var r = kindRow(C, id), w = (r.kg || 60) * Math.max(1, by[id] | 0); kg += w;
      meat += w * (r.share > 0 ? +r.share : V(C, 'meat_share', 0.45)); if (w > topW) { topW = w; top = id; } });
    var kgR = V(C, 'hide.kg_a_roll', 0), most = Math.max(1, V(C, 'hide.most', 1) | 0);
    var hides = kgR > 0 ? Math.max(1, Math.min(most, Math.round(kg / kgR))) : Math.max(1, V(C, 'hide.rolls_a_kill', 1) | 0);
    var kgc = +V(C, 'meat_stash.kg_a_cut', 40) || 40, mostC = +V(C, 'meat_stash.most', 3) || 3, mk = Math.round(meat);
    var want = Math.max(1, Math.min(mostC, Math.round(mk / kgc))), cut = Math.min(kgc, Math.round(mk / want)), cuts = [];
    for (var i = 0; i < want; i++) cuts.push({ kg: cut });
    return { kg: kg, meatKg: mk, top: top, label: String(kindRow(C, top).label || 'beast').toLowerCase(), cuts: cuts, hides: hides, good: V(C, 'hide.good', 'hides') };
  }
  function peopleGoods(C, men) {
    var kg = Math.round(men * V(C, 'people.kg_a_man', 70) * V(C, 'people.meat_share', V(C, 'meat_share', 0.45)));
    var kgc = +V(C, 'people.stash.kg_a_cut', 40) || 40, most = +V(C, 'people.stash.most', 3) || 3;
    var want = Math.max(1, Math.min(most, Math.round(kg / kgc))), cut = Math.min(kgc, Math.round(kg / want)), sacks = [];
    for (var i = 0; i < want; i++) sacks.push({ kg: cut });
    return { kg: kg, sacks: sacks };
  }
  /* the real minutes: one pair of hands base + per_kg a kilo on each kill (at most cap_one), shared by the hands that work */
  function minutesOf(H, kgs, hands, mult, each) {
    var one = 0; kgs.forEach(function (kg) { one += each != null ? each : Math.min(V(H, 'minutes.cap_one', 240), V(H, 'minutes.base', 20) + V(H, 'minutes.per_kg', 0.5) * kg); });
    if (!(one > 0)) return 0;
    var h = Math.max(1, Math.min(V(H, 'minutes.most_hands', 4), hands | 0)), r = V(H, 'minutes.round', 5);
    var m = one / Math.pow(h, V(H, 'minutes.share_exp', 0.75)) * (mult > 0 ? mult : 1);
    return Math.max(V(H, 'minutes.least', 10), Math.round(m / r) * r);
  }
  /* who of his men will not touch the men (rule 388: some refuse), seeded by the fight so a reload asks the same men */
  function refusers(H, crew, seed, church) {
    var odds = church ? V(H, 'people.refuse_odds_church', 0.55) : V(H, 'people.refuse_odds', 0.3), r = dice(seed ^ 0x7a2b), up = (crew || []).filter(function (m) { return m && !m.dead && !m.main && !m.down && !m.beast && !m.dog && !m.staff; });
    var out = up.filter(function () { return r() < odds; }).map(function (m) { return m.name; });
    if (out.length && out.length >= up.length) out.pop();   /* somebody always does it (and YOU are always there) */
    return out;
  }
  /* the man who does the work and says the steps: a butcher or a hunter by trade or by name first, else the most practised man
     standing, never one down; YOU when nobody else stands */
  function harvester(crew, avoid) {
    avoid = avoid || [];
    var up = (crew || []).filter(function (m) { return m && !m.dead && !m.down && !m.beast && !m.dog && !m.staff && avoid.indexOf(m.name) < 0; });
    var trade = function (m) { return /butcher|hunter|poacher|cook|trapper/i.test(String(m.background || m.bg || '') + ' ' + String(m.name || '')); };
    var t = up.filter(function (m) { return !m.main && trade(m); })[0];
    if (t) return t;
    var o = up.filter(function (m) { return !m.main; }).sort(function (a, b) { return (b.level | 0) - (a.level | 0); })[0];
    return o || up.filter(function (m) { return m.main; })[0] || null;
  }
  /* THE PLAN. bodies: the fight's dead (spoils.bodies or outcome.bodies); C: carcass.json; H: harvest.json; ctx: { crew, room, mult,
     church, seed }. living: something died that gives meat; beasts / men: what each gives; minutes; refuse: who will not touch the men */
  function plan(bodies, C, H, ctx) {
    ctx = ctx || {};
    var s = sortDead(C, bodies), crew = ctx.crew || [], seed = ctx.seed != null ? ctx.seed : hash(JSON.stringify((bodies || []).map(function (b) { return b && [b.kind, b.dead, b.beast]; })));
    var hands = crew.filter(function (m) { return m && !m.dead && !m.down && !m.beast && !m.dog; }).length || 1;
    var out = { v: 1, living: s.n > 0 || s.men > 0, seed: seed, hands: hands, beasts: null, men: null, minutes: { beasts: 0, people: 0 }, refuse: [], by: null, who: null };
    if (s.n > 0) {
      var g = beastGoods(C, s.by), kgs = [];
      Object.keys(s.by).forEach(function (id) { for (var i = 0; i < s.by[id]; i++) kgs.push(kindRow(C, id).kg || 60); });
      out.beasts = { n: s.n, by: s.by, kg: g.kg, top: g.top, label: g.label, meatKg: g.meatKg, cuts: g.cuts, hides: g.hides, good: g.good };
      out.minutes.beasts = minutesOf(H, kgs, hands, ctx.mult, null);
    }
    if (s.men > 0) {
      var p = peopleGoods(C, s.men);
      out.refuse = refusers(H, crew, seed, !!ctx.church);
      var ph = Math.max(1, hands - out.refuse.length), pk = []; for (var j = 0; j < s.men; j++) pk.push(0);
      out.men = { n: s.men, kg: p.kg, sacks: p.sacks };
      out.minutes.people = minutesOf(H, pk, ph, ctx.mult, V(H, 'minutes.people_each', 40));
    }
    out.who = harvester(crew, []);
    out.whoPeople = harvester(crew, out.refuse);
    return out;
  }
  /* what fits: the cuts first, then the hides, then (when he said so) the sacks; the rest stays on the kill (the carcass's own rule) */
  function fit(P, room, people) {
    room = Math.max(0, room | 0);
    var r = { cuts: 0, hides: 0, sacks: 0, left: 0, slots: 0 };
    if (P.beasts) { r.cuts = Math.min(room, P.beasts.cuts.length); room -= r.cuts; r.hides = Math.min(room, P.beasts.hides); room -= r.hides;
      r.left += (P.beasts.cuts.length - r.cuts) + (P.beasts.hides - r.hides); }
    if (P.men && people) { r.sacks = Math.min(room, P.men.sacks.length); room -= r.sacks; r.left += P.men.sacks.length - r.sacks; }
    r.slots = r.cuts + r.hides + r.sacks;
    return r;
  }
  function minutes(P, people) { return (P && P.minutes ? (P.minutes.beasts | 0) + (people ? P.minutes.people | 0 : 0) : 0); }
  /* a sentence with slots, the words file's own (law 18: one whole line, never glued) */
  function fill(t, o) { return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (_, k) { return o && o[k] != null ? String(o[k]) : ''; }); }
  function count(W, n, one, many) { return n === 1 ? (W[one] || '') : fill(W[many] || '{n}', { n: n }); }
  root.BohemiaHarvest = { plan: plan, fit: fit, minutes: minutes, fill: fill, count: count, sortDead: sortDead, beastGoods: beastGoods, peopleGoods: peopleGoods, minutesOf: minutesOf, refusers: refusers, harvester: harvester, V: V, hash: hash };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaHarvest;
})(typeof window !== 'undefined' ? window : this);
