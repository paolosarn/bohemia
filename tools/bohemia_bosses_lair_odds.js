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
   BOSSES SIX 12/8 (VAMILY rule 599, records/BOHEMIA_BOSSES_SIX_A_BOSS_IS_A_FIXED_FIGHT_12_8_26.md): A BOSS IS A FIXED FIGHT. His band is
   the row's (him, his crew, his lair's guards), never grown by the company (rule 502's rises are dead for bosses), dressed for the row's
   fixed.days. --rungs plays each boss against THE CREW A PLAYER HAS AT HIS RUNG (the row's fixed.against: men, level, kit), each made by
   EYES' tool (tools/bohemia_eyes_five_killers.js --company-only) in place of --company; the table carries each fight's turns, his and
   theirs, for the minutes (fixed.minutes in the record: his man's turn 5 s, theirs 1.5 s, three beats at 120 BPM).
   Nothing in the game reads this.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };

/* the band, as the row hands it (slices/bohemia_bosses.js bandOf(): [him].concat(crew), then the lair's guards, count each); fixed */
function bandOf(B) {
  const band = [B.boss.kind].concat(B.crew || []);
  (B.lair && B.lair.guards || []).forEach(g => { for (let q = 0; q < (g.count | 0); q++) band.push(g.kind); });
  return band;
}
/* the day his men are dressed for: the row's fixed.days (rule 599), the same whatever the day he comes */
function daysOf(B) { return (B.fixed && +B.fixed.days) || (B.lair && +B.lair.days) || +process.env.ODDS_DAYS || 60; }

async function worker(jobs, rowsFile) {
  const G = require('./bohemia_tuning_the_whole_grid.js');
  const ctx = await G.engine(true, null), F = ctx.FIGHT;
  const rows = JSON.parse(fs.readFileSync(rowsFile, 'utf8')).bosses, companies = {};
  const out = [];
  for (const j of jobs) {
    const B = rows[j.i], men = companies[j.company] || (companies[j.company] = JSON.parse(fs.readFileSync(j.company, 'utf8')));
    const band = bandOf(B), days = daysOf(B);
    ctx.setSeed(j.seed + j.k);
    F.setup({ auto: true, formation: null, company: men, cap: men.length, days: days,
      party: { faction: 'brigands', count: band.length, band: band.slice(), rolled: true, boss: true, days: days, difficulty: 1 },
      boss: { n: B.n, kind: B.boss.kind, name: B.boss.name || B.n, hp_x: +B.boss.hp_x || 1, weapon: B.boss.weapon || null, shield: B.boss.shield || null, fixed: true } });
    const them = F.S.units.filter(u => u.side !== 'you').length, bossErr = F.S.bossErr || null;
    let gq = 0, yt = 0, tt = 0; const idle = G.idleWatch(F), turns = new Set();
    while (!F.S.over && gq < 400000) { const u = F.current(); if (!u) break; if (u.side === 'you') { yt++; turns.add((F.S.round | 0) + ':' + u.id); } else tt++; F.aiStep(u); gq++; if (idle()) break; }
    const S = F.S, ids = new Set(S.units.filter(u => u.side === 'you').map(u => u.id));
    let down = 0, dead = 0; S.log.forEach(e => { if (ids.has(e.id) && e.t === 'down') down++; if (ids.has(e.id) && e.t === 'dead') dead++; });
    out.push({ i: j.i, boss: j.boss, company: j.company, k: j.k, them, bossErr, result: !S.over ? 'stall' : S.result, rounds: S.round || 0, down, dead, yt, tt, ht: turns.size });
  }
  return out;
}

if (process.argv[2] === '--worker') {
  const spec = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  worker(spec.jobs, spec.rows).then(r => { fs.writeFileSync(spec.out, JSON.stringify(r)); process.exit(0); }, e => { console.error(e && e.stack || e); process.exit(1); });
} else {
  const RUNGS = process.argv.indexOf('--rungs') > 0;
  const companies = String(arg('--company', '')).split(',').filter(Boolean).map(f => path.resolve(f));
  if (!companies.length && !RUNGS) { console.error('--company <file> (tools/bohemia_eyes_five_killers.js --company-out), or --rungs'); process.exit(2); }
  const [a, b] = String(arg('--bosses', '10-18')).split('-').map(Number), N = +arg('--n', 16), W = +arg('--workers', 4), SEED = +arg('--seed', 9100);
  const rowsFile = path.resolve(arg('--rows', path.join(ROOT, 'records/target/bb/boss_act_one.json')));
  /* by place in the file, so a trial file may carry a lair's variants after the ladder (a row's 'variant' names it) */
  /* --all (BOSSES 12/1, rule 502: 'no boss a sure win for a geared company'): every boss who fights, lair or not (THE MIDWIFE is met) */
  const MEET = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_map.json'), 'utf8')).bosses.filter(m => m.how === 'meet').map(m => m.n));
  const ALL = process.argv.indexOf('--all') > 0;
  const all = JSON.parse(fs.readFileSync(rowsFile, 'utf8')).bosses.map((r, i) => Object.assign({ i }, r)).slice(a - 1, b).filter(r => ALL ? (r.boss && r.boss.kind && !MEET.has(r.n)) : r.lair);
  const jobs = [];
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lairodds-'));
  /* --rungs: each boss against the crew at his rung (fixed.against), made once a kind by EYES' own tool */
  const rungOf = {};
  if (RUNGS) for (const B of all) {
    const A = B.fixed && B.fixed.against; if (!A) { console.error('no fixed.against on ' + B.n); process.exit(2); }
    const key = 'r' + A.men + '_' + A.level + '_' + A.kit, file = path.join(tmp, key + '_L' + A.level + '_' + A.kit + '.json');
    if (!fs.existsSync(file)) { const r = cp.spawnSync(process.execPath, [path.join(__dirname, 'bohemia_eyes_five_killers.js'), '--men', String(A.men), '--levels', String(A.level), '--kit', A.kit,
        '--company-out', path.join(tmp, key), '--company-only', '1'], { encoding: 'utf8', timeout: 180000 }); if (!fs.existsSync(file)) { console.error('no crew made for ' + key, r.stderr); process.exit(1); } }
    rungOf[B.i] = file;
  }
  if (RUNGS) for (const B of all) for (let k = 0; k < N; k++) jobs.push({ i: B.i, boss: B.n + (B.variant ? ' ' + B.variant : ''), company: rungOf[B.i], k, seed: SEED });
  else for (const c of companies) for (const B of all) for (let k = 0; k < N; k++) jobs.push({ i: B.i, boss: B.n + (B.variant ? ' ' + B.variant : ''), company: c, k, seed: SEED });
  const parts = Array.from({ length: W }, () => []); jobs.forEach((j, i) => parts[i % W].push(j));
  const t0 = Date.now();
  Promise.all(parts.map((p, i) => new Promise((res, rej) => {
    const spec = path.join(tmp, 'w' + i + '.json'), out = path.join(tmp, 'o' + i + '.json');
    fs.writeFileSync(spec, JSON.stringify({ jobs: p, rows: rowsFile, out }));
    const ch = cp.spawn(process.execPath, [__filename, '--worker', spec], { stdio: ['ignore', 'ignore', 'inherit'] });
    ch.on('exit', code => code === 0 ? res(JSON.parse(fs.readFileSync(out, 'utf8'))) : rej(new Error('worker ' + i + ' exit ' + code)));
  }))).then(res => {
    const fights = [].concat.apply([], res), table = [];
    const pairs = RUNGS ? all.map(B => [rungOf[B.i], B]) : [].concat.apply([], companies.map(c => all.map(B => [c, B])));
    for (const [c, B] of pairs) {
      const f = fights.filter(x => x.i === B.i && x.company === c), n = f.length || 1;
      const won = f.filter(x => x.result === 'won').length;
      /* THE MINUTES (a model on the fight's own clock, rule 274: every action starts on a beat, 500 ms at 120 BPM and 1x): on AUTO an
         action is a beat; by hand each turn of his adds 3 s of his choosing. Actions are the fight's steps, his turns are (round, man) */
      const acts = x => (x.yt | 0) + (x.tt | 0), auto = x => acts(x) * 0.5 / 60, hand = x => ((x.ht | 0) * 3 + acts(x) * 0.5) / 60;
      const yt = f.reduce((t, x) => t + (x.yt | 0), 0) / n, tt = f.reduce((t, x) => t + (x.tt | 0), 0) / n, ht = f.reduce((t, x) => t + (x.ht | 0), 0) / n;
      const med = a => { const q = a.slice().sort((p, r) => p - r); return q.length ? q[Math.floor(q.length / 2)] : 0; };
      table.push({ company: path.basename(c), boss: B.n + (B.variant ? ' ' + B.variant : ''), ladder: B.i + 1, stood: f[0] && f[0].them, days: daysOf(B),
        his_actions: +yt.toFixed(1), their_actions: +tt.toFixed(1), his_turns: +ht.toFixed(1),
        minutes_auto: +med(f.map(auto)).toFixed(1), minutes_hand: +med(f.map(hand)).toFixed(1), worst_minutes_hand: +Math.max.apply(null, f.map(hand).concat([0])).toFixed(1),
        won_in_100: Math.round(100 * won / n), stalled_in_100: Math.round(100 * f.filter(x => x.result === 'stall').length / n),
        down_a_fight: +(f.reduce((t, x) => t + x.down, 0) / n).toFixed(2), dead_a_fight: +(f.reduce((t, x) => t + x.dead, 0) / n).toFixed(2),
        rounds_a_fight: +(f.reduce((t, x) => t + x.rounds, 0) / n).toFixed(1), n: f.length, boss_err: (f.find(x => x.bossErr) || {}).bossErr || null });
    }
    table.forEach(r => console.log(`${r.company.padEnd(18)} ${String(r.ladder).padStart(2)} ${r.boss.padEnd(16)} ${String(r.stood).padStart(2)} stood d${r.days}  won ${String(r.won_in_100).padStart(3)}  down ${r.down_a_fight}  dead ${r.dead_a_fight}  rounds ${r.rounds_a_fight}  ${r.minutes_auto} min on AUTO, ${r.minutes_hand} by hand (worst ${r.worst_minutes_hand})${r.boss_err ? '  BOSS ERR ' + r.boss_err : ''}`));
    console.log(`(${fights.length} fights, ${W} workers, ${Math.round((Date.now() - t0) / 1000)} s)`);
    if (arg('--json', null)) fs.writeFileSync(arg('--json'), JSON.stringify({ n: N, rows: rowsFile, table, fights }, null, 1));
    fs.rmSync(tmp, { recursive: true, force: true });
  }, e => { console.error(e); fs.rmSync(tmp, { recursive: true, force: true }); process.exit(1); });
}
