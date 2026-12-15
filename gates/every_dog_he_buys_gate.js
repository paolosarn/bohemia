#!/usr/bin/env node
/* ============================================================================
   EVERY DOG HE BUYS (FIXES TWELVE, 12/7/26; VAMILY rule 581, Paolo 12/7: 'Bro I just bought 5 dogs, they go in the inventory slot like
   anything else, where tf are the dogs I bought'). Record: records/BOHEMIA_FIXES_TWELVE_EVERY_DOG_HE_BUYS_12_7_26.md.
   REPRODUCED FIRST on the demo, a crew of three, five dogs at a kennel: the buy put dogs one to three on the first man with an empty
   ACCESSORY, unasked, and four and five at the end of the stash. NOW a bought dog is one item in the stash, the inventory opens on it,
   and he puts each in the ACCESSORY of the man he picks (slices/bohemia_dog_stall.js buy).
   PLAYED AS HE PLAYS (the demo, a phone upright, a fresh company of three, the stranger's game; every count read off the GLASS: a dog
   is counted only where it is drawn and nothing covers it, the phone included):
     B1..B5 FIVE BUYS: the first kennel, a new delivery each time, two taps: the price taken once, the inventory opens at once on
        INVENTORY with k dogs in the stash, each seen on the glass, nobody given one, the line saying where they are
     I1 THE INVENTORY FROM THE MAP: the town closed, the map's CREW: five dogs on the inventory screen, each once
     P1 HE PUTS THEM ON: one tap on a dog in the stash with YOU, then DESI, then RAUL shown: each one's ACCESSORY says GUARD DOG on the
        glass, two in the stash, five in all, each once; DONE: the saved company holds three, the stash two
     S1 A SAVE AND A LOAD: the game's own save, the link opened again on the same phone (CONTINUE): the map's CREW, five dogs, each once,
        the same three men and two in the stash
     F1 A FULL STASH: a second phone, its stash full: the buy takes nothing and says so, the dog stays on the shelf
     F2 A BUSY STASH: the same phone, the stash at thirty pieces (a company after its fights): the dog bought is seen on the glass at once
     R  nothing of the dog, the town or the crew screen threw
   PLANTED (--plant vanish | --plant worn): the buy served with its stash push dropped (paid, gone), or putting it on YOU unasked:
   the B legs red.
   node gates/every_dog_he_buys_gate.js [--alpha] [--profile laptop] [--shots <dir>] [--plant vanish|worn]   (about 5 minutes)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const ALPHA = process.argv.includes('--alpha'), PROFILE = arg('--profile') || 'phone_portrait', SHOTS = arg('--shots'), PLANT = arg('--plant');
const N = +(arg('--n') || 5) || 5;   /* --n: fewer buys, for a quick look */
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const legs = {}, errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; const id = name.split(' ')[0]; legs[id] = legs[id] === false ? false : !!good; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
async function shot(page, name) { if (!SHOTS) return; try { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, name + '.png') }); } catch (e) {} }

/* the glass, the saved files, the kennel's two taps: one reader for every dog gate (tools/bohemia_dog_glass.js, FIXES THIRTEEN 12/7:
   moved out of here so gates/every_dog_in_an_old_save_gate.js reads the screen the same way) */
const G = require(path.join(ROOT, 'tools', 'bohemia_dog_glass.js'));
const FILES = G.FILES, rosterFrame = G.rosterFrame, rosterFrames = G.rosterFrames, ready = G.ready, openKennel = G.openKennel, brief = G.brief;
const inventory = (page, RF, men) => G.inventory(page, RF, men, PROFILE), closeCrew = (page, RF) => G.closeCrew(page, RF, PROFILE), twoTaps = (d, SF) => G.twoTaps(d, SF, PROFILE);

(async () => {
  console.log('\nEVERY DOG HE BUYS (rule 581): the ' + (ALPHA ? 'alpha' : 'demo') + ', ' + PROFILE + ', a fresh company of three, five dogs' + (PLANT ? ', PLANTED: ' + PLANT : ''));
  let serve;
  if (PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_dog_stall.js'), 'utf8'), pl = path.join(os.tmpdir(), 'every_dog_plant_' + PLANT + '.js');
    const put = PLANT === 'worn' ? "(function(){ var c = null; try { c = JSON.parse(localStorage.getItem('bohemia.company.v1') || 'null'); } catch (e) {} if (Array.isArray(c) && c[0]) { c[0].gear = c[0].gear || {}; c[0].gear.belt = item.id; localStorage.setItem('bohemia.company.v1', JSON.stringify(c)); } else HOST.stash(item); })();" : '';
    if (src.indexOf('HOST.stash(item);') < 0) { console.log('  FAIL the plant found no stash push to replace'); fail++; return done(); }
    fs.writeFileSync(pl, src.replace('HOST.stash(item);', put)); serve = { '/slices/bohemia_dog_stall.js': pl }; }
  const d = await D.open(Object.assign({ profile: PROFILE, fog: true, engage: true, alpha: ALPHA }, serve ? { serve } : {}));
  const watchErrs = (pg) => pg.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/dog|ROSTER|SETTLEMENT|crew_door|shop_wear/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });
  watchErrs(d.page);
  if (!await ready(d.fr)) { ok('B1 the map came up', false); return done(d); }
  const { nm, SF } = await openKennel(d);
  if (!SF) { ok('B1 a kennel opened (' + nm + ')', false); return done(d); }
  await SF.evaluate(() => __THE_DOG_FOR_SALE({ cash: 3000 }));
  let day = (await SF.evaluate(() => __THE_DOG_FOR_SALE({}).day)) | 0;

  /* B1..B5: five buys, a new delivery each (a kennel breeds one a delivery, Battle Brothers' kennel row) */
  for (let k = 1; k <= N; k++) {
    if (k > 1) { day += 7; await SF.evaluate((dd) => __THE_DOG_FOR_SALE({ day: dd }), day); }
    const b = await twoTaps(d, SF);
    /* RE-AIMED by DOGS THREE 12/12 (VAMILY rule 630): the kennel is THE SHOP; a dog bought TO THE STASH is seen at once in YOUR BAG on the
       same sheet, like any item (no crew screen jumps open; the crew screen is the I1/P1 legs below, his own door) */
    const v = b.got ? await SF.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].filter(x => x.__it && x.__it.kind === 'dog');
      const seen = t.filter(x => { x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && x.contains(e); }).length;
      return { inBag: t.length, seen, said: (document.getElementById('shopstrip') || {}).innerText || '' }; }) : null;
    if (k === 1 || k === N) await shot(d.page, 'b' + k + '_in_the_bag_at_once');
    const paid = b.before.bats - b.after.bats;
    ok('B' + k + ' BUY ' + k + ' at ' + nm + ' (one tap and TO THE STASH x' + b.tries + '): paid ' + paid + ' of ' + (b.got && b.got.price) + ', the shelf ' + b.before.shelf + ' -> ' + b.after.shelf + '; in YOUR BAG at once ' + JSON.stringify(v && { inBag: v.inBag, seen: v.seen }),
      !!b.got && b.got.n === k && paid === b.got.price && b.got.stash && !b.got.man && b.after.shelf === b.before.shelf - 1 && !!v && v.inBag === k && v.seen === k && /stash/i.test(v.said));
    if (PLANT && legs['B' + k] === false) break;
  }
  if (PLANT) {
    const caught = Object.keys(legs).some(k => legs[k] === false); if (caught) { fail = 0; pass++; console.log('  ok   PLANT (' + PLANT + ') turned a B leg red'); } else ok('PLANT (' + PLANT + ') turned a B leg red', false);
    return done(d);
  }

  /* I1 THE INVENTORY FROM THE MAP: the town closed, the map's CREW (the I key's and the phone's door, BohemiaMaterials.ten.crewDoor) */
  await d.fr.evaluate(() => { try { loopClose(); } catch (x) {} }); await sleep(1500);
  await d.fr.evaluate(() => { BohemiaMaterials.ten.crewDoor('bag'); });
  let RF = await rosterFrame(d.page, 30000), i1 = RF ? await inventory(d.page, RF, true) : null;
  await shot(d.page, 'i1_the_inventory_from_the_map');
  ok('I1 THE INVENTORY FROM THE MAP (the crew screens the page holds: ' + JSON.stringify(await rosterFrames(d.page)) + '): ' + JSON.stringify(brief(i1)), !!i1 && i1.total === N && i1.seenStash === N && i1.stashState === N && i1.onMen.length === 0);

  /* P1 HE PUTS THEM ON: YOU, DESI, RAUL in turn, one tap each on a dog in the stash (rule 519(b)) */
  let p1 = null, f1 = null, put = [];
  if (RF) {
    const n = await RF.evaluate(() => BohemiaRosterScreen.state.crew.length);
    for (let i = 0; i < Math.min(3, n); i++) {
      await RF.evaluate((i) => BohemiaRosterScreen.choose(i), i); await sleep(300);
      const ti = await RF.evaluate(() => { const S = BohemiaRosterScreen.state, i = S.bag.findIndex(it => it && it.kind === 'dog'); const el = document.querySelector('#bag .slot[data-bag="' + i + '"]'); return el ? i : -1; });
      const el = ti >= 0 ? await RF.$('#bag .slot[data-bag="' + ti + '"]') : null, bx = el && await el.boundingBox();
      if (bx) { if (PROFILE === 'laptop' || PROFILE === 'computer') await d.page.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2); else await d.page.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); }
      await sleep(600);
      put.push(await RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return String(m.name).toUpperCase() + ':' + (m.gear && m.gear.belt ? m.gear.belt.id : '-'); }));
    }
    p1 = await inventory(d.page, RF, true);
    await shot(d.page, 'p1_three_on_two_in_the_stash');
    await closeCrew(d.page, RF);
    f1 = await d.fr.evaluate(FILES);
  }
  ok('P1 HE PUTS THEM ON: one tap each ' + JSON.stringify(put) + ': ' + JSON.stringify(brief(p1)) + '; DONE, the files ' + JSON.stringify(f1),
    !!p1 && p1.total === N && p1.onMen.length === 3 && p1.seenStash === N - 3 && p1.stashState === N - 3 && !!f1 && f1.company.length === 3 && f1.stash === N - 3);

  /* S1 A SAVE AND A LOAD: the game's own save, then the link opened again on the same phone, through CONTINUE */
  const saved = await d.fr.evaluate(() => { try { if (typeof saveNow === 'function') { saveNow('gate'); return true; } } catch (e) {} return false; });
  await sleep(1500);
  const e = await D.open({ again: d, alpha: ALPHA, profile: PROFILE });   /* the same phone or laptop: its own touch or mouse */
  watchErrs(e.page);
  const up2 = await ready(e.fr);
  const f4 = up2 ? await e.fr.evaluate(FILES) : null;
  if (up2) await e.fr.evaluate(() => { try { loopClose(); } catch (x) {} BohemiaMaterials.ten.crewDoor('bag'); });
  const RF4 = up2 ? await rosterFrame(e.page, 30000) : null, s1 = RF4 ? await inventory(e.page, RF4, true) : null;
  if (RF4) { await RF4.evaluate(() => BohemiaRosterScreen.choose(0)); await sleep(400); await shot(e.page, 's1_after_the_load'); await closeCrew(e.page, RF4); }
  ok('S1 A SAVE AND A LOAD: saved (' + saved + '), opened again (' + ((e.title && e.title.via) || 'no title') + '): the files ' + JSON.stringify(f4) + '; the map\'s CREW ' + JSON.stringify(brief(s1)),
    saved && !!f4 && f4.company.length === 3 && f4.stash === N - 3 && !!s1 && s1.total === N && s1.onMen.length === 3 && s1.seenStash === N - 3 && JSON.stringify(s1.onMen.slice().sort()) === JSON.stringify(f1 && f1.company));
  await e.close();

  /* F1 and F2, a second phone: its stash full, then busy (the stash is the crew screen's own key, written before the town opens) */
  const g = await D.open({ profile: PROFILE, fog: true, engage: true, alpha: ALPHA });
  watchErrs(g.page);
  let f1r = null, f2r = null;
  if (await ready(g.fr)) {
    const fill = async (n) => g.fr.evaluate((n) => { const P = ['a crowbar', 'a machete', 'a hard hat', 'a work vest']; const out = [];
      for (let i = 0; i < n; i++) out.push({ id: 'gate_piece_' + i, kind: 'trade', trade: true, name: P[i % P.length] + ' ' + i, price: 1, keep: true });
      localStorage.setItem('bohemia.bag.v1', JSON.stringify(out)); }, n);
    const slots = await g.fr.evaluate(() => { try { return window.BohemiaCamp ? BohemiaCamp.stashSlots() : 99; } catch (e) { return 99; } });
    await fill(slots);
    const k1 = await openKennel(g);
    if (k1.SF) {
      await k1.SF.evaluate(() => __THE_DOG_FOR_SALE({ cash: 3000 }));
      const b = await twoTaps(g, k1.SF), RFx = await rosterFrame(g.page, 3000);
      f1r = { slots, paid: b.before.bats - b.after.bats, shelf: b.before.shelf + ' -> ' + b.after.shelf, bought: !!b.got, said: b.after.said || await k1.SF.evaluate(() => (document.getElementById('shopstrip') || {}).innerText || ''), opened: !!RFx };   /* RE-AIMED DOGS THREE (rule 630): the shop's own buttons say the stash is full */
      ok('F1 A FULL STASH (' + slots + ' of ' + slots + '): ' + JSON.stringify(f1r), !b.got && f1r.paid === 0 && b.after.shelf === b.before.shelf && /stash is full/i.test(f1r.said || ''));
      if (RFx) await closeCrew(g.page, RFx);
      await g.fr.evaluate(() => { try { loopClose(); } catch (x) {} }); await sleep(1200);
      await fill(30);
      const k2 = await openKennel(g);
      if (k2.SF) { await k2.SF.evaluate(() => __THE_DOG_FOR_SALE({ cash: 3000 }));
        const b2 = await twoTaps(g, k2.SF);   /* RE-AIMED DOGS THREE 12/12 (rule 630): the dog in YOUR BAG on the shop's sheet, seen at once */
        if (b2.got) { f2r = await k2.SF.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].filter(x => x.__it && x.__it.kind === 'dog'); const seen = t.filter(x => { x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && x.contains(e); }).length; return { stashState: t.length, seenStash: seen, stash: [] }; }); await shot(g.page, 'f2_a_busy_stash'); }
        ok('F2 A BUSY STASH (30 pieces): the dog bought, in YOUR BAG at once: ' + JSON.stringify(f2r), !!b2.got && !!f2r && f2r.stashState === 1 && f2r.seenStash === 1, JSON.stringify(f2r && f2r.stash));
      } else ok('F2 the kennel opened again', false);
    } else ok('F1 a kennel opened on the second phone', false);
  } else ok('F1 the second phone came up', false);
  ok('R nothing of the dog, the town or the crew screen threw', errs.length === 0, errs.slice(0, 4).join(' | '));
  done(g, [d]);
})().catch(x => { console.log('  FAIL the gate crashed: ' + (x && x.stack)); fail++; done(); });

function done(d, more) {
  console.log('\nEVERY DOG HE BUYS: ' + pass + ' passed, ' + fail + ' failed');
  const out = () => process.exit(fail ? 1 : 0);
  const all = [d].concat(more || []).filter(x => x && x.close);
  Promise.all(all.map(x => x.close().catch(() => {}))).then(out, out);
}
