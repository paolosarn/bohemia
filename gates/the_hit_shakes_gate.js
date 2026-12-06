#!/usr/bin/env node
/* ============================================================================
   GATE: THE HIT SHAKES THE GLASS (FIGHT SCREEN 7, 12/5/26; VAMILY rule 515(a), Paolo 12/5, NOTE 14: 'it doesn't feel like there's
   enough weight between the weapon types... The screen doesn't shake a little bit'; the rule: 'a small screen shake on a hit, bigger on
   a heavy one, short, and off with the settings' shake switch').
   MEASURED BEFORE (BUILD 12/4zzt, the fight page on a laptop, four of his on AUTO for 25 s): the punch's kick moved the glass on 14
   stretches, ten of them 1 to 3 points for 50 ms, along the blow only; no shake, no switch; and every jolting frame was drawn from
   scratch (twelve a side at the far stop at 4x: 145 ms a frame against 48 still).
   (tools/bohemia_fight_screen_the_shake.js):
     S1  EVERY BLOW HE SEES SHAKES: on AUTO for 25 s, laptop and phone, a shake laid for at least four of five landed blows, at least three
     S2  A BIT MORE ON A HEAVY ONE: the heaviest shake laid is bigger and longer than the lightest (the punch's own severity)
     S8  HIS PHONE SHAKES AS BIG TO HIS EYE (FIGHT SCREEN 8, EYES SIX: the phone's 7.6 px unchanged): a touch glass's shake scale is at least
         ours.the_hit_shakes.touch_floor and every shake laid on the phone at least light_px times it; the laptop keeps its short side
     S9  THE SWITCH BY HIS FINGER (FIGHT SCREEN 8, EYES SIX: unwalked): the real demo, a road fight: fingers on the phone's SETTINGS, SHAKE,
         BACK TO THE GAME: OFF, three blows, the glass never moves; ON again, three blows, it moves
     S3  ALWAYS SHORT AND SMALL: every stretch the glass moves lasts at most 0.6 s, its peak within ours.the_hit_shakes.cap_px at the glass
     S4  SHAKE OFF: the settings saved SHAKE off, blows land and the glass never moves
     S5  THE SWITCH: the demo's settings card has SHAKE (ON); a click turns it OFF (saved, the fight's door says no), LESS motion says OFF,
         FULL motion brings it back
     S7  A HEAVY WEAPON SHAKES BIG: every shake knows what hit (ARMORY 6's hits_as), and a blow from a kind ours.weapon_kinds calls
         'big' shakes at least as a blow of big_floor: the same 3-health blow through the fight's own punchLand, his heavy weapon against a
         lighter one, the heavy bigger and longer
     S6  IT COSTS NO FRAMES: twelve a side at the far stop, the CPU slowed four times: a shaking frame drawn within 15% of a still one
         (the old way, the jolt drawn into everything, printed beside it), the page's own frames a second shaking at least 85% of still
     errors  no page error
     planted: SHAKE_PLANT (shakeAt lays nothing: the old kick alone): S1 and S2 red
   Run: node gates/the_hit_shakes_gate.js      (about 4 minutes: six boots)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'hitshakes-'));
const Q = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')).the_hit_shakes.value;
const run = (tag, args, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_shake.js')].concat(args, [out]), { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 300000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'shake.json'), 'utf8')); } catch (e) {} res(W); }); });
const s1 = (W) => !!W && W.laid && W.laid.length >= 3 && W.laid.length >= W.punches * 0.8;
const s1say = (W) => W ? (W.laid.length + ' shakes for ' + W.punches + ' blows, glass ' + W.glass.join('x')) : 'no run';
const s2 = (W) => { if (!W || !W.laid || W.laid.length < 2) return false; const L = W.laid.slice().sort((a, b) => a.sev - b.sev), lo = L[0], hi = L[L.length - 1]; return hi.sev > lo.sev && hi.amp > lo.amp && hi.dur > lo.dur; };
const s2say = (W) => { if (!W || !W.laid || !W.laid.length) return 'none laid'; const L = W.laid.slice().sort((a, b) => a.sev - b.sev), lo = L[0], hi = L[L.length - 1]; return 'lightest sev ' + lo.sev + ': ' + lo.amp + ' pt for ' + lo.dur + ' ms; heaviest sev ' + hi.sev + ': ' + hi.amp + ' pt for ' + hi.dur + ' ms'; };
const capOf = (W) => Q.cap_px * (W.scale != null ? W.scale : Math.max(Q.glass_scale[0], Math.min(Q.glass_scale[1], Math.min(W.glass[0], W.glass[1]) / Q.glass_pt)));   /* the page's own shakeScale (FIGHT SCREEN 8) */
const s3 = (W) => !!W && W.runs && W.runs.length > 0 && W.runs.every(r => r.ms <= 600) && W.max <= capOf(W) + 0.6;
const s3say = (W) => W ? ('longest ' + Math.max(0, ...W.runs.map(r => r.ms)) + ' ms over ' + W.runs.length + ' stretches, peak ' + W.max + ' pt (cap ' + capOf(W).toFixed(1) + ')') : 'no run';
(async () => {
  const [L, P, O] = await Promise.all([run('lap', ['fight', 'laptop']), run('phone', ['fight', 'phone']), run('off', ['off', 'laptop'])]);
  const [C, B, X] = await Promise.all([run('card', ['card']), run('bench', ['bench']), run('plant', ['fight', 'laptop'], { SHAKE_PLANT: '1' })]);
  const [SW, PE] = await Promise.all([run('switch', ['switch']), run('eyeplant', ['fight', 'phone'], { SHAKE_EYE_PLANT: '1' })]);   /* FIGHT SCREEN 8 */
  check(s1(L) && s1(P), 'S1 every blow he sees shakes', 'laptop ' + s1say(L) + '; phone ' + s1say(P));
  check(s2(L) && s2(P), 'S2 a bit more on a heavy one', 'laptop ' + s2say(L) + '; phone ' + s2say(P));
  const s7 = (W) => { const K = W && W.byKind; if (!K || !K.heavy || !K.light || K.heavy.none || K.light.none) return false;
    return !!W.laid && W.laid.every(q => !!q.kind) && K.heavy.big && K.heavy.sev >= Q.big_floor - 1e-6 && !K.light.big && K.heavy.amp > K.light.amp && K.heavy.dur > K.light.dur; };
  const s7say = (W) => { const K = W && W.byKind; return K ? ('the same 3-health blow: ' + JSON.stringify(K.heavy) + ' against ' + JSON.stringify(K.light) + '; AUTO\'s blows knew their kind: ' + (W.laid || []).map(q => q.kind).join(',')) : 'no run'; };
  check(s7(L) && s7(P), 'S7 a heavy weapon shakes big', 'laptop ' + s7say(L) + ' | phone ' + s7say(P));
  check(s3(L) && s3(P), 'S3 always short and small', 'laptop ' + s3say(L) + '; phone ' + s3say(P));
  check(!!O && O.punches > 0 && O.moving === 0, 'S4 SHAKE off: the glass never moves', O ? (O.punches + ' blows, ' + O.moving + ' frames of ' + O.frames + ' moved') : 'no run');
  const c5 = !!C && C.first && C.first.text === 'ON' && C.first.api === true && C.tapOff && C.off.text === 'OFF' && C.off.api === false && C.off.saved === false
    && C.on.text === 'ON' && C.on.api === true && C.less.text === 'OFF' && C.less.api === false && C.full.text === 'ON' && C.full.api === true;
  check(c5, 'S5 the switch on the settings card', C ? JSON.stringify({ first: C.first && C.first.row, off: C.off && [C.off.text, C.off.api, C.off.saved], on: C.on && C.on.text, less: C.less && [C.less.text, C.less.api], full: C.full && C.full.text }) : 'no run');
  const b = B && B.mean, f = B && B.frames;
  const c6 = !!b && b.shake.median <= b.still.median * 1.15 && !!f && (f.shaking.fps + f.shaking2.fps) >= (f.still.fps + f.still2.fps) * 0.85;
  check(c6, 'S6 it costs no frames', b ? ('a frame drawn: still ' + b.still.median + ' ms, shaking ' + b.shake.median + ' ms (the old way ' + b.old.median + ', a pan ' + b.pan.median + '); the page shaking ' + f.shaking.fps + '/' + f.shaking2.fps + ' fps, still ' + f.still.fps + '/' + f.still2.fps) : 'no bench');
  /* FIGHT SCREEN 8 (EYES SIX 12/5: the phone's shake unchanged at 7.6 px; the switch unwalked) */
  const s8 = (Wp, Wl) => !!Wp && !!Wl && Wp.screen !== 'computer' && Wp.scale >= Q.touch_floor - 1e-6 && Wl.screen === 'computer' && !!Wp.laid && Wp.laid.length > 0 && Wp.laid.every(q => q.amp >= Q.light_px * Q.touch_floor - 0.01);
  const s8say = (Wp, Wl) => Wp && Wl ? ('phone (' + Wp.screen + ') scale ' + Wp.scale + ', shakes ' + (Wp.laid || []).map(q => q.amp).join(' ') + ' pt, peak ' + Wp.max + '; laptop (' + Wl.screen + ') scale ' + Wl.scale + ', peak ' + Wl.max + ' (touch_floor ' + Q.touch_floor + ')') : 'no run';
  check(s8(P, L), 'S8 his phone shakes as big to his eye as the laptop', s8say(P, L));
  const s9 = (W) => !!W && !!W.off && W.off.gear && W.off.opened.open && W.off.tap && W.off.after.text === 'OFF' && W.off.after.api === false && W.offBlows.punches >= 3 && W.offBlows.moving === 0
    && W.on.after.text === 'ON' && W.on.after.api === true && W.onBlows.punches >= 3 && W.onBlows.moving > 0;
  check(s9(SW), 'S9 the switch by his finger, in a real fight', SW && SW.off ? ('a finger on SETTINGS, SHAKE: ' + SW.off.after.text + ', 3 blows: ' + SW.offBlows.moving + ' of ' + SW.offBlows.frames + ' frames moved; ON again: ' + SW.onBlows.moving + ' moved, peak ' + SW.onBlows.max + ' pt') : 'no run' + (SW && SW.noFight ? ' (no fight)' : ''));
  check(!!PE && !s8(PE, L), 'planted S8', 'the phone\'s floor taken off: ' + s8say(PE, L) + ' (red)');
  const errs = [L, P, O, B, SW].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!L && !!P && !!O && !!B && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!X && !s1(X) && !s2(X), 'planted', 'shakeAt lays nothing: S1 ' + s1say(X) + '; S2 ' + s2say(X) + ' (both red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE HIT SHAKES THE GLASS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
