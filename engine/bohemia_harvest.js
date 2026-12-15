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
      /* HARVEST TWO (rule 655(f)): a harvest done properly gives every cut the meat makes (work.most_cuts at most), not the map's one-tap
         three; the bag's room decides what he carries, the rest stays on the kill */
      var kgc = +V(C, 'meat_stash.kg_a_cut', 40) || 40, mostW = V(H, 'work.most_cuts', 0) | 0;
      if (mostW > 0) { var wantW = Math.max(1, Math.min(mostW, Math.round(g.meatKg / kgc))); g.cuts = []; for (var q = 0; q < wantW; q++) g.cuts.push({ kg: Math.min(kgc, Math.round(g.meatKg / wantW)) }); }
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
  /* what fits: the cuts first, then the hides, then (when he said so) the sacks; the rest stays on the kill (the carcass's own rule).
     HARVEST TWO: P.take (the cuts he chose to take, never more than fit) and P.lost (what the dogs or a crew got) come off first */
  function fit(P, room, people) {
    room = Math.max(0, room | 0);
    var r = { cuts: 0, hides: 0, sacks: 0, left: 0, slots: 0, lost: 0, ate: 0 };
    if (P.beasts) {
      var W = P.work || null, want = W ? W.take : P.beasts.cuts.length, all = W ? W.all : P.beasts.cuts.length;
      r.lost = W && W.risk ? Math.min(want, W.risk.lost | 0) : 0; r.ate = W ? W.ate | 0 : 0;
      r.cuts = Math.min(room, Math.max(0, want - r.lost)); room -= r.cuts;
      var hides = W ? W.hides : P.beasts.hides; r.hides = Math.min(room, hides); room -= r.hides;
      r.left += (all - r.cuts - r.lost - r.ate) + (P.beasts.hides - r.hides); }
    if (P.men && people) { r.sacks = Math.min(room, P.men.sacks.length); room -= r.sacks; r.left += P.men.sacks.length - r.sacks; }
    r.left = Math.max(0, r.left);
    r.slots = r.cuts + r.hides + r.sacks;
    return r;
  }
  function minutes(P, people) { return (P && P.minutes ? (P.minutes.beasts | 0) + (people ? P.minutes.people | 0 : 0) : 0); }

  /* ==== __THE_HARVEST_TAKES_REAL_TIME__ (HARVEST TWO 12/15/26; VAMILY rule 655 with (f), ask rows 1198 to 1200; rule 654's kit) ====
     PAOLO 12/15: 'the timing of the meat harvesting should be dynamic very long for one person longer than what i seen but maybe if you
     have a squad of 12 its not as long... solo you have it 40 mins per person... might seem like it could take alooootttt longer
     please... and remember we are in an economic apolcolypse'; 'and also if your inventory is full it wont allow you to harvest or
     something maybe'.
     THE HOURS, from the research (records/BOHEMIA_HARVEST_TWO_THE_KIT_AND_THE_HOURS_12_15_26.md; the numbers in harvest.json work):
     one practised man takes a * kg^b minutes to bleed, gut, skin, quarter and bone a whole animal into bags; the open (bleed, gut,
     skin) is a share of it, the rest is paid by the meat he takes. Only so many can work one carcass (cap by its weight: a coyote one,
     a deer two, a bison six, a mammoth twelve), each more man helps less (crowd), the crew SPLITS over the carcasses and moves to the
     next when one is done (a small event simulation, never a formula that lets twelve men gut a coyote). A man's TRADE sets his pace
     (a butcher or hunter is practised, a farmhand handy, the rest green), the KIT sets it again (a man with a kit's blade at its edge,
     a man without one with whatever he carries, slower and wasting meat), a gut hook and a saw shorten the open. The men not on the
     knives keep WATCH. The heat eats the hours the meat waits; salt buys days; a long harvest in the open draws dogs by night and a
     crew or the vultures by day, and the watch decides whether they take a share. Pure: the end screen asks it each time he moves a
     choice; the map writes what it said, with the fight (rule 646). ==== */
  function workOf(H, k, dflt) { return V(H, 'work.' + k, dflt); }
  /* one practised man, a whole animal of kg live weight, into bags: minutes */
  function oneMan(H, kg) { return workOf(H, 'one.a', 13) * Math.pow(Math.max(1, kg), workOf(H, 'one.b', 0.6)); }
  function capOf(H, kg) { var t = workOf(H, 'cap', [[40, 1], [150, 2], [450, 3], [1000, 4], [2500, 6], [1e9, 12]]); for (var i = 0; i < t.length; i++) if (kg <= t[i][0]) return t[i][1]; return 12; }
  /* the kills one by one (the pack's coyotes each their own carcass), the meat each gives and the cuts the meat makes */
  function killsOf(C, by) {
    var out = [];
    Object.keys(by || {}).forEach(function (id) { var r = kindRow(C, id), sh = r.share > 0 ? +r.share : V(C, 'meat_share', 0.45);
      for (var i = 0; i < (by[id] | 0); i++) out.push({ id: id, kg: r.kg || 60, meat: (r.kg || 60) * sh }); });
    return out.sort(function (a, b) { return b.meat - a.meat; });
  }
  function rateOf(H, t) { return t === 'skilled' ? workOf(H, 'pace.skilled', 1) : t === 'handy' ? workOf(H, 'pace.handy', 0.75) : workOf(H, 'pace.green', 0.55); }
  /* the crew on the knives: their pace by trade and by the blade in their hands; the best first, the kits to the best */
  function handsOf(H, K, F, crew, tl) {
    var up = (crew || []).filter(function (m) { return m && !m.dead && !m.down && !m.beast && !m.dog && !m.staff; });
    var men = up.map(function (m) { var t = K && K.tradeOf && F ? K.tradeOf(F, m.background) : (/butcher|hunter|poacher/i.test(String(m.background || '')) ? 'skilled' : 'green');
      return { name: m.name, main: !!m.main, trade: t, pace: rateOf(H, t) }; });
    men.sort(function (a, b) { return b.pace - a.pace || (a.main ? 1 : 0) - (b.main ? 1 : 0); });
    var edges = (tl && tl.edges) || [], lo = workOf(H, 'kit.edge_lo', 0.6), glove = tl && tl.has && tl.has.gloves ? workOf(H, 'kit.gloves', 1.05) : 1;
    men.forEach(function (m, i) { if (i < edges.length) { m.kit = true; m.edge = edges[i]; m.rate = m.pace * (lo + (1 - lo) * edges[i] / 100) * glove; } else { m.kit = false; m.rate = m.pace * workOf(H, 'kit.none', 0.6); } });
    return men;
  }
  /* the crew split over the carcasses: each idle man goes where the most work is left per man already there, never past its cap; a
     carcass done frees its men to the next. Returns the minutes from the first cut to the last bag. */
  function schedule(H, jobs, men) {
    if (!jobs.length || !men.length) return { mins: 0, peak: 0, on: [] };
    var crowd = workOf(H, 'crowd', 0.85), t = 0, J = jobs.map(function (j) { return { left: j.work, cap: j.cap, on: [] }; }), idle = men.slice(), guard = 0, peak = 0;
    var rateJ = function (j) { var n = j.on.length; if (!n) return 0; var s = 0; j.on.forEach(function (m) { s += m.rate; }); return s * Math.pow(n, crowd - 1); };
    while (guard++ < 400) {
      /* the idle men, the best first, each to the carcass that needs him most */
      idle.sort(function (a, b) { return b.rate - a.rate; });
      var still = [];
      idle.forEach(function (m) { var best = null, bv = -1; J.forEach(function (j) { if (j.left <= 1e-6 || j.on.length >= j.cap) return; var v = j.left / (1 + j.on.length); if (v > bv) { bv = v; best = j; } });
        if (best) best.on.push(m); else still.push(m); });
      idle = still;
      var live = J.filter(function (j) { return j.left > 1e-6; }); if (!live.length) break;
      var busy = 0; live.forEach(function (j) { busy += j.on.length; }); peak = Math.max(peak, busy);
      var dt = Infinity; live.forEach(function (j) { var r = rateJ(j); if (r > 0) dt = Math.min(dt, j.left / r); });
      if (!isFinite(dt)) break;
      t += dt;
      live.forEach(function (j) { var r = rateJ(j); j.left -= r * dt; if (j.left <= 1e-6) { j.left = 0; idle = idle.concat(j.on); j.on = []; } });
    }
    return { mins: t, peak: peak };
  }
  function riskWord(p) { return p < 0.25 ? 'low' : p < 0.65 ? 'likely' : 'sure'; }
  /* THE WORK: how long, who, what keeps, what comes. ctx: { crew, on (men on the knives, else the default), take (cuts, else all that
     fit), room, kits (BohemiaFieldKit.kitsOf), K (BohemiaFieldKit), F (field_kit.json), night, mult, salt (sacks he carries), useSalt,
     eat, seed, people (the dead men's part too) } */
  function work(P, C, H, ctx) {
    ctx = ctx || {}; if (!P || !P.beasts) return null;
    var K = ctx.K || root.BohemiaFieldKit || null, F = ctx.F || null;
    var tl = K && K.tools ? K.tools(F, ctx.kits || []) : { has: {}, hands: 0, edges: [], any: false };
    var men = handsOf(H, K, F, ctx.crew || [], tl), able = men.length || 1;
    var kills = killsOf(C, P.beasts.by), whole = P.beasts.cuts.length, kgc = +V(C, 'meat_stash.kg_a_cut', 40) || 40;
    /* no game bags: what hits the dirt and the flies is cut away (rule 654(c): 'with no kit his men... waste more') */
    var all = tl.has && tl.has.bags ? whole : Math.max(1, Math.round(whole * workOf(H, 'keep.no_bags_yield', 0.8)));
    var room = ctx.room == null ? all : Math.max(0, ctx.room | 0);
    /* the salt: a sack salts so many cuts, and leaves the bag once used, so its slot is room again */
    var saltCuts = workOf(H, 'keep.salt_cuts_a_sack', 3), sacks = Math.max(0, ctx.salt | 0);
    var eat = ctx.eat ? 1 : 0, maxTake = Math.max(0, all - eat);
    var take0 = ctx.take == null ? Math.min(maxTake, room + (ctx.useSalt ? Math.min(sacks, Math.ceil(Math.min(maxTake, room + sacks) / saltCuts)) : 0)) : Math.max(0, Math.min(maxTake, ctx.take | 0));
    var usedSacks = ctx.useSalt && sacks > 0 ? Math.min(sacks, Math.ceil(take0 / saltCuts)) : 0;
    var roomEff = room + usedSacks, take = Math.min(take0, roomEff), work = take + eat;   /* the cut they eat is cut too */
    /* which carcasses are opened: the biggest first, until their meat makes the cuts he takes */
    var needKg = work * kgc, got = 0, jobs = [], openKg = 0, openShare = workOf(H, 'open_share', 0.45), hook = tl.has && tl.has.gut_hook ? workOf(H, 'kit.gut_hook', 0.85) : 1, sawOk = tl.has && tl.has.saw;
    kills.forEach(function (k) {
      if (got >= needKg && work > 0) return;
      if (work <= 0) return;
      var use = Math.min(k.meat, Math.max(0, needKg - got)); got += k.meat; openKg += k.kg;
      var frac = k.meat > 0 ? Math.min(1, use / k.meat) : 1;
      if (kills.length > 1 && k.meat < kgc) frac = 1;   /* a pack of small ones: every coyote is cut whole into the one bag */
      var one = oneMan(H, k.kg) * (sawOk && k.kg > workOf(H, 'kit.saw_over_kg', 150) ? workOf(H, 'kit.saw', 0.85) : 1);
      jobs.push({ id: k.id, kg: k.kg, frac: openShare + (1 - openShare) * frac, cap: capOf(H, k.kg), work: one * (openShare * hook + (1 - openShare) * frac) });
    });
    /* the men on the knives: what he chose, else every hand the carcasses can use, two kept on watch once the crew is five or more */
    var sumCap = 0; jobs.forEach(function (j) { sumCap += j.cap; });
    var dflt = Math.max(1, Math.min(able, Math.max(1, sumCap)));
    if (able >= workOf(H, 'watch.keep_from', 5) && able - dflt < workOf(H, 'watch.needed', 2)) dflt = Math.max(1, able - workOf(H, 'watch.needed', 2));
    var on = ctx.on == null ? dflt : Math.max(1, Math.min(able, ctx.on | 0));
    var crew = men.slice(0, on), S = schedule(H, jobs, crew);
    /* the edge: the kits' share of the kilos, honed back on the stone as they go (a few minutes a hone, spread over the crew) */
    var hones = 0, wears = [];
    var blades = Math.max(1, tl.hands / (V(F, 'hands_a_kit', 2) || 2)), cutKg = 0; jobs.forEach(function (j) { cutKg += j.kg * (j.frac == null ? 1 : j.frac); });
    (ctx.kits || []).forEach(function (k) { if (!K || !K.wear) return; var share = (k.pieces || []).indexOf('knife') >= 0 && work > 0 ? cutKg / blades : 0;   /* the live kilos opened, split over the blades: hair, grit and bone dull it */
      var w = K.wear(F, k, share); hones += w.honed; wears.push({ uid: k.uid, src: k.src, own: k.own || null, at: k.at, edge: w.edge, stone: w.stone, cond: w.cond, gone: w.gone, honed: w.honed }); });
    var r5 = V(H, 'minutes.round', 5), least = V(H, 'minutes.least', 10);
    var mins = S.mins * (ctx.mult > 0 ? ctx.mult : 1) + hones * workOf(H, 'kit.hone_min', 4) / Math.max(1, crew.length);
    mins = work > 0 ? Math.max(least, Math.round(mins / r5) * r5) : 0;
    /* what keeps: a day in game bags in the shade (carcass.json), less without bags, more hung in the air on the twine, less for every
       hour the meat waits in the heat (half the harvest on the average cut; the desert night a third of the day), salt for days */
    var keepH = +V(C, 'meat_stash.keep_h', 24) || 24, bags = tl.has && tl.has.bags, hang = tl.has && tl.has.twine;
    var heat = ctx.night ? workOf(H, 'keep.night_loss', 0.35) : workOf(H, 'keep.day_loss', 1);
    var waitH = mins / 60 / 2, keep = keepH * (bags ? 1 : workOf(H, 'keep.no_bags', 0.75)) + (hang ? workOf(H, 'keep.hang_h', 6) : 0) - waitH * heat;
    keep = Math.max(workOf(H, 'keep.least_h', 2), keep);
    var salted = Math.min(take, usedSacks * saltCuts), keeps = [];
    for (var i = 0; i < take; i++) keeps.push(Math.round((i < salted ? workOf(H, 'keep.salted_h', 120) : keep) * 60));
    /* the hides: only off the carcasses opened; none without a blade fit to skin (the kit's or a man's) */
    var kgR = V(C, 'hide.kg_a_roll', 0), mostH = Math.max(1, V(C, 'hide.most', 1) | 0);
    var hides = work <= 0 ? 0 : kgR > 0 ? Math.max(1, Math.min(mostH, Math.round(openKg / kgR))) : P.beasts.hides;
    hides = Math.min(hides, P.beasts.hides);
    /* the open ground: something comes, by the hours; the watch holds it or they take a share */
    var hrs = mins / 60, pHr = ctx.night ? workOf(H, 'risk.night', 0.09) : workOf(H, 'risk.day', 0.05), p = 1 - Math.pow(1 - pHr, hrs);
    var rd = dice((ctx.seed >>> 0) ^ 0x9e37), roll = rd(), kindR = rd(), watch = able - on, held = watch >= workOf(H, 'watch.needed', 2);
    var who = ctx.night ? 'dogs' : (kindR < workOf(H, 'risk.crew_by_day', 0.4) ? 'crew' : 'vultures');
    var visit = work > 0 && roll < p, lost = visit && !held ? Math.min(take, who === 'crew' ? workOf(H, 'risk.lost_crew', 2) : workOf(H, 'risk.lost_dogs', 1)) : 0;
    /* the share they eat on the spot: a meal for every man (a kilo each) off one cut, tonight's food; the rest of that cut stays */
    var nights = eat ? Math.min(able + 1, Math.floor(kgc / workOf(H, 'eat.kg_a_man', 1))) : 0;
    var tally = { skilled: 0, handy: 0, green: 0 }; crew.forEach(function (m) { tally[m.trade] = (tally[m.trade] | 0) + 1; });
    return { v: 2, mins: mins, on: on, able: able, watch: watch, dflt: dflt, most: Math.max(1, Math.min(able, sumCap || 1)), take: take, all: all, whole: whole, wasted: whole - all, maxTake: Math.min(maxTake, roomEff), room: room, roomEff: roomEff,
      eat: eat, ate: eat, nights: nights, hides: hides, kills: jobs.length, carcasses: kills.length, jobs: jobs.map(function (j) { return { id: j.id, kg: j.kg, cap: j.cap, work: Math.round(j.work) }; }),
      crew: crew.map(function (m) { return { name: m.name, main: m.main, trade: m.trade, kit: m.kit, edge: m.edge == null ? null : Math.round(m.edge) }; }),
      tally: tally, kitHands: tl.hands, kits: (ctx.kits || []).length, has: tl.has || {}, wears: wears, hones: hones,
      keepMin: Math.round(keep * 60), keeps: keeps, salted: salted, sacks: usedSacks, night: !!ctx.night,
      risk: { p: Math.round(p * 100) / 100, word: riskWord(p), who: who, visit: visit, held: visit && held, lost: lost, watch: watch } };
  }
  /* what one man alone, green and with no kit, would take for the same: the card's yardstick ('alone: 9 hours') */
  function alone(P, C, H, ctx) { var c = Object.assign({}, ctx || {}); var crew = (c.crew || []).filter(function (m) { return m && m.main; }); c.crew = crew.length ? crew : [{ name: 'YOU', main: true }]; c.on = 1; c.kits = []; c.useSalt = false; c.eat = false; var w = work(P, C, H, c); return w ? w.mins : 0; }
  /* a sentence with slots, the words file's own (law 18: one whole line, never glued) */
  function fill(t, o) { return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (_, k) { return o && o[k] != null ? String(o[k]) : ''; }); }
  function count(W, n, one, many) { return n === 1 ? (W[one] || '') : fill(W[many] || '{n}', { n: n }); }
  root.BohemiaHarvest = { plan: plan, fit: fit, minutes: minutes, fill: fill, count: count, sortDead: sortDead, beastGoods: beastGoods, peopleGoods: peopleGoods, minutesOf: minutesOf, refusers: refusers, harvester: harvester, V: V, hash: hash,
    work: work, alone: alone, schedule: schedule, oneMan: oneMan, capOf: capOf, killsOf: killsOf, handsOf: handsOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaHarvest;
})(typeof window !== 'undefined' ? window : this);
