/* THE BOARD'S PEOPLE (RUN TWO [the board's quests are people], 10/18/26).
   His 10/17 ANYTHING ELSE: 'no more cards with quests, make an actual quest'. Who stands at a place's board is drawn
   from QUESTS' act-one shelf (records/target/BOHEMIA_BOARD_SHELF.json, baked from questbook/designs/act1 by
   tools/bohemia_run2_board_shelf.py): a person with a face who says the job in two sentences, the pay in the second.
   ONE PICK, TWO READERS: the settlement's board (slices/BOHEMIA_SETTLEMENT_SCREEN.html) and the phone's list
   (slices/bohemia_phone_board.js) both call pick(), so the phone never lists a job the place does not offer.
   THE PICK (QUESTS QR-O and QR-S, read, never asked): a camp shows 1, a town 2, a fortress 3; a RAIDED place keeps one,
   and it is the crew that hit it ({crew}, from FACTIONS' raid ledger); a SICK place asks for medicine first, a MARKET
   DAY puts a haul up first; the rest are the place's tier, shuffled by the place's name and the map's day, a new board
   every refresh_days (3, QR-O's draft; TUNING owns it). A job already held is skipped and the next one stands up.
   A BOARD IS NEVER EMPTY (PLUMBER 3, rule 335): the day's floor and the done list thin it, the last job always stands.
     BohemiaBoardShelf.load(url, cb)   fetch the shelf once (default ../records/target/BOHEMIA_BOARD_SHELF.json)
     BohemiaBoardShelf.ready()         the shelf is in
     BohemiaBoardShelf.pick(place, day, opt)  place {name, tier}; opt {traits:[ids], held:[ids], done:[ids, oldest first], crew:'the Cartel'}
                                       -> offers shaped like the settlement's OFFERS, or null before the shelf is in */
(function (root) {
  'use strict';
  var SHELF = null, LOADING = false, WAIT = [];
  function seedOf(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var x = seed >>> 0 || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; }
  function shuffled(list, R) { var a = list.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function set(doc) { SHELF = doc && Array.isArray(doc.offers) ? doc : null; var w = WAIT; WAIT = []; w.forEach(function (f) { try { f(SHELF); } catch (e) {} }); }
  /* *** JOBS 3 12/1 __THE_ROUND_OF_THE_TOWNS__ (VAMILY rule 504 (a) and (d); Paolo 12/1: 'make it clear to the player that it takes
     a certain amount of time for quests to recharge' and 'in our game the jobs just refill, unlimited, automatically; in Battle
     Brothers there's 2 or 3 jobs max before you can't get any more jobs, or I guess you could camp there for like 3 days').
     MEASURED BEFORE: every board in the valley turned on one morning every refresh_days (floor(day / 3)), and a job he took was
     replaced at once by the town's next (the draft filled the board back to its count), so a town never ran out. NOW, read from the
     towns' one clock (WORLD 19's engine/bohemia_town_clock.js, its jobs section; records/target/bb/town_clock.json jobs): (1) each
     town's board turns on its own morning (its phase), so the valley has a round; (2) every job he takes from a town leaves its place
     on that board EMPTY until the town's cooldown is up (Battle Brothers' settlement_faction.nut: 5, 4, 3 days by size), one place at
     a time, so a town's jobs run out and come back on a clock the screen can say; rule 335's 'never empty' still holds for what the
     floor keeps back, never for what he took (rule 504(d) is newer). No clock: the boards deal as they did. *** */
  function clockTC() { try { var C = root.BohemiaTownClock || (root.parent && root.parent !== root && root.parent.BohemiaTownClock) || null; return C && C.jobsWin && C.shut ? C : null; } catch (e) { return null; } }
  function winOf(name, day) { var d = (SHELF && SHELF.refresh_days) || 3, TC = clockTC(); return TC && TC.jobsWin ? TC.jobsWin(String(name), day || 0, d) : Math.floor((day || 0) / d); }
  function nowFor(day, opt) { if (opt && typeof opt.now === 'number') return opt.now; var TC = clockTC(), n = TC && TC.now ? TC.now() : null;
    return (n != null && Math.floor(n / 1440) === (day | 0)) ? n : (day | 0) * 1440; }
  /* JOBS NINE 12/6 __ABOUT_TWENTY_PERCENT_MORE_JOBS__ (VAMILY rule 561, Paolo 12/6: 'a little too hard to get jobs... I appreciate the
     tiering... increase the feel of it by like 20%'): a tier's count in the shelf (counts) may carry a share past its whole (1.2: one job,
     and a second on one of five of the town's turns), rolled by the place and its own turn, so a board keeps its size all its turn and
     the tiering stands (camp, town, big house); the town's clock brings a taken job back a fifth sooner (town_clock.json jobs).
     records/BOHEMIA_JOBS_NINE_MORE_JOBS_AND_THE_PAY_IS_THE_DANGER_12_6_26.md; tools/bohemia_jobs9_more_jobs.js */
  function countOf(tier, name, day) { var C = (SHELF && SHELF.counts) || {}, c = +C[tier || 'camp'] || 1, w = Math.floor(c), f = c - w;
    if (f > 0.0001 && name != null && rng(seedOf(String(name) + ':more:' + winOf(name, day)))() < f) w++;
    return Math.max(1, Math.min(w, C.max || 4)); }
  function shutOf(name, tier, day, opt) { var TC = clockTC(); if (!TC || !TC.shut) return 0; try { return TC.shut(String(name), tier || 'camp', nowFor(day, opt)).n | 0; } catch (e) { return 0; } }
  function load(url, cb) {
    if (cb) { if (SHELF) cb(SHELF); else WAIT.push(cb); }
    if (SHELF || LOADING || typeof fetch === 'undefined') return;
    LOADING = true;
    fetch(url || '../records/target/BOHEMIA_BOARD_SHELF.json').then(function (r) { return r.json(); })
      .then(withMore).then(set).catch(function () { LOADING = false; });
  }
  /* WORLD [every job kind] (rule 153(b), 10/24): the people the job kinds' file adds for a kind no act-one design carries (a
     PATROL), appended to the shelf the same way a modder adds a row; a shelf without that file is the shelf as it was */
  function withMore(doc) {
    if (!doc || !Array.isArray(doc.offers)) return doc;
    var CRP = fetch('../records/target/bb/crises.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });   /* CRISIS ONE: asked at once, beside the rest, so it adds no wait to the board */
    return fetch('../records/target/BOHEMIA_JOB_KINDS.json').then(function (r) { return r.json(); }).then(function (k) {
      var more = (k && k.board_people && k.board_people.rows) || [], have = {};
      doc.offers.forEach(function (o) { have[o.id] = 1; });
      more.forEach(function (o) { if (o && o.id && !have[o.id] && /\{pay\}/.test(o.says || '')) doc.offers.push(o); });
      return doc; }).catch(function () { return doc; })
      /* FACTIONS TWO 12/6 __THE_LEADERS_TALK__ (rule 527(b)): a betrayal starts a job: the leaders' web's offers (records/target/bb/leaders.json
         jobs.rows, when 'betrayed', each a kind the map plays), posted on the betrayed town's board against the town that broke its word */
      .then(function (d) { return fetch('../records/target/bb/leaders.json').then(function (r) { return r.json(); }).then(function (L) { var have2 = {};
        if (d && Array.isArray(d.offers)) { d.offers.forEach(function (o) { have2[o.id] = 1; }); ((L && L.jobs && L.jobs.rows) || []).forEach(function (o) { if (o && o.id && !have2[o.id] && /\{pay\}/.test(o.says || '')) d.offers.push(o); }); }
        return d; }).catch(function () { return d; }); })
      /* CRISIS ONE 12/12 (rule 612): the late-game crisis's work (records/target/bb/crises.json board.rows[].offer, each 'when' a crisis trait),
         appended the same way, so the map, the town's screen and the phone deal it from one list; it posts only while the crisis puts its trait on a town */
      .then(function (d) { return CRP.then(function (C) { var have3 = {};
        if (d && Array.isArray(d.offers)) { d.offers.forEach(function (o) { have3[o.id] = 1; }); ((C && C.board && C.board.rows) || []).forEach(function (w) { var o = w && w.offer; if (o && o.id && !have3[o.id] && /\{pay\}/.test(o.says || '')) d.offers.push(JSON.parse(JSON.stringify(o))); }); }
        return d; }).catch(function () { return d; }); })
      .then(function (d) { return fetch('../records/target/bb/job_clout.json').then(function (r) { return r.json(); }).then(function (c) { if (d && c && c.needs && c.needs.value) d.clout_needs = c.needs.value; if (d && c && c.kinds && c.kinds.value) d.clout_kinds = c.kinds.value; if (d && c && c.beasts && c.beasts.value) d.clout_beasts = c.beasts.value; if (d && c && c.big_houses && c.big_houses.value) d.clout_big = c.big_houses.value; if (d && c && c.words) d.clout_words = c.words; return d; }).catch(function () { return d; }); });   /* __THE_BIG_WORK_WAITS_FOR_A_NAME__ */
  }
  /* WORLD __THE_BOARD_GROWS_WITH_THE_DAYS__ (rule 255, 10/26): a place posts only what its day lets it post for the crew he has
     (WORLD's slices/bohemia_job_danger.js fits(): no job under the day's floor, at most the day's share of red ones); the reader
     lives in the map's frame, so a board in a place's screen asks the map's. No reader: the board deals as it always did */
  /* JOBS 11/17 (rule 453 (1), __THE_TOWN_REMEMBERS__): what a town offers by how it feels about him (BohemiaJobPay.board: the bar, the
     wiki's access, relations.json board): its top skulls, its count at Hostile, one more from Friendly up; no reader, no change */
  function trust(name, day) { try { var P = root.BohemiaJobPay || (root.parent && root.parent !== root && root.parent.BohemiaJobPay); return P && P.board ? P.board(name, day) : null; } catch (e) { return null; } }
  function trusted(o, T) { return !T || ((o.skulls | 0) || 1) <= T.maxSkulls; }
  function sized(n, T, C) { if (!T) return n; if (T.cap != null) return Math.min(n, T.cap); return Math.min(n + (T.more | 0), C.max || 4); }
  /* __THE_BIG_WORK_WAITS_FOR_A_NAME__ (JOBS 11/18, rule 453): Battle Brothers' 'the more difficult Contracts people will entrust you'
     with Renown, and its fortified towns' work behind Professional (1050): records/target/bb/job_clout.json needs (by tier and skulls),
     read against the company's CLOUT (BohemiaRenown, this frame's or the map's). No reader or no file: nothing waits. WAITS keeps, per
     place, the least CLOUT that would open more of its work, for the board's one label. */
  function clout() { try { var R = root.BohemiaRenown || (root.parent && root.parent !== root && root.parent.BohemiaRenown); return R && R.score ? R.score() : null; } catch (e) { return null; } }
  /* JOBS 4 12/4 __THE_BIG_HOUSES_WAIT_FOR_A_NAME__ (VAMILY rule 506(a)(b)): a job's name is the most of three, all in job_clout.json:
     its place's tier and skulls (a big house's bosses: 1050 at every skull, Battle Brothers' noble house), its kind (Break the ring and
     Root out: 1500, Battle Brothers' break_siege_action and root_out_undead_action) and the animal it hunts (its Battle Brothers source:
     an unhold's 700, a serpent's 450, its hunting_*_action). Kept per offer and tier for a shelf (rule 480(c): a deal asks it often) */
  var NEED = { shelf: null, map: {} };
  function needOf(o, tier) {
    if (!SHELF) return 0;
    if (NEED.shelf !== SHELF) NEED = { shelf: SHELF, map: {} };
    var key = o.id + '@' + tier; if (NEED.map[key] != null) return NEED.map[key];
    var N = SHELF.clout_needs && SHELF.clout_needs[tier], n = N ? (+N[String((o.skulls | 0) || 1)] || 0) : 0, KJ = kindsJK(), firm = !!KJ;
    if (KJ) { var KN = SHELF.clout_kinds, k = KN ? kindOfJ(KJ, o) : null; if (k && +KN[k] > n) n = +KN[k];
      var BN = SHELF.clout_beasts; if (BN && KJ.beastsOf) { try { KJ.beastsOf(o).forEach(function (b) { if (+BN[b] > n) n = +BN[b]; }); } catch (e) { firm = false; } } }
    if (firm) NEED.map[key] = n;   /* the job kinds not in yet: asked again, never kept */
    return n;
  }
  /* a big house: its bosses' work is shut to him until his name opens the least of it (the board posts none of it, the keeper says so) */
  function bigHouse(tier) { return !!(SHELF && SHELF.clout_big && SHELF.clout_big === tier); }
  function cloutLevel(have) { if (have == null || !SHELF || !SHELF.clout_needs) return ''; var n = 0; Object.keys(SHELF.clout_needs).forEach(function (t) { var N = SHELF.clout_needs[t]; Object.keys(N).forEach(function (k) { if (have >= +N[k]) n++; }); }); return 'c' + n; }
  var WAITS = {};
  /* the board's line, worked out each time it is asked (JOBS 11/20: a board held whole from what it posted for its window never ran
     pickOwn, so its line was missing): the place's own work that waits for a name, the least CLOUT that opens more of it */
  /* JOBS 7 12/6 __THE_HUNT_IS_POSTED_WHERE_THE_ANIMAL_LIVES__ (VAMILY rule 499(h)(i), Battle Brothers' Hunting Unholds, bb_all/1052:
     'Kill the unholds around the settlement... unholds that exist in the hills and tundra, bog unholds that exist in swamps'): a row may
     name the places it is posted at. towns: the place's OWN people (they ask first, rule 425); near: the places whose ground the animal
     lives on (the hills, the wash, the open desert within a hunt's reach), posted there like any of the valley's work, never asking
     first. One test, every door the board has */
  function postsAt(o, name) { name = String(name); return (!o.towns || o.towns.indexOf(name) >= 0) && (!o.near || o.near.indexOf(name) >= 0); }
  function waits(name, tier, day) {
    if (!SHELF || tier == null) return WAITS[String(name)] || null;
    var CL = clout(); if (CL == null || !SHELF.clout_needs) return null;
    var TR = trust(String(name), day), need = 0, open = 0;
    SHELF.offers.forEach(function (o) { if (o.when || (o.tiers || []).indexOf(tier) < 0 || !postsAt(o, name) || !trusted(o, TR)) return;
      var nd = needOf(o, tier); if (CL < nd) need = need ? Math.min(need, nd) : nd; else open++; });
    return need ? { need: need, have: CL, shut: !open && bigHouse(tier), words: SHELF.clout_words || null } : null;   /* JOBS 4 __THE_BIG_HOUSES_WAIT_FOR_A_NAME__: shut, the big house's bosses will not talk */
  }
  /* JOBS 2 11/26 __THE_WORK_FOLLOWS_WHAT_IS_SHORT__ (rule 485(b)): the map's read of what the valley is short of (BohemiaJobKinds.short,
     the valley's own ledger), from a board's page or the map's own */
  function shortJK() { try { var J = root.BohemiaJobKinds || (root.parent && root.parent !== root && root.parent.BohemiaJobKinds); return J && J.short && J.shortNow ? J : null; } catch (e) { return null; } }
  function shortSig() { var J = shortJK(); try { return J ? J.shortNow().join('+') : ''; } catch (e) { return ''; } }
  function fitter() { try { var W = root.BohemiaJobDanger || (root.parent && root.parent !== root && root.parent.BohemiaJobDanger); return W && W.fits ? W : null; } catch (e) { return null; } }
  /* JOBS 2 11/27 __EVERY_KIND_HE_MEETS__ (rule 494(a)(b), Paolo 11/27: 'in Battle Brothers there's so many different quest types... I
     haven't seen one caravan quest'). MEASURED (tools/bohemia_jobs_the_kinds_he_meets.js, a run like his on these boards, campaign
     K7QM9X): of the nine kinds the map plays, CLEAR A CAMP and PATROL were first offered on day 18 and HUNT A KIND four times in fifteen
     days, while a fortress's board could be two caravans and nothing else. NOW, read from the job kinds' own kindOf (the map's): a
     board takes a kind it does not hold yet before a second of one it does (a board mixes kinds), and in the draft each place's first
     pick past its news and its own person is the least dangerous job of a kind the map plays that no place in the valley has drafted
     this window (every kind on offer somewhere, early). No reader: the boards deal as they did. */
  function kindsJK() { try { var J = root.BohemiaJobKinds || (root.parent && root.parent !== root && root.parent.BohemiaJobKinds); return J && J.kindOf && J.built ? J : null; } catch (e) { return null; } }
  var BYID = { shelf: null, map: null };
  function offerById(id) { if (!SHELF) return null; if (BYID.shelf !== SHELF || BYID.n !== SHELF.offers.length) { BYID = { shelf: SHELF, n: SHELF.offers.length, map: {} }; SHELF.offers.forEach(function (o) { BYID.map[o.id] = o; }); } return BYID.map[id] || null; }
  function kindOfJ(KJ, o) { try { return KJ.kindOf(o); } catch (e) { return null; } }
  /* how many jobs of a kind the shelf holds (counted once a shelf): the scarce kinds are dealt first */
  var KHELD = { shelf: null, n: 0, map: null };
  /* JOBS 4 12/4 __THE_BIG_HOUSES_WAIT_FOR_A_NAME__: counted among the offers his name can be given (a kind's or an animal's floor, any
     place's): MEASURED on the demo, a new crew's open hunts were five of nine, the pass still ranked hunting the most plentiful kind and
     dealt it last, and no hunt was on any board by day 13 */
  function kindsHeld(KJ, k) { if (!SHELF) return 0; var CL = clout(), lv = CL == null ? 'any' : [SHELF.clout_kinds, SHELF.clout_beasts].reduce(function (t, M) { Object.keys(M || {}).forEach(function (q) { if (CL >= +M[q]) t++; }); return t; }, 0);   /* the floors his name has passed */
    if (KHELD.shelf !== SHELF || KHELD.n !== SHELF.offers.length || KHELD.lv !== lv) { KHELD = { shelf: SHELF, n: SHELF.offers.length, lv: lv, map: {} };
      SHELF.offers.forEach(function (o) { var x = kindOfJ(KJ, o); if (x && (CL == null || (CL >= needOf(o, '') && (o.tiers || []).some(function (t) { return !bigHouse(t) || CL >= needOf(o, t); })))) KHELD.map[x] = (KHELD.map[x] || 0) + 1; }); } return KHELD.map[k] || 0; }   /* a big house's work counts once it would talk to him */
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* a copy that is safe to hand around: {crew} said, the client copied */
  function said(o, crew) {
    var c = crew || 'a crew', x = {};
    for (var k in o) x[k] = o[k];
    x.client = {}; for (var j in o.client) x.client[j] = o.client[j];
    x.says = String(o.says).replace(/(^|[.!?]\s+)\{crew\}/g, function (m, p) { return p + cap(c); }).replace(/\{crew\}/g, c);
    return x;
  }
  /* ONE CONTRACT, ONE PLACE (RUN TWO 10/25, EYES [eyes: the job's real pay], rule 150: 'Haul eighty tyres to the co-op' stood on
     Church's and Mob's boards at once). Handed the valley's places (opt.places = [{name, tier, traits}], the map's own list, the
     same for the phone and every board), the shelf is DEALT across them in rounds, in an order the window turns: every place
     takes its first job before any takes a second, and a job one place posts no other place posts. Only a place the shelf
     has nothing left for gets one job somebody else also shows (a board is never empty), and the phone shows a job once. */
  var DEAL = { key: null, map: null };
  /* __A_POSTED_JOB_STAYS_POSTED__ (JOBS 11/11, EYES ask row 610: 'A BOARD RE-DEALS BETWEEN TWO VISITS 43 GAME MINUTES APART: the sloth
     and substation jobs gone, two new ones; a job he read and left to prepare for vanishes'). The deal is keyed by the day's floor,
     which reads his crew and the day (a hire, a wound, a level, the day turning at 22:00, a town's trait), and every new key drew a
     new board from the window's shuffle. Battle Brothers keeps a contract on a settlement's board until it runs out. NOW what a place
     posted stays posted for its window (refresh_days) while nobody has taken it, in this campaign: a new deal keeps it first and
     fills the rest; a place raided since deals again (the raid is news); and the day's floor still stands (rule 255): a job it now
     keeps back for this crew comes off, said by the floor's own rule, never by a re-shuffle. */
  var POSTKEY = 'bohemia.board.posted.v1';
  function postedGet() { try { var m = JSON.parse(root.localStorage.getItem(POSTKEY) || '{}'); return m && typeof m === 'object' ? m : {}; } catch (e) { return {}; } }
  function postedPut(m) { try { root.localStorage.setItem(POSTKEY, JSON.stringify(m)); } catch (e) {} }
  var READKEY = 'bohemia.board.read.v1';   /* __A_READ_BOARD_STAYS_READ__: what he read, by town, its own record (a deal for another day never writes it) */
  function readGet() { try { var m = JSON.parse(root.localStorage.getItem(READKEY) || '{}'); return m && typeof m === 'object' ? m : {}; } catch (e) { return {}; } }
  function readPut(m) { try { root.localStorage.setItem(READKEY, JSON.stringify(m)); } catch (e) {} }
  function campaign() { var TC = clockTC(); if (TC && TC.campaign) return TC.campaign();   /* JOBS 3: the towns' one clock keeps the campaign's code (engine/bohemia_town_clock.js) */
    var w = null; try { w = root.WORLD_SEED != null ? root.WORLD_SEED : (root.parent && root.parent !== root ? root.parent.WORLD_SEED : null); } catch (e) { w = null; } return w == null ? '' : String(w); }
  /* JOBS 11/20 (__THE_TOWNS_BAR_ON_ITS_BOARD__): the towns' bars size the boards (trust, 11/17), so a bar that moved deals again (a
     board dealt at Neutral kept a Neutral size after the town turned Friendly or Cold until something else changed the key; measured
     with the cache: Anarchists 2 people at Neutral and at Friendly; without it, 2 and 3). The towns' own record and what is still on its
     way to it, read raw (no parse): a posted job stays posted (__A_POSTED_JOB_STAYS_POSTED__) and a read board stays read */
  function barsSig() { try { var L = root.localStorage; return (L.getItem('bohemia.relations.v1') || '') + '#' + (L.getItem('bohemia.job.settled.v1') || ''); } catch (e) { return ''; } }
  /* JOBS 2 11/26 __A_JOB_HAS_ONE_DOOR__ (ask row 698, FOUND BY PLUMBER 8, EVERY CHANGE AT SIXTY C2: 'the board deals a job to a
     different town depending on when its danger read comes in'; one valley, one day, the same jobs: qd-s04 at Caravans one way, at the
     Mob the other). MEASURED: the deal asked the day's floor (BohemiaJobDanger.fits) as it drafted, and the floor says null while a job
     is reading and false once its read is under the floor: a job the floor kept from one place went on to the next place in the draft,
     and what a place posted while its jobs were still reading stayed posted (MEMO), so the door a job stood at followed the order the
     phone read them in. NOW TWO STEPS. THE DRAFT, from the valley and the day only (the places, their tiers, traits and bars, his name,
     what he holds and has done, the window, the rare roll; never a read): in rounds every place drafts its board's count, then its
     next few, a job in one place's list and no other's; MEMO keeps the lists, so nothing a phone read while reading is remembered.
     THE POSTING, on every ask, from the reads as they stand: each place posts from its own list what the floor lets through; a place
     the floor left short then takes, the floor asked, work no place posts (rule 255: the place posts its next); a place with nothing
     posts the least dangerous of what was kept back (rule 335). The same reads post the same boards whatever order they came in
     (gates/a_job_has_one_door_gate.js). A board he has read stays what he read (__A_READ_BOARD_STAYS_READ__). */
  var DRAFT = { key: null }, RESERVE = 4;
  function draft(day, opt) {
    var win = Math.floor((day || 0) / (SHELF.refresh_days || 3)), C = SHELF.counts || {};   /* the valley's window: the draft's order only; each town's own is winOf (__THE_ROUND_OF_THE_TOWNS__) */
    var SHUT = {}, ranOut = {}; opt.places.forEach(function (p) { SHUT[p.name] = shutOf(p.name, p.tier, day, opt); });   /* __THE_ROUND_OF_THE_TOWNS__: the places his takes hold empty */
    var key = win + '|' + (day | 0) + '|' + (opt.held || []).join(',') + '|' + (opt.done || []).join(',') + '|' + (opt.crew || '') + '|' + cloutLevel(clout()) + '|' + barsSig() + '|' + shortSig() + '|' + opt.places.map(function (p) { return p.name + ':' + p.tier + ':' + (p.traits || []).join('+') + ':' + SHUT[p.name]; }).join(';');
    if (DRAFT.key === key) return DRAFT;
    var order = opt.places.slice().sort(function (a, b) { return seedOf(a.name + ':order:' + win) - seedOf(b.name + ':order:' + win) || (a.name < b.name ? -1 : 1); });
    var taken = {}, own = {}, want = {}, frozen = {}, dup = {}, readN = {};
    order.forEach(function (p) { own[p.name] = []; var tr = p.traits || []; var w0 = tr.indexOf('raided') >= 0 ? (C.raided || 1) : sized(countOf(p.tier, p.name, day), trust(p.name, day), C);   /* __THE_TOWN_REMEMBERS__ */
      want[p.name] = Math.max(0, w0 - (SHUT[p.name] | 0)); if (w0 > 0 && !want[p.name]) ranOut[p.name] = 1; });   /* __THE_ROUND_OF_THE_TOWNS__: a town he emptied posts nothing until its next comes */
    var MEMO = postedGet(), camp = campaign(), byId = {}, held = opt.held || [], done = opt.done || [];   /* __A_POSTED_JOB_STAYS_POSTED__ */
    SHELF.offers.forEach(function (o) { byId[o.id] = o; });
    var READ = readGet(), wasRead = function (n) { var r = READ[n]; return !!(r && r.win === winOf(n, day) && r.camp === camp); };
    var gone = function (o) { return held.indexOf(o.id) >= 0 || done.indexOf(o.id) >= 0 || (o.rival && (held.indexOf(o.rival) >= 0 || done.indexOf(o.rival) >= 0)); };
    var readFirst = order.slice().sort(function (a, b) { return (wasRead(b.name) ? 1 : 0) - (wasRead(a.name) ? 1 : 0); });   /* a board he read keeps its people before any other place's memory claims one */
    readFirst.forEach(function (p) { var pw = winOf(p.name, day), m = wasRead(p.name) ? { win: pw, camp: camp, ids: READ[p.name].ids, seen: true } : MEMO[p.name]; if (!m || m.win !== pw || m.camp !== camp) return;
      if ((p.traits || []).some(function (t) { return /^crisis:/.test(String(t)) && !(m.ids || []).some(function (id) { return byId[id] && byId[id].when === t; }); })) return;   /* CRISIS ONE (rule 612): a siege or the war's work that came since is news, like a raid: the town deals again */
      if (m.seen) {   /* __A_READ_BOARD_STAYS_READ__: the board is what he read until its window ends; only a job he took or finished leaves it */
        (m.ids || []).forEach(function (id) { var o = byId[id]; if (!o || taken[id] || gone(o)) return; taken[id] = p.name; own[p.name].push(said(o, p.crew || opt.crew)); });
        if (own[p.name].length) { frozen[p.name] = 1; readN[p.name] = own[p.name].length; return; } }
      if (ranOut[p.name]) return;   /* __THE_ROUND_OF_THE_TOWNS__: what it posted and nobody took stays for its window, never in a place he emptied */
      if ((p.traits || []).indexOf('raided') >= 0 || (p.traits || []).indexOf('betrayed') >= 0) return;   /* a place raided since deals again (the raid is news); FACTIONS TWO: and a betrayed one */
      (m.ids || []).forEach(function (id) { var o = byId[id]; if (!o || taken[id] || gone(o) || own[p.name].length >= want[p.name] + RESERVE || o.when) return;
        if (!postsAt(o, p.name)) return;
        taken[id] = p.name; own[p.name].push(said(o, p.crew || opt.crew)); }); });
    var po = function (p, extra) { return { traits: p.traits || [], held: opt.held, done: opt.done, crew: p.crew || opt.crew, draft: true, reserve: !!extra }; };
    for (var round = 0; round < (C.max || 4); round++) order.forEach(function (p) {   /* the boards' counts first: every place its first before any its second */
      if (own[p.name].length > round || own[p.name].length >= want[p.name]) return;   /* __THE_ROUND_OF_THE_TOWNS__: a board he read takes a new job into a place that came back (it was frozen whole) */
      var got = pickOwn(p, day, po(p), taken, own[p.name].length + 1, own[p.name]);
      got.forEach(function (o) { taken[o.id] = p.name; }); own[p.name] = got; });
    /* __EVERY_KIND_HE_MEETS__ (JOBS 2 11/27, rule 494(b)): THE VALLEY'S PASS. Every kind with a play of its own (the nine: escort, find a
       place, find a person, hunt, camp, carry, hold, recover, patrol) that no board drafted this window, the scarcest first, is asked of
       the places in the draft's order: the first that can offer one (its tier, its trust, his name, the rare roll) puts its least
       dangerous job up, in an empty slot, or in place of its last job when that job repeats a kind on its board or is played by legs
       (never its news or its own person). MEASURED on the demo (EYES' sweep, no name, 88 days): asked place by place inside each
       board, the news and the town's own person filled the slots first and hunting, a camp and holding came on days 10, 28 or never */
    var KJd = kindsJK(); if (KJd) { var D0 = null; try { D0 = KJd.data ? KJd.data() : null; } catch (e) { D0 = null; }
      var legsK = function (k) { var r = D0 && D0.kinds && D0.kinds[k]; return !!(r && Array.isArray(r.legs) && r.legs.length); };
      var onOffer = {}; order.forEach(function (p) { (own[p.name] || []).slice(0, want[p.name]).forEach(function (o) { var k = kindOfJ(KJd, o); if (k) onOffer[k] = 1; }); });
      var nine = {}; SHELF.offers.forEach(function (o) { var k = kindOfJ(KJd, o); if (k && !onOffer[k] && KJd.built(k) && !legsK(k) && k !== 'clear-crew') nine[k] = 1; });
      var offerN = function (k) { var n = 0; order.forEach(function (p) { (own[p.name] || []).slice(0, want[p.name]).forEach(function (o) { if (kindOfJ(KJd, o) === k) n++; }); }); return n; };
      /* JOBS 4 12/4: the order turns with the window (MEASURED on the demo: with the big houses shut to a new crew, eight kinds fit its
         boards and the ninth was the same one left out every window, hunting or clearing a camp; now the one left out leads the next) */
      var nineK = Object.keys(nine).sort(function (a, b) { return kindsHeld(KJd, a) - kindsHeld(KJd, b) || (a < b ? -1 : 1); }), turnK = nineK.length ? Math.floor(day / (SHELF.refresh_days || 3)) % nineK.length : 0;
      nineK.slice(turnK).concat(nineK.slice(0, turnK)).forEach(function (k) {
        /* three tries, the gentlest first: an empty slot or a last job that repeats a kind on its board or is played by legs (never news,
           never the town's own person); then, as a last resort, a board's last job (never its first) whose kind is on offer at another
           place too (MEASURED on the demo: in the first days every board was its market day's work and its own person, and hunting was
           never dealt by day 13), so no kind leaves the valley's boards for the one that comes */
        for (var pass = 0; pass < 2; pass++) { var placed = false;
          for (var i = 0; i < order.length && !placed; i++) { var p = order[i], mine = own[p.name] || [], w = want[p.name]; if (frozen[p.name] || !w) continue;   /* __THE_ROUND_OF_THE_TOWNS__: never into a place he emptied */
            var kinds = mine.slice(0, w).map(function (o) { return kindOfJ(KJd, o); }), slot = mine.length < w ? mine.length : -1;
            if (slot < 0) { var j = w - 1, lk = kinds[j];
              if (pass === 0 && mine[j] && !mine[j].when && !mine[j].towns && (legsK(lk) || kinds.indexOf(lk) < j)) slot = j;
              if (pass === 1 && mine[j] && !warWork(mine[j]) && (j > 0 || (w === 1 && mine[j].when !== 'raided' && !mine[j].towns)) && offerN(lk) >= 2) slot = j; }   /* CRISIS ONE: never the war's work, it is news like a raid */   /* __THE_ROUND_OF_THE_TOWNS__: a one-job board's job too (its market day or sick spell's work when that kind is up twice elsewhere), never a raid's or its own person */
            if (slot < 0) continue;
            var got = pickOwn(p, day, { traits: p.traits || [], held: opt.held, done: opt.done, crew: p.crew || opt.crew, draft: true, kind: k }, taken, 1, [])[0];
            if (!got) continue;
            if (slot < mine.length) { delete taken[mine[slot].id]; mine[slot] = got; } else mine.push(got);
            own[p.name] = mine; taken[got.id] = p.name; placed = true; }
          if (placed) break; } }); }
    for (var r2 = 0; r2 < RESERVE; r2++) order.forEach(function (p) {   /* then each place's next, what it posts when the floor keeps one back */
      if (frozen[p.name] || !want[p.name] || own[p.name].length >= want[p.name] + RESERVE || own[p.name].length > want[p.name] + r2) return;   /* __THE_ROUND_OF_THE_TOWNS__: a place he emptied holds no next */
      var got = pickOwn(p, day, po(p, true), taken, own[p.name].length + 1, own[p.name]);
      got.forEach(function (o) { taken[o.id] = p.name; }); own[p.name] = got; });
    order.forEach(function (p) { if (!own[p.name].length && !ranOut[p.name]) { own[p.name] = pickOwn(p, day, po(p), {}, 1, [], true); dup[p.name] = 1; } });   /* the last pass: never empty (rule 335), but a town he emptied is empty until its next comes (rule 504(d), newer) */
    order.forEach(function (p) { MEMO[p.name] = { win: winOf(p.name, day), camp: camp, ids: own[p.name].map(function (o) { return o.id; }) }; }); postedPut(MEMO);   /* __A_POSTED_JOB_STAYS_POSTED__: what a place drafted, for its own window */
    DRAFT = { key: key, own: own, want: want, frozen: frozen, dup: dup, order: order, readN: readN, ranOut: ranOut, shut: SHUT };
    return DRAFT;
  }
  /* CRISIS ONE 12/12 (rule 612): the late-game crisis's work is posted whatever his crew (Battle Brothers' crisis contracts are; the
     stars say how bad), so the day's floor never holds it back; it is only ever up while a crisis puts its trait on the town */
  function warWork(o) { return !!(o && /^crisis:/.test(String(o.when || ''))); }
  function dealt(day, opt) {
    var D = draft(day, opt), FW = fitter(), key = D.key + '|' + (FW ? FW.fitVer() : '');
    if (DEAL.key === key) return DEAL.map;
    var map = {}, posted = {}, C = SHELF.counts || {};
    var mark = function (name) { (map[name] || []).forEach(function (o) { posted[o.id] = name; }); };
    /* 1. every place posts from its own list what the floor lets through, in the draft's order */
    var wantOf = function (n) { return D.want[n] != null ? D.want[n] : 1; };   /* __THE_ROUND_OF_THE_TOWNS__: 0 is a town he emptied, never 1 */
    D.order.forEach(function (p) { var list = D.own[p.name] || [], w = wantOf(p.name);
      if (D.frozen[p.name] && FW) {   /* what he read stands as he read it; a job that came back to an emptied place is asked of the floor */
        var rn = D.readN[p.name] | 0, fr = list.slice(0, rn); list.slice(rn).forEach(function (o) { if (fr.length >= Math.max(rn, w) || posted[o.id]) return; if (!warWork(o) && FW.fits(o, p.name, day, fr, w) === false) return; fr.push(o); });
        map[p.name] = fr; mark(p.name); return; }
      if (D.frozen[p.name] || !FW) { map[p.name] = D.frozen[p.name] ? list.slice(0, Math.max(D.readN[p.name] | 0, w)) : list.slice(0, w); mark(p.name); return; }
      var out = []; list.forEach(function (o) { if (out.length >= w || posted[o.id]) return; if (!warWork(o) && FW.fits(o, p.name, day, out, w) === false) return; out.push(o); });
      map[p.name] = out; mark(p.name); });
    /* 2. a place the floor left short takes, the floor asked, work no place posts (rule 255: a job under the floor is not posted, the
       place posts its next); whatever the order the reads came in, the same reads post the same boards */
    if (FW) for (var round = 0; round < (C.max || 4); round++) D.order.forEach(function (p) {
      var w = wantOf(p.name); if (D.frozen[p.name] || D.dup[p.name] || map[p.name].length > round || map[p.name].length >= w) return;
      var got = pickOwn(p, day, { traits: p.traits || [], held: opt.held, done: opt.done, crew: p.crew || opt.crew }, posted, map[p.name].length + 1, map[p.name]);
      map[p.name] = got; mark(p.name); });
    /* 2b. JOBS 2 11/27 __ONE_JOB_TO_SWEAT_FOR__ (rule 491(b), Paolo 11/27: 'the jobs not scaling with my team power level'): the work
       on offer spans his strength, some easy, most a fair fight, and AT LEAST ONE his best men must sweat for. The reader's own line
       (rule 254: a read under job_danger.json cut_one is red, AUTO no longer sure of him). When nothing on offer anywhere in the
       valley reads red and a place's own list holds a red the floor lets through (rule 255 still governs the early weeks), that place
       posts it in place of its last job: the job keeps its one door, and the same reads post the same boards */
    if (FW && FW.peek && FW.cfg) { var CUT = (FW.cfg().cut_one) || 0.8, redOf = function (o, n) { try { var Q = FW.peek(o, n); return !!(Q && Q.state === 'read' && +Q.clean < CUT); } catch (e) { return false; } };
      var anyRed = D.order.some(function (p) { return (map[p.name] || []).some(function (o) { return redOf(o, p.name); }); });
      if (!anyRed) D.order.some(function (p) { var w = wantOf(p.name); if (D.frozen[p.name] || D.dup[p.name] || !w) return false; var cur = map[p.name] || [];
        if (cur.length >= w && warWork(cur[w - 1])) return false;   /* CRISIS ONE: the war's work is never the job a red one takes the place of */
        var cand = (D.own[p.name] || []).filter(function (o) { return !posted[o.id] && cur.indexOf(o) < 0; }), keep = cur.length >= w ? cur.slice(0, w - 1) : cur.slice();
        cand.slice(0, 2).forEach(function (o) { try { FW.fits(o, p.name, day, keep, w); } catch (e) {} });   /* its next two are asked for (read in the worker, never here) */
        var red = cand.filter(function (o) { return redOf(o, p.name) && FW.fits(o, p.name, day, keep, w) !== false; })[0];
        if (!red) return false;
        if (cur.length >= w) { var out = cur[cur.length - 1]; delete posted[out.id]; }
        map[p.name] = keep.concat([red]); posted[red.id] = p.name; root.__SWEAT_JOB = { place: p.name, id: red.id }; return true; }); }
    /* 2c. JOBS 3 12/1 __THE_ROUND_OF_THE_TOWNS__ with __EVERY_KIND_HE_MEETS__ (rules 504(d) and 494(b)): with Battle Brothers' small
       boards (1, 2, 3) the draft's valley pass puts a missing kind up in one place, and the floor (rule 255) can keep that one job back
       from a new crew while the same kind waits, fit, in another place's next. MEASURED on the demo (K7QM9X, a new crew of three): no
       hunt was posted anywhere by day 13 while every camp's next held one. NOW, at the posting, from the reads as they stand: a kind of
       the map's plays posted nowhere in the valley goes up in place of a board's last job, when the read says the job fits (true, never
       'reading'), the job is in that place's own list, and the job it stands in for is a kind posted twice or more (never its news, its
       own person or the job to sweat for). The same reads post the same boards. */
    var KJp = kindsJK(); if (FW && KJp) { var DP = null; try { DP = KJp.data ? KJp.data() : null; } catch (e) { DP = null; }
      var legsP = function (k) { var r = DP && DP.kinds && DP.kinds[k]; return !!(r && Array.isArray(r.legs) && r.legs.length); };
      var postedK = {}; D.order.forEach(function (p) { (map[p.name] || []).forEach(function (o) { var k = kindOfJ(KJp, o); if (k) postedK[k] = (postedK[k] || 0) + 1; }); });
      var missing = {}; SHELF.offers.forEach(function (o) { var k = kindOfJ(KJp, o); if (k && !postedK[k] && KJp.built(k) && !legsP(k) && k !== 'clear-crew') missing[k] = 1; });
      Object.keys(missing).sort(function (a, b) { return kindsHeld(KJp, a) - kindsHeld(KJp, b) || (a < b ? -1 : 1); }).forEach(function (k) {
        D.order.some(function (p) { if (D.frozen[p.name] || D.dup[p.name]) return false; var w = wantOf(p.name), cur = map[p.name] || []; if (!w || !cur.length) return false;
          var j = cur.length - 1, last = cur[j], lk = kindOfJ(KJp, last), sw = root.__SWEAT_JOB;
          if (!last || last.when || last.towns || (postedK[lk] || 0) < 2 || (sw && sw.id === last.id)) return false;
          var keep = cur.slice(0, j), got = (D.own[p.name] || []).filter(function (o) { return !posted[o.id] && cur.indexOf(o) < 0 && kindOfJ(KJp, o) === k; })
            .filter(function (o) { try { return FW.fits(o, p.name, day, keep, w) === true; } catch (e) { return false; } })[0];
          if (!got) return false;
          delete posted[last.id]; map[p.name] = keep.concat([got]); posted[got.id] = p.name; postedK[lk]--; postedK[k] = 1; return true; }); }); }
    /* 3. the last pass: never empty (rule 335), the least dangerous of what the floor kept back */
    D.order.forEach(function (p) { if (!map[p.name].length && !D.ranOut[p.name]) { map[p.name] = pickOwn(p, day, { traits: p.traits || [], held: opt.held, done: opt.done, crew: p.crew || opt.crew }, {}, 1, [], true); mark(p.name); } });   /* a town he emptied: rule 504(d) */
    DEAL = { key: key, map: map };
    return map;
  }
  /* __A_READ_BOARD_STAYS_READ__: the town's screen says when his eyes are on a board (BohemiaSettlement's boardHere); the ids are what
     he read, kept for the window */
  function seen(name, ids, day) {
    if (!SHELF || !name) return;
    /* JOBS 2 11/26 __THE_CARD_IS_INSTANT__ (ask row 730): the board he reads warms its people's cards (what each asks and the trip) in the
       page's idle time, so a tap on a person opens the card at once (BohemiaJobKinds.warm, the map's) */
    try { var JKw = (root.parent && root.parent !== root && root.parent.BohemiaJobKinds) || root.BohemiaJobKinds; if (JKw && JKw.warm) { var byId = {}; (SHELF.offers || []).forEach(function (o) { byId[o.id] = o; });
      JKw.warm((ids || []).map(function (id) { return byId[id]; }).filter(Boolean), name); } } catch (e) {}
    var win = winOf(name, day), M = readGet(), m = M[name], camp = campaign();   /* __THE_ROUND_OF_THE_TOWNS__: the town's own window */
    if (m && m.win === win && m.camp === camp) {   /* the first look is what he read; a job that came back to a place he emptied is read too */
      var add = (ids || []).filter(function (id) { return (m.ids || []).indexOf(id) < 0; });
      if (!add.length) return;
      m.ids = (m.ids || []).concat(add); M[name] = m; readPut(M); DEAL.key = null; DRAFT.key = null; return; }
    M[name] = { win: win, camp: camp, ids: (ids || []).slice() }; readPut(M); DEAL.key = null; DRAFT.key = null;
  }
  /* __THE_ROUND_OF_THE_TOWNS__: is there work on this board he has not seen since he was last here (its window turned, or a job came
     back to a place he emptied)? Asked by the town's screen BEFORE seen() writes this look; false on his first look at a town */
  function news(name, day, ids) {
    if (!SHELF || !name) return false;
    var m = readGet()[name]; if (!m || m.camp !== campaign()) return false;
    if (m.win !== winOf(name, day)) return !!(ids && ids.length);
    return (ids || []).some(function (id) { return (m.ids || []).indexOf(id) < 0; });
  }
  /* __THE_ROUND_OF_THE_TOWNS__: what this town's board says about its clock, for the town's line and the map's held finger:
     {posted, shut, next (minutes to the next job that comes back), turn (minutes to the board's next turn), ranOut} */
  function clockOf(place, day, posted, opt) {
    var TC = clockTC(); if (!TC || !place || !place.name) return null;
    var n = nowFor(day, opt), sh = null; try { sh = TC.shut(String(place.name), place.tier || 'camp', n); } catch (e) { sh = null; }
    var turn = null; try { turn = TC.jobsTurnsIn(String(place.name), n, (SHELF && SHELF.refresh_days) || 3); } catch (e) { turn = null; }
    var k = posted == null ? null : posted | 0;
    return { posted: k, shut: sh ? sh.n : 0, next: sh && sh.n ? sh.next : null, turn: turn, ranOut: !!(sh && sh.n && k === 0) };
  }
  /* *** JOBS 6 12/5 THE BOARD SAYS ITS OWN (VAMILY rule 495(b)(c): one thing, one place; JOBS 5's finding 2, the settlement screen's
     patch layers over their ratchet). What the board's keeper says and the two lines under the board (the name the work waits for, the
     town's clock) were worked out in the town screen's page (BOHEMIA_SETTLEMENT_SCREEN.html: JOBS 3's __THE_ROUND_OF_THE_TOWNS__ hooks,
     JOBS 4's __THE_BIG_HOUSES_WAIT_FOR_A_NAME__ and JOBS 11/18's __THE_BIG_WORK_WAITS_FOR_A_NAME__ lines), beside the deal that decides
     them but a file away from it. They live here now, the page draws only what talk() hands it, and a take is counted by took().
     Words: the keeper's lines are the towns' clock's jobs.words (records/target/bb/town_clock.json, draft, rule 454(a)), the name's
     lines records/target/bb/job_clout.json words; the copies below are the same words for a frame whose files are not in yet.
       talk(place, day, ids, o)  place {name, tier}; ids the board's posted ids; o {full: he holds all his jobs, slots: how many}
         -> { shut: the big house's keeper line or null, keeper: his line otherwise, waits: {text, shut, fortress} or null,
              clock: {state 'none'|'next'|'turn', text, since: 'NEW SINCE YOU WERE HERE' or ''} or null }
       took(place, id)           the town's clock counts a job he took off this board (its place stays empty for the town's days) *** */
  var KEEPER = { keeper_emptied: 'You took all the work this town had, mijo. The next job comes up in {t}. Ride the round, come back.',
    keeper_full_one: 'You carry a job. Drop one here, or take a new one and I will tear up the old.',
    keeper_full_two: 'You carry two jobs. Drop one here, or take a new one and I will tear up the old.',
    keeper_new: 'New work came up since you were here. Talk to them yourself, the pay is theirs to say.',
    keeper_here: 'These came to the board today and they are still waiting, mijo. Talk to them yourself, the pay is theirs to say.' };
  var WAITS_LINE = 'MORE WORK HERE AT {need} {word} · YOU HAVE {have}';
  function renownR() { try { return root.BohemiaRenown || (root.parent && root.parent !== root && root.parent.BohemiaRenown) || null; } catch (e) { return null; } }
  function keeperSay(TC, key, m) {   /* the clock's own words in his mouth, lower case ('2 days 5 hrs'); the data file's line when it has one */
    var s = ''; try { s = TC && TC.say ? TC.say(key, m || 0) : ''; } catch (e) { s = ''; }
    if (!s) s = KEEPER[key].replace('{t}', TC && TC.words ? TC.words(m || 0) : '');
    var tw = TC && TC.words ? TC.words(m || 0) : ''; return tw ? s.replace(tw, tw.toLowerCase()) : s;
  }
  function talk(place, day, ids, o) {
    o = o || {}; ids = ids || [];
    var out = { shut: null, keeper: '', waits: null, clock: null };
    if (!place || !place.name) return out;
    var TC = clockTC(), CK = null, isNew = false;
    try { CK = TC ? clockOf(place, day, ids.length) : null; isNew = !!(CK && news(place.name, day, ids)); } catch (e) { CK = null; }
    var WS = null; try { WS = waits(place.name, place.tier, day); } catch (e) { WS = null; }
    var CW = (WS && WS.words) || (SHELF && SHELF.clout_words) || {};
    if (WS && WS.shut && CW.keeper_shut) out.shut = CW.keeper_shut;   /* JOBS 4 (rule 506(b)): the big house's bosses will not talk to a nobody */
    out.keeper = (CK && CK.ranOut && TC) ? keeperSay(TC, 'keeper_emptied', CK.next)   /* JOBS 3 (rule 504(d)): a town he emptied */
      : o.full ? keeperSay(TC, o.slots === 1 ? 'keeper_full_one' : 'keeper_full_two')
      : isNew ? keeperSay(TC, 'keeper_new') : keeperSay(TC, 'keeper_here');
    if (WS && WS.need) {   /* JOBS 11/18 (rule 453): the FOLLOWERS that open more of this board's work, in numbers; a debt said by its band (JOBS 5) */
      var R = renownR(), word = (R && R.WORD) || 'FOLLOWERS', have = R && R.have ? R.have() : (WS.have | 0);
      var tpl = (WS.shut && CW.line_shut) ? CW.line_shut : (CW.line_waits || WAITS_LINE);
      out.waits = { text: String(tpl).replace('{need}', WS.need).replace('{word}', word).replace('{have}', have), shut: !!WS.shut, fortress: place.tier === 'fortress' };
    }
    if (CK && TC) {   /* JOBS 3 (rule 504(a)): when the next work comes */
      var st = CK.ranOut ? 'none' : (CK.next != null && CK.next <= CK.turn ? 'next' : 'turn');
      out.clock = { state: st, text: st === 'none' ? TC.say('none_left', CK.next) : st === 'next' ? TC.say('next_job', CK.next) : TC.say('new_board', CK.turn),
        since: (isNew && !CK.ranOut) ? TC.say('new_since') : '' };
    }
    return out;
  }
  /* JOBS 3 12/1 (rule 504(a)(d)), moved here from the map's page by JOBS 6 12/5 (rule 495(b)): what a town's board says about its clock,
     in one line for his map's held finger on a town he has been in (slices/bohemia_his_map.js, under WORLD 19's refill line; rule 433: a
     detail when he asks): '2 JOBS · NEW JOBS IN 1 DAY 4 HRS', '2 JOBS · NEW WORK' (work he has not read since he was there), 'NO JOBS ·
     NEXT IN 2 DAYS'. The same deal the phone and the town's board make (pick with the map's places), the towns' one clock. In the map's
     frame (its mapTierOf and living map). opt {held: [ids], done: [ids]}. Draft. */
  /* the board's deal for a town, once, in the map's frame: the jobs on it now and its clock { list, C, day } (HOME BASE 8 counts them) */
  function jobsAt(name, day, opt) {
    try { if (!SHELF || !clockTC() || !name) return null;
      opt = opt || {}; day = day | 0;
      var tier = 'camp', tr = []; try { tier = (typeof mapTierOf === 'function' && mapTierOf(name)) || 'camp'; } catch (e) {}
      try { tr = BohemiaLivingMap.traitsFor(LIVING_MAP.traits, name, day).map(function (x) { return x.id; }); } catch (e) {}
      var list = pick({ name: name, tier: tier }, day, { traits: tr, held: opt.held || [], done: opt.done || [], places: mapPlaces(day) }) || [];
      var C = clockOf({ name: name, tier: tier }, day, list.length); return C ? { list: list, C: C, day: day } : null;
    } catch (e) { return null; }
  }
  function line(name, day, opt) {
    try { var TC = clockTC(); if (!SHELF || !TC || !TC.say || !name) return '';
      var J = jobsAt(name, day, opt); if (!J) return ''; var list = J.list, C = J.C; day = J.day;
      if (C.ranOut) return TC.say('map_none', C.next);
      var head = list.length + (list.length === 1 ? ' JOB' : ' JOBS');
      if (news(name, day, list.map(function (o) { return o.id; }))) return head + ' · ' + TC.say('map_new');
      return head + ' · ' + TC.say('map_next', C.next != null ? Math.min(C.next, C.turn) : C.turn);
    } catch (e) { return ''; }
  }
  function took(place, id) { var TC = clockTC(); if (!TC || !TC.took || !place || !place.name) return; try { TC.took(String(place.name), place.tier || 'camp', null, id); } catch (e) {} }
  /* JOBS 11/21: PUSH THE PAY is dead (rule 466(c), graveyard/jobs_push_the_pay_11_17_26): no one walks out of a board */
  function pick(place, day, opt) {
    if (!SHELF || !place) return null;
    opt = opt || {};
    var stay = function () { return true; };
    if (Array.isArray(opt.places) && opt.places.length && opt.places.some(function (p) { return p && p.name === place.name; })) {
      var mine = dealt(day, opt)[place.name] || [];
      return mine.filter(stay).map(function (o) { return said(o, opt.crew); });
    }
    var base0 = countOf(place.tier, place.name, day), sh0 = shutOf(place.name, place.tier, day, opt);   /* __THE_ROUND_OF_THE_TOWNS__: a town dealt alone runs out the same */
    if (sh0 >= base0) return [];
    return pickOwn(place, day, opt, {}, null, [], true).filter(stay).slice(0, base0 - sh0);
  }
  /* one place's own board: skipping what another place already posts ({id: place}), up to `upto` jobs (its tier's count when
     null), keeping the ones it already has first; `last` (the deal's last pass, or a place dealt alone): never empty (rule 335) */
  function pickOwn(place, day, opt, taken, upto, have, last) {
    var C = SHELF.counts || {}, tier = place.tier || 'camp', traits = opt.traits || [], held = opt.held || [], done = opt.done || [];
    var win = winOf(place.name, day);   /* __THE_ROUND_OF_THE_TOWNS__: the town's own window */
    var R = rng(seedOf(String(place.name) + ':board:' + win));
    var all = SHELF.offers, out = (have || []).slice(), seen = {}, kept = [];
    out.forEach(function (o) { seen[o.id] = 1; });
    var FW = fitter(), size = countOf(tier, place.name, day);   /* WORLD __THE_BOARD_GROWS_WITH_THE_DAYS__ */
    function free(o) { return !seen[o.id] && !taken[o.id] && held.indexOf(o.id) < 0 && done.indexOf(o.id) < 0 && !(o.rival && (held.indexOf(o.rival) >= 0 || done.indexOf(o.rival) >= 0)); }   /* JOBS 11/14: a job two towns bid on is gone from both once he takes either */
    var KJ = kindsJK();   /* __EVERY_KIND_HE_MEETS__ */
    function take(pool, n, mixOnly, war) {   /* war (CRISIS ONE): the crisis's work is posted whatever his crew, as Battle Brothers' crisis contracts are; its stars say how bad */
      if (upto != null) n = opt.reserve ? upto : Math.min(n, upto);
      var sh = shuffled(pool, R);
      if (KJ) { var on = {}; out.forEach(function (o) { var k = kindOfJ(KJ, o); if (k) on[k] = 1; });   /* a board mixes kinds: a kind it does not hold first */
        sh = sh.filter(function (o) { return !on[kindOfJ(KJ, o)]; }).concat(mixOnly ? [] : sh.filter(function (o) { return !!on[kindOfJ(KJ, o)]; })); }   /* the own and the short passes never a second of a kind: it waits for the board's last pass */
      sh.forEach(function (o) { if (out.length >= n || !free(o)) return;
        if (war) {}
        else if (opt.draft) { if (FW && FW.rare && FW.rare(o, place.name, day) === false) { kept.push(o); return; } }   /* __A_JOB_HAS_ONE_DOOR__: the draft asks no read, only the valley's own roll */
        else if (FW && FW.fits(o, place.name, day, out, size) === false) { kept.push(o); return; }   /* under the day's floor: kept back, not lost (rule 335) */
        seen[o.id] = 1; out.push(said(o, opt.crew)); });
    }
    var TR = trust(String(place.name), day), ordinary = all.filter(function (o) { return !o.when && (o.tiers || []).indexOf(tier) >= 0 && postsAt(o, place.name) && trusted(o, TR); }),   /* __THE_TOWN_REMEMBERS__: the work it trusts him with */
      CL = clout(), waiting = [], waitNeed = 0;
    if (CL != null) ordinary = ordinary.filter(function (o) { var nd = needOf(o, tier); if (CL >= nd) return true; waiting.push(o); waitNeed = waitNeed ? Math.min(waitNeed, nd) : nd; return false; });   /* __THE_BIG_WORK_WAITS_FOR_A_NAME__ */
    WAITS[String(place.name)] = waiting.length ? { need: waitNeed, have: CL } : null;
    /* JOBS 4 12/4 __THE_BIG_HOUSES_WAIT_FOR_A_NAME__ (rule 506(b)): everything a big house posts is its bosses' (Battle Brothers' castles post
       no village contracts): its raid's work and its news's wait for the same name as its own (MEASURED on the demo: a market day's job
       took a big house's one slot, so the bosses' own work never showed even at PROFESSIONALS) */
    var bossesOpen = function (o) { return !bigHouse(tier) || CL == null || CL >= needOf(o, tier); };
    if (opt.kind && KJ) {   /* __EVERY_KIND_HE_MEETS__: the valley's pass asks a place for one job of a kind, its least dangerous */
      var ofK = ordinary.filter(function (o) { return kindOfJ(KJ, o) === opt.kind && free(o); }), had = out.length;
      [1, 2, 3, 4, 5].forEach(function (sk) { if (out.length > had) return; take(ofK.filter(function (o) { return Math.min(5, (o.skulls | 0) || 1) === sk; }), had + 1); });   /* JOBS 3 __THE_ROUND_OF_THE_TOWNS__: the least dangerous it can post, one skull up when the gentlest is a giant not up this turn */
      return out; }
    if (opt.reserve) { take(ordinary, upto != null ? upto : out.length + 1); return out; }   /* __A_JOB_HAS_ONE_DOOR__: the place's next, past its board's count */
    var own = ordinary.filter(function (o) { return !!o.towns; });   /* JOBS 11/11 (rule 425): a job that fits its town is posted there only, and the town's own person asks first, one of them */
    if (traits.indexOf('raided') >= 0) {   /* the raid leaves one job, and it is the crew that hit it */
      var raid = all.filter(function (o) { return o.when === 'raided' && bossesOpen(o); });
      take(raid, C.raided || 1);
      /* PLUMBER 3 (rule 335): the crew that hit it past what the day lets his company take (all four raid jobs are fights of three
         to six men; a new crew of three reads every one under day ten's floor), the place's own ordinary work stands instead */
      if (!out.length) take(ordinary, C.raided || 1);
      return never(out, kept, raid.concat(ordinary));
    }
    var n = sized(countOf(tier, place.name, day), TR, C);   /* __THE_TOWN_REMEMBERS__ */
    /* JOBS 2 11/28 __THE_TOWNS_PEOPLE_TAKE_TURNS__: with several of its own people a town's first asker turns with the window (MEASURED:
       the Trades' two, the copper truck and the scrap road, and the copper truck asked first in every one of the first four windows) */
    var askOwn = function (turn) { if (!own.length) return; var ro = own.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; }), st = turn % ro.length, had0 = out.length; ro = ro.slice(st).concat(ro.slice(0, st));
      for (var q = 0; q < ro.length && out.length === had0; q++) take([ro[q]], Math.min(n, out.length + 1), true); };
    /* JOBS 3 12/1 __THE_ROUND_OF_THE_TOWNS__: a board of ONE job (Battle Brothers' small place, rule 504(d)) takes turns: on one turn of
       its board its own people ask (each in turn, so every one of them comes round), on the next what is happening there (its sick
       spell, its market day) or the valley's work. MEASURED on the demo (K7QM9X): with the camps at one job the news held a sick camp's
       board for every turn of its spell and its own person every other turn, so a camp's own people (the Trades' scrap road) and the
       valley's hunts were never posted in forty days. A board of two or three: the news first, then its own person, every turn. */
    /* CRISIS ONE 12/12 (rule 612): the late-game crisis's work asks before anything else (a town under siege has one job: break it; Battle
       Brothers' crisis contracts take the board while the crisis is on), one of each kind the crisis put on this town (its traits, the map's
       places, slices/bohemia_crisis.js traitsAt); a board that ends up fuller keeps the war's work, it was dealt first */
    traits.filter(function (t) { return /^crisis:/.test(String(t)); }).forEach(function (t) { if (out.some(function (o) { return o.when === t; })) return;   /* one of each: the deal asks a board in rounds */
      take(all.filter(function (o) { return o.when === t && trusted(o, TR) && bossesOpen(o); }), Math.min(out.length + 1, (C.max || 4)), false, true); });   /* one of each kind of the war's work */
    var oneOwnTurn = n === 1 && own.length > 0 && win % 2 === 0;
    if (oneOwnTurn) askOwn(Math.floor(win / 2));
    ['betrayed', 'sickness', 'market_day'].forEach(function (t) {   /* what is happening here asks first (FACTIONS TWO: a betrayal first, its leader's own work) */
      if (traits.indexOf(t) >= 0) take(all.filter(function (o) { return o.when === t && trusted(o, TR) && bossesOpen(o); }), Math.min(n, out.length + 1));   /* __THE_TOWN_REMEMBERS__: the news's work is trusted the same */
    });
    if (n > 1) askOwn(win);
    var SJ = shortJK();   /* __THE_WORK_FOLLOWS_WHAT_IS_SHORT__: what the valley is short of asks next: one job that brings it */
    if (SJ && shortSig()) take(ordinary.filter(function (o) { try { return SJ.short(o).mult > 1; } catch (e) { return false; } }), Math.min(n, out.length + 1), true);
    take(ordinary, n);
    return never(out, kept, ordinary);
    /* *** THE BOARDS ALWAYS HAVE WORK (PLUMBER 3, rule 335, Paolo 11/2: 'no one has any jobs anymore... make sure it doesn't
       happen again'). The day's floor (rule 255) THINS a board, it never EMPTIES one. In the deal's last pass, after a job another
       place also shows (the floor still asked): a place whose every job the floor kept back posts the least dangerous of them (its
       red stars and its blood say so); a place whose every job is done posts the one he finished longest ago (a held job never).
       Gate: gates/the_boards_always_have_work_gate.js *** */
    function never(out, kept, pool) {
      if (out.length || !last) return out;   /* mid-deal a place with nothing takes a job another place shows first (the last pass) */
      if (kept.length) {
        var best = null, bc = -1;
        kept.forEach(function (o) { var Q = null; try { Q = !opt.draft && FW && FW.peek ? FW.peek(o, place.name) : null; } catch (e) { Q = null; }   /* the draft reads nothing: its first */
          var c = Q && Q.state === 'read' ? +Q.clean : 0; if (c > bc) { bc = c; best = o; } });
        if (best) { out.push(said(best, opt.crew)); return out; }
      }
      if (waiting.length && !bigHouse(tier)) {   /* __THE_BIG_WORK_WAITS_FOR_A_NAME__: a place whose every job waits for a name posts its least dangerous one (rule 335); JOBS 4 (rule 506(b), newer): never a big house's, its bosses do not talk to a nobody */
        var lw = waiting.filter(function (o) { return !seen[o.id] && !taken[o.id] && held.indexOf(o.id) < 0; }).sort(function (x, y) { return ((x.skulls | 0) || 1) - ((y.skulls | 0) || 1) || (x.id < y.id ? -1 : 1); })[0];
        if (lw) { out.push(said(lw, opt.crew)); return out; }
      }
      for (var i = 0; i < done.length; i++) {   /* done is oldest first */
        var id = done[i], o = null; if (held.indexOf(id) >= 0 || taken[id]) continue;
        pool.forEach(function (p) { if (!o && p.id === id) o = p; });
        if (o) { out.push(said(o, opt.crew)); return out; }
      }
      return out;
    }
  }
  /* the valley's places as the map knows them (its ctBases, mapTierOf and the living map's traits), for a page in the map's
     frame; the map hands the same list to a settlement screen it opens, so the phone and every board deal from one list */
  /* __THE_PLACES_ARE_READ_ONCE_A_TURN__ (SPEED ONE 12/15/26, ask rows 1221, 1227; VAMILY rules 400, 662; Paolo 12/15: 'i want this shit
     to feel like 60 fps'). MEASURED (tools/bohemia_speed_one_measure.js, his late save, the map standing, the laptop with the canvas on a
     GPU: the phone's job board, once a second, a task of 50 to 115 ms; a phone's CPU four times that): slices/bohemia_phone_board.js
     asks() deals every place's board and hands each deal THIS list, made again for every place: every place's crisis, leaders and
     traits read once per place per place (593 of its 673 ms in 10 s). The list is the same for every place of one deal (the same day,
     the same valley, read in the same turn of the page), so it is made once a turn and handed to every caller of that turn; the next
     turn (a microtask after this one ends) makes it anew. The same list, the same deal. window.__MAP_PLACES_EVERY_CALL: the old way. */
  var MP = { day: null, v: null, live: false };
  function mapPlaces(day) {
    if (MP.live && MP.day === day && !root.__MAP_PLACES_EVERY_CALL) return MP.v;
    var v = mapPlacesNow(day);
    if (!root.__MAP_PLACES_EVERY_CALL) { MP.day = day; MP.v = v; MP.live = true; try { Promise.resolve().then(function () { MP.live = false; MP.v = null; }); } catch (e) { MP.live = false; } }
    return v;
  }
  function mapPlacesNow(day) {
    try { var bs = ctBases(), out = [];
      Object.keys(bs).forEach(function (name) { var tier = 'camp', tr = [];
        try { tier = mapTierOf(name) || 'camp'; } catch (e) {}
        try { tr = BohemiaLivingMap.traitsFor(LIVING_MAP.traits, name, day).map(function (x) { return x.id; }); } catch (e) {}
        var crew; try { var LV = root.BohemiaLeadersLive, jb = LV && LV.jobsAt ? LV.jobsAt(name, day) : null; if (jb && jb.against) { tr = ['betrayed'].concat(tr); crew = jb.against; } } catch (e) {}   /* FACTIONS TWO __THE_LEADERS_TALK__ */
        try { var CR = root.BohemiaCrisis, ct = CR && CR.traitsAt ? CR.traitsAt(name, day) : null; if (ct && ct.length) tr = ct.concat(tr); } catch (e) {}   /* CRISIS ONE (rule 612): the crisis's work up at this town (slices/bohemia_crisis.js) */
        out.push(crew ? { name: name, tier: tier, traits: tr, crew: crew } : { name: name, tier: tier, traits: tr }); });
      return out.length ? out : null; } catch (e) { return null; }
  }
  root.BohemiaBoardShelf = { load: load, set: set, ready: function () { return !!SHELF; }, pick: pick, countOf: countOf, mapPlaces: mapPlaces, seen: seen, waits: waits, news: news, clockOf: clockOf, winOf: winOf, talk: talk, took: took, line: line, jobsAt: jobsAt,
    shelf: function () { return SHELF; } };
})(typeof window !== 'undefined' ? window : this);
