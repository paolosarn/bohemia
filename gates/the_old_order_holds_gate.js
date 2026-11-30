#!/usr/bin/env node
/* THE OLD ORDER HOLDS (BESTIARY 5, 11/30/26; VAMILY rule 499(i)(c); BESTIARY 4's handoff: THE OLD ORDER'S MACHINES, 0 of 15 Battle
   Brothers types in the fight). Battle Brothers' Ancient Dead are its most disciplined enemy: a legion that holds a shield wall and never
   runs, long arms behind it, an elite honor guard, a priest at the back whose Horror breaks a man's nerve. Ours: the private security
   that never got the order to stand down (records/target/bb/roster.json: 'a line that holds and never breaks: bring armour-breakers and
   patience'). Headless on the live fight's rules (tools/bohemia_fight_headless.js):
   O1 THE FIVE: bohemia_enemies.json carries oo_patrol, oo_riot, oo_lance, oo_heavy, oo_command, each on its Ancient Dead row (the
      auxiliary, the legionary, the legionary with a polearm, the honor guard, the priest), machine:true, its lessons, draft
   O2 THE LINE NEVER BREAKS: dealt on the live rules, every one of them is a machine (one test, machineKind), immune to morale (the
      wiki row's own), carries no pistol, and the shields hold a shield
   O3 NEVER EARLY: the road's act one never sends it; acts two and three do; it holds the pumps and the plants (district_mult)
   O4 THE COMMAND UNIT: it heads every band (one, never two) and carries the priest's Horror (horrific_scream)
   P1 PLANTED: a row that loses machine:true is dealt as a man (a pistol in his bag, no machine): O2 can go red
   About 10 s. Run: node gates/the_old_order_holds_gate.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const N = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/bohemia_enemies.json'), 'utf8'));
const FROM = { oo_patrol: 'ancient_auxiliary', oo_riot: 'ancient_legionary', oo_lance: 'ancient_legionary_with_polearm', oo_heavy: 'ancient_honor_guard', oo_command: 'ancient_priest' };
const rows = N.rows.filter(r => r.faction === 'old_order');
ok('O1 THE FIVE: ' + rows.map(r => r.id + ' on ' + r.from).join(', '),
  Object.keys(FROM).every(k => rows.some(r => r.id === k && r.from === FROM[k] && r.machine === true && r.lesson && r.lesson_bb && r.draft === true)) && rows.length === 5);

function deal(ne, days, seed) {
  const ctx = engine(); if (ne) ctx.DB.newEnemies = ne;
  ctx.setSeed(seed || 3); ctx.FIGHT.setup({ kind: 'ruin', deploy: false, formation: null, flat: true, party: { count: 12, days: days, difficulty: 1, faction: 'old_order' } });
  return { ctx, them: ctx.FIGHT.S.units.filter(u => u.side === 'them') };
}
const seen = [];
let allMachine = true, allSteady = true, noPistol = true, shields = true, heads = true, horror = true;
for (const days of [5, 40, 90]) for (const seed of [3, 7]) {
  const { them } = deal(null, days, seed);
  them.forEach(u => { seen.push(u.kind);
    if (!u.machine) allMachine = false;
    if ((u.immune || []).indexOf('Morale') < 0) allSteady = false;
    if (u.strapped || (u.bag || []).some(w => w && /pistol|revolver|glock|\.38|9mm/i.test(w.name || ''))) noPistol = false;
    if ((u.kind === 'oo_patrol' || u.kind === 'oo_riot') && !u.shield) shields = false; });
  const cmd = them.filter(u => u.kind === 'oo_command');
  if (cmd.length !== 1) heads = false;
  if (cmd[0] && (cmd[0].racial || []).indexOf('horrific_scream') < 0) horror = false;
}
ok('O2 THE LINE NEVER BREAKS: every one a machine, immune to morale, no pistol, the shields hold a shield (' + Array.from(new Set(seen)).join(', ') + ')', allMachine && allSteady && noPistol && shields,
  'machine ' + allMachine + ', steady ' + allSteady + ', no pistol ' + noPistol + ', shields ' + shields);
{ const a = N.road.by_act.map(w => w.old_order);
  ok('O3 NEVER EARLY: the road sends it by act ' + JSON.stringify(a) + '; it holds ' + JSON.stringify(N.road.holds.old_order), a[0] === 0 && a[1] > 0 && a[2] > a[1] && (N.road.holds.old_order || []).length > 0); }
ok('O4 THE COMMAND UNIT: one at the head of every band, carrying the priest\'s Horror', heads && horror && N.heads.old_order === 'oo_command');
{ const planted = JSON.parse(JSON.stringify(N)); planted.rows.forEach(r => { if (r.id === 'oo_riot') delete r.machine; });
  const { them } = deal(planted, 40, 3), riot = them.filter(u => u.kind === 'oo_riot');
  ok('P1 PLANTED: the riot line without machine:true is dealt as a man (' + riot.map(u => (u.machine ? 'machine' : 'a man') + (u.strapped ? ' with a pistol' : '')).join(', ') + ')', riot.length > 0 && riot.every(u => !u.machine)); }
console.log('\nTHE OLD ORDER HOLDS: ' + pass + ' ok, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
