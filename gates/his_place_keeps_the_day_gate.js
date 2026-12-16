#!/usr/bin/env node
/* HIS PLACE KEEPS THE DAY (HOME DAYS ONE 12/16/26; ask row 1309; Paolo 12/16 on his place's garden card, THE BEDS GOING UP 47 DAYS:
   '47 days for garden bed?'; records/BOHEMIA_HOME_DAYS_ONE_THE_47_DAY_GARDEN_12_16_26.md).
   THE CAUSE, reproduced on the demo: his place lived in its own key and the day clock in the one save; an old tab of the game (his phone
   keeps tabs, the link opened again is a second copy on the same disk) saved its day-3 game over the day-48 one, and his place kept the
   day-48 rank: a 2-day rank read 47. THE FIX: an old tab never writes over a newer game (engine/bohemia_save.js 'stale'; the page reloads
   onto the newest game when he looks at it); his place rides the one save (the map's __HIS_PLACE_RIDES_THE_SAVE__); every timer of his
   place is mended inside its own length once the clock is the game's (BohemiaHome.mend), the repair for a phone already broken; and the
   walk's old house is WALK_HOME (it was a second HOME that wiped his place's record on the map's phoneState).
   S1 mend: a record 45 days ahead of the clock comes back inside every timer's own length (ranks, places, the kennel, the gate, the
      caller, the day he planted); a record that agrees is untouched; with no rank table a rank is left for later. PLANTED: the old
      count (up.day - day) on that record reads 47 and the check is red
   S2 no rank of any thing ever shows more days than its own (every thing, every rank, offsets to 400 days ahead)
   S3 the save: one disk, two tabs. The tab overtaken writes nothing ('stale'), the newest game stays, a third tab opens on it; a lone tab
      saves 60 times and is never stale. PLANTED (window.__SAVE_OLD_TABS_WRITE): the old tab writes and rewinds the game: red
   S4 the shell's copy of the save is the engine file verbatim, and the demo carries the guard and the way home
   S5 the wiring: the snapshot carries his place, the restore adopts it, a change to the place moves the save, the mend runs at both
      restore answers and at the rank table, the walk's house is WALK_HOME (one HOME in the map's file)
   L1 THE OLD TAB on the demo (one phone, three tabs): B left at day 3; A opened on it, played to day 48, THE BEDS paid; B looked at
      again: it writes nothing (the newest save is still day 48) and reloads onto day 48; the link opened again: day 48, the rank 2 days
   L2 HIS PHONE AS IT STANDS: a save from the build before (no place inside it) at the day, under a key whose rank is 47 days off; the
      page opens: the record is mended, 2 days (PLANTED: the same check on the record as it stood: red)
   L3 the garden's card on the glass (that page, a real tap): the rank said once, never 'The garden bed' again after it; GOING UP · 2 DAYS
   L4 THE FIGHT'S REDO: THE BEDS paid, a road fight's bell keeps the save and the place together, the page dies mid-fight, the reopen:
      the day and the place agree
   L5 A NEW GAME (three taps on NEW GAME): the new game's place has no rank of the old one
   P1 PLANTED, the way it was (a second phone: old tabs write, the place rides alone, no mend): L1's tabs bring back day 3 under the
      day-48 rank, 47 days off: red
   node gates/his_place_keeps_the_day_gate.js [--static] [--no-plants] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + x + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const HB = J('records/target/bb/home_base.json');
const H = require(path.join(ROOT, 'engine/bohemia_home.js')); H.setData(HB);
const ROWS = (HB.ranks || {}).things || {}, IDS = Object.keys(ROWS).filter(k => k.charAt(0) !== '_');
const lenOf = (id, to) => Math.max(1, ((ROWS[id].ranks || [])[to - 1] || {}).days | 0 || 1);
/* the one predicate every leg holds: no timer of his place runs ahead of the clock by more than its own length */
const agrees = (rec, day) => { const bad = []; for (const id in (rec && rec.ranks) || {}) { const r = rec.ranks[id]; if (!r || !r.up || !ROWS[id]) continue;
  if ((r.up.day | 0) - day > lenOf(id, r.up.to)) bad.push(id + ' ready ' + r.up.day + ' on day ' + day + ' (' + ((r.up.day | 0) - day) + ' days, its own ' + lenOf(id, r.up.to) + ')');
  if (r.up.at != null && (r.up.at | 0) > day) bad.push(id + ' paid on day ' + r.up.at + ' after day ' + day); }
  ((rec && rec.places) || []).forEach(p => { if ((p.day | 0) > day) bad.push('place ' + p.id + ' day ' + p.day); });
  if (rec && rec.kennel && (rec.kennel.since | 0) > day) bad.push('kennel since ' + rec.kennel.since);
  if (rec && rec.planted && (rec.planted.day | 0) > day) bad.push('planted day ' + rec.planted.day);
  return bad; };

/* ---- S1 ---- */
{ const day = 3, r = H.make('G'); H.plant(r, { x: 1, y: 1 }, 50, { ok: true }); H.rankUp(r, 'garden', 48, 999, true); H.rankUp(r, 'yard', 49, 999, true);
  r.places = [{ id: 'forge', lot: 1, day: 49 }]; r.kennel = { since: 47, ready: 0 }; r.gateLast = 46; r.gate = { name: 'X', line: '', day: 49, until: 51 }; r.calls = { open: { town: 'Church', day: 48 }, seen: -1, no: {}, owed: [] };
  const oldLeft = (r.ranks.garden.up.day | 0) - day, before = agrees(r, day), moved = H.mend(r, day), after = agrees(r, day);
  ok('S1 PLANTED: his card\'s count on a place 45 days ahead of the clock (the old rankOf, up.day - day) reads ' + oldLeft + ' for THE BEDS; the check is red on it: ' + before.length + ' timers ahead', oldLeft === 47 && before.length >= 5, before.slice(0, 3).join('; '));
  const gl = H.rankOf(r, 'garden', day).up.left, yl = H.rankOf(r, 'yard', day).up.left;
  ok('S1 mend: ' + moved.length + ' timers put back (' + moved.map(m => m.what + ' ' + m.was + '->' + m.now).join(', ') + '); THE BEDS ' + gl + ' days, THE DRILL GROUND ' + yl + '; the gate waits ' + (r.gate.until - day) + ' days; nothing left ahead',
    after.length === 0 && gl === 2 && yl === 2 && r.gate.until - day <= 2 && r.calls.open.day <= day && r.gateLast <= day, after.join('; '));
  const g = H.make('OK'); H.plant(g, { x: 1, y: 1 }, 2, { ok: true }); H.rankUp(g, 'garden', 10, 999, true); g.kennel = { since: 9, ready: 1 }; const was = JSON.stringify(g), m2 = H.mend(g, 10);
  const nd = H.make('ND'); H.plant(nd, { x: 1, y: 1 }, 2, { ok: true }); H.rankUp(nd, 'garden', 48, 999, true); H.setData(Object.assign({}, HB, { ranks: null })); const m3 = H.mend(nd, 3); H.setData(HB);
  ok('S1 a place that agrees with its clock is untouched (' + m2.length + ' moved, the record the same); with no rank table yet a rank is left for the mend after it loads (' + m3.filter(x => /^rank/.test(x.what)).length + ' ranks moved)',
    m2.length === 0 && JSON.stringify(g) === was && m3.filter(x => /^rank/.test(x.what)).length === 0); }

/* ---- S2 ---- */
{ const bad = []; let n = 0;
  IDS.forEach(id => [2, 3].forEach(to => { if (!(ROWS[id].ranks || [])[to - 1]) return; [0, 1, 2, 5, 47, 400].forEach(ahead => { const r = H.make('S2'); H.plant(r, { x: 1, y: 1 }, 1, { ok: true });
    r.ranks = r.ranks || {}; r.ranks[id] = { rank: to - 1, up: { to: to, day: 10 + lenOf(id, to) + ahead, paid: 100, at: 10 } }; const o = H.rankOf(r, id, 10); n++; if (!o.up || o.up.left > lenOf(id, to) || o.up.left < 0) bad.push(id + ' ' + to + ' +' + ahead + ': ' + (o.up && o.up.left)); }); }));
  ok('S2 no rank of any thing shows more days than its own: ' + IDS.length + ' things, ' + n + ' records up to 400 days ahead', n >= 60 && bad.length === 0, bad.slice(0, 4).join(', ')); }

/* ---- S3 ---- */
{ const Save = require(path.join(ROOT, 'engine/bohemia_save.js'));
  const disk = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) }; };
  const run = (plant) => { const store = disk(); global.window = plant ? { __SAVE_OLD_TABS_WRITE: true } : {};
    const B = Save.make({ store }); B.probe(); B.load(); B.save({ day: 3 });
    const A = Save.make({ store }); A.probe(); const a0 = A.load(); A.save({ day: 4 }); A.save({ day: 48 });
    const b = B.save({ day: 3, half: 1 }); const C = Save.make({ store }); C.probe(); const c = C.load();
    delete global.window; return { b, opened: a0 && a0.data.day, newest: c && c.data.day, stale: B.stale }; };
  const now = run(false), before = run(true);
  const L = Save.make({ store: disk() }); L.probe(); L.load(); let st = 0; for (let i = 0; i < 60; i++) if (L.save({ day: i }) === 'stale') st++;
  const N = Save.make({ store: disk() }); N.probe(); const nw = N.save({ day: 1 });
  ok('S3 one disk, two tabs: the old tab B (day 3) saves after A played to day 48: B is ' + now.b + ', the newest game a third tab opens is day ' + now.newest + '; a lone tab saves 60 times, stale ' + st + ' times; a tab that never read writes (' + nw + ')',
    now.b === 'stale' && now.newest === 48 && now.stale && st === 0 && nw === 'disk');
  ok('S3 PLANTED (window.__SAVE_OLD_TABS_WRITE, the way it was): the old tab writes (' + before.b + ') and the game a third tab opens is day ' + before.newest + ': the check is red on it', before.b === 'disk' && before.newest === 3); }

/* ---- S4 ---- */
{ const e = fs.readFileSync(path.join(ROOT, 'engine/bohemia_save.js'), 'utf8'), a = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), dm = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_DEMO.html'), 'utf8');
  ok('S4 the shell\'s save is engine/bohemia_save.js verbatim (' + e.length + ' chars), the shell goes home on \'stale\', and the demo carries both',
    a.indexOf(e) >= 0 && /=== 'stale'\)\{ try\{ staleTabGoesHome\(\)/.test(a) && dm.indexOf('AN OLD TAB NEVER WRITES OVER A NEWER GAME') >= 0 && /function staleTabGoesHome\(\)/.test(dm)); }

/* ---- S5 ---- */
{ const c = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
  const snap = c.slice(c.indexOf('function citySnapshot(){'), c.indexOf('function citySnapshot(){') + 9000), rest = c.slice(c.indexOf('function applyRestore(st){'), c.indexOf('function applyRestore(st){') + 9000);
  const sig = c.slice(c.indexOf('function saveSig(){'), c.indexOf('function saveSig(){') + 700), homes = (c.match(/^var HOME\b/mg) || []).length;
  const legs = { 'the snapshot carries his place': /home:\(function\(\)\{ try\{ return homeForSave\(\)/.test(snap), 'the restore adopts it': /homeAdopt\(st\.home\)/.test(rest),
    'a change to his place moves the save': /HOME\.rev/.test(sig) && /function homeSave\(\)\{ HOME\.rev = \(HOME\.rev \| 0\) \+ 1;/.test(c),
    'mended at both restore answers': /RESTORE_ANSWERED=true; try\{ homeMendNow\('restore'\)/.test(c) && /try\{ homeMendNow\('no save'\); \}catch\(_e\)\{\} try\{ bootWake\(\)/.test(c), 'mended at the rank table': /BohemiaHome\.setData\(d\); try \{ homeMendNow\(/.test(c),
    'one HOME in the map\'s file (the walk\'s is WALK_HOME)': homes === 1 && /^var WALK_HOME=null, HOME_KEY=null, LANDED=null;/m.test(c) };
  const no = Object.keys(legs).filter(k => !legs[k]);
  ok('S5 the wiring: ' + Object.keys(legs).join('; '), no.length === 0, no.join(', ')); }

if (process.argv.includes('--static')) { console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0); }

/* ---- the live legs: the demo, a phone held upright ---- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const READ = () => { const r = homeRec(); return { day: DAY.day, rec: r ? JSON.parse(JSON.stringify(r)) : null, slots: ['a', 'b'].map(k => { try { const e = JSON.parse(localStorage.getItem('bohemia_city_save.' + k)); const i = JSON.parse(e.p); return { gen: e.gen, day: i.data.loop && i.data.loop.day, home: !!i.data.home }; } catch (x) { return null; } }) }; };
const SLOTS = () => ['a', 'b'].map(k => { try { const e = JSON.parse(localStorage.getItem('bohemia_city_save.' + k)); const i = JSON.parse(e.p); return { gen: e.gen, day: i.data.loop && i.data.loop.day, home: !!i.data.home }; } catch (x) { return null; } });
const newest = s => (s || []).filter(Boolean).sort((a, b) => b.gen - a.gen)[0] || {};
async function ready(d) { await d.fr.waitForFunction(() => window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap && typeof homeRec === 'function' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED, null, { timeout: 180000 }); await d.page.waitForTimeout(1500); }
async function plant(d) { return d.fr.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; daySync();
  const x0 = city.x, y0 = city.y; let at = null;
  for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
  BohemiaHomeMap.plantAt(at[0], at[1]); const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 3000, 'gate', 'gate', DAY.day);
  BohemiaLotBuild.start(bk, P0, { x: 6, y: 0 }, 'garden', DAY.day, lotHoldFor(BohemiaBetween.mine())); for (const k in bk.lots) bk.lots[k].done = true;
  DAY.day = 3; daySync(); try { lotWake(); } catch (e) {} homeSave(); saveNow('gate: day 3'); return at; }); }
async function crash(...ds) { for (const d of ds) await d.page.goto('chrome://crash').catch(() => {}); await new Promise(r => setTimeout(r, 700)); }
async function cityOf(d) { for (let i = 0; i < 120; i++) { for (const f of d.page.frames()) { if (!/CITY_WORLD/.test(f.url())) continue;
  if (await f.evaluate(() => typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && !!window.BohemiaHomeMap && !!(window.BohemiaHome && BohemiaHome.data())).catch(() => false)) { await d.page.waitForTimeout(1500); return f; } } await d.page.waitForTimeout(1000); } return null; }
/* L1 / P1: one phone, three tabs */
async function theOldTab(arm) {
  const B = await drive.open(Object.assign({ profile: 'phone_portrait', fog: true, engage: false }, arm ? { arm } : {})); await ready(B); await plant(B); await B.page.waitForTimeout(2500);
  const A = await drive.open({ again: B, profile: 'phone_portrait' }); await ready(A);
  const up = await A.fr.evaluate(() => { DAY.day = 48; daySync(); saveNow('gate: A day 48'); return BohemiaHomeMap.rankUp('garden'); }); await A.page.waitForTimeout(3000);
  /* he looks at B and leaves it: the page's blur posts its game to the shell's save (flushState), the way a glance does */
  await B.page.bringToFront().catch(() => {}); await B.fr.evaluate(() => { window.dispatchEvent(new Event('blur')); }).catch(() => null); await B.page.waitForTimeout(4000);
  const slots = await A.page.evaluate(SLOTS).catch(() => null);
  const bf = await cityOf(B), bNow = bf ? await bf.evaluate(READ).catch(() => null) : null, went = await B.page.evaluate(() => (performance.getEntriesByType('navigation')[0] || {}).type).catch(() => null);
  await crash(A, B); const O = await drive.open({ again: B, profile: 'phone_portrait' }); await ready(O); const re = await O.fr.evaluate(READ);
  return { up, slots, bNow, went, re, O, B }; }
(async () => {
  let O = null, Bk = null;
  try {
    /* ---- L1 ---- */
    const L1 = await theOldTab(null); O = L1.O; Bk = L1.B;
    const g1 = L1.re.rec && L1.re.rec.ranks && L1.re.rec.ranks.garden, a1 = agrees(L1.re.rec, L1.re.day);
    ok('L1 THE OLD TAB: THE BEDS paid in A on day 48 (ready ' + (L1.up && L1.up.ready) + '); B, left at day 3, looked at: the newest save is day ' + newest(L1.slots).day + ', B ' + (L1.went === 'reload' ? 'reloaded itself' : 'did not reload') + ' onto day ' + (L1.bNow && L1.bNow.day) + '; the link again: day ' + L1.re.day + ', the rank ready day ' + (g1 && g1.up && g1.up.day) + ' (' + (g1 && g1.up ? g1.up.day - L1.re.day : '?') + ' days)',
      !!(L1.up && L1.up.ok) && newest(L1.slots).day === 48 && L1.went === 'reload' && L1.bNow && L1.bNow.day === 48 && L1.re.day === 48 && g1 && g1.up && g1.up.day - L1.re.day === 2 && a1.length === 0, a1.join('; '));
    /* ---- L2 ---- */
    const brk = await O.fr.evaluate(() => { window.__HOME_RIDES_ALONE = true; const r = homeRec(); r.ranks.garden.up.day = DAY.day + 47; r.ranks.garden.up.at = DAY.day + 45; homeSave(); saveNow('gate: his phone');
      return { day: DAY.day, key: JSON.parse(localStorage.getItem('bohemia.home.v1')) }; });
    await O.page.waitForTimeout(3000); const was = agrees(brk.key, brk.day);
    ok('L2 PLANTED: his phone as it stands, before the page opens: the save at day ' + brk.day + ' with no place in it, his place\'s key ' + (brk.key.ranks.garden.up.day - brk.day) + ' days ahead: the check is red on it', was.length >= 1 && brk.key.ranks.garden.up.day - brk.day === 47, was.join('; '));
    await crash(O); O = await drive.open({ again: Bk, profile: 'phone_portrait' }); await ready(O);
    const L2 = await O.fr.evaluate(READ), mended = await O.fr.evaluate(() => window.__HOME_MENDED || null), g2 = L2.rec.ranks.garden, a2 = agrees(L2.rec, L2.day);
    ok('L2 the page opens on it: day ' + L2.day + ', THE BEDS ready day ' + g2.up.day + ' (' + (g2.up.day - L2.day) + ' days), mended silently (' + JSON.stringify(mended && mended.map(m => m.why)) + '), its key the same', a2.length === 0 && g2.up.day - L2.day === 2 && !!mended && JSON.parse(await O.page.evaluate(() => localStorage.getItem('bohemia.home.v1'))).ranks.garden.up.day === g2.up.day, a2.join('; '));
    /* ---- L3 ---- */
    await O.fr.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
    let sf = null; for (let i = 0; i < 90 && !sf; i++) { await O.page.waitForTimeout(400); for (const x of O.page.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { sf = x; break; } }
    let card = null;
    if (sf) { for (let i = 0; i < 40; i++) { if (await sf.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await O.page.waitForTimeout(250); }
      await O.page.waitForTimeout(1500);
      const key = await sf.evaluate(() => { const bk = window.parent.lotBookFor(window.parent.BohemiaBetween.mine()); for (const k in bk.lots) if (bk.lots[k].id === 'garden') return 'h' + parseInt(k, 10); return null; });
      for (let t = 0; t < 3 && key && !card; t++) { const w = await sf.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? { x: x.x, y: x.y } : null; }, key);
        if (w) { const fb = await (await sf.frameElement()).boundingBox(); await O.page.touchscreen.tap(fb.x + w.x, fb.y + w.y); }
        for (let i = 0; i < 15 && !card; i++) { await O.page.waitForTimeout(200); card = await sf.evaluate(() => { const b = document.getElementById('sbody'); if (!(BohemiaSettlement.state && BohemiaSettlement.state.open) || !b.querySelector('.act')) return null;
          const r = b.querySelector('.act.hrank'); return { say: (window.__HOME_THING || {}).line || '', text: b.textContent.replace(/\s+/g, ' '), rank: r ? r.textContent.replace(/\s+/g, ' ').trim() : null }; }).catch(() => null); } } }
    ok('L3 the garden\'s card on the glass (a real tap): "' + (card && card.text.slice(0, 140)) + '": the rank said once, GOING UP 2 DAYS',
      !!card && /Garden bed, rank I\./i.test(card.text) && !/rank I\.\s*The garden bed/i.test(card.text) && (card.text.match(/garden bed/gi) || []).length === 1 && /GOING UP\s*·?\s*2 DAYS/i.test(card.rank || ''), card && card.rank);
    /* ---- L4 ---- */
    await O.fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await O.page.waitForTimeout(2500);
    const ff = await drive.roadFightOffTheTown(O, null, 90000);
    const bell = await O.page.evaluate(() => { const R = BohemiaFightStart.read(); if (!R) return null; const h = R.keys['bohemia.home.v1'] ? JSON.parse(R.keys['bohemia.home.v1']) : null;
      const sl = ['bohemia_city_save.a', 'bohemia_city_save.b'].map(k => { try { const e = JSON.parse(R.keys[k]); const i = JSON.parse(e.p); return { gen: e.gen, day: i.data.loop.day, home: !!i.data.home }; } catch (x) { return null; } }); return { home: h, slots: sl }; });
    await crash(O); O = await drive.open({ again: Bk, profile: 'phone_portrait' }); await ready(O);
    const L4 = await O.fr.evaluate(READ), red = await O.page.evaluate(() => window.__FIGHT_START_RESTORED || null), a4 = agrees(L4.rec, L4.day);
    ok('L4 THE FIGHT\'S REDO: the bell (' + (ff ? 'a road fight up' : 'NO FIGHT') + ') keeps the save (day ' + (bell && newest(bell.slots).day) + ', his place inside: ' + (bell && newest(bell.slots).home) + ') and his place\'s key together; the page dies mid-fight; the reopen (the bell put back: ' + !!red + '): day ' + L4.day + ', the place agrees',
      !!ff && !!bell && newest(bell.slots).home === true && !!bell.home && !!red && a4.length === 0 && L4.day === newest(bell.slots).day, a4.join('; '));
    /* ---- L5 ---- */
    await O.page.evaluate(() => { BOH_TITLE.show(); }); for (let i = 0; i < 3; i++) { await O.page.evaluate(() => BOH_TITLE.act('new')).catch(() => {}); await O.page.waitForTimeout(1000); }
    await O.page.waitForTimeout(5000); await O.page.close().catch(() => {}); O = await drive.open({ again: Bk, profile: 'phone_portrait' }); await ready(O);
    const L5 = await O.fr.evaluate(() => { const r = homeRec(); return { day: DAY.day, planted: !!r.planted, ranks: Object.keys(r.ranks || {}).filter(k => r.ranks[k] && (r.ranks[k].up || r.ranks[k].rank > 1)) }; });
    ok('L5 A NEW GAME (three taps): day ' + L5.day + ', his place ' + (L5.planted ? 'planted' : 'not planted yet') + ', no rank of the old game (' + L5.ranks.join(',') + ')', !L5.planted && L5.ranks.length === 0 && L5.day <= 2);
    await O.close(); O = null;
    /* ---- P1 ---- */
    if (!process.argv.includes('--no-plants')) {
      const P = await theOldTab('window.__SAVE_OLD_TABS_WRITE = true; window.__HOME_RIDES_ALONE = true; window.__HOME_NO_MEND = true;');
      const ap = agrees(P.re.rec, P.re.day), gp = P.re.rec && P.re.rec.ranks.garden;
      ok('P1 PLANTED, the way it was (old tabs write, his place rides alone, no mend): B\'s day-3 save became the newest (' + newest(P.slots).day + '), the link again opens day ' + P.re.day + ' under THE BEDS ready day ' + (gp && gp.up && gp.up.day) + ' (' + (gp && gp.up ? gp.up.day - P.re.day : '?') + ' days, his card): the check is red on it',
        newest(P.slots).day === 3 && P.re.day === 3 && gp && gp.up && gp.up.day - P.re.day === 47 && ap.length >= 1, ap.join('; '));
      await P.O.close().catch(() => {});
    }
  } catch (e) { ok('the live legs ran', false, String(e).slice(0, 300)); }
  try { if (O) await O.close(); } catch (e) {}
  console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0);
})();
