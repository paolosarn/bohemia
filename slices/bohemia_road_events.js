/* THE ROAD'S EVENTS AND THE SIDE QUESTS (CONTENT [twenty-five things on the road], 11/2/26).
   PAOLO 11/2: 'I want more content for the game, more content.' Before: 'it's fun but it got pretty boring... a little more
   quests to do.' MEASURED FIRST (records/BOHEMIA_CONTENT_MORE_TO_DO_ON_THE_ROAD_11_2_26.md): the map's road met a player with
   ONE kind of event, a forced party he can see and run from (huntSpawn); the twelve road moments with words and choices
   (ROAD_WORDS / ROAD_CHOICES in BOHEMIA_CITY_WORLD.html) never fire, refused since 9/20 for having no body on screen; the five
   playable .bq quests the demo once bound (S01, S09, S02, S22, S25) are bound to the walk, which is dead (9/28). So on the map:
   zero events with a face and a choice, zero side quests.
   NOW, THE BATTLE BROTHERS WAY (reference/library/battle_brothers/: an event stops the company on the road; a face, the
   situation, two or three choices, a real cost; some remember the choice and come back days later):
     THE MOUTH CARD    one card for every person on the road: their fresh portrait TALKING the line (PORTRAIT's heads through
                       engine/bohemia_crew_faces.js, heard through the game's one voice), their name, where they are, the
                       words, and two or three choices with what each costs. The road holds still under it (travelInterrupt,
                       the map's one pause); a choice is his GO, so the march goes on when the card goes (travelGoes).
     THE DIRECTOR      on every block the party walks on the map: never in the first real minute (THE SECOND VOTES; the
                       overworld law's 'never in the first minute'), a gap of blocks between events, then a chance a block;
                       picks by the ground under him (paved / rough / any), day or night, the chain's flags, and what he has.
     WHAT A CHOICE DOES  batteries (the purse), food (the wagon, a man's night each), gear (the bag), a man (joins the
                       hired; or walks), a town's opinion (the job system's own settled acts, Battle Brothers' relations),
                       time (the clock), a fight (through the one door, cityHandOver), a chance, a chain's flag, a side quest.
     THE SIDE QUESTS   RETIRED 12/6/26 (QUEST LINES TWO, VAMILY rule 537(b), Paolo on his screenshot of THE LAST GOOD DOCTOR:
                       'pop-up quests like this... need to fucking go'). The fifteen old .bq quests this file played from
                       records/target/BOHEMIA_SIDE_QUESTS.json (S01 S04 S07 S10 S11 S12 S14 S17, A01 A02 A03 A05 A06 A07,
                       D013) no longer stop him on the road: the file, its bake tool and this file's half that played them
                       are gone (git keeps them; quests/bq keeps the quests as history). His quest lines are MAIN quests
                       (rule 555): engine/bohemia_quest_lines.js and slices/bohemia_quest_lines_map.js, which borrow this
                       file's mouth card and apply().
   Every word lives in the data file (records/target/BOHEMIA_ROAD_EVENTS.json), draft:true; this file owns none. Loaded by
   BOHEMIA_CITY_WORLD.html after bohemia_job_kinds.js; job legs and the quest lines call card() and apply().
     BohemiaRoadEvents.step()             a block walked on the map; true = an event stopped him
     BohemiaRoadEvents.fire(id)           that event now (the drive, a modder testing a row)
     BohemiaRoadEvents.card(o) / close()  the mouth card: { look, name, from, text, head, opts: [{ t, tag, off, fn }] }
     BohemiaRoadEvents.apply(fx, ctx)     what a choice does: { say, fight }
     BohemiaRoadEvents.status()           what was met, chosen and held, for the drive and the gates */
(function (root) {
  'use strict';
  var EV = null, KEY = 'bohemia.roadevents.v1', T0 = Date.now(), UP = null, FIGHT = null, BG = null, WEAP = null;
  function get(url, cb) { try { fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(cb).catch(function () { cb(null); }); } catch (e) { cb(null); } }
  function load() {
    get('../records/target/BOHEMIA_ROAD_EVENTS.json', function (j) { if (j && j.events) EV = j;
      /* CRISIS ONE 12/12 (rule 612): the late-game crisis's own road (Battle Brothers' war events: conscription, the hungry hamlet,
         refugees, the execution, the ambush), from records/target/bb/crises.json kinds[].road_events, met only while it is live */
      get('../records/target/bb/crises.json', function (c) { if (!EV || !c || !c.kinds) return; var have = {}; EV.events.forEach(function (e) { have[e.id] = 1; });
        Object.keys(c.kinds).forEach(function (k) { (c.kinds[k].road_events || []).forEach(function (e) { if (e && e.id && !have[e.id]) EV.events.push(e); }); }); }); });
    /* EVENTS ONE 12/12 (rule 631): a foe named by Battle Brothers' faction (the war's 'noble_houses') is the side of ours that holds it
       (records/target/bb/bohemia_enemies.json road.holds_mirror: house holds noble_houses). MEASURED: the fight has no mix for the Battle
       Brothers name and its setup threw (Object.keys of nothing), so the war's three road fights could never stand */
    get('../records/target/bb/bohemia_enemies.json', function (j) { var m = j && j.road && j.road.holds_mirror; if (!m) return; HELD_BY = {}; Object.keys(m).forEach(function (ours) { if (m[ours] && m[ours] !== ours) HELD_BY[m[ours]] = ours; }); });
  }
  var HELD_BY = null;
  function sideOf(foe) { foe = foe || 'brigands'; return HELD_BY && HELD_BY[foe] ? HELD_BY[foe] : foe; }
  /* ---------- what the road remembers (one key; a new game forgets it with the rest of the company) ---------- */
  function st() {
    var s = null; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') s = {};
    ['seen', 'flags'].forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; });
    if (!Array.isArray(s.log)) s.log = [];
    s.walked = s.walked | 0; s.last = s.last | 0; s.met = s.met | 0;
    return s;
  }
  function put(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function day() { try { return loopDay() | 0; } catch (e) { return 0; } }
  function night() { try { return !!isNight(); } catch (e) { return false; } }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function at() { try { return [city.x | 0, city.y | 0]; } catch (e) { return [0, 0]; } }
  function esc2(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function say(line) { if (!line) return; try { if (typeof loopSay === 'function') loopSay(line); } catch (e) {} }
  /* __A_QUIET_EVENT_IS_A_POST__ (WORLD 9, rule 398(b)): the road's posts go to the phone's own feed (BohemiaFeed.mouth, the city
     page's door into the FEED app and its strip); the old stream keeps them too, for a page without the FEED engine. MEASURED before:
     they went only to the old stream, which the phone stops reading once the FEED engine speaks, so none of them reached his screen */
  function feed(who, txt) {
    try { if (root.BohemiaFeed && root.BohemiaFeed.mouth) { root.BohemiaFeed.mouth({ who: who, txt: txt, kind: 'mine', draft: true }); return; } } catch (e) {}
    try { if (root.BOHEMIA_FEED) root.BOHEMIA_FEED.push({ who: who, txt: txt, kind: 'mine', draft: true }); } catch (e) {}
  }
  function happened(txt) { try { if (typeof DAY !== 'undefined' && DAY.happened) DAY.happened(txt, 'road'); } catch (e) {} }
  function save(why) { try { setTimeout(function () { try { saveNow(why); } catch (e) {} }, 0); } catch (e) {} }
  function bar() { try { if (typeof updHud === 'function') updHud(); } catch (e) {} try { if (typeof root.__barPaintRead === 'function') root.__barPaintRead(); } catch (e) {} }

  /* ---------- CONTENT 2 (11/3): WHAT IS ON THE MAP NOW, READ ONLY (the road's people talk about what is really there) ----------
     a roaming party (FACTIONS' parties, RUN's partiesAll: a caravan carrying, a crew going to take, a patrol), a raided town (a CREW
     that reached somebody's ground and is walking home with it: party.arrived), a boss's sign standing in the world (WORLD TWO's
     his map, bohemia_his_map.js state().boss.sign, never written here), the nearest town. A row asks with needs.party / needs.raided /
     needs.boss_sign; its words carry {party} {toward} {raided} {raider} {boss} {town} and are filled from what the map says. */
  function partyNear(want) {
    var ps = null, w = at(), best = null, bd = 1e9; try { ps = partiesAll(); } catch (e) {} if (!ps || !ps.length) return null;
    ps.forEach(function (p) { if (!p || !p.at || !p.from) return; if (want.agenda && p.agenda !== want.agenda) return;
      if (mineKey(p.from.faction)) return;   /* __NO_CUSTOM_ON_HIS_SCREEN__: a stranger on the road is never of his own outfit */
      if (p.agenda === 'caravan' && mineKey(p.toward)) return;   /* nobody's delivery is bound for his place (nothing real sends it) */
      if (want.faction && String(p.from.faction || '').toLowerCase().indexOf(String(want.faction).toLowerCase()) < 0) return;
      if (!p.arrived && cheb(p.at.x | 0, p.at.y | 0, p.from.x | 0, p.from.y | 0) < 2) return;   /* still at its own gate: the map does not draw it yet */
      var d = cheb(w[0], w[1], p.at.x | 0, p.at.y | 0); if (d > (want.within || 14)) return; if (d < bd) { bd = d; best = p; } });
    if (!best) return null; var f0 = String(best.from.faction);
    /* the speaker who speaks FOR the party wears its people and says its name (a Church caravan's driver is A CHURCH DRIVER, never a
       Caravans man saying 'We're the Church delivery'): party_up for a name, party_look for the face (the crew faces' faction_<key>) */
    return { party: f0, party_up: f0.toUpperCase(), party_look: 'faction_' + f0.toLowerCase().replace(/[^a-z]/g, ''), toward: best.toward ? String(best.toward) : null, px: best.at.x | 0, py: best.at.y | 0, blocks: bd, pid: best.id };
  }
  function raidNow() {
    var r = null, w = at(), bd = 1e9; try { (partiesAll() || []).forEach(function (p) { if (!p || p.agenda !== 'crew' || !p.arrived || !p.toward || !p.at) return;
      if (mineKey(p.toward) || mineKey(p.from && p.from.faction)) return;   /* __NO_CUSTOM_ON_HIS_SCREEN__: a raid on his own place is his place's to tell (homeRaidResolve), never a stranger's 'out of the Custom town' */
      var d = cheb(w[0], w[1], p.at.x | 0, p.at.y | 0); if (d < bd) { bd = d; r = { raider: String(p.from.faction), raided: String(p.toward), px: p.at.x | 0, py: p.at.y | 0 }; } }); } catch (e) {}
    return r;
  }
  function bossSign(want) {
    var h = null; try { h = root.BohemiaHisMap && BohemiaHisMap.state ? BohemiaHisMap.state() : null; } catch (e) {}
    var sg = h && h.boss && h.boss.sign; if (!sg || (h.boss.fallen && h.boss.fallen[sg.n])) return null;
    if (want && want !== 'any' && want !== sg.n) return null;
    return { boss: String(sg.n), sx: sg.x | 0, sy: sg.y | 0 };
  }
  function nearTown() { try { return townOf('near'); } catch (e) { return null; } }
  function ctxOf(n, s) {
    n = n || {}; var c = { town: nearTown() || 'the next town' };
    if (n.flag && s && s.fctx && s.fctx[n.flag]) Object.keys(s.fctx[n.flag]).forEach(function (k) { c[k] = s.fctx[n.flag][k]; });
    if (n.party) { var p = partyNear(n.party); if (!p) return null; Object.keys(p).forEach(function (k) { c[k] = p[k]; }); }
    if (n.raided) { var r = raidNow(); if (!r) return null; Object.keys(r).forEach(function (k) { c[k] = r[k]; }); }
    if (n.boss_sign) { var b = bossSign(n.boss_sign); if (!b) return null; Object.keys(b).forEach(function (k) { c[k] = b[k]; }); }
    /* __THE_ROAD_MORE__ (WORLD 14, 11/10, rule 443(b)): an event spoken by one of HIS men ({man}, {man2}, by trade) or one that opens a
       place ({place}) asks slices/bohemia_road_more.js; with nobody to speak or nothing to open it is not a candidate */
    if (n.crew || n.place || n.home || n.boss || n.job || n.deed || n.company) { var X = null; try { X = root.BohemiaRoadMore && root.BohemiaRoadMore.ctx ? root.BohemiaRoadMore.ctx(n) : null; } catch (e) { X = null; }
      if (!X) return null; Object.keys(X).forEach(function (k) { c[k] = X[k]; }); }
    return c;
  }
  /* {word} or {word|what to say when the map has none}; a faction word for a mood's place is lower case ('faction:{party}') */
  /* __NO_CUSTOM_ON_HIS_SCREEN__ (CUSTOM ONE 12/15, ask rows 1214, 1215; Paolo: 'church delivery to custom are you fucking insane'): a
     slot filled from the map's KEYS (a party, where it is bound, a raided town and its raider, the near town) is said through the one
     namer (BohemiaHomeMap.say, engine BohemiaHome.sayFaction): his outfit's key ('Custom') says his company's name, never the slot */
  var KEYED = { party: 1, toward: 1, raided: 1, raider: 1, town: 1 };
  function mineKey(k) { if (k == null || k === '') return false; try { if (root.BohemiaHomeMap && root.BohemiaHomeMap.isMine) return !!root.BohemiaHomeMap.isMine(k); } catch (e) {} return /^\s*custom\s*$/i.test(String(k)); }
  function keyWord(k) { try { if (root.BohemiaHomeMap && root.BohemiaHomeMap.say) return root.BohemiaHomeMap.say(k); } catch (e) {} return mineKey(k) ? 'your place' : k; }
  function fill(t, c) {
    if (t == null || !c) return t;
    var D0 = { party: 'Caravans', party_up: 'CARAVANS', party_look: 'faction_caravans', toward: 'the next town', raided: 'nearest', raider: 'raiders', boss: 'him', town: 'the next town' };   /* a word the map did not give (a row fired by hand) */
    return String(t).replace(/\{([a-z_]+)(?:\|([^}]*))?\}/g, function (m, k, dflt) { var v = c[k]; if (v != null && v !== '' && KEYED[k]) v = keyWord(v); return v != null && v !== '' ? String(v) : (dflt != null ? dflt : (D0[k] || m)); });
  }
  function fillFx(fx, c) { if (!fx || !c) return fx; try {
    var raw = JSON.stringify(fx).replace(/"faction:\{([a-z_]+)(?:\|[^}]*)?\}"/g, function (m, k) { return c[k] != null && c[k] !== '' ? '"faction:' + String(c[k]).toLowerCase() + '"' : m; });   /* a mood's place is the key, never the word */
    return JSON.parse(fill(raw, c).replace(/"place":"faction:([^"]+)"/g, function (m, f) { return '"place":"faction:' + f.toLowerCase() + '"'; })); } catch (e) { return fx; } }
  /* A FILLER THAT CANNOT BE FILLED TRUTHFULLY PICKS ANOTHER EVENT, NEVER A WRONG WORD: the card's every word (who, what he says, the
     choices, what they answer) rendered with this context; the slot's id or a hole in a line and the event is not a candidate */
  function truthful(e, cx) {
    if (!e || !cx) return false; var who = e.who || {}, bits = [who.name, who.look, who.from, e.says, e.head];
    (e.opts || []).forEach(function (o) { bits.push(o.t); try { bits.push(JSON.stringify(fillFx(o.fx, cx) || {})); } catch (er) {} });
    for (var i = 0; i < bits.length; i++) { if (bits[i] == null) continue; var card = i < 5 || (i - 5) % 2 === 0, s = card ? fill(String(bits[i]), cx) : String(bits[i]);
      if (/\bcustom\b/i.test(s.replace(/"place":"faction:[a-z]+"/gi, ''))) return false;
      if (card && /\{[a-z_]+(\|[^}]*)?\}/.test(s)) return false; }   /* a hole on the card he reads now; an answer's words may be filled when he picks it (apply) */
    return true;
  }

  /* ---------- what he has ---------- */
  function bats() { try { return loopBats() | 0; } catch (e) { return 0; } }
  function food() { try { var w = wagonGet(); return w ? (w.food | 0) : 0; } catch (e) { return 0; } }
  function men() { try { return crewCount() | 0; } catch (e) { return 1; } }
  function needOk(n) { if (!n) return true; if (n.bats && bats() < n.bats) return false; if (n.food && food() < n.food) return false; if (n.men && men() < n.men) return false; return true; }

  /* ---------- the ground under him ---------- */
  function ground() { var c = null, w = at(); try { c = om.at(w[0], w[1]); } catch (e) {} return (c && c.district) || null; }
  function whereOk(list, d) {
    list = list && list.length ? list : ['any'];
    for (var i = 0; i < list.length; i++) { var w = list[i];
      if (w === 'any') return true;
      if (w === 'paved') { try { if (CITY_PAVED[d]) return true; } catch (e) {} continue; }
      if (w === 'rough') { if (d === 'rail' || d === 'wash') return true; continue; }
      if (w === 'pass') { var c0 = null, w0 = at(); try { c0 = om.at(w0[0], w0[1]); } catch (e) {} if (c0 && (c0.passRoad || c0.passWas === 'mountain' || c0.district === 'mountain')) return true; continue; }   /* CONTENT 2: the mountains' pass roads (RUN's region joins, bohemia_region.js: a pass road's blocks carry passRoad) */
      if (w === d) return true; }
    return false;
  }
  /* a town by a word: 'near' (the nearest to him), 'faction:reds' (the town whose name carries the word, else the nearest) */
  function townOf(place) {
    var bs = null, w = at(), best = null, bd = 1e9, want = null; try { bs = ctBases(); } catch (e) {}
    if (!bs) return null;
    if (place && /^faction:/.test(place)) want = place.slice(8).toUpperCase();
    var names = Object.keys(bs);
    if (want) for (var i = 0; i < names.length; i++) if (!mineKey(names[i]) && names[i].toUpperCase().indexOf(want) >= 0) return names[i];
    names.forEach(function (n) { var b = bs[n]; if (!b || mineKey(n)) return; var d = cheb(w[0], w[1], b.x | 0, b.y | 0); if (d < bd) { bd = d; best = n; } });   /* __NO_CUSTOM_ON_HIS_SCREEN__: 'the town' is somebody's town */
    return best;
  }

  /* ======================= WHAT A CHOICE DOES ======================= */
  function credit(n, why) { try { BohemiaPurse.credit(purseGet(), 'electricity', n, why, null, day()); } catch (e) {} }
  function debit(n, why) { n = Math.min(n, bats()); if (n > 0) { try { BohemiaPurse.debit(purseGet(), 'electricity', n, why, null, day()); } catch (e) {} } return n; }
  function addFood(n) { try { var w = wagonGet() || { food: 0 }; var was = w.food | 0; w.food = Math.max(0, was + n); wagonPut(w); return w.food - was; } catch (e) { return 0; } }
  function bagGet() { try { var b = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return Array.isArray(b) ? b : []; } catch (e) { return []; } }
  function bagPut(b) { try { localStorage.setItem('bohemia.bag.v1', JSON.stringify(b)); } catch (e) {} }
  /* a weapon into the bag, in the bag's own words (the settlement's weaponItem shape: id, kind, cls, name, price, line, nums) */
  function gearIn(id) {
    var put1 = function (rows) {
      var r = (rows || []).filter(function (x) { return x && x.id === id; })[0];
      /* FIXES 11/9 (ask row 529): a pistol's line is the shot it fires (the crew screen's fightWeapon, ours.pistol_shot), never its dagger row */
      var shot = function (x) { try { var C = root.BohemiaRoster || window.BohemiaRoster; return (C && C.fightWeapon && C.fightWeapon(x.id)) || x; } catch (e) { return x; } };
      var hands = r ? (r.hands || (/bow|crossbow|firearm/.test(r['class'] || '') ? 2 : 1)) : 1;
      var it = r ? { id: r.id, kind: 'weapon', cls: r['class'], name: String(r.name || id), was: r.name, price: Math.max(1, Math.round((r.value || 30) / 10)),
        line: 'From the road.', hands: hands, nums: (function (f) { return 'dmg ' + f.damage_min + '-' + f.damage_max + (f.range_max ? '  reach ' + f.range_max : ''); })(shot(r)), from: 'road' }
        : { id: id, kind: 'weapon', cls: 'dagger', name: String(id), price: 3, line: 'From the road.', hands: 1, nums: '', from: 'road' };
      var b = bagGet(); b.push(it); bagPut(b); root.__ROADEV_GEAR = (root.__ROADEV_GEAR || []).concat([it.id]);
    };
    if (WEAP) return put1(WEAP);
    get('../records/target/bb/weapons.json', function (j) { WEAP = j ? (j.rows || j.weapons || j) : []; put1(WEAP); });
  }
  function gearOut() { var b = bagGet(); if (!b.length) return null; var it = b.pop(); bagPut(b); return it; }
  /* a man joins the hired (the settlement's own row: name, hid, background, stats rolled in the background's range, look) */
  /* HIS STARS (PERKS SEVEN 12/6, VAMILY rule 541(b); records/BOHEMIA_PERKS_SEVEN_THE_STARS_LEAD_THE_LEVEL_UP_12_6_26.md): MEASURED in
     play, a man who joined here had no stars (stars {}), so he climbed on the no-star column for life. Battle Brothers makes no man
     without his three talents: they are rolled the moment he joins, by the engine's one roll (BohemiaRoster.talents), and kept on his
     record like a hire's. AND A BODY OF HIS OWN (BohemiaRoster.freshLook): with none, the crew screen lent him a crew man's body by
     his place in the list and the name fixer read the two records as two men, renaming him on every open (measured). The roster
     and the valley's people are fetched first when this page has not got them yet. */
  function need(src, ok, cb) {
    if (ok()) return cb();
    try { var sc = document.createElement('script'); sc.src = src; sc.onload = function () { cb(); }; sc.onerror = function () { cb(); }; document.head.appendChild(sc); } catch (e) { cb(); }
  }
  function rosterThen(cb) {
    need('../engine/bohemia_roster.js', function () { return !!(root.BohemiaRoster && root.BohemiaRoster.talents); }, function () {
      need('../engine/bohemia_people_mix.js', function () { return !!root.BOHEMIA_PEOPLE_MIX; }, function () { cb(root.BohemiaRoster && root.BohemiaRoster.talents ? root.BohemiaRoster : null); }); });
  }
  function manIn(m) {
    var mk = function (rows) { rosterThen(function (RO) { mk2(rows, RO); }); };
    var mk2 = function (rows, RO) {
      var r = (rows || []).filter(function (x) { return x && x.id === m.bg; })[0], st0 = {}, R = Math.random;
      var rg = (r && r.stats) || { hp: [50, 60], fatigue: [90, 100], resolve: [30, 40], initiative: [100, 110], melee_skill: [47, 57], ranged_skill: [32, 42], melee_defense: [0, 5], ranged_defense: [0, 5] };
      Object.keys(rg).forEach(function (k) { var a = rg[k]; st0[k] = Array.isArray(a) ? Math.round(a[0] + R() * (a[1] - a[0])) : a; });
      var h = []; try { h = JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]') || []; } catch (e) {}
      var nm = String(m.name || 'A STRANGER').toUpperCase(); if (h.some(function (x) { return x && x.name === nm; })) nm += ' II';
      var hid = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      var def = { name: nm, hid: hid, day: day(), background: m.bg || 'refugee', jobs: [],
        stats: st0, base: st0, traits: [], trait: null, stars: RO ? RO.talents(R) : {}, look: m.look || (RO && RO.freshLook ? RO.freshLook('road:' + hid) : null),   /* PERKS SEVEN: his body, and his three, once (none only if the engine never came: the hire lock mends him at the crew screen) */ kit: [], gear: (m.gear && typeof m.gear === 'object') ? JSON.parse(JSON.stringify(m.gear)) : {}, from: 'road' };   /* CONTENT 2: he comes with what he wears (the cell vest's hire: gear.acc, COMBAT's ours.cell_vest) */
      h.push(def); try { localStorage.setItem('bohemia.hired.v1', JSON.stringify(h)); } catch (e) {}
      root.__ROADEV_JOINED = (root.__ROADEV_JOINED || []).concat([nm]); bar(); save('road:joined');
    };
    if (BG) return mk(BG);
    get('../records/target/bb/backgrounds.json', function (j) { BG = j ? j.rows : []; mk(BG); });
  }
  function manOut() {
    try { var who = crewWhoWalks(); if (!who) return null;
      if (root.BohemiaHireLock && BohemiaHireLock.dismiss) BohemiaHireLock.dismiss({ name: who.name, look: who.look || null, hired: !!who.hired, day: day() }, 'road');   /* ONE COMPANY (rule 327): the one write */
      else { var w = JSON.parse(localStorage.getItem(CREW_WALKED_KEY) || '[]') || []; w.push({ name: who.name, look: who.look || null, day: day(), dismissed: true, why: 'road' }); localStorage.setItem(CREW_WALKED_KEY, JSON.stringify(w)); }
      bar(); return who.name; } catch (e) { return null; }
  }
  /* JOBS 8 12/6 __A_KIND_CHOICE_GIVES_FOLLOWERS__ (VAMILY rule 538, Paolo 12/6: 'it says they will hear it or something. What an awkward
     fucking way to phrase it... when it's they will hear it, and then I click it, I don't get more followers'; record
     records/BOHEMIA_JOBS_EIGHT_A_KIND_CHOICE_GIVES_FOLLOWERS_12_6_26.md). A mood is a deed a town hears of. heardOf() is the one place
     that works out what it does, so the chip before the press and the line after it say the same words: the town (the same one the
     press moves), its liking (Battle Brothers' relation acts, relOf), and the FOLLOWERS BohemiaRenown.heard pays for it (renown.json
     heard: a favor +12, a cruel act -8 or -16, walking on 0). The town's bar moves through the job system's relations-only door (hear);
     before, the road used a JOB's settle, so a favor paid 0 and carrying the sick man to town cost a poorly done job's -25. */
  function relOf(act) { return ({ favor: 15, civilian_contract_done: 10, civilian_contract_poor: 5, negotiation_fail: -2.5, minor_offensive_action: -10, offensive_action: -20, attack_them: -30 })[act] || 0; }
  function moodPlace(m) { return m.place || (m.faction ? 'faction:' + String(m.faction).toLowerCase() : 'near'); }
  function heardOf(m) {
    if (!m || !m.act) return null;
    var town = townOf(moodPlace(m)); if (!town) return null;
    var R = root.BohemiaRenown, n = 0; try { n = R && R.heardPaid ? (R.heardPaid(m.act) | 0) : 0; } catch (e) { n = 0; }
    var T = String(town).toUpperCase(), v = relOf(m.act);
    return { town: town, act: m.act, n: n, v: v, word: (R && R.WORD) || 'FOLLOWERS', like: T + (/S$/.test(T) ? ' LIKE YOU' : ' LIKES YOU') + (v < 0 ? ' LESS' : '') };
  }
  function signedN(n) { return (n > 0 ? '+' : '') + n; }
  /* the chip's words for one mood or several (a quest line's choice that pleases one side and not the other): the followers summed, each town once */
  function heardTag(m) {
    var L = Array.isArray(m) ? m : (m ? [m] : []), n = 0, likes = [], w = 'FOLLOWERS';
    L.forEach(function (x) { var h = heardOf(x); if (!h) return; n += h.n; w = h.word; if (likes.indexOf(h.like) < 0) likes.push(h.like); });
    if (!likes.length) return '';
    return (n ? [signedN(n) + ' ' + w] : []).concat(likes).join(' \u00b7 ');
  }
  function mood(m, id) {
    var town = townOf(moodPlace(m)); if (!town || !m.act) return null;
    try { var J = root.BohemiaJobKinds; if (J && J.hear) J.hear(town, m.act, 'road:' + id); } catch (e) {}
    return town;
  }
  function apply(fx, ctx) {
    fx = fx || {}; ctx = ctx || {}; var id = ctx.id || 'road', out = { say: fx.say || '', by: fx.by || null, fight: false, got: [] };   /* SWEEP FOUR: who says the answer (__THE_ANSWER_HAS_ITS_MOUTH__) */
    if (fx.chance) { var b = Math.random() < (+fx.chance.p || 0.5) ? fx.chance.yes : fx.chance.no;
      /* __THE_ROAD_MORE__ (WORLD 14, 11/10): what stands BESIDE the chance is paid too (its hours, its cost), the branch laid over it.
         MEASURED: a choice of 'an hour, then a chance' took no hour, and 'three nights of water, then a chance of sickness' gave no
         water; one row of CONTENT's had it too (ev_the_cairn's second choice: its 5 batteries, now taken as its words say) */
      var m2 = {}; Object.keys(fx).forEach(function (k) { if (k !== 'chance') m2[k] = fx[k]; });
      Object.keys(b || {}).forEach(function (k) { m2[k] = (typeof m2[k] === 'number' && typeof b[k] === 'number' && k !== 'mins') ? m2[k] + b[k] : b[k]; });
      var o2 = apply(m2, ctx); o2.got = out.got.concat(o2.got); return o2; }
    var why = (ctx.why || ('the road: ' + (ctx.name || id))).toLowerCase();
    if (fx.bats > 0) { credit(fx.bats | 0, why); out.got.push(root.BohemiaMoneyWords.bat(fx.bats | 0, 'signed caps')); }
    if (fx.bats < 0) { var d = debit(-fx.bats | 0, why); if (d) out.got.push(root.BohemiaMoneyWords.bat(-d, 'signed caps')); }
    if (fx.food) { var f = addFood(fx.food | 0); if (f) out.got.push((f > 0 ? '+' : '') + f + ' FOOD'); }
    if (fx.gear) { if (fx.gear === -1) { var g = gearOut(); if (g) out.got.push('LOST ' + String(g.name || 'GEAR').toUpperCase()); } else { gearIn(String(fx.gear)); out.got.push('+1 GEAR'); } }
    if (fx.man) { if ((fx.man.n | 0) > 0) { if (men() < 12) { manIn(fx.man); out.got.push('+1 MAN: ' + String(fx.man.name || '').toUpperCase()); } else out.say = (out.say ? out.say + ' ' : '') + 'There is no room in the crew.'; }
      else { var gone = manOut(); if (gone) out.got.push(gone + ' LEFT'); } }
    if (fx.mood) { var hm = heardOf(fx.mood); if (hm && mood(fx.mood, id)) {   /* JOBS 8 (rule 538): the press pays what the chip said, keyed once a press */
      var paid = 0; if (!ctx.unheard) { try { paid = root.BohemiaRenown && root.BohemiaRenown.heard ? root.BohemiaRenown.heard(hm.act, 'road:' + id + ':' + (ctx.opt != null ? ctx.opt : '') + ':' + hm.town + ':' + hm.act + ':d' + day(), { town: hm.town, ending: !!ctx.ending }) : 0; } catch (e) { paid = 0; } }
      out.got.push((paid ? signedN(paid) + ' ' + hm.word + ' \u00b7 ' : '') + hm.like);
      root.__ROADEV_HEARD = (root.__ROADEV_HEARD || []).concat([{ id: id, opt: ctx.opt != null ? ctx.opt : null, town: hm.town, act: hm.act, paid: paid, chip: hm.n, ending: !!ctx.ending }]).slice(-20); } }
    if (fx.mins > 0) { try { advance(fx.mins | 0); } catch (e) {} out.got.push(fx.mins >= 60 ? Math.round(fx.mins / 60 * 10) / 10 + ' H' : (fx.mins | 0) + ' MIN'); }
    var s = st();
    if (fx.flag) s.flags[fx.flag] = day();
    if (fx.unflag) delete s.flags[fx.unflag];
    put(s);
    if ((fx.wound || fx.leaves || fx.open || fx.home || fx.boss || fx.scatter) && root.BohemiaRoadMore && root.BohemiaRoadMore.apply) {   /* __THE_ROAD_MORE__ (fx.scatter: WORLD 20 12/2, the band seen leaving) */
      try { root.BohemiaRoadMore.apply(fx, ctx, out); } catch (e) { root.__ROADEV_ERR = String(e && e.message || e); } }
    if (fx.fight) out.fight = fightFor(fx.fight, ctx);
    bar(); save('road:' + id);
    return out;
  }
  /* the chip on a choice: what it costs, in a few words; then what the town hears (JOBS 8, rule 538), never cut off (the old three-word
     promise is dead: the real followers and the real town, worked out where the press works them out; cx fills the town the card names) */
  function tagOf(o, cx) {
    var fx = (o && o.fx) || {}; if (cx) fx = fillFx(fx, cx) || fx;
    var h = fx.chance ? '' : heardTag(fx.moods || fx.mood), w = function (t) { return h ? t.concat([h]).join(' \u00b7 ') : t.join(' \u00b7 '); };
    if (fx.fight) return w([(fx.fight.ours | 0) > 0 ? 'A FIGHT, ' + (fx.fight.ours | 0) + ' OF YOURS' : 'A FIGHT']);   /* __TWO_OF_YOUR_BEST__ */
    if (fx.chance) return (fx.mins ? (fx.mins >= 60 ? Math.round(fx.mins / 60) + ' H' : fx.mins + ' MIN') + ' · ' : '') + 'A CHANCE';   /* __THE_ROAD_MORE__: the hours beside a chance show; a chance's town is the roll's */
    if (fx.man && fx.man.n > 0) return w(['+1 MAN']);
    var t = [];
    if (fx.scatter) t.push('THEY LEAVE'); if (fx.leaves) t.push('HE LEAVES'); if (fx.wound) t.push('A WOUND'); if (fx.open || (fx.boss && fx.boss.find)) t.push('A PLACE'); if (fx.home) t.push('FOR YOUR PLACE');   /* __THE_ROAD_MORE__ */
    if (fx.bats) t.push((fx.bats > 0 ? '+' : '') + fx.bats + ' BAT');
    if (fx.food) t.push((fx.food > 0 ? '+' : '') + fx.food + ' FOOD');
    if (fx.gear && fx.gear !== -1) t.push('+GEAR');
    if (fx.mins) t.push(fx.mins >= 60 ? Math.round(fx.mins / 60) + ' H' : fx.mins + ' MIN');
    return w(t.slice(0, 2));
  }

  /* ---------- a fight, through the one door (the job system's own way: a band, the map's party math) ---------- */
  /* ==== __TWO_OF_YOUR_BEST__ (EVENTS ONE 12/12/26, VAMILY rule 631; Paolo 12/12: 'me and my brother versus 2 of your best men right
     now... and then the fight starts and it's my whole squad against 2 of his men... why weren't we able to do anything and choose, okay,
     these are the 2 best men, because that's what the event asked for?'). MEASURED BEFORE: fx.fight carried how many of THEM (n) and
     nothing about how many of HIS, so every event fight handed the fight his whole company. NOW f.ours (the data's number, 'only N of
     yours') opens WHO FIGHTS on the phone (rule 238; slices/bohemia_phone.js pickMen, the one picker for men): his N best already in
     (level, then gear), a tap swaps a man, FIGHT hands the fight ONLY those men (msg.only, the shell's __ONLY_THE_MEN_IT_NAMED__ keeps
     them and nobody else: no follower, no dog on a belt); the rest of the company watches. BACK goes to the event's question again.
     No phone on the glass (a checker, a page opened alone with none): his N best, at once. The win and the loss are the event's own.
     The gate: gates/an_events_fight_is_the_fight_it_promised_gate.js. ==== */
  function MP() { try { return root.BohemiaManPicker || (root.parent && root.parent !== root && root.parent.BohemiaManPicker) || null; } catch (e) { return root.BohemiaManPicker || null; } }
  function bestOf(n) { var P = MP(); try { if (P && P.company && P.best) return P.best(P.company(), n); } catch (e) {} return null; }
  /* ==== __THE_ANSWER_HAS_ITS_MOUTH__ (SWEEP FOUR 12/13/26, ask row 1126; the 9/20 law: text comes from a mouth, no narrator).
     MEASURED: a quiet answer goes on the phone as 'NAME: words', NAME the stranger who stopped him, and 128 of the 241 answers in
     records/target/BOHEMIA_ROAD_EVENTS.json were a narrator's line ('A WOMAN WITH TWO JUGS: She runs on into the dark.', 'A CROW ON A
     BODY: The crow goes back to work.'); 11 more hid a second person in brackets ('DOÑA LUPE: (Lupe's cousin, out of breath) You got
     my truck back'). NOW an answer's fx may say who says it: by 'crew' is one of HIS men telling what happened (never the main man,
     never the man the line is about, the event's own seed picks among his three best so one man does not tell them all); by
     { name, look } is the person the data names (the convoy boss, a neighbour on her fence); no by is the stranger, as before.
     Only the mouth moves; the words stay the data's. Gate: gates/the_answer_has_its_mouth_gate.js ==== */
  function seedN(str) { var h = 2166136261; str = String(str || ''); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function teller(not, seed) {
    var P = MP(), L = []; try { L = (P && P.company) ? P.company() : []; } catch (e) { L = []; }
    if (!L || !L.length) { try { var RMm = root.BohemiaRoadMore && root.BohemiaRoadMore.men ? root.BohemiaRoadMore.men() : []; L = (RMm || []).map(function (m) { return { name: m.name, look: m.look || null, you: false }; }); } catch (e) { L = []; } }   /* the map's own read of his men (WORLD 14's, the one {man} comes from) when the picker is not on this page */
    var bad = (not || []).filter(Boolean).map(function (x) { return String(x).toUpperCase(); });
    var pool = (L || []).filter(function (m) { return m && m.name && !m.you && bad.indexOf(String(m.name).toUpperCase()) < 0; });
    if (!pool.length) return null;
    var order = null; try { order = P && P.best ? P.best(pool, 3) : null; } catch (e) { order = null; }
    var names = (order && order.length) ? order : pool.slice(0, 3).map(function (m) { return m.name; });
    var pick = names[seedN(seed) % names.length], m = null; pool.forEach(function (x) { if (x.name === pick) m = x; });
    m = m || pool[0];
    return { name: String(m.name).toUpperCase(), look: m.look || null, from: 'one of yours' };
  }
  function mouthOf(by, who, cx, seed) {
    who = who || {};
    if (!by) return who;
    if (by === 'crew') return teller([cx && cx.man, cx && cx.other], seed) || who;
    if (typeof by === 'object' && by.name) return { name: fill(String(by.name), cx || {}), look: by.look ? fill(String(by.look), cx || {}) : who.look, from: by.from ? fill(String(by.from), cx || {}) : null };
    return who;
  }
  /* ==== /__THE_ANSWER_HAS_ITS_MOUTH__ ==== */
  function fightFor(f, ctx) {
    var k = f.ours | 0;
    if (k > 0 && !ctx.only) {
      var ph = null; try { ph = root.BohemiaPhone && root.BohemiaPhone.pickMen ? root.BohemiaPhone : null; } catch (e) { ph = null; }
      FIGHT = { id: ctx.id, f: f, ctx: ctx, at: Date.now(), picking: true };
      var go = function (names) { FIGHT = null; var c2 = {}; for (var q in ctx) c2[q] = ctx[q]; c2.only = { n: k, men: (names || []).slice(0, k) };
        root.__ROADEV_PICKED = { id: ctx.id, n: k, men: c2.only.men.slice() };
        if (!fightFor(f, c2)) { try { if (typeof travelGoes === 'function') travelGoes(); } catch (e) {} } };
      var back = function () { FIGHT = null; root.__ROADEV_PICK_BACK = (root.__ROADEV_PICK_BACK | 0) + 1; if (typeof ctx.again === 'function') { try { ctx.again(); } catch (e) {} } };
      var phoneOk = false;
      try { phoneOk = !!(ph && !(root.navigator && root.navigator.webdriver && !root.__ROADEV_PICK_ON) && ph.pickMen({ n: k, title: 'YOUR BEST ' + k, say: String(f.label || '').toUpperCase(), go: go, back: back })); } catch (e) { phoneOk = false; }   /* draft:true */
      if (phoneOk) return true;
      FIGHT = null; var c3 = {}; for (var q3 in ctx) c3[q3] = ctx[q3]; c3.only = { n: k, men: (bestOf(k) || []).slice(0, k) };
      root.__ROADEV_PICKED = { id: ctx.id, n: k, men: c3.only.men.slice(), auto: true };
      return fightFor(f, c3);
    }
    var w = at(); try { w = roadWhere(); } catch (e) {}
    var party = null; try { party = partyMath('job', { skulls: f.skulls || 1 }); } catch (e) { party = { count: 3, days: 1, difficulty: 1 }; }
    var n = f.n === 'party' ? party.count : ((f.n | 0) || party.count);
    party.count = Math.max(1, n); try { party.word = partyWord(party.count); } catch (e) {}
    party.faction = sideOf(f.foe);   /* EVENTS ONE: the side of ours that holds a Battle Brothers name */
    var roster = []; for (var i = 0; i < party.count; i++) roster.push({ arch: party.faction === 'beasts' ? 'beast' : 'human' });
    FIGHT = { id: ctx.id, f: f, ctx: ctx, at: Date.now() };
    var ok = false;
    try { ok = cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: f.label || 'trouble on the road', faction: null, draft: true,
      told: root.BohemiaTold ? BohemiaTold.ofFoe(party.faction) : null,   /* rule 554 (BESTIARY ELEVEN): the man who talked and his people, or the animal the words name */
      packageId: (LOOP.start && LOOP.start.pkg != null) ? LOOP.start.pkg : 1, roster: roster, party: party, street: true,
      why: 'road:' + ctx.id, at: { gx: w[0] | 0, gy: w[1] | 0 },
      only: ctx.only ? { n: ctx.only.n | 0, men: (ctx.only.men || []).slice() } : undefined,   /* __TWO_OF_YOUR_BEST__: only these of his */
      __met: ctx.only ? true : undefined }); } catch (e) { ok = false; }   /* he saw who and picked his: the pick was the meet */
    if (!ok) { FIGHT = null; return false; }
    root.__ROADEV_FIGHTS = (root.__ROADEV_FIGHTS | 0) + 1;
    return true;
  }
  root.addEventListener && root.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_CITY_COMBAT_END' || !FIGHT || FIGHT.picking) return;
    try { if (LOOP.fighting) return; } catch (e) {}
    var F = FIGHT; FIGHT = null;
    var o = d.outcome || {}, won = !!(o.victory || o.result === 'win') && !((o.alive | 0) > 0 && o.withdrew);
    var fx = won ? (F.f.win || {}) : (F.f.lose || {});
    if (o.withdrew || o.retreated) fx = {};   /* RUN SIX __A_RETREAT_GETS_HIM_AWAY__ (rule 413(d)): a run for the edge is no loss: the losing end does not run */
    var r = apply(fx, F.ctx);
    root.__ROADEV_FOUGHT = (root.__ROADEV_FOUGHT || []).concat([{ id: F.id, won: won }]).slice(-20);
    var mo = mouthOf(r.by, { name: F.ctx.name, look: F.ctx.look }, F.ctx.cx, F.id);   /* SWEEP FOUR __THE_ANSWER_HAS_ITS_MOUTH__ */
    var line = (mo.name ? mo.name + ': ' : '') + (r.say || (won ? 'They are down.' : 'You got out of it.')) + (r.got.length ? ' (' + r.got.join(', ') + ')' : '');
    setTimeout(function () { say(line); }, 900);   /* draft:true */
    if (F.ctx.leg && typeof F.ctx.leg === 'function') { try { F.ctx.leg(won, o); } catch (e) {} }
  });

  /* ======================= THE MOUTH CARD ======================= */
  function close(resume) {
    var u = UP; UP = null; if (!u) return;
    try { u.el.remove(); } catch (e) {}
    try { document.removeEventListener('keydown', u.key, true); } catch (e) {}
    if (resume !== false && !FIGHT) { try { if (typeof TRAVEL !== 'undefined' && TRAVEL && typeof travelGoes === 'function') travelGoes(); } catch (e) {} }
    try { render(); } catch (e) {}
  }
  /* ==== __A_QUIET_EVENT_IS_A_POST__ (WORLD 9, 11/5, rule 398(b), ask line 438; Paolo 11/4: 'these little pop-up events are fucking
     with my fast speed vibe'). MEASURED BEFORE: every road event's choice was followed by a SECOND card, the person's answer with one
     button (GO ON), and every side quest ended on one too; the map stayed on PAUSE under it until he pressed it, then went on. A card
     with nothing to decide is not a question. NOW a quiet card (o.quiet, one way on or none) is never shown and never stops the map: its
     words are a post on the phone's feed (rule 371's way: '@theroad', the speaker's name and the line, what it gave him in brackets),
     its one way on runs at once, and if a march was set it goes on at THE SPEED HE HAD (398(a)). Only a card that asks him something
     stands (the event's two or three choices, the talk of a quest he chose to have). QUIET.on false is the before (the gate's
     mutation). ==== */
  var QUIET = { on: true, n: 0, last: null };
  function quiet(o) {
    if (UP) close(false);
    var got = (o.got && o.got.length) ? ' (' + o.got.join(', ') + ')' : '', said = String(o.text || '').replace(/\s+/g, ' ').trim();
    if (said === '...') said = '';
    var p = o.post !== undefined ? o.post : ((said || got) ? { who: '@theroad', txt: (o.name ? o.name + ': ' : '') + (said || 'Done.') + got } : null);   /* draft:true */
    if (p && p.txt) feed(p.who, p.txt);
    QUIET.n++; QUIET.last = { name: o.name || null, head: o.head || null, post: p ? p.txt : null, at: Date.now() };
    root.__ROADEV_QUIET = QUIET.last;
    var op = (o.opts || [])[0];
    if (op && !op.off && typeof op.fn === 'function') { try { op.fn(); } catch (e) { root.__ROADEV_ERR = String(e && e.message || e); } }
    if (!UP && !FIGHT) { try { if (typeof TRAVEL !== 'undefined' && TRAVEL && typeof travelGoes === 'function') travelGoes(); } catch (e) {} }
    try { render(); } catch (e) {}
    return null;
  }
  /* __THE_CARD_WAITS_FOR_THE_CAMP__ (WORLD 14, 11/14, row 606, FOUND BY EYES 11/11: under a road card the camp ran four days and
     fourteen nights of food while the question waited; the phone's camp stays in reach while a card is up, so a camp could start
     under it). A road card never stands over a running camp: one asked for while he camps is HELD and comes up when he breaks camp;
     one already up when a camp starts steps aside and comes back after. The director does not pick while either is so (busy). */
  var HELD = null, CAMP_T = null;
  function campOn() { try { return !!(root.CAMP && root.CAMP.on); } catch (e) { return false; } }
  function campWatch() {
    if (CAMP_T || typeof setInterval !== 'function') return;   /* a sandbox with no timers (a checker's) has no camp either */
    CAMP_T = setInterval(function () {
      var on = campOn();
      if (on && UP && UP.el && UP.el.style.display !== 'none') { UP.el.style.display = 'none'; UP.aside = true; root.__ROADCARD_ASIDE = (root.__ROADCARD_ASIDE | 0) + 1; }
      if (!on && UP && UP.aside) { UP.aside = false; UP.el.style.display = ''; try { if (typeof travelInterrupt === 'function') travelInterrupt('event'); } catch (e) {} }
      if (!on && HELD) { var h = HELD; HELD = null; card(h); }
      if (!HELD && !UP) { clearInterval(CAMP_T); CAMP_T = null; }
    }, 400);
  }
  /* SAY LESS TWO 12/15 __A_CHIP_NEVER_REPEATS_ITS_CHOICE__ (VAMILY rule 661(c), ask row 1223: 'a line that only repeats ... goes'). MEASURED
     on his late save: 'LIFT THE TRUCK. ONE HOUR.' wore '1 H', 'SELL HER THE TIME: TEN BATTERIES.' wore '+10 BAT \u00b7 1 H'. A chip part
     (batteries, hours, minutes, food, a fight) the choice's own words already say is dropped; what the choice does not say stays (the
     town that hears it, a wound, the hours a sale costs). The effect itself is untouched. */
  var NUMW = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100 };
  function saysCount(words, n, unit) {
    var w = String(words || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
    for (var i = 0; i < w.length; i++) { var v = /^\d+$/.test(w[i]) ? +w[i] : NUMW[w[i]]; if (v !== n) continue;
      for (var j = i + 1; j <= i + 2 && j < w.length; j++) if (unit.test(w[j])) return true; }
    return false;
  }
  function tagSaid(tag, words) {
    if (!tag) return tag;
    var UNIT = { BAT: /^batter/, H: /^hour/, MIN: /^minute/, FOOD: /^(food|meal|ration)/ };
    var keep = String(tag).split(' \u00b7 ').filter(function (x) {
      var m = /^[+-]?(\d+) (BAT|H|MIN|FOOD)$/.exec(String(x).trim());
      if (m) return !saysCount(words, +m[1], UNIT[m[2]]);
      if (/^A FIGHT$/.test(String(x).trim())) return !/\bfight\b/i.test(String(words || ''));
      return true; });
    return keep.length ? keep.join(' \u00b7 ') : '';
  }
  function card(o) {
    if (QUIET.on && o && o.quiet && (o.opts || []).length <= 1) return quiet(o);   /* __A_QUIET_EVENT_IS_A_POST__ */
    if (campOn()) { HELD = o; root.__ROADCARD_HELD = (root.__ROADCARD_HELD | 0) + 1; campWatch(); return; }   /* __THE_CARD_WAITS_FOR_THE_CAMP__ */
    if (UP) close(false);
    try { if (typeof travelInterrupt === 'function') travelInterrupt('event'); } catch (e) {}
    var M = root.BohemiaMaterials, kit = function (k, s) { try { return M && M.kit ? M.kit(k, s) : ''; } catch (e) { return ''; } };
    var el = document.createElement('div'); el.id = 'roadcard'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', String(o.name || 'someone'));
    el.style.cssText = 'position:fixed;inset:0;z-index:72;display:flex;align-items:center;justify-content:center;background:rgba(8,6,4,.46);pointer-events:auto';
    /* __THE_CARD_SIDEWAYS__ (WORLD 14, 11/10, rule 441(a): the phone both ways, no screen that cuts words). MEASURED on the demo at
       844 x 390: every card ran taller than the glass (the bank's 478 px of card in 348 px of box, the sick man's 374) and the last
       choice sat below the fold behind a scroll. NOW a wide, short glass lays the card in two columns: the face and the words on the
       left, the choices on the right, so all of it stands in the glass; upright it is the card it always was. */
    var VW = root.innerWidth || 360, VH = root.innerHeight || 640, WIDE = VW > VH && VH < 560;
    /* and the phone (UI TWO's: BOH_PHONE_RECT) is never over a choice. The card does not dodge it itself: UI FOUR's layer
       (bohemia_ui_nothing_pops.js) slides every voice clear of the phone. Sideways the card is only made narrow enough that the
       layer has the room to slide it (measured: a 780 px card on an 844 px glass had nowhere to go and the phone sat on its third
       choice); upright it is the card it always was. */
    var PR = null; try { PR = root.BOH_PHONE_RECT ? root.BOH_PHONE_RECT() : null; } catch (e) { PR = null; }
    if (!(PR && PR.on !== false && PR.width > 2 && PR.height > 2 && PR.width < VW / 2)) PR = null;
    var W = WIDE ? Math.min(780, Math.max(420, VW - 32 - (PR ? Math.round(PR.width) + 24 : 0))) : Math.min(352, Math.max(260, VW - 32));
    var MH = WIDE ? VH - 16 : VH - 40;
    if (WIDE) el.className = 'wide';
    root.__ROADCARD_ROOM = { wide: WIDE, w: W, h: MH, phone: PR ? { left: Math.round(PR.left), top: Math.round(PR.top), width: Math.round(PR.width), height: Math.round(PR.height) } : null };
    el.innerHTML = '<div class="rc" style="width:' + W + 'px;max-height:' + Math.round(MH) + 'px;overflow:auto;' + (WIDE ? 'display:flex;gap:14px;align-items:center;padding:10px 12px 10px;' : 'padding:14px 14px 12px;') + 'box-sizing:border-box;background:#2a2016;border:1px solid #4a3a26;border-radius:2px;' + kit('board', 1) + 'filter:drop-shadow(3px 2px 0 rgba(10,6,3,.6))">'
      + '<div class="rcl" style="' + (WIDE ? 'flex:1 1 0;min-width:0' : '') + '">'
      + (o.head ? '<div style="font:400 10px BohemiaCasing,ui-monospace,monospace;letter-spacing:1px;color:#9f8a64;margin-bottom:6px">' + esc2(o.head) + '</div>' : '')
      + '<div style="display:flex;gap:10px;align-items:center"><canvas class="rcface" width="128" height="128" style="width:76px;height:76px;flex:none;image-rendering:pixelated;background:#14100b;border:1px solid #4a3a26"></canvas>'
      + '<div style="min-width:0"><div style="font:400 15px BohemiaCasing,ui-monospace,monospace;letter-spacing:1px;color:#f2e4c6;text-shadow:0 1px 0 #000;line-height:1.2">' + esc2(o.name) + '</div>'
      + (o.from ? '<div style="margin-top:3px;font:400 11px BohemiaCasing,ui-monospace,monospace;letter-spacing:.6px;color:#cdb98e;line-height:1.25">' + esc2(o.from) + '</div>' : '') + '</div></div>'
      + '<div class="rctext" data-draft="true" style="margin-top:10px;padding:8px 10px 10px;background:#e6dcc4;color:#1f1710;' + kit('receipt', 1) + 'font:400 12px BohemiaROM,ui-monospace,monospace;line-height:1.45;white-space:pre-wrap">' + esc2(o.text) + '</div>'
      + (o.got && o.got.length ? '<div class="rcgot" style="margin-top:8px;font:400 11px BohemiaCasing,ui-monospace,monospace;letter-spacing:.8px;color:#e2b45a">' + esc2(o.got.join('  ·  ')) + '</div>' : '')
      + '</div>'   /* .rcl */
      + '<div class="rcb" style="display:flex;flex-direction:column;gap:8px;' + (WIDE ? 'flex:0 0 40%;min-width:0;margin-top:0' : 'margin-top:12px') + '"></div></div>';
    var box = el.querySelector('.rcb'), GUARD_MS = 500, now0 = function () { return (root.performance && performance.now) ? performance.now() : Date.now(); }, born = now0();
    /* the choices come up dim and light when they will answer (never a lit button that does nothing) */
    box.style.opacity = '.5'; box.style.transition = 'opacity 120ms linear'; setTimeout(function () { try { box.style.opacity = '1'; } catch (e) {} }, GUARD_MS);
    (o.opts || []).forEach(function (op, i) {
      var b = document.createElement('button'); b.setAttribute('data-road', String(i));
      b.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;padding:6px 10px;text-align:left;font:400 12px BohemiaCasing,ui-monospace,monospace;letter-spacing:.6px;line-height:1.2;color:#1f1710;background:' + (op.off ? '#7d7464' : i === 0 ? '#e2b45a' : '#b9ad92') + ';border:0;' + kit(i === 0 && !op.off ? 'tin_amber' : 'tin', 0.75) + 'cursor:' + (op.off ? 'default' : 'pointer') + (op.off ? ';opacity:.6' : '');
      var tg = tagSaid(op.tag, op.t);   /* SAY LESS TWO (rule 661(c)): a chip part the choice already says is not said twice */
      b.innerHTML = '<span>' + esc2(op.t) + '</span>' + (tg ? '<span class="rctag" style="flex:0 1 auto;max-width:52%;text-align:right;font-size:10px;opacity:.8">' + String(tg).split(' \u00b7 ').map(function (x) { return '<span style="white-space:nowrap">' + esc2(x) + '</span>'; }).join(' \u00b7 ') + '</span>' : '');   /* JOBS 8: a chip that says the town and the followers may take two lines, breaking between its parts, never inside one, never squashing the choice */
      if (op.off) b.disabled = true;
      /* __A_CARD_TAKES_NO_PRESS_IN_ITS_FIRST_BEAT__ (FIXES 2 11/14, ask row 611, FOUND BY EYES 11/11: Tia Carmen's card opened over
         Network as he walked in and his tap on the board answered her). A choice answers no press in the card's first beat (GUARD_MS, a beat
         at 120), nor one whose finger came down in it: the thumb already on its way to something else lands on nothing. */
      b.addEventListener('pointerdown', function () { b.__early = now0() - born < GUARD_MS; });
      b.addEventListener('pointerup', function (ev) { ev.stopPropagation(); ev.preventDefault(); var early = b.__early || now0() - born < GUARD_MS; b.__early = false;
        if (early) { root.__ROADCARD_EARLY = (root.__ROADCARD_EARLY | 0) + 1; return; }
        if (op.off || !UP || UP.el !== el) return; try { op.fn(); } catch (e) { root.__ROADEV_ERR = String(e && e.message || e); close(); } });
      box.appendChild(b);
    });
    ['pointerdown', 'touchstart', 'touchmove', 'touchend', 'wheel'].forEach(function (t) { el.addEventListener(t, function (ev) { ev.stopPropagation(); }, { passive: true }); });
    document.body.appendChild(el);
    var key = function (ev) { if (now0() - born < GUARD_MS) return; var k = String(ev.key || ''); var n = parseInt(k, 10); if (n >= 1 && n <= (o.opts || []).length) { ev.preventDefault(); ev.stopPropagation(); var op = o.opts[n - 1]; if (!op.off) { try { op.fn(); } catch (e) { close(); } } }
      else if (k === 'Enter' && (o.opts || []).length === 1) { ev.preventDefault(); ev.stopPropagation(); try { o.opts[0].fn(); } catch (e) { close(); } } };
    document.addEventListener('keydown', key, true);
    UP = { el: el, key: key, o: o }; campWatch();   /* __THE_CARD_WAITS_FOR_THE_CAMP__ */
    /* the face says it: PORTRAIT's head, the mouth on the beat, the game's one voice */
    var F = root.BohemiaCrewFaces, cv = el.querySelector('.rcface'), line = String(o.text || '').split('\n')[0].slice(0, 220);
    var face = function () { try { var FF = root.BohemiaCrewFaces; if (!FF || !o.look || !FF.has(o.look)) return; if (!FF.talk(cv, o.look, line)) FF.draw(cv.getContext('2d'), o.look, 128); } catch (e) {} };
    if (F) face(); else { try { var sc = document.createElement('script'); sc.src = '../engine/bohemia_crew_faces.js'; sc.onload = function () { try { BohemiaCrewFaces.ready(face); } catch (e) { face(); } }; document.head.appendChild(sc); } catch (e) {} }
    root.__ROADEV_CARD = { name: o.name, look: o.look, opts: (o.opts || []).map(function (x) { return x.t; }), at: Date.now() };
    return el;
  }

  /* ======================= THE DIRECTOR ======================= */
  function candidates(s) {
    var d = ground(), dn = day(), nt = night(), D = (EV && EV.director) || {}, rep = D.repeat_days == null ? 3 : D.repeat_days, out = [];
    try { if (typeof encRepeatDays === 'function') rep = encRepeatDays(); } catch (e) {}
    var ok = function (e) {
      if (!whereOk(e.where, d)) return false;
      if (e.when === 'day' && nt) return false; if (e.when === 'night' && !nt) return false;
      var n = e.needs || {};
      if (n.min_day && dn < n.min_day) return false;
      if (n.crisis) { var CS = null; try { CS = root.BohemiaCrisis && root.BohemiaCrisis.status(); } catch (er) { CS = null; } if (!CS || CS.phase !== 'live' || CS.kind !== n.crisis) return false; }   /* CRISIS ONE: only while that crisis is live */
      if (n.flag) { if (s.flags[n.flag] == null) return false; if (n.flag_days && dn - s.flags[n.flag] < n.flag_days) return false; }
      if (n.notflag && s.flags[n.notflag] != null) return false;
      if (n.men && men() < n.men) return false; if (n.bats && bats() < n.bats) return false;
      if (s.seen[e.id] != null) { if (e.once) return false; if (dn - s.seen[e.id] < rep) return false; }
      if (e.on) return false;   /* CONTENT 2: met another way (on: 'scavenge', after a search in a town's lot), never by the director */
      if ((n.party || n.raided || n.boss_sign || n.crew || n.place || n.home || n.boss || n.job || n.deed || n.company) && !ctxOf(n, s)) return false;   /* __THE_ROAD_MORE__ (n.company: WORLD 20 12/2, his company by the one line) */
      if (!truthful(e, ctxOf(n, s) || { town: nearTown() || 'the next town' })) return false;   /* __NO_CUSTOM_ON_HIS_SCREEN__ */
      return true;
    };
    ((EV && EV.events) || []).forEach(function (e) { if (ok(e)) out.push(e); });
    return out;
  }
  function pickOne(list) {
    var sum = 0; list.forEach(function (e) { sum += (e.weight || 1); }); var r = Math.random() * sum;
    for (var i = 0; i < list.length; i++) { r -= (list[i].weight || 1); if (r <= 0) return list[i]; }
    return list[list.length - 1] || null;
  }
  function busy() {
    if (UP || FIGHT || HELD || campOn()) return true;   /* __THE_CARD_WAITS_FOR_THE_CAMP__: no pick while he camps or a card waits for him */
    try { if (LOOP.fighting || (LOOP.frame && LOOP.frame.style.display === 'block')) return true; } catch (e) {}
    try { if (document.getElementById('meetcard')) return true; } catch (e) {}
    try { if (root.BohemiaMapCamp && root.BohemiaMapCamp.on && root.BohemiaMapCamp.on()) return true; } catch (e) {}   /* FIXES 2 11/14 (ask row 606): the road never talks over a standing camp, shown or not */
    return false;
  }
  /* THE FIRST REAL MINUTE, IN ONE PLACE (FIXES 6, 11/28, rule 495(b)): the director's first_minute_s (60, the second votes: nothing
     happens in the first minute), counted from when this director came up (T0). step, the scavenge meet and status() read it; before,
     step read the data and the scavenge meet its own 60000, and a checker could only guess the clock from outside (the alpha's frame
     loads this file 7 to 9 s in, so a check stepping at the frame's 62 s stepped inside the minute) */
  function firstMinuteLeft() { var D = (EV && EV.director) || {}; return Math.max(0, (D.first_minute_s == null ? 60 : D.first_minute_s) * 1000 - (Date.now() - T0)); }
  function step() {
    if (!EV || root.__ROADEV_OFF) return false;
    /* A SCRIPTED BROWSER IS NOT A PLAYER (CONTENT 11/2, measured: every_job_kind_gate's walks to a town stalled under a road card
       nobody in the script knew to answer, 5 of its checks red, and the trip gate's tap on the phone landed on the card). A real
       phone never runs under automation (navigator.webdriver), so on a phone the road always talks; a scripted walk meets the road
       only when it asks for it (window.__ROADEV_ON = true, as tools/bohemia_content_drive.js does); fire(id) works either way */
    try { if (root.navigator && root.navigator.webdriver && !root.__ROADEV_ON) return false; } catch (e) {}
    try { if (typeof MODE !== 'undefined' && MODE !== 'city') return false; } catch (e) {}
    if (busy()) return false;
    try { if (root.retreatQuiet && root.retreatQuiet()) return false; } catch (e) {}   /* __EVERYONE_IN_THE_FIGHT_HOLDS__ (RUN SEVEN, rule 413(i)(j)): no road card in the half day after a retreat */
    try { if (typeof root.townGround === 'function' && root.townGround(city.x, city.y)) return false; } catch (e) {}   /* rule 381, 273: a walk into a settlement is never stopped by a card on its ground */
    var s = st(), D = EV.director || {}; s.walked++;
    var gate = firstMinuteLeft() > 0 || day() < (D.first_day_min || 0)
      || s.walked - s.last < (D.gap_blocks || 22) || Math.random() >= (root.__ROADEV_CHANCE != null ? root.__ROADEV_CHANCE : (D.chance_per_block || 0.06));
    if (gate) { put(s); return false; }
    var c = candidates(s), e = pickOne(c);
    if (!e) { put(s); return false; }
    s.last = s.walked; put(s);
    return fire(e.id);
  }
  function fire(id) {
    if (!EV) return false;
    var e = null; (EV.events || []).forEach(function (x) { if (x.id === id) e = x; });
    if (!e) return false;
    var s = st(); s.seen[id] = day(); s.met++; s.log.push({ id: id, day: day(), at: at() }); s.log = s.log.slice(-60); put(s);
    root.__ROADEV_MET = (root.__ROADEV_MET || []).concat([id]);
    try { if (typeof travelInterrupt === 'function') travelInterrupt('event'); } catch (e2) {}
    var who = e.who || {}, cx = ctxOf(e.needs, s) || { town: nearTown() || 'the next town' };
    ask(e, cx);
    return true;
  }
  function ask(e, cx) {   /* the event's question (fire, and again when a pick goes BACK: __TWO_OF_YOUR_BEST__) */
    var who = e.who || {};
    card({ look: fill(who.look, cx), name: fill(who.name, cx), from: fill(who.from, cx), text: fill(e.says, cx), head: e.head ? fill(e.head, cx) : null, opts: (e.opts || []).slice(0, 3).map(function (o) {
      return { t: fill(o.t, cx), tag: tagOf(o, cx), off: !needOk(o.need), fn: function () { chose(e, o, cx); } }; }) });
  }
  function chose(e, o, cx) {
    var who = { name: fill((e.who || {}).name, cx), look: fill((e.who || {}).look, cx), from: fill((e.who || {}).from, cx) }, fx = fillFx(o.fx, cx);   /* __THE_ROAD_MORE__: his man's own look */
    if (fx && fx.flag && cx) { var s0 = st(); s0.fctx = s0.fctx || {}; s0.fctx[fx.flag] = cx; put(s0); }   /* a chain remembers what the map said (the town, the faction) */
    var r = apply(fx, { id: e.id, name: who.name, look: who.look, cx: cx, opt: (e.opts || []).indexOf(o), again: function () { ask(e, cx); } });
    var mo = mouthOf(r.by, who, cx, e.id);   /* SWEEP FOUR __THE_ANSWER_HAS_ITS_MOUTH__: the answer's own mouth (the stranger, one of his men, or the person the data names) */
    var s = st(); s.log.push({ id: e.id, chose: o.t, day: day() }); s.log = s.log.slice(-60); put(s);
    root.__ROADEV_CHOSE = (root.__ROADEV_CHOSE || []).concat([{ id: e.id, t: o.t, got: r.got }]);
    happened((who.name || 'Someone') + ' on the road: ' + o.t);
    if (r.say && (r.fight || !QUIET.on)) feed('@theroad', (mo.name ? mo.name + ': ' : '') + r.say);   /* the quiet card below posts its own line */
    if (r.fight) { close(false); return; }
    card({ quiet: true, look: mo.look, name: mo.name, from: mo.from, text: r.say || '...', got: r.got, head: null, opts: [{ t: 'GO ON', fn: function () { close(); } }] });   /* __A_QUIET_EVENT_IS_A_POST__: his answer, nothing to decide */
  }

  function status() {
    var s = st();
    return { ready: !!EV, events: EV ? EV.events.length : 0, walked: s.walked, last: s.last, met: s.met,
      seen: Object.keys(s.seen), flags: s.flags, card: !!UP, fighting: !!FIGHT, firstMinuteLeftMs: Math.round(firstMinuteLeft()) };
  }
  root.BohemiaRoadEvents = { QUIET: QUIET, load: load, ready: function () { return !!EV; }, step: step, fire: fire, card: card, close: close, apply: apply, tagOf: tagOf, tagSaid: tagSaid, heardOf: heardOf, heardTag: heardTag,
    would: function (id) { var s = st(), e = null; ((EV && EV.events) || []).forEach(function (x) { if (x.id === id) e = x; }); if (!e) return false; var n = e.needs || {}, cx = ctxOf(n, s);   /* CUSTOM ONE: the director's own two tests for this event's words, the map as it is */
      if ((n.party || n.raided || n.boss_sign || n.crew || n.place || n.home || n.boss || n.job || n.deed || n.company) && !cx) return false; return truthful(e, cx || { town: nearTown() || 'the next town' }); },
    fill: fill, truthful: truthful,
    why: function (id) { var s = st(), e = null; ((EV && EV.events) || []).forEach(function (x) { if (x.id === id) e = x; }); if (!e) return null; var n = e.needs || {}, cx = ctxOf(n, s), keyed = !!(n.party || n.raided || n.boss_sign || n.crew || n.place || n.home || n.boss || n.job || n.deed || n.company);   /* CUSTOM ONE: for a checker, which test held an event back */
      var c2 = cx || { town: nearTown() || 'the next town' }, who = e.who || {}, holes = []; [who.name, who.from, e.says, e.head].concat((e.opts || []).map(function (o) { return o.t; })).forEach(function (t) { if (t == null) return; var f = fill(String(t), c2), m = f.match(/\{[a-z_]+(\|[^}]*)?\}/g); if (m) holes = holes.concat(m); });
      return { ctx: !keyed || !!cx, truthful: truthful(e, c2), holes: holes }; },
    status: status, mouthOf: mouthOf, data: function () { return { events: EV }; }, up: function () { return !!UP; },
    fighting: function () { return !!FIGHT; }, picking: function () { return !!(FIGHT && FIGHT.picking); }, best: bestOf, held: function () { return { held: !!HELD, aside: !!(UP && UP.aside) }; } };
  load();
})(typeof window !== 'undefined' ? window : this);
