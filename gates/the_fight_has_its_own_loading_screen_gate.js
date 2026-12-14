/* THE FIGHT HAS ITS OWN LOADING SCREEN  (the coordinator, 12/13/26; VAMILY rule 641, ask row 1148; a NEW RULING over rule 407)

   PAOLO 12/13: 'right now that overworld transition zooming in stuff honestly it just looks so ugly bro. It makes people confused
   like what's going on... rather than a proper just still of a loading screen, maybe even kind of GIF like we have for the loading
   screens... the coolest combat loading screen to really capture the feeling of Bohemia.'

   THE LEGS
     F1 THE HOOK: the shell's fight hand-over (BOHEMIA_ALPHA_0_9.html, and the demo cut from it) calls BohemiaFightLoad.show(d, go)
        BEFORE the zoom (BohemiaMotion.dive.down), and loads slices/bohemia_fight_drone.js
     F2 THE LOOPS: every reel (THE LAST POLICE DRONE, THE BOOK) has its tall and wide loop, twelve HD keys, ONE PICTURE A KEY
        (slices/fightload/<reel>_<view>_NN.webp, each the size its words file names: ask row 1162, 1536 x 864 wide, 864 x 1536 tall),
        and its own sound
     F6 A PHONE CAN HOLD IT (ask row 1168, Paolo 12/14: 'Yo the combat loading screen dont load frfr'): no picture the loading screen
        shows is over 2.5 million pixels (the HD sheets were 15.9 million, 64 MB decoded, and an iPhone painted nothing), the page asks
        for no sheet, and it waits for the first key to decode before the fight starts building
     F7 THE SITE SHIPS IT (ask row 1168): every file of every reel (slices/fightload/) is on the list the deploy copies
        (tools/bohemia_publish_list.js). In crashbox/ under names the code built, the words files never reached the site: the page
        fell back to the old strip's layout, which the HD sheets were not
     F8 IT HOLDS NOTHING BETWEEN FIGHTS (ask row 1171, Paolo 12/14: 'Settlements are havig problems loading now'): 12/14a decoded all
        twelve keys of the next reel at boot and held them all game (64 MB his towns needed); the boot asks only for the next reel's
        first key's bytes (prefetch, never decode), and once the screen leaves no picture of it is held (BohemiaFightLoad.held() 0)
     F3 THE WORDS: slices/fightload/<reel>.json carries every word the page draws for that reel, draft:true (words get an attempt,
        WORDS decides); the drone's also where the other crew's box rides in each of the twelve keys, both views
     F4 NOT A TIMER (rule 641 (b)): the UPLINK bar is lit by the build's real steps (stepsNow), and the cut waits for the board to be
        up (or the zoom's own 22 s limit), never for a clock
     F5 LIVE: the demo upright, a road fight for EACH reel: the screen is up at the hand-over, its picture moves, the fight is built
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
const NEED = { drone: ['unit', 'patrol', 'mode', 'zoom', 'dispatch', 'nounits', 'heat', 'uplink', 'lost', 'batt', 'where'], book: ['bets', 'closed'] };
function wordsOK(J, reel) {
  if (!J || !J.words || J.words.draft !== true) return false;
  if (!NEED[reel].every(k => typeof J.words[k] === 'string' && J.words[k].length)) return false;
  if (!['wide', 'tall'].every(v => J.frame && J.frame[v] && J.frame[v][0] > 0 && J.frame[v][1] > 0)) return false;
  return reel !== 'drone' || ['wide', 'tall'].every(v => J.box && Array.isArray(J.box[v]) && J.box[v].length === 12);
}
function timerFree(src) {
  return /O\.steps\(ST\.steps\)/.test(src) && /j < Math\.round\(n \/ 3 \* cells\.length\)/.test(src) && /j < Math\.round\(n \/ 3 \* marks\.length\)/.test(src)
    && /if \(!ST\.ready && ST\.steps >= 3\)/.test(src) && /\(ST\.ready \|\| timedOut\)/.test(src) && /t > 45000/.test(src);
}

(async () => {
  console.log('THE FIGHT HAS ITS OWN LOADING SCREEN (rule 641)');
  const alpha = read('slices/BOHEMIA_ALPHA_0_9.html'), demo = read('slices/BOHEMIA_DEMO.html');
  ok(hookOK(alpha), 'F1 the alpha hands the fight to the drone screen before the zoom, and loads it');
  ok(hookOK(demo), 'F1 the demo (cut from the alpha) does the same');
  const src = read('slices/bohemia_fight_drone.js');
  const REELS = (src.match(/var REELS = \[([^\]]*)\]/) || [, ''])[1].split(',').map(x => x.trim().replace(/'/g, '')).filter(Boolean);
  ok(REELS.length >= 2 && REELS.includes('drone') && REELS.includes('book'), 'F2 the page rolls its reels: ' + REELS.join(', '));
  const JS = {}, KEYSIZES = [];
  for (const reel of REELS) {
    let J = null; try { J = JSON.parse(read('slices/fightload/' + reel + '.json')); } catch (e) {}
    JS[reel] = J;
    for (const v of ['wide', 'tall']) {
      const fr = J && J.frame && J.frame[v];
      /* HD (ask row 1162): both reels at 1536 x 864 a key; ONE PICTURE A KEY (ask row 1168): twelve files a view, each exactly the key */
      const floor = v === 'wide' ? [1536, 864] : [864, 1536];
      const hd = fr && fr[0] >= floor[0] && fr[1] >= floor[1];
      const keys = []; for (let k = 0; k < 12; k++) { const f = path.join(ROOT, 'slices/fightload/' + reel + '_' + v + '_' + String(k).padStart(2, '0') + '.webp'); keys.push(fs.existsSync(f) ? webpSize(f) : null); }
      const bad = keys.map((q, k) => (!q || !fr || q.w !== fr[0] || q.h !== fr[1]) ? k : -1).filter(k => k >= 0);
      ok(hd && bad.length === 0, 'F2 ' + reel + ' ' + v + ': twelve HD keys, one picture a key, ' + (fr ? fr.join(' x ') : '?') + (bad.length ? ' (keys wrong or missing: ' + bad.join(' ') + ')' : ''));
      KEYSIZES.push(...keys.filter(Boolean).map(q => [reel + ' ' + v, q.w * q.h]));
    }
    ok(fs.existsSync(path.join(ROOT, 'slices/fightload/' + reel + '.mp3')), 'F2 ' + reel + ' has its sound');
    ok(wordsOK(J, reel), 'F3 ' + reel + ': every word the page draws, draft:true' + (reel === 'drone' ? ', and the box in all twelve keys of both views' : ''));
  }
  ok(timerFree(src), 'F4 the bar is the build\'s real steps and the cut waits on the board, never a clock');
  /* F6 A PHONE CAN HOLD IT: every picture in crashbox/ the loading screen can show, and what the page asks for */
  const MAXPX = 2500000;
  const phoneOK = (sizes, code) => sizes.length >= 48 && sizes.every(x => x[1] <= MAXPX) && /srcOf\(n, v, k\)/.test(code) && !/backgroundImage/.test(code)
    && /P\.first\.then\(start, start\)/.test(code) && /setTimeout\(start, 1500\)/.test(code);
  const sheets = fs.readdirSync(path.join(ROOT, 'slices/crashbox')).filter(f => /^fight_(drone|book)_(wide|tall)\.webp$/.test(f))
    .concat(fs.readdirSync(path.join(ROOT, 'slices/fightload')).filter(f => /^(drone|book)_(wide|tall)\.webp$/.test(f)));
  ok(phoneOK(KEYSIZES, src) && sheets.length === 0, 'F6 a phone can hold it: ' + KEYSIZES.length + ' keys, the biggest ' + (Math.max(0, ...KEYSIZES.map(x => x[1])) / 1e6).toFixed(2) + ' million pixels (at most ' + MAXPX / 1e6 + '), no sheet left (' + (sheets.join(' ') || 'none') + '), the first key decoded before the build');
  // PLANTED: each leg must go red on its own mutation
  ok(!hookOK(alpha.replace('BohemiaFightLoad.show(d, go)', 'false')), 'PLANTED the hook taken out turns F1 red');
  ok(!wordsOK(JS.drone && Object.assign({}, JS.drone, { words: Object.assign({}, JS.drone.words, { draft: false }) }), 'drone'), 'PLANTED the words made final turn F3 red');
  ok(!timerFree(src.replace('O.steps(ST.steps)', 'O.steps(t / 1000)')), 'PLANTED the bar run off the clock turns F4 red');
  ok(!phoneOK(KEYSIZES.concat([['the old drone sheet', 4608 * 3456]]), src), 'PLANTED the old 4608 x 3456 sheet back turns F6 red');
  /* F7 THE SITE SHIPS IT */
  let PUB = null; try { PUB = new Set(require(path.join(ROOT, 'tools/bohemia_publish_list.js')).compute().files); } catch (e) {}
  const WANT = fs.readdirSync(path.join(ROOT, 'slices/fightload')).map(f => 'slices/fightload/' + f);
  const shipped = (pub, want) => !!pub && want.length >= 2 * (12 * 2 + 2) && want.every(f => pub.has(f));
  const missing = PUB ? WANT.filter(f => !PUB.has(f)) : WANT;
  ok(shipped(PUB, WANT), 'F7 the site ships every reel file: ' + (WANT.length - missing.length) + ' of ' + WANT.length + ' on the deploy\'s list' + (missing.length ? ' (missing: ' + missing.slice(0, 3).join(' ') + ')' : ''));
  ok(!shipped(PUB, WANT.concat(['slices/crashbox/fight_drone.json'])), 'PLANTED a reel file the list does not carry turns F7 red');
  ok(!phoneOK(KEYSIZES, src.replace('P.first.then(start, start)', 'start()')), 'PLANTED the build started before the first key is decoded turns F6 red');
  const lean = (code) => /setTimeout\(function \(\) \{ prefetch\(NEXT\); \}, 6000\)/.test(code) && !/warm\(NEXT\)/.test(code) && /\n\s*release\(\);/.test(code)
    && !/for \(var j = 1; j < KEYS; j\+\+\) dec\(/.test(code);
  ok(lean(src), 'F8 it holds nothing between fights: the boot asks for one key\'s bytes, nothing is decoded ahead, every picture let go when the screen leaves');
  ok(!lean(src.replace('setTimeout(function () { prefetch(NEXT); }, 6000)', 'setTimeout(function () { warm(NEXT); }, 6000)')), 'PLANTED the twelve keys decoded at boot again turns F8 red');

  if (!NO_LIVE) for (const REEL of ['drone', 'book']) {
    const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    let d = null;
    try {
      d = await drive.open({ profile: 'phone_portrait', fog: false, arm: "window.__FIGHT_LOAD_REEL = '" + REEL + "';" });
      await d.page.evaluate((r) => { window.__FIGHT_LOAD_REEL = r; }, REEL);
      const errs = []; d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
      const seen = { up: 0, off: 0, keys: new Set(), maxSteps: 0, r: null, painted: 0 };
      let stop = false;
      const poll = (async () => {
        while (!stop) {
          try {
            const s = await d.page.evaluate(() => {
              const F = window.BohemiaFightLoad; if (!F) return null;
              const p = document.querySelector('#fdrone .pic');
              const im = p && p.childNodes[+p.getAttribute('data-k')];
              return { st: F.state(), bp: p ? p.getAttribute('data-k') : null, shown: !!(im && im.complete && im.naturalWidth > 0), r: F.last() };
            });
            if (s) {
              if (s.st !== 'off') { seen.up++; if (s.bp != null) seen.keys.add(s.bp); if (s.shown) seen.painted++; } else if (seen.up) seen.off++;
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
      ok(!!ff, 'F5 ' + REEL + ': a road fight was handed over and its board came up');
      ok(seen.up > 0 && (!seen.r || seen.r.reel === REEL), 'F5 ' + REEL + ': the screen covered the glass at the hand-over');
      ok(seen.keys.size >= 3, 'F5 ' + REEL + ': its picture moved (' + seen.keys.size + ' different keys seen)');
      ok(seen.painted > 0 && r.firstAt != null && r.buildAt >= r.firstAt, 'F6 ' + REEL + ': a decoded key was on the glass, and the build waited for the first (first key ' + r.firstAt + ' ms, build ' + r.buildAt + ' ms)');
      ok(seen.maxSteps >= 3 && r.readyMs > 0, 'F5 ' + REEL + ': the fight was built under it, every step seen (steps ' + seen.maxSteps + ', board up at ' + r.readyMs + ' ms)');
      ok(seen.off > 0 && r.cutMs >= r.readyMs && r.cutMs - r.readyMs <= 2000 + 200, 'F5 ' + REEL + ': it cut into the fight on the bar after the board was up (cut at ' + r.cutMs + ' ms)');
      ok(!r.timedOut, 'F5 ' + REEL + ': the board said it was up (no 45 s limit hit)');
      const held = await d.page.evaluate(() => window.BohemiaFightLoad && BohemiaFightLoad.held ? BohemiaFightLoad.held() : -1).catch(() => -2);
      ok(seen.off > 0 && held === 0, 'F8 ' + REEL + ': once the screen left, none of its pictures is held (' + held + ')');
      ok(errs.length === 0, 'F5 ' + REEL + ': no page error' + (errs.length ? ': ' + errs[0] : ''));
    } catch (e) {
      ok(false, 'F5 ' + REEL + ': the live leg ran: ' + String(e && e.message || e).slice(0, 200));
    }
    try { if (d) await d.close(); } catch (e) {}
  }
  console.log('=== ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
