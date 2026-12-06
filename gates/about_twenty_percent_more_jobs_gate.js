#!/usr/bin/env node
/* ==========================================================================
   ABOUT 20% MORE JOBS  (JOBS NINE, 12/6/26; VAMILY rule 561)

   PAOLO 12/6: 'right now it's just annoyingly, just a little too hard to get jobs. So I appreciate the tiering and the idea behind it, but
   it's starting to annoy me now, the lack of jobs. I would say increase the feel of it by like 20%, bro, because it's almost good the way
   you have it.'

   MEASURED BEFORE (tools/bohemia_jobs9_more_jobs.js: thirty days of his play on the real boards and the real town clock, four valleys,
   four companies): 0.72 jobs on offer a town a day, 5.0 empty days of 30 (a third of his waking day or more with no job in hand).
   NOW (records/BOHEMIA_JOBS_NINE_MORE_JOBS_AND_THE_PAY_IS_THE_DANGER_12_6_26.md s3): the shelf's counts carry a share past the whole (camp
   1.2, town 2.4: one more job on that share of the town's turns, slices/bohemia_board_shelf.js countOf), the big house one at a time
   (rule 506) and back in 2.5 days, not 3 (records/target/bb/town_clock.json).

   LEGS
     M1 THE ONE TABLE: the shelf's counts camp 1.2, town 2.4, fortress 1; the clock's mirror (most_at_once) and the module's defaults equal
        it; the baker writes the same; the big house's comeback 2.5 days (3 / 1.2), the camp's and the town's 5 and 4 untouched
     M2 THE COUNT: the same thirty days with the whole tiers (camp 1, town 2, the big house at 3 days: THE CAUSE planted, the board before)
        and as it is: jobs on offer a town a day at 1.2 times (within 5%), every tier up, the tiers' order kept (town over camp over big house)
     M3 THE EMPTY DAYS fall, and the hours with no job in hand
     M4 A BOARD KEEPS ITS SIZE ALL ITS TURN: countOf is the same every day of a town's turn, a whole number, the tier's floor or one more;
        over 600 turns the average is the table's (within 0.08); the towns roll their own (not all at once)
     M5 THE CAUSE PLANTED reads x1.00 (the whole tiers against themselves): the gate bites
   node gates/about_twenty_percent_more_jobs_gate.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const T0 = Date.now();
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 300) + ']' : '') + '  (' + Math.round((Date.now() - T0) / 1000) + ' s)'); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const SHELF = J('records/target/BOHEMIA_BOARD_SHELF.json'), CLOCK = J('records/target/bb/town_clock.json');

/* M1 */
{ const C = SHELF.counts, mo = CLOCK.jobs.most_at_once, cd = CLOCK.jobs.days_before_a_new_one;
  const TCsrc = fs.readFileSync(path.join(ROOT, 'engine/bohemia_town_clock.js'), 'utf8'), baker = fs.readFileSync(path.join(ROOT, 'tools/bohemia_run2_board_shelf.py'), 'utf8');
  const TC = require(path.join(ROOT, 'engine/bohemia_town_clock.js')), D = TC.JOBS_DEF;
  const g = [C.camp === 1.2 && C.town === 2.4 && C.fortress === 1, mo.camp === C.camp && mo.town === C.town && mo.fortress === C.fortress,
    D.most_at_once.camp === C.camp && D.most_at_once.town === C.town && D.most_at_once.fortress === C.fortress && D.days_before_a_new_one.fortress === cd.fortress,
    /'counts': \{'camp': 1\.2, 'town': 2\.4, 'fortress': 1,/.test(baker), cd.fortress === 2.5 && cd.camp === 5 && cd.town === 4, /rule 561/.test(C.why) && /rule 561/.test(CLOCK.jobs._561 || '') && !!TCsrc];
  ok('M1 the one table: counts ' + [C.camp, C.town, C.fortress].join('/') + ', the clock\'s mirror ' + [mo.camp, mo.town, mo.fortress].join('/') + ', cooldowns ' + [cd.camp, cd.town, cd.fortress].join('/'), g.every(Boolean), g.map(b => b ? 1 : 0).join('')); }

/* M2, M3, M5: the thirty days, the whole tiers (planted) and as it is */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jobs9-'));
function run(shelf, clock) {
  const env = Object.assign({}, process.env);
  if (shelf) { const f = path.join(tmp, 'shelf.json'); fs.writeFileSync(f, JSON.stringify(shelf)); env.SHELF_FILE = f; } else delete env.SHELF_FILE;
  if (clock) { const f = path.join(tmp, 'clock.json'); fs.writeFileSync(f, JSON.stringify(clock)); env.CLOCK_FILE = f; } else delete env.CLOCK_FILE;
  const out = path.join(tmp, 'out.json');
  cp.execFileSync(process.execPath, [path.join(ROOT, 'tools/bohemia_jobs9_more_jobs.js'), '--quiet', '--json', out], { env, stdio: 'inherit', timeout: 600000 });
  return JSON.parse(fs.readFileSync(out, 'utf8'));
}
const wholeShelf = JSON.parse(JSON.stringify(SHELF)); ['camp', 'town', 'fortress'].forEach(t => { wholeShelf.counts[t] = Math.floor(SHELF.counts[t]); });
const wholeClock = JSON.parse(JSON.stringify(CLOCK)); wholeClock.jobs.most_at_once = { camp: 1, town: 2, fortress: 1 }; wholeClock.jobs.days_before_a_new_one.fortress = 3;
const was = run(wholeShelf, wholeClock), now = run(null, null);
const x = now.offers / was.offers, tiers = ['camp', 'town', 'fortress'].map(t => [t, now.by_tier[t] / was.by_tier[t]]);
ok('M2 jobs on offer a town a day: ' + was.offers + ' -> ' + now.offers + ' (x' + x.toFixed(3) + ', want 1.14 to 1.26); by tier ' + tiers.map(([t, r]) => t + ' ' + was.by_tier[t] + '->' + now.by_tier[t] + ' x' + r.toFixed(2)).join(', '),
  x >= 1.14 && x <= 1.26 && tiers.every(([t, r]) => r >= 1.05) && now.by_tier.town > now.by_tier.camp && now.by_tier.camp > now.by_tier.fortress);
ok('M3 the days he walks with nothing: ' + was.empty_days + ' -> ' + now.empty_days + ' of ' + now.days + '; hours with no job ' + was.idle_h + ' -> ' + now.idle_h + '; jobs done ' + was.jobs + ' -> ' + now.jobs,
  now.empty_days < was.empty_days && now.idle_h < was.idle_h && now.jobs >= was.jobs);
const self = run(wholeShelf, wholeClock), xs = self.offers / was.offers;
ok('M5 THE CAUSE PLANTED (the whole tiers against themselves): x' + xs.toFixed(3) + ', red by M2\'s band', !(xs >= 1.14 && xs <= 1.26));

/* M4: the size of a turn */
{ const src = ['engine/bohemia_world_seed.js', 'engine/bohemia_stall_prices.js', 'engine/bohemia_town_clock.js', 'slices/bohemia_board_shelf.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8'));
  const store = {}, ctx = { console, Math, JSON, String, Array, Object, Number, isNaN, WORLD_SEED: 'K7QM9X', localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
  ctx.window = ctx; ctx.parent = ctx; ctx.globalThis = ctx; ctx.T = { day: 1, min: 480 }; ctx.TOWN_CLOCK = { data: CLOCK };
  vm.createContext(ctx); src.forEach(s => vm.runInContext(s, ctx)); ctx.BohemiaBoardShelf.set(JSON.parse(JSON.stringify(SHELF)));
  const BS = ctx.BohemiaBoardShelf, TC = ctx.BohemiaTownClock;
  const P = [['Anarchists', 'town'], ['Blues', 'town'], ['Church', 'town'], ['Reds', 'town'], ['Colorful', 'camp'], ['Homeless', 'camp'], ['Trades', 'camp'], ['Volunteers', 'camp'], ['Custom', 'camp'], ['Caravans', 'fortress'], ['Mob', 'fortress']];
  const bad = [], sum = {}, cnt = {}, firstTurn = {};
  P.forEach(([n, t]) => { const seen = {}; for (let d = 1; d <= 600; d++) { const w = TC.jobsWin(n, d, 3), c = BS.countOf(t, n, d), f = Math.floor(SHELF.counts[t]);
    if (seen[w] != null && seen[w] !== c) bad.push(n + ' turn ' + w + ': ' + seen[w] + ' then ' + c);
    if (!(c === f || c === f + 1) || c !== Math.round(c)) bad.push(n + ' day ' + d + ': ' + c);
    if (seen[w] == null) { seen[w] = c; sum[t] = (sum[t] || 0) + c; cnt[t] = (cnt[t] || 0) + 1; } }
    firstTurn[n] = Object.keys(seen).slice(0, 12).map(k => seen[k]).join(''); });
  const avg = t => sum[t] / cnt[t], same = new Set(P.filter(([n, t]) => t === 'town').map(([n]) => firstTurn[n])).size;
  ok('M4 a board keeps its size all its turn: camp ' + avg('camp').toFixed(2) + ', town ' + avg('town').toFixed(2) + ', fortress ' + avg('fortress').toFixed(2) + ' over ' + cnt.town + ' town turns; the towns\' first turns ' + P.filter(([n, t]) => t === 'town').map(([n]) => firstTurn[n]).join(' '),
    !bad.length && Math.abs(avg('camp') - 1.2) <= 0.08 && Math.abs(avg('town') - 2.4) <= 0.08 && avg('fortress') === 1 && same > 1, bad.slice(0, 4).join(' | ')); }

try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
console.log('\nABOUT 20% MORE JOBS: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
