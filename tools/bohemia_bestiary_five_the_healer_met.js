#!/usr/bin/env node
// BESTIARY 5 11/30 -- THE HEALER IS MET (VAMILY rule 499(i)).
// Paolo 11/30: 'Battle Brothers has unholds that regenerate a lot of health every turn, enough to notice, especially for a one-man
// lone wolf playstyle until I find good bros. We don't even have any enemies like that, bro.'
//
// The LIVE fight rules (slices/BOHEMIA_FIGHT.html fight-data and fight-rules, plain; tools/bohemia_tuning_the_whole_grid.js engine)
// roll the road the way the map's one door rolls it (slices/bohemia_job_danger.js roll: a roaming party handed as brigands, his
// fight count, the ground, the hour, the kinds he has met) and read:
//   1. ON THE ROAD: of every road party in act one, over every district of the valley by day and by night, how many are the bear or
//      the sloth (the healers), before he has met one and after;
//   2. HIS FIRST ROAD FIGHTS: walking a run of road fights from his third fight, the chance he has met a healer by the 3rd, 5th, 8th,
//      12th (a healer met is kept, as the page keeps it);
//   3. THE WALL: the healer the road deals, on AUTO, against a lone man, a new crew of three and a crew of six, early kit, day 3: won
//      in 100, the heals a fight (how many times it healed and how much).
// --before reads the road as it stands on origin/main (git show), so the same tool says before and after. Nothing in the game reads this.
//   node tools/bohemia_bestiary_five_the_healer_met.js [--before] [--part road,first,wall] [--n 12] [--runs 200] [--json out.json]
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const G = require('./bohemia_tuning_the_whole_grid.js');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const BEFORE = process.argv.includes('--before'), N = +arg('--n', 12), OUT = arg('--json', null), PART = arg('--part', 'road,first,wall').split(','), RUNS = +arg('--runs', 200);
const HEAL = ['bears', 'sloths'];

async function main() {
  const ctx = await G.engine(true, null), F = ctx.FIGHT, DB = ctx.DB;
  if (BEFORE) DB.newEnemies = JSON.parse(cp.execSync('git show origin/main:records/target/bb/bohemia_enemies.json', { cwd: ROOT, maxBuffer: 1 << 26 }).toString());
  const ds = DB.boardKinds.districts;
  /* one road roll, as the door rolls it: a party of four handed as brigands, his fight count, the kinds he has met */
  const rollRoad = (seed, d, night, met, metKinds) => {
    ctx.setSeed(seed);
    const o = { auto: true, party: { count: 4, faction: 'brigands', days: 3, difficulty: 1, act: 1 }, met: met, roadDistrict: d.district, night: night, act: 1 };
    if (metKinds) o.metKinds = metKinds;
    F.setup(o);
    return { faction: F.S.roadFaction || 'brigands', band: F.S.units.filter(u => u.side === 'them').map(u => u.kind) };
  };
  const out = { before: BEFORE, road: {}, first: {}, wall: [] };
  /* 1. THE ROAD'S SHARE */
  if (PART.indexOf('road') >= 0) for (const [label, mk] of [['never met a healer', []], ['met the bear', ['bears']], ['met both', ['bears', 'sloths']]]) {
    let n = 0, heal = 0; const by = {};
    for (const night of [false, true]) for (const d of ds) for (let s = 0; s < 2; s++) {
      const r = rollRoad(1000 + n * 7919, d, night, 3, mk); n++;
      if (HEAL.indexOf(r.faction) >= 0) { heal++; by[r.faction] = (by[r.faction] || 0) + 1; }
    }
    out.road[label] = { rolls: n, healers: heal, in_100: +(100 * heal / n).toFixed(1), by };
    console.log(`ROAD (${label}): ${heal} of ${n} road parties are a healer = ${(100 * heal / n).toFixed(1)} in 100 (${JSON.stringify(by)})`);
  }
  /* 2. HIS FIRST ROAD FIGHTS: a run of road fights from his third, on a district drawn the valley's way, day or night by turns */
  const marks = [3, 5, 8, 12], hit = {};
  marks.forEach(m => hit[m] = 0);
  if (PART.indexOf('first') >= 0) for (let run = 0; run < RUNS; run++) {
    const kinds = []; let first = null;
    for (let k = 0; k < marks[marks.length - 1]; k++) {
      const d = ds[(run * 31 + k * 17) % ds.length], r = rollRoad(50000 + run * 977 + k * 131, d, k % 3 === 2, 2 + k, kinds.slice());
      if (kinds.indexOf(r.faction) < 0) kinds.push(r.faction);
      if (first === null && HEAL.indexOf(r.faction) >= 0) first = k + 1;
    }
    marks.forEach(m => { if (first !== null && first <= m) hit[m]++; });
  }
  if (PART.indexOf('first') >= 0) { marks.forEach(m => { out.first['by_road_fight_' + m] = Math.round(100 * hit[m] / RUNS); });
  console.log('FIRST HOURS: met a healer by his road fight ' + marks.map(m => m + ': ' + Math.round(100 * hit[m] / RUNS) + ' in 100').join(', ') + ` (${RUNS} runs)`); }
  /* 3. THE WALL: the band the road deals for a healer, on AUTO, against a lone man, three and six */
  if (PART.indexOf('wall') >= 0) for (const fac of HEAL) for (const n of [1, 3, 6]) {
    const T = { won: 0, lost: 0, stall: 0, heals: 0, healed: 0, beasts: 0, down: 0 };
    const men = G.companyOf(n, 'early');
    for (let k = 0; k < N; k++) {
      ctx.setSeed(9100 + k);
      const count = Math.max(1, Math.min(12, n + 1));
      F.setup({ auto: true, formation: null, company: men, cap: 12, party: { faction: fac, count: count, days: 3, difficulty: 1 }, days: 3 });
      T.beasts += F.S.units.filter(u => u.side === 'them').length;
      let g = 0; const idle = G.idleWatch(F);
      while (!F.S.over && g < 400000) { const u = F.current(); if (!u) break; F.aiStep(u); g++; if (idle()) break; }
      const S = F.S, ids = new Set(S.units.filter(u => u.side === 'you').map(u => u.id));
      if (!S.over) T.stall++; else if (S.result === 'won') T.won++; else T.lost++;
      S.log.forEach(e => { if (e.t === 'skill' && e.skill === 'regenerates') { T.heals++; T.healed += e.hp | 0; } if ((e.t === 'down' || e.t === 'dead') && ids.has(e.id)) T.down++; });
    }
    const row = { faction: fac, men: n, them: +(T.beasts / N).toFixed(1), won_in_100: Math.round(100 * T.won / N), heals_a_fight: +(T.heals / N).toFixed(1),
      healed_a_fight: Math.round(T.healed / N), heal_each: T.heals ? Math.round(T.healed / T.heals) : 0, down_a_fight: +(T.down / N).toFixed(2), stalls: T.stall };
    out.wall.push(row);
    console.log(`WALL: ${String(n).padStart(2)} men vs ${fac.padEnd(6)} (${row.them} of them): won ${String(row.won_in_100).padStart(3)} in 100, it healed ${row.heals_a_fight} times a fight, +${row.heal_each} each (${row.healed_a_fight} a fight), ${row.down_a_fight} of his down`);
  }
  if (OUT) fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(out, null, 1));
}
if (require.main === module) main().catch(e => { console.error(e.stack || e.message); process.exit(1); });
