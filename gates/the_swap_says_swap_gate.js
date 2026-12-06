#!/usr/bin/env node
/* ============================================================================
   GATE: THE SWAP SAYS SWAP (FIGHT SCREEN 8, 12/6/26; VAMILY rule 520(a), Paolo 12/6: 'Is it easy to switch weapons mid combat or is
   it painful or is it some tiny ass button?').
   MEASURED BEFORE (BUILD 12/6e, the demo): a weapon in a man's bag showed on the phone as a 24 point square with the bag's picture and
   '4 AP'; the word SWAP and the weapon's name lived only in a hover title, which a phone never shows; an empty bag said nothing anywhere.
   The real demo, a road fight met through the map's own contact, his turn (tools/bohemia_fight_screen_the_swap.js), upright and on its side:
     W1  EMPTY BAGS SHOW NOTHING: the start crew's bags as the crew screen hands them are empty, and the phone shows no swap
     W2  ONE SWAP IS A BIG WELL: a weapon in his bag stands in the phone's big row as a well as big as STRIKE, on top where it is
         drawn, its word SWAP, the weapon's name (the fight's own bagName) under it and its AP; when the big row already holds three of
         his weapon's and kit's own (RELOAD, STRIKE, SHIELD WALL) it is the wide well, saying the same
     W3  A SECOND SWAP SAYS IT TOO: with the big row full, the second bag's swap is a wide well in the skills, SWAP and its name
     W4  A FINGER ON SWAP SWAPS: the weapon in his hands is the bag's, his AP down by the swap's cost (rules.json ap.swap_item)
     C1  THE CREW SCREEN SAYS HOW TO PACK ONE: an empty bag slot says SPARE, and a tap on it says what SWAP does and its AP
     errors  no page error
     planted: SWAP_PLANT (the phone without the weapon's name or the wide well, the crew screen without SPARE): W2, W3, C1 red
   Run: node gates/the_swap_says_swap_gate.js      (about 3 minutes: three boots of the demo)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'fightswap-'));
const run = (tag, way, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_swap.js'), way, out], { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 420000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'swap.json'), 'utf8')); } catch (e) {} res(W); }); });
const why = (W) => !W ? 'no run' : W.noFight ? 'no fight' : W.noTurn ? 'no turn' : '';
const bagWells = (P) => P ? P.big.filter(b => /\bbag\b/.test(b.cls)).concat(P.skills.filter(b => /\bwide\b/.test(b.cls) || /swap/i.test(b.title))) : [];
const W1 = (W) => !!W && !!W.none && W.none.crew.every(m => m.bag === 0) && bagWells(W.none.phone).length === 0;
const W2 = (W) => { const O = W && W.one; if (!O || !O.phone) return false; const n = O.him.bag[0] && O.him.bag[0].name;
  const b = O.phone.big.find(x => /\bbag\b/.test(x.cls)), full = O.phone.big.length >= 3 && O.phone.big.every(x => !/\bbag\b/.test(x.cls));
  if (!b && full) { const wd = O.phone.skills.find(x => /\bwide\b/.test(x.cls)); return !!wd && wd.top && wd.word === 'SWAP' && !!n && wd.name === n && /\d+ AP|FREE/.test(wd.ap) && wd.w >= 1.8 * wd.h; }   /* the big row already three of the weapon's own: the wide well */
  const st = O.phone.big.find(x => /\bstrike\b/.test(x.cls));
  return !!b && b.top && b.word === 'SWAP' && !!n && b.name === n && /\d+ AP|FREE/.test(b.ap) && (!st || (b.w >= st.w - 0.5 && b.h >= st.h - 0.5)); };   /* as big as STRIKE beside it */
const W3 = (W) => { const T = W && W.two; if (!T || !T.phone) return false; const n2 = T.him.bag[1] && T.him.bag[1].name, wd = T.phone.skills.find(x => /\bwide\b/.test(x.cls));
  const wides = T.phone.skills.filter(x => /\bwide\b/.test(x.cls)), inBig = T.phone.big.filter(x => /\bbag\b/.test(x.cls) && x.word === 'SWAP');
  return inBig.length + wides.length === 2 && wides.every(x => x.top && x.word === 'SWAP' && !!x.name && x.w >= 1.8 * x.h) && wides.some(x => x.name === n2); };   /* two squares wide; with the big row full both are wide */
const W4 = (W) => { const P = W && W.press; return !!P && !!P.well && P.after.weapon === P.before.bag[0].id && P.before.weapon !== P.after.weapon && P.before.ap - P.after.ap === (W.cost && W.cost.value != null ? W.cost.value : W.cost); };
const C1 = (W) => { const C = W && W.crew; if (!C || !C.slots) return false; const bags = C.slots.filter(s => /^bag/.test(s.slot));
  return bags.length >= 2 && bags.every(s => /SPARE/.test(s.text)) && /SWAP/.test(C.said || '') && /\d+ AP/.test(C.said || ''); };
const say1 = (W) => W && W.one && W.one.phone ? (W.one.phone.big.map(b => b.word + (b.name ? ' ' + b.name : '') + (b.ap ? ' ' + b.ap : '') + ' ' + b.w + 'x' + b.h + (b.top ? '' : ' COVERED')).join(' | ') + '; his bag: ' + (W.one.him.bag[0] || {}).name) : why(W);
const say2 = (W) => W && W.two && W.two.phone ? ('big: ' + W.two.phone.big.map(b => b.word + (b.name ? ' ' + b.name : '')).join(' | ') + '; skills: ' + W.two.phone.skills.map(b => b.cls + ' ' + b.word + ' ' + b.name + ' ' + b.w + 'x' + b.h).join(' | ')) : why(W);
(async () => {
  const [U, S] = await Promise.all([run('phone', 'phone'), run('side', 'side')]);
  const P = await run('plant', 'phone', { SWAP_PLANT: '1' });
  for (const [tag, W] of [['upright', U], ['on its side', S]]) {
    check(W1(W), 'W1 empty bags show nothing (' + tag + ')', W && W.none ? 'his men: ' + W.none.crew.map(m => m.name + ' ' + m.bag + (m.handed ? ' handed' : ' kit')).join(', ') + '; swap wells ' + bagWells(W.none.phone).length : why(W));
    check(W2(W), 'W2 one swap is a big well (' + tag + ')', say1(W));
    check(W3(W), 'W3 a second swap says it too (' + tag + ')', say2(W));
    check(W4(W), 'W4 a finger on SWAP swaps (' + tag + ')', W && W.press ? (W.press.before.weapon + ' -> ' + W.press.after.weapon + ', AP ' + W.press.before.ap + ' -> ' + W.press.after.ap + ' (the swap costs ' + JSON.stringify(W.cost) + '): "' + W.press.after.say + '"') : why(W));
  }
  check(C1(U), 'C1 the crew screen says how to pack one', U && U.crew ? (U.crew.slots || []).filter(s => /^bag/.test(s.slot)).map(s => s.slot + ' "' + s.text + '"').join(', ') + '; a tap: "' + U.crew.said + '"' : why(U));
  const errs = [U, S].reduce((a, W) => a.concat((W && W.errs) || [], (W && W.crew && W.crew.errs) || []), []);
  check(!!U && !!S && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!P && !W2(P) && !W3(P) && !C1(P), 'planted', 'the phone without the name and the wide well, the crew screen without SPARE: W2 ' + say1(P).slice(0, 80) + '; W3 ' + say2(P).slice(0, 80) + '; C1 ' + (C1(P) ? 'GREEN' : 'red'));
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE SWAP SAYS SWAP: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
