/* BOHEMIA -- EVERY SONG IN TURN (SOUNDS THREE, 11/27/26, rule 488(c)).

   PAOLO 11/27: 'I keep hearing the same songs. I thought we had lots of songs.' Rule 488(c): the rotation plays them all,
   no song twice in a row, the least-played next.

   MEASURED BEFORE (the alpha's own CITYMUS.pick called in the page, 400 hours of 25 picks, a song every 144 s: its 128 s
   pass and the street's 16 s rest): of 13 songs an hour played 11.5 different ones and 13.5 repeats; the first repeat
   came a median 12 minutes in (7.2 at the tenth percentile); a song could come back after 4.8 minutes. The pick drew at
   random every time (canon 8x, unjudged 4x) and remembered only the song playing now.

   NOW, in the shell (the alpha and the demo), over the music already there; it adds no song and no note:
   - SONGTURN.choose(candidates) is the one choice: never the song playing now (unless it is the only one), a song he took
     out in the MUSIC tab (its verdict 0) only when nothing else is left, then THE LEAST PLAYED THIS SESSION, and among
     those the one he heard longest ago (across sessions, kept in this browser), a tie drawn at random. So every song in a
     pool plays once before any plays twice, and a new session starts with what the last one did not reach.
   - It is asked by the street's pick (CITYMUS.pick, whose first line calls it: the street, the song after a battle, the
     part of town, the song queued a phrase early so its recording is in), the opening's (MENUMUS.pick), the fence's
     (SONGFENCE.pick: a song outside his set swapped for one inside it), and the faction song's hand-off to a fight
     (PARTOFTOWN.fightSong, its own pool: songs with a live engine, the ones held ready first).
   - A song's turns this session are the more of its plays and its choices, so picks made while the music is off still
     go round the pool.
   - PLAYED is what the transport actually started: MUS.cur read every 250 ms while the music plays, counted once each
     time it changes. A choice that never sounded is not a play.
   - Kept in localStorage ('bohemia.songs.in.turn.v1', every read and write in a try: a private window plays the same
     turns, it only forgets them at the end of the session).

   LOVED SONGS PLAY MORE (SOUNDS SIX 12/6, rule 532(b)): a song he gave a heart on the phone (engine/bohemia_now_playing.js,
     BOH_NOW_PLAYING.turnsOf) is owed loved_turns shares of the turns (records/target/bb/songs.json, 2), so in a pool it comes
     round that many times for every once of the rest, spread through the round, still never twice in a row.
   THE PLAY LOG (rule 532(b), 'the SOUNDS lane finds which it was from the play log'): MEASURED 12/6, none was kept: 'last' held
     an order with no clock, so the song that played at a time he named could not be found. Now every song started is written
     with the clock and the screen it played on (SONGTURN.heard, 'bohemia.songs.heard.v1', the last 300 on this phone):
     SONGTURN.heardAt(ms) is the song that was playing at that moment.

   window.SONGTURN: { choose, session, last, order (the songs started, in order), heard, heardAt, state() } for the gate.
   The patch: tools/bohemia_sounds_every_song_in_turn_patch.py (inlines this file byte for byte, and the hook line in the
   two picks). The gate: gates/every_song_in_turn_gate.js. */
(function (root) {
  'use strict';
  var KEY = 'bohemia.songs.in.turn.v1', HEARD = 'bohemia.songs.heard.v1', HEARD_MAX = 300;
  var TICK = 250;

  function install(W) {
    if (W.SONGTURN) return W.SONGTURN;
    var T = W.SONGTURN = { session: {}, chosen: {}, at: {}, last: {}, seq: 0, order: [], choices: 0, started: 0, errs: [] };
    /* the page's own globals: MUS and MLOOPS are top-level consts, not window's properties */
    var GET = {};
    function G(n) {
      if (W[n] !== undefined) return W[n];
      try { if (!GET[n]) GET[n] = W.Function('return typeof ' + n + " !== 'undefined' ? " + n + ' : undefined;'); return GET[n](); } catch (e) { return undefined; }
    }
    function nameOf(fi) { try { var f = G('MUS').lib()[fi]; return f ? f.n : null; } catch (e) { return null; } }
    function keyOf(c) { var n = c ? nameOf(c.fi) : null; return n ? n + ((c.slot || 1) === 2 ? ' (SONG 2)' : '') : null; }
    T.keyOf = keyOf;
    try { var j = JSON.parse(W.localStorage.getItem(KEY) || 'null'); if (j && j.last && typeof j.last === 'object') { T.last = j.last; T.seq = j.seq | 0; } } catch (e) {}
    function save() { try { W.localStorage.setItem(KEY, JSON.stringify({ seq: T.seq, last: T.last })); } catch (e) {} }
    T.heard = []; try { var h = JSON.parse(W.localStorage.getItem(HEARD) || '[]'); if (Array.isArray(h)) T.heard = h.slice(-HEARD_MAX); } catch (e) {}
    T.heardAt = function (ms) { var got = null; for (var i = 0; i < T.heard.length; i++) { if (T.heard[i].t <= ms) got = T.heard[i]; else break; } return got; };
    /* a loved song's turn counts as a share of one (BOH_NOW_PLAYING, rule 532(b)) */
    function turnsOf(k) { try { var N = W.BOH_NOW_PLAYING; return N && N.turnsOf ? N.turnsOf(k) : 1; } catch (e) { return 1; } }

    T.choose = function (cs) {
      if (!cs || !cs.length) return null;
      if (cs.length === 1) return cs[0];
      var M = G('MUS'), cur = M ? M.cur : null, curSlot = M ? (M.curSlot || 1) : 1;
      var pool = cs.filter(function (c) { return !(c.fi === cur && (c.slot || 1) === curSlot); });
      if (!pool.length) pool = cs.slice();
      var V = M && M.V;
      var kept = pool.filter(function (c) { var n = nameOf(c.fi); return !(V && n && V[n + '#' + (c.slot || 1)] === 0); });
      if (kept.length) pool = kept;
      /* the order: WHEN EACH SONG IS DUE. A song chosen this session is due one round after it was chosen (a round is the pool's
         turns: the sum of its weights), a loved song (weight loved_turns) that many times sooner; a song not yet chosen this
         session is due now, in the order heard longest ago (across sessions). With every weight 1 that is exactly the old order
         (every song once before any twice, the least played first, then heard longest ago); a loved song comes back half a
         round after it played, so its turns are spread through the round (SOUNDS SIX 12/6, measured: counted as half a turn,
         or as a share, its two plays bunched at the round's seam, two songs apart, then thirty without) */
      var W = 0, fresh = [], row = pool.map(function (c) {
        var k = keyOf(c), w = turnsOf(k); W += w;
        var r = { c: c, k: k, w: w, l: T.last[k] == null ? -1 : T.last[k], at: T.at[k], z: Math.random() };
        if (r.at == null) fresh.push(r); return r;
      });
      fresh.sort(function (x, y) { return x.l - y.l || x.z - y.z; });
      fresh.forEach(function (r, i) { r.due = T.choices + i; });
      row.forEach(function (r) { if (r.at != null) r.due = r.at + W / r.w; });
      var best = null;
      row.forEach(function (r) { if (!best || r.due < best.due - 1e-9 || (r.due < best.due + 1e-9 && (r.l < best.l || (r.l === best.l && r.z < best.z)))) best = r; });
      var ties = [best.c];
      T.choices++;
      var got = ties[(Math.random() * ties.length) | 0], gk = keyOf(got); if (gk) { T.chosen[gk] = (T.chosen[gk] || 0) + 1; T.at[gk] = T.choices; }
      return got;
    };

    /* PLAYED: what the transport started */
    var seen = null;
    T.tick = function () {
      try {
        var M = G('MUS'); if (!M || !M.playing) return;
        var c = { fi: M.cur, slot: M.curSlot || 1 }, k = keyOf(c); if (!k) return;
        var id = c.fi + ':' + c.slot; if (id === seen) return; seen = id;
        T.started++; T.session[k] = (T.session[k] || 0) + 1; T.last[k] = ++T.seq;
        T.at[k] = Math.max(T.at[k] == null ? -Infinity : T.at[k], T.choices);   /* a song started by another hand (the part of town, a fight) has had its turn too */
        T.order.push(k); if (T.order.length > 240) T.order.shift();
        save();
        var scr = null; try { scr = W.BOH_PHONE_RECT ? W.BOH_PHONE_RECT().screen : null; } catch (e) {}
        T.heard.push({ t: Date.now(), k: k, w: scr || null }); if (T.heard.length > HEARD_MAX) T.heard.splice(0, T.heard.length - HEARD_MAX);
        try { W.localStorage.setItem(HEARD, JSON.stringify(T.heard)); } catch (e) {}
      } catch (e) { T.errs.push('tick: ' + e.message); if (T.errs.length > 20) T.errs.shift(); }
    };
    T.timer = setInterval(T.tick, TICK);

    /* THE FENCE'S PICK (a song outside his set swapped for one inside it): the same choice over his set */
    var F = G('SONGFENCE');
    if (F && F.pool) {
      T.fencePick0 = F.pick;
      F.pick = function () { var cs = F.pool(); return cs.length ? T.choose(cs) : null; };
    }
    /* THE FACTION SONG'S HAND-OFF TO A FIGHT (rule 237(d)): its own pool, as engine/bohemia_part_of_town.js builds it (songs
       his engine plays live at once, the ones whose recording is already held first), then the same choice */
    var P = W.PARTOFTOWN;
    if (P && P.fightSong && P.fence) {
      T.fightSong0 = P.fightSong;
      P.fightSong = function () {
        try {
          var B = W.SONGBOOK, cs = P.fence.pool(), held = [], live = [];
          cs.forEach(function (c) { var n = nameOf(c.fi), b = B && B.book && B.book.songs[n];
            if (b && b.row) return; live.push(c);
            var st = B && B.sets && B.sets[n]; if (st && st.buf && (st.buf.level_1 || st.buf.level_2)) held.push(c); });
          var pool = held.length ? held : live;
          return pool.length ? T.choose(pool) : T.fightSong0.call(P);
        } catch (e) { T.errs.push('fight: ' + e.message); return T.fightSong0.call(P); }
      };
    }

    T.state = function () {
      return { started: T.started, choices: T.choices, session: T.session, order: T.order.slice(-40), heard: T.heard.slice(-10), errs: T.errs.slice(-5),
        hooked: { fence: !!T.fencePick0, fight: !!T.fightSong0 } };
    };
    return T;
  }

  root.BOH_EVERY_SONG_IN_TURN = { KEY: KEY, install: install };
})(typeof window !== 'undefined' ? window : globalThis);
