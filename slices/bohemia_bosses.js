/* THE BOSSES (BOSSES lane, 11/2/26, rule 302; ask line 287. ROUND 2 the same round, rule 330; ask lines 328 and 329).
   PAOLO 11/2: 'Battle Brothers has unique locations and bosses with themes, I want that too... each time you kill a boss you get
   something that helps you interact with the city... that's why we made the city how we made it, in grids.'
   AND THEN, having reached them in play: 'each one has to have their own aesthetic, and maybe a quest or two that leads up to
   them... it has to make sense... I'm just confused by what is happening with the map... I can put the fire down, I can purify
   the water, I'm so confused by what that means.' And: 'there's a bunch of bright pixels on the part of the map where I killed
   the boss... I'm so confused, what's going on.'
   WHAT WAS WRONG (records/BOHEMIA_BOSSES_EACH_HIS_OWN_LOOK_A_LEAD_UP_A_VERB_THAT_MAKES_SENSE_11_2_26.md): his place was pixel
   rows on the map's canvas and the lights his fall brought back were yellow dots over every building for three blocks (the
   bright pixels); the man wore his kind's pool look; the lead-up was one sign and one feed post; the verb landed on a phone
   button with nobody saying what it was.
   THIS FILE, read from records/target/bb/boss_act_one.json (a modder's file, a row per boss, matched by name to WORLD TWO's
   boss_map.json, which still owns the sign, where he stands and what falls with him):
     (1) HIS PLACE, PAINTED: the map's own look (the district factory's parts through the master rig, the way COOK paints the
         valley: tools/bohemia_bosses_paint_their_places_11_2_26.py -> slices/boss_places/), on his own block, scaled with the
         ground like a district picture and never under a size he reads from afar; a dark shape through the static before he
         is known; BEFORE and AFTER, two beat frames each (THE KITCHEN's black smoke and dark windows, then the fire out, the
         windows lit and steam off the pot; THE PUMP HOUSE dry with a red lamp blinking, then water pouring; THE SETTLING TANKS
         green sludge, then clean blue). WORLD TWO's lights-back-on dots stand down where a painted place shows the change.
     (2) THE LEAD-UP, people, places and things (the quest law; CONTENT's mouth card, slices/bohemia_road_events.js): someone who
         lost something to him stops you on the road and asks for help (never in the first minute); his sign is the thing, and
         one of your own men reads it out (where he is and what he does to the valley); then his place is marked (WORLD TWO).
         His rumour still goes on the phone's feed.
     (3) HIS FIGHT: the man himself in HIS OWN LOOK (the people's rig, tools/bohemia_bosses_the_three_men.py: boss.look), his name,
         his gear, more blood, his crew, his board, one lesson; his face and title on his meet card (onCard).
     (4) HIS VERB, MADE PLAIN: the moment he falls, the person who asked comes back and says in plain words and numbers what you
         can now do; the phone's button is one plain line (COOK: HEAL YOUR MEN, TURN THE WATER ON, CLEAN THE WATER) and a held
         finger on it says the same; the first use puts what it did on the map over the block and on the feed in plain words.
         COOK (anywhere off a town, once a day: the crew heals like a night's sleep), OPEN (a street beside the water works: the
         main runs for good, +6 batteries), PURIFY (beside water or a main you opened: every fresh wound closes two days sooner).
   Every word is draft:true (the file's own flag); every number is a shape TUNING owns. Gate: gates/bosses_act_one_gate.js.
   BOSSES FIX 11/3 (rule 338, ask line 346; PAOLO 11/3: 'we still don't know what killing them does, like wtf, and the map effects
   where their shit is... I don't like the map icons after I kill a boss too, like wtf'). MEASURED (a stranger's run, a picture a
   second, records/BOHEMIA_BOSSES_WHAT_A_KILL_DOES_11_3_26.md): the map came back dark and her six-line card covered his place within
   a second, so the change was never seen; after the card his place wore a cracked skull, a door, two plates and a 9-second plate,
   and his own men stood on top of the changed picture; the phone showed a grey THE POT IS COOLING at THE FILTER's water.
     (5) THE MOMENT HE FALLS (beat*): the camera goes to his place, the BEFORE stands a beat, then the AFTER rolls down over it like
         a tape tracking in, over the men (this lane's own glass over the map, the men are drawn after this file's call); then the
         one who asked says ONE line for the valley (after.valley) and holds out the thing he hands you (verb.hand: his pot, his
         wrench, his filter, through DIRECTION's rig) with one plain line, numbers in it; TAKE IT flies the thing into the phone's
         verb button.
     (6) THE MAP AFTER: the changed place is the mark. WORLD TWO's skull, door and plate stand down for a painted place (his_map,
         marked), the place is painted beside the street he fought on (never under his men), its name quiet under it when close.
     (7) USING IT: the button lights only where it works (no grey cooling button); every use plays the change where he stands
         (the fire lit, the main running, the drum filled) and the number rises off his men (verb.first.rise), and it is on the feed.
   BOSSES 4 11/3 (rules 330, 337, 338): THE BURN, THE SURVEYOR, THE CLIMB, the same package, their assets first (his own model,
   his place painted before and after, the thing he hands you). Three verbs, each its own kind of place so the phone's one
   button never hides another (verbs_order: the place-bound first, the anywhere ones last):
     BURN   (LIGHT A FIRE) at night, on a dark block off a town, once a night: a fire that stays; at night, 2 blocks round any
            fire you lit, you see like in the day (lit(), asked by the city's sight and fog, marked __THE_BOSS_FIRES_LIGHT_THE_NIGHT__);
     SURVEY (FILL IN THE MAP) on a road, once a day: the fog lifts 10 blocks round you for good (the city's own fogReveal);
     CLIMB  (GO UP) beside a tower, once a tower: the floors nobody reached pay 12 batteries. */
(function (root) {
  'use strict';
  var KEY = 'bohemia.bosses.v1', DATA_URL = '../records/target/bb/boss_act_one.json', PICS_URL = 'boss_places/boss_places.json';
  var DATA = null, S = null, MAINS = null, PICS = null, IMG = {}, DARK = {}, LAST = { drew: {}, used: [], cards: [] }, T0 = Date.now();
  LAST.askFrom = T0 + 60000;   /* rule 560(a): the one who asks never speaks in the first minute (a gate reads when she may) */

  /* ---------- small things ---------- */
  function HM() { try { return root.BohemiaHisMap || null; } catch (e) { return null; } }
  function hs() { var h = HM(); try { return h && h.state ? h.state() : null; } catch (e) { return null; } }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function here() { try { return [city.x | 0, city.y | 0]; } catch (e) { return null; } }
  function N() { try { return (om && om.n) | 0; } catch (e) { return 0; } }
  function walk(x, y) { try { return cityWalkable(x, y); } catch (e) { return false; } }
  function dist(x, y) { try { var t = om.at(x, y); return t ? t.district : null; } catch (e) { return null; } }
  function day() { try { return loopDay() | 0; } catch (e) { return 0; } }
  function bases() { try { return ctBases() || {}; } catch (e) { return {}; } }
  function nearTown(x, y, r) { var bs = bases(); for (var n in bs) { var b = bs[n]; if (b && cheb(b.x | 0, b.y | 0, x, y) <= r) return n; } return null; }
  function seen(x, y) { try { return typeof fogSeen !== 'function' || fogSeen(x, y); } catch (e) { return true; } }
  function bench() { try { return !FOG.on; } catch (e) { return true; } }
  function feed(who, txt, kind) { try { if (root.BOHEMIA_FEED) root.BOHEMIA_FEED.push({ who: who, txt: txt, kind: kind || 'world', draft: true }); return true; } catch (e) { return false; } }
  function whereWord(x, y) {   /* in his words: the side of the nearest town ('the Cartel side'), else the block */
    var bs = bases(), tn = null, td = 1e9; for (var n in bs) { var b = bs[n]; if (!b) continue; var d = cheb(b.x | 0, b.y | 0, x, y); if (d < td) { td = d; tn = n; } }
    return (tn && td <= 14) ? 'the ' + tn + ' side' : 'that block';
  }
  function fill(t, o) { return root.BohemiaMoneyWords.fill(t, o); }   /* ECONOMY SEVEN 12/4: the one line filler (it was pasted in three files, THE PATCH LAYERS R5) */

  /* ---------- the data, the pictures and the state (kept with WORLD TWO's game: a new company is a new state) ---------- */
  function loadData() {
    if (!DATA && !loadData.busy) { loadData.busy = true;
      try { fetch(DATA_URL, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { DATA = (j && j.bosses) ? j : null; }).catch(function () { loadData.busy = false; }); } catch (e) { loadData.busy = false; } }
    if (!PICS && !loadData.pics) { loadData.pics = true;
      try { fetch(PICS_URL).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.pictures) return; PICS = j.pictures;
        /* __FIRST_PLAY_IS_LIGHT__ (PLUMBER 6, rule 418(a)): the 39 pictures (0.5 MB) come after first play; until one is in, pic() is null and the place draws as before */
        var go = function () { Object.keys(PICS).forEach(function (k) { PICS[k].frames.forEach(function (f) { var im = new Image(); im.src = 'boss_places/' + f; IMG[f] = im; }); }); };
        var af = (function(){ try{ var t = window.top; return t && t !== window && typeof t.bohemiaAfterFirstPlay === 'function' ? t.bohemiaAfterFirstPlay : null; }catch(e){ return null; } })(); if (af) { loadData.held = true; af(function () { loadData.held = false; go(); }); } else go(); }).catch(function () { loadData.pics = false; }); } catch (e) { loadData.pics = false; } }
  }
  function row(n) { if (!DATA) return null; for (var i = 0; i < DATA.bosses.length; i++) if (DATA.bosses[i].n === n) return DATA.bosses[i]; return null; }
  function verbRow(id) { if (!DATA) return null; for (var i = 0; i < DATA.bosses.length; i++) if (DATA.bosses[i].verb && DATA.bosses[i].verb.id === id) return DATA.bosses[i]; return null; }
  function fresh(seed) { return { v: 1, seed: seed, verbs: {}, marks: [], rumours: {}, lead: {}, ground: {}, pipe: {}, machines: {}, dark: {}, hole: {}, riggers: {}, curfew: {}, mines: {}, blown: [], nails: {}, wagon: {}, tooth: {}, lens: {} }; }
  function save() { try { root.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function sync() {
    var h = hs(); if (!h) return false;
    if (!S) { try { S = JSON.parse(root.localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; } SHUT_DIRTY = true; }
    if (!S || S.v !== 1 || S.seed !== h.seed) { S = fresh(h.seed); save(); SHUT_DIRTY = true; }
    if (!S.lead) S.lead = {};
    if (!S.ground) S.ground = {};
    if (!S.pipe) S.pipe = {};
    if (!S.machines) S.machines = {};
    if (!S.dark) S.dark = {};
    if (!S.hole) S.hole = {};
    if (!S.riggers) S.riggers = {};
    if (!S.curfew) { S.curfew = {}; LOCK_DIRTY = true; }
    if (!S.mines) { S.mines = {}; MINE_DIRTY = true; }
    if (!S.blown) S.blown = [];
    if (!S.nails) { S.nails = {}; NAIL_DIRTY = true; }
    if (!S.wagon) S.wagon = {};
    if (!S.tooth) S.tooth = {};
    if (!S.lens) S.lens = {};
    if (!S.line) S.line = {};
    if (!S.ink) { S.ink = {}; INK_DIRTY = true; }
    if (!S.packs) S.packs = {};
    REACH.forEach(function (k) { if (!S[k]) S[k] = {}; }); if (!S.cradles) S.cradles = {};   /* (24)-(26), (29), (30): one list, REACH (BOSSES TWO 12/4) */
    if (DATA) DATA.bosses.forEach(function (r) { if (r.verb && h.boss.fallen[r.n] && !S.verbs[r.verb.id]) grant(r, h.boss.fallen[r.n]); });   /* a save from before this file */
    groundCatchUp();   /* (8) his ground follows WORLD TWO's fallen flag */
    pipeCatchUp();     /* (9) his pipe too */
    machinesCatchUp(); /* (10) and his machines */
    darkCatchUp();     /* (11) and his dark */
    holeCatchUp();     /* (12) and his hole */
    riggersCatchUp();  /* (13) and his riggers */
    curfewCatchUp();   /* (15) and his gates */
    minesCatchUp();    /* (16) and his mines */
    nailsCatchUp();    /* (17) and his nails */
    wagonCatchUp(); toothCatchUp(); lensCatchUp();   /* (18) his wagon, (19) his collectors, (20) his blur */
    lineCatchUp(); inkCatchUp(); packsCatchUp();      /* (21) his line, (22) his ink, (23) his packs */
    reachCatchUp();   /* (24) his ward, (25) his tanks, (26) his anvils */
    cradlesCatchUp(); if (S.actOne) root.__BOSS_ACT_ONE = S.actOne;   /* (27) her cradles, and act one closed after a reload */
    if (NAIL_DIRTY) nailGrid();
    if (MINE_DIRTY) mineGrid();
    if (LOCK_DIRTY) lockGrid();
    if (SHUT_DIRTY) shutGrid();
    return true;
  }
  function lead(n) { if (!S.lead[n]) S.lead[n] = {}; return S.lead[n]; }

  /* ---------- the mouths (CONTENT's card: a portrait that talks, two or three plain choices) ---------- */
  function card() { return root.BohemiaRoadEvents && root.BohemiaRoadEvents.card ? root.BohemiaRoadEvents : null; }
  function inTown() { try { var sf = document.getElementById('settleFrame'); return !!sf && sf.style.display === 'block'; } catch (e) { return false; } }
  function fightUp() {
    try { if (LOOP && LOOP.fighting) return true; } catch (e) {}
    try { var P = root.parent; if (P && P !== root) { if (P.SPOILS && P.SPOILS.frame) return true; var ff = P.document.getElementById('fightFrame'); if (ff && ff.style.display !== 'none') return true; } } catch (e) {}
    try { var hh = hs(); if (hh && hh.fighting) return true; } catch (e) {}
    return false;
  }
  /* ROW 611 (FOUND BY EYES 11/11, rule 441): TIA CARMEN's card opened over Network just after the crew walked in and took the tap meant
     for a building. A card WAITS ITS TURN: never while the walk is going into a town, never in the gap between arriving and the town's
     screen showing, never in the first seconds after a town's screen opens or closes; and a card takes no press in its first beat */
  var TOWN_T = 0, TOWN_WAIT_MS = 4000, ARRIVE_T = 0, ARRIVE_WAIT_MS = 6000, FIRST_BEAT_MS = 500;
  function townTurn() {
    var now = Date.now();
    if (inTown()) { TOWN_T = now; return true; }
    try { if (TRAVEL && TRAVEL.town) { ARRIVE_T = now; return true; } } catch (e) {}
    return now - TOWN_T < TOWN_WAIT_MS || now - ARRIVE_T < ARRIVE_WAIT_MS;
  }
  function canTalk() {
    var RE = card(); if (!RE || bench()) { LAST.mute = 'no card'; return false; }
    if (LEADCAM) { LAST.mute = 'camera'; return false; }   /* the camera is at his place (__THE_SIGN_LEADS_TO_HIM__) */
    try { if (RE.up && RE.up()) { LAST.mute = 'a card up'; return false; } } catch (e) {}
    try { if (MEET && MEET.up) { LAST.mute = 'a meet card'; return false; } } catch (e) {}
    if (townTurn() || fightUp()) { LAST.waitedForTown = Date.now(); LAST.mute = 'a town or a fight'; return false; }
    LAST.mute = null;
    /* a scripted browser meets these only when it asks (CONTENT's rule for the road): other lanes' map walks are not stopped by a
       card they cannot answer; this lane's gate asks (window.__BOSSES_TALK) */
    try { if (root.navigator && root.navigator.webdriver && !root.__BOSSES_TALK) return false; } catch (e) {}
    return true;
  }
  function mate() {   /* one of his own men reads the thing out (never YOU: the player does not speak for the valley) */
    var co = null; try { co = { men: (CREW_DEFS && CREW_DEFS.men) || [], looks: (CREW_DEFS && CREW_DEFS.looks) || [] }; } catch (e) {}
    try { var w = crewWhoWalks(); if (w && w.name) return { name: String(w.name).toUpperCase(), look: w.look || (co && co.looks[1]) || 'cast_longcoat' }; } catch (e) {}
    if (co && co.men[1]) return { name: String(co.men[1].name || 'ONE OF YOURS').toUpperCase(), look: co.looks[1] || 'cast_longcoat' };
    return { name: 'ONE OF YOURS', look: 'cast_longcoat' };
  }
  /* BOSSES 11/10 (rule 441, measured on the alpha on its side: the frame 348 px tall, the card 308, RAUL's flyer card put LATER under its
     bottom edge, a button the tap could not reach, and the card stood over every card after it): on a short screen his cards fit,
     the face smaller, the words and the buttons tighter, so every button shows without a scroll (the card is CONTENT's; this dresses
     only the cards this file asks for, the way handOnCard adds to them) */
  function fitCard() {
    try {
      var el = document.getElementById('roadcard'), rc = el && el.querySelector('.rc'); if (!rc || (root.innerHeight || 800) >= 520) return false;
      var fc = rc.querySelector('.rcface'); if (fc) { fc.style.width = '44px'; fc.style.height = '44px'; }
      rc.style.padding = '10px 12px 9px';
      var tx = rc.querySelector('.rctext'); if (tx) { tx.style.marginTop = '6px'; tx.style.padding = '6px 8px 7px'; tx.style.fontSize = '11px'; tx.style.lineHeight = '1.3'; }
      var bx = rc.querySelector('.rcb'); if (bx) { bx.style.marginTop = '8px'; bx.style.gap = '6px'; }
      Array.prototype.forEach.call(rc.querySelectorAll('.rcb button'), function (b) { b.style.minHeight = '40px'; b.style.padding = '4px 10px'; });
      var hi = rc.querySelector('.rchand img'); if (hi) { hi.style.width = '36px'; hi.style.height = '36px'; }
      var hd = rc.querySelector('.rchand'); if (hd) { hd.style.marginTop = '6px'; hd.style.padding = '4px 8px'; }
      var gd = rc.querySelector('.rcground'); if (gd) { gd.style.marginTop = '5px'; gd.style.padding = '4px 8px'; }
      var wd = rc.querySelector('.rcwarn'); if (wd) { wd.style.marginTop = '5px'; wd.style.padding = '4px 8px'; }
      LAST.fit = { h: rc.offsetHeight, max: root.innerHeight, scroll: rc.scrollHeight > rc.clientHeight + 1, at: Date.now() }; root.__BOSS_CARD_FIT = LAST.fit;
      return true;
    } catch (e) { return false; }
  }
  function talk(kind, n, o) {
    var RE = card(); if (!RE) return false;
    RE.card(o);
    if (o.text == null || o.text === '') { try { var tx0 = document.querySelector('#roadcard .rctext'); if (tx0) { tx0.style.display = 'none'; tx0.setAttribute('data-empty', '1'); } } catch (e) {} }   /* rule 454(a): no line, no box (hidden, not removed: his thing and the change are laid under it) */
    fitCard();
    /* row 611: no press in the card's first beat (a tap meant for what was under it lands on nothing) */
    try { var el0 = document.getElementById('roadcard'); if (el0) { el0.style.pointerEvents = 'none'; el0.setAttribute('data-first-beat', '1');
      setTimeout(function () { try { el0.style.pointerEvents = ''; el0.removeAttribute('data-first-beat'); } catch (e) {} }, FIRST_BEAT_MS); } } catch (e) {}
    var c = { kind: kind, n: n, name: o.name, look: o.look, head: o.head || null, text: o.text, opts: (o.opts || []).map(function (x) { return x.t; }), at: Date.now(), draft: true };
    root.__BOSS_CARD = c; LAST.cards.push(c); if (LAST.cards.length > 24) LAST.cards.shift();
    return true;
  }
  function closeCard(resume) { try { card().close(resume); } catch (e) {} }
  /* __NOTHING_DRAGS_HIM__ (BOSSES FIVE 12/6, VAMILY rule 560(a); Paolo 12/6: 'when I start the game, you automatically force me to walk
     to the pot or the kitchen'; records/BOHEMIA_BOSSES_FIVE_NOTHING_DRAGS_HIM_THE_FIGHT_WAITS_12_6_26.md). MEASURED: the party never moved
     on its own; a chain of cards did it: a timed ask, then GO (her yes, the only button) and GO TO HIS PLACE (the flyer's card), each a
     walk he never tapped. Battle Brothers never moves the company for you. NOW no card of this file walks the party (the walk helper is
     gone): a card points (the flyer blinks, his place is a skull on his map) and closes, and his own walk carries on where HE was going.
     The one who asks is a person in a place (the second votes, 9/23): she calls out only while HIS OWN WALK is under way in sight of her
     flyer (the fog's own sight), never in the first minute, never while he stands still */
  function walkingNear(s) {
    var me = here(); if (!s || !me) return false;
    var on = false; try { on = !!(TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length); } catch (e) { on = false; }
    return on && cheb(me[0], me[1], s.x, s.y) <= fogR();
  }

  /* (2) the one who lost something to him asks for help, while his sign is in the world and unread (never in the first minute), when his
     walk brings him past her (walkingNear) */
  function asker(r, s) {
    var A = r.lead && r.lead.asker; if (!A) return false;
    var L = lead(r.n); L.asked = day() + 1; save();
    return talk('asker', r.n, { look: A.look, name: A.name, from: A.from, head: 'SOMEONE NEEDS HELP', text: A.says, opts: [
      { t: A.yes, fn: function () { L.yes = true; save();
        talk('asker_yes', r.n, { look: A.look, name: A.name, from: A.from, head: 'SOMEONE NEEDS HELP', text: A.yes_says, opts: [{ t: 'GOT IT', fn: function () { closeCard(); } }] }); } },
      { t: A.no, fn: function () { L.yes = false; save();
        talk('asker_no', r.n, { look: A.look, name: A.name, from: A.from, head: 'SOMEONE NEEDS HELP', text: A.no_says, opts: [{ t: 'GO ON', fn: function () { closeCard(); } }] }); } }] });
  }
  /* the thing at his sign, read out by one of yours: where he is and what he does to the valley; his place is on the map now */
  function thing(r) {
    var T = r.lead && r.lead.thing; if (!T) return false;
    var L = lead(r.n), m = mate(), h = hs(), f = h && h.boss.found[r.n];
    /* __THE_SIGN_LEADS_TO_HIM__ (BOSSES 11/26, rule 482: 'the sign that leads to him'): the first time his sign is read, the camera goes
       to his place and holds on it, then comes back to the crew, and only then is the card read out: his place is a place he has seen.
       Nothing is drawn at the glass's edge (rule 473(d)); the camera moves, the map is the map. */
    if (LEADCAM) return true;
    if (!L.ledCam && f) { if (leadCam(r, f)) { L.ledCam = day() + 1; L.leadTries = 0; save(); return true; }
      /* MEASURED 11/27 (THE LOCKSMITH, one run in three): the camera could not start that instant and the card came with no lead; it
         tries again on the next ticks (about 5 s) before the card is read out without it, and says why (LAST.leadMiss) */
      L.leadTries = (L.leadTries | 0) + 1; if (L.leadTries < 6) return true; }
    L.read = day() + 1; L.thingDue = false; save();
    /* rule 560(a): pointed out, never driven to: one button, and his place stays a skull on his map for the day HE picks */
    var ok = talk('thing', r.n, { look: m.look, name: m.name, from: T.what ? 'one of yours, at ' + T.what : null, head: T.head, text: T.says || '', opts: [
      { t: 'GOT IT', tag: String((r.place && r.place.name) || r.n), fn: function () { closeCard(); } }] });
    if (ok) { warnOnCard(r); fitCard(); }   /* (35) rule 599(d): how many stand there, and how they compare to the company now */
    return ok;
  }
  /* (4) he fell: the one who asked tells you what his verb does, plain, with the numbers */
  function after(r) {
    var A = r.after; if (!A) return false;
    var L = lead(r.n); L.told = day() + 1; L.afterDue = false; save();
    var V = r.verb || {}, Hd = V.hand || null, src = null;
    var Aw = A.quiet ? mate() : A;   /* rule 454(a): a quiet row's card is one of yours, his thing and what changed, no line */
    var ok = talk('after', r.n, { look: Aw.look, name: Aw.name, from: A.quiet ? null : A.from, head: r.meet ? 'YOU MET ' + r.n : r.n + ' IS DOWN', text: A.quiet ? '' : (A.valley || A.says), opts: [{ t: (Hd && A.take) || A.ok || 'GOT IT', tag: V.button || '',
      fn: function () { src = handBox(); HUSH = Date.now() + HUSH_MS; LAST.hushTo = HUSH; closeCard(); if (Hd) fly(r, src); else camBack(); } }] });   /* the hush before the close (the close redraws, and a redraw asks) */
    if (ok && Hd) handOnCard(r, Hd);
    if (ok) groundOnCard(r);
    if (ok) fitCard();
    return ok;
  }
  /* (5) the thing he hands you, on her card: his pot, his wrench, his filter, and its one plain line (what, where, how often, the number) */
  function handOnCard(r, Hd) {
    try {
      var el = document.getElementById('roadcard'), tx = el && el.querySelector('.rctext'); if (!tx) return;
      var d = document.createElement('div'); d.className = 'rchand'; d.setAttribute('data-draft', 'true');
      d.style.cssText = 'display:flex;gap:10px;align-items:center;margin-top:8px;padding:6px 8px;background:rgba(10,8,6,.55);box-shadow:inset 0 0 0 1px #4a3a26';
      d.innerHTML = '<img alt="" src="boss_places/' + String(Hd.pic).replace(/[^\w.]/g, '') + '" style="width:56px;height:56px;flex:none">'
        + '<div style="min-width:0"><div style="font:400 11px BohemiaCasing,ui-monospace,monospace;letter-spacing:1px;color:#e2b45a">' + String(Hd.name).replace(/[<>&]/g, '') + ' IS YOURS' + (whereWords(r) ? ': ' + whereWords(r) : '') + '</div>'
        + (Hd.line ? '<div style="margin-top:3px;font:400 11px BohemiaROM,ui-monospace,monospace;line-height:1.35;color:#ecdfc2">' + String(Hd.line).replace(/[<>&]/g, '') + '</div>' : '') + '</div>';
      tx.parentNode.insertBefore(d, tx.nextSibling);
      if (root.__BOSS_CARD) root.__BOSS_CARD.hand = { name: Hd.name, line: Hd.line, pic: Hd.pic, where: whereWords(r) || null };
    } catch (e) { LAST.err = String(e && e.message || e); }
  }
  /* (14) where his thing went, in four words: it stands at your place, or it waits for one (rule 445) */
  function whereWords(r) { try { prizes(); } catch (e) {} var w = r && r.verb ? prizeWhere(r.verb.id) : null, pn = !!(r && r.verb && r.verb.hand && r.verb.hand.person);
    if (pn) return w === 'placed' ? 'LIVES AT YOUR PLACE' : w === 'waiting' ? 'WAITS FOR YOUR PLACE' : '';   /* a person moves in (BOSSES 11/18) */
    return w === 'placed' ? 'IT STANDS AT YOUR PLACE' : w === 'waiting' ? 'IT WAITS FOR YOUR PLACE' : ''; }
  /* (8) under it, what his ground did, in one plain line with its numbers (the streets open, his till) */
  function groundOnCard(r) {
    try {
      var g = S && S.ground && S.ground[r.n]; if (!g || !g.said) g = S && S.pipe && S.pipe[r.n]; if (!g || !g.said) g = S && S.machines && S.machines[r.n]; if (!g || !g.said) g = S && S.dark && S.dark[r.n]; if (!g || !g.said) g = S && S.hole && S.hole[r.n]; if (!g || !g.said) g = S && S.riggers && S.riggers[r.n]; if (!g || !g.said) g = S && S.curfew && S.curfew[r.n]; if (!g || !g.said) g = S && S.mines && S.mines[r.n]; if (!g || !g.said) g = S && S.nails && S.nails[r.n]; if (!g || !g.said) g = S && S.wagon && S.wagon[r.n]; if (!g || !g.said) g = S && S.tooth && S.tooth[r.n]; if (!g || !g.said) g = S && S.lens && S.lens[r.n]; if (!g || !g.said) g = S && S.line && S.line[r.n]; if (!g || !g.said) g = S && S.ink && S.ink[r.n]; if (!g || !g.said) g = S && S.packs && S.packs[r.n]; if (!g || !g.said) g = S && S.cradles && S.cradles[r.n]; for (var rk = 0; (!g || !g.said) && rk < REACH.length; rk++) g = S && S[REACH[rk]] && S[REACH[rk]][r.n]; if (!g || !g.said) return;   /* (8) his ground, (9) his pipe, (10) his machines or (11) his dark */
      var el = document.getElementById('roadcard'), at = el && (el.querySelector('.rchand') || el.querySelector('.rctext')); if (!at) return;
      var d = document.createElement('div'); d.className = 'rcground'; d.setAttribute('data-draft', 'true');
      d.style.cssText = 'margin-top:6px;padding:5px 8px;background:rgba(10,8,6,.45);box-shadow:inset 0 0 0 1px #3a2e20;font:400 11px BohemiaCasing,ui-monospace,monospace;letter-spacing:.8px;line-height:1.35;color:#e2b45a';
      d.textContent = String(g.said);
      at.parentNode.insertBefore(d, at.nextSibling);
      var Lq = S && S.lair && S.lair[r.n];
      if (Lq && Lq.paid && Lq.said) { var d2 = d.cloneNode(false); d2.className = 'rcground rclair'; d2.style.color = '#f0d080'; d2.textContent = String(Lq.said); d.parentNode.insertBefore(d2, d.nextSibling); }
      if (root.__BOSS_CARD) root.__BOSS_CARD.ground = String(g.said);
    } catch (e) { LAST.err = String(e && e.message || e); }
  }
  function handBox() { try { var im = document.querySelector('#roadcard .rchand img'); if (!im) return null; var b = im.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; } catch (e) { return null; } }
  /* TAKE IT: the thing flies off her card into the phone's verb button (the phone lives in the page round the map) */
  function fly(r, src) {
    var P = root.parent && root.parent !== root ? root.parent : root, pd = P.document, Hd = r.verb.hand, off = { x: 0, y: 0 };
    try { if (P !== root && root.frameElement) { var fb = root.frameElement.getBoundingClientRect(); off = { x: fb.left, y: fb.top }; } } catch (e) {}
    var W = P.innerWidth || 390, Hh = P.innerHeight || 844;
    var s = src ? { x: src.x + off.x, y: src.y + off.y, w: src.w } : { x: W / 2 - 28, y: Hh / 2 - 28, w: 56 };
    var vb = pd.querySelector('#bohphone .bpctx .vb'), band = pd.querySelector('#bohphone .bpctx'), tgt = null, kind = 'corner';
    try { var vr = vb && vb.getBoundingClientRect(); if (vr && vr.width > 4) { tgt = vr; kind = 'verb'; } else if (band) { var br = band.getBoundingClientRect(); if (br.width > 4) { tgt = br; kind = 'band'; } } } catch (e) {}
    var e = tgt ? { x: tgt.left + 4, y: tgt.top + (tgt.height - 22) / 2, w: 22 } : { x: W - 60, y: Hh - 80, w: 22 };
    LAST.flew = { n: r.n, kind: kind, from: [Math.round(s.x), Math.round(s.y)], to: [Math.round(e.x), Math.round(e.y)], at: Date.now(), landed: null };
    try {
      if (!pd.getElementById('bossflystyle')) { var st = pd.createElement('style'); st.id = 'bossflystyle';
        st.textContent = '@keyframes bohVerbLand{0%{box-shadow:inset 0 0 0 1px #f2c56a,0 0 0 0 rgba(242,197,106,.95)}100%{box-shadow:inset 0 0 0 1px #f2c56a,0 0 0 12px rgba(242,197,106,0)}}'
          + '#bohphone .bpctx .vb.landed{animation:bohVerbLand 500ms ease-out 3}'; (pd.head || pd.documentElement).appendChild(st); }
      var im = pd.createElement('img'); im.src = 'boss_places/' + String(Hd.pic).replace(/[^\w.]/g, ''); im.alt = ''; im.id = 'bossfly';
      im.style.cssText = 'position:fixed;left:0;top:0;width:' + s.w + 'px;height:' + s.w + 'px;z-index:9000;pointer-events:none;will-change:transform';
      pd.body.appendChild(im);
      var k = e.w / s.w, mx = (s.x + e.x) / 2, my = Math.min(s.y, e.y) - 90;
      var a = im.animate([{ transform: 'translate(' + s.x + 'px,' + s.y + 'px) scale(1)' }, { transform: 'translate(' + mx + 'px,' + my + 'px) scale(' + ((1 + k) / 2 + 0.15) + ') rotate(-12deg)', offset: 0.45 },
        { transform: 'translate(' + e.x + 'px,' + e.y + 'px) scale(' + k + ')' }], { duration: 760, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
      a.onfinish = function () { try { im.remove(); } catch (x) {} var v = pd.querySelector('#bohphone .bpctx .vb');
        if (v) { v.classList.remove('landed'); void v.offsetWidth; v.classList.add('landed'); setTimeout(function () { v.classList.remove('landed'); }, 1600); }
        LAST.flew.landed = Date.now(); LAST.flew.button = v && v.offsetWidth ? v.textContent : null; root.__BOSS_FLEW = JSON.parse(JSON.stringify(LAST.flew)); camBack(); };
    } catch (x) { LAST.err = String(x && x.message || x); camBack(); }
  }
  function talkTick() {
    if (!DATA || !sync() || !canTalk()) return;
    var h = hs(); if (!h) return;
    for (var i = 0; i < DATA.bosses.length; i++) {
      var r = DATA.bosses[i], L = lead(r.n);
      if (L.afterDue && h.boss.fallen[r.n]) { if (BEAT) return;
        /* BOSSES 11/10 (measured on the alpha on its side: a fight can hand him back in the close view, where the map is not drawn and the
           kill's camera cannot run, and her card came with no change shown): the change waits for the map, then her line */
        if (!L.beatDone && PICS && PICS[paintKey(r, true)]) { try { if (MODE !== 'city') return; } catch (e) {} }
        if (!L.beatDone && beatStart(r)) return; after(r); return; }   /* (5) the change first, then her line */
      if (L.thingDue && h.boss.found[r.n] && !h.boss.fallen[r.n]) { thing(r); return; }
      var s = h.boss.sign;
      if (s && s.n === r.n && !L.asked && !h.boss.found[r.n] && Date.now() > LAST.askFrom && Date.now() > HUSH && walkingNear(s)) { asker(r, s); return; }   /* (5) never on top of the moment; rule 560(a): only on his own walk past her */
    }
  }

  /* ---------- the rumour, the moment his sign is in the world ---------- */
  function rumours() {
    var h = hs(); if (!h || !DATA || bench()) return;
    var s = h.boss.sign, names = [];
    if (s && s.n) names.push(s.n);
    for (var n in h.boss.found) names.push(n);
    names.forEach(function (n) { var r = row(n); if (!r || !r.rumour || S.rumours[n] || h.boss.fallen[n]) return;
      /* rule 599(d): the rumour says how many stand there and how they compare to his company; it waits a little for the read */
      var W = warnRead(n), q0 = RUMQ[n] || (RUMQ[n] = Date.now()), wait = (DATA.warn && +DATA.warn.wait_ms) || 20000;
      if (W && !W.read && Date.now() - q0 < wait) return;
      var txt = String(r.rumour.txt) + (W && W.rumour ? ' ' + W.rumour : '');
      if (feed(r.rumour.who, txt, 'world')) { S.rumours[n] = day() + 1; save(); LAST.rumour = n; LAST.rumourSaid = { n: n, txt: txt, warn: W ? { men: W.men, us: W.us, skulls: W.skulls } : null, at: Date.now() }; } });
  }
  var RUMQ = {};

  /* ================= (35) __HE_CAN_TELL_BEFORE_HE_GOES__ (BOSSES SIX 12/8, VAMILY rule 599(d); Paolo 12/7: 'I hope you're keeping track
     of the combat strength of companies'). Battle Brothers says a fight's danger before you take it, in its contract's skulls, and a
     legendary place lets you look and fall back. Ours, for a boss: his place on the map, the card one of yours reads at his sign and his
     rumour say how many stand there and how they compare to the company now: the count is his fixed band's (menOf), the company's is
     its men (BohemiaJobKinds.strength(), the game's one strength), and the skulls are the fight played, not guessed: the job board's and
     the meet card's own reader (slices/bohemia_job_danger.js) plays his band against the crew the door would hand over, on AUTO,
     one scale (rule 254): one skull clean, two red, three the deepest. The words are the row file's 'warn' (draft:true, a modder's):
     no ranges, no odds, no rule numbers (rule 569). ================= */
  var WARN = {}, WARNQ = {};
  function warnRead(n) {
    var r = row(n); if (!r || !r.boss || r.meet) return null;
    var men = menOf(r).length, us = 0;
    try { var cs = root.BohemiaJobKinds && BohemiaJobKinds.strength ? BohemiaJobKinds.strength() : null; us = cs ? cs.men | 0 : 0; } catch (e) { us = 0; }
    var J = root.BohemiaJobDanger, R = null;
    if (J && J.readParty && J.read) {
      var q = WARNQ[n];
      if (!q) { var msg = null; try { msg = root.BohemiaHisMap && BohemiaHisMap.doorMsg ? BohemiaHisMap.doorMsg(n) : null; } catch (e) { msg = null; }
        if (msg && msg.party && msg.party.boss) { try { q = J.readParty(msg); } catch (e) { q = null; } if (q) WARNQ[n] = q; } }
      if (q) { try { R = J.read(q); } catch (e) { R = null; } }
    }
    var sk = R && R.state === 'read' && R.stars ? Math.max(1, Math.min(3, R.stars | 0)) : 0;
    var W = { n: n, men: men, us: us, skulls: sk, read: sk > 0, clean: R && R.state === 'read' ? R.clean : null, at: Date.now(), draft: true };
    W.said = warnSay(W, 'line', 'skulls'); W.rumour = warnSay(W, 'rumour', 'rumour_skulls');
    WARN[n] = W; return W;
  }
  function warnSay(W, k, ks) {   /* {THEM} and {US} as words, a capital where the line starts (BohemiaMoneyWords.count: 'three') */
    var T = (DATA && DATA.warn) || {}, MW = root.BohemiaMoneyWords, us = W.us || 1, cw = function (v, c) { try { return MW.count(v, c); } catch (e) { return String(v); } };
    var a = fill(T[k] || '', { THEM: cw(W.men, true), them: cw(W.men), US: cw(us, true), us: cw(us) }), b = W.skulls && T[ks] ? String(T[ks][String(W.skulls)] || '') : '';
    var out = (a + (b ? ' ' + b : '')).replace(/\s+/g, ' ').trim();
    return T.caps && T.caps[k] ? out.toUpperCase() : out;
  }
  /* the map's mark asks this (slices/bohemia_his_map.js): the last read, and a fresh one at most every two seconds */
  function warnOf(n) { var W = WARN[n]; if (!W || Date.now() - W.at > 2000) { try { W = warnRead(n); } catch (e) { W = WARN[n] || null; } } return W || null; }
  /* on the card one of yours reads at his sign: the count and the compare under his words, filled in if the read lands while it is up */
  function warnOnCard(r) {
    try {
      var W = warnRead(r.n); if (!W || !W.said) return;
      var el = document.getElementById('roadcard'), at = el && (el.querySelector('.rchand') || el.querySelector('.rctext')); if (!at) return;
      var d = document.createElement('div'); d.className = 'rcwarn'; d.setAttribute('data-draft', 'true'); d.setAttribute('data-boss', r.n);
      d.style.cssText = 'margin-top:6px;padding:5px 8px;background:rgba(10,8,6,.45);box-shadow:inset 0 0 0 1px #4a2a20;font:400 11px BohemiaCasing,ui-monospace,monospace;letter-spacing:.8px;line-height:1.35;color:#ff8a70';
      d.textContent = W.said; at.parentNode.insertBefore(d, at.nextSibling);
      LAST.warnCard = { n: r.n, said: W.said, skulls: W.skulls, at: Date.now() };
      if (!W.read) { var tries = 0, again = function () { if (!d.isConnected || ++tries > 30) return; var W2 = warnRead(r.n); if (W2 && W2.read) { d.textContent = W2.said; LAST.warnCard = { n: r.n, said: W2.said, skulls: W2.skulls, at: Date.now() }; } else setTimeout(again, 500); }; setTimeout(again, 500); }
    } catch (e) { LAST.err = String(e && e.message || e); }
  }

  /* ---------- (3) his fight: WORLD TWO's startFight asks this before the one door ---------- */
  /* __A_BOSS_IS_A_FIXED_FIGHT__ (BOSSES SIX 12/8, VAMILY rule 599; Paolo 12/7: 'for the Valheim-like mini-bosses... I think those will
     always be a fixed amount of enemies... ascending by how difficult it is... the first boss, the pot, is like 3 enemies, and then the
     next one is like 9'; records/BOHEMIA_BOSSES_SIX_A_BOSS_IS_A_FIXED_FIGHT_12_8_26.md). Battle Brothers' legendary places and Valheim's
     bosses first: the same men every time, whatever his strength or the day (the Black Monolith's 47, the Abandoned Village's 14; Valheim's
     bosses in a fixed order, each harder than the last). MEASURED BEFORE: bosses one to nine were four or five men who grew with his
     company (rule 502's rises, up to twelve more) and dressed for the day the company stood at; the lairs from THE PLATE were a fixed
     eight to twelve; so THE POT could stand twelve and THE TOOTH, the eleventh, eight. NOW his men are his row's, one list (menOf: him,
     his crew, his lair's guards, the order the fight reads them), dressed for his row's fixed.days, the champion written in the band and
     never rolled (msg.boss.fixed, read by BOHEMIA_FIGHT.html champRoll). Rule 502's growth stays for the road and the jobs
     (BohemiaJobKinds.strength()), never here. The ladder climbs in the file: THE POT 3, THE TAP 9, then as many or more each boss. */
  function menOf(b) {
    if (!b || !b.boss) return [];
    var band = [b.boss.kind].concat(b.crew || []);
    if (b.lair && b.lair.guards) b.lair.guards.forEach(function (g) { for (var gi = 0; gi < (g.count | 0); gi++) band.push(g.kind); });
    return band;
  }
  function fixedDays(b) { return (b && b.fixed && +b.fixed.days > 0) ? +b.fixed.days : 0; }
  function dress(msg, r) {
    var b = row(r && r.n); if (!b || !b.boss || !msg) return false;
    var band = menOf(b);
    msg.party = msg.party || {};
    msg.party.band = band.slice(); msg.party.count = band.length; msg.party.rolled = true; msg.party.boss = true;
    msg.party.told = b.told || 'people';   /* rule 554: the boss is a man and his crew (his dogs are his); a row says otherwise (THE FILTER: his machines) */
    /* the day his men are dressed for, the same whatever the day he comes (the row's fixed.days); nothing of the company's math rides */
    var fd = fixedDays(b); if (fd > 0) msg.party.days = fd;
    msg.party.over = 1; delete msg.party.cal;
    msg.party.faction = msg.party.faction || 'brigands';
    msg.party.what = b.crew_word || b.n;   /* the meet card says who stands there */
    try { msg.party.word = partyWord(band.length); } catch (e) {}
    msg.roster = band.map(function (id) { return { arch: 'human' }; });
    msg.boss = { n: b.n, kind: b.boss.kind, name: b.boss.name || b.n, title: b.boss.title || null, hp_x: +b.boss.hp_x || 1, weapon: b.boss.weapon || null,
      shield: b.boss.shield || null, look: b.boss.look || null, lesson: b.lesson || null, tip: b.tip || null, board: b.board || null, place: b.place && b.place.name, fixed: true, draft: true };
    root.__BOSS_DRESSED = { n: b.n, band: band.slice(), board: b.board, look: b.boss.look || null, days: msg.party.days || null, fixed: true, at: Date.now() };
    return true;
  }
  /* his card (RUN's meet card, __THE_BOSSES__ hook): his face, talking, his title and the one thing to know, over the card's men */
  function onCard(el, msg) {
    var B = msg && msg.boss; if (!B || !el) return false;
    var b = row(B.n); if (!b) return false;
    var at = el.querySelector('.mcs'); if (!at) return false;
    var d = document.createElement('div'); d.className = 'mcboss'; d.setAttribute('data-boss', B.n); d.setAttribute('data-look', B.look || ''); d.setAttribute('data-draft', 'true');
    /* compact (measured 11/2 on the phone: a 64 px face and the whole lesson made the card 72 px taller and pushed ENGAGE under the
       phone): a 40 px face, his title and the one short tip (the file's 'tip'), the whole lesson stays the fight's to teach */
    d.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:6px';
    d.innerHTML = '<canvas width="128" height="128" style="width:40px;height:40px;flex:none;image-rendering:pixelated;background:#14100b;border:1px solid #4a3a26"></canvas>'
      + '<div style="min-width:0;font:400 10px BohemiaCasing,ui-monospace,monospace;letter-spacing:.6px;line-height:1.25;color:#cdb98e;text-shadow:0 1px 0 #000">'
      + '<div style="color:#f2e4c6">' + String(B.title || '').toUpperCase().replace(/[<>&]/g, '') + '</div>'
      + '<div style="margin-top:2px;color:#e2b45a">' + String(b.tip || b.lesson || '').replace(/[<>&]/g, '') + '</div>'
      /* BOSSES 11/28 (rule 493(c), 'a prize only the hard thing gives, so it is worth the blood'): a lair says what it guards before
         ENGAGE, his own weapon (ARMORY's named piece, his to drop) and his hoard, as Battle Brothers' legendary places are sought for
         theirs; the row's own words (lair.guards_card) */
      + (b.lair && b.lair.guards_card ? '<div class="mcguards" style="margin-top:2px;color:#f2e4c6">' + fill(b.lair.guards_card, { PRIZE: String(B.weapon || 'HIS KIT').toUpperCase(), haul: b.lair.haul | 0 }).replace(/[<>&]/g, '') + '</div>' : '')
      + '</div>';
    at.parentNode.insertBefore(d, at.nextSibling);
    /* the card stands centred: what this block adds would push ENGAGE down under the phone, so the card lifts by exactly that much
       and its buttons stay where every other meet card has them */
    try { var mc = el.querySelector('.mc'); if (mc) mc.style.marginBottom = (2 * (d.offsetHeight + 6)) + 'px'; } catch (e) {}
    var cv = d.querySelector('canvas'), line = String((b.boss && b.boss.says) || b.rumour && b.rumour.txt || B.name);
    var face = function () { try { var F = root.BohemiaCrewFaces; if (!F || !B.look || !F.has(B.look)) return; if (!F.talk(cv, B.look, line)) F.draw(cv.getContext('2d'), B.look, 128); LAST.cardFace = B.look; } catch (e) {} };
    if (root.BohemiaCrewFaces) root.BohemiaCrewFaces.ready(face);
    else { try { var sc = document.createElement('script'); sc.src = '../engine/bohemia_crew_faces.js'; sc.onload = function () { try { root.BohemiaCrewFaces.ready(face); } catch (e) { face(); } }; document.head.appendChild(sc); } catch (e) {} }
    LAST.card = { n: B.n, look: B.look, title: B.title, guards: (d.querySelector('.mcguards') || {}).textContent || null, at: Date.now() };
    return true;
  }

  /* ---------- (4) his verb ---------- */
  function grant(r, at) {
    if (!r || !r.verb || !S || S.verbs[r.verb.id]) return;
    MAINS = null;
    S.verbs[r.verb.id] = { from: r.n, day: day(), x: at && at.x, y: at && at.y, last: null, uses: 0 };
    save();
    try { root.dispatchEvent(new CustomEvent('bohemia:verb', { detail: { id: r.verb.id, from: r.n } })); } catch (e) {}
  }
  function marked(k, x, y) { return !!S && S.marks.some(function (m) { return m.k === k && m.x === x && m.y === y; }); }
  function nearKind(x, y, kinds) {
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) { var d = dist(x + a, y + b); if (d && kinds.indexOf(d) >= 0) return d; }
    return null;
  }
  /* his own place always works for his verb, right where he fell (WORLD TWO may stand him on a street when none of his kinds is in reach) */
  function hisPlace(id, x, y) { var r = verbRow(id), h = hs(); if (!r || !h) return false; var f = h.boss.found[r.n]; return !!(f && h.boss.fallen[r.n] && f.x === x && f.y === y); }
  function isMain(x, y) { var V = verbRow('open'), pp = onPipe(x, y); if (V && pp && pp.open && walk(x, y)) return true;   /* (9) his pipe, once he is down, is a line of mains */
    return !!V && walk(x, y) && !nearTown(x, y, 1) && (hisPlace('open', x, y) || !!nearKind(x, y, V.verb.main_districts || [])); }
  function mains() {   /* every main in the valley, counted once (the map does not move) */
    if (MAINS) return MAINS; var n = N(), V = verbRow('open'); if (!n || !V) return [];
    MAINS = []; for (var y = 1; y < n - 1; y++) for (var x = 1; x < n - 1; x++) if (isMain(x, y)) MAINS.push([x, y]);
    return MAINS;
  }
  function night() { try { return !!isNight(); } catch (e) { return false; } }
  function nightOf() { var d = day(); try { if (T.min < 6 * 60) d -= 1; } catch (e) {} return d; }   /* the night belongs to the day it fell on */
  function powered(x, y) { try { return !!((POWER.at(x, y) || {}).live); } catch (e) { return false; } }
  function roadAt(x, y, kinds) { var d = dist(x, y); return !!d && kinds.indexOf(d) >= 0; }
  /* a tower is climbed once: the block beside it is marked, and so is every block beside the same tower block */
  function towerOf(x, y) { var V = verbRow('climb'); if (!V) return null; var K = V.verb.tower_districts || [];
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) { var d = dist(x + a, y + b); if (d && K.indexOf(d) >= 0) return [x + a, y + b]; } return null; }
  function climbed(x, y) { if (!S) return false; var t = towerOf(x, y); return S.marks.some(function (m) { return m.k === 'climb' && ((m.x === x && m.y === y) || (t && m.tx === t[0] && m.ty === t[1])); }); }
  /* (BURN) every fire he lit lights the blocks round it at night: the city's sight down a street and its fog ask (marked
     __THE_BOSS_FIRES_LIGHT_THE_NIGHT__ in slices/BOHEMIA_CITY_WORLD.html) */
  function lit(x, y) {
    if (warmAt(x, y)) return true;   /* (11) his drums, once he is down, burn for you */
    if (!S || !S.verbs || !S.verbs.burn) return false;
    var V = verbRow('burn'), r = (V && V.verb.light_blocks) || 2;
    for (var i = 0; i < S.marks.length; i++) { var m = S.marks[i]; if (m.k === 'burn' && cheb(m.x, m.y, x, y) <= r) return true; }
    return false;
  }
  function applies(id, x, y) {
    if (!S || !S.verbs[id]) return null;
    var r = verbRow(id); if (!r) return null; var V = r.verb;
    if (!walk(x, y)) return null;
    if (id === 'cook') {
      if (nearTown(x, y, 1)) return null;
      var last = S.verbs.cook.last; if (last != null && day() - last < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'open') return (!marked('open', x, y) && isMain(x, y)) ? { id: id } : null;
    if (id === 'purify') return (!marked('purify', x, y) && (marked('open', x, y) || hisPlace('purify', x, y) || !!nearKind(x, y, V.water_districts || []))) ? { id: id } : null;
    /* BOSSES 4: THE BURN's fire (at night, a dark block off a town, once a night), THE SURVEYOR's map (on a road, once a day),
       THE CLIMB's hook (beside a tower, once a tower); his own place always works for his verb */
    if (id === 'burn') {
      if (nearTown(x, y, 1) || marked('burn', x, y)) return null;
      if (V.night_only && !night() && !hisPlace('burn', x, y)) return null;
      if (powered(x, y) && !hisPlace('burn', x, y)) return null;
      var lb = S.verbs.burn.last; if (lb != null && nightOf() === lb) return { id: id, off: true, why: 'lit tonight' };
      return { id: id };
    }
    if (id === 'survey') {
      if (!hisPlace('survey', x, y) && !roadAt(x, y, V.road_districts || [])) return null;
      var ls = S.verbs.survey.last; if (ls != null && day() - ls < (V.cooldown_days || 1)) return { id: id, off: true, why: 'mapped today' };
      return { id: id };
    }
    if (id === 'climb') return (!climbed(x, y) && (hisPlace('climb', x, y) || !!nearKind(x, y, V.tower_districts || []))) ? { id: id } : null;
    /* BOSSES 11/11: THE LOCKSMITH's picks (beside a locked place, once a door) */
    if (id === 'pick') return (!picked(x, y) && (hisPlace('pick', x, y) || !!nearKind(x, y, V.lock_districts || []))) ? { id: id } : null;
    /* THE CHARGE's powder (beside a wall between two streets, a hole for good, once a day) */
    if (id === 'blow') {
      if (!wallBeside(x, y)) return null;
      var lw = S.verbs.blow.last; if (lw != null && day() - lw < (V.cooldown_days || 1)) return { id: id, off: true, why: 'drying' };
      return { id: id };
    }
    /* THE MACHINIST's pipe gun (next to scrap, once a day, into the company's bag) */
    /* BOSSES 11/14: THE PLATE's press (next to scrap, once a day), THE TOOTH's forceps (when a man is hurting, once a day), THE LENS's
       spyglass (on a street, once a day) */
    if (id === 'press' || id === 'fix' || id === 'look') {
      if (id === 'press' && !hisPlace('press', x, y) && !nearKind(x, y, V.scrap_districts || [])) return null;
      if (id === 'fix' && !worstWound()) return null;
      if (id === 'look' && nearTown(x, y, 1)) return null;
      var lv = S.verbs[id].last; if (lv != null && day() - lv < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    /* BOSSES 11/17: THE BARBER's razor (on a town's doorstep, a battery's bleach, once a day), THE INK's needles (at your place or his,
       a man a day until every man carries it), THE DOGS' dog (while a boss's sign is out and unread, once a day) */
    if (id === 'fade') {
      if (!hisPlace('fade', x, y) && !(nearTown(x, y, 2) && !nearTown(x, y, 1))) return null;
      var lf = S.verbs.fade.last; if (lf != null && day() - lf < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      var bal = 0; try { bal = BohemiaPurse.balance(purseGet(), 'electricity') | 0; } catch (e) {} if (bal < (V.cost | 0 || 1)) return { id: id, off: true, why: 'no batteries' };
      return { id: id };
    }
    if (id === 'mark') {
      if (!hisPlace('mark', x, y) && !homeNear(x, y)) return null;
      if (!unmarked()) return { id: id, off: true, why: 'every man carries it' };
      var lk = S.verbs.mark.last; if (lk != null && day() - lk < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'track') {
      var hh = hs(), sgn = hh && hh.boss.sign; if (!sgn || hh.boss.found[sgn.n] || nearTown(x, y, 1)) return null;
      var lt = S.verbs.track.last; if (lt != null && day() - lt < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    /* BOSSES 11/18: THE WARD's bag (off a town, when a man is hurt, once a day), THE CISTERN's tarp (off a town, beside a roof, once a
       day), THE SMITH's fire (at your place or his forge, once a day) */
    if (id === 'treat') {
      if (nearTown(x, y, 1) && !hisPlace('treat', x, y)) return null;
      if (!hurtNow()) return null;
      var lr = S.verbs.treat.last; if (lr != null && day() - lr < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'deliver') {   /* BOSSES 11/21: THE MIDWIFE's bag, beside a house where a birth is coming, once a day */
      if (!cradleBeside(x, y)) return null;
      var lv2 = S.verbs.deliver.last; if (lv2 != null && day() - lv2 < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'catch') {
      if ((nearTown(x, y, 1) || !nearKind(x, y, V.roof_districts || [])) && !hisPlace('catch', x, y)) return null;
      var lq = S.verbs['catch'].last; if (lq != null && day() - lq < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'smelt') {
      if (!hisPlace('smelt', x, y) && !homeNear(x, y)) return null;
      var lm = S.verbs.smelt.last; if (lm != null && day() - lm < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'sow') {   /* BOSSES 11/29: THE SOIL's seed, at your place or his clubhouse, once a day */
      if (!hisPlace('sow', x, y) && !homeNear(x, y)) return null;
      var lw = S.verbs.sow.last; if (lw != null && day() - lw < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'seed') {   /* BOSSES TWO 12/4: THE SEED's envelopes, off a town on open ground, once a day, never two plots on one block */
      if (!hisPlace('seed', x, y) && (nearTown(x, y, 1) || !nearKind(x, y, V.ground_districts || []))) return null;
      if (marked('seed', x, y)) return null;
      if (plotsN() >= (V.max | 0 || 6)) return { id: id, off: true, why: 'full' };
      var le = S.verbs.seed.last; if (le != null && day() - le < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    if (id === 'culture') {   /* BOSSES THREE 12/5: THE VAT's starter, at your place or his hall, once a day, while the company has the power for it */
      if (!hisPlace('culture', x, y) && !homeNear(x, y)) return null;
      var lc = S.verbs.culture.last; if (lc != null && day() - lc < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      var bc = 0, need = V.cost | 0; try { bc = BohemiaPurse.balance(purseGet(), 'electricity') | 0; } catch (e) {} if (need < 1 || bc < need) return { id: id, off: true, why: 'no batteries' };
      return { id: id };
    }
    if (id === 'chill') {   /* BOSSES FOUR 12/6: THE COLD's compressor, at your place or his ice house, once a day, with the power for it and meat to keep */
      if (!hisPlace('chill', x, y) && !homeNear(x, y)) return null;
      var lh = S.verbs.chill.last; if (lh != null && day() - lh < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      var bh = 0, needh = V.cost | 0; try { bh = BohemiaPurse.balance(purseGet(), 'electricity') | 0; } catch (e) {} if (needh < 1 || bh < needh) return { id: id, off: true, why: 'no batteries' };
      var cuts0 = 0; try { cuts0 = root.BohemiaCarcass && BohemiaCarcass.meatCuts ? BohemiaCarcass.meatCuts() : 0; } catch (e) {} if (!cuts0) return { id: id, off: true, why: 'no meat' };
      return { id: id };
    }
    if (id === 'weld') {
      if (!hisPlace('weld', x, y) && !nearKind(x, y, V.scrap_districts || [])) return null;
      var ld = S.verbs.weld.last; if (ld != null && day() - ld < (V.cooldown_days || 1)) return { id: id, off: true, why: 'cooling' };
      return { id: id };
    }
    return null;
  }
  /* the phone's band: the verb that works where he stands (the order the file says), a cooling one only when nothing else does;
     its button is one plain line and its tip what a held finger says */
  function verbHere() {
    if (!sync() || !DATA) return null;
    var h = here(); if (!h) return null;
    try { if (TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length) return null; } catch (e) {}
    var order = (DATA.verbs_order || ['open', 'purify', 'cook']).slice(), off = null;
    /* BOSSES 4 (measured 11/3, the six-boss gate's A5f): at a fallen boss's own place HIS verb comes first, so the thing he just
       handed you lands on its own button (THE FILTER's place was a main too, and OPEN took the button from CLEAN THE WATER) */
    for (var j = 0; j < order.length; j++) if (hisPlace(order[j], h[0], h[1])) { order.unshift(order.splice(j, 1)[0]); break; }
    for (var i = 0; i < order.length; i++) {
      var a = applies(order[i], h[0], h[1]); if (!a) continue;
      var out = bandOf(order[i], a);
      if (!a.off) return out; if (!off) off = out;
    }
    return null;   /* (7) the button lights only where it works: a cooling pot is not a grey button on every block (the feed said it cools) */
  }
  /* one verb's button where it applies: its word, or the row's own word for why it is off (BOSSES THREE 12/5: THE VAT's NO POWER; 'full'
     kept for THE SEED), the cooling word last. The band above and BohemiaBosses.verbBand read it from here, so they never disagree */
  function bandOf(id, a) {
    var V = verbRow(id).verb;
    var offWord = a.off ? ((V.why && V.why[a.why]) || (a.why === 'full' && V.full) || V.cooling || 'THE POT IS COOLING') : null;
    return { id: a.id, word: V.word, button: a.off ? offWord : V.button, tip: a.off ? (V.tip_cooling || V.tip) : V.tip, off: !!a.off, why: a.off ? a.why : null, from: verbRow(id).n, draft: true };
  }
  /* CAMP EIGHT 12/6 (VAMILY rule 564: nobody heals without medicine): the verbs' healing goes through the condition's one door
     (BohemiaCondition.cure), which pays for it in the company's doses; an empty bag heals nothing and says so (noMeds) */
  function condHeal(hours) {   /* COOK: blood only (the hours' healing at the map's own rate), never the armour, never the clock */
    var C = root.BohemiaCondition; if (!C || !C.cure) return null;
    var r = C.cure({ hours: hours }); return { healed: Math.round(r.healed), men: r.men, noMeds: r.noMeds };
  }
  function condWounds(days) {   /* PURIFY: every fresh wound closes this many days sooner */
    var C = root.BohemiaCondition; if (!C || !C.cure) return null;
    var r = C.cure({ woundDays: days }); return { men: r.men, closed: r.closed, noMeds: r.noMeds };
  }
  /* (SURVEY) the city's own fog, lifted round him: how many blocks came out of it (the bench's open valley counts none) */
  function mapAround(x, y, r) {
    var n = 0, ri = Math.ceil(r);
    try {
      var was = []; for (var dy = -ri; dy <= ri; dy++) for (var dx = -ri; dx <= ri; dx++) { if (dx * dx + dy * dy > (r - 0.5) * (r - 0.5)) continue; was.push([x + dx, y + dy, seen(x + dx, y + dy)]); }
      if (typeof fogReveal === 'function') fogReveal(x, y, r);
      was.forEach(function (w) { if (!w[2] && seen(w[0], w[1])) n++; });
      try { if (typeof fogSave === 'function') fogSave(); } catch (e) {}
    } catch (e) { LAST.err = String(e && e.message || e); }
    return { blocks: n };
  }
  function use(id) {
    if (!sync()) return false;
    var h = here(); if (!h) return false;
    var a = applies(id, h[0], h[1]); if (!a || a.off) return false;
    var r = verbRow(id), V = r.verb, w = whereWord(h[0], h[1]), got = null, first = !(S.verbs[id].uses | 0);
    if (id === 'cook') { got = condHeal(V.heal_hours || 8); S.verbs.cook.last = day(); }
    if (id === 'open') { got = { paid: V.pay_batteries | 0 }; try { if (got.paid > 0) BohemiaPurse.credit(purseGet(), 'electricity', got.paid, 'the main on ' + w, 'boss-verb:open:' + h[0] + ',' + h[1], day()); } catch (e) { got.paid = 0; } }
    if (id === 'purify') got = condWounds(V.wound_days || 2);
    if (id === 'burn') { got = { lit: true, blocks: (V.light_blocks || 2) }; S.verbs.burn.last = nightOf(); }
    if (id === 'survey') { got = mapAround(h[0], h[1], V.radius || 10); S.verbs.survey.last = day(); }
    if (id === 'climb') { got = { paid: V.pay_batteries | 0 }; try { if (got.paid > 0) BohemiaPurse.credit(purseGet(), 'electricity', got.paid, 'the top floors on ' + w, 'boss-verb:climb:' + h[0] + ',' + h[1], day()); } catch (e) { got.paid = 0; } }
    if (id === 'blow') { var wb = wallBeside(h[0], h[1]); if (!S.blown) S.blown = []; if (wb) { S.blown.push({ x: wb.x, y: wb.y, day: day(), from: [h[0], h[1]], saved: wb.saved }); BLOWN = null; WALL_CACHE.k = null; }
      got = { blocks: wb ? wb.saved : 0, at: wb ? [wb.x, wb.y] : null }; S.verbs.blow.last = day(); }
    if (id === 'weld') { got = weldGun(V); S.verbs.weld.last = day(); }
    if (id === 'press') { got = weldGun(V); S.verbs.press.last = day(); }
    if (id === 'fix') { got = fixTooth(); S.verbs.fix.last = day(); }
    if (id === 'look') { got = lookFar(h[0], h[1], V.reach || 12); S.verbs.look.last = day(); }
    if (id === 'fade') { got = fadeUp(V); S.verbs.fade.last = day(); }
    if (id === 'mark') { got = markMan(V); S.verbs.mark.last = day(); }
    if (id === 'track') { got = trackSign(h); S.verbs.track.last = day(); }
    if (id === 'treat') { got = treatAll(); S.verbs.treat.last = day(); }
    if (id === 'catch') { got = { food: supply('food', V.food | 0 || 2) }; S.verbs['catch'].last = day(); }
    if (id === 'smelt') { got = { tape: supply('tape', V.tape | 0 || 3) }; S.verbs.smelt.last = day(); }
    if (id === 'sow') { got = { food: supply('food', V.food | 0 || 3) }; S.verbs.sow.last = day(); }
    if (id === 'seed') { got = { plots: plotsN() + 1, give: V.give | 0 || 1 }; S.verbs.seed.last = day(); if (!S.plots) S.plots = { paid: day(), got: 0 }; }   /* (31) the plot is the mark below; it pays from tomorrow */
    if (id === 'culture') { got = cultureBatch(V); S.verbs.culture.last = day(); }   /* (33) power in, food out */
    if (id === 'chill') { got = chillAll(V); S.verbs.chill.last = day(); }   /* (35) power in, the stash's meat back on ice */
    if (id === 'deliver') { got = deliverAt(V, h[0], h[1]); S.verbs.deliver.last = day(); }
    if (id === 'pick') { got = { paid: V.pay_batteries | 0 }; try { if (got.paid > 0) BohemiaPurse.credit(purseGet(), 'electricity', got.paid, 'a locked door on ' + w, 'boss-verb:pick:' + h[0] + ',' + h[1], day()); } catch (e) { got.paid = 0; } }
    var nums = { where: w, name: (got && got.name) || '', NAME: String((got && got.name) || '').toUpperCase(), healed: (got && got.healed) | 0, men: (got && got.men) | 0, paid: (got && got.paid) | 0, blocks: (got && got.blocks) | 0, clout: (got && got.clout) | 0, food: (got && got.food) | 0, tape: (got && got.tape) | 0, plots: (got && got.plots) | 0, give: (got && got.give) | 0, cuts: (got && got.cuts) | 0, hours: (got && got.hours) | 0 };
    nums.wounds = nums.men + (nums.men === 1 ? ' wound' : ' wounds'); nums.WOUNDS = nums.wounds.toUpperCase();   /* '1 wound', never '1 wounds' */
    var none = (id === 'chill' && !nums.cuts) || (id === 'cook' && !nums.healed) || (id === 'purify' && !nums.men) || (id === 'survey' && !nums.blocks) || ((id === 'climb' || id === 'pick') && !nums.paid) || (id === 'blow' && !nums.blocks) || ((id === 'weld' || id === 'press') && !(got && got.made)) || (id === 'fix' && !(got && got.name)) || (id === 'look' && !nums.blocks) || ((id === 'fade' || id === 'mark') && !nums.clout) || (id === 'track' && !nums.blocks) || (id === 'treat' && !nums.men) || ((id === 'catch' || id === 'sow' || id === 'culture') && !nums.food) || (id === 'smelt' && !nums.tape) || (id === 'deliver' && !(got && got.births)), F = V.first || {};   /* nothing to heal: say so plainly, never '0 blood back' */
    var mk = { k: id, x: h[0], y: h[1], day: day(), first: first ? fill((none && F.plate_none) || F.plate, nums) : null, t: Date.now() };
    if (id === 'climb') { var tw = towerOf(h[0], h[1]); if (tw) { mk.tx = tw[0]; mk.ty = tw[1]; } }
    if (id === 'pick') { var dr = doorOf(h[0], h[1]); if (dr) { mk.tx = dr[0]; mk.ty = dr[1]; } }
    if (id === 'blow' && got && got.at) { mk.x = got.at[0]; mk.y = got.at[1]; mk.from = [h[0], h[1]]; }   /* the rubble lies in the hole */
    S.marks.push(mk);
    S.verbs[id].uses = (S.verbs[id].uses | 0) + 1;
    save();
    var said = V.quiet ? '' : first && (F.feed || F.feed_none) ? fill((none && F.feed_none) || F.feed, nums)
      : V.says + (id === 'cook' && got ? (got.men ? ' ' + got.healed + ' blood back across ' + got.men + (got.men === 1 ? ' man.' : ' men.') : ' Nobody was hurt; they eat anyway.')
      : id === 'open' && got ? (got.paid ? ' ' + root.BohemiaMoneyWords.bat(got.paid, 'signed') + '.' : '') : id === 'purify' && got ? (got.men ? ' ' + got.men + (got.men === 1 ? ' wound' : ' wounds') + ' closing sooner.' : ' Nobody is wounded right now.')
      : id === 'survey' && got ? ' ' + got.blocks + (got.blocks === 1 ? ' block' : ' blocks') + ' out of the fog.' : (id === 'climb' || id === 'pick') && got ? (got.paid ? ' ' + root.BohemiaMoneyWords.bat(got.paid, 'signed') + '.' : '') : id === 'blow' && got ? (got.blocks ? ' ' + got.blocks + ' blocks shorter.' : '') : id === 'weld' && got ? (got.made ? ' A pipe gun in your bag.' : ' Your bag is full.') : id === 'press' && got ? (got.made ? ' A plate in your bag.' : ' Your bag is full.') : id === 'fix' && got ? (got.name ? ' ' + got.name + ' can stand again.' : '') : id === 'look' && got ? ' ' + got.blocks + ' blocks seen down the streets.' : '');
    if (got && got.noMeds && !V.quiet) said = (V.says ? V.says + ' ' : '') + 'The bag is empty: no medicine, nobody heals.';   /* CAMP EIGHT (rule 564): never 'nobody was hurt' when the bag is what stopped it; draft:true */
    if (said) feed('@yourcompany', said, 'mine');   /* draft:true: the company's own post, on the phone (rule 454(a): a quiet verb posts nothing) */
    if (V.feed) feed(V.feed.who, fill(V.feed.txt, nums), 'world');
    var rise = fill((none && F.rise_none) || F.rise || '', nums);
    if (got && got.noMeds) rise = 'NO MEDICINE';   /* CAMP EIGHT (rule 564) */   /* (7) the change plays where he stands, the number rises off his men */
    if (rise) useBeat(id, id === 'blow' && got && got.at ? got.at : h, rise);
    LAST.used.push({ id: id, x: h[0], y: h[1], got: got, first: first, said: said, rise: rise, t: Date.now() });
    root.__BOSS_VERB_USED = LAST.used.slice(-6);
    try { root.dispatchEvent(new CustomEvent('bohemia:verb-used', { detail: { id: id, at: h, got: got, first: first } })); } catch (e) {}
    try { if (typeof saveNow === 'function') saveNow('verb:' + id); } catch (e) {}
    try { if (typeof render === 'function') render(); } catch (e) {}
    return got || true;
  }

  /* ---------- (8) HIS GROUND (BOSSES 11/8, rule 437(a), ask lines 167, 346, 522; records/BOHEMIA_BOSSES_THE_FIRST_BOSS_CHANGES_THE_MAP_11_8_26.md)
     PAOLO 10/26: 'bosses... where you're able to alter the map and what's going on in the world around you'. MEASURED 11/8: THE POT's
     fall changed one picture; his crew held no street and closed no road, so the map worked the same after him as before.
     NOW: a boss whose row has 'ground' holds the streets round his place with his crew's CHECKPOINTS (carts, a burned car, his flag,
     two of his men): every street block on the ring 'radius' blocks out from his door is shut but the one the sign points down (his
     front), so the map's own route goes round his ground (Battle Brothers: a location's men hold the land round it until it falls).
     Worked out once, the moment WORLD TWO stands him somewhere, off the game's seed and his place, and kept with the game.
     The walk refuses a shut block through the map's own walk (cityWalkable wrapped here, the way WORLD 7's shut roads wrap it;
     the bench gets none). WHEN HE FALLS: his crew is gone, every checkpoint is shoved to the kerb on the map (the after picture),
     the walk goes through, his till pays (Battle Brothers pays a big fight with what the place held), the strip posts it on the feed.
     All of it is in this file's state, so a reload keeps it; WORLD TWO's fallen flag is the truth if the two ever disagree. */
  var SHUT = null, SHUT_N = 0, SHUT_OFF = false, SHUT_DIRTY = true, RAW_WALK = null;
  function groundRow(n) { var r = row(n); return r && r.ground ? r : null; }
  function shutGrid() {
    SHUT_DIRTY = false; var n = N(); SHUT = null; SHUT_N = n;
    if (!S || !S.ground || !n || bench()) return;
    var h = hs(), a = null;
    for (var k in S.ground) { var g = S.ground[k]; if (!g || g.open != null || (h && h.boss.fallen[k])) continue;
      (g.shut || []).forEach(function (b) { if (b.x >= 0 && b.y >= 0 && b.x < n && b.y < n) { a = a || new Uint8Array(n * n); a[b.y * n + b.x] = 1; } }); }
    SHUT = a; root.__BOSS_SHUT = a ? { n: n, count: a.reduce(function (s, v) { return s + v; }, 0) } : null;
  }
  function shutAt(x, y) { return !SHUT_OFF && !!SHUT && x >= 0 && y >= 0 && x < SHUT_N && y < SHUT_N && SHUT[y * SHUT_N + x] === 1; }
  /* the ring 'radius' out from his door: which way a block's street runs (the barricade lies across it) */
  function along(x, y, at) {
    var dx = x - at[0], dy = y - at[1], R = Math.max(Math.abs(dx), Math.abs(dy));
    var ex = Math.abs(dx) === R, ey = Math.abs(dy) === R;
    if (ex && !ey) return 'x'; if (ey && !ex) return 'y';
    return (walk(x - Math.sign(dx), y) && walk(x + Math.sign(dx), y)) ? 'x' : 'y';   /* a corner: the way the street goes through it */
  }
  function makeGround(r, at, from) {
    var G = r.ground, n = N(), R = Math.max(2, G.radius | 0 || 3); if (!n) return null;
    var rng = (function (s) { s = s >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; })((S.seed ^ (at[0] * 73856093) ^ (at[1] * 19349663)) >>> 0);
    var route = function (a, b) { try { return cityRoute(a[0], a[1], b[0], b[1]); } catch (e) { return null; } };
    var ring = [];
    SHUT_OFF = true;
    try {
      for (var dy = -R; dy <= R; dy++) for (var dx = -R; dx <= R; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== R) continue;
        var x = at[0] + dx, y = at[1] + dy; if (x < 1 || y < 1 || x >= n - 1 || y >= n - 1 || !walk(x, y)) continue;
        /* a way IN: a ring block with a street on the inside of it. A street that only runs past his ground stays open (measured 11/8:
           without this the whole street along the east side, seven blocks, was shut and lined with carts that blocked nothing) */
        var inn = false; for (var a2 = -1; a2 <= 1 && !inn; a2++) for (var c2 = -1; c2 <= 1 && !inn; c2++) {
          var ix = x + a2, iy = y + c2; if (Math.max(Math.abs(ix - at[0]), Math.abs(iy - at[1])) === R - 1 && walk(ix, iy)) inn = true; }
        if (!inn) continue;
        ring.push({ x: x, y: y, along: along(x, y, at), town: !!nearTown(x, y, 2) });
      }
      /* his front: the ring blocks on the map's own way in from where the sign is (and the blocks beside them on the ring: a wide street is one way in) */
      var p = from ? route(from, at) : null, front = {};
      (p || []).forEach(function (q) { if (Math.max(Math.abs(q[0] - at[0]), Math.abs(q[1] - at[1])) === R) front[q[0] + ',' + q[1]] = 1; });
      if (!Object.keys(front).length && ring.length) { var nb = ring.slice().sort(function (a, b) { return cheb(a.x, a.y, from ? from[0] : at[0], from ? from[1] : at[1]) - cheb(b.x, b.y, from ? from[0] : at[0], from ? from[1] : at[1]); })[0]; front[nb.x + ',' + nb.y] = 1; }
      var grew = true; while (grew) { grew = false; ring.forEach(function (b) { var k = b.x + ',' + b.y; if (front[k]) return;
        for (var a = -1; a <= 1; a++) for (var c = -1; c <= 1; c++) if ((a || c) && front[(b.x + a) + ',' + (b.y + c)] && ((a === 0) !== (c === 0))) { front[k] = 1; grew = true; return; } }); }
      var shut = ring.filter(function (b) { return !front[b.x + ',' + b.y] && !b.town; });
      /* never a shut that cuts him off: from where he stands, his door and every town he could reach must still be reachable */
      var me = here() || from || at, bs = bases(), towns = [];
      for (var tn in bs) { var tb = bs[tn]; if (!tb) continue; var d = null; try { d = townDoor(tb.x | 0, tb.y | 0); } catch (e) {} if (d && route(me, d)) towns.push(d); }
      var ok = function () { SHUT_OFF = false; SHUT = new Uint8Array(n * n); SHUT_N = n; shut.forEach(function (b) { SHUT[b.y * n + b.x] = 1; });
        var good = !!route(me, at) && (!from || !!route(from, at)) && towns.every(function (t) { return !!route(me, t); }); SHUT_OFF = true; return good; };
      var tries = 0; while (shut.length && !ok() && tries++ < 40) shut.splice(Math.floor(rng() * shut.length) % shut.length, 1);
      if (!shut.length || !ok()) shut = [];
      var g = { at: at.slice(), from: from ? from.slice() : null, front: Object.keys(front), shut: shut.map(function (b) { return { x: b.x, y: b.y, along: b.along }; }),
        ring: ring.length, open: null, paid: null, made: day(), draft: true };
      return g;
    } finally { SHUT_OFF = false; SHUT_DIRTY = true; }
  }
  function groundTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.ground) S.ground = {};
    DATA.bosses.forEach(function (r) {
      if (!r.ground || S.ground[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      var g = makeGround(r, [at.x, at.y], sg ? [sg.x, sg.y] : here());
      if (g) { S.ground[r.n] = g; save(); LAST.ground = { n: r.n, shut: g.shut.length, ring: g.ring, at: Date.now() }; }
    });
    if (SHUT_DIRTY) shutGrid();
  }
  /* he fell: his crew is gone, the checkpoints come down, the till pays, the strip posts it */
  function groundFell(r, h) {
    var G = r.ground; if (!G || !S) return null;
    if (!S.ground) S.ground = {};
    var g = S.ground[r.n]; if (!g) { g = S.ground[r.n] = { at: null, from: null, front: [], shut: [], ring: 0, open: null, paid: null, made: day(), draft: true }; }
    if (g.open != null) return g;
    g.open = day();
    var f = h && h.boss.found[r.n], w = f ? whereWord(f.x, f.y) : 'that block', nOpen = g.shut.length;
    var till = G.till | 0;
    if (till > 0 && g.paid == null) { g.paid = till; save();
      try { BohemiaPurse.credit(purseGet(), 'electricity', till, (G.till_word || 'his till') + ' on ' + w, 'boss-till:' + r.n, day()); } catch (e) { g.paid = 0; } }
    save(); SHUT_DIRTY = true; shutGrid();
    var o = { where: w, n: nOpen, streets: nOpen + (nOpen === 1 ? ' street' : ' streets'), till: g.paid | 0, crew: G.crew || 'his crew' };
    o.STREETS = o.streets.toUpperCase(); o.streets = o.streets.charAt(0).toUpperCase() + o.streets.slice(1);   /* '7 STREETS' on her card, '7 streets' on the feed */
    if (G.feed) feed(G.feed.who, fill(nOpen ? G.feed.txt : (G.feed.txt_none || G.feed.txt), o), 'world');
    if (G.mine && g.paid) feed('@yourcompany', fill(G.mine, o), 'mine');
    g.said = fill(nOpen ? G.card : (G.card_none || G.card), o);
    save();
    LAST.groundFell = { n: r.n, open: nOpen, paid: g.paid | 0, said: g.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-ground', { detail: { n: r.n, open: nOpen, paid: g.paid | 0 } })); } catch (e) {}
    return g;
  }
  /* a save from before this round, or a fall this file missed: WORLD TWO's fallen flag is the truth */
  function groundCatchUp() {
    if (!DATA || !S || !S.ground) return; var h = hs(); if (!h) return;
    for (var k in S.ground) { var g = S.ground[k]; if (g && g.open == null && h.boss.fallen[k]) { var r = groundRow(k); if (r) groundFell(r, h); else { g.open = day(); save(); SHUT_DIRTY = true; } } }
  }
  /* the checkpoints on the map: closed (his men, the fire on the beat), or shoved to the kerb once he is down; one street block each */
  function groundDraw(gx, ox, oy, beat) {
    if (!S || !S.ground) return;
    var h = hs(); LAST.drew.checkpoints = [];
    for (var k in S.ground) {
      var g = S.ground[k], r = groundRow(k); if (!g || !r) continue;
      var open = g.open != null || !!(h && h.boss.fallen[k]), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      (g.shut || []).forEach(function (b) {
        var vis = seen(b.x, b.y); if (!vis && !known) return;
        if (inBeat && open) { LAST.drew.checkpoints.push({ n: k, at: [b.x, b.y], key: 'beat', open: open }); return; }   /* the beat's glass plays it */
        if (!open && !(typeof mapShows !== 'function' || mapShows('boss_men', b.x, b.y))) return;   /* WORLD 28: his men at the barrier, only in sight */
        var key = ((r.ground.pic || 'checkpoint') + '_' + (b.along === 'x' ? 'x' : 'y')) + (open ? '_after' : '_before');
        var q = paint(gx, key, b.x, b.y, ox, oy, beat, 1.0, 0, !vis);
        if (q) { LAST.drew.checkpoints.push({ n: k, at: [b.x, b.y], key: key, open: open, w: q.w, dark: !vis }); LAST.drew.painted++; }
      });
    }
  }
  function groundBeat(x, ox, oy, beat, u, alpha) {   /* the moment he falls: his checkpoints roll open on the same tape as his place */
    var g = S && S.ground && BEAT && S.ground[BEAT.n], r = BEAT && groundRow(BEAT.n); if (!g || !r) return 0;
    var c = 0;
    (g.shut || []).forEach(function (b) {
      var base = (r.ground.pic || 'checkpoint') + '_' + (b.along === 'x' ? 'x' : 'y'), bb = rectOf(base + '_after', b.x, b.y, ox, oy, 1.0, 0); if (!bb) return;
      wipe(x, base + '_before', base + '_after', bb, beat, u, alpha); c++;
    });
    return c;
  }
  /* ---------- (9) HIS PIPE (BOSSES 11/9, rule 440(b): the next two of the ladder, each changing the map ITS OWN WAY; ask lines 167, 522;
     records/BOHEMIA_BOSSES_THE_TAP_AND_THE_FILTER_CHANGE_THE_MAP_11_9_26.md). THE POT closed streets; THE TAP's way is his PIPE.
     His rumour: 'His boys sit up on the pipes with crossbows, bro. Don't run at them in the open.' A boss whose row has 'pipe' runs a
     water main from his door toward the nearest town ('length' street blocks of the map's own route), worked out once off his place
     and kept with the game. WHILE HE STANDS his watchers sit on it: every pipe block his crew steps onto, a bolt takes 'bolt' blood
     off one of his men (never the last of it; a man no fight has seen yet is missed), the number rising off the crew. The walk is NOT
     refused (that was THE POT's); it costs. WHEN HE FALLS his watchers come down and the pipe is a line of taps: every pipe block is a
     water main for his own verb (TURN THE WATER ON, his wrench: once each, the batteries the verb pays), painted with a standpipe and
     a trough, and the street posts it. Kept after a reload; WORLD TWO's fallen flag is the truth. */
  var PIPE_LAST = null, RISES = [];
  function pipeRow(n) { var r = row(n); return r && r.pipe ? r : null; }
  function onPipe(x, y) {
    if (!S || !S.pipe) return null; var h = hs();
    for (var k in S.pipe) { var P = S.pipe[k]; if (!P || !P.blocks) continue;
      for (var i = 0; i < P.blocks.length; i++) { var b = P.blocks[i]; if (b.x === x && b.y === y) return { n: k, b: b, open: P.open != null || !!(h && h.boss.fallen[k]) }; } }
    return null;
  }
  function makePipe(r, at) {
    var G = r.pipe, len = Math.max(3, G.length | 0 || 7), bs = bases(), best = null;
    var route = function (a, b) { try { return cityRoute(a[0], a[1], b[0], b[1]); } catch (e) { return null; } };
    for (var tn in bs) { var tb = bs[tn]; if (!tb) continue; var d = null; try { d = townDoor(tb.x | 0, tb.y | 0); } catch (e) {} if (!d) continue;
      if (cheb(d[0], d[1], at[0], at[1]) > 40) continue;
      var p = route(at, d); if (p && (!best || p.length < best.p.length)) best = { tn: tn, p: p }; }
    if (!best) return { at: at.slice(), town: null, blocks: [], open: null, hits: 0, made: day(), draft: true };
    var blocks = [];
    for (var i = 1; i < best.p.length && blocks.length < len; i++) {
      var q = best.p[i]; if (nearTown(q[0], q[1], 1)) break;
      var a = best.p[i - 1], c = best.p[Math.min(best.p.length - 1, i + 1)], dx = Math.abs(c[0] - a[0]), dy = Math.abs(c[1] - a[1]);
      blocks.push({ x: q[0], y: q[1], along: dx >= dy ? 'x' : 'y' });
    }
    return { at: at.slice(), town: best.tn, blocks: blocks, open: null, hits: 0, made: day(), draft: true };
  }
  function pipeTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.pipe) S.pipe = {};
    DATA.bosses.forEach(function (r) {
      if (!r.pipe || S.pipe[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.pipe[r.n] = makePipe(r, [at.x, at.y]); save();
      LAST.pipe = { n: r.n, blocks: S.pipe[r.n].blocks.length, town: S.pipe[r.n].town, at: Date.now() };
    });
    /* a bolt: the crew stepped onto a pipe block while he stands (each new block once; never at a reload, never in a town or a fight) */
    var me = here(); if (!me) return;
    var k = me[0] + ',' + me[1]; if (PIPE_LAST === null) { PIPE_LAST = k; return; } if (k === PIPE_LAST) return; PIPE_LAST = k;
    var hit = onPipe(me[0], me[1]); if (!hit || hit.open || inTown() || fightUp()) return;
    bolt(pipeRow(hit.n), hit, me);
  }
  function bolt(r, hit, at) {
    if (!r) return null;
    var G = r.pipe, P = S.pipe[hit.n], C = root.BohemiaCondition, hp = G.bolt | 0 || 6, who = null, took = 0;
    try {
      var c = C.get(), keys = Object.keys(c.men || {}).filter(function (k) { var m = c.men[k]; return m && m.hpMax > 0 && (m.hpMax - (m.lostHp || 0)) > hp + 1 && !(c.dead || []).some(function (d) { return d && d.name === k; }); });
      if (keys.length) { var key = keys[(P.hits | 0) % keys.length], m = c.men[key]; took = Math.min(hp, m.hpMax - (m.lostHp || 0) - 1); m.lostHp = (m.lostHp || 0) + took; who = m.shown || key;
        try { root.localStorage.setItem(C.KEY, JSON.stringify(c)); } catch (e) {}
        try { root.dispatchEvent(new CustomEvent('bohemia:condition', { detail: { bolt: took } })); } catch (e) {} }
    } catch (e) { LAST.err = String(e && e.message || e); }
    var first = !(P.hits | 0); P.hits = (P.hits | 0) + 1; save();
    var txt = took ? fill(G.rise || '-{hp} HEALTH', { hp: took })   /* STATS ONE (rule 615): HEALTH, never BLOOD */ : (G.rise_miss || 'A BOLT MISSES');
    RISES.push({ x: at[0], y: at[1], t0: performance.now(), txt: txt, col: took ? '#e0705a' : '#e6dcc4' }); tick();
    if (first && G.feed_hit) feed(G.feed_hit.who, fill(G.feed_hit.txt, { where: whereWord(at[0], at[1]) }), 'world');
    if (first && G.say_hit) say(fill(G.say_hit, { hp: took, who: who || 'nobody' }));
    LAST.bolts = (LAST.bolts || []).concat([{ n: hit.n, at: at.slice(), took: took, who: who, t: Date.now() }]).slice(-12);
    root.__BOSS_BOLTS = LAST.bolts;
    return took;
  }
  function say(t) { try { if (typeof travelSay === 'function') travelSay(t); } catch (e) {} }
  function pipeFell(r, h) {
    var G = r.pipe; if (!G || !S) return null;
    if (!S.pipe) S.pipe = {};
    var P = S.pipe[r.n]; if (!P) P = S.pipe[r.n] = { at: null, town: null, blocks: [], open: null, hits: 0, made: day(), draft: true };
    if (P.open != null) return P;
    P.open = day(); MAINS = null;
    var n = P.blocks.length, V = verbRow('open'), pay = (V && V.verb.pay_batteries) | 0, o = { n: n, N: n, town: P.town || 'the town', TOWN: String(P.town || 'the town').toUpperCase(), pay: pay,
      taps: n + (n === 1 ? ' tap' : ' taps'), where: P.at ? whereWord(P.at[0], P.at[1]) : 'that block' };
    o.TAPS = o.taps.toUpperCase();
    if (G.feed && n) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    P.said = n ? fill(G.card, o) : (G.card_none || null);
    save();
    LAST.pipeFell = { n: r.n, taps: n, said: P.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-pipe', { detail: { n: r.n, taps: n } })); } catch (e) {}
    return P;
  }
  function pipeCatchUp() {
    if (!DATA || !S || !S.pipe) return; var h = hs(); if (!h) return;
    for (var k in S.pipe) { var P = S.pipe[k]; if (P && P.open == null && h.boss.fallen[k]) { var r = pipeRow(k); if (r) pipeFell(r, h); else { P.open = day(); save(); } } }
  }
  function pipeKey(r, b, open) { return ((r.pipe.pic || 'pipe') + '_' + (b.along === 'x' ? 'x' : 'y')) + (open ? '_after' : '_before'); }
  function pipeDraw(gx, ox, oy, beat) {
    if (!S || !S.pipe) return;
    var h = hs(); LAST.drew.pipe = [];
    for (var k in S.pipe) {
      var P = S.pipe[k], r = pipeRow(k); if (!P || !r) continue;
      var open = P.open != null || !!(h && h.boss.fallen[k]), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      (P.blocks || []).forEach(function (b) {
        var vis = seen(b.x, b.y); if (!vis && !known) return;
        if (inBeat && open) { LAST.drew.pipe.push({ n: k, at: [b.x, b.y], key: 'beat', open: open }); return; }
        var key = pipeKey(r, b, open), q = paint(gx, key, b.x, b.y, ox, oy, beat, 1.0, 0, !vis);
        if (q) { LAST.drew.pipe.push({ n: k, at: [b.x, b.y], key: key, open: open, w: q.w, dark: !vis }); LAST.drew.painted++; }
      });
    }
  }
  function pipeBeat(x, ox, oy, beat, u, alpha) {
    var P = S && S.pipe && BEAT && S.pipe[BEAT.n], r = BEAT && pipeRow(BEAT.n); if (!P || !r) return 0;
    var c = 0;
    (P.blocks || []).forEach(function (b) { var bb = rectOf(pipeKey(r, b, true), b.x, b.y, ox, oy, 1.0, 0); if (!bb) return; wipe(x, pipeKey(r, b, false), pipeKey(r, b, true), bb, beat, u, alpha); c++; });
    return c;
  }
  function risesPaint(x, ox, oy) {   /* a bolt's number rises off his men where they stood under the pipe */
    var now = performance.now(), k = ppc(), f = 'monospace'; try { if (typeof FACE === 'function') f = FACE('casing'); } catch (e) {}
    RISES = RISES.filter(function (q) { return now - q.t0 < 1800; });
    RISES.forEach(function (q) { var t = now - q.t0, p = iso(q.x, q.y, ox, oy), a = t < 1200 ? 1 : Math.max(0, (1800 - t) / 600), ty = Math.round(p.sy - TH * 0.6 - 18 * k - Math.min(1, t / 1400) * 30 * k);
      x.save(); x.globalAlpha = a; x.font = '400 ' + Math.round(12 * k) + 'px ' + f; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = Math.round(4 * k); x.strokeStyle = 'rgba(10,8,6,0.9)';
      x.strokeText(q.txt, Math.round(p.sx), ty); x.fillStyle = q.col; x.fillText(q.txt, Math.round(p.sx), ty); x.restore(); q.drawn = [Math.round(p.sx), ty]; });
    if (RISES.length) LAST.rise = RISES.map(function (q) { return { txt: q.txt, drawn: q.drawn || null }; });
  }

  /* ---------- (10) HIS MACHINES (BOSSES 11/9, rule 440(b): the next two of the ladder, each changing the map ITS OWN WAY; ask lines 167,
     522; records/BOHEMIA_BOSSES_THE_TAP_AND_THE_FILTER_CHANGE_THE_MAP_11_9_26.md). THE POT closed streets, THE TAP's pipe costs blood;
     THE FILTER's way is his MACHINES. His row's lesson: 'He keeps the plant's robots walking. Kill the keeper and every machine of his
     drops where it stands.' A boss whose row has 'machines' stands 'count' of the plant's old robots on street blocks 'near' to 'far'
     blocks round his door (never beside a town, never on the sign's block, at least 3 apart), worked out once off his place and kept.
     WHILE HE STANDS a machine is a fight: the crew stepping beside one is met by it through RUN's one door, its card first (ENGAGE or
     FALL BACK), the 'band' of his robots on the board; win and that one drops where it stood. WHEN HE FALLS every machine still
     standing drops where it stands at once (his lesson, made true on the map). A dropped machine stays on the map as a wreck; the crew
     stepping onto it strips it once for 'tape' (the company's supplies: tape is what mends armour). Kept after a reload. */
  var MFIGHT = null, MLAST = null;
  function machineRow(n) { var r = row(n); return r && r.machines ? r : null; }
  function machineDownFor(k, q) { var h = hs(); return q.down != null || !!(h && h.boss.fallen[k]); }
  function machineAt(x, y) {
    if (!S || !S.machines) return null;
    for (var k in S.machines) { var M = S.machines[k]; if (!M || !M.list) continue; for (var i = 0; i < M.list.length; i++) { var q = M.list[i]; if (q.x === x && q.y === y) return { n: k, i: i, q: q, down: machineDownFor(k, q) }; } }
    return null;
  }
  function machineNear(x, y) {
    if (!S || !S.machines) return null;
    for (var k in S.machines) { var M = S.machines[k]; if (!M || !M.list) continue; for (var i = 0; i < M.list.length; i++) { var q = M.list[i]; if (!machineDownFor(k, q) && cheb(q.x, q.y, x, y) <= 1) return { n: k, i: i, q: q }; } }
    return null;
  }
  function makeMachines(r, at, from) {
    var G = r.machines, cnt = Math.max(1, G.count | 0 || 3), r0 = Math.max(2, G.near | 0 || 3), r1 = Math.max(r0, G.far | 0 || 6), c = [];
    var rng = (function (s) { s = s >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; })((S.seed ^ (at[0] * 2654435761) ^ (at[1] * 40503) ^ 0x5f3759df) >>> 0);
    for (var dy = -r1; dy <= r1; dy++) for (var dx = -r1; dx <= r1; dx++) {
      var d = Math.max(Math.abs(dx), Math.abs(dy)); if (d < r0 || d > r1) continue;
      var x = at[0] + dx, y = at[1] + dy; if (!walk(x, y) || nearTown(x, y, 2) || shutAt(x, y) || onPipe(x, y)) continue;
      if (from && cheb(x, y, from[0], from[1]) <= 1) continue;
      c.push({ x: x, y: y, k: rng() });
    }
    c.sort(function (a, b) { return a.k - b.k; });
    var list = [];
    for (var i = 0; i < c.length && list.length < cnt; i++) { var p = c[i]; if (list.some(function (q) { return cheb(q.x, q.y, p.x, p.y) < 3; })) continue; list.push({ x: p.x, y: p.y, down: null, how: null, stripped: null }); }
    return { at: at.slice(), list: list, made: day(), draft: true };
  }
  function machinesTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.machines) S.machines = {};
    DATA.bosses.forEach(function (r) {
      if (!r.machines || S.machines[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.machines[r.n] = makeMachines(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save();
      LAST.machines = { n: r.n, count: S.machines[r.n].list.length, at: Date.now() };
    });
    if (MFIGHT && (root.__MEET_FELL_BACK | 0) > MFIGHT.fb) MFIGHT = null;   /* FALL BACK: no fight, the machine still stands */
    var me = here(); if (!me) return;
    /* a machine stands its post again once the crew is well away from it */
    for (var k in S.machines) { var M = S.machines[k]; if (M && M.list) M.list.forEach(function (q) { if (q.armed === false && cheb(q.x, q.y, me[0], me[1]) >= 3) q.armed = true; }); }
    if (inTown() || fightUp() || MFIGHT) return;
    try { if (MEET && MEET.up) return; } catch (e) {}
    try { if (root.navigator && root.navigator.webdriver && !root.__BOSSES_TALK) return; } catch (e) {}   /* other lanes' walks never meet his machines */
    /* the crew on a dropped machine strips it, once */
    var w = machineAt(me[0], me[1]); if (w && w.down && !w.q.stripped) strip(w, me);
    var near = machineNear(me[0], me[1]); if (near && near.q.armed !== false) { near.q.armed = false; machineFight(near); }
  }
  function machineFight(near) {
    var r = machineRow(near.n), G = r.machines, band = (G.band || ['wiederganger', 'wiederganger']).slice(), at = here() || [near.q.x, near.q.y];
    var party = { band: band, count: band.length, rolled: true, faction: 'machines', told: 'machines', what: G.crew_word || G.name || 'HIS MACHINES', days: 1, difficulty: 1 };   /* rule 554: his machines (they were handed as brigands) */
    try { party.word = partyWord(band.length); } catch (e) {}
    var pkg = 1; try { if (LOOP.start && LOOP.start.pkg != null) pkg = LOOP.start.pkg; } catch (e) {}
    var msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: G.name || 'HIS MACHINE', faction: null, draft: true, packageId: pkg, roster: band.map(function () { return { arch: 'human' }; }),
      party: party, street: true, why: 'machine:' + near.n + ':' + near.i, at: { gx: at[0] | 0, gy: at[1] | 0 },
      waits: true };   /* __THE_FIGHT_WAITS_FOR_HIM__ (BOSSES FIVE 12/6, rule 560(b)): a machine stands its post; only his walk reaches it, so a retreat never shuts it (RUN's hold reads the word) */
    MFIGHT = { n: near.n, i: near.i, fb: root.__MEET_FELL_BACK | 0, t: Date.now() };
    var ok = false; try { ok = (typeof meetWalk === 'function') ? meetWalk(function () { return cityHandOver(msg); }) : cityHandOver(msg); } catch (e) { ok = false; }
    if (!ok) MFIGHT = null;
    LAST.machineFight = { n: near.n, i: near.i, at: [near.q.x, near.q.y], handed: !!ok, t: Date.now() };
    root.__BOSS_MACHINE_FIGHT = LAST.machineFight;
    return ok;
  }
  function machineEnded(o) {
    var F = MFIGHT; if (!F) return; MFIGHT = null;
    var won = !!(o && (o.victory || o.result === 'win')) && !((o && o.alive) | 0);
    LAST.machineEnd = { n: F.n, i: F.i, won: won, t: Date.now() };
    if (!won) return;
    var M = S.machines && S.machines[F.n], q = M && M.list[F.i]; if (!q || q.down != null) return;
    q.down = day(); q.how = 'fight'; save();
    try { if (typeof render === 'function') render(); } catch (e) {}
  }
  function strip(w, at) {
    var r = machineRow(w.n), G = r.machines, n = G.tape | 0 || 4, got = 0;
    w.q.stripped = day(); save();
    try { var K = 'bohemia.supplies.v1', s = JSON.parse(root.localStorage.getItem(K) || 'null') || {}; s.tape = (s.tape | 0) + n; root.localStorage.setItem(K, JSON.stringify(s)); got = n; } catch (e) {}
    var M = S.machines[w.n], first = M.list.filter(function (q) { return q.stripped != null; }).length === 1;
    RISES.push({ x: at[0], y: at[1], t0: performance.now(), txt: fill(G.rise_strip || '+{tape} TAPE', { tape: got }), col: '#e6c46a' }); tick();
    if (first && G.feed_strip) feed(G.feed_strip.who, fill(G.feed_strip.txt, { tape: got, where: whereWord(at[0], at[1]) }), 'mine');
    LAST.strips = (LAST.strips || []).concat([{ n: w.n, i: w.i, at: at.slice(), tape: got, t: Date.now() }]).slice(-12);
    root.__BOSS_STRIPS = LAST.strips;
    return got;
  }
  function machinesFell(r, h) {
    var G = r.machines; if (!G || !S) return null;
    if (!S.machines) S.machines = {};
    var M = S.machines[r.n]; if (!M) M = S.machines[r.n] = { at: null, list: [], made: day(), draft: true };
    if (M.fell != null) return M;
    M.fell = day(); var dropped = 0;
    M.list.forEach(function (q) { if (q.down == null) { q.down = day(); q.how = 'keeper'; dropped++; } });
    var n = M.list.length, o = { n: n, dropped: dropped, wrecks: n + (n === 1 ? ' wreck' : ' wrecks'), tape: G.tape | 0 || 4, where: M.at ? whereWord(M.at[0], M.at[1]) : 'that block' };
    o.WRECKS = o.wrecks.toUpperCase();
    if (G.feed && n) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    M.said = n ? fill(G.card, o) : (G.card_none || null);
    save();
    LAST.machinesFell = { n: r.n, dropped: dropped, wrecks: n, said: M.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-machines', { detail: { n: r.n, dropped: dropped } })); } catch (e) {}
    return M;
  }
  function machinesCatchUp() {
    if (!DATA || !S || !S.machines) return; var h = hs(); if (!h) return;
    for (var k in S.machines) { var M = S.machines[k]; if (M && M.fell == null && h.boss.fallen[k]) { var r = machineRow(k); if (r) machinesFell(r, h); } }
  }
  function machineKey(r, down) { return (r.machines.pic || 'machine') + (down ? '_after' : '_before'); }
  function machinesDraw(gx, ox, oy, beat) {
    if (!S || !S.machines) return;
    var h = hs(); LAST.drew.machines = [];
    for (var k in S.machines) {
      var M = S.machines[k], r = machineRow(k); if (!M || !r) continue;
      var known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      M.list.forEach(function (q, i) {
        var vis = seen(q.x, q.y); if (!vis && !known) return;
        var down = machineDownFor(k, q);
        if (inBeat && q.how === 'keeper') { LAST.drew.machines.push({ n: k, i: i, at: [q.x, q.y], key: 'beat', down: down }); return; }
        var key = machineKey(r, down);
        if (q.stripped != null) gx.globalAlpha = 0.72;
        var b = paint(gx, key, q.x, q.y, ox, oy, beat, 0.9, 0, !vis);
        gx.globalAlpha = 1;
        if (b) { LAST.drew.machines.push({ n: k, i: i, at: [q.x, q.y], key: key, down: down, stripped: q.stripped != null, w: b.w, dark: !vis }); LAST.drew.painted++; }
      });
    }
  }
  function machinesBeat(x, ox, oy, beat, u, alpha) {
    var M = S && S.machines && BEAT && S.machines[BEAT.n], r = BEAT && machineRow(BEAT.n); if (!M || !r) return 0;
    var c = 0;
    M.list.forEach(function (q) { if (q.how !== 'keeper') return; var bb = rectOf(machineKey(r, true), q.x, q.y, ox, oy, 0.9, 0); if (!bb) return; wipe(x, machineKey(r, false), machineKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }

  /* ---------- (11) HIS DARK (BOSSES 11/10, rules 443(a), 441: the ladder's next three, each changing the map ITS OWN WAY; ask lines 167,
     522; records/BOHEMIA_BOSSES_THE_NEXT_THREE_CHANGE_THE_MAP_11_10_26.md). THE POT shut streets, THE TAP's pipe costs blood, THE
     FILTER's machines fight; THE BURN's way is HIS DARK. His ladder row: he holds 'fuel, and who gets warm', and the lock is 'night ends
     your day'. A boss whose row has 'dark' stands 'drums' of his stokers' fire drums on street blocks 'near' to 'far' round his door
     (never beside a town, at least 3 apart), worked out once off his place and kept. WHILE HE STANDS his side of the valley ('radius'
     blocks round his door) has no fire but his: at night the crew sees 'sight' block there (the map's own fog asks dark(), marked
     __THE_BURNS_DARK__ in slices/BOHEMIA_CITY_WORLD.html, the way it asks lit()), the night halving everywhere else, and the map paints
     his side black at night with only his drums burning. Not a wall, not a toll, not a fight: the night itself is his. WHEN HE FALLS
     his stokers walk off and the drums burn for anybody: each is a fire of yours (lit(): at night, the verb's 'light_blocks' round it,
     you see like in the day), painted with the neighbours warming their hands. Kept after a reload; WORLD TWO's fallen flag is the truth. */
  var DARK_LAST = null;
  function darkRow(n) { var r = row(n); return r && r.dark ? r : null; }
  function darkDown(k, D) { var h = hs(); return D.fell != null || !!(h && h.boss.fallen[k]); }
  function spots(at, r0, r1, cnt, from, salt) {   /* street blocks r0..r1 round his door, never by a town or on another boss's piece, 3 apart */
    var rng = (function (s) { s = s >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; })((S.seed ^ (at[0] * 2654435761) ^ (at[1] * 40503) ^ salt) >>> 0);
    var c = [];
    for (var dy = -r1; dy <= r1; dy++) for (var dx = -r1; dx <= r1; dx++) {
      var d = Math.max(Math.abs(dx), Math.abs(dy)); if (d < r0 || d > r1) continue;
      var x = at[0] + dx, y = at[1] + dy; if (!walk(x, y) || nearTown(x, y, 2) || shutAt(x, y) || onPipe(x, y) || machineAt(x, y)) continue;
      if (from && cheb(x, y, from[0], from[1]) <= 1) continue;
      c.push({ x: x, y: y, k: rng() });
    }
    c.sort(function (a, b) { return a.k - b.k; });
    var list = [];
    for (var i = 0; i < c.length && list.length < cnt; i++) { var p = c[i]; if (list.some(function (q) { return cheb(q.x, q.y, p.x, p.y) < 3; })) continue; list.push({ x: p.x, y: p.y }); }
    return list;
  }
  function makeDark(r, at, from) {
    var G = r.dark, R = Math.max(2, G.radius | 0 || 5);
    return { at: at.slice(), radius: R, drums: spots(at, Math.max(1, G.near | 0 || 2), Math.max(2, G.far | 0 || 4), Math.max(1, G.drums | 0 || 4), from, 0x2545f491), fell: null, told: null, made: day(), draft: true };
  }
  /* his dark at (x, y): the sight the crew has there at night while he stands (0 where it is not his) */
  function darkAt(x, y) {
    if (!S || !S.dark || bench()) return 0;
    for (var k in S.dark) { var D = S.dark[k], r = darkRow(k); if (!D || !D.at || darkDown(k, D)) continue;
      if (cheb(D.at[0], D.at[1], x, y) <= D.radius && !nearTown(x, y, 1)) return Math.max(1, (r && r.dark.sight) | 0 || 1); }
    return 0;
  }
  /* once he is down, his drums are fires of yours: the blocks round each are lit at night */
  function warmAt(x, y) {
    if (!S || !S.dark) return false; var V = verbRow('burn'), lb = (V && V.verb.light_blocks) || 2;
    for (var k in S.dark) { var D = S.dark[k]; if (!D || !D.drums || !darkDown(k, D)) continue;
      for (var i = 0; i < D.drums.length; i++) if (cheb(D.drums[i].x, D.drums[i].y, x, y) <= lb) return true; }
    return false;
  }
  function darkTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.dark) S.dark = {};
    DATA.bosses.forEach(function (r) {
      if (!r.dark || S.dark[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.dark[r.n] = makeDark(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save();
      LAST.dark = { n: r.n, drums: S.dark[r.n].drums.length, at: Date.now() };
    });
    /* the first night the crew walks into his dark, one of yours says it and the old woman posts it (once) */
    var me = here(); if (!me) return;
    var k = me[0] + ',' + me[1] + (night() ? 'n' : 'd'); if (DARK_LAST === null) { DARK_LAST = k; return; } if (k === DARK_LAST) return; DARK_LAST = k;
    if (!night() || inTown() || fightUp() || !darkAt(me[0], me[1])) return;
    for (var n in S.dark) { var D = S.dark[n], r = darkRow(n); if (!D || !r || D.told != null || darkDown(n, D) || cheb(D.at[0], D.at[1], me[0], me[1]) > D.radius) continue;
      D.told = day(); save();
      if (r.dark.say) say(r.dark.say);
      if (r.dark.feed_dark) feed(r.dark.feed_dark.who, fill(r.dark.feed_dark.txt, { where: whereWord(me[0], me[1]) }), 'world');
      RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: r.dark.rise || 'HIS DARK', col: '#e6dcc4' }); tick();
      LAST.darkTold = { n: n, at: me.slice(), sight: darkAt(me[0], me[1]), t: Date.now() }; root.__BOSS_DARK_TOLD = LAST.darkTold;
    }
  }
  function darkFell(r, h) {
    var G = r.dark; if (!G || !S) return null;
    if (!S.dark) S.dark = {};
    var D = S.dark[r.n]; if (!D) D = S.dark[r.n] = { at: null, radius: G.radius | 0 || 5, drums: [], fell: null, told: null, made: day(), draft: true };
    if (D.fell != null) return D;
    D.fell = day();
    var n = D.drums.length, V = verbRow('burn'), o = { n: n, drums: n + (n === 1 ? ' drum' : ' drums'), light: (V && V.verb.light_blocks) || 2, where: D.at ? whereWord(D.at[0], D.at[1]) : 'that block' };
    o.DRUMS = o.drums.toUpperCase();
    if (G.feed && n) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    D.said = n ? fill(G.card, o) : (G.card_none || null);
    save();
    LAST.darkFell = { n: r.n, drums: n, said: D.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-dark', { detail: { n: r.n, drums: n } })); } catch (e) {}
    return D;
  }
  function darkCatchUp() {
    if (!DATA || !S || !S.dark) return; var h = hs(); if (!h) return;
    for (var k in S.dark) { var D = S.dark[k]; if (D && D.fell == null && h.boss.fallen[k]) { var r = darkRow(k); if (r) darkFell(r, h); } }
  }
  function drumKey(r, down) { return (r.dark.pic || 'drum') + (down ? '_after' : '_before'); }
  function diamond(gx, x, y, ox, oy) { var p = iso(x, y, ox, oy); gx.beginPath(); gx.moveTo(p.sx, p.sy); gx.lineTo(p.sx + TW / 2, p.sy + TH / 2); gx.lineTo(p.sx, p.sy + TH); gx.lineTo(p.sx - TW / 2, p.sy + TH / 2); gx.closePath(); }
  function darkDraw(gx, ox, oy, beat) {
    if (!S || !S.dark) return;
    var h = hs(), nt = night(); LAST.drew.drums = []; LAST.drew.dark = 0; LAST.drew.warm = 0;
    for (var k in S.dark) {
      var D = S.dark[k], r = darkRow(k); if (!D || !r || !D.at) continue;
      var down = darkDown(k, D), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      /* at night his side is black, only his drums burning (the blocks round a drum keep the drum's own light) */
      /* the moment he falls the dark lifts on the kill's tape, not before it (the VOTE card's BEFORE showed no dark, measured 11/10) */
      var lift = 0, owed = down && beatOwed(k); if (inBeat && down && BEAT) { var M = BEAT_MS, t = performance.now() - BEAT.t0; lift = Math.max(0, Math.min(1, (t - M.glide - M.hold) / M.wipe)); }
      if (nt && (!down || owed || (inBeat && lift < 1))) { gx.save(); gx.fillStyle = 'rgba(3,2,2,' + (0.62 * (1 - lift)).toFixed(3) + ')';
        for (var dy = -D.radius; dy <= D.radius; dy++) for (var dx = -D.radius; dx <= D.radius; dx++) { var x = D.at[0] + dx, y = D.at[1] + dy;
          if (nearTown(x, y, 1) || D.drums.some(function (q) { return q.x === x && q.y === y; })) continue; diamond(gx, x, y, ox, oy); gx.fill(); LAST.drew.dark++; }
        gx.restore(); }
      D.drums.forEach(function (q, i) {
        var vis = seen(q.x, q.y); if (!vis && !known && !nt) return;   /* at night a fire shows through the dark (the only light on his side) */
        if (nt) { var p = iso(q.x, q.y, ox, oy), rr = TW * (down ? 1.6 : 0.8); gx.save(); var gr = gx.createRadialGradient(p.sx, p.sy + TH / 2, 0, p.sx, p.sy + TH / 2, rr);
          gr.addColorStop(0, down ? 'rgba(255,170,80,0.42)' : 'rgba(255,140,50,0.34)'); gr.addColorStop(1, 'rgba(255,140,50,0)'); gx.fillStyle = gr; gx.fillRect(p.sx - rr, p.sy + TH / 2 - rr, rr * 2, rr * 2); gx.restore();
          if (down) LAST.drew.warm++; }
        if (inBeat && down) { LAST.drew.drums.push({ n: k, i: i, at: [q.x, q.y], key: 'beat', down: down }); return; }
        var key = drumKey(r, down), b = paint(gx, key, q.x, q.y, ox, oy, beat, 0.95, 0, !vis && !nt);
        if (b) { LAST.drew.drums.push({ n: k, i: i, at: [q.x, q.y], key: key, down: down, w: b.w, dark: !vis }); LAST.drew.painted++; }
      });
    }
  }
  function darkBeat(x, ox, oy, beat, u, alpha) {
    var D = S && S.dark && BEAT && S.dark[BEAT.n], r = BEAT && darkRow(BEAT.n); if (!D || !r) return 0;
    var c = 0;
    D.drums.forEach(function (q) { var bb = rectOf(drumKey(r, true), q.x, q.y, ox, oy, 0.95, 0); if (!bb) return; wipe(x, drumKey(r, false), drumKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }

  /* ---------- (12) HIS HOLE (BOSSES 11/10, rules 443(a), 441; ask lines 167, 522; records/BOHEMIA_BOSSES_THE_NEXT_THREE_CHANGE_THE_MAP_11_10_26.md).
     THE SURVEYOR's way is HIS HOLE IN THE MAP. His ladder row: he holds 'the last complete map', the lock 'you only know what you have
     walked'; he sells it a piece at a time, so his chainmen take every street sign down on his side (Britain did it in 1940 so an
     enemy could not find his way). A boss whose row has 'hole' stands 'posts' of his cut sign poles on street blocks 'near' to 'far'
     round his door, worked out once off his place and kept. WHILE HE STANDS the map forgets his side ('radius' blocks round his door,
     never a town's ground): every block of it the crew cannot see from where it stands goes back under the static, the map's own fog
     (RUN's FOG: its bits and its mask written here the way its fogReveal writes them, never its generation). Walk in and you see it;
     walk out and it is gone. Not a wall, not a toll, not a fight, not the night: the map itself. WHEN HE FALLS his map is copied: his
     side comes out of the fog for good, the signs go back up (painted), and his chain lines run out from his door to every town in
     the valley (the map's own route to each, out of the fog, a town at a time so no frame waits). Kept after a reload. */
  var HOLE_LAST = null, LINES_T = 0;
  function holeRow(n) { var r = row(n); return r && r.hole ? r : null; }
  function holeDown(k, H) { var h = hs(); return H.fell != null || !!(h && h.boss.fallen[k]); }
  function makeHole(r, at, from) {
    var G = r.hole, R = Math.max(2, G.radius | 0 || 5);
    return { at: at.slice(), radius: R, posts: spots(at, Math.max(1, G.near | 0 || 2), Math.max(2, G.far | 0 || R), Math.max(1, G.posts | 0 || 4), from, 0x68e31da4), forgot: 0, fell: null, told: null, lines: null, made: day(), draft: true };
  }
  function inHole(H, x, y) { return !!H.at && cheb(H.at[0], H.at[1], x, y) <= H.radius && !nearTown(x, y, 2); }
  function fogR() { try { return fogRadius(); } catch (e) { return 6; } }
  /* one block back under the static: its bit and its square of the fog's mask (the mask is what the map's fog draws) */
  function fogForget(x, y) {
    var F; try { F = FOG; } catch (e) { return false; }
    if (!F || !F.on || !F.ready || F.all || !F.seen || !F.cv) return false;
    var k = -1; try { k = fogIdx(x, y); } catch (e) { return false; } if (k < 0 || !F.seen[k]) return false;
    F.seen[k] = 0;
    try { var c = F.cv.getContext('2d'), Sx = F.S; c.save(); c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(12,10,9,0.965)'; c.fillRect((x + F.K) * Sx, (y + F.K) * Sx, Sx, Sx); c.restore(); } catch (e) {}
    F.dirty = true; return true;
  }
  function holeForget(me) {
    var n = 0, r = fogR() + 1;
    for (var k in S.hole) { var H = S.hole[k]; if (!H || !H.at || holeDown(k, H)) continue;
      for (var dy = -H.radius; dy <= H.radius; dy++) for (var dx = -H.radius; dx <= H.radius; dx++) { var x = H.at[0] + dx, y = H.at[1] + dy;
        if (!inHole(H, x, y)) continue; var ex = x - me[0], ey = y - me[1]; if (ex * ex + ey * ey <= r * r) continue;   /* what the crew sees from here stays */
        if (fogForget(x, y)) { n++; H.forgot = (H.forgot | 0) + 1; } } }
    if (n) { save(); try { fogSaveSoon(); } catch (e) {} }
    return n;
  }
  function holeTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.hole) S.hole = {};
    DATA.bosses.forEach(function (r) {
      if (!r.hole || S.hole[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.hole[r.n] = makeHole(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save(); HOLE_LAST = null;
      LAST.hole = { n: r.n, posts: S.hole[r.n].posts.length, at: Date.now() };
    });
    holeLift();
    var me = here(); if (!me) return;
    var key = me[0] + ',' + me[1] + ':' + fogR(); if (key === HOLE_LAST) return; HOLE_LAST = key;
    if (fightUp()) return;
    var n = holeForget(me);
    if (!n) return;
    LAST.forgot = { n: n, at: me.slice(), t: Date.now() }; root.__BOSS_FORGOT = LAST.forgot;
    var hh = hs();
    for (var k in S.hole) { var H = S.hole[k], r = holeRow(k); if (!H || !r || H.told != null || holeDown(k, H) || !(hh && hh.boss.found[k]) || cheb(H.at[0], H.at[1], me[0], me[1]) > H.radius + fogR() + 3) continue;   /* said once he is known (the man at the bar first) */
      H.told = day(); save();
      if (r.hole.say) say(r.hole.say);
      if (r.hole.feed_hole) feed(r.hole.feed_hole.who, fill(r.hole.feed_hole.txt, { where: whereWord(H.at[0], H.at[1]) }), 'world');
      RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: r.hole.rise || 'THE MAP FORGOT HIS SIDE', col: '#e6dcc4' }); tick();
      LAST.holeTold = { n: k, at: me.slice(), forgot: n, t: Date.now() }; root.__BOSS_HOLE_TOLD = LAST.holeTold;
    }
  }
  /* his side comes out of the fog when the kill's tape tracks in (the wipe), or at once with no beat (a reload, a fall off the map) */
  function holeLift() {
    if (!S || !S.hole) return;
    for (var k in S.hole) { var H = S.hole[k]; if (!H || !H.lift || !H.at) continue;
      if (beatOwed(k)) continue;   /* the fall's camera has not played yet: his side lifts on its tape */
      try { if (!FOG.ready) continue; } catch (e) { continue; }
      H.lift = false;
      for (var dy = -H.radius; dy <= H.radius; dy++) for (var dx = -H.radius; dx <= H.radius; dx++) { var x = H.at[0] + dx, y = H.at[1] + dy; if (inHole(H, x, y)) { try { fogReveal(x, y, 1.0); } catch (e) {} } }
      save(); try { fogSave(); } catch (e) {}
      if (!LINES_T && H.lines && H.lines.towns.length) { var kk = k; LINES_T = setTimeout(function () { try { holeLines(kk); } catch (e) { LINES_T = 0; } }, 400); }
      LAST.holeLift = { n: k, at: Date.now() };
    }
  }
  /* his chain lines: the map's own route from his door to every town, out of the fog, one town a step (no frame waits on twenty routes) */
  function holeLines(k) {
    var H = S.hole && S.hole[k]; if (!H || !H.lines || H.lines.done >= H.lines.towns.length) { LINES_T = 0; return; }
    var t = H.lines.towns[H.lines.done], d = null; try { d = townDoor(t[1], t[2]); } catch (e) {}
    var p = null; if (d) { try { p = cityRoute(H.at[0], H.at[1], d[0], d[1]); } catch (e) { p = null; } }
    var got = 0, path = H.lines.path || (H.lines.path = []);
    (p || []).forEach(function (q) { var was = seen(q[0], q[1]); try { fogReveal(q[0], q[1], 1.2); } catch (e) {} if (!was && seen(q[0], q[1])) got++; path.push(q[0], q[1]); });
    if (d) { try { fogReveal(d[0], d[1], 1.6); } catch (e) {} H.lines.doors = (H.lines.doors || []).concat([d[0], d[1]]); }   /* the line ends at the town itself (measured 11/10: the route stops beside a door) */
    H.lines.done++; H.lines.blocks = (H.lines.blocks | 0) + got; if (p) H.lines.drawn = (H.lines.drawn | 0) + 1;
    save();
    if (H.lines.done >= H.lines.towns.length) { try { fogSave(); } catch (e) {} LINES_T = 0; LAST.lines = JSON.parse(JSON.stringify(H.lines)); root.__BOSS_LINES = LAST.lines; try { render(); } catch (e) {} return; }
    LINES_T = setTimeout(function () { try { holeLines(k); } catch (e) { LAST.err = String(e && e.message || e); LINES_T = 0; } }, 90);
  }
  function holeFell(r, h) {
    var G = r.hole; if (!G || !S) return null;
    if (!S.hole) S.hole = {};
    var H = S.hole[r.n]; if (!H) H = S.hole[r.n] = { at: null, radius: G.radius | 0 || 5, posts: [], forgot: 0, fell: null, told: null, lines: null, made: day(), draft: true };
    if (H.fell != null) return H;
    H.fell = day();
    var got = 0;   /* how much of his side comes back (counted now, lifted on the kill's tape: holeLift) */
    if (H.at) for (var dy = -H.radius; dy <= H.radius; dy++) for (var dx = -H.radius; dx <= H.radius; dx++) { var x = H.at[0] + dx, y = H.at[1] + dy; if (inHole(H, x, y) && !seen(x, y)) got++; }
    H.lift = true;
    var bs = bases(), towns = [];
    for (var tn in bs) { var b = bs[tn]; if (b) towns.push([tn, b.x | 0, b.y | 0]); }
    if (H.at) towns.sort(function (a, b) { return cheb(a[1], a[2], H.at[0], H.at[1]) - cheb(b[1], b[2], H.at[0], H.at[1]) || (a[0] < b[0] ? -1 : 1); });
    H.lines = { towns: H.at ? towns : [], done: 0, blocks: 0, drawn: 0 }; H.back = got;
    var n = H.lines.towns.length, o = { n: n, towns: n + (n === 1 ? ' town' : ' towns'), blocks: got, where: H.at ? whereWord(H.at[0], H.at[1]) : 'that block' };
    o.TOWNS = o.towns.toUpperCase();
    if (G.feed && H.at) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    H.said = H.at ? fill(G.card, o) : (G.card_none || null);
    save();
    LAST.holeFell = { n: r.n, back: got, towns: n, said: H.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-hole', { detail: { n: r.n, back: got, towns: n } })); } catch (e) {}
    return H;
  }
  function holeCatchUp() {
    if (!DATA || !S || !S.hole) return; var h = hs(); if (!h) return;
    for (var k in S.hole) { var H = S.hole[k]; if (!H) continue;
      if (H.fell == null && h.boss.fallen[k]) { var r = holeRow(k); if (r) { try { if (FOG.ready) holeFell(r, h); } catch (e) {} } }
      else if (H.fell != null && !H.lift && H.lines && H.lines.done < H.lines.towns.length && !LINES_T) { try { if (FOG.ready) LINES_T = setTimeout(function () { try { holeLines(k); } catch (e) { LINES_T = 0; } }, 400); } catch (e) {} } }   /* a reload in the middle of his lines goes on drawing them */
  }
  function postKey(r, down) { return (r.hole.pic || 'signpost') + (down ? '_after' : '_before'); }
  /* the hole itself, so it reads at a glance (measured 11/10 on the VOTE card: under the map's own faint fog his forgotten side looked
     like any unseen block): a dead signal over every block of his side the map forgot, while he stands; it lifts with his side */
  var SNOW = null;
  function snow(gx) {
    if (SNOW) return SNOW;
    var c = document.createElement('canvas'); c.width = c.height = 48; var x = c.getContext('2d'), im = x.createImageData(48, 48), d = im.data, q = 99173;
    for (var j = 0; j < 48; j++) for (var i = 0; i < 48; i++) { q = (q * 1103515245 + 12345) >>> 0; var v = 70 + ((q >>> 24) & 127) - ((j % 3) ? 0 : 40), k2 = (j * 48 + i) * 4; d[k2] = v; d[k2 + 1] = v; d[k2 + 2] = v - 6; d[k2 + 3] = 255; }
    x.putImageData(im, 0, 0); SNOW = gx.createPattern(c, 'repeat'); return SNOW;
  }
  function holeDraw(gx, ox, oy, beat) {
    if (!S || !S.hole) return;
    var h = hs(); LAST.drew.posts = []; LAST.drew.holeSnow = 0;
    for (var k0 in S.hole) {
      var H0 = S.hole[k0]; if (!H0 || !H0.at) continue;
      if (holeDown(k0, H0) && !H0.lift) continue;   /* lifted: gone (it lifts on his camera's tape) */
      if (!(h && h.boss.found[k0])) continue;   /* only once he is known (the static would give his place away before the man at the bar) */
      gx.save(); gx.globalAlpha = 0.5 + ((beat | 0) % 2) * 0.06; gx.fillStyle = snow(gx);
      for (var dy0 = -H0.radius; dy0 <= H0.radius; dy0++) for (var dx0 = -H0.radius; dx0 <= H0.radius; dx0++) { var x0 = H0.at[0] + dx0, y0 = H0.at[1] + dy0;
        if (!inHole(H0, x0, y0) || seen(x0, y0)) continue; diamond(gx, x0, y0, ox, oy); gx.fill(); LAST.drew.holeSnow++; }
      gx.restore();
    }
    for (var k in S.hole) {
      var H = S.hole[k], r = holeRow(k); if (!H || !r || !H.at) continue;
      var down = holeDown(k, H), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      H.posts.forEach(function (q, i) {
        var vis = seen(q.x, q.y); if (!vis && !known) return;
        if (inBeat && down) { LAST.drew.posts.push({ n: k, i: i, at: [q.x, q.y], key: 'beat', down: down }); return; }
        var key = postKey(r, down), b = paint(gx, key, q.x, q.y, ox, oy, beat, 0.9, 0, !vis);
        if (b) { LAST.drew.posts.push({ n: k, i: i, at: [q.x, q.y], key: key, down: down, w: b.w, dark: !vis }); LAST.drew.painted++; }
      });
    }
  }
  function holeBeat(x, ox, oy, beat, u, alpha) {
    var H = S && S.hole && BEAT && S.hole[BEAT.n], r = BEAT && holeRow(BEAT.n); if (!H || !r) return 0;
    var c = 0;
    H.posts.forEach(function (q) { var bb = rectOf(postKey(r, true), q.x, q.y, ox, oy, 0.9, 0); if (!bb) return; wipe(x, postKey(r, false), postKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }


  /* ---------- (13) HIS RIGGERS (BOSSES 11/10, rules 443(a), 441, 445; ask lines 167, 522; records/BOHEMIA_BOSSES_THE_NEXT_THREE_CHANGE_THE_MAP_11_10_26.md).
     THE CLIMB's way is HIS RIGGERS. His ladder row: he holds 'the last hoist that lifts' and decides who goes up, and who comes down.
     A boss whose row has 'riggers' keeps a party of his riggers at the foot of his hoist (Battle Brothers: a location SENDS parties
     because it holds). WHILE HE STANDS, the moment the crew is within 'sight' blocks of his hoist the party comes down the street for
     it, a block for every block the crew walks, never past 'leash' from the hoist, painted only where the crew could see it (the map's
     own sight, RUN's mapSees); when it reaches the crew, its card first (ENGAGE or FALL BACK, RUN's one door) and the 'band' on the
     board; beat it and it is down until another comes off the hoist 'back_days' later. Not a wall, not a toll, not a man at a post:
     the danger walks. WHEN HE FALLS his riggers are gone and the people he kept up top come down: 'kept' of them stand at the foot of
     his towers; the crew stepping onto one takes her home: she moves into the place he planted (HOME BASE's one seam, rule 445:
     BohemiaHomeMap.give, kind 'person'), or, with no place planted yet, she waits for it there and planting places her. Kept after a reload. */
  var RFIGHT = null;
  function riggersRow(n) { var r = row(n); return r && r.riggers ? r : null; }
  function riggersDown(k, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[k]); }
  function makeRiggers(r, at, from) {
    var G = r.riggers, V = verbRow('climb'), K = (V && V.verb.tower_districts) || [];
    var home = spots(at, 1, 2, 1, from, 0x1b873593)[0] || { x: at[0], y: at[1] };
    var all = spots(at, Math.max(1, G.near | 0 || 2), Math.max(2, G.far | 0 || 5), 12, from, 0x7feb352d);
    var foot = all.filter(function (q) { return !!nearKind(q.x, q.y, K); }), kept = [];
    (foot.concat(all.filter(function (q) { return foot.indexOf(q) < 0; }))).forEach(function (q) { if (kept.length < (G.kept || []).length && !kept.some(function (p) { return cheb(p.x, p.y, q.x, q.y) < 2; })) kept.push(q); });
    return { at: at.slice(), party: { x: home.x, y: home.y, home: [home.x, home.y], down: null, fights: 0, moved: 0, armed: true },
      kept: kept.map(function (q, i) { var P = G.kept[i]; return { x: q.x, y: q.y, name: P.name, look: P.look || null, asked: null, home: null }; }), fell: null, told: null, made: day(), draft: true };
  }
  function sees(x, y) { try { return typeof mapSees !== 'function' || mapSees(x, y); } catch (e) { return true; } }
  /* WORLD 28 12/6 (VAMILY rule 536(f): 'a boss's men' among every group drawn only inside his sight; records/BOHEMIA_WORLD_TWENTY_EIGHT_
     NOTHING_LIVING_WHERE_HE_CANNOT_SEE_12_6_26.md): his checkpoints' men, his collectors, his wagon and his packs, while he stands, are
     drawn only where the map's one sight says he sees (mapShows); what is left of them once he falls is a thing on the ground, seen once
     found, as before (each asks the page's mapShows where it draws) */
  /* rule 445: a person moving in goes through HOME BASE's one seam (BohemiaHomeMap.give, kind 'person'): before he plants she waits
     there (the phone says so), planting places her; the same id twice is one person */
  function moveIn(r, q, at) {
    var M = root.BohemiaHomeMap; if (!M || !M.give) return null;
    var res = null; try { res = M.give({ id: 'climb:kept:' + q.name, kind: 'person', name: q.name, look: q.look || null, from: r.riggers.from || "THE CLIMB's tower", says: r.riggers.says_home || null }); } catch (e) { res = null; }
    if (!res || !res.ok) return null;
    q.home = day(); q.waiting = !!res.waiting; save();
    LAST.movedIn = (LAST.movedIn || []).concat([{ n: r.n, name: q.name, waiting: !!res.waiting, at: at ? at.slice() : null, t: Date.now() }]).slice(-8); root.__BOSS_MOVED_IN = LAST.movedIn;
    return res;
  }
  function riggersTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.riggers) S.riggers = {};
    DATA.bosses.forEach(function (r) {
      if (!r.riggers || S.riggers[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.riggers[r.n] = makeRiggers(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save();
      LAST.riggers = { n: r.n, kept: S.riggers[r.n].kept.length, at: Date.now() };
    });
    if (RFIGHT && (root.__MEET_FELL_BACK | 0) > RFIGHT.fb) { var Qf = S.riggers[RFIGHT.n]; if (Qf) crewSpent(Qf.party); RFIGHT = null; }   /* FALL BACK: the crew he got away from goes back up the hoist (rule 560(b), 413) */
    var me = here(); if (!me) return;
    if (inTown() || fightUp() || RFIGHT) return;
    try { if (MEET && MEET.up) return; } catch (e) {}
    try { if (root.navigator && root.navigator.webdriver && !root.__BOSSES_TALK) return; } catch (e) {}   /* other lanes' walks never meet his riggers */
    for (var k in S.riggers) {
      var Q = S.riggers[k], r = riggersRow(k); if (!Q || !r || !Q.at) continue;
      var G = r.riggers;
      if (riggersDown(k, Q)) {   /* after: the people he kept, at the foot of his towers */
        try { var hrec = root.BohemiaHomeMap && BohemiaHomeMap.rec && BohemiaHomeMap.rec(); if (hrec && hrec.planted) Q.kept.forEach(function (q) { if (q.waiting && (hrec.residents || []).some(function (p) { return p.name === q.name; })) { q.waiting = false; save(); } }); } catch (e) {}   /* planting placed her */
        Q.kept.forEach(function (q) { if (q.x !== me[0] || q.y !== me[1] || q.asked != null) return;
          q.asked = day(); save();
          var res = moveIn(r, q, me), home = !!(res && !res.waiting), o = { name: q.name, where: whereWord(me[0], me[1]) };
          RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: fill(home ? (G.rise_home || '+1 AT YOUR PLACE') : (G.rise_wait || '{name} WAITS FOR YOUR PLACE'), o).toUpperCase(), col: '#e6c46a' }); tick();
          if (home && G.feed_home) feed(G.feed_home.who, fill(G.feed_home.txt, o), 'mine');
          if (!home && G.say_wait) say(fill(G.say_wait, o));
          LAST.cameDown = (LAST.cameDown || []).concat([{ n: k, name: q.name, home: home, waiting: !!(res && res.waiting), at: me.slice(), t: Date.now() }]).slice(-8); root.__BOSS_CAME_DOWN = LAST.cameDown; });
        continue;
      }
      var P = Q.party;
      if (P.down != null) { if (day() - P.down >= (G.back_days | 0 || 1)) { P.down = null; P.x = P.home[0]; P.y = P.home[1]; P.armed = true; P.crew = (P.crew | 0) + 1; save(); } else continue; }   /* another comes off the hoist: a new crew, its own name in the fight's word */
      var mk = me[0] + ',' + me[1]; if (P.last === mk) continue; var first = P.last == null; P.last = mk; if (first) continue;   /* only on the crew's own steps, never at a load */
      if (P.armed === false && cheb(P.x, P.y, me[0], me[1]) >= 3) P.armed = true;
      if (cheb(Q.at[0], Q.at[1], me[0], me[1]) <= (G.sight | 0 || 6)) {   /* they come for the crew */
        var p = null; try { p = cityRoute(P.x, P.y, me[0], me[1]); } catch (e) { p = null; }
        var nx = p && p.length > 1 ? p[1] : null;
        if (nx && cheb(nx[0], nx[1], Q.at[0], Q.at[1]) <= (G.leash | 0 || 8) && !(nx[0] === me[0] && nx[1] === me[1])) { P.x = nx[0]; P.y = nx[1]; P.moved = (P.moved | 0) + 1; save();
          if (Q.told == null) { Q.told = day(); save(); if (G.say) say(G.say); if (G.feed_seen) feed(G.feed_seen.who, fill(G.feed_seen.txt, { where: whereWord(Q.at[0], Q.at[1]) }), 'world'); } }
      } else if (P.x !== P.home[0] || P.y !== P.home[1]) {   /* out of sight they walk back to the hoist */
        var b = null; try { b = cityRoute(P.x, P.y, P.home[0], P.home[1]); } catch (e) { b = null; } if (b && b.length > 1) { P.x = b[1][0]; P.y = b[1][1]; save(); }
      }
      LAST.party = { n: k, at: [P.x, P.y], moved: P.moved | 0, t: Date.now() }; root.__BOSS_PARTY = LAST.party;
      if (P.armed !== false && cheb(P.x, P.y, me[0], me[1]) <= 1) { P.armed = false; riggersFight(k, r); return; }
    }
  }
  function riggersFight(k, r) {
    var G = r.riggers, band = (G.band || ['brigand_raider', 'brigand_thug']).slice(), at = here();
    var party = { band: band, count: band.length, rolled: true, faction: 'brigands', told: 'people', what: G.crew_word || G.name || 'HIS RIGGERS', days: 1, difficulty: 1 };   /* rule 554 */
    try { party.word = partyWord(band.length); } catch (e) {}
    var pkg = 1; try { if (LOOP.start && LOOP.start.pkg != null) pkg = LOOP.start.pkg; } catch (e) {}
    var msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: G.name || 'HIS RIGGERS', faction: null, draft: true, packageId: pkg, roster: band.map(function () { return { arch: 'human' }; }),
      party: party, street: true, why: 'riggers:' + k + ':' + ((S.riggers[k] && S.riggers[k].party && S.riggers[k].party.crew) | 0), at: { gx: at[0] | 0, gy: at[1] | 0 } };   /* rule 560(b): each crew its own word, so RUN's get-away holds only the crew he escaped */
    RFIGHT = { n: k, fb: root.__MEET_FELL_BACK | 0, t: Date.now() };
    var ok = false; try { ok = (typeof meetWalk === 'function') ? meetWalk(function () { return cityHandOver(msg); }) : cityHandOver(msg); } catch (e) { ok = false; }
    if (!ok) RFIGHT = null;
    LAST.partyFight = { n: k, at: at.slice(), handed: !!ok, t: Date.now() }; root.__BOSS_PARTY_FIGHT = LAST.partyFight;
    return ok;
  }
  /* THE FIGHT WAITS FOR HIM, AND NOTHING CRAWLS AFTER HIM (BOSSES FIVE 12/6, VAMILY rule 560(b) with rule 413; records/BOHEMIA_BOSSES_FIVE_
     NOTHING_DRAGS_HIM_THE_FIGHT_WAITS_12_6_26.md section 6). MEASURED: after a RETREAT or a FALL BACK his riggers re-armed three blocks out
     and walked back onto him; RUN's get-away hold refused their fight each time, so they tailed him for the rest of the game and THE
     CLIMB's hunt never came again. Battle Brothers' camp sends out a new party: the crew he got away from goes back up the hoist with
     its wounded (the same 'down' a beaten crew has, no fight counted), and the next day ('back_days') a new crew comes down and hunts */
  function crewSpent(P) { if (!P) return; P.down = day(); P.ran = (P.ran | 0) + 1; P.armed = false; save(); LAST.crewSpent = { at: [P.x, P.y], day: P.down, ran: P.ran, t: Date.now() }; }
  function riggersEnded(o) {
    var F = RFIGHT; if (!F) return; RFIGHT = null;
    var won = !!(o && (o.victory || o.result === 'win')) && !((o && o.alive) | 0);
    LAST.partyEnd = { n: F.n, won: won, t: Date.now() };
    var Q = S.riggers && S.riggers[F.n]; if (!Q) return;
    if (!won) { crewSpent(Q.party); try { if (typeof render === 'function') render(); } catch (e) {} return; }   /* he ran: they go back up with their wounded */
    Q.party.down = day(); Q.party.fights = (Q.party.fights | 0) + 1; save();
    try { if (typeof render === 'function') render(); } catch (e) {}
  }
  function riggersFell(r, h) {
    var G = r.riggers; if (!G || !S) return null;
    if (!S.riggers) S.riggers = {};
    var Q = S.riggers[r.n]; if (!Q) Q = S.riggers[r.n] = { at: null, party: null, kept: [], fell: null, told: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day();
    var n = Q.kept.length, o = { n: n, kept: n + (n === 1 ? ' person' : ' people'), where: Q.at ? whereWord(Q.at[0], Q.at[1]) : 'that block' };
    o.KEPT = o.kept.toUpperCase();
    if (G.feed && n) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    Q.said = n ? fill(G.card, o) : (G.card_none || null);
    save();
    LAST.riggersFell = { n: r.n, kept: n, said: Q.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-riggers', { detail: { n: r.n, kept: n } })); } catch (e) {}
    return Q;
  }
  function riggersCatchUp() {
    if (!DATA || !S || !S.riggers) return; var h = hs(); if (!h) return;
    for (var k in S.riggers) { var Q = S.riggers[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = riggersRow(k); if (r) riggersFell(r, h); } }
  }
  function riggersKey(r, after) { return (r.riggers.pic || 'riggers') + (after ? '_after' : '_before'); }
  function riggersDraw(gx, ox, oy, beat) {
    if (!S || !S.riggers) return;
    LAST.drew.riggers = []; LAST.drew.kept = [];
    for (var k in S.riggers) {
      var Q = S.riggers[k], r = riggersRow(k); if (!Q || !r || !Q.at) continue;
      var down = riggersDown(k, Q), inBeat = !!(BEAT && BEAT.n === k);
      if (down && Q.party && beatOwed(k)) {   /* the kill's camera, before its tape: his riggers stand at the hoist one last time (the VOTE card's BEFORE) */
        var bo = paint(gx, riggersKey(r, false), Q.party.home[0], Q.party.home[1], ox, oy, beat, 0.95, 0, false); if (bo) LAST.drew.painted++;
      }
      if (!down && Q.party && Q.party.down == null && seen(Q.party.x, Q.party.y) && (typeof mapShows !== 'function' || mapShows('boss_men', Q.party.x, Q.party.y))) {   /* Battle Brothers draws a party only inside your sight */
        var b = paint(gx, riggersKey(r, false), Q.party.x, Q.party.y, ox, oy, beat, 0.95, 0, false);
        if (b) { LAST.drew.riggers.push({ n: k, at: [Q.party.x, Q.party.y], w: b.w }); LAST.drew.painted++; }
      }
      if (down) Q.kept.forEach(function (q, i) {
        if (q.asked != null) return; var vis = seen(q.x, q.y); if (!vis || !(typeof mapShows !== 'function' || mapShows('kept', q.x, q.y))) return;   /* WORLD 28: people, only in sight */
        if (inBeat) { LAST.drew.kept.push({ n: k, i: i, at: [q.x, q.y], key: 'beat' }); return; }
        var b2 = paint(gx, riggersKey(r, true), q.x, q.y, ox, oy, beat, 0.95, 0, false);
        if (b2) { LAST.drew.kept.push({ n: k, i: i, at: [q.x, q.y], key: riggersKey(r, true), w: b2.w }); LAST.drew.painted++; }
      });
    }
  }
  function riggersBeat(x, ox, oy, beat, u, alpha) {   /* the moment he falls: the people he kept come down where they stand, on the tape */
    var Q = S && S.riggers && BEAT && S.riggers[BEAT.n], r = BEAT && riggersRow(BEAT.n); if (!Q || !r) return 0;
    var c = 0;
    Q.kept.forEach(function (q) { var bb = rectOf(riggersKey(r, true), q.x, q.y, ox, oy, 0.95, 0); if (!bb) return; wipe(x, null, riggersKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }

  /* ---------- (15) HIS GATES (BOSSES 11/11, the coordinator's round 'the next three from the ladder', rule 441; ask lines 167, 522;
     records/BOHEMIA_BOSSES_SEVEN_TO_NINE_11_11_26.md). THE LOCKSMITH, the ladder's 7th (every lock still working). WHILE HE STANDS his
     keymen hang chain-link gates across the streets round his shop and CHAIN THEM AT DARK: by day they stand open, at night every one is
     shut and the map's own walk goes the long way round (a curfew: the clock decides the roads). Each gate is a street block that runs one
     way, whose shutting makes the walk round it at least 'min_detour' blocks longer; NONE EVER CUTS A WAY: with every gate shut, the crew
     still reaches his shop and every town it could reach, and the block the crew stands on is never shut under it. Not a wall that stays
     (THE POT), not a toll (THE TAP), not the dark (THE BURN): the night decides where you can go. WHEN HE FALLS the chains are cut, the
     gates lie in the street and the roads stay open all night. Kept after a reload; WORLD TWO's fallen flag is the truth. */
  var LOCK = null, LOCK_N = 0, LOCK_OFF = false, LOCK_DIRTY = true, LOCK_TRY = null, LOCK_NIGHT = false, CURFEW_LAST = null;
  function curfewRow(n) { var r = row(n); return r && r.curfew ? r : null; }
  function curfewDown(k, C) { var h = hs(); return C.fell != null || !!(h && h.boss.fallen[k]); }
  function lockGrid() {
    LOCK_DIRTY = false; var n = N(); LOCK = null; LOCK_N = n;
    if (!S || !S.curfew || !n || bench()) return;
    var a = null;
    for (var k in S.curfew) { var C = S.curfew[k]; if (!C || curfewDown(k, C)) continue;
      (C.gates || []).forEach(function (b) { if (b.x >= 0 && b.y >= 0 && b.x < n && b.y < n) { a = a || new Uint8Array(n * n); a[b.y * n + b.x] = 1; } }); }
    LOCK = a;
  }
  /* shut right now at (x, y): his gate, at night, while he stands; never the block the crew stands on */
  function lockAt(x, y) {
    if (LOCK_TRY && LOCK_TRY[0] === x && LOCK_TRY[1] === y) return true;
    if (LOCK_OFF || !LOCK || x < 0 || y < 0 || x >= LOCK_N || y >= LOCK_N || LOCK[y * LOCK_N + x] !== 1) return false;
    if (!LOCK_NIGHT && !night()) return false;
    var me = here(); return !(me && me[0] === x && me[1] === y);
  }
  function gateAt(x, y) { if (!S || !S.curfew) return null; for (var k in S.curfew) { var C = S.curfew[k]; if (!C || !C.gates) continue; for (var i = 0; i < C.gates.length; i++) if (C.gates[i].x === x && C.gates[i].y === y) return { n: k, i: i, down: curfewDown(k, C) }; } return null; }
  function makeCurfew(r, at, from) {
    var G = r.curfew, n = N(); if (!n) return null;
    var near = Math.max(1, G.near | 0 || 2), far = Math.max(near + 1, G.far | 0 || 7), want = Math.max(1, G.gates | 0 || 4), minD = Math.max(2, G.min_detour | 0 || 4);
    var rng = (function (s) { s = s >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; })((S.seed ^ (at[0] * 2654435761) ^ (at[1] * 40503) ^ 0x10c45) >>> 0);
    var route = function (a, b) { try { return cityRoute(a[0], a[1], b[0], b[1]); } catch (e) { return null; } };
    var c = [];
    for (var dy = -far; dy <= far; dy++) for (var dx = -far; dx <= far; dx++) {
      var d = Math.max(Math.abs(dx), Math.abs(dy)); if (d < near || d > far) continue;
      var x = at[0] + dx, y = at[1] + dy; if (x < 1 || y < 1 || x >= n - 1 || y >= n - 1) continue;
      if (!walk(x, y) || nearTown(x, y, 2) || shutAt(x, y) || onPipe(x, y) || machineAt(x, y)) continue;
      if (from && cheb(x, y, from[0], from[1]) <= 1) continue;
      var ew = walk(x - 1, y) && walk(x + 1, y), ns = walk(x, y - 1) && walk(x, y + 1);
      if (ew === ns) continue;   /* a street that runs one way through it: never a crossing, never a dead end */
      c.push({ x: x, y: y, along: ew ? 'x' : 'y', k: rng() });
    }
    c.sort(function (a, b) { return a.k - b.k; }); c = c.slice(0, 60);
    var scored = [];
    LOCK_OFF = true;
    try {
      c.forEach(function (b) {
        var a1 = b.along === 'x' ? [b.x - 1, b.y] : [b.x, b.y - 1], a2 = b.along === 'x' ? [b.x + 1, b.y] : [b.x, b.y + 1];
        LOCK_TRY = [b.x, b.y]; var p = route(a1, a2); LOCK_TRY = null;
        if (!p) return;   /* shutting it would cut a way: never his */
        var dt = (p.length - 1) - 2; if (dt >= minD) scored.push({ x: b.x, y: b.y, along: b.along, detour: dt });
      });
    } finally { LOCK_TRY = null; LOCK_OFF = false; }
    scored.sort(function (a, b) { return b.detour - a.detour; });
    /* NO POCKETS (measured 11/11 on the demo upright: two gates on one street 3 apart shut the two blocks between them off at night, so a
       crew standing there was locked in till morning): with the gates shut, every block near his shop the crew could reach by day is
       still reached by night, gates aside (a walk on the map's own walk, four ways, in a box round his door) */
    var B = far + 6, W = 2 * B + 1, x0 = at[0] - B, y0 = at[1] - B;
    var reach = function (shut) { var sn = new Uint8Array(W * W), q = [[at[0], at[1]]], k0 = (at[1] - y0) * W + (at[0] - x0); sn[k0] = 1;
      for (var qi = 0; qi < q.length; qi++) { var c0 = q[qi]; for (var d4 = 0; d4 < 4; d4++) { var nx = c0[0] + (d4 === 0 ? 1 : d4 === 1 ? -1 : 0), ny = c0[1] + (d4 === 2 ? 1 : d4 === 3 ? -1 : 0);
        if (nx < x0 || ny < y0 || nx >= x0 + W || ny >= y0 + W) continue; var kk = (ny - y0) * W + (nx - x0); if (sn[kk] || shut[nx + ',' + ny] || !walk(nx, ny)) continue; sn[kk] = 1; q.push([nx, ny]); } }
      return sn; };
    var gates = [], base = null;
    LOCK_OFF = true;
    try {
      base = reach({});
      for (var i = 0; i < scored.length && gates.length < want; i++) { var p = scored[i]; if (gates.some(function (q) { return cheb(q.x, q.y, p.x, p.y) < 3; })) continue;
        var shut = {}; gates.concat([p]).forEach(function (q) { shut[q.x + ',' + q.y] = 1; });
        var got = reach(shut), pocket = false;
        for (var kk = 0; kk < W * W && !pocket; kk++) if (base[kk] && !got[kk] && !shut[(x0 + kk % W) + ',' + (y0 + ((kk / W) | 0))]) pocket = true;
        if (!pocket) gates.push(p); }
    } finally { LOCK_OFF = false; }
    /* never a set that cuts a way, all shut at once: from where the crew stands to his shop and to every town it reaches */
    var me = here() || from || at, bs = bases(), towns = [];
    for (var tn in bs) { var tb = bs[tn]; if (!tb) continue; var td = null; try { td = townDoor(tb.x | 0, tb.y | 0); } catch (e) {} if (td && route(me, td)) towns.push(td); }
    var ok = function () { var was = LOCK, wn = LOCK_N; LOCK = new Uint8Array(n * n); LOCK_N = n; gates.forEach(function (b) { LOCK[b.y * n + b.x] = 1; }); LOCK_NIGHT = true;
      var good = false; try { good = !!route(me, at) && (!from || !!route(from, at)) && towns.every(function (t) { return !!route(me, t); }); } finally { LOCK_NIGHT = false; LOCK = was; LOCK_N = wn; } return good; };
    var tries = 0; while (gates.length && !ok() && tries++ < 12) gates.pop();
    if (gates.length && !ok()) gates = [];
    LOCK_DIRTY = true;
    return { at: at.slice(), from: from ? from.slice() : null, gates: gates.map(function (b) { return { x: b.x, y: b.y, along: b.along, detour: b.detour }; }), fell: null, told: null, made: day(), draft: true };
  }
  function curfewTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.curfew) S.curfew = {};
    DATA.bosses.forEach(function (r) {
      if (!r.curfew || S.curfew[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.curfew[r.n] = makeCurfew(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save();
      LAST.curfew = { n: r.n, gates: S.curfew[r.n].gates.length, at: Date.now() };
    });
    if (LOCK_DIRTY) lockGrid();
    /* the first night the crew comes up on one of his gates chained, one of yours says it and she posts it (once) */
    var me = here(); if (!me) return;
    var k = me[0] + ',' + me[1] + (night() ? 'n' : 'd'); if (CURFEW_LAST === null) { CURFEW_LAST = k; return; } if (k === CURFEW_LAST) return; CURFEW_LAST = k;
    if (!night() || inTown() || fightUp()) return;
    for (var n in S.curfew) { var C = S.curfew[n], r = curfewRow(n); if (!C || !r || C.told != null || curfewDown(n, C)) continue;
      var g = C.gates.filter(function (q) { return cheb(q.x, q.y, me[0], me[1]) <= 2; })[0]; if (!g) continue;
      C.told = day(); save();
      if (r.curfew.say) say(r.curfew.say);
      if (r.curfew.feed_shut) feed(r.curfew.feed_shut.who, fill(r.curfew.feed_shut.txt, { where: whereWord(g.x, g.y) }), 'world');
      RISES.push({ x: g.x, y: g.y, t0: performance.now(), txt: r.curfew.rise || 'CHAINED TILL MORNING', col: '#e6dcc4' }); tick();
      LAST.curfewTold = { n: n, at: me.slice(), gate: [g.x, g.y], t: Date.now() }; root.__BOSS_CURFEW_TOLD = LAST.curfewTold;
    }
  }
  function curfewFell(r, h) {
    var G = r.curfew; if (!G || !S) return null;
    if (!S.curfew) S.curfew = {};
    var C = S.curfew[r.n]; if (!C) C = S.curfew[r.n] = { at: null, from: null, gates: [], fell: null, told: null, made: day(), draft: true };
    if (C.fell != null) return C;
    C.fell = day();
    var n = C.gates.length, o = { n: n, gates: n + (n === 1 ? ' gate' : ' gates'), where: C.at ? whereWord(C.at[0], C.at[1]) : 'that block' };
    o.GATES = o.gates.toUpperCase();
    if (G.feed && n) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    C.said = n ? fill(G.card, o) : (G.card_none || null);
    save(); LOCK_DIRTY = true; lockGrid();
    LAST.curfewFell = { n: r.n, gates: n, said: C.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-curfew', { detail: { n: r.n, gates: n } })); } catch (e) {}
    return C;
  }
  function curfewCatchUp() {
    if (!DATA || !S || !S.curfew) return; var h = hs(); if (!h) return;
    for (var k in S.curfew) { var C = S.curfew[k]; if (C && C.fell == null && h.boss.fallen[k]) { var r = curfewRow(k); if (r) curfewFell(r, h); } }
  }
  function gateKey(r, down, nt) { return (r.curfew.pic || 'curfew') + (down ? '_after' : nt ? '_night' : '_day'); }
  function curfewDraw(gx, ox, oy, beat) {
    if (!S || !S.curfew) return;
    var h = hs(), nt = night(); LAST.drew.gates = [];
    for (var k in S.curfew) {
      var C = S.curfew[k], r = curfewRow(k); if (!C || !r) continue;
      var down = curfewDown(k, C) && !beatOwed(k), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      C.gates.forEach(function (q, i) {
        var vis = seen(q.x, q.y); if (!vis && !known) return;
        if (inBeat && curfewDown(k, C)) { LAST.drew.gates.push({ n: k, i: i, at: [q.x, q.y], key: 'beat', down: true }); return; }
        var key = gateKey(r, down, nt), b = paint(gx, key, q.x, q.y, ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.gates.push({ n: k, i: i, at: [q.x, q.y], key: key, down: down, dark: !vis }); LAST.drew.painted++; }
      });
    }
  }
  function curfewBeat(x, ox, oy, beat, u, alpha) {
    var C = S && S.curfew && BEAT && S.curfew[BEAT.n], r = BEAT && curfewRow(BEAT.n); if (!C || !r) return 0;
    var c = 0, nt = night();
    C.gates.forEach(function (q) { var bb = rectOf(gateKey(r, true), q.x, q.y, ox, oy, 0.95, 0); if (!bb) return; wipe(x, gateKey(r, false, nt), gateKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }
  /* (PICK) a door is picked once: the block beside it is marked, and so is every block beside the same locked block */
  function doorOf(x, y) { var V = verbRow('pick'); if (!V) return null; var K = V.verb.lock_districts || [];
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) { var d = dist(x + a, y + b); if (d && K.indexOf(d) >= 0) return [x + a, y + b]; } return null; }
  function picked(x, y) { if (!S) return false; var t = doorOf(x, y); return S.marks.some(function (m) { return m.k === 'pick' && ((m.x === x && m.y === y) || (t && m.tx === t[0] && m.ty === t[1])); }); }

  /* ---------- (16) HIS MINES (BOSSES 11/11, the coordinator's round 'the next three from the ladder', rule 441; ask lines 167, 522;
     records/BOHEMIA_BOSSES_SEVEN_TO_NINE_11_11_26.md). THE CHARGE, the ladder's 8th (who still has anything that goes off). WHILE HE STANDS
     his powder men have buried can charges in the streets on the ways into his yard ('count' of them, 'near'..'far' blocks out, the
     sign's way in first). BY DAY THE DUG DIRT SHOWS: a mine the crew can see (the map's own sight, in daylight) is spotted for good, drawn
     with a stake and a rag, and the map's own walk goes round it (never where that would cut the crew off from him). AT NIGHT NOBODY SEES
     DUG DIRT: walk onto one you never spotted and it goes off: the walk stops, one of your men (never the main man) takes the can's nails in
     the legs (the injuries table's own wound, its days, its blood: BohemiaCondition), and the block is a hole. Not a wall, not a toll,
     not the dark, not a hunt: the street itself is the danger and daylight is how you read it (Battle Brothers: scouting decides the
     road). WHEN HE FALLS his men dig every one up (the cans lie by their holes, nothing goes off again). Kept after a reload. */
  var MINE_SEEN = null, MINE_PATH = null, MINE_I = 0, MINE_N = 0, MINE_GRID = null, MINE_DIRTY = true;
  function minesRow(n) { var r = row(n); return r && r.mines ? r : null; }
  function minesDown(k, M) { var h = hs(); return M.fell != null || !!(h && h.boss.fallen[k]); }
  function makeMines(r, at, from) {
    var G = r.mines, cnt = Math.max(1, G.count | 0 || 5), near = Math.max(1, G.near | 0 || 2), far = Math.max(near + 1, G.far | 0 || 5);
    var list = [], ok = function (x, y) { return walk(x, y) && !nearTown(x, y, 2) && !shutAt(x, y) && !onPipe(x, y) && !machineAt(x, y) && !gateAt(x, y) && !(from && cheb(x, y, from[0], from[1]) <= 1) && !list.some(function (q) { return cheb(q.x, q.y, x, y) < 2; }); };
    var p = null; try { p = from ? cityRoute(from[0], from[1], at[0], at[1]) : null; } catch (e) { p = null; }
    (p || []).forEach(function (q) { var d = cheb(q[0], q[1], at[0], at[1]); if (d >= near && d <= far && list.length < Math.ceil(cnt / 2) && ok(q[0], q[1])) list.push({ x: q[0], y: q[1] }); });   /* the sign's way in first */
    spots(at, near, far, cnt * 3, from, 0x3c6ef372).forEach(function (q) { if (list.length < cnt && ok(q.x, q.y)) list.push({ x: q.x, y: q.y }); });
    return { at: at.slice(), from: from ? from.slice() : null, mines: list.map(function (q) { return { x: q.x, y: q.y, seen: null, went: null, open: false }; }), fell: null, told: null, made: day(), draft: true };
  }
  function mineGrid() {
    MINE_DIRTY = false; var n = N(); MINE_GRID = null; MINE_N = n; if (!S || !S.mines || !n || bench()) return;
    for (var k in S.mines) { var M = S.mines[k]; if (!M || minesDown(k, M)) continue;
      M.mines.forEach(function (m) { if (m.seen != null && m.went == null && !m.open && m.x >= 0 && m.y >= 0 && m.x < n && m.y < n) { MINE_GRID = MINE_GRID || new Uint8Array(n * n); MINE_GRID[m.y * n + m.x] = 1; } }); }
  }
  /* a mine the crew spotted: the walk goes round it (never the block the crew stands on) */
  function mineShut(x, y) { if (!MINE_GRID || x < 0 || y < 0 || x >= MINE_N || y >= MINE_N || MINE_GRID[y * MINE_N + x] !== 1) return false; var me = here(); return !(me && me[0] === x && me[1] === y); }
  function liveMine(x, y) { if (!S || !S.mines) return null; for (var k in S.mines) { var M = S.mines[k]; if (!M || minesDown(k, M)) continue;
      for (var i = 0; i < M.mines.length; i++) { var m = M.mines[i]; if (m.x === x && m.y === y && m.went == null) return { n: k, M: M, m: m }; } } return null; }
  /* the man who stepped on it: one of yours, never the main man, the one with the most blood left (he was in front) */
  function hurtOne(G) {
    var C = root.BohemiaCondition; if (!C || !C.get || !C.KEY) return null;
    var s = C.get(), best = null, bk = null;
    for (var k in s.men) { var m = s.men[k]; if (!m || m.main || m.dead || !(m.hpMax > 0)) continue; var left = m.hpMax - (m.lostHp || 0); if (left <= 1) continue; if (!best || left > best.hpMax - (best.lostHp || 0)) { best = m; bk = k; } }
    if (!best) {   /* nobody on the books yet (no fight since the game began): the man who walks with you, at a fresh man's blood */
      var w = mate(); if (!w || w.name === 'ONE OF YOURS') return null; bk = C.canon ? C.canon(w.name) : String(w.name).toUpperCase(); if (!bk || bk === 'YOU') return null;
      best = s.men[bk] = s.men[bk] || { hpMax: +G.hp || 60, lostHp: 0, shown: w.name };
    }
    var days = +G.days || 4, blood = +G.blood || 20;
    best.lostHp = Math.min(best.hpMax - 1, (best.lostHp || 0) + blood);
    if (!best.wound || !(best.wound.left > days)) best.wound = { mark: G.wound || 'pierced_leg_muscles', left: days, of: days, day: day() };
    try { root.localStorage.setItem(C.KEY, JSON.stringify(s)); } catch (e) {}
    try { root.dispatchEvent(new CustomEvent('bohemia:condition', { detail: { mine: true } })); } catch (e) {}
    return { name: best.shown || bk, key: bk, blood: blood, days: days, mark: best.wound.mark };
  }
  function minesTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.mines) S.mines = {};
    DATA.bosses.forEach(function (r) {
      if (!r.mines || S.mines[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.mines[r.n] = makeMines(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save(); MINE_DIRTY = true;
      LAST.mines = { n: r.n, mines: S.mines[r.n].mines.length, at: Date.now() };
    });
    if (MINE_DIRTY) mineGrid();
    if (inTown() || fightUp()) return;
    var me = here(); if (!me) return;
    var nt = night();
    /* by day, the dug dirt the crew can see is spotted for good (the walk goes round it, never where that cuts it off from him) */
    if (!nt) for (var k in S.mines) { var M = S.mines[k], r = minesRow(k); if (!M || !r || minesDown(k, M)) continue;
      M.mines.forEach(function (m) {
        if (m.seen != null || m.went != null || !sees(m.x, m.y) || cheb(m.x, m.y, me[0], me[1]) > (r.mines.spot || 3)) return;
        m.seen = day(); MINE_DIRTY = true; mineGrid();
        var f = h.boss.found[k] || (h.boss.sign && h.boss.sign.n === k ? h.boss.sign.boss : null), p = null;
        try { p = f ? cityRoute(me[0], me[1], f.x, f.y) : null; } catch (e) { p = null; }
        if (f && !p) { m.open = true; MINE_DIRTY = true; mineGrid(); }   /* it sits on the only way: the crew steps round it on the block */
        save();
        RISES.push({ x: m.x, y: m.y, t0: performance.now(), txt: r.mines.rise_seen || 'HIS MINE', col: '#e6dcc4' }); tick();
        if (M.told == null) { M.told = day(); if (r.mines.say_seen) say(r.mines.say_seen); if (r.mines.feed_seen) feed(r.mines.feed_seen.who, fill(r.mines.feed_seen.txt, { where: whereWord(m.x, m.y) }), 'world'); }
        LAST.mineSeen = { n: k, at: [m.x, m.y], open: m.open, t: Date.now() }; root.__BOSS_MINE_SEEN = LAST.mineSeen;
        try { if (TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length && TRAVEL.path.slice(TRAVEL.i).some(function (q) { return q[0] === m.x && q[1] === m.y; }) && !m.open) { var to = TRAVEL.to || TRAVEL.path[TRAVEL.path.length - 1]; travelStop(); travelTo(0, 0, to); try { travelGoes(); } catch (e2) {} } } catch (e) {}   /* the walk goes round it from here */
      }); }
    /* every block the walk crossed since the last look (a fast walk can cross two between frames) */
    var crossed = [me];
    try { if (TRAVEL && TRAVEL.path) { if (MINE_PATH === TRAVEL.path) for (var j = Math.max(0, MINE_I); j <= Math.min(TRAVEL.i, TRAVEL.path.length - 1); j++) crossed.push(TRAVEL.path[j]); MINE_PATH = TRAVEL.path; MINE_I = TRAVEL.i; } } catch (e) {}
    for (var c = 0; c < crossed.length; c++) {
      var L = liveMine(crossed[c][0], crossed[c][1]); if (!L) continue;
      var m = L.m, r = minesRow(L.n); if (!r || m.seen != null) continue;
      if (!nt) { m.seen = day(); MINE_DIRTY = true; save(); continue; }   /* by day you see it before your foot does */
      m.went = day(); MINE_DIRTY = true; mineGrid();
      try { travelStop(); } catch (e) {}
      var hurt = hurtOne(r.mines), o = { name: hurt ? hurt.name : 'one of us', NAME: (hurt ? hurt.name : 'ONE OF US').toUpperCase(), days: hurt ? hurt.days : (r.mines.days || 4), where: whereWord(m.x, m.y) };
      save();
      if (r.mines.say_bang) say(fill(r.mines.say_bang, o));
      if (r.mines.feed_bang) feed(r.mines.feed_bang.who, fill(r.mines.feed_bang.txt, o), 'world');
      RISES.push({ x: m.x, y: m.y, t0: performance.now(), txt: fill(r.mines.rise_bang || 'BANG', o), col: '#e0705a' }); tick();
      try { if (root.parent && root.parent !== root) root.parent.postMessage({ type: 'BOHEMIA_SFX', ev: 'boss_found' }, '*'); } catch (e) {}
      LAST.mineWent = { n: L.n, at: [m.x, m.y], hurt: hurt, t: Date.now() }; root.__BOSS_MINE_WENT = LAST.mineWent;
      break;
    }
  }
  function minesFell(r, h) {
    var G = r.mines; if (!G || !S) return null;
    if (!S.mines) S.mines = {};
    var M = S.mines[r.n]; if (!M) M = S.mines[r.n] = { at: null, from: null, mines: [], fell: null, told: null, made: day(), draft: true };
    if (M.fell != null) return M;
    M.fell = day();
    var n = M.mines.filter(function (m) { return m.went == null; }).length, o = { n: n, mines: n + (n === 1 ? ' mine' : ' mines'), where: M.at ? whereWord(M.at[0], M.at[1]) : 'that block' };
    o.MINES = o.mines.toUpperCase();
    if (G.feed && n) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    M.said = n ? fill(G.card, o) : (G.card_none || null);
    save(); MINE_DIRTY = true; mineGrid();
    LAST.minesFell = { n: r.n, dug: n, said: M.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-mines', { detail: { n: r.n, dug: n } })); } catch (e) {}
    return M;
  }
  function minesCatchUp() {
    if (!DATA || !S || !S.mines) return; var h = hs(); if (!h) return;
    for (var k in S.mines) { var M = S.mines[k]; if (M && M.fell == null && h.boss.fallen[k]) { var r = minesRow(k); if (r) minesFell(r, h); } }
  }
  function mineKey(r, after) { return (r.mines.pic || 'mine') + (after ? '_after' : '_before'); }
  function minesDraw(gx, ox, oy, beat) {
    if (!S || !S.mines) return;
    var h = hs(); LAST.drew.mines = [];
    for (var k in S.mines) {
      var M = S.mines[k], r = minesRow(k); if (!M || !r) continue;
      var fell = minesDown(k, M), down = fell && !beatOwed(k), inBeat = !!(BEAT && BEAT.n === k);
      M.mines.forEach(function (m, i) {
        var vis = seen(m.x, m.y);
        if (!fell && m.went == null && m.seen == null) return;   /* a mine nobody spotted is not on the map: that is the danger */
        if (fell && !vis && m.seen == null && m.went == null) return;
        if (inBeat && fell) { LAST.drew.mines.push({ n: k, i: i, at: [m.x, m.y], key: 'beat' }); return; }
        var key = mineKey(r, down || m.went != null), b = paint(gx, key, m.x, m.y, ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.mines.push({ n: k, i: i, at: [m.x, m.y], key: key, went: m.went != null }); LAST.drew.painted++; }
      });
    }
  }
  function minesBeat(x, ox, oy, beat, u, alpha) {
    var M = S && S.mines && BEAT && S.mines[BEAT.n], r = BEAT && minesRow(BEAT.n); if (!M || !r) return 0;
    var c = 0;
    M.mines.forEach(function (m) { if (m.went != null) return; var bb = rectOf(mineKey(r, true), m.x, m.y, ox, oy, 0.95, 0); if (!bb) return; wipe(x, m.seen != null ? mineKey(r, false) : null, mineKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }
  /* (BLOW) a hole for good: a wall block between where he stands and a street on its far side, never a town's, never water, the
     freeway or a mountain, only where the walk through it is at least 'min_saved' blocks shorter than the way round */
  var BLOWN = null, WALL_CACHE = { k: null, v: null };
  function blownAt(x, y) { if (!S || !S.blown || !S.blown.length) return false; if (!BLOWN || BLOWN._s !== S || BLOWN._n !== S.blown.length) { BLOWN = { _s: S, _n: S.blown.length }; S.blown.forEach(function (b) { BLOWN[b.y * 4096 + b.x] = 1; }); } return !!BLOWN[y * 4096 + x]; }
  function rawWalk(x, y) { try { return RAW_WALK ? !!RAW_WALK(x, y) : walk(x, y); } catch (e) { return false; } }
  function wallBeside(x, y) {
    var V = verbRow('blow'), n = N(); if (!V || !n) return null;
    var key = x + ',' + y + ',' + ((S && S.blown) || []).length + ',' + day(); if (WALL_CACHE.k === key) return WALL_CACHE.v;
    var best = null, minS = (V.verb.min_saved | 0) || 3;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var wx = x + d[0], wy = y + d[1], fx = x + 2 * d[0], fy = y + 2 * d[1];
      if (wx < 1 || wy < 1 || wx >= n - 1 || wy >= n - 1 || rawWalk(wx, wy) || blownAt(wx, wy) || !walk(fx, fy) || nearTown(wx, wy, 2)) return;
      var dk = dist(wx, wy); if (!dk || /lake|water|reservoir|basin|freeway|interchange|exits|mountain|dam/.test(dk)) return;
      var p = null; try { p = cityRoute(x, y, fx, fy); } catch (e) { p = null; }
      var saved = (p ? p.length - 1 : 60) - 2; if (saved < minS) return;
      if (!best || saved > best.saved) best = { x: wx, y: wy, saved: saved, far: [fx, fy] };
    });
    WALL_CACHE = { k: key, v: best }; return best;
  }

  /* ---------- (17) HIS NAILS (BOSSES 11/11, the coordinator's round 'the next three from the ladder', rule 441; ask lines 167, 522;
     records/BOHEMIA_BOSSES_SEVEN_TO_NINE_11_11_26.md). THE MACHINIST, the ladder's 9th (the pipe, the cap and the nail). WHILE HE STANDS
     his men throw nails and welded caltrops over the streets round his pipe shop ('count' street blocks within 'radius', the sign's way
     in first): every one costs the walk 'slow' times its minutes (tyres, feet, the cart's wheels; the map's own minutes,
     cityStepMins wrapped), so the map's own walk by minutes goes round them where it can and the clock runs when it cannot. Not a wall,
     not a toll, not the dark, not a hunt, not a mine: TIME is what he takes. WHEN HE FALLS his men sweep them up and the same streets are
     his carts' road, swept and graded: 'fast' times the minutes, faster than plain ground for good (Battle Brothers: a road is faster
     than the land round it), and WORLD TWO opens THE PIPE SHOP. Kept after a reload; WORLD TWO's fallen flag is the truth. */
  var NAIL = null, NAIL_N = 0, NAIL_DIRTY = true, NAIL_SLOW = 3, NAIL_FAST = 0.6, RAW_STEP = null;
  function nailsRow(n) { var r = row(n); return r && r.nails ? r : null; }
  function nailsDown(k, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[k]); }
  function makeNails(r, at, from) {
    var G = r.nails, R = Math.max(2, G.radius | 0 || 4), cnt = Math.max(1, G.count | 0 || 14), list = [], key = {};
    var ok = function (x, y) { return !key[x + ',' + y] && walk(x, y) && !nearTown(x, y, 2) && !shutAt(x, y) && !onPipe(x, y) && !machineAt(x, y) && !gateAt(x, y) && !liveMine(x, y) && cheb(x, y, at[0], at[1]) >= 1; };
    var add = function (x, y) { if (list.length < cnt && ok(x, y)) { key[x + ',' + y] = 1; list.push({ x: x, y: y }); } };
    var p = null; try { p = from ? cityRoute(from[0], from[1], at[0], at[1]) : null; } catch (e) { p = null; }
    (p || []).forEach(function (q) { if (cheb(q[0], q[1], at[0], at[1]) <= R) add(q[0], q[1]); });   /* the sign's way in first: his road */
    var ring = []; for (var dy = -R; dy <= R; dy++) for (var dx = -R; dx <= R; dx++) ring.push([at[0] + dx, at[1] + dy, Math.max(Math.abs(dx), Math.abs(dy))]);
    ring.sort(function (a, b) { return a[2] - b[2] || a[1] - b[1] || a[0] - b[0]; }).forEach(function (q) { add(q[0], q[1]); });
    return { at: at.slice(), from: from ? from.slice() : null, blocks: list, fell: null, told: null, made: day(), draft: true };
  }
  function nailGrid() {
    NAIL_DIRTY = false; var n = N(); NAIL = null; NAIL_N = n; if (!S || !S.nails || !n || bench()) return;
    for (var k in S.nails) { var Q = S.nails[k], r = nailsRow(k); if (!Q || !Q.blocks) continue; var v = nailsDown(k, Q) ? 2 : 1;
      if (r) { NAIL_SLOW = +r.nails.slow || 3; NAIL_FAST = +r.nails.fast || 0.6; }
      Q.blocks.forEach(function (b) { if (b.x >= 0 && b.y >= 0 && b.x < n && b.y < n) { NAIL = NAIL || new Uint8Array(n * n); NAIL[b.y * n + b.x] = v; } }); }
  }
  function nailAt(x, y) { return (NAIL && x >= 0 && y >= 0 && x < NAIL_N && y < NAIL_N) ? NAIL[y * NAIL_N + x] : 0; }
  function nailsTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.nails) S.nails = {};
    DATA.bosses.forEach(function (r) {
      if (!r.nails || S.nails[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.nails[r.n] = makeNails(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save(); NAIL_DIRTY = true;
      LAST.nails = { n: r.n, blocks: S.nails[r.n].blocks.length, at: Date.now() };
    });
    if (NAIL_DIRTY) nailGrid();
    /* the first time the crew walks onto his nails, one of yours says it and the radio posts it (once) */
    var me = here(); if (!me || inTown() || fightUp() || nailAt(me[0], me[1]) !== 1) return;
    for (var n in S.nails) { var Q = S.nails[n], r = nailsRow(n); if (!Q || !r || Q.told != null || nailsDown(n, Q)) continue;
      if (!Q.blocks.some(function (b) { return b.x === me[0] && b.y === me[1]; })) continue;
      Q.told = day(); save();
      if (r.nails.say) say(r.nails.say);
      if (r.nails.feed_slow) feed(r.nails.feed_slow.who, fill(r.nails.feed_slow.txt, { where: whereWord(me[0], me[1]) }), 'world');
      RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: fill(r.nails.rise || 'NAILS: {slow} TIMES SLOWER', { slow: NAIL_SLOW }), col: '#e6dcc4' }); tick();
      LAST.nailsTold = { n: n, at: me.slice(), t: Date.now() }; root.__BOSS_NAILS_TOLD = LAST.nailsTold;
    }
  }
  function nailsFell(r, h) {
    var G = r.nails; if (!G || !S) return null;
    if (!S.nails) S.nails = {};
    var Q = S.nails[r.n]; if (!Q) Q = S.nails[r.n] = { at: null, from: null, blocks: [], fell: null, told: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day();
    var n = Q.blocks.length, o = { n: n, blocks: n + (n === 1 ? ' block' : ' blocks'), where: Q.at ? whereWord(Q.at[0], Q.at[1]) : 'that block', fast: Math.round((1 - (+G.fast || 0.6)) * 100) };
    o.BLOCKS = o.blocks.toUpperCase();
    if (G.feed && n) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    Q.said = n ? fill(G.card, o) : (G.card_none || null);
    save(); NAIL_DIRTY = true; nailGrid();
    LAST.nailsFell = { n: r.n, blocks: n, said: Q.said, at: Date.now() };
    try { root.dispatchEvent(new CustomEvent('bohemia:boss-nails', { detail: { n: r.n, blocks: n } })); } catch (e) {}
    return Q;
  }
  function nailsCatchUp() {
    if (!DATA || !S || !S.nails) return; var h = hs(); if (!h) return;
    for (var k in S.nails) { var Q = S.nails[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = nailsRow(k); if (r) nailsFell(r, h); } }
  }
  function nailKey(r, after) { return (r.nails.pic || 'nails') + (after ? '_after' : '_before'); }
  function nailsDraw(gx, ox, oy, beat) {
    if (!S || !S.nails) return;
    var h = hs(); LAST.drew.nails = [];
    for (var k in S.nails) {
      var Q = S.nails[k], r = nailsRow(k); if (!Q || !r) continue;
      var fell = nailsDown(k, Q), down = fell && !beatOwed(k), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      Q.blocks.forEach(function (q, i) {
        var vis = seen(q.x, q.y); if (!vis && !known) return;
        if (inBeat && fell) { LAST.drew.nails.push({ n: k, i: i, at: [q.x, q.y], key: 'beat' }); return; }
        var key = nailKey(r, down), b = paint(gx, key, q.x, q.y, ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.nails.push({ n: k, i: i, at: [q.x, q.y], key: key }); LAST.drew.painted++; }
      });
    }
  }
  function nailsBeat(x, ox, oy, beat, u, alpha) {
    var Q = S && S.nails && BEAT && S.nails[BEAT.n], r = BEAT && nailsRow(BEAT.n); if (!Q || !r) return 0;
    var c = 0;
    Q.blocks.forEach(function (q) { var bb = rectOf(nailKey(r, true), q.x, q.y, ox, oy, 0.95, 0); if (!bb) return; wipe(x, nailKey(r, false), nailKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }
  /* (WELD) a pipe gun into the company's bag, once a day, next to scrap (an industrial block, a storage yard, a boneyard, a dump) */
  /* (FIX) the man hurting worst (the fresh wound with the most days left, never the main man's own call): his wound is closed */
  function worstWound() { var C = root.BohemiaCondition; if (!C || !C.get) return null; var s = C.get(), best = null, bk = null;
    for (var k in s.men) { var m = s.men[k]; if (!m || !m.wound || !(m.wound.left > 0)) continue; if (!best || m.wound.left > best.wound.left) { best = m; bk = k; } } return best ? { m: best, k: bk, s: s } : null; }
  function fixTooth() { var C = root.BohemiaCondition; if (!C || !C.cure) return { name: null };   /* CAMP EIGHT: through the one door */
    var r = C.cure({ worst: true }); return { name: r.name, days: r.days, noMeds: r.noMeds }; }
  function bagRoom() { var cap = 36; try { var P = root.parent && root.parent !== root ? root.parent : root; if (P.BohemiaCamp && P.BohemiaCamp.stashSlots) cap = P.BohemiaCamp.stashSlots() || cap; else if (root.BohemiaCamp && root.BohemiaCamp.stashSlots) cap = root.BohemiaCamp.stashSlots() || cap; } catch (e) {}
    var bag = []; try { bag = JSON.parse(root.localStorage.getItem('bohemia.bag.v1') || '[]') || []; } catch (e) { bag = []; } return { bag: Array.isArray(bag) ? bag : [], cap: cap }; }
  function weldGun(V) {
    var B = bagRoom(); if (B.bag.length >= B.cap) return { made: 0, full: true };
    var it = JSON.parse(JSON.stringify(V.item || {})); it.draft = true; it.made = day(); it.from = V.id || 'weld';
    B.bag.push(it); try { root.localStorage.setItem('bohemia.bag.v1', JSON.stringify(B.bag)); } catch (e) { return { made: 0 }; }
    try { var P = root.parent && root.parent !== root ? root.parent : root; P.postMessage({ type: 'BOHEMIA_BAG_CHANGED', from: 'weld' }, '*'); } catch (e) {}
    return { made: 1, name: it.name };
  }

  /* ---------- (18) HIS WAGON (BOSSES 11/14, the coordinator's round 'BOSSES turn up', rules 441, 447; ask lines 167, 522;
     records/BOHEMIA_BOSSES_TEN_TO_TWELVE_11_14_26.md). THE PLATE, the ladder's 10th (the last press brake). WHILE HE STANDS his armoured
     scrap wagon rolls back and forth along his street past the press, one block every 'step_mins' of the game's own clock, and the block it
     stands on is shut (nothing you own goes through pressed steel): A WALL THAT MOVES. The walk goes round it or waits for it to roll on;
     never the block the crew stands on. WHEN HE FALLS the wagon is stripped and parked at the end of its road, its plates off. */
  function wagonRow(n) { var r = row(n); return r && r.wagon ? r : null; }
  function wagonDown(k, W) { var h = hs(); return W.fell != null || !!(h && h.boss.fallen[k]); }
  function clockMins() { try { return (T.day | 0) * 1440 + (T.min | 0); } catch (e) { return 0; } }
  function makeWagon(r, at, from) {
    var G = r.wagon, near = Math.max(2, G.near | 0 || 3), far = Math.max(near + 1, G.far | 0 || 6), best = null;
    var c = spots(at, near, far, 12, from, 0x6b43a9b5);
    for (var i = 0; i < c.length; i++) for (var j = i + 1; j < c.length; j++) {
      var a = c[i], b = c[j]; if (cheb(a.x, a.y, b.x, b.y) < 4) continue;
      var p = null; try { p = cityRoute(a.x, a.y, b.x, b.y); } catch (e) { p = null; }
      if (!p || p.length < (G.min_len | 0 || 6) || p.length > (G.max_len | 0 || 16)) continue;
      if (p.some(function (q) { return nearTown(q[0], q[1], 2) || shutAt(q[0], q[1]) || gateAt(q[0], q[1]); })) continue;
      if (!best || p.length > best.length) best = p;
    }
    return { at: at.slice(), path: (best || []).map(function (q) { return [q[0], q[1]]; }), fell: null, told: null, made: day(), draft: true };
  }
  /* where his wagon stands now: back and forth along its road on the game's own clock */
  function wagonIdx(W, G) { var L = W.path.length; if (L < 2) return 0; var t = Math.floor(clockMins() / Math.max(1, +G.step_mins || 20)), per = 2 * (L - 1), k = t % per; return k < L ? k : per - k; }
  function wagonAt(x, y) {
    if (!S || !S.wagon) return false;
    for (var k in S.wagon) { var W = S.wagon[k], r = wagonRow(k); if (!W || !r || !W.path || !W.path.length || wagonDown(k, W)) continue;
      var q = W.path[wagonIdx(W, r.wagon)]; if (q[0] === x && q[1] === y) { var me = here(); return !(me && me[0] === x && me[1] === y); } }
    return false;
  }
  function wagonTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.wagon) S.wagon = {};
    DATA.bosses.forEach(function (r) {
      if (!r.wagon || S.wagon[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.wagon[r.n] = makeWagon(r, [at.x, at.y], sg ? [sg.x, sg.y] : here()); save();
      LAST.wagon = { n: r.n, path: S.wagon[r.n].path.length, at: Date.now() };
    });
    var me = here(); if (!me || inTown() || fightUp()) return;
    for (var n in S.wagon) { var W = S.wagon[n], r = wagonRow(n); if (!W || !r || W.told != null || !W.path.length || wagonDown(n, W)) continue;
      var q = W.path[wagonIdx(W, r.wagon)], dq = cheb(q[0], q[1], me[0], me[1]); if (dq > 4 || (dq > 2 && !sees(q[0], q[1]))) continue;   /* a plated wagon two blocks off is heard round a corner (measured 11/14 on the alpha) */
      W.told = day(); save();
      if (r.wagon.say) say(r.wagon.say);
      if (r.wagon.feed_seen) feed(r.wagon.feed_seen.who, fill(r.wagon.feed_seen.txt, { where: whereWord(q[0], q[1]) }), 'world');
      RISES.push({ x: q[0], y: q[1], t0: performance.now(), txt: r.wagon.rise || 'HIS WAGON', col: '#e6dcc4' }); tick();
      LAST.wagonTold = { n: n, at: q.slice(), t: Date.now() }; root.__BOSS_WAGON_TOLD = LAST.wagonTold;
    }
  }
  function wagonFell(r, h) {
    var G = r.wagon; if (!G || !S) return null;
    if (!S.wagon) S.wagon = {};
    var W = S.wagon[r.n]; if (!W) W = S.wagon[r.n] = { at: null, path: [], fell: null, told: null, made: day(), draft: true };
    if (W.fell != null) return W;
    W.fell = day();
    var o = { where: W.at ? whereWord(W.at[0], W.at[1]) : 'that block', blocks: W.path.length };
    if (G.feed && W.path.length) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    W.said = W.path.length ? fill(G.card, o) : (G.card_none || null);
    save();
    LAST.wagonFell = { n: r.n, said: W.said, at: Date.now() };
    return W;
  }
  function wagonCatchUp() { if (!DATA || !S || !S.wagon) return; var h = hs(); if (!h) return;
    for (var k in S.wagon) { var W = S.wagon[k]; if (W && W.fell == null && h.boss.fallen[k]) { var r = wagonRow(k); if (r) wagonFell(r, h); } } }
  function wagonKey(r, after) { return (r.wagon.pic || 'wagon') + (after ? '_after' : '_before'); }
  function wagonDraw(gx, ox, oy, beat) {
    if (!S || !S.wagon) return;
    var h = hs(); LAST.drew.wagon = [];
    for (var k in S.wagon) {
      var W = S.wagon[k], r = wagonRow(k); if (!W || !r || !W.path || !W.path.length) continue;
      var fell = wagonDown(k, W), down = fell && !beatOwed(k), inBeat = !!(BEAT && BEAT.n === k), known = !!(h && h.boss.found[k]);
      var q = down ? W.path[0] : W.path[wagonIdx(W, r.wagon)], vis = seen(q[0], q[1]); if (!vis && !known) continue;
      if (inBeat && fell) { LAST.drew.wagon.push({ n: k, at: q.slice(), key: 'beat' }); continue; }
      if (!down && !(typeof mapShows !== 'function' || mapShows('boss_men', q[0], q[1]))) continue;   /* WORLD 28: his wagon on its road, only in sight */
      var key = wagonKey(r, down), b = paint(gx, key, q[0], q[1], ox, oy, beat, 0.95, 0, !vis);
      if (b) { LAST.drew.wagon.push({ n: k, at: q.slice(), key: key }); LAST.drew.painted++; }
    }
  }
  function wagonBeat(x, ox, oy, beat, u, alpha) {
    var W = S && S.wagon && BEAT && S.wagon[BEAT.n], r = BEAT && wagonRow(BEAT.n); if (!W || !r || !W.path.length) return 0;
    var q0 = W.path[wagonIdx(W, r.wagon)], q1 = W.path[0];
    var b0 = rectOf(wagonKey(r, false), q0[0], q0[1], ox, oy, 0.95, 0), b1 = rectOf(wagonKey(r, true), q1[0], q1[1], ox, oy, 0.95, 0);
    if (b0 && u < 1) wipe(x, wagonKey(r, false), null, b0, beat, 0, alpha * (1 - u));
    if (b1) wipe(x, null, wagonKey(r, true), b1, beat, u, alpha);
    return b1 ? 1 : 0;
  }

  /* ---------- (19) HIS COLLECTORS (BOSSES 11/14). THE TOOTH, the ladder's 11th (the only working dental kit). WHILE HE STANDS his
     collectors sit at the gates of the 'towns' nearest his chair (within 'radius') and take 'tax' batteries off the crew the first time it
     walks into one of them each day ('for the chair'; the purse's own debit). Not a wall, not a toll on a road, not blood: THE TOWNS round
     him are his. WHEN HE FALLS the collectors are gone and what they took off you is paid back once (the purse's own credit). */
  var TOOTH_IN = null, TOOTH_TOWN = null, TOOTH_OUT = null;
  function toothRow(n) { var r = row(n); return r && r.tooth ? r : null; }
  function toothDown(k, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[k]); }
  function makeTooth(r, at) {
    var G = r.tooth, bs = bases(), list = [];
    for (var tn in bs) { var b = bs[tn]; if (!b) continue; var d = cheb(b.x | 0, b.y | 0, at[0], at[1]); if (d > (G.radius | 0 || 18)) continue;
      var door = null; try { door = townDoor(b.x | 0, b.y | 0); } catch (e) {} list.push({ town: tn, d: d, door: door ? [door[0], door[1]] : [b.x | 0, b.y | 0] }); }
    list.sort(function (a, b) { return a.d - b.d; });
    return { at: at.slice(), towns: list.slice(0, Math.max(1, G.towns | 0 || 3)), paid: {}, took: 0, refund: null, fell: null, told: null, made: day(), draft: true };
  }
  function townHere() { var me = here(); return me ? nearTown(me[0], me[1], 2) : null; }
  function toothTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.tooth) S.tooth = {};
    DATA.bosses.forEach(function (r) {
      if (!r.tooth || S.tooth[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      S.tooth[r.n] = makeTooth(r, [at.x, at.y]); save();
      LAST.tooth = { n: r.n, towns: S.tooth[r.n].towns.map(function (t) { return t.town; }), at: Date.now() };
    });
    /* his collector at the gate takes the tax as the crew comes out of one of his towns, the first time today (MEASURED 11/14 on the
       demo: a debit while the town's screen was up was undone when the crew left, the town handing the map back its own purse; so he takes
       it a beat after the screen closes, from the purse the map keeps) */
    var inn = inTown(); if (TOOTH_IN === null) { TOOTH_IN = inn; return; }
    var was = TOOTH_IN; TOOTH_IN = inn;
    if (inn && !was) { TOOTH_TOWN = townHere(); return; }
    if (!inn && was && TOOTH_TOWN) { TOOTH_OUT = { town: TOOTH_TOWN, t: Date.now() }; TOOTH_TOWN = null; return; }
    if (!TOOTH_OUT || inn || Date.now() - TOOTH_OUT.t < 1500) return;
    var tn = TOOTH_OUT.town; TOOTH_OUT = null; if (!tn) return;
    for (var n in S.tooth) { var Q = S.tooth[n], r = toothRow(n); if (!Q || !r || toothDown(n, Q)) continue;
      if (!Q.towns.some(function (t) { return t.town === tn; })) continue;
      if (Q.paid[tn] === day()) continue;
      var tax = r.tooth.tax | 0, P = null, have = 0; try { P = purseGet(); have = BohemiaPurse.balance(P, 'electricity') | 0; } catch (e) {}
      var took = Math.min(tax, Math.max(0, have));
      try { if (took > 0) BohemiaPurse.debit(P, 'electricity', took, 'THE TOOTH\'s collector at ' + tn, 'boss-tax:' + n + ':' + tn + ':' + day(), day()); } catch (e) { took = 0; }
      try { if (typeof saveNow === 'function') saveNow('boss-tax:' + n); } catch (e) {}
      Q.paid[tn] = day(); Q.took = (Q.took | 0) + took; save();
      var o = { town: tn, tax: took };
      if (r.tooth.feed_tax) feed(r.tooth.feed_tax.who, fill(r.tooth.feed_tax.txt, o), 'world');
      if (Q.told == null) { Q.told = day(); if (r.tooth.say) say(fill(r.tooth.say, o)); save(); }
      LAST.toothTax = { n: n, town: tn, took: took, t: Date.now() }; root.__BOSS_TOOTH_TAX = LAST.toothTax;
    }
  }
  function toothFell(r, h) {
    var G = r.tooth; if (!G || !S) return null;
    if (!S.tooth) S.tooth = {};
    var Q = S.tooth[r.n]; if (!Q) Q = S.tooth[r.n] = { at: null, towns: [], paid: {}, took: 0, refund: null, fell: null, told: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day();
    var back = Q.took | 0;
    if (Q.refund == null) { Q.refund = back; try { if (back > 0) BohemiaPurse.credit(purseGet(), 'electricity', back, 'THE TOOTH\'s box, paid back', 'boss-refund:' + r.n, day()); } catch (e) { Q.refund = 0; } }
    var o = { towns: Q.towns.length + (Q.towns.length === 1 ? ' town' : ' towns'), back: Q.refund | 0, where: Q.at ? whereWord(Q.at[0], Q.at[1]) : 'that block' };
    o.TOWNS = o.towns.toUpperCase();
    if (G.feed) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    Q.said = Q.towns.length ? fill(o.back ? G.card : (G.card_free || G.card), o) : (G.card_none || null);
    save();
    LAST.toothFell = { n: r.n, back: Q.refund, said: Q.said, at: Date.now() };
    return Q;
  }
  function toothCatchUp() { if (!DATA || !S || !S.tooth) return; var h = hs(); if (!h) return;
    for (var k in S.tooth) { var Q = S.tooth[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = toothRow(k); if (r) toothFell(r, h); } } }
  function toothKey(r, after) { return (r.tooth.pic || 'collector') + (after ? '_after' : '_before'); }
  function toothDraw(gx, ox, oy, beat) {
    if (!S || !S.tooth) return;
    var h = hs(); LAST.drew.collectors = [];
    for (var k in S.tooth) {
      var Q = S.tooth[k], r = toothRow(k); if (!Q || !r) continue;
      var fell = toothDown(k, Q), down = fell && !beatOwed(k), inBeat = !!(BEAT && BEAT.n === k), known = !!(h && h.boss.found[k]);
      Q.towns.forEach(function (t) { var q = t.door, vis = seen(q[0], q[1]); if (!vis && !known) return;
        if (inBeat && fell) { LAST.drew.collectors.push({ n: k, town: t.town, at: q.slice(), key: 'beat' }); return; }
        if (!down && !(typeof mapShows !== 'function' || mapShows('boss_men', q[0], q[1]))) return;   /* WORLD 28: his collector at the gate, only in sight */
        var key = toothKey(r, down), b = paint(gx, key, q[0], q[1], ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.collectors.push({ n: k, town: t.town, at: q.slice(), key: key }); LAST.drew.painted++; } });
    }
  }
  function toothBeat(x, ox, oy, beat, u, alpha) {
    var Q = S && S.tooth && BEAT && S.tooth[BEAT.n], r = BEAT && toothRow(BEAT.n); if (!Q || !r) return 0;
    var c = 0; Q.towns.forEach(function (t) { var bb = rectOf(toothKey(r, true), t.door[0], t.door[1], ox, oy, 0.95, 0); if (!bb) return; wipe(x, toothKey(r, false), toothKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }

  /* ---------- (20) HIS BLUR (BOSSES 11/14). THE LENS, the ladder's 12th (the last ground glass). WHILE HE STANDS, BY DAY, his side of the
     map is a blur: within 'radius' of his shop the crew sees 'sight' blocks (the map's own fog asks, the same door THE BURN's dark uses at
     night), the map is painted over with his haze, and his sprayed eye charts stand on the corners. The day itself is taken from you.
     WHEN HE FALLS the haze lifts for good, and his spyglass is yours (LOOK FAR). */
  function lensRow(n) { var r = row(n); return r && r.lens ? r : null; }
  function lensDown(k, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[k]); }
  function blurAt(x, y) {
    if (!S || !S.lens || bench()) return 0;
    for (var k in S.lens) { var Q = S.lens[k], r = lensRow(k); if (!Q || !Q.at || !r || lensDown(k, Q)) continue;
      if (cheb(Q.at[0], Q.at[1], x, y) <= Q.radius && !nearTown(x, y, 1)) return Math.max(1, r.lens.sight | 0 || 2); }
    return 0;
  }
  var LENS_LAST = null;
  function lensTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.lens) S.lens = {};
    DATA.bosses.forEach(function (r) {
      if (!r.lens || S.lens[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.lens[r.n] = { at: [at.x, at.y], radius: Math.max(2, r.lens.radius | 0 || 5), charts: spots([at.x, at.y], 1, 3, 2, sg ? [sg.x, sg.y] : here(), 0x1b873593), fell: null, told: null, made: day(), draft: true }; save();
      LAST.lens = { n: r.n, at: Date.now() };
    });
    var me = here(); if (!me) return;
    var k = me[0] + ',' + me[1] + (night() ? 'n' : 'd'); if (LENS_LAST === null) { LENS_LAST = k; return; } if (k === LENS_LAST) return; LENS_LAST = k;
    if (night() || inTown() || fightUp() || !blurAt(me[0], me[1])) return;
    for (var n in S.lens) { var Q = S.lens[n], r = lensRow(n); if (!Q || !r || Q.told != null || lensDown(n, Q) || cheb(Q.at[0], Q.at[1], me[0], me[1]) > Q.radius) continue;
      Q.told = day(); save();
      if (r.lens.say) say(r.lens.say);
      if (r.lens.feed_blur) feed(r.lens.feed_blur.who, fill(r.lens.feed_blur.txt, { where: whereWord(me[0], me[1]) }), 'world');
      RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: r.lens.rise || 'HIS HAZE', col: '#e6dcc4' }); tick();
      LAST.lensTold = { n: n, at: me.slice(), sight: blurAt(me[0], me[1]), t: Date.now() }; root.__BOSS_LENS_TOLD = LAST.lensTold;
    }
  }
  function lensFell(r, h) {
    var G = r.lens; if (!G || !S) return null;
    if (!S.lens) S.lens = {};
    var Q = S.lens[r.n]; if (!Q) Q = S.lens[r.n] = { at: null, radius: G.radius | 0 || 5, charts: [], fell: null, told: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day();
    var o = { where: Q.at ? whereWord(Q.at[0], Q.at[1]) : 'that block', radius: Q.radius };
    if (G.feed) feed(G.feed.who, fill(G.feed.txt, o), 'world');
    Q.said = Q.at ? fill(G.card, o) : (G.card_none || null);
    save();
    LAST.lensFell = { n: r.n, said: Q.said, at: Date.now() };
    return Q;
  }
  function lensCatchUp() { if (!DATA || !S || !S.lens) return; var h = hs(); if (!h) return;
    for (var k in S.lens) { var Q = S.lens[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = lensRow(k); if (r) lensFell(r, h); } } }
  var HAZE = null;
  function haze(gx) { if (HAZE) return HAZE; try { var c = document.createElement('canvas'); c.width = 64; c.height = 64; var x = c.getContext('2d'), d = x.createImageData(64, 64);
      for (var i = 0; i < d.data.length; i += 4) { var v = 150 + ((Math.random() * 70) | 0); d.data[i] = v; d.data[i + 1] = v - 4; d.data[i + 2] = v - 10; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); HAZE = gx.createPattern(c, 'repeat'); } catch (e) { HAZE = 'rgba(170,166,158,1)'; } return HAZE; }
  function lensKey(r, after) { return (r.lens.pic || 'haze') + (after ? '_after' : '_before'); }
  function lensDraw(gx, ox, oy, beat) {
    if (!S || !S.lens) return;
    var h = hs(), nt = night(); LAST.drew.haze = 0; LAST.drew.charts = [];
    for (var k in S.lens) {
      var Q = S.lens[k], r = lensRow(k); if (!Q || !Q.at || !r) continue;
      var fell = lensDown(k, Q), down = fell && !beatOwed(k), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      var lift = 0; if (inBeat && fell && BEAT) { var M = BEAT_MS, t = performance.now() - BEAT.t0; lift = Math.max(0, Math.min(1, (t - M.glide - M.hold) / M.wipe)); }
      if (!nt && known && (!down || (inBeat && lift < 1))) { gx.save(); gx.globalAlpha = (0.42 + ((beat | 0) % 2) * 0.05) * (1 - lift); gx.fillStyle = haze(gx);
        for (var dy = -Q.radius; dy <= Q.radius; dy++) for (var dx = -Q.radius; dx <= Q.radius; dx++) { var x = Q.at[0] + dx, y = Q.at[1] + dy; if (nearTown(x, y, 1)) continue; diamond(gx, x, y, ox, oy); gx.fill(); LAST.drew.haze++; }
        gx.restore(); }
      (Q.charts || []).forEach(function (q) { var vis = seen(q.x, q.y); if (!vis && !known) return;
        if (inBeat && fell) { LAST.drew.charts.push({ at: [q.x, q.y], key: 'beat' }); return; }
        var key = lensKey(r, down), b = paint(gx, key, q.x, q.y, ox, oy, beat, 0.95, 0, !vis); if (b) { LAST.drew.charts.push({ at: [q.x, q.y], key: key }); LAST.drew.painted++; } });
    }
  }
  function lensBeat(x, ox, oy, beat, u, alpha) {
    var Q = S && S.lens && BEAT && S.lens[BEAT.n], r = BEAT && lensRow(BEAT.n); if (!Q || !r) return 0;
    var c = 0; (Q.charts || []).forEach(function (q) { var bb = rectOf(lensKey(r, true), q.x, q.y, ox, oy, 0.95, 0); if (!bb) return; wipe(x, lensKey(r, false), lensKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }
  /* (LOOK FAR) his spyglass: from where the crew stands, down each of the four streets 'reach' blocks, the fog lifts */
  function lookFar(x, y, reach) {
    var n = 0;
    try { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var miss = 0;
        for (var k = 1; k <= reach; k++) { var px = x + d[0] * k, py = y + d[1] * k; if (!walk(px, py)) { if (++miss > 1) break; continue; } miss = 0;
          for (var a = -1; a <= 1; a++) { var qx = px + (d[1] ? a : 0), qy = py + (d[0] ? a : 0); if (!seen(qx, qy)) { try { fogReveal(qx, qy, 0.6); } catch (e) {} if (seen(qx, qy)) n++; } } } });
      try { if (typeof fogSave === 'function') fogSave(); } catch (e) {}
    } catch (e) { LAST.err = String(e && e.message || e); }
    return { blocks: n };
  }

  /* ---------- (21) HIS LINE (BOSSES 11/17, the coordinator's round 'BOSSES full sweep', rules 441, 453, 454(a); ask lines 167, 522, 571;
     records/BOHEMIA_BOSSES_THIRTEEN_TO_FIFTEEN_11_17_26.md). THE BARBER, the ladder's 13th (the chair, the blade, the bleach). WHILE HE
     STANDS his red and white stripe is painted across every street 'radius' blocks out from his door (never in a town) and his razor men
     stand on it: the crew crossing his line has a man cut ('cut_hp' of the condition's own blood off the man with the most left, never
     below one), once in 'every_mins' of the game's own clock. Not a wall, not a toll, not a time cost: BLOOD AT A BORDER. WHEN HE FALLS
     the stripe is painted over grey and nobody stands on it, kept after a reload. Made with what he does, not with talk (rule 454(a)). */
  var LINE_PREV = null;
  function lineRow(n) { var r = row(n); return r && r.line ? r : null; }
  function lineDown(k, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[k]); }
  function makeLine(r, at) {
    var R = Math.max(2, r.line.radius | 0 || 4), ring = [];
    for (var dy = -R; dy <= R; dy++) for (var dx = -R; dx <= R; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== R) continue;
      var x = at[0] + dx, y = at[1] + dy; if (!rawWalk(x, y) || nearTown(x, y, 1)) continue;
      ring.push([x, y]);
    }
    return { at: at.slice(), radius: R, ring: ring, cuts: 0, lastCut: null, fell: null, told: null, made: day(), draft: true };
  }
  /* the condition's own blood off the man with the most left, never below one (a cut, a bite: he walks on, the next fight feels it).
     A man no fight has seen yet has no record (MEASURED 11/17: a fresh crew's condition holds nobody until its first fight): he gets
     his whole one first, counted the way the condition counts him (its wholeOf: his card's hitpoints, his kit's armour), then the cut */
  function wholeMan(C, e) {
    var m = e.man || {}, g = m.gear || {}, D = C.D || {}, kit = null;
    if (!g.body && !g.head && D.crew) for (var i = 0; i < D.crew.length; i++) { try { if (C.canon(D.crew[i].name, D.crew[i].main) === e.key || (e.main && D.crew[i].main)) { kit = D.crew[i]; break; } } catch (x) {} }
    var body = g.body || (kit && kit.body) || null, head = g.head || (kit && kit.head) || null, A = D.armour;
    return { ok: !(body || head) || !!A, hpMax: (m.stats && +m.stats.hp > 0) ? +m.stats.hp : ((C.RATE && +C.RATE.unknown_hp_max) || 60),
      armH: head && A ? A['head:' + head] | 0 : 0, armB: body && A ? A['body:' + body] | 0 : 0, head: head, body: body };
  }
  /* his armour's dents, for a checker (the condition's own record, the man with the most armour left; a fight does this in the game) */
  function dent(pts) {
    var C = root.BohemiaCondition; if (!C || !C.get || !C.KEY) return null;
    try { bleed(1, 'dent'); } catch (e) {}   /* every man has a whole record first */
    var s = C.get(), bk = null, left = 0;
    for (var k in s.men) { var m = s.men[k]; if (!m) continue; var l = ((m.armBMax || 0) - (m.lostB || 0)) + ((m.armHMax || 0) - (m.lostH || 0)); if (l > left) { left = l; bk = k; } }
    if (!bk) return { name: null, pts: 0 };
    var M = s.men[bk], want = Math.min(Math.max(1, pts | 0), left), b = Math.min(want, (M.armBMax || 0) - (M.lostB || 0)), h = want - b;
    M.lostB = (M.lostB || 0) + b; M.lostH = (M.lostH || 0) + h;
    try { root.localStorage.setItem(C.KEY, JSON.stringify(s)); } catch (e) {}
    try { root.dispatchEvent(new CustomEvent('bohemia:condition', { detail: { dent: want } })); } catch (e) {}
    return { name: M.shown || bk, pts: want };
  }
  function bleed(hp, why) {
    var C = root.BohemiaCondition; if (!C || !C.get || !C.KEY) return null;
    var s = C.get(), keys = {}, best = null, bk = null, left = -1;
    try { (C.members ? C.members() : []).forEach(function (e) { keys[e.key] = e; }); } catch (e) {}
    for (var k0 in s.men) if (!keys[k0]) keys[k0] = { key: k0, man: { name: (s.men[k0] && s.men[k0].shown) || k0 }, main: k0 === 'YOU' };
    for (var k in keys) { var e = keys[k], m0 = s.men[k]; try { if (C.isDead && C.isDead(k)) continue; } catch (x) {}
      var max = m0 && m0.hpMax > 0 ? m0.hpMax : wholeMan(C, e).hpMax, l = max - ((m0 && m0.lostHp) || 0);
      if (l > left) { left = l; best = e; bk = k; } }
    if (!best || left <= 1) return { name: null, hp: 0 };
    var m = s.men[bk];
    if (!m || !(m.hpMax > 0)) { var w = wholeMan(C, best); if (!w.ok) return { name: null, hp: 0 };   /* his armour not read yet: no half record */
      m = s.men[bk] = Object.assign(m || {}, { shown: String(best.man.name || bk), main: !!best.main, hpMax: w.hpMax, lostHp: 0, armHMax: w.armH, lostH: 0, armBMax: w.armB, lostB: 0, head: w.head, body: w.body });
      if (best.man.look) m.look = best.man.look; }
    var took = Math.min(Math.max(1, hp | 0), left - 1); m.lostHp = (m.lostHp || 0) + took;
    try { root.localStorage.setItem(C.KEY, JSON.stringify(s)); } catch (e) {}
    try { root.dispatchEvent(new CustomEvent('bohemia:condition', { detail: { cut: bk, why: why } })); } catch (e) {}
    return { name: m.shown || bk, k: bk, hp: took };
  }
  /* (gate) would a step from x0,y0 to x1,y1 cross a standing line, and would it cut now (no side effects) */
  function lineWould(x0, y0, x1, y1) {
    if (!S || !S.line) return false;
    for (var n in S.line) { var Q = S.line[n], r = lineRow(n); if (!Q || !r || !Q.at || lineDown(n, Q)) continue;
      var R = Q.radius, d0 = cheb(x0, y0, Q.at[0], Q.at[1]), d1 = cheb(x1, y1, Q.at[0], Q.at[1]);
      if ((d1 === R && d0 !== R) || (d0 < R && d1 > R) || (d0 > R && d1 < R)) return true; }
    return false;
  }
  function lineTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.line) S.line = {};
    DATA.bosses.forEach(function (r) {
      if (!r.line || S.line[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.line[r.n] = makeLine(r, [at.x, at.y]); save();
      LAST.line = { n: r.n, ring: S.line[r.n].ring.length, at: Date.now() };
    });
    var me = here(); if (!me || inTown() || fightUp()) { LINE_PREV = null; return; }
    var prev = LINE_PREV; LINE_PREV = me.slice();
    if (!prev || (prev[0] === me[0] && prev[1] === me[1])) return;
    for (var n in S.line) { var Q = S.line[n], r = lineRow(n); if (!Q || !r || !Q.at || lineDown(n, Q)) continue;
      var R = Q.radius, d0 = cheb(prev[0], prev[1], Q.at[0], Q.at[1]), d1 = cheb(me[0], me[1], Q.at[0], Q.at[1]);
      if (!((d1 === R && d0 !== R) || (d0 < R && d1 > R) || (d0 > R && d1 < R))) continue;   /* onto his line, or over it */
      var now = clockMins(); if (Q.lastCut != null && now - Q.lastCut < (r.line.every_mins | 0 || 60)) continue;
      var cut = bleed(r.line.cut_hp | 0 || 8, 'line:' + n); if (!cut || !cut.hp) continue;
      Q.lastCut = now; Q.cuts = (Q.cuts | 0) + 1; if (Q.told == null) Q.told = day(); save();
      RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: fill(r.line.rise || '-{hp}', { hp: cut.hp }), col: '#e0574a' }); tick();
      LAST.lineCut = { n: n, at: me.slice(), name: cut.name, hp: cut.hp, t: Date.now() }; root.__BOSS_LINE_CUT = LAST.lineCut;
    }
  }
  function lineFell(r, h) {
    var G = r.line; if (!G || !S) return null;
    if (!S.line) S.line = {};
    var Q = S.line[r.n]; if (!Q) Q = S.line[r.n] = { at: null, radius: G.radius | 0 || 4, ring: [], cuts: 0, lastCut: null, fell: null, told: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day();
    Q.said = Q.ring.length ? fill(G.card, { crossings: Q.ring.length, cuts: Q.cuts | 0 }) : (G.card_none || null);
    save(); LAST.lineFell = { n: r.n, said: Q.said, at: Date.now() };
    return Q;
  }
  function lineCatchUp() { if (!DATA || !S || !S.line) return; var h = hs(); if (!h) return;
    for (var k in S.line) { var Q = S.line[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = lineRow(k); if (r) lineFell(r, h); } } }
  function lineKey(r, after) { return (r.line.pic || 'razorline') + (after ? '_after' : '_before'); }
  function lineDraw(gx, ox, oy, beat) {
    if (!S || !S.line) return;
    var h = hs(); LAST.drew.line = [];
    for (var k in S.line) {
      var Q = S.line[k], r = lineRow(k); if (!Q || !r || !Q.ring) continue;
      var fell = lineDown(k, Q), down = fell && !beatOwed(k), inBeat = !!(BEAT && BEAT.n === k), known = !!(h && h.boss.found[k]);
      Q.ring.forEach(function (q) { var vis = seen(q[0], q[1]); if (!vis && !known) return;
        if (inBeat && fell) { LAST.drew.line.push({ n: k, at: q.slice(), key: 'beat' }); return; }
        var key = lineKey(r, down), b = paint(gx, key, q[0], q[1], ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.line.push({ n: k, at: q.slice(), key: key }); LAST.drew.painted++; } });
    }
  }
  function lineBeat(x, ox, oy, beat, u, alpha) {
    var Q = S && S.line && BEAT && S.line[BEAT.n], r = BEAT && lineRow(BEAT.n); if (!Q || !r) return 0;
    var c = 0; (Q.ring || []).forEach(function (q) { var bb = rectOf(lineKey(r, true), q[0], q[1], ox, oy, 0.95, 0); if (!bb) return; wipe(x, lineKey(r, false), lineKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }

  /* ---------- (22) HIS INK (BOSSES 11/17). THE INK, the ladder's 14th (the last needles and pigment). WHILE HE STANDS his ink spreads
     out from his door: 'start' blocks the day he is in the world and 'grow' more each day after, up to 'max' or the 'towns'-th nearest
     town, whichever is further. Every town inside his ink is his (its people carry his mark) and its gate refuses you: you walk up to
     it and the map's one door into a town (loopOpenTown, wrapped) does not open (never your own place). MEASURED 11/17 first: a town
     is entered from any block touching its painted ground, even one off the street, so shutting blocks round it neither shut it nor
     left the streets whole; the gate is where it is shut. The longer he stands, the more of the valley is shut: A STAIN THAT GROWS. His tags stand at the gates he holds, the ground under his ink goes dark. WHEN HE FALLS the gates open,
     his tags painted over grey, kept after a reload. */
  var INK_SHUT = null, INK_DAY = null, INK_DIRTY = true;
  function inkRow(n) { var r = row(n); return r && r.ink ? r : null; }
  function inkDown(k, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[k]); }
  /* how far it can grow: 'max', or as far as the 'towns'-th nearest town (never your own place), whichever is further, so his ink
     always takes towns (MEASURED 11/17: a parlor near the valley's edge reached no town in 10 blocks) */
  function inkReach(Q, G) {
    if (Q.reach == null && Q.at) { var bs = bases(), mine = mineName(), d = [];
      for (var tn in bs) { var b = bs[tn]; if (!b || tn === mine) continue; d.push(cheb(b.x | 0, b.y | 0, Q.at[0], Q.at[1])); }
      d.sort(function (a, b) { return a - b; }); var k = Math.max(1, G.towns | 0 || 2);
      Q.reach = Math.max(G.max | 0 || 8, d.length ? d[Math.min(k, d.length) - 1] : 0); }
    return Q.reach != null ? Q.reach : (G.max | 0 || 8);
  }
  function inkRadius(Q, G) { return Math.min(inkReach(Q, G), (G.start | 0 || 2) + (G.grow | 0 || 1) * Math.max(0, day() - (Q.made | 0))); }
  function mineName() { try { return BohemiaBetween.mine(); } catch (e) { return null; } }
  function inkTowns(Q, G, R) {   /* the towns inside his ink, never your own place */
    if (R == null) R = inkRadius(Q, G); var bs = bases(), mine = mineName(), out = [];
    for (var tn in bs) { var b = bs[tn]; if (!b || tn === mine) continue; var d = cheb(b.x | 0, b.y | 0, Q.at[0], Q.at[1]); if (d > R) continue;
      var door = null; try { door = townDoor(b.x | 0, b.y | 0); } catch (e) {} out.push({ town: tn, d: d, x: b.x | 0, y: b.y | 0, door: door ? [door[0], door[1]] : [b.x | 0, b.y | 0] }); }
    return out.sort(function (a, b) { return a.d - b.d; });
  }
  function inkGrid() {   /* the towns his ink holds, worked out once a day */
    var d = day(); if (INK_SHUT && INK_DAY === d && !INK_DIRTY) return INK_SHUT;
    INK_DAY = d; INK_DIRTY = false; INK_SHUT = {};
    for (var n in (S && S.ink) || {}) { var Q = S.ink[n], r = inkRow(n); if (!Q || !r || !Q.at || inkDown(n, Q)) continue;
      inkTowns(Q, r.ink).forEach(function (t) { INK_SHUT[t.town] = n; }); }
    return INK_SHUT;
  }
  function inkHolds(name) { if (!S || !S.ink || !name) return null; return inkGrid()[name] || null; }
  function inkRefuses(t) {
    if (!DATA || !S || bench()) return false;
    var n = inkHolds(t.name); if (!n || fightUp()) return false;
    try { if (root.ARENA_FIGHTING) return false; } catch (e) {}
    try { travelStop(); } catch (e) {}
    /* a camp made on its edge (CAMP's __A_TOWN_IS_SAFE__ opens the town to sleep in): the town will not have you, so the camp is the
       street's own, the way CAMP makes it off a town (its own frame, its own post) */
    try { if (typeof CAMP !== 'undefined' && CAMP.on && !(LOOP.open && LOOP.open.camp)) { CAMP.town = null; LOOP.open = { camp: true, name: 'YOUR CAMP', x: city.x | 0, y: city.y | 0 };
      var cf = loopFrame(); cf.style.display = 'block'; if (LOOP.ready && typeof campPost === 'function') campPost(); LAST.inkCamp = { town: t.name, t: Date.now() }; } } catch (e) { LAST.err = String(e && e.message || e); }
    var r = inkRow(n), me = here() || [t.x | 0, t.y | 0];
    RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: (r && r.ink.shut) || 'SHUT', col: '#cfc6b0' }); tick();
    LAST.inkRefused = { n: n, town: t.name, at: me.slice(), t: Date.now() }; root.__BOSS_INK_REFUSED = LAST.inkRefused;
    try { if (typeof render === 'function') render(); } catch (e) {}
    return true;
  }
  function inkTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.ink) S.ink = {};
    DATA.bosses.forEach(function (r) {
      if (!r.ink || S.ink[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      S.ink[r.n] = { at: [at.x, at.y], made: day(), towns: [], fell: null, told: null, draft: true }; INK_DIRTY = true; save();
      LAST.ink = { n: r.n, at: Date.now() };
    });
    var me = here(); if (!me || inTown() || fightUp()) return;
    for (var n in S.ink) { var Q = S.ink[n], r = inkRow(n); if (!Q || !r || !Q.at || Q.told != null || inkDown(n, Q)) continue;
      var R = inkRadius(Q, r.ink); if (cheb(me[0], me[1], Q.at[0], Q.at[1]) > R + 2) continue;
      Q.told = day(); save();
      RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: r.ink.rise || 'HIS INK', col: '#cfc6b0' }); tick();
      LAST.inkTold = { n: n, at: me.slice(), radius: R, t: Date.now() }; root.__BOSS_INK_TOLD = LAST.inkTold;
    }
  }
  function inkFell(r, h) {
    var G = r.ink; if (!G || !S) return null;
    if (!S.ink) S.ink = {};
    var Q = S.ink[r.n]; if (!Q) Q = S.ink[r.n] = { at: null, made: day(), towns: [], fell: null, told: null, draft: true };
    if (Q.fell != null) return Q;
    var T = Q.at ? inkTowns(Q, G) : [];
    Q.towns = T.map(function (t) { return { town: t.town, door: t.door }; }); Q.radius = Q.at ? inkRadius(Q, G) : 0;
    Q.fell = day(); INK_DIRTY = true;
    var o = { towns: T.length + (T.length === 1 ? ' TOWN' : ' TOWNS') };
    Q.said = T.length ? fill(G.card, o) : (G.card_none || null);
    save(); LAST.inkFell = { n: r.n, towns: T.length, said: Q.said, at: Date.now() };
    return Q;
  }
  function inkCatchUp() { if (!DATA || !S || !S.ink) return; var h = hs(); if (!h) return;
    for (var k in S.ink) { var Q = S.ink[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = inkRow(k); if (r) inkFell(r, h); } } }
  var INKWASH = null;
  function inkwash(gx) { if (INKWASH) return INKWASH; try { var c = document.createElement('canvas'); c.width = 64; c.height = 64; var x = c.getContext('2d'), d = x.createImageData(64, 64);
      for (var i = 0; i < d.data.length; i += 4) { var v = 8 + ((Math.random() * 26) | 0); d.data[i] = v; d.data[i + 1] = v + 2; d.data[i + 2] = v + 8; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); INKWASH = gx.createPattern(c, 'repeat'); } catch (e) { INKWASH = 'rgba(14,16,22,1)'; } return INKWASH; }
  function inkKey(r, after) { return (r.ink.pic || 'inktag') + (after ? '_after' : '_before'); }
  function inkDraw(gx, ox, oy, beat) {
    if (!S || !S.ink) return;
    var h = hs(); LAST.drew.ink = { wash: 0, tags: [] };
    for (var k in S.ink) {
      var Q = S.ink[k], r = inkRow(k); if (!Q || !Q.at || !r) continue;
      var fell = inkDown(k, Q), down = fell && !beatOwed(k), known = !!(h && h.boss.found[k]), inBeat = !!(BEAT && BEAT.n === k);
      var R = fell ? (Q.radius | 0) : inkRadius(Q, r.ink);
      if (!down && !(inBeat && fell)) { gx.save(); gx.globalAlpha = 0.30; gx.fillStyle = inkwash(gx);   /* the ground under his ink goes dark */
        for (var dy = -R; dy <= R; dy++) for (var dx = -R; dx <= R; dx++) { var x = Q.at[0] + dx, y = Q.at[1] + dy; if (!seen(x, y) && !known) continue; diamond(gx, x, y, ox, oy); gx.fill(); LAST.drew.ink.wash++; }
        gx.restore(); }
      var T = fell ? (Q.towns || []) : inkTowns(Q, r.ink, R);
      T.forEach(function (t) { var q = t.door, vis = seen(q[0], q[1]); if (!vis && !known) return;
        if (inBeat && fell) { LAST.drew.ink.tags.push({ town: t.town, at: q.slice(), key: 'beat' }); return; }
        var key = inkKey(r, down), b = paint(gx, key, q[0], q[1], ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.ink.tags.push({ town: t.town, at: q.slice(), key: key }); LAST.drew.painted++; } });
    }
  }
  function inkBeat(x, ox, oy, beat, u, alpha) {
    var Q = S && S.ink && BEAT && S.ink[BEAT.n], r = BEAT && inkRow(BEAT.n); if (!Q || !r) return 0;
    var c = 0; (Q.towns || []).forEach(function (t) { var bb = rectOf(inkKey(r, true), t.door[0], t.door[1], ox, oy, 0.95, 0); if (!bb) return; wipe(x, inkKey(r, false), inkKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }

  /* ---------- (23) HIS PACKS (BOSSES 11/17). THE DOGS, the ladder's 15th (the last kennel in the valley). WHILE HE STANDS his 'packs'
     sleep in his runs by day and come out at night onto the streets round his kennel (within 'radius'); a pack that smells the crew
     ('smell' blocks) comes at it a block every 'step_mins' of the game's own clock, and one that reaches the crew bites a man ('bite_hp'
     of the condition's own blood, never below one, a pack at most once in 'every_mins'). You cannot watch and sleep at the same time:
     THE NIGHT HAS TEETH near him. WHEN HE FALLS the runs are open and empty, a stake and a broken chain where each pack slept. */
  function packsRow(n) { var r = row(n); return r && r.packs ? r : null; }
  function packsDown(k, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[k]); }
  function packsTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.packs) S.packs = {};
    DATA.bosses.forEach(function (r) {
      if (!r.packs || S.packs[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at || h.boss.fallen[r.n]) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      var G = r.packs, c = spots([at.x, at.y], 2, Math.max(3, G.radius | 0 || 6), Math.max(1, G.packs | 0 || 3), sg ? [sg.x, sg.y] : here(), 0x2545f491);
      S.packs[r.n] = { at: [at.x, at.y], packs: c.map(function (q) { return { home: [q.x, q.y], pos: [q.x, q.y], moved: null, bit: null }; }), bites: 0, fell: null, told: null, made: day(), draft: true }; save();
      LAST.packs = { n: r.n, packs: S.packs[r.n].packs.length, at: Date.now() };
    });
    var me = here(); if (!me || inTown() || fightUp()) return;
    var nt = night(), now = clockMins(), dirty = false;
    for (var n in S.packs) { var Q = S.packs[n], r = packsRow(n); if (!Q || !r || packsDown(n, Q)) continue;
      var G = r.packs, R = (G.radius | 0 || 6) + 2, step = Math.max(1, G.step_mins | 0 || 10);
      Q.packs.forEach(function (p) {
        if (!nt) { if (p.moved != null || p.pos[0] !== p.home[0] || p.pos[1] !== p.home[1]) { p.pos = p.home.slice(); p.moved = null; dirty = true; } return; }   /* by day they sleep in his runs */
        if (p.moved == null) { p.moved = now; dirty = true; }
        for (var g = 0; g < 24 && now - p.moved >= step; g++) {   /* a block a step: at the crew when it smells them (near his kennel), else home */
          p.moved += step; dirty = true;
          var smell = cheb(p.pos[0], p.pos[1], me[0], me[1]) <= (G.smell | 0 || 3) && cheb(me[0], me[1], Q.at[0], Q.at[1]) <= R;
          var tgt = smell ? me : p.home; if (cheb(p.pos[0], p.pos[1], tgt[0], tgt[1]) <= (smell ? 1 : 0)) continue;
          var path = null; try { path = cityRoute(p.pos[0], p.pos[1], tgt[0], tgt[1]); } catch (e) { path = null; }
          if (!path || path.length < 2) break; p.pos = [path[1][0], path[1][1]];
        }
        if (cheb(p.pos[0], p.pos[1], me[0], me[1]) <= 1 && (p.bit == null || now - p.bit >= (G.every_mins | 0 || 120))) {
          var cut = bleed(G.bite_hp | 0 || 10, 'packs:' + n); if (!cut || !cut.hp) return;
          p.bit = now; Q.bites = (Q.bites | 0) + 1; dirty = true;
          RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: fill(G.rise || '-{hp}', { hp: cut.hp }), col: '#e0574a' }); tick();
          LAST.packBite = { n: n, at: me.slice(), pack: p.pos.slice(), name: cut.name, hp: cut.hp, t: Date.now() }; root.__BOSS_PACK_BITE = LAST.packBite;
        }
      });
      if (nt && Q.told == null && Q.packs.some(function (p) { return cheb(p.pos[0], p.pos[1], me[0], me[1]) <= 4 && sees(p.pos[0], p.pos[1]); })) {
        Q.told = day(); dirty = true; RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: G.told || 'HIS DOGS', col: '#e6dcc4' }); tick(); }
    }
    if (dirty) save();
  }
  function packsFell(r, h) {
    var G = r.packs; if (!G || !S) return null;
    if (!S.packs) S.packs = {};
    var Q = S.packs[r.n]; if (!Q) Q = S.packs[r.n] = { at: null, packs: [], bites: 0, fell: null, told: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day();
    Q.said = Q.packs.length ? fill(G.card, { packs: Q.packs.length }) : (G.card_none || null);
    save(); LAST.packsFell = { n: r.n, said: Q.said, at: Date.now() };
    return Q;
  }
  function packsCatchUp() { if (!DATA || !S || !S.packs) return; var h = hs(); if (!h) return;
    for (var k in S.packs) { var Q = S.packs[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = packsRow(k); if (r) packsFell(r, h); } } }
  function packsKey(r, after) { return (r.packs.pic || 'pack') + (after ? '_after' : '_before'); }
  function packsDraw(gx, ox, oy, beat) {
    if (!S || !S.packs) return;
    var h = hs(), nt = night(); LAST.drew.packs = [];
    for (var k in S.packs) {
      var Q = S.packs[k], r = packsRow(k); if (!Q || !r) continue;
      var fell = packsDown(k, Q), down = fell && !beatOwed(k), inBeat = !!(BEAT && BEAT.n === k), known = !!(h && h.boss.found[k]);
      Q.packs.forEach(function (p) {
        if (!down && !inBeat && !nt) return;   /* by day his dogs are in the runs: the street is empty */
        var q = down || inBeat ? p.home : p.pos, vis = seen(q[0], q[1]); if (!vis && !(known && down)) return;
        if (inBeat && fell) { LAST.drew.packs.push({ n: k, at: q.slice(), key: 'beat' }); return; }
        if (!down && !(typeof mapShows !== 'function' || mapShows('boss_beasts', q[0], q[1]))) return;   /* WORLD 28: his dogs in the street, only in sight */
        var key = packsKey(r, down), b = paint(gx, key, q[0], q[1], ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.packs.push({ n: k, at: q.slice(), key: key }); LAST.drew.painted++; } });
    }
  }
  function packsBeat(x, ox, oy, beat, u, alpha) {
    var Q = S && S.packs && BEAT && S.packs[BEAT.n], r = BEAT && packsRow(BEAT.n); if (!Q || !r) return 0;
    var c = 0; (Q.packs || []).forEach(function (p) { var bb = rectOf(packsKey(r, true), p.home[0], p.home[1], ox, oy, 0.95, 0); if (!bb) return; wipe(x, packsKey(r, false), packsKey(r, true), bb, beat, u, alpha); c++; });
    return c;
  }
  /* ---------- (24) HIS WARD, (25) HIS TANKS, (26) HIS ANVILS (BOSSES 11/18). THE WARD, THE CISTERN and THE SMITH, the ladder's 16th
     to 18th. Each holds the 'radius' blocks round his place (off a town), his 'marks' painted on street blocks where his reach ends,
     wherever the crew has seen:
     THE WARD (the last clinic, and what is left in it). WHILE HE STANDS nothing heals in his reach: the hours there give no blood back
       (the condition's own elapse, its blood rates held at nothing while it runs, so its bar, its camp and its sums all read the truth);
       his tape and his black cross on its posts where his reach ends. WHEN HE FALLS his clinic's lights are on: in the same blocks the
       blood comes back 'after_mult' times as fast.
     THE CISTERN (every roof worth catching rain off). WHILE HE STANDS his men take water off the crew in his reach: 'take' FOOD (food
       and water are one count, rule 209) every 'every_mins' of the clock there; his tanks up on their stands, chained, his man by each.
       WHEN HE FALLS each tank's tap is open: a stop on its block gives 'give' FOOD, once a day a tank.
     THE SMITH (the last forge that still lights). WHILE HE STANDS nothing is mended in his reach: the hours there mend no armour and
       spend no tape (the same elapse, its mending rate held at nothing); his anvils chained under his scrap. WHEN HE FALLS each anvil
       is anybody's: a stop on its block mends the company's armour whole, once a day an anvil, no tape.
     Battle Brothers: a location's owners hold what is round it (its resources) until it is taken. */
  /* BOSSES 11/29: (29) HIS FAIRWAYS. THE SOIL, the ladder's 20th and act two's first (the golf courses, irrigation already in the ground).
     WHILE HE STANDS his greens are fenced, his flag up and his sprinklers running on grass nobody eats; the first time a day the crew is
     in his reach the number says whose ground. WHEN HE FALLS each fairway is a strip-field: a stop on its block picks 'give' FOOD, once
     a day a field (the tanks' own way). His SOW and YOUR FIELDS at your place are his verb's (home_base.json unlocks, rule 497). */
  /* BOSSES TWO 12/4: (30) HIS SEED BEDS. THE SEED, the ladder's 21st (what was saved from before). WHILE HE STANDS his beds round the
     library are fenced, his envelopes staked at the row ends; the first time a day in his reach the number says HIS SEED. WHEN HE FALLS
     each bed is anybody's: a stop on its block picks 'give' FOOD, once a day a bed (the fairways' own way). His SEED (the plots you
     plant, (31) below) and THE SEED STORE at your place are his verb's (home_base.json unlocks, rule 497). */
  /* BOSSES THREE 12/5: (32) HIS FEED TANKS. THE VAT, the ladder's 22nd (the surviving bioreactors). WHILE HE STANDS his stainless tank
     trailers round the hall are chained, his stencil on each, the culture lit in their sight glasses; the first time a day in his reach the
     number says HIS PROTEIN. WHEN HE FALLS each tank's tap is anybody's: a stop on its block picks 'give' FOOD, once a day a tank (the
     fairways' own way, at volume: three to a bed's two). His CULTURE ((33) below) and THE VAT at your place are his verb's (rule 497). */
  var REACH = ['ward', 'tanks', 'anvils', 'fairways', 'beds', 'vats', 'reefers'], REACH_SALT = { ward: 0x3c6ef372, tanks: 0x5be0cd19, anvils: 0x1f83d9ab, fairways: 0x9b05688c, beds: 0x510e527f, vats: 0x6a09e667, reefers: 0x1b873593 };
  var REACH_FOOD = { tanks: '#7fb2e0', fairways: '#9fc46a', beds: '#b8c46a', vats: '#d8a49c', reefers: '#cfe3f0' };   /* the kinds whose held marks give FOOD after his fall, and the colour it rises in */
  function reachRow(n, k) { var r = row(n); return r && r[k] ? r : null; }
  function reachDown(n, Q) { var h = hs(); return Q.fell != null || !!(h && h.boss.fallen[n]); }
  function reachR(G) { return Math.max(3, G.radius | 0 || 6); }
  function supply(k, n) {   /* the company's wagon (bohemia.supplies.v1, the map's own wagonGet/wagonPut; RUN TWO's counts): add or take,
                               never under nothing; what moved. MEASURED 11/18: RUN TWO's BohemiaOriginStart is not on the map's page */
    if (k === 'water') k = 'food';
    var get = typeof wagonGet === 'function' ? wagonGet : function () { try { return JSON.parse(root.localStorage.getItem('bohemia.supplies.v1') || 'null'); } catch (e) { return null; } };
    var put = typeof wagonPut === 'function' ? wagonPut : function (w) { try { root.localStorage.setItem('bohemia.supplies.v1', JSON.stringify(w)); } catch (e) {} };
    var w = get(); if (!w) return 0;
    var a = w[k] | 0, b = Math.max(0, a + (n | 0)); if (b === a) return 0;
    w[k] = b; put(w);
    try { if (typeof root.__barPaintRead === 'function') root.__barPaintRead(); } catch (e) {}
    return Math.abs(b - a);
  }
  function reachTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    REACH.forEach(function (k) { if (!S[k]) S[k] = {}; });
    DATA.bosses.forEach(function (r) {
      REACH.forEach(function (k) {
        if (!r[k] || S[k][r.n]) return;
        var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
        if (!at || h.boss.fallen[r.n]) return;
        try { if (!FOG.ready) return; } catch (e) { return; }
        var G = r[k], R = reachR(G), c = spots([at.x, at.y], Math.max(2, R - 1), R + 1, Math.max(1, G.marks | 0 || 3), sg ? [sg.x, sg.y] : here(), REACH_SALT[k]);
        S[k][r.n] = { at: [at.x, at.y], marks: c.map(function (q) { return { at: [q.x, q.y], used: null }; }), took: 0, last: null, fell: null, told: null, made: day(), draft: true }; save();
        LAST[k] = { n: r.n, marks: c.length, at: Date.now() };
      });
    });
    wrapElapse();
    plotsTick();   /* (31) your plots pay once a day */
    var me = here(); if (!me || inTown() || fightUp()) return;
    try { if (MEET && MEET.up) return; } catch (e) {}
    var dirty = false, now = clockMins(), d = day();
    REACH.forEach(function (k) {
      for (var n in S[k]) {
        var Q = S[k][n], r = reachRow(n, k); if (!Q || !r || !Q.at) continue;
        var G = r[k], inR = cheb(me[0], me[1], Q.at[0], Q.at[1]) <= reachR(G), down = reachDown(n, Q);
        if (!down && inR && Q.told !== d) {   /* the first time a day the crew is in his reach, the number rises off it: whose ground */
          Q.told = d; dirty = true; RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: G.told || n, col: '#e6dcc4' }); tick();
          LAST.reachTold = { k: k, n: n, at: me.slice(), t: Date.now() }; root.__BOSS_REACH_TOLD = LAST.reachTold; }
        if (k === 'tanks' && !down) {   /* his men take water off you: a count of the clock while you stand in his reach */
          if (!inR) { if (Q.last != null) { Q.last = null; dirty = true; } continue; }
          if (Q.last == null) { Q.last = now; dirty = true; continue; }
          var ev = Math.max(10, G.every_mins | 0 || 180);
          for (var g = 0; g < 24 && now - Q.last >= ev; g++) {
            Q.last += ev; dirty = true;
            var took = supply('food', -(G.take | 0 || 1)); if (!took) continue;
            Q.took = (Q.took | 0) + took;
            RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: fill(G.rise || '-{n} FOOD', { n: took }), col: '#7fb2e0' }); tick();
            LAST.tankTook = { n: n, at: me.slice(), took: took, t: Date.now() }; root.__BOSS_TANK_TOOK = LAST.tankTook;
          }
          continue;
        }
        if (down && (REACH_FOOD[k] || k === 'anvils')) {   /* what he held is anybody's: a stop on its block, once a day each */
          Q.marks.forEach(function (m) {
            if (m.used === d || cheb(m.at[0], m.at[1], me[0], me[1]) > 0) return;
            var got = REACH_FOOD[k] ? supply('food', G.give | 0 || 1) : mendAll();
            m.used = d; dirty = true; if (!got) return;
            RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: fill(G.rise_after || '+{n}', { n: got }), col: REACH_FOOD[k] || '#cfc6b0' }); tick();
            LAST.reachUsed = { k: k, n: n, at: me.slice(), got: got, t: Date.now() }; root.__BOSS_REACH_USED = LAST.reachUsed;
          });
        }
      }
    });
    if (dirty) save();
  }
  /* THE SMITH's anvil, his: the company's armour whole (the condition's own record, every worn piece), no tape */
  function mendAll() {
    var C = root.BohemiaCondition; if (!C || !C.get || !C.KEY) return 0;
    var s = C.get(), n = 0;
    for (var k in s.men) { var m = s.men[k]; if (!m) continue; var a = (m.lostH || 0) + (m.lostB || 0); if (a > 0) { n += a; m.lostH = 0; m.lostB = 0; } }
    if (!n) return 0;
    try { root.localStorage.setItem(C.KEY, JSON.stringify(s)); } catch (e) {}
    try { root.dispatchEvent(new CustomEvent('bohemia:condition', { detail: { mended: n } })); } catch (e) {}
    return Math.round(n);
  }
  /* where the crew stands now: what his reach does to the hours (blood held at nothing or sped up, armour held at nothing) */
  function reachHolds() {
    if (!DATA || !S || bench()) return null;
    var me = here(); if (!me || inTown()) return null;
    var out = null;
    ['ward', 'anvils'].forEach(function (k) {
      for (var n in (S[k] || {})) { var Q = S[k][n], r = reachRow(n, k); if (!Q || !r || !Q.at) continue;
        if (cheb(me[0], me[1], Q.at[0], Q.at[1]) > reachR(r[k])) continue;
        var down = reachDown(n, Q); out = out || {};
        if (k === 'ward') { if (!down) out.blood = 0; else if (out.blood !== 0) out.blood = Math.max(out.blood || 1, +r[k].after_mult || 2); out.ward = n; }
        if (k === 'anvils' && !down) { out.armour = 0; out.smith = n; } }
    });
    return out && (out.blood != null || out.armour != null) ? out : null;
  }
  var ELAPSE_RAW = null;
  function wrapElapse() {
    var C = root.BohemiaCondition; if (!C || typeof C.elapse !== 'function' || !C.RATE || C.__bossReach) return;
    ELAPSE_RAW = C.elapse; C.__bossReach = true;
    C.elapse = function (hours, ctx) {
      var hold = null; try { hold = reachHolds(); } catch (e) { hold = null; }
      if (!hold) return ELAPSE_RAW.apply(this, arguments);
      var R = C.RATE, ks = ['hp_per_hour_march', 'hp_per_hour_camp', 'cook_hp_per_hour', 'armour_per_hour'], keep = {}, out = null;
      ks.forEach(function (k) { keep[k] = R[k]; });
      try {
        if (hold.blood === 0) { R.hp_per_hour_march = 0; R.hp_per_hour_camp = 0; R.cook_hp_per_hour = 0; }
        else if (hold.blood > 1) { R.hp_per_hour_march *= hold.blood; R.hp_per_hour_camp *= hold.blood; R.cook_hp_per_hour *= hold.blood; }
        if (hold.armour === 0) R.armour_per_hour = 0;
        out = ELAPSE_RAW.apply(this, arguments);
      } finally { ks.forEach(function (k) { R[k] = keep[k]; }); }
      LAST.reachElapse = { hours: +hours || 0, hold: hold, healed: out ? out.healed : null, mended: out ? out.mended : null, t: Date.now() }; root.__BOSS_REACH_ELAPSE = LAST.reachElapse;
      return out;
    };
  }
  function reachFell(r, h, k) {
    var G = r[k]; if (!G || !S) return null;
    if (!S[k]) S[k] = {};
    var Q = S[k][r.n]; if (!Q) Q = S[k][r.n] = { at: null, marks: [], took: 0, last: null, fell: null, told: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day(); Q.last = null;
    Q.said = Q.marks.length ? fill(G.card, { marks: Q.marks.length }) : (G.card_none || null);
    save(); LAST.reachFell = { k: k, n: r.n, said: Q.said, at: Date.now() };
    return Q;
  }
  function reachCatchUp() { if (!DATA || !S) return; var h = hs(); if (!h) return;
    REACH.forEach(function (k) { for (var n in (S[k] || {})) { var Q = S[k][n]; if (Q && Q.fell == null && h.boss.fallen[n]) { var r = reachRow(n, k); if (r) reachFell(r, h, k); } } }); }
  function reachKey(G, k, after) { return (G.pic || k) + (after ? '_after' : '_before'); }
  function reachDraw(gx, ox, oy, beat) {
    if (!S) return;
    var h = hs(); LAST.drew.reach = [];
    REACH.forEach(function (k) {
      for (var n in (S[k] || {})) {
        var Q = S[k][n], r = reachRow(n, k); if (!Q || !r) continue;
        var fell = reachDown(n, Q), down = fell && !beatOwed(n), inBeat = !!(BEAT && BEAT.n === n), known = !!(h && h.boss.found[n]);
        Q.marks.forEach(function (m) {
          var q = m.at, vis = seen(q[0], q[1]); if (!vis && !known) return;
          if (inBeat && fell) { LAST.drew.reach.push({ k: k, n: n, at: q.slice(), key: 'beat' }); return; }
          var key = reachKey(r[k], k, down), b = paint(gx, key, q[0], q[1], ox, oy, beat, 0.95, 0, !vis);
          if (b) { LAST.drew.reach.push({ k: k, n: n, at: q.slice(), key: key }); LAST.drew.painted++; } });
      }
    });
  }
  function reachBeat(x, ox, oy, beat, u, alpha) {
    if (!S || !BEAT) return 0; var c = 0;
    REACH.forEach(function (k) {
      var Q = S[k] && S[k][BEAT.n], r = reachRow(BEAT.n, k); if (!Q || !r) return;
      (Q.marks || []).forEach(function (m) { var bb = rectOf(reachKey(r[k], k, true), m.at[0], m.at[1], ox, oy, 0.95, 0); if (!bb) return; wipe(x, reachKey(r[k], k, false), reachKey(r[k], k, true), bb, beat, u, alpha); c++; });
    });
    return c;
  }
  /* ---------- (31) YOUR PLOTS (BOSSES TWO 12/4). THE SEED's verb, the ladder's best: 'save seed, so a harvest repeats without you finding
     one'. Each SEED is a plot on its own block (the verb's mark, drawn as its row's place_after: sprouts), kept for good. Every day the
     map's clock turns, every plot puts its 'give' FOOD in the wagon wherever the company stands, with no stop and no tap; a company that
     was in a town or a fight is paid when it is back on the map, up to 'catch_up_days' days. Battle Brothers keeps food in the wagon and
     sells grain from the farms round a town (its provisions); here the farm is yours, and it is never bought. */
  function plotsN() { return S && S.marks ? S.marks.filter(function (m) { return m.k === 'seed'; }).length : 0; }
  function plotsTick() {
    if (!S || !S.verbs || !S.verbs.seed || !S.plots) return null;
    var n = plotsN(), d = day(); if (!n) return null;
    if (S.plots.paid == null || S.plots.paid > d) { S.plots.paid = d; save(); return null; }
    if (d <= S.plots.paid) return null;
    var me = here(); if (!me || inTown() || fightUp()) return null;
    try { if (MEET && MEET.up) return null; } catch (e) { return null; }
    var V = verbRow('seed').verb, D = V.daily || {}, days = Math.min(d - S.plots.paid, Math.max(1, D.catch_up_days | 0 || 3));
    var got = supply('food', n * (V.give | 0 || 1) * days);
    S.plots.paid = d; S.plots.got = (S.plots.got | 0) + got; save();
    if (got) { RISES.push({ x: me[0], y: me[1], t0: performance.now(), txt: fill(D.rise || '+{n} FOOD', { n: got, plots: n }), col: '#b8c46a' }); tick(); }
    LAST.plotsPaid = { day: d, plots: n, days: days, got: got, at: me.slice(), t: Date.now() }; root.__BOSS_PLOTS_PAID = LAST.plotsPaid;
    return LAST.plotsPaid;
  }
  /* ---------- (33) CULTURE (BOSSES THREE 12/5). THE VAT's verb, the ladder's best: 'culture protein at volume: it feeds a city, and real
     meat becomes a luxury'. At your place (or his hall), once a day: 'cost' batteries of power go into the vat (the purse's own debit, the
     way THE BARBER's bleach is paid) and 'food' FOOD comes out into the wagon. At volume: four food a battery, where the stall sells one
     for two (stall_prices.json). With fewer than 'cost' batteries the band says NO POWER and nothing is taken (a batch dies with the
     power, rule 388's floor). Battle Brothers buys its food on a town's stall, meat the dearest of it, and only where a pig farm or a
     hunting lodge is round the town; here the meat is grown, on power, at your own place. */
  function cultureBatch(V) {
    var cost = V.cost | 0, paid = 0; if (cost < 1) return { food: 0, paid: 0 };   /* the price lives in the row alone (no typed copy for the battery table to chase) */
    try { var p0 = BohemiaPurse.debit(purseGet(), 'electricity', cost, 'a batch in the vat', 'boss-verb:culture:' + day(), day()); paid = (p0 && p0.applied === false) ? 0 : cost; } catch (e) { paid = 0; }
    if (!paid) return { food: 0, paid: 0 };
    var food = supply('food', V.food | 0);
    LAST.culture = { day: day(), paid: paid, food: food, t: Date.now() }; root.__BOSS_CULTURE = LAST.culture;
    return { food: food, paid: paid };
  }
  /* ---------- (35) CHILL (BOSSES FOUR 12/6). THE COLD's verb, the ladder's 23rd: 'chill meat, medicine and culture, which no granary can
     hold'. At your place (or his ice house), once a day: 'cost' batteries of power into the compressor (the purse's own debit) and every
     cut of meat in the stash goes back on ice ('hours' more to keep, never past 'keep_max_h': WORLD 27's cuts turn in a day,
     slices/bohemia_carcass.js chill). Battle Brothers' provisions spoil by the day and nothing in it keeps them; here the cold is a power
     you own. With fewer than 'cost' batteries the band says NO POWER, with no meat NOTHING TO KEEP, and nothing is taken. */
  function chillAll(V) {
    var cost = V.cost | 0, paid = 0, C = root.BohemiaCarcass; if (cost < 1 || !C || !C.chill) return { cuts: 0, paid: 0, hours: 0 };   /* the price lives in the row alone */
    try { var p0 = BohemiaPurse.debit(purseGet(), 'electricity', cost, 'the compressor', 'boss-verb:chill:' + day(), day()); paid = (p0 && p0.applied === false) ? 0 : cost; } catch (e) { paid = 0; }
    if (!paid) return { cuts: 0, paid: 0, hours: 0 };
    var cuts = C.chill((V.hours | 0) * 60, (V.keep_max_h | 0) * 60);
    LAST.chill = { day: day(), paid: paid, cuts: cuts, hours: V.hours | 0, t: Date.now() }; root.__BOSS_CHILL = LAST.chill;
    return { cuts: cuts, paid: paid, hours: V.hours | 0 };
  }
  /* (TREAT) his bag: off a town, once a day, when a man is hurt: every man's blood back and every fresh wound treated the clinic's way
     (the condition's own treat: half its days and half its debuff, once a wound) */
  function hurtNow() { var C = root.BohemiaCondition; if (!C || !C.get) return false; var s = C.get();
    for (var k in s.men) { var m = s.men[k]; if (!m || (C.isDead && C.isDead(k))) continue; if (m.lostHp > 0 || (m.wound && m.wound.left > 0 && !m.wound.treated)) return true; } return false; }
  function treatAll() {   /* CAMP EIGHT: through the one door, his bag is the company's doses */
    var C = root.BohemiaCondition; if (!C || !C.cure) return { men: 0, healed: 0, wounds: 0 };
    var r = C.cure({ hp: 'all', halve: true }); return { men: r.men, healed: Math.round(r.healed), wounds: r.wounds, noMeds: r.noMeds };
  }
  /* ---------- (27) HER CRADLES (BOSSES 11/21). THE MIDWIFE, the ladder's 19th (every birth in the valley goes through her), MET, NEVER
     FOUGHT (WORLD TWO's row 19, 'how': 'meet': arriving at her house is enough). Her 'marks' are houses on street blocks round her house
     where a birth is coming: a dark front, one candle in the window, a pail by the door, painted wherever the crew has seen. Nothing
     hostile: she is a person to reach. WHEN SHE IS MET she hands DELIVER: at one of those houses, once a day, a birth is brought
     through (the window warm, a cradle by the door, kept after a reload) and the valley reads it (CLOUT).
     HIS RULINGS (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md): 'bring a birth through -- AND THIS CLOSES ACT 1' and 'must have a
     relationship and shit before act 1 closes'. So ACT ONE CLOSES on the first birth brought through only when somebody in the valley
     already speaks for you: the standing web's own answer (BohemiaStanding.whoVouches, PEOPLE's: a named person warm on you because
     they saw or heard what you did; nobody invented, no partner chosen, who you can marry stays his). Closing records the day, who
     spoke for you and the births in this file's state, and sends 'bohemia:act-one-closes' for DYNASTY. ONE ACT (Paolo 12/4, rule 510):
     there is no act two, nothing here flips an act and no word of an act is drawn; the record stays as a milestone for the nation game. */
  function cradlesRow(n) { var r = row(n); return r && r.cradles ? r : null; }
  var VOUCH_AT = 0, VOUCH = null;
  function vouched() {   /* who speaks for you now (the standing web), read at most once a second */
    var t = Date.now(); if (t - VOUCH_AT < 1000) return VOUCH; VOUCH_AT = t; VOUCH = null;
    try { if (!root.BohemiaStanding || !BohemiaStanding.whoVouches || typeof ctMindsList !== 'function') return null;
      var vs = BohemiaStanding.whoVouches(ctMindsList(), '@', typeof ctMinuteNow === 'function' ? ctMinuteNow() : clockMins(), { limit: 1 });
      if (vs && vs.length) VOUCH = { who: vs[0].who, value: vs[0].value, rung: vs[0].rung || null, kind: vs[0].kind || null }; } catch (e) { VOUCH = null; }
    return VOUCH;
  }
  function births() { var b = 0; for (var n in (S && S.cradles) || {}) b += (S.cradles[n].births | 0); return b; }
  function actOneCheck(why) {
    if (!S || S.actOne || births() < 1) return S && S.actOne;
    var v = vouched(); if (!v) { LAST.actOneWaits = { births: births(), why: 'nobody speaks for you yet', t: Date.now() }; root.__BOSS_ACT_ONE_WAITS = LAST.actOneWaits; return null; }
    S.actOne = { day: day(), by: 'THE MIDWIFE', with: v.who, value: v.value, births: births(), why: why || 'a birth', draft: true }; save();
    root.__BOSS_ACT_ONE = S.actOne;
    try { root.dispatchEvent(new CustomEvent('bohemia:act-one-closes', { detail: JSON.parse(JSON.stringify(S.actOne)) })); } catch (e) {}
    /* ONE ACT (Paolo 12/4, VAMILY rule 510; PLUMBER NINE C, ask row 867): the floating word 'ACT ONE' that rose over him here is
       gone; Bohemia is one act and nothing closes. The milestone (the day, who spoke for you, the births) is still kept and still
       sent: how you played Bohemia decides your nation (rule 510(d)). */
    return S.actOne;
  }
  function cradlesTick() {
    if (!DATA || !S || bench() || !N()) return;
    var h = hs(); if (!h) return;
    if (!S.cradles) S.cradles = {};
    DATA.bosses.forEach(function (r) {
      if (!r.cradles || S.cradles[r.n]) return;
      var sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign : null, f = h.boss.found[r.n], at = f || (sg && sg.boss);
      if (!at) return;
      try { if (!FOG.ready) return; } catch (e) { return; }
      var G = r.cradles, R = reachR(G), c = spots([at.x, at.y], 2, R, Math.max(1, G.marks | 0 || 3), sg ? [sg.x, sg.y] : here(), 0x6a09e667);
      S.cradles[r.n] = { at: [at.x, at.y], marks: c.map(function (q) { return { at: [q.x, q.y], born: null }; }), births: 0, fell: null, made: day(), draft: true }; save();
      LAST.cradles = { n: r.n, marks: c.length, at: Date.now() };
    });
    if (births() > 0 && !S.actOne) actOneCheck('a birth, and now somebody speaks for you');
  }
  function cradlesFell(r, h) {
    var G = r.cradles; if (!G || !S) return null;
    if (!S.cradles) S.cradles = {};
    var Q = S.cradles[r.n]; if (!Q) Q = S.cradles[r.n] = { at: null, marks: [], births: 0, fell: null, made: day(), draft: true };
    if (Q.fell != null) return Q;
    Q.fell = day(); Q.said = Q.marks.length ? fill(G.card, { marks: Q.marks.length }) : (G.card_none || null);
    save(); LAST.cradlesFell = { n: r.n, said: Q.said, at: Date.now() };
    return Q;
  }
  function cradlesCatchUp() { if (!DATA || !S || !S.cradles) return; var h = hs(); if (!h) return;
    for (var k in S.cradles) { var Q = S.cradles[k]; if (Q && Q.fell == null && h.boss.fallen[k]) { var r = cradlesRow(k); if (r) cradlesFell(r, h); } } }
  function cradlesDraw(gx, ox, oy, beat) {
    if (!S || !S.cradles) return;
    var h = hs(); LAST.drew.cradles = [];
    for (var k in S.cradles) {
      var Q = S.cradles[k], r = cradlesRow(k); if (!Q || !r) continue;
      var known = !!(h && h.boss.found[k]), pic = r.cradles.pic || 'cradles';
      Q.marks.forEach(function (m) {
        var q = m.at, vis = seen(q[0], q[1]); if (!vis && !known) return;
        var key = pic + (m.born != null ? '_after' : '_before'), b = paint(gx, key, q[0], q[1], ox, oy, beat, 0.95, 0, !vis);
        if (b) { LAST.drew.cradles.push({ n: k, at: q.slice(), key: key }); LAST.drew.painted++; } });
    }
  }
  function cradlesBeat() {   /* the meeting's beat glides over the houses where a birth is coming (they change when one is brought through) */
    var Q = S && S.cradles && BEAT && S.cradles[BEAT.n]; return Q ? Q.marks.filter(function (m) { return m.born == null; }).length : 0;
  }
  function cradleBeside(x, y) {
    for (var k in (S && S.cradles) || {}) { var Q = S.cradles[k]; if (!Q || Q.fell == null) continue;
      for (var i = 0; i < Q.marks.length; i++) { var m = Q.marks[i]; if (m.born == null && cheb(m.at[0], m.at[1], x, y) <= 1) return { Q: Q, m: m, n: k }; } }
    return null;
  }
  function deliverAt(V, x, y) {
    var c = cradleBeside(x, y); if (!c) return { births: 0, clout: 0 };
    c.m.born = day(); c.Q.births = (c.Q.births | 0) + 1;
    var got = { births: 1, at: c.m.at.slice(), clout: clout(V.clout | 0 || 25, 'a birth brought through', 'boss-deliver:' + c.m.at.join(',')) };
    save(); got.act = actOneCheck('a birth brought through') ? true : false;
    LAST.delivered = { at: c.m.at.slice(), births: births(), act: got.act, t: Date.now() }; root.__BOSS_DELIVERED = LAST.delivered;
    return got;
  }
  /* (FADE) his razor and his bleach: on a town's doorstep, a battery's worth of real materials, the crew walks in looking sharp and the
     valley's name for you (CLOUT, BohemiaRenown: Battle Brothers' Renown) goes up; once a day */
  function clout(n, why, key) { var R = root.BohemiaRenown; if (!R || !R.add) return 0; var a = R.score(); R.add(n, why, key); return Math.max(0, R.score() - a); }
  function fadeUp(V) {
    var cost = V.cost | 0 || 1, paid = 0;
    try { var p0 = BohemiaPurse.debit(purseGet(), 'electricity', cost, 'a fade and the bleach', 'boss-verb:fade:' + day(), day()); paid = (p0 && p0.applied === false) ? 0 : cost; } catch (e) { paid = 0; }
    if (!paid) return { clout: 0, paid: 0 };
    return { clout: clout(V.clout | 0 || 25, 'a fresh fade', 'boss-fade:' + day()), paid: paid };
  }
  /* (MARK) his needles: at your place, one man a day takes the company's mark for good, and the valley reads it (CLOUT, once a man) */
  function homeNear(x, y) { try { var r = BohemiaHomeMap.rec(); return !!(r && r.planted && cheb(r.planted.x | 0, r.planted.y | 0, x, y) <= 2); } catch (e) { return false; } }   /* on its doorstep: his place is a town on the map, its own blocks not walked */
  function unmarked() {   /* the company as the condition lists it (its members: YOU, the men, the hired), a fight seen or not */
    var C = root.BohemiaCondition; if (!C || !C.get) return null; var have = (S.verbs.mark && S.verbs.mark.men) || [], L = [];
    try { L = C.members ? C.members() : []; } catch (e) { L = []; }
    if (!L.length) { var s = C.get(); for (var k0 in s.men) L.push({ key: k0, man: { name: (s.men[k0] && s.men[k0].shown) || k0 } }); }
    for (var i = 0; i < L.length; i++) { var e = L[i]; if (!e || !e.key || have.indexOf(e.key) >= 0) continue; try { if (C.isDead && C.isDead(e.key)) continue; } catch (x) {} return { k: e.key, name: (e.man && e.man.name) || e.key }; }
    return null; }
  function markMan(V) { var u = unmarked(); if (!u) return { name: null, clout: 0 };
    if (!S.verbs.mark.men) S.verbs.mark.men = []; S.verbs.mark.men.push(u.k);
    return { name: u.name, clout: clout(V.clout | 0 || 50, 'the company\'s mark', 'boss-mark:' + u.k), men: S.verbs.mark.men.length }; }
  /* (TRACK) his dog walks with you: while a boss's sign is out and unread, it finds the trail to it (the fog lifts on the sign and along
     the way there); once a day */
  function trackSign(h) {
    var hh = hs(), sg = hh && hh.boss.sign; if (!sg) return { blocks: 0 };
    var p = null; try { p = cityRoute(h[0], h[1], sg.x, sg.y); } catch (e) { p = null; }
    var n0 = 0; try { if (typeof fogReveal === 'function') { var was = []; (p || []).concat([[sg.x, sg.y]]).forEach(function (q) { was.push([q[0], q[1], seen(q[0], q[1])]); });
      fogReveal(sg.x, sg.y, 1.5); (p || []).forEach(function (q, i) { if (i % 2 === 0) fogReveal(q[0], q[1], 0.6); });
      was.forEach(function (w) { if (!w[2] && seen(w[0], w[1])) n0++; }); }
      if (typeof fogSave === 'function') fogSave(); } catch (e) { LAST.err = String(e && e.message || e); }
    S.track = { n: sg.n, at: [sg.x, sg.y], day: day(), blocks: p ? p.length - 1 : cheb(h[0], h[1], sg.x, sg.y) };
    return { blocks: S.track.blocks, at: [sg.x, sg.y], lifted: n0, n: sg.n };
  }

  /* ---------- (14) WHAT HE GIVES STANDS IN YOUR SETTLEMENT (BOSSES 11/10, VAMILY rule 445, ask line 571; Paolo: 'what the bosses give us
     after they die... everything will be in our own custom settlement that we build from the ground up'). The boss still changes the map
     his own way; the thing he hands you (his verb's hand: his fuel, his map, his hook) goes to the place you planted through HOME BASE's
     ONE seam, BohemiaHomeMap.give({id: 'prize:<verb>', kind: 'prize', name, pic, from, says}), never placed here: before you plant it
     waits and the seam says so, planting places it. HOME BASE hands the prizes its own table lists (records/target/bb/home_base.json
     prizes: THE POT's, THE TAP's, THE FILTER's, with what they pay the bill) from this file's state; this hands the rest, in the same
     shape and under the same id, so the two never make two of one thing (the seam's same id twice is one thing). */
  function prizes() {
    if (!DATA || !S || !S.verbs || bench()) return 0;
    var M = root.BohemiaHomeMap, HD = null; try { HD = HOME.data; } catch (e) { HD = null; } if (!M || !M.give || !HD) return 0;
    var theirs = HD.prizes || {}, n = 0;
    for (var id in S.verbs) {
      if (theirs[id]) continue;   /* HOME BASE's own table hands it */
      var r = verbRow(id), Hd = r && r.verb && r.verb.hand; if (!Hd) continue;
      /* BOSSES 11/18: a hand that is a person (his nurse, his keeper, his apprentice) moves in: kind 'person' through the same seam, one
         of the people who live there, seen on CAM 3 THE PEOPLE (a lot takes things; the twelve are full by the fifteenth boss) */
      var Pn = Hd.person || null, pic = Hd.pic ? 'boss_places/' + String(Hd.pic).replace(/[^\w.]/g, '') : null;
      var res = null; try { res = M.give(Pn ? { id: 'prize:' + id, kind: 'person', name: Pn.name, look: Pn.look || null, pic: pic, from: r.n, says: Pn.says || null, day: S.verbs[id].day | 0 }
        : { id: 'prize:' + id, kind: 'prize', name: Hd.name, pic: pic, from: r.n, says: Hd.line || null, day: S.verbs[id].day | 0 }); } catch (e) { res = null; }
      if (res && res.ok && !res.again) { n++; LAST.given = (LAST.given || []).concat([{ id: id, from: r.n, waiting: !!res.waiting, t: Date.now() }]).slice(-12); root.__BOSS_GIVEN = LAST.given; }
    }
    return n;
  }
  /* where his thing is now, for her card: standing at your place, waiting for one, or not handed yet */
  function prizeWhere(id) {
    try { var rec = root.BohemiaHomeMap && BohemiaHomeMap.rec && BohemiaHomeMap.rec(); if (!rec) return null; var k = 'prize:' + id;
      if ((rec.things || []).some(function (t) { return t.id === k; })) return 'placed';
      if ((rec.waiting || []).some(function (t) { return t.id === k; })) return 'waiting'; } catch (e) {}
    return null;
  }

  /* the walk refuses a shut street (the map's own walk, wrapped the way WORLD 7's shut roads wrap it; nothing shut on the bench) */
  if (typeof root.cityWalkable === 'function') {
    RAW_WALK = root.cityWalkable;
    root.cityWalkable = function (x, y) { if (shutAt(x, y) || lockAt(x, y) || mineShut(x, y) || wagonAt(x, y)) return false; if (blownAt(x, y)) return true; return RAW_WALK(x, y); };   /* (15) his gates at night, (16) a mine you spotted, and a hole you blew */
  }

  /* (22) a town in his ink does not open to you: the map's one door into a town (loopOpenTown, wrapped the way cityWalkable is) refuses
     at its gate; you walk up to it and nobody lets you in. Never your own place, never in a fight's own coming home. */
  if (typeof root.loopOpenTown === 'function') {
    var RAW_OPEN = root.loopOpenTown;
    root.loopOpenTown = function (t) { try { if (t && inkRefuses(t)) return false; } catch (e) {} return RAW_OPEN.apply(this, arguments); };
  }
  /* (17) the map's own minutes a block costs: his nails three times, his road after him faster than plain ground (cityStepMins
     wrapped the way cityWalkable is; the walk by minutes and the clock both read it) */
  if (typeof root.cityStepMins === 'function') {
    RAW_STEP = root.cityStepMins;
    root.cityStepMins = function (x, y) { var m = RAW_STEP(x, y), k = nailAt(x, y); return k === 1 ? m * NAIL_SLOW : k === 2 ? m * NAIL_FAST : m; };
  }

  /* ---------- (1) drawing: his place painted, what changed, the blocks you used a verb on ---------- */
  function ppc() { try { var r = cv.getBoundingClientRect(); return r.width ? CVW / r.width : 1; } catch (e) { return 1; } }   /* canvas px a CSS px */
  function pic(key, beat) { var P = PICS && PICS[key]; if (!P) return null; var im = IMG[P.frames[beat % P.frames.length]]; return im && im.complete && im.naturalWidth ? { P: P, im: im } : null; }
  function dark(im) {   /* before he is known, a dark shape through the static: the same picture, near black (seen from the road) */
    var k = im.src; if (DARK[k]) return DARK[k];
    var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; var x = c.getContext('2d');
    x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(12,10,8,0.86)'; x.fillRect(0, 0, c.width, c.height);
    DARK[k] = c; return c;
  }
  /* where a picture stands on a block: its ground centre on the block's (offx/offy in blocks, a verb's mark sits off his men's feet) */
  function rectOf(key, x, y, ox, oy, wide, minCss, offx, offy) {
    var P = PICS && PICS[key]; if (!P) return null;
    var p = iso(x, y, ox, oy), w = Math.max(TW * wide, minCss * ppc()), sc = w / P.plate;
    return { x: Math.round(p.sx + (offx || 0) * TW - P.bx * sc), y: Math.round(p.sy + TH / 2 + (offy || 0) * TH - P.by * sc), w: Math.round(P.w * sc), h: Math.round(P.h * sc) };
  }
  function paint(gx, key, x, y, ox, oy, beat, wide, minCss, dk, offx, offy) {
    var q = pic(key, beat), b = rectOf(key, x, y, ox, oy, wide, minCss, offx, offy); if (!q || !b) return null;
    var W = 390, H = 736; try { W = CVW; H = CVH; } catch (e) {}
    if (b.x > W || b.y > H || b.x + b.w < 0 || b.y + b.h < 0) return null;
    gx.imageSmoothingEnabled = b.w < q.P.w; gx.drawImage(dk ? dark(q.im) : q.im, b.x, b.y, b.w, b.h); gx.imageSmoothingEnabled = false;
    return { x: b.x, y: b.y, w: b.w, h: b.h };
  }
  function plate(gx, t, sx, sy, col) {
    var f = 'monospace'; try { if (typeof FACE === 'function') f = FACE('casing'); } catch (e) {}
    var k = ppc(), px = Math.round(10 * k); gx.font = '700 ' + px + 'px ' + f; var w = Math.ceil(gx.measureText(t).width) + Math.round(8 * k), hh = Math.round(14 * k);
    gx.fillStyle = 'rgba(10,8,6,0.82)'; gx.fillRect(Math.round(sx - w / 2), Math.round(sy), w, hh);
    gx.fillStyle = col; gx.textBaseline = 'top'; gx.fillText(t, Math.round(sx - w / 2 + 4 * k), Math.round(sy + 2 * k));
  }
  /* (6) his place's name once he is down: no box, no colour, small and quiet under the place itself, and only when it is close */
  function quiet(gx, t, sx, sy) {
    var f = 'monospace'; try { if (typeof FACE === 'function') f = FACE('casing'); } catch (e) {}
    var k = ppc(); gx.font = '400 ' + Math.round(9 * k) + 'px ' + f; gx.textAlign = 'center'; gx.textBaseline = 'top';
    gx.lineJoin = 'round'; gx.lineWidth = Math.max(2, Math.round(3 * k)); gx.strokeStyle = 'rgba(10,8,6,0.8)'; gx.strokeText(t, Math.round(sx), Math.round(sy));
    gx.fillStyle = 'rgba(232,220,196,0.72)'; gx.fillText(t, Math.round(sx), Math.round(sy)); gx.textAlign = 'start';
  }
  /* (6) where his place is painted: the building block beside the door he fought at; a boss WORLD TWO stood on a plain street gets
     the nearest building block behind that street (up the screen first), so his own men never stand on the change */
  var NEXT = [[-1, -1], [0, -1], [-1, 0], [1, -1], [-1, 1], [1, 0], [0, 1], [1, 1]];
  function placeAt(at) {
    if (at.bx != null && (at.bx !== at.x || at.by !== at.y)) return [at.bx, at.by];
    /* FIXES TEN 12/6 (rule 533(c)): never on another place's own block (MEASURED: THE POT's painting on THE MOB MUSEUM's block) */
    var onPlace = function (x, y) { try { return !!(typeof root.loopTownAt === 'function' && root.loopTownAt(x, y, 0)); } catch (e) { return false; } };
    for (var i = 0; i < NEXT.length; i++) { var x = at.x + NEXT[i][0], y = at.y + NEXT[i][1]; if (!walk(x, y) && dist(x, y) && !onPlace(x, y)) return [x, y]; }
    /* BOSSES 4 (measured 11/3, the six-boss gate, A5i): a boss WORLD TWO stood past the valley's edge (THE FILTER at 51,-6) has no
       building beside him, and his place was painted under his own men; it stands on the block behind him (up the screen) instead */
    return [at.x - 1, at.y - 1];
  }
  /* what a verb leaves on the block it was used on: its row's own place_after (records/target/bb/boss_act_one.json). BOSSES 12/4: this
     was a list typed here by hand, and THE SOIL's SOW was never added to it, so every SOW drew THE FILTER's water ('clean') and not his
     seed tray; the data is the one place now (rule 495(b)) */
  function propOf(id) { var r = verbRow(id); return (r && r.verb && r.verb.place_after) || 'clean'; }
  var MARK_OFF = [0.34, 0.16];

  /* ---------- (5) THE MOMENT HE FALLS: the camera, the change over his men, then her line ---------- */
  var BEAT = null, UB = null, OV = null, RAF = 0, LEADCAM = null;
  var LEAD_MS = { go: 1000, hold: 1500, back: 800 }, LEAD_PH = ['go', 'hold', 'back'];
  function leadAt(ph) { return ph === 'hold' ? LEAD_MS.go : ph === 'back' ? LEAD_MS.go + LEAD_MS.hold : 0; }
  function leadCam(r, f) {
    var miss = function (why) { LAST.leadMiss = { n: r.n, why: why, t: Date.now() }; return false; };
    try { if (MODE !== 'city' || bench()) return miss('not on the map (' + MODE + ')'); } catch (e) { return miss('no map'); }
    try { if (townTurn() || fightUp()) return miss('a town or a fight'); } catch (e) {}   /* never under a town's screen or a fight */
    var at = placeAt(f), cam = camGo(at[0], at[1], LEAD_MS.go); if (!cam) return miss('the camera: ' + (LAST.camErr || 'none'));
    /* the sign tells you where he is, so his door is seen (one block round his place; his fall reveals more). MEASURED 11/27 on THE
       SURVEYOR: the camera held on black, the fog and his static over his place; now his place stands in his static, and his side
       forgets it again the moment the crew walks, by his own rule (holeForget) */
    try { if (typeof fogReveal === 'function') fogReveal(at[0], at[1], 1); } catch (e) {}
    LEADCAM = { n: r.n, r: r, x: at[0], y: at[1], t0: performance.now(), cam: cam, phase: 'go' };
    LAST.leadCam = { n: r.n, at: at, started: Date.now(), phases: ['go'], done: null, draft: true }; root.__BOSS_LEAD_CAM = LAST.leadCam;
    tick(); return true;
  }
  function leadStep(now) {
    var C = LEADCAM; if (!C) return;
    /* MEASURED 11/26 (THE POT, the demo upright): the crew walked into a camp while the camera was at his place, and the town's screen
       covered the whole move. A town or a fight that opens mid-move cuts it; it plays again the next time his card is due on the map */
    var cut = false; try { cut = townTurn() || fightUp() || MODE !== 'city'; } catch (e) {}
    if (cut) { LEADCAM = null; LAST.leadCam.cut = Date.now(); root.__BOSS_LEAD_CAM = LAST.leadCam; var Lc = lead(C.n); Lc.ledCam = 0; Lc.thingDue = true; save(); camBack(); return; }
    if (C.cam && !C.camDone) C.camDone = C.cam.step(now);
    var t = now - C.t0, ph = t < LEAD_MS.go ? 'go' : t < LEAD_MS.go + LEAD_MS.hold ? 'hold' : 'back';
    var i0 = LEAD_PH.indexOf(C.phase), i1 = LEAD_PH.indexOf(ph);
    if (i1 > i0 + 1) { i1 = i0 + 1; ph = LEAD_PH[i1]; C.t0 = now - leadAt(ph); }   /* rule 480(c): every phase drawn at least once */
    if (ph !== C.phase) { C.phase = ph; LAST.leadCam.phases.push(ph);
      if (ph === 'back') { var h = null; try { h = [city.x, city.y]; } catch (e) {} C.cam = h ? camGo(h[0], h[1], LEAD_MS.back) : null; C.camDone = !C.cam; } }
    if (C.phase === 'back' && now - C.t0 >= LEAD_MS.go + LEAD_MS.hold + LEAD_MS.back) {
      LEADCAM = null; LAST.leadCam.done = Date.now(); root.__BOSS_LEAD_CAM = LAST.leadCam; camBack();
      try { thing(C.r); } catch (e) { LAST.err = String(e && e.message || e); }   /* now his card is read out */
    }
  }
  var HUSH = 0, HUSH_MS = 60000;   /* after the thing lands, a minute with nobody stopping you: he sees the map changed and tries the power (the next asker waits) */
  var BEAT_MS = { glide: 900, hold: 700, wipe: 1000, show: 1300 };
  function beatT() { var M = BEAT_MS; return M.glide + M.hold + M.wipe + M.show; }
  var BEAT_PH = ['glide', 'hold', 'wipe', 'show'];
  function beatAt(ph) { var M = BEAT_MS; return ph === 'hold' ? M.glide : ph === 'wipe' ? M.glide + M.hold : ph === 'show' ? M.glide + M.hold + M.wipe : 0; }
  function camGo(x, y, ms) {   /* the map's camera to block (x, y), never farther out than he is (the map fit's own maths, __THE_MAP_FITS_YOUR_JOBS__) */
    try {
      if (MODE !== 'city') return null;
      if (typeof STREET !== 'undefined' && STREET.mult > 1) { STREET.mult = 1; try { streetLeft(); } catch (e) {} }
      try { MAP_FIT.n++; if (MAP_FIT.raf) { cancelAnimationFrame(MAP_FIT.raf); MAP_FIT.raf = 0; } } catch (e) {}
      var m = (om.n - 1) / 2, z0 = CZOOM, zb = zoomBounds();
      var zNeed = 78 * ppc() / TW0;   /* a block about 78 points: his place a quarter of the phone's width */
      var z1 = Math.max(zb[0], Math.min(zb[1] * 0.999, Math.max(z0, zNeed)));
      var c1 = camWorld(); c1 = { x: c1.x / z0, y: c1.y / z0 };
      var F0 = mapFocusRead(true).fo, W0 = { x: c1.x - (panX - F0.x) / z0, y: c1.y - (panY - F0.y) / z0 };
      var W1 = { x: (x - y) * TW0 / 2, y: (x + y - 2 * m) * TH0 / 2 - TH0 * 0.6 };   /* the place's middle, a little above its ground */
      try { camLetGo(); } catch (e) {}
      var t0 = performance.now(), C = { z0: z0, z1: z1, at: [x, y] };
      C.step = function (now) {
        var u = Math.min(1, (now - t0) / ms), e = u * u * (3 - 2 * u), z = Math.exp(Math.log(z0) + (Math.log(z1) - Math.log(z0)) * e), F = mapFocusRead(false).fo;
        CZOOM = z; TW = TW0 * z; TH = TH0 * z;
        panX = (c1.x - (W0.x + (W1.x - W0.x) * e)) * z + F.x; panY = (c1.y - (W0.y + (W1.y - W0.y) * e)) * z + F.y; clampPan();
        return u >= 1;
      };
      return C;
    } catch (e) { LAST.camErr = String(e && e.message || e); return null; }
  }
  function camBack() { try { camHold(); } catch (e) {} try { render(); } catch (e) {} }   /* the camera keeps the crew again */
  function paintKey(r, down) { return ((r.place && r.place.paint) || 'kitchen') + (down ? '_after' : '_before'); }
  function beatStart(r) {
    var h = hs(), f = h && h.boss.found[r.n]; if (!f || !PICS || !PICS[paintKey(r, true)] || !canTalk()) return false;
    try { if (MODE !== 'city') return false; } catch (e) { return false; }
    var at = placeAt(f);
    BEAT = { n: r.n, r: r, x: at[0], y: at[1], t0: performance.now(), cam: camGo(at[0], at[1], BEAT_MS.glide), phase: 'glide' };
    LAST.beat = { n: r.n, at: at, started: Date.now(), cam: BEAT.cam ? { z0: BEAT.cam.z0, z1: BEAT.cam.z1 } : null, phases: ['glide'], done: null, draft: true };
    root.__BOSS_BEAT = LAST.beat;
    tick(); return true;
  }
  /* a fallen boss's change waits for his camera: owed until the tape tracks in (the wipe), or until her card came without one (11/10:
     the map drew once between the fall and the beat, and his change was gone before the camera got there) */
  function beatOwed(n) { var L = S && S.lead && S.lead[n]; if (!L || !L.afterDue || L.beatDone) return false; return !(BEAT && BEAT.n === n && (BEAT.phase === 'wipe' || BEAT.phase === 'show')); }
  function beatPhase(t) { var M = BEAT_MS; return t < M.glide ? 'glide' : t < M.glide + M.hold ? 'hold' : t < M.glide + M.hold + M.wipe ? 'wipe' : 'show'; }
  function beatEnd() {
    var B = BEAT; BEAT = null; if (!B) return;
    var L = lead(B.n); L.beatDone = day() + 1; save();
    LAST.beat.done = Date.now(); root.__BOSS_BEAT = LAST.beat;
    try { talkTick(); } catch (e) { LAST.err = String(e && e.message || e); }
  }
  /* one frame loop while a beat or a verb's change plays: the map re-drawn each frame, this lane's glass painted from draw() */
  function tick() {
    if (RAF) return;
    RAF = requestAnimationFrame(function step(now) {
      RAF = 0;
      if (LEADCAM) leadStep(now);
      if (BEAT) { if (BEAT.cam && !BEAT.camDone) BEAT.camDone = BEAT.cam.step(now); var ph = beatPhase(now - BEAT.t0);
        /* rule 480(c), BOSSES 11/26 (measured on the slowed phone, THE BARBER: one frame was longer than the whole hold, and the beat went
           glide > wipe with his place never held on the glass): a phase is drawn at least once. A frame that would skip one steps to the
           next phase only, and the beat's clock is set to that phase's start, so a slow phone sees every phase, a little later */
        var i0 = BEAT_PH.indexOf(BEAT.phase), i1 = BEAT_PH.indexOf(ph);
        if (i1 > i0 + 1) { i1 = i0 + 1; ph = BEAT_PH[i1]; BEAT.t0 = now - beatAt(ph); BEAT.caught = (BEAT.caught | 0) + 1; LAST.beat.caught = BEAT.caught; }
        if (ph !== BEAT.phase) { BEAT.phase = ph; LAST.beat.phases.push(ph); } }
      try { render(); } catch (e) {}
      if (BEAT && now - BEAT.t0 >= beatT()) beatEnd();
      if (UB && now - UB.t0 >= UB_MS) { UB = null; LAST.useBeat.done = Date.now(); }
      if (RISES.length && RISES.every(function (q) { return now - q.t0 >= 1800; })) RISES = [];
      if (BEAT || UB || LEADCAM || RISES.length) RAF = requestAnimationFrame(step); else { ovOff(); try { render(); } catch (e) {} }
    });
  }
  function ov() {
    var c = null; try { c = cv; } catch (e) { return null; } if (!c) return null;
    if (!OV) { OV = document.createElement('canvas'); OV.id = 'bossbeat'; OV.setAttribute('aria-hidden', 'true'); OV.style.cssText = 'position:fixed;pointer-events:none;z-index:60'; document.body.appendChild(OV); }
    var r = c.getBoundingClientRect();
    if (OV.width !== CVW || OV.height !== CVH) { OV.width = CVW; OV.height = CVH; }
    OV.style.left = r.left + 'px'; OV.style.top = r.top + 'px'; OV.style.width = r.width + 'px'; OV.style.height = r.height + 'px'; OV.style.display = 'block';
    return OV;
  }
  function ovOff() { if (OV) { try { OV.getContext('2d').clearRect(0, 0, OV.width, OV.height); } catch (e) {} OV.style.display = 'none'; } }
  /* the change, on the tape: everything above the tracking line is AFTER, everything under it still BEFORE; the line itself is a
     few rows of the after picture slipped sideways and one pale scanline (it tracks in, the analog horror way, on the beat) */
  function wipe(x, fromKey, toKey, b, beat, u, alpha) {
    var A = pic(toKey, beat), Bf = fromKey ? pic(fromKey, beat) : null; if (!A) return;
    x.save(); x.globalAlpha = alpha; x.imageSmoothingEnabled = true;
    if (Bf && u < 1) x.drawImage(Bf.im, b.x, b.y, b.w, b.h);
    var cut = Math.round(b.h * u);
    if (cut > 0) { var sy = Math.round(A.P.h * u); x.drawImage(A.im, 0, 0, A.P.w, Math.max(1, sy), b.x, b.y, b.w, Math.max(1, cut)); }
    if (u > 0 && u < 1) {
      var k = ppc(), band = Math.max(3, Math.round(5 * k)), rows = Math.max(1, Math.round(band / Math.max(1, Math.round(k))));
      for (var i = 0; i < rows; i++) {
        var yy = b.y + cut + i * Math.round(k), syy = Math.min(A.P.h - 1, Math.round((cut + i * Math.round(k)) / b.h * A.P.h)), j = ((i * 7 + beat * 3) % 5 - 2) * Math.round(2 * k);
        x.drawImage(A.im, 0, syy, A.P.w, 1, b.x + j, yy, b.w, Math.max(1, Math.round(k)));
      }
      x.globalAlpha = alpha * 0.55; x.fillStyle = '#d8d0bc'; x.fillRect(b.x - Math.round(3 * k), b.y + cut, b.w + Math.round(6 * k), Math.max(1, Math.round(k)));
    }
    x.restore();
  }
  function ovPaint(ox, oy, beat) {
    if (!BEAT && !UB && !RISES.length) return;
    var o = ov(); if (!o) return; var x = o.getContext('2d'); x.clearRect(0, 0, o.width, o.height);
    var now = performance.now();
    try { if (RISES.length) risesPaint(x, ox, oy); } catch (e) { LAST.err = String(e && e.message || e); }   /* (9) a bolt's number */
    if (BEAT) {
      var t = now - BEAT.t0, M = BEAT_MS, r = BEAT.r, b = rectOf(paintKey(r, true), BEAT.x, BEAT.y, ox, oy, 1.3, 64);
      if (b) {
        var u = Math.max(0, Math.min(1, (t - M.glide - M.hold) / M.wipe)), fade = Math.max(0, Math.min(1, (beatT() - t) / 500));
        try { LAST.beat.checkpoints = groundBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }
        try { LAST.beat.pipe = pipeBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (9) his pipe rolls over to taps */
        try { LAST.beat.machines = machinesBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (10) his machines drop */
        try { LAST.beat.drums = darkBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (11) his drums go to the neighbours */
        try { LAST.beat.posts = holeBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (12) the signs go back up */
        try { LAST.beat.riggers = riggersBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }
        try { LAST.beat.gates = curfewBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (15) his gates cut */
        try { LAST.beat.mines = minesBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (16) his mines dug up */
        try { LAST.beat.nails = nailsBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (17) his nails swept */
        try { LAST.beat.wagon = wagonBeat(x, ox, oy, beat, u, fade); LAST.beat.collectors = toothBeat(x, ox, oy, beat, u, fade); LAST.beat.charts = lensBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (18) (19) (20) */   /* (13) the people he kept come down */   /* (8) his checkpoints roll open on the same tape */
        try { LAST.beat.line = lineBeat(x, ox, oy, beat, u, fade); LAST.beat.ink = inkBeat(x, ox, oy, beat, u, fade); LAST.beat.packs = packsBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (21) (22) (23) */
        try { LAST.beat.reach = reachBeat(x, ox, oy, beat, u, fade); } catch (e) { LAST.err = String(e && e.message || e); }   /* (24) (25) (26) */
        try { LAST.beat.cradles = cradlesBeat(); } catch (e) { LAST.err = String(e && e.message || e); }   /* (27) */
        wipe(x, paintKey(r, false), paintKey(r, true), b, beat, u, fade);
        LAST.beat.rect = { x: b.x, y: b.y, w: b.w, h: b.h, cssW: Math.round(b.w / ppc()) }; LAST.beat.u = Math.round(u * 100) / 100;
        try { var F = mapFocus(); LAST.beat.focus = [Math.round(F.x), Math.round(F.y)]; LAST.beat.mid = [Math.round(b.x + b.w / 2), Math.round(b.y + b.h / 2)]; } catch (e) {}
      }
    }
    if (UB) {
      var tu = now - UB.t0, bm = rectOf(UB.to, UB.x, UB.y, ox, oy, 0.36, 22, MARK_OFF[0], MARK_OFF[1]);
      if (bm) wipe(x, UB.from, UB.to, bm, beat, Math.min(1, tu / 700), Math.max(0, Math.min(1, (UB_MS - tu) / 300)));
      /* the number rises off his men, where they stand */
      var p = iso(UB.x, UB.y, ox, oy), k = ppc(), e = Math.min(1, tu / 1600), a = tu < 1400 ? 1 : Math.max(0, (UB_MS - tu) / (UB_MS - 1400));
      var f = 'monospace'; try { if (typeof FACE === 'function') f = FACE('casing'); } catch (er) {}
      x.save(); x.globalAlpha = a; x.font = '400 ' + Math.round(12 * k) + 'px ' + f; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
      var ty = Math.round(p.sy - TH * 0.6 - 18 * k - e * 34 * k);
      x.lineWidth = Math.round(4 * k); x.strokeStyle = 'rgba(10,8,6,0.9)'; x.strokeText(UB.rise, Math.round(p.sx), ty);
      x.fillStyle = UB.id === 'cook' ? '#9fd08a' : (UB.id === 'open' || UB.id === 'climb' || UB.id === 'pick') ? '#f2c56a' : (UB.id === 'blow' || UB.id === 'weld' || UB.id === 'press') ? '#e6c46a' : UB.id === 'look' ? '#e6dcc4' : UB.id === 'burn' ? '#f2a46a' : UB.id === 'survey' ? '#e6dcc4' : '#bfeae2'; x.fillText(UB.rise, Math.round(p.sx), ty); x.restore();
      LAST.useBeat.drawn = { rise: UB.rise, at: [Math.round(p.sx), ty], mark: bm ? [bm.x, bm.y, bm.w, bm.h] : null };
    }
  }
  /* (7) a verb used: the change plays where he stands and the number rises off his men */
  var UB_MS = 2200;
  function useBeat(id, at, rise) {
    UB = { id: id, x: at[0], y: at[1], t0: performance.now(), rise: rise, from: id === 'open' ? 'main_before' : null, to: propOf(id) };
    LAST.useBeat = { id: id, at: at.slice(), rise: rise, started: Date.now(), done: null, draft: true };
    root.__BOSS_USE_BEAT = LAST.useBeat;
    tick();
  }

  /* ---------- (1) drawing: his place painted, what changed, the blocks you used a verb on ---------- */
  function draw(ox, oy) {
    if (!sync() || !DATA) { loadData(); return; }
    if (!PICS) loadData();
    var gx = null; try { gx = g; } catch (e) { return; }
    var h = hs(); LAST.drew = { places: [], marks: 0, mains: 0, painted: 0, pixelRows: 0, plates: 0 };
    if (bench()) return;
    try { rumours(); } catch (e) {}
    var beat = 0; try { beat = mapArtBeat(); } catch (e) {}
    gx.save();
    try {
      /* once THE TAP is down: the shut mains he has seen, near him only (the three nearest within eight blocks, a little faded: 11/3, six
         within twelve were more marks round him than the changed place itself), never the whole valley */
      if (S.verbs.open) { var me = here() || [0, 0]; gx.globalAlpha = 0.8;
        mains().filter(function (m) { return !marked('open', m[0], m[1]) && seen(m[0], m[1]) && cheb(m[0], m[1], me[0], me[1]) <= 8 && !onPipe(m[0], m[1]); })
          .sort(function (a, b) { return cheb(a[0], a[1], me[0], me[1]) - cheb(b[0], b[1], me[0], me[1]); }).slice(0, 3)
          .forEach(function (m) { if (paint(gx, 'main_before', m[0], m[1], ox, oy, 0, 0.32, 18, false, MARK_OFF[0], MARK_OFF[1])) LAST.drew.mains++; }); gx.globalAlpha = 1; }
      /* the blocks a verb was used on: the thing it left, off his men's feet (the old 9-second plate is gone: the number rises off them instead) */
      S.marks.forEach(function (m) {
        if (UB && UB.x === m.x && UB.y === m.y && UB.to === propOf(m.k)) return;   /* still playing on his glass */
        var b = paint(gx, propOf(m.k), m.x, m.y, ox, oy, beat, 0.36, 22, false, MARK_OFF[0], MARK_OFF[1]); if (!b) return; LAST.drew.marks++; LAST.drew.painted++;
      });
      try { groundTick(); groundDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (8) his checkpoints, under his place */
      try { pipeTick(); pipeDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (9) his pipe */
      try { machinesTick(); machinesDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (10) his machines */
      try { darkTick(); darkDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (11) his dark and his drums */
      try { holeTick(); holeDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (12) his hole and his sign poles */
      try { riggersTick(); riggersDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (13) his riggers, then the people he kept */
      try { curfewTick(); curfewDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (15) his gates, chained at night */
      try { minesTick(); minesDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (16) his mines, the ones you spotted */
      try { nailsTick(); nailsDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (17) his nails, then his road */
      try { wagonTick(); wagonDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (18) his wagon on its road */
      try { toothDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (19) his collectors at the gates */
      try { lensTick(); lensDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (20) his haze by day */
      try { inkTick(); inkDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (22) his ink, the gates he holds */
      try { lineTick(); lineDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (21) his line across the streets */
      try { packsTick(); packsDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (23) his packs at night */
      try { reachTick(); reachDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (24) (25) (26) his ward, his tanks, his anvils */
      try { cradlesTick(); cradlesDraw(gx, ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }   /* (27) her cradles */
      DATA.bosses.forEach(function (r) {
        var f = h.boss.found[r.n], sg = (h.boss.sign && h.boss.sign.n === r.n) ? h.boss.sign.boss : null, at = f || sg; if (!at) return;
        var pa = placeAt(at), bx = pa[0], by = pa[1];
        var down = !!h.boss.fallen[r.n], known = !!f, inBeat = !!(BEAT && BEAT.n === r.n), key = paintKey(r, down && !inBeat);
        var b = paint(gx, key, bx, by, ox, oy, beat, 1.3, 64, !known && !seen(bx, by)); if (!b) return;
        LAST.drew.painted++;
        if (known && !down) { plate(gx, (r.place && r.place.name) || r.n, b.x + b.w / 2, b.y + 2, '#ffb27a'); LAST.drew.plates++; }   /* before: his place, named */
        var named = false;
        if (down && !inBeat && b.w >= 72 * ppc()) { quiet(gx, (r.place && r.place.name) || r.n, b.x + b.w / 2, b.y - Math.round(11 * ppc())); named = true; }   /* after: the place is the mark, its name faint over it (his men stand in front) */
        LAST.drew.places.push({ n: r.n, key: key, painted: true, x: b.x, y: b.y, w: b.w, h: b.h, at: [bx, by], known: known, down: down, named: named, beat: inBeat });
      });
    } catch (e) { LAST.err = String(e && e.message || e); }
    gx.restore();
    try { ovPaint(ox, oy, beat); } catch (e) { LAST.err = String(e && e.message || e); }
    try { if (!BEAT) talkTick(); } catch (e) { LAST.err = String(e && e.message || e); }
  }
  /* WORLD TWO's lights-back-on, skull, door and place plate stand down where a painted place shows the change (his_map asks) */
  function paints(n) { var r = row(n); return !!(r && r.place && r.place.paint && PICS && PICS[r.place.paint + '_after']); }
  /* the phone's icon for a verb: the thing he handed you (his pot, his wrench, his filter); the small thing it leaves until it loads */
  function icon(id) { var r = verbRow(id), Hd = r && r.verb && r.verb.hand; if (Hd && Hd.pic) return 'boss_places/' + String(Hd.pic).replace(/[^\w.]/g, '');
    var q = pic(propOf(id), 0); if (!q) return ''; try { var c = document.createElement('canvas'), P = q.P; c.width = 28; c.height = 28; var x = c.getContext('2d'), s = Math.min(28 / P.w, 28 / P.h);
    x.drawImage(q.im, Math.round((28 - P.w * s) / 2), Math.round((28 - P.h * s) / 2), Math.round(P.w * s), Math.round(P.h * s)); return c.toDataURL(); } catch (e) { return ''; } }

  if (typeof document === 'undefined' || !root.addEventListener) { root.BohemiaBosses = { node: true }; return; }
  root.addEventListener('bohemia:boss-found', function (ev) {
    var d = ev && ev.detail; if (!d || !sync()) return; var r = row(d.n); if (!r) return;
    var L = lead(r.n); if (!L.asked) L.asked = 'read first'; L.thingDue = true; save();
    setTimeout(function () { try { talkTick(); } catch (e) {} }, 400);
  });
  root.addEventListener('bohemia:boss-fell', function (ev) {
    var d = ev && ev.detail; if (!d || !sync()) return; var r = row(d.n), h = hs(); if (!r) return;
    grant(r, h && h.boss.found[d.n]);
    if (r.ground) groundFell(r, h);   /* (8) his ground: the checkpoints down, the till, the feed (sync() may already have done it) */
    if (r.pipe) pipeFell(r, h);       /* (9) his pipe: the watchers down, the taps */
    if (r.machines) machinesFell(r, h);   /* (10) his machines drop where they stand */
    if (r.dark) darkFell(r, h);   /* (11) his dark lifts, his drums are yours */
    if (r.hole) holeFell(r, h);   /* (12) his side back on the map, his lines to every town */
    if (r.riggers) riggersFell(r, h);   /* (13) his riggers gone, the people he kept come down */
    if (r.curfew) curfewFell(r, h);   /* (15) his gates cut */
    if (r.mines) minesFell(r, h);   /* (16) his mines dug up */
    if (r.nails) nailsFell(r, h);   /* (17) his nails swept, his road */
    if (r.wagon) wagonFell(r, h); if (r.tooth) toothFell(r, h); if (r.lens) lensFell(r, h);   /* (18) (19) (20) */
    if (r.line) lineFell(r, h); if (r.ink) inkFell(r, h); if (r.packs) packsFell(r, h);   /* (21) (22) (23) */
    REACH.forEach(function (k) { if (r[k]) reachFell(r, h, k); });   /* (24) (25) (26) */
    if (r.cradles) cradlesFell(r, h);   /* (27) */
    if (r.lair) lairFell(r, h);   /* (28) his hoard */
    webSync();   /* (34) his place in the leaders' web: the towns he fed, the ones that owed him, his patron */
    var L = lead(r.n); L.afterDue = true; save();
    /* rule 480(c), BOSSES 11/26 (measured: of a fall's 455 ms on the slowed phone, 446 were this redraw, forced inside the fall): the
       redraw on the next frame, merged with it (the beat's own frames draw the map from then on) */
    try { if (typeof render === 'function') { if (root.ONE_RENDER && ONE_RENDER.soon) ONE_RENDER.soon(render); else render(); } } catch (e) {}
  });
  root.addEventListener('message', function (ev) {   /* (10) a machine's fight came home (the one door's end, the way WORLD TWO's boss fight hears it) */
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_CITY_COMBAT_END') return;
    if (RFIGHT) { var o2 = d.outcome || {}; setTimeout(function () { try { riggersEnded(o2); } catch (e) { LAST.err = String(e && e.message || e); } }, 400); }   /* (13) his riggers' fight came home */
    if (!MFIGHT) return;
    var o = d.outcome || {}; setTimeout(function () { try { machineEnded(o); } catch (e) { LAST.err = String(e && e.message || e); } }, 400);
  });
  /* ================= (34) __THE_BOSSES_IN_THE_WEB__ (BOSSES FOUR 12/6, VAMILY rule 527(d); Paolo 12/6: 'this could be something to do
     with one of the mini bosses, the pot, the kitchen... I want the world to feel like it's interacting with each other'). Every boss
     is a tie in the leaders' web (records/target/bb/leaders.json bosses.ties, engine/bohemia_leaders.js): who he feeds or arms, who
     owes him, who he answers to. His fall goes into the web on the day the map kept (FACTIONS TWO's slices/bohemia_leaders_live.js
     bossFell): the towns he fed carry the shortage, the ones that owed him the debt that died with him, his patron his anger, a feud
     over what he left. A fall the web had not loaded for (the web loads after NEW GAME; a save from before this build) goes in the
     next time the web is up, quietly when it is old. Gate: gates/the_bosses_in_the_web_gate.js */
  var WEBW = null, WEBDONE = {};
  function webSync() {
    var LV = root.BohemiaLeadersLive, h = hs(), w = null; if (!LV || !h || !h.boss) return 0;
    try { w = LV.web(); } catch (e) { w = null; } if (!w) return 0;
    if (w !== WEBW) { WEBW = w; WEBDONE = {}; }
    var n = 0; for (var k in h.boss.fallen) { if (WEBDONE[k]) continue; WEBDONE[k] = 1; var f = h.boss.fallen[k]; try { LV.bossFell(k, f && f.day != null ? f.day : day()); n++; } catch (e) {} }
    return n;
  }
  setInterval(function () { try { talkTick(); } catch (e) {} try { prizes(); } catch (e) {} try { if (sync()) toothTick(); } catch (e) {} try { webSync(); } catch (e) {} }, 900);   /* (19) his collectors watch the town gates (in a town the map does not draw) */   /* (14) what he gives goes to your place */
  loadData();
  /* ================= (28) __THE_HARD_PLACES__ (BOSSES 11/27, rule 493(c); Paolo 11/27: 'I have five combat people [that] were
     absolute killers and there's no more challenges, nothing else to do'). Battle Brothers first (records/BOHEMIA_BOSSES_THE_HARD_PLACES_
     11_27_26.md): its legendary places sit far from the towns, a fight you choose to enter, its size fixed whatever the day (the Black
     Monolith's 47 with The Conqueror, the Sunken Library's Lorekeeper and 25), each guarding a prize no shop sells. Bosses ten to
     eighteen are ours: each one's lair adds seven of his own people a tier up, one a champion, to the men he had (about eleven round
     him, two to one against a company of five), and his fall pays his hoard once (a battery haul, the purse's own credit). ================= */
  function lairFell(r, h) {
    if (!S.lair) S.lair = {}; var Q = S.lair[r.n]; if (Q && Q.paid != null) return Q;
    var G = r.lair || {}, haul = G.haul | 0;
    Q = S.lair[r.n] = { paid: 0, day: day(), draft: true };
    /* HOME BASE 10 12/12 (VAMILY rule 568: 'Any bonuses, go to my settlement'): with a place of his own the hoard goes HOME, a crate at his
       gate he takes into the purse when he gets there (BohemiaHomeMap.hoard, records/BOHEMIA_HOME_BASE_TEN_A_PLACE_WORTH_GOING_HOME_TO_12_12_26.md);
       with none yet there is nothing to land in, and it is paid on the spot as before */
    var HMh = root.BohemiaHomeMap, home = null;
    if (haul > 0 && HMh && HMh.hoard) { try { home = HMh.hoard({ id: 'boss-lair:' + r.n, from: r.name || r.n, word: G.word || 'HIS HOARD', batteries: haul, day: day() }); } catch (e) { home = null; } }
    if (home && home.ok) { Q.paid = haul; Q.home = true; }
    else if (haul > 0) { try { BohemiaPurse.credit(purseGet(), 'electricity', haul, String(G.word || 'his hoard').toLowerCase(), 'boss-lair:' + r.n, day()); Q.paid = haul; }
      catch (e) { Q.paid = 0; Q.err = String(e && e.message || e); } }
    Q.said = Q.paid > 0 ? fill(Q.home ? (G.card_home || '{WORD}: {haul} BATTERIES, AT YOUR PLACE') : (G.card || '{WORD}: +{haul} BATTERIES'), { WORD: G.word || 'HIS HOARD', haul: Q.paid }) : (G.card_none || null);   /* never '+0 BATTERIES' */
    save(); LAST.lairFell = { n: r.n, paid: Q.paid, said: Q.said, home: !!Q.home, at: Date.now() };
    return Q;
  }
  root.BohemiaBosses = {
    /* RUN's and WORLD TWO's hooks (__THE_BOSSES__) */
    draw: draw, dress: dress, onCard: onCard, paints: paints,
    /* BOSSES SIX (rule 599): his fixed men (the fight's band) and the warning the map, his sign's card and his rumour carry */
    men: function (n) { if (!DATA) return null; var r = row(n); return r ? menOf(r) : null; }, fixedDays: function (n) { var r = DATA && row(n); return r ? fixedDays(r) : 0; },
    warn: warnOf, warnRead: warnRead,
    /* the phone (UI's band, marked __THE_BOSS_VERB_ON_THE_PHONE__) */
    verbHere: verbHere, use: use, icon: icon,
    /* reading, for the gate */
    data: function () { return DATA; }, pictures: function () { return PICS; }, loaded: function () { var k = Object.keys(IMG); return { asked: k.length, in: k.filter(function (f) { return IMG[f].complete && IMG[f].naturalWidth; }).length, held: !!loadData.held }; }, state: function () { sync(); return S; }, last: function () { return LAST; },
    mains: function () { return mains().slice(); }, applies: function (id, x, y) { sync(); return applies(id, x, y); }, isMain: isMain, talkTick: talkTick,
    /* BOSSES 4: the city's night sight asks if a fire he lit lights this block (__THE_BOSS_FIRES_LIGHT_THE_NIGHT__) */
    lit: function (x, y) { try { if (!S) sync(); return lit(x, y); } catch (e) { return false; } },
    /* BOSSES 11/8 (rule 437(a)): his ground, for the gate (what is shut, what opened, what was paid) */
    ground: function (n) { sync(); return S && S.ground ? (n ? (S.ground[n] || null) : S.ground) : null; },
    shutAt: function (x, y) { sync(); return shutAt(x, y); },
    regrid: function () { SHUT_DIRTY = true; shutGrid(); return root.__BOSS_SHUT || null; },
    /* BOSSES 11/9 (rule 440(b)): his pipe, for the gate */
    pipe: function (n) { sync(); return S && S.pipe ? (n ? (S.pipe[n] || null) : S.pipe) : null; },
    onPipe: function (x, y) { sync(); return onPipe(x, y); },
    /* and his machines */
    machines: function (n) { sync(); return S && S.machines ? (n ? (S.machines[n] || null) : S.machines) : null; },
    machineAt: function (x, y) { sync(); return machineAt(x, y); },
    /* BOSSES 11/10 (rule 443(a)): the city's fog asks how far the crew sees in his dark at night (__THE_BURNS_DARK__); 0 where it is not his */
    dark: function (x, y) { try { if (!S) sync(); return night() ? darkAt(x, y) : blurAt(x, y); } catch (e) { return 0; } },   /* (20) THE LENS's blur by day through the same door */
    darkness: function (n) { sync(); return S && S.dark ? (n ? (S.dark[n] || null) : S.dark) : null; },
    /* and his hole in the map, for the gate: his side, whether a block is in it, and the forgetting run once from where the crew stands */
    hole: function (n) { sync(); return S && S.hole ? (n ? (S.hole[n] || null) : S.hole) : null; },
    inHole: function (n, x, y) { sync(); var H = S && S.hole && S.hole[n]; return !!H && inHole(H, x, y); },
    forget: function () { sync(); var me = here(); return me ? holeForget(me) : 0; },
    /* and his riggers, for the gate: the party, the people he kept, and whether a party is up */
    riggers: function (n) { sync(); return S && S.riggers ? (n ? (S.riggers[n] || null) : S.riggers) : null; },
    /* BOSSES 11/11: his gates, for the gate (where they stand, whether a block is shut right now) */
    curfew: function (n) { sync(); return S && S.curfew ? (n ? (S.curfew[n] || null) : S.curfew) : null; },
    lockAt: function (x, y) { sync(); if (LOCK_DIRTY) lockGrid(); return lockAt(x, y); },
    regate: function () { LOCK_DIRTY = true; lockGrid(); return !!LOCK; },
    /* and his mines: where they are, which a crew spotted or set off, and whether a block is a hole you blew */
    mines: function (n) { sync(); return S && S.mines ? (n ? (S.mines[n] || null) : S.mines) : null; },
    mineShut: function (x, y) { sync(); if (MINE_DIRTY) mineGrid(); return mineShut(x, y); },
    remine: function () { MINE_DIRTY = true; mineGrid(); return !!MINE_GRID; },
    blown: function () { sync(); return (S && S.blown) ? S.blown.slice() : []; }, blownAt: function (x, y) { sync(); return blownAt(x, y); },
    wallBeside: function (x, y) { sync(); return wallBeside(x, y); },
    /* and his nails: the blocks, whether one is nailed (1) or his road (2), and a block's minutes before his nails */
    nails: function (n) { sync(); return S && S.nails ? (n ? (S.nails[n] || null) : S.nails) : null; },
    nailAt: function (x, y) { sync(); if (NAIL_DIRTY) nailGrid(); return nailAt(x, y); },
    renail: function () { NAIL_DIRTY = true; nailGrid(); return !!NAIL; },
    /* BOSSES 11/14: his wagon, his collectors, his blur, for the gate */
    wagon: function (n) { sync(); return S && S.wagon ? (n ? (S.wagon[n] || null) : S.wagon) : null; }, wagonAt: function (x, y) { sync(); return wagonAt(x, y); },
    wagonNow: function (n) { sync(); var W = S && S.wagon && S.wagon[n], r = wagonRow(n); return W && r && W.path.length ? W.path[wagonDown(n, W) ? 0 : wagonIdx(W, r.wagon)].slice() : null; },
    tooth: function (n) { sync(); return S && S.tooth ? (n ? (S.tooth[n] || null) : S.tooth) : null; }, toothTick: function () { sync(); return toothTick(); },
    lens: function (n) { sync(); return S && S.lens ? (n ? (S.lens[n] || null) : S.lens) : null; }, blurAt: function (x, y) { sync(); return blurAt(x, y); },
    line: function (n) { sync(); return S && S.line ? (n ? (S.line[n] || null) : S.line) : null; }, lineTick: function () { sync(); return lineTick(); },   /* (21) */
    lineWould: function (x0, y0, x1, y1) { sync(); return lineWould(x0, y0, x1, y1); }, bleed: function (hp, why) { return bleed(hp, why || 'gate'); }, dent: function (pts) { return dent(pts); },
    ink: function (n) { sync(); return S && S.ink ? (n ? (S.ink[n] || null) : S.ink) : null; }, inkHolds: function (name) { sync(); return inkHolds(name); },   /* (22) */
    inkTowns: function (n) { sync(); var Q = S && S.ink && S.ink[n], r = inkRow(n); return Q && r && Q.at ? inkTowns(Q, r.ink).map(function (t) { return t.town; }) : []; },
    inkRadius: function (n) { sync(); var Q = S && S.ink && S.ink[n], r = inkRow(n); return Q && r ? inkRadius(Q, r.ink) : 0; }, inkDirty: function () { INK_DIRTY = true; },
    packs: function (n) { sync(); return S && S.packs ? (n ? (S.packs[n] || null) : S.packs) : null; }, packsTick: function () { sync(); return packsTick(); },   /* (23) */
    ward: function (n) { sync(); return S && S.ward ? (n ? (S.ward[n] || null) : S.ward) : null; }, tanks: function (n) { sync(); return S && S.tanks ? (n ? (S.tanks[n] || null) : S.tanks) : null; },
    anvils: function (n) { sync(); return S && S.anvils ? (n ? (S.anvils[n] || null) : S.anvils) : null; },
    fairways: function (n) { sync(); return S && S.fairways ? (n ? (S.fairways[n] || null) : S.fairways) : null; },   /* (29) THE SOIL's */
    beds: function (n) { sync(); return S && S.beds ? (n ? (S.beds[n] || null) : S.beds) : null; },   /* (30) THE SEED's */
    vats: function (n) { sync(); return S && S.vats ? (n ? (S.vats[n] || null) : S.vats) : null; },   /* (32) THE VAT's */
    /* BOSSES THREE 12/5: what boss n holds on the map, whatever its kind, read off REACH (the gates' walk read a hand list of three) */
    reach: function (n) { sync(); if (!S) return null; for (var i = 0; i < REACH.length; i++) { var Q = S[REACH[i]] && S[REACH[i]][n]; if (Q) return Object.assign({ kind: REACH[i] }, Q); } return null; },
    culture: function () { return LAST.culture || null; },   /* (33) the last batch */
    chill: function () { return LAST.chill || null; },   /* (35) the last time the compressor ran */
    verbBand: function (id) { if (!sync() || !DATA) return null; var h = here(); if (!h) return null; var a = applies(id, h[0], h[1]); return a ? bandOf(id, a) : null; },   /* one verb's own button where he stands */
    plots: function () { sync(); return S ? { n: plotsN(), paid: S.plots ? S.plots.paid : null, got: S.plots ? (S.plots.got | 0) : 0, at: (S.marks || []).filter(function (m) { return m.k === 'seed'; }).map(function (m) { return [m.x, m.y]; }) } : null; },
    plotsTick: function () { sync(); return plotsTick(); },   /* (31) */ reachTick: function () { sync(); return reachTick(); }, reachHolds: function () { sync(); return reachHolds(); },
    wrapElapse: function () { wrapElapse(); return !!(root.BohemiaCondition && root.BohemiaCondition.__bossReach); },   /* (24) (25) (26) */
    cradles: function (n) { sync(); return S && S.cradles ? (n ? (S.cradles[n] || null) : S.cradles) : null; }, actOne: function () { sync(); return S ? (S.actOne || null) : null; },
    lair: function (n) { sync(); return S && S.lair ? (n ? (S.lair[n] || null) : S.lair) : null; },
    /* rule 480(c), BOSSES 11/26: true while a boss's beat plays or his card is up, so the map's heavy work (the next sign's placing,
       WORLD TWO's) waits for the moment to finish instead of stalling a frame in the middle of the camera's move */
    busy: function () { if (BEAT || LEADCAM) return true; try { var c = root.__BOSS_CARD; return !!(c && c.kind === 'after' && document.getElementById('roadcard') && Date.now() - c.at < 120000); } catch (e) { return false; } },   /* the fall's moment only: his beat and the card after it (a rumour's or an asker's card never holds a sign back) */
    vouched: function () { VOUCH_AT = 0; return vouched(); }, actOneCheck: function () { sync(); return actOneCheck('asked'); },   /* (27) */
    track: function () { sync(); return S ? (S.track || null) : null; },
    rawStep: function (x, y) { try { return RAW_STEP ? RAW_STEP(x, y) : cityStepMins(x, y); } catch (e) { return null; } },
    /* row 611, for the gate: whether a card may open now, and a card opened through this file's own door */
    canTalk: function () { return canTalk(); }, talkTest: function (o) { return talk('test', 'TEST', o); },
    prizes: function () { sync(); return prizes(); }, prizeWhere: function (id) { return prizeWhere(id); },
    partyUp: function (n) { sync(); var Q = S && S.riggers && S.riggers[n]; return !!Q && !riggersDown(n, Q) && !!Q.party && Q.party.down == null; },
    webSync: function () { return webSync(); }   /* (34) */
  };
})(typeof window !== 'undefined' ? window : this);
