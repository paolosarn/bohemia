/* ==========================================================================
   EVERY LOT GIVES A TURN  (SCAVENGE TWO, 12/14/26; ask row 1174(b))

   PAOLO 12/14, on his laptop in Homeless: 'i try to search the lot which the minigame broke bc it didnt allow me to play it just
   booted me out idk maybe there was nothing to scavenge'.

   THE RULE: SEARCH THE LOT always gives him the game, and he gets to play it (a spot he can press, held open, until HE leaves).
   When there is truly nothing left, no game opens and a person says so with a face and a mouth, and says WHEN there will be
   something again; the lot shows it before he taps (the heap drawn picked clean, the button's face says when).

   FROM HIS LATE SAVE (tools/bohemia_coordinator_late_save_eyes.js's day-52 company: twelve men, 44,000 batteries), at the three
   sizes of his standing screen law 17 (a phone upright 390x844, on its side 844x390, his laptop 1920x1080):
     L   every town with a scavenge ground (a camp; a town while raided): a real finger (a mouse on the laptop) on the lot, the
         sheet, SEARCH THE LOT pressed, and the game comes up with at least one lit thing on the glass AND STAYS UP three seconds
         with nothing closing it; then LEAVE on the phone hands the town back with YOU's line. Any visit that opens and closes on
         its own, or never opens, or closes silent, is a red line naming the town, the size and what closed it.
   ONCE PER SIZE, at the first lot (the planted states, each a way he was booted out before this gate):
     E   ONE THING LEFT: the game still comes up with a lit thing on the glass and stays up
     G   NONE OF ITS THINGS ON THE GLASS (planted: every spot the board offers is refused): the game still comes up with a lit thing
     B   THE BOARD WOULD NOT BAKE (planted: the block's own board fails): the game still comes up, on a board of the same ground
     W   THE BAKE MADE WHILE HE READ RUNS OUT AFTER THE PRESS (planted, 9 s; measured at 4x: 34 to 47 s against the bake's 45 s line):
         his own block's board is baked again and the game comes up on it
     Z   THE LOT PICKED CLEAN: its face says when, the heap is drawn picked clean before he taps, a press opens no game and YOU says
         it is empty AND when it fills (in days); then the map's days pass and the lot has its things back, the game opens again
   AND: nothing threw.

   Run: node gates/every_lot_gives_a_turn_gate.js [--size phone_portrait|phone_landscape|widescreen] [--towns N] [--shots DIR]
        [--alpha]    (the alpha's file instead of the demo's)
   ========================================================================== */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 700) + ']' : '')); return g; };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const SIZE = arg('--size'), TOWNS = arg('--towns') ? +arg('--towns') : 99, SHOTS = arg('--shots'), ALPHA = process.argv.includes('--alpha');
const SIZES = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(s => !SIZE || s === SIZE);
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];
const cityOf = P => P.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url()));
const townOf = P => P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()));
const shot = async (P, name) => { if (SHOTS) await P.screenshot({ path: path.join(SHOTS, name + '.png') }).catch(() => {}); };

/* his late save: the coordinator's day-52 company, loaded on the map (no new game walked) */
async function lateSave(size) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: size, fog: false, engage: false, arm, alpha: ALPHA });
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
  await d.fr.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
  }, [HIRES]);
  await d.page.waitForTimeout(2500);
  return d;
}
const fingerOf = (P, size) => async (x, y) => { if (size === 'widescreen') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); };

/* walk into a place the way the map does (its own door), and wait for its picture */
async function town(P, b) {
  const fr = cityOf(P); if (!fr) return null;
  await fr.evaluate(b => { city.x = b.x; city.y = b.y; loopOpenTown({ name: b.n, x: b.x, y: b.y, tier: b.t }); }, b).catch(() => {});
  for (let i = 0; i < 160; i++) { await P.waitForTimeout(250);
    for (const x of townOf(P))
      if (await x.evaluate(n => { try { const S = BohemiaSettlement; return S.ready() && S.state.place && S.state.place.name === n && !document.getElementById('arrive') && S.picIn(); } catch (e) { return false; } }, b.n).catch(() => false)) return x;
    if (i === 40) await fr.evaluate(() => { try { btwFrameRest(); } catch (e) {} }).catch(() => {}); }
  return null;
}
async function leaveTown(P, sf) {
  await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }).catch(() => {});
  await cityOf(P).evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {});
  await P.waitForTimeout(1200);
}
/* a real finger on the lot until its sheet is up; the button as he sees it */
async function lotSheet(P, sf, tap) {
  const fb = await (await sf.frameElement()).boundingBox();
  await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }).catch(() => {});
  await P.waitForTimeout(350);
  for (let k = 0; k < 6; k++) {
    const q = await sf.evaluate(() => BohemiaSettlement.where('lot')).catch(() => null);
    if (!q) return { nolot: true };
    await tap(fb.x + q.x, fb.y + q.y);
    await P.waitForTimeout(800);
    const b = await sf.evaluate(() => { if (BohemiaSettlement.state.open !== 'lot') return null;
      const e = [...document.querySelectorAll('#sbody .act')].find(x => /Search the lot/.test(x.textContent || '')); if (!e) return { none: true };
      const r = e.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2, grey: e.disabled, face: (e.querySelector('em') || {}).textContent || '', say: ((document.querySelector('#sbody .say p') || {}).textContent || ''),
        who: ((document.querySelector('#sbody .say .nm') || {}).textContent || ''), face_img: !!document.querySelector('#sbody .who canvas, #sbody .who img'), lot: BohemiaSettlement.lot() }; }).catch(() => null);
    if (b) return Object.assign(b, { fx: fb.x, fy: fb.y });
  }
  return null;
}
const gameState = sf => sf.evaluate(() => { const f = document.getElementById('scavgame'); let g = null;
  try { g = f && f.contentWindow && f.contentWindow.SCAV ? f.contentWindow.SCAV.state() : null; } catch (x) {}
  const nw = (window.__settleLog || []).slice(window.__lotN0 || 0);
  return { frame: !!f, cover: !!document.getElementById('scavcover'), phase: g ? g.phase : null, spots: g ? g.spots.filter(s => s.state === 'open').length : 0, onGlass: g ? g.spots.filter(s => s.px > 0 && s.py > 0 && s.px < innerWidth && s.py < innerHeight).length : 0,
    board: g && g.board ? g.board.name : null, err: g ? g.err : null, done: g ? g.done : null, acts: nw.map(m => m.act + (m.why ? ':' + m.why : '')),
    say: ((document.querySelector('#sbody .say p') || {}).textContent || '').slice(0, 160), fell: g && g.startT ? g.startT.fell || null : null }; }).catch(e => ({ err: e.message }));
/* the press, then what answered: a TURN (the game up with a lit thing, still up 3 s later), SPOKEN (no game; YOU's line), or a close */
async function pressAndRead(P, sf, b, tap, ms) {
  await sf.evaluate(() => { window.__lotN0 = (window.__settleLog || []).length; });
  await tap(b.fx + b.x, b.fy + b.y);
  let st = null, upAt = null;
  for (let t = 0; t < (ms || 75000); t += 300) {
    await P.waitForTimeout(300);
    st = await gameState(sf);
    if (st.phase === 'play' && st.spots > 0 && upAt == null) upAt = t;
    if (upAt != null && t - upAt >= 3000) return { kind: 'turn', st };
    if (st.acts.some(a => /^scavenge-done|^scavenge-fallback|^scavenge-no|^scavenge$/.test(a)) && !st.frame) return { kind: upAt != null ? 'closed-after-up' : st.acts.includes('scavenge-open') ? 'closed' : 'spoken', st };
    if (!st.frame && !st.cover && t > 1500 && !st.acts.includes('scavenge-open')) return { kind: 'spoken', st };
  }
  return { kind: 'timeout', st };
}
/* LEAVE with a finger on the phone's own button; the town answers with YOU's line */
async function leaveGame(P, sf, tap) {
  const btn = () => P.evaluate(() => { const e = document.querySelector('#bohphone.on .scv .sgo'); if (!e || e.disabled) return null; const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, t: e.textContent }; }).catch(() => null);
  let r = null; for (let i = 0; i < 30 && !r; i++) { r = await btn(); if (!r) await P.waitForTimeout(100); }
  if (!r) return { left: false, why: 'no LEAVE on the phone' };
  await tap(r.x, r.y); await P.waitForTimeout(900);
  const t2 = await btn(); if (t2 && /TAKE/.test(t2.t)) { await tap(t2.x, t2.y); await P.waitForTimeout(2600); }
  for (let i = 0; i < 20; i++) { if (!(await sf.evaluate(() => !!document.getElementById('scavgame')).catch(() => false))) break; await P.waitForTimeout(200); }
  return sf.evaluate(() => ({ left: !document.getElementById('scavgame') && !document.getElementById('scavcover'), say: ((document.querySelector('#sbody .say p') || {}).textContent || '').slice(0, 140) })).catch(e => ({ err: e.message }));
}
const says = r => JSON.stringify({ kind: r.kind, phase: r.st && r.st.phase, spots: r.st && r.st.spots, board: r.st && r.st.board, acts: r.st && r.st.acts, say: r.st && r.st.say, err: r.st && r.st.err, fell: r.st && r.st.fell });

async function run(size) {
  console.log('-- ' + size + (ALPHA ? ' (alpha)' : ' (demo)'));
  const d = await lateSave(size), P = d.page, tap = fingerOf(P, size), errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    const bases = await cityOf(P).evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ n, t: mapTierOf(n), x: bs[n].x, y: bs[n].y })); });
    let first = null, seen = 0, lots = 0;
    /* L: every town's lot */
    for (const b of bases) {
      if (seen >= TOWNS) break;
      const sf = await town(P, b); if (!sf) { ok(size + ' L ' + b.n + ' the town came up', false); continue; }
      seen++;
      const btn = await lotSheet(P, sf, tap);
      if (btn && btn.nolot) { console.log('       ' + b.n + ' (' + b.t + '): no scavenge ground here'); await leaveTown(P, sf); continue; }
      lots++;
      if (!ok(size + ' L ' + b.n + ' the lot\'s sheet opens under a finger with SEARCH THE LOT on it', btn && !btn.none && !btn.grey, JSON.stringify(btn))) { await leaveTown(P, sf); continue; }
      await shot(P, size + '_' + b.n + '_sheet');
      const r = await pressAndRead(P, sf, btn, tap);
      await shot(P, size + '_' + b.n + '_game');
      ok(size + ' L ' + b.n + ' SEARCH THE LOT gives him the game, a lit thing on the glass, still up 3 s later (' + (r.st && r.st.board) + ', ' + (r.st && r.st.spots) + ' spots)', r.kind === 'turn', says(r));
      if (r.kind === 'turn') {
        /* he plays: a row on the phone sends a man to a lit thing, and the man goes */
        const row = await P.evaluate(() => { const e = document.querySelector('#bohphone.on .scv .sr:not(:disabled):not(.hold):not(.done)'); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, k: e.dataset.k }; }).catch(() => null);
        if (row) await tap(row.x, row.y);
        let sent = null; for (let i = 0; i < 40 && !sent; i++) { await P.waitForTimeout(100); sent = await sf.evaluate(() => { try { const A = document.getElementById('scavgame').contentWindow.SCAV.act; return A ? A.spot.kind + ' ' + A.phase : null; } catch (e) { return null; } }).catch(() => null); }
        ok(size + ' L ' + b.n + ' he can play it: a row on the phone sends a man to a lit thing (' + (row && row.k) + ' -> ' + sent + ')', !!row && !!sent, JSON.stringify({ row, sent }));
        const d0 = await sf.evaluate(() => BohemiaSettlement.state.day).catch(() => null);
        const l = await leaveGame(P, sf, tap);
        const d1 = await sf.evaluate(() => BohemiaSettlement.state.day).catch(() => null);
        ok(size + ' L ' + b.n + ' LEAVE before anything was dug gives the town back, costs nothing, and YOU says so, never "found jack shit" ("' + (l.say || '') + '")',
          l.left && (l.say || '').length > 8 && !/jack shit/i.test(l.say || '') && d1 === d0 - 1, JSON.stringify(Object.assign({ day: [d0, d1] }, l)));
        if (!first) first = Object.assign({ board: r.st.board }, b);
      }
      await leaveTown(P, sf);
    }
    ok(size + ' L the save has lots to search (' + lots + ' of ' + seen + ' places)', lots >= 1);
    if (!first) return;
    /* the planted states, at the first lot that played */
    const sf = await town(P, first);
    const plant = (js) => sf.evaluate(js).catch(e => 'ERR ' + e.message);
    /* E: one thing left */
    await plant(() => { const S = BohemiaSettlement.state, k = BohemiaSettlement.lot().key; S.scav.taken[k] = Math.max(0, BohemiaSettlement.lot().total - 1); });
    let btn = await lotSheet(P, sf, tap);
    let r = await pressAndRead(P, sf, btn, tap);
    ok(size + ' E ' + first.n + ', ONE thing left: the game still comes up with it lit on the glass and stays up', r.kind === 'turn' && r.st.spots === 1, says(r));
    if (r.kind === 'turn') await leaveGame(P, sf, tap);
    /* G: none of the board's things on the glass (planted: every spot refused) */
    await plant(() => { const S = BohemiaSettlement.state; S.scav.taken[BohemiaSettlement.lot().key] = 0; window.__SCAV_PLANT = { noSpots: true }; });
    btn = await lotSheet(P, sf, tap);
    r = await pressAndRead(P, sf, btn, tap);
    ok(size + ' G ' + first.n + ', none of the board\'s things on the glass (planted): the game still comes up with a lit thing and stays up', r.kind === 'turn', says(r));
    if (r.kind === 'turn') await leaveGame(P, sf, tap);
    /* B: the board would not bake (planted) */
    await plant(() => { window.__SCAV_PLANT = { noBoard: true }; });
    btn = await lotSheet(P, sf, tap);
    r = await pressAndRead(P, sf, btn, tap, 120000);
    ok(size + ' B ' + first.n + ', the block\'s board would not bake (planted): the game still comes up on a board of the same ground and stays up', r.kind === 'turn', says(r));
    if (r.kind === 'turn') await leaveGame(P, sf, tap);
    /* W: the bake behind the town (made while he reads the sheet) runs out after he pressed (planted: 4 s): the block's own board is baked
       again, never a stand-in board and never the quick search */
    await plant(() => { window.__SCAV_PLANT = { warmDies: 9000 }; });
    btn = await lotSheet(P, sf, tap);
    r = await pressAndRead(P, sf, btn, tap, 120000);
    ok(size + ' W ' + first.n + ', the bake made while he read runs out after the press (planted): his own block\'s board is baked again and the game stays up (' + (r.st && r.st.board) + ' against ' + first.board + ')',
      r.kind === 'turn' && /warm bake/.test(r.st.fell || '') && r.st.board === first.board, says(r));
    if (r.kind === 'turn') await leaveGame(P, sf, tap);
    await plant(() => { window.__SCAV_PLANT = null; });
    /* Z: picked clean, said by a mouth with when; the days pass; it is back */
    await plant(() => { const S = BohemiaSettlement.state, L = BohemiaSettlement.lot(); S.scav.taken[L.key] = L.total; if (BohemiaSettlement.lotTook) BohemiaSettlement.lotTook(); });
    btn = await lotSheet(P, sf, tap);
    const drawn = await sf.evaluate(() => BohemiaSettlement.lot()).catch(() => null);
    await shot(P, size + '_' + first.n + '_picked_clean');
    ok(size + ' Z ' + first.n + ' picked clean: the heap is drawn picked clean before he taps, and the button\'s face says when ("' + (btn && btn.face) + '")',
      drawn && drawn.sign && drawn.sign.thing === 'clean' && btn && /\d|day/i.test(btn.face || ''), JSON.stringify({ face: btn && btn.face, sign: drawn && drawn.sign, back: drawn && drawn.back }));
    r = await pressAndRead(P, sf, btn, tap, 6000);
    const sayNow = await sf.evaluate(() => { const s = document.querySelector('#sbody .say'), c = document.querySelector('#sbody .who canvas, #sbody .who img'), r = c ? c.getBoundingClientRect() : null;
      return { p: ((s && s.querySelector('p')) || {}).textContent || '', who: ((s && s.querySelector('.nm')) || {}).textContent || '', face: !!(r && r.width > 16 && r.height > 16) }; }).catch(() => ({}));
    ok(size + ' Z a press on the empty lot opens no game, and a person with a face says it is empty AND when it fills ("' + sayNow.p + '")',
      r.kind === 'spoken' && !r.st.frame && sayNow.face && /nothing|empty|took it all|clean/i.test(sayNow.p) && /\b(\d+|one|two|three|four|five|six|a) (more )?days?\b|tomorrow|by morning/i.test(sayNow.p), JSON.stringify({ r: says(r), sayNow }));
    const back = await plant(() => { const S = BohemiaSettlement.state, L0 = BohemiaSettlement.lot(); const when = L0.back; S.mapDay = (typeof S.mapDay === 'number' ? S.mapDay : 0) + (when && when.days ? when.days : 3); const L = BohemiaSettlement.lot(); return { before: L0.left, after: L.left, when }; });
    btn = await lotSheet(P, sf, tap);
    r = btn && !btn.none ? await pressAndRead(P, sf, btn, tap) : { kind: 'none' };
    ok(size + ' Z the days he was told pass and the lot has something again, and the game opens on it (' + JSON.stringify(back) + ')', back && back.after > 0 && r.kind === 'turn', says(r));
    if (r.kind === 'turn') await leaveGame(P, sf, tap);
    await leaveTown(P, sf);
  } finally {
    ok(size + ' nothing threw', errs.length === 0, errs.slice(0, 4).join(' | '));
    await d.close().catch(() => {});
  }
}
(async () => {
  for (const s of SIZES) { try { await run(s); } catch (e) { ok(s + ' ran', false, String(e && e.stack || e).slice(0, 400)); } }
  console.log('EVERY LOT GIVES A TURN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
