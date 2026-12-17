/* HE COMES BACK EXACTLY  (EXACT ONE 12/17/26, VAMILY rule 670(h), ask row 1324)

   PAOLO 12/17, after BUILD 12/17a rebuilt his two fault veterans' numbers: 'Why cant their stats stay exactly the same??? Moving forward
   man wtf'. A MAN LET GO COMES BACK WITH EXACTLY THE NUMBERS HE LEFT WITH: the nights in the shelter line no longer thin him (the price, 2
   plus 2 a night, and the 10-night limit stay); his stats, stars, level, XP, perks, points, trait, wounds, mood and the gear on him are
   given back untouched; a man already taken back thinner gets the drop back once. MEASURED on his late save before the fix
   (records/BOHEMIA_EXACT_ONE_HE_COMES_BACK_EXACTLY_12_17_26.md): one night took a point of health and of endurance, the knife his hire row
   held at the post went on his empty hand from nothing, and the armour and helmet he wore stayed in the stash.
   The fix: engine/bohemia_shelter_line.js (thin() gone; rebuild exact; fromStash; thinOwed and markThinBack), slices/BOHEMIA_ROSTER_SCREEN.html
   (the let-go keeps what went to the stash; every slot laid back as his record says; __THE_HUNGER_GIVEN_BACK__), the hall card's 'Thinner'
   line gone (slices/BOHEMIA_SETTLEMENT_SCREEN.html), the hunger gone from records/target/bb/shelter_line.json.

   HEADLESS, the engine on a store of its own:
     E1 EVERY FIELD: a kept man let go and taken back after 0, 1 and 9 nights, from his own town's hall and another's: his record in the
        hire row is every field he left with (the eight stats, stars, level, XP, perks, points, trait, traits, the wound, the scars, his
        rolls, his tally, the gear he walked off in); the hire row says the same man (perks, scars, gear by id: what the fight reads)
     E2 THE STASH: his pieces the let-go put in the stash are back on him and out of the stash, nothing doubled; a piece the company sold
        stays gone; the keeper says he took his gear back
     E3 THE THINNING IS GONE: no thin(), no hunger in the engine, its copies or the file, no 'Thinner' word; 9 nights take nothing
     E4 THE OLD SAVE: a man BUILD 12/16q to 12/17a took back thinner gets the drop back ONCE, read from the purse's shelter line, from a
        copy of him from before he left, or from his last fight in the company book; the mark on his record stops a second time, the mark
        on his hire row stops it too and makes its numbers whole; a man taken back by this build, a fault's man and a man never thinned:
        never touched
     E5 THE FIGHT'S HAND-OVER: before the crew screen keeps him, the company list the map hands the fight gives him from his hire row with
        his numbers, level, perks, scars and the gear on him (MEASURED before: his perks missing, so the fight picked him some, and his
        post's knife)
   PLANTED (headless): P1 a field changed by the trip (__PLANT_KEPT_TRIP_CHANGES): E1 red; P2 the thinning back (__PLANT_THIN_BACK): E1,
     E3 and E5 red; P3 the repair's mark ignored (__PLANT_THIN_TWICE): E4 red.
   LIVE, the demo from his late save (day 52, 44,000 batteries, nine hired veterans), every press a finger (the mouse on the laptop):
   THE ROAD KNIGHT made whole (a perk bought, XP, a scar, a trait, his mood moved, a knife in his hire row, a weapon, armour and a helmet on
   him), DISMISS, NOTHING, the nights pass, a hall, TAKE BACK, the crew screen (tools/bohemia_exact_one_let_go_and_back.js):
     L1 every field of him on the crew screen the same as before he was let go
     L2 the crew screen closed and opened again: nothing moves
     L3 the game saved and opened again on the same phone (CONTINUE): nothing moves
     L4 nobody else in the company moved (stars, numbers, level, XP, perks, points)
     L5 the hall's card says no 'Thinner'; TAKE BACK took 2 + 2 a night
     L6 the stash: his pieces out of it and on him, nothing doubled
     L7 nothing thrown
     L8 THE OLD SAVE on the phone upright: a man taken back thinner the old way gets the drop back on the crew screen once; opened again,
        never twice; his hire row marked
   the phone upright 0 nights his own hall, on its side 1 night another town's hall (the stash full: he walks off in his gear), 1920x1080
   9 nights another town's hall; PLANTED live (the phone upright): __PLANT_THIN_BACK turns L1 red.
   node gates/he_comes_back_exactly_gate.js [profile ...] [--headless] [--old] [--plant] [--no-walk] */
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const RED = [];
const ok = (m, g, x) => { g ? pass++ : (fail++, RED.push(m)); console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 360) + ']' : '')); return g; };
const J = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/shelter_line.json'), 'utf8'));
const price = (n) => (J.owe.first_night | 0) + (J.owe.per_night | 0) * n;
const PLANTS = ['__PLANT_KEPT_TRIP_CHANGES', '__PLANT_THIN_BACK', '__PLANT_THIN_TWICE'];

function fresh(plant) {
  const mem = {};
  global.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; }, _mem: mem };
  global.window = global; PLANTS.forEach(k => { delete global[k]; }); delete global.purseGet;
  if (plant) global['__PLANT_' + plant] = true;
  delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_shelter_line.js'))];
  return require(path.join(ROOT, 'engine/bohemia_shelter_line.js'));
}
const put = (k, v) => localStorage.setItem(k, JSON.stringify(v)), get = k => JSON.parse(localStorage.getItem(k) || 'null');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const KNIFE = { id: 'rondel_dagger', kind: 'weapon', name: 'Rondel Dagger', cls: 'dagger' }, VEST = { id: 'noble_tunic', kind: 'body', name: 'Noble Tunic', dur: 33 }, HAT = { id: 'hunter_s_hat', kind: 'head', name: "Hunter's Hat", dur: 21 };
function keptMan() {
  return { name: 'THE ROAD KNIGHT', look: 'person_town_5', bgId: 'hedge_knight', level: 9, xp: 9333, points: 7, perks: ['dodge', 'colossus'],
    stats: { hp: 68, fatigue: 105, resolve: 42, initiative: 98, melee_skill: 65, ranged_skill: 36, melee_defense: 7, ranged_defense: 4 },
    stars: { melee_skill: 2, fatigue: 2, initiative: 3 }, trait: { id: 'iron_jaw', name: 'Iron Jaw', says: 'Takes a punch.', line: '' }, traits: ['iron_jaw'],
    gear: { off: { id: 'car_door', kind: 'shield', name: 'Car Door', dur: 40 } }, hurt: { days: 4, of: 9 }, mark: { id: 'broken_knee', name: 'Broken Knee' }, marks: [{ id: 'broken_knee', name: 'Broken Knee' }],
    rolls: [], tally: { fights: 12, kills: 9 }, hired: true, stashed: { main: KNIFE, body: VEST, head: HAT } };
}

function headless(plant) {
  const tag = plant ? 'PLANT ' + plant + ' ' : '';
  console.log('\nHEADLESS' + (plant ? '  PLANT ' + plant : '') + ' (engine/bohemia_shelter_line.js)');
  /* E1 + E2 EVERY FIELD, THE STASH */
  for (const [nights, hall] of [[0, 'CHURCH'], [1, 'MOB'], [9, 'CHURCH'], [9, 'MOB']]) {
    const S = fresh(plant), k = keptMan();
    put('bohemia.walked.v1', [{ name: k.name, look: k.look, dismissed: true, day: 52, why: 'let go', kept: k, line: { town: 'CHURCH', since: 52 },
      hiredRow: { name: k.name, background: 'hedge_knight', level: 9, hid: 'hk', gear: { main: 'dagger', off: null, body: null, head: null }, trait: k.trait } }]);
    put('bohemia.bag.v1', [{ id: 'knife', kind: 'weapon', name: 'Knife' }, Object.assign({ keep: true }, KNIFE), Object.assign({ keep: true }, VEST), { id: 'crowbar', kind: 'weapon', name: 'Crowbar' }]);   /* his helmet the company sold */
    const tb = S.takeBack(k.name, 52 + nights, hall), d = tb && tb.def, c = d && d.climb, bag = get('bohemia.bag.v1') || [];
    const want = { level: 9, xp: 9333, points: 7, perks: k.perks, stats: k.stats, hurt: k.hurt, mark: k.mark, marks: k.marks, rolls: [], tally: k.tally };
    const bad = !c ? ['no record'] : Object.keys(want).filter(f => !same(c[f], want[f]));
    if (d && !same(d.stars, k.stars)) bad.push('stars'); if (d && !same(d.trait, k.trait)) bad.push('trait'); if (d && !same(d.traits, k.traits)) bad.push('traits');
    if (d && !same(d.stats, k.stats)) bad.push('the hire row\'s stats'); if (d && d.level !== 9) bad.push('the hire row\'s level');
    ok(tag + 'E1 ' + nights + ' night(s), ' + (hall === 'CHURCH' ? 'his own town\'s hall' : 'another town\'s hall') + ': every field of him exactly as he left (stats, stars, level, XP, perks, points, trait, wound, scars, tally)', bad.length === 0, bad.join(', ') + ' ' + JSON.stringify(c && c.stats));
    ok(tag + 'E1 ' + nights + ' night(s): the hire row says the same man (perks, scars, the gear on him by id; never the knife he held at the post)', !!d && same(d.perks, k.perks) && same(d.marks, k.marks) && same(d.gear, { main: 'rondel_dagger', off: 'car_door', body: 'noble_tunic', head: null }), JSON.stringify(d && { perks: d.perks, gear: d.gear }));
    ok(tag + 'E1 ' + nights + ' night(s): he paid ' + price(nights) + ' (2 + 2 a night)', !!tb && tb.owes === price(nights) && tb.nights === nights && !!d.backFrom && d.backFrom.nights === nights, JSON.stringify(tb && [tb.owes, d.backFrom]));
    ok(tag + 'E2 ' + nights + ' night(s): his knife and vest out of the stash and on him as they went in, the shield he walked off in, the sold helmet gone; nothing doubled',
      !!c && same(c.gear.main, KNIFE) && same(c.gear.body, VEST) && same(c.gear.off, k.gear.off) && !c.gear.head && bag.length === 2 && bag.every(x => x.id !== 'rondel_dagger' && x.id !== 'noble_tunic') && same(c.fromStash, ['main', 'body']) && /took his gear back out of the stash/.test(tb.words),
      JSON.stringify({ gear: c && c.gear, bag: bag.map(x => x.id), words: tb && tb.words }));
  }
  /* E5 THE FIGHT'S HAND-OVER before the crew screen has kept him: the company list (engine/bohemia_hire_lock.js company, what the map
     hands the fight) gives him from his hire row: his numbers, level, perks, scars and the gear on him, never his post's kit */
  { const S = fresh(plant), k = keptMan();
    put('bohemia.walked.v1', [{ name: k.name, look: k.look, dismissed: true, day: 52, why: 'let go', kept: k, line: { town: 'CHURCH', since: 52 }, hiredRow: { name: k.name, background: 'hedge_knight', level: 9, gear: { main: 'dagger' } } }]);
    put('bohemia.bag.v1', [Object.assign({ keep: true }, KNIFE), Object.assign({ keep: true }, VEST), Object.assign({ keep: true }, HAT)]);
    S.takeBack(k.name, 53, 'MOB');
    delete global.BohemiaHireLock; vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'engine/bohemia_hire_lock.js'), 'utf8'), { filename: 'bohemia_hire_lock.js' });
    const c = (global.BohemiaHireLock.company([{ name: 'YOU' }], null) || []).find(x => x.name === k.name);
    ok(tag + 'E5 the fight\'s hand-over before the crew screen keeps him: his numbers, level, perks, scars and the gear on him', !!c && same(c.stats, k.stats) && c.level === 9 && same(c.perks, k.perks) && same(c.marks, k.marks) && same(c.gear, { main: 'rondel_dagger', off: 'car_door', body: 'noble_tunic', head: 'hunter_s_hat' }) && same(c.traits, k.traits), JSON.stringify(c && { stats: c.stats, perks: c.perks, gear: c.gear }));
    delete global.BohemiaHireLock; }
  /* E3 THE THINNING IS GONE */
  { const S = fresh(plant), R = S.rules();
    ok(tag + 'E3 no thin(), no hunger in the engine, its copies or the file, no \'Thinner\' word', typeof S.thin === 'undefined' && !R.hunger && !J.hunger && !J.words.thin && !R.words.thin && !/thinner|hunger/i.test(JSON.stringify(J.words)), JSON.stringify(Object.keys(J)));
    const k = keptMan(); delete k.stashed;
    put('bohemia.walked.v1', [{ name: k.name, look: k.look, dismissed: true, day: 40, why: 'let go', kept: k, line: { town: 'CHURCH', since: 40 }, hiredRow: { name: k.name, level: 9 } }]);
    const card = S.all(49, 'CHURCH')[0] || {}, tb = S.takeBack(k.name, 49, 'CHURCH');
    ok(tag + 'E3 nine nights take nothing: the card carries no thinning, health ' + k.stats.hp + ' and endurance ' + k.stats.fatigue + ' come back', !('thin' in card) && card.nights === 9 && !!tb && tb.def.climb.stats.hp === k.stats.hp && tb.def.climb.stats.fatigue === k.stats.fatigue && tb.def.stats.hp === k.stats.hp, JSON.stringify(tb && tb.def.climb.stats)); }
  /* E4 THE OLD SAVE */
  const THIN = { hp: 62, fatigue: 99, resolve: 42, initiative: 98, melee_skill: 65, ranged_skill: 36, melee_defense: 7, ranged_defense: 4 };   /* 6 nights' old hunger off his 68 and 105 */
  const oldRow = () => ({ name: 'THE ROAD KNIGHT', background: 'hedge_knight', level: 9, hid: 'hk', hired: true, back: 58, stats: Object.assign({}, THIN), stars: { melee_skill: 2 },
    climb: { xp: 9333, level: 9, points: 7, perks: ['dodge'], stats: Object.assign({}, THIN), gear: null, hurt: null, mark: null, marks: null, rolls: [], tally: null } });
  const SRC = [
    ['the purse\'s shelter line (9 nights paid 20: six at most)', () => { global.purseGet = () => ({ entries: [{ amount: -price(9), reason: 'shelter:THE ROAD KNIGHT', ref: 'CHURCH', day: 58 }] }); }, 6, /purse/],
    ['a copy of him from before he left (the bell\'s)', () => { put('bohemia.fight.start.v1', { keys: { 'bohemia.climb.v1': JSON.stringify({ 'THE ROAD KNIGHT': { level: 9, stats: Object.assign({}, THIN, { hp: 68, fatigue: 105 }) } }) } }); }, 6, /bell/],
    ['his last fight in the company book (day 55, back on 58: 3 nights)', () => { put('bohemia.book.v1', { fought: [{ d: 30, n: ['YOU', 'THE ROAD KNIGHT'] }, { d: 55, n: ['YOU', 'THE ROAD KNIGHT'] }, { d: 60, n: ['YOU', 'THE ROAD KNIGHT'] }] }); }, 3, /company book/]];
  for (const [what, seed, drop, from] of SRC) {
    const S = fresh(plant); seed(); put('bohemia.hired.v1', [oldRow()]);
    const def = get('bohemia.hired.v1')[0], m = { name: 'THE ROAD KNIGHT', hired: true, level: 9, stats: Object.assign({}, THIN) };
    const paid = S.thinOwed(m, def);
    ok(tag + 'E4 the old save, read from ' + what + ': ' + drop + ' back on health and endurance, once', paid && m.stats.hp === THIN.hp + drop && m.stats.fatigue === THIN.fatigue + drop && m.stats.melee_skill === THIN.melee_skill && !!m.thinBack && m.thinBack.hp === drop && from.test(m.thinBack.from), JSON.stringify({ paid, stats: m.stats, mark: m.thinBack }));
    const was = JSON.stringify(m.stats), again = S.thinOwed(m, def);
    ok(tag + 'E4 ' + what + ': the same load again gives nothing (the mark on his record)', !again && JSON.stringify(m.stats) === was, JSON.stringify({ again, stats: m.stats }));
    S.markThinBack(m.name, m.thinBack); const h1 = get('bohemia.hired.v1')[0];
    const m2 = { name: 'THE ROAD KNIGHT', hired: true, level: 9, stats: JSON.parse(was) }, again2 = S.thinOwed(m2, h1);
    ok(tag + 'E4 ' + what + ': his hire row marked once and made whole; the next load (a record without the mark) gives nothing', !!h1.thinBack && h1.climb.stats.hp === THIN.hp + drop && h1.stats.fatigue === THIN.fatigue + drop && !again2 && JSON.stringify(m2.stats) === was && !S.markThinBack(m.name, { hp: 9, fatigue: 9 }) && get('bohemia.hired.v1')[0].climb.stats.hp === THIN.hp + drop, JSON.stringify({ mark: h1.thinBack, again2, row: h1.climb.stats.hp }));
  }
  { const S = fresh(plant); global.purseGet = () => ({ entries: [{ amount: -price(9), reason: 'shelter:THE ROAD KNIGHT' }] });
    const neu = Object.assign(oldRow(), { backFrom: { nights: 9, owes: price(9), day: 58 } }), fault = Object.assign(oldRow(), { fault: true }), found = Object.assign(oldRow(), { found: 'bohemia.climb.v1' }), never = Object.assign(oldRow(), { back: undefined });
    const got = [neu, fault, found, never].map(def => { const m = { name: 'THE ROAD KNIGHT', hired: true, level: 9, stats: Object.assign({}, THIN) }; return S.thinOwed(m, def) || m.stats.hp !== THIN.hp; });
    ok(tag + 'E4 never touched: a man taken back by this build (backFrom), a fault\'s man, a found man, a man never in a line', got.every(x => !x), JSON.stringify(got)); }
  delete global.localStorage; delete global.window; delete global.purseGet; PLANTS.forEach(k => { delete global[k]; });
}

async function live(profile, cs, plant) {
  console.log('\n' + profile + ' ' + JSON.stringify(cs) + (plant ? '  PLANT ' + plant : ''));
  const W = require(path.join(ROOT, 'tools/bohemia_exact_one_let_go_and_back.js'));
  const OUT = path.join(ROOT, 'records/target/exact_one'); fs.mkdirSync(OUT, { recursive: true });
  const tag = profile + (plant ? ' ' + plant : '') + ' ' + cs.nights + 'n ' + cs.hall;
  const [r] = await W.walk(profile, [cs], { shots: plant ? null : OUT, plant: plant || null });
  if (r.err) { ok(tag + ' the walk ran', false, r.err); return r; }
  ok(tag + ' L1 every field of him on the crew screen the same as before he was let go', !!r.before && !!r.after && r.diffs.after.length === 0, JSON.stringify(r.diffs.after));
  ok(tag + ' L2 the crew screen opened again: nothing moves', !!r.again && r.diffs.again.length === 0, JSON.stringify(r.diffs.again));
  ok(tag + ' L3 the game saved and opened again (' + (r.reloadVia || '?') + '): nothing moves', !!r.reload && r.diffs.reload.length === 0, JSON.stringify(r.diffs.reload));
  ok(tag + ' L4 nobody else in the company moved', Array.isArray(r.others) && r.others.length === 0 && Object.keys(r.othersBefore || {}).length > 8, JSON.stringify((r.others || []).slice(0, 4)));
  ok(tag + ' L5 the hall\'s card says no \'Thinner\'; TAKE BACK took ' + price(cs.nights), !!r.card && !/thinner/i.test(r.card) && (r.bats0 - r.bats1) === price(cs.nights), JSON.stringify([r.card, r.bats0 - r.bats1]));
  const cnt = (a, id) => (a || []).filter(x => x === id).length, mine = Object.values(r.before && r.before.gear || {}).filter(Boolean);
  const stashOk = cs.stash === 'full' ? (r.bagAfter || []).length === (r.bagLeft || []).length : mine.every(id => cnt(r.bagAfter, id) === cnt(r.bagLeft, id) - 1) && (r.bagAfter || []).length === (r.bagLeft || []).length - mine.length;
  ok(tag + ' L6 the stash: his pieces out of it and on him, nothing doubled', stashOk && !!r.after && same(r.after.gear, r.before.gear), JSON.stringify({ left: (r.bagLeft || []).length, after: (r.bagAfter || []).length, gear: r.after && r.after.gear }));
  ok(tag + ' L7 nothing thrown', r.errs.length === 0, JSON.stringify(r.errs.slice(0, 3)));
  return r;
}

/* L8 THE OLD SAVE live: a man taken back thinner the old way (hire row back, his record rode in it, no backFrom; his crew-screen record
   thinned), his last fight in the company book three nights before the take-back */
async function liveOld(profile) {
  console.log('\n' + profile + '  THE OLD SAVE');
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { openCrew } = require(path.join(ROOT, 'tools/bohemia_open_the_crew.js'));
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const NM = 'NICO ARRIAGA', THIN = { hp: 58, fatigue: 97, resolve: 44, initiative: 101, melee_skill: 70, ranged_skill: 41, melee_defense: 12, ranged_defense: 9 };
  const mouse = profile === 'widescreen' || profile === 'laptop', errs = [];
  let d; try { d = await drive.open({ profile, fog: false, engage: false, arm }); } catch (e) { ok(profile + ' L8 the demo opened', false, String(e).slice(0, 160)); return; }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([NM, T]) => {
      const climb = { xp: 6000, level: 8, points: 3, perks: ['dodge'], stats: T, gear: { main: null, off: null, body: null, head: null }, hurt: null, mark: null, marks: null, rolls: [], tally: null };
      localStorage.setItem('bohemia.hired.v1', JSON.stringify([{ name: 'THE BLADE', background: 'swordmaster', level: 8 }, { name: 'OLD SARGE', background: 'retired_soldier', level: 8 },
        { name: NM, look: 'person_town_4', background: 'brawler', level: 8, hid: 'hnico', hired: true, back: 52, stats: Object.assign({}, T), stars: { melee_skill: 2, hp: 1 }, climb }]));
      const c = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}') || {}; c[NM] = Object.assign({ dead: false }, climb, { stats: Object.assign({}, T) }); localStorage.setItem('bohemia.climb.v1', JSON.stringify(c));
      const b = JSON.parse(localStorage.getItem('bohemia.book.v1') || '{}') || {}; b.fought = (b.fought || []).concat([{ d: 40, n: ['YOU', NM] }, { d: 49, n: ['YOU', NM] }]); localStorage.setItem('bohemia.book.v1', JSON.stringify(b));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 53; loopSettleBats(44000, 'late save');
    }, [NM, THIN]);
    await page.waitForTimeout(2500);
    const openIt = async () => { const who = await openCrew(page, fr, { mouse }); if (!who) await fr.evaluate(() => { if (window.BohemiaCrewDoor && !BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.open(); });
      let rf = null; for (let i = 0; i < 160 && !rf; i++) { for (const f of page.frames().filter(f => /ROSTER_SCREEN/.test(f.url()))) { if (await f.evaluate((n) => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.some(m => m.name === n)), NM).catch(() => false)) { rf = f; break; } } if (!rf) await page.waitForTimeout(250); }
      if (rf) await page.waitForTimeout(1500); return rf; };
    const close = async () => { await page.evaluate(() => { const b = document.querySelector('#bohphone .crewp .cdone'); if (b) b.click(); }); await page.waitForTimeout(1500); await fr.evaluate(() => { try { if (window.BohemiaCrewDoor && BohemiaCrewDoor.isOpen && BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.close && BohemiaCrewDoor.close(); } catch (e) {} }); await page.waitForTimeout(700); };
    const rf = await openIt(); if (!rf) throw new Error('no crew screen');
    const a = await rf.evaluate((n) => { const m = BohemiaRosterScreen.state.crew.find(x => x.name === n); return { stats: Object.assign({}, m.stats), mark: m.thinBack || null, paid: window.__THIN_BACK || null }; }, NM);
    await page.waitForTimeout(800);
    const row1 = await fr.evaluate((n) => (JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]') || []).find(h => h.name === n) || null, NM);
    ok(profile + ' L8 the old save: the 3 nights from his last fight given back on the crew screen (health ' + THIN.hp + ' -> ' + (THIN.hp + 3) + ', endurance ' + THIN.fatigue + ' -> ' + (THIN.fatigue + 3) + '), nothing else moved',
      a.stats.hp === THIN.hp + 3 && a.stats.fatigue === THIN.fatigue + 3 && Object.keys(THIN).every(k => k === 'hp' || k === 'fatigue' || a.stats[k] === THIN[k]) && !!a.mark, JSON.stringify(a));
    ok(profile + ' L8 his hire row marked and made whole', !!row1 && !!row1.thinBack && row1.climb.stats.hp === THIN.hp + 3 && row1.stats.hp === THIN.hp + 3, JSON.stringify(row1 && { mark: row1.thinBack, hp: row1.climb.stats.hp }));
    await close(); const rf2 = await openIt();
    const b = rf2 ? await rf2.evaluate((n) => { const m = BohemiaRosterScreen.state.crew.find(x => x.name === n); return { stats: Object.assign({}, m.stats) }; }, NM) : null;
    ok(profile + ' L8 opened again: never twice', !!b && same(b.stats, a.stats), JSON.stringify(b));
    ok(profile + ' L8 nothing thrown', errs.length === 0, JSON.stringify(errs.slice(0, 3)));
  } catch (e) { ok(profile + ' L8 the walk ran', false, String(e.stack || e).slice(0, 300)); }
  try { await d.close(); } catch (e) {}
}

(async () => {
  const args = process.argv.slice(2), profs = args.filter(a => !a.startsWith('--'));
  headless();
  const legs = { KEPT_TRIP_CHANGES: ['E1'], THIN_BACK: ['E1', 'E3', 'E5'], THIN_TWICE: ['E4'] }, bit = {};
  for (const P of Object.keys(legs)) { const pp = pass, ff = fail, r0 = RED.length; headless(P); const reds = RED.slice(r0); pass = pp; fail = ff; RED.length = r0;
    bit[P] = legs[P].every(l => reds.some(m => m.indexOf(' ' + l + ' ') >= 0)); console.log('  (planted ' + P + ': ' + reds.length + ' red)'); }
  ok('P1 a field changed by the trip turns E1 red', bit.KEPT_TRIP_CHANGES);
  ok('P2 the thinning back turns E1, E3 and E5 red', bit.THIN_BACK);
  ok('P3 the repair\'s mark ignored turns E4 red', bit.THIN_TWICE);
  if (args.includes('--headless')) { console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
  const CASES = { phone_portrait: { nights: 0, hall: 'own', stash: 'room' }, phone_landscape: { nights: 1, hall: 'other', stash: 'full' }, widescreen: { nights: 9, hall: 'other', stash: 'room' } };
  if (!args.includes('--no-walk')) for (const p of (profs.length ? profs : Object.keys(CASES))) await live(p, CASES[p] || CASES.phone_portrait);
  if (!profs.length || args.includes('--old')) await liveOld('phone_portrait');
  if (!profs.length || args.includes('--plant')) {
    const pp = pass, ff = fail, r0 = RED.length; await live('phone_portrait', { nights: 1, hall: 'own', stash: 'room' }, 'THIN_BACK'); const reds = RED.slice(r0); pass = pp; fail = ff; RED.length = r0;
    ok('P2 live: the thinning back turns L1 red on the phone', reds.some(m => / L1 /.test(m)));
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
