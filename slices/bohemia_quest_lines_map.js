/* ==========================================================================================================
   THE QUEST LINES ON THE MAP  (QUEST LINES ONE, 12/6/26; VAMILY rules 525, 526, 527, 388, 469, 522(d), 495(b), 512)

   The map's side of the quest lines. The rules are engine/bohemia_quest_lines.js; every word, person, place and number is
   records/target/BOHEMIA_QUEST_LINES.json. This file owns no words. It hands the rules what the map knows and does what they ask,
   each through the one place in the game that already does it (rule 495(b), one thing one place):
     A MOUTH WITH A FACE   the road's mouth card (slices/bohemia_road_events.js card): the person's portrait talking the line, the
                           name, where they stand, two or three choices with what each costs on its chip. It comes up when he walks
                           into the town where somebody of a line waits (the town's own arrival line first), one person at a time.
                           A line with nothing to decide (a person still waiting on him, the answer after a choice) is never a card:
                           it is a post on the phone's feed (rule 398(b), the road's own quiet card).
     WHAT A CHOICE DOES    batteries, food and a town's opinion through the road's apply (the purse, the wagon, Battle Brothers'
                           relations acts through the job system's settle); the mystery meat he carries through its owner's hand
                           (slices/bohemia_carcass.js handMeat: WORLD TWENTY-SEVEN's sacks, a day before they turn).
     THE FEED              the people of a line post on the phone (BohemiaFeed.mouth, the feed's door for the map's own words).
     A PERK POINT          a beat's perk_point (PERKS TEN 12/10, VAMILY rule 601(c)): the roster's one door (engine/bohemia_roster.js
                           grantPoint: the main character only, once, saved on his climb and in its book); the card under the
                           speaker's face carries +1 PERK POINT like any chip. Once the lines are read and one of them can give a
                           point, this page asks for the roster engine (only a NEW GAME's first town loads it here) and its climbing
                           numbers alone (loadXp, rules.json), never its whole data.
     THE MAP               every town where somebody of a line waits for him gets the job system's ring (slices/bohemia_job_kinds.js
                           draw, the side quests' own line beside it); a tap on the town walks there as always.
   Saved under one key, stamped with the campaign (a new game is a new campaign and forgets it, like the company's goals).
     THE MAIN QUEST (QUEST LINES TWO 12/6, VAMILY rule 555(c)): tracker() is what the phone's main-quest slot and its page show (the
                           rules' tracker with every face as its picture's file, engine/bohemia_crew_faces.js src); the map's ring of
                           the main quest's town is a tap that walks there (the town's own tap); a choice saves the game at once.
   API: window.BohemiaQuestLinesMap = { ready(), facts(), here(), show(), pick(line, thread, i), places(), view(), tracker(), tick(), log(), up() }
   Read hook: window.__QUEST_LINES (the log).
   ========================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaQuestLinesMap) return;
  var KEY = 'bohemia.questlines.v1', ST = null, READY = false, LOG = [], LAST = '', VISIT = null, UP = null;
  window.__QUEST_LINES = LOG;
  function Q() { return window.BohemiaQuestLines || null; }
  function R() { return window.BohemiaRoadEvents || null; }
  function note(o) { o.at = Date.now(); LOG.push(o); if (LOG.length > 60) LOG.splice(0, LOG.length - 60); }
  try { fetch('../records/target/BOHEMIA_QUEST_LINES.json').then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d && Q() && Q().setData(d)) READY = true; }).catch(function () {}); } catch (e) {}

  /* ---------- the record: one key, the campaign's ---------- */
  function campaign() { try { var TC = window.BohemiaTownClock; return TC && TC.campaign ? String(TC.campaign()) : ''; } catch (e) { return ''; } }
  function st() {
    var c = campaign(); if (ST && ST.campaign === c) return ST;
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    ST = Q().load(o, c); return ST;
  }
  function save() { try { var s = JSON.stringify(ST); if (s !== LAST) { localStorage.setItem(KEY, s); LAST = s; } } catch (e) {} }

  /* ---------- what the map knows ---------- */
  function now() {   /* the grinder's clock, so the dead he carries and the line agree on how fresh they are */
    try { if (typeof grindMin === 'function') return grindMin(); } catch (e) {}
    try { return (loopDay() | 0) * 1440 + (T.min | 0); } catch (e) { return 0; }
  }
  function day() { try { return loopDay() | 0; } catch (e) { return 0; } }
  function town() { try { return LOOP.open && !LOOP.open.camp && LOOP.open.name ? String(LOOP.open.name) : null; } catch (e) { return null; } }
  /* the dead he carries: the mystery meat in his stash (WORLD TWENTY-SEVEN's sacks, slices/bohemia_carcass.js: a won fight against
     people leaves a bundle under a tarp, one tap and an hour), each with when it was taken */
  function dead() {
    try { var C = window.BohemiaCarcass, t = now(); if (C && C.meatHeld) return C.meatHeld('mystery').map(function (m) { return { min: t - (m.age | 0) }; }); } catch (e) {}
    return [];
  }
  function bats() { try { return loopBats() | 0; } catch (e) { return 0; } }
  function best() {   /* his best man, the camp's one voice (slices/bohemia_camp_moments.js who) */
    try { var Y = window.BohemiaYourPlace, w = Y && Y.who ? Y.who() : null; if (w && w.look && w.name) return { name: String(w.name).toUpperCase(), look: w.look }; } catch (e) {}
    try { if (typeof window.campSpeaker === 'function') { var s = window.campSpeaker(); if (s && s.look && s.name) return { name: String(s.name).toUpperCase(), look: s.look }; } } catch (e) {}
    return null;
  }
  /* THE LEADERS' WEB (FACTIONS TWO, rule 527; slices/bohemia_leaders_live.js over engine/bohemia_leaders.js): the acts of the last
     twelve days (a line that rides the web is cast from them), each town's leader (his name and face), the valley's towns. Read once a
     game day and kept: the web walks its own history, so a day's answer does not change inside the day */
  var WEB = { day: -1, acts: [], leaders: {}, towns: null };
  function web() {
    var d = day(); if (WEB.day === d && WEB.towns) return WEB;
    var LL = window.BohemiaLeadersLive, X = window.BohemiaLeaders, W = null;
    try { W = LL && LL.web ? LL.web() : null; } catch (e) { W = null; }
    var acts = [], leaders = {}, towns = null;
    try { towns = Object.keys(ctBases() || {}); } catch (e) { towns = null; }
    if (W && X) {
      try { acts = X.acts(W, Math.max(1, d - 12), d).map(function (h) { return { id: h.act, a: h.a, b: h.b, day: h.day | 0 }; }); } catch (e) { acts = []; }
      try { (W.towns || []).forEach(function (t) { var l = X.leader(W, t); if (l && (l.said || l.name)) leaders[t] = { name: String(l.said || l.name), look: l.look || null }; }); } catch (e) {}
      WEB = { day: d, acts: acts, leaders: leaders, towns: towns };   /* kept for the day only once the web answered */
    } else WEB = { day: -1, acts: [], leaders: {}, towns: towns };
    return WEB;
  }
  function facts(t) { var w = web(); return { now: now(), day: day(), town: t === undefined ? town() : t, dead: dead(), bats: bats(), best: best(), acts: w.acts, leaders: w.leaders, towns: w.towns }; }
  /* the map's rings ask every frame: only the clock and the leaders' names, nothing that reads the purse or the pile */
  function lightFacts() { var w = web(); return { now: now(), day: day(), town: null, dead: [], bats: 0, best: null, acts: w.acts, leaders: w.leaders, towns: w.towns }; }

  /* ---------- THE PRICE OF A SACK IS THE ECONOMY'S (ECONOMY TEN, engine/bohemia_stall_prices.js meatPays over stall_prices.json meat):
     what this town's stew pot pays for each of the sacks the sale would take, the freshest first (the same ones the carcass hands over),
     a turning sack at the pot's own half; times the line's number; as batteries, or as links at so many nights a battery ---------- */
  var STALL = null;
  try { fetch('../records/target/bb/stall_prices.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d) STALL = d; }).catch(function () {}); } catch (e) {}
  function sackPrice(x, t) {
    var C = window.BohemiaCarcass, P = window.BohemiaStallPrices; if (!x || x.pay !== 'stew' || !C || !C.meatHeld || !P || !P.meatPays || !STALL) return null;
    var CD = C.data ? C.data() : null, g = function (o, k, d) { var v = o && o[k]; v = v && typeof v === 'object' && 'value' in v ? v.value : v; return v == null ? d : +v; };
    var keep = g(CD && CD.people && CD.people.stash, 'keep_h', 24) * 60, turn = g(CD && CD.meat_stash, 'turning_h', 6) * 60, lim = (x.fresh_h == null ? 24 : x.fresh_h) * 60;
    var tier = 'town'; try { tier = mapTierOf(t) || 'town'; } catch (e) {}
    var list = C.meatHeld('mystery').filter(function (m) { return m.age < lim; }).sort(function (a, b) { return a.age - b.age; }).slice(0, Math.max(0, x.n | 0)), sum = 0;
    list.forEach(function (m) { var r = P.meatPays(STALL, 'mystery', { kg: m.kg, place: t, tier: tier, turning: m.age >= keep - turn }); sum += (r && r.pays) || 0; });
    sum *= (x.times || 1);
    return x.links != null ? { food: Math.round(sum * x.links) } : { bats: Math.round(sum) };
  }

  /* ---------- doing what the rules ask ---------- */
  function feed(who, txt, kind) {
    try { if (window.BohemiaFeed && window.BohemiaFeed.mouth) { window.BohemiaFeed.mouth({ who: who, txt: txt, kind: kind || 'world', draft: true }); return; } } catch (e) {}
    try { if (window.BOHEMIA_FEED) window.BOHEMIA_FEED.push({ who: who, txt: txt, kind: kind || 'world', draft: true }); } catch (e) {}
  }
  function perform(intents, ctx) {
    var fx = {}, moods = [], got = [], E = R();
    (intents || []).forEach(function (x) {
      if (x.sell_dead) { try { var pr = sackPrice(x.sell_dead, town()); if (pr) { if (pr.bats) fx.bats = (fx.bats || 0) + pr.bats; if (pr.food) fx.food = (fx.food || 0) + pr.food; }   /* priced before they go */
        var h = window.BohemiaCarcass.handMeat('mystery', x.sell_dead.n, (x.sell_dead.fresh_h == null ? 24 : x.sell_dead.fresh_h) * 60);
        if (h.n) got.push('-' + h.n + (h.n === 1 ? ' SACK' : ' SACKS')); } catch (e) { window.__QUEST_LINES_ERR = String(e && e.message || e); } }
      if (x.bats) fx.bats = (fx.bats || 0) + x.bats;
      if (x.food) fx.food = (fx.food || 0) + x.food;
      if (x.mood) moods.push(x.mood);
      if (x.post) { feed(x.post.who, x.post.txt, 'world'); note({ post: x.post.id, line: x.post.line }); }
      if (x.perk_point) { var g = null; try { var BR = window.BohemiaRoster; g = BR && BR.grantPoint ? BR.grantPoint('line:' + x.perk_point.line + ':' + x.perk_point.beat, day()) : { ok: false, why: 'no roster' }; } catch (e) { g = { ok: false, why: String(e && e.message || e) }; }
        if (g && g.ok) got.push('+1 PERK POINT');
        note({ perk_point: x.perk_point.line + ':' + x.perk_point.beat, ok: !!(g && g.ok), why: g && g.why || null, saved: !!(g && g.saved) }); }
    });
    if (E && E.apply) {
      if (fx.bats || fx.food) { try { got = got.concat(E.apply(fx, ctx).got || []); } catch (e) { window.__QUEST_LINES_ERR = String(e && e.message || e); } }
      moods.forEach(function (m) { try { got = got.concat(E.apply({ mood: { place: 'faction:' + String(m.faction).toLowerCase(), act: m.act } }, ctx).got || []); } catch (e) {} });
    }
    return got;
  }
  /* what a choice costs, on its chip, worked out on a copy of the record before he picks (the road's own chip words) */
  function chip(m, i) {
    try { var c = JSON.parse(JSON.stringify(st())), r = Q().choose(c, facts(m.place.town), m.line, m.thread, i), fx = {};
      if (!r.ok) return ''; r.intents.forEach(function (x) { if (x.bats) fx.bats = (fx.bats || 0) + x.bats; if (x.food) fx.food = (fx.food || 0) + x.food; if (x.mood && !fx.mood) fx.mood = x.mood;
        var pr = x.sell_dead ? sackPrice(x.sell_dead, m.place.town) : null; if (pr) { if (pr.bats) fx.bats = (fx.bats || 0) + pr.bats; if (pr.food) fx.food = (fx.food || 0) + pr.food; } });
      return R() && R().tagOf ? R().tagOf({ fx: fx }) : ''; } catch (e) { return ''; }
  }

  /* ---------- WHO IS HERE: one person at a time, a card only when there is a choice ---------- */
  function here() { if (!READY || !Q()) return []; return Q().here(st(), facts()); }
  function busy() {
    var E = R(); if (!E || !E.card) return true;
    try { if (E.up && E.up()) return true; if (E.fighting && E.fighting()) return true; } catch (e) {}
    try { if (LOOP.fighting) return true; } catch (e) {}
    return false;
  }
  function show() {
    if (!READY || !Q() || UP || HOLD) return false;
    var V = visitNow(); if (!V || !V.armed || busy()) return false;
    var t = V.town;
    var s = st(), list = Q().here(s, facts(t)), E = R();
    list.forEach(function (m) { if (m.ready || !m.waits || m.waitedOnce) return;   /* still waiting on him: said once, on the feed */
      Q().waited(s, m.line, m.beat); E.card({ quiet: true, look: m.who.look, name: m.who.name, from: m.who.from, text: m.waits, head: m.place.name, opts: [] });
      note({ waits: m.beat, line: m.line }); });
    var m = list.filter(function (x) { return x.ready && x.options.length && !VISIT.met[x.line + ':' + x.thread + ':' + x.beat]; })[0];
    save();
    /* three people a visit; the person who just spoke, still talking (the beat his own answer led to, PERKS TEN's cold room: the best man
       found the notebook, then says what reading it did to you), is the same conversation, never a fourth person (measured: Ines, Doris and
       the best man fill a visit, so his second line waited for the next walk into the town) */
    if (!m || (VISIT.n >= 3 && !(VISIT.last && VISIT.last === m.line + ':' + m.thread + ':' + m.who.name))) return false;
    if (!(VISIT.last && VISIT.last === m.line + ':' + m.thread + ':' + m.who.name)) VISIT.n++;
    VISIT.met[m.line + ':' + m.thread + ':' + m.beat] = 1; VISIT.last = m.line + ':' + m.thread + ':' + m.who.name;
    UP = m;
    E.card({ look: m.who.look, name: m.who.name, from: m.who.from, text: m.says, head: m.place.name,
      opts: m.options.map(function (o) { return { t: '“' + o.t + '”', tag: chip(m, o.i), off: o.off, fn: function () { pick(m.line, m.thread, o.i); } }; }) });
    note({ card: m.beat, line: m.line, who: m.who.name });
    return true;
  }
  function pick(lineId, thread, i) {
    var E = R(), s = st(), m = UP && UP.line === lineId && UP.thread === thread ? UP : null, f = facts(m ? m.place.town : undefined);
    var L = Q().line(lineId), r = Q().choose(s, f, lineId, thread, i);
    UP = null;
    if (!r.ok) { note({ refused: r.why, line: lineId, thread: thread }); try { E.close(false); } catch (e) {} return r; }
    var go = function () {
      var got = perform(r.intents, { id: 'line:' + lineId, name: r.who.name, why: 'quest line: ' + (L ? L.title : lineId) });
      save();
      note({ chose: i, line: lineId, thread: thread, intents: r.intents.length, got: got, outcome: r.outcome, ended: r.ended });
      try { if (typeof DAY !== 'undefined' && DAY.happened) DAY.happened((L ? L.title : '') + ': ' + r.who.name + '.', 'line'); } catch (e) {}
      if (r.reply || got.length) E.card({ quiet: true, look: r.who.look, name: r.who.name, from: r.who.from, text: r.reply || '...', got: got, head: m ? m.place.name : '', opts: [{ t: 'GO ON', fn: function () { E.close(false); } }] });
      else { try { E.close(false); } catch (e) {} }
      try { if (typeof saveNow === 'function') setTimeout(function () { try { saveNow('quest line'); } catch (e) {} }, 0); } catch (e) {}
      setTimeout(function () { try { show(); } catch (e) {} }, 700);   /* the next person in the same town, if any */
    };
    /* PERKS TEN: a choice that gives him a perk point waits for the roster's climbing numbers (asked for at the first tick, so almost
       always here already); the line's record is saved only once the point is in, so a page closed between the two plays the beat again */
    var BR = window.BohemiaRoster, needXp = r.intents.some(function (x) { return x.perk_point; }) && !(BR && BR.data && BR.data.xp);
    if (needXp) { HOLD = true; xpReady().then(function () { HOLD = false; go(); }, function () { HOLD = false; go(); }); }
    else go();
    return r;
  }

  /* ---------- A VISIT FOLLOWS THE OPEN TOWN ITSELF (the map's LOOP.open: a new open is a new visit, however it was opened) ----------
     MEASURED: the town says 'arrive' and 'arrived' only when it shows its own arrival line, the first walk-in of a day; walking back in
     the same day it says nothing. So a visit begins when the open town changes; if the town is saying its arrival line ('arrive'), the
     line's people wait for it to finish ('arrived'); if it says nothing, they wait a moment (ARM_MS) and come up. */
  var ARM_MS = 2500;
  function openRec() { try { return LOOP.open && !LOOP.open.camp && LOOP.open.name ? LOOP.open : null; } catch (e) { return null; } }
  function visitNow() {
    var r = openRec();
    if (!r) { if (VISIT) note({ visitEnds: VISIT.town }); VISIT = null; return null; }
    if (!VISIT || VISIT.rec !== r) { VISIT = { rec: r, town: String(r.name), n: 0, met: {}, armed: false, heard: false, since: Date.now() }; note({ visit: VISIT.town }); }
    if (!VISIT.armed && !VISIT.heard && Date.now() - VISIT.since > ARM_MS) VISIT.armed = true;
    return VISIT;
  }
  window.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_SETTLEMENT') return;
    if (d.act === 'arrive') { var v = visitNow(); if (v) v.heard = true; }
    if (d.act === 'arrived') { var v2 = visitNow(); if (v2) { v2.armed = true; setTimeout(function () { try { show(); } catch (e) {} }, 400); } }
    if (d.act === 'leave') { if (VISIT) { VISIT.armed = false; VISIT.heard = true; } UP = null; }   /* his LEAVE: nobody else comes up while the town closes */
  });

  /* ---------- the clock: a line starts, a post or a weekly payment falls due; and a person waiting in the open town ---------- */
  /* PERKS TEN: THE ROSTER ON THIS PAGE. MEASURED in the demo (gates/one_more_perk_point_gate.js): this page loads the roster engine only
     on a NEW GAME's first town (__THE_GAME_STARTS_IN_A_TOWN__'s need), so a game opened by CONTINUE had none and a beat's point had
     nowhere to go. When a line in the file can give a point, the engine is asked for here (never twice: a script tag already asking
     for it is waited on), then its climbing numbers (loadXp, rules.json only) */
  var XP_ASKED = false, HOLD = false, ROSTER_P = null;
  function givesPoints() { var d = Q() && Q().data(); return !!(d && d.lines.some(function (L) { return L.main && Object.keys(L.beats || {}).some(function (k) { return (L.beats[k].options || []).some(function (o) { return (o.do || []).some(function (e) { return e.perk_point != null; }); }); }); })); }
  function rosterReady() {
    if (window.BohemiaRoster) return Promise.resolve(window.BohemiaRoster);
    if (!ROSTER_P) ROSTER_P = new Promise(function (res) {
      var done = function () { res(window.BohemiaRoster || null); };
      try { var was = document.querySelector('script[src$="engine/bohemia_roster.js"]');
        if (was) { was.addEventListener('load', done); was.addEventListener('error', done); setTimeout(done, 8000); return; }
        var sc = document.createElement('script'); sc.src = '../engine/bohemia_roster.js'; sc.onload = done; sc.onerror = done; document.head.appendChild(sc); } catch (e) { done(); } });
    return ROSTER_P;
  }
  function xpReady() { return rosterReady().then(function (BR) { return BR && BR.loadXp ? BR.loadXp('../records/target/bb/').then(function () { return BR; }) : BR; }); }
  function tick() {
    if (!READY || !Q()) return;
    if (HOLD) return;   /* a choice is waiting on the climbing numbers: its line is saved with its point, never before */
    if (!XP_ASKED && givesPoints()) { XP_ASKED = true; xpReady().catch(function () { XP_ASKED = false; ROSTER_P = null; }); }
    /* the town he is in is the only town that talks: a visit ends when the open town changes (closed by the game, not his LEAVE: a
       fight out of the town, a jump), and a card of ours from another town never stands over this one */
    var V0 = visitNow(), t0 = V0 ? V0.town : null;
    if (UP && UP.place.town !== t0) { try { var E0 = R(), C0 = window.__ROADEV_CARD; if (E0 && E0.up && E0.up() && C0 && C0.name === UP.who.name) E0.close(false); } catch (e) {} note({ dropped: UP.beat, line: UP.line }); UP = null; }
    var s = st(), out = Q().tick(s, facts());
    if (out.length) { perform(out, { id: 'line:clock', name: '', why: 'quest line' }); note({ due: out.length }); }
    save();
    if (V0 && V0.armed && !UP) show();
  }
  setInterval(function () { try { if (!document.hidden) tick(); } catch (e) { window.__QUEST_LINES_ERR = String(e && e.message || e); } }, 2000);

  /* ---------- the map's rings: every town where somebody of a line waits for him ---------- */
  function places() {
    if (!READY || !Q()) return [];
    var bs = null; try { bs = ctBases(); } catch (e) {} if (!bs) return [];
    return Q().places(st(), lightFacts()).map(function (p) {
      var k = Object.keys(bs).filter(function (n) { return n.toUpperCase() === String(p.town).toUpperCase(); })[0], b = k && bs[k];
      return b ? { id: 'line:' + p.line + ':' + p.thread, name: p.name, act: 'SEE', x: b.x | 0, y: b.y | 0, town: true, line: p.line, main: !!(Q().line(p.line) || {}).main, townName: k } : null;
    }).filter(Boolean);
  }
  function view() { return READY && Q() ? Q().view(st(), lightFacts()) : []; }
  /* the main quest for the phone (rule 555(c)): the rules' tracker, each person's face as a picture's file the phone can show */
  function faceSrc(look) { try { var F = window.BohemiaCrewFaces; return F && F.has(look) ? F.src(look, 'rest', 64) : null; } catch (e) { return null; } }
  function tracker() {
    if (!READY || !Q()) return null;
    var t = Q().tracker(st(), facts(null)); if (!t) return null;
    t.steps.forEach(function (x) { x.who.face = faceSrc(x.who.look); });
    t.people.forEach(function (x) { x.face = faceSrc(x.look); });
    return t;
  }

  window.BohemiaQuestLinesMap = { ready: function () { return READY && !!STALL; }, sackPrice: sackPrice, facts: facts, here: here, show: show, pick: pick, places: places, view: view, tracker: tracker, tick: tick,
    log: function () { return LOG.slice(); }, up: function () { return UP ? { line: UP.line, thread: UP.thread, beat: UP.beat, who: UP.who.name } : null; } };
})();
