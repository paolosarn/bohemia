/* ==========================================================================================================
   THE QUEST LINES: THE RULES  (QUEST LINES ONE, 12/6/26; VAMILY rules 525, 526, 527, 495(b), 512)

   PAOLO 12/6 (rule 526, LOCKED): 'I want all these quests very morbid, the radiant is fun and bubbly enough... now it's about to get
   MORBID REALISTIC.' A quest line is a hand-made chain of steps that TURN, told by people with faces in places on the map
   (9/20: A QUEST IS PEOPLE, PLACES AND THINGS, NEVER A CARD; NOTHING POPS UP; TEXT COMES FROM A MOUTH WITH A PORTRAIT).

   THIS FILE IS THE MACHINE EVERY LINE RUNS ON, AND NOTHING ELSE: no window, no DOM, no storage, no words of its own. The words, the
   people, the places and every number live in records/target/BOHEMIA_QUEST_LINES.json (a modder edits that file). The map's side
   (slices/bohemia_quest_lines_map.js) hands it what the map knows (the clock, the town he is in, the dead he carries, his purse) and
   does what it asks (the face card, the pay, the food, a town's opinion, a post on the phone's feed, the dead handed over).

   HOW A LINE RUNS:
     A LINE      starts by itself when its start holds (never before day 2: the second votes, nothing happens in the first minute).
     THREADS     a line runs several at once (Wendell's asks, the Mob's man, a mother looking for her son); each sits at one BEAT.
     A BEAT      one person in one place saying one thing, with two or three choices. It shows when he is in that place's town and
                 its hours have passed (after_h); if it NEEDS something (the dead he carries, a thing, a flag) and he has not got it,
                 the person says the waiting line once and nothing else.
     A CHOICE    does its effects in order (sell the dead, pay, food, a town's opinion, a flag, a thing, a post now or later, open
                 another thread's beat, close a thread, an outcome, the end, a weekly payment), then moves its thread on (next).
     TIME        the line's own clock is the game's minute (day x 1440 + minute); posts and weekly payments fall due on it.

   INTENTS (what choose() and tick() hand back for the map to do):
     { sell_dead: { n, fresh_h } }   the n freshest carried dead go to the buyer
     { bats: n }                     + paid to him, - he pays
     { food: n }                     nights of food into the wagon
     { mood: { faction, act } }      a town's opinion moves by Battle Brothers' relations act (records/target/bb/relations.json)
     { post: { line, id, who, txt } } a post on the phone's feed

   API: window.BohemiaQuestLines (and module.exports) = { setData, data, line, make, load, tick, here, choose, places, wants, view,
        num, validate }
   ========================================================================================================== */
(function (root) {
  'use strict';
  var DOC = null, BY = {};
  function setData(d) {
    DOC = d && Array.isArray(d.lines) ? d : null; BY = {};
    if (DOC) DOC.lines.forEach(function (L) { if (L && L.id) BY[L.id] = L; });
    return !!DOC;
  }
  function data() { return DOC; }
  function line(id) { return BY[id] || null; }
  function H(h) { return Math.round((+h || 0) * 60); }   /* game hours to game minutes */

  /* a number by its name in the line's table ('pay_body'), a minus in front for what he pays ('-jacket'), or a plain number */
  function num(L, v) {
    if (typeof v === 'number') return v;
    var s = String(v == null ? '' : v), neg = s.charAt(0) === '-'; if (neg) s = s.slice(1);
    var o = L && L.numbers && L.numbers[s], n = o && typeof o === 'object' ? +o.value : +o;
    if (!isFinite(n)) n = +s; if (!isFinite(n)) n = 0;
    return neg ? -n : n;
  }

  /* ---------- THE STATE: one record per campaign (a new game is a new campaign; nothing of the old one) ---------- */
  function make(campaign) { return { v: 1, campaign: campaign == null ? null : String(campaign), lines: {} }; }
  function load(o, campaign) {
    if (!o || o.v !== 1 || typeof o.lines !== 'object' || !o.lines) return make(campaign);
    if (campaign != null && o.campaign != null && String(o.campaign) !== String(campaign)) return make(campaign);
    if (o.campaign == null && campaign != null) o.campaign = String(campaign);
    return o;
  }
  function fresh(now) { return { began: now, threads: {}, flags: {}, things: {}, n: { sold: 0 }, seen: {}, said: {}, waited: {}, posts: [], tithes: [], outcome: null, ended: null, log: [] }; }
  function put(ls, L, beatId, now, afterH) {
    var B = L.beats[beatId]; if (!B) return false;
    var was = ls.threads[B.thread], keep = was && was.at === beatId;   /* staying on the same beat keeps its clock: 'not yet' never buys more time */
    ls.threads[B.thread] = { at: beatId, since: keep ? was.since : now, ready: now + H(afterH != null ? afterH : B.after_h) };
    ls.seen[beatId] = now;
    return true;
  }
  function begin(st, id, now) {
    var L = line(id); if (!L || !L.starts || !L.beats[L.starts.beat]) return null;
    var ls = st.lines[id] = fresh(now); put(ls, L, L.starts.beat, now, 0); return ls;
  }

  /* ---------- WHAT HE HAS: the facts the map hands in ----------
     f = { now, day, town, dead: [ { min } ] (the dead he carries, when each fell), bats } */
  function deadFresh(f, freshH) {
    var lim = H(freshH == null ? 24 : freshH), now = +f.now || 0;
    return (f.dead || []).filter(function (d) { return d && now - (+d.min || 0) < lim; }).length;
  }
  function holds(L, ls, f, c) {
    if (!c) return true;
    if (c.flag && !ls.flags[c.flag]) return false;
    if (c.not_flag && ls.flags[c.not_flag]) return false;
    if (c.thing && !ls.things[c.thing]) return false;
    if (c.not_thing && ls.things[c.not_thing]) return false;
    if (c.sold_at_least != null && (ls.n.sold | 0) < c.sold_at_least) return false;
    if (c.bats != null && (+f.bats || 0) < num(L, c.bats)) return false;
    if (c.dead != null && deadFresh(f, c.fresh_h) < (c.dead | 0)) return false;
    return true;
  }
  /* a choice he cannot afford stands dim (the road card's way); a choice the story has not opened is not there */
  function onlyMoney(c) { return !!c && Object.keys(c).every(function (k) { return k === 'bats'; }); }

  /* ---------- THE CLOCK: lines that start, posts and weekly payments that fall due ---------- */
  function tick(st, f) {
    var out = []; if (!DOC) return out;
    var now = +f.now || 0, day = f.day | 0;
    DOC.lines.forEach(function (L) {
      var ls = st.lines[L.id];
      if (!ls) { var s = L.starts || {}; if (day >= (s.day_at_least == null ? 2 : s.day_at_least)) begin(st, L.id, now); return; }
      ls.posts = ls.posts.filter(function (p) { if (p.due > now) return true; var P = (L.posts || {})[p.id]; if (P) out.push({ post: { line: L.id, id: p.id, who: P.who, txt: P.txt } }); return false; });
      ls.tithes.forEach(function (t) { var k = 0; while (t.next <= now && k < 8) { out.push({ bats: t.bats, why: L.title + ': every week' }); t.next += t.every; k++; } if (t.next <= now) t.next = now + t.every; });
      /* A DEADLINE: a beat with expires_h that he never answered moves on without him to its 'expired' beat (the world does not wait) */
      if (ls.ended == null) Object.keys(ls.threads).forEach(function (th) { var T = ls.threads[th], B = L.beats[T.at];
        if (B && B.expires_h != null && B.expired && L.beats[B.expired] && now >= T.since + H(B.expires_h)) { put(ls, L, B.expired, now, 0); ls.log.push({ beat: T.at, t: 'EXPIRED', at: now }); } });
    });
    return out;
  }

  /* ---------- WHO IS HERE: the people of every line standing in the town he is in, and what each would say ---------- */
  function person(L, id, f) {
    var P = (L.people || {})[id] || { name: String(id || '').toUpperCase(), look: 'faction_homeless' };
    var b = f && f.best || {}, fill = function (s) { return String(s == null ? '' : s).replace('{best_look}', b.look || 'faction_homeless').replace('{best}', b.name || 'YOUR BEST MAN'); };
    return { id: id, name: fill(P.name), look: fill(P.look), from: fill(P.from) };
  }
  function here(st, f) {
    var out = []; if (!DOC || !f || !f.town) return out;
    var now = +f.now || 0, town = String(f.town).toUpperCase();
    DOC.lines.forEach(function (L) {
      var ls = st.lines[L.id]; if (!ls || ls.ended != null) return;
      Object.keys(ls.threads).forEach(function (th) {
        var T = ls.threads[th], B = L.beats[T.at], P = B && (L.places || {})[B.at]; if (!B || !P) return;
        if (String(P.town).toUpperCase() !== town || now < T.ready) return;
        var ready = holds(L, ls, f, B.needs);
        var opts = []; (B.options || []).forEach(function (o, i) {
          if (o.if && !holds(L, ls, f, o.if)) { if (!onlyMoney(o.if)) return; opts.push({ i: i, t: o.t, off: true }); return; }
          opts.push({ i: i, t: o.t, off: false }); });
        out.push({ line: L.id, title: L.title, thread: th, beat: T.at, ready: ready, who: person(L, B.who, f), place: { town: P.town, name: P.name },
          says: ready ? B.says : null, waits: ready ? null : (B.waits || null), waitedOnce: !!ls.waited[T.at + '@' + T.since], options: ready ? opts : [] });
      });
    });
    return out;
  }
  /* the waiting line is said once a beat (the map posts it; a person repeating himself on every visit is a pop-up by another name) */
  function waited(st, lineId, beat) { var ls = st.lines[lineId], T = null; if (!ls) return; Object.keys(ls.threads).forEach(function (k) { if (ls.threads[k].at === beat) T = ls.threads[k]; }); if (T) ls.waited[beat + '@' + T.since] = true; }

  /* ---------- A CHOICE: the effects in order, then the thread moves on ---------- */
  function choose(st, f, lineId, th, i) {
    var L = line(lineId), ls = st.lines[lineId]; if (!L || !ls || ls.ended != null) return { ok: false, why: 'no line' };
    var T = ls.threads[th], B = T && L.beats[T.at], now = +f.now || 0; if (!B) return { ok: false, why: 'no beat' };
    var P = (L.places || {})[B.at];
    if (!P || String(P.town).toUpperCase() !== String(f.town || '').toUpperCase() || now < T.ready) return { ok: false, why: 'not here' };
    if (!holds(L, ls, f, B.needs)) return { ok: false, why: 'not ready' };
    var o = (B.options || [])[i]; if (!o) return { ok: false, why: 'no choice' };
    if (o.if && !holds(L, ls, f, o.if)) return { ok: false, why: 'not open' };
    var out = [], ended = false, closed = {};
    (o.do || []).forEach(function (e) {
      if (ended) return;
      if (e.sell_dead) { var s = e.sell_dead, n = Math.min(deadFresh(f, s.fresh_h), s.max == null ? 99 : s.max | 0);
        if (n > 0) { out.push({ sell_dead: { n: n, fresh_h: s.fresh_h == null ? 24 : s.fresh_h } }); ls.n.sold = (ls.n.sold | 0) + n;
          if (s.bats_each != null) out.push({ bats: n * num(L, s.bats_each), why: L.title });
          if (s.food_each != null) out.push({ food: n * num(L, s.food_each) }); } }
      if (e.bats != null) out.push({ bats: num(L, e.bats), why: L.title });
      if (e.food != null) out.push({ food: num(L, e.food) });
      if (e.mood) out.push({ mood: { faction: String(e.mood.faction), act: String(e.mood.act) } });
      if (e.flag) ls.flags[e.flag] = now;
      if (e.unflag) delete ls.flags[e.unflag];
      if (e.thing) ls.things[e.thing] = now;
      if (e.lose) delete ls.things[e.lose];
      if (e.post) { var pid = e.post.id || e.post, Pp = (L.posts || {})[pid];
        if (Pp && !ls.said[pid]) { ls.said[pid] = now; if (+e.post.after_h > 0) ls.posts.push({ id: pid, due: now + H(e.post.after_h) }); else out.push({ post: { line: L.id, id: pid, who: Pp.who, txt: Pp.txt } }); } }
      if (e.open) { var ob = e.open.beat || e.open; if (!(e.open.once && ls.seen[ob] != null)) put(ls, L, ob, now, e.open.after_h); }
      if (e.close) { delete ls.threads[e.close]; closed[e.close] = 1; }
      if (e.outcome) ls.outcome = e.outcome;
      if (e.tithe) ls.tithes.push({ bats: num(L, e.tithe.bats), every: H(e.tithe.every_h || 168), next: now + H(e.tithe.every_h || 168) });
      if (e.end) { ls.outcome = e.end; ls.ended = now; ls.threads = {}; ended = true; }
    });
    ls.log.push({ beat: T.at, t: o.t, at: now }); if (ls.log.length > 60) ls.log.splice(0, ls.log.length - 60);
    if (!ended && !closed[th]) {
      var nx = o.next, ah = o.after_h;
      if (Array.isArray(nx)) { var hit = null; nx.forEach(function (c) { if (!hit && (!c.if || holds(L, ls, f, c.if))) hit = c; }); nx = hit ? hit.next : null; if (hit && hit.after_h != null) ah = hit.after_h; }
      if (nx && L.beats[nx]) put(ls, L, nx, now, ah);
    }
    return { ok: true, intents: out, reply: o.reply || null, who: person(L, B.who, f), ended: ended, outcome: ls.outcome };
  }

  /* ---------- THE MAP: where each line's people are waiting for him (one mark a town) ---------- */
  function places(st, f) {
    var out = [], seen = {}, now = +(f && f.now) || 0; if (!DOC) return out;
    DOC.lines.forEach(function (L) {
      var ls = st.lines[L.id]; if (!ls || ls.ended != null) return;
      Object.keys(ls.threads).forEach(function (th) {
        var T = ls.threads[th], B = L.beats[T.at], P = B && (L.places || {})[B.at]; if (!B || !P || now < T.ready) return;
        var k = String(P.town).toUpperCase(); if (seen[k]) return; seen[k] = 1;
        out.push({ line: L.id, thread: th, beat: T.at, town: P.town, name: String(B.mark || person(L, B.who, f).name).toUpperCase(), place: P.name });
      });
    });
    return out;
  }
  /* does any open line want a kind of thing brought ('dead': a buyer waits, so the company carries its dead home) */
  function wants(st, what) {
    if (!DOC || what !== 'dead') return false;
    return DOC.lines.some(function (L) { var ls = st.lines[L.id]; if (!ls || ls.ended != null) return false;
      return Object.keys(ls.threads).some(function (th) { var B = L.beats[ls.threads[th].at]; return !!(B && B.needs && B.needs.dead); }); });
  }
  /* what the phone and a checker read: each line, where its threads sit, what it came to */
  function view(st, f) {
    var now = +(f && f.now) || 0; if (!DOC) return [];
    return DOC.lines.map(function (L) {
      var ls = st.lines[L.id];
      if (!ls) return { id: L.id, title: L.title, begun: false };
      return { id: L.id, title: L.title, begun: true, ended: ls.ended != null, outcome: ls.outcome, said: ls.outcome && L.outcomes && L.outcomes[ls.outcome] ? L.outcomes[ls.outcome].title : null,
        sold: ls.n.sold | 0, things: Object.keys(ls.things), flags: Object.keys(ls.flags), tithes: ls.tithes.length,
        threads: Object.keys(ls.threads).map(function (th) { var T = ls.threads[th], B = L.beats[T.at] || {}, P = (L.places || {})[B.at] || {};
          return { thread: th, beat: T.at, who: person(L, B.who, f).name, town: P.town || null, inH: Math.max(0, Math.ceil((T.ready - now) / 60)) }; }) };
    });
  }

  /* ---------- THE CHECK A LINE MUST PASS (the gate runs it on the real file; a modder's line gets the same) ---------- */
  function validate(doc) {
    var bad = [], d = doc || DOC; if (!d || !Array.isArray(d.lines)) return ['no lines'];
    var EFF = ['sell_dead', 'bats', 'food', 'mood', 'flag', 'unflag', 'thing', 'lose', 'post', 'open', 'close', 'outcome', 'end', 'tithe'];
    d.lines.forEach(function (L) {
      var id = L.id || '?', B = L.beats || {}, P = L.places || {}, W = L.people || {}, threads = {};
      if (!L.starts || !B[L.starts.beat]) bad.push(id + ': no start beat');
      Object.keys(B).forEach(function (k) { var b = B[k]; threads[b.thread] = 1;
        if (!b.thread) bad.push(id + '.' + k + ': no thread');
        if (!W[b.who]) bad.push(id + '.' + k + ': nobody called ' + b.who);
        if (!P[b.at]) bad.push(id + '.' + k + ': no place ' + b.at);
        if (!b.says) bad.push(id + '.' + k + ': says nothing');
        if (b.needs && !b.waits) bad.push(id + '.' + k + ': needs something and has no waiting line');
        if (b.expires_h != null && !(b.expired && B[b.expired] && B[b.expired].thread === b.thread)) bad.push(id + '.' + k + ': a deadline with nowhere to go in its own thread');
        var n = (b.options || []).length; if (n < 2 || n > 3) bad.push(id + '.' + k + ': ' + n + ' choices (two or three)');
        (b.options || []).forEach(function (o, i) {
          var tag = id + '.' + k + '[' + i + ']', D = o.do || [], moves = !!o.next || D.some(function (e) { return e.end || e.close === b.thread; });
          if (!o.t) bad.push(tag + ': no words');
          if (!moves) bad.push(tag + ': the thread never moves (no next, no close of its own thread, no end)');
          (Array.isArray(o.next) ? o.next.map(function (c) { return c.next; }) : (o.next ? [o.next] : [])).forEach(function (nx) { if (!B[nx]) bad.push(tag + ': next to nowhere ' + nx); else if (B[nx].thread !== b.thread) bad.push(tag + ': next leaves the thread (' + nx + '); open it instead'); });
          D.forEach(function (e) { var ks = Object.keys(e); if (ks.length !== 1 || EFF.indexOf(ks[0]) < 0) bad.push(tag + ': an effect the engine does not know ' + JSON.stringify(e));
            if (e.open && !B[e.open.beat || e.open]) bad.push(tag + ': opens nowhere ' + JSON.stringify(e.open));
            if (e.post && !(L.posts || {})[e.post.id || e.post]) bad.push(tag + ': no post ' + JSON.stringify(e.post));
            if ((e.end || e.outcome) && !(L.outcomes || {})[e.end || e.outcome]) bad.push(tag + ': no outcome ' + (e.end || e.outcome));
            if (e.mood && !(e.mood.faction && e.mood.act)) bad.push(tag + ': a mood with no town or act');
            ['bats', 'food'].forEach(function (q) { if (e[q] != null && typeof e[q] === 'string' && !(L.numbers || {})[e[q].replace(/^-/, '')]) bad.push(tag + ': no number ' + e[q]); });
            if (e.sell_dead) ['bats_each', 'food_each'].forEach(function (q) { var v = e.sell_dead[q]; if (typeof v === 'string' && !(L.numbers || {})[v]) bad.push(tag + ': no number ' + v); }); });
        });
      });
      Object.keys(L.numbers || {}).forEach(function (k) { var o = L.numbers[k]; if (!o || !isFinite(+o.value) || !o.why) bad.push(id + ': the number ' + k + ' has no value or no why'); });
    });
    return bad;
  }

  var API = { setData: setData, data: data, line: line, make: make, load: load, begin: begin, tick: tick, here: here, waited: waited, choose: choose,
              places: places, wants: wants, view: view, num: num, validate: validate };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaQuestLines = API;
})(typeof window !== 'undefined' ? window : this);
