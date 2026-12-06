#!/usr/bin/env node
/* THE TRUCK'S ROWS (BESTIARY TEN 12/6, VAMILY rule 517(d)(e), Paolo 12/5: 'even the strongest enemies, if you got a good weapon and
   good armor, you can get them down in four or five hits maximum... I'm confused why the damage is the way it is compared to the
   health and the armor'). COMBAT ELEVEN made the formula Battle Brothers' (tools/bohemia_hits_to_kill.js, ten matchups); this is the
   bestiary's side of the same table: EVERY KIND THE FIGHT CAN DEAL, built by the live fight (enemyUnit, the days' kit, the robots, the
   act's rows) at four days (1 first week, 10 early, 30 middle, 70 late), its health and armour as made against the Battle Brothers row
   of its archetype:
     a wiki kind the fight deals as it is (the brigands, the kids, the heavies, the machines, the wolves): its own row;
     one of ours (records/target/bb/bohemia_enemies.json rows): the wiki row it rides on, its 'from' (the lesson's carrier);
     a beast of ours: its own row on day 1 (its real body, size_kg and its why); the wiki row it rides on carries only its lesson.
   Then hits to kill (landed blows, head one in four, the roll even over the weapon's least to most, the same seeded rolls both ways)
   with two good weapons, his two-handed hammer and Battle Brothers' greataxe: OURS through the live hitDamage on the man as made with his
   perks stripped (the row's own weight: what this lane owns), AS MADE with his perks on (Nimble, Battle Forged: Battle Brothers' own
   perks, the same on its rows), and BB on the archetype row through Battle Brothers' formula from the library (bbBlow, COMBAT ELEVEN's).
   Run: node tools/bohemia_bestiary_ten_the_truck_rows.js [--json out] [--plant]   (--plant: the days' kit as it was before this lane's
   fix, hp in its keys and the beasts in it, so the gate's legs go red). Used by gates/the_bestiary_no_fatter_than_battle_brothers_gate.js. */
'use strict';
process.env.BOHEMIA_THEIR_BRAIN = process.env.BOHEMIA_THEIR_BRAIN || 'bank';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
const H = require(path.join(ROOT, 'tools/bohemia_hits_to_kill.js'));

const DAYS = [1, 10, 30, 70], PER = 6, RUNS = 1500;
const WEAPONS = ['two_handed_hammer', 'greataxe'];
function range(s, pick) {
  if (s === null || s === undefined || s === '*') return 0;
  const m = String(s).match(/(\d+)\s*-\s*(\d+)/); if (!m) return Number(s) || 0;
  const lo = Number(m[1]), hi = Number(m[2]);
  return pick === 'top' ? hi : pick === 'low' ? lo : Math.round((lo + hi) / 2);
}
function rng(seed) { let s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const mean = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;

async function rows(opts) {
  opts = opts || {};
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, DB = ctx.DB, T = F._t, S = F.S;
  if (opts.plant) { const K = DB.newEnemies.numbers.kit_tier.value; K.keys = ['hp'].concat(K.keys.filter(k => k !== 'hp')); delete K.beasts; }
  const W = B.fightOf(5, DB.boardKinds.districts);
  const deal = (party, day) => { ctx.setSeed(4242 + day); F.setup({ auto: true, formation: null, cap: 3, party: party, days: day, district: W.district, cell: W.cell, act: 1 }); };
  deal(['brigand_thug'], 1);   /* folds the bestiary file in (ownEnemies) */
  const wiki = {}; JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/enemies.json'), 'utf8')).rows.forEach(r => { wiki[r.id] = r; });
  const own = {}; DB.newEnemies.rows.forEach(r => { own[r.id] = r; });
  const Tt = DB.ours.enemy_tiers.value, beasts = DB.ours.beast_looks.value, robots = (DB.ours.robot && DB.ours.robot.value.rows) || {};
  const CH = DB.newEnemies.champions || {}, kinds = new Set();
  Object.keys(Tt.mix).forEach(f => Object.keys(Tt.mix[f]).forEach(ph => Object.keys(Tt.mix[f][ph]).forEach(k => kinds.add(k))));
  Object.values(Tt.heads || {}).forEach(k => kinds.add(k));
  Object.keys(CH.kinds || {}).forEach(k => kinds.add(k)); Object.values(CH.swap || {}).forEach(k => kinds.add(k));
  const rowsW = {}; DB.weapons.rows.forEach(r => { rowsW[r.id] = r; });
  const num = v => (v && v.value !== undefined ? v.value : v), dig = (o, p) => p.split('.').reduce((m, k) => (m && m[k] !== undefined ? m[k] : undefined), o);
  const R = { reduce: num(dig(DB.rules, 'damage.remaining_armor_reduction')), headMult: num(dig(DB.rules, 'head_and_critical.head_damage_multiplier')),
    headChance: num(dig(DB.rules, 'head_and_critical.base_head_chance_pct')) / 100, floor: (DB.ours.hit_floor_hp || {}).value || 1 };
  const out = [];
  [...kinds].filter(k => DB.enemies.rows.some(e => e.id === k)).sort().forEach((k, ki) => {
    const o = own[k], beast = !!beasts[k], archId = o ? o.from : k, arch = wiki[archId], champ = !!((CH.kinds || {})[k]) || /_champion$/.test(k);
    if (!arch) return;
    const made = {}; let sample = null;
    DAYS.forEach(day => {
      let us = [];
      try { deal(new Array(PER).fill(k), day); us = S.units.filter(u => u.side === 'them' && u.kind === k && (champ || !u.prize) && !u.boss); }   /* a man the roll made a champion is the champion's row, not this one's */ catch (e) { made[day] = { error: String(e.message || e).slice(0, 120) }; return; }
      if (!us.length) { made[day] = { none: true }; return; }
      made[day] = { hp: Math.round(mean(us.map(u => u.hpMax))), hpTop: Math.max(...us.map(u => u.hpMax)), armB: Math.round(mean(us.map(u => u.armBMax))), armH: Math.round(mean(us.map(u => u.armHMax))),
        armBTop: Math.max(...us.map(u => u.armBMax)), armHTop: Math.max(...us.map(u => u.armHMax)), perks: [...new Set([].concat(...us.map(u => (u.perks || []).map(p => p.id || p))))] };
      if (day === 70) sample = { t: us[0], a: S.units.filter(u => u.side === 'you')[0] };
    });
    /* the archetype row: a beast of ours is its own day-1 body; every other kind is the wiki row it is (or rides on) */
    const bbRow = beast && o ? { hp: made[1] && made[1].hp, armB: made[1] && made[1].armB, armH: made[1] && made[1].armH, hpTop: made[1] && made[1].hpTop, armBTop: made[1] && made[1].armBTop, armHTop: made[1] && made[1].armHTop, of: 'its own body (day 1)' }
      : { hp: range(arch.hp, 'mid'), hpTop: range(arch.hp, 'top'), armB: range(arch.armor_body, 'mid'), armH: range(arch.armor_head, 'mid'), armBTop: range(arch.armor_body, 'top'), armHTop: range(arch.armor_head, 'top'), of: archId };
    const hits = {};
    if (sample && made[70] && made[70].hp) WEAPONS.forEach((wid, wi) => {
      const w = rowsW[wid]; if (!w) return;
      const a = Object.assign(Object.create(Object.getPrototypeOf(sample.a)), sample.a, { weapon: w, perks: [], injuries: [], dazed: 0, frenzy: 0, martyrFrenzy: false, x: 0, y: 0 });
      const plain = Object.assign(Object.create(Object.getPrototypeOf(sample.t)), sample.t, { perks: [], injuries: [], indomitable: false, x: 1, y: 0 });
      const worn = Object.assign(Object.create(Object.getPrototypeOf(sample.t)), sample.t, { injuries: [], indomitable: false, x: 1, y: 0 });
      const go = (t, hp0, b0, h0, live) => {
        const roll = rng(9100 + ki * 7 + wi); let n = 0;
        for (let k2 = 0; k2 < RUNS; k2++) {
          let hp = hp0, aB = b0, aH = h0, c = 0;
          while (hp > 0 && c < 300) {
            const raw = w.damage_min + (w.damage_max - w.damage_min) * roll(), head = roll() < R.headChance;
            let d;
            if (live) { t.hp = hp; t.armB = aB; t.armH = aH; d = T.hitDamage(a, t, raw, head, head ? aH : aB); }
            else d = H.bbBlow(w, raw, head, head ? aH : aB, Object.assign({ plant: false }, R));
            const dh = Math.max(R.floor, d.hp | 0), da = Math.floor(d.armour);
            hp -= dh; if (head) aH = Math.max(0, aH - da); else aB = Math.max(0, aB - da); c++;
          }
          n += c;
        }
        return +(n / RUNS).toFixed(2);
      };
      const m = made[70];
      hits[wid] = { ours: go(plain, m.hp, m.armB, m.armH, true), as_made: go(worn, m.hp, m.armB, m.armH, true), bb: bbRow.hp ? go(null, bbRow.hp, bbRow.armB, bbRow.armH, false) : null,
        bb_top: bbRow.hp ? go(null, bbRow.hpTop || bbRow.hp, bbRow.armBTop || bbRow.armB, bbRow.armHTop || bbRow.armH, false) : null };   /* the heaviest man his row can roll */
    });
    out.push({ kind: k, name: (DB.ours.bestiary.value.names || {})[k] || (o && o.board_name) || (DB.enemies.rows.find(e => e.id === k) || {}).name, faction: o ? o.faction : (DB.enemies.rows.find(e => e.id === k) || {}).faction,
      ours: !!o, beast: beast, robot: !!robots[k], champion: champ, from: archId, head: Object.values(Tt.heads || {}).indexOf(k) >= 0,
      lessons: (DB.ours.lessons.value.kinds || {})[k] || null,   /* rule 516(b): his row in the lesson table (the AUTO brain's coin) */ bb: bbRow, days: made, hits: hits });
  });
  return out;
}
/* the faults the gate counts: a kind whose health moves with the days, a beast whose body moves, a kind fatter than its archetype row */
function faults(list) {
  const F = [];
  list.forEach(r => {
    const d = r.days, ok = DAYS.filter(x => d[x] && d[x].hp);
    if (!ok.length) { F.push({ kind: r.kind, leg: 'made', why: 'the fight made none: ' + JSON.stringify(d[1]) }); return; }
    const hp0 = d[ok[0]].hp;
    ok.forEach(x => { if (d[x].hp !== hp0) F.push({ kind: r.kind, leg: 'T1', why: 'health ' + hp0 + ' on day ' + ok[0] + ', ' + d[x].hp + ' on day ' + x }); });
    if (r.beast && r.ours) ok.forEach(x => { if (d[x].armB !== d[ok[0]].armB || d[x].armH !== d[ok[0]].armH) F.push({ kind: r.kind, leg: 'T2', why: 'a beast\'s hide ' + d[ok[0]].armB + '/' + d[ok[0]].armH + ' on day 1, ' + d[x].armB + '/' + d[x].armH + ' on day ' + x }); });
    if (!r.beast) ok.forEach(x => {
      if (d[x].armBTop > r.bb.armBTop || d[x].armHTop > r.bb.armHTop) F.push({ kind: r.kind, leg: 'T3', why: 'armour ' + d[x].armBTop + '/' + d[x].armHTop + ' on day ' + x + ' over its row ' + r.from + ' ' + r.bb.armBTop + '/' + r.bb.armHTop });
    });
    if (!r.beast && !r.ours && !r.robot && !r.champion) ok.forEach(x => { if (d[x].hpTop > r.bb.hpTop) F.push({ kind: r.kind, leg: 'T4', why: 'health ' + d[x].hpTop + ' over its own wiki row ' + r.bb.hpTop + ' on day ' + x }); });
  });
  return F;
}
module.exports = { rows, faults, DAYS, WEAPONS };
if (require.main === module) {
  const a = process.argv.slice(2), jo = a.indexOf('--json') >= 0 ? a[a.indexOf('--json') + 1] : null;
  rows({ plant: a.indexOf('--plant') >= 0 }).then(list => {
    console.log('THE TRUCK\'S ROWS: every kind the fight deals, as made on days ' + DAYS.join('/') + ' (health / body / head armour), against its Battle Brothers row; hits to kill on day 70 (his two-hander, BB\'s greataxe): ours plain | as made | BB');
    list.forEach(r => {
      const d = r.days, s = DAYS.map(x => d[x] && d[x].hp ? d[x].hp + '/' + d[x].armB + '/' + d[x].armH : '-').join('  ');
      const h = WEAPONS.map(w => r.hits[w] ? r.hits[w].ours + '|' + r.hits[w].as_made + '|' + r.hits[w].bb : '-').join('   ');
      console.log('  ' + (r.kind + (r.beast ? ' (beast)' : '')).padEnd(34) + ('vs ' + r.from + ' ' + r.bb.hp + '/' + r.bb.armB + '/' + r.bb.armH).padEnd(42) + s.padEnd(64) + h);
    });
    const f = faults(list); console.log('FAULTS: ' + f.length); f.forEach(x => console.log('  ' + x.leg + ' ' + x.kind + ': ' + x.why));
    if (jo) { fs.writeFileSync(jo, JSON.stringify({ about: 'BESTIARY TEN 12/6, rule 517: tools/bohemia_bestiary_ten_the_truck_rows.js', days: DAYS, weapons: WEAPONS, rows: list, faults: f }, null, 1)); console.log('wrote ' + jo); }
  }).catch(e => { console.error(e); process.exit(1); });
}
