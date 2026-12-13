#!/usr/bin/env node
/* ============================================================================================================================
   THE MONEY CURVE, READ OFF THE LIVE BOARD (ENDGAME ONE, 12/13/26; VAMILY ask row 1128, rules 459, 612, 493).
   PAOLO 12/13: 'It's day 52, and I have 10 certified killers, and I have 40K batteries. I've run out of things to do.'

   WHAT IT ANSWERS: how many batteries a CAREFUL company holds at day 30, 52 and 100 (one that pays its night and buys nothing else),
   where they come from, and where they go, with every pay the LIVE GAME's own number: the demo is booted on a phone, the company is
   put at each checkpoint's size, level and name (the curve below), and every place's board is read through the map's own deal
   (BohemiaBoardShelf.pick) and paid through the map's own sum (loopJobPay, the number the purse credits). Between checkpoints the
   numbers are read straight across. What the board does not hold is said in CAREFUL below and in the record.

   THE CAREFUL COMPANY (the behaviours the files do not hold; the record s2 names each):
     men and level by day      CLINIC ONE's earnings curve (tools/bohemia_clinic_one_the_earnings_curve.js, calibrated on his day 12:
                               564 batteries, 514 followers), the level one every nine days; at day 52 ten to twelve killers at 7 to 9,
                               his 'ten certified killers'
     followers by day          the same tool's (day 12 488, 25 1,162, 50 2,695, 75 4,408, 100 6,254)
     a job every 1.9 days      the same tool's one calibrated number; he picks the better work: the 75th percentile of what the
                               boards pay a company like his that day
     a boss every 8 days       from day 20, the bosses in their ladder order; each pays his hoard (boss_act_one.json lair.haul)
     the spoils sold           Battle Brothers' own loot at ten to one: what a won fight's dropped kit sells for at the stall
                               (CAREFUL.loot_per_enemy, a raider's dropped piece at half its worth), 1.6 fights a job
     the night                 nightly_bill.json food a man plus every hired man's wage (the map's own billWages at his levels)
   USE:  node tools/bohemia_endgame_one_the_money_curve.js [--json] [--days 12,30,52,100]
   The gate THE LATE GAME IS WORTH IT (gates/the_late_game_is_worth_it_gate.js) calls run() and holds day 52 inside the band.
   ============================================================================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb', f), 'utf8'));

const CAREFUL = {
  start_purse: 150,
  roster: [[1, 3], [8, 5], [12, 6], [20, 9], [30, 11], [52, 12], [100, 13]],
  level_every_days: 9,
  followers: [[1, 0], [12, 488], [25, 1162], [50, 2695], [75, 4408], [100, 6254]],
  days_a_job: 1.9,
  pick_pct: 0.75,
  fights_a_job: 1.6,
  boss_from_day: 20, boss_every_days: 8,
  loot_per_enemy: 9,          /* batteries: one dropped piece of a raider's kit (a hatchet 90 to a gambeson 150 crowns) sold at half, ten to one */
  enemies_a_fight: [[1, 3], [12, 5], [30, 8], [52, 10], [100, 12]]
};
const lerp = (pts, d) => { let a = pts[0], b = pts[pts.length - 1]; if (d <= a[0]) return a[1]; if (d >= b[0]) return b[1];
  for (let i = 0; i < pts.length - 1; i++) if (d >= pts[i][0] && d <= pts[i + 1][0]) { a = pts[i]; b = pts[i + 1]; break; }
  return a[1] + (b[1] - a[1]) * (d - a[0]) / Math.max(1, b[0] - a[0]); };
const menAt = d => Math.round(lerp(CAREFUL.roster, d)), levelAt = d => Math.min(11, 1 + Math.floor(d / CAREFUL.level_every_days)), followersAt = d => Math.round(lerp(CAREFUL.followers, d));
const BGS = ['sellsword', 'retired_soldier', 'hedge_knight', 'wildman', 'militia', 'hunter', 'gladiator', 'butcher', 'swordmaster', 'mason', 'brawler', 'bowyer'];

async function readDays(days, opts) {
  opts = opts || {};
  const d = await drive.open({ profile: opts.profile || 'phone_portrait', fog: false, engage: false, keepCards: true });
  const fr = d.fr, out = { days: {}, errs: [] };
  d.page.on('pageerror', e => out.errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready()
      && window.BohemiaJobDanger && BohemiaJobDanger.ready() && window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown, null, { timeout: 180000 });
    await d.page.waitForTimeout(1500);
    for (const day of days) {
      const men = menAt(day), lv = levelAt(day), fol = followersAt(day);
      const H = []; for (let i = 0; i < Math.max(0, men - 3); i++) H.push({ name: 'CAREFUL ' + (i + 1), background: BGS[i % BGS.length], level: lv });
      await fr.evaluate(([H, day, lv, fol]) => {
        localStorage.setItem('bohemia.hired.v1', JSON.stringify(H));
        try { (LOOP.start.company || []).forEach(m => { m.level = lv; }); } catch (e) {}
        DAY.day = day;
        try { const s = BohemiaRenown.score(); if (fol - s) BohemiaRenown.add(fol - s, 'ENDGAME ONE: the careful company', 'endgame-one-curve-' + day + '-' + Math.random()); } catch (e) {}
      }, [H, day, lv, fol]);
      /* THE DANGER READS FIRST: a job's pay waits on the map's danger read (planned in a budget, slices/bohemia_job_danger.js); a read not
         in yet is the old sum, so the board is read only once every job on it has its read (measured: about 10 seconds at day 52) */
      let waited = 0;
      for (let t = 0; t < 24; t++) {
        const r = await fr.evaluate((day) => { const P = BohemiaBoardShelf.mapPlaces(day) || []; let n = 0, ok = 0;
          P.forEach(p => { (BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, day, { traits: p.traits || [], held: [], places: P }) || []).forEach(o => { n++; if (BohemiaJobDanger.pay(o, p.name)) ok++; }); });
          return { n, ok }; }, day);
        if (r.ok >= r.n) break; await d.page.waitForTimeout(2500); waited += 2.5;
      }
      out.days[day] = await fr.evaluate(([H, day, lv, fol]) => {
        const P = BohemiaBoardShelf.mapPlaces(day) || [], jobs = [];
        P.forEach(p => { let L = []; try { L = BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, day, { traits: p.traits || [], held: [], places: P }) || []; } catch (e) {}
          L.forEach(o => { let paid = 0, z = null; try { paid = loopJobPay(o.pay | 0, p.name, null, o) | 0; } catch (e) {} try { z = BohemiaJobDanger.pay(o, p.name); } catch (e) {}
            jobs.push({ place: p.name, tier: p.tier, id: o.id, skulls: o.skulls | 0, paid, read: !!z, worth: z ? z.worth : null, base: z ? z.pay : null, time: z ? z.time : null, fight: z ? z.fight : null, company: z ? z.company : null }); }); });
        let night = 0, wages = 0; try { wages = billWages(); night = wages + Math.round(crewCount() * ((typeof BILL !== 'undefined' && BILL.per_man) || 2)); } catch (e) {}
        let start = null; try { start = { mult: LOOP.start.mult, pay: LOOP.start.pay, origin: LOOP.start.origin }; } catch (e) {}
        return { day, start, unread: jobs.filter(j => !j.read).length, men: crewCount(), strength: Math.round(partyRosterStrength()), followers: BohemiaRenown.score(), payMult: +BohemiaRenown.payMult().toFixed(3), wages, night, jobs };
      }, [H, day, lv, fol]);
    }
  } catch (e) { out.error = String(e && e.stack || e).slice(0, 500); }
  await d.close();
  return out;
}

function pct(a, q) { const s = a.slice().sort((x, y) => x - y); if (!s.length) return 0; return s[Math.min(s.length - 1, Math.floor(q * (s.length - 1) + 0.5))]; }

/* integrate the careful company's purse day by day off the checkpoints read */
function integrate(read, until) {
  const B = J('boss_act_one.json'), hauls = (B.bosses || []).map(b => (b.lair && b.lair.haul) | 0).filter(n => n > 0);
  const ds = Object.keys(read.days).map(Number).sort((a, b) => a - b);
  const pts = k => ds.map(d => [d, read.days[d][k]]);
  const pay = ds.map(d => [d, pct(read.days[d].jobs.filter(j => j.paid > 0).map(j => j.paid), CAREFUL.pick_pct)]);
  const night = pts('night');
  let cash = CAREFUL.start_purse, jobsDue = 0, bosses = 0;
  const src = { jobs: 0, bosses: 0, spoils: 0, night: 0 }, at = {}, perDay = {};
  for (let d = 1; d <= until; d++) {
    jobsDue += 1 / CAREFUL.days_a_job;
    let inc = { jobs: 0, bosses: 0, spoils: 0 };
    while (jobsDue >= 1) { jobsDue -= 1; inc.jobs += lerp(pay, d); inc.spoils += CAREFUL.fights_a_job * lerp(CAREFUL.enemies_a_fight, d) * CAREFUL.loot_per_enemy; }
    if (d >= CAREFUL.boss_from_day && (d - CAREFUL.boss_from_day) % CAREFUL.boss_every_days === 0 && bosses < hauls.length) inc.bosses += hauls[bosses++];
    const out = lerp(night, d);
    cash += inc.jobs + inc.bosses + inc.spoils - out;
    src.jobs += inc.jobs; src.bosses += inc.bosses; src.spoils += inc.spoils; src.night += out;
    perDay[d] = { jobs: Math.round(inc.jobs), bosses: inc.bosses, spoils: Math.round(inc.spoils), night: Math.round(out) };
    if ([12, 30, 52, 70, 100].indexOf(d) >= 0) at[d] = Math.round(cash);
  }
  const avg = (k, a, b) => { let s = 0; for (let d = a; d <= b; d++) s += perDay[d] ? perDay[d][k] : 0; return Math.round(s / (b - a + 1)); };
  const around52 = { jobs: avg('jobs', 45, 59), bosses: avg('bosses', 45, 59), spoils: avg('spoils', 45, 59), night: avg('night', 45, 59) };
  return { cash: at, sources: Object.fromEntries(Object.entries(src).map(([k, v]) => [k, Math.round(v)])), a_day_around_52: around52, bosses_beaten: bosses,
    job_pay: pay.map(([d, p]) => ({ day: d, p75: p })), hauls };
}

async function run(opts) {
  opts = opts || {};
  const days = opts.days || [5, 12, 20, 30, 40, 52, 70, 100];
  const read = await readDays(days, opts);
  const sum = read.error ? null : integrate(read, opts.until || 100);
  const table = Object.keys(read.days).map(Number).sort((a, b) => a - b).map(d => { const r = read.days[d], paid = r.jobs.map(j => j.paid).filter(n => n > 0);
    const w = r.jobs.map(j => j.worth).filter(n => n != null);
    return { day: d, men: r.men, strength: r.strength, followers: r.followers, payMult: r.payMult, night: r.night, jobs: paid.length,
      paid_min: Math.min.apply(null, paid), paid_med: pct(paid, 0.5), paid_p75: pct(paid, 0.75), paid_max: Math.max.apply(null, paid), worth_med: w.length ? pct(w, 0.5) : null }; });
  return { careful: CAREFUL, table, sum, errs: read.errs, error: read.error || null, read: opts.raw ? read.days : undefined };
}

module.exports = { run, integrate, CAREFUL };
if (require.main === module) (async () => {
  const i = process.argv.indexOf('--days'), days = i > 0 ? process.argv[i + 1].split(',').map(Number) : undefined;
  const r = await run({ days, raw: process.argv.includes('--raw') });
  if (process.argv.includes('--json')) { console.log(JSON.stringify(r, null, 1)); return; }
  console.log('THE MONEY CURVE (the live board, a careful company)');
  console.log('day  men  str  followers  xpay  night  jobs   paid min/median/p75/max     band worth (median)');
  r.table.forEach(t => console.log(String(t.day).padStart(3), String(t.men).padStart(4), String(t.strength).padStart(4), String(t.followers).padStart(10), String(t.payMult).padStart(5), String(t.night).padStart(6), String(t.jobs).padStart(5),
    ('  ' + t.paid_min + '/' + t.paid_med + '/' + t.paid_p75 + '/' + t.paid_max).padEnd(28), t.worth_med));
  if (r.sum) { console.log('cash on hand:', JSON.stringify(r.sum.cash)); console.log('all 100 days by source:', JSON.stringify(r.sum.sources));
    console.log('a day around day 52:', JSON.stringify(r.sum.a_day_around_52), 'bosses beaten by 100:', r.sum.bosses_beaten); }
  if (r.error) console.log('ERROR', r.error);
  if (r.errs.length) console.log('page errors:', r.errs.slice(0, 5));
})();
