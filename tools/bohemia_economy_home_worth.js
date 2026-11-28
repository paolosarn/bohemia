#!/usr/bin/env node
// ECONOMY FIVE [his place's earned buildings], 11/28/26, VAMILY rule 497. records/BOHEMIA_ECONOMY_FIVE_HIS_PLACE_EARNED_11_28_26.md.
//   node tools/bohemia_economy_home_worth.js           every build at his place: basic or earned, what earns it, what it costs and gives
//                                                     a day in the one table's units, its payback, live (home_base.json) and earned
//                                                     (home_worth.json) side by side
//   node tools/bohemia_economy_home_worth.js --json   the same rows as JSON (the gate reads them)
// Prices are the one table's (stall_prices.json goods); nothing here types a price. HOME BASE 6 owns the locks and reads home_worth.json.
'use strict';
const fs = require('fs'), path = require('path');
const BB = path.join(__dirname, '..', 'records/target/bb');
const J = f => JSON.parse(fs.readFileSync(path.join(BB, f), 'utf8'));

function rows() {
  const H = J('home_base.json'), W = J('home_worth.json'), S = J('stall_prices.json').goods, E = W.earned.value;
  const rpb = W.prices.value.rounds_per_battery, price = { food: S.food.buy.value, tape: S.tape.buy.value, batteries: W.prices.value.battery, rounds: 1 / rpb };
  const aa = o => Object.keys(o || {}).reduce((t, k) => t + (price[k] != null ? price[k] * o[k] : 0), 0);
  const battery = 1;   /* engine/bohemia_lotbuild.js COST: one battery and one day a build */
  const live = Object.assign({}, H.builds, { yard: H.places.yard, forge: H.places.forge, lookout: H.places.lookout });
  const out = [];
  Object.keys(live).filter(k => k[0] !== '_' && k !== 'families' && live[k] && live[k].cost).forEach(k => {
    const L = live[k], e = E[k] || null, basic = W.basic.value.indexOf(k) >= 0;
    /* the solar's own battery a day is lotbuild's (POWER), on top of its worked one */
    const lg = aa(L.gives) + (k === 'solar' ? 1 : 0), lw = lg + aa(L.worked), lnet = L.takes ? aa(L.makes) - aa(L.takes) : null;
    const lc = battery + aa(L.cost);
    const r = { id: k, basic, live: { cost: lc, gives: lg, worked: lw, press: lnet, payback: lw > 0 ? Math.round(lc / lw * 10) / 10 : null } };
    if (e) {
      const eg = aa(e.gives) + (k === 'solar' ? 0 : 0), ew = eg + aa(e.worked), enet = e.takes ? aa(e.makes) - aa(e.takes) : null, ec = battery + aa(e.cost);
      const kin = e.kin ? live[e.kin] : null, kinW = kin ? aa(kin.gives) + aa(kin.worked) : null;
      r.earned = { by: e.by, from: e.from || null, needs: e.needs || null, and: e.and || null, cost: ec, gives: eg, worked: ew, press: enet, kin: e.kin || null, kinWorked: kinW,
        payback: ew > 0 ? Math.round(ec / ew * 10) / 10 : null, say: e.say };
    }
    out.push(r);
  });
  return { price, rows: out };
}

if (require.main === module) {
  const R = rows();
  if (process.argv.includes('--json')) { console.log(JSON.stringify(R, null, 1)); process.exit(0); }
  console.log('prices (the one table): food ' + R.price.food + ', tape ' + R.price.tape + ', a battery 1, a round ' + R.price.rounds.toFixed(3) + '; every build also costs 1 battery and a day (lotbuild)');
  console.log('build    kind     earned by                         live cost/worked a day/payback     earned cost/worked/payback   a press');
  R.rows.forEach(r => {
    const L = r.live, E = r.earned;
    console.log(r.id.padEnd(9) + (r.basic ? 'basic' : 'earned').padEnd(9) + (E ? (E.by + ': ' + (E.from || JSON.stringify(E.needs)) + (E.and ? ' + ' + E.and.person : '')).slice(0, 32) : '').padEnd(34) +
      (L.cost + ' / ' + L.worked + ' / ' + (L.payback != null ? L.payback + ' d' : '-')).padEnd(31) + (E ? (E.cost + ' / ' + E.worked + ' / ' + (E.payback != null ? E.payback + ' d' : '-')) : '').padEnd(29) +
      (L.press != null ? 'live ' + L.press.toFixed(2) : '') + (E && E.press != null ? ', earned +' + E.press.toFixed(2) : ''));
  });
}
module.exports = { rows };
