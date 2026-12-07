#!/usr/bin/env node
/* ============================================================================
   EVERY DOG IN AN OLD SAVE (FIXES THIRTEEN, 12/7/26; VAMILY rule 581(c), Paolo 12/7, after BUILD 12/7i was live: 'Bro, how are dogs
   in my inventory not fixed [in] the update, what the fuck'). Record: records/BOHEMIA_FIXES_THIRTEEN_EVERY_DOG_IN_AN_OLD_SAVE_12_7_26.md.
   MEASURED (the coordinator, then this gate's --make): 12/7i changed only a NEW buy. The five dogs he bought before it stayed where the
   old buy put them: three worn on YOU, DESI and RAUL's ACCESSORY unasked, two at the end of the stash; his continued game looked
   exactly as broken as before. NOW a game saved before 12/7i is mended when it loads (engine/bohemia_dog_belt.js stashOnce): every
   dog on a man's ACCESSORY goes back to the stash, once, one item each; the first inventory he opens shows every dog with the one line.
   PLAYED AS HE PLAYS, on an OLD SAVE (gates/fixtures/old_save_12_7g_five_dogs.json: a phone's whole storage after a crew of three
   bought five dogs at a kennel on BUILD 12/7g, the build before 12/7i, played by its own files in the driver, then saved), put on a
   fresh phone once; the title's CONTINUE takes him in. Every count is read OFF THE GLASS (tools/bohemia_dog_glass.js):
     O1 THE FILES AFTER THE LOAD: no man's ACCESSORY holds a dog in any file (the hand-over, the climb, the hired, the shop's lines),
        the stash holds the five, each once: nothing he owned vanished or doubled
     O2 THE INVENTORY FROM THE MAP: his finger on the map's CREW: the screen opens on INVENTORY, the five seen in the stash, on nobody,
        and the line '5 dogs are in your stash now. Tap one to put it in your ACCESSORY.' seen
     O3 THE INVENTORY FROM A TOWN: a town opened, its CREW: the five seen, each once
     O4 HE PUTS ONE ON, AND THE MENDING NEVER COMES BACK: one tap gives a dog to YOU, DONE, the game's save, the link opened again
        (CONTINUE): YOU still has it, four in the stash, five in all, and the line is not said again
     T1 A SECOND PHONE, THE TOWN FIRST: the same old save, the first door a town's CREW: INVENTORY, the five seen, the line seen
     N1 A THIRD PHONE, A NEW GAME: the same old save, NEW GAME under his finger until it starts over: the new company's stash holds none of
        the old company's dogs (found playing: the new-game wipe kept the stash), no man wears one, no dog line
     R  nothing of the dog, the town or the crew screen threw
   PLANTED (--plant norepair): the dog's module served with its mending switched off: O1 and O2 red (the old save as he met it).
   node gates/every_dog_in_an_old_save_gate.js [--profile laptop] [--shots <dir>] [--plant norepair]   (about 6 minutes)
   node gates/every_dog_in_an_old_save_gate.js --make   (plays BUILD 12/7g's own dog files out of git and writes the fixture again)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const G = require(path.join(ROOT, 'tools', 'bohemia_dog_glass.js'));
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const PROFILE = arg('--profile') || 'phone_portrait', SHOTS = arg('--shots'), PLANT = arg('--plant'), MAKE = process.argv.includes('--make');
const FIX = path.join(ROOT, 'gates', 'fixtures', 'old_save_12_7g_five_dogs.json');
const OLD = 'b57cdee72^';   /* BUILD 12/7g, the last build whose kennel put a dog on a man (12/7i is b57cdee72) */
const N = 5, LINE = /^5 dogs are in your stash now\. Tap one to put it in your ACCESSORY\.$/;
const sleep = G.sleep;
let pass = 0, fail = 0;
const errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
async function shot(page, name) { if (!SHOTS) return; try { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, name + '.png') }); } catch (e) {} }
const watchErrs = (pg) => pg.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/dog|ROSTER|SETTLEMENT|crew_door/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });

/* CREW under his finger, where he sees it: the phone's crew app (slices/bohemia_phone.js, the people on its bottom row), else the
   bar's crew plate (slices/bohemia_ui_materials.js: in a town it presses the town's own CREW); only a button nothing covers */
async function crewPlate(d) {
  for (let i = 0; i < 40; i++) {
    for (const f of [d.page.mainFrame()].concat(d.page.frames())) {
      const at = await f.evaluate(() => { const c = [...document.querySelectorAll('#bohphone .app[data-app="crew"], .bmhost .crew, .crew[aria-label="your company"]')].find(e => { const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false;
          const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!t && (t === e || e.contains(t)); });
        if (!c) return null; const r = c.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null);
      if (at) { let ox = 0, oy = 0; if (f !== d.page.mainFrame()) { const fe = await f.frameElement().catch(() => null), b = fe && await fe.boundingBox(); if (!b) continue; ox = b.x; oy = b.y; }
        await G.press(d.page, PROFILE, at.x + ox, at.y + oy); return true; }
    }
    await sleep(250);
  }
  return false;
}
/* a town opened the way the map's arrival opens one (the first with a kennel), then its CREW under his finger */
async function townCrew(d) {
  const k = await G.openKennel(d); if (!k.SF) return { nm: k.nm, RF: null };
  await sleep(1200);
  const pressed = await crewPlate(d);
  if (!pressed) { const b = await k.SF.$('#crew'), bx = b && await b.boundingBox(); if (bx) await G.press(d.page, PROFILE, bx.x + bx.width / 2, bx.y + bx.height / 2); }
  return { nm: k.nm, RF: await G.rosterFrame(d.page, 30000), pressed };
}
const seed = (F) => 'try { if (!localStorage.getItem("__old_dogs_seeded")) { var L = ' + JSON.stringify(F) + '; for (var k in L) localStorage.setItem(k, L[k]); localStorage.setItem("__old_dogs_seeded", "1"); } } catch (e) {}';
function plantServe() {
  if (PLANT !== 'norepair') return null;
  const src = fs.readFileSync(path.join(ROOT, 'engine', 'bohemia_dog_belt.js'), 'utf8'), pl = path.join(os.tmpdir(), 'old_dogs_plant_norepair.js');
  if (src.indexOf('stashOnce();') < 0) return false;
  fs.writeFileSync(pl, src.replace('stashOnce();', '/* planted: no mending */')); return { '/engine/bohemia_dog_belt.js': pl };
}

/* ---- --make: BUILD 12/7g's own kennel (its dog stall and its town screen, out of git), a crew of three, five dogs, the save ---- */
async function make() {
  console.log('\nEVERY DOG IN AN OLD SAVE --make: BUILD 12/7g (' + OLD + ') plays its own kennel, ' + PROFILE);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'old_dogs_')), serve = {};
  for (const f of ['slices/bohemia_dog_stall.js', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html']) { const to = path.join(tmp, path.basename(f));
    fs.writeFileSync(to, cp.execFileSync('git', ['show', OLD + ':' + f], { cwd: ROOT, maxBuffer: 64 << 20 })); serve['/' + f] = to; }
  const d = await D.open({ profile: PROFILE, fog: true, engage: true, serve });
  watchErrs(d.page);
  try {
    if (!await G.ready(d.fr)) { ok('M the map came up', false); return; }
    const { nm, SF } = await G.openKennel(d); if (!SF) { ok('M a kennel opened (' + nm + ')', false); return; }
    await SF.evaluate(() => __THE_DOG_FOR_SALE({ cash: 3000 }));
    let day = (await SF.evaluate(() => __THE_DOG_FOR_SALE({}).day)) | 0; const bought = [];
    for (let k = 1; k <= N; k++) {
      if (k > 1) { day += 7; await SF.evaluate((dd) => __THE_DOG_FOR_SALE({ day: dd }), day); }
      const b = await G.twoTaps(d, SF, PROFILE); bought.push(b.got ? (b.got.man || 'stash') : 'none');
      const RF = await G.rosterFrame(d.page, 4000); if (RF) await G.closeCrew(d.page, RF, PROFILE);   /* the old buy opened the crew screen on the man it chose */
    }
    await d.fr.evaluate(() => { try { loopClose(); } catch (x) {} }); await sleep(1500);
    const saved = await d.fr.evaluate(() => { try { saveNow('gate'); return true; } catch (e) { return false; } }); await sleep(1500);
    const f = await d.fr.evaluate(G.FILES);
    const storage = await d.fr.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
    ok('M the old buy as he met it: where each went ' + JSON.stringify(bought) + '; the files ' + JSON.stringify(f) + '; saved ' + saved,
      saved && f.company.length === 3 && f.climb.length === 3 && f.stash === 2 && !f.once);
    if (fail) return;
    fs.writeFileSync(FIX, JSON.stringify({ _what: 'FIXES THIRTEEN, 12/7/26 (VAMILY rule 581(c)): a phone\'s whole localStorage after a game played on BUILD 12/7g (' + OLD + ', the last build whose kennel put a bought dog on a man): a new crew of three (YOU, DESI, RAUL), five dogs bought at ' + nm + ' over five deliveries (the first three worn unasked on ' + f.company.join(', ') + ', the last two at the end of the stash), the town left, saved. Made by gates/every_dog_in_an_old_save_gate.js --make, playing that build\'s own dog stall and town screen out of git in the driver; read by the same gate as AN OLD SAVE.', storage }));
    console.log('  wrote ' + path.relative(ROOT, FIX) + ' (' + Object.keys(storage).length + ' keys, ' + fs.statSync(FIX).size + ' bytes)');
  } finally { await d.close().catch(() => {}); }
}

/* ---- the check: the old save on a fresh phone, CONTINUE ---- */
async function check() {
  const F = JSON.parse(fs.readFileSync(FIX, 'utf8')).storage;
  const serve = plantServe(); if (serve === false) { ok('PLANT found the mending to switch off', false); return; }
  console.log('\nEVERY DOG IN AN OLD SAVE (rule 581(c)): the demo, ' + PROFILE + ', an old save made on BUILD 12/7g (five dogs, three worn unasked)' + (PLANT ? ', PLANTED: ' + PLANT : ''));
  const d = await D.open(Object.assign({ profile: PROFILE, fog: true, arm: seed(F) }, serve ? { serve } : {}));
  watchErrs(d.page);
  let o2 = null;
  try {
    if (!await G.ready(d.fr)) { ok('O1 the old save came up on the map', false); return; }
    ok('O0 the old save came in through the title (' + ((d.title && d.title.via) || 'no title') + ')', !d.title || !d.title.seen || d.title.via === 'continue', JSON.stringify(d.title));
    const f1 = await d.fr.evaluate(G.FILES);
    ok('O1 THE FILES AFTER THE LOAD: ' + JSON.stringify(f1), f1.company.length === 0 && f1.climb.length === 0 && f1.hired.length === 0 && f1.lines.length === 0 && f1.stash === N);
    /* O2 the map's CREW under his finger */
    const pressed = await crewPlate(d), RF = await G.rosterFrame(d.page, 30000);
    let v = null, s = null;
    if (RF) { await sleep(700); s = await G.said(d.page, RF); await shot(d.page, 'o2_the_door_from_the_map'); v = await G.inventory(d.page, RF, true, PROFILE, true);
      if (SHOTS) { if (v.view !== 'bag') await G.inventory(d.page, RF, false, PROFILE); await RF.evaluate(() => BohemiaRosterScreen.choose(0)); await sleep(400); await shot(d.page, 'o2_the_inventory_from_the_map'); }   /* the picture: INVENTORY on YOU, as he reaches it */
      await G.closeCrew(d.page, RF, PROFILE); }
    o2 = v;
    ok('O2 THE INVENTORY FROM THE MAP (his finger on CREW: ' + pressed + '): ' + JSON.stringify(G.brief(v)) + '; it said "' + (s && s.text) + '" (on the glass: ' + (s && s.seen) + ')',
      !!v && v.view === 'bag' && v.stashState === N && v.seenStash === N && v.onMen.length === 0 && v.total === N && !!s && s.seen && LINE.test(s.text));
    if (PLANT) return;
    /* O3 a town's CREW */
    const t = await townCrew(d); let v3 = null;
    if (t.RF) { await sleep(700); v3 = await G.inventory(d.page, t.RF, true, PROFILE); await t.RF.evaluate(() => BohemiaRosterScreen.choose(0)); await sleep(400); await shot(d.page, 'o3_the_inventory_from_a_town'); await G.closeCrew(d.page, t.RF, PROFILE); }
    ok('O3 THE INVENTORY FROM A TOWN (' + t.nm + ', his finger on CREW: ' + t.pressed + '): ' + JSON.stringify(G.brief(v3)), !!v3 && v3.stashState === N && v3.seenStash === N && v3.onMen.length === 0 && v3.total === N);
    await d.fr.evaluate(() => { try { loopClose(); } catch (x) {} }); await sleep(1500);
    /* O4 one tap gives a dog to YOU, DONE, the save, the link again */
    await crewPlate(d); const RF4 = await G.rosterFrame(d.page, 30000); let put = null;
    if (RF4) {
      await RF4.evaluate(() => BohemiaRosterScreen.choose(0)); await sleep(300);
      await G.inventory(d.page, RF4, false, PROFILE);   /* INVENTORY under his finger, the same reader */
      await RF4.evaluate(() => BohemiaRosterScreen.choose(0)); await sleep(300);
      const ti = await RF4.evaluate(() => BohemiaRosterScreen.state.bag.findIndex(it => it && it.kind === 'dog'));
      const el = ti >= 0 ? await RF4.$('#bag .slot[data-bag="' + ti + '"]') : null, bx = el && await el.boundingBox();
      if (bx) await G.press(d.page, PROFILE, bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(700);
      put = await RF4.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return String(m.name).toUpperCase() + ':' + (m.gear && m.gear.belt ? m.gear.belt.id : '-'); });
      await G.closeCrew(d.page, RF4, PROFILE);
    }
    const saved = await d.fr.evaluate(() => { try { saveNow('gate'); return true; } catch (e) { return false; } }); await sleep(1500);
    const e = await D.open({ again: d, profile: PROFILE }); watchErrs(e.page);
    let f4 = null, v4 = null, s4 = null;
    try {
      if (await G.ready(e.fr)) {
        f4 = await e.fr.evaluate(G.FILES);
        await crewPlate(e); const RF5 = await G.rosterFrame(e.page, 30000);
        if (RF5) { await sleep(700); s4 = await G.said(e.page, RF5); v4 = await G.inventory(e.page, RF5, true, PROFILE); await RF5.evaluate(() => BohemiaRosterScreen.choose(0)); await sleep(400); await shot(e.page, 'o4_after_the_load'); await G.closeCrew(e.page, RF5, PROFILE); }
      }
      ok('O4 HE PUTS ONE ON (' + put + '), saved (' + saved + '), opened again (' + ((e.title && e.title.via) || 'no title') + '): the files ' + JSON.stringify(f4) + '; the map\'s CREW ' + JSON.stringify(G.brief(v4)) + '; it said "' + (s4 && s4.text) + '"',
        /:guard_dog$/.test(put || '') && saved && !!f4 && f4.company.length === 1 && f4.stash === N - 1 && !!v4 && v4.total === N && v4.onMen.length === 1 && v4.seenStash === N - 1 && !(s4 && LINE.test(s4.text)));
    } finally { await e.close().catch(() => {}); }
  } catch (x) { ok('O measured', false, x && x.stack); }
  finally { await d.close().catch(() => {}); }
  /* T1 a second phone, the same old save, a town's CREW first */
  const g = await D.open({ profile: PROFILE, fog: true, arm: seed(F) }); watchErrs(g.page);
  try {
    if (!await G.ready(g.fr)) { ok('T1 the second phone came up', false); return; }
    const t = await townCrew(g); let v = null, s = null;
    if (t.RF) { await sleep(700); s = await G.said(g.page, t.RF); await shot(g.page, 't1_a_town_first'); v = await G.inventory(g.page, t.RF, true, PROFILE, true); await G.closeCrew(g.page, t.RF, PROFILE); }
    ok('T1 A TOWN FIRST (' + t.nm + ', his finger on CREW: ' + t.pressed + '): ' + JSON.stringify(G.brief(v)) + '; it said "' + (s && s.text) + '" (on the glass: ' + (s && s.seen) + ')',
      !!v && v.view === 'bag' && v.stashState === N && v.seenStash === N && v.onMen.length === 0 && v.total === N && !!s && s.seen && LINE.test(s.text));
  } catch (x) { ok('T1 measured', false, x && x.stack); }
  finally { await g.close().catch(() => {}); }
  /* N1 a third phone, the same old save, NEW GAME under his finger (NEW GAME, then TAP AGAIN): a new company's stash holds none of the
     old company's dogs, no man wears one, and the inventory says no dog line */
  let taps = [];
  const newGame = async (page) => {
    for (let i = 0; i < 300; i++) { if (await page.evaluate(() => !!(window.BOH_TITLE && BOH_TITLE.up && BOH_TITLE.up() && window.__LOAD_READY)).catch(() => false)) break; await sleep(300); }
    for (let k = 0; k < 4; k++) {   /* the coordinator's 12/7k (rule 594): NEW GAME over a save asks until the third tap, each 0.8 s apart */
      const p = await page.evaluate(() => { const t = document.getElementById('title'); if (!t || t.classList.contains('gone')) return null; const b = t.querySelector('.bm-start [data-k=new]') || t.querySelector('[data-k=new]'); if (!b) return null;
        const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, h = document.elementFromPoint(x, y); return h && (h === b || b.contains(h)) ? { x, y, said: b.innerText.replace(/\s+/g, ' ').trim() } : null; }).catch(() => null);
      if (!p) break; taps.push(p.said); await G.press(page, PROFILE, p.x, p.y).catch(() => {}); await sleep(1300);
      if (await page.evaluate(() => { const t = document.getElementById('title'); return !t || t.classList.contains('gone'); }).catch(() => true)) break;
    }
    await sleep(5000);
  };
  const n = await D.open({ profile: PROFILE, fog: true, arm: seed(F), beforeTap: newGame }); watchErrs(n.page);
  try {
    if (!await G.ready(n.fr)) { ok('N1 the new game came up', false); return; }
    const fn = await n.fr.evaluate(G.FILES);
    await crewPlate(n); const RF = await G.rosterFrame(n.page, 30000); let v = null, s = null;
    if (RF) { await sleep(700); s = await G.said(n.page, RF); v = await G.inventory(n.page, RF, true, PROFILE); await RF.evaluate(() => BohemiaRosterScreen.choose(0)); await sleep(400); await shot(n.page, 'n1_a_new_game'); await G.closeCrew(n.page, RF, PROFILE); }
    ok('N1 A NEW GAME OVER THE OLD SAVE (his taps: ' + JSON.stringify(taps) + '): the files ' + JSON.stringify(fn) + '; the CREW ' + JSON.stringify(G.brief(v)) + '; it said "' + (s && s.text) + '"',
      taps.length >= 2 && /^NEW GAME/.test(taps[0]) && fn.stash === 0 && fn.company.length === 0 && fn.climb.length === 0 && !!v && v.stashState === 0 && v.total === 0 && !(s && /dog/i.test(s.text)));
  } catch (x) { ok('N1 measured', false, x && x.stack); }
  finally { await n.close().catch(() => {}); }
}

(async () => {
  if (MAKE) await make(); else await check();
  if (PLANT && !MAKE) { const red = fail > 0; pass = red ? 1 : 0; fail = red ? 0 : 1; console.log('  ' + (red ? 'ok  ' : 'FAIL') + ' PLANT (' + PLANT + ') turned the old save red'); }
  else ok('R nothing of the dog, the town or the crew screen threw', errs.length === 0, errs.slice(0, 4).join(' | '));
  console.log('\nEVERY DOG IN AN OLD SAVE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(x => { console.log('  FAIL the gate crashed: ' + (x && x.stack)); process.exit(1); });
