#!/usr/bin/env node
/* ============================================================================
   EVERY KENNEL SELLS A DOG (DOGS THREE, 12/12/26; VAMILY rule 630 as corrected, Paolo 12/12: 'Why can't they just work like items
   do?' and 'there are kennels in the city... I've seen like 5, 4, 3 kennels'). Record: records/BOHEMIA_DOGS_THREE_EVERY_KENNEL_SELLS_
   DOGS_12_12_26.md.
   REPRODUCED FIRST (a fresh demo at phone size): five kennels on the map; the three town kennels sold through their own list and two
   taps, the ANIMAL SHELTER sold no dog, THE DOGS' kennel answered nothing once he fell. NOW every kennel he can see sells dogs as items:
   the town kennel is the shop's own sheet (slices/BOHEMIA_SETTLEMENT_SCREEN.html shopSheet 'kennel'), the shelter's card and THE
   KENNEL's card carry a dog shelf (slices/bohemia_map_kennel.js).
   PLAYED AS HE PLAYS (the demo, a phone upright, a fresh company):
     K0 THE KENNELS ON THE MAP: every town whose roll has a kennel, and every place whose card is a kennel (the data's visit.kennel)
     K1 EVERY TOWN KENNEL SELLS A DOG: the town opened through the map's door, his finger on the kennel building: the sheet is THE
        SHOP (THEIR SHELF and YOUR BAG), a dog on the shelf with its picture and its price. One kennel with no dog is red.
     K2 THE SHOP'S DOUBLE TAP BUYS IT ONTO A MAN: the price taken once, the dog in the ACCESSORY of the man the compare showed,
        the shop's own line saying so
     K3 IT GOES TO THE STASH AND SELLS BACK LIKE AN ITEM: the next delivery, one tap and TO THE STASH: the dog in YOUR BAG; a double
        tap on it in the bag sells it: the batteries back, the bag one lighter, the dog on their shelf as his, sold
     K4 THE ANIMAL SHELTER SELLS HER DOGS: arriving, the keeper's card shows HER DOGS (one or two, a picture and a price each); a double
        tap buys one: the batteries taken once, one dog more in the stash, one less on her shelf
     K5 THE DOGS' KENNEL: while he stands it sells nothing and the map's door finds no kennel; he falls (the map's own fall,
        slices/bohemia_his_map.js fell): the door finds THE KENNEL, its card sells a dog
     R  nothing of the dog, the town, the card or the shop threw
   The fight half (a man carrying the dog, LET GO, it bites) is THE DOG FIGHTS LIKE BATTLE BROTHERS (gates/the_dog_fights_like_
   battle_brothers_gate.js), which buys its dog through this same shop (tools/bohemia_dog_glass.js twoTaps).
   PLANTED (--plant shelter | --plant town): the shelter's shelf dropped from its data, or the town kennel's roll emptied: K4 / K1 red.
   node gates/every_kennel_sells_a_dog_gate.js [--alpha] [--profile laptop] [--shots <dir>] [--plant shelter|town]   (about 4 minutes)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const G = require(path.join(ROOT, 'tools', 'bohemia_dog_glass.js'));
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const ALPHA = process.argv.includes('--alpha'), PROFILE = arg('--profile') || 'phone_portrait', SHOTS = arg('--shots'), PLANT = arg('--plant');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 700) + ']' : '')); }
async function shot(page, name) { if (!SHOTS) return; try { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, name + '.png') }); } catch (e) {} }
function plantServe() {
  if (!PLANT) return null;
  if (PLANT === 'shelter') { const f = path.join(ROOT, 'records', 'target', 'bb', 'real_places.json'), s = fs.readFileSync(f, 'utf8'), j = JSON.parse(s);
    (j.places || []).forEach(p => { if (p.visit && p.visit.kennel) delete p.visit.kennel; }); const pl = path.join(os.tmpdir(), 'kennel_plant_rp.json'); fs.writeFileSync(pl, JSON.stringify(j));
    return { '/records/target/bb/real_places.json': pl }; }
  if (PLANT === 'town') { const f = path.join(ROOT, 'slices', 'bohemia_dog_stall.js'), s = fs.readFileSync(f, 'utf8'), a = "function kennelStock(host) { return roll(host)";
    if (s.indexOf(a) < 0) return false; const pl = path.join(os.tmpdir(), 'kennel_plant_stall.js'); fs.writeFileSync(pl, s.replace(a, "function kennelStock(host) { return [] || roll(host)")); return { '/slices/bohemia_dog_stall.js': pl }; }
  return false;
}
async function openTown(d, nm) {
  await d.fr.evaluate((nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); }, nm);
  let SF = null;
  for (let i = 0; i < 160 && !SF; i++) { await sleep(250); SF = d.page.frames().find(f => f.url().indexOf('BOHEMIA_SETTLEMENT_SCREEN') >= 0) || null;
    if (SF && !await SF.evaluate((nm) => { try { const h = window.__THE_DOG_FOR_SALE && __THE_DOG_FOR_SALE(); return !!(h && h.place === nm && window.BohemiaSettlement); } catch (e) { return false; } }, nm).catch(() => false)) SF = null; }
  return SF;
}
/* his finger on the kennel building, where the town draws it */
async function fingerKennel(d, SF) {
  await SF.evaluate(() => { try { BohemiaSettlement._hide(); } catch (e) {} }); await sleep(2500);
  for (let k = 0; k < 3; k++) {   /* a town still settling under his finger: he taps again */
    const w = await SF.evaluate(() => BohemiaSettlement._where('dogs')); if (!w) return null; await sleep(400);
    const bb = await (await SF.frameElement()).boundingBox(); await G.press(d.page, PROFILE, bb.x + w.x, bb.y + w.y); await sleep(1500);
    if (await SF.evaluate(() => __THE_DOG_FOR_SALE({}).open === 'dogs')) break;
    await SF.evaluate(() => { try { BohemiaSettlement._hide(); } catch (e) {} }); await sleep(800);
  }
  return SF.evaluate(() => { if (__THE_DOG_FOR_SALE({}).open !== 'dogs') return { open: __THE_DOG_FOR_SALE({}).open, shop: false, dogs: [] }; const g = document.getElementById('shelfgrid'), bag = document.getElementById('baggrid');
    const dogs = g ? [...g.querySelectorAll('.slot.full')].filter(t => t.__it && t.__it.kind === 'dog').map(t => ({ id: t.__it.id, price: t.__it.price, pic: !!t.querySelector('img'), r: (r => r.width > 0 && r.height > 0)(t.getBoundingClientRect()) })) : [];
    return { open: BohemiaSettlement && __THE_DOG_FOR_SALE({}).open, shop: !!g && !!bag, dogs, who: ((document.querySelector('#sbody .who .nm') || {}).textContent || '') }; });
}
async function done(d) { if (d) try { await d.close(); } catch (e) {} ok('R nothing of the dog, the town, the card or the shop threw', errs.length === 0, errs.slice(0, 4).join(' | '));
  console.log('\nEVERY KENNEL SELLS A DOG: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }

(async () => {
  console.log('\nEVERY KENNEL SELLS A DOG (rule 630): the ' + (ALPHA ? 'alpha' : 'demo') + ', ' + PROFILE + ', a fresh company' + (PLANT ? ', PLANTED: ' + PLANT : ''));
  const serve = plantServe(); if (serve === false) { ok('PLANT found its line', false); return done(); }
  const d = await D.open(Object.assign({ profile: PROFILE, fog: true, engage: true, alpha: ALPHA }, serve ? { serve } : {}));
  d.page.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/dog|kennel|SETTLEMENT|place_visits|shop/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });
  if (!await G.ready(d.fr)) { ok('K0 the map came up', false); return done(d); }
  for (let i = 0; i < 40; i++) { if (await d.fr.evaluate(() => !!(window.BohemiaMapKennel && BohemiaMapKennel.ready() && window.BOH_REAL_PLACES && BOH_REAL_PLACES.loaded)).catch(() => false)) break; await sleep(500); }
  const K0 = await d.fr.evaluate(() => { const A = townMixAll() || {}; return { towns: Object.keys(A).filter(n => A[n] && A[n].shops && A[n].shops.dogs), places: (window.BohemiaMapKennel ? BohemiaMapKennel.status().kennels : []) }; });
  const shelterRow = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'target', 'bb', 'real_places.json'), 'utf8')).places.filter(p => p.visit && p.visit.kennel).map(p => p.id);
  ok('K0 THE KENNELS ON THE MAP: towns ' + JSON.stringify(K0.towns) + '; places ' + JSON.stringify(K0.places.map(k => [k.name, k.x, k.y])), K0.towns.length >= 1 && shelterRow.length >= 1);

  /* K1: every town kennel, his finger on its building */
  const sold = [];
  for (const nm of K0.towns) {
    const SF = await openTown(d, nm); if (!SF) { ok('K1 ' + nm + ': the town opened', false); continue; }
    const k = await fingerKennel(d, SF); await shot(d.page, 'k1_kennel_' + nm.replace(/\W+/g, '_'));
    sold.push({ nm, k });
    ok('K1 ' + nm.toUpperCase() + ' SELLS A DOG: ' + JSON.stringify(k), !!k && k.open === 'dogs' && k.shop && k.dogs.length >= 1 && k.dogs.every(x => x.pic && x.r && x.price > 0));
  }
  /* K2, K3 at the first town kennel */
  const first = K0.towns[0];
  if (first) {
    const SF = await openTown(d, first); await fingerKennel(d, SF);
    await SF.evaluate(() => __THE_DOG_FOR_SALE({ cash: 400 }));
    const b2 = await G.doubleTap(d, SF, PROFILE); await shot(d.page, 'k2_bought_onto_a_man');
    const w2 = await SF.evaluate(() => ({ wore: window.__WORE || null, bag: JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').filter(x => x && x.kind === 'dog').length }));
    ok('K2 THE DOUBLE TAP BUYS IT ONTO A MAN: paid ' + (b2.before.bats - b2.after.bats) + ' of ' + (b2.got && b2.got.price) + '; ' + JSON.stringify({ got: b2.got && { man: b2.got.man, said: b2.got.said }, wore: w2.wore && { man: w2.wore.man, slot: w2.wore.slot }, bag: w2.bag }),
      !!b2.got && b2.before.bats - b2.after.bats === b2.got.price && !!b2.got.man && !!w2.wore && w2.wore.slot === 'belt' && w2.wore.item === b2.got.id && /ACCESSORY/.test(b2.got.said || '') && w2.bag === 0);
    let day = (await SF.evaluate(() => __THE_DOG_FOR_SALE({}).day)) | 0, h = null;
    for (let i = 0; i < 12; i++) { day += 1; h = await SF.evaluate((dd) => __THE_DOG_FOR_SALE({ day: dd }), day); if (h.dogs.length) break; }
    const b3 = await G.twoTaps(d, SF, PROFILE);
    const in3 = await SF.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].filter(x => x.__it && x.__it.kind === 'dog'); return { n: t.length, bats: BohemiaSettlement._bats() }; });
    let s3 = null;
    if (in3.n) { await SF.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].filter(x => x.__it && x.__it.kind === 'dog')[0]; t.scrollIntoView({ block: 'center' }); }); await sleep(400);
      const hs = await SF.$$('#baggrid .slot.full'); let el = null; for (const x of hs) { if (await x.evaluate(t => !!(t.__it && t.__it.kind === 'dog'))) { el = x; break; } }
      const bx = el && await el.boundingBox();
      if (bx) { await G.press(d.page, PROFILE, bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(150); await G.press(d.page, PROFILE, bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(1500); }
      s3 = await SF.evaluate(() => ({ bats: BohemiaSettlement._bats(), bag: [...document.querySelectorAll('#baggrid .slot.full')].filter(x => x.__it && x.__it.kind === 'dog').length,
        shelfYours: [...document.querySelectorAll('#shelfgrid .slot.full.yours')].filter(x => x.__it && x.__it.kind === 'dog').length, said: (document.getElementById('shopstrip') || {}).innerText || '' })); }
    await shot(d.page, 'k3_sold_back');
    ok('K3 TO THE STASH AND SOLD BACK: bought ' + JSON.stringify(b3.got && { stash: b3.got.stash, price: b3.got.price }) + '; in the bag ' + JSON.stringify(in3) + '; sold ' + JSON.stringify(s3 && { bats: s3.bats, bag: s3.bag, shelfYours: s3.shelfYours }),
      !!b3.got && b3.got.stash && in3.n === 1 && !!s3 && s3.bats > in3.bats && s3.bag === 0 && s3.shelfYours === 1);
    await SF.evaluate(() => { try { BohemiaSettlement._hide(); } catch (e) {} });
  }
  /* K4 the shelter: arriving, the keeper's card, a double tap */
  await d.fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(1500);
  const sh = K0.places.filter(k => !k.boss)[0];
  if (!sh) ok('K4 THE ANIMAL SHELTER is a kennel on the map', false, 'no place card carries a kennel');
  else {
    const c4 = await d.fr.evaluate((k) => { window.__PLACE_VISITS_ON = true; BohemiaPlaceVisits.arrive({ name: k.name, x: k.x, y: k.y, real: k.id, role: 'place' }); const el = document.getElementById('placecard');
      return { card: !!el, dogs: el ? el.querySelectorAll('.pcdog').length : 0, pics: el ? [...el.querySelectorAll('.pcdog img')].length : 0, head: el ? ((el.querySelector('.pcdogs .u-label') || {}).textContent || '') : '', bats: loopBats(),
               bag: JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').filter(x => x && x.kind === 'dog').length }; }, sh);
    await sleep(900); await shot(d.page, 'k4_shelter_card');
    await d.fr.evaluate(() => { const x = document.querySelector('#placecard .pcdog'); if (x) x.scrollIntoView({ block: 'center' }); }); await sleep(300);
    const t = await d.fr.$('#placecard .pcdog'), tb = t && await t.boundingBox();
    if (tb) { await G.press(d.page, PROFILE, tb.x + tb.width / 2, tb.y + tb.height / 2); await sleep(150); await G.press(d.page, PROFILE, tb.x + tb.width / 2, tb.y + tb.height / 2); await sleep(1200); }
    const a4 = await d.fr.evaluate(() => ({ got: window.__MAP_DOG_BOUGHT || null, bats: loopBats(), bag: JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').filter(x => x && x.kind === 'dog').length,
      left: document.querySelectorAll('#placecard .pcdog').length }));
    await shot(d.page, 'k4_shelter_bought');
    ok('K4 THE ANIMAL SHELTER SELLS HER DOGS: ' + JSON.stringify(c4) + ' -> ' + JSON.stringify(a4),
      c4.card && c4.dogs >= 1 && c4.dogs <= 2 && c4.pics === c4.dogs && /HER DOGS/.test(c4.head) && !!a4.got && c4.bats - a4.bats === a4.got.price && a4.bag === c4.bag + 1 && a4.left === c4.dogs - 1);
    await d.fr.evaluate(() => { try { BohemiaPlaceVisits.close(false); } catch (e) {} });
  }
  /* K5 THE DOGS' kennel: his while he stands, a kennel once he falls (the map's own fall) */
  const k5 = await d.fr.evaluate(() => {
    const H = window.BohemiaHisMap, S = H && H.state && H.state(); if (!S) return { nomap: true };
    const b = ctBases(), t0 = b[Object.keys(b)[0]], x = (t0.x | 0) + 4, y = (t0.y | 0) + 4;
    const before = { door: !!BohemiaMapKennel.at(x, y, 0), open: BohemiaMapKennel.status().kennels.some(k => k.boss && k.open) };
    S.boss.found['THE DOGS'] = S.boss.found['THE DOGS'] || { x: x, y: y }; const f = S.boss.found['THE DOGS'];
    try { H.fell('THE DOGS'); } catch (e) { return { before, err: String(e && e.message || e) }; }
    const t = loopTownAt(f.x, f.y, 0); window.__PLACE_VISITS_ON = true;
    const shown = t ? BohemiaPlaceVisits.arrive(t) : null, el = document.getElementById('placecard');
    return { before, t: t && { name: t.name, role: t.role }, shown, dogs: el ? el.querySelectorAll('.pcdog').length : 0, head: el ? ((el.querySelector('.pcdogs .u-label') || {}).textContent || '') : '' };
  });
  await sleep(800); await shot(d.page, 'k5_the_dogs_kennel_after_he_fell');
  ok('K5 THE DOGS\' KENNEL: ' + JSON.stringify(k5), !!k5 && !k5.nomap && !k5.before.door && !k5.before.open && !!k5.t && k5.t.name === 'THE KENNEL' && k5.shown === 'card' && k5.dogs >= 1 && /HIS DOGS/.test(k5.head));
  return done(d);
})().catch(e => { ok('the walk crashed', false, e && e.stack); done(); });
