#!/usr/bin/env node
/* BOHEMIA -- BOSSES gate, 11/28, rules 493(c) and 493(d) (the routine 'BOSSES: the lairs worth it': 'EYES 2 measured five killers at 0
   to 100 of 100 across the lairs. YOUR NEXT: even the lairs out so each is a real fight for five killers at their best, each guarding
   its prize (ARMORY 3's gear), each found by a sign on the map'). Records: records/BOHEMIA_BOSSES_THE_LAIRS_WORTH_IT_11_28_26.md.

   THE COMPANY is EYES' five killers at their best (tools/bohemia_eyes_five_killers.js --company-out: level 14, TUNING's late kit, the
   crew screen's own code); THE FIGHTS are the nine lairs as the map hands them, on the lair's own day, the fight's own rules and brain
   on both sides (tools/bohemia_bosses_lair_odds.js), 40 seeded fights a lair.

     G1  every lair guards its prize: his own weapon is a named piece (ARMORY's weapons.json 'named', guarded_by him), the one every
         lair drops when he falls, and a hoard; the lair's day is fixed (a legendary place is the same fight whatever the day)
     O1  every lair is a real fight for five killers at their best: won between 20 and 92 in 100 (never a walkover, never hopeless)
     O2  the ladder climbs: the first three lairs are won at least 15 in 100 more often than the last three
     O3  every lair costs blood: at least 0.8 of his men struck down a fight
     O4  every boss stood as the fight made him (no boss error)
   Planted fails for each. Run in the foreground, under ten minutes. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const ROWS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_act_one.json'), 'utf8')).bosses;
const W = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/weapons.json'), 'utf8')).rows;
const HARD = ROWS.filter(b => b.lair);   /* every lair on the ladder: 10 to 18, and from 11/29 THE SOIL (20) */
console.log('\nTHE LAIRS ARE WORTH IT (rules 493(c), 493(d))\n');

const G1 = (rows) => rows.length >= 9 && rows.every(b => { const w = W.filter(r => r.name === (b.boss && b.boss.weapon))[0];
  return !!w && !!w.named && w.named.guarded_by === b.n && b.lair && (b.lair.haul | 0) > 0 && +b.lair.days > 0 && !!b.lair.guards_card; });
ok('G1 every lair guards its prize: his own weapon a named piece guarded by him, a hoard, a fixed day, said on his card', G1(HARD),
  HARD.map(b => b.n + ': ' + (b.boss && b.boss.weapon) + ' + ' + (b.lair && b.lair.haul)).join('; '));
const pg = JSON.parse(JSON.stringify(HARD)); pg[3].boss.weapon = 'Rondel Dagger';
ok('P1 planted: a lair whose boss holds a shop piece turns G1 red', !G1(pg), pg[3].n + ' with a Rondel Dagger');

/* the five, made by EYES' own tool (never built here) */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lairsworth-'));
const mk = cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--levels', '14', '--kit', 'late', '--company-out', path.join(tmp, 'co'), '--company-only', '1'],
  { encoding: 'utf8', timeout: 120000 });
const co = path.join(tmp, 'co_L14_late.json');
ok('the five killers made by EYES\' tool', fs.existsSync(co), mk.status);
let T = null;
if (fs.existsSync(co)) {
  cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_lair_odds.js'), '--company', co, '--bosses', '10-' + ROWS.length, '--n', '40', '--seed', '6600', '--workers', '4', '--json', path.join(tmp, 'odds.json')],
    { encoding: 'utf8', timeout: 480000, stdio: ['ignore', 'inherit', 'inherit'] });
  try { T = JSON.parse(fs.readFileSync(path.join(tmp, 'odds.json'), 'utf8')).table; } catch (e) {}
}
const O1 = (t) => !!t && t.length === HARD.length && t.every(r => r.won_in_100 >= 20 && r.won_in_100 <= 92);
const mean = (a) => a.reduce((s, r) => s + r.won_in_100, 0) / a.length;
const O2 = (t) => !!t && t.length === HARD.length && mean(t.slice(0, 3)) - mean(t.slice(-3)) >= 15;
const O3 = (t) => !!t && t.length === HARD.length && t.every(r => r.down_a_fight >= 0.8);
const O4 = (t) => !!t && t.length === HARD.length && t.every(r => !r.boss_err && r.stood >= 8);
const said = T ? T.map(r => r.boss + ' ' + r.won_in_100).join(', ') : 'not measured';
ok('O1 every lair a real fight for five killers at their best: won 20 to 92 in 100', O1(T), said);
ok('P2 planted: a lair won every time turns O1 red', !O1(T && T.map((r, i) => i === 2 ? Object.assign({}, r, { won_in_100: 100 }) : r)), 'THE LENS 100');
ok('O2 the ladder climbs: the first three won 15 in 100 more often than the last three', O2(T), T ? Math.round(mean(T.slice(0, 3))) + ' against ' + Math.round(mean(T.slice(-3))) : 'not measured');
ok('P3 planted: a flat ladder turns O2 red', !O2(T && T.map(r => Object.assign({}, r, { won_in_100: 60 }))), 'all 60');
ok('O3 every lair costs blood: 0.8 of his men struck down a fight or more', O3(T), T ? T.map(r => r.boss + ' ' + r.down_a_fight).join(', ') : 'not measured');
ok('P4 planted: a lair nobody bleeds in turns O3 red', !O3(T && T.map((r, i) => i === 0 ? Object.assign({}, r, { down_a_fight: 0.1 }) : r)), 'THE PLATE 0.1');
ok('O4 every boss stood as the fight made him, eight men or more round him', O4(T), T ? T.map(r => r.stood + (r.boss_err ? ' ERR ' + r.boss_err : '')).join(', ') : 'not measured');
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE LAIRS ARE WORTH IT: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
