/* THE JOB KINDS (WORLD [every job kind], 10/24/26, rule 153(b)).
   PAOLO 10/24: 'right now the only jobs you have are pull up on people and kill them, but in Battle Brothers there were a
   lot of different jobs: find something on the map, or do a caravan, or roam around until you find a certain enemy type
   and kill a bunch of them; I want more quest types.'
   MEASURED FIRST: the town boards hold 39 people (QUESTS' act-one shelf, records/target/BOHEMIA_BOARD_SHELF.json) whose
   words already ask for every verb ('Walk the water carts to the wash', 'Find the caravan four days late', 'Hunt the pack
   that drinks here', 'Hit their fire in the dry wash'), and every one of them played the same way: a crew marked six to
   ten blocks out, reach it, fight, paid. The kind was in the words and nowhere in the game.
   NOW EVERY JOB IS ONE KIND FROM QUESTS' TABLE (questbook/research/QR_AF_THE_CONTRACT_KINDS_10_9_26.md), and the kind
   decides how it plays. ONE JOB SYSTEM: the map's own loop (__THE_LOOP_ON_THE_MAP__ in BOHEMIA_CITY_WORLD.html) still takes
   the job from the board's mouth, holds it (two at most), saves it, hands every fight through the one door (cityHandOver)
   and hears every fight's end; it hands the job to this file at those five moments and this file says what the kind does.
   Which kind: records/target/BOHEMIA_JOB_KINDS.json (a modder's file: a row per offer, a title pattern, the kind's shapes).
     ESCORT (haul-caravan)  the cargo is a truck that follows him to another town; slow (the clock); he still taps where to
                            go and where to stop; raiders come for it on the road and move at the caravan's pace, so they
                            close; each crate that arrives pays its share; a lost fight takes half of what is left.
     FIND (find-place)      the client says which way and how far; a ring on the map; inside it the place turns up
                            within two blocks, and a stop inside says which way; back to the client to be paid.
     FIND (find-person)     the same, and the ones found walk home with him a head for a crate; held ones are guarded.
     HUNT (hunt-kind)       packs of the named kind roam around the town as the fight's own 3D beasts; a tap goes after
                            one, contact is the fight; every kill counts on the job until the client's number; back to
                            be paid. A pack that smells him comes at him.
     CAMP (clear-camp)      a camp with a fire, bigger than a crew; the fight there; paid there, a flat part and a share a
                            head, capped at the camp's size.
     CLEAR (clear-crew)     today's job, unchanged, and every kind not built yet plays as it, so a board row is never broken.
   Every kind carries its stars (the skulls number), its pay in batteries, its twist at QR-AF's rate, and partial success
   where the table says. Words are draft:true attempts; the numbers are shapes TUNING owns.
     BohemiaJobKinds.kindOf(offer)  the kind of a board offer (UI and RUN TWO may read it to say the kind in a word)
     BohemiaJobKinds.word(offer)    ESCORT / FIND / HUNT / CAMP / CLEAR
     BohemiaJobKinds.status(job)    a held job's count in a few words ('3/4 CARTS TO MESQUITE', 'HUNT 2/7')
   Loaded by BOHEMIA_CITY_WORLD.html; gate: gates/every_job_kind_gate.js */
(function (root) {
  'use strict';
  var DATA = null, LOADING = false, WAIT = [];
  var BUILT = { 'haul-caravan': 1, 'find-place': 1, 'find-person': 1, 'hunt-kind': 1, 'clear-camp': 1, 'carry': 1, 'hold-defend': 1, 'recover-return': 1, 'patrol': 1 };
  var HITS = [], STEPS = 0;
  var PACK_LETS_GO = { on: true, held: 0 };   /* __A_PACK_HE_RAN_FROM_LETS_HIM_GO__ (WORLD 11, rule 413(c)): on false is the before, for the gate */
  function load(url, cb) {
    if (cb) { if (DATA) cb(DATA); else WAIT.push(cb); }
    if (DATA || LOADING || typeof fetch === 'undefined') return;
    LOADING = true;
    fetch(url || '../records/target/BOHEMIA_JOB_KINDS.json').then(function (r) { return r.json(); })
      .then(function (j) { set(j); }).catch(function () { LOADING = false; });
  }
  function set(j) { DATA = (j && j.kinds) ? j : null; try { legsWire(); } catch (e) {} var w = WAIT; WAIT = []; w.forEach(function (f) { try { f(DATA); } catch (e) {} }); }   /* CONTENT 11/2: a kind with legs is built */
  function K(id) { return (DATA && DATA.kinds && DATA.kinds[id]) || null; }
  function seedOf(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var x = seed >>> 0 || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pickOf(a, R) { return a && a.length ? a[Math.floor(R() * a.length) % a.length] : null; }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  /* BEASTS 2 11/3 (rule 345 amended (b), Paolo 11/3: 'everything's looking like a fucking coyote'; ask line 381). MEASURED: every
     job whose foe was 'beasts' dealt the one mix of dire wolves and hyenas wherever it was, and the offers that name their animal
     ('the dogs', 'the hyenas', 'the show's cats', the big game's lion) dealt it too. NOW: a job that names its animal meets it
     (BOHEMIA_JOB_KINDS.json offers' foe), and a job whose foe is 'beasts' meets the beasts of the GROUND its fight is on, by weight
     (beasts_by_ground; the ground is WORLD's district table, read through the danger engine the map already runs): the bull at the
     parks and the desert, the hog at the water, the camel in the open desert, the lion in the hills, the dogs and coyotes on the
     streets. A canid is one choice among many, never the default. One answer per job (foeOf keeps it), so the map, the meet card
     and the fight agree. */
  var JD_DB = null;
  function jdb() { if (JD_DB) return JD_DB; try { var JD = root.BohemiaJobDanger; if (JD && JD.engine) JD.engine().then(function (E) { JD_DB = E && E.DB; }); } catch (e) {} return null; }
  function groundAt(x, y) {
    var D = jdb(); if (!D || !D.boardKinds || !D.boardKinds.districts) return null;
    var c = null; try { c = om.at(x | 0, y | 0); } catch (e) {} if (!c) return null;
    var r = D.boardKinds.districts.filter(function (d) { return d.district === c.district; })[0]; return r ? r.ground : null;
  }
  /* __THE_GIANTS_ARE_RARE__ (WORLD 9, 11/5, rules 389 and 399(c), ask lines 422 and 439; Paolo 11/4: 'I keep going all around the city
     just killing the sabre-tooth tigers'). MEASURED (records/BOHEMIA_WORLD_9_CONTACT_STOPS_HIM_DEAD_AND_THE_QUIET_EVENTS_11_5_26.md): the
     board was not the cause (hunts 7 in 100 offers over a month of boards); the HUNT was. Every pack of a 'beasts' hunt drew its animal
     from the ground it stood on, packs that were cleared came back four blocks farther out, toward the rim, and the hills' mix was four
     parts in nine slow giants (sabre-tooth, bear, sloth, the American lion). So one hunt walked him in rings round the town killing
     packs of sabre-tooths, up to ten. NOW, rule 389's default: the slow giants (DATA.giants.kinds: they cannot breed back, a clone farm
     makes tens a year) are never drawn for a pack, a hunt or a job's guards; each is ONE animal, a named rare hunt on a board (big
     game, its own row's legs), so a hunt for one is an event. A giant named as a foe anywhere is one beast, never a pack */
  function giant(f) { var G = DATA && DATA.giants && DATA.giants.kinds; return !!(G && G.indexOf(String(f)) >= 0); }
  /* __A_HUNT_FITS_THE_CREW__ (JOBS 11/20, row 574, rule 461): a beast whose look carries min_men (BOHEMIA_JOB_KINDS.json beast_looks,
     measured: one ancient bison beats 3 men 8 in 10, 6 men win 10 in 10) is never drawn for a company of fewer men (the map's own
     crewCount, the men he has); Battle Brothers never sends a new company at an Unhold. No count to read: nothing is held back */
  function company() { try { return typeof root.crewCount === 'function' ? root.crewCount() : null; } catch (e) { return null; } }
  function tooBig(k, men) { var L = DATA && DATA.beast_looks && DATA.beast_looks[k]; return !!(L && L.min_men && men != null && men < +L.min_men); }
  function beastFor(x, y, R) {
    var T = DATA && DATA.beasts_by_ground; if (!T) return 'beasts';
    var men = company();
    var w = T[groundAt(x, y)] || T['default'], ks = Object.keys(w).filter(function (k) { return k.charAt(0) !== '_' && !giant(k) && !tooBig(k, men) && w[k] > 0; });   /* __THE_GIANTS_ARE_RARE__, __A_HUNT_FITS_THE_CREW__ */
    if (!ks.length) { w = T['default']; ks = Object.keys(w).filter(function (k) { return k.charAt(0) !== '_' && !giant(k) && !tooBig(k, men) && w[k] > 0; }); }
    var r = (R || Math.random)() * ks.reduce(function (t, k) { return t + w[k]; }, 0);
    return ks.filter(function (k) { r -= w[k]; return r < 0; })[0] || ks[0];
  }
  function foeOf(job, foe, at) {
    if (foe !== 'beasts' || !(DATA && DATA.beasts_by_ground)) return foe;
    if (!job.beastFoe) { var x = at ? (at.x != null ? at.x : at[0]) : (job.target ? job.target.x : 0), y = at ? (at.y != null ? at.y : at[1]) : (job.target ? job.target.y : 0);
      job.beastFoe = beastFor(x, y, rng(seedOf(job.id + ':beast'))); }
    return job.beastFoe;
  }
  function isBeastFoe(f) { return f === 'beasts' || !!(DATA && DATA.beast_looks && DATA.beast_looks[f]) || /^(coyotes|lions|hogs|camels|bulls)$/.test(String(f)); }
  /* WORLD [eyes: the normie hour, world] F21 (EYES round four: '4 MANS', '4/4 MANS'): English's own plurals first */
  var PLURAL = { man: 'men', woman: 'women', person: 'people', child: 'children', kid: 'kids', wolf: 'wolves', knife: 'knives', life: 'lives', foot: 'feet', tooth: 'teeth', sheep: 'sheep', fish: 'fish' };
  function bats(n) { return root.BohemiaMoneyWords.bat(n); }   /* ECONOMY SEVEN 12/4: a pay is said the one way (engine/bohemia_money_words.js) */
  function plural(w, n) { w = String(w || 'crate'); if (n === 1) return w; var lw = w.toLowerCase(), last = lw.split(' ').pop();
    if (PLURAL[last]) return w.slice(0, w.length - last.length) + PLURAL[last];
    return /(s|sh|ch|x)$/.test(w) ? w + 'es' : /y$/.test(w) && !/[aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's'; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- WHICH KIND ---------- */
  function kindOf(o) {
    if (!o) return 'clear-crew';
    var row = DATA && DATA.offers && DATA.offers[o.id];
    if (row && row.kind) return row.kind;
    if (o.kind && K(o.kind)) return o.kind;
    var t = String(o.title || '').toLowerCase(), G = (DATA && DATA.guess) || [];
    for (var i = 0; i < G.length; i++) { try { if (new RegExp(G[i].re, 'i').test(t)) return G[i].kind; } catch (e) {} }
    return (DATA && DATA.default) || 'clear-crew';
  }
  function word(o) { var k = K(kindOf(o)); return k ? k.word : 'CLEAR'; }
  /* JOBS 4 12/4 __THE_BIG_HOUSES_WAIT_FOR_A_NAME__ (rule 506(a)): the animals a board offer sends him after (its own row's foe, its legs',
     else its kind's legs'), named as the fight names them (bears, sabres...), for the board's name gate (records/target/bb/job_clout.json
     beasts: Battle Brothers' hunts wait on renown by the beast). A crowd ('beasts') is no one animal */
  function beastsOf(o) {
    var out = [], row = DATA && DATA.offers && o ? DATA.offers[o.id] : null, k = K(kindOf(o)) || {};
    var put = function (f) { if (f && f !== 'beasts' && isBeastFoe(f) && out.indexOf(f) < 0) out.push(f); };
    if (row) { put(row.foe); (row.legs || []).forEach(function (L) { put(L.fight && L.fight.foe); }); }
    if (!row || !row.legs) (k.legs || []).forEach(function (L) { put(L.fight && L.fight.foe); });
    return out;
  }
  function built(kind) { return !!BUILT[kind] && !!K(kind); }
  function owns(job) { return !!(job && job.plays && job.plays !== 'clear-crew' && BUILT[job.plays]); }
  function held() { try { return LOOP.held.filter(owns); } catch (e) { return []; } }

  /* ---------- THE MAP'S OWN HANDS (every one of these is the map's, called by name; nothing here moves a man or a clock) ---------- */
  function walk(x, y) { try { return cityWalkable(x, y); } catch (e) { return false; } }
  function route(ax, ay, bx, by) { try { return cityRoute(ax, ay, bx, by); } catch (e) { return null; } }
  /* WORLD 4 [a job's time is the truth]: a job planned for the day he will be standing at its board (the phone's card plans for the
     day he arrives), never for this one; the dice are seeded by the day, so a different day was a different job */
  var DAY_AT = null, GLASS_AT = null, PLAN_TG = {}, PLAN_TG_N = 0;
  function day() { if (DAY_AT != null) return DAY_AT; try { return loopDay(); } catch (e) { return 0; } }
  /* __NO_CUSTOM_ON_HIS_SCREEN__ (CUSTOM ONE 12/15, ask rows 1214, 1215): a seeded game lists his outfit's slot ('Custom') among the bases,
     so an escort, a patrol's post or a job's next town could be 'CUSTOM'; a stranger's job never goes to his place (nothing real sends it) */
  function mineTown(n) { try { if (root.BohemiaHomeMap && root.BohemiaHomeMap.isMine) return !!root.BohemiaHomeMap.isMine(n); } catch (e) {} try { if (typeof hisPlace === 'function' && hisPlace(n)) return true; } catch (e) {} return /^\s*custom\s*$/i.test(String(n || '')); }
  function towns() { var bs = null; try { bs = ctBases(); } catch (e) {} var out = []; if (bs) for (var n in bs) if (bs[n] && !mineTown(n)) out.push({ name: n, x: bs[n].x | 0, y: bs[n].y | 0 }); return out; }
  function townNear(x, y, r) { try { var t = loopTownAt(x, y, r == null ? 1 : r); if (t || (r != null && r !== 1)) return t;
    /* RUN 10/26 (__ANY_SIDE_OF_A_TOWN_IS_ITS_DOOR__, rule 186(a)): a town is reached from any block on or beside its painted ground,
       so 'back at the town' is there too, never only the eight blocks round its middle */
    return (typeof root.townAtDoor === 'function') ? root.townAtDoor(x, y) : null; } catch (e) { return null; } }
  function gate(x, y) { try { return townDoor(x, y); } catch (e) { return null; } }
  /* WORLD 4: WHAT HE SEES FROM THE TOWN. A job's place prefers what is on the glass (a normie sees where it goes, rule 133), and
     MEASURED, the glass was wherever the camera stood: the phone planned a job with the camera at HIS town, the yes made it with the
     camera at THE CLIENT'S, and the two put the job in different places (the probe: 1 H TO THE WRECKS promised, 7 hours walked).
     While a job is made (planned or taken) the glass is the glass centred on the client's town, at this zoom: the same answer
     wherever he looks from */
  function onGlass(x, y) {
    try { if (GLASS_AT && root.__CITY && __CITY.isoAt) { var a = __CITY.isoAt(x, y), o = __CITY.isoAt(GLASS_AT.x, GLASS_AT.y), sx = a.sx - o.sx + CVW / 2, sy = a.sy - o.sy + CVH / 2;
      return sx >= 24 && sx <= CVW - 24 && sy >= 60 && sy <= CVH - 150; } } catch (e) {}
    try { return mapOnGlass(x, y); } catch (e) { return true; }
  }
  function sayLine(line) {
    try { if (typeof DAY !== 'undefined' && DAY.happened) DAY.happened(line, 'contract'); } catch (e) {}
    setTimeout(function () { try { loopSay(line); } catch (e) {} try { if (typeof updHud === 'function') updHud(); } catch (e) {} try { render(); } catch (e) {}
      try { if (typeof window.__barPaintRead === 'function') window.__barPaintRead(); } catch (e) {} }, 600);
  }
  function now(line) { try { travelSay(line); } catch (e) {} try { LOOP.said = (LOOP.said || []).concat([line]).slice(-12); } catch (e) {} }
  function save(why) { try { setTimeout(function () { saveNow(why); }, 0); } catch (e) {} }
  /* which way on the glass, in words: the phone's own reading (the map is drawn at 45 degrees) */
  function way(dx, dy) {
    var sx = dx - dy, sy = dx + dy; if (!sx && !sy) return 'here';
    var a = Math.atan2(-sy, sx) * 180 / Math.PI, W = ['east', 'north-east', 'north', 'north-west', 'west', 'south-west', 'south', 'south-east'];
    return W[(Math.round(((a + 360) % 360) / 45)) % 8];
  }
  /* a block he could stand on near (x, y), off any town's gate, that he can reach from where he stands */
  function standNear(x, y, R, glass) {
    for (var r = 0; r <= 3; r++) for (var t = 0; t < 12; t++) {
      var a = r ? Math.floor(R() * (2 * r + 1)) - r : 0, b = r ? Math.floor(R() * (2 * r + 1)) - r : 0, cx = x + a, cy = y + b;
      if (!walk(cx, cy) || townNear(cx, cy, 1)) continue;
      if (glass && !onGlass(cx, cy)) continue;
      if (cx === city.x && cy === city.y) continue;
      if (route(city.x, city.y, cx, cy)) return [cx, cy];
    }
    return null;
  }
  /* a spot r0..r1 blocks from (x, y) in a direction the dice pick */
  function spotOut(x, y, r0, r1, R, glass) {
    for (var i = 0; i < 24; i++) {
      var D = DIRS[Math.floor(R() * 8) % 8], r = r0 + Math.floor(R() * (r1 - r0 + 1));
      var s = standNear(x + D[0] * r, y + D[1] * r, R, glass && i < 16);
      if (s && cheb(s[0], s[1], x, y) >= Math.max(3, r0 - 3)) return s;
    }
    return null;
  }

  /* ---------- THE FIGHT, THROUGH THE ONE DOOR ---------- */
  /* ==== __THE_CONTRACT_IS_THE_BUDGET__ (JOBS 11/8, VAMILY rule 436(c), asks 102 and 114; Paolo: most jobs fit the company the way
     Battle Brothers sizes its contracts, never 75% overpowered, and the stars tell the truth). Battle Brothers sizes a contract ONCE,
     off the company (its levels, never its gear), and spends that budget on the enemy's own cost (the wiki's Game Guide, bb_all/0827:
     'Each type of contract has a base value that ranges from 40 to 200. It's multiplied by the other variables'; 'The maximum number
     and type of enemies is limited by the spawn list used'). MEASURED on the demo before (tools/bohemia_jobs_fit_the_company.js, 20
     campaign seeds, records/BOHEMIA_JOBS_THE_FIRST_FIFTY_DAYS_AND_JOBS_THAT_FIT_11_8_26.md): (1) a dire wolf or a hyena stood for one
     man of the contract's count, so a job whose ground dealt wolves read 0.1 to 0.2 on the AUTO count where the same count of men
     read 0.7 to 0.9; (2) a hunt asked a fixed 4, 7 or 10 kills (or its row's own) whatever the company, so a crew of three met nine
     dire wolves on a three-skull hunt and lost every one. NOW (records/target/bb/party_math.json job_contract; TUNING's one table,
     section Y): a beast the contract's count turns into stands at its cost (beast_cost: how many of it stand for one man of the
     count, measured on the live fight by tools/bohemia_jobs_beast_cost.js; a kind not in the table stands one for one, as before);
     a hunt's pack is the contract's count at that cost (the old flat four fifths for a kind not in the table); and a hunt's kills
     grow and shrink with the company the way the contract does (Battle Brothers' multiplier off the roster), never a fixed number.
     One count everywhere: the fight the job hands over (fight()) and the fights the stars read (fightsOf) cost it the same way. ==== */
  function contractV() { try { return (typeof partyV === 'function' && partyV('job_contract')) || null; } catch (e) { return null; } }
  function beastCost(fac) { var C = contractV(), B = C && C.beast_cost; return (B && B[fac] != null && +B[fac] > 0) ? +B[fac] : null; }
  function costed(n, fac) { var c = beastCost(fac); return c == null ? n : Math.max(1, Math.round(n * c)); }
  /* the flat four fifths a hunt's pack always was for a beast the table does not cost (job_contract.pack_flat; 0.8 until the file loads) */
  function packFlat() { var C = contractV(); return (C && C.pack_flat > 0) ? +C.pack_flat : 0.8; }
  /* JOBS 11/10 (rule 443(c)): ONE CONTRACT FOR A JOB OF SEVERAL FIGHTS. Battle Brothers' contract type carries the whole job in one
     base value (bb_all/0827), so a defence of two waves is not two contracts. MEASURED (the 11/10d survey): a defence's waves, a
     caravan's raids and a patrol's bands each took the whole contract's count, so a three-wave defence was three contracts and the
     new crew lost 19 in 100 of them. job_contract.split[N]: the share of the contract each of a job's N same fights carries (one
     fight keeps the whole); a job with no file splits nothing, as before */
  function split(nf) { var C = contractV(), S = C && C.split; nf = Math.max(1, nf | 0); var v = S && (S[String(nf)] != null ? S[String(nf)] : S[String(Math.min(nf, 3))]); return (v > 0) ? +v : 1; }
  function shareOf(n, nf) { return Math.max(1, Math.round(n * split(nf))); }
  /* a leg's own share of the contract (a leg row's fight.share: 'Don Beto's nephews' are a part of the job, not the whole of it),
     so a fight a row once fixed at two men grows and shrinks with the company the way the contract does */
  function legShare(n, f) { return (f && f.share > 0 && contractV()) ? Math.max(1, Math.round(n * f.share)) : n; }
  /* ==== __EVERY_JOB_NAMES_ITS_FOE__ (JOBS 11/10, rule 443(c); EYES row 551: 'a place's fight comes home as RAIDERS'). MEASURED: only a
     leg's fight (row 530) and a place's (row 551) handed the end screen their own name for the enemy; a defence's wave, a caravan's
     raid, a hunt's pack, a camp, a thief, the ones holding a thing and a patrol's crew came home by the faction's table, so a wave at
     the wall said THE RAIDERS ARE DOWN and a hunt of dire wolves THE PACK IS DOWN. NOW every job's fight hands over who they are, in
     the job kinds' own words (records/target/BOHEMIA_JOB_KINDS.json foe_says, a row's own foe_says first; draft:true, WORDS' to
     overwrite); a beast by its own name (beast_looks label). ==== */
  function foeSays(job, what, faction, label) {
    var row = null; try { row = DATA && DATA.offers && DATA.offers[job.id]; } catch (e) {}
    if (row && row.foe_says) return String(row.foe_says);
    var BL = DATA && DATA.beast_looks && DATA.beast_looks[faction];
    if (BL && BL.label) { var bl = String(BL.label); return /^(a|an|the) /i.test(bl) ? bl : 'the ' + bl; }   /* a beast is named as itself, whatever the job calls the fight */
    var T = (DATA && DATA.foe_says) || {}, t = T[what];
    if (!t) return label ? String(label) : null;
    return String(t).replace(/\{what\}/g, job.what || 'it').replace(/\{cargo\}/g, (job.cargo && job.cargo.what) || 'the cargo').replace(/\{item\}/g, job.item || 'it')
      .replace(/\{place\}/g, job.placeName || job.what || 'the camp').replace(/\{from\}/g, job.from || 'the town').replace(/\{dest\}/g, (job.dest && job.dest.name) || 'the town').replace(/\{label\}/g, label || 'them');
  }
  root.__EVERY_JOB_NAMES_ITS_FOE__ = foeSays;
  /* ==== __A_JOB_SAYS_WHAT_IT_ASKS__ (JOBS 11/11, rule 425; the coordinator: 'the job board shows what a job really asks before he
     takes it'). Battle Brothers' contract screen says the objectives before you sign (bb_all/0441: 'Destroy objective A and B, then
     return'); ours said the pay, the walk and the stars. NOW the offer says every stop in order and each fight there: how many and who,
     read off the danger reader's own roll for the job the yes would make (BohemiaJobDanger.fightsFor: 'the band read is the band met',
     so two bison are said as two bison); a fight that only might come is a maybe with its odds; and what the job pays in name (CLOUT,
     renown.json's gains: the job done, each man beaten, each place put down). The road's own chance is the trip line's 'if nobody stops
     you'. draft:true ==== */
  function cloutOf(key) { var R = root.BohemiaRenown, g = null; try { g = R && R.data ? (R.data().gains || {})[key] : null; } catch (e) {} return typeof g === 'number' ? g : 0; }
  var ASK_WORD = { wave: 'wave', raid: 'raiders on the way', pack: 'a pack', camp: 'the camp', thief: 'thieves after it', lair: 'their lair', guards: 'the ones holding them', band: 'a crew on the road', gate: 'a crew at the gate', ambush: 'an ambush', crew: 'the crew', guard: 'its guards' };
  function asks(c, placeName) {
    if (!c || !DATA) return null;
    var t = null; towns().forEach(function (q) { if (q.name === placeName) t = q; }); if (!t) return null;
    var job = plan(c, t); if (!job || !job.plays) return null;
    var fs = null; try { fs = root.BohemiaJobDanger && BohemiaJobDanger.fightsFor ? BohemiaJobDanger.fightsFor(c, placeName) : null; } catch (e) { fs = null; }
    if (!fs) fs = (fightsOf(job, { offer: c, place: placeName }) || []).map(function (f) { return { what: f.what, n: f.n, p: f.p, band: null, faction: f.faction, road: f.road }; });
    fs = fs.filter(function (f) { return !f.road; });
    var who = function (f) { var n = f.band ? f.band.length : f.n, w = null; try { w = f.band && root.BohemiaJobDanger ? BohemiaJobDanger.kindWord(f.band, f.faction) : null; } catch (e) {}
      return n + ' ' + (w ? String(w).toLowerCase() : (n === 1 ? 'man' : 'men')); };
    var odds = function (p) { return p >= 0.999 ? '' : ' (maybe: about ' + (p >= 0.5 ? Math.round(p * 10) + ' in 10' : '1 in ' + Math.max(2, Math.round(1 / Math.max(0.01, p)))) + ')'; };
    var stops = [], fame = 0, places = 0, sure = 0, maybe = 0, choose = 0;   /* choose: a fight a talk can come to, his to choose */
    /* JOBS 4 12/4 __RENOWN_AT_BATTLE_BROTHERS_PACE__ (rule 506(e)): the name a job pays: the job done and each fight won, a maybe at its
       odds; never a man. JOBS 7 __MORE_FOLLOWERS__ (rule 523(a)(b)): a fight is worth what its band is worth (the danger reader's band,
       each man's Battle Brothers worth out of the fight's own rules: BohemiaJobDanger.bandWorth; engine/bohemia_renown.js wonFight), a
       place's fight that and the place's row on top; the job done is worth its skulls (jobGain). A band not read yet: the least */
    var worth = function (atPlace, f) { var R = root.BohemiaRenown, w = 0;
      try { var foes = f && f.band && root.BohemiaJobDanger && BohemiaJobDanger.bandWorth ? BohemiaJobDanger.bandWorth(f.band) : null; w = R && R.wonFight ? R.wonFight(foes).n : cloutOf('fight_won'); } catch (e) { w = cloutOf('fight_won'); }
      return w + (atPlace ? cloutOf('place_destroyed') : 0); };
    var count = function (f, atPlace) { if (f.p >= 0.999) { sure++; fame += worth(atPlace, f); } else { maybe++; fame += worth(atPlace, f) * f.p; } };
    if (job.legs) {
      job.legs.forEach(function (L, i) { if (L.done) return;
        if (L.go === 'client') { stops.push(i === job.legs.length - 1 ? 'back to ' + job.from + ' to be paid' : 'back to ' + job.from + ': ' + String(L.act || 'go').toLowerCase()); return; }
        var f = fs.filter(function (x) { return x.what === 'leg' + i; })[0], w = String(L.name || L.townName || 'the place').toUpperCase() + ': ' + String(L.act || job.word || 'go').toLowerCase();
        if (L.talk) w += ', a word with ' + String(L.talk.name || 'them') + (f ? ', and it can come to a fight with ' + who(f) : '');
        else if (f && f.dark && f.band) w += ', a fight with ' + who(f) + ' in the dark';   /* JOBS 11/20 __THE_CARD_READS_THE_NIGHT__: rolled at night, so it can name them */
        else if (f && (L.dark || (L.wait && i > 0 && job.legs[0].dark))) w += ', a fight with about ' + (f.band ? f.band.length : f.n) + ' of whoever comes in the dark';   /* JOBS 11/14: after nightfall the day has turned, and who comes is the night's (measured: the card said 2 men, a bull came) */
        else if (f) w += ', a fight with ' + who(f) + odds(f.p);
        var atPl = L.clout === 'place_destroyed';   /* __RENOWN_AT_BATTLE_BROTHERS_PACE__: its fight pays the place (fightEnd), a leg with no fight pays it itself (legDone) */
        if (L.clout && cloutOf(L.clout)) { if (!L.fight) places += cloutOf(L.clout); w += ' (+' + cloutOf(L.clout) + ' ' + ((root.BohemiaRenown && BohemiaRenown.WORD) || 'FOLLOWERS') + ')'; }
        if (f && L.talk) { choose++; fame += worth(atPl, f); } else if (f) count(f, atPl);
        stops.push(w); });
    } else {
      var lead = String(job.sayTake || '').replace(/^Contract from [^:]*: /, '').split('. ')[0];
      if (lead) stops.push(lead.charAt(0).toLowerCase() + lead.slice(1));
      var k = 0;
      fs.forEach(function (f) { var wd = ASK_WORD[f.what] || f.what; if (f.what === 'wave') wd = 'wave ' + (++k);
        stops.push(wd + ': ' + who(f) + odds(f.p)); count(f, job.plays === 'clear-camp' && f.what === 'camp'); });
      if (BACK[job.plays]) stops.push('back to ' + job.from + ' to be paid');
    }
    var RNc = root.BohemiaRenown, doneG = RNc && RNc.jobGain ? RNc.jobGain('civilian_contract_done', job.skulls) : cloutOf('civilian_contract_done');   /* JOBS 7 (rule 523(b)): by its skulls */
    var cl = doneG + Math.round(fame) + places, CW = (root.BohemiaRenown && BohemiaRenown.WORD) || 'FOLLOWERS';   /* JOBS 2 __CLOUT_IS_FOLLOWERS__ */
    try { if (RNc && RNc.paidOf) cl = RNc.paidOf(cl); } catch (e) {}   /* JOBS 7 (rule 523(d)): as it will be paid (the minstrel's rate) */
    var words = 'What it asks: ' + stops.map(function (x, i) { return (i ? 'then ' : '') + x; }).join('; ') + '. ' +
      (sure ? sure + (sure === 1 ? ' fight' : ' fights') : 'No sure fight') + (choose ? ', ' + choose + ' if it comes to that' : '') + (maybe ? ', ' + maybe + ' maybe' : '') + '. Your name: about +' + cl + ' ' + CW + '.';
    /* JOBS 2 11/26 __THE_CARD_READS_CLEAN__ (rule 482, the coordinator: 'the job cards read cleaner... less clutter'; 466(c) and 470(b): the
       numbers stay in the background): the card draws each stop on its own line, without the followers a place pays and without the sum
       of fights it already lists; 'words' stays whole for the tools and the gates that read it */
    var lines = stops.map(function (x) { var t = String(x).replace(/ \(\+\d+ [A-Z]+\)/g, ''); return t.charAt(0).toUpperCase() + t.slice(1); });
    return { words: words, stops: stops, lines: lines, sure: sure, maybe: maybe, choose: choose, clout: cl, plays: job.plays,
      need: job.plays === 'hunt-kind' ? Math.max(0, (job.need | 0) - (job.got | 0)) : null };   /* draft:true; JOBS 5 __ONE_TRUE_COUNT__: how many the client asks, the one count his words read ({n}) */
  }
  /* ==== JOBS 2 11/26 __THE_CARD_IS_INSTANT__ (ask row 730, FOUND BY EYES on a phone slowed 4x: a job's row to its card 683 ms, a task of
     608 ms; rule 480(c)). MEASURED (a CPU profile of the tap, the demo at 4x): the card plans the whole job and rolls every fight it names
     to write what it asks (asks 311 ms: fightsFor 289, the plan 76) and plans it again for the trip. NOW the card's two reads are kept per
     job and town for ten minutes of the map's clock, his block, the jobs he holds, his crew and his name (any of them moves: read again),
     and a board read warms them for its people in the page's idle time, one a turn, so the tap finds them made. ==== */
  var CARDM = { key: null, asks: {}, trip: {} }, WARMQ = [], WARMING = false;
  function cardKey() {
    var k = ''; try { k = ((nowMin() / 10) | 0) + '|' + city.x + ',' + city.y + '|' + (LOOP.held || []).map(function (j) { return j && j.id; }).join(',') + '|' +
      (root.BohemiaJobDanger && BohemiaJobDanger.crewKey ? BohemiaJobDanger.crewKey() : '') + '|' + (root.BohemiaRenown ? BohemiaRenown.score() : 0) + '|' + day(); } catch (e) { k = null; }
    if (k == null || k !== CARDM.key) CARDM = { key: k, asks: {}, trip: {} };
    return k;
  }
  /* JOBS 5 12/4 __ONE_TRUE_COUNT__ (ask row 865): a client's words, filled: {n} / {N} (at a sentence's start) the count the job the yes
     would make asks (the card's need, so his mouth and the card say one number), the rest from vals ({pay}) by the one filler; no map to
     plan it on, 'some' (never a number nobody counted) */
  function says(c, place, vals) {
    var v = {}, k; for (k in (vals || {})) v[k] = vals[k];
    if (c && /\{[nN]\}/.test(c.says || '')) { var AK = null; try { AK = asksCard(c, place); } catch (e) { AK = null; }
      var MW = root.BohemiaMoneyWords, n = AK && AK.need > 0 ? AK.need : null;
      v.n = n != null && MW && MW.count ? MW.count(n) : 'some'; v.N = n != null && MW && MW.count ? MW.count(n, true) : 'Some'; }
    return root.BohemiaMoneyWords ? BohemiaMoneyWords.fill(c ? c.says : '', v) : String(c ? c.says : '');
  }
  function asksCard(c, place) { if (!c || !c.id) return asks(c, place); cardKey(); var id = c.id + '@' + place; if (!CARDM.asks.hasOwnProperty(id)) CARDM.asks[id] = asks(c, place); else root.__CARD_HITS = (root.__CARD_HITS | 0) + 1; return CARDM.asks[id]; }
  function tripCard(c, place) { if (!c || !c.id) return trip(c, place); cardKey(); var id = c.id + '@' + place; if (!CARDM.trip.hasOwnProperty(id)) CARDM.trip[id] = trip(c, place); return CARDM.trip[id]; }
  function warm(offers, place) {
    if (!DATA || !place) return; cardKey();
    (offers || []).forEach(function (o) { if (o && o.id && !CARDM.asks.hasOwnProperty(o.id + '@' + place)) WARMQ.push([o, place]); });
    warmNext();
  }
  function warmNext() {
    if (WARMING || !WARMQ.length) return; WARMING = true;
    var go = function () { WARMING = false; var e = WARMQ.shift(); if (e) { try { asksCard(e[0], e[1]); tripCard(e[0], e[1]); root.__CARD_WARMED = (root.__CARD_WARMED | 0) + 1; } catch (x) {} } warmNext(); };
    setTimeout(function () { try { if (typeof root.requestIdleCallback === 'function') { root.requestIdleCallback(go, { timeout: 900 }); return; } } catch (x) {} go(); }, 80);
  }
  /* the trip as the card says it: where, and about how long (the mark beside it says paid there or come back) */
  function tripLine(T) {
    if (!T || !T.job) return T && T.words || null; var J = T.job, w = [];
    if (T.toTown) w.push(String(T.place).toUpperCase() + ' first, ' + timeWords(T.toTown.mins));
    if (J.home) w.push('home to ' + String(J.name || T.place).toUpperCase() + ', ' + timeWords(J.total));
    else if (J.plays === 'hold-defend') w.push('at the gate' + (J.total >= 10 ? ', ' + timeWords(J.total) + ' to it' : '') + ', ' + (J.waves || 1) + (J.waves === 1 ? ' wave' : ' waves'));
    else { var nm = J.name ? String(J.name).toUpperCase() : (J.plays === 'hunt-kind' ? 'where they roam' : (J.plays === 'patrol' ? 'round the posts' : 'the place'));
      w.push(nm + ' \u00b7 ' + (J.exact ? timeWords(J.total != null ? J.total : J.mins) : timeWords(J.totalLo != null ? J.totalLo : J.minsLo) + ' to ' + String(timeWords(J.totalHi != null ? J.totalHi : J.minsHi)).replace(/^about /, ''))); }
    return w.join('; then ');
  }
  /* the company's contract multiplier for a job of these skulls (the count partyMath deals over the skulls' base): what a hunt's kills scale by */
  function contractMult(sk) {
    var C = contractV(); if (!C || !C.hunt_scales) return 1;
    try { var B = partyV('job_bb'), base = B && B.base_men && B.base_men[String(sk)]; if (!base) return 1;
      var m = partyMath('job', { skulls: sk }).count / base; return (m > 0 && isFinite(m)) ? m : 1; } catch (e) { return 1; }
  }
  root.__THE_CONTRACT_IS_THE_BUDGET__ = { costed: costed, beastCost: beastCost, contractMult: contractMult };
  /* ==== /__THE_CONTRACT_IS_THE_BUDGET__ ==== */
  function fight(job, what, count, faction, label, extra) {
    if (LOOP.fighting) return false;
    var w = [city.x, city.y]; try { w = roadWhere(); } catch (e) {}
    var party = null; try { party = partyMath('job', { skulls: job.skulls }); } catch (e) { party = { count: count, days: 1, difficulty: 1 }; }
    party.count = Math.max(1, count | 0); try { party.word = partyWord(party.count); } catch (e) {}
    /* __THE_CARD_S_PLACE_IS_THE_FIGHT_S__ (JOBS 11/20, rule 461): the card reads who holds a fight's place at the place itself (fightsOf's
       at: the spot, the camp, the lair, the post) and the danger reader turns the job's brigands into whoever holds that district; the
       fight read it where he stands (roadWhere, the road beside the place), which can be the next district: measured on the alpha, a
       card's '2 keepers' (+110 CLOUT) met 4 of the Block Watch (+120). The hand-over now carries the district of the card's own place
       (the nearest of this fight's kind in the job's own list) for the roll alone (rollDistrict; the board is still cut where he
       stands), so the band read is the band met; and a job's animal is picked where the card picked it (foeOf keeps the first ground
       it is asked at: the fight asked first, on the road, and the tunnel watch's card said 1 dire wolf where 3 coyotes came, the alpha) */
    var dz = null, dzSet = false;
    /* JOBS 11/21 (the handoff's [a job that changes after the yes]): the card's place reads its own ground even when the place has no
       district (a camp at the dam: the card rolled no ground, the fight fell back to the suburb road beside it and 7 coyotes came for 4
       water people), and the ones who moved a thing are from the ground they took it from (__THE_ONES_WHO_MOVED_IT__) */
    try { var near = null, nearG = null, nd = 1e9; (fightsOf(job, {}) || []).forEach(function (f) { if (f.what !== what || f.road || !f.at) return; var px = f.at.x != null ? f.at.x : f.at[0], py = f.at.y != null ? f.at.y : f.at[1], dd = Math.abs(px - w[0]) + Math.abs(py - w[1]); if (dd < nd) { nd = dd; near = [px, py]; nearG = f.ground ? [f.ground.x != null ? f.ground.x : f.ground[0], f.ground.y != null ? f.ground.y : f.ground[1]] : null; } });
      if (near && what !== 'pack') { var g0 = nearG || near, c0 = om.at(g0[0] | 0, g0[1] | 0); dz = c0 && c0.district ? c0.district : null; dzSet = true; } } catch (e) { dz = null; dzSet = false; }
    root.__FIGHT_DISTRICT = { id: job.id, what: what, card: dz, here: (function () { try { var c1 = om.at(w[0] | 0, w[1] | 0); return c1 ? c1.district : null; } catch (e) { return null; } })() };
    party.faction = foeOf(job, faction || 'brigands', nearG || near || w);   /* the card's place first (fightsOf above asked foeOf there) */
    if (!(extra && extra.pack != null)) { party.count = costed(party.count, party.faction); try { party.word = partyWord(party.count); } catch (e) {} }   /* __THE_CONTRACT_IS_THE_BUDGET__ */
    if (extra && Array.isArray(extra.band) && extra.band.length) { party.band = extra.band.slice(); party.count = party.band.length; party.rolled = true; }   /* JOBS 5 __ONE_TRUE_COUNT__: a pack's band, dealt as rolled (rollInto keeps it) */
    var roster = []; for (var i = 0; i < party.count; i++) roster.push({ arch: isBeastFoe(party.faction) ? 'beast' : 'human' });
    job.fight = { what: what, n: party.count, pack: extra && extra.pack != null ? extra.pack : null };
    LOOP.fighting = job.id;
    var ok = false;
    try { ok = cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: label, faction: null, draft: true, rollDistrict: dzSet ? dz : undefined,
      told: root.BohemiaTold ? BohemiaTold.ofFoe(party.faction) : null,   /* rule 554 (BESTIARY ELEVEN): the leg's foe is who he meets: a crew of people, or the animal named */
      packageId: (LOOP.start && LOOP.start.pkg != null) ? LOOP.start.pkg : 1, roster: roster, party: party, street: true,
      foe: (extra && extra.foe) || foeSays(job, what, party.faction, label) || null,   /* FIXES 11/9 (row 530): a leg's own name for its enemy, for the end screen; __EVERY_JOB_NAMES_ITS_FOE__: every other fight's */
      why: 'contract:' + job.id + ':' + what, place: !!(extra && extra.place),   /* JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__: a place put down pays the place's row */
      legGo: (extra && extra.go) || undefined,   /* STAFF 7 (rule 515(b)): a leg's where, for the camp book */
      at: { gx: w[0] | 0, gy: w[1] | 0 } }); } catch (e) { ok = false; }
    if (!ok) { LOOP.fighting = null; job.fight = null; root.__JOB_REFUSED = (root.__JOB_REFUSED | 0) + 1; return false; }   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (j): the town's arrival reads it */
    try { CITY_CONTACT_POSTED = true; } catch (e) {}
    window.__JOB_FIGHTS = (window.__JOB_FIGHTS | 0) + 1;
    return true;
  }

  /* __PAID_ONLY_FOR_THE_WORK__ (WORLD [eyes: paid without the fight], EYES round three 10/26, line 138; rule 198(g): FALL BACK is
     the way out BEFORE a fight, never a way to finish a job; Battle Brothers pays a contract for the work done). MEASURED: three
     kinds spent their twist the moment the card showed (the ambush where the place was, the ones holding the people, the crew at
     the caravan's gate), so FALL BACK and one touch on the place finished the job: 'GET PAID · TRADES', 60 batteries, no fight.
     NOW a band that holds the job's thing is set on the job before the card shows and STAYS until a fight against it is won:
     FALL BACK leaves it standing where it stood, drawn on the map with its people, the job waits on it, and the card comes back
     only when he walks into them (one block; never on every step near the place, 198(g)). A lost fight or a retreat leaves the
     ones still standing. */
  function holdBy(job, what, n, foe, at, label) {
    if (!job.holders) { job.holders = { what: what, n: Math.max(1, n | 0), foe: foe || 'brigands', x: at.x | 0, y: at.y | 0, label: label }; job.target = { x: at.x | 0, y: at.y | 0 }; }
    return holdersFight(job);
  }
  function holdersFight(job) { var h = job.holders; return h ? (fight(job, h.what, h.n, h.foe, h.label) || true) : false; }
  function holdersAt(job, x, y) { var h = job.holders; return !!h && cheb(x, y, h.x, h.y) <= 1; }
  /* true when the band is gone (the fight against them won); else the ones still standing keep holding it */
  function holdersEnd(job, won, ran, o) { var h = job.holders; if (!h) return true; if (won && !ran) { job.holders = null; return true; } h.n = Math.max(1, h.n - (o.dead | 0)); return false; }

  /* ---------- PAID, LOST, DONE ---------- */
  function finish(job) {
    var i = LOOP.held.indexOf(job); if (i >= 0) LOOP.held.splice(i, 1);
    /* WORLD [eyes: a done job comes back] (EYES line 114, k24): a finished job leaves every board FOR GOOD (the board is handed this
       list), so the cap is a save's size, never sixty (the shelf holds fewer people than that) */
    try { LOOP.doneIds = (LOOP.doneIds || []).concat([job.id]).slice(-500); } catch (e) {}
  }
  /* whole: a job paid by the head (a camp cleared, a patrol walked) is done whole whatever the heads came to; part pay is for a job done in
     part (cargo lost, a wave that got in, run with it). JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__: done in part is Battle Brothers'
     'Contract Poorly Completed', -25 to the name, so a clean job paid by its heads is never read as one */
  function paid(job, n, line, whole) {
    n = Math.max(0, n | 0);
    settle(job, (whole || n >= job.pay) ? 'civilian_contract_done' : 'civilian_contract_poor');   /* the client's standing, Battle Brothers' +10 (+5 for part) */
    if (n > 0) { try { BohemiaPurse.credit(purseGet(), 'electricity', n, 'contract: ' + job.title, 'contract:' + job.id + ':' + LOOP.done, day()); } catch (e) {} }
    LOOP.done++;
    finish(job);
    job.result = { paid: n, at: day() };
    window.__JOB_PAID = (window.__JOB_PAID || []).concat([{ id: job.id, kind: job.plays, paid: n, of: job.pay }]).slice(-20);
    /* JOBS 2 11/26 __THE_PAY_IS_A_MOMENT__ (rule 482: 'the pay' of a job he meets first, start to end). MEASURED: the end of a job was
       the bar's number going up, the pay sting and the client's line in the speaker box; over his crew on the map, nothing. NOW the pay
       is the same moment as a find: 'PAID · 57' comes in like a tape that catches, two rings a beat apart; quiet, the sting is its sound */
    if (n > 0) { try { flash('PAID \u00b7 ' + n, true); } catch (e) {} }
    try { window.dispatchEvent(new CustomEvent('bohemia-job-paid', { detail: { job: job, paid: n, of: job.pay } })); } catch (e) {}   /* the client says it now, with this number (UI's voice) */
    sayLine(line || ('Paid ' + bats(n) + ': ' + job.title + '.'));
    save('contract:paid');
  }
  function lost(job, line, nameAct, act) {
    settle(job, act || 'fail_civilian_contract', nameAct);   /* the client's standing, Battle Brothers' -20 */
    finish(job);
    window.__JOB_LOST = (window.__JOB_LOST || []).concat([{ id: job.id, kind: job.plays }]).slice(-20);
    sayLine(line || ('The job is lost: ' + job.title + '. Nobody pays for that.'));
    save('contract:lost');
  }
  function backTo(job) {
    var d = gate(job.fromAt.x, job.fromAt.y) || [job.fromAt.x, job.fromAt.y];
    job.target = { x: d[0], y: d[1] };
  }
  function atClient(job, x, y) { var t = townNear(x, y, 1); return !!(t && t.name === job.from); }

  /* ---------- THE PLACE A JOB NAMES (WORLD [the PC playtest: the jobs' part] (1), rule 164 item 3) ----------
     PAOLO 10/24 on his PC: 'take three carts to Prim, and it's really just the blue settlement.' MEASURED: the board's words
     name a place (Primm, the dam, the lodge on the mountain, the pump station) and the job went wherever the dice put it: the
     carts to the nearest town in range (the Blues), the place on the map called nothing but 'ESCORT TO HERE', and the client's
     town named only when he stood beside it. NOW every row says the place its words name (BOHEMIA_JOB_KINDS.json 'place'): a
     REAL one, one of the region's real places or a valley town, is where the job goes; a made one ('the pump station') is a
     block the dice pick and carries the words' own name. The map names every place a held job names (the client's town, where
     it goes), rings the NEXT one on its ground; a tap on it walks there. Off the glass nothing waits at the edge (rule 473). */
  function realPlace(nm) {
    if (!nm) return null; var N = String(nm).toUpperCase();
    try { var bs = ctBases() || {}; for (var k in bs) if (bs[k] && String(k).toUpperCase() === N) return { name: k, x: bs[k].x | 0, y: bs[k].y | 0, town: true }; } catch (e) {}
    try { var P = (root.BOH_REGION && root.BOH_REGION.places) || []; for (var i = 0; i < P.length; i++) if (String(P[i].name).toUpperCase() === N) return { name: P[i].name, x: P[i].x | 0, y: P[i].y | 0, town: true, region: true }; } catch (e) {}
    return null;
  }
  /* a block he can stand on beside a real place (not its gate), that he can reach */
  function nearReal(job, R) { var p = job.real; return p ? standNear(p.x + (R() < 0.5 ? 2 : -2), p.y + (R() < 0.5 ? 2 : -2), R, false) : null; }
  /* the words' own direction ('the south road'), on the map's compass (north is y = 0; a mirrored seed mirrors east) */
  function wayDir(w) {
    var C = (root.BOH_REGION && root.BOH_REGION.compass) || { e: 'x1' }, ex = C.e === 'x0' ? -1 : 1;
    return ({ north: [0, -1], south: [0, 1], east: [ex, 0], west: [-ex, 0] })[String(w || '').toLowerCase()] || null;
  }
  /* WORLD [eyes: the normie hour, world] F21 (EYES round four: 'about 116 blocks' on the map against 129 on the offer: the take line
     counted blocks as the crow flies, the map counts the road) and rule 224 (no lone numbers): how far, in words; the time he plans
     by is on the offer and the board */
  function blocksWord(n) { return n <= 4 ? 'close by' : n <= 12 ? 'a short walk' : n <= 30 ? 'a long walk' : 'far out'; }   /* draft:true */
  /* where the job sends him NEXT, by kind and stage: { name, act, x, y, town } (a town names itself on the map) */
  function nextOf(job) {
    if (job.stage === 'wait') return null;
    var from = { name: String(job.from || '').toUpperCase(), act: 'GET PAID', x: job.fromAt ? job.fromAt.x : (job.target || {}).x, y: job.fromAt ? job.fromAt.y : (job.target || {}).y, town: true };
    var tg = job.target || {}, pn = job.placeName;
    if (job.legs) { var Lg = legNow(job); if (!Lg) return null; if (Lg.go === 'client') return from; return { name: String(Lg.name || job.word || 'THE PLACE').toUpperCase(), act: String(Lg.act || job.word || 'GO').toUpperCase(), x: Lg.x, y: Lg.y, town: !!Lg.town }; }   /* CONTENT 11/2: LEGS */
    switch (job.plays) {
      case 'haul-caravan': return job.stage === 'haul' ? { name: String(job.dest.name).toUpperCase(), act: 'ESCORT TO', x: job.dest.made ? tg.x : job.dest.x, y: job.dest.made ? tg.y : job.dest.y, town: !job.dest.made } : null;
      case 'carry': if (job.stage === 'lair' && job.lair) return { name: 'THEIR LAIR', act: 'GET IT BACK', x: job.lair.x, y: job.lair.y };
        return job.stage === 'carry' ? { name: String(job.dest.name).toUpperCase(), act: 'CARRY TO', x: job.dest.made ? tg.x : job.dest.x, y: job.dest.made ? tg.y : job.dest.y, town: !job.dest.made } : null;
      case 'find-place': case 'find-person': if (job.stage === 'look') { var hs = !!(job.hint || job.holders) && job.spot;   /* WORLD 4: once the hint has said which way, PLAY walks it (it stood in the ring forever) */
          return { name: pn || String(job.what || '').toUpperCase(), act: 'FIND', x: hs ? job.spot.x : job.ring.x, y: hs ? job.spot.y : job.ring.y }; } return from;
      case 'hunt-kind': if (job.stage === 'back') return from;
        if (!(job.packs || []).length) return null;
        var pk = job.packs.slice().sort(function (a, b) { return cheb(a.x, a.y, city.x, city.y) - cheb(b.x, b.y, city.x, city.y); })[0];
        return { name: String(job.what || 'THEM').toUpperCase(), act: 'HUNT', x: pk.x, y: pk.y };
      case 'clear-camp': return job.stage === 'camp' ? { name: pn || String(job.what || 'THE CAMP').toUpperCase(), act: 'CAMP', x: job.camp.x, y: job.camp.y } : null;
      case 'hold-defend': return job.stage === 'hold' ? { name: from.name, act: 'HOLD', x: from.x, y: from.y, town: true, sub: pn } : null;
      case 'recover-return': if (job.stage === 'get') return { name: pn || String(job.where || job.item || '').toUpperCase(), act: 'GET ' + String(job.item || 'IT').toUpperCase(), x: job.spot.x, y: job.spot.y }; return from;
      case 'patrol': if (job.stage === 'back') return from;
        var nx = null; (job.posts || []).forEach(function (p, i) { if (!p.done && !nx) nx = { name: p.name ? String(p.name).toUpperCase() : 'POST ' + (i + 1), act: 'PATROL', x: p.x, y: p.y, town: !!p.name }; }); return nx;
    }
    /* today's crew job (and every kind not built yet): the crew, where the map marks it */
    return tg.x != null ? { name: pn || 'THE CREW', act: 'THE JOB', x: tg.x, y: tg.y, town: false } : null;
  }
  /* is this town or real place named by a job he holds, or by a job on the phone? 'next' (the place he goes now, or the town the
     lit card says to touch: ringed) or 'named' (named at every zoom), else null */
  function names(nm) {
    var N = String(nm || '').toUpperCase(), out = null; if (!N) return null;
    try { (LOOP.held || []).forEach(function (j) {
      var n = nextOf(j); if (n && n.town && n.name === N) out = 'next';
      if (!out && (String(j.from || '').toUpperCase() === N || (j.dest && String(j.dest.name).toUpperCase() === N && !j.dest.made))) out = 'named';
    }); } catch (e) {}
    if (!out) phonePlaces().forEach(function (p) { if (p.name.toUpperCase() !== N) return; if (p.lit && p.role === 'from') out = 'next'; else if (!out) out = 'named'; });
    return out;
  }

  /* ---------- THE PLACE IN THE DARK (WORLD [eyes: the place in the dark], EYES [check every ask on the list] 10/25, rule 179 with
     rule 155; line 56 of records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md, his 'take three carts to Prim, and it's really just the
     blue settlement'). MEASURED by EYES on BUILD 10/25o, a phone, a new game in the dark (records/BOHEMIA_EYES_EVERY_ASK_CHECKED_ON_
     THE_LIVE_DEMO_10_25_26.md, q05, q06): the phone's card said 'TOUCH REMNANTS ON THE MAP' while Remnants sat under the fog, no
     name and no mark at any zoom from 2.4 to 0.29, and PRIMM, where the carts go, was named nowhere. Two holes: the names above
     were only for a job he HELD, and the fog hid even those (a town under the fog is skipped before its name is asked; this lane's
     own checker ran with the fog lifted, the checkers' default, so it never met the dark).
     Battle Brothers: a contract's place is put on the map when you take it, through the fog. Ours offers from the phone, from
     anywhere, so the phone's jobs count from the moment they are offered: the two it shows and the one he lit.
     NOW every place a job names (who gives it, and the real place its words send him to), from the phone through the job he
     holds, is opened in the fog the way SHOW THE TOWNS opens a town (rule 155(c)'s own small circle, kept with the game: once the
     phone told him where it is, he knows where it is), and named at every zoom; the town the lit card says to touch wears the
     ring; off the glass nothing waits at the glass's edge (rule 473, __NO_WAYPOINTS__: the phone's line says which way and walks
     there). The land between stays dark. ---------- */
  function phonePlaces() {
    var out = [], have = {};
    var add = function (nm, role, id, lit) {
      if (!nm) return; var p = realPlace(nm); if (!p) return;
      var k = p.name.toUpperCase() + '|' + role; if (have[k]) { if (lit) have[k].lit = true; return; }
      have[k] = { name: p.name, x: p.x, y: p.y, region: !!p.region, role: role, id: id, lit: !!lit }; out.push(have[k]);
    };
    var shown = [], pick = null;
    try { shown = (root.__PHONE_BOARD && root.__PHONE_BOARD.shown) || []; } catch (e) {}
    try { pick = root.BOH_PHONE_ROUTE || null; } catch (e) {}
    shown.concat(pick ? [pick] : []).forEach(function (a) {
      if (!a || !a.place) return;
      var lit = !!(pick && pick.id === a.id && String(pick.place) === String(a.place));
      add(a.place, 'from', a.id, lit);
      var row = DATA && DATA.offers && DATA.offers[a.id], pl = row && row.place;
      if (pl && pl.real) add(pl.real, 'to', a.id, lit);
    });
    return out;
  }
  /* every place a job names right now: the phone's, then the jobs he holds (the client's town, where it goes when that is a real
     place or a town, and where it sends him next when that is a town) */
  function placesNamed() {
    var out = phonePlaces().slice();
    try { (LOOP.held || []).forEach(function (j) {
      if (j.fromAt && j.fromAt.x != null) out.push({ name: String(j.from || ''), x: j.fromAt.x | 0, y: j.fromAt.y | 0, role: 'from', id: j.id, held: true });
      if (j.dest && !j.dest.made && j.dest.x != null) out.push({ name: String(j.dest.name), x: j.dest.x | 0, y: j.dest.y | 0, role: 'to', id: j.id, held: true });
      var n = nextOf(j); if (n && n.town && n.x != null) out.push({ name: n.name, x: n.x | 0, y: n.y | 0, role: 'next', id: j.id, held: true });
    }); } catch (e) {}
    return out;
  }
  /* the dark opens over each of them once (the fog's own reveal, the circle SHOW THE TOWNS uses); 0 when nothing was hidden */
  function lightTheDark() {
    var hides = root.fogHides, reveal = root.fogReveal;
    if (typeof hides !== 'function' || typeof reveal !== 'function') return 0;
    var lit = [];
    placesNamed().forEach(function (p) { try { if (hides(p.x, p.y)) { reveal(p.x, p.y, 1.6); if (!hides(p.x, p.y)) lit.push(p.name); } } catch (e) {} });
    if (lit.length) root.__JOB_LIT_THE_DARK = (root.__JOB_LIT_THE_DARK || []).concat(lit.map(function (n) { return { name: n, day: day() }; })).slice(-30);
    return lit.length;
  }
  /* the lit card's places: on the glass the map rings and names them itself; off it nothing (rule 473, __NO_WAYPOINTS__) */
  function markPhone(ox, oy, bt) {
    var marks = [];
    phonePlaces().forEach(function (p) {
      if (!p.lit) return;
      var n = { name: p.name.toUpperCase(), act: p.role === 'from' ? 'JOB AT' : 'TO', x: p.x, y: p.y, town: true };
      var m = markPlace(n, ox, oy, bt, function (box, cell) { HITS.push(liveHit({ job: null, cell: cell, pack: null, town: { name: p.name, x: p.x, y: p.y } }, box)); }, p.role === 'from' ? 'phone' : 'phone-to', true);
      if (m) marks.push(m);
    });
    return marks;
  }

  /* ======================= ESCORT: haul-caravan ======================= */
  var MAKE = {}, ARRIVE = {}, STEP = {}, END = {}, DRAW = {};
  /* another town to take it to: where he can see it first, in the table's range, then near its middle; one he can reach */
  function pickDest(job, k, town, R) {
    var lo = (k.dest_blocks || [8, 30])[0], hi = (k.dest_blocks || [8, 30])[1], dest = null, door = null, path = null;
    /* THE PLACE THE WORDS NAME (rule 164 item 3): a real place is where it goes, however far; a made one is a block in range */
    if (job.real) { var d0 = gate(job.real.x, job.real.y), p0 = d0 ? route(city.x, city.y, d0[0], d0[1]) : null;
      if (p0) { job.dest = { name: job.real.name, x: job.real.x, y: job.real.y, real: true }; job.target = { x: d0[0], y: d0[1] }; return p0; } }
    /* JOBS 2 11/27 __THE_CARAVAN_GOES_TOWN_TO_TOWN__ (rule 494, Paolo 11/27: 'I haven't seen one caravan quest... go from one city to
       another'). MEASURED: every one of the thirteen escorts on the boards went to a spot the words named (THE TRUCK STOP, THE DRY CAMP)
       or out of the valley (Primm, the dam); not one went from one of the valley's towns to another. A row whose place names a town
       ({town: 'Church'}) goes to that town's door, however far; a valley without it (a new valley every game) sends it to another
       town in the table's range, never to a made spot */
    if (job.destTown) { var tw = towns().filter(function (t) { return t.name !== town.name && String(t.name).toUpperCase() === job.destTown.toUpperCase(); })[0];
      var dT = tw ? gate(tw.x, tw.y) : null, pT = dT ? route(city.x, city.y, dT[0], dT[1]) : null;
      if (pT) { job.dest = { name: tw.name, x: tw.x, y: tw.y, town: true }; job.target = { x: dT[0], y: dT[1] }; job.placeName = String(tw.name).toUpperCase(); return pT; }
      job.placeName = null; }
    if (job.placeName) { var s0 = spotOut(town.x, town.y, lo, hi, R, true), p1 = s0 ? route(city.x, city.y, s0[0], s0[1]) : null;
      if (p1) { job.dest = { name: job.placeName, x: s0[0], y: s0[1], made: true }; job.target = { x: s0[0], y: s0[1] }; return p1; } }
    var ts = towns().filter(function (t) { return t.name !== town.name; }).map(function (t) { return { t: t, d: cheb(t.x, t.y, town.x, town.y) }; });
    var mid = (lo + hi) / 2;
    /* where he can see it first (a normie sees where the cargo goes, rule 133), in the table's range, then near its middle */
    ts.forEach(function (t) { t.g = onGlass(t.t.x, t.t.y) ? 0 : 1; t.in = t.d >= lo && t.d <= hi ? 0 : 1; t.k = Math.abs(t.d - mid) + R() * 6; });
    ts.sort(function (a, b) { return a.in - b.in || a.g - b.g || a.k - b.k; });
    for (var i = 0; i < ts.length && i < 8 && !path; i++) {
      if (ts[i].d < 4) continue;
      var dr = gate(ts[i].t.x, ts[i].t.y); if (!dr) continue;
      var p = route(city.x, city.y, dr[0], dr[1]); if (p) { dest = ts[i].t; door = dr; path = p; }
    }
    if (!path) return null;
    job.dest = { name: dest.name, x: dest.x, y: dest.y };
    job.target = { x: door[0], y: door[1] };
    return path;
  }
  /* a party waits AHEAD on his road (an ambush), a block off it, three or four blocks on, where he can see them; or around him */
  function aheadOf(seed) {
    var R = rng(seedOf(seed)), at = null;
    try { var P = (typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.path) ? TRAVEL.path : null;
      if (P) for (var a = 4; a >= 2 && !at; a--) { var q = P[Math.min(P.length - 2, TRAVEL.i + a)]; if (!q) continue;
        for (var t0 = 0; t0 < 8 && !at; t0++) { var D0 = DIRS[(t0 + Math.floor(R() * 8)) % 8], x0 = q[0] + D0[0], y0 = q[1] + D0[1];
          if (walk(x0, y0) && !townNear(x0, y0, 1) && cheb(x0, y0, city.x, city.y) >= 2) at = [x0, y0]; } } } catch (e) {}
    for (var t = 0; t < 30 && !at; t++) {
      var D = DIRS[Math.floor(R() * 8) % 8], x = city.x + D[0] * 3, y = city.y + D[1] * 3;
      if (walk(x, y) && !townNear(x, y, 1) && (t > 20 || onGlass(x, y))) at = [x, y];
    }
    return at;
  }
  /* a party closes a block for every block he walks (a caravan, a man carrying something, cannot outrun it) */
  function closeIn(r) {
    if (r && r.held) return false;   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (RUN SEVEN, rule 413(h)): a band he retreated from holds the field */
    var dx = Math.sign(city.x - r.x), dy = Math.sign(city.y - r.y), tries = [[dx, dy], [dx, 0], [0, dy]];
    for (var i = 0; i < tries.length; i++) { var nx = r.x + tries[i][0], ny = r.y + tries[i][1];
      if (!root.__RETREAT_ALL_OFF && nx === city.x && ny === city.y) continue;   /* __EVERYONE_IN_THE_FIGHT_HOLDS__: never onto his block (measured: RAIDERS · 5 rode under him across the map) */
      try { if (!root.__RETREAT_ALL_OFF && typeof root.townGround === 'function' && root.townGround(nx, ny)) continue; } catch (e) {}   /* rule 381(c): they stop at a town's edge */
      if ((tries[i][0] || tries[i][1]) && walk(nx, ny)) { r.x = nx; r.y = ny; break; } }
    return cheb(r.x, r.y, city.x, city.y) <= 1;
  }
  /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (RUN SEVEN 11/7, rule 413(h)(i)): a band he retreated from (the map's retreatHoldAll marks it held)
     stands where it was for half a game day and never starts a fight with him on its own; then it goes back to its own business and
     leaves the job. For the same half day the fight he ran from draws nothing new: a job's next ambush waits, no pack smells him. */
  function nowMin() { try { return root.retreatNow ? root.retreatNow() : (T.day | 0) * 1440 + (T.min | 0); } catch (e) { return 0; } }
  function quiet() { try { return !!(root.retreatQuiet && root.retreatQuiet()); } catch (e) { return false; } }
  function heldBand(job, w) {
    var r = job[w]; if (!r || !r.held) return false;
    if (nowMin() >= (r.held.till | 0)) { job[w] = null; try { root.retreatForget && root.retreatForget('contract:' + job.id + ':' + w); } catch (e) {}
      root.__BAND_WENT = (root.__BAND_WENT || []).concat([{ id: job.id, what: w, at: [r.x, r.y], t: nowMin() }]).slice(-20); try { render(); } catch (e) {} }
    return true;
  }
  function newBand(job, w) { try { root.retreatForget && root.retreatForget('contract:' + job.id + ':' + w); } catch (e) {} }   /* a new crew on the job is not the one he got away from */
  MAKE['haul-caravan'] = function (job, k, row, town, R) {
    var sk = clamp(job.skulls, 1, 3), n = row.crates || k.crates_by_skulls[sk - 1] || 3;
    var path = pickDest(job, k, town, R), dest = job.dest;
    if (!path) return false;
    job.cargo = { what: row.cargo || 'the cargo', unit: row.unit || 'crate', n: n, of: n };
    job.perCrate = Math.max(1, Math.floor(job.pay / n));
    var na = (k.ambush_by_skulls || [1, 1, 2])[sk - 1] | 0, L = path.length;
    job.raids = Math.max(1, na);   /* JOBS 11/10: the raids split one contract (split) */
    job.ambush = [];
    for (var a = 0; a < na; a++) job.ambush.push(Math.max(3, Math.round(L * (na === 1 ? 0.45 : 0.3 + 0.4 * a / (na - 1)) + (R() - 0.5) * 3)));
    job.walked = 0; job.trail = [[city.x, city.y]]; job.raid = null;
    job.stage = 'haul';
    job.sayTake = 'Contract from ' + town.name + ': walk ' + job.cargo.what + ' to ' + String(dest.name).toUpperCase() + ', ' + way(job.target.x - town.x, job.target.y - town.y) + ', ' +
      blocksWord(cheb(job.target.x, job.target.y, town.x, town.y)) + '. ' + n + ' ' + plural(job.cargo.unit, n) + ', ' + bats(job.perCrate) + ' for every one that gets there.';   /* draft:true */
    return true;
  };
  function cargoStep(job) {
    job.trail = (job.trail || []).concat([[city.x, city.y]]).slice(-3);
    job.walked = (job.walked | 0) + 1;
  }
  STEP['haul-caravan'] = function (job, k) {
    if (job.stage !== 'haul') return false;
    cargoStep(job);
    var r = job.raid;
    if (r && heldBand(job, 'raid')) return false;   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ */
    if (r) {   /* the caravan is slow: they close a block for every block he walks, and contact is the fight */
      if (closeIn(r)) return raidFight(job);
      return false;
    }
    if (job.ambush && job.ambush.length && job.walked >= job.ambush[0] && !quiet()) {   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (i): it waits out the quiet half day */
      job.ambush.shift();
      /* AHEAD ON HIS ROAD (measured: raiders put behind a caravan walking away never closed, and the cargo reached the gate untouched) */
      var at = aheadOf(job.id + ':raid:' + job.walked);
      if (!at) return false;
      var base = 3; try { base = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
      job.raid = { x: at[0], y: at[1], n: Math.max(2, shareOf(base, job.raids) + ((k.ambush_extra | 0) || 0)) }; newBand(job, 'raid');   /* JOBS 11/10: a share of the contract */
      now('Raiders, ' + job.raid.n + ' of them, coming for ' + job.cargo.what + '. The caravan cannot outrun them.');   /* draft:true */
      window.__JOB_RAIDS = (window.__JOB_RAIDS | 0) + 1;
      try { render(); } catch (e) {}
    }
    return false;
  };
  function raidFight(job) {
    var r = job.raid; if (!r) return false;
    return fight(job, 'raid', r.n, (K(job.plays) || {}).ambush_foe || 'brigands', 'raiders after ' + job.cargo.what);
  }
  ARRIVE['haul-caravan'] = function (job, x, y) {
    if (job.stage !== 'haul') return false;
    if (job.raid && cheb(job.raid.x, job.raid.y, x, y) <= 1) return raidFight(job) || true;
    var t = townNear(x, y, 1);
    if (!(t && t.name === job.dest.name) && cheb(x, y, job.target.x, job.target.y) > 1) return false;
    /* T18 A THIRD PARTY SHOWS UP: at the gate somebody says the cargo is stolen */
    if (job.twist === 'T18' && !job.twistDone) {   /* __PAID_ONLY_FOR_THE_WORK__: the crew holds the gate until it is fought */
      if (!job.holders) now('At the gate of ' + job.dest.name + ', a crew says ' + job.cargo.what + ' is stolen and theirs now.');   /* draft:true */
      var n = 3; try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
      return holdBy(job, 'gate', n, 'brigands', job.target, 'a crew at the gate of ' + job.dest.name);
    }
    deliver(job);
    return false;   /* and the town opens: he is there */
  };
  function deliver(job) {
    var c = job.cargo, line = '';
    if (job.twist === 'T13' && c.n > 1) { c.n--; line = 'One ' + c.unit + ' walked off in the night, and nobody in the crew saw a thing. '; }   /* draft:true */
    var full = c.n >= c.of, n = full ? job.pay : c.n * job.perCrate;
    paid(job, n, line + c.n + ' of ' + c.of + ' ' + plural(c.unit, c.of) + ' into ' + job.dest.name + '. Paid ' + bats(n) + (full ? ', the whole job.' : ', for what got there.'));
  }
  END['haul-caravan'] = function (job, f, won, ran, o) {
    var c = job.cargo, k = K(job.plays) || {}, was = c.n, take;
    if (won && !ran) take = Math.min(Math.floor(c.n / 2), ((o.fellOfYours | 0) * (k.fallen_drop == null ? 1 : k.fallen_drop)));
    else take = Math.ceil(c.n * (k.lost_fight_takes == null ? 0.5 : k.lost_fight_takes));
    c.n = Math.max(0, c.n - take);
    if (f.what === 'raid') job.raid = null;
    if (c.n <= 0) return lost(job, 'They took the last of ' + c.what + '. The job is lost: ' + job.title + '.');   /* draft:true */
    if (f.what === 'gate') {
      job.holders = null; job.twistDone = true;   /* the gate was fought: what they took is taken, the rest goes in */
      if (won && !ran) { deliver(job); return; }
      return paidPartial(job, 'They took ' + take + ' at the gate. ');
    }
    sayLine((won && !ran ? 'They are done. ' : 'You got clear, and they took ' + take + '. ') + c.n + ' of ' + c.of + ' ' + plural(c.unit, c.of) +
      ' still going to ' + job.dest.name + (take && won && !ran ? ' (' + take + ' dropped when your men went down).' : '.'));   /* draft:true */
    save('contract:raid');
  };
  function paidPartial(job, pre) { var c = job.cargo, n = c.n * job.perCrate; paid(job, n, pre + c.n + ' of ' + c.of + ' ' + plural(c.unit, c.of) + ' into ' + job.dest.name + '. Paid ' + bats(n) + ', for what got there.'); }

  /* ======================= FIND: find-place and find-person ======================= */
  function makeFind(job, k, row, town, R, person) {
    var b = k.blocks || [9, 18], s = job.real ? nearReal(job, R) : null, wd = wayDir(job.placeWay);
    /* the words' own direction ('the south road'): out that way from the client, in the kind's range */
    if (!s && wd) for (var w = 0; w < 6 && !s; w++) { var rr = b[0] + Math.floor(R() * (b[1] - b[0] + 1)); s = standNear(town.x + wd[0] * rr + wd[1] * (w - 2), town.y + wd[1] * rr + wd[0] * (w - 2), R, w < 3); }
    if (!s) s = spotOut(town.x, town.y, b[0], b[1], R, true);
    if (!s) return false;
    var r = k.ring || 4, off = Math.max(0, r - 1), c = null;
    for (var i = 0; i < 12 && !c; i++) { var cx = s[0] + Math.floor(R() * (2 * off + 1)) - off, cy = s[1] + Math.floor(R() * (2 * off + 1)) - off; if (walk(cx, cy) && route(city.x, city.y, cx, cy)) c = [cx, cy]; }
    if (!c) c = s;
    job.spot = { x: s[0], y: s[1] }; job.ring = { x: c[0], y: c[1], r: r };
    job.target = { x: c[0], y: c[1] };
    job.what = row.what || 'it';
    job.stage = 'look';
    var dist = cheb(c[0], c[1], town.x, town.y);
    job.sayTake = 'Contract from ' + town.name + ': find ' + job.what + (job.placeName ? ', ' + job.placeName : '') + '. ' + cap(way(c[0] - town.x, c[1] - town.y)) + ', ' + blocksWord(dist) + '. Look inside the ring on the map.';   /* draft:true */
    if (person) {
      var sk = clamp(job.skulls, 1, 3), n = row.heads || (k.heads_by_skulls || [2, 3, 5])[sk - 1];
      job.cargo = { what: job.what, unit: row.unit || 'person', n: n, of: n };
      job.perCrate = Math.max(1, Math.floor(job.pay / n));
      job.guarded = sk >= 2;
    }
    return true;
  }
  MAKE['find-place'] = function (job, k, row, town, R) { return makeFind(job, k, row, town, R, false); };
  MAKE['find-person'] = function (job, k, row, town, R) { return makeFind(job, k, row, town, R, true); };
  function found(job) {
    var k = K(job.plays) || {};
    if (job.plays === 'find-person') {
      if (job.guarded && !job.guardsDone) {   /* __PAID_ONLY_FOR_THE_WORK__: they hold them until they are beaten */
        var n = 3; try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
        if (!job.holders) now('Found ' + job.what + ', and the ones holding them.');   /* draft:true */
        return holdBy(job, 'guards', n, 'brigands', job.spot, 'the ones holding ' + job.what);
      }
      return foundHome(job);
    }
    /* T22: the directions led into an ambush */
    if (job.twist === 'T22' && !job.twistDone) {   /* __PAID_ONLY_FOR_THE_WORK__: the ambush holds the place until it is beaten */
      var m = 3; try { m = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
      if (!job.holders) now('It was a setup. The directions led straight into them.');   /* draft:true */
      return holdBy(job, 'ambush', m, 'brigands', job.spot, 'an ambush where ' + job.what + ' was');
    }
    var row = (DATA.offers || {})[job.id] || {};
    job.stage = 'back'; backTo(job); flash('FOUND IT');
    window.__JOB_FOUND = (window.__JOB_FOUND | 0) + 1;
    sayLine((row.found || ('Found ' + job.what + '.')) + ' Back to ' + job.from + ' to be paid.');   /* draft:true */
    save('contract:found');
    return false;
  }
  function foundHome(job) {
    var c = job.cargo, k = K(job.plays) || {}, pre = '';
    if (job.twist === 'T21' && c.n > 1) { c.n--; pre = 'One of them will not come. '; }   /* draft:true */
    job.stage = 'home'; backTo(job); job.trail = [[city.x, city.y]]; flash('FOUND THEM');
    window.__JOB_FOUND = (window.__JOB_FOUND | 0) + 1;
    sayLine(pre + 'Found ' + job.what + '. ' + c.n + ' walking home with you to ' + job.from + '.');   /* draft:true */
    save('contract:found');
    return false;
  }
  function findStep(job) {
    var k = K(job.plays) || {};
    if (job.stage === 'home') { cargoStep(job); return false; }
    if (job.stage !== 'look') return false;
    if (job.holders) return holdersAt(job, city.x, city.y) ? holdersFight(job) === true : false;   /* they stand where they stood */
    if (cheb(city.x, city.y, job.spot.x, job.spot.y) <= (k.seen_at || 2)) return found(job) === true;
    return false;
  }
  STEP['find-place'] = findStep; STEP['find-person'] = findStep;
  function findArrive(job, x, y) {
    var k = K(job.plays) || {};
    if (job.stage === 'look') {
      if (job.holders) return holdersAt(job, x, y) ? holdersFight(job) === true : false;   /* __PAID_ONLY_FOR_THE_WORK__ */
      if (cheb(x, y, job.spot.x, job.spot.y) <= (k.seen_at || 2)) return found(job) === true;
      if (cheb(x, y, job.ring.x, job.ring.y) <= job.ring.r) {   /* a stop inside the ring says which way (Battle Brothers gives directions if lost) */
        now('Somewhere ' + way(job.spot.x - x, job.spot.y - y) + ' of here, ' + cheb(x, y, job.spot.x, job.spot.y) + ' blocks or so.');   /* draft:true */
        job.hint = true;   /* WORLD 4: PLAY's next place is where the hint points */
        window.__JOB_HINTS = (window.__JOB_HINTS | 0) + 1;
      }
      return false;
    }
    if ((job.stage === 'back' || job.stage === 'home') && atClient(job, x, y)) {
      if (job.stage === 'back') paid(job, job.pay, 'Back in ' + job.from + ' with word of ' + job.what + '. Paid ' + bats(job.pay) + '.');   /* draft:true */
      else { var c = job.cargo, full = c.n >= c.of, n = full ? job.pay : c.n * job.perCrate;
        paid(job, n, c.n + ' of ' + c.of + ' home in ' + job.from + '. Paid ' + bats(n) + (full ? '.' : ', for who came home.')); }
    }
    return false;
  }
  ARRIVE['find-place'] = findArrive; ARRIVE['find-person'] = findArrive;
  function findEnd(job, f, won, ran, o) {
    if (f.what === 'ambush') {   /* __PAID_ONLY_FOR_THE_WORK__: found only when the ambush is beaten (a retreat or a loss: they still hold it) */
      if (!holdersEnd(job, won, ran, o)) {
        sayLine((ran ? 'You pulled back. ' : 'They held it. ') + 'They still hold ' + job.what + ', ' + job.holders.n + ' of them. The job is still yours.');   /* draft:true */
        save('contract:held'); return;
      }
      job.twistDone = true; job.stage = 'back'; backTo(job); flash('FOUND IT');
      sayLine('They are down. Found ' + job.what + '. Back to ' + job.from + ' to be paid.');   /* draft:true */
      save('contract:found'); return;
    }
    if (f.what === 'guards') {
      if (holdersEnd(job, won, ran, o)) { job.guardsDone = true; foundHome(job); return; }
      sayLine((ran ? 'You pulled back. ' : '') + 'They still hold ' + job.what + ', ' + job.holders.n + ' of them. The job is still there.');   /* draft:true */
      save('contract:guards'); return;
    }
  }
  END['find-place'] = findEnd; END['find-person'] = findEnd;

  /* ======================= HUNT: hunt-kind ======================= */
  MAKE['hunt-kind'] = function (job, k, row, town, R) {
    var sk = clamp(job.skulls, 1, 3);
    job.need = row.need || (k.need_by_skulls || [4, 7, 10])[sk - 1]; job.got = 0;
    var need0 = job.need;   /* __THE_CONTRACT_IS_THE_BUDGET__: sized below, once the first pack says what the hunt is of */
    job.foe = row.foe || k.foe || 'beasts'; job.what = row.what || 'them';
    job.packSize = row.pack_size || null;   /* __THE_GIANTS_ARE_RARE__: the row says how many stand (the show's two tigers are two) */
    if (giant(job.foe)) { job.need = 1; job.packSize = [1, 1]; }   /* a giant is one animal, never a pack */
    job.packs = []; job.packN = 0; job.ring2 = 0;
    for (var i = 0; i < (row.packs || (giant(job.foe) ? 1 : k.packs) || 3); i++) spawnPack(job, k, town, R);
    if (!job.packs.length) return false;
    /* __THE_CONTRACT_IS_THE_BUDGET__: the kills are the contract's, in this beast: they grow and shrink with the company the way the
       contract's count does (Battle Brothers' multiplier off the roster), and a beast that costs more than the flat four fifths
       (job_contract.beast_cost) is asked for in fewer kills, the same budget spent on a dearer animal. A giant stays one */
    if (!giant(job.foe) && !row.pack_size) { var bc0 = beastCost(job.packs[0].faction);   /* a row that names its own animals ('the show's two tigers') keeps its own count */
      job.need = Math.max(1, Math.round(need0 * contractMult(sk) * (bc0 == null ? 1 : bc0 / packFlat()))); }
    keepCount(job, k, town, true);   /* JOBS 5 __ONE_TRUE_COUNT__: the packs on the ground are the count the job asks */
    backTo(job); job.target = { x: job.packs[0].x, y: job.packs[0].y };
    job.stage = 'hunt';
    job.sayTake = 'Contract from ' + town.name + ': hunt ' + job.what + '. Kill ' + job.need + '; the count is on the job. They roam around ' + town.name + '.';
    return true;
  };
  function spawnPack(job, k, town, R) {
    var pb = k.pack_blocks || [6, 15], ps = k.pack_size || [2, 4], sk = clamp(job.skulls, 1, 3);
    var s = spotOut(town.x, town.y, pb[0] + (job.ring2 | 0), pb[1] + (job.ring2 | 0), R, job.packs.length === 0);
    if (!s) return null;
    /* SIZED TO HIS CREW (the map's own job math, rule 75b; a beast fights harder than a man, so a pack is four fifths of a
       crew job's count, a fifth of the time one more): measured, packs of 3 to 5 dire wolves beat a new crew of three twice */
    var base = 3; try { base = partyMath('job', { skulls: sk }).count; } catch (e) {}
    var one = R() < 0.2 ? 1 : 0;   /* the dice in the old order (the one more first, then the beast), so a hunt's packs and kinds do not move */
    var fac = job.foe && job.foe !== 'beasts' ? job.foe : beastFor(s[0], s[1], R);   /* WORLD 12 (rule 426(e)): the den a left carcass made is gone with the carcass's three ways */
    /* __THE_CONTRACT_IS_THE_BUDGET__: the pack is the contract's count at the beast's own cost (the flat four fifths for a kind the
       table does not cost) */
    var bc = beastCost(fac), lo = bc == null ? ps[0] : 1;
    var n = clamp(Math.round(base * (bc == null ? packFlat() : bc)) + one, lo, ps[1] + sk);
    /* __THE_GIANTS_ARE_RARE__: the row's own count, an animal's own most (a lion hunts alone), a giant one */
    if (job.packSize) n = clamp(n, job.packSize[0], job.packSize[1]);
    var BLm = DATA && DATA.beast_looks && DATA.beast_looks[fac]; if (BLm && BLm.pack_max) n = Math.min(n, BLm.pack_max);
    if (giant(fac)) n = 1;
    var p = { id: ++job.packN, x: s[0], y: s[1], n: n, faction: fac, look: fac, home: [town.x, town.y] };
    job.packs.push(p); return p;
  }
  /* ==== JOBS 5 12/4 __ONE_TRUE_COUNT__ (EYES 4, ask row 865: 'THE DOG HUNT COUNTS THREE WAYS': the client 'Eleven dogs come over the
     back wall', the board 'A pack: 2 dogs' four times (8), and after the first pack the map 'HUNT 2/8: THE DOGS. 2 PACKS STILL OUT
     THERE'). THE CAUSE: the count the job asks (__THE_CONTRACT_IS_THE_BUDGET__, the row's need grown with his company and the beast's
     cost) and the packs put on the ground (the kind's three, each sized on its own) were rolled apart and never added up: 8 asked, 6
     dogs standing, so the card padded the gap with the last pack again and the map counted the packs that were really there. Battle
     Brothers' hunts (roaming_beasts_contract.nut) send him after the beasts that are there and the job is done when they are down. NOW
     the packs on the ground always add up to what is left to kill: more packs come until they cover it (the newest made smaller to fit,
     a straggler of one at the least), and when a fight leaves fewer standing than the job still asks (some ran), more come, farther out
     only when none are left. If the ground cannot hold them, the count is what stands. One count: the client's words ({n}, filled from
     the job), the card's packs, the map's line, the trip's legs. Its own dice (the job's id), so no other roll of the job moves. ==== */
  /* THE PACK IS THE BAND THE FIGHT DEALS (MEASURED, the demo, a new crew of three: a pack of 2 dire wolves, 2 hyenas or the show's 2
     lions met ONE animal in its fight, every time, while 2 dogs met 2). Two tables thinned the same beasts twice: the hunt's own
     (party_math.json job_contract.beast_cost: the pack sized in animals) and then the fight's (bohemia_enemies.json count_scale, wolves
     0.35, lions 0.15, which every beast band takes). NOW the pack's animals are rolled once through the fight's own band maker (the
     danger reader's roll, the same one the hand-over runs: rule 208(e), 'the band read is the band met') and the pack carries that band:
     the ground counts it, the card reads it, and the fight is dealt it as rolled (rollInto keeps a band it is handed). Kept per pack and
     day (6 ms a roll on a computer); a pack made before the fight's engine is up is banded on the hunt's next step. */
  var BANDC = {}, BANDN = 0;
  function bandPack(job, p) {
    if (!p || p.band || !root.BohemiaJobDanger || !BohemiaJobDanger.ready || !BohemiaJobDanger.ready()) return !!(p && p.band);
    var ask = p.ask || p.n, pm = null; try { pm = partyMath('job', { skulls: job.skulls }); } catch (e) { pm = null; }
    var key = 'contract:' + job.id + ':pack:' + p.id + ':' + ask + ':' + p.faction + ':' + day(), r = BANDC[key];
    var rollN = function (n, k) { try { return BohemiaJobDanger.roll({ count: n, faction: p.faction, days: pm ? pm.days : 1, difficulty: pm ? pm.difficulty : 1, over: 1, skulls: clamp(job.skulls | 0 || 1, 1, 3) }, { key: k }); } catch (e) { return null; } };
    if (!r) { r = rollN(ask, key);
      if (!r || !r.band || !r.band.length) return false;
      /* JOBS 7 12/6 __THE_HUNT_IS_POSTED_WHERE_THE_ANIMAL_LIVES__ (rule 499(h)(i)): a row that names how many stand (pack_size: 'two hogs
         in each pack') is met by that many. The fight's band maker thins a strong animal's pack (count_scale: two asked, one hog met), so
         it is asked again with a bigger count, up to four times the row's, until the row's count stands, never past its most (measured:
         three asked meet two hogs, goats, horses, stilts, llamas or teratorns; four two bison; a bull and a shrub-ox always alone).
         The band is still the fight's own: what it deals is what he meets (__ONE_TRUE_COUNT__) */
      var PS = job.packSize; if (PS && r.band.length < PS[0]) { for (var a = ask + 1; a <= Math.max(ask, PS[0]) * 4 && r.band.length < PS[0]; a++) { var r2 = rollN(a, key + ':ask' + a); if (r2 && r2.band && r2.band.length > r.band.length && r2.band.length <= PS[1]) { r = r2; ask = a; } } }
      if (++BANDN > 600) { BANDC = {}; BANDN = 0; } BANDC[key] = r; }
    p.ask = ask; p.band = r.band.slice(); p.n = p.band.length; return true;
  }
  function packsStanding(job) { var s = 0; (job.packs || []).forEach(function (p) { s += Math.max(0, p.n | 0); }); return s; }
  function keepCount(job, k, town, made) {
    if (!job || !Array.isArray(job.packs) || job.stage === 'back') return;   /* a hunt's (in MAKE the job still reads 'clear-crew' until make0 names it) */
    var left = Math.max(0, (job.need | 0) - (job.got | 0)); if (!left) return;
    town = town || (job.fromAt ? { name: job.from, x: job.fromAt.x, y: job.fromAt.y } : null); if (!town) return;
    job.packs.forEach(function (p) { bandPack(job, p); });
    var R = rng(seedOf(job.id + ':count:' + (job.got | 0) + ':' + (job.packN | 0))), tries = 0;
    while (packsStanding(job) < left && tries++ < 12) { var np = spawnPack(job, k || {}, town, R); if (!np) break; bandPack(job, np); }
    var over = packsStanding(job) - left, cut = function (q, n) { q.n = n; if (q.band) q.band = q.band.slice(0, n); };
    while (over > 0 && job.packs.length > 1) { var q = job.packs[job.packs.length - 1]; if ((q.n | 0) <= over) { over -= q.n | 0; job.packs.pop(); } else { cut(q, (q.n | 0) - over); over = 0; } }
    if (over > 0 && job.packs.length === 1) cut(job.packs[0], Math.max(1, (job.packs[0].n | 0) - over));
    if (made && packsStanding(job) < left) job.need = (job.got | 0) + packsStanding(job);   /* the ground held fewer: the count is what stands */
  }
  function packNear(job, x, y, r) { for (var i = 0; i < (job.packs || []).length; i++) { var p = job.packs[i]; if (cheb(p.x, p.y, x, y) <= (r == null ? 1 : r)) return p; } return null; }
  function packFight(job, p) {
    var fac = p.faction || job.foe, BL = DATA && DATA.beast_looks && DATA.beast_looks[fac];
    bandPack(job, p);   /* JOBS 5 __ONE_TRUE_COUNT__: the band the ground counted is the band he meets */
    return fight(job, 'pack', p.n, fac, (BL ? BL.label : (p.look === 'hyena' ? 'hyenas' : 'a pack')) + ', hunting ' + job.what, { pack: p.id, band: p.band || null });
  }
  STEP['hunt-kind'] = function (job, k) {
    if (job.stage !== 'hunt') return false;
    if (!job.counted || job.packs.some(function (q) { return !q.band; })) { keepCount(job, k); job.counted = 1; }   /* JOBS 5 __ONE_TRUE_COUNT__: a hunt taken before the count was kept is made whole once; a pack made before the fight's engine was up is banded */
    var R = rng(seedOf(job.id + ':walk:' + STEPS)), smell = 4, roam = (k.pack_blocks || [6, 15])[1] + 4 + (job.ring2 | 0);
    for (var i = 0; i < job.packs.length; i++) {
      var p = job.packs[i], d = cheb(p.x, p.y, city.x, city.y), mv = null;
      var holding = PACK_LETS_GO.on && !!(p.held && nowMin() < (p.held.till | 0)); if (p.held && nowMin() >= (p.held.till | 0)) delete p.held;   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (413(c)): it has its kill and its wounded, half a day where it stands (no wander; it still gives ground, WORLD 11's below); then it roams, and never smells him again (shy for good) */
      if (p.shy > 0) p.shy--;   /* RUN 10/26 (__FALL_BACK_HOLDS__, rule 198(g)): a pack he fell back from has lost his scent for his next blocks */
      /* __A_PACK_HE_RAN_FROM_LETS_HIM_GO__ (WORLD 11, 11/6, rule 413(c)(f), ask line 465; Paolo 11/6: 'if I retreat and run away, I should
         be fully able to get away from a battle'). MEASURED (gates/the_carcass_and_the_vultures_gate.js P1 to P4, PACK_LETS_GO.on false):
         RUN SIX's hold (shy 1e9, meetFallBack) stopped the pack SMELLING him, but it still wandered every second step, and a wander that
         ended beside him opened its fight from here: walking off it held (the meet card's hold), camped near it the card came (standing
         still beside them reads as aimed in meetBackHolds). NOW a pack he got away from has its kill and its wounded: it never steps
         to within two blocks of him, and when he comes near it (a walk past) it gives ground, a block a step; it never starts a fight
         from its own step; only his own chase (a tap on it) or a walk aimed at it meets it, and that asks (the map's arrival goes
         through the meet card). PACK_LETS_GO.on false is the before. */
      var letGo = PACK_LETS_GO.on && p.shy > 0 && job.chase !== p.id;
      var calm = PACK_LETS_GO.on && !letGo && job.chase !== p.id && quiet();   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (413(i)): in the quiet half day after a retreat no pack comes at him or starts a fight on its own; it keeps two blocks off */
      if (d <= smell && !(p.shy > 0) && !quiet()) {   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (i): no pack picks up his scent in the quiet half day */ var dx = Math.sign(city.x - p.x), dy = Math.sign(city.y - p.y); mv = [[dx, dy], [dx, 0], [0, dy]]; p.smelt = true; }
      else if ((letGo || calm) && d <= 2) { var ax = Math.sign(p.x - city.x), ay = Math.sign(p.y - city.y); if (!ax && !ay) ax = 1; mv = [[ax, ay], [ax, 0], [0, ay], [ax, -ay], [-ax, ay]]; }   /* it gives ground */
      else if (!holding && (STEPS + p.id) % 2 === 0) { var D = DIRS[Math.floor(R() * 8) % 8]; mv = [D]; }
      if (mv) for (var t = 0; t < mv.length; t++) { var nx = p.x + mv[t][0], ny = p.y + mv[t][1], nd = cheb(nx, ny, city.x, city.y);
        if ((letGo || calm) && nd <= 2 && nd <= d) continue;   /* __A_PACK_HE_RAN_FROM_LETS_HIM_GO__: never closer than two blocks, never nearer than it was */
        if ((mv[t][0] || mv[t][1]) && walk(nx, ny) && !townNear(nx, ny, 1) && cheb(nx, ny, p.home[0], p.home[1]) <= roam) { p.x = nx; p.y = ny; break; } }
      if (letGo || holding || calm) { PACK_LETS_GO.held++; continue; }   /* __A_PACK_HE_RAN_FROM_LETS_HIM_GO__: never a fight from its own step; __EVERYONE_IN_THE_FIGHT_HOLDS__: nor while it holds its field */
      if (cheb(p.x, p.y, city.x, city.y) <= 1) return packFight(job, p);
    }
    /* the chase: a pack he tapped, re-aimed every block (the parties' own way) */
    if (job.chase) { var c = null; job.packs.forEach(function (q) { if (q.id === job.chase) c = q; });
      if (!c) job.chase = null;
      else if (typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.to && cheb(TRAVEL.to[0], TRAVEL.to[1], c.x, c.y) > 1) { try { var keep = TRAVEL_SPEED; walkGo([c.x, c.y]); if (keep > 0) travelSpeedSet(keep); } catch (e) {} } }
    var near = job.packs.slice().sort(function (a, b) { return cheb(a.x, a.y, city.x, city.y) - cheb(b.x, b.y, city.x, city.y); })[0];
    if (near) job.target = { x: near.x, y: near.y };
    return false;
  };
  ARRIVE['hunt-kind'] = function (job, x, y) {
    if (job.stage === 'hunt') { var p = packNear(job, x, y, 1); if (p) return packFight(job, p) || true; return false; }
    if (job.stage === 'back' && atClient(job, x, y)) {
      var pre = job.twist === 'T23' ? 'The last of them had young in the den. Nobody says anything on the walk back. ' : '';   /* draft:true */
      paid(job, job.pay, pre + job.got + ' of ' + job.what + ' down, ' + job.from + ' pays ' + bats(job.pay) + '.');
    }
    return false;
  };
  END['hunt-kind'] = function (job, f, won, ran, o) {
    var k = K(job.plays) || {}, dead = Math.max(0, o.dead | 0), i = -1;
    job.packs.forEach(function (p, j) { if (p.id === f.pack) i = j; });
    job.got = (job.got | 0) + dead;
    if (i >= 0) { var p = job.packs[i]; p.n -= dead + (o.fled | 0); if (p.band) p.band = p.band.slice(0, Math.max(0, p.n)); if (p.n <= 0 || (won && !ran)) job.packs.splice(i, 1); else { p.smelt = false; } }
    job.chase = null;
    if (job.got >= job.need) {
      job.stage = 'hunt-done'; job.packs = []; job.stage = 'back'; backTo(job);
      sayLine('Hunt ' + Math.min(job.got, job.need) + '/' + job.need + '. Enough. Back to ' + job.from + ' to be paid.');   /* draft:true */
      save('contract:hunted'); return;
    }
    if (!job.packs.length) job.ring2 = (job.ring2 | 0) + 4;   /* roam until you find them: more, farther out */
    keepCount(job, k);   /* JOBS 5 __ONE_TRUE_COUNT__: the ones that ran are made up, so the packs out there are what is left */
    var left = Math.max(0, job.need - job.got), np = job.packs.length;
    sayLine((won && !ran ? '' : 'You pulled back. ') + 'Hunt ' + job.got + '/' + job.need + ': ' + job.what + '. ' + left + ' more out there' + (np > 1 ? ', in ' + np + ' packs' : '') + '.');   /* draft:true */
    save('contract:hunt');
  };

  /* ======================= CAMP: clear-camp ======================= */
  MAKE['clear-camp'] = function (job, k, row, town, R, tg) {
    if (job.real) { var sr = nearReal(job, R); if (sr) tg = { x: sr[0], y: sr[1] }; }
    if (!tg) return false;
    var base = 3; try { base = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
    var men = row.men || (base + ((k.extra_men | 0) || 0));
    job.camp = { x: tg.x, y: tg.y, men: men, of: men };
    if (job.twist === 'T17') job.camp.men = Math.max(2, Math.ceil(men / 2));
    job.foe = row.foe || 'brigands'; job.what = row.what || 'the camp';
    job.target = { x: tg.x, y: tg.y };
    job.flat = Math.max(1, Math.round(job.pay * (k.flat == null ? 0.6 : k.flat)));
    job.perHead = Math.max(1, Math.round(job.pay * (k.per_head_share == null ? 0.4 : k.per_head_share) / men));
    job.stage = 'camp';
    job.sayTake = 'Contract from ' + town.name + ': ' + job.what + '. A camp' + (job.placeName ? ' at ' + job.placeName : '') + ', ' + way(tg.x - town.x, tg.y - town.y) + ', ' + blocksWord(cheb(tg.x, tg.y, town.x, town.y)) +
      ', about ' + men + ' of them. Paid there: ' + bats(job.flat) + ' and ' + job.perHead + ' for every one put down.';   /* draft:true */
    return true;
  };
  ARRIVE['clear-camp'] = function (job, x, y) {
    if (job.stage !== 'camp' || cheb(x, y, job.camp.x, job.camp.y) > 1) return false;
    if (job.twist === 'T17' && !job.twistDone) { job.twistDone = true; now('Half of them are families with nowhere else. Fewer stand up to fight.'); }   /* draft:true */
    return fight(job, 'camp', job.camp.men, job.foe, job.what, { place: true }) || true;   /* JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__: a camp cleared is a place put down */
  };
  END['clear-camp'] = function (job, f, won, ran, o) {
    if (won && !ran) {
      var heads = Math.min(job.camp.of, Math.max(0, o.dead | 0)), n = Math.min(job.pay, job.flat + heads * job.perHead);
      if (job.twist === 'T17') n = job.pay;   /* the client lied; the fee locked at the offer (QR-AF rule 7) */
      return paid(job, n, 'Camp cleared: ' + job.what + '. Paid ' + bats(n) + ' (' + heads + ' put down).', true);   /* draft:true */
    }
    if (ran) {
      job.camp.men = Math.max(1, job.camp.men - (o.dead | 0));
      sayLine('You pulled back. The camp is still there: ' + job.camp.men + ' of them.');   /* draft:true */
      save('contract:camp'); return;
    }
    lost(job);
  };

  /* ======================= DELIVER: carry ======================= */
  /* one thing in the bag to another town; no truck and no slowness; thieves may wait on the road (QR-AF C1: 'brigands steal it
     and leave tracks to their lair'): lose to them and it is gone to their lair, a camp near the road; take it back there */
  MAKE['carry'] = function (job, k, row, town, R) {
    var path = pickDest(job, k, town, R); if (!path) return false;
    job.item = row.item || 'the package'; job.has = true;
    job.walked = 0; job.thiefAt = (job.twist === 'stolen') ? Math.max(3, Math.round(path.length * 0.5)) : -1;
    job.stage = 'carry';
    job.sayTake = 'Contract from ' + town.name + ': carry ' + job.item + ' to ' + String(job.dest.name).toUpperCase() + ', ' + way(job.target.x - town.x, job.target.y - town.y) + ', ' +
      blocksWord(cheb(job.target.x, job.target.y, town.x, town.y)) + '. ' + bats(job.pay) + ' when it is signed for there.';   /* draft:true */
    return true;
  };
  STEP['carry'] = function (job) {
    if (job.stage === 'carry') {
      job.walked = (job.walked | 0) + 1;
      if (job.thief && heldBand(job, 'thief')) return false;   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ */
      if (job.thief) { if (closeIn(job.thief)) return thiefFight(job); return false; }
      if (job.thiefAt > 0 && job.walked >= job.thiefAt && !quiet()) {   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (i) */
        job.thiefAt = -1;
        var at = aheadOf(job.id + ':thief'); if (!at) return false;
        var n = 2; try { n = Math.max(2, partyMath('job', { skulls: job.skulls }).count - 1); } catch (e) {}
        job.thief = { x: at[0], y: at[1], n: n }; newBand(job, 'thief');
        now(n + ' of them on the road ahead, and they know what you carry.');   /* draft:true */
        try { render(); } catch (e) {}
      }
    }
    return false;
  };
  function thiefFight(job) { var t = job.thief; return t ? fight(job, 'thief', t.n, 'brigands', 'thieves after ' + job.item) : false; }
  ARRIVE['carry'] = function (job, x, y) {
    if (job.stage === 'carry') {
      if (job.thief && cheb(job.thief.x, job.thief.y, x, y) <= 1) return thiefFight(job) || true;
      var t = townNear(x, y, 1);
      if ((t && t.name === job.dest.name) || cheb(x, y, job.target.x, job.target.y) <= 1) {
        paid(job, job.pay, cap(job.item) + ', signed for in ' + job.dest.name + '. Paid ' + bats(job.pay) + '.');   /* draft:true */
      }
      return false;
    }
    if (job.stage === 'lair' && cheb(x, y, job.lair.x, job.lair.y) <= 1) return fight(job, 'lair', job.lair.n, 'brigands', 'their lair, and ' + job.item) || true;
    return false;
  };
  END['carry'] = function (job, f, won, ran, o) {
    if (f.what === 'thief') {
      job.thief = null;
      if (won && !ran) { sayLine('They are down, and ' + job.item + ' is still in the bag. On to ' + job.dest.name + '.'); save('contract:carry'); return; }   /* draft:true */
      /* stolen: tracks to their lair, a camp off the road */
      var R = rng(seedOf(job.id + ':lair')), s2 = spotOut(city.x, city.y, 4, 7, R, true);
      if (!s2) return lost(job, 'They took ' + job.item + ' and their tracks go nowhere. The job is lost.');   /* draft:true */
      var n = 3; try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
      job.has = false; job.stage = 'lair'; job.lair = { x: s2[0], y: s2[1], n: n }; job.target = { x: s2[0], y: s2[1] };
      sayLine('They took ' + job.item + '. Their tracks go ' + way(s2[0] - city.x, s2[1] - city.y) + ', to a lair ' + cheb(s2[0], s2[1], city.x, city.y) + ' blocks off.');   /* draft:true */
      save('contract:stolen'); return;
    }
    if (f.what === 'lair') {
      if (won && !ran) { job.has = true; job.stage = 'carry'; job.lair = null; var d = gate(job.dest.x, job.dest.y) || [job.dest.x, job.dest.y]; job.target = { x: d[0], y: d[1] };
        sayLine('Got ' + job.item + ' back from their lair. On to ' + job.dest.name + '.'); save('contract:carry'); return; }   /* draft:true */
      sayLine(ran ? 'You pulled back. ' + cap(job.item) + ' is still in their lair.' : 'They held their lair. ' + cap(job.item) + ' is still there; the job is still yours.');   /* draft:true */
      save('contract:lair');
    }
  };

  /* ======================= DEFEND: hold-defend ======================= */
  /* the client's place, its gate marked HOLD; they come in the nights the client said, so he is there before the last of them
     (the nights are on the mark); standing at the mark the night comes: wave after wave, one fight each; every wave held pays its
     share and all held pays the whole job (QR-AF D1: burned attached locations cut the pay); not there in time, the place is raided */
  MAKE['hold-defend'] = function (job, k, row, town, R) {
    var sk = clamp(job.skulls, 1, 3), g0 = gate(town.x, town.y); if (!g0) return false;
    job.waves = row.waves || (k.waves_by_skulls || [1, 2, 3])[sk - 1]; job.wave = 0;
    job.by = day() + (row.days || k.days || 2);
    job.foe = row.foe || 'brigands'; job.what = row.what || ('the gate of ' + town.name);
    job.target = { x: g0[0], y: g0[1] };
    job.stage = 'hold';
    job.sayTake = 'Contract from ' + town.name + ': hold ' + job.what + '. They come within ' + (job.by - day()) + ' nights, ' + job.waves +
      (job.waves === 1 ? ' wave' : ' waves') + '. Stand on the HOLD mark at ' + town.name + ' before then.';
    return true;
  };
  function waveFight(job) {
    var n = 3; try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
    n = shareOf(n, job.waves);   /* JOBS 11/10: the waves split one contract */
    var w = job.wave + 1;
    now('They come. Wave ' + w + ' of ' + job.waves + '.');   /* draft:true */
    return fight(job, 'wave', Math.max(2, n + (w > 1 ? 1 : 0) - (w === 1 && job.waves > 1 ? 1 : 0)), job.foe, 'wave ' + w + ' at ' + job.from);
  }
  /* the next wave when the map has him back: tried on the beat until the one door takes it */
  function nextWave(job, tries) {
    setTimeout(function () {
      if (LOOP.held.indexOf(job) < 0 || job.stage !== 'hold') return;
      var busy = false; try { busy = !!LOOP.fighting || !!(window.parent && window.parent.CITYFIGHT) || (typeof FZOOMING !== 'undefined' && FZOOMING); } catch (e) {}
      if (busy || !waveFight(job)) { if ((tries | 0) < 60) nextWave(job, (tries | 0) + 1); }
    }, tries ? 500 : 2500);
  }
  STEP['hold-defend'] = function (job) {
    if (job.stage === 'hold' && job.wave === 0 && day() > job.by) {
      lost(job, 'They came without you. ' + job.from + ' was raided, and nobody pays for that.');   /* draft:true */
    }
    return false;
  };
  ARRIVE['hold-defend'] = function (job, x, y) {
    if (job.stage !== 'hold') return false;
    if (cheb(x, y, job.target.x, job.target.y) > 1 && !atClient(job, x, y)) return false;
    if (job.wave === 0 && day() > job.by) { lost(job, 'They came without you. ' + job.from + ' was raided, and nobody pays for that.'); return false; }   /* draft:true */
    return waveFight(job) || true;
  };
  END['hold-defend'] = function (job, f, won, ran, o) {
    if (won && !ran) {
      job.wave++;
      if (job.wave >= job.waves) return paid(job, job.pay, job.from + ' held, all ' + job.waves + (job.waves === 1 ? ' wave' : ' waves') + '. Paid ' + bats(job.pay) + '.');   /* draft:true */
      sayLine('Wave ' + job.wave + ' of ' + job.waves + ' held. They regroup.');   /* draft:true */
      save('contract:wave'); nextWave(job, 0); return;
    }
    if (job.wave > 0) {   /* partial: what was held pays its share */
      var n = Math.max(1, Math.floor(job.pay * job.wave / job.waves));
      return paid(job, n, 'They got in on wave ' + (job.wave + 1) + '. ' + job.wave + ' of ' + job.waves + ' held: paid ' + bats(n) + '.');   /* draft:true */
    }
    lost(job, 'They got in. ' + job.from + ' was raided, and nobody pays for that.');   /* draft:true */
  };

  /* ======================= RECOVER: recover-return ======================= */
  /* the thing is somewhere in the valley, with whoever has it now (men, beasts, or nobody); reach it, take it (the fight where
     somebody holds it), bring it back to the client to be paid. QR-AF R1's twist as one that plays: they moved it (the place is
     empty, fresh tracks go on two to four blocks) */
  MAKE['recover-return'] = function (job, k, row, town, R) {
    var b = k.blocks || [6, 14], s = (job.real ? nearReal(job, R) : null) || spotOut(town.x, town.y, b[0], b[1], R, true); if (!s) return false;
    job.spot = { x: s[0], y: s[1] }; job.target = { x: s[0], y: s[1] };
    job.item = row.item || 'it'; job.where = row.where || null; job.foe = row.foe || 'brigands'; job.has = false;
    var n = 3; try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
    job.guards = row.guards === 0 ? 0 : (row.guards || n);
    job.stage = 'get';
    job.sayTake = 'Contract from ' + town.name + ': get ' + job.item + ' back' + (job.placeName ? ' from ' + job.placeName : job.where ? ' from ' + job.where : '') + ', ' +
      way(s[0] - town.x, s[1] - town.y) + ', ' + blocksWord(cheb(s[0], s[1], town.x, town.y)) + '. ' +
      (job.guards ? 'About ' + job.guards + (isBeastFoe(job.foe) ? ' animals are' : ' are') + ' on it.' : 'Nobody guards it, they say.');
    return true;
  };
  /* 'they moved it' (the R1 twist): the new spot, from the job's own dice and the glass as it stands round the old one (WORLD 4: the
     camera no longer decides it, so the promise walks the same leg; measured, the twist was the recover jobs' whole overrun) */
  function movedSpot(job) {
    var g0 = GLASS_AT, cx = city.x, cy = city.y; GLASS_AT = { x: job.spot.x | 0, y: job.spot.y | 0 };
    try { city.x = job.spot.x | 0; city.y = job.spot.y | 0; return spotOut(job.spot.x, job.spot.y, 2, 4, rng(seedOf(job.id + ':moved')), true); }
    finally { GLASS_AT = g0; city.x = cx; city.y = cy; }
  }
  function gotIt(job, pre) {
    job.has = true; job.stage = 'back'; backTo(job); flash('GOT ' + job.item);
    sayLine((pre || '') + 'Got ' + job.item + '. Back to ' + job.from + ' to be paid.');   /* draft:true */
    save('contract:got');
  }
  ARRIVE['recover-return'] = function (job, x, y) {
    if (job.stage === 'get' && cheb(x, y, job.spot.x, job.spot.y) <= 1) {
      if (job.twist === 'moved' && !job.twistDone) {   /* they moved it: the tracks go on */
        job.twistDone = true;
        var s2 = movedSpot(job);
        if (s2) { if (!job.ground) job.ground = { x: job.spot.x, y: job.spot.y };   /* JOBS 11/21 __THE_ONES_WHO_MOVED_IT__: they carried it from here */
          job.spot = { x: s2[0], y: s2[1] }; job.target = { x: s2[0], y: s2[1] };
          now('Empty. They moved it; fresh tracks go ' + way(s2[0] - x, s2[1] - y) + ', ' + cheb(s2[0], s2[1], x, y) + ' blocks.'); try { render(); } catch (e) {} return false; }   /* draft:true */
      }
      if (job.guards > 0) return fight(job, 'guards', job.guards, job.foe, 'the ones holding ' + job.item) || true;
      gotIt(job); return false;
    }
    if (job.stage === 'back' && atClient(job, x, y)) paid(job, job.pay, cap(job.item) + ', back in ' + job.from + '. Paid ' + bats(job.pay) + '.');   /* draft:true */
    return false;
  };
  END['recover-return'] = function (job, f, won, ran, o) {
    if (won && !ran) return gotIt(job, 'They are down. ');   /* draft:true */
    job.guards = Math.max(1, job.guards - (o.dead | 0));
    sayLine((ran ? 'You pulled back. ' : 'They held on to it. ') + cap(job.item) + ' is still there, ' + job.guards + ' on it. The job is still yours.');   /* draft:true */
    save('contract:guards');
  };

  /* ======================= PATROL: patrol ======================= */
  /* walk two posts and come back (Battle Brothers: 'patrol two settlements and return; paid for heads; the closest camps
     spawn roaming parties while you are on it'); the posts are other towns or road posts six to eighteen blocks out, marked
     POST 1 and POST 2, walked in any order; past each a band comes out ahead on his road; every one put down on the patrol
     counts; back at the client: half flat, half a head, capped (QR-AF P1: per head capped, the only kind besides CLEAR) */
  MAKE['patrol'] = function (job, k, row, town, R) {
    var b = k.post_blocks || [6, 18], posts = [];
    var ts = towns().filter(function (t) { var d = cheb(t.x, t.y, town.x, town.y); return t.name !== town.name && d >= b[0] && d <= b[1]; });
    ts.sort(function () { return R() - 0.5; });
    for (var i = 0; i < ts.length && posts.length < 2; i++) { var g1 = gate(ts[i].x, ts[i].y);
      if (g1 && route(city.x, city.y, g1[0], g1[1]) && !posts.some(function (p) { return cheb(p.x, p.y, g1[0], g1[1]) < 5; })) posts.push({ x: g1[0], y: g1[1], name: ts[i].name, done: false }); }
    for (var t = 0; t < 10 && posts.length < 2; t++) { var s = spotOut(town.x, town.y, b[0], b[1], R, true);
      if (s && !posts.some(function (p) { return cheb(p.x, p.y, s[0], s[1]) < 5; })) posts.push({ x: s[0], y: s[1], name: null, done: false }); }
    if (posts.length < 2) return false;
    var sk = clamp(job.skulls, 1, 3);
    job.posts = posts; job.heads = 0; job.cap = row.cap || (k.cap_by_skulls || [4, 7, 10])[sk - 1];
    job.bands = (k.bands_by_skulls || [1, 2, 2])[sk - 1]; job.bandsOf = job.bands; job.band = null; job.walked = 0;   /* JOBS 11/21: the bands the contract is split between, kept (the card's share) */
    job.flat = Math.max(1, Math.round(job.pay * (k.flat == null ? 0.5 : k.flat)));
    job.perHead = Math.max(1, Math.round((job.pay - job.flat) / job.cap));
    job.target = { x: posts[0].x, y: posts[0].y };
    job.stage = 'patrol';
    job.sayTake = 'Contract from ' + town.name + ': walk the posts' + (posts[0].name ? ' at ' + posts[0].name : '') + (posts[1].name ? ' and ' + posts[1].name : '') +
      ' and come back. ' + bats(job.flat) + ', and ' + job.perHead + ' for every one you put down on the way, up to ' + job.cap + '.';
    return true;
  };
  /* WORLD 4: a post at a town is walked from any side of that town (__ANY_SIDE_OF_A_TOWN_IS_ITS_DOOR__): PLAY walks to the town's
     nearest side, and a post counted only on the eight blocks round the town's one gate stood unwalked on the far side */
  function postAt(q, x, y) { if (cheb(q.x, q.y, x, y) <= 1) return true; if (!q.name) return false; var t = townNear(x, y, 1); return !!(t && String(t.name).toUpperCase() === String(q.name).toUpperCase()); }
  function postNext(job) { var n = null; job.posts.forEach(function (p) { if (!p.done && !n) n = p; }); return n; }
  function postWalked(job, p) {
    p.done = true;
    var left = job.posts.filter(function (q) { return !q.done; }).length, n = job.posts.length - left;
    flash(p.name ? String(p.name) + ' WALKED' : 'POST ' + (job.posts.indexOf(p) + 1) + ' WALKED');
    var line = 'Post ' + n + ' of ' + job.posts.length + ' walked' + (p.name ? ' at ' + p.name : '') + '.';
    if (job.twist === 'event' && !job.twistDone && left === 0) {   /* the patrol's road event, kept as text (QR-AF P1: the crucified man) */
      job.twistDone = true; line += ' A man is tied to the post sign, very still, facing the road. Nobody in the crew says anything.';   /* draft:true */
    }
    if (left) { var nx = postNext(job); job.target = { x: nx.x, y: nx.y }; line += ' On to the next.'; }
    else { job.stage = 'back'; backTo(job); line += ' Back to ' + job.from + ' to be paid.'; }
    if (job.bands > 0) { job.bands--; job.bandDue = (job.walked | 0) + 3; job.bandPost = { x: p.x, y: p.y }; }   /* JOBS 11/21: the band due comes off this post's road (its ground, as the card read it) */
    sayLine(line); save('contract:post');   /* draft:true */
  }
  function bandFight(job) { var b = job.band; return b ? fight(job, 'band', b.n, 'brigands', 'a crew on the patrol road') : false; }
  STEP['patrol'] = function (job) {
    if (job.stage !== 'patrol' && job.stage !== 'back') return false;
    job.walked = (job.walked | 0) + 1;
    if (job.band && heldBand(job, 'band')) { if (job.stage === 'patrol') { var ph = null; job.posts.forEach(function (q) { if (!q.done && !ph && postAt(q, city.x, city.y)) ph = q; }); if (ph) postWalked(job, ph); } return false; }   /* __EVERYONE_IN_THE_FIGHT_HOLDS__: the posts still count while they hold the field */
    if (job.band) { if (closeIn(job.band)) return bandFight(job); return false; }
    if (job.bandDue && job.walked >= job.bandDue && !quiet()) {   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (i) */
      job.bandDue = 0;
      var at = aheadOf(job.id + ':band:' + job.walked);
      if (at) { var n = 2; try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) {}
        n = shareOf(n, job.bandsOf || job.bands + 1);   /* JOBS 11/10: the patrol's bands split one contract. JOBS 11/21 (A JOB THAT CHANGES AFTER THE YES): split
           by the bands the contract had, never the bands left (postWalked counts one down before this band comes): MEASURED on the demo, the
           dam patrol's card read two bands of 3 asked (2 kids each) and each band came asked 4 (2 ancient bison, then a feral bull) */
        job.band = { x: at[0], y: at[1], n: n, ground: job.bandPost || null }; newBand(job, 'band'); window.__JOB_BANDS = (window.__JOB_BANDS | 0) + 1;
        now('A crew on the patrol road, ' + n + ' of them, coming your way.'); try { render(); } catch (e) {} }   /* draft:true */
    }
    if (job.stage === 'patrol') { var p = null; job.posts.forEach(function (q) { if (!q.done && !p && postAt(q, city.x, city.y)) p = q; }); if (p) postWalked(job, p); }
    return false;
  };
  ARRIVE['patrol'] = function (job, x, y) {
    if (job.band && cheb(job.band.x, job.band.y, x, y) <= 1) return bandFight(job) || true;
    if (job.stage === 'patrol') { var p = null; job.posts.forEach(function (q) { if (!q.done && !p && postAt(q, x, y)) p = q; }); if (p) postWalked(job, p); return false; }
    if (job.stage === 'back' && atClient(job, x, y)) {
      var heads = Math.min(job.cap, job.heads | 0), n = Math.min(job.pay, job.flat + heads * job.perHead);
      paid(job, n, 'The patrol is walked. ' + heads + ' put down on the road. Paid ' + bats(n) + '.', true);   /* draft:true */
    }
    return false;
  };
  END['patrol'] = function (job, f, won, ran, o) {
    job.heads = (job.heads | 0) + Math.max(0, o.dead | 0); job.band = null;
    sayLine((won && !ran ? 'They are down. ' : 'You got clear of them. ') + 'Patrol: ' + Math.min(job.cap, job.heads) + ' of ' + job.cap + ' heads.');   /* draft:true */
    save('contract:band');
  };

  /* ======================= LEGS: EVERY KIND A DATA ROW CAN WRITE (CONTENT [eight more job kinds], 11/2/26) =======================
     PAOLO 11/2: 'I want more content for the game, more content.' Battle Brothers' contract list is longer than ours (Raid
     Caravan, Escort Envoy, the named bounty, Discover Location, Raze, Big Game, Free the Prisoners: reference/library/battle_brothers/).
     A kind with 'legs' in records/target/BOHEMIA_JOB_KINDS.json plays here with no code of its own: each leg is a place to go
     ('spot' | 'road' | 'far' out from the last place, 'town' another town, 'client' back to the client to be paid) and what is
     there when he arrives: 'wait' minutes on the clock first, 'dark' (he waits for dark), a 'talk' (a face and two or three
     choices, slices/bohemia_road_events.js's mouth card; a choice may 'fight', settle for part of the pay, or end it), a 'fight'
     (a band through the one door, the map's party math when n is 'party'), 'say' (the words when it is done), 'fx' (what the
     leg gives: a man, food, gear, a town's opinion; the road events' own effects). A 'twist' slips an extra leg in at its rate.
     A lost fight leaves the ones still standing; the job waits on them. A modder writes a kind as a row. */
  function legsKind(kind) { var k = K(kind); return k && Array.isArray(k.legs) && k.legs.length ? k : null; }
  function legNow(job) { return job && job.legs ? job.legs[job.li | 0] || null : null; }
  function legSpot(L, town, prev, R, used) {
    var b = L.blocks || [6, 12];
    if (L.go === 'client') { var d = gate(town.x, town.y) || [town.x, town.y]; return { x: d[0], y: d[1], town: true, name: town.name }; }
    if (L.go === 'town') {
      /* JOBS 2 11/28 __THE_LINE__: a town a job already goes to is not its next town (MEASURED: the Church's line went to the Colorful
         twice), and with no town in the leg's range the nearest other one stands before a made place (the Network's line found one) */
      var other = function (t) { return t.name !== town.name && (used || []).indexOf(t.name) < 0; };
      var ts = towns().filter(function (t) { var dd = cheb(t.x, t.y, town.x, town.y); return other(t) && dd >= b[0] && dd <= b[1]; });
      ts.sort(function () { return R() - 0.5; });
      var far = towns().filter(function (t) { return other(t) && ts.indexOf(t) < 0; }).sort(function (a, c) { return Math.abs(cheb(a.x, a.y, town.x, town.y) - b[1]) - Math.abs(cheb(c.x, c.y, town.x, town.y) - b[1]) || (a.name < c.name ? -1 : 1); });
      ts = ts.concat(far.slice(0, 4));
      for (var i = 0; i < ts.length; i++) { var g = gate(ts[i].x, ts[i].y); if (g && route(city.x, city.y, g[0], g[1])) return { x: g[0], y: g[1], town: true, name: ts[i].name }; }
      L.go = 'spot'; if (!L.name) L.name = L.alt || 'THE CROSSROADS';   /* no town in range: a place out there, still named by the row */
    }
    for (var t = 0; t < (L.go === 'road' ? 14 : 1); t++) {
      var s = spotOut(prev.x, prev.y, b[0], b[1], R, true); if (!s) continue;
      if (L.go === 'road') { var c = null; try { c = om.at(s[0], s[1]); } catch (e) {} if (!(c && CITY_PAVED[c.district]) && t < 13) continue; }
      return { x: s[0], y: s[1], town: false };
    }
    return null;
  }
  function makeLegs(job, k, row, town, R) {
    var legs = ((row && Array.isArray(row.legs) && row.legs.length) ? row.legs : k.legs).map(function (L) { return JSON.parse(JSON.stringify(L)); });   /* WORLD 9: a board row may carry its own legs (a named giant's hunt is big game with its own animal) */
    /* JOBS 2 11/30 __EVERY_PLAIN_JOB_CAN_TURN__ (Paolo's note 6, 11/30: Battle Brothers' Return Item goes 70% the thieves, 15% a worse crowd,
       15% a stranger's better offer): a kind may carry several turns (k.turns), one roll for all of them, the first whose share it falls in
       is the job's; a kind with one twist plays as before (the same single roll). The turn is in the plan, so the card shows it before yes */
    var TW = Array.isArray(k.turns) ? k.turns : (k.twist && k.twist.leg ? [k.twist] : []), roll = TW.length ? R() : 1, acc = 0;
    for (var ti = 0; ti < TW.length; ti++) { var tw = TW[ti]; acc += +tw.rate || 0; if (tw.leg && roll < acc) { legs.splice(clamp(tw.at | 0, 0, legs.length - 1), 0, JSON.parse(JSON.stringify(tw.leg))); job.twist = tw.id || 'twist'; break; } }
    var prev = { x: town.x, y: town.y }, usedTowns = [];
    for (var i = 0; i < legs.length; i++) { var L = legs[i], A = L.go === 'again' ? legs[clamp(L.at | 0, 0, i - 1)] : null,   /* JOBS 11/11: 'again' is a leg before it (Restore Location's walk back with the workers); 'round' is out from the client's own town (Break Siege) */
        p = A ? { x: A.x, y: A.y, town: A.town, name: A.townName } : legSpot(L, town, L.round ? { x: town.x, y: town.y } : prev, R, usedTowns); if (!p) return false;
      if (p.town && p.name && L.go !== 'client') usedTowns.push(p.name);
      if (A && !L.name) L.name = A.name;
      L.x = p.x; L.y = p.y; L.town = !!p.town; L.townName = p.name || null; if (!L.name && p.name) L.name = p.name;
      if (L.fight) { var n = L.fight.n; if (n === 'party' || !n) { try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) { n = 3; } n = legShare(n, L.fight); } L.fight.left = Math.max(1, n | 0); }   /* JOBS 11/10: a leg's share */
      if (!p.town) prev = { x: p.x, y: p.y }; }
    job.legs = legs; job.li = 0; job.payMult = 1; job.stage = 'legs'; job.target = { x: legs[0].x, y: legs[0].y };
    var outs = legs.filter(function (L) { return L.go !== 'client'; }), last = legs[legs.length - 1];
    job.sayTake = 'Contract from ' + town.name + ': ' + job.title + '. ' + outs.map(function (L) { return cap(String(L.act || job.word).toLowerCase()) + ' at ' + (L.name || 'the place') + ', ' +
      way(L.x - town.x, L.y - town.y) + ', ' + blocksWord(cheb(L.x, L.y, town.x, town.y)); }).join('; then ') + (last.go === 'client' ? '; then back to ' + town.name + ' to be paid.' : '.') +
      ' Pays ' + bats(job.pay) + '.';   /* draft:true */
    return true;
  }
  /* JOBS 8 (rule 538): a leg's own effect (the still burnt, the water handed over) is the job, not his choice there: it moves the town's
     bar and pays no heard followers (the job's card already says what the job pays); a choice in a leg's talk is a deed (o.opt) and pays */
  function legsFx(job, fx, name, o) { var RE = root.BohemiaRoadEvents; if (!fx || !RE) return null; o = o || {}; try { return RE.apply(fx, { id: job.id, name: name || job.title, why: 'contract: ' + job.title, opt: o.opt != null ? o.opt : null, unheard: !!o.unheard }); } catch (e) { return null; } }
  function legsPaid(job, line) { var n = Math.round(job.pay * (job.payMult == null ? 1 : job.payMult)); paid(job, n, (line ? line + ' ' : '') + 'Paid ' + bats(n) + '.'); }   /* draft:true */
  function legDone(job, line) {
    var L = legNow(job); if (L) { L.done = true; var r = legsFx(job, L.fx, null, { unheard: true }); if (r && r.got && r.got.length) line = (line ? line + ' ' : '') + '(' + r.got.join(', ') + ')';
      if (L.clout) { var cg = cloutOf(L.clout); if (cg && root.BohemiaRenown) { try { if (!L.fight) BohemiaRenown.add(cg, String(L.clout), 'job:' + job.id + ':leg' + (job.li | 0), false, { row: String(L.clout), where: L.name || L.townName || null }); line = (line ? line + ' ' : '') + '(+' + (BohemiaRenown.paidOf ? BohemiaRenown.paidOf(cg) : cg) + ' ' + BohemiaRenown.WORD + ')'; } catch (e) {} } } }   /* JOBS 7 (rule 523(d)): the feed says it, as paid */   /* JOBS 11/11: a place put down, Battle Brothers' 'Destroying a Location' (renown.json gains); JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__: a leg that fought for it was paid at the fight's end (fightEnd, +10 in place of +5) */
    job.li = (job.li | 0) + 1; root.__JOB_LEGS = (root.__JOB_LEGS || []).concat([{ id: job.id, leg: job.li, kind: job.plays }]).slice(-40);
    var N = legNow(job);
    if (!N) return legsPaid(job, line);
    job.target = { x: N.x, y: N.y }; flash(String((L && L.act) || job.word) + ' DONE');
    sayLine((line ? line + ' ' : '') + (N.go === 'client' ? 'Back to ' + job.from + ' to be paid.' : 'Next: ' + String(N.act || 'go').toLowerCase() + ' at ' + (N.name || 'the next place') + '.'));   /* draft:true */
    save('contract:leg'); try { render(); } catch (e) {}
  }
  function legThere(L, x, y) { if (L.town) { var t = townNear(x, y, 1); return !!(t && t.name === L.townName); } return cheb(x, y, L.x, L.y) <= 1; }
  function legFight(job, L) { return fight(job, 'leg' + (job.li | 0), L.fight.left, L.fight.foe || 'brigands', L.fight.label || 'trouble at ' + (L.name || 'the place'), { foe: L.fight.label || null, place: L.clout === 'place_destroyed', go: legGo(job.legs || (K(job.plays) || {}).legs, L) }) || true; }
  /* STAFF 7 12/6 (VAMILY rule 515(b)): where a leg's fight is ('spot': a den, a pen, a ruin he goes into; 'road'; 'far'), its 'again' the
     leg it goes back to; the hand-over carries it (legGo) so the camp book can say whether the camp stands (engine/bohemia_camp.js inFight) */
  function legGo(LL, L) { var g = L && L.go === 'again' ? ((LL || [])[L.at | 0] || {}).go : L && L.go; return g ? String(g) : null; }
  /* a talk choice's chip: its share or its fight, then what the town hears (JOBS 8, rule 538: '40% PAY · +12 FOLLOWERS · NETWORK LIKES YOU') */
  function talkTag(RE, o) {
    var b = o.tag || (o.go === 'fight' ? 'A FIGHT' : o.pay != null ? Math.round(o.pay * 100) + '% PAY' : null);
    if (b == null) return RE.tagOf(o);
    var h = ''; try { h = RE.heardTag ? RE.heardTag(o.fx && o.fx.mood) : ''; } catch (e) { h = ''; }
    return h ? b + ' \u00b7 ' + h : b;
  }
  function legTalk(job, L) {
    var RE = root.BohemiaRoadEvents, T = L.talk; if (!RE || !RE.card) { L.talked = true; return legsArrive(job, L.x, L.y); }
    RE.card({ look: T.look, name: T.name, from: T.from, text: T.says, head: String(job.word || 'JOB') + ' · ' + String(job.title).toUpperCase(),
      opts: (T.opts || []).slice(0, 3).map(function (o, oi) { return { t: o.t, tag: talkTag(RE, o), fn: function () {
        L.talked = true; root.__JOB_TALKS = (root.__JOB_TALKS || []).concat([{ id: job.id, t: o.t }]).slice(-20);
        var ofx = o.fx; if (o.pay_x != null) { ofx = {}; for (var fk in (o.fx || {})) ofx[fk] = o.fx[fk]; ofx.bats = Math.round((job.pay | 0) * +o.pay_x); }   /* JOBS 2 11/30: the stranger pays a share of the job */
        var r = legsFx(job, ofx, T.name, { opt: 'talk' + (job.li | 0) + ':' + oi }); if (o.pay != null) job.payMult = +o.pay;
        RE.close(false);
        var said = (r && r.say) ? T.name + ': ' + r.say : '';
        if (o.go === 'fight') { if (!(L.fight && L.fight.left > 0)) L.fight = { left: 2, foe: 'brigands', label: T.name }; if (said) sayLine(said); legFight(job, L); return; }
        if (o.betray) { if (L.fight) L.fight.left = 0; L.done = true; soldOut(job, o, said || o.say || null); return; }   /* JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__ */
        if (o.go === 'lost') { lost(job, said || null); return; }
        if (o.go === 'paid') { if (L.fight) L.fight.left = 0; L.done = true; legsPaid(job, said || o.say || null); return; }   /* JOBS 11/14 (rule 447): the job turns halfway and ends where he stands, paid by the side he chose (payMult from the choice) */
        if (L.fight) L.fight.left = 0;   /* talked past the fight */
        legDone(job, said || o.say || null);
      } }; }) });
    return true;
  }
  /* JOBS 4 12/4 __RENOWN_AT_BATTLE_BROTHERS_PACE__ (rule 506(e)): a job SOLD OUT. Battle Brothers pays 'Betrayal on Contract -200' to the
     name when the company takes the other side's money against its employer (return_item_contract.nut: the stranger's offer;
     escort_envoy_contract.nut: the shady man; escort_caravan_contract.nut: turning on the caravan), and the job is over. A choice says
     it in the data (BOHEMIA_JOB_KINDS.json opts: betray true, and act, the town's own row, else its failed job): the other side's money
     (its pay_x, through the choice's fx; or its pay share, from them), the job lost with its town, the name's betrayal. */
  function soldOut(job, o, line) {
    if (o.go === 'paid' && o.pay > 0) { var n = Math.round((job.pay | 0) * +o.pay); try { BohemiaPurse.credit(purseGet(), 'electricity', n, 'paid by the other side: ' + job.title, 'soldout:' + job.id, day()); } catch (e) {}
      line = (line ? line + ' ' : '') + 'They pay ' + bats(n) + '.'; }   /* draft:true */
    lost(job, (line ? line + ' ' : '') + job.from + ' will hear who you sold them out to.', 'betray_contract', o.act || null);   /* draft:true */
  }
  function legsArrive(job, x, y) {
    var L = legNow(job); if (!L || !legThere(L, x, y)) return false;
    if (L.go === 'client') { legDone(job, L.say || null); return false; }
    if (L.dark && !L.darked) { var m = 0; try { if (!isNight()) m = Math.max(0, NIGHT_FROM - T.min); } catch (e) {}
      /* WORLD 21 (12/4, slices/bohemia_gate_stand.js): the wait for dark stands on the map too (the day going down round him, the clock
         on the beat, breakable); the minutes are the clock's own each time he arrives; it hands back here when it is dark */
      var GSd = root.BohemiaGateStand;
      if (m > 0 && GSd && GSd.wantsDark(job, L)) return GSd.stand(job, L, function (stood) { L.darked = true; now('You wait for dark: ' + timeWords(stood || m) + '.'); return legsArrive(job, city.x, city.y); }, { dark: m });   /* draft:true */
      L.darked = true; if (m > 0) { try { advance(m); } catch (e) {} now('You wait for dark: ' + timeWords(m) + '.'); } }   /* draft:true */
    if (L.wait && !L.waited) {
      /* WORLD 20 (12/2, slices/bohemia_gate_stand.js): a kind its data names stands the wait on the map (stopped at the gate, the clock
         on the beat, the world stepping, breakable; the rest kept on L.waitLeft); it hands back here when the time is stood */
      var GSt = root.BohemiaGateStand;
      if (GSt && GSt.wants(job, L)) return GSt.stand(job, L, function () { L.waited = true; now(L.waitSay || ('You wait ' + timeWords(L.wait) + '.')); return legsArrive(job, city.x, city.y); });   /* draft:true */
      L.waited = true; try { advance(L.wait | 0); } catch (e) {} now(L.waitSay || ('You wait ' + timeWords(L.wait) + '.')); }   /* draft:true */
    if (L.talk && !L.talked) return legTalk(job, L);
    if (L.fight && L.fight.left > 0) return legFight(job, L);
    legDone(job, L.say || null);
    return false;
  }
  function legsEnd(job, f, won, ran, o) {
    var L = legNow(job); if (!L || !L.fight) return;
    if (won && !ran) { L.fight.left = 0; legDone(job, L.say || 'They are down.'); return; }   /* draft:true */
    L.fight.left = Math.max(1, L.fight.left - (o.dead | 0));
    sayLine((ran ? 'You pulled back. ' : 'They held. ') + L.fight.left + ' still at ' + (L.name || 'the place') + '. The job is still yours.');   /* draft:true */
    save('contract:leg');
  }
  function legsWire() {
    if (!DATA || !DATA.kinds) return;
    Object.keys(DATA.kinds).forEach(function (kind) { var k = legsKind(kind); if (!k || MAKE[kind]) return;
      BUILT[kind] = 1; MAKE[kind] = makeLegs; ARRIVE[kind] = legsArrive; END[kind] = legsEnd;
      if (k.legs[k.legs.length - 1].go === 'client') BACK[kind] = 1; });
  }

  /* ---------- THE FIVE MOMENTS THE MAP'S LOOP HANDS OVER ---------- */
  /* 1. TAKEN at the board: the kind decides where the job is and what it says; false = it plays as today's crew */
  /* the plan's place is the job's place (WORLD 4): the first time a job is planned at a town on a day, the map's own target for it is
     kept, and every later plan and the yes use it (the map's target leaned on how many jobs he held and on the camera, so a board
     that said one place could make the job at another once he took a second job or looked away) */
  function planKey(id, tn) { try { return String(id) + '@' + String(tn) + ':' + day() + ':' + (LOOP.done | 0); } catch (e) { return null; } }
  function planKeep(key, tg) { if (!key) return; if (++PLAN_TG_N > 400) { PLAN_TG = {}; PLAN_TG_N = 1; } PLAN_TG[key] = tg ? { x: tg.x | 0, y: tg.y | 0 } : null; }
  function make(job, c, town, tg, dry) {
    var g0 = GLASS_AT; GLASS_AT = { x: town.x | 0, y: town.y | 0 };
    try {
      var key = planKey(c && c.id, town.name);
      if (key && PLAN_TG[key] !== undefined) { tg = PLAN_TG[key]; if (tg) job.target = { x: tg.x, y: tg.y }; }
      else if (key && tg) planKeep(key, tg);
      return make0(job, c, town, tg, dry);
    } finally { GLASS_AT = g0; }
  }
  function make0(job, c, town, tg, dry) {
    var kind = kindOf(c), k = K(kind), row = (DATA && DATA.offers && DATA.offers[c.id]) || {};
    job.kind = kind; job.verb = k ? k.verb : 'CLEAR'; job.word = k ? k.word : 'CLEAR'; job.plays = 'clear-crew';
    /* the place its words name (rule 164 item 3): the client's town always, and the row's place */
    job.from = town.name; job.fromAt = { x: town.x | 0, y: town.y | 0 };
    var pl = row.place || null;
    job.placeName = pl && pl.name ? String(pl.name).toUpperCase() : null;
    job.real = pl && pl.real ? realPlace(pl.real) : null;
    job.placeWay = pl && pl.way ? String(pl.way) : null;
    job.destTown = pl && pl.town ? String(pl.town) : null;   /* JOBS 2 11/27 __THE_CARAVAN_GOES_TOWN_TO_TOWN__: a row that goes to one of the valley's towns */
    if (!built(kind) || kind === 'clear-crew' || window.__JOB_KINDS_OFF) {
      /* today's crew job: at the real place when the words name one (a crew he can reach beside it), else where the map put it */
      if (job.real && !window.__JOB_KINDS_OFF) { var R0 = rng(seedOf(job.id + ':crew')), s0 = nearReal(job, R0); if (s0) { job.target = { x: s0[0], y: s0[1] };
        job.sayTake = 'Contract from ' + town.name + ': ' + job.title + ', at ' + job.placeName + ', ' + way(s0[0] - town.x, s0[1] - town.y) + ', ' + blocksWord(cheb(s0[0], s0[1], town.x, town.y)) + '. Pays ' + bats(job.pay) + '.'; } }   /* draft:true */
      return false;
    }
    var R = rng(seedOf(job.id + ':' + town.name + ':' + day() + ':' + (LOOP.done | 0)));
    job.twist = (R() < (k.twist_rate || 0)) ? pickOf(k.twists, R) : null;
    /* A REAL PLACE OUT IN THE REGION THAT IS NOT ON THE MAP YET (the region's real places arrive with the land's painting, a few
       seconds after the map on a computer, much longer on a slow box): the job WAITS for it, never a made place wearing its name */
    if (pl && pl.real && !job.real && !(root.BOH_REGION && root.BOH_REGION.ready)) {
      job.plays = kind; job.made = day(); job.stage = 'wait'; job.waitReal = String(pl.real);
      job.sayTake = 'Contract from ' + town.name + ': ' + job.title + '. ' + job.placeName + ' is out past the valley; the map shows it in a moment.';   /* draft:true */
      if (!dry) window.__JOB_MADE = (window.__JOB_MADE || []).concat([{ id: job.id, kind: kind, twist: job.twist, wait: job.waitReal }]).slice(-20);
      return true;
    }
    var ok = false; try { ok = MAKE[kind](job, k, row, town, R, tg); } catch (e) { ok = false; }
    if (!ok) { job.sayTake = null; return false; }
    job.plays = kind; job.made = day();
    if (!dry) window.__JOB_MADE = (window.__JOB_MADE || []).concat([{ id: job.id, kind: kind, twist: job.twist }]).slice(-20);
    return true;
  }

  /* ---------- A JOB SAYS HOW FAR (WORLD [a job says how far], rule 186(c), Paolo 10/25: 'every time a job is presented it should
     show how long it's going to take to get there... it sends me to the other side of the map without me knowing'). MEASURED:
     the board's person said the job and its pay; where it went, how many blocks and how many hours, he learned after the yes
     (the take line, 'walk three carts under tarps to PRIMM, south-west, about 148 blocks'), and the hours never. Battle Brothers
     shows the contract's target on the map and the days to it before you sign.
     NOW the trip is worked out BEFORE the yes, by the same code the yes runs: plan() is make() on a copy (a dry run: the same
     dice, seeded by the job, the town, the day and the jobs done, the same target the map would give it), and the trip is the
     map's own road (cityRoute) costed by the map's own clock (cityStepMins), at the job's own pace (the carts walk at 1.6).
     Where he stands at the town, the trip is that job's exact one; from the phone, the walk to the town is exact and the job's
     own leg exact for a real place (PRIMM), else the kind's range off the data file, said as a range. A job that pays back home
     says 'and back'. Nothing walks on a yes: taking a job never starts a journey (his GO is a touch on the map). ---------- */
  var BACK = { 'find-place': 1, 'find-person': 1, 'hunt-kind': 1, 'recover-return': 1, 'patrol': 1 };
  /* ---------- A JOB'S TIME IS THE TRUTH (WORLD 4, rule 307, ask lines 242 and 299; Paolo 11/2, the second time: 'the time that it
     takes on these quests are extremely inaccurate a lot of the times, so that needs to get fixed for real'). MEASURED FIRST
     (tools/bohemia_world_job_time_probe.js: jobs of every kind at five towns, from the board and from the phone, by day and by
     night, walked with PLAY and with his own taps, every fight won, the promise against every minute the map's clock spent;
     records/BOHEMIA_WORLD_A_JOBS_TIME_IS_THE_TRUTH_11_2_26.md has the table). THE CAUSES, and what each became:
       1 TWO ROADS. The promise costed the fewest BLOCKS (cityRoute, a breadth-first search); PLAY walks the fewest MINUTES
         (mapBestRoute: roads are twice as fast as rough going), and a tap on the job's mark walked the blocks. NOW ONE ROAD: the
         promise, PLAY and a tap on the job's mark all walk walkRoute(), which IS the map's PLAY road in the valley (mapBestRoute)
         and the map's own region road out past it (cityRoute / townDoorWalk); every block costed by the map's own clock.
       2 A FIND WAS COSTED TO THE MIDDLE OF ITS RING and home from there; it is found within two blocks of its real spot, which can
         be four blocks off the middle, and PLAY stood in the ring forever (nextOf said the middle). NOW the plan walks the way PLAY
         does (to the ring, and on the hint's own way to the spot, found on the first block in sight of it) and PLAY walks on to
         where the hint says once it has said it.
       3 A HUNT WAS COSTED TO ONE PACK; it needs as many packs as the count asks. NOW nearest pack first until the count is met, and
         it says a range and why: the packs move.
       4 THE FOUND WALK HOME SLOW (find-person, the cargo's 1.3) was costed at a walk. NOW at their pace.
       5 THE PHONE PLANNED A DIFFERENT JOB than the yes made: another day's dice, another camera's glass, another count of held
         jobs. NOW planned for the day he gets there, on the town's own glass, and the map's target kept from the first plan.
       6 A JOB HE HOLDS was re-planned from its start on every phone paint ('20H THERE+BACK' halfway home). NOW a held job's trip
         is the time LEFT, from where he stands, on the job as it is.
       7 THE WORDS ROUNDED TOO HARD ('about 2 hours' for 96 minutes, '1 DAY' for 31 hours). NOW one rounding for every place the
         time is said, fine enough to stay inside the bar: minutes under an hour, hours and minutes under ten, hours under a day,
         days and hours under three, half days after.
     Nothing walks on a yes: taking a job never starts a journey (his GO is a touch on the map). ---------- */
  function inValley(x, y) { try { var n = om.n | 0; return n > 0 && x >= 0 && y >= 0 && x < n && y < n; } catch (e) { return true; } }
  /* a town by its name, as the map's own tap knows it (tier and all), or the region's place */
  function townCalled(nm, x, y) {
    var N = String(nm || '').toUpperCase(), bs = null; try { bs = ctBases(); } catch (e) {}
    if (bs) for (var k in bs) if (bs[k] && String(k).toUpperCase() === N) { var t = { name: k, x: bs[k].x | 0, y: bs[k].y | 0 }; try { t.tier = mapTierOf(k); } catch (e) {} return t; }
    try { var P = (root.BOH_REGION && root.BOH_REGION.places) || []; for (var i = 0; i < P.length; i++) if (String(P[i].name).toUpperCase() === N) return { name: P[i].name, x: P[i].x | 0, y: P[i].y | 0, tier: P[i].tier }; } catch (e) {}
    return x != null ? { name: nm, x: x | 0, y: y | 0 } : null;
  }
  function touching(T, x, y) { try { return root.townFootDist(root.townFoot(T), x, y) <= 1 || cheb(T.x, T.y, x, y) <= 1; } catch (e) { return cheb(T.x, T.y, x, y) <= 1; } }
  /* THE ONE ROAD: from a block to a block ({ x, y }) or to a town ({ town }), the road his GO walks; null if there is none */
  function walkRoute(ax, ay, goal) {
    var T = goal.town || null, gx = T ? T.x | 0 : goal.x | 0, gy = T ? T.y | 0 : goal.y | 0;
    if (T ? touching(T, ax, ay) : cheb(ax, ay, gx, gy) <= 0) return { path: [[ax, ay]], door: [ax, ay], mins: 0 };
    if (inValley(ax, ay) && inValley(gx, gy) && typeof root.mapBestRoute === 'function') {
      try { var r = root.mapBestRoute(ax, ay, T ? { town: T } : { x: gx, y: gy }); if (r && r.path) return { path: r.path, door: r.door, mins: r.mins }; } catch (e) {}
    }
    if (T && typeof root.townDoorWalk === 'function') {   /* out past the valley PLAY hands the town's own tap the place */
      var c0x = city.x, c0y = city.y;
      try { city.x = ax; city.y = ay; var w = root.townDoorWalk(T); if (w && w.path) return { path: w.path, door: w.door, mins: w.mins }; } catch (e) {} finally { city.x = c0x; city.y = c0y; }
    }
    var to = T ? (gate(gx, gy) || [gx, gy]) : [gx, gy], p = route(ax, ay, to[0], to[1]);
    if (!p) return null;
    var m = 0; for (var i = 1; i < p.length; i++) { try { m += cityStepMins(p[i][0], p[i][1]); } catch (e) {} }
    return { path: p, door: to, mins: m };
  }
  /* HIS GO ON A JOB'S MARK walks the one road (the road its time was said on, the road PLAY walks); off the valley, the tap's own way */
  function walkGo(cell, townName) {
    try { if (typeof LOOK !== 'undefined' && LOOK.on) return false; } catch (e) {}
    var T = townName ? townCalled(townName) : null, r = null;
    if (T && touching(T, city.x, city.y)) { try { return root.townTap(T); } catch (e) { return false; } }
    if (inValley(city.x, city.y) && inValley(cell[0], cell[1])) r = walkRoute(city.x, city.y, T ? { town: T } : { x: cell[0] | 0, y: cell[1] | 0 });
    if (!r || !r.path || r.path.length < 2 || typeof root.travelPath !== 'function') { if (T) { try { return root.townTap(T); } catch (e) {} } return travelTo(0, 0, cell); }
    try { if (typeof CAMP !== 'undefined' && CAMP.on && !(MEET && MEET.walk > 0)) campBreak('travel'); } catch (e) {}
    travelStop(); return T ? root.travelPath(r.path, r.door, !walk(r.door[0], r.door[1]), T) : root.travelPath(r.path, r.door, false);
  }
  /* a leg of the road at a pace (the map's clock already holds the pace of the jobs he carries now; the leg's own replaces it) */
  function stepsMins(path, upto, mult) { var m = 0, p0 = 1; try { p0 = pace() || 1; } catch (e) {} for (var i = 1; i <= upto && i < path.length; i++) { try { m += cityStepMins(path[i][0], path[i][1]); } catch (e) {} } return m / p0 * (mult || 1); }
  function legTo(ax, ay, goal, mult, stopAt) {
    var r = walkRoute(ax, ay, goal); if (!r) return null;
    var n = r.path.length - 1;
    if (stopAt) for (var i = 0; i <= n; i++) if (stopAt(r.path[i][0], r.path[i][1])) { n = i; break; }
    var p0 = 1; try { p0 = pace() || 1; } catch (e) {}
    var mins = n === r.path.length - 1 ? r.mins / p0 * (mult || 1) : stepsMins(r.path, n, mult);
    return { blocks: n, mins: mins, end: r.path[n].slice(), cut: n < r.path.length - 1 };
  }
  /* the job walked the way the game walks it, from (sx, sy): its legs out, and the way home when it pays at home */
  function walkOf(job, sx, sy, home, t0) {
    var k = K(job.plays) || {}, W = { legs: [], mins: 0, blocks: 0, at: [], name: null, why: null, spread: null, ok: true, waits: 0, dark: 0 };
    var add = function (L, nm, tn) { if (!L) { W.ok = false; return false; } W.legs.push({ blocks: L.blocks, mins: L.mins, cut: L.cut || undefined, town: tn || undefined }); W.mins += L.mins; W.blocks += L.blocks; W.at.push(L.end); if (W.name == null) W.name = nm || null; sx = L.end[0]; sy = L.end[1]; return true; };
    var pt = function (q) { return { x: q.x | 0, y: q.y | 0 }; };
    /* CONTENT's LEGS (a kind written as data rows): each place in turn, and the clock's own waits there, which the game makes
       every time and so are counted: 'wait' minutes, and 'dark' (he waits for dark, 18:00, when he gets there by day) */
    if (job.legs) {
      if (job.stage !== 'legs') return W;
      var nowMin = 0, NF = 18 * 60; try { nowMin = ((T.min % 1440) + 1440) % 1440; } catch (e) {} try { if (typeof NIGHT_FROM === 'number') NF = NIGHT_FROM; } catch (e) {}
      for (var li = job.li | 0; li < job.legs.length && W.ok; li++) { var Lg = job.legs[li]; if (Lg.done) continue; if (Lg.go === 'client') break;
        var TL = Lg.town ? townCalled(Lg.townName || Lg.name, Lg.x, Lg.y) : null;
        if (!add(legTo(sx, sy, TL ? { town: TL } : pt(Lg), 1), Lg.name || null, TL ? TL.name : null)) break;
        var wt = 0, at = (nowMin + (t0 || 0) + W.mins) % 1440;
        if (Lg.dark && !Lg.darked && !(at >= NF || at < 6 * 60)) { wt += NF - at; W.dark += NF - at; }
        if (Lg.wait && !Lg.waited) wt += (Lg.waitLeft != null ? Lg.waitLeft : Lg.wait) | 0;   /* WORLD 20: what is left of a wait he broke off */
        if (wt) { W.legs[W.legs.length - 1].wait = wt; W.mins += wt; W.waits += wt; }
      }
    }
    else switch (job.plays) {
      /* WORLD 4 (rule 307 amended, ask line 300): the hold is the town itself; its time is the walk to the gate (the HOLD mark, any side of the
         town), and the waves come the moment he stands there (measured: a fight spends no minutes on the map's clock) */
      case 'hold-defend': if (job.stage === 'hold' && home) add(legTo(sx, sy, { town: home }, 1), job.from, home.name); return W;
      case 'haul-caravan': case 'carry':
        if (job.plays === 'carry' && job.stage === 'lair' && job.lair) { add(legTo(sx, sy, pt(job.lair), 1), 'THEIR LAIR'); }
        if ((job.plays === 'haul-caravan' && job.stage !== 'haul') || (job.plays === 'carry' && job.stage !== 'carry' && job.stage !== 'lair')) return W;
        var mult = job.plays === 'haul-caravan' ? (k.pace || 1.5) : 1, D = job.dest || {};
        var TD = D.made ? null : townCalled(D.name, D.x, D.y); add(legTo(sx, sy, TD ? { town: TD } : pt(job.target), mult), D.name || null, TD ? TD.name : null); break;
      case 'find-place': case 'find-person':
        if (job.stage === 'look') {
          /* found on the first block in sight of the spot (seen_at); the guards and the ambush start their fight right there (holdBy);
             only once they are already standing (he fell back) is it the block beside them */
          var seen = k.seen_at || 2, sp = job.spot, hold = !!job.holders;
          var near = function (x, y) { return cheb(x, y, sp.x, sp.y) <= (hold ? 1 : seen); };
          var mid = (job.hint || job.holders) ? pt(sp) : pt(job.ring);
          var L1 = legTo(sx, sy, mid, 1, near); if (!add(L1, job.placeName)) break;
          if (!near(sx, sy)) add(legTo(sx, sy, pt(sp), 1, near), null);   /* the hint's way: 'Somewhere east of here, 3 blocks or so' */
        }
        break;
      case 'hunt-kind':
        if (job.stage === 'hunt') {
          var need = Math.max(0, (job.need | 0) - (job.got | 0)), packs = (job.packs || []).map(function (q) { return { x: q.x, y: q.y, n: q.n | 0 }; }), hit = function (q) { return function (x, y) { return cheb(x, y, q.x, q.y) <= 1; }; };
          while (need > 0 && packs.length) {
            packs.sort(function (a, b) { return cheb(a.x, a.y, sx, sy) - cheb(b.x, b.y, sx, sy); });
            var q = packs.shift(); if (!add(legTo(sx, sy, pt(q), 1, hit(q)), null)) break; need -= Math.max(1, q.n);
          }
          if (need > 0 && W.ok) {   /* more packs come, farther out (END: ring2 + 4): a walk out to them, on the road's own going */
            var pb = k.pack_blocks || [6, 15], far = (pb[0] + pb[1]) / 2 + (job.ring2 | 0) + 4, per = W.blocks ? W.mins / W.blocks : 7;
            W.mins += far * per; W.blocks += Math.round(far); W.legs.push({ blocks: Math.round(far), mins: far * per, more: true });
          }
          var sp2 = (DATA && DATA.timing && DATA.timing.hunt_spread) || [0.75, 1.3];
          if (W.legs.length) { W.spread = sp2; W.why = 'the packs move'; }
        }
        break;
      case 'clear-camp': if (job.stage === 'camp') add(legTo(sx, sy, pt(job.camp), 1), job.placeName); break;
      case 'recover-return': if (job.stage === 'get') { if (!add(legTo(sx, sy, pt(job.spot), 1), job.placeName)) break;
          if (job.twist === 'moved' && !job.twistDone) { var s2 = movedSpot(job); if (s2) add(legTo(sx, sy, { x: s2[0], y: s2[1] }, 1), null); } }   /* they moved it: the tracks' leg */
        break;
      case 'patrol':
        if (job.stage === 'patrol') (job.posts || []).forEach(function (p) { if (p.done || !W.ok) return;
          var TP = p.name ? townCalled(p.name, p.x, p.y) : null; add(legTo(sx, sy, TP ? { town: TP } : pt(p), 1), p.name || null, TP ? TP.name : null); });
        break;
      default: if (job.target && job.target.x != null) add(legTo(sx, sy, pt(job.target), 1), job.placeName);
    }
    W.endAt = [sx, sy];
    if (W.ok && BACK[job.plays] && home && job.stage !== 'wait') {
      var mb = (job.plays === 'find-person') ? (k.pace || 1.5) : 1;
      var Lb = legTo(sx, sy, { town: home }, mb);
      if (Lb) { W.backBlocks = Lb.blocks; W.backMins = Lb.mins; } else W.ok = false;
    }
    return W;
  }
  /* the job as the yes would make it, here and now, with nothing marked or said (on: the day he will be at the board) */
  function plan(c, town, on) {
    if (!c || !c.id || !town) return null;
    var d0 = DAY_AT; if (on != null) DAY_AT = on;
    try {
      var job = { id: c.id, title: String(c.title || 'a job'), pay: c.pay | 0, from: town.name, skulls: (c.skulls | 0) || 1, target: null };
      var key = planKey(c.id, town.name), tg = null;
      if (key && PLAN_TG[key] !== undefined) tg = PLAN_TG[key]; else { try { tg = loopTarget(town, c.id); } catch (e) {} planKeep(key, tg); }
      job.target = tg;
      try { make(job, c, town, tg, true); } catch (e) {}
      return job;
    } finally { DAY_AT = d0; }
  }
  /* the day it will be after so many minutes on the map's clock (the day turns at nightfall, 22:00, and the night is played) */
  function dayAfter(mins) {
    var d = day(), m = 0; try { m = ((T.min % 1440) + 1440) % 1440; } catch (e) { return d; }
    var to = (22 * 60 - m + 1440) % 1440 || 1440; if (mins < to) return d;
    return d + 1 + Math.floor((mins - to) / 1440);
  }
  /* where a made job sends him first, as cells in order (a patrol is its posts), and what it is called */
  function whereTo(job) {
    var at = function (q, n) { return q && q.x != null ? [{ x: q.x | 0, y: q.y | 0, name: n || null }] : []; };
    if (job.legs) return job.legs.filter(function (L) { return L.go !== 'client' && !L.done; }).map(function (L) { return { x: L.x | 0, y: L.y | 0, name: L.name || null }; });   /* CONTENT 11/2: LEGS */
    switch (job.plays) {
      case 'haul-caravan': case 'carry': return at(job.target, job.dest && !job.dest.made ? job.dest.name : (job.dest && job.dest.name));
      case 'find-place': case 'find-person': return at(job.ring, job.placeName);
      case 'hunt-kind': return at((job.packs || [])[0], null);
      case 'clear-camp': return at(job.camp, job.placeName);
      case 'hold-defend': return at(job.fromAt, job.from);
      case 'recover-return': return at(job.spot, job.placeName);
      case 'patrol': return (job.posts || []).map(function (p) { return { x: p.x | 0, y: p.y | 0, name: p.name || null }; });
    }
    return at(job.target, job.placeName);
  }
  function kindRange(kind) {
    var k = K(kind) || {};
    return k.dest_blocks || k.blocks || k.pack_blocks || k.post_blocks || (kind === 'hold-defend' ? [0, 0] : [6, 10]);   /* a crew: the map's own 6 to 10 */
  }
  /* ONE ROUNDING for every place the time is said (the offer, the board's row, the phone's cards), fine enough that the words
     stay inside the bar (rule 307: within 15 of every 100): 'about 40 minutes', 'about 1 hour 20 minutes', 'about 14 hours',
     'about 1 day 7 hours', 'about 3 and a half days' */
  function roundMins(m) {
    if (m < 55) return { m: Math.max(10, Math.round(m / 10) * 10) };
    if (m < 600) { var t = Math.round(m / 10) * 10; return { h: Math.floor(t / 60), m: t % 60 }; }
    var hh = Math.round(m / 60);
    if (hh < 24) return { h: hh };
    if (m < 72 * 60) { if (hh % 24 === 0) return { d: hh / 24 }; return { d: Math.floor(hh / 24), h: hh % 24 }; }
    return { d: Math.round(m / 60 / 24 * 2) / 2 };
  }
  function timeWords(m) {
    if (m == null) return null;
    var r = roundMins(m), w = [];
    if (r.d != null) w.push(r.d === Math.floor(r.d) ? r.d + (r.d === 1 ? ' day' : ' days') : Math.floor(r.d) + ' and a half days');
    if (r.h) w.push(r.h + (r.h === 1 ? ' hour' : ' hours'));
    if (r.m && r.d == null) w.push(r.m + ' minutes');
    return 'about ' + w.join(' ');
  }
  /* ---------- COME BACK OR PAID OUT THERE, AT A GLANCE (WORLD 4, rule 308, ask line 301; Paolo 11/2: 'the job has to be quickly
     identifiable as do I need to return back to the job site or I can just handle it out there, super important... maybe it's like a
     different color'). MEASURED: the board's row said it as ' ROUND TRIP' after the time, the phone's card as ' THERE+BACK' after it,
     the lit card as its last words: a read to the end of the line, every time. NOW one mark, FIRST on the line wherever a job shows
     (the board's row, the offer opened, the phone's offers and its job column): its own colour, its own icon and its words. COME BACK
     is amber with a return arrow, PAID THERE is green with a pin; both colours are the game's own (the phone's amber and green), never
     purple (the Amalgamation's). The words and colours are the data file's (pay_marks), his to change. One answer for both: comesBack() */
  function comesBack(c) { var kd = kindOf(c); if (kd === 'hold-defend') return false; return !!BACK[kd]; }
  var MARK_SVG = { back: '<path d="M3.4 .6.4 3.6l3 3z" fill="currentColor"/><path d="M2.6 3.6h3.6a2.4 2.4 0 0 1 0 4.8H3.2" fill="none" stroke="currentColor" stroke-width="1.5"/>',
                   there: '<path d="M4.5 9.2 1.3 5A3.2 3.2 0 1 1 7.7 5z" fill="currentColor"/><circle cx="4.5" cy="3.9" r="1.2" fill="#f4e8cc"/>' };
  function markOf(back) {
    var P = (DATA && DATA.pay_marks) || {}, M = (back ? P.back : P.there) || {};
    return { word: M.word || (back ? 'COME BACK' : 'PAID THERE'), short: M.short || (back ? 'BACK' : 'PAID'), color: M.color || (back ? '#e0ad3a' : '#a9c27a'), ink: M.ink || '#1f1710' };
  }
  /* the mark as HTML for any page (the town's screen is another document): sized by the line it sits in */
  function payMarkHTML(c, opt) {
    var b = comesBack(c), M = markOf(b), word = opt && opt.short ? M.short : M.word;   /* short: a narrow card keeps its time on the line ('BACK', 'PAID') */
    return '<span class="jkpay jkpay-' + (b ? 'back' : 'there') + '" data-pays="' + (b ? 'back' : 'there') + '" style="display:inline-flex;align-items:center;gap:.3em;padding:.08em .4em .08em .3em;margin-right:.45em;border-radius:.25em;background:' + M.color +
      ';color:' + M.ink + ';line-height:1.15;letter-spacing:.04em;white-space:nowrap;vertical-align:middle;flex:none"><svg viewBox="0 0 9 9.4" width="1em" height="1em" aria-hidden="true" style="flex:none">' + MARK_SVG[b ? 'back' : 'there'] + '</svg>' + word + '</span>';
  }
  /* the phone's few words (rule 148: the phone is not a page): '3 H TO REMNANTS, THEN 1 DAY 7 H TO PRIMM' */
  function shortTime(m) {
    if (m == null) return '?';
    var r = roundMins(m), w = [];
    if (r.d != null) w.push(r.d + (r.d === 1 ? ' DAY' : ' DAYS'));
    if (r.h) w.push(r.h + ' H');
    if (r.m && r.d == null) w.push(r.h ? String(r.m) : r.m + ' MIN');
    return w.join(' ');
  }
  /* the trip a job offered at a place means: { place, toTown (the walk to the town, from the phone), job: { blocks, mins | lo, hi,
     name, back, exact, why }, words }. A job he HOLDS is the time left, from where he stands, on the job as it is (rule 307) */
  function trip(c, placeName, opt) {
    opt = opt || {};
    var t = realPlace(placeName); if (!c || !t) return null;
    var town = townCalled(t.name, t.x, t.y) || { name: t.name, x: t.x, y: t.y }, door = gate(town.x, town.y) || [town.x, town.y];
    var heldJob = null, heldCrew = null; try { (LOOP.held || []).forEach(function (j) { if (j && j.id === c.id) { if (owns(j)) heldJob = j; else heldCrew = j; } }); } catch (e) {}
    if (heldCrew && heldCrew.target && heldCrew.target.x != null) {   /* today's crew job he holds: what is left is the walk to its mark */
      var Lh = legTo(city.x, city.y, { x: heldCrew.target.x | 0, y: heldCrew.target.y | 0 }, 1), o2 = { id: c.id, place: t.name, here: true, toTown: null, job: null };
      if (Lh) o2.job = { exact: true, blocks: Lh.blocks, mins: Lh.mins, name: heldCrew.placeName || null, back: false, plays: 'clear-crew', legs: [{ blocks: Lh.blocks, mins: Lh.mins }], at: [[heldCrew.target.x | 0, heldCrew.target.y | 0]], ends: [Lh.end], total: Lh.mins, left: true };
      if (o2.job) { o2.words = tripWords(o2); o2.short = tripShort(o2); return o2; } }
    var here = cheb(city.x, city.y, town.x, town.y) <= 2 || touching(town, city.x, city.y), out = { id: c.id, place: t.name, here: here || !!heldJob, toTown: null, job: null };
    var kind = kindOf(c), k = K(kind) || {}, row = (DATA && DATA.offers && DATA.offers[c.id]) || {}, pl = row.place || null;
    if (!here && !heldJob) {   /* from the phone: the walk to the town is the town's own tap (townDoorWalk), where he will stand to take it */
      var p1 = 1; try { p1 = pace() || 1; } catch (e) {}
      try { var dw = root.townDoorWalk ? root.townDoorWalk(town) : null; if (dw && dw.path) { out.toTown = { blocks: dw.path.length - 1, mins: dw.mins / p1 }; door = dw.door; } } catch (e) {}
      if (!out.toTown) { var w0 = walkRoute(city.x, city.y, { town: town }); if (w0) { out.toTown = { blocks: w0.path.length - 1, mins: w0.mins / p1 }; door = w0.door; } }
    }
    var c0x = city.x, c0y = city.y, away = !here && !heldJob;
    if (away) { city.x = door[0]; city.y = door[1]; }
    try {
      var job = heldJob || plan(c, town, away && out.toTown ? dayAfter(out.toTown.mins) : null);
      if (job && job.stage !== 'wait' && owns(job)) {
        var home = townCalled(job.from, job.fromAt && job.fromAt.x, job.fromAt && job.fromAt.y), W = walkOf(job, city.x, city.y, home, away && out.toTown ? out.toTown.mins : 0);
        if (W.ok && (W.legs.length || W.backMins != null || job.plays === 'hold-defend')) {   /* the work done, the walk home to be paid is what is left */
          var pts = whereTo(job);
          /* at: the places the job sends him (its mark, its posts); ends: where each leg of the walk stops (a town's nearest side, a find in sight of it) */
          out.job = { exact: !W.spread, blocks: W.blocks, mins: W.mins, name: W.name || (!W.legs.length && W.backMins != null ? job.from : (pts[0] && pts[0].name)) || null, back: !!BACK[job.plays] && W.backMins != null, plays: job.plays, legs: W.legs,
            at: pts.map(function (p) { return [p.x, p.y]; }), ends: W.at, why: W.why, left: !!heldJob, waits: W.waits || 0, dark: W.dark || 0 };
          if (W.backMins != null) { out.job.backBlocks = W.backBlocks; out.job.backMins = W.backMins; }
          out.job.total = out.job.mins + (out.job.backMins || 0);
          if (!W.legs.length && W.backMins != null && job.plays !== 'hold-defend') { out.job.back = false; out.job.home = true; }
          if (job.plays === 'hold-defend') { out.job.waves = job.waves | 0; out.job.back = false; try { out.job.late = job.by != null && dayAfter((out.toTown ? out.toTown.mins : 0) + out.job.total) > job.by; } catch (e) {} }   /* only the walk home is left: 'to be paid', not 'there and back' */
          if (W.spread) { var tot = out.job.total; out.job.minsLo = W.mins * W.spread[0]; out.job.minsHi = W.mins * W.spread[1]; out.job.totalLo = tot * W.spread[0]; out.job.totalHi = tot * W.spread[1]; }
        }
      } else if (job && !owns(job) && job.target && job.target.x != null && !heldJob) {   /* today's crew job: to its mark, paid there */
        var Lc = legTo(city.x, city.y, { x: job.target.x | 0, y: job.target.y | 0 }, 1);
        if (Lc) out.job = { exact: true, blocks: Lc.blocks, mins: Lc.mins, name: job.placeName || null, back: false, plays: 'clear-crew', legs: [{ blocks: Lc.blocks, mins: Lc.mins }], at: [[job.target.x | 0, job.target.y | 0]], ends: [Lc.end], total: Lc.mins };
      }
    } finally { if (away) { city.x = c0x; city.y = c0y; } }
    /* a real place far out the job could not be planned to yet (the region still painting): its road from the town's door */
    var real = pl && pl.real ? realPlace(pl.real) : null, mult = (kind === 'haul-caravan' && k.pace) ? k.pace : 1;
    if (!out.job && real) { var Lr = legTo(door[0], door[1], { town: townCalled(real.name, real.x, real.y) }, mult);
      if (Lr) { out.job = { exact: true, blocks: Lr.blocks, mins: Lr.mins, name: real.name, back: !!BACK[kind], plays: kind };
        if (out.job.back) { var L3 = legTo(Lr.end[0], Lr.end[1], { town: town }, 1); out.job.backBlocks = L3 ? L3.blocks : Lr.blocks; out.job.backMins = L3 ? L3.mins : Lr.mins / mult; }
        out.job.total = out.job.mins + (out.job.backMins || 0); } }
    if (!out.job) { var rg = kindRange(kind), step = 10.75; try { step = cityStepMins(town.x, town.y) / (pace() || 1); } catch (e) {}
      out.job = { exact: false, lo: rg[0], hi: rg[1], minsLo: rg[0] * step * 0.5 * mult, minsHi: rg[1] * step * mult, name: pl && pl.name ? String(pl.name) : null, back: !!BACK[kind], plays: kind, why: 'nobody has worked out where yet' };
      /* the way back on a range: the same blocks home at a walking pace (the carts do not come back) */
      out.job.totalLo = out.job.minsLo + (out.job.back ? rg[0] * step * 0.5 : 0); out.job.totalHi = out.job.minsHi + (out.job.back ? rg[1] * step : 0); }
    out.words = tripWords(out); out.short = tripShort(out);
    root.__JOB_TRIPS = root.__JOB_TRIPS || {}; root.__JOB_TRIPS[c.id + '@' + t.name] = out;
    return out;
  }
  function tripShort(T) {
    if (!T) return null;
    var w = [], J = T.job;
    if (T.toTown) w.push(shortTime(T.toTown.mins) + ' TO ' + String(T.place).toUpperCase());
    if (J && J.plays === 'hold-defend') { if (!T.toTown || J.total >= 10) w.push((T.toTown ? 'THEN ' : '') + (J.total >= 10 ? shortTime(J.total) + ' TO THE GATE, ' : 'AT THE GATE, ') + (J.waves || 1) + (J.waves === 1 ? ' WAVE' : ' WAVES') + ', PAID THERE'); }
    else if (J) {
      var to = J.plays === 'patrol' ? ' ROUND THE POSTS' : J.name ? ' TO ' + String(J.name).toUpperCase() : '';
      /* rule 222(b): his words, 'there and back' or 'paid there'; a range says its low and its high */
      if (J.home) { w.push(shortTime(J.total) + ' TO ' + String(J.name || '').toUpperCase() + ', TO BE PAID'); return w.join(', '); }
      w.push((T.toTown ? 'THEN ' : '') + (J.exact ? shortTime(J.total != null ? J.total : J.mins) : shortTime(J.totalLo != null ? J.totalLo : J.minsLo) + ' TO ' + shortTime(J.totalHi != null ? J.totalHi : J.minsHi)) + to + (J.back ? ', THERE AND BACK' : ', PAID THERE'));
    }
    return w.join(', ');   /* draft:true */
  }
  /* in plain words, the way a person says it: 'REMNANTS: about 1 hour. Then to PRIMM, about 1 day 7 hours, paid there.'
     RULE 224 (Paolo 10/26: 'I'm tired of it just being numbers numbers numbers'): the time is kept (a time he plans by, 224(b));
     the blocks, a lone number, are gone from the words (the map's own Setting out still says them when he goes). A range says why */
  function tripWords(T) {
    if (!T) return null;
    var w = [], J = T.job;
    if (T.toTown) w.push(String(T.place).toUpperCase() + ': ' + timeWords(T.toTown.mins) + '.');
    if (J) {
      var to = J.name ? ' to ' + String(J.name).toUpperCase() : (J.plays === 'hunt-kind' ? ' to where they roam' : '');
      /* rule 222(a)(b): the time is there and back when he must come back to be paid, his words for which ('About 2 days there and back',
         'About 1 day, paid there'); the blocks are the way out */
      var back = J.back ? ' there and back' : ', paid there', tm = J.total != null ? J.total : J.mins, lead = J.left ? 'Left to walk:' : (T.toTown ? 'Then' : 'The trip:');
      if (J.home) w.push('Left to walk: home to ' + String(J.name || '').toUpperCase() + ' to be paid, ' + timeWords(tm) + '.');
      else if (J.plays === 'hold-defend') w.push('The job is the town itself: ' + (tm >= 10 ? timeWords(tm) + ' to its gate, then ' : 'stand at its gate and ') + (J.waves ? J.waves + (J.waves === 1 ? ' wave comes' : ' waves come') + ', one fight each' : 'they come') + ', paid there' + (J.late ? '. They come before you can get there' : '') + '.');
      /* WORLD 4: the road's own stops (a crew on the road, a moment that eats twenty minutes, a party PLAY walks round) cannot be known
         before the yes; the words say so, once, plainly (rule 307: 'if nobody stops you') */
      else if (J.plays === 'patrol' && J.exact) w.push((J.left ? 'Left to walk: ' : T.toTown ? 'Then ' : 'The patrol: ') + 'round the posts, ' + timeWords(tm) + back + ', if nobody stops you.');
      else if (J.exact) w.push(lead + (to ? to : '') + (to ? ', ' : ' ') + timeWords(tm) + back + (J.waits >= 30 ? ', ' + timeWords(J.waits).replace('about ', '') + ' of it waiting' + (J.dark >= J.waits / 2 ? ' for dark' : '') : '') + ', if nobody stops you.');
      else w.push(lead + (to ? to : '') + (to ? ', ' : ' ') + timeWords(J.totalLo != null ? J.totalLo : J.minsLo).replace('about ', '') + ' to ' + timeWords(J.totalHi != null ? J.totalHi : J.minsHi).replace('about ', '') + back + (J.why ? ', ' + J.why : '') + '.');
    }
    return w.join(' ');   /* draft:true */
  }
  /* 2. ARRIVED (a journey ended, or he touched where he stands): true = a fight started, the town stays shut */
  function arrived(x, y) {
    var H = held();
    for (var i = 0; i < H.length; i++) { var f = ARRIVE[H[i].plays]; if (f && f(H[i], x, y) === true) return true; }
    return false;
  }
  /* 3. A STEP of his: the cargo follows, the packs and the raiders move; true = a fight started */
  /* __PAID_AT_THE_TOWNS_EDGE__ (WORLD [paid at the town's edge], rule 275(a), Paolo 10/26: 'I have to double click to enter the town
     for a go-back-and-get-paid... as long as I get in the territory of the town I should get paid, I don't wanna have to enter the
     settlement mode'). MEASURED: a return was settled only when a journey ENDED at the client's town (the arrival), which is also
     the arrival that opens the town's screen; walking up to the town and on paid nothing. NOW the step that puts the party on any
     tile of the client town's edge (RUN's any-side door, townNear) settles the return there and then: the batteries land on the
     bar (the purse's credit, the shell's pay sound) and the client says it; the screen opens only if he was going into the town.
     The same for a delivery walking into the town it goes to. */
  function payHere(j, x, y) {
    /* WORLD (10/26, found by PAID ONLY FOR THE WORK going red on main): a band holding the job's thing (the caravan's gate crew at a
       made place, the second time after FALL BACK) is met on the step onto it, whatever started the walk; a tap on their plate was
       the only way, and RUN's town-first tap order (10/26) sends that tap to the ground below a made place's plate */
    if (j.holders && holdersAt(j, x, y)) return true;
    if (j.legs) { var Lp = legNow(j); return !!(Lp && (Lp.go === 'client' ? atClient(j, x, y) : (Lp.town && legThere(Lp, x, y)))); }   /* CONTENT 11/2: LEGS: paid at the town's edge */
    if ((j.stage === 'back' || j.stage === 'home') && j.plays !== 'hold-defend' && j.plays !== 'clear-camp') return atClient(j, x, y);
    if ((j.plays === 'haul-caravan' && j.stage === 'haul') || (j.plays === 'carry' && j.stage === 'carry')) { if (!j.dest || j.dest.made) return false;
      if (j.holders) return holdersAt(j, x, y);   /* the crew at the gate is met at the gate, never all along the edge (198(g)) */
      var t = townNear(x, y, 1); return !!(t && t.name === j.dest.name); }
    return false;
  }
  /* __A_NAME_FADES__ (JOBS 11/20, rule 461): Battle Brothers' 'Daily Renown Decay -3' (bb_all/1679): every day the map's clock has
     passed since he last moved takes renown.json gains.day (moved there from job_clout.json by JOBS 4 12/4, rule 495(b): every renown
     number in one table; Battle Brothers' asset_manager.nut takes it only while above 0) through RUN TWO's BohemiaRenown.add, never
     under 0. The day he last
     moved is kept by campaign (bohemia.clout.fade.v1); a new game or a clock behind it starts the count again */
  var FADEKEY = 'bohemia.clout.fade.v1';
  function fadeName() {
    var RN = root.BohemiaRenown, G = RN && RN.data ? (RN.data().gains || {}) : {}, per = -(+G.day || 0);   /* JOBS 4: renown.json gains.day, the one table (was job_clout.json fade) */
    if (!RN || !RN.add || !(per > 0)) return 0;
    var d = day(), camp = String(root.WORLD_SEED || ''), m = null; if (!(d >= 0)) return 0;
    try { m = JSON.parse(root.localStorage.getItem(FADEKEY) || 'null'); } catch (e) { m = null; }
    var put = function () { try { root.localStorage.setItem(FADEKEY, JSON.stringify({ day: d, camp: camp })); } catch (e) {} };
    if (!m || typeof m.day !== 'number' || m.camp !== camp || d < m.day) { put(); return 0; }
    if (d === m.day) return 0;
    var n = (d - m.day) * per; put(); n = RN.fade ? RN.fade(n, 'the name fades') : (RN.add(-n, 'the name fades', null), n); root.__NAME_FADED = (root.__NAME_FADED | 0) + n; return n;   /* JOBS 5 __THE_NAME_GOES_BOTH_WAYS__: the fade stops at 0 (the engine's fade, asset_manager.nut); JOBS 7 (rule 523(c)): it runs only past the first rank and stops there (renown.json fade_from_rank) */
  }
  function step() {
    STEPS++;
    try { fadeName(); } catch (e) {}   /* __A_NAME_FADES__ */
    var H = held();
    for (var i = 0; i < H.length; i++) { var f = STEP[H[i].plays], k = K(H[i].plays) || {}; if (f && f(H[i], k) === true) return true; }
    var P = held().slice();
    for (var q = 0; q < P.length; q++) { var J = P[q]; if (LOOP.held.indexOf(J) < 0 || !payHere(J, city.x, city.y)) continue;
      var a = ARRIVE[J.plays]; if (!a) continue;
      root.__JOB_EDGE_PAY = { id: J.id, at: [city.x, city.y], t: Date.now() };
      if (a(J, city.x, city.y) === true) return true;   /* the gate's crew (T18) waits there: that is a fight */
    }
    return false;
  }
  /* 4. A FIGHT ENDED that was this job's */
  function fightEnd(job, o) {
    o = o || {};
    var f = job.fight || { what: job.plays }; job.fight = null;
    var won = !!(o.victory || o.result === 'win'), ran = won && (o.alive | 0) > 0;
    window.__JOB_ENDS = (window.__JOB_ENDS || []).concat([{ id: job.id, what: f.what, won: won, ran: ran, dead: o.dead | 0 }]).slice(-20);
    try { var e = END[job.plays]; if (e) e(job, f, won, ran, o); } catch (err) { window.__JOB_ERR = String(err && err.message || err); }
    try { if (typeof saveNow === 'function') setTimeout(function () { saveNow('fight:' + (won ? 'won' : 'lost')); }, 0); } catch (e2) {}
  }
  /* 5. HERE: is there something of a held job at his feet (a touch where he stands is the arrival) */
  function here(x, y) {
    var H = held();
    for (var i = 0; i < H.length; i++) { var j = H[i];
      if (j.plays === 'hunt-kind' && j.stage === 'hunt' && packNear(j, x, y, 1)) return true;
      if (j.plays === 'clear-camp' && j.stage === 'camp' && cheb(x, y, j.camp.x, j.camp.y) <= 1) return true;
      if (j.plays === 'haul-caravan' && j.raid && cheb(x, y, j.raid.x, j.raid.y) <= 1) return true;
      if (j.holders && cheb(x, y, j.holders.x, j.holders.y) <= 1) return true;   /* __PAID_ONLY_FOR_THE_WORK__ */
      if ((j.plays === 'find-place' || j.plays === 'find-person') && j.stage === 'look' && cheb(x, y, j.ring.x, j.ring.y) <= j.ring.r) return true;
      if (j.plays === 'carry' && ((j.thief && cheb(x, y, j.thief.x, j.thief.y) <= 1) || (j.stage === 'lair' && cheb(x, y, j.lair.x, j.lair.y) <= 1))) return true;
      if (j.plays === 'hold-defend' && j.stage === 'hold' && cheb(x, y, j.target.x, j.target.y) <= 1) return true;
      if (j.plays === 'recover-return' && j.stage === 'get' && cheb(x, y, j.spot.x, j.spot.y) <= 1) return true;
      if (j.plays === 'patrol' && j.band && cheb(x, y, j.band.x, j.band.y) <= 1) return true;
      if (j.legs && j.stage === 'legs') { var Lh = legNow(j); if (Lh && Lh.go !== 'client' && !Lh.town && cheb(x, y, Lh.x, Lh.y) <= 1) return true; } }   /* CONTENT 11/2: LEGS */
    return false;
  }
  /* the clock a block costs: the caravan's pace while cargo walks with him */
  function pace() {
    var m = 1, H = held();
    for (var i = 0; i < H.length; i++) { var j = H[i], k = K(j.plays) || {};
      if ((j.plays === 'haul-caravan' && j.stage === 'haul') || (j.plays === 'find-person' && j.stage === 'home')) m = Math.max(m, k.pace || 1.5); }
    return m;
  }
  function status(job) {
    if (!owns(job)) return null;
    if (job.stage === 'wait') return 'TO ' + (job.placeName || 'THE PLACE');
    if (job.plays === 'haul-caravan') return job.cargo.n + '/' + job.cargo.of + ' ' + plural(job.cargo.unit, job.cargo.of).toUpperCase() + ' TO ' + String(job.dest.name).toUpperCase();
    if (job.plays === 'hunt-kind') return job.stage === 'back' ? 'HUNT DONE · BACK TO ' + String(job.from).toUpperCase() : 'HUNT ' + (job.got | 0) + '/' + job.need;
    if (job.plays === 'clear-camp') return 'CAMP · ' + job.camp.men;
    if (job.plays === 'carry') return job.stage === 'lair' ? 'STOLEN · THEIR LAIR' : 'CARRY TO ' + String(job.dest.name).toUpperCase();
    if (job.plays === 'hold-defend') return 'HOLD ' + String(job.from).toUpperCase() + ' · WAVE ' + Math.min(job.wave + 1, job.waves) + '/' + job.waves + ' · BY DAY ' + job.by;
    if (job.plays === 'patrol') return job.stage === 'back' ? 'PATROL WALKED · BACK TO ' + String(job.from).toUpperCase() : 'PATROL ' + job.posts.filter(function (p) { return p.done; }).length + '/' + job.posts.length + ' · ' + Math.min(job.cap, job.heads | 0) + ' HEADS';
    if (job.plays === 'recover-return') return job.stage === 'get' ? 'GET ' + String(job.item).toUpperCase() : 'GOT IT · BACK TO ' + String(job.from).toUpperCase();
    if (job.stage === 'look') return 'FIND · ' + String(job.what).toUpperCase();
    if (job.stage === 'home') return job.cargo.n + ' HOME TO ' + String(job.from).toUpperCase();
    return 'FOUND · BACK TO ' + String(job.from).toUpperCase();
  }
  /* a tap on something this file drew: a pack is gone after (the second tap is not needed: a pack moves), the rest walks there */
  function tap(sx, sy) {
    for (var i = HITS.length - 1; i >= 0; i--) { var h = HITS[i];
      if (sx < h.x - 4 || sx > h.x + h.w + 4 || sy < h.y - 4 || sy > h.y + h.h + 4) continue;
      if (h.town) { try { return townTap({ name: h.town.name, x: h.town.x, y: h.town.y }) || true; } catch (e) { return false; } }   /* the lit card's town: the map's own town tap */
      if (h.quest) { if (cheb(h.cell[0], h.cell[1], city.x, city.y) <= 1) { try { travelStop(); } catch (e) {} if (arrived(city.x, city.y)) return true; } try { travelStop(); return travelTo(0, 0, h.cell) || true; } catch (e) { return false; } }   /* CONTENT 11/2: a side quest's place walks there */
      var job = null; LOOP.held.forEach(function (j) { if (j.id === h.job) job = j; });
      if (!job) continue;
      if (cheb(h.cell[0], h.cell[1], city.x, city.y) <= 1) { try { travelStop(); } catch (e) {} if (arrived(city.x, city.y)) return true; }
      if (h.pack != null) job.chase = h.pack;
      var nx0 = null; try { nx0 = nextOf(job); } catch (e) {}
      var tn = nx0 && nx0.town && cheb(nx0.x | 0, nx0.y | 0, h.cell[0], h.cell[1]) <= 2 ? nx0.name : null;   /* a post or a delivery at a town: its nearest side, as PLAY walks it */
      try { travelStop(); return walkGo(h.cell, tn) || true; } catch (e) { return false; }
    }
    return false;
  }

  /* ---------- DRAWN ON THE MAP (the map's own pen: its people, its flag, its plates, its truck) ---------- */
  /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (RUN SEVEN): a band holding its field wears the calm plate, not the red one: it is not coming */
  /* BEASTS 2 11/3: every beast is drawn from its OWN fight sheet, its cell read from the index the fight reads (fight_rig.json, the
     danger engine's DB.rig), never a size typed here: MEASURED, the sizes typed here went stale the round the sheets were rebuilt
     (107x116 against 118x124) and the map cut the wolf across two cells. A look is a sheet (beast_coyote), a beast faction
     (coyotes, through BOHEMIA_JOB_KINDS.json beast_looks) or the old words (wolf, hyena). */
  var BEAST = {}, BEAST_ALIAS = { wolf: 'beast_dire_wolf', hyena: 'beast_cave_hyena', beasts: 'beast_dire_wolf' };
  function beastSheet(look) { var L = (DATA && DATA.beast_looks) || {}; return BEAST_ALIAS[look] || (L[look] && L[look].look) || (/^beast_/.test(String(look)) ? look : 'beast_dire_wolf'); }
  /* k: an animal is drawn as tall as it stood (BESTIARY 11/17, rule 458(b): the fight's bodyK, bohemia_enemies.json numbers.beast_draw) */
  function beastK(D, key) { var n = D && D.newEnemies && D.newEnemies.numbers && D.newEnemies.numbers.beast_draw; if (!n || !n.value || !(n.value.scale > 0)) return 1; var by = n.value.by_look || {}; return by[key] > 0 ? by[key] : n.value.scale; }
  function beastMeta(look) { var D = jdb(), key = beastSheet(look), m = D && D.rig && D.rig.looks && D.rig.looks[key]; return m ? { file: 'fight_rig/' + m.file, w: m.w, h: m.h, foot: m.foot, k: beastK(D, key) } : null; }
  var SHEET_DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
  function beastImg(look) {
    var m = beastMeta(look); if (!m) return null; var im = BEAST[m.file], SH = root.BohemiaSheets;
    /* __THE_SHEET_SHIPS_ONCE__ (PLUMBER 14 12/4, rule 512): the beast's sheet is read as its atlas (slices/bohemia_sheets.js, a handle) */
    if (SH) { if (!im) im = BEAST[m.file] = SH.ask(m.file, function () { try { render(); } catch (e) {} }); return im.img || null; }
    if (!im) { im = BEAST[m.file] = new Image(); im.onload = function () { try { render(); } catch (e) {} }; im.src = m.file; }
    return im.complete && im.naturalWidth ? im : null;
  }
  /* one beast with its feet on the point: the fight's own sheet (fight_rig.json: a row a facing, a column a frame) at a person's ruler */
  function beastDraw(look, face, frame, sx, footY) {
    var im = beastImg(look), m = beastMeta(look); if (!im || !m) return false;
    var s = 0.5 * MAP_PERSON_K * MAP_PEOPLE_K * (m.k || 1), row = Math.max(0, SHEET_DIRS.indexOf(face));
    var w = m.w * s, h = m.h * s;
    g.fillStyle = 'rgba(10,8,6,0.4)'; g.beginPath(); g.ellipse(sx, footY, w * 0.26, w * 0.07, 0, 0, 7); g.fill();
    var sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false;
    if (root.BohemiaSheets) root.BohemiaSheets.draw(g, im, frame * m.w, row * m.h, m.w, m.h, Math.round(sx - m.foot[0] * s), Math.round(footY - m.foot[1] * s), w, h);
    else g.drawImage(im, frame * m.w, row * m.h, m.w, m.h, Math.round(sx - m.foot[0] * s), Math.round(footY - m.foot[1] * s), w, h);
    g.imageSmoothingEnabled = sm;
    try { MAP_DREW.beasts = (MAP_DREW.beasts | 0) + 1; } catch (e) {}
    return true;
  }
  function faceTo(dx, dy) { var sx = dx - dy, sy = dx + dy; if (!sx && !sy) return 'S'; var a = Math.atan2(sy, sx) * 180 / Math.PI; return ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'][(Math.round(((a + 360) % 360) / 45)) % 8]; }
  /* __THE_TAP_IS_WHERE_THE_PLATE_IS__ (WORLD [eyes: the normie hour, world], EYES round four F11 and k36: 'a tap on GET PAID ·
     CARAVANS walks one cell and stops'; 'the mark's own hit box sat on the crew, not on the drawn plate'). MEASURED: the map steps a
     plate that would cover his crew below their feet (RUN's mapPlatesDraw, __NOTHING_IS_DRAWN_OVER_THE_CREW__) and moves the plate's
     own box with it, but this file handed the tap a copy of the box made before the step, so the tap stayed on the crew and a touch on
     the drawn words was a touch on the bare map. NOW every plate this file draws carries its box (the map moves it), and a tap reads
     the box as it is when the finger lands */
  /* the plates this file put on the map this frame (the map empties its own list once drawn): for a checker, as drawn */
  var MINE = [];
  function mine(p) { MINE.push(p); return p; }
  function liveHit(h, box) {
    try { Object.defineProperty(h, 'x', { get: function () { return box.x; }, enumerable: true }); Object.defineProperty(h, 'y', { get: function () { return box.y; }, enumerable: true }); }
    catch (e) { h.x = box.x; h.y = box.y; }
    h.w = box.w; h.h = box.h; return h;
  }
  function plate(t, sx, cy, col, up, foe) {
    g.font = '700 9px ' + FACE('casing');
    var w = g.measureText(t).width, box = { x: sx - w / 2 - 3, y: cy - (up || 44), w: w + 6, h: 11 };
    MAP_PLATES.push(mine({ t: t, lx: sx - w / 2 - 3, ly: cy - (up || 44), w: w, col: col, sx: sx, cy: cy, r: 33, box: box, foe: !!foe }));   /* __EVERYONE_IN_THE_FIGHT_HOLDS__: foe, an enemy's count (the map never steps it under his feet) */
    return box;
  }
  function vis(p) { return !(p.sx < -60 || p.sx > CVW + 60 || p.sy < -80 || p.sy > CVH + 80); }
  /* WORLD 28 12/6 (VAMILY rule 536(f), records/BOHEMIA_WORLD_TWENTY_EIGHT_NOTHING_LIVING_WHERE_HE_CANNOT_SEE_12_6_26.md): a job's people
     and beasts are drawn only inside his sight (the map's one sight, mapShows). The PLACE a job sent him to keeps its pin (its plate,
     the camp's fire, the ring), as Battle Brothers marks a contract's spot; a band that MOVES (raiders, thieves, a crew on patrol)
     shows nothing out of sight: it walks out at the edge of his circle. Each asks the page's mapShows where it draws */
  /* __A_MOMENT_HAS_A_PLATE__ (WORLD [eyes: the normie hour, world] F10, EYES round four: 'the second tap finished the pickup with no
     word, the label changed'). MEASURED: the job's lines go to the map's #packline, which the map keeps hidden (rule 19: no prose
     on the map without a mouth; they reach the phone's feed), so a pickup, a find, a post walked happened in silence. NOW the moment
     is shown the map's own way: a short plate over his crew for a few beats ('GOT SIX CELLS', 'POST 1 WALKED'), green like GET PAID,
     the label under it already changed */
  /* JOBS 2 11/26 __THE_MOMENT_IS_SEEN_AND_HEARD__ (rule 482, the coordinator: 'the arrival at a job looks and sounds better').
     MEASURED: the moment he reaches a job's thing ('FOUND IT', 'GOT SIX CELLS', 'POST 1 WALKED', 'TO PRIMM DONE') was the plate
     alone, drawn in one frame and gone 3.5 s later, without a sound; the map draws only when something moves, so nothing about it
     moved either. NOW, on the beat and in steps (ten timed draws in 3.5 s, the steps in order and none skipped on a slow phone, so the steps show on a map standing still, never a frame
     loop, rule 480; a map already drawing every frame just draws them):
     the plate comes in like a tape that catches (on, a dropout of 70 ms, on), two green rings go out from his feet a beat apart
     (0 and 500 ms, the 120 BPM law), and it drops out once more before it goes; and the board's own tack is heard once (SOUNDS'
     recording 'THE BOARD: A TACK GOES IN', slices/vote/settlement_heard/board_nail.mp3, the job's paper getting its mark) on the
     game's effects bus, so the EFFECTS slider and MUTE hold for it. */
  /* JOBS 2 11/26 __THE_WORK_FOLLOWS_WHAT_IS_SHORT__ (rule 485(b): 'prices move with what is scarce'; the coordinator: 'a job's pay and
     its client follow what the city is short of; ECONOMY THREE has the calls'). The valley's own ledger (the map's mktLedger(),
     engine/bohemia_economy.js: water, food, meds and fuel run down every day whether he looks or not) prices a good by its days of
     supply. A job that brings a good the valley is short of pays more (records/target/bb/job_pay.json short: 1 + share x log2 of the
     ledger's price, capped), and the board asks one such job first (slices/bohemia_board_shelf.js). The job's good is read from its
     title's words (the same table). What the board shows rides to the map with the contract (short.mult), so it is what he is paid. */
  function shortTable() { try { var P = root.BohemiaJobPay, D = P && P.data ? P.data() : null; return D && D.short && D.short.value ? D.short.value : null; } catch (e) { return null; } }
  function goodOf(o) { var T = shortTable(); if (!T || !o) return null; var t = (String(o.title || '') + ' ' + String(o.id || '')).toLowerCase();
    for (var g in T.goods) { var W = T.goods[g] || []; for (var i = 0; i < W.length; i++) if (t.indexOf(W[i]) >= 0) return g; } return null; }
  function scarceOf(g) { try { var E = root.BohemiaEconomy, L = typeof mktLedger === 'function' ? mktLedger() : null; if (!E || !L || !g || !E.GOODS[g]) return null;
    var dl = E.daysLeft(L, g); return { days: dl, price: E.scarcityMult(dl) }; } catch (e) { return null; } }
  function short(o) {
    var T = shortTable(), g = goodOf(o); if (!T || !g) return { good: g, mult: 1 };
    var s = scarceOf(g); if (!s || !(s.price > 1)) return { good: g, mult: 1, days: s ? s.days : null };
    return { good: g, mult: +Math.min(T.cap || 1.5, 1 + (T.share || 0) * Math.log(s.price) / Math.LN2).toFixed(3), days: s.days, price: s.price };
  }
  function shortNow() { var T = shortTable(); if (!T) return []; return Object.keys(T.goods).filter(function (g) { var s = scarceOf(g); return !!s && s.price > 1; }).sort(); }
  /* the steps, in order: [ms, the plate on, which ring (-1 none), how far out]; a slow phone shows every one, one a frame, late */
  var FLASH_SEQ = [[0, 1, 0, 0], [70, 0, 0, 0.5], [140, 1, 0, 1], [210, 1, -1, 0], [500, 1, 1, 0], [570, 1, 1, 0.5], [640, 1, 1, 1], [710, 1, -1, 0], [3300, 0, -1, 0], [3400, 1, -1, 0]];
  var FLASH = null, FLASH_O = [0, 0], FLASH_STEPS = [70, 140, 210, 500, 570, 640, 710, 3300, 3400, 3600];
  function flash(t, quiet) { var now = Date.now(); FLASH = { t: String(t).toUpperCase(), t0: now, until: now + 3500, k: 0 }; root.__JOB_FLASH = FLASH.t;
    /* over his head, not over a man of 72 px: the map draws his crew 42 px tall at every zoom (the person never zooms, 9/21), so the
       plate floated 50 px over him; the last frame's own record of him gives the height (MAP_DREW.you, written after this layer) */
    try { var Y = MAP_DREW && MAP_DREW.you; if (Y && Y.h > 0) FLASH.h = Y.h; } catch (e) {}
    try { render(); } catch (e) {}
    FLASH_STEPS.forEach(function (ms) { setTimeout(function () { try { render(); } catch (e) {} }, ms); });
    if (!quiet) tackHeard(); }
  function flashDraw() {
    if (!FLASH) return; if (Date.now() >= FLASH.until) { FLASH = null; return; }
    /* where he stands, from his own cell (the map writes MAP_DREW.you later in the frame than this layer draws) */
    try { var q = iso(city.x, city.y, FLASH_O[0], FLASH_O[1]), fy = q.sy + TH / 2 + 2, hh = FLASH.h ? FLASH.h + 4 : 72 * Math.max(0.6, MAP_PEOPLE_K || 1), age = Date.now() - FLASH.t0;
      var cur = 0; for (var si = 0; si < FLASH_SEQ.length; si++) if (FLASH_SEQ[si][0] <= age) cur = si;
      var st = FLASH_SEQ[FLASH.k <= cur ? FLASH.k++ : cur];   /* the oldest step not yet shown first: late, never skipped */
      if (st[2] >= 0) { var u = st[3];   /* a ring a beat: out from his feet and gone in three steps */
        g.save(); g.globalAlpha = 0.85 * (1 - u * 0.7); g.strokeStyle = '#9fe08a'; g.lineWidth = 2; var r = 14 + 18 * u;
        g.beginPath(); g.ellipse(q.sx, fy + 2, r, r * 0.38, 0, 0, 7); g.stroke(); g.restore(); root.__JOB_FLASH_RINGS = (root.__JOB_FLASH_RINGS | 0) + 1; root.__JOB_FLASH_RING_AT = (root.__JOB_FLASH_RING_AT || []).concat([st[2] ? 500 : 0]).slice(-40); }
      if (!st[1]) { root.__JOB_FLASH_DROP = (root.__JOB_FLASH_DROP | 0) + 1; return; }   /* the tape lets go of the picture, then catches it */
      plate(FLASH.t, q.sx, fy - hh - 10, '#9fe08a', 12); if (MINE.length) MINE[MINE.length - 1].moment = true; MAP_DREW.flash = (MAP_DREW.flash | 0) + 1; root.__JOB_FLASH_DRAWN = (root.__JOB_FLASH_DRAWN | 0) + 1; } catch (e) {}
  }
  var TACK = { buf: null, loading: false, last: 0, url: 'vote/settlement_heard/board_nail.mp3' };
  function tackHeard() {
    try {
      var T = null; try { if (root.parent && root.parent !== root && root.parent.__sfxOut) T = root.parent; else if (root.top && root.top.__sfxOut) T = root.top; } catch (e) { T = null; }
      var o = T ? T.__sfxOut() : null; if (!o || !o.AC || !o.bus) return;
      var now = Date.now(); if (now - TACK.last < 600) return; TACK.last = now;   /* two moments on one step: one tack */
      var AC = o.AC, play = function () { var s = AC.createBufferSource(), gn = AC.createGain(); s.buffer = TACK.buf; gn.gain.value = 0.7; s.connect(gn); gn.connect(o.bus); s.start();
        s.onended = function () { try { s.disconnect(); gn.disconnect(); } catch (e) {} }; root.__JOB_MOMENT_HEARD = (root.__JOB_MOMENT_HEARD | 0) + 1; };
      if (TACK.buf) return play();
      if (TACK.loading || !root.fetch) return; TACK.loading = true;
      (TACK.bytes ? Promise.resolve(TACK.bytes.slice(0)) : root.fetch(TACK.url).then(function (r) { return r.arrayBuffer(); }))
        .then(function (ab) { return new Promise(function (res, rej) { AC.decodeAudioData(ab, res, rej); }); })
        .then(function (b) { TACK.buf = b; TACK.loading = false; if (Date.now() - TACK.last < 3000) play(); }).catch(function () { TACK.loading = false; });
    } catch (e) {}
  }
  /* the tack's bytes fetched in the page's idle time after the map is up (14 KB), so the first moment is never late (measured: the
     alpha upright's first moment came 1.5 s before its fetch and decode, and was silent) */
  try { setTimeout(function () { var go = function () { if (TACK.bytes || !root.fetch) return; root.fetch(TACK.url).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).then(function (ab) { if (ab) TACK.bytes = ab; }).catch(function () {}); };
    if (root.requestIdleCallback) root.requestIdleCallback(go, { timeout: 4000 }); else go(); }, 6000); } catch (e) {}
  /* the real place came onto the map: the job is made there now, from where the client is */
  function settleWait(job) {
    if (job.stage !== 'wait' || !job.waitReal) return false;
    var rp = realPlace(job.waitReal); if (!rp) return false;
    var k = K(job.plays), row = (DATA && DATA.offers && DATA.offers[job.id]) || {}, town = { name: job.from, x: job.fromAt.x, y: job.fromAt.y };
    job.real = rp; job.waitReal = null; job.stage = null;
    var R = rng(seedOf(job.id + ':' + town.name + ':' + job.made)), ok = false;
    try { ok = MAKE[job.plays](job, k, row, town, R, null); } catch (e) { ok = false; }
    if (!ok) { job.real = null; try { ok = MAKE[job.plays](job, k, row, town, R, job.target || null); } catch (e) { ok = false; } }
    if (!ok) { lost(job, 'Nobody can get to ' + job.placeName + ' from here. The job is off: ' + job.title + '.'); return false; }   /* draft:true */
    sayLine(job.sayTake); save('contract:place');
    window.__JOB_SETTLED = (window.__JOB_SETTLED || []).concat([{ id: job.id, place: job.real ? job.real.name : null }]).slice(-20);
    return true;
  }
  function draw(ox, oy) {
    HITS = []; MINE = [];
    try { if (lightTheDark()) setTimeout(function () { try { render(); } catch (e) {} }, 0); } catch (e) {}   /* [eyes: the place in the dark] */
    var H = held(), bt = mapArtBeat(), kp = MAP_PEOPLE_K;
    H.forEach(function (j) { if (j.stage === 'wait') settleWait(j); });
    H = held();
    H.forEach(function (j) {
      if (j.stage === 'wait') return;
      try { (DRAWS[j.plays] || (j.legs ? legsDraw : function () {}))(j, ox, oy, bt, kp); } catch (e) { window.__JOB_DRAW_ERR = String(e && e.message || e); }
    });
    try { MAP_DREW.jobKinds = H.length; } catch (e) {}
    FLASH_O = [ox, oy]; flashDraw();
    /* every job he holds, today's crew job too: where it sends him next, named and marked (rule 164 item 3) */
    var marks = []; try { (LOOP.held || []).forEach(function (j) { try { var m = markNext(j, ox, oy, bt); if (m) marks.push(m); } catch (e) { window.__JOB_DRAW_ERR = String(e && e.message || e); } }); } catch (e) {}
    try { marks = marks.concat(markPhone(ox, oy, bt)); } catch (e) { window.__JOB_DRAW_ERR = String(e && e.message || e); }
    try { if (root.BohemiaQuestLinesMap) BohemiaQuestLinesMap.places().forEach(function (p) { var m = markPlace(p, ox, oy, bt, function (box, cell) { HITS.push(liveHit({ job: null, town: { name: p.townName, x: p.x, y: p.y }, cell: cell }, box)); }, p.id, false); if (m) marks.push(m); }); } catch (e) { window.__JOB_DRAW_ERR = String(e && e.message || e); }   /* QUEST LINES ONE 12/6 (rule 525): a town where somebody of a quest line waits for him, ringed like a job's town (a town names itself; a tap on it walks there as always) */
    window.__JOB_MARKS = marks;
  }
  /* THE NEXT PLACE, MARKED: on the glass a ring on its ground that breathes on the beat, and a made place's name on the ground
     under it (a town and a real place name themselves: the map's hooks light their own plates); a tap on it walks there. Off the
     glass, nothing (rule 473, __NO_WAYPOINTS__: the edge names and their points are dead). No flag and no road line (rule 164 item 10). */
  var EDGE = { l: 14, r: 14, t: 66, b: 124 };   /* the glass less the bars and the pad: a place inside it is on the glass (rule 473: nothing is drawn outside it) */
  function markNext(j, ox, oy, bt) {
    return markPlace(nextOf(j), ox, oy, bt, function (box, cell) { hit(j, box, cell); }, j.id, false);
  }
  /* one place marked: n { name, act, x, y, town }; onHit(box, cell) takes the tap; edgeOnly: on the glass the map marks it itself */
  function markPlace(n, ox, oy, bt, onHit, id, edgeOnly) {
    if (!n || n.x == null) return null;
    var p = iso(n.x, n.y, ox, oy), fy = p.sy + TH / 2 + 2, cell = n.town ? (gate(n.x, n.y) || [n.x, n.y]) : [n.x, n.y];
    var label = n.act === 'HOLD' ? 'HOLD · ' + (n.sub || n.name) : n.act === 'GET PAID' ? 'GET PAID · ' + n.name : n.act === 'THE JOB' ? n.name : n.act + (/ (TO|AT)$|^(TO|AT)$/.test(n.act) ? ' ' : ' · ') + n.name;
    var on = p.sx > EDGE.l && p.sx < CVW - EDGE.r && fy > EDGE.t && fy < CVH - EDGE.b;
    if (on && edgeOnly) return { id: id, name: n.name, act: n.act, label: label, on: true, x: n.x, y: n.y, sx: Math.round(p.sx), sy: Math.round(fy) };
    if (on) {
      var rw = n.town ? 30 : 20, pulse = 0.55 + 0.35 * ((bt % 2) ? 1 : 0);
      g.save(); g.globalAlpha = pulse; g.strokeStyle = '#f0b44c'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(p.sx, fy + 2, rw, rw * 0.38, 0, 0, 7); g.stroke(); g.restore();
      if (!n.town) { g.font = '700 9px ' + FACE('casing'); var w = g.measureText(n.name).width, nb = { x: p.sx - w / 2 - 3, y: fy + 12, w: w + 6, h: 11 };
        MAP_PLATES.push(mine({ t: n.name, lx: p.sx - w / 2 - 3, ly: fy + 12, w: w, col: '#ffd27a', sx: p.sx, cy: fy + 26, r: 0, box: nb }));   /* __THE_TAP_IS_WHERE_THE_PLATE_IS__ */
        onHit(nb, cell); }
      try { MAP_DREW.jobRings = (MAP_DREW.jobRings | 0) + 1; } catch (e) {}
      return { id: id, name: n.name, act: n.act, label: label, on: true, x: n.x, y: n.y, sx: Math.round(p.sx), sy: Math.round(fy) };
    }
    /* JOBS TWO 11/22 __NO_WAYPOINTS__ (rule 473, Paolo: 'I don't want direction arrows if my map is zoomed in... my whole map gets
       cluttered with waypoint arrows towards these little side quests... just have the part highlighted when you're close... I have
       like 14 white points on my map'): OFF THE GLASS NOTHING IS DRAWN: no name at the glass's edge, no point toward it, no touch there.
       The edge stays clean. On the glass the place is ringed where it stands (above), the way Battle Brothers marks a contract's place;
       the phone's job line says which way and its tap walks there (rule 448). The edge names and their wedges are in the graveyard
       (graveyard/POSTMORTEM_JOBS_THE_EDGE_NAMES_11_22_26.txt). */
    return { id: id, name: n.name, act: n.act, label: label, on: false, x: n.x, y: n.y };
  }
  function hit(job, box, cell, pack) { HITS.push(liveHit({ job: job.id, cell: cell, pack: pack == null ? null : pack }, box)); }
  function cargoDraw(job, ox, oy, kp) {
    var tr = job.trail || [], at = tr.length >= 2 ? tr[tr.length - 2] : [city.x, city.y];
    if (at[0] === city.x && at[1] === city.y) at = [city.x + 1, city.y + 1];
    /* __THE_CARAVAN_DRIVES__ (WORLD 16 11/27, rule 494(d), the map's side): the truck he voted UP in eight facings, gliding behind him on
       the clock (BOHEMIA_CITY_WORLD.html mapCaravanDrive); the small south-west picture below until its sheet is in */
    var dv = null; try { dv = typeof root.mapCaravanDrive === 'function' ? root.mapCaravanDrive(job, at, ox, oy) : null; } catch (e) { dv = null; }
    if (dv) { plate(job.cargo.n + '/' + job.cargo.of + ' ' + plural(job.cargo.unit, job.cargo.of).toUpperCase(), dv.sx, dv.fy, '#f2d7a0', dv.h + 8);
      try { MAP_DREW.cargo = (MAP_DREW.cargo | 0) + 1; } catch (e) {} return; }
    var p = iso(at[0], at[1], ox, oy); if (!vis(p)) return;
    var tk = window.__RIG_TRUCK, fy = p.sy + TH / 2 + 2;
    if (tk && tk.complete && tk.naturalWidth) { var tw = Math.round(26 * Math.max(0.7, kp)), th = Math.round(tw * tk.naturalHeight / tk.naturalWidth), sm = g.imageSmoothingEnabled;
      g.fillStyle = 'rgba(10,8,6,0.4)'; g.beginPath(); g.ellipse(p.sx, fy, tw * 0.45, tw * 0.12, 0, 0, 7); g.fill();
      g.imageSmoothingEnabled = false; g.drawImage(tk, Math.round(p.sx - tw / 2), Math.round(fy - th), tw, th); g.imageSmoothingEnabled = sm; }
    else { g.fillStyle = '#e8b048'; g.fillRect(p.sx - 5, fy - 6, 10, 6); }
    plate(job.cargo.n + '/' + job.cargo.of + ' ' + plural(job.cargo.unit, job.cargo.of).toUpperCase(), p.sx, fy, '#f2d7a0', 30);
    try { MAP_DREW.cargo = (MAP_DREW.cargo | 0) + 1; } catch (e) {}
  }
  function peopleDraw(sx, fy, bt, kp, flag, n) {
    var L = null;
    if (mapPeopleOf('job', 0)) {
      mapPersonDraw(mapPeopleOf('job', 7 + n), 'S', bt + 1, sx + 7 * kp, fy - 2 * kp, 0.5);   /* sight: a helper: every caller asks (rule 536(f)) */
      L = mapPersonDraw(mapPeopleOf('job', 9 + n), 'SW', bt, sx - 3 * kp, fy + kp, 0);   /* sight: a helper: every caller asks (rule 536(f)) */
    }
    if (flag) mapFlagDraw(sx - 11 * kp, fy + kp, (L ? L.h : 30 * kp) + 8 * kp, flag, bt, true);
    return L ? L.h : 30 * kp;
  }
  var DRAWS = {};
  DRAWS['haul-caravan'] = function (j, ox, oy, bt, kp) {
    if (j.stage !== 'haul') return;
    cargoDraw(j, ox, oy, kp);
    var d = iso(j.target.x, j.target.y, ox, oy);
    if (vis(d)) hit(j, plate('ESCORT TO ' + String(j.dest.name).toUpperCase(), d.sx, d.sy + TH / 2 + 2, '#f0b44c', 30), [j.target.x, j.target.y]);
    if (j.raid) {
      /* __THE_CARAVAN_DRIVES__: the raiders glide in toward the truck and walk, facing him (mapCaravanRaiders); the old still pair if not */
      var rv = null; try { rv = typeof root.mapCaravanRaiders === 'function' ? root.mapCaravanRaiders(j, j.raid, ox, oy, bt, kp, 0) : null; } catch (e) { rv = null; }   /* sight: it asks the one sight itself (rule 536(f)) */
      if (rv) { if (!rv.off) { hit(j, plate('RAIDERS · ' + j.raid.n, rv.sx, rv.fy, j.raid.held ? '#f2d7a0' : '#ff8f7a', rv.hh + 14, true), [j.raid.x, j.raid.y]);
          HITS.push({ job: j.id, x: rv.sx - 18 * kp, y: rv.fy - rv.hh - 4, w: 36 * kp, h: rv.hh + 10, cell: [j.raid.x, j.raid.y], pack: null }); } }
      else { var r = iso(j.raid.x, j.raid.y, ox, oy), fy = r.sy + TH / 2 + 2;
      if (vis(r) && (typeof mapShows !== 'function' || mapShows('raiders', j.raid.x, j.raid.y))) { var hh = peopleDraw(r.sx, fy, bt, kp, '#7a1f1a', 0);
        hit(j, plate('RAIDERS · ' + j.raid.n, r.sx, fy, j.raid.held ? '#f2d7a0' : '#ff8f7a', hh + 14, true), [j.raid.x, j.raid.y]);
        HITS.push({ job: j.id, x: r.sx - 18 * kp, y: fy - hh - 4, w: 36 * kp, h: hh + 10, cell: [j.raid.x, j.raid.y], pack: null }); } } }
    holdersDraw(j, ox, oy, bt, kp);
  };
  function ringDraw(j, ox, oy) {
    var c = j.ring, beat = mapArtBeat();
    g.save(); g.strokeStyle = '#f0b44c'; g.lineWidth = 1.5;
    var n = 28;
    for (var i = 0; i < n; i++) { if ((i + beat) % 2) continue;
      var a0 = i / n * Math.PI * 2, a1 = (i + 0.6) / n * Math.PI * 2;
      var p0 = iso(c.x + Math.cos(a0) * c.r, c.y + Math.sin(a0) * c.r, ox, oy), p1 = iso(c.x + Math.cos(a1) * c.r, c.y + Math.sin(a1) * c.r, ox, oy);
      g.globalAlpha = 0.8; g.beginPath(); g.moveTo(p0.sx, p0.sy + TH / 2); g.lineTo(p1.sx, p1.sy + TH / 2); g.stroke(); }
    g.restore();
    try { MAP_DREW.rings = (MAP_DREW.rings | 0) + 1; } catch (e) {}
  }
  /* __PAID_ONLY_FOR_THE_WORK__: the band that holds the job's thing, where it stands, their own people and a plate in words */
  function holdersDraw(j, ox, oy, bt, kp) {
    var h = j.holders; if (!h) return false;
    var r = iso(h.x, h.y, ox, oy), fy = r.sy + TH / 2 + 2; if (!vis(r)) return true;
    var hh = (typeof mapShows !== 'function' || mapShows('job_band', h.x, h.y)) ? peopleDraw(r.sx, fy, bt, kp, '#7a1f1a', 0) : 16;   /* WORLD 28: the place they hold is the pin; the men, in sight */
    hit(j, plate(h.what === 'gate' ? 'THEY HOLD THE GATE' : 'THEY HOLD IT', r.sx, fy, '#ff8f7a', hh + 14, true), [h.x, h.y]);   /* draft:true */
    HITS.push({ job: j.id, x: r.sx - 18 * kp, y: fy - hh - 4, w: 36 * kp, h: hh + 10, cell: [h.x, h.y], pack: null });
    try { MAP_DREW.holders = (MAP_DREW.holders | 0) + 1; } catch (e) {}
    return true;
  }
  DRAWS['find-place'] = DRAWS['find-person'] = function (j, ox, oy, bt, kp) {
    if (j.stage === 'look' && j.holders) { holdersDraw(j, ox, oy, bt, kp); return; }
    if (j.stage === 'look') {
      ringDraw(j, ox, oy);
      var c = iso(j.ring.x, j.ring.y, ox, oy);
      if (vis(c)) hit(j, plate('FIND · ' + String(j.what).toUpperCase(), c.sx, c.sy + TH / 2, '#f0b44c', 18), [j.ring.x, j.ring.y]);
      return;
    }
    if (j.stage === 'home') { cargoPeople(j, ox, oy, bt, kp); }
    var b = iso(j.target.x, j.target.y, ox, oy);
    if (vis(b)) hit(j, plate(j.stage === 'home' ? 'HOME' : 'GET PAID', b.sx, b.sy + TH / 2 + 2, '#9fe08a', 30), [j.target.x, j.target.y]);
  };
  function cargoPeople(j, ox, oy, bt, kp) {
    var tr = j.trail || [], at = tr.length >= 2 ? tr[tr.length - 2] : [city.x + 1, city.y + 1];
    if (at[0] === city.x && at[1] === city.y) at = [city.x + 1, city.y + 1];
    var p = iso(at[0], at[1], ox, oy); if (!vis(p) || !(typeof mapShows !== 'function' || mapShows('cargo', at[0], at[1]))) return;
    var fy = p.sy + TH / 2 + 2, hh = peopleDraw(p.sx, fy, bt, kp, null, 20);
    plate(j.cargo.n + ' ' + plural(j.cargo.unit, j.cargo.n).toUpperCase(), p.sx, fy, '#f2d7a0', hh + 14);
  }
  DRAWS['hunt-kind'] = function (j, ox, oy, bt, kp) {
    if (j.stage === 'back') { var b = iso(j.target.x, j.target.y, ox, oy); if (vis(b)) hit(j, plate('GET PAID', b.sx, b.sy + TH / 2 + 2, '#9fe08a', 30), [j.target.x, j.target.y]); return; }
    j.packs.forEach(function (p, i) {
      var q = iso(p.x, p.y, ox, oy); if (!vis(q)) return;
      var fy = q.sy + TH / 2 + 2, face = faceTo(city.x - p.x, city.y - p.y), fr = 1 + ((bt + p.id) % 6), show = Math.min(3, p.n);
      var spots = [[0, 0], [-9, -3], [9, -2]], seen = (typeof mapShows !== 'function' || mapShows('beasts', p.x, p.y));   /* WORLD 28: the ground the pack was seen on is the pin; the beasts, in sight */
      if (seen) for (var s = show - 1; s >= 0; s--) beastDraw(p.look, face, p.smelt ? fr : (s === 0 ? 0 : fr), q.sx + spots[s][0] * kp, fy + spots[s][1] * kp);
      var box = plate((seen ? p.n + ' · ' : '') + 'HUNT ' + (j.got | 0) + '/' + j.need, q.sx, fy, p.smelt ? '#ff8f7a' : '#f2d7a0', seen ? 34 : 18, true);
      hit(j, box, [p.x, p.y], p.id);
      HITS.push({ job: j.id, x: q.sx - 22 * kp, y: fy - 30 * kp, w: 44 * kp, h: 34 * kp, cell: [p.x, p.y], pack: p.id });
    });
  };
  DRAWS['clear-camp'] = function (j, ox, oy, bt, kp) {
    if (j.stage !== 'camp') return;
    campDraw(j, j.camp, 'CAMP · ' + j.camp.men, ox, oy, bt, kp, isBeastFoe(j.foe) ? foeOf(j, j.foe, j.camp) : false);
  };
  function campDraw(j, c, label, ox, oy, bt, kp, beasts) {
    var q = iso(c.x, c.y, ox, oy); if (!vis(q)) return;
    var fy = q.sy + TH / 2 + 2, fl = 0.75 + 0.25 * Math.sin(performance.now() / 120);
    /* __THE_MAP_MARKERS_ARE_REAL__ (MARKERS ONE 12/15, ask row 1229): the camp is a real camp (tents, a tarp, its fire, the job's red banner),
       modelled at the map's camera (slices/bohemia_map_markers_real.js); the painted fire below is the way before (MARKERS.on = false) */
    var RM = root.BohemiaMarkers && root.MARKERS && root.MARKERS.on !== false ? root.BohemiaMarkers : null;
    if (RM) { if (RM.ready()) RM.draw(RM.pick('camp', c.x, c.y), q.sx, fy, { tint: '#c4553f', gx: c.x, gy: c.y }); }
    else {
    g.save();
    var gr = g.createRadialGradient(q.sx, fy - 2, 1, q.sx, fy - 2, 22 * kp); gr.addColorStop(0, 'rgba(255,170,70,' + (0.55 * fl) + ')'); gr.addColorStop(1, 'rgba(255,120,40,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(q.sx, fy - 2, 22 * kp, 12 * kp, 0, 0, 7); g.fill();
    g.fillStyle = '#2a1d12'; g.fillRect(q.sx - 4 * kp, fy - 1, 8 * kp, 2);
    g.fillStyle = 'rgba(255,190,90,' + fl + ')'; g.beginPath(); g.moveTo(q.sx - 3 * kp, fy - 1); g.lineTo(q.sx, fy - 7 * kp * fl); g.lineTo(q.sx + 3 * kp, fy - 1); g.fill();
    g.restore();
    }
    var hh = 30 * kp, seen = (typeof mapShows !== 'function' || mapShows(beasts ? 'beasts' : 'job_band', c.x, c.y));   /* WORLD 28: the camp's fire and its name are the place; who is at it, in sight */
    if (!seen) { hh = 8 * kp; label = String(label).split(' · ')[0]; }
    else if (beasts) { beastDraw(beasts, 'SW', 0, q.sx - 12 * kp, fy - 3 * kp); beastDraw(beasts, 'SE', 0, q.sx + 12 * kp, fy - 1); }
    else { hh = peopleDraw(q.sx - 10 * kp, fy - 3 * kp, bt, kp, '#c4553f', 30); peopleDraw(q.sx + 12 * kp, fy, bt + 2, kp, null, 33); }
    hit(j, plate(label, q.sx, fy, '#e8806a', hh + 16), [c.x, c.y]);
    HITS.push({ job: j.id, x: q.sx - 26 * kp, y: fy - hh - 4, w: 52 * kp, h: hh + 10, cell: [c.x, c.y], pack: null });
  }

  DRAWS['carry'] = function (j, ox, oy, bt, kp) {
    if (j.stage === 'carry') {
      var d = iso(j.target.x, j.target.y, ox, oy);
      if (vis(d)) hit(j, plate('CARRY TO HERE', d.sx, d.sy + TH / 2 + 2, '#f0b44c', 30), [j.target.x, j.target.y]);
      if (j.thief) { var r = iso(j.thief.x, j.thief.y, ox, oy), fy = r.sy + TH / 2 + 2;
        if (vis(r) && (typeof mapShows !== 'function' || mapShows('job_band', j.thief.x, j.thief.y))) { var hh = peopleDraw(r.sx, fy, bt, kp, '#7a1f1a', 3); hit(j, plate('THIEVES · ' + j.thief.n, r.sx, fy, j.thief.held ? '#f2d7a0' : '#ff8f7a', hh + 14, true), [j.thief.x, j.thief.y]);
          HITS.push({ job: j.id, x: r.sx - 18 * kp, y: fy - hh - 4, w: 36 * kp, h: hh + 10, cell: [j.thief.x, j.thief.y], pack: null }); } }
      return;
    }
    if (j.stage === 'lair') campDraw(j, j.lair, 'LAIR · ' + j.lair.n, ox, oy, bt, kp, false);
  };
  DRAWS['hold-defend'] = function (j, ox, oy, bt, kp) {
    var d = iso(j.target.x, j.target.y, ox, oy); if (!vis(d)) return;
    var left = j.by - day();
    hit(j, plate('HOLD · ' + (left > 0 ? left + (left === 1 ? ' NIGHT' : ' NIGHTS') : 'TONIGHT'), d.sx, d.sy + TH / 2 + 2, '#ffb35c', 30), [j.target.x, j.target.y]);
  };
  DRAWS['recover-return'] = function (j, ox, oy, bt, kp) {
    if (j.stage === 'back') { var b = iso(j.target.x, j.target.y, ox, oy); if (vis(b)) hit(j, plate('GET PAID', b.sx, b.sy + TH / 2 + 2, '#9fe08a', 30), [j.target.x, j.target.y]); return; }
    var q = iso(j.spot.x, j.spot.y, ox, oy); if (!vis(q)) return;
    var fy = q.sy + TH / 2 + 2, hh = 22 * kp;
    if (j.guards > 0 && (typeof mapShows !== 'function' || mapShows(isBeastFoe(j.foe) ? 'beasts' : 'job_band', j.spot.x, j.spot.y))) { if (isBeastFoe(j.foe)) { var bf = foeOf(j, j.foe, j.spot); beastDraw(bf, 'SW', 0, q.sx - 8 * kp, fy - 2 * kp); beastDraw(bf, 'SE', 0, q.sx + 9 * kp, fy); hh = 30 * kp; }
      else hh = peopleDraw(q.sx, fy, bt, kp, '#c4553f', 6); }   /* WORLD 28: the spot is the pin; its guards, in sight */
    hit(j, plate('GET ' + String(j.item).toUpperCase(), q.sx, fy, '#f0b44c', hh + 14), [j.spot.x, j.spot.y]);
    HITS.push({ job: j.id, x: q.sx - 20 * kp, y: fy - hh - 4, w: 40 * kp, h: hh + 10, cell: [j.spot.x, j.spot.y], pack: null });
  };
  /* A KIND TOLD AS LEGS, ON THE MAP (WORLD 16 11/29, the map's side of rule 494(d): 'each kind plays different on the map, never only a
     different card'). MEASURED: JOBS 2's road crews (two toll crews on the paved road out of the client's town) drew nothing on the map
     but the next place's ring and name: the crew he was sent to clear was not there. Now a leg that is a fight on the ROAD stands where
     it waits, its men behind a barrier across the road (BohemiaTraffic.tollDraw, slices/bohemia_map_traffic.js), every such leg not yet
     done; the next one keeps the next-place mark's plate, a later one says its own name; a tap on either goes there. */
  function legsDraw(j, ox, oy, bt, kp) {
    if (j.stage === 'legs' && root.BohemiaGateStand) BohemiaGateStand.draw(j, ox, oy, bt, kp);   /* WORLD 20: the hour at the gate (the colours, the town looking) */
    if (j.stage !== 'legs' || !root.BohemiaTraffic || !BohemiaTraffic.tollDraw) return;
    var nx = legNow(j);
    j.legs.forEach(function (L, i) {
      if (L.done || L.go !== 'road' || !L.fight || L.x == null) return;
      if (L.wait && !L.waited) return;   /* WORLD 21 12/4: a road fight that comes after a wait (the ambush's convoy) is not on the road yet: it comes up it while he waits (slices/bohemia_gate_stand.js) */
      var r = BohemiaTraffic.tollDraw(L, ox, oy, bt, kp, i); if (!r || r.off) return;   /* sight: tollDraw asks the one sight first (rule 536(f)) */
      if (L !== nx) hit(j, plate(String(L.name || 'THE TOLL').toUpperCase(), r.sx, r.fy, '#ff8f7a', r.hh + 14, true), [L.x, L.y]);
      HITS.push({ job: j.id, x: r.sx - 22 * kp, y: r.fy - r.hh - 4, w: 44 * kp, h: r.hh + 10, cell: [L.x, L.y], pack: null });
    });
  }
  DRAWS['patrol'] = function (j, ox, oy, bt, kp) {
    /* WORLD [eyes: the normie hour, world] F29 (EYES round four: 'the patrol draws two POST 1 labels'): the post he goes to next is
       marked once, by the next-place mark (its ring and its name); the others keep their plates */
    var nxt = null; if (j.stage === 'patrol') j.posts.forEach(function (p) { if (!p.done && !nxt) nxt = p; });
    if (j.stage === 'patrol') j.posts.forEach(function (p, i) { if (p.done || p === nxt) return; var q = iso(p.x, p.y, ox, oy); if (!vis(q)) return;
      hit(j, plate('POST ' + (i + 1), q.sx, q.sy + TH / 2 + 2, '#f0b44c', 30), [p.x, p.y]); });
    if (j.stage === 'back') { var b = iso(j.target.x, j.target.y, ox, oy); if (vis(b)) hit(j, plate('GET PAID', b.sx, b.sy + TH / 2 + 2, '#9fe08a', 30), [j.target.x, j.target.y]); }
    if (j.band) { var r = iso(j.band.x, j.band.y, ox, oy), fy = r.sy + TH / 2 + 2;
      if (vis(r) && (typeof mapShows !== 'function' || mapShows('job_band', j.band.x, j.band.y))) { var hh = peopleDraw(r.sx, fy, bt, kp, '#7a1f1a', 5); hit(j, plate('CREW · ' + j.band.n, r.sx, fy, j.band.held ? '#f2d7a0' : '#ff8f7a', hh + 14, true), [j.band.x, j.band.y]);
        HITS.push({ job: j.id, x: r.sx - 18 * kp, y: fy - hh - 4, w: 36 * kp, h: hh + 10, cell: [j.band.x, j.band.y], pack: null }); } }
  };

  /* ======================= DROP A JOB (WORLD [the PC playtest: the jobs' part] (2), rule 164 item 8) =======================
     PAOLO 10/24 on his PC: 'it's not clear how to cut a quest off... let's say I don't wanna do it anymore.' BATTLE BROTHERS
     (the library: bb_all/0626_Developer Posts.txt, 'You can manually cancel contracts by clicking the X button on the contract
     scroll'; bb_all/1670_Relations.txt, 'Canceling a Contract -10'; bb_all/1679_Renown.txt, -100 renown, worse than failing's
     -75): any held job can be dropped at any time except in its own fight; it is gone, the place that gave it thinks less of
     him (the town's own bar, records/target/bb/relations.json cancel_contract, -10), and nobody pays. So every way a job ends
     moves that bar the same way (Battle Brothers' civilian rows): done +10, done in part +5, dropped -10, failed -20. Renown has
     no Bohemia number (three currencies, none of them renown), so the standing is the whole cost. The bar is the settlement's
     (RUN TWO's [the opinion moves], bohemia.relations.v1): the map hands it every settled job on the next town it opens
     (open({settled}), one hook in loopPostOpen); until then the act waits in bohemia.job.settled.v1, so a reload loses none.
       BohemiaJobKinds.dropCost(id)  what dropping it costs: { place, act, delta, before, after, band, bandAfter }, for the button
       BohemiaJobKinds.drop(id)      drops it: { ok, cost } or { ok: false, why: 'none' | 'fighting' }; the phone says it
     The button is UI's (on the phone and the job card, UI [the PC playtest: the UI's part] (5)); this file is the rule. */
  var REL = null, SETKEY = 'bohemia.job.settled.v1', RELKEY = 'bohemia.relations.v1';
  try { if (typeof fetch !== 'undefined') fetch('../records/target/bb/relations.json').then(function (r) { return r.json(); }).then(function (j) { REL = j; }).catch(function () {}); } catch (e) {}
  function relVal(act) { var a = REL && REL.acts && REL.acts[act]; return a ? +a.value : ({ cancel_contract: -10, fail_civilian_contract: -20, civilian_contract_done: 10, civilian_contract_poor: 5 })[act] || 0; }
  function settledQ() { try { var q = JSON.parse(localStorage.getItem(SETKEY) || '[]'); return Array.isArray(q) ? q : []; } catch (e) { return []; } }
  /* nameAct: what the company's name takes when it is not the town's own act (a job sold out is the town's failed job, or its betrayal,
     and the name's betrayal: JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__) */
  /* JOBS 8 12/6 __A_KIND_CHOICE_GIVES_FOLLOWERS__ (VAMILY rule 538): a town's bar moved, and nothing else. The road, a place, a quest and a
     job's talk tell a town what he did through here (slices/bohemia_road_events.js mood); their FOLLOWERS are BohemiaRenown.heard's. Before,
     the road called settle() with a pretend job, so a road favor paid 0, carrying the sick man to town cost a poorly done job's -25, and
     both pinned a nameless deed and counted a job in the camp's book. settle() is a job's end: this, then the job's own renown, deed, count. */
  function hear(place, act, id, nameAct) {
    if (!place || place === '?') return false;
    var q = settledQ(); q.push({ place: String(place), act: act, id: id, day: day() });
    try { localStorage.setItem(SETKEY, JSON.stringify(q.slice(-40))); } catch (e) {}
    window.__JOB_SETTLED_ACTS = (window.__JOB_SETTLED_ACTS || []).concat([{ id: id, place: place, act: act, delta: relVal(act), name: nameAct || act }]).slice(-20);
    return true;
  }
  function settle(job, act, nameAct) {
    if (!job || !hear(job.from, act, job.id, nameAct)) return;
    try { if (window.BohemiaRenown) BohemiaRenown.fromAct(nameAct || act, job.id, { skulls: job.skulls | 0, town: job.from, title: job.title || null }); } catch (e) {}   /* JOBS 7 __MORE_FOLLOWERS__ (rule 523(b)(d)): its skulls pay more, and the feed says it */
    try { if (root.BohemiaHomeMap && /^civilian_contract_(done|poor)$/.test(act)) root.BohemiaHomeMap.give({ id: 'deed:' + job.id, kind: 'deed', name: job.title || '', from: String(job.from), saved: job.plays === 'find-person', plays: job.plays || null, day: day() }); } catch (e) {}   /* HOME BASE's seam (rule 453(3)): a job done is a deed pinned at his place, its kind kept (rule 497: a hunt done opens the grinder, a caravan the stall) */   /* RUN TWO __CLOUT__ (rule 151(d)): the company's name moves with every job that ends, the wiki's renown */
    try { if (root.BohemiaCamp && root.BohemiaCamp.did && /^civilian_contract_(done|poor)$/.test(act)) root.BohemiaCamp.did('job', job.id, job.plays || null); } catch (e) {}   /* STAFF 3 (rule 499): a job done, for the followers' ways in (the negotiator's fifteen, the quartermaster's five caravans) */
  }
  /* the acts on their way to the towns' bars, taken by the next town that opens (the map's loopPostOpen) */
  function settledTake() { var q = settledQ(); if (!q.length) return undefined; try { localStorage.removeItem(SETKEY); } catch (e) {} return q.map(function (c) { return { place: c.place, act: c.act }; }); }
  /* the place's bar as the town keeps it, with what is still on its way to it */
  function standing(place) {
    var start = (REL && REL.start && REL.start.value) || 50, v = start;
    try { var r = JSON.parse(localStorage.getItem(RELKEY) || 'null'); if (r && r.bars && typeof r.bars[place] === 'number') v = r.bars[place]; } catch (e) {}
    settledQ().forEach(function (c) { if (c.place === place) v = Math.max(0, Math.min(100, v + relVal(c.act))); });
    return Math.round(v * 100) / 100;
  }
  function bandWord(v) {
    var B = (REL && REL.bands && REL.bands.value) || [{ id: 'hostile', lo: 0, hi: 9 }, { id: 'threatening', lo: 10, hi: 19 }, { id: 'unfriendly', lo: 20, hi: 29 }, { id: 'cold', lo: 30, hi: 39 },
      { id: 'neutral', lo: 40, hi: 59 }, { id: 'open', lo: 60, hi: 69 }, { id: 'friendly', lo: 70, hi: 79 }, { id: 'very_friendly', lo: 80, hi: 89 }, { id: 'allied', lo: 90, hi: 100 }];
    for (var i = 0; i < B.length; i++) if (v >= B[i].lo && v <= B[i].hi + 0.999) return B[i].id.replace(/_/g, ' ');
    return v < 0 ? B[0].id : B[B.length - 1].id;
  }
  function heldJob(id) { var j = null; try { (LOOP.held || []).forEach(function (h) { if (h.id === id) j = h; }); } catch (e) {} return j; }
  function dropCost(id) {
    var job = heldJob(id); if (!job) return null;
    var place = String(job.from || ''), before = standing(place), d = relVal('cancel_contract'), after = Math.max(0, Math.min(100, before + d));
    return { id: id, title: job.title, place: place, act: 'cancel_contract', delta: d, before: before, after: after, band: bandWord(before), bandAfter: bandWord(after), pay: job.pay };
  }
  function drop(id) {
    var job = heldJob(id); if (!job) return { ok: false, why: 'none' };
    if (LOOP.fighting === id) return { ok: false, why: 'fighting' };   /* Battle Brothers: not in the middle of its own fight */
    var c = dropCost(id);
    settle(job, 'cancel_contract');
    finish(job);
    job.result = { dropped: true, at: day() };
    window.__JOB_DROPPED = (window.__JOB_DROPPED || []).concat([{ id: id, place: c.place, before: c.before, after: c.after }]).slice(-20);
    var line = 'Dropped: ' + job.title + '. Nobody pays, and ' + String(c.place).toUpperCase() + ' thinks less of you: ' + Math.round(c.before) + ' to ' + Math.round(c.after) +
      (c.band !== c.bandAfter ? ', ' + c.band + ' to ' + c.bandAfter : ', ' + c.bandAfter) + '.';   /* draft:true */
    sayLine(line);
    save('contract:dropped');
    try { render(); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('bohemia-job-dropped', { detail: c })); } catch (e) {}
    return { ok: true, cost: c, line: line };
  }
  /* ======================= THE ROSTER THE ENEMY IS SIZED TO (WORLD [the PC playtest: the jobs' part] (3), rule 164 item 26) =======================
     PAOLO 10/24 on his PC: 'Battle Brothers matches you with opponents by the amount of people on your roster... if I fill up
     my roster, the opponents go up too.' THE LIBRARY (GROK_111; bb_all/0828_Game Mechanics.txt:105-111): a contract scales with
     the ROSTER, the 12 strongest brothers (14 for the militia and the manhunters), each 10 + 2 a level past 1, gear not counted;
     roaming parties only slightly; a camp already on the map not at all. The map's party math (__A_FEW_NOT_TWELVE__, RUN 10/5)
     had those numbers right and read the ORIGIN's men alone (LOOP.start.company): MEASURED, a crew of three that hired nine
     more still met a job sized for three. NOW the roster is every man he has, the way the fight's door finds them (the alpha's
     __WHO_YOU_HIRE_FIGHTS__): the crew screen's line (bohemia.company.v1), its bench (the laid-up still count: Battle Brothers
     counts the whole roster, reserves and wounded too), the men it knows and keeps off the line, and every hire it has not seen
     yet; less the dead (bohemia.fight.after.v1) and the men who walked when the bill went unpaid. A man with no stated level is
     a recruit, level 1. */
  function rosterMen() {
    var ls = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
    var st = {}; try { st = LOOP.start || {}; } catch (e) {}
    var co = ls('bohemia.company.v1', null), line = ls('bohemia.company.line.v1', null), hired = ls('bohemia.hired.v1', []), walked = ls('bohemia.walked.v1', []);
    if (!Array.isArray(hired)) hired = []; if (!Array.isArray(walked)) walked = [];
    var dead = {}; try { (ls('bohemia.fight.after.v1', []) || []).forEach(function (f) { (f && f.rows || []).forEach(function (r) { if (r && r.dead && !r.main && r.name) dead[r.name] = 1; }); }); } catch (e) {}
    var gone = {}; walked.forEach(function (w) { if (w && w.name && w.dismissed) gone[w.name] = 1; });   /* rule 295: only a man he let go */
    /* WORLD [the roster scales the enemy], EYES line 79 (BUILD 10/25x): after three of twelve died and four were laid up it still
       sized to 13 with six able (a wipe), and the rescue sized to the men the enemy had taken and sent eight at YOU alone. The size
       is the men who can stand in a fight today: never the dead (the fight's rows and the crew screen's own), never the taken
       (bohemia.taken.v1, they are with the crew that beat him). AMENDED 10/26 (CAMP, rule 234: 'they're still active'): a man
       struck down counts, at one hitpoint he is still in the fights; nobody is laid up any more */
    try { (typeof crewDead === 'function' ? crewDead() : []).forEach(function (n) { dead[n] = 1; }); } catch (e) {}
    try { (typeof crewTaken === 'function' ? crewTaken() : []).forEach(function (n) { gone[n] = 1; }); } catch (e) {}
    var same = !(line && line.origin && st.origin && line.origin !== st.origin);
    var men = [], seen = {}, from = 'origin';
    var add = function (m, why) { if (!m) return; var nm = m.name ? String(m.name) : null;
      if (nm && (seen[nm] || dead[nm] || gone[nm])) return; if (nm) seen[nm] = 1;
      men.push({ name: nm, level: Math.max(1, (m.level | 0) || 1), why: why }); };
    var levelOf = {}; hired.forEach(function (h) { if (h && h.name) levelOf[h.name] = h.level; });
    if (Array.isArray(co) && co.length && same) {
      from = 'crew screen';
      co.forEach(function (m) { add(m, 'line'); });
      if (line && Array.isArray(line.bench)) line.bench.forEach(function (b) { if (b && b.man) add(b.man, 'bench'); });   /* rule 234: an old save's benched man counts the day it loads */
      if (line && Array.isArray(line.known)) line.known.forEach(function (nm) { if (nm && !seen[nm]) add({ name: nm, level: levelOf[nm] }, 'reserve'); });
    } else {
      /* no crew screen yet: the origin's men, the walked from the back (the bill's own order: hires first, then the company) */
      var oc = (st.company || []).slice(), coGone = walked.filter(function (w) { return w && !w.hired; }).length;
      if (!oc.length) oc = [{}, {}, {}];   /* no picks yet: Battle Brothers' own three */
      /* __THE_DEAD_STAY_DEAD__ (CAMP [eyes: the dead stand up], 10/26): MEASURED, the count below cut the origin's men from the back,
         so after the second man of three died the roster kept HIM and dropped the third, alive. The origin's men are named the
         fight's own way (engine/bohemia_condition.js named, their first place), and a named man who is dead, taken or walked is
         taken out by NAME; the count from the back is left only for men with no name */
      try { if (window.BohemiaCondition) oc = BohemiaCondition.named(oc); } catch (e) {}
      if (oc.slice(1).some(function (m) { return m && m.name; })) {
        var ocNames = oc.map(function (m) { return m && m.name ? String(m.name) : null; }), mine = [];
        oc.forEach(function (m, i) { if (!m) return; var nm = m.name ? String(m.name) : null;
          if (i > 0 && nm && (dead[nm] || gone[nm] || (window.BohemiaCondition && BohemiaCondition.isDead(nm)))) return;
          if (nm && seen[nm]) return; if (nm) seen[nm] = 1;
          mine.push({ name: i === 0 ? (nm || null) : nm, level: Math.max(1, (m.level | 0) || 1), why: 'origin' }); });
        /* a man who walked with no name the list knows: the bill's own order, from the back, never YOU */
        var unnamed = walked.filter(function (w) { return w && !w.hired && !(w.name && ocNames.indexOf(String(w.name)) >= 0); }).length;
        while (unnamed-- > 0 && mine.length > 1) mine.pop();
        mine.forEach(function (x) { men.push(x); });
        oc = [];
      }
      /* the origin's men have no names to strike: the map's own count (crewCount: less the walked, the taken and the dead) says how many stand */
      var keepO = oc.length - coGone; try { if (typeof crewCount === 'function') keepO = Math.min(keepO, crewCount() - hired.filter(function (h) { return h && h.name && !dead[h.name] && !gone[h.name]; }).length); } catch (e) {}
      if (oc.length) oc.slice(0, Math.max(1, keepO)).forEach(function (m) { men.push({ name: m && m.name || null, level: Math.max(1, (m && m.level | 0) || 1), why: 'origin' }); });
    }
    hired.forEach(function (h) { if (h && h.name && !seen[h.name]) add(h, 'hired'); });
    return { men: men, from: from };
  }
  /* JOBS 2 11/27 __THE_COMPANY_HAS_ONE_STRENGTH__ (rule 491(e), Paolo 11/27: 'I'm tired of the enemies not having enough of their own...
     the jobs not scaling with my team power level'; 'I know Battle Brothers has a power level stat system'). Battle Brothers' roster
     strength is the 12 strongest men at 10 + 2 a level past one (14 for the militia and the manhunters; reference/library/grok/wiki
     bb_all/0828_Game Mechanics.txt; GROK_60: 'Gear does not count'). Ours is the same number with each man's KIT in it (rule 491(e):
     'one number from every man's level and kit'): his head and body armour together (records/target/bb/armor.json durability) at
     party_math.json roster_strength.kit_per_armour a point. MEASURED BEFORE: the map's partyRosterStrength counted levels only, so a
     company that bought its men good armour met forces sized and dressed for rags. One number, read by the map's party math (the
     forces' size and dress, BESTIARY 3's), the danger reader's plans, and anyone who asks (BohemiaJobKinds.strength()). */
  var ARMOUR = null;
  (function armourLoad() { try { if (!root.fetch) return; root.fetch('../records/target/bb/armor.json').then(function (r) { return r.json(); }).then(function (a) {
    var m = {}; ['head', 'body'].forEach(function (k) { (a[k] || []).forEach(function (row) { if (row && row.id) m[row.id] = +row.durability || 0; }); }); ARMOUR = m; }).catch(function () {}); } catch (e) {} })();
  function armourOf(id) { return (ARMOUR && id && ARMOUR[id]) || 0; }
  function companyStrength() {
    var R = null; try { R = typeof partyV === 'function' ? partyV('roster_strength') : null; } catch (e) {}
    R = R || { per_man: 10, per_level: 2, strongest: 12, strongest_wide: 14, wide_origins: ['watch', 'debt'], kit_per_armour: 0 };
    var st = {}; try { st = LOOP.start || {}; } catch (e) {}
    var gear = {}; try { (JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []).forEach(function (m) { if (m && m.name) gear[m.name] = m.gear || {}; }); } catch (e) {}
    try { (st.company || []).forEach(function (m) { if (m && m.name && !gear[m.name] && m.gear) gear[m.name] = m.gear; }); } catch (e) {}
    var men = rosterMen().men.map(function (m) { var g = gear[m.name] || {}, a = armourOf(g.head) + armourOf(g.body), kit = a * (+R.kit_per_armour || 0);
      return { name: m.name, level: m.level, armour: a, kit: +kit.toFixed(2), s: R.per_man + R.per_level * (m.level - 1) + kit }; });
    if (!men.length) men = [1, 1, 1].map(function () { return { name: null, level: 1, armour: 0, kit: 0, s: R.per_man }; });
    men.sort(function (a, b) { return b.s - a.s; });
    var top = (R.wide_origins || []).indexOf(st.origin) >= 0 ? R.strongest_wide : R.strongest, use = men.slice(0, top);
    var out = { strength: +use.reduce(function (t, m) { return t + m.s; }, 0).toFixed(1), levels: use.reduce(function (t, m) { return t + R.per_man + R.per_level * (m.level - 1); }, 0),
      kit: +use.reduce(function (t, m) { return t + m.kit; }, 0).toFixed(1), men: men.length, counted: use.length, armourRead: !!ARMOUR };
    root.__COMPANY_STRENGTH = out; return out;
  }
  /* THE ROSTER, SAID (WORLD [the roster scales the enemy], rule 179; rule 164 item 26, Paolo 10/24: 'Battle Brothers matches you with
     opponents by the amount of people on your roster... if I fill up my roster, the opponents go up too'). The math was built
     (fce1fc7a: 3 men to 12, a two-skull job 3 to 10) and EYES could not see it in the game (records/BOHEMIA_EYES_EVERY_ASK_CHECKED_
     ON_THE_LIVE_DEMO_10_25_26.md, line 79): nothing anywhere said the enemy came heavier BECAUSE his company is big; a fight just had
     more men in it. Battle Brothers says it in the contract's skulls and the party's size; ours says it in words where he decides:
     the meet card before every fight ('SIZED TO YOUR 12 MEN. WITH 3 YOU WOULD MEET 4.') and the job when he takes it. The number is
     the map's own party math run twice, his roster and Battle Brothers' three recruits (10 strength a man), so it is never a guess.
     Said only when his roster changed the count. Words draft:true. */
  function rosterWhy(party, n) {
    if (!party || !party.kind || typeof partyMath !== 'function') return null;
    var R = null; try { R = partyV('roster_strength'); } catch (e) {}
    var s3 = 3 * ((R && R.per_man) || 10);
    if (!(party.strength > s3)) return null;
    var c = party.ctx || {}, now = partyMath(party.kind, c), three = partyMath(party.kind, { skulls: c.skulls, x: c.x, y: c.y, strength: s3 });
    n = (n | 0) || party.count | 0;
    var m = Math.max(1, Math.round(n * three.count / Math.max(1, now.count)));
    if (m >= n) return null;
    var men = 0; try { men = rosterMen().men.length; } catch (e) {}
    if (men <= 3) return null;
    return { men: men, n: n, three: m, strength: party.strength, line: 'SIZED TO YOUR ' + men + ' MEN. WITH 3 YOU WOULD MEET ' + m + '.' };   /* draft:true */
  }
  /* the job, when he takes it: a job whose work is a fight with its crew (today's crew job, a camp, a stand) says how many and why */
  function rosterSays(job) {
    if (!job || !job.party) return '';
    var plays = job.plays || 'clear-crew'; if (['clear-crew', 'clear-camp', 'hold-defend'].indexOf(plays) < 0) return '';
    var n = (plays === 'clear-camp' && job.camp && job.camp.men) ? job.camp.men : (job.crew | 0) || job.party.count;
    var w = rosterWhy(job.party, n); if (!w) return '';
    root.__ROSTER_SAID = { id: job.id, n: n, men: w.men, three: w.three };
    return 'They will be about ' + n + ', sized to your ' + w.men + ' men. With 3 you would meet ' + w.three + '.';   /* draft:true */
  }
  function rosterLevels() { var r = rosterMen(); window.__ROSTER = { n: r.men.length, from: r.from, levels: r.men.map(function (m) { return m.level; }) }; return window.__ROSTER.levels; }

  /* A LAND'S NAME SAYS WHAT IT IS (WORLD [eyes: a place that is nothing], EYES round 2) is RETIRED by WORLD 28 12/6, VAMILY rule 545(c):
     'nothing on the map is a tap target unless the tap does something real for him'; a tap on FRENCHMAN MOUNTAIN that only said its
     name and swallowed the walk was a tap that did nothing. The name is drawn on the land, not a target: a finger there is on the
     ground and walks (slices/bohemia_map_finger.js). */

  /* ---------- THE FIGHTS A JOB BRINGS (WORLD [the job tells the truth, in blood], rule 208(a)): its sure fights as the yes would
     make them (plan() is make() on a copy), each twist that is a fight at the kind's own rate (never the rolled twist: the stars
     say the chance, they do not spoil the surprise), and the road's: the trip's hours at the map's measured rate of a crew that
     comes for him (records/target/bb/job_danger.json road_per_hour). A held job lists what is left of it. Each is
     { what, why, p, n, faction, at, road }; slices/bohemia_job_danger.js rolls and plays them. ---------- */
  function twistP(k, id) { var T = (k && k.twists) || []; if (!T.length) return 0; return (k.twist_rate || 0) * T.filter(function (t) { return t === id; }).length / T.length; }
  function fightsOf(job, opt) {
    opt = opt || {};
    if (!job) return null;
    var k = K(job.plays) || {}, out = [], jm = function () { var n = 3; try { n = partyMath('job', { skulls: job.skulls }).count; } catch (e) {} return n; };
    var add = function (p, what, n, faction, at, why, ground) { if (p > 0 && n > 0) { var fo = foeOf(job, faction || 'brigands', ground || at || job.target);
      out.push({ what: what, why: why || ('contract:' + job.id + ':' + what), p: Math.min(1, p), n: Math.max(1, (what === 'pack' ? n : costed(n, fo)) | 0), faction: fo, at: at || job.target || null, ground: ground || null }); } };   /* JOBS 11/21 __THE_ONES_WHO_MOVED_IT__: ground, where the crowd is from when it is not where the fight comes */   /* __THE_CONTRACT_IS_THE_BUDGET__: one count, the fight's and the stars' */
    var held = !opt.offer, sk = clamp(job.skulls | 0 || 1, 1, 3);
    if (k.legs) (job.legs || k.legs).forEach(function (L, i, LL) { if (!L.fight || L.done) return; var n = L.fight.left || (L.fight.n === 'party' || !L.fight.n ? legShare(jm(), L.fight) : L.fight.n), n0 = out.length; add(L.talk ? 0.5 : 1, 'leg' + i, n, L.fight.foe || 'brigands', L.x != null ? L : job.target);
      if (out.length > n0 && (L.dark || (L.wait && i > 0 && LL[0].dark))) out[out.length - 1].dark = true;
      if (out.length > n0) out[out.length - 1].go = legGo(LL, L); });   /* JOBS 11/20 __THE_CARD_READS_THE_NIGHT__: a fight that comes in the dark is read at night; STAFF 7: the leg's where (the camp book's) */   /* CONTENT 11/2: LEGS */
    else switch (job.plays) {
      case 'haul-caravan': {
        var rn = Math.max(2, shareOf(jm(), job.raids || (job.ambush || []).length) + ((k.ambush_extra | 0) || 0));   /* JOBS 11/10: as the raid will be */
        if (job.raid) add(1, 'raid', job.raid.n, k.ambush_foe, job.raid);
        (job.ambush || []).forEach(function () { add(1, 'raid', rn, k.ambush_foe, job.target); });
        if (!job.twistDone) add(held ? (job.twist === 'T18' ? 1 : 0) : twistP(k, 'T18'), 'gate', job.holders ? job.holders.n : jm(), 'brigands', job.holders || job.target);
        break; }
      case 'find-place':
        if (job.stage === 'look' && !job.twistDone) add(held ? (job.twist === 'T22' ? 1 : 0) : twistP(k, 'T22'), 'ambush', job.holders ? job.holders.n : jm(), 'brigands', job.holders || job.ring, null, job.holders ? null : job.spot);   /* JOBS 11/21: the ones holding a place are at the place (holdBy at job.spot), never the ring's middle */
        break;
      case 'find-person':
        if (job.stage === 'look' && job.guarded && !job.guardsDone) add(1, 'guards', job.holders ? job.holders.n : jm(), 'brigands', job.holders || job.ring, null, job.holders ? null : job.spot);   /* JOBS 11/21: measured on the demo sideways, qd-ar10's card read 3 house men at the ring's middle and 4 kids came at the farm, the district beside it */
        break;
      case 'hunt-kind': {
        var left = Math.max(0, (job.need | 0) - (job.got | 0)), packs = (job.packs || []).slice(), i = 0, last = packs[packs.length - 1];
        while (left > 0 && i < 12) { var pk = packs[i] || last; if (!pk) break; add(1, 'pack', pk.n, pk.faction || job.foe || k.foe || 'beasts', pk); if (packs[i] && pk.band) out[out.length - 1].band = pk.band.slice(); left -= Math.max(1, pk.n | 0); i++; }   /* JOBS 5 __ONE_TRUE_COUNT__: the pack's own band, read as it is (the danger reader rolls none) */
        break; }
      case 'clear-camp':
        if (job.stage === 'camp' && job.camp) add(1, 'camp', job.camp.men, job.foe, job.camp);
        break;
      case 'carry':
        if (job.thief) add(1, 'thief', job.thief.n, 'brigands', job.thief);
        else if (job.stage === 'carry') add(held ? (job.thiefAt > 0 ? 1 : 0) : twistP(k, 'stolen'), 'thief', Math.max(2, jm() - 1), 'brigands', job.target);
        if (job.stage === 'lair' && job.lair) add(1, 'lair', job.lair.n, 'brigands', job.lair);
        break;
      case 'hold-defend': {
        var nw = job.waves | 0 || (k.waves_by_skulls || [1, 2, 3])[sk - 1], n0 = shareOf(jm(), nw);   /* JOBS 11/10: as the waves will be */
        for (var w = (job.wave | 0) + 1; w <= nw; w++) add(1, 'wave', Math.max(2, n0 + (w > 1 ? 1 : 0) - (w === 1 && nw > 1 ? 1 : 0)), job.foe, job.target);
        break; }
      case 'recover-return':
        if (job.stage === 'get' && job.guards > 0) {
          /* __THE_ONES_WHO_MOVED_IT__ (JOBS 11/21, rule 461; the handoff's [a job that changes after the yes]): 'they moved it' (the R1
             twist) carries the thing on two to four blocks, and the ones holding it carry it: they are the same crowd, from the same
             ground. MEASURED (the alpha sideways): qd-ap01's card read 2 water people at the pump station, the thing moved onto the
             freeway and 4 brigand thugs came (the new spot's ground). The fight rolls on the ground they took it from (ground), and a
             held job's card reads the fight where it comes (the moved spot, the trip's own tracks leg, never the board's: the board
             does not spoil the twist) */
          var gAt = job.spot, gGround = job.ground || null;
          if (held && job.twist === 'moved' && !job.twistDone) { var s2m = null; try { s2m = movedSpot(job); } catch (e) { s2m = null; } if (s2m) { gGround = { x: job.spot.x, y: job.spot.y }; gAt = { x: s2m[0], y: s2m[1] }; } }
          add(1, 'guards', job.guards, job.foe, gAt, null, gGround);
        }
        break;
      case 'patrol': {
        /* JOBS 11/21 (A JOB THAT CHANGES AFTER THE YES): each band is the share of the bands the contract had, read at the post it comes
           after (its ground; the band itself stands ahead on the road): the card read band one at the first post and the fight rolled
           the road where the band stood. A band due (the post walked, the band not yet on the road) stays on the card */
        var bsh = shareOf(jm(), job.bandsOf || job.bands), left = (job.posts || []).filter(function (q) { return !q.done; });
        if (job.band) add(1, 'band', job.band.n, 'brigands', job.band, null, job.band.ground || null);
        else if (job.bandDue && job.bandPost) add(1, 'band', bsh, 'brigands', job.bandPost);
        for (var b = 0; b < (job.bands | 0); b++) add(1, 'band', bsh, 'brigands', left[b] || (job.posts || [])[b] || job.target);   /* JOBS 11/10: as the bands will be */
        break; }
      default:   /* today's crew job: the map's loop hands it 'contract:<id>' */
        if (job.target) add(1, 'crew', jm(), 'brigands', job.target, 'contract:' + job.id);
    }
    /* THE ROAD: the trip's hours (the walk to the town from the phone, the job's own legs, and back), at the measured rate */
    var mins = 0;
    try {
      if (opt.offer && opt.place) { var T = trip(opt.offer, opt.place); if (T) { mins += T.toTown ? T.toTown.mins : 0; var J = T.job;   /* rule 222(c): the roads both ways when he must come back */
        if (J) mins += J.exact ? (J.total != null ? J.total : J.mins) : ((J.totalLo != null ? J.totalLo : J.minsLo) + (J.totalHi != null ? J.totalHi : J.minsHi)) / 2; } }
      else { var pts = whereTo(job), sx = city.x, sy = city.y; for (var q = 0; q < pts.length; q++) { var L = legOf(sx, sy, pts[q].x, pts[q].y, 1); if (L) mins += L.mins; sx = pts[q].x; sy = pts[q].y; }
        if (BACK[job.plays] || job.stage === 'back') { var Lb = legOf(sx, sy, job.fromAt ? job.fromAt.x : sx, job.fromAt ? job.fromAt.y : sy, 1); if (Lb) mins += Lb.mins; } }
    } catch (e) {}
    var rate = (root.BohemiaJobDanger && BohemiaJobDanger.cfg) ? +BohemiaJobDanger.cfg().road_per_hour || 0 : 0;
    if (mins > 0 && rate > 0) {
      var at = job.target || job.fromAt || { x: city.x, y: city.y }, rn2 = 3;
      try { rn2 = partyMath('roaming', { x: at.x, y: at.y }).count; } catch (e) {}
      out.push({ what: 'road', why: 'road:' + job.id, p: 1 - Math.exp(-rate * mins / 60), n: rn2, faction: 'brigands', at: at, road: true, hours: mins / 60 });
    }
    return out;
  }

  /* __THE_PLACE_IN_THE_DARK_ON_A_BEAT__ (WORLD 14, 11/11, row 593; gate THE PLACE IN THE DARK D4b/D4c): the dark opened over a job's
     places only inside the job layer's own draw, and the farthest stop paints the region instead of the valley's layers, so a job that
     came onto the phone while he looked at the whole map (PRIMM, 117 blocks off) stayed under the fog with no name. Now the same opening
     runs FIRST in every map draw (before the towns are drawn: from the job layer it opened a town after the towns were drawn, so
     that frame named it and did not draw it, the gate's 'Remnants NOT DRAWN named'), and on its own beat, once a second, at any
     zoom, for a board that changed while nothing drew; the map draws again only when something came out of the dark. */
  function wrapRender() {
    var R0 = root.render; if (typeof R0 !== 'function' || R0.__litTheDark) return;
    var R1 = function () { try { if (DATA) lightTheDark(); } catch (e) {} return R0.apply(this, arguments); };
    R1.__litTheDark = true; root.render = R1;
  }
  try { root.setInterval(function () { try { wrapRender(); if (DATA && lightTheDark() && typeof root.render === 'function') root.render(); } catch (e) {} }, 1000); } catch (e) {}
  root.BohemiaJobKinds = { load: load, set: set, ready: function () { return !!DATA; }, data: function () { return DATA; }, fightsOf: fightsOf,
    kindOf: kindOf, beastsOf: beastsOf, word: word, built: built, owns: owns, make: make, arrived: arrived, step: step, fightEnd: fightEnd,
    here: here, pace: pace, status: status, tap: tap, draw: draw, plural: plural, flash: flash, short: short, shortNow: shortNow, goodOf: goodOf, strength: companyStrength, hits: function () { return HITS.slice(); }, plates: function () { return MINE.slice(); },
    roster: rosterMen, rosterLevels: rosterLevels, names: names, nextOf: nextOf, realPlace: realPlace, trip: trip, asks: asks, asksCard: asksCard, says: says, tripCard: tripCard, tripLine: tripLine, warm: warm, plan: plan, comesBack: comesBack, payMarkHTML: payMarkHTML, payMark: markOf, walkRoute: walkRoute, walkGo: walkGo, walkOf: walkOf, timeWords: timeWords, shortTime: shortTime, rosterWhy: rosterWhy, rosterSays: rosterSays, phonePlaces: phonePlaces, placesNamed: placesNamed, lightTheDark: lightTheDark,
    drop: drop, dropCost: dropCost, standing: standing, settledTake: settledTake, settledPeek: settledQ, settleJob: settle, hear: hear,
    letGo: PACK_LETS_GO, beastPic: function (look) { return { im: beastImg(look), m: beastMeta(look) }; } };   /* WORLD 11: the pack's hold for the gate; a beast's own sheet for the kill on the map (slices/bohemia_carcass.js, WORLD 12) */
  load();
  /* BEASTS 2 11/3: the ground under a job is read through the danger engine; ask for it as soon as the map is up, so the first
     job made already knows its ground (measured: asked only at the first job, every job made in that tick fell to the default) */
  (function kick(n) { if (!jdb() && n < 40) setTimeout(function () { kick(n + 1); }, 1500); })(0);
})(typeof window !== 'undefined' ? window : this);
