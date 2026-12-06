#!/usr/bin/env node
/* JOBS 7, 12/6/26: THE HUNTS GO WHERE THE ANIMALS ARE, the VOTE card's pictures (rule 499(h)(i)). The demo upright, a new crew, the valley
   K7QM9X: a town whose ground the animal lives on, its board opened by a finger and the client tapped, so his face says the job. A STAND-IN:
   the hunt is put first on that board for the picture (the board's own pick, wrapped for this one look; the posting itself is proven by
   gates/the_hunts_go_where_the_animals_are_gate.js H2), everything on the glass is the game's own.
   node tools/bohemia_jobs7_hunts_card.js <outdir>   -> <id>.png for each hunt below */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = process.argv[2] || '.';
const SHOTS = [['jb-hunt-teratorns', 'Trades'], ['jb-hunt-cheetah', 'Colorful']];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, P = d.page;
  await fr.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaJobKinds && BohemiaJobKinds.ready() && typeof loopOpenTown === 'function', null, { timeout: 240000 });
  await P.waitForTimeout(3000);
  for (const [id, town] of SHOTS) {
    await fr.evaluate((n) => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; const t = { name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); }, town);
    let sf = null; for (let k = 0; k < 80 && !sf; k++) { for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) { if (await x.evaluate((n) => { try { return BohemiaSettlement.ready() && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n; } catch (e) { return false; } }, town).catch(() => false)) sf = x; } if (!sf) await P.waitForTimeout(250); }
    if (!sf) { console.log(id, 'no town screen'); continue; }
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
    await sf.evaluate((id) => { const S = BohemiaBoardShelf, pick0 = S.__pick0 || S.pick; S.__pick0 = pick0; const row = S.shelf().offers.find(o => o.id === id);
      S.pick = function (p, day, opt) { const r = (pick0.apply(S, arguments) || []).filter(o => o.id !== id); return row ? [row].concat(r).slice(0, Math.max(1, r.length)) : r; }; }, id);
    const box = await (await sf.frameElement()).boundingBox();
    for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .acts'))) break; const w = await sf.evaluate(() => BohemiaSettlement.where && BohemiaSettlement.where('board')); if (!w) break; await P.touchscreen.tap(box.x + w.x, box.y + w.y); await P.waitForTimeout(800); }
    const title = await sf.evaluate((id) => { const row = BohemiaBoardShelf.shelf().offers.find(o => o.id === id); const b = [...document.querySelectorAll('#sbody .act.client')].find(x => row && x.textContent.indexOf(row.client.name.toUpperCase().split(' ')[0]) >= 0) || document.querySelector('#sbody .act.client'); if (b) b.click(); return b ? b.textContent.replace(/\s+/g, ' ').trim() : null; }, id);
    await P.waitForTimeout(2500);
    const said = await sf.evaluate(() => { const s = document.querySelector('#sbody .say'); return s ? s.textContent.replace(/\s+/g, ' ').trim() : null; });
    console.log(id, '@', town, '|', title, '|', (said || '').slice(0, 200));
    await P.screenshot({ path: path.join(OUT, id + '.png') });
    await sf.evaluate(() => { const S = BohemiaBoardShelf; if (S.__pick0) { S.pick = S.__pick0; delete S.__pick0; } });
  }
  await d.close();
})().catch(e => { console.error(e); process.exit(1); });
