/* ============================================================================
   THE DOGS ON THE GLASS (FIXES THIRTEEN, 12/7/26; VAMILY rule 581(c), Paolo 12/7: 'Bro, how are dogs in my inventory not fixed [in]
   the update, what the fuck'). ONE THING, ONE PLACE (rule 495(b)): the way a gate reads the dogs off the inventory screen AS DRAWN,
   moved here out of gates/every_dog_he_buys_gate.js (FIXES TWELVE) so that gate and gates/every_dog_in_an_old_save_gate.js read
   the glass the same way, never two copies.
   A dog counts only where it is DRAWN and nothing covers it: the element's middle is on the screen, and at every frame from the
   top page down to the crew screen the thing under that point is the next frame (or, in the crew screen, the element itself).
   profile: the driver's profile ('phone_portrait' taps with a finger; 'laptop' or 'computer' clicks with a mouse).
   ============================================================================ */
'use strict';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const mouse = (profile) => profile === 'laptop' || profile === 'computer';
/* his finger (or his mouse) on a point of the page */
async function press(page, profile, x, y) { if (mouse(profile) || !page.touchscreen) await page.mouse.click(x, y); else await page.touchscreen.tap(x, y); }

/* the saved files: each man whose ACCESSORY (the key is 'belt', hounds.json slot) holds a dog in the hand-over, the climb and the
   shop's lines, and the dogs in the stash */
const FILES = () => { const g = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const id = x => x ? (x.id || x) : null, co = g('bohemia.company.v1'), bag = g('bohemia.bag.v1'), cl = g('bohemia.climb.v1'), w = g('bohemia.wear.v1'), hd = g('bohemia.hired.v1');
  return { company: (Array.isArray(co) ? co : []).filter(m => m && m.gear && id(m.gear.belt) === 'guard_dog').map(m => String(m.name).toUpperCase()).sort(),
    climb: Object.keys(cl && typeof cl === 'object' ? cl : {}).filter(n => cl[n] && cl[n].gear && cl[n].gear.belt).map(n => String(n).toUpperCase()).sort(),
    hired: (Array.isArray(hd) ? hd : []).filter(m => m && m.gear && m.gear.belt).map(m => String(m.name).toUpperCase()).sort(),
    lines: (Array.isArray(w) ? w : []).filter(l => l && l.slot === 'belt').map(l => l.main ? 'YOU' : String(l.name).toUpperCase()).sort(),
    stash: (Array.isArray(bag) ? bag : []).filter(i => i && i.kind === 'dog').length,
    once: g('bohemia.dogs.stash.v1') }; };

/* the crew screen on the glass: of every crew screen the page holds, the one whose frame is drawn (a town closed over its own door
   keeps a hidden one) */
async function rosterFrame(page, ms) {
  for (let i = 0; i < (ms || 30000) / 250; i++) {
    for (const f of page.frames().filter(x => x.url().indexOf('BOHEMIA_ROSTER_SCREEN') >= 0)) {
      if (!await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length)).catch(() => false)) continue;
      const fe = await f.frameElement().catch(() => null), bx = fe ? await fe.boundingBox().catch(() => null) : null; if (bx && bx.width > 100 && bx.height > 100) return f; }
    await sleep(250); }
  return null;
}
const rosterFrames = async (page) => { const out = []; for (const f of page.frames().filter(x => x.url().indexOf('BOHEMIA_ROSTER_SCREEN') >= 0 && !x.isDetached())) { const fe = await f.frameElement().catch(() => null); if (!fe) continue; const bx = await fe.boundingBox().catch(() => null);
  out.push((f.parentFrame() ? f.parentFrame().url().split('/').pop() : '?') + (bx ? ' ' + Math.round(bx.width) + 'x' + Math.round(bx.height) : ' hidden')); } return out; };
/* SEEN ON THE GLASS (above) */
async function seen(page, frame, el) {
  const bx = await el.boundingBox().catch(() => null); if (!bx || bx.width < 4 || bx.height < 4) return { seen: false, why: 'no box' };
  const vp = page.viewportSize(), x = bx.x + bx.width / 2, y = bx.y + bx.height / 2;
  if (x < 0 || y < 0 || x > vp.width || y > vp.height) return { seen: false, why: 'off the screen at ' + Math.round(x) + ',' + Math.round(y) };
  const chain = []; for (let f = frame; f; f = f.parentFrame()) chain.unshift(f);
  for (let k = 0; k < chain.length; k++) {
    const f = chain[k], next = chain[k + 1];
    let ox = 0, oy = 0; if (k > 0) { const fe = await f.frameElement(), fb = await fe.boundingBox(); ox = fb.x; oy = fb.y; }
    const target = next ? await next.frameElement() : el;
    const hit = await f.evaluate(({ px, py, t }) => { const at = document.elementFromPoint(px, py); return !!at && (at === t || t.contains(at)) ? null : (at ? (at.id || at.className || at.tagName) : 'nothing'); }, { px: x - ox, py: y - oy, t: target }).catch(e => 'threw ' + e.message);
    if (hit) return { seen: false, why: 'covered by ' + String(hit).slice(0, 60) };
  }
  return { seen: true };
}
/* the inventory screen as it is drawn: every dog tile in the stash (each seen or not) and, man by man, his ACCESSORY on the glass.
   stay: read it on the view it opened on (a gate that asks which screen the door opened); else INVENTORY is pressed first */
async function inventory(page, RF, men, profile, stay) {
  if (!stay) {
    await RF.evaluate(() => { if (BohemiaRosterScreen.state.view !== 'bag') { const b = document.querySelector('#views button[data-view="bag"]'); if (b) b.click(); } });
    await sleep(300);
    for (let k = 0; k < 20 && await RF.evaluate(() => BohemiaRosterScreen.state.view !== 'bag'); k++) {
      const at = await page.evaluate(() => { const b = [...document.querySelectorAll('#bohphone .crewp .ctabs button')].find(x => /^INVENTORY\b/.test(x.textContent.trim())); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 0 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      if (at) await press(page, profile, at.x, at.y); await sleep(400); }
  }
  const tiles = await RF.$$('#bag .slot.full'), stash = [];
  for (const t of tiles) { const kind = await t.evaluate(e => { const i = +e.dataset.bag, it = BohemiaRosterScreen.state.bag[i]; return it ? it.kind : null; });
    if (kind === 'dog') { const s = await seen(page, RF, t); stash.push(s); } }
  const out = { view: await RF.evaluate(() => BohemiaRosterScreen.state.view), stashState: await RF.evaluate(() => BohemiaRosterScreen.state.bag.filter(i => i && i.kind === 'dog').length), stash, men: [] };
  const n = await RF.evaluate(() => BohemiaRosterScreen.state.crew.length);
  for (let i = 0; i < n && (men == null || men); i++) {
    await RF.evaluate((i) => BohemiaRosterScreen.choose(i), i); await sleep(250);
    const slot = await RF.$('#card .gslot[data-slot="belt"]');
    const r = await RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], b = document.querySelector('#card .gslot[data-slot="belt"]');
      return { name: String(m.name).toUpperCase(), dead: !!m.dead, dog: !!(m.gear && m.gear.belt && m.gear.belt.kind === 'dog'), text: b ? b.innerText.replace(/\s+/g, ' ').trim() : null }; });
    r.seen = slot ? (await seen(page, RF, slot)).seen : false; r.onGlass = r.seen && /GUARD DOG/.test(r.text || ''); out.men.push(r);
  }
  out.seenStash = out.stash.filter(s => s.seen).length; out.onMen = out.men.filter(m => m.onGlass).map(m => m.name);
  out.total = out.seenStash + out.onMen.length;
  return out;
}
const brief = (v) => v ? { view: v.view, stashSeen: v.seenStash + '/' + v.stash.length, stashState: v.stashState, onMen: v.onMen, hidden: v.stash.filter(s => !s.seen).map(s => s.why).slice(0, 3) } : null;
/* the line the crew screen says (its #said), and whether it is on the glass */
async function said(page, RF) {
  const el = await RF.$('#said'); if (!el) return { text: '', seen: false };
  const text = await el.evaluate(e => (e.innerText || '').replace(/\s+/g, ' ').trim());
  return { text, seen: !!text && (await seen(page, RF, el)).seen };
}
/* DONE the way he presses it: the phone's DONE when the phone carries the crew screen (slices/bohemia_phone.js .crewp .cdone), else
   the screen's own; then the crew screen is gone from the glass */
async function closeCrew(page, RF, profile) {
  const at = await page.evaluate(() => { const b = document.querySelector('#bohphone .crewp .cdone'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
  if (at) await press(page, profile, at.x, at.y);
  else { try { await RF.click('#done', { timeout: 5000 }); } catch (e) {} }
  for (let i = 0; i < 60; i++) { if (!(await rosterFrames(page)).some(x => !/hidden$/.test(x))) break; await sleep(150); } await sleep(600);
}
async function ready(fr) { for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!window.BohemiaMapCamp).catch(() => false)) return true; await sleep(500); } return false; }
/* the first town with a kennel, opened the way the map's arrival opens a town; its settlement frame once its dog stall is in */
async function openKennel(d) {
  const fr = d.fr, nm = await fr.evaluate(() => { const A = townMixAll() || {}; return Object.keys(A).filter(n => A[n] && A[n].shops && A[n].shops.dogs)[0] || null; });
  if (!nm) return { nm: null, SF: null };
  await fr.evaluate((nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); }, nm);
  let SF = null;
  for (let i = 0; i < 160 && !SF; i++) { await sleep(250); SF = d.page.frames().find(f => f.url().indexOf('BOHEMIA_SETTLEMENT_SCREEN') >= 0) || null;
    if (SF && !await SF.evaluate((nm) => { try { const h = window.__THE_DOG_FOR_SALE && __THE_DOG_FOR_SALE(); return !!(h && h.place === nm && window.BohemiaSettlement); } catch (e) { return false; } }, nm).catch(() => false)) SF = null; }
  return { nm, SF };
}
/* THE KENNEL IS A SHOP (DOGS THREE 12/12, rule 630): the dog is a tile on THEIR SHELF. Two ways the shop buys it, both the shop's own:
   twoTaps: one tap on the dog, then TO THE STASH (#buystash): the dog in the stash (the gates that walk stash -> ACCESSORY);
   doubleTap: the shop's double tap: onto the ACCESSORY of the man the compare shows (a man with an empty one first), Battle Brothers' way.
   A busy phone can miss: he tries again, three times at most. */
const DOG_TILE = '#shelfgrid .slot.full';
async function dogTile(d, SF) {
  await SF.evaluate(() => { BohemiaSettlement._sheet('dogs'); }); await sleep(900);
  for (let i = 0; i < 40; i++) { if (await SF.evaluate((sel) => { const b = document.querySelector(sel); if (!b) return false; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!t && b.contains(t); }, DOG_TILE)) break; await sleep(250); }
}
async function buyDog(d, SF, profile, stash) {
  await dogTile(d, SF);
  const before = await SF.evaluate(() => ({ n: (window.__DOG_BOUGHT || {}).n | 0, bats: BohemiaSettlement._bats(), shelf: (__THE_DOG_FOR_SALE({}).dogs || []).length, said: __THE_DOG_FOR_SALE({}).said || null }));
  let got = null, tries = 0, answered = false;
  for (let k = 1; k <= 3 && !got && !answered; k++) {
    const h = await SF.$(DOG_TILE), bx = h && await h.boundingBox(); tries = k;
    if (bx) { const x = bx.x + bx.width / 2, y = bx.y + bx.height / 2; await press(d.page, profile, x, y);
      if (stash) { await sleep(700); await SF.evaluate(() => { const b = document.getElementById('buystash'); if (b) b.scrollIntoView({ block: 'center' }); }); const s = await SF.$('#buystash'), sb = s && await s.boundingBox(); if (sb) await press(d.page, profile, sb.x + sb.width / 2, sb.y + sb.height / 2); }
      else { await sleep(150); await press(d.page, profile, x, y); } }
    await sleep(1500);
    got = await SF.evaluate((b0) => { const b = window.__DOG_BOUGHT; return b && b.n > b0 ? b : null; }, before.n);
    answered = await SF.evaluate((s0) => { const s = __THE_DOG_FOR_SALE({}).said || null; return !!s && s !== s0; }, before.said).catch(() => false);
  }
  const after = await SF.evaluate(() => ({ bats: BohemiaSettlement._bats(), shelf: (__THE_DOG_FOR_SALE({}).dogs || []).length, said: __THE_DOG_FOR_SALE({}).said }));
  return { before, after, got, tries };
}
const twoTaps = (d, SF, profile) => buyDog(d, SF, profile, true);
const doubleTap = (d, SF, profile) => buyDog(d, SF, profile, false);
module.exports = { DOG_TILE, doubleTap, sleep, press, FILES, rosterFrame, rosterFrames, seen, inventory, brief, said, closeCrew, ready, openKennel, twoTaps };
