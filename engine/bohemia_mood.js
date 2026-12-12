/* BOHEMIA MOOD -- every man's mood in the company (COMBAT FOURTEEN, VAMILY rule 591(b)(c)(e), Paolo 12/7: 'morale does not matter in
   my game for some reason... there's like six different ones, I think it's like three, one neutral, three good, three bad or
   something... it's important, bro'; records/BOHEMIA_COMBAT_FOURTEEN_MORALE_MATTERS_RESEARCH_12_10_26.md).

   BATTLE BROTHERS FIRST (bb_all/1315_Mood.txt, Dev Blog #84 'Mood and Desertion'): a man's mood is one of SEVEN steps, three good,
   Content in the middle, three bad (Euphoric, Eager, In good spirits, Content, Dissatisfied, Disgruntled, Angry). A fight won raises
   it, a comrade lost lowers it, going unpaid or hungry lowers it; every day it trends back toward Content. The fight reads it: a good
   mood gives a chance to start CONFIDENT, a bad one caps how high his nerve can climb (slices/BOHEMIA_FIGHT.html moodOn). It is shown on
   the roster with the last couple of things that moved it.

   OURS: a mood 0 to 100 a man, kept by his name (YOU for the main character), in localStorage 'bohemia.mood.v1'; every number is
   ours.morale_moves.mood (records/target/bb/ours.json, TUNING's), read once and kept in 'bohemia.mood.table.v1' so the next boot has
   it before the file lands. Nothing here invents a number.

     BohemiaMood.of(name, main)            his mood, 0 to 100 (the table's start when he has none yet)
     BohemiaMood.step(name, main)          { name, i, lo, top, confident, good, bad } (i 0 Angry .. 6 Euphoric)
     BohemiaMood.why(name, main)           the last things that moved it, newest first: [{ d, what, day }]
     BohemiaMood.line(name, main)          'Eager: won a fight, paid for the night' (plain words, draft:true)
     BohemiaMood.company(list)             the list with .mood set on each man (what the fight is handed)
     BohemiaMood.afterFight(rows, o)       the fight's crew rows (BOHEMIA_FIGHT_OVER.crew) and { result, retreat, day, camp }: won, lost, a brother dead,
                                           he broke, he came home hurt
     BohemiaMood.night(o)                  one night: { names:[{name, main}], paid, hungry, chest, day }: the drift back, the pay, the food,
                                           a full chest (rule 590)
     BohemiaMood.FACES                     the seven faces, cells: '#' the face, 'x' a feature (the crew screen draws them)
     BohemiaMood.setTable(t)               the numbers (a gate, or the fetch)
*/
(function (root) {
  'use strict';
  var KEY = 'bohemia.mood.v1', TKEY = 'bohemia.mood.table.v1', BASE = '../records/target/bb/';
  var T = null, asked = false;
  function store() { try { return root.localStorage || null; } catch (e) { return null; } }
  function json(k) { var L = store(); try { return L ? JSON.parse(L.getItem(k) || 'null') : null; } catch (e) { return null; } }
  function keep(k, v) { var L = store(); try { if (L) L.setItem(k, JSON.stringify(v)); } catch (e) {} return v; }
  function setTable(t) { if (t && t.mood && Array.isArray(t.mood.steps)) { T = t; keep(TKEY, t); } return T; }
  function load() {
    if (asked) return; asked = true;
    try { if (!root.fetch) return; root.fetch(BASE + 'ours.json').then(function (r) { return r.json(); }).then(function (j) { var m = j && j.morale_moves; setTable(m && (m.value || m)); }).catch(function () {}); } catch (e) {}
  }
  function table() { if (!T) { var c = json(TKEY); if (c && c.mood) T = c; } if (!T) load(); return T; }
  function M() { var t = table(); return t ? t.mood : null; }
  function key(name, main) { if (main) return 'YOU'; var n = String(name == null ? '' : name).trim().toUpperCase(); return n; }
  function get() { var s = json(KEY); if (!s || typeof s !== 'object') s = {}; if (!s.men || typeof s.men !== 'object') s.men = {}; return s; }
  function put(s) { return keep(KEY, s); }
  function start() { var m = M(); return m ? m.start : 50; }
  function of(name, main) { var r = get().men[key(name, main)]; return r && typeof r.m === 'number' ? r.m : start(); }
  function stepOf(m) {
    var t = M(); if (!t) return { name: 'Content', i: 3, good: false, bad: false };
    var s = t.steps, i = 0; for (var k = 0; k < s.length; k++) if (m >= s[k].lo) i = k;
    var mid = 3;
    return { name: s[i].name, i: i, lo: s[i].lo, top: s[i].top, confident: s[i].confident, good: i > mid, bad: i < mid };
  }
  function step(name, main) { return stepOf(of(name, main)); }
  function why(name, main) { var r = get().men[key(name, main)]; return r && Array.isArray(r.why) ? r.why.slice() : []; }
  /* one move on one man: kept between 0 and 100, the reason remembered (the table's 'remember' newest) */
  function moveOn(s, name, main, d, what, day) {
    var k = key(name, main); if (!k || !d) return;
    var r = s.men[k] || (s.men[k] = { m: start(), why: [] });
    r.m = Math.max(0, Math.min(100, Math.round((r.m + d) * 10) / 10));
    if (what) { r.why = [{ d: d, what: what, day: day == null ? null : day }].concat(r.why || []).slice(0, Math.max(1, (M() || {}).remember || 2)); }
  }
  /* AFTER A FIGHT: every man of his who stood in it */
  function afterFight(rows, o) {
    var m = M(); if (!m || !Array.isArray(rows)) return null;
    o = o || {}; var s = get(), res = String(o.result || ''), won = res === 'won', lost = res === 'lost' || (res === 'withdrew' && !!o.retreat);   /* a lineup left is no fight; a run off the board is a loss */
    var dead = rows.filter(function (r) { return r && r.dead; }), out = [];
    rows.forEach(function (r) {
      if (!r || r.dead) { if (r && r.dead) delete s.men[key(r.name, r.main)]; return; }
      var n = r.name, mn = !!r.main, before = (s.men[key(n, mn)] || {}).m;
      if (won) moveOn(s, n, mn, m.won + ((r.kills | 0) > 0 ? m.won_killed : 0), (r.kills | 0) > 0 ? 'won a fight, and dropped ' + (r.kills | 0) : 'won a fight', o.day);
      else if (lost) moveOn(s, n, mn, m.lost, 'lost a fight', o.day);
      if (dead.length) moveOn(s, n, mn, m.brother_died * dead.length, 'lost ' + dead.map(function (x) { return x.main ? 'the boss' : x.name; }).join(' and '), o.day);
      if (r.broke) moveOn(s, n, mn, m.broke, 'his nerve broke', o.day);
      if (r.injury || (r.laidUpDays | 0) > 0) moveOn(s, n, mn, m.hurt, 'came home hurt', o.day);
      out.push({ name: n, main: mn, from: before == null ? start() : before, to: (s.men[key(n, mn)] || {}).m });
    });
    (o.camp || []).forEach(function (c) { if (c && dead.length) moveOn(s, c.name, !!c.main, m.brother_died_camp * dead.length, 'heard ' + dead.map(function (x) { return x.name; }).join(' and ') + ' died', o.day); });
    put(s); return out;
  }
  /* ONE NIGHT: the drift back toward the start, the pay, the food, the chest */
  function night(o) {
    var m = M(); if (!m || !o || !Array.isArray(o.names)) return null;
    var s = get();
    o.names.forEach(function (c) {
      if (!c) return; var k = key(c.name, c.main); if (!k) return;
      var r = s.men[k] || (s.men[k] = { m: start(), why: [] });
      r.m = Math.round((r.m + (start() - r.m) * m.drift) * 10) / 10;   /* every day it trends toward Content (Mood page) */
      if (o.paid === true) moveOn(s, c.name, c.main, m.paid, null, o.day);
      if (o.paid === false) moveOn(s, c.name, c.main, m.unpaid, 'went unpaid', o.day);
      if (o.hungry) moveOn(s, c.name, c.main, m.hungry, 'went to bed hungry', o.day);
      if ((o.chest | 0) > 0) moveOn(s, c.name, c.main, m.full_chest * (o.chest | 0), null, o.day);
    });
    s.night = o.day == null ? s.night : o.day; put(s); return true;
  }
  /* SMALL ONE (VAMILY rule 619(a)): one thing every man in the list saw (a man let go with nothing, Battle Brothers' 'dismissed men
     without compensation'); d is the table's (ours.json the_company_book), never a number of this file's */
  function hit(names, d, what, day) {
    if (!d || !Array.isArray(names)) return false; var s = get();
    names.forEach(function (c) { if (c && (c.name || c.main)) moveOn(s, c.name, !!c.main, d, what, day); });
    put(s); return true;
  }
  function company(list) {
    (list || []).forEach(function (c) { if (c && (c.name || c.main)) c.mood = of(c.name, !!c.main); });
    return list;
  }
  function line(name, main) {
    var st = step(name, main), w = why(name, main);
    return st.name + (w.length ? ': ' + w.map(function (x) { return x.what; }).join(', ') : '');
  }
  /* THE SEVEN FACES (Battle Brothers' seven mood icons, ours in cells; colours drafts): the crew screen draws one by his name */
  var FACES = [
    { name: 'Angry', ink: '#d8452e', rows: ['.#####.', '#x###x#', '##x#x##', '#######', '##xxx##', '#x###x#', '.#####.'] },
    { name: 'Disgruntled', ink: '#e08a3a', rows: ['.#####.', '#######', '##x#x##', '#######', '##xxx##', '#x###x#', '.#####.'] },
    { name: 'Dissatisfied', ink: '#e0c06a', rows: ['.#####.', '#######', '##x#x##', '#######', '#####x#', '##xxx##', '.#####.'] },
    { name: 'Content', ink: '#b8ab8c', rows: ['.#####.', '#######', '##x#x##', '#######', '#######', '##xxx##', '.#####.'] },
    { name: 'In good spirits', ink: '#c8d88a', rows: ['.#####.', '#######', '##x#x##', '#######', '#x###x#', '##xxx##', '.#####.'] },
    { name: 'Eager', ink: '#a8d08a', rows: ['.#####.', '#######', '##x#x##', '#######', '#x###x#', '#xxxxx#', '.#####.'] },
    { name: 'Euphoric', ink: '#7fe08a', rows: ['.#####.', '#x###x#', '##x#x##', '#######', 'xx###xx', '#xxxxx#', '.#####.'] }];
  var URL = {};
  function faceUrl(i) {
    if (URL[i]) return URL[i]; var f = FACES[i]; if (!f) return '';
    var cells = function (dx, dy, ch) { var d = ''; f.rows.forEach(function (row, j) { for (var x = 0; x < row.length; x++) if (ch ? row[x] === ch : row[x] !== '.') d += 'M' + (x + dx) + ' ' + (j + dy) + 'h1v1h-1z'; }); return d; };
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 7 8' shape-rendering='crispEdges'><path d='" + cells(0, 1) + "' fill='#0d0a07'/><path d='" + cells(0, 0, '#') + "' fill='" + f.ink + "'/><path d='" + cells(0, 0, 'x') + "' fill='#1a120c'/></svg>";
    return (URL[i] = 'data:image/svg+xml,' + encodeURIComponent(svg));
  }
  root.BohemiaMood = { of: of, step: step, stepOf: stepOf, why: why, line: line, company: company, afterFight: afterFight, night: night, hit: hit, setTable: setTable, table: table,
    FACES: FACES, faceUrl: faceUrl, KEY: KEY, key: key };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaMood;
})(typeof window !== 'undefined' ? window : this);
