#!/usr/bin/env node
/* THE SHELF READS THE TOWN (ARMORY 4, 12/1/26; VAMILY rule 503, Paolo 12/1: 'Not all of them have armory. Not all of them have
   weapons. There's a mix. That's why you want to go explore.'; rule 499(h): Battle Brothers first; the coordinator's round: the shelf
   reads a town's own mix, the rare greatsword as prize gear, then gun variations).
   records/BOHEMIA_ARMORY_FOUR_THE_SHELF_READS_THE_TOWN_12_1_26.md.

   Holds:
     S1  engine/bohemia_shelf_odds.js trades(): a town's own shops from the map's roll (place.shops for place.mixFor); another town's
         message or none: null, every shelf (PLANTED: a message for another town reads null)
     S2  THE GREATSWORD ROLLS ITS OWN: weapons.json's greatsword carries 'shop' {at smith, rolls [60]}, armory.json shop_odds' and Battle
         Brothers' weaponsmith's R 60; dealt on the town screen's own seeded stream it comes 41 deliveries in 101 at a gun shop
         (PLANTED: a roll typed 30 reads off the yardstick)
     S3  the town screen loads the module, deals every shelf by its list (SO.shelf, ARMORY 7: the value band is gone), and its shelves ask trades()
     S4  THE TWO-HANDER SWINGS IT: our Two-Hander (Battle Brothers' Zweihander) carries the Greatsword as the Zweihander does; in the
         fight every one dealt holds it; it drops off him like any plain weapon (the prize won off the man who swings it)
     S5  GUN VARIATIONS: every pre-collapse gun the armory sells has a beat-up version
     on the demo (the stranger's game, fog on, every town of the valley walked into):
     P1  a town with no gun shop has no weapon on any shelf it opens; with no armour shop no armour; a camp's one stall holds only the
         half it rolled; a town with both keeps both
     P2  the greatsword is only ever on a shelf that sells weapons
     P3  nothing threw
   node gates/the_shelf_reads_the_town_gate.js [static] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, why) => { c ? pass++ : fail++; console.log('  ' + (c ? 'ok  ' : 'FAIL') + ' ' + n + (why && !c ? '  [' + why + ']' : '')); };
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const SO = require(path.join(ROOT, 'engine/bohemia_shelf_odds.js'));
const W = J('records/target/bb/weapons.json').rows, SPEC = J('records/target/bb/armory.json');
const SETTLE = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');

function statics() {
  /* S1 */
  const t1 = SO.trades({ name: 'Reds', shops: ['armourer', 'bar'], mixFor: 'Reds' }), t2 = SO.trades({ name: 'Reds', tier: 'town' }), t3 = SO.trades({ name: 'Reds', shops: ['smith'], mixFor: 'Blues' });
  ok('S1 trades(): the Reds rolled an armour shop and a bar: guns ' + (t1 && t1.guns) + ', armour ' + (t1 && t1.armour) + '; a place the map did not roll: ' + JSON.stringify(t2) + ' (every shelf)',
     !!t1 && t1.guns === false && t1.armour === true && t2 === null);
  ok('S1 PLANTED: a message rolled for another town reads null, never its shops', t3 === null);

  /* S2: the screen's own stream (its rng and seedOf, the same text) over the valley's names and 1,500 deliveries each */
  /* ARMORY 7 (12/6): the greatsword is one row of Battle Brothers' weaponsmith's list now, every row its own rolls per shop
     (weapons.json 'shop' {smith: [60], beside}); the list's own entry is the yardstick */
  const gs = W.find(r => r.id === 'greatsword'), odds = (((SPEC.shop_odds || {}).bb || {}).weaponsmith || []).filter(e => e.S === 'greatsword').map(e => e.R);
  const seedOf = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; };
  const sameRng = /function rng\(seed\)\{ var x = seed>>>0 \|\| 1; return function\(\)\{ x \^= x<<13; x \^= x>>>17; x \^= x<<5; return \(\(x>>>0\)%100000\)\/100000; \}; \}/.test(SETTLE)
    && /function seedOf\(str\)\{ var h = 2166136261; for\(var i=0;i<str\.length;i\+\+\)\{ h \^= str\.charCodeAt\(i\); h = Math\.imul\(h, 16777619\); \} return h>>>0; \}/.test(SETTLE);
  const NAMES = ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Trades', 'Volunteers'];
  const deal = rows => { let hit = 0, n = 0; for (const nm of NAMES) for (let per = 0; per < 1500; per++) { n++; const R1 = rng(seedOf(nm + ':stock:rare:smith' + (per ? ':' + per : '')));
    if (SO.rare(rows, 'smith', R1).some(r => r.id === 'greatsword')) hit++; } return hit / n; };
  const rate = deal(W), want = SO.chance([60]);
  ok('S2 THE GREATSWORD ROLLS ITS OWN: its row carries ' + JSON.stringify(gs && gs.shop) + ' (armory.json shop_odds, Battle Brothers\' weaponsmith\'s list: R ' + odds.join(', ') + '); on the screen\'s own stream its roll comes '
     + (100 * rate).toFixed(1) + ' deliveries in 100 (Battle Brothers 41 in 101 = ' + (100 * want).toFixed(1) + '), never at the armourer (the shelf then holds 26 of what came: THE GEAR WE HAND OUT)',
     !!gs && !!gs.shop && JSON.stringify(gs.shop.smith) === '[60]' && !gs.shop.armourer && JSON.stringify(odds) === '[60]' && sameRng
       && Math.abs(rate - want) < 0.015 && SO.rare(W, 'armourer', () => 0.99).length === 0, JSON.stringify({ rate, want, sameRng }));
  const planted = deal(W.map(r => r.id === 'greatsword' ? Object.assign({}, r, { shop: { smith: [30] } }) : r));
  ok('S2 PLANTED: a roll typed 30 deals it ' + (100 * planted).toFixed(1) + ' in 100 and reads off the yardstick', Math.abs(planted - want) >= 0.015);

  /* S3 */
  ok('S3 the town screen loads the shelf\'s odds, deals each shelf by its list (SO.shelf), its shelves ask trades() (no gun shop no gun shelf, no armour shop no armour shelf, a camp\'s stall its half)',
     /<script src="\.\.\/engine\/bohemia_shelf_odds\.js"><\/script>/.test(SETTLE) && /SO\.shelf\(/.test(SETTLE) && /SO\.trades\(S\.place\)/.test(SETTLE)
       && /smith: guns \? W\('smith', 'smith'\) : \[\], armourer: armour \? A\('armourer', 'armourer'\) : \[\]/.test(SETTLE) && /var arms = \(guns \? W\(\['arms', 'smith'\], 'arms'\) : \[\]\)\.concat\(armour \? A\(\['arms', 'armourer'\], 'arms'\) : \[\]\);/.test(SETTLE));

  /* S4 */
  const EN = J('records/target/bb/enemies.json'), zw = (EN.rows || EN).find(r => r.id === 'zweihander'), BE = J('records/target/bb/bohemia_enemies.json'), th = BE.rows.find(r => r.id === 'house_greatsword');
  let held = {}, n = 0, drops = 0;
  try {
    const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js')); const ctx = engine(), F = ctx.FIGHT;
    for (let sd = 1; sd <= 8; sd++) { ctx.setSeed(300 + sd);
      F.setup({ seed: 300 + sd, kind: 'strip', auto: true, formation: null, party: { faction: 'house', band: ['house_greatsword', 'house_shield', 'house_shield'], days: 30 } });
      F.S.units.filter(u => u.kind === 'house_greatsword').forEach(u => { n++; const id = (u.weapon || {}).id; held[id] = (held[id] || 0) + 1; }); }
    const SP = require(path.join(ROOT, 'engine/bohemia_spoils.js')), LOOT = J('records/target/bb/loot.json'), r = W.find(x => x.id === 'greatsword');
    let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return (s % 10000) / 10000; };
    for (let i = 0; i < 200; i++) if (SP.found({ bodies: [{ name: 'TWO-HANDER', kind: 'house_greatsword', dead: true, weapon: { id: r.id, cls: r.class, durability: r.durability, gun: false } }] }, LOOT, rnd).items.some(x => x.id === 'greatsword')) drops++;
  } catch (e) { held = { error: String(e.message || e).slice(0, 160) }; }
  ok('S4 THE TWO-HANDER SWINGS IT: Battle Brothers\' Zweihander carries ' + JSON.stringify(zw && zw.gear && zw.gear[0]) + ', ours ' + JSON.stringify(th && th.gear) + '; dealt ' + n + ' times in the fight he holds ' + JSON.stringify(held)
     + '; he falls and it is on the ground ' + drops + ' times in 200 (a plain weapon\'s roll)',
     !!zw && zw.gear[0] === 'Greatsword' && !!th && JSON.stringify(th.gear) === '["Greatsword"]' && n >= 8 && held.greatsword === n && drops >= 150);

  /* S5 */
  const guns = SPEC.weapons.filter(s => s.kind === 'pre-collapse' && !s.worn_of && !s.named && !s.named_of && /^(dagger|crossbow|firearm)$/.test((W.find(r => r.id === s.id) || {}).class || ''));
  const lone = guns.filter(s => !SPEC.weapons.some(x => x.worn_of === s.id));
  ok('S5 GUN VARIATIONS: every pre-collapse gun the armory sells has a beat-up version (' + guns.length + ' guns, ' + SPEC.weapons.filter(s => s.worn_of).length + ' beat-up)', guns.length >= 10 && !lone.length, 'one version only: ' + lone.map(s => s.id).join(', '));
}

async function pageRun() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ profile: 'phone_portrait', fog: true }); const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    const names = await fr.evaluate(() => Object.keys(townMixAll() || {}));
    const got = [];
    for (const nm of names) got.push(await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const bs = ctBases(), b = bs[nm];
      loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const Wn = LOOP.frame.contentWindow;
      for (let i = 0; i < 80; i++) { await new Promise(r => setTimeout(r, 250)); try { if (Wn.__TOWN_MIX_HERE && Wn.__TOWN_MIX_HERE.place === nm && Wn.BohemiaSettlement.state.stock) break; } catch (e) {} }
      await new Promise(r => setTimeout(r, 600));
      const S = Wn.BohemiaSettlement.state, st = S.stock || {}, opens = (Wn.__TOWN_MIX_HERE || {}).boxes || [], k = x => (st[x] || []).filter(i => !i.yours).map(i => i.kind);
      const shelves = ['arms', 'smith', 'armourer'].filter(x => opens.indexOf(x) >= 0);
      return { nm, tier: S.place.tier, shops: S.place.shops || [], shelves, kinds: shelves.reduce((o, x) => (o[x] = k(x), o), {}),
        rare: shelves.reduce((o, x) => o.concat((st[x] || []).filter(i => i.id === 'greatsword').map(() => x)), []) }; }, nm));
    const bad = [];
    got.forEach(g => { const guns = g.shops.indexOf('smith') >= 0, arm = g.shops.indexOf('armourer') >= 0;
      g.shelves.forEach(x => { const ks = g.kinds[x], w = ks.filter(q => q === 'weapon').length, a = ks.length - w;
        if (!guns && w) bad.push(g.nm + ' ' + x + ' sells ' + w + ' weapons with no gun shop');
        if (!arm && a) bad.push(g.nm + ' ' + x + ' sells ' + a + ' armour with no armour shop');
        if (guns && (x === 'smith' || x === 'arms') && !w) bad.push(g.nm + ' ' + x + ' has a gun shop and no weapon');
        if (arm && (x === 'armourer' || x === 'arms') && !a) bad.push(g.nm + ' ' + x + ' has an armour shop and no armour'); }); });
    const camps = got.filter(g => g.tier === 'camp' && g.shelves.indexOf('arms') >= 0);
    ok('P1 ' + got.length + ' towns walked into, each shelf holds only what the town rolled: ' + got.map(g => g.nm + ' ' + (g.shelves.map(x => x + '(' + g.kinds[x].filter(q => q === 'weapon').length + 'w ' + g.kinds[x].filter(q => q !== 'weapon').length + 'a)').join(' ') || 'no gear')).join(', ')
       + (camps.length ? '' : ' (no camp rolled a stall this game)'), got.length === 13 && !bad.length && got.some(g => g.shelves.length), bad.slice(0, 4).join('; '));
    const gsAt = got.filter(g => g.rare.length);
    ok('P2 the greatsword is only on a shelf that sells weapons: ' + (gsAt.map(g => g.nm + ' ' + g.rare.join('+')).join(', ') || 'on no shelf this delivery'),
       gsAt.every(g => g.shops.indexOf('smith') >= 0 && g.rare.every(x => x !== 'armourer')));
    ok('P3 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') { try { await pageRun(); } catch (e) { ok('the page ran', false, String(e.stack || e.message).slice(0, 300)); } }
  console.log('\nTHE SHELF READS THE TOWN: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
