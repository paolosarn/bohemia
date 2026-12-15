#!/usr/bin/env node
/* ============================================================================
   ONE ROW A GOOD  (STORE FIVE, 12/15/26; VAMILY rule 659 with (f), ask rows 1211, 1212, 1213, 1216, 1217; rules 625, 249, 656)

   PAOLO 12/15, his laptop recording (records/paolo_screens/shop_shake_12_15_26/): 'why when i click on something the whole screen
   like resets and shakes like that bro??? so ass'; 'every good ductape medicine food should have the option to buy 1 or buy the max
   and before you buy the max it confrims'; 'idk why there are two duct tape buttons'; his screen
   records/paolo_screens/PAOLO_NO_STEW_POT_12_15_26.png: 'wtf is this convaluted stew pot requiremnet man'; 'maybe the church wont buy
   it but it doesnt need to have that notification until u get to the church probably'.
   MEASURED BEFORE (his late save, a 1366 x 768 laptop, Caravans' stall with three sacks): one press dropped the sheet's fitted step for
   about a quarter of a second and the rows jumped 32 px and back; tape was two rows; a sack read NO STEW POT greyed outside three towns.

   THE REAL SURFACE: the demo from HIS LATE SAVE (day 52, 44,000 batteries, ten killers; the coordinator's own seeding,
   tools/bohemia_coordinator_late_save_eyes.js), Caravans' stall with three sacks, a bison cut and a copper spool he carries, REAL
   presses (a finger on the phones, a mouse on the laptop), on the phone upright (390 x 844), on its side (844 x 390) and his 1920 x 1080
   widescreen (screen law 17). Every frame of every press is measured.
     S1 *** NOTHING MOVES *** (each glass) BUY 1 twice, BUY MAX and YES, BACK, a sack's SELL 1, SELL ALL and YES, a good's BUY MAX and
        NO: no row, heading or strip moves a tenth of a pixel in any frame, the sheet's scroll is where his thumb left it, its fitted
        step never comes off
     R1 *** ONE ROW A GOOD *** every row's key once; ONE tape row; no row says 'stack'; food, meds, rounds and tape each four keys:
        BUY 1, BUY MAX, SELL (1 or the handful a battery buys), SELL ALL; the three sacks are ONE row, the bison its own
     R2 *** BUY 1 NEVER ASKS *** one tap: one roll, the purse down by the key's price; a double tap is still one roll
     R3 *** BUY MAX ASKS FIRST AND IS THE MOST *** one press asks 'Buy N for P?' in the row and buys nothing; NO buys nothing; YES buys
        N for P: N is the most the purse, the shelf and what he can carry allow (tape: up to Battle Brothers' 150, supply_carry.json),
        and with a purse of 9 batteries it is what 9 buys
     R4 *** SELL ALL ASKS, THEN SELLS ALL *** the sacks: one press asks, YES sells every one for the price it said
     M1 *** MEAT SELLS HERE, NO STEW POT *** at Caravans (no stew pot) the sack's SELL 1 is lit with a price; no word on the sheet says
        STEW or CHURCH
     M2 *** ONLY THE CHURCH SAYS NO *** at the Church's town: no sack row, the keeper's own line refuses it, the bison still sells
     W1 every word the stall's code asks for by id is in slices/bohemia_shop_words.js; no 'NO STEW POT' anywhere in the town screen
     Z  nothing threw
   PLANTED (upright, after the legs): P1 a second tape row put on the sheet -> R1 red; P2 the old shake put back (a press takes the
   fitted step away for 250 ms) -> S1 red; P3 a BUY MAX answered for him -> R3 red; P4 the Church's line written on a Caravans row -> M1 red.
   node gates/one_row_a_good_gate.js [--only up|side|wide] [--no-plant] [--shots DIR]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const ARGS = process.argv.slice(2), ONLY = ARGS.includes('--only') ? ARGS[ARGS.indexOf('--only') + 1] : null, PLANT = !ARGS.includes('--no-plant');
const SHOTS = ARGS.includes('--shots') ? ARGS[ARGS.indexOf('--shots') + 1] : null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); return c; };
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];
const GLASS = [['up', 'phone_portrait'], ['side', 'phone_landscape'], ['wide', 'widescreen']].filter(g => !ONLY || g[0] === ONLY);

/* W1, no browser */
(function words() {
  const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  global.window = global; require(path.join(ROOT, 'slices/bohemia_shop_words.js')); const T = global.BohemiaShopWords.table();
  const ids = new Set(); for (const m of src.matchAll(/\bSW\('([a-z.]+)'/g)) ids.add(m[1]); for (const m of src.matchAll(/\bSWn\('([a-z.]+)'/g)) { ids.add(m[1] + '.one'); ids.add(m[1] + '.many'); }
  for (const m of src.matchAll(/SW\('why\.' \+/g)) ['why.purse', 'why.room', 'why.shelf', 'why.stash'].forEach(x => ids.add(x));
  for (const g of ['food', 'meds', 'rounds', 'tape']) { ids.add('row.' + g); ['n.', 'have.'].forEach(p => { ids.add(p + g + '.one'); ids.add(p + g + '.many'); }); }
  const missing = [...ids].filter(id => !/\.$/.test(id) && !/^(n|have)\.\.(one|many)$/.test(id) && T[id] == null);
  const stew = /['"]NO STEW POT['"]\s*[;:),]/.test(src);
  ok('W1 every word the stall asks for by id is in the words file (' + ids.size + ' ids), no NO STEW POT said by the town screen', !missing.length && !stew, missing.join(', ') + (stew ? ' NO STEW POT is still said' : ''));
})();

async function lateSave(profile) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile, fog: false, engage: false, arm });
  d.errs = []; d.page.on('pageerror', e => d.errs.push(String(e).slice(0, 200)));
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
  await d.fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] })))); try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {} loopSettleBats(44000, 'late save'); }, [HIRES]);
  await d.page.waitForTimeout(2000);
  return d;
}
async function town(d, re) {
  const P = d.page;
  await d.fr.evaluate((re) => { const bs = ctBases(), n = Object.keys(bs).find(k => new RegExp(re, 'i').test(k)) || Object.keys(bs)[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); }, re);
  let sf = null; for (let k = 0; k < 60 && !sf; k++) { await P.waitForTimeout(400);
    for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate((re) => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && new RegExp(re, 'i').test(BohemiaSettlement.state.place.name) && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }, re).catch(() => false)) { sf = x; break; } }
  if (sf) { await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {}); await P.waitForTimeout(1200); }
  return sf;
}
/* his stash as the recording had it: three sacks, a bison cut, a copper spool he paid 22 for at the Remnants */
const STASH = () => { const S = BohemiaSettlement.state; S.stash = S.stash.filter(x => x && x.kind !== 'meat' && !x.gateGood);
  for (let i = 0; i < 3; i++) S.stash.push({ id: 'mystery_meat', kind: 'meat', meat: 'mystery', label: 'people', name: 'meat in a sack, ' + (22 - i) + 'h', kg: 40, fresh: (22 - i) * 60, icon: 'market_icons/g_mystery_meat.png', keep: false, base: 80 });
  S.stash.push({ id: 'meat', kind: 'meat', meat: 'meat', label: 'bison', beast: 'ancient_bison', name: 'bison meat, fresh, 20h', kg: 40, fresh: 1200, icon: 'market_icons/g_game_bag.png', keep: false, base: 200 });
  try { const it = BohemiaStallPrices.tradeItem(BohemiaSettlement.tradeFile(), 'copper_wire', { place: 'Remnants', paid: 22, day: 40 }); if (it) { it.gateGood = 1; S.stash.push(it); } } catch (e) {}
  localStorage.setItem('bohemia.bag.v1', JSON.stringify(S.stash)); return S.stash.length; };
async function openStall(d, sf, mouse) {
  const P = d.page;
  await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }); await P.waitForTimeout(500);
  const w = await sf.evaluate(() => BohemiaSettlement.where('stall')), fb = await (await sf.frameElement()).boundingBox();
  if (mouse) await P.mouse.click(fb.x + w.x, fb.y + w.y); else await P.touchscreen.tap(fb.x + w.x, fb.y + w.y);
  await sf.waitForFunction(() => BohemiaSettlement.state.open === 'stall' && !!document.querySelector('#stallstrip') && document.querySelectorAll('#sbody .act.gr').length >= 4, null, { timeout: 10000 }).catch(() => {});
  await P.waitForTimeout(1500);
  return sf.evaluate(() => BohemiaSettlement.state.open === 'stall');
}
const READ = () => {
  const keys = l => [...l.querySelectorAll('.sk > .sb')].map(b => ({ side: b.dataset.side, cap: (b.querySelector('.cap') || {}).textContent || '', p: b.dataset.p === '' ? null : +b.dataset.p, k: b.dataset.k === '' ? null : +b.dataset.k, off: b.classList.contains('off'), hide: b.style.visibility === 'hidden' }));
  return { rows: [...document.querySelectorAll('#sbody .act.gr')].map(l => ({ key: l.dataset.key, label: (l.querySelector('.stl .stn') || {}).textContent || '', text: l.textContent, asking: l.classList.contains('asking'), q: (l.querySelector('.saskq') || {}).textContent || '', keys: keys(l) })),
    say: (document.querySelector('#sbody .say p') || {}).textContent || '', sheet: (document.getElementById('sbody') || {}).textContent || '', bats: BohemiaSettlement.bats(),
    sup: JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'), sacks: BohemiaSettlement.state.stash.filter(x => x && x.kind === 'meat' && x.meat === 'mystery').length,
    strip: (document.getElementById('stallstrip') || {}).textContent || '', tight: document.getElementById('sheet').classList.contains('ui4-tight') };
};
/* one press, every frame measured: the rows' tops, the sheet's scroll, its count of pieces, its fitted step */
async function press(d, sf, sel, n, mouse) {
  const P = d.page;
  const vis = await sf.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const row = e.closest('.gr') || e, q = row.getBoundingClientRect(); if (q.top < 0 || q.bottom > innerHeight - 4) { row.scrollIntoView({ block: 'center' }); return 'scrolled'; } return 'seen'; }, sel);
  if (!vis) return { missing: sel };
  if (vis === 'scrolled') { await P.waitForTimeout(300); await sf.evaluate(() => new Promise(res => { let last = '', same = 0; const f = () => { const v = [...document.querySelectorAll('#sheet, #sbody')].map(e => e.scrollTop).join('/'); same = v === last ? same + 1 : 0; last = v; if (same >= 6) res(); else requestAnimationFrame(f); }; f(); })); }
  await sf.evaluate(() => { window.__G = []; window.__GON = true; const sh = document.getElementById('sheet');
    const tick = () => { if (!window.__GON) return; const R = [...document.querySelectorAll('#sbody .act.gr, #sbody .slots, #stallstrip')];
      window.__G.push({ tops: R.map(r => Math.round(r.getBoundingClientRect().top * 10) / 10), sc: [...document.querySelectorAll('#sheet, #sbody, #sbody .acts')].map(e => e.scrollTop).join('/'), n: sh.querySelectorAll('*').length, tight: sh.classList.contains('ui4-tight') });
      requestAnimationFrame(tick); }; tick(); });
  const r = await sf.evaluate((sel) => { const q = document.querySelector(sel).getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, sel), fb = await (await sf.frameElement()).boundingBox();
  const x = fb.x + r.x, y = fb.y + r.y;
  if (mouse) { if (n === 2) await P.mouse.dblclick(x, y); else await P.mouse.click(x, y); }
  else for (let i = 0; i < (n || 1); i++) { await P.touchscreen.tap(x, y); if (i + 1 < (n || 1)) await P.waitForTimeout(120); }
  await P.waitForTimeout(700);
  return sf.evaluate(() => { window.__GON = false; const R = window.__G, b = R[0]; let worst = 0; R.forEach(f => f.tops.forEach((t, i) => { worst = Math.max(worst, Math.abs(t - (b.tops[i] == null ? t : b.tops[i]))); }));
    return { frames: R.length, worst: Math.round(worst * 10) / 10, scrolls: [...new Set(R.map(f => f.sc))].length, counts: [...new Set(R.map(f => f.n))].length, tightOff: R.some(f => f.tight !== b.tight) }; });
}
const S1_STEPS = [
  ['#sbody .act.gr[data-key="tape1"] .sb[data-side=buy]', 2], ['#sbody .act.gr[data-key="tape1"] .sb[data-side=buymax]', 1], ['#sbody .act.gr[data-key="tape1"] .sa.yes', 1, 400],
  ['#sbody .act.gr[data-key="tape1"] .sb[data-side=sell]', 1], ['#sbody .act.gr[data-key="meat:mystery"] .sb[data-side=sell]', 1], ['#sbody .act.gr[data-key="meat:mystery"] .sb[data-side=sellall]', 1],
  ['#sbody .act.gr[data-key="meat:mystery"] .sa.yes', 1, 400], ['#sbody .act.gr.tgline:not(.kitline)[data-made="1"] .sb[data-side=buymax]', 1], ['#sbody .act.gr.tgline:not(.kitline)[data-made="1"] .sa.no', 1, 400]];
async function shakeLeg(d, sf, mouse, tag) {
  const out = [];
  for (const [sel, n, wait] of S1_STEPS) { if (wait) await d.page.waitForTimeout(wait); const r = await press(d, sf, sel, n, mouse); out.push({ sel: sel.replace('#sbody .act.gr', '').replace(/ \.s[ab].*?(\[data-side=(\w+)\]|\.(yes|no))/, ' $2$3'), r }); }
  const bad = out.filter(o => o.r.missing || o.r.worst > 0 || o.r.scrolls > 1 || o.r.tightOff).map(o => o.sel + ' ' + JSON.stringify(o.r));
  return { out, bad };
}

(async () => {
  for (const [tag, profile] of GLASS) {
    const mouse = profile === 'widescreen';
    console.log('== ' + tag + ' (' + profile + ')');
    let d = null;
    try {
      d = await lateSave(profile);
      const sf = await town(d, 'caravan');
      if (!ok('a town (Caravans) from his late save on ' + tag, !!sf)) { await d.close(); continue; }
      await sf.evaluate(STASH);
      ok('the stall opens on ' + tag, await openStall(d, sf, mouse));
      const A = await sf.evaluate(READ);
      if (SHOTS) await d.page.screenshot({ path: path.join(SHOTS, tag + '_open.png') });
      /* R1 */
      const keys = A.rows.map(r => r.key), dup = keys.filter((k, i) => keys.indexOf(k) !== i), tapeRows = A.rows.filter(r => /tape/i.test(r.label));
      const four = ['food', 'meds', 'rounds', 'tape1'].map(k => A.rows.find(r => r.key === k)).filter(Boolean);
      const fourOk = four.length === 4 && four.every(r => r.keys.length === 4 && /^BUY 1$/.test(r.keys[0].cap) && /^BUY MAX$/.test(r.keys[1].cap) && /^SELL \d+$/.test(r.keys[2].cap.replace(/\s+/g, ' ').trim()) && /^SELL ALL$/.test(r.keys[3].cap) && r.keys.every(k => !k.hide));
      ok('R1 *** ONE ROW A GOOD *** (' + tag + ': ' + A.rows.map(r => r.key).join(', ') + ')', !dup.length && tapeRows.length === 1 && !A.rows.some(r => /stack/i.test(r.text)) && fourOk
        && A.rows.filter(r => r.key === 'meat:mystery').length === 1 && A.rows.some(r => r.key === 'meat:ancient_bison'), 'dup ' + dup.join(',') + '; tape rows ' + tapeRows.length + '; four ' + JSON.stringify(four.map(r => r.keys.map(k => k.cap))));
      /* S1 */
      const sh = await shakeLeg(d, sf, mouse, tag);
      ok('S1 *** NOTHING MOVES *** (' + tag + ', ' + sh.out.length + ' presses: ' + sh.out.map(o => o.sel + ' ' + (o.r.missing ? 'MISSING' : o.r.worst + 'px/' + o.r.frames + 'f' + (o.r.scrolls > 1 ? ' SCROLLED' : '') + (o.r.tightOff ? ' STEP OFF' : ''))).join('; ') + ')', !sh.bad.length, sh.bad.join(' | ').slice(0, 600));
      if (tag === 'up') {
        /* R2 BUY 1 */
        await openStall(d, sf, mouse);
        const b0 = await sf.evaluate(READ), t0 = b0.sup.tape | 0, p1 = b0.rows.find(r => r.key === 'tape1').keys[0].p;
        await press(d, sf, '#sbody .act.gr[data-key="tape1"] .sb[data-side=buy]', 1, mouse);
        const b1 = await sf.evaluate(READ);
        await press(d, sf, '#sbody .act.gr[data-key="tape1"] .sb[data-side=buy]', 2, mouse);
        const b2 = await sf.evaluate(READ), p2 = b1.rows.find(r => r.key === 'tape1').keys[0].p;
        ok('R2 *** BUY 1 NEVER ASKS *** (one tap: tape ' + t0 + ' -> ' + (b1.sup.tape | 0) + ', purse -' + (b0.bats - b1.bats) + ' of ' + p1 + ', asking ' + b1.rows.some(r => r.asking) + '; a double tap: ' + (b1.sup.tape | 0) + ' -> ' + (b2.sup.tape | 0) + ')',
          (b1.sup.tape | 0) === t0 + 1 && b0.bats - b1.bats === p1 && !b1.rows.some(r => r.asking) && (b2.sup.tape | 0) === (b1.sup.tape | 0) + 1 && b1.bats - b2.bats === p2);
        /* R3 BUY MAX */
        const carry = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/supply_carry.json'), 'utf8')).carry.value.tape;
        const m0 = await sf.evaluate(READ), mk = m0.rows.find(r => r.key === 'tape1').keys[1];
        await press(d, sf, '#sbody .act.gr[data-key="tape1"] .sb[data-side=buymax]', 1, mouse);
        const m1 = await sf.evaluate(READ), row1 = m1.rows.find(r => r.key === 'tape1');
        await d.page.waitForTimeout(400); await press(d, sf, '#sbody .act.gr[data-key="tape1"] .sa.no', 1, mouse);
        const m2 = await sf.evaluate(READ);
        await press(d, sf, '#sbody .act.gr[data-key="tape1"] .sb[data-side=buymax]', 1, mouse); await d.page.waitForTimeout(400);
        await press(d, sf, '#sbody .act.gr[data-key="tape1"] .sa.yes', 1, mouse);
        const m3 = await sf.evaluate(READ);
        const asked = row1.asking && new RegExp('Buy ' + mk.k + ' for ' + mk.p + ' batter').test(row1.q);
        ok('R3a *** BUY MAX ASKS FIRST *** ("' + row1.q + '"; nothing bought on the press: tape ' + (m0.sup.tape | 0) + ' -> ' + (m1.sup.tape | 0) + '; NO: ' + (m2.sup.tape | 0) + ')', asked && (m1.sup.tape | 0) === (m0.sup.tape | 0) && m1.bats === m0.bats && (m2.sup.tape | 0) === (m0.sup.tape | 0) && !m2.rows.some(r => r.asking));
        ok('R3b *** YES BUYS THE MOST HE CAN CARRY *** (' + mk.k + ' for ' + mk.p + ': tape ' + (m0.sup.tape | 0) + ' -> ' + (m3.sup.tape | 0) + ' of a carry of ' + carry + ', purse -' + (m0.bats - m3.bats) + ')', (m3.sup.tape | 0) === carry && (m3.sup.tape | 0) - (m0.sup.tape | 0) === mk.k && m0.bats - m3.bats === mk.p);
        /* R3c the purse: 9 batteries, meds */
        await sf.evaluate(() => { const S = BohemiaSettlement.state, b = BohemiaSettlement.bats(); BohemiaPurse.debit(S.purse, 'electricity', b - 9, 'gate: a thin purse', S.place.name, S.day); });
        await openStall(d, sf, mouse);
        const q0 = await sf.evaluate(READ), mm = q0.rows.find(r => r.key === 'meds').keys[1], one = q0.rows.find(r => r.key === 'meds').keys[0].p;
        await press(d, sf, '#sbody .act.gr[data-key="meds"] .sb[data-side=buymax]', 1, mouse); await d.page.waitForTimeout(400);
        await press(d, sf, '#sbody .act.gr[data-key="meds"] .sa.yes', 1, mouse);
        const q1 = await sf.evaluate(READ);
        ok('R3c *** A THIN PURSE BUYS WHAT IT CAN *** (9 batteries, a dose at ' + one + ': BUY MAX ' + mm.k + ' for ' + mm.p + '; meds ' + (q0.sup.meds | 0) + ' -> ' + (q1.sup.meds | 0) + ', purse ' + q0.bats + ' -> ' + q1.bats + ')',
          q0.bats === 9 && mm.k >= 1 && mm.p <= 9 && (q1.sup.meds | 0) - (q0.sup.meds | 0) === mm.k && q0.bats - q1.bats === mm.p && q1.rows.find(r => r.key === 'meds').keys[1].off);   /* the most: after it, not one more */
        await sf.evaluate(() => { const S = BohemiaSettlement.state; BohemiaPurse.credit(S.purse, 'electricity', 44000, 'gate: back', S.place.name, S.day); });
        /* R4 SELL ALL + M1 */
        await sf.evaluate(STASH); await openStall(d, sf, mouse);
        const s0 = await sf.evaluate(READ), sack = s0.rows.find(r => r.key === 'meat:mystery'), all = sack && sack.keys[3];
        const noWord = !/STEW|CHURCH/i.test(s0.rows.map(r => r.text).join(' ')) && !/NO STEW POT/i.test(s0.sheet);
        ok('M1 *** MEAT SELLS HERE, NO STEW POT *** (Caravans, no stew pot: the sack\'s SELL 1 ' + (sack && sack.keys[2].p) + ', lit ' + !!(sack && !sack.keys[2].off) + '; STEW or CHURCH on a row: ' + !noWord + ')', !!sack && !sack.keys[2].off && sack.keys[2].p >= 1 && noWord);
        await press(d, sf, '#sbody .act.gr[data-key="meat:mystery"] .sb[data-side=sellall]', 1, mouse);
        const s1 = await sf.evaluate(READ); await d.page.waitForTimeout(400);
        await press(d, sf, '#sbody .act.gr[data-key="meat:mystery"] .sa.yes', 1, mouse);
        const s2 = await sf.evaluate(READ);
        ok('R4 *** SELL ALL ASKS, THEN SELLS ALL *** ("' + (s1.rows.find(r => r.key === 'meat:mystery') || {}).q + '"; sacks ' + s0.sacks + ' -> ' + s1.sacks + ' -> ' + s2.sacks + ', purse +' + (s2.bats - s0.bats) + ' of ' + (all && all.p) + ')',
          !!all && all.k === 3 && s1.sacks === 3 && (s1.rows.find(r => r.key === 'meat:mystery') || {}).asking && s2.sacks === 0 && s2.bats - s0.bats === all.p && !!s2.rows.find(r => r.key === 'meat:mystery'));
        /* M2 the Church */
        await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); });
        const cf = await town(d, '^church');
        if (cf) { await cf.evaluate(STASH); await openStall(d, cf, mouse); }
        const C = cf ? await cf.evaluate(READ) : null;
        if (SHOTS && cf) await d.page.screenshot({ path: path.join(SHOTS, tag + '_church.png') });
        ok('M2 *** ONLY THE CHURCH SAYS NO *** (' + (C ? 'the keeper: "' + C.say + '"; rows ' + C.rows.map(r => r.key).join(', ') : 'no Church town') + ')', !!C && !C.rows.some(r => r.key === 'meat:mystery') && /Not here/.test(C.say) && C.rows.some(r => r.key === 'meat:ancient_bison' && !r.keys[2].off));
        if (PLANT && cf) {
          /* back to Caravans for the planted reds */
          await cf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); });
          const pf = await town(d, 'caravan'); await pf.evaluate(STASH); await openStall(d, pf, mouse);
          /* P1 a second tape row */
          await pf.evaluate(() => { const r = document.querySelector('#sbody .act.gr[data-key="tape1"]'), c = r.cloneNode(true); c.dataset.key = 'tape20'; c.querySelector('.stl .stn').textContent = 'A stack of tape, 20 rolls'; r.after(c); });
          const X1 = await pf.evaluate(READ), t1 = X1.rows.filter(r => /tape/i.test(r.label));
          ok('P1 PLANTED: two tape rows -> R1 goes red (' + t1.length + ' tape rows)', t1.length === 2 && X1.rows.some(r => /stack/i.test(r.text)));
          await openStall(d, pf, mouse);
          /* P2 the old shake: a press takes the fitted step away for 250 ms */
          await pf.evaluate(() => { document.getElementById('sbody').addEventListener('click', () => { const L = [...document.querySelectorAll('#sbody .act.gr')]; L.forEach(l => { l.style.setProperty('padding-top', '16px', 'important'); }); setTimeout(() => L.forEach(l => { l.style.removeProperty('padding-top'); }), 250); }, true); });   /* what the dropped step did: every row 4 px a side taller for a quarter second */
          const X2 = await press(d, pf, '#sbody .act.gr[data-key="tape1"] .sb[data-side=buy]', 1, mouse);
          ok('P2 PLANTED: the old shake put back -> S1 goes red (' + X2.worst + ' px)', X2.worst > 0);
          await openStall(d, pf, mouse);
          /* P3 a BUY MAX answered for him */
          await pf.evaluate(() => { document.getElementById('sbody').addEventListener('click', (e) => { if (e.target.closest('.sb[data-side=buymax]')) setTimeout(() => { const y = document.querySelector('#sbody .act.gr.asking .sa.yes'); if (y) { BohemiaSettlement.state.stallAsk.at = -1e9; y.click(); } }, 0); }); });
          const y0 = await pf.evaluate(READ); await press(d, pf, '#sbody .act.gr[data-key="meds"] .sb[data-side=buymax]', 1, mouse); const y1 = await pf.evaluate(READ);
          ok('P3 PLANTED: a BUY MAX answered for him -> R3a goes red (meds ' + (y0.sup.meds | 0) + ' -> ' + (y1.sup.meds | 0) + ' before any YES of his)', (y1.sup.meds | 0) !== (y0.sup.meds | 0));
          await openStall(d, pf, mouse);
          /* P4 the Church's line on a Caravans row */
          await pf.evaluate(() => { const s = document.querySelector('#sbody .act.gr[data-key="meat:mystery"] .stl small'); if (s) s.textContent = "THE CHURCH WON'T TOUCH IT"; });
          const X4 = await pf.evaluate(READ);
          ok('P4 PLANTED: the Church\'s line on a Caravans row -> M1 goes red', /STEW|CHURCH/i.test(X4.rows.map(r => r.text).join(' ')));
        }
      }
      ok('Z nothing threw (' + tag + ')', !d.errs.length, d.errs.join(' | '));
    } catch (e) { ok('the ' + tag + ' walk ran', false, String(e).slice(0, 400)); }
    try { if (d) await d.close(); } catch (e) {}
  }
  console.log('ONE ROW A GOOD: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
