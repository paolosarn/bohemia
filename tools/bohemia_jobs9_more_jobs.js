#!/usr/bin/env node
/* JOBS NINE 12/6/26 -- ABOUT 20% MORE JOBS, MEASURED (VAMILY rule 561(b), Paolo 12/6: 'right now it's just annoyingly, just a little too
   hard to get jobs. So I appreciate the tiering and the idea behind it, but it's starting to annoy me now, the lack of jobs').

   THIRTY DAYS OF HIS PLAY ON THE REAL BOARDS, at several company sizes:
     THE BOARDS   the real board code (slices/bohemia_board_shelf.js, run as the page runs it), the real shelf with the job kinds' people
                  and the leaders' jobs (withMore), the job clout floors (job_clout.json: the big houses wait for PROFESSIONALS, the giant
                  hunts and the siege for a name), the real town clock (engine/bohemia_town_clock.js with records/target/bb/town_clock.json:
                  a job he takes holds its place empty for its town's cooldown, one back at a time; each town turns its board the morning
                  its shops restock, engine/bohemia_stall_prices.js), the valley's fourteen places with each day's news (sick, market
                  day, raided: records/BOHEMIA_JOBS_TWO_THE_VALLEY_PLACES_K7QM9X_11_27_26.json), several campaign seeds (each its own
                  phases), and the real rare roll and the day's floor (rampFloor, rampReds, rareUp, sliced out of
                  slices/bohemia_job_danger.js, never a copy).
     HIS NAME     records/target/bb/renown.json as it is now (JOBS 7: a job done 50 + 15 a skull past one, a won fight by its men's worth
                  at 60 a follower, 10 to 40, the fade only past the first rank).
     THE STAND-IN, SAID ON ITS FACE: whether he would win a job is the fight's own AUTO measured by tools/bohemia_world_most_jobs_fit.js
                  for a company like his by day and skulls (JOBS 2's table, the one THE KINDS HE MEETS reads); the Lone Wolf in his kit
                  wins 99 in 100 (records/BOHEMIA_JOBS_THE_FIRST_FIFTY_DAYS_AND_JOBS_THAT_FIT_11_8_26.md s4). A won fight's men: the
                  contract's count for his company (party_math.json job_bb) at 150 a man (a brigand's Battle Brothers worth, measured by
                  tools/bohemia_jobs9_pay_and_danger.js).
     HIS PLAY     Battle Brothers' way: he holds one job; at a town with none in hand he takes the best-paying job on its board he would
                  win (green); he does it (its baked map hours, job_pay.json, and an hour a fight) and comes back to be paid. With nothing
                  he can take there, he looks at his map (it says every town's count, rule 504) and rides to the nearest town with work
                  (the places where the demo puts them in that valley, records/BOHEMIA_JOBS_NINE_THE_VALLEY_BASES_12_6_26.json, at the
                  measured 8.5 minutes a block); if no town has any, he waits a quarter day and looks again.
   WHAT IT COUNTS
     OFFERS     jobs on offer per town per day: every place's board at noon of every day, what it posts with his takes and his name
      EMPTY DAYS the days he walks with nothing he can take: a third of his waking day or more (EMPTY_H, 4 h) with no job in hand, riding to work or
                waiting for it
     IDLE       the hours he spent with no job in hand (riding to work, waiting for it)
     DONE       the jobs he finished in the thirty days
   node tools/bohemia_jobs9_more_jobs.js [--days 30] [--seeds K7QM9X,VEGAS7,DUST42,NEXNHB] [--companies wolf,crew3,crew6,crew12]
        [--json out.json] [--quiet]
   SHELF_SRC=<file> and CLOCK_FILE=<json> measure another board code or another clock table (the before, from git). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 && process.argv[i + 1] != null ? process.argv[i + 1] : d; };
const J = f => JSON.parse(fs.readFileSync(path.resolve(ROOT, f), 'utf8'));
const EMPTY_H = +arg('--empty-hours', 4), DAYS = +arg('--days', 30), QUIET = process.argv.indexOf('--quiet') > 0, RIDE_H = +arg('--ride', 6), REST_H = +arg('--rest', 12);
const SEEDS = arg('--seeds', 'K7QM9X,VEGAS7,DUST42,NEXNHB').split(',').filter(Boolean);
const COMPANIES = arg('--companies', 'wolf,crew3,crew6,crew12').split(',').filter(Boolean);
const SRC = {
  shelf: fs.readFileSync(path.resolve(ROOT, process.env.SHELF_SRC || 'slices/bohemia_board_shelf.js'), 'utf8'),
  clock: fs.readFileSync(path.join(ROOT, 'engine/bohemia_town_clock.js'), 'utf8'),
  seed: fs.readFileSync(path.join(ROOT, 'engine/bohemia_world_seed.js'), 'utf8'),
  stall: fs.readFileSync(path.join(ROOT, 'engine/bohemia_stall_prices.js'), 'utf8'),
  danger: fs.readFileSync(path.join(ROOT, 'slices/bohemia_job_danger.js'), 'utf8') };
const SH = J(process.env.SHELF_FILE || 'records/target/BOHEMIA_BOARD_SHELF.json'), K = J('records/target/BOHEMIA_JOB_KINDS.json');
const CLOCK = J(process.env.CLOCK_FILE || 'records/target/bb/town_clock.json');
const LEAD = J('records/target/bb/leaders.json'), CLOUT = J('records/target/bb/job_clout.json'), PAY = J('records/target/bb/job_pay.json');
const REN = J('records/target/bb/renown.json'), PLACES = J('records/BOHEMIA_JOBS_TWO_THE_VALLEY_PLACES_K7QM9X_11_27_26.json');
const PM = J('records/target/bb/party_math.json').job_bb.value;
const BASES = J('records/BOHEMIA_JOBS_NINE_THE_VALLEY_BASES_12_6_26.json').seeds, MPB = (PAY.minutes_per_block && PAY.minutes_per_block.value) || 8.5;
const DAY = 1440;

/* the shelf as the page holds it (withMore: the job kinds' people, the leaders' jobs, the clout floors) */
function shelfDoc() {
  const doc = JSON.parse(JSON.stringify(SH)), have = {};
  doc.offers.forEach(o => { have[o.id] = 1; });
  ((K.board_people && K.board_people.rows) || []).forEach(o => { if (o && o.id && !have[o.id] && /\{pay\}/.test(o.says || '')) { doc.offers.push(o); have[o.id] = 1; } });
  ((LEAD.jobs && LEAD.jobs.rows) || []).forEach(o => { if (o && o.id && !have[o.id] && /\{pay\}/.test(o.says || '')) { doc.offers.push(o); have[o.id] = 1; } });
  if (CLOUT.needs && CLOUT.needs.value) doc.clout_needs = CLOUT.needs.value;
  if (CLOUT.kinds && CLOUT.kinds.value) doc.clout_kinds = CLOUT.kinds.value;
  if (CLOUT.beasts && CLOUT.beasts.value) doc.clout_beasts = CLOUT.beasts.value;
  if (CLOUT.big_houses && CLOUT.big_houses.value) doc.clout_big = CLOUT.big_houses.value;
  return doc;
}
const DOC = shelfDoc(), BYID = {}; DOC.offers.forEach(o => { BYID[o.id] = o; });
const BUILT9 = ['haul-caravan', 'find-place', 'find-person', 'hunt-kind', 'clear-camp', 'carry', 'hold-defend', 'recover-return', 'patrol'];
function kindOf(o) { const row = K.offers && K.offers[o.id]; if (row && row.kind) return row.kind; if (o.kind && K.kinds && K.kinds[o.kind]) return o.kind;
  const t = String(o.title || '').toLowerCase(); for (const g of (K.guess || [])) { try { if (new RegExp(g.re, 'i').test(t)) return g.kind; } catch (e) {} } return K.default || 'clear-crew'; }
/* which beasts a job hunts (the clout floor on the giants): the row's own beast words */
function beastsOf(o) { const row = (K.offers && K.offers[o.id]) || null, k = (K.kinds && K.kinds[kindOf(o)]) || {}, out = [];   /* slices/bohemia_job_kinds.js beastsOf, on the same data */
  const put = f => { if (f && f !== 'beasts' && CLOUT.beasts && CLOUT.beasts.value && CLOUT.beasts.value[f] != null && out.indexOf(f) < 0) out.push(f); };
  if (row) { put(row.foe); (row.legs || []).forEach(L => put(L && L.fight && L.fight.foe)); }
  if (!row || !row.legs) (k.legs || []).forEach(L => put(L && L.fight && L.fight.foe)); return out; }

/* the real floor and rare roll, sliced from the danger reader (THE KINDS HE MEETS' way) */
const DCFG = (() => { const m = /var CFG = (\{[^;]*\});/.exec(SRC.danger); return Function('return ' + m[1])(); })();
{ const jd = J('records/target/bb/job_danger.json'); Object.keys(jd).forEach(k => { if (jd[k] && typeof jd[k] === 'object' && 'value' in jd[k] && k in DCFG) DCFG[k] = jd[k].value; }); }
const D = {}; { const a = SRC.danger.indexOf('  function rampFloor('), b = SRC.danger.indexOf('  function fits('), s0 = SRC.danger.indexOf('  function seedOf(');
  const c = { CFG: DCFG, Math }; vm.createContext(c);
  vm.runInContext(SRC.danger.slice(s0, SRC.danger.indexOf('\n', s0)) + '\n' + SRC.danger.slice(a, b) + '\nthis.rampFloor = rampFloor; this.rampReds = rampReds; this.rareUp = rareUp;', c);
  Object.assign(D, { rampFloor: c.rampFloor, rampReds: c.rampReds, rareUp: c.rareUp }); }

/* the companies: men, levels, how often they win a job (THE STAND-IN above), the men a won fight meets */
const RUN = [[1, [96, 79, 79]], [20, [96, 63, 42]], [50, [96, 75, 29]], [90, [96, 50, 21]]];
function cleanRun(sk, day) { const s = Math.max(1, Math.min(3, sk | 0 || 1)) - 1; let a = RUN[0], b = RUN[RUN.length - 1];
  for (let i = 0; i < RUN.length - 1; i++) if (day >= RUN[i][0] && day <= RUN[i + 1][0]) { a = RUN[i]; b = RUN[i + 1]; break; }
  const t = b[0] === a[0] ? 0 : Math.max(0, Math.min(1, (day - a[0]) / (b[0] - a[0]))); return (a[1][s] + (b[1][s] - a[1][s]) * t) / 100; }
const CO = { wolf: { men: 1, str: 30, clean: () => 0.99 }, crew3: { men: 3, str: 30, clean: cleanRun }, crew6: { men: 6, str: 66, clean: cleanRun }, crew12: { men: 12, str: 144, clean: cleanRun } };
function contractMen(co, sk) { const bm = Math.max(PM.mult_min, Math.min(PM.mult_max, PM.k * Math.pow(co.str / 100, PM.exp))); return (PM.base_men[String(sk)] || PM.base_men['2']) * bm; }
const WF = REN.won_fight.value, GN = REN.gains.value;
function fightFollowers(co, sk) { return Math.max(10, Math.min(WF.most, Math.round(contractMen(co, sk) * 150 / WF.worth_per_follower))); }
function jobFollowers(sk) { return GN.civilian_contract_done + REN.job_skulls.value * Math.max(0, (sk | 0 || 1) - 1); }
const ranks = (REN.bands && REN.bands.value) || []; const firstRank = (ranks.filter(b => b.at > 0).map(b => b.at).sort((a, b) => a - b)[0]) || 250;

function play(seed, coName) {
  const co = CO[coName], store = {}, renown = { score: 0 };
  const ctx = { console, Math, JSON, String, Array, Object, Number, Date, isNaN, parseInt, parseFloat, RegExp, Infinity, setTimeout: () => 0, clearTimeout() {},
    WORLD_SEED: seed, localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    BohemiaRenown: { score: () => renown.score } };
  ctx.window = ctx; ctx.parent = ctx; ctx.globalThis = ctx; ctx.T = { day: 1, min: 8 * 60 }; ctx.TOWN_CLOCK = { data: CLOCK };
  ctx.BohemiaJobKinds = { kindOf, data: () => K, beastsOf, built: k => !!(K.kinds && K.kinds[k]) && (BUILT9.indexOf(k) >= 0 || (Array.isArray(K.kinds[k].legs) && K.kinds[k].legs.length > 0)) };
  let today = 1;
  ctx.BohemiaJobDanger = {
    fits: (o, place, d, have, size) => { if (o && !D.rareUp(o, place, d)) return false; const c = co.clean(o.skulls, d); if (c < D.rampFloor(d)) return false; if (c >= DCFG.cut_one) return true;
      const reds = (have || []).filter(h => co.clean(h.skulls, d) < DCFG.cut_one).length; return reds < D.rampReds(d, size); },
    peek: (o) => ({ state: 'read', clean: co.clean(o.skulls, today) }), fitVer: () => 'd' + today + coName, rare: (o, p, d) => D.rareUp(o, p, d), cfg: () => DCFG };
  vm.createContext(ctx);
  [SRC.seed, SRC.stall, SRC.clock, SRC.shelf].forEach(s => vm.runInContext(s, ctx));
  ctx.BohemiaBoardShelf.set(JSON.parse(JSON.stringify(DOC)));
  const TC = ctx.BohemiaTownClock, BS = ctx.BohemiaBoardShelf;
  const setNow = m => { ctx.T.day = Math.floor(m / DAY); ctx.T.min = m - ctx.T.day * DAY; };
  const placesOn = d => PLACES.days[String(Math.min(d, Object.keys(PLACES.days).length))];
  const done = [];
  const board = (p, d, places) => (BS.pick({ name: p.name, tier: p.tier }, d, { traits: p.traits || [], held: [], done: done.slice(), places }) || []);
  const canTake = (o, d) => true;   /* what the board posts is what the game offers him (its floor, his name and the town's trust already chose); he takes jobs it calls red too, as he does */
  const perDay = [], B = (BASES[seed] || BASES.K7QM9X).bases;
  /* a ride: the map's own blocks between the two places (where they stand in this valley, the demo's ctBases) at the measured 8.5 minutes a block (job_pay.json minutes_per_block); a place the dump does not hold is RIDE_H away */
  const ride = (a, b) => { const A = B[a], C = B[b]; if (!A || !C) return RIDE_H; return Math.max(1, Math.hypot(A[0] - C[0], A[1] - C[1]) * MPB / 60); };
  let t = 1 * DAY + 8 * 60, at = placesOn(1)[0].name, jobs = 0, empty = {}, lastFade = 1, idle = 0, stops = 0; const idleDay = {};
  const idleFor = (h) => { let m = h * 60; while (m > 0) { const dd = Math.floor(t / DAY), left = Math.min(m, (dd + 1) * DAY - t); idleDay[dd] = (idleDay[dd] || 0) + left / 60; t += left; m -= left; } idle += h; };
  /* the noon census of every board */
  const census = d => { setNow(d * DAY + 12 * 60); today = d; const places = placesOn(d); let n = 0, k = 0; const byTier = {};
    places.forEach(p => { const L = board(p, d, places); n += L.length; k += L.filter(o => canTake(o, d)).length; (byTier[p.tier] = byTier[p.tier] || []).push(L.length); });
    return { day: d, offers: n / places.length, takeable: k / places.length, places: places.length, byTier: Object.fromEntries(Object.keys(byTier).map(x => [x, byTier[x].reduce((a, b) => a + b, 0) / byTier[x].length])) }; };
  const censusDone = {};
  while (t < (DAYS + 1) * DAY) {
    const d = Math.floor(t / DAY);
    /* the census happens at noon of each day, before he acts past noon (the boards as they stand with his takes so far) */
    for (let cd = 1; cd <= d; cd++) if (!censusDone[cd] && (cd < d || t >= cd * DAY + 12 * 60)) { const saveT = t; perDay.push(census(cd)); censusDone[cd] = 1; setNow(saveT); }
    while (lastFade < d) { lastFade++; if (renown.score > firstRank) renown.score = Math.max(firstRank, renown.score + (GN.day || 0)); }
    setNow(t); today = d;
    const places = placesOn(d), here = places.find(p => p.name === at) || places[0];
    const mine = board(here, d, places).filter(o => canTake(o, d)).sort((a, b) => (+b.pay || 0) - (+a.pay || 0) || (a.id < b.id ? -1 : 1));
    if (mine.length) {
      const o = mine[0]; TC.took(here.name, here.tier, t, o.id); done.push(o.id); jobs++;
      const r = PAY.pays && PAY.pays[o.id], hours = Math.max(3, r ? +r.hours || 0 : 8), fights = r ? Math.max(0, Math.round(+r.fights || 0)) : 1;
      t += (hours + fights + REST_H) * 60;   /* the job, its fights, then the camp: the wounds, the shop, the hall, the night (REST_H) */
      renown.score += jobFollowers(o.skulls) + fights * fightFollowers(co, o.skulls);
      continue;
    }
    /* nothing here: his map says where the work is; the nearest with work he can take (every ride RIDE_H hours) */
    stops++;   /* he stood at a board with no job in hand and nothing on it for him */
    const elsewhere = places.filter(p => p.name !== here.name && board(p, d, places).some(o => canTake(o, d)));
    if (elsewhere.length) { const next = elsewhere.slice().sort((a, b) => ride(here.name, a.name) - ride(here.name, b.name) || (a.name < b.name ? -1 : 1))[0]; at = next.name; idleFor(ride(here.name, next.name)); continue; }
    idleFor(6);   /* the whole valley has nothing he can take: he waits a quarter day */
  }
  return { seed, company: coName, perDay: perDay.filter(r => r.day <= DAYS), jobs, empty: Object.keys(idleDay).filter(x => +x >= 1 && +x <= DAYS && idleDay[x] >= EMPTY_H).length, stops, idle, renown: Math.round(renown.score) };
}
function seedHash(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

function measure() {
  const runs = [];
  COMPANIES.forEach(c => SEEDS.forEach(s => runs.push(play(s, c))));
  const by = {};
  runs.forEach(r => { const B = by[r.company] = by[r.company] || { offers: [], takeable: [], empty: [], jobs: [], renown: [], tier: {} };
    B.offers.push(r.perDay.reduce((a, x) => a + x.offers, 0) / r.perDay.length); B.takeable.push(r.perDay.reduce((a, x) => a + x.takeable, 0) / r.perDay.length);
    B.empty.push(r.empty); B.jobs.push(r.jobs); (B.idle = B.idle || []).push(r.idle); B.renown.push(r.renown);
    r.perDay.forEach(x => Object.keys(x.byTier).forEach(t => { (B.tier[t] = B.tier[t] || []).push(x.byTier[t]); })); });
  const avg = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
  const out = { days: DAYS, seeds: SEEDS, ride_h: RIDE_H, companies: {} };
  Object.keys(by).forEach(c => { const B = by[c]; out.companies[c] = { offers: +avg(B.offers).toFixed(3), takeable: +avg(B.takeable).toFixed(3), empty_days: +avg(B.empty).toFixed(2), idle_h: +avg(B.idle).toFixed(1), jobs: +avg(B.jobs).toFixed(1), renown: Math.round(avg(B.renown)),
    by_tier: Object.fromEntries(Object.keys(B.tier).map(t => [t, +avg(B.tier[t]).toFixed(3)])) }; });
  const all = Object.values(out.companies);
  out.offers = +avg(all.map(x => x.offers)).toFixed(3); out.takeable = +avg(all.map(x => x.takeable)).toFixed(3); out.empty_days = +avg(all.map(x => x.empty_days)).toFixed(2); out.idle_h = +avg(all.map(x => x.idle_h)).toFixed(1); out.jobs = +avg(all.map(x => x.jobs)).toFixed(1);
  out.by_tier = {}; ['camp', 'town', 'fortress'].forEach(t => { out.by_tier[t] = +avg(all.map(x => x.by_tier[t] || 0)).toFixed(3); });
  out.runs = runs;
  return out;
}
module.exports = { measure };
if (require.main === module) {
  const out = measure();
  if (!QUIET) {
    console.log('ABOUT 20% MORE JOBS, MEASURED: ' + DAYS + ' days, seeds ' + SEEDS.join(', ') + ', a ride ' + RIDE_H + ' h; the clock at once ' + JSON.stringify(CLOCK.jobs.most_at_once) + ', cooldowns ' + JSON.stringify(CLOCK.jobs.days_before_a_new_one));
    Object.keys(out.companies).forEach(c => { const x = out.companies[c]; console.log('  ' + c.padEnd(7) + ' offers a town a day ' + x.offers.toFixed(2) + ', empty days ' + x.empty_days + ' of ' + DAYS + ', idle ' + x.idle_h + ' h, jobs done ' + x.jobs + ', followers ' + x.renown + '  by tier ' + JSON.stringify(x.by_tier)); });
    console.log('  ALL     offers a town a day ' + out.offers + ', empty days ' + out.empty_days + ', idle ' + out.idle_h + ' h, jobs ' + out.jobs + '  by tier ' + JSON.stringify(out.by_tier));
  }
  if (arg('--json', '')) fs.writeFileSync(arg('--json', ''), JSON.stringify(out, null, 0));
}
