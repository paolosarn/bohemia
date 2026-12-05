/* ==========================================================================================================
   THE COMPANY'S NEXT GOAL, ON THE MAP  (JOBS 6, 12/5/26; VAMILY rule 493(c), 499(h), 506(e))

   The map's side of Battle Brothers' ambitions (the rules and the company's record of them are engine/bohemia_ambitions.js; the rows
   records/target/bb/ambitions.json). This file hands the rules the facts the map knows and puts every moment in his best man's mouth,
   the camp's one voice (slices/bohemia_camp_moments.js tell: his face on the map's glass, the same line on the phone's feed; it waits
   for a card, a town, a fight and the first sixty seconds; 9/20: nothing pops up, text comes from a mouth with a portrait):
     A LIST IS UP      'We should be going after something, boss. I put what I think on your phone.' (once a list, tag OUR GOAL)
     HE PICKS ONE      on the phone's FEED page (slices/bohemia_phone.js __OUR_GOAL__): the best man says that goal's own line
     IT IS KEPT        its kept line and what it paid (+100 FOLLOWERS, Battle Brothers' 'Ambition Completed'), tag GOAL KEPT
   THE FACTS, each where this game already counts it (nothing new is stored but the record of the goals):
     day the map's day loop; bar the best a town thinks of him now (BohemiaJobPay.board, relations' 0 to 100, Friendly 70); razed a place
     put down in a fight he started (the camp book, counted at the fight's end by engine/bohemia_renown.js); men the hall's one company
     (the phone's count, BohemiaPhone.P.company: the hall's one company); jobs, beasts, towns, raids, discovered the camp book's deeds (BohemiaCamp.facts); towns_all the valley's
     towns (the map's ctBases, his own place not one); followers the retinue; clout his FOLLOWERS; purse the batteries he holds; named a champion's
     piece held (BohemiaCamp.heldNamed).
   API: window.BohemiaCompanyGoals = { facts(), view(), pick(id), drop(), tick(), log() }. Read hook: window.__COMPANY_GOALS (the log).
   ========================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaCompanyGoals) return;
  var LOG = [];
  window.__COMPANY_GOALS = LOG;
  function A() { return window.BohemiaAmbitions && window.BohemiaAmbitions.ready && window.BohemiaAmbitions.ready() ? window.BohemiaAmbitions : null; }
  function words() { var a = A(), d = a ? a.data() : null; return (d && d.words) || {}; }
  function facts() {
    var C = window.BohemiaCamp, CF = null, f = { day: 0, bar: 0, razed: 0, men: 0, jobs: 0, beasts: 0, followers: 0, towns: 0, towns_all: 0, clout: 0, raids: 0, discovered: 0, named: 0 };
    f.purse = 0;   /* the batteries he holds (set below from the purse) */
    try { f.day = (typeof DAY !== 'undefined' && DAY.day) ? DAY.day | 0 : 0; } catch (e) {}
    try { CF = C && C.facts ? C.facts() : null; } catch (e) { CF = null; }
    if (CF) { var N = CF.did || {}; f.jobs = CF.jobs | 0; f.beasts = (CF.wonBy && CF.wonBy.beasts) | 0; f.towns = CF.towns | 0; f.raids = N.raid | 0; f.discovered = N.discovered | 0; f.razed = N['razed:own'] | 0; f.clout = +CF.clout || 0; }
    /* what the best town thinks of him now (the same reader the board and the phone's RELATIONS use, BohemiaJobPay.board: a town that never
       moved stands where it started), the camp book's best kept bar when that is higher; Friendly is 70 (relations.json bands) */
    try { var JP = window.BohemiaJobPay, bs0 = typeof ctBases === 'function' ? ctBases() : null; if (JP && JP.board && bs0) Object.keys(bs0).forEach(function (n) { if (n === 'Custom') return; var b = JP.board(n, f.day); if (b && +b.score > f.bar) f.bar = Math.floor(+b.score); }); } catch (e) {}
    try { var bb = C && C.bestBar ? C.bestBar() | 0 : 0; if (bb > f.bar) f.bar = bb; } catch (e) {}
    try { f.followers = C && C.retinue ? C.retinue().length : 0; } catch (e) {}
    try { f.named = C && C.heldNamed ? C.heldNamed() | 0 : 0; } catch (e) {}
    try { var PP = window.BohemiaPhone && window.BohemiaPhone.P; f.men = PP && PP.company ? (PP.company().men | 0) : 0; } catch (e) {}   /* the company as the phone counts it (the hall's one company when it holds men, else the start's crew and the hired) */
    try { f.purse = typeof loopBats === 'function' ? loopBats() | 0 : 0; } catch (e) {}
    try { var R = window.BohemiaRenown; if (R && R.score) f.clout = R.score(); } catch (e) {}
    try { var bs = typeof ctBases === 'function' ? ctBases() : null; if (bs) f.towns_all = Object.keys(bs).filter(function (n) { return n && n !== 'Custom'; }).length; } catch (e) {}
    return f;
  }
  function tell(id, tag, line) {
    var M = window.BohemiaCampMoments; if (!line) return false;
    try { if (M && M.tell) M.tell(id, tag, line, 'goal'); } catch (e) {}
    LOG.push({ id: id, tag: tag, line: line, at: Date.now() }); if (LOG.length > 40) LOG.splice(0, LOG.length - 40);
    try { window.dispatchEvent(new CustomEvent('bohemia-company-goal', { detail: { id: id } })); } catch (e) {}   /* the phone repaints its line */
    return true;
  }
  /* what the phone shows: the goal held (and how far), or the list to pick from, with the words */
  function view() {
    var a = A(); if (!a) return null;
    var f = facts(); return { held: a.held(f), offer: a.offer(f), words: words(), kept: a.record().done.length };
  }
  function pick(id) {
    var a = A(); if (!a) return false; var g = a.pick(id, facts()); if (!g) return false;
    tell('goal:pick:' + g.id, words().tag || 'OUR GOAL', g.says); return true;
  }
  function drop() { var a = A(); if (!a) return false; var ok = a.drop(facts());   /* Battle Brothers: the next list a day later, the dropped one not on it */
    if (ok) try { window.dispatchEvent(new CustomEvent('bohemia-company-goal', { detail: { id: 'drop' } })); } catch (e) {}
    return ok; }
  function tick() {
    var a = A(); if (!a) return;
    var f = facts(), k = a.check(f), W = words();
    if (k) { var R = window.BohemiaRenown, more = k.renown > 0 ? ' ' + String(W.kept_more || '+{n} {word}').replace('{n}', k.renown).replace('{word}', (R && R.WORD) || 'FOLLOWERS') : '';
      tell('goal:kept:' + k.id, W.tag_kept || 'GOAL KEPT', k.kept + more); return; }
    var o = a.offer(f); if (!o.length) return;
    var round = a.record().done.length + ':' + a.record().wait;
    if (a.said('ask:' + round)) tell('goal:ask:' + round, W.tag || 'OUR GOAL', W.ask);
  }
  /* every two seconds while the map is on the glass, the camp's moments' own pace */
  setInterval(function () { try { if (!document.hidden) tick(); } catch (e) {} }, 2000);
  window.BohemiaCompanyGoals = { facts: facts, view: view, pick: pick, drop: drop, tick: tick, log: function () { return LOG.slice(); } };
})();
