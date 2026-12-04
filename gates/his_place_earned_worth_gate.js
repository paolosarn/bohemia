#!/usr/bin/env node
/* HIS PLACE, EARNED, PRICED (ECONOMY FIVE 11/28, VAMILY rule 497: 'I definitely don't want... all buildings unlocked at the very start';
   ECONOMY's half: what the earned buildings cost and give, in data). records/BOHEMIA_ECONOMY_FIVE_HIS_PLACE_EARNED_11_28_26.md.
   records/target/bb/home_worth.json, tools/bohemia_economy_home_worth.js.
   H1 the basics are rule 497(a)'s four (a garden, a wall, a water tank, a shed); every other build at his place is EARNED, by one of
      497(b)'s four (a boss, a material, a person, a job kind), with the line a face says (497(c), draft)
   H2 every price is the one table's (stall_prices.json goods), never typed in the file
   H3 an earned build gives at least its basic kin a day (the pump over the tank)
   H4 no earned build loses value a press (the live forge's 2 tape for 6 rounds loses one: the earned forge makes one)
   H5 an earned build that gives goods pays for itself inside payback.earned_days_max
   H6 a boss that earns a build is a boss on the ladder (boss_act_one.json)
   H7 WIRED BUILDS COST WHAT THEY ARE PRICED (ECONOMY SEVEN 12/4): every earned row the live builds already carry (HOME BASE 6's wiring)
      costs, gives and is worked for exactly this file's numbers; the count wired is said
   node gates/his_place_earned_worth_gate.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const T = require(path.join(ROOT, 'tools/bohemia_economy_home_worth.js'));
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const W = J('records/target/bb/home_worth.json'), E = W.earned.value, R = T.rows(), by = {}; R.rows.forEach(r => { by[r.id] = r; });
const KINDS = ['boss', 'material', 'person', 'job'];

const basics = W.basic.value.slice().sort().join(','), others = R.rows.filter(r => !r.basic).map(r => r.id);
const badE = others.filter(k => !E[k] || KINDS.indexOf(E[k].by) < 0 || !(E[k].from || E[k].needs) || (E[k].say || '').length < 20);
ok('H1 the basics are 497(a)\'s four (' + basics + '); the ' + others.length + ' others earned: ' + others.map(k => k + ' by ' + (E[k] ? E[k].by : '?')).join(', '),
  basics === 'garden,shed,tank,wall' && others.length >= 6 && badE.length === 0 && W.draft === true, badE.join(', '));
const typed = JSON.stringify(W.prices.value);
ok('H2 the prices are the one table\'s: food ' + R.price.food + ', tape ' + R.price.tape + ' (read from stall_prices.json; the file names where, never the number)', /stall_prices\.json/.test(typed) && !/"food":\s*\d/.test(typed) && !/"tape":\s*\d/.test(typed));
const kin = R.rows.filter(r => r.earned && r.earned.kin);
ok('H3 an earned build gives at least its basic kin a day: ' + kin.map(r => r.id + ' ' + r.earned.worked + ' >= ' + r.earned.kin + ' ' + r.earned.kinWorked).join(', '), kin.length > 0 && kin.every(r => r.earned.worked >= r.earned.kinWorked));
const press = R.rows.filter(r => r.earned && r.earned.press != null);
ok('H4 no earned build loses value a press: ' + press.map(r => r.id + ' live ' + r.live.press.toFixed(2) + ' -> earned +' + r.earned.press.toFixed(2)).join(', '), press.length > 0 && press.every(r => r.earned.press > 0));
const goods = R.rows.filter(r => r.earned && r.earned.worked > 0), mx = W.payback.value.earned_days_max;
ok('H5 an earned build that gives goods pays for itself inside ' + mx + ' days: ' + goods.map(r => r.id + ' ' + r.earned.payback + ' d').join(', '), goods.length > 0 && goods.every(r => r.earned.payback <= mx));
const ladder = J('records/target/bb/boss_act_one.json').bosses.map(b => b.n), bossBy = Object.keys(E).filter(k => E[k].by === 'boss');
ok('H6 a boss that earns a build is on the ladder: ' + bossBy.map(k => k + ' by ' + E[k].from).join(', '), bossBy.length > 0 && bossBy.every(k => ladder.indexOf(E[k].from) >= 0));
const H = J('records/target/bb/home_base.json'), live = Object.assign({}, H.builds, { yard: H.places.yard, forge: H.places.forge, lookout: H.places.lookout });
const wired = Object.keys(E).filter(k => live[k] && (live[k].earned_by || live[k].by || live[k].locked));
/* ECONOMY SEVEN 12/4 (ECONOMY FIVE's and SIX's NEXT: 'hold HOME BASE 6's live builds to home_worth.json when 497 is wired... then make H7 a
   check'): a build the live game already earns (earned_by, by or locked on its home_base.json row) costs, gives and is worked for exactly
   what this file prices it at, so the earned place and its price can never drift apart; the rows not wired yet are reported, not judged */
const same = (a, b) => JSON.stringify(a || {}) === JSON.stringify(b || {});
const drift = wired.filter(k => !(same(live[k].cost, E[k].cost) && same(live[k].gives, E[k].gives) && same(live[k].worked, E[k].worked)));
ok('H7 WIRED BUILDS COST WHAT THEY ARE PRICED (HOME BASE 6\'s wiring, rule 497(c)(e)): ' + wired.length + ' of ' + Object.keys(E).length + ' earned rows carried by the live builds' + (wired.length ? ' (' + wired.map(k => k + ' ' + JSON.stringify(live[k].cost) + ' -> ' + JSON.stringify(live[k].gives) + ' + ' + JSON.stringify(live[k].worked) + ' worked').join('; ') + ')' : '') + ', each the same as its row here',
   wired.length >= 1 && !drift.length, drift.map(k => k + ': live ' + JSON.stringify([live[k].cost, live[k].gives, live[k].worked]) + ' priced ' + JSON.stringify([E[k].cost, E[k].gives, E[k].worked])).join('; '));
console.log('\nHIS PLACE, EARNED, PRICED: ' + pass + ' ok, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
