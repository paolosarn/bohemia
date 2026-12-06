#!/usr/bin/env node
/* BESTIARY ELEVEN 12/6 -- THE HARD JOB, MEASURED (THE GIANTS ARE ONE A6, records/BOHEMIA_BESTIARY_ELEVEN_ONE_BUDGET_A_JOB_12_6_26.md): eight men of
   level 7 on day 50 against their three-skull job as the map asks it, and the same job dressed for other days and at other counts, the
   live fight, both sides AUTO, N seeds. Run it on a worktree of main for BEFORE. node tools/bohemia_bestiary_eleven_a6_probe.js [N] */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = require('path').join(__dirname, '..');
const G = require(path.join(ROOT, 'tools/bohemia_tuning_the_whole_grid.js'));
const B7 = require(path.join(ROOT, 'tools/bohemia_bestiary_seven_bench.js'));
(async () => {
  const ctx = await G.engine(true, null), F = ctx.FIGHT;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'a6_'));
  const co = (men, lv) => { cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--men', String(men), '--levels', String(lv), '--kit', 'late', '--company-out', path.join(tmp, 'co' + men), '--company-only', '1'], { stdio: 'ignore' });
    return JSON.parse(fs.readFileSync(path.join(tmp, 'co' + men + '_L' + lv + '_late.json'), 'utf8')); };
  const N = +process.argv[2] || 20;
  const play = (men, party) => { let won = 0, down = 0, rounds = 0, them = [];
    for (let k = 0; k < N; k++) { ctx.setSeed(9100 + k);
      F.setup({ auto: true, formation: null, company: men, cap: men.length, days: party.days, party: Object.assign({ difficulty: 0 }, party) });
      if (k === 0) them = F.S.units.filter(u => u.side === 'them').map(u => u.kind);
      let gq = 0; const idle = G.idleWatch(F); while (!F.S.over && gq < 400000) { const u = F.current(); if (!u) break; F.aiStep(u); gq++; if (idle()) break; }
      const ids = new Set(F.S.units.filter(u => u.side === 'you').map(u => u.id)); if (F.S.over && F.S.result === 'won') won++; rounds += F.S.round;
      F.S.log.forEach(e => { if (ids.has(e.id) && e.t === 'down') down++; }); }
    return { won: Math.round(100 * won / N), down: +(down / N).toFixed(1), rounds: +(rounds / N).toFixed(1), them: them.join(',') }; };
  const eight = co(8, 7);
  const e7 = B7.mapAt({ strength: 209.6, counted: 8 }, 8, 50, 0).ask('job', { skulls: 3 });
  console.log('ask', JSON.stringify({ count: e7.count, days: e7.days, over: e7.over, cal: e7.cal }));
  const base = { faction: 'brigands', count: e7.count, days: e7.days, over: e7.over, skulls: 3, cal: e7.cal };   /* the calendar the map hands (ONE BUDGET A JOB) */
  for (const [lab, o] of [['as asked', {}], ['dressed d50', { days: 50 }], ['dressed d60', { days: 60 }], ['count 11', { count: 11 }], ['count 10', { count: 10 }], ['over 1', { over: 1 }], ['2 skulls ask', null]]) {
    let p = Object.assign({}, base, o || {});
    if (!o) { const e2 = B7.mapAt({ strength: 209.6, counted: 8 }, 8, 50, 0).ask('job', { skulls: 2 }); p = { faction: 'brigands', count: e2.count, days: e2.days, over: e2.over, skulls: 2, cal: e2.cal }; }
    const r = play(eight, p); console.log(lab.padEnd(13), JSON.stringify(p), '->', r.won, 'won,', r.down, 'down,', r.rounds, 'rounds |', r.them);
  }
})().catch(e => { console.error(e.stack); process.exit(1); });
