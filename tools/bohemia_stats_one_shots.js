#!/usr/bin/env node
/* STATS ONE (12/12, VAMILY rules 615 and 616, rule 565(d): no claim without a real picture): THE HALL AND THE CREW SCREEN ON HIS
   PHONE, IN THE REAL DEMO. The demo started the way he starts it (tools/bohemia_drive_the_demo.js, unedited; the BLOCK WATCH origin,
   so his whole company is there), upright and on its side: the hall (a real tap on the hall), a close crop of its first men, the
   crew screen on STATS off his phone, and a road fight off the town with one of his men's sheets up (the game's own drawer()).
   Then the level-up, which a fresh company never has waiting: the crew screen through the crew door with a man whose level waits
   (tools/bohemia_ui_company_screen_count.js, the gates' own host), upright.
     node tools/bohemia_stats_one_shots.js <out dir> [phone_portrait,phone_landscape]
   -> <out>/<profile>_<hall|hall_crop|crew|fight_card>.png, levelup_phone.png and shots.json */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.env.PROBE_ROOT || path.join(__dirname, '..');
const { open, roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'records/target/stats_one'));
const WANT = (process.argv[3] || 'phone_portrait,phone_landscape').split(',');
const frameOf = (P, re) => P.frames().find(f => re.test(f.url()));
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const report = [];
  for (const profile of WANT) {
    const g = { profile }; let d = null;
    try {
      const ARM = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'watch'; s.reveal = 0; " +
        "localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.removeItem('bohemia.fog.off'); localStorage.removeItem('bohemia.laststart.v1'); } catch (e) {}";
      d = await open({ profile, door: 60000, world: 8000, arm: ARM });
      const P = d.page, tap = (x, y) => P.touchscreen.tap(x, y);
      let fr = frameOf(P, /BOHEMIA_CITY_WORLD/);
      for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.__SQUAD_UP && window.__SQUAD_UP.armedAt)).catch(() => false)) break; await sleep(250); }
      { const r = await P.evaluate(() => ({ w: innerWidth, h: innerHeight })); await sleep(400); await tap(r.w / 2, r.h * .7); }
      for (let i = 0; i < 80; i++) { if (await fr.evaluate(() => !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened)).catch(() => false)) break; await sleep(250); }
      await sleep(2500);
      const rosterUp = async () => { const r = frameOf(P, /ROSTER_SCREEN/); if (!r) return null;
        if (!(await r.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.crew.length)).catch(() => false))) return null;
        const el = await r.frameElement().catch(() => null), bb = el && await el.boundingBox().catch(() => null); return bb && bb.width > 4 && bb.height > 4 ? r : null; };
      const crewShot = async (r) => {
        await r.evaluate(() => { const b = document.querySelector('#views button[data-view="man"]'); if (b) b.click(); }).catch(() => {});
        await sleep(1800);
        g.crewOrder = await r.evaluate(() => [...document.querySelectorAll('#card .stats [data-stat]:not(.wcls)')].map(x => x.dataset.stat)).catch(e => 'ERR ' + e);
        await P.screenshot({ path: path.join(OUT, profile + '_crew.png') });
        await r.evaluate(() => { const c = document.getElementById('done'); if (c) c.click(); }).catch(() => {}); await sleep(1500); };
      { const r0 = await rosterUp(); if (r0) { g.crewAtStart = true; await crewShot(r0); } }
      /* THE HALL */
      const sf = frameOf(P, /SETTLEMENT_SCREEN/);
      if (sf) {
        await sf.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 20000 }).catch(() => {});
        await sleep(2000);
        for (let i = 0; i < 3; i++) { const o = await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) { c.click(); return true; } return false; }).catch(() => false); if (!o) break; await sleep(700); }
        const fb = await (await sf.frameElement()).boundingBox(), hx = await sf.evaluate(() => BohemiaSettlement.where('hall')).catch(() => null);
        if (hx && fb) {
          for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'hall').catch(() => false)) break; await tap(fb.x + hx.x, fb.y + hx.y); await sleep(700); }
          await sf.waitForFunction(() => document.querySelectorAll('#sheet.on .hire .hstats .bst-row').length >= 8, null, { timeout: 15000 }).catch(() => {});
          await sleep(1800);
          g.hall = await sf.evaluate(() => [...document.querySelectorAll('#sheet.on .hire')].map(h => ({ name: (h.querySelector('.nm') || {}).textContent, rows: [...h.querySelectorAll('.hstats span.bst-row')].map(r => r.textContent + (r.querySelectorAll('.bmstar').length ? '*' + r.querySelectorAll('.bmstar').length : '')).join(' ') }))).catch(e => 'ERR ' + e);
          await P.screenshot({ path: path.join(OUT, profile + '_hall.png') });
          const crop = await sf.evaluate(() => { const hs = [...document.querySelectorAll('#sheet.on .hire')].slice(0, 2); if (!hs.length) return null; const a = hs[0].getBoundingClientRect(), b = hs[hs.length - 1].getBoundingClientRect(); return { x: a.left, y: a.top, w: Math.max(a.right, b.right) - a.left, h: b.bottom - a.top }; }).catch(() => null);
          if (crop) await P.screenshot({ path: path.join(OUT, profile + '_hall_crop.png'), clip: { x: fb.x + crop.x, y: fb.y + crop.y, width: crop.w, height: Math.min(crop.h, 900) } });
          await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }).catch(() => {}); await sleep(800);
        }
      }
      /* THE CREW SCREEN off his phone (unless the start showed it) */
      if (!g.crewAtStart) {
        const ph = await P.evaluate(() => { const a = document.querySelector('#bohphone .app[data-app="crew"]'); if (!a) return null; const r = a.getBoundingClientRect(); return r.width > 4 && r.height > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
        if (ph) await tap(ph.x, ph.y); else if (sf) { const cb = await sf.$('#crew'), bx = cb && await cb.boundingBox(); if (bx && bx.width > 4) await tap(bx.x + bx.width / 2, bx.y + bx.height / 2); }
        let rf = null; for (let i = 0; i < 60 && !rf; i++) { rf = await rosterUp(); if (!rf) await sleep(250); }
        if (rf) await crewShot(rf);
      }
      /* THE FIGHT'S CARD: a road fight off the town, one of his men's sheets up */
      const ff = await roadFightOffTheTown(d);
      if (ff) {
        await ff.waitForFunction(() => { const l = document.getElementById('load'); return !l || l.style.display === 'none'; }, null, { timeout: 60000 }).catch(() => {});
        await sleep(4000);
        g.fightBars = await ff.evaluate(() => { const v = FIGHT.S.units.find(u => u.side === 'you'); UI.drawer = true; drawer(v); return [...document.querySelectorAll('#drawer .bst-row')].map(r => r.dataset.stat); }).catch(e => 'ERR ' + e);
        await sleep(800);
        await P.screenshot({ path: path.join(OUT, profile + '_fight_card.png') });
      }
      g.errors = d.errs.map(String).slice(0, 6); g.nErrors = d.errs.length;
    } catch (e) { g.failed = String(e && e.message || e); }
    if (d) await d.close().catch(() => {});
    report.push(g);
    console.log(profile, JSON.stringify({ hall: g.hall && g.hall.length, crew: g.crewOrder, fight: g.fightBars, errors: g.nErrors, failed: g.failed }));
  }
  /* THE LEVEL-UP: the crew door with a man whose level waits (the gates' own host) */
  try {
    const T = require(path.join(ROOT, 'tools', 'bohemia_ui_company_screen_count.js'));
    const { chromium } = require('playwright'), b = await chromium.launch(), srv = await T.serve(0), ctx = await b.newContext(T.PROFILES.phone), p = await ctx.newPage();
    const fr = await T.openCrew(p, srv.address().port);
    await fr.click('#views button[data-view="man"]').catch(() => {}); await sleep(400);
    await fr.click(await fr.evaluate(n => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => m.name === n); return '.cell[data-man="' + i + '"]'; }, T.THIRD));
    await sleep(900);
    for (const k of ['melee_defense', 'hp', 'fatigue']) { const e = await fr.$('#levelup [data-raise="' + k + '"]'); if (e) { await e.click(); await sleep(250); } }
    report.push({ levelup: await fr.evaluate(() => [...document.querySelectorAll('#levelup [data-raise]')].map(r => r.dataset.raise)) });
    await p.screenshot({ path: path.join(OUT, 'levelup_phone.png') });
    await b.close(); srv.close();
  } catch (e) { report.push({ levelupFailed: String(e && e.message || e) }); }
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify(report, null, 1));
  console.log(JSON.stringify(report[report.length - 1]));
})();
