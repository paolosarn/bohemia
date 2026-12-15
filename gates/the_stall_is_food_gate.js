#!/usr/bin/env node
/* ============================================================================
   THE STALL IS FOOD (ECONOMY ELEVEN, 12/6/26; VAMILY rules 544 and 550).
   PAOLO 12/6, rule 544, his screenshot of the stall's 'YOUR GEAR: THEY TAKE ANY OF IT, A SMALL PLACE PAYS LESS' with three pistols:
   'I don't want my gear to be able to be sold at the market stall where I buy the food and shit like that, bro. Like, it's just
   fucking with the UI. It's so ugly.' (amends his own 265(b), FINISHER 11/2's __EVERY_STALL_BUYS__.)
   PAOLO 12/6, rule 550, his screenshot of the stall's 'A DOG FROM THE WATCH: Guard Dog, BUY 40': 'Bro, why the fuck am I able to buy
   dogs from stalls? No, that's not correct, bro. You can only buy them when you see kennels.'
   The design: records/BOHEMIA_ECONOMY_ELEVEN_THE_STALL_IS_FOOD_AND_THE_DOG_IS_THE_KENNELS_12_6_26.md (rule 556).
     STATIC (node)
     F1 THE STALL'S CODE: the town screen carries no gear list at the stall (no stallGearLines, no __EVERY_STALL_BUYS__, no STALLGEAR),
        its stall draws the meat (stallMeatLines) and no dog (no BohemiaDogStall.lines or stock); the keeper's two gear lines are drafts
     F2 THE KENNEL ONLY: slices/bohemia_dog_stall.js draws no stall dog (no 'stalldogs', no watch, no stock); hounds.json sells from the
        kennel alone (Battle Brothers' market row is bb_market, a source); the roll (engine/bohemia_shelf_odds.js dogs) over 3,000 places
        with every mix of watches gives a dog only where there is a kennel, and only 'kennel' dogs
     ON THE PAGE (the town screen alone, a phone upright, 390 x 844)
     G1 *** NO GEAR AT THE STALL *** a fortress with a stone watchtower, a gun shop and an armourer; his stash a weapon, an armour piece,
        a dog, a cut of meat and a sack: THE STALL lists no weapon, armour or accessory to sell and no dog, no 'YOUR GEAR'; it lists the
        meat (the cut sells; RE-AIMED 12/15 by STORE FIVE to VAMILY rule 659(f): the sack sells too, no stew pot asked for); the keeper says
        where gear sells (the smith or the armourer)
     G2 THE MEAT SELLS AT THE STALL: two taps on the cut: paid what the town pays for it (sellBack), the cut gone from the stash
     G3 *** EVERY GEAR SHOP STILL BUYS *** the smith and the armourer each show the weapon and the armour in their bag at the town's one
        price (sellBack, what the stall paid before), and the stall's price for gear is none
     G5 RE-AIMED 12/15 (STORE FIVE, VAMILY rule 659(f): 'wtf is this convaluted stew pot requiremnet man'; it was 'A SACK NOBODY HERE
        TAKES', rule 522(d)): A SACK SELLS IN EVERY TOWN BUT THE CHURCH: at the Remnants' armourer (no stew pot) the sack's bag tile
        has a price; at the Church's smith it says NO and its sell is greyed; at the Mob's smith it sells
     G4 A TOWN WITH NO GEAR SHOP: the keeper says nobody here buys it (his gear rides to the next town)
     D1 *** DOGS ONLY AT THE KENNEL *** a town with a kennel, a watch, a smith, an armourer, a bar, a barber, a clinic: every building
        opened in turn; no sheet but the kennel's lists a dog to buy
     D2 THE KENNEL sells the Guard Dog (WAR DOGS, BRED HERE)
     PLANTED (--plant): the stall lists the whole stash again (G1 red); the stall draws the kennel's dogs again (D1 red)
   node gates/the_stall_is_food_gate.js [static] [--plant]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), STATIC = process.argv.includes('static');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 400) + ']' : '')); return c; };
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

function statics() {
  console.log('\n-- static --');
  const scr = read('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), dog = read('slices/bohemia_dog_stall.js');
  const sheet = (scr.match(/function stallSheet\(k, body, acts, line\)\{[\s\S]*?\n\}/) || [''])[0];
  const f1 = { noGearList: !/stallGearLines|__EVERY_STALL_BUYS__|STALLGEAR/.test(scr), meat: /acts\.appendChild\(stallMeatLines\(\)\)/.test(sheet), noDog: !/BohemiaDogStall\.(lines|stock)\(/.test(scr),
    words: /gear_here:\[\{text:[^\]]*draft:true/.test(scr) && /gear_none:\[\{text:[^\]]*draft:true/.test(scr), keeper: /stallGearSay\(\)/.test(sheet) };
  ok('F1 the stall\'s code: ' + JSON.stringify(f1), Object.keys(f1).every(k => f1[k]));
  const H = JSON.parse(read('records/target/bb/hounds.json')), SO = require(path.join(ROOT, 'engine', 'bohemia_shelf_odds.js')), WS = require(path.join(ROOT, 'engine', 'bohemia_world_seed.js'));
  const r = WS.rng(5505), POSTS = ['stone_watchtower', 'fortified_outpost', 'wooden_watchtower', 'militia_trainingcamp'], SHOPS = ['dogs', 'smith', 'armourer', 'bar', 'barber'];
  let withK = 0, dogsK = 0, without = 0, dogsW = 0, notKennel = 0;
  for (let i = 0; i < 3000; i++) {
    const posts = POSTS.filter(() => r() < 0.5), shops = SHOPS.filter(() => r() < 0.4), d = SO.dogs({ name: 'X', mixFor: 'X', shops, posts }, H, r);
    if (shops.indexOf('dogs') >= 0) { withK++; dogsK += d.length; } else { without++; dogsW += d.length; }
    notKennel += d.filter(x => x.at !== 'kennel').length;
  }
  const f2 = { module: !/stalldogs|function watch\(|function stock\(|stock: stock/.test(dog), data: Object.keys(H.shops.value).join() === 'kennel' && !!H.shops.bb_market };
  ok('F2 the kennel only: ' + JSON.stringify(f2) + '; the roll: ' + withK + ' places with a kennel gave ' + dogsK + ' dogs, ' + without + ' without gave ' + dogsW + ', dogs not from a kennel ' + notKennel,
     f2.module && f2.data && dogsK === withK && dogsW === 0 && notKennel === 0);
}

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
  const plant = PLANT ? { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': [
    ["return x.it && x.it.kind === 'meat'; }); }", "return x.it && x.it.id; }); }"],
    ['try{ acts.appendChild(stallMeatLines()); }catch(e){}', 'try{ acts.appendChild(stallMeatLines()); }catch(e){} try{ acts.appendChild(BohemiaDogStall.lines(DOG_STALL)); }catch(e){}']] } : {};
  const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u);
    if (!f.startsWith(ROOT)) { s.writeHead(404); s.end(); return; }
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
      if (plant[u]) { let t = b.toString('utf8'); plant[u].forEach(([a, c]) => { if (t.indexOf(a) < 0) console.log('  (plant did not find: ' + a.slice(0, 60) + ')'); t = t.split(a).join(c); }); s.end(t); return; }
      s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

/* the stall as it stands: every sell line, what it is, and every dog line, and the words on the sheet */
const STALL = () => {
  const b = document.getElementById('sbody'), lines = [...b.querySelectorAll('.stgline')];
  const stash = (BohemiaSettlement.state.stash || []).filter(Boolean);
  const kindOf = el => { const id = el.dataset.id, i = el.dataset.meat != null ? +el.dataset.meat : el.dataset.gear != null ? +el.dataset.gear : -1, it = i >= 0 ? BohemiaSettlement.state.stash[i] : stash.find(x => x.id === id); return it ? it.kind : (el.dataset.dog ? 'dog' : '?'); };
  return { open: BohemiaSettlement.state.open, kinds: lines.map(kindOf), meat: [...b.querySelectorAll('#stallmeat .stgline')].map(l => ({ id: l.dataset.id, sell: l.dataset.sell, no: l.dataset.no || null, off: !!l.querySelector('.sb[disabled], .sb[data-side=sell].off') })),
    dogs: b.querySelectorAll('.stdog, [data-dog]').length, text: b.innerText, said: (b.querySelector('.say p') || {}).textContent || '', bats: BohemiaSettlement._bats() };
};

async function townPage() {
  console.log('\n-- the town screen alone, a phone upright' + (PLANT ? ', WITH PLANTS' : '') + ' --');
  const srv = await serve(), PORT = srv.address().port;
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear(); } } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaDogStall && BohemiaDogStall.ready() && window.__THE_DOG_FOR_SALE && window.BohemiaStallPrices, null, { timeout: 30000 });
    const open = async pl => { await p.evaluate(pl => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); BohemiaSettlement.open({ place: pl, traits: [], day: 1, batteries: 400 }); }, pl); await p.waitForTimeout(1200); };
    /* his stash: a weapon and an armour piece off this town's own shelves, a dog, a cut of meat, a sack (WORLD 27's cut, rule 522) */
    const seed = () => p.evaluate(() => { const S = BohemiaSettlement.state, w = (S.stock.smith || [])[0] || { id: 'gate_pistol', name: 'Pistol', kind: 'weapon', base: 30, price: 30 }, a = (S.stock.armourer || [])[0];
      const cut = { id: 'meat', kind: 'meat', meat: 'meat', beast: 'feral_bull', kg: 40, base: 10, name: 'feral bull meat, fresh, 20h', nums: 'FRESH FERAL BULL MEAT. ANY STALL BUYS IT.', fresh: 1200, keep: false };
      const sack = { id: 'mystery_meat', kind: 'meat', meat: 'mystery', kg: 31, base: 62, name: 'meat in a sack, 20h', nums: 'MEAT IN A SACK.', fresh: 1200, keep: false };
      const dog = { id: 'guard_dog', kind: 'dog', name: 'Guard Dog', base: 41, price: 41, keep: true };
      S.stash = [w, a].filter(Boolean).map(it => Object.assign(JSON.parse(JSON.stringify(it)), { keep: true })).concat([dog, cut, sack]);
      try { localStorage.setItem('bohemia.bag.v1', JSON.stringify(S.stash)); } catch (e) {}
      return S.stash.map(it => ({ id: it.id, kind: it.kind, sell: BohemiaSettlement._price(it).sell, stall: BohemiaSettlement._price(it).stall })); });
    const FORT = { tier: 'fortress', name: 'Remnants', mixFor: 'Remnants', mix: ['smith', 'armourer', 'bar'], shops: ['armourer', 'bar', 'smith', 'training'], posts: ['stone_watchtower'] };
    await open(FORT);
    const stash = await seed();
    await p.evaluate(() => window.__THE_DOG_FOR_SALE({ stall: true })); await p.waitForTimeout(500);
    const st = await p.evaluate(STALL);
    const gearKinds = st.kinds.filter(k => k !== 'meat'), cut = st.meat.find(m => m.id === 'meat'), sack = st.meat.find(m => m.id === 'mystery_meat');
    const kinds = stash.map(x => x.kind);
    ok('*** G1 NO GEAR AT THE STALL *** his stash ' + JSON.stringify(kinds) + '; THE STALL lists ' + JSON.stringify(st.kinds) + ', dogs ' + st.dogs + (/YOUR GEAR/.test(st.text) ? ', SAYS YOUR GEAR' : '') + '; the meat ' + JSON.stringify(st.meat) + '; the keeper: "' + st.said + '"',
       st.open === 'stall' && kinds.indexOf('weapon') >= 0 && kinds.some(k => k !== 'weapon' && k !== 'dog' && k !== 'meat') && !gearKinds.length && st.dogs === 0 && !/YOUR GEAR|Guard Dog/.test(st.text)
       && !!cut && !cut.no && +cut.sell > 0 && !!sack && !sack.no && !sack.off && +sack.sell > 0 && /the smith|the armourer/.test(st.said));   /* rule 659(f): the sack sells here too */
    /* G2 the cut sells, two taps */
    const want = stash.find(x => x.id === 'meat').sell, before = st.bats;
    const sel = '#stallmeat .stgline[data-id="meat"] .sb[data-side=sell]';   /* STORE FIVE 12/15 (rule 659): the row's SELL 1; two taps are still one sale */
    await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel);
    const kb = await (await p.$(sel)).boundingBox(); await p.touchscreen.tap(kb.x + kb.width / 2, kb.y + kb.height / 2); await p.waitForTimeout(120); await p.touchscreen.tap(kb.x + kb.width / 2, kb.y + kb.height / 2); await p.waitForTimeout(400);   /* a finger's double tap on the same place: one sale (the row keeps its place when its last cut is sold) */
    const after = await p.evaluate(() => ({ bats: BohemiaSettlement._bats(), sold: window.__STALL_MEAT_SOLD || null, cuts: BohemiaSettlement.state.stash.filter(it => it && it.id === 'meat').length }));
    ok('G2 the meat sells at the stall: two taps, ' + before + ' -> ' + after.bats + ' (the town pays ' + want + '), the cut ' + (after.cuts ? 'STILL IN THE STASH' : 'gone') + ', ' + JSON.stringify(after.sold),
       after.bats - before === want && after.cuts === 0 && after.sold && after.sold.p === want);
    /* G3 the gear shops: the weapon and the armour in each bag at the town's one price; the stall's price for gear is none */
    const g3 = [];
    for (const k of ['smith', 'armourer']) {
      await p.evaluate(k => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }, k);
      const t = await p.evaluate(k => BohemiaSettlement._sheet(k), k); await p.waitForTimeout(400);
      g3.push(Object.assign({ k, opened: t != null }, await p.evaluate(() => ({ tiles: [...document.querySelectorAll('#baggrid .slot.full')].map(e => ({ id: e.dataset.id, sells: e.dataset.sells != null && e.dataset.sells !== '' ? +e.dataset.sells : null })) }))));
    }
    /* G5 RE-AIMED 12/15 (rule 659(f)): the sack at this armourer (the Remnants: no stew pot) has a price; at the Church it says NO */
    const tileOf = () => p.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].find(e => e.dataset.id === 'mystery_meat'); return { tile: !!t, nosale: !!(t && t.classList.contains('nosale')), word: t ? (t.querySelector('em') || {}).textContent : null, sells: t && t.dataset.sells != null && t.dataset.sells !== '' ? +t.dataset.sells : null }; });
    const g5 = await tileOf();
    await open({ tier: 'town', name: 'Church', mixFor: 'Church', mix: ['smith', 'armourer', 'bar'], shops: ['armourer', 'bar', 'smith'], posts: [] });
    await seed(); await p.evaluate(() => BohemiaSettlement._sheet('smith')); await p.waitForTimeout(400);
    const ch = await tileOf();
    await open({ tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'armourer', 'bar'], shops: ['armourer', 'bar', 'smith'], posts: [] });
    await seed();
    const mob = await p.evaluate(() => { BohemiaSettlement._sheet('smith'); const it = BohemiaSettlement.state.stash.find(x => x && x.id === 'mystery_meat'); return { sell: BohemiaSettlement._price(it).sell }; });
    ok('G5 a sack sells in every town but the Church: the Remnants\' armourer ' + JSON.stringify(g5) + '; the Church\'s smith ' + JSON.stringify(ch) + '; the Mob\'s pays ' + mob.sell,
       g5.tile && !g5.nosale && g5.sells >= 1 && ch.tile && ch.nosale && ch.word === 'NO' && mob.sell >= 1);
    const gearIds = stash.filter(x => x.kind !== 'meat' && x.kind !== 'dog');
    ok('*** G3 EVERY GEAR SHOP STILL BUYS *** ' + g3.map(s => s.k + ': ' + s.tiles.filter(t => gearIds.some(g => g.id === t.id)).map(t => t.id + ' ' + t.sells).join(', ')).join('; ') + '; the town\'s one price ' + gearIds.map(g => g.id + ' ' + g.sell + ' (the stall: ' + g.stall + ')').join(', '),
       gearIds.length >= 2 && g3.length === 2 && g3.every(s => s.opened && gearIds.every(g => s.tiles.some(t => t.id === g.id && t.sells === g.sell))) && gearIds.every(g => g.stall === null && g.sell >= 1));
    /* G4 a town with no gear shop */
    await open({ tier: 'town', name: 'Blues', mixFor: 'Blues', mix: ['bar', 'barber'], shops: ['bar', 'barber'], posts: [] });
    await seed();
    await p.evaluate(() => window.__THE_DOG_FOR_SALE({ stall: true })); await p.waitForTimeout(400);
    const g4 = await p.evaluate(STALL);
    ok('G4 a town with no gear shop: the stall lists ' + JSON.stringify(g4.kinds) + '; the keeper: "' + g4.said + '"', g4.kinds.every(k => k === 'meat') && /Nobody in this town|nobody here/i.test(g4.said));
    /* D1 every building of a town with a kennel and a watch: only the kennel lists a dog */
    const KT = { tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs', 'smith', 'armourer', 'barber', 'clinic'], shops: ['armourer', 'bar', 'barber', 'clinic', 'dogs', 'smith'], posts: ['stone_watchtower', 'fortified_outpost'] };
    await open(KT);
    await p.evaluate(() => { let h = window.__THE_DOG_FOR_SALE(), n = 0; while (!h.dogs.length && n < 20) { h = window.__THE_DOG_FOR_SALE({ day: (h.day | 0) + 3 }); n++; } });
    const order = await p.evaluate(() => (window.__TOWN_MIX_HERE && window.__TOWN_MIX_HERE.order) || []);
    const seen = {};
    for (const k of order) {
      await p.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); });
      await p.evaluate(k => BohemiaSettlement._sheet(k), k); await p.waitForTimeout(250);
      seen[k] = await p.evaluate(() => { const b = document.getElementById('sbody'); if (!b) return -1; return b.querySelectorAll('.stdog .sb.buy, [data-dog] .sb.buy').length + [...document.querySelectorAll('#shelfgrid .slot.full')].filter(t => t.isConnected && t.offsetParent && t.__it && t.__it.kind === 'dog').length; });   /* RE-AIMED DOGS THREE 12/12 (rule 630): the kennel's dog is a tile on the shop's shelf */
    }
    const dogAt = Object.keys(seen).filter(k => seen[k] > 0);
    ok('*** D1 DOGS ONLY AT THE KENNEL *** ' + order.length + ' buildings opened: ' + JSON.stringify(seen) + '; a dog to buy at ' + JSON.stringify(dogAt),
       order.indexOf('stall') >= 0 && order.indexOf('dogs') >= 0 && order.length >= 5 && dogAt.length === 1 && dogAt[0] === 'dogs');
    await p.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); });
    const kt = await p.evaluate(() => (BohemiaSettlement._sheet('dogs'), document.getElementById('shelfgrid') ? 'THEIR SHELF: ' + [...document.querySelectorAll('#shelfgrid .slot.full')].map(t => t.getAttribute('aria-label')).join(', ') : ''));   /* RE-AIMED DOGS THREE 12/12 (rule 630): the kennel is THE SHOP */
    ok('D2 THE KENNEL sells the Guard Dog: "' + kt.slice(0, 80) + '"', /THEIR SHELF/.test(kt) && /Guard Dog/.test(kt));
  } finally { await b.close(); srv.close(); }
  return errs;
}

(async () => {
  statics();
  if (!STATIC) {
    let errs = [];
    try { errs = await townPage(); } catch (e) { ok('the town screen ran', false, String(e.stack || e.message).slice(0, 400)); }
    ok('nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  }
  console.log('\nTHE STALL IS FOOD: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
