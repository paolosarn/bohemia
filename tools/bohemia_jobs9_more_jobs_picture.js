#!/usr/bin/env node
/* JOBS NINE 12/6 -- the VOTE tab's picture for rule 561: the demo upright, a new crew, a town whose board holds one more job this turn
   (BohemiaBoardShelf.countOf over its whole tier), reached by the map's own road, its board opened by a tap on the building.
   node tools/bohemia_jobs9_more_jobs_picture.js <out.png> */
'use strict';
const path = require('path');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const OUT = process.argv[2] || '/tmp/jobs9_more_jobs.png';
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
  const fr = d.fr, page = d.page;
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await page.waitForTimeout(300); } return false; };
  const sframe = async () => { const fh = await fr.$('#settleFrame'); return fh ? await fh.contentFrame() : null; };
  await fr.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaTownClock && window.BohemiaJobKinds && BohemiaJobKinds.ready(), null, { timeout: 300000 });
  await page.waitForTimeout(3000);
  const pick = await fr.evaluate(() => { const bs = ctBases(), out = []; Object.keys(bs).forEach(n => { const tier = mapTierOf(n) || 'camp'; if (tier === 'fortress' || n === 'Custom') return;
    const c = BohemiaBoardShelf.countOf(tier, n, T.day | 0), whole = Math.floor((BohemiaBoardShelf.shelf().counts || {})[tier] || 1); if (c <= whole) return;
    out.push({ n, tier, c, d: Math.max(Math.abs(bs[n].x - city.x), Math.abs(bs[n].y - city.y)) }); }); out.sort((a, b) => a.d - b.d); return out; });
  console.log('towns with one more job this turn: ' + JSON.stringify(pick));
  for (const t of pick) {
    const g = await fr.evaluate((n) => { const b = ctBases()[n]; return townDoor(b.x, b.y); }, t.n);
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await page.waitForTimeout(400);
    await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, g);
    const here = async () => { const sf = await sframe(); return !!sf && await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n), t.n).catch(() => false); };
    if (!(await waitFor(here, 90000))) continue;
    await page.waitForTimeout(1500);
    const sf = await sframe(); const box = await (await sf.frameElement()).boundingBox();
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
    for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .acts'))) break;
      const w = await sf.evaluate(() => BohemiaSettlement.where('board')); if (w) await page.touchscreen.tap(box.x + w.x, box.y + w.y + (i % 2 ? 24 : 0)); await page.waitForTimeout(900); }
    const ids = await sf.evaluate(() => [...document.querySelectorAll('#sbody .act.client')].map(e => e.dataset.id));
    console.log(t.n + ' (' + t.tier + '): the board holds ' + ids.length + ': ' + ids.join(', '));
    if (ids.length >= t.c) { await page.waitForTimeout(800); await page.screenshot({ path: OUT }); console.log('wrote ' + OUT); break; }
  }
  await d.close();
})();
