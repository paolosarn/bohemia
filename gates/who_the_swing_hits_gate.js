#!/usr/bin/env node
/* ============================================================================
   WHO THE SWING HITS (FIGHT SCREEN TEN, 12/7/26; VAMILY rule 573, Paolo 12/7: 'when I got this Claymore, I'm not very sure, when I do
   the swing, what I'm about to hit, bro. You need to make that fucking clear'). Ask row 999.
   Record: records/BOHEMIA_FIGHT_SCREEN_TEN_WHO_THE_SWING_HITS_12_7_26.md. The driver: tools/bohemia_fight_screen_who_the_swing_hits.js.

   (c) 'A gate on the real surface: with the swing picked, the lit tiles equal exactly the tiles the swing strikes, at a phone's size
   and a laptop's.' The real fight page, his phone (390 x 844, a finger) and the cheap laptop (1366 x 768, a mouse), seven of theirs and
   one of his own round his man; the claymore (SWING, SPLIT) and the fire axe (ROUND SWING):
     S1 THE ONE WALK: the drawing of the swing (swingLit) reads FIGHT.shapeTiles and FIGHT.shapeFoes, the walk FIGHT.sweep strikes
        through; the old picture of every aim at once is gone
     W1 PICKED IS AIMED: each square pressed aims its swing at once, at a man where it catches the most of theirs
     W2 THE LIT TILES ARE THE STRUCK TILES, ON THE PIXELS: every tile within two of him that the canvas shows in the strike red equals
        FIGHT.shapeTiles for that aim, tile for tile, no more and no less; picked, turned and across his man; phone and laptop
     W3 EVERY MAN CAUGHT CARRIES HIS CHANCE (FIGHT.hitChance), the man aimed at on the receipt; nobody else carries one
     W4 IT FOLLOWS THE MOUSE AND THE FINGER: another man of theirs under the mouse (laptop) or tapped (phone) turns it, the pixels follow
     W5 HIS OWN MAN IN IT SAYS SAFE (rule 117: the swing passes over him), and the swing that is swung passes over him
     W6 WHAT IS SWUNG IS WHAT WAS SHOWN: the lit man pressed, the fight's own log strikes exactly the men tagged
     W7 nothing threw
     W8 PLANTED: the page served with one tile more lit than the swing strikes: W2 sees it (the gate can fail)
   node gates/who_the_swing_hits_gate.js [--out <dir>]   (pictures in <dir>, default the scratch dir of the OS)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OI = process.argv.indexOf('--out'), OUT = OI > 0 ? path.resolve(process.argv[OI + 1]) : fs.mkdtempSync(path.join(os.tmpdir(), 'swinghits-'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const TOOL = path.join(ROOT, 'tools/bohemia_fight_screen_who_the_swing_hits.js');
const run = (way, dir, env) => new Promise(res => {
  const c = spawn(process.execPath, [TOOL, way, dir], { env: Object.assign({}, process.env, env || {}), stdio: ['ignore', 'pipe', 'pipe'] });
  let o = ''; c.stdout.on('data', d => { o += d; }); c.stderr.on('data', d => { o += d; });
  const t = setTimeout(() => c.kill('SIGKILL'), 280000);
  c.on('close', () => { clearTimeout(t); let j = null; try { j = JSON.parse(fs.readFileSync(path.join(dir, 'swing.json'), 'utf8')); } catch (e) {} res({ j, o }); });
});

(async () => {
  /* S1 the one walk */
  const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const body = (name) => { const i = src.indexOf('function ' + name + '('); if (i < 0) return ''; let d = 0, j = src.indexOf('{', i); for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}' && --d === 0) return src.slice(i, k + 1); } return ''; };
  const lit = body('swingLit'), sw = body('sweep'), st = body('strike');
  leg(/FIGHT\.shapeTiles\(u, t, s\)/.test(lit) && /FIGHT\.shapeFoes\(u, t, s\)/.test(lit) && /shapeFoes\(a, t, s\)/.test(sw) && /shapeFoes\(a, t, s\)/.test(st)
    && !/FIGHT\.shapeTiles\(u, t, sk\)\.forEach\(function \(q\) \{ const k = q\.y \* S\.w \+ q\.x; if \(!lit\[k\]\)/.test(src),
    '*** S1 THE ONE WALK: THE SWING IS DRAWN FROM THE TILES IT STRIKES THROUGH (FIGHT.shapeTiles, FIGHT.shapeFoes), NEVER A SECOND COPY; EVERY AIM AT ONCE IS GONE ***',
    'swingLit ' + (lit ? lit.length + ' chars' : 'MISSING') + '; FIGHT.sweep and FIGHT.strike strike through shapeFoes');
  fs.mkdirSync(OUT, { recursive: true });
  const [lap, ph, pl] = await Promise.all([run('laptop', path.join(OUT, 'laptop')), run('phone', path.join(OUT, 'phone')), run('phone', path.join(OUT, 'plant'), { SWING_PLANT: '1' })]);
  const SKILLS = ['Swing', 'Split', 'Round Swing'];
  for (const [way, r] of [['laptop', lap], ['phone', ph]]) {
    const J = r.j, runs = J ? J.runs : [];
    if (!J || J.threw) { leg(false, way + ': the driver ran', J ? J.threw : r.o.slice(-400)); continue; }
    const by = n => runs.filter(x => x.skill === n)[0];
    const all = SKILLS.map(by);
    leg(all.every(x => x && x.square && x.picked && x.picked.aim && x.picked.sweep === x.skill && x.picked.picked && x.picked.caught === x.picked.best && x.picked.caught >= 2),
      '*** W1 PICKED IS AIMED (' + way + '): SWING, SPLIT AND ROUND SWING EACH AIMED THE MOMENT ITS SQUARE IS PRESSED, WHERE IT CATCHES THE MOST ***',
      all.map(x => x ? x.skill + ' at ' + (x.picked && x.picked.aim) + ' catches ' + (x.picked && x.picked.caught) + ' of a best ' + (x.picked && x.picked.best) : 'missing').join('; '));
    const steps = []; all.forEach(x => { if (!x) return; ['picked', 'turned', 'across'].forEach(k => { if (x[k]) steps.push([x.skill + ' ' + k, x[k]]); }); });
    leg(steps.length >= 8 && steps.every(([, s]) => s.litOk && s.dataOk),
      '*** W2 THE LIT TILES ARE THE TILES THE SWING STRIKES, ON THE PIXELS (' + way + '): ' + steps.length + ' AIMS, TILE FOR TILE ***',
      steps.map(([n, s]) => n + ' ' + (s.litOk && s.dataOk ? 'ok ' + s.lit.join(' ') : 'lit ' + s.lit.join(' ') + ' want ' + s.want.join(' ') + (s.dim && s.dim.length ? ' dim ' + s.dim.join(' ') : '') + (s.dataOk ? '' : ' (drawn data differs)'))).join('; '));
    leg(steps.every(([, s]) => s.foeOk && !s.extra.length),
      '*** W3 EVERY MAN OF THEIRS IT CATCHES CARRIES HIS CHANCE, THE ONE AIMED AT ON THE RECEIPT; NOBODY ELSE (' + way + ') ***',
      steps.map(([n, s]) => n + ' ' + JSON.stringify(s.tags) + ' "' + s.pick + '"' + (s.extra.length ? ' EXTRA ' + s.extra.join(',') : '')).join('; ').slice(0, 900));
    leg(all.every(x => x && x.turned && x.turned.aim === x.turned.to && x.turned.aim !== x.picked.aim && x.turned.litOk),
      '*** W4 IT FOLLOWS THE ' + (way === 'laptop' ? 'MOUSE' : 'FINGER') + ': ANOTHER MAN OF THEIRS ' + (way === 'laptop' ? 'UNDER THE MOUSE' : 'TAPPED') + ' TURNS IT, THE LIT TILES FOLLOW ***',
      all.map(x => x && x.turned ? x.skill + ' ' + x.picked.aim + ' -> ' + x.turned.aim + ' ' + x.turned.lit.join(' ') : 'missing').join('; '));
    const across = all.filter(x => x && x.across);
    leg(across.length >= 2 && across.every(x => x.across.friendIn && x.across.safeOk && x.across.litOk) && steps.every(([, s]) => s.safeOk) && all.every(x => x && x.swung && !x.swung.friendStruck),
      '*** W5 HIS OWN MAN IN THE SWING SAYS SAFE, AND THE SWING PASSES OVER HIM (rule 117) (' + way + ') ***',
      across.map(x => x.skill + ' across: ' + JSON.stringify(x.across.tags)).join('; ') + '; his man struck in ' + all.filter(x => x && x.swung && x.swung.friendStruck).length + ' swings');
    leg(all.every(x => x && x.swung && x.swung.ok),
      '*** W6 WHAT IS SWUNG IS WHAT WAS SHOWN: THE LIT MAN PRESSED, THE FIGHT\'S LOG STRIKES EXACTLY THE MEN TAGGED (' + way + ') ***',
      all.map(x => x && x.swung ? x.skill + ' struck ' + x.swung.struck.join(',') + ' tagged ' + x.swung.want.join(',') : 'missing').join('; '));
    leg(!J.errs.length, 'W7 nothing threw (' + way + ')', J.errs.length + (J.errs.length ? ': ' + J.errs[0].slice(0, 160) : ''));
  }
  const P = pl.j, pSteps = P && P.runs ? [].concat(...P.runs.map(x => ['picked', 'turned', 'across'].map(k => x[k]).filter(Boolean))) : [];
  leg(!!P && pSteps.length >= 6 && pSteps.every(s => !s.litOk && s.lit.indexOf((P.runs[0].c.x + 1) + ',' + (P.runs[0].c.y + 2)) >= 0),
    '*** W8 PLANTED: ONE TILE MORE LIT THAN THE SWING STRIKES IS SEEN ON THE PIXELS (the gate can fail) ***',
    P ? pSteps.filter(s => !s.litOk).length + ' of ' + pSteps.length + ' planted aims read red' : 'the planted run did not run: ' + pl.o.slice(-200));
  console.log('pictures: ' + OUT);
  console.log('=== WHO THE SWING HITS: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
