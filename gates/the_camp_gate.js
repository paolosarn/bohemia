/* THE CAMP GATE (RUN TWO [the camp and the retinue], VAMILY rule 151(d), 10/25/26).
   PAOLO 10/24: 'if you want time to speed along, there should be a camp button: wherever you're posted up you make a camp and
   upgrade your camp; depending on what tile you're on it shows up on that street tile, kind of like the settlement menu, with the
   cabin and all your members; and you can hire people to join you, Battle Brothers calls it a retinue'.
   WHY THIS WALKS THE DEMO: rule 150(d), on the surface he plays; every press below is a real finger.
     C1 the HEAL app (the camp's door since rules 212 and 226, UI TWO 10/26) stands on the phone on the map, a thumb wide, nothing over it
     C2 *** A TAP MAKES CAMP *** the screen opens with the clock on its bar and BREAK CAMP: every man of the company in his camp (the
        marker's own list; where in it is CAMP TWO's, rule 259), your lead in it, the tent, the retinue and the cart, and nothing of a
        town (no keeper, crowd, walker)
     C3 the clock runs an hour a beat while the camp stands, and the night is billed on it (the batteries go down by the bill)
     C4 THE RETINUE: with no clout nobody follows (no place open, every hire shut); with the clout of a first place, a real tap
        takes the scout on: his price is paid, and the map's road time is the scout's (15 percent less a block)
     C5 THE CART: a real tap buys the first step, the stash holds Battle Brothers' 99 and its Cart's 27 (126; RE-AIMED 12/15 BY CART ONE, rule 656(a), it read 48), the crew screen's bag says so
     C6 RE-AIMED 10/26 BY CAMP to rule 267(a) (Paolo 10/26: 'when I click the camp button it wants to stop having me in camp mode, I
        hate that, unless an enemy pulls up on me'): a hunting crew held two blocks off does NOT break the camp; one of his men says who
        and how far in the camp, and the map keeps them. (It read: 'a hunting crew two blocks off breaks the camp and the map shows
        them'; the rule struck that.)
     C7 BREAK CAMP (a real tap) closes it and the clock stops; the plate is back (UI TWO, rule 286(b): no button twice, so in the game
        BREAK CAMP is the phone's HEAL pressed at camp, the camp's own BREAK CAMP is off the glass; the town's page alone keeps it.
        RE-AIMED BY CAMP: the camp still stands after C6, so the break is pressed in it; it read: the HEAL app tapped first to make a
        camp again)
     C8 nothing threw
   node gates/the_camp_gate.js */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const done = () => { console.log('=== THE CAMP GATE: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };

(async () => {
  let d;
  try { d = await drive.open({ keepCards: true, beforeTap: async (p) => { await throughTheTitle(p); } }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 160) + ']', false); return done(); }
  const p = d.page, fr = d.fr, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  try {
    await p.waitForTimeout(3000);
    await fr.evaluate(() => { try { localStorage.removeItem('bohemia.renown.v1'); localStorage.removeItem('bohemia.camp.v1'); } catch (e) {} });
    /* the camp's sheet redraws on the beat (about twice a second, on main too), so a handle can be a button the sheet has just replaced:
       the button is found again and pressed at once, up to four tries (UI TWO 10/26: C5's 'Your company' raced the redraw) */
    const tapEl = async (frame, sel) => { for (let k = 0; k < 4; k++) { const h = await frame.$(sel); if (!h) return false;
        let r = await h.boundingBox(); const V = p.viewportSize();
        /* RE-AIMED 10/26 BY RUN TWO ([the town fits the screen], rule 213): the sheet stands above the phone's band and scrolls, so a row
           can be on the glass but scrolled out of its own sheet; it is brought into the sheet first, the way his thumb would */
        const clipped = await h.evaluate(e => { let a = e.parentElement; const q = e.getBoundingClientRect(); while (a && a !== document.body) { const s = getComputedStyle(a); if (/(auto|scroll|hidden)/.test(s.overflowY)) { const o = a.getBoundingClientRect(); if (q.top < o.top || q.bottom > o.bottom) return true; } a = a.parentElement; } return false; }).catch(() => false);
        if (r && (clipped || r.y < 0 || r.y + r.height > V.height)) { await h.scrollIntoViewIfNeeded().catch(() => {}); r = await h.boundingBox(); }
        if (r) { await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); return true; }
        await p.waitForTimeout(120); }
      return false; };
    /* ---- C1 ---- RE-AIMED 10/26 BY UI TWO (rules 212(b), 226(c)): the CAMP plate is the phone's HEAL app now, in his corner on
       the phone the shell draws over the map; the leg keeps what it protects: shown on the map, a thumb wide, nothing over it */
    const HEAL = '#bohphone .app[data-app=heal]';
    await p.waitForFunction((s) => { const b = document.querySelector(s); return !!b && b.getBoundingClientRect().width > 0 && document.getElementById('bohphone').classList.contains('on'); }, HEAL, { timeout: 15000 }).catch(() => {});
    const c1 = await p.evaluate((s) => { const b = document.querySelector(s); if (!b) return null; const r = b.getBoundingClientRect();
      const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { shown: getComputedStyle(b).display !== 'none' && r.width > 0, w: Math.round(r.width), h: Math.round(r.height), mark: !!b.querySelector('img[src*="app_heal"]'), label: b.getAttribute('aria-label') || '', top: !!e && (e === b || b.contains(e)) }; }, HEAL);
    ok('C1 the HEAL app (the camp, rule 226) stands on the phone on the map, a thumb wide, nothing over it', !!c1 && c1.shown && c1.w >= 44 && c1.h >= 44 && c1.mark && /heal/i.test(c1.label) && c1.top, JSON.stringify(c1));   /* 232(b): the cross in its ring, no word on it */
    /* ---- C2 ---- */
    const before = await fr.evaluate(() => ({ min: T.day * 1440 + T.min, bats: loopBats(), men: mapCrewLooks().length }));
    /* RE-AIMED 11/22 BY CAMP FOUR (VAMILY rule 472(a)(d)): every camp is set up before an hour runs, and its clock STOPS when his men are
       whole (the demo's company starts whole). C3 measures the hours and the bill while the clock runs, so the stop is held off on this
       page (campDone, as MOTION 3's gates hold it) and C3 counts from the end of the camp's set-up. The stop is THE CAMP WAITS FOR HIM's. */
    await fr.evaluate(() => { if (!window.__GATE_HELD && typeof campDone === 'function') { window.__GATE_HELD = campDone; campDone = function () { return false; }; } });
    await tapEl(p.mainFrame(), HEAL);
    let sf = null;
    for (let k = 0; k < 40 && !sf; k++) { await p.waitForTimeout(300);
      for (const x of p.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.camp().camp && BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) { sf = x; break; } }
    if (!sf) { ok('C2 a tap makes camp', false, 'no camp screen'); return done(); }
    await sf.waitForFunction(() => { const l = BohemiaSettlement.lead(); return !!l.drawn; }, null, { timeout: 10000 }).catch(() => {});
    /* CAMP TWO 10/26 (rule 260: the camp screen is his own camp): the fire is his camp's own (engine/bohemia_camp_life.js), his men stand
       where their condition puts them in it (rule 259), not in one ring, and the camp's doors are more than three (the fire, a tent
       a pair, the cart, the seats); the leg reads all of that from the camp's own call */
    const c2 = await sf.evaluate(() => { const S = BohemiaSettlement, F = S.folk(), l = S.lead(), fire = (window.BohemiaCampLook && BohemiaCampLook.state().fire) || (window.BohemiaCampLife ? BohemiaCampLife.FIRE : { x: 945, y: 786 });
      return { name: document.getElementById('pname').textContent, leave: document.getElementById('leave').textContent, order: S.order(), men: F.length, all: F.every(p => p.campMan),
        round: F.every(p => Math.hypot((p.x - fire.x) / 2.1, p.y - fire.y) < 420), lead: l.look, leadAt: Math.round(Math.hypot((l.x - fire.x) / 2.1, l.y - fire.y)), busy: S.busy().length, drawn: l.drawn }; });
    ok('C2 a tap makes camp: the clock on the bar and BREAK CAMP, every man of the company round the fire, your lead at it, the tent, the retinue and the cart, nothing of a town',
      /^DAY \d+  \d\d:\d\d$/.test(c2.name) && c2.leave === 'BREAK CAMP' && ['tent', 'retinue', 'cart'].every(k => c2.order.indexOf(k) >= 0) && c2.men === before.men && c2.all && c2.round && c2.lead === 'you' && c2.leadAt < 420 && c2.busy === 0 && !!c2.drawn,
      JSON.stringify(c2) + ' (the marker holds ' + before.men + ')');
    if (process.env.BOHEMIA_SHOT_DIR) await p.screenshot({ path: path.join(process.env.BOHEMIA_SHOT_DIR, 'camp.png') });
    /* ---- C3 ---- */
    const n0 = await fr.evaluate(() => (window.__BILL_NIGHTS | 0));
    for (let k = 0; k < 160; k++) { const stg = await fr.evaluate(() => { try { return BohemiaMapCamp.on() && !!BohemiaMapCamp.state().setting; } catch (e) { return false; } }).catch(() => false); if (!stg) break; await p.waitForTimeout(250); }   /* rule 472(d): from the set-up's end */
    await p.waitForTimeout(6000);
    const c3 = await fr.evaluate((b) => ({ hours: Math.round((T.day * 1440 + T.min - b.min) / 60), nights: (window.__BILL_NIGHTS | 0), bats: loopBats(), last: window.__BILL && window.__BILL.last }), before);
    let c3b = c3; for (let k = 0; k < 30 && c3b.nights === n0; k++) { await p.waitForTimeout(500); c3b = await fr.evaluate((b) => ({ hours: Math.round((T.day * 1440 + T.min - b.min) / 60), nights: (window.__BILL_NIGHTS | 0), bats: loopBats(), last: window.__BILL && window.__BILL.last }), before); }
    ok('C3 the clock runs an hour a beat while the camp stands, and the night is billed on it',
      c3.hours >= 10 && c3b.nights > n0 && !!c3b.last && c3b.bats <= before.bats - (c3b.last.paid | 0) + 1,
      c3.hours + ' hours in 6 s; ' + (c3b.nights - n0) + ' night billed, ' + (c3b.last && c3b.last.paid) + ' paid, ' + before.bats + ' -> ' + c3b.bats + ' batteries');
    /* ---- C4 the retinue ---- */
    const openIn = async (k) => { await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }); await p.waitForTimeout(300);
      const box = await (await sf.frameElement()).boundingBox(), w = await sf.evaluate((k) => BohemiaSettlement.where(k), k); if (w) await p.touchscreen.tap(box.x + w.x, box.y + w.y); await p.waitForTimeout(600); };
    await openIn('retinue');
    const c4a = await sf.evaluate(() => ({ open: BohemiaSettlement.state.open, line: (document.querySelector('#sbody .gridh') || {}).textContent, hires: [].map.call(document.querySelectorAll('#sbody .campf'), r => ({ id: r.dataset.id, shut: !!(r.querySelector('button.act') || {}).disabled })) }));
    await fr.evaluate(() => { BohemiaRenown.add(300, 'the gate: the clout of a first place', 'gate:camp'); loopSettleBats(loopBats() + 400, 'the gate'); });
    await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await p.waitForTimeout(700);   /* the next beat syncs the purse */
    await openIn('retinue');
    const batsBefore = await fr.evaluate(() => loopBats());
    const tapped = await tapEl(sf, '#sbody .campf[data-id="scout"] button.act');
    await p.waitForTimeout(800);
    const c4 = await fr.evaluate((b0) => ({ followers: Object.keys(CT_FOLLOWERS), mult: BohemiaFollowers.travelMultiplier(CT_FOLLOWERS), paid: b0 - loopBats(), state: BohemiaMapCamp.state() }), batsBefore);
    ok('C4 THE RETINUE: no clout, no place and every hire shut; with a first place a real tap takes the scout on, his price paid, the map\'s road time is his',
      c4a.open === 'retinue' && /0 OF 0/.test(c4a.line || '') && c4a.hires.length >= 3 && c4a.hires.every(h => h.shut) && tapped && c4.followers.indexOf('scout') >= 0 && c4.mult === 0.85 && c4.paid >= 240 && c4.paid <= 260 + 12,
      'first: ' + c4a.line + ' / ' + c4a.hires.map(h => h.id + (h.shut ? ' shut' : ' open')).join(', ') + '; then: ' + c4.followers.join(',') + ' x' + c4.mult + ', paid ' + c4.paid);
    /* ---- C5 the cart ---- */
    await fr.evaluate(() => { try { if (loopBats() < 600) loopSettleBats(600, 'gate'); } catch (e) {} });   /* RE-AIMED 12/15 BY CART ONE (rule 656(a)): the first step is Battle Brothers' Cart, 5,000 crowns, 500 batteries */
    await openIn('cart');
    const t5 = await tapEl(sf, '#sbody .acts button.act');
    await p.waitForTimeout(600);
    const c5 = await sf.evaluate(() => ({ slots: BohemiaSettlement.camp().bagSlots, store: BohemiaCamp.stashSlots(), line: (document.querySelector('#sbody .gridh') || {}).textContent }));
    let rosterBag = null;   /* CAMP 10/26 (the camp moved under CAMP, rule 226): the crew screen's bag reads 'STASH n/48' now (it read 'YOUR BAG'), both are read */
    /* the bar's CREW is folded away on this screen now (0 x 0; the phone carries CREW, rule 212): the camp's own way in is THE TENT's
       'Your company' (CAMP 10/26) */
    const crewShown = await sf.evaluate(() => { const b = document.getElementById('crew'), r = b && b.getBoundingClientRect(); return !!r && r.width > 4 && r.height > 4; });
    const toCrew = crewShown ? await tapEl(sf, '#crew') : (await openIn('tent'), await tapEl(sf, '#sbody .acts button.act'));
    if (toCrew) { await p.waitForTimeout(1500);
      const rf = p.frames().find(x => /ROSTER_SCREEN/.test(x.url()));
      if (rf) { rosterBag = await rf.evaluate(() => (document.body.innerText.match(/(?:YOUR BAG|STASH)\s+\d+\s*\/\s*(\d+)/) || [])[1] || null).catch(() => null);
        const dn = await rf.$('#done') || await rf.$('button'); if (dn) await rf.evaluate(() => { const b = document.getElementById('done'); if (b) b.click(); }); await p.waitForTimeout(500); } }
    const want5 = await sf.evaluate(() => BohemiaCamp.baseSlots() + 27);   /* RE-AIMED 12/15 BY CART ONE (rule 656(a)): Battle Brothers' 99 (the origin's own) and its Cart's 27 (it read 48: 36 and 12) */
    ok('C5 THE CART: a real tap buys the first step, the stash holds ' + want5 + ', and the crew screen\'s bag says so', t5 && want5 >= 108 && c5.slots === want5 && c5.store === want5 && rosterBag === String(want5), JSON.stringify(c5) + ' crew screen bag of ' + rosterBag);
    /* ---- C6 a hunting crew two blocks off: a warning, the camp stands (rule 267(a)) ---- */
    await fr.evaluate(() => { const at = [city.x + 2, city.y], h = { id: 'hunt:gate', ev: { id: 'gate' }, name: 'THE GATE\'S CREW', arch: 'human', count: 3, made: performance.now() };
      Object.defineProperty(h, 'at', { get: () => at.slice(), set: () => {}, enumerable: true }); Object.defineProperty(h, 'steps', { get: () => 0, set: () => {}, enumerable: true });   /* held two blocks off */
      window.__CAMP_WARNED = []; HUNT = h; });
    await p.waitForTimeout(1500);
    const c6 = await fr.evaluate(() => ({ camp: BohemiaMapCamp.state(), shown: !!(LOOP.frame && LOOP.frame.style.display === 'block'), hunt: !!HUNT, warned: (window.__CAMP_WARNED || []).map(w => w.dist + ' ' + w.who) }));
    const said6 = await sf.evaluate(() => window.__CAMP_WARN ? window.__CAMP_WARN.line : null).catch(() => null);
    ok('C6 a hunting crew two blocks off does not break the camp (rule 267(a)): one of his men says who and how far in the camp, and the map keeps them',
      c6.camp.on && c6.shown && c6.hunt && c6.warned.length === 1 && /THE GATE'S CREW/.test(said6 || '') && /Two blocks off/.test(said6 || ''), JSON.stringify(Object.assign(c6, { said: said6 })));
    await fr.evaluate(() => { HUNT = null; });
    /* ---- C7 BREAK CAMP ---- */
    await p.waitForTimeout(800);
    const c7top = await p.evaluate((s) => { const b = document.querySelector(s), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && (e === b || b.contains(e)); }, HEAL);
    /* rule 286(b): the camp's BREAK CAMP is the phone's HEAL now (one press, one action); the camp's own button when the phone is not
       up. The camp still stands after C6 (rule 267(a)), so this press breaks it */
    const brk = (await p.evaluate(() => document.documentElement.classList.contains('boh-phone-on'))) ? await tapEl(p.mainFrame(), HEAL) : await tapEl(sf, '#leave');
    await p.waitForTimeout(800);
    const m0 = await fr.evaluate(() => T.day * 1440 + T.min); await p.waitForTimeout(2000);
    const c7 = Object.assign(await fr.evaluate((m0) => ({ on: BohemiaMapCamp.on(), moved: T.day * 1440 + T.min - m0, why: window.__CAMP && window.__CAMP.why }), m0),
      { plate: await p.evaluate((s) => { const b = document.querySelector(s); return b && !b.classList.contains('off') && (b.querySelector('.lab') || {}).textContent === 'HEAL' ? 'heal' : 'none'; }, HEAL) });
    ok('C7 with the line about them on the map the HEAL app is still on top; BREAK CAMP (a real tap) closes a camp and the clock stops; HEAL is back', c7top && brk && !c7.on && c7.moved === 0 && c7.plate !== 'none' && c7.why === 'left', JSON.stringify(c7));
  } catch (e) { ok('the camp ran [' + String(e.message).slice(0, 200) + ']', false); }
  ok('C8 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  try { await d.close(); } catch (e) {}
  done();
})();
