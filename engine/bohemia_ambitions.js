/* BOHEMIA AMBITIONS -- THE COMPANY'S NEXT GOAL (JOBS 6, 12/5/26; VAMILY rule 493(c), with 499(h) and 506(e)).
   REBUILT. PEOPLE's 9/30 file was a goal a STREET COMPANION proposed while he walked beside you (the walk the 9/28 rulings killed:
   'the character moving tile to tile through the city is DEAD'), paid in electricity because the company then had no renown. On
   the Battle Brothers map nobody walks beside him, so in two months of play it never said a word (MEASURED 12/5 on the demo: the
   bark returned at its first line, CT_WALKS_WITH is never set on the map; its gate stubbed a companion to pass). The renown it lacked
   exists since 10/25 (engine/bohemia_renown.js) and rule 506(e) pays an ambition +100. Its post-mortem: graveyard/
   POSTMORTEM_AMBITIONS_WALK_ERA_12_5_26.txt.

   PAOLO (rule 493(c), 11/27): 'the company's next goal on the phone (Battle Brothers' ambitions; a face says it, never a pop-up)'.
   Rule 499(h), his words 11/30: 'we need to always think about how battle brothers did it and then we add to it'.

   HOW BATTLE BROTHERS DOES IT (the wiki dump, reference/library/grok/wiki/PAGES_ALL.tar.gz: bb_all/0053_Ambitions, 1234_Make Nobles
   Aware, 0052_Ambition Failed and each ambition's own page; read 12/5): when the company has no ambition it is offered a short list
   and picks one; 'all ambitions give at least 100 renown' (a few 250); most open only after earlier ones are kept ('must have
   completed at least 2 ambitions'), and some only once a fact is true ('must have raided a caravan'); one already true when the list
   comes up is 'permanently marked as already completed' (no pay); 'cancelling an ambition only results in waiting a day or two
   before getting to choose again' and the dropped one is not offered the next time; 'Make Nobles Aware' (Professional, 1,050) needs
   two kept and 800 renown, and then the noble houses give contracts (ours: rule 506(b), the big houses' bosses talk at 1,050).

   OURS: the rows are records/target/bb/ambitions.json (Battle Brothers' own, in our words, draft:true; TUNING owns the numbers, a
   modder adds a goal as a row), each reading a fact this game already counts. This file is the rules and the company's record of
   them, nothing else: it draws nothing and says nothing. The map's side (slices/bohemia_company_goals.js) hands it the facts and
   puts the words in the best man's mouth (the camp's one voice, slices/bohemia_camp_moments.js tell); the phone's FEED page shows
   the goal and the choice (slices/bohemia_phone.js __OUR_GOAL__).

     BohemiaAmbitions.load(doc)        the table (in a page: fetched from records/target/bb/ambitions.json on load)
     BohemiaAmbitions.ready()          the table is in
     BohemiaAmbitions.offer(f)         the goals he may pick now (up to offer_max), each { id, goal, says, have, need }; [] while a goal
                                       is held, before first_day, or in the wait after one is kept or let go. Goals already true are
                                       marked passed here, unpaid (Battle Brothers' 'permanently marked as already completed').
     BohemiaAmbitions.pick(id, f)      the company's goal from now; a 'more' goal counts from here. Returns the row or null.
     BohemiaAmbitions.drop(f)          let it go: not offered the next time, the next list a day later (days_after_drop)
     BohemiaAmbitions.held(f)          { id, goal, says, have, need, done } or null
     BohemiaAmbitions.check(f)         the held goal met? Pays its renown once (renown.json gains.ambition, or the row's own 250) and
                                       returns { id, kept, renown } once; else null
     BohemiaAmbitions.record()         { held, done: [ids], passed, day, wait } (read only)
   f = the facts (slices/bohemia_company_goals.js facts()): { day, bar, razed, men, jobs, beasts, followers, towns, towns_all, clout,
   raids, discovered, purse, named }. Kept in localStorage bohemia.ambitions.v1 by campaign (the towns' clock's code): a new game starts
   with no goal and none kept. Gate: gates/the_companys_next_goal_gate.js */
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports);
  var KEY = 'bohemia.ambitions.v1', D = null;
  function load(doc) { D = doc && Array.isArray(doc.goals) ? doc : D; return !!D; }
  try {
    if (!HASREQ && typeof fetch !== 'undefined') {
      var base = root.BOHEMIA_RENOWN_BASE || '../records/target/bb/';
      fetch(base + 'ambitions.json').then(function (r) { return r.ok ? r.json() : null; }).then(load).catch(function () {});
    }
  } catch (e) {}
  function rows() { return D ? D.goals : []; }
  function row(id) { var R = rows(); for (var i = 0; i < R.length; i++) if (R[i].id === id) return R[i]; return null; }
  function campaign() { try { var TC = root.BohemiaTownClock; return TC && TC.campaign ? String(TC.campaign()) : ''; } catch (e) { return ''; } }
  function mem() { var m = null; try { m = root.localStorage ? JSON.parse(root.localStorage.getItem(KEY) || 'null') : (root.__AMBITIONS_MEM || null); } catch (e) { m = null; } return m && typeof m === 'object' ? m : null; }
  function put(m) { try { if (root.localStorage) root.localStorage.setItem(KEY, JSON.stringify(m)); else root.__AMBITIONS_MEM = m; } catch (e) {} }
  function rec() {
    var c = campaign(), m = mem();
    if (!m || m.camp !== c) m = { camp: c, held: null, base: {}, done: [], passed: [], dropped: null, wait: 0, at: null };   /* a new game: no goal, none kept */
    if (!Array.isArray(m.done)) m.done = []; if (!Array.isArray(m.passed)) m.passed = []; if (!m.base || typeof m.base !== 'object') m.base = {};
    return m;
  }
  function num(f, k) { return +((f || {})[k]) || 0; }
  function needOf(g, f) { return typeof g.n === 'string' ? num(f, g.n) : (+g.n || 0); }
  function haveOf(g, f, m) { var v = num(f, g.fact); return g.more ? Math.max(0, v - (+(m.base[g.id]) || 0)) : v; }
  function progress(id, f) { var g = row(id); if (!g) return null; var m = rec(), need = needOf(g, f), have = haveOf(g, f, m);
    return { id: g.id, goal: g.goal, says: g.says, have: Math.min(have, need), need: need, done: need > 0 && have >= need }; }
  /* is it there to be picked: its needs met (Battle Brothers' requirements, as each page says them) */
  function open(g, f, m) {
    var N = g.needs || {};
    if (m.done.indexOf(g.id) >= 0 || m.passed.indexOf(g.id) >= 0 || m.dropped === g.id) return false;
    if (N.done != null && m.done.length < N.done) return false;
    if (N.clout != null && num(f, 'clout') < N.clout) return false;
    if (N.day != null && num(f, 'day') < N.day) return false;
    if (Array.isArray(N.after) && N.after.some(function (a) { return m.done.indexOf(a) < 0; })) return false;
    if (N.has) for (var k in N.has) if (num(f, k) < +N.has[k]) return false;
    if (N.left != null && needOf(g, f) - num(f, g.fact) < N.left) return false;   /* Visit Settlements: at least four still unseen */
    if (g.below != null && num(f, g.fact) >= g.below) return false;   /* Have 10,000 Crowns: offered while he holds less than 9,000 */
    if (!(needOf(g, f) > 0)) return false;   /* a goal whose count the page has not handed in yet (the valley's towns) waits */
    return true;
  }
  /* Battle Brothers' 'permanently marked as already completed' when the list comes up: a goal already true (a town already Friendly,
     twelve men already), or one its page says is passed past a line (More Contracts with 15 done) */
  function already(g, f) {
    if (g.pass_if_over != null && num(f, g.fact) > g.pass_if_over) return true;
    return !!(g.pass_if_met && !g.more && num(f, g.fact) >= needOf(g, f));
  }
  /* the valley's one string hash (engine/bohemia_livingmap.js seedOf, loaded on the map); without it the table's own order */
  function seedOf(x) { try { var L = root.BohemiaLivingMap; return L && L.seedOf ? L.seedOf(String(x)) : 0; } catch (e) { return 0; } }
  function offer(f) {
    if (!D) return [];
    var m = rec(), day = num(f, 'day');
    if (m.held || day < (+D.first_day || 0) || day < (+m.wait || 0)) return [];
    var list = [], changed = false;
    rows().forEach(function (g) { if (!open(g, f, m)) return; if (already(g, f)) { m.passed.push(g.id); changed = true; return; } list.push(g); });
    if (changed) put(m);
    /* which few, when more are open: turned by the campaign and how many are kept (the same list for the same company at the same
       point; a different company sees a different three), the table's order otherwise */
    var s = seedOf(m.camp + ':' + m.done.length);
    list = list.map(function (g, i) { return { g: g, k: g.always ? -1 : seedOf(s + ':' + g.id) }; }).sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.g; });   /* a row marked always (Make Nobles Aware) leads the list once open */
    return list.slice(0, +D.offer_max || 3).map(function (g) { return { id: g.id, goal: g.goal, says: g.says, have: g.more ? 0 : Math.min(num(f, g.fact), needOf(g, f)), need: needOf(g, f), more: !!g.more }; });   /* a 'more' goal starts at nothing when picked */
  }
  function pick(id, f) {
    var m = rec(), g = row(id); if (!g || m.held) return null;
    if (!offer(f).some(function (o) { return o.id === id; })) return null;   /* only what is on the list */
    m = rec(); m.held = id; m.at = num(f, 'day'); m.dropped = null; if (g.more) m.base[id] = num(f, g.fact); put(m);
    return g;
  }
  function drop(f) {
    var m = rec(); if (!m.held) return false;
    m.dropped = m.held; m.held = null; m.wait = num(f, 'day') + (+((D || {}).days_after_drop) || 1); put(m); return true;
  }
  function held(f) { var m = rec(); return m.held ? progress(m.held, f) : null; }
  function check(f) {
    var m = rec(); if (!m.held) return null;
    var p = progress(m.held, f); if (!p || !p.done) return null;
    var g = row(m.held); m.done.push(m.held); m.held = null; m.wait = num(f, 'day') + (+((D || {}).days_after_kept) || 0); put(m);
    var R = root.BohemiaRenown, n = 0;
    try { if (R) { var gains = R.data ? R.data().gains : null, amt = +g.renown || (gains && +gains.ambition) || 100, before = R.score(); R.add(amt, 'an ambition kept', 'ambition:' + g.id); n = R.score() - before; } } catch (e) {}   /* Battle Brothers' 'Ambition Completed', the minstrel on it too */
    return { id: g.id, goal: g.goal, kept: g.kept, renown: n };
  }
  function record() { var m = rec(); return { held: m.held, done: m.done.slice(), passed: m.passed.slice(), day: m.at, wait: m.wait, dropped: m.dropped }; }
  /* a moment the map has told for this company (the ask for a list, by how many are kept): true the first time only */
  function said(key) { var m = rec(); m.said = Array.isArray(m.said) ? m.said : []; if (m.said.indexOf(String(key)) >= 0) return false; m.said.push(String(key)); put(m); return true; }
  function reset() { try { if (root.localStorage) root.localStorage.removeItem(KEY); else root.__AMBITIONS_MEM = null; } catch (e) {} }
  var API = { KEY: KEY, load: load, ready: function () { return !!D; }, data: function () { return D; }, rows: rows, row: row,
    offer: offer, pick: pick, drop: drop, held: held, check: check, progress: progress, record: record, said: said, reset: reset };
  if (HASREQ) module.exports = API;
  root.BohemiaAmbitions = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
