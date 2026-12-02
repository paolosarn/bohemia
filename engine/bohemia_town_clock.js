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

  var API = { daysOf: daysOf, phase: phase, period: period, next: next, since: since, men: men, when: when, of: of };
  if (HASREQ) module.exports = API;
  root.BohemiaTownClock = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
