#!/usr/bin/env node
/* ============================================================================
   GATE: THE HURT SHOWS ON HIM (FIGHT SCREEN 6, 12/4/26; the coordinator's routine of 12/1: 'make a 10 to 13 man fight read clear and
   punchy on a phone (who is who, who is hurt, whose turn)'; VAMILY rules 482, 495, 499(h); rule 145, Paolo 10/24: 'when an enemy gets
   hurt, or even your own player... I wanna see blood').
   MEASURED BEFORE (BUILD 12/3b, the demo upright, twelve a side at the far stop the big fights open on, rule 288(b)): each man about 40
   points tall, his bars 18 by 3 points, and who was hurt was told by those bars alone. Battle Brothers lays an 'injury' sprite, blood on
   the face and the body, on the man himself at or under half his hitpoints (its actor's onUpdateInjuryLayer).
   The real fight page on a phone upright (tools/bohemia_fight_screen_the_hurt_shows.js), a crew in armour and helmets against brigands:
     H1  THE OUTLINE: a cell of each staged man drawn plain and stained: the stain never leaves his pixels (alpha against alpha, 0 off),
         a bloodied man (40%) reddened on at least 6% of his pixels, a soaked one (20%) on at least 18% and more than the bloodied
     H2  ON THE GLASS: every staged man shows more blood-red on the glass hurt than himself whole, at the fight's zoom and at the far stop
         (0.27): at least 120 more device pixels bloodied, 400 soaked
     H3  THE WHOLE STAY CLEAN: a man at full blood is drawn from his own sheet (level 0, nothing stained)
     H4  AT NIGHT the same: the outline holds, the bloodied and the soaked of his crew show on the glass
     H6  AND ON HIS FACE: the face on his card (the phone's card is a copy of it) bleeds with him: a bloodied man's face changed on at
         least 150 of its 144 x 144 pixels, a soaked one's 400 and more, a whole man's on none
     H5  IT COSTS NO FRAMES: twelve a side at the far stop, the CPU slowed four times, eight of each side hurt against all whole,
         alternating three times: the hurt frames a second at least 85% of the whole (the box's own spread), the stained cells under
         their 16 MB ceiling
     errors  no page error in any run
     planted: HURT_PLANT (the fight served with the stain never laid, the face never bled): H1, H2 and H6 red
   AMENDED THE SAME ROUND: H6, the face on his card bleeds with him (Battle Brothers' bust carries the injury layer too).
   Run: node gates/the_hurt_shows_gate.js      (about 4 minutes: four boots of the fight page)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'hurtshows-'));
const run = (tag, args, env) => { const out = path.join(TMP, tag);
  spawnSync('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_hurt_shows.js'), out].concat(args || []), { env: Object.assign({}, process.env, env || {}), stdio: 'ignore', timeout: 300000 });
  let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, env && env.BENCH ? 'bench.json' : 'hurt.json'), 'utf8')); } catch (e) {} return W; };
const LV1 = 0.06, LV2 = 0.18, GLASS1 = 120, GLASS2 = 400;
const outline = (W) => (W && W.outline || []).filter(o => o.lv > 0);
const h1 = (W) => { const O = outline(W); if (O.length < 4) return false;
  const f = o => o.reddened / Math.max(1, o.his), a1 = O.filter(o => o.lv === 1), a2 = O.filter(o => o.lv === 2);
  const m1 = a1.reduce((s, o) => s + f(o), 0) / Math.max(1, a1.length), m2 = a2.reduce((s, o) => s + f(o), 0) / Math.max(1, a2.length);
  return O.every(o => o.alphaOff === 0) && a1.length && a2.length && a1.every(o => f(o) >= LV1) && a2.every(o => f(o) >= LV2) && m2 > m1; };
const h1say = (W) => outline(W).map(o => o.id + ' lv' + o.lv + ' ' + (100 * o.reddened / Math.max(1, o.his)).toFixed(1) + '% off ' + o.alphaOff).join(', ');
const glass = (W, tag, side) => ((W && W.at && W.at[tag] && W.at[tag].men) || []).filter(m => m.f < 1 && (!side || m.side === side) && m.whole && m.hurt);
const h2 = (W, side) => ['near', 'far'].every(tag => { const M = glass(W, tag, side); return M.length >= (side ? 2 : 4) && M.every(m => (m.hurt.red - m.whole.red) >= (m.f <= 0.25 ? GLASS2 : GLASS1)); });
const h2say = (W) => ['near', 'far'].map(tag => tag + ' ' + JSON.stringify(W && W.at && W.at[tag] && W.at[tag].zoom) + ': ' + glass(W, tag).map(m => m.name + ' ' + m.f + ' +' + (m.hurt.red - m.whole.red)).join(' ')).join(' | ');
const h3 = (W) => ((W && W.at && W.at.far && W.at.far.men) || []).filter(m => m.f >= 1).every(m => m.hurt && m.hurt.lv === 0) && ((W && W.outline) || []).filter(o => o.lv === 0).length >= 2;

const D = run('day');
check(!!D && h1(D), 'H1 the outline', 'the stain on his pixels only, bloodied >= ' + LV1 * 100 + '%, soaked >= ' + LV2 * 100 + '% and more: ' + h1say(D));
check(!!D && h2(D), 'H2 on the glass', 'hurt against himself whole, at the fight\'s zoom and the far stop: ' + h2say(D));
check(!!D && h3(D), 'H3 the whole stay clean', 'the men at full blood at level 0: ' + JSON.stringify(((D && D.at && D.at.far && D.at.far.men) || []).filter(m => m.f >= 1).map(m => m.name + ' lv' + (m.hurt && m.hurt.lv))));
const faces = (W) => (W && W.faces) || [];
const h6 = (W) => { const F = faces(W); return F.length >= 6 && F.every(f => f.f >= 1 ? f.changed === 0 : f.changed >= (f.f <= 0.25 ? 400 : 150)) && F.some(f => f.f <= 0.25) && F.some(f => f.f > 0.25 && f.f < 1); };
const h6say = (W) => faces(W).map(f => f.name + ' ' + f.f + ' ' + f.changed).join(', ');
check(!!D && h6(D), 'H6 and on his face', 'the card face, pixels the blood changed: ' + h6say(D));
const N = run('night', ['night']);
check(!!N && N.night && h1(N) && h2(N, 'you'), 'H4 at night', 'outline ' + h1say(N).slice(0, 160) + '; his crew on the glass ' + h2say(N).slice(0, 220));
const B = run('bench', [], { BENCH: '1', CPU: '4' });
const bOk = !!B && B.mean && B.men && B.men.you >= 12 && B.men.them >= 10 && B.mean.hurt.fps >= B.mean.whole.fps * 0.85 && B.held && B.held.mb <= 16 && B.held.made > 0;
check(bOk, 'H5 it costs no frames', B ? ('twelve a side ' + JSON.stringify(B.men) + ' at 4x: whole ' + JSON.stringify(B.mean.whole) + ', hurt ' + JSON.stringify(B.mean.hurt) + '; stained cells ' + JSON.stringify(B.held)) : 'no bench');
const errs = [D, N, B].reduce((a, W) => a.concat((W && W.errs) || []), []);
check(!!D && !!N && !!B && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
const P = run('plant', [], { HURT_PLANT: '1' });
check(!!P && !h1(P) && !h2(P) && !h6(P), 'planted', 'the stain never laid: H1 reads ' + h1say(P).slice(0, 120) + '; H2 reads ' + h2say(P).slice(0, 160) + '; H6 reads ' + h6say(P).slice(0, 120) + ' (all red)');
try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE HURT SHOWS ON HIM: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
