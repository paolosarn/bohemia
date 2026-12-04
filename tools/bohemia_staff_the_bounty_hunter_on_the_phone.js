#!/usr/bin/env node
// STAFF 5 [the bounty hunter] 12/4 -- VAMILY rule 499(h) (Paolo 11/30: 'we need to always think about how battle brothers did it and
// then we add to it'). Battle Brothers' Bounty Hunter (bb_all/1948): 'Significantly increases the chance of encountering Champions
// (+3%)' and 'Pays between 300 and 750 crowns for every Champion slain'; ours 30 to 75 batteries. The demo (or --alpha) on his phone:
//   B1 THE DOOR: the shell's own door (nfOpts) hands the fight no camp share without Marcus and {champions: 0.03} with him; a real road
//      fight through the map's own door carries it (NF.opts.campPlus)
//   B2 THE HEAD: a champion of theirs falls in that fight. The band's own roll decides first; when the roll gave none on this road (the
//      roll itself is proven over 150 seeded bands by gates/followers_are_earned_gate.js E9), one man of theirs is made the champion the
//      spoils read (champion: true, his name kept), and the proof says which (rolled or planted)
//   B3 THE PAY: the end screen counts 30 to 75 batteries for the head into THE MONEY, captioned FROM THE BOUNTY HUNTER, and Marcus Bell
//      says it under the men with his face (the camp's words, retinue.json staff.words.bounty_paid)
//   B4 HOME: LEAVE puts it in his purse (the map's batteries before the fight and after, the pay inside the difference)
//   P  nothing threw
//   node tools/bohemia_staff_the_bounty_hunter_on_the_phone.js [--alpha] [--out dir]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo';
const OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
setTimeout(() => { console.log('DEADLINE'); process.exit(3); }, 420000);
(async () => {
  const R = { tag: TAG }; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, keepCards: true, engage: true, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await p.waitForTimeout(3000);
    /* B1: the door without him, then with him (the camp book's own hire; the hall would take his three named pieces and 390 batteries) */
    R.door0 = await p.evaluate(() => { try { const o = nfOpts({}); return o.campPlus || null; } catch (e) { return 'threw: ' + e.message; } });
    R.hired = await fr.evaluate(() => { BohemiaCamp.hire('bounty_hunter'); return BohemiaCamp.has('bounty_hunter'); });
    R.door1 = await p.evaluate(() => { try { const o = nfOpts({}); return o.campPlus || null; } catch (e) { return 'threw: ' + e.message; } });
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    /* seventy days on the map's own clock, a day a step (advance() stops at the end of a day: one call of fourteen days moved one,
       measured 12/4), so the road is in Battle Brothers' late phase, where a champion is rolled at all (the first week rolls none) */
    R.day = await fr.evaluate(() => { for (let i = 0; i < 70; i++) { try { advance(60 * 24); } catch (e) {} } try { return loopDay(); } catch (e) { return null; } });
    await fr.evaluate(drive.offTheTown).catch(() => null); await p.waitForTimeout(1200);
    R.batsBefore = await fr.evaluate(() => loopBats());
    const c = await drive.roadFightOffTheTown(d, { id: (A.indexOf('--event') >= 0 ? A[A.indexOf('--event') + 1] : 'bounty_squad'), name: 'the road', seq: 510 });
    if (!c) throw new Error('no road fight stood');
    await p.waitForTimeout(1200);
    R.handed = await p.evaluate(() => (window.NF && NF.opts && NF.opts.campPlus) || null);
    /* B2: the head */
    R.head = await c.evaluate(() => { const S = FIGHT.S, them = S.units.filter(u => u.side === 'them'); let u = them.filter(x => x.champion)[0], how = 'rolled';
      if (!u) { u = them.filter(x => !x.beast && !x.machine && !x.boss)[0] || them[0]; how = 'planted'; if (u) { u.champion = true; u.champTitle = u.champTitle || 'the wanted man'; } }
      return u ? { how: how, name: u.name, kind: u.kind, them: them.length } : null; });
    await c.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
    /* B3: the end screen */
    let sp = null; const t0 = Date.now();
    while (Date.now() - t0 < 60000) { const h = await p.$('#spoilsdoor iframe'); sp = h && await h.contentFrame();
      if (sp && await sp.evaluate(() => !!(window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened)).catch(() => false)) break; sp = null; await p.waitForTimeout(400); }
    if (!sp) throw new Error('the end screen never opened');
    await p.waitForTimeout(1500);
    R.screen = await sp.evaluate(() => { const S = BohemiaSpoilsScreen.state, row = document.querySelector('.man.camp.paid'), cnt = document.querySelector('#counts [data-count=batteries]');
      const cv = row && row.querySelector('.face canvas'); let inked = 0;
      try { const px = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 3; i < px.length; i += 4) if (px[i] > 0) inked++; } catch (e) {}
      return { fit: document.documentElement.className, bounty: S.bounty, batteries: (S.counts || {}).batteries, caption: cnt ? cnt.textContent : null, row: row ? { name: row.querySelector('.nm span').textContent, trade: (row.querySelector('.nm .lv') || {}).textContent, line: (row.querySelector('.state') || {}).textContent, look: S.looks[row.dataset.man] || null, inked: inked } : null }; });
    const rowEl = await sp.$('.man.camp.paid'); if (rowEl) await rowEl.scrollIntoViewIfNeeded().catch(() => null);
    await p.waitForTimeout(500);
    const f1 = path.join(OUTD, TAG + '_upright_the_bounty_hunter_pays.png'); await p.screenshot({ path: f1 }); R.png = [path.relative(ROOT, f1)];
    /* B4: home, by his own tap on the screen's LEAVE (the screen pays the counts, then goes; the shell's spoilsLeave() skips the screen) */
    await sp.click('#leave', { timeout: 10000 }).catch(e => { R.leaveErr = String(e.message).slice(0, 120); });
    for (let i = 0; i < 40; i++) { if (!(await p.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false))) break; await p.waitForTimeout(500); }
    await p.waitForTimeout(2500);
    R.batsAfter = await fr.evaluate(() => loopBats());
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const s = R.screen || {}, b = s.bounty || {};
  R.B1 = R.door0 === null && R.hired === true && !!R.door1 && R.door1.champions === 0.03 && !!R.handed && R.handed.champions === 0.03;
  R.B2 = !!R.head && !!R.head.name;
  R.B3 = b.batteries >= 30 && b.batteries <= 75 && (b.heads || []).length === 1 && s.batteries >= b.batteries && /FROM THE BOUNTY HUNTER/.test(s.caption || '') && /\+\d+/.test(s.caption || '') &&
    !!s.row && s.row.name === 'MARCUS BELL' && /BOUNTY HUNTER/.test(s.row.trade || '') && new RegExp('^' + b.batteries + " batteries for .+'s head\\.$").test(s.row.line || '') && s.row.look === 'person_town_26' && s.row.inked > 600;
  R.B4 = typeof R.batsBefore === 'number' && typeof R.batsAfter === 'number' && R.batsAfter - R.batsBefore >= (b.batteries | 0) && (b.batteries | 0) > 0;
  R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ B1: R.B1, B2: R.B2, B3: R.B3, B4: R.B4, P: R.P }));
  console.log('  ' + JSON.stringify({ door0: R.door0, door1: R.door1, handed: R.handed, day: R.day, head: R.head, screen: s, bats: [R.batsBefore, R.batsAfter], err: R.err, errs: R.errs }).slice(0, 1800));
  fs.writeFileSync(path.join(OUTD, 'the_bounty_hunter_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.B1 && R.B2 && R.B3 && R.B4 && R.P ? 0 : 1);
})();
