#!/usr/bin/env node
/* COMBAT THIRTEEN (VAMILY rule 530, Paolo 12/6: 'if my melee person has a gun in their bag, and my gun person has a melee in their
   bag, they shouldn't use it... the melee guy should never pull out a weapon unless he's physically unable to get there'; and 562(b):
   'If he has a crazy ass claymore, why is he still pulling out a pistol'). EVERY SWAP AUTO MAKES FOR HIS MEN, weighed against the
   rule, over many seeded AUTO fights (the tuning bench's live fight, both sides on AUTO), on the probe's companies
   (tools/bohemia_combat_thirteen_xp_probe_12_6_26.js: YOU with the claymore and the pistol in his bag, the crew's own kits: a club man
   carries a pistol, a pistol man a pipe, a rifleman a pistol).
   A man's JOB is the weapon in his hands at the fight's start (530(d)): a gun or a melee weapon.
   WRONG (the gate's two counts, 530(e)):
     melee_to_gun_in_reach  a melee man draws a gun from his bag while a man of theirs can be reached with his own melee weapon within
                            TWO of his turns' walks (the fight's own walk map, reach() with no turn's cap, two turns of his walk);
     gun_to_melee_with_a_shot  a gunman leaves HIS gun (for his bag's blade or another gun of the bag) while it has rounds (the
                            company's pool, rule 521) and a man of theirs he can shoot from where he stands, none beside him it
                            cannot fire at.
   Every number DRAFT (a probe, not a gate; the gate is gates/the_big_swing_gate.js J legs).
   Run: node tools/bohemia_combat_thirteen_jobs_probe_12_6_26.js [--n 100] */
'use strict';
const path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
const G = require(path.join(ROOT, 'tools/bohemia_tuning_the_whole_grid.js'));
const P = require(path.join(ROOT, 'tools/bohemia_combat_thirteen_xp_probe_12_6_26.js'));
const argv = process.argv, N = Number(argv[argv.indexOf('--n') + 1]) || 100;
const gunOf = (F, w) => !!w && (F._t.isRanged ? F._t.isRanged(w) : false);

/* can he reach a man of theirs with this melee weapon within two of his turns' walks (or from where he stands) */
function reachable(ctx, F, S, v, w) {
  if (v.netted || v.rooted) return false;
  const R = k => vm.runInContext("R('" + k + "')", ctx), r = /whip/i.test(w.class || '') ? 2 : R('ours.melee_reach');
  const them = S.units.filter(t => t.side !== v.side && F.onField(t) && !t.decoy);
  if (them.some(t => Math.max(Math.abs(t.x - v.x), Math.abs(t.y - v.y)) <= r)) return true;
  const two = 2 * F._t.walkCap(v), fld = F.reach(v, Infinity);
  return Object.keys(fld.best || {}).some(k => { if (fld.best[k] > two) return false; k = Number(k); const x = k % S.w, y = Math.floor(k / S.w);
    if (S.units.some(o => o !== v && F.onField(o) && o.x === x && o.y === y)) return false;   /* a tile a man already holds */
    return them.some(t => Math.max(Math.abs(t.x - x), Math.abs(t.y - y)) <= r); });
}
async function play(W) {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S;
  const st = G.STAGES[W.stage], base = G.mapCount(W.company, st.level || 1, st.skulls, undefined, 1);
  ctx.setSeed(W.seed);
  F.setup({ auto: true, formation: null, company: P.companyFor(W), cap: W.company, party: { faction: W.faction, count: Math.max(1, Math.round(base * W.mult)), days: st.day },
    days: st.day, district: W.district, cell: W.cell, act: 1 });
  S.deploy = false;
  const job = {}, hand0 = {}; S.units.filter(u => u.side === 'you').forEach(u => { job[u.id] = gunOf(F, u.weapon) ? 'gun' : 'melee'; hand0[u.id] = u.weapon; });
  const o = { swaps: 0, m2g: 0, m2gBad: 0, g2m: 0, g2mBad: 0, back: 0, ex: [] };
  let g = 0;
  while (!S.over && S.round <= 60 && g++ < 400000) {
    const v = F.current(); if (!v) break;
    let pre = null;
    if (v.side === 'you' && job[v.id] && (v.bag || []).length) {
      const melee = [v.weapon].concat(v.bag).filter(w => w && !gunOf(F, w) && !/shield/i.test(w.class || '') && !w.fists)[0] || null;
      const shot = gunOf(F, v.weapon) && S.units.some(t => t.side !== v.side && F.onField(t) && F.canStrike(v, t) && F._t.sideSees(v.side, t));   /* the fight's own: loaded, AP, breath, reach */
      const besideNoShot = gunOf(F, v.weapon) && S.units.some(t => t.side !== v.side && F.onField(t) && Math.max(Math.abs(t.x - v.x), Math.abs(t.y - v.y)) === 1 && !F._t.inRange(v, t));
      pre = { reach: melee ? reachable(ctx, F, S, v, melee) : false, rounds: v.rounds == null || v.rounds > 0, shot: shot, beside: besideNoShot, w: v.weapon };
    }
    const n0 = S.log.length;
    F.aiStep(v);
    if (!pre) continue;
    S.log.slice(n0).forEach(e => {
      if (e.t !== 'swap' || e.id !== v.id || e.shield) return;
      o.swaps++;
      const toGun = gunOf(F, v.weapon), fromGun = gunOf(F, pre.w);
      if (job[v.id] === 'melee' && toGun) { o.m2g++; if (pre.reach) { o.m2gBad++; o.ex.length < 4 && o.ex.push(W.k + ':' + v.name + ' r' + S.round + ' drew ' + e.to + ' with a man in two walks'); } }
      else if (job[v.id] === 'gun' && fromGun && pre.w === hand0[v.id]) { o.g2m++; if (pre.rounds && pre.shot && !pre.beside) { o.g2mBad++; o.ex.length < 4 && o.ex.push(W.k + ':' + v.name + ' r' + S.round + ' left his ' + e.from + ' for ' + e.to + ' with rounds and a shot'); } }
      else o.back++;
    });
  }
  o.result = S.over ? S.result : 'stalled';
  return o;
}
async function batch(n) {
  const ctx0 = await B.engineFor('today'), districts = ctx0.DB.boardKinds.districts, all = [];
  for (let k = 0; k < n; k++) { all.push(await play(P.fightOf(k, districts))); if (k % 10 === 9) process.stderr.write('.'); }
  process.stderr.write('\n');
  const t = k => all.reduce((s, o) => s + o[k], 0);
  return { fights: all.length, won: all.filter(o => o.result === 'won').length, swaps: t('swaps'), melee_to_gun: t('m2g'), melee_to_gun_in_reach: t('m2gBad'),
    gun_to_melee: t('g2m'), gun_to_melee_with_a_shot: t('g2mBad'), back_to_his_own: t('back'), e_g: [].concat.apply([], all.map(o => o.ex)).slice(0, 6) };
}
module.exports = { batch, play };
if (require.main === module) batch(N).then(r => console.log(JSON.stringify(r, null, 1)));
