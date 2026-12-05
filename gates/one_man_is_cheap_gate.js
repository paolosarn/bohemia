#!/usr/bin/env node
/* ONE MAN IS CHEAP (ECONOMY FIVE 11/30, VAMILY rule 499 note 2; Paolo 11/30, playing Battle Brothers: 'it's pretty chill. I don't really
   have to buy food or repair items... because I'm a one-man... all the battles I'm winning, that I'm just getting food'). Battle
   Brothers' upkeep is all per man: one man eats little, his wins cover him, the pressure grows with the crew.
   records/BOHEMIA_ECONOMY_FIVE_ONE_MAN_IS_CHEAP_AND_THE_ROAD_BACK_11_30_26.md.
   DATA legs:
     C1 the ground is billed by heads (engine/bohemia_towns.js rentOn, heads): 34 blocks of a fortress's ground bill one man 3, three
        men 9, a full company 34; the tiers' thirds kept; never under one block; with no heads set, the old bill (every caller agrees)
     C2 every night cost grows with the men: food a man (nightly_bill.json), wages a hired man (engine/bohemia_wages.js), the ground
        by heads; nothing at nightfall is a flat sum a lone man pays like twelve
     C3 a lone man's night (his food and the ground) against the cheapest killing job (job_pay.json): one win feeds him ten quiet
        nights, and five even after a long walk over a fortress's ground every night
     C4 the pressure grows with the crew: twelve men's night is ten times a lone man's and more
     C5 the city page carries the engine's rentOn line for line (the pasted copy cannot drift)
   PAGE legs (demo | alpha, phone_portrait | phone_landscape): the Lone Wolf at nightfall
     P1 one man who used 34 blocks of a fortress's ground is billed by his heads, and his second says the number
     P2 the same ground for a company of twelve bills all of it
     P3 no page error
   node gates/one_man_is_cheap_gate.js [data | demo | alpha] [phone_portrait | phone_landscape] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const MODE = process.argv[2] || 'data', SHAPE = process.argv[3] || 'phone_portrait';
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const done = () => { console.log('\nONE MAN IS CHEAP ' + MODE + (MODE === 'data' ? '' : ' ' + SHAPE) + ': ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const BILL = J('records/target/bb/nightly_bill.json'), FULL = BILL.rent_heads.value.full, PER = BILL.per_man_per_night.value;

if (MODE === 'data') {
  const T = require(path.join(ROOT, 'engine/bohemia_towns.js'));
  const seats = [{ faction: 'Mob', tier: 'fortress' }, { faction: 'Church', tier: 'town' }, { faction: 'Homeless', tier: 'camp' }];
  const at = (men, used) => { T.heads(men, FULL); const b = T.rentOn(used, seats); T.heads(0, 0); return b; };
  const U = { Mob: 34 }, one = at(1, U).total, three = at(3, U).total, full = at(12, U).total, none = T.rentOn(U, seats).total;
  const mix = at(1, { Mob: 12, Church: 12, Homeless: 12 }), mixFull = at(12, { Mob: 12, Church: 12, Homeless: 12 });
  ok('C1 34 blocks of a fortress\'s ground: one man ' + one + ', three ' + three + ', twelve ' + full + ' (no heads set: ' + none + '); a mixed walk, one man ' + mix.total + ' (' + mix.rows.map(r => r.faction + ' ' + r.billed).join(', ') + '), twelve ' + mixFull.total,
    one === Math.ceil(34 / FULL) && three === Math.ceil(34 * 3 / FULL) && full === 34 && none === 34 && mix.rows.every(r => r.billed >= 1) && mixFull.total === 12 + 8 + 4);
  const W = require(path.join(ROOT, 'engine/bohemia_wages.js')).BohemiaWages;
  const night = (men, hired, lvl, used) => men * PER + Array.from({ length: hired }, () => W.wage(null, lvl)).reduce((a, b) => a + b, 0) + at(men, used).total;
  const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
  const nf = src.slice(src.indexOf('function onNightfall(){'), src.indexOf('function onNightfall(){') + 9000);
  const calls = ['crewBillNight()', 'nightPower()', 'blockRent()', 'loanNight()'].filter(c => nf.indexOf(c) >= 0);
  ok('C2 every night cost grows with the men: food ' + PER + ' a man, wages a hired man, the ground by heads (1 man ' + night(1, 0, 1, U) + ', 3 men ' + night(3, 0, 1, U) + ', 12 men ' + night(12, 9, 4, U) + ' on the same 34 blocks); nightfall\'s charges: ' + calls.join(', ') + ' (the lights and a loan are his own, never at the start)',
    night(1, 0, 1, U) < night(3, 0, 1, U) && night(3, 0, 1, U) < night(12, 9, 4, U) && /BohemiaTowns\.heads\(crewCount\(\), BILL\.rent_full\)/.test(src));
  const P = J('records/target/bb/job_pay.json').pays, cheap = Object.keys(P).filter(id => P[id].violent && P[id].skulls === 1).map(id => P[id].pay).sort((a, b) => a - b)[0];
  const lone = night(1, 0, 1, U), quiet = night(1, 0, 1, { Mob: 1 });
  const ones = Object.keys(P).filter(id => P[id].violent && P[id].skulls === 1).map(id => P[id].pay).sort((a, b) => a - b), med = ones[Math.floor(ones.length / 2)];
  ok('C3 a lone man\'s night: ' + quiet + ' on a quiet walk, ' + lone + ' after a long walk over a fortress\'s ground; the cheapest one-skull killing job (' + cheap + ') feeds him ' + Math.floor(cheap / quiet) + ' and ' + Math.floor(cheap / lone) + ' nights, the median (' + med + ') ' + Math.floor(med / quiet) + ' and ' + Math.floor(med / lone),
    cheap / quiet >= 10 && cheap / lone >= 5);
  const twelve = night(12, 9, 4, U);
  ok('C4 the pressure grows with the crew: twelve men (nine hired at level 4) ' + twelve + ' a night, ' + (twelve / lone).toFixed(1) + ' times a lone man\'s', twelve >= 10 * lone);
  const body = s => s.slice(s.indexOf('THE GROUND IS BILLED BY HEADS'), s.indexOf('function rentAhead', s.indexOf('THE GROUND IS BILLED BY HEADS')));
  /* THE CITY CARRIES IT BY ITS FILE OR BY A COPY LINE FOR LINE (PLUMBER NINE D 12/5, rule 495(a)): the city world loads
     engine/bohemia_towns.js by its tag since this round; a check that compared only a pasted copy went red with the game the
     same. Asked once, by gates/bohemia_on_the_page.js: on the page exactly once, and a paste must match the engine. */
  const townsEng = fs.readFileSync(path.join(ROOT, 'engine/bohemia_towns.js'), 'utf8');
  const townsOn = require('./bohemia_on_the_page.js').onPage(src, 'engine/bohemia_towns.js');
  ok('C5 the city page carries the engine\'s rentOn line for line (' + townsOn.how + ')', body(townsEng).length > 500 && townsOn.ok
    && (townsOn.how === 'its file' || body(src) === body(townsEng)));
  done();
}

const Dr = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const TT = MODE + ' ' + SHAPE;
(async () => {
  const d = await Dr.open({ profile: SHAPE, alpha: MODE === 'alpha', fog: false, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'wolf'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, P = d.page, errs = []; P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && typeof blockRent === 'function' && window.BohemiaTowns && BohemiaTowns.heads && typeof crewCount === 'function', null, { timeout: 300000 }); await P.waitForTimeout(3000);
    const a = await fr.evaluate(() => {
      const fort = turfSeats().filter(s => s.tier === 'fortress')[0];
      const bill = () => { loopSettleBats(Math.max(loopBats(), 500), 'the gate'); TURF_USED = {}; TURF_USED[fort.faction] = 34; blockRent(); const r = (RENT_TONIGHT || [])[0] || {}; return { billed: r.billed | 0, paid: r.paid | 0 }; };
      const one = bill(), men1 = crewCount(), origin = LOOP.start.origin;
      const keep = localStorage.getItem('bohemia.hired.v1');
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(Array.from({ length: 11 }, (_, i) => ({ name: 'Gate Hire ' + (i + 1), level: 1 }))));
      const men12 = crewCount(), twelve = bill();
      if (keep == null) localStorage.removeItem('bohemia.hired.v1'); else localStorage.setItem('bohemia.hired.v1', keep);
      return { origin, fort: fort.faction, men1, one, men12, twelve, full: BILL.rent_full };
    });
    ok('P1 ' + TT + ': the ' + a.origin + ' (' + a.men1 + ' man) used 34 blocks of ' + a.fort + '\'s ground (a fortress): billed ' + a.one.billed + ', paid ' + a.one.paid, a.origin === 'wolf' && a.men1 === 1 && a.one.billed === Math.ceil(34 / a.full) && a.one.paid === a.one.billed);
    ok('P2 ' + TT + ': the same ground for ' + a.men12 + ' men bills ' + a.twelve.billed, a.men12 === 12 && a.twelve.billed === 34);
  } catch (e) { ok('the walk ran', false, String(e && e.message || e).slice(0, 200)); }
  const e2 = errs.filter(e => !/ResizeObserver|favicon/.test(e));
  ok('P3 ' + TT + ': no page error', e2.length === 0, e2.slice(0, 2).join(' | '));
  await d.close().catch(() => {});
  done();
})();
