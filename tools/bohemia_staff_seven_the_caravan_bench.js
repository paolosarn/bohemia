#!/usr/bin/env node
/* STAFF 7 12/6 (VAMILY rule 515(b)): what the camp waiting behind changes, measured on the live fight headless (tools/bohemia_fight_headless.js),
   AUTO both sides, the same seeds each way. Two companies against a lair's band of brigands (day 12):
     SMALL  his 6 fighters, a camp of 3 (the cap of 12 never binds): the camp along (the old way, every fight) against the camp behind
     FULL   his 14 fighters, a camp of 3 under a cap of 12: 9 + 3 along against 12 fighters (the camp's places go to his men)
   Prints won, his fighters down a fight, the camp dead a fight, rounds.
     node tools/bohemia_staff_seven_the_caravan_bench.js [--n 40] */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const A = process.argv.slice(2), N = A.indexOf('--n') >= 0 ? +A[A.indexOf('--n') + 1] : 40;
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const ctx = engine({}), F = ctx.FIGHT;
const men = (n, lv) => { const o = []; for (let i = 0; i < n; i++) o.push({ background: 'daytaler', level: lv }); return o; };
const play = () => { let g = 0; while (!F.S.over && g < 20000) { const u = F.current(); if (!u) break; F.aiStep(u); g++; } return F.S; };
Object.keys(store).forEach(k => delete store[k]); ['cook', 'blacksmith', 'surgeon'].forEach(id => CAMP.hire(id));
function run(label, fighters, lv, band, why) {
  let won = 0, down = 0, campDead = 0, rounds = 0;
  for (let i = 0; i < N; i++) {
    const o = { auto: true, formation: null, company: men(fighters, lv), cap: 12, party: { count: band, faction: 'brigands', days: 12, difficulty: 1 } };
    if (CAMP.inFight({ why }).camp) o.staff = CAMP.staff();
    ctx.setSeed(9000 + i); F.setup(o); const S = play();
    if (S.result === 'won') won++;
    const mine = S.units.filter(u => u.side === 'you');
    down += mine.filter(u => !u.staff && !u.dog && (u.dead || u.down || u.hp <= 0)).length; campDead += mine.filter(u => u.staff && u.dead).length; rounds += S.round | 0;
  }
  const r = { label, why, won: Math.round(won * 100 / N), down: +(down / N).toFixed(2), campDead: +(campDead / N).toFixed(2), rounds: +(rounds / N).toFixed(1) };
  console.log('  ' + label.padEnd(34) + ' won ' + String(r.won).padStart(3) + '%   his men down ' + r.down + '   camp dead ' + r.campDead + '   rounds ' + r.rounds);
  return r;
}
console.log('STAFF 7 THE CARAVAN BENCH, ' + N + ' fights a row, a lair band of brigands, day 12');
const out = [
  run('SMALL 6 + camp 3 (the old way)', 6, 3, 7, 'road:bench'),
  run('SMALL 6, the camp behind (a lair)', 6, 3, 7, 'contract:b:lair'),
  run('FULL 9 + camp 3 (the old way)', 14, 3, 11, 'road:bench'),
  run('FULL 12, the camp behind (a lair)', 14, 3, 11, 'contract:b:lair')
];
console.log(JSON.stringify(out));
