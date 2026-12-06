#!/usr/bin/env node
/* ============================================================================
   GATE: A MAN'S NERVE OVER HIM (FIGHT SCREEN 8, 12/6/26; FIGHT SCREEN 6's and 7's NEXT (1); the routine of 12/1: 'make a 10 to 13 man
   fight read clear and punchy on a phone (who is who, who is hurt, whose turn)').
   MEASURED BEFORE (BUILD 12/6zd): a man's morale showed as a word popped once when it changed and a fleeing man drawn faint; nothing stayed.
   tools/bohemia_fight_screen_the_nerve.js:
     N1  EVERY STATE ON HIM: the fight page, two of his and two of theirs at each of CONFIDENT, WAVERING, BREAKING, FLEEING, the rest STEADY:
         every man drawn with his bars carries the mark of his own state right of them; a STEADY man none (upright and on a laptop)
     N2  ON AUTO, EVERY FRAME: 40 s of a real fight on AUTO: every man drawn with his bars, every frame, wears the mark of the state he is in
         (none when STEADY), and the fight moved men off STEADY
     errors  no page error
     planted: NERVE_PLANT (the mark never drawn): N1 red
   Run: node gates/a_mans_nerve_over_him_gate.js      (about 2 minutes)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'nerve-'));
const run = (tag, args, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_nerve.js')].concat(args, [out]), { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 300000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'nerve.json'), 'utf8')); } catch (e) {} res(W); }); });
const N1 = (W) => { if (!W || !W.marks) return false; const drawn = W.marks.filter(m => m.bars);
  const states = new Set(drawn.filter(m => m.state !== 'Steady').map(m => m.state));
  return drawn.length >= 6 && states.size >= 3 && drawn.every(m => m.state === 'Steady' ? m.mark === null : m.mark === m.state); };
const N1say = (W) => W && W.marks ? W.marks.map(m => m.side[0] + ' ' + m.state + ' -> ' + (m.bars ? (m.mark || 'none') : 'off the glass')).join(', ') : 'no run';
(async () => {
  const [U, L, A] = await Promise.all([run('upright', ['staged', 'phone']), run('laptop', ['staged', 'laptop']), run('auto', ['auto', 'laptop'])]);
  const X = await run('plant', ['staged', 'laptop'], { NERVE_PLANT: '1' });
  check(N1(U) && N1(L), 'N1 every state on him', 'upright: ' + N1say(U) + ' | laptop: ' + N1say(L));
  const F = A && A.frames;
  check(!!F && F.badN === 0 && F.n.marked > 0 && Object.keys(F.n.states).length >= 2, 'N2 on AUTO, every frame', F ? (F.n.frames + ' frames: ' + F.n.marked + ' man-frames off STEADY (' + JSON.stringify(F.n.states) + '), ' + F.n.steady + ' STEADY; ' + F.badN + ' wrong' + (F.badN ? ' e.g. ' + JSON.stringify(F.bad.slice(0, 3)) : '')) : 'no run');
  const errs = [U, L, A].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!U && !!L && !!A && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!X && !N1(X), 'planted', 'the mark never drawn: ' + N1say(X).slice(0, 200) + ' (red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nA MAN\'S NERVE OVER HIM: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
