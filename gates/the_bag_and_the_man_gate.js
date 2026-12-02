/* THE BAG AND THE MAN  (UI SIX, 12/2/26; VAMILY rule 508; rules 441, 402 as amended 11/7, 499(h))

   PAOLO 12/2: 'The inventory screen and the character screen are kind of two separate things... you keep trying to have the inventory
   and level up perk choice on the same screen, it should be toggle for real. It's very annoying trying to combine them.'
   Battle Brothers first: its man's screen keeps the man (his body, gear slots and stats) on one side and a TOGGLE on the other between the
   stash and the perk tree.
   THE BUILD (slices/BOHEMIA_ROSTER_SCREEN.html __THE_BAG_AND_THE_MAN__): one button heads the crew screen's panel and flips it, naming the other
   side (LEVEL UP, gold while a level or a perk waits; BAG). BAG: the stash and his numbers. LEVEL UP: his numbers as the raise picks (CHARACTER
   7's raise) and then his perk (takePerk), one at a time, never the stash. The man (his body and his gear) stays in view. A tap on a gear
   slot opens BAG. The phone carries the two as it carries every tab here.

   On the DEMO (upright and on its side) and the ALPHA (upright): the crew screen through the phone's CREW, the selected man given a level
   (BohemiaRoster.levelUp) and a piece put in the stash:
     B1 BAG: one toggle heads the panel, naming the other side (LEVEL UP); the stash's tabs and its piece; his numbers; no raise picks, no perks
     B2 LEVEL UP, one tap: the raise picks on his card, no piece of the stash and none of its tabs; his body and every gear slot clear of
        anything laid over them; the page no taller than the glass
     B3 RAISE THEM: the perks beside him, still no stash; his body clear; the page fits
     B4 his perks taken (one a point): still LEVEL UP, his perks shown; BAG again: the stash back, no perk card
     B5 THE PHONE: its crew page carries the toggle (LEVEL UP on the BAG side, BAG on the other), and a press on it on the phone flips the screen
     B6 from LEVEL UP a tap on one of his gear slots opens BAG
     B7 nothing threw
   PLANTED (the demo upright): LEVEL UP drawing the stash as before (the stash and the level-up on one screen), B2 red.
   node gates/the_bag_and_the_man_gate.js [demo|alpha] [phone_portrait|phone_landscape] [--no-plant] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 420) + ']' : '')); return g; };
const ARGS = process.argv.slice(2);
const RUNS = [['demo', 'phone_portrait'], ['demo', 'phone_landscape'], ['alpha', 'phone_portrait']]
  .filter(r => (!ARGS.some(a => a === 'demo' || a === 'alpha') || ARGS.includes(r[0])) && (!ARGS.some(a => /^phone_/.test(a)) || ARGS.includes(r[1])));

/* in the crew screen's frame: what stands on it */
const READ = () => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width < 1 || r.height < 1 ? null : [r.left, r.top, r.right, r.bottom].map(Math.round); };
  const ov = (a, b) => !!a && !!b && a[0] < b[2] - 0.5 && a[2] > b[0] + 0.5 && a[1] < b[3] - 0.5 && a[3] > b[1] + 0.5;
  const tabs = [...document.querySelectorAll('#viewflip, #tabs button')].map(b => ({ t: b.textContent.trim(), on: b.classList.contains('on'), view: b.dataset.view || null }));
  const body = R(document.querySelector('#card .doll .mid canvas, #card .doll .mid .rbody, #card .doll .mid img, #card .doll .mid .face'));
  const slots = [...document.querySelectorAll('#card .doll .gslot')].map(R).filter(Boolean);
  const over = [R(document.getElementById('levelup')), R(document.querySelector('#card .stats'))].filter(Boolean);
  const covered = over.some(o => ov(o, body) || slots.some(s => ov(o, s)));
  return { tabs, view: (document.getElementById('bag') || {}).dataset ? document.getElementById('bag').dataset.view : null, picks: document.querySelectorAll('#levelup [data-raise]').length,
    stats: !!document.querySelector('#card .stats'), pieces: document.querySelectorAll('#bag .slot').length, perks: document.querySelectorAll('#plist button').length, had: document.querySelectorAll('#phad .pk1').length,
    stashTabs: tabs.filter(t => /^(ALL|WEAPONS|ARMOUR)$/.test(t.t)).length, body: !!body, slots: slots.length, covered, sh: (document.scrollingElement || document.documentElement).scrollHeight, vh: innerHeight };
};

async function walk(page, profile, plant) {
  const tag = page + ' ' + (profile === 'phone_portrait' ? 'upright' : 'on its side');
  console.log('\n' + tag + (plant ? ' PLANTED' : ''));
  let d; const errs = [];
  try {
    d = await drive.open({ profile, alpha: page === 'alpha', noWorker: !!plant, beforeGoto: plant ? async (cdp, pg) => {
      await pg.route(/BOHEMIA_ROSTER_SCREEN\.html/, async route => { const r = await route.fetch(); const b = (await r.text()).replace("if(S.view === 'level'){ var el0 = document.getElementById('bag');", "if(false){ var el0 = document.getElementById('bag');"); await route.fulfill({ response: r, body: b }); });
    } : null });
  } catch (e) { ok(tag + ': the page boots', false, String(e.message).slice(0, 160)); return; }
  const P = d.page, fr = d.fr; P.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases())) break; await P.waitForTimeout(500); }
    await P.waitForTimeout(2500);
    await P.evaluate(() => BohemiaPhone.press('crew'));
    let rf = null; for (let i = 0; i < 80; i++) { rf = P.frames().find(x => /ROSTER_SCREEN/.test(x.url())); if (rf && await rf.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) break; await P.waitForTimeout(250); }
    if (!rf) { ok(tag + ' the crew screen opened', false); return; }
    await P.waitForTimeout(1800);
    await rf.evaluate(() => { const R = BohemiaRosterScreen, S = R.state, m = S.crew[S.sel]; BohemiaRoster.levelUp(m, Math.random);
      const g = m.gear.head || m.gear.body || m.gear.main; if (g) S.bag.push(JSON.parse(JSON.stringify(g))); R.choose(S.sel); });
    await P.waitForTimeout(700);
    const opened = await rf.evaluate(() => BohemiaRosterScreen.state.view);   /* his level waits: the screen follows him to LEVEL UP */
    await rf.evaluate(() => document.querySelector('#viewflip[data-view="bag"]').click()); await P.waitForTimeout(600);
    const tap = async (sel) => { const el = await rf.$(sel); if (!el) return false; const bb = await el.boundingBox(); if (!bb) return false; await P.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await P.waitForTimeout(600); return true; };
    const click = (sel) => rf.evaluate(s => { const e = document.querySelector(s); if (!e) return false; e.click(); return true; }, sel).then(r => P.waitForTimeout(600).then(() => r));
    /* B1 */
    let a = await rf.evaluate(READ);
    const head = a.tabs[0] && a.tabs[0].view;
    ok(tag + ' B1 a waiting level opens LEVEL UP (' + opened + '); BAG tapped: one toggle heads the panel, naming the other side (' + a.tabs.map(t => t.t + (t.on ? '*' : '')).join(' ') + '), the stash\'s tabs and its ' + a.pieces + ' piece(s), his numbers; no picks, no perks',
      opened === 'level' && head === 'level' && a.tabs[0].t === 'LEVEL UP' && a.tabs.filter(t => t.view).length === 1 && a.stashTabs === 3 && a.pieces >= 1 && a.stats && a.picks === 0 && a.perks === 0, JSON.stringify(a));
    /* B5 the phone's crew page carries the two; its LEVEL UP turns the screen */
    const ph = await P.evaluate(() => [...document.querySelectorAll('#bohphone .crewp .ctabs button')].map(b => b.textContent.trim()));
    const pi = ph.indexOf('LEVEL UP');
    if (pi >= 0) await P.evaluate((i) => { const b = document.querySelectorAll('#bohphone .crewp .ctabs button')[i]; b.click(); }, pi);
    await P.waitForTimeout(700);
    a = await rf.evaluate(READ);
    const ph2 = await P.evaluate(() => [...document.querySelectorAll('#bohphone .crewp .ctabs button')].map(b => b.textContent.trim()));
    ok(tag + ' B5 THE PHONE: its crew page carries ' + ph[0] + ', a press on it turns the screen to LEVEL UP, and then it carries ' + ph2[0], ph[0] === 'LEVEL UP' && a.view === 'level' && /^BAG \d+\/\d+$/.test(ph2[0] || ''), JSON.stringify({ ph, ph2, view: a.view }));
    if (a.view !== 'level') await click('#viewflip[data-view="level"]');
    /* B2 */
    a = await rf.evaluate(READ);
    ok(tag + ' B2 LEVEL UP: ' + a.picks + ' raise picks on his card, ' + a.pieces + ' stash pieces and ' + a.stashTabs + ' stash tabs; his body and ' + a.slots + ' gear slots clear; the page ' + a.sh + ' of ' + a.vh,
      a.picks === 8 && a.pieces === 0 && a.stashTabs === 0 && a.body && a.slots >= 6 && !a.covered && a.sh <= a.vh + 1, JSON.stringify(a));
    if (plant) { try { await d.close(); } catch (e) {} return; }
    /* B3 */
    await rf.evaluate(async () => { const ks = [...document.querySelectorAll('#levelup [data-raise]')]; const n = (BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel].rolls[0] || {}).pick || 3;
      for (const b of ks.slice(0, n)) { b.click(); await new Promise(r => setTimeout(r, 120)); } document.getElementById('raise').click(); });
    await P.waitForTimeout(900);
    a = await rf.evaluate(READ);
    ok(tag + ' B3 RAISE THEM: ' + a.perks + ' perks beside him, no stash; his body clear; the page ' + a.sh + ' of ' + a.vh,
      a.view === 'level' && a.perks >= 3 && a.pieces === 0 && a.stashTabs === 0 && a.body && !a.covered && a.sh <= a.vh + 1, JSON.stringify(a));
    /* B4 */
    await rf.evaluate(async () => { for (let k = 0; k < 6 && document.querySelector('#plist button'); k++) {   /* every point he has, one perk each */
      const b = document.querySelector('#plist button'); b.click(); await new Promise(r => setTimeout(r, 300)); const b2 = document.querySelector('#plist button.pklit'); if (b2) b2.click(); await new Promise(r => setTimeout(r, 300)); } });
    await P.waitForTimeout(700);
    const a4 = await rf.evaluate(READ);
    await click('#viewflip[data-view="bag"]');
    const a5 = await rf.evaluate(READ);
    ok(tag + ' B4 his perks taken: LEVEL UP shows his ' + a4.had + ' perk(s); BAG again: the stash back (' + a5.pieces + '), no perk card',
      a4.view === 'level' && a4.had >= 1 && a4.perks === 0 && a5.view === 'bag' && a5.pieces >= 1 && a5.perks === 0 && a5.stashTabs === 3, JSON.stringify({ a4, a5 }));
    /* B6 */
    await click('#viewflip[data-view="level"]');
    const tapped = await tap('#card .doll .gslot[data-slot="main"]');
    const a6 = await rf.evaluate(READ);
    ok(tag + ' B6 from LEVEL UP a tap on his MAIN HAND opens BAG', tapped && a6.view === 'bag' && a6.stashTabs === 3, JSON.stringify({ tapped, view: a6.view }));
    ok(tag + ' B7 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  } catch (e) { ok(tag + ': the walk ran', false, String(e.message).slice(0, 300)); }
  try { await d.close(); } catch (e) {}
}

(async () => {
  for (const [page, prof] of RUNS) await walk(page, prof, false);
  if (!ARGS.includes('--no-plant') && RUNS.some(r => r[0] === 'demo' && r[1] === 'phone_portrait')) {
    const keep = { pass, fail }; pass = 0; fail = 0;
    await walk('demo', 'phone_portrait', true);
    const bit = fail; pass = keep.pass; fail = keep.fail;
    ok('PLANTED: LEVEL UP drawing the stash beside the level-up goes red', bit >= 1, bit + ' red');
  }
  console.log('\nTHE BAG AND THE MAN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
