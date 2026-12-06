#!/usr/bin/env node
/* THE MEAT SELLS FRESH, the picture for its VOTE card (WORLD 27, 12/6/26; slices/bohemia_carcass.js, rule 522(a)(b)(d); the gate
   gates/the_kill_goes_in_the_stash_gate.js taps the same kill). The demo on a phone held upright, no fog. A won fight against two bison
   and two men, handed home the fight's own way (BohemiaCarcass.fightHome with the outcome's bodies): the bison lie on their side beside
   the road, the men under a tarp. Panels from the game's own camera: the kill and the bundle; the map after one tap on each (two hours on
   the clock, the line); and the stash's own items as his stash keeps them (their real names and pack pictures, read out of his bag) at
   once and 19 hours later, turning. Nothing saved.
   node tools/bohemia_world_twenty_seven_the_meat_sells_fresh_picture.js [--out file.jpg] [--dir dir] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'the_meat_sells_fresh.jpg')));
const DIR = path.resolve(ROOT, arg('--dir', path.join(require('os').tmpdir(), 'world27_meat'))); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => window.BohemiaCarcass && BohemiaCarcass.ready && BohemiaCarcass.ready(), null, { timeout: 300000 });
  await fr.evaluate(drive.offTheTown).catch(() => null); await sleep(1500);
  const a = await fr.evaluate(() => { BohemiaCarcass.reset(); localStorage.setItem('bohemia.bag.v1', '[]'); DAY.min = 10 * 60; try { daySync(); } catch (e) {}
    BohemiaCarcass.fightHome({ outcome: { victory: true, bodies: [{ kind: 'bison', beast: true }, { kind: 'bison', beast: true }, { beast: false }, { beast: false }] }, at: { gx: city.x, gy: city.y } });
    var L0 = BohemiaCarcass.state().list; for (const q of [[2, -2], [-2, -2], [2, 2], [-2, 2], [3, 0], [0, 3]]) { const x = city.x + q[0], y = city.y + q[1]; if (cityWalkable(x, y) && !townGround(x, y) && L0.every(c => Math.max(Math.abs(c.at[0] - x), Math.abs(c.at[1] - y)) >= 2)) { city.x = x; city.y = y; break; } }   /* his crew off the kill, so it shows */
    setZoomAt(2.6); try { camHold(); } catch (e) {} render(); return { t: DAY.min, list: BohemiaCarcass.state().list.map(c => ({ id: c.id, people: !!c.people })) }; });
  await sleep(2500); await fr.evaluate(() => render()); await sleep(500);
  const f1 = path.join(DIR, 'kill.png'); await page.screenshot({ path: f1 });
  const b = await fr.evaluate(() => { var t0 = DAY.min; BohemiaCarcass.state().list.slice().forEach(c => BohemiaCarcass.take(c.id)); try { camHold(); } catch (e) {} render();
    var bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return { mins: DAY.min - t0, clock: DAY.min, line: (document.getElementById('packline') || {}).textContent || '', bag: bag.map(i => ({ name: i.name, icon: i.icon })) }; });
  await sleep(1500); const f2 = path.join(DIR, 'taken.png'); await page.screenshot({ path: f2 });
  const c = await fr.evaluate(() => { advance(19 * 60); var bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return { bag: bag.map(i => ({ name: i.name, icon: i.icon })) }; });
  const e = await fr.evaluate(() => { advance(6 * 60); var bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return { bag: bag.map(i => ({ name: i.name, icon: i.icon })), line: (document.getElementById('packline') || {}).textContent || '' }; });
  await d.close();
  const icon = (p) => { try { return 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'slices', p)).toString('base64'); } catch (x) { return ''; } };
  const tiles = (bag) => '<div class="tiles">' + bag.map(i => '<div class="t"><img src="' + icon(i.icon) + '"><span>' + i.name.replace(/^(a|an) /, '').replace(/</g, '&lt;') + '</span></div>').join('') + '</div>';
  const hh = (m) => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const shot = (f, cap) => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(f).toString('base64') + '"></div><figcaption>' + cap + '</figcaption></figure>';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}h2{font-size:14px;color:#f0e2c2;letter-spacing:1px;margin:14px 0 6px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px}figure{margin:0;flex:1}' +
    '.c{height:430px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;left:-12%;width:124%;top:-330px}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}' +
    '.tiles{display:flex;flex-wrap:wrap;gap:8px}.t{width:100px;height:92px;background:#2a231a;border:1px solid #4a3a26;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.t img{width:46px;height:46px;object-fit:contain;image-rendering:pixelated}.t span{font-size:10px;text-align:center;color:#e8dcc4;line-height:1.15;padding:0 3px}</style>' +
    '<h1>THE MEAT SELLS FRESH</h1><p>Every kill gives meat. One tap: an hour with the knives, and the cuts go in your stash. Sell them inside a day or they turn. People you put down can give meat too, in a sack, and nobody asks.</p>' +
    '<div class="row">' + shot(f1, 'A WON FIGHT: two bison on their side by the road, the two men under a tarp. Before this build, one tap put the meat straight into the food.') +
    shot(f2, 'ONE TAP ON EACH: ' + b.mins / 60 + ' hours on the clock (now ' + hh(b.clock) + '). His phone: "' + b.line.replace(/</g, '&lt;') + '"') + '</div>' +
    '<h2>YOUR STASH, RIGHT AWAY (the items as the game keeps them)</h2>' + tiles(b.bag) +
    '<h2>19 HOURS LATER: TURNING</h2>' + tiles(c.bag) +
    '<h2>6 HOURS AFTER THAT: GONE</h2>' + tiles(e.bag) + '<p style="margin-top:8px">His phone: "' + e.line.replace(/</g, '&lt;') + '"</p>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 80, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify({ a, b }));
  await br.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
