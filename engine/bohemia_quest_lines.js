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
     A DEADLINE  a beat with expires_h moves on without him to its 'expired' beat (the world does not wait); staying on a beat
                 ('not yet') keeps its clock.
     CASTING     a line with 'cast' rides the leaders' web (rule 527(f), FACTIONS TWO's engine/bohemia_leaders.js): its roles are towns
                 cast from the newest act the line names (TWELVE HANDS: a debt of bodies, the creditor and the debtor), else its
                 fallback towns by a day; its words say {role}, and a person who is a role's leader speaks with that leader's name
                 and face (the same face the town gives him).

   INTENTS (what choose() and tick() hand back for the map to do):
     { sell_dead: { n, fresh_h, pay, times, links } }   the n freshest sacks of the dead he carries (the mystery meat in his stash) go
                                     to the buyer; pay 'stew' asks the economy what the town's stew pot pays them, times 'times', as links
     { bats: n }                     + paid to him, - he pays
     { food: n }                     nights of food into the wagon
     { mood: { faction, act } }      a town's opinion moves by Battle Brothers' relations act (records/target/bb/relations.json)
     { post: { line, id, who, txt } } a post on the phone's feed
     { perk_point: { line, beat, to } } one perk point for the MAIN CHARACTER (PERKS TEN 12/10, VAMILY rule 601(c), Paolo 12/9: 'the main
                                     character, they can get one perk point through a main quest'): the map hands it to the roster's one door
                                     (engine/bohemia_roster.js grantPoint: him only, once a source, never past rules.json main_quest_perk_points);
                                     the line's effect is { "perk_point": "you" }, said by the face whose beat carries it, never a pop-up

     A MAIN QUEST (QUEST LINES TWO 12/6, VAMILY rule 555, Paolo: 'these are like main quests. These are not Radiant quests'; rule 51,
                 one main quest at a time, two radiant contracts): a line marked main begins only when no other main line is running,
                 in the file's order. It is TRACKED: every beat says its next STEP in one plain line, every choice that moves adds one
                 plain sentence to the STORY SO FAR (a line's opening is the first), a deadline he missed writes its own sentence, and
                 tracker() answers the phone: the title, the story so far, the next steps with each person's name, face and town, the
                 people met, and the ending. A line whose threads are all closed and that nothing ended ends on its quiet_end.

   API: window.BohemiaQuestLines (and module.exports) = { setData, data, line, make, load, begin, tick, here, waited, choose, places,
        view, tracker, num, validate }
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
  function fresh(now) { return { began: now, threads: {}, flags: {}, things: {}, n: { sold: 0 }, seen: {}, said: {}, waited: {}, posts: [], tithes: [], outcome: null, ended: null, log: [], story: [], met: {} }; }
  /* the story so far: one plain sentence a thing he did (a main quest's log, rule 555(c)) */
  function tell(ls, t, now) { if (!t) return; if (!Array.isArray(ls.story)) ls.story = []; ls.story.push({ t: String(t), at: now }); if (ls.story.length > 40) ls.story.splice(0, ls.story.length - 40); }
  /* a main line is running: begun and not ended (one main quest at a time) */
  function mainRunning(st) { var r = null; if (DOC) DOC.lines.forEach(function (L) { var ls = st.lines[L.id]; if (!r && L.main && ls && ls.ended == null) r = L.id; }); return r; }
  function put(ls, L, beatId, now, afterH) {
    var B = L.beats[beatId]; if (!B) return false;
    var was = ls.threads[B.thread], keep = was && was.at === beatId;   /* staying on the same beat keeps its clock: 'not yet' never buys more time */
    ls.threads[B.thread] = { at: beatId, since: keep ? was.since : now, ready: now + H(afterH != null ? afterH : B.after_h) };
    ls.seen[beatId] = now;
    return true;
  }
  function begin(st, id, now, cast) {
    var L = line(id); if (!L || !L.starts || !L.beats[L.starts.beat]) return null;
    var ls = st.lines[id] = fresh(now); if (L.cast) ls.cast = cast || {}; put(ls, L, L.starts.beat, now, 0); tell(ls, L.opening, now); return ls;
  }

  /* ---------- WHAT HE HAS: the facts the map hands in ----------
     f = { now, day, town, dead: [ { min } ] (the dead he carries, the mystery meat's sacks, when each was taken), bats } */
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

  /* ---------- CASTING (rule 527(f): a line that rides the leaders' web) ----------
     A line with 'cast' names roles that are towns (creditor, debtor); its places, people, words, posts and moods say {role}. The roles come
     from an act of FACTIONS TWO's web the map hands in (f.acts: [ { id, a, b, day } ], engine/bohemia_leaders.js), the newest inside
     within_days of the act the line names; with none by fallback_day, the line's own fallback towns. f.towns keeps a cast to towns that
     are in this valley; f.leaders gives a town's leader his name and face (FACTIONS TWO's, the same face that town gives him). */
  function castFor(L, f) {
    var C = L.cast; if (!C) return {};
    var day = f.day | 0, have = Array.isArray(f.towns) ? f.towns : null, ok = function (t) { return !!t && (!have || have.indexOf(t) >= 0); };
    var A = (f.acts || []).filter(function (a) { return a && C.from_act && a.id === C.from_act.id && day - (a.day | 0) <= (C.within_days == null ? 10 : C.within_days) && a.a !== a.b; });
    for (var i = A.length - 1; i >= 0; i--) { var c = {}, good = true;
      Object.keys(C.from_act.roles).forEach(function (r) { c[r] = A[i][C.from_act.roles[r]]; if (!ok(c[r])) good = false; });
      if (good) { c._act = A[i].day | 0; return c; } }
    if (day >= (C.fallback_day == null ? 8 : C.fallback_day) && C.fallback && Object.keys(C.fallback).every(function (r) { return ok(C.fallback[r]); })) return Object.assign({ _act: null }, C.fallback);
    return null;
  }
  /* the words a line fills: {best} and {best_look} (his best man), and for each cast role: {debtor} 'the Blues', {Debtor} 'The Blues',
     {debtor_name} 'Blues', {debtor_low} 'blues', {DEBTOR} 'BLUES', {debtor_leader} and {DEBTOR_LEADER} the leader's name */
  function ctxOf(ls, f) {
    var c = {}, b = (f && f.best) || {}, cast = (ls && ls.cast) || {};
    c.best = b.name || 'YOUR BEST MAN'; c.best_look = b.look || 'faction_homeless';
    Object.keys(cast).forEach(function (r) { if (r.charAt(0) === '_' || cast[r] == null) return; var t = String(cast[r]), Ld = f && f.leaders && f.leaders[t];
      c[r] = 'the ' + t; c[r.charAt(0).toUpperCase() + r.slice(1)] = 'The ' + t; c[r + '_name'] = t; c[r + '_low'] = t.toLowerCase(); c[r.toUpperCase()] = t.toUpperCase();
      var ln = Ld && Ld.name ? String(Ld.name) : 'the boss of the ' + t; c[r + '_leader'] = ln; c[r.toUpperCase() + '_LEADER'] = ln.toUpperCase(); });
    return c;
  }
  function fill(s, c) { return s == null ? s : String(s).replace(/\{([A-Za-z_]+)\}/g, function (m, k) { return c[k] != null ? c[k] : m; }); }
  function townOf(ls, t) { t = String(t == null ? '' : t); var m = /^\{([a-z_]+)\}$/.exec(t); return m ? String(((ls && ls.cast) || {})[m[1]] || '') : t; }

  /* ---------- THE CLOCK: lines that start, posts and weekly payments that fall due ---------- */
  function tick(st, f) {
    var out = []; if (!DOC) return out;
    var now = +f.now || 0, day = f.day | 0;
    DOC.lines.forEach(function (L) {
      var ls = st.lines[L.id];
      if (!ls) { var s = L.starts || {}; if (L.main && mainRunning(st)) return;   /* one main quest at a time: the next waits for this one to end */
        if (day >= (s.day_at_least == null ? 2 : s.day_at_least)) { var cs = castFor(L, f); if (cs) begin(st, L.id, now, cs); } return; }
      var cx = ctxOf(ls, f);
      ls.posts = ls.posts.filter(function (p) { if (p.due > now) return true; var P = (L.posts || {})[p.id]; if (P) out.push({ post: { line: L.id, id: p.id, who: fill(P.who, cx), txt: fill(P.txt, cx) } }); return false; });
      ls.tithes.forEach(function (t) { var k = 0; while (t.next <= now && k < 8) { out.push({ bats: t.bats, why: L.title + ': every week' }); t.next += t.every; k++; } if (t.next <= now) t.next = now + t.every; });
      /* A DEADLINE: a beat with expires_h that he never answered moves on without him to its 'expired' beat (the world does not wait) */
      if (ls.ended == null) Object.keys(ls.threads).forEach(function (th) { var T = ls.threads[th], B = L.beats[T.at];
        if (B && B.expires_h != null && B.expired && L.beats[B.expired] && now >= T.since + H(B.expires_h)) { put(ls, L, B.expired, now, 0); ls.log.push({ beat: T.at, t: 'EXPIRED', at: now }); tell(ls, fill(B.missed, ctxOf(ls, f)), now); } });
    });
    return out;
  }

  /* ---------- WHO IS HERE: the people of every line standing in the town he is in, and what each would say ---------- */
  function person(L, id, f, ls) {
    var P = (L.people || {})[id] || { name: String(id || '').toUpperCase(), look: 'faction_homeless' }, c = ctxOf(ls, f);
    var o = { id: id, name: fill(P.name, c), look: fill(P.look, c), from: fill(P.from, c) };
    if (P.leader) { var t = ((ls && ls.cast) || {})[P.leader], Ld = t && f && f.leaders && f.leaders[t];   /* the town's own leader, his name and face */
      if (Ld && Ld.name) { o.name = String(Ld.name).toUpperCase(); if (Ld.look) o.look = Ld.look; } }
    return o;
  }
  function here(st, f) {
    var out = []; if (!DOC || !f || !f.town) return out;
    var now = +f.now || 0, town = String(f.town).toUpperCase();
    DOC.lines.forEach(function (L) {
      var ls = st.lines[L.id]; if (!ls || ls.ended != null) return;
      Object.keys(ls.threads).forEach(function (th) {
        var T = ls.threads[th], B = L.beats[T.at], P = B && (L.places || {})[B.at]; if (!B || !P) return;
        var tw = townOf(ls, P.town), cx = ctxOf(ls, f);
        if (tw.toUpperCase() !== town || now < T.ready) return;
        var ready = holds(L, ls, f, B.needs);
        var opts = []; (B.options || []).forEach(function (o, i) {
          if (o.if && !holds(L, ls, f, o.if)) { if (!onlyMoney(o.if)) return; opts.push({ i: i, t: fill(o.t, cx), off: true }); return; }
          opts.push({ i: i, t: fill(o.t, cx), off: false }); });
        out.push({ line: L.id, title: L.title, thread: th, beat: T.at, ready: ready, who: person(L, B.who, f, ls), place: { town: tw, name: fill(P.name, cx) },
          says: ready ? fill(B.says, cx) : null, waits: ready ? null : fill(B.waits || null, cx), waitedOnce: !!ls.waited[T.at + '@' + T.since], options: ready ? opts : [] });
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
    if (!P || townOf(ls, P.town).toUpperCase() !== String(f.town || '').toUpperCase() || now < T.ready) return { ok: false, why: 'not here' };
    var cx = ctxOf(ls, f);
    if (!holds(L, ls, f, B.needs)) return { ok: false, why: 'not ready' };
    var o = (B.options || [])[i]; if (!o) return { ok: false, why: 'no choice' };
    if (o.if && !holds(L, ls, f, o.if)) return { ok: false, why: 'not open' };
    var out = [], ended = false, closed = {};
    (o.do || []).forEach(function (e) {
      if (ended) return;
      if (e.sell_dead) { var s = e.sell_dead, n = Math.min(deadFresh(f, s.fresh_h), s.max == null ? 99 : s.max | 0);
        /* pay: 'stew' is the economy's own price for the sacks (the map asks it: engine/bohemia_stall_prices.js meatPays, what the town's
           stew pot pays a sack), times that, in batteries or as links at so many nights a battery: never a second price typed here */
        if (n > 0) { out.push({ sell_dead: { n: n, fresh_h: s.fresh_h == null ? 24 : s.fresh_h, pay: s.pay || null, times: s.times != null ? num(L, s.times) : 1, links: s.links != null ? num(L, s.links) : null } }); ls.n.sold = (ls.n.sold | 0) + n;
          if (s.bats_each != null) out.push({ bats: n * num(L, s.bats_each), why: L.title });
          if (s.food_each != null) out.push({ food: n * num(L, s.food_each) }); } }
      if (e.bats != null) out.push({ bats: num(L, e.bats), why: L.title });
      if (e.food != null) out.push({ food: num(L, e.food) });
      if (e.mood) out.push({ mood: { faction: townOf(ls, e.mood.faction), act: String(e.mood.act) } });
      if (e.flag) ls.flags[e.flag] = now;
      if (e.unflag) delete ls.flags[e.unflag];
      if (e.thing) ls.things[e.thing] = now;
      if (e.lose) delete ls.things[e.lose];
      if (e.post) { var pid = e.post.id || e.post, Pp = (L.posts || {})[pid];
        if (Pp && !ls.said[pid]) { ls.said[pid] = now; if (+e.post.after_h > 0) ls.posts.push({ id: pid, due: now + H(e.post.after_h) }); else out.push({ post: { line: L.id, id: pid, who: fill(Pp.who, cx), txt: fill(Pp.txt, cx) } }); } }
      if (e.open) { var ob = e.open.beat || e.open; if (!(e.open.once && ls.seen[ob] != null)) put(ls, L, ob, now, e.open.after_h); }
      if (e.close) { delete ls.threads[e.close]; closed[e.close] = 1; }
      if (e.outcome) ls.outcome = e.outcome;
      if (e.perk_point) out.push({ perk_point: { line: L.id, beat: T.at, to: String(e.perk_point) } });   /* PERKS TEN: the source is the line's beat, so the same beat never gives twice */
      if (e.tithe) ls.tithes.push({ bats: num(L, e.tithe.bats), every: H(e.tithe.every_h || 168), next: now + H(e.tithe.every_h || 168) });
      if (e.end) { ls.outcome = e.end; ls.ended = now; ls.threads = {}; ended = true; }
    });
    ls.log.push({ beat: T.at, t: o.t, at: now }); if (ls.log.length > 60) ls.log.splice(0, ls.log.length - 60);
    if (!ls.met) ls.met = {}; ls.met[B.who] = now;
    tell(ls, fill(o.story, cx), now);
    if (!ended && !closed[th]) {
      var nx = o.next, ah = o.after_h;
      if (Array.isArray(nx)) { var hit = null; nx.forEach(function (c) { if (!hit && (!c.if || holds(L, ls, f, c.if))) hit = c; }); nx = hit ? hit.next : null; if (hit && hit.after_h != null) ah = hit.after_h; }
      if (nx && L.beats[nx]) put(ls, L, nx, now, ah);
    }
    /* every thread closed and nothing ended it: the line ends on its quiet end (what he last chose, or the line's own) */
    if (!ended && !Object.keys(ls.threads).length && L.quiet_end) { ls.outcome = ls.outcome || L.quiet_end; ls.ended = now; ls.threads = {}; ended = true; }
    return { ok: true, intents: out, reply: o.reply ? fill(o.reply, cx) : null, who: person(L, B.who, f, ls), ended: ended, outcome: ls.outcome };
  }

  /* ---------- THE MAP: where each line's people are waiting for him (one mark a town) ---------- */
  function places(st, f) {
    var out = [], seen = {}, now = +(f && f.now) || 0; if (!DOC) return out;
    DOC.lines.forEach(function (L) {
      var ls = st.lines[L.id]; if (!ls || ls.ended != null) return;
      Object.keys(ls.threads).forEach(function (th) {
        var T = ls.threads[th], B = L.beats[T.at], P = B && (L.places || {})[B.at]; if (!B || !P || now < T.ready) return;
        var tw = townOf(ls, P.town), cx = ctxOf(ls, f), k = tw.toUpperCase(); if (!k || seen[k]) return; seen[k] = 1;
        out.push({ line: L.id, thread: th, beat: T.at, town: tw, name: String(fill(B.mark, cx) || person(L, B.who, f, ls).name).toUpperCase(), place: fill(P.name, cx) });
      });
    });
    return out;
  }
  /* what the phone and a checker read: each line, where its threads sit, what it came to */
  function view(st, f) {
    var now = +(f && f.now) || 0; if (!DOC) return [];
    return DOC.lines.map(function (L) {
      var ls = st.lines[L.id];
      if (!ls) return { id: L.id, title: L.title, begun: false };
      return { id: L.id, title: L.title, begun: true, ended: ls.ended != null, outcome: ls.outcome, said: ls.outcome && L.outcomes && L.outcomes[ls.outcome] ? fill(L.outcomes[ls.outcome].title, ctxOf(ls, f)) : null, cast: ls.cast || null,
        sold: ls.n.sold | 0, things: Object.keys(ls.things), flags: Object.keys(ls.flags), tithes: ls.tithes.length,
        threads: Object.keys(ls.threads).map(function (th) { var T = ls.threads[th], B = L.beats[T.at] || {}, P = (L.places || {})[B.at] || {};
          return { thread: th, beat: T.at, who: person(L, B.who, f, ls).name, town: townOf(ls, P.town) || null, inH: Math.max(0, Math.ceil((T.ready - now) / 60)) }; }) };
    });
  }

  /* ---------- THE MAIN QUEST, TRACKED (rule 555(c)): what the phone's slot and its page show ----------
     The main line running, else the last main line that ended (its ending stays on the phone until the next begins). steps: one plain
     line a thread that is waiting on him, with who waits, where, and in how many hours; story: the story so far; people: everybody he
     has spoken with in it, with their faces (looks; the map turns a look into a picture) */
  function tracker(st, f) {
    if (!DOC || !st) return null;
    var pick = null, last = null;
    DOC.lines.forEach(function (L) { var ls = st.lines[L.id]; if (!L.main || !ls) return;
      if (ls.ended == null) { if (!pick) pick = L; } else if (!last || ls.ended > st.lines[last.id].ended) last = L; });
    var L = pick || last; if (!L) return null;
    var ls = st.lines[L.id], now = +(f && f.now) || 0, cx = ctxOf(ls, f);
    var steps = Object.keys(ls.threads).map(function (th) { var T = ls.threads[th], B = L.beats[T.at] || {}, P = (L.places || {})[B.at] || {};
      return { thread: th, beat: T.at, text: fill(B.step || '', cx), who: person(L, B.who, f, ls), town: townOf(ls, P.town) || null, place: fill(P.name || '', cx), inH: Math.max(0, Math.ceil((T.ready - now) / 60)) }; })
      .sort(function (a, b) { return a.inH - b.inH; });
    var people = Object.keys(ls.met || {}).sort(function (a, b) { return ls.met[a] - ls.met[b]; }).map(function (id) { return person(L, id, f, ls); });
    return { id: L.id, title: L.title, ended: ls.ended != null, outcome: ls.outcome, said: ls.ended != null && ls.outcome && L.outcomes && L.outcomes[ls.outcome] ? fill(L.outcomes[ls.outcome].title, cx) : null,
             story: (ls.story || []).map(function (x) { return x.t; }), steps: ls.ended != null ? [] : steps, people: people };
  }

  /* ---------- THE CHECK A LINE MUST PASS (the gate runs it on the real file; a modder's line gets the same) ---------- */
  function validate(doc) {
    var bad = [], d = doc || DOC; if (!d || !Array.isArray(d.lines)) return ['no lines'];
    var EFF = ['sell_dead', 'bats', 'food', 'mood', 'flag', 'unflag', 'thing', 'lose', 'post', 'open', 'close', 'outcome', 'end', 'tithe', 'perk_point'];
    d.lines.forEach(function (L) {
      var id = L.id || '?', B = L.beats || {}, P = L.places || {}, W = L.people || {}, threads = {};
      if (!L.starts || !B[L.starts.beat]) bad.push(id + ': no start beat');
      /* a main quest is tracked (rule 555(c)): an opening, a quiet end, a step on every beat, a story on every choice that moves on */
      if (L.main) {
        if (!L.opening) bad.push(id + ': a main quest with no opening sentence');
        if (!L.quiet_end || !(L.outcomes || {})[L.quiet_end]) bad.push(id + ': a main quest with no quiet end');
        Object.keys(B).forEach(function (k) { var b = B[k]; if (!b.step) bad.push(id + '.' + k + ': a main quest step with no step line');
          if (b.expires_h != null && !b.missed) bad.push(id + '.' + k + ': a deadline with no missed sentence');
          (b.options || []).forEach(function (o, i) { if (o.next !== k && !o.story) bad.push(id + '.' + k + '[' + i + ']: a choice that moves on with no story sentence'); }); });
      }
      var roles = (L.cast && L.cast.roles) || [], role = function (t) { var m = /^\{([a-z_]+)\}$/.exec(String(t || '')); return m ? m[1] : null; };
      if (L.cast && !(L.cast.from_act && L.cast.from_act.id && L.cast.fallback && roles.every(function (r) { return L.cast.from_act.roles[r] && L.cast.fallback[r]; }))) bad.push(id + ': a cast with no act or no fallback for every role');
      Object.keys(P).forEach(function (k) { var r = role(P[k].town); if (r && roles.indexOf(r) < 0) bad.push(id + ': the place ' + k + ' is in a role nobody casts (' + r + ')'); });
      Object.keys(W).forEach(function (k) { if (W[k].leader && roles.indexOf(W[k].leader) < 0) bad.push(id + ': ' + k + ' leads a role nobody casts (' + W[k].leader + ')'); });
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
            if (e.perk_point != null && e.perk_point !== 'you') bad.push(tag + ': a perk point goes to the main character only ("you"), not ' + JSON.stringify(e.perk_point));
            if (e.perk_point != null && !L.main) bad.push(tag + ': a perk point from a line that is not a main quest (rule 601(c))');
            if (e.perk_point != null && !o.reply) bad.push(tag + ': a perk point with nobody saying it (a face says it, rule 9/20)');
            ['bats', 'food'].forEach(function (q) { if (e[q] != null && typeof e[q] === 'string' && !(L.numbers || {})[e[q].replace(/^-/, '')]) bad.push(tag + ': no number ' + e[q]); });
            if (e.sell_dead) { ['bats_each', 'food_each', 'times', 'links'].forEach(function (q) { var v = e.sell_dead[q]; if (typeof v === 'string' && !(L.numbers || {})[v]) bad.push(tag + ': no number ' + v); });
              if (!(e.sell_dead.pay === 'stew' || e.sell_dead.bats_each != null || e.sell_dead.food_each != null)) bad.push(tag + ': a sale that says no price'); } });
        });
      });
      Object.keys(L.numbers || {}).forEach(function (k) { var o = L.numbers[k]; if (!o || !isFinite(+o.value) || !o.why) bad.push(id + ': the number ' + k + ' has no value or no why'); });
    });
    return bad;
  }

  var API = { setData: setData, data: data, line: line, make: make, load: load, begin: begin, tick: tick, here: here, waited: waited, choose: choose,
              places: places, view: view, tracker: tracker, num: num, validate: validate };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaQuestLines = API;
})(typeof window !== 'undefined' ? window : this);
