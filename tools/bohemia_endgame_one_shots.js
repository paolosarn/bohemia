#!/usr/bin/env node
/* ENDGAME ONE 12/13/26 (ask row 1128): the pictures for the record, the demo on a phone held upright and on its side.
   (1) His day 52, walked from day 28 by the map's own crisis clock, the early goals kept: the phone's FEED with the war's rumours
   and WHAT DO WE GO AFTER? (the late goals); (2) a fortress's hiring hall at THE LEGEND.
     node tools/bohemia_endgame_one_shots.js [--out records/target/endgame_one]
   Checked by hand against records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md; the record says what each line found. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = (() => { const i = process.argv.indexOf('--out'); return path.join(ROOT, i > 0 ? process.argv[i + 1] : 'records/target/endgame_one'); })();
fs.mkdirSync(OUT, { recursive: true });
const EARLY = ['allied-town', 'razed-own', 'roster-12', 'more-jobs', 'beast-packs', 'a-follower', 'every-town', 'make-nobles-aware', 'roster-20', 'raid-caravans', 'eight-places', 'bank-1000', 'named-piece', 'glorious'];
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8],
  ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];

async function one(profile) {
  const d = await drive.open({ profile, fog: false, engage: false, keepCards: true });
  const fr = d.fr, page = d.page, out = { profile, shots: [], errs: [] };
  page.on('pageerror', e => out.errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.BohemiaAmbitions && BohemiaAmbitions.ready() && window.BohemiaCompanyGoals && window.BohemiaCrisis && BohemiaCrisis.ready() && window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown, null, { timeout: 180000 });
    await page.waitForTimeout(2500);
    /* (1) his day 52, walked there day by day from day 28 by the map's own crisis clock (the war's rumours are told on the way, by his
       best man, onto the phone's FEED), the early goals kept: the phone's FEED shows the war's rumours and asks what we go after */
    out.goals = await fr.evaluate(([H, early]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      (LOOP.start.company || []).forEach(m => { m.level = 9; });
      try { const s = BohemiaRenown.score(); BohemiaRenown.add(2832 - s, 'ENDGAME ONE: the pictures', 'endgame-one-shots'); } catch (e) {}
    }, [HIRES, EARLY]);
    await page.waitForTimeout(3000);   /* the company's strength is re-read from the hires (the crisis's floor reads it) */
    out.goals = await fr.evaluate(([H, early]) => {
      const walk = [], strength = Math.round(partyRosterStrength()); for (let dd = 28; dd <= 52; dd++) { DAY.day = dd; try { BohemiaCrisis.tick(); } catch (e) {} const st = BohemiaCrisis.status() || {}; walk.push(st.phase); }
      let camp = ''; try { camp = String(BohemiaTownClock.campaign()); } catch (e) {}
      localStorage.setItem('bohemia.ambitions.v1', JSON.stringify({ camp, held: null, base: {}, done: early, passed: [], dropped: null, wait: 0, at: null }));
      loopSettleBats(1200, 'ENDGAME ONE: the pictures');
      const v = BohemiaCompanyGoals.view(), C = BohemiaCrisis.status() || {};
      return { strength, offer: v ? v.offer.map(o => o.goal) : null, crisis: { phase: C.phase, name: C.name, warnDay: C.warnDay }, firstWarn: 28 + walk.findIndex(p => p && p !== 'calm'),
        said: (window.__CRISIS_LOG || []).map(x => x.day + ': ' + x.line).slice(-4) }; }, [HIRES, EARLY]);
    await page.waitForTimeout(2500);
    await page.evaluate(() => { try { window.BohemiaPhone.open('feed'); } catch (e) {} });
    await page.waitForTimeout(2500);
    let f = path.join(OUT, 'day52_feed_' + profile + '.png'); await page.screenshot({ path: f }); out.shots.push(path.relative(ROOT, f));
    /* (3) a fortress's hall at THE LEGEND */
    await fr.evaluate(() => { const bs = ctBases(), n = Object.keys(bs).find(k => mapTierOf(k) === 'fortress') || Object.keys(bs)[0]; city.x = bs[n].x; city.y = bs[n].y;
      try { const s = BohemiaRenown.score(); BohemiaRenown.add(4000 - s, 'ENDGAME ONE: the pictures', 'endgame-one-shots-legend'); } catch (e) {}
      loopOpenTown({ name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }); });
    let sf = null;
    for (let k = 0; k < 60 && !sf; k++) { await page.waitForTimeout(400);
      for (const x of page.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place; } catch (e) { return false; } }).catch(() => false)) { sf = x; break; } }
    if (sf) {
      await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
      const box = await (await sf.frameElement()).boundingBox();
      for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'hall')) break;
        const w = await sf.evaluate(() => BohemiaSettlement.where('hall')); if (w) await page.touchscreen.tap(box.x + w.x, box.y + w.y); await page.waitForTimeout(900); }
      out.hall = await sf.evaluate(() => { let r = null; try { r = { tier: BohemiaSettlement.state.place.tier, chance: BohemiaSettlement.rareChance(), hunt: BohemiaSettlement.rareHunt(), rares: [].slice.call(document.querySelectorAll('#sbody .hire')).filter(c => /RARE/i.test(c.textContent)).length, men: document.querySelectorAll('#sbody .hire').length }; } catch (e) {} return r; });
      await page.waitForTimeout(1500);
      f = path.join(OUT, 'fortress_hall_legend_' + profile + '.png'); await page.screenshot({ path: f }); out.shots.push(path.relative(ROOT, f));
    }
  } catch (e) { out.error = String(e && e.stack || e).slice(0, 400); }
  await d.close();
  return out;
}
(async () => {
  const res = [];
  for (const p of ['phone_portrait', 'phone_landscape']) res.push(await one(p));
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify(res, null, 1) + '\n');
  console.log(JSON.stringify(res, null, 1));
})();
