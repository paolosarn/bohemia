#!/usr/bin/env node
/* ==========================================================================
   THE JOBS RUN OUT  (JOBS 3, 12/1/26; VAMILY rule 504 (d), with (a); on WORLD 19's one clock, engine/bohemia_town_clock.js)

   PAOLO 12/1: 'Battle Brothers is a game that makes me want to hit all the cities looking for recruits. So we have to make it clear
   to the player that it takes a certain amount of time for quests to recharge' and 'in our game the jobs just refill, unlimited,
   automatically; in Battle Brothers there's 2 or 3 jobs max before you can't get any more jobs, or I guess you could camp there for
   like 3 days'.

   MEASURED BEFORE: every board turned on one morning every 3 days, and a job he took was replaced at once by the town's next.
   NOW (engine/bohemia_town_clock.js's jobs section, records/target/bb/town_clock.json jobs, slices/bohemia_board_shelf.js): each
   town's board turns the morning its stock does (ECONOMY SIX's shopClock); a town posts at most its size at once (1, 2, 3, Battle Brothers' settlement_faction.nut) and every job he takes leaves
   its place empty for the town's cooldown (5, 4, 3 days), one at a time; the town's keeper and one line under the board say when
   the next comes; his map's held finger on a town says it too.

   LEGS
     THE CLOCK (node, the module and its file)
       C1 the file, the module and the shelf agree: jobs.most_at_once is the shelf's counts 1/2/1 (JOBS 4 12/4, rule 506: a fortress is a big house, one job at a time), the cooldowns 5/4/3, the board's
          days (the shelf's refresh_days) the shops' restock days
       C2 the towns do not all turn on one morning: the valley's fourteen places sit on all three phases of the jobs' 3 days, and on no
          day of 60 does every board turn
       C3 the clock's 'turns in' is the minute the town's window changes, for every place, at every hour of a day
       C4 ONE CLOCK: the shelves' restock (ECONOMY SIX's shopClock, engine/bohemia_stall_prices.js) and this clock's stock turn agree,
          and a town's new jobs come the morning its new stock does
     THE DEAL (node, the shelf's own file with the clock, the real shelf and the job kinds' board people, fourteen places)
       D1 at the start every place posts its turn's size (JOBS NINE, rule 561: camp 1.2, town 2.4 on average, fortress 1)
       D2 THE JOBS RUN OUT: every job taken from a fortress, a town and a camp on day 2 at 10:00: the three boards are empty, still
          empty a minute before the cooldown, one job back at the cooldown (JOBS NINE, rule 561: the clock's own 2.5, 4, 5 days, each next one a cooldown later), the fortress its second at 6 days and its
          third at 9
       D3 the rest of the valley still posts work (rule 335 for what he did not take)
       D4 the clock's read of the emptied fortress an hour later: none left, the next in 2 DAYS 23 HRS, the words the town's line says
       D5 a posted job stays posted: a place whose window did not turn shows the same people from one day to the next
       D6 MUTATION: the takes taken out of the shelf's own file (its SHUT subtraction), the emptied fortress posts again at once (the
          gate bites)
     THE GAME (the demo, real frames; ROUND_FILES=1 skips; ROUND_SHOT=file.png the emptied board on a phone upright)
       P1 the nearest town of one or two jobs: every job on its board taken there; the map's clock holds them; the board reopened has
          no one on it, the keeper says the town's work is gone and when the next comes, the line says NO JOBS LEFT HERE
       P2 his map's held-finger line for that town says NO JOBS and when
       P3 the map's clock moved to a minute before the first comes back: still none; past it: one person, NEW SINCE YOU WERE HERE
       P4 nothing threw
   node gates/the_jobs_run_out_gate.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const T0 = Date.now();
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 300) + ']' : '') + '  (' + Math.round((Date.now() - T0) / 1000) + ' s)'); };
const done = () => { console.log('\nTHE JOBS RUN OUT: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };

const SRC = fs.readFileSync(path.join(ROOT, 'slices/bohemia_board_shelf.js'), 'utf8');
const CLOCK_SRC = fs.readFileSync(path.join(ROOT, 'engine/bohemia_town_clock.js'), 'utf8');
const SEED_SRC = fs.readFileSync(path.join(ROOT, 'engine/bohemia_world_seed.js'), 'utf8');
const STALL_SRC = fs.readFileSync(path.join(ROOT, 'engine/bohemia_stall_prices.js'), 'utf8');
const STP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/stall_prices.json'), 'utf8'));
const SHELF = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_BOARD_SHELF.json'), 'utf8'));
const KINDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_JOB_KINDS.json'), 'utf8'));
const FILE = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/town_clock.json'), 'utf8'));
const DAY = 1440;
function shelfDoc() {
  const doc = JSON.parse(JSON.stringify(SHELF)), have = {};
  doc.offers.forEach(o => { have[o.id] = 1; });
  ((KINDS.board_people && KINDS.board_people.rows) || []).forEach(o => { if (o && o.id && !have[o.id] && /\{pay\}/.test(o.says || '')) doc.offers.push(o); });
  return doc;
}
function world(src) {   /* one page: the world seed, the clock and the shelf in one frame, its own storage, its own map clock T */
  const store = {};
  const ctx = { console, Math, JSON, String, Array, Object, Number, Infinity, isNaN, WORLD_SEED: 'K7QM9X',
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
  ctx.window = ctx; ctx.parent = ctx; ctx.globalThis = ctx; ctx.T = { day: 1, min: 8 * 60 };
  ctx.TOWN_CLOCK = { data: FILE };
  vm.createContext(ctx); vm.runInContext(SEED_SRC, ctx); vm.runInContext(STALL_SRC, ctx); vm.runInContext(CLOCK_SRC, ctx); vm.runInContext(src || SRC, ctx);
  ctx.BohemiaBoardShelf.set(shelfDoc());
  return ctx;
}
const PLACES = [['Anarchists', 'town'], ['Blues', 'town'], ['Caravans', 'fortress'], ['Cartel', 'fortress'], ['Church', 'town'], ['Colorful', 'camp'],
  ['Custom', 'camp'], ['Homeless', 'camp'], ['Mob', 'fortress'], ['Network', 'fortress'], ['Reds', 'town'], ['Remnants', 'fortress'], ['Trades', 'camp'], ['Volunteers', 'camp']];
function setNow(ctx, m) { ctx.T.day = Math.floor(m / DAY); ctx.T.min = m - ctx.T.day * DAY; }
function deal(ctx, held) {
  const places = PLACES.map(([name, tier]) => ({ name, tier, traits: [] })), out = {};
  places.forEach(p => { out[p.name] = (ctx.BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, ctx.T.day, { traits: [], held: held || [], done: [], places }) || []).map(o => o.id); });
  return out;
}

/* ---------------- THE CLOCK ---------------- */
{
  const ctx = world(), TC = ctx.BohemiaTownClock, D = TC.JOBS_DEF, J = FILE.jobs || {};
  const cd = J.days_before_a_new_one || {}, mo = J.most_at_once || {}, C = SHELF.counts, sd = STP.shop_restock && STP.shop_restock.days && STP.shop_restock.days.value;
  ok('C1 the file, the module and the shelf agree: at once ' + [mo.camp, mo.town, mo.fortress].join('/') + ' (the shelf posts ' + [C.camp, C.town, C.fortress].join('/') + '); cooldowns ' + [cd.camp, cd.town, cd.fortress].join('/') + '; the board turns every ' + SHELF.refresh_days + ' days, the shops every ' + sd,
    mo.camp === C.camp && mo.town === C.town && mo.fortress === C.fortress && C.camp === 1.2 && C.town === 2.4 && C.fortress === 1 && cd.camp === 5 && cd.town === 4 && cd.fortress === 2.5 &&   /* JOBS NINE 12/6 (rule 561): about 20% more, the tiering kept, the big house one at a time and back in 2.5 days */
    D.days_before_a_new_one.camp === cd.camp && D.days_before_a_new_one.town === cd.town && D.days_before_a_new_one.fortress === cd.fortress && D.most_at_once.town === mo.town && D.most_at_once.camp === mo.camp && D.most_at_once.fortress === mo.fortress && SHELF.refresh_days === sd && !!(J.words && J.words.none_left));
  let allOne = 0; const turns = {};
  for (let d = 2; d <= 60; d++) { let n = 0; PLACES.forEach(([p]) => { if (TC.jobsWin(p, d, 3) !== TC.jobsWin(p, d - 1, 3)) { n++; turns[p] = (turns[p] || 0) + 1; } }); if (n === PLACES.length) allOne++; }
  const mornings = {}; PLACES.forEach(([p]) => { for (let d = 1; d <= 3; d++) if (TC.jobsWin(p, d, 3) !== TC.jobsWin(p, d - 1, 3)) mornings[d] = (mornings[d] || 0) + 1; });
  ok('C2 the boards turn on their towns\' own mornings: days 1 to 3 hold ' + JSON.stringify(mornings) + ' of 14 turns; mornings of 60 on which every board turned: ' + allOne + '; every place turned 19 or 20 times',
    Object.keys(mornings).length >= 2 && allOne === 0 && PLACES.every(([p]) => turns[p] >= 19 && turns[p] <= 20));
  const bad = [];
  PLACES.forEach(([p]) => { for (let h = 0; h < 24; h += 5) { const now = (7 * DAY) + h * 60 + 13, t = TC.jobsTurnsIn(p, now, 3), a = TC.jobsWin(p, Math.floor(now / DAY), 3), b = TC.jobsWin(p, Math.floor((now + t - 1) / DAY), 3), c = TC.jobsWin(p, Math.floor((now + t) / DAY), 3);
    if (!(t > 0 && t <= 3 * DAY && a === b && c === a + 1)) bad.push(p + '@' + h + 'h: ' + t); } });
  ok('C3 \'turns in\' is the minute the board turns: 14 places x five hours of a day', bad.length === 0, bad.slice(0, 4).join(' | '));
  const SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js')), off = []; let same = 0;
  PLACES.forEach(([p]) => { for (let d = 1; d <= 60; d++) { const a = SP.shopClock(STP, p, d), w = TC.jobsWin(p, d, SHELF.refresh_days); if (a.period !== w) off.push(p + ' day ' + d + ': shop ' + a.period + ', jobs ' + w); else same++; } });
  ok('C4 one clock: a town\'s board turns the morning its shelves restock (ECONOMY SIX\'s shopClock), 14 places x 60 days (' + same + ')', off.length === 0, off.slice(0, 3).join(' | '));
}

/* ---------------- THE DEAL ---------------- */
{
  const ctx = world(); setNow(ctx, 1 * DAY + 8 * 60);
  const CO = (n, t, m) => ctx.BohemiaBoardShelf.countOf(t, n, Math.floor(m / DAY));   /* JOBS NINE 12/6 (rule 561): the turn's size, camp 1 or 2, town 2 or 3, fortress 1 */
  const b = deal(ctx), wrong = PLACES.filter(([n, t]) => b[n].length !== CO(n, t, ctx.T.day * DAY)).map(([n, t]) => n + ' ' + t + ' ' + b[n].length + ' of ' + CO(n, t, ctx.T.day * DAY));
  ok('D1 at the start every place posts its turn\'s size (camp 1 or 2, town 2 or 3, fortress 1: a big house, one at a time): ' + PLACES.map(([n, t]) => b[n].length).join(''), wrong.length === 0, wrong.join(' | '));

  /* D2: take everything at a fortress, a town and a camp on day 2 at 10:00 */
  const t0 = 2 * DAY + 600; setNow(ctx, t0);
  const before = deal(ctx), held = [], emptied = { Caravans: 'fortress', Church: 'town', Colorful: 'camp' };
  Object.keys(emptied).forEach(n => { before[n].forEach(id => { held.push(id); ctx.BohemiaTownClock.took(n, emptied[n], t0); }); });
  const at = (m) => { setNow(ctx, m); return deal(ctx, held); };
  const steps = [], took = {}; Object.keys(emptied).forEach(n => { took[n] = before[n].length; });
  /* JOBS NINE 12/6 (rule 561): what each emptied place posts at minute m, from the clock's own days (its k-th place back at k cooldowns,
     one at a time) and the turn's size (countOf): the size less the places still held empty */
  const want = (n, t, m) => { const cd = ctx.BohemiaTownClock.cooldown(t) * DAY; let shut = 0; for (let k = 1; k <= took[n]; k++) if (t0 + k * cd > m) shut++; return Math.max(0, CO(n, t, m) - shut); };
  const look = (label, m) => { const b2 = at(m), got = {}, exp = {}; Object.keys(emptied).forEach(n => { got[n] = b2[n].length; exp[n] = want(n, emptied[n], m); });
    steps.push(label + ' ' + JSON.stringify(got)); return Object.keys(emptied).every(n => got[n] === exp[n]); };
  const marks = [['took', t0 + 1]]; Object.keys(emptied).forEach(n => { const cd = ctx.BohemiaTownClock.cooldown(emptied[n]) * DAY; for (let k = 1; k <= took[n] + 1; k++) { marks.push([n + ' ' + k + 'x-1m', t0 + k * cd - 1]); marks.push([n + ' ' + k + 'x', t0 + k * cd]); } });
  const r = marks.sort((a, b) => a[1] - b[1]).map(([l, m]) => look(l, m));
  const zero = look('none back yet', t0 + Math.min(...Object.keys(emptied).map(n => ctx.BohemiaTownClock.cooldown(emptied[n]))) * DAY - 1) && Object.keys(emptied).every(n => at(t0 + 1)[n].length === 0);
  ok('D2 THE JOBS RUN OUT and come back one at a time: ' + before.Caravans.length + ' + ' + before.Church.length + ' + ' + before.Colorful.length + ' taken at a fortress, a town and a camp', before.Caravans.length === 1 && before.Church.length >= 2 && before.Colorful.length >= 1 && zero && r.every(Boolean), steps.join(' ; '));
  setNow(ctx, t0 + 60); const b3 = deal(ctx, held), dry = PLACES.filter(([n]) => !emptied[n] && !b3[n].length).map(([n]) => n);
  ok('D3 the rest of the valley still posts work an hour after (11 places)', dry.length === 0, dry.join(', '));
  const ck = ctx.BohemiaBoardShelf.clockOf({ name: 'Caravans', tier: 'fortress' }, ctx.T.day, b3.Caravans.length);
  const line = ck && ck.ranOut ? ctx.BohemiaTownClock.say('none_left', ck.next) : '';
  ok('D4 the emptied fortress an hour later: "' + line + '"', !!ck && ck.ranOut && ck.shut === 1 && ck.next === 2.5 * DAY - 60 && line === 'NO JOBS LEFT HERE. THE NEXT ONE IN 2 DAYS 11 HRS', JSON.stringify(ck));   /* JOBS NINE (rule 561): the big house back in 2.5 days */
  /* D5 a place whose window did not turn keeps its people */
  const ctx5 = world(), TC5 = ctx5.BohemiaTownClock, moved = [];
  for (let d = 3; d <= 12; d++) { setNow(ctx5, (d - 1) * DAY + 600); const a = deal(ctx5); setNow(ctx5, d * DAY + 600); const c = deal(ctx5);
    PLACES.forEach(([n]) => { if (TC5.jobsWin(n, d, 3) === TC5.jobsWin(n, d - 1, 3) && a[n].join() !== c[n].join()) moved.push('day ' + d + ' ' + n); }); }
  ok('D5 a posted job stays posted until its town\'s own morning (days 3 to 12, 14 places)', moved.length === 0, moved.slice(0, 5).join(' | '));
  /* D6 the mutation */
  const MUT = SRC.replace("want[p.name] = Math.max(0, w0 - (SHUT[p.name] | 0));", 'want[p.name] = w0;');
  const ctx6 = world(MUT); setNow(ctx6, t0); const b6 = deal(ctx6), h6 = b6.Caravans.slice(); h6.forEach(() => ctx6.BohemiaTownClock.took('Caravans', 'fortress', t0));
  setNow(ctx6, t0 + 60); const a6 = deal(ctx6, h6);
  ok('D6 MUTATION: the takes out of the shelf\'s own file, the emptied fortress posts ' + a6.Caravans.length + ' again at once (the gate bites)', MUT !== SRC && h6.length === 1 && a6.Caravans.length > 0);
}
if (process.env.ROUND_FILES) done();

/* ---------------- THE GAME ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open(Object.assign(process.env.ROUND_SHOT ? { profile: 'phone_portrait', alpha: false, fog: false } : {}, { keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" })); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr; d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await d.page.waitForTimeout(300); } return false; };
  const shell = () => d.page.evaluate(() => ({ fight: !!CITYFIGHT }));
  const settleOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.ready));
  const leave = async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await d.page.waitForTimeout(500); };
  const sframe = async () => { const fh = await fr.$('#settleFrame'); return fh ? await fh.contentFrame() : null; };
  const toTown = async (name) => { const t = await fr.evaluate((name) => { const b = (ctBases() || {})[name]; if (!b) return null; const g = townDoor(b.x, b.y); return { n: name, g }; }, name); if (!t) return null;
    const here = async () => { const sf = await sframe(); return !!sf && await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n), name).catch(() => false); };
    for (let k = 0; k < 2; k++) { await leave(); await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, t.g); await waitFor(async () => (await settleOpen()) && (await here()), 90000); if ((await shell()).fight) return null; if (await here()) { await d.page.waitForTimeout(1200); return t; } }
    return null; };
  const mouse = !process.env.ROUND_SHOT;
  const tapAt = async (x, y) => { if (mouse) await d.page.mouse.click(x, y); else await d.page.touchscreen.tap(x, y); };
  /* the board opened by a tap on its building (the drop-a-job gate's way), read as he sees it */
  const board = async () => { const sf = await sframe(); if (!sf) return null;
    await sf.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 15000 }).catch(() => {});
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
    const box = await (await sf.frameElement()).boundingBox();
    await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }); await d.page.waitForTimeout(400);
    for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .acts'))) break;
      const w = await sf.evaluate(() => BohemiaSettlement.where('board')); if (w) await tapAt(box.x + w.x, box.y + w.y + (i % 2 ? 24 : 0)); await d.page.waitForTimeout(800); }
    await d.page.waitForTimeout(500);
    return sf.evaluate(() => { const S = BohemiaSettlement.state, sp = document.querySelector('#sbody .say p'), cl = document.querySelector('#sbody .slots.clock');
      return { open: S.open, place: S.place.name, tier: S.place.tier, ids: [...document.querySelectorAll('#sbody .act.client')].map(e => e.dataset.id), says: sp ? sp.textContent : '', clock: cl ? cl.textContent : null, kind: cl ? cl.dataset.clock : null }; }); };
  /* a person on the board tapped, then Take it, by real taps */
  const takeOne = async () => { const sf = await sframe(); const box = await (await sf.frameElement()).boundingBox();
    const tapSel = async (sel) => { const r = await sf.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, sel); if (!r) return false; await tapAt(box.x + r.x, box.y + r.y); await d.page.waitForTimeout(700); return true; };
    if (!(await tapSel('#sbody .act.client:not([disabled])'))) return false;
    const yes = await sf.evaluate(() => { const b = [...document.querySelectorAll('#sbody .acts .act:not([disabled])')].filter(e => /take it/i.test(e.textContent || ''))[0]; if (!b) return null; b.scrollIntoView({ block: 'center' }); const q = b.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; });
    if (!yes) return false; await tapAt(box.x + yes.x, box.y + yes.y); await d.page.waitForTimeout(1200); return true; };
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaTownClock, null, { timeout: 300000 });
    await d.page.waitForTimeout(3000);
    /* the nearest town whose board holds one or two jobs (two contracts is all a company carries) */
    /* a town at plain standing (a town that likes him posts one more, rule 453, and a company carries two) */
    const pickT = await fr.evaluate(() => { const bs = ctBases(), out = []; Object.keys(bs).forEach(n => { const tier = mapTierOf(n) || 'camp'; if (tier === 'fortress' || n === 'Custom') return;
        let tb = null; try { tb = window.BohemiaJobPay && BohemiaJobPay.board ? BohemiaJobPay.board(n, T.day | 0) : null; } catch (e) {} if (tb && (tb.more > 0 || tb.cap != null)) return;
        out.push({ n, tier, d: Math.max(Math.abs(bs[n].x - city.x), Math.abs(bs[n].y - city.y)) }); });
      out.sort((a, b) => a.d - b.d); return out.slice(0, 4); });
    let T1 = null, B0 = null;
    for (const c of pickT) { T1 = await toTown(c.n); if (!T1) continue; B0 = await board(); if (B0 && B0.ids.length && B0.ids.length <= 2) break; T1 = null; }
    if (!T1 || !B0) { ok('P1 a town of one or two jobs reached [' + JSON.stringify(pickT) + ']', false); }
    else {
      for (let k = 0; k < B0.ids.length; k++) { await board(); await takeOne(); }
      const held = await fr.evaluate(() => LOOP.held.map(h => h.id)), sh = await fr.evaluate((n) => { const t = mapTierOf(n) || 'camp'; return BohemiaTownClock.shut(n, t); }, T1.n);
      const B1 = await board();
      if (process.env.ROUND_SHOT) await d.page.screenshot({ path: process.env.ROUND_SHOT });
      ok('P1 ' + T1.n + ' (' + B0.tier + '): ' + B0.ids.length + ' taken (held ' + held.length + '); the map\'s clock holds ' + sh.n + '; the board now: ' + B1.ids.length + ' people, the keeper "' + String(B1.says).slice(0, 110) + '", the line "' + B1.clock + '"',
        B0.ids.every(id => held.indexOf(id) >= 0) && sh.n === B0.ids.length && B1.ids.length === 0 && B1.kind === 'none' && /\d+ (days?|hrs?)/i.test(B1.says) && /^NO JOBS LEFT HERE\. THE NEXT ONE IN \d/.test(B1.clock || ''));
      const ml = await fr.evaluate((n) => townJobsLine(n), T1.n);
      ok('P2 his map\'s held finger on ' + T1.n + ': "' + ml + '"', /^NO JOBS · NEXT IN \d/.test(ml));
      /* P3: the map's clock to a minute before the first comes back, then past it */
      const move = (m) => fr.evaluate((m) => { const day = Math.floor(m / 1440); let g = 0; while ((DAY.day | 0) < day && g++ < 30) DAY.nextDay(); DAY.min = m - day * 1440; daySync(); return (T.day | 0) * 1440 + (T.min | 0); }, m);
      const m1 = await move(sh.at - 2); const sfa = await sframe(); await sfa.evaluate((d) => { BohemiaSettlement.state.mapDay = d; }, Math.floor(m1 / 1440));
      const B2 = await board();
      const m2 = await move(sh.at + 30); await sfa.evaluate((d) => { BohemiaSettlement.state.mapDay = d; }, Math.floor(m2 / 1440));
      const B3 = await board();
      ok('P3 the clock to ' + Math.floor(m1 / 1440) + ':' + (m1 % 1440) + ' (before the first comes back): ' + B2.ids.length + ' people, "' + B2.clock + '"; past it: ' + B3.ids.length + ' person, "' + B3.clock + '", the keeper "' + String(B3.says).slice(0, 80) + '"',
        B2.ids.length === 0 && B2.kind === 'none' && B3.ids.length === 1 && B3.kind !== 'none' && /NEW SINCE YOU WERE HERE/.test(B3.clock || ''));
    }
    ok('P4 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('the drive ran [' + String(e && e.message || e).slice(0, 200) + ']', false); }
  try { await d.close(); } catch (e) {}
  done();
})();
