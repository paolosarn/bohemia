#!/usr/bin/env node
// STAFF 5 [the end screen's row] 12/4 -- STAFF 4's NEXT (2): 'the end screen's follower row walked on the phone (needs a beast fight; a
// hunt job's fight)'. VAMILY rule 499(h): Battle Brothers' Scout opens after 'Win 5 battles against Beasts'; ours says it where it
// happened, on the end screen of the fight that met it, with his face. The demo (or --alpha) on his phone:
//   O1 the camp book has four wins against beasts (the scout 4 of 5, nobody hired); a pack of beasts is handed over by the map's one
//      hand-over (cityHandOver) as a hunt job's fight sends it (no pack roams the map at the start), and the fight has beasts in it
//   O2 the fight is won (the fight's own end, showOver): the shell counts the win against beasts, the scout opens, and the end screen
//      draws his row under the men: DANNY NGUYEN, SCOUT, in his own words 'I'll work for you now. Find me in a town's hall.', his face inked
//   O3 told once: home on the map, his best man does not say it again (the map's moments log has no 'opens:scout')
//   P  nothing threw; the end screen is shot
//   node tools/bohemia_staff_the_camp_opens_on_the_end_screen.js [--alpha] [--out dir]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo';
const OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
setTimeout(() => { console.log('DEADLINE'); process.exit(3); }, 300000);
(async () => {
  const R = { tag: TAG }; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, keepCards: true, engage: true, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await p.waitForTimeout(3000);
    R.before = await fr.evaluate(() => { for (let i = 0; i < 4; i++) BohemiaCamp.did('won', 'b' + i, 'beasts'); const o = BohemiaCamp.offer().filter(x => x.id === 'scout')[0];
      return { earned: BohemiaCamp.earned ? BohemiaCamp.earned('scout') : null, how: o ? o.how : null, hired: BohemiaCamp.retinue() }; });
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    await fr.evaluate(drive.offTheTown).catch(() => null); await p.waitForTimeout(1500);
    /* a pack of the lab's beasts, handed over the map's own way: no beast pack roams the map at the start (measured 12/4: patrols, caravans and
       crews only), so the map's one hand-over (cityHandOver, every door's) gets what a hunt job's fight sends it (slices/bohemia_job_kinds.js
       fight(): the job's party, its faction the beasts, a beast for every man of the roster) */
    R.chase = await fr.evaluate(() => { let party = null; try { party = partyMath('job', { skulls: 1 }); } catch (e) { party = { days: 1, difficulty: 1 }; }
      party.faction = 'beasts'; party.count = 3; try { party.word = partyWord(3); } catch (e) {}
      const roster = [{ arch: 'beast' }, { arch: 'beast' }, { arch: 'beast' }]; let w = [city.x, city.y]; try { w = roadWhere(); } catch (e) {}
      try { CITY_CONTACT_POSTED = false; } catch (e) {}
      const ok = cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'The pack', faction: null, draft: true, roster: roster, party: party, street: true, why: 'job:hunt', at: { gx: w[0] | 0, gy: w[1] | 0 } });
      return { handed: !!ok, faction: party.faction, count: party.count }; });
    if (!R.chase || R.chase.none || !R.chase.handed) throw new Error('no beast pack handed a fight: ' + JSON.stringify(R.chase).slice(0, 300));
    let c = null; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const h = await p.$('#fightFrame'); c = h && await h.contentFrame();
      if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) break; c = null;
      await p.evaluate(() => { try { const b = [...document.querySelectorAll('button')].find(x => /ENGAGE|FIGHT/i.test(x.textContent || '') && x.offsetParent); if (b) b.click(); } catch (e) {} }).catch(() => null);
      await p.waitForTimeout(400); }
    if (!c) throw new Error('the fight never stood');
    R.beasts = await c.evaluate(() => FIGHT.S.units.filter(u => u.side === 'them').map(u => ({ kind: u.kind, beast: !!u.beast })));
    await c.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
    let sp = null; const t1 = Date.now();
    while (Date.now() - t1 < 60000) { const h = await p.$('#spoilsdoor iframe'); sp = h && await h.contentFrame();
      if (sp && await sp.evaluate(() => !!(window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened)).catch(() => false)) break; sp = null; await p.waitForTimeout(400); }
    if (!sp) throw new Error('the end screen never opened');
    await p.waitForTimeout(1500);
    R.screen = await sp.evaluate(() => { const row = document.querySelector('.man.camp.opens:not(.paid)'), cv = row && row.querySelector('.face canvas'); let inked = 0;
      try { const px = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 3; i < px.length; i += 4) if (px[i] > 0) inked++; } catch (e) {}
      return { fit: document.documentElement.className, opened: (BohemiaSpoilsScreen.state.fight || {}).campOpened || null,
        row: row ? { id: row.dataset.camp, name: row.querySelector('.nm span').textContent, trade: (row.querySelector('.nm .lv') || {}).textContent || null, line: (row.querySelector('.state') || {}).textContent, inked: inked } : null }; });
    const rowEl = await sp.$('.man.camp.opens'); if (rowEl) await rowEl.scrollIntoViewIfNeeded().catch(() => null);
    await p.waitForTimeout(400);
    const f = path.join(OUTD, TAG + '_upright_the_camp_opens_on_the_end_screen.png'); await p.screenshot({ path: f }); R.png = [path.relative(ROOT, f)];
    await sp.click('#leave', { timeout: 10000 }).catch(e => { R.leaveErr = String(e.message).slice(0, 120); });
    for (let i = 0; i < 40; i++) { if (!(await p.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false))) break; await p.waitForTimeout(500); }
    await p.waitForTimeout(6000);   /* three of the map's moment ticks */
    R.after = await fr.evaluate(() => ({ earned: BohemiaCamp.earned ? BohemiaCamp.earned('scout') : null, log: (window.BohemiaCampMoments ? BohemiaCampMoments.log() : []).map(l => l.id) }));
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const s = R.screen || {}, rw = s.row || {};
  R.O1 = !!R.before && R.before.earned === false && !(R.before.hired || []).length && !!R.chase && R.chase.handed === true && (R.beasts || []).some(b => b.beast);
  R.O2 = rw.id === 'scout' && rw.name === 'Danny Nguyen' && /SCOUT/.test(rw.trade || '') && rw.line === "I'll work for you now. Find me in a town's hall." && rw.inked > 600;
  R.O3 = !!R.after && R.after.earned === true && !(R.after.log || []).some(x => /^opens:scout/.test(x));
  R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ O1: R.O1, O2: R.O2, O3: R.O3, P: R.P }));
  console.log('  ' + JSON.stringify({ before: R.before, chase: R.chase, beasts: (R.beasts || []).slice(0, 6), screen: s, after: R.after, err: R.err, errs: R.errs }).slice(0, 1800));
  fs.writeFileSync(path.join(OUTD, 'the_camp_opens_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.O1 && R.O2 && R.O3 && R.P ? 0 : 1);
})();
