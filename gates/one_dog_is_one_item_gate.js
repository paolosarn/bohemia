#!/usr/bin/env node
/* ============================================================================
   ONE DOG IS ONE ITEM (FIXES ELEVEN, 12/6/26; VAMILY rule 540, Paolo 12/6: 'a dog is just an item like any other item in the game,
   and then you can put it in your accessory. It's that fucking simple. How did I buy one dog and all 3 of my people have it?').
   Record: records/BOHEMIA_FIXES_ELEVEN_ONE_DOG_IS_ONE_ITEM_12_6_26.md. MEASURED: the saved files never held more than one dog; the
   crew screen named the accessory slot 'BELT (DOG)' on EVERY man's card, so one dog read as three. Battle Brothers names it ACCESSORY.
   PLAYED AS HE PLAYS (the alpha, a phone upright, a fresh company of three, the stranger's game):
     C1 THE BUY: the kennel, two taps, one dog: the crew screen the buy opens has it on exactly ONE man (the one the buy named), the
        stash none, the saved company and climb the same; every man's card calls the slot ACCESSORY and the word DOG is on no man's
        slots but his
     C2 MOVED: his slot tapped twice (off, to the stash), another man picked, one tap on the dog in the stash: the first has none, the
        second has it, the stash none; DONE: the saved company and climb say the same
     C3 THE CAMP FIRE: one dog by the fire, the second man's
     C4 A SAVE AND A LOAD: the game's own save, then the link opened again on the same phone (CONTINUE): the files say one dog, his;
        the map's CREW opens on the same: one man, the stash none
     C5 THE FIGHT (after the load): one man carries a dog in, his, and LET GO is his alone
     R  nothing of the dog, the town or the crew screen threw
   PLANTED (--plant): the crew screen served with its old slot name 'BELT (DOG)': C1 red.
   node gates/one_dog_is_one_item_gate.js [--plant]   (about 4 minutes)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const PLANT = process.argv.includes('--plant');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const legs = {}, errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; const id = name.split(' ')[0]; legs[id] = legs[id] === false ? false : !!good; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 700) + ']' : '')); }

/* the saved files: each man's accessory (the key is 'belt', hounds.json slot) in the hand-over and the climb, and the dogs in the stash */
const FILES = () => { const g = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const id = x => x ? (x.id || x) : null, co = g('bohemia.company.v1'), cl = g('bohemia.climb.v1'), bag = g('bohemia.bag.v1');
  return { company: (Array.isArray(co) ? co : []).filter(m => m && m.gear && id(m.gear.belt)).map(m => String(m.name).toUpperCase()),
    climb: Object.keys(cl && typeof cl === 'object' ? cl : {}).filter(n => cl[n] && !cl[n].dead && cl[n].gear && id(cl[n].gear.belt)).map(n => n.toUpperCase()),
    stash: (Array.isArray(bag) ? bag : []).filter(i => i && i.kind === 'dog').length }; };
const one = (list, who) => list.length === 1 && list[0] === String(who).toUpperCase();

async function rosterFrame(page) {
  for (let i = 0; i < 60; i++) { const f = page.frames().find(x => x.url().indexOf('BOHEMIA_ROSTER_SCREEN') >= 0);
    if (f && await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length)).catch(() => false)) return f; await sleep(500); }
  return null;
}
/* every man's card as he swipes through them: the slot's name, what is in it, and whether DOG is written on any of his slots */
async function cards(RF, page) {
  const n = await RF.evaluate(() => BohemiaRosterScreen.state.crew.length), out = [];
  for (let i = 0; i < n; i++) {
    await RF.evaluate((i) => BohemiaRosterScreen.choose(i), i); await sleep(250);
    /* UI TEN (rule 549): a man with a level waiting opens on STATS, his slots put away; the phone's INVENTORY tab (the two-hander
       gate's way: #bohphone .crewp .ctabs on the top page) takes his tap */
    for (let k = 0; k < 40 && await RF.evaluate(() => BohemiaRosterScreen.state.view !== 'bag').catch(() => false); k++) {
      const at = await page.evaluate(() => { const b = [...document.querySelectorAll('#bohphone .crewp .ctabs button')].find(x => /^INVENTORY\b/.test(x.textContent.trim())); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 0 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      if (at) { await page.touchscreen.tap(at.x, at.y); await sleep(500); } else await sleep(250);
    }
    for (let k = 0; k < 12 && !await RF.evaluate(() => !!document.querySelector('#card .gslot[data-slot="belt"]')); k++) await sleep(250);
    out.push(await RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], b = document.querySelector('#card .gslot[data-slot="belt"]');
      const slots = [].map.call(document.querySelectorAll('#card .gslot'), e => e.innerText).join(' ');
      return { name: String(m.name).toUpperCase(), dead: !!m.dead, dog: !!(m.gear && m.gear.belt && m.gear.belt.kind === 'dog'), label: b && b.querySelector('i') ? b.querySelector('i').textContent : null,
        slot: b ? b.innerText.replace(/\s+/g, ' ') : null, dogWord: /DOG/i.test(slots) }; }));
  }
  return out;
}
const stashDogs = (RF) => RF.evaluate(() => BohemiaRosterScreen.state.bag.filter(i => i && i.kind === 'dog').length);
async function closeCrew(page, RF) { try { await RF.tap('#done', { timeout: 5000 }); } catch (e) { try { await RF.click('#done', { timeout: 3000 }); } catch (e2) {} }
  for (let i = 0; i < 40; i++) { if (!page.frames().some(f => f.url().indexOf('BOHEMIA_ROSTER_SCREEN') >= 0)) break; await sleep(150); } await sleep(600); }
async function ready(fr) { for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!window.BohemiaMapCamp).catch(() => false)) return true; await sleep(500); } return false; }

(async () => {
  console.log('\nONE DOG IS ONE ITEM (rule 540): the alpha, a phone upright, a fresh company of three' + (PLANT ? ', WITH THE OLD SLOT NAME PLANTED' : ''));
  let serve;
  if (PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_ROSTER_SCREEN.html'), 'utf8'), pl = path.join(os.tmpdir(), 'one_dog_plant_roster.html');
    fs.writeFileSync(pl, src.replace("belt:'ACCESSORY'", "belt:'BELT (DOG)'")); serve = { '/slices/BOHEMIA_ROSTER_SCREEN.html': pl }; }
  const d = await D.open(Object.assign({ profile: 'phone_portrait', fog: true, engage: true, alpha: true }, serve ? { serve } : {}));
  const watchErrs = (pg) => pg.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/dog|ROSTER|SETTLEMENT|camp_look|crew_door|shop_wear/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });
  watchErrs(d.page);
  const fr = d.fr;
  if (!await ready(fr)) { ok('C1 the map came up', false); return done(d); }

  /* C1 THE BUY: the first kennel of the valley, two taps (rule 249: one lights it, the second buys) */
  const kennels = await fr.evaluate(() => { const A = townMixAll() || {}; return Object.keys(A).filter(n => A[n] && A[n].shops && A[n].shops.dogs); });
  const nm = kennels[0];
  await fr.evaluate((nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); }, nm);
  let SF = null;
  for (let i = 0; i < 160 && !SF; i++) { await sleep(250); SF = d.page.frames().find(f => f.url().indexOf('BOHEMIA_SETTLEMENT_SCREEN') >= 0) || null;
    if (SF && !await SF.evaluate((nm) => { try { const h = window.__THE_DOG_FOR_SALE && __THE_DOG_FOR_SALE(); return !!(h && h.place === nm && window.BohemiaSettlement); } catch (e) { return false; } }, nm).catch(() => false)) SF = null; }
  let buy = null;
  if (SF) {
    await SF.evaluate(() => { __THE_DOG_FOR_SALE({ cash: 600 }); BohemiaSettlement._sheet('dogs'); }); await sleep(900);
    /* his thumb's double tap where the button is, once the town's arrival card has gone from over it */
    for (let i = 0; i < 40; i++) { if (await SF.evaluate(() => { const b = document.querySelector('#kenneldogs .sb.buy'); if (!b) return false; const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!t && b.contains(t); })) break; await sleep(250); }
    /* a busy phone can land the second tap past the double tap's 450 ms: nothing bought, he taps twice again (at most three times) */
    for (let k = 1; k <= 3 && !buy; k++) {
      const h = await SF.$('#kenneldogs .sb.buy'), bx = h && await h.boundingBox();
      if (bx) { const x = bx.x + bx.width / 2, y = bx.y + bx.height / 2; await d.page.touchscreen.tap(x, y); await sleep(150); await d.page.touchscreen.tap(x, y); }
      await sleep(1500);
      buy = await SF.evaluate(() => { const b = window.__DOG_BOUGHT; return b ? { man: String(b.man || '').toUpperCase(), main: !!b.main, said: b.said, n: b.n } : null; });
      if (buy) buy.tries = k;
    }
  }
  /* RE-AIMED by FIXES TWELVE 12/7 (VAMILY rule 581): the buy puts the dog in the STASH and opens the inventory on it; ONE tap on it
     there puts it on the man the screen is showing (rule 519(b)), and he is the carrier from here */
  let RF = buy && !buy.man ? await rosterFrame(d.page) : null, s0 = -1, nobody = false, carrier = null;
  if (RF) {
    s0 = await stashDogs(RF); nobody = await RF.evaluate(() => BohemiaRosterScreen.state.crew.every(m => !(m.gear && m.gear.belt)));
    const ti = await RF.evaluate(() => BohemiaRosterScreen.state.bag.findIndex(it => it && it.kind === 'dog'));
    if (ti >= 0) { await RF.tap('#bag .slot[data-bag="' + ti + '"]'); await sleep(500); }
    carrier = await RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return m && m.gear && m.gear.belt ? String(m.name).toUpperCase() : null; });
  }
  const c1 = RF ? await cards(RF, d.page) : [], f1 = await fr.evaluate(FILES), s1 = RF ? await stashDogs(RF) : -1;
  const has1 = c1.filter(c => c.dog).map(c => c.name);
  ok('C1 THE BUY: one dog at ' + nm + ' (double taps ' + (buy && buy.tries) + ': ' + (buy && buy.said) + '): in the stash ' + s0 + ', on nobody ' + nobody + '; ONE tap: on the crew screen ' + JSON.stringify(has1) + ', the stash ' + s1 + ', the files ' + JSON.stringify(f1) + '; every card\'s slot ' + JSON.stringify(c1.map(c => c.label)) + ', DOG written on ' + JSON.stringify(c1.filter(c => c.dogWord).map(c => c.name)),
    !!buy && buy.n === 1 && s0 === 1 && nobody && !!carrier && one(has1, carrier) && s1 === 0 && one(f1.climb, carrier) && f1.stash === 0 && c1.length === 3 &&
    c1.every(c => c.label === 'ACCESSORY') && c1.every(c => c.dogWord === c.dog), JSON.stringify(c1));
  if (PLANT) {
    const caught = legs.C1 === false; if (caught) { fail--; pass++; }
    ok('PLANT the old slot name BELT (DOG) on every card turned C1 red', caught);
    return done(d);
  }

  /* C2 MOVED: off his slot by two taps, the next man picked (the line's tap), one tap on the dog in the stash */
  let c2 = [], f2 = null, s2off = -1, s2 = -1, other = null;
  if (RF) {
    const ci = await RF.evaluate((n) => BohemiaRosterScreen.state.crew.findIndex(m => String(m.name).toUpperCase() === n), carrier);
    await RF.evaluate((i) => BohemiaRosterScreen.choose(i), ci); await sleep(300);
    await RF.tap('#card .gslot[data-slot="belt"]'); await sleep(200); await RF.tap('#card .gslot[data-slot="belt"]'); await sleep(400);
    s2off = await stashDogs(RF);
    const oi = await RF.evaluate((n) => BohemiaRosterScreen.state.crew.findIndex(m => !m.dead && !m.main && String(m.name).toUpperCase() !== n), carrier);
    other = await RF.evaluate((i) => String(BohemiaRosterScreen.state.crew[i].name).toUpperCase(), oi);
    await RF.evaluate((i) => BohemiaRosterScreen.choose(i), oi); await sleep(300);
    const ti = await RF.evaluate(() => { const S = BohemiaRosterScreen.state, i = S.bag.findIndex(it => it && it.kind === 'dog'); const el = document.querySelector('#bag .slot[data-bag="' + i + '"]'); if (el) el.scrollIntoView({ block: 'center' }); return i; });
    if (ti >= 0) { await RF.tap('#bag .slot[data-bag="' + ti + '"]'); await sleep(500); }
    c2 = await cards(RF, d.page); s2 = await stashDogs(RF);
    await closeCrew(d.page, RF);
    f2 = await fr.evaluate(FILES);
  }
  const has2 = c2.filter(c => c.dog).map(c => c.name);
  ok('C2 MOVED: off ' + carrier + ' by two taps (the stash ' + s2off + '), one tap onto ' + other + ': on the crew screen ' + JSON.stringify(has2) + ', the stash ' + s2 + '; DONE, the files ' + JSON.stringify(f2),
    s2off === 1 && !!other && one(has2, other) && s2 === 0 && !!f2 && one(f2.company, other) && one(f2.climb, other) && f2.stash === 0 && c2.every(c => c.label === 'ACCESSORY' && c.dogWord === c.dog), JSON.stringify(c2));

  /* C3 THE CAMP FIRE: the camp off the town, made the way his HEAL makes it */
  /* (the ONE DOG gate's own way, gates/the_one_dog_gate.js camp(): the town closed, no hunt on, off its ground, MAKE CAMP) */
  await fr.evaluate(() => { try { if (CAMP.on) BohemiaMapCamp.break(); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} try { HUNT = null; } catch (e) {} }); await sleep(1500);
  await fr.evaluate(D.offTheTown); await sleep(500);
  const made = await fr.evaluate(() => { try { return BohemiaMapCamp.make(); } catch (e) { return 'threw ' + e.message; } });
  let campUp = false, campSt = null, skipped = false;
  for (let i = 0; i < 120 && !campUp; i++) { campSt = await fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, B = w && w.BohemiaCampBoard, C = w && w.BohemiaCampLook;
      let live = null, sv = null, ld = null; try { const M = window.top.BohemiaMotion; live = M && M.busy ? M.busy() : null; } catch (e) {} try { const v = w.BohemiaSettlement.campView(); sv = v ? String(v.boardKey || '').slice(0, 10) + (v.board ? '+b' : '-b') : null; const l = w.BohemiaSettlement.lead(); ld = l ? l.x : null; } catch (e) {} return { sv: sv, ld: ld, sheet: w && w.document.querySelector('#sheet.on, .sheet.on') ? 'open' : null, at: w ? w.location.href.split('/').pop() : null, st: B ? B.state().state : null, pitch: !!(C && C.state().pitch && C.state().pitch.on), on: typeof CAMP !== 'undefined' && !!CAMP.on, motionLive: live }; }).catch(e => ({ err: e.message }));
    campUp = !!(campSt && campSt.st === 'in' && !campSt.pitch);
    /* past 20 s still pitching: his tap skips it (the camp's own tap, BohemiaCampLook.tap); said in the leg, and the hang is CAMP's row */
    if (!campUp && i === 40 && campSt && campSt.st === 'in' && campSt.pitch) { skipped = await fr.evaluate(() => { try { return LOOP.frame.contentWindow.BohemiaCampLook.tap(); } catch (e) { return false; } }); }
    if (!campUp) await sleep(500); }
  /* the camp reads its dogs' data the first time it looks (hounds.json and the rig, slices/bohemia_camp_look.js dogData) and its
     dogs once a second: read when the data is in (state 2) and a second has passed */
  let c3 = null, dogState = null;
  for (let i = 0; i < 40; i++) { await sleep(1000);
    const r = await fr.evaluate(() => { try { const dn = LOOP.frame.contentWindow.BohemiaCampLook.dogNow(); return { st: dn.data, rows: (dn.rows || []).map(q => ({ id: q.id, owner: String(q.owner || '').toUpperCase() })) }; } catch (e) { return null; } });
    dogState = r && r.st; c3 = r && r.rows; if (r && r.st === 2 && i >= 2) break; }
  ok('C3 THE CAMP FIRE: camp made (' + made + (skipped ? ', ITS PITCH HUNG 20 S AND WAS TAPPED AWAY' : '') + ', ' + JSON.stringify(campSt) + ', the dogs\' data ' + dogState + '): one dog by the fire, ' + other + '\'s: ' + JSON.stringify(c3), campUp && Array.isArray(c3) && c3.length === 1 && c3[0].owner === other);
  await fr.evaluate(() => { try { if (CAMP.on) BohemiaMapCamp.break(); } catch (e) {} }); await sleep(1500);

  /* C4 A SAVE AND A LOAD: the game's own save, then the link opened again on the same phone, through CONTINUE */
  const saved = await fr.evaluate(() => { try { if (typeof saveNow === 'function') { saveNow('gate'); return true; } } catch (e) {} return false; });
  await sleep(1500);
  const e = await D.open({ again: d, alpha: true });
  watchErrs(e.page);
  const up2 = await ready(e.fr);
  const f4 = up2 ? await e.fr.evaluate(FILES) : null;
  if (up2) await e.fr.evaluate(() => { try { loopClose(); } catch (x) {} BohemiaMaterials.ten.crewDoor(); });
  const RF4 = up2 ? await rosterFrame(e.page) : null, c4 = RF4 ? await cards(RF4, e.page) : [], s4 = RF4 ? await stashDogs(RF4) : -1;
  if (RF4) await closeCrew(e.page, RF4);
  const has4 = c4.filter(c => c.dog).map(c => c.name);
  ok('C4 A SAVE AND A LOAD: saved by the game (' + saved + '), opened again (' + ((e.title && e.title.via) || 'no title') + '): the files ' + JSON.stringify(f4) + '; the map\'s CREW: ' + JSON.stringify(has4) + ', the stash ' + s4,
    saved && !!f4 && one(f4.company, other) && one(f4.climb, other) && f4.stash === 0 && one(has4, other) && s4 === 0 && c4.every(c => c.label === 'ACCESSORY' && c.dogWord === c.dog), JSON.stringify(c4));

  /* C5 THE FIGHT, after the load */
  const ff = up2 ? await D.roadFightOffTheTown(e) : null;
  const c5 = ff ? await ff.evaluate(() => FIGHT.S.units.filter(u => u.side === 'you' && !u.dog).map(u => ({ name: String(u.name).toUpperCase(), belt: u.belt ? u.belt.id : null, letgo: !!FIGHT.skillNums(u, 'unleash') }))) : null;
  ok('C5 THE FIGHT: one man carries a dog in, ' + other + ', and LET GO is his alone: ' + JSON.stringify(c5),
    Array.isArray(c5) && one(c5.filter(u => u.belt).map(u => u.name), other) && one(c5.filter(u => u.letgo).map(u => u.name), other));
  ok('R nothing of the dog, the town or the crew screen threw', errs.length === 0, errs.slice(0, 4).join(' | '));
  done(e);
})().catch(x => { console.log('  FAIL the gate crashed: ' + (x && x.message)); fail++; done(); });

function done(d) {
  console.log('\nONE DOG IS ONE ITEM: ' + pass + ' passed, ' + fail + ' failed');
  const out = () => process.exit(fail ? 1 : 0);
  if (d && d.close) d.close().then(out, out); else out();
}
