#!/usr/bin/env node
/* JOBS 4 12/4 -- RENOWN AT BATTLE BROTHERS' PACE: JOBS AND DAYS TO EACH RANK (VAMILY rule 506(e); the handoff: 'measured from his seat:
   days and jobs to each rank against Battle Brothers').
   What it reads, never a copy: the ranks and the gains (records/target/bb/renown.json), the fights a job brings (the job kinds' own legs,
   twists and turns in records/target/BOHEMIA_JOB_KINDS.json, each by its chance; the nine kinds the code plays are counted by what their
   rows say: a camp one fight, a hunt its packs, a defence its waves, a patrol its bands, a caravan one raid in three, a find one in two).
   The pace (how many fights a map day) is MEASURED ELSEWHERE AND SAID ON ITS FACE: ours 5.2 fights a 24-hour map day, TUNING's 602 real
   trips (records/BOHEMIA_TUNING_HEALING_ON_OUR_CLOCK_10_26_26.md s0.1); Battle Brothers about one a day (the same record s0.2: 'about a
   day, 24 map hours (12 to 48)'). Every fight is a job's fight here (the same simplification both sides).
   It plays a company day by day: jobs at the pace, each paid the job done and each fight won, the day's fade while above 0, and prints the
   day and the job count each rank is reached, for the old gains (a job 100, five a man, four men a fight) and Battle Brothers' table.
   Usage: node tools/bohemia_jobs_renown_pace.js [--json out.json]
*/
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const RN = J('records/target/bb/renown.json'), K = J('records/target/BOHEMIA_JOB_KINDS.json');
const G = RN.gains.value, BANDS = RN.bands.value, SLOTS = RN.slots.value;

/* the fights a job brings, kind by kind, each by its chance */
const CODE = { 'clear-camp': 1, 'hunt-kind': 2.5, 'hold-defend': 2, patrol: 1.5, 'haul-caravan': 0.33, 'find-place': 0.5, 'find-person': 0.5, carry: 1, 'recover-return': 1, 'clear-crew': 1 };
const per = {};
Object.keys(K.kinds).forEach(k => { const v = K.kinds[k];
  if (Array.isArray(v.legs) && v.legs.length) {
    let f = v.legs.filter(L => L.fight).length;
    if (v.twist && v.twist.leg && v.twist.leg.fight) f += +v.twist.rate || 0;
    (v.turns || []).forEach(t => { if (t.leg && t.leg.fight) f += +t.rate || 0; });
    per[k] = f;
  } else if (CODE[k] != null) per[k] = CODE[k]; });
const kinds = Object.keys(per), F = kinds.reduce((t, k) => t + per[k], 0) / kinds.length;

function run(job, fight, day, fightsPerDay, days) {
  const jobsPerDay = fightsPerDay / F, reached = {}; let s = 0, jobs = 0, owed = 0;
  for (let d = 1; d <= days; d++) {
    owed += jobsPerDay;
    while (owed >= 1) { owed -= 1; jobs++; s += job + fight * F; }
    if (s > 0) s = Math.max(0, s + day);
    BANDS.forEach(b => { if (b.at > 0 && reached[b.at] == null && s >= b.at) reached[b.at] = { day: d, jobs }; });
  }
  return reached;
}
const OLD = { job: 100, fight: 5 * 4, day: -3 }, NEW = { job: G.civilian_contract_done, fight: G.fight_won, day: G.day };
const paces = [{ id: 'ours', say: 'our map (5.2 fights a day)', fpd: 5.2 }, { id: 'every_two_days', say: 'a job every two days', fpd: F / 2 }, { id: 'bb', say: "Battle Brothers' map (1 fight a day)", fpd: 1 }];
const out = { fights_per_job: Math.round(F * 100) / 100, kinds: per, gains: G, rows: [] };
BANDS.filter(b => b.at > 0 && b.at <= 4000).forEach(b => {
  const row = { at: b.at, word: b.word, bb: b.bb, slot: (SLOTS.filter(s => s[0] === b.at)[0] || [null, null])[1] };
  paces.forEach(p => { row['new_' + p.id] = run(NEW.job, NEW.fight, NEW.day, p.fpd, 400)[b.at] || null; row['old_' + p.id] = run(OLD.job, OLD.fight, OLD.day, p.fpd, 400)[b.at] || null; });
  out.rows.push(row); });
const fmt = r => r ? 'day ' + String(r.day).padStart(3) + ', ' + String(r.jobs).padStart(3) + ' jobs' : 'past day 400';
console.log('RENOWN AT BATTLE BROTHERS\' PACE: a job brings ' + out.fights_per_job + ' fights (the kinds\' own data); a job is worth ' + (NEW.job + NEW.fight * F).toFixed(1) + ' now, ' + (OLD.job + OLD.fight * F).toFixed(1) + ' before; -3 a day');
out.rows.forEach(r => console.log('  ' + String(r.at).padStart(5) + ' ' + (r.word + (r.slot ? ' (follower slot ' + r.slot + ')' : '')).padEnd(46) +
  '  NOW ours ' + fmt(r.new_ours) + ' | BB pace ' + fmt(r.new_bb) + '   BEFORE ours ' + fmt(r.old_ours)));
const a = process.argv.indexOf('--json'); if (a > 0) fs.writeFileSync(process.argv[a + 1], JSON.stringify(out, null, 1));
module.exports = out;
