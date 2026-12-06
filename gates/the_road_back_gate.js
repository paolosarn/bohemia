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
   THE ROAD BACK FROM A LOST CARD (BESTIARY 8 12/4, ask row 864, EYES 4: 'after one lost road card the five-man company is ONE man for
   a month and loses 4 fights in a row'; records/BOHEMIA_BESTIARY_EIGHT_THE_ROAD_BACK_12_4_26.md). The map's own party math, read out of
   slices/BOHEMIA_CITY_WORLD.html with engine/bohemia_band_stands.js (tools/bohemia_bestiary_seven_bench.js mapAt: no copy of it here),
   on five killers of level 8 in late kit on day 40 (records/eyes_every_door_12_01/crew5_L8_late.json, EYES' own company):
   M1 one budget a band: the road's crew that comes for them, out from a town 0 to 30 blocks, never grows in men AND in kit at once
      (its men grow, its dress falls), never under the calendar's dress
   M2 the floor's men are the floor's kinds: the one man the wipe leaves him meets one-skull jobs he wins at his full blood, at least
      LONE_WIN in 100 (the live fight on AUTO)
   M3 the crew that took his men is who he goes back for: a band told exactly (party.told, rule 554, BESTIARY ELEVEN 12/6, which folded
      BESTIARY 8's party.who) is never rolled into another faction or into animals by the road (and told nothing the roll does move,
      among people only: the test is real)
   M4 the road back from a lost card: the card's crew (30 blocks out) grown until the five lose, the men it leaves down taken, the purse
      the demo shows on day 40; then the rescue (one star, sized to who he has, the takers'), two ways: ALONE (rested to his full blood,
      straight back, what a stranger does) and with the post's cheapest men when he is short: every seed has his men back inside six tries
      and ten map days, his batteries never under zero (the sim fights at full blood: the hours to rest are the walk's, the record s5)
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
  /* ===== THE ROAD BACK FROM A LOST CARD (BESTIARY 8, ask row 864) ===== */
  const BENCH = require(path.join(ROOT, 'tools/bohemia_bestiary_seven_bench.js'));
  const FIVE = J('records/eyes_every_door_12_01/crew5_L8_late.json'), DAY40 = 40, PURSE40 = 290, LONE_WIN = 70;
  const mapOf = (men, dist) => { const cs = BENCH.companyStrength(men); return BENCH.mapAt(cs, men.length, DAY40, 0, dist); };
  const roadAt = (men, dist) => mapOf(men, dist).ask('roaming', { comes: true, key: 'road:gate', x: 0, y: 0 });
  const jobFor = (men, skulls) => mapOf(men, 0).ask('job', { skulls });
  const bands = [0, 10, 20, 30].map(dd => roadAt(FIVE, dd)), J1five = jobFor(FIVE, 1);
  const grows = bands.every((b, i) => i === 0 || (b.count >= bands[i - 1].count && b.days <= bands[i - 1].days));
  const both = bands.filter((b, i) => i > 0 && b.count > bands[0].count && b.days >= bands[0].days);
  ok('M1 one budget a band: the crew that comes for five killers 0 / 10 / 20 / 30 blocks out is ' + bands.map(b => b.count + ' dressed d' + b.days).join(' / ') + ' (their one-skull job dressed d' + J1five.days + '); never more men in the same kit',
    grows && !both.length && bands.every(b => b.days >= DAY40) && bands[3].days < bands[0].days, JSON.stringify(bands.map(b => [b.count, b.days])));
  const lone = [FIVE[0]], J1lone = jobFor(lone, 1);
  let lw = 0; for (let k = 0; k < N; k++) { const r = fight(lone.map(m => Object.assign({}, m)), J1lone, 1, 8600 + k); if (r.won) lw++; }
  const loneIn = Math.round(100 * lw / N);
  ok('M2 the floor\'s men are the floor\'s kinds: the one man left wins his one-skull job (' + J1lone.count + ' dressed d' + J1lone.days + ') ' + loneIn + ' in 100 at his full blood (at least ' + LONE_WIN + ')', loneIn >= LONE_WIN);
  /* M3: the road's roll on the open desert after his first fights, with and without the takers named */
  const rolled = (who) => { const seen = {}; for (let k = 0; k < N; k++) { ctx.setSeed(8800 + k);
      F.setup({ auto: true, formation: null, company: lone.map(m => Object.assign({}, m)), cap: 12, met: 6, roadDistrict: 'desert', days: DAY40,
        party: Object.assign({ faction: FACTION, count: 3, days: DAY40, difficulty: 0, skulls: 1 }, who ? { told: who } : {}) });   /* rule 554 (BESTIARY ELEVEN 12/6): the takers are told exactly (party.told, which folded party.who) */
      seen[F.S.roadFaction || FACTION] = 1; } return Object.keys(seen); };
  const kept = rolled(FACTION), free = rolled(null), PEOPLE = ['brigands', 'kids', 'heavies', 'house', 'watch', 'keepers', 'water', 'flock', 'hired', 'takers', 'casino'];
  ok('M3 the crew that took his men is who he goes back for: named, the road keeps them ' + kept.join(',') + '; unnamed it rolls ' + free.join(','),
    kept.length === 1 && kept[0] === FACTION && free.some(f => f !== FACTION) && free.every(f => PEOPLE.indexOf(f) >= 0));
  /* M4: the road back from a lost card */
  const card = roadAt(FIVE, 30), back = [];
  for (const way of ['alone', 'hires']) for (let k = 0; k < N; k++) {
    const seed = 8900 + k * 13; let men = FIVE.map(m => Object.assign({}, m)), bats = PURSE40, low = bats, day = 0, log = [], r = null, add = 0;
    for (; add <= 14; add += 2) { r = fight(men, Object.assign({}, card, { count: Math.min(21, card.count + add) }), 1, seed); if (!r.won) break; }
    let taken = []; const lost = !r.won;
    if (lost) { const keep = []; r.fates.forEach(f => { const m = men[f.i]; if (f.i === 0) keep.push(m); else if (f.dead) log.push('dead'); else if (f.down) taken.push(m); else keep.push(m); }); men = keep; }
    log.push('lost the card (' + Math.min(21, card.count + add) + ' dressed d' + card.days + '), ' + taken.length + ' taken');
    const night = () => { bats -= PER * men.length + men.filter(m => m.hired).reduce((t, m) => t + Math.max(1, W.wage(m.background, 1)), 0); day++; low = Math.min(low, bats); };
    night();
    let tries = 0, hired = 0;
    while (taken.length && tries < TRIES && day <= DAYS) {
      tries++;
      while (way === 'hires' && men.length < 3) { const p = POST[0], hire = G.companyOf(4, 'early')[1 + (hired % 3)]; if (bats < p.price + 3 * PER * (men.length + 1)) break;
        bats -= p.price; low = Math.min(low, bats); hired++; men.push(Object.assign({}, hire, { background: p.id, hired: true })); log.push('hired a ' + p.id + ' for ' + p.price); }
      const rr = fight(men, jobFor(men, 1), 1, seed + 100 + tries);
      if (rr.won) { men = men.concat(taken); taken = []; log.push('got his men back (try ' + tries + ')'); }
      else { const keep = []; rr.fates.forEach(f => { const m = men[f.i]; if (f.i === 0 || (!f.dead && !f.down)) keep.push(m); else if (f.down && !f.dead) taken.push(m); }); men = keep; log.push('lost the rescue'); }
      night();
    }
    back.push({ way, seed, lost, home: lost && !taken.length, tries, days: day, low, log });
  }
  ['alone', 'hires'].forEach(w => console.log('  a lost card, ' + w + ': ' + back.filter(b => b.way === w).map(b => (b.home ? 'H' : b.lost ? 'x' : '-') + b.tries + '/' + b.days + 'd/' + b.low).join(' ')));
  const notHome = back.filter(b => b.lost && !b.home), lostN = back.filter(b => b.lost).length, slowOf = w => Math.max(0, ...back.filter(b => b.way === w).map(b => b.days));
  ok('M4 the road back from a lost card, alone (rested, straight back) and with the post\'s cheapest men: ' + lostN + ' of ' + (2 * N) + ' lost the card, ' + (lostN - notHome.length) + ' had their men back inside ' + TRIES + ' tries and ' + DAYS + ' days (the slowest alone ' + slowOf('alone') + ', hiring ' + slowOf('hires') + '), the lowest purse ' + Math.min(...back.map(b => b.low)),
    lostN === 2 * N && notHome.length === 0 && back.every(b => b.low >= 0), notHome.map(b => b.way + ' ' + b.seed + ': ' + b.log.join('; ')).slice(0, 2).join(' | '));
  if (OUT) fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify({ n: N, one_skull_pay: ONE, post: POST.slice(0, 3), rows, lostCard: { card, lone: J1lone, loneIn, bands, back } }, null, 1));
  console.log('\nTHE ROAD BACK: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
