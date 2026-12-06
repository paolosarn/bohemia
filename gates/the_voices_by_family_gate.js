#!/usr/bin/env node
/* BOHEMIA -- THE VOICES BY FAMILY, gate (SOUNDS SIX 12/6/26; ask row 869, VAMILY rule 512(c): 'the memory a whole session uses
   about half of today's... a cheap 4 GB laptop's browser tab'; SOUNDS FIVE's NEXT (2)).

   MEASURED BEFORE (SOUNDS FIVE's census 12/5, and this gate's plant): the voices' two sheets decoded whole, 10.6 + 19.4 = 29.9 MB
   at 22.05 kHz, held all session, half of every sound the game held; a town hears three or four of the 26 families.

     V1  THE FILES: engine/bohemia_mp3_pieces.js by one script tag in the alpha and the demo; engine/bohemia_voice_recorded.js
         inlined verbatim in both; the town's walkers borrow the shell's families (slices/bohemia_busy_heard.js SQ.borrow)
     V2  THE SAME SOUND: every one of the 26 families (and the breaths) decoded from its own frames, against the whole sheet's
         decode: at the file's own rate sample for sample; at the voices' 22.05 kHz within one sample (the rate converter's
         phase); the frames found are the file's (the Info frame known and left out)
     V3  IN THE REAL DEMO (a new game, the map, the game's own voice: window.squiggleSay): the first line is recorded; a voice
         speaks in his own family from his second line at the latest; no sheet is decoded whole; what is held is the families
         that spoke and the breaths, under a fifth of the whole sheets
     V4  THE LAST FAMS_HELD KEPT: twelve people of twelve families speak: at most FAMS_HELD families held, the memory bounded
     V5  ONE COPY: a second player that borrows speaks through the shell's families, decodes nothing of its own
     V6  THE PLANT: a player with no piece decoder decodes the sheets whole (the old way) and V3's measure goes red on it
   node gates/the_voices_by_family_gate.js */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.dirname(__dirname);
let P = 0, F = 0;
const leg = (ok, what, why) => { if (ok) P++; else F++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
function pw() { for (const g of ['/opt/node22/lib/node_modules', '/usr/lib/node_modules', '/usr/local/lib/node_modules']) { try { return require(path.join(g, 'playwright')); } catch (e) {} } return require('playwright'); }
const SHELLS = ['BOHEMIA_ALPHA_0_9.html', 'BOHEMIA_DEMO.html'];
const TAG = '<script src="../engine/bohemia_mp3_pieces.js"></script>';
const WHOLE_MB = 29.9;

(async () => {
  /* V1 */
  const eng = fs.readFileSync(path.join(ROOT, 'engine', 'bohemia_voice_recorded.js'), 'utf8');
  for (const f of SHELLS) {
    const s = fs.readFileSync(path.join(ROOT, 'slices', f), 'utf8');
    leg(s.split(TAG).length === 2 && s.includes(eng), 'V1 ' + f + ': the piece decoder by one script tag, the voice engine inlined verbatim', 'tags ' + (s.split(TAG).length - 1) + ', engine ' + s.includes(eng));
  }
  const bh = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_busy_heard.js'), 'utf8');
  leg(/SQ\.borrow\(T\)/.test(bh) && !/SQ\.buf = T\.buf/.test(bh), 'V1 the town\'s walkers borrow the shell\'s families (one copy on the phone)');

  /* V2: the same sound, every family */
  const idx = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices', 'voice_heard', 'index.json'), 'utf8'));
  const { chromium } = pw();
  const b = await chromium.launch();
  try {
    const p = await b.newPage(); await p.goto('about:blank');
    await p.addScriptTag({ content: fs.readFileSync(path.join(ROOT, 'engine', 'bohemia_decode.js'), 'utf8') });
    await p.addScriptTag({ content: fs.readFileSync(path.join(ROOT, 'engine', 'bohemia_mp3_pieces.js'), 'utf8') });
    for (const [file, M] of [['squiggle.mp3', idx], ['squiggle_more.mp3', idx.more]]) {
      const ranges = {}; for (const [id, cl] of Object.entries(M.clips)) { const t = Object.values(cl).flat(); ranges[id] = [Math.min(...t.map(x => x[0])), Math.max(...t.map(x => x[0] + x[1]))]; }
      if (M.breaths) ranges['#breaths'] = [Math.min(...M.breaths.map(x => x[0])), Math.max(...M.breaths.map(x => x[0] + x[1]))];
      const b64 = fs.readFileSync(path.join(ROOT, 'slices', 'voice_heard', file)).toString('base64');
      const r = await p.evaluate(async ({ b64, ranges, onset, file }) => {
        const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer, out = { fams: {} };
        for (const [url, tag] of [['x/' + file, 'full'], ['slices/voice_heard/' + file, 'voices']]) {
          const AC = new OfflineAudioContext(1, 1, 44100), whole = await BOH_DECODE.decode(AC, bin.slice(0), url), F = BOH_PIECES.frames(bin);
          const wOn = BOH_PIECES.onsetIn(whole, 0, 0.01) - onset, c = await BOH_PIECES.calibrate(AC, bin, F, onset, url), wd = whole.getChannelData(0), sr = whole.sampleRate;
          out[tag] = { rate: sr, n: F.n, first: F.first, c: +c.toFixed(5) };
          for (const [id, [t0, t1]] of Object.entries(ranges)) {
            const s = BOH_PIECES.span(F, t0, t1), pc = await BOH_PIECES.piece(AC, bin, F, s[0], s[1], url), sh = BOH_PIECES.map(F, c, s[0]), pd = pc.getChannelData(0);
            let best = null;
            for (let lag = -3; lag <= 3; lag++) { let e = 0, ref = 0, mx = 0;
              for (let i = Math.round((t0 + wOn) * sr), j = Math.round((t0 + sh) * sr) + lag; i < Math.round((t1 + wOn) * sr) && j < pd.length; i++, j++) { if (j < 0) continue; const d = wd[i] - pd[j]; e += d * d; ref += wd[i] * wd[i]; mx = Math.max(mx, Math.abs(d)); }
              if (!best || e < best.e) best = { lag, e, ref, mx }; }
            const o = out.fams[id] || (out.fams[id] = {});
            o[tag] = { lag: best.lag, mx: +best.mx.toExponential(1), mb: +(pc.length * 4 / 1048576).toFixed(2) };
          }
        }
        return out;
      }, { b64, ranges, onset: M.onset, file });
      const fams = Object.entries(r.fams), exact = fams.filter(([, o]) => o.full.lag === 0 && o.full.mx < 1e-6).length, near = fams.filter(([, o]) => Math.abs(o.voices.lag) <= 1).length;
      leg(r.full.first === 1 && exact === fams.length, 'V2 ' + file + ': every family\'s piece at the file\'s rate is the whole decode sample for sample', exact + ' of ' + fams.length + ' exact, the Info frame left out ' + (r.full.first === 1) + ', ' + r.full.n + ' frames');
      leg(near === fams.length, 'V2 ' + file + ': at the voices\' 22.05 kHz every piece within one sample of the whole decode', near + ' of ' + fams.length + ', the place found ' + r.voices.c + ' s; pieces ' + fams.map(([, o]) => o.voices.mb).reduce((a, x) => a + x, 0).toFixed(1) + ' MB in all');
    }
  } finally { await b.close(); }

  /* V3 to V6: the real demo */
  const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await D.open();
  try {
    await d.toMap();
    await d.page.waitForFunction(() => typeof MUS !== 'undefined' && MUS.AC && window.SQUIGGLE && window.BOH_PIECES, null, { timeout: 60000 }).catch(() => null);
    await d.page.evaluate(() => { if (!SQUIGGLE.ready() && !SQUIGGLE.loading) SQUIGGLE.load(MUS.AC); });
    await d.page.waitForFunction(() => SQUIGGLE.ready() && !!SQUIGGLE.more, null, { timeout: 60000 }).catch(() => null);
    const SAY = ([who, text]) => { const v = BOH_VOICE.castVoice('face:' + who), h = window.squiggleSay(text, v, MUS.AC, MUS.AC.destination);
      try { if (h && h.stop) h.stop(); } catch (e) {} return h ? { recorded: !!h.recorded, family: h.family, waiting: h.waiting } : null; };
    const wait = ms => d.page.waitForTimeout(ms);
    const people = ['person_reds_1', 'person_cartel_2', 'person_blues_0', 'person_mob_3', 'person_church_1', 'person_network_2', 'person_trades_0', 'person_caravans_1', 'person_volunteers_2', 'person_remnants_0', 'person_homeless_1', 'person_colorful_3', 'person_anarchists_0', 'person_reds_4'];
    const first = await d.page.evaluate(SAY, [people[0], 'Work is on the board, the men wait at the posts.']); await wait(600);
    const again = await d.page.evaluate(SAY, [people[0], 'Hot one today.']); await wait(400);
    const h3 = await d.page.evaluate(() => ({ held: SQUIGGLE.held(), whole: BOH_DECODE.log.filter(x => /voice_heard\//.test(x.url || '') && x.s > 30).length, pieces: BOH_PIECES.log.length }));
    leg(!!first && first.recorded && !!again && again.recorded && !again.waiting && h3.whole === 0 && h3.held.mb < WHOLE_MB / 5,
      'V3 in the real demo: the first line recorded, his own family from his second line, no sheet decoded whole, under a fifth held',
      'first ' + JSON.stringify(first) + ', again ' + JSON.stringify(again) + ', held ' + JSON.stringify(h3.held) + ' (whole sheets ' + WHOLE_MB + ' MB), whole decodes ' + h3.whole);
    /* V4: fourteen people */
    const fams = [];
    for (const who of people) { const h = await d.page.evaluate(SAY, [who, 'Busy, busy.']); fams.push(h && h.family); await wait(150); const h2 = await d.page.evaluate(SAY, [who, 'Where is Chuy at?']); fams.push(h2 && h2.family); await wait(150); }
    const h4 = await d.page.evaluate(() => ({ held: SQUIGGLE.held(), cap: BOH_VOICE_RECORDED.NUM.FAMS_HELD }));
    leg(h4.held.families.length <= h4.cap && h4.held.mb < WHOLE_MB / 2 && new Set(fams.filter(Boolean)).size >= 6,
      'V4 fourteen people of many families: at most FAMS_HELD families held, under half the whole sheets', new Set(fams.filter(Boolean)).size + ' families spoke, ' + h4.held.families.length + ' held (cap ' + h4.cap + '), ' + h4.held.mb + ' MB');
    /* V5: one copy */
    const v5 = await d.page.evaluate(() => { const S2 = BOH_VOICE_RECORDED.make({ dir: 'voice_heard/', lead: true }).borrow(SQUIGGLE), before = BOH_PIECES.made;
      const h = S2.say('Busy, busy, carnal.', BOH_VOICE.castVoice('face:person_reds_1'), MUS.AC, MUS.AC.destination, null); try { if (h) h.stop(); } catch (e) {}
      return { said: !!h, own: Object.keys(S2.fams).length + Object.keys(S2.sheets).length, decoded: BOH_PIECES.made - before }; });
    leg(v5.said && v5.own === 0 && v5.decoded === 0, 'V5 one copy: a player that borrows speaks through the shell\'s families and decodes nothing of its own', JSON.stringify(v5));
    /* V6: the plant */
    const v6 = await d.page.evaluate(async () => { const keep = window.BOH_PIECES; window.BOH_PIECES = undefined;
      try { const S3 = BOH_VOICE_RECORDED.make({ dir: 'voice_heard/' }); await S3.load(MUS.AC); await (S3.moreLoading || Promise.resolve()); await S3.warm(MUS.AC, ['cand-2', 'am-46']);
        const h = S3.held(); return { mb: h.mb, whole: true };
      } finally { window.BOH_PIECES = keep; } });
    leg(v6.mb >= WHOLE_MB / 5, 'V6 PLANT: no piece decoder, the sheets decoded whole: V3\'s measure would go red on it', v6.mb + ' MB held (the two sheets whole, each counted once)');
    leg(d.errs.length === 0, 'no page error', d.errs[0]);
  } finally { await d.close().catch(() => {}); }
  console.log('\nTHE VOICES BY FAMILY: ' + P + ' passed, ' + F + ' failed');
  process.exit(F ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + e.message); process.exit(1); });
