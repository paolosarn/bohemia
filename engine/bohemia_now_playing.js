/* BOHEMIA -- NOW PLAYING: EVERY SONG ITS NAME, AND A HEART ON THE ONES HE LOVES (SOUNDS SIX, 12/6/26; VAMILY rule 532).

   PAOLO 12/6, on the map: 'at the top of the phone screen, at least when I'm on the map, at the very top there's nothing right
   now; maybe it's just the name of the song, and it scrolls left and right... you're making these songs and some of these are
   really good, this one sounds like one of the first songs I made doing this whole Bohemia stuff, it's giving a twilight
   morning, and I really like that'.

   THIS FILE IS THE SONGS' SIDE OF RULE 532 (SOUNDS owns the names, the likes and the play log; the phone, slices/bohemia_phone.js,
   draws the strip and takes the finger, and reads only what is below):
   - THE NAME (532(c)): every song the music can play has a real name. A song's own name is its name (MUS.lib()[fi].n), with a
     'MENU' or a faction's prefix before its long dash cut off; the engine's s1n/s2n where it carries one; and for the songs whose
     only name was their faction (the fourteen faction songs of his engine and their SONG 2s) the names in
     records/target/bb/songs.json (draft:true, his to rename there).
   - NOW (532(a)): BOH_NOW_PLAYING.now() is the song the transport is playing this moment, or null when the music is off.
   - THE HEART (532(b)): BOH_NOW_PLAYING.love(key) keeps a heart on a song, and a second one takes it back. It is kept on this
     phone at once ('bohemia.songs.loved.v1') and written into the VOTE tab's own memory ('bohemia.vote.verdicts.v1') as a YES on
     the id 'song-heart-<the song's key, dashed>', titled with the heart and the name, so it leaves his phone in his next VOTE
     save the way a card's vote does and the coordinator files it in the registry's verdicts; the hearts filed there come back
     through songs.json's 'loved' (tools/bohemia_sounds_hearts.py), so a heart outlives a cleared phone.
   - LOVED SONGS PLAY MORE: the rotation (SONGTURN, engine/bohemia_every_song_in_turn.js) asks loved(key) and lets a loved song
     come round songs.json's 'loved_turns' times for every once of the rest.
   - THE PLAY LOG is SONGTURN's (it already sees what the transport started): SONGTURN.heard, with the clock and the screen.
   FIRST PLAY IS LIGHT (rule 512): songs.json is asked for after the first play; until then the names below the line stand.
   Gate: gates/now_playing_gate.js. */
(function (root) {
  'use strict';
  if (root.BOH_NOW_PLAYING) return;
  var LOVED = 'bohemia.songs.loved.v1', VOTE = 'bohemia.vote.verdicts.v1';
  var doc = root.document;
  var T = root.BOH_NOW_PLAYING = { names: {}, fileLoved: {}, turns: 2, loaded: false, hearts: 0, errs: [] };

  /* the page's own globals: MUS is a top-level const, not window's property */
  var GET = {};
  function G(n) {
    if (root[n] !== undefined) return root[n];
    try { if (!GET[n]) GET[n] = root.Function('return typeof ' + n + " !== 'undefined' ? " + n + ' : undefined;'); return GET[n](); } catch (e) { return undefined; }
  }
  function keyOf(fi, slot) { try { var f = G('MUS').lib()[fi]; return f ? f.n + ((slot || 1) === 2 ? ' (SONG 2)' : '') : null; } catch (e) { return null; } }
  T.keyOf = keyOf;

  /* ---- THE NAME ---- */
  T.nameOf = function (key) {
    if (!key) return '';
    if (T.names[key]) return T.names[key];
    var two = / \(SONG 2\)$/.test(key), base = key.replace(/ \(SONG 2\)$/, '');
    try {
      var M = G('MUS'), L = M ? M.lib() : [];
      for (var i = 0; i < L.length; i++) if (L[i].n === base) { var own = two ? L[i].s2n : L[i].s1n; if (own) return own; break; }
    } catch (e) {}
    return two ? base + ' (SONG 2)' : base.replace(/^[A-Z ]+ — /, '');
  };

  /* ---- NOW ---- */
  T.now = function () {
    var M = G('MUS'); if (!M || !M.playing) return null;
    var slot = M.curSlot || 1, key = keyOf(M.cur, slot); if (!key) return null;
    return { key: key, name: T.nameOf(key), loved: T.loved(key), fi: M.cur, slot: slot };
  };

  /* ---- THE HEART ---- */
  function read(k) { try { return JSON.parse(root.localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } }
  function write(k, o) { try { root.localStorage.setItem(k, JSON.stringify(o)); return true; } catch (e) { return false; } }
  T.idOf = function (key) { return 'song-heart-' + String(key).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  T.loved = function (key) {
    var m = read(LOVED)[key];
    return m ? !!m.on : !!T.fileLoved[key];
  };
  function stamp(d) { return (d.getMonth() + 1) + '/' + d.getDate(); }
  function where() { try { return (root.BOH_PHONE_RECT && root.BOH_PHONE_RECT().screen) || null; } catch (e) { return null; } }
  /* the VOTE tab's own memory: a heart is a YES the way a card's is; taking it back takes back only the heart this file wrote */
  function voteSync(key, on, at) {
    var mine = read(VOTE), id = T.idOf(key), d = new Date(at);
    if (on) mine[id] = { vote: 'up', said: 'a heart on the phone, ' + d.toISOString().slice(0, 16).replace('T', ' ') + ' UTC, on the ' + (where() || 'map'),
      when: stamp(d), kind: 'song', lane: 'sounds', title: '♥ ' + T.nameOf(key), heart: true, key: key };
    else if (mine[id] && mine[id].heart) delete mine[id];
    write(VOTE, mine);
  }
  T.love = function (key, on) {
    if (!key) { var n = T.now(); if (!n) return null; key = n.key; }
    var now = Date.now(), want = on == null ? !T.loved(key) : !!on, all = read(LOVED);
    all[key] = { on: want, at: now, w: where() };
    write(LOVED, all); voteSync(key, want, now); T.hearts++;
    return want;
  };
  T.lovedAll = function () {
    var out = {}, all = read(LOVED), k;
    for (k in T.fileLoved) out[k] = true;
    for (k in all) { if (all[k].on) out[k] = true; else delete out[k]; }
    return Object.keys(out);
  };
  /* the rotation's weight: a loved song takes its turn this many times for every once of the rest */
  T.turnsOf = function (key) { return T.loved(key) ? Math.max(1, T.turns) : 1; };

  /* ---- THE TABLE (after the first play) ---- */
  function load(t) {
    if (!t || typeof t !== 'object') return;
    T.names = t.names || {}; T.turns = +t.loved_turns || 2; T.fileLoved = {};
    (t.loved || []).forEach(function (k) { T.fileLoved[k] = true; });
    T.loaded = true;
    /* a heart filed in the registry and not on this phone's VOTE memory is written there too, so the VOTE tab counts it judged */
    try { var mine = read(VOTE), add = 0; (t.loved || []).forEach(function (k) { if (!mine[T.idOf(k)] && !(k in read(LOVED))) { mine[T.idOf(k)] = { vote: 'up', said: 'filed', when: '', kind: 'song', lane: 'sounds', title: '♥ ' + T.nameOf(k), heart: true, key: k }; add++; } }); if (add) write(VOTE, mine); } catch (e) {}
  }
  T.load = load;
  var SRC = (function () { try { var s = doc && doc.currentScript && doc.currentScript.src; if (s) return new URL('../records/target/bb/songs.json', s).href; } catch (e) {} return null; })();
  function fetchTable() {
    if (root.BOH_SONGS_TABLE) { load(root.BOH_SONGS_TABLE); return; }   /* a mod, or the app's bundle, hands its own */
    try { if (root.fetch && SRC) root.fetch(SRC).then(function (r) { return r.json(); }).then(load).catch(function (e) { T.errs.push('table: ' + e.message); }); } catch (e) {}
  }
  (function wait(n) {
    if (typeof root.bohemiaAfterFirstPlay === 'function') { root.bohemiaAfterFirstPlay(fetchTable); return; }
    if (n > 120) { fetchTable(); return; }   /* a page without the first play's hold (the map opened alone) asks after 30 s */
    setTimeout(function () { wait(n + 1); }, 250);
  })(0);
})(typeof window !== 'undefined' ? window : globalThis);
