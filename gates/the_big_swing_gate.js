#!/usr/bin/env node
/* THE BIG SWING, AND HIS OWN MAN LEVELS LIKE THE REST (COMBAT THIRTEEN; VAMILY rules 551 with (g), and 562; the research and
   design record, older than this gate: records/BOHEMIA_COMBAT_THIRTEEN_THE_BIG_SWING_AND_HIS_LEVELS_12_6_26.md).
   Paolo 12/6: 'my guy with the claymore... he doesn't even in auto combat try to line himself up to hit more than one person at
   the same time'; 'the player that I started with is taking forever to get past level 5... why is he still pulling out a pistol'.

   Legs (the record's s4):
   B7 THE MAIN MAN IS TOLD (562(a)): a company handed with its main man second (the pit in his order) fields him as the main man
      under his own name, the first man under his; the word home carries one main row, named as the crew screen named him; a
      company with no word on it (an origin's men) still makes its first row the main man; the crew screen's company() and the
      condition's hand-over read the flag.
   Run: node gates/the_big_swing_gate.js */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
let pass = 0, fail = 0;
const ok = (c, name, info) => { if (c) pass++; else fail++; console.log((c ? '   ok   ' : '   FAIL ') + name + (info !== undefined ? '  [' + (typeof info === 'string' ? info : JSON.stringify(info)) + ']' : '')); };

async function told() {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S;
  const run = (company) => { ctx.setSeed(9001); F.setup({ auto: true, company: company, cap: company.length, party: { faction: 'brigands', count: 3, days: 30 }, days: 30, act: 1 });
    return S.units.filter(u => u.side === 'you').map(u => ({ name: u.name, main: !!u.main })); };
  const a = run([{ name: 'GARRETT GAINES', main: false, background: 'brawler', level: 5 }, { name: 'YOU', main: true, background: 'sellsword', level: 5 }, { name: 'TOBIAS PIKE', main: false, background: 'militia', level: 5 }]);
  ok(a.filter(m => m.main).length === 1 && a[1].main && a[1].name === 'YOU' && a[0].name === 'GARRETT GAINES' && !a[0].main,
    'B7 the pit in his order: YOU second is the main man under his own name, the first man under his', a);
  const b = run([{ name: 'GARRETT GAINES', background: 'brawler', level: 5 }, { name: 'EL LOBO', main: true, background: 'sellsword', level: 5 }]);
  ok(b.filter(m => m.main).length === 1 && b[1].main && b[1].name === 'EL LOBO' && b[0].name === 'GARRETT GAINES',
    'B7 a told main man keeps the name the crew screen gave him (the man he made), wherever he stands', b);
  const c = run([{ background: 'sellsword', level: 3 }, { background: 'militia', level: 3 }, { background: 'brawler', level: 3 }]);
  ok(c[0].main && c.filter(m => m.main).length === 1 && c[0].name === 'YOU', 'B7 an untold company (an origin\'s men): the first row is the main man, as before', c);
  const names = a.map(m => m.name); ok(new Set(names).size === names.length, 'B7 no two men of his share a name in the fight', names);
  /* the two doors that hand the company over read the flag */
  const roster = fs.readFileSync(path.join(ROOT, 'engine/bohemia_roster.js'), 'utf8'), cond = fs.readFileSync(path.join(ROOT, 'engine/bohemia_condition.js'), 'utf8');
  ok(/function company\(crew, today\)[\s\S]{0,200}main: !!m\.main/.test(roster), 'B7 the crew screen\'s company() says who the main man is (main: !!m.main)');
  ok(/canon\(m\.name, typeof m\.main === 'boolean' \? m\.main : i === 0\)/.test(cond), 'B7 the condition\'s hand-over keys his wounds by the flag, not his place');
}
(async () => {
  console.log('THE BIG SWING, AND HIS LEVELS (COMBAT THIRTEEN, rules 551, 562)');
  await told();
  console.log('=== THE BIG SWING, AND HIS LEVELS: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
