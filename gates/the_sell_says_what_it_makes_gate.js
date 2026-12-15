#!/usr/bin/env node
/* ============================================================================
   THE SELL SAYS WHAT IT MAKES  (UI NINE, 12/6/26; VAMILY rule 528(a)(c), Paolo 12/6 with his screenshot
   records/paolo_screens/BOHEMIA_PAOLO_TRADE_GOODS_SELL_IN_GREEN_AT_A_LOSS_12_6_26.jpg: 'these plus numbers should be red as fuck as long
   as you are not making the same amount you paid, or more... I don't want the +1, +4 profit; just show me red until it's really making a
   buck'; 'I bought the bottle of pharmacy stock for like 75'). MEASURED: the stall's SELL drew '+52' in green on the pharmacy stock he
   paid about 75 for. Rules 495 (one arithmetic, engine/bohemia_stall_prices.js sellRead), 512.
     STATIC (node)
     R1 THE TABLE AND THE ARITHMETIC: records/target/bb/stall_prices.json sell_green_at holds the share (with its source and why); sellRead:
        his case (paid 75, sells 52) is '-23' and red; even is '0' and red; a thin gain (25 -> 30) red; a real buck (25 -> 32) green; a
        piece he never paid for, worth 40: sold for 3 red, for 12 green; a file without the number reads nothing green
     R2 ONE PLACE: the town screen and the crew screen read sellRead and type no share of their own; the stall sells the very piece its
        box read (tradeSellPiece in the box and in the sale)
     ON THE PAGE (the town screen alone, a phone upright, real touches)
     P1 HIS CASE: Mob's stall (Cartel makes the stock), one pharmacy stock carried, paid 75: its SELL box reads what it makes (the sale
        less 75) big, red, the sale price small under it with the word SELL; nowhere a '+' and the sale price alone
     P2 A REAL BUCK: the same good carried, paid well under what Mob pays: the box green, '+' and the gain
     P3 BACK: at Mob's stall its own good bought (two taps): the BACK box reads '0', red, 'BACK' and the price under it
     P4 THE SMITH'S BAG: a piece bought at Mob's smith (two taps, to the stash) reads what it makes in red (a shop pays far under its price);
        the strip's Sell it says the same; a sale's words after it name what it made
     P5 nothing threw
   PLANTED (P1's page): the box drawn the old way ('+' and the price, green): P1 red.
   node gates/the_sell_says_what_it_makes_gate.js [--no-page]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); return c; };
const SP = require(path.join(ROOT, 'engine', 'bohemia_stall_prices.js'));
const FILE = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/stall_prices.json'), 'utf8'));

function statics() {
  console.log('\n-- static --');
  const T = FILE.sell_green_at, r = (p, g, w) => SP.sellRead(FILE, p, g, w);
  const his = r(75, 52), even = r(33, 33), thin = r(25, 30), buck = r(25, 32), findLow = r(null, 3, 40), findHigh = r(null, 12, 40), none = SP.sellRead({}, 25, 40);
  ok('R1 THE TABLE AND THE ARITHMETIC: sell_green_at ' + (T && T.value) + ' (source ' + !!(T && T.source) + ', why ' + !!(T && T.why) + '); his 75 -> 52 reads ' + his.word + (his.green ? ' GREEN' : ' red') + '; even ' + even.word + (even.green ? ' GREEN' : ' red') +
     '; 25 -> 30 ' + thin.word + (thin.green ? ' GREEN' : ' red') + '; 25 -> 32 ' + buck.word + (buck.green ? ' green' : ' RED') + '; a find worth 40 for 3 ' + findLow.word + (findLow.green ? ' GREEN' : ' red') + ', for 12 ' + findHigh.word + (findHigh.green ? ' green' : ' RED') + '; no number in the file: green ' + none.green,
     !!T && typeof T.value === 'number' && T.value > 0 && !!T.source && !!T.why && his.word === '-23' && !his.green && even.word === '0' && !even.green && thin.word === '+5' && !thin.green && buck.word === '+7' && buck.green && !findLow.green && findHigh.green && !none.green);
  const town = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'), crew = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ROSTER_SCREEN.html'), 'utf8');
  const blk = (s) => { const a = s.indexOf('__THE_SELL_SAYS_WHAT_IT_MAKES__'); return a < 0 ? '' : s.slice(a, a + 6000); };
  const reads = /BohemiaStallPrices\.sellRead\(STALLP/.test(town) && /BohemiaStallPrices\.sellRead\(SELLF/.test(crew) && /engine\/bohemia_stall_prices\.js/.test(crew);
  const typed = /0\.25|sell_green_at/.test(blk(town)) || /0\.25|sell_green_at/.test(blk(crew));
  const same = (town.match(/tradeSellPiece\(row, x\)/g) || []).length >= 3;
  /* EYES 7's lead (walk 4): the supplies are one pooled count, no unit knows what he paid: their SELL says the price with no '+' */
  const kAt = town.indexOf('function stallBox(') >= 0 ? town.indexOf('function stallBox(') : town.indexOf('function paintKey(');   /* RE-AIMED 12/15 (rule 659): the stall's keys are painted by paintKey */
  const sb = kAt < 0 ? '' : town.slice(kAt, kAt + 2600), noPlus = !!sb && !/side === 'sell' \? '\+'/.test(sb) && !/'Sold\. \+'/.test(town);
  ok('R2 ONE PLACE: the town screen and the crew screen read sellRead (' + reads + '), neither types a share of its own (' + !typed + '); the stall sells the piece its box read (' + same + '); the supplies\' SELL and its words carry no plus (' + noPlus + ')', reads && !typed && same && noPlus);
}

async function page(plant) {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml' };
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; }
      /* RE-AIMED 12/15 (STORE FIVE, rule 659): the plant draws the key the old way in paintKey (no gain read, a '+' before the sale price) */
      if (plant && /BOHEMIA_SETTLEMENT_SCREEN\.html$/.test(f)) b = Buffer.from(String(b).replace("var cap = b.children[0], sp = b.children[1], go = b.children[2], gr = x.read || null, hide = !!x.hide;", "var cap = b.children[0], sp = b.children[1], go = b.children[2], gr = null, hide = !!x.hide;").replace("var t = hide ? '' : gr ? gr.word : x.p != null ? String(x.p) : '';", "var t = hide ? '' : gr ? gr.word : x.p != null ? (side === 'sell' ? '+' : '') + x.p : '';"));
      res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(b); }); }); s.listen(0, '127.0.0.1', () => r(s)); });
  const PORT = srv.address().port, { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const b = await chromium.launch(), errs = [];
  const tag = plant ? 'PLANTED ' : '';
  let out = null;
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear(); } } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaStallPrices && BohemiaSettlement._price(null).file, null, { timeout: 30000 });
    const MOB = { tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'armourer', 'bar'], shops: ['armourer', 'bar', 'smith'], posts: [] };
    /* his stash: pharmacy stock carried, bought at the Cartel for `paid` (the stall's own piece, BohemiaStallPrices.tradeItem) */
    const carry = async (paid) => { await p.evaluate(([paid]) => { const F = BohemiaSettlement._price(null).file; const it = BohemiaStallPrices.tradeItem(F, 'pharmacy_stock', { place: 'Cartel', paid: paid, day: 0 });
      localStorage.setItem('bohemia.bag.v1', JSON.stringify([it])); }, [paid]); await p.evaluate((pl) => BohemiaSettlement.open({ place: pl, traits: [], batteries: 400 }), MOB); await p.waitForTimeout(700); };
    const tapAt = async (pt, n) => { for (let i = 0; i < (n || 1); i++) { await p.touchscreen.tap(Math.round(pt.x), Math.round(pt.y)); await p.waitForTimeout(150); } await p.waitForTimeout(500); };
    const tapSel = async (sel, n) => { const h = await p.$(sel); if (!h) return false; await h.scrollIntoViewIfNeeded().catch(() => {}); const bb = await h.boundingBox(); if (!bb) return false; await tapAt({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }, n); return true; };
    const openShop = async (k) => { const at = await p.evaluate(k => BohemiaSettlement._where(k), k); if (!at) return false; await tapAt(at); for (let i = 0; i < 20 && (await p.evaluate(() => BohemiaSettlement.state.open)) !== k; i++) await p.waitForTimeout(200); return (await p.evaluate(() => BohemiaSettlement.state.open)) === k; };
    const box = (good, side) => p.evaluate(([good, side]) => { const b = document.querySelector('#stallgoods .tgline[data-good="' + good + '"] .sb.' + side); if (!b) return null; const R = b.getBoundingClientRect();
      /* RE-AIMED 12/15 (STORE FIVE, VAMILY rule 659): a key is made once (its word, the gain big, the sale price small under it); its 'small'
         is the key's word (SELL, BACK) and the price under the gain, read off the two parts the key keeps */
      const big = b.querySelector('.sp'), cap = b.querySelector('small.cap'), got = b.querySelector('small.sgot'), col = big ? getComputedStyle(big).color : '';
      const small = cap && got && got.style.display !== 'none' ? { textContent: String(cap.textContent).split(' ')[0] + ' ' + got.textContent } : b.querySelector('small');
      return { text: b.innerText.replace(/\s+/g, ' ').trim(), big: big ? big.textContent : null, small: small ? small.textContent.replace(/\s+/g, ' ').trim() : null, red: b.classList.contains('loss'), green: b.classList.contains('gain'), col, gain: b.dataset.gain, paid: b.dataset.paid,
        onGlass: R.width > 20 && R.bottom <= innerHeight && R.top >= 0, sell: +(b.closest('.tgline').dataset.sell || 0) }; }, [good, side]);
    /* P1 his case */
    await carry(75);
    const st1 = await openShop('stall');
    await p.evaluate(() => { const b = document.querySelector('#stallgoods .tgline[data-good="pharmacy_stock"]'); if (b) b.scrollIntoView({ block: 'center' }); });
    const b1 = await box('pharmacy_stock', 'sell');
    const shot = async (name) => { const PS = require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js')); const ln = await p.$('#stallgoods'); const bb = ln && await ln.boundingBox(); if (!bb) return;
      await p.screenshot({ path: PS.proofShot(path.join(ROOT, 'records/target', name)), clip: { x: 0, y: Math.max(0, bb.y - 6), width: 390, height: Math.min(844 - Math.max(0, bb.y - 6), bb.height + 12) } }).catch(() => {}); };   /* the VOTE card's pictures: scratch unless --shoot */
    if (!plant) await shot('UI_NINE_SELL_HIS_CASE_12_6.png');
    const want1 = b1 ? b1.sell - 75 : null, w1 = want1 == null ? null : (want1 > 0 ? '+' : want1 < 0 ? '-' : '') + Math.abs(want1);
    const redCol = c => { const m = String(c).match(/\d+/g); return m && +m[0] > 150 && +m[1] < 90; };
    out = { b1 };
    ok(tag + 'P1 HIS CASE (Mob, pharmacy stock paid 75): the stall open (' + st1 + '); the SELL box reads "' + (b1 && b1.text) + '": what it makes ' + (b1 && b1.big) + ' (the sale ' + (b1 && b1.sell) + ' less 75 is ' + w1 + '), ' + (b1 && b1.red ? 'red' : 'NOT RED') + ' (' + (b1 && b1.col) + '), the sale price small under it ("' + (b1 && b1.small) + '")',
       !!b1 && b1.big === w1 && b1.red && !b1.green && redCol(b1.col) && /^SELL\s*\d+$/.test(b1.small || '') && +String(b1.small).replace(/\D/g, '') === b1.sell && !/\+\s*\d/.test(b1.text.replace(w1, '')) && b1.onGlass, JSON.stringify(b1));
    if (plant) { await ctx.close(); return out; }
    /* P2 a real buck: paid well under what Mob pays */
    const sell = b1 ? b1.sell : 0, cheap = Math.max(1, Math.floor(sell / 1.6));
    await carry(cheap); await openShop('stall');
    await p.evaluate(() => { const b = document.querySelector('#stallgoods .tgline[data-good="pharmacy_stock"]'); if (b) b.scrollIntoView({ block: 'center' }); });
    const b2 = await box('pharmacy_stock', 'sell');
    await shot('UI_NINE_SELL_A_REAL_BUCK_12_6.png');
    ok('P2 A REAL BUCK (paid ' + cheap + ', Mob pays ' + sell + '): the box reads ' + (b2 && b2.big) + ', ' + (b2 && b2.green ? 'green' : 'NOT GREEN'), !!b2 && b2.green && !b2.red && b2.big === '+' + (sell - cheap), JSON.stringify(b2));
    /* P3 BACK: Mob's own good bought here, its BACK box */
    const own = await p.evaluate(() => { const l = document.querySelector('#stallgoods .tgline[data-made="1"]'); return l ? l.dataset.good : null; });
    const bought = own ? await tapSel('#stallgoods .tgline[data-made="1"] .sb.buy', 2) : false;
    const b3 = own ? await box(own, 'sell') : null;
    ok('P3 BACK: Mob\'s own ' + own + ' bought by two taps (' + bought + '): its box reads "' + (b3 && b3.text) + '", ' + (b3 && b3.red ? 'red' : 'NOT RED'), !!b3 && b3.big === '0' && b3.red && /^BACK\s*\d+$/.test(b3.small || ''), JSON.stringify(b3));
    /* P4 the smith's bag: a piece bought to the stash */
    await p.evaluate(() => { try { BohemiaSettlement._hide(); } catch (e) {} }); await p.waitForTimeout(400);
    const sm = await openShop('smith');
    const sel = await p.evaluate(() => { const t = [...document.querySelectorAll('#shelfgrid .slot.full')].filter(x => x.__it && !x.classList.contains('dear') && !x.classList.contains('yours')).sort((a, b) => a.__it.price - b.__it.price)[0]; if (!t) return null; t.setAttribute('data-gate-buy', '1'); return { id: t.__it.id, price: t.__it.price }; });
    if (sel) { await tapSel('[data-gate-buy="1"]', 1); const ts = await p.$('#buystash'); if (ts) { const bb = await ts.boundingBox(); if (bb) await tapAt({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); } }
    const tile = sel ? await p.evaluate((id) => { const t = [...document.querySelectorAll('#baggrid .slot.full')].find(x => x.__it && x.__it.id === id && x.__it.paid != null); if (!t) return null; t.setAttribute('data-gate-mine', '1');
      return { em: (t.querySelector('em') || {}).textContent, sells: +t.dataset.sells, gain: +t.dataset.gain, red: t.classList.contains('loss'), paid: t.__it.paid }; }, sel.id) : null;
    if (tile) await tapSel('[data-gate-mine="1"]', 1);
    const strip = await p.evaluate(() => { const b = document.getElementById('sellit'); return b ? { t: b.innerText.replace(/\s+/g, ' ').trim(), red: b.classList.contains('loss') } : null; });
    if (tile) await tapSel('[data-gate-mine="1"]', 2);
    const said = await p.evaluate(() => (document.querySelector('#shopstrip .ss-said') || {}).textContent || '');
    ok('P4 THE SMITH\'S BAG (open ' + sm + '): ' + (sel && sel.id) + ' bought for ' + (sel && sel.price) + ' reads "' + (tile && tile.em) + '" (sells ' + (tile && tile.sells) + ', ' + (tile && tile.red ? 'red' : 'NOT RED') + '); the strip "' + (strip && strip.t) + '"; sold: "' + said + '"',
       !!tile && tile.paid === sel.price && tile.gain === tile.sells - sel.price && tile.em === String(tile.gain) && tile.red && !!strip && strip.red && strip.t.indexOf(String(tile.gain)) >= 0 && /^Sold for \d+ batter\w*, \d+ under what you paid/.test(said), JSON.stringify({ tile, strip }));
    ok('P5 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
    await ctx.close();
  } catch (e) { ok(tag + 'the page ran', false, String(e && e.stack || e).slice(0, 400)); }
  finally { await b.close(); srv.close(); }
  return out;
}

(async () => {
  statics();
  if (!process.argv.includes('--no-page')) {
    console.log('\n-- the town screen, a phone upright --');
    await page(false);
    const keep = { pass, fail }; pass = 0; fail = 0;
    await page(true);
    const planted = fail > 0; pass = keep.pass; fail = keep.fail;
    ok('PLANTED: the box drawn the old way (a "+" and the sale price): P1 goes red', planted);
  }
  console.log('\nTHE SELL SAYS WHAT IT MAKES: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
