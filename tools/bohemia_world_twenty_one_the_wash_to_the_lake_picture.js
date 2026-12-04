#!/usr/bin/env node
/* THE WASH TO THE LAKE, the picture for its VOTE card (WORLD 21, 12/4/26; slices/bohemia_rain_raft.js outflow / raftToDock).
   The demo on a phone held upright, the valley K7QM9X, no fog, the first rain by the weather's own clock. Three panels from the game's
   own camera: the flood running out of the valley and down the wash to the bay; the raftman's card with the marinas on it; the raft
   out on the lake, held mid-ride.
   node tools/bohemia_world_twenty_one_the_wash_to_the_lake_picture.js [--out records/target/WORLD_TWENTY_ONE_THE_WASH_TO_THE_LAKE.webp] [--dir dir] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'the_wash_to_the_lake.jpg')));   /* the card's picture is this saved as WebP: records/target/WORLD_TWENTY_ONE_THE_WASH_TO_THE_LAKE.webp */
const DIR = path.resolve(ROOT, arg('--dir', path.join(require('os').tmpdir(), 'world21_the_wash_to_the_lake'))); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.ready && BOH_REGION.real && BohemiaRainRaft.stops().filter(s => s.kind === 'boat').length === 3, null, { timeout: 300000 });
  await sleep(2500);
  await fr.evaluate(() => { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60); DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync(); HUNT = null; RETREAT_QUIET.till = retreatNow() + 4 * 1440; BohemiaRainRaft.stops(); });
  await fr.waitForFunction(() => !!BohemiaRainRaft.outflow(), null, { timeout: 20000 });
  const shots = [];
  /* 1. the flood out of the valley and down the wash to the bay */
  const O = await fr.evaluate(() => { const O = BohemiaRainRaft.outflow(); city.x = O.m[0] + 6; city.y = O.m[1] + 2; try { CITY_GLIDE.tx = null; } catch (e) {} setZoomAt(1.9); try { camHold(); } catch (e) {} render(); return O; });
  await sleep(2500); await fr.evaluate(() => render()); await sleep(400);
  let f = path.join(DIR, 'out.png'); await page.screenshot({ path: f }); shots.push({ f, cap: 'THE FLOOD RUNS OUT: under the valley\'s streets (a storm trunk), across the open ground, down the real Las Vegas Wash to the bay', at: 0.5 });
  /* 2. the raftman's card at a landing */
  await fr.evaluate(() => { const RR = BohemiaRainRaft, s0 = RR.stops().filter(s => s.kind === 'raft')[0]; city.x = s0.land[0]; city.y = s0.land[1]; setZoomAt(2.4); try { camHold(); } catch (e) {} render(); RR.offer(s0.id); });
  await sleep(1600);
  f = path.join(DIR, 'card.png'); await page.screenshot({ path: f }); shots.push({ f, cap: 'THE RAFTMAN\'S CARD: the landings, then DOWN THE WASH TO two Lake Mead marinas, at the raft\'s own fare', at: 0.62 });
  /* 3. out on the lake, held mid-ride */
  await fr.evaluate(() => { try { BohemiaRoadEvents.close(false); } catch (e) {} const RR = BohemiaRainRaft; RR.data.raft.event_chance = 0; const st = RR.stops(), s0 = st.filter(s => s.kind === 'raft')[0]; RR.go(s0.id, 'dBOULDER_BEACH'); setZoomAt(2.4); });
  await fr.waitForFunction(() => { const R = BohemiaRainRaft.ride; if (!R) return true; const c = R.path[R.i]; if (c && BOH_REGION.passAt(c[0], c[1]) === 3 && R.i > R.path.length * 0.7) { R.held = true; return true; } return false; }, null, { timeout: 20000, polling: 30 }).catch(() => null);
  await fr.evaluate(() => { try { camHold(); } catch (e) {} render(); }); await sleep(900);
  f = path.join(DIR, 'lake.png'); await page.screenshot({ path: f }); shots.push({ f, cap: 'OUT ON THE LAKE: the raft that came down the wash, crossing to Boulder Beach', at: 0.5 });
  await fr.evaluate(() => { const R = BohemiaRainRaft.ride; if (R) R.held = false; });
  await d.close();
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 1 });
  const cells = shots.map(s => '<figure><div class="c"><img style="top:' + Math.round(-s.at * 2532 * 0.27 + 230) + 'px" src="data:image/png;base64,' + fs.readFileSync(s.f).toString('base64') + '"></div><figcaption>' + s.cap + '</figcaption></figure>');
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:1000px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px}figure{margin:0;flex:1}' +
    '.c{height:470px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;left:0;width:100%}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>THE WASH TO THE LAKE</h1><p>In the rain the raft rides out of the valley, down the Las Vegas Wash, and across Lake Mead to a marina. One way: the flood never carries you back up.</p><div class="row">' + cells.join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 1000, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 78, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify(O));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
