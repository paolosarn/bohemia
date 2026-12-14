#!/usr/bin/env node
/* COMBAT THIRTEEN (VAMILY rule 562(a), Paolo 12/6, records/paolo_screens/BOHEMIA_PAOLO_YOU_LEVEL_SLOWER_12_6_26.jpg: 'the player that
   I started with is taking forever to get past level 5, but the other players are getting past level 5 past him'). MEASURE FIRST:
   experience per fight per man over many seeded AUTO fights (the live fight's own rules through tools/bohemia_tuning_auto_brain.js,
   both sides on AUTO), YOU against the rest, and where each man's experience came from: the party's share (80%, every man of his
   on the board) or the killer's (20%). Also every turn YOU spent: the claymore swung, the pistol drawn (with a man of theirs within
   two of his walks: rule 562(b)), the sweeps and how many each caught (rule 551), and the turns he was down.

   The company is the gate's: YOU first (the main man), a CLAYMORE (the greatsword: Overhead Strike, Split, Swing) in his hands and a
   PISTOL in his bag, as in his screenshot; the rest the crew's own kits at the same level. Every number is DRAFT (a probe, not a gate).
   Run: node tools/bohemia_combat_thirteen_xp_probe_12_6_26.js [--n 60] [--json out.json] */
'use strict';
process.env.BOHEMIA_THEIR_BRAIN = process.env.BOHEMIA_THEIR_BRAIN || 'today';
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
const G = require(path.join(ROOT, 'tools/bohemia_tuning_the_whole_grid.js'));
const argv = process.argv, N = Number(argv[argv.indexOf('--n') + 1]) || 60, OUT = argv.indexOf('--json') >= 0 ? argv[argv.indexOf('--json') + 1] : null;
const FACTIONS = ['brigands', 'brigands', 'kids', 'machines', 'heavies'], SWEEPS = /^(Swing|Split|Round Swing|Thresh|Reap|Shatter)$/;

/* the fight k: a company of n (4, 6 or 8), the middle stage (level 5, day 30, his screenshot's level), a faction, a size of party */
function fightOf(k, districts) {
  const W = B.fightOf(k, districts);
  W.company = [4, 6, 8][k % 3]; W.stage = 'middle'; W.faction = FACTIONS[k % 5]; W.mult = [0.8, 1, 1.25][Math.floor(k / 3) % 3];
  return W;
}
function companyFor(W) {
  const co = G.companyOf(W.company, W.stage);
  co[0] = Object.assign({}, co[0], { name: 'YOU', gear: Object.assign({}, co[0].gear || {}, { main: 'greatsword', off: null, bag: ['switched_pistol'] }) });
  return co;
}
async function play(W) {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S;
  const st = G.STAGES[W.stage], base = G.mapCount(W.company, st.level || 1, st.skulls, undefined, 1);
  ctx.setSeed(W.seed);
  F.setup({ auto: true, formation: null, company: companyFor(W), cap: W.company, party: { faction: W.faction, count: Math.max(1, Math.round(base * W.mult)), days: st.day },
    days: st.day, district: W.district, cell: W.cell, act: 1 });
  S.deploy = false;
  const you = S.units.filter(u => u.side === 'you' && u.main)[0];
  const o = { k: W.k, faction: W.faction, n: W.company, turns: 0, claymore: 0, pistolTurns: 0, drew: 0, drewNear: 0, sweeps: 0, caught: [], downAt: null, killsBy: {} };
  let g = 0, T = null;
  /* one of HIS turns, start to end (a turn is several of the fight's steps: a walk, then a swing, each its own aiStep) */
  const close = () => {
    if (!T) return;
    if (T.here2 >= 2) { o.here2 = (o.here2 || 0) + 1; if (T.swept && !T.moved) o.tookHere = (o.tookHere || 0) + 1; }
    if (T.walk2 >= 2 && T.walk2 > T.here2) { o.walk2 = (o.walk2 || 0) + 1; if (T.inRing) o.walk2Ring = (o.walk2Ring || 0) + 1;
      if (T.swept && T.moved) o.tookWalk = (o.tookWalk || 0) + 1; if (T.swept && T.moved && T.maxCaught >= 2) o.tookWalk2 = (o.tookWalk2 || 0) + 1; }
    T = null;
  };
  while (!S.over && S.round <= 60 && g < 400000) {
    const v = F.current(); if (!v) break;
    if (v !== you || (T && T.round !== S.round)) close();
    const n0 = S.log.length, w0 = v.weapon;
    let near2 = false;
    if (v === you && F.onField(v)) {
      /* a man of theirs within two of his walks: the fight's own reach map (tiles he can walk to this turn), two turns of it */
      const per = Math.max(1, Math.floor(v.apTurn / vm.runInContext("R('ap.move_cost.flat')", ctx)));
      near2 = S.units.some(t => t.side === 'them' && F.onField(t) && t.morale !== 'Fleeing' && Math.max(Math.abs(v.x - t.x), Math.abs(v.y - t.y)) <= 2 * per + 1);
    }
    /* what a sweep could catch this turn, at its start: from where he stands, and from any tile his walk reaches with the AP for it
       left (F.reach's own map; he is moved there and back, nothing else touched) */
    if (v === you && !T && F.onField(v) && !v.down) {
      o.turns++;
      T = { round: S.round, x: v.x, y: v.y, here2: 0, walk2: 0, inRing: F.zocOn(v, v.x, v.y).length > 0, swept: false, moved: false, maxCaught: 0 };
      const best = (x, y, ap) => { const ox = v.x, oy = v.y, oa = v.ap; v.x = x; v.y = y; v.ap = ap; let m = 0;
        try { F.sweepSkills(v.weapon).forEach(sk => { if (!F.shapeOf(sk)) return; S.units.forEach(t => { if (t.side === 'them' && F.canSweep(v, t, sk.name) && F.sideSees('you', t)) m = Math.max(m, F.shapeFoes(v, t, sk).length); }); }); }
        finally { v.x = ox; v.y = oy; v.ap = oa; } return m; };
      T.here2 = best(v.x, v.y, v.ap);
      /* AUTO ONE 12/14 (rule 640(c), newer than 551(a)): a tile past his best man before the lines meet is no walk AUTO may take (the weaker
         men follow their best man in), so it is no offer either; asked of the rule itself (F._t.pastHisBest), the old brain has none */
      const T6 = F._t || {}, hl6 = T6.pastHisBest && T6.leadField ? T6.leadField(v) : null;
      const fld = F.reach(v); Object.keys(fld.best || {}).forEach(k => { k = Number(k); const x = k % S.w, y = Math.floor(k / S.w); if (x === v.x && y === v.y) return; if (hl6 && T6.pastHisBest(v, x, y, hl6)) return; T.walk2 = Math.max(T.walk2, best(x, y, v.ap - fld.best[k])); });
      if (w0 && /greatsword/.test(w0.id)) o.claymore++; else o.pistolTurns++;
    }
    F.aiStep(v); g++;
    if (v === you && T) {
      if (v.x !== T.x || v.y !== T.y) T.moved = true;
      /* a sweep's blows are logged one a man (the first without the sweep flag, the rest with it): one act, the men it caught */
      let act = null, lu = null;
      S.log.slice(n0).forEach(e => {
        /* THE LINEUP (551(g)): the walk out of a ring for a swing, its chance to walk clear, and whether a free swing held him */
        if (e.t === 'lineup' && e.id === v.id) { lu = { pass: e.pass / 100, swings: e.swings, held: false }; (o.lineups = o.lineups || []).push(lu); }
        if (e.t === 'held' && e.id === v.id && lu) lu.held = true;
        if (e.t === 'swap' && e.id === v.id && /pistol|revolver/i.test(e.to || '')) { o.drew++; if (near2) o.drewNear++; }
        if (e.t !== 'attack' || e.id !== v.id || e.free) return;
        if (!e.sweep) { if (act) { o.caught.push(act.n); T.maxCaught = Math.max(T.maxCaught, act.n); } if (/greatsword/.test((v.weapon || {}).id || '')) o.blows = (o.blows || 0) + 1;
          act = SWEEPS.test(e.skill || '') ? { n: 1 } : null; if (act) { o.sweeps++; T.swept = true; } }
        else if (act) act.n++;
      });
      if (act) { o.caught.push(act.n); T.maxCaught = Math.max(T.maxCaught, act.n); }
    }
  }
  close();
  o.result = S.over ? S.result : 'stalled'; o.rounds = S.round;
  o.men = S.units.filter(u => u.side === 'you' && F.fighter(u)).map(u => ({ name: u.name, main: !!u.main, xp: Math.round(u.xpGained || 0), kills: u.kills | 0, down: !!u.down, dead: !!u.dead,
    weapon: u.weapon && u.weapon.id, level: u.level }));
  return o;
}
/* every number of one batch, for the gate (gates/the_big_swing_gate.js) and the command line */
function summary(all) {
  let you = 0, rest = 0, restN = 0, youK = 0, restK = 0, fights = 0, youBelow = 0, youLast = 0, youDown = 0;
  const rel = [];
  all.forEach(o => {
    const y = o.men.filter(m => m.main)[0], others = o.men.filter(m => !m.main);
    if (!y || !others.length) return;
    fights++; you += y.xp; youK += y.kills; others.forEach(m => { rest += m.xp; restK += m.kills; restN++; });
    const mean = others.reduce((s, m) => s + m.xp, 0) / others.length, lo = Math.min.apply(null, others.map(m => m.xp));
    rel.push(y.xp / Math.max(1, mean)); if (y.xp < mean) youBelow++; if (y.xp < lo) youLast++; if (y.down) youDown++;
  });
  const tt = all.reduce((s, o) => s + o.turns, 0), cl = all.reduce((s, o) => s + o.claymore, 0), pt = all.reduce((s, o) => s + o.pistolTurns, 0);
  const dr = all.reduce((s, o) => s + o.drew, 0), dn = all.reduce((s, o) => s + o.drewNear, 0), sw = all.reduce((s, o) => s + o.sweeps, 0);
  const caught = [].concat.apply([], all.map(o => o.caught)), c2 = caught.filter(c => c >= 2).length, lu = [].concat.apply([], all.map(o => o.lineups || []));
  rel.sort((a, b) => a - b);
  const sum = {
    fights: fights, won: all.filter(o => o.result === 'won').length,
    you_xp_per_fight: +(you / fights).toFixed(1), rest_xp_per_fight_per_man: +(rest / restN).toFixed(1),
    you_kills_per_fight: +(youK / fights).toFixed(2), rest_kills_per_fight_per_man: +(restK / restN).toFixed(2),
    you_under_the_party_mean: youBelow, you_under_every_man: youLast, you_down: youDown,
    you_over_mean_median: +rel[Math.floor(rel.length / 2)].toFixed(2),
    you_turns: tt, claymore_turns: cl, pistol_turns: pt, pistol_drawn: dr, pistol_drawn_with_a_man_in_two_walks: dn, sweeps: sw,
    swings_catching_two_or_more: c2 + ' of ' + caught.length, claymore_blows_of_choice: all.reduce((s, o) => s + (o.blows || 0), 0),
    turns_two_on_offer_here: all.reduce((s, o) => s + (o.here2 || 0), 0), taken_here: all.reduce((s, o) => s + (o.tookHere || 0), 0),
    turns_more_on_offer_a_walk_away: all.reduce((s, o) => s + (o.walk2 || 0), 0), of_them_in_a_ring: all.reduce((s, o) => s + (o.walk2Ring || 0), 0),
    walked_and_swept: all.reduce((s, o) => s + (o.tookWalk || 0), 0), walked_and_caught_two: all.reduce((s, o) => s + (o.tookWalk2 || 0), 0),
    lineups: lu.length, lineups_held: lu.filter(l => l.held).length, lineups_held_predicted: +lu.reduce((s, l) => s + 1 - l.pass, 0).toFixed(2),
    lineup_pass_lowest: lu.length ? Math.min.apply(null, lu.map(l => l.pass)) : null
  };
  /* for the gate: the raw counts, and every man's experience a fight (YOU's and the others', pooled) */
  const youXp = [], restXp = [];
  all.forEach(o => o.men.forEach(m => (m.main ? youXp : restXp).push(m.xp)));
  Object.defineProperty(sum, 'raw', { enumerable: false, value: { c2: c2, swings: caught.length, blows: sum.claymore_blows_of_choice, lineups: lu, youXp: youXp, restXp: restXp,
    here: sum.turns_two_on_offer_here, tookHere: sum.taken_here, walk: sum.turns_more_on_offer_a_walk_away, tookWalk: sum.walked_and_caught_two } });
  return sum;
}
async function batch(n, from) {
  const ctx0 = await B.engineFor('today'), districts = ctx0.DB.boardKinds.districts, all = [];
  for (let k = from || 0; k < (from || 0) + n; k++) { all.push(await play(fightOf(k, districts))); if (k % 10 === 9) process.stderr.write('.'); }
  process.stderr.write('\n');
  return all;
}
module.exports = { play, fightOf, companyFor, summary, batch };
if (require.main === module) (async () => {
  const all = await batch(N), sum = summary(all);
  console.log(JSON.stringify(sum, null, 1));
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ sum: sum, fights: all }, null, 1));
})();
