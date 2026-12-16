/* ==========================================================================
   HOME BASE (11/8/26, VAMILY rule 437(b), ask lines 356 and 522; rules 347, 343, 412, 429(h), 434)

   PAOLO 11/3: "the custom settlement shit I think that's gonna be really important to give people that itch...
   you plant your part of the city kind of wherever you want... maybe it'll be a smart system... you gotta be in
   charge of the daily battery usage... if we kill the bosses the thing that helps them will help our settlement...
   this is also where unique people throughout the journey can post up... are you sure you wanna plant down here,
   like this is permanent... you'll see progress through the acts."

   MEASURED ON THE DEMO BEFORE THIS FILE (11/8, phone upright, a new game): the game handed him ONE fixed base from
   the first second, the camp the world seed put down for his outfit (canon's player faction, 'Custom'), labelled
   CUSTOM on the map; its BUILD door listed eight things for 4 lots; nothing asked where, nothing was permanent,
   nothing billed it, nobody lived there, no boss's prize stood there, and the camera page HOME made on 11/3 was
   reached only from its VOTE card.

   THIS FILE IS THE MECHANISM, PURE (no window, no DOM; the map hands it what it measured):
     grade(probe)        the smart system: WATER, POWER, ROAD, DANGER, 0 to 3 each, and whether it can be planted
     make(seed)          a fresh home record for one game (keyed by the game's seed, so a new game is a new home)
     plant(rec, at, day) once per game, PERMANENT: a second call is refused, whatever it asks
     bill(rec, ctx)      what the place costs a night: its keep, its people, the water's price, what its prizes pay back
     addResident / prizesFrom / rename / lotsOpen / plan / roadCheck
   Every number is read from records/target/bb/home_base.json (a modder's file, TUNING's row); none is typed here.
   ========================================================================== */
(function (root) {
  'use strict';
  /* WHY THIS GROUND IS NEVER A PLACE (FIXES 11/10, ask row 553, FOUND BY EYES 11/10: an arterial said 'Nothing stands here. Find open
     ground.', the opposite of why: it IS the road). Each kind of home_base.json never_on says its own reason; the words are the phone's */
  var NEVER_WHY = { freeway: 'on_road', arterial: 'on_road', rail: 'on_road', water: 'on_water', reservoir: 'on_water', dam: 'on_water', intake: 'on_water',
    wash: 'on_wash', basin: 'on_wash', mountain: 'on_rock', quarry: 'on_rock', gypsum: 'on_rock', airbase: 'walled', prison: 'walled', landfill: 'dump' };
  var D = null;
  function data() { return D; }
  function setData(d) { D = d || null; return !!D; }

  /* ---------------- THE SMART SYSTEM ----------------
     probe: { district: the block's own kind, near: { water: blocks to the nearest water kind, power: ..., road: ...,
     danger: blocks to the nearest rival home or roaming crew }, town: a town's ground is under it, boss: a boss's place } */
  function mark(dist, near) {
    if (dist == null || !isFinite(dist)) return 0;
    if (dist <= near[0]) return 3; if (dist <= near[1]) return 2; if (dist <= near[2]) return 1; return 0;
  }
  /* PLAN A2 (HOME BASE 8 12/5): scrap and food are COUNTED (how many blocks of it within reach, the map's probe counts them), not a
     distance: one warehouse is not a yard of them. count: [one pip, two, three]; a grade without the data (an old mod) has none */
  function tally(n, count) {
    if (!count || n == null || !isFinite(n)) return null;
    if (n >= count[2]) return 3; if (n >= count[1]) return 2; if (n >= count[0]) return 1; return 0;
  }
  /* ---------------- THE GROUND, READ OFF THE REAL MAP (GROUND ONE 12/15, VAMILY rule 658(a)(b), ask row 1206) ----------------
     PAOLO 12/15, his screen of TOBIAS PIKE saying 'This is it. Plant it.' over WATER 1 of 3, POWER 0, FOOD 1 and HELD BY ANARCHISTS:
     'bro how are you going to tell me this is it when its dogshit... thse pretend asss numbers anyway'.
     MEASURED BEFORE (his late save, records/BOHEMIA_GROUND_ONE_THE_GROUND_READ_FOR_REAL_12_15_26.md s1): WATER counted 152 blocks
     of eight kinds and NOT ONE RAN (60 dry washes, 8 dry flood basins, the dead waterpark, the pump and the treatment plant with no
     power); POWER counted 305 blocks of solar farms and substations and NOT ONE WAS LIVE on the grid (420 blocks are); SAFE was the
     distance to the nearest town or party, so the town's own walls counted as danger and the crew whose turf it is counted as nothing;
     'This is it. Plant it.' was said on ANY ground that had one pip of water and one of road.
     NOW the map hands each mark the real things it found (p.src, slices/BOHEMIA_CITY_WORLD.html homeProbe), and each kind of thing
     is worth what home_base.json grade says it is worth: the lake 3, a pump only while its block is on a live circuit, the wash 1 (dig
     for it), a flood basin and a dead pool 0; a live line 3, a solar plant that still stands 3, dead panels 1 (wire them yourselves),
     a dead substation 0; a road 3, the freeway 2; SAFE starts at 3 and every real threat takes its cost once: somebody's turf, a camp
     or a lair within reach, a crew on the move, a raid near, one of his own buried near. FOOD adds the market and the game to the
     fields. Then a VERDICT (good, fair, weak) and the things wrong, worst first; only good ground is ever 'this is it'.
     A probe without p.src (an old mod, an old gate) is read the old way, by distance. */
  var TIER_OF = { good: 2, fair: 1, weak: 0 };   /* good ground before fair, fair before weak (the spots' order, 'better' ground) */
  function srcBest(list, near, as) {
    var b = null, nearest = null;
    (list || []).forEach(function (s) { if (!s || !s.k) return; var d = s.d | 0, cap = as && as[s.k] != null ? +as[s.k] : 3, pips = Math.min(cap, mark(d, near));
      var o = { k: s.k, d: d, dir: s.dir || null, name: s.name || null, pips: pips };
      if (!nearest || d < nearest.d) nearest = o;
      if (pips > 0 && (!b || pips > b.pips || (pips === b.pips && d < b.d))) b = o; });
    return b || (nearest ? Object.assign({}, nearest, { pips: 0 }) : null);   /* nothing gives: the why is the nearest thing that does not (the dead pump) */
  }
  function verdictOf(g, G) {
    var V = G.verdict || {}, good = V.good || { water: 2, safe: 2, road: 2, food: 1 }, weak = V.weak || { water: 1, safe: 1 }, safe = 3 - (g.danger | 0), wrong = [];
    var held = !!(g.crew && g.held !== false);
    if (g.water < good.water) wrong.push('water');
    if (held) wrong.push(g.hostile ? 'held_hostile' : 'held');
    if (safe < good.safe) wrong.push('safe');
    if (g.food != null && g.food < good.food) wrong.push('food');
    if (g.road < good.road) wrong.push('road');
    if (!g.power) wrong.push('power');
    if (g.scrap != null && !g.scrap) wrong.push('scrap');
    var isWeak = g.water <= weak.water || safe <= weak.safe || (held && V.held_is_weak !== false);
    var blocks = wrong.filter(function (w) { return (V.luxuries || ['power', 'scrap']).indexOf(w) < 0; });
    return { verdict: isWeak ? 'weak' : (blocks.length ? 'fair' : 'good'), wrong: wrong };
  }
  function grade(p) {
    if (!D) return null;
    var G = D.grade, n = (p && p.near) || {}, S = p && p.src || null;
    var g = { water: mark(n.water, G.water.near), power: mark(n.power, G.power.near), road: mark(n.road, G.road.near),
              danger: mark(n.danger, G.danger.near), district: p && p.district || null, ok: true, why: null,
              scrap: G.scrap ? tally(n.scrap | 0, G.scrap.count) : null, food: G.food ? tally(n.food | 0, G.food.count) : null,   /* plan A2: what there is to pick and to eat near */
              town: p && p.nearest ? { name: String(p.nearest.name), d: p.nearest.d | 0 } : null, crew: p ? (p.crew || null) : null };   /* plan A2: the nearest town and whose streets, as measured by the map */
    if (S) {   /* GROUND ONE: the real things */
      var w = srcBest(S.water, G.water.near, G.water.as), pw = srcBest(S.power, G.power.near, G.power.as), rd = srcBest(S.road, G.road.near, G.road.as);
      g.water = w ? w.pips : 0; g.power = pw ? pw.pips : 0; g.road = rd ? rd.pips : 0;
      var SF = G.safe || {}, cost = SF.cost || {}, seen = {}, threats = [];
      (S.threats || []).forEach(function (t) { if (!t || !t.k || seen[t.k]) return; seen[t.k] = 1; threats.push(t); });
      threats.sort(function (a, b) { return (+cost[b.k] || 0) - (+cost[a.k] || 0) || (a.d | 0) - (b.d | 0); });
      var safe = (SF.start != null ? +SF.start : 3) - threats.reduce(function (m, t) { return m + (+cost[t.k] || 0); }, 0);
      safe = Math.max(0, Math.min(3, safe)); g.danger = 3 - safe;
      g.held = threats.some(function (t) { return t.k === 'held' || t.k === 'held_hostile'; }); g.hostile = threats.some(function (t) { return t.k === 'held_hostile'; });
      if (!g.held) g.crew = null;   /* his own streets, or a crew that is no threat, are nobody's to him */
      var F0 = S.food || {}, FD = G.food || {}, fn = F0.n | 0, market = F0.market && (F0.market.d | 0) <= (FD.market_within | 0) ? F0.market : null, game = F0.game && (F0.game.d | 0) <= (FD.game_within | 0) ? F0.game : null;
      if (market) fn += FD.market | 0; if (game) fn += FD.game | 0;
      if (G.food) g.food = tally(fn, G.food.count);
      if (G.scrap) g.scrap = tally((S.scrap && S.scrap.n) | 0, G.scrap.count);
      g.whys = { water: w, power: pw, road: rd, safe: threats.slice(0, 3), scrap: S.scrap || { n: 0 }, food: { n: F0.n | 0, market: market, game: game } };
    }
    if (!p || !p.district) { g.ok = false; g.why = 'nothing'; }
    else if (G.never_on.indexOf(p.district) >= 0) { g.ok = false; g.why = NEVER_WHY[p.district] || 'ground'; }   /* FIXES 11/10 (ask row 553): the true reason, the road a road */
    else if (p.town) { g.ok = false; g.why = 'town'; }
    else if (p.boss) { g.ok = false; g.why = 'boss'; }
    else if (g.water < G.needs.water) { g.ok = false; g.why = 'water'; }
    else if (g.road < G.needs.road) { g.ok = false; g.why = 'road'; }
    /* one number to rank spots by (the smart system's 'better ground near'): water and road weigh most, danger counts against */
    g.score = g.water * 3 + g.road * 2 + g.power + (g.food | 0) + (g.scrap | 0) - g.danger * 2;   /* plan A2: food and scrap count once each */
    var vd = verdictOf(g, G); g.verdict = g.ok ? vd.verdict : 'weak'; g.wrong = vd.wrong;   /* GROUND ONE (rule 658(a)): good, fair or weak, and what is wrong, worst first */
    return g;
  }
  /* GROUND ONE (rule 658(b)): a tap on a pip says why, in a few words, from home_base.json flow.whys by id (draft) */
  function atWords(d, dir) { var A = (flowWords().whys || {}).at || {}; d = d | 0;
    if (d <= 0) return A.here || 'right here'; if (d === 1) return A.next || 'next door';
    return String(A.far || '{d} blocks {dir}').replace('{d}', d).replace('{dir}', String(dir || '').toLowerCase()).replace(/\s+$/, ''); }
  function poss(n) { n = String(n || '').trim(); return n ? (/s$/i.test(n) ? n + "'" : n + "'s") : n; }   /* spoken: Anarchists' turf, Church's market */
  function gfill(t, v) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? String(v[k]) : ''; }).replace(/\s+/g, ' ').trim(); }
  function whyOf(g, k) {
    if (!g) return ''; var W = (flowWords().whys || {})[k] || {}, Y = g.whys && g.whys[k];
    var cap = function (s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };
    if (!g.whys) return gfill(W.old, { n: g[k] });   /* an old probe: only the count */
    if (k === 'safe') { var T = Y || []; if (!T.length) return gfill(W.none, {});
      return T.slice(0, 2).map(function (t) { return cap(gfill(W[t.k] || '', { crew: t.crew ? String(t.crew) : '', crews: poss(t.crew), name: t.name ? String(t.name) : '', at: atWords(t.d, t.dir), day: t.day, beast: t.beast || '' })); }).join(' '); }
    if (k === 'scrap') { var sc = Y || {}; return gfill(sc.n ? ((sc.n | 0) === 1 ? W.some_one || W.some : W.some) : (sc.looted ? W.looted : W.none), { n: sc.n | 0, looted: sc.looted | 0 }); }
    if (k === 'food') { var fd = Y || {}, parts = [];
      if (fd.n) parts.push(gfill((fd.n | 0) === 1 ? W.fields_one || W.fields : W.fields, { n: fd.n | 0 })); if (fd.market) parts.push(gfill(W.market, { town: poss(fd.market.name), at: atWords(fd.market.d, fd.market.dir) }));
      if (fd.game) parts.push(gfill(W.game, { at: atWords(fd.game.d, fd.game.dir) }));
      return parts.length ? parts.slice(0, 2).map(cap).join(' ') : gfill(W.none, {}); }
    if (!Y) return gfill(W.none, {});
    return cap(gfill(W[Y.k] || W.none, { at: atWords(Y.d, Y.dir), name: Y.name ? String(Y.name) : '' }));
  }
  /* what is wrong with the ground, said plainly, the worst first, held to the line's room (rule 492's glance) */
  function wrongWords(g, room) {
    var W = flowWords().wrong || {}, out = [], crew = g && g.crew ? String(g.crew) : '';
    var top = g && g.whys && g.whys.safe && g.whys.safe[0];
    ((g && g.wrong) || []).forEach(function (w) {
      var t = w === 'safe' && top && W['safe_' + top.k] ? gfill(W['safe_' + top.k], { name: top.name ? String(top.name) : '', crew: top.crew ? String(top.crew) : '', at: atWords(top.d, top.dir) }) : gfill(W[w], { crew: crew, crews: poss(crew) });
      if (t && out.indexOf(t) < 0) out.push(t); });
    var say = out.slice(0, 2).join(' ');
    if (room > 0 && say.length > room && out.length > 1) say = out[0];
    return say;
  }
  /* THE SPOTS (HOME BASE 6 11/27, rule 492(b): 'the map shows where a place can go... the better spots read at a glance'): every
     plantable block among probes [{x, y, d, walk, probe}], the best first (the grade's score, nearest on a tie), never two within two
     blocks of each other so the marks never crowd, at most n; each with strength 1..3 (3 the best of them) for the mark on the map */
  function spots(list, n) {
    var all = [], kept = [];
    (list || []).forEach(function (o) { var g = grade(o.probe); if (!g || !g.ok) return; all.push({ x: o.x, y: o.y, d: o.d | 0, walk: o.walk || null, g: g }); });
    all.sort(function (a, b) { return (TIER_OF[b.g.verdict] | 0) - (TIER_OF[a.g.verdict] | 0) || b.g.score - a.g.score || a.d - b.d; });
    all.forEach(function (s) { if (kept.length >= (n || 6)) return; if (kept.some(function (k) { return Math.max(Math.abs(k.x - s.x), Math.abs(k.y - s.y)) < 3; })) return; kept.push(s); });
    /* GROUND ONE (rule 658(a)): a mark's bars are the ground's own verdict, not its place among its neighbours (the best of a bad lot
       wore three bars: MEASURED on his screen's walk); good ground 3, fair 2, weak 1 */
    var BARS = { good: 3, fair: 2, weak: 1 };
    kept.forEach(function (s, i) { s.rank = i; s.strength = BARS[s.g.verdict] || 1; });
    return kept;
  }
  /* the best plantable spot among probes, nearest first on a tie; null if none (the spots' first) */
  function best(list) { return spots(list, 1)[0] || null; }
  /* what a spot gives, in a few plain words, from its grade (water and a road first: they weigh most); raiders near said plainly */
  function gives(g, room) {
    if (!g) return ''; var W = (flowWords().gives) || {}, w = [];
    if (g.water >= 2) w.push(W.water || 'water'); if (g.road >= 2) w.push(W.road || 'a road'); if (g.power >= 2) w.push(W.power || 'power');
    if (g.food >= 2) w.push(W.food || 'food'); if (g.scrap >= 2) w.push(W.scrap || 'scrap');   /* plan A2 */
    w = w.slice(0, 3);   /* three at most: the line stays short (rule 492's cap); the marks say the rest */
    var tail = (g.danger | 0) >= 2 ? ' ' + (W.raiders || 'Raiders near.') : (g.danger | 0) === 0 ? ' ' + (W.quiet || 'Quiet.') : '';
    /* GROUND ONE (rule 658(a)): ground that is not good says its worst fault, never 'Quiet.' over a dry block */
    if (g.verdict && g.verdict !== 'good' && g.wrong && g.wrong.length) { var ww = wrongWords({ wrong: g.wrong.slice(0, 1), crew: g.crew, whys: g.whys }, 0); if (ww) tail = ' ' + ww; }
    var say = function (w) { var t = w.length ? (w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w[w.length - 1] : w[0]) : (W.little || 'not much'); return t.charAt(0).toUpperCase() + t.slice(1) + '.' + tail; };
    var t = say(w);
    while (room > 0 && t.length > room && w.length > 1) { w = w.slice(0, -1); t = say(w); }   /* HOME BASE 9 12/6: the whole line fits rule 492's cap ('That one. Water, a road and power. Quiet.' was 41): the last give goes, the marks still show it */
    return t;
  }

  /* ---------------- THE RECORD ---------------- */
  function make(seed) { return { v: 1, seed: seed == null ? null : String(seed), planted: null, name: null, residents: [], prizes: {}, lots: {}, nights: 0, lastBill: null, story: [], things: [], waiting: [], places: [], deeds: [] }; }
  function planted(rec) { return !!(rec && rec.planted); }
  /* PERMANENT: the first planting stands for the whole game; nothing in this file moves it or plants twice */
  function plant(rec, at, day, g) {
    if (!rec) return { ok: false, why: 'NO_RECORD' };
    if (rec.planted) return { ok: false, why: 'PERMANENT', at: [rec.planted.x, rec.planted.y] };
    if (!at || at.x == null || at.y == null) return { ok: false, why: 'NO_SPOT' };
    if (g && !g.ok) return { ok: false, why: 'NOT_HERE', because: g.why };
    rec.planted = { x: at.x | 0, y: at.y | 0, day: day | 0, act: (g && g.act) || 1, grade: g ? { water: g.water, power: g.power, road: g.road, danger: g.danger, scrap: g.scrap, food: g.food, district: g.district } : null };
    note(rec, { kind: 'planted', day: day | 0, act: rec.planted.act, what: g && g.district || null });
    return { ok: true, at: [rec.planted.x, rec.planted.y] };
  }
  function nameOf(rec) {
    if (!D) return null;
    if (!planted(rec)) return D.names.before;
    return (rec.name && String(rec.name).trim()) ? String(rec.name).trim().toUpperCase().slice(0, 22) : D.names['default'];
  }
  /* __YOUR_PLACE_IS_YOURS__ (HOME BASE TWELVE 12/13, VAMILY rule 632(a), Paolo 12/12: 'It says custom settlement. Bro, it's my settlement.
     Like, it's part of whatever I name my faction to be'). ONE OWNER: his place wears his COMPANY's name (what he typed at the door or
     renamed on the phone, the map hands it in); a name he gave the place goes on top with the company under it. The faction slot's
     id ('Custom', canon's player slot) is a key, never a word he reads. Every screen of his place reads this one call. */
  function possessive(n) { n = String(n || '').trim(); return n ? (/S$/i.test(n) ? n + "'" : n + "'S") : n; }
  function companyOf(c) { var s = String(c == null ? '' : c).replace(/[<>&"]/g, '').replace(/\s+/g, ' ').trim().toUpperCase().slice(0, 22);
    return s && s !== 'CUSTOM' ? s : ((D && D.names && D.names.company_none) || 'THE CREW'); }
  /* __NO_CUSTOM_ON_HIS_SCREEN__ (CUSTOM ONE 12/15, ask rows 1214, 1215; Paolo: 'church delivery to custom are you fucking insane' and
     'think about all angles this shit happens at with the custom shit'). THE ONE NAMER for a faction or town KEY in any line he reads.
     Every other outfit's key is already its word (Church, Caravans, Mob); HIS outfit's key ('Custom', canon's player slot, or whatever
     BohemiaBetween.mine() says) is never a word: it says his company's name (the one he typed), else 'your place' (home_base.json
     names.say_none, draft:true). how 'up' for a plate in capitals, else as a person writes it ('the Night Shift'). isMine answers
     whether a key is his, so a caller can refuse a line that would be false about him (a stranger's caravan delivering to his place). */
  function isMine(k, mine) { var a = String(k == null ? '' : k).toUpperCase().replace(/[\s_]/g, ''); if (!a) return false;
    return a === 'CUSTOM' || (mine != null && mine !== '' && a === String(mine).toUpperCase().replace(/[\s_]/g, '')); }
  function sayFaction(k, o) {
    o = o || {}; if (k == null || k === '') return k;
    if (!isMine(k, o.mine)) return o.how === 'up' ? String(k).toUpperCase() : String(k);
    var N = (D && D.names) || {}, raw = String(o.company == null ? '' : o.company).replace(/[<>&"]/g, '').replace(/\s+/g, ' ').trim();
    if (!raw || /^custom$/i.test(raw)) return o.how === 'up' ? (N.say_none_up || 'YOUR PLACE') : (N.say_none || 'your place');
    if (o.how === 'up') return raw.toUpperCase().slice(0, 22);
    var t = raw.slice(0, 22); if (t === t.toUpperCase()) t = t.toLowerCase().replace(/(^|[\s'-])([a-z])/g, function (m, a, c) { return a + c.toUpperCase(); });
    return t.replace(/^The\s+/, 'the ');
  }
  function titleOf(rec, company) {
    if (!D) return null;
    var co = companyOf(company), own = rec && rec.name && String(rec.name).trim() ? String(rec.name).trim().toUpperCase().slice(0, 22) : null, N = D.names || {};
    if (!planted(rec)) return { title: co, under: N.before || 'YOUR CAMP', company: co, named: false, of: possessive(co) };
    return own && own !== co ? { title: own, under: co, company: co, named: true, of: possessive(co) } : { title: co, under: N.home || 'HOME', company: co, named: false, of: possessive(co) };
  }
  function rename(rec, nm) {
    if (!rec || !planted(rec)) return false;
    var s = String(nm == null ? '' : nm).replace(/[<>&"]/g, '').trim().slice(0, 22);
    rec.name = s || null; if (rec.name) note(rec, { kind: 'named', what: rec.name.toUpperCase(), day: rec.lastDay | 0 }); return true;
  }

  /* ---------------- WHO LIVES THERE ---------------- */
  function addResident(rec, who) {
    if (!rec || !planted(rec) || !who || !who.name) return false;
    var nm = String(who.name);
    if (rec.residents.some(function (r) { return r.name === nm; })) return false;
    if (D && rec.residents.length >= (D.residents.max | 0)) return false;
    rec.residents.push({ name: nm, look: who.look || null, why: who.why || 'came', day: who.day | 0 });
    note(rec, { kind: 'moved_in', who: nm, why: who.why || 'came', day: who.day | 0, act: who.act || null });
    return true;
  }

  /* ---------------- THE BOSSES' PRIZES ----------------
     verbs: BohemiaBosses' own state().verbs ({ cook: { from: 'THE POT', day }, ... }); a prize stands only at a planted home */
  function prizesFrom(rec, verbs) {
    var out = [];
    if (!D || !rec || !planted(rec) || !verbs) return out;
    Object.keys(D.prizes).forEach(function (id) { if (id.charAt(0) === '_') return; var v = verbs[id]; if (!v) return;
      if (!rec.prizes[id]) { rec.prizes[id] = { day: v.day | 0, from: v.from || D.prizes[id].from }; note(rec, { kind: 'prize', what: String(D.prizes[id].name).replace(/^YOUR /, ''), who: D.prizes[id].from, day: v.day | 0 }); }
      out.push({ id: id, piece: D.prizes[id].piece, name: D.prizes[id].name, from: D.prizes[id].from }); });
    return out;
  }

  /* ---------------- THE BILL ----------------
     ctx: { perMan: nightly_bill.json's per_man_per_night (READ by the caller from that file), prizes: prizesFrom(...) } */
  function bill(rec, ctx) {
    if (!D || !planted(rec)) return null;
    var B = D.bill, g = rec.planted.grade || { water: 3, power: 3 }, per = ctx && ctx.perMan != null ? +ctx.perMan : null;
    if (per == null || !isFinite(per)) return null;
    var people = rec.residents.length, wm = B.water_cost_by_mark[String(g.water)] || 1, pw = B.power_cost_by_mark[String(g.power)] || 0;
    var eat = Math.ceil(people * per * wm), back = 0;
    (ctx && ctx.prizes || []).forEach(function (p) { var pp = B.prize_pays[p.id]; if (pp) for (var k in pp) back += pp[k] | 0; });
    back = Math.min(back, eat);   /* a prize feeds the people who live there; it never pays the gate's lamp */
    var due = (B.keep | 0) + pw + eat - back;
    return { keep: B.keep | 0, power: pw, people: people, per: per, waterMult: wm, eat: eat, back: back, due: Math.max(0, due) };
  }

  /* ---------------- THE PLAN: EVERY LOT FRONTS A ROAD (429(h)) ---------------- */
  function plan(rows) {
    var R = rows || (D && D.plan.rows) || [], lots = [], roads = [];
    for (var y = 0; y < R.length; y++) for (var x = 0; x < R[y].length; x++) {
      var c = R[y].charAt(x); if (c === 'L') lots.push({ i: lots.length, x: x, y: y }); else if (c === 'R') roads.push({ x: x, y: y }); }
    return { rows: R, w: R.length ? R[0].length : 0, h: R.length, lots: lots, roads: roads };
  }
  function roadCheck(rows, frontRow) {
    var P = plan(rows), at = function (x, y) { return (P.rows[y] || '').charAt(x); };
    var cut = [], fr = frontRow == null ? (D ? D.plan.front_row : 0) : frontRow;
    P.lots.forEach(function (L) { var n = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { return at(L.x + d[0], L.y + d[1]) === 'R'; }); if (!n) cut.push([L.x, L.y]); });
    /* one network: every road tile reaches the front street through roads */
    var seen = {}, q = [], k = function (x, y) { return x + ',' + y; };
    P.roads.forEach(function (r) { if (r.y === fr) { seen[k(r.x, r.y)] = 1; q.push(r); } });
    while (q.length) { var r = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = r.x + d[0], y = r.y + d[1];
      if (at(x, y) === 'R' && !seen[k(x, y)]) { seen[k(x, y)] = 1; q.push({ x: x, y: y }); } }); }
    var stub = P.roads.filter(function (r) { return !seen[k(r.x, r.y)]; }).map(function (r) { return [r.x, r.y]; });
    return { ok: !cut.length && !stub.length && P.lots.length > 0, lots: P.lots.length, roads: P.roads.length, cut: cut, stub: stub };
  }
  /* PROGRESS YOU CAN SEE: lots open at planting, more each time every open lot has something standing */
  function lotsOpen(rec, standing) {
    if (!D || !planted(rec)) return 0;
    var P = plan(), open = Math.min(P.lots.length, D.plan.open | 0), s = standing | 0;
    while (open < P.lots.length && s >= open) open = Math.min(P.lots.length, open + (D.plan.grow | 0));
    return open;
  }

  /* ---------------- THE PLACE REMEMBERS (rule 412) ----------------
     what happened here, in order, kept on the record; a person who lives here tells it from his own mouth, to whoever
     holds the family now: 'you' in the act it happened, 'your father' one act on, 'your granddad' two on */
  function note(rec, ev) {
    if (!rec || !ev || !ev.kind) return false;
    if (!rec.story) rec.story = [];
    var max = (D && D.story && D.story.max) | 0 || 60;
    if (ev.act == null && rec.planted) ev.act = rec.lastAct || rec.planted.act || 1;
    rec.story.push(ev); if (rec.story.length > max) rec.story.splice(0, rec.story.length - max);
    return true;
  }
  function whoFor(evAct, actNow) {
    var W = (D && D.story && D.story.who) || {}, d = Math.max(0, (actNow | 0 || 1) - (evAct | 0 || 1));
    return d >= 2 ? (W.two || 'your granddad') : d === 1 ? (W.one || 'your father') : (W.zero || 'you');
  }
  function fill(t, ev, who) {
    return String(t).replace(/\{who\}/g, who).replace(/\{Who\}/g, who.charAt(0).toUpperCase() + who.slice(1))
      .replace(/\{day\}/g, String(ev.day | 0)).replace(/\{WHAT\}/g, String(ev.what || '')).replace(/\{what\}/g, String(ev.what || '').toLowerCase()).replace(/\{name\}/g, String(ev.who || ''))
      .replace(/\{why\}/g, String(ev.why || ''));
  }
  /* the line a resident says: his own coming first, then what he saw after; the same resident on the same day says the same */
  function tell(rec, name, actNow, day) {
    if (!D || !rec || !rec.story || !rec.story.length) return null;
    var T = (D.story && D.story.lines) || {}, mine = null, seen = [];
    rec.story.forEach(function (ev) { if (ev.kind === 'moved_in' && ev.who === name) mine = ev; else if (ev.kind !== 'moved_in' || ev.who !== name) seen.push(ev); });
    var pick = seen.filter(function (ev) { return T[ev.kind]; });
    var h = 0, k = String(name) + ':' + (day | 0); for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0;
    /* ONE THING A VISIT (it fits his talk box): his own coming, or one thing he saw, by the day */
    var all = [];
    if (mine && T['me_' + (mine.why === 'let go' ? 'let_go' : 'came')]) all.push(fill(T['me_' + (mine.why === 'let go' ? 'let_go' : 'came')], mine, whoFor(mine.act, actNow)));
    pick.forEach(function (ev) { all.push(fill(T[ev.kind], ev, whoFor(ev.act, actNow))); });
    return all.length ? all[h % all.length] : null;
  }
  /* ---------------- THE SEAM (rule 445(d)): ONE WAY IN FOR EVERYTHING THAT IS HIS ----------------
     give(rec, t): t = { id (unique, a lane's own), kind: 'prize' | 'trophy' | 'build' | 'person', name, pic (a picture path under
     slices/), gives ({ food: 1 } a day, or null), from (who gave it: a boss, a job, an event, 'you'), says (one line, draft) };
     a build gift also carries build (a lotbuild id). Before he plants it WAITS (rec.waiting) and says so; once planted it is PLACED:
     a prize or a trophy on the back lots of the plan, a person among those who live there; a build is the caller's to stand on a lot.
     The same id given twice is one thing. */
  var KINDS = ['prize', 'trophy', 'build', 'person', 'deed'];   /* a deed (11/17, rule 453(3)): a job he did, pinned on his place's cork board, no lot of its own */
  function had(rec, id) { return rec.things.some(function (x) { return x.id === id; }) || rec.waiting.some(function (x) { return x.id === id; }); }
  function give(rec, t, taken) {
    if (!rec || !t || !t.id || KINDS.indexOf(t.kind) < 0) return { ok: false, why: 'NOT_A_THING' };
    if (!rec.things) rec.things = []; if (!rec.waiting) rec.waiting = [];
    if (had(rec, t.id)) return { ok: true, again: true };
    var x = { id: String(t.id), kind: t.kind, name: String(t.name || t.id), pic: t.pic || null, gives: t.gives || null, from: t.from || null, says: t.says || null, build: t.build || null, look: t.look || null, saved: !!t.saved, held: !!t.held, plays: t.plays || null, day: t.day | 0 };   /* plays: a deed's job kind (rule 497: a job kind done opens its trade) */   /* held: a raid he held at his gate (HOME BASE 11/18) */
    if (!planted(rec)) { rec.waiting.push(x); return { ok: true, waiting: true, thing: x }; }
    return place(rec, x, taken);
  }
  /* a prize or a trophy takes the back lots, from the last lot of the plan forward, never one built on (taken: lot indexes in use) */
  function place(rec, x, taken) {
    taken = taken || {};
    if (x.kind === 'deed') { if (!rec.deeds) rec.deeds = []; x.lot = null; rec.deeds.push({ id: x.id, name: x.name, from: x.from, saved: !!x.saved, held: !!x.held, plays: x.plays || null, day: x.day | 0 }); rec.things.push(x); return { ok: true, placed: true, thing: x }; }
    if (x.kind === 'person') { addResident(rec, { name: x.name, look: x.look || null, why: x.from ? 'came with ' + x.from : 'came', day: x.day | 0 }); x.lot = null; }
    else if (x.kind === 'prize' || x.kind === 'trophy') { var P = plan(), used = {}; rec.things.forEach(function (y) { if (y.lot != null) used[y.lot] = 1; }); (rec.places || []).forEach(function (y) { used[y.lot] = 1; });
      for (var i = P.lots.length - 1; i >= 0; i--) if (!used[i] && !taken[i]) { x.lot = i; break; }
      if (x.lot == null) x.lot = -1; }   /* no lot left: it is his, kept in the hall (named on the desk) */
    rec.things.push(x);
    note(rec, { kind: 'given', what: x.name, who: x.from || '', day: x.day | 0 });
    return { ok: true, placed: true, thing: x };
  }
  /* on planting, everything that waited is placed */
  function placeWaiting(rec, taken) { var out = []; if (!planted(rec)) return out; var w = rec.waiting.slice(); rec.waiting = [];
    w.forEach(function (x) { out.push(place(rec, x, taken).thing); }); return out; }
  /* ---------------- HIS PLACE'S OWN BUILDINGS (11/17, rules 445, 453): the training yard, the forge, the lookout ----------------
     one of each, on a free lot (never one a build, a prize or another of these holds), standing the day after it is put up */
  function placeRow(id) { return D && D.places && id && id.charAt(0) !== '_' && id !== 'words' ? D.places[id] || null : null; }
  function placeLots(rec, taken) { var used = {}; for (var k in (taken || {})) used[k] = 1;
    (rec.things || []).forEach(function (y) { if (y.kind !== 'build' && y.lot != null && y.lot >= 0) used[y.lot] = 1; }); (rec.places || []).forEach(function (y) { used[y.lot] = 1; }); return used; }   /* a build's lot is the lot book's (taken): a cleared gift build frees its lot */
  function buildPlace(rec, id, lot, day, taken) {
    if (!planted(rec)) return { ok: false, why: 'NOT_PLANTED' };
    var P = placeRow(id); if (!P) return { ok: false, why: 'NOT_A_PLACE' };
    if (!rec.places) rec.places = [];
    if (rec.places.some(function (p) { return p.id === id; })) return { ok: false, why: 'ONE_OF_EACH' };
    if (lot == null || lot < 0 || lot >= plan().lots.length || placeLots(rec, taken)[lot]) return { ok: false, why: 'LOT_TAKEN' };
    var x = { id: id, lot: lot | 0, day: day | 0 }; rec.places.push(x);
    note(rec, { kind: 'built', what: P.name, day: day | 0 }); return { ok: true, place: x };
  }
  function placesOf(rec, day) { return (rec && rec.places || []).map(function (p) { var P = placeRow(p.id) || {}; return { id: p.id, lot: p.lot, day: p.day, done: (day | 0) > (p.day | 0), name: P.name || p.id, piece: P.piece || null, can: P.can || null }; }); }
  /* THE YARD (Battle Brothers' Veteran's Lessons): a man trained gains his share more experience from his next fights; the price is his
     level's. trained() is what the crew screen's after-fight count asks (BOHEMIA_ROSTER_SCREEN __HOME_BASE_TRAINED__) */
  function trainCost(level) { var Y = placeRow('yard') || {}; return Math.max(Y.min | 0 || 2, (Y.per_level || 1) * (level | 0 || 1)); }
  /* lesson: a town's yard hands its own ({ mult, fights }: WORLD 26 12/5, ask row 871, Battle Brothers' three lessons,
     slices/bohemia_town_yard.js); none, his place's yard. One lesson at a time, as Battle Brothers' (one training bonus) */
  function train(store, name, day, lesson) { var Y = lesson && lesson.mult > 0 && lesson.fights > 0 ? lesson : placeRow('yard'); if (!Y || !name) return null; store = store || {};
    if (store[name] && store[name].left > 0) return null; store[name] = { mult: +Y.mult || 1, left: Y.fights | 0, day: day | 0 }; return store; }
  function trained(store, name, xp) { store = store || {}; var t = store[name], x = Math.max(0, Math.round(+xp || 0));
    if (!t || !(t.left > 0)) return { xp: x, store: store, bonus: 0 };
    var out = Math.round(x * (+t.mult || 1)); t.left--; if (t.left <= 0) delete store[name]; return { xp: out, store: store, bonus: out - x }; }
  /* ---------------- HIS PLACE, HIS WAY (HOME BASE 5 11/27, rule 347(c): 'literally every thing in our custom settlement can be
     customized... super easy') ----------------
     rec.look: spots { thingKey: footage lot 1..12 } (where it stands), paint { thingKey: paint id } (records/target/bb/home_base.json
     look.paints; 'bare' is no paint), signs { thingKey: his words, 'gate': ... } (A-Z 0-9 and a little punctuation, look.sign_max),
     jobs { resident name: lot key '3,0' | 'rest' } (who works what), called { resident name: what he calls them }. A thing's key is the screen's 'h<lot>:<id>', so a lot cleared
     and built again is a new thing. Pure: the map keeps it in the home record and saves it with the rest. */
  function lookOf(rec) {
    if (!rec) return null;
    if (!rec.look || typeof rec.look !== 'object') rec.look = {};
    ['spots', 'paint', 'signs', 'jobs', 'called'].forEach(function (k) { if (!rec.look[k] || typeof rec.look[k] !== 'object') rec.look[k] = {}; });
    return rec.look;
  }
  function signText(t) {
    var max = (D && D.look && D.look.sign_max) | 0 || 12;
    return String(t == null ? '' : t).replace(/<[^>]*>/g, '').toUpperCase().replace(/[^A-Z0-9 .,!?'&#\-]/g, '').replace(/\s+/g, ' ').trim().slice(0, max).trim();
  }
  function paintIds() { return ((D && D.look && D.look.paints) || []).map(function (p) { return p.id; }); }
  function setLook(rec, what, key, val) {
    if (!rec || !planted(rec)) return { ok: false, why: 'NOT_PLANTED' };
    var L = lookOf(rec); key = String(key == null ? '' : key);
    if (!key || key.length > 48) return { ok: false, why: 'NO_KEY' };
    if (what === 'spot') {
      if (val == null || val === '') { delete L.spots[key]; return { ok: true }; }
      var n = val | 0; if (n < 1 || n > 12) return { ok: false, why: 'NO_LOT' };
      for (var k in L.spots) if (L.spots[k] === n && k !== key) delete L.spots[k];   /* one lot, one thing: whoever stood there by his word goes back to where it falls */
      L.spots[key] = n; return { ok: true, spot: n };
    }
    if (what === 'paint') {
      var ids = paintIds(); if (ids.indexOf(val) < 0) return { ok: false, why: 'NO_PAINT' };
      if (val === ids[0]) delete L.paint[key]; else L.paint[key] = val; return { ok: true, paint: val };   /* the first paint is the bare one */
    }
    if (what === 'sign') {
      var s = signText(val); if (s) L.signs[key] = s; else delete L.signs[key]; return { ok: true, sign: s };
    }
    if (what === 'called') {   /* a person who lives there, called what he calls them (Battle Brothers: tap the name); the name they came with stays their key */
      var c = String(val == null ? '' : val).replace(/<[^>]*>/g, '').toUpperCase().replace(/[^A-Z0-9 .'\-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20).trim();
      if (c && c !== key) L.called[key] = c; else delete L.called[key]; return { ok: true, called: c || null };
    }
    if (what === 'job') {
      if (val == null || val === '') { delete L.jobs[key]; return { ok: true }; }
      var v = String(val); if (v !== 'rest' && !/^\d+,\d+$/.test(v)) return { ok: false, why: 'NO_JOB' };
      L.jobs[key] = v; return { ok: true, job: v };
    }
    return { ok: false, why: 'NOT_A_CHOICE' };
  }
  /* ---------------- YOUR PLACE IS EASY (HOME BASE 6 11/27, rule 492(a): 'one obvious next step on screen at every moment, said by
     a face') ----------------
     step(c) is the one next thing to do, from what the map knows (c.planted, c.offer, c.onMap, c.inside, c.sheet, c.booked, c.here,
     c.better, c.travelling) and what he pressed (c.open, c.later, c.going, c.target, c.at, c.asked, c.built). It answers
     { id, line, buttons: [{ id, label, gold }] } with the words from home_base.json flow (draft); 'quiet' says nothing and shows
     nothing. Pure: the glass (slices/bohemia_your_place.js) draws it and the gate reads it. */
  function flowWords() { return (D && D.flow) || { lines: {}, why: {}, buttons: {} }; }
  function btn(id, gold) { var B = flowWords().buttons || {}; return { id: id, label: B[id] || id.toUpperCase(), gold: !!gold }; }
  function says(id, vars) { var t = (flowWords().lines || {})[id] || ''; vars = vars || {};
    return String(t).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? String(vars[k]) : ''; }).replace(/\s+/g, ' ').trim(); }
  function step(c) {
    c = c || {}; var F = flowWords(), W = (D && D.words) || {};
    var out = function (id, buttons, vars) { return { id: id, line: id === 'quiet' ? '' : (id === 'sure' ? (W.plant_sure || says(id)) : says(id, vars)), buttons: buttons || [] }; };
    if (c.planted) {
      if (c.booked > 0) {   /* the first build is booked: the flow is done, said once, on his cameras */
        if (c.inside && !c.sheet && c.visit) { var vz = visit(c.visit); if (vz) return vz; }   /* HOME BASE 10 (rule 611): the one thing worth doing here */
        if (c.inside && c.built && !c.sheet) return out('built');
        if (c.onMap && c.away) return out('home', [btn('home', true)]);   /* THE WAY BACK (plan H): away from his place, one button walks him home */
        return out('quiet'); }
      if (c.inside) return out(c.sheet ? 'quiet' : 'inside');                  /* a sheet open is his to read; the line waits */
      if (c.onMap) return out('planted', [btn('in', true)]);
      return out('quiet');
    }
    if (!c.offer) return out('quiet');
    if (c.asked) return out('sure', [btn('plant', true), btn('no')]);
    var g = c.here && c.here.g;
    if (c.going && c.travelling) return out('going');
    /* GROUND ONE (VAMILY rule 658(a), ask row 1206): NO MOUTH PRAISES BAD GROUND. 'This is it' and 'Good ground' are said of good
       ground only; fair ground says what is thin and that it will do; weak ground says what is wrong, worst first, and where better
       might be (WALK THERE the one next thing, PLANT still his), or that nothing better is near. One line id each (flow.lines
       good_fair, good_weak, arrived_fair, arrived_weak), the faults from flow.wrong, all draft */
    var judged = function (base) {
      var v = g.verdict || 'good'; if (v === 'good') return out(base, [btn('plant', true), btn('close')]);
      var key = base + '_' + v, room = (F.line_max_ground || 52), hasBetter = !!(c.better && c.better.g && (TIER_OF[c.better.g.verdict] | 0) > (TIER_OF[v] | 0));
      var where = v === 'weak' ? (hasBetter ? says(c.better.far ? 'better_far' : 'better_way', { dir: String(c.better.dir || '').toLowerCase() }) || says('better_way', { dir: String(c.better.dir || '').toLowerCase() }) : says('better_none')) : '';
      var wrong = wrongWords(g, room - (where ? where.length + 1 : 0) - says(key, { wrong: '', where: '' }).length);
      var o = { id: base, line: says(key, { wrong: wrong, where: where }), buttons: v === 'weak' && hasBetter ? [btn('walk', true), btn('plant_weak'), btn('close')] : [btn('plant', true), btn('close')], verdict: v };
      return o; };
    if (c.going && g && g.ok && c.target && c.at && Math.max(Math.abs(c.at[0] - c.target[0]), Math.abs(c.at[1] - c.target[1])) <= 1) return judged('arrived');
    if (!c.open && !c.going) return c.later ? out('pill', [btn('pill', true)]) : out('offer', [btn('look', true), btn('later')]);
    if (c.picked && c.picked.g) { var pk = c.picked.rank === 0 ? 'pick' : 'spot'; return out(pk, [btn('walk', true), btn('close')], { gives: gives(c.picked.g, (F.line_max || 40) - says(pk, { gives: '' }).length - (says(pk, { gives: '' }) ? 1 : 0)) }); }   /* a mark on the map tapped; the line inside rule 492's cap */
    if (g && g.ok) return judged('good');
    if (c.better) return out('bad', [btn('walk', true), btn('close')], { why: (F.why || {})[c.better.far ? 'far' : ((g && g.why) || 'nothing')] || '', dir: String(c.better.dir || '').toLowerCase() });   /* row 793: far, 'Nothing good near.' and the way */
    return out('none', [btn('close', true)]);   /* the one thing left to do: put it away and walk on */
  }
  /* who says it: his crew's best man (rule 492(b)): the highest level, then the most experience; never him, never the dead; a man
     with no face says nothing. men: [{ name, look, level, xp, main, dead }] */
  function bestMan(men) {
    var c = (men || []).filter(function (m) { return m && m.look && m.name && !m.main && !m.dead; });
    c.sort(function (a, b) { return (b.level || 1) - (a.level || 1) || (b.xp || 0) - (a.xp || 0); });
    return c[0] || null;
  }
  /* ---------------- EARNED, NOT ALL OPEN AT THE START (HOME BASE 6 11/28, rule 497) ----------------
     locks(f): every building of home_base.json unlocks, open or not, by which way, and the line that says how. f, what he has done,
     measured by the map: { verbs: { verbId: anything } (the bosses beaten), residents: [{ why }] (who lives at his place), clout: n,
     plays: { jobKind: count } (jobs done by kind), hired: { followerId: true } (who joined the camp: the person who runs it),
     found: { material: count } (a material brought home; nothing hands one yet, SCAVENGE's finds are the six counts) }. A building
     not in the table is open (nothing earned it shut). Pure. */
  function lockMet(w, f) {
    if (!w) return false;
    if (w.kind === 'boss') return !!(f.verbs && f.verbs[w.verb]);
    if (w.kind === 'lives_there') return (f.residents || []).filter(function (r) { return !w.why || (r && r.why === w.why); }).length >= (w.n || 1);
    if (w.kind === 'clout') return (+f.clout || 0) >= (+w.at || 0);
    if (w.kind === 'job') return ((f.plays || {})[w.plays] | 0) >= (w.n || 1);
    if (w.kind === 'hired') return !!(f.hired && f.hired[w.who]);
    if (w.kind === 'found') return ((f.found || {})[w.what] | 0) >= (w.n || 1);
    /* STAFF 3 11/30 (VAMILY rule 499, his note 3: 'for people to join your retinue, you have to do certain things to unlock that type of
       retinue slot'): the camp followers are earned through this same table of ways, so four more kinds of deed, counted once each by the
       camp book's tally (engine/bohemia_camp.js did/facts): men recruited, fights won (or won against one family: 'beasts'), towns
       stood in, jobs done (any kind; 'job' above is one kind) */
    if (w.kind === 'recruited') return (+f.recruited || 0) >= (w.n || 1);
    if (w.kind === 'won') return (w.family ? ((f.wonBy || {})[w.family] | 0) : (+f.won || 0)) >= (w.n || 1);
    if (w.kind === 'towns') return (+f.towns || 0) >= (w.n || 1);
    if (w.kind === 'jobs') return (+f.jobs || 0) >= (w.n || 1);
    /* STAFF 4 11/30 (VAMILY rule 499(h): 'always think about how battle brothers did it and then we add to it'): each follower's way in
       is now Battle Brothers' own requirement, so two more kinds read the camp book: 'did', any deed it counts by name (f.did, e.g.
       { what: 'mend', n: 5 } for the Blacksmith's 'Repair 5 items at the smith'), and 'most', the most of a thing he has held at once
       (f.most, e.g. { what: 'roster', n: 16 } for the Paymaster's 'Have a roster of 16 men'); { what, all: true } is every one there is
       (f.all[what], the Minstrel's 'Visit every settlement on the map'), never met while the count of all is unknown */
    if (w.kind === 'did' || w.kind === 'most') { var hv = wayHave(w, f); return hv.need > 0 && hv.have >= hv.need; }
    /* HOME BASE THIRTEEN 12/13 (rule 633(b)): the kennel opens when the company has a dog to breed from (f.dogs, dogs in the bag or on a
       belt); the memorial wall when one of his men has died (f.dead) */
    if (w.kind === 'dogs') return (+f.dogs || 0) >= (w.n || 1);
    if (w.kind === 'dead') return (+f.dead || 0) >= (w.n || 1);
    return false;
  }
  /* how far along one way is: { have, need } (the line that says how far he has come) */
  function wayHave(w, f) {
    f = f || {}; if (!w) return { have: 0, need: 1 };
    var need = w.kind === 'clout' ? (+w.at || 0) : (w.n || 1), have = 0;
    if (w.kind === 'recruited') have = +f.recruited || 0; else if (w.kind === 'won') have = w.family ? ((f.wonBy || {})[w.family] | 0) : (+f.won || 0);
    else if (w.kind === 'towns') have = +f.towns || 0; else if (w.kind === 'jobs') have = +f.jobs || 0; else if (w.kind === 'job') have = (f.plays || {})[w.plays] | 0;
    else if (w.kind === 'clout') have = +f.clout || 0; else if (w.kind === 'lives_there') have = (f.residents || []).filter(function (r) { return !w.why || (r && r.why === w.why); }).length;
    else if (w.kind === 'did' || w.kind === 'most') { have = +((w.kind === 'did' ? f.did : f.most) || {})[w.what] || 0; if (w.all) need = +((f.all || {})[w.what]) || 0; }   /* STAFF 4 (rule 499(h)) */
    else if (w.kind === 'dogs') have = +f.dogs || 0; else if (w.kind === 'dead') have = +f.dead || 0;   /* HOME BASE THIRTEEN */
    else have = lockMet(w, f) ? need : 0;
    return { have: Math.min(have, need), need: need };
  }
  function locks(f) {
    var U = (D && D.unlocks) || {}, out = {}; f = f || {};
    Object.keys(U).forEach(function (id) { var u = U[id]; if (id.charAt(0) === '_' || !u || typeof u !== 'object' || Array.isArray(u)) return;
      var way = u.start ? null : (u.by || []).filter(function (w) { return lockMet(w, f); })[0] || null;
      out[id] = { open: !!u.start || !!way, by: u.start ? 'start' : way ? way.kind : null, how: u.how || '', short: u.short || '' }; });
    return out;
  }
  function isOpen(L, id) { return !L || !L[id] || !!L[id].open; }
  /* ---------------- PLAN G, THE FIRST DESK SHORT (HOME BASE 7 12/4; the stranger's walk, moment 10: the first desk was twelve builds
     and four of his own buildings, a cost row and a gives row each, the chips, the bill, who lives there, NAME IT: 'a lot to read for a
     first build; nothing says which one first or why') ----------------
     firstDesk(L, booked): until his first build is booked (booked: the map's own count, homeFlowFacts), the desk shows THREE, the ones
     flow.first_desk names (food, water, a wall: what a crew puts up first on bare ground) that are open (locks L), filled from the
     cheapest open builds if a modder's table shuts one; then MORE. null once anything is booked: the whole desk from then on. Pure. */
  /* __ONE_CLEAN_PLAN__ (HOME BASE TWELVE 12/13, VAMILY rule 633(a)(b), Paolo 12/12: 'It's like disconfigured. It's like some Frankenstein
     ugly shit'). After his first build an empty lot offers THREE: the builds that fix the pains he has now (Battle Brothers' retinue: each
     chair fixes a pain of the road), never sixteen tiles. f: { standing: [ids], booked: [ids], foodDays, wounded, bats, meat, bag, raids }.
     Every weight is home_base.json pains.urgency (TUNING's shapes); a build already standing for a pain halves that pain; ties to the
     cheaper; only builds open to him (isOpen) and not standing or going up. Returns [{ id, pain, fix, score }] (pure). */
  function painDesk(L, f, all) {
    if (!D || !D.builds || !D.pains || !D.pains.rows) return null; f = f || {};
    var P = D.pains, R = P.rows, U = P.urgency || {}, have = {}, hurt = {}, pick = function (a, i, d) { return a && a[i] != null ? +a[i] : d; };
    (f.standing || []).concat(f.booked || [], f.places || []).forEach(function (id) { have[id] = 1; if (R[id]) hurt[R[id].pain] = (hurt[R[id].pain] | 0) + 1; });
    var fd = f.foodDays, bt = f.bats, urg = {
      food: fd == null ? pick(U.food, 2, 1) : fd < pick(U.food_days, 0, 3) ? pick(U.food, 0, 3) : fd < pick(U.food_days, 1, 7) ? pick(U.food, 1, 2) : pick(U.food, 2, 1),
      water: hurt.water ? pick(U.water, 1, 1) : pick(U.water, 0, 2),
      raids: f.raids ? pick(U.raids, 1, 3) : pick(U.raids, 0, 2.2),
      wounds: (f.wounded | 0) > 0 ? pick(U.wounds, 0, 3) : pick(U.wounds, 1, 0.6),
      batteries: bt == null ? pick(U.batteries, 1, 1.5) : bt < pick(U.bats, 0, 100) ? pick(U.batteries, 0, 2.5) : bt < pick(U.bats, 1, 300) ? pick(U.batteries, 1, 1.5) : pick(U.batteries, 2, 0.8),
      meat: (f.meat | 0) > 0 ? pick(U.meat, 0, 2.5) : pick(U.meat, 1, 0.6),
      carry: (f.bag | 0) >= (+U.bag || 4) ? pick(U.carry, 0, 1.6) : pick(U.carry, 1, 0.6),
      trade: +U.trade || 0.5, seed: +U.seed || 0.4,
      /* HOME BASE THIRTEEN 12/13 (rule 633(a)(b)): the new pains, and his own buildings on the same desk */
      dogs: (f.dogs | 0) > 0 ? pick(U.dogs, 1, 0.5) : pick(U.dogs, 0, 1.4),
      grief: (f.dead | 0) > 0 ? pick(U.grief, 0, 2.6) : pick(U.grief, 1, 0),
      xp: (f.green | 0) >= 2 ? pick(U.xp, 0, 1.8) : pick(U.xp, 1, 0.8),
      rounds: f.rounds != null && f.rounds < (+U.rounds_low || 20) ? pick(U.rounds, 0, 1.7) : pick(U.rounds, 1, 0.6) };
    var row = function (id) { var b = D.builds[id]; if (b && typeof b === 'object' && !Array.isArray(b) && 'cost' in b) return { kind: 'build', r: b };
      var pl = D.places && D.places[id]; if (pl && typeof pl === 'object' && 'cost' in pl && !pl.auto) return { kind: 'place', r: pl }; return null; };
    var cost = function (id) { var c = (row(id) || { r: {} }).r.cost || {}, n = 0; for (var k in c) n += c[k] | 0; return n; };
    var out = Object.keys(R).filter(function (id) { return id.charAt(0) !== '_' && row(id) && !have[id] && isOpen(L, id); })
      .map(function (id) { var p = R[id].pain, u = urg[p] != null ? urg[p] : 0.5; return { id: id, kind: row(id).kind, pain: p, fix: R[id].fix, score: Math.round(100 * u / (1 + (hurt[p] | 0))) / 100 }; })
      .filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return (b.score - a.score) || (cost(a.id) - cost(b.id)); });
    return all ? out : out.slice(0, 3);
  }
  /* NEXT TO EARN (HOME BASE THIRTEEN 12/13, rule 497(c) inside rule 633(a)): of everything still shut, the ONE he is closest to (the best
     of its ways, have over need), with the line that says how; the desk shows only this one, never a wall of greyed tiles. Pure. */
  function nextEarn(L, f) {
    var U = (D && D.unlocks) || {}, best = null; f = f || {};
    Object.keys(U).forEach(function (id) { var u = U[id]; if (id.charAt(0) === '_' || !u || typeof u !== 'object' || Array.isArray(u) || u.start) return;
      if (isOpen(L, id) && L && L[id]) return; if (L && !L[id]) return;
      var r = 0; (u.by || []).forEach(function (w) { var h = wayHave(w, f); if (h.need > 0) r = Math.max(r, h.have / h.need); });
      if (!best || r > best.r) best = { id: id, r: r, how: u.how || '', short: u.short || '' }; });
    return best;
  }
  /* ---------------- PEOPLE AT HIS GATE (HOME BASE THIRTEEN 12/13, VAMILY rule 633(d); MORBID ONE's L6: a kind act has a price) ----------
     gateTick(rec, day): every strangers.every days (the first not before first_day after planting) one of strangers.who comes and waits
     strangers.waits days; returns { came } or { gone } (he did not answer in time) or null. gateAnswer(rec, yes, day): in, they live there
     (a resident, why 'gate'); away, they go on (rec.turned). mouths(rec, food): what the people who live there eat this morning out of
     food, and who leaves when they have gone hungry one.plan mouths.leave_after mornings running (the last let in). All pure. */
  function op() { return (D && D.one_plan) || {}; }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function gateTick(rec, day) {
    var G = op().strangers; if (!G || !planted(rec) || !Array.isArray(G.who) || !G.who.length) return null; day = day | 0;
    if (rec.gate) { if (day > (rec.gate.until | 0)) { var g0 = rec.gate; rec.gate = null; rec.gateLast = day; (rec.turned = rec.turned || []).push({ name: g0.name, day: day, how: 'gone' }); return { gone: g0 }; } return null; }
    var since = day - ((rec.gateLast != null ? rec.gateLast : rec.planted.day) | 0);
    if (day - (rec.planted.day | 0) < (G.first_day | 0) || since < (G.every | 0 || 4)) return null;
    var met = {}; (rec.residents || []).forEach(function (r) { met[r.name] = 1; }); (rec.turned || []).forEach(function (t) { met[t.name] = 1; });
    var left = G.who.filter(function (w) { return w && w.name && !met[w.name]; }); if (!left.length) return null;
    var w = left[hash((rec.seed || '') + ':gate:' + day) % left.length];
    rec.gate = { name: w.name, line: w.line, day: day, until: day + Math.max(1, G.waits | 0 || 2) };
    return { came: rec.gate };
  }
  function gateAnswer(rec, yes, day) {
    if (!rec || !rec.gate) return { ok: false, why: 'NOBODY' }; var g = rec.gate; rec.gate = null; rec.gateLast = day | 0;
    if (yes) { var ok = addResident(rec, { name: g.name, why: 'gate', day: day | 0 }); return { ok: !!ok, in: true, name: g.name }; }
    (rec.turned = rec.turned || []).push({ name: g.name, day: day | 0, how: 'away' }); return { ok: true, in: false, name: g.name };
  }
  function mouths(rec, food) {
    var M = op().mouths || {}, per = +M.per_mouth || 1, n = (rec && rec.residents || []).length, want = n * per; food = Math.max(0, food | 0);
    if (!n) { if (rec) rec.hungry = 0; return { eat: 0, n: 0, short: 0, left: null }; }
    if (food >= want) { rec.hungry = 0; return { eat: want, n: n, short: 0, left: null }; }
    rec.hungry = (rec.hungry | 0) + 1; var out = { eat: food, n: n, short: want - food, left: null };
    if (rec.hungry >= (M.leave_after | 0 || 2)) { var i = rec.residents.length - 1; for (var k = rec.residents.length - 1; k >= 0; k--) if (rec.residents[k].why === 'gate') { i = k; break; }
      out.left = rec.residents.splice(i, 1)[0].name; rec.hungry = 0; (rec.turned = rec.turned || []).push({ name: out.left, day: rec.lastDay | 0, how: 'left' }); }
    return out;
  }
  /* ---------------- IT CAN BE HIT (HOME BASE THIRTEEN 12/13, VAMILY rule 633(e), rule 353's dread) ----------------
     raidStars(f): his place's stars against a crew: the wall's rank guard (f.guard), +1 a lookout standing, +1 for every one.plan raid.per_star
     people living there. crewStars(power): ceil(power / power_per_star), at least 1. raidHit(rec, f, crew, rnd): it is HIS, never taken: held
     when its stars are at least the crew's; else the cheapest thing standing burns (f.standing [{ key, id, cost }]: the map takes it off its
     lot and keeps the lot burned until REBUILD), raid.take of what is in the shed goes, and raid.dies of the time one who lives there dies.
     rec.damage is what the first of his people to see him says when he walks in. Pure but for rnd (0..1, the map's seeded roll). */
  function raidStars(f) { var Rd = op().raid || {}; f = f || {}; return (f.guard | 0) + (f.lookout ? 1 : 0) + Math.floor((f.residents | 0) / Math.max(1, Rd.per_star | 0 || 3)); }
  function crewStars(power) { var Rd = op().raid || {}; return Math.max(1, Math.ceil((+power || 0) / Math.max(0.1, +Rd.power_per_star || 2))); }
  function raidHit(rec, f, crew, rnd) {
    var Rd = op().raid || {}; f = f || {}; crew = crew || {}; rnd = typeof rnd === 'function' ? rnd : Math.random;
    var mine = raidStars(f), theirs = crewStars(crew.power), out = { held: mine >= theirs, stars: mine, crew: theirs, from: crew.from || '', day: crew.day | 0 };
    if (out.held) { rec.damage = { day: out.day, from: out.from, held: true }; return out; }
    var st = (f.standing || []).slice().sort(function (a, b) { return (a.cost | 0) - (b.cost | 0); }), b = st[0] || null;
    if (b) { out.burn = { key: b.key, id: b.id, name: b.name || b.id }; (rec.burned = rec.burned || {})[b.key] = { id: b.id, day: out.day, name: b.name || b.id }; }
    var H = storeHeld(rec), nTake = Math.floor(H.length * (+Rd.take || 0)); if (nTake > 0) { rec.store = H.slice(nTake); out.took = nTake; }
    if ((rec.residents || []).length && rnd() < (+Rd.dies || 0)) { var i = Math.floor(rnd() * rec.residents.length) % rec.residents.length; out.dead = rec.residents.splice(i, 1)[0].name; note(rec, { kind: 'died', who: out.dead, day: out.day }); }
    rec.damage = { day: out.day, from: out.from, held: false, burn: out.burn || null, took: out.took || 0, dead: out.dead || null };
    return out;
  }
  function rebuilt(rec, key) { if (rec && rec.burned && rec.burned[key]) { delete rec.burned[key]; return true; } return false; }
  /* ---------------- IT LOOKS BETTER AS IT GROWS (HOME BASE THIRTEEN 12/13, VAMILY rule 633(f)) ----------------
     tierOf(n, roof, solar): where his people sleep: 0 tents, 1 shacks (n >= tiers.shacks), 2 the house taken back (n >= tiers.reclaimed or a
     roof stands), 3 that house lit (2 and a solar panel stands). n: what stands at his place. Pure. */
  function tierOf(n, roof, solar) { var T = op().tiers || {}; n = n | 0; var t = n >= (T.reclaimed | 0 || 6) || roof ? 2 : n >= (T.shacks | 0 || 3) ? 1 : 0; if (t === 2 && solar) t = 3; return t; }
  function tierNeed(t) { var T = op().tiers || {}; return t === 0 ? (T.shacks | 0 || 3) : t === 1 ? (T.reclaimed | 0 || 6) : 0; }
  /* ---------------- THE KENNEL (rule 633(b), rule 630): a dog every rank `every` days, kept in the run up to `holds` ---------------- */
  function kennelTick(rec, day, eff) { eff = eff || {}; var K = rec.kennel || (rec.kennel = { since: day | 0, ready: 0 }), every = Math.max(1, eff.every | 0 || 6), holds = Math.max(1, eff.holds | 0 || 1);
    var born = 0; while ((day | 0) - (K.since | 0) >= every) { K.since = (K.since | 0) + every; if (K.ready < holds) { K.ready++; born++; } }
    return { ready: K.ready, born: born, next: Math.max(0, every - ((day | 0) - (K.since | 0))) }; }
  function kennelTake(rec) { var K = rec && rec.kennel; if (!K || !(K.ready > 0)) return { ok: false, why: 'NONE' }; K.ready--; return { ok: true, left: K.ready }; }
  function firstDesk(L, booked) {
    if (!D || !D.builds || (booked | 0) > 0) return null;
    var want = (D.flow && D.flow.first_desk && D.flow.first_desk.show) || [], out = [], cost = function (id) { var c = D.builds[id].cost || {}, n = 0; for (var k in c) n += c[k] | 0; return n; };
    var ok = function (id) { var b = D.builds[id]; return id && id.charAt(0) !== '_' && b && typeof b === 'object' && !Array.isArray(b) && 'cost' in b && isOpen(L, id) && out.indexOf(id) < 0; };   /* a build row has a cost (the table also keeps the families' names) */
    want.forEach(function (id) { if (out.length < 3 && ok(id)) out.push(id); });
    Object.keys(D.builds).filter(ok).sort(function (a, b) { return cost(a) - cost(b); }).forEach(function (id) { if (out.length < 3) out.push(id); });
    return out;
  }
  /* ---------------- THE COOL PLACE (HOME BASE 9 12/6, VAMILY rule 535(b): 'sealed and kept cool (... a cellar at his place) longer
     still'; research records/BOHEMIA_HOME_BASE_THE_COOL_PLACE_12_6_26.md) ----------------
     One hold at his place (rec.cool, a list of the stash's own cut items). A build whose row names a 'cool' kind (the shed's cellar,
     the cold room) makes the hold a cool place while it stands; the best one standing sets the pace (K = carcass.json meat_stash.cool:
     {cellar, coldroom, sealed}, ECONOMY's numbers). A cut down there keeps the one clock a cut keeps (ageFn, bohemia_carcass.js age),
     its minutes divided by the pace. Pure. */
  function coolKinds() { var out = {}; if (!D || !D.builds) return out; for (var id in D.builds) { var b = D.builds[id]; if (b && typeof b === 'object' && b.cool) out[id] = String(b.cool); } return out; }
  function num(v) { return +(v && typeof v === 'object' ? v.value : v) || 0; }
  /* the cool place standing: standing = the ids of the builds standing at his place; the slowest pace wins; null when none stands */
  function coolHere(standing, K) {
    var ks = coolKinds(), best = null; (standing || []).forEach(function (id) { var k = ks[id]; if (!k) return; var f = num(K && K[k]); if (f > 1 && (!best || f > best.pace)) best = { id: id, kind: k, pace: f }; });
    return best; }
  function coolPace(it, here, K) { if (!here) return 1; return here.pace * (it && it.sealed ? Math.max(1, num(K && K.sealed) || 1) : 1); }
  function coolHeld(rec) { return (rec && rec.cool) || []; }
  /* the stash's cuts in: what goes down (meat only) and what stays in the stash; refused with no cool place standing */
  function coolPut(rec, bag, here) {
    if (!rec || !planted(rec)) return { ok: false, why: 'NOT_PLANTED' }; if (!here) return { ok: false, why: 'NO_COOL_PLACE' };
    var down = [], keep = []; (bag || []).forEach(function (it) { (it && it.kind === 'meat' ? down : keep).push(it); });
    if (!down.length) return { ok: false, why: 'NO_MEAT' };
    rec.cool = coolHeld(rec).concat(down); return { ok: true, n: down.length, bag: keep };
  }
  /* back up into the stash: the cut that turns first comes up first (to sell it first), as many as the stash has room for */
  function coolTake(rec, room) {
    var H = coolHeld(rec).slice().sort(function (a, b) { return (a.fresh | 0) - (b.fresh | 0); }), n = Math.max(0, Math.min(H.length, room | 0));
    if (!H.length) return { ok: false, why: 'NOTHING_HELD', up: [] }; if (!n) return { ok: false, why: 'STASH_FULL', up: [] };
    var up = H.slice(0, n); rec.cool = H.slice(n); return { ok: true, n: n, up: up };
  }
  /* the clock: every cut down there 'mins' older at the place's pace; what ran out is gone (counted) */
  function coolAge(rec, mins, here, K, ageFn) {
    var H = coolHeld(rec), gone = 0; if (!H.length || !(mins > 0) || typeof ageFn !== 'function') return 0;
    rec.cool = H.filter(function (it) { if (ageFn(it, mins / coolPace(it, here, K))) return true; gone++; return false; });
    return gone;
  }
  /* ---------------- THE WEB AT HIS DOOR (HOME BASE 9 12/6, VAMILY rule 527: 'the leaders of settlements interacting with each other...
     I want the world to feel like it's interacting'; the brief: when the leaders' web touches his place, an envoy can come to his door and
     a feud can reach it; research records/BOHEMIA_HOME_BASE_THE_WEB_AT_HIS_DOOR_12_6_26.md) ----------------
     The web's acts (engine/bohemia_leaders.js hist: {n, day, act, a, b, c}) between towns near his place call a man to his gate: a FEUD
     asks whose side his gate is on, a feast, a trade or a debt asks for what his place makes. One man at a time; he waits wait_days.
     A side or a second NO marks that town OWED: its crew comes (the map sends the raid he knows). Words and numbers: home_base.json
     callers. Pure: rec.calls = { open, seen, no: {town: n}, owed: [town] }. */
  function callers() { return (D && D.callers) || {}; }
  function callsOf(rec) { if (!rec.calls) rec.calls = { open: null, seen: -1, no: {}, owed: [] }; return rec.calls; }
  function owe(K, town) { if (K.owed.indexOf(town) < 0) K.owed.push(town); }
  /* near: {town: blocks from his place}; acts: the web's acts up to today */
  function callTick(rec, acts, near, day) {
    var C = callers(), out = { opened: null, left: null }; if (!rec || !planted(rec)) return out;
    var K = callsOf(rec), wait = +C.wait_days || 3, R = +C.near_blocks || 14, since = Math.max((rec.planted.day | 0), day - wait);
    if (K.open && day - K.open.day >= wait) { var t = K.open.town; K.no[t] = (K.no[t] | 0) + 1; out.left = K.open; if (K.no[t] >= (+C.no_twice || 2)) owe(K, t); K.open = null; }   /* silence is a no */
    var pick = null;
    (acts || []).forEach(function (A) {
      if (!A || A.day > day || (A.n | 0) <= K.seen) return;
      if (!K.open && !pick && A.day >= since) {
        var kind = A.act === 'feud' ? 'side' : (C.ask && C.ask[A.act]) ? A.act : null, da = near[A.a], db = near[A.b];
        if (kind && A.a && A.b && (da <= R || db <= R)) {
          var ea = da == null ? 1e9 : da, eb = db == null ? 1e9 : db, from = kind === 'side' ? (ea <= eb ? A.a : A.b) : (ea <= R ? A.a : A.b);
          pick = { n: A.n | 0, kind: kind, act: A.act, town: from, other: from === A.a ? A.b : A.a, day: day }; } }
    });
    (acts || []).forEach(function (A) { if (A && A.day <= day && (A.n | 0) > K.seen) K.seen = A.n | 0; });
    if (pick) { K.open = pick; out.opened = pick; }
    return out;
  }
  /* what his answer does: who hears what (the towns' bars, relations.json acts), what leaves his supplies, which town's crew comes */
  function callChoices(call, have, noes) {
    var C = callers(), W = C.words || {}; if (!call) return [];
    if (call.kind === 'side') return [{ id: 'a', label: String(call.town).toUpperCase(), town: call.town, sub: fillW(W.side_sub || '{against} COMES FOR YOU', { against: String(call.other).toUpperCase() }) },
      { id: 'b', label: String(call.other).toUpperCase(), town: call.other, sub: fillW(W.side_sub || '{against} COMES FOR YOU', { against: String(call.town).toUpperCase() }) },
      { id: 'nobody', label: W.nobody || "NOBODY'S", sub: W.nobody_sub || 'BOTH OF THEM REMEMBER' }];   /* what each does, said on it (the research: a choice he can read the price of) */
    var g = (C.ask[call.kind] || {}).goods || {}, short = Object.keys(g).some(function (k) { return ((have || {})[k] | 0) < (g[k] | 0); });
    return [{ id: 'give', label: fillW(W.give || 'GIVE {goods}', { goods: goodsSay(g) }), goods: g, off: short, short: short ? fillW(W.short || 'YOU HAVE {have}', { have: goodsSay(pickGoods(have, g)) }) : null, sub: W.give_sub || 'THEY OWE YOU' },
      { id: 'no', label: W.no || 'NO', sub: fillW(((noes | 0) + 1 >= (+C.no_twice || 2) ? W.no_sub_twice : W.no_sub) || '', { town: String(call.town).toUpperCase() }) }];   /* noes: his NOs to this town so far; the one that sends their crew says so */
  }
  function goodsSay(g) { return Object.keys(g || {}).map(function (k) { return (g[k] | 0) + ' ' + String(k).toUpperCase(); }).join(' '); }
  function pickGoods(have, g) { var o = {}; for (var k in g) o[k] = (have || {})[k] | 0; return o; }
  function fillW(t, v) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? String(v[k]) : m; }); }
  function callAnswer(rec, choice, have) {
    var C = callers(), R = C.rel || {}, K = callsOf(rec), call = K.open; if (!call) return { ok: false, why: 'NOBODY_THERE' };
    var ch = callChoices(call, have, (K.no || {})[call.town]).filter(function (c) { return c.id === choice; })[0]; if (!ch) return { ok: false, why: 'NOT_A_CHOICE' };
    if (ch.off) return { ok: false, why: 'SHORT' };
    var out = { ok: true, call: call, choice: choice, hear: [], take: null, crew: null };
    if (call.kind === 'side') {
      if (choice === 'nobody') { out.hear.push({ town: call.town, act: R.nobody || 'negotiation_fail' }, { town: call.other, act: R.nobody || 'negotiation_fail' }); }
      else { var side = ch.town, against = side === call.town ? call.other : call.town; out.hear.push({ town: side, act: R.side || 'favor' }, { town: against, act: R.against || 'offensive_action' }); out.crew = against; owe(K, against); }
    } else if (choice === 'give') { out.hear.push({ town: call.town, act: R.give || 'civilian_contract_poor' }); out.take = ch.goods; }
    else { out.hear.push({ town: call.town, act: R.no || 'negotiation_fail' }); K.no[call.town] = (K.no[call.town] | 0) + 1; if (K.no[call.town] >= (+C.no_twice || 2)) { owe(K, call.town); out.crew = call.town; } }
    K.open = null; return out;
  }
  /* ---------------- HOME BASE 10 12/12 (VAMILY rule 611, 568, 566(b), 584(c); research
     records/BOHEMIA_HOME_BASE_TEN_A_PLACE_WORTH_GOING_HOME_TO_12_12_26.md): HIS PLACE GROWS IN RANKS ----------------
     Battle Brothers' retinue on his ground: five of his things (the yard, the forge, the lookout, the shed, the roof) grow from rank I (as
     built) to II and III, each paid in batteries (never under the floor, rule 566(b)) and standing days later; what a rank gives is its
     row in home_base.json ranks (TUNING's numbers). rec.ranks[id] = { rank, up: { to, day, paid, at } }; rec.rankNews: finished, unseen.
     THE STOREHOUSE (584(c)): the shed holds what the crew drops (rec.store, its room the shed's rank). THE HOARD (568): a boss's
     hoard waits at his gate (rec.hoard) until he takes it home. Pure: the map pays, stands and saves. */
  function rankData() { return (D && D.ranks) || null; }
  function rankRow(id) { var R = rankData(); return R && R.things && id && R.things[id] ? R.things[id] : null; }
  function rankIds() { var R = rankData(); return R && R.things ? Object.keys(R.things).filter(function (k) { return k.charAt(0) !== '_'; }) : []; }
  function rankRec(rec, id) { if (!rec.ranks) rec.ranks = {}; return rec.ranks[id] || (rec.ranks[id] = { rank: 1, up: null }); }
  function rankEffAt(row, n) { var o = {}; (row.ranks || []).slice(0, Math.max(1, n)).forEach(function (r) { for (var k in r) if (k !== 'cost' && k !== 'days' && k.charAt(0) !== '_') o[k] = r[k]; }); return o; }
  /* the finished ones stand: called on every look (state, a visit, the morning) */
  function rankSettle(rec, day) { var out = []; if (!rec || !rec.ranks) return out;
    for (var id in rec.ranks) { var r = rec.ranks[id], row = rankRow(id); if (!r || !r.up || (day | 0) < (r.up.day | 0)) continue;
      r.rank = r.up.to; var nm = row && row.names ? row.names[r.rank - 1] : id; out.push({ id: id, rank: r.rank, name: nm, day: r.up.day | 0 });
      note(rec, { kind: 'ranked', what: nm, day: r.up.day | 0 }); r.up = null; }
    if (out.length) { if (!rec.rankNews) rec.rankNews = []; out.forEach(function (x) { rec.rankNews.push(x); }); }
    return out; }
  /* how many days the rank a thing is going up to takes (its row's `days`, at least one) */
  function rankLen(row, to) { var s = row && row.ranks ? row.ranks[(to | 0) - 1] : null; return Math.max(1, (s && s.days) | 0 || 1); }
  function rankOf(rec, id, day) { var row = rankRow(id); if (!row) return null; var r = rec && rec.ranks && rec.ranks[id] ? rec.ranks[id] : { rank: 1, up: null };
    var n = r.rank | 0 || 1, max = (row.ranks || []).length, nx = n < max ? row.ranks[n] : null;
    /* HOME DAYS ONE (ask row 1309): what is left is never more than the rank's own days (mend() below puts the record right; this is
       the card's floor, so no card can ever read 47 for a 2-day rank) */
    return { id: id, rank: n, max: max, name: row.names ? row.names[n - 1] : id, of: row.of, eff: rankEffAt(row, n),
             up: r.up ? { to: r.up.to, day: r.up.day, left: Math.max(0, Math.min(rankLen(row, r.up.to), (r.up.day | 0) - (day | 0))), name: row.names ? row.names[r.up.to - 1] : id } : null,
             next: nx ? { rank: n + 1, cost: nx.cost | 0, days: nx.days | 0, name: row.names ? row.names[n] : id, eff: rankEffAt(row, n + 1), line: (row.lines || [])[n] || '' } : null }; }
  function rankEff(rec, id) { var row = rankRow(id); if (!row) return {}; var n = rec && rec.ranks && rec.ranks[id] ? rec.ranks[id].rank | 0 || 1 : 1; return rankEffAt(row, n); }
  /* stands: the map says the thing stands at his place (built and done); have: his batteries */
  function rankUp(rec, id, day, have, stands) {
    if (!planted(rec)) return { ok: false, why: 'NOT_PLANTED' };
    var row = rankRow(id); if (!row) return { ok: false, why: 'NO_RANKS' };
    if (!stands) return { ok: false, why: 'NOT_STANDING' };
    rankSettle(rec, day); var r = rankRec(rec, id);
    if (r.up) return { ok: false, why: 'GOING_UP', day: r.up.day };
    var n = r.rank | 0 || 1, nx = (row.ranks || [])[n]; if (!nx) return { ok: false, why: 'TOP' };
    var floor = num(rankData().floor) || 0, cost = Math.max(floor, nx.cost | 0);
    if ((have | 0) < cost) return { ok: false, why: 'SHORT', cost: cost };
    r.up = { to: n + 1, day: (day | 0) + Math.max(1, nx.days | 0), paid: cost, at: day | 0 };
    note(rec, { kind: 'ranking', what: row.names ? row.names[n] : id, day: day | 0 });
    return { ok: true, cost: cost, to: n + 1, ready: r.up.day, name: row.names ? row.names[n] : id }; }
  function rankNews(rec, take) { var o = (rec && rec.rankNews) || []; if (take && rec) rec.rankNews = []; return o.slice(); }
  /* THE STOREHOUSE: room is the shed's rank's holds (0 with no shed standing) */
  function storeHeld(rec) { return (rec && rec.store) || []; }
  function storeRoom(rec, stands) { if (!stands) return 0; var h = rankEff(rec, 'shed').holds | 0; return Math.max(0, h - storeHeld(rec).length); }
  /* bag: the company's stash (items); keep(it) true for what stays on the road; returns what stays in the bag */
  function storeDrop(rec, bag, stands, keep) {
    if (!planted(rec)) return { ok: false, why: 'NOT_PLANTED' }; if (!stands) return { ok: false, why: 'NO_STORE' };
    var room = storeRoom(rec, stands); if (!room) return { ok: false, why: 'FULL' };
    var stay = [], down = []; (bag || []).forEach(function (it) { if (!it || (keep && keep(it)) || down.length >= room) stay.push(it); else down.push(it); });
    if (!down.length) return { ok: false, why: 'NOTHING' };
    rec.store = storeHeld(rec).concat(down); return { ok: true, n: down.length, bag: stay, left: storeRoom(rec, stands) }; }
  function storeTake(rec, i, room) { var H = storeHeld(rec); i = i | 0; if (!H[i]) return { ok: false, why: 'NOTHING' }; if (!(room > 0)) return { ok: false, why: 'STASH_FULL' };
    var it = H.splice(i, 1)[0]; rec.store = H; return { ok: true, item: it }; }
  /* THE HOARD (568): only a planted place holds it; the purse otherwise (the caller's) */
  function hoardAdd(rec, h) { if (!planted(rec)) return { ok: false, why: 'NOT_PLANTED' }; if (!h || !(h.batteries > 0)) return { ok: false, why: 'NOTHING' };
    if (!rec.hoard) rec.hoard = []; if (h.id && rec.hoard.some(function (x) { return x.id === h.id; })) return { ok: true, again: true };
    var x = { id: h.id || null, from: String(h.from || ''), word: String(h.word || 'HIS HOARD'), batteries: h.batteries | 0, day: h.day | 0 }; rec.hoard.push(x);
    note(rec, { kind: 'hoard', what: x.word, who: x.from, day: x.day }); return { ok: true, hoard: x }; }
  function hoardHeld(rec) { return (rec && rec.hoard) || []; }
  function hoardTake(rec) { var H = hoardHeld(rec); if (!H.length) return { ok: false, why: 'NOTHING' }; var n = H.reduce(function (m, x) { return m + (x.batteries | 0); }, 0); rec.hoard = []; return { ok: true, batteries: n, from: H.map(function (x) { return x.from; }) }; }
  /* THE VISIT (rule 611(b)): the one thing worth saying when he walks in; v = { hoard, news, drop, can } from the map */
  function visit(v) { v = v || {}; var W = (rankData() && rankData().words) || {};
    var f = function (t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? String(o[k]) : ''; }); };
    if (v.hoard && v.hoard.batteries > 0) return { id: 'hoard', line: f(W.visit_hoard, { from: v.hoard.from, n: v.hoard.batteries }), buttons: [{ id: 'take', label: f(W.take || 'TAKE {n}', { n: v.hoard.batteries }), gold: true }] };   /* the line inside rule 492's 40, the amount on the button */
    if (v.news && v.news.name) return { id: 'ranked', line: f(W.visit_ranked, { what: v.news.name }), buttons: [] };
    if (v.drop > 0) return { id: 'drop', line: f(W.visit_drop, { n: v.drop }), buttons: [{ id: 'drop', label: W.drop || 'DROP IT OFF', gold: true }] };
    if (v.can && v.can.name) return { id: 'can_rank', line: f(W.visit_can, { what: v.can.thing, to: v.can.name, n: v.can.cost }), buttons: [] };
    return null; }
  /* ---------------- HOME DAYS ONE 12/16 (ask row 1309; Paolo 12/16, his place's garden card: '47 days for garden bed?') ----------------
     HIS PLACE NEVER RUNS AHEAD OF THE DAY CLOCK. Every timer in this record is a day of the map's clock. MEASURED (records/
     BOHEMIA_HOME_DAYS_ONE_THE_47_DAY_GARDEN_12_16_26.md): an older save of the game came back over a newer place (an old tab of the game
     wrote its day-3 save over the day-48 game; his place lived in its own key and kept the day-48 rank), so THE BEDS, a 2-day rank paid on
     day 48 and ready on day 50, read GOING UP 47 DAYS on day 3. The map now carries the place inside the one save (its __HIS_PLACE_RIDES_
     THE_SAVE__) and an old tab never writes over a newer game (engine/bohemia_save.js); mend() is the repair for a record already broken on
     his phone, and the floor under every load: a rank going up is never more than its own days off and was never paid after today; a
     place he built, the run's next dog, the man at the gate, a caller's wait and the day he planted are never after today. Silent (he is
     told nothing: the record is put right). Returns what it moved (empty when the place and the clock agree). Pure. */
  function mend(rec, day) {
    var out = []; if (!rec) return out; day = day | 0; if (day < 1) return out;
    var fix = function (what, was, now) { out.push({ what: what, was: was | 0, now: now }); return now; };
    if (rec.ranks) for (var id in rec.ranks) { var r = rec.ranks[id], row = rankRow(id); if (!r || !r.up || !row) continue; var len = rankLen(row, r.up.to);   /* no rank table yet: its length is unknown, left for the mend after it loads */
      if (r.up.at != null && (r.up.at | 0) > day) r.up.at = fix('rank ' + id + ' paid', r.up.at, day);
      if ((r.up.day | 0) - day > len) r.up.day = fix('rank ' + id + ' ready', r.up.day, day + len); }
    (rec.places || []).forEach(function (p) { if (p && (p.day | 0) > day) p.day = fix('place ' + p.id, p.day, day); });
    if (rec.kennel && (rec.kennel.since | 0) > day) rec.kennel.since = fix('kennel', rec.kennel.since, day);
    if (rec.planted && (rec.planted.day | 0) > day) rec.planted.day = fix('planted', rec.planted.day, day);
    if (rec.gateLast != null && (rec.gateLast | 0) > day) rec.gateLast = fix('gate last', rec.gateLast, day);
    if (rec.gate) { var gw = Math.max(1, (op().strangers || {}).waits | 0 || 2);
      if ((rec.gate.day | 0) > day) rec.gate.day = fix('gate came', rec.gate.day, day);
      if ((rec.gate.until | 0) - day > gw) rec.gate.until = fix('gate waits', rec.gate.until, day + gw); }
    if (rec.calls && rec.calls.open && (rec.calls.open.day | 0) > day) rec.calls.open.day = fix('caller', rec.calls.open.day, day);
    return out;
  }
  /* the map sends the crews it owes, once each */
  function callOwed(rec) { var K = callsOf(rec), o = K.owed.slice(); K.owed = []; return o; }
  function save(rec) { try { return JSON.stringify(rec); } catch (e) { return null; } }
  function load(txt, seed) {
    var r = null; try { r = JSON.parse(txt || 'null'); } catch (e) { r = null; }
    if (!r || r.v !== 1 || (seed != null && r.seed !== String(seed))) return make(seed);   /* a new game is a new home */
    if (!r.residents) r.residents = []; if (!r.ranks) r.ranks = {}; if (!r.store) r.store = []; if (!r.hoard) r.hoard = []; if (!r.prizes) r.prizes = {}; if (!r.lots) r.lots = {}; if (!r.story) r.story = []; if (!r.things) r.things = []; if (!r.waiting) r.waiting = []; if (!r.places) r.places = []; if (!r.deeds) r.deeds = [];
    return r;
  }

  var API = { setData: setData, data: data, grade: grade, best: best, make: make, planted: planted, plant: plant, nameOf: nameOf, titleOf: titleOf, companyOf: companyOf, isMine: isMine, sayFaction: sayFaction, painDesk: painDesk, possessive: possessive, rename: rename,
              addResident: addResident, prizesFrom: prizesFrom, note: note, tell: tell, whoFor: whoFor, give: give, placeWaiting: placeWaiting, buildPlace: buildPlace, placesOf: placesOf, trainCost: trainCost, train: train, trained: trained, bill: bill, plan: plan, roadCheck: roadCheck, lotsOpen: lotsOpen, save: save, load: load,
              lookOf: lookOf, setLook: setLook, signText: signText, step: step, bestMan: bestMan, spots: spots, gives: gives, whyOf: whyOf, wrongWords: wrongWords, groundTier: function (v) { return TIER_OF[v] | 0; }, locks: locks, isOpen: isOpen,
              /* STAFF 3 (rule 499): one way judged, and how far along it is, for the camp book's earned followers */ wayMet: lockMet, wayHave: wayHave,
              /* HOME BASE 7 (plan G) */ firstDesk: firstDesk,
              /* HOME BASE 9 (rule 535(b)) */ coolKinds: coolKinds, coolHere: coolHere, coolPace: coolPace, coolHeld: coolHeld, coolPut: coolPut, coolTake: coolTake, coolAge: coolAge,
              /* HOME BASE 9 (rule 527) */ callTick: callTick, callChoices: callChoices, callAnswer: callAnswer, callOwed: callOwed, callsOf: callsOf,
              /* HOME BASE 10 (rule 611, 568, 584(c)) */ rankIds: rankIds, rankRow: rankRow, rankOf: rankOf, rankEff: rankEff, rankUp: rankUp, rankSettle: rankSettle, rankNews: rankNews, rankLen: rankLen,
              /* HOME DAYS ONE (ask row 1309) */ mend: mend,
              storeHeld: storeHeld, storeRoom: storeRoom, storeDrop: storeDrop, storeTake: storeTake, hoardAdd: hoardAdd, hoardHeld: hoardHeld, hoardTake: hoardTake, visit: visit,
              /* HOME BASE THIRTEEN (rule 633) */ nextEarn: nextEarn, gateTick: gateTick, gateAnswer: gateAnswer, mouths: mouths, raidStars: raidStars, crewStars: crewStars, raidHit: raidHit, rebuilt: rebuilt,
              tierOf: tierOf, tierNeed: tierNeed, kennelTick: kennelTick, kennelTake: kennelTake };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaHome = API;
})(typeof window !== 'undefined' ? window : this);
