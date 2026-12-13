#!/usr/bin/env node
/* THE DOG BREAKS LOOSE (CAMP SIX 12/5, CAMP FIVE's NEXT (1); VAMILY rules 499(f)(h), 495). Battle Brothers, bb_all/1033_Hounds: 'If a
   brother is killed with the hound still equipped, the hound will be automatically unleashed on top of the dead brother.' Ours:
   slices/BOHEMIA_FIGHT.html dogLoose (from fall), records/target/bb/hounds.json loose (the sourced row), engine/bohemia_dog_belt.js
   home/after (a dog that lived with its man dead comes home to the stash), the shell's door (BOHEMIA_ALPHA_0_9.html, the demo cut).
   Legs (headless on the fight's own rules unless said):
   L1 THE RULE IS DATA: hounds.json loose has a value and Battle Brothers' own line as its source
   L2 HE FALLS, IT BREAKS LOOSE: a man of his struck down with the dog on his belt: the file's dog stands on HIS tile, on his side, never
      one of his men, it takes the very next turn, and the fight says it ('loose' on the dog's event); the same when he dies
   L3 IT FIGHTS: the loose dog bites on its turn when one of theirs is beside it
   L4 ONCE: a dog already let go never breaks loose a second time when its man falls; a man with no dog lets nothing loose; a dog's own
      fall and a man of theirs' fall let nothing loose
   L5 A MODDER'S NULL: hounds.json loose set to null keeps the old way (the dog goes down with him)
   L6 IT COMES HOME (node, the saved files): the dog lived and its man died: it leaves the dead man's belt in the climb and the shop's
      lines and waits in the stash as the item he wore it as; its man alive: it stays on his belt, nothing in the stash; the dog dead:
      off the belt, not in the stash; a full stash leaves it behind
   L7 THE DOOR: the shell (alpha) and the demo call BohemiaDogBelt.after with the camp's stash size
   P1 THE DOG'S LINE (the upright phone, the real pages): one tap on a dog in the stash on the crew screen says what it does, with the
      game's damage and hitpoints icons, never a +0 (CAMP FIVE's NEXT (2))
   --plant: hounds.json loose null in L2's engine: L2 red.
   Run: node gates/the_dog_breaks_loose_gate.js [--plant] [--no-page]   About 40 s */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const H = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/hounds.json'), 'utf8')), D0 = H.dogs.filter(d => d.id === 'guard_dog')[0];
const two = (ctx, seed, beltOn) => { ctx.setSeed(seed); ctx.FIGHT.setup({ auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, flat: true,
  company: [{ gear: { main: 'longsword' } }, { name: 'TOMAS', gear: Object.assign({ main: 'longsword' }, beltOn === false ? {} : { belt: 'guard_dog' }) }], cap: 2,
  band: ['brigand_thug', 'brigand_thug', 'brigand_thug'] });
  const S = ctx.FIGHT.S, t = S.units.filter(v => v.side === 'you' && !v.main)[0]; return { S, t }; };
const mk = (o) => { const c = engine(); if ((o && o.nul) || PLANT) c.DB.hounds.loose.value = null; if (o && o.die) c.DB.ours.struck_down_death_chance.value = 1; return c; };

console.log('THE DOG BREAKS LOOSE (CAMP SIX)');
/* L1 */
leg(!!(H.loose && H.loose.value && H.loose.value.acts_at_once && /automatically unleashed on top of the dead brother/.test(H.loose.source)),
  '*** L1 THE RULE IS DATA ***: hounds.json loose, Battle Brothers\' own line as its source', H.loose ? H.loose.source.slice(0, 60) : 'none');

/* L2 + L3 */
{ let ok2 = 0, ok3 = 0, n = 0, nb = 0; const why = [];
  for (const die of [false, true]) for (let sd = 1; sd <= 4; sd++) {
    const ctx = mk({ die }), F = ctx.FIGHT, { S, t } = two(ctx, sd); n++;
    const th = S.units.filter(v => v.side === 'them');
    th[0].x = t.x + 1; th[0].y = t.y; th[1].x = Math.min(S.w - 1, t.x + 1); th[1].y = Math.max(0, t.y - 1);   /* two of theirs beside his tile */
    const at = { x: t.x, y: t.y };
    F._t.fall(t, th[0]);
    const dog = S.units.filter(v => v.dog)[0], ev = S.log.filter(e => e.t === 'dog' && e.loose)[0];
    const right = !!dog && dog.x === at.x && dog.y === at.y && dog.side === 'you' && !F.fighter(dog) && dog.owner === t.id && dog.hpMax === D0.numbers.hp
      && dog.weapon.id === D0.bite && S.order[S.idx + 1] === dog.id && !!ev && ev.by === t.id && (die ? t.dead : (t.dead || t.down));
    if (right) ok2++; else why.push((die ? 'dies ' : 'down ') + sd + ': dog ' + (dog ? dog.x + ',' + dog.y : 'none') + ' at ' + at.x + ',' + at.y + ' ev ' + !!ev + ' next ' + S.order[S.idx + 1]);
    if (!dog || S.over) continue;
    /* L3: play on to the dog's turn: it bites one of theirs beside it */
    let g = 0, bit = false; while (!S.over && g++ < 40) { const c = F.current(); if (!c) break; F.aiStep(c); if (c === dog) { bit = S.log.some(e => e.t === 'attack' && e.id === dog.id); break; } }
    nb++; if (bit) ok3++;
  }
  leg(ok2 === n, '*** L2 HE FALLS, IT BREAKS LOOSE ***: struck down or dead with the dog on his belt, the file\'s dog on his tile, his side, the next turn, the fight says LOOSE', ok2 + ' of ' + n + (why.length ? '; ' + why.slice(0, 3).join('; ') : ''));
  leg(nb > 0 && ok3 >= Math.ceil(nb * 0.75), '*** L3 IT FIGHTS ***: on its turn the loose dog bites one of theirs beside it', ok3 + ' of ' + nb); }

/* L4 */
{ const ctx = mk(), F = ctx.FIGHT; let { S, t } = two(ctx, 5); const th = S.units.filter(v => v.side === 'them');
  const tiles = F.skillTargets(t, 'unleash'); F.useSkill(t, 'unleash', tiles[0]); const one = S.units.filter(v => v.dog).length;
  F._t.fall(t, th[0]); const after1 = S.units.filter(v => v.dog).length;
  const r2 = two(ctx, 6, false); F._t.fall(r2.t, th[0]); const none = r2.S.units.filter(v => v.dog).length;
  const r3 = two(ctx, 7); F._t.fall(r3.S.units.filter(v => v.side === 'them')[0], r3.t); const theirs = r3.S.units.filter(v => v.dog).length;
  leg(one === 1 && after1 === 1 && none === 0 && theirs === 0, '*** L4 ONCE ***: a dog let go never breaks loose again; no dog, nothing; a man of theirs falling lets nothing loose',
    'let go ' + one + ', after his fall ' + after1 + ', no belt ' + none + ', theirs ' + theirs); }

/* L5 */
{ const ctx = engine(); ctx.DB.hounds.loose.value = null; const F = ctx.FIGHT, { S, t } = two(ctx, 3); F._t.fall(t, S.units.filter(v => v.side === 'them')[0]);
  leg(!S.units.some(v => v.dog), '*** L5 A MODDER\'S NULL ***: loose null, the dog goes down with him (the old way)', S.units.filter(v => v.dog).length + ' dogs'); }

/* L6: the saved files, through a plain localStorage */
{ const store = {}; global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_dog_belt.js'))];
  const B = require(path.join(ROOT, 'engine/bohemia_dog_belt.js'));
  const item = { id: 'guard_dog', kind: 'dog', name: 'Guard Dog', icon: 'pack_icons/dog.png', price: 90, keep: true };
  const seed = () => { for (const k of Object.keys(store)) delete store[k];
    store['bohemia.climb.v1'] = JSON.stringify({ TOMAS: { gear: { belt: item, main: 'longsword' } }, ANH: { gear: { belt: item } } });
    store['bohemia.company.v1'] = JSON.stringify([{ name: 'TOMAS', gear: { belt: 'guard_dog' } }, { name: 'ANH', gear: { belt: 'guard_dog' } }]);
    store['bohemia.wear.v1'] = JSON.stringify([{ name: 'TOMAS', slot: 'belt', item }, { name: 'ANH', slot: 'belt', item }]);
    store['bohemia.bag.v1'] = JSON.stringify([{ id: 'rag', kind: 'body' }]); };
  const bag = () => JSON.parse(store['bohemia.bag.v1'] || '[]'), cl = () => JSON.parse(store['bohemia.climb.v1']), wr = () => JSON.parse(store['bohemia.wear.v1'] || '[]');
  seed(); const a = B.after([{ id: 'guard_dog', owner: 'TOMAS', dead: false }], [{ name: 'TOMAS', dead: true }, { name: 'ANH', dead: false }], 36);
  const homeOk = bag().length === 2 && bag()[1].id === 'guard_dog' && bag()[1].icon === item.icon && bag()[1].kind === 'dog' && !cl().TOMAS.gear.belt && cl().ANH.gear.belt
    && !wr().some(l => l.name === 'TOMAS') && wr().some(l => l.name === 'ANH') && a.home.home.length === 1;
  seed(); B.after([{ id: 'guard_dog', owner: 'ANH', dead: false }], [{ name: 'TOMAS', dead: false }, { name: 'ANH', dead: false }], 36);
  const staysOk = bag().length === 1 && !!cl().ANH.gear.belt;
  seed(); B.after([{ id: 'guard_dog', owner: 'TOMAS', dead: true }], [{ name: 'TOMAS', dead: true }], 36);
  const deadOk = bag().length === 1 && !cl().TOMAS.gear.belt;
  seed(); const f = B.after([{ id: 'guard_dog', owner: 'TOMAS', dead: false }], [{ name: 'TOMAS', dead: true }], 1);
  const fullOk = bag().length === 1 && f.home.left.length === 1 && !cl().TOMAS.gear.belt;
  leg(homeOk && staysOk && deadOk && fullOk, '*** L6 IT COMES HOME ***: its man dead, the dog leaves his belt and waits in the stash as he wore it; its man alive, it stays on his belt; the dog dead, gone; a full stash leaves it',
    'home ' + homeOk + ' stays ' + staysOk + ' dead ' + deadOk + ' full ' + fullOk); }

/* L7 */
{ const door = f => { const s = fs.readFileSync(path.join(ROOT, 'slices', f), 'utf8'); return /BohemiaDogBelt\.after\(d\.dogs, d\.crew, /.test(s) && /engine\/bohemia_dog_belt\.js/.test(s); };
  const fightOk = /dogLoose\(t\);/.test(fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'));
  leg(door('BOHEMIA_ALPHA_0_9.html') && door('BOHEMIA_DEMO.html') && fightOk, '*** L7 THE DOOR ***: the alpha and the demo hand the fight\'s dogs to BohemiaDogBelt.after; the fight\'s fall calls dogLoose'); }

/* P1 THE DOG'S LINE (the upright phone, the real pages): a dog bought at a watch's market waits in the stash; one tap on it on the crew
   screen says what it does (BITES n-m with the damage icon, its hitpoints with the hitpoints icon, whose BELT (DOG), LET GO in plain
   words; RE-AIMED by UI NINE 12/6, VAMILY rule 519(b): the one tap now puts it on the man shown and the slot is called BELT (DOG); RE-AIMED by FIXES ELEVEN 12/6, rule 540: ACCESSORY again, his word), never a +0 against a number a dog does not have. A picture (the proof shot's scratch file unless --shoot) */
async function page() {
  const http = require('http');
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml' };
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(b); }); }); s.listen(0, '127.0.0.1', () => r(s)); });
  const PORT = srv.address().port, { chromium } = require('playwright'), b = await chromium.launch(), errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear(); } } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.__THE_DOG_FOR_SALE, null, { timeout: 30000 });
    /* RE-AIMED by ECONOMY ELEVEN 12/6 (VAMILY rule 550): the dog is bought at THE KENNEL, the only door (it was the watch's, at the stall) */
    await p.evaluate(() => BohemiaSettlement.open({ place: { tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs'], shops: ['bar', 'dogs'], posts: [] }, traits: [], batteries: 300 }));
    for (let i = 0; i < 40 && !(await p.evaluate(() => { try { return !!(window.BohemiaDogStall && BohemiaDogStall.ready() && window.__THE_DOG_FOR_SALE().kennel); } catch (e) { return false; } })); i++) await p.waitForTimeout(200);
    await p.evaluate(() => { let h = window.__THE_DOG_FOR_SALE(), n = 0; while (!h.dogs.length && n < 30) { h = window.__THE_DOG_FOR_SALE({ day: (h.day | 0) + 3 }); n++; } window.__THE_DOG_FOR_SALE({ cash: 300, kennel: true }); });
    await p.waitForTimeout(400);
    await p.evaluate(() => { BohemiaSettlement._sheet('dogs'); document.querySelector('#shelfgrid .slot.full').scrollIntoView({ block: 'center' }); });   /* RE-AIMED DOGS THREE 12/12 (rule 630): the kennel is THE SHOP, its dog a tile on THEIR SHELF */
    await p.tap('#shelfgrid .slot.full'); await p.waitForTimeout(500); await p.evaluate(() => document.getElementById('buystash').scrollIntoView({ block: 'center' })); await p.tap('#buystash'); await p.waitForTimeout(600);   /* DOGS THREE (rule 630): one tap shows the compare, the shop's BUY takes it (a bare page with no crew: the stash) */
    /* RE-AIMED 12/7 BY FIXES THIRTEEN (VAMILY rule 581(b), BUILD 12/7i): the buy itself opens the inventory at once, over the town, so
       the dog is met on the screen the buy opened; CREW is pressed only when no screen opened (measured: the click waited 30 s under it) */
    await p.waitForTimeout(800);
    if (!await p.evaluate(() => !!document.getElementById('crewdoor'))) await p.click('#crew'); const R = async () => p.frames().find(f => /ROSTER_SCREEN/.test(f.url()));
    let RF = null; for (let i = 0; i < 80; i++) { RF = await R(); if (RF && await RF.evaluate(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) break; await p.waitForTimeout(250); }
    await p.waitForTimeout(600);
    /* RE-AIMED 12/6 BY UI TEN (VAMILY rule 549): the town's CREW opens STATS; the stash is INVENTORY, one tap on its tab, as he does */
    if (RF) { const vt = p.frameLocator('#crewdoor iframe').locator('#views button[data-view="bag"]'); if (await vt.isVisible().catch(() => false)) await vt.click(); else await RF.evaluate(() => document.querySelector('#views button[data-view="bag"]').click()); await p.waitForTimeout(400); }
    const tile = RF ? await RF.evaluate(() => { const s = BohemiaRosterScreen.state, i = s.bag.findIndex(it => it && it.kind === 'dog'); const el = document.querySelector('#bag .slot[data-bag="' + i + '"]'); if (el) el.scrollIntoView({ block: 'center' }); return i; }) : -1;
    if (tile >= 0) { await p.frameLocator('#crewdoor iframe').locator('#bag .slot[data-bag="' + tile + '"]').click(); await p.waitForTimeout(400); }
    const said = RF ? await RF.evaluate(() => { const el = document.getElementById('said'); const ic = el ? [].map.call(el.querySelectorAll('i.bst-dmgi, i.bst-hpi'), i => i.className + ':' + getComputedStyle(i).backgroundImage.slice(-14)) : [];
      const sl = document.querySelector('#card .gslot[data-slot="belt"] em.d');
      if (el) el.scrollIntoView({ block: 'center' }); return { text: el ? el.innerText.replace(/\s+/g, ' ').trim() : '', icons: ic, slotNumber: sl ? sl.textContent : null, wide: el ? el.scrollWidth > el.clientWidth + 2 : null }; }) : { text: '', icons: [] };
    await p.waitForTimeout(300);
    await p.screenshot({ path: require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js')).proofShot(path.join(ROOT, 'slices/vote/CAMP6_THE_DOG_LINE_12_5.png')) });
    const good = /GUARD DOG/.test(said.text) && /BITES \d+-\d+/.test(said.text) && /ACCESSORY/.test(said.text) && /LET GO: IT FIGHTS ON ITS OWN/.test(said.text) && !/\+0|-0\b/.test(said.text) && said.slotNumber === null && said.wide === false
      && said.icons.some(c => /bst-dmgi/.test(c) && /damage\.png/.test(c)) && said.icons.some(c => /bst-hpi/.test(c) && /hp\.png/.test(c));
    leg(good && !errs.length, '*** P1 THE DOG\'S LINE ***: one tap on the dog in the stash says what it does, with the damage and hitpoints icons, never a +0 on the line or its slot, nothing past the line\'s edge', JSON.stringify(said).slice(0, 220) + (errs.length ? ' errors: ' + errs.slice(0, 2).join(' | ') : ''));
  } finally { await b.close(); srv.close(); }
}
(async () => {
  if (!process.argv.includes('--no-page')) { try { await page(); } catch (e) { leg(false, '*** P1 THE DOG\'S LINE ***', 'threw: ' + e.message); } }
  console.log('\nTHE DOG BREAKS LOOSE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
