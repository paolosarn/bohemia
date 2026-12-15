/* ============================================================================
   BOHEMIA -- THE ROSTER (RUN TWO, row [the roster screen], 10/9/26)

   One place that turns a crew entry into a whole man: his background (Battle Brothers'
   backgrounds.json, the wiki's attribute ranges), his rolled stats and their STARS, his gear
   as items the bag and the shops already speak, his look from the fight's own people sheets
   (slices/fight_people/, rule 69: every character from the bank), his one pain line. The roster
   screen draws it; the settlement's hall shows the same card before you pay (Grok's 'see the
   hire', in VOTE). The fight reads the formation the roster hands it (COMBAT [your formation]:
   {front:[crew index|null x9], back:[...]}).

   Numbers are the wiki's where the repo has them (records/target/bb/). THE STAR RULE is not in
   the repo's wiki text, so it is ours and marked: up to three stats get one to three stars,
   one star likeliest. Pain lines are draft:true attempts (WORDS owns the voice).
   ========================================================================== */
(function (root) {
  'use strict';
  var D = { ours: null, backgrounds: null, armor: null, weapons: null, people: null };
  var STATS = ['hp', 'fatigue', 'resolve', 'initiative', 'melee_skill', 'ranged_skill', 'melee_defense', 'ranged_defense'];
  /* STATS ONE (VAMILY rule 615): the words he reads are the BOHEMIAN names, the one table's (engine/bohemia_stats.js NAME); the
     keys and the dice's order above stay */
  var STAT_NAME = { hp: 'HEALTH', fatigue: 'ENDURANCE', resolve: 'NERVE', initiative: 'INITIATIVE', melee_skill: 'OFFENSE',
    ranged_skill: 'MARKSMANSHIP', melee_defense: 'BLOCK', ranged_defense: 'AVOIDANCE' };
  /* the job names COMBAT gave the weapon classes (ours.json weapon_jobs), and plain ones for the rest */
  var CLASSNAME = { dagger: 'pistol', mace: 'pipe', hammer: 'sledge', crossbow: 'rifle', firearm: 'shotgun', throwing: 'bottles',
    throwable_item: 'bottles', sword: 'machete', axe: 'fire axe', spear: 'rebar spear', cleaver: 'cleaver', flail: 'chain',
    polearm: 'pole hook', bow: 'compound bow' };
  var PAIN = { /* draft:true, one line each, said like a person, never a stat */
    sellsword: 'Fought for whoever paid in batteries. Nobody paid twice.',
    militia: 'Held a street for a block that does not exist any more.',
    brawler: 'Knuckles that set wrong and a grin that never did.',
    retired_soldier: 'Came home after the dollar died and there was no home.',
    thief: 'Took a man\'s last cell once. Still hears him asking for it.',
    farmhand: 'Grew squash in a dry wash until the well went salt.',
    beggar: 'Sat on the same corner for six years. Somebody else has it now.',
    _: 'Does not talk about before. You do not ask.' };
  /* EYES [eyes: you the companion] (rule 150, 10/24: 'YOU and DESI carry the same line'): a man with no line of his own draws one
     from this pool by his name, and the crew screen never shows two men the same line (draft:true); YOU have your own, in
     the second person, because the card is about you */
  var PAIN_POOL = ['Does not talk about before. You do not ask.', 'Keeps a dead phone in his pocket and charges it anyway.',
    'Walked in off the salt flats in somebody else\'s boots.', 'Counts every battery twice and trusts nobody who counts once.',
    'Lost a brother in the water lines. Drinks slow because of it.', 'Sleeps sitting up, facing the door.',
    'Fixed slot machines on the Strip once. Fixes guns now.', 'Laughs at the wrong moment and never says why.'];
  var PAIN_YOU = 'You came in off the road with what you carry. Nobody here knows your name yet.';
  /* OUR NAMES FOR THEIR BACKGROUNDS (EYES [eyes: the BB names], rule 150; his 9/28: 'our own way, never a rip-off'): the
     wiki's 77 backgrounds keep their numbers and their ids (the data and the fight read those); what a player reads is ours,
     the valley's own trades in 2050, each the same lesson in our skin (draft:true, WORDS may rename any). A plain English
     trade the wiki happens to share (a butcher, a miner, a thief) keeps its plain word. */
  var BG_NAME = { adventurous_noble: 'casino heir', anatomist: 'body broker', apprentice: 'shop kid', assassin: 'contract man',
    southern_assassin: 'border knife', barbarian: 'desert wild', bastard: 'casino bastard', beast_slayer: 'lab hunter', beggar: 'corner sitter',
    belly_dancer: 'lounge dancer', bowyer: 'bow maker', caravan_hand: 'convoy hand', companion_2hand: 'old friend', companion_1hand: 'old friend',
    companion_ranged: 'old friend', converted_crusader: 'lapsed preacher', cripple: 'busted up', crusader: 'church gun', cultist: 'static listener',
    daytaler: 'day hire', disowned_noble: 'cut-off heir', regent_in_absentia: 'lost mayor', eunuch: 'cut man', executioner: 'hangman',
    farmhand: 'dry-farm hand', fisherman: 'lake fisher', flagellant: 'penitent', monk_turned_flagellant: 'burned-out penitent', gladiator: 'pit fighter',
    graverobber: 'grave picker', hedge_knight: 'road knight', historian: 'archivist', houndmaster: 'dog man', indebted: 'debtor',
    barbarian_indebted: 'wild debtor', southern_indebted: 'border debtor', juggler: 'street act', killer_on_the_run: 'man on the run',
    king_s_guard: 'casino guard', lindwurm_slayer: 'big-game hunter', lumberjack: 'salvage cutter', manhunter: 'bounty hunter', mason: 'block layer',
    messenger: 'runner', militia: 'block watch', miller: 'grain man', minstrel: 'lounge singer', monk: 'chapel keeper', pacified_flagellant: 'quiet penitent',
    melee_nomad: 'dune rider', ranged_nomad: 'dune shooter', oathtaker: 'oath keeper', orc_slayer: 'machine breaker', pimp: 'strip hustler',
    retired_soldier: 'old guard', sellsword: 'gun for hire', servant: 'house help', shepherd: 'goat herder', squire: 'gun bearer',
    swordmaster: 'blade master', vagabond: 'drifter', witchhunter: 'static hunter', raider: 'road raider' };   /* the last two: HIRES 11/3 (the rare men, rule 351(a)) */
  /* A TWO-HANDER WEARS ITS OWN NAME (RUN TWO [a two-hander wears its own name], rule 194, Paolo 10/25: 'I can't make a spear shield
     wall anymore... I tried to put the spear in the shield and it kept saying this shield was like both hands'). MEASURED (the
     coordinator): nobody made the shield two-handed; the NAME did it. Every spear row was a 'rebar spear', and the class holds the
     two-handed Warfork and Spetum, so a 'solid rebar spear' was either a one-hander or a two-hander; nine classes mixed hands under
     one word. Battle Brothers names a two-hander for what it is (Two-Handed Hammer, Two-Handed Mace, Warfork) and its tooltip says
     Two-Handed before you equip it. NOW, in a class that holds both, a two-handed row is a 'two-hand' one (draft:true, WORDS may
     better it), and its quality word ranks it among its own kind, so no name is ever shared across hands; a class that is all one
     kind (the rifle, the shotgun, the bow, the pole hook) keeps its word. One place: the shop, the crew screen, the loot and the
     hall all name a weapon here. */
  var MIXED = null;
  function mixedClasses() {
    if (MIXED) return MIXED; var seen = {}; MIXED = {};
    ((D.weapons && D.weapons.rows) || []).forEach(function (r) { if (r.armory) return; var c = r['class']; seen[c] = seen[c] || {}; seen[c][handsOfRow(r)] = 1; });
    Object.keys(seen).forEach(function (c) { if (seen[c][1] && seen[c][2]) MIXED[c] = true; });
    return MIXED;
  }
  /* FIXES 11/9 (ask row 537, rule 424(c), EYES 11/8: a 'solid two-hand machete' on the one-hand machete's picture). A weapon is called by the OBJECT THE FIGHT DRAWS (slices/rig_melee/rig_melee.json by_class and two_by_class, WEAPONS 11/7): a two-handed sword is the claymore, a two-handed cleaver the ditch blade, a two-handed chain the tow chain, a two-handed mace or hammer the sledge, a two-handed spear the pole hook, a one-handed axe the hatchet, a one-handed hammer or pick the framing hammer. 'two-hand' is left only where no second object exists. The gate THE FOURTEEN EYES FOUND F537 holds every copy of this table to the fight's. */
  var OBJ1 = { axe: 'hatchet', hammer: 'framing hammer' }, OBJ2 = { sword: 'claymore', cleaver: 'ditch blade', flail: 'tow chain', mace: 'sledge', hammer: 'sledge', axe: 'fire axe', spear: 'pole hook', polearm: 'pole hook' };
  function classWord(cls, hands) { return hands === 2 ? (OBJ2[cls] || ((mixedClasses()[cls] ? 'two-hand ' : '') + (CLASSNAME[cls] || cls))) : (OBJ1[cls] || CLASSNAME[cls] || cls); }
  /* the shop's full name: the quality word by the row's rank by value among the rows of its class that take the same hands */
  function weaponName(r) {
    if (r.armory) return r.armory.name;   /* __THE_ARMORY__ (rule 302): the valley's own piece wears its own name, never ranked in its class */
    var h = handsOfRow(r), same = ((D.weapons && D.weapons.rows) || []).filter(function (x) { return !x.armory && x['class'] === r['class'] && handsOfRow(x) === h; }).sort(function (a, b) { return a.value - b.value; });
    var q = same.indexOf(r) / Math.max(1, same.length - 1);
    return (q < .34 ? 'beat-up' : q < .67 ? 'solid' : 'good') + ' ' + classWord(r['class'], h);
  }
  function bgName(id, fallback) { return BG_NAME[id] || String(fallback || id || '').replace(/\s*\(((1|2)\s*hand|ranged)\)/i, '').replace(/_/g, ' '); }
  function seed(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(s) { var x = s >>> 0 || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; }
  function priceOf(v) { return Math.max(1, Math.round((v || 0) / 10)); }

  function load(base, opts) {
    base = base || '../records/target/bb/';
    function j(u) { return fetch(u).then(function (r) { return r.json(); }); }
    /* opts.people === false: a screen that draws every person as a 3D model (the settlement, rule 121(e)) never asks for the old
       flat sheets' index; a look is then known by its own name (lookFor) */
    return Promise.all([j(base + 'ours.json'), j(base + 'backgrounds.json'), j(base + 'armor.json'), j(base + 'weapons.json'),
      opts && opts.people === false ? Promise.resolve(null) : j('fight_people/fight_people.json').catch(function () { return null; }),
      j(base + 'rules.json'), j(base + 'perk_translation.json'),
      j(base + 'perks.json').catch(function () { return null; }), j(base + 'armour_names.json').catch(function () { return null; }),   /* __THE_SHOP_SAYS_WHAT_IT_DOES__ */
      j(base + 'recruit_ceiling.json').catch(function () { return null; }),   /* __THE_BEST_RECRUIT_AT_THE_TOP__ */
      j(base + 'implant_perks.json').catch(function () { return null; })])   /* PERKS 5: THE PART BRINGS ITS PERK */
      .then(function (a) { D.ours = a[0]; D.backgrounds = a[1]; D.armor = a[2]; D.weapons = a[3]; D.people = a[4];
        D.xp = a[5].experience; D.perkRows = a[6].rows; D.rules = a[5]; D.perks = a[7]; D.names = a[8]; D.ceiling = a[9]; D.implantPerks = a[10]; return D; });
  }
  function bgRow(id) { var rs = (D.backgrounds && D.backgrounds.rows) || []; for (var i = 0; i < rs.length; i++) if (rs[i].id === id) return rs[i]; return null; }
  function armourName(kind, dur) {
    if (kind === 'head') return dur < 40 ? 'a rag hood' : dur < 100 ? 'a hard hat' : dur < 180 ? 'a riot helmet' : 'a full riot helm';
    if (kind === 'shields') return dur < 40 ? 'a car door' : 'a riot shield';
    return dur < 40 ? 'a work jacket' : dur < 100 ? 'a padded vest' : dur < 180 ? 'a plate carrier' : 'full riot armour';
  }
  /* __THE_SHOP_SAYS_WHAT_IT_DOES__ (RUN TWO, rule 202(d)): every shield, armour and helmet row its own name
     (records/target/bb/armour_names.json, draft:true), the object it is drawn as still in it; the bucket when the file is not read */
  function ownName(kind, row) {
    var k = kind === 'shield' ? 'shields' : kind, N = D.names && D.names[k];
    return (N && row && N[row.id]) || armourName(k, row ? row.durability : 0);
  }
  /* an item the bag, the shops and the roster all speak: {id, kind, name, was, price, nums} */
  function itemOf(kind, id) {
    if (!id) return null;
    if (kind === 'weapon') {
      var rows = (D.weapons && D.weapons.rows) || [], r = null;
      for (var i = 0; i < rows.length; i++) if (rows[i].id === id) r = rows[i];
      if (!r) return null;
      var c = r.armory ? r.armory.name : classWord(r['class'], handsOfRow(r));   /* __A_TWO_HANDER_WEARS_ITS_OWN_NAME__; __THE_ARMORY__ its own name */
      /* FIXES 11/9 (ask row 529, EYES 11/8: the pistol read 'dmg 15-35' on its line and 30-45 on its card): the line is the damage the
         fight rolls (a pistol's is the shot it fires, ours.pistol_shot), never its unused dagger row's */
      var f = fightWeapon(id) || r;
      return { id: r.id, kind: 'weapon', cls: r['class'], name: c, was: r.name, price: priceOf(r.value), hands: handsOfRow(r), draws: (r.armory && r.armory.draws) || null, named: !!(r.armory && r.armory.named),   /* ARMORY 5: a named piece's picture */
        nums: 'dmg ' + f.damage_min + '-' + f.damage_max + (f.range_max ? '  reach ' + f.range_max : '') };
    }
    var list = kind === 'head' ? D.armor.head : kind === 'shield' ? D.armor.shields : D.armor.body, a = null;
    for (var k = 0; k < list.length; k++) if (list[k].id === id) a = list[k];
    if (!a) return null;
    return { id: a.id, kind: kind, name: ownName(kind, a), was: a.name, price: priceOf(a.value),
      nums: 'holds ' + a.durability + (a.fatigue != null ? '  weight ' + Math.abs(a.fatigue) : '') };
  }
  /* a man from a crew entry: stats rolled in his background's wiki range, stars on up to three */
  /* ONE MAN, ONE LOOK (RUN TWO [eyes: one man, one look], 10/19, rule 120(d); EYES measured 10 of 11 crew men wearing
     another man's face: this file walked fight_people.json's cast order, the fight walks ours.json people_looks.crew, and
     the two orders differ). A man keeps the look he came with (a saved company, the hall's man); else man i wears the
     fight's own list at i, the same list the fight reads, so the crew screen, the scavenge sheet, the hall and the fight
     dress him alike. The company carries the look (company() below) so a death or a new order never moves him. */
  /* YOUR MAIN GUY (RUN THREE [make your main guy], rule 263(b)): the man he made in the barber's chair before the game began,
     written once (localStorage bohemia.main.v1, engine/bohemia_main_man.js); with none, the origin's own ('you', his crew name) */
  function mainMan() { try { var m = JSON.parse(root.localStorage.getItem('bohemia.main.v1') || 'null'); return m && m.look ? m : null; } catch (e) { return null; } }
  function lookFor(def, i) {
    if (def.main) { var mm = mainMan(); return (mm && mm.look) || 'you'; }
    /* a rolled person is known too (THE FACE IS HIS OWN FACE, RUN TWO 10/24: your eleven and every hire are the valley's rolled
       people, person_<gang>_<n>, whose body and face are their own renders, not a sheet in fight_people) */
    var known = function (l) { return !!(l && (!D.people || D.people.looks[l] || /^person_[a-z]+_\d+$/.test(l))); };
    if (known(def.look)) return def.look;
    var pl = D.ours && D.ours.people_looks, crew = ((pl && (pl.value || pl).crew) || []).filter(function (l) { return l !== 'you'; });
    var fight = ((pl && (pl.value || pl).crew) || [])[i];
    if (known(fight) && fight !== 'you') return fight;
    if (crew.length) return crew[(i - 1 + crew.length * 8) % crew.length];   /* past the list: its own men again, never YOU's body */
    var looks = D.people ? Object.keys(D.people.looks).filter(function (l) { return /^cast_/.test(l); }) : [];
    return looks.length ? looks[i % looks.length] : 'you';
  }
  /* __NO_MAN_WEARS_A_WOMANS_NAME__ (RUN TWO [eyes: the Block Watch's names], rule 203: 'never a man's sprite with a woman's name';
     EYES 10/26: the Block Watch's twelve are men's bodies and four wore women's names, TINA, MARISOL, LUPE and NENA, the armourer's
     card said 'ON MARISOL, it suits him best'). The crew list's names (ours.json crew) stay as written; a man whose body is a man's
     (every body on the master rig until CHARACTER builds a woman's, sex 'f') is called by a man's name of the same sound
     (draft:true, WORDS may better them), and keeps the old one as 'was' so a save made before still finds his climb */
  var MEN_FOR = { TINA: 'TITO', MARISOL: 'MARCOS', LUPE: 'LALO', NENA: 'NENO' };
  function bodyIsAMans(look) { var M = root.BOHEMIA_PEOPLE_MIX; if (!M || !M.people || !look) return true; for (var i = 0; i < M.people.length; i++) if (M.people[i].look === look) return M.people[i].sex !== 'f'; return true; }
  function nameFor(name, look) { if (!name) return name; var m = String(name).match(/^(.*?)( II)?$/), base = m[1]; return MEN_FOR[base] && bodyIsAMans(look) ? MEN_FOR[base] + (m[2] || '') : name; }
  function manOf(def, i) {
    var bg = bgRow(def.background) || { id: def.background, name: def.background, stats: D.backgrounds.base_stats.stats, daily_wage: 10 };
    var R = rng(seed((def.name || 'man') + ':' + i)), st = {}, stars = {};
    STATS.forEach(function (k) { var rg = (bg.stats && bg.stats[k]) || [0, 0]; st[k] = Math.round(rg[0] + R() * (rg[1] - rg[0])); });
    stars = talents(R);   /* EXACTLY THREE TALENTS (TUNING 10/25, rule 184(b)): the one roll below */
    var rowsW = D.ours.weapon_rows && D.ours.weapon_rows.value || {};
    var jobs = def.jobs || [], main = null, off = null;
    jobs.forEach(function (jb) { var it = itemOf(jb === 'car_door' ? 'shield' : 'weapon', rowsW[jb]); if (!it) return; if (it.kind === 'shield') off = it; else if (!main) main = it; });
    /* RUN TWO rule 202(d): the door he starts with wears its row's own name (the shop's, the stash's), never the bucket word */
    if (main && off && twoHanded(main)) off = null;   /* TWO HANDS: a long gun leaves no hand for the door */
    var look = lookFor(def, i), mm = def.main ? mainMan() : null, nm = mm && mm.name ? String(mm.name) : nameFor(def.name, look);
    return { id: 'm' + i, idx: i, name: nm, was: nm !== def.name ? def.name : undefined, main: !!def.main, background: bg.name || bg.id, bgId: bg.id,
      level: 1, xp: 0, points: extraOf(def), stats: st, stars: stars, perks: [], wage: Math.max(1, Math.round((bg.daily_wage || 10) / 10)),   /* PERKS TEN: the main character's main-quest point, from the book (0 for every other man) */
      gear: { main: main, off: off, body: itemOf('body', def.body), head: itemOf('head', def.head) },
      look: look,
      pain: def.main ? PAIN_YOU : PAIN[bg.id] || PAIN_POOL[seed(String(def.name || i)) % PAIN_POOL.length], draft: true };
  }
  /* ==== THE STARS (PERKS SEVEN, 12/6; VAMILY rule 541, Paolo 12/6: 'the amount of stars next to a certain skill, you get more,
     right?'; records/BOHEMIA_PERKS_SEVEN_THE_STARS_LEAD_THE_LEVEL_UP_12_6_26.md). A man's talents are rolled ONCE, when he is made,
     the Battle Brothers way (the wiki's Talents page): three of the eight at rules.json talent_star_odds, 60/30/10, his for life
     (rule 531(b)). THE ONE ROLL every door that makes a man without stars of its own calls (the crew's own men here, a man who
     joins on the road: slices/bohemia_road_events.js; an old road man mended once: engine/bohemia_hire_lock.js repair()). R: a
     function giving [0, 1). MEASURED 12/6 in play: a road man came with none and climbed on the no-star column for life. ==== */
  /* ==== THE GUARD STARS (RECRUITS ONE, 12/12; VAMILY rule 610, Paolo: 'when I'm recruiting people, I wanna see like a 10 or 15%
     increase in people that have stars in their ranged defense and melee defense category, especially if they're gonna be the best
     recruit of the settlement'; records/BOHEMIA_RECRUITS_ONE_THE_GUARD_STARS_12_12_26.md). THE ONE ROLL: every door that deals a man
     his three talents calls talents() (the crew's own men here, the road's joiner, an old road man mended, the hall's post with its
     own lead star; the origin door holds a copy of these lines, gates/the_guard_stars_gate.js holds them equal). Battle Brothers deals
     three of the eight 'completely randomly'; ours leans: each pick is weighed by rules.json experience.talent_star_lean weights (a
     defence a little over one, every other stat one), so a star lands in melee or ranged defence about an eighth more often and every
     other stat keeps nearly its old share. The count is still 60/30/10. lead: a star the door already dealt ({k, n}, the hall's post),
     kept, the other two rolled beside it. The same numbers are built in (LEAN_DEF) for a page that has not read the table yet. ==== */
  var LEAN_DEF = { weights: { melee_defense: 1.22, ranged_defense: 1.22 }, best: { melee_defense: 0.65, ranged_defense: 0.28 } };
  function lean() { var v = D.xp && D.xp.talent_star_lean && D.xp.talent_star_lean.value; return v && v.weights ? v : LEAN_DEF; }
  function starPick(u, pool, W) {
    var w = function (k) { var v = W && W[k]; return v != null && v >= 0 ? +v : 1; }, t = 0, i;
    for (i = 0; i < pool.length; i++) t += w(pool[i]);
    var x = u * t; for (i = 0; i < pool.length; i++) { x -= w(pool[i]); if (x < 0) return pool[i]; }
    return pool[pool.length - 1];
  }
  function talents(R, lead) {
    var O = (D.xp && D.xp.talent_star_odds && D.xp.talent_star_odds.value) || { '1': .6, '2': .3, '3': .1 }, W = lean().weights, pool = STATS.slice(), out = {}, s = 0;
    if (lead && lead.k && pool.indexOf(lead.k) >= 0) { pool.splice(pool.indexOf(lead.k), 1); out[lead.k] = lead.n | 0 || 1; s = 1; }
    for (; s < 3; s++) { var k = starPick(R(), pool, W), q = R(); pool.splice(pool.indexOf(k), 1); out[k] = q < O['1'] ? 1 : q < O['1'] + O['2'] ? 2 : 3; }
    return out;
  }
  /* THE TOWN'S BEST MAN GETS A SECOND CHANCE AT A GUARD STAR (rule 610, 'especially if they're gonna be the best recruit of the
     settlement'). man: {stats, stars, level}, the man the hall puts on top (its best ceiling); keep: a stat whose star stays put
     (the post's own lead star, which lifted his roll). For each defence he has no star in, melee first, at that defence's chance
     (talent_star_lean best: {melee_defense, ranged_defense}), one of his stars on a stat his kind's ceiling never counts (never a
     defence, never keep) moves there, its count kept; one move at most. Three stars still, and his ceiling never falls (the stat
     it left counted nothing for his kind), so he stays on top. Returns {from, to, n} or null. The hall calls it once a roll of men,
     before any card is drawn, and the same way for its reference roll. */
  function guardPick(man, R, keep) {
    var b = lean().best || {}, st = man && man.stars, G = ['melee_defense', 'ranged_defense'];
    if (!st) return null;
    var lacks = G.filter(function (k) { return !((st[k] | 0) > 0) && +b[k] > 0; });
    if (!lacks.length) return null;   /* a star in each defence already (or no chance at all): nothing moves */
    var plan = planFor(ceiling(man).kind), from = STATS.filter(function (k) { return (st[k] | 0) > 0 && k !== keep && G.indexOf(k) < 0 && plan.indexOf(k) < 0; });
    if (!from.length) return null;
    for (var i = 0; i < lacks.length; i++) if (R() < +b[lacks[i]]) {
      var f = from[Math.floor(R() * from.length)], to = lacks[i], n = st[f];
      delete st[f]; st[to] = n;
      return { from: f, to: to, n: n };
    }
    return null;
  }
  /* ==== end THE GUARD STARS ==== */
  /* A BODY OF HIS OWN for a man who joins with none (PERKS SEVEN 12/6; MEASURED in play: a road man came with no look, the crew
     screen lent him a crew man's body by his place in the list, the company's hand-over carried that body and the kept record
     none, so the name fixer (engine/bohemia_unique_name.js, a man's id is his look) read him as two men and renamed him on EVERY
     open: A STRANGER, ANDRE STOVALL, ANDRE PORTILLO, ANDRE STOVALL; a name that came back found an older climb and his levels went
     back with it). A valley person whose body is on the fight's board and whose face is drawn (the people mix's fight people, the
     pool the hall's post hires from), a man's body (his name is a man's word), nobody in the company or the hired wears it, the
     same one for the same key. null when the people are not on this page. */
  function freshLook(key) {
    var M = root.BOHEMIA_PEOPLE_MIX; if (!M || !M.people) return null;
    var taken = {}, ls = function (k, d) { try { var v = JSON.parse(root.localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
    ['bohemia.company.v1', 'bohemia.hired.v1'].forEach(function (k) { (ls(k, []) || []).forEach(function (m) { if (m && m.look) taken[m.look] = 1; }); });
    var me = ls('bohemia.main.v1', null); if (me && me.look) taken[me.look] = 1;
    var ppl = M.people.filter(function (p) { return p && p.fight && !p.company && p.sex !== 'f' && !taken[p.look]; });
    ppl.sort(function (a, b) { return seed(key + ':' + a.look) - seed(key + ':' + b.look); });
    return ppl.length ? ppl[0].look : null;
  }
  /* what a level-up can roll for a stat on his stars, from the one table (rules.json experience.stat_gains_by_stars): {lo, hi};
     the crew screen says it beside each pick (rule 541(c): 'MELEE +3 · 3 STARS: 3 TO 4'), never a copy of the table */
  function rollRange(k, stars) {
    var c = D.xp && D.xp.stat_gains_by_stars && D.xp.stat_gains_by_stars.value[STAT_KEY[k]]; if (!c) return null;
    var m = String(c[Math.max(0, Math.min(3, stars | 0))]).split('-').map(Number); return { lo: m[0], hi: m.length > 1 ? m[1] : m[0] };
  }
  /* ==== end THE STARS ==== */
  function startingCrew() { return ((D.ours && D.ours.crew && D.ours.crew.value) || []).map(manOf); }
  /* TWO HANDS (RUN TWO [two hands], rule 149, Paolo 10/24: 'if I have a rifle in my hand it should take up both the main hand
     and the off hand slot... a pistol in one hand and a car door as a shield in the other'). Battle Brothers' own column: the
     wiki's hands (1 or 2) per weapon row; a bow, a crossbow (our rifle) and a firearm (our shotgun) carry none on the wiki and
     are two-handed in the game, so they are 2. An item kept before this knew its hands is read off its row by id. */
  function handsOfRow(r) { if (!r) return 1; if (r.hands) return r.hands | 0; return /^(bow|crossbow|firearm)$/.test(r['class']) ? 2 : 1; }
  function handsOf(it) {
    if (!it || it.kind !== 'weapon') return 0;
    var rows = (D.weapons && D.weapons.rows) || [];
    for (var i = 0; i < rows.length; i++) if (rows[i].id === it.id) return handsOfRow(rows[i]);
    return it.hands ? it.hands | 0 : 1;
  }
  function twoHanded(it) { return handsOf(it) === 2; }
  /* which slot an item goes in */
  function slotFor(it) { return !it ? null : it.kind === 'weapon' ? 'main' : it.kind === 'shield' ? 'off' : it.kind === 'head' ? 'head' : it.kind === 'dog' ? 'belt' : 'body'; }   /* CAMP FIVE 12/4: a dog rides on the belt (records/target/bb/hounds.json slot, Battle Brothers' accessory slot) */
  /* the look: a crop of the fight's own sheet (14 frames of 112 and the 64 face, rule 69) */
  function sheetSrc(look) { var l = D.people && D.people.looks[look]; return 'fight_people/' + (l ? l.file : 'you.webp'); }
  /* ---------------- CLIMBING (RUN TWO [climbing], 10/10) ----------------
     Every number is Battle Brothers' own, from rules.json's experience block (the wiki's Level and
     Experience page and its Talents page): the level table, a perk point a level to 11 and none after,
     three stats raised a level by the star column, veterans +1 on three. The fight counts the XP
     (killer 20, party 80, less 15); this file takes what the fight hands and levels the man. */
  var STAT_KEY = { hp: 'HP', fatigue: 'Fatigue', resolve: 'Resolve', initiative: 'Initiative', melee_skill: 'Melee Skill',
    ranged_skill: 'Ranged Skill', melee_defense: 'Melee Defense', ranged_defense: 'Ranged Defense' };
  function xpFor(level) {
    if (level <= 1) return 0;
    var tb = D.xp.level_table_total_xp.value, top = 11;
    if (level <= top) return tb[String(level)];
    var t = tb[String(top)];
    for (var l = top; l < level; l++) t += 4000 + 1000 * (l - top);   /* veteran_level_xp, the wiki's formula */
    return t;
  }
  function levelOf(xp) { var max = D.xp.veteran_level_rules.value.max_level, l = 1; while (l < max && xp >= xpFor(l + 1)) l++; return l; }
  /* ==== ONE MORE PERK POINT (PERKS TEN, 12/10; VAMILY rule 601, Paolo 12/9: 'I think everyone should get one more perk point. And
     then maybe at some point, the first character you start off with, maybe the main character, they can get one perk point through
     a main quest or something'; records/BOHEMIA_PERKS_TEN_ONE_MORE_PERK_POINT_RESEARCH_12_10_26.md).
       THE COUNT   pointsFor(level): the points that one level gives: per_level.perk_points a level to 11 (Battle Brothers' ten),
                   then rules.json veteran_level_rules.perk_points_at (one at 12, the first veteran level: eleven in all).
                   pointsAt(level): everything his levels have given, 2 to that level. The ONE count: levelUp gives pointsFor, every
                   first build of a man reads pointsAt (the crew screen's startLevel, punchOut's first save); the origin door
                   (engine/bohemia_origin_start.js) and the fight's fallback hold copies, held equal by gates/one_more_perk_point_gate.js.
       THE BOOK    bohemia.perks.extra.v1, { main: { source: { day, lv } } }: what main quests gave the main character, by source
                   (a line's beat); NEW GAME forgets it (the alpha's list). extraOf(m): his given points, the main character only,
                   never past rules.json main_quest_perk_points (1); every first build of him adds it (manOf, startLevel, the punch).
       THE GIFT    grantPoint(source[, today]): the one door a main-quest beat gives him a point through (slices/
                   bohemia_quest_lines_map.js, the line's effect perk_point): the main character only, the same source never twice,
                   never past the cap. The point goes in the book and on his SAVED record (bohemia.climb.v1) when the crew screen
                   has saved him; a man never saved gets it at his first build, from the book. ==== */
  var EXTRA = 'bohemia.perks.extra.v1';
  function pointsFor(level) {
    level = level | 0; if (level < 2) return 0;
    if (level <= 11) return D.xp.per_level.value.perk_points;
    var at = D.xp.veteran_level_rules.value.perk_points_at || {};
    return Math.max(0, +at[String(level)] || 0);
  }
  function pointsAt(level) { var n = 0; for (var l = 2; l <= (level | 0); l++) n += pointsFor(l); return n; }
  function extraBook() { var b = stored(EXTRA); return b && typeof b === 'object' && !Array.isArray(b) ? b : {}; }
  function extraCap() { var c = D.xp && D.xp.main_quest_perk_points; return c && isFinite(+c.value) ? Math.max(0, c.value | 0) : 0; }
  function givenTo() { var g = extraBook().main; return g && typeof g === 'object' ? g : {}; }
  function extraOf(m) { return m && m.main ? Math.min(Object.keys(givenTo()).length, extraCap()) : 0; }
  /* the name the crew screen saved the main character under: the man he made in the chair, the main of the company it handed over,
     the crew list's own main; the first that has a saved climb, or null */
  function mainKey(climb) {
    var mm = mainMan(), co = stored(HANDED), d = ((D.ours && D.ours.crew && D.ours.crew.value) || []).filter(function (x) { return x && x.main; })[0];
    var hm = Array.isArray(co) ? co.filter(function (x) { return x && x.main; })[0] : null;
    var names = [mm && mm.name, hm && hm.name, d && d.name, 'YOU'].filter(function (n) { return n != null && n !== ''; });   /* 'YOU': ours.json crew's own main, when its file is not read on this page */
    for (var i = 0; i < names.length; i++) if (climb && climb[names[i]]) return String(names[i]);
    return null;
  }
  function grantPoint(source, today) {
    if (!D.xp) return { ok: false, why: 'no data' };
    source = String(source || ''); if (!source) return { ok: false, why: 'no source' };
    var cap = extraCap(), b = extraBook(), g = givenTo();
    if (g[source]) return { ok: false, why: 'given' };
    if (Object.keys(g).length >= cap) return { ok: false, why: 'full' };
    var climb = stored(CLIMB) || {}, k = mainKey(climb), rec = k ? climb[k] : null, now = today != null ? today : mapDay();
    g[source] = { day: now == null ? null : now | 0, lv: rec ? rec.level | 0 : null }; b.main = g; stow(EXTRA, b);
    if (rec) { rec.points = (rec.points | 0) + 1; stow(CLIMB, climb); }
    return { ok: true, source: source, name: k, saved: !!rec, points: rec ? rec.points : null, given: Object.keys(g).length };
  }
  /* the climbing numbers alone (rules.json), for a page that has the roster but never reads its whole data (the map) */
  function loadXp(base) {
    if (D.xp) return Promise.resolve(D.xp);
    base = base || '../records/target/bb/';
    return fetch(base + 'rules.json').then(function (r) { return r.json(); }).then(function (a) { if (!D.xp) { D.xp = a.experience; D.rules = D.rules || a; } return D.xp; });
  }
  /* ==== end ONE MORE PERK POINT ==== */
  function range(txt, R) { var m = String(txt).split('-').map(Number); var a = m[0], b = m.length > 1 ? m[1] : m[0]; return a + Math.floor(R() * (b - a + 1)); }
  /* one level up, BATTLE BROTHERS' WAY, HIS CHOICE (VAMILY rule 162(a), Paolo 10/24: 'in Battle Brothers you had to really
     prioritise when you levelled, min-max a killer group'; RUN TWO [the end of the fight, the loot, the stash] round 2): every
     one of the eight stats is ROLLED on his star column (the Talents page: more stars, a wider and higher roll), he sees all
     eight and CHOOSES which per_level.attributes_raised of them to take (raise() below); past 11 each roll is the veteran +1
     and no perk point (veteran_level_rules). The rolls wait on him (m.rolls, oldest first) and nothing rises until he picks. */
  function levelUp(m, R) {
    var nxt = m.level + 1, vet = nxt > 11, rolls = {};
    STATS.forEach(function (k) { rolls[k] = vet ? D.xp.veteran_level_rules.value.max_per_stat : range(D.xp.stat_gains_by_stars.value[STAT_KEY[k]][m.stars[k] || 0], R); });
    m.level = nxt; m.points = (m.points || 0) + pointsFor(nxt);   /* PERKS TEN (rule 601(b)): a point a level to 11, then the veteran table's (one at 12) */
    /* STREET SCHOOL (Student, PERKS 2, rule 509(e)): at the row's level he gets one more point and the perk goes quiet (the
       fight's xpShare stops the fifth more at the same level) */
    var st = perkNums(m.perks, 'student'); if (st && nxt === st.inert_at_level) m.points = (m.points || 0) + D.xp.per_level.value.perk_points;
    m.rolls = (m.rolls || []).concat([{ level: nxt, gains: rolls, pick: D.xp.per_level.value.attributes_raised }]);
    return {};
  }
  /* raise(man, [stat keys]): he takes the oldest waiting level's rolls on exactly the stats he chose; returns what rose */
  function raise(m, keys) {
    var r = (m.rolls || [])[0]; if (!r) return null;
    var ks = (keys || []).filter(function (k, i, a) { return STATS.indexOf(k) >= 0 && a.indexOf(k) === i; });
    if (ks.length !== r.pick) return null;
    var got = {}; ks.forEach(function (k) { m.stats[k] += r.gains[k]; got[k] = r.gains[k]; });
    m.rolls.shift(); return got;
  }
  /* grant(man, xp): the fight's XP lands, he climbs as many levels as it buys; returns what moved */
  function grant(m, xp, seedText) {
    var R = rng(seed((seedText || m.name) + ':' + m.xp + ':' + xp)), before = m.level, ups = [];
    m.xp = (m.xp || 0) + Math.max(0, Math.round(xp || 0));
    var to = levelOf(m.xp);
    while (m.level < to) ups.push(levelUp(m, R));
    return { from: before, to: m.level, gains: ups };
  }
  /* ==== __THE_BEST_RECRUIT_AT_THE_TOP__ (RUN THREE [the best recruit at the top], rule 216, Paolo 10/26: 'just put the best at the
     absolute top... when we level them up as much as we can, their stars and default good stats lead the way... you might have to
     make a calculator'). THE CEILING: what a man is expected to be at level 11 through THIS file's level-up, never a second rule:
     levelUp rolls every stat on his star column (range() over stat_gains_by_stars) and raise() takes per_level.attributes_raised
     of them; the calculator takes the first that many off his kind's plan, each at its column's mean (an 'a-b' roll is (a+b)/2).
     ONE NUMBER A KIND: the plan's raised stats at the top, each weighed by what a point of it saves in the live fight, over the sum
     of the weights (TUNING's measured weights, records/BOHEMIA_TUNING_THE_RECRUITS_CEILING_10_26_26.md); his kind is the better.
     With the posts' own roll handed in (ref, sorted), his rank among them (the share he beats), which is what the card shows.
     Inputs: records/target/bb/recruit_ceiling.json (TUNING's section O, a modder's); the same numbers built in below. ==== */
  var CEIL_DEF = { level: 11,
    plans: { melee: ['melee_skill', 'melee_defense', 'ranged_defense', 'hp', 'fatigue'], gun: ['ranged_skill', 'melee_defense', 'hp', 'fatigue', 'ranged_defense'] },
    weights: { melee: { melee_skill: 1, melee_defense: 0.41, ranged_defense: 0.38, hp: 0.35, fatigue: 0.32 },
               gun: { ranged_skill: 1, melee_defense: 0.76, hp: 0.24, fatigue: 0.24, ranged_defense: 0.12 } } };
  function ceilDef(k) { var c = D.ceiling && D.ceiling[k]; return c && c.value != null && typeof c.value === typeof CEIL_DEF[k] ? c.value : CEIL_DEF[k]; }
  function rollMean(txt) { var m = String(txt).split('-').map(Number); return (m[0] + (m.length > 1 ? m[1] : m[0])) / 2; }
  function gainMean(k, stars) { return rollMean(D.xp.stat_gains_by_stars.value[STAT_KEY[k]][stars || 0]); }
  function planFor(kind) { return ((ceilDef('plans') || {})[kind] || []).slice(0, D.xp.per_level.value.attributes_raised); }
  function ceilWeight(k, kind) { var w = (ceilDef('weights') || {})[kind] || {}; return planFor(kind).indexOf(k) >= 0 && w[k] > 0 ? +w[k] : 0; }
  /* the one number for stats as they stand, for a kind (the gate scores a man levelled by grant() and raise() with it) */
  function worthOf(stats, kind) {
    var v = 0, sw = 0; planFor(kind).forEach(function (k) { var w = ceilWeight(k, kind); v += w * (stats[k] || 0); sw += w; });
    return sw > 0 ? Math.round(v / sw * 1e6) / 1e6 : 0;   /* six places: two men with the same numbers tie exactly */
  }
  function ceilingOf(man, kind) {
    var top = ceilDef('level'), plan = planFor(kind), n = Math.max(0, top - Math.max(1, man.level || 1)), at = {}, stars = man.stars || {};
    STATS.forEach(function (k) { at[k] = (man.stats[k] || 0) + (plan.indexOf(k) >= 0 ? n * gainMean(k, stars[k]) : 0); });
    return { kind: kind, value: worthOf(at, kind), at: at, plan: plan, level: top, levels: n };
  }
  /* the share of the sorted roll strictly under v (0 to 1) */
  function rankIn(v, sorted) { var lo = 0, hi = sorted ? sorted.length : 0; while (lo < hi) { var m = (lo + hi) >> 1; if (sorted[m] < v) lo = m + 1; else hi = m; } return sorted && sorted.length ? lo / sorted.length : null; }
  /* ceiling({stats, stars, level}[, kind][, ref]): his kind's ceiling (the better of the two when no kind is asked), {value, kind,
     at, plan, melee, gun, rank}; rank his share of ref (the posts' roll, sorted) when it is handed in */
  function ceiling(man, kind, ref) {
    if (kind) return ceilingOf(man, kind);
    var a = ceilingOf(man, 'melee'), b = ceilingOf(man, 'gun'), best = b.value > a.value ? b : a;
    best.melee = a.value; best.gun = b.value; best.rank = ref ? rankIn(best.value, ref) : null; return best;
  }
  /* ==== end __THE_BEST_RECRUIT_AT_THE_TOP__ ==== */
  /* the perks he may take now: Battle Brothers' tiers, tier n opens after n-1 POINTS are spent (the wiki's Perks page: 'To unlock the
     second perk row, you need to spend one perk point'). PERKS EIGHT 12/6 (rule 543): a perk his door GAVE him (the Lone Wolf's three,
     origins.json gift_perks: 'never spending a point') opens no row; measured, it did: the Lone Wolf's six counted as six spent, so at
     level 5 his one point could buy a row-7 perk Battle Brothers would hold until his sixth point */
  function perkChoices(m) {
    var spent = spentOf(m);
    return (D.perkRows || []).filter(function (r) { return r.tier <= spent + 1 && (m.perks || []).indexOf(r.id) < 0; });
  }
  /* takePerk(man, id[, today]): the day he took it goes in the engine's own book (TAKEN below), so the man who punches it out prices it
     by how long he carried it (rule 531(d)); no day handed in is read off the map (mapDay) */
  function takePerk(m, id, today) {
    if (!(m.points > 0)) return false;
    var ok = perkChoices(m).some(function (r) { return r.id === id; }); if (!ok) return false;
    m.perks.push(id); m.points--;
    if (ON_TAKE[id]) ON_TAKE[id](m, perkNums(m.perks, id) || {});
    stampTaken(m, id, today != null ? today : mapDay());
    return true;
  }
  /* WHAT A PERK DOES THE MOMENT HE TAKES IT (PERKS 2, rule 509(e): a perk on his phone that does nothing is a bug). The fight reads
     the rest; these two never reach a fight. NATURAL (Gifted): Battle Brothers' 'instantly gain a levelup... with maximum rolls but
     without talents': one level-up's raise, every stat at the top of its no-star roll, waiting first on his card; he picks his
     attributes_raised of them like any level, and his level and points do not move */
  var ON_TAKE = {
    gifted: function (m, n) {
      var gains = {}, cols = D.xp.stat_gains_by_stars.value;
      STATS.forEach(function (k) { var r = String(cols[STAT_KEY[k]][0]).split('-').map(Number); gains[k] = r[r.length - 1]; });
      for (var i = 0; i < (n.instant_levelups || 1); i++) m.rolls = [{ level: m.level, gains: gains, pick: D.xp.per_level.value.attributes_raised, perk: 'gifted' }].concat(m.rolls || []);
    }
  };
  function perkName(id) { var r = (D.perkRows || []).filter(function (x) { return x.id === id; })[0]; return r ? r.name : id; }
  /* ==== THE PART BRINGS ITS PERK (PERKS 5, 12/5; VAMILY rule 509(e)(f), Paolo 12/3: 'we can add a perk or 2 to that type shit'; the
     card perks2-the-implant-perks-12-3's default D, built so he meets it in play). A part fitted is a perk or two, NO LEVEL POINT, each
     awake once the part's days have passed since it went in (records/target/bb/implant_perks.json parts: wakes_after_days); a part his
     body already wears when he comes to you (worn_by: CHARACTER's rolls, the old guard's knee) is awake. m.implants = [{id, day}] is
     what a back room fitted (fitImplant; the map's day). The fight reads the awake perks off company()'s 'implants'. ==== */
  function IPD() { return D.implantPerks && D.implantPerks.parts ? D.implantPerks : null; }
  /* THE DOCTOR'S BOOK (PERKS 6, 12/6; VAMILY rule 524(f), Paolo 12/6: 'We already have doctors and shit, bro'): what a town's doctor
     fitted, by the man's name in capitals, { NAME: [{id, day}] } in localStorage bohemia.implants.v1, written only by fitImplant(m, id,
     day, true). partsOf reads it beside m.implants, so the clinic, the crew screen and the fight (company()) read one list of his parts
     whichever of the company's lists the man is carried in. No storage (a checker in node): the book is empty */
  var BOOK = 'bohemia.implants.v1';
  function book() { try { return JSON.parse(root.localStorage.getItem(BOOK) || '{}') || {}; } catch (e) { return {}; } }
  function bookKey(m) { return m && m.name != null ? String(m.name).trim().toUpperCase() : ''; }
  function partsOf(m) {
    var I = IPD(); if (!I || !m) return [];
    var bk = book()[bookKey(m)];
    var out = (Array.isArray(m.implants) ? m.implants : []).concat(Array.isArray(bk) ? bk : []).filter(function (p) { return p && I.parts.value[p.id]; })
      .filter(function (p, i, a) { return a.findIndex(function (q) { return q && q.id === p.id; }) === i; })
      .map(function (p) { return { id: p.id, day: p.day == null ? null : p.day | 0 }; });
    ((I.worn_by.value || {})[m.look] || []).forEach(function (id) { if (!out.some(function (p) { return p.id === id; })) out.push({ id: id, day: null, born: true }); });
    return out;
  }
  /* awake: fitted before he came (no day), or the part's days have passed by the map's day; a fitted part with no day to count by sleeps */
  function partAwake(p, today) { var P = IPD().parts.value[p.id]; return p.day == null || (today != null && today - p.day >= P.wakes_after_days); }
  function implantPerks(m, today) {
    var out = []; partsOf(m).forEach(function (p) { if (partAwake(p, today)) IPD().parts.value[p.id].perks.forEach(function (k) { out.push(k); }); });
    return out;
  }
  function fitImplant(m, id, day, keep) {
    var I = IPD(); if (!I || !m || !I.parts.value[id] || partsOf(m).some(function (p) { return p.id === id; })) return false;
    var p = { id: id, day: day == null ? null : day | 0 };
    m.implants = (Array.isArray(m.implants) ? m.implants : []).concat([p]);
    if (keep && bookKey(m)) { var b = book(), k = bookKey(m); b[k] = (Array.isArray(b[k]) ? b[k] : []).concat([p]);
      try { root.localStorage.setItem(BOOK, JSON.stringify(b)); } catch (e) {} }   /* the doctor's book: he carries it on every screen */
    return true;
  }
  function implantRow(id) { var I = IPD(); return I ? I.perks.value.filter(function (r) { return r.id === id; })[0] || null : null; }
  /* his card's words, one place: each part he carries, its perks' names and what they do, and the days left on one still healing in */
  function implantLines(m, today) {
    return partsOf(m).map(function (p) { var P = IPD().parts.value[p.id], aw = partAwake(p, today);
      return { part: p.id, name: P.name || p.id, awake: aw, days_left: aw || today == null || p.day == null ? null : Math.max(0, P.wakes_after_days - (today - p.day)),
        perks: P.perks.map(function (k) { var r = implantRow(k) || { name: k, does: '' }; return { id: k, name: r.name, does: r.does }; }) }; });
  }
  /* ==== end THE PART BRINGS ITS PERK ==== */
  /* ==== THE TREE AND THE PUNCH (PERKS EIGHT, 12/6; VAMILY rules 543 and 531(b)-(e); the designs are PERKS SEVEN's:
     records/BOHEMIA_PERKS_SEVEN_THE_TREE_IN_THE_ENGINE_12_6_26.md and records/BOHEMIA_PERKS_SEVEN_THE_MAN_WHO_PUNCHES_IT_OUT_12_6_26.md;
     what was built: records/BOHEMIA_PERKS_EIGHT_THE_PUNCH_BUILT_12_6_26.md).
     Paolo 12/6: 'I accidentally picked a perk I didn't want... this is basically Iron Man mode... maybe there's someone in town that can
     reset your perks... they just punch you in the face, and depending on how long you've had a perk, that's how many more batteries it
     takes'; and on the tree: 'you have the UI of the perks way too big'.
       THE BOOK    bohemia.perks.taken.v1, { NAME: { perk: { day, lv } } }: the map's day and his level when he took each perk
                   (takePerk); a perk the book never saw is priced as held since day 1 (the honest floor: he pays the most a game
                   this old can ask). Written only here.
       THE GIFTS   a perk his door gave him with no point (origins.json gift_perks, kept on his roll by engine/bohemia_origin_start.js
                   as 'gifts'): it opens no row. PUNCH TWO 12/15 (VAMILY rule 531(g) amended, ask row 1203, Paolo 12/15: 'im trying to
                   punch out lone wolf on my main guy and it wont let me i dont like that'): a gift IS punched out like any perk, the
                   point comes back to spend, at the dear end of the curve (ours.json perk_punch_out gift_at: 1, the floor plus the
                   rise) because it was his from the start; the punch strikes it off his roll too (dropGift), so nothing gives it back
                   and a point he later spends on it counts like any point. Only the STARS never change (531(b)).
       THE TREE    perkTree(m, today): everything a screen needs to draw Battle Brothers' tree and nothing large: seven rows, each
                   open or shut and what opens it, every perk its name, its one plain line, its icon, its state (taken, can, open,
                   shut) and, when taken, the day, the days held, free, and what the punch asks; his points, what he spent, his
                   parts (implantLines, the Relic shape: apart from the rows, never a point). UI TEN draws it (rule 549(e)).
       THE UNDO    undoPerk(m, id): the perk off and the point back, its on-take undone at the root (Natural's raise still waiting
                   goes); a gift goes like any perk (PUNCH TWO); refused for Natural once its raise was taken ('used': the stats stay, so the point
                   would be a second raise), for Street School once it paid its point back at its level ('paid').
       THE PRICE   punchPrice(m, id, today): ours.json perk_punch_out (ECONOMY's to tune): floor + rise x (1 - e^(-held / settle));
                   a gift: floor + rise x the larger of that and gift_at (1: the dear end, 300).
       THE PUNCH   punchOut(man, id, today): the undo on his SAVED record, where every screen reads him (the crew screen's climb
                   bohemia.climb.v1, the fight's hand-over bohemia.company.v1 and its bench in bohemia.company.line.v1). The town's
                   sheet (engine/bohemia_the_punch.js) pays, calls this, and dazes him (BohemiaCondition.operated). ==== */
  var TAKEN = 'bohemia.perks.taken.v1', ROLL = 'bohemia.origin.roll.v1', CLIMB = 'bohemia.climb.v1', HANDED = 'bohemia.company.v1', LINE = 'bohemia.company.line.v1';
  function stored(k) { try { return JSON.parse(root.localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function stow(k, v) { try { root.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  /* the map's day, up the frames (the map's own read, window.mapState; the crew door reads it the same way), null when no map is up */
  function mapDay() {
    try { for (var w = root, i = 0; w && i < 6; i++) { if (typeof w.mapState === 'function') { var st = w.mapState(); return st && st.day ? st.day | 0 : null; }
      var f = w.document && w.document.getElementById('cityFrame'); if (f && f.contentWindow && typeof f.contentWindow.mapState === 'function') { var s2 = f.contentWindow.mapState(); return s2 && s2.day ? s2.day | 0 : null; }
      if (!w.parent || w.parent === w) break; w = w.parent; } } catch (e) {}
    return null;
  }
  function takenBook() { var b = stored(TAKEN); return b && typeof b === 'object' ? b : {}; }
  function takenOf(m, id) { var b = takenBook()[bookKey(m)]; return b && b[id] ? b[id] : null; }
  function stampTaken(m, id, day) { var k = bookKey(m); if (!k) return; var b = takenBook(); b[k] = b[k] || {};
    b[k][id] = { day: day == null ? null : day | 0, lv: m.level | 0 }; stow(TAKEN, b); }
  function forgetTaken(m, id) { var k = bookKey(m), b = takenBook(); if (!k || !b[k] || !b[k][id]) return; delete b[k][id]; stow(TAKEN, b); }
  /* his door's gifts: on the man when a screen carries them, else on this game's kept roll (YOU are its first man; the rest by name) */
  function rollOf(m) {
    var k = stored(ROLL), men = k && Array.isArray(k.men) ? k.men : [], r = null; if (!m) return null;
    if (m.main) r = men[0] || null;
    else for (var i = 1; i < men.length; i++) if (men[i] && men[i].name != null && String(men[i].name).trim().toUpperCase() === bookKey(m)) r = men[i];
    return r;
  }
  function giftsOf(m) {
    if (!m) return [];
    if (Array.isArray(m.gifts)) return m.gifts.slice();
    var r = rollOf(m);
    return r && Array.isArray(r.gifts) ? r.gifts.slice() : [];
  }
  /* PUNCH TWO (rule 531(g)): a gift punched out is struck off what says it was a gift (the man a screen carries, and his kept roll,
     its gifts and the perks the crew screen's first build reads), so nothing hands it back to him and a point he spends on it later
     opens rows like any point. The roll's gifts stay an array (an empty one too): the origin's mend (engine/bohemia_origin_start.js
     mendGifts) only fills a roll that never said */
  function dropGift(m, id) {
    var cut = function (a) { if (Array.isArray(a)) { var i = a.indexOf(id); if (i >= 0) a.splice(i, 1); } };
    if (m && Array.isArray(m.gifts)) cut(m.gifts);
    offRoll(m, id, true);
  }
  /* the perk off his kept roll (the man the door rolled: the crew screen's first build and the fight's hand-over before the crew screen
     ever saved him both read it, through the alpha's picks), and off its gifts when gift; true when the roll changed */
  function offRoll(m, id, gift) {
    var k = stored(ROLL), r = null; if (!m || !k || !Array.isArray(k.men)) return false;
    if (m.main) r = k.men[0] || null;
    else for (var i = 1; i < k.men.length; i++) if (k.men[i] && k.men[i].name != null && String(k.men[i].name).trim().toUpperCase() === bookKey(m)) r = k.men[i];
    if (!r) return false;
    var hit = false, cut = function (a) { if (Array.isArray(a)) { var j = a.indexOf(id); if (j >= 0) { a.splice(j, 1); hit = true; } } };
    if (gift) cut(r.gifts); cut(r.perks);
    if (hit) stow(ROLL, k);
    return hit;
  }
  function spentOf(m) { var g = giftsOf(m); return (m && m.perks || []).filter(function (id) { return g.indexOf(id) < 0; }).length; }
  function punchNums() { var o = D.ours && D.ours.perk_punch_out; return o && o.value ? o.value : null; }
  /* what the punch asks for this perk of his: { price, held, day, gift } (held null: no map day to count by, the top of the curve);
     a gift (his door's) sits at the dear end: the curve's share never under gift_at (PUNCH TWO, rule 531(g)) */
  function punchPrice(m, id, today) {
    var P = punchNums(); if (!P) return null;
    var t = takenOf(m, id), day = t && t.day != null ? t.day : 1, now = today != null ? today : mapDay(), gift = giftsOf(m).indexOf(id) >= 0;
    var held = now == null ? null : Math.max(0, (now | 0) - day), share = held == null ? 1 : 1 - Math.exp(-held / P.settle_days);
    if (gift) share = Math.max(share, P.gift_at != null && isFinite(+P.gift_at) ? Math.min(1, Math.max(0, +P.gift_at)) : 1);
    var price = Math.round(P.price_floor + P.price_rise * share);
    return { price: price, held: held, day: t ? t.day : null, gift: gift };
  }
  /* why the punch cannot take it, or null: 'none' he has not got it, 'used' Natural's raise is taken, 'paid' Street School paid its
     point back at its level. A gift his door gave him is NOT a why (PUNCH TWO, rule 531(g): what he walked in with is punched out too) */
  function undoWhy(m, id) {
    if (!m || (m.perks || []).indexOf(id) < 0) return 'none';
    if (id === 'gifted' && !(m.rolls || []).some(function (r) { return r && r.perk === 'gifted'; })) return 'used';
    var st = id === 'student' ? perkNums(m.perks, 'student') : null, t = st ? takenOf(m, id) : null;
    if (st && st.inert_at_level && (m.level | 0) >= st.inert_at_level && !(t && t.lv && t.lv >= st.inert_at_level)) return 'paid';
    return null;
  }
  function undoPerk(m, id) {
    var why = undoWhy(m, id); if (why) return { ok: false, why: why };
    var gift = giftsOf(m).indexOf(id) >= 0;
    m.perks.splice(m.perks.indexOf(id), 1);
    m.points = (m.points | 0) + ((D.xp && D.xp.per_level && D.xp.per_level.value.perk_points) || 1);
    if (id === 'gifted') { var i = (m.rolls || []).findIndex(function (r) { return r && r.perk === 'gifted'; }); if (i >= 0) m.rolls.splice(i, 1); }
    if (gift) dropGift(m, id);   /* PUNCH TWO (rule 531(g)): what he walked in with goes like any perk, and is no gift any more */
    forgetTaken(m, id);
    return { ok: true, id: id, points: m.points, gift: gift };
  }
  function perkTree(m, today) {
    var spent = spentOf(m), gifts = giftsOf(m), can = {}, now = today != null ? today : mapDay(), has = m && m.perks || [];
    if (m && m.points > 0) perkChoices(m).forEach(function (r) { can[r.id] = 1; });
    var rows = [];
    for (var t = 1; t <= 7; t++) rows.push({ tier: t, open: t <= spent + 1, needs: Math.max(0, t - 1 - spent), perks: (D.perkRows || []).filter(function (r) { return r.tier === t; }).map(function (r) {
      var p = { id: r.id, name: r.name, says: r.skin || '', icon: 'perk_icons/' + r.id + '.png', tier: t,
        state: has.indexOf(r.id) >= 0 ? 'taken' : t > spent + 1 ? 'shut' : can[r.id] ? 'can' : 'open' };
      if (p.state === 'taken') { var tk = takenOf(m, r.id), pr = punchPrice(m, r.id, now); p.free = gifts.indexOf(r.id) >= 0; p.day = tk ? tk.day : null;
        p.held = pr ? pr.held : null; p.punch = { price: pr ? pr.price : null, why: undoWhy(m, r.id) }; }   /* PUNCH TWO: a gift too, at the dear end */
      return p; }) });
    return { rows: rows, points: m && m.points | 0, spent: spent, free: gifts.filter(function (id) { return has.indexOf(id) >= 0; }), parts: implantLines(m, now), today: now };
  }
  /* the punch on his SAVED record: { ok, why, points }. man: { name, main, perks, stats, level } as a screen holds him; a man the crew
     screen never saved is written as it would first save him (his level, its XP, his door's perks, the points his levels leave) */
  function punchOut(man, id, today) {
    if (!man || man.name == null) return { ok: false, why: 'none' };
    var climb = stored(CLIMB) || {}, rec = climb[man.name];
    /* MEASURED in a fresh game (tools/bohemia_perks8_the_punch_in_play.js): nothing is saved until CREW is first opened, and the town
       holds his door's men with no level, so his level is the roll's (a Lone Wolf is level 4), never 1 */
    if (!rec) { var ro = rollOf(man), lv = Math.max(1, (man.level | 0) || (ro && ro.level | 0) || 1), perks = (man.perks || []).slice();
      rec = { xp: xpFor(lv), level: lv, points: 0, perks: perks, stats: man.stats || null, gear: null, hurt: null, mark: null, marks: null, dead: false, rolls: [], tally: null };
      rec.points = Math.max(0, pointsAt(lv) + extraOf(man) - spentOf({ name: man.name, main: man.main, perks: perks, gifts: Array.isArray(man.gifts) ? man.gifts : undefined })); }   /* PERKS TEN: the one count, and his book's */
    var m = { name: man.name, main: !!man.main, level: rec.level | 0, points: rec.points | 0, perks: (rec.perks || []).slice(), rolls: Array.isArray(rec.rolls) ? rec.rolls.slice() : [] };
    if (Array.isArray(man.gifts)) m.gifts = man.gifts.slice();   /* PUNCH TWO: a screen that carries his gifts says them; else his kept roll does */
    var r = undoPerk(m, id); if (!r.ok) return r;
    rec.perks = m.perks; rec.points = m.points; rec.rolls = m.rolls; climb[man.name] = rec; stow(CLIMB, climb);
    var cut = function (a) { if (Array.isArray(a)) { var j = a.indexOf(id); if (j >= 0) a.splice(j, 1); } };
    var drop = function (x) { if (x && x.name === man.name) { cut(x.perks); if (r.gift) cut(x.gifts); } };
    var co = stored(HANDED); if (Array.isArray(co)) { co.forEach(drop); stow(HANDED, co); }   /* the fight's own copy of him */
    var ln = stored(LINE); if (ln && Array.isArray(ln.bench)) { ln.bench.forEach(function (b) { drop(b && b.man); }); stow(LINE, ln); }   /* and his, laid up on the bench */
    cut(man.perks); if (r.gift) cut(man.gifts);   /* PUNCH TWO: the screen's own copy of him is no gift-holder of it either */
    offRoll(man, id, false);   /* PUNCH TWO: and his door's roll, so a fight handed over before the crew screen ever saved him does not carry it back */
    man.points = m.points;
    return { ok: true, id: id, points: m.points, saved: true, gift: !!r.gift };
  }
  /* the perks a screen may offer the punch for this man, as he is saved: [{ id, name, says, icon, price, held, why }] */
  function punchable(man, today) {
    var rec = (stored(CLIMB) || {})[man && man.name], ro = rec ? null : rollOf(man), m = { name: man && man.name, main: !!(man && man.main), level: rec ? rec.level | 0 : ((man && man.level) | 0) || (ro && ro.level | 0) || 1,
      perks: rec && Array.isArray(rec.perks) ? rec.perks.slice() : (man && man.perks || []).slice(), rolls: rec && Array.isArray(rec.rolls) ? rec.rolls : [] };
    if (man && Array.isArray(man.gifts)) m.gifts = man.gifts.slice();
    var gifts = giftsOf(m);
    return m.perks.map(function (id) { var r = (D.perkRows || []).filter(function (x) { return x.id === id; })[0] || { name: id, skin: '' }, pr = punchPrice(m, id, today);
      return { id: id, name: r.name, says: r.skin || '', icon: 'perk_icons/' + id + '.png', price: pr ? pr.price : null, held: pr ? pr.held : null, day: pr ? pr.day : null,
        gift: gifts.indexOf(id) >= 0, why: undoWhy(m, id) }; });   /* PUNCH TWO (rule 531(g)): a gift is punchable, at the dear end; gift says he walked in with it */
  }
  /* ==== end THE TREE AND THE PUNCH ==== */
  /* what the fight reads: opts.company = [{background, level, perks, marks}] in crew order (marks: the permanent injuries he carries; each adds to his death roll);
     implants: the perks of his parts awake by the map's day (PERKS 5) */
  function company(crew, today) { return crew.map(function (m) { var g = m.gear || {}, id = function (it) { return it ? it.id : null; };
    return { name: m.name, main: !!m.main, background: m.bgId, level: m.level, look: m.look,   /* COMBAT THIRTEEN __THE_MAIN_MAN_IS_TOLD__ (rule 562(a)): the fight reads who the main man is from here, never from his place */
             perks: (m.perks || []).slice(), implants: implantPerks(m, today), marks: m.marks || (m.mark ? [m.mark] : []),
             stats: m.stats ? Object.assign({}, m.stats) : undefined, traits: Array.isArray(m.traits) ? m.traits.slice() : undefined,   /* every man fights as his card says: the stats he chose at each level go to the fight (rule 162(e)); a hire his card's and his trait (RUN TWO 10/24) */
             gear: { main: id(g.main), off: id(g.off), body: id(g.body), head: id(g.head),
                     bag: bagKeys(m.perks).map(function (k) { return id(g[k]); }), belt: id(g.belt) } }; }); }   /* __TWO_BAG_SLOTS__ (RUN TWO 10/25, rule 164 item 15): what he carries in his two bag slots, for COMBAT's switch; belt (CAMP FOUR 12/1, rule 499(f)): the dog on his belt (records/target/bb/hounds.json slot), which the fight lets go and the camp lays by the fire */
  /* WHAT HIS ARM DOES IN A FIGHT (RUN TWO [the guns on the crew screen], 10/22; rule 120(a): the company starts with guns; rule
     83: 'melee weapons work on one tile away, all guns 2+ minimum... the pistol is a two-tile gun, or a club at one'): read the
     way the fight reads a weapon (slices/BOHEMIA_FIGHT.html pistolShot, rangeMin, rounds; ours.gun_classes, ours.pistol_shot,
     ours.gun_min_range), never a second table. {lo, hi} in tiles, club: always false (rule 195: no gun is a club),
     rounds: the shots before a reload (its magazine, filled from the company's rounds, rule 521; a one-shot gun's one), null for an arm with none */
  function armOf(it) {
    if (!it || it.kind !== 'weapon' || !D.weapons || !D.ours) return null;
    var rows = D.weapons.rows || [], row = function (id) { for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i]; return null; };
    var w = row(it.id); if (!w) return null;
    var O = function (k) { return D.ours[k] && D.ours[k].value; };
    var num = function (v) { var m = String(v == null ? '' : v).match(/\d+/g); return m ? Math.max.apply(null, m.map(Number)) : 1; };
    var lowOf = function (r) { return r.range_min != null && r.range_max != null && num(r.range_min) < num(r.range_max) ? num(r.range_min) : 1; };
    var P = O('pistol_shot'), shot = P && w['class'] === P['class'] && P.by_row[w.id] ? row(P.by_row[w.id]) : null;
    var ranged = ['bow', 'crossbow', 'firearm', 'throwing'];
    var r = shot || w, isRanged = ranged.indexOf(r['class']) >= 0, gun = !!shot || (O('gun_classes') || []).indexOf(w['class']) >= 0;
    if (!isRanged) return { lo: 1, hi: num(w.range_max || 1), club: false, rounds: null, gun: false };
    /* THE PISTOL IS NEVER A CLUB (RUN TWO [the pistol is never a club, the words], rule 195, Paolo 10/25: 'the game still says the
       pistol is a club at one tile I never asked for that shit'): the reach is the fight's own rangeLo (a gun from ours.gun_min_range,
       1 since rule 185: its shot's javelin row starts at 2 and a gun no longer takes that floor), and no gun is ever called a club */
    var gmin = O('gun_min_range'), lo = gun ? (gmin != null ? gmin : 1) : Math.max(lowOf(r), 1), hi = num(r.range_max);
    var mag = r.mag ? num(r.mag) : r.ammo ? num(r.ammo) : null, reload = (r.skills || []).some(function (k) { return /^Reload/.test(k.name); });   /* ARMORY 7 (rule 521): a gun's magazine is 'mag', filled from the company's rounds; 'ammo' is a bundle's own uses */
    return { lo: lo, hi: Math.max(lo, hi), club: false, rounds: shot ? mag : reload ? 1 : mag, gun: gun };
  }
  /* the words for it, one place for every screen (the crew screen's row and card, the hall's man: RUN TWO [the hire shows the
     whole man], 10/24): short '1-4 TILES' over '5 RDS'; long 'REACH 1 TO 4 TILES' and '5 ROUNDS, THEN RELOAD' (rule 195) */
  function armLine(it, long) {
    var a = armOf(it); if (!a) return null;
    var reach = a.lo === a.hi ? a.hi + (a.hi === 1 ? ' TILE' : ' TILES') : a.lo + (long ? ' TO ' : '-') + a.hi + ' TILES';
    var shots = a.rounds ? a.rounds + (a.gun ? (a.rounds === 1 ? (long ? ' ROUND' : ' RD') : (long ? ' ROUNDS' : ' RDS')) : (long ? ' THROWS' : ' LEFT')) : null;   /* a bundle of bottles is thrown, not loaded */
    if (!long) return { reach: reach, rounds: shots };
    return { reach: 'REACH ' + reach, rounds: shots ? shots + (a.gun ? ', THEN RELOAD' : '') : null };
  }
  /* ==== __THE_SHOP_SAYS_WHAT_IT_DOES__ (RUN TWO [the shop says what it does to your man], rule 202, Paolo 10/25: 'in the shop you
     cannot just say how many batteries it costs without saying the stat it does... when you wear the shield it reflects in your
     stats'). ONE SOURCE for the shop's card, the crew screen and the fight: what a man's numbers are with what he wears, read the
     way the fight reads them (slices/BOHEMIA_FIGHT.html makeUnit, shieldDef, gearFat, bagFat, fatMax, curIni at rest), from the
     same rows (armor.json, weapons.json, a pistol's shot from ours.pistol_shot, perks.json's numbers, rules.json's bag half).
     A shield on a man whose weapon takes both hands is carried on his back, so it adds nothing (the fight's own rule). ==== */
  function rowOf(kind, id) {
    if (!id) return null; id = id.id || id;
    var list = kind === 'weapon' ? ((D.weapons && D.weapons.rows) || []) : kind === 'shield' ? ((D.armor && D.armor.shields) || []) : ((D.armor && D.armor[kind]) || []);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  /* the weapon the fight swings or shoots: a pistol fires the row ours.pistol_shot rides (its damage), with its own weight */
  function fightWeapon(id) {
    var w = rowOf('weapon', id); if (!w) return null;
    var P = D.ours && D.ours.pistol_shot && (D.ours.pistol_shot.value || D.ours.pistol_shot);
    var r = P && w['class'] === P['class'] && P.by_row && P.by_row[w.id] ? rowOf('weapon', P.by_row[w.id]) : null;
    return r ? Object.assign({}, r, { id: w.id, name: w.name, value: w.value, fatigue: w.fatigue, durability: w.durability, of: w, rides: r.id }) : w;
  }
  /* CARGO POCKETS (PERKS 4, 12/4; Battle Brothers' Bags and Belts, bb_all/0170: 'Unlock two extra bag slots'): the bag slot keys a man
     with these perks carries, bag1, bag2 (rules.json ap.bag_slots) and the perk's extra_bag_slots more. One place: company() hands the
     fight that many, the fight's bagFor reads that many (bagSlots), and the crew screen draws them (C.bagKeys) */
  function bagKeys(perks) {
    var B = D.rules && D.rules.ap && D.rules.ap.bag_slots, bb = perkNums(perks, 'bags_and_belts'), n = (B ? B.value : 0) + (bb ? bb.extra_bag_slots : 0), out = [];
    for (var i = 1; i <= n; i++) out.push('bag' + i);
    return out;
  }
  function perkNums(perks, id) {
    if (!perks || perks.indexOf(id) < 0) return null;
    var rows = (D.perks && D.perks.rows) || [];
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i].numbers || {};
    return null;
  }
  function gearIds(g) {
    g = g || {}; var id = function (x) { return x ? (x.id || x) : null; };
    var keys = Object.keys(g).filter(function (k) { return /^bag\d+$/.test(k); }).sort();   /* every bag slot he has (CARGO POCKETS adds two) */
    var bag = Array.isArray(g.bag) ? g.bag.map(id) : (keys.length ? keys : bagKeys(null)).map(function (k) { return id(g[k]); });
    return { main: id(g.main), off: id(g.off), body: id(g.body), head: id(g.head), bag: bag, belt: id(g.belt) };   /* CAMP FIVE: the dog on his belt */
  }
  /* his numbers with what he wears: {melee_defense, ranged_defense, fatigue, initiative, armour_body, armour_head, from:{...}} */
  /* MARCHES ON IT (PERKS 5): the knee carries the load, his class costs him no tile (the fight's walkCap reads the same row) */
  function kneeCarries(man, today) { var O = D.ours && D.ours.perk_marches_on_it; return !!(O && O.value.armour_walk_free && implantPerks(man, today).indexOf('marches_on_it') >= 0); }
  function worn(man, today) {
    var st = (man && man.stats) || {}, perks = (man && man.perks) || [], g = gearIds(man && man.gear);
    var w = fightWeapon(g.main), sh = rowOf('shield', g.off), body = rowOf('body', g.body), head = rowOf('head', g.head);
    if (sh && w && handsOfRow(w.of || w) === 2) sh = null;   /* the fight: a two-hander puts the shield on his back */
    var se = perkNums(perks, 'shield_expert'), sx = se ? 1 + se.shield_defense_bonus_increase_pct / 100 : 1;
    var f = 0, worn0 = 0;
    [w, sh].forEach(function (x) { if (x && typeof x.fatigue === 'number') f += x.fatigue; });
    [body, head].forEach(function (x) { if (x && typeof x.fatigue === 'number') worn0 += x.fatigue; });
    var br = perkNums(perks, 'brawny'), gearFat = f + (br ? worn0 * (1 - br.armor_fatigue_initiative_penalty_reduction_pct / 100) : worn0);
    var half = D.rules && D.rules.fatigue && D.rules.fatigue.bag_items_penalty_multiplier, hv = half && half.value != null ? half.value : 0.5;
    var bb = perkNums(perks, 'bags_and_belts'), bagFat = 0;
    g.bag.forEach(function (id) { var x = fightWeapon(id) || rowOf('shield', id); if (!x || typeof x.fatigue !== 'number') return;
      bagFat += x.fatigue * (bb && handsOfRow(x.of || x) !== 2 ? 0 : hv); });   /* half its weight; Bags and Belts: only a two-hander weighs */
    var md = (st.melee_defense || 0) + (sh ? sh.melee_defense * sx : 0), rd = (st.ranged_defense || 0) + (sh ? sh.ranged_defense * sx : 0);
    var wc = weightClass(-(br ? worn0 * (1 - br.armor_fatigue_initiative_penalty_reduction_pct / 100) : worn0), kneeCarries(man, today));   /* rule 377; PERKS 5: MARCHES ON IT */
    return { weight: wc, melee_defense: Math.round(md), ranged_defense: Math.round(rd), fatigue: Math.max(0, Math.round((st.fatigue || 0) + gearFat + bagFat)),
      initiative: Math.round((st.initiative || 0) + gearFat), armour_body: body ? body.durability : 0, armour_head: head ? head.durability : 0,
      from: { shield: sh ? { melee_defense: Math.round(sh.melee_defense * sx), ranged_defense: Math.round(sh.ranged_defense * sx) } : null, gearFat: Math.round(gearFat), bagFat: Math.round(bagFat) } };
  }
  /* __HEAVY_ARMOUR_COSTS_A_TILE__ (COMBAT 7, rule 377, ask line 406; Paolo 11/3: 'you can only walk one time less... there's weights...
     categories'): his armour's class from its weight (the body piece and the helmet, added, Brawny's share off: the fight's
     wornWeight), ours.armour_weight (TUNING's); what it costs is AP of WALKING only, so the tiles he walks on flat this turn
     (rules.json ap.per_turn less walk_ap, over ap.move_cost.flat) and how many fewer than walking free. The fight reads the same row. */
  function weightClass(w, knee) {
    var A = D.ours && D.ours.armour_weight, C = (A && (A.value || A).classes) || [{ id: 'light', name: 'LIGHT', walk_ap: 0 }], c = C[C.length - 1];
    for (var i = 0; i < C.length; i++) if (typeof C[i].below !== 'number' || w < C[i].below) { c = C[i]; break; }
    if (knee && c.walk_ap) { var kr = implantRow('marches_on_it'); c = Object.assign({}, c, { walk_ap: 0, knee: true, kneeSay: (kr ? kr.name : 'THE KNEE') + ': NO TILE LESS' }); }   /* PERKS 5 */
    var ap = D.rules && D.rules.ap ? D.rules.ap.per_turn.value : 9, flat = D.rules && D.rules.ap ? D.rules.ap.move_cost.flat.value : 2;
    var tiles = Math.floor(Math.max(0, ap - (c.walk_ap || 0)) / flat), free = Math.floor(ap / flat);
    return { id: c.id, name: c.name, walk_ap: c.walk_ap || 0, weight: Math.round(w), tiles: tiles, less: free - tiles,
      say: c.name + (c.knee ? ', ' + c.kneeSay : free - tiles > 0 ? ', ' + (free - tiles === 1 ? 'ONE LESS TILE' : (free - tiles) + ' LESS TILES') : (c.walk_ap ? ', SLOWER ON ROUGH GROUND' : ', WALKS FREE')) };
  }
  /* the item in its slot on him: what his numbers become, and the one thing that stops it (a two-hander and a shield) */
  function wearing(man, it) {
    var g = gearIds(man && man.gear), slot = slotFor(it), out = { slot: slot, was: g[slot] || null, before: worn(man), stops: null };
    var g2 = Object.assign({}, g, { bag: g.bag.slice() }); g2[slot] = it.id;
    var mw = rowOf('weapon', g.main);
    if (slot === 'off' && mw && handsOfRow(mw) === 2) out.stops = { why: 'both', weapon: itemOf('weapon', mw.id) };
    if (slot === 'main' && handsOfRow(rowOf('weapon', it.id) || {}) === 2 && g.off) { g2.off = null; out.drops = itemOf('shield', g.off); }   /* the shield goes to the stash */
    out.after = out.stops ? out.before : worn(Object.assign({}, man, { gear: g2 }));
    return out;
  }
  /* ==== end __THE_SHOP_SAYS_WHAT_IT_DOES__ ==== */
  var API = { talents: talents, lean: lean, starPick: starPick, guardPick: guardPick, LEAN_DEF: LEAN_DEF, rollRange: rollRange, freshLook: freshLook, rngOf: function (s) { return rng(seed(String(s))); }, load: load, ceiling: ceiling, worthOf: worthOf, planFor: planFor, ceilWeight: ceilWeight, rankIn: rankIn, levelUp: levelUp, armOf: armOf, nameFor: nameFor, MEN_FOR: MEN_FOR, worn: worn, wearing: wearing, weightClass: weightClass, fightWeapon: fightWeapon, rowOf: rowOf, ownName: ownName, armLine: armLine, xpFor: xpFor, levelOf: levelOf, grant: grant, pointsFor: pointsFor, pointsAt: pointsAt, extraOf: extraOf, grantPoint: grantPoint, loadXp: loadXp, EXTRA: EXTRA, raise: raise, STAT_KEY: STAT_KEY, perkChoices: perkChoices, takePerk: takePerk, perkName: perkName, perkTree: perkTree, undoPerk: undoPerk, undoWhy: undoWhy, punchPrice: punchPrice, punchOut: punchOut, punchable: punchable, giftsOf: giftsOf, spentOf: spentOf, takenOf: takenOf, mapDay: mapDay, TAKEN: TAKEN, company: company, bagKeys: bagKeys, implantPerks: implantPerks, implantLines: implantLines, fitImplant: fitImplant, partsOf: partsOf, data: D, STATS: STATS, STAT_NAME: STAT_NAME, manOf: manOf, startingCrew: startingCrew, itemOf: itemOf,
    PAIN_POOL: PAIN_POOL, bgName: bgName, classWord: classWord, weaponName: weaponName, slotFor: slotFor, sheetSrc: sheetSrc, handsOf: handsOf, twoHanded: twoHanded, FRAME: 112, FACE: { x: 1568, y: 0, s: 64 }, SLOTS_PER_ROW: 9 };
  root.BohemiaRoster = API;
})(typeof window !== 'undefined' ? window : this);
