/* THE FIGHT HAS ITS OWN LOADING SCREEN  (the coordinator, 12/13/26; VAMILY rule 641, ask row 1148; a NEW RULING over rule 407)

   PAOLO 12/13: 'right now that overworld transition zooming in stuff honestly it just looks so ugly bro. It makes people confused
   like what's going on... rather than a proper just still of a loading screen, maybe even kind of GIF like we have for the loading
   screens... the coolest combat loading screen to really capture the feeling of Bohemia.'

   THE LEGS
     F1 THE HOOK: the shell's fight hand-over (BOHEMIA_ALPHA_0_9.html, and the demo cut from it) calls BohemiaFightLoad.show(d, go)
        BEFORE the zoom (BohemiaMotion.dive.down), and loads slices/bohemia_fight_drone.js
     F2 THE LOOP: slices/crashbox/fight_drone_wide.webp is 768 x (432 x 12) and fight_drone_tall.webp is 432 x (768 x 12): twelve keys
        a bar, the feeds' own strip shape (tools/bohemia_coordinator_the_last_police_drone.py makes them)
     F3 THE WORDS: slices/crashbox/fight_drone.json carries every word the page draws, draft:true (words get an attempt, WORDS
        decides), and where the other crew's box rides in each of the twelve keys, both views
     F4 NOT A TIMER (rule 641 (b)): the UPLINK bar is lit by the build's real steps (stepsNow), and the cut waits for the board to be
        up (or the zoom's own 22 s limit), never for a clock
     F5 LIVE: the demo upright, a road fight: the screen is up within a second of the hand-over, its picture moves, the fight is built
        under it, it leaves once the board is up (steps reached 3), on the bar (no more than one bar after the board), no page error
   PLANTED (each must turn its own leg red, every run): the hook taken out (F1), the words made final (F3), the bar run off the clock
   (F4).
     node gates/the_fight_has_its_own_loading_screen_gate.js [--no-live] */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.dirname(__dirname);
const NO_LIVE = process.argv.includes('--no-live');
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; console.log('  ok   ' + msg); } else { fail++; console.log('  FAIL ' + msg); } return !!c; };
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function webpSize(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
  const t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  if (t === 'VP8L') { const v = b.readUInt32LE(21); return { w: 1 + (v & 0x3fff), h: 1 + ((v >> 14) & 0x3fff) }; }
  if (t === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  return null;
}

function hookOK(shell) {
  const i = shell.indexOf('BohemiaFightLoad.show(d, go)'), j = shell.indexOf('BohemiaMotion.dive.down(d, go)');
  return i > 0 && j > 0 && i < j && /<script src="bohemia_fight_drone\.js"><\/script>/.test(shell);
}
function wordsOK(J) {
  const need = ['unit', 'patrol', 'mode', 'zoom', 'dispatch', 'nounits', 'heat', 'uplink', 'lost', 'batt', 'where'];
  if (!J || !J.words || J.words.draft !== true) return false;
  if (!need.every(k => typeof J.words[k] === 'string' && J.words[k].length)) return false;
  return ['wide', 'tall'].every(v => J.box && Array.isArray(J.box[v]) && J.box[v].length === 12);
}
function timerFree(src) {
  return /cells\[j\]\.className = j < Math\.round\(ST\.steps \/ 3 \* cells\.length\)/.test(src)
    && /if \(!ST\.ready && ST\.steps >= 3\)/.test(src) && /\(ST\.ready \|\| timedOut\)/.test(src) && /t > 22000/.test(src);
}

(async () => {
  console.log('THE FIGHT HAS ITS OWN LOADING SCREEN (rule 641)');
  const alpha = read('slices/BOHEMIA_ALPHA_0_9.html'), demo = read('slices/BOHEMIA_DEMO.html');
  ok(hookOK(alpha), 'F1 the alpha hands the fight to the drone screen before the zoom, and loads it');
  ok(hookOK(demo), 'F1 the demo (cut from the alpha) does the same');
  for (const [v, w, h] of [['wide', 768, 432], ['tall', 432, 768]]) {
    const f = path.join(ROOT, 'slices/crashbox/fight_drone_' + v + '.webp'), s = fs.existsSync(f) ? webpSize(f) : null;
    ok(s && s.w === w && s.h === h * 12, 'F2 the ' + v + ' loop is ' + w + ' x ' + h + ' x 12 keys' + (s ? ' (' + s.w + ' x ' + s.h + ')' : ' (missing)'));
  }
  ok(fs.existsSync(path.join(ROOT, 'slices/crashbox/fight_drone.mp3')), 'F2 its sound is there (slices/crashbox/fight_drone.mp3)');
  let J = null; try { J = JSON.parse(read('slices/crashbox/fight_drone.json')); } catch (e) {}
  ok(wordsOK(J), 'F3 every word the page draws, draft:true, and the box in all twelve keys of both views');
  const src = read('slices/bohemia_fight_drone.js');
  ok(timerFree(src), 'F4 the UPLINK bar is the build\'s real steps and the cut waits on the board, never a clock');
  // PLANTED: each leg must go red on its own mutation
  ok(!hookOK(alpha.replace('BohemiaFightLoad.show(d, go)', 'false')), 'PLANTED the hook taken out turns F1 red');
  ok(!wordsOK(J && Object.assign({}, J, { words: Object.assign({}, J.words, { draft: false }) })), 'PLANTED the words made final turn F3 red');
  ok(!timerFree(src.replace('cells[j].className = j < Math.round(ST.steps / 3 * cells.length)', 'cells[j].className = j < Math.round(t / 3000 * cells.length)')), 'PLANTED the bar run off the clock turns F4 red');

  if (!NO_LIVE) {
    const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    let d = null;
    try {
      d = await drive.open({ profile: 'phone_portrait', fog: false });
      const errs = []; d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
      const seen = { up: 0, off: 0, keys: new Set(), maxSteps: 0, r: null };
      let stop = false;
      const poll = (async () => {
        while (!stop) {
          try {
            const s = await d.page.evaluate(() => {
              const F = window.BohemiaFightLoad; if (!F) return null;
              const p = document.querySelector('#fdrone .pic');
              return { st: F.state(), bp: p ? p.style.backgroundPosition : null, r: F.last() };
            });
            if (s) {
              if (s.st !== 'off') { seen.up++; if (s.bp) seen.keys.add(s.bp); } else if (seen.up) seen.off++;
              if (s.r) { seen.r = s.r; seen.maxSteps = Math.max(seen.maxSteps, ...(s.r.steps || []).map(x => x[0]), 0); }
            }
          } catch (e) {}
          await new Promise(r => setTimeout(r, 90));
        }
      })();
      const ff = await drive.roadFightOffTheTown(d, null, 90000);
      const t0 = Date.now(); while (Date.now() - t0 < 30000 && !(seen.up && seen.off)) await new Promise(r => setTimeout(r, 200));
      stop = true; await poll;
      const r = seen.r || {};
      ok(!!ff, 'F5 a road fight was handed over and its board came up');
      ok(seen.up > 0, 'F5 the drone screen covered the glass at the hand-over');
      ok(seen.keys.size >= 3, 'F5 its picture moved (' + seen.keys.size + ' different keys seen)');
      ok(seen.maxSteps >= 3 && r.readyMs > 0, 'F5 the fight was built under it, every step seen (steps ' + seen.maxSteps + ', board up at ' + r.readyMs + ' ms)');
      ok(seen.off > 0 && r.cutMs >= r.readyMs && r.cutMs - r.readyMs <= 2000 + 200, 'F5 it cut into the fight on the bar after the board was up (cut at ' + r.cutMs + ' ms)');
      ok(!r.timedOut, 'F5 the board said it was up (no 22 s limit hit)');
      ok(errs.length === 0, 'F5 no page error' + (errs.length ? ': ' + errs[0] : ''));
    } catch (e) {
      ok(false, 'F5 the live leg ran: ' + String(e && e.message || e).slice(0, 200));
    }
    try { if (d) await d.close(); } catch (e) {}
  }
  console.log('=== ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
