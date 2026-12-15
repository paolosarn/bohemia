#!/usr/bin/env node
/* ============================================================================
   PRICES SWING HARD (ECONOMY TEN, 12/6/26; VAMILY rules 528(a)(b), 521, 522(c)(d), 524(f)(g)).

   PAOLO 12/6: 'one thing different than Battle Brothers for sure: fluctuate the price a lot more... if it's gonna be positive, it
   has to really feel great, instantly; I don't want the +1, +4 profit; just show me red until it's really making a buck.'
   Record: records/BOHEMIA_ECONOMY_TEN_PRICES_SWING_HARD_12_6_26.md. Engine: engine/bohemia_stall_prices.js (tradeSwing, tradeWhy,
   tradeSwingNews, meatWorth, meatPays). Data: records/target/bb/stall_prices.json (trade.swing, meat, goods.rounds.pool). The
   green line is UI NINE's (sellRead, sell_green_at) and the clinic PERKS SIX's: this gate holds them to the one table.

     S1  NO DAY, NO SWING: a caller that hands no day gets the calm price (every older caller, the gates' own sums)
     S2  *** IT SWINGS HARD *** a whole seeded valley (13 places x 12 goods x 120 days): some prices more than double, some fall
         under 6 in 10 (Battle Brothers' situations move a trade good 10 to 25 in 100), and a loud move is somewhere, never
         everywhere (15 to 50 in 100 of town-goods)
     S3  NEVER WORKED AGAINST ITSELF: at every place, good and day a sale pays under what the same stall charges (or the floor)
     S4  HIS SENTENCE: a cut road doubles the good and the stall says 'The road to the Remnants is cut: hides doubled.'
     S5  EVERY CAUSE COMES UP AND SAYS ITSELF: short, glut, robbed, road_cut, season each happen in the valley, each with its words
     S6  ONE GAME, ONE VALLEY: the same code gives the same prices; another code another valley
     S7  THE GREEN LINE (528(a), UI NINE's sellRead and sell_green_at): his pharmacy stock (paid about 75, sells 52) is red;
         +25 in 100 is green, +20 is red, even is red; the one table holds the 0.25
     S8  THE FEED SAYS WHY: a feed kind for every cause on trade.swing, and the day's news is only what started today
     S9  [town screen] a carried good at a town whose road to its maker is cut: the line says ROAD CUT, the strip says the
         sentence, the SELL price is the swung one, nothing threw
     S10 THE MEAT (522) on WORLD 27's cut (carcass.json meat_stash, about 40 kilos, its own clock): every beast the fight can kill
         has a price a kilo; the stall pays less than the bar, the bar less than the stew pot; half once it turns, nothing once gone;
         mystery meat: the Church refuses, a town with no stew pot will not take it, the Mob's stew pot pays; the best kill sells for
         under the board's top job; the cut (bohemia_carcass.js) and the town's sale (meatSellBack) ask the engine, never a stand-in
     S11 THE CLINIC (524, PERKS SIX's engine/bohemia_implant_clinic.js): a fortress carries the camera eye, a camp none; every
         part at the one table's price; about 1 fitting in 10 goes wrong for 15 days (ours.json implant_fitting)
     S12 THE ROUNDS (521): six rounds a battery, one pool, the table's sum for a fight's rounds
     P1  PLANTED: a swing held flat (clamp 1 to 1) reads RED on S2; a green line at 0 reads RED on S7
   About 20 s (one browser for S9).
   Run: node gates/prices_swing_hard_gate.js
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');
const SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js'));
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const F = J('records/target/bb/stall_prices.json'), IMP = J('records/target/bb/implants.json'), T = J('records/target/bb/battery_table.json');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const PLACES = ['Mob', 'Cartel', 'Remnants', 'Church', 'Blues', 'Reds', 'Network', 'Homeless', 'Trades', 'Colorful', 'Anarchists', 'Caravans', 'Volunteers'];
const WARS = { Cartel: ['Remnants'], Remnants: ['Cartel'] };   /* the canon permanent war (engine/bohemia_between.js), as the map hands it */
const GOODS = F.trade.goods.map(g => g.id);

/* the valley's moves over 120 days; file F2 lets the planted legs swap the file */
function valley(F2, code) {
  const out = { n: 0, up2: 0, under6: 0, loud: 0, causes: {}, worst: 0, said: {}, sellOver: [] };
  for (let d = 0; d < 120; d++) for (const p of PLACES) for (const g of GOODS) {
    const ctx = { place: p, tier: 'town', day: d, code: code, cut: WARS[p] || [] }, s = SP.tradeSwing(F2, g, ctx);
    out.n++; if (s.mult >= 2) out.up2++; if (s.mult <= 0.6) out.under6++;
    if (s.mult >= 1.4 || s.mult <= 0.7) out.loud++;
    s.causes.forEach(c => { out.causes[c.id] = (out.causes[c.id] || 0) + 1; });
    const w = SP.tradeWhy(F2, g, ctx); if (w && !out.said[w.cause]) out.said[w.cause] = w.text;
    const b = SP.tradeBuy(F2, g, ctx), sl = SP.tradeSell(F2, g, ctx);
    if (!(sl <= Math.max(F2.trade.sold_floor.value, b - 1))) out.sellOver.push(p + ' ' + g + ' day ' + d + ': sells ' + sl + ', buys ' + b);
  }
  return out;
}
function hardLeg(V) { return V.up2 > 0 && V.under6 > 0 && V.loud / V.n >= 0.15 && V.loud / V.n <= 0.5; }
function greenLeg(F2) {
  const P = (a, b) => SP.sellRead(F2, a, b);
  return !P(75, 52).green && P(40, 50).green && !P(40, 49).green && !P(40, 40).green;
}

(async () => {
  /* S1 */
  const calm = F.trade.goods.every(g => { const c = { place: 'Volunteers', tier: 'town' };
    return SP.tradeSell(F, g.id, c) === Math.max(1, Math.min(Math.floor(g.worth * SP.townMult(F, c) * F.trade.not_made.value.sell + 1e-9), Math.max(1, Math.round(g.worth * SP.townMult(F, c) * F.trade.not_made.value.buy)) - 1)); });
  ok('S1  NO DAY, NO SWING: a caller with no day gets the calm price (every older caller unchanged)', calm, calm ? 'twelve goods at a town that does not make them' : 'a calm price moved');

  /* S2, S3, S5 */
  const V = valley(F, 'GATE-VALLEY');
  ok('S2  *** IT SWINGS HARD *** some prices more than double, some fall under 6 in 10, a loud move somewhere and never everywhere', hardLeg(V),
     V.n + ' town-goods: ' + V.up2 + ' at x2 or more, ' + V.under6 + ' at x0.6 or under, loud ' + (100 * V.loud / V.n).toFixed(1) + ' in 100 (Battle Brothers moves a trade good 10 to 25 in 100)');
  ok('S3  NEVER WORKED AGAINST ITSELF: a sale pays under what the same stall charges, every place, good and day', !V.sellOver.length, V.sellOver.slice(0, 3).join('; ') || V.n + ' checked');
  const CAUSES = ['short', 'glut', 'robbed', 'road_cut', 'season'];
  const words = (F.trade.swing.words && F.trade.swing.words.value) || {};
  ok('S5  EVERY CAUSE COMES UP AND SAYS ITSELF (short, glut, a robbed caravan, a cut road, the season)', CAUSES.every(c => V.causes[c] > 0 && words[c] && V.said[c]),
     CAUSES.map(c => c + ' ' + (V.causes[c] || 0) + (V.said[c] ? ' "' + V.said[c] + '"' : ' (never said)')).join(' | '));

  /* S4 his sentence: hides at the Cartel, the road to the Remnants cut, a day with no roll and no season on hides */
  let s4 = null;
  for (let d = 0; d < 400 && !s4; d++) { const ctx = { place: 'Cartel', tier: 'town', day: d, code: 'GATE-VALLEY', cut: ['Remnants'], season: 'spring' }, sw = SP.tradeSwing(F, 'hides', ctx);
    if (sw.causes.length === 1 && sw.top.id === 'road_cut') s4 = { d, sw, why: SP.tradeWhy(F, 'hides', ctx), calm: SP.tradeSell(F, 'hides', { place: 'Cartel', tier: 'town' }), now: SP.tradeSell(F, 'hides', ctx) }; }
  ok('S4  HIS SENTENCE: the road to the maker cut doubles the good, and the stall says it', !!s4 && s4.sw.mult === 2 && /^The road to the Remnants is cut: hides doubled\.$/.test(s4.why.text) && s4.now >= 2 * s4.calm - 1 && /^ROAD CUT: DOUBLED$/.test(s4.why.tag),
     s4 ? 'day ' + s4.d + ': "' + s4.why.text + '" (' + s4.why.tag + '), the Cartel pays ' + s4.now + ' a roll, calm ' + s4.calm : 'no such day');

  /* S6 */
  const a = SP.tradeSwing(F, 'salt', { place: 'Mob', day: 17, code: 'ONE' }).mult, a2 = SP.tradeSwing(F, 'salt', { place: 'Mob', day: 17, code: 'ONE' }).mult;
  let differ = 0; for (let d = 0; d < 60; d++) for (const p of PLACES) if (SP.tradeSwing(F, 'salt', { place: p, day: d, code: 'ONE' }).mult !== SP.tradeSwing(F, 'salt', { place: p, day: d, code: 'TWO' }).mult) differ++;
  ok('S6  ONE GAME, ONE VALLEY: the same code the same price, another code another valley', a === a2 && differ > 50, 'salt at the Mob day 17: ' + a + ' twice; ' + differ + ' of 780 town-days differ between two codes');

  /* S7: the green line is UI NINE's (BUILD 12/6p: BohemiaStallPrices.sellRead, stall_prices.json sell_green_at); the table holds it */
  const row = (T.rows['records/target/bb/stall_prices.json'] || {})['sell_green_at.value'];
  const P = (x, y) => SP.sellRead(F, x, y);
  ok('S7  THE GREEN LINE (UI NINE\'s sellRead): his pills (paid 75, sells 52) RED; +25 in 100 GREEN, +20 red, even red; the one table holds 0.25', greenLeg(F) && row === 0.25 && F.sell_green_at.value === 0.25,
     '75 -> 52: ' + P(75, 52).word + ' ' + (P(75, 52).green ? 'GREEN' : 'red') + '; 40 -> 50: ' + P(40, 50).word + ' ' + (P(40, 50).green ? 'GREEN' : 'red') + '; 40 -> 49: ' + (P(40, 49).green ? 'GREEN' : 'red') + '; the table ' + row);

  /* S8 */
  const FK = J('records/target/bb/feed_kinds.json');
  const kinds = CAUSES.map(c => FK.kinds.filter(k => [].concat(k.trigger).indexOf('trade.swing') >= 0 && k.when && k.when.is && k.when.is.cause === c && (k.words || []).length >= 5 && k.words.every(w => w.draft === true))[0]);
  const n5 = SP.tradeSwingNews(F, PLACES.map(n => ({ name: n, tier: 'town' })), 5, { code: 'GATE-VALLEY', cutFor: n => WARS[n] || [] });
  const fresh = n5.every(x => { const y = SP.tradeWhy(F, x.good, { place: x.place, tier: 'town', day: 4, code: 'GATE-VALLEY', cut: WARS[x.place] || [] }); return !y || y.cause !== x.cause || SP.tradeMoved(F, y.mult) !== SP.tradeMoved(F, x.mult); });
  ok('S8  THE FEED SAYS WHY: a feed kind for every cause on trade.swing (5 lines each, draft), and the day\'s news is only what started that day', kinds.every(Boolean) && n5.length > 0 && fresh,
     kinds.map((k, i) => CAUSES[i] + ':' + (k ? k.id : 'NONE')).join(' ') + '; day 5: ' + n5.length + ' new, first: ' + (n5[0] ? n5[0].text + ' (' + n5[0].was + ' -> ' + n5[0].now + ')' : '-'));

  /* S10 the meat: priced on WORLD 27's cut (carcass.json meat_stash: about 40 kilos). HARVEST THREE 12/15 (rule 655, ask row 1218): no
     flat three cuts a kill any more ('most' is gone); a kill is every cut its meat makes (engine/bohemia_harvest.js beastGoods), so the
     leg holds ONE CUT under the board's top job and prints the whole bison (the town's appetite a day is ECONOMY's to rule) */
  const C = J('records/target/bb/carcass.json'), M = F.meat, CUT = C.meat_stash.kg_a_cut.value, BCUTS = require(path.join(ROOT, 'engine/bohemia_harvest.js')).beastGoods(C, { ancient_bison: 1 }).cuts;
  const kinds10 = Object.keys(C.kinds).filter(k => k !== '_about'), noRow = kinds10.filter(k => M.per_kg.value[k] == null && k !== 'default');
  const bis = (b, more) => SP.meatPays(F, 'ancient_bison', Object.assign({ kg: CUT, place: 'Volunteers', tier: 'town', buyer: b }, more || {})).pays;
  const manKg = Math.min(C.people.stash.kg_a_cut.value, Math.round(C.people.kg_a_man.value * C.meat_share.value));
  const mys = p => SP.meatPays(F, 'mystery', { kg: manKg, place: p, tier: 'fortress' });
  const cut1 = SP.meatPays(F, 'ancient_bison', { kg: CUT, place: 'Mob', tier: 'fortress' }).pays, kill = BCUTS.reduce((a, c) => a + SP.meatPays(F, 'ancient_bison', { kg: c.kg, place: 'Mob', tier: 'fortress' }).pays, 0), jobTop = T.bands.job.max;
  const carc = fs.readFileSync(path.join(ROOT, 'slices/bohemia_carcass.js'), 'utf8');
  const wired = /base: cutWorth\(kind, beast, kg\)/.test(carc) && /SP\.meatWorth\(STALLP/.test(carc) && !!C.meat_stash.worth.priced_by && !!C.people.stash.worth.priced_by &&
    /function meatSellBack\(it\)[\s\S]{0,300}BohemiaStallPrices\.meatPays/.test(fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'));
  const half = Math.abs(2 * bis('stall', { turning: true }) - bis('stall')) <= 1;
  const meatOk = !noRow.length && bis('stall') < bis('bar') && bis('bar') < bis('stew') && half &&
    SP.meatPays(F, 'ancient_bison', { kg: CUT, place: 'Volunteers', tier: 'town', gone: true }).pays === 0 && mys('Church').refused && !mys('Remnants').nobody && mys('Remnants').pays >= 1 && mys('Remnants').pays < mys('Mob').pays && mys('Mob').pays >= 1 && cut1 <= jobTop && wired;   /* RE-AIMED 12/15 (STORE FIVE, VAMILY rule 659(f)): every town buys a sack, the pot best; only the Church refuses */
  ok('S10 THE MEAT on WORLD 27\'s cut: a price a kilo for every beast the fight kills; stall < bar < stew pot; half once it turns, nothing once gone; mystery meat refused by the Church, bought for less by any other town\'s stall (rule 659(f)), the Mob\'s pot best; one cut under the top job; the cut and the town\'s sale ask the engine', meatOk,
     kinds10.length + ' beasts' + (noRow.length ? ', NO ROW: ' + noRow.join(' ') : '') + '; a ' + CUT + '-kilo bison cut: stall ' + bis('stall') + ' (turning ' + bis('stall', { turning: true }) + '), bar ' + bis('bar') + ', stew ' + bis('stew') + '; a man\'s sack (' + manKg + ' kg) at the Mob ' + mys('Mob').pays + ', at the Remnants\' stall ' + mys('Remnants').pays + '; one bison cut ' + cut1 + ', the whole bison (' + BCUTS.length + ' cuts, HARVEST THREE) ' + kill + ' (the board\'s top ' + jobTop + ')' + (wired ? '' : '; NOT WIRED (carcass cutWorth / town meatSellBack / priced_by)'));

  /* S11 the clinic is PERKS SIX's (BUILD 12/6o: engine/bohemia_implant_clinic.js over implant_clinic.json and implants.json); its prices are the table's */
  const IC = require(path.join(ROOT, 'engine/bohemia_implant_clinic.js'));
  IC.set(J('records/target/bb/implant_clinic.json'), IMP, J('records/target/bb/ours.json'));
  const tiers = ['camp', 'town', 'fortress'].map(t => IC.carried(t));
  const trow = T.rows['records/target/bb/implants.json'] || {};
  const priced = IMP.implants.every(x => IC.priceOf(x.id) === x.price && trow['implants[id=' + x.id + '].price'] === x.price);
  const fitN = J('records/target/bb/ours.json').implant_fitting.value;
  ok('S11 THE CLINIC (PERKS SIX\'s): a fortress carries the camera eye, a camp none; every part at the one table\'s price; about 1 fitting in 10 goes wrong for 15 days', tiers[0].length === 0 && tiers[2].some(x => x.id === 'camera_eye') && priced && fitN.goes_wrong === 0.1 && fitN.debuff_days === 15,
     'camp ' + tiers[0].length + ', town ' + tiers[1].length + ', fortress ' + tiers[2].length + ' (the eye ' + IC.priceOf('camera_eye') + ', the table ' + trow['implants[id=camera_eye].price'] + '); ' + fitN.goes_wrong + ' go wrong, ' + fitN.debuff_days + ' days');

  /* S12 the rounds */
  const R = F.goods.rounds, fight = (T.sums.a_fight_of_rounds || {}).is;
  ok('S12 THE ROUNDS: six a battery, one pool, the table\'s sum for a fight\'s rounds', R.per_unit === 6 && R.buy.value === 1 && R.pool && /one pool/.test(R.pool.value) && fight === Math.ceil(6 * 12 / 6),
     R.per_unit + ' rounds for ' + R.buy.value + '; a gunline of six firing twelve each burns ' + fight + ' batteries');

  /* P1 planted */
  const flat = JSON.parse(JSON.stringify(F)); flat.trade.swing.clamp.value = [1, 1];
  const zero = JSON.parse(JSON.stringify(F)); zero.sell_green_at.value = 0;
  ok('P1  PLANTED: a swing held flat reads RED on S2; a green line at 0 reads RED on S7', !hardLeg(valley(flat, 'GATE-VALLEY')) && !greenLeg(zero), 'both caught');

  /* S9 the town screen */
  let s9 = { err: 'not run' };
  const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
  const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]); const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const b = await chromium.launch(), errs = [];
  try {
    const p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 60000 });
    await p.waitForTimeout(800);
    const item = SP.tradeItem(F, 'hides', { place: 'Remnants', paid: 30, day: 0 });
    s9 = await p.evaluate(async ([day, it]) => {
      BohemiaSettlement.open({ place: { tier: 'town', name: 'Cartel' }, traits: [], day: day, batteries: 200, bag: [it], valley: { seed: 'GATE-VALLEY', cut: ['Remnants'], robbed: [], season: 'spring', days: {} } });
      await new Promise(r => setTimeout(r, 1500));
      const tap = BohemiaSettlement.where ? BohemiaSettlement.where('stall') : null;
      return { tap: tap, place: BohemiaSettlement.state.place && BohemiaSettlement.state.place.name };
    }, [s4 ? s4.d : 0, item]);
    if (s9.tap) { await p.touchscreen.tap(s9.tap.x, s9.tap.y); await p.waitForTimeout(1500); }
    const line = await p.evaluate(() => { const ln = document.querySelector('#stallgoods .tgline[data-good="hides"]'); if (!ln) return null;
      ln.scrollIntoView({ block: 'center' });
      const w = ln.querySelector('.tgwhy'), sb = ln.querySelector('.sb.sell'); return { why: ln.dataset.why, swing: +ln.dataset.swing, tag: w ? w.textContent : null, sell: +ln.dataset.sell, box: sb ? sb.getBoundingClientRect().toJSON() : null }; });
    let strip = null;
    if (line && line.box) { await p.touchscreen.tap(line.box.x + line.box.width / 2, line.box.y + line.box.height / 2); await p.waitForTimeout(500);
      strip = await p.evaluate(() => { const w = document.getElementById('stallstrip') || document.querySelector('.st-what'); return w ? w.textContent : null; }); }   /* RE-AIMED 12/15 (STORE FIVE, rule 659(b)): one tap sells; the strip says why first, then the sale */
    s9 = Object.assign(s9, { line, strip });
  } catch (e) { s9.err = String(e.message).slice(0, 200); }
  finally { await b.close(); srv.close(); }
  const L9 = s9.line;
  ok('S9  [town screen] hides carried into the Cartel with the road to the Remnants cut: the line says ROAD CUT, the strip says the sentence, the sell is the swung price, nothing threw',
     !!L9 && L9.why === 'road_cut' && /^ROAD CUT: DOUBLED$/.test(L9.tag || '') && s4 && L9.sell === s4.now && /The road to the Remnants is cut: hides doubled\./.test(s9.strip || '') && !errs.length,
     L9 ? 'line ' + L9.tag + ' (x' + L9.swing + '), sells ' + L9.sell + (s4 ? ' (the engine ' + s4.now + ', calm ' + s4.calm + ')' : '') + '; strip "' + String(s9.strip || '').slice(0, 110) + '"' + (errs.length ? '; ERRORS ' + errs.slice(0, 2).join(' | ') : '') : 'no line: ' + JSON.stringify(s9).slice(0, 200));

  console.log('--------------------------------------------------------------------------');
  console.log('PRICES SWING HARD: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
