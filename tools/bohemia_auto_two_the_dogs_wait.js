#!/usr/bin/env node
/* AUTO TWO (VAMILY rule 657, ask row 1204; Paolo 12/15: 'dont release dogs in auto combat until all of our squad is equal to the
   amount of enemies left and my squad is able to be targeted (the next tile) to enemy units... dont make it 100% garuntee they wont
   get targeted by an enemy but for the most part in battle brothers they tried to go after the men first').

   THE DOGS ON AUTO, MEASURED: headless on the live fight's own rules (tools/bohemia_fight_headless.js), both sides AUTO, seeded.
   Four kinds of fight, each with dogs on his men's belts:
     lateup  the same, his main man made the one who can take anything (AUTO ONE's), bare men in plain armour
     late    his late road fight as the map handed it (records/target/auto_one/late_opts.json: his twelve, eleven brigands on the
             freeway), four of his men with the guard dog, plain kit on the men the save hands fists
     six     six of his (three dogs) against six brigands with a marksman
     even    four of his against four brigand thugs on a suburb street, two dogs
     short   three of his against five raiders, two dogs (he is fewer: the dogs should stay home until he is not)
     lone    the lone wolf with his dog against four thugs (Paolo's note 5 fight)
   Per fight: the dogs carried, let go by AUTO, let loose by a fallen man (Battle Brothers' own rule, not AUTO's choice), dead at the
   end; the blows of theirs on a dog against the blows on a man; each AUTO let-go's moment (free men of theirs, his men, theirs).

     node tools/bohemia_auto_two_the_dogs_wait.js [fights=40] [--before] [--old page.html] [--json out.json]
   --old     the fight's rules from another copy of the page (git show <sha>:slices/BOHEMIA_FIGHT.html > page.html), the true before
   --before  the old brain on this tree: ours.auto_dogs_wait.on false (AUTO lets it go when two are beside him) and
             ours.dog_draws_eyes.on false (a man of theirs never picks the dog while a man is in reach)
   Nothing here changes a rule or a number. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const LATE = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/auto_one/late_opts.json'), 'utf8'));
const WP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/weapons.json'), 'utf8'));
const wpn = id => Object.assign({}, WP.rows.filter(r => r.id === id)[0]);
const KIT = ['military_cleaver', 'boar_spear', 'handaxe', 'morning_star', 'falchion', 'military_pick', 'scramasax', 'hatchet', 'boar_spear'];

function before(ctx) {
  const o = ctx.DB.ours;
  if (o.auto_dogs_wait) o.auto_dogs_wait.value.on = false;
  if (o.dog_draws_eyes) o.dog_draws_eyes.value.on = false;
}

/* a sell-sword of the middle game: Battle Brothers' hired man after a few fights (hp 60s, melee 60s), padded leather and a coif */
const man = (main, dog) => ({ level: 3, stats: { hp: 66, fatigue: 105, resolve: 50, initiative: 100, melee_skill: 66, ranged_skill: 40, melee_defense: 10, ranged_defense: 8 },
  gear: Object.assign({ main, body: 'padded_leather', head: 'mail_coif' }, dog ? { belt: 'guard_dog' } : {}) });
const street = (seed, cap, company, band) => ({ auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, cap, company, band });
const KINDS = {
  late: seed => { const o = JSON.parse(JSON.stringify(LATE)); o.keep = false; o.resume = false; o.auto = true; o.deal = seed;
    [1, 4, 7, 10].forEach(i => { if (o.company[i]) o.company[i].gear = Object.assign({}, o.company[i].gear, { belt: 'guard_dog' }); }); return o; },
  /* the same with his main man as AUTO ONE made him, the one who can take anything, and the bare men given plain armour (his kit) */
  lateup: seed => Object.assign(KINDS.late(seed), { _up: true }),
  even: seed => street(seed, 4, [man('longsword', 0), man('military_cleaver', 1), man('boar_spear', 0), man('morning_star', 1)],
    ['brigand_thug', 'brigand_thug', 'brigand_raider', 'brigand_thug']),
  six: seed => street(seed, 6, [man('longsword', 0), man('military_cleaver', 1), man('boar_spear', 0), man('morning_star', 1), man('falchion', 1), man('handaxe', 0)],
    ['brigand_thug', 'brigand_raider', 'brigand_thug', 'brigand_raider', 'brigand_marksman', 'brigand_thug']),
  short: seed => street(seed, 3, [man('longsword', 0), man('military_cleaver', 1), man('boar_spear', 1)],
    ['brigand_raider', 'brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug']),
  lone: seed => street(seed, 1, [man('longsword', 1)], ['brigand_thug', 'brigand_thug', 'brigand_thug'])
};

/* --old <file>: the fight's rules as another copy of the page has them (the tree before this lane, saved), its data as this tree's */
const oldRules = file => { const m = fs.readFileSync(file, 'utf8').match(/<script id="fight-rules">([\s\S]*?)<\/script>/); if (!m) throw new Error('no fight-rules in ' + file); return m[1]; };
let OLD = null;
function fight(kind, seed, opt) {
  if (opt.old && !OLD) OLD = oldRules(opt.old);
  const ctx = opt.old ? engine({ patch: () => OLD }) : engine();
  if (opt.before) before(ctx);
  const F = ctx.FIGHT, T = F._t;
  ctx.setSeed(seed);
  const o = KINDS[kind](seed);
  F.setup(o);
  const S = F.S;
  S.units.filter(u => u.side === 'you' && F.fighter(u)).forEach((u, k) => {
    if (!u.weapon || u.weapon.fists || /Fists/.test(u.weapon.name || '')) { const w = wpn(KIT[k % KIT.length]); if (w.id) u.weapon = w; }
  });
  if (o._up) S.units.filter(u => u.side === 'you' && F.fighter(u)).forEach(u => {
    if (u.main) { const W = wpn('greataxe'); u.weapon = W; u.hpMax = u.hp = 130; u.armB = u.armBMax = 300; u.armH = u.armHMax = 260; u.mskill = 95; u.mdef = 30; u.rdef = 30; u.shield = null; }
    else if (!(u.armB > 0)) { u.armB = u.armBMax = 95; u.armH = u.armHMax = 70; } });
  if (S.deploy) F.startFight();
  const carried = S.units.filter(u => u.side === 'you' && u.belt).length;
  const moments = [];
  let g = 0;
  while (!S.over && g++ < 60000) {
    const u = F.current(); if (!u) break;
    const n0 = S.log.length;
    /* the moment as it stands before this step: free men of theirs, his men, theirs */
    const them = S.units.filter(v => v.side === 'them' && F.onField(v) && !v.decoy && v.morale !== 'Fleeing');
    const mine = S.units.filter(v => v.side === 'you' && F.onField(v) && F.fighter(v) && v.morale !== 'Fleeing');
    const free = them.filter(t => !mine.some(m => Math.max(Math.abs(m.x - t.x), Math.abs(m.y - t.y)) === 1)).length;
    F.aiStep(u);
    S.log.slice(n0).forEach(e => { if (e.t === 'dog' && !e.loose) moments.push({ round: S.round, free, men: mine.length, them: them.length }); });
  }
  const dogs = S.units.filter(v => v.dog), ids = {}; dogs.forEach(d => { ids[d.id] = d; });
  const how = {}; S.log.forEach(e => { if (e.t === 'dog') how[e.id] = e.loose ? 'loose' : 'letGo'; });
  const deadOf = k => dogs.filter(d => (d.dead || d.down) && how[d.id] === k).length;
  const sideOf = id => (S.units.filter(v => v.id === id)[0] || {}).side;
  let onDog = 0, onMan = 0;
  S.log.forEach(e => { if (e.t !== 'attack' || sideOf(e.id) !== 'them') return; if (ids[e.to]) onDog++; else if (sideOf(e.to) === 'you') onMan++; });
  return { kind, seed, result: S.result, rounds: S.round, carried,
    letGo: S.log.filter(e => e.t === 'dog' && !e.loose).length, loose: S.log.filter(e => e.t === 'dog' && e.loose).length,
    dead: dogs.filter(d => d.dead || d.down).length, deadLetGo: deadOf('letGo'), deadLoose: deadOf('loose'), onDog, onMan,
    menLost: S.units.filter(v => v.side === 'you' && F.fighter(v) && (v.dead || v.down)).length, moments };
}

function batch(N, opt) {
  const out = {};
  Object.keys(KINDS).forEach(kind => {
    const R = []; for (let s = 1; s <= N; s++) R.push(fight(kind, 1000 + s * 7919, opt));
    const sum = k => R.reduce((a, r) => a + r[k], 0);
    const early = R.reduce((a, r) => a + r.moments.filter(m => m.free > 0 || m.men < m.them).length, 0);
    out[kind] = { fights: N, won: R.filter(r => r.result === 'won').length, carried: sum('carried'), letGo: sum('letGo'), loose: sum('loose'),
      dead: sum('dead'), deadLetGo: sum('deadLetGo'), deadLoose: sum('deadLoose'),
      letGoDie: sum('letGo') ? +(sum('deadLetGo') / sum('letGo')).toFixed(3) : null, looseDie: sum('loose') ? +(sum('deadLoose') / sum('loose')).toFixed(3) : null,
      blowsOnDogs: sum('onDog'), blowsOnMen: sum('onMan'), menLost: sum('menLost'), letGoEarly: early, rounds: +(sum('rounds') / N).toFixed(1) };
  });
  const all = { fights: 0, carried: 0, letGo: 0, loose: 0, dead: 0, deadLetGo: 0, deadLoose: 0, blowsOnDogs: 0, blowsOnMen: 0, menLost: 0, letGoEarly: 0, won: 0 };
  Object.values(out).forEach(o => Object.keys(all).forEach(k => { all[k] += o[k]; }));
  all.letGoDie = all.letGo ? +(all.deadLetGo / all.letGo).toFixed(3) : null; all.looseDie = all.loose ? +(all.deadLoose / all.loose).toFixed(3) : null;
  all.dogShareOfBlows = +(all.blowsOnDogs / Math.max(1, all.blowsOnDogs + all.blowsOnMen)).toFixed(4);
  out.all = all;
  return out;
}

if (require.main === module) {
  const N = Number(process.argv[2]) || 40, bf = process.argv.includes('--before'), oi = process.argv.indexOf('--old'), old = oi > 0 ? process.argv[oi + 1] : null;
  const ji = process.argv.indexOf('--json'), file = ji > 0 ? process.argv[ji + 1] : null;
  const res = batch(N, { before: bf, old });
  const tag = old ? 'OLD    ' : bf ? 'SWITCH ' : 'NOW    ';
  Object.keys(res).forEach(k => console.log(tag + k.padEnd(7) + JSON.stringify(res[k])));
  if (file) fs.writeFileSync(file, JSON.stringify({ brain: old ? 'the old page: ' + old : bf ? 'this tree, the rule switched off (--before)' : 'this tree', fights: N, res }, null, 1));
}
module.exports = { fight, batch, KINDS };
