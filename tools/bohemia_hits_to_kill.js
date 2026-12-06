#!/usr/bin/env node
/* THE HITS-TO-KILL TABLE (COMBAT ELEVEN, VAMILY rule 517(d), Paolo 12/5: 'even the strongest enemies, if you got a good weapon and
   good armor, you can get them down in four or five hits maximum... I'm seeing -6, -12, that's not how Battle Brothers is').
   Ten matchups, each the gear we hand out against an enemy of that stage, two ways on the SAME rolls:
     OURS   the live fight's own hitDamage (slices/BOHEMIA_FIGHT.html, through the engine the gates play), every multiplier it
            carries for a plain man (no perks, no injury), the hit floor and the whole-number health and armour apply() keeps;
     BB     Battle Brothers' formula written here from the library alone (bb_all/0504_Damage.txt, the formula and its Case 1 and
            Case 2; bb_all/0626_Developer Posts.txt: 'damage to armor is applied before direct damage to hitpoints... reduced by 10%
            of the current head armor value after damage to the helmet is applied'): the armour takes the roll times the weapon's
            armour share (all of it at most); the health takes the roll times its ignore share less a tenth of the armour LEFT;
            a blow that leaves no armour sends the rest of its roll, less what the armour took, through; a head blow (one in four,
            bb_all/1002) is half again on the health.
   Each blow lands (hits to kill, not swings): the roll even over the weapon's least to most, head one in four, the enemy's
   health and the middle of his armour row (records/target/bb/enemies.json) or the top, as the row says; 4000 kills a matchup.
   Also the first blow's two numbers (what it tore off the armour, what it took off the health): what the screen must say.
   Used by gates/the_hit_is_a_truck_gate.js. Run alone: node tools/bohemia_hits_to_kill.js */
'use strict';
process.env.BOHEMIA_THEIR_BRAIN = process.env.BOHEMIA_THEIR_BRAIN || 'bank';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));

/* who strikes whom: our line's weapon at a stage (ours.weapon_rows early, the town and city shelves of the bench,
   tools/bohemia_tuning_the_whole_grid.js GEAR) against that stage's strongest men; two of Battle Brothers' own good weapons beside */
const MATCHUPS = [
  { stage: 'early', job: 'pipe', weapon: 'bludgeon', enemy: 'brigand_thug', armour: 'mid' },
  { stage: 'early', job: 'pistol', weapon: 'dagger', pistol: true, enemy: 'brigand_thug', armour: 'mid' },
  { stage: 'middle', job: 'pipe', weapon: 'morning_star', enemy: 'brigand_raider', armour: 'mid' },
  { stage: 'middle', job: 'sledge', weapon: 'two_handed_skull_hammer', enemy: 'brigand_raider', armour: 'mid' },
  { stage: 'middle', job: 'rifle', weapon: 'crossbow', enemy: 'brigand_raider', armour: 'mid' },
  { stage: 'late', job: 'pipe', weapon: 'winged_mace', enemy: 'brigand_marauder', armour: 'mid' },
  { stage: 'late', job: 'sledge', weapon: 'two_handed_hammer', enemy: 'brigand_leader', armour: 'mid', his: true },
  { stage: 'late', job: 'rifle', weapon: 'heavy_crossbow', enemy: 'brigand_leader', armour: 'mid' },
  { stage: 'late', job: 'pipe', weapon: 'winged_mace', enemy: 'brigand_leader', armour: 'top' },
  { stage: 'late', job: 'sledge', weapon: 'two_handed_hammer', enemy: 'orc_warrior', armour: 'mid' },
  /* Battle Brothers' own, for the feel he played: the wiki's Billhook on the Orc Warrior, a Greataxe on the Brigand Leader */
  { stage: 'bb', job: 'bb', weapon: 'greataxe', enemy: 'brigand_leader', armour: 'mid', ref: true },
  { stage: 'bb', job: 'bb', weapon: 'billhook', enemy: 'orc_warrior', armour: 'mid', ref: true }
];
/* ARMORY 7 (12/6, rule 517(d)(e), the job board's row 927): THE GEAR WE HAND OUT, three rows more, read off ARMORY's measure of what
   a crew really holds (tools/bohemia_armory_the_gear_we_hand_out.js stages(): the door's most common weapon on the first hour's thug;
   the weapon a town's and a fort's gun shop stocks most often that meets his line on the Brigand Leader), so the table follows the
   hand-out when the shelves or the kits change */
function gearRows() { try { return require(path.join(ROOT, 'tools/bohemia_armory_the_gear_we_hand_out.js')).stages(); } catch (e) { return []; } }
const RUNS = 4000;
function range(s, pick) {
  if (s === null || s === undefined) return 0;
  const m = String(s).match(/(\d+)\s*-\s*(\d+)/); if (!m) return Number(s) || 0;
  const lo = Number(m[1]), hi = Number(m[2]);
  return pick === 'top' ? hi : Math.round((lo + hi) / 2);
}
/* a seeded roll, so the table is the same every run */
function rng(seed) { let s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* Battle Brothers' formula, from the library (see the head of this file); one blow: { hp, armour } */
function bbBlow(w, raw, head, armour, R) {
  const eff = w.armor_damage_pct / 100, ign = Math.min(1, w.armor_ignore_pct / 100);
  const armourHit = Math.min(armour, raw * eff);
  const left = R.plant ? armour : armour - armourHit;   /* --plant: the old order (the armour before the blow), so the gate's leg goes red */
  let hp = Math.max(0, raw * ign - left * R.reduce);
  if (left <= 0) hp += Math.max(0, raw * (1 - ign) - armourHit);
  if (head) hp *= R.headMult;
  return { hp: hp, armour: armourHit };
}

async function table(opts) {
  opts = opts || {};
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, DB = ctx.DB, T = F._t, S = F.S;
  const W = B.fightOf(5, DB.boardKinds.districts); B.setupFight(ctx, W);
  const tmplA = S.units.filter(u => u.side === 'you')[0], tmplT = S.units.filter(u => u.side === 'them')[0];
  const rowsW = {}; DB.weapons.rows.forEach(r => { rowsW[r.id] = r; });
  const rowsE = {}; DB.enemies.rows.forEach(r => { rowsE[r.id] = r; });
  /* the library's own numbers, read off the rules file the fight reads (rules.json: damage.remaining_armor_reduction 0.1,
     head_and_critical.head_damage_multiplier 1.5, the base head chance 25) */
  const dig = (o, p) => p.split('.').reduce((m, k) => (m && m[k] !== undefined ? m[k] : undefined), o), num = v => (v && v.value !== undefined ? v.value : v);
  const R = { reduce: num(dig(DB.rules, 'damage.remaining_armor_reduction')), headMult: num(dig(DB.rules, 'head_and_critical.head_damage_multiplier')),
    headChance: num(dig(DB.rules, 'head_and_critical.base_head_chance_pct')) / 100, floor: (DB.ours.hit_floor_hp || {}).value || 1, plant: !!opts.plant };
  if (!(R.reduce > 0) || !(R.headMult > 1) || !(R.headChance > 0)) throw new Error('THE RULES MOVED: ' + JSON.stringify(R));
  const out = [];
  MATCHUPS.concat(opts.gear === false ? [] : gearRows()).forEach((M, mi) => {
    const row = rowsW[M.weapon]; if (!row) throw new Error('no weapon row ' + M.weapon);
    const w = M.pistol && T.pistolShot ? T.pistolShot(row) : row;
    const er = rowsE[M.enemy]; if (!er) throw new Error('no enemy row ' + M.enemy);
    const hp0 = er.hp, armB0 = range(er.armor_body, M.armour), armH0 = range(er.armor_head, M.armour);
    /* a plain man of ours and a plain man of theirs: the templates the fight made, stripped of perks, injuries and states */
    const a = Object.assign(Object.create(Object.getPrototypeOf(tmplA)), tmplA, { weapon: w, perks: [], injuries: [], dazed: 0, frenzy: 0, martyrFrenzy: false, x: 0, y: 0 });
    const t = Object.assign(Object.create(Object.getPrototypeOf(tmplT)), tmplT, { kind: M.enemy, perks: [], injuries: [], indomitable: false, hp: hp0, hpMax: hp0, armB: armB0, armH: armH0, armBMax: armB0, armHMax: armH0, x: 1, y: 0 });
    const roll = rng(9000 + mi);
    let ours = 0, bb = 0, first = null, bbFirst = null;
    for (let k = 0; k < RUNS; k++) {
      let oh = hp0, oB = armB0, oH = armH0, bh = hp0, bB = armB0, bH = armH0, on = 0, bn = 0;
      for (let n = 0; n < 200 && (oh > 0 || bh > 0); n++) {
        const raw = w.damage_min + (w.damage_max - w.damage_min) * roll(), head = roll() < R.headChance;
        if (oh > 0) {
          t.hp = oh; t.armB = oB; t.armH = oH;
          const d = T.hitDamage(a, t, raw, head, head ? oH : oB);
          const dh = Math.max(R.floor, d.hp | 0), da = Math.floor(d.armour);
          if (k === 0 && n === 0) first = { hp: dh, armour: da, head: head };
          oh -= dh; if (head) oH = Math.max(0, oH - da); else oB = Math.max(0, oB - da); on++;
        }
        if (bh > 0) {
          const d = bbBlow(w, raw, head, head ? bH : bB, R);
          const dh = Math.max(R.floor, d.hp | 0), da = Math.floor(d.armour);
          if (k === 0 && n === 0) bbFirst = { hp: dh, armour: da, head: head };
          bh -= dh; if (head) bH = Math.max(0, bH - da); else bB = Math.max(0, bB - da); bn++;
        }
      }
      ours += on; bb += bn;
    }
    /* the first body blow at the weapon's middle, both ways: the two numbers a hit should show */
    t.hp = hp0; t.armB = armB0; t.armH = armH0;
    const mid = (w.damage_min + w.damage_max) / 2, om = T.hitDamage(a, t, mid, false, armB0), bm = bbBlow(w, mid, false, armB0, R);
    out.push({ stage: M.stage, job: M.job, weapon: w.name, weaponId: M.weapon, enemy: er.name, enemyId: M.enemy, armour: M.armour, hp: hp0, armB: armB0, armH: armH0,
      ours: ours / RUNS, bb: bb / RUNS, his: !!M.his, ref: !!M.ref, gear: !!M.gear,
      firstOurs: { hp: Math.max(R.floor, om.hp | 0), armour: Math.floor(om.armour) }, firstBB: { hp: Math.max(R.floor, bm.hp | 0), armour: Math.floor(bm.armour) } });
  });
  return out;
}
module.exports = { table, MATCHUPS, bbBlow };
if (require.main === module) {
  table().then(rows => {
    console.log('HITS TO KILL (landed blows, ' + RUNS + ' kills a matchup; head one in four; the enemy at the ' + 'middle or top of his armour row)');
    rows.forEach(r => console.log('  ' + (r.stage + ' ' + r.job).padEnd(14) + (r.weapon + ' vs ' + r.enemy + ' (' + r.hp + ' hp, ' + r.armB + '/' + r.armH + ' armour, ' + r.armour + ')').padEnd(68)
      + 'ours ' + r.ours.toFixed(2) + '  BB ' + r.bb.toFixed(2) + '   first blow: ours -' + r.firstOurs.armour + ' armour -' + r.firstOurs.hp + ' health, BB -' + r.firstBB.armour + ' / -' + r.firstBB.hp + (r.his ? '   [his line: 4 to 5]' : '') + (r.ref ? '   [Battle Brothers\' own]' : '') + (r.gear ? '   [the gear we hand out]' : '')));
  }).catch(e => { console.error(e); process.exit(1); });
}
