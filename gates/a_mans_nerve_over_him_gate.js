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
     N3  ON THE CARD (FIGHT SCREEN 9, FIGHT SCREEN 8's NEXT (1)): the fight page's card, his man and then one of theirs picked, at each state:
         the same mark pinned to the photo's top corner (#cnerve: the state, the picture, the word), none when STEADY
     N4  ON THE PHONE'S CARD: the real demo upright, a road fight, his turn: the phone's card pins the same mark to his photo at each state
     errors  no page error
     planted: NERVE_PLANT (the mark never drawn): N1 red; CARD_PLANT (the card's mark never set): N3 and N4 red
   RE-AIMED 12/11 by FIGHT SCREEN 13 and again 12/12 by FIGHT SCREEN 14 (VAMILY rule 605(h), the face): N2 lets a dog wear his nerve (DOGS ONE, rule 603), the nerve now the face's mouth and skin; N4
   reads the phone's card as soon as it carries the state, inside the same 700 ms (a man set FLEEING runs on his own, rule 516, and his
   turn passes to the next man about 0.7 s on: one read at 700 ms raced it, red 2 runs in 3 on a loaded box).
   Run: node gates/a_mans_nerve_over_him_gate.js      (about 4 minutes)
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
  return drawn.length >= 6 && states.size >= 3 && drawn.every(m => m.mark === m.state); };   /* COMBAT FOURTEEN (rule 591(c), Paolo 12/7, newest wins): a Steady man wears the quiet face too */
const N1say = (W) => W && W.marks ? W.marks.map(m => m.side[0] + ' ' + m.state + ' -> ' + (m.bars ? (m.mark || 'none') : 'off the glass')).join(', ') : 'no run';
const N3 = (W) => !!W && !!W.card && W.card.length >= 10 && W.card.every(c => !c.none && c.nv === c.state && c.pic && !!c.say && c.onFace);   /* COMBAT FOURTEEN: Steady's face too */
const N4 = (W) => !!W && !!W.card && W.card.length >= 5 && W.card.every(c => c.nv === c.state && c.pic && !!c.say && c.box && c.box[2] >= 8);
const cardSay = (W) => W && W.card ? W.card.map(c => (c.side ? c.side[0] + ' ' : '') + c.state + ' -> ' + (c.nv || 'none') + (c.onFace === false && c.nv ? ' (off the photo)' : '')).join(', ') : (W && W.noFight ? 'no fight' : 'no run');
(async () => {
  const [U, L, A, C] = await Promise.all([run('upright', ['staged', 'phone']), run('laptop', ['staged', 'laptop']), run('auto', ['auto', 'laptop']), run('card', ['card', 'laptop'])]);
  const [D, X, Y] = await Promise.all([run('demo', ['demo', 'phone']), run('plant', ['staged', 'laptop'], { NERVE_PLANT: '1' }), run('cardplant', ['card', 'laptop'], { CARD_PLANT: '1' })]);
  check(N1(U) && N1(L), 'N1 every state on him', 'upright: ' + N1say(U) + ' | laptop: ' + N1say(L));
  const F = A && A.frames;
  check(!!F && F.badN === 0 && F.n.marked > 0 && Object.keys(F.n.states).length >= 2, 'N2 on AUTO, every frame', F ? (F.n.frames + ' frames: ' + F.n.marked + ' man-frames off STEADY (' + JSON.stringify(F.n.states) + '), ' + F.n.steady + ' STEADY; ' + F.badN + ' wrong' + (F.badN ? ' e.g. ' + JSON.stringify(F.bad.slice(0, 3)) : '')) : 'no run');
  check(N3(C), 'N3 on the card', cardSay(C));
  check(N4(D), 'N4 on the phone\'s card', cardSay(D));
  const errs = [U, L, A, C, D].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!U && !!L && !!A && !!C && !!D && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!X && !N1(X), 'planted', 'the mark never drawn: ' + N1say(X).slice(0, 200) + ' (red)');
  check(!!Y && !N3(Y), 'planted card', 'the card\'s mark never set: ' + cardSay(Y).slice(0, 200) + ' (red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nA MAN\'S NERVE OVER HIM: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
