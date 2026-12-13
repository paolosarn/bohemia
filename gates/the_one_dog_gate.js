/* ONE DOG (CAMP SEVEN, 12/6/26; VAMILY rule 519, the dog's camp side: UI NINE made the buy say who got the dog and the belt slot show it,
   BUILD 12/6j; the coordinator: 'make sure the dog at the fire and on the belt are one dog'). Battle Brothers: a hound rides in a
   brother's accessory slot, one a man; a killed hound is gone; ours keeps the dog whose man fell (CAMP SIX, it waits in the stash).
   RE-AIMED by FIXES TWELVE 12/7 (VAMILY rule 581): the buy puts the dog in the stash; his one tap in the inventory it opens puts it on
   the man shown (O1's buy is that man's dog).
   MEASURED BEFORE (main 1e7622a59, the demo): the buy at the Cartel's watch put the Guard Dog on YOU's belt and the crew screen said
   BELT (DOG) on him; at the camp the fire drew it, but only ever the FIRST belt's dog, on the side of the fire farthest from every man,
   and a dog that came home to the stash vanished from the camp.
   ON THE DEMO (a phone upright, the stranger's game), the camp off a town each time, as he makes it:
     (RE-AIMED by ECONOMY ELEVEN 12/6, VAMILY rule 550: the buy is at the first town's KENNEL, the only door; the Cartel's watch sells no dog)
     O1 THE BUY IS THE FIRE'S DOG: the kennel, two taps: the buy names the man; DONE on the crew screen; MAKE CAMP: one dog lies
        by the fire, the same dog (its id) the save carries on that man's belt, lying BESIDE HIM (within one man's height of his place,
        no man's foot within half a man's height), facing the fire
     O2 TWO BELTS, TWO DOGS: a second Guard Dog on DESI's belt (the save the crew screen writes): two dogs at the fire, each beside its
        own man (nearer him than the other man)
     O3 A DOG KILLED IS OFF THE BELT AND OFF THE FIRE: the fight's own door (BohemiaDogBelt.after, DESI's dog dead): one dog, YOU's
     O4 ITS MAN FELL, IT WAITS IN THE STASH AND LIES BY THE FIRE ALONE: a dog on DESI's belt, DESI killed (the same door): it is in the
        stash with his name ('was'), and at the fire it lies by nobody, beside YOU's dog
     O5 THE END SCREEN SAYS IT (CAMP SIX's NEXT (2), the 9/20 law): the fight's end screen with DESI dead and his dog home (the shell's
        fight.dogsHome): his best man still standing says 'Desi's dog came back without him...' under the men, with his own face; a full
        stash: 'Desi's dog won't leave him...'
     R  nothing of the camp threw
   PLANTED (--plant): window.__CAMP_NO_DOG (no dog drawn): O1 red.
   node gates/the_one_dog_gate.js [--plant]   (about 3 minutes) */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PLANT = process.argv.includes('--plant');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const legs = {}, errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; const id = name.split(' ')[0]; legs[id] = legs[id] === false ? false : !!good; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }

let d = null;
/* the camp off a town, made the way his HEAL makes it, read when its set-up has played and the dogs have been read (once a second) */
async function camp() {
  const fr = d.fr;
  await fr.evaluate(() => { try { if (CAMP.on) BohemiaMapCamp.break(); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} try { HUNT = null; } catch (e) {} }); await sleep(1500);
  await fr.evaluate(D.offTheTown); await sleep(500);
  await fr.evaluate(() => BohemiaMapCamp.make());
  for (let i = 0; i < 120; i++) { const up = await fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, B = w && w.BohemiaCampBoard, C = w && w.BohemiaCampLook; return !!(B && C && B.state().state === 'in' && !(C.state().pitch && C.state().pitch.on)); }); if (up) break; await sleep(500); }
  await sleep(3000);
  return fr.evaluate(() => { const w = LOOP.frame.contentWindow, C = w.BohemiaCampLook, st = C.state(), dn = C.dogNow();
    return { rows: dn.rows, all: (dn.all || []).filter(Boolean).map(q => ({ id: q.id, owner: q.owner, by: q.by, was: q.was, sx: q.sx, sy: q.sy, manH: q.manH, mirror: q.mirror })), fire: st.fire,
      spots: (st.spots || []).map(q => ({ name: q.name, x: q.x, y: q.y, act: q.act })), men: (st.drawnPos || []).filter(m => m.x != null).map(m => ({ x: m.x, y: m.y, name: m.name })),
      belts: (JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []).map(m => ({ name: m.name, main: !!m.main, belt: m.gear ? (m.gear.belt && (m.gear.belt.id || m.gear.belt)) || null : null })),
      stash: (JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []).filter(i => i && i.kind === 'dog').map(i => ({ id: i.id, was: i.was || null })) }; });
}
const spotOf = (r, name) => r.spots.find(q => String(q.name).toUpperCase() === String(name).toUpperCase()) || null;
const besideHim = (r, dog) => { const sp = spotOf(r, dog.owner), ph = dog.manH || 100; return !!sp && Math.hypot(dog.sx - sp.x, dog.sy - sp.y) <= ph; };
const offFeet = (r, dog) => { const ph = dog.manH || 100; return r.men.every(m => Math.hypot(m.x - dog.sx, m.y - dog.sy) > 0.5 * ph); };
const faces = (r, dog) => r.fire ? (dog.mirror ? dog.sx < r.fire.x : dog.sx >= r.fire.x - 1) : false;

async function buyAtTheWatch() {
  const fr = d.fr;
  /* RE-AIMED by ECONOMY ELEVEN 12/6 (VAMILY rule 550): the dog is bought at THE KENNEL, the only door (it was the watch's, at the stall) */
  const all = await fr.evaluate(() => { const A = townMixAll() || {}, o = {}; for (const n in A) o[n] = A[n].open || []; return o; });
  const nm = Object.keys(all).find(n => (all[n] || []).indexOf('dogs') >= 0);
  if (!nm) return { none: true };
  const r = await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); let W = null, h = null;
    for (let i = 0; i < 160; i++) { await new Promise(r => setTimeout(r, 250)); W = LOOP.frame.contentWindow; try { h = W.__THE_DOG_FOR_SALE && W.__THE_DOG_FOR_SALE(); } catch (e) {} if (h && h.place === nm && h.kennel && W.BohemiaDogStall.ready()) break; }
    if (!h || !h.kennel) return { nm, nokennel: true };
    let n = 0; while (!h.dogs.length && n < 20) { h = W.__THE_DOG_FOR_SALE({ day: (h.day | 0) + 3 }); n++; }
    h = W.__THE_DOG_FOR_SALE({ cash: 300, kennel: true }); await new Promise(r => setTimeout(r, 300));
    /* RE-AIMED by DOGS THREE 12/12 (VAMILY rule 630): the kennel is THE SHOP; the dog is a tile on THEIR SHELF and the shop's double tap
       buys it onto the ACCESSORY of the man the compare shows */
    W.BohemiaSettlement._sheet('dogs'); await new Promise(r => setTimeout(r, 400));
    const btn = W.document.querySelector('#shelfgrid .slot.full'); if (!btn) return { nm, nobtn: true };
    /* FIXES TWELVE 12/7: a busy box can land the second click past the double tap's 450 ms (measured: three browsers at once, nothing
       bought); he taps twice again, three times at most, as the other dog gates do */
    for (let t = 0; t < 3 && !W.__DOG_BOUGHT; t++) { const bt = t ? W.document.querySelector('#shelfgrid .slot.full') : btn; if (!bt) break;
      bt.click(); await new Promise(r => setTimeout(r, 120)); bt.click(); await new Promise(r => setTimeout(r, 800)); }
    const bb = W.__DOG_BOUGHT; if (bb && bb.man) { try { W.BohemiaCrewDoor.open({ select: bb.man, slot: 'belt' }); } catch (e) {} }   /* DOGS THREE (rule 630): the buy put it on a man; he opens his crew to see it (the door the phone's CREW opens) */
    return { nm, man: bb && bb.man, main: !!(bb && bb.main), said: bb && bb.said, kennelSaid: W.__THE_DOG_FOR_SALE().said, id: h.dogs[0] && h.dogs[0].id }; }, nm);
  await sleep(800);
  /* RE-AIMED by FIXES TWELVE 12/7 (VAMILY rule 581, Paolo 12/7: 'they go in the inventory slot like anything else'): the buy puts the dog
     in the STASH and opens the inventory on it; his ONE tap on it there puts it in the ACCESSORY of the man shown (rule 519(b)), and the
     phone's DONE keeps the company. That man is the buy's man from here */
  let RF = null; for (let i = 0; i < 40 && !RF; i++) { RF = d.page.frames().find(f => /ROSTER_SCREEN/.test(f.url())) || null;
    if (RF && !await RF.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length)).catch(() => false)) RF = null; if (!RF) await sleep(250); }
  if (RF && r) {
    const ti = r.man ? -1 : await RF.evaluate(() => BohemiaRosterScreen.state.bag.findIndex(it => it && it.kind === 'dog'));
    if (ti >= 0) { await RF.tap('#bag .slot[data-bag="' + ti + '"]'); await sleep(500); }
    const w = await RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return m && m.gear && m.gear.belt ? { man: m.name, main: !!m.main } : null; });
    if (w) { r.man = w.man; r.main = w.main; r.tapped = true; }
    const at = await d.page.evaluate(() => { const b = document.querySelector('#bohphone .crewp .cdone'); if (!b) return null; const q = b.getBoundingClientRect(); return q.width > 0 ? { x: q.x + q.width / 2, y: q.y + q.height / 2 } : null; }).catch(() => null);
    if (at) await d.page.touchscreen.tap(at.x, at.y); else { try { await RF.click('#done', { timeout: 4000 }); } catch (e) {} }
    for (let i = 0; i < 40 && d.page.frames().some(f => /ROSTER_SCREEN/.test(f.url())); i++) await sleep(150);
  }
  /* DONE on the crew screen the buy opened on him (his tap) */
  r.crewOpen = await d.page.evaluate(() => { const ws = [window]; document.querySelectorAll('iframe').forEach(f => { try { ws.push(f.contentWindow); f.contentWindow.document.querySelectorAll('iframe').forEach(g => { try { ws.push(g.contentWindow); } catch (e) {} }); } catch (e) {} });
    let n = 0; ws.forEach(w => { try { if (w.BohemiaCrewDoor && w.BohemiaCrewDoor.isOpen()) { w.BohemiaCrewDoor.close(); n++; } } catch (e) {} }); return n; });
  await sleep(1200); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(800);
  return r;
}
const putBelt = (name, id) => d.fr.evaluate((a) => { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; const m = c.find(x => x && String(x.name).toUpperCase() === a.name); if (!m) return false; m.gear = m.gear || {}; m.gear.belt = a.id; localStorage.setItem('bohemia.company.v1', JSON.stringify(c)); return true; }, { name, id });

(async () => {
  console.log('\nONE DOG (rule 519): the demo, phone upright' + (PLANT ? ', WITH PLANTS' : ''));
  d = await D.open({ profile: 'phone_portrait', fog: true, engage: true });
  d.page.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/camp_look|camp_board|dog|SETTLEMENT/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });
  const fr = d.fr;
  for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!window.BohemiaMapCamp)) break; await sleep(500); }

  /* O1 the buy is the fire's dog */
  const buy = await buyAtTheWatch();
  if (PLANT) await fr.evaluate(() => { try { LOOP.frame.contentWindow.__CAMP_NO_DOG = true; } catch (e) {} window.__GATE_PLANT_NO_DOG = true; });
  const o1 = await camp();
  if (PLANT) { await fr.evaluate(() => { try { LOOP.frame.contentWindow.__CAMP_NO_DOG = true; } catch (e) {} }); }
  const man = buy.main ? 'YOU' : String(buy.man || '').toUpperCase(), on = o1.belts.find(b => (buy.main && b.main) || String(b.name).toUpperCase() === man) || {}, g1 = o1.all[0];
  ok('O1 THE BUY IS THE FIRE\'S DOG: bought at ' + buy.nm + ' onto ' + man + '\'s belt (' + on.belt + '), DONE, MAKE CAMP: one dog by the fire, the same id, lying beside ' + man + ', off every man\'s feet, facing the fire',
    !!buy.man && !!buy.id && on.belt === buy.id && o1.all.length === 1 && !!g1 && g1.id === buy.id && String(g1.owner).toUpperCase() === man && g1.by && besideHim(o1, g1) && offFeet(o1, g1) && faces(o1, g1),
    JSON.stringify({ buy, belts: o1.belts, dogs: o1.all, spots: o1.spots, fire: o1.fire }));
  if (PLANT) {
    const caught = legs.O1 === false; if (caught) { fail--; pass++; }
    await fr.evaluate(() => { try { LOOP.frame.contentWindow.__CAMP_NO_DOG = false; } catch (e) {} });
    ok('PLANTS __CAMP_NO_DOG turned O1 red', caught); legs.O1 = true;
    const again = await camp(); const g = again.all[0];
    ok('O1 (again, unplanted) the bought dog lies beside ' + man, again.all.length === 1 && !!g && String(g.owner).toUpperCase() === man && besideHim(again, g), JSON.stringify(again.all));
  }

  /* O2 two belts, two dogs */
  const desi = await fr.evaluate(() => { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; const m = c.find(x => x && !x.main && !x.dead && String(x.name).toUpperCase() !== 'YOU'); return m ? String(m.name).toUpperCase() : null; });   /* the save does not always flag him main: YOU by name */
  await putBelt(desi, 'guard_dog');
  const o2 = await camp();
  const mine = o2.all.find(q => String(q.owner).toUpperCase() === man), his = o2.all.find(q => String(q.owner).toUpperCase() === desi);
  const nearer = (q, other) => { const a = spotOf(o2, q.owner), b = spotOf(o2, other); return !!a && !!b && Math.hypot(q.sx - a.x, q.sy - a.y) < Math.hypot(q.sx - b.x, q.sy - b.y); };
  ok('O2 TWO BELTS, TWO DOGS: ' + man + '\'s and ' + desi + '\'s, each lying beside its own man',
    o2.all.length === 2 && !!mine && !!his && besideHim(o2, mine) && besideHim(o2, his) && nearer(mine, desi) && nearer(his, man) && offFeet(o2, mine) && offFeet(o2, his), JSON.stringify({ dogs: o2.all, spots: o2.spots }));

  /* O3 a dog killed in a fight is off the belt and off the fire */
  const k3 = await fr.evaluate((a) => { const B = window.BohemiaDogBelt || (window.parent && window.parent.BohemiaDogBelt); return B ? B.after([{ id: 'guard_dog', owner: a.desi, dead: true }], [{ name: a.desi, dead: false }]) : 'no BohemiaDogBelt'; }, { desi: await fr.evaluate((n) => { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; const m = c.find(x => String(x.name).toUpperCase() === n); return m ? m.name : n; }, desi) });
  const o3 = await camp();
  ok('O3 A DOG KILLED IS OFF THE BELT AND OFF THE FIRE: ' + desi + '\'s dog dead in a fight (the fight\'s own door): one dog at the fire, ' + man + '\'s',
    o3.all.length === 1 && String(o3.all[0].owner).toUpperCase() === man && !o3.belts.find(b => String(b.name).toUpperCase() === desi).belt, JSON.stringify({ k3, dogs: o3.all, belts: o3.belts }));

  /* O4 its man fell: it waits in the stash, by the fire alone */
  await putBelt(desi, 'guard_dog');
  const dn = await fr.evaluate((n) => { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; const m = c.find(x => String(x.name).toUpperCase() === n); return m ? m.name : n; }, desi);
  const k4 = await fr.evaluate((a) => { const B = window.BohemiaDogBelt || (window.parent && window.parent.BohemiaDogBelt); return B ? B.after([{ id: 'guard_dog', owner: a, dead: false }], [{ name: a, dead: true }], 36) : 'no BohemiaDogBelt'; }, dn);
  const o4 = await camp();
  const alone = o4.all.find(q => !q.owner), still = o4.all.find(q => String(q.owner).toUpperCase() === man);
  ok('O4 ITS MAN FELL: the dog waits in the stash with his name (' + JSON.stringify(o4.stash) + ') and lies by the fire by nobody, beside ' + man + '\'s dog',
    o4.stash.some(s => s.id === 'guard_dog' && String(s.was).toUpperCase() === desi) && o4.all.length === 2 && !!alone && !alone.by && String(alone.was).toUpperCase() === desi && !!still && besideHim(o4, still) && offFeet(o4, alone),
    JSON.stringify({ k4, dogs: o4.all, stash: o4.stash }));

  await fr.evaluate(() => { try { if (CAMP.on) BohemiaMapCamp.break(); } catch (e) {} });

  /* O5 the end screen says it: the screen the shell frames, opened the shell's way with what the shell hands it */
  const base = d.page.url().replace(/\/slices\/.*$/, '');
  const sp = await d.page.context().newPage(); sp.on('pageerror', e => errs.push('spoils: ' + String(e).slice(0, 160)));
  await sp.goto(base + '/slices/BOHEMIA_SPOILS_SCREEN.html?gate'); await sp.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state && BohemiaSpoilsScreen.state.ready && window.BohemiaCamp && BohemiaCamp.LOADED.read, null, { timeout: 30000 }).catch(() => null);
  const o5 = await sp.evaluate(async () => { const out = {};
    for (const k of ['home', 'left']) { const f = JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE)); f.crew.push({ name: 'DESI', level: 1, xpGained: 0, dead: true, down: true, perks: [] }); f.spoils.looks.push({ name: 'DESI', look: 'person_town_0', sex: 'm' });
      f.dogsHome = k === 'home' ? { home: [{ id: 'guard_dog', from: 'DESI' }], left: [] } : { home: [], left: [{ id: 'guard_dog', from: 'DESI' }] };
      BohemiaSpoilsScreen.open({ fight: f, seq: Date.now() }); await new Promise(r => setTimeout(r, 600));
      const r = document.querySelector('.man.dog'); out[k] = r ? { man: r.dataset.man, dog: r.dataset.dog, said: r.dataset.said, face: !!r.querySelector('.face canvas'), text: r.textContent } : null; }
    return out; });
  await sp.close();
  ok('O5 THE END SCREEN SAYS IT: TERESA (the best man still standing) says it with her face: "' + (o5.home && o5.home.said) + '"; a full stash: "' + (o5.left && o5.left.said) + '"',
    !!o5.home && o5.home.man === 'TERESA' && o5.home.dog === 'DESI' && o5.home.face && /^Desi's dog came back without him\. It's in the stash/.test(o5.home.said) && o5.home.text.indexOf(o5.home.said) >= 0 &&
    !!o5.left && /^Desi's dog won't leave him\./.test(o5.left.said), JSON.stringify(o5));
  ok('R nothing of the camp threw', errs.length === 0, errs.slice(0, 4).join(' | '));
  console.log('\nONE DOG: ' + pass + ' passed, ' + fail + ' failed');
  try { await d.close(); } catch (e) {}
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); try { d && d.close(); } catch (x) {} process.exit(2); });
