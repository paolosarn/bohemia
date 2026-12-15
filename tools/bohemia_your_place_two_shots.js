#!/usr/bin/env node
/* YOUR PLACE TWO 12/15/26 (VAMILY rule 652, ask row 1190; Paolo on his place's MOVE with only the back row lit: 'why can't I move the
   thing I want to like a closer part? ... do I not own the other 8 slots? I don't even like how the slots don't even fill the whole
   thing'). PLAY HIS PLACE FROM HIS LATE SAVE AND PHOTOGRAPH THE SLOTS, at the three sizes of screen law 17 (390x844, 844x390, 1920x1080).
   The coordinator's day-52 company (44,000 batteries, the nine hires); his place planted near him with a garden bed and a water tank up
   and THE POT's prize (HIS POT, as in his screenshot); night. Then: inside; HIS POT tapped and MOVE (every lot on the ground, his lit,
   the rest locked); a locked lot tapped while picking (the line that says how it opens); the pot set on a NEAR lot; MOVE onto the garden
   bed (they swap); a locked lot tapped from nothing; an empty lot of his tapped (the build strip and its first line); the tank held and
   carried to another lot. Every step's state (window.__YP2) is logged; pictures go to records/target/your_place_two/.
   node tools/bohemia_your_place_two_shots.js --tag after [--only phone_portrait|phone_landscape|widescreen]
   As a module: require(...).run(profile, { shots: false, off: true }) for the gate (off: the planted reds, __YP2_OFF). */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'records/target/your_place_two');
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

async function run(prof, o) { o = o || {}; const TAG = o.tag || 'after', SHOTS = o.shots !== false; if (SHOTS) fs.mkdirSync(OUT, { recursive: true });
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: prof, fog: false, engage: false, arm });
  const P = d.page, F = d.fr, log = {}, errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
  await F.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && window.BohemiaHomeMap && window.BohemiaHome && BohemiaHome.data(), null, { timeout: 180000 });
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  let n = 0; const shot = async (what) => { const k = String(++n).padStart(2, '0'); if (SHOTS) await P.screenshot({ path: path.join(OUT, TAG + '_' + k + '_' + what + '_' + prof + '.jpg'), type: 'jpeg', quality: 82, scale: 'css' }); };
  log.setup = await F.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    try { loopClose(); } catch (e) {}
    DAY.day = 50; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 80; w.food = 20; wagonPut(w);
    const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 600, 'shots', 'shots', DAY.day);
    [['garden', 1], ['tank', 0]].forEach(([id, x]) => { try { BohemiaLotBuild.start(bk, P0, { x: x, y: 0 }, id, DAY.day, lotHoldFor(BohemiaBetween.mine())); } catch (e) {} });
    for (const k in bk.lots) bk.lots[k].done = true;
    const r = homeRec(); try { BohemiaHome.addResident(r, { name: 'LUPE', why: 'came', day: 1 }); } catch (e) {}
    const g = homeGive({ id: 'prize:cook', kind: 'prize', name: 'HIS POT', from: 'THE POT', gives: { food: 1 }, day: DAY.day });
    r.toured = 1; DAY.day = DAY.day + 1; T.min = 22 * 60; homeSave(); const bs = ctBases(), m = BohemiaBetween.mine(); city.x = bs[m].x; city.y = bs[m].y + 3; try { render(); } catch (e) {}
    return { day: DAY.day, lots: Object.keys(bk.lots).map(k => k + ':' + bk.lots[k].id), pot: g && g.ok, open: BohemiaHome.lotsOpen(r, homeStanding()) };
  }, [HIRES]);
  if (o.verbose !== false) console.log(prof + ' setup', JSON.stringify(log.setup));
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) { log.opened = false; return { prof, log, errs }; }
  log.opened = true;
  if (o.off) await fr.evaluate(() => { window.__YP2_OFF = true; try { homeFeedSlots(); } catch (e) {} });
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !!(window.__HOME_FEED && window.__HOME_FEED.on) && !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(300); }
  await P.waitForTimeout(2500);
  const fb = await (await fr.frameElement()).boundingBox();
  const tap = async (pt, wait) => { if (!pt) return false; if (prof === 'widescreen') await P.mouse.click(pt[0], pt[1]); else await P.touchscreen.tap(pt[0], pt[1]); await P.waitForTimeout(wait == null ? 1100 : wait); return true; };
  const pageAt = async (fn, a) => { const p = await fr.evaluate(fn, a).catch(() => null); return p ? [fb.x + p[0], fb.y + p[1]] : null; };
  const yp2 = () => fr.evaluate(() => window.__YP2 ? window.__YP2() : null).catch(() => null);
  const plotAt = (n) => pageAt((n) => { const q = window.__HOME_PLOT_AT && window.__HOME_PLOT_AT(n); return q ? [q.x, q.y] : null; }, n);
  const thingAt = (n) => pageAt((n) => { const q = window.__HOME_FEED_AT && window.__HOME_FEED_AT(n); return q ? [q.x, q.y] : null; }, n);
  const sel = (q) => pageAt((q) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 && getComputedStyle(e).display !== 'none' ? [r.left + r.width / 2, r.top + r.height / 2] : null; }, q);
  const close = async () => { for (let i = 0; i < 3; i++) { const c = await sel('#close'); if (!c || !(await fr.evaluate(() => !!(BohemiaSettlement.state.open)).catch(() => false))) break; await tap(c, 600); } };   /* his X, as he closes a sheet */
  const onGlass = (ns) => fr.evaluate((ns) => { for (const n of ns) { const q = window.__HOME_PLOT_AT && window.__HOME_PLOT_AT(n); if (!q) continue; const e = document.elementFromPoint(q.x, q.y); if (e && e.id === 'hfeed') return n; } return null; }, ns).catch(() => null);   /* a lot the glass shows (not under the sheet, not off the edge) */
  const lotOf = (S, id) => { for (const k in (S && S.slots) || {}) if (S.slots[k].id === id) return +k; return null; };
  /* his camera as it opens (framed on his own ground, YOUR PLACE TWO) */
  log.inside = await yp2(); await shot('inside');
  /* HIS POT tapped, then MOVE */
  const pot = lotOf(log.inside, 'prize:cook');
  log.pot = pot;
  if (pot != null) { await tap(await thingAt(pot)); log.potSheet = await fr.evaluate(() => ({ open: (window.__YP2 && window.__YP2().open), look: window.__HOME_LOOK_ROW || null })).catch(() => null);
    const mv = await sel('#sbody [data-look="move"]'); if (mv) { await tap(mv, 900); } log.move = await yp2(); await shot('move');
    /* a locked lot tapped while picking */
    const lk = log.move && log.move.locked && log.move.locked.length ? await onGlass(log.move.locked.slice().reverse()) : null;
    if (lk != null) { await tap(await plotAt(lk), 700); log.moveLocked = await yp2(); log.moveLockedSaid = await fr.evaluate(() => window.__YP2_SAID || null); await shot('move_locked'); }
    /* the pot on a NEAR lot: the front row's first empty lot of his */
    const near = log.move && log.move.move ? log.move.move.can.filter(n => n <= 4 && !(log.move.slots[n]))[0] || log.move.move.can.filter(n => n <= 4)[0] : null;
    log.near = near;
    if (near != null) { await tap(await plotAt(near), 1200); log.moved = await yp2(); log.movedSaid = await fr.evaluate(() => window.__HOME_MOVED || null); await shot('pot_near'); }
    await close(); }
  /* MOVE the pot onto the garden bed: they swap */
  let S1 = await yp2(); const pot2 = lotOf(S1, 'prize:cook'), gdn = lotOf(S1, 'garden');
  if (pot2 != null && gdn != null) { await tap(await thingAt(pot2)); const mv = await sel('#sbody [data-look="move"]'); if (mv) await tap(mv, 900); const c = await yp2(); log.swapCan = c && c.move ? c.move.can : null;
    await tap(await thingAt(gdn), 1200); log.swapped = await yp2(); log.swapSaid = await fr.evaluate(() => window.__HOME_MOVED || null); await shot('swapped'); await close(); }
  /* a locked lot tapped from nothing */
  S1 = await yp2(); const lk2 = S1 && S1.locked && S1.locked.length ? await onGlass(S1.locked) : null;
  if (lk2 != null) { await tap(await plotAt(lk2), 900); log.locked = await yp2(); log.lockedSaid = await fr.evaluate(() => window.__YP2_SAID || null); await shot('locked_tapped'); await close(); }
  /* an empty lot of his: the build strip, its line the first time */
  S1 = await yp2(); const em = S1 && S1.owned ? await onGlass(S1.owned.filter(n => !S1.slots[n])) : null; log.emptyLot = em;
  if (em != null) { await fr.evaluate(() => { try { localStorage.removeItem('bohemia.your_place_two.told.v1'); } catch (e) {} }); await tap(await plotAt(em), 1200); log.strip = await fr.evaluate(() => ({ yb: window.__YB_STATE ? window.__YB_STATE() : null, first: window.__YP2_FIRST || null, fits: [...document.querySelectorAll('#sbody .act.ypt[data-build]')].map(b => b.dataset.build + (b.disabled ? '!' : '')) })); await shot('build_strip'); await close(); }
  /* the tank held and carried to another lot of his */
  S1 = await yp2(); const tk = lotOf(S1, 'tank');
  if (tk != null) { const a = await thingAt(tk); const cdp = prof === 'widescreen' ? null : await P.context().newCDPSession(P);
    const touch = async (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, i) => ({ x: p[0], y: p[1], id: i + 1 })) });
    if (a) { if (cdp) await touch('touchStart', [a]); else { await P.mouse.move(a[0], a[1]); await P.mouse.down(); }
      await P.waitForTimeout(800); log.lift = await fr.evaluate(() => window.__YB_LIFT || null);
      const to = log.lift && log.lift.can ? log.lift.can.filter(n => n !== tk && !(S1.slots[n]))[0] : null; log.liftTo = to;
      const b = to != null ? await plotAt(to) : null;
      if (b) { for (let i = 1; i <= 8; i++) { const x = a[0] + (b[0] - a[0]) * i / 8, y = a[1] + (b[1] - a[1]) * i / 8; if (cdp) await touch('touchMove', [[x, y]]); else await P.mouse.move(x, y); } await P.waitForTimeout(400); await shot('carry'); }
      if (cdp) await touch('touchEnd', []); else await P.mouse.up(); await P.waitForTimeout(900); log.dropped = await fr.evaluate(() => ({ d: window.__YB_DROPPED || null, moved: window.__HOME_MOVED || null })); log.afterLift = await yp2(); await shot('set_down'); } }
  log.end = await yp2();
  } catch (e) { log.err = String(e).slice(0, 300); }
  log.errs = errs.slice(0, 5);
  await d.close();
  return { prof, log };
}
module.exports = { run };
if (require.main === module) (async () => {
  const PROFS = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(p => !arg('--only') || p === arg('--only'));
  for (const p of PROFS) { const r = await run(p, { tag: arg('--tag') || 'after', off: process.argv.includes('--off') }); fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, (arg('--tag') || 'after') + '_log_' + p + '.json'), JSON.stringify(r.log, null, 1)); console.log(p, JSON.stringify(r.log).slice(0, 2500)); }
})();
