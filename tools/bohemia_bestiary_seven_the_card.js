#!/usr/bin/env node
/* BESTIARY 7: THE CARD (VAMILY rule 482(b), cook every round; ask rows 825 and 836). The demo upright, his company swapped for five killers of
   level 8 in late kit (tools/bohemia_eyes_five_killers.js --company-out), day 40, nothing met yet (every giant pushed on his road, BESTIARY 5's
   until_met), stood on the bears' ground (the hills or the open desert, BOHEMIA_BOARD_KINDS.json's district ground). The road's shakedown card
   (one desperate man with a pipe) is fired by its own door (roadContactFight: the map's partyMath, the one door, the roll) at seq 1..N until a
   band stands; the board at the bell is photographed. Run it on this tree for AFTER and on a worktree of the old main for BEFORE (it finds,
   in the old one, the first seq that turned the man into bears).
   node tools/bohemia_bestiary_seven_the_card.js <company.json> <outdir> [--want bears] [--seq 1] [--tries 12] */
'use strict';
const fs = require('fs'), path = require('path');
const D = require('./bohemia_drive_the_demo.js');
const CO = process.argv[2], OUT = process.argv[3] || '/tmp/b7card';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const WANT = arg('--want', null), SEQ0 = +arg('--seq', 1), TRIES = +arg('--tries', 12);
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const d = await D.open({ fog: false });
  const fr = d.fr, page = d.page, co = JSON.parse(fs.readFileSync(CO, 'utf8'));
  try {
    for (let i = 0; i < 90; i++) { if (await fr.evaluate(() => { try { if (!BohemiaJobDanger.ready()) BohemiaJobDanger.engine(); return BohemiaJobDanger.ready() && PARTY_MATH.loaded; } catch (e) { return false; } }).catch(() => false)) break; await page.waitForTimeout(1000); }
    await page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]');
      localStorage.setItem('bohemia.fight.met.v1', '40'); localStorage.setItem('bohemia.fight.met_kinds.v1', '[]'); }, co);
    await fr.evaluate(() => { T.day = 40; if (typeof DAY !== 'undefined' && DAY) DAY.day = 40; window.__COMPANY_STRENGTH = null; try { BohemiaJobKinds.strength(); } catch (e) {} });
    /* the bears' ground: the nearest walkable block off a town whose district stands on the hills or the open desert */
    const spot = await fr.evaluate(async () => {
      const K = await fetch('../records/target/BOHEMIA_BOARD_KINDS.json').then(r => r.json()), G = {};
      (K.districts || []).forEach(r => { G[r.district] = r.ground; });
      const ok = (x, y) => { try { const c = om.at(x, y); return c && /hills|open_desert/.test(G[c.district] || '') && !townGround(x, y) && !townSafeAt(x, y) && (typeof cityWalkable !== 'function' || cityWalkable(x, y)); } catch (e) { return false; } };
      for (let r = 1; r < 120; r++) for (let a = 0; a < 32; a++) { const x = Math.round(city.x + Math.cos(a * Math.PI / 16) * r), y = Math.round(city.y + Math.sin(a * Math.PI / 16) * r);
        if (ok(x, y)) { city.x = x; city.y = y; try { render(); } catch (e) {} return { x, y, district: om.at(x, y).district, ground: G[om.at(x, y).district] }; } }
      return null;
    });
    console.log('spot', JSON.stringify(spot));
    /* --want bears (the BEFORE run): the map's own roll asked first (the same key, count and ground the one door rolls with), so only the
       card that turned into bears is fired */
    let seq = SEQ0;
    if (WANT) seq = await fr.evaluate((a) => { for (let s = a.s0; s < a.s0 + a.n; s++) {
        const party = partyMath('roaming', { x: city.x, y: city.y, comes: true, key: 'road:scavenger_shakedown:' + s });
        const r = BohemiaJobDanger.roll(party, { key: 'road:scavenger_shakedown:' + party.count, district: (function () { try { return om.at(city.x, city.y).district; } catch (e) { return null; } })() });
        if (r && r.faction === a.want) return s; } return null; }, { s0: SEQ0, n: TRIES * 10, want: WANT });
    console.log('seq', seq);
    let got = null;
    if (seq != null) {
      const j = await fr.evaluate((s) => { CITY_CONTACT_POSTED = false; window.__JOB_ROLLED = null; const ok = roadContactFight({ id: 'scavenger_shakedown', name: 'desperate scavenger shakedown', seq: s });
        return { ok, rolled: window.__JOB_ROLLED, strength: window.__COMPANY_STRENGTH }; }, seq);
      console.log('fired', JSON.stringify(j).slice(0, 300));
      let cf = null; const t0 = Date.now();
      while (Date.now() - t0 < 90000) { const h = await page.$('#fightFrame'); cf = h && await h.contentFrame();
        if (cf && await cf.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) break; cf = null; await page.waitForTimeout(400); }
      const sides = cf ? await cf.evaluate(() => ({ us: FIGHT.S.units.filter(u => u.side !== 'them').length, them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind) })) : null;
      console.log('board', JSON.stringify(sides));
      await page.waitForTimeout(9000);
      await page.screenshot({ path: path.join(OUT, 'shakedown.png') });
      got = { seq, spot, rolled: j.rolled, board: sides };
    }
    fs.writeFileSync(path.join(OUT, 'card.json'), JSON.stringify(got, null, 1));
  } finally { await d.close(); }
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
