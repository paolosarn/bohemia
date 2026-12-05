/* JOBS 6, 12/5/26: THE COMPANY'S NEXT GOAL, the VOTE card's three pictures (rule 493(c)). The demo upright, a new crew: day 2, his best
   man asks for a goal on the map and the phone's FEED lists Battle Brothers' first two; a real tap on one; a place put down in a fight of
   his own (the renown engine's own fight end, the map's call; the fight itself is not played) and the goal kept, +100 FOLLOWERS. Each
   picture waits for the best man's line to finish typing. HOME BASE's own day-2 voice ('We need a place of our own') is answered LATER
   first, by its own finger (tools/bohemia_your_place_glass.js), so one face speaks at a time.
   node tools/bohemia_jobs6_our_goal_card.js <outdir>   -> list.png, held.png, kept.png in <outdir> */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const G = require(path.join(ROOT, 'tools/bohemia_your_place_glass.js'));
const OUT = process.argv[2] || '.';
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => window.BohemiaCompanyGoals && window.BohemiaAmbitions && BohemiaAmbitions.ready() && window.BohemiaCampMoments && window.LOOP && LOOP.start, null, { timeout: 240000 });
  await page.waitForTimeout(2500);
  let host = null; for (const f of page.frames()) { try { if (await f.evaluate(() => !!(window.BohemiaPhone && BohemiaPhone.isHost))) { host = f; break; } } catch (e) {} }
  const typed = async (line) => { const t0 = Date.now(); while (Date.now() - t0 < 90000) { for (const f of page.frames()) { const ok = await f.evaluate(l => !!document.body && document.body.innerText.replace(/\s+/g, ' ').indexOf(l.replace(/\s+/g, ' ')) >= 0, line).catch(() => false); if (ok) return true; } await page.waitForTimeout(400); } return false; };   /* the voice types its line out, one face at a time, in whichever frame draws it */
  await fr.evaluate(() => { while ((DAY.day | 0) < 2) DAY.nextDay(); daySync(); });
  try { await G.until(fr, null, 8000); await G.tap(page, fr, 'later'); } catch (e) {}
  await page.waitForTimeout(800);
  await fr.evaluate(() => BohemiaCompanyGoals.tick());
  const ask = await fr.evaluate(() => BohemiaAmbitions.data().words.ask);
  await host.evaluate(() => BohemiaPhone.open('feed'));
  console.log('ask typed', await typed(ask)); await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, 'list.png') });
  await host.locator('#bohphone .gol.ask .gpick[data-goal="razed-own"]').click();
  const says = await fr.evaluate(() => BohemiaAmbitions.row('razed-own').says);
  console.log('pick typed', await typed(says)); await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, 'held.png') });
  await fr.evaluate(() => { BohemiaRenown.fightEnd({ victory: true, alive: 0 }, 'take:Card@' + Date.now(), { place: true }); BohemiaCompanyGoals.tick(); });
  const kept = await fr.evaluate(() => BohemiaAmbitions.row('razed-own').kept);
  console.log('kept typed', await typed(kept)); await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, 'kept.png') });
  await d.close();
})().catch(e => { console.error(e); process.exit(1); });
