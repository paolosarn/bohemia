/* BOHEMIA BURN -- WHAT THE COMPANY USED, AND HOW MANY DAYS WHAT IT HAS WILL LAST (CAMP EIGHT, 12/6/26; VAMILY rule 564(c)).
   PAOLO 12/6: 'you need to do a better job at that top UI when I'm in the map screen, when the shit is going down, it has to alert
   you, or it's in the red, maybe you'll know how your last 3 days have been, and you'll do some math and be bright, letting you know,
   bro, you gotta buy some of this medical shit'. Record: records/BOHEMIA_CAMP_EIGHT_NO_HEALING_WITHOUT_MEDICINE_12_6_26.md s4.
   THE REAL WORLD'S WAY: an army counts DAYS OF SUPPLY, what is on hand over the daily use ('burn rate'), averaged over the last few
   days because one day lies. This file is the one ledger of what the company USED (never what it sold or bought): the night's food
   and batteries (the map's bill), the camp's doses and tape (engine/bohemia_condition.js), the rounds the last fight fired (the
   shell, at the fight's end). Kept in localStorage bohemia.burn.v1 (NEW GAME forgets it), the last 4 game days only.
   Its numbers are a data file a modder can edit: records/target/bb/burn.json (the window, the shortest span, the red line, the words
   at zero); the same numbers are the defaults below so the bar works before the file lands.
     BohemiaBurn.clock(day, min)            the map's clock, kept so a frame without it (the shell after a fight) books at the hour
     BohemiaBurn.used(kind, n)              n of a supply used now (batteries, food, meds, tape, rounds)
     BohemiaBurn.perDay(kind)               what the last window_days used, a day (over the hours the game has run, never under
                                            min_span_hours, so the first night is not read as a famine)
     BohemiaBurn.daysLeft(kind, have, o)    how many days 'have' lasts at that burn (o.expect: a day's use to fall back on when
                                            nothing is booked yet, the bill's crew for food); null when nothing burns it
     BohemiaBurn.read(kind, have, o)        { have, perDay, days, low, zero, stops } for the bar: low under warn_days, zero says
                                            what stops ('NOBODY HEALS')
   draft:true: the words at zero are attempts. */
(function (root) {
  'use strict';
  var KEY = 'bohemia.burn.v1';
  var DEF = { window_days: 3, min_span_hours: 24, warn_days: 3, keep_days: 4,
    stops: { meds: 'NOBODY HEALS', tape: 'NO REPAIRS', rounds: 'GUNS DRY', food: 'BUYING FOOD', batteries: 'NOBODY PAID' } };
  var R = JSON.parse(JSON.stringify(DEF));
  function store() { try { return root.localStorage; } catch (e) { return null; } }
  function get() {
    var s = null; try { s = JSON.parse((store() && store().getItem(KEY)) || 'null'); } catch (e) { s = null; }
    if (!s || typeof s !== 'object') s = {};
    if (!s.ev || typeof s.ev !== 'object') s.ev = {};
    return s;
  }
  function put(s) { try { store().setItem(KEY, JSON.stringify(s)); } catch (e) {} return s; }
  function hourOf(day, min) { return ((+day || 0) * 24) + ((+min || 0) / 60); }
  /* the map's clock: the first hour the ledger sees is the game's start (t0), every later one is now */
  function clock(day, min) {
    if (day == null || min == null) return null;
    var s = get(), h = hourOf(day, min); if (!isFinite(h)) return null;
    if (s.now === h) return h;
    if (s.t0 == null || h < s.t0) s.t0 = h;
    s.now = h; put(s); return h;
  }
  function used(kind, n) {
    n = +n || 0; if (!kind || !(n > 0)) return null;
    var s = get(), h = s.now; if (h == null) return null;   /* no clock yet: a page that is not the game (a harness) books nothing */
    var L = s.ev[kind] = Array.isArray(s.ev[kind]) ? s.ev[kind] : [];
    var last = L[L.length - 1];
    if (last && last[0] === Math.round(h * 4) / 4) last[1] += n; else L.push([Math.round(h * 4) / 4, n]);
    var cut = h - 24 * R.keep_days; s.ev[kind] = L.filter(function (e) { return e[0] > cut; });
    put(s); return n;
  }
  function perDay(kind, s) {
    s = s || get(); if (s.now == null) return 0;
    var win = 24 * R.window_days, from = s.now - win, span = Math.max(R.min_span_hours, Math.min(win, s.now - (s.t0 == null ? s.now : s.t0)));
    var sum = 0; (s.ev[kind] || []).forEach(function (e) { if (e[0] > from && e[0] <= s.now + 1e-9) sum += e[1]; });
    return span > 0 ? sum * 24 / span : 0;
  }
  function daysLeft(kind, have, o) {
    o = o || {}; have = Math.max(0, +have || 0);
    var r = perDay(kind); if (!(r > 0) && o.expect > 0) r = +o.expect;
    if (!(r > 0)) return null;
    return have / r;
  }
  function read(kind, have, o) {
    o = o || {}; have = Math.max(0, +have || 0);
    var d = o.days != null ? +o.days : daysLeft(kind, have, o), zero = have <= 0;
    return { kind: kind, have: have, perDay: perDay(kind), days: d == null ? null : Math.floor(d + 1e-9), low: !zero && d != null && d < R.warn_days,
      zero: zero, stops: zero ? (R.stops[kind] || 'NONE LEFT') : null, warn: R.warn_days };
  }
  function forget() { try { store().removeItem(KEY); } catch (e) {} }
  /* the table (records/target/bb/burn.json), read once a page */
  try { if (root.fetch) root.fetch('../records/target/bb/burn.json').then(function (r) { return r.json(); }).then(function (j) {
    ['window_days', 'min_span_hours', 'warn_days', 'keep_days'].forEach(function (k) { if (j && j[k] && typeof j[k].value === 'number') R[k] = j[k].value; });
    if (j && j.stops && j.stops.value) for (var k in j.stops.value) R.stops[k] = j.stops.value[k];
  }).catch(function () {}); } catch (e) {}
  var API = { KEY: KEY, DEF: DEF, R: R, clock: clock, used: used, perDay: function (k) { return perDay(k); }, daysLeft: daysLeft, read: read, get: get, forget: forget };
  root.BohemiaBurn = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : this);
