/* THE BOSS'S FIRST SILENCE (SMALL TWO, 12/12/26; VAMILY rule 619(m)). Paolo: 'simple but I want it to feel so good: economic apocalypse,
   realistic and morbid.' THE RULE: when a boss fight starts, the fight song (rule 587) drops to a heartbeat for the first turn, then
   comes in. engine/bohemia_small_sounds.js in the shell: the fight's frame with NF.opts.boss holds the music on one gain after his
   slider (MUSVOL -> hold -> OUT) and loops a muffled heartbeat; the fight's second BOHEMIA_FIGHT_TURN (the first turn passed) lets the
   song in on the bar line. His slider and the dialogue duck are never written.
   LEGS:
     N1 THE HEARTBEAT: a lub-dub every HEART_BEATS beats at 120 BPM (the loop exactly that long), low (under 150 Hz) with the valves' knock a phone's speaker plays (8% or more above 150 Hz), the dub his PULSE's
        0.3125 s after the lub, nothing random
     D0 NOT A BOSS: a fight frame whose fight is not a boss's never holds the music
     D1 THE POT'S FIGHT, through the map's own door (cityHandOver, dressed by BohemiaBosses.dress): the music held (the hold's gain under
        0.05, the music after it measured near silence) and the heartbeat sounding (its own measure over the music's), his slider untouched
     D2 THE FIRST TURN PASSES (AUTO tapped on the fight, a real tap): the song comes in (why 'turn', after two turn calls), the hold back to
        full within the bar, the heartbeat gone; his slider untouched; nothing threw
   PLANTED (--plant): window.__BOSS_SILENCE_OFF: D1 red.
   node gates/the_boss_first_silence_gate.js [--plant] [--no-page] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), NOPAGE = process.argv.includes('--no-page');
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
const SS = require(path.join(ROOT, 'engine/bohemia_small_sounds.js'));

function nodeLegs() {
  const sr = 48000, h = SS.heart(sr), f = SS.features(h, sr);
  let lubAt = 0, dubAt = 0, m0 = 0, m1 = 0; for (let i = 0; i < h.length; i++) { const v = Math.abs(h[i]), t = i / sr; if (t < 0.25 && v > m0) { m0 = v; lubAt = t; } if (t >= 0.25 && t < 0.6 && v > m1) { m1 = v; dubAt = t; } }
  const src = fs.readFileSync(path.join(ROOT, 'engine/bohemia_small_sounds.js'), 'utf8');
  ok('N1 THE HEARTBEAT: a loop of ' + (h.length / sr).toFixed(3) + ' s (' + SS.HEART_BEATS + ' beats at 120), ' + Math.round(f.zcPerS / 2) + ' Hz (' + Math.round(f.phone * 100) + '% where a phone speaker plays), the dub ' + (dubAt - lubAt).toFixed(3) + ' s after the lub',
    Math.abs(h.length / sr - SS.HEART_BEATS * 0.5) < 0.002 && f.zcPerS / 2 < 150 && f.phone >= 0.08 && Math.abs((dubAt - lubAt) - 0.3125) < 0.05 && !/Math\.random/.test(src));
}

async function demoLegs() {
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const d = await S.demo('phone_portrait'), fr = d.fr, P = d.page;
  try {
    await S.waitFor(() => P.evaluate(() => !!(window.__BOSS_SILENCE && typeof MUS !== 'undefined' && MUS.AC && MUS.MUSVOL)), 30000);
    if (PLANT) await P.evaluate(() => { window.__BOSS_SILENCE_OFF = true; });
    const vol0 = await P.evaluate(() => MUS.MUSVOL.gain.value);
    /* D0: a fight frame that is not a boss's */
    const e0 = await P.evaluate(async () => { const n0 = __BOSS_SILENCE.engaged, o0 = NF.opts; NF.opts = { kind: 'street' }; const f = document.createElement('div'); f.id = 'fightFrame'; f.style.display = 'none'; document.body.appendChild(f);
      await new Promise(r => setTimeout(r, 450)); const on = __BOSS_SILENCE.on, n1 = __BOSS_SILENCE.engaged; f.remove(); NF.opts = o0; await new Promise(r => setTimeout(r, 250)); return { on, held: n1 - n0 }; });
    ok('D0 NOT A BOSS: a fight that is not a boss\'s held the music ' + e0.held + ' times', e0.held === 0 && !e0.on);
    /* D1: THE POT, through the map's own door */
    const boss = await fr.evaluate(() => { try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {}
      const r = (BohemiaBosses.data().bosses || [])[0]; const msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: r.n, draft: true, why: 'boss:' + r.n, at: { gx: city.x | 0, gy: city.y | 0 }, roster: [] };
      BohemiaBosses.dress(msg, { n: r.n }); return { n: r.n, sent: !!cityHandOver(msg), boss: !!msg.boss }; });
    let ff = null;
    for (let i = 0; i < 160 && !ff; i++) { await S.sleep(500); const h = await P.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
    /* the music measured after the hold, and the heartbeat on its own bus (analysers hung on, nothing re-routed) */
    const tap = await P.evaluate(() => { const B = __BOSS_SILENCE, AC = MUS.AC; window.__GATE_AN = {};
      if (B.hold) { const a = AC.createAnalyser(); a.fftSize = 2048; B.hold.connect(a); __GATE_AN.music = a; }
      if (B.heartBus) { const a = AC.createAnalyser(); a.fftSize = 2048; B.heartBus.connect(a); __GATE_AN.heart = a; }
      return { on: B.on, hold: B.hold ? B.hold.gain.value : null, heart: B.heartBus ? B.heartBus.gain.value : null, turns: B.turns, opts: !!(NF.opts && NF.opts.boss), ac: AC.state }; });
    const rms = () => P.evaluate(async () => { const out = { music: 0, heart: 0 }, A = window.__GATE_AN || {}; for (let k = 0; k < 12; k++) { for (const n of ['music', 'heart']) { const a = A[n]; if (!a) continue; const b = new Float32Array(a.fftSize); a.getFloatTimeDomainData(b); let s = 0; for (const v of b) s += v * v; out[n] = Math.max(out[n], Math.sqrt(s / b.length)); } await new Promise(r => setTimeout(r, 80)); } return out; });
    const r1 = await rms();
    ok('D1 ' + boss.n + '\'S FIGHT (the boss ' + boss.boss + ', handed ' + boss.sent + ', on the board ' + !!ff + '): the music held ' + tap.on + ' (hold ' + (tap.hold == null ? '-' : tap.hold.toFixed(3)) + ', measured ' + r1.music.toFixed(4) + '), the heartbeat ' + (tap.heart == null ? '-' : tap.heart.toFixed(2)) + ' (measured ' + r1.heart.toFixed(4) + '), turns told ' + tap.turns + ', the audio ' + tap.ac,
      !!ff && tap.on && tap.hold != null && tap.hold < 0.05 && tap.heart > 0.1 && r1.music < 0.002 && (tap.ac !== 'running' || r1.heart > r1.music));
    /* D2: the first turn passes: AUTO, a real tap */
    if (ff) { const b = await ff.$('#bauto'); if (b) { const bb = await b.boundingBox(); if (bb) await P.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } }
    let st = null; for (let i = 0; i < 120; i++) { await S.sleep(500); st = await P.evaluate(() => ({ on: __BOSS_SILENCE.on, why: __BOSS_SILENCE.why, turns: __BOSS_SILENCE.turns, log: __BOSS_SILENCE.log.slice(-2) })); if (!st.on && st.why) break;
      if (i % 20 === 19 && ff) await ff.evaluate(() => { try { if (!UI.auto) document.getElementById('bauto').click(); } catch (e) {} }).catch(() => {}); }
    await S.sleep(2600);
    const after = await P.evaluate(() => ({ hold: __BOSS_SILENCE.hold ? __BOSS_SILENCE.hold.gain.value : null, heart: __BOSS_SILENCE.heartBus ? __BOSS_SILENCE.heartBus.gain.value : null, vol: MUS.MUSVOL.gain.value }));
    const errs = d.errs.filter(e => /small_sounds|boss_silence|heart/i.test(e));
    ok('D2 THE FIRST TURN PASSES: the song came in (' + (st && st.why) + ', after ' + (st && st.turns) + ' turn calls, held ' + (st && st.log && st.log.length ? Math.round((st.log[st.log.length - 1].held || 0) / 100) / 10 : '?') + ' s); the hold ' + (after.hold == null ? '-' : after.hold.toFixed(2)) + ', the heartbeat ' + (after.heart == null ? '-' : after.heart.toFixed(3)) + '; his slider ' + vol0 + ' -> ' + after.vol + '; errors ' + errs.length,
      !!st && st.why === 'turn' && st.turns >= 2 && after.hold > 0.95 && (after.heart == null || after.heart < 0.01) && after.vol === vol0 && !errs.length, errs.slice(0, 2).join(' | '));
  } finally { try { await d.close(); } catch (e) {} }
}

(async () => {
  console.log('THE BOSS\'S FIRST SILENCE (rule 619(m))' + (PLANT ? ' -- PLANTED' : ''));
  nodeLegs();
  if (!NOPAGE) await demoLegs();
  console.log((fail ? 'RED' : 'GREEN') + ': ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
