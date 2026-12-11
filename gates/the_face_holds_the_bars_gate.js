#!/usr/bin/env node
/* ============================================================================
   GATE: THE FACE HOLDS THE BARS (FIGHT SCREEN 13, 12/11/26; VAMILY rule 605, Paolo 12/11, by voice: 'combine the smiley face with the
   armor and health for enemies and the armor for my teammate... I hated that... two or three inside of the face... this is my design
   so it's eternally simple'; then plainly: 'Combine face emoticon with stamina armor and health bars please'; rules 591, 588, 565).
   MEASURED BEFORE (main 027f228b1): over every man a strip of bars and, right of it, a separate face: two things over 13 of 13 men.
   Research: records/BOHEMIA_FIGHT_SCREEN_THIRTEEN_THE_FACE_HOLDS_THE_BARS_12_11_26.md.
   tools/bohemia_fight_screen_the_face_holds_the_bars.js, a staged fight (six of his and his dog against six brigands, both sides hurt
   and tired, the nerve across every state, the still camera's own frame) upright, sideways and on the cheap laptop; the beasts and
   the machines on the laptop:
     F1  ONE BADGE OVER EVERY MAN: every man on the field drawn wears one badge, his dog too, every beast too; nothing else of his bars
         is drawn anywhere (the rim point the old gates read is the badge's)
     F2  THE BARS INSIDE THE FACE: every bar inside the face's box, under its eyes and over its mouth
     F3  THREE ON HIS, TWO ON THEIRS: his men who tire wear ARMOUR, HEALTH, STAMINA; theirs ARMOUR and HEALTH; nobody another set
     F4  EACH BAR READS AS AN AMOUNT: every bar's fill is its amount of its width, and the glass shows its own colour that far (to a
         point and a half; upright and on the laptop every bar, sideways, where the badges crowd, 85 of 100)
     F5  THE FACE READS THROUGH THE BARS: the face's colour seen on the glass, the eyes and the mouth seen (upright and on the laptop
         every feature of nine men in ten; sideways six in ten of every face); a man with no nerve (the machines) wears the face with
         no mouth
     F6  NEVER UNDER 14 POINTS, ON THE GLASS: every badge 14 points a side or more and wholly on the glass, at the still camera's frame
         (rule 588), upright, sideways and on the laptop
     F7  KEPT: the damage tick (what a blow took bright on the bars), the changed face's pop (the badge twice the size for a beat),
         Breaking's pulse, and the broken man's scream (the shake, HIS WILL GOES)
     errors  no page error
     planted: BADGE_PLANT (the bars drawn under the face, outside its box): F2 red
   Run: node gates/the_face_holds_the_bars_gate.js      (about 3 minutes)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'badge-'));
const run = (tag, args, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_face_holds_the_bars.js')].concat(args, [out]), { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 300000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'badge.json'), 'utf8')); } catch (e) {} res(W); }); });
const men = (W) => W && W.fights ? W.fights.reduce((a, f) => a.concat(f.men.map(m => Object.assign({ fight: f.faction }, m))), []) : [];
const inBox = (b, B) => b.x >= B.x - .01 && b.x + b.w <= B.x + B.w + .01 && b.y >= B.y + B.cell * 3 - .01 && b.y + b.h <= B.y + B.h - B.cell * 3 + .01;
const F1 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => !!m.badge) && M.some(m => m.dog && m.badge && m.badge.face !== 'None'); };
const F2 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => m.badge && m.badge.bars.length >= 2 && m.badge.bars.every(b => inBox(b, m.badge))); };
const F3 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => { const k = m.badge ? m.badge.bars.map(b => b.kind).join(',') : '';
  return m.side === 'you' ? (m.wind ? k === 'armour,health,stamina' : k === 'armour,health') : k === 'armour,health'; }) && M.some(m => m.side === 'you' && m.wind) && M.some(m => m.side !== 'you'); };
const barOk = (b) => Math.abs(b.fill - b.want * b.w) <= .75 && (b.want <= 0 ? b.fill === 0 : true);
const seenOk = (b) => b.want <= .02 || b.want >= .98 ? true : Math.abs(b.seenFill - b.fill) <= 1.5 && b.inkOk !== false;
const F4share = (W) => { const B = men(W).reduce((a, m) => a.concat(m.badge ? m.badge.bars : []), []); return B.length ? { n: B.length, ok: B.filter(barOk).length, seen: B.filter(seenOk).length } : { n: 0, ok: 0, seen: 0 }; };
const F4 = (W, share) => { const s = F4share(W); return s.n >= 20 && s.ok === s.n && s.seen >= s.n * share; };
const F5 = (W, crowd) => { const M = men(W).filter(m => m.badge); if (M.length < 10) return false;
  const full = M.filter(m => m.badge.featureSeen === m.badge.features).length, machines = M.filter(m => m.fight === 'machines' && !m.nerve);
  return M.every(m => m.badge.faceSeen && m.badge.featureSeen >= m.badge.features * (crowd ? .6 : .5)) && (crowd || full >= M.length * .9)
    && machines.every(m => m.badge.face === 'None' && m.badge.features === 2); };
const F6 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => m.badge && m.badge.w >= 14 && m.badge.h >= 14 && m.badge.inGlass); };
const F7 = (W) => { const f = W && W.fights && W.fights[0], t = f && f.tick, b = f && f.breaks; return !!t && !!t.chip && (t.chip.hp > 0 || t.chip.armour > 0)
  && !!b && b.to === 'Breaking' && b.snapFrames > 0 && b.ks.length >= 2 && Math.max.apply(null, b.ks) === 2 * Math.min.apply(null, b.ks) && b.inks.length >= 2 && b.shakes > 0 && b.heard.indexOf('will_goes') >= 0; };
const say = (W) => { const M = men(W); if (!M.length) return 'no run';
  return M.length + ' men: ' + M.map(m => m.side[0] + (m.dog ? 'dog' : '') + ' ' + m.morale.slice(0, 4) + '->' + (m.badge ? m.badge.face.slice(0, 4) + ' ' + Math.round(m.badge.w) + 'pt ' + m.badge.bars.map(b => b.kind[0] + Math.round(b.fill) + '/' + Math.round(b.w)).join(' ') + (m.badge.inGlass ? '' : ' OFF') : 'none')).join(', '); };
(async () => {
  const [U, S, L, B, X] = await Promise.all([run('upright', ['staged', 'phone']), run('side', ['staged', 'side']), run('laptop', ['staged', 'laptop']), run('beasts', ['beasts', 'laptop']), run('plant', ['staged', 'laptop'], { BADGE_PLANT: '1' })]);
  const ALL = [U, S, L, B];
  check(ALL.every(F1), 'F1 one badge over every man', 'upright: ' + say(U).slice(0, 700) + ' | sideways ' + men(S).filter(m => m.badge).length + '/' + men(S).length + ' | laptop ' + men(L).filter(m => m.badge).length + '/' + men(L).length + ' | beasts and machines ' + men(B).filter(m => m.badge).length + '/' + men(B).length);
  check(ALL.every(F2), 'F2 the bars inside the face', ALL.map((W, i) => ['upright', 'sideways', 'laptop', 'beasts'][i] + ' ' + men(W).filter(m => m.badge && m.badge.bars.every(b => inBox(b, m.badge))).length + '/' + men(W).length).join(', '));
  check(ALL.every(F3), 'F3 three on his, two on theirs', ALL.map((W, i) => ['upright', 'sideways', 'laptop', 'beasts'][i] + ' his ' + men(W).filter(m => m.side === 'you' && m.badge).map(m => m.badge.bars.length).join('') + ' theirs ' + men(W).filter(m => m.side !== 'you' && m.badge).map(m => m.badge.bars.length).join('')).join(', '));
  check(F4(U, 1) && F4(L, 1) && F4(B, 1) && F4(S, .85), 'F4 each bar reads as an amount', ALL.map((W, i) => { const s = F4share(W); return ['upright', 'sideways', 'laptop', 'beasts'][i] + ' ' + s.ok + '/' + s.n + ' drawn true, ' + s.seen + '/' + s.n + ' seen on the glass'; }).join(', '));
  check(F5(U) && F5(L) && F5(B) && F5(S, true), 'F5 the face reads through the bars', ALL.map((W, i) => ['upright', 'sideways', 'laptop', 'beasts'][i] + ' ' + men(W).filter(m => m.badge && m.badge.faceSeen).length + ' faces seen, features ' + men(W).filter(m => m.badge).map(m => m.badge.featureSeen + '/' + m.badge.features).join(' ')).join(' | '));
  check(ALL.every(F6), 'F6 never under 14 points, on the glass', ALL.map((W, i) => { const M = men(W).filter(m => m.badge); return ['upright', 'sideways', 'laptop', 'beasts'][i] + ' ' + (M.length ? Math.min.apply(null, M.map(m => Math.min(m.badge.w, m.badge.h))) : 0) + ' pt smallest, ' + M.filter(m => m.badge.inGlass).length + '/' + men(W).length + ' on the glass'; }).join(', '));
  check(F7(U) && F7(S) && F7(L), 'F7 the tick, the pop, the scream', [U, S, L].map(W => { const f = W && W.fights && W.fights[0]; return f ? JSON.stringify({ tick: f.tick && f.tick.chip, pop: f.breaks && [f.breaks.snapFrames, f.breaks.ks, f.breaks.inks.length, f.breaks.shakes, f.breaks.heard.indexOf('will_goes') >= 0] }) : 'no run'; }).join(' | '));
  const errs = ALL.reduce((a, W) => a.concat(W && W.fights ? W.fights.reduce((b, f) => b.concat(f.errs || []), []) : ['no run']), []);
  check(ALL.every(Boolean) && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!X && men(X).length >= 10 && !F2(X), 'planted', 'the bars drawn under the face: ' + men(X).filter(m => m.badge && m.badge.bars.every(b => inBox(b, m.badge))).length + '/' + men(X).length + ' inside (red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE FACE HOLDS THE BARS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
