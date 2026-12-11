/* ==========================================================================
   ONE FIGHT SONG  (SOUNDS NINE, 12/11/26, VAMILY rule 587; ask rows 1014, 1015, 1020)

   PAOLO 12/7: 'in Battle Brothers they only had one combat song... you remembered when it was combat time, and that change is
   significant... we need one morbid sounding, realistic, like if you don't succeed you're gonna get your limbs chopped off... a
   variation of one of the early songs that I liked that are kind of stressful sounding... I don't want no fucking whistles and
   Christmas sounding bullshit going on in the background.'
   Research: records/BOHEMIA_SOUNDS_NINE_ONE_FIGHT_SONG_12_11_26.md. The song: tools/bohemia_sounds_one_fight_song.py (TOURNIQUET,
   his SLOW BLEED remade, three takes); in the game: tools/bohemia_sounds_the_songs_go_in_patch.py (BOOK.fight, fightTurn).

   THE FILES
     F1 THE MOST TENSE OF HIS NINE IS THE ONE REMADE: his nine's fight levels measured fresh (centre, top, weight, pulse, key) name
        SLOW BLEED, as the frozen readings do, and the song is its remake
     F2 THREE TAKES OF ONE SONG: three takes in the index, one name, one source; every take keeps his notes (the tune, his top
        tier's line, his bass) and its files are the files measured
     F3 *** HIS TURN THE BIGGEST *** every take through a phone: L2 - L1 >= 3 dB, L3 - L2 >= 6 dB; nothing clipped; each level the
        whole 32-bar pass
     F4 *** DARKER AND MORE TENSE THAN HIS SLOW BLEED *** every take on the same measure, against the nine: more tense than SLOW
        BLEED, less over 2 kHz, a harder beat (the centre printed)
     F5 *** NO WHISTLE, NO BELL, NO CHIME *** no high line standing alone (a tone over 1 kHz with no lower note it belongs to) for a
        quarter second, nor in one moment in ten, in any level or hit of any take; RULE ZERO: the same check catches the whistle
        lead of THE WATER TOWER and the celesta of THE HOSPITAL
     F6 MADE, NOT RECORDED: the song's tool reads no recording (his notes file is its only input) and says so
     F7 THE GAME PLAYS THE INDEX'S TAKE: both shells' book hold the fight song (fight, tagged FIGHT not the road's), the take the
        index plays (his pick, else the most tense), and the fallback his most tense of the nine
     F8 *** THE BEAT ON THE GRID *** every level of every take, read by the game's own beat reader (THE SONGS GO IN's leg), within 15 ms
   THE LIVE DEMO (the road fight, as THE SONGS GO IN starts one; ended and walked home as THE ONE SONG does)
     L1 the road never holds it: on the map the fence's pool has no fight song, the fence refuses it, the map is not playing it
     L2 its bytes are held before any fight (its two fight levels and its hit)
     L3 *** EVERY FIGHT PLAYS IT, FROM ITS OWN FIRST BAR *** the first fight: the fight song on the transport, come in on a bar line
        at step 0, by three seconds after the board
     L4 never silent from the fight's frame to three seconds after the board
     L5 its own two fight levels heard: their turn on its level 2, his turn on its level 3
     L6 after the fight it goes: home, another of his songs at level 1, the fight song let go
     L7 *** THE SECOND FIGHT, THE SAME SONG ***
     L8 nothing threw in the fight's music
   node gates/one_fight_song_gate.js [--files-only|--computer-only|--phone-only] [--plant]
   --plant: the book's fight song is taken out before the first fight: L3, L5 and L7 go red (measured 12/11: 5/3).
   ========================================================================== */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const SL = path.join(ROOT, 'slices');
const A = process.argv.slice(2);
const PLANT = A.includes('--plant');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const md5 = b => crypto.createHash('md5').update(b).digest('hex');
const db = x => x > 0 ? 20 * Math.log10(x) : -120;
const IDX = path.join(SL, 'vote', 'songs', 'one_fight_song', 'index.json');
const I = JSON.parse(fs.readFileSync(IDX, 'utf8'));

/* ---- THE FILES ------------------------------------------------------------------------------------------------------ */
function files() {
  const nine = JSON.parse(execFileSync('python3', [path.join(ROOT, 'tools', 'bohemia_sounds_one_fight_song_measure.py'), '--json', '--fresh'], { encoding: 'utf8', maxBuffer: 16 << 20 }));
  const frozen = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'sounds_nine_12_11', 'the_nine_in_a_fight.json'), 'utf8'));
  leg(nine.most_tense === 'SLOW BLEED' && frozen.most_tense === nine.most_tense && I.remake_of === nine.most_tense,
    'F1 THE MOST TENSE OF HIS NINE IS THE ONE REMADE', 'fresh ' + nine.most_tense + ', frozen ' + frozen.most_tense + ', the remake of ' + I.remake_of + '; ' + nine.songs.map(s => s.name + ' ' + s.tension).join(', '));

  const notes = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'sounds_nine_12_11', 'slow_bleed_notes.json'), 'utf8'));
  const want = { tune: notes.bed.log.filter(x => x.v === 'rustlead' && x.g === 0.07).length, line: notes.top.log.filter(x => x.v === 'rustlead' && x.g === 0.06).length,
    bass: notes.bed.log.filter(x => x.v === 'powergrid').length };
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'one_fight_song_'));
  const M = {};
  let same = true, kept = true, there = true;
  for (const t of I.takes) {
    const m = M[t.take] = JSON.parse(fs.readFileSync(path.join(SL, t.dir, 'measured.json'), 'utf8'));
    if (m.name !== I.name || m.remake_of !== I.remake_of || t.name !== I.name) same = false;
    if (m.his_notes_kept.tune !== want.tune || m.his_notes_kept.line !== want.line || m.his_notes_kept.bass !== want.bass) kept = false;
    m.levels.concat([m.hit]).forEach(l => { const f = path.join(ROOT, l.file); if (!fs.existsSync(f) || md5(fs.readFileSync(f)) !== l.mp3_md5) there = false; });
  }
  leg(I.takes.length === 3 && same && kept && there, 'F2 THREE TAKES OF ONE SONG, every one his notes, the files as measured',
    I.takes.map(t => t.take + ' ' + t.take_name).join(', ') + '; his notes kept ' + JSON.stringify(want) + (there ? '' : '; A FILE IS NOT THE ONE MEASURED'));

  const gaps = [], clip = [], whole = [];
  for (const t of I.takes) {
    const m = M[t.take];
    const raws = m.levels.map((l, i) => { const r = path.join(tmp, t.take + '_' + (i + 1) + '.raw'); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(ROOT, l.file), '-f', 's16le', '-ac', '1', '-ar', '44100', r]); return r; });
    const q = JSON.parse(execFileSync('python3', ['-I', path.join(ROOT, 'tools', 'bohemia_sounds_his_machine_measure.py')].concat(raws), { encoding: 'utf8', maxBuffer: 64 << 20 }));
    const [a, b, c] = q.map(x => x.phone_rms_db);
    gaps.push([t.take, a, b, c]);
    if (q.some(x => x.peak >= 0.9999)) clip.push(t.take);
    if (!q.every(x => x.seconds >= m.steps * 0.125 && x.seconds <= m.steps * 0.125 + 4)) whole.push(t.take);
  }
  leg(gaps.every(([, a, b, c]) => b - a >= 3 && c - b >= 6) && !clip.length && !whole.length, 'F3 *** HIS TURN THE BIGGEST *** through a phone, L2 - L1 >= 3 dB and L3 - L2 >= 6 dB, nothing clipped, every level the whole pass',
    gaps.map(([t, a, b, c]) => t + ': ' + a + '/' + b + '/' + c + ' dB (' + (b - a).toFixed(2) + ', ' + (c - b).toFixed(2) + ')').join('; ') + (clip.length ? '; CLIPPED ' + clip : '') + (whole.length ? '; SHORT ' + whole : ''));

  const tab = I.beside.table, sb = tab.find(r => r.name === 'SLOW BLEED');
  const tk = tab.filter(r => r.who === 'take');
  /* darker = less of the bright top (the share over 2 kHz, what a whistle, a bell or a bright lead lives in); the centre is printed, not
     held: the hard knock that puts the drum and the heart on the beat (F8) lifts it a few Hz while the top stays under his song's */
  leg(tk.length === 3 && tk.every(r => r.tension > sb.tension && r.over_2k_db < sb.over_2k_db && r.pulse > sb.pulse),
    'F4 *** DARKER AND MORE TENSE THAN HIS SLOW BLEED ***, every take, on the measure that picked it: more tense, less top, a harder beat',
    'SLOW BLEED ' + sb.tension + ' (' + sb.over_2k_db + ' dB over 2k, beat ' + sb.pulse + ', centre ' + sb.centre_hz + ' Hz); ' + tk.map(r => r.name + ' ' + r.tension + ' (' + r.over_2k_db + ' dB, beat ' + r.pulse + ', centre ' + r.centre_hz + ' Hz)').join('; '));

  const W = path.join(ROOT, 'tools', 'bohemia_sounds_one_fight_song_whistle.py');
  const ours = I.takes.flatMap(t => M[t.take].levels.map(l => l.file).concat([M[t.take].hit.file]));
  const ctl = ['slices/vote/songs/more_songs/the_water_tower_reads_out_numbers/level_1.mp3', 'slices/vote/songs/more_songs/the_hospital_keeps_one_light_on/level_1.mp3'];
  const w = JSON.parse(execFileSync('python3', [W, '--json'].concat(ours.concat(ctl).map(f => path.join(ROOT, f))), { encoding: 'utf8', maxBuffer: 16 << 20 }));
  const bad = w.slice(0, ours.length).filter(r => !r.clean), caught = w.slice(ours.length).filter(r => !r.clean);
  leg(!bad.length && caught.length === ctl.length, 'F5 *** NO WHISTLE, NO BELL, NO CHIME *** in any level or hit (RULE ZERO: the check catches a whistle lead and a celesta)',
    'ours: the longest lone high line ' + Math.max.apply(null, w.slice(0, ours.length).map(r => r.longest_s)).toFixed(2) + ' s, the most moments ' + Math.max.apply(null, w.slice(0, ours.length).map(r => r.share_pct)).toFixed(1) + '%'
    + (bad.length ? '; DIRTY ' + bad.map(r => path.basename(path.dirname(r.file)) + '/' + path.basename(r.file)).join(', ') : '')
    + '; controls: ' + w.slice(ours.length).map(r => path.basename(path.dirname(r.file)).slice(0, 18) + ' ' + r.longest_s + ' s ' + r.share_pct + '% ' + (r.clean ? 'MISSED' : 'caught')).join(', '));

  /* F8: the game's own beat reader (SONGBOOK.beatPhase, THE SONGS GO IN's 'THE BEAT ON THE GRID'), run on every level of every take
     as a phone decodes it: within 15 ms; RULE ZERO: his SLOW BLEED's level 2 reads on the grid the same way */
  const bp = JSON.parse('[' + execFileSync('python3', [path.join(ROOT, 'tools', 'bohemia_sounds_beat_phase.py')].concat(I.takes.flatMap(t => M[t.take].levels.map(l => path.join(ROOT, l.file))))
    .concat([path.join(SL, 'vote', 'songs', 'three_levels', 'slow_bleed', 'level_2.mp3')]), { encoding: 'utf8' }).trim().split('\n').join(',') + ']');
  const offs = bp.slice(0, -1).filter(r => Math.abs(r.ms_off_the_grid) > 15);
  leg(!offs.length && Math.abs(bp[bp.length - 1].ms_off_the_grid) <= 15, 'F8 *** THE BEAT ON THE GRID *** every level of every take, read by the game\'s own beat reader, within 15 ms (his SLOW BLEED the control)',
    bp.map(r => path.basename(path.dirname(r.file)) + '/' + path.basename(r.file, '.mp3') + ' ' + r.ms_off_the_grid + ' ms').join(', '));

  const src = fs.readFileSync(path.join(ROOT, 'tools', 'bohemia_sounds_one_fight_song.py'), 'utf8');
  const reads = (src.match(/\b(sound_bank|freesound|esc50|ESC-50|\.wav['"]|\.flac['"]|wavfile\.read|soundfile)\b/gi) || []);
  leg(!reads.length && I.takes.every(t => /physical models only/.test(M[t.take].made_from)), 'F6 MADE, NOT RECORDED: the tool reads no recording, every take says so',
    reads.length ? 'reads ' + reads.join(', ') : 'the notes file is its only input');

  const plays = (I.his_pick || I.best_measured || '').toUpperCase();
  for (const f of ['BOHEMIA_ALPHA_0_9.html', 'BOHEMIA_DEMO.html']) {
    const s = fs.readFileSync(path.join(SL, f), 'utf8');
    const m = s.match(/\/\*BOOK\*\/(\{.*?\})\/\*\/BOOK\*\//);
    let B = null; try { B = m && JSON.parse(m[1]); } catch (e) { B = null; }
    const e = B && B.songs[B.fight];
    const tk = I.takes.find(t => t.take === plays), hv = crypto.createHash('md5');
    if (tk) ['level_1', 'level_2', 'level_3', 'hit'].forEach(x => hv.update(fs.readFileSync(path.join(SL, tk.dir, x + '.mp3'))));
    leg(!!B && B.fight === I.name && !!e && e.fight === true && e.take === plays && I.plays === plays && B.fight_fallback === I.remake_of && !!tk && e.dir === tk.dir && e.v === hv.digest('hex').slice(0, 8)
      && s.includes("CAT0=b0.fight ? 'FIGHT' : 'OVERWORLD NIGHT'") && s.includes('function fightTurn()') && s.includes('W.SONGBOOK.fightTakes()'),
      'F7 ' + f + ': THE GAME PLAYS THE INDEX\'S TAKE (its files as they are now), fight only, his SLOW BLEED behind it',
      B ? 'book fight ' + B.fight + ', take ' + (e && e.take) + ', the index plays ' + I.plays + (I.his_pick ? ' (his pick)' : ' (the most tense)') + ', fallback ' + B.fight_fallback : 'no book');
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}

/* ---- THE LIVE DEMO -------------------------------------------------------------------------------------------------- */
const ARM = `(function(){
  if (/BOHEMIA_FIGHT/.test(location.href)) { let fo;
    Object.defineProperty(window, 'FIGHT_OPTS', { configurable: true, get: function () { return fo; }, set: function (v) { fo = v ? Object.assign({}, v, { seed: 7 }) : v; } });
    return; }
})();`;
async function live(profile, throttle) {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  console.log('-- ' + profile + (throttle > 1 ? ', CPU ' + throttle + 'x slower' : ''));
  let d;
  try { d = await drive.open({ keepCards: true, profile, throttle, arm: ARM, beforeTap: async (pg) => { await throughTheTitle(pg); } }); }
  catch (e) { leg(false, profile + ': the demo boots', String(e.message).slice(0, 160)); return; }
  const p = d.page;
  const NAME = I.name;
  try {
    await p.waitForFunction(() => typeof MUS !== 'undefined' && MUS.playing && MUS.AC && MUS.AC.state === 'running', null, { timeout: 90000 });
    await p.waitForFunction(() => window.SONGBOOK && SONGBOOK.state().playing, null, { timeout: 60000 }).catch(() => {});
    /* L1, L2: the map */
    await p.waitForFunction(n => { const s = SONGBOOK.sets[n]; return !!(s && s.ab.level_2 && s.ab.level_3 && s.ab.hit); }, NAME, { timeout: 45000 }).catch(() => {});
    const m0 = await p.evaluate(n => { const L = MUS.lib(), fi = L.findIndex(x => x && x.n === n), s = SONGBOOK.sets[n];
      return { fi, inPool: SONGFENCE.pool().some(c => c.fi === fi), allowed: SONGFENCE.allowed(fi, 1), song: SONGBOOK.state().song, fight: SONGBOOK.state().fight,
        held: s ? Object.keys(s.ab) : [], decoded: s ? Object.keys(s.buf) : [] }; }, NAME);
    leg(m0.fi >= 0 && !m0.inPool && !m0.allowed && m0.song !== NAME && m0.fight === NAME, profile + ': L1 the road never holds it (the fence\'s pool, the fence, the map\'s song)', JSON.stringify(m0));
    leg(['level_2', 'level_3', 'hit'].every(f => m0.held.includes(f)), profile + ': L2 its bytes are held before any fight', 'held ' + m0.held.join(',') + '; decoded ' + (m0.decoded.join(',') || 'none'));

    if (PLANT) await p.evaluate(() => { SONGBOOK.book.fight = null; });
    await p.evaluate(() => {
      const L = window.__OF = { win: [], live: false, over: false, f0: null, t0: null, n: 0 };
      const ac = MUS.AC, sr = ac.sampleRate, W = Math.round(sr * 0.1);
      const src = window.__FIGHTLIFT || window.__MUSVOL || MUS.MAST;
      const sp = ac.createScriptProcessor(4096, 1, 1), z = ac.createGain(); z.gain.value = 0; src.connect(sp); sp.connect(z); z.connect(ac.destination);
      let acc = 0, n = 0;
      sp.onaudioprocess = ev => { const a = ev.inputBuffer.getChannelData(0);
        for (let i = 0; i < a.length; i++) { acc += a[i] * a[i]; n++; if (n === W) { L.win.push([+(ev.playbackTime + i / sr).toFixed(2), Math.sqrt(acc / n)]); acc = 0; n = 0; } } };
      new MutationObserver(() => { if (L.f0 == null && document.getElementById('fightFrame')) L.f0 = ac.currentTime; }).observe(document.body, { childList: true, subtree: true });
      addEventListener('message', ev => { const m = ev.data; if (!m || !m.type) return; const f = document.getElementById('fightFrame'); if (!f || ev.source !== f.contentWindow) return;
        if (m.type === 'BOHEMIA_COMBAT_STARTED' && L.t0 == null) { L.live = true; L.t0 = ac.currentTime; }
        if (m.type === 'BOHEMIA_FIGHT_OVER') { L.over = true; } });
    });

    const fightOnce = async (seq) => {
      await d.fr.evaluate(drive.offTheTown).catch(() => null);   /* PLUMBER 8 11/10: off the town's ground first */
      await d.fr.evaluate(s => { roadContactFight({ id: 'toll_crew', name: 'the toll crew', seq: s }); }, seq);
      let f = null;
      for (let i = 0; i < 400 && !f; i++) { const h = await p.$('#fightFrame'); if (h) { const c = await h.contentFrame();
        if (c && await c.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && !!FIGHT.S.board).catch(() => false)) f = c; } if (!f) await p.waitForTimeout(150); }
      if (!f) throw new Error('the road fight never came up (seq ' + seq + ')');
      await p.waitForTimeout(3000);
      return f;
    };
    const endAndHome = async (f) => {
      await f.evaluate(() => { FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); }).catch(() => {});
      for (let i = 0; i < 40; i++) { if (await p.evaluate(() => !!(window.SPOILS && SPOILS.frame))) break; await p.waitForTimeout(100); }
      await p.evaluate(() => { try { spoilsLeave(); } catch (_e) {} });
      for (let i = 0; i < 40; i++) { if (await p.evaluate(() => !CITYFIGHT)) break; await p.waitForTimeout(250); }
    };

    /* L3, L4, L5: the first fight */
    const f1 = await fightOnce(1);
    const s1 = await p.evaluate(() => ({ st: SONGBOOK.state(), log: SONGBOOK.fightLog.slice(), sw: SONGBOOK.switches.slice(-12), G: { f0: __OF.f0, t0: __OF.t0 } }));
    const inn = s1.log.find(x => x.fight === 'in');
    const swIn = s1.sw.find(x => x.song === NAME && x.why === 'song');
    leg(s1.st.song === NAME && !!inn && inn.to === NAME && !!swIn && swIn.k === 0, profile + ': L3 *** EVERY FIGHT PLAYS IT, FROM ITS OWN FIRST BAR *** (the first fight)',
      'playing ' + s1.st.song + ' at level ' + s1.st.level + (inn ? '; in from ' + inn.from + ' at ' + inn.at + ' s' : '; NEVER CAME IN') + (swIn ? ', its first step k=' + swIn.k : '')
      + (s1.G.f0 != null && inn ? '; the frame at ' + s1.G.f0.toFixed(2) + ', the board at ' + (s1.G.t0 != null ? s1.G.t0.toFixed(2) : '?') : ''));
    const W1 = await p.evaluate(() => __OF.win.slice());
    const G1 = s1.G, first = G1.f0 == null ? [] : W1.filter(w => w[0] >= G1.f0 && w[0] <= (G1.t0 || G1.f0) + 3);
    const quiet = first.filter(w => db(w[1]) < -60).length;
    leg(G1.f0 != null && first.length >= 20 && quiet === 0, profile + ': L4 never silent from the fight\'s frame to three seconds after the board',
      first.length + ' windows, ' + quiet + ' silent; the quietest ' + (first.length ? Math.min.apply(null, first.map(w => db(w[1]))).toFixed(1) : '?') + ' dB');
    /* L5: AUTO plays both sides' turns on it */
    await f1.evaluate(() => { FIGHT_UI.auto = true; }).catch(() => {});
    let lv = null;
    for (let i = 0; i < 120; i++) { lv = await p.evaluate(n => { const s = SONGBOOK.switches.filter(x => x.song === n); return { two: s.some(x => x.lv === 2), three: s.some(x => x.lv === 3), over: __OF.over }; }, NAME);
      if ((lv.two && lv.three) || lv.over) break; await p.waitForTimeout(500); }
    leg(lv.two && lv.three, profile + ': L5 its own two fight levels heard (their turn 2, his turn 3)', JSON.stringify(lv));
    await endAndHome(f1);
    /* L6: home */
    let h = null;
    for (let i = 0; i < 40; i++) { h = await p.evaluate(() => ({ st: SONGBOOK.state(), log: SONGBOOK.fightLog.slice(-3), after: window.AFTERSONG ? AFTERSONG.swaps.slice(-1)[0] : null }));
      if (h.st.song && h.st.song !== NAME && h.st.level === 1 && !h.st.fightOn) break; await p.waitForTimeout(500); }
    leg(h.st.playing && h.st.song !== NAME && h.st.level === 1 && !h.st.fightOn, profile + ': L6 after the fight it goes (another of his songs, level 1)',
      'now ' + h.st.song + ' at level ' + h.st.level + (h.after ? '; the song after the battle: ' + h.after.from + ' -> ' + h.after.to : '') + '; ' + JSON.stringify(h.log));
    /* L7: the second fight */
    const f2 = await fightOnce(2);
    const s2 = await p.evaluate(() => ({ st: SONGBOOK.state(), log: SONGBOOK.fightLog.slice() }));
    const ins = s2.log.filter(x => x.fight === 'in');
    leg(s2.st.song === NAME && ins.length >= 2 && ins.every(x => x.to === NAME), profile + ': L7 *** THE SECOND FIGHT, THE SAME SONG ***',
      'playing ' + s2.st.song + '; ' + ins.length + ' fights came in on ' + [...new Set(ins.map(x => x.to))].join(', ') + ' (from ' + ins.map(x => x.from).join(', ') + ')');
    await endAndHome(f2);
    const errs = await p.evaluate(() => SONGBOOK.errs.filter(e => /^fight|TOURNIQUET/.test(e)));
    leg(!errs.length, profile + ': L8 nothing threw in the fight\'s music', errs.join('; ') || 'none');
  } catch (e) { leg(false, profile + ': the fights play through', String(e.message).slice(0, 200)); }
  await d.close();
}

(async () => {
  if (!A.includes('--computer-only') && !A.includes('--phone-only')) files();
  if (!A.includes('--files-only')) {
    if (!A.includes('--computer-only')) await live('phone_portrait', 4);
    if (!A.includes('--phone-only')) await live('computer', 1);
  }
  console.log('ONE FIGHT SONG: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
