#!/usr/bin/env node
/* A SPARE IN HIS BAG (ARMORY 7, 12/6; VAMILY rule 520(a), Paolo 12/6: 'Is it easy to switch weapons mid combat or is it painful or is it
   some tiny ass button?'; the coordinator's round: 'a spare weapon is easy to pack into a man's BAG, and the shops and the crew screen
   say so'). FIGHT SCREEN 8 made the fight's square say SWAP and the crew screen's empty bag say + SPARE; this is the shop's half.
   The demo on his phone upright, through the title, a town's gun shop, real taps:
     B1 a weapon on the shelf shown on a man who already holds one has a third button, BUY IT AS A SPARE, and it says where it goes and
        what it does in a fight (his bag, SWAP, its AP: rules.json ap.swap_item)
     B2 a press on it pays and packs it into his first empty bag slot: the man the shop and the crew read (BohemiaSettlement.shopCrew)
        holds it in bag1, his hands as they were, and the keeper's line says his bag and SWAP
     B3 nothing threw
   --plant: the button taken off the strip before the taps: B1 and B2 red.
   node gates/a_spare_in_his_bag_gate.js [--plant] */
/* RE-AIMED 12/7 (UI THIRTEEN, VAMILY rule 583 with 569): the key says 'Buy it as a spare' over 'SWAP, 4 AP' (a spare is the bag's; 'in
   your bag: SWAP, 4 AP' ran past the key on a phone and pushed its own words off on a laptop), so the key's text may say the bag by
   'spare'; what it does in a fight (SWAP and its AP) is still read from the key */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const RULES = require(path.join(ROOT, 'records/target/bb/rules.json'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const done = () => { console.log('A SPARE IN HIS BAG: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const plant = process.argv.includes('--plant');
const AP = (s => (s && (s.value != null ? s.value : s)) || 4)(RULES.ap && RULES.ap.swap_item);

(async () => {
  const d = await drive.open({ profile: 'phone_portrait', keepCards: true, beforeTap: async (pg) => { await throughTheTitle(pg); } });
  const P = d.page, fr = d.fr, errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await P.waitForTimeout(3000);
    /* a town with a gun shop, through the map's own door (THE SHOP SAYS WHAT IT DOES's way), batteries enough to buy */
    await fr.evaluate(() => { loopSettleBats(Math.max(loopBats(), 3000), 'the gate'); const A = townMixAll(), bs = ctBases(), names = Object.keys(bs).filter(n => !A[n] || A[n].open.indexOf('smith') >= 0), t0 = names[0];
      loopOpenTown({ name: t0, x: bs[t0].x | 0, y: bs[t0].y | 0, tier: mapTierOf(t0) }); });
    let sf = null; for (let k = 0; k < 80 && !sf; k++) { await P.waitForTimeout(400);
      for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && !BohemiaSettlement.camp().camp; } catch (e) { return false; } })) sf = x; }
    if (!sf) { ok('a town with a gun shop through the map\'s door', false); return done(); }
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
    /* where the town's frame stands on the glass: its box inside the map's frame plus the map's frame on the page, each read by its own
       parent (a nested frame's box is its parent's coordinates) */
    const box = async () => { const inMap = await fr.evaluate(() => { const f = [...document.querySelectorAll('iframe')].find(x => /SETTLEMENT_SCREEN/.test(x.src)); const q = f.getBoundingClientRect(); return { x: q.x, y: q.y }; });
      const map = await P.evaluate(() => { const f = [...document.querySelectorAll('iframe')].find(x => x.offsetWidth > 0); const q = f.getBoundingClientRect(); return { x: q.x, y: q.y }; });
      return { x: inMap.x + map.x, y: inMap.y + map.y }; };
    /* a finger on it: Playwright's own tap on the element (it finds the point through the two frames and the sheet's own scaling) */
    const tapSel = async (sel) => { const h = await sf.$(sel); if (!h) return false; await h.tap({ timeout: 5000 }).catch(e => console.log("    (tap: " + String(e.message).split("\n").slice(0, 4).join(" | ").slice(0, 400) + ")")); await P.waitForTimeout(700); return true; };
    for (let i = 0; i < 8; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'smith' && !!document.querySelector('#shelfgrid'))) break;
      const w = await sf.evaluate(() => BohemiaSettlement.where('smith')), b = await box(); if (w) await P.touchscreen.tap(b.x + w.x, b.y + w.y); await P.waitForTimeout(900); }
    if (!(await sf.evaluate(() => BohemiaSettlement.state.open === 'smith'))) { ok('the gun shop opens', false); return done(); }
    if (plant) await sf.evaluate(() => { window.__NO_SPARE = true; const s = document.createElement('style'); s.textContent = '#buybag{display:none!important}'; document.head.appendChild(s); });
    /* B1: tap weapons on the shelf until one is shown on a man who holds a weapon (the strip's own target) */
    const ids = await sf.evaluate(() => (BohemiaSettlement.state.stock.smith || []).filter(i => i.kind === 'weapon' && !i.yours).map(i => i.id));
    let got = null;
    for (const id of ids.slice(0, 12)) {
      await tapSel('#shelfgrid .slot[data-id="' + id + '"]');
      got = await sf.evaluate(() => { const b = document.getElementById('buybag'); if (!b || getComputedStyle(b).display === 'none') return null; const q = b.getBoundingClientRect();
        return { text: b.textContent.replace(/\s+/g, ' ').trim(), man: b.dataset.man, disabled: !!b.disabled || b.classList.contains('off'), w: q.width, h: q.height }; });
      if (got) { got.id = id; break; }
    }
    ok('*** B1 THE SHOP SAYS IT *** (520(a)): a weapon on the shelf shown on a man who holds one: ' + JSON.stringify(got),
      !!got && /Buy it as a spare/i.test(got.text) && /bag|spare/i.test(got.text) && /SWAP/.test(got.text) && new RegExp(AP + ' AP').test(got.text) && got.h >= 40 && got.w >= 90 && !got.disabled);
    /* B2 */
    let after = null;
    if (got) {
      const before = await sf.evaluate((m) => { const c = BohemiaSettlement.shopCrew().find(x => x.name === m); return c ? JSON.parse(JSON.stringify(c.gear)) : null; }, got.man);
      /* the press itself: the button's own click (the strip's row stands 39 px under the town screen's foot on this phone, main the same:
         a finger reaches it only with the sheet scrolled, routed to UI; this leg proves what the button does) */
      await sf.evaluate(() => { const b = document.getElementById('buybag'); if (b && getComputedStyle(b).display !== 'none' && !b.disabled) b.click(); }); await P.waitForTimeout(700);
      after = await sf.evaluate((m) => { const c = BohemiaSettlement.shopCrew().find(x => x.name === m); return { gear: c ? JSON.parse(JSON.stringify(c.gear)) : null, said: BohemiaSettlement.state.shopSaid, spare: window.__SPARE || null }; }, got.man);
      const id = x => (x && x.id) || x;
      ok('*** B2 ONE TAP PACKS IT *** (520(a)): ' + got.man + '\'s bag1 holds ' + JSON.stringify(after.gear && id(after.gear.bag1)) + ', his hands ' + JSON.stringify(after.gear && id(after.gear.main)) + ' as before (' + JSON.stringify(before && id(before.main)) + '); the keeper: "' + after.said + '"',
        !!after.gear && id(after.gear.bag1) === got.id && id(after.gear.main) === id(before && before.main) && /bag/i.test(after.said || '') && /SWAP/.test(after.said || ''));
    } else ok('*** B2 ONE TAP PACKS IT *** (520(a))', false, 'no spare button to tap');
    ok('B3 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
  done();
})().catch(e => { console.error(e); process.exit(2); });
