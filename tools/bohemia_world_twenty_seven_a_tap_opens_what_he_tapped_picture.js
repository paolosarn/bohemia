#!/usr/bin/env node
/* A TAP OPENS WHAT HE TAPPED, the picture for its VOTE card (WORLD 27, 12/6/26; rule 533(a), EYES SIX's raft). The demo on a phone held
   upright, the valley EYES walked (K7QM9X), his first rain at Anarchists by the weather's own clock (the raft gate's own scene,
   gates/a_stranger_meets_the_raft_gate.js S1/S2): the raft tied one block from the town, a real finger on the raft's MIDDLE. Panels:
   the raft on his glass with the finger's spot marked, and what the finger opened. BEFORE is the record's measurement on main (the town).
   node tools/bohemia_world_twenty_seven_a_tap_opens_what_he_tapped_picture.js [--out file.jpg] [--dir dir] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'a_tap_opens.jpg')));
const DIR = path.resolve(ROOT, arg('--dir', path.join(require('os').tmpdir(), 'world27_tap'))); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await D.open({ keepCards: true, profile: 'phone_portrait', fog: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr;
  for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.lakePainted === om.seed && VB.realLake && window.BohemiaFeed && BohemiaFeed.mouth)).catch(() => false)) break; await sleep(500); }
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
  await fr.evaluate(() => { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
    DAY.day = nf.day; DAY.min = Math.max(0, Math.round(nf.t * 1440) - 10); daySync(); BohemiaRainRaft.wasFlow = null; render();
    DAY.min = Math.round(nf.t * 1440) + 2; daySync(); camHold(); render(); });
  await sleep(1500); await fr.evaluate(() => render());
  const s = await fr.evaluate(() => { const RR = BohemiaRainRaft, t = RR.told || {}; const h = RR.hits.find(x => x.s.id === t.id) || RR.hits[0]; const tn = MAP_TOWN_HIT.find(x => x.bld && h && mapIn(x.bld, h.box.x + h.box.w / 2, h.box.y + h.box.h / 2, 2));
    const r = document.getElementById('cv').getBoundingClientRect(); return { box: h && h.box, town: tn && tn.name, cv: { x: r.left, y: r.top } }; });
  if (!s.box) { console.error('no raft drawn'); process.exit(1); }
  const fx = s.cv.x + s.box.x + s.box.w / 2, fy = s.cv.y + s.box.y + s.box.h / 2;
  await d.page.evaluate(([x, y]) => { const m = document.createElement('div'); m.id = '__fingermark'; m.style.cssText = 'position:fixed;left:' + (x - 22) + 'px;top:' + (y - 22) + 'px;width:44px;height:44px;border:3px solid #ff5a3c;border-radius:50%;z-index:99999;pointer-events:none'; document.body.appendChild(m); }, [fx, fy]);
  const f1 = path.join(DIR, 'finger.png'); await d.page.screenshot({ path: f1 });
  await d.page.evaluate(() => { const m = document.getElementById('__fingermark'); if (m) m.remove(); });
  await d.tapAt(fx, fy); await sleep(1600);
  const what = await fr.evaluate(() => ({ tap: window.__MAP_TAP, offered: !!BohemiaRainRaft.offered, town: !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block') }));
  const f2 = path.join(DIR, 'opened.png'); await d.page.screenshot({ path: f2 });
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const cell = (f, cap) => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(f).toString('base64') + '"></div><figcaption>' + cap + '</figcaption></figure>';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px}figure{margin:0;flex:1}' +
    '.c{height:620px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;left:0;top:-80px;width:100%}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>A TAP OPENS WHAT YOU TAPPED</h1><p>Small things drawn beside a town (the raft, a gang\'s post, a kill, a leader\'s people) now take the tap when your finger is on them. The town\'s name still opens the town.</p>' +
    '<div class="row">' + cell(f1, 'YOUR FIRST RAIN AT ' + String(s.town || 'ANARCHISTS').toUpperCase() + ': the raft tied one block from the town. The red ring is your finger, on the raft. Before this build that tap opened ' + String(s.town || 'the town').toUpperCase() + '.') +
    cell(f2, 'NOW THE SAME TAP opens the raftman (' + (what.offered ? 'his card' : 'nothing') + '), and the town stays shut (' + (what.town ? 'OPEN' : 'shut') + ').') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 80, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify({ s, what }));
  await br.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
