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
     the battery man, a ghost: carcass.json people.no_meat). HARVEST THREE: each that gives none keeps its reason (people.no_meat_why:
     kids, machine, acid, ghost), so a mouth can say why when he asks */
  function whyOf(C, kind) { var W = V(C, 'people.no_meat_why', {}) || {}, out = null; Object.keys(W).forEach(function (k) { if (!out && k !== '_about' && Array.isArray(W[k]) && W[k].indexOf(kind) >= 0) out = k; }); return out || 'machine'; }
  function sortDead(C, bodies) {
    var noMeat = V(C, 'people.no_meat', []) || [], by = {}, n = 0, men = 0, none = 0, why = {};
    (bodies || []).forEach(function (b) {
      if (!b || b.dead === false || b.fled) return;
      if (b.beast) { var id = kindId(C, b.kind); by[id] = (by[id] | 0) + 1; n++; }
      else if (b.machine || b.ghost || noMeat.indexOf(b.kind) >= 0) { none++; var w = b.ghost ? 'ghost' : noMeat.indexOf(b.kind) >= 0 ? whyOf(C, b.kind) : 'machine'; why[w] = (why[w] | 0) + 1; }
      else men++;
    });
    return { by: by, n: n, men: men, none: none, why: why };
  }
  /* ==== __NO_FLAT_CAP__ (HARVEST THREE 12/15/26; VAMILY rule 655 with (b)(c)(f), ask row 1218) ====
     PAOLO 12/15: 'how come i can harvest some people but not all'. MEASURED on his late save (ten men down, BUILD 12/15 main): the sacks
     were cut at people.stash.most = 3 and a beast's cuts at meat_stash.most = 3, so ten men (245 kg) gave three 40 kg sacks (120 kg) and
     the rest went nowhere, unsaid; the tarp left on the map was taken off it too. NOW the meat makes as many bags as it needs, each
     about the cut's kilos, every kilo in one (never a flat three, never a 'most'); what he takes is set by the real limits only: the
     hours (each body more work, engine work below), the spoil clock (a body nobody reaches before the heat turns it is gone) and the
     bag's room; whatever is left is said, and stays where it lies. ==== */
  function cutsFor(kg, kgc) {
    kg = Math.max(0, Math.round(+kg || 0)); kgc = kgc > 0 ? +kgc : 40; if (!(kg > 0)) return [];
    var n = Math.max(1, Math.ceil(kg / kgc - 1e-9)), out = [], left = kg;
    for (var i = 0; i < n; i++) { var c = i === n - 1 ? left : Math.round(kg / n); out.push({ kg: c }); left -= c; }
    return out;
  }
  /* the beasts' one kill, as the carcass makes it (fightHome: the heaviest kind names it; goodsOf: the meat by each kind's own share,
     the hides by the whole weight; HARVEST THREE: as many cuts as the meat makes, each about the cut's kilos) */
  function beastGoods(C, by) {
    var kg = 0, meat = 0, top = null, topW = -1;
    Object.keys(by).forEach(function (id) { var r = kindRow(C, id), w = (r.kg || 60) * Math.max(1, by[id] | 0); kg += w;
      meat += w * (r.share > 0 ? +r.share : V(C, 'meat_share', 0.45)); if (w > topW) { topW = w; top = id; } });
    var kgR = V(C, 'hide.kg_a_roll', 0), most = Math.max(1, V(C, 'hide.most', 1) | 0);
    var hides = kgR > 0 ? Math.max(1, Math.min(most, Math.round(kg / kgR))) : Math.max(1, V(C, 'hide.rolls_a_kill', 1) | 0);
    var kgc = +V(C, 'meat_stash.kg_a_cut', 40) || 40, mk = Math.max(1, Math.round(meat)), cuts = cutsFor(mk, kgc);
    return { kg: kg, meatKg: mk, top: top, label: String(kindRow(C, top).label || 'beast').toLowerCase(), cuts: cuts, hides: hides, good: V(C, 'hide.good', 'hides') };
  }
  /* the dead men's meat: each man's own (his kilos times the meat share), bagged in sacks of about the sack's kilos, every kilo in one */
  function manKg(C) { return V(C, 'people.kg_a_man', 70) * V(C, 'people.meat_share', V(C, 'meat_share', 0.45)); }
  function peopleGoods(C, men) {
    var each = manKg(C), kg = Math.round(men * each), kgc = +V(C, 'people.stash.kg_a_cut', 40) || 40;
    return { kg: kg, each: each, sacks: cutsFor(kg, kgc) };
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
    var out = { v: 1, living: s.n > 0 || s.men > 0, seed: seed, hands: hands, beasts: null, men: null, none: s.none > 0 ? { n: s.none, why: s.why } : null, minutes: { beasts: 0, people: 0 }, refuse: [], by: null, who: null };
    if (s.n > 0) {
      var g = beastGoods(C, s.by), kgs = [];
      Object.keys(s.by).forEach(function (id) { for (var i = 0; i < s.by[id]; i++) kgs.push(kindRow(C, id).kg || 60); });
      /* HARVEST TWO (rule 655(f)) and THREE: a harvest done properly gives every cut the meat makes (beastGoods: no flat cap); the hours,
         the heat and the bag's room decide what he carries (work), the rest stays on the kill */
      out.beasts = { n: s.n, by: s.by, kg: g.kg, top: g.top, label: g.label, meatKg: g.meatKg, cuts: g.cuts, hides: g.hides, good: g.good };
      out.minutes.beasts = minutesOf(H, kgs, hands, ctx.mult, null);
    }
    if (s.men > 0) {
      var p = peopleGoods(C, s.men);
      out.refuse = refusers(H, crew, seed, !!ctx.church);
      var ph = Math.max(1, hands - out.refuse.length), pk = []; for (var j = 0; j < s.men; j++) pk.push(V(C, 'people.kg_a_man', 70));
      out.men = { n: s.men, kg: p.kg, each: p.each, sacks: p.sacks };
      /* HARVEST THREE: before the card, one man's whole body by the same hours as a beast of his weight (work() is the real number) */
      out.minutes.people = minutesOf(H, pk, ph, ctx.mult, null);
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
    /* HARVEST THREE: the sacks are the bodies he chose and reached (work), less what a crew walked off with; the rest of THEM is left
       where they lie (by room, by his call) or turned in the heat, each said (leftLine) */
    var Wm = P.work && P.work.people ? P.work : null;
    if (P.men && people) {
      var wantS = Wm ? Wm.themSacks : P.men.sacks.length, lostS = Wm && Wm.risk ? Math.min(wantS, Math.max(0, (Wm.risk.lost | 0) - r.lost)) : 0;
      r.lostSacks = lostS; r.sacks = Math.min(room, Math.max(0, wantS - lostS)); room -= r.sacks; r.left += wantS - lostS - r.sacks; }
    r.left = Math.max(0, r.left);
    r.slots = r.cuts + r.hides + r.sacks;
    return r;
  }
  function minutes(P, people) { if (P && P.work && P.work.v >= 3) return P.work.mins | 0; return (P && P.minutes ? (P.minutes.beasts | 0) + (people ? P.minutes.people | 0 : 0) : 0); }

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
  /* HARVEST THREE (rule 655(c)): THE SPOIL CLOCK. 'limit' is the minutes a body or a kill can lie unopened in the heat before it turns
     (harvest.json work.spoil, by day or night); one nobody has reached by then is gone (j.turned), and the men go where the work still
     pays. A man who will not touch the dead men (rule 388) works only the beasts. Each job keeps when its first knife went in. */
  function schedule(H, jobs, men, limit) {
    if (!jobs.length || !men.length) return { mins: 0, peak: 0, on: [], jobs: [] };
    var crowd = workOf(H, 'crowd', 0.85), t = 0, J = jobs.map(function (j) { return { left: j.work, cap: j.cap, on: [], people: !!j.people, start: null, turned: false, src: j }; }), idle = men.slice(), guard = 0, peak = 0;
    var rateJ = function (j) { var n = j.on.length; if (!n) return 0; var s = 0; j.on.forEach(function (m) { s += m.rate; }); return s * Math.pow(n, crowd - 1); };
    var lim = limit > 0 ? limit : Infinity;
    while (guard++ < 4000) {
      /* the heat: whatever nobody has opened by now has turned */
      J.forEach(function (j) { if (j.start == null && j.left > 1e-6 && t > lim + 1e-6) { j.turned = true; j.left = 0; } });
      /* the idle men, the best first, each to the carcass that needs him most */
      idle.sort(function (a, b) { return b.rate - a.rate; });
      var still = [];
      idle.forEach(function (m) { var best = null, bv = -1; J.forEach(function (j) { if (j.left <= 1e-6 || j.on.length >= j.cap || (j.people && m.refuse)) return; var v = j.left / (1 + j.on.length); if (v > bv) { bv = v; best = j; } });
        if (best) { best.on.push(m); if (best.start == null) best.start = t; } else still.push(m); });
      idle = still;
      var live = J.filter(function (j) { return j.left > 1e-6; }); if (!live.length) break;
      var busy = 0; live.forEach(function (j) { busy += j.on.length; }); peak = Math.max(peak, busy);
      var dt = Infinity; live.forEach(function (j) { var r = rateJ(j); if (r > 0) dt = Math.min(dt, j.left / r); });
      if (!isFinite(dt)) { if (isFinite(lim) && t <= lim) { t = lim + 1e-3; continue; } break; }   /* nobody can start what is left: it waits in the heat until it turns */
      t += dt;
      live.forEach(function (j) { var r = rateJ(j); j.left -= r * dt; if (j.left <= 1e-6) { j.left = 0; j.end = t; idle = idle.concat(j.on); j.on = []; } });
    }
    var tEnd = 0; J.forEach(function (j) { if (!j.turned && j.end != null) tEnd = Math.max(tEnd, j.end); });   /* the last bag tied, never the wait for a body that turned */
    return { mins: tEnd, peak: peak, jobs: J };
  }
  function riskWord(p) { return p < 0.25 ? 'low' : p < 0.65 ? 'likely' : 'sure'; }
  /* THE WORK: how long, who, what keeps, what comes. ctx: { crew, on (men on the knives, else the default), take (cuts, else all that
     fit), room, kits (BohemiaFieldKit.kitsOf), K (BohemiaFieldKit), F (field_kit.json), night, mult, salt (sacks he carries), useSalt,
     eat, seed, them (HARVEST THREE: the dead men he takes, else all that the limits allow; 0 leaves them), spoil (false: no heat, the
     card's 'alone' yardstick) }.
     HARVEST THREE (rule 655, ask row 1218): the dead men are worked like any carcass of a man's weight (one practised man about an hour
     and forty, two at most on one body, the crew split over them), the men who refuse keep watch; every body more is more hours; a body
     or a kill nobody reaches before the heat turns it is gone (schedule's limit); what he takes is set only by the hours, the heat and
     the bag's room, and each is counted so the card and the strip can say it in one line (left). */
  function work(P, C, H, ctx) {
    ctx = ctx || {}; if (!P || (!P.beasts && !P.men)) return null;
    var K = ctx.K || root.BohemiaFieldKit || null, F = ctx.F || null;
    var tl = K && K.tools ? K.tools(F, ctx.kits || []) : { has: {}, hands: 0, edges: [], any: false };
    var beasts = !!P.beasts, refuse = (P.refuse || []).slice(), crew0 = ctx.crew || [];
    /* the men's bodies alone: a man who will not touch them keeps watch (rule 388); with beasts too he works the beasts */
    var men = handsOf(H, K, F, beasts ? crew0 : crew0.filter(function (m) { return !m || refuse.indexOf(m.name) < 0; }), tl);
    men.forEach(function (m) { m.refuse = refuse.indexOf(m.name) >= 0; });
    var upAll = beasts ? men.length : handsOf(H, null, null, crew0, null).length, able = men.length || 1;
    if (!men.length) men = handsOf(H, K, F, [{ name: 'YOU', main: true }], tl);
    var kgc = +V(C, 'meat_stash.kg_a_cut', 40) || 40, bags = !!(tl.has && tl.has.bags);
    /* the beasts: every cut the meat makes; no game bags, a fifth cut away (rule 654(c)) */
    var kills = beasts ? killsOf(C, P.beasts.by) : [], whole = beasts ? P.beasts.cuts.length : 0;
    var all = !beasts ? 0 : bags ? whole : Math.max(1, Math.round(whole * workOf(H, 'keep.no_bags_yield', 0.8)));
    var room = ctx.room == null ? 1e6 : Math.max(0, ctx.room | 0);
    /* the salt: a sack salts so many cuts, and leaves the bag once used, so its slot is room again */
    var saltCuts = workOf(H, 'keep.salt_cuts_a_sack', 3), sacksSalt = Math.max(0, ctx.salt | 0);
    var eat = beasts && ctx.eat ? 1 : 0, maxTake = Math.max(0, all - eat);
    var take0 = ctx.take == null ? Math.min(maxTake, room + (ctx.useSalt ? Math.min(sacksSalt, Math.ceil(Math.min(maxTake, room + sacksSalt) / saltCuts)) : 0)) : Math.max(0, Math.min(maxTake, ctx.take | 0));
    var usedSacks = ctx.useSalt && sacksSalt > 0 ? Math.min(sacksSalt, Math.ceil(take0 / saltCuts)) : 0;
    var roomEff = room + usedSacks, take = Math.min(take0, roomEff), wk = take + eat;   /* the cut they eat is cut too */
    var chosenCut = ctx.take != null && (ctx.take | 0) < Math.min(maxTake, roomEff);
    /* which carcasses are opened: the biggest first, until their meat makes the cuts he takes */
    var needKg = wk * kgc, got = 0, jobs = [], openShare = workOf(H, 'open_share', 0.45), hook = tl.has && tl.has.gut_hook ? workOf(H, 'kit.gut_hook', 0.85) : 1, sawOk = tl.has && tl.has.saw;
    kills.forEach(function (k) {
      if (wk <= 0 || (got >= needKg && wk > 0)) return;
      var use = Math.min(k.meat, Math.max(0, needKg - got)); got += k.meat;
      var frac = k.meat > 0 ? Math.min(1, use / k.meat) : 1;
      if (kills.length > 1 && k.meat < kgc) { frac = 1; use = k.meat; }   /* a pack of small ones: every coyote is cut whole into the one bag */
      var one = oneMan(H, k.kg) * (sawOk && k.kg > workOf(H, 'kit.saw_over_kg', 150) ? workOf(H, 'kit.saw', 0.85) : 1);
      jobs.push({ id: k.id, kg: k.kg, use: use, frac: openShare + (1 - openShare) * frac, cap: capOf(H, k.kg), work: one * (openShare * hook + (1 - openShare) * frac) });
    });
    /* the hides: off the carcasses opened (planned, then as reached) */
    var kgR = V(C, 'hide.kg_a_roll', 0), mostH = Math.max(1, V(C, 'hide.most', 1) | 0);
    var hidesOf = function (kgOpen, any) { if (!any || !beasts) return 0; return Math.min(P.beasts.hides, kgR > 0 ? Math.max(1, Math.min(mostH, Math.round(kgOpen / kgR))) : P.beasts.hides); };
    var openPlan = 0; jobs.forEach(function (j) { openPlan += j.kg; });
    var hidesPlan = hidesOf(openPlan, wk > 0);
    /* THEM: the bodies he takes, each its own carcass; the sacks they make need room after the cuts and the hides */
    var people = !!P.men && ctx.them !== 0, mAll = P.men ? P.men.n | 0 : 0, each = P.men ? (+P.men.each || manKg(C)) : 0, kgcP = +V(C, 'people.stash.kg_a_cut', 40) || 40;
    var sacksOf = function (k) { return k > 0 ? cutsFor(Math.round(k * each), kgcP).length : 0; };
    var roomMen = Math.max(0, roomEff - take - hidesPlan), themRoom = 0;
    while (themRoom < mAll && sacksOf(themRoom + 1) <= roomMen) themRoom++;
    var themWant = !people ? 0 : ctx.them == null ? mAll : Math.max(0, Math.min(mAll, ctx.them | 0));
    var them0 = Math.min(themWant, themRoom), kgMan = V(C, 'people.kg_a_man', 70), manWork = oneMan(H, kgMan);
    for (var b = 0; b < them0; b++) jobs.push({ id: 'man', kg: kgMan, use: each, frac: 1, cap: capOf(H, kgMan), work: manWork, people: true });
    /* the men on the knives: what he chose, else every hand the carcasses can use, two kept on watch once the crew is five or more
       (the men who will not touch the dead men are already on watch) */
    var sumCap = 0; jobs.forEach(function (j) { sumCap += j.cap; });
    var dflt = Math.max(1, Math.min(able, Math.max(1, sumCap)));
    if (upAll >= workOf(H, 'watch.keep_from', 5) && upAll - dflt < workOf(H, 'watch.needed', 2)) dflt = Math.max(1, Math.min(able, upAll - workOf(H, 'watch.needed', 2)));
    var on = ctx.on == null ? dflt : Math.max(1, Math.min(able, ctx.on | 0));
    var crew = men.slice(0, on);
    /* the spoil clock: hours a body lies unopened in the heat before it turns, a desert night's cool stretching it */
    var heat = ctx.night ? workOf(H, 'keep.night_loss', 0.35) : workOf(H, 'keep.day_loss', 1);
    var limit = ctx.spoil === false ? 0 : workOf(H, 'spoil.open_h', 4) * 60 / Math.max(0.05, heat);
    var S = schedule(H, jobs, crew, limit);
    /* what the heat took: a kill or a body nobody reached in time */
    var turnedM = 0, plannedB = 0, reachedB = 0, openKg = 0, cutKg = 0;
    S.jobs.forEach(function (j) { var s = j.src; if (s.people) { if (j.turned) turnedM++; else cutKg += s.kg; return; }
      plannedB += s.use; if (!j.turned) { reachedB += s.use; openKg += s.kg; cutKg += s.kg * (s.frac == null ? 1 : s.frac); } });
    var takeH = take, eatH = eat;
    if (plannedB > 0 && reachedB < plannedB - 1e-6) { var keepShare = reachedB / plannedB; takeH = reachedB > 0 ? Math.max(eat ? 0 : 1, Math.round(take * keepShare)) : 0; if (reachedB <= 0) eatH = 0; else if (eat && takeH + eat > Math.round(wk * keepShare) + 1) takeH = Math.max(0, Math.round(wk * keepShare) - eat); }
    var turnedCuts = take - takeH; take = takeH; eat = eatH; wk = take + eat;
    var them = them0 - turnedM, themSacks = sacksOf(them), themKg = Math.round(them * each);
    /* the edge: the kits' share of the kilos, honed back on the stone as they go (a few minutes a hone, spread over the crew) */
    var hones = 0, wears = [], blades = Math.max(1, tl.hands / (V(F, 'hands_a_kit', 2) || 2)), busy = wk + them > 0;
    (ctx.kits || []).forEach(function (k) { if (!K || !K.wear) return; var share = (k.pieces || []).indexOf('knife') >= 0 && busy ? cutKg / blades : 0;   /* the live kilos opened, split over the blades: hair, grit and bone dull it */
      var w = K.wear(F, k, share); hones += w.honed; wears.push({ uid: k.uid, src: k.src, own: k.own || null, at: k.at, edge: w.edge, stone: w.stone, cond: w.cond, gone: w.gone, honed: w.honed }); });
    var r5 = V(H, 'minutes.round', 5), least = V(H, 'minutes.least', 10);
    var mins = S.mins * (ctx.mult > 0 ? ctx.mult : 1) + hones * workOf(H, 'kit.hone_min', 4) / Math.max(1, crew.length);
    mins = busy ? Math.max(least, Math.round(mins / r5) * r5) : 0;
    /* what keeps: a day in game bags in the shade (carcass.json), less without bags, more hung in the air on the twine, less for every
       hour the meat waits in the heat (half the harvest on the average cut; the desert night a third of the day), salt for days */
    var keepH = +V(C, 'meat_stash.keep_h', 24) || 24, hang = tl.has && tl.has.twine;
    var waitH = mins / 60 / 2, keep = keepH * (bags ? 1 : workOf(H, 'keep.no_bags', 0.75)) + (hang ? workOf(H, 'keep.hang_h', 6) : 0) - waitH * heat;
    keep = Math.max(workOf(H, 'keep.least_h', 2), keep);
    var salted = Math.min(take, usedSacks * saltCuts), keeps = [], sackKeeps = [];
    for (var i = 0; i < take; i++) keeps.push(Math.round((i < salted ? workOf(H, 'keep.salted_h', 120) : keep) * 60));
    for (var s2 = 0; s2 < themSacks; s2++) sackKeeps.push(Math.round(keep * 60));
    var hides = busy && wk > 0 ? hidesOf(openKg, openKg > 0) : 0;
    /* the open ground: something comes, by the hours; the watch holds it or they take a share (the cuts first, then the sacks) */
    var hrs = mins / 60, pHr = ctx.night ? workOf(H, 'risk.night', 0.09) : workOf(H, 'risk.day', 0.05), p = 1 - Math.pow(1 - pHr, hrs);
    var rd = dice((ctx.seed >>> 0) ^ 0x9e37), roll = rd(), kindR = rd(), watch = Math.max(0, upAll - on), held = watch >= workOf(H, 'watch.needed', 2);
    var who = ctx.night ? 'dogs' : (kindR < workOf(H, 'risk.crew_by_day', 0.4) ? 'crew' : 'vultures');
    var visit = busy && roll < p, lost = visit && !held ? Math.min(take + themSacks, who === 'crew' ? workOf(H, 'risk.lost_crew', 2) : workOf(H, 'risk.lost_dogs', 1)) : 0;
    /* the share they eat on the spot: a meal for every man (a kilo each) off one cut, tonight's food; the rest of that cut stays */
    var nights = eat ? Math.min(able + 1, Math.floor(kgc / workOf(H, 'eat.kg_a_man', 1))) : 0;
    var tally = { skilled: 0, handy: 0, green: 0 }; crew.forEach(function (m) { tally[m.trade] = (tally[m.trade] | 0) + 1; });
    /* what is left and why (rule 655(f): never lost unsaid): the cuts left on the kill and THEM left where they lie */
    var leftCut = { room: Math.max(0, maxTake - Math.min(maxTake, roomEff)), heat: turnedCuts, chose: chosenCut ? Math.max(0, Math.min(maxTake, roomEff) - (take + turnedCuts)) : 0 };
    var leftThem = { room: people ? Math.max(0, themWant - themRoom) : 0, heat: turnedM, chose: P.men ? Math.max(0, mAll - themWant) : 0 };
    /* what fits, in the bag's own slots: the whole take as he chose it (every cut, every sack THEM make) against what the room holds */
    var slotsWant = maxTake + sacksOf(themWant), slotsFit = Math.min(maxTake, roomEff) + sacksOf(Math.min(themWant, themRoom));
    return { v: 3, mins: mins, on: on, able: able, up: upAll, watch: watch, dflt: dflt, most: Math.max(1, Math.min(able, sumCap || 1)), take: take, all: all, whole: whole, wasted: whole - all, maxTake: Math.min(maxTake, roomEff), room: room >= 1e6 ? all + sacksOf(mAll) : room, roomEff: roomEff >= 1e6 ? all + sacksOf(mAll) : roomEff,
      eat: eat, ate: eat, nights: nights, hides: hides, kills: S.jobs.filter(function (j) { return !j.src.people && !j.turned; }).length, carcasses: kills.length, jobs: S.jobs.map(function (j) { return { id: j.src.id, kg: j.src.kg, cap: j.src.cap, work: Math.round(j.src.work), start: j.start == null ? null : Math.round(j.start), turned: !!j.turned, people: !!j.src.people }; }),
      crew: crew.map(function (m) { return { name: m.name, main: m.main, trade: m.trade, kit: m.kit, edge: m.edge == null ? null : Math.round(m.edge), refuse: !!m.refuse }; }),
      tally: tally, kitHands: tl.hands, kits: (ctx.kits || []).length, has: tl.has || {}, wears: wears, hones: hones,
      keepMin: Math.round(keep * 60), keeps: keeps, salted: salted, sacks: usedSacks, night: !!ctx.night, themSacks: themSacks, limitMin: Math.round(limit),
      people: people && them0 > 0, them: them, themAll: mAll, themWant: themWant, themRoom: themRoom, themMost: Math.min(mAll, themRoom), themKg: themKg, sackKgs: cutsFor(themKg, kgcP).map(function (c) { return c.kg; }), sackKeeps: sackKeeps,
      left: { cuts: leftCut, them: leftThem }, refuse: refuse, slotsWant: slotsWant, slotsFit: slotsFit,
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
