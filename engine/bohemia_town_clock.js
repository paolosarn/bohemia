// BOHEMIA TOWN CLOCK -- THE ROUND OF THE TOWNS (WORLD 19, 12/1/26)
//
// VAMILY rule 504(a) (Paolo 12/1: 'Battle Brothers is a game that makes me want to hit all the cities looking for recruits. So we have
// to make it clear to the player that it takes a certain amount of time for quests to recharge and settlements to get new recruits...
// if you do it right you're just hitting a big circle, hitting all the cities, you plan your route'). Battle Brothers' own scripts
// (scripts/entity/world/settlement.nut): the recruits re-roll every 2 days, the shops restock every 3 days, the men for hire are 3, 5
// or 7 by size (plus one per attached place). MEASURED before (slices/BOHEMIA_SETTLEMENT_SCREEN.html): a town's men changed once a
// WEEK (2, 4 or 6 of them), its shelves every 3 days, every town on the same day, and nothing said when.
//
// ONE CLOCK (rule 495(b)): records/target/bb/town_clock.json holds the men's numbers; this module answers 'which refill is it', 'when
// is the next', 'how many men', 'has it refilled since he was here'. The STOCK's clock is ECONOMY SIX's (engine/bohemia_stall_prices.js
// shopClock): this module reads it, never keeps a second one. The town screen's hall and shops, the map's town plates and his map's held
// finger read it; JOBS 3's board (504(d)) and ECONOMY 6's stock read the same. Each town keeps its own phase (Battle Brothers keeps a
// timer per settlement), set by its name with the world seed's own hash (engine/bohemia_world_seed.js), so the towns refill on
// different days and his round has an order. Gate: gates/the_round_of_the_towns_gate.js.
// node: require('./bohemia_town_clock.js')
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');
  var WS = root.BohemiaWorldSeed || null;
  if (!WS && HASREQ) { try { WS = require('./bohemia_world_seed.js'); } catch (_e) { WS = null; } }
  function seed() { return WS || root.BohemiaWorldSeed; }

  /* THE STOCK IS ECONOMY'S CLOCK (ECONOMY SIX 12/1, rule 504(a), rule 495(b): one clock a thing): engine/bohemia_stall_prices.js
     shopClock over records/target/bb/stall_prices.json shop_restock (every 3 days, each place its own), which the shelf itself rolls
     on and whose head says 'NEW STOCK TOMORROW'. This module only reads it, so the map's plate and the shelf can never disagree: the
     page hands that file in as F.stall. The MEN are this module's own. */
  var SP = root.BohemiaStallPrices || null;
  if (!SP && HASREQ) { try { SP = require('./bohemia_stall_prices.js'); } catch (_e) { SP = null; } }
  function stock(F, name, day) { var P = SP || root.BohemiaStallPrices; return P && P.shopClock && F && F.stall ? P.shopClock(F.stall, name, day) : null; }
  /* the refill's days: 'men' (the recruits, this file) or 'stock' (the shops, ECONOMY's file) */
  function daysOf(F, kind) { if (kind === 'stock') { var c = stock(F, '', 0); return c ? c.days : 0; }
    var d = kind === 'men' ? F.recruits_days : 0; return d > 0 ? d | 0 : 0; }
  /* a town's own phase for the men: 0 .. days - 1 */
  function phase(F, kind, name) { var d = daysOf(F, kind); return d ? seed().hash(kind + ':' + String(name || '')) % d : 0; }
  /* which refill a day is in (the same number all of that refill's days) */
  function period(F, kind, name, day) { if (kind === 'stock') { var c = stock(F, name, day); return c ? c.period : 0; }
    var d = daysOf(F, kind); if (!d) return 0; return Math.floor(((day | 0) + phase(F, kind, name)) / d); }
  /* the day the next refill comes (always after day) */
  function next(F, kind, name, day) { if (kind === 'stock') { var c = stock(F, name, day); return c ? c.next : null; }
    var d = daysOf(F, kind); if (!d) return null; return (period(F, kind, name, day) + 1) * d - phase(F, kind, name); }
  /* has it refilled since the day he was last there */
  function since(F, kind, name, lastDay, day) { if (lastDay == null || !(lastDay >= 0)) return false;   /* null >= 0 is true in JS: never been is never fresh */ return period(F, kind, name, day) > period(F, kind, name, lastDay); }
  /* the men for hire by the town's size, plus one per attached place */
  function men(F, tier, attached) { var m = (F.men || {})[tier]; return (m != null ? m : (F.men || {}).town || 5) + ((attached | 0) * (F.men_per_attached | 0)); }
  /* THE PLACES BESIDE A TOWN (WORLD 24 12/4, rule 504(a)): Battle Brothers keeps a minimum (the size's men) and a maximum (that plus one
     per working attached place, engine/bohemia_town_mix.js attached); the men at the hall each refill are rolled between the two, evenly,
     on the town's own refill (the same roll all of a refill's days). No working place: the size's men, as before */
  function menRoll(F, tier, attached, name, day) {
    var lo = men(F, tier, 0), hi = men(F, tier, attached); if (hi <= lo) return lo;
    var u = seed().rng(seed().hash('menroll:' + String(name || '') + ':' + period(F, 'men', name, day)))();   /* the seed's own stream: a bare hash's top bits barely move between neighbouring refills (measured 7 to 11 men: 2, 86, 22, 28, 62 in 200) */
    return lo + Math.min(hi - lo, Math.floor(u * (hi - lo + 1)));
  }
  /* his words for when (draft:true): 'TODAY' never happens (a refill is always after the day it is read), 'TOMORROW', 'DAY 7' */
  function when(nextDay, day) { return nextDay - day <= 1 ? 'TOMORROW' : 'DAY ' + nextDay; }

  /* THE READING (UI FIVE's ask, records/BOHEMIA_UI_FIVE_THE_ROUND_OF_THE_TOWNS_HOW_IT_READS_12_1_26.md): everything a screen says about a
     town's refills, from the same functions that drive them, so a sign can never say 'new men' over the old men. last: the day he last
     looked (his map's visitedSeen keeps it: a walk into the town is a look at all three), or { men, stock } days, or null (never been: no
     'fresh'). jobs: JOBS 3's (504(d)); the clock gives the town's cap and its days, the board says how many are open (null here). */
  function of(F, name, day, last, tier) {
    function lastOf(k) { return last != null && typeof last === 'object' ? last[k] : last; }
    function one(k) { var n = next(F, k, name, day); return { fresh: since(F, k, name, lastOf(k), day), next: n == null ? null : { day: n, min: 0 } }; }
    var J = F.jobs || {}, t = tier || 'town', most = (J.most_at_once || {})[t], every = (J.days_before_a_new_one || {})[t];
    return { men: one('men'), stock: one('stock'), jobs: { open: null, most: most != null ? most : null, every: every != null ? every : null, next: null } };
  }

  /* ==== THE JOBS RUN OUT (JOBS 3, 12/1/26, VAMILY rule 504(d), on this one clock; Paolo 12/1: 'in our game the jobs just refill,
     unlimited, automatically; in Battle Brothers there's 2 or 3 jobs max before you can't get any more jobs, or I guess you could camp
     there for like 3 days'). Battle Brothers' scripts/factions/settlement_faction.nut (the coordinator's read): a town offers at most its
     size in contracts at once (this file's jobs.most_at_once, the board shelf's counts) and after it hands one out offers no new one for
     jobs.days_before_a_new_one (5, 4, 3). MEASURED BEFORE: every board in the valley turned on one morning every 3 days and a job he took
     was replaced at once by the town's next, so a board never ran out.
       jobsWin(name, day)          the turn a town's board is in: THE SHOPS' OWN TURN (ECONOMY SIX's shopClock at the board's days), so a
                                   town's new jobs come the morning its new stock does, and the towns turn on different mornings
       jobsTurnsIn(name, now)      minutes until that board's next turn
       took(name, tier, at, id)    he took a job from this town's board (the town's screen on his yes, the map when it lands; once a job)
       untake(name, id)            a take the map refused
       shut(name, tier, now)       the places on that board his takes still hold empty: one comes back at a time, each a cooldown after
                                   the later of his take and the one before {n, next (minutes), at, ats}
       now()                       the map's own minute: the day loop's day (the board's day) and minute, its night held at the day's first
       words(minutes), say(key, m) the clock's words for the board's line and the map's held finger (jobs.words, draft)
     A town's page asks the map's copy (master()), so there is one store of takes and one set of numbers. ==== */
  var JOBS_DEF = { most_at_once: { camp: 1.2, town: 2.4, fortress: 1 }, days_before_a_new_one: { camp: 5, town: 4, fortress: 2.5, home: 4 },   /* JOBS NINE 12/6 (rule 561): the file's own numbers, for a frame whose file is not in yet */
    words: { next_job: 'NEXT JOB HERE IN {t}', none_left: 'NO JOBS LEFT HERE. THE NEXT ONE IN {t}', new_board: 'NEW JOBS HERE IN {t}',
      new_since: 'NEW SINCE YOU WERE HERE', map_new: 'NEW WORK', map_none: 'NO JOBS · NEXT IN {t}', map_next: 'NEW JOBS IN {t}' } };
  var KEY = 'bohemia.town.clock.v1', DAY_MIN = 1440;
  function master() { try { var P = root.parent && root.parent !== root && root.parent.BohemiaTownClock; return P && P !== API && P.took ? P : null; } catch (e) { return null; } }
  function jobsCfg() { var J = null; try { var TC = root.TOWN_CLOCK; J = TC && ((TC.data && TC.data.jobs) || TC.jobs); } catch (e) { J = null; } return J || JOBS_DEF; }
  function cooldown(tier) { var c = jobsCfg().days_before_a_new_one || JOBS_DEF.days_before_a_new_one; return +(c[tier] || c.town || JOBS_DEF.days_before_a_new_one.town); }
  function campaign() { try { var w = root.WORLD_SEED; if (w == null && root.parent && root.parent !== root) w = root.parent.WORLD_SEED; return String(w || ''); } catch (e) { return ''; } }
  function jobsWin(name, day, d) {
    d = d > 0 ? d | 0 : 3; var P = SP || root.BohemiaStallPrices;
    if (P && P.shopClock) return P.shopClock({ shop_restock: { days: { value: d } } }, String(name), day | 0).period;   /* the shops' own turn */
    var h = seed() ? seed().hash('restock:' + String(name)) >>> 0 : 0; return Math.floor(((day | 0) + Math.floor(h / 4294967296 * d)) / d);
  }
  function jobsTurnsIn(name, nowMin, d) { var day = Math.floor(nowMin / DAY_MIN), w = jobsWin(name, day, d), k = day + 1; while (jobsWin(name, k, d) === w && k < day + 40) k++; return k * DAY_MIN - nowMin; }
  /* MEASURED (THE ROAD AND THE LINE R4, 12/2): a night played turns the map's day at 22:00 (DAY.min starts the new day at -120), so
     T.day * 1440 + T.min reads a day ahead from 22:00 to midnight; the day loop's own day is the board's day and never runs backwards */
  function now() {
    var M = master(); if (M) return M.now();
    try { if (typeof DAY !== 'undefined' && DAY && typeof DAY.day === 'number' && typeof DAY.min === 'number') return (DAY.day | 0) * DAY_MIN + Math.max(0, Math.min(DAY_MIN - 1, DAY.min | 0)); } catch (e) {}
    try { if (typeof T !== 'undefined' && T && typeof T.day === 'number') return (T.day | 0) * DAY_MIN + (T.min | 0); } catch (e) {}
    return null;
  }
  var RAW = null, ST = null;
  function store() {
    var raw = null; try { raw = root.localStorage ? root.localStorage.getItem(KEY) : null; } catch (e) { raw = null; }
    if (ST && raw === RAW) return ST;
    var s = null; try { s = raw ? JSON.parse(raw) : null; } catch (e) { s = null; }
    if (!s || typeof s !== 'object' || s.camp !== campaign() || !s.takes || typeof s.takes !== 'object') s = { camp: campaign(), takes: {} };
    RAW = raw; ST = s; return s;
  }
  function save(s) { try { var raw = JSON.stringify(s); if (root.localStorage) root.localStorage.setItem(KEY, raw); RAW = raw; ST = s; } catch (e) { ST = s; } }
  function took(name, tier, at, id) {
    var M = master(); if (M) return M.took(name, tier, at, id);
    if (!name) return false; if (at == null) at = now(); if (at == null) return false;
    var s = store(), L = (s.takes[name] || []).filter(function (x) { return x && x[0] <= at && x[0] > at - 40 * DAY_MIN; });   /* a clock that ran backwards is a new game */
    if (id != null && L.some(function (x) { return x[2] === String(id); })) return false;
    L.push(id != null ? [at, String(tier || 'town'), String(id)] : [at, String(tier || 'town')]); if (L.length > 40) L = L.slice(-40);
    s.takes[name] = L; save(s); return true;
  }
  function untake(name, id) {
    var M = master(); if (M) return M.untake(name, id);
    if (!name || id == null) return false;
    var s = store(), L = s.takes[name] || [], K = L.filter(function (x) { return !(x && x[2] === String(id)); });
    if (K.length === L.length) return false; s.takes[name] = K; save(s); return true;
  }
  function shut(name, tier, nowMin) {
    var M = master(); if (M) return M.shut(name, tier, nowMin);
    if (nowMin == null) nowMin = now();
    var out = { n: 0, next: null, at: null, ats: [] }; if (nowMin == null || !name) return out;
    var L = (store().takes[name] || []).filter(function (x) { return x && x[0] <= nowMin; }).sort(function (a, b) { return a[0] - b[0]; }), r = -Infinity;
    L.forEach(function (x) { r = Math.max(x[0], r) + cooldown(x[1] || tier) * DAY_MIN; if (r > nowMin) { out.n++; out.ats.push(r); } });
    if (out.n) { out.at = out.ats[0]; out.next = out.at - nowMin; }
    return out;
  }
  function reset() { try { if (root.localStorage) root.localStorage.removeItem(KEY); } catch (e) {} RAW = null; ST = null; }
  function words(m) {
    m = Math.max(0, Math.round(m || 0)); var d = Math.floor(m / DAY_MIN), h = Math.round((m - d * DAY_MIN) / 60); if (h === 24) { d++; h = 0; }
    if (d === 0 && h === 0) return 'UNDER AN HOUR';
    var out = []; if (d) out.push(d + (d === 1 ? ' DAY' : ' DAYS')); if (h) out.push(h + (h === 1 ? ' HR' : ' HRS')); return out.join(' ');
  }
  function say(key, m) { var W = jobsCfg().words || JOBS_DEF.words, s = W[key] || JOBS_DEF.words[key] || ''; return s.replace('{t}', words(m)); }

  var API = { daysOf: daysOf, phase: phase, period: period, next: next, since: since, men: men, menRoll: menRoll, when: when, of: of,
    JOBS_DEF: JOBS_DEF, KEY: KEY, jobsWin: jobsWin, jobsTurnsIn: jobsTurnsIn, now: now, took: took, untake: untake, shut: shut, reset: reset,
    cooldown: cooldown, words: words, say: say, campaign: campaign };
  if (HASREQ) module.exports = API;
  root.BohemiaTownClock = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
