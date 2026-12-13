#!/usr/bin/env node
/* ============================================================================
   THE DOG FIGHTS LIKE BATTLE BROTHERS (DOGS ONE, 12/11/26; VAMILY rule 603, Paolo: 'THE DOG ACCESORY SHIT STILL ISNT FIXED DID U EVEN
   DO THEIR COMBAT LIKE IN BATTLE BROTHERS?', the third time on the dog after rules 581 and 581(c)). Record:
   records/BOHEMIA_DOGS_ONE_THE_DOG_FIGHTS_LIKE_BATTLE_BROTHERS_12_11_26.md.
   HIS PATH, END TO END, PLAYED AS HE PLAYS (the demo, a phone upright, his finger on the glass; a fresh company of three, and an old
   save with dogs from before 12/7i). Every step is a leg and a picture (--shots <dir>):
     B0 THE LIBRARY'S NUMBERS: the guard dog is Battle Brothers' wardog (50 hits, 50 melee, 20 and 25 defence, 130 fatigue, 40 resolve,
        130 initiative, 12 AP), its bite 20-35; LET GO costs Unleash's 3 AP and 15 fatigue onto a free tile next to him; a man who
        falls with it on him lets it loose where he fell; it is not immune to morale (bb_all/1033_Hounds, 2174_Wardog, 2176)
     D1 BUY: the kennel (a shop, rule 630), one tap and TO THE STASH: paid once, the dog in YOUR BAG on the same sheet, seen on the glass
     D2 THE STASH: the map's CREW, INVENTORY: the dog there, seen
     D3 ON THE MAN: one tap on it with YOU shown: YOU's ACCESSORY says GUARD DOG on the glass, the stash has none, the save holds it on YOU
     D4 THE FIGHT: a road fight off the town, FIGHT under his finger: YOU comes in carrying the file's dog; on his turn the phone has the
        LET GO well with its 3 AP
     D5 LET GO: his finger on the well lights the free tiles beside him, EVERY ONE OF THEM ON THE GLASS (not under the phone, not off
        the edge); his finger on one: the dog stands on it, next to him, on his storey; his AP down 3, his fatigue up 15; the next
        turn is the dog's
     D6 ITS OWN TURN: no button of his on the phone (no STRIKE, no 'no skills yet'), the phone says it fights on its own; the card
        wears the dog's own picture (never their red wolf head) and its nerve; it bites one of theirs
     D7 ITS OWN BLOOD, ARMOUR AND MORALE: 50 hits, no armour (the unarmoured wardog), 40 resolve, its nerve mark drawn on the board
     D8 THE COLLAR: while it is loose his ACCESSORY is a collar (Battle Brothers: 'the accessory slot will be filled with a collar
        until the hound is killed or until the battle ends'): the fight says so on his card's line when his card is up
     D9 IT COMES HOME: the fight is won with the dog alive (every man of theirs down by the fight's own fall); the dog lived; the fight's word home says so; the crew screen: YOU's ACCESSORY says GUARD
        DOG again, the stash has no dog
     D10 IT CAN DIE, AND IT IS GONE FOR GOOD: a second fight, LET GO, a blow of theirs takes it down: dead, never down, no man of his
        shaken by it; the fight ends; YOU's ACCESSORY is empty, no dog in the stash, none in any saved file (rule 499(f))
     D11 HE FALLS WITH IT ON HIM: a second dog on DESI, a third fight, DESI falls with it on his belt: it breaks loose on his own tile
        and takes the next turn; after the fight it is on DESI again (struck down, alive) or in the stash (dead), never lost
     O1 AN OLD SAVE (gates/fixtures/old_save_12_7g_five_dogs.json: five dogs, three worn unasked by 12/7g's buy): CONTINUE, five
        dogs in the inventory, one put on YOU, a fight: LET GO on his turn, the dog out and biting
     R  nothing of the dog, the fight, the town or the crew screen threw
   --plant camera: the still camera without the lit tiles (__THE_TILE HE MUST TAP IS ON THE GLASS__ off): D5 red (the camera keeps none of them)
   --plant phone: the dog's turn read as his (the old 'whose'): D6 red
   node gates/the_dog_fights_like_battle_brothers_gate.js [--shots <dir>] [--plant camera|phone] [--no-old]   (about 9 minutes)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const G = require(path.join(ROOT, 'tools', 'bohemia_dog_glass.js'));
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const SHOTS = arg('--shots'), PLANT = arg('--plant'), NO_OLD = process.argv.includes('--no-old');
const PROFILE = 'phone_portrait';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why !== undefined ? '  [' + String(why).slice(0, 900) + ']' : '')); }
async function shot(page, name) { if (!SHOTS) return; try { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, name + '.png') }); } catch (e) {} }
const H = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/hounds.json'), 'utf8')), D0 = H.dogs.filter(d => d.id === 'guard_dog')[0];
const watchErrs = (pg) => pg.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/dog|ROSTER|SETTLEMENT|FIGHT|phone|crew_door/i.test(st)) errs.push(String(e && e.message || e).slice(0, 200)); });

/* the planted builds: the fight or the phone served with one fix taken out */
function plantServe() {
  if (!PLANT) return null;
  if (PLANT === 'camera') { const f = path.join(ROOT, 'slices', 'BOHEMIA_FIGHT.html'), src = fs.readFileSync(f, 'utf8'), a = 'return P.concat(armedTiles());';
    if (src.indexOf(a) < 0) return false; const pl = path.join(os.tmpdir(), 'dog_bb_plant_camera.html'); fs.writeFileSync(pl, src.replace(a, 'return P;')); return { '/slices/BOHEMIA_FIGHT.html': pl }; }
  if (PLANT === 'phone') { const f = path.join(ROOT, 'slices', 'bohemia_phone.js'), src = fs.readFileSync(f, 'utf8'), a = "var dogTurn = A.whose === 'dog'";
    if (src.indexOf(a) < 0) return false; const pl = path.join(os.tmpdir(), 'dog_bb_plant_phone.js'); fs.writeFileSync(pl, src.replace(a, 'var dogTurn = false')); return { '/slices/bohemia_phone.js': pl }; }
  return false;
}

/* ---- the fight, as he meets it ---- */
/* a point of the top page under his finger: the phone's own button, found by a selector */
async function phoneAt(page, sel, re) {
  return page.evaluate(({ sel, re }) => { const b = [...document.querySelectorAll(sel)].find(x => { const r = x.getBoundingClientRect(); return r.width > 4 && r.height > 4 && (!re || new RegExp(re).test(x.textContent.replace(/\s+/g, ' ').trim())); });
    if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, off: !!b.disabled, text: b.textContent.replace(/\s+/g, ' ').trim() }; }, { sel, re }).catch(() => null);
}
async function tap(page, p) { if (p) await page.touchscreen.tap(p.x, p.y); }
/* a road fight off the town (the map hands it over), then FIGHT on the phone */
const LINEUP = {};   /* the phone's line under the lineup's card, by the fight's seq (D4: the man who carries the dog is told so) */
const phoneNote = (page) => page.evaluate(() => [...document.querySelectorAll('#bohphone .fight .ab .none')].map(n => n.textContent.trim()).join(' | ')).catch(() => '');
async function fightUp(d, seq) {
  await d.fr.evaluate(() => { try { loopClose(); } catch (x) {} }); await sleep(1200);
  const FF = await D.roadFightOffTheTown(d, { id: 'toll_crew', name: 'the toll crew', seq: seq });
  if (!FF) return null;
  for (let i = 0; i < 40; i++) { if (await d.page.evaluate(() => { const c = document.querySelector('#bohphone .fight'); return !!c && /\S/.test((c.querySelector('.ab .none') || {}).textContent || '') && [...c.querySelectorAll('canvas')].some(x => x.width > 20); }).catch(() => false)) break; await sleep(250); }
  await sleep(1500); LINEUP[seq] = await phoneNote(d.page);
  if (seq === 1) await shot(d.page, 'd4_the_lineup_he_carries_the_dog');
  for (let i = 0; i < 40; i++) { const go = await phoneAt(d.page, '#bohphone .fight .fgo', '^FIGHT'); if (go && !go.off) { await tap(d.page, go); break; } await sleep(400); }
  for (let i = 0; i < 60; i++) { if (await FF.evaluate(() => !FIGHT.S.deploy).catch(() => false)) break; await sleep(300); }
  return FF;
}
/* play on to the turn of the man named (his other men END TURN under his finger); his man's turn, still, nothing moving */
async function turnOf(d, FF, name) {
  for (let i = 0; i < 400; i++) {
    const me = await FF.evaluate(() => { const u = FIGHT.current(); return u ? { id: u.id, name: u.name, side: u.side, ctl: crewControlled(u), anim: UI.anim.length, over: FIGHT.S.over } : { over: FIGHT.S.over }; }).catch(() => null);
    if (!me || me.over) return null;
    if (me.ctl && !me.anim && me.name === name) { await sleep(900); return me; }
    if (me.ctl && !me.anim) { const et = await phoneAt(d.page, '#bohphone .fight .fgo', '^END TURN'); if (et && !et.off) { await tap(d.page, et); await sleep(700); } else await sleep(300); }
    else await sleep(250);
  }
  return null;
}
/* LET GO under his finger: the well, then the tiles it lights as he sees them (each on the glass or not), then a finger on the one
   beside the most of theirs that he can see */
async function letGo(d, FF, name) {
  const before = await FF.evaluate(() => { const u = FIGHT.current(); return { ap: u.ap, fat: u.fat, x: u.x, y: u.y, lv: FIGHT.level(u.x, u.y), dogs: FIGHT.S.units.filter(v => v.dog).length }; });
  const dogWell = await d.page.evaluate(() => { const b = document.querySelector('#bohphone .abig button.dog') || [...document.querySelectorAll('#bohphone .ab button.sk')].find(x => /LET GO/i.test(x.title)); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, off: !!b.disabled, text: b.textContent.replace(/\s+/g, ' ').trim(), title: b.title }; });
  if (!dogWell || dogWell.off) return { before, well: dogWell, lit: [], seen: [], dog: null };
  await tap(d.page, dogWell);
  await sleep(2600);   /* the still camera's one glide out is two beats */
  const fb = await (await d.page.$('#fightFrame')).boundingBox();
  const lit = await FF.evaluate(() => { const u = FIGHT.current(); const them = FIGHT.S.units.filter(v => v.side === 'them' && FIGHT.onField(v));
    return { mode: UI.skillMode, kept: stillPoints().filter(p => p.id === '@unleash').length, tiles: FIGHT.skillTargets(u, 'unleash').map(q => ({ x: q.x, y: q.y, px: sx((q.x + .5 + stagger(q.y)) * UI.tw), py: sy((q.y + .55) * UI.th), n: them.filter(t => Math.max(Math.abs(t.x - q.x), Math.abs(t.y - q.y)) === 1).length })) }; });
  /* a lit tile is seen when its middle is on the screen and the fight's frame is what lies under it in the top page (no phone, no bar) */
  const seen = [];
  for (const t of lit.tiles) {
    const X = fb.x + t.px, Y = fb.y + t.py;
    const s = await d.page.evaluate(({ X, Y }) => { if (X < 2 || Y < 2 || X > innerWidth - 2 || Y > innerHeight - 2) return 'off the screen'; const e = document.elementFromPoint(X, Y); return e && e.id === 'fightFrame' ? '' : 'under ' + (e ? e.id || e.className || e.tagName : 'nothing'); }, { X, Y });
    const inner = s ? s : await FF.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); return e && e.tagName === 'CANVAS' ? '' : 'under ' + (e ? e.id || e.className || e.tagName : 'nothing'); }, { x: t.px, y: t.py });
    seen.push(Object.assign({}, t, { seen: !inner, why: inner }));
  }
  if (SHOTS) await shot(d.page, name + '_lit');
  const pick = seen.filter(t => t.seen).sort((a, b) => b.n - a.n)[0];
  if (pick) await d.page.touchscreen.tap(fb.x + pick.px, fb.y + pick.py);
  await sleep(1300);
  const after = await FF.evaluate((b) => { const S = FIGHT.S, u = S.units.filter(v => v.side === 'you' && v.dogOut)[0], dog = S.units.filter(v => v.dog && FIGHT.onField(v)).slice(-1)[0];
    return { u: u ? { name: u.name, ap: u.ap, fat: u.fat, x: u.x, y: u.y } : null, dog: dog ? { id: dog.id, dog: dog.dog, owner: dog.owner, x: dog.x, y: dog.y, lv: FIGHT.level(dog.x, dog.y), side: dog.side,
      hp: dog.hp, hpMax: dog.hpMax, arm: dog.armH + dog.armB, resolve: dog.resolve, morale: dog.morale, immune: dog.immune, ap: dog.apTurn, bite: dog.weapon && dog.weapon.id, fighter: FIGHT.fighter(dog) } : null,
      next: dog ? S.order[S.idx + 1] === dog.id : false }; }, before);
  return { before, well: dogWell, lit: lit.tiles, mode: lit.mode, kept: lit.kept, seen, pick, dog: after.dog, after: after.u, next: after.next };
}
/* the fight's word home (BOHEMIA_FIGHT_OVER), caught on the top page */
async function hearOver(page) {
  await page.evaluate(() => { window.__DOG_OVER = null; if (window.__dogEar) return; window.__dogEar = true;
    window.addEventListener('message', (e) => { const m = e.data; if (m && m.type === 'BOHEMIA_FIGHT_OVER') window.__DOG_OVER = { result: m.result, dogs: m.dogs || null, crew: (m.crew || []).map(r => ({ name: r.name, dead: !!r.dead, down: !!r.down, main: !!r.main })) }; }); });
}
/* THE FIGHT WON NOW (so each branch is proven, never left to the dice): on a turn of one of his men, every man of theirs goes down by
   the fight's own fall (the blow a kill lands), then END TURN under his finger closes it the way a last blow does; the word home;
   the spoils screen's LEAVE under his finger; the map again */
async function winNow(d, FF) {
  let felled = false;
  for (let i = 0; i < 300; i++) {
    const st = await FF.evaluate(() => { const u = FIGHT.current(); return { over: FIGHT.S.over, still: !UI.anim.length, mine: !!u && crewControlled(u) }; }).catch(() => ({ over: true }));
    if (st.over) break;
    if (st.still && !felled) { felled = true; await FF.evaluate(() => { const u = FIGHT.S.units.filter(v => v.side === 'you' && FIGHT.onField(v) && FIGHT.fighter(v))[0]; FIGHT.S.units.filter(v => v.side === 'them' && FIGHT.onField(v)).forEach(t => FIGHT._t.fall(t, u)); hud(); }); await sleep(500); continue; }
    if (felled && st.still && st.mine) { const et = await phoneAt(d.page, '#bohphone .fight .fgo', '^END TURN'); if (et && !et.off) await tap(d.page, et); await sleep(800); continue; }
    await sleep(250);
  }
  for (let i = 0; i < 80; i++) { if (await d.page.evaluate(() => window.__DOG_OVER).catch(() => null)) break; await sleep(250); }
  const over = await d.page.evaluate(() => window.__DOG_OVER).catch(() => null);
  await leave(d);
  return over;
}
/* the spoils screen waits for LEAVE (Battle Brothers' loot screen before the map): his finger on it, then the map again */
async function leave(d) {
  for (let i = 0; i < 80; i++) {
    const sf = d.page.frames().find(f => f.url().indexOf('BOHEMIA_SPOILS_SCREEN') >= 0 && !f.isDetached());
    if (sf) { const at = await sf.evaluate(() => { const b = document.getElementById('leave'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      const fe = at && await sf.frameElement().catch(() => null), fb = fe && await fe.boundingBox().catch(() => null);
      if (at && fb) { await d.page.touchscreen.tap(fb.x + at.x, fb.y + at.y); await sleep(900); } }
    const home = await d.page.evaluate(() => { const f = document.getElementById('fightFrame'); const r = f && f.getBoundingClientRect(); return !(r && r.width > 4); }).catch(() => false);
    if (home && !d.page.frames().some(f => f.url().indexOf('BOHEMIA_SPOILS_SCREEN') >= 0 && !f.isDetached())) break;
    await sleep(500);
  }
  await G.ready(d.fr); await sleep(2000);
}
/* the crew screen from the map's CREW (the phone's door), INVENTORY, the men's ACCESSORY as drawn */
async function crewLook(d, name) {
  await d.fr.evaluate(() => { try { loopClose(); } catch (x) {} BohemiaMaterials.ten.crewDoor('bag'); }).catch(() => {});
  const RF = await G.rosterFrame(d.page, 30000); if (!RF) return null;
  await sleep(700);
  const v = await G.inventory(d.page, RF, true, PROFILE);
  await RF.evaluate(() => BohemiaRosterScreen.choose(0)).catch(() => {}); await sleep(400);
  if (name) await shot(d.page, name);
  await G.closeCrew(d.page, RF, PROFILE);
  return v;
}
/* one tap on the first dog in the stash with the man at index i shown */
async function putOn(d, i) {
  await d.fr.evaluate(() => { try { loopClose(); } catch (x) {} BohemiaMaterials.ten.crewDoor('bag'); }).catch(() => {});
  const RF = await G.rosterFrame(d.page, 30000); if (!RF) return null;
  await sleep(600); await G.inventory(d.page, RF, false, PROFILE);
  await RF.evaluate((i) => BohemiaRosterScreen.choose(i), i); await sleep(400);
  const ti = await RF.evaluate(() => BohemiaRosterScreen.state.bag.findIndex(it => it && it.kind === 'dog'));
  const el = ti >= 0 ? await RF.$('#bag .slot[data-bag="' + ti + '"]') : null, bx = el && await el.boundingBox();
  if (bx) await G.press(d.page, PROFILE, bx.x + bx.width / 2, bx.y + bx.height / 2);
  await sleep(800);
  const r = await RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], b = document.querySelector('#card .gslot[data-slot="belt"]');
    return { name: String(m.name).toUpperCase(), belt: m.gear && m.gear.belt ? m.gear.belt.id : null, slot: b ? b.innerText.replace(/\s+/g, ' ').trim() : null, stash: S.bag.filter(x => x && x.kind === 'dog').length }; });
  const slot = await RF.$('#card .gslot[data-slot="belt"]'); r.seen = slot ? (await G.seen(d.page, RF, slot)).seen : false;
  return { RF, r };
}
/* THE COLLAR: his finger on the phone's CREW in the fight, the crew screen over the fight, the man's ACCESSORY as drawn, a tap on it
   (what it says), then DONE back to the fight */
async function collarLook(d, idx, name) {
  const cb = await d.page.evaluate(() => { const b = [...document.querySelectorAll('#bohphone button')].filter(x => { const r = x.getBoundingClientRect(); return r.width > 4 && r.height > 4 && /^crew$/i.test(x.getAttribute('aria-label') || ''); })
    .map(x => { const r = x.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }); return b[b.length - 1] || null; });
  if (!cb) return { why: 'no CREW on the phone' };
  await tap(d.page, cb);
  const RF = await G.rosterFrame(d.page, 12000); if (!RF) return { why: 'no crew screen' };
  await sleep(600);
  await RF.evaluate(() => { if (BohemiaRosterScreen.state.view !== 'bag') { const b = document.querySelector('#views button[data-view="bag"]'); if (b) b.click(); } }).catch(() => {});
  await RF.evaluate((i) => BohemiaRosterScreen.choose(i), idx); await sleep(500);
  const el = await RF.$('#card .gslot[data-slot="belt"]');
  await sleep(500);   /* the paint layer's pass over the slots */
  const r = el ? await el.evaluate(e => ({ text: e.innerText.replace(/\s+/g, ' ').trim(), collar: e.dataset.collar || null, icons: e.querySelectorAll('img, canvas, .bm-icon').length })) : null;
  if (r) r.seen = (await G.seen(d.page, RF, el)).seen;
  const where = await RF.evaluate(() => { try { return window.parent !== window && window.parent.eval('typeof FIGHT!=="undefined"') ? 'over the fight' : 'elsewhere'; } catch (e) { return 'elsewhere'; } });
  if (el) { const bx = await el.boundingBox(); if (bx) await d.page.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(600); }
  const said = await G.said(d.page, RF);
  const belt = await RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return m.gear && m.gear.belt ? m.gear.belt.id : null; });
  if (name) await shot(d.page, name);
  await G.closeCrew(d.page, RF, PROFILE);
  return Object.assign({ where, said: said.text, saidSeen: said.seen, beltAfterTap: belt }, r || {});
}
/* the dog's bite, over as many rounds as it takes to reach one of theirs (his men's turns ended under his finger): the count */
async function waitBite(d, FF, id) {
  let bit = 0;
  for (let i = 0; i < 360; i++) {
    const st = await FF.evaluate((id) => { const u = FIGHT.current(), dog = FIGHT.byId(id); return { bit: FIGHT.S.log.filter(e => e.t === 'attack' && e.id === id).length, gone: !dog || !FIGHT.onField(dog), over: FIGHT.S.over, mine: !!u && crewControlled(u) && !UI.anim.length }; }, id).catch(() => ({ over: true }));
    bit = st.bit | 0; if (bit || st.gone || st.over) break;
    if (st.mine) { const et = await phoneAt(d.page, '#bohphone .fight .fgo', '^END TURN'); if (et && !et.off) { await tap(d.page, et); await sleep(600); continue; } }
    await sleep(250);
  }
  return bit;
}
/* the dog's turn, as the phone and the card show it */
async function dogTurn(d, FF) {
  for (let i = 0; i < 120; i++) { const c = await FF.evaluate(() => { const u = FIGHT.current(); return u && u.dog ? u.id : null; }).catch(() => null); if (c) break; await sleep(150); }
  await sleep(500);
  const fight = await FF.evaluate(() => { const u = FIGHT.current(), sk = document.getElementById('skills'), g = document.getElementById('face');
    let red = 0, all = 0; try { const im = g.getContext('2d').getImageData(0, 0, g.width, g.height).data; for (let i = 0; i < im.length; i += 4) { if (im[i + 3] < 200) continue; all++; if (Math.abs(im[i] - 196) < 14 && Math.abs(im[i + 1] - 85) < 14 && Math.abs(im[i + 2] - 63) < 14) red++; } } catch (e) {}
    const nv = document.getElementById('cnerve');
    return { dog: !!(u && u.dog), name: u && u.name, whose: sk ? sk.dataset.whose : null, redFace: all ? red / all : 1, nerve: nv && !nv.hidden ? nv.dataset.s : null, board: u ? nerveFace(u) : null }; }).catch(e => ({ err: e.message }));
  const phone = await d.page.evaluate(() => { const f = document.querySelector('#bohphone .fight'); if (!f) return null;
    const big = [...f.querySelectorAll('.abig button')].filter(b => !b.classList.contains('empty')).map(b => b.textContent.replace(/\s+/g, ' ').trim());
    const sq = [...f.querySelectorAll('.ab button.sk')].filter(b => b.getAttribute('aria-label') !== 'empty').map(b => b.title);
    const none = [...f.querySelectorAll('.ab .none')].map(n => n.textContent.trim());
    return { theirs: f.classList.contains('theirs'), big, sq, none, card: (document.querySelector('#bohphone .fight .cnm, #bohphone .fight [class*=name]') || {}).textContent || '' }; });
  return { fight, phone };
}

(async () => {
  console.log('\nTHE DOG FIGHTS LIKE BATTLE BROTHERS (rule 603): the demo, ' + PROFILE + ', his whole path' + (PLANT ? ', PLANTED: ' + PLANT : ''));
  /* B0 the library's numbers, read off the data the fight reads */
  { const n = D0.numbers, b = D0.bite_numbers, u = H.unleash.value;
    const good = n.hp === 50 && n.melee_skill === 50 && n.melee_defense === 20 && n.ranged_defense === 25 && n.fatigue === 130 && n.resolve === 40 && n.initiative === 130 && n.ap === 12
      && b.damage[0] === 20 && b.damage[1] === 35 && u.ap === 3 && u.fatigue === 15 && /adjacent/.test(H.unleash.source) && /automatically unleashed on top of the dead brother/.test(H.loose.source)
      && /collar/.test(H.collar ? H.collar.source : '') && H.behaviour.value.morale_own === true;
    ok('B0 THE LIBRARY\'S NUMBERS: the wardog ' + JSON.stringify(n) + ', bite ' + JSON.stringify(b.damage) + ', LET GO ' + u.ap + ' AP ' + u.fatigue + ' fatigue, the collar ' + JSON.stringify(H.collar && H.collar.value) + ', its own nerve ' + H.behaviour.value.morale_own, good); }

  const serve = plantServe(); if (serve === false) { ok('PLANT found its line', false); return done(); }
  const d = await D.open(Object.assign({ profile: PROFILE, fog: true, engage: true }, serve ? { serve } : {}));
  watchErrs(d.page);
  const more = [];
  try {
    if (!await G.ready(d.fr)) { ok('D1 the map came up', false); return; }
    /* D1 BUY */
    const { nm, SF } = await G.openKennel(d);
    if (!SF) { ok('D1 a kennel opened', false); return; }
    await SF.evaluate(() => __THE_DOG_FOR_SALE({ cash: 3000 }));
    const b1 = await G.twoTaps(d, SF, PROFILE);
    /* DOGS THREE 12/12 (rule 630): the kennel is a shop; a dog bought TO THE STASH lands in YOUR BAG on the same sheet, seen on the glass
       at once, like any item (the crew screen no longer jumps open after a dog: rule 581(b)'s door is the shop's own bag now) */
    const v1 = b1.got ? await SF.evaluate(() => { const t = [...document.querySelectorAll('#baggrid .slot.full')].filter(x => x.__it && x.__it.kind === 'dog');
      const seen = t.filter(x => { x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && x.contains(e); }).length;
      return { inBag: t.length, seen }; }) : null;
    await shot(d.page, 'd1_bought_in_the_stash');
    ok('D1 BUY at ' + nm + ': paid ' + (b1.before.bats - b1.after.bats) + ' of ' + (b1.got && b1.got.price) + '; in the shop\'s bag at once ' + JSON.stringify(v1),
      !!b1.got && b1.before.bats - b1.after.bats === b1.got.price && b1.got.stash && !!v1 && v1.inBag === 1 && v1.seen === 1);
    await SF.evaluate(() => { try { BohemiaSettlement._hide(); } catch (e) {} });
    /* D2 THE STASH from the map */
    const v2 = await crewLook(d, 'd2_the_stash_from_the_map');
    ok('D2 THE STASH from the map\'s CREW: ' + JSON.stringify(G.brief(v2)), !!v2 && v2.stashState === 1 && v2.seenStash === 1);
    /* D3 ON THE MAN */
    const p3 = await putOn(d, 0); let f3 = null;
    if (p3) { await shot(d.page, 'd3_in_his_accessory'); await G.closeCrew(d.page, p3.RF, PROFILE); f3 = await d.fr.evaluate(G.FILES); }
    ok('D3 ON THE MAN: ' + JSON.stringify(p3 && p3.r) + '; the save ' + JSON.stringify(f3 && { company: f3.company, stash: f3.stash }),
      !!p3 && p3.r.name === 'YOU' && p3.r.belt === 'guard_dog' && /GUARD DOG/.test(p3.r.slot || '') && p3.r.seen && p3.r.stash === 0 && !!f3 && f3.company.join() === 'YOU' && f3.stash === 0);

    /* D4 THE FIGHT */
    await hearOver(d.page);
    let FF = await fightUp(d, 1);
    const inF = FF ? await FF.evaluate(() => FIGHT.S.units.filter(v => v.side === 'you' && !v.staff).map(v => ({ name: v.name, belt: v.belt ? v.belt.id : null }))) : null;
    const t4 = FF ? await turnOf(d, FF, 'YOU') : null;
    const w4 = t4 ? await d.page.evaluate(() => { const b = document.querySelector('#bohphone .abig button.dog') || [...document.querySelectorAll('#bohphone .ab button.sk')].find(x => /LET GO/i.test(x.title)); return b ? { text: b.textContent.replace(/\s+/g, ' ').trim(), off: b.disabled, big: b.classList.contains('bg') } : null; }) : null;
    await shot(d.page, 'd4_his_turn_let_go_on_the_phone');
    ok('D4 THE FIGHT: the lineup said "' + LINEUP[1] + '"; who came in ' + JSON.stringify(inF) + '; his turn ' + JSON.stringify(t4) + '; the well ' + JSON.stringify(w4),
      /You carry the GUARD DOG/.test(LINEUP[1] || '') && !/no skills/i.test(LINEUP[1] || '') && !!inF && inF.filter(m => m.belt === 'guard_dog').map(m => m.name).join() === 'YOU' && !!t4 && !!w4 && /LET GO/.test(w4.text) && /3/.test(w4.text) && !w4.off);
    /* D5 LET GO */
    const L5 = t4 ? await letGo(d, FF, 'd5') : null;
    await sleep(400); const n5 = await phoneNote(d.page);
    await shot(d.page, 'd5_the_dog_out');
    const near = L5 && L5.dog && L5.before ? Math.max(Math.abs(L5.dog.x - L5.before.x), Math.abs(L5.dog.y - L5.before.y)) : -1;
    ok('D5 LET GO: the lit tiles ' + JSON.stringify(L5 && L5.seen.map(t => [t.x, t.y, t.seen ? 'seen' : t.why + ' at ' + Math.round(t.px) + ',' + Math.round(t.py)])) + ' (the still camera keeps ' + (L5 && L5.kept) + ' of them)' + '; his finger on ' + JSON.stringify(L5 && L5.pick && [L5.pick.x, L5.pick.y]) + '; the dog ' + JSON.stringify(L5 && L5.dog) + '; him ' + JSON.stringify(L5 && L5.before) + ' -> ' + JSON.stringify(L5 && L5.after) + '; the dog\'s turn next ' + (L5 && L5.next),
      !!L5 && L5.mode === 'unleash' && L5.seen.length > 0 && L5.seen.every(t => t.seen) && L5.kept === L5.lit.length && !!L5.dog && near === 1 && L5.dog.lv === L5.before.lv && L5.dog.owner && L5.dog.side === 'you'
      && !!L5.after && L5.before.ap - L5.after.ap === 3 && Math.round(L5.after.fat - L5.before.fat) === 15 && L5.next && !/no skills/i.test(n5) && (!n5 || /GUARD DOG is loose/.test(n5)), 'the phone after: "' + n5 + '" (the line stands only when no other square of his does)');
    /* D8 THE COLLAR (his CREW over the fight while the dog is loose) */
    const c8 = L5 && L5.dog ? await collarLook(d, 0, 'd8_the_collar_in_his_accessory') : null;
    ok('D8 THE COLLAR: his CREW over the fight while the dog is loose ' + JSON.stringify(c8),
      !!c8 && c8.where === 'over the fight' && c8.collar === 'on' && /COLLAR/.test(c8.text || '') && c8.seen && /loose/i.test(c8.said || '') && c8.beltAfterTap === 'guard_dog');
    /* D6 ITS OWN TURN */
    if (L5 && L5.dog) { const et = await phoneAt(d.page, '#bohphone .fight .fgo', '^END TURN'); await tap(d.page, et); }
    const t6 = L5 && L5.dog ? await dogTurn(d, FF) : null;
    await shot(d.page, 'd6_its_own_turn');
    const bit = L5 && L5.dog ? await waitBite(d, FF, L5.dog.id) : 0;
    await shot(d.page, 'd6_it_bites');
    ok('D6 ITS OWN TURN: the fight ' + JSON.stringify(t6 && t6.fight) + '; the phone ' + JSON.stringify(t6 && t6.phone) + '; it bit ' + bit + ' time(s)',
      !!t6 && t6.fight.dog && t6.fight.whose === 'dog' && t6.fight.redFace < 0.05 && !!t6.fight.nerve && !!t6.phone && t6.phone.theirs && t6.phone.big.length === 0 && t6.phone.sq.length === 0
      && !t6.phone.none.some(s => /no skills/i.test(s)) && t6.phone.none.some(s => /on its own/i.test(s)) && bit > 0);
    /* D7 ITS OWN BLOOD, ARMOUR, MORALE */
    const d7 = L5 && L5.dog ? await FF.evaluate((id) => { const v = FIGHT.byId(id); return { hpMax: v.hpMax, arm: v.armH + v.armB, resolve: v.resolve, morale: v.morale, immune: (v.immune || []).indexOf('Morale') >= 0, mark: !!nerveFace(v) }; }, L5.dog.id) : null;
    ok('D7 ITS OWN BLOOD, ARMOUR AND MORALE: ' + JSON.stringify(d7), !!d7 && d7.hpMax === 50 && d7.arm === 0 && d7.resolve === 40 && !d7.immune && d7.mark);
    /* D9 IT COMES HOME */
    await shot(d.page, 'd9_the_fight_won');
    const o9 = FF ? await winNow(d, FF) : null;
    const v9 = await crewLook(d, 'd9_home_back_in_his_accessory'), f9 = await d.fr.evaluate(G.FILES);
    const lived = !!(o9 && o9.dogs && o9.dogs.length === 1 && !o9.dogs[0].dead);
    ok('D9 IT COMES HOME: the word home ' + JSON.stringify(o9) + '; the crew screen ' + JSON.stringify(G.brief(v9)) + '; the save ' + JSON.stringify({ company: f9.company, stash: f9.stash }),
      !!o9 && o9.result === 'won' && lived && !!v9 && v9.onMen.join() === 'YOU' && v9.stashState === 0 && f9.company.join() === 'YOU', lived ? 'it lived' : 'it fell before the fight was won');

    /* D10 IT CAN DIE: a second fight, LET GO, one of theirs drops it (the fight's own fall, a killing blow from the man beside it) */
    let o10 = null, d10 = null;
    if (lived) {
      await hearOver(d.page);
      FF = await fightUp(d, 2);
      const t10 = FF ? await turnOf(d, FF, 'YOU') : null;
      const L10 = t10 ? await letGo(d, FF, 'd10') : null;
      if (L10 && L10.dog) {
        d10 = await FF.evaluate((id) => { const S = FIGHT.S, dog = FIGHT.byId(id); const nerve0 = S.units.filter(v => v.side === 'you' && !v.dog).map(v => v.name + ':' + v.morale).join();
          const by = S.units.filter(v => v.side === 'them' && FIGHT.onField(v)).sort((a, b) => Math.max(Math.abs(a.x - dog.x), Math.abs(a.y - dog.y)) - Math.max(Math.abs(b.x - dog.x), Math.abs(b.y - dog.y)))[0];
          const n0 = S.log.length; FIGHT._t.fall(dog, by);
          const ev = S.log.slice(n0); return { dead: !!dog.dead, down: !!dog.down, by: by && by.name, shook: ev.filter(e => e.t === 'morale' && FIGHT.byId(e.id) && FIGHT.byId(e.id).side === 'you').length, nerve0, nerve1: S.units.filter(v => v.side === 'you' && !v.dog).map(v => v.name + ':' + v.morale).join(), over: !!S.over, out: FIGHT.dogsOut() }; }, L10.dog.id);
        await sleep(1500); await shot(d.page, 'd10_the_dog_falls');
        d10.collar = await collarLook(d, 0, 'd10_the_collar_gone');
        o10 = await winNow(d, FF);
      }
      const v10 = await crewLook(d, 'd10_gone_for_good'), f10 = await d.fr.evaluate(G.FILES);
      ok('D10 IT CAN DIE, GONE FOR GOOD: ' + JSON.stringify(d10) + '; the word home ' + JSON.stringify(o10 && o10.dogs) + '; the crew screen ' + JSON.stringify(G.brief(v10)) + '; the save ' + JSON.stringify(f10),
        !!d10 && d10.dead && !d10.down && d10.shook === 0 && !!d10.collar && d10.collar.collar === 'gone' && d10.collar.icons === 0 && !/COLLAR|GUARD DOG/.test(d10.collar.text || '')
        && !!o10 && !!o10.dogs && o10.dogs.length === 1 && o10.dogs[0].dead && !!v10 && v10.total === 0 && f10.company.length === 0 && f10.climb.length === 0 && f10.stash === 0 && f10.lines.length === 0);
    } else ok('D10 IT CAN DIE (no dog came home from D9 to let go again)', false);

    /* D11 HE FALLS WITH IT ON HIM: a second dog, on DESI; a third fight; DESI falls */
    await d.fr.evaluate(() => { try { loopClose(); } catch (x) {} }); await sleep(1200);
    const k2 = await G.openKennel(d); let d11 = null, o11 = null, v11 = null, f11 = null, p11 = null;
    if (k2.SF) {
      await k2.SF.evaluate(() => __THE_DOG_FOR_SALE({ cash: 3000, day: 60 }));
      const b2 = await G.twoTaps(d, k2.SF, PROFILE); const RFb = b2.got ? await G.rosterFrame(d.page, 8000) : null; if (RFb) await G.closeCrew(d.page, RFb, PROFILE);
      p11 = await putOn(d, 1); if (p11) await G.closeCrew(d.page, p11.RF, PROFILE);
      await hearOver(d.page);
      FF = await fightUp(d, 3);
      const t11 = FF ? await turnOf(d, FF, p11 && p11.r.name) : null;
      if (t11) {
        d11 = await FF.evaluate(() => { const S = FIGHT.S, u = FIGHT.current(), at = { x: u.x, y: u.y }, by = S.units.filter(v => v.side === 'them' && FIGHT.onField(v))[0];
          const belt = u.belt ? u.belt.id : null; FIGHT._t.fall(u, by); const dog = S.units.filter(v => v.dog && v.owner === u.id)[0], ev = S.log.filter(e => e.t === 'dog' && e.loose)[0];
          return { name: u.name, belt, dead: !!u.dead, down: !!u.down, dog: dog ? { x: dog.x, y: dog.y, onHis: dog.x === at.x && dog.y === at.y, next: S.order[S.idx + 1] === dog.id || FIGHT.current() === dog } : null, said: !!ev }; });
        await sleep(1500); await shot(d.page, 'd11_it_breaks_loose_where_he_fell');
        o11 = await winNow(d, FF);
      }
      v11 = await crewLook(d, 'd11_after_the_fight'); f11 = await d.fr.evaluate(G.FILES);
    }
    const hisDead = !!(d11 && d11.dead), owner = p11 && p11.r.name;
    ok('D11 HE FALLS WITH IT ON HIM (' + owner + '): ' + JSON.stringify(d11) + '; the word home ' + JSON.stringify(o11 && { dogs: o11.dogs, crew: o11.crew }) + '; after ' + JSON.stringify(G.brief(v11)) + ' ' + JSON.stringify(f11),
      !!p11 && p11.r.belt === 'guard_dog' && !!d11 && d11.belt === 'guard_dog' && !!d11.dog && d11.dog.onHis && d11.dog.next && d11.said && !!o11 && !!v11
      && (o11.dogs || []).some(x => x.owner === owner) && (hisDead ? (v11.stashState >= 1 && f11.company.indexOf(owner) < 0) : ((o11.dogs || []).filter(x => x.owner === owner)[0].dead ? v11.total === 0 : v11.onMen.indexOf(owner) >= 0)),
      hisDead ? owner + ' died: the dog waits in the stash' : owner + ' struck down, alive');
  } catch (e) { ok('the walk crashed', false, e && e.stack); }
  finally { more.push(d); }

  /* O1 AN OLD SAVE */
  if (!NO_OLD && !PLANT) {
    const F = JSON.parse(fs.readFileSync(path.join(ROOT, 'gates', 'fixtures', 'old_save_12_7g_five_dogs.json'), 'utf8')).storage;
    const seed = 'try { if (!localStorage.getItem("__old_dogs_seeded")) { var L = ' + JSON.stringify(F) + '; for (var k in L) localStorage.setItem(k, L[k]); localStorage.setItem("__old_dogs_seeded", "1"); } } catch (e) {}';
    const o = await D.open({ profile: PROFILE, fog: true, arm: seed }); watchErrs(o.page); more.push(o);
    try {
      if (!await G.ready(o.fr)) { ok('O1 the old save came up', false); }
      else {
        const v0 = await crewLook(o, 'o1_the_old_dogs_in_the_stash');
        const p = await putOn(o, 0); if (p) { await shot(o.page, 'o1_one_on_you'); await G.closeCrew(o.page, p.RF, PROFILE); }
        await hearOver(o.page);
        const FF = await fightUp(o, 4); const t = FF ? await turnOf(o, FF, 'YOU') : null; const L = t ? await letGo(o, FF, 'o1') : null;
        if (L && L.dog) { const et = await phoneAt(o.page, '#bohphone .fight .fgo', '^END TURN'); await tap(o.page, et); }
        const bit = L && L.dog ? await waitBite(o, FF, L.dog.id) : 0;
        await shot(o.page, 'o1_the_old_dog_bites');
        ok('O1 AN OLD SAVE: the stash ' + JSON.stringify(G.brief(v0)) + '; on YOU ' + JSON.stringify(p && p.r) + '; LET GO ' + JSON.stringify(L && { seen: L.seen.map(x => x.seen), dog: L.dog && [L.dog.x, L.dog.y] }) + '; it bit ' + bit,
          !!v0 && v0.stashState === 5 && v0.seenStash === 5 && !!p && p.r.belt === 'guard_dog' && !!L && !!L.dog && L.seen.every(x => x.seen) && bit > 0);
      }
    } catch (e) { ok('O1 the old save walk crashed', false, e && e.stack); }
  }
  ok('R nothing of the dog, the fight, the town or the crew screen threw', errs.length === 0, errs.slice(0, 4).join(' | '));
  if (PLANT) { const red = fail > 0; console.log('  PLANT (' + PLANT + '): ' + (red ? 'caught (a leg went red)' : 'NOT CAUGHT')); fail = red ? 0 : 1; pass = red ? 1 : 0; }
  return done(more);
})().catch(x => { console.log('  FAIL the gate crashed: ' + (x && x.stack)); fail++; done(); });

function done(all) {
  console.log('\nTHE DOG FIGHTS LIKE BATTLE BROTHERS: ' + pass + ' passed, ' + fail + ' failed');
  const out = () => process.exit(fail ? 1 : 0);
  Promise.all((all || []).filter(x => x && x.close).map(x => x.close().catch(() => {}))).then(out, out);
}
