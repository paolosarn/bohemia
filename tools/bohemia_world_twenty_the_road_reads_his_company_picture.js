#!/usr/bin/env node
/* THE ROAD READS HIS COMPANY, the picture for its VOTE card (WORLD 20, 12/2/26; gates/the_road_reads_his_company_gate.js).
   The demo on a phone held upright, no fog, day 20, his company swapped for twelve killers of level 10 kept the crew screen's way
   (banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json), the map at its near zoom on him, on a paved block: the toll crew's card
   (ev_the_toll_steps_aside) fired, filmed; a real tap on 'Let them go.'; the band filmed walking off a second and a half later.
   node tools/bohemia_world_twenty_the_road_reads_his_company_picture.js [--zoom 3.2] [--out records/target/WORLD_TWENTY_THE_ROAD_READS_HIS_COMPANY.jpg] [--dir shots] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const Z = +arg('--zoom', 3.2), OUT = path.resolve(ROOT, arg('--out', 'records/target/WORLD_TWENTY_THE_ROAD_READS_HIS_COMPANY.jpg'));
const DIR = path.resolve(ROOT, arg('--dir', 'records/target/world20_the_road_reads_his_company')); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await fr.waitForFunction(() => window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && window.BohemiaRoadMore && window.BohemiaTraffic && window.PARTY_MATH && PARTY_MATH.loaded, null, { timeout: 300000 });
  await fr.evaluate(drive.offTheTown).catch(() => null);
  const co = JSON.parse(fs.readFileSync(path.join(ROOT, 'banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json'), 'utf8'));
  await page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); }, co);
  /* a paved block near him, off any town's ground, in the day */
  const at = await fr.evaluate(() => { T.day = 20; if (typeof DAY !== 'undefined' && DAY) DAY.day = 20; T.min = 11 * 60; if (typeof DAY !== 'undefined' && DAY) DAY.min = 11 * 60; window.__COMPANY_STRENGTH = null;
    var best = null, bd = 1e9; for (var r = 0; r < 14 && !best; r++) for (var dx = -r; dx <= r; dx++) for (var dy = -r; dy <= r; dy++) { var x = city.x + dx, y = city.y + dy;
      try { var c = om.at(x, y); if (!c || !CITY_PAVED[c.district] || !cityWalkable(x, y) || (typeof townGround === 'function' && townGround(x, y))) continue; } catch (e) { continue; }
      var dd = Math.abs(dx) + Math.abs(dy); if (dd < bd) { bd = dd; best = [x, y]; } }
    if (best) { travelStop(); city.x = best[0]; city.y = best[1]; } try { updHud(); } catch (e) {} return best; });
  await fr.evaluate((z) => { try { travelSpeedSet(1); } catch (e) {} setZoomAt(z); try { camHold(); } catch (e) {} render(); }, Z);
  await sleep(3000);
  const line = await fr.evaluate(() => BohemiaRoadMore.line());
  console.log('at ' + JSON.stringify(at) + ', his line ' + JSON.stringify(line));
  await fr.evaluate(() => { window.__ROADEV_ON = true; BohemiaRoadEvents.fire('ev_the_toll_steps_aside'); });
  await sleep(1800);
  const f1 = path.join(DIR, 'card.png'); await page.screenshot({ path: f1 });
  const bb = await fr.evaluate(() => { var b = document.querySelector('#roadcard button[data-road="0"]'); if (!b) return null; var r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  const fb = await (await fr.frameElement()).boundingBox(), iw = await fr.evaluate(() => innerWidth), k = fb.width / (iw || fb.width);
  if (!bb) { console.log('no card'); await d.close(); process.exit(1); }
  await page.touchscreen.tap(fb.x + bb.x * k, fb.y + bb.y * k);
  await sleep(1500);
  await fr.evaluate(() => { try { if (window.BohemiaMaterials && BohemiaMaterials.ten && BohemiaMaterials.ten.clear) BohemiaMaterials.ten.clear(); } catch (e) {} });
  const f2 = path.join(DIR, 'walking.png'); await page.screenshot({ path: f2 });
  const st = await fr.evaluate(() => ({ leaving: BohemiaTraffic.leaving ? { n: BohemiaTraffic.leaving.n, seen: BohemiaTraffic.leaving.seen, drew: BohemiaTraffic.leaving.drew } : null, said: (document.getElementById('packline') || {}).textContent || '' }));
  console.log(JSON.stringify(st)); if (errs.length) console.log('page errors: ' + errs.join(' | '));
  await d.close();
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 900 }, deviceScaleFactor: 1 });
  const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:15px ui-monospace,Menlo,monospace;padding:18px;width:1180px;box-sizing:border-box}' +
    'h1{font-size:28px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 14px;color:#bfae8e}.row{display:flex;gap:18px}figure{margin:0;flex:1}' +
    '.c{height:700px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;width:563px;left:0;top:-10px}figcaption{margin-top:8px;color:#f0b44c;letter-spacing:1px}</style>' +
    '<h1>THE ROAD READS HIS COMPANY</h1><p>Twelve killers on the road: the toll crew counts them and gets out of the way. A crew of recruits never meets this.</p><div class="row">' +
    '<figure><div class="c"><img src="' + img(f1) + '"></div><figcaption>THE TOLL MAN COUNTS TWELVE</figcaption></figure>' +
    '<figure><div class="c"><img src="' + img(f2) + '"></div><figcaption>LET THEM GO: FOUR WALK OFF THE ROAD</figcaption></figure></div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 1180, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 74, fullPage: true }); console.log('wrote ' + path.relative(ROOT, OUT));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
