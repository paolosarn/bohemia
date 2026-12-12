/* BOHEMIA -- WHAT A BEATEN BOSS DOES AT HIS PLACE (BOSSES SEVEN 12/12/26, VAMILY rule 568(b), 599(e), 611(b), 343; research
   records/BOHEMIA_BOSSES_SEVEN_EVERY_BOSS_PAYS_AT_HIS_PLACE_12_12_26.md). Paolo 12/12, with a screenshot of the map's phone showing
   'COOK: HEAL YOUR MEN': 'when we kill bosses, I don't want their little bullshit action trophy like cook food, heal quicker on my phone
   either.' Rule 568: 'Any bonuses, go to my settlement.'
   A beaten boss sends his thing or his person HOME, and its help is passive, Battle Brothers' retinue's way (bb_all/1940 to 1975: the
   Cook, the Blacksmith, the Surgeon at the camp fire, none of them a button). Each row of records/target/bb/boss_act_one.json carries
   verb.home, in up to four shapes:
     rest   while the company is at his place, once a game day: blood (a multiplier on the hours' healing there), wound_days (every
            fresh wound closes that many days sooner), worst (the worst wound closes), treat (every man seen), mend (armour whole),
            fade {clout, cost}, mark {clout}, chill {hours, cap}
     day    every morning his place puts goods by into the company's supplies (food, tape, batteries), the way his buildings do
     made   every 'every' days a thing made at his place: 'item' (the row's own verb.item into the bag) or 'birth' (+clout)
     watch  reach: his lookout sees that many blocks further
   and 'line', the one plain sentence said on the thing at his place (draft:true). PURE: no page, no storage, no clock; the bosses' file
   and the gate both call it. A modder's table: a new boss's row with a home block pays at home with no code. */
(function (root) {
  'use strict';
  var SHAPES = ['rest', 'day', 'made', 'watch'];
  var DAY_GOODS = ['food', 'tape', 'batteries', 'meds'];
  function rows(data) { return data && Array.isArray(data.bosses) ? data.bosses : []; }
  function homeOf(row) { return row && row.verb && row.verb.home && typeof row.verb.home === 'object' ? row.verb.home : null; }
  function nameOf(row) { var Hd = row && row.verb && row.verb.hand; if (!Hd) return row ? row.n : ''; return Hd.person && Hd.person.name ? Hd.person.name : (Hd.name || row.n); }
  /* is a home block whole: a line, and at least one shape that pays something */
  function whole(H) {
    if (!H || typeof H.line !== 'string' || H.line.length < 12) return false;
    var any = false;
    if (H.rest && typeof H.rest === 'object' && Object.keys(H.rest).length) any = true;
    if (H.day && typeof H.day === 'object') for (var k in H.day) { if (DAY_GOODS.indexOf(k) < 0) return false; if ((H.day[k] | 0) > 0) any = true; }
    if (H.made && (H.made.every | 0) >= 1 && (H.made.item || H.made.birth)) any = true;
    if (H.watch && (H.watch.reach | 0) > 0) any = true;
    return any;
  }
  /* the beaten bosses' gifts: beaten is BohemiaBosses' own record of the verbs his kills handed him ({id: {from, day}}) */
  function gifts(data, beaten) {
    var out = [];
    rows(data).forEach(function (r) {
      var H = homeOf(r); if (!H || !r.verb || !beaten || !beaten[r.verb.id]) return;
      out.push({ verb: r.verb.id, from: r.n, name: nameOf(r), person: !!(r.verb.hand && r.verb.hand.person), day: (beaten[r.verb.id].day | 0), home: H, item: r.verb.item || null });
    });
    return out;
  }
  /* everything his place does for him now, summed */
  function sum(data, beaten) {
    var S = { day: {}, rest: {}, blood: 1, made: [], watch: 0, list: [] };
    gifts(data, beaten).forEach(function (g) {
      var H = g.home; S.list.push({ verb: g.verb, from: g.from, name: g.name, person: g.person, line: H.line, shapes: SHAPES.filter(function (s) { return !!H[s]; }) });
      if (H.day) for (var k in H.day) if ((H.day[k] | 0) > 0) S.day[k] = (S.day[k] | 0) + (H.day[k] | 0);
      if (H.rest) for (var q in H.rest) {
        var v = H.rest[q];
        if (q === 'blood') S.blood = Math.max(S.blood, +v || 1);
        else if (q === 'wound_days') S.rest.wound_days = (S.rest.wound_days | 0) + (v | 0);
        else S.rest[q] = { verb: g.verb, from: g.from, v: v };
      }
      if (H.made) S.made.push({ verb: g.verb, from: g.from, every: Math.max(1, H.made.every | 0), item: H.made.item ? g.item : null, birth: !!H.made.birth, clout: H.made.clout | 0, since: g.day });
      if (H.watch) S.watch += H.watch.reach | 0;
    });
    return S;
  }
  /* the made things due on a day: the first comes 'every' days after the boss fell, then every 'every' days; last = the last day it came */
  function due(m, last, today) {
    today = today | 0; var start = (last != null ? last : m.since) | 0;
    return today - start >= m.every;
  }
  /* what a morning puts by, as one word list ('3 food, 1 tape') for the feed and the desk */
  function words(goods) {
    return DAY_GOODS.filter(function (k) { return (goods[k] | 0) > 0; }).map(function (k) { return (goods[k] | 0) + ' ' + k; }).join(', ');
  }
  var API = { SHAPES: SHAPES, DAY_GOODS: DAY_GOODS, homeOf: homeOf, whole: whole, gifts: gifts, sum: sum, due: due, words: words, nameOf: nameOf };
  if (typeof module === 'object' && module.exports) module.exports = API;
  root.BohemiaBossHome = API;
})(typeof window !== 'undefined' ? window : this);
