#!/usr/bin/env node
/* BOHEMIA -- BOSSES gate, 12/1, rule 502 (Paolo 11/30: 'I'm just getting a bunch of killers, racking them up, getting more and more, and
   then I'm still facing like one or two enemies'; the routine: 'each a real fight for a crew of killers (rule 502: no boss a sure win for
   a geared company)'). Records: records/BOHEMIA_BOSSES_NO_BOSS_A_SURE_WIN_12_1_26.md.

   MEASURED BEFORE: bosses one to nine (no lair) were won 100 in 100 by five killers at level 8 and at 14, nobody even struck down.
   THE COMPANY is EYES' five killers at their best (tools/bohemia_eyes_five_killers.js --company-out: level 14, the late kit), its
   strength EYES' measure (201); THE FIGHTS are every boss who fights (THE MIDWIFE is met), his band as the map hands it to that company
   (his crew, his lair, the men who rise with the company: slices/bohemia_bosses.js risesFor), the fight's own rules and brain both sides
   (tools/bohemia_bosses_lair_odds.js --all), 24 seeded fights a boss.

     S1  no boss is a sure win for them: none won every time with nobody struck down, and each costs at least 0.5 of theirs struck down
     S2  a fresh crew meets him as he stood: at a fresh start's strength (39, the demo's three, measured on the page 12/1) nobody rises
     S3  his men rise with the company: at 201 every one of bosses one to nine stands with more than his crew
   Planted fails for each. Run in the foreground, under ten minutes. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const ROWS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_act_one.json'), 'utf8')).bosses;
console.log('\nNO BOSS A SURE WIN (rule 502)\n');
const rises = (B, st) => { const R = B.rises; if (!R || !R.guards || !R.guards.length || !(st > 0)) return 0; return Math.max(0, Math.min(R.max | 0, Math.floor((st - (+R.from || 0)) / Math.max(1, +R.per || 14)))); };
const NINE = ROWS.slice(0, 9);
const S2 = rows => rows.every(B => rises(B, 39) === 0);
ok('S2 a fresh crew meets him as he stood: at strength 39 nobody rises for any of the nine', S2(NINE), NINE.map(B => B.n + ' ' + rises(B, 39)).join(', '));
const pl = JSON.parse(JSON.stringify(NINE)); pl[0].rises.from = 0;
ok('P1 planted: his men rising for a fresh crew turns S2 red', !S2(pl), pl[0].n + ' from 0');
const S3 = rows => rows.every(B => rises(B, 201) > 0);
ok('S3 his men rise with the company: at 201 each of the nine stands with more than his crew', S3(NINE), NINE.map(B => B.n + ' +' + rises(B, 201)).join(', '));
const pl3 = JSON.parse(JSON.stringify(NINE)); delete pl3[4].rises;
ok('P2 planted: a boss with no one to rise turns S3 red', !S3(pl3), pl3[4].n);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'surewin-'));
cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--levels', '14', '--kit', 'late', '--company-out', path.join(tmp, 'co'), '--company-only', '1'], { encoding: 'utf8', timeout: 120000 });
const co = path.join(tmp, 'co_L14_late.json'); let T = null;
if (fs.existsSync(co)) {
  cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_lair_odds.js'), '--all', '--company', co, '--strength', '201', '--bosses', '1-' + ROWS.length, '--n', '24', '--seed', '6600', '--workers', '4', '--json', path.join(tmp, 'odds.json')],
    { encoding: 'utf8', timeout: 480000, stdio: ['ignore', 'inherit', 'inherit'] });
  try { T = JSON.parse(fs.readFileSync(path.join(tmp, 'odds.json'), 'utf8')).table; } catch (e) {}
}
const S1 = t => !!t && t.length >= 19 && t.every(r => !(r.won_in_100 === 100 && r.down_a_fight === 0) && r.down_a_fight >= 0.5);
ok('S1 no boss a sure win for five killers at their best: every one costs men (0.5 struck down a fight or more)', S1(T), T ? T.map(r => r.boss + ' ' + r.won_in_100 + '/' + r.down_a_fight).join(', ') : 'not measured');
ok('P3 planted: THE POT won every time with nobody down turns S1 red', !S1(T && T.map((r, i) => i === 0 ? Object.assign({}, r, { won_in_100: 100, down_a_fight: 0 }) : r)), 'THE POT 100/0');
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
console.log('\nNO BOSS A SURE WIN: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
