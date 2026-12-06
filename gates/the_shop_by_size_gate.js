#!/usr/bin/env node
/* THE SHOP BY SIZE, AND THE SHOPS' CLOCK (ECONOMY SIX, 12/1/26).
   VAMILY rule 503 (Paolo 12/1: 'Not all of them have armory. Not all of them have weapons. There's a mix'), (d) 'WORLD builds it with
   ECONOMY (prices)'; the coordinator's order: 'Battle Brothers' price by size; a specialist shop about 25% dearer than the market'.
   VAMILY rule 504(a) (Paolo 12/1: 'make it clear to the player that it takes a certain amount of time for... settlements to get new
   [stock]'): 'the shops restock every 3 days... the town screen and the map say plainly when a town has new... stock'.
   Record: records/BOHEMIA_ECONOMY_SIX_THE_WATER_FARE_AND_THE_SHOP_BY_SIZE_12_1_26.md.

   THE DATA AND THE ONE RULE (no browser):
     D1 THE FILE (records/target/bb/stall_prices.json): size 0.95 / 1.02 / 1.10 and 0.03 an attached place (Battle Brothers' Game Guide,
        quoted), the gun shop and the armour shop 1.25 and a camp's arms stall the market's 1 (Settlement buildings, quoted), the clock
        every 3 days on each place's own (quoted), every row with its why
     D2 THE ONE RULE (engine/bohemia_stall_prices.js gearBuy): for every worth 1 to 600 the camp's stall, a town's gun shop and a
        fortress's charge round(worth x size x shop), never under one; a piece worth 30: 29, 38, 41
     D3 ATTACHED PLACES ADD 3 EACH (Battle Brothers adds them to the size): three make a fortress 1.19, on gear, the stall's food and a
        trade good alike; none adds nothing (the stall's food at its old price in every size)
     D4 THE STANDING IS ADDED TO THE SIZE, NOT MULTIPLIED (Battle Brothers' Game Guide): an allied town's 0.15 off a fortress is 0.95
     D5 THE CLOCK: every place a delivery every 3 days, never two the same day in a row, the valley's places not all on one night; on
        the day a delivery comes 'today'; the next is 1 to 3 days off
     D6 ONE PLACE: the town page has no gear price of its own (the shelf and their stock after he left ask gearPrice, which asks the
        engine; what he sells is the town's multiplier and never the shop's markup); the old fixed 3 days is gone from the page
   THE TOWN'S PAGE (slices/BOHEMIA_SETTLEMENT_SCREEN.html, a phone upright, his first open of a camp, a town and a fortress):
     P1 EVERY PIECE ON EVERY SHELF costs round(its worth x the place's size x the shop's own): a camp's arms stall 0.95, a town's gun
        shop and armour shop 1.275, a fortress's 1.375
     P2 WHAT HE SELLS: one piece worth 30 fetches floor(30 x a seventh x the size) at the gun shop, a fortress more; the stall takes no gear (rule 544, ECONOMY ELEVEN 12/6)
        than a camp
     P3 THE SHELF SAYS ITS CLOCK: the shelf's head reads the engine's clock for that town and day (NEW STOCK TODAY on a delivery day,
        IN N DAYS otherwise); the shelf is the same roll all through one delivery and a new roll on the next
     P4 THE REAL PAGE (the demo, upright): a town's gear shop prices by the same rule from its own knobs (the gun shop and the armour
        shop over the market), and its shelf's head says the clock
     P5 nothing threw
     P6 THE PLACES BESIDE A TOWN ON THE PAGE (ECONOMY NINE 12/6): a fortress handed four places beside it, three working and one burned,
        counts three and prices its gun shop at 1.10 + 3 x 0.03 = 1.19 on every piece; with none, 1.10
     PLANT: the shop's markup taken out of the engine turns P1 red; the page's clock put back on one global clock turns P3 red.
   node gates/the_shop_by_size_gate.js [--plant]      About 2 minutes. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
let pass = 0, fail = 0, QUIET = false;
const ok = (m, g, x) => { if (QUIET) return g; g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x ? '  [' + String(x).slice(0, 420) + ']' : '')); return g; };
const SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js'));
const F = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/stall_prices.json'), 'utf8'));
const SIZE = F.size_mult.value, SHOP = F.shop_mult.value;
const want = (base, tier, k) => Math.max(1, Math.round(base * SIZE[tier] * (SHOP[k] != null ? SHOP[k] : 1)));

/* ---------------- THE DATA AND THE ONE RULE ---------------- */
{
  ok('D1 THE FILE: size ' + [SIZE.camp, SIZE.town, SIZE.fortress].join(' / ') + ', ' + F.attached_add.value + ' an attached place, the gun shop ' + SHOP.smith + ' and the armour shop ' + SHOP.armourer + ', the camp\'s arms stall ' + SHOP.arms + ', a delivery every ' + F.shop_restock.days.value + ' days on each place\'s own clock; each quoted and why',
     SIZE.camp === 0.95 && SIZE.town === 1.02 && SIZE.fortress === 1.1 && /Level 1 \(small\): 95%/.test(F.size_mult.quote) &&
     F.attached_add.value === 0.03 && /attached locations/.test(F.attached_add.quote) && F.attached_add.why.length > 40 &&
     SHOP.smith === 1.25 && SHOP.armourer === 1.25 && SHOP.arms === 1 && /25% higher/.test(F.shop_mult.quote) && F.shop_mult.why.length > 40 &&
     F.shop_restock.days.value === 3 && /every 3 days/.test(F.shop_restock.days.quote) && F.shop_restock.own_clock.value === true && F.shop_restock.own_clock.why.length > 40);
  let bad = [];
  for (let w = 1; w <= 600; w++) [['camp', 'arms'], ['town', 'smith'], ['town', 'armourer'], ['fortress', 'smith'], ['fortress', 'armourer'], ['fortress', 'arms']].forEach(([t, k]) => {
    const g = SP.gearBuy(F, w, { tier: t, shop: k }); if (g !== want(w, t, k)) bad.push(t + ' ' + k + ' ' + w + ': ' + g + ' not ' + want(w, t, k)); });
  const s30 = [SP.gearBuy(F, 30, { tier: 'camp', shop: 'arms' }), SP.gearBuy(F, 30, { tier: 'town', shop: 'smith' }), SP.gearBuy(F, 30, { tier: 'fortress', shop: 'smith' })];
  ok('D2 THE ONE RULE: every worth 1 to 600 at a camp\'s stall, a town\'s and a fortress\'s gun and armour shops is round(worth x size x shop); a piece worth 30: ' + s30.join(', '),
     !bad.length && s30.join() === '29,38,41', bad.slice(0, 3).join('; '));
  const three = SP.townMult(F, { tier: 'fortress', attached: 3 }), none = ['camp', 'town', 'fortress'].map(t => SP.townMult(F, { tier: t, attached: 0 }) === SIZE[t]);
  const food0 = ['camp', 'town', 'fortress'].map(t => SP.buyShown(F, 'food', { tier: t })), food3 = SP.buyEach(F, 'food', { tier: 'fortress', attached: 3 }) / SP.buyEach(F, 'food', { tier: 'fortress' });
  const tg = (((F.trade && F.trade.goods) || [])[0] || {}).id, tr = tg ? SP.tradeBuy(F, tg, { tier: 'town', attached: 2, place: 'nowhere' }) / Math.max(1e-9, SP.tradeBuy(F, tg, { tier: 'town', place: 'nowhere' })) : null;
  ok('D3 ATTACHED PLACES ADD 3 EACH: three make a fortress ' + three.toFixed(2) + ' (gear ' + SP.gearBuy(F, 100, { tier: 'fortress', shop: 'arms', attached: 3 }) + ' for a 100), its food x' + food3.toFixed(3) + (tr ? ', a trade good x' + tr.toFixed(2) + ' with two' : '') + '; none adds nothing (the stall\'s food ' + food0.join(' / ') + ')',
     Math.abs(three - 1.19) < 1e-9 && none.every(Boolean) && Math.abs(food3 - 1.19 / 1.1) < 1e-9 && SP.gearBuy(F, 100, { tier: 'fortress', shop: 'arms', attached: 3 }) === 119 && (tr == null || tr > 1));
  ok('D4 THE STANDING IS ADDED TO THE SIZE (Battle Brothers): an allied fortress\'s 0.15 off: a 100 at the market ' + SP.gearBuy(F, 100, { tier: 'fortress', shop: 'arms', relBuySub: 0.15 }) + ' (1.10 - 0.15), at its gun shop ' + SP.gearBuy(F, 100, { tier: 'fortress', shop: 'smith', relBuySub: 0.15 }),
     SP.gearBuy(F, 100, { tier: 'fortress', shop: 'arms', relBuySub: 0.15 }) === 95 && SP.gearBuy(F, 100, { tier: 'fortress', shop: 'smith', relBuySub: 0.15 }) === 119);
  const places = ['BLUE DIAMOND', 'MOB', 'CHURCH', 'REDS', 'BLUES', 'NETWORK', 'CARTEL', 'CARAVANS', 'TRADES', 'REMNANTS', 'VOLUNTEERS', 'HOMELESS', 'ANARCHISTS', 'COLORFUL'];
  let cbad = [], offs = new Set();
  places.forEach(n => { let last = null, lastDay = -9; for (let d = 0; d <= 60; d++) { const c = SP.shopClock(F, n, d);
      if (c.left < 1 || c.left > 3 || c.next !== d + c.left) cbad.push(n + ' day ' + d + ' left ' + c.left);
      if (last != null && c.period !== last) { if (!c.today) cbad.push(n + ' day ' + d + ' a delivery not called today'); if (lastDay >= 0 && d - lastDay !== 3) cbad.push(n + ' deliveries ' + lastDay + ' and ' + d); lastDay = d; if (d < 3) offs.add(d); }
      else if (c.today) cbad.push(n + ' day ' + d + ' today with no delivery');
      if (last == null) offs.add(c.left % 3); last = c.period; } });
  ok('D5 THE CLOCK: 14 places, 60 days: a delivery every 3 days to each, called TODAY on its day, the next 1 to 3 days off; the places not all on one night (' + offs.size + ' different days)',
     !cbad.length && offs.size >= 2, cbad.slice(0, 3).join('; '));
  const PG = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const sb = (PG.match(/function sellBack\(it\)\{[\s\S]*?\n\}/) || [''])[0];
  ok('D6 ONE PLACE: the page has no gear price of its own (no "(1 - rp.buySub) * tm.buy"), the shelf and their stock ask gearPrice (the engine\'s gearBuy), his sale takes the town\'s multiplier and never the shop\'s, the old fixed 3 days gone',
     !/\(1 - rp\.buySub\) \* tm\.buy/.test(PG) && /it\.price = gearPrice\(sk, it\.base\)/.test(PG) && /it\.price = gearPrice\(r\.k,/.test(PG) && /BohemiaStallPrices\.gearBuy\(STALLP/.test(PG) &&
     /townSellMult\(\)/.test(sb) && !/shopMult|gearPrice/.test(sb) && !/RESTOCK_DAYS/.test(PG) && /function restockPeriod\(\)\{ return shopClockNow\(\)\.period; \}/.test(PG));
}

/* ---------------- THE TOWN'S PAGE ---------------- */
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
function serve(plant) {
  const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]); const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
    if (plant && plant[u]) { let t = fs.readFileSync(f, 'utf8'); plant[u].forEach(([a, b]) => { if (t.indexOf(a) < 0) console.log('  (plant did not find: ' + a.slice(0, 60) + ')'); t = t.split(a).join(b); }); return rs.end(t); }
    fs.createReadStream(f).pipe(rs); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
const READ = () => { const S = BohemiaSettlement.state, k = S.open, h = document.getElementById('newstock');
  return { k, tier: S.place.tier, day: S.mapDay, name: S.place.name, items: (S.stock[k] || []).filter(it => !it.yours).map(it => ({ id: it.id, base: it.base, price: it.price })),
    head: h ? h.textContent : null, left: h ? +h.dataset.left : null, fresh: h ? h.classList.contains('fresh') : null }; };
async function walk(b, plant) {
  const srv = await serve(plant), port = srv.address().port;
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const out = { shops: [], sells: [], clock: [] };
  try {
    await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 30000 });
    const openAt = async (tier, day, name) => { await p.evaluate(a => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click();
      BohemiaSettlement.open({ place: { name: a.name, tier: a.tier }, traits: [], day: a.day, batteries: 3000 }); }, { tier, day, name }); await p.waitForTimeout(500); };
    const tapShop = async k => { const hx = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!hx) return false;
      for (let t = 0; t < 3; t++) { await p.touchscreen.tap(hx.x, hx.y); await p.waitForTimeout(800); if (await p.evaluate(k => BohemiaSettlement.state.open === k, k)) return true; } return false; };
    for (const tier of ['camp', 'town', 'fortress']) {
      await openAt(tier, 1, 'BLUE DIAMOND');
      for (const k of ['arms', 'smith', 'armourer']) { if (!(await tapShop(k))) continue; out.shops.push(await p.evaluate(READ)); }
      /* P2: one piece worth 30, at the gun shop (or the camp's arms) and at the stall */
      out.sells.push(Object.assign({ tier }, await p.evaluate(() => { const r = BohemiaSettlement._price({ id: 'gate_piece', name: 'a gate piece', base: 30, price: 30, kind: 'weapon' }); return { shop: r.sell, stall: r.stall }; })));
    }
    /* P3: the clock on two days of one town: the day before its delivery and the day it comes */
    const n = ['BLUE DIAMOND', 'MOB', 'CHURCH', 'REDS'].find(x => SP.shopClock(F, x, 0).left !== 3) || 'MOB', c0 = SP.shopClock(F, n, 4),   /* a place whose own clock is not the valley's day 0, 3, 6 (so one global clock reads it wrong) */ dIn = c0.today ? 4 : c0.next, dBefore = dIn - 1;
    for (const day of [dBefore, dIn, dIn + 1]) { await openAt('town', day, n); if (await tapShop('smith')) out.clock.push(Object.assign({ want: SP.shopClock(F, n, day) }, await p.evaluate(READ))); }
    /* P6 (ECONOMY NINE 12/6, ECONOMY SEVEN's NEXT (d)): WORLD 24 rolls the places beside a town (12/4zzm); the town screen is handed them
       as place.attached ({id, active}) and counts the working ones. A fortress with three working and one burned: its gun shop reads
       1.10 + 3 x 0.03 = 1.19 on every piece, the burned one adds nothing */
    out.beside = [];
    for (const att of [[{ id: 'ore_smelters', active: true }, { id: 'stone_watchtower', active: true }, { id: 'wheat_fields', active: true }, { id: 'lumber_camp', active: false }], []]) {
      await p.evaluate(a => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click();
        BohemiaSettlement.open({ place: { name: 'BLUE DIAMOND', tier: 'fortress', attached: a }, traits: [], day: 1, batteries: 3000 }); }, att); await p.waitForTimeout(500);
      if (await tapShop('smith')) out.beside.push(Object.assign({ handed: att.length, working: att.filter(x => x.active).length },
        await p.evaluate(() => { const R = BohemiaSettlement._price(null), c = R.ctx; return Object.assign({ attached: c.attached, mult: BohemiaStallPrices.townMult(R.file, c) }, (function () { const S = BohemiaSettlement.state; return { items: (S.stock[S.open] || []).filter(it => !it.yours).map(it => ({ id: it.id, base: it.base, price: it.price })) }; })()); })));
    }
  } catch (e) { out.err = e && e.message; }
  await ctx.close(); srv.close(); return { out, errs: errs.filter(e => !/ResizeObserver/.test(e)) };
}
function judgeP1(shops) {
  const bad = [], ratio = {};
  shops.forEach(s => { s.items.forEach(it => { const w = want(it.base, s.tier, s.k); if (it.price !== w) bad.push(s.tier + ' ' + s.k + ' ' + it.id + ' ' + it.base + ' -> ' + it.price + ' not ' + w); });
    const tb = s.items.reduce((a, it) => a + it.base, 0), tp = s.items.reduce((a, it) => a + it.price, 0); ratio[s.tier + ' ' + s.k] = tb ? (tp / tb).toFixed(3) : '-'; });
  return { bad, ratio };
}
(async () => {
  console.log('THE SHOP BY SIZE, AND THE SHOPS\' CLOCK (rules 503, 504(a))');
  const b = await chromium.launch(), errs = [];
  const w = await walk(b, null); errs.push(...w.errs);
  const j = judgeP1(w.out.shops), have = new Set(w.out.shops.map(s => s.tier + ' ' + s.k));
  ok('P1 EVERY PIECE ON EVERY SHELF is its worth x the size x the shop (' + w.out.shops.map(s => s.tier + ' ' + s.k + ' ' + s.items.length + ' pieces x' + j.ratio[s.tier + ' ' + s.k]).join(', ') + ')',
     !j.bad.length && have.has('camp arms') && (have.has('town smith') || have.has('town armourer')) && have.has('fortress smith') && have.has('fortress armourer') && w.out.shops.every(s => s.items.length >= 2), j.bad.slice(0, 3).join('; ') || w.out.err);
  const sv = {}; w.out.sells.forEach(s => { sv[s.tier] = s; });
  const sw = t => Math.max(1, Math.floor(30 * (1 / 7) * SIZE[t] + 1e-9));
  /* ECONOMY ELEVEN 12/6 (rule 544, amending 265(b)): the gear shop pays what it always paid; the stall takes no gear (null) */
  ok('P2 WHAT HE SELLS: a piece worth 30 fetches ' + ['camp', 'town', 'fortress'].map(t => t + ' ' + (sv[t] ? sv[t].shop + '/' + sv[t].stall : '?')).join(', ') + ' (the gear shop / the stall, which takes no gear since rule 544; floor(30 x 1/7 x the size): ' + ['camp', 'town', 'fortress'].map(sw).join(', ') + ')',
     ['camp', 'town', 'fortress'].every(t => sv[t] && Math.abs(sv[t].shop - 30 / 7 * SIZE[t]) < 1 && sv[t].stall === null) && sv.fortress.shop >= sv.camp.shop);
  const C = w.out.clock, sameRoll = C.length === 3 && C[1].items.map(x => x.id).join() === C[2].items.map(x => x.id).join(), newRoll = C.length === 3 && C[0].items.map(x => x.id).join() !== C[1].items.map(x => x.id).join();
  ok('P3 THE SHELF SAYS ITS CLOCK (' + ((C[0] || {}).name || '?') + '\'s gun shop, days ' + C.map(c => c.day).join(', ') + '): ' + C.map(c => '"' + c.head + '"').join(', ') + '; the same roll all through a delivery (' + sameRoll + '), a new one when it comes (' + newRoll + ')',
     C.length === 3 && C.every(c => c.left === c.want.left && !!c.fresh === !!c.want.today && /^NEW STOCK (TODAY|TOMORROW|IN \d DAYS)$/.test(c.head)) && C[1].fresh && /TODAY/.test(C[1].head) && !C[0].fresh && sameRoll && newRoll,
     JSON.stringify(C.map(c => ({ d: c.day, h: c.head, l: c.left, w: c.want })))) ;
  {
    const B = w.out.beside || [], b3 = B.filter(x => x.handed === 4)[0], b0 = B.filter(x => x.handed === 0)[0];
    const wantA = (base, n) => Math.max(1, Math.round(base * (SIZE.fortress + F.attached_add.value * n) * SHOP.smith));
    const bad = []; if (b3) b3.items.forEach(it => { if (it.price !== wantA(it.base, 3)) bad.push(it.id + ' ' + it.base + ' -> ' + it.price + ' not ' + wantA(it.base, 3)); });
    if (b0) b0.items.forEach(it => { if (it.price !== wantA(it.base, 0)) bad.push('none: ' + it.id + ' ' + it.base + ' -> ' + it.price + ' not ' + wantA(it.base, 0)); });
    const dear = b3 && b0 ? b3.items.reduce((a, it) => a + it.price, 0) / Math.max(1, b3.items.reduce((a, it) => a + it.base, 0)) : null;
    ok('P6 THE PLACES BESIDE A TOWN ON THE PAGE (ECONOMY NINE 12/6): a fortress handed four places, three working and one burned, counts ' + (b3 && b3.attached) + ' and reads x' + (b3 && b3.mult.toFixed(2)) + ' (' + (b3 && b3.items.length) + ' pieces at its gun shop, x' + (dear && dear.toFixed(3)) + ' their worth); with none it counts ' + (b0 && b0.attached) + ' and reads x' + (b0 && b0.mult.toFixed(2)),
       !!b3 && !!b0 && b3.attached === 3 && Math.abs(b3.mult - 1.19) < 1e-9 && b0.attached === 0 && Math.abs(b0.mult - 1.10) < 1e-9 && b3.items.length >= 2 && !bad.length, bad.slice(0, 3).join('; ') || w.out.err);
  }
  /* P4 the real page */
  const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  let d = null, got = null;
  try { d = await open({ profile: 'phone_portrait', door: 120000, engage: true }); const P = d.page;
    await P.waitForTimeout(4000);
    await d.fr.evaluate(() => { try { if (LOOP && LOOP.open) return; const bs = ctBases(), n = Object.keys(bs)[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); } catch (e) {} }).catch(() => {});
    let sf = null; for (let i = 0; i < 40 && !sf; i++) { await P.waitForTimeout(400); for (const x of P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place; } catch (e) { return false; } }).catch(() => false)) sf = x; }
    await P.waitForTimeout(1500);
    const k = sf && await sf.evaluate(() => ['smith', 'armourer', 'arms'].find(k => BohemiaSettlement.where(k)));
    if (k) { const wh = await sf.evaluate(k => BohemiaSettlement.where(k), k), fb = await (await sf.frameElement()).boundingBox();
      for (let t = 0; t < 4; t++) { await P.touchscreen.tap(fb.x + wh.x, fb.y + wh.y); await P.waitForTimeout(1300); if (await sf.evaluate(k => BohemiaSettlement.state.open === k, k)) break; await P.waitForTimeout(1000); }
      got = await sf.evaluate(() => { const S = BohemiaSettlement.state, k = S.open, R = BohemiaSettlement._price(null), c = R.ctx, STALLP = R.file, plain = Object.assign({}, c, { shop: null }), h = document.getElementById('newstock');
        const items = (S.stock[k] || []).filter(it => !it.yours);
        return { k, tier: S.place.tier, name: S.place.name, day: S.mapDay, n: items.length,
          same: items.every(it => it.price === BohemiaStallPrices.gearBuy(STALLP, it.base, c)),
          over: items.filter(it => it.base >= 8).every(it => k === 'arms' ? it.price === BohemiaStallPrices.gearBuy(STALLP, it.base, plain) : it.price > BohemiaStallPrices.gearBuy(STALLP, it.base, plain)),
          mult: BohemiaStallPrices.townMult(STALLP, c) * BohemiaStallPrices.shopMult(STALLP, k),
          head: h ? h.textContent : null, left: h ? +h.dataset.left : null, clock: BohemiaStallPrices.shopClock(STALLP, S.place.name, S.mapDay || 0) }; }); }
  } catch (e) { got = { err: e.message }; }
  ok('P4 THE REAL PAGE (the demo, upright): ' + (got && got.name) + ' (' + (got && got.tier) + ', day ' + (got && got.day) + '), its ' + (got && got.k) + ': ' + (got && got.n) + ' pieces at x' + (got && got.mult && got.mult.toFixed(3)) + ' from its own knobs, the shop over the market: ' + (got && got.over) + '; the head "' + (got && got.head) + '"',
     !!got && got.n >= 2 && got.same && got.over && got.left === got.clock.left && /^NEW STOCK/.test(got.head || ''), got && got.err);
  if (d) await d.close();
  ok('P5 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  if (process.argv.includes('--plant')) {
    QUIET = true;
    const pA = await walk(b, { '/engine/bohemia_stall_prices.js': [['return (m && shop && m[shop] != null) ? m[shop] : 1;', 'return 1;']] }), jA = judgeP1(pA.out.shops);
    const pB = await walk(b, { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': [['function restockPeriod(){ return shopClockNow().period; }', 'function restockPeriod(){ return Math.floor(((typeof S.mapDay === "number") ? S.mapDay : 0) / 3); }'],
      ['nw.dataset.left = ck.left; nw.textContent = shopClockWords(ck);', 'nw.dataset.left = 3 - (S.mapDay | 0) % 3; nw.textContent = shopClockWords({left: 3 - (S.mapDay | 0) % 3, today: (S.mapDay | 0) % 3 === 0});']] });
    QUIET = false;
    const CB = pB.out.clock, clockOk = CB.length === 3 && CB.every(c => c.left === c.want.left && !!c.fresh === !!c.want.today);
    ok('PLANT the shop\'s markup out of the engine turns P1 red (' + jA.bad.length + ' wrong prices); the page on one global clock turns P3 red (' + !clockOk + ')', jA.bad.length > 0 && !clockOk);
  }
  await b.close();
  console.log('THE SHOP BY SIZE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
