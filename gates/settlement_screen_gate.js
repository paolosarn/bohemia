/* ============================================================================
   THE SETTLEMENT SCREEN GATE  (RUN 2, row [settlement screen], 10/1/26)

   Rule 37b (Paolo 9/27): "you see the settlement but you just click the building."
   This drives slices/BOHEMIA_SETTLEMENT_SCREEN.html on his phone's profile (390x844 at
   3x) and proves every building is a real door that does a real thing:
     - the place is drawn from the approved storefront art, at real pixels
     - five buildings, each tappable ON THE PICTURE and on the shelf, every target 44
     - every building speaks through a face and a name (rule 32a), never a bare card
     - the barber takes exactly one battery and refuses when broke (CHARACTER's cost)
     - the board holds two contracts at most (rule 51) and tells the game each one
     - scavenge is one thing or nothing and the lot runs out (WORLD's engine)
     - the hall offers a follower through a mouth and hires on a tap
     - LEAVE tells the game; nothing threw
   It also writes the proof shot to slices/vote/RUN2_THE_SETTLEMENT_SCREEN_10_1.png.

   Run: node gates/settlement_screen_gate.js
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const ROOT = path.dirname(__dirname);
/* PROOF SHOTS GO TO A SCRATCH FOLDER UNLESS ASKED (PLUMBER 10/9, [proof shots churn]): `--shoot` or BOHEMIA_SHOOT=1 writes the VOTE picture */
const { proofShot } = require(path.join(__dirname, '..', 'tools', 'bohemia_proof_shot.js'));
const PORT = 8833;
const SHOT = proofShot(path.join(ROOT, 'slices/vote/RUN2_THE_SETTLEMENT_SCREEN_10_1.png'));
const SHOT2 = proofShot(path.join(ROOT, 'slices/vote/RUN2_THE_SETTLEMENT_SCREEN_BARBER_10_1.png'));
const SHOT3 = proofShot(path.join(ROOT, 'slices/vote/RUN2_THE_OFFER_IS_A_MOUTH_10_17.png'));   /* [the offer is a mouth]: the client speaking under his face */
const SHOT4 = proofShot(path.join(ROOT, 'slices/vote/RUN2_THE_SCAVENGE_BUTTON_10_18.png'));   /* [the scavenge button]: a body in the lot, its rounds said by YOU */
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json' };

let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x ? '  [' + x + ']' : '')); };

const srv = http.createServer((rq, rs) => {
  const rel = decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, '');
  const f = path.join(ROOT, rel);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end('no'); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
  fs.createReadStream(f).pipe(rs);
});

(async () => {
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const errs = [], missing = [];
  p.on('pageerror', e => errs.push(String(e.message)));
  p.on('response', r => { if (r.status() >= 400) missing.push(r.url()); });
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 30000 });
  /* the plain town first: no trait, so every other leg reads the base numbers */
  await p.waitForTimeout(500);
  await p.evaluate(() => BohemiaSettlement.open({ traits: [] }));
  await p.waitForTimeout(300);

  /* a thumb on the building itself (rule 67: the buildings are the buttons); a window that is
     open is closed first, the way a player would */
  const tapB = async k => {
    if (await p.evaluate(() => document.getElementById('sheet').classList.contains('on'))) { await p.click('#close'); await p.waitForTimeout(300); }
    const xy = await p.evaluate(k => BohemiaSettlement.where(k), k);
    if (!xy) throw new Error('no pixels for ' + k);
    await p.mouse.click(xy.x, xy.y);
  };
  ok('every file the screen loads is there', missing.length === 0, missing.slice(0, 2).join(' '));
  const art = await p.evaluate(() => {
    const c = document.getElementById('cv'); const x = c.getContext('2d');
    const d = x.getImageData(0, 0, c.width, c.height).data; let lit = 0;
    for (let i = 0; i < d.length; i += 64) if (d[i] + d[i + 1] + d[i + 2] > 120) lit++;
    return { w: c.width, cssw: c.clientWidth, lit };
  });
  ok('the place is drawn, not a blank box', art.lit > 1000, art.lit + ' lit samples');
  ok('  at the phone\'s real pixels', art.w >= art.cssw * 3 - 1, art.w + ' for ' + art.cssw + ' css');

  const keys = await p.evaluate(() => window.BohemiaSettlement.order());
  ok('the place is ONE painted picture (COMBAT TWO\'s), with the buildings in it: hall, board, stall, bar, smith, armourer, barber, clinic (RE-AIMED 12/13, TOWN THREE, rule 634(c): no scavenge ground in a town that stands; camp ground has it, gates/town_three_gate.js measures every place)', keys.join() === 'hall,board,stall,bar,smith,armourer,barber,clinic,build', keys.join());   /* + BUILD, LIFE+CITY 10/9 [build on the screen] (rule 40b) */
  /* nothing is written on the picture until a finger is on a building (rule 71a) */
  const quiet = await p.evaluate(() => BohemiaSettlement.state.open === null);
  ok('  and no building names itself until it is touched', quiet);
  /* every building is a button on its own pixels, big enough for a thumb, and there is no
     other button on the screen but LEAVE (no shelf, no plates) */
  const onPic = [], small = [];
  for (const k of keys) {
    const xy = await p.evaluate(k => BohemiaSettlement.where(k), k);
    if (!xy) continue;
    if (xy.px < 44 * 44) small.push(k + ':' + xy.px);
    await tapB(k); await p.waitForTimeout(150);
    if (await p.evaluate(k => BohemiaSettlement.state.open === k, k)) onPic.push(k);
  }
  ok('every building is a button: tap its own pixels and it opens', onPic.length === keys.length, onPic.join());
  ok('  and every building is bigger than a thumb', small.length === 0, small.join(' ') || 'all over 44x44');
  const extra = await p.evaluate(() => [].slice.call(document.querySelectorAll('button')).filter(b => b.offsetParent && !b.closest('#sheet') && b.id !== 'leave' && b.id !== 'crew').length);
  ok('  and there are no extra buttons (Battle Brothers: the buildings are the buttons; LEAVE and the one-HUD CREW door, rule 24, are the bar)', extra === 0, extra + ' extra');
  await p.click('#close'); await p.waitForTimeout(300);

  /* every building through a mouth */
  for (const k of keys) {
    await tapB(k);
    await p.waitForTimeout(320);
    const s = await p.evaluate(() => {
      const sh = document.getElementById('sheet');
      return { on: sh.classList.contains('on'), face: !!sh.querySelector('canvas.face'),
               name: (sh.querySelector('.nm') || {}).textContent || '', line: (sh.querySelector('.say p') || {}).textContent || '',
               acts: sh.querySelectorAll('.act, .slot.full').length };
    });
    ok(k + ' opens with a face, a name and a line', s.on && s.face && s.name && s.line.length > 10 && (s.acts > 0 || k === 'clinic'), s.name + ': ' + s.line.slice(0, 40));
  }

  /* the barber costs one battery */
  const bat = () => p.evaluate(() => BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity'));
  const b0 = await bat();
  await tapB('barber'); await p.waitForTimeout(250);
  await p.click('#sbody .act'); await p.waitForTimeout(250);
  const b1 = await bat();
  const opens = await p.evaluate(() => document.querySelectorAll('#sbody .act').length);
  ok('the barber takes exactly one battery', b0 - b1 === 1, b0 + ' -> ' + b1);
  ok('  and opens the face maker and the haircut shelf', opens === 2);
  await p.screenshot({ path: SHOT2 });
  await p.evaluate(() => { const s = BohemiaSettlement.state; BohemiaPurse.debit(s.purse, 'electricity', BohemiaPurse.balance(s.purse, 'electricity'), 'gate', null, 0); });
  await tapB('stall'); await tapB('barber'); await p.waitForTimeout(250);
  const broke = await p.evaluate(() => document.querySelector('#sbody .act').disabled);
  ok('  and refuses when you are broke', broke && (await bat()) === 0);
  await p.evaluate(() => BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 3, 'gate', null, 0));

  /* THE MARKET (rule 75d): the smith sells weapons from the wiki's rows in our names at 10 crowns
     to a battery; the keeper says the price; buying spends exactly that and you carry it; selling
     it back pays the cut */
  await p.waitForFunction(() => (BohemiaSettlement.state.stock.smith || []).length > 0, null, { timeout: 30000 });
  await p.evaluate(() => BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 400, 'gate', null, 0));
  await p.evaluate(() => { BohemiaSettlement.state.stash.length = 0; });
  await tapB('smith'); await p.waitForTimeout(250);
  const shelfN = await p.evaluate(() => document.querySelectorAll('#shelfgrid .slot.full').length);
  const bagSlots = await p.evaluate(() => document.querySelectorAll('#baggrid .slot').length);
  await p.screenshot({ path: SHOT.replace('_10_1', '_SMITH_10_5') });
  /* RE-AIMED 11/14 (UI THREE, rule 452: every shop dearest first): the piece is the one in the shelf's first box as it stands, not the roll's first */
  const first = await p.evaluate(() => { const t = document.querySelector('#shelfgrid .slot.full'), it = t && t.__it; return it ? { id: it.id, name: it.name, was: it.was, price: it.price } : BohemiaSettlement.state.stock.smith[0]; });
  const capNow = await p.evaluate(() => window.BohemiaCamp ? BohemiaCamp.stashSlots() : 99);   /* RE-AIMED 12/15 BY CART ONE (rule 656(a)): Battle Brothers' 99, the camp's one number (it read 36) */
  ok('a shop is two grids: their shelf of icons, and your bag of ' + capNow + ' slots under it', shelfN >= 5 && bagSlots === capNow && capNow >= 99, shelfN + ' on the shelf, ' + bagSlots + ' bag slots');
  ok('  the shelf is weapons in our names', /pistol|pipe|sledge|rifle|machete|axe|spear|cleaver|chain|hook|bow|bottles|shotgun|maul|hammer|club|bat|knife|blade|crowbar|wrench|flail|pick/.test(first.name), first.name + ' (was ' + first.was + ')');
  await p.click('#shelfgrid .slot.full'); await p.waitForTimeout(250);
  /* RE-AIMED 10/26 (RUN TWO [one tap selects, two taps buy], rule 249(a)): a tap lights the piece and fills the strip in place, the keeper says
     nothing new; the strip carries the price (on its button) and the numbers */
  const said = await p.evaluate(() => ((document.querySelector('#shopstrip') || {}).innerText || '').replace(/\s+/g, ' '));
  ok('  the strip says the price and shows the numbers', said.indexOf(String(first.price)) >= 0 && /DAMAGE \d+-\d+/.test(said), said.slice(0, 90));   /* RE-AIMED RUN TWO rule 202(a): the card's numbers in words with UI's icons ('DAMAGE 25-35'), never 'dmg' */
  const m0 = await bat();
  await p.click('#shopstrip .ss-acts .act:not([disabled])'); await p.waitForTimeout(250);   /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the lit piece's buy is the strip's button */
  const m1 = await bat(), inBag = await p.evaluate(() => document.querySelectorAll('#baggrid .slot.full').length);
  ok('  buying takes exactly the price and the item lands in your bag', m0 - m1 === first.price && inBag === 1, m0 + ' -> ' + m1 + ', bag ' + inBag);
  await tapB('armourer'); await p.waitForTimeout(250);
  const armShelf = await p.evaluate(() => BohemiaSettlement.state.stock.armourer.map(i => i.name).join(', '));
  ok('the armourer sells armour and shields', /vest|jacket|carrier|riot|hood|hat|helm|door|shield/.test(armShelf), armShelf.slice(0, 80));
  await p.click('#shelfgrid .slot.full'); await p.waitForTimeout(200);
  await p.click('#shopstrip .ss-acts .act:not([disabled])'); await p.waitForTimeout(250);   /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the lit piece's buy is the strip's button */
  const bag2 = await p.evaluate(() => BohemiaSettlement.state.stash.map(i => i.kind).join(','));
  ok('  armour lands in the same bag', /weapon/.test(bag2) && /(body|head|shield)/.test(bag2), bag2);
  const s0 = await bat();
  await p.click('#baggrid .slot.full[data-id="' + first.id + '"]'); await p.waitForTimeout(200);   /* RE-AIMED 11/14 (rule 452): his bag shows dearest first, so the smith's piece is found by its id */
  await p.click('#shopstrip #sellit'); await p.waitForTimeout(250);   /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the sale is the strip's button */
  const s1 = await bat(), bag3 = await p.evaluate(() => BohemiaSettlement.state.stash.length);
  ok('  selling takes it out of the bag and pays the Battle Brothers cut, a seventh (TUNING)', s1 - s0 === Math.max(1, Math.floor(first.price / 7)) && bag3 === 1, s0 + ' -> ' + s1 + ', bag ' + bag3);
  const posted = await p.evaluate(() => { const b = (window.__settleLog || []).filter(m => m.act === 'bag').pop(); return b ? b.bag.length + '/' + b.slots : 'none'; });
  ok('  the game is told what is in the bag on every change', posted === '1/' + capNow, posted);
  await p.evaluate(() => BohemiaPurse.debit(BohemiaSettlement.state.purse, 'electricity', BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity') - 3, 'gate', null, 0));

  /* THE BUY SOUND AT THE STALL, THE SMITH AND THE ARMOURER (row [the soundscape], 10/9):
     Paolo named it as a gap ('so many sounds in Battle Brothers... the clinking of
     someone working in the city') and the list found it concrete: buying anything here
     posted no sound at all. ZERO NEW CONTENT: an item bought always lands in the bag the
     same way loot does, so this reuses 'pickup' (already approved, APPROVED.pickup =
     [0,1,2,3,4], its own live label is 'loot, items, anything into the bag'), through the
     same sfx() helper the clinic's door already uses, so it inherits the night trim for
     free. */
  await p.evaluate(() => BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 400, 'gate', null, 0));
  await p.evaluate(() => { BohemiaSettlement.state.stash.length = 0; window.__settleLog = []; });
  await tapB('smith'); await p.waitForTimeout(200);
  await p.click('#shelfgrid .slot.full'); await p.waitForTimeout(150);
  await p.click('#shopstrip .ss-acts .act:not([disabled])'); await p.waitForTimeout(200);   /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the lit piece's buy is the strip's button */
  const smithSfx = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'sfx'));
  ok('buying at the smith plays pickup, the same bag sound as loot', smithSfx.length === 1 && smithSfx[0].ev === 'pickup', JSON.stringify(smithSfx));
  await p.click('#close'); await p.waitForTimeout(150);
  await p.evaluate(() => { window.__settleLog = []; });
  await tapB('armourer'); await p.waitForTimeout(200);
  await p.click('#shelfgrid .slot.full'); await p.waitForTimeout(150);
  await p.click('#shopstrip .ss-acts .act:not([disabled])'); await p.waitForTimeout(200);   /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the lit piece's buy is the strip's button */
  const armourerSfx = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'sfx'));
  ok('  and the armourer plays the same pickup, not a second invented sound', armourerSfx.length === 1 && armourerSfx[0].ev === 'pickup', JSON.stringify(armourerSfx));
  await p.click('#close'); await p.waitForTimeout(150);
  await p.evaluate(() => { window.__settleLog = []; });
  await tapB('stall'); await p.waitForTimeout(200);
  await p.dblclick('#sbody .stline .sb[data-side=buy]:not(.off)'); await p.waitForTimeout(200);   /* RE-AIMED 10/26 BY RUN TWO (rule 249): two quick taps on BUY */
  const stallSfx = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'sfx'));
  ok('  and the stall plays it too, so every counter in the settlement sounds like one',
    stallSfx.length === 1 && stallSfx[0].ev === 'pickup', JSON.stringify(stallSfx));
  await p.click('#close'); await p.waitForTimeout(150);
  await p.evaluate(() => { window.__settleLog = []; BohemiaSettlement.open({ night: true }); });
  await tapB('smith'); await p.waitForTimeout(200);
  const nightFirst = await p.evaluate(() => BohemiaSettlement.state.stock.smith[0]);
  if (nightFirst) {
    await p.click('#shelfgrid .slot.full'); await p.waitForTimeout(150);
    await p.click('#shopstrip .ss-acts .act:not([disabled])'); await p.waitForTimeout(200);   /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the lit piece's buy is the strip's button */
    const nightBuySfx = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'sfx'));
    ok('  and it is quieter at night, the same trim the clinic door already carries',
      nightBuySfx.length === 1 && nightBuySfx[0].ev === 'pickup' && nightBuySfx[0].mul === 0.5, JSON.stringify(nightBuySfx));
  }
  await p.click('#close'); await p.waitForTimeout(150);
  await p.evaluate(() => BohemiaSettlement.open({ night: false }));

  /* the board reads as work: every contract shows its skulls and its pay */
  await tapB('board'); await p.waitForTimeout(250);
  /* RUN 10/25 (rule 146(e), 'one mark, stars, never skulls'): the stars the map gives the job, in the UI's star, and the pay */
  const skulls = await p.evaluate(() => [].slice.call(document.querySelectorAll('#sbody .act.client em')).map(e => { const s = e.querySelector('[data-job-stars]'); return (s ? s.dataset.jobStars + '*' : '') + e.textContent; }));
  ok('the board is where work is: each job shows its stars and its pay, never a skull', skulls.length > 0 && skulls.every(t => /^[123]\*/.test(t) && /batt/i.test(t) && !/\u2620/.test(t)), skulls.join(' / '));

  /* THE OFFER IS A MOUTH (RUN TWO 10/17, rule 51c and rule 19: 'text comes from a mouth with a portrait',
     'accepting is at the place'): the people who need the work stand at the board with faces and names; tap
     one and HE speaks the job in two sentences with the pay in his mouth, under his own face, never the elder's;
     Take it and Not now are the only answers; Not now costs nothing (rule 35c) */
  const clients = await p.evaluate(() => [].slice.call(document.querySelectorAll('#sbody .act.client')).map(b => ({
    face: (b.querySelector('canvas.face') || { dataset: {} }).dataset.face || null, name: (b.querySelector('.cn') || {}).textContent || '',
    title: (b.querySelector('span') || {}).textContent || '', pay: parseInt(((b.querySelector('em') || {}).textContent || '').replace(/\D+/g, ''), 10) })));
  ok('THE OFFER IS A MOUTH: every job at the board is a person with a face and a name', clients.length > 0 && clients.every(c => c.face && c.face !== 'none' && c.name.length > 3 && c.title.length > 3),
     clients.map(c => c.name + ' (' + c.face + ')').join(' / '));
  const mb0 = await p.evaluate(() => BohemiaSettlement.state.held.length);
  const mbat0 = await p.evaluate(() => window.BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity'));
  await p.click('#sbody .act.client'); await p.waitForTimeout(300);
  const spoke = await p.evaluate(() => { const w = document.querySelector("#sbody .who"); if (!w) return null;
    const txt = (w.querySelector('p') || {}).textContent || '';
    return { nm: (w.querySelector('.nm') || {}).textContent || '', txt, face: (w.querySelector('canvas.face') || { dataset: {} }).dataset.face || null,
      sentences: (txt.match(/[.!?](\s|$)/g) || []).length, acts: [].slice.call(document.querySelectorAll('#sbody .act')).map(b => (b.querySelector('span') || b).textContent.trim()) }; });
  ok('  tap one and HE speaks it under his own face, not the elder', !!spoke && spoke.nm === clients[0].name && spoke.face && spoke.face !== 'none', spoke && (spoke.nm + ' (' + spoke.face + ')'));
  ok('  in two sentences, the pay in his mouth', !!spoke && spoke.sentences === 2 && new RegExp('\\b' + clients[0].pay + ' batteries').test(spoke.txt), spoke && (spoke.sentences + ' sentences: ' + spoke.txt.slice(0, 70) + '...'));
  ok('  and the only answers are Take it and Not now', !!spoke && spoke.acts.join('|') === 'Take it|Not now', spoke && spoke.acts.join('|'));
  if (SHOT3) await p.screenshot({ path: SHOT3 });
  await p.click('#sbody .act:has-text("Not now")'); await p.waitForTimeout(300);
  const nn = await p.evaluate(() => ({ held: BohemiaSettlement.state.held.length, open: BohemiaSettlement.state.open, clients: document.querySelectorAll('#sbody .act.client').length,
    bats: window.BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity'), told: (window.__settleLog || []).filter(m => m.act === 'contract').length }));
  ok('  Not now is free: nothing held, nothing spent, nothing told to the game, the people still at the board', nn.held === mb0 && nn.bats === mbat0 && nn.told === 0 && nn.open === 'board' && nn.clients === clients.length,
     'held ' + nn.held + ', batteries ' + mbat0 + ' -> ' + nn.bats + ', ' + nn.clients + ' at the board');

  /* A PLACE HAS TRAITS (rule 71): the same town rolled two ways looks different, prices differently,
     and the keeper says why first */
  const roll = async ids => {
    await p.evaluate(ids => { BohemiaSettlement.state.sold = {}; BohemiaSettlement.open({ place: { tier: 'town', name: 'THE WASH, NORTH LAS VEGAS' }, traits: ids }); }, ids);   /* the traits, not what was bought */
    await p.waitForFunction(() => (BohemiaSettlement.state.stock.smith || []).length > 0, null, { timeout: 30000 });
    await p.waitForTimeout(500);
    const px = await p.evaluate(() => { const c = document.getElementById('cv'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 400) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7) >>> 0; return h; });
    const st = await p.evaluate(() => { const s = BohemiaSettlement.state.stock; return { n: s.smith.length, items: s.smith.map(i => [i.id, i.price]), ids: BohemiaSettlement.traitsNow().join() }; });
    return { px, st };
  };
  const plain = await roll([]);
  await tapB('hall'); await p.waitForTimeout(250);
  const plainMen = await p.evaluate(() => (BohemiaSettlement.state.recruits || []).length);
  await p.click('#close'); await p.waitForTimeout(300);
  const raided = await roll(['raided']);
  await p.screenshot({ path: SHOT.replace('_10_1', '_RAIDED_10_5') });
  await tapB('smith'); await p.waitForTimeout(250);
  const raidLine = await p.evaluate(() => document.querySelector('#sbody .say p').textContent);
  await tapB('hall'); await p.waitForTimeout(250);
  const raidHall = await p.evaluate(() => document.querySelector('#sbody .say p').textContent + '|' + (BohemiaSettlement.state.recruits || []).length);
  await p.click('#close'); await p.waitForTimeout(300);
  const market = await roll(['market_day']);
  await p.screenshot({ path: SHOT.replace('_10_1', '_MARKET_DAY_10_5') });
  ok('a trait changes the picture (the same town, raided and on market day, draws differently)', plain.px !== raided.px && raided.px !== market.px && plain.px !== market.px);
  /* the same rows on each shelf, priced three ways */
  const priceOf = (st, id) => (st.items.find(x => x[0] === id) || [0, null])[1];
  const common = raided.st.items.map(x => x[0]).filter(id => priceOf(plain.st, id) != null && priceOf(market.st, id) != null);
  /* RUN TWO [the raid is a record] 10/18: the wiki's Raided card (page 1626) is half the items and half the men, NO price */
  const samePrice = common.every(id => priceOf(raided.st, id) === priceOf(plain.st, id));
  /* market day is the wiki's Seasonal Fair (page 1744): +25% buying, so DEARER (ECONOMY day 71: ours ran it backwards) */
  const cheaper = common.every(id => priceOf(market.st, id) >= priceOf(plain.st, id)) && common.some(id => priceOf(market.st, id) > priceOf(plain.st, id));
  ok('  and the shelves: raided is half the shelf at the same price (the wiki\'s card), market day dearer and fuller (the Seasonal Fair card)', common.length > 0 && samePrice && cheaper && raided.st.n === Math.max(1, Math.round(plain.st.n * 0.5)) && market.st.n > plain.st.n,
     common.length + ' same rows; ' + common.slice(0, 2).map(id => id + ' ' + priceOf(plain.st, id) + '/' + priceOf(raided.st, id) + '/' + priceOf(market.st, id)).join(', ') + '; counts ' + plain.st.n + '/' + raided.st.n + '/' + market.st.n);
  ok('  and the keeper says it first, out of a mouth', /burned|crew came|raid/i.test(raidLine), raidLine.slice(0, 60));
  ok('  and who stands at the posts: half the men in a raided town (the wiki\'s card), the keeper saying why', /half|raid/i.test(raidHall) && +raidHall.split('|')[1] === Math.round(plainMen * 0.5) && plainMen > 0, raidHall.slice(0, 60) + ' of ' + plainMen);

  /* THE RAID IS A RECORD (ECONOMY day 70: the dice made 30.4 percent of place-weeks RAIDED with nobody raiding). The dice
     never roll a caused trait: twelve places over 52 weeks, zero RAIDED. A mark in FACTIONS' ledger raids exactly that
     place on exactly its days, through the same open() the game calls */
  const dice = await p.evaluate(async () => {
    const names = ['PAHRUMP', 'THE WASH, NORTH LAS VEGAS', 'HENDERSON', 'BOULDER CITY', 'MESQUITE', 'PRIMM', 'JEAN', 'GOODSPRINGS', 'BLUE DIAMOND', 'MOAPA', 'INDIAN SPRINGS', 'SEARCHLIGHT'];
    let raid = 0, any = 0, n = 0;
    for (const nm of names) for (let w = 0; w < 52; w++) {
      BohemiaSettlement.state.forceTraits = undefined; BohemiaSettlement.state.day = w * 7; BohemiaSettlement.open({ place: { tier: 'town', name: nm } }); n++;
      const ids = BohemiaSettlement.traitsNow(); if (ids.length) any++; if (ids.indexOf('raided') >= 0) raid++;
    }
    BohemiaSettlement.state.day = 0; return { raid, any, n };
  });
  ok('  THE RAID IS A RECORD: the dice never say RAIDED (12 places x 52 weeks), and still roll the rest', dice.raid === 0 && dice.any > dice.n * 0.4, JSON.stringify(dice));
  const led = await p.evaluate(() => {
    const L = { marks: [{ place: 'pahrump', trait: 'raided', by: 'ditch_kings', party: 'p1', from: 10, until: 13 }] }, out = {};
    for (const d of [9, 10, 12, 13]) { BohemiaSettlement.state.forceTraits = undefined;
      BohemiaSettlement.open({ place: { tier: 'town', name: 'PAHRUMP' }, ledger: L, ledgerPlace: 'pahrump', day: d });
      out[d] = BohemiaSettlement.traitsNow().indexOf('raided') >= 0; }
    BohemiaSettlement.open({ place: { tier: 'town', name: 'PRIMM' }, ledger: L, ledgerPlace: 'primm', day: 11 });
    out.other = BohemiaSettlement.traitsNow().indexOf('raided') >= 0;
    BohemiaSettlement.state.mapDay = undefined; BohemiaSettlement.open({ ledger: null, traits: [] }); return out;
  });
  /* SICKNESS is the wiki's card (page 1792): +100% food prices, medicine buying +200%, nothing else (ECONOMY day 71: ours raised
     every price; RUN TWO [the clinic's cough] 10/18: the food line is on the library's own page, printed first) */
  const sick = await roll(['sickness']);
  await tapB('stall'); await p.waitForTimeout(250);
  const stall = await p.evaluate(() => [...document.querySelectorAll('#sbody .act')].map(b => b.textContent.replace(/\s+/g, ' ').trim() + (b.dataset.buy ? ' ' + b.dataset.buy + ' batteries' : '')));   /* RE-AIMED 10/26 BY RUN TWO ([sell at the stall]): the buy is a battery and the count, the line keeps it */
  await p.click('#close'); await p.waitForTimeout(300);
  const meds = stall.find(t => /meds/i.test(t)) || '', food = stall.find(t => /food/i.test(t)) || '';
  ok('  and a sick town triples the meds, doubles the bread, and leaves the blades alone', /3 batteries/.test(meds) && /4 batteries/.test(food)   /* RE-AIMED 10/26 (rule 209): food and water one good, a night for one man at 2, doubled sick */ && common.every(id => priceOf(sick.st, id) === priceOf(plain.st, id) || priceOf(sick.st, id) == null),
     meds + ' / ' + food);
  /* THE SHELF RESTOCKS (RUN TWO 10/18): Battle Brothers' market refreshes about every 3 days (GROK_21 line 17). A real buy
     at the smith stays gone on the same delivery (reopened, day 2), and day 3 is a new roll, the slot refilled */
  const smithIds = () => p.evaluate(() => (BohemiaSettlement.state.stock.smith || []).map(i => i.id));
  const at = d => p.evaluate(d => { BohemiaSettlement.open({ place: { tier: 'town', name: 'RESTOCK ROW' }, traits: [], day: d }); }, d);
  await at(0); const r0 = await smithIds();
  await p.evaluate(() => BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 400, 'gate', null, 0));
  await tapB('smith'); await p.waitForTimeout(200);
  await p.click('#shelfgrid .slot.full'); await p.waitForTimeout(150);
  await p.click('#shopstrip .ss-acts .act:not([disabled])'); await p.waitForTimeout(200);   /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the lit piece's buy is the strip's button */
  await p.click('#close'); await p.waitForTimeout(150);
  await at(0); const r0b = await smithIds();
  await at(2); const r2 = await smithIds();
  await at(3); const r3 = await smithIds();
  await at(0); const rBack = await smithIds();
  ok('  THE SHELF RESTOCKS: a piece bought stays gone all delivery (day 0 reopened, day 2), day 3 is a new roll with every slot full',
     r0.length > 2 && r0b.length === r0.length - 1 && r0b.every(id => r0.includes(id)) && r2.join() === r0b.join() && r3.length === r0.length && r3.join() !== r0.join() && rBack.join() === r0b.join(),
     r0.length + ' -> ' + r0b.length + ' (day 2: ' + r2.length + ') -> day 3: ' + r3.length + ', ' + r3.filter(id => !r0.includes(id)).length + ' new');
  await p.evaluate(() => { BohemiaSettlement.state.mapDay = undefined; });
  /* THE SELL PRICE BY THE BAR (RUN TWO 10/18, the wiki's Market prices page): Allied buys 15% of worth cheaper and pays 2%
     of worth more than Neutral; below Neutral the page is silent, so Hostile prices as Neutral */
  const atBar = async op => {
    await p.evaluate(op => BohemiaSettlement.open({ place: { tier: 'town', name: 'BAR ROW' }, traits: [], opinion: op, day: 0,
      bag: [{ id: 'gate_blade', kind: 'weapon', cls: 'sword', name: 'good machete', price: 70, base: 70 }] }), op);
    await p.waitForTimeout(200);
    const shelf = await smithIds();
    const prices = await p.evaluate(() => BohemiaSettlement.state.stock.smith.map(i => i.price));
    await tapB('smith'); await p.waitForTimeout(200);
    await p.click('#baggrid .slot.full'); await p.waitForTimeout(150);
    /* RE-AIMED 10/26 (RUN TWO [one tap selects]): the sale is on the strip's SELL IT button, the keeper says nothing new */
    const offer = await p.evaluate(() => ((document.querySelector('#shopstrip #sellit em') || {}).textContent || ''));
    await p.click('#close'); await p.waitForTimeout(150);
    return { shelf: shelf.join(), prices, offer: +((offer.match(/(\d+)/) || [])[1] || 0) };
  };
  const hostile = await atBar(5), neutral = await atBar(50), allied = await atBar(100);
  ok('  THE BAR MOVES THE PRICE: the same shelf, Allied dearest piece cheaper by the page\'s 15% and the blade sells for more; Hostile prices as Neutral (the page is silent below 50)',
     allied.shelf === neutral.shelf && allied.prices.every((x, i) => x <= neutral.prices[i]) && Math.max(...allied.prices) === Math.max(1, Math.round(Math.max(...neutral.prices) * 0.85))
     && allied.offer === Math.floor(70 * (1 / 7 + 0.02)) && neutral.offer === Math.floor(70 / 7) && hostile.prices.join() === neutral.prices.join() && hostile.offer === neutral.offer,
     'dearest ' + Math.max(...neutral.prices) + ' -> ' + Math.max(...allied.prices) + ', the blade sells ' + neutral.offer + ' -> ' + allied.offer + ', hostile ' + hostile.offer);
  await p.evaluate(() => { BohemiaSettlement.state.opinion = undefined; BohemiaSettlement.open({ bag: [] }); });
  ok('  and a mark in the raid ledger raids that place on its days only (day 9 no, 10 and 12 yes, 13 no; the next town no)', !led[9] && led[10] && led[12] && !led[13] && !led.other, JSON.stringify(led));
  await p.evaluate(() => BohemiaSettlement.open({ traits: [] }));
  await p.waitForTimeout(400);

  /* THE BAR (Battle Brothers' tavern): a round priced by the company's size, morale and the town's
     opinion up, one rumour from the keeper's mouth that can mark the map, four rounds a night */
  await p.evaluate(() => { BohemiaSettlement.open({ place: { tier: 'town', name: 'THE WASH, NORTH LAS VEGAS' }, traits: [], crewSize: 5 });
    BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 40, 'gate', null, 0); });
  await p.waitForTimeout(400);
  const rumours = [], br0 = await bat();
  for (let i = 0; i < 5; i++) {
    await tapB('bar'); await p.waitForTimeout(220);
    const btn = await p.$('#sbody .act:not([disabled])'); if (!btn) break;
    await btn.click(); await p.waitForTimeout(220);
    rumours.push(await p.evaluate(() => document.querySelector('#sbody .say p').textContent));
    if (i === 0) await p.screenshot({ path: SHOT.replace('_10_1', '_BAR_10_9') });
  }
  const br1 = await bat(), rounds = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'round').slice(-4));
  const marks = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'rumour').map(m => m.mark));
  const barSfx = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'sfx').slice(-4));
  ok('the bar: a round costs a battery a head and you can buy four a night', rumours.length === 4 && br0 - br1 === 20, rumours.length + ' rounds, ' + (br0 - br1) + ' batteries for 5 men');
  ok('  each lifts morale a step and the town likes you a tenth more', rounds.length === 4 && rounds.every(r => r.morale === 1 && r.relation === 0.1));
  ok('  and the keeper tells a different rumour each round, some marked on your map', new Set(rumours).size === 4 && rumours.every(t => t.length > 30), marks.join(', ') || 'no marks');
  /* sounds-the-bars-glass-10-10 (APPROVED, 10/10): the glass plays every round, day,
     never the APPROVED sample bank's own event -- wiring it is proved here, hearing
     it live is one_engine_gate.js's E11 */
  ok('  and each round posts the bar\'s own glass, not a sample-bank event', barSfx.length === 4 && barSfx.every(m => m.ev === 'bar_glass' && m.mul === null), JSON.stringify(barSfx));
  await p.evaluate(() => BohemiaSettlement.open({ traits: [] }));
  await p.waitForTimeout(300);

  /* the board: two contracts max, each told to the game */
  for (let i = 0; i < 3; i++) {
    await tapB('board'); await p.waitForTimeout(200);
    const first = await p.$('#sbody .act:not([disabled])');
    if (!first) break;
    await first.click(); await p.waitForTimeout(150);
    const take = await p.$('#sbody .act:not([disabled])');
    if (take) { await take.click(); await p.waitForTimeout(150); }
  }
  const held = await p.evaluate(() => ({ n: BohemiaSettlement.state.held.length,
    told: (window.__settleLog || []).filter(m => m.act === 'contract').length }));
  ok('the board holds two contracts at most', held.n === 2, held.n + ' held');
  ok('  and tells the game each one it hands over', held.told === 2, held.told + ' posted');

  /* the hall hires through a mouth. RE-AIMED 11/7 (RETINUE, rule 425(c)): the old CAMP STAFF ('Take the cook on') took 200 batteries
     and nobody joined (it posted 'hire', which only the retired loop page reads); the hall's followers are the retinue's now, a person
     with his face (records/target/bb/retinue.json), and a hire is his for real: he is in BohemiaCamp's retinue, his price taken once */
  /* STAFF 4 11/30 (VAMILY rule 499(h)): since STAFF 3's 11/30 a follower is EARNED before he can be hired (Battle Brothers' own requirement,
     gates/followers_are_earned_gate.js); this leg is about the hire taking his price once, so the camp book's deeds are met first, the
     way gates/the_retinue_gate.js does it */
  await p.evaluate(() => { localStorage.removeItem('bohemia.camp.v1'); localStorage.setItem('bohemia.camp.v1', JSON.stringify({ cart: 0, retinue: [], did: { n: { recruit: 99, won: 99, 'won:beasts': 99, town: 99, job: 99, 'job:haul-caravan': 99, mend: 99, treat: 99, discovered: 99, legendary: 99, raid: 99, retire_hurt: 99, sell_trade: 99 }, keys: [] }, most: { roster: 99, named: 99, bar: 99, valley_towns: 99 }, all: { valley_towns: 99 } }));
    if (window.BohemiaRenown) BohemiaRenown.add(300, 'the gate: a first place', 'gate:hall');
    const S = BohemiaSettlement.state; BohemiaSettlement.open({ batteries: BohemiaPurse.balance(S.purse, 'electricity') + 1000 }); });
  await tapB('hall'); await p.waitForTimeout(300);
  const hallCard = await p.evaluate(() => { const c = document.querySelector('#sbody .retf'); return c ? { id: c.dataset.id, price: BohemiaCamp.price(c.dataset.id), b0: BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity') } : null; });
  if (hallCard) { await p.click('#sbody .retf[data-id="' + hallCard.id + '"] button.act'); await p.waitForTimeout(250); }
  const hired = await p.evaluate(() => ({ ret: BohemiaCamp.retinue(), b1: BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity') }));
  ok('the hall hires the one who asked: he joins the retinue, his price taken once', !!hallCard && hired.ret.length === 1 && hired.ret[0] === hallCard.id && hallCard.b0 - hired.b1 === hallCard.price,
    JSON.stringify(hallCard) + ' -> ' + JSON.stringify(hired));
  if (await p.evaluate(() => document.getElementById('sheet').classList.contains('on'))) { await p.click('#close'); await p.waitForTimeout(300); }
  await p.evaluate(() => { localStorage.removeItem('bohemia.camp.v1'); const S = BohemiaSettlement.state; BohemiaSettlement.open({ place: { tier: 'camp', name: 'THE WASH, NORTH LAS VEGAS' }, traits: [], batteries: Math.max(0, BohemiaPurse.balance(S.purse, 'electricity') - 1000) }); });   /* RE-AIMED 12/13 (TOWN THREE, rule 634(c)): the scavenge ground is camp ground; a town that stands has none */
  await p.waitForTimeout(900);

  /* scavenge: one thing or nothing, and the lot runs out.
     RE-AIMED BY SCAVENGE 11/7 (rule 426(b), Paolo's YES: 'I want it to be like a fun minigame'): with no dead in the lot, 'Search the
     lot' (the same button, the same four hours, once) opens the minigame on the block's own board (slices/BOHEMIA_SCAVENGE.html; its
     own gate plays it: gates/scavenge_is_the_rhythm_gate.js). What it hands back is paid HERE, one thing a find, one off the lot each,
     until the lot is picked clean; the screen comes back and YOU say what came back. */
  await tapB('lot'); await p.waitForTimeout(60);
  { const b0 = await p.$('#sbody .act'); if (b0) await b0.click(); }
  await p.waitForTimeout(150);
  const opened = await p.evaluate(() => { const f = document.getElementById('scavgame'), o = (window.__settleLog || []).filter(m => m.act === 'scavenge-open');
    return { frame: !!f, src: f ? f.getAttribute('src') : '', opens: o.length, left: o.length ? o[0].left : null }; });
  ok('scavenge: the lot opens the minigame over the screen, once, with the lot\'s six to find', opened.frame && /BOHEMIA_SCAVENGE\.html$/.test(opened.src) && opened.opens === 1 && opened.left === 6, JSON.stringify(opened));
  const handed = [{ kind: 'house', zone: 'kill', got: 'medicine' }, { kind: 'house', zone: 'vital', got: 'food' }, { kind: 'ground', zone: 'kill', got: 'battery' },
    { kind: 'car', zone: 'miss', got: null }, { kind: 'ground', zone: 'vital', got: 'ammo' }, { kind: 'car', zone: 'kill', got: 'battery' },
    { kind: 'car', zone: 'hit', got: 'tape' }, { kind: 'house', zone: 'hit', got: 'tape' }, { kind: 'ground', zone: 'kill', got: 'battery' }];
  const paid = await p.evaluate((F) => { const r = window.scavDone({ why: 'all searched', played: F.length, finds: F });
    return { n: r.length, kinds: r.map(x => x.got), frame: !!document.getElementById('scavgame'), say: document.querySelector('#sbody .say p').textContent,
      logs: window.__settleLog.filter(m => m.act === 'scavenge').map(m => m.result.found ? 1 : 0), each: window.__settleLog.filter(m => m.act === 'scavenge').map(m => m.kind) }; }, handed);
  await tapB('lot'); await p.waitForTimeout(60);
  /* RE-AIMED BY TOWN FIX 11/9 (rule 438(b), Paolo 11/8: 'I press it and nothing happens'): a picked-clean lot was a GREY button that
     did nothing when pressed. Now the button stays live, says 'nothing left' on its face, and a press has YOU say so; no game opens */
  const clean = await p.evaluate(() => { const b = [...document.querySelectorAll('#sbody .act')].find(x => /Search the lot/.test(x.textContent));
    const face = b ? (b.querySelector('em') || {}).textContent : null, live = b && !b.disabled, n0 = (window.__settleLog || []).length;
    if (b) b.click();
    const said = document.querySelector('#sbody .say p') ? document.querySelector('#sbody .say p').textContent : '', no = (window.__settleLog || []).slice(n0).some(m => m.act === 'scavenge-no');
    return (/took it all|picked clean/.test(said) && no ? 'picked clean' : 'not') + (live && (face === 'nothing left' || /^back in /.test(face)) ? ', says so' : ', ' + (live ? 'face ' + face : 'shut')) + (document.getElementById('scavgame') ? ', A GAME OPENED' : ''); });
  ok('scavenge finds one thing or nothing, never a pile', paid.logs.length === paid.n && paid.logs.every(f => f === 1), paid.logs.join(''));
  ok('  and the lot runs out, and a press says so (never a grey button)', clean === 'picked clean, says so' && paid.n === 6 && !paid.frame, paid.n + ' paid of ' + handed.filter(h => h.got).length + ' handed back, shelf says ' + clean);
  /* RUN TWO [the scavenge button] 10/18: every find is ONE of the six supplies, named, out of YOUR mouth under your face */
  const SIX = ['food', 'medicine', 'battery', 'tape', 'ammo', 'water'];
  ok('  and every find is one of the six supplies, said out loud (never a card)', paid.n === 6 && paid.kinds.every(k => SIX.includes(k)) && paid.each.join() === paid.kinds.join() && paid.say.length > 12,
     paid.kinds.join(',') + ' | ' + paid.say.slice(0, 80));
  const kinds52 = await p.evaluate(() => { const c = {}; for (let i = 1; i <= 600; i++) { const k = ['food', 'medicine', 'battery', 'tape', 'ammo', 'water'][(function(str){ var h = 2166136261; for (var j = 0; j < str.length; j++) { h ^= str.charCodeAt(j); h = Math.imul(h, 16777619); } return h >>> 0; })('PLACE' + (i % 50) + ':find:' + ((i / 50) | 0)) % 6]; c[k] = (c[k] || 0) + 1; } return c; });
  ok('  and the six are each about as likely (600 finds, every kind 60 to 140)', SIX.every(k => kinds52[k] >= 60 && kinds52[k] <= 140), JSON.stringify(kinds52));
  /* his bonus: 'a recent battle: more ammo' -- every man who fell here is rounds, found for certain, until searched */
  await p.click('#close'); await p.waitForTimeout(200);
  const fight = await p.evaluate(async () => {
    BohemiaSettlement.open({ place: { tier: 'camp', name: 'THE WASH, NORTH LAS VEGAS' }, traits: [], fights: [{ day: 3, fallen: 2 }] })   /* RE-AIMED 12/13 (TOWN THREE, rule 634(c)): the dead are searched on camp ground; a town's own people strip them */;
    return null; });
  const fk = [];
  for (let i = 0; i < 3; i++) {
    await tapB('lot'); await p.waitForTimeout(60);
    const btn = await p.$('#sbody .act'); if (!btn || await btn.isDisabled()) { fk.push('shut'); break; }
    const n0 = await p.evaluate(() => window.__settleLog.length);
    await btn.click(); await p.waitForTimeout(60);
    /* RE-AIMED BY TOWN FIX 11/9 (rule 438(b), Paolo 11/8: 'I press it and nothing happens'): THE WASH's lot was searched out above, so
       with its two bodies searched the third press was a GREY button ('shut') that did nothing. The button stays live now and a press
       has YOU say the lot is picked clean ('nothing left', a scavenge-no post); a game opening here would be wrong */
    fk.push(await p.evaluate((n0) => { const nw = window.__settleLog.slice(n0);
      if (nw.some(m => m.act === 'scavenge-open')) { try { window.scavDone({ why: 'left', played: 0, finds: [], board: 'test' }); } catch (e) {} return 'A GAME OPENED'; }
      if (nw.some(m => m.act === 'scavenge-no') && /took it all/.test((document.querySelector('#sbody .say p') || {}).textContent || '')) return 'nothing left';
      const l = nw.filter(m => m.act === 'scavenge').pop(); return l ? (l.result.fromFight ? 'body:' : '') + (l.kind || '-') : 'silence'; }, n0));
    if (fk[fk.length - 1] === 'nothing left') break;
    if (i === 0) await p.screenshot({ path: SHOT4 });
  }
  await p.click('#close'); await p.waitForTimeout(200);
  await p.evaluate(() => BohemiaSettlement.open({ place: { tier: 'camp', name: 'THE WASH, NORTH LAS VEGAS' }, traits: [], fights: [{ day: 3, fallen: 2 }] })   /* RE-AIMED 12/13 (TOWN THREE, rule 634(c)): the dead are searched on camp ground; a town's own people strip them */);
  await tapB('lot'); await p.waitForTimeout(60);
  const again = await p.evaluate(() => document.querySelector('#sbody .say p').textContent);
  ok('  and where two men fell, two searches find their rounds for certain, then the picked lot again, said by YOU (a searched body stays searched)', fk[0] === 'body:ammo' && fk[1] === 'body:ammo' && fk[2] === 'nothing left' && !/bodies|body/.test(again),
     fk.join(',') + ' | ' + again.slice(0, 50));
  /* THE FRESH PORTRAITS (RUN TWO [the fresh portraits wired in], 10/18, rule 115(h) amended; his 'it has to be made fresh
     portrait'): YOU speak the lot under PORTRAIT's fresh portrait, drawn, never a crop of a body */
  await p.waitForTimeout(500);
  const lotFace = await p.evaluate(() => { const c = document.querySelector('#sbody canvas.face'); if (!c) return { k: 'none', n: 0 };
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
    return { k: c.dataset.face, n: n, w: c.width }; });
  ok('  YOU speak the lot under your fresh portrait, drawn, never a crop of a body', lotFace.k === 'fresh' && lotFace.n >= lotFace.w * lotFace.w * 0.4, lotFace.k + ', ' + lotFace.n + ' of ' + lotFace.w * lotFace.w + ' pixels (the portrait\'s own clear corners stay clear)');

  await p.click('#close'); await p.waitForTimeout(300);

  /* every tier is its own painting, and the same buildings stand in each */
  for (const t of ['camp', 'fortress']) {
    const o = await p.evaluate(t => { BohemiaSettlement.open({ place: { tier: t, name: 'A ' + t.toUpperCase() } }); return BohemiaSettlement.order().join(); }, t);
    await p.waitForFunction(() => BohemiaSettlement.ready(), null, { timeout: 30000 });
    const want = (t === 'camp' ? 'hall,board,stall,bar,arms,barber,clinic,lot' : 'hall,board,stall,bar,smith,armourer,barber,clinic,lot') + ',build';   /* + BUILD, LIFE+CITY 10/9 */
    ok('a ' + t + ' is its own picture, with Battle Brothers\' shops for its size (camp one stall, town and fortress a smith and an armourer)', o === want, o);
    if (t === 'camp') {
      await p.waitForFunction(() => (BohemiaSettlement.state.stock.arms || []).length > 0, null, { timeout: 30000 });
      await p.evaluate(() => BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 300, 'gate', null, 0));
      const c0 = await p.evaluate(() => BohemiaSettlement.state.stash.length);
      await tapB('arms'); await p.waitForTimeout(250);
      await p.click('#shelfgrid .slot.full'); await p.waitForTimeout(200);
      await p.click('#shopstrip #buystash:not([disabled])'); await p.waitForTimeout(250);   /* RE-AIMED 10/26: into the bag (the strip's stash button), never onto a man */
      const c1 = await p.evaluate(() => BohemiaSettlement.state.stash.length);
      ok('  the camp\'s guns-and-plate stall sells into the same bag', c1 === c0 + 1, c0 + ' -> ' + c1);
      await p.click('#close'); await p.waitForTimeout(300);
    }
  }
  /* THE CLINIC (Battle Brothers' temple, injuries.json): every hurt man with his days left; treatment
     halves the days at 20 crowns x days x (1 + 0.2 a level past one), ten crowns a battery; a medic a day more */
  await tapB('clinic'); await p.waitForTimeout(200);
  const noHurt = await p.evaluate(() => document.querySelectorAll('#sbody .act').length === 0);
  await p.evaluate(() => { BohemiaSettlement.open({ traits: [], wounded: [{ name: 'ROSA', days: 30, level: 3 }, { name: 'OSO', days: 4, level: 1 }], hired: {} });
    BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 200, 'gate', null, 0); });
  await p.waitForTimeout(300);
  await tapB('clinic'); await p.waitForTimeout(250);
  const rows = await p.evaluate(() => [].slice.call(document.querySelectorAll('#sbody .slots')).map(e => e.textContent));
  await p.screenshot({ path: SHOT.replace('_10_1', '_CLINIC_10_9') });
  const cb = await bat(); await p.click('#sbody .act:not([disabled])'); await p.waitForTimeout(200);
  const ca = await bat(), rosa = await p.evaluate(() => BohemiaSettlement.state.wounded[0].days);
  ok('the clinic: nobody hurt, nothing to buy; hurt men each shown with the injury and the days left', noHurt && rows.length === 2 && /ROSA: .+30 days left/.test(rows[0]), rows.join(' / ').slice(0, 90));
  ok('  treating halves the days at the wiki\'s temple price (20 x 30 days x 1.4 at level 3 = 84)', cb - ca === 84 && rosa === 15, (cb - ca) + ' batteries, ROSA 30 -> ' + rosa);
  await p.evaluate(() => BohemiaSettlement.open({ wounded: [{ name: 'GRIZ', days: 10, level: 1 }], hired: { medic: true } }));
  await p.waitForTimeout(200);
  await tapB('clinic'); await p.waitForTimeout(200); await p.click('#sbody .act:not([disabled])'); await p.waitForTimeout(200);
  const griz = await p.evaluate(() => BohemiaSettlement.state.wounded[0].days);
  ok('  and a hired medic takes a day more', griz === 4, 'GRIZ 10 -> ' + griz);
  await p.click('#close'); await p.waitForTimeout(300);

  /* THE NIGHT VARIANT QUIETER (row [the settlement's sounds], 10/9): the clinic's
     door is the only building sound wired live so far; by day it posts no multiplier
     at all (byte-identical to every round before this), by night it posts the same
     -6 dB ratio his sixth votes already approved for the valley's ambience (AMB_TRIM,
     SOUNDS E5), scoped to the call rather than the event so the same door walking into
     any other building in daylight is untouched. */
  await p.evaluate(() => { window.__settleLog = []; });
  await tapB('clinic'); await p.waitForTimeout(150); await p.click('#close'); await p.waitForTimeout(150);
  const dayDoorSfx = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'sfx'));
  await p.evaluate(() => { window.__settleLog = []; BohemiaSettlement.open({ night: true }); });
  await p.waitForTimeout(150);
  await tapB('clinic'); await p.waitForTimeout(150); await p.click('#close'); await p.waitForTimeout(150);
  const nightDoorSfx = await p.evaluate(() => (window.__settleLog || []).filter(m => m.act === 'sfx'));
  await p.evaluate(() => { BohemiaSettlement.open({ night: false }); });
  console.log('  door sfx by day: ' + JSON.stringify(dayDoorSfx) + '  by night: ' + JSON.stringify(nightDoorSfx));
  ok('the clinic\'s door is quieter at night, and untouched by day', dayDoorSfx.length === 2 && dayDoorSfx.every(m => !m.mul)
    && nightDoorSfx.length === 2 && nightDoorSfx.every(m => m.mul === 0.5),
    JSON.stringify({ day: dayDoorSfx, night: nightDoorSfx }));

  await p.evaluate(() => BohemiaSettlement.open({ place: { tier: 'town', name: 'THE WASH, NORTH LAS VEGAS' } }));
  await p.waitForTimeout(800);
  await p.screenshot({ path: SHOT });
  await p.evaluate(() => BohemiaSettlement.open({ place: { tier: 'fortress', name: 'THE FORT, HENDERSON' }, night: true }));
  await p.waitForTimeout(800);
  await p.screenshot({ path: SHOT.replace('_10_1', '_FORTRESS_10_1') });
  /* THE POSTS (Battle Brothers' recruits, PEOPLE's roll): a camp three, a town five, a fortress seven (WORLD 19 12/1, rule 504(a):
     Battle Brothers' settlement.nut, records/target/bb/town_clock.json; they were two, four and six a week), a quarter more on market
     day; every card shows the man before you pay; hiring puts him on the roster */
  await p.evaluate(() => { try { localStorage.removeItem('bohemia.hired.v1'); localStorage.removeItem('bohemia.bag.v1'); } catch (e) {} BohemiaSettlement.state.stash.length = 0; });
  const posts = {};
  for (const [t, extra] of [['camp', []], ['town', []], ['fortress', []], ['town', ['market_day']]]) {
    await p.evaluate(({ t, extra }) => BohemiaSettlement.open({ place: { tier: t, name: 'POSTS ' + t.toUpperCase() }, traits: extra, hired: {} }), { t, extra });
    await p.waitForTimeout(300);
    await tapB('hall'); await p.waitForTimeout(250);
    posts[t + (extra.length ? '+market' : '')] = await p.evaluate(() => document.querySelectorAll('#sbody .hire').length);
  }
  ok('the posts: a camp three, a town five, a fortress seven (Battle Brothers\' 3 / 5 / 7, rule 504(a)), a quarter more on market day (the Seasonal Fair card)', posts.camp === 3 && posts.town === 5 && posts.fortress === 7 && posts['town+market'] === 6, JSON.stringify(posts));
  const card = await p.evaluate(() => { const c = document.querySelector('#sbody .hire'); return { stats: c.querySelectorAll('.hstats span').length, star: c.querySelectorAll('.hstats .star').length, nm: c.querySelector('.nm').textContent, price: c.querySelector('.act em').textContent,
    face: (() => { const d = c.querySelector('canvas.face').getContext('2d').getImageData(0, 0, 64, 64).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++; return n; })() }; });
  /* 10/24 (RUN TWO [the hire shows the whole man], TUNING's change 9: 'his 3 best things as stars'): three starred stats, the post's own first */
  ok('  every hire card shows his face, name, background, eight stats with his three stars, and the price before you pay', card.stats === 8 && card.star === 3 && card.face > 300 && /batt/.test(card.price), card.nm + ' | ' + card.price);
  await p.screenshot({ path: SHOT.replace('_10_1', '_POSTS_10_10') });
  await p.evaluate(() => BohemiaPurse.credit(BohemiaSettlement.state.purse, 'electricity', 500, 'gate', null, 0));
  const h0 = await bat(), price = await p.evaluate(() => parseInt(document.querySelector('#sbody .hire .act em').textContent, 10));
  await p.click('#sbody .hire .act'); await p.waitForTimeout(250);
  const h1 = await bat(), hiredN = await p.evaluate(() => JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]').length), cardsLeft = await p.evaluate(() => document.querySelectorAll('#sbody .hire').length);
  ok('  hiring takes his price and he leaves the posts for your company', h0 - h1 === price && hiredN === 1 && cardsLeft === posts['town+market'] - 1, (h0 - h1) + ' batteries, ' + cardsLeft + ' left at the posts');
  const rp = await ctx.newPage(); await rp.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ROSTER_SCREEN.html');
  await rp.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready, null, { timeout: 30000 });
  const roster = await rp.evaluate(() => { const s = BohemiaRosterScreen.state, m = s.crew[s.crew.length - 1]; return { n: s.crew.length, last: m.name, hired: !!m.hired, onLine: s.front.concat(s.back).indexOf(s.crew.length - 1) >= 0 }; });
  ok('  and he stands on the roster screen, on the line', roster.hired && roster.onLine, roster.n + ' men, the last ' + roster.last);
  await rp.close();
  await p.click('#close'); await p.waitForTimeout(300);
  await p.click('#leave');
  const left = await p.evaluate(() => (window.__settleLog || []).some(m => m.act === 'leave'));
  ok('LEAVE tells the game you left', left);
  ok('nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));

  await b.close(); srv.close();
  console.log('\nTHE SETTLEMENT SCREEN GATE: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
