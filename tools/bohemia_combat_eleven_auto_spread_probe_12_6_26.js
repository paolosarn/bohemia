#!/usr/bin/env node
/* COMBAT ELEVEN (VAMILY rule 516(c), Paolo 12/5 and 12/6: 'I don't see my team trying to squish the other team one percent of the
   time... you're spreading people apart'): WHERE THE SPREAD COMES FROM, measured on the AUTO gate's own fights
   (gates/auto_kills_one_at_a_time_gate.js: tools/bohemia_tuning_auto_brain.js fightOf, the live fight's rules, AUTO both sides).

   Every blow of ours that LANDS on a man of theirs who was whole (his health full) makes a new hurt man: that is what the gate's
   F2 counts at each round's end. Each such blow is put in one box:
     focus        on the round's named man (the brain's own S.focus)
     free         a free swing (their man walked out of, or into, our reach)
     sweep        a swing that strikes several (the second man and on)
     hurt_in_reach  a blow of choice on a whole man while a HURT man stood in his reach from where he stood
     walked_past  he walked, and from where he started a man of theirs was already in his reach
     fresh_only   a blow of choice on a whole man with no hurt man in his reach
   And per round: the named man changed while the last one still stood (and could be reached by someone), the hurt left standing.
   Run: node tools/bohemia_combat_eleven_auto_spread_probe_12_6_26.js [--n 20] [--lesson] */
'use strict';
process.env.BOHEMIA_THEIR_BRAIN = 'bank';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
const argv = process.argv, N = Number(argv[argv.indexOf('--n') + 1]) || 20;

async function play(W) {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S;
  B.setupFight(ctx, W); S.deploy = false;
  const box = { focus: 0, free: 0, sweep: 0, hurt_in_reach: 0, walked_past: 0, fresh_only: 0 }, ex = {};
  const out = { k: W.k, box: box, ex: ex, switches: 0, keptRounds: 0, rounds: 0, hurtSum: 0, blowsChoice: 0, onFocus: 0, offWhy: {}, leaderAlive: 0, leaderRounds: 0 };
  let g = 0, lastRound = S.round, lastFocus = null;
  const them = () => S.units.filter(u => u.side === 'them' && F.onField(u) && u.morale !== 'Fleeing');
  const endRound = () => {
    out.rounds++; const hs = them().filter(u => u.hp < u.hpMax); out.hurtSum += hs.length;
    const nm = S.focus && S.focus.id; hs.forEach(u => { if (u.id === nm || u.id === S.keep) out.hurtNamed = (out.hurtNamed || 0) + 1; else if (u.hp + u.armB < 0.5 * (u.hpMax + (u.armBMax || 0))) out.hurtHalf = (out.hurtHalf || 0) + 1; });
    const f = S.focus && S.focus.id ? S.focus.id : null;
    if (lastFocus && f && f !== lastFocus) { const o = F.byId(lastFocus); if (o && F.onField(o) && o.morale !== 'Fleeing') out.switches++; else out.keptRounds++; } else if (f) out.keptRounds++;
    lastFocus = f;
    const lead = S.units.filter(u => u.side === 'them' && (u.champion || u.captain || /leader|champion/.test(u.kind)));
    if (lead.length) { out.leaderRounds++; if (lead.some(u => F.onField(u))) out.leaderAlive++; }
  };
  while (!S.over && S.round <= 60 && g < 400000) {
    const v = F.current(); if (!v) break;
    const n0 = S.log.length, x0 = v.x, y0 = v.y;
    const whole = {}; S.units.forEach(u => { if (u.side === 'them') whole[u.id] = u.hp >= u.hpMax; });
    let hurtReach = false, anyReach = false;
    if (v.side === 'you') {
      S.units.forEach(t => { if (t.side !== 'them' || !F.onField(t) || !F.canStrike(v, t) || !F.sideSees('you', t)) return; anyReach = true; if (t.hp < t.hpMax && t.morale !== 'Fleeing') hurtReach = true; });
    }
    F.aiStep(v); g++;
    const walked = v.x !== x0 || v.y !== y0;
    S.log.slice(n0).forEach(e => {
      if (e.t !== 'attack') return;
      const a = F.byId(e.id); if (!a || a.side !== 'you') return;
      const t = F.byId(e.to); if (!t || t.side !== 'them') return;
      if (!e.free && !e.sweep && !e.astray && e.id === v.id) {
        out.blowsChoice++;
        if (v.pick && v.pick.focus === e.to) out.onFocus++; else if (v.pick) { const w = v.pick.why || 'none'; out.offWhy[w] = (out.offWhy[w] || 0) + 1; }
      }
      if (!e.hit || !whole[e.to]) return;
      whole[e.to] = false;   /* only the first blow that hurts him */
      let k;
      if (e.free) k = 'free';
      else if (e.sweep && S.focus && e.to !== S.focus.id) k = 'sweep';
      else if (S.focus && e.to === S.focus.id) k = 'focus';
      else if (e.id !== v.id) k = 'free';
      else if (hurtReach) k = 'hurt_in_reach';
      else if (walked && anyReach) k = 'walked_past';
      else k = 'fresh_only';
      box[k]++;
      (ex[k] = ex[k] || []).length < 3 && ex[k].push(W.k + ':' + e.id + '>' + t.kind + '@r' + S.round + (v.btLast ? ' [' + v.btLast.slice(0, 3).join(' | ') + ']' : ''));
    });
    /* any man of theirs whole before this step and hurt after it with no blow of ours on him: what else hurt him (their own
       side's blows and shots, a bleed, a burn, a fall, the acid) */
    S.units.forEach(u => { if (u.side === 'them' && whole[u.id] && u.hp < u.hpMax) { const ev = S.log.slice(n0).filter(e => e.to === u.id || e.id === u.id).map(e => e.t + (e.skill ? ':' + e.skill : '') + (e.id && F.byId(e.id) ? '@' + F.byId(e.id).side : '')).join(','); box.other = (box.other || 0) + 1; (ex.other = ex.other || []).length < 6 && ex.other.push(W.k + ':' + u.kind + ' ' + ev.slice(0, 120)); } });
    if (S.round !== lastRound) { endRound(); lastRound = S.round; }
  }
  out.result = S.over ? S.result : 'stalled';
  return out;
}
(async () => {
  const ctx0 = await B.engineFor('today'), districts = ctx0.DB.boardKinds.districts;
  const list = [];
  for (let k = 0; k < N; k++) list.push(B.fightOf(k, districts));
  if (argv.includes('--lesson')) for (let k = 0; k < Math.max(4, N / 5); k++) list.push(Object.assign(B.fightOf(k, districts), { faction: ['beasts', 'ghosts'][k % 2], k: 10000 + k }));
  const all = [];
  for (const W of list) all.push(await play(W));
  const tot = { focus: 0, free: 0, sweep: 0, hurt_in_reach: 0, walked_past: 0, fresh_only: 0, other: 0 }, ex = {}, why = {};
  let sw = 0, kept = 0, rounds = 0, hurt = 0, bc = 0, of = 0, la = 0, lr = 0;
  all.forEach(o => { Object.keys(o.box).forEach(k => { tot[k] = (tot[k] || 0) + o.box[k]; (o.ex[k] || []).forEach(e => { (ex[k] = ex[k] || []).length < 4 && ex[k].push(e); }); });
    Object.keys(o.offWhy).forEach(k => { why[k] = (why[k] || 0) + o.offWhy[k]; });
    sw += o.switches; kept += o.keptRounds; rounds += o.rounds; hurt += o.hurtSum; bc += o.blowsChoice; of += o.onFocus; la += o.leaderAlive; lr += o.leaderRounds; });
  const made = Object.values(tot).reduce((a, b) => a + b, 0);
  const hn = all.reduce((a, o) => a + (o.hurtNamed || 0), 0), hh = all.reduce((a, o) => a + (o.hurtHalf || 0), 0);
  console.log('hurt standing at round ends: ' + hurt + ', of them the named (or kept) man ' + hn + ', others under half ' + hh);
  console.log('fights ' + all.length + ', won ' + all.filter(o => o.result === 'won').length + ', rounds ' + rounds + ', hurt standing a round ' + (hurt / Math.max(1, rounds)).toFixed(2));
  console.log('new hurt men made: ' + made + ' -> ' + Object.keys(tot).map(k => k + ' ' + tot[k]).join(', '));
  console.log('named man changed while the last still stood: ' + sw + ' of ' + (sw + kept) + ' rounds with a named man');
  console.log('blows of choice ' + bc + ', on the named man ' + of + ' (' + (100 * of / Math.max(1, bc)).toFixed(1) + '%), off: ' + JSON.stringify(why));
  console.log('rounds a leader or champion was in the fight: ' + lr + ', still standing at its end: ' + la);
  Object.keys(ex).forEach(k => console.log('  e.g. ' + k + ': ' + ex[k].join('\n        ')));
})();
