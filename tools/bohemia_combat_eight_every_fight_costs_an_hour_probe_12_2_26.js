#!/usr/bin/env node
/* EVERY FIGHT COSTS AN HOUR, ON THE DEMO (COMBAT 8, VAMILY rule 505; Paolo 12/1: 'every battle, once it's done, it advances time by one
   hour'). The demo on an upright phone: off the town, a road fight through the map's own door; the page is shot on the map before the
   hand-over and again once he is home from the won fight (LEAVE), with the map's clock (T) and the top bar's clock read both times.
     node tools/bohemia_combat_eight_every_fight_costs_an_hour_probe_12_2_26.js <outdir> */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const OUT = process.argv[2] || path.join(ROOT, 'records/target/combat8'); fs.mkdirSync(OUT, { recursive: true });
setTimeout(() => { console.log('DEADLINE'); process.exit(3); }, 280000);
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', keepCards: true, engage: true, beforeTap: async (pg) => { await throughTheTitle(pg); } });
  const p = d.page, fr = d.fr;
  await p.waitForTimeout(2500);
  const bar = () => p.evaluate(() => { const docs = [document]; try { const cf = document.getElementById('cityFrame'); if (cf && cf.contentDocument) docs.push(cf.contentDocument); } catch (_e) {}
    for (const dc of docs) { const e = dc.querySelector('[data-f=clock]'); if (e) return e.getAttribute('aria-label'); } return null; });
  await fr.evaluate(drive.offTheTown).catch(() => null); await p.waitForTimeout(1500);
  const before = { T: await fr.evaluate(() => ({ day: T.day, min: T.min })), bar: await bar() };
  await p.screenshot({ path: path.join(OUT, 'every_fight_costs_an_hour_before.png') });
  const f = await drive.roadFightOffTheTown(d, { id: 'toll_crew', name: 'the toll crew', seq: 505 });
  if (!f) { console.log('NO FIGHT'); process.exit(1); }
  await f.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
  await p.waitForTimeout(1500);
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => !!window.__FIGHT_CAME_HOME).catch(() => false)) break;
    await p.evaluate(() => { try { if (window.SPOILS && SPOILS.frame && typeof spoilsLeave === 'function') spoilsLeave(); else if (typeof nfHome === 'function') nfHome(); } catch (_e) {} }).catch(() => null); await p.waitForTimeout(500); }
  await p.waitForTimeout(3500);
  const after = { T: await fr.evaluate(() => ({ day: T.day, min: T.min })), bar: await bar(), paid: await fr.evaluate(() => window.__FIGHT_HOUR || null) };
  await p.screenshot({ path: path.join(OUT, 'every_fight_costs_an_hour_after.png') });
  console.log('BEFORE', JSON.stringify(before)); console.log('AFTER', JSON.stringify(after));
  await d.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
