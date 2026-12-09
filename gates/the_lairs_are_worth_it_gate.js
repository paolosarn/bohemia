#!/usr/bin/env node
/* BOHEMIA -- BOSSES gate, 11/28, rules 493(c) and 493(d); RE-AIMED 12/8 by BOSSES SIX to VAMILY rule 599 (Paolo 12/7: 'for the
   Valheim-like mini-bosses... I think those will always be a fixed amount of enemies... ascending by how difficult it is... the first
   boss, the pot, is like 3 enemies, and then the next one is like 9'). Records: records/BOHEMIA_BOSSES_THE_LAIRS_WORTH_IT_11_28_26.md,
   records/BOHEMIA_BOSSES_SIX_A_BOSS_IS_A_FIXED_FIGHT_12_8_26.md (the rung table and why).

   WAS: five killers at their best (level 14, late kit) against the lairs (10 and up). Rule 599 measures each boss against THE CREW A
   PLAYER HAS AT HIS RUNG (his row's fixed.against: men, level, kit; made by EYES' own tool, tools/bohemia_eyes_five_killers.js), so THE POT
   is a real fight for a new crew of three and THE COLD for twelve veterans; five killers at level 14 meet THE POT's three as Battle
   Brothers' late company meets an early legendary place: easily, and that is right. THE FIGHTS are every boss who fights (THE MIDWIFE is
   met), his fixed band on his fixed day as the map hands it, the fight's own rules and brain on both sides (tools/bohemia_bosses_lair_odds.js
   --rungs --all), 20 seeded fights a boss.

     G1  every lair guards its prize: his own weapon is a named piece (ARMORY's weapons.json 'named', guarded_by him), the one every
         lair drops when he falls, and a hoard; his day is fixed (fixed.days: a legendary place is the same fight whatever the day)
     O1  every boss is a real fight for the crew at his rung: won 20 to 92 in 100 on AUTO (never a walkover, never hopeless)
     O3  every boss costs blood: at least 0.8 of his men struck down a fight
     O4  every boss stood as his row says (him, his crew, his lair's guards), no boss error
     O5  every boss's fight fits the time (a tough fight never past 15 minutes, rule 40a): its median on AUTO, every action on the beat
   Planted fails for each. Run in the foreground, under ten minutes. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const ROWS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_act_one.json'), 'utf8')).bosses;
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_map.json'), 'utf8'));
const MEET = new Set(MAP.bosses.filter(m => m.how === 'meet').map(m => m.n));
const W = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/weapons.json'), 'utf8')).rows;
const HARD = ROWS.filter(b => b.lair);   /* every lair on the ladder: 10 to 18, and from 11/29 THE SOIL (20) on */
const FOUGHT = ROWS.filter(b => b.boss && b.boss.kind && !MEET.has(b.n));
const menOf = b => 1 + (b.crew || []).length + ((b.lair && b.lair.guards) || []).reduce((t, g) => t + (g.count | 0), 0);
console.log('\nTHE LAIRS ARE WORTH IT (rules 493(c), 599)\n');

const G1 = (rows) => rows.length >= 9 && rows.every(b => { const w = W.filter(r => r.name === (b.boss && b.boss.weapon))[0];
  return !!w && !!w.named && w.named.guarded_by === b.n && b.lair && (b.lair.haul | 0) > 0 && !!(b.fixed && +b.fixed.days > 0) && !!b.lair.guards_card; });
ok('G1 every lair guards its prize: his own weapon a named piece guarded by him, a hoard, a fixed day, said on his card', G1(HARD),
  HARD.map(b => b.n + ': ' + (b.boss && b.boss.weapon) + ' + ' + (b.lair && b.lair.haul)).join('; '));
const pg = JSON.parse(JSON.stringify(HARD)); pg[3].boss.weapon = 'Rondel Dagger';
ok('P1 planted: a lair whose boss holds a shop piece turns G1 red', !G1(pg), pg[3].n + ' with a Rondel Dagger');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lairsworth-'));
cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_lair_odds.js'), '--rungs', '--all', '--bosses', '1-' + ROWS.length, '--n', String(+process.env.LAIRS_N || 20), '--seed', '6600', '--workers', '4', '--json', path.join(tmp, 'odds.json')],
  { encoding: 'utf8', timeout: 560000, stdio: ['ignore', 'inherit', 'inherit'] });
let T = null; try { T = JSON.parse(fs.readFileSync(path.join(tmp, 'odds.json'), 'utf8')).table; } catch (e) {}
const want = n => menOf(ROWS.find(b => b.n === n));
const O1 = (t) => !!t && t.length === FOUGHT.length && t.every(r => r.won_in_100 >= 20 && r.won_in_100 <= 92);
const O3 = (t) => !!t && t.length === FOUGHT.length && t.every(r => r.down_a_fight >= 0.8);
const O4 = (t) => !!t && t.length === FOUGHT.length && t.every(r => !r.boss_err && r.stood === want(r.boss));
const O5 = (t) => !!t && t.length === FOUGHT.length && t.every(r => r.minutes_auto <= 15);
ok('O1 every boss a real fight for the crew at his rung: won 20 to 92 in 100', O1(T), T ? T.map(r => r.boss.replace(/^THE /, '') + ' ' + r.won_in_100).join(', ') : 'not measured');
ok('P2 planted: a boss won every time turns O1 red', !O1(T && T.map((r, i) => i === 2 ? Object.assign({}, r, { won_in_100: 100 }) : r)), 'the third 100');
ok('O3 every boss costs blood: 0.8 of his men struck down a fight or more', O3(T), T ? T.map(r => r.boss.replace(/^THE /, '') + ' ' + r.down_a_fight).join(', ') : 'not measured');
ok('P4 planted: a boss nobody bleeds at turns O3 red', !O3(T && T.map((r, i) => i === 0 ? Object.assign({}, r, { down_a_fight: 0.1 }) : r)), 'the first 0.1');
ok('O4 every boss stood as his row says, no boss error', O4(T), T ? T.map(r => r.stood + '/' + want(r.boss) + (r.boss_err ? ' ERR ' + r.boss_err : '')).join(', ') : 'not measured');
ok('P5 planted: a boss standing one more than his row turns O4 red', !O4(T && T.map((r, i) => i === 0 ? Object.assign({}, r, { stood: r.stood + 1 }) : r)), '+1');
ok('O5 every boss\'s fight fits the time: median under 15 minutes on AUTO, every action on the beat', O5(T), T ? T.map(r => r.boss.replace(/^THE /, '') + ' ' + r.minutes_auto + '/' + r.minutes_hand).join(', ') + ' (AUTO/by hand)' : 'not measured');
ok('P6 planted: a fight of 16 minutes turns O5 red', !O5(T && T.map((r, i) => i === 1 ? Object.assign({}, r, { minutes_auto: 16 }) : r)), '16');
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE LAIRS ARE WORTH IT: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
