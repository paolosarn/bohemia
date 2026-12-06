#!/usr/bin/env node
/* EVERY BAND A REASON FOR THE CAMP (BESTIARY 9 12/5, VAMILY rule 515(b), Paolo 12/5: 'our camp retinue people... they don't move...
   that's how Battle Brothers does caravans... you kind of want to protect your caravan'; the coordinator: 'give each beast and band a
   reason to, or not to, the way Battle Brothers' raiders go for the wagons'). Battle Brothers: 'Enemies prefer attacking donkeys over
   your brothers' (bb_all/0657_Donkey.txt). The table: records/target/bb/ai.json camp_pull (reasons, by_faction); the reader: the fight's
   campReason / campPull (slices/BOHEMIA_FIGHT.html); the record: records/BOHEMIA_BESTIARY_NINE_EVERY_BAND_A_REASON_FOR_THE_CAMP_12_5_26.md.
   On the live fight's own rules (tools/bohemia_fight_headless.js):
     C1 THE TABLE: every row faction a band of theirs deals (ours.enemy_tiers and bohemia_enemies mixes and heads) is named in by_faction;
        every reason named has a pull, his-ear words (says, two sentences at most) and a why; the pulls keep their order: loot over food
        over prey (exactly 1, the hunt's own pick) over paid, orders and home, over threat and one_man
     C2 THE BLOW READS IT: a man of each reason's band, set against one of his camp, weighs that reason's pull (campPull), and his words
     C3 EVERY REASON DOES WHAT IT SAYS: seeded AUTO fights (8 men of level 3 and 3 of his camp against the band, day 20), the share of
        their blows that land on his camp at the file's pulls against every pull at 1, the same seeds: loot and food go up, the ones under
        1 go down (or stay at none), prey stays the same
     C4 THE RAID FROM BEHIND is the loot bands' (ai.json raid.reasons): brigands and the kids come round to his back edge when the raid is
        asked; the House (paid) and the flock (food) never do
   PLANTED: --plant puts a herd on loot and the House on the raid's list in memory: C1 and C4 must go red, exit 1.
     node gates/every_band_a_reason_for_the_camp_gate.js [--plant] [--n N] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant');
const N = +((process.argv[process.argv.indexOf('--n') + 1]) || 0) || 16;
let pass = 0, fail = 0; const red = [];
const ok = (name, cond, why) => { if (cond) pass++; else { fail++; red.push(name.split(' ')[0]); } console.log((cond ? '  ok   ' : '  FAIL ') + name + (why ? '  [' + why + ']' : '')); };
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js')); require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const ctx = engine(), F = ctx.FIGHT, DB = ctx.DB;
Object.keys(store).forEach(k => delete store[k]); ['cook', 'scout', 'surgeon'].forEach(id => CAMP.hire(id)); const staff = CAMP.staff();
const men = (n, lv) => { const o = []; for (let i = 0; i < n; i++) o.push({ background: 'daytaler', level: lv }); return o; };
ctx.setSeed(1); F.setup({ kind: 'ruin', deploy: false, formation: null, flat: true, party: [{ kind: 'watch_neighbor', count: 1 }] });
const P = DB.ai.camp_pull.value, RD = DB.ai.raid.value;
if (PLANT) { P.by_faction.bison = 'loot'; RD.reasons = RD.reasons.concat(['paid']); }
const T = DB.ours.enemy_tiers.value, rowF = k => { const r = DB.enemies.rows.filter(e => e.id === k)[0]; return r ? r.faction : null; };
const dealt = {}; Object.keys(T.mix).forEach(f => { Object.values(T.mix[f]).forEach(m => Object.keys(m).forEach(k => { if (m[k] > 0) (dealt[rowF(k)] = dealt[rowF(k)] || new Set()).add(f); })); if ((T.heads || {})[f]) (dealt[rowF(T.heads[f])] = dealt[rowF(T.heads[f])] || new Set()).add(f); });

/* C1 THE TABLE */
{
  const unnamed = Object.keys(dealt).filter(f => !P.by_faction[f]);
  const bad = Object.keys(P.reasons).filter(k => { const r = P.reasons[k]; return !(r.pull > 0) || !r.says || (String(r.says).match(/[.!?](\s|$)/g) || []).length > 2 || !r.why; });
  const p = k => (P.reasons[k] || {}).pull, under = ['paid', 'orders', 'home'], low = ['threat', 'one_man'];
  const order = p('loot') > p('food') && p('food') > p('prey') && p('prey') === 1 && under.every(k => p(k) < 1 && low.every(j => p(j) < p(k)));
  /* a herd is never on loot or food: it fights what is in front of it (the table's own claim, held per beast) */
  const herds = Object.keys(P.by_faction).filter(f => P.by_faction[f] === 'threat'), grazers = ['bison', 'longhorns', 'bulls', 'mammoths', 'camels', 'horses', 'llamas', 'goats', 'shrub_oxen', 'stilts', 'sloths'];
  const herdWrong = grazers.filter(f => P.by_faction[f] !== 'threat');
  const by = {}; Object.keys(P.by_faction).forEach(f => { (by[P.by_faction[f]] = by[P.by_faction[f]] || []).push(f); });
  ok('C1 THE TABLE: ' + Object.keys(dealt).length + ' row factions a band deals, every one with its reason; ' + Object.keys(P.reasons).length + ' reasons, each a pull and his words; the order loot ' + p('loot') + ' > food ' + p('food') + ' > prey ' + p('prey') + ' > paid/orders/home ' + under.map(p).join('/') + ' > threat/one_man ' + low.map(p).join('/') + '; the grazers on threat (' + herds.length + ')',
    !unnamed.length && !bad.length && order && !herdWrong.length,
    'unnamed: ' + unnamed.join(', ') + '; bad reasons: ' + bad.join(', ') + '; order ' + order + '; grazers not on threat: ' + herdWrong.join(', '));
  console.log('       ' + Object.keys(by).map(k => k + ' (' + P.reasons[k].says + '): ' + by[k].join(', ')).join('\n       '));
}

/* C2 THE BLOW READS IT */
{
  const one = { loot: 'brigands', food: 'coyotes', prey: 'wolves', threat: 'bison', paid: 'house', orders: 'machines', home: 'watch', one_man: 'takers' }, bad = [], seen = [];
  Object.keys(one).forEach(k => {
    ctx.setSeed(3); F.setup({ auto: true, formation: null, company: men(4, 3), cap: 12, staff, raid: false, party: { count: 6, faction: one[k], days: 20 } });
    const cook = F.S.units.filter(u => u.staff)[0], them = F.S.units.filter(u => u.side === 'them');
    const u = them.filter(v => P.by_faction[rowF(v.kind)] === k)[0];
    if (!u || !cook) { bad.push(k + ': no man of the ' + one[k] + ' on the board'); return; }
    const w = F.campPull(u, cook), r = F.campReason(u);
    if (Math.abs(w - P.reasons[k].pull) > 1e-9 || !r || r.id !== k || r.says !== P.reasons[k].says) bad.push(k + ': ' + u.kind + ' weighs ' + w + ' (' + (r && r.id) + ')');
    else seen.push(u.kind + ' ' + k + ' x' + w);
  });
  ok('C2 THE BLOW READS IT: a man of each reason\'s band weighs his camp at that reason\'s pull (' + seen.join('; ') + ')', !bad.length, bad.join('; '));
}

/* C3 EVERY REASON DOES WHAT IT SAYS */
{
  const bands = { loot: 'brigands', food: 'coyotes', prey: 'wolves', threat: 'bison', paid: 'hired', one_man: 'takers' };
  const share = (f, pull, n) => {
    F.setPull(pull); let on = 0, all = 0;
    for (let i = 0; i < (n || N); i++) {
      ctx.setSeed(7000 + i);
      F.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, raid: false, party: { count: 9, faction: f, days: 20 } });
      let g = 0; while (!F.S.over && g < 30000) { const u = F.current(); if (!u) break; F.aiStep(u); g++; }
      const by = {}; F.S.units.forEach(u => { by[u.id] = u; });
      F.S.log.forEach(e => { if (e.t === 'attack' && by[e.id] && by[e.id].side === 'them' && by[e.to] && by[e.to].side === 'you') { all++; if (by[e.to].staff) on++; } });
    }
    F.setPull(null); return all ? on / all : 0;
  };
  const res = {}, bad = [];
  /* COMBAT ELEVEN 12/6: a reason that reads the wrong way on N fights is played again on three times as many and judged on those (rule
     517's armour order moved every die: loot read 12.2 -> 12.0% on 16 fights and 12.8 -> 13.4% on 48; the rule is the same, sixteen
     fights cannot tell a half point) */
  const wrong = (pull, a, b) => (pull > 1 && !(b > a)) || (pull < 1 && !(b < a || (a === 0 && b === 0)));
  Object.keys(bands).forEach(k => {
    const f = bands[k], pull = P.reasons[k].pull; let a = share(f, 1), b = share(f, null), n = N;
    if (wrong(pull, a, b) && N < 48) { n = N * 3; a = share(f, 1, n); b = share(f, null, n); }
    res[k] = { f, a, b, pull, n };
    if (pull > 1 && !(b > a)) bad.push(k + ' (' + f + ') ' + (100 * a).toFixed(1) + '% -> ' + (100 * b).toFixed(1) + '%, should go up');
    if (pull < 1 && !(b < a || (a === 0 && b === 0))) bad.push(k + ' (' + f + ') ' + (100 * a).toFixed(1) + '% -> ' + (100 * b).toFixed(1) + '%, should go down');
    if (pull === 1 && Math.abs(a - b) > 1e-12) bad.push(k + ' (' + f + ') moved at pull 1');
  });
  ok('C3 EVERY REASON DOES WHAT IT SAYS: their blows on his camp, every pull at 1 -> the file\'s (' + N + ' fights each): ' + Object.keys(res).map(k => k + ' ' + res[k].f + ' ' + (100 * res[k].a).toFixed(1) + ' -> ' + (100 * res[k].b).toFixed(1) + '%' + (res[k].n !== N ? ' (' + res[k].n + ' fights)' : '')).join(', '),
    !bad.length, bad.join('; '));
}

/* C4 THE RAID FROM BEHIND */
{
  const raids = f => { let n = 0; for (let i = 0; i < 6; i++) { ctx.setSeed(400 + i); F.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, raid: true, party: { count: 9, faction: f, days: 20 } }); if (F.S.raid && F.S.raid.men.length) n++; } return n; };
  const loot = { brigands: raids('brigands'), kids: raids('kids') }, never = { house: raids('house'), flock: raids('flock') };
  ok('C4 THE RAID FROM BEHIND is the loot bands\': asked 6 times, brigands ' + loot.brigands + ', kids ' + loot.kids + ' came round to his back edge; the House ' + never.house + ', the flock ' + never.flock + ' (raid.reasons ' + RD.reasons.join(', ') + ')',
    loot.brigands > 0 && loot.kids > 0 && never.house === 0 && never.flock === 0, JSON.stringify({ loot, never }));
}

console.log('\nEVERY BAND A REASON FOR THE CAMP: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (PLANTED: C1 and C4 must be red: ' + (red.indexOf('C1') >= 0 && red.indexOf('C4') >= 0 ? 'they are' : 'THEY ARE NOT') + ')' : ''));
process.exit(PLANT ? (red.indexOf('C1') >= 0 && red.indexOf('C4') >= 0 ? 1 : 2) : (fail ? 1 : 0));
