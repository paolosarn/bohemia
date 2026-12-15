/* THE BAG STARTS AT BATTLE BROTHERS' SIZE, AND SOMEBODY PUSHES THE CART (CART ONE 12/15, VAMILY rule 656, ask rows 1201, 1202).
   PAOLO 12/15: 'i need you to understand how many storage spaces battle brothers starts off with and why you are justifying it not being
   the same starting amount bro wtf. and if you start off someone is pushing a cart even your main character if you are playing lone wolf
   throught the world map. someone has to be pushing a cart at all times bro its not lore frienly without that. then as you recruit people
   or killers they will push the cart you understand?'
   THE NUMBERS ARE READ OUT OF BATTLE BROTHERS' OWN PAGES (reference/library/grok/wiki/PAGES_ALL.tar.gz), never typed here:
     B1 THE START: the Donkey's page ('You start with N inventory slots') = origins.json defaults.stash = the camp's BASE_SLOTS = a fresh
        game's stashSlots(); the dead 36 is nowhere in the camp
     B2 THE STEPS: the Cart, Wagon and Big Wagon pages, in that order, each '27 more inventory slots' at its cost: the camp's three steps
        carry the same slots and the cost at origins.json's crowns a battery; 99, 126, 153, 180
     B3 THE ORIGINS: every origin page that says 'Has (only) N instead of 99 inventory slots' is that origin's stash in origins.json, and
        the camp's copy equals the file (node tools/bohemia_cart_one_bake.js)
     B4 THE ONE NUMBER: every screen that reads the stash reads BohemiaCamp.stashSlots(), and a fallback typed beside it is BASE_SLOTS
        (the crew screen, the shop, the loot, the bosses, the meat, the kennel, the dog's belt); the teach line's 'what' and its baked copy
        name 99; the loot file's stash is 99
     B5 A SAVE FROM BEFORE KEEPS ITS ITEMS: a save holding the old pickup bed (cart 2 of the four 12s) loads on the new pickup bed (cart 1),
        its bag untouched, its stash bigger than it was; a new game starts at the shopping cart
     B6 WHO PUSHES (engine): alone the main man; one man of his, that man and never the main; a caravan hand before the lowest; a pickup
        bed with one man: the main man joins and the pace is a half
     M1 ON THE MAP, A FRESH LONE WOLF: the main man is at the handles of a shopping cart, drawn; his stash is Battle Brothers' Lone Wolf's
     M2 ON THE MAP, WITH MEN: the lowest in his line pushes it (drawn at the handles) and is not at his shoulder; the main man is not
     M3 TOO FEW HANDS: a pickup bed and only him: a block costs twice the time of the shopping cart's
     M4 nothing threw
   PLANTED REDS (each leg's check run again on a planted break, and it must go red): the camp at 36; a step at 12; an origin's copy off its
   file; a fallback of 36 in a reader; the migration that does not move the step; pushers that put the main man on with a man free; the
   map's cart turned off; the pace not read by the road.
   node gates/the_bag_starts_at_battle_brothers_gate.js [--node]   (--node: the node legs only, no browser) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 300) + ']' : '')); };
const done = () => { console.log("=== THE BAG STARTS AT BATTLE BROTHERS' SIZE: " + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };
const rd = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const TAR = path.join(ROOT, 'reference/library/grok/wiki/PAGES_ALL.tar.gz');
const page = (name) => { try { return execFileSync('tar', ['-xzOf', TAR, 'bb_all/' + name], { encoding: 'utf8', maxBuffer: 1 << 24 }); } catch (e) { return ''; } };
const num = (s) => +String(s).replace(/[.,]/g, '');

/* ---- the camp, loaded from its source with a storage of its own ---- */
function campOf(src, store) {
  const mem = Object.assign({}, store || {});
  const ls = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
  const sb = { localStorage: ls, console, JSON, Math, Object, Array, String, Number, Date };
  sb.window = sb; vm.createContext(sb);
  vm.runInContext(src, sb);
  return { C: sb.BohemiaCamp, mem };
}

/* ---- the checks, each a function of what it reads, so a planted break runs through the same code ---- */
const BB = (() => {
  const donkey = page('0658_Donkey (Upgrade).txt'), m = donkey.match(/start with (\d+) inventory slots/);
  const steps = [['Cart', '0352_Cart (Upgrade).txt'], ['Wagon', '2167_Wagon (Upgrade).txt'], ['Big Wagon', '0236_Big Wagon (Upgrade).txt']].map(([bb, f]) => {
    const t = page(f), c = t.match(/Cost:\s*([\d.,]+)/), s = t.match(/gain (\d+) more inventory slots/);
    return { bb, crowns: c ? num(c[1]) : null, slots: s ? +s[1] : null };
  });
  const origins = {};
  [['scav', '0172_Band of Poachers.txt'], ['pit', '0848_Gladiators.txt'], ['wolf', '1194_Lone Wolf.txt'], ['debt', '1239_Manhunters.txt'], ['watch', '1533_Peasant Militia.txt']].forEach(([id, f]) => {
    const t = page(f).replace(/<[^>]+>/g, ''), q = t.match(/Has (?:only )?(\d+) instead of (?:the usual )?99 inventory slots/); if (q) origins[id] = +q[1]; });
  return { start: m ? +m[1] : null, steps, origins };
})();

function checkStart(C, O) { return { good: BB.start === 99 && O.defaults.stash.value === BB.start && C.BASE_SLOTS === BB.start && C.stashSlots() === BB.start, why: 'wiki ' + BB.start + ', file ' + O.defaults.stash.value + ', camp ' + C.BASE_SLOTS + ', fresh ' + C.stashSlots() }; }
function checkSteps(C, O) {
  const per = O.defaults.crowns_per_battery.value, S = C.CART || [];
  const good = S.length === BB.steps.length && BB.steps.every((b, i) => S[i] && b.slots === 27 && S[i].slots === b.slots && S[i].bb === b.bb && b.crowns && S[i].price === b.crowns / per && S[i].crowns === b.crowns);
  let n = C.BASE_SLOTS; const sizes = [n]; S.forEach(s => { n += s.slots; sizes.push(n); });
  return { good: good && sizes.join(',') === '99,126,153,180', why: BB.steps.map(b => b.bb + ' ' + b.crowns + ' +' + b.slots).join(', ') + ' | camp ' + S.map(s => s.id + ' ' + s.price + ' +' + s.slots).join(', ') + ' | ' + sizes.join(',') };
}
function checkOrigins(C, O) {
  const file = {}; O.origins.forEach(o => { if (typeof o.stash === 'number') file[o.id] = o.stash; });
  const wikiOk = Object.keys(BB.origins).length === 5 && Object.keys(BB.origins).every(k => file[k] === BB.origins[k]);
  const copy = C.STASH_BY_ORIGIN || {}, copyOk = Object.keys(file).length === Object.keys(copy).length && Object.keys(file).every(k => copy[k] === file[k]);
  return { good: wikiOk && copyOk && C.baseSlots('wolf') === BB.origins.wolf, why: 'wiki ' + JSON.stringify(BB.origins) + ' file ' + JSON.stringify(file) + ' camp ' + JSON.stringify(copy) };
}
const READERS = ['slices/BOHEMIA_ROSTER_SCREEN.html', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/BOHEMIA_SPOILS_SCREEN.html', 'slices/bohemia_bosses.js',
  'slices/bohemia_carcass.js', 'slices/bohemia_map_kennel.js', 'engine/bohemia_dog_belt.js'];
function checkReaders(texts, base) {
  const bad = [], seen = [];
  Object.keys(texts).forEach(f => { const t = texts[f];
    if (!/stashSlots\(\)/.test(t)) bad.push(f + ' reads no stashSlots()');
    const re = /stashSlots\(\)\s*(?:\|\s*0\s*)?(?:\|\||:)\s*(\d+)(?!\d|\)\s*\|\|)|function bagRoom\(\) \{ var cap = (\d+);|catch \(e\) \{ return (\d+); \} \}\s*\/\* __THE_CART_IS_THE_STASH__|\|\|\s*(\d+);\s*\/\* __THE_CART_IS_THE_STASH__/g; let m;
    while ((m = re.exec(t))) { const n = +(m[1] || m[2] || m[3] || m[4]); seen.push(path.basename(f) + ':' + n); if (n !== base) bad.push(f + ' types ' + n); }
    if (/Battle Brothers' stash: 36 slots to start\./.test(t)) bad.push(f + " still says Battle Brothers' stash is 36"); });
  return { good: !bad.length && seen.length >= READERS.length, why: bad.length ? bad.join('; ') : seen.join(' ') };
}
function checkMigration(src) {
  const before = JSON.stringify([{ id: 'rag', kind: 'junk' }, { id: 'pipe', kind: 'weapon' }]);
  const r = campOf(src, { 'bohemia.camp.v1': JSON.stringify({ cart: 2, retinue: ['cook'] }), 'bohemia.bag.v1': before });
  const C = r.C, s = C.state(), size = C.stashSlots(), roll = C.cart().rolling;
  const fresh = campOf(src, {}).C;
  const good = s.cart === 1 && roll.id === 'pickup' && r.mem['bohemia.bag.v1'] === before && size >= 60 && size === 126 && s.retinue[0] === 'cook' && C.state().cart === 1
    && fresh.cart().rolling.id === 'shopping_cart' && fresh.stashSlots() === 99;
  return { good, why: 'old cart 2 -> ' + s.cart + ' ' + roll.word + ', ' + size + ' slots, bag kept ' + (r.mem['bohemia.bag.v1'] === before) + '; fresh ' + fresh.cart().rolling.word + ' ' + fresh.stashSlots() };
}
function checkPushers(src) {
  const C = campOf(src, {}).C;
  const alone = C.pushers([]), one = C.pushers([{ look: 'a', background: 'farmhand' }]);
  const C3 = campOf(src, { 'bohemia.camp.v1': JSON.stringify({ cart: 2, cv: 2 }) }).C;
  const porter = C3.pushers([{ look: 'a', background: 'thief' }, { look: 'b', background: 'caravan_hand' }, { look: 'c', background: 'farmhand' }, { look: 'd', background: 'farmhand' }]);
  const C1 = campOf(src, { 'bohemia.camp.v1': JSON.stringify({ cart: 1, cv: 2 }) }).C, short = C1.pushers([]);
  const good = alone.main && alone.need === 1 && alone.pace === 1 && !alone.who.length
    && !one.main && one.who.length === 1 && one.who[0].look === 'a'
    && porter.need === 3 && porter.who[0].look === 'b' && porter.who[1].look === 'd' && !porter.main
    && short.main && short.need === 2 && short.have === 1 && short.pace === 0.5;
  return { good, why: JSON.stringify({ alone: [alone.main, alone.need], one: [one.main, one.who.map(m => m.look)], porter: porter.who.map(m => m.look), short: [short.main, short.need, short.pace] }) };
}

(async () => {
  const src = rd('engine/bohemia_camp.js'), O = JSON.parse(rd('records/target/bb/origins.json'));
  const C = campOf(src, {}).C;
  const texts = {}; READERS.forEach(f => { texts[f] = rd(f); });

  let r = checkStart(C, O); ok('B1 THE START is Battle Brothers\' own, read off its Donkey page: ' + BB.start + ' (the camp, the file, a fresh game)', r.good && !/BASE_SLOTS = 36/.test(src), r.why);
  r = checkSteps(C, O); ok('B2 THE STEPS are its Cart, Wagon and Big Wagon: +27 each at its cost, ten crowns a battery', r.good, r.why);
  r = checkOrigins(C, O); ok('B3 THE ORIGINS: every origin page that changes the 99 is that origin\'s stash, and the camp\'s copy is the file', r.good, r.why);
  r = checkReaders(texts, C.BASE_SLOTS);
  const teach = JSON.parse(rd('records/target/bb/teach_limits.json')), tsrc = rd('engine/bohemia_teach.js'), loot = JSON.parse(rd('records/target/bb/loot.json'));
  const teachOk = /99 slots/.test(teach.limits.bag.what) && !/36 slots/.test(teach.limits.bag.what) && tsrc.indexOf(JSON.stringify(teach.limits.bag.what)) >= 0;
  ok('B4 THE ONE NUMBER: every screen reads the camp\'s stashSlots() and any fallback beside it is ' + C.BASE_SLOTS + '; the teach line (and its copy) and the loot file say 99', r.good && teachOk && loot.stash.slots === C.BASE_SLOTS, r.why + ' | teach ' + teachOk + ' | loot ' + loot.stash.slots);
  r = checkMigration(src); ok('B5 A SAVE FROM BEFORE keeps its items and its cart moves to the new step; a new game starts at the shopping cart', r.good, r.why);
  r = checkPushers(src); ok('B6 WHO PUSHES: alone the main man; one man, that man; a caravan hand first; one man short, the main man joins at half pace', r.good, r.why);

  /* ---- the planted reds: each check above, on a planted break, must go red ---- */
  const plant = (from, to) => { if (src.indexOf(from) < 0) throw new Error('plant missing: ' + from.slice(0, 60)); return src.replace(from, to); };
  const reds = [];
  try {
    const s36 = plant("BASE_SLOTS = 99,", "BASE_SLOTS = 36,"); reds.push(['the camp at 36', !checkStart(campOf(s36, {}).C, O).good]);
    const s12 = plant("slots: 27, price: 500,", "slots: 12, price: 500,"); reds.push(['a step at 12', !checkSteps(campOf(s12, {}).C, O).good]);
    const sOr = src.replace(/\/\* __STASH_BY_ORIGIN__ \*\/ \{[^}]*\}/, '/* __STASH_BY_ORIGIN__ */ {"wolf":99}'); reds.push(['an origin\'s copy off its file', !checkOrigins(campOf(sOr, {}).C, O).good]);
    const t36 = Object.assign({}, texts); t36['slices/bohemia_carcass.js'] = t36['slices/bohemia_carcass.js'].replace('var cap = 99;', 'var cap = 36;'); reds.push(['a fallback of 36 in a reader', !checkReaders(t36, 99).good]);
    const sMig = plant("s.cart = had ? Math.max(0, Math.min(CART.length, was - 1))", "s.cart = had ? Math.max(0, Math.min(CART.length, was))"); reds.push(['the migration that does not move the step', !checkMigration(sMig).good]);
    const sPu = plant("var main = who.length < need,", "var main = true,"); reds.push(['the main man on the handles with a man free', !checkPushers(sPu).good]);
  } catch (e) { reds.push(['a plant could not be planted: ' + e.message, false]); }
  ok('PLANTED REDS (node): ' + reds.length + ' breaks, each caught', reds.length === 6 && reds.every(x => x[1]), reds.map(x => x[0] + (x[1] ? ' caught' : ' MISSED')).join('; '));

  if (process.argv.includes('--node')) return done();

  /* ---- on the map, the demo, a real game ---- */
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const openAs = async (origin) => drive.open({ profile: 'phone_portrait', fog: false, engage: false,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = " + JSON.stringify(origin) + "; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
  const errs = [];
  const look = (fr) => fr.evaluate(() => { MAP_CART.at = 0; try { render(); } catch (e) {} return { cart: MAP_DREW.cart || null, err: MAP_DREW.cartErr || null, at: MAP_DREW.cartAt || [],
    shoulders: (MAP_DREW.crewLooks || []).filter(Boolean), line: mapCartLine().map(m => m.look), slots: BohemiaCamp.stashSlots(), origin: BohemiaCamp.originId() }; });
  const settle = (fr) => fr.waitForFunction(() => window.MAP_DREW && MAP_DREW.cart && MAP_DREW.cart.drawn, null, { timeout: 60000 }).catch(() => null);
  let d;
  try {
    d = await openAs('wolf'); d.page.on('pageerror', e => errs.push(e.message));
    await d.fr.waitForFunction(() => window.LOOP && LOOP.start && window.BohemiaCamp && typeof mapCartPushers === 'function', null, { timeout: 180000 });
    await settle(d.fr); await d.page.waitForTimeout(1500);
    const w = await look(d.fr);
    const m1 = (x) => !!(x.cart && x.cart.drawn && x.cart.main && x.cart.kind === 'shopping_cart' && x.cart.need === 1 && x.origin === 'wolf' && x.slots === BB.origins.wolf);
    ok('M1 A FRESH LONE WOLF: the main man is at the handles of a shopping cart on the map, and his stash is Battle Brothers\' Lone Wolf\'s ' + BB.origins.wolf, m1(w), JSON.stringify(w));
    /* M3: a pickup bed and only him */
    const m3 = await d.fr.evaluate(() => { const a = cityStepMins(city.x, city.y); const s = BohemiaCamp.state(); localStorage.setItem('bohemia.camp.v1', JSON.stringify(Object.assign(s, { cart: 1 }))); MAP_CART.at = 0;
      const b = cityStepMins(city.x, city.y); const P = mapCartPushers(); localStorage.setItem('bohemia.camp.v1', JSON.stringify(Object.assign(s, { cart: 0 }))); MAP_CART.at = 0; return { a, b, need: P.need, have: P.have, pace: P.pace }; });
    ok('M3 TOO FEW HANDS: a pickup bed and only him, a block costs twice the shopping cart\'s', m3.need === 2 && m3.have === 1 && Math.abs(m3.b / m3.a - 2) < 0.01, JSON.stringify(m3));
    /* planted on the map: the cart turned off is not drawn; the road not reading the pace */
    const off = await d.fr.evaluate(() => { MAP_CART.on = false; MAP_DREW.cart = null; try { render(); } catch (e) {} const x = { cart: MAP_DREW.cart || null, origin: BohemiaCamp.originId(), slots: BohemiaCamp.stashSlots() }; MAP_CART.on = true; return x; });
    const paceOff = await d.fr.evaluate(() => { const keep = window.mapCartPace; window.mapCartPace = function () { return 1; }; const s = BohemiaCamp.state(); localStorage.setItem('bohemia.camp.v1', JSON.stringify(Object.assign(s, { cart: 1 }))); MAP_CART.at = 0;
      const b = cityStepMins(city.x, city.y); localStorage.setItem('bohemia.camp.v1', JSON.stringify(Object.assign(s, { cart: 0 }))); const a = cityStepMins(city.x, city.y); window.mapCartPace = keep; MAP_CART.at = 0; return b / a; });
    ok('PLANTED REDS (map): the map\'s cart turned off fails M1; the road not reading the pace fails M3', !m1(Object.assign({ cart: off.cart }, off)) && Math.abs(paceOff - 2) > 0.01, 'off: ' + JSON.stringify(off.cart) + ', pace unread ratio ' + paceOff);
    await d.close(); d = null;

    d = await openAs('newcrew'); d.page.on('pageerror', e => errs.push(e.message));
    await d.fr.waitForFunction(() => window.LOOP && LOOP.start && window.BohemiaCamp && typeof mapCartPushers === 'function', null, { timeout: 180000 });
    await settle(d.fr); await d.page.waitForTimeout(2500);
    const c = await look(d.fr), low = c.line[c.line.length - 1];
    ok('M2 WITH MEN: the lowest in his line pushes the cart, drawn at its handles, and is not at his shoulder; the main man is not on it',
      !!(c.cart && c.cart.drawn && !c.cart.main && c.line.length >= 1 && c.cart.who[0] === low && c.at.some(a => a[3] === low) && c.shoulders.indexOf(low) < 0), JSON.stringify(c));
  } catch (e) { ok('the map legs ran [' + String(e.message).slice(0, 200) + ']', false); }
  if (d) await d.close();
  ok('M4 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  done();
})();
