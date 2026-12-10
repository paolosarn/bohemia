#!/usr/bin/env node
/* COMBAT FOURTEEN (VAMILY rule 591(a), Paolo 12/7: 'morale does not matter in my game for some reason. I've never seen it impact
   anything... it's important, bro'). MEASURE FIRST: over many seeded AUTO fights (the live fight's own rules through
   tools/bohemia_tuning_auto_brain.js, both sides on AUTO, the same fights the tuning bench plays), how often a man's morale moves,
   which side, to which rung, what moved it, how long a man spends off Steady, how often a fight ends because their nerve broke,
   and how often a blow is big enough to roll a struck check at all (Battle Brothers' 15 hit points). Every number is a probe, not a
   gate. Run: node tools/bohemia_combat_fourteen_morale_probe_12_10_26.js [--n 60] [--json out.json] */
'use strict';
process.env.BOHEMIA_THEIR_BRAIN = process.env.BOHEMIA_THEIR_BRAIN || 'today';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
const argv = process.argv, N = Number(argv[argv.indexOf('--n') + 1]) || 60, OUT = argv.indexOf('--json') >= 0 ? argv[argv.indexOf('--json') + 1] : null;
/* --mood M: every man of his walks in with mood M (engine/bohemia_mood.js's 0 to 100), through the fight's own company door */
const MOOD = argv.indexOf('--mood') >= 0 ? Number(argv[argv.indexOf('--mood') + 1]) : null;

async function play(W) {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S;
  let count;
  if (MOOD === null) count = B.setupFight(ctx, W);
  else { const G = require(path.join(ROOT, 'tools/bohemia_tuning_the_whole_grid.js')), st = G.STAGES[W.stage], co = G.companyOf(W.company, W.stage).map(c => Object.assign({}, c, { mood: MOOD }));
    count = Math.max(1, Math.round(G.mapCount(W.company, st.level || 1, st.skulls, undefined, 1) * W.mult)); ctx.setSeed(W.seed);
    F.setup({ auto: true, formation: null, company: co, cap: W.company, party: { faction: W.faction, count: count, days: st.day }, days: st.day, district: W.district, cell: W.cell, act: 1 }); }
  S.deploy = false;
  const STATES = ['Unbreakable', 'Confident', 'Steady', 'Wavering', 'Breaking', 'Fleeing'];
  const o = { k: W.k, faction: W.faction, n: W.company, them: count, moves: { you: {}, them: {} }, rallies: { you: 0, them: 0 },
    hits: 0, hits15: 0, manTurns: { you: 0, them: 0 }, offSteady: { you: 0, them: 0 }, everMoved: { you: 0, them: 0 }, men: { you: 0, them: 0 },
    fled: { you: 0, them: 0 }, allflee: 0, startConfident: 0, startAt: {}, whys: { you: {}, them: {} }, overRound: null, allfleeRound: null };
  const moved = {};
  S.units.forEach(u => { if (F.fighter ? F.fighter(u) || u.side === 'them' : true) { o.men[u.side]++; if (u.morale === 'Confident' && u.side === 'you') o.startConfident++; if (u.side === 'you') o.startAt[u.morale] = (o.startAt[u.morale] || 0) + 1; } });
  let g = 0, seen = 0;
  while (!S.over && S.round <= 60 && g < 400000) {
    const v = F.current(); if (!v) break;
    if (F.onField(v) && !v.down) { o.manTurns[v.side]++; if (v.morale !== 'Steady') o.offSteady[v.side]++; }
    F.aiStep(v); g++;
    S.log.slice(seen).forEach(e => {
      const u = e.id ? F.byId(e.id) : null;
      if (e.t === 'morale' && u) { o.moves[u.side][e.to] = (o.moves[u.side][e.to] || 0) + 1; moved[u.id] = u.side; const w = e.why || 'none'; o.whys[u.side][w] = (o.whys[u.side][w] || 0) + 1; }
      if (e.t === 'rally' && u) o.rallies[u.side]++;
      if (e.t === 'allflee') { o.allflee++; if (o.allfleeRound === null) o.allfleeRound = S.round; }
      if (e.t === 'attack' && e.hit) { o.hits++; if ((e.hp || 0) >= 15) o.hits15++; (e.also || []).forEach(a => { if (a.hit) { o.hits++; if ((a.hp || 0) >= 15) o.hits15++; } }); }
      if (e.t === 'fled' && u && !e.retreat) o.fled[u.side]++;
    });
    seen = S.log.length;
  }
  Object.keys(moved).forEach(id => o.everMoved[moved[id]]++);
  o.result = S.over ? S.result : 'stalled'; o.rounds = S.round;
  o.endedOnNerve = S.over && S.units.filter(u => u.side === 'them' && F.onField(u)).some(u => u.morale === 'Fleeing');
  return o;
}
function summary(all) {
  const add = (k, side) => all.reduce((s, o) => s + o[k][side], 0);
  const movesOf = side => { const m = {}; all.forEach(o => Object.keys(o.moves[side]).forEach(k => { m[k] = (m[k] || 0) + o.moves[side][k]; })); return m; };
  return {
    fights: all.length, won: all.filter(o => o.result === 'won').length, rounds_mean: +(all.reduce((s, o) => s + o.rounds, 0) / all.length).toFixed(1),
    hits: all.reduce((s, o) => s + o.hits, 0), hits_15_or_more: all.reduce((s, o) => s + o.hits15, 0),
    our_men: add('men', 'you'), our_men_whose_morale_ever_moved: add('everMoved', 'you'), our_moves: movesOf('you'), our_rallies: add('rallies', 'you'),
    our_turns: add('manTurns', 'you'), our_turns_off_steady: add('offSteady', 'you'), our_men_fled: add('fled', 'you'), ours_started_confident: all.reduce((s, o) => s + o.startConfident, 0),
    their_men: add('men', 'them'), their_men_whose_morale_ever_moved: add('everMoved', 'them'), their_moves: movesOf('them'), their_rallies: add('rallies', 'them'),
    their_turns: add('manTurns', 'them'), their_turns_off_steady: add('offSteady', 'them'), their_men_fled: add('fled', 'them'),
    fights_where_they_all_broke: all.filter(o => o.allflee > 0).length, fights_ended_with_theirs_fleeing: all.filter(o => o.endedOnNerve).length,
    ours_started_at: (() => { const m = {}; all.forEach(o => Object.keys(o.startAt).forEach(k => { m[k] = (m[k] || 0) + o.startAt[k]; })); return m; })(),
    our_whys: (() => { const m = {}; all.forEach(o => Object.keys(o.whys.you).forEach(k => { m[k] = (m[k] || 0) + o.whys.you[k]; })); return m; })(),
    their_whys: (() => { const m = {}; all.forEach(o => Object.keys(o.whys.them).forEach(k => { m[k] = (m[k] || 0) + o.whys.them[k]; })); return m; })()
  };
}
async function batch(n, from) {
  const ctx0 = await B.engineFor('today'), districts = ctx0.DB.boardKinds.districts, all = [];
  for (let k = from || 0; k < (from || 0) + n; k++) { all.push(await play(B.fightOf(k, districts))); if (k % 10 === 9) process.stderr.write('.'); }
  process.stderr.write('\n');
  return all;
}
module.exports = { play, summary, batch };
if (require.main === module) (async () => {
  const all = await batch(N), sum = summary(all);
  console.log(JSON.stringify(sum, null, 1));
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ summary: sum, fights: all }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
