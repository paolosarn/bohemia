#!/usr/bin/env node
/* BOHEMIA -- NEW SONG ONE (12/16/26, ask row 1279; VAMILY rules 488(b), 576, 664): THE END SCREEN, HEARD.
   Paolo 12/16, on a fight's success screen after a harvest: 'my sister says this song sounds too circus shit so yeah just know that'.
   The song he heard there (THE BUFFET, an accordion polka) went to quarantine; its answer is THE MAID STILL MAKES UP THE EMPTY ROOMS.
   This tool hears what the end screen plays OFF THE GAME'S OWN MUSIC BUS (an AudioWorklet after his slider, window.__MUSVOL, every
   sample kept), so 'it plays after a battle' is a sound and not a log line.

   HIS PHONE, NOT A FRESH ONE: on his phone every other street song has been heard in a long save and the new one never, so the
   rotation (engine/bohemia_every_song_in_turn.js) is seeded that way first; --plant seeds the new song as the one heard last instead
   (it must then NOT be the song after the battle, or the check is blind).

     node tools/bohemia_new_song_one_end_screen.js --quick [--plant] [--profile phone_portrait]
        a clean demo, the map's music on, then the fight's own end call (STING.play('win'), what every fight's end calls): seconds
     node tools/bohemia_new_song_one_end_screen.js --fight [--profile widescreen] [--out <dir>]
        his day-52 late save (the coordinator's tool's seeding), a real road fight on AUTO to its end screen, screenshots of it
   prints one JSON line: { swap, playing, switches, sr, raw } where raw is the heard music as 16-bit mono at sr.
   Gate: gates/the_25th_song_never_a_circus_gate.py. Record: records/BOHEMIA_NEW_SONG_ONE_THE_MAID_12_16_26.md. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.resolve(__dirname, '..');
const drive = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MAID = 'THE MAID STILL MAKES UP THE EMPTY ROOMS';
const A = process.argv.slice(2), arg = (k, d) => { const i = A.indexOf(k); return i >= 0 ? A[i + 1] : d; };
const FIGHT = A.includes('--fight'), PLANT = A.includes('--plant'), PROFILE = arg('--profile', FIGHT ? 'widescreen' : 'phone_portrait');
const OUT = arg('--out', fs.mkdtempSync(path.join(os.tmpdir(), 'new_song_one_')));
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8]];

/* the ear: every sample of the music after his slider, from the moment it is switched on */
const EAR = () => {
  const ac = MUS.AC, L = window.__NS1 = { sr: ac.sampleRate, on: false, ch: [], n: 0, max: ac.sampleRate * 20 };
  const src = "class R extends AudioWorkletProcessor{process(i){const c=i[0];if(c&&c[0])this.port.postMessage(c[0].slice(0));return true}};registerProcessor('ns1-ear',R)";
  return ac.audioWorklet.addModule(URL.createObjectURL(new Blob([src], { type: 'application/javascript' }))).then(() => {
    const w = new AudioWorkletNode(ac, 'ns1-ear'), z = ac.createGain(); z.gain.value = 0;
    window.__MUSVOL.connect(w); w.connect(z); z.connect(ac.destination);
    w.port.onmessage = ev => { if (L.on && L.n < L.max) { L.ch.push(ev.data); L.n += ev.data.length; } };
    return true;
  });
};
const SEED = ([MAID, plant]) => {
  const T = SONGTURN, keys = SONGFENCE.pool().map(c => T.keyOf(c)).filter(Boolean); let s = T.seq;
  keys.forEach(k => { if (k !== MAID) T.last[k] = ++s; });
  if (plant) T.last[MAID] = ++s; else delete T.last[MAID];
  T.seq = s; delete T.at[MAID];
  return { pool: keys.length, hasIt: keys.indexOf(MAID) >= 0 };
};
const COLLECT = () => {
  const L = window.__NS1; L.on = false; const a = new Int16Array(L.n); let o = 0;
  for (const c of L.ch) for (let i = 0; i < c.length; i++) a[o++] = Math.max(-32767, Math.min(32767, Math.round(c[i] * 32767)));
  let s = ''; const u = new Uint8Array(a.buffer); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  const lib = MUS.lib(), safe = x => JSON.parse(JSON.stringify(x, (k, v) => (v && typeof v === 'object' && v.window === v) ? '[x]' : v));
  return { sr: L.sr, b64: btoa(s), playing: lib[MUS.cur] && lib[MUS.cur].n, switches: safe((window.SONGBOOK && SONGBOOK.switches || []).slice(-3)) };
};

(async () => {
  const res = { profile: PROFILE, mode: FIGHT ? 'fight' : 'quick', plant: PLANT };
  let d = null;
  try {
    const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";   /* his late save's origin, both ways */
    d = await drive.open(Object.assign({ profile: PROFILE, fog: false, arm }, FIGHT ? { engage: false } : {}));
    const page = d.page, fr = d.fr, errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    if (FIGHT) {
      await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
      await fr.evaluate(([H]) => {
        localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
        try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
        DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
        loopSettleBats(44000, 'late save');
      }, [HIRES]);
    }
    await page.waitForFunction(() => typeof MUS !== 'undefined' && MUS.AC && MUS.AC.state === 'running' && MUS.playing && window.SONGTURN && window.SONGFENCE && window.STING && window.AFTERSONG && window.__MUSVOL, null, { timeout: 120000 });
    await page.waitForTimeout(1500);
    /* a road fight is off the town (a part of town plays its own song, rule 237(b)), so the quick check steps off it as the fight does */
    if (!FIGHT) { await fr.evaluate(drive.offTheTown).catch(() => null); await page.waitForTimeout(2500); res.where = await page.evaluate(() => window.PARTOFTOWN ? (PARTOFTOWN.faction || null) : 'no part of town'); res.wantBefore = await page.evaluate(() => window.PARTOFTOWN ? PARTOFTOWN.want() : null); }
    res.seed = await page.evaluate(SEED, [MAID, PLANT]);
    await page.evaluate(EAR);
    const n0 = await page.evaluate(() => AFTERSONG.swaps.length);
    if (FIGHT) {
      const ff = await drive.roadFightOffTheTown(d, null, 90000); if (!ff) throw new Error('no road fight');
      await page.waitForTimeout(2500);
      /* AUTO the way the fight gate turns it on (gates/one_fight_song_gate.js L5): a tap on the phone's AUTO alone left the formation
         waiting for FIGHT for five minutes (12/16) */
      await ff.evaluate(() => { FIGHT_UI.auto = true; }).catch(() => null);
    } else {
      /* ON THE OPEN ROAD: the clean demo starts in a random town and a part of town with its own song keeps it after a fight (rule
         237(b)), so the part of town is cleared in the same instant as the call (a road fight between towns; --fight is the real one),
         then the call a fight's end makes (the after-battle hook takes 'win' and 'loss' alike) */
      res.want = await page.evaluate(() => { const P = window.PARTOFTOWN; if (P) { P.faction = null; P.home = false; P.camp = false; P.tape = null; }
        const w = P ? P.want() : null; STING.play('win'); return w; });
    }
    const t0 = Date.now(); let swap = null;
    while (Date.now() - t0 < (FIGHT ? 300000 : 15000) && !swap) {
      swap = await page.evaluate(n0 => AFTERSONG.swaps.length > n0 ? JSON.parse(JSON.stringify(AFTERSONG.swaps[AFTERSONG.swaps.length - 1])) : null, n0).catch(() => null);
      if (!swap) await page.waitForTimeout(250);
    }
    res.swap = swap; res.secs_to_swap = +((Date.now() - t0) / 1000).toFixed(1);
    await page.evaluate(() => { window.__NS1.on = true; });
    await page.waitForTimeout(FIGHT ? 4000 : 2000);
    if (FIGHT) await page.screenshot({ path: path.join(OUT, PROFILE + '_end_screen.png') });
    await page.waitForTimeout(FIGHT ? 12000 : 10000);
    const got = await page.evaluate(COLLECT);
    const raw = path.join(OUT, PROFILE + (PLANT ? '_plant' : '') + '_heard.raw'); fs.writeFileSync(raw, Buffer.from(got.b64, 'base64')); delete got.b64;
    Object.assign(res, got, { raw, errs: errs.slice(0, 5) });
  } catch (e) { res.err = String(e && e.message || e).slice(0, 300); }
  finally { if (d) await d.close().catch(() => null); }
  console.log(JSON.stringify(res));
})();
