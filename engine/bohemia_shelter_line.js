/* BOHEMIA SHELTER LINE -- where a man he let go waits, and how he comes back (CREW TWO 12/16/26, VAMILY rule 670(c)(f), ask rows
   1311 and 1313; Paolo 12/16: 'you made me accidentally kick two of my fucking veterans and I can't get them back' and 'where would I
   go to get people I dismissed').
   THE COORDINATOR'S DEFAULT OF HIS THREE PITCHES, built until he picks another: THE SHELTER LINE. A man he lets go walks to the town
   nearest the company and waits in its line with the men looking for work (the town's own line at its hall, the one the game already
   draws), sleeping on a cot at the shelter and eating in its soup line. A tap on him there pays off what he owes the shelter and he
   comes back with his level, his perks, the gear he walked off with and his wounds. Every night he waits he owes a little more; after
   enough nights he is gone, and the feed says where. EXACT ONE 12/17 (rule 670(h), ask row 1324; Paolo 12/17: 'Why cant their stats
   stay exactly the same??? Moving forward man wtf'): the nights NO LONGER THIN HIM. He comes back with exactly the numbers he left with.
   MEASURED FIRST (records/BOHEMIA_CREW_TWO_THE_SHELTER_LINE_12_16_26.md): a man let go lost his whole record on the crew screen's next
   save (saveClimb writes only the men in the company), his hired row was scrubbed out of bohemia.hired.v1, and his line and hand-over
   with it. What survived: his name and face in the let-go row, and his level, perks and last wound in the fights' rows
   (bohemia.fight.after.v1, the last 30 fights). NOW the let-go row KEEPS him (row.kept, his crew-screen record; row.hiredRow, his hire)
   and his town (row.line), and this file is the one reader.
   HIS TWO VETERANS (670(c), 'the two let go by this fault come back'): a man in the let-go list from before this file (no record kept)
   and let go within fault_window_days of today was let go by the highlight fault (rule 670(b)); he waits in the line of the next town
   he opens, FRESH: no debt, not thin (the fault was ours), rebuilt from what survived (his face and name, his level and perks off the
   fights' rows).
   ONE STORE: the let-go list, localStorage 'bohemia.walked.v1' (engine/bohemia_hire_lock.js writes it), each of his let-go rows:
     { name, look, dismissed:true, day, why:'let go', kept:{...his crew-screen record}, hiredRow:{...}, line:{ town, since, fresh,
       fault, gone, where } }
   A man the road or the bill walked (why 'road', 'deserted') is not in any line: he left on his own.
     BohemiaShelter.claim(town, day)       the men with no town yet stand in this town's line (the fault's men: fresh, from today)
     BohemiaShelter.here(town, day)        the men in this town's line now: { key, name, look, level, nights, owes, thin, fresh, says, town }
     BohemiaShelter.all(day, town)         EVERY man still waiting, in any town's line (CREW THREE 12/16, rule 670(g), ask row 1320; Paolo
                                           12/16: 'At any settlement i dont remember the settlement i kicked them nearby idk'): the same
                                           rows, each with .town (whose line he stands in) and .here (that town is this one); this town's
                                           men first, then the man closest to leaving. Any hall lists them; takeBack works from any hall
     BohemiaShelter.owes(row, day)         what he owes the shelter (first_night + per_night a night; 0 for the fault's)
     (BohemiaShelter.thin is gone, EXACT ONE 12/17, rule 670(h): the nights take nothing off him)
     BohemiaShelter.takeBack(name, day, from)  out of the let-go list, into the hired, his whole record riding in the hired row
                                           (EXACT ONE: exactly as he left; his pieces still in the stash back on him; the take-back
                                           recorded on the row, def.backFrom { nights, owes, day, town })
                                           (def.climb): { def, owes, thin, name, town, far, words } or null. from = the town whose hall
                                           sent for him; another town's man: the keeper sent word, the same price (670(g))
     BohemiaShelter.night(day)             the men whose nights ran out leave; [{ name, town, line }] for the feed, once each
     BohemiaShelter.townSay(key, how)      a town's key as he reads it ('up' the map plate's CHURCH, 'the' in a sentence), one namer
     BohemiaShelter.rules()                the numbers and words (records/target/bb/shelter_line.json), these copies until it lands
   Words are attempts, draft:true. */
(function (root) {
  'use strict';
  var WK = 'bohemia.walked.v1', HK = 'bohemia.hired.v1', FA = 'bohemia.fight.after.v1';
  /* the copies until the file lands (THE SHELTER LINE gate holds them equal to records/target/bb/shelter_line.json) */
  var R = { owe: { first_night: 2, per_night: 2 }, gone_after_nights: 10, fault_window_days: 20,
    words: { head: 'AT THE SHELTER', sub: 'LEVEL {level}  ·  {nights}  ·  {town}', nights_one: 'ONE NIGHT', nights_many: '{n} NIGHTS',
      nights_none: 'FIRST NIGHT', where_here: 'HERE', owes: 'Owes the shelter {owes}.', owes_none: 'Owes nobody.',
      take: 'Take back', says: "Cot by the door at the shelter, one bowl a day. I owe them {owes}. Square it and I'm yours again, boss.",
      says_first: "I owe the shelter for one night, {owes}. Square it and I'm back.", says_fresh: "Somebody tapped the wrong name, boss. I've been waiting right here. Nobody owes nobody.",
      back: '{name} is back with you.', back_paid: '{name} is back with you. You paid the shelter {owes}.',
      back_gear: '{He} took {his} gear back out of the stash.', back_far: 'I sent word to {town}. {name} is back with you.', back_far_paid: 'I sent word to {town}. {name} is back with you. You paid the shelter {owes}.', full: 'No room: your company is full.',
      short: '{name} owes the shelter {owes}. You have {have}.',
      walks_to: '{He} walks to the shelter at {town}. Any town\'s hall can send for {him}.', walks_off: "{He} walks to the nearest town's shelter. Any town's hall can send for {him}.",
      gone: ['{name} left the line at {town}. Somebody saw {him} sign on with a salvage crew going north.', '{name} left the line at {town}. {He} took a seat on a bus out to Barstow and never wrote.',
        '{name} left the line at {town}. They found {him} under the overpass the next morning.'], feed_gone: '{line}' } };
  var READY = { file: false };
  function merge(j) {
    if (!j || typeof j !== 'object') return;
    ['owe'].forEach(function (k) { if (j[k] && typeof j[k] === 'object') R[k] = j[k]; });   /* EXACT ONE: no hunger: a file that still carries one is never read for it */
    ['gone_after_nights', 'fault_window_days'].forEach(function (k) { if (typeof j[k] === 'number') R[k] = j[k]; });
    if (j.words && typeof j.words === 'object') for (var w in j.words) R.words[w] = j.words[w];
    READY.file = true;
  }
  try {
    if (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined') {
      try { merge(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'records', 'target', 'bb', 'shelter_line.json'), 'utf8'))); } catch (e) {}
    } else if (root.fetch) {
      root.fetch((root.BOHEMIA_SHELTER_BASE || '../records/target/bb/') + 'shelter_line.json').then(function (r) { return r.ok ? r.json() : null; }).then(merge).catch(function () {});
    }
  } catch (e) {}

  function store() { try { return root.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null); } catch (e) { return null; } }
  function ls(k, d) { try { var s = store(); var v = JSON.parse((s && s.getItem(k)) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { var s = store(); if (s) s.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function up(n) { return String(n || '').trim().toUpperCase(); }
  function key(n) { try { if (root.BohemiaHireLock && root.BohemiaHireLock.key) return root.BohemiaHireLock.key(n); } catch (e) {} return up(n); }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? String(o[k]) : m; }); }
  function rows() { var w = ls(WK, []); return Array.isArray(w) ? w : []; }
  /* A TOWN AS HE READS IT (670(g)): the town is its outfit's seat and the map's plate says its key in capitals (CHURCH, CARTEL); one
     namer for every key (CUSTOM ONE's BohemiaHome.sayFaction: his own slot is his company, never 'Custom'). how 'up' for the card's
     plate-like line, 'the' inside a sentence ('the Church'; his own place by its name) */
  function townSay(k, how) {
    var s = String(k == null ? '' : k), H = root.BohemiaHome;
    try { if (s && H && H.sayFaction) { var t = H.sayFaction(s, { how: how === 'up' ? 'up' : null }), mine = H.isMine && H.isMine(s); return how === 'the' && !mine ? 'the ' + t : t; } } catch (e) {}
    return how === 'up' ? s.toUpperCase() : how === 'the' ? 'the ' + s : s;
  }
  /* only a man HE let go waits in a line: the crew screen's let-go (why 'let go', or none: every let-go before this file) */
  function his(w) { return !!(w && w.name && w.dismissed && (w.why == null || w.why === 'let go')); }
  function nights(w, day) { var s = w && w.line && w.line.since; return s == null ? 0 : Math.max(0, (day | 0) - (s | 0)); }
  function waiting(w, day) { return his(w) && !!(w.line && w.line.town) && !w.line.gone && nights(w, day) <= (R.gone_after_nights | 0); }
  function owes(w, day) { if (!w || (w.line && w.line.fresh)) return 0; var o = R.owe || {}; return Math.max(0, (o.first_night | 0) + (o.per_night | 0) * nights(w, day)); }
  /* EXACT ONE 12/17 (rule 670(h)): thin() is gone. The nights in the line take nothing off him. THE OLD HUNGER, kept here only to
     give it back to a man BUILD 12/16q to 12/17a took back thinner (thinOwed): a point of health and of endurance a night, six at most */
  var OLD_HUNGER = { hp: 1, fatigue: 1, most: 6 };
  function sexOf(w) { var k = w && (w.kept || w.hiredRow) || {}; if (k.woman || k.sex === 'f') return 'f'; return /woman|_f\d|female/.test(String((w && w.look) || '')) ? 'f' : 'm'; }
  function pron(w) { var f = sexOf(w) === 'f'; return { he: f ? 'she' : 'he', He: f ? 'She' : 'He', him: f ? 'her' : 'him', his: f ? 'her' : 'his' }; }
  /* what the fights remember of him: the newest row with his name (his level, his perks, his wound) */
  function lastFight(name) {
    var k = key(name), out = null;
    (ls(FA, []) || []).forEach(function (f) { ((f && f.rows) || []).forEach(function (r) { if (r && r.name && key(r.name) === k) out = { level: r.level, perks: r.perks, injury: r.injury || null, day: f.day }; }); });
    return out;
  }
  /* A MAN THE OLD LET-GO ERASED (before this file: no record kept, and the crew screen empties the fights' rows when it opens): the
     company book still knows every fight he stood in (bohemia.book.v1 fought, the last 800). He comes back at the level of the men who
     stood in most of his fights beside him (the median of their levels now, off the crew screen's record), never a number with
     nothing behind it; none known, level one. His perks were erased with him: his points come back to pick them again */
  function mateLevel(name) {
    var B = ls('bohemia.book.v1', null), K = up(name), F = B && Array.isArray(B.fought) ? B.fought.filter(function (f) { return f && Array.isArray(f.n) && f.n.indexOf(K) >= 0; }) : [];
    if (!F.length) return null;
    var cnt = {}; F.forEach(function (f) { f.n.forEach(function (n) { if (n && n !== K && n !== 'YOU') cnt[n] = (cnt[n] | 0) + 1; }); });
    var cl = ls('bohemia.climb.v1', {}) || {}, byUp = {}; Object.keys(cl).forEach(function (n) { if (cl[n] && !cl[n].dead) byUp[up(n)] = cl[n]; });
    var lv = Object.keys(cnt).filter(function (n) { return cnt[n] * 2 >= F.length && byUp[n] && (byUp[n].level | 0) > 0; }).map(function (n) { return byUp[n].level | 0; }).sort(function (a, b) { return a - b; });
    return lv.length ? { level: lv[Math.floor((lv.length - 1) / 2)], fights: F.length, mates: lv.length } : { level: null, fights: F.length, mates: 0 };
  }
  function levelOf(w) { var k = w.kept || {}, h = w.hiredRow || {}, f = lastFight(w.name) || {}, m = (!k.level && !f.level) ? mateLevel(w.name) : null;
    return (k.level | 0) || (f.level | 0) || (m && m.level | 0) || (h.level | 0) || 1; }

  /* ==== STATS BACK ONE 12/17 (ask row 1321, a bug under rule 670(c); Paolo 12/17 on GARRETT "HEADSMAN" GAINES back at LEVEL 11 with
     BLK 0, OFF 51, HP 59, MRK 33, AVD 1, NRV 32: 'Bro, how could you do this to me? The guys don't come back with their stats').
     MEASURED (records/BOHEMIA_STATS_BACK_ONE_HIS_NUMBERS_COME_BACK_12_17_26.md): rebuild() gave the fault's man his LEVEL (levelOf) and
     his last fight's perks, and nothing else of him: no stats rode in his hire, so the crew screen rolled him a level-one body
     (manOf) under a level-11 label, ten level-ups of numbers missing. NOW, in this order:
       found(name)      THE SEARCH: every key the game writes a man's numbers into by his name (the crew screen's record
                        bohemia.climb.v1, the fight's hand-over bohemia.company.v1, its bench bohemia.company.line.v1, and the copies
                        of both the bell keeps in bohemia.fight.start.v1); the highest level wins. Found: he comes back with exactly
                        those numbers (never their gear: the old let-go put what he wore in the stash, so it would be his twice).
                        bohemia.lastgame.v1 is never read: NEW GAME's copy is another company, a man of his name there is not him.
       levelsTaken()    NOTHING SURVIVED: every level-up he is missing (2 to his level) rolled through THE GAME'S OWN level-up,
                        engine/bohemia_roster.js levelUp (each of the eight on his star column, rules.json stat_gains_by_stars) and
                        raise (per_level.attributes_raised of them, four), the four his kind's plan names (the roster's ceiling, the
                        hall's calculator: the better of melee and gun on his stars, the origin door's 'levels taken' way), seeded by
                        his name so a reload never changes him.
       owedLevels()     A MAN ALREADY TAKEN BACK (his two veterans before this build): on the crew screen's load, a man back from the
                        fault's line (his hire row says back, and no record rode in it) is paid his missing level-ups ONCE on the
                        numbers he has now; the mark (taken) rides in his crew-screen record and his hire row, so it never runs
                        twice; his level and his perk points are never touched. ==== */
  var STATS8 = ['hp', 'fatigue', 'resolve', 'initiative', 'melee_skill', 'ranged_skill', 'melee_defense', 'ranged_defense'];
  function wholeStats(s) { return !!(s && typeof s === 'object' && STATS8.every(function (k) { return typeof s[k] === 'number' && isFinite(s[k]); })); }
  function glob(n) { try { if (root[n] != null) return root[n]; } catch (e) {} try { return typeof globalThis !== 'undefined' ? globalThis[n] : undefined; } catch (e) { return undefined; } }   /* a page's window, or a checker's global */
  function rosterOf() { try { var C = glob('BohemiaRoster'); return C && C.data && C.data.xp && typeof C.levelUp === 'function' && typeof C.raise === 'function' && typeof C.ceiling === 'function' ? C : null; } catch (e) { return null; } }
  function parse(v) { try { return typeof v === 'string' ? JSON.parse(v) : v; } catch (e) { return null; } }
  function found(name) {
    var K = up(name), got = [];
    var one = function (rec, from) {
      if (!rec || typeof rec !== 'object' || rec.dead || !wholeStats(rec.stats)) return;
      var r = { level: Math.max(1, rec.level | 0 || 1), xp: rec.xp == null ? null : rec.xp | 0, points: rec.points == null ? null : rec.points | 0, perks: Array.isArray(rec.perks) ? rec.perks.slice() : [],
        stats: {}, hurt: rec.hurt || null, mark: rec.mark || null, marks: rec.marks || null, rolls: Array.isArray(rec.rolls) ? rec.rolls.slice() : [], tally: rec.tally || null, from: from };
      STATS8.forEach(function (k) { r.stats[k] = rec.stats[k]; });
      if (Array.isArray(rec.traits)) r.traits = rec.traits.slice();
      got.push(r);
    };
    var climb = function (c, from) { c = parse(c); if (!c || typeof c !== 'object' || Array.isArray(c)) return; for (var n in c) if (up(n) === K) one(c[n], from); };
    var hand = function (co, from) { co = parse(co); if (!Array.isArray(co)) return; co.forEach(function (m) { if (m && m.name && up(m.name) === K) one(m, from); }); };
    var bench = function (l, from) { l = parse(l); if (!l || !Array.isArray(l.bench)) return; l.bench.forEach(function (b) { if (b && b.man && b.man.name && up(b.man.name) === K) one(b.man, from); }); };
    climb(ls('bohemia.climb.v1', null), 'bohemia.climb.v1');
    hand(ls('bohemia.company.v1', null), 'bohemia.company.v1');
    bench(ls('bohemia.company.line.v1', null), 'bohemia.company.line.v1');
    var fs = ls('bohemia.fight.start.v1', null), fk = fs && fs.keys;
    if (fk && typeof fk === 'object') { climb(fk['bohemia.climb.v1'], 'bohemia.fight.start.v1 climb'); hand(fk['bohemia.company.v1'], 'bohemia.fight.start.v1 company'); bench(fk['bohemia.company.line.v1'], 'bohemia.fight.start.v1 bench'); }
    if (!got.length) return null;
    got.sort(function (a, b) { return (b.level - a.level) || ((b.xp | 0) - (a.xp | 0)); });
    return got[0];
  }
  /* his missing level-ups, the game's own: man {stats, stars, level (the level his numbers stand at)}, to (his level), name (the seed).
     Returns { stats, from, to, kind, plan, gains:[{stat: +n}...] } or null on a page without the roster's numbers (the crew screen then
     pays them, owedLevels) */
  function levelsTaken(man, to, name) {
    var C = rosterOf(); if (!C || !man || !wholeStats(man.stats)) return null;
    var from = Math.max(1, man.level | 0 || 1), st = {}, stars = {}, s;
    to = to | 0; for (s in man.stats) st[s] = man.stats[s];
    for (s in (man.stars || {})) stars[s] = man.stars[s] | 0;
    var best = C.ceiling({ stats: st, stars: stars, level: from }), plan = (best && best.plan) || [];
    var R = C.rngOf('shelter:levels:' + up(name)), m = { name: String(name || ''), level: from, points: 0, stars: stars, stats: st, perks: [], rolls: [] }, gains = [];
    for (var l = from + 1; l <= to; l++) { C.levelUp(m, R); var got = C.raise(m, plan); if (!got) { m.rolls = []; break; } gains.push(got); }
    return { stats: st, from: from, to: m.level, kind: best && best.kind, plan: plan.slice(), gains: gains };
  }
  function plantOn(n) { if (glob('__PLANT_' + n)) return true; try { return !!(root.top && root.top !== root && root.top['__PLANT_' + n]); } catch (e) { return false; } }
  /* a hire row back from the fault's line: he came back with no record riding in it (a kept man always carries def.climb) */
  function faultBack(def) { return !!(def && !def.climb && (def.fault || (def.back != null && def.back !== false)) && (def.level | 0) > 1); }   /* EXACT ONE: a man whose record rode back (def.climb) is never 'owed' levels: his numbers are his own */
  /* the crew screen's man m (his numbers as they stand, his stars) and his hire row def: his missing level-ups once; true when paid.
     The caller saves (the crew screen's keep: m.taken rides in its record) and then marks the hire row (markTaken) */
  function owedLevels(m, def) {
    if (!m || !faultBack(def) || !wholeStats(m.stats)) return false;
    if ((def.levelsTaken || m.taken) && !plantOn('LEVELS_TWICE')) return false;   /* the gate's plant (P3): the mark ignored */
    if (plantOn('NO_LEVELS_BACK')) return false;   /* the gate's plant (P1): the levels never paid */
    var at = Math.max(1, def.statsAt | 0 || 1);   /* the level his numbers stand at: his hire's when it rode in his row, else one (a rolled body) */
    var r = levelsTaken({ stats: m.stats, stars: m.stars, level: at }, def.level | 0, m.name || def.name); if (!r) return false;
    m.stats = r.stats; m.taken = { from: at, to: r.to, kind: r.kind || null, by: 'crew', day: today(0) || null };
    return true;
  }
  /* the mark on his hire row, once; and the stars he was paid on (a hire row with none had the crew screen roll them by his place in
     the line, so they could move when the line did): his stars from now */
  function markTaken(name, taken, stars) {
    var h = ls(HK, []), k = key(name), hit = false; if (!Array.isArray(h)) return false;
    h.forEach(function (x) { if (x && x.name && key(x.name) === k && !x.levelsTaken) { x.levelsTaken = taken || { from: 1, to: x.level | 0 }; if (stars && typeof stars === 'object' && !x.stars) x.stars = JSON.parse(JSON.stringify(stars)); hit = true; } });
    if (hit) put(HK, h);
    return hit;
  }
  /* ==== end STATS BACK ONE's helpers (rebuild below uses them) ==== */

  /* ==== EXACT ONE 12/17 (VAMILY rule 670(h), ask row 1324; Paolo 12/17, after BUILD 12/17a rebuilt his two fault veterans' numbers:
     'Why cant their stats stay exactly the same??? Moving forward man wtf'). A MAN LET GO COMES BACK WITH EXACTLY THE NUMBERS HE LEFT
     WITH. MEASURED on his late save (records/BOHEMIA_EXACT_ONE_HE_COMES_BACK_EXACTLY_12_17_26.md): one night in the line took a point of
     health and of endurance (the hunger, now gone), the crew screen put the knife his hire row held at the post on him from nothing, and
     the armour and helmet he wore stayed in the stash. NOW:
       fromStash(stashed, gear)  his pieces the let-go put in the stash (kept.stashed, slot by slot) back on him: the same piece, else
                                 the same kind; a piece the company sold or gave away stays gone. Nothing doubled, nothing made.
       thinOwed(m, def)          AN OLD SAVE: a man BUILD 12/16q to 12/17a took back thinner (his hire row says back, his record rode in it,
                                 no backFrom: the take-back before this build) gets the drop back ONCE on the numbers he has now. How much:
                                 the take-back's own record first (the purse's line 'shelter:<name>', the price is 2 + 2 a night), else a
                                 copy of him from before he left (the same level, the six other numbers the same: the exact difference),
                                 else his nights from his last fight in the company book to the take-back; the old hunger: a point each a
                                 night, six at most. The mark (thinBack) rides in his crew-screen record and then his hire row
       markThinBack(name, mark)  the mark on his hire row once, and its numbers made whole too (so his record laid back on is whole) ==== */
  var BAG = 'bohemia.bag.v1';
  function bare(it) { var x = {}; for (var k in it) if (k !== 'keep') x[k] = it[k]; return JSON.stringify(x); }
  function fromStash(stashed, gear) {
    if (!stashed || typeof stashed !== 'object' || !gear) return [];
    var bag = ls(BAG, null); if (!Array.isArray(bag)) return [];
    var took = [];
    Object.keys(stashed).forEach(function (sl) {
      var want = stashed[sl]; if (!want || !want.id || gear[sl]) return;
      var i = -1, wb = bare(want);
      bag.forEach(function (it, j) { if (i < 0 && it && it.id === want.id && bare(it) === wb) i = j; });   /* the same piece, as it went in */
      if (i < 0) bag.forEach(function (it, j) { if (i < 0 && it && it.id === want.id && (it.kind || null) === (want.kind || null)) i = j; });   /* else the same kind (mended, or one of two) */
      if (i < 0) return;
      var it = bag.splice(i, 1)[0]; if (want.keep === undefined) delete it.keep; else it.keep = want.keep;   /* as he wore it: the stash's keep mark off */
      gear[sl] = it; took.push(sl);
    });
    if (took.length) put(BAG, bag);
    return took;
  }
  function up7(n, fb) {   /* a function the map's page holds, up the frames */
    try { for (var w = root, i = 0; w && i < 7; i++) { if (typeof w[n] === 'function') return w[n]; if (!w.parent || w.parent === w) break; w = w.parent; } } catch (e) {}
    return fb || null;
  }
  function keptBack(def) { return !!(def && def.climb && typeof def.climb === 'object' && def.back != null && def.back !== false && !def.backFrom && !def.found && !def.fault); }
  /* how many nights the old take-back thinned him for, and what it was read from */
  function oldNights(name, def, m) {
    var K = up(name), o = R.owe || {}, first = o.first_night | 0, per = o.per_night | 0;
    try { var pg = up7('purseGet'), pu = pg ? pg() : null, es = pu && Array.isArray(pu.entries) ? pu.entries : [];
      for (var i = es.length - 1; i >= 0; i--) { var e = es[i]; if (e && e.reason && up(String(e.reason).replace(/^shelter:/, '')) === K && /^shelter:/.test(e.reason) && per > 0) return { nights: Math.max(0, Math.round((Math.abs(e.amount) - first) / per)), from: 'the purse: ' + e.reason }; } } catch (e) {}
    if (m && wholeStats(m.stats)) {   /* a copy of him from before he left: the same level, the six others the same, health and endurance down by the same nights */
      var cands = [], climb = function (c, from) { c = parse(c); if (!c || typeof c !== 'object' || Array.isArray(c)) return; for (var n in c) if (up(n) === K && c[n]) cands.push([c[n], from]); };
      var hand = function (co, from) { co = parse(co); if (Array.isArray(co)) co.forEach(function (x) { if (x && x.name && up(x.name) === K) cands.push([x, from]); }); };
      var fs = ls('bohemia.fight.start.v1', null), fk = fs && fs.keys;
      if (fk && typeof fk === 'object') { climb(fk['bohemia.climb.v1'], 'the bell\'s copy of the crew screen'); hand(fk['bohemia.company.v1'], 'the bell\'s copy of the hand-over'); }
      for (var c = 0; c < cands.length; c++) { var x = cands[c][0], st = x.stats; if (!wholeStats(st) || (x.level | 0) !== (m.level | 0)) continue;
        var dh = st.hp - m.stats.hp, df = st.fatigue - m.stats.fatigue;
        if (dh > 0 && dh === df && dh <= OLD_HUNGER.most && STATS8.every(function (k) { return k === 'hp' || k === 'fatigue' || st[k] === m.stats[k]; })) return { nights: dh, from: cands[c][1], exact: true }; }
    }
    var B = ls('bohemia.book.v1', null), last = null, back = def.back | 0;
    if (B && Array.isArray(B.fought)) B.fought.forEach(function (f) { if (f && Array.isArray(f.n) && f.n.indexOf(K) >= 0 && f.d != null && (f.d | 0) <= back && (last == null || (f.d | 0) > last)) last = f.d | 0; });
    if (last != null) return { nights: Math.max(0, back - last), from: 'the company book: his last fight on day ' + last + ', taken back on day ' + back };
    return { nights: 0, from: 'nothing recorded' };
  }
  function thinOwed(m, def) {
    if (!m || !keptBack(def) || !wholeStats(m.stats)) return false;
    if ((def.thinBack || m.thinBack) && !plantOn('THIN_TWICE')) return false;   /* the gate's plant (P3): the mark ignored */
    var n = oldNights(m.name || def.name, def, m), hp = Math.min(OLD_HUNGER.most, OLD_HUNGER.hp * (n.nights | 0)), fat = Math.min(OLD_HUNGER.most, OLD_HUNGER.fatigue * (n.nights | 0));
    m.thinBack = { hp: hp, fatigue: fat, nights: n.nights | 0, from: n.from, day: today(0) || null };
    if (hp) m.stats.hp += hp; if (fat) m.stats.fatigue += fat;
    return true;
  }
  function markThinBack(name, mark) {
    var h = ls(HK, []), k = key(name), hit = false; if (!Array.isArray(h) || !mark) return false;
    h.forEach(function (x) { if (x && x.name && key(x.name) === k && !x.thinBack) { x.thinBack = mark;
      [x.stats, x.climb && x.climb.stats].forEach(function (st) { if (st && typeof st.hp === 'number') { st.hp += mark.hp | 0; st.fatigue += mark.fatigue | 0; } }); hit = true; } });
    if (hit) put(HK, h);
    return hit;
  }
  /* ==== end EXACT ONE's helpers ==== */

  /* the men with no town yet stand in this town's line */
  function claim(town, day) {
    if (!town) return 0; day = day | 0;
    var w = rows(), n = 0;
    w.forEach(function (r) {
      if (!his(r) || (r.line && (r.line.town || r.line.gone))) return;
      if (!r.kept) {   /* before this file: the fault's man, or a man let go long ago */
        var d0 = r.day == null ? null : +r.day;
        if (d0 != null && day - d0 > (R.fault_window_days | 0)) { r.line = { gone: day, quiet: true }; n++; return; }
        r.line = { town: String(town), since: day, fresh: true, fault: true }; n++; return;
      }
      r.line = r.line || {}; r.line.town = String(town); if (r.line.since == null) r.line.since = r.day == null ? day : r.day | 0; n++;
    });
    if (n) put(WK, w);
    return n;
  }
  function bat(n) { try { var M = root.BohemiaMoneyWords; if (M && M.bat) return M.bat(n); } catch (e) {} return n + (n === 1 ? ' battery' : ' batteries'); }
  function says(w, day) { var W = R.words, o = owes(w, day); if (w.line && w.line.fresh) return W.says_fresh; return fill(nights(w, day) < 1 ? W.says_first : W.says, { owes: bat(o) }); }
  function card(w, day, town) {
    var W = R.words, n = nights(w, day);
    return { key: 'back:' + key(w.name), name: String(w.name), look: w.look || (w.kept && w.kept.look) || (w.hiredRow && w.hiredRow.look) || null, level: levelOf(w), nights: n,
      nightsWord: n < 1 ? W.nights_none : n === 1 ? W.nights_one : fill(W.nights_many, { n: n }), owes: owes(w, day), fresh: !!(w.line && w.line.fresh),
      fault: !!(w.line && w.line.fault), says: says(w, day), sex: sexOf(w), left: Math.max(0, (R.gone_after_nights | 0) - n),
      town: String(w.line.town), here: town != null && up(w.line.town) === up(town) };
  }
  function here(town, day) {
    day = day | 0;
    return rows().filter(function (w) { return waiting(w, day) && up(w.line.town) === up(town); }).map(function (w) { return card(w, day, town); });
  }
  /* ANY HALL (670(g)): every man still waiting, whichever town's line he stands in; this town's first, then the man closest to leaving */
  function all(day, town) {
    day = day | 0;
    var out = rows().filter(function (w) { return waiting(w, day); }).map(function (w) { return card(w, day, town); });
    return out.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return (b[0].here - a[0].here) || (a[0].left - b[0].left) || (a[1] - b[1]); }).map(function (p) { return p[0]; });
  }
  /* his hire again: his hire's row, his crew-screen record riding in it (the crew screen lays it on when the climb has none of him) */
  function rebuild(w, day, t) {
    var k = w.kept || null, h = w.hiredRow || {}, def = {}, f = lastFight(w.name) || {}, fd = null;
    if (!k) { fd = found(w.name); if (fd) k = fd; }   /* STATS BACK ONE (ask row 1321): his real numbers, wherever they survived */
    for (var x in h) if (h[x] !== undefined) def[x] = h[x];
    def.name = String(w.name); def.look = w.look || (k && k.look) || h.look || null; def.back = day; def.dismissed = undefined;
    if (!def.hid) def.hid = 'h' + (Date.now ? Date.now().toString(36) : '0') + Math.random().toString(36).slice(2, 6);
    if (k) {
      if (k.bgId && !def.background) def.background = k.bgId;
      /* EXACT ONE 12/17 (rule 670(h)): every number EXACTLY as he left it; the nights take nothing (the hunger is gone) */
      if (k.stats) { def.stats = {}; for (var s in k.stats) def.stats[s] = k.stats[s]; }
      if (plantOn('THIN_BACK') && def.stats && t) { def.stats.hp = Math.max(1, def.stats.hp - Math.min(OLD_HUNGER.most, t.nights | 0)); def.stats.fatigue = Math.max(1, def.stats.fatigue - Math.min(OLD_HUNGER.most, t.nights | 0)); }   /* the gate's plant (gates/he_comes_back_exactly_gate.js P2): the thinning back */
      if (k.stars) def.stars = JSON.parse(JSON.stringify(k.stars)); if (k.trait) def.trait = k.trait; if (Array.isArray(k.traits)) def.traits = k.traits.slice();
      def.level = k.level | 0 || def.level || 1;
      var C0 = fd ? rosterOf() : null, kx = k.xp, kp = k.points | 0;
      if (fd) {   /* found: the fight's hand-over keeps no XP and no points; his level's own, less the perks he holds (the roster's one count) */
        def.found = fd.from;
        if (kx == null && C0 && C0.xpFor) kx = C0.xpFor(def.level);
        if (k.points == null) kp = C0 && C0.pointsAt ? Math.max(0, C0.pointsAt(def.level) - (k.perks || []).length) : 0;
      }
      var wear = fd ? null : (k.gear ? JSON.parse(JSON.stringify(k.gear)) : null);   /* found: never his gear (the old let-go stowed it: his twice) */
      def.climb = { xp: kx, level: def.level, points: kp, perks: Array.isArray(k.perks) ? k.perks.slice() : [], stats: def.stats ? JSON.parse(JSON.stringify(def.stats)) : (k.stats || null), gear: wear,
        hurt: k.hurt || null, mark: k.mark || null, marks: k.marks || null, rolls: Array.isArray(k.rolls) ? k.rolls.slice() : [], tally: k.tally || null };
      if (plantOn('KEPT_TRIP_CHANGES') && def.climb.stats && typeof def.climb.stats.melee_skill === 'number') def.climb.stats.melee_skill += 1;   /* the gate's plant (P2 of HIS STATS COME BACK, P1 of HE COMES BACK EXACTLY): the trip changed a kept man's number */
      /* EXACT ONE: HIS PIECES IN THE STASH GO BACK ON HIM. The let-go put what he wore in the stash (kept.stashed, slot by slot, as each
         piece was); the ones still there go back on him (the same piece, else the same kind), the rest stay where the company put them:
         nothing doubled, nothing made. Found men never (the old let-go kept no list) */
      if (!fd && k.stashed) { def.climb.gear = def.climb.gear || {}; var took = fromStash(k.stashed, def.climb.gear); if (took.length) def.climb.fromStash = took; }
      /* the hire row says the SAME man (what the fight reads for a man the crew screen has not kept yet, engine/bohemia_hire_lock.js
         company): his perks, his scars, the gear on him by id. MEASURED 12/17: the hire row kept the knife he held at the post the day he
         was hired, so the crew screen put a knife on him from nothing (and the fight handed him his place's kit and picked his perks) */
      def.perks = def.climb.perks.slice(); if (def.climb.marks || def.climb.mark) def.marks = def.climb.marks || [def.climb.mark];
      var gw = def.climb.gear || {}, gid = function (it) { return it && it.id ? it.id : null; };
      def.gear = { main: gid(gw.main), off: gid(gw.off), body: gid(gw.body), head: gid(gw.head) };
    } else {   /* the fault's man: what survived of him, fresh */
      def.level = levelOf(w); def.fault = true;
      if (Array.isArray(f.perks) && f.perks.length) def.perks = f.perks.slice();
      /* STATS BACK ONE (ask row 1321): nothing of his numbers survived, so a real man of his level: his body (his hire's numbers, at his
         hire's level; none kept, the roster rolls him one the way the crew screen would) and every level-up he is missing, the game's
         own roll. A page without the roster's numbers leaves def.levelsTaken unset and the crew screen pays them (owedLevels) */
      var C = rosterOf(), at = 1;
      if (wholeStats(def.stats)) at = Math.max(1, h.level | 0 || 1);
      else if (C && C.manOf && C.data.backgrounds && C.data.ours) { try { var body = C.manOf({ name: def.name, look: def.look, background: def.background }, 0); def.stats = body.stats; def.stars = def.stars || body.stars; } catch (e) {} }
      if (wholeStats(def.stats)) def.statsAt = at;
      var lt = wholeStats(def.stats) && def.level > at && !plantOn('NO_LEVELS_BACK') ? levelsTaken({ stats: def.stats, stars: def.stars, level: at }, def.level, def.name) : null;
      if (lt) {
        def.stats = lt.stats; def.levelsTaken = { from: at, to: lt.to, kind: lt.kind || null, by: 'shelter', day: day };
      }
    }
    def.hired = true;
    return def;
  }
  function takeBack(name, day, from) {
    day = day | 0; var w = rows(), k = key(name), i = -1;
    w.forEach(function (r, j) { if (i < 0 && waiting(r, day) && key(r.name) === k) i = j; });
    if (i < 0) return null;
    var r = w[i], o = owes(r, day), n = nights(r, day), def = rebuild(r, day, { nights: n });
    var town = String((r.line && r.line.town) || ''), far = from != null && !!town && up(town) !== up(from), W = R.words;   /* another town's man: the keeper sent word (670(g)) */
    def.backFrom = { nights: n, owes: o, day: day, town: town || null, from: from == null ? null : String(from) };   /* EXACT ONE: what the take-back was, on his row (the old one recorded nothing, so an old save's nights had to be dug for) */
    w = w.filter(function (x) { return !(x && x.dismissed && key(x.name) === k); }); put(WK, w);   /* out of the let-go list first, or the hire lock scrubs him */
    var h = ls(HK, []); if (!Array.isArray(h)) h = [];
    h = h.filter(function (x) { return !(x && x.name && key(x.name) === k); }); h.push(def); put(HK, h);
    try { root.__SHELTER_BACK = { name: def.name, owes: o, nights: n, day: day, fromStash: (def.climb && def.climb.fromStash) || [], n: ((root.__SHELTER_BACK && root.__SHELTER_BACK.n) | 0) + 1 }; } catch (e) {}
    try { if (root.dispatchEvent && root.CustomEvent) root.dispatchEvent(new root.CustomEvent('bohemia:company', { detail: { what: 'back', name: def.name } })); } catch (e) {}
    var said = far ? fill(o ? W.back_far_paid : W.back_far, { name: def.name, owes: bat(o), town: townSay(town, 'the') }) : fill(o ? W.back_paid : W.back, { name: def.name, owes: bat(o) });
    if (def.climb && def.climb.fromStash && def.climb.fromStash.length && W.back_gear) said += ' ' + fill(W.back_gear, pron(r));   /* EXACT ONE: his pieces came back out of the stash, so the stash is smaller and he says why */
    return { def: def, owes: o, nights: n, name: def.name, town: town, far: far, fresh: !!(r.line && r.line.fresh), words: said };
  }
  function seedOf(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; }
  /* the men whose nights ran out leave the line; each said once, where he went */
  function night(day) {
    day = day | 0; var w = rows(), out = [], G = R.words.gone || [];
    w.forEach(function (r) {
      if (!his(r) || !r.line || !r.line.town || r.line.gone) return;
      if (nights(r, day) <= (R.gone_after_nights | 0)) return;
      var line = fill(G.length ? G[seedOf(r.name + ':' + r.line.town) % G.length] : '{name} left the line at {town}.', Object.assign({ name: r.name, town: townSay(r.line.town, 'the') }, pron(r)));   /* 'at the Church', never the bare key (670(g)) */
      r.line.gone = day; r.line.where = line; out.push({ name: r.name, town: r.line.town, line: line });
    });
    if (out.length) put(WK, w);
    return out;
  }
  /* ONE DAY FOR THE LINE: the map's own (loopDay, DAY.day), up the frames; the crew screen's door and the town each carried another */
  function today(fallback) {
    try { for (var w = root, i = 0; w && i < 7; i++) { if (typeof w.loopDay === 'function') { var d = w.loopDay() | 0; if (d > 0) return d; }
      var f = w.document && w.document.getElementById && w.document.getElementById('cityFrame'); if (f && f.contentWindow && typeof f.contentWindow.loopDay === 'function') { var d2 = f.contentWindow.loopDay() | 0; if (d2 > 0) return d2; }
      if (!w.parent || w.parent === w) break; w = w.parent; } } catch (e) {}
    return fallback | 0;
  }
  function rules() { return R; }
  var API = { found: found, levelsTaken: levelsTaken, owedLevels: owedLevels, markTaken: markTaken, faultBack: faultBack, STATS8: STATS8, mateLevel: mateLevel, today: today, claim: claim, here: here, all: all, townSay: townSay, owes: owes, takeBack: takeBack,
    fromStash: fromStash, keptBack: keptBack, oldNights: oldNights, thinOwed: thinOwed, markThinBack: markThinBack, OLD_HUNGER: OLD_HUNGER, night: night, rules: rules, nights: nights, lastFight: lastFight, READY: READY, words: function () { return R.words; }, fill: fill };
  root.BohemiaShelter = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : this);
