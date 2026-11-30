#!/usr/bin/env node
// JOBS TWO 11/28 -- THE ROAD AND THE LINE, the pictures for their two VOTE cards (rule 494(c)(d)(e)). The demo on a phone held upright
// (390 x 844), a new crew, the valley K7QM9X, the clock on the day the town's own people's turn is the job's (the Trades' third board window,
// day 7; the Volunteers' first, day 1): for each kind its town's board opened with a finger on BOARD and its person tapped, so the card says where the job goes.
// node tools/bohemia_jobs_the_road_and_the_line_picture.js [--set walk --out-a a.jpg --out-b b.jpg] --dir shots --out-road records/target/JOBS_TWO_THE_ROAD.jpg --out-line records/target/JOBS_TWO_THE_LINE.jpg
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const DIR = path.resolve(arg('--dir', 'records/target/jobs_11_28')); fs.mkdirSync(DIR, { recursive: true });
const SETS = {
  road: null,
  /* --set walk: JOBS 2 11/29, a person walked somewhere safe and a camp burned (the coordinator's list) */
  walk: [{ kind: 'WALK HER SAFE', town: 'Church', id: 'jb-envoy-nurse', day: 4, out: arg('--out-a', 'records/target/JOBS_TWO_WALK_HER_SAFE.jpg') },
    { kind: 'BURN IT', town: 'Homeless', id: 'jb-burn-still', day: 1, out: arg('--out-b', 'records/target/JOBS_TWO_BURN_IT.jpg') }] };
SETS.beasts = [{ kind: 'THE BEAST HUNTS', town: null, id: 'jb-hunt-bear', day: null, out: arg('--out-a', 'records/target/JOBS_TWO_THE_BEAST_HUNTS.jpg') }];   /* --set beasts: JOBS 2 11/30, the town and the day are looked for */
const JOBS0 = [{ kind: 'THE ROAD', town: 'Trades', id: 'jb-road-scrap', day: 7, out: arg('--out-road', 'records/target/JOBS_TWO_THE_ROAD.jpg') },
  { kind: 'THE LINE', town: 'Volunteers', id: 'jb-line-volunteers', day: 1, out: arg('--out-line', 'records/target/JOBS_TWO_THE_LINE.jpg') }];
const JOBS = SETS[arg('--set', 'road')] || JOBS0;
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, page = d.page, got = [];
  await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaPhoneBoard && BohemiaPhoneBoard.loaded() && window.LOOP && LOOP.start, null, { timeout: 300000 });
  await page.waitForTimeout(4000);
  for (const J of JOBS) {
    if (!J.town) { const f = await fr.evaluate((id) => { for (let dd = 1; dd <= 40; dd++) { const pl = BohemiaBoardShelf.mapPlaces(dd) || [];
        for (const p of pl) if ((BohemiaBoardShelf.pick(p, dd, { places: pl, traits: p.traits, held: [], done: [] }) || []).some(x => x.id === id)) return { town: p.name, day: dd }; } return null; }, J.id);
      if (!f) { console.log(J.kind + ': ' + J.id + ' is on no board in 40 days'); continue; } J.town = f.town; J.day = f.day; console.log(J.kind + ': on the ' + f.town + ' board on day ' + f.day); }
    await fr.evaluate((dd) => { T.day = dd; try { if (typeof DAY !== "undefined" && DAY) DAY.day = dd; } catch (e) {} try { render(); } catch (e) {} }, J.day);   /* the board window when the town's own people's turn is this job's */
    await fr.evaluate((n) => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; travelStop(); city.x = b.x; city.y = b.y; townTap({ name: n, x: b.x, y: b.y }); }, J.town);
    const t0 = Date.now(); while (Date.now() - t0 < 90000 && !(await fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.ready)).catch(() => false))) await page.waitForTimeout(500);
    if (await fr.evaluate(() => !!(window.MEET && MEET.up))) await fr.evaluate(() => { const b = document.querySelector('#meetcard [data-meet="back"]'); if (b) b.click(); });
    const sfH = await fr.$('#settleFrame'), sf = await sfH.contentFrame();
    await sf.waitForFunction((n) => window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n, J.town, { timeout: 30000 });
    await page.waitForTimeout(2000);
    const tapAt = async (xy) => { const hb = await sfH.boundingBox(), iw = await sf.evaluate(() => [innerWidth, innerHeight]); await page.touchscreen.tap(hb.x + xy.x * hb.width / (iw[0] || hb.width), hb.y + xy.y * hb.height / (iw[1] || hb.height)); };
    for (let k = 0; k < 4; k++) { const xy = await sf.evaluate(() => BohemiaSettlement.where('board')); if (xy) await tapAt(xy);
      const t1 = Date.now(); while (Date.now() - t1 < 8000 && !(await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && document.querySelectorAll('#sheet button.act.client').length > 0).catch(() => false))) await page.waitForTimeout(400);
      if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board').catch(() => false)) break; }
    await page.waitForTimeout(2000);
    const board = await sf.evaluate(() => [...document.querySelectorAll('#sheet button.act.client')].map(b => b.dataset.id));
    const xy = await sf.evaluate((id) => { const b = document.querySelector('#sheet button.act.client[data-id="' + id + '"]'); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, J.id);
    if (!xy) { console.log(J.kind + ': ' + J.id + ' is not on the ' + J.town + ' board (' + board.join(', ') + ')'); continue; }
    await tapAt(xy); await page.waitForTimeout(3500);
    const card = await sf.evaluate(() => ((document.getElementById('sheet') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 500));
    const f = path.join(DIR, J.id + '.png'); await page.screenshot({ path: f });
    got.push({ J, f, card }); console.log(J.kind + ': ' + card);
    await sf.evaluate(() => { try { document.getElementById('close').click(); } catch (e) {} }).catch(() => null); await page.waitForTimeout(600);
  }
  await d.close();
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 760, height: 900 }, deviceScaleFactor: 2 });
  for (const G of got) {
    const img = 'data:image/png;base64,' + fs.readFileSync(G.f).toString('base64');
    await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:16px ui-monospace,Menlo,monospace;display:flex;gap:22px;padding:20px;width:760px;box-sizing:border-box}' +
      'img{width:390px;border:2px solid #3a2f22}h1{font-size:30px;color:#f0e2c2;letter-spacing:2px;margin:6px 0 0}</style><img src="' + img + '"><div><h1>' + G.J.kind + '</h1></div>');
    await p.waitForTimeout(200); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 760, height: h });
    await p.screenshot({ path: path.resolve(G.J.out), type: 'jpeg', quality: 84, fullPage: true }); console.log('wrote ' + G.J.out);
  }
  await b.close();
})();
