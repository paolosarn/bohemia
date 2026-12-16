/* THE JOB TELLS THE TRUTH, IN BLOOD (WORLD [the job tells the truth, in blood], 10/26/26, rule 208; sharpens 146(b) and 192).
   PAOLO 10/25: 'make sure on the job the stars are red, and the button itself looks bloody depending on how difficult the job is,
   especially if it's gonna be super overpowered like wolves... I did a couple two-star quests... that's one of the weak points of
   Battle Brothers, not really accurate, so try to be accurate... depending on the chance of an encounter and how dangerous the
   encounters are... the button looking like some Crashbox blood filter.'
   MEASURED FIRST (EYES, line 114 of his list, BUILDS 10/25w and x): two beasts read 'SOME' and killed the Lone Wolf alone on day
   one; eight raiders 'MANY' against the Block Watch's twelve won with three dead, and the same job taken again wiped; the meet card
   said '4 MEN' for two beasts. The stars were the contract's skulls on the company's strength (53acbf78), Battle Brothers' way, and
   Battle Brothers' way is the weak point he named: they never asked what the fight does to HIS men as they stand.
   NOW A JOB'S STARS ARE PLAYED, NOT GUESSED:
     (a) THE FIGHTS. Every fight the job brings (BohemiaJobKinds.fightsOf: the sure ones as the yes would make them, a twist's at its
         rate) and the road's (the trip's hours at the map's measured rate of a crew that comes for him on the road, job_danger.json).
     (b) EACH ROLLED BY THE FIGHT'S OWN MATH. The fight's rules are read out of BOHEMIA_FIGHT.html itself (its fight-data and
         fight-rules scripts, never a copy, so COMBAT TWO's AUTO brain gets better here the moment it lands there): its setup deals
         the band (the road's faction, a tougher faction's fewer men, the graveyard's dead, the first day's line), and that band is
         what the fight deals (party.band, carried by the shell's door), so the meet card counts what stands on the board.
     (c) EACH PLAYED ON AUTO against his crew as the fight's door would hand it today (the shell's own nfOpts: who is able, who is
         laid up, the line, what each man wears), in a worker, off the frames. RULE 254 (Paolo 10/26: 'I hope it is using the same
         calculator as the auto combat... it should be max bloody if you think I would lose members or members would fall, the same
         as when the combat calculator turns red'): ONE CALCULATOR, ONE SCALE. Each run is worth what the AUTO button counts it (the
         fight's own oddsRunValue: a clean win 1, men down half the share still standing, a death or a loss 0) and the job's number
         is their plain mean, as the AUTO colour's is; 208(a)'s 'one in six laid up is clean' (the coordinator's, 10/26) is STRUCK.
     (d) THE TRIP'S NUMBER is the product over the fights of (1 - p x (1 - worth)): for a job with one sure fight, that fight's own
         AUTO number. ON THE AUTO COLOUR'S OWN LINE (ours.odds_colour, read from the fight, never a copy): at or over its turn (0.8)
         AUTO is green: ONE star and clean tin; under it red: TWO stars and blood rising on the same line; at or under down_value
         (0.5: the run the calculator expects has a man down or dead) the deepest blood and THREE stars.
     (e) THE BLOOD is that number on one continuous scale, painted on the job's button on the town's board, the offer and the
         phone's card: Crashbox clay (UI's kit takes the number straight, rule 254).
     (f) WORKED OUT AGAIN WHEN HIS CREW CHANGES: the read is keyed on the crew the door would hand over; a hire, a death, a man laid
         up, a new coat and it reads again the next time he looks.
   Gate: gates/the_job_tells_the_truth_gate.js. Loaded by BOHEMIA_CITY_WORLD.html. */
(function (root) {
  'use strict';
  var CFG = { runs: 32, prior: 0, cut_one: 0.8, cut_three: 0.5, ramp_calm_until: 10, ramp_full_at: 50, ramp_floor: 0.5, ramp_reds_calm: 1, road_per_hour: 0.0038, blood_from: 0.2, blood_full: 0.5, steps: 6000, slice_ms: 6, budget_ms: 25, stop_from: 12, stop_below: 0.2, near_cut: 0.12, runs_more: 32, runs_max: 96 };
  var BASE = (function () {
    try { var s = document.currentScript && document.currentScript.src; if (s) return s.replace(/[^\/]*$/, ''); } catch (e) {}
    try { return new URL('.', document.baseURI).href; } catch (e) {}
    return '';
  })();
  try { fetch(BASE + '../records/target/bb/job_danger.json').then(function (r) { return r.json(); }).then(function (j) {
    Object.keys(j || {}).forEach(function (k) { if (j[k] && typeof j[k] === 'object' && 'value' in j[k] && CFG.hasOwnProperty(k) && !(CFG.from_fight && LINES[k])) CFG[k] = j[k].value; }); CFG.loaded = true; }).catch(function () {}); } catch (e) {}
  /* RULE 254: these four are the AUTO colour's own lines; once the fight's rules are read, the fight's numbers stand (the file's copy
     is for a modder's eye and the kit's first paint, and the gate holds the two equal) */
  var LINES = { cut_one: 1, cut_three: 1, blood_from: 1, blood_full: 1 };

  function seedOf(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function say(ev, d) { try { root.dispatchEvent(new CustomEvent(ev, { detail: d })); } catch (e) {} }

  /* ---------- THE FIGHT'S OWN RULES, out of the fight's own page ---------- */
  var SRC = null, SRC_P = null, MAIN = null, MAIN_P = null, W = undefined, WERR = null, ROLLN = 0;
  function source() {
    if (SRC_P) return SRC_P;
    /* __ONE_DEPLOY__ (COMBAT [the fight is broken live], a marked line in WORLD's file): the fight's page asked fresh, as its loadAll now
       asks its rules fresh, so the stars never play an old fight against new rules or the other way round (GitHub Pages lets a phone
       keep any file ten minutes) */
    /* __AFTER_THE_DOOR__ (PLUMBER 14, 12/4, rule 512(c)): the whole fight page (458 KB on the wire) is read for its numbers AFTER NEW GAME
       lights, never in the first download; the top page's __afterDoor keeps at once where there is no door */
    var door = null; try { var tp = window.top; if (tp && tp !== window && typeof tp.__afterDoor === 'function') door = tp.__afterDoor(); } catch (e) {}
    SRC_P = (door || Promise.resolve()).then(function () { return fetch(BASE + 'BOHEMIA_FIGHT.html', { cache: 'no-cache' }); }).then(function (r) { return r.text(); }).then(function (h) {
      var grab = function (id) { var m = h.match(new RegExp('<script id="' + id + '">([\\s\\S]*?)<\\/script>')); if (!m) throw new Error('the fight has no ' + id); return m[1]; };
      var orv = h.match(/function oddsRunValue\(E\) \{[\s\S]*?\n\}/);
      if (!orv) throw new Error('the fight has no oddsRunValue');
      SRC = { data: grab('fight-data'), rules: grab('fight-rules'), orv: orv[0] };
      return SRC;
    });
    return SRC_P;
  }
  /* the same rules in this window, for the band (a roll is a deal, a couple of milliseconds) and for a phone with no worker */
  function engine() {
    if (MAIN_P) return MAIN_P;
    MAIN_P = source().then(function (s) {
      var mk = new Function(s.data + '\n' + s.rules + '\n' + s.orv + '\nreturn { F: FIGHT, DB: DB, R: R, loadAll: loadAll, seed: function (v) { SEED = v >>> 0; }, run: oddsRunValue };');
      var E = mk(); MK = mk;
      /* the fight's loadAll reads its files relative to the page; this page sits beside the fight in slices/ */
      return E.loadAll().then(function () {
        /* RULE 254: the stars' lines are the AUTO colour's own (ours.odds_colour.turn and down_value), read from the fight's rules */
        try { var OC = E.R('ours.odds_colour'); if (OC && OC.turn > 0 && OC.down_value < OC.turn) { CFG.cut_one = OC.turn; CFG.cut_three = OC.down_value;
          CFG.blood_from = +(1 - OC.turn).toFixed(6); CFG.blood_full = +(1 - OC.down_value).toFixed(6); CFG.from_fight = true; } } catch (e) {}
        MAIN = E; say('bohemia-job-danger', { engine: true }); pump(); return E; });
    }).catch(function (e) { WERR = String(e && e.message || e); MAIN_P = null; SRC_P = null; return null; });
    return MAIN_P;
  }
  /* A FRESH COPY OF THE RULES FOR EVERY FIGHT (measured 10/26: the fight's own code carries a little from one fight into the next, so
     the same fight on the same dice moved up to 6.6 plays in 96 with what the copy had played before, more as the board read more in
     the background; COMBAT's, NOTEd, tools/bohemia_world_the_fight_carries_over.js). The reader makes a new copy of the rules for each
     fight it reads (the tables shared, never written), so a job's number is the same whatever was read before it, and a checker
     replays it to the last digit */
  var MK = null;
  function fresh() { if (!MK || !MAIN) return MAIN; var E = MK(); Object.keys(MAIN.DB).forEach(function (k) { E.DB[k] = MAIN.DB[k]; }); return E; }
  function workerMain() {
    var JOB = null, DBX = null, E = null;
    var CH = new MessageChannel(), NEXT = []; CH.port1.onmessage = function () { var f = NEXT.shift(); if (f) f(); };
    var soon = function (f) { NEXT.push(f); CH.port2.postMessage(0); };
    self.onmessage = function (m) {
      var d = m.data;
      if (d.db) { DBX = d.db; return; }
      if (d.ls) { LSV = d.ls; return; }
      if (d.stop) { if (JOB && JOB.id === d.stop) JOB = null; return; }   /* the page gave this fight's turn to the glass */
      JOB = { id: d.id, opts: d.opts, seed: d.seed >>> 0, runs: d.runs, steps: d.steps, stopFrom: d.stopFrom, stopBelow: d.stopBelow, cuts: d.cuts || [], near: d.near || 0, more: d.more || 0, max: d.max || d.runs, n: 0, sum: 0, clean: 0, won: 0, down: 0, dead: 0, hung: 0 };
      E = null;   /* a fresh copy of the rules for this fight */
      var id = d.id; soon(function () { run(id); });
    };
    function run(id) {
      var J = JOB; if (!J || J.id !== id) return;
      try {
        if (!E) { E = MK(); Object.keys(DBX || {}).forEach(function (k) { E.DB[k] = DBX[k]; }); }
        E.seed((J.seed + J.n * 7919) >>> 0);
        E.F.setup(J.opts);
        var g = 0; while (!E.F.S.over && g <= J.steps) { var v = E.F.current(); if (!v) break; E.F.aiStep(v); E.F.S.events = []; g++; }
        var w = E.F.S.over ? E.run(E.F) : 0;   /* the AUTO button's own count, oddsRunValue (rule 254) */
        if (!E.F.S.over) J.hung++;
        if (E.F.S.result === 'won') J.won++;
        J.sum += w; if (w === 1) J.clean++;
        E.F.S.units.forEach(function (u) { if (u.side === 'you') { if (u.dead) J.dead++; else if (u.down) J.down++; } });
        J.n++;
      } catch (e) { self.postMessage({ id: id, broke: String(e && e.message || e) }); JOB = null; return; }
      var lost = J.stopFrom && J.n >= J.stopFrom && J.sum / J.n < J.stopBelow;
      /* a read that lands where the blood rises (between the lines, near_cut either side) plays on, 32 at a time, to runs_max: there a
         few plays move the blood a stage (measured 10/26: on 32 plays the blood missed the 100-play truth by a third of its scale on 1
         job in 20); outside it the button is clean or soaked whatever the next plays say */
      if (J.n === J.runs && !lost && J.more && J.runs < J.max) { var c = J.sum / J.n; if (J.near && c > Math.min.apply(null, J.cuts) - J.near && c < Math.max.apply(null, J.cuts) + J.near) J.runs = Math.min(J.max, J.runs + J.more); }
      if (J.n < J.runs && !lost) soon(function () { run(id); });
      else { self.postMessage({ id: id, runs: J.n, sum: J.sum, clean: J.clean, won: J.won, down: J.down, dead: J.dead, hung: J.hung }); JOB = null; }
    }
  }
  /* __AN_IDLE_JOB_READER_IS_LET_GO__ (PLUMBER 17, 12/6/26; VAMILY rule 512(c), ask row 868; records/
     BOHEMIA_PLUMBER_SEVENTEEN_THE_IDLE_WORKERS_12_6_26.md). MEASURED (the demo on the cheap laptop, Chromium's own dump of the page's
     process): at the door, once the boards had been read, this reader's worker held about 88 MB of its own heap (the fight's whole
     rules and every play's scratch) with nothing left to play, for the whole session: a worker's heap never shrinks while it waits.
     NOW once the line is empty and it has said nothing for REST_MS it is ended (W back to undefined); the next read makes it again
     from the same text and the same lines (the same rules, the same dice: the same plays). root.__JOB_READER_KEPT = true is the old
     way. */
  var JURL = null, JSRC = null, LAST_AT = 0, REST_MS = 8000, RESTS = 0;
  function rest() {
    try { if (root.__JOB_READER_KEPT || !W || BUSY || Q.length || Date.now() - LAST_AT < REST_MS) return;
      W.terminate(); W = undefined; RESTS++; } catch (e) {}
  }
  try { setInterval(rest, 3000); } catch (e) {}
  function worker() {
    if (W !== undefined) return W;
    W = false;
    if (!MAIN || !SRC || typeof Worker === 'undefined' || typeof Blob === 'undefined' || root.__JOB_DANGER_NO_WORKER) return W;
    try {
      var body = SRC.data + '\n' + SRC.rules + '\n' + SRC.orv + '\nreturn { F: FIGHT, DB: DB, seed: function (v) { SEED = v >>> 0; }, run: oddsRunValue };';
      var src = 'var LSV = {}; var localStorage = { getItem: function (k) { return LSV[k] === undefined ? null : LSV[k]; }, setItem: function () {}, removeItem: function () {} };\n' +
        'var MK = new Function(' + JSON.stringify(body) + ');\n(' + workerMain.toString() + ')();';
      if (JSRC !== src) { try { if (JURL) URL.revokeObjectURL(JURL); } catch (e) {} JURL = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); JSRC = src; }   /* __AN_IDLE_JOB_READER_IS_LET_GO__: one address */
      var w = new Worker(JURL);
      LAST_AT = Date.now();
      var db = {}; Object.keys(MAIN.DB).forEach(function (k) { if (k !== 'read') db[k] = MAIN.DB[k]; });
      w.onmessage = heard;
      w.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); WERR = String(e && e.message || 'worker'); W = false; if (BUSY) { BUSY.viaWorker = false; } pump(); };
      w.postMessage({ db: db });
      W = w;
    } catch (e) { W = false; WERR = String(e && e.message || e); }
    return W;
  }

  /* ---------- THE BAND, ROLLED BY THE FIGHT'S OWN SETUP ---------- */
  function metNow() { return Number(ls('bohemia.fight.met.v1', 0)) || 0; }
  function metKindsNow() { var a = null; try { a = JSON.parse(ls('bohemia.fight.met_kinds.v1', '[]')); } catch (e) { a = null; } return Array.isArray(a) ? a : []; }
  function dayNow() { try { return loopDay() | 0; } catch (e) { return 1; } }
  function crewNow() { try { return crewCount() | 0; } catch (e) { return 3; } }
  function districtAt(at) { try { var t = om.at(at[0] | 0, at[1] | 0); return t ? t.district : null; } catch (e) { return null; } }
  /* party {count, faction, days, difficulty} -> { band: [enemy ids], faction, count }; ctx {key, district} */
  function roll(party, ctx) {
    var E = MAIN; if (!E || !party || !(party.count > 0)) return null;
    ctx = ctx || {};
    var P = { count: party.count | 0, faction: party.faction || 'brigands', days: party.days | 0 || 1, difficulty: party.difficulty | 0, act: party.act, over: +party.over || 1, skulls: party.skulls | 0 , told: party.told || null, cal: +party.cal || undefined };   /* ONE BUDGET A JOB: the calendar it was asked on */   /* BESTIARY ELEVEN (rule 554): the door's who, so the roll deals inside it (BESTIARY 7's people and 8's who, folded) */   /* BESTIARY 4 11/27, rules 491(a), 493(c): the men sent a rung up and the champion's stars ride the roll */
    /* the first game day's line (RUN's __EVERY_FIGHT_SIZED_TO_THE_CREW__, the shell's door holds the same): the company plus one */
    var cn = crewNow(); if ((ctx.day != null ? ctx.day : dayNow()) <= 1 && cn > 0 && P.count > cn + 1) { P.count = cn + 1; P.dayOneCap = true; }   /* JOBS 11/21: the day the fight comes, when the card says it */
    /* the board under the roll is dealt from the seed alone (no district), so the band is the same wherever he meets it; only the
       graveyard's ground deals its own dead */
    var gy = false; try { gy = !!ctx.district && E.F.isGraveyard({ district: ctx.district }); } catch (e) {}
    /* FACTIONS 11/3 (records/target/bb/bohemia_enemies.json road): the ground he meets them on picks WHO they are (roadDistrict), never
       the board, which stays dealt from the seed alone */
    var o = { auto: true, formation: null, party: P, met: ctx.met != null ? ctx.met : metNow(), metKinds: metKindsNow(), district: gy ? ctx.district : null, roadDistrict: ctx.district || null, act: P.act };   /* BESTIARY 5 (rule 499(i)): the kinds he has met, so a beast he never met comes sooner (road.until_met) */
    try { if (typeof isNight === 'function') o.night = !!isNight(); } catch (e) {}   /* the hour picks who walks (FACTIONS 11/3) */
    if (ctx.night != null) o.night = !!ctx.night;   /* JOBS 11/20 __THE_CARD_READS_THE_NIGHT__: a card reads a fight at its own hour and after the fights it comes after */
    ROLLN++;   /* a roll deals on the same rules a phone's slices play on: the slice in flight starts its run again */
    try {
      E.seed(seedOf('band:' + (ctx.key || '') + ':' + P.count + ':' + P.faction));
      E.F.setup(o);
      var band = E.F.S.units.filter(function (u) { return u.side === 'them'; }).map(function (u) { return u.kind; });
      var fac = (E.F.S.told && E.F.S.told.faction) || E.F.S.roadFaction || P.faction;   /* rule 554: the faction the deal stood (the dead only when told) */
      return { band: band, faction: fac, count: band.length, days: P.days, difficulty: P.difficulty, act: P.act, asked: party.count | 0, skulls: P.skulls };
    } catch (e) { return null; }
  }
  /* what they are, in a word, from what stands: MEN, or the beasts by their own names */
  var KIND_WORDS = { direwolf: ['DIRE WOLF', 'DIRE WOLVES'], frenzied_direwolf: ['DIRE WOLF', 'DIRE WOLVES'], hyena: ['HYENA', 'HYENAS'], frenzied_hyena: ['HYENA', 'HYENAS'],
    /* BEASTS 2 11/3 (rule 345 amended (b)): every beast the jobs now deal says what it is on the meet card */
    coyote: ['COYOTE', 'COYOTES'], mountain_lion: ['LION', 'LIONS'], feral_hog: ['HOG', 'HOGS'], camelops: ['CAMEL', 'CAMELS'], feral_bull: ['BULL', 'BULLS'],
    wardog: ['DOG', 'DOGS'], warhound: ['DOG', 'DOGS'], armored_wardog: ['DOG', 'DOGS'], short_faced_bear: ['BEAR', 'BEARS'], ground_sloth: ['GROUND SLOTH', 'GROUND SLOTHS'],
    sabre_tooth: ['SABRE-TOOTH', 'SABRE-TOOTHS'], american_lion: ['GIANT LION', 'GIANT LIONS'], ancient_bison: ['BISON', 'BISON'], ice_age_horse: ['HORSE', 'HORSES'], teratorn: ['TERATORN', 'TERATORNS'],
    /* BESTIARY 11/9 (rule 440(f)): the lab seven */
    american_cheetah: ['CHEETAH', 'CHEETAHS'], harringtons_goat: ['GOAT', 'GOATS'], stilt_legged_horse: ['STILT HORSE', 'STILT HORSES'],
    pleistocene_jaguar: ['JAGUAR', 'JAGUARS'], large_headed_llama: ['LLAMA', 'LLAMAS'], long_horned_bison: ['LONGHORN', 'LONGHORNS'], columbian_mammoth: ['MAMMOTH', 'MAMMOTHS'], shrub_ox: ['SHRUB-OX', 'SHRUB-OXEN'] };   /* draft:true */
  var FACTION_WORDS = { beasts: ['BEAST', 'BEASTS'], ghosts: ['DEAD ONE', 'DEAD'], machines: ['ROBOT', 'ROBOTS'], kids: ['KID', 'KIDS'],
    flock: ['FAITHFUL', 'THE FLOCK'], hired: ['HIRED GUN', 'HIRED GUNS'], takers: ['HEAD TAKER', 'HEAD TAKERS'], casino: ['GUNNER', 'THE EYE IN THE SKY'],   /* BESTIARY 11/17; draft:true */
    old_order: ['GUARD UNIT', 'THE OLD ORDER'],   /* BESTIARY 5 11/30 (the Old Order's machines); draft:true */
    house: ['HOUSE MAN', 'HOUSE MEN'], watch: ['NEIGHBOR', 'BLOCK WATCH'], keepers: ['KEEPER', 'KEEPERS'], water: ['WATER MAN', 'WATER PEOPLE'],
    wolves: ['DIRE WOLF', 'DIRE WOLVES'], hyenas: ['HYENA', 'HYENAS'], dogs: ['DOG', 'DOGS'], coyotes: ['COYOTE', 'COYOTES'], lions: ['LION', 'LIONS'],
    hogs: ['HOG', 'HOGS'], camels: ['CAMEL', 'CAMELS'], bulls: ['BULL', 'BULLS'], bears: ['BEAR', 'BEARS'], sloths: ['GROUND SLOTH', 'GROUND SLOTHS'],
    sabres: ['SABRE-TOOTH', 'SABRE-TOOTHS'], prides: ['GIANT LION', 'GIANT LIONS'], bison: ['BISON', 'BISON'], horses: ['HORSE', 'HORSES'],
    cheetahs: ['CHEETAH', 'CHEETAHS'], goats: ['GOAT', 'GOATS'], stilts: ['STILT HORSE', 'STILT HORSES'], jaguars: ['JAGUAR', 'JAGUARS'],
    llamas: ['LLAMA', 'LLAMAS'], longhorns: ['LONGHORN', 'LONGHORNS'], mammoths: ['MAMMOTH', 'MAMMOTHS'], shrub_oxen: ['SHRUB-OX', 'SHRUB-OXEN'] };   /* draft:true; FACTIONS 11/3; BEASTS 2 11/3; BESTIARY 11/9 */
  function kindWord(band, faction) {
    var n = band && band.length || 0; if (!n) return 'MEN';
    var words = band.map(function (id) { return KIND_WORDS[id] || null; });
    if (words.every(function (w) { return w; })) {
      var plural = {}; words.forEach(function (w) { plural[w[1]] = w; });
      var ks = Object.keys(plural);
      if (ks.length === 1) return n === 1 ? plural[ks[0]][0] : ks[0];
    }
    var F = FACTION_WORDS[faction]; if (F) return n === 1 ? F[0] : F[1];
    return n === 1 ? 'MAN' : 'MEN';
  }
  /* THE ONE DOOR: every encounter's party is rolled here before the meet card shows it (RUN's cityHandOver calls this first) */
  function rollInto(msg) {
    if (!msg || msg.type !== 'BOHEMIA_CITY_ENCOUNTER' || !msg.party || typeof msg.party !== 'object' || Array.isArray(msg.party)) return false;
    if (Array.isArray(msg.party.band) && msg.party.band.length) return true;
    if (!MAIN) { engine(); return false; }
    var at = (msg.at && msg.at.gx != null) ? [msg.at.gx | 0, msg.at.gy | 0] : null;
    if (!at) { try { at = [city.x, city.y]; } catch (e) { at = [0, 0]; } }
    if (!msg.district) msg.district = districtAt(at);
    var asked = msg.party.faction;
    var r = roll(msg.party, { key: String(msg.why || msg.label || 'encounter') + ':' + (msg.party.count | 0), district: msg.rollDistrict !== undefined ? msg.rollDistrict : msg.district });   /* JOBS 11/21: a card's place with no district rolls no district (null), never the road beside it */   /* JOBS 11/20 __THE_CARD_S_PLACE_IS_THE_FIGHT_S__: a job's fight rolls at the card's own place */
    if (!r || !r.band.length) return false;
    if (!(+msg.party.want > 0)) msg.party.want = (msg.party.count | 0) * Math.max(1, +msg.party.over || 1);   /* __THE_BEAST_GROWS_WITH_YOU__ (rule 637(c)): what the math sent, before the count is the band's (a beast band's champions read it) */
    msg.party.band = r.band; msg.party.count = r.band.length; msg.party.faction = r.faction; msg.party.rolled = true;
    msg.party.what = kindWord(r.band, r.faction);
    /* __EVERY_JOB_NAMES_ITS_FOE__ (JOBS 11/10, a marked line in WORLD's file): the job's own name for its enemy ('the thieves after the
       cold box') stands while the roll kept people; the ground can turn a road's brigands into animals (FACTIONS 11/3), and then they
       are named as themselves (measured on the phone: the thieves came as one wild horse and the end screen said THE THIEVES); JOBS 11/14: and a
       job that asked for 'beasts' names the animal it met (the tunnel watch said WHATEVER CAME UP THE TUNNEL ARE DOWN for one hyena) */
    if (msg.foe && asked && (r.faction !== asked || asked === 'beasts') && r.band.every(function (id) { return !!KIND_WORDS[id]; })) msg.foe = (r.band.length === 1 ? 'a ' : 'the ') + String(msg.party.what).toLowerCase();
    try { msg.party.word = partyWord(r.band.length); } catch (e) {}
    var beast = r.faction === 'beasts' || r.band.every(function (id) { return !!KIND_WORDS[id]; });
    msg.roster = r.band.map(function () { return { arch: beast ? 'beast' : 'human' }; });
    root.__JOB_ROLLED = { why: msg.why || null, asked: r.asked, band: r.band.slice(), faction: r.faction, what: msg.party.what, at: Date.now() };
    return true;
  }

  /* ---------- HIS CREW AS IT STANDS: the fight's own door ---------- */
  var CREW_K = { at: 0, key: null };
  function doorOpts(party, at, why, legGo) {
    var d = { world: { day: dayNow(), night: (function () { try { return !!isNight(); } catch (e) { return false; } })() }, district: districtAt(at || [0, 0]),
      party: party, crewCount: crewNow(), firstDay: dayNow() <= 1 };
    if (why) d.why = String(why); if (legGo) d.legGo = String(legGo);   /* STAFF 7 12/6 (rule 515(b)): the fight's kind (and a job leg's where), so the door stands the camp only where the fight will (a lair's camp waits behind) */
    var o = null, P = null;
    try { P = root.parent && root.parent !== root ? root.parent : null; } catch (e) { P = null; }
    if (P) try {
      if (typeof P.nfOpts === 'function') {
        /* the door is asked, never walked through: what it keeps of a hand-over is put back as it was */
        var nfDay = P.NF ? P.NF.day : undefined, handed = P.__NF_HANDED;
        o = P.nfOpts(d);
        if (P.NF) P.NF.day = nfDay; P.__NF_HANDED = handed;
      }
    } catch (e) { o = null; }
    if (!o) {   /* the map alone (a checker's page): the origin's men */
      o = { kind: null, company: null, party: null };
      try { var st = LOOP.start || {}; if (st.company) { o.company = st.company.slice(0, Math.max(1, crewNow())); o.cap = st.cap; } } catch (e) {}
      if (party) o.party = { count: party.band ? party.band.length : party.count, band: party.band, faction: party.faction, days: party.days, difficulty: party.difficulty, rolled: true, skulls: party.skulls | 0 };
    }
    o.auto = true; o.odds = false; o.met = 0; o.deploy = false;
    return JSON.parse(JSON.stringify(o));
  }
  /* the crew the door would hand over, as a key: a hire, a death, a man laid up or healed, a new coat, a new line. Never stale:
     the door is asked again whenever anything it reads has changed (measured 10/26: a key kept for a second and a half let fifty
     reads made the moment the crew changed reuse the old crew's plays) */
  var CREW_SRC = ['bohemia.company.v1', 'bohemia.company.line.v1', 'bohemia.hired.v1', 'bohemia.walked.v1', 'bohemia.taken.v1', 'bohemia.fight.after.v1', 'bohemia.fight.formation.v1'];
  function crewSig() {
    var s = dayNow() + '|' + crewNow(); try { s += '|' + JSON.stringify((LOOP.start && LOOP.start.company) || null); } catch (e) {}
    for (var i = 0; i < CREW_SRC.length; i++) s += '|' + ls(CREW_SRC[i], '');
    try { var P = root.parent && root.parent !== root ? root.parent : null; if (P && P.BOH_START && P.BOH_START.picks) s += '|' + JSON.stringify(P.BOH_START.picks()); } catch (e) {}
    return seedOf(s);
  }
  function crewKey() {
    var sig = crewSig(); if (CREW_K.key && CREW_K.sig === sig) return CREW_K.key;
    var o = doorOpts(null, null), c = o.company || [];
    var k = dayNow() + '|' + (o.cap | 0) + '|' + c.map(function (m) { var g = m && m.gear || {}; return [m && m.name, m && m.level, m && m.background, g.main, g.off, g.body, g.head, (m && m.perks || []).length].join(','); }).join(';') +
      '|' + JSON.stringify(o.formation || ls('bohemia.fight.formation.v1', ''));
    CREW_K = { sig: sig, key: String(seedOf(k)) };
    return CREW_K.key;
  }

  /* ---------- THE READS: one job's fights, played ---------- */
  var READS = {}, FIGHTS = {}, Q = [], BUSY = null, JOBN = 0, PLAYED = {}, LAST = {};   /* LAST: the latest finished read of a job at a place, any crew */
  /* __A_NEW_CREW_IS_PLANNED_OVER_FRAMES__ (PLUMBER 7, 11/7/26, ask line 441, rule 418: every change at sixty frames a second).
     MEASURED on the phone (records/BOHEMIA_PLUMBER_THE_MAP_S_LIGHTS_AND_EVERY_CHANGE_AT_SIXTY_11_7_26.md): opening the crew screen
     the first time hands the fight's door the crew screen's own company (its names, its line), so the crew key turns, and the phone's
     next deal planned every job in the valley again for it in one piece: 28 plans, 466 ms at full speed (about 1.9 s at 4x), the crew
     screen's grow frozen at 13.6 frames a second, its worst frame 550 ms. A hire, a death, a new coat did the same on the map.
     NOW: a board's own ask (later) for a crew nothing has been played for yet cannot be read before its plays come back whatever is
     done now, so the deal gets 'reading' at once (what it got before: a deal posts a job that is reading) and the plans are made a
     few at a time in the frames' gaps, never under a change that is playing (the top window's BohemiaMotion). What he looks at is
     planned at once, as before. A checker's old way: window.__JOB_DANGER_SYNC = true. */
  var BUDGET = { t: 0, used: 0 };   /* __A_BOARD_PLANS_IN_A_BUDGET__: the board's own plans made at once in one piece of work, in ms */
  var PLANQ = [], PLAYED_CK = {}, PLANT = null, PLANST = { deferred: 0, planned: 0, dropped: 0, slices: 0, sliceMax: 0, planMax: 0, waited: 0 };
  function doorHear() { try { var W = root.top, D = W && W.document; if (!D || W.__BOH_DOOR_HEARD) return;   /* his last touch on the top page, by the clock */
    W.__BOH_DOOR_HEARD = 1; var hear = function () { W.__BOH_DOOR_TOUCH = Date.now(); }; D.addEventListener('pointerdown', hear, true); D.addEventListener('keydown', hear, true); } catch (e) {} }
  function doorUp() { try { var W = root.top, D = W && W.document; if (!D) return false;   /* __NO_PLANS_UNDER_HIS_FINGER_ON_THE_DOOR__: the door or the barber's chair on the glass */
    var f = D.getElementById('front'); if (f && !W.__PLAY_BEGAN && f.offsetWidth > 0 && W.getComputedStyle(f).display !== 'none') return true;
    var m = D.getElementById('mainmaker'); return !!(m && m.offsetWidth > 0 && W.getComputedStyle(m).display !== 'none'); } catch (e) { return false; } }
  function doorTouched() { try { return Date.now() - (root.top.__BOH_DOOR_TOUCH || 0) < CFG_DOOR_QUIET; } catch (e) { return false; } }
  var CFG_DOOR_QUIET = 2500;   /* ms after his last touch on the door or the chair */
  function motionBusy() { try { var T = root.top; if (T && T.BohemiaGlass && T.BohemiaGlass.quiet && T.BohemiaGlass.quiet('plans')) return true;   /* SMOOTH TWO __THE_GLASS_S_RATE__ (rule 662(f)): a screen popping out of the phone (BohemiaPop) is a change playing too */
    return !!(T && T.BohemiaMotion && typeof T.BohemiaMotion.busy === 'function' && T.BohemiaMotion.busy()); } catch (e) { return false; } }
  function planSoon(ms) { if (PLANT != null || !PLANQ.length) return;   /* a gap of frames, then the page's idle time (a slice is one job's plan at most past 6 ms) */
    PLANT = setTimeout(function () { try { if (typeof root.requestIdleCallback === 'function') { root.requestIdleCallback(planSlice, { timeout: 400 }); return; } } catch (e) {} planSlice(); }, ms == null ? 100 : ms); }
  function planSlice() {
    PLANT = null; if (!PLANQ.length) return;
    /* a change is playing: after it; a change takes 250 to 1,000 ms, so past 1.5 s of one (a piece held while a town is open) the
       plans go on at their own pace until it ends */
    if (motionBusy()) { if (!PLANST.waitFrom) PLANST.waitFrom = Date.now(); if (Date.now() - PLANST.waitFrom < 1500) { PLANST.waited++; return planSoon(120); } }
    /* CAMP FOUR __NO_PLANS_UNDER_THE_CAMP__ (rule 480(c), rule 472(e), 11/26): MEASURED (the demo upright, CPU 4x, a won fight, MAKE CAMP,
       the long animation frames): while the camp stood, a plan in each idle gap held the camp's frames 211 to 352 ms (one job's plan is one
       piece: its routes and its fights' deal), and the camp's hours turned the day, which asks every job again for each new day. Nobody
       reads a waiting plan under the camp's glass (what he looks at is still planned at once, a town's board in a town's rest included),
       so the plans wait for the camp to end and are made once, for the day and the crew he leaves with. window.__PLANS_UNDER_CAMP = the
       way it was. */
    if (!root.__PLANS_UNDER_CAMP) { var CC = null; try { CC = root.BohemiaMapCamp; } catch (e) { CC = null; } if (CC && CC.on && CC.on()) { PLANST.campWaited = (PLANST.campWaited | 0) + 1; return planSoon(1000); } }
    else PLANST.waitFrom = 0;
    /* UI FIVE __NO_PLANS_UNDER_HIS_FINGER_ON_THE_DOOR__ (11/27, rule 480(c), rule 482, the routine's 'the next screen he meets, never
       choppy'). MEASURED (the demo, CPU 4x, a fresh phone, NEW GAME): a tap on a crew pick held the door's frames 333 to 400 ms (long
       tasks 425, 243, 219 ms upright; 337, 210 on its side), and the profile put 876 of them here: the pick turns the crew key (its
       company, its cap), so every job in the valley is planned again, one job of about 300 ms a slice, starting 100 ms after his tap,
       on top of the door redrawing under his finger. Holding them for the whole door only moved them (measured: GO and the 10 s after it
       38 -> 24 frames a second, the plans landing on the squad's tape). So they wait only while his finger is busy on the door or the
       barber's chair (2.5 s after his last touch there) and run while he reads, as before: done by GO, never under a pick. What he looks
       at is still planned at once (a town's board asks). window.__PLANS_UNDER_THE_DOOR = the way it was. */
    doorHear();
    if (!root.__PLANS_UNDER_THE_DOOR && doorUp() && doorTouched()) { PLANST.doorWaited = (PLANST.doorWaited | 0) + 1; return planSoon(400); }
    /* SPEED ONE __NO_PLANS_UNDER_THE_FIGHT__ (12/15/26, ask rows 1221, 1227; VAMILY rules 400, 529, 662). MEASURED (his late save, a road
       fight on AUTO, the laptop, a trace of every task over 50 ms): one job's plan here, 50 to 120 ms in one piece at full speed (about
       four times that on a phone's CPU), ran inside the fight: 179 ms of the fight's long tasks in 10 s, the fight's frames held. The
       map's frame is off the glass under a fight (the phone board's own test, __NOTHING_WORKS_UNDER_THE_FIGHT__) and nobody reads a
       waiting plan there: the plans wait for the map to come back and are made then, for the crew he comes home with. What he looks
       at is still planned at once. window.__PLANS_UNDER_THE_FIGHT: the way it was. */
    if (!root.__PLANS_UNDER_THE_FIGHT) { try { var FE = root.frameElement; if (FE && !FE.getClientRects().length) { PLANST.fightWaited = (PLANST.fightWaited | 0) + 1; return planSoon(1000); } } catch (e) {} }
    /* MAP ENGINE ONE __NO_PLANS_WHILE_THE_MAP_MOVES__ (12/16/26, VAMILY rule 668, ask rows 1299, 1300; records/
       BOHEMIA_MAP_ENGINE_ONE_RESEARCH_12_16_26.md). MEASURED (tools/bohemia_map_engine_measure.js, his late save, the phone upright, CPU
       4x): a finger dragging the map, 1,765 to 2,067 ms of the drag's profile was this planner (one job's plan, its band rolled by the
       fight's whole setup, is one piece of 200 to 480 ms there), every piece a frozen frame under his finger; and on his iPhone it is
       worse than this box shows: Safari has no requestIdleCallback (WebKit's own tracker; MDN's table), so planSoon's timer runs a slice
       whatever the glass is doing. A plan nobody reads now waits while the map moves under him: his finger on it (MAP_GROUND.hand), two
       fingers (ZGEST.down), the party on the road (TRAVEL), and 400 ms after any of them; at most 20 s in a row, then a slice goes. What
       he looks at is still planned at once (a town's board). window.__PLANS_WHILE_THE_MAP_MOVES = the old way. */
    if (!root.__PLANS_WHILE_THE_MAP_MOVES && mapMoving()) { if (!PLANST.moveFrom) PLANST.moveFrom = Date.now(); if (Date.now() - PLANST.moveFrom < 20000) { PLANST.moveWaited = (PLANST.moveWaited | 0) + 1; return planSoon(200); } }
    PLANST.moveFrom = 0;
    var t0 = performance.now(), ck = crewKey(), day = dayNow(), n = 0;
    while (PLANQ.length && (n === 0 || performance.now() - t0 < CFG.slice_ms)) {
      var rk = PLANQ.shift(), R = READS[rk]; if (!R || !R.plan) continue;
      if (R.crew !== ck || R.plan.day !== day) { delete READS[rk]; PLANST.dropped++; continue; }   /* a crew or a day he no longer has: asked again, it reads afresh */
      var t1 = performance.now(), pid = R.id, ppl = R.place; planOne(R, true); n++; var pm = performance.now() - t1; if (pm > PLANST.planMax) { PLANST.planMax = pm; PLANST.worst = pid + '@' + ppl; }
      /* read the moment it was planned (its fights played meanwhile, or none): the deal asks again, as a read come back does */
      if (READS[rk] === R && R.state === 'read') { paintAll(R); if (R.clean < CFG.cut_one) FITV++; say('bohemia-job-danger', { id: R.id, place: R.place, stars: R.stars, danger: R.danger }); }
    }
    PLANST.slices++; PLANST.sliceMax = Math.max(PLANST.sliceMax, performance.now() - t0);
    planSoon(100);   /* the frames between: about one frame in six touched while plans are made */
  }
  /* MAP ENGINE ONE __NO_PLANS_WHILE_THE_MAP_MOVES__: the map moving under him, now or in the last 400 ms */
  var MOVED_AT = 0;
  function mapMoving() {
    var now = Date.now(), on = false;
    try { var MG = root.MAP_GROUND; if (MG && MG.hand) on = true; } catch (e) {}
    try { if (typeof ZGEST !== 'undefined' && ZGEST && ZGEST.down) on = true; } catch (e) {}
    try { if (typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length && (typeof TRAVEL_SPEED === 'undefined' || TRAVEL_SPEED > 0)) on = true; } catch (e) {}
    if (on) MOVED_AT = now;
    return on || now - MOVED_AT < 400;
  }
  function planOne(R, later) {
    var P = R.plan; if (!P) return; delete R.plan;
    var qi = PLANQ.indexOf(R.key); if (qi >= 0) PLANQ.splice(qi, 1);
    var fs = null; try { fs = fightsFor(P.o, P.place); } catch (e) { fs = null; }
    PLANST.planned++;
    if (!fs) { if (READS[R.key] === R) delete READS[R.key]; return; }
    fill(R, fs, later);
  }
  function townOf(place) { try { return BohemiaJobKinds.realPlace(place); } catch (e) { return null; } }
  /* the fights a job (an offer at a place, or a job he holds) brings, each rolled: [{ what, p, band, faction, key }] */
  function fightsFor(o, place) {
    if (!root.BohemiaJobKinds || !BohemiaJobKinds.fightsOf) return null;
    var held = !!(o && o.plays), job = held ? o : null;
    if (!job) { var t = townOf(place); if (!t) return null; job = BohemiaJobKinds.plan(o, { name: t.name, x: t.x, y: t.y }); }
    if (!job) return null;
    var list = BohemiaJobKinds.fightsOf(job, held ? {} : { offer: o, place: place });
    if (!list) return null;
    /* __THE_CARD_READS_THE_NIGHT__ (JOBS 11/20, rule 461; a marked block in WORLD's reader): the fight is rolled when it comes, at its
       hour and after the fights before it (the night picks who walks; the company's first fight is brigands, the road's factions after
       it, ours.json road_factions after_fights). The card read them all at the hour of reading and the fights met so far: a night
       watch's card named the day's crowd, so it said 'whoever comes in the dark'. Now a fight in the dark (fightsOf's dark) is read at
       night and each sure fight after the ones that come before it */
    var metBase = 0, before = 0; try { metBase = metNow(); } catch (e) {}
    /* __THE_CARD_READS_THE_HOUR__ (JOBS 11/21, rule 461; the handoff's [the stars and the hour]): a fight comes when he gets there, not
       when he reads the card. MEASURED (the demo, every job at every town read at 16:30 and again at its first fight's arrival on the
       trip's own minutes): 858 first fights land on the other side of nightfall, and 363 of them named another crowd ('2 ancient bison'
       read, 1 ground sloth at the hour he arrives). Each fight is read at the minute the trip brings him to its place (the trip's walk:
       the road to the town, then its legs to the nearest stop), its hour (night or day) and its day */
    var TRP = null, nowMin = 0, nowDay = 1; try { TRP = BohemiaJobKinds.trip ? BohemiaJobKinds.trip(o, place) : null; nowMin = T.min; nowDay = dayNow(); } catch (e) { TRP = null; }
    var NF = (typeof NIGHT_FROM === 'number') ? NIGHT_FROM : 18 * 60;
    var whenOf = function (f) {
      if (!TRP || !TRP.job || !f.at) return null;
      var J = TRP.job, base = TRP.toTown && !TRP.here ? (+TRP.toTown.mins || 0) : 0, legs = J.legs || [], ends = J.ends || [], fx = f.at.x != null ? f.at.x : f.at[0], fy = f.at.y != null ? f.at.y : f.at[1], k = -1, sum = 0;
      for (var i = 0; i < ends.length; i++) { var e = ends[i]; if (!e) continue; var ex = e.x != null ? e.x : e[0], ey = e.y != null ? e.y : e[1]; if (Math.abs(ex - fx) + Math.abs(ey - fy) <= 4) { k = i; break; } }
      if (k < 0) k = 0;
      var wt = 0; for (var j = 0; j <= k && j < legs.length; j++) { sum += (+legs[j].mins || 0) + (+legs[j].wait || 0); wt += +legs[j].wait || 0; }   /* a leg's own wait (an ambush's, a watch's) comes before its fight */
      var m = nowMin + base + sum, DT = (typeof DAY !== 'undefined' && DAY && DAY.NIGHT_MIN) || 22 * 60;   /* the map's day turns at 22:00 (its day loop's NIGHT_MIN; measured) */
      return { night: (m % 1440) >= NF || (m % 1440) < 6 * 60, day: nowDay + Math.floor((m - DT) / 1440) - Math.floor((nowMin - DT) / 1440), mins: Math.round(base + sum), waits: Math.round(wt) };
    };
    return list.map(function (f) {
      var metAt = f.road ? metBase : metBase + before; if (!f.road && f.p >= 0.999) before++;
      var W = f.road || f.dark ? null : whenOf(f);
      var party = null; try { party = f.road ? partyMath('roaming', { x: f.at ? f.at.x : 0, y: f.at ? f.at.y : 0 }) : partyMath('job', { skulls: job.skulls }); } catch (e) { party = { count: f.n, days: 1, difficulty: 1 }; }
      party = { count: f.n, faction: f.faction || 'brigands', days: party.days, difficulty: party.difficulty, over: f.road ? 1 : +party.over || 1, skulls: f.road ? 0 : job.skulls | 0 };
      try { party.told = root.BohemiaTold ? BohemiaTold.ofFoe(party.faction) : null; } catch (e) {}   /* rule 554: the card reads the fight the door will tell */
      var at = f.at ? [f.at.x | 0, f.at.y | 0] : null, why = f.why || (f.road ? 'road:' + o.id : 'contract:' + o.id + ':' + f.what);   /* the hand-over's own why, so the band read is the band met */
      var gnd = f.ground ? [f.ground.x != null ? f.ground.x | 0 : f.ground[0] | 0, f.ground.y != null ? f.ground.y | 0 : f.ground[1] | 0] : at;   /* JOBS 11/21 __THE_ONES_WHO_MOVED_IT__: the crowd's own ground */
      var r = Array.isArray(f.band) && f.band.length ? { band: f.band.slice(), faction: f.faction || party.faction, days: party.days, difficulty: party.difficulty, skulls: party.skulls }   /* JOBS 5 __ONE_TRUE_COUNT__: a hunt's pack carries the band it rolled (slices/bohemia_job_kinds.js bandPack); read as it stands */
        : roll(party, { key: why + ':' + f.n, district: gnd ? districtAt(gnd) : null, night: f.dark ? true : (W ? W.night : undefined), met: metAt, day: W ? W.day : undefined });
      return r ? { what: f.what, why: why, go: f.go || null, n: f.n, p: f.p, band: r.band, faction: r.faction, days: r.days, difficulty: r.difficulty, skulls: r.skulls | 0, at: at, road: !!f.road, hours: f.hours, dark: !!f.dark, comes: W ? W.mins : null, waits: W ? W.waits : null } : null;
    }).filter(Boolean);
  }
  /* JOBS NINE 12/6: the campaign is in the key (a new valley in the same page is new bands; measured: a survey switching WORLD_SEED read the last valley's) */
  function campOf() { try { return String(root.WORLD_SEED != null ? root.WORLD_SEED : (root.parent && root.parent !== root ? root.parent.WORLD_SEED : '') || ''); } catch (e) { return ''; } }
  function readKey(o, place) { return campOf() + '#' + String(o && o.id) + '@' + String(place || (o && o.from) || '') + (o && o.plays ? ':held:' + (o.stage || '') + ':' + (o.wave | 0) + ':' + (o.got | 0) + ':' + ((o.ambush || []).length) + ':' + (o.bands | 0) + ':' + (o.holders ? o.holders.n : '') : ''); }
  function fightBase(f, ck) { return ck + '|' + f.band.join(',') + '|' + f.faction + '|' + (f.days | 0) + '|' + (districtAt(f.at || [0, 0]) || '') + campTag(f); }
  /* STAFF 7 12/6 (rule 515(b)): a fight his camp waits behind is another fight (more of his fighters, nobody at the back), read apart */
  function campTag(f) { try { var C = root.BohemiaCamp; return C && C.inFight && f && f.why && !C.inFight({ why: f.why, legGo: f.go || null }).camp ? '|nocamp' : ''; } catch (e) { return ''; } }
  /* A SURE FIGHT NEVER BORROWS A LIGHT READ (measured 10/26, rule 254's gate): a job's sure fight and its road fight often share a
     band and a district, and whichever was queued first set the plays: the road's, 8 plays and no playing on, so most sure fights
     were read on 8 (7 of 8 = 0.875 where 100 plays said 0.77). A fight that comes for sure is read full; a fight that only might
     come takes a full read of its band when there is one, else its own light one */
  function fightKey(f, ck, sure) { var b = fightBase(f, ck); if (f.p >= 0.25) return b + '|full';
    return (sure && sure[b]) || (PLAYED[b + '|full'] && !PLAYED[b + '|full'].broke) || FIGHTS[b + '|full'] ? b + '|full' : b + '|light'; }
  function combine(R) {
    if (R.plan) return false;   /* not planned yet: nothing to read */
    var clean = 1, n = 0, all = true, broke = null;
    R.fights.forEach(function (f) {
      var P = PLAYED[f.fk]; if (P && P.broke) broke = P.broke; if (!P || !P.runs) { all = false; return; }
      /* A RUN IS WORTH WHAT THE AUTO BUTTON COUNTS IT (rule 254: one calculator, one scale): the fight's oddsRunValue, and the
         fight's number is the plain mean of its runs, as the AUTO colour's is (prior 0, job_danger.json) */
      var c = (P.sum + CFG.prior) / (P.runs + 2 * CFG.prior);
      f.clean = c; f.runs = P.runs; f.won = P.won;
      clean *= 1 - f.p * (1 - c); n += P.runs;
    });
    if (broke) { R.state = 'broke'; R.broke = broke; return false; }   /* a copy that cannot play reads nothing: the skulls stay */
    if (!all) return false;
    R.clean = clean; R.danger = 1 - clean; R.runs = n; R.state = 'read';
    R.stars = clean >= CFG.cut_one ? 1 : clean <= CFG.cut_three ? 3 : 2;
    R.blood = bloodOf(R.danger);
    if (R.base) LAST[R.base] = { stars: R.stars, danger: R.danger, clean: R.clean, blood: R.blood, crew: R.crew };
    return true;
  }
  /* the read for an offer at a place, or a held job: null until it can start; {state:'reading'} until every fight is played */
  function read(o, place, later) {
    if (!o || !o.id) return null;
    if (!MAIN) { engine(); return null; }
    var ck = crewKey(), rk = readKey(o, place) + '|' + ck + '|' + dayNow();
    var R = READS[rk];
    if (R) { if (R.plan && !later) planOne(R, false); if (READS[rk] !== R) return null; if (R.state !== 'read' && combine(R)) paintAll(R); return R; }
    var base = readKey(o, place);
    /* __A_BOARD_PLANS_IN_A_BUDGET__ (FIXES 11/10, ask row 538, rule 441: 'no step that freezes over half a second'). MEASURED on the
       demo (a CPU profile of MAKE CAMP after a won road fight, gates F538): the phone's board, the first time it paints after the
       fight, asked the shelf for every place's jobs, and every job new to the day was planned here at once (fightsFor, the fight's
       own setup): 322 ms of one 331 ms task on this box, 866 ms on another run, in the very moment MAKE CAMP opens. A crew with
       plays already took this road (the line above is a NEW crew's). NOW a board's own ask plans at once only inside a budget
       (budget_ms of one piece of work); past it the rest are planned a few at a time in the gaps, as a new crew's are: the deal
       gets 'reading' for them, what it got before for a job not read yet */
    var bnow = performance.now(); if (bnow - BUDGET.t > 50) { BUDGET.t = bnow; BUDGET.used = 0; }
    /* MAP ENGINE ONE __A_CARD_WITH_A_READ_NEVER_WAITS_FOR_THE_NEXT__ (12/16/26, VAMILY rule 668, ask row 1300): MEASURED (the phone
       upright, CPU 4x, his late save, a walk on the map): one frame of 5,583 ms, the phone's two cards (bohemia_phone_board.js post ->
       bleed) planning their jobs at once for the day the walk had just turned (fightsFor, 1,968 ms of the walk's profile). A card that
       has a read of that job at that place (LAST: the last day's, any crew) shows it, red, while the new one plays (paintOne's R.prev,
       F28), so the phone's cards ask 'soft': planned in the gaps like the board's own deals, never at once. A card with no read yet is
       planned at once, as before. window.__CARD_PLANS_AT_ONCE = the old way. */
    if (later === 'soft' && (root.__CARD_PLANS_AT_ONCE || !LAST[base])) later = undefined;
    if (later && !o.__fights && !root.__JOB_DANGER_SYNC && (!PLAYED_CK[ck] || BUDGET.used >= CFG.budget_ms || later === 'soft')) {   /* __A_NEW_CREW_IS_PLANNED_OVER_FRAMES__ */
      if (PLAYED_CK[ck]) PLANST.overBudget = (PLANST.overBudget | 0) + 1;
      R = READS[rk] = { key: rk, base: base, prev: LAST[base] || null, id: o.id, place: place || o.from || null, crew: ck, fights: [], state: 'reading', at: Date.now(), els: [], plan: { o: o, place: place, day: dayNow() } };
      trimReads(); PLANQ.push(rk); PLANST.deferred++; planSoon(); return R;
    }
    var fs = null; try { fs = o.__fights ? o.__fights.map(function (f) { return Object.assign({}, f, { band: f.band.slice() }); }) : fightsFor(o, place); } catch (e) { fs = null; }
    if (later) BUDGET.used += performance.now() - bnow;   /* __A_BOARD_PLANS_IN_A_BUDGET__ */
    if (!fs) return null;
    R = READS[rk] = { key: rk, base: base, prev: LAST[base] || null, id: o.id, place: place || o.from || null, crew: ck, fights: fs, state: 'reading', at: Date.now(), els: [] };
    trimReads();
    fill(R, fs, later);
    return R;
  }
  function trimReads() { var ks = Object.keys(READS); if (ks.length > 400) ks.sort(function (a, b) { return READS[a].at - READS[b].at; }).slice(0, ks.length - 400).forEach(function (k) { if (READS[k].state !== 'reading') delete READS[k]; }); }
  /* a read's fights, planned: each fixed with its hand-over and put in the line to be played */
  function fill(R, fs, later) {
    var rk = R.key, ck = R.crew;
    R.fights = fs;
    /* what he is looking at now goes first: a fight asked for again moves to the front of the line */
    fs.forEach(function (f) { f.opts = doorOpts({ count: f.band.length, band: f.band, faction: f.faction, days: f.days, difficulty: f.difficulty, skulls: f.skulls | 0 }, f.at, f.why, f.go); });   /* the hand-over each fight is played with, fixed with the read */
    /* a read the board asks for itself (rule 255: is it fit to post?) waits at the back of the line, behind what is on the glass */
    var sure = {}; fs.forEach(function (f) { if (f.p >= 0.25) sure[fightBase(f, ck)] = 1; });
    fs.slice().reverse().forEach(function (f) { f.fk = fightKey(f, ck, sure);
      if (!PLAYED[f.fk] && !FIGHTS[f.fk]) { FIGHTS[f.fk] = { fk: f.fk, f: f, reads: [rk], later: !!later }; if (later) Q.push(f.fk); else Q.unshift(f.fk); }
      else if (FIGHTS[f.fk]) { FIGHTS[f.fk].reads.push(rk); if (f.p >= 0.25 && !(FIGHTS[f.fk].f.p >= 0.25)) FIGHTS[f.fk].f = f; if (!later) FIGHTS[f.fk].later = false; var qi = Q.indexOf(f.fk); if (qi > 0 && !later) { Q.splice(qi, 1); Q.unshift(f.fk); } } });
    if (!fs.length) { R.clean = 1; R.danger = 0; R.stars = 1; R.blood = 0; R.state = 'read'; R.runs = 0; }
    else if (combine(R)) {}
    if (!later && BUSY && BUSY.later && fs.some(function (f) { return f.fk !== BUSY.fk && !PLAYED[f.fk]; })) yieldBusy();
    pump();
    return R;
  }
  /* WHAT HE IS LOOKING AT GOES FIRST, NOW (rule 255): a board's own ask (is it fit to post?) being played gives the reader up to a
     read for the glass: it goes back to the end of the line and starts again there (measured 10/26: a job on the glass waited behind a
     board's 96 plays of twelve men, about half a minute) */
  function yieldBusy() {
    var J = BUSY; if (!J) return;
    if (J.viaWorker && W) { try { W.postMessage({ stop: J.id }); } catch (e) {} }
    BUSY = null; if (FIGHTS[J.fk] && Q.indexOf(J.fk) < 0) Q.push(J.fk);
  }
  function pump() {
    if (BUSY || !Q.length || !MAIN) return;
    var fk = Q.shift(), F = FIGHTS[fk]; if (!F) return pump();
    /* a board's own ask (rule 255) for a crew he no longer has is dropped: the next deal asks again for the crew he has */
    if (F.later && fk.indexOf(crewKey() + '|') !== 0) { delete FIGHTS[fk];
      F.reads.forEach(function (rk) { if (READS[rk] && READS[rk].state === 'reading') delete READS[rk]; });   /* asked again, it reads afresh */
      return pump(); }
    var f = F.f, opts = f.opts || doorOpts({ count: f.band.length, band: f.band, faction: f.faction, days: f.days, difficulty: f.difficulty, skulls: f.skulls | 0 }, f.at, f.why, f.go);
    /* a fight that only might come (the road's, a twist's) weighs little in the product: fewer plays; a fight that is plainly lost
       stops early (under stop_below after stop_from plays: any job with it in is three stars whatever the rest) */
    var full = /\|full$/.test(fk), runs = full ? (CFG.runs | 0 || 32) : Math.max(8, Math.round((CFG.runs | 0 || 32) / 4));   /* the key says full or light */
    var job = { id: ++JOBN, fk: fk, opts: opts, seed: seedOf('runs:' + fk), runs: runs, steps: CFG.steps, stopFrom: CFG.stop_from, stopBelow: CFG.stop_below,
      cuts: [CFG.cut_one, CFG.cut_three], near: full ? CFG.near_cut : 0, more: CFG.runs_more, max: full ? Math.max(runs, CFG.runs_max | 0) : runs, t0: Date.now(), later: !!F.later };
    BUSY = job;
    var w = worker();
    if (w) { job.viaWorker = true; LAST_AT = Date.now(); w.postMessage({ ls: { 'bohemia.fight.formation.v1': ls('bohemia.fight.formation.v1', null) } }); w.postMessage(job); }
    else { job.viaWorker = false; job.n = 0; job.sum = 0; job.clean = 0; job.won = 0; job.down = 0; job.dead = 0; job.hung = 0; setTimeout(slice, 0); }
  }
  /* a phone with no worker: the frames' slices, the AUTO button's own way (six milliseconds a frame) */
  function slice() {
    var J = BUSY; if (!J || J.viaWorker) return;
    var E = J.E || (J.E = fresh()), t0 = performance.now();
    try {
      while (performance.now() - t0 < CFG.slice_ms && J.n < J.runs && !(J.stopFrom && J.n >= J.stopFrom && J.sum / J.n < J.stopBelow)) {
        if (J.live && J.rolln !== ROLLN) J.live = false;
        if (!J.live) { E.seed((J.seed + J.n * 7919) >>> 0); E.F.setup(J.opts); J.live = true; J.g = 0; J.rolln = ROLLN; }
        var v = E.F.current();
        if (E.F.S.over || !v || J.g > J.steps) {
          var w = E.F.S.over ? E.run(E.F) : 0; if (!E.F.S.over) J.hung++;
          if (E.F.S.result === 'won') J.won++; J.sum += w; if (w === 1) J.clean++;
          E.F.S.units.forEach(function (u) { if (u.side === 'you') { if (u.dead) J.dead++; else if (u.down) J.down++; } });
          J.n++; J.live = false; continue;
        }
        E.F.aiStep(v); E.F.S.events = []; J.g++;
      }
    } catch (e) { done(J, { broke: String(e && e.message || e) }); return; }
    var lost = J.stopFrom && J.n >= J.stopFrom && J.sum / J.n < J.stopBelow;
    if (J.n >= J.runs && !lost && J.more && J.runs < J.max) { var c = J.sum / J.n; if (J.near && c > Math.min.apply(null, J.cuts) - J.near && c < Math.max.apply(null, J.cuts) + J.near) { J.runs = Math.min(J.max, J.runs + J.more); setTimeout(slice, 16); return; } }
    if (J.n >= J.runs || lost) done(J, { runs: J.n, sum: J.sum, clean: J.clean, won: J.won, down: J.down, dead: J.dead, hung: J.hung });
    else setTimeout(slice, 16);
  }
  function heard(m) { LAST_AT = Date.now(); var d = m.data, J = BUSY; if (!J || !d || d.id !== J.id) return; done(J, d); }
  function done(J, d) {
    BUSY = null;
    var F = FIGHTS[J.fk]; delete FIGHTS[J.fk];
    PLAYED_CK[String(J.fk).split('|')[0]] = 1;   /* __A_NEW_CREW_IS_PLANNED_OVER_FRAMES__: this crew has plays now, its reads can come back at once */
    PLAYED[J.fk] = d.broke ? { runs: 0, broke: d.broke } : { runs: d.runs, sum: d.sum, clean: d.clean, won: d.won, down: d.down, dead: d.dead, hung: d.hung, ms: Date.now() - J.t0, worker: !!J.viaWorker };
    if (d.broke) WERR = d.broke;
    /* a checker's own setting (rule 192(c)): keep the hand-over and the dice each fight was played on, so the stars gate can replay the
       page's own plays with the fight's own count and get the page's own number back */
    if (root.__JOB_DANGER_KEEP && !d.broke) { PLAYED[J.fk].opts = J.opts; PLAYED[J.fk].seed = J.seed; PLAYED[J.fk].steps = J.steps; PLAYED[J.fk].formation = ls('bohemia.fight.formation.v1', null); }
    if (F) F.reads.forEach(function (rk) { var R = READS[rk]; if (R && R.state !== 'read' && combine(R)) { paintAll(R); if (R.clean < CFG.cut_one) FITV++; say('bohemia-job-danger', { id: R.id, place: R.place, stars: R.stars, danger: R.danger }); } });
    pump();
  }

  /* ---------- THE BOARD GROWS WITH THE DAYS (rule 255, Paolo 10/26: 'up to 50 days is when shit starts getting difficult, but I
     don't even want you to have jobs available like six wolves; I played as the Lone Wolf') ----------
     TUNING's curve (records/BOHEMIA_TUNING_THE_DAY_FIFTY_CURVE_10_26_26.md, the one table's section U; job_danger.json ramp_*), on
     the job's own number for the crew he has (rule 254: what its runs are worth on the AUTO count): through day 10 no job worth
     under 0.5 is posted ('could go either way' is the worst) and a board holds at most ONE red job (under the AUTO turn), the
     warning; then the floor falls in a straight line to nothing at day 50 and the reds' share grows by the same line, all of the
     board by day 50. A job under the floor is not posted: the place posts its next (the shelf asks fits() as it deals). Battle
     Brothers' own ramp rides under it unchanged (a contract sized by the roster, the kinds by the day: partyMath). The Lone Wolf
     measured by TUNING: two beasts 38 in 100 at any day, so no beast job reaches him before about day 20, and nothing he loses
     outright (under 0.25) before day 30, for him or anyone. */
  var FITV = 0;
  function rampFloor(day) { var a = CFG.ramp_calm_until, b = CFG.ramp_full_at, f = CFG.ramp_floor;
    day = +day || 1; if (day <= a) return f; if (day >= b) return 0; return f * (b - day) / Math.max(1, b - a); }
  function rampReds(day, size) { var a = CFG.ramp_calm_until, b = CFG.ramp_full_at; size = Math.max(1, size | 0); day = +day || 1;
    if (day <= a) return Math.min(size, CFG.ramp_reds_calm); if (day >= b) return size; return Math.max(CFG.ramp_reds_calm, Math.min(size, Math.round(size * (day - a) / Math.max(1, b - a)))); }
  /* is this offer fit to post on a board at a place on a day, beside the ones the board already holds (have) of its size?
     true, false (under the floor, or a red past the board's share), or null (not read yet: it is posted reading, and asked for) */
  /* __THE_GIANTS_ARE_RARE__ (WORLD 9, 11/5, rules 389 and 399(c)): a RARE row (a named giant's hunt, its 'rare' 0..1 in the job kinds'
     board people) is up on a place's board only that share of the board windows, rolled by the place and the window, so a hunt for one
     is an event. MEASURED: dealt like any job, the three big-game rows were 7 in 100 offers and the sabre-tooth the second beast he met
     in a month (10 fights against the dogs' 43). Kept back, never lost: a board with nothing else still posts it (rule 335) */
  function rareUp(o, place, day) {
    var r = o && o.rare; if (r == null || !(r < 1)) return true;
    var SHw = null; try { SHw = root.BohemiaBoardShelf || (root.parent && root.parent !== root && root.parent.BohemiaBoardShelf); } catch (e) { SHw = null; }
    var win = (SHw && SHw.winOf) ? SHw.winOf(place, day | 0) : Math.floor((day | 0) / 3), h = seedOf(o.id + ':rare:' + place + ':' + win);   /* JOBS 3 __THE_ROUND_OF_THE_TOWNS__: the town's own turn, so a giant posted stays up until its town's morning */
    return ((h % 10000) / 10000) < +r;
  }
  function fits(o, place, day, have, size) {
    if (o && !rareUp(o, place, day)) return false;
    if (!o || !o.id || !(CFG.ramp_floor > 0)) return true;
    if (!MAIN) { engine(); return null; }
    var R = read(o, place, true); if (!R || R.state !== 'read') return null;
    if (R.clean < rampFloor(day)) return false;
    if (R.clean >= CFG.cut_one) return true;
    var reds = 0; (have || []).forEach(function (h) { var Q = peek(h, place); if (Q && Q.state === 'read' && Q.clean < CFG.cut_one) reds++; });
    return reds < rampReds(day, size);
  }

  /* ---------- WHAT HE SEES: red stars, and the button bleeds ---------- */
  /* the blood on the AUTO colour's line (rule 254(b)): none at or over its turn (AUTO green: danger at or under blood_from, one less
     the turn), rising from the first red, the deepest at or under down_value (danger blood_full: the run the calculator expects has
     a man down or dead). UI's kit reads the same two numbers (cfg()) for a button that only carries the danger */
  function bloodOf(danger) { var a = CFG.blood_from, b = CFG.blood_full; return Math.max(0, Math.min(1, (danger - a) / Math.max(1e-6, b - a))); }
  /* the stars for a job: its read when it is in, else null (the caller keeps its skulls until then, drawn as reading) */
  /* a peek: the stars only once something on the glass asked for the read (bleed), never a read for every ask in the valley */
  function peek(o, place) {
    if (!o || !o.id || !MAIN) return null;
    var ck = crewKey(), rk = readKey(o, place) + '|' + ck + '|' + dayNow(), R = READS[rk];
    if (R && R.state !== 'read' && combine(R)) paintAll(R);
    return R || null;
  }
  function stars(o, place) { var R = peek(o, place); return R && R.state === 'read' ? R.stars : null; }
  var STAGES = 6, CSS_DONE = {}, RIM = '1px 0 0 #efe6d0, -1px 0 0 #efe6d0, 0 1px 0 #efe6d0, 0 -1px 0 #efe6d0, 1px 1px 0 #efe6d0, -1px -1px 0 #efe6d0, 1px -1px 0 #efe6d0, -1px 1px 0 #efe6d0';
  function css(doc) {
    if (CSS_DONE[doc.__jdid || (doc.__jdid = Math.random())]) return; CSS_DONE[doc.__jdid] = 1;
    var u = BASE + 'job_blood/', s = '.jdblood{position:absolute;inset:0;pointer-events:none;z-index:-1;border-radius:inherit;background-repeat:no-repeat;background-size:100% 100%;image-rendering:pixelated}';
    ['n', 'm', 'w'].forEach(function (k) { for (var i = 0; i < STAGES; i++) {
      s += '@keyframes jdh' + k + i + '{0%{background-image:url(' + u + k + i + 'a.png)}50%{background-image:url(' + u + k + i + 'b.png)}}';
      s += '.jdblood.' + k + i + '{background-image:url(' + u + k + i + 'a.png);animation:jdh' + k + i + ' 1s steps(1) infinite}';   /* the clay holds a beat and re-poses, stop-motion (rule 115(d)) */
    } });
    /* WORLD [eyes: the normie hour, world] F28 (EYES round four: 'after a hire or a fight every star on the board sits cream on cream
       for about 40 s while the calculator replays, with nothing said'): a job being read keeps the stars and blood of its last read
       (the crew before) and the stars pulse on the beat, two held poses, until the new read lands; a job never read pulses its own */
    s += '@keyframes jdread{0%{opacity:.95}50%{opacity:.5}}';
    s += '.jdreading .bmstars,.jdreading[data-job-stars]{animation:jdread 1s steps(1) infinite}';
    s += 'html body .jdheavy.jdheavy *{text-shadow:' + RIM + '!important}';   /* the words stay readable through the clay: a hard pixel of bone round each letter, never a glow */
    var st = doc.createElement('style'); st.id = 'jdbloodcss'; st.textContent = s; (doc.head || doc.documentElement).appendChild(st);
  }
  /* the blood on one button: two stages crossfaded, darker as it goes, one continuous scale */
  function paintBlood(el, b) {
    var doc = el.ownerDocument;
    /* __ONE_BLOOD__ (UI [the blood is CRASHBOX], 11da2b8c, a marked line in WORLD's file; rule 208(c) and the coordinator's NOTE:
       'the blood as one continuous crashbox layer... so WORLD only passes the danger number'): where the page carries the UI
       kit's clay layer (slices/bohemia_ui_materials.js bleed), the read's number goes to it and nothing else is drawn here, so a
       button wears ONE blood. data-blood stays this file's 0..1 number; the kit's stage is data-bm-blood. */
    var KM = doc.defaultView && doc.defaultView.BohemiaMaterials;
    if (KM && KM.bleed) { var old = el.querySelectorAll(':scope > i.jdblood'); for (var q = 0; q < old.length; q++) old[q].remove();
      el.classList.remove('jdheavy'); el.style.removeProperty('text-shadow'); el.dataset.blood = b.toFixed(3); KM.bleed(el, +el.dataset.danger, { blood: b }); return; }   /* the read's own blood number (rule 254) */
    css(doc);
    var cs = null; try { cs = doc.defaultView.getComputedStyle(el); } catch (e) {}
    if (cs && cs.position === 'static') el.style.position = 'relative';
    el.style.isolation = 'isolate';
    var L = el.querySelectorAll(':scope > i.jdblood');
    var lo = L[0], hi = L[1];
    if (!lo) { lo = doc.createElement('i'); lo.className = 'jdblood'; lo.setAttribute('aria-hidden', 'true'); el.insertBefore(lo, el.firstChild); }
    if (!hi) { hi = doc.createElement('i'); hi.className = 'jdblood'; hi.setAttribute('aria-hidden', 'true'); el.insertBefore(hi, lo.nextSibling); }
    /* x runs 0..STAGES: under 1 the first stage comes up out of nothing; past it each stage lies full under the next coming in */
    /* the clay rendered for the button's own shape (slices/job_blood: n 2.5 to 1, m 4 to 1, w 10 to 1), so a drip is never stretched */
    var bx = el.getBoundingClientRect(), asp = bx.height > 0 ? bx.width / bx.height : 4, sh = asp >= 6.5 ? 'w' : asp >= 3.2 ? 'm' : 'n';
    var x = Math.max(0, Math.min(1, b)) * STAGES, dark = 1 - 0.28 * Math.max(0, Math.min(1, b));
    if (x < 1) { lo.className = 'jdblood ' + sh + '0'; lo.style.opacity = x.toFixed(3); hi.className = 'jdblood ' + sh + '1'; hi.style.opacity = '0'; }
    else { var k = Math.min(STAGES - 1, Math.floor(x)); lo.className = 'jdblood ' + sh + (k - 1); lo.style.opacity = '1';
      hi.className = 'jdblood ' + sh + k; hi.style.opacity = (x >= STAGES ? 1 : x - k).toFixed(3); }
    el.dataset.bloodShape = sh;
    lo.style.filter = hi.style.filter = 'brightness(' + dark.toFixed(3) + ')';
    el.dataset.blood = b.toFixed(3);
    var heavy = b >= 0.3; el.classList.toggle('jdheavy', heavy);
    if (heavy) el.style.setProperty('text-shadow', RIM, 'important'); else el.style.removeProperty('text-shadow');
  }
  function redStars(el, n, doc) {
    var M = doc.defaultView && doc.defaultView.BohemiaMaterials, old = el.querySelector('[data-job-stars], .bmstars');
    var se = null; try { se = M && M.stars ? M.stars(n, { gap: 0, red: true }) : null; } catch (e) { se = null; }
    if (!se) { se = doc.createElement('span'); se.className = 'bmstars'; se.style.color = '#b3241a'; se.textContent = new Array(n + 1).join('★'); }
    se.dataset.jobStars = n; se.dataset.red = '1';
    if (old && old.parentNode) old.parentNode.replaceChild(se, old);
    return se;
  }
  function paintOne(el, R) {
    if (!el || !el.isConnected) return false;
    var host = el.__jdStars || el;
    if (R.state === 'read') {
      el.classList.remove('jdreading'); host.classList.remove('jdreading');
      if (+el.dataset.jdStars !== R.stars) { redStars(host, R.stars, el.ownerDocument); el.dataset.jdStars = R.stars; }
      el.dataset.danger = R.danger.toFixed(3); el.dataset.clean = R.clean.toFixed(3); delete el.dataset.jdPrev;
      paintBlood(el, R.blood);
    } else {
      host.classList.add('jdreading');
      if (R.prev) {   /* the last read stands, red, while this one plays (F28) */
        if (+el.dataset.jdStars !== R.prev.stars) { redStars(host, R.prev.stars, el.ownerDocument); el.dataset.jdStars = R.prev.stars; }
        el.dataset.danger = R.prev.danger.toFixed(3); el.dataset.jdPrev = '1';
        paintBlood(el, R.prev.blood);
      }
    }
    return true;
  }
  function paintAll(R) { R.els = R.els.filter(function (el) { return paintOne(el, R); }); }
  /* a surface hands its job button: the board's row, the offer's TAKE IT, the phone's card */
  function bleed(el, o, place, starsIn, soft) {
    if (!el || !o) return null;
    if (starsIn) el.__jdStars = starsIn;
    var R = read(o, place, soft ? 'soft' : undefined);   /* MAP ENGINE ONE __A_CARD_WITH_A_READ_NEVER_WAITS_FOR_THE_NEXT__ */
    try { css(el.ownerDocument); } catch (e) {}
    if (!R) { el.classList.add('jdreading'); var tries = 0, again = function () { if (++tries > 60) return; var R2 = read(o, place, soft ? 'soft' : undefined); if (R2) { R2.els.push(el); paintSoon(el, R2, 0); } else setTimeout(again, 500); }; setTimeout(again, 500); return null; }
    R.els = R.els.filter(function (e) { return !e.__jdSeen || e.isConnected; });   /* a closed board's buttons are let go (rule 173: nothing held past its screen) */
    if (R.els.indexOf(el) < 0) R.els.push(el);
    paintSoon(el, R, 0);
    return R;
  }
  /* a surface builds its button before it puts it on the glass: paint it the moment it is there */
  function paintSoon(el, R, n) { if (el.isConnected) { el.__jdSeen = 1; paintOne(el, R); return; } if (n < 60) setTimeout(function () { paintSoon(el, R, n + 1); }, 50); }
  /* THE MEET CARD'S OWN READ: the band in front of him, played the same way (rule 151(e)'s stars against his company, now played) */
  function readParty(msg) {
    var p = msg && msg.party; if (!p || !Array.isArray(p.band) || !p.band.length) return null;
    var at = (msg.at && msg.at.gx != null) ? [msg.at.gx | 0, msg.at.gy | 0] : null;
    return { id: 'meet:' + String(msg.why || msg.label || '') + ':' + p.band.join(','), plays: 'meet',
      __fights: [{ what: 'meet', why: msg.why || null, p: 1, band: p.band.slice(), faction: p.faction || 'brigands', days: p.days | 0 || 1, difficulty: p.difficulty | 0, at: at }] };
  }
  function state() {
    var rs = Object.keys(READS).map(function (k) { var R = READS[k]; return { id: R.id, place: R.place, state: R.state, stars: R.stars, danger: R.danger, clean: R.clean, blood: R.blood,
      fights: R.fights.map(function (f) { return { what: f.what, why: f.why, n: f.n, p: f.p, band: f.band.slice(), faction: f.faction, days: f.days, difficulty: f.difficulty, skulls: f.skulls | 0, at: f.at, clean: f.clean, runs: f.runs, won: f.won, road: f.road }; }) }; });
    return { engine: !!MAIN, worker: !!W, rests: RESTS, err: WERR, queue: Q.length + PLANQ.length, busy: !!BUSY,   /* __A_NEW_CREW_IS_PLANNED_OVER_FRAMES__: a plan still to make is work in the line */
       played: Object.keys(PLAYED).length, reads: rs, cfg: CFG, plans: Object.assign({ waiting: PLANQ.length }, PLANST) };
  }
  /* a checker's probe: the same hand-over played n times on this window's rules and in a fresh worker (the gate compares them) */
  function probe(opts, n, seed) {
    if (!MAIN) return null; var E = fresh(), sum = 0;
    for (var r = 0; r < n; r++) { E.seed((seed + r * 7919) >>> 0); E.F.setup(JSON.parse(JSON.stringify(opts)));
      var g = 0; while (!E.F.S.over && g <= CFG.steps) { var v = E.F.current(); if (!v) break; E.F.aiStep(v); E.F.S.events = []; g++; }
      sum += E.F.S.over ? E.run(E.F) : 0; }
    return sum / n;
  }
  /* JOBS 7 __MORE_FOLLOWERS__ (VAMILY rule 523(a)): what a rolled band is worth to his name, each man's Battle Brothers worth out of the
     fight's own rules (its xpOf, the number the fight gives each man of theirs and reports at its end); null until the rules are read */
  function bandWorth(band) { var F = MAIN && MAIN.F; if (!F || typeof F.xpOf !== 'function' || !Array.isArray(band)) return null;
    try { return band.map(function (k) { return { xp: F.xpOf(k) | 0 }; }); } catch (e) { return null; } }
  /* JOBS NINE 12/6 __THE_PAY_IS_THE_DANGER__ (VAMILY rule 563, Paolo 12/6: 'it was like 300 batteries... it's just like 2 rounds of 1 hyena
     each'; records/BOHEMIA_JOBS_NINE_MORE_JOBS_AND_THE_PAY_IS_THE_DANGER_12_6_26.md). A job's danger is ONE number: the worth of the bands it
     deals him (fightsFor: the band read is the band met; each man his Battle Brothers worth, bandWorth; a maybe at its chance; the road's
     chance fights are the road's, not the job's), and its words are the same read ('1 HYENA, TWICE'). The pay is worked from it
     (engine/bohemia_job_pay.js fromDanger), so a big purse is a big fight. Kept a day per job, town and crew, so the number he reads does
     not move while he looks. null until the fight's rules are in. */
  var DANGER = {};
  function danger(o, place) {
    if (!o || !o.id || !MAIN) return null;
    var k = readKey(o, place) + '|' + crewKey() + '|' + dayNow(); if (DANGER[k]) return DANGER[k];
    /* the stars' own read (the same key): its fights are the bands rolled once, planned inside the reader's budget (__A_BOARD_PLANS_IN_A_BUDGET__),
       so the pay costs no second roll; a read still waiting its turn says null and the old sum stands until it is planned */
    var R = null; try { R = read(o, place, true); } catch (e) { R = null; }
    if (!R || R.plan || !Array.isArray(R.fights)) return null;
    var fs = R.fights;
    var worth = 0, sure = [], maybe = [];
    fs.forEach(function (f) { if (f.road || !f.band) return; var W = bandWorth(f.band); if (!W) return;
      worth += f.p * W.reduce(function (t, w) { return t + (w.xp | 0); }, 0);
      var said = f.band.length + ' ' + kindWord(f.band, f.faction); (f.p >= 0.999 ? sure : maybe).push(said); });
    var same = sure.length > 1 && sure.every(function (x) { return x === sure[0]; });
    var who = !sure.length ? 'NO SURE FIGHT' : same ? sure[0] + ', ' + (sure.length === 2 ? 'TWICE' : sure.length + ' TIMES') : sure.join(', THEN ');
    if (maybe.length) who += ' · MAYBE ' + maybe.join(', ');
    var ks = Object.keys(DANGER); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach(function (x) { delete DANGER[x]; });
    return (DANGER[k] = { worth: Math.round(worth), who: who, sure: sure.length, maybe: maybe.length, str: strNow() });   /* ENDGAME ONE 12/13: the company it was read for (the pay's by_company line) */
  }
  /* the base a job pays from its danger ({pay, time, fight, worth, who} or null until the read is in): the worth the town's screen handed
     with the contract first (offer.danger), else this read; the map's one sum (loopJobPay) and the town's screen ask it */
  /* ENDGAME ONE 12/13 (ask row 1128): the company's strength (Battle Brothers' roster strength, the same one the party math reads); the pay's
     price a point of worth falls past job_pay.json danger.by_company. A contract that carries the strength it was read for is paid at it */
  function strNow() { try { var J = root.BohemiaJobKinds, S = J && J.strength ? J.strength() : null; if (S && S.strength > 0) return Math.round(S.strength); } catch (e) {}
    try { if (typeof root.partyRosterStrength === 'function') return Math.round(root.partyRosterStrength()); } catch (e) {} return 0; }
  function pay(offer, place) {
    var P = root.BohemiaJobPay; if (!offer || !offer.id || !P || !P.fromDanger) return null;
    var R = (offer.danger && offer.danger.worth != null && +offer.danger.worth >= 0) ? offer.danger : danger(offer, place);
    if (!R) return null; var z = P.fromDanger(offer.id, +R.worth, offer.skulls, R.str != null ? +R.str : strNow()); if (z) z.who = R.who || ''; return z;
  }
  root.BohemiaJobDanger = { pay: pay, danger: danger, probe: probe, bandWorth: bandWorth, played: function () { return PLAYED; }, engine: engine, ready: function () { return !!MAIN; }, roll: roll, rollInto: rollInto, kindWord: kindWord, read: read, peek: peek, stars: stars, readParty: readParty, fightsFor: fightsFor,
    bleed: bleed, bloodOf: bloodOf, crewKey: crewKey, doorOpts: doorOpts, state: state, cfg: function () { return CFG; },
    fresh: fresh, fits: fits, rare: rareUp, fitVer: function () { return MAIN ? FITV + ':' + crewKey() + ':' + dayNow() : 'none'; }, rampFloor: rampFloor, rampReds: rampReds };
  try { if (document.readyState === 'complete') setTimeout(engine, 1200); else root.addEventListener('load', function () { setTimeout(engine, 1200); }); } catch (e) {}
})(typeof window !== 'undefined' ? window : this);
