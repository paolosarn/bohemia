#!/usr/bin/env node
/* ============================================================================
   THE DOG FOR SALE (CAMP FIVE, 12/4/26; VAMILY rule 499(f), his note 5: 'I also got a dog that can be my accessory that I can release
   at any time'; rule 499(h), Battle Brothers first; CAMP FOUR's NEXT (1) 'the dog sold and carried', ARMORY 4's NEXT 'the dog for sale').
   BATTLE BROTHERS: 'Wardogs can occasionally be purchased from ordinary Markets in settlements with Barracks and Stone Watchtower';
   kennels sell them always (bb_all/1033_Hounds.txt); a dog rides in the accessory slot and 'until the hound is killed or until the
   battle ends' it is let go; killed, it is gone. Kennels stand only in small and medium forts; this valley's forts are large.
     STATIC (node)
     S1 THE WATCH'S DATA: records/target/bb/town_mix.json posts are the record's s5 (tools/bohemia_camp5_town_posts.py check), every
        large fort's twin keeps a stone watchtower or a fortified outpost, no village's does; hounds.json shops: the market R 60 at 1.0
        under either watch, the kennel R 0 at 0.75; the dog's icon is on disk
     S2 THE ROLL: the watch is rolled on its own stream: over 200 games the shops' roll is the same with and without the posts; the three
        forts have a dog's watch in most games, no camp ever
     S3 BATTLE BROTHERS' ODDS: one watch 41 deliveries in 101 (within 1.5 points over 20,000), two watches two rolls, a kennel every
        delivery at 0.75 times, a place the map did not roll none, a wooden watchtower none
     S4 THE BELT: a dog goes in the belt (BohemiaRoster.slotFor), the company hands the fight its belt, a fallen dog comes off only its
        own man's belt in the four saved files (engine/bohemia_dog_belt.js fell, YOU's shop line by its flag), a dog that lived stays
     S5 THE WIRING: the map hands each town its posts; the stall draws the dog from its own module (slices/bohemia_dog_stall.js, no patch
        block in the town screen, rule 495(c)); the crew screen's ACCESSORY is the belt; the shell takes
        a fallen dog off after a fight and keeps the dogs for the crew screen; the camp reads the shop's lines
     RE-AIMED by ECONOMY ELEVEN 12/6 (VAMILY rule 550, Paolo 12/6: 'why the fuck am I able to buy dogs from stalls? ... You can only buy
     them when you see kennels'): THE KENNEL IS THE ONLY DOOR. S1 the market row is Battle Brothers' source (bb_market), never ours;
     S3 a watch rolls no dog, a kennel every delivery; S5 the stall draws no dog; A1, A2 and B1 buy at THE KENNEL.
     ON THE PAGE (the town screen alone, a phone upright)
     A1 a fortress with a stone watchtower: THE STALL shows no dog over thirty deliveries; a town with a kennel (and a watch): THE KENNEL
        shows WAR DOGS, BRED HERE with the Guard Dog's picture and price
     A2 two taps at the kennel buy it: paid; on this bare page no company is known, so the stash (Battle Brothers' way: bought into the
        stash); the kennel says its dog is taken (FIXES TWELVE 12/7, rule 581: on the demo too, B1, a bought dog is in the stash)
     A3 CREW: tapped ONCE in the stash, the dog goes in YOU's ACCESSORY slot (rule 540; it said BELT (DOG) 12/6j), its picture there (UI NINE 12/6, rule 519(b): it was two taps
        and the slot said ACCESSORY)
     A4 DONE: the company carries it (gear.belt); the next fight hands YOU the dog on his belt and LET GO is his to press
     A5 the dog falls in a fight: off his belt in the company, the climb and the shop's lines
     ON THE DEMO (a phone upright, the stranger's game, fog on)
     B1 the map rolled the watch beside its places and the kennels; a fort with a dog's watch sells no dog at its stall; a town with a
        kennel sells the dog at THE KENNEL, and two taps put it in the STASH, nobody's ACCESSORY, and open the inventory on it
        (RE-AIMED by FIXES TWELVE 12/7, VAMILY rule 581, Paolo 12/7: 'Bro I just bought 5 dogs, they go in the inventory slot like anything
        else, where tf are the dogs I bought': it went on YOU's belt, rule 210's way, before)
     B2 nothing threw (both pages)
   node gates/the_dog_for_sale_gate.js [static]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const TM = require(path.join(ROOT, 'engine', 'bohemia_town_mix.js')), SO = require(path.join(ROOT, 'engine', 'bohemia_shelf_odds.js'));
const WS = require(path.join(ROOT, 'engine', 'bohemia_world_seed.js')), BELT = require(path.join(ROOT, 'engine', 'bohemia_dog_belt.js'));
const F = J('records/target/bb/town_mix.json'), H = J('records/target/bb/hounds.json');
const PLACES = [['Anarchists', 'town'], ['Blues', 'town'], ['Caravans', 'fortress'], ['Cartel', 'fortress'], ['Church', 'town'], ['Colorful', 'camp'], ['Custom', 'camp'],
  ['Homeless', 'camp'], ['Mob', 'fortress'], ['Network', 'fortress'], ['Reds', 'town'], ['Remnants', 'fortress'], ['Trades', 'camp'], ['Volunteers', 'camp']].map(([name, tier]) => ({ name, tier }));
const DOGPOST = p => p === 'stone_watchtower' || p === 'fortified_outpost';

function statics() {
  console.log('\n-- static --');
  let chk = 1; try { cp.execFileSync('python3', [path.join(ROOT, 'tools', 'bohemia_camp5_town_posts.py'), 'check'], { stdio: 'pipe' }); chk = 0; } catch (e) { chk = 1; }
  const P = (F.posts && F.posts.files) || {}, files = Object.keys(F.files || {});
  const largeForts = files.filter(k => /^large_.*_fort$/.test(k)), villages = files.filter(k => /_village$/.test(k));
  const fortsOk = largeForts.every(k => Object.keys(P[k] || {}).some(DOGPOST)), villagesNone = villages.every(k => !Object.keys(P[k] || {}).some(DOGPOST));
  const S = H.shops && H.shops.value, icon = fs.existsSync(path.join(ROOT, 'slices', (H.dogs[0].look || {}).icon || 'none'));
  ok('S1 the watch\'s data: posts are the record\'s s5 (' + (chk ? 'DIFFER' : 'match') + '), ' + largeForts.length + ' large forts each keep a dog\'s watch (' + fortsOk + '), no village does (' + villagesNone + '); Battle Brothers\' market R ' + (H.shops.bb_market && H.shops.bb_market.R) + ' at ' + (H.shops.bb_market && H.shops.bb_market.P) + ' (bb_market, never ours: rule 550; ours.market ' + (S && S.market ? 'STILL THERE' : 'gone') + ') under ' + (H.shops.bb_market && H.shops.bb_market.posts.join(' or ')) + ', the kennel R ' + (S && S.kennel.R) + ' at ' + (S && S.kennel.P) + '; the icon on disk (' + icon + ')',
     !chk && fortsOk && villagesNone && S && !S.market && H.shops.bb_market && H.shops.bb_market.R === 60 && H.shops.bb_market.P === 1 && S.kennel.R === 0 && S.kennel.P === 0.75 && icon);
  const noPosts = Object.assign({}, F); delete noPosts.posts;
  let moved = 0, watch = {}, camps = 0, games = 200;
  for (let g = 0; g < games; g++) { const a = TM.roll(F, PLACES, 1000 + g * 37), b = TM.roll(noPosts, PLACES, 1000 + g * 37);
    for (const n in a) { if (a[n].open.join() !== b[n].open.join() || JSON.stringify(a[n].shops) !== JSON.stringify(b[n].shops)) moved++;
      if (a[n].posts.some(DOGPOST)) { watch[n] = (watch[n] || 0) + 1; if (a[n].tier === 'camp') camps++; } } }
  const forts = ['Cartel', 'Mob', 'Remnants'];
  ok('S2 the roll: the shops moved by the watch in ' + moved + ' places of ' + games + ' games; a dog\'s watch in ' + forts.map(n => n + ' ' + Math.round(100 * (watch[n] || 0) / games) + '%').join(', ') + '; elsewhere ' + JSON.stringify(Object.keys(watch).filter(n => forts.indexOf(n) < 0)) + '; camps ' + camps,
     moved === 0 && forts.every(n => (watch[n] || 0) / games >= 0.75) && camps === 0 && Object.keys(watch).every(n => forts.indexOf(n) >= 0));
  const r = WS.rng(424242), N = 20000, place = (shops, posts, mixFor) => ({ name: 'X', mixFor: mixFor || 'X', shops: shops, posts: posts });
  let one = 0, two = 0, kennel = 0, kP = null; for (let i = 0; i < N; i++) { if (SO.dogs(place([], ['stone_watchtower']), H, r).length) one++; two += SO.dogs(place([], ['stone_watchtower', 'fortified_outpost']), H, r).length;
    const k = SO.dogs(place(['dogs'], []), H, r); if (k.length) { kennel++; kP = k[0].P; } }
  const none = SO.dogs(place(['dogs'], ['stone_watchtower'], 'Y'), H, r).length + SO.dogs(place([], ['wooden_watchtower', 'militia_trainingcamp']), H, r).length;
  const kw = SO.dogs(place(['dogs'], ['stone_watchtower', 'fortified_outpost']), H, r);
  ok('S3 THE KENNEL ONLY (rule 550): one watch ' + one + ' dogs in ' + N + ' deliveries, two watches ' + two + ' (Battle Brothers\' market door, 41 in 101, is bb_market, never rolled), a kennel ' + (100 * kennel / N) + '% at ' + kP + ', a kennel with two watches ' + kw.length + ' dog (' + kw.map(x => x.at).join() + '), unrolled or a wooden tower ' + none,
     one === 0 && two === 0 && kennel === N && kP === 0.75 && none === 0 && kw.length === 1 && kw[0].at === 'kennel');
  const RX = require(path.join(ROOT, 'engine', 'bohemia_roster.js')), RO = RX.BohemiaRoster || global.BohemiaRoster || RX;   /* it hangs itself on its root */
  const co = RO.company([{ name: 'YOU', bgId: 'x', level: 1, gear: { belt: { id: 'guard_dog' } } }]);
  const store = {}, LS = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  global.localStorage = LS;
  store['bohemia.company.v1'] = JSON.stringify([{ name: 'ROSA', gear: { belt: 'guard_dog' } }, { name: 'TOMAS', gear: { belt: 'guard_dog' } }, { name: 'ANA', gear: { belt: 'guard_dog' } }]);
  store['bohemia.hired.v1'] = JSON.stringify([{ name: 'TOMAS', gear: { belt: 'guard_dog' } }]);
  store['bohemia.climb.v1'] = JSON.stringify({ ROSA: { gear: { belt: { id: 'guard_dog' } } }, TOMAS: { gear: { belt: { id: 'guard_dog' } } }, ANA: { gear: { belt: { id: 'guard_dog' } } } });
  store['bohemia.wear.v1'] = JSON.stringify([{ name: 'ROSA', main: true, slot: 'belt', item: { id: 'guard_dog' } }, { name: 'ANA', slot: 'belt', item: { id: 'guard_dog' } }, { name: 'TOMAS', slot: 'main', item: { id: 'pipe' } }]);
  const done = BELT.fell([{ id: 'guard_dog', owner: 'ROSA', dead: true }, { id: 'guard_dog', owner: 'TOMAS', dead: true }, { id: 'guard_dog', owner: 'ANA', dead: false }], [{ name: 'ROSA', main: true }]);
  const c2 = JSON.parse(store['bohemia.company.v1']), h2 = JSON.parse(store['bohemia.hired.v1']), cl2 = JSON.parse(store['bohemia.climb.v1']), w2 = JSON.parse(store['bohemia.wear.v1'] || '[]');
  const beltOk = c2[0].gear.belt === null && c2[1].gear.belt === null && c2[2].gear.belt === 'guard_dog' && h2[0].gear.belt === null && cl2.ROSA.gear.belt === null && cl2.ANA.gear.belt && w2.length === 2 && w2.every(l => l.name !== 'ROSA');
  delete global.localStorage;
  ok('S4 the belt: a dog goes in ' + RO.slotFor({ kind: 'dog' }) + ', the company hands ' + JSON.stringify(co[0].gear.belt) + '; two dogs fell, one lived: ' + JSON.stringify(done) + ' (the living one stays: ' + c2[2].gear.belt + ')',
     RO.slotFor({ kind: 'dog' }) === 'belt' && co[0].gear.belt === 'guard_dog' && beltOk);
  const map = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html'), 'utf8'), scr = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'),
    ros = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_ROSTER_SCREEN.html'), 'utf8'), alpha = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_ALPHA_0_9.html'), 'utf8'),
    demo = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_DEMO.html'), 'utf8'), look = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_camp_look.js'), 'utf8');
  const wires = { mapHands: /mixFor: t\.name, posts: townMixPosts\(t\.name\)/.test(map), kennelOnly: /shopSheet\('kennel'/.test(scr) && !/BohemiaDogStall\.(lines|stock|kennel)\(DOG_STALL/.test(scr)   /* RE-AIMED DOGS THREE 12/12 (rule 630): the kennel is the shop's own sheet */ && /<script src="bohemia_dog_stall\.js"><\/script>/.test(scr) && !/__THE_DOG_FOR_SALE__/.test(scr),
    accessory: /belt:'ACCESSORY'/.test(ros) && /\['belt','off','ammo'\]/.test(ros) && !/'acc'/.test(ros), shell: [alpha, demo].every(t => /BohemiaDogBelt\.(fell|after)\(d\.dogs, d\.crew/.test(t) && /dogs: Array\.isArray\(d\.dogs\)/.test(t) && /engine\/bohemia_dog_belt\.js/.test(t)),
    crew: /dogsFell\(f\.dogs\)/.test(ros), camp: /root\.BohemiaShopWear\.apply\(men, true\)/.test(look) };
  ok('S5 the wiring: ' + JSON.stringify(wires), Object.keys(wires).every(k => wires[k]));
}

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml' };
  const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

async function townPage() {
  console.log('\n-- the town screen, a phone upright --');
  const srv = await serve(), PORT = srv.address().port;
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push('town: ' + e.message));
    await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear(); } } catch (e) {} });   /* this page only: the fight's tab must not wipe the files it reads */
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.__THE_DOG_FOR_SALE, null, { timeout: 30000 });
    const fort = { tier: 'fortress', name: 'Remnants', mixFor: 'Remnants', mix: ['smith', 'armourer', 'bar'], shops: ['armourer', 'bar', 'smith', 'training'], posts: ['stone_watchtower', 'fortified_outpost'] };
    const kennelTown = { tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs'], shops: ['bar', 'dogs'], posts: ['stone_watchtower'] };
    /* a fortress with two watches: THE STALL sells no dog, thirty deliveries running (rule 550) */
    await p.evaluate(pl => BohemiaSettlement.open({ place: pl, traits: [], batteries: 300 }), fort);
    for (let i = 0; i < 40 && !(await p.evaluate(() => { try { return !!(window.BohemiaDogStall && BohemiaDogStall.ready()); } catch (e) { return false; } })); i++) await p.waitForTimeout(200);
    await p.waitForTimeout(600);
    const bare = await p.evaluate(() => { let h = window.__THE_DOG_FOR_SALE({ stall: true }), n = 0, seen = 0;
      while (n < 30) { const el = document.getElementById('sbody'); if (el && (el.querySelector('.stdog') || /DOG/.test(el.textContent))) seen++; h = window.__THE_DOG_FOR_SALE({ day: (h.day | 0) + 3, stall: true }); n++; }
      return { kennel: h.kennel, dogs: h.dogs.length, deliveries: n, seen, open: h.open }; });
    /* a town with a kennel (and a watch): THE KENNEL sells the Guard Dog */
    await p.evaluate(pl => BohemiaSettlement.open({ place: pl, traits: [], batteries: 300 }), kennelTown);
    await p.waitForTimeout(900);
    const lit = await p.evaluate(() => { let h = window.__THE_DOG_FOR_SALE(), n = 0; while (!h.dogs.length && n < 30) { h = window.__THE_DOG_FOR_SALE({ day: (h.day | 0) + 3 }); n++; }
      h = window.__THE_DOG_FOR_SALE({ cash: 300, kennel: true }); const el = document.getElementById('shelfgrid'), img = el && el.querySelector('.slot.full img');   /* RE-AIMED DOGS THREE 12/12 (rule 630): the kennel is THE SHOP, its dog a tile on THEIR SHELF */
      const stall = (window.__THE_DOG_FOR_SALE({ stall: true }), document.getElementById('sbody')), stallDog = !!(stall && (stall.querySelector('.stdog') || /DOG/.test(stall.textContent)));
      h = window.__THE_DOG_FOR_SALE({ kennel: true });
      return { h, deliveries: n, stallDog, text: document.getElementById('shelfgrid') ? 'THEIR SHELF: ' + [...document.querySelectorAll('#shelfgrid .slot.full')].map(t => t.getAttribute('aria-label')).join(', ') : null, img: img ? img.getAttribute('src') : null }; });
    await p.waitForTimeout(500);
    const imgLoaded = await p.evaluate(() => { const i = document.querySelector('#shelfgrid .slot.full img'); return !!(i && i.complete && i.naturalWidth > 0); });
    ok('A1 a fortress with two watches: THE STALL showed a dog ' + bare.seen + ' times in ' + bare.deliveries + ' deliveries (no kennel: ' + !bare.kennel + '); a town with a kennel and a watch: its stall ' + (lit.stallDog ? 'SHOWS A DOG' : 'no dog') + ', THE KENNEL "' + (lit.text || '').slice(0, 60) + '", its picture ' + lit.img + ' (' + imgLoaded + '), ' + (lit.h.dogs[0] ? lit.h.dogs[0].price + ' batteries' : 'no dog'),
       bare.seen === 0 && bare.dogs === 0 && !bare.kennel && bare.open === 'stall' && !lit.stallDog && lit.h.kennel && lit.h.dogs.length >= 1 && lit.h.dogs.every(d => d.at === 'kennel') && /THEIR SHELF/.test(lit.text) && /Guard Dog/.test(lit.text) && imgLoaded);
    const before = await p.evaluate(() => BohemiaSettlement._bats());
    await p.evaluate(() => { BohemiaSettlement._sheet('dogs'); document.querySelector('#shelfgrid .slot.full').scrollIntoView({ block: 'center' }); });
    await p.tap('#shelfgrid .slot.full'); await p.waitForTimeout(500); await p.evaluate(() => document.getElementById('buystash').scrollIntoView({ block: 'center' })); await p.tap('#buystash'); await p.waitForTimeout(600);   /* DOGS THREE (rule 630): one tap shows the compare, the shop's BUY takes it (a bare page with no crew: the stash) */
    const bought = await p.evaluate(() => ({ b: window.__DOG_BOUGHT || null, said: window.__THE_DOG_FOR_SALE().said, bats: BohemiaSettlement._bats(), stash: JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').filter(i => i.kind === 'dog').map(i => i.id), kennel: (document.getElementById('shelfgrid') ? [...document.querySelectorAll('#shelfgrid .slot.full')].length + ' DOGS LEFT' : '') || '' }));
    ok('A2 two taps at THE KENNEL buy it (no company known on this bare page: the stash, Battle Brothers\' way): ' + before + ' -> ' + bought.bats + ' batteries, "' + bought.said + '", the stash ' + JSON.stringify(bought.stash) + '; the kennel now: "' + bought.kennel.slice(0, 50) + '"',
       bought.b && bought.b.at === 'kennel' && before - bought.bats === bought.b.price && bought.stash.length === 1 && /stash/.test(bought.said) && /^0 DOGS LEFT/.test(bought.kennel)   /* RE-AIMED DOGS THREE 12/12 (rule 630): the shop's own line and shelf */   /* FIXES TWELVE (rule 581): the dog man says it waits in the stash */   /* WORDS FIVE 12/6 (rule 552): 'TOOK' read as stealing */);
    /* CREW */
    /* FIXES TWELVE 12/7 (rule 581): the buy opens the inventory on the dog itself; the town's CREW only when it did not */
    if (!await p.evaluate(() => !!document.getElementById('crewdoor'))) await p.click('#crew'); const R = async () => p.frames().find(f => /ROSTER_SCREEN/.test(f.url()));
    let RF = null; for (let i = 0; i < 80; i++) { RF = await R(); if (RF && await RF.evaluate(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) break; await p.waitForTimeout(250); }
    await p.waitForTimeout(600);
    /* his own hand: YOU picked, the dog tapped twice in the stash (one tap compares, the second puts it on) */
    if (RF) await RF.evaluate(() => { const s = BohemiaRosterScreen.state, you = s.crew.findIndex(m => m.main); if (you >= 0 && s.sel !== you) { s.sel = you; draw(); } });
    const tile = RF ? await RF.evaluate(() => { const s = BohemiaRosterScreen.state, i = s.bag.findIndex(it => it && it.kind === 'dog'); const el = document.querySelector('#bag .slot[data-bag="' + i + '"]'); if (el) el.scrollIntoView({ block: 'center' }); return i; }) : -1;
    const fl = p.frameLocator('#crewdoor iframe');
    /* RE-AIMED 12/6 BY UI TEN (VAMILY rule 549): the town's CREW opens STATS; the stash is INVENTORY, one tap on its tab, as he does */
    if (RF) { const vt = fl.locator('#views button[data-view="bag"]'); if (await vt.isVisible().catch(() => false)) await vt.click(); else await RF.evaluate(() => document.querySelector('#views button[data-view="bag"]').click()); await p.waitForTimeout(400);
      await RF.evaluate(() => { const s = BohemiaRosterScreen.state, i = s.bag.findIndex(it => it && it.kind === 'dog'), el = document.querySelector('#bag .slot[data-bag="' + i + '"]'); if (el) el.scrollIntoView({ block: 'center' }); }); }
    /* RE-AIMED by UI NINE 12/6 (VAMILY rule 519(b), Paolo 12/6: 'I bought a dog idk how to equip it'): ONE tap on a dog in the stash puts
       it on the man shown, Battle Brothers' way. RE-AIMED by FIXES ELEVEN 12/6 (VAMILY rule 540, newer than 519(b)): the slot reads ACCESSORY
       again, his word ('you can put it in your accessory'); BELT (DOG) on every man's card read as a dog on every man */
    if (tile >= 0) { await fl.locator('#bag .slot[data-bag="' + tile + '"]').click(); await p.waitForTimeout(300); }
    const acc = RF ? await RF.evaluate(() => { const s = BohemiaRosterScreen.state;
      const el = document.querySelector('#card .gslot[data-slot="belt"]'), img = el && el.querySelector('img');
      return { name: s.crew[s.sel] && s.crew[s.sel].name, belt: s.crew[s.sel] && s.crew[s.sel].gear.belt && s.crew[s.sel].gear.belt.id, inBag: s.bag.some(i => i && i.kind === 'dog'), label: el ? el.querySelector('i').textContent : null, img: img ? img.getAttribute('src') : null }; }) : null;
    if (RF) await RF.evaluate(() => { const el = document.querySelector('#card .gslot[data-slot="belt"]'); if (el) el.scrollIntoView({ block: 'center' }); });
    await p.waitForTimeout(300);
    await p.screenshot({ path: require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js')).proofShot(path.join(ROOT, 'slices/vote/CAMP5_THE_DOG_ON_HIS_BELT_12_4.png')) });
    ok('A3 CREW: the dog tapped ONCE in the stash goes on ' + (acc && acc.name) + '\'s BELT (DOG): ' + JSON.stringify(acc), acc && acc.belt === 'guard_dog' && !acc.inBag && acc.label === 'ACCESSORY' && /a_guard_dog\.png$/.test(acc.img || ''));
    await fl.locator('#done').click();
    for (let i = 0; i < 40 && await p.evaluate(() => !!document.getElementById('crewdoor')); i++) await p.waitForTimeout(100);
    const co = await p.evaluate(() => JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]'));
    const you = co[0] || {};
    const f2 = await ctx.newPage(); f2.on('pageerror', e => errs.push('fight: ' + e.message));
    await f2.addInitScript(c => { window.FIGHT_OPTS = { seed: 3, speed: 1, company: c }; }, co);
    await f2.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_FIGHT.html');
    await f2.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length, null, { timeout: 90000 });
    const u = await f2.evaluate(n => { const v = FIGHT.S.units.find(x => x.side === 'you' && x.name === n); return v ? { belt: v.belt && v.belt.id, letgo: !!FIGHT.skillNums(v, 'unleash') } : null; }, you.name);
    ok('A4 DONE: the company carries ' + JSON.stringify(you.gear && you.gear.belt) + ' on ' + you.name + '; the next fight hands him ' + JSON.stringify(u), you.gear && you.gear.belt === 'guard_dog' && u && u.belt === 'guard_dog' && u.letgo);
    await f2.close();
    const fell = await p.evaluate(n => { const s = document.createElement('script'); return new Promise(res => { s.src = '../engine/bohemia_dog_belt.js'; s.onload = () => {
      localStorage.setItem('bohemia.wear.v1', JSON.stringify([{ name: n, main: true, slot: 'belt', item: { id: 'guard_dog' } }]));
      const cl = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'); if (cl[n]) { cl[n].gear = cl[n].gear || {}; cl[n].gear.belt = { id: 'guard_dog' }; localStorage.setItem('bohemia.climb.v1', JSON.stringify(cl)); }
      const d = BohemiaDogBelt.fell([{ id: 'guard_dog', owner: n, dead: true }], [{ name: n, main: true }]);
      const co = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]'), cl2 = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}');
      res({ d, co: co[0] && co[0].gear.belt, climb: cl2[n] ? cl2[n].gear.belt : 'none', lines: localStorage.getItem('bohemia.wear.v1') }); }; document.head.appendChild(s); }); }, you.name);
    ok('A5 the dog falls in a fight: the company ' + fell.co + ', the climb ' + fell.climb + ', the shop\'s lines ' + fell.lines, fell.co === null && (fell.climb === null || fell.climb === 'none') && fell.lines === null);
  } finally { await b.close(); srv.close(); }
  return errs;
}

async function demoPage() {
  console.log('\n-- the demo upright, the stranger\'s game --');
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ profile: 'phone_portrait', fog: true }); const fr = d.fr, pg = d.page, errs = []; pg.on('pageerror', e => errs.push('demo: ' + String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    const all = await fr.evaluate(() => { const A = townMixAll() || {}, o = {}; for (const n in A) o[n] = A[n].posts; return o; });
    const open = await fr.evaluate(() => { const A = townMixAll() || {}, o = {}; for (const n in A) o[n] = A[n].open || []; return o; });
    const nm = Object.keys(open).find(n => (open[n] || []).indexOf('dogs') >= 0);   /* RE-AIMED (rule 550): the kennel, the only door */
    const r = nm ? await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); let W = null, h = null;
      for (let i = 0; i < 160; i++) { await new Promise(r => setTimeout(r, 250)); W = LOOP.frame.contentWindow; try { h = W.__THE_DOG_FOR_SALE && W.__THE_DOG_FOR_SALE(); } catch (e) {} if (h && h.place === nm && h.kennel && W.BohemiaDogStall.ready()) break; }
      if (!h || !h.kennel) return { nm, h };
      let n = 0; while (!h.dogs.length && n < 20) { h = W.__THE_DOG_FOR_SALE({ day: (h.day | 0) + 3 }); n++; }
      h = W.__THE_DOG_FOR_SALE({ cash: 300, kennel: true }); await new Promise(r => setTimeout(r, 300));
      W.BohemiaSettlement._sheet('dogs'); await new Promise(r => setTimeout(r, 400));   /* RE-AIMED DOGS THREE 12/12 (rule 630): THE SHOP's tile, its double tap */
      const btn = W.document.querySelector('#shelfgrid .slot.full'); if (!btn) return { nm, h, n, nobtn: true };
      const dogsIn = () => (JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []).filter(i => i && i.kind === 'dog').length, was = dogsIn();
      btn.click(); await new Promise(r => setTimeout(r, 120)); btn.click(); await new Promise(r => setTimeout(r, 300));
      const lines = JSON.parse(localStorage.getItem('bohemia.wear.v1') || '[]').filter(l => l.slot === 'belt');
      const door = !!(W.BohemiaCrewDoor && W.BohemiaCrewDoor.isOpen()); try { W.BohemiaCrewDoor.close(); } catch (e) {}
      try { loopClose(); } catch (e) {}
      return { nm, posts: h.posts, n, price: h.dogs[0] && h.dogs[0].price, bought: W.__DOG_BOUGHT || null, stash: dogsIn() - was, door, belt: lines.map(l => ({ main: l.main, id: l.item.id })) }; }, nm) : null;
    ok('B1 the map rolled the watch (' + Object.keys(all).filter(n => (all[n] || []).length).map(n => n + ' ' + all[n].join('+')).join(', ') + ') and the kennels (' + Object.keys(open).filter(n => open[n].indexOf('dogs') >= 0).join(', ') + '); THE KENNEL: ' + JSON.stringify(r),
       Object.keys(all).length === 13 && r && r.bought && !r.bought.stash && !!r.bought.man && r.stash === 0 && r.belt.length === 1 && !r.door);   /* RE-AIMED DOGS THREE 12/12 (rule 630): like any item, onto the ACCESSORY of the man the compare shows; no screen jumps open */
  } finally { await d.close(); }
  return errs;
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') {
    let errs = [];
    try { errs = errs.concat(await townPage()); } catch (e) { ok('the town screen ran', false, String(e.stack || e.message).slice(0, 300)); }
    try { errs = errs.concat(await demoPage()); } catch (e) { ok('the demo ran', false, String(e.stack || e.message).slice(0, 300)); }
    ok('B2 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  }
  console.log('\nTHE DOG FOR SALE: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
