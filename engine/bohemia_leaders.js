/* ============================================================================================================
   BOHEMIA -- THE LEADERS' WEB: THE WORLD TALKS TO ITSELF  (FACTIONS TWO, 12/6/26; VAMILY rule 527)

   PAOLO 12/6: 'you've made a bunch of characters, but I wanna see them really interact with each other more, like the
   leaders of settlements interacting with each other... this could be something to do with one of the mini bosses, the
   pot, the kitchen... I want the world to feel like it's interacting with each other too.'

   BATTLE BROTHERS FIRST (rule 499(h); the quotes are in records/target/bb/leaders.json school): its noble houses have
   procedurally generated leaders and feud, go to war and make peace (the War of the Noble Houses cuts the routes between
   them); its towns send caravans and its forts send patrols between real places; a town carries what happened to it as a
   SITUATION card (Well Supplied, Ambushed Trade Routes, Mustering Troops, Preparing Feast, Short on Food, Disbanded
   Troops) that moves its prices, its shelf and its men; its tavern gives one rumour free a visit. MEASURED BEFORE THIS
   FILE: our thirteen towns' people stood alone. engine/bohemia_war.js says which banners are hostile and never changes;
   the elder at every board was 'THE ELDER' with no name; no town ever did anything to another town; the feed had no row
   for it; the bar's news read only raids and the dice.

   OURS ON TOP: one leader a town (the faction's seat), a face and a name, a standing with every other leader on the
   wiki's own bands (records/target/bb/relations.json: start 50, drift 0.25 at dawn). On the game's clock, whether he is
   there or not, about one meeting a day: two leaders trade, send an envoy, marry a child into the other house (a
   hostage), feast (a third town goes short: the famine's other side), call a debt paid in men, threaten, feud (the road
   cut, patrols out, men on the wall), make peace, or betray (what the tie held is what is lost, and a job goes on the
   betrayed town's board). MORBID REALISTIC (rule 526): never gore, the morbid is in what is traded.

   PURE AND REPLAYABLE: the history is a function of the campaign's seed and the day, walked forward a day at a time from
   day 1, so the valley he comes back to is the valley that went on without him, and a reload is the same valley. Only
   an injected act (a boss's fall, bossFell) is kept with the game by the page that calls it.

   ONE FILE A MODDER EDITS (rule 495(b)): every seat, temper, act, situation and word is records/target/bb/leaders.json;
   this file knows no sentence and no felt number. A page reads what it needs:
     BohemiaLeaders.set(doc, relations, graph)       the three files (leaders.json, relations.json, the faction graph)
     BohemiaLeaders.load(base, cb)                   fetch them (base: the folder holding engine/ and records/, '../')
     BohemiaLeaders.ready()
     BohemiaLeaders.web({seed, towns:[{name, tier, x, y}], names, bodies})   -> W, a campaign's web (names/bodies optional:
                                                     engine/bohemia_names.js and bohemia_rig_bodies.js give each leader
                                                     his face and a name that reads as it; without them, his title)
     BohemiaLeaders.run(W, day)                      walk the history to day (it never walks back)
     BohemiaLeaders.leader(W, town)                  { town, title, name, look, said ('KEN ORTIZ, THE BOSS') }
     BohemiaLeaders.standing(W, a, b)                the pair's standing now (0..100) and its band
     BohemiaLeaders.acts(W, from, to)                the acts in those days, oldest first
     BohemiaLeaders.at(W, town, day)                 what a visit to a town meets: { leader, says, act, traits (situation
                                                     cards in the settlement screen's own shape), gossip (what the bar and
                                                     the stall heard from other towns), shop {opens, shuts, other}, jobs,
                                                     fedBy, owes }
     BohemiaLeaders.mix(W, town, day, open, drawn)   a town's open shops after the web (a deal opens a drawn shop, a feud
                                                     shuts a gear shop at the weaker side)
     BohemiaLeaders.parties(W, day)                  the caravans, envoys and patrols the web sent that are on the road
                                                     (WORLD TWENTY-SEVEN draws them on the map)
     BohemiaLeaders.roads(W, day)                    the roads between two towns a deal opened or a feud cut
     BohemiaLeaders.jobs(W, day)                     the betrayed towns' boards: { town, against, act, until }
     BohemiaLeaders.events(W, from, to)              the feed's triggers ({trigger, data}) for the acts in those days
     BohemiaLeaders.ties(W) / bossFell(W, boss, day) the bosses' hooks (rule 527(d); BOSSES FOUR wrote the ties, 12/6)
     BohemiaLeaders.swings(W, town, day)            the goods a boss's fall moved there (ECONOMY TEN's swings read them)
     BohemiaLeaders.bossSays(W, town, day)          what the leader says of the bosses round him (at() hands it too)
   Gate: gates/the_leaders_talk_gate.js. Record: records/BOHEMIA_FACTIONS_TWO_THE_LEADERS_TALK_12_6_26.md
   ============================================================================================================ */
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');
  var DOC = null, REL = null, GRAPH = null;

  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0 || 1; return function () { a = (a + 0x6d2b79f5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function clamp(v) { return v < 0 ? 0 : v > 100 ? 100 : v; }
  function pick(list, R) { var t = 0, i; for (i = 0; i < list.length; i++) t += list[i].w; if (t <= 0) return null; var u = R() * t; for (i = 0; i < list.length; i++) { u -= list[i].w; if (u <= 0) return list[i]; } return list[list.length - 1]; }
  function key(a, b) { return a < b ? a + '|' + b : b + '|' + a; }

  function set(doc, rel, graph) { DOC = doc || null; REL = rel || null; GRAPH = graph || null; return ready(); }
  function ready() { return !!(DOC && REL); }
  function load(base, cb) {
    base = base == null ? '../' : base;
    if (typeof fetch === 'undefined') { if (cb) cb(false); return; }
    var j = function (u) { return fetch(base + u).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
    Promise.all([j('records/target/bb/leaders.json'), j('records/target/bb/relations.json'), j('engine/BOHEMIA_faction_graph.json')])
      .then(function (a) { set(a[0], a[1], a[2]); if (cb) cb(ready()); });
  }
  if (HASREQ) { try { var P = require('path'), F = require('fs'), R0 = P.join(__dirname, '..');
    set(JSON.parse(F.readFileSync(P.join(R0, 'records/target/bb/leaders.json'), 'utf8')), JSON.parse(F.readFileSync(P.join(R0, 'records/target/bb/relations.json'), 'utf8')),
        JSON.parse(F.readFileSync(P.join(R0, 'engine/BOHEMIA_faction_graph.json'), 'utf8'))); } catch (e) {} }

  /* the wiki's numbers are relations.json's, read, never copied */
  function bands() { return (REL && REL.bands && REL.bands.value) || []; }
  function bandOf(v) { var B = bands(); for (var i = 0; i < B.length; i++) if (v >= B[i].lo && v <= B[i].hi + 0.999) return B[i].id; return v < 0 && B[0] ? B[0].id : (B.length ? B[B.length - 1].id : 'neutral'); }
  function startV() { return (REL && REL.start && REL.start.value) || 50; }
  function drift() { var d = REL && REL.drift && REL.drift.value; return d ? { toward: d.toward, per: d.per_dawn } : { toward: 50, per: 0.25 }; }
  function act(id) { var A = (DOC && DOC.acts) || []; for (var i = 0; i < A.length; i++) if (A[i].id === id) return A[i]; return null; }
  function seat(t) { return (DOC && DOC.seats && DOC.seats[t]) || null; }
  function label(a, b) { var g = GRAPH && GRAPH.factions; return (g && g[a] && g[a].relations && g[a].relations[b]) || (g && g[b] && g[b].relations && g[b].relations[a]) || null; }
  function noPeace(a, b) { var L = label(a, b), N = (DOC && DOC.standing && DOC.standing.no_peace) || []; return !!L && N.indexOf(L) >= 0; }
  function power(t) { var g = GRAPH && GRAPH.factions && GRAPH.factions[t]; return g && g.act1_power ? +g.act1_power : 7; }

  /* ---------------------------------------------------------------------------------------------------- THE WEB */
  function web(o) {
    o = o || {};
    var towns = (o.towns || []).filter(function (t) { return t && t.name && seat(t.name); });
    towns.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
    var W = { seed: String(o.seed == null ? 'bohemia' : o.seed), towns: towns.map(function (t) { return t.name; }), pos: {}, tier: {},
      names: o.names || null, bodies: o.bodies || null, lead: {}, pairs: {}, ties: [], hist: [], sits: [], shops: [], roads: [], parties: [], jobs: [],
      restL: {}, restP: {}, day: 0, extra: (o.extra || []).slice(), feedFrom: 0 };
    towns.forEach(function (t) { W.pos[t.name] = (t.x != null && t.y != null) ? { x: +t.x, y: +t.y } : null; W.tier[t.name] = t.tier || 'town'; });
    reset(W);
    return W;
  }
  function reset(W) {
    var G = (DOC && DOC.standing) || {}, FG = G.from_graph || {}, spread = +G.spread || 0, R = rng(hash(W.seed + ':leaders:start'));
    W.pairs = {}; W.ties = []; W.hist = []; W.sits = []; W.shops = []; W.roads = []; W.parties = []; W.jobs = []; W.restL = {}; W.restP = {}; W.day = 0;
    W.fell = {}; W.swings = [];
    for (var i = 0; i < W.towns.length; i++) for (var j = i + 1; j < W.towns.length; j++) {
      var a = W.towns[i], b = W.towns[j], lab = label(a, b);
      var v = (lab && FG[lab] != null) ? +FG[lab] : startV() + Math.round((R() - 0.5) * 2 * spread);
      W.pairs[key(a, b)] = clamp(v);
    }
    ties(W).forEach(function (T) { bond(W, T, 1); });   /* BOSSES FOUR: the towns round one boss stand closer while he stands */
  }
  function dist(W, a, b) { var p = W.pos[a], q = W.pos[b]; return p && q ? Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y)) : 30; }
  function standing(W, a, b) { var v = W.pairs[key(a, b)]; v = v == null ? startV() : v; return { value: Math.round(v * 10) / 10, band: bandOf(v) }; }

  /* ---------------------------------------------------------------------------------------------------- WHO HE IS */
  /* all thirteen at once, in the towns' order, so no two leaders share a name or a surname (two Zamoras read as one family) */
  function leader(W, t) {
    if (W.lead[t] && (W.leadDone || !(W.bodies || W.names))) return W.lead[t];
    var B = W.bodies, N = W.names, used = {}, done = true;
    W.towns.forEach(function (town) {
      var S = seat(town) || {}, look = null, name = S.name || null;
      try { if (B && B.cast) { look = B.cast(1, 'leader:' + town + ':' + W.seed, S.gang ? [S.gang] : null)[0] || null; if (look && B.person && !B.person(look)) look = null; } } catch (e) { look = null; }
      if (B && !look) done = false;
      if (!name && N && N.roll) { try { var Pp = look && B && B.person ? B.person(look) : null, sex = (N.faceReads && look && N.faceReads(look)) || (Pp && Pp.sex) || 'm', r = null;
        for (var k = 0; k < 8; k++) { r = N.roll('leader:' + town + ':' + W.seed + (k ? ':' + k : ''), { sex: sex, skin: Pp ? Pp.skin : undefined });
          if (!used[String(r.surname).toUpperCase()] && !used[String(r.given).toUpperCase()]) break; }
        used[String(r.surname).toUpperCase()] = 1; used[String(r.given).toUpperCase()] = 1; name = String(r.full).toUpperCase(); } catch (e) { name = null; } }
      var title = S.title || 'THE ELDER';
      W.lead[town] = { town: town, title: title, name: name, look: look, said: name && name !== title ? name + ', ' + title : title, draft: true };
    });
    W.leadDone = done;
    return W.lead[t] || { town: t, title: (seat(t) || {}).title || 'THE ELDER', name: null, look: null, said: (seat(t) || {}).title || 'THE ELDER', draft: true };
  }
  /* how a person says him in a sentence: 'Ken Ortiz', or his title where he has no name ('The King Hobo') */
  function titled(s) { return String(s).toLowerCase().replace(/(^|[\s'-])([a-z\u00e0-\u00ff])/g, function (m, p, c) { return p + c.toUpperCase(); }); }
  function who(W, t) { var L = leader(W, t); return titled(L.name && L.name !== L.title ? L.name : L.title).replace(/^The /, 'the '); }
  /* a sentence opens with a capital whatever opened it ('the Colonel broke his word' -> 'The Colonel broke his word') */
  function sentences(s) { return String(s).replace(/(^|[.!?]\s+)([a-z])/g, function (m, p, c) { return p + c.toUpperCase(); }); }

  /* ---------------------------------------------------------------------------------------------------- THE CLOCK */
  function tiesOf(W, a, b, day, ids) {
    return W.ties.filter(function (t) { return ((t.a === a && t.b === b) || (t.a === b && t.b === a)) && t.from <= day && day <= t.until && !t.ended && (!ids || ids.indexOf(t.act) >= 0); });
  }
  function run(W, day) {
    day = day | 0; if (!ready()) return W;
    var pace = DOC.pace || {}, start = pace.start_day == null ? 1 : pace.start_day | 0;
    while (W.day < day) { W.day++; if (W.day >= start) step(W, W.day); }
    return W;
  }
  function step(W, d) {
    var dr = drift(), floor = +(DOC.standing && DOC.standing.floor_while_married) || 0;
    for (var k in W.pairs) { var v = W.pairs[k];
      v = v > dr.toward ? Math.max(dr.toward, v - dr.per) : v < dr.toward ? Math.min(dr.toward, v + dr.per) : v;
      var ab = k.split('|'); if (floor && tiesOf(W, ab[0], ab[1], d, ['marry']).length) v = Math.max(v, floor);
      W.pairs[k] = v; }
    W.extra.forEach(function (x) { if (x.day === d) applyExtra(W, x, d); });
    var pace = DOC.pace || {}, R = rng(hash(W.seed + ':leaders:' + d));
    var n = R() < (+pace.first_act_chance || 0) ? 1 : 0; if (n && R() < (+pace.second_act_chance || 0)) n = 2;
    for (var i = 0; i < n; i++) { var c = choose(W, d, R); if (c) apply(W, c, d); }
  }
  function choose(W, d, R) {
    var pace = DOC.pace || {}, near = +pace.near_blocks || 24, restL = +pace.leader_rest_days || 0, restP = +pace.pair_rest_days || 0;
    var actors = W.towns.filter(function (t) { return !(restL > 0 && W.restL[t] != null && W.restL[t] > d - restL); })   /* a leader who met today rests */
      .map(function (t) { var S = seat(t) || {}; return { t: t, w: (S.activity || 1) * (0.6 + power(t) / 14 * 0.8) }; });
    var A = pick(actors, R); if (!A) return null;
    var a = A.t, Sa = seat(a) || {}, temper = Sa.temper || {}, opts = [], ACTS = DOC.acts || [], NT = DOC.never_a_target || {};
    W.towns.forEach(function (b) {
      if (b === a) return;
      var pk = key(a, b); if (W.restP[pk] != null && W.restP[pk] > d - restP) return;
      var st = W.pairs[pk], band = bandOf(st), nearW = 1 / (1 + dist(W, a, b) / near);
      ACTS.forEach(function (x) {
        var w = (+x.weight || 0) * (temper[x.id] == null ? 1 : +temper[x.id]) * nearW * actMult(W, a, x.id); if (w <= 0) return;
        if (x.hostile && NT[b] != null) w *= +NT[b];
        if (x.bands && x.bands.indexOf(band) < 0) return;
        if (x.stronger === 'a' && power(a) < power(b)) return;
        if (x.needs_tie) { var need = [].concat(x.needs_tie), T = tiesOf(W, a, b, d, need);
          if (x.min_tie_days) T = T.filter(function (t) { return d - t.from >= x.min_tie_days; });
          if (!T.length) return; }
        if (x.once_per_pair && W.ties.some(function (t) { return t.act === x.id && key(t.a, t.b) === pk; })) return;
        if (x.kind === 'peace' && noPeace(a, b)) return;   /* the graph's permanent war never shakes */
        if (x.lasts_days > 0 && !x.needs_tie && tiesOf(W, a, b, d, [x.id]).length) return;   /* a deal already standing is not made twice */
        if (x.kind === 'deal' && tiesOf(W, a, b, d, ['feud']).length) return;   /* no deals across a war */
        if (x.id === 'feud' && tiesOf(W, a, b, d, ['marry']).length) w *= 0.3;   /* a wedding holds a war back, mostly */
        opts.push({ b: b, act: x, w: w });
      });
    });
    var c = pick(opts, R); if (!c) return null;
    var out = { a: a, b: c.b, act: c.act, c: null, tie: null };
    if (c.act.needs_third) { out.c = third(W, a, c.b); if (!out.c) return null; }
    if (c.act.needs_tie) { var T2 = tiesOf(W, a, c.b, d, [].concat(c.act.needs_tie)); out.tie = T2[T2.length - 1] || null; }
    return out;
  }
  /* the feast's third: the town nearest the host that is neither the guest nor a friend of the host (it sold its food up the road) */
  function third(W, a, b) {
    var list = W.towns.filter(function (t) { return t !== a && t !== b; }).sort(function (x, y) { return dist(W, a, x) - dist(W, a, y) || (x < y ? -1 : 1); });
    for (var i = 0; i < list.length; i++) if (W.pairs[key(a, list[i])] < 60) return list[i];
    return list[0] || null;
  }
  function apply(W, c, d) {
    var x = c.act, a = c.a, b = c.b, pk = key(a, b), before = W.pairs[pk];
    W.pairs[pk] = clamp(before + (+x.standing || 0));
    var tieUntil = d + Math.max(0, (x.lasts_days | 0) - 1);
    if (x.ends_tie) W.ties.forEach(function (t) { if (((t.a === a && t.b === b) || (t.a === b && t.b === a)) && !t.ended && t.from <= d && d <= t.until && (x.ends_tie === 'any' || t.act === x.ends_tie)) { t.ended = d; t.until = Math.min(t.until, d); } });
    if (x.ends_tie) closeAfter(W, a, b, d, x.ends_tie);
    if ((x.lasts_days | 0) > 0) W.ties.push({ act: x.id, a: a, b: b, from: d, until: tieUntil });
    var weaker = power(a) <= power(b) ? a : b, at = { a: a, b: b, c: c.c, weaker: weaker };
    (x.situations || []).forEach(function (s) { var t = at[s.at]; if (!t) return;
      var until = s.days === 'lasts' ? tieUntil : d + Math.max(1, s.days | 0) - 1;
      W.sits.push({ town: t, id: s.id, from: d, until: until, act: x.id, other: t === a ? b : a, n: W.hist.length }); });
    if (x.shop) { var st = at[x.shop.at]; if (st) W.shops.push({ town: st, opens: x.shop.opens || [], shuts: x.shop.shuts || [], from: d, until: tieUntil, act: x.id, other: st === a ? b : a }); }
    if (x.road) W.roads.push({ a: a, b: b, state: x.road, from: d, until: x.road === 'cut' ? Math.max(tieUntil, d + 6) : d + 6, act: x.id });
    (x.parties || []).forEach(function (p) { var f = at[p.from], t2 = at[p.to]; if (f && t2) W.parties.push({ kind: p.kind, from: f, to: t2, depart: d, arrive: d + 1, act: x.id, word: p.word || null, n: W.hist.length }); });
    if (x.job) W.jobs.push({ town: at[x.job.at], against: at[x.job.against], from: d, until: d + Math.max(1, x.job.days | 0) - 1, act: x.id, tie: c.tie ? c.tie.act : null });
    var h = { n: W.hist.length, day: d, act: x.id, a: a, b: b, c: c.c || null, tie: c.tie ? c.tie.act : null, side: c.tie ? (c.tie.a === a ? 'a' : 'b') : null, before: Math.round(before), after: Math.round(W.pairs[pk]), band: bandOf(W.pairs[pk]), morbid: !!x.morbid, feed: x.feed || null };
    W.hist.push(h);
    W.restL[a] = d; W.restL[b] = d; W.restP[pk] = d;
    return h;
  }
  /* a tie that ends ends what it held: the deal's open road and its shop, the war's cut road, the wall's patrol */
  function closeAfter(W, a, b, d, what) {
    var same = function (r) { return (r.a === a && r.b === b) || (r.a === b && r.b === a) || (r.town === a && r.other === b) || (r.town === b && r.other === a); };
    W.roads.forEach(function (r) { if (same(r) && r.from <= d && r.until >= d) r.until = d - 1; });
    W.shops.forEach(function (s) { if (same(s) && s.from <= d && s.until >= d) s.until = d - 1; });
    W.sits.forEach(function (s) { if (same(s) && s.from < d && s.until >= d && (what === 'any' || s.act === what)) s.until = d - 1; });
  }

  /* ---------------------------------------------------------------------------------------------------- THE BOSSES' HOOKS */
  /* BOSSES FOUR 12/6 (rule 527(d)): a tie is a boss's place in the web, leaders.json bosses.ties: who he feeds (feeds) or arms
     (arms), who owes him (owed_by), who he answers to (answers_to). WHILE HE STANDS his circle (his patron, the towns he feeds and
     arms) stands closer by 'standing', and acts_while bends the acts his circle makes (THE POT's kitchen sets the leaders' feasts);
     WHEN HE FALLS (bossFell) the towns he fed or armed carry falls.situation (a shortage), the towns that owed him the debt card,
     his patron his own card and a colder word with the towns he held through him, falls.acts bends every town's acts from that day,
     falls.swing moves goods for ECONOMY TEN's swings (rule 528(b): swings(W, town, day)), a supplier's fall reaches the boss he
     supplied (supplies), and feud_over_leftovers sets the two lowest he fed at each other */
  function ties(W) { return ((DOC && DOC.bosses && DOC.bosses.ties) || []).filter(function (t) { return t && t.boss; }); }
  function tieOf(b) { return ties().filter(function (t) { return t.boss === b; })[0] || null; }
  function circle(T) { var o = []; [T.answers_to].concat(T.feeds || [], T.arms || []).forEach(function (t) { if (t && o.indexOf(t) < 0) o.push(t); }); return o; }
  function bond(W, T, sign) {
    var v = (+T.standing || 0) * sign, C = circle(T).filter(function (t) { return W.towns.indexOf(t) >= 0; }); if (!v) return;
    for (var i = 0; i < C.length; i++) for (var j = i + 1; j < C.length; j++) { var k = key(C[i], C[j]); W.pairs[k] = clamp((W.pairs[k] == null ? startV() : W.pairs[k]) + v); }
  }
  function actMult(W, a, id) {
    var m = 1; ties().forEach(function (T) { var X = W.fell && W.fell[T.boss] != null ? (T.falls || {}).acts : (circle(T).indexOf(a) >= 0 ? T.acts_while : null);
      if (X && X[id] != null) m *= +X[id]; }); return m;
  }
  function roleOf(T, t) { return T.answers_to === t ? 'answers_to' : (T.feeds || []).indexOf(t) >= 0 ? 'feeds' : (T.arms || []).indexOf(t) >= 0 ? 'arms' : (T.owed_by || []).indexOf(t) >= 0 ? 'owed_by' : null; }
  function bossLine(W, T, t, when) {
    var r = roleOf(T, t), B = (DOC.bosses && DOC.bosses.words) || {}, own = T.words && T.words[when] && T.words[when][r], rows = own || (B[when] && B[when][r]); if (!r || !rows || !rows.length) return null;
    var p = T.answers_to && W.towns.indexOf(T.answers_to) >= 0 ? who(W, T.answers_to) : 'somebody';
    return sentences(fill(line(rows, W.seed + ':boss:' + T.boss + ':' + t + ':' + when), { boss: T.boss, gives: T.gives || 'what he sold', patron: p, town: t }));
  }
  function bossFell(W, boss, day) {
    day = day | 0; if (!boss) return null;
    if (W.extra.some(function (x) { return x.kind === 'boss_fell' && x.boss === boss; })) return null;
    W.extra.push({ kind: 'boss_fell', boss: boss, day: day });
    if (W.day >= day) { var to = W.day; reset(W); run(W, to); }
    return W.hist.filter(function (h) { return h.act === 'boss_fell' && h.boss === boss; })[0] || null;
  }
  function applyExtra(W, x, d) {
    if (x.kind !== 'boss_fell') return;
    var T = tieOf(x.boss); if (!T || W.fell[T.boss] != null) return;
    W.fell[T.boss] = d;
    var inW = function (t) { return W.towns.indexOf(t) >= 0; }, F = T.falls || {}, DF = (DOC.bosses && DOC.bosses.falls_default) || {};
    var days = Math.max(1, F.days | 0 || DF.days | 0 || 7), fed = (T.feeds || []).concat(T.arms || []).filter(inW), owed = (T.owed_by || []).filter(inW), pat = inW(T.answers_to) ? T.answers_to : null;
    var put = function (list, id, n) { if (id) list.forEach(function (t) { W.sits.push({ town: t, id: id, from: d, until: d + Math.max(1, n | 0) - 1, act: 'boss_fell', other: T.boss, gives: T.gives, n: W.hist.length }); }); };
    bond(W, T, -1);
    if (pat && F.patron_standing) fed.forEach(function (t) { var k = key(pat, t); W.pairs[k] = clamp(W.pairs[k] + +F.patron_standing); });
    put(fed, F.situation, days);
    put(owed, F.owed === undefined ? DF.owed : F.owed, DF.owed_days || days);
    if (pat) put([pat], F.patron === undefined ? DF.patron : F.patron, F.patron_days || DF.patron_days || days);
    var S2 = T.supplies ? tieOf(T.supplies) : null;   /* the meat stops; the pot he fed goes on with whatever came in */
    if (S2 && F.supplied && W.fell[S2.boss] == null) put((S2.feeds || []).concat(S2.arms || []).filter(inW), F.supplied, days);
    Object.keys(F.swing || {}).forEach(function (g) { fed.forEach(function (t) { W.swings.push({ town: t, good: g, mult: +F.swing[g], from: d, until: d + days - 1, boss: T.boss }); }); });
    var all = fed.concat(owed, pat ? [pat] : []), h = { n: W.hist.length, day: d, act: 'boss_fell', boss: T.boss, gives: T.gives || null, a: all[0] || null, b: all[1] || pat || all[0] || null, c: null,
      towns: all, morbid: true, feed: 'leaders.boss_fell' };
    W.hist.push(h);
    if (F.feud_over_leftovers && fed.length >= 2) {
      var pairs = []; for (var i = 0; i < fed.length; i++) for (var j = i + 1; j < fed.length; j++) pairs.push([fed[i], fed[j], W.pairs[key(fed[i], fed[j])]]);
      pairs.sort(function (p, q) { return p[2] - q[2]; });
      var fa = act('feud'); if (fa) apply(W, { a: pairs[0][0], b: pairs[0][1], act: fa, c: null, tie: null }, d);
    }
  }
  /* the goods a boss's fall moved in a town (ECONOMY TEN reads them: rule 528(b), the swing and its why) */
  function swings(W, t, day) { run(W, day); return W.swings.filter(function (s) { return s.town === t && s.from <= day && day <= s.until; }); }
  /* what a town's leader says of the bosses round him: a fall he was in, for as long as a leader keeps an act in his mouth (the
     newest first, his own man before the ones he bought from), else a boss who stands and is his */
  function bossSays(W, t, day) {
    var keep = +(DOC.pace && DOC.pace.mouth_keep_days) || 6, R = ['answers_to', 'feeds', 'arms', 'owed_by'], f = function (x) { return W.fell[x.boss]; };
    var F = ties().filter(function (x) { return roleOf(x, t) && f(x) != null && f(x) <= day && day - f(x) <= keep; })
      .sort(function (a, b) { return (f(b) - f(a)) || (R.indexOf(roleOf(a, t)) - R.indexOf(roleOf(b, t))); });
    if (F.length) return bossLine(W, F[0], t, 'fell');
    var T = ties().filter(function (x) { return roleOf(x, t) && (f(x) == null || f(x) > day); });
    return T.length ? bossLine(W, T[hash(W.seed + ':' + t + ':' + day) % T.length], t, 'stands') : null;
  }

  /* ---------------------------------------------------------------------------------------------------- WHAT IS SAID */
  function ago(n) { var A = (DOC.words && DOC.words.ago) || {}; return n <= 0 ? (A['0'] || 'today') : n === 1 ? (A['1'] || 'yesterday') : String(A.n || '{n} days back').replace('{n}', n); }
  /* a name that ends in s takes the plain apostrophe ('the Reds\' road', never 'Reds\'s') */
  function fill(s, m) { return String(s).replace(/\{([a-z]+)\}('s)?/g, function (q, k, poss) { if (m[k] == null) return q; var v = String(m[k]); return poss ? v + (/s$/i.test(v) ? "'" : "'s") : v; }); }
  function line(list, k) { if (!list || !list.length) return null; return list[hash(k) % list.length]; }
  function mouthOf(W, h, t) {
    if (h.act === 'boss_fell') { var BT = tieOf(h.boss); return BT ? bossLine(W, BT, t, 'fell') : null; }
    var M = DOC.mouth || {}, role = h.a === t ? 'a' : h.b === t ? 'b' : null; if (!role) return null;
    var rows = (h.tie && h.side && M[h.act + '_' + h.tie + '_' + h.side]) || (h.tie && M[h.act + '_' + h.tie]) || M[h.act]; if (!rows || !rows[role]) return null;
    var other = role === 'a' ? h.b : h.a, L = line(rows[role], W.seed + ':' + h.n + ':' + t);
    return L ? sentences(fill(L, { other: other, otherleader: who(W, other), third: h.c || 'the next town' })) : null;
  }
  function card(W, s) {
    var C = (DOC.situations || {})[s.id]; if (!C) return null;
    var o = { id: 'web_' + s.id, name: C.name, caused_by: 'leaders', bb: C.bb, other: s.other, act: s.act, from: s.from, until: s.until, draft: true, says: {} };
    ['buy_mult', 'sell_mult', 'stock_mult', 'recruits_mult', 'food_buy_mult', 'food_stock_mult', 'medicine_buy_mult'].forEach(function (k) { if (C[k] != null) o[k] = C[k]; });
    var m = { other: s.other, leader: who(W, s.town), otherleader: W.towns.indexOf(s.other) >= 0 ? who(W, s.other) : s.other, boss: s.other, gives: s.gives || 'what he sold' };
    for (var b in (C.says || {})) o.says[b] = sentences(fill(C.says[b], m));
    return o;
  }
  function gossipFor(W, t, day) {
    var pace = DOC.pace || {}, per = +pace.gossip_blocks_per_day || 30, keep = +pace.gossip_keep_days || 10, G = DOC.gossip || {}, out = [];
    W.hist.forEach(function (h) {
      if (!h.a || !h.b || h.a === t || h.b === t || !G[h.act]) return;
      var heard = h.day + Math.ceil(Math.min(dist(W, t, h.a), dist(W, t, h.b)) / per);
      if (day < heard || day - h.day > keep) return;
      var L = line(G[h.act], W.seed + ':g:' + h.n + ':' + t);
      out.push({ id: 'web' + h.n, kind: 'web', act: h.act, a: h.a, b: h.b, c: h.c, day: h.day, heard: heard, price: !!(act(h.act) && (act(h.act).situations || []).length),
        says: sentences(fill(L, { a: h.a, b: h.b, c: h.c || 'the next town', ago: ago(day - h.day), boss: h.boss, gives: h.gives || 'what he sold' })), draft: true });
    });
    return out.sort(function (p, q) { return (q.day - p.day) || (p.id < q.id ? 1 : -1); });   /* the newest first */
  }
  function at(W, t, day) {
    day = day | 0; run(W, day);
    var keep = +(DOC.pace && DOC.pace.mouth_keep_days) || 6, newest = null;
    for (var i = W.hist.length - 1; i >= 0; i--) { var h = W.hist[i]; if (day - h.day > keep) break; if (h.day <= day && (h.a === t || h.b === t || (h.towns && h.towns.indexOf(t) >= 0))) { newest = h; break; } }
    var traits = W.sits.filter(function (s) { return s.town === t && s.from <= day && day <= s.until; }).map(function (s) { return card(W, s); }).filter(Boolean);
    var seen = {}; traits = traits.filter(function (c) { if (seen[c.id]) return false; seen[c.id] = 1; return true; });
    var sh = { opens: [], shuts: [], other: null };
    W.shops.forEach(function (s) { if (s.town === t && s.from <= day && day <= s.until) { sh.opens = sh.opens.concat(s.opens); sh.shuts = sh.shuts.concat(s.shuts); sh.other = s.other; } });
    if (sh.other) { var SS = DOC.shop_says || {}; sh.says = { opened: SS.opened ? sentences(fill(SS.opened, { other: sh.other })) : null, shut: SS.shut ? sentences(fill(SS.shut, { other: sh.other })) : null }; }
    var BS = bossSays(W, t, day), says = newest ? mouthOf(W, newest, t) : null, of = function (r) { return ties().filter(function (x) { return roleOf(x, t) === r; }).map(function (x) { return x.boss; }); };
    return { town: t, day: day, leader: leader(W, t), says: says || BS, bossSays: says && BS !== says ? BS : null, act: newest, traits: traits, gossip: gossipFor(W, t, day), shop: sh,
      jobs: jobs(W, day).filter(function (j) { return j.town === t; }),
      fedBy: of('feeds'), armedBy: of('arms'), owes: of('owed_by'), bosses: of('answers_to'), swings: swings(W, t, day) };
  }
  /* the open shops after the web: a deal opens the first gear shop the town's picture draws and keeps shut; a feud shuts the
     weaker side's gear shop when it has another door (never its last, never the kennel or the yard) */
  function mix(W, t, day, open, drawn) {
    if (!Array.isArray(open)) return open; var A = at(W, t, day).shop, out = open.slice(), opened = null, shut = null;
    for (var i = 0; i < A.opens.length; i++) { var k = A.opens[i]; if (out.indexOf(k) < 0 && (!drawn || drawn.indexOf(k) >= 0)) { out.push(k); opened = k; break; } }
    for (var j = 0; j < A.shuts.length; j++) { var s = A.shuts[j], q = out.indexOf(s); if (q >= 0 && out.length > 1) { out.splice(q, 1); shut = s; break; } }
    out.opened = opened; out.shut = shut; out.other = A.other;
    return out;
  }
  function parties(W, day) { run(W, day); return W.parties.filter(function (p) { return p.depart <= day && day <= p.arrive; }).map(function (p) { var o = {}; for (var k in p) o[k] = p[k]; o.leg = day >= p.arrive ? 1 : 0.5; return o; }); }
  function roads(W, day) { run(W, day); return W.roads.filter(function (r) { return r.from <= day && day <= r.until; }); }
  function jobs(W, day) { run(W, day); return W.jobs.filter(function (j) { return j.from <= day && day <= j.until && !W.sits.some(function (s) { return s.town === j.town && s.id === 'betrayed' && s.from === j.from && s.until < day; }); }); }
  function acts(W, from, to) { run(W, to); return W.hist.filter(function (h) { return h.day >= from && h.day <= to; }); }
  /* the feed's triggers: {town} the one who did it, {toward} the one it was done to, {third} the third, {leader} and
     {otherleader} their names, {faction} his page (the valley's faction pages are the seats' own names) */
  function events(W, from, to) {
    return acts(W, from, to).filter(function (h) { return h.feed && h.a; }).map(function (h) {
      return { trigger: h.feed, n: h.n, day: h.day, data: { town: h.a, toward: h.b, third: h.c, faction: h.a, leader: who(W, h.a), otherleader: h.b ? who(W, h.b) : null, act: h.act, morbid: h.morbid, boss: h.boss || null, gives: h.gives || null } }; });
  }

  var API = { set: set, load: load, ready: ready, web: web, run: run, leader: leader, standing: standing, bandOf: bandOf, acts: acts, at: at, mix: mix,
    parties: parties, roads: roads, jobs: jobs, events: events, ties: ties, bossFell: bossFell, swings: swings, bossSays: bossSays, doc: function () { return DOC; } };
  if (HASREQ) module.exports = API;
  root.BohemiaLeaders = API;
})(typeof window !== 'undefined' ? window : this);
