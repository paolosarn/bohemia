#!/usr/bin/env node
/* SOUND SWEEP ONE: HOW MUCH OF EACH LIVE BANK SOUND IS SAND (12/13/26, ask row 1138; the second votes' NO SAND, 32e: 'the noise RECIPE is
   dead... every sound in the module that leans on the shared noise band is suspect until re-heard').
   The shell's one dispatcher (playSFX) plays the bank (engine/bohemia_sfx.js, BOH_SFX.render) for every event no recording owns. Its
   render has two noise layers on top of the struck body: THE SNAP (a band-passed noise burst, v.trans) and THE GRIT (noise bedded into
   the body, v.grit). This renders every LIVE take of every event the game can ask for (the pool the dispatcher picks from, the takes he
   passed) twice in an OfflineAudioContext, as it is and with both noise layers off, and reports the share of its energy that is noise.
   node tools/bohemia_sound_sweep_one_sand.js [--out records/sound_sweep_one_12_13/sand.json] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const A = process.argv.slice(2), OUT = A.includes('--out') ? A[A.indexOf('--out') + 1] : path.join(ROOT, 'records/sound_sweep_one_12_13/sand.json');
(async () => {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await D.open({ bare: true });
  try {
    await d.page.waitForFunction(() => typeof BOH_SFX !== 'undefined' && typeof window.__sfxPool === 'function', null, { timeout: 120000 });
    const r = await d.page.evaluate(async () => {
      const evs = BOH_SFX.EVENTS.map(e => e.ev), out = [];
      const render = async (v) => { const sr = 44100, ctx = new OfflineAudioContext(1, Math.round(sr * 4), sr); BOH_SFX.render(v, ctx, ctx.destination, 0.01); const b = await ctx.startRendering(); const x = b.getChannelData(0); let e = 0, p = 0; for (let i = 0; i < x.length; i++) { e += x[i] * x[i]; const q = Math.abs(x[i]); if (q > p) p = q; } return { e, p }; };
      for (const ev of evs) {
        const pool = window.__sfxPool(ev);
        for (const key of pool) {
          const dot = key.lastIndexOf('.'), sib = key.slice(0, dot), i = +key.slice(dot + 1);
          let v = null; try { v = BOH_SFX.cook(sib, 5)[i]; } catch (e) {}
          if (!v) continue;
          const a = await render(v), b = await render(Object.assign({}, v, { trans: 0, grit: 0 }));
          out.push({ ev, take: key, trans: +(v.trans || 0).toFixed(2), grit: +(v.grit || 0).toFixed(2), mat: v.mat, noiseShare: a.e > 0 ? +Math.max(0, 1 - b.e / a.e).toFixed(3) : null, peakDb: +(20 * Math.log10(a.p || 1e-9)).toFixed(1) });
        }
        if (!pool.length) out.push({ ev, take: null, silent: true });
      }
      return out;
    });
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify(r, null, 1));
    const live = r.filter(x => x.take), sandy = live.filter(x => x.noiseShare >= 0.25);
    console.log('SAND: ' + live.length + ' live takes of ' + new Set(live.map(x => x.ev)).size + ' events; ' + sandy.length + ' are a quarter or more noise; events with no take: ' + r.filter(x => x.silent).map(x => x.ev).join(', '));
    for (const x of live.sort((a, b) => b.noiseShare - a.noiseShare).slice(0, 40)) console.log('  ' + (x.noiseShare * 100).toFixed(0).padStart(3) + '% noise  ' + x.take.padEnd(22) + ' trans ' + x.trans + ' grit ' + x.grit + ' ' + x.mat + ' peak ' + x.peakDb);
  } finally { await d.close(); }
  process.exit(0);
})();
