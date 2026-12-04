#!/usr/bin/env node
/* ============================================================================
   BESTIARY 7: THE BENCH FROM HIS SEAT (VAMILY rules 500, 502(c), 499(h); the coordinator's VAMILY 12/4: 'the bulls are soft, five men
   lose to two bears, the Beginner shift, the 8-killer three-skull jobs. Measure from his seat').

   THE ASK IS THE MAP'S OWN: the text of partyMath and partyDressDay is read out of slices/BOHEMIA_CITY_WORLD.html at run time and run
   here on his company (no copy of the math lives in this file), with engine/bohemia_band_stands.js and records/target/bb/party_math.json
   as the page loads them; the level is the door's default (NEW HERE, 0) unless --dif says otherwise.
   THE COMPANY is the crew screen's own (tools/bohemia_eyes_five_killers.js --company-out --company-only: engine/bohemia_roster.js manOf,
   grant, raise, perks, a killer's picks, the kit asked).
   THE FIGHT is slices/BOHEMIA_FIGHT.html's own rules and brain on both sides (AUTO), seeded (tools/bohemia_tuning_the_whole_grid.js).

   node tools/bohemia_bestiary_seven_bench.js --co a.json[,b.json] --day 50 [--asks job1,job2,job3,road] [--factions brigands,bears]
        [--n 20] [--dif 0] [--dress 50] [--over 1] [--count 14] [--dist 0] [--json out.json]
   --dress/--over/--count override what the map asked (to find where a cliff is); the row says so.
   Nothing in the game reads this; every number is the game as it is.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const G = require('./bohemia_tuning_the_whole_grid.js');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const N = +arg('--n', 20), DAY = +arg('--day', 50), DIF = +arg('--dif', 0), OUT = arg('--json', null);
const COS = arg('--co', '').split(',').filter(Boolean);
const ASKS = arg('--asks', 'job1,job2,job3').split(',');
const FACTIONS = arg('--factions', 'brigands').split(',');
const OV = { dress: arg('--dress', null), over: arg('--over', null), count: arg('--count', null) };
const SEED0 = +arg('--seed', 9100);

/* the page's own party math, read out of the page */
const PAGE = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8').split('\n');
function fnText(name) {
  const i = PAGE.findIndex(l => l.indexOf('function ' + name + '(') === 0); if (i < 0) throw new Error('no ' + name + ' in the page');
  const j = PAGE.findIndex((l, k) => k > i && l === '}'); return PAGE.slice(i, j + 1).join('\n');
}
const PM = J('records/target/bb/party_math.json');
/* --pm 'job_bb.grows.small.exp=0;most.per_man=1.5': a trial number in this run's memory only (party_math.json's values), to weigh a change before it is made */
(arg('--pm', '') || '').split(';').filter(Boolean).forEach(t => { const [k, v] = t.split('='), ks = k.split('.'); let o = PM[ks[0]].value; ks.slice(1, -1).forEach(q => { o = o[q]; }); o[ks[ks.length - 1]] = JSON.parse(v); });
const STANDS = fs.readFileSync(path.join(ROOT, 'engine/bohemia_band_stands.js'), 'utf8');
const ARM = (() => { const a = J('records/target/bb/armor.json'), m = {}; ['head', 'body'].forEach(k => (a[k] || []).forEach(r => { if (r && r.id) m[r.id] = +r.durability || 0; })); return m; })();
/* slices/bohemia_job_kinds.js companyStrength(), its rows (the 12 strongest, 10 + 2 a level, kit_per_armour a point of armour) */
function companyStrength(men) {
  const R = PM.roster_strength.value;
  const s = men.map(m => R.per_man + R.per_level * (m.level - 1) + (+R.kit_per_armour || 0) * ((ARM[(m.gear || {}).head] || 0) + (ARM[(m.gear || {}).body] || 0))).sort((a, b) => b - a).slice(0, R.strongest);
  return { strength: +s.reduce((t, v) => t + v, 0).toFixed(1), counted: s.length };
}
function mapFor(men, day, dif) { return mapAt(companyStrength(men), men.length, day, dif); }
/* the page's partyMath on a company read as { strength, counted } (what the map's roster read hands it), his crew of n men */
function mapAt(cs, n, day, dif, dist) {
  const ctx = { Math, JSON, Object, Array, String, Number, isNaN, parseInt, parseFloat, console };
  ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(STANDS, ctx);
  ctx.__COMPANY_STRENGTH = cs;
  ctx.partyV = k => PM[k] && PM[k].value;
  ctx.partyRosterStrength = () => cs.strength;
  ctx.partyDays = () => Math.max(1, Math.min(PM.day_cap.value || 100, day));
  ctx.partyDifficulty = () => dif;
  ctx.partyTownDistance = () => dist != null ? +dist : +arg('--dist', 0);   /* BESTIARY 8: a road crew out from a town (blocks; the map's per_block_from_town) */
  ctx.crewCount = () => n;
  ctx.loopDay = () => day;
  ctx.partyWord = () => '';
  vm.runInContext(fnText('partyDressDay') + '\n' + fnText('partyMath'), ctx);
  return { cs, ask: (kind, c) => ctx.partyMath(kind, c) };
}
function askOf(map, a) {
  if (/^job\d$/.test(a)) return map.ask('job', { skulls: +a.slice(3) });
  if (a === 'road') return map.ask('roaming', { comes: true, key: 'road:bench', x: 0, y: 0 });
  if (a === 'roam') return map.ask('roaming', { x: 0, y: 0 });
  throw new Error('ask ' + a);
}

module.exports = { mapAt, fnText, companyStrength };
if (require.main === module) (async () => {
  const ctx = arg('--dry', null) ? {} : await G.engine(true, null), F = ctx.FIGHT;
  /* --fight 'ours.hit_roll_shift.value.by_difficulty=[0,0,0,-5];newEnemies.count_scale.bulls=0.4': a trial number in the fight's own memory
     (its DB, read fresh each call), never on disk */
  (arg('--fight', '') || '').split(';').filter(Boolean).forEach(t => { const [k, v] = t.split('='), ks = k.split('.'); let o = ctx.DB; ks.slice(0, -1).forEach(q => { o = o[q]; }); o[ks[ks.length - 1]] = JSON.parse(v); });
  const rows = [];
  for (const co of COS) {
    const men = JSON.parse(fs.readFileSync(co, 'utf8')).map(m => Object.assign({}, m, { gear: Object.assign({}, m.gear) }));
    const map = mapFor(men, DAY, DIF);
    for (const a of ASKS) {
      const p = askOf(map, a);
      const count = OV.count != null ? +OV.count : p.count, days = OV.dress != null ? +OV.dress : p.days, over = OV.over != null ? +OV.over : (p.over || 1);
      if (arg('--dry', null)) { console.log(`${men.length}xL${men[0].level} str ${map.cs.strength} d${DAY} ${a} asked ${p.count} dress d${p.days} over ${p.over}${p.line ? ' line ' + p.line.stands + '..' + p.line.comes : ''}`); continue; }
      for (const fac of FACTIONS) {
        const T = { won: 0, lost: 0, stall: 0, down: 0, dead: 0, rounds: 0, stood: 0, kinds: {} };
        for (let k = 0; k < N; k++) {
          ctx.setSeed(SEED0 + k);
          F.setup({ auto: true, formation: null, company: men, cap: men.length, days,
            party: { faction: fac, count, days, difficulty: DIF, over, skulls: p.skulls || 1 } });
          const them = F.S.units.filter(u => u.side !== 'you'); T.stood += them.length;
          them.forEach(u => { T.kinds[u.kind] = (T.kinds[u.kind] || 0) + 1; });
          let gq = 0; const idle = G.idleWatch(F);
          while (!F.S.over && gq < 400000) { const u = F.current(); if (!u) break; F.aiStep(u); gq++; if (idle()) break; }
          const S = F.S, ids = new Set(S.units.filter(u => u.side === 'you').map(u => u.id));
          if (!S.over) T.stall++; else if (S.result === 'won') T.won++; else T.lost++;
          T.rounds += S.round || 0;
          S.log.forEach(e => { if (ids.has(e.id) && e.t === 'down') T.down++; if (ids.has(e.id) && e.t === 'dead') T.dead++; });
        }
        const row = { company: path.basename(co), men: men.length, level: men[0].level, strength: map.cs.strength, day: DAY, dif: DIF, ask: a, faction: fac,
          asked: p.count, count, dress: days, pm: arg('--pm', '') || null, fight: arg('--fight', '') || null, over: +(+over).toFixed(3), overridden: Object.keys(OV).filter(k => OV[k] != null),
          stood: +(T.stood / N).toFixed(1), won_in_100: Math.round(100 * T.won / N), lost_in_100: Math.round(100 * T.lost / N), stalled: T.stall,
          down_a_fight: +(T.down / N).toFixed(2), dead_a_fight: +(T.dead / N).toFixed(2), rounds: +(T.rounds / N).toFixed(1),
          kinds: Object.keys(T.kinds).sort((x, y) => T.kinds[y] - T.kinds[x]).slice(0, 5).map(k => k + ' ' + (T.kinds[k] / N).toFixed(1)).join(', ') };
        rows.push(row);
        console.log(`${row.men}xL${row.level} str ${String(row.strength).padStart(5)} d${DAY} ${a.padEnd(4)} ${fac.padEnd(9)} asked ${String(p.count).padStart(2)} -> ${String(count).padStart(2)} dress d${String(days).padStart(3)} over ${row.over}${row.overridden.length ? ' [' + row.overridden.join(',') + ']' : ''}  stood ${row.stood}  won ${String(row.won_in_100).padStart(3)}  down ${row.down_a_fight}  dead ${row.dead_a_fight}  r ${row.rounds}  | ${row.kinds}`);
      }
    }
  }
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ n: N, day: DAY, dif: DIF, rows }, null, 1));
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
