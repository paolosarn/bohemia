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
                           relations acts through the job system's settle); the dead he carries through the grinder's own hand
                           (engine/bohemia_grinder.js: the pile the company brings home from a won fight, a day before they turn).
     THE FEED              the people of a line post on the phone (BohemiaFeed.mouth, the feed's door for the map's own words).
     THE MAP               every town where somebody of a line waits for him gets the job system's ring (slices/bohemia_job_kinds.js
                           draw, the side quests' own line beside it); a tap on the town walks there as always.
     THE DEAD COME HOME    a won fight brings its dead home when a line wants them (the grinder's carry, its one condition widened
                           in BOHEMIA_CITY_WORLD.html __THE_GRINDER__), with or without a grinder of his own.
   Saved under one key, stamped with the campaign (a new game is a new campaign and forgets it, like the company's goals).
   API: window.BohemiaQuestLinesMap = { ready(), facts(), here(), show(), pick(line, thread, i), places(), wants(what), view(), log() }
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
  function dead() {
    try { if (typeof grindReady === 'function' && grindReady()) return grindSt().pile.filter(function (p) { return p && p.kind === 'man'; }).map(function (p) { return { min: p.min | 0 }; }); } catch (e) {}
    return [];
  }
  function bats() { try { return loopBats() | 0; } catch (e) { return 0; } }
  function best() {   /* his best man, the camp's one voice (slices/bohemia_camp_moments.js who) */
    try { var Y = window.BohemiaYourPlace, w = Y && Y.who ? Y.who() : null; if (w && w.look && w.name) return { name: String(w.name).toUpperCase(), look: w.look }; } catch (e) {}
    try { if (typeof window.campSpeaker === 'function') { var s = window.campSpeaker(); if (s && s.look && s.name) return { name: String(s.name).toUpperCase(), look: s.look }; } } catch (e) {}
    return null;
  }
  function facts(t) { return { now: now(), day: day(), town: t === undefined ? town() : t, dead: dead(), bats: bats(), best: best() }; }

  /* ---------- doing what the rules ask ---------- */
  function feed(who, txt, kind) {
    try { if (window.BohemiaFeed && window.BohemiaFeed.mouth) { window.BohemiaFeed.mouth({ who: who, txt: txt, kind: kind || 'world', draft: true }); return; } } catch (e) {}
    try { if (window.BOHEMIA_FEED) window.BOHEMIA_FEED.push({ who: who, txt: txt, kind: kind || 'world', draft: true }); } catch (e) {}
  }
  function perform(intents, ctx) {
    var fx = {}, moods = [], got = [], E = R();
    (intents || []).forEach(function (x) {
      if (x.sell_dead) { try { var h = window.BohemiaGrinder.hand(grindSt(), { n: x.sell_dead.n, fresh_h: x.sell_dead.fresh_h, min: now() }); grindSave();
        if (h.n) got.push('-' + h.n + (h.n === 1 ? ' BODY' : ' BODIES')); } catch (e) { window.__QUEST_LINES_ERR = String(e && e.message || e); } }
      if (x.bats) fx.bats = (fx.bats || 0) + x.bats;
      if (x.food) fx.food = (fx.food || 0) + x.food;
      if (x.mood) moods.push(x.mood);
      if (x.post) { feed(x.post.who, x.post.txt, 'world'); note({ post: x.post.id, line: x.post.line }); }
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
      if (!r.ok) return ''; r.intents.forEach(function (x) { if (x.bats) fx.bats = (fx.bats || 0) + x.bats; if (x.food) fx.food = (fx.food || 0) + x.food; if (x.mood && !fx.mood) fx.mood = x.mood; });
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
    if (!READY || !Q() || UP) return false;
    var t = town(); if (!t || !VISIT || VISIT.town !== t || busy()) return false;
    var s = st(), list = Q().here(s, facts(t)), E = R();
    list.forEach(function (m) { if (m.ready || !m.waits || m.waitedOnce) return;   /* still waiting on him: said once, on the feed */
      Q().waited(s, m.line, m.beat); E.card({ quiet: true, look: m.who.look, name: m.who.name, from: m.who.from, text: m.waits, head: m.place.name, opts: [] });
      note({ waits: m.beat, line: m.line }); });
    var m = list.filter(function (x) { return x.ready && x.options.length && !VISIT.met[x.line + ':' + x.thread + ':' + x.beat]; })[0];
    save();
    if (!m || VISIT.n >= 3) return false;
    VISIT.met[m.line + ':' + m.thread + ':' + m.beat] = 1; VISIT.n++;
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
    var got = perform(r.intents, { id: 'line:' + lineId, name: r.who.name, why: 'quest line: ' + (L ? L.title : lineId) });
    save();
    note({ chose: i, line: lineId, thread: thread, intents: r.intents.length, got: got, outcome: r.outcome, ended: r.ended });
    try { if (typeof DAY !== 'undefined' && DAY.happened) DAY.happened((L ? L.title : '') + ': ' + r.who.name + '.', 'line'); } catch (e) {}
    if (r.reply || got.length) E.card({ quiet: true, look: r.who.look, name: r.who.name, from: r.who.from, text: r.reply || '...', got: got, head: m ? m.place.name : '', opts: [{ t: 'GO ON', fn: function () { E.close(false); } }] });
    else { try { E.close(false); } catch (e) {} }
    try { if (typeof saveNow === 'function') setTimeout(function () { try { saveNow('quest line'); } catch (e) {} }, 0); } catch (e) {}
    setTimeout(function () { try { show(); } catch (e) {} }, 700);   /* the next person in the same town, if any */
    return r;
  }

  /* ---------- the town tells the map when he walks in and out (its own messages; the arrival line goes first) ---------- */
  window.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_SETTLEMENT') return;
    if (d.act === 'arrive') VISIT = { town: town() || String(d.place || ''), n: 0, met: {}, armed: false };
    if (d.act === 'arrived' && VISIT) { VISIT.armed = true; setTimeout(function () { try { show(); } catch (e) {} }, 400); }
    if (d.act === 'leave') { VISIT = null; UP = null; }
  });

  /* ---------- the clock: a line starts, a post or a weekly payment falls due; and a person waiting in the open town ---------- */
  function tick() {
    if (!READY || !Q()) return;
    var s = st(), out = Q().tick(s, facts());
    if (out.length) { perform(out, { id: 'line:clock', name: '', why: 'quest line' }); note({ due: out.length }); }
    save();
    if (VISIT && VISIT.armed && !UP && town() === VISIT.town) show();
  }
  setInterval(function () { try { if (!document.hidden) tick(); } catch (e) { window.__QUEST_LINES_ERR = String(e && e.message || e); } }, 2000);

  /* ---------- the map's rings: every town where somebody of a line waits for him ---------- */
  function places() {
    if (!READY || !Q()) return [];
    var bs = null; try { bs = ctBases(); } catch (e) {} if (!bs) return [];
    return Q().places(st(), facts()).map(function (p) {
      var k = Object.keys(bs).filter(function (n) { return n.toUpperCase() === String(p.town).toUpperCase(); })[0], b = k && bs[k];
      return b ? { id: 'line:' + p.line + ':' + p.thread, name: p.name, act: 'SEE', x: b.x | 0, y: b.y | 0, town: true, line: p.line } : null;
    }).filter(Boolean);
  }
  function wants(what) { try { return READY && !!Q() && Q().wants(st(), what); } catch (e) { return false; } }
  function view() { return READY && Q() ? Q().view(st(), facts()) : []; }

  window.BohemiaQuestLinesMap = { ready: function () { return READY; }, facts: facts, here: here, show: show, pick: pick, places: places, wants: wants, view: view,
    log: function () { return LOG.slice(); }, up: function () { return UP ? { line: UP.line, thread: UP.thread, beat: UP.beat, who: UP.who.name } : null; } };
})();
