#!/usr/bin/env node
/* ==========================================================================
   EVERY BLOW CRIES OUT  (SOUNDS SEVEN 12/7; VAMILY rule 575, Paolo 12/7: 'The enemies and the animals that I hit also have to make
   noise too when I hit them, dumbass.'; research and design: records/BOHEMIA_SOUNDS_SEVEN_EVERY_BLOW_CRIES_OUT_12_7_26.md)
   MEASURED BEFORE (tools/bohemia_sounds_seven_struck_probe.js, the demo through its own fight door, a phone and a laptop, 95e3c0d6c):
   every landed blow on one of theirs STARTED a cry, and none was heard: the cry sat 10 to 12 dB under the blow, 35 ms into the blow's
   tail, pushed over there (-4 dB, the top cut at 5.2 kHz), under the fight's music; and every beast cried one of three made throats
   (a mammoth, a goat, a horse, a llama, a hog and a bear the same bellow; a hyena and a coyote the same yelp).

   B1 THE BANK (slices/fight_cries/, tools/bohemia_sounds_the_beasts_cry.py): every family three hurt takes and a death, from frozen
      CC0 recordings of real animals only (nothing made, no noise), each take at its level by how hard the blow landed and inside its
      length; EVERY beast row the fight can field (bohemia_enemies.json's beasts, the wiki beasts the road deals by ours.beast_looks,
      his dog) named in its kinds, no beast left to a guess; the families distinct (no two the same sound: their spectra apart)
   B2 THE ROUTER (node, the shell's two players with a bank of known takes): a beast's cry is its own family's take by how hard it
      landed (a graze, a hit, a heavy blow), a man's made cry lifted, a cry one sixteenth after the blow (0.125 s), theirs only a
      little over there with its top kept, placed by {pan}; a beast killed plays its family's death; no bank yet: the old cry, never
      silence
   B3 THE GAME CARRIES IT: the alpha and the demo inline both players byte for byte, carry the bank's script tag and its glue (the
      bank made, its bytes and the board's families at BOHEMIA_COMBAT_STARTED, let go between fights); the fight sends the beasts on
      the board, the struck one's place (pan) and a killed one's
   B4 A FAMILY DECODED ALONE IS THE FILE (a real browser, the piece decoder at 22.05 kHz): every family's piece holds each of its
      takes where the whole file's decode does (correlation 0.99 or more at the take, within one sample)
   B5 THE REAL FIGHT, EVERY KIND (slices/BOHEMIA_FIGHT.html, bare, a phone upright, seeded, AUTO): a fight against people and one
      against each group of beasts, every one of the 30 kinds the bank names fielded; the shell's players in the page on a real
      audio context with the real sprites, hearing every message the fight sends the way the shell does (the deaths first, then the
      punch): EVERY LANDED BLOW ON ONE OF THEIRS that did not put it down plays a cry FOR THAT ONE (its id), a beast its own
      family's, a man a man's; one cry a burst (one in 450 ms for one) is the only pass for a blow with none; every beast killed
      plays its family's death
   B6 HEARD, NOT JUST STARTED (an offline render of the shell's punch player, the real sprite and the real bank): for every family
      and for a man, a hit's cry stands at least 6 dB over what is left of the blow under it, from its onset one sixteenth after the
      blow; the player before this build (frozen: slices/vote/every_blow_cries_out/punch_heard_before_95e3c0d6c.js) is measured the same
      way and reported (it must read under: the gate proves it can see the fault)
   --plant: the player from before is served as the shell's: B2, B5 and B6 must go red.
   Run: node gates/every_blow_cries_out_gate.js
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const PLANT = process.argv.includes('--plant');
const QUICK = process.argv.includes('--quick');   /* the first fight only (B4, B6 and the men): a lane's quick look, never the suite's pass */
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined && !ok ? '  [' + String(why).slice(0, 1200) + ']' : '')); };
const done = () => { console.log('EVERY BLOW CRIES OUT' + (PLANT ? ' (PLANTED)' : '') + ': ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const J = f => JSON.parse(read(f));

const PUNCH_SRC = PLANT ? read('slices/vote/every_blow_cries_out/punch_heard_before_95e3c0d6c.js') : read('engine/bohemia_punch_heard.js');
const DEATH_SRC = PLANT ? read('slices/vote/every_blow_cries_out/death_sounds_before_95e3c0d6c.js') : read('engine/bohemia_death_sounds.js');
const CRIES_SRC = read('engine/bohemia_beast_cries.js');

/* ---------------- B1 the bank ---------------- */
const idx = J('slices/fight_cries/index.json'), man = J('slices/fight_cries/manifest.json'), SRC = J('tools/bohemia_from_a_recording_sources.json');
const NE = J('records/target/bb/bohemia_enemies.json'), OURS = J('records/target/bb/ours.json');
const ANIMALS = ['Dog', 'Cat', 'Pig', 'Cow', 'Crow', 'Rooster', 'Hen', 'Sheep', 'Frog', 'Chirping birds'];
const fams = Object.keys(idx.families);
const badFam = fams.filter(f => { const F = idx.families[f], M = man.families[f];
  return !F || F.hurt.length !== 3 || F.death.length !== 1 || !M || !M.sources.length || M.made || M.sources.some(s => !SRC[s] || SRC[s].licence !== 'CC0' || ANIMALS.indexOf(SRC[s].category) < 0)
    || F.hurt.some((t, i) => t[1] > [0.36, 0.61, 1.01][i]) || F.death[0][1] > 2.21; });
const fielded = [].concat(NE.rows.filter(r => r.beast).map(r => r.id), Object.keys((OURS.beast_looks && OURS.beast_looks.value) || {}), ['dog']);
const unnamed = [...new Set(fielded)].filter(k => !idx.kinds[k] || fams.indexOf(idx.kinds[k]) < 0);
let tool = null; try { tool = require('child_process').execFileSync('python3', [path.join(ROOT, 'tools/bohemia_sounds_the_beasts_cry.py'), '--check'], { encoding: 'utf8' }).trim(); } catch (e) { tool = 'THREW ' + String(e.stdout || e.message).slice(0, 300); }
leg(fams.length >= 20 && !badFam.length && !unnamed.length && /OK$/.test(tool),
  '*** B1 THE BANK ***: ' + fams.length + ' families, each three hurt takes and a death, every take from CC0 recordings of real animals (' + [...new Set([].concat(...fams.map(f => man.families[f].sources)).map(s => SRC[s].category))].join(', ') + '), each inside its length; all ' + [...new Set(fielded)].length + ' beast kinds the fight fields named; ' + tool,
  JSON.stringify({ badFam, unnamed, tool }));

/* ---------------- B2 the router ---------------- */
const mkRoot = () => { const r = { performance: { now: () => r.__t || 0 } }; r.window = r; return r; };
const load = (root, src) => new Function('root', 'window', 'globalThis', src)(root, root, root);
const R2 = mkRoot();
load(R2, CRIES_SRC); load(R2, DEATH_SRC); load(R2, PUNCH_SRC);
/* a bank of known takes: every family decoded, a take's buffer named by its family */
const fakeBuf = f => ({ name: f, duration: 9 });
R2.CRIES = (() => { const C = R2.BOH_CRIES.make({ dir: 'x/' }); C.idx = idx; C.bytes = {}; C.whole = null; C.c = 0; C.F = {};
  C.fam = function (f) { return { buf: fakeBuf(f), sh: 0 }; }; return C; })();
const started = [];
const FakeAC = () => { const AC = { currentTime: 0, sampleRate: 44100, destination: {} };
  const node = (kind) => ({ kind, connect: function (n) { this.to = n; return n; }, disconnect() {}, gain: { value: 1, setTargetAtTime(v, t, c) { this.duck = [v, t, c]; }, setValueAtTime() {} }, frequency: { value: 0 }, pan: { value: 0 }, playbackRate: { value: 1 } });
  AC.createGain = () => node('gain'); AC.createBiquadFilter = () => node('lp'); AC.createStereoPanner = () => node('pan');
  AC.createBufferSource = () => { const n = node('src'); n.start = function (at, off, dur) { started.push({ buf: this.buffer, at, off, dur, src: this }); }; n.stop = () => {}; return n; };
  return AC; };
const AC2 = FakeAC();
const P2 = R2.BOH_PUNCH.make({ out: () => ({ AC: AC2, bus: { bus: true } }), random: () => 0.5, now: () => (R2.__t || 0) });
P2.idx = J('slices/fight_punch/index.json'); P2.buf = fakeBuf('punch');
const D2 = R2.BOH_DEATH.make({ out: () => ({ AC: AC2, bus: { bus: true } }), random: () => 0.5, now: () => (R2.__t || 0) });
D2.idx = J('slices/fight_death/index.json'); D2.buf = fakeBuf('death');
const chain = s => { const out = []; let n = s.src; while (n && n.to) { n = n.to; out.push(n.kind || (n.bus ? 'bus' : '?')); } return out.join('>'); };
const r2 = [];
const hear = (P, m) => { started.length = 0; R2.__t = (R2.__t || 0) + 1000; const r = P.heard(m); return { r, s: started.slice() }; };
const sevs = [[0.1, false, 0], [0.4, false, 1], [0.7, true, 2]];
let bad2 = [];
Object.keys(idx.kinds).forEach(kind => { const fam = idx.kinds[kind];
  sevs.forEach(([sev, heavy, k]) => { const h = hear(P2, { ev: 'melee_hit', melee: true, kind: 'club', voice: 'beast', beast: kind, who: 'e' + kind, sev, heavy, pan: -0.5 });
    const cry = h.s.filter(x => x.buf && x.buf.name === fam)[0], blow = h.s.filter(x => x.buf && x.buf.name === 'punch')[0], want = idx.families[fam].hurt[k];
    const duck = blow && blow.src.to.gain.duck;   /* the blow's tail steps back as the cry comes */
    if (!cry || Math.abs(cry.off - (want[0] - R2.BOH_PUNCH.NUM.PRE)) > 1e-6 || Math.abs(cry.at - 0.125) > 1e-6 || !blow || chain(cry) !== 'gain>pan>bus' || Math.abs(cry.src.to.to.pan.value + 0.3) > 1e-6
      || !duck || Math.abs(duck[1] - 0.125) > 1e-6 || Math.abs(20 * Math.log10(duck[0] / blow.src.to.gain.value) - R2.BOH_PUNCH.NUM.DUCK_DB) > 0.01 || !(R2.BOH_PUNCH.NUM.DUCK_DB <= -6)) bad2.push(kind + '@' + sev + ' ' + (cry ? cry.at + ' ' + chain(cry) + ' off ' + cry.off + ' want ' + want[0] + ' duck ' + JSON.stringify(duck) : 'NO CRY'));
  });
  const d = hear(D2, { ev: 'kill', side: 'them', beast: kind, pan: 0.2 }), dc = d.s.filter(x => x.buf && x.buf.name === fam)[0];
  if (!dc || d.r !== 'done' || Math.abs(dc.off - (idx.families[fam].death[0][0] - R2.BOH_DEATH.NUM.PRE)) > 1e-6) bad2.push(kind + ' death ' + (dc ? dc.off : 'NONE'));
});
/* a man: his made cry, lifted; one of his close; and no bank: the old cry, never silence */
const man1 = hear(P2, { ev: 'melee_hit', melee: true, kind: 'blade', voice: 'man', who: 'e1', sev: 0.4, heavy: false, pan: 0.4 });
const manCry = man1.s.filter(x => x.at > 0.1)[0];
const grunt = P2.log.filter(l => /^grunt_man/.test(l.voice)).slice(-1)[0];
const want1 = P2.idx.voices.grunt_man.db + R2.BOH_PUNCH.NUM.CRY_LIFT_DB + R2.BOH_PUNCH.NUM.CRY_FAR_DB;   /* its gain, the lift, theirs a little over there (DB jitter is 0 at random 0.5) */
if (!manCry || Math.abs(manCry.at - 0.125) > 1e-6 || !grunt || Math.abs(grunt.db - want1) > 0.11 || chain(manCry) !== 'gain>pan>bus') bad2.push('a man: ' + JSON.stringify({ at: manCry && manCry.at, db: grunt && grunt.db, want1, chain: manCry && chain(manCry) }));
const keep = R2.CRIES; R2.CRIES = null;
const nob = hear(P2, { ev: 'melee_hit', melee: true, kind: 'club', voice: 'beast', beast: 'teratorn', who: 'e9', sev: 0.4 });
R2.CRIES = keep;
if (!nob.s.some(x => x.at > 0.1)) bad2.push('no bank: silence');
leg(!bad2.length && isFinite(want1), '*** B2 THE ROUTER ***: ' + Object.keys(idx.kinds).length + ' kinds x 3 blows, each its family\'s take by how hard it landed, 0.125 s after the blow, placed, the blow\'s tail ' + R2.BOH_PUNCH.NUM.DUCK_DB + ' dB from it; each killed its family\'s death; a man\'s cry lifted to ' + (+want1).toFixed(1) + ' dB gain; no bank: the old cry',
  bad2.slice(0, 8).join(' | ') + (bad2.length > 8 ? ' ... ' + bad2.length : ''));

/* ---------------- B3 the game carries it ---------------- */
const fightSrc = read('slices/BOHEMIA_FIGHT.html');
const inl = ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html'].map(f => { const s = read(f);
  return { f, punch: s.indexOf(read('engine/bohemia_punch_heard.js')) >= 0, death: s.indexOf(read('engine/bohemia_death_sounds.js').trimEnd()) >= 0,
    tag: s.indexOf('<script src="../engine/bohemia_beast_cries.js"></script>') >= 0 && s.indexOf('<script src="../engine/bohemia_beast_cries.js"></script>') > s.indexOf('<script src="../engine/bohemia_mp3_pieces.js"></script>'),
    glue: /window\.CRIES = window\.BOH_CRIES \? BOH_CRIES\.make\(\{ dir: 'fight_cries\/'/.test(s) && /BOH_DECODE\.fightOnly\('cries', C\)/.test(s) && /C\.need\(d\.beasts \|\| \[\]\)/.test(s) }; });
const fightOk = /type: 'BOHEMIA_COMBAT_STARTED', fight: 'rebuilt', beasts: SND\.beastsOn\(\)/.test(fightSrc) && /const pn = SND\.panOf\(t\); if \(pn !== undefined\) o\.pan = pn;/.test(fightSrc) && /const pn = SND\.panOf\(u\); if \(pn !== undefined\) f\.pan = pn;/.test(fightSrc);
leg(inl.every(x => x.punch && x.death && x.tag && x.glue) && fightOk, 'B3 THE GAME CARRIES IT: the alpha and the demo inline both players byte for byte, carry the bank\'s tag after the piece decoder\'s and its glue; the fight sends the board\'s beasts, the struck one\'s place and a killed one\'s',
  JSON.stringify({ inl, fightOk }));

/* ---------------- B4 + B5 + B6 in a real browser ---------------- */
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* every kind the bank names that a fight can field, in groups of five (two of each where the group is small), and the people */
const BEASTS = Object.keys(idx.kinds).filter(k => k !== 'dog' && k !== 'wolf' && k !== 'goblin_wolf' && k !== 'wardog' && k !== 'armored_wardog' && k !== 'warhound');
const GROUPS = [['brigand_thug', 'brigand_raider', 'house_shield', 'water_needle', 'keeper_feral', 'casino_doorman']];
for (let i = 0; i < BEASTS.length; i += 3) GROUPS.push(BEASTS.slice(i, i + 3));
const COMPANY = [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 8 }, { gear: { main: 'two_handed_hammer', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 8 },
  { gear: { main: 'militia_spear', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 8 }, { gear: { main: 'falchion', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 8 }];
const SHELL = function (srcs) {   /* in the page: the shell's players and the bank, the real files, a real context, the glue's way */
  srcs.forEach(s => { const e = document.createElement('script'); e.textContent = s; document.head.appendChild(e); });
  const AC = window.__AC = new (window.AudioContext || window.webkitAudioContext)(); try { AC.resume(); } catch (e) {}
  const out = () => ({ AC: AC, bus: AC.destination });
  window.CRIES = window.BOH_CRIES ? BOH_CRIES.make({ dir: 'fight_cries/', out: out }) : null;
  window.__PL = BOH_PUNCH.make({ dir: 'fight_punch/', out: out }); window.__DL = BOH_DEATH.make({ dir: 'fight_death/', out: out });
  return Promise.all([window.__PL.load(), window.__DL.load(), window.CRIES ? window.CRIES.load() : null]).then(() => ({ p: window.__PL.ready(), d: window.__DL.ready(), c: window.CRIES ? window.CRIES.ready() : null, err: [window.__PL.err, window.__DL.err, window.CRIES && window.CRIES.err] }));
};
const HOOK = function () {   /* every sound the fight sends, heard the shell's way: the deaths first, then the punch; what each started */
  const real = window.sfx; window.__H = [];
  window.sfx = function (ev, facts) { const m = Object.assign({ ev: ev }, facts || {}), c0 = window.__PL.count, d0 = window.__DL.count;
    let dh = null, ph = null; try { dh = window.__DL.heard(Object.assign({}, m)); } catch (e) { dh = 'THREW ' + e; }
    if (dh !== 'done') { try { ph = window.__PL.heard(Object.assign({}, m)); } catch (e) { ph = 'THREW ' + e; } }
    const pv = window.__PL.log.slice(window.__PL.log.length - (window.__PL.count - c0)), dv = window.__DL.log.slice(window.__DL.log.length - (window.__DL.count - d0));
    window.__H.push({ ev: ev, who: m.who, voice: m.voice, beast: m.beast, down: !!m.down, sev: m.sev, heavy: !!m.heavy, side: m.side, pan: m.pan, t: performance.now(), dh: dh, ph: ph,
      pv: pv.map(x => x.voice), dv: dv.map(x => x.voice), cried: window.__PL.cried ? Object.assign({}, window.__PL.cried) : {} });
    return real.apply(this, arguments); };
  return true;
};
(async () => {
  const srcs = [read('engine/bohemia_decode.js'), read('engine/bohemia_mp3_pieces.js'), CRIES_SRC, DEATH_SRC, PUNCH_SRC];
  let first = true; const per = {}, kills = {}, sixths = []; let b4 = null, b6 = null, errsAll = [], again = 0;
  try {
    for (let gi = 0; gi < (QUICK ? 1 : GROUPS.length); gi++) {
      if (gi === GROUPS.length - 1 && !again) {   /* the last group is fought; then a kind not heard yet gets its own fight, three of it (four at most) */
        again = 1; }
      const band = gi === 0 ? GROUPS[gi].slice() : GROUPS[gi].again ? [].concat(GROUPS[gi], GROUPS[gi], GROUPS[gi]) : [].concat(GROUPS[gi], GROUPS[gi]);   /* two of each beast */
      const fo = { seed: (GROUPS[gi].again ? 131 : 31) + gi, kind: 'suburb', night: false, deploy: false, formation: null, auto: true, speed: 2, cap: 4, company: COMPANY, band: band, party: { band: band } };
      const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
      const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
      try {
        for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(250); }
        const ld = await p.evaluate(SHELL, srcs);
        if (!ld.p || !ld.d || (!PLANT && !ld.c)) { leg(false, 'the shell\'s players and the bank loaded in the page', JSON.stringify(ld)); continue; }
        /* the glue's way: the board's beasts' families decoded at the fight's start */
        const on = await p.evaluate(() => { const b = SND.beastsOn(); if (window.CRIES) CRIES.need(b); return b; });
        for (let i = 0; i < 40; i++) { if (await p.evaluate(() => !window.CRIES || !Object.keys(CRIES.pending).length).catch(() => true)) break; await sleep(100); }
        await p.evaluate(HOOK);
        if (first && !PLANT) {
          first = false;
          /* B4: every family's piece against the whole file's decode at the same rate */
          b4 = await p.evaluate(async () => {
            const C = CRIES, AC = window.__AC, url = C.dir + C.idx.file;
            const whole = await BOH_DECODE.decode(AC, C.bytes.slice(0), url, BOH_CRIES.NUM.BAND), r = whole.sampleRate, W = whole.getChannelData(0), out = [];
            for (const f of Object.keys(C.idx.families)) {
              C.fam(f); for (let i = 0; i < 50 && !C.fams[f]; i++) await new Promise(res => setTimeout(res, 20));
              const h = C.fams[f]; if (!h) { out.push({ f, err: 'not decoded' }); continue; }
              const Pc = h.buf.getChannelData(0), F = C.idx.families[f];
              [].concat(F.hurt, F.death).forEach((t, i) => { const n = Math.floor(Math.min(t[1], 0.3) * r), a = Math.round(t[0] * r), b0 = Math.round((t[0] + h.sh) * r);
                let best = -2, lag = 0; for (const L of [-2, -1, 0, 1, 2]) { let sxy = 0, sxx = 0, syy = 0; for (let j = 0; j < n; j++) { const x = W[a + j] || 0, y = Pc[b0 + L + j] || 0; sxy += x * y; sxx += x * x; syy += y * y; }
                  const c = sxy / Math.sqrt(sxx * syy + 1e-12); if (c > best) { best = c; lag = L; } }
                const w = Math.round(0.005 * r), ex = [], ey = []; for (let j = 0; j + w <= n; j += w) { let u = 0, v = 0; for (let q = 0; q < w; q++) { const x = W[a + lag + j + q] || 0, y = Pc[b0 + lag + j + q] || 0; u += x * x; v += y * y; } ex.push(Math.sqrt(u / w)); ey.push(Math.sqrt(v / w)); }
                let mx = 0, my = 0; ex.forEach((x, j) => { mx += x; my += ey[j]; }); mx /= ex.length; my /= ex.length; let cxy = 0, cxx = 0, cyy = 0; ex.forEach((x, j) => { cxy += (x - mx) * (ey[j] - my); cxx += (x - mx) * (x - mx); cyy += (ey[j] - my) * (ey[j] - my); });
                out.push({ f, i, c: +best.toFixed(4), env: +(cxy / Math.sqrt(cxx * cyy + 1e-12)).toFixed(4), lag }); });
              delete C.fams[f];
            }
            return { rate: r, out, wholeMB: +(whole.length * 4 / 1048576).toFixed(2), familyMB: +(Object.keys(C.idx.families).map(f => C.idx.families[f].span[1] - C.idx.families[f].span[0]).reduce((a, b) => Math.max(a, b), 0) * r * 4 / 1048576).toFixed(2) };
          });
          await p.evaluate(() => CRIES.need(SND.beastsOn()));
          for (let i = 0; i < 40; i++) { if (await p.evaluate(() => !Object.keys(CRIES.pending).length).catch(() => true)) break; await sleep(100); }
          /* B6: heard, not just started: an offline render of the punch player, the real sprite and the real bank, a blow and its cry */
          b6 = await p.evaluate(async (oldSrc) => {
            const sr = 44100, res = [];
            const mkOld = () => { const r = { performance: performance }; r.window = r; new Function('root', 'window', 'globalThis', oldSrc)(r, r, r); return r.BOH_PUNCH; };
            const OLD = mkOld();
            const render = async (B, m, bank, mute) => { const O = new OfflineAudioContext(1, Math.round(sr * 1.6), sr); let k = 0; const rnd = () => [0.5, 0.31, 0.77, 0.12][k++ % 4];
              const P = B.make({ out: () => ({ AC: O, bus: O.destination }), random: rnd }); P.idx = window.__PL.idx; P.buf = window.__PL.buf;
              if (mute) { const v0 = P.voice; P.voice = function (n, o, x) { if (x && x.cry) x = Object.assign({}, x, { db: (x.db || 0) - 300 }); return v0.call(this, n, o, x); }; }   /* the cry made silent, all else (the duck) as it is */
              const keep = window.CRIES; if (!bank) window.CRIES = null; try { P.heard(m); } finally { window.CRIES = keep; } const b = await O.startRendering(); return b.getChannelData(0); };
            const l50 = (y, a, b) => { const w = Math.round(0.05 * sr); let mx = 0; for (let i = a; i + w <= b; i += w >> 1) { let s = 0; for (let j = i; j < i + w; j++) s += y[j] * y[j]; mx = Math.max(mx, Math.sqrt(s / w)); } return 20 * Math.log10(mx + 1e-9); };
            const cases = Object.keys(CRIES.idx.families).map(f => ({ f, kind: Object.keys(CRIES.idx.kinds).filter(k => CRIES.idx.kinds[k] === f)[0] })).concat([{ f: 'a man', kind: null }]);
            for (const c of cases) {
              if (c.kind) { CRIES.need([c.kind]); for (let i = 0; i < 100 && !CRIES.fams[c.f]; i++) await new Promise(r => setTimeout(r, 20)); }
              const m = c.kind ? { ev: 'melee_hit', melee: true, kind: 'club', voice: 'beast', beast: c.kind, who: 'x', sev: 0.4, heavy: false } : { ev: 'melee_hit', melee: true, kind: 'club', voice: 'man', who: 'x', sev: 0.4, heavy: false };
              for (const [tag, B, bank] of [['now', BOH_PUNCH, true], ['before', OLD, false]]) {
                const full = await render(B, Object.assign({}, m), bank), blow = await render(B, Object.assign({}, m), bank, true), cry = full.map((x, i) => x - blow[i]);
                let on = -1; for (let i = 0; i < cry.length; i++) if (Math.abs(cry[i]) > 1e-3) { on = i; break; }
                if (on < 0) { res.push({ f: c.f, tag, smr: null, on: null }); continue; }
                const end = Math.min(cry.length, on + Math.round(0.35 * sr));
                res.push({ f: c.f, tag, bank: tag === 'now' && !!c.kind ? !!CRIES.fams[c.f] : null, on: +(on / sr).toFixed(3), cryDb: +l50(cry, on, end).toFixed(1), underDb: +l50(blow, on, end).toFixed(1), blowDb: +l50(blow, 0, Math.round(0.12 * sr)).toFixed(1), smr: +(l50(cry, on, end) - l50(blow, on, end)).toFixed(1) });
              }
            }
            return res;
          }, read('slices/vote/every_blow_cries_out/punch_heard_before_95e3c0d6c.js'));
        }
        for (let i = 0; i < 400; i++) { if (await p.evaluate(() => !!FIGHT.S.over).catch(() => false)) break;
          await p.evaluate(() => { try { if (!UI.auto && typeof autoOn === 'function') autoOn(); else if (!UI.auto) UI.auto = true; } catch (e) {} }).catch(() => {}); await sleep(400); }
        await sleep(1500);
        const R = await p.evaluate(() => ({ H: window.__H, units: FIGHT.S.units.map(u => ({ id: u.id, side: u.side, kind: u.kind, beast: !!u.beast, dog: !!u.dog })), over: !!FIGHT.S.over, held: window.CRIES ? CRIES.log.map(x => x.fam) : [] }));
        const U = {}; R.units.forEach(u => { U[u.id] = u; });
        R.H.forEach((h, i) => { const u = h.who ? U[h.who] : null;
          if (u && u.side !== 'you' && (h.ev === 'melee_hit' || h.ev === 'vital' || h.ev === 'hit')) {
            const P = per[u.kind] = per[u.kind] || { kind: u.kind, beast: u.beast, landed: 0, cried: 0, burst: 0, wrong: 0, silent: 0, down: 0, voices: {}, ex: [] };
            if (h.down) { P.down++; return; }
            P.landed++;
            const fam = u.beast ? idx.kinds[u.kind] : null, want = fam ? 'cry_' + fam : null;
            const cries = h.pv.filter(v => /^(cry_|grunt_|groan_|hurt_)/.test(v));
            cries.forEach(v => { P.voices[v] = (P.voices[v] | 0) + 1; });
            if (cries.length) { if ((want && cries.indexOf(want) >= 0) || (!want && cries.some(v => /^(grunt|groan)_man/.test(v)))) P.cried++; else { P.wrong++; if (P.ex.length < 2) P.ex.push(cries.join('+')); } }
            else { const prev = R.H.slice(0, i).filter(x => x.who === h.who && x.pv.some(v => /^(cry_|grunt_|groan_|hurt_)/.test(v))).slice(-1)[0];
              if (prev && h.t - prev.t < 450 / 1) P.burst++; else { P.silent++; if (P.ex.length < 2) P.ex.push('silent: ' + JSON.stringify({ ev: h.ev, ph: h.ph, pv: h.pv })); } }
          }
          if (h.ev === 'kill' && h.beast) { const K = kills[h.beast] = kills[h.beast] || { n: 0, own: 0, got: {} }; K.n++; const want = 'cry_' + idx.kinds[h.beast] + '_death';
            if (h.dv.indexOf(want) >= 0) K.own++; h.dv.forEach(v => { K.got[v] = (K.got[v] | 0) + 1; }); }
        });
        console.log('  fight ' + (gi + 1) + '/' + GROUPS.length + ' (' + GROUPS[gi].join(', ') + '): over ' + R.over + ', sounds ' + R.H.length + ', the bank decoded ' + ([...new Set(R.held)].join(' ') || 'none') + (errs.length ? ', page errors ' + errs.length : ''));
        errsAll = errsAll.concat(errs);
      } finally { await d.close(); }
      if (gi === GROUPS.length - 1 && again === 1) { again = 2;
        BEASTS.filter(b => !(per[b] && per[b].cried) && !(kills[b] && kills[b].own)).slice(0, 4).forEach(b => { const g = [b]; g.again = true; GROUPS.push(g); }); }
    }
    if (!PLANT) {
      const bad4 = (b4 && b4.out || []).filter(x => x.err || x.env < 0.995 || x.c < 0.9 || Math.abs(x.lag) > 1);
      leg(!!b4 && b4.out.length >= fams.length * 4 && !bad4.length, '*** B4 A FAMILY DECODED ALONE IS THE FILE *** (' + (b4 ? b4.out.length + ' takes in ' + fams.length + ' families at ' + b4.rate + ' Hz, each within a sample of the whole decode: the 5 ms envelopes at least ' + Math.min(...b4.out.map(x => x.env || 0)) + ', the samples at least ' + Math.min(...b4.out.map(x => x.c || 0)) + ' (half a sample apart at this rate, as the voices by family measured); one family at most ' + b4.familyMB + ' MB decoded, the whole ' + b4.wholeMB + ' MB' : 'not run') + ')',
        JSON.stringify(bad4.slice(0, 6)));
    }
    const kinds = Object.values(per), beastsSeen = kinds.filter(k => k.beast), peopleSeen = kinds.filter(k => !k.beast);
    const T = kinds.reduce((a, k) => ({ landed: a.landed + k.landed, cried: a.cried + k.cried, burst: a.burst + k.burst, wrong: a.wrong + k.wrong, silent: a.silent + k.silent }), { landed: 0, cried: 0, burst: 0, wrong: 0, silent: 0 });
    kinds.sort((a, b) => (a.beast - b.beast) || a.kind.localeCompare(b.kind)).forEach(k => console.log('    ' + k.kind + ': landed ' + k.landed + ', its own cry ' + k.cried + (k.burst ? ', one cry a burst ' + k.burst : '') + (k.wrong ? ', WRONG ' + k.wrong : '') + (k.silent ? ', SILENT ' + k.silent : '') + ' ' + JSON.stringify(k.voices) + (k.ex.length ? ' ' + k.ex.join(' | ') : '')));
    const notHit = BEASTS.filter(b => !per[b] || !per[b].cried), unheard = notHit.filter(b => !kills[b] || !kills[b].own);
    leg(T.landed >= 40 && T.wrong === 0 && T.silent === 0 && T.cried >= 0.75 * T.landed && peopleSeen.length >= 3 && notHit.length <= 4 && !unheard.length,
      '*** B5 EVERY LANDED BLOW ON ONE OF THEIRS CRIES FOR THAT ONE *** (' + T.landed + ' landed on the living over ' + GROUPS.length + ' fights: ' + T.cried + ' its own cry, ' + T.burst + ' inside one cry a burst, ' + T.wrong + ' wrong, ' + T.silent + ' silent; ' + peopleSeen.length + ' kinds of men, ' + beastsSeen.length + ' of ' + BEASTS.length + ' kinds of beast struck' + (notHit.length ? '; never struck and left standing, so heard only dying: ' + notHit.join(', ') : '') + (unheard.length ? '; NEVER HEARD: ' + unheard.join(', ') : '') + ')',
      JSON.stringify(kinds.filter(k => k.wrong || k.silent).map(k => [k.kind, k.ex])));
    const KK = Object.keys(kills), kOwn = KK.reduce((a, k) => a + kills[k].own, 0), kN = KK.reduce((a, k) => a + kills[k].n, 0);
    leg(kN >= 5 && kOwn === kN, '*** B5 EVERY BEAST KILLED CRIES ITS OWN DEATH *** (' + kOwn + ' of ' + kN + ' beasts killed, ' + KK.length + ' kinds: ' + KK.map(k => k + ' ' + kills[k].own + '/' + kills[k].n).join(', ') + ')',
      JSON.stringify(KK.filter(k => kills[k].own !== kills[k].n).map(k => [k, kills[k].got])));
    if (b6) {
      const now = b6.filter(x => x.tag === 'now'), before = b6.filter(x => x.tag === 'before'), bad6 = now.filter(x => x.smr === null || x.smr < 6 || Math.abs(x.on - 0.125) > 0.012 || x.bank === false);
      console.log('    heard: ' + now.map(x => x.f + ' ' + x.smr + ' dB at ' + x.on + ' s').join('; '));
      console.log('    before this build: ' + before.map(x => x.f + ' ' + x.smr + ' dB at ' + x.on + ' s').join('; '));
      const bMed = before.filter(x => x.smr !== null).map(x => x.smr).sort((a, b) => a - b), nMed = now.map(x => x.smr).sort((a, b) => a - b);
      leg(!bad6.length && now.length === fams.length + 1, '*** B6 HEARD, NOT JUST STARTED *** (every family\'s cry and a man\'s stands ' + nMed[0] + ' to ' + nMed[nMed.length - 1] + ' dB over what is left of the blow under it, from one sixteenth after the blow; the player before: ' + (bMed.length ? bMed[0] + ' to ' + bMed[bMed.length - 1] + ' dB, from 0.035 s' : 'nothing') + ')',
        JSON.stringify(bad6.slice(0, 6)));
    } else if (PLANT) leg(false, '*** B6 HEARD *** (not measured on the plant)');
    leg(!errsAll.length, 'B5 nothing threw (' + errsAll.length + ')', errsAll.slice(0, 2).join(' | '));
  } catch (e) { leg(false, 'the real fights ran', e && e.stack); }
  done();
})();
