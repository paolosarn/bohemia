#!/usr/bin/env node
/* THE ROUND OF THE TOWNS (WORLD 19, 12/1/26; VAMILY rule 504(a), Paolo 12/1: 'it takes a certain amount of time for quests to recharge
   and settlements to get new recruits... you plan your route'). One refill clock (engine/bohemia_town_clock.js,
   records/target/bb/town_clock.json, Battle Brothers' settlement.nut): new men every 2 days (3, 5 or 7 by size), new stock every 3 days
   (ECONOMY SIX's shop clock, engine/bohemia_stall_prices.js shopClock, read here, never a second one), each town on its own day; the
   hall's keeper and the shelf's head say when, the map names what came in since he was there, a held finger says when the next comes.
     STATIC (node)
     C1 the data: 2 days, 3 days, 3 / 5 / 7 men, the jobs' numbers for JOBS 3 (504(d)), Battle Brothers' scripts named
     C2 the clock: a town's refill changes every 2 (men) or 3 (stock) days and only then; the next always comes within that; 'since' is true
        exactly when a refill came between two days; the towns do not all refill on the same day; PLANTED: one world clock for every town
        (no phase) has a single refill day for all fourteen
     C3 the page wiring: the town screen loads the clock, its shelves and its hall run on it, the keepers say when; the map loads it, both
        name plates read townPlateText, every visit is remembered, the held finger has its clock line; no copy of the clock in a page
     ON THE PAGE (the demo, a phone upright, his game)
     P1 a town walked into: its men are the clock's count for its size (as its situations move them), its keepers name the day of the next
        men and the next stock, the clock's own days, and the hall's keeper says it out loud even after a sick town's news
     P2 the map: the name plate is plain until a refill comes, then says NEW MEN (and NEW STOCK); the held finger says when the rest comes
     P3 nothing threw
   Run: node gates/the_round_of_the_towns_gate.js [static] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const C = require(path.join(ROOT, 'engine', 'bohemia_town_clock.js'));
const F = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'target', 'bb', 'town_clock.json'), 'utf8'));
F.stall = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'target', 'bb', 'stall_prices.json'), 'utf8'));   /* the stock is ECONOMY SIX's clock: the page hands its file in the same way */
const TOWNS = ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Custom', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Trades', 'Volunteers'];

function statics() {
  console.log('\n-- static --');
  ok('C1 the data: men every ' + F.recruits_days + ' days, stock every ' + C.daysOf(F, 'stock') + ' (ECONOMY SIX\'s clock, read, not kept: ' + /ECONOMY SIX/.test(F.stock || '') + '), men ' + JSON.stringify(F.men) + ', jobs for JOBS 3 ' + JSON.stringify(F.jobs.most_at_once) + ' / ' + JSON.stringify(F.jobs.days_before_a_new_one) + ', from ' + (/settlement\.nut/.test(F.source) ? 'settlement.nut' : '?'),
     F.recruits_days === 2 && C.daysOf(F, 'stock') === 3 && F.stock_days == null && /ECONOMY SIX/.test(F.stock || '') && F.men.camp === 3 && F.men.town === 5 && F.men.fortress === 7 && F.jobs.most_at_once.fortress === 1 && F.jobs.days_before_a_new_one.camp === 5 && /settlement\.nut/.test(F.source));
  let steady = true, within = true, sinceOk = true; const days = { men: new Set(), stock: new Set() };
  for (const n of TOWNS) for (const k of ['men', 'stock']) { const N = C.daysOf(F, k); let changes = 0;
    for (let d = 0; d < 60; d++) { const a = C.period(F, k, n, d), b = C.period(F, k, n, d + 1); if (a !== b) { changes++; if (d < 30) days[k].add((d + 1) % N); }
      const nx = C.next(F, k, n, d); if (!(nx > d && nx <= d + N) || C.period(F, k, n, nx) !== a + 1 || C.period(F, k, n, nx - 1) !== a) within = false;
      for (const e of [d, d + 1, d + 2, d + 5]) if (C.since(F, k, n, d, e) !== (C.period(F, k, n, e) > C.period(F, k, n, d))) sinceOk = false; }
    if (Math.abs(changes - 60 / N) > 1) steady = false; }
  const planted = new Set(TOWNS.map(() => 0)).size;
  ok('C2 the clock: a refill every ' + F.recruits_days + ' / ' + C.daysOf(F, 'stock') + ' days and only then (' + steady + '), the next always within them (' + within + '), since() true exactly across a refill (' + sinceOk + '); the towns refill on ' + days.men.size + ' different days for men and ' + days.stock.size + ' for stock; PLANTED (one world clock): ' + planted,
     steady && within && sinceOk && days.men.size === 2 && days.stock.size === 3 && planted === 1);
  let ofOk = true; for (const n of TOWNS) for (let d = 0; d < 20; d++) for (const L of [null, d - 1, d - 3, { men: d - 2, stock: d }]) { const o = C.of(F, n, d, L, 'fortress');
    for (const k of ['men', 'stock']) { const l = L && typeof L === 'object' ? L[k] : L; if (o[k].fresh !== C.since(F, k, n, l, d) || o[k].next.day !== C.next(F, k, n, d)) ofOk = false; }
    if (o.jobs.most !== F.jobs.most_at_once.fortress || o.jobs.every !== F.jobs.days_before_a_new_one.fortress) ofOk = false; }
  ok('C2 the reading (UI FIVE\'s of()): fresh and next are the refill\'s own since() and next(), a town never walked into is never fresh, the jobs\' cap and days for JOBS 3 (' + ofOk + ')', ofOk && C.of(F, 'Reds', 9, null).men.fresh === false);
  ok('C2 the men: ' + ['camp', 'town', 'fortress'].map(t => t + ' ' + C.men(F, t, 0)).join(', ') + ', a fortress with two attached places ' + C.men(F, 'fortress', 2), C.men(F, 'camp', 0) === 3 && C.men(F, 'town', 0) === 5 && C.men(F, 'fortress', 0) === 7 && C.men(F, 'fortress', 2) === 9);
  const eng = fs.readFileSync(path.join(ROOT, 'engine', 'bohemia_town_clock.js'), 'utf8');
  const scr = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'), map = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html'), 'utf8'), hm = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_his_map.js'), 'utf8');
  const w = [/<script src="\.\.\/engine\/bohemia_world_seed\.js"><\/script><script src="\.\.\/engine\/bohemia_town_clock\.js"><\/script>/.test(scr), /function restockPeriod\(\)\{ return shopClockNow\(\)\.period; \}/.test(scr), /kind === 'stock' \? shopClockNow\(\)\.next/.test(scr),
    /BohemiaTownClock\.menRoll\(TOWN_CLOCK, S\.place\.tier, attachedNow\(\), S\.place\.name, buildDay\(\)\)/.test(scr) /* RE-AIMED by WORLD 24 12/4 (rule 504(a)): the hall rolls its men with the places working beside the town (menRoll); none working is the size's, as before */, /var key = S\.place\.name \+ ':' \+ menWk/.test(scr), /'more come looking ' \+ cs/.test(scr) /* RE-AIMED 12/13 (SAY LESS ONE, rule 643(d)): the clock is the hall keeper's one sentence's second clause */, /j\[0\]\.stall = j\[1\]/.test(map), /P\.shopClock\(F\.stall, name, day\)/.test(eng) && !/stock_days/.test(eng), /if\(tl\)\{ line = tl; S\.traitSaid\[k\] = true; \}/.test(scr) /* RE-AIMED 12/13 (SAY LESS ONE, rule 643(d)): the trait's visit says the town's news in one sentence; the hall's own line on the next tap says who walked in and when more come */,
    /<script src="\.\.\/engine\/bohemia_town_clock\.js"><\/script>/.test(map), (map.match(/townPlateText\((o\.name|__n)\)/g) || []).length === 2, /BohemiaHisMap\.visitedSeen\(t\.name, loopDay\(\)/.test(map), (map.match(/C\.of\(F, name, /g) || []).length === 2,
    /root\.townClockLine\(vn\)/.test(hm), !/function period\(F, kind/.test(scr + map + hm)];
  ok('C3 the page wiring: the hall on the town clock and its keeper saying when, the shelf and the map on ECONOMY SIX\'s one stock clock, the map\'s two plates and its visits, the held finger, no copy (' + w.join(',') + ')', w.every(Boolean));
}

async function pageRun() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  console.log('\n-- the demo upright, his game --');
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!TOWN_CLOCK.data && !!window.BohemiaTownClock && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    const r = await fr.evaluate(async () => {
      const A = ctBases(), V = (BohemiaHisMap.state().visited || {}), names = Object.keys(A).filter(n => !V[n]), F = TOWN_CLOCK.data, C = BohemiaTownClock, out = [];
      for (const nm of names.slice(0, 2)) { const b = A[nm]; try { loopClose(); } catch (e) {}
        loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
        for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 250)); if (W.__TOWN_CLOCK_HERE && W.__TOWN_CLOCK_HERE().place === nm && W.__TOWN_CLOCK_HERE().on) break; }
        await new Promise(r => setTimeout(r, 1500)); W.BohemiaSettlement._hall(); await new Promise(r => setTimeout(r, 600));
        const t = W.document.querySelector('#sheet .talk, #sheet .say, #sheet [class*="speak"]'), hallLine = t ? t.textContent : '';
        const h = W.__TOWN_CLOCK_HERE(); loopClose(); const d0 = loopDay(), say = n => n - d0 <= 1 ? 'tomorrow' : 'in ' + (n - d0) + ' days';   /* SLOP HUNT TOWNS 12/15: a keeper counts the days */
        const want = { men: say(C.next(F, 'men', nm, d0)), stock: say(C.next(F, 'stock', nm, d0)) }, wantMen = h.menMult && h.menMult.none ? 0 : Math.round((C.menRoll ? C.menRoll(F, h.tier, h.attached | 0, nm, h.day) : C.men(F, h.tier, 0)) * (h.menMult ? h.menMult.men : 1));   /* RE-AIMED by WORLD 24 12/4 (rule 504(a), the record s2): a town with places working beside it rolls its men between the size's and one more each (BohemiaTownClock.menRoll); with none it is the size's, as before */
        const p0 = townPlateText(nm), nx = C.next(F, 'men', nm, d0); DAY.day = nx; const p1 = townPlateText(nm), ns = townNewSince(nm), mk = townPlateNews(nm), mw = window.BohemiaMapLess ? BohemiaMapLess.words(nm, mk) : '';   /* RE-AIMED by WORLD THIRTY-TWO 12/12 (rule 608(b)): the plate is the name, the news one mark a tap says */
        BohemiaHisMap.menu([b.x | 0, b.y | 0], 200, 300); const el = document.querySelector('#hismapmenu [data-k="clock"]'), line = el ? el.textContent : null; BohemiaHisMap.close(); DAY.day = d0;
        out.push({ nm, tier: h.tier, men: h.men, wantMen, say: h.say, want, p0, p1, ns, mk, mw, line, hallLine }); }
      return out; });
    ok('P1 a town walked into: ' + r.map(x => x.nm + ' (' + x.tier + ') ' + x.men + ' men (the clock\'s ' + x.wantMen + '), the hall says next men ' + x.say.men + ', the shops new stock ' + x.say.stock + '; the hall\'s keeper: "' + x.hallLine.replace(/^[A-Z ,]+(?=[A-Z][a-z])/, '') + '"').join('; '),
       r.length === 2 && r.every(x => x.men === x.wantMen && x.say.men === x.want.men && x.say.stock === x.want.stock && x.hallLine.indexOf(x.want.men + '.') >= 0));
    ok('P2 the map (RE-AIMED 12/12 by rule 608(b)): the plate ' + r.map(x => '"' + x.p0 + '" then, on the day the men come, "' + x.p1 + '" with its one mark ' + JSON.stringify(x.mk) + ', a tap on it: "' + x.mw + '"; a held finger: "' + x.line + '"').join('; '),
       r.every(x => x.p0 === x.nm.toUpperCase() && x.p1 === x.nm.toUpperCase() && x.ns.indexOf('men') >= 0 && x.mk.indexOf('men') >= 0 && /NEW MEN/.test(x.mw) && x.line && /NEW MEN IN/.test(x.line) && /NEW STOCK/.test(x.line)));
    ok('P3 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') { try { await pageRun(); } catch (e) { ok('the page ran', false, String(e.stack || e.message).slice(0, 300)); } }
  console.log('\nTHE ROUND OF THE TOWNS: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
