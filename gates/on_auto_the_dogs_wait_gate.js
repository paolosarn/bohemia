#!/usr/bin/env node
/* ON AUTO THE DOGS WAIT UNTIL EVERY ENEMY IS HELD (AUTO TWO 12/15; VAMILY rule 657, ask row 1204; Paolo 12/15: 'only make sure to let
   them loose once all of our men border all of their men. not before... dont make it 100% garuntee they wont get targeted by an enemy
   but for the most part in battle brothers they tried to go after the men first... dont release dogs in auto combat until all of our
   squad is equal to the amount of enemies left and my squad is able to be targeted (the next tile) to enemy units').
   slices/BOHEMIA_FIGHT.html __ON_AUTO_THE_DOGS_WAIT__ (dogsHeld, dogMoment) and __THE_DOG_DRAWS_FEW_EYES__ (dogEyes in bestTarget and
   blowsHere); records/target/bb/ours.json auto_dogs_wait and dog_draws_eyes; records/BOHEMIA_AUTO_TWO_THE_DOGS_WAIT_12_15_26.md.
   Legs (headless on the fight's own rules):
   W1 HELD, ON BUILT BOARDS: every man of theirs next to a man of his and his men at least as many: held; one of theirs free, or his
      men fewer, or only his dog beside one of theirs: not held; a man of theirs who runs neither blocks it nor counts
   W2 AUTO WAITS, THEN LETS IT GO: ringed by two with two of theirs free (the old moment), his AUTO turn keeps the dog on the belt;
      held, his AUTO turn lets it go onto a free tile next to him and it takes the next turn
   W3 SEEDED FIGHTS ON AUTO: across four kinds of fight, no dog is let go by AUTO while one of theirs is free or his men are fewer, and
      on every AUTO turn of a handler that opens held (his dog on his belt, LET GO affordable, a free tile beside him) it goes that turn;
      at least some are let go (the leg is never empty)
   W4 THE MEN FIRST, BY WEIGHT: a man of theirs beside a man of his and a dog strikes the man; across the seeded fights their blows
      land on a dog at most half as often a round as on a man, and never zero (a dog is still struck)
   W5 A WEIGHT, NOT A WALL: beside a man nobody can hurt (armour and defence past any blow) and a hurt dog (20 of its 50), the man of
      theirs bites the dog (with a fresh dog there he still swings at the man: the tenth holds); with nobody but the dog in reach he
      strikes the dog
   W6 HIS HAND IS HIS: by his own finger, alone against four with two free, LET GO works on his turn (657(c))
   W7 THE NUMBERS ARE DATA: ours.auto_dogs_wait on, ours.dog_draws_eyes on at Battle Brothers' 0.1, sourced to rule 657 and the
      TargetAttractionMult read
   --plant: the old moment (auto_dogs_wait off) and no preference (dog_draws_eyes.mult 1): W2, W3, W4 and W7 red.
   --plant-wall: the old wall (dog_draws_eyes off): W5 and W7 red.
   Run: node gates/on_auto_the_dogs_wait_gate.js [--plant] [--plant-wall] [--fights N]   About 40 s */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const PLANT = process.argv.includes('--plant'), WALL = process.argv.includes('--plant-wall');
const fi = process.argv.indexOf('--fights'), NF = fi > 0 ? Number(process.argv[fi + 1]) : 10;
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const mk = () => { const c = engine(); const o = c.DB.ours;
  if (PLANT) { o.auto_dogs_wait.value.on = false; o.dog_draws_eyes.value.mult = 1; }
  if (WALL) o.dog_draws_eyes.value.on = false;
  return c; };
const cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

/* a flat street: his men (the listed ones with a dog on the belt), their band; everybody put where the leg says */
function board(ctx, seed, men, dogs, band) {
  const F = ctx.FIGHT; ctx.setSeed(seed);
  F.setup({ auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, flat: true, cap: men,
    company: Array.from({ length: men }, (_, i) => ({ gear: Object.assign({ main: 'longsword' }, dogs.indexOf(i) >= 0 ? { belt: 'guard_dog' } : {}) })), band });
  const S = F.S, mine = S.units.filter(v => v.side === 'you'), theirs = S.units.filter(v => v.side === 'them');
  S.units.forEach(v => { v.x = -10; v.y = -10; });
  return { S, F, mine, theirs };
}
const put = (u, x, y) => { u.x = x; u.y = y; };
const away = (u, k) => put(u, 18 - k, 0);
function first(S, u) { S.order = [u.id].concat(S.units.filter(v => v !== u).map(v => v.id)); S.idx = 0; u.ap = u.apTurn; u.fat = 0; u.begun = true; }

/* W1 */
{ const ctx = mk(); const r = [];
  let b = board(ctx, 11, 2, [0], ['brigand_thug', 'brigand_thug']); put(b.mine[0], 8, 6); put(b.mine[1], 8, 8); put(b.theirs[0], 9, 6); put(b.theirs[1], 9, 8); r.push(['held 2v2', b.F.dogsHeld('you'), true]);
  b = board(ctx, 12, 2, [0], ['brigand_thug', 'brigand_thug']); put(b.mine[0], 8, 6); put(b.mine[1], 8, 8); put(b.theirs[0], 9, 6); away(b.theirs[1], 0); r.push(['one free', b.F.dogsHeld('you'), false]);
  b = board(ctx, 13, 2, [0], ['brigand_thug', 'brigand_thug', 'brigand_thug']); put(b.mine[0], 8, 6); put(b.mine[1], 8, 8); put(b.theirs[0], 9, 6); put(b.theirs[1], 9, 7); put(b.theirs[2], 9, 8); r.push(['all beside, his fewer', b.F.dogsHeld('you'), false]);
  b = board(ctx, 14, 2, [0], ['brigand_thug', 'brigand_thug', 'brigand_thug']); put(b.mine[0], 8, 6); put(b.mine[1], 8, 8); put(b.theirs[0], 9, 6); put(b.theirs[1], 9, 8); away(b.theirs[2], 0); b.theirs[2].morale = 'Fleeing'; r.push(['the free one runs', b.F.dogsHeld('you'), true]);
  b = board(ctx, 15, 1, [0], ['brigand_thug']); put(b.mine[0], 8, 6); put(b.theirs[0], 12, 6); first(b.S, b.mine[0]); b.F.useSkill(b.mine[0], 'unleash', { x: 9, y: 6 });
  const dg = b.S.units.filter(v => v.dog)[0]; if (dg) { put(dg, 11, 6); } r.push(['only his dog beside', b.F.dogsHeld('you'), false]);
  const bad = r.filter(q => q[1] !== q[2]);
  leg(!bad.length, '*** W1 HELD, ON BUILT BOARDS ***: every one of theirs beside a man of his and his men as many; a free one, fewer men, only a dog beside: not; a runner never blocks', JSON.stringify(r.map(q => q[0] + ' ' + q[1]))); }

/* W2 */
{ const ctx = mk(); const F = ctx.FIGHT; const out = {};
  let b = board(ctx, 21, 1, [0], ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug']); const u = b.mine[0];
  put(u, 8, 7); put(b.theirs[0], 9, 7); put(b.theirs[1], 9, 6); away(b.theirs[2], 0); away(b.theirs[3], 1); first(b.S, u);
  const n0 = b.S.log.length; F.aiStep(u); out.ringedNotHeld = b.S.log.slice(n0).some(e => e.t === 'dog');
  b = board(ctx, 22, 2, [0], ['brigand_thug', 'brigand_thug']); const h = b.mine[0];
  put(h, 8, 6); put(b.mine[1], 8, 9); put(b.theirs[0], 9, 6); put(b.theirs[1], 9, 9); first(b.S, h);
  const n1 = b.S.log.length; F.aiStep(h); const ev = b.S.log.slice(n1).filter(e => e.t === 'dog')[0], dog = b.S.units.filter(v => v.dog)[0];
  out.heldLetGo = !!ev && !ev.loose && !!dog && cheb(dog, h) === 1 && b.S.order[b.S.idx + 1] === dog.id;
  leg(!out.ringedNotHeld && out.heldLetGo, '*** W2 AUTO WAITS, THEN LETS IT GO ***: ringed by two with two free, the dog stays on his belt; held, it goes beside him and takes the next turn', JSON.stringify(out)); }

/* W3 + W4 (seeded): his company on AUTO with dogs, both sides on the fight's own brain */
const man = (main, dog) => ({ level: 3, stats: { hp: 66, fatigue: 105, resolve: 50, initiative: 100, melee_skill: 66, ranged_skill: 40, melee_defense: 10, ranged_defense: 8 },
  gear: Object.assign({ main, body: 'padded_leather', head: 'mail_coif' }, dog ? { belt: 'guard_dog' } : {}) });
const KINDS = [
  [4, [man('longsword', 0), man('military_cleaver', 1), man('boar_spear', 0), man('morning_star', 1)], ['brigand_thug', 'brigand_thug', 'brigand_raider', 'brigand_thug']],
  [6, [man('longsword', 0), man('military_cleaver', 1), man('boar_spear', 0), man('morning_star', 1), man('falchion', 1), man('handaxe', 0)], ['brigand_thug', 'brigand_raider', 'brigand_thug', 'brigand_raider', 'brigand_marksman', 'brigand_thug']],
  [3, [man('longsword', 0), man('military_cleaver', 1), man('boar_spear', 1)], ['brigand_raider', 'brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug']],
  [1, [man('longsword', 1)], ['brigand_thug', 'brigand_thug', 'brigand_thug']]];
{ const st = { letGo: 0, early: 0, kept: 0, heldTurns: 0, onDog: 0, onMan: 0, dogRounds: 0, manRounds: 0, fights: 0 }; const why = [];
  KINDS.forEach((K, ki) => { for (let s = 1; s <= NF; s++) {
    const ctx = mk(), F = ctx.FIGHT, seed = 5000 + ki * 977 + s * 131; ctx.setSeed(seed);
    F.setup({ auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, cap: K[0], company: JSON.parse(JSON.stringify(K[1])), band: K[2].slice() });
    const S = F.S; if (S.deploy) F.startFight(); st.fights++;
    let g = 0, round = -1;
    const up = v => F.onField(v) && !v.decoy && v.morale !== 'Fleeing';
    while (!S.over && g++ < 20000) {
      const u = F.current(); if (!u) break;
      if (S.round !== round) { round = S.round; S.units.forEach(v => { if (v.side === 'you' && F.onField(v)) { if (v.dog) st.dogRounds++; else if (F.fighter(v)) st.manRounds++; } }); }
      const mine = S.units.filter(v => v.side === 'you' && up(v) && F.fighter(v)), theirs = S.units.filter(v => v.side === 'them' && up(v));
      const held = mine.length >= theirs.length && theirs.every(t => mine.some(m => cheb(m, t) === 1));
      const could = u.side === 'you' && F.fighter(u) && up(u) && u.belt && !u.dogOut && F.canUse(u, 'unleash') && F.skillTargets(u, 'unleash').length > 0;
      const n0 = S.log.length; F.aiStep(u);
      const went = S.log.slice(n0).some(e => e.t === 'dog' && !e.loose && e.by === u.id);
      if (went) { st.letGo++; if (!held) { st.early++; why.push(seed + ' r' + S.round + ': let go with ' + theirs.filter(t => !mine.some(m => cheb(m, t) === 1)).length + ' free, ' + mine.length + ' v ' + theirs.length); } }
      if (could && held) { st.heldTurns++; if (!went) { st.kept++; why.push(seed + ' r' + S.round + ': held and kept'); } }
    }
    const sideOf = id => (S.units.filter(v => v.id === id)[0] || {});
    S.log.forEach(e => { if (e.t !== 'attack') return; const a = sideOf(e.id), t = sideOf(e.to); if (a.side !== 'them' || t.side !== 'you') return; if (t.dog) st.onDog++; else if (F.fighter(t)) st.onMan++; });
  } });
  leg(st.letGo > 0 && st.early === 0 && st.kept === 0, '*** W3 SEEDED FIGHTS ON AUTO ***: no dog let go while one of theirs is free or his men are fewer; let go the turn it is held',
    JSON.stringify({ fights: st.fights, letGo: st.letGo, early: st.early, heldTurns: st.heldTurns, kept: st.kept }) + (why.length ? ' ' + why.slice(0, 3).join('; ') : ''));
  const dr = st.dogRounds ? st.onDog / st.dogRounds : 0, mr = st.manRounds ? st.onMan / st.manRounds : 0;
  st.perDogRound = +dr.toFixed(3); st.perManRound = +mr.toFixed(3);
  /* the built board: one of theirs beside a man of his and his dog, both fresh: the man, every time */
  let menPick = 0, nb = 0;
  for (let s = 1; s <= 6; s++) {
    const ctx = mk(), F = ctx.FIGHT, b = board(ctx, 300 + s, 2, [0], ['brigand_thug']); const h = b.mine[0], t = b.theirs[0];
    put(h, 8, 7); put(b.mine[1], 3, 3); put(t, 10, 7); first(b.S, h); F.useSkill(h, 'unleash', { x: 9, y: 6 }); const dog = b.S.units.filter(v => v.dog)[0];
    if (!dog) continue; put(dog, 10, 6); put(h, 9, 7); first(b.S, t); nb++;
    const n0 = b.S.log.length; F.aiStep(t); const hit = b.S.log.slice(n0).filter(e => e.t === 'attack' && e.id === t.id)[0];
    if (hit && hit.to === h.id) menPick++;
  }
  leg(nb >= 5 && menPick === nb && st.onDog > 0 && dr <= 0.5 * mr, '*** W4 THE MEN FIRST, BY WEIGHT ***: beside a man and a dog he strikes the man; over the seeded fights a dog is struck at most half as often a round as a man, never zero',
    JSON.stringify({ menPick: menPick + ' of ' + nb, onDog: st.onDog, onMan: st.onMan, perDogRound: st.perDogRound, perManRound: st.perManRound })); }

/* W5 */
{ const ctx = mk(), F = ctx.FIGHT; const out = {};
  let b = board(ctx, 51, 2, [0], ['brigand_thug']); let h = b.mine[0], t = b.theirs[0];
  put(h, 8, 7); put(b.mine[1], 3, 3); first(b.S, h); F.useSkill(h, 'unleash', { x: 9, y: 6 }); let dog = b.S.units.filter(v => v.dog)[0];
  put(t, 10, 7); put(dog, 10, 6); put(h, 9, 7);
  h.armB = h.armBMax = 9999; h.armH = h.armHMax = 9999; h.mdef = 300; dog.armB = 0; dog.armH = 0; dog.hp = 20;   /* a hurt dog: worth far more than a man nobody can hurt */
  first(b.S, t); let n0 = b.S.log.length; F.aiStep(t); let hit = b.S.log.slice(n0).filter(e => e.t === 'attack' && e.id === t.id)[0]; out.untouchable = hit ? (hit.to === dog.id ? 'dog' : 'man') : 'none';
  b = board(ctx, 52, 2, [0], ['brigand_thug']); h = b.mine[0]; t = b.theirs[0];
  put(h, 8, 7); put(b.mine[1], 3, 3); first(b.S, h); F.useSkill(h, 'unleash', { x: 9, y: 7 }); dog = b.S.units.filter(v => v.dog)[0];
  put(dog, 14, 7); put(t, 15, 7); first(b.S, t); n0 = b.S.log.length; F.aiStep(t); hit = b.S.log.slice(n0).filter(e => e.t === 'attack' && e.id === t.id)[0]; out.alone = hit ? (hit.to === dog.id ? 'dog' : 'man') : 'none';
  leg(out.untouchable === 'dog' && out.alone === 'dog', '*** W5 A WEIGHT, NOT A WALL ***: beside a man nobody can hurt and a hurt dog he bites the dog; the dog alone in reach is struck', JSON.stringify(out)); }

/* W6 */
{ const ctx = mk(), F = ctx.FIGHT; const b = board(ctx, 61, 1, [0], ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug']); const u = b.mine[0];
  put(u, 8, 7); put(b.theirs[0], 9, 7); put(b.theirs[1], 9, 6); away(b.theirs[2], 0); away(b.theirs[3], 1); first(b.S, u); b.S.byHand = true;
  const held = F.dogsHeld('you'), q = F.skillTargets(u, 'unleash')[0], ok = !!q && F.useSkill(u, 'unleash', q), dog = b.S.units.filter(v => v.dog)[0];
  leg(!held && ok && !!dog, '*** W6 HIS HAND IS HIS ***: not held (alone against four, two free), his own LET GO still lets the dog go', JSON.stringify({ held, letGo: !!ok, dog: !!dog })); }

/* W7 */
{ const ctx = mk(), O = ctx.DB.ours, W = O.auto_dogs_wait, E = O.dog_draws_eyes;
  leg(!!W && W.value.on === true && /657/.test(W.source) && !!E && E.value.on === true && E.value.mult === 0.1 && /657/.test(E.source) && /TargetAttractionMult/.test(E.source),
    '*** W7 THE NUMBERS ARE DATA ***: the wait on, the dog a tenth of a man (Battle Brothers\' TargetAttractionMult), both sourced to rule 657', JSON.stringify({ wait: W && W.value, eyes: E && E.value })); }

console.log('ON AUTO THE DOGS WAIT: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (planted: the old moment, no preference)' : WALL ? ' (planted: the old wall)' : ''));
process.exit(fail ? 1 : 0);
