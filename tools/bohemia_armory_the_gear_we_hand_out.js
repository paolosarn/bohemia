#!/usr/bin/env node
/* THE GEAR WE HAND OUT (ARMORY 7, 12/6, VAMILY rule 517(d)(e): 'even the strongest enemies, if you got a good weapon and good armor, you
   can get them down in four or five hits maximum'; the job board's row 927; rule 499(h) Battle Brothers first).
   COMBAT ELEVEN proved the blow is Battle Brothers' to the hundredth (tools/bohemia_hits_to_kill.js, gate THE HIT IS A TRUCK H1), so
   this measures the other half: WHAT A CREW HAS IN ITS HANDS at the first hour, the tenth and the late game, against what a Battle
   Brothers company holds at the same point, every weapon counted in landed blows on that stage's strongest man, the same formula
   (bbBlow, the table's own), the same rolls.
   WHERE A CREW'S WEAPONS COME FROM (each read from the file that owns it, never a copy):
     THE DOOR    records/target/bb/origins.json door.men[].kit (the fifteen origins' own kits);
     THE SHELF   the gun shop's delivery, as the town screen deals it (engine/bohemia_shelf_odds.js shelf(); slices/
                 BOHEMIA_SETTLEMENT_SCREEN.html restock asks the same function), at a camp's stall, a town and a fort;
     THE DROPS   what the stage's men carry (records/target/bb/bohemia_enemies.json mix and gear; a plain piece drops, spoils.js).
   BATTLE BROTHERS' SIDE (its decompiled scripts, ninkjin/battle-brothers-scripts):
     THE DOOR    A New Company's three companions (backgrounds/companion_*: the Woodcutter's Axe, the Militia Spear and a wooden
                 shield, the Light Crossbow and a knife; bb_all/2235, 1288, 1166, 1125 'starting weapon for Companion');
     THE SHELF   the weaponsmith's and the fletcher's lists (settlements/buildings/weaponsmith_building.nut, fletcher_building.nut
                 onUpdateShopList), every row on the shelf when rand(0, 100) >= R (building.nut fillStash).
   Used by gates/the_gear_we_hand_out_gate.js and by tools/bohemia_hits_to_kill.js (the table's 'gear' rows: what we hand out at each
   stage, read off THIS file's stages()). Run alone: node tools/bohemia_armory_the_gear_we_hand_out.js [--before] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const SO = require(path.join(ROOT, 'engine/bohemia_shelf_odds.js'));

const WJ = J('records/target/bb/weapons.json'), WEAPONS = WJ.rows, HOLDS = (WJ._shop && WJ._shop.holds) || {}, SHARE = (WJ._shop && WJ._shop.share) || null, OURS = J('records/target/bb/ours.json'), RULES = J('records/target/bb/rules.json');
const ORIGINS = J('records/target/bb/origins.json').origins, ENEMIES = J('records/target/bb/enemies.json').rows;
const BE = J('records/target/bb/bohemia_enemies.json'), ARMORY = J('records/target/bb/armory.json');
const W = {}; WEAPONS.forEach(r => { W[r.id] = r; });
const E = {}; ENEMIES.forEach(r => { E[r.id] = r; });
const byName = {}; WEAPONS.forEach(r => { byName[String(r.name).toLowerCase()] = r; });

/* the stage's strongest man of the table (COMBAT ELEVEN's own matchups): the thug early, the raider in the middle, the leader late;
   the marauder and the orc warrior beside them for the late column */
const STAGES = [
  { id: 'first', words: 'the first hour', enemy: 'brigand_thug', armour: 'mid', place: 'camp' },
  { id: 'tenth', words: 'the tenth hour', enemy: 'brigand_raider', armour: 'mid', place: 'town', also: ['brigand_leader'] },
  { id: 'late', words: 'the late game', enemy: 'brigand_leader', armour: 'mid', place: 'fortress', also: ['brigand_marauder', 'orc_warrior'] }
];
const HIS_LINE = 5;   /* rule 517(a): a good weapon drops the strongest in about 4 to 5 */

/* ---- the blow: COMBAT ELEVEN's Battle Brothers formula (bbBlow), proved equal to the live hitDamage by THE HIT IS A TRUCK H1 ---- */
const HT = { bbBlow: function () { return require(path.join(ROOT, 'tools/bohemia_hits_to_kill.js')).bbBlow.apply(null, arguments); } };   /* read when first used: the table requires this file back */
const dig = (o, p) => p.split('.').reduce((m, k) => (m && m[k] !== undefined ? m[k] : undefined), o), num = v => (v && v.value !== undefined ? v.value : v);
const R = { reduce: num(dig(RULES, 'damage.remaining_armor_reduction')), headMult: num(dig(RULES, 'head_and_critical.head_damage_multiplier')),
  headChance: num(dig(RULES, 'head_and_critical.base_head_chance_pct')) / 100, floor: (OURS.hit_floor_hp || {}).value || 1 };
function rng(seed) { let s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function range(s, pick) { const m = String(s).match(/(\d+)\s*-\s*(\d+)/); if (!m) return Number(s) || 0; return pick === 'top' ? Number(m[2]) : Math.round((Number(m[1]) + Number(m[2])) / 2); }
/* a pistol shoots the javelin row it rides (ours.pistol_shot, rule 120(a); the fight's pistolShot, the shop's shotOf) */
const PS = OURS.pistol_shot && OURS.pistol_shot.value;
function fired(r) { const id = PS && r && r['class'] === PS['class'] && PS.by_row && PS.by_row[r.id]; return id && W[id] ? Object.assign({}, W[id], { id: r.id, name: r.name, value: r.value }) : r; }
const CACHE = {};
function hits(weaponId, enemyId, armour, runs) {
  const key = weaponId + '|' + enemyId + '|' + armour; if (CACHE[key] != null) return CACHE[key];
  const w = fired(W[weaponId]), er = E[enemyId]; if (!w || !er || w.damage_min == null) return (CACHE[key] = null);
  const hp0 = er.hp, B0 = range(er.armor_body, armour), H0 = range(er.armor_head, armour), roll = rng(7000 + weaponId.length * 31 + enemyId.length);
  let sum = 0; runs = runs || 1200;
  for (let k = 0; k < runs; k++) {
    let h = hp0, b = B0, hd = H0, n = 0;
    while (h > 0 && n < 200) {
      const raw = w.damage_min + (w.damage_max - w.damage_min) * roll(), head = roll() < R.headChance;
      const d = HT.bbBlow(w, raw, head, head ? hd : b, R);
      h -= Math.max(R.floor, d.hp | 0); if (head) hd = Math.max(0, hd - Math.floor(d.armour)); else b = Math.max(0, b - Math.floor(d.armour)); n++;
    }
    sum += n;
  }
  return (CACHE[key] = sum / runs);
}

/* ---- the door ---- */
function doorKits() {
  const out = [];
  ORIGINS.forEach(o => ((o.door && o.door.men) || []).forEach(m => {
    const k = m.kit || {}, main = Array.isArray(k.main) ? k.main[0] : k.main;
    if (main && W[main]) out.push({ origin: o.id, weapon: main });
  }));
  return out;
}
/* Battle Brothers' A New Company (backgrounds/companion_1h, _2h, _ranged): the axe, the spear, the crossbow */
const BB_DOOR = ['woodcutter_s_axe', 'militia_spear', 'light_crossbow'];

/* ---- the shelf: the gun shop's deliveries, as the town screen deals them ---- */
/* THE OLD VALUE BAND, a replica of ARMORY 4's restock (slices/BOHEMIA_SETTLEMENT_SCREEN.html at 6b9d77f9b, pick() and W()) kept HERE
   only so the record can print what the shelf was ('--before'); no page deals it: every shelvable weapon but the named and the
   greatsword sorted by worth, the place's slice (camp 0 to .4, town .15 to .75, fort .3 to 1), n x 3 picks, the first n kept */
function bandBefore(tier, rnd, n) {
  const b = tier === 'camp' ? [0, .4] : tier === 'town' ? [.15, .75] : [.3, 1];
  const sorted = WEAPONS.filter(r => SHELVED[r['class']] && r.value != null && !(r.armory && r.armory.named) && r.id !== 'greatsword').sort((a, c) => a.value - c.value);
  const lo = Math.floor(sorted.length * b[0]), hi = Math.max(lo + 1, Math.floor(sorted.length * b[1])), out = [], seen = {};
  for (let t = 0; t < 60 && out.length < n * 3; t++) { const r = sorted[lo + Math.floor(rnd() * (hi - lo))]; if (r && !seen[r.id]) { seen[r.id] = 1; out.push(r); } }
  const got = out.slice(0, n);
  if (tier !== 'camp' && SO.stocked(60, rnd())) got.unshift(W.greatsword);   /* the greatsword's own roll at a gun shop (ARMORY 4) */
  return got;
}
const SHELVED = { dagger: 1, mace: 1, hammer: 1, crossbow: 1, firearm: 1, throwing: 1, throwable_item: 1, sword: 1, axe: 1, spear: 1, cleaver: 1, flail: 1, polearm: 1, bow: 1 };
function shelfDeliveries(tier, at, n, before) {
  const out = [];
  for (let s = 0; s < n; s++) {
    const rnd = rng(31000 + s * 7 + (tier === 'camp' ? 1 : tier === 'town' ? 2 : 3));
    out.push((before ? bandBefore(tier, rnd, at === "arms" ? 4 : 7) : SO.shelf(WEAPONS.filter(r => SHELVED[r["class"]]), { tier: tier, at: at === "arms" ? ["arms", "smith"] : at, rnd: rnd, holds: HOLDS[at], share: SHARE })).map(r => r.id));
  }
  return out;
}
/* Battle Brothers' weaponsmith and fletcher, one delivery: every list row rolled at its own R (fillStash) */
function bbDeliveries(n) {
  const L = bbList(), out = [];
  for (let s = 0; s < n; s++) { const rnd = rng(51000 + s), got = {}; L.forEach(x => { if (SO.stocked(x.R, rnd())) got[x.id] = 1; }); out.push(Object.keys(got)); }
  return out;
}
/* Battle Brothers' weaponsmith and fletcher, read off armory.json shop_odds' own copy of its lists (the 'bb' block: every {R, S} as
   the scripts print it, the duplicates kept), each translated to our row */
function bbList() {
  const L = ((ARMORY.shop_odds || {}).bb || {}), T = L.translate || {}, out = [];
  ['weaponsmith', 'fletcher'].forEach(k => (L[k] || []).forEach(e => { const id = T[e.S] || e.S; if (W[id]) out.push({ id: id, R: e.R }); }));
  return out;
}

/* ---- the drops: what the stage's men carry (a plain piece; the champion's named one apart) ---- */
const STAGE_MIX = { first: 'early', tenth: 'middle', late: 'late' };
function dropsAt(stage) {
  const mixK = STAGE_MIX[stage], rows = {}; BE.rows.forEach(r => { rows[r.id] = r; });
  const got = {};
  Object.keys(BE.mix || {}).forEach(f => { const m = BE.mix[f] && BE.mix[f][mixK]; if (!m) return;
    Object.keys(m).forEach(id => { const r = rows[id]; if (!r) return; (r.gear || []).forEach(g => { const w = byName[String(g).toLowerCase()]; if (w && w.damage_min != null) got[w.id] = (got[w.id] || 0) + m[id]; }); }); });
  return Object.keys(got);
}

/* what a list of weapons does on the stage's man: the share that meets his line, the best, the middle */
function judge(ids, enemy, armour) {
  const hs = ids.map(id => ({ id: id, h: hits(id, enemy, armour) })).filter(x => x.h != null).sort((a, b) => a.h - b.h);
  if (!hs.length) return { n: 0, best: null, mid: null, good: 0, bestId: null };
  return { n: hs.length, best: hs[0].h, bestId: hs[0].id, mid: hs[Math.floor(hs.length / 2)].h, good: hs.filter(x => x.h <= HIS_LINE).length / hs.length };
}
/* a shelf over many deliveries: how often a delivery holds a weapon that meets his line, and the best it holds on average */
function judgeShelf(dels, enemy, armour) {
  let any = 0, best = 0, seen = {};
  dels.forEach(d => { const j = judge(d, enemy, armour); if (j.best != null && j.best <= HIS_LINE) any++; best += j.best || 0; d.forEach(id => { seen[id] = 1; }); });
  return { deliveries: dels.length, withGood: any / dels.length, bestMean: best / dels.length, distinct: Object.keys(seen).length,
    goodIds: Object.keys(seen).filter(id => { const h = hits(id, enemy, armour); return h != null && h <= HIS_LINE; }) };
}

/* the whole measure; before: the shelf's old value band (ARMORY 4's), so the record can print both */
function measure(opts) {
  opts = opts || {};
  const N = opts.deliveries || 300, out = { stages: [] };
  const door = doorKits().map(x => x.weapon);
  STAGES.forEach(S => {
    const row = { stage: S.id, words: S.words, enemy: S.enemy, armour: S.armour, place: S.place };
    const enemies = [S.enemy].concat(S.also || []);
    row.on = {};
    enemies.forEach(en => {
      const o = row.on[en] = {};
      if (S.id === 'first') { o.ours = judge(door, en, S.armour); o.bb = judge(BB_DOOR, en, S.armour); }
      o.shelf = judgeShelf(shelfDeliveries(S.place, S.place === 'camp' ? 'arms' : 'smith', N, opts.before), en, S.armour);
      o.bbShelf = judgeShelf(bbDeliveries(N), en, S.armour);
      o.drops = judge(dropsAt(S.id), en, S.armour);
    });
    out.stages.push(row);
  });
  return out;
}

/* THE GEAR FOR THE TABLE (rule 517(d), COMBAT ELEVEN's hits-to-kill): at each stage, the weapon our crew most plausibly holds, read off
   the hand-out itself: the first hour the door's most common main; the tenth hour and the late game the weapon that place's gun shop
   stocks most often (over N deliveries) among those that drop the stage's strongest man in his line (a thrown bundle and a named
   piece left out: one is spent, the other is on no shelf). Returned as the table's own matchup rows ({ stage, job, weapon, enemy, armour }) */
function stages(opts) {
  opts = opts || {};
  const N = opts.deliveries || 200, rows = [];
  const door = doorKits(), count = {}; door.forEach(x => { count[x.weapon] = (count[x.weapon] || 0) + 1; });
  const common = Object.keys(count).sort((a, b) => count[b] - count[a] || (a < b ? -1 : 1))[0];
  rows.push({ stage: 'first', job: 'door', weapon: common, enemy: 'brigand_thug', armour: 'mid', gear: true, pistol: !!(PS && W[common] && W[common]['class'] === PS['class']) });
  [['tenth', 'town', 'brigand_leader'], ['late', 'fortress', 'brigand_leader']].forEach(([st, tier, en]) => {
    const dels = shelfDeliveries(tier, 'smith', N), seen = {};
    dels.forEach(d => d.forEach(id => { seen[id] = (seen[id] || 0) + 1; }));
    const ok = Object.keys(seen).filter(id => !/^(throwing|throwable_item)$/.test(W[id]['class']) && !(W[id].armory && W[id].armory.named))
      .map(id => ({ id: id, share: seen[id] / N, h: hits(id, en, 'mid') })).filter(x => x.h != null && x.h <= HIS_LINE)
      .sort((a, b) => b.share - a.share || a.h - b.h);
    if (ok[0]) rows.push({ stage: st, job: 'shelf', weapon: ok[0].id, enemy: en, armour: 'mid', gear: true, shelvedShare: ok[0].share });
  });
  return rows;
}

/* ---- THE ARMOUR SHOP: the best body armour and helmet a delivery holds (durability), the old band's against the list's and Battle
   Brothers' armorer's; 'good armour' read as Battle Brothers' mid-game coat (a mail hauberk, 150) and helmet (a nasal helmet with mail, 140+) ---- */
const AJ = J('records/target/bb/armor.json');
function armourDeliveries(tier, n, before) {
  const out = [], rows = [].concat(AJ.body.map(r => ({ r, k: 'body' })), AJ.head.map(r => ({ r, k: 'head' })), AJ.shields.map(r => ({ r, k: 'shields' }))), kind = {};
  rows.forEach(x => { kind[x.r.id] = x.k; });
  for (let s = 0; s < n; s++) {
    const rnd = rng(61000 + s * 7 + (tier === 'camp' ? 1 : tier === 'town' ? 2 : 3));
    let got;
    if (before) {   /* the old band (A(sm(6)): three body, three head from the town's slice of worth) */
      const b = tier === 'camp' ? [0, .4] : tier === 'town' ? [.15, .75] : [.3, 1];
      const pick = (list, m) => { const so = list.filter(r => r.value != null && !(r.armory && r.armory.named)).sort((a, c) => a.value - c.value), lo = Math.floor(so.length * b[0]), hi = Math.max(lo + 1, Math.floor(so.length * b[1])), o = [], seen = {};
        for (let t = 0; t < 60 && o.length < m * 3; t++) { const r = so[lo + Math.floor(rnd() * (hi - lo))]; if (r && !seen[r.id]) { seen[r.id] = 1; o.push(r); } } return o.slice(0, m); };
      got = pick(AJ.body, 3).concat(pick(AJ.head, 3));
    } else { const H = HOLDS[tier === 'camp' ? 'arms_armour' : 'armourer'] || {}; got = [];   /* each kind its own room, as the town screen deals it */
      ['body', 'head', 'shields'].forEach(k => { got = got.concat(SO.shelf(AJ[k], { tier: tier, at: tier === 'camp' ? ['arms', 'armourer'] : 'armourer', rnd: rnd, holds: H[k] || 0, share: SHARE })); }); }
    out.push(got.map(r => ({ id: r.id, k: kind[r.id], d: r.durability })));
  }
  return out;
}
function bbArmourDeliveries(n) {
  const L = ((ARMORY.shop_odds || {}).bb || {}), T = L.translate || {}, byId = {}, out = [];
  ['body', 'head', 'shields'].forEach(k => AJ[k].forEach(r => { byId[r.id] = { k: k, d: r.durability }; }));
  for (let s = 0; s < n; s++) { const rnd = rng(71000 + s), got = {}; (L.armorsmith || []).forEach(e => { const id = T[e.S] || e.S; if (SO.stocked(e.R, rnd()) && byId[id]) got[id] = byId[id]; });
    out.push(Object.keys(got).map(id => ({ id: id, k: got[id].k, d: got[id].d }))); }
  return out;
}
function judgeArmour(dels) {
  const best = k => dels.map(d => Math.max(0, ...d.filter(x => x.k === k).map(x => x.d || 0)));
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length, b = best('body'), h = best('head');
  return { bodyBest: mean(b), headBest: mean(h), withMail: b.filter(x => x >= 150).length / b.length, withHelm: h.filter(x => x >= 140).length / h.length, pieces: mean(dels.map(d => d.length)) };
}
function measureArmour(before) {
  return ['camp', 'town', 'fortress'].map(t => ({ tier: t, ours: judgeArmour(armourDeliveries(t, 300, before)), bb: judgeArmour(bbArmourDeliveries(300)) }));
}

module.exports = { measure, measureArmour, stages, hits, judge, doorKits, dropsAt, shelfDeliveries, bbDeliveries, STAGES, BB_DOOR, HIS_LINE, fired };

if (require.main === module) {
  const before = process.argv.includes('--before');
  const M = measure({ before: before });
  const f = x => (x == null ? '  -  ' : x.toFixed(2));
  console.log('THE GEAR WE HAND OUT' + (before ? ' (the old value band)' : '') + ': landed blows to drop the stage\'s man (his line ' + HIS_LINE + ')');
  M.stages.forEach(S => {
    console.log('\n' + S.words.toUpperCase() + ' (' + S.place + ')');
    Object.keys(S.on).forEach(en => {
      const o = S.on[en];
      console.log('  vs ' + en + ' (' + S.armour + ' armour)');
      if (o.ours) console.log('    the door, ours:  best ' + f(o.ours.best) + ' (' + o.ours.bestId + ')  middle ' + f(o.ours.mid) + '   | Battle Brothers: best ' + f(o.bb.best) + ' (' + o.bb.bestId + ')  middle ' + f(o.bb.mid));
      console.log('    the gun shop, ours: a delivery holds a weapon at his line ' + (o.shelf.withGood * 100).toFixed(0) + '%, the best on it ' + f(o.shelf.bestMean) + ', ' + o.shelf.distinct + ' kinds ever, at his line: ' + o.shelf.goodIds.length
        + '   | Battle Brothers\' weaponsmith: ' + (o.bbShelf.withGood * 100).toFixed(0) + '%, best ' + f(o.bbShelf.bestMean) + ', ' + o.bbShelf.goodIds.length + ' kinds at his line');
      console.log('    the drops: best ' + f(o.drops.best) + ' (' + o.drops.bestId + ')  middle ' + f(o.drops.mid) + '  at his line ' + (o.drops.good * 100).toFixed(0) + '% of ' + o.drops.n + ' kinds');
    });
  });
  console.log('\nTHE ARMOUR SHOP (the best on a delivery, durability; with a mail hauberk 150+, a helmet 140+):');
  measureArmour(before).forEach(a => console.log('  ' + a.tier.padEnd(9) + 'ours: body ' + a.ours.bodyBest.toFixed(0) + ' head ' + a.ours.headBest.toFixed(0) + '  mail ' + (a.ours.withMail * 100).toFixed(0) + '% helm ' + (a.ours.withHelm * 100).toFixed(0) + '%  ' + a.ours.pieces.toFixed(1) + ' pieces'
    + '   | Battle Brothers\' armorer: body ' + a.bb.bodyBest.toFixed(0) + ' head ' + a.bb.headBest.toFixed(0) + '  mail ' + (a.bb.withMail * 100).toFixed(0) + '% helm ' + (a.bb.withHelm * 100).toFixed(0) + '%  ' + a.bb.pieces.toFixed(1) + ' pieces'));
  console.log('\nTHE GEAR FOR THE TABLE: ' + JSON.stringify(stages()));
}
