/* BOHEMIA SHELTER LINE -- where a man he let go waits, and how he comes back (CREW TWO 12/16/26, VAMILY rule 670(c)(f), ask rows
   1311 and 1313; Paolo 12/16: 'you made me accidentally kick two of my fucking veterans and I can't get them back' and 'where would I
   go to get people I dismissed').
   THE COORDINATOR'S DEFAULT OF HIS THREE PITCHES, built until he picks another: THE SHELTER LINE. A man he lets go walks to the town
   nearest the company and waits in its line with the men looking for work (the town's own line at its hall, the one the game already
   draws), sleeping on a cot at the shelter and eating in its soup line. A tap on him there pays off what he owes the shelter and he
   comes back with his level, his perks, the gear he walked off with and his wounds. Every night he waits he owes a little more and
   comes back a little thinner; after enough nights he is gone, and the feed says where.
   MEASURED FIRST (records/BOHEMIA_CREW_TWO_THE_SHELTER_LINE_12_16_26.md): a man let go lost his whole record on the crew screen's next
   save (saveClimb writes only the men in the company), his hired row was scrubbed out of bohemia.hired.v1, and his line and hand-over
   with it. What survived: his name and face in the let-go row, and his level, perks and last wound in the fights' rows
   (bohemia.fight.after.v1, the last 30 fights). NOW the let-go row KEEPS him (row.kept, his crew-screen record; row.hiredRow, his hire)
   and his town (row.line), and this file is the one reader.
   HIS TWO VETERANS (670(c), 'the two let go by this fault come back'): a man in the let-go list from before this file (no record kept)
   and let go within fault_window_days of today was let go by the highlight fault (rule 670(b)); he waits in the line of the next town
   he opens, FRESH: no debt, not thin (the fault was ours), rebuilt from what survived (his face and name, his level and perks off the
   fights' rows).
   ONE STORE: the let-go list, localStorage 'bohemia.walked.v1' (engine/bohemia_hire_lock.js writes it), each of his let-go rows:
     { name, look, dismissed:true, day, why:'let go', kept:{...his crew-screen record}, hiredRow:{...}, line:{ town, since, fresh,
       fault, gone, where } }
   A man the road or the bill walked (why 'road', 'deserted') is not in any line: he left on his own.
     BohemiaShelter.claim(town, day)       the men with no town yet stand in this town's line (the fault's men: fresh, from today)
     BohemiaShelter.here(town, day)        the men in this town's line now: { key, name, look, level, nights, owes, thin, fresh, says, town }
     BohemiaShelter.all(day, town)         EVERY man still waiting, in any town's line (CREW THREE 12/16, rule 670(g), ask row 1320; Paolo
                                           12/16: 'At any settlement i dont remember the settlement i kicked them nearby idk'): the same
                                           rows, each with .town (whose line he stands in) and .here (that town is this one); this town's
                                           men first, then the man closest to leaving. Any hall lists them; takeBack works from any hall
     BohemiaShelter.owes(row, day)         what he owes the shelter (first_night + per_night a night; 0 for the fault's)
     BohemiaShelter.thin(row, day)         { hp, fatigue }: what the nights took off him (negative), 0 for the fault's
     BohemiaShelter.takeBack(name, day, from)  out of the let-go list, into the hired, his whole record riding in the hired row
                                           (def.climb): { def, owes, thin, name, town, far, words } or null. from = the town whose hall
                                           sent for him; another town's man: the keeper sent word, the same price (670(g))
     BohemiaShelter.night(day)             the men whose nights ran out leave; [{ name, town, line }] for the feed, once each
     BohemiaShelter.townSay(key, how)      a town's key as he reads it ('up' the map plate's CHURCH, 'the' in a sentence), one namer
     BohemiaShelter.rules()                the numbers and words (records/target/bb/shelter_line.json), these copies until it lands
   Words are attempts, draft:true. */
(function (root) {
  'use strict';
  var WK = 'bohemia.walked.v1', HK = 'bohemia.hired.v1', FA = 'bohemia.fight.after.v1';
  /* the copies until the file lands (THE SHELTER LINE gate holds them equal to records/target/bb/shelter_line.json) */
  var R = { owe: { first_night: 2, per_night: 2 }, hunger: { per_night: { hp: 1, fatigue: 1 }, most: 6 }, gone_after_nights: 10, fault_window_days: 20,
    words: { head: 'AT THE SHELTER', sub: 'LEVEL {level}  ·  {nights}  ·  {town}', nights_one: 'ONE NIGHT', nights_many: '{n} NIGHTS',
      nights_none: 'FIRST NIGHT', where_here: 'HERE', owes: 'Owes the shelter {owes}.', owes_none: 'Owes nobody.', thin: 'Thinner: health {hp}, endurance {fatigue}.',
      take: 'Take back', says: "Cot by the door at the shelter, one bowl a day. I owe them {owes}. Square it and I'm yours again, boss.",
      says_first: "I owe the shelter for one night, {owes}. Square it and I'm back.", says_fresh: "Somebody tapped the wrong name, boss. I've been waiting right here. Nobody owes nobody.",
      back: '{name} is back with you.', back_paid: '{name} is back with you. You paid the shelter {owes}.',
      back_far: 'I sent word to {town}. {name} is back with you.', back_far_paid: 'I sent word to {town}. {name} is back with you. You paid the shelter {owes}.', full: 'No room: your company is full.',
      short: '{name} owes the shelter {owes}. You have {have}.',
      walks_to: '{He} walks to the shelter at {town}. Any town\'s hall can send for {him}.', walks_off: "{He} walks to the nearest town's shelter. Any town's hall can send for {him}.",
      gone: ['{name} left the line at {town}. Somebody saw {him} sign on with a salvage crew going north.', '{name} left the line at {town}. {He} took a seat on a bus out to Barstow and never wrote.',
        '{name} left the line at {town}. They found {him} under the overpass the next morning.'], feed_gone: '{line}' } };
  var READY = { file: false };
  function merge(j) {
    if (!j || typeof j !== 'object') return;
    ['owe', 'hunger'].forEach(function (k) { if (j[k] && typeof j[k] === 'object') R[k] = j[k]; });
    ['gone_after_nights', 'fault_window_days'].forEach(function (k) { if (typeof j[k] === 'number') R[k] = j[k]; });
    if (j.words && typeof j.words === 'object') for (var w in j.words) R.words[w] = j.words[w];
    READY.file = true;
  }
  try {
    if (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined') {
      try { merge(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'records', 'target', 'bb', 'shelter_line.json'), 'utf8'))); } catch (e) {}
    } else if (root.fetch) {
      root.fetch((root.BOHEMIA_SHELTER_BASE || '../records/target/bb/') + 'shelter_line.json').then(function (r) { return r.ok ? r.json() : null; }).then(merge).catch(function () {});
    }
  } catch (e) {}

  function store() { try { return root.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null); } catch (e) { return null; } }
  function ls(k, d) { try { var s = store(); var v = JSON.parse((s && s.getItem(k)) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { var s = store(); if (s) s.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function up(n) { return String(n || '').trim().toUpperCase(); }
  function key(n) { try { if (root.BohemiaHireLock && root.BohemiaHireLock.key) return root.BohemiaHireLock.key(n); } catch (e) {} return up(n); }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? String(o[k]) : m; }); }
  function rows() { var w = ls(WK, []); return Array.isArray(w) ? w : []; }
  /* A TOWN AS HE READS IT (670(g)): the town is its outfit's seat and the map's plate says its key in capitals (CHURCH, CARTEL); one
     namer for every key (CUSTOM ONE's BohemiaHome.sayFaction: his own slot is his company, never 'Custom'). how 'up' for the card's
     plate-like line, 'the' inside a sentence ('the Church'; his own place by its name) */
  function townSay(k, how) {
    var s = String(k == null ? '' : k), H = root.BohemiaHome;
    try { if (s && H && H.sayFaction) { var t = H.sayFaction(s, { how: how === 'up' ? 'up' : null }), mine = H.isMine && H.isMine(s); return how === 'the' && !mine ? 'the ' + t : t; } } catch (e) {}
    return how === 'up' ? s.toUpperCase() : how === 'the' ? 'the ' + s : s;
  }
  /* only a man HE let go waits in a line: the crew screen's let-go (why 'let go', or none: every let-go before this file) */
  function his(w) { return !!(w && w.name && w.dismissed && (w.why == null || w.why === 'let go')); }
  function nights(w, day) { var s = w && w.line && w.line.since; return s == null ? 0 : Math.max(0, (day | 0) - (s | 0)); }
  function waiting(w, day) { return his(w) && !!(w.line && w.line.town) && !w.line.gone && nights(w, day) <= (R.gone_after_nights | 0); }
  function owes(w, day) { if (!w || (w.line && w.line.fresh)) return 0; var o = R.owe || {}; return Math.max(0, (o.first_night | 0) + (o.per_night | 0) * nights(w, day)); }
  function thin(w, day) {
    if (!w || (w.line && w.line.fresh)) return { hp: 0, fatigue: 0 };
    var H = R.hunger || {}, p = H.per_night || {}, most = H.most | 0, n = nights(w, day);
    return { hp: -Math.min(most, (p.hp | 0) * n), fatigue: -Math.min(most, (p.fatigue | 0) * n) };
  }
  function sexOf(w) { var k = w && (w.kept || w.hiredRow) || {}; if (k.woman || k.sex === 'f') return 'f'; return /woman|_f\d|female/.test(String((w && w.look) || '')) ? 'f' : 'm'; }
  function pron(w) { var f = sexOf(w) === 'f'; return { he: f ? 'she' : 'he', He: f ? 'She' : 'He', him: f ? 'her' : 'him', his: f ? 'her' : 'his' }; }
  /* what the fights remember of him: the newest row with his name (his level, his perks, his wound) */
  function lastFight(name) {
    var k = key(name), out = null;
    (ls(FA, []) || []).forEach(function (f) { ((f && f.rows) || []).forEach(function (r) { if (r && r.name && key(r.name) === k) out = { level: r.level, perks: r.perks, injury: r.injury || null, day: f.day }; }); });
    return out;
  }
  /* A MAN THE OLD LET-GO ERASED (before this file: no record kept, and the crew screen empties the fights' rows when it opens): the
     company book still knows every fight he stood in (bohemia.book.v1 fought, the last 800). He comes back at the level of the men who
     stood in most of his fights beside him (the median of their levels now, off the crew screen's record), never a number with
     nothing behind it; none known, level one. His perks were erased with him: his points come back to pick them again */
  function mateLevel(name) {
    var B = ls('bohemia.book.v1', null), K = up(name), F = B && Array.isArray(B.fought) ? B.fought.filter(function (f) { return f && Array.isArray(f.n) && f.n.indexOf(K) >= 0; }) : [];
    if (!F.length) return null;
    var cnt = {}; F.forEach(function (f) { f.n.forEach(function (n) { if (n && n !== K && n !== 'YOU') cnt[n] = (cnt[n] | 0) + 1; }); });
    var cl = ls('bohemia.climb.v1', {}) || {}, byUp = {}; Object.keys(cl).forEach(function (n) { if (cl[n] && !cl[n].dead) byUp[up(n)] = cl[n]; });
    var lv = Object.keys(cnt).filter(function (n) { return cnt[n] * 2 >= F.length && byUp[n] && (byUp[n].level | 0) > 0; }).map(function (n) { return byUp[n].level | 0; }).sort(function (a, b) { return a - b; });
    return lv.length ? { level: lv[Math.floor((lv.length - 1) / 2)], fights: F.length, mates: lv.length } : { level: null, fights: F.length, mates: 0 };
  }
  function levelOf(w) { var k = w.kept || {}, h = w.hiredRow || {}, f = lastFight(w.name) || {}, m = (!k.level && !f.level) ? mateLevel(w.name) : null;
    return (k.level | 0) || (f.level | 0) || (m && m.level | 0) || (h.level | 0) || 1; }

  /* the men with no town yet stand in this town's line */
  function claim(town, day) {
    if (!town) return 0; day = day | 0;
    var w = rows(), n = 0;
    w.forEach(function (r) {
      if (!his(r) || (r.line && (r.line.town || r.line.gone))) return;
      if (!r.kept) {   /* before this file: the fault's man, or a man let go long ago */
        var d0 = r.day == null ? null : +r.day;
        if (d0 != null && day - d0 > (R.fault_window_days | 0)) { r.line = { gone: day, quiet: true }; n++; return; }
        r.line = { town: String(town), since: day, fresh: true, fault: true }; n++; return;
      }
      r.line = r.line || {}; r.line.town = String(town); if (r.line.since == null) r.line.since = r.day == null ? day : r.day | 0; n++;
    });
    if (n) put(WK, w);
    return n;
  }
  function bat(n) { try { var M = root.BohemiaMoneyWords; if (M && M.bat) return M.bat(n); } catch (e) {} return n + (n === 1 ? ' battery' : ' batteries'); }
  function says(w, day) { var W = R.words, o = owes(w, day); if (w.line && w.line.fresh) return W.says_fresh; return fill(nights(w, day) < 1 ? W.says_first : W.says, { owes: bat(o) }); }
  function card(w, day, town) {
    var W = R.words, n = nights(w, day), t = thin(w, day);
    return { key: 'back:' + key(w.name), name: String(w.name), look: w.look || (w.kept && w.kept.look) || (w.hiredRow && w.hiredRow.look) || null, level: levelOf(w), nights: n,
      nightsWord: n < 1 ? W.nights_none : n === 1 ? W.nights_one : fill(W.nights_many, { n: n }), owes: owes(w, day), thin: t, fresh: !!(w.line && w.line.fresh),
      fault: !!(w.line && w.line.fault), says: says(w, day), sex: sexOf(w), left: Math.max(0, (R.gone_after_nights | 0) - n),
      town: String(w.line.town), here: town != null && up(w.line.town) === up(town) };
  }
  function here(town, day) {
    day = day | 0;
    return rows().filter(function (w) { return waiting(w, day) && up(w.line.town) === up(town); }).map(function (w) { return card(w, day, town); });
  }
  /* ANY HALL (670(g)): every man still waiting, whichever town's line he stands in; this town's first, then the man closest to leaving */
  function all(day, town) {
    day = day | 0;
    var out = rows().filter(function (w) { return waiting(w, day); }).map(function (w) { return card(w, day, town); });
    return out.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return (b[0].here - a[0].here) || (a[0].left - b[0].left) || (a[1] - b[1]); }).map(function (p) { return p[0]; });
  }
  /* his hire again: his hire's row, his crew-screen record riding in it (the crew screen lays it on when the climb has none of him) */
  function rebuild(w, day, t) {
    var k = w.kept || null, h = w.hiredRow || {}, def = {}, f = lastFight(w.name) || {};
    for (var x in h) if (h[x] !== undefined) def[x] = h[x];
    def.name = String(w.name); def.look = w.look || (k && k.look) || h.look || null; def.back = day; def.dismissed = undefined;
    if (!def.hid) def.hid = 'h' + (Date.now ? Date.now().toString(36) : '0') + Math.random().toString(36).slice(2, 6);
    if (k) {
      if (k.bgId && !def.background) def.background = k.bgId;
      if (k.stats) { def.stats = {}; for (var s in k.stats) def.stats[s] = k.stats[s]; if (typeof def.stats.hp === 'number') def.stats.hp = Math.max(1, def.stats.hp + (t.hp | 0)); if (typeof def.stats.fatigue === 'number') def.stats.fatigue = Math.max(1, def.stats.fatigue + (t.fatigue | 0)); }
      if (k.stars) def.stars = k.stars; if (k.trait) def.trait = k.trait; if (Array.isArray(k.traits)) def.traits = k.traits.slice();
      def.level = k.level | 0 || def.level || 1; def.perks = undefined;   /* his perks ride in his record, never twice */
      def.climb = { xp: k.xp, level: def.level, points: k.points | 0, perks: Array.isArray(k.perks) ? k.perks.slice() : [], stats: def.stats || k.stats || null, gear: k.gear || null,
        hurt: k.hurt || null, mark: k.mark || null, marks: k.marks || null, rolls: Array.isArray(k.rolls) ? k.rolls.slice() : [], tally: k.tally || null };
    } else {   /* the fault's man: what survived of him, fresh */
      def.level = levelOf(w);
      if (Array.isArray(f.perks) && f.perks.length) def.perks = f.perks.slice();
    }
    def.hired = true;
    return def;
  }
  function takeBack(name, day, from) {
    day = day | 0; var w = rows(), k = key(name), i = -1;
    w.forEach(function (r, j) { if (i < 0 && waiting(r, day) && key(r.name) === k) i = j; });
    if (i < 0) return null;
    var r = w[i], o = owes(r, day), t = thin(r, day), def = rebuild(r, day, t);
    w = w.filter(function (x) { return !(x && x.dismissed && key(x.name) === k); }); put(WK, w);   /* out of the let-go list first, or the hire lock scrubs him */
    var h = ls(HK, []); if (!Array.isArray(h)) h = [];
    h = h.filter(function (x) { return !(x && x.name && key(x.name) === k); }); h.push(def); put(HK, h);
    try { root.__SHELTER_BACK = { name: def.name, owes: o, thin: t, day: day, n: ((root.__SHELTER_BACK && root.__SHELTER_BACK.n) | 0) + 1 }; } catch (e) {}
    try { if (root.dispatchEvent && root.CustomEvent) root.dispatchEvent(new root.CustomEvent('bohemia:company', { detail: { what: 'back', name: def.name } })); } catch (e) {}
    var town = String((r.line && r.line.town) || ''), far = from != null && !!town && up(town) !== up(from), W = R.words;   /* another town's man: the keeper sent word (670(g)) */
    var said = far ? fill(o ? W.back_far_paid : W.back_far, { name: def.name, owes: bat(o), town: townSay(town, 'the') }) : fill(o ? W.back_paid : W.back, { name: def.name, owes: bat(o) });
    return { def: def, owes: o, thin: t, name: def.name, town: town, far: far, fresh: !!(r.line && r.line.fresh), words: said };
  }
  function seedOf(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; }
  /* the men whose nights ran out leave the line; each said once, where he went */
  function night(day) {
    day = day | 0; var w = rows(), out = [], G = R.words.gone || [];
    w.forEach(function (r) {
      if (!his(r) || !r.line || !r.line.town || r.line.gone) return;
      if (nights(r, day) <= (R.gone_after_nights | 0)) return;
      var line = fill(G.length ? G[seedOf(r.name + ':' + r.line.town) % G.length] : '{name} left the line at {town}.', Object.assign({ name: r.name, town: townSay(r.line.town, 'the') }, pron(r)));   /* 'at the Church', never the bare key (670(g)) */
      r.line.gone = day; r.line.where = line; out.push({ name: r.name, town: r.line.town, line: line });
    });
    if (out.length) put(WK, w);
    return out;
  }
  /* ONE DAY FOR THE LINE: the map's own (loopDay, DAY.day), up the frames; the crew screen's door and the town each carried another */
  function today(fallback) {
    try { for (var w = root, i = 0; w && i < 7; i++) { if (typeof w.loopDay === 'function') { var d = w.loopDay() | 0; if (d > 0) return d; }
      var f = w.document && w.document.getElementById && w.document.getElementById('cityFrame'); if (f && f.contentWindow && typeof f.contentWindow.loopDay === 'function') { var d2 = f.contentWindow.loopDay() | 0; if (d2 > 0) return d2; }
      if (!w.parent || w.parent === w) break; w = w.parent; } } catch (e) {}
    return fallback | 0;
  }
  function rules() { return R; }
  var API = { mateLevel: mateLevel, today: today, claim: claim, here: here, all: all, townSay: townSay, owes: owes, thin: thin, takeBack: takeBack, night: night, rules: rules, nights: nights, lastFight: lastFight, READY: READY, words: function () { return R.words; }, fill: fill };
  root.BohemiaShelter = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : this);
