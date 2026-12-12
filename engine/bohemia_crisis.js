/* ==== THE LATE-GAME CRISIS: THE PURE HALF (CRISIS ONE, 12/12/26; VAMILY rule 612, 556, 499(h), 526, 604) ====
   PAOLO 12/12: 'I'm on day 250. I did two endgame crises and it was just so much fun... I know we don't have endgame crisis.'
   RESEARCH FIRST: records/BOHEMIA_CRISIS_ONE_THE_RESEARCH_FIRST_12_12_26.md (Battle Brothers' three crises from the library,
   bb_all/1146_Late Game Crises and its contracts, events and situations; the translation; the cooked design).
   BATTLE BROTHERS FIRST: foretold around day 50 to 70 and started around 80 to 100, never before the company is strong enough
   (a day floor AND a strength floor, a player post via Grok 125: warning at 160, start at 180, more than 6 men at some point);
   about 20 days of rumours on the road; then the crisis runs 30 to 100 days, 'every army destroyed, and every contract
   fulfilled, will bring you closer', and the war 'will finish with or without you'; the outro, then at least 50 days of peace,
   the next within 100, never the same twice running.
   THIS FILE IS THE PURE HALF: the crisis's clock, its meter, the towns it besieges and turns, the jobs it posts, the words it says.
     make(code)                       a campaign's crisis record (what the page saves); the dice are the campaign code's alone
     step(rec, f, D, N)               walk the record forward to f.day, one whole day at a time (the same answer at any step size);
                                      returns the day's events: warning, rumour, intro, siege, relieved, turn, raided, status,
                                      climax, outro, calm. f = { day, strength, men, difficulty, houses: [{ id, power, seats:
                                      [town names] }], towns: [town names] }
     credit(rec, what, ctx, D, N)     what he did against it: 'band' (one of its bands beaten), 'job' (one of its jobs kept; a
                                      relieve job breaks its town's siege, a siege job turns its town now), 'climax' (the last
                                      fight won: the crisis ends at his hand); returns events
     side(rec, house)                 the war's side he works for (Battle Brothers: taking a side's contract makes the other side
                                      hostile); null when it is not a war or he is already on one
     jobs(rec, f, D, N)               the crisis's work on the boards now: [{ id, kind, job, town, target, stars, climax, side }]
     town(rec, name, day, D)          a town's situation from the crisis (BESIEGED, CONQUERED, RAIDED with Battle Brothers' price
                                      and stock changes) and who holds it now, or null
     status(rec, D, N)                { phase, kind, name, word, meter, day0, sides, side, ended, history } for the phone and the map
     startNow(rec, day, kind, D, N)   the debug door (Paolo sees it without playing 250 days): the warning is skipped, it starts
     facts(rec)                       what the company's goals and the nation's hand-off read: live, ended, kinds ended, his part
   NO CLOCK, NO Math.random, NO PAGE. Every number is party_math.json 'crisis' (N, the one table); every word and every kind is
   records/target/bb/crises.json (D, the data a modder edits). node: require('./bohemia_crisis.js'). Gate: gates/the_crisis_comes_gate.js
   ==== */
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports);

  /* ---------- dice of our own (FNV-1a into a small generator), the campaign code's, never the page's ---------- */
  function hash(s) { s = String(s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function roll(code, key) { var a = hash(code + '|' + key); a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function between(code, key, r) { return Array.isArray(r) ? Math.floor(r[0] + roll(code, key) * (r[1] - r[0] + 1)) : (+r || 0); }
  function V(N) { return (N && N.value) ? N.value : (N || {}); }
  function K(D, kind) { return (D && D.kinds && D.kinds[kind]) || null; }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (_m, k) { return o && o[k] != null ? o[k] : ''; })
    .replace(/(^|[.!?]\s+)([a-z])/g, function (_m, a, b) { return a + b.toUpperCase(); }); }   /* a line that opens with a house: 'The Remnants...' */
  function pickLine(rec, list, key) { if (!list || !list.length) return ''; return list[Math.floor(roll(rec.code, key) * list.length) % list.length]; }

  /* ---------- the record ---------- */
  function make(code) {
    return { v: 1, code: String(code == null ? '0' : code), day: 0, phase: 'calm', kind: null, n: 0, warnDay: null, warnAt: null,
      startDay: null, endDay: null, meter: 0, menMax: 0, sides: null, side: null, towns: {}, owner: {}, climax: null, lastRumour: -99,
      rumours: 0, word: null, history: [], ended: 0, his: { bands: 0, jobs: 0, climax: 0 }, nextKind: null, forced: false };
  }
  /* which kind comes: the first is the data's 'first' (Battle Brothers' suggested first, the war: it burns nothing), then never the
     same twice running (bb_all/1146), the rest by the campaign's dice */
  function kindFor(rec, D) {
    var order = (D && D.order) || Object.keys((D && D.kinds) || {});
    if (!rec.history.length && D && D.first && K(D, D.first)) return D.first;
    var last = rec.history.length ? rec.history[rec.history.length - 1].kind : null;
    var left = order.filter(function (k) { return k !== last && K(D, k) && K(D, k).on !== false; });
    if (!left.length) left = order.filter(function (k) { return K(D, k); });
    return left[Math.floor(roll(rec.code, 'kind:' + rec.history.length) * left.length) % left.length] || null;
  }
  function diffAdd(n, f) { var a = n.warn_day_add || {}; return +a[f && f.difficulty] || 0; }
  function planWarn(rec, f, n) {
    if (rec.warnDay != null) return;
    if (!rec.history.length) rec.warnDay = between(rec.code, 'warn:0', n.warn_day) + diffAdd(n, f);
    else { var e = rec.history[rec.history.length - 1].end; rec.warnDay = e + (+n.peace_days) + between(rec.code, 'peace:' + rec.history.length, [0, +n.peace_more_days]); }
  }

  /* ---------- the war's two sides (Battle Brothers: the noble houses declare war on each other). Every one of our towns is one
     house's seat, so the war is two lines of houses: the strongest house that is nobody's neutral leads one; the house it likes
     least leads the other (their act power breaks a tie, then the code); every other house lines up behind the leader it likes
     better, and when it likes both the same, behind the nearer one (the closer army leans on you: Lebanon 1975, Yugoslavia 1991).
     The protected neutrals (the Caravans, the Volunteers, the Trades) stay out, and so does his own place. ---------- */
  function pickSides(rec, f) {
    var hs = (f.houses || []).filter(function (h) { return h && h.id && h.id !== 'Custom' && !h.neutral && (h.seats || []).length; })
      .map(function (h) { return { id: h.id, power: +h.power || 0, seats: (h.seats || []).slice(), x: +h.x || 0, y: +h.y || 0, rel: h.rel || {}, tie: roll(rec.code, 'side:' + h.id) }; })
      .sort(function (a, b) { return (b.power - a.power) || (b.seats.length - a.seats.length) || (b.tie - a.tie); });
    if (hs.length < 2) return null;
    var A = hs[0], rel = function (h, o) { return +(h.rel[o.id] != null ? h.rel[o.id] : 0) || 0; };
    var B = hs.slice(1).sort(function (x, y) { return (rel(A, x) - rel(A, y)) || (y.power - x.power) || (y.tie - x.tie); })[0];
    var S = [{ id: A.id, lead: A.id, members: [A.id], seats: A.seats.slice() }, { id: B.id, lead: B.id, members: [B.id], seats: B.seats.slice() }];
    var d2 = function (h, o) { return Math.max(Math.abs(h.x - o.x), Math.abs(h.y - o.y)); };
    hs.forEach(function (h) { if (h === A || h === B) return;
      var ra = rel(h, A) + rel(A, h), rb = rel(h, B) + rel(B, h), pick = ra > rb ? 0 : rb > ra ? 1 : (d2(h, A) <= d2(h, B) ? 0 : 1);
      S[pick].members.push(h.id); S[pick].seats = S[pick].seats.concat(h.seats); });
    return S;
  }
  function holder(rec, town) {
    if (rec.owner[town]) return rec.owner[town];
    var s = rec.sides || []; for (var i = 0; i < s.length; i++) if (s[i].seats.indexOf(town) >= 0) return s[i].id;
    return null;
  }
  function leadSeat(rec, town) { var s = rec.sides || []; for (var i = 0; i < s.length; i++) if (s[i].lead === town) return true; return false; }
  function sayer(f) { return (f && typeof f.say === 'function') ? f.say : function (k, id) { return id == null ? '' : String(id); }; }
  function listOf(names) { if (!names.length) return ''; if (names.length === 1) return names[0]; return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]; }
  function seatsOf(rec, id, all) { return (all || []).filter(function (t) { return holder(rec, t) === id; }); }
  function otherSide(rec, id) { var s = rec.sides || []; return s[0] && s[0].id === id ? (s[1] && s[1].id) : (s[0] && s[0].id); }

  /* ---------- the word on the street: Battle Brothers shows the crisis as words, never a number ---------- */
  function wordOf(rec, kd, n) {
    var w = (kd && kd.status_words) || [], cut = n.word_at;
    if (!w.length) return null;
    var m = rec.meter, i = m > cut[0] ? 0 : m > cut[1] ? 1 : m > cut[2] ? 2 : 3;
    return w[Math.min(i, w.length - 1)];
  }
  function allTowns(rec, f) {
    var t = (f.towns || []).slice();
    (rec.sides || []).forEach(function (s) { s.seats.forEach(function (x) { if (t.indexOf(x) < 0) t.push(x); }); });
    return t;
  }

  /* ---------- one day of the crisis ---------- */
  function oneDay(rec, d, f, D, N) {
    var n = V(N), ev = [], kd = rec.kind ? K(D, rec.kind) : null, i, x;
    if (rec.phase === 'calm' || rec.phase === 'peace') {
      planWarn(rec, f, n);
      var strong = (+f.strength || 0) >= (+n.warn_strength) && rec.menMax > (+n.men_more_than);
      if (d >= rec.warnDay && strong) {
        rec.kind = rec.nextKind || kindFor(rec, D); rec.nextKind = null; kd = K(D, rec.kind);
        rec.phase = 'warning'; rec.warnAt = d; rec.rumours = 0; rec.lastRumour = -99;
        ev.push({ kind: 'warning', crisis: rec.kind, day: d });
      }
      return ev;
    }
    if (rec.phase === 'warning') {
      if (d - rec.lastRumour >= (+n.rumour_every_days)) {
        rec.lastRumour = d; rec.rumours++;
        ev.push({ kind: 'rumour', crisis: rec.kind, day: d, n: rec.rumours, line: pickLine(rec, kd && kd.rumours, 'rumour:' + rec.n + ':' + rec.rumours) });
      }
      if (d - rec.warnAt >= (+n.warn_to_start_days) && (+f.strength || 0) >= (+n.start_strength)) ev = ev.concat(begin(rec, d, f, D, N));
      return ev;
    }
    if (rec.phase === 'live') {
      var drift = +n.drift_per_day;
      rec.meter = Math.max(0, rec.meter - drift);
      /* the towns: a siege runs its days; unrelieved, the town turns (the war) or is raided (an invasion) */
      var names = Object.keys(rec.towns);
      var say = sayer(f);
      for (i = 0; i < names.length; i++) {
        x = rec.towns[names[i]];
        if (x.state === 'besieged' && d >= x.until) {
          if (kd && kd.shape === 'war') {
            rec.owner[names[i]] = x.by; x.state = 'conquered'; x.until = d + (+n.conquered_days);
            ev.push({ kind: 'turn', crisis: rec.kind, day: d, town: names[i], by: x.by, from: x.from, line: fill(kd.turn_line, { town: say('town', names[i]), by: say('house', x.by), from: say('house', x.from) }) });
          } else {
            x.state = 'raided'; x.until = d + (+n.raided_days);
            ev.push({ kind: 'raided', crisis: rec.kind, day: d, town: names[i], line: fill(kd && kd.raided_line, { town: say('town', names[i]) }) });
          }
        } else if ((x.state === 'conquered' || x.state === 'raided') && d >= x.until) { delete rec.towns[names[i]]; }
      }
      /* a new siege every few days, never on more towns at once than the table allows */
      ev = ev.concat(siegeStep(rec, d, f, D, N));
      /* the last fight: posted when the crisis is near its end; won by him, it ends at his hand */
      if (!rec.climax && rec.meter <= (+n.climax_at)) {
        rec.climax = { posted: d, town: climaxTown(rec, f) };
        ev.push({ kind: 'climax', crisis: rec.kind, day: d, town: rec.climax.town, line: fill(kd && kd.climax_line, { town: say('town', rec.climax.town) }) });
      }
      var w = wordOf(rec, kd, n);
      if (w && w !== rec.word) { rec.word = w; ev.push({ kind: 'status', crisis: rec.kind, day: d, word: w }); }
      if (rec.meter <= 0) ev = ev.concat(finish(rec, d, f, D, N, 'world'));
      return ev;
    }
    return ev;
  }
  function begin(rec, d, f, D, N) {
    var n = V(N), kd = K(D, rec.kind); if (!kd) return [];
    rec.phase = 'live'; rec.startDay = d; rec.meter = +n.meter_start; rec.n++; rec.towns = {}; rec.climax = null; rec.side = null;
    rec.word = null; rec.sides = kd.shape === 'war' ? pickSides(rec, f) : null; rec.owner = rec.owner || {};   /* a town taken in a war flies its taker's flag through the peace after it */
    if (rec.sides) Object.keys(rec.owner).forEach(function (t) { delete rec.owner[t]; });   /* until the next war, which draws its own lines from the houses */
    rec.nextSiege = d + between(rec.code, 'siege0:' + rec.n, rec.forced ? n.first_siege_days_test : n.first_siege_days);
    var say = sayer(f), all = function (s) { return listOf(s.members.map(function (m) { return say('house', m); })); };
    var o = { a: rec.sides ? say('house', rec.sides[0].id) : '', b: rec.sides ? say('house', rec.sides[1].id) : '', a_all: rec.sides ? all(rec.sides[0]) : '', b_all: rec.sides ? all(rec.sides[1]) : '' };
    var ev = [{ kind: 'intro', crisis: rec.kind, day: d, sides: rec.sides ? [rec.sides[0].id, rec.sides[1].id] : null, line: fill(kd.intro_line, o) }];
    if (rec.sides && kd.lines_line) ev.push({ kind: 'lines', crisis: rec.kind, day: d, line: fill(kd.lines_line, o) });
    var w = wordOf(rec, kd, n); if (w) { rec.word = w; ev.push({ kind: 'status', crisis: rec.kind, day: d, word: w }); }
    return ev;
  }
  /* a new siege every few days, never on more towns at once than the table allows */
  function siegeStep(rec, d, f, D, N) {
    var n = V(N), kd = K(D, rec.kind), say = sayer(f), ev = [];
    var sieges = Object.keys(rec.towns).filter(function (t) { return rec.towns[t] && rec.towns[t].state === 'besieged'; }).length;
    if (d >= rec.nextSiege && sieges < (+n.sieges_at_once) && rec.meter > 0) {
      var s = siegeTarget(rec, d, f, D);
      if (s) { rec.towns[s.town] = { state: 'besieged', by: s.by, from: s.from, since: d, until: d + (+n.siege_days) };
        ev.push({ kind: 'siege', crisis: rec.kind, day: d, town: s.town, by: s.by, from: s.from, line: fill(kd && kd.siege_line, { town: say('town', s.town), by: rec.sides ? say('house', s.by) : '', from: say('house', s.from) }) }); }
      rec.nextSiege = d + between(rec.code, 'siege:' + rec.n + ':' + d, n.siege_every_days);
    }
    return ev;
  }
  function siegeTarget(rec, d, f, D) {
    var kd = K(D, rec.kind), all = allTowns(rec, f), busy = function (t) { return !!rec.towns[t]; };
    if (kd && kd.shape === 'war' && rec.sides) {
      /* the side with more seats now attacks more often; the dice pick who goes this time and which town */
      var a = rec.sides[0].id, b = rec.sides[1].id, sa = seatsOf(rec, a, all), sb = seatsOf(rec, b, all);
      var pa = sa.length / Math.max(1, sa.length + sb.length), att = roll(rec.code, 'att:' + d) < pa ? a : b, def = att === a ? b : a;
      var targets = seatsOf(rec, def, all).filter(function (t) { return !busy(t) && !leadSeat(rec, t); });   /* a leader's own seat is where the last fight is, never a siege of the world's */
      if (rec.forced && Array.isArray(f.near)) {   /* the test door: the first siege at the town nearest him, either side's, so he sees it the moment he looks */
        var near = f.near.filter(function (t) { var h = holder(rec, t); return h && !busy(t) && !leadSeat(rec, t); })[0];
        if (near) { var hd = holder(rec, near); return { town: near, by: otherSide(rec, hd), from: hd }; }
      }
      if (!targets.length) return null;
      return { town: targets[Math.floor(roll(rec.code, 'tgt:' + d) * targets.length) % targets.length], by: att, from: def };
    }
    var open = all.filter(function (t) { return !busy(t); });
    if (!open.length) return null;
    return { town: open[Math.floor(roll(rec.code, 'tgt:' + d) * open.length) % open.length], by: rec.kind, from: null };
  }
  /* the last fight is at the seat of the side he works for (its leader's own town); before he picks one, the side that is behind
     calls it at home (Battle Brothers' great battle is fought where a house stands or falls) */
  function climaxTown(rec, f) {
    var all = allTowns(rec, f);
    if (rec.sides) {
      var a = rec.sides[0], b = rec.sides[1], na = seatsOf(rec, a.id, all).length, nb = seatsOf(rec, b.id, all).length;
      var s = rec.side ? (rec.side === a.id ? a : b) : (na <= nb ? a : b); return s.lead;
    }
    return all[Math.floor(roll(rec.code, 'climax:' + rec.n) * Math.max(1, all.length)) % Math.max(1, all.length)] || null;
  }
  function finish(rec, d, f, D, N, by) {
    var kd = K(D, rec.kind), all = allTowns(rec, f), winner = null;
    if (rec.sides) {
      var a = rec.sides[0].id, b = rec.sides[1].id, na = seatsOf(rec, a, all).length, nb = seatsOf(rec, b, all).length;
      winner = by === 'him' ? (rec.side || a) : (na === nb ? (rec.side || a) : (na > nb ? a : b));
    }
    var hisPart = by === 'him' || rec.his.jobs > 0 || rec.his.bands > 0;
    rec.history.push({ kind: rec.kind, n: rec.n, start: rec.startDay, end: d, days: d - rec.startDay, by: by, winner: winner, side: rec.side,
      his: { bands: rec.his.bands, jobs: rec.his.jobs, climax: rec.his.climax }, turned: rec.sides ? Object.keys(rec.owner).length : 0 });
    rec.ended++; rec.endDay = d; rec.phase = 'peace'; rec.warnDay = null; rec.meter = 0;
    Object.keys(rec.towns).forEach(function (t) { if (rec.towns[t].state === 'besieged') delete rec.towns[t]; });
    var line = by === 'him' ? (kd && kd.outro_line_him) : (kd && kd.outro_line_world);
    var ev = [{ kind: 'outro', crisis: rec.kind, day: d, by: by, winner: winner, his: hisPart, line: fill(line, { winner: winner ? sayer(f)('house', winner) : '' }) }];
    if (kd && kd.after_line) ev.push({ kind: 'after', crisis: rec.kind, day: d, line: fill(kd.after_line, { n: rec.ended }) });
    rec.kind = null; rec.sides = null; rec.climax = null; rec.word = null; rec.his = { bands: 0, jobs: 0, climax: 0 };
    return ev;
  }

  /* ---------- walk to the day ---------- */
  function step(rec, f, D, N) {
    var out = [], to = Math.floor(+f.day || 0);
    rec.menMax = Math.max(rec.menMax, +f.men || 0);
    if (rec.day === 0) rec.day = Math.max(0, to - 1);
    while (rec.day < to) { rec.day++; out = out.concat(oneDay(rec, rec.day, f, D, N)); }
    return out;
  }
  function credit(rec, what, ctx, D, N) {
    var n = V(N), kd = rec.kind ? K(D, rec.kind) : null, ev = [], c = ctx || {}, say = sayer(c.f);
    if (rec.phase !== 'live' || !kd) return ev;
    if (what === 'band') { rec.his.bands++; rec.meter = Math.max(0, rec.meter - (+n.credit_band)); }
    else if (what === 'job') {
      rec.his.jobs++; rec.meter = Math.max(0, rec.meter - (+n.credit_job));
      var t = c.town && rec.towns[c.town];
      if (c.job === 'relieve' && t && t.state === 'besieged') { delete rec.towns[c.town]; ev.push({ kind: 'relieved', crisis: rec.kind, day: rec.day, town: c.town, line: fill(kd.relieved_line, { town: say('town', c.town) }) }); }
      if (c.job === 'siege' && c.town && rec.sides && !leadSeat(rec, c.town)) {
        var from = holder(rec, c.town), by = rec.side && rec.side !== from ? rec.side : otherSide(rec, from);
        if (by && from && by !== from) { rec.owner[c.town] = by; rec.towns[c.town] = { state: 'conquered', by: by, from: from, since: rec.day, until: rec.day + (+n.conquered_days) };
          ev.push({ kind: 'turn', crisis: rec.kind, day: rec.day, town: c.town, by: by, from: from, line: fill(kd.turn_line, { town: say('town', c.town), by: say('house', by), from: say('house', from) }) }); }
      }
    } else if (what === 'climax') { rec.his.climax++; rec.meter = 0; return ev.concat(finish(rec, rec.day, c.f || {}, D, N, 'him')); }
    var w = wordOf(rec, kd, n); if (w && w !== rec.word) { rec.word = w; ev.push({ kind: 'status', crisis: rec.kind, day: rec.day, word: w }); }
    if (!rec.climax && rec.meter <= (+n.climax_at)) { rec.climax = { posted: rec.day, town: climaxTown(rec, c.f || {}) }; ev.push({ kind: 'climax', crisis: rec.kind, day: rec.day, town: rec.climax.town, line: fill(kd.climax_line, { town: say('town', rec.climax.town) }) }); }
    return ev;
  }
  function side(rec, house) {
    if (rec.phase !== 'live' || !rec.sides || rec.side) return null;
    if (house !== rec.sides[0].id && house !== rec.sides[1].id) return null;
    rec.side = house; return { side: house, enemy: otherSide(rec, house) };
  }

  /* ---------- the work it posts (the page lays each on a board as a real job of the job kind named) ---------- */
  function jobs(rec, f, D, N) {
    var kd = rec.kind ? K(D, rec.kind) : null, out = [], all = allTowns(rec, f);
    if (rec.phase !== 'live' || !kd) return out;
    (kd.jobs || []).forEach(function (j) {
      if (j.climax) { if (rec.climax && rec.climax.town) out.push({ id: rec.kind + ':' + rec.n + ':' + j.id, kind: j.id, job: j.job, town: rec.climax.town, target: rec.climax.town, stars: j.stars, climax: true, side: rec.side, name: j.name, says: j.says }); return; }
      if (j.id === 'relieve') {
        Object.keys(rec.towns).forEach(function (t) { var x = rec.towns[t]; if (x.state !== 'besieged') return;
          if (rec.sides && rec.side && x.from !== rec.side) return;   /* he relieves his own side's towns only */
          out.push({ id: rec.kind + ':' + rec.n + ':relieve:' + t + ':' + x.since, kind: 'relieve', job: j.job, town: t, target: t, stars: j.stars, side: x.from, name: j.name, says: j.says }); });
        return;
      }
      if (j.id === 'siege' && rec.sides) {
        rec.sides.forEach(function (s) { if (rec.side && rec.side !== s.id) return;
          var mine = seatsOf(rec, s.id, all), theirs = seatsOf(rec, otherSide(rec, s.id), all).filter(function (t) { return !rec.towns[t] && !leadSeat(rec, t); });
          if (!mine.length || !theirs.length) return;
          var t = theirs[Math.floor(roll(rec.code, 'sj:' + s.id + ':' + Math.floor(rec.day / 5)) * theirs.length) % theirs.length];
          out.push({ id: rec.kind + ':' + rec.n + ':siege:' + s.id + ':' + t, kind: 'siege', job: j.job, town: mine[0], target: t, stars: j.stars, side: s.id, name: j.name, says: j.says }); });
        return;
      }
      if (rec.sides) {
        rec.sides.forEach(function (s) { if (rec.side && rec.side !== s.id) return; var mine = seatsOf(rec, s.id, all); if (!mine.length) return;
          var t = mine[Math.floor(roll(rec.code, 'jb:' + j.id + ':' + s.id + ':' + Math.floor(rec.day / 3)) * mine.length) % mine.length];
          out.push({ id: rec.kind + ':' + rec.n + ':' + j.id + ':' + s.id + ':' + Math.floor(rec.day / 3), kind: j.id, job: j.job, town: t, target: otherSide(rec, s.id), stars: j.stars, side: s.id, name: j.name, says: j.says }); });
        return;
      }
      if (!all.length) return;
      var t2 = all[Math.floor(roll(rec.code, 'jb:' + j.id + ':' + Math.floor(rec.day / 3)) * all.length) % all.length];
      out.push({ id: rec.kind + ':' + rec.n + ':' + j.id + ':' + Math.floor(rec.day / 3), kind: j.id, job: j.job, town: t2, target: null, stars: j.stars, side: null, name: j.name, says: j.says });
    });
    return out;
  }
  function town(rec, name, day, D) {
    var x = rec.towns[name], own = rec.owner[name] || null, S = (D && D.situations) || {};
    if (!x && !own) return null;
    var st = x ? x.state : null;
    return { state: st, by: x ? x.by : null, until: x ? x.until : null, holder: own, mods: st && S[st] ? S[st].mods : null, name: st && S[st] ? S[st].name : null, says: st && S[st] ? S[st].says : null };
  }
  function status(rec, D, N) {
    var kd = rec.kind ? K(D, rec.kind) : null;
    return { phase: rec.phase, kind: rec.kind, name: kd ? kd.name : null, word: rec.word, meter: Math.round(rec.meter), day0: rec.startDay,
      sides: rec.sides ? rec.sides.map(function (s) { return s.id; }) : null, side: rec.side, ended: rec.ended, climax: rec.climax,
      warnDay: rec.warnDay, history: rec.history.slice() };
  }
  function startNow(rec, day, kind, f, D, N) {
    rec.day = Math.max(rec.day, Math.floor(+day || 0));
    rec.kind = kind && K(D, kind) ? kind : kindFor(rec, D); rec.phase = 'warning'; rec.warnAt = rec.day - (+V(N).warn_to_start_days); rec.forced = true;
    var ev = begin(rec, rec.day, f || {}, D, N);
    ev = ev.concat(siegeStep(rec, rec.day, f || {}, D, N));   /* the test door's war shows its first siege the moment he looks (first_siege_days_test) */
    rec.forced = false; rec.tested = (rec.tested | 0) + 1;
    return ev;
  }
  function facts(rec) {
    return { live: rec.phase === 'live', warning: rec.phase === 'warning', ended: rec.ended,
      kinds: rec.history.map(function (h) { return h.kind; }), his: rec.history.filter(function (h) { return h.by === 'him' || h.his.jobs || h.his.bands; }).length,
      won: rec.history.filter(function (h) { return h.by === 'him'; }).length };
  }

  var API = { make: make, step: step, credit: credit, side: side, jobs: jobs, town: town, status: status, startNow: startNow, facts: facts, holder: holder, _roll: roll };
  if (HASREQ) module.exports = API;
  root.BohemiaCrisisEngine = API;
})(typeof window !== 'undefined' ? window : this);
