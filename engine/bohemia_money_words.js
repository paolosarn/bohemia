// BOHEMIA MONEY WORDS -- HOW A COUNT OF BATTERIES IS SAID, AND THE ONE LINE FILLER (ECONOMY SEVEN, 12/4/26)
//
// BATTERIES ARE THE MONEY (Paolo 9/4). EYES 3 (12/2, ask row 838) heard the boatman tell a man alone: '1 of you, so it's 1 batteries
// a trip'. MEASURED (records/BOHEMIA_ECONOMY_SEVEN_THE_SHELF_FOLLOWS_THE_CLOCK_AND_ONE_BATTERY_12_4_26.md): nothing in the game said a
// count of batteries in one place. Seven hand-made 'n === 1 ? battery : batteries' helpers sat in the pages, about fifty lines glued a
// number to ' batteries' with no singular at all (the shop's 'Sold. 1 batteries.', a night's bill, the clinic, the arena's purse, the
// jobs' pay), and every data line with '{price} batteries' in it was filled by one of four copies of the same filler. Rule 495(a)(b):
// the fix where the cause lives, shared logic once in engine/, the pages call it.
//
//   bat(n, style)      '1 battery', '3 batteries'; style 'one' ('one battery'), 'a' ('a battery'), 'caps' ('1 BATTERY'),
//                      'signed' ('+1 battery', '-3 batteries'), 'signed caps' ('+1 BATTERY')
//   noun(n, caps)      'battery' or 'batteries' (BATTERY / BATTERIES) for that count
//   agree(t, o)        a template whose '{k} batteries' (or '{k} battery') is made to agree with o[k], the {k} left for its filler
//   fill(t, o)         THE ONE LINE FILLER: '{k}' -> o[k] (a key it does not have stays as it was), the money noun agreeing first.
//                      It is the body the three pasted copies carried (bosses, camp moments, ui materials; THE PATCH LAYERS R5).
//
// A count of one is singular, every other count (0, 2, 1.5, -1 is 'a battery' owed) plural, as English says it. The words are the
// game's (a price label is ECONOMY's; the line around it WORDS'). node: require('./bohemia_money_words.js')
// Gate: gates/one_battery_gate.js (THE ONE BATTERY).
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');

  function one(n) { n = +n; return n === 1 || n === -1; }
  function noun(n, caps) { var w = one(n) ? 'battery' : 'batteries'; return caps ? w.toUpperCase() : w; }
  function bat(n, style) {
    var v = +n, s = String(style || ''), caps = /caps/.test(s), w = noun(v, caps);
    if (!isFinite(v)) return String(n) + ' ' + w;
    if (/signed/.test(s)) return (v < 0 ? '-' : '+') + Math.abs(v) + ' ' + w;
    if (one(v) && /\bone\b/.test(s)) return (caps ? 'ONE ' : 'one ') + w;
    if (one(v) && /\ba\b/.test(s)) return (caps ? 'A ' : 'a ') + w;
    return v + ' ' + w;
  }
  /* '{k} batteries' / '{k} battery' agree with o[k]; anything else is left for the filler */
  var COUNTED = /\{(\w+)\}(\s+)(batteries|battery|BATTERIES|BATTERY)\b/g;
  function agree(t, o) {
    return String(t == null ? '' : t).replace(COUNTED, function (m, k, sp, w) {
      if (!o || o[k] == null || !isFinite(+o[k])) return m;
      var caps = w === w.toUpperCase();
      return '{' + k + '}' + sp + noun(o[k], caps);
    });
  }
  function fill(t, o) { return agree(t, o).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : m; }); }

  var API = { bat: bat, noun: noun, agree: agree, fill: fill };
  if (HASREQ) module.exports = API;
  root.BohemiaMoneyWords = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
