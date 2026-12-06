#!/usr/bin/env node
/* ============================================================================
   GATE: A HIT SAYS WHAT IT DID (FIGHT SCREEN 8, 12/6/26; VAMILY rule 517(a), ask row 926; Paolo 12/5: 'in Battle Brothers you're not
   seeing like a -12 damage done... I'm seeing -6, -12, that's not how Battle Brothers is... getting hit feels like you're getting hit by
   a truck').
   MEASURED BEFORE (BUILD 12/6g): the tag over a struck man said '-' + the health alone (slices/BOHEMIA_FIGHT.html numTag), so a blow
   that tore 45 off his helmet read '-12'; the attack event carried the armour too (COMBAT ELEVEN's THE HIT IS A TRUCK).
   The real demo, a road fight met through the map's own contact (tools/bohemia_fight_screen_the_hit_says.js), upright and on its side:
     H1  INTO THE HELMET: a blow laid on the fight's own queue (armour 45, health 12, the head) says both: the helmet's picture and -45,
         the heart and -12
     H2  INTO THE BODY: armour 30, health 6: the body armour's picture and -30, the heart and -6
     H3  INTO BARE SKIN: armour 0, health 9: the heart and -9 alone, never a '-0'
     H4  ON AUTO TO THE END: every tag the glass showed for a hit carries the health with the heart, and the armour with its picture when
         the blow took any; each one is the number of an attack event in the fight's own log (S.log) at that man
     errors  no page error
     planted: HIT_PLANT (the tag as it was, the health alone): H1, H2, H4 red
   Run: node gates/a_hit_says_what_it_did_gate.js      (about 3 minutes: three boots of the demo)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'hitsays-'));
const run = (tag, way, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_hit_says.js'), way, out], { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 480000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'hit.json'), 'utf8')); } catch (e) {} res(W); }); });
const why = (W) => !W ? 'no run' : W.noFight ? 'no fight' : W.noTurn ? 'no turn' : '';
const landed = (W, k) => { const S = W && W.staged && W.staged.find(s => s.blow.k === k); if (!S) return null; const t = S.tags.filter(x => x.hpPart || /^-\d+$/.test(x.text)).slice(-1)[0] || null; return { S, t }; };
const H = (W, k) => { const L = landed(W, k); if (!L || !L.t) return false; const b = L.S.blow, t = L.t;
  const hpOk = !!t.hpPart && t.hpPart.pic && t.hpPart.text === '-' + b.hp && +t.hp === b.hp && t.id === L.S.to.to;
  return b.armour > 0 ? hpOk && !!t.ar && t.ar.pic && t.ar.text === '-' + b.armour && +t.armour === b.armour && t.ar.head === b.head : hpOk && !t.ar && !/-0\b/.test(t.text); };
const Hsay = (W, k) => { const L = landed(W, k); return L ? ('laid armour ' + L.S.blow.armour + ', health ' + L.S.blow.hp + (L.S.blow.head ? ', the head' : '') + '; the tag "' + (L.t ? L.t.text : '(none)') + '"' + (L.t && L.t.ar ? ' (armour ' + (L.t.ar.head ? 'helmet' : 'body') + ' picture ' + L.t.ar.pic + ')' : '') + (L.t && L.t.hpPart ? ' (heart ' + L.t.hpPart.pic + ')' : '')) : why(W) || 'no staged blow'; };
const H4 = (W) => { const A = W && W.auto; if (!A || !A.over || !A.tags.length) return false;
  return A.tags.every(t => !!t.hpPart && t.hpPart.pic && (!t.ar || t.ar.pic) && A.blows.some(b => b.to === t.id && b.hp === +t.hp && (b.armour || 0) === (+t.armour || 0))); };
const H4say = (W) => { const A = W && W.auto; if (!A) return why(W) || 'no auto run'; const bad = A.tags.filter(t => !(t.hpPart && A.blows.some(b => b.to === t.id && b.hp === +t.hp && (b.armour || 0) === (+t.armour || 0))));
  return (A.over ? 'played to its end' : 'NOT OVER') + ': ' + A.tags.length + ' hit tags against ' + A.blows.length + ' landed blows, ' + A.tags.filter(t => t.ar).length + ' with the armour; ' + bad.length + ' unmatched' + (bad.length ? ' (' + bad.slice(0, 3).map(t => t.text).join(', ') + ')' : '') + '; e.g. ' + A.tags.slice(0, 4).map(t => '"' + t.text + '"').join(' '); };
(async () => {
  const [U, S] = await Promise.all([run('phone', 'phone'), run('side', 'side')]);
  const P = await run('plant', 'phone', { HIT_PLANT: '1' });
  for (const [tag, W] of [['upright', U], ['on its side', S]]) {
    check(H(W, 'helmet'), 'H1 into the helmet: the helmet and the heart (' + tag + ')', Hsay(W, 'helmet'));
    check(H(W, 'body'), 'H2 into the body: the armour and the heart (' + tag + ')', Hsay(W, 'body'));
    check(H(W, 'skin'), 'H3 into bare skin: the heart alone (' + tag + ')', Hsay(W, 'skin'));
    check(H4(W), 'H4 on AUTO every hit says what it did (' + tag + ')', H4say(W));
  }
  const errs = [U, S].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!U && !!S && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!P && !P.noFight && !H(P, 'helmet') && !H(P, 'body') && !H4(P), 'planted', 'the tag as it was (the health alone): H1 ' + Hsay(P, 'helmet').slice(0, 90) + '; H4 ' + H4say(P).slice(0, 90));
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nA HIT SAYS WHAT IT DID: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
