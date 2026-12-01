#!/usr/bin/env node
/* ============================================================================
   BOSSES: THE LAIR'S ODDS (VAMILY rules 493(c), 493(d); the routine 'BOSSES: the lairs worth it': 'even the lairs out so each is a
   real fight for five killers at their best'). EYES 2 measured five killers at 0 to 100 of 100 across the nine lairs
   (records/BOHEMIA_EYES_TWO_FIVE_KILLERS_AND_THE_JOB_KINDS_11_27_26.md, tools/bohemia_eyes_five_killers.js --bosses). This is the
   same measurement, made fast enough to tune with (the nine lairs on every core at once) and read by the gate THE LAIRS ARE WORTH IT.

   THE COMPANY is EYES' (tools/bohemia_eyes_five_killers.js --company-out: the crew screen's own code, climbed and dressed the game's
   way); this tool never builds a man. THE BAND is the row's own data as slices/bohemia_bosses.js dress() hands it (him, his crew,
   his lair's guards) on the lair's own fixed day (lair.days: a legendary place is the same fight whatever the day). THE FIGHT is
   slices/BOHEMIA_FIGHT.html's own rules and brain on both sides (AUTO), seeded, the boss made the fight's own way (opts.boss).

   node tools/bohemia_bosses_lair_odds.js --company <file>[,<file>...] [--bosses 10-18] [--n 16] [--workers 4]
        [--seed 9100] [--rows <boss_act_one.json to read in place of the data>] [--json out]
   Nothing in the game reads this.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };

/* the band, as the row hands it (slices/bohemia_bosses.js dress(): [him].concat(crew), then the lair's guards, count each) */
function bandOf(B, strength) {
  const band = [B.boss.kind].concat(B.crew || []);
  (B.lair && B.lair.guards || []).forEach(g => { for (let q = 0; q < (g.count | 0); q++) band.push(g.kind); });
  /* his men rise with the company's strength (slices/bohemia_bosses.js risesFor, the row's 'rises'; the strength is EYES' measure of the
     company, records/BOHEMIA_EYES_TWO_FIVE_KILLERS_AND_THE_JOB_KINDS_11_27_26.md: L8 141, L11 171, L14 201) */
  const R = B.rises; if (R && R.guards && R.guards.length && strength > 0) { const n = Math.max(0, Math.min(R.max | 0, Math.floor((strength - (+R.from || 0)) / Math.max(1, +R.per || 14)))); for (let q = 0; q < n; q++) band.push(R.guards[q % R.guards.length]); }
  return band;
}

async function worker(jobs, rowsFile) {
  const G = require('./bohemia_tuning_the_whole_grid.js');
  const ctx = await G.engine(true, null), F = ctx.FIGHT;
  const rows = JSON.parse(fs.readFileSync(rowsFile, 'utf8')).bosses, companies = {};
  const out = [];
  for (const j of jobs) {
    const B = rows[j.i], men = companies[j.company] || (companies[j.company] = JSON.parse(fs.readFileSync(j.company, 'utf8')));
    const band = bandOf(B, j.strength), days = (B.lair && +B.lair.days) || +process.env.ODDS_DAYS || 60;
    ctx.setSeed(j.seed + j.k);
    F.setup({ auto: true, formation: null, company: men, cap: men.length, days: days,
      party: { faction: 'brigands', count: band.length, band: band.slice(), rolled: true, boss: true, days: days, difficulty: 1 },
      boss: { n: B.n, kind: B.boss.kind, name: B.boss.name || B.n, hp_x: +B.boss.hp_x || 1, weapon: B.boss.weapon || null, shield: B.boss.shield || null } });
    const them = F.S.units.filter(u => u.side !== 'you').length, bossErr = F.S.bossErr || null;
    let gq = 0; const idle = G.idleWatch(F);
    while (!F.S.over && gq < 400000) { const u = F.current(); if (!u) break; F.aiStep(u); gq++; if (idle()) break; }
    const S = F.S, ids = new Set(S.units.filter(u => u.side === 'you').map(u => u.id));
    let down = 0, dead = 0; S.log.forEach(e => { if (ids.has(e.id) && e.t === 'down') down++; if (ids.has(e.id) && e.t === 'dead') dead++; });
    out.push({ i: j.i, boss: j.boss, company: j.company, k: j.k, them, bossErr, result: !S.over ? 'stall' : S.result, rounds: S.round || 0, down, dead });
  }
  return out;
}

if (process.argv[2] === '--worker') {
  const spec = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  worker(spec.jobs, spec.rows).then(r => { fs.writeFileSync(spec.out, JSON.stringify(r)); process.exit(0); }, e => { console.error(e && e.stack || e); process.exit(1); });
} else {
  const companies = String(arg('--company', '')).split(',').filter(Boolean).map(f => path.resolve(f));
  if (!companies.length) { console.error('--company <file> (tools/bohemia_eyes_five_killers.js --company-out)'); process.exit(2); }
  const [a, b] = String(arg('--bosses', '10-18')).split('-').map(Number), N = +arg('--n', 16), W = +arg('--workers', 4), SEED = +arg('--seed', 9100);
  const rowsFile = path.resolve(arg('--rows', path.join(ROOT, 'records/target/bb/boss_act_one.json')));
  /* by place in the file, so a trial file may carry a lair's variants after the ladder (a row's 'variant' names it) */
  /* --all (BOSSES 12/1, rule 502: 'no boss a sure win for a geared company'): every boss who fights, lair or not (THE MIDWIFE is met) */
  const MEET = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_map.json'), 'utf8')).bosses.filter(m => m.how === 'meet').map(m => m.n));
  const ALL = process.argv.indexOf('--all') > 0;
  const all = JSON.parse(fs.readFileSync(rowsFile, 'utf8')).bosses.map((r, i) => Object.assign({ i }, r)).slice(a - 1, b).filter(r => ALL ? (r.boss && r.boss.kind && !MEET.has(r.n)) : r.lair);
  const jobs = [];
  const STR = String(arg('--strength', '')).split(',').map(Number);   /* the company's strength, one a company file, in its order */
  for (const [ci, c] of companies.entries()) for (const B of all) for (let k = 0; k < N; k++) jobs.push({ i: B.i, boss: B.n + (B.variant ? ' ' + B.variant : ''), company: c, k, seed: SEED, strength: STR[ci] || 0 });
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lairodds-'));
  const parts = Array.from({ length: W }, () => []); jobs.forEach((j, i) => parts[i % W].push(j));
  const t0 = Date.now();
  Promise.all(parts.map((p, i) => new Promise((res, rej) => {
    const spec = path.join(tmp, 'w' + i + '.json'), out = path.join(tmp, 'o' + i + '.json');
    fs.writeFileSync(spec, JSON.stringify({ jobs: p, rows: rowsFile, out }));
    const ch = cp.spawn(process.execPath, [__filename, '--worker', spec], { stdio: ['ignore', 'ignore', 'inherit'] });
    ch.on('exit', code => code === 0 ? res(JSON.parse(fs.readFileSync(out, 'utf8'))) : rej(new Error('worker ' + i + ' exit ' + code)));
  }))).then(res => {
    const fights = [].concat.apply([], res), table = [];
    for (const c of companies) for (const B of all) {
      const f = fights.filter(x => x.i === B.i && x.company === c), n = f.length || 1;
      const won = f.filter(x => x.result === 'won').length;
      table.push({ company: path.basename(c), boss: B.n + (B.variant ? ' ' + B.variant : ''), ladder: B.i + 1, stood: f[0] && f[0].them, days: (B.lair && +B.lair.days) || 60,
        won_in_100: Math.round(100 * won / n), stalled_in_100: Math.round(100 * f.filter(x => x.result === 'stall').length / n),
        down_a_fight: +(f.reduce((t, x) => t + x.down, 0) / n).toFixed(2), dead_a_fight: +(f.reduce((t, x) => t + x.dead, 0) / n).toFixed(2),
        rounds_a_fight: +(f.reduce((t, x) => t + x.rounds, 0) / n).toFixed(1), n: f.length, boss_err: (f.find(x => x.bossErr) || {}).bossErr || null });
    }
    table.forEach(r => console.log(`${r.company.padEnd(18)} ${String(r.ladder).padStart(2)} ${r.boss.padEnd(16)} ${String(r.stood).padStart(2)} stood d${r.days}  won ${String(r.won_in_100).padStart(3)}  down ${r.down_a_fight}  dead ${r.dead_a_fight}  rounds ${r.rounds_a_fight}${r.boss_err ? '  BOSS ERR ' + r.boss_err : ''}`));
    console.log(`(${fights.length} fights, ${W} workers, ${Math.round((Date.now() - t0) / 1000)} s)`);
    if (arg('--json', null)) fs.writeFileSync(arg('--json'), JSON.stringify({ n: N, rows: rowsFile, table, fights }, null, 1));
    fs.rmSync(tmp, { recursive: true, force: true });
  }, e => { console.error(e); fs.rmSync(tmp, { recursive: true, force: true }); process.exit(1); });
}
