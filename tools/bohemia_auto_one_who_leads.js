#!/usr/bin/env node
/* AUTO ONE (VAMILY rule 640(c), ask row 1144; Paolo 12/13: 'I have the main guy start off with hella [stats]. He pretty much [can]
   take anything on his own and then for some reason he's not the first person taking the lead in charge of killing a bunch of
   enemies, he's playing defensively, and then someone else with worse stats than him ends up in front of the enemies').

   WHO LEADS ON AUTO, headless on the live fight's own rules (tools/bohemia_fight_headless.js): his day-52 road fight as the map
   handed it (records/target/auto_one/late_opts.json, captured off the live demo from the late save: eleven brigands on the freeway,
   his twelve), his main man made the one who can take anything (hp, armour, a two-hander, the skills of a man who started with
   hella stats), the rest as the save has them, given plain kit so nobody fights with fists. Both sides AUTO, seeded.

   Measured per fight:
     first   who of his was first beside a man of theirs (or first to strike one in melee)
     rankR1  the main man's place in his melee line by distance to the nearest of theirs at the end of round 1 (1 = the front)
     rankC   the same the moment the lines first meet
     leadBy  how many tiles nearer them the main man stands than the nearest other melee man of his, at contact (positive = he leads)

     node tools/bohemia_auto_one_who_leads.js [fights=20] [--back] [--off] [--json out.json]
   --back  he starts in the back column (where the kept line put him on the late save); default both columns are measured
   --off   the rule off (ours.auto_best_man_leads.on false), the before
   Nothing here changes a rule or a number. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const OPTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/auto_one/late_opts.json'), 'utf8'));
const WP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/weapons.json'), 'utf8'));
const wpn = id => Object.assign({}, WP.rows.filter(r => r.id === id)[0]);

/* the hires' plain kit (the late save hands them none: they would fight with fists); his main man's: a two-hander and heavy plate */
const KIT = ['military_cleaver', 'boar_spear', 'handaxe', 'morning_star', 'falchion', 'military_pick', 'scramasax', 'hatchet', 'boar_spear'];

function fight(seed, opt) {
  const ctx = engine();
  const F = ctx.FIGHT, T = F._t;
  if (opt.off && ctx.DB.ours.auto_best_man_leads) ctx.DB.ours.auto_best_man_leads.value.on = false;   /* the before: the old brain */
  ctx.setSeed(seed);
  const o = JSON.parse(JSON.stringify(OPTS)); o.keep = false; o.resume = false; o.auto = true;
  F.setup(o);
  const S = F.S, mine = S.units.filter(u => u.side === 'you' && F.onField(u)), main = mine.filter(u => u.main)[0];
  /* his main man, the one who can take anything */
  const W = wpn('greataxe'); main.weapon = T.pistolShot ? (T.pistolShot(W) || W) : W; main.bag = [];
  main.hpMax = main.hp = 130; main.armB = main.armBMax = 300; main.armH = main.armHMax = 260; main.mskill = 95; main.mdef = 30; main.rdef = 30; main.shield = null;
  let k = 0;
  mine.forEach(u => {
    if (u === main) return;
    if (!u.weapon || u.weapon.fists || /Fists/.test(u.weapon.name || '')) { const w = wpn(KIT[k++ % KIT.length]); if (w.id) u.weapon = w; }
    if (!(u.armB > 0)) { u.armB = u.armBMax = 95; u.armH = u.armHMax = 70; }
  });
  /* where his line stands: the back column (the kept line put him there) or the front */
  if (opt.front !== undefined) {
    const xs = mine.map(u => u.x), fx = Math.max.apply(null, xs), bx = Math.min.apply(null, xs);
    if (fx !== bx) {
      const want = opt.front ? fx : bx, at = mine.filter(u => u !== main && u.x === want && Math.abs(u.y - main.y) <= 3).sort((a, b) => Math.abs(a.y - main.y) - Math.abs(b.y - main.y))[0];
      if (main.x !== want && at) { const x = main.x, y = main.y; main.x = at.x; main.y = at.y; at.x = x; at.y = y; }
    }
  }
  if (S.deploy) F.startFight();
  const melee = () => S.units.filter(u => u.side === 'you' && F.onField(u) && u.weapon && !T.isRanged(u.weapon) && F.fighter(u));
  const near = u => S.units.filter(t => t.side !== 'you' && F.onField(t) && t.morale !== 'Fleeing').reduce((m, t) => Math.min(m, Math.max(Math.abs(t.x - u.x), Math.abs(t.y - u.y))), Infinity);
  const rankOf = () => { const L = melee().map(u => ({ u, d: near(u) })).sort((a, b) => a.d - b.d); const i = L.findIndex(q => q.u === main); const d0 = L.filter(q => q.u !== main).reduce((m, q) => Math.min(m, q.d), Infinity); return { rank: i < 0 ? null : 1 + L.filter(q => q.d < L[i].d).length, lead: d0 - near(main), n: L.length }; };
  let first = null, rankR1 = null, rankC = null, g = 0, lastRound = S.round;
  while (!S.over && g++ < 60000) {
    const u = F.current(); if (!u) break;
    F.aiStep(u);
    if (!first) { const m = S.units.filter(v => v.side === 'you' && F.onField(v) && near(v) === 1)[0]; if (m) { first = m.main ? 'MAIN' : m.name; rankC = rankOf(); } }
    if (S.round !== lastRound) { if (lastRound === 1 && !rankR1) rankR1 = rankOf(); lastRound = S.round; }
    if (S.round > 4 && first) break;
  }
  return { seed, first, rankR1, rankC, mainTo: [main.x, main.y] };
}

if (require.main === module) {
  const N = Number(process.argv[2]) || 20, off = process.argv.indexOf('--off') > 0, back = process.argv.indexOf('--back') > 0;
  const ji = process.argv.indexOf('--json'), out = ji > 0 ? process.argv[ji + 1] : null;
  const res = {};
  (back ? [false] : [false, true]).forEach(front => {
    const R = []; for (let s = 1; s <= N; s++) R.push(fight(s * 7919, { off, front }));
    const firstMain = R.filter(r => r.first === 'MAIN').length, r1 = R.filter(r => r.rankR1 && r.rankR1.rank === 1).length, rc = R.filter(r => r.rankC && r.rankC.rank === 1).length;
    const lead = R.filter(r => r.rankC).map(r => r.rankC.lead), mean = lead.length ? lead.reduce((a, b) => a + b, 0) / lead.length : null;
    const key = front ? 'front' : 'back';
    res[key] = { fights: N, firstMain, rank1AtR1: r1, rank1AtContact: rc, meanLeadAtContact: mean === null ? null : +mean.toFixed(2), firsts: R.map(r => r.first) };
    console.log((off ? 'OFF ' : 'ON  ') + 'he starts in the ' + key + ' column: first beside them ' + firstMain + '/' + N + ', the front of his line at round 1 ' + r1 + '/' + N + ', at contact ' + rc + '/' + N + ', leads by ' + res[key].meanLeadAtContact + ' tiles');
  });
  if (out) fs.writeFileSync(out, JSON.stringify(res, null, 1));
}
module.exports = { fight };
