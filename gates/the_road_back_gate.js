#!/usr/bin/env node
/* THE ROAD BACK (ECONOMY FIVE 11/30, VAMILY rule 500: 'it can be hard, but it doesn't have to be impossible where I have to keep
   re-rolling my saves'; the gate rule 500 owed: 'a fresh-start sim that loses its first fight and still reaches a won job without a
   reload'). records/BOHEMIA_ECONOMY_FIVE_ONE_MAN_IS_CHEAP_AND_THE_ROAD_BACK_11_30_26.md.
   THE SIM, the live fight (slices/BOHEMIA_FIGHT.html on AUTO, seeded, tools/bohemia_tuning_the_whole_grid.js) and the game's own rules:
     a fresh company (A NEW CREW, three men; THE LONE WOLF, one) on its BARE purse (origins.json door.batteries.bare)
     LOSES ITS FIRST FIGHT: a three-skull job sized to it by the map's party math, grown two men at a time until it loses
     the loss as the game rules it (__THE_WIPE_WAKES_IN_TOWN__): he wakes in the nearest town, the batteries are his, a man the
     fight killed is dead, a man left down is TAKEN (no bill, no fight) until the rescue (one star, sized to who he has) brings him home
     THE ROAD BACK, what a player does: hire the cheapest men at the post when he is short (engine/bohemia_goodbros.js, the post's
     cheapest roll at its middle), get his men back, take a one-skull killing job sized to his company (the map's party math); every
     night the bill (food a man, wages a hired man, nightly_bill.json, engine/bohemia_wages.js)
   R1 the test is real: every company lost its first fight
   R2 every seed reaches a WON, PAID job without a reload, inside six tries
   R3 no seed's batteries go under zero on the way (a bad loss costs money and men, never the road)
   R4 the slowest road back is inside ten map days
   node gates/the_road_back_gate.js [--n 16] [--json out.json] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const G = require(path.join(ROOT, 'tools/bohemia_tuning_the_whole_grid.js'));
const K = require(path.join(ROOT, 'tools/bohemia_bestiary_four_five_killers.js'));
const W = require(path.join(ROOT, 'engine/bohemia_wages.js')).BohemiaWages;
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const N = +arg('--n', 16), OUT = arg('--json', null);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const ORIG = J('records/target/bb/origins.json').origins, PER = J('records/target/bb/nightly_bill.json').per_man_per_night.value;
const PAYS = J('records/target/bb/job_pay.json').pays, ONE = Object.keys(PAYS).filter(id => PAYS[id].violent && PAYS[id].skulls === 1).map(id => PAYS[id].pay).sort((a, b) => a - b)[0];
/* the post's cheapest men: each candidate's hire range at its middle, in batteries (engine/bohemia_goodbros.js, crowns / 10) */
const GB = fs.readFileSync(path.join(ROOT, 'engine/bohemia_goodbros.js'), 'utf8');
const POST = [...GB.matchAll(/\{ id: '([a-z]+)', name: '[^']+', wage: (\d+), hireMin: (\d+), hireMax: (\d+)/g)].map(m => ({ id: m[1], wage: +m[2], price: Math.round((+m[3] + +m[4]) / 2 / 10) })).sort((a, b) => a.price - b.price);
const TRIES = 6, DAYS = 10, FACTION = 'brigands';

(async () => {
  const ctx = await G.engine(true, null), F = ctx.FIGHT;
  const fight = (men, party, skulls, seed) => {
    ctx.setSeed(seed);
    F.setup({ auto: true, formation: null, company: men, cap: 12, party: { faction: FACTION, count: party.count, days: party.days, difficulty: party.difficulty, over: party.over, skulls }, days: party.days });
    let g = 0; const idle = G.idleWatch(F);
    while (!F.S.over && g < 400000) { const u = F.current(); if (!u) break; F.aiStep(u); g++; if (idle()) break; }
    const S = F.S, you = S.units.filter(u => u.side === 'you'), dead = new Set(), down = new Set();
    S.log.forEach(e => { if (e.t === 'dead') dead.add(e.id); else if (e.t === 'down') down.add(e.id); });
    return { won: S.over && S.result === 'won', fates: you.map((u, i) => ({ i, dead: i > 0 && dead.has(u.id), down: down.has(u.id) || dead.has(u.id) })) };
  };
  const rows = [];
  for (const oid of ['newcrew', 'wolf']) {
    const O = ORIG.filter(o => o.id === oid)[0], start = G.companyOf(oid === 'wolf' ? 1 : 3, 'early'), bare = O.batteries.bare;
    for (let k = 0; k < N; k++) {
      const seed = 7300 + k * 17 + (oid === 'wolf' ? 5 : 0);
      let men = start.map(m => Object.assign({}, m)), bats = bare, day = 2, low = bats, log = [];
      /* THE FIRST FIGHT, LOST: a three-skull job sized to him, grown two at a time until he loses */
      let P = K.jobParty(K.strengthOf(men), 3, day), r = null, add = 0;
      for (; add <= 12; add += 2) { r = fight(men, Object.assign({}, P, { count: Math.min(13, P.count + add) }), 3, seed); if (!r.won) break; }
      const lostFirst = !r.won;
      let taken = [], hired = 0;
      if (lostFirst) { const keep = []; r.fates.forEach(f => { const m = men[f.i]; if (f.i === 0) keep.push(m); else if (f.dead) log.push('dead'); else if (f.down) taken.push(m); else keep.push(m); }); men = keep; }
      log.push('lost the first (' + Math.min(13, P.count + add) + ' of them), ' + taken.length + ' taken');
      const night = () => { bats -= PER * men.length + men.filter(m => m.hired).reduce((t, m) => t + Math.max(1, W.wage(m.background, 1)), 0); day++; low = Math.min(low, bats); };
      night();   /* dragged to the nearest town: a night passes */
      let won = false, tries = 0;
      while (!won && tries < TRIES && day <= 2 + DAYS) {
        tries++;
        /* fewer than three with him (his taken men are not with him) and able to pay for one and three nights: the post's cheapest.
           The Lone Wolf goes alone first (his origin is one man, his company may grow to origins.json roster_cap) and hires after two
           losses on the way back, as a player would */
        while ((oid !== 'wolf' || tries > 2) && men.length < 3) {
          const p = POST[0], hire = G.companyOf(4, 'early')[1 + (hired % 3)];
          if (bats < p.price + 3 * PER * (men.length + 1)) break;
          bats -= p.price; low = Math.min(low, bats); hired++; men.push(Object.assign({}, hire, { background: p.id, hired: true })); log.push('hired a ' + p.id + ' for ' + p.price);
        }
        const cs = K.strengthOf(men), J1 = K.jobParty(cs, 1, day);
        if (taken.length) {   /* the rescue: one star, sized to who he has now */
          const rr = fight(men, J1, 1, seed + 100 + tries);
          if (rr.won) { men = men.concat(taken); taken = []; log.push('got his men back'); }
          else { const keep = []; rr.fates.forEach(f => { const m = men[f.i]; if (f.i === 0 || (!f.dead && !f.down)) keep.push(m); else if (f.down && !f.dead) taken.push(m); }); men = keep; log.push('lost the rescue'); }
          night(); continue;
        }
        const rj = fight(men, J1, 1, seed + 200 + tries);
        if (rj.won) { won = true; bats += ONE; log.push('won a one-skull job (' + J1.count + ' of them), paid ' + ONE); }
        else { const keep = []; rj.fates.forEach(f => { const m = men[f.i]; if (f.i === 0 || (!f.dead && !f.down)) keep.push(m); else if (f.down && !f.dead) taken.push(m); }); men = keep; log.push('lost a one-skull job'); }
        night();
      }
      rows.push({ origin: oid, seed, lostFirst, won, tries, days: day - 2, low, bats, log });
    }
  }
  const by = o => rows.filter(r => r.origin === o);
  ['newcrew', 'wolf'].forEach(o => { const R = by(o); console.log('  ' + o + ': ' + R.map(r => (r.won ? 'W' : 'x') + r.tries + '/' + r.days + 'd/' + r.low).join(' ')); });
  ok('R1 the test is real: every company lost its first fight (' + rows.filter(r => r.lostFirst).length + ' of ' + rows.length + ')', rows.every(r => r.lostFirst));
  const nope = rows.filter(r => !r.won);
  ok('R2 every seed reaches a won, paid job without a reload, inside ' + TRIES + ' tries: ' + (rows.length - nope.length) + ' of ' + rows.length + '; tries ' + Math.min(...rows.map(r => r.tries)) + ' to ' + Math.max(...rows.map(r => r.tries)),
    nope.length === 0, nope.map(r => r.origin + ' ' + r.seed + ': ' + r.log.join('; ')).slice(0, 2).join(' | '));
  const neg = rows.filter(r => r.low < 0);
  ok('R3 no seed\'s batteries go under zero on the way: the lowest ' + Math.min(...rows.map(r => r.low)) + ' (A NEW CREW bare ' + ORIG.filter(o => o.id === 'newcrew')[0].batteries.bare + ', THE LONE WOLF bare ' + ORIG.filter(o => o.id === 'wolf')[0].batteries.bare + ')',
    neg.length === 0, neg.map(r => r.origin + ' ' + r.seed).join(', '));
  const slow = Math.max(...rows.map(r => r.days));
  ok('R4 the slowest road back is inside ' + DAYS + ' map days: ' + slow, slow <= DAYS);
  if (OUT) fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify({ n: N, one_skull_pay: ONE, post: POST.slice(0, 3), rows }, null, 1));
  console.log('\nTHE ROAD BACK: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
