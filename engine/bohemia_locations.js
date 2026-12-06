// BOHEMIA -- A PLACE IS A FULL SETTLEMENT OR IT IS NOT ONE (WORLD THIRTY B, 12/6/26; VAMILY rule 559)
// Paolo 12/6: 'you have a bunch of like radiant locations like the animal shelter for some reason that I can enter and it's like a
// mini settlement. No, I don't fucking want that. The settlements are the settlements. My home, my base is a settlement that's custom
// and cool... It's either a full-on settlement or not, bro. Wasting my time. There's nothing that it offers.'
// Research and design first (rule 556): records/BOHEMIA_WORLD_30_THE_PLACES_ARE_LOCATIONS_12_6_26.md. Battle Brothers first (rule
// 499(h)): its camps, ruins and legendary locations are not towns; you arrive, ONE thing is in front of you, you can see what it costs
// and what it might pay, you choose, and you can always walk away.
//
// THIS FILE IS THE LINE AND THE NUMBERS, pure, so the map, the gate and a modder read one answer:
//   BohemiaLocations.isSettlement(t, L)   -> true only for his camp, a faction town (the fourteen seats) or his own planted place
//   BohemiaLocations.kindOf(t, L)         -> 'camp' | 'seat' | 'home' | 'place'   (why the door opens or not)
//   BohemiaLocations.visitOf(name, role, what) -> a region place's ONE THING (records/target/bb/locations.json region, else its kind's
//                                            frame, filled from the place's own 'what')
//   BohemiaLocations.fightPay(f, P)       -> what a place's fight pays, the job table's own sum: the trip from the nearest town and back
//                                            and the hours there at what the crew burns an hour, plus the fight at a job's price, grown
//                                            by the men it deals, never under a killing job's floor; then the start, the renown, the
//                                            ceiling (BohemiaJobPay.offer)
//   BohemiaLocations.searchPay(mins, P)   -> what a search pays for its hours: walking pay (the quiet margin), never under the quiet floor
//   BohemiaLocations.blocksFrom(x, y, seats) -> blocks to the nearest faction town (the trip the pay is for)
//   BohemiaLocations.restDays(visit)      -> days a spent place rests before a crew moves back in
// L, the line's facts, is handed in by the map: { seats: ctBases(), mine: lotIsMine } (the browser) or a test's own.
// node: require('./bohemia_locations.js')   gate: gates/no_mini_settlements_gate.js
(function (root) {
  'use strict';
  var D = null, JP = null, NODE = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');
  if (NODE) {
    try { var fs = require('fs'), path = require('path');
      D = JSON.parse(fs.readFileSync(path.join(__dirname, '../records/target/bb/locations.json'), 'utf8')); } catch (e) {}
    try { JP = require('./bohemia_job_pay.js'); } catch (e) {}
  } else if (typeof fetch !== 'undefined') {
    try { fetch('../records/target/bb/locations.json').then(function (r) { return r.json(); }).then(function (j) { D = j; }).catch(function () {}); } catch (e) {}
  }
  function jp() { return JP || root.BohemiaJobPay || null; }
  function jv(k, d) { var J = jp(), T = J && J.data ? J.data() : null, x = T && T[k]; return x && x.value != null ? x.value : d; }
  function v(k, d) { var x = D && D[k]; return x && x.value != null ? x.value : (x != null && typeof x !== 'object' ? x : d); }
  function norm(s) { return String(s == null ? '' : s).toUpperCase().replace(/[\s_'.-]/g, ''); }
  function sk(n) { n = n | 0; return n >= 1 && n <= 3 ? n : 1; }

  /* ---- THE LINE (559(b)): the settlements are the faction towns and his own home base. Nothing else opens a settlement screen.
     A place record (the valley's real places carry 'real', the region's carry 'region') is never a seat, whatever its name. ---- */
  function kindOf(t, L) {
    if (!t) return 'place';
    if (t.camp) return 'camp';
    L = L || {};
    var mine = false; try { mine = typeof L.mine === 'function' ? !!L.mine(t.name) : false; } catch (e) { mine = false; }
    if (mine) return 'home';
    if (L.home && norm(L.home) === norm(t.name)) return 'home';
    if (t.real || t.region || t.role === 'place') return 'place';
    var seats = L.seats || {};
    for (var n in seats) if (seats[n] && norm(n) === norm(t.name)) return 'seat';
    return 'place';
  }
  function isSettlement(t, L) { return kindOf(t, L) !== 'place'; }

  /* ---- THE ONE THING of a region place: its own row, else its kind's frame filled from its own words ---- */
  function slug(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }
  function fillW(x, m) {
    if (x == null) return x;
    if (typeof x === 'string') return x.replace(/\{(name|what|place)\}/g, function (a, k) { return m[k] != null ? String(m[k]) : a; });
    if (Array.isArray(x)) return x.map(function (y) { return fillW(y, m); });
    if (typeof x === 'object') { var o = {}; Object.keys(x).forEach(function (k) { o[k] = fillW(x[k], m); }); return o; }
    return x;
  }
  function visitOf(name, role, what) {
    var R = (D && D.region) || {}, row = R[String(name || '').toUpperCase()] || null;
    if (row) return JSON.parse(JSON.stringify(row));
    var F = (D && D.frames) || {}, fr = F[role === 'fight' ? 'fight' : 'base'] || null;
    if (!fr) return null;
    var nm = String(name || 'THE PLACE').toUpperCase();
    return fillW(JSON.parse(JSON.stringify(fr)), { name: nm, place: nm, what: String(what || 'the place') });
  }

  /* ---- THE PAY IS WORTH THE TRIP (the record s6.4): computed, never typed ---- */
  function blocksFrom(x, y, seats) {
    var best = null;
    for (var n in (seats || {})) { var b = seats[n]; if (!b) continue;
      var d = Math.max(Math.abs((b.x | 0) - (x | 0)), Math.abs((b.y | 0) - (y | 0))); if (best == null || d < best) best = d; }
    return best == null ? 0 : best;
  }
  function tripHours(blocks) { var mpb = jv('minutes_per_block', 8.5); return (2 * Math.max(0, +blocks || 0) * mpb) / 60; }
  function offer(base, P) { var J = jp(); return J && J.offer ? J.offer(base, { add: P.add, mult: P.mult, renown: P.renown }) : Math.max(1, Math.round(((base | 0) + (P.add | 0)) * (+P.mult || 1) * (+P.renown || 1))); }
  function fightPay(f, P) {
    f = f || {}; P = P || {};
    var s = sk(f.skulls), J = jp();
    var site = f.hours != null ? +f.hours : v('fight_site_hours', 1);
    var hours = tripHours(P.blocks) + site;
    var time = hours * jv('crew_cost_per_map_hour', 1.375) * (1 + jv('margin', 1));
    var size = (J && J.size && +P.men > 0) ? J.size(s, +P.men) : 1;
    var fight = jv('per_fight', 26) * (+((jv('skull_mult', { 1: 1, 2: 2, 3: 3 }) || {})[s]) || s) * size;
    var floor = s * jv('floor_per_skull', 30);
    var base = Math.max(floor, Math.ceil(time + fight - 1e-9));
    return { pay: offer(base, P), base: base, hours: Math.round(hours * 10) / 10, blocks: +P.blocks || 0, time: Math.round(time * 10) / 10, fight: Math.round(fight * 10) / 10, size: size, skulls: s };
  }
  function searchPay(mins, P) {
    P = P || {};
    var VI = jv('violence', {}) || {}, hours = Math.max(0, +mins || 0) / 60;
    var time = hours * jv('crew_cost_per_map_hour', 1.375) * (1 + (VI.quiet_margin != null ? +VI.quiet_margin : 0.5));
    var floor = VI.quiet_floor_per_skull != null ? +VI.quiet_floor_per_skull : 10;
    return { pay: offer(Math.max(floor, Math.ceil(time - 1e-9)), P), hours: Math.round(hours * 10) / 10 };
  }
  function restDays(visit) { return (visit && +visit.rest_days > 0) ? +visit.rest_days : v('rest_days', 5); }

  var api = { isSettlement: isSettlement, kindOf: kindOf, visitOf: visitOf, slug: slug, fightPay: fightPay, searchPay: searchPay,
    blocksFrom: blocksFrom, tripHours: tripHours, restDays: restDays, norm: norm,
    walkOn: function () { return (D && D.walk_on && D.walk_on.t) || 'Walk on.'; },
    resting: function () { return (D && D.resting) || null; },
    ready: function () { return !!D; }, data: function () { return D; }, set: function (d, jpApi) { if (d) D = d; if (jpApi) JP = jpApi; } };
  if (NODE) module.exports = api; else root.BohemiaLocations = api;
})(typeof window !== 'undefined' ? window : this);
