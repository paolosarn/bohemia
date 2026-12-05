#!/usr/bin/env node
/* ============================================================================
   GATE: THE FIGHT'S KEYS AND THE PHONE'S THREE (FIGHT SCREEN 7, 12/5/26; VAMILY rule 515(c), Paolo 12/5, NOTE 14: 'cycling through the
   combat is really annoying in my game because when I play on the laptop on my shit, I can press spacebar, I can press R to end the
   round once everyone I wanted to do anything... we gotta find a way to do that on phone').
   MEASURED BEFORE (BUILD 12/4zzt, the demo): on a laptop space, Enter and R already reached the fight from the game's page (UI's
   __BATTLE_BROTHERS_KEYS__ hands them in), Tab did nothing in the fight (the browser walked the focus); the phone had END TURN (the big
   button) and WAIT, and no END ROUND anywhere: not on the phone, not on the fight's own bar.
   The real demo, a road fight met through the map's own contact, his turn by his hand (tools/bohemia_fight_screen_the_keys.js):
     K1  SPACE waits this man (the focus on the game's page, where a tap on the phone leaves it)
     K2  TAB opens the sheet on the next of his men (a fighter, never the camp) and the camera goes to him; Tab again the next one;
         Shift+Tab the one before; the browser's focus never walks
     K3  ESC shuts the sheet
     K4  R asks once (the line on the glass says so, the round goes on), R again ends the round: his men skip to the next
     K5  ENTER ends this man's turn
     P1  THE PHONE carries the turn's three, each on top where it is drawn: END TURN (the big button says it), WAIT, END ROUND, in that
         order before RETREAT and AUTO, END ROUND as big as WAIT
     P2  A FINGER ON END ROUND asks once (the line says tap again, the phone's END ROUND lit and saying AGAIN?), the round goes on; a
         second finger ends the round
     P3  A FINGER ON WAIT waits this man;  P4  A FINGER ON END TURN ends his turn
     P5  HIS FACE ON THE CARD is a face when his face strip arrives after the card was painted (the strips taken away, the card painted
         empty, the strips back): the fight's card and the phone's copy lit (MEASURED BEFORE: RAUL's card an empty frame all fight on
         the demo, painted once before his face strip arrived)
     errors  no page error in either run
     planted: KEYS_PLANT (Tab unbound, the round's door never asks, the face never drawn again, the phone without END ROUND): K2, K4,
         P1, P2 and P5 red
   Run: node gates/the_fight_keys_gate.js      (about 5 minutes: four boots of the demo)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'fightkeys-'));
const run = (tag, way, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_keys.js'), way, out], { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 420000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'keys.json'), 'utf8')); } catch (e) {} res(W); }); });
const K2 = (W) => { const T = W && W.tab; if (!T) return false; const two = T.before.his >= 2, a = T.tab1.peek, b = T.tab2.peek, c = T.back.peek;
  return T.tab1.sheet && !!a && a.side === 'you' && a.fighter && (!two || (!!b && b.side === 'you' && b.id !== a.id && !!c && c.id === a.id)) && String(T.tab1.cam) !== String(T.before.cam) && T.focusAfter === 'BODY'; };
const K2say = (W) => { const T = W && W.tab; return T ? ('tab ' + (T.tab1.peek && T.tab1.peek.name) + ', tab ' + (T.tab2.peek && T.tab2.peek.name) + ', shift+tab ' + (T.back.peek && T.back.peek.name) + ' of his ' + T.before.his + '; camera ' + T.before.cam + ' -> ' + T.tab1.cam + '; focus ' + T.focusAfter) : 'no tab run'; };
const K4 = (W, re) => { const R = W && W.round; return !!R && re.test(R.once.say) && R.once.round === R.before.round && R.once.endRound === null && R.twice.endRound === R.before.round && (R.later.round > R.before.round || R.later.over); };
const K4say = (W) => { const R = W && W.round; return R ? ('once: "' + R.once.say + '", round ' + R.once.round + '; again: ended round ' + R.twice.endRound + ', round ' + R.before.round + ' -> ' + R.later.round) : 'no round run'; };
const P1 = (W) => { const P = W && W.phone0; if (!P) return false; const i = P.cmds.indexOf('wait'), j = P.cmds.indexOf('round'), k = P.cmds.indexOf('flee');
  return !!P.go && P.go.top && /END TURN/.test(P.go.text) && !!P.wait && P.wait.top && !!P.round && P.round.shown && P.round.top && P.cmds[0] === 'go' && i > 0 && j === i + 1 && k > j && P.round.w >= P.wait.w - 0.5 && P.round.h >= P.wait.h - 0.5; };
const P1say = (W) => { const P = W && W.phone0; return P ? ('order ' + P.cmds.join(' ') + '; END TURN "' + (P.go && P.go.text) + '", WAIT ' + (P.wait && P.wait.w + 'x' + P.wait.h) + ', END ROUND ' + (P.round ? P.round.w + 'x' + P.round.h + (P.round.top ? ' on top' : ' covered') : 'none')) : 'no phone run'; };
const P2 = (W) => { const R = W && W.round; return !!R && R.tapped1 && R.tapped2 && /tap again/i.test(R.once.say) && R.phoneOnce && R.phoneOnce.on && /AGAIN/.test(R.phoneOnce.note) && R.once.round === R.before.round && R.twice.endRound === R.before.round && (R.later.round > R.before.round || R.later.over); };
const P2say = (W) => { const R = W && W.round; return R ? ('finger once: "' + R.once.say + '", the phone\'s END ROUND ' + (R.phoneOnce && R.phoneOnce.on ? 'lit ' + R.phoneOnce.note : 'dark') + '; again: round ' + R.before.round + ' -> ' + R.later.round) : 'no END ROUND run'; };
(async () => {
  /* two boots at a time: four at once starve the enemy's turns on a small box (measured: the round's end read 15 s late) */
  const [L, P] = await Promise.all([run('laptop', 'laptop'), run('phone', 'phone')]);
  const [LP, PP] = await Promise.all([run('lplant', 'laptop', { KEYS_PLANT: '1' }), run('pplant', 'phone', { KEYS_PLANT: '1' })]);
  check(!!L && !!L.space && L.space.waited && L.focus === 'BODY', 'K1 space waits', L && L.space ? (L.space.before.who + ' -> ' + L.space.after.who + ', the focus on ' + L.focus) : 'no laptop run' + (L && (L.noFight ? ' (no fight)' : L.noTurn ? ' (no turn)' : '')));
  check(K2(L), 'K2 Tab is the next man', K2say(L));
  check(!!L && !!L.tab && L.tab.back.sheet && !L.tab.esc.sheet, 'K3 Esc shuts the sheet', L && L.tab ? 'sheet ' + L.tab.back.sheet + ' -> ' + L.tab.esc.sheet : 'no tab run');
  check(K4(L, /Press R again/), 'K4 R asks once, R again ends the round', K4say(L));
  check(!!L && !!L.enter && L.enter.ended, 'K5 Enter ends the turn', L && L.enter ? L.enter.before.who + ' -> ' + L.enter.after.who : 'no enter run');
  check(P1(P), 'P1 the phone carries the turn\'s three', P1say(P));
  check(P2(P), 'P2 a finger on END ROUND asks once, again ends it', P2say(P));
  check(!!P && !!P.wait && P.wait.tapped && P.wait.waited, 'P3 a finger on WAIT waits', P && P.wait ? P.wait.before.who + ' -> ' + P.wait.after.who : 'no wait run');
  check(!!P && !!P.endTurn && P.endTurn.tapped && P.endTurn.ended && /END TURN/.test(P.endTurn.label || ''), 'P4 a finger on END TURN ends the turn', P && P.endTurn ? '"' + P.endTurn.label + '" ' + P.endTurn.before.who + ' -> ' + P.endTurn.after.who : 'no end turn run');
  const P5 = (W) => !!W && !!W.face && W.faceEmpty != null && W.faceEmpty < 0.45 && W.face.fight >= 0.45 && W.face.phone >= 0.45;
  const P5say = (W) => W && W.face ? ('painted before his strip: lit ' + W.faceEmpty + '; the strip arrived: ' + W.face.who + '\'s face lit ' + W.face.fight + ' on the fight\'s card, ' + W.face.phone + ' on the phone\'s, drawn ' + W.face.drawn + ' times') : 'no face read';
  check(P5(P), 'P5 his face on the card is a face', P5say(P));
  const errs = [L, P].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!L && !!P && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!LP && !!PP && !K2(LP) && !K4(LP, /Press R again/) && !P1(PP) && !P2(PP) && !P5(PP), 'planted', 'Tab unbound, the round never asked, the face never drawn again, the phone without END ROUND: K2 ' + K2say(LP).slice(0, 90) + '; K4 ' + K4say(LP).slice(0, 90) + '; P1 ' + P1say(PP).slice(0, 90) + '; P5 ' + P5say(PP) + ' (all red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE FIGHT\'S KEYS AND THE PHONE\'S THREE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
