#!/usr/bin/env node
/* BOHEMIA -- NOW PLAYING, gate (SOUNDS SIX 12/6/26, VAMILY rule 532).

   PAOLO 12/6, on the map: 'at the very top there's nothing right now; maybe it's just the name of the song, and it scrolls left
   and right... this one sounds like one of the first songs I made... I really like that'. 532(a) the phone's top line on the map
   shows the song playing now, scrolling like an old car stereo, small, never over the feed; (b) a finger on it keeps a heart for
   that song, in the VOTE registry the way a card's vote goes, and the songs he loves play more; the play log; (c) every song a
   real name.

     N1  THE FILES: engine/bohemia_now_playing.js by one script tag in the alpha and the demo; the rotation (SONGTURN) inlined byte
         for byte with its love and its log; records/target/bb/songs.json whole (draft:true, loved_turns, names)
     N2  EVERY SONG A REAL NAME (532(c)), in the page: no song the music can play is named only by a faction, a 'SONG 2' or a
         'MENU' prefix; every name is words, not a slug
     N3  ON THE REAL DEMO'S MAP (a new game, the driver's real touches): the phone's first line shows the song the transport plays,
         by its real name, inside the phone's top 14 px, small (7 px or under), clear of the feed
     N4  A LONG NAME STEPS ACROSS AND BACK: the song the street switches to is a long one; its name moves (two reads a beat apart
         differ), never past its own ends, a letter at a time
     N5  A FINGER ON IT (a real touch): the heart lights, the song reads loved, the VOTE tab's own memory holds a YES on
         song-heart-<its key>; a second touch takes it back and the VOTE memory lets go of it
     N6  THE PLAY LOG: every song started is written with the clock and the screen; heardAt(a moment) answers the song of that
         moment; it is kept on the phone
     N7  LOVED SONGS PLAY MORE: three hours of the street's own pick with one song loved: it plays loved_turns times as often as
         the rest (within one), never twice in a row, every other song still plays
     N8  THE PLANTS: without the songs' module the strip stands empty (N3 reads the module, not a copy); with the love's weight
         taken away the loved song plays no more than the rest (N7 can see it)
     N9  OFF THE MAP: the strip is the map's only (a fight's and a town's first line keep theirs)
   node gates/now_playing_gate.js */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.dirname(__dirname);
let P = 0, F = 0;
const leg = (ok, what, why) => { if (ok) P++; else F++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const SHELLS = ['BOHEMIA_ALPHA_0_9.html', 'BOHEMIA_DEMO.html'];
const TAG = '<script src="../engine/bohemia_now_playing.js"></script>';

/* the rotation's own choice over the open road's pool, walked: n picks, each started as the game starts it */
const WALK = ({ n, loved, plant }) => {
  const N = window.BOH_NOW_PLAYING, keep = N.turnsOf;
  if (plant) N.turnsOf = () => 1;
  const save = localStorage.getItem('bohemia.songs.loved.v1'), saveV = localStorage.getItem('bohemia.vote.verdicts.v1');
  const T = window.SONGTURN, s0 = JSON.stringify(T.session), c0 = JSON.stringify(T.chosen), a0 = JSON.stringify(T.at), n0 = T.choices;
  T.session = {}; T.chosen = {}; T.at = {};
  const played = [];
  try {
    if (loved) N.love(loved, true);
    for (let i = 0; i < n; i++) {
      const c = T.choose(SONGFENCE.pool()); MUS.cur = c.fi; MUS.curSlot = c.slot;   /* the open road's pool (at home the street plays the origin's song alone) */
      const pl = MUS.playing; MUS.playing = true; try { T.tick(); } finally { MUS.playing = pl; }
      played.push(T.keyOf(c));
    }
  } finally {
    N.turnsOf = keep; T.session = JSON.parse(s0); T.chosen = JSON.parse(c0); T.at = JSON.parse(a0); T.choices = n0;
    if (save == null) localStorage.removeItem('bohemia.songs.loved.v1'); else localStorage.setItem('bohemia.songs.loved.v1', save);
    if (saveV == null) localStorage.removeItem('bohemia.vote.verdicts.v1'); else localStorage.setItem('bohemia.vote.verdicts.v1', saveV);
  }
  const count = {}; played.forEach(k => { count[k] = (count[k] || 0) + 1; });
  let b2b = 0; played.forEach((k, i) => { if (i && played[i - 1] === k) b2b++; });
  const at = []; played.forEach((k, i) => { if (k === loved) at.push(i); });
  let minGap = Infinity, maxGap = 0; for (let i = 1; i < at.length; i++) { minGap = Math.min(minGap, at[i] - at[i - 1]); maxGap = Math.max(maxGap, at[i] - at[i - 1]); }
  const others = Object.keys(count).filter(k => k !== loved).map(k => count[k]);
  const lastAt = {}; let otherGap = Infinity; played.forEach((k, i) => { if (k !== loved && lastAt[k] != null) otherGap = Math.min(otherGap, i - lastAt[k]); lastAt[k] = i; });
  return { plays: played.length, pool: SONGFENCE.pool().length, distinct: Object.keys(count).length, loved: count[loved] || 0,
    otherMax: Math.max(...others), otherMin: Math.min(...others), otherMean: others.reduce((a, b) => a + b, 0) / Math.max(1, others.length), b2b, minGap, maxGap, otherGap };
};

(async () => {
  /* N1: the files */
  const eng = fs.readFileSync(path.join(ROOT, 'engine', 'bohemia_every_song_in_turn.js'), 'utf8');
  for (const f of SHELLS) {
    const s = fs.readFileSync(path.join(ROOT, 'slices', f), 'utf8');
    leg(s.split(TAG).length === 2 && s.includes(eng) && eng.includes('turnsOf(k)') && eng.includes('bohemia.songs.heard.v1'),
      'N1 ' + f + ': the songs\' module by one script tag; the rotation inlined with its love and its log', 'tags ' + (s.split(TAG).length - 1));
  }
  let table = null; try { table = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'target', 'bb', 'songs.json'), 'utf8')); } catch (e) {}
  leg(!!table && table.draft === true && table.loved_turns >= 1 && table.names && Object.keys(table.names).length >= 14 && Array.isArray(table.loved),
    'N1 records/target/bb/songs.json: draft:true, loved_turns, the names, the loved list', table ? Object.keys(table.names).length + ' names, loved_turns ' + table.loved_turns : 'unreadable');
  const ph = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_phone.js'), 'utf8');
  leg(/#bohphone\.fighting \.stat \.np\{display:none\}/.test(ph) && ph.includes("nowPaint(face === 'home' && scr === 'map')"),
    'N9 the strip is drawn on the map\'s home face only (a fight\'s and a town\'s first line keep theirs)');

  const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await D.open();
  try {
    await d.toMap();
    await d.page.waitForFunction(() => window.BOH_NOW_PLAYING && BOH_NOW_PLAYING.loaded && typeof MUS !== 'undefined' && MUS.playing && document.querySelector('#bohphone.on'), null, { timeout: 60000 }).catch(() => null);
    await d.page.waitForTimeout(800);

    /* N2: every song a real name */
    const names = await d.page.evaluate(() => {
      const N = BOH_NOW_PLAYING, L = MUS.lib(), F = MFACTIONS.map(f => f.n), out = [];
      L.forEach((f, i) => { out.push(N.nameOf(f.n)); if (i < MFACTIONS.length) out.push(N.nameOf(f.n + ' (SONG 2)')); });
      const bad = out.filter(n => !n || F.indexOf(n) >= 0 || /SONG 2|—|^MENU\b|_/.test(n) || n.length < 3);
      return { n: out.length, bad: bad.slice(0, 6), nb: bad.length };
    });
    leg(names.nb === 0 && names.n >= 150, 'N2 every song the music can play has a real name', names.n + ' songs, ' + names.nb + ' without' + (names.nb ? ': ' + names.bad.join(', ') : ''));

    /* N3: the strip on the map */
    const READ = () => {
      const e = document.getElementById('bohphone'), np = e && e.querySelector('.stat .np'), b = np && np.querySelector('.mq b');
      if (!np) return null;
      const r = np.getBoundingClientRect(), pr = e.querySelector('.scr').getBoundingClientRect(), fd = e.querySelector('.bpfd'), fr = fd ? fd.getBoundingClientRect() : null;
      const now = window.BOH_NOW_PLAYING ? BOH_NOW_PLAYING.now() : null, k = (typeof MUS !== 'undefined' && MUS.playing) ? MUS.lib()[MUS.cur].n : null;
      const m = getComputedStyle(b).transform, tx = m && m !== 'none' ? new DOMMatrix(m).m41 : 0;
      return { shown: getComputedStyle(np).display !== 'none' && r.width > 20, text: b.textContent, now, mus: k, top: r.top - pr.top, bottom: r.bottom - pr.top,
        scale: pr.width / e.querySelector('.scr').offsetWidth, px: parseFloat(getComputedStyle(b).fontSize), clearOfFeed: !fr || r.bottom <= fr.top + 0.5 || r.top >= fr.bottom - 0.5,
        tx, d: parseFloat(b.style.getPropertyValue('--np-d') || '0'), anim: b.style.animation, heart: np.querySelector('.hz').textContent, lv: np.classList.contains('lv'),
        screen: window.BOH_PHONE_RECT ? BOH_PHONE_RECT().screen : null };
    };
    const a = await d.page.evaluate(READ);
    leg(!!a && a.shown && a.screen === 'map' && !!a.now && a.text === a.now.name && a.now.key.replace(/ \(SONG 2\)$/, '') === a.mus,
      'N3 on the map the phone\'s first line shows the song playing, by its real name', a ? JSON.stringify({ text: a.text, playing: a.mus, screen: a.screen }) : 'no strip');
    leg(!!a && a.bottom / a.scale <= 14.5 && a.top >= 0 && a.px <= 7 && a.clearOfFeed,
      'N3 small, in the phone screen\'s top line, never over the feed', a ? 'top ' + (a.top / a.scale).toFixed(1) + ' to ' + (a.bottom / a.scale).toFixed(1) + ' px, ' + a.px + ' px type, clear of the feed ' + a.clearOfFeed : '');

    /* N4: a long name steps across and back (the street switches the song the way CITYMUS does) */
    const long = await d.page.evaluate(() => { const L = MUS.lib(), pool = SONGFENCE.pool(); let best = null;
      pool.forEach(c => { const n = BOH_NOW_PLAYING.nameOf(L[c.fi].n); if (!best || n.length > best.n.length) best = { fi: c.fi, n }; });
      if (window.PARTOFTOWN) PARTOFTOWN.tape = 'SONG:' + L[best.fi].n;   /* held as the opening tape holds its song: at home the part of town would take the music back to the origin's song on its next phrase */
      MUS.cur = best.fi; MUS.curSlot = 1; return best; });
    await d.page.waitForTimeout(1200);
    const xs = []; for (let i = 0; i < 10; i++) { xs.push(await d.page.evaluate(READ)); await d.page.waitForTimeout(260); }
    const tx = xs.map(x => x.tx), dd = xs[0].d, moved = new Set(tx.map(v => v.toFixed(1))).size;
    leg(xs[0].text === long.n && dd < -10 && moved >= 3 && tx.every(v => v <= 0.5 && v >= dd - 0.5) && /steps\(/.test(xs[0].anim),
      'N4 a long name steps across and back, a letter at a time, never past its ends', long.n + ': ' + moved + ' places in 2.6 s, from 0 to ' + dd + ' px, read ' + tx.map(v => v.toFixed(0)).join(' '));

    /* N5: a finger on it */
    const tapAt = async () => { const c = await d.page.evaluate(() => { const r = document.querySelector('#bohphone .stat .np').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      await d.page.touchscreen.tap(c.x, c.y); await d.page.waitForTimeout(500); };
    await tapAt();
    const t1 = await d.page.evaluate(READ), v1 = await d.page.evaluate(k => { const m = JSON.parse(localStorage.getItem('bohemia.vote.verdicts.v1') || '{}'); return m[BOH_NOW_PLAYING.idOf(k)] || null; }, long.n.length ? xs[0].now.key : '');
    leg(t1.lv && t1.heart === '♥' && t1.now.loved && !!v1 && v1.vote === 'up' && v1.kind === 'song' && /♥/.test(v1.title) && v1.key === t1.now.key,
      'N5 a touch keeps a heart: lit, loved, a YES in the VOTE tab\'s own memory', v1 ? v1.title + ' (' + v1.said + ')' : 'no vote');
    await tapAt();
    const t2 = await d.page.evaluate(READ), v2 = await d.page.evaluate(k => { const m = JSON.parse(localStorage.getItem('bohemia.vote.verdicts.v1') || '{}'); return m[BOH_NOW_PLAYING.idOf(k)] || null; }, xs[0].now.key);
    leg(!t2.lv && t2.heart === '♡' && !t2.now.loved && !v2, 'N5 a second touch takes it back, and the VOTE memory lets go', 'loved ' + t2.now.loved + ', vote ' + !!v2);

    await d.page.evaluate(() => { if (window.PARTOFTOWN) PARTOFTOWN.tape = null; });
    /* N6: the play log */
    const lg = await d.page.evaluate(() => { const T = SONGTURN; T.tick();   /* the log's own tick, now: a song the part of town just switched to is read, not raced */
      const h = T.heard, last = h[h.length - 1], kept = JSON.parse(localStorage.getItem('bohemia.songs.heard.v1') || '[]');
      const mid = h.length >= 2 ? h[h.length - 2] : null, at = mid ? T.heardAt(mid.t + 1) : null;
      return { n: h.length, last, kept: kept.length, keptLast: kept.length ? kept[kept.length - 1].k : null, map: h.filter(x => x.w === 'map').length, at: at && mid && at.k === mid.k, nowK: SONGTURN.keyOf({ fi: MUS.cur, slot: MUS.curSlot }) }; });
    leg(lg.n >= 2 && lg.kept >= lg.n && lg.keptLast === lg.last.k && lg.map >= 1 && lg.last && lg.last.k === lg.nowK && lg.last.t > 1.7e12 && lg.at,
      'N6 the play log: every song started with its clock and its screen, kept, and asked by a moment', lg.n + ' heard this session, ' + lg.kept + ' kept (' + lg.map + ' on the map), the last ' + (lg.last && lg.last.k) + ', heardAt ' + lg.at);

    /* N7, N8: loved songs play more; the plant */
    const key = await d.page.evaluate(() => SONGTURN.keyOf(SONGFENCE.pool()[3]));
    const w = await d.page.evaluate(WALK, { n: 96, loved: key });
    const turns = table ? table.loved_turns : 2;
    leg(w.b2b === 0 && w.distinct === w.pool && w.distinct === w.pool && w.minGap >= (w.pool + turns - 1) / turns - 2 && w.maxGap <= (w.pool + turns - 1) / turns + 2 && w.otherGap >= w.pool - 2 && w.loved >= Math.floor(96 / ((w.pool + turns - 1) / turns)) - 1,
      'N7 four hours of the open road (96 songs) with one song loved: it comes round ' + turns + ' times for the others\' once, spread through the round, never twice in a row', key + ' ' + w.loved + ', the rest ' + w.otherMin + ' to ' + w.otherMax + ' (mean ' + w.otherMean.toFixed(2) + '), ' + 'its gaps ' + w.minGap + ' to ' + w.maxGap + ' songs, the rest never sooner than ' + w.otherGap + ' songs apart, ' + w.distinct + ' of ' + w.pool + ' heard, ' + w.b2b + ' back to back');
    const wp = await d.page.evaluate(WALK, { n: 96, loved: key, plant: true });
    leg(wp.loved <= wp.otherMax && wp.loved < turns * wp.otherMean - 1, 'N8 PLANT: the love\'s weight taken away, the loved song plays no more than the rest (N7 sees it)', wp.loved + ' vs ' + wp.otherMax);
    const pl = await d.page.evaluate(async () => { const keep = window.BOH_NOW_PLAYING; window.BOH_NOW_PLAYING = undefined; await new Promise(r => setTimeout(r, 700));
      const np = document.querySelector('#bohphone .stat .np'), shown = getComputedStyle(np).display !== 'none'; window.BOH_NOW_PLAYING = keep; return shown; });
    leg(!pl, 'N8 PLANT: without the songs\' module the strip stands empty (N3 reads the module)', 'shown ' + pl);
    leg(d.errs.length === 0, 'no page error', d.errs[0]);
  } finally { await d.close().catch(() => {}); }
  console.log('\nNOW PLAYING: ' + P + ' passed, ' + F + ' failed');
  process.exit(F ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + e.message); process.exit(1); });
