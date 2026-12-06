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
   JOBS 7 12/6 (VAMILY rule 523, MORE FOLLOWERS; the thresholds stay, the gains grow, the coordinator's default A about x3): three tables
   now, NOW (renown.json as it stands: a job done, a fight by its band's Battle Brothers worth, renown.json won_fight, the day's fade only
   past the first rank), BATTLE BROTHERS' own (+25 a job, +5 a fight, the fade while above 0: JOBS 4's) and BEFORE (a job 100, five a
   man). A fight on NOW is 523(g)'s two: an easy one (three thugs) and a middling one (six raiders), their worth read out of
   records/target/bb/enemies.json, their mean a fight. And 523(g)'s own case, played: a three-day job with one easy and one middling
   fight, the jobs to 450, 1,050 and 1,500.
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

function run(job, fight, day, fightsPerDay, days, floor) {
  const jobsPerDay = fightsPerDay / F, reached = {}; let s = 0, jobs = 0, owed = 0; floor = floor || 0;
  for (let d = 1; d <= days; d++) {
    owed += jobsPerDay;
    while (owed >= 1) { owed -= 1; jobs++; s += job + fight * F; }
    if (s > floor) s = Math.max(floor, s + day);
    BANDS.forEach(b => { if (b.at > 0 && reached[b.at] == null && s >= b.at) reached[b.at] = { day: d, jobs }; });
  }
  return reached;
}
/* JOBS 7: a won fight's worth on NOW, by renown.json won_fight and the kinds' own Battle Brothers worth (enemies.json xp) */
const EN = J('records/target/bb/enemies.json'), XP = {}; (EN.rows || EN).forEach(r => { if (r && r.id) { const m = String(r.xp == null ? 0 : r.xp).match(/\d+(\.\d+)?/g); XP[r.id] = m ? Math.max.apply(null, m.map(Number)) : 0; } });
const W = RN.won_fight ? RN.won_fight.value : null;
function worth(band) { if (!W) return G.fight_won; const xp = band.reduce((t, k) => t + (XP[k] || 0), 0); return Math.max(G.fight_won, Math.min(W.most, Math.round(xp / W.worth_per_follower))); }
const EASY = ['brigand_thug', 'brigand_thug', 'brigand_thug'], MIDDLING = Array(6).fill('brigand_raider');
const FIGHT_NOW = (worth(EASY) + worth(MIDDLING)) / 2;
const UP = BANDS.filter(b => b.at > 0).map(b => b.at).sort((a, b) => a - b), FLOOR = RN.fade_from_rank && RN.fade_from_rank.value > 0 ? UP[RN.fade_from_rank.value - 1] : 0;
/* 523(g)'s case: a job of three days with one easy and one middling fight, the fade each day past the floor */
function caseG(target, job, fights, day, floor) { let s = 0, j = 0; while (s < target && j < 999) { j++; s += job + fights; for (let d = 0; d < 3; d++) if (s > floor) s = Math.max(floor, s + day); } return j; }
const OLD = { job: 100, fight: 5 * 4, day: -3, floor: 0 }, BB = { job: 25, fight: 5, day: -3, floor: 0 },
  NEW = { job: G.civilian_contract_done, fight: FIGHT_NOW, day: G.day, floor: FLOOR };
const paces = [{ id: 'ours', say: 'our map (5.2 fights a day)', fpd: 5.2 }, { id: 'every_two_days', say: 'a job every two days', fpd: F / 2 }, { id: 'bb', say: "Battle Brothers' map (1 fight a day)", fpd: 1 }];
const out = { fights_per_job: Math.round(F * 100) / 100, kinds: per, gains: G, fight_now: FIGHT_NOW, easy: worth(EASY), middling: worth(MIDDLING), fade_floor: FLOOR, rows: [] };
BANDS.filter(b => b.at > 0 && b.at <= 4000).forEach(b => {
  const row = { at: b.at, word: b.word, bb: b.bb, slot: (SLOTS.filter(s => s[0] === b.at)[0] || [null, null])[1] };
  paces.forEach(p => { row['new_' + p.id] = run(NEW.job, NEW.fight, NEW.day, p.fpd, 400, NEW.floor)[b.at] || null; row['bbt_' + p.id] = run(BB.job, BB.fight, BB.day, p.fpd, 400, 0)[b.at] || null;
    row['old_' + p.id] = run(OLD.job, OLD.fight, OLD.day, p.fpd, 400, 0)[b.at] || null; });
  out.rows.push(row); });
const e = out.easy, m = out.middling;
out.case_g = { job: NEW.job, easy: e, middling: m, before_rank: NEW.job + e + m, after_rank: NEW.job + e + m + 3 * NEW.day, bb_job: BB.job + 2 * BB.fight + 3 * BB.day,
  now: { 450: caseG(450, NEW.job, e + m, NEW.day, FLOOR), 1050: caseG(1050, NEW.job, e + m, NEW.day, FLOOR), 1500: caseG(1500, NEW.job, e + m, NEW.day, FLOOR) },
  bb: { 450: caseG(450, BB.job, 2 * BB.fight, BB.day, 0), 1050: caseG(1050, BB.job, 2 * BB.fight, BB.day, 0), 1500: caseG(1500, BB.job, 2 * BB.fight, BB.day, 0) } };
const fmt = r => r ? 'day ' + String(r.day).padStart(3) + ', ' + String(r.jobs).padStart(3) + ' jobs' : 'past day 400';
console.log('MORE FOLLOWERS (rule 523) AGAINST BATTLE BROTHERS\' PACE: a job brings ' + out.fights_per_job + ' fights (the kinds\' own data); a fight now ' + FIGHT_NOW + ' (easy ' + e + ', middling ' + m + '); a job is worth ' +
  (NEW.job + NEW.fight * F).toFixed(1) + ' now, ' + (BB.job + BB.fight * F).toFixed(1) + ' at Battle Brothers\' table, ' + (OLD.job + OLD.fight * F).toFixed(1) + ' before; -3 a day past ' + FLOOR);
out.rows.forEach(r => console.log('  ' + String(r.at).padStart(5) + ' ' + (r.word + (r.slot ? ' (follower slot ' + r.slot + ')' : '')).padEnd(46) +
  '  NOW ours ' + fmt(r.new_ours) + ' | BB table ' + fmt(r.bbt_ours) + '   BEFORE ours ' + fmt(r.old_ours)));
const g = out.case_g;
console.log('  523(g): a three-day job, one easy and one middling fight: +' + g.before_rank + ' before the first rank, +' + g.after_rank + ' after (Battle Brothers\' table +' + g.bb_job + '); 450 in ' + g.now[450] + ' jobs (was ' + g.bb[450] + '), 1,050 in ' + g.now[1050] + ' (was ' + g.bb[1050] + '), 1,500 in ' + g.now[1500] + ' (was ' + g.bb[1500] + ')');
const a = process.argv.indexOf('--json'); if (a > 0) fs.writeFileSync(process.argv[a + 1], JSON.stringify(out, null, 1));
module.exports = out;
