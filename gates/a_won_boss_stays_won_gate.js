#!/usr/bin/env node
/* ============================================================================
   A WON BOSS STAYS WON (COMBAT FIFTEEN, 12/13/26, ask row 1132; VAMILY rule 639's lane, the boss win counts once).

   PAOLO 12/13: 'When I do a boss battle or like the security of a boss battle, it wants me to like do the boss battle twice, bro. It
   doesn't recognize that I just won the fight. It's insane.'

   MEASURED BEFORE (the demo upright at phone size, a new game, THE POT's fight won on AUTO; records/BOHEMIA_COMBAT_FIFTEEN_KILL_THE_
   HANDLER_AND_THE_BOSS_WIN_COUNTS_ONCE_12_13_26.md s1): from the win until the map had saved his fall, the fight's save at its start
   (engine/bohemia_fight_start.js, rule 233) still held the bell, so a page that died on the loot screen or on the way home (a phone
   killing the tab: his iPhone, rule 484) put every key back to before the fight and handed THE POT's fight again at turn one, his card
   up. The same for THE FILTER's robots, the security in front of his door. NOW a won fight's record is the win
   (__A_WON_FIGHT_STAYS_WON__): nothing is put back, the map is handed the win once it is up, the boss falls, the robot drops.

   *** RE-AIMED 12/14 BY SAVE ONE (VAMILY rule 646, ask row 1180; NEWEST DATE WINS). Paolo 12/14: 'if i refresh the page or leave
   the game and come back before a fight is over like even at the success screen that it will redo the fight... it needs to just not
   save my guy dying and redo the fight'. A won fight counts once he is back on the map, never before: a page that dies on the loot
   screen plays the boss's fight again (the 12/13 'record turns into the win' is what kept his dead man dead after LOOT ALL). What
   COMBAT FIFTEEN fixed beside it stands and is still held here: the boss and his robots are read off the fight's own end, so a win
   taken home fells him once and he never asks again. ***
   On the live demo at phone size, through the one driver, the page killed the way a phone kills it (chrome://crash: no pagehide, no
   last word), then the game opened again on the same phone:
     W0 THE POT found, his door walked to, his card, ENGAGE, AUTO (the checker ends it if AUTO stalls and says so): won
     W1 on the loot screen the fight's record is still the BELL (rule 646: the fight does not count yet)
     W2 the phone dies on the loot screen; opened again: THE POT is NOT down, his fight handed again (the fight played again)
     W4 that fight won again and taken home: the record goes on the map, THE POT is down
     W3 walking off his door and back onto it: no card for him, no fight
     M0 THE FILTER's robot (the plant's robot on its post, his security): walked up to, its card, ENGAGE, won
     M1 the phone dies on the loot screen; opened again: the robot is NOT down, its fight handed again; won again and taken home: down;
        walking up beside it again: no card, no fight
   PLANTED: P1 the before (window.__FIGHT_WON_KEPT_AT_THE_WIN, COMBAT FIFTEEN's 12/13 win-record) turns W2 red: THE POT kept down
   from a fight that never reached the map.
   C0 nothing threw.
   Pictures: records/target/combat_fifteen/ (COMBAT15_SHOTS=0 to skip).
   Run: node gates/a_won_boss_stays_won_gate.js [--only pot|planted|robot]
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const SHOTS = process.env.COMBAT15_SHOTS === '0' ? null : path.join(ROOT, 'records', 'target', 'combat_fifteen');
const W2 = (q) => !!q && !q.fallen && (!!q.fight || !!q.resent) && !q.handed && q.rec === 'still there';   /* rule 646: the fight played again */
/* rule 646: the fight handed again, won (the checker's way, the fight's own end) and taken home with LEAVE; the record goes on the map */
async function finishHome(E) {
  let ff = null; for (let i = 0; i < 160 && !ff; i++) { await E.page.waitForTimeout(500); const h = await E.page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
  if (!ff) return { ff: false, rec: null };
  for (let i = 0; i < 120; i++) { if (await E.page.evaluate(() => !window.BohemiaFightLoad || BohemiaFightLoad.state() === 'off').catch(() => true)) break; await E.page.waitForTimeout(500); }   /* the board on the glass, the reel cut */
  await ff.evaluate(() => { try { if (FIGHT.S.deploy) fightNow(); } catch (e) {} FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); }).catch(() => {});
  for (let i = 0; i < 40; i++) { await E.page.waitForTimeout(500); if (await E.page.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false)) break; }
  await E.page.waitForTimeout(1500);
  await E.page.evaluate(() => { try { spoilsLeave(); } catch (e) {} }).catch(() => {});
  let rec = 'still there'; for (let i = 0; i < 60; i++) { await E.page.waitForTimeout(500); rec = await E.page.evaluate(() => localStorage.getItem('bohemia.fight.start.v1') ? 'still there' : 'cleared').catch(() => rec); if (rec === 'cleared') break; }
  await E.page.waitForTimeout(1500);
  return { ff: true, rec };
}

async function boot(arm) {
  const d = await open({ profile: 'phone_portrait', fog: true, arm: arm || undefined });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  const tapEl = async (h) => { const b = h && await h.boundingBox(); if (!b) return false; await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); return true; };
  for (let i = 0; i < 80; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data()).catch(() => false)) break; }
  await fr.evaluate(() => { window.__BOSSES_TALK = true; });
  const inTown = () => fr.evaluate(() => { const sf = document.getElementById('settleFrame'); return !!sf && sf.style.display === 'block'; }).catch(() => false);
  const leaveTown = async () => { for (let k = 0; k < 3 && await inTown(); k++) { await page.waitForTimeout(900); if (!await tapEl(await page.$('#bohphone .bpctx.town .lv'))) { const sfr = page.frames().find(f => /SETTLEMENT/.test(f.url())); if (sfr) await tapEl(await sfr.$('#leave')); } await page.waitForTimeout(1300); } };
  for (let i = 0; i < 80; i++) { const t = await fr.evaluate(() => ({ on: !!(window.__START_IN_TOWN), opened: !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened) })).catch(() => ({})); if (t.opened || (i > 12 && !t.on)) break; await page.waitForTimeout(500); }
  await leaveTown();
  return { d, fr, page, errs, tapEl, leaveTown };
}
const go = (fr, c) => fr.evaluate((c) => { if (TRAVEL_SPEED === 0) travelSpeedSet(TRAVEL_SPEED_LAST || 1); try { travelSpeedSet(4); } catch (e) {} const r = travelTo(0, 0, c); try { travelGoes(); } catch (e) {} return !!r; }, c);
/* the bosses before n down the quick way (the map's own fell), and n found the quick way (this gate is about the fight's end, not the sign) */
async function findBoss(B, n) {
  const order = await B.fr.evaluate(() => BohemiaBosses.data().bosses.map(b => b.n));
  for (const b of order) { if (b === n) break; for (let i = 0; i < 80; i++) { const done = await B.fr.evaluate((b) => { const S = BohemiaHisMap.state(); if (S.boss.fallen[b]) return true; const sg = S.boss.sign; if (sg && sg.n === b) { S.boss.found[b] = sg.boss; S.boss.sign = null; BohemiaHisMap.fell(b); return true; } return false; }, b).catch(() => false); if (done) break; await B.page.waitForTimeout(500); } }
  /* an earlier boss's own cards (his asker, his after card) are answered the way a stranger would, so the map is not busy with them
     (THE FILTER's own gate's clearCards); with no sign after a while, a short walk (the sign is placed off his walk) */
  const clearCards = async () => { for (let k = 0; k < 6; k++) { const c = await B.fr.evaluate((n) => window.__BOSS_CARD && document.getElementById('roadcard') && window.__BOSS_CARD.n !== n ? 1 : 0, n).catch(() => 0);
      if (!c) return; await B.page.waitForTimeout(700); await B.tapEl(await B.fr.$('#roadcard button[data-road="0"]')); await B.page.waitForTimeout(900); } };
  let f = null;
  for (let i = 0; i < 160 && !f; i++) { await B.page.waitForTimeout(500); if (i % 4 === 0) { await clearCards(); await B.leaveTown(); }
    f = await B.fr.evaluate((n) => { const S = BohemiaHisMap.state(); const sg = S.boss.sign; if (sg && sg.n === n) { S.boss.found[n] = sg.boss; S.boss.sign = null; localStorage.setItem('bohemia.hismap.v1', JSON.stringify(S)); } return S.boss.found[n] ? JSON.parse(JSON.stringify(S.boss.found[n])) : null; }, n).catch(() => null);
    if (!f && (i === 20 || i === 70)) { const st2 = await B.fr.evaluate(() => { const h = [city.x, city.y], N = om.n; let best = null, bd = 1e9;
        for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) { if (!cityWalkable(x, y) || loopTownAt(x, y, 1)) continue; const dd = Math.max(Math.abs(x - h[0]), Math.abs(y - h[1])); if (dd < bd && dd >= 4 && cityRoute(h[0], h[1], x, y)) { bd = dd; best = [x, y]; } } return best; }).catch(() => null);
      if (st2) await go(B.fr, st2); } }
  await clearCards();
  return f;
}
/* walk to x,y until a card whose why matches comes up; ENGAGE; AUTO; the win; wait for the loot screen */
async function fightTo(B, at, whyRe) {
  const { fr, page } = B;
  await go(fr, at); let why = null;
  for (let i = 0; i < 240 && !why; i++) { await page.waitForTimeout(500); await B.leaveTown();
    why = await fr.evaluate((s) => { try { const w = MEET.up && MEET.up.msg ? String(MEET.up.msg.why || '') : ''; return new RegExp(s).test(w) ? w : null; } catch (e) { return null; } }, whyRe.source).catch(() => null);
    if (!why && i % 20 === 19) await go(fr, at); }
  if (!why) return { why: null };
  await page.waitForTimeout(1500); await B.tapEl(await fr.$('#meetcard button[data-meet="go"]'));
  let ff = null;
  for (let i = 0; i < 120 && !ff; i++) { await page.waitForTimeout(500); const h = await page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
  if (!ff) return { why, ff: false };
  await B.tapEl(await ff.$('#bauto'));
  let res = null; for (let i = 0; i < 480 && !res; i++) { await page.waitForTimeout(500); res = await ff.evaluate(() => FIGHT.S.over ? FIGHT.S.result : null).catch(() => null); if (!res && i % 30 === 29) await ff.evaluate(() => { try { if (!UI.auto) document.getElementById('bauto').click(); } catch (e) {} }).catch(() => {}); }
  let by = 'AUTO'; if (res !== 'won') { by = 'THE CHECKER (AUTO ' + (res || 'not done') + ')'; await ff.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); }).catch(() => {}); }
  for (let i = 0; i < 40; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => !!(window.SPOILS && SPOILS.frame))) break; }
  await page.waitForTimeout(1500);
  const rec = await page.evaluate(() => { try { const R = JSON.parse(localStorage.getItem('bohemia.fight.start.v1') || 'null'); return R ? { won: !!R.won, why: R.won ? R.won.why : (R.d && R.d.why), keys: R.n } : null; } catch (e) { return null; } }).catch(() => null);
  return { why, ff: true, by, rec };
}
/* the phone kills the page; the game opened again on the same phone; what it does in the first 30 s */
/* MEASURED 12/13: on this box a second tab on the same browser after chrome://crash sometimes never commits its navigation (clean main
   a27dddb43 too, twice in three: the harness, not the game), so the phone's storage is read at the moment it dies (everything the game
   had written, the fight's record with it), the old browser is closed, and the game opens on a fresh one with that storage put back before
   any script runs (the driver's arm), the way his phone opens the link again */
async function dieAndOpen(B, check) {
  const dump = await B.page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; }).catch(() => ({}));
  await B.page.goto('chrome://crash').catch(() => {});
  await B.d.close().catch(() => {});
  const arm = 'try { if (!localStorage.getItem("__gate_put_back")) { var o = ' + JSON.stringify(dump).replace(/</g, '\\u003c') + '; for (var k in o) localStorage.setItem(k, o[k]); localStorage.setItem("__gate_put_back", "1"); } } catch (e) {}';
  const e = await open({ profile: 'phone_portrait', fog: true, arm });
  for (let i = 0; i < 80; i++) { await e.page.waitForTimeout(500); if (await e.fr.evaluate(() => !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data() && typeof city !== 'undefined').catch(() => false)) break; }
  await e.fr.evaluate(() => { window.__BOSSES_TALK = true; }).catch(() => {});
  let q = null, fight = false;
  for (let i = 0; i < 60; i++) { await e.page.waitForTimeout(500); if (await e.page.$('#fightFrame')) fight = true;
    q = await e.fr.evaluate(check).catch(() => null);
    const handed = await e.page.evaluate(() => !!window.__FIGHT_WON_SENT).catch(() => false);
    if (fight || (handed && q && q.done)) break; }
  const shell = await e.page.evaluate(() => ({ handed: window.__FIGHT_WON_SENT || null, resent: window.__FIGHT_START_SENT || null, rec: localStorage.getItem('bohemia.fight.start.v1') ? 'still there' : 'cleared' })).catch(() => ({}));
  for (let i = 0; i < 12 && shell.rec !== 'cleared' && !fight; i++) { await e.page.waitForTimeout(500); shell.rec = await e.page.evaluate(() => localStorage.getItem('bohemia.fight.start.v1') ? 'still there' : 'cleared').catch(() => shell.rec); }
  return { e, q: Object.assign({}, q || {}, { fight, handed: shell.handed, resent: shell.resent, rec: shell.rec }) };
}
const potCheck = () => { let m = null; try { m = MEET.up && MEET.up.msg ? MEET.up.msg.why : null; } catch (x) {} const S = BohemiaHisMap.state(); return { fallen: !!S.boss.fallen['THE POT'], meet: m, done: !!S.boss.fallen['THE POT'], at: [city.x, city.y] }; };

async function thePot(planted) {
  console.log('\n-- THE POT' + (planted ? ' (planted: the before)' : '') + ' --');
  const B = await boot(planted ? 'window.__FIGHT_WON_KEPT_AT_THE_WIN = true;' : null);
  const guard = setInterval(() => { B.fr.evaluate(() => { try { if (MEET.up && !/^boss:/.test((MEET.up.msg && MEET.up.msg.why) || '') && window.MEET_DONE) MEET_DONE(false); } catch (e) {} }).catch(() => {}); }, 400);
  const f = await findBoss(B, 'THE POT');
  const W0 = f ? await fightTo(B, [f.x, f.y], /^boss:THE POT$/) : { why: null };
  if (!planted) ok('W0 THE POT found, his door walked to, his card, ENGAGE, AUTO: won', !!W0.ff && !!W0.why, (W0.why || 'no card') + ', won by ' + (W0.by || '-'));
  if (!planted) ok('W1 on the loot screen the fight\'s record is still the BELL (rule 646: the fight counts once he is on the map)', !!W0.rec && !W0.rec.won && W0.rec.keys > 5, JSON.stringify(W0.rec));
  if (SHOTS && !planted) await B.d.shot(path.join(SHOTS, '1_the_pot_won_the_loot_screen.png')).catch(() => {});
  clearInterval(guard);
  const r = await dieAndOpen(B, potCheck);
  if (SHOTS && planted) { await r.e.page.waitForTimeout(6000); await r.e.page.screenshot({ path: path.join(SHOTS, '0_before_the_pot_again_after_the_phone_died.png') }).catch(() => {}); }   /* the fight's page over the map: the whole glass */
  if (SHOTS && !planted) await r.e.shot(path.join(SHOTS, '2_after_opened_again_the_pot_is_down.png')).catch(() => {});
  let w3 = null;
  if (!planted) {
    ok('*** W2 THE PHONE DIES ON THE LOOT SCREEN; OPENED AGAIN: THE POT IS NOT DOWN, HIS FIGHT HANDED AGAIN (rule 646) ***', W2(r.q), JSON.stringify(r.q));
    const E = r.e, at = r.q.at || [f.x, f.y];
    /* W4: that fight won again and taken home */
    const h4 = await finishHome(E), q4 = await E.fr.evaluate(potCheck).catch(() => null);
    ok('W4 that fight won again and taken home with LEAVE: the record goes on the map, THE POT is down', h4.ff && h4.rec === 'cleared' && !!q4 && q4.fallen, JSON.stringify({ fight: h4.ff, rec: h4.rec, fallen: q4 && q4.fallen }));
    /* W3: off his door two blocks and back onto it */
    const off = await E.fr.evaluate((a) => { for (let k = 3; k <= 6; k++) for (const d of [[k, 0], [-k, 0], [0, k], [0, -k]]) { const x = a[0] + d[0], y = a[1] + d[1]; if (cityWalkable(x, y) && cityRoute(a[0], a[1], x, y)) return [x, y]; } return null; }, [f.x, f.y]).catch(() => null);
    let meet2 = false, fight2 = false;
    if (off) { await go(E.fr, off); for (let i = 0; i < 60; i++) { await E.page.waitForTimeout(500); if (await E.fr.evaluate(() => !TRAVEL || TRAVEL.i >= TRAVEL.path.length).catch(() => true)) break; }
      await go(E.fr, [f.x, f.y]);
      for (let i = 0; i < 60; i++) { await E.page.waitForTimeout(500); if (await E.page.$('#fightFrame')) fight2 = true;
        if (await E.fr.evaluate(() => { try { return !!(MEET.up && /^boss:THE POT$/.test(MEET.up.msg.why)); } catch (x) { return false; } }).catch(() => false)) meet2 = true;
        if (fight2 || meet2) break; if (i > 10 && await E.fr.evaluate((t) => city.x === t[0] && city.y === t[1], [f.x, f.y]).catch(() => false)) { await E.page.waitForTimeout(3000); break; } } }
    w3 = { off, back: await E.fr.evaluate(() => [city.x, city.y]).catch(() => null), meet: meet2, fight: fight2 };
    ok('W3 walking off his door and back onto it: no card for him, no fight', !!off && !meet2 && !fight2, JSON.stringify(w3));
  } else ok('  P1 planted: the before (12/13: the record turned into the win) turns W2 red: THE POT kept down from a fight that never reached the map', !W2(r.q) && !!r.q.fallen && !r.q.fight, JSON.stringify(r.q));
  await r.e.close().catch(() => {}); await B.d.close().catch(() => {});
  return B.errs;
}

async function theFiltersRobot() {
  console.log('\n-- THE FILTER\'s robot (the security) --');
  const B = await boot(null);
  const guard = setInterval(() => { B.fr.evaluate(() => { try { if (MEET.up && !/^(boss|machine):/.test((MEET.up.msg && MEET.up.msg.why) || '') && window.MEET_DONE) MEET_DONE(false); } catch (e) {} }).catch(() => {}); }, 400);
  const f = await findBoss(B, 'THE FILTER');
  let M = null; for (let i = 0; i < 40 && !(M && M.list && M.list.length); i++) { await B.page.waitForTimeout(500); M = await B.fr.evaluate(() => JSON.parse(JSON.stringify(BohemiaBosses.machines('THE FILTER') || null))).catch(() => null); }
  const beside = (q) => B.fr.evaluate((q) => { const h = [city.x, city.y]; let best = null, bd = 1e9; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const x = q.x + a, y = q.y + b; if (!cityWalkable(x, y)) continue; const dd = Math.max(Math.abs(x - h[0]), Math.abs(y - h[1])); if (dd < bd) { bd = dd; best = [x, y]; } } return best; }, q);
  const tgt = M && M.list.length ? await beside(M.list[0]) : null;
  const M0 = tgt ? await fightTo(B, tgt, /^machine:THE FILTER:\d+$/) : { why: null };
  const mi = M0.why ? +String(M0.why).split(':').pop() : -1;
  ok('M0 THE FILTER\'s robot on its post: walked up to, its card, ENGAGE, won', !!M0.ff && mi >= 0, (M0.why || 'no card') + ', won by ' + (M0.by || '-') + ', record ' + JSON.stringify(M0.rec || null));
  if (SHOTS) await B.d.shot(path.join(SHOTS, '3_the_filters_robot_won_the_loot_screen.png')).catch(() => {});
  clearInterval(guard);
  const q = M ? M.list[Math.max(0, mi)] : null;
  const r = await dieAndOpen(B, new Function('return (function(){ const M = BohemiaBosses.machines("THE FILTER"); const q = M && M.list[' + Math.max(0, mi) + ']; return { down: q ? q.down != null : null, how: q ? q.how : null, done: !!(q && q.down != null) }; })();'));
  /* rule 646: its fight handed again; won and taken home */
  const h4 = r.q.fight ? await finishHome(r.e) : { ff: false, rec: null };
  const m4 = await r.e.fr.evaluate(new Function('return (function(){ const M = BohemiaBosses.machines("THE FILTER"); const q = M && M.list[' + Math.max(0, mi) + ']; return { down: q ? q.down != null : null, how: q ? q.how : null }; })();')).catch(() => null);
  /* walk up beside the robot again */
  let fight2 = false, meet2 = false;
  if (q) { const E = r.e, t2 = await E.fr.evaluate((q) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; if (cityWalkable(q.x + a, q.y + b)) return [q.x + a, q.y + b]; } return null; }, q).catch(() => null);
    if (t2) { await go(E.fr, t2); for (let i = 0; i < 60; i++) { await E.page.waitForTimeout(500); if (await E.page.$('#fightFrame')) fight2 = true;
      if (await E.fr.evaluate(() => { try { return !!(MEET.up && /^machine:/.test(MEET.up.msg.why)); } catch (x) { return false; } }).catch(() => false)) meet2 = true;
      if (fight2 || meet2) break; if (i > 10 && await E.fr.evaluate(() => !TRAVEL || TRAVEL.i >= TRAVEL.path.length).catch(() => true)) { await E.page.waitForTimeout(3000); break; } } } }
  if (SHOTS) await r.e.shot(path.join(SHOTS, '4_after_opened_again_the_robot_is_down.png')).catch(() => {});
  ok('*** M1 THE PHONE DIES ON ITS LOOT SCREEN; OPENED AGAIN: THE ROBOT IS NOT DOWN, ITS FIGHT AGAIN; WON AND TAKEN HOME: DOWN; BESIDE IT AGAIN: NO CARD, NO FIGHT ***', !r.q.down && r.q.fight && !!m4 && m4.down && h4.rec === 'cleared' && !meet2 && !fight2,
    JSON.stringify(r.q) + ', won again and home: ' + JSON.stringify({ rec: h4.rec, down: m4 && m4.down }) + ', beside it again: card ' + meet2 + ', fight ' + fight2);
  await r.e.close().catch(() => {}); await B.d.close().catch(() => {});
  return B.errs;
}

(async () => {
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const errs = [], oi = process.argv.indexOf('--only'), only = oi > 0 ? process.argv[oi + 1] : null;   /* --only pot|planted|robot, for a lane re-running one leg */
  if (!only || only === 'pot') errs.push(...await thePot(false));
  if (!only || only === 'planted') errs.push(...await thePot(true));
  if (!only || only === 'robot') errs.push(...await theFiltersRobot());
  ok('C0 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\nA WON BOSS STAYS WON (once on the map, rule 646): ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('GATE ERR', e); process.exit(1); });
