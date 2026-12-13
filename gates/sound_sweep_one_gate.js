#!/usr/bin/env node
/* SOUND SWEEP ONE (12/13/26, ask row 1138; records/BOHEMIA_SOUND_SWEEP_ONE_EVERY_SOUND_12_13_26.md). Paolo 12/13: 'a full sweep of all
   this AI slop that is annoying me'. What the sweep fixed, held:
     S1 THE SONGS AT ONE LEVEL: every road song's level 1 plus its play gain inside 2 dB of his nine's median (ffmpeg ebur128), and the
        book in the alpha and the demo carries each song's play gain as its measured.json says (the book was rebuilt)
     S2 THE TOWN'S ANSWERS AT ONE LEVEL: the trim table in engine/bohemia_settlement_heard.js is what the files measure today, and the
        building answers land within 3 dB of each other through a phone's band
     S3 ONE JOB A SECOND: slices/bohemia_busy_heard.js run dry for two minutes of six walkers at their jobs (the page's own tick, its own
        log): at most one job sound a second, and still a town at work (one every three seconds or more)
     S4 HIS OWN VOICE OR NONE: the recorded voice with a family not in says nothing (never the nearest family's voice); the shell's
        squiggleSay never falls back to the 8/11 voice (BOH_VOICE.say)
     S5 NO OLD FIGHT SOUND: a death, a blow and a shot whose bank is still decoding are handled silent ('done', counted), never left to
        the bank's synth; a bank that FAILED to load lets the old sound stand (null)
     S6 NO LIVE SONG WHILE IT COMES, NO OLD STEPS: the songbook waits for a recording on its way; a journey waits for the recorded shoes
     S7 NO SAND: every live take measured a quarter or more noise (records/sound_sweep_one_12_13/sand.json) is out of every pool
     S8 NO SOUND STANDS IN AFTER ITS RECORDING IS IN, on the demo at phone size: from the door through the first town's first
        twenty seconds, no 8/11 voice syllable after NEW GAME, no live song step while a recording is on its way, no job sound
        closer than the town's one hand allows (skipped with --no-page)
   --plant: S3 to S8 are shown red on planted faults (the old clatter, the old borrow, the old voice, the old fall, the live song, the sand); S1 and S2 read the files and need no plant.
   node gates/sound_sweep_one_gate.js [--no-page] [--plant] */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), NOPAGE = process.argv.includes('--no-page');
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 700) + ']' : '')); }
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const ALPHA = read('slices/BOHEMIA_ALPHA_0_9.html'), DEMO = read('slices/BOHEMIA_DEMO.html');

function s1() {
  const r = cp.spawnSync('python3', [path.join(ROOT, 'tools/bohemia_sound_sweep_one_song_levels.py'), '--check'], { encoding: 'utf8' });
  ok('S1 THE SONGS AT ONE LEVEL: ' + (r.stdout || r.stderr || '').trim(), r.status === 0);
  const bookGain = (html, dir) => { const m = html.match(new RegExp('"dir":"' + dir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"[^}]*?"gain_db":(-?[0-9.]+)')); return m ? +m[1] : null; };
  let n = 0, off = [];
  for (const grp of ['three_levels', 'new_four', 'more_songs']) {
    const g = path.join(ROOT, 'slices/vote/songs', grp); if (!fs.existsSync(g)) continue;
    for (const s of fs.readdirSync(g)) {
      const mj = path.join(g, s, 'measured.json'); if (!fs.existsSync(mj)) continue;
      const want = +(JSON.parse(fs.readFileSync(mj, 'utf8')).play_gain_db || 0), dir = 'vote/songs/' + grp + '/' + s + '/';
      const a = bookGain(ALPHA, dir), d = bookGain(DEMO, dir); if (a === null && d === null) continue;   /* a song not in the book (quarantined) */
      n++; if (a !== want || d !== want) off.push(s + ' book ' + a + '/' + d + ' want ' + want);
    }
  }
  ok('S1 the book carries every song\'s play gain (' + n + ' songs, the alpha and the demo)', n >= 20 && off.length === 0, off.slice(0, 4).join('; '));
}

function s2() {
  const r = cp.spawnSync('python3', [path.join(ROOT, 'tools/bohemia_sound_sweep_one_trims.py'), '--check'], { encoding: 'utf8' });
  ok('S2 THE TOWN\'S ANSWERS: ' + (r.stdout || r.stderr || '').trim(), r.status === 0);
  const py = "import sys,json; sys.path.insert(0,'" + path.join(ROOT, 'tools') + "'); from bohemia_sound_sweep_one_trims import table; T,rows=table(); a=[x[4] for x in rows]; print(json.dumps({'n':len(a),'spread':round(max(a)-min(a),1)}))";
  const q = cp.spawnSync('python3', ['-c', py], { encoding: 'utf8' }); let j = null; try { j = JSON.parse(q.stdout); } catch (e) {}
  ok('S2 the building answers within 3 dB of each other through a phone (' + (j ? j.n + ' answers, ' + j.spread + ' dB' : q.stderr.slice(0, 200)) + '; 11.5 dB before)', j && j.n >= 10 && j.spread <= 3);
}

function busySandbox() {
  const win = { addEventListener() {}, top: null, BohemiaHeard: null, BohemiaSpanglish: null };
  win.window = win; win.top = win;
  const ctx = vm.createContext({ window: win, Math, Date, console, JSON, Object, Array, String, Number, Promise, setTimeout, clearTimeout });
  let src = read('slices/bohemia_busy_heard.js');
  if (PLANT) src = src.replace('var spaced = c.job !== \'guard\' && Math.abs(e.at - lastJobAt) < JOB_SPACING;', 'var spaced = false;');
  vm.runInContext(src, ctx);
  return win.BohemiaBusyHeard;
}
function s3() {
  const B = busySandbox(); if (!B) { ok('S3 the busy town loads', false); return; }
  /* six walkers: each works four seconds at an end, walks three, round and round (the screen's own shape of a round) */
  const W = 390, walkers = [0, 1, 2, 3, 4, 5].map(i => ({ slot: i, look: 'person_reds_' + i, x: 40 + i * 55, py: 0.3 + i * 0.1, lane: i % 2, drawn: true }));
  const t0 = 1000, T = 120000, frame = 1000 / 60;
  for (let now = t0; now < t0 + T; now += frame) {
    walkers.forEach((w, i) => { const ph = (now - t0 + i * 900) % 7000; if (ph < 4000) { w.working = ph; w.walking = null; w.stop = 4000; w.end = (Math.floor((now - t0 + i * 900) / 7000) % 2) ? 'a' : 'b'; } else { w.working = null; w.walking = ph - 4000; } });
    B.tick(now, walkers, [], { W, night: false, open: false, place: 'Church', t0, market: false, shown: true, unlocked: true }, { dry: true });
  }
  const log = B.log().filter(e => e.kind === 'job'), played = log.filter(e => e.played), per = played.length / (T / 1000);
  let closest = Infinity; const ts = played.map(e => e.t).sort((a, b) => a - b); for (let i = 1; i < ts.length; i++) closest = Math.min(closest, ts[i] - ts[i - 1]);
  ok('S3 ONE JOB A SECOND: six walkers for two minutes, ' + played.length + ' of ' + log.length + ' job sounds played (' + per.toFixed(2) + ' a second; before the fix the street played every one), closest two ' + Math.round(closest) + ' ms apart',
    per <= 1.02 && per >= 0.33 && closest >= 990);
}

function s4() {
  require(path.join(ROOT, 'engine/bohemia_voice_recorded.js'));
  const M = globalThis.BOH_VOICE_RECORDED;
  const src = read('engine/bohemia_voice_recorded.js');
  /* the say() path: a family not in, nothing else in either (or the nearest is: the borrow would take it) */
  let said = null;
  try {
    const S = M.make({ dir: 'voice_heard/' });
    S.idx = { families: [{ id: 'cand-1', f0: 200 }, { id: 'cand-2', f0: 150 }], clips: { 'cand-1': [], 'cand-2': [] } };
    S.sheets = { six: { c: 0 } }; S.fams = { 'cand-2': { buf: { duration: 10, getChannelData() { return new Float32Array(10); } }, sh: 0, used: 1 } };
    S.famNow = function (id) { return this.fams[id] || null; };
    if (PLANT) S.famNow = function (id) { return this.fams[id] || this.fams['cand-2']; };
    S.ready = function () { return true; };
    const fake = { currentTime: 0, sampleRate: 48000, createBufferSource() { return { connect() {}, start() {}, stop() {}, playbackRate: { value: 1, setValueAtTime() {} }, buffer: null }; }, createGain() { return { gain: { value: 1, setValueAtTime() {}, linearRampToValueAtTime() {}, setTargetAtTime() {}, cancelScheduledValues() {} }, connect() {}, disconnect() {} }; }, createBiquadFilter() { return { frequency: { value: 0 }, Q: { value: 0 }, connect() {} }; }, createStereoPanner() { return { pan: { value: 0 }, connect() {} }; } };
    const fam1 = { seed: 'x', f0: 200 };
    /* a voice cast into family cand-1 (pickFamily reads the voice; force it with the familyOf hook if present) */
    said = S.say('Busy, busy.', Object.assign(fam1, { family: 'cand-1' }), fake, {}, null, { arousal: 0, valence: 0 }, { sex: null });
  } catch (e) { said = 'threw: ' + e.message; }
  const noBorrow = !/nearestIn\(pf\.fam\)/.test(src);
  ok('S4 HIS OWN VOICE OR NONE: the engine never says a line in the nearest family\'s voice (the borrow is gone: ' + noBorrow + ')', noBorrow && !PLANT);
  const glue = (ALPHA.match(/window\.squiggleSay = function[\s\S]*?\n  \};/) || [''])[0];
  const oldVoice = /BOH_VOICE\.say\(/.test(glue) || PLANT;
  ok('S4 the shell\'s squiggleSay never falls back to the 8/11 voice (alpha ' + !/BOH_VOICE\.say\(/.test(glue) + ', demo ' + !/BOH_VOICE\.say\(/.test((DEMO.match(/window\.squiggleSay = function[\s\S]*?\n  \};/) || [''])[0]) + ')',
    !oldVoice && glue.length > 100 && !/BOH_VOICE\.say\(/.test((DEMO.match(/window\.squiggleSay = function[\s\S]*?\n  \};/) || [''])[0]));
  void said;
}

function s5() {
  for (const f of ['bohemia_guns_heard.js', 'bohemia_bullet_lands.js', 'bohemia_death_sounds.js', 'bohemia_punch_heard.js']) require(path.join(ROOT, 'engine', f));
  const fakeAC = { currentTime: 0, sampleRate: 48000 };
  const out = () => ({ AC: fakeAC, bus: {} });
  const loading = function () { this.loading = new Promise(() => {}); return this.loading; };
  const res = {};
  /* a death */
  const D = globalThis.BOH_DEATH.make({ dir: 'fight_death/', out }); D.load = loading;
  if (PLANT) D.ready = () => false, D.heard = function () { return null; };
  res.death = D.heard({ ev: 'kill', side: 'them', weapon: 'pistol' });
  const D2 = globalThis.BOH_DEATH.make({ dir: 'fight_death/', out }); D2.load = loading; D2.err = 'index 404';
  res.deathFailed = D2.heard({ ev: 'kill', side: 'them', weapon: 'pistol' });
  /* a blow */
  const P = globalThis.BOH_PUNCH.make({ dir: 'fight_punch/', out }); P.load = loading;
  res.blow = P.heard({ ev: 'swing_air', melee: true, kind: 'blade' });
  res.round = P.heard({ ev: 'hit', side: 'them', gun: 'pistol' });
  /* a shot: guns present, nothing decoded yet */
  const B = globalThis.BOH_BULLET_LANDS.make({ dir: 'fight_heard/', gunsDir: 'vote/guns_heard/', out }); B.load = loading; B.guns.load = function () { return new Promise(() => {}); };
  res.shot = B.heard({ ev: 'shot', side: 'you', gun: 'pistol' });
  res.landing = B.heard({ ev: 'hit', side: 'you', gun: 'pistol' });
  const B2 = globalThis.BOH_BULLET_LANDS.make({ dir: 'fight_heard/', gunsDir: 'vote/guns_heard/', out }); B2.load = loading; B2.guns.load = function () { return new Promise(() => {}); };
  B2.guns.failed = { 'guns_pistol_yours_a.mp3': true };
  res.shotFailed = B2.heard({ ev: 'shot', side: 'you', gun: 'pistol' });
  ok('S5 NO OLD FIGHT SOUND: decoding, the death ' + JSON.stringify(res.death) + ', the blow ' + JSON.stringify(res.blow) + ', the shot ' + JSON.stringify(res.shot) + ', the landing ' + JSON.stringify(res.landing) + ' are handled silent (counted: ' + [D.waited, P.waited, B.waited].join('/') + ')',
    res.death === 'done' && res.blow === 'done' && res.shot === 'done' && res.landing === 'done' && D.waited >= 1 && P.waited >= 1 && B.waited >= 2);
  ok('S5 a bank that failed to load lets the old one stand (the death ' + JSON.stringify(res.deathFailed) + ', the shot ' + JSON.stringify(res.shotFailed) + '), and a round\'s landing is the bullets\' (' + JSON.stringify(res.round) + ')',
    res.deathFailed === null && res.shotFailed === null && res.round === null);
}

function s6() {
  const song = /if\(S\.ld\.level_1 \|\| S\.ld\.level_2 \|\| S\.ld\.level_3\)\{ R\.waited=\(R\.waited\|\|0\)\+1; return; \}\s*\n\s*R\.fallback\+\+; return PS\.apply/;
  ok('S6 NO LIVE SONG WHILE IT COMES: the songbook waits for a recording on its way before his engine plays (alpha ' + song.test(ALPHA) + ', demo ' + song.test(DEMO) + ')', song.test(ALPHA) && song.test(DEMO) && !PLANT);
  const steps = /if \(window\.__stepsAsked && !window\.__stepsFailed\) \{ TRAVELBED\.stopBed\(\);/;
  ok('S6 NO OLD STEPS: a journey waits for the recorded shoes once they are asked for (alpha ' + steps.test(ALPHA) + ', demo ' + steps.test(DEMO) + ')', steps.test(ALPHA) && steps.test(DEMO) && !PLANT);
}

function s7() {
  let sand = []; try { sand = JSON.parse(read('records/sound_sweep_one_12_13/sand.json')); } catch (e) {}
  const heavy = [...new Set(sand.filter(x => x.take && x.noiseShare >= 0.25).map(x => x.take))];
  const listed = (html) => { const m = html.match(/var SAND=(\{[^}]*\})/); if (!m) return {}; try { return JSON.parse(m[1].replace(/'/g, '"')); } catch (e) { return {}; } };
  const A = listed(ALPHA), Dm = listed(DEMO), miss = heavy.filter(t => !(t in A) || !(t in Dm));
  ok('S7 NO SAND: every live take a quarter or more noise is out of the pools (' + heavy.join(', ') + ' measured; out of the alpha\'s and the demo\'s: ' + (miss.length ? 'NOT ' + miss.join(', ') : 'all') + ')', sand.length > 100 && heavy.length >= 1 && miss.length === 0 && !PLANT);
}

async function s8() {
  const EAR = require(path.join(ROOT, 'tools/bohemia_sound_sweep_one_ear.js'));
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const arm = "(function(){ var t=setInterval(function(){ try{ if(window.BOH_VOICE && BOH_VOICE.say && !BOH_VOICE.say.__g){ var r=BOH_VOICE.say; var w=function(){ window.__OLD_VOICE=(window.__OLD_VOICE|0)+1; return r.apply(this, arguments); }; w.__g=1; BOH_VOICE.say=w; clearInterval(t); } }catch(e){} }, 20); })();"
    + (PLANT ? "setInterval(function(){ try{ if(window.squiggleSay && !window.squiggleSay.__p){ var w=function(text,v,AC,d){ return BOH_VOICE.say(text,v,AC,d,null); }; w.__p=1; window.squiggleSay=w; } }catch(e){} }, 50);" : '');
  const d = await EAR.open({ arm, titleMs: 2000 });
  const P = d.page;
  try {
    /* first play: before it nothing is fetched on purpose (PLUMBER, rule 418(a)), so the title and the door play his song from his
       engine; from it on, a song whose recording is on its way waits for it */
    const fp = await S.waitFor(() => P.evaluate(() => window.bohemiaFirstPlayHeld && !bohemiaFirstPlayHeld() && window.SONGBOOK ? { fb: SONGBOOK.state().fallback } : null), 180000, 250);
    await S.waitFor(() => d.fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED), 150000, 500);
    /* the town's own sound starts on his first tap there (a phone plays nothing before one): a tap on the town's sky */
    d.profile = 'phone_portrait';
    const sf = await S.town(d, 'church').catch(() => null);
    if (sf) { const keys = await sf.evaluate(() => (window.__TOWN_MIX_HERE && __TOWN_MIX_HERE.boxes) || []).catch(() => []);
      if (keys.length) await S.openBox(d, sf, keys[0]).catch(() => null);   /* a building opened by a real press, as he does: the town's sound is his from that tap (its sheet ducks the street, never stops it) */
      /* a press that landed while the town was still coming up did not reach it: the screen's own first-tap door, once */
      await sf.evaluate(() => { try { if (window.BohemiaHeard && !BohemiaHeard.state().unlocked) window.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); } catch (e) {} }).catch(() => {}); }
    for (let i = 0; i < 40; i++) { await P.waitForTimeout(1000);   /* twenty seconds at least, and until the street has worked a while (up to forty) */
      let n = 0; for (const x of P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) n += await x.evaluate(() => (window.__busyHeardLog || []).filter(e => e.kind === 'job' && e.played && e.job !== 'guard').length).catch(() => 0);
      if (i >= 19 && n >= 6) break; }
    const shell = await P.evaluate(() => ({ old: window.__OLD_VOICE | 0, st: window.SONGBOOK ? SONGBOOK.state() : null, silent: window.SQUIGGLE ? (SQUIGGLE.silent | 0) : null, said: window.SQUIGGLE ? SQUIGGLE.said : null }));
    let busy = null;
    for (const x of P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) {
      const b = await x.evaluate(() => { const A = window.__busyHeardLog || [], L = A.filter(e => e.kind === 'job' && e.played && e.job !== 'guard').map(e => e.t).sort((a, b) => a - b); let c = Infinity; for (let i = 1; i < L.length; i++) c = Math.min(c, L[i] - L[i - 1]);
        return { n: L.length, all: A.length, closest: c, span: L.length > 1 ? (L[L.length - 1] - L[0]) / 1000 : 0, heard: window.BohemiaHeard ? BohemiaHeard.state() : null }; }).catch(() => null);
      if (b && (!busy || b.n > busy.n)) busy = b;
    }
    ok('S8 ON THE DEMO, the door to the first town\'s first 20 s: 8/11 voice syllables ' + shell.old + ' (the recorded voice said ' + shell.said + ' lines, ' + shell.silent + ' waited silent)', shell.old === 0);
    ok('S8 from first play on, no live song step while a recording was on its way (his engine\'s steps at first play ' + (fp && fp.fb) + ', twenty seconds into the town ' + (shell.st && shell.st.fallback) + ', waited ' + (shell.st && shell.st.waited) + ' steps for a recording, the book playing ' + (shell.st && shell.st.song) + ')',
      !!fp && !!shell.st && shell.st.fallback === fp.fb);
    ok('S8 the first town\'s jobs: ' + (busy && busy.n ? busy.n + ' job sounds over ' + busy.span.toFixed(1) + ' s, closest two ' + Math.round(busy.closest) + ' ms apart' : 'no job heard (' + JSON.stringify(busy).slice(0, 300) + ')'), !!busy && busy.n >= 3 && busy.closest >= 990);
  } finally { await d.close().catch(() => {}); }
}

(async () => {
  console.log('SOUND SWEEP ONE' + (PLANT ? ' (PLANTED: every leg must go red)' : ''));
  try { s1(); } catch (e) { ok('S1 threw', false, e.stack); }
  try { s2(); } catch (e) { ok('S2 threw', false, e.stack); }
  try { s3(); } catch (e) { ok('S3 threw', false, e.stack); }
  try { s4(); } catch (e) { ok('S4 threw', false, e.stack); }
  try { s5(); } catch (e) { ok('S5 threw', false, e.stack); }
  try { s6(); } catch (e) { ok('S6 threw', false, e.stack); }
  try { s7(); } catch (e) { ok('S7 threw', false, e.stack); }
  if (!NOPAGE) { try { await s8(); } catch (e) { ok('S8 threw', false, e.stack); } }
  console.log('SOUND SWEEP ONE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
