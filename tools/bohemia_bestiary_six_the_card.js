#!/usr/bin/env node
/* BESTIARY 6: THE CARD (VAMILY rule 502, cook every round). The demo upright, his company swapped for twelve killers of level 10 in late
   kit (tools/bohemia_eyes_five_killers.js --company-out), day 50, forty fights fought, every kind met. Two moments on the real glass,
   through the game's own doors, nothing staged but where he stands:
     A  a crew hunting him reaches him: the map's one door hands the fight over and the board stands what came
     B  he runs down a patrol under his line: it scatters, the map says so (taken first, on the map)
   node tools/bohemia_bestiary_six_the_card.js <company.json> <outdir> */
'use strict';
const fs = require('fs'), path = require('path');
const D = require('./bohemia_drive_the_demo.js');
const CO = process.argv[2], OUT = process.argv[3] || '/tmp/b6card';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const d = await D.open({ fog: false });
  const fr = d.fr, page = d.page, co = JSON.parse(fs.readFileSync(CO, 'utf8'));
  try {
    await fr.evaluate(D.offTheTown).catch(() => null);
    for (let i = 0; i < 90; i++) { if (await fr.evaluate(() => { try { if (!BohemiaJobDanger.ready()) BohemiaJobDanger.engine(); return BohemiaJobDanger.ready() && PARTY_MATH.loaded; } catch (e) { return false; } }).catch(() => false)) break; await page.waitForTimeout(1000); }
    await page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]');
      localStorage.setItem('bohemia.fight.met.v1', '40'); localStorage.setItem('bohemia.fight.met_kinds.v1', JSON.stringify(['brigands', 'kids', 'machines', 'heavies', 'house', 'hired', 'takers', 'casino', 'watch', 'keepers', 'water', 'flock', 'bears', 'sloths', 'lions', 'coyotes', 'hogs'])); }, co);
    await fr.evaluate(() => { T.day = 50; if (typeof DAY !== 'undefined' && DAY) DAY.day = 50; window.__COMPANY_STRENGTH = null; try { BohemiaJobKinds.strength(); } catch (e) {} });
    /* JOB3 (the second round's card): a three-skull job through the one door, the way the job door asks (partyMath 'job'), into the fight */
    if (process.argv[4] === 'job3') {
      const j = await fr.evaluate(() => { CITY_CONTACT_POSTED = false; const party = partyMath('job', { skulls: 3 }); const r = []; for (let k = 0; k < party.count; k++) r.push({ arch: 'human' });
        const ok = cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'a three-skull job', faction: null, draft: true, roster: r, party: party, street: true, why: 'contract:card3', at: { gx: city.x, gy: city.y } });
        return { ok, asked: party.count, over: party.over, days: party.days, rolled: window.__JOB_ROLLED || null }; });
      console.log('J', JSON.stringify(j).slice(0, 500));
      let cf = null; const t0 = Date.now();
      while (Date.now() - t0 < 90000) { const h = await page.$('#fightFrame'); cf = h && await h.contentFrame();
        if (cf && await cf.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) break; cf = null; await page.waitForTimeout(400); }
      const sides = cf ? await cf.evaluate(() => ({ us: FIGHT.S.units.filter(u => u.side !== 'them').length, them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind) })) : null;
      console.log('J board', JSON.stringify(sides));
      await page.waitForTimeout(15000);   /* the camera's dive onto a board of 33 men takes longer than onto 19 */
      await page.screenshot({ path: path.join(OUT, 'C_three_skulls.png') });
      fs.writeFileSync(path.join(OUT, 'card3.json'), JSON.stringify({ j, sides }, null, 1));
      return;
    }
    const home0 = await fr.evaluate(() => [city.x, city.y]);
    await page.waitForTimeout(65000);   /* past the first sixty seconds of play: nothing speaks before (the second votes) */
    /* B: a patrol he runs down, under his line */
    const b = await fr.evaluate(() => {
      const ps = (partiesAll() || []).filter(p => p && p.at && p.agenda !== 'caravan');
      const home = [city.x, city.y]; ps.sort((p, q) => (Math.abs(p.at.x - home[0]) + Math.abs(p.at.y - home[1])) - (Math.abs(q.at.x - home[0]) + Math.abs(q.at.y - home[1])));
      const p = ps[0]; if (!p) return { err: 'no party' };
      for (const k in PARTY_FOUGHT) delete PARTY_FOUGHT[k];
      PARTY_CHASE = p.id; city.x = p.at.x | 0; city.y = p.at.y | 0;
      const ok = mapContact(); try { render(); } catch (e) {}
      return { ok, scattered: window.__SCATTERED || null, agenda: p.agenda, from: p.from && p.from.faction };
    });
    console.log('B', JSON.stringify(b).slice(0, 400));
    await page.waitForTimeout(3500);
    await page.screenshot({ path: path.join(OUT, 'B_they_scatter.png') });
    await fr.evaluate((h) => { city.x = h[0]; city.y = h[1]; try { render(); } catch (e) {} }, home0);
    await page.waitForTimeout(1500);
    /* A: the hunt, through the one door to the meet card */
    const a = await fr.evaluate(() => {
      HUNT = null; CITY_CONTACT_POSTED = false; HUNT_T0 = performance.now() - 120000;
      huntSpawn({ id: 'bounty_squad', name: 'Bounty squad', seq: 7, kind: 'forced' });
      if (!HUNT) return { err: 'no hunter' };
      const n = HUNT.count; HUNT.at = [city.x + 1, city.y];
      const ok = mapContact();
      return { asked: n, ok, rolled: window.__JOB_ROLLED || null, meetUp: !!(typeof MEET !== 'undefined' && MEET.up), line: partyMath('roaming', { x: city.x, y: city.y }).line, strength: BohemiaJobKinds.strength() };
    });
    console.log('A', JSON.stringify(a).slice(0, 600));
    /* the fight the hunt opened: the board, his twelve against what came */
    let cf = null; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const h = await page.$('#fightFrame'); cf = h && await h.contentFrame();
      if (cf && await cf.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) break; cf = null; await page.waitForTimeout(400); }
    const sides = cf ? await cf.evaluate(() => ({ us: FIGHT.S.units.filter(u => u.side !== 'them').length, them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind) })) : null;
    console.log('A board', JSON.stringify(sides));
    await page.waitForTimeout(6000);
    await page.screenshot({ path: path.join(OUT, 'A_the_hunt.png') });
    a.board = sides;
    fs.writeFileSync(path.join(OUT, 'card.json'), JSON.stringify({ a, b }, null, 1));
  } finally { await d.close(); }
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
