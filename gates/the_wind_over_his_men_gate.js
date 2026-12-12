#!/usr/bin/env node
/* ============================================================================
   GATE: THE WIND OVER HIS MEN'S HEADS (FIGHT SCREEN 9, 12/6/26; VAMILY rule 529(d); Paolo 12/6: 'in combat I want to see people's
   stamina, like the bars on top of their head, because stamina is super important too, for your team only').
   MEASURED BEFORE (BUILD 12/6zv): every man carried armour and health over his head and nothing of his wind; the wind was on the card only.
   tools/bohemia_fight_screen_the_wind.js:
     W1  HIS MEN, NEVER THEIRS: the fight page, his six at fresh, half, winded, spent and two between: every man of his drawn with his bars
         wears a third bar, its width his wind left (fatMax - fatigue), BLUE while he can swing, PALE when it will not pay his blow (AMBER
         until FIGHT SCREEN 16), DARK when none is left (the band's own dark, rule 605(m); DARK RED until FIGHT SCREEN 16), read off the
         glass; no man of theirs wears one (upright and on a laptop)
     W2  THE BLOW'S PRICE: the first tap on a man of theirs lights the part of his wind the blow takes (strikeCost's fat), on his own bar
     W3  NOTHING ON HIS BARS: the rounds' plate stands over his bars (its foot at the bars' top, never lower); his name tag over the plate
     W4  ON AUTO, EVERY FRAME: 40 s of a real fight: every man of his drawn with his bars wears his wind as it is (never a stale one), theirs never
     W5  IT COSTS NOTHING (rule 512): windOf under 1 microsecond a call when nothing moved, under 20 when it did, worked out again on under
         10 percent of its calls on AUTO
     errors  no page error
     planted: WIND_PLANT (windOf answers nothing): W1 red
   RE-AIMED 12/12 by FIGHT SCREEN 14 (VAMILY rule 605(h), the face): his wind is the TOP row of his face's screen now (stamina, armour,
   health); W1 and W2 read its width and the blow's price in device pixels as drawn (v._wind.wD, bwD, costD) and its colour on the row's
   first line (the dead part's scan lines start under it), the muted WIND inks; W3 the face's top for the plate's foot (the name tag is
   off the board, rule 605(i), so it is read only when it shows).
   RE-AIMED 12/12 by FIGHT SCREEN 15 (rule 605(l), the face finished): the row's blue is #5a8cc8 (12/12d's sat beside the armour's steel);
   the row's top line is its light now, so the colour is read on its first plain line the mouth does not cross (v._wind.inkYD).
   RE-AIMED 12/12 by FIGHT SCREEN 16 (rule 605(m), THE FACE IS THE BARS): winded is pale #a9c8ea (the armour is brass beside it), spent is
   the band's dark (read at the band's middle against v._wind.dead, or the dark under a scan line).
   Run: node gates/the_wind_over_his_men_gate.js      (about 2 minutes)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'wind-'));
const run = (tag, args, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_wind.js')].concat(args, [out]), { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 300000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'wind.json'), 'utf8')); } catch (e) {} res(W); }); });
const INK = { ink: [90, 140, 200], winded: [169, 200, 234] };   /* FIGHT SCREEN 14: the face's muted screen (WIND); FIGHT SCREEN 15: a blue never the armour's steel; FIGHT SCREEN 16 (rule 605(m)): pale when winded (the armour is brass next to it), the band's dark when spent */
const near = (a, b) => !!a && a.every((x, i) => Math.abs(x - b[i]) <= 8);
const hexOf = (h) => { const n = parseInt(String(h || '#000000').slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const spentOk = (m) => { const d = hexOf(m.dead), sc = d.map(x => Math.round(x * .72)); return !!m.dead && !!m.ink && (m.ink.every((x, i) => Math.abs(x - d[i]) <= 10) || m.ink.every((x, i) => Math.abs(x - sc[i]) <= 10)); };   /* dark, or dark under a scan line */
const want = (m) => m.wantLeft <= 0 ? 'spent' : m.wantWinded ? 'winded' : 'ink';
const W1man = (m) => { if (!m.bars) return true; if (m.side !== 'you') return m.wind === null;
  if (!m.wind) return false; const w = Math.round(m.wind.bwD * Math.min(1, m.wantLeft / m.fatMax));   /* FIGHT SCREEN 14 (rule 605(h)): the stamina row of the face, in device pixels */
  return Math.abs(m.wind.left - m.wantLeft) < 1e-6 && m.wind.of === m.fatMax && m.wind.winded === m.wantWinded && m.wind.wD === w && (m.ink === null || (want(m) === 'spent' ? spentOk(m) : near(m.ink, INK[want(m)]))); };
const W1 = (W) => { if (!W || !W.marks) return false; const his = W.marks.filter(m => m.bars && m.side === 'you'), theirs = W.marks.filter(m => m.bars && m.side !== 'you');
  return his.length >= 5 && theirs.length >= 1 && his.some(m => want(m) === 'winded') && his.some(m => want(m) === 'spent') && his.filter(m => m.ink).length >= 4 && W.marks.every(W1man); };
const W1say = (W) => W && W.marks ? W.marks.filter(m => m.bars).map(m => m.side[0] + ' ' + m.name + ' ' + m.fat + '/' + m.fatMax + ' -> ' + (m.wind ? m.wind.wD + '/' + m.wind.bwD + 'dp ' + want(m) + (m.ink ? ' ' + m.ink.join(',') : '') : 'none') + (W1man(m) ? '' : ' WRONG')).join('; ') : 'no run';
const W2 = (W) => { const p = W && W.pendRead, q = W && W.pend; if (!p || !q || q.none) return false;
  const c = Math.min(p.wD, Math.max(1, Math.round(p.bwD * q.blow / p.of))); return q.blow > 0 && p.costD === c; };   /* FIGHT SCREEN 14: device pixels */
const W3 = (W) => { const p = W && W.plateRead; if (!p || p.plateBottom === undefined) return false;
  const t = p.tag, overlaps = t && t.left < p.barsX[1] && p.barsX[0] < t.right; return p.wind && p.plateBottom <= p.rimTop + 2 + .5 && (!overlaps || t.bottom <= p.plateTop + .5); };
(async () => {
  const [U, L, A] = await Promise.all([run('upright', ['staged', 'phone']), run('laptop', ['staged', 'laptop']), run('auto', ['auto', 'laptop'])]);
  const X = await run('plant', ['staged', 'laptop'], { WIND_PLANT: '1' });
  check(W1(U) && W1(L), 'W1 his men, never theirs', 'upright: ' + W1say(U).slice(0, 600) + ' | laptop: ' + W1say(L).slice(0, 600));
  check(W2(U) && W2(L), 'W2 the blow\'s price', 'upright ' + JSON.stringify(U && [U.pend, U.pendRead]) + ' | laptop ' + JSON.stringify(L && [L.pend, L.pendRead]));
  check(W3(U) && W3(L), 'W3 nothing on his bars', 'upright ' + JSON.stringify(U && U.plateRead) + ' | laptop ' + JSON.stringify(L && L.plateRead));
  const F = A && A.frames;
  check(!!F && F.badN === 0 && F.n.his > 0 && F.n.theirs > 0, 'W4 on AUTO, every frame', F ? (F.n.frames + ' frames: ' + F.n.his + ' his man-frames, ' + F.n.theirs + ' theirs; ' + F.badN + ' wrong' + (F.badN ? ' e.g. ' + JSON.stringify(F.bad.slice(0, 3)) : '')) : 'no run');
  const C = A && A.cost, K = A && A.calls;
  check(!!C && !!K && C.cachedUs < 1 && C.freshUs < 20 && K.freshShare < 10, 'W5 it costs nothing', C && K ? ('windOf ' + C.cachedUs + ' us cached, ' + C.freshUs + ' us fresh (' + C.men + ' men); ' + K.perFrame + ' calls a frame, ' + K.freshShare + '% worked out again') : 'no run');
  const errs = [U, L, A].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!U && !!L && !!A && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!X && !W1(X), 'planted', 'the wind never drawn: ' + W1say(X).slice(0, 200) + ' (red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE WIND OVER HIS MEN\'S HEADS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
