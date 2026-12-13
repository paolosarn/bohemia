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
   ENDGAME ONE 12/13: the late facts (bosses, champions, biggest_win, legendary, crisis_live, crisis_won, talent, named_kinds), late() below.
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
    late(f, CF);
    return f;
  }
  /* ==== ENDGAME ONE 12/13 (ask row 1128, Paolo 12/13: 'It's day 52, and I have 10 certified killers, and I have 40K batteries. I've run out
     of things to do. The only fun thing to attempt to do is to try to go through the settlements and find more killers'). THE LATE FACTS the
     late goals read (ambitions.json, Battle Brothers' late ambitions in our words), each where the game already counts it:
       bosses       the bosses he has put down (BohemiaBosses.state().verbs: a beaten boss's prize stands at his place, rule 568)
       champions    champions beaten in won fights, biggest_win the most of theirs down in one won fight: the fight's own end
                    (BohemiaRenown.fightEnd, its foes through wonFight), kept per campaign in bohemia.endgame.v1, each fight once
       legendary    the valley's legendary places found on his own walk (the camp book's 'legendary' deed)
       crisis_live  1 while a crisis is live; crisis_won the crises ended at his hand (BohemiaCrisis.status, its history 'by him')
       talent       men in the company with three stars in three stats (Battle Brothers' Have Talent, the man's own stars)
       named_kinds  a named weapon, body piece and helmet held (Battle Brothers' Named Item Set) ==== */
  var EK = 'bohemia.endgame.v1';
  function camp() { try { var TC = window.BohemiaTownClock; return TC && TC.campaign ? String(TC.campaign()) : ''; } catch (e) { return ''; } }
  function ledger() { var m = null; try { m = JSON.parse(localStorage.getItem(EK) || 'null'); } catch (e) { m = null; } var c = camp();
    if (!m || typeof m !== 'object' || m.camp !== c) m = { camp: c, champions: 0, biggest: 0, seen: [] }; if (!Array.isArray(m.seen)) m.seen = []; return m; }
  function ledgerPut(m) { try { localStorage.setItem(EK, JSON.stringify(m)); } catch (e) {} }
  /* the fight's end, heard where the followers are paid: once a fight (its stamp), a won one only (nobody of theirs still standing) */
  function heard(o, key) {
    try { if (!o || o.withdrew || o.result === 'withdrew' || !(o.victory || o.result === 'win') || (o.alive | 0) > 0) return;
      var m = ledger(), k = String(key || ''); if (k && m.seen.indexOf(k) >= 0) return;
      var foes = Array.isArray(o.foes) ? o.foes : [], R = window.BohemiaRenown, w = R && R.wonFight ? R.wonFight(foes) : { champions: 0 };
      var down = (o.dead | 0) || foes.length;
      m.champions = (m.champions | 0) + (w.champions | 0); if (down > (m.biggest | 0)) m.biggest = down;
      if (k) { m.seen.push(k); if (m.seen.length > 400) m.seen.splice(0, m.seen.length - 400); }
      ledgerPut(m); } catch (e) {}
  }
  function hook() { var R = window.BohemiaRenown; if (!R || !R.fightEnd || R.fightEnd.__endgame) return;
    var f0 = R.fightEnd; R.fightEnd = function (o, key, at) { heard(o, key); return f0.apply(this, arguments); }; R.fightEnd.__endgame = true; }
  function starsOf(m) { var S = m && m.stars, n = 0; if (!S) return 0;
    if (Array.isArray(S)) S.forEach(function (x) { if ((x && (+x.n || +x.stars || +x)) >= 3) n++; }); else for (var k in S) if ((+S[k] || 0) >= 3) n++;
    return n; }
  function late(f, CF) {
    hook();
    f.bosses = 0; f.champions = 0; f.biggest_win = 0; f.legendary = 0; f.crisis_live = 0; f.crisis_won = 0; f.talent = 0; f.named_kinds = 0;
    try { var B = window.BohemiaBosses, S = B && B.state ? B.state() : null; if (S && S.verbs) f.bosses = Object.keys(S.verbs).length; } catch (e) {}
    try { var m = ledger(); f.champions = m.champions | 0; f.biggest_win = m.biggest | 0; } catch (e) {}
    try { f.legendary = (CF && CF.did && CF.did.legendary) | 0; } catch (e) {}
    try { var C = window.BohemiaCrisis, st = C && C.status ? C.status() : null; if (st) { f.crisis_live = st.phase === 'live' ? 1 : 0;
      f.crisis_won = (st.history || []).filter(function (h) { return h && h.by === 'him'; }).length; } } catch (e) {}
    try { var seen = {}, men = [];
      ['bohemia.company.v1', 'bohemia.hired.v1'].forEach(function (k) { (JSON.parse(localStorage.getItem(k) || '[]') || []).forEach(function (x) { if (x && x.name && !seen[x.name] && !x.dead) { seen[x.name] = 1; men.push(x); } }); });
      f.talent = men.filter(function (x) { return starsOf(x) >= 3; }).length; } catch (e) {}
    /* named_kinds: a named weapon, body piece and helmet held (the champions' pieces, champ_* and named_*, the camp book's own rule), in the
       stash or on his men; Battle Brothers' Named Item Set */
    try { var K = {}, kind = function (it) { var id = String((it && (it.id || it.item || it.itemId)) || it || ''); if (!/^(champ_|named_)/.test(id)) return;
        K[/_body_/.test(id) ? 'body' : /_head_/.test(id) ? 'head' : /_shield_/.test(id) ? 'shield' : 'weapon'] = 1; };
      var bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); if (Array.isArray(bag)) bag.forEach(kind);
      var cl = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}') || {}; Object.keys(cl).forEach(function (nm) { var m = cl[nm]; if (!m || m.dead || !m.gear) return; var g = m.gear; (Array.isArray(g) ? g : Object.keys(g).map(function (k) { return g[k]; })).forEach(kind); });
      f.named_kinds = ['weapon', 'body', 'head'].filter(function (k) { return K[k]; }).length; } catch (e) {}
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
