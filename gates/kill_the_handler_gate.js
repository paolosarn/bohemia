#!/usr/bin/env node
/* ============================================================================
   KILL THE HANDLER (COMBAT FIFTEEN, 12/13/26, VAMILY rule 639(a), ask row 1133).

   PAOLO 12/13: 'if there is an enemy controlling 10 robots, our team should do as much as it can do to push through, especially if
   they have high defense, to walk through the enemies and kill the guy controlling the robots. I literally pushed my main character
   through, right? And he was almost at the filter, at the main guy controlling the robots. And he was like one tile away. And then I
   pressed auto, and then he went back to attack the robots. Bro, we need to kill the people managing the robots immediately.'

   The brain: slices/BOHEMIA_FIGHT.html __KILL_THE_HANDLER__ (handlerOf, pushOk, heavyMan, handlerBlow; its lines in nameFocus0,
   joinFrom, joinFocus, planTurn). Numbers: records/target/bb/ours.json kill_the_handler (TUNING's). Record:
   records/BOHEMIA_COMBAT_FIFTEEN_KILL_THE_HANDLER_AND_THE_BOSS_WIN_COUNTS_ONCE_12_13_26.md.

   Headless, the live fight's own rules (tools/bohemia_fight_headless.js), THE FILTER's band as his row hands it (the keeper, the
   mechanic, with his robots):
     H0 who is a handler: THE FILTER's keeper with his robots standing is; a robot is not; with a second mechanic standing beside him
        neither mechanic's fall drops the robots, so neither is (unless he raises); a pilot with a drone in the air is
     H1 HIS EXACT CASE: his main man with a club, the robots round him, the keeper one tile past his reach, AUTO. BEFORE (the rule off,
        the same seed): he strikes a robot. NOW: his first act is the push toward the keeper (Battle Brothers' free swings priced)
     H2 the push gets through (the robots beside him cannot land a free swing): he strikes the keeper, never a robot
     H3 the keeper in reach, robots round him: every blow of his turn on the keeper
     H4 a shooter with a fair shot on the keeper and a robot nearly dead in front of him: the keeper
     H5 THE LANE: a heavy man three tiles off, a robot in the way, no blow on the keeper this turn: he walks toward the keeper;
        the same man in light kit stays with his line (no lane)
     H6 a push a free swing stopped is tried once a turn, then he still acts where he stands (a blow or his shield's wall)
     H7 pushOk: a man whose free swings would take more than push_hurt_share of his health and armour stays in the ring
     H8 THE NAMED MAN: the keeper is named when a ringed man of ours can push to him
     H9 WHOLE FIGHTS (20 seeded AUTO fights of THE FILTER's band): the keeper falls sooner on average with the rule than without,
        and no fewer are won
   PLANTED: P1 the rule switched off turns H1's NOW red; P2 a push_hurt_share of zero turns H2 red.
   Run: node gates/kill_the_handler_gate.js
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const WP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/weapons.json'), 'utf8'));
const BAND = ['necromancer', 'wiederganger', 'wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger'];
const BOSS = { kind: 'necromancer', name: 'THE FILTER', hp_x: 4, weapon: "Butcher's Cleaver" };

/* one board: THE FILTER's band, the men placed by hand, one man of ours to play */
function board(opt) {
  const ctx = engine(), F = ctx.FIGHT, T = F._t, KH = ctx.DB.ours.kill_the_handler.value;
  if (opt.off) KH.on = false;
  if (opt.share != null) KH.push_hurt_share = opt.share;
  ctx.setSeed(opt.seed || 7);
  F.setup({ kind: 'industrial', formation: null, deploy: false, flat: true, band: (opt.band || BAND).slice(), boss: BOSS });
  const S = F.S, mine = S.units.filter(u => u.side === 'you'), theirs = S.units.filter(u => u.side === 'them');
  const K = theirs.filter(u => u.boss)[0], robots = theirs.filter(u => !u.boss && u.kind !== 'necromancer');
  const me = opt.shooter ? mine.filter(u => !u.main && /Crossbow/.test((u.weapon || {}).name || ''))[0] : (mine.filter(u => u.main)[0] || mine[0]);
  if (!opt.shooter) { const w = Object.assign({}, WP.rows.filter(r => r.id === (opt.weapon || 'bludgeon'))[0]); me.weapon = T.pistolShot(w) || w; me.bag = []; }
  if (opt.arm != null) { me.armB = opt.arm; me.armH = opt.arm; me.armBMax = Math.max(me.armBMax || 0, opt.arm); }
  if (opt.hp != null) me.hp = opt.hp;
  S.units.forEach(u => { u.fled = true; });
  const R = robots.slice(0, opt.robots.length), keep = [me, K].concat(R).concat(opt.extra ? opt.extra(theirs) : []);
  keep.forEach(u => { u.fled = false; u.dead = false; u.down = false; u.morale = 'Steady'; });
  me.x = opt.me[0]; me.y = opt.me[1]; K.x = opt.keeper[0]; K.y = opt.keeper[1];
  R.forEach((r, i) => { r.x = opt.robots[i][0]; r.y = opt.robots[i][1]; });
  if (opt.slow) R.forEach(r => { r.mskill = -200; });   /* robots that cannot land a free swing */
  if (opt.prep) opt.prep({ S, K, R, me, theirs, F, T });
  S.order = [me.id].concat(keep.filter(v => v !== me).map(v => v.id)); S.idx = 0;
  me.ap = me.apTurn; me.fat = 0; me.begun = true; me.morale = 'Steady'; me.turnLog = S.log.length; me.turnFrom = { x: me.x, y: me.y }; S.focus = null; S.keep = null;
  return { ctx, F, T, S, K, R, me, KH };
}
function play(b) {
  const { F, S, me } = b, L0 = S.log.length; let g = 0;
  while (F.current() === me && !S.over && g++ < 20) F.aiStep(me);
  return S.log.slice(L0).filter(e => e.id === me.id && !e.free);
}
const name = (b, id) => id === b.K.id ? 'KEEPER' : ((b.S.units.filter(v => v.id === id)[0] || {}).kind || id);
const said = (b, ev) => ev.map(e => e.t + (e.skill ? ' ' + e.skill : '') + (e.to != null ? '>' + name(b, e.to) : '') + (e.t === 'step' || e.t === 'push' || e.t === 'held' ? '@' + e.x + ',' + e.y : '')).join(', ');
const blowsOn = (b, ev) => ev.filter(e => e.t === 'attack' && !e.free);

/* H0 */
{
  const b = board({ me: [8, 6], keeper: [10, 6], robots: [[9, 5], [9, 7], [7, 6]] });
  const k = b.T.handlerOf(b.K), r = b.T.handlerOf(b.R[0]);
  const b2 = board({ me: [8, 6], keeper: [10, 6], robots: [[9, 5], [9, 7]], band: BAND.concat(['necromancer']), extra: th => th.filter(u => u.kind === 'necromancer' && !u.boss) });
  const second = b2.S.units.filter(u => u.kind === 'necromancer' && !u.boss && !u.fled)[0];
  if (second) { second.x = 12; second.y = 6; }
  const both = second ? [b2.T.handlerOf(b2.K), b2.T.handlerOf(second)] : null;
  /* a pilot with his drone up: the drone list names him */
  const b3 = board({ me: [8, 6], keeper: [10, 6], robots: [[9, 5]] });
  const pilot = b3.R[0]; b3.S.drones = [{ by: pilot.id, side: pilot.side, x: 8, y: 6 }];
  leg(k > 0 && r === 0 && b3.T.handlerOf(pilot) > 0, 'H0 THE FILTER\'s keeper with his robots standing is a handler, a robot is not, a pilot with a drone up is',
    'keeper ' + k + ', robot ' + r + ', pilot ' + b3.T.handlerOf(pilot) + (both ? ', two mechanics (each raises): ' + both.join('/') : ''));
}
/* H1: his exact case, before and now */
const H1 = (off) => { const b = board({ off, me: [8, 6], keeper: [10, 6], robots: [[9, 5], [9, 7], [7, 6], [8, 5], [8, 7]], arm: 160 }); const ev = play(b); return { b, ev }; };
const h1b = H1(true), h1a = H1(false);
const firstB = h1b.ev.filter(e => e.t !== 'fat')[0], firstA = h1a.ev.filter(e => e.t !== 'fat')[0];
const H1now = (x) => !!x.first && x.first.t === 'push' && x.first.to === x.b.K.id;
leg(!!firstB && firstB.t === 'attack' && firstB.to !== h1b.b.K.id, '  H1 BEFORE (the rule off, the same seed): ringed by his robots, the keeper one tile past his reach, AUTO strikes a robot (his report)', said(h1b.b, h1b.ev));
leg(H1now({ first: firstA, b: h1a.b }), '*** H1 HIS EXACT CASE NOW: the first thing AUTO does is push out of the ring toward the keeper ***', said(h1a.b, h1a.ev) + ' | ' + (h1a.b.me.btSay || ''));
leg(!H1now({ first: firstB, b: h1b.b }), '  P1 planted: the rule off turns H1 NOW red');
/* H2: the push gets through, he strikes the keeper */
const H2 = (share) => { const b = board({ share, me: [8, 6], keeper: [10, 6], robots: [[9, 5], [9, 7], [7, 6]], arm: 160, slow: true }); const ev = play(b); return { b, ev, blows: blowsOn(b, ev) }; };
const h2 = H2(null), h2p = H2(0);
const H2ok = (x) => x.blows.length > 0 && x.blows.every(e => e.to === x.b.K.id) && x.ev.some(e => e.t === 'push');
leg(H2ok(h2), '*** H2 THE PUSH GETS THROUGH: out of the ring, every blow of his on the keeper, none on a robot ***', said(h2.b, h2.ev));
leg(!H2ok(h2p), '  P2 planted: push_hurt_share 0 turns H2 red', said(h2p.b, h2p.ev));
/* H3: the keeper in reach, robots round him */
{
  const b = board({ me: [8, 6], keeper: [9, 6], robots: [[9, 5], [9, 7], [7, 6], [8, 5], [8, 7]], arm: 160 }); const ev = play(b), bl = blowsOn(b, ev);
  leg(bl.length > 0 && bl.every(e => e.to === b.K.id), 'H3 the keeper in reach with his robots round him: every blow of the turn on the keeper', said(b, ev));
}
/* H4: a shooter */
{
  const b = board({ shooter: true, me: [4, 6], keeper: [10, 6], robots: [[7, 6], [7, 8]], prep: ({ R }) => { R[0].hp = 5; R[0].armB = 0; R[0].armH = 0; } });
  const ev = play(b), bl = blowsOn(b, ev);
  leg(bl.length > 0 && bl[0].to === b.K.id, 'H4 a shooter with a fair shot on the keeper and a robot nearly dead in front of him: the keeper first', said(b, ev));
}
/* H5: the lane */
const H5 = (arm) => { const b = board({ me: [5, 6], keeper: [10, 6], robots: [[8, 6], [12, 9]], arm }); const d0 = Math.max(Math.abs(b.me.x - b.K.x), Math.abs(b.me.y - b.K.y)); const ev = play(b); return { b, ev, d0, d1: Math.max(Math.abs(b.me.x - b.K.x), Math.abs(b.me.y - b.K.y)) }; };
{
  const heavy = H5(200), light = H5(20);
  const laneH = heavy.ev.some(e => e.t === 'push' && e.lane) || heavy.b.me.gang && /lane|handler/.test(heavy.b.me.gang.why || '');
  leg(heavy.d1 < heavy.d0 && (laneH || blowsOn(heavy.b, heavy.ev).some(e => e.to === heavy.b.K.id)), 'H5 THE LANE: a heavy man three tiles off, a robot in the way, walks toward the keeper (or reaches him)',
    'heavy ' + heavy.d0 + ' -> ' + heavy.d1 + ' tiles: ' + said(heavy.b, heavy.ev) + ' | light (no lane): ' + said(light.b, light.ev));
  leg(!light.ev.some(e => e.t === 'push' && e.lane), '  H5b the same man in light kit walks no lane', said(light.b, light.ev));
}
/* H6: a push a free swing stopped, once a turn, then he fights */
{
  let found = null;
  for (let s = 1; s <= 40 && !found; s++) { const b = board({ seed: s, me: [8, 6], keeper: [10, 6], robots: [[9, 5], [9, 7], [7, 6], [8, 5], [8, 7]], arm: 160 }); const ev = play(b);
    if (ev.some(e => e.t === 'held')) found = { b, ev, seed: s }; }
  const pushes = found ? found.ev.filter(e => e.t === 'push').length : 0, after = found ? found.ev.slice(found.ev.findIndex(e => e.t === 'held')).filter(e => e.t === 'attack' || e.t === 'skill').length : 0;
  leg(!!found && pushes === found.b.KH.push_tries_a_turn && after > 0, 'H6 a push a free swing stopped is tried push_tries_a_turn a turn, then he still acts where he stands (a blow, or his wall)',
    found ? 'seed ' + found.seed + ': ' + said(found.b, found.ev) : 'no seed of 40 was stopped');
}
/* H7: pushOk keeps a man in the ring whose free swings would cost too much */
{
  const b = board({ me: [8, 6], keeper: [10, 6], robots: [[9, 5], [9, 7], [7, 6], [8, 5], [8, 7]], arm: 0, hp: 12 }); const ev = play(b);
  leg(!ev.some(e => e.t === 'push'), 'H7 a man with 12 health and no armour in the ring does not push through five free swings (pushOk)', said(b, ev));
}
/* H8: the keeper is named when a ringed man can push to him */
{
  const b = board({ me: [8, 6], keeper: [10, 6], robots: [[9, 5], [9, 7], [7, 6], [8, 5], [8, 7]], arm: 160 });
  const f = b.T.nameFocus('you');
  leg(!!f && f.id === b.K.id, 'H8 THE NAMED MAN: with a ringed man of ours able to push to him, the keeper is the named man', f ? name(b, f.id) : 'none');
}
/* H9: whole fights */
{
  const N = 20;
  /* RE-AIMED 12/14 (AUTO ONE, rule 640(c)): the before is the brain before rule 639(a), which had no 640(c) either (the weaker men held
     behind the best man made the before's keeper fall sooner on its own: the arms measured the two rules against each other) */
  const run = (on, seed) => { const ctx = engine(), F = ctx.FIGHT; ctx.DB.ours.kill_the_handler.value.on = on; if (!on && ctx.DB.ours.auto_best_man_leads) ctx.DB.ours.auto_best_man_leads.value.on = false; ctx.setSeed(seed);
    F.setup({ auto: true, formation: null, kind: 'industrial', band: BAND.slice(), boss: BOSS });
    const S = F.S, K = S.units.filter(u => u.boss)[0]; let g = 0, kr = null;
    while (!S.over && g < 200000) { const u = F.current(); if (!u) break; F.aiStep(u); g++; if (kr === null && !F.onField(K)) kr = S.round; }
    return { won: S.result === 'won', kr, rounds: S.round }; };
  const sum = (on) => { const rs = []; for (let s = 1; s <= N; s++) rs.push(run(on, s * 7919)); const ks = rs.filter(r => r.kr !== null);
    return { won: rs.filter(r => r.won).length, keeper: ks.length ? ks.reduce((a, r) => a + r.kr, 0) / ks.length : 99, rounds: rs.reduce((a, r) => a + r.rounds, 0) / N }; };
  const off = sum(false), on = sum(true);
  leg(on.keeper < off.keeper && on.won >= off.won, '*** H9 WHOLE FIGHTS: the keeper falls sooner with the rule, no fewer won *** (' + N + ' seeded AUTO fights of THE FILTER\'s band)',
    'keeper down in round ' + off.keeper.toFixed(2) + ' before, ' + on.keeper.toFixed(2) + ' now; won ' + off.won + ' before, ' + on.won + ' now; rounds ' + off.rounds.toFixed(1) + ' -> ' + on.rounds.toFixed(1));
}
console.log('\nKILL THE HANDLER: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
