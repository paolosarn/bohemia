/* ==========================================================================================================
   THE LEADERS TALK, ON THE MAP  (FACTIONS TWO, 12/6/26; VAMILY rule 527)

   The map's side of the leaders' web (engine/bohemia_leaders.js over records/target/bb/leaders.json). It owns no rule
   and no word: it builds the campaign's web from the map's own towns (ctBases, mapTierOf, the campaign's code), walks
   it on the map's day (DAY.day), and hands what the web did to the three places he hears it (rule 527(c)):
     THE PHONE'S FEED   each act fires its row's trigger (leaders.trade, leaders.feud...) through the feed's one function
                        (window.BohemiaFeed.fire, FEED's engine paces it and WORDS' rows say it); only what happened since
                        he last looked, never the whole history at once
     THE TOWN           visit(name): what the settlement screen meets when he walks in (the map hands it with the open
                        message): the leader (face, name, title), the line from his own mouth, the situation cards the
                        web left there, the gossip the bar and the stall heard, the shop it opened or shut, the job
     THE BOARD          jobsAt(name, day): the betrayed town's job against the one who betrayed it (the board's mapPlaces)
   and to the lanes that draw it: parties(day) the caravans, envoys and patrols on the road (WORLD TWENTY-SEVEN), roads(day)
   the roads a deal opened or a feud cut, bossFell(boss, day) for BOSSES FOUR (slices/bohemia_bosses.js calls it at every fall). It waits for the game to start (nothing in the
   first second, the second votes) and loads after the door, never before NEW GAME (rule 512: nothing past the budgets).
   The day he last heard is kept with the campaign (bohemia.leaders.v1), so a reload never posts the same act twice.
   API: window.BohemiaLeadersLive = { ready(), web(), visit(name), jobsAt(name, day), parties(), roads(), bossFell(boss, day),
        log(), tick() }. Read hook for a gate: window.__LEADERS_LOG (the acts posted, newest last).
   ========================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaLeadersLive) return;
  var KEY = 'bohemia.leaders.v1', W = null, CAMP = null, LOADING = false, LOG = [], NEED = false;
  window.__LEADERS_LOG = LOG;
  function L() { return window.BohemiaLeaders || null; }
  function day() { try { return (typeof DAY !== 'undefined' && DAY && DAY.day) ? DAY.day | 0 : 0; } catch (e) { return 0; } }
  function started() { try { return !!(typeof LOOP !== 'undefined' && LOOP && LOOP.start && LOOP.start.name); } catch (e) { return false; } }
  function campaign() {
    try { if (window.BohemiaTownClock && BohemiaTownClock.campaign) { var c = BohemiaTownClock.campaign(); if (c) return String(c); } } catch (e) {}
    try { if (typeof WORLD_SEED !== 'undefined' && WORLD_SEED) return String(WORLD_SEED); } catch (e) {}
    return 'bohemia';
  }
  function store() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function mine(name) { try { return typeof hisPlace === 'function' && hisPlace(name); } catch (e) { return false; } }
  function towns() {
    var b = null; try { b = typeof ctBases === 'function' ? ctBases() : null; } catch (e) { b = null; }
    if (!b) return null;
    return Object.keys(b).filter(function (n) { return b[n] && !mine(n); }).map(function (n) {
      var t = 'town'; try { t = (typeof mapTierOf === 'function' && mapTierOf(n)) || 'town'; } catch (e) {}
      return { name: n, tier: t, x: b[n].x, y: b[n].y }; });
  }
  /* the faces: the valley's rolled people and their bodies (the map loads them for the barber's chair; a reloaded game may not have) */
  function need(src, ok, then) { if (ok()) return then(); try { var sc = document.createElement('script'); sc.src = src; sc.onload = then; sc.onerror = then; document.head.appendChild(sc); } catch (e) { then(); } }
  function faces(then) {
    need('../engine/bohemia_people_mix.js', function () { return !!window.BOHEMIA_PEOPLE_MIX; }, function () {
      need('../engine/bohemia_rig_bodies.js', function () { return !!window.BohemiaRigBodies; }, then); });
  }
  function boot() {
    if (LOADING || !started()) return;
    LOADING = true;
    need('../engine/bohemia_leaders.js', function () { return !!window.BohemiaLeaders; }, function () {
      faces(function () { var X = L(); if (!X) { LOADING = false; return; }
        if (X.ready()) { LOADING = false; return; }
        X.load('../', function () { LOADING = false; }); }); });
  }
  function web() {
    var X = L(); if (!X || !X.ready() || !started()) { boot(); return null; }
    var c = campaign(); if (W && CAMP === c) return W;
    var T = towns(); if (!T || T.length < 2) return null;
    var s = store(), extra = (s.camp === c && Array.isArray(s.extra)) ? s.extra : [];
    W = X.web({ seed: c, towns: T, names: window.BohemiaNames || null, bodies: window.BohemiaRigBodies || null, extra: extra });
    CAMP = c; LOG.length = 0;
    if (s.camp !== c) { save({ camp: c, heard: Math.max(0, day() - 1), extra: [] }); }   /* a game he is already in: from now on, never the whole past at once */
    return W;
  }
  function tick() {
    var w = web(); if (!w) return 0;
    var X = L(), d = day(); if (!d) return 0;
    var s = store(); if (s.camp !== CAMP) { s = { camp: CAMP, heard: Math.max(0, d - 1), extra: [] }; }
    if (s.heard > d) s.heard = d - 1;   /* an older save loaded: the clock went back, so he hears from there again */
    if (s.heard >= d) return 0;
    var F = window.BohemiaFeed, ev = X.events(w, (s.heard | 0) + 1, d), n = 0;
    ev.slice(-4).forEach(function (e) {   /* a long rest or a long road: the last four, never a wall */
      var data = {}; for (var k in e.data) data[k] = e.data[k];
      var fired = 0; try { if (F && F.fire) fired = F.fire(e.trigger, data) || 0; } catch (er) {}
      LOG.push({ n: e.n, day: e.day, trigger: e.trigger, town: e.data.town, toward: e.data.toward, fired: fired, at: Date.now() }); n++; });
    if (LOG.length > 60) LOG.splice(0, LOG.length - 60);
    s.heard = d; save(s);
    return n;
  }
  /* what the town's screen meets when he walks in: plain data, cloned through postMessage */
  function visit(name) {
    var w = web(); if (!w || w.towns.indexOf(name) < 0) return null;
    var X = L(), A = X.at(w, name, day());
    return { town: name, day: A.day, leader: A.leader, says: A.says, act: A.act ? { act: A.act.act, a: A.act.a, b: A.act.b, c: A.act.c, day: A.act.day, tie: A.act.tie } : null,
      traits: A.traits, gossip: A.gossip.slice(0, 6), shop: A.shop, jobs: A.jobs, fedBy: A.fedBy, owes: A.owes, armedBy: A.armedBy, bosses: A.bosses, bossSays: A.bossSays, swings: A.swings, draft: true };
  }
  function jobsAt(name, d) { var w = web(); if (!w) return null; var J = L().jobs(w, d == null ? day() : d).filter(function (j) { return j.town === name; }); return J.length ? J[J.length - 1] : null; }
  function parties() { var w = web(); return w ? L().parties(w, day()) : []; }
  function roads() { var w = web(); return w ? L().roads(w, day()) : []; }
  /* BOSSES FOUR 12/6 (rule 527(d)): a boss's fall goes into the web on the day it happened (d: the day the map kept, for a fall the web
     had not loaded for), kept with the game; a fall of the last day goes on the phone at once, since the clock already posted that day */
  function bossFell(boss, d0) {
    var w = web(); if (!w || !boss) return null; var d = d0 == null ? day() : d0 | 0, s = store(), X = L();
    if (s.camp === CAMP && (s.extra || []).some(function (x) { return x.boss === boss; })) return null;
    X.bossFell(w, String(boss), d); X.run(w, Math.max(d, day()));
    var r = w.hist.filter(function (h) { return h.act === 'boss_fell' && h.boss === boss; })[0] || null;
    if (s.camp === CAMP) { s.extra = (s.extra || []).concat([{ kind: 'boss_fell', boss: String(boss), day: d }]); save(s); }
    if (r && d >= day() - 1 && s.heard >= d) X.events(w, d, d).filter(function (e) { return e.data.boss === boss; }).forEach(function (e) {
      var fired = 0; try { if (window.BohemiaFeed && BohemiaFeed.fire) fired = BohemiaFeed.fire(e.trigger, e.data) || 0; } catch (er) {}
      LOG.push({ n: e.n, day: e.day, trigger: e.trigger, town: e.data.town, toward: e.data.toward, boss: boss, fired: fired, at: Date.now() }); });
    return r;
  }
  setInterval(function () { try { if (!document.hidden) tick(); } catch (e) {} }, 2000);
  window.BohemiaLeadersLive = { ready: function () { return !!web(); }, web: web, visit: visit, jobsAt: jobsAt, parties: parties, roads: roads, bossFell: bossFell,
    log: function () { return LOG.slice(); }, tick: tick };
})();
