/* THE KIT AND THE HOURS (HARVEST TWO, 12/15/26; VAMILY rules 654 with (e) and 655 with (f), ask rows 1197 to 1200).
   PAOLO 12/15: 'very early in the game you should be able to get a meat harvesting kit... some real research on what a rudimentary meat
   harvesting kit should be'; 'the timing of the meat harvesting should be dynamic very long for one person longer than what i seen but
   maybe if you have a squad of 12 its not as long'; 'and remember we are in an economic apolcolypse'; 'and also if your inventory is
   full it wont allow you to harvest or something maybe'. Record: records/BOHEMIA_HARVEST_TWO_THE_KIT_AND_THE_HOURS_12_15_26.md.
   THE NUMBERS (node, the files a modder edits read through the engines the game reads):
     K1 THE KIT EARLY AND SCARCE: the stall's roll is the scrounged floor (a knife, a stone, game bags, gloves, twine), every piece drawn
        on disk; the better pieces (a gut hook, a saw) are finds, never on the stall; it is priced in batteries under a sack of salt;
        every tier's odds are under one (not always in stock) and a camp's are the lowest; the first days every town has one
     K2 A HUNTER OR A BUTCHER JOINS WITH ONE: each carries his own roll with a blade (a butcher's, a hunter's), a day labourer none
     K3 SOLO AGAINST TWELVE: one green man alone with no kit takes hours on a deer-sized kill (three or more) and a day or more on a
        bison; twelve men take far less (the bison at least three times quicker), never nothing; twelve men on one coyote still only
        one works it (the cap), the rest keep watch
     K4 KIT AGAINST NONE: the same men with the roll are quicker, keep their meat longer (the bags and the twine) and waste less (no
        bags, fewer cuts)
     K5 IT WEARS AND IT IS KEPT SHARP: a harvest dulls the edge; on a bison the stone hones it back (hones, the stone one less each); a
        roll with no stone only goes down
     K6 THE BAG HAS ROOM OR IT DOES NOT: no room takes nothing and leaves it all on the kill; room for two of six takes two
   ON THE END SCREEN (the phone upright, a full bag and a sack of salt):
     K7 THE BUTTON AND THE CARD SAY IT: HARVEST still presses, says BAG FULL and what fits; the card says the bag is full and offers
        MAKE ROOM, EAT A SHARE and LEAVE IT; SALT IT uses the sack, which frees its slot: one cut fits, salted for days
   THE FRESH START (the phone upright, the first town, day one):
     K8 THE ROLL AT THE FIRST STALL: in stock at a battery price; two taps buy it; one roll in the stash, the batteries down by the price
   HIS LATE SAVE (the phone upright, a hog fight won, his butcher and hunter in the crew):
     K9 THE CLOCK MOVES: HARVEST's hours on the card are the hours the map's clock moves (with the fight's own), each cut keeps what the
        card said, and his tradesmen's own rolls have worn (bohemia.fieldkit.v1)
     R  nothing threw
   PLANTED (--plant=X, each must turn its leg red): early (the stall's odds and first days nought: K1, K8), hands (more men do not
   help: K3), kit (the kit gives no blades: K4), room (the work ignores the bag: K6, K7), clock (the map ignores the harvest: K9).
   node gates/the_kit_and_the_hours_gate.js [--plant=early|hands|kit|room|clock] [--quick]   (--quick: K1 to K7) */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const PLANT = ((process.argv.find(a => a.startsWith('--plant=')) || '').split('=')[1]) || '';
const QUICK = process.argv.includes('--quick');
let pass = 0, fail = 0; const errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 700) + ']' : '')); }
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(every || 200); } return null; }
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const V = (o) => (o && typeof o === 'object' && 'value' in o && !Array.isArray(o)) ? o.value : o;

function numbers() {
  console.log('\n-- the numbers --');
  const HV = require(path.join(ROOT, 'engine/bohemia_harvest.js')), K = require(path.join(ROOT, 'engine/bohemia_field_kit.js'));
  const C = J('records/target/bb/carcass.json'), H = J('records/target/bb/harvest.json'), F = J('records/target/bb/field_kit.json'), SP = J('records/target/bb/stall_prices.json');
  if (PLANT === 'early') { F.stall.odds.value = { camp: 0, town: 0, fortress: 0 }; F.stall.first_days.value = 0; }
  if (PLANT === 'hands') { H.work.crowd.value = 0; H.work.cap.value = [[1e9, 1]]; }
  if (PLANT === 'kit') { F.hands_a_kit.value = 0; }
  /* K1 */
  const roll = F.kits.roll, floor = ['knife', 'stone', 'bags', 'gloves', 'twine'], salt = (SP.trade.goods || []).filter(g => g.id === 'salt')[0];
  const drawn = Object.keys(F.pieces).filter(k => k !== '_about').every(k => fs.existsSync(path.join(ROOT, 'slices/harvest_kit', k + '.png'))) && fs.existsSync(path.join(ROOT, 'slices', V(F.icon)));
  const odds = V(F.stall.odds), price = V(F.stall.price);
  let early = 0, later = 0; ['Church', 'Mob', 'Trades', 'Caravans', 'Blues', 'Homeless'].forEach(pl => { for (let per = 0; per < 10; per++) { const o = K.stallOffer(F, { place: pl, tier: 'town', period: per, day: 0 }); if (o.inStock) early++; const o2 = K.stallOffer(F, { place: pl, tier: 'town', period: per, day: 30 }); if (o2.inStock) later++; } });
  ok('K1 THE KIT EARLY AND SCARCE: the roll ' + JSON.stringify(roll.pieces) + ', drawn ' + drawn + ', finds ' + JSON.stringify(Object.keys(F.pieces).filter(k => F.pieces[k].find)) + ', price ' + price + ' (salt ' + (salt && salt.worth) + '), odds ' + JSON.stringify(odds) + '; in stock on day 0 ' + early + '/60, on day 30 ' + later + '/60',
    floor.every(p => roll.pieces.indexOf(p) >= 0) && roll.pieces.indexOf('gut_hook') < 0 && roll.pieces.indexOf('saw') < 0 && F.pieces.gut_hook.find && F.pieces.saw.find && drawn && price > 0 && salt && price < salt.worth &&
    Object.keys(odds).every(t => odds[t] > 0 && odds[t] < 1) && odds.camp < odds.town && early === 60 && later > 0 && later < 60);
  /* K2 */
  const own = (bg) => K.ownKit(F, { name: 'X' + bg, background: bg }, {});
  const hb = own('hunter'), bb = own('butcher'), db = own('daytaler');
  ok('K2 A HUNTER OR A BUTCHER JOINS WITH ONE: hunter ' + (hb && hb.name + ' ' + JSON.stringify(hb.pieces)) + '; butcher ' + (bb && bb.name + ' ' + JSON.stringify(bb.pieces)) + '; daytaler ' + db,
    !!hb && !!bb && !db && hb.pieces.indexOf('knife') >= 0 && bb.pieces.indexOf('knife') >= 0 && K.tradeOf(F, 'hunter') === 'skilled' && K.tradeOf(F, 'butcher') === 'skilled' && K.tradeOf(F, 'daytaler') === 'green');
  /* K3 to K6 */
  const crew = (n, bgs) => Array.from({ length: n }, (_, i) => ({ name: i ? 'M' + i : 'YOU', main: !i, background: (bgs || [])[i] || 'daytaler' }));
  const run = (kind, n, men, o) => { o = o || {}; const bodies = Array.from({ length: n }, () => ({ kind, beast: true, dead: true })), cr = crew(men, o.bgs), P = HV.plan(bodies, C, H, { crew: cr });
    const kits = o.kit ? [K.newKit(F, o.kit, { seed: 1 })].map(k => Object.assign(k, o.edge != null ? { edge: o.edge } : {}, o.nostone ? { pieces: k.pieces.filter(p => p !== 'stone'), stone: 0 } : {})) : [];
    const W = HV.work(P, C, H, { crew: cr, kits, K, F, room: o.room == null ? 99 : o.room, seed: 7, night: !!o.night, on: o.on });
    if (W) { P.work = W; W.fit = HV.fit(P, o.room == null ? 99 : W.roomEff, false); } return W; };
  const deer1 = run('harringtons_goat', 1, 1), bis1 = run('ancient_bison', 1, 1), bis12 = run('ancient_bison', 1, 12), pack12 = run('coyote', 4, 12), coy12 = run('coyote', 1, 12);
  ok('K3 SOLO AGAINST TWELVE: a goat-sized kill alone ' + (deer1.mins / 60).toFixed(1) + ' h; a bison alone ' + (bis1.mins / 60).toFixed(1) + ' h, twelve men ' + (bis12.mins / 60).toFixed(1) + ' h (' + bis12.on + ' on the knives, ' + bis12.watch + ' on watch); four coyotes, twelve men ' + (pack12.mins / 60).toFixed(1) + ' h; one coyote, twelve men: ' + coy12.on + ' on it',
    deer1.mins >= 180 && bis1.mins >= 24 * 60 && bis12.mins > 0 && bis1.mins >= 3 * bis12.mins && pack12.mins > 0 && coy12.on === 1 && bis12.on <= 6 && bis12.watch >= 2);
  const none = run('feral_hog', 2, 3), withK = run('feral_hog', 2, 3, { kit: 'roll', edge: 80 });
  ok('K4 KIT AGAINST NONE: two hogs, three men: no kit ' + (none.mins / 60).toFixed(1) + ' h keeps ' + Math.round(none.keepMin / 60) + ' h, ' + none.all + ' cuts; the roll ' + (withK.mins / 60).toFixed(1) + ' h keeps ' + Math.round(withK.keepMin / 60) + ' h, ' + withK.all + ' cuts; a bison no kit ' + run('ancient_bison', 1, 3).all + ' cuts, with ' + run('ancient_bison', 1, 3, { kit: 'roll' }).all,
    withK.mins < none.mins && withK.keepMin > none.keepMin && run('ancient_bison', 1, 3).all < run('ancient_bison', 1, 3, { kit: 'roll' }).all);
  const wb = run('ancient_bison', 1, 3, { kit: 'roll', edge: 80 }), wn = run('ancient_bison', 1, 3, { kit: 'roll', edge: 80, nostone: true }), wd = run('harringtons_goat', 1, 2, { kit: 'roll', edge: 95 });
  const w1 = wb.wears[0] || {}, w2 = wn.wears[0] || {}, w3 = wd.wears[0] || {};
  ok('K5 IT WEARS AND IT IS KEPT SHARP: a goat-sized kill takes the edge 95 -> ' + w3.edge + '; a bison with the stone: ' + w1.honed + ' hones, the stone ' + w1.stone + ' of ' + V(F.wear.stone_hones) + ', the edge ' + w1.edge + '; with no stone the edge ' + w2.edge + ', 0 hones ' + (w2.honed === 0),
    w3.edge < 95 && w1.honed >= 3 && w1.stone === V(F.wear.stone_hones) - w1.honed && w1.edge >= V(F.wear.hone_below) - 20 && w2.honed === 0 && w2.edge < w1.edge && w1.cond < 100);
  const r0 = run('camelops', 1, 6, { kit: 'roll', room: PLANT === 'room' ? 99 : 0 }), r2 = run('camelops', 1, 6, { kit: 'roll', room: PLANT === 'room' ? 99 : 2 });
  ok('K6 THE BAG HAS ROOM OR IT DOES NOT: a camel, no room: takes ' + r0.take + ' of ' + r0.all + ', in the bag ' + r0.fit.cuts + ', left on the kill ' + r0.fit.left + '; room for two: takes ' + r2.take + ', ' + (r2.mins / 60).toFixed(1) + ' h against all of it ' + (run('camelops', 1, 6, { kit: 'roll' }).mins / 60).toFixed(1) + ' h',
    r0.take === 0 && r0.fit.cuts === 0 && r0.fit.left >= r0.all && r2.take === 2 && r2.fit.cuts === 2 && r2.mins < run('camelops', 1, 6, { kit: 'roll' }).mins);
}

const D = () => require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
async function bench() {
  console.log('\n-- the end screen, a full bag --');
  const d = await D().open({ file: 'BOHEMIA_SPOILS_SCREEN.html', bare: true, profile: 'phone_portrait' });
  const p = d.page; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await p.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.ready && window.__HARVEST && __HARVEST.data && __HARVEST.kit, null, { timeout: 60000 });
    if (PLANT === 'room') await p.evaluate(() => { const W0 = BohemiaHarvest.work; BohemiaHarvest.work = function (P, C, H, x) { return W0.call(this, P, C, H, Object.assign({}, x, { room: 99 })); }; });
    await p.evaluate(() => {
      localStorage.removeItem('bohemia.carcass.v2');
      const S = BohemiaSpoilsScreen.state, bag = []; for (let i = 0; i < S.cap - 1; i++) bag.push({ id: 'knife', kind: 'weapon', cls: 'dagger', name: 'a knife', base: 40, keep: true });
      bag.push({ id: 'trade_salt', trade: 'salt', kind: 'trade', name: 'a sack of salt', icon: 'market_icons/g_salt.png', keep: true });
      localStorage.setItem('bohemia.bag.v1', JSON.stringify(bag)); S.stash = bag;
      const F = JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE)); F.spoils.recap.head = ''; F.spoils.recap.call = null; F.result = 'won'; F.crew.forEach(m => { m.down = false; });
      F.spoils.bodies = [{ kind: 'feral_hog', beast: true, dead: true, name: 'HOG' }, { kind: 'feral_hog', beast: true, dead: true, name: 'HOG' }];
      BohemiaSpoilsScreen.open({ fight: F, seed: 9, seq: 777 });
    });
    await waitFor(() => p.evaluate(() => document.documentElement.classList.contains('sp-live')), 8000); await wait(700);
    const b = await p.evaluate(() => { const e = document.getElementById('harvest'); return { text: e.innerText.replace(/\n/g, ' | '), disabled: e.disabled, shown: !e.hidden }; });
    await p.click('#harvest'); await wait(600);
    const c = await p.evaluate(() => ({ planning: BohemiaSpoilsScreen.harvestState().planning, room: (document.getElementById('hvroom') || {}).textContent, btns: [...document.querySelectorAll('#hvbtns button')].map(x => x.id + ':' + x.innerText.replace(/\n/g, ' ')), go: document.getElementById('hvgo') && document.getElementById('hvgo').disabled }));
    const salt = await p.evaluate(() => !!document.getElementById('hvsalt'));
    if (salt) await p.click('#hvsalt'); await wait(400);
    const s2 = await p.evaluate(() => { const w = BohemiaSpoilsScreen.harvestState().work; return { take: w.take, salted: w.salted, sacks: w.sacks, keeps: w.keeps, go: document.getElementById('hvgo').disabled, room: (document.getElementById('hvroom') || {}).textContent }; });
    ok('K7 THE BUTTON AND THE CARD SAY IT: HARVEST "' + b.text + '" (' + (b.disabled ? 'DISABLED' : 'presses') + '); the card: ' + JSON.stringify(c) + '; SALT IT: ' + JSON.stringify(s2),
      b.shown && !b.disabled && /BAG FULL/.test(b.text) && /0 OF \d+ FIT/.test(b.text) && c.planning && /FULL/.test(c.room || '') && c.go && c.btns.some(x => /hvroomb:MAKE ROOM/.test(x)) && c.btns.some(x => /hveat:EAT A SHARE/.test(x)) && c.btns.some(x => /hvnot:LEAVE IT/.test(x))
      && salt && s2.take === 1 && s2.salted === 1 && s2.sacks === 1 && s2.keeps[0] >= 72 * 60 && !s2.go);
  } catch (e) { ok('BENCH ran', false, e && e.message); }
  await d.close();
}

async function stall() {
  console.log('\n-- a fresh start, the first town --');
  const { throughTheTitle } = require(path.join(ROOT, 'tools', 'bohemia_through_the_title.js'));
  const d = await D().open({ profile: 'phone_portrait', keepCards: true, beforeTap: async (pg) => { await throughTheTitle(pg); } });
  const P = d.page; P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await P.waitForTimeout(3000);
    const t = await d.fr.evaluate(() => { const t = startTownPick(); loopOpenTown(t); return { name: t.name, tier: t.tier }; });
    let sf = null; for (let k = 0; k < 60 && !sf; k++) { await P.waitForTimeout(400); for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place; } catch (e) { return false; } }).catch(() => false)) sf = x; }
    if (!sf) throw new Error('no town');
    if (PLANT === 'early') await sf.evaluate(() => { const K = BohemiaKitStall.data(); K.stall.odds.value = { camp: 0, town: 0, fortress: 0 }; K.stall.first_days.value = 0; });
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {}); await P.waitForTimeout(1200);
    const w = await sf.evaluate(() => BohemiaSettlement.where('stall')), fb = await (await sf.frameElement()).boundingBox();
    await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); await P.waitForTimeout(1800);
    const r = await sf.evaluate(() => { const e = document.querySelector('#stallkit .kitline .sb.buy'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(), ln = e.closest('.kitline') || e.parentNode;   /* RE-AIMED 12/15 (STORE FIVE, rule 659): the keys stand in their own box in the row */ return { x: q.x + q.width / 2, y: q.y + q.height / 2, inStock: ln.dataset.in === '1', price: +ln.dataset.price || 0, text: ln.textContent }; });
    const b0 = await sf.evaluate(() => ({ bag: JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').filter(x => x && x.kind === 'kit').length, bats: BohemiaSettlement.bats() }));
    if (r) { await P.waitForTimeout(300); await P.touchscreen.tap(fb.x + r.x, fb.y + r.y); await P.waitForTimeout(120); await P.touchscreen.tap(fb.x + r.x, fb.y + r.y); await P.waitForTimeout(900); }
    const b1 = await sf.evaluate(() => ({ bag: JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').filter(x => x && x.kind === 'kit').length, bats: BohemiaSettlement.bats() }));
    ok('K8 THE ROLL AT THE FIRST STALL: ' + t.name + ' (' + t.tier + '): ' + JSON.stringify(r && { inStock: r.inStock, price: r.price, text: r.text }) + '; rolls in the stash ' + b0.bag + ' -> ' + b1.bag + ', batteries ' + b0.bats + ' -> ' + b1.bats,
      !!r && r.inStock && r.price > 0 && b1.bag === b0.bag + 1 && b0.bats - b1.bats === r.price);
  } catch (e) { ok('STALL ran', false, e && e.message); }
  await d.close();
}

async function game() {
  console.log('\n-- his late save, a hog fight --');
  const L = require(path.join(ROOT, 'tools/bohemia_save_one_late_fight.js'));
  const mapRead = (d) => d.fr.evaluate(() => { const bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); let ks = {}; try { ks = JSON.parse(localStorage.getItem('bohemia.fieldkit.v1') || '{}'); } catch (e) {}
    return { min: (T.day | 0) * 1440 + (T.min | 0), meat: bag.filter(x => x && x.kind === 'meat').map(x => x.fresh | 0), own: ks.own || {} }; });
  let d = await L.late('phone_portrait');
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await d.fr.evaluate(() => { const H = JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]'); if (!H.some(h => h && /butcher/i.test(h.background || ''))) H.push({ name: 'THE BUTCHER', background: 'butcher', level: 7 }); if (!H.some(h => h && /hunter/i.test(h.background || ''))) H.push({ name: 'THE HUNTER', background: 'hunter', level: 8 }); localStorage.setItem('bohemia.hired.v1', JSON.stringify(H)); localStorage.removeItem('bohemia.fieldkit.v1'); }).catch(() => null);
    await d.fr.evaluate(L.D.offTheTown).catch(() => null);
    await d.fr.evaluate(() => { const w = roadWhere(); return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'the hogs', faction: null, draft: true, roster: [{ arch: 'beast' }, { arch: 'beast' }], party: { faction: 'hogs', count: 2, days: 1, comes: true }, street: true, why: 'road:kit-gate', at: { gx: w[0] | 0, gy: w[1] | 0 } }); });
    const ff = await L.boardOn(d, 120000); if (!ff) throw new Error('no fight board');
    const before = await mapRead(d);
    await L.startLine(ff); await wait(500); await L.win(ff); if (!await L.toSpoils(d)) throw new Error('no end screen');
    const sp = L.spoilsFrame(d);
    await waitFor(() => sp.evaluate(() => document.documentElement.classList.contains('sp-live') && !document.getElementById('harvest').hidden), 15000);
    const fh = await d.page.$('iframe[src*="SPOILS"]'), fb = await fh.boundingBox();
    const at = async (sel) => { const r = await sp.evaluate((sel) => { const q = document.querySelector(sel).getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, sel); await d.page.mouse.click(fb.x + r[0], fb.y + r[1]); };
    await at('#harvest'); await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().planning), 5000);
    const card = await sp.evaluate(() => { const w = BohemiaSpoilsScreen.harvestState().work; return { mins: w.mins, on: w.on, watch: w.watch, take: w.take, keeps: w.keeps, kits: w.kits, crew: w.crew.map(m => m.name + ':' + m.trade + (m.kit ? '+kit' : '')), hours: document.getElementById('hvhours').textContent }; });
    await at('#hvgo');
    await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 20000);
    const end = await sp.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return { mins: h.mins, fit: h.fit }; });
    if (PLANT === 'clock') await d.fr.evaluate(() => { window.__HARVEST_AT_THE_MAP_OFF = true; });
    const hours = await d.page.evaluate(() => (NF.over && NF.over.hours) || 0);
    await L.leave(d);
    await waitFor(() => d.page.evaluate(() => !localStorage.getItem('bohemia.fight.start.v1')), 40000, 300);
    await wait(2000);
    const after = await mapRead(d), moved = after.min - before.min, want = Math.round(hours * 60) + end.mins, newMeat = after.meat.slice(before.meat.length);
    const worn = Object.keys(after.own).filter(k => after.own[k] && after.own[k].edge != null);
    ok('K9 THE CLOCK MOVES: the card ' + JSON.stringify(card) + '; the clock moved ' + moved + ' min (the fight ' + Math.round(hours * 60) + ' + the harvest ' + end.mins + '); the new cuts keep ' + JSON.stringify(newMeat) + '; the rolls worn ' + JSON.stringify(after.own),
      card.mins === end.mins && card.mins >= 60 && (hours > 0 ? moved === want : moved >= end.mins) && newMeat.length === end.fit.cuts && newMeat.every((f, i) => f === card.keeps[i]) && worn.length >= 1 && card.crew.some(x => /:skilled\+kit/.test(x)));
  } catch (e) { ok('GAME ran', false, e && e.message); }
  await d.close();
}

(async () => {
  console.log('\nTHE KIT AND THE HOURS (rules 654, 655)' + (PLANT ? ', PLANTED: ' + PLANT : ''));
  try { numbers(); } catch (e) { ok('NUMBERS ran', false, e && e.stack); }
  if (PLANT !== 'early' && PLANT !== 'hands' && PLANT !== 'kit') await bench();
  if (!QUICK && PLANT !== 'hands' && PLANT !== 'kit' && PLANT !== 'room') await stall();
  if (!QUICK && (!PLANT || PLANT === 'clock')) await game();
  ok('R nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
