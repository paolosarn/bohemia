#!/usr/bin/env node
/* THE EARNINGS CURVE (CLINIC ONE, 12/6/26; VAMILY rule 557(b), Paolo 12/6: 'getting a successful surgery done is gonna be like some end
   game cost, like thousands of batteries most likely... but right off the bat, you're allowing me to spend 140'). RESEARCH INSTRUMENT,
   NOT A GATE. It answers the rule's question in our own numbers: what a company earns by day 12, 50 and 100.
   THE MODEL (every input is the game's own file; the few behaviours it assumes are named in PLAY below and in the record):
     PAY       the engine's own sum, engine/bohemia_job_pay.js: sized() (the fight part paid for the men his company is dealt) then
               offer() (x the shelves, x clout from renown.json pay_mult, held at job_pay.json most), on a real job of the board at
               the 75th percentile of its skull tier (he picks the better jobs: Battle Brothers' player reads the board for the best)
     SKULLS    the tier his name opens: one skull under 500 followers, two to 1,400, three from there (Battle Brothers gates the hard
               contracts by renown; renown.json bands GOOD FOR IT 500 and PEOPLE ASK FOR YOU 1,400)
     FOLLOWERS renown.json gains: a job done 50 + 15 a skull past the first; a won fight by its size (won_fight, 10 to 40, the model
               takes 15 early to 35 late); the day's -3 only past the first rank (fade_from_rank)
     BILL      nightly_bill.json 2 a man a night; the wage: backgrounds.json's median daily_wage at ten crowns a battery (catalogs),
               grown x1.1 a level (the battery table's own a_hired_mans_night sums); a fight's rounds (battery_table sums
               a_fight_of_rounds, scaled by his gunmen); a fight's wear (repairs and medicine) a share of the pay (PLAY.wear)
     LOOT      what a fight's spoils sell for, a share of the job's pay (PLAY.loot)
   CALIBRATED on the one measurement we have of a real company: his own screenshot, day 12, 564 batteries and 514 followers
   (records/paolo_screens/BOHEMIA_PAOLO_IMPLANTS_TOO_CHEAP_MENU_SUCKS_12_6_26.png). The job cadence is the one free number: it is set so
   day 12 lands on his followers, then the cash is read off and compared with his 564.
     node tools/bohemia_clinic_one_the_earnings_curve.js [--json]
   Record: records/BOHEMIA_CLINIC_ONE_AN_IMPLANT_IS_AN_ENDGAME_PRICE_12_6_26.md */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), J = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb', f), 'utf8'));
const JP = require(path.join(ROOT, 'engine/bohemia_job_pay.js')), JPD = J('job_pay.json'); JP.set(JPD);
const REN = J('renown.json'), BILL = J('nightly_bill.json'), BT = J('battery_table.json'), BG = J('backgrounds.json').rows;

/* the behaviours the files do not hold, said plainly (the record s3 names each) */
const PLAY = {
  start_purse: 150,            /* the middle of the starts (battery_table sums start_purse_least 45, start_purse_most 320) */
  start_men: 3,                /* Battle Brothers' three after the origin; ours the same */
  roster: [[1, 3], [8, 5], [12, 6], [20, 9], [30, 12], [50, 13]],   /* men by day: the hire cap he climbs to (party_math max 13) */
  days_a_job: 1.9,             /* THE FREE NUMBER: one job finished every this many days (calibrated: day 12 lands on 514 followers) */
  fights_a_job: 1.6,           /* a killing job's fights (job_pay.json pays: 1 to 2.1, the tier rows the model reads) */
  road_fights_a_day: 0.25,     /* a fight on the road between jobs (the map's parties) */
  shelves: 1.1,                /* the shelves' mix: bare 0.75, thin 1, full 1.5 (battery_table ratios.shelves) */
  loot: 0.15,                  /* the spoils sold, of the job's pay */
  wear: 0.12,                  /* repairs and medicine, of the job's pay */
  level_every_days: 9          /* a man's level climbs about one every nine days (11 by day 100) */
};
const percentile = (s, q) => { const L = Object.keys(JPD.pays).filter(k => JPD.pays[k].skulls === s && JPD.pays[k].violent).map(k => ({ id: k, pay: JPD.pays[k].pay })).sort((a, b) => a.pay - b.pay); return L[Math.min(L.length - 1, Math.floor(q * L.length))]; };
const JOB = { 1: percentile(1, 0.75), 2: percentile(2, 0.75), 3: percentile(3, 0.75) };
const PM = REN.pay_mult.value, G = REN.gains.value, fade = REN.fade_from_rank.value, ranks = REN.bands.value.filter(b => b.at > 0).map(b => b.at).sort((a, b) => a - b);
const cpb = BT.catalogs.crowns_per_battery, night = BILL.per_man_per_night.value;
const wages = BG.map(r => +r.daily_wage || 0).filter(x => x > 0).sort((a, b) => a - b), midWage = wages[Math.floor(wages.length / 2)] / cpb;
const rounds = BT.sums.a_fight_of_rounds.is;

function men(day) { let m = PLAY.start_men; PLAY.roster.forEach(([d, n]) => { if (day >= d) m = n; }); return m; }
function clout(f) { return Math.min(PM.to, PM.from + (PM.to - PM.from) * Math.max(0, f) / PM.at); }
function skullsFor(f) { return f >= 1400 ? 3 : f >= 500 ? 2 : 1; }

function run() {
  let cash = PLAY.start_purse, fol = 0, earned = 0, spent = 0, nextJob = PLAY.days_a_job, out = [];
  for (let day = 1; day <= 100; day++) {
    const n = men(day), level = Math.min(11, 1 + Math.floor(day / PLAY.level_every_days));
    /* the night's bill: food and every hired man's wage (YOU draws none) */
    const bill = n * night + (n - 1) * Math.max(1, Math.round(midWage * Math.pow(1.1, level - 1)));
    cash -= bill; spent += bill;
    /* a fight on the road */
    const lateFight = 15 + Math.min(20, day / 5);
    fol += G.fight_won !== undefined ? PLAY.road_fights_a_day * lateFight : 0;
    const rcost = PLAY.road_fights_a_day * rounds * n / 12; cash -= rcost; spent += rcost;
    /* a job finished today */
    let pay = 0;
    if (day >= nextJob) {
      nextJob += PLAY.days_a_job;
      const s = skullsFor(fol), j = JOB[s], z = JP.sized(j.pay, j.id, Math.min(n * 1, 13), s);
      pay = JP.offer(z.pay, { mult: PLAY.shelves, renown: clout(fol), standing: 1 });
      const loot = Math.round(pay * PLAY.loot), wear = Math.round(pay * PLAY.wear), ammo = PLAY.fights_a_job * rounds * n / 12;
      cash += pay + loot - wear - ammo; earned += pay + loot; spent += wear + ammo;
      fol += G.civilian_contract_done + (G && REN.job_skulls ? REN.job_skulls.value * (s - 1) : 0) + PLAY.fights_a_job * lateFight;
    }
    if (fol > ranks[fade - 1]) fol += G.day;
    out.push({ day, men: n, level, followers: Math.round(fol), clout: +clout(fol).toFixed(2), skulls: skullsFor(fol), pay, bill, cash: Math.round(cash), earned: Math.round(earned), spent: Math.round(spent) });
  }
  return out;
}
const rows = run(), at = d => rows[d - 1];
const week = d => { const a = rows[Math.max(0, d - 8)], b = rows[d - 1]; return Math.round((b.cash - a.cash) / 7); };
const summary = [12, 25, 50, 75, 100].map(d => Object.assign({}, at(d), { net_a_day_this_week: week(d) }));
if (process.argv.includes('--json')) { console.log(JSON.stringify({ play: PLAY, jobs: JOB, summary }, null, 1)); process.exit(0); }
console.log('THE EARNINGS CURVE (a company that buys nothing but its men and its bill; every pay the engine\'s own sum)');
console.log('jobs read: ' + Object.keys(JOB).map(s => s + ' skull ' + JOB[s].id + ' ' + JOB[s].pay).join(', '));
console.log('day  men lvl followers clout skulls  job pay  bill   cash on hand  net a day');
summary.forEach(r => console.log(String(r.day).padStart(3) + String(r.men).padStart(5) + String(r.level).padStart(4) + String(r.followers).padStart(10) + String(r.clout).padStart(6) + String(r.skulls).padStart(7) + String(r.pay || '-').padStart(9) + String(r.bill).padStart(6) + String(r.cash).padStart(15) + String(r.net_a_day_this_week).padStart(11)));
console.log('his own day 12 (the screenshot): 564 batteries, 514 followers');
