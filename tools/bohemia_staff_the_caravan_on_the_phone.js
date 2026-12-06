#!/usr/bin/env node
// STAFF 7 [the caravan] 12/6 -- VAMILY rule 515(b) on his phone (Paolo 12/5, NOTE 14: 'you kind of want to protect your caravan... not
// every battle has to have the caravan, but probably like in the outdoors, you're roaming around... most of them will'). The demo (or
// --alpha), upright, the cook, the blacksmith and the surgeon hired:
//   Q1 a crew on the road (the map's one hand-over, as a road event sends it): the card before the fight says the camp's 3 stand at the
//      back (data-camp 1) and its YOU row is his 3 men and the camp's 3; FALL BACK
//   Q2 a job's lair (contract:<id>:lair), and a job leg at a spot (legGo 'spot'): the card says the camp waits behind (data-camp 0),
//      YOU his 3 men only; ENGAGE the lair: the fight stands NONE of the camp
//      (the shell's door handed no staff) and his fighters fill the places; won
//   Q3 the road again, ENGAGE: the fight stands all three at the back; the cook falls; won: the end screen's row under her face says what
//      it costs from now on ('NO COOK NOW: ...') and the price of the next one ('... ANOTHER COOK FOR 200 BATTERIES.')
//   P  nothing threw; the two cards and the end screen are shot
//   node tools/bohemia_staff_the_caravan_on_the_phone.js [--alpha] [--out dir]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo';
const OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
setTimeout(() => { console.log('DEADLINE'); process.exit(3); }, 540000);
(async () => {
  const R = { tag: TAG }; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, keepCards: true, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async (name) => { const f = path.join(OUTD, TAG + '_upright_' + name + '.png'); await p.screenshot({ path: f }); (R.png = R.png || []).push(path.relative(ROOT, f)); };
  /* the map's one hand-over, as his walking meets it (meetWalk: the card asks first) */
  const meet = (why, label, legGo) => fr.evaluate(o => { let w = [city.x, city.y]; try { w = roadWhere(); } catch (e) {}
    const party = { count: 4, faction: 'brigands', days: 3, difficulty: 1 }; try { party.word = partyWord(4); } catch (e) {}
    try { CITY_CONTACT_POSTED = false; LOOP.fighting = null; } catch (e) {}
    const msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: o.label, faction: null, draft: true, roster: [1, 2, 3, 4].map(() => ({ arch: 'human' })), party: party, street: true, why: o.why, at: { gx: w[0] | 0, gy: w[1] | 0 } };
    if (o.legGo) msg.legGo = o.legGo;   /* a job leg's where, as slices/bohemia_job_kinds.js fight() hands it */
    return meetWalk(function () { return cityHandOver(msg); }); }, { why, label, legGo: legGo || null });
  /* the card, once its rows are dealt (the fight's own door, asked with the fight's kind: YOU is who stands) */
  const card = async () => { let c = null; for (let i = 0; i < 60; i++) { c = await fr.evaluate(() => { const e = document.querySelector('#meetcard .mccamp'), y = document.querySelector('#meetcard .mco-row[data-side="you"]');
      return document.getElementById('meetcard') ? { up: true, camp: e ? e.dataset.camp : null, why: e ? e.dataset.why : null, says: e ? e.textContent : null, you: y && y.children.length ? y.children.length : null } : null; });
    if (c && c.you) return c; await p.waitForTimeout(250); } return c; };
  const fightUp = async () => { const t0 = Date.now(); while (Date.now() - t0 < 90000) { const h = await p.$('#fightFrame'); const c = h && await h.contentFrame();
    if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) return c; await p.waitForTimeout(400); } return null; };
  const spoils = async () => { const t1 = Date.now(); while (Date.now() - t1 < 60000) { const h = await p.$('#spoilsdoor iframe'); const sp = h && await h.contentFrame();
    if (sp && await sp.evaluate(() => !!(window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened)).catch(() => false)) return sp; await p.waitForTimeout(400); } return null; };
  const leave = async (sp) => { await sp.click('#leave', { timeout: 10000 }).catch(() => null);
    for (let i = 0; i < 40; i++) { if (!(await p.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false))) break; await p.waitForTimeout(500); } await p.waitForTimeout(3000); };
  try {
    await p.waitForTimeout(3000);
    R.hired = await fr.evaluate(() => { ['cook', 'blacksmith', 'surgeon'].forEach(id => BohemiaCamp.hire(id)); return BohemiaCamp.retinue(); });
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    await fr.evaluate(drive.offTheTown).catch(() => null); await p.waitForTimeout(1500);
    /* Q1 */
    await meet('road:staff7', 'Raiders on the road'); R.road = await card(); await p.waitForTimeout(600); await shot('the_caravan_card_on_the_road');
    await fr.evaluate(() => MEET_DONE(false)); await p.waitForTimeout(2500);
    /* Q2b a job's leg at a spot (the den, the pen, the ruin: legGo 'spot'): the camp waits behind there too; FALL BACK */
    await meet('contract:staff7leg:leg0', 'The pen', 'spot'); R.legSpot = await card(); await fr.evaluate(() => MEET_DONE(false)); await p.waitForTimeout(2500);
    /* Q2 */
    await meet('contract:staff7:lair', 'Their lair'); R.lair = await card(); await p.waitForTimeout(600); await shot('the_caravan_card_at_a_lair');
    await fr.evaluate(() => MEET_DONE(true));
    let c = await fightUp(); if (!c) throw new Error('the lair fight never stood');
    R.lairFight = await c.evaluate(() => { const m = FIGHT.S.units.filter(u => u.side === 'you'); return { staff: m.filter(u => u.staff).length, fighters: m.filter(u => !u.staff && !u.dog).length, cap: FIGHT.S.fieldCap, reserve: (FIGHT.S.reserve || []).length }; });
    R.lairDoor = await p.evaluate(() => ({ staff: window.__NF_STAFF, camp: window.__NF_CAMP_IN }));
    await c.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
    let sp = await spoils(); if (!sp) throw new Error('the lair end screen never opened'); await p.waitForTimeout(800); await leave(sp);
    /* Q3 */
    await meet('road:staff7b', 'Raiders on the road'); R.road2 = await card();
    await fr.evaluate(() => MEET_DONE(true));
    c = await fightUp(); if (!c) throw new Error('the road fight never stood');
    R.roadFight = await c.evaluate(() => { const m = FIGHT.S.units.filter(u => u.side === 'you'); return { staff: m.filter(u => u.staff).map(u => u.staffId), fighters: m.filter(u => !u.staff && !u.dog).length }; });
    await p.waitForTimeout(2500); await shot('the_caravan_road_fight');   /* the camp at the back of the road fight, as the board stands it */
    await c.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.staff && u.staffId === 'cook').forEach(u => { u.hp = 0; u.dead = true; }); S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
    sp = await spoils(); if (!sp) throw new Error('the road end screen never opened');
    await p.waitForTimeout(1500);
    R.row = await sp.evaluate(() => { const r = document.querySelector('.man.dead.camp[data-camp="cook"]'); return r ? { name: (r.querySelector('.nm span') || {}).textContent, lines: Array.from(r.querySelectorAll('.state')).map(e => e.textContent) } : null; });
    const rowEl = await sp.$('.man.dead.camp[data-camp="cook"]'); if (rowEl) await rowEl.scrollIntoViewIfNeeded().catch(() => null);
    await p.waitForTimeout(500); await shot('the_caravan_cook_lost_on_the_end_screen');
    R.after = await fr.evaluate(() => ({ retinue: BohemiaCamp.retinue(), dead: BohemiaCamp.dead().map(x => ({ id: x.id, cost: x.cost })) }));
    await leave(sp);
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const lines = (R.row && R.row.lines) || [];
  R.Q1 = !!R.road && R.road.camp === '1' && R.road.why === 'road' && /3 stand at the back/.test(R.road.says || '') && R.road.you === 6;
  R.Q2 = !!R.lair && R.lair.camp === '0' && R.lair.why === 'den' && R.lair.you === 3 && !!R.legSpot && R.legSpot.camp === '0' && R.legSpot.you === 3 && !!R.lairFight && R.lairFight.staff === 0 && !!R.lairDoor && (R.lairDoor.staff || []).length === 0;
  R.Q3 = !!R.roadFight && R.roadFight.staff.length === 3 && lines.some(t => /^NO COOK NOW: /.test(t)) && lines.some(t => /ANOTHER COOK FOR \d+ BATTERIES\./.test(t)) && !!R.after && R.after.retinue.indexOf('cook') < 0;
  R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ Q1: R.Q1, Q2: R.Q2, Q3: R.Q3, P: R.P }));
  console.log('  ' + JSON.stringify({ hired: R.hired, road: R.road, legSpot: R.legSpot, lair: R.lair, lairFight: R.lairFight, lairDoor: R.lairDoor && { staff: R.lairDoor.staff, why: R.lairDoor.camp && R.lairDoor.camp.why }, roadFight: R.roadFight, row: R.row, err: R.err, errs: R.errs }).slice(0, 2400));
  fs.writeFileSync(path.join(OUTD, 'the_caravan_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.Q1 && R.Q2 && R.Q3 && R.P ? 0 : 1);
})();
