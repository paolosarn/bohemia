#!/usr/bin/env node
/* THE LEADERS' PEOPLE ON THE ROAD, the picture for its VOTE card (WORLD 27, 12/6/26; slices/bohemia_envoys.js, rule 527(a); the gate
   gates/the_leaders_people_on_the_road_gate.js meets the same people). The demo on a phone held upright, no fog, the web's own days
   (FACTIONS TWO's engine/bohemia_leaders.js). Four panels from the game's own camera: BEFORE (the module off: the road between two towns
   with the web's act in the feed and nobody on it), NOW (the leader's people on that road, their plate read), the meeting card, and the
   news they gave on his phone. Prefers a marriage envoy (morbid realistic, 527(e)), else any envoy or convoy.
   node tools/bohemia_world_twenty_seven_the_leaders_people_on_the_road_picture.js [--out file.jpg] [--dir dir] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'the_leaders_people.jpg')));
const DIR = path.resolve(ROOT, arg('--dir', path.join(require('os').tmpdir(), 'world27_envoys'))); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => window.BohemiaEnvoys && BohemiaEnvoys.data && window.BohemiaLeadersLive && window.BohemiaRoadEvents && BohemiaRoadEvents.ready(), null, { timeout: 300000 });
  await fr.evaluate(drive.offTheTown).catch(() => null);
  for (let i = 0; i < 60; i++) { if (await fr.evaluate(() => BohemiaLeadersLive.ready())) break; await sleep(1000); }
  const s = await fr.evaluate(() => { var best = null;
    for (var dd = 1; dd <= 14 && !(best && best.e.act === 'marry'); dd++) for (var m = 9; m <= 18; m += 3) { DAY.day = dd; DAY.min = m * 60;
      BohemiaEnvoys.list().forEach(function (e) { if (e.home || e.kind === 'patrol' || e.u < 0.3 || e.u > 0.7) return; if (!best || (e.act === 'marry' && best.e.act !== 'marry')) best = { e: e, day: dd, min: m * 60 }; }); }
    return best; });
  if (!s) { console.error('no envoy or convoy on the road'); process.exit(1); }
  const SET = (o) => fr.evaluate((o) => { try { BohemiaRoadEvents.close(false); } catch (e) {} try { travelStop(); } catch (e) {}
    DAY.day = o.s.day; DAY.min = o.s.min; try { daySync(); } catch (e) {} BohemiaEnvoys.on = !o.off; BohemiaEnvoys.met = {};
    var e = o.s.e; for (var q of [[2, 1], [1, 2], [-2, 1], [2, -1], [-1, 2], [3, 0]]) { var x = e.cell[0] + q[0], y = e.cell[1] + q[1]; if (cityWalkable(x, y) && !townGround(x, y)) { city.x = x; city.y = y; break; } }
    BohemiaEnvoys.sel = o.off ? null : e.id; setZoomAt(2.4); try { camHold(); } catch (z) {} render(); return { plate: BohemiaEnvoys.plate(e) }; }, o);
  const shots = []; const E = s.e, A = E.from.toUpperCase(), B = E.to.toUpperCase();
  await SET({ s, off: true }); await sleep(2200); await fr.evaluate(() => render()); await sleep(500);
  let f = path.join(DIR, 'before.png'); await page.screenshot({ path: f }); shots.push({ f, cap: 'BEFORE: the leaders of ' + A + ' and ' + B + ' made a deal, and the road between them was empty.' });
  const n = await SET({ s }); await sleep(2200); await fr.evaluate(() => render()); await sleep(500);
  f = path.join(DIR, 'now.png'); await page.screenshot({ path: f }); shots.push({ f, cap: 'NOW: their people walk the road, and you can read them: ' + n.plate + '.' });
  await fr.evaluate((id) => { BohemiaEnvoys.met = {}; BohemiaEnvoys.meet(id); }, E.id); await sleep(1800);
  f = path.join(DIR, 'card.png'); await page.screenshot({ path: f }); shots.push({ f, cap: 'CATCH UP WITH THEM: they stop and talk. Let them pass, ask the news, or rob them (and ' + A + ' hears it).' });
  await fr.evaluate(async () => { var el = document.getElementById('roadcard'); var b = el && el.querySelector('button[data-road="1"]'); await new Promise(r => setTimeout(r, 650)); if (b) { b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); } });
  await sleep(1200); const q = await fr.evaluate(() => (window.__ROADEV_QUIET || {}).post || '');
  f = path.join(DIR, 'news.png'); await page.screenshot({ path: f }); shots.push({ f, cap: 'ASK THE NEWS: it goes on your phone. "' + q + '"' });
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const cell = x => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(x.f).toString('base64') + '"></div><figcaption>' + x.cap.replace(/</g, '&lt;') + '</figcaption></figure>';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px;margin-bottom:14px}figure{margin:0;flex:1}' +
    '.c{height:520px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;left:0;top:-170px;width:100%}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>THE LEADERS\' PEOPLE ON THE ROAD</h1><p>When the towns\' leaders trade, marry, feud or betray, their convoys, envoys and patrols walk the map between them. Tap one to read it. Catch up and it talks.</p>' +
    '<div class="row">' + shots.slice(0, 2).map(cell).join('') + '</div><div class="row">' + shots.slice(2).map(cell).join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 80, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify({ e: E, day: s.day, plate: n.plate, news: q }));
  await br.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
