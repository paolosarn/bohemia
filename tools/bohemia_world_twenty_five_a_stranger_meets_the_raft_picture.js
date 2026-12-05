#!/usr/bin/env node
/* A STRANGER MEETS THE RAFT, the picture for its VOTE card (WORLD 25, 12/5/26; ask row 874; slices/bohemia_rain_raft.js townDrains and
   tellNearest; the gate gates/a_stranger_meets_the_raft_gate.js runs the same scenes). The demo on a phone held upright, his new game in
   the dark (fog on), the demo's own code K7QM9X: the valley and the first town EYES FIVE walked. Three panels from the game's own camera,
   a little closer than the map's own zoom so a phone's picture shows the water:
     BEFORE: his first rain at his first town with the town drains taken out in memory (drain_blocks 0, the way it was)
     NOW: the same rain, the same seat
     THE DARK OPENS: stood seven blocks from a landing under the fog, the washes start, the post names it and the dark opens over it
   node tools/bohemia_world_twenty_five_a_stranger_meets_the_raft_picture.js [--out file.jpg] [--dir dir] [--zoom 2.4] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'a_stranger_meets_the_raft.jpg')));   /* the card's picture is this saved as WebP: records/target/WORLD_TWENTY_FIVE_A_STRANGER_MEETS_THE_RAFT.webp */
const DIR = path.resolve(ROOT, arg('--dir', path.join(require('os').tmpdir(), 'world25_a_stranger_meets_the_raft'))); fs.mkdirSync(DIR, { recursive: true });
const ZOOM = +arg('--zoom', 2.4);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: true, keepCards: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, page = d.page;
  for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.lakePainted === om.seed && VB.realLake && window.BohemiaFeed && BohemiaFeed.mouth)).catch(() => false)) break; await sleep(500); }
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
  const home = await fr.evaluate(() => [city.x, city.y]);
  const said = () => fr.evaluate(() => { const p = BohemiaFeed.read({}).filter(q => q.handle === '@thewash'); return p.length ? p[0].text : ''; });
  const RAIN = (o) => fr.evaluate((o) => { const RR = BohemiaRainRaft, W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
    if (!window.__DB) window.__DB = RR.data.raft.drain_blocks; RR.data.raft.drain_blocks = o.off ? 0 : window.__DB; RR.net = null;
    city.x = o.at[0]; city.y = o.at[1]; CITY_GLIDE.tx = null;
    DAY.day = nf.day; DAY.min = Math.max(0, Math.round(nf.t * 1440) - 10); daySync(); RR.wasFlow = null; RR.told = null; render();
    DAY.min = Math.round(nf.t * 1440) + 2; daySync(); setZoomAt(o.zoom); camHold(); render();
    const st = RR.stops().filter(s => s.kind === 'raft');
    return { landings: st.length, nearest: Math.min(99, ...st.map(s => Math.max(Math.abs(s.land[0] - city.x), Math.abs(s.land[1] - city.y)))), told: RR.told }; }, o);
  const shots = [];
  /* where he and the named raft stand on the glass (CSS px of the page): the panel is cut square round both */
  const frameOf = (asp, least) => fr.evaluate(([asp, least]) => { const r = document.getElementById('cv').getBoundingClientRect(), y = MAP_DREW.you || { x: 195, y: 300, w: 56, h: 72 }, RR = BohemiaRainRaft, t = RR.told || {}, h = RR.hits.find(q => q.s.id === t.id);
    const pts = [[y.x - y.w * 0.4, y.y - y.h * 0.55], [y.x + y.w * 0.4, y.y + y.h * 0.3]]; if (h) { pts.push([h.box.x, h.box.y], [h.box.x + h.box.w, h.box.y + h.box.h]); }
    const X0 = Math.min(...pts.map(q => q[0])), X1 = Math.max(...pts.map(q => q[0])), Y0 = Math.min(...pts.map(q => q[1])), Y1 = Math.max(...pts.map(q => q[1]));
    const w = Math.min(innerWidth, Math.max(least, X1 - X0 + 50, (Y1 - Y0 + 50) * asp)), hh = w / asp;
    const x = Math.max(0, Math.min(innerWidth - w, r.left + (X0 + X1) / 2 - w / 2)), yy = Math.max(0, r.top + (Y0 + Y1) / 2 - hh / 2);
    return { x, y: yy, w, h: hh, W: innerWidth }; }, [asp, least]);
  const a = await RAIN({ off: true, at: home, zoom: ZOOM });
  await sleep(2000); await fr.evaluate(() => render()); await sleep(400);
  const da = await fr.evaluate(() => Object.assign({}, BohemiaRainRaft.drew)); const fa = await frameOf(1, 170);
  let f = path.join(DIR, 'before.png'); await page.screenshot({ path: f });
  shots.push({ f, fo: fa, cap: 'BEFORE: his first rain at Anarchists, his first town. ' + a.landings + ' raft landings in the whole valley, the nearest ' + a.nearest + ' blocks away in the dark. Nothing of the water on his screen.' });
  const b = await RAIN({ off: false, at: home, zoom: ZOOM });
  await sleep(2000); await fr.evaluate(() => render()); await sleep(400);
  const db = await fr.evaluate(() => Object.assign({}, BohemiaRainRaft.drew)); const fb = await frameOf(1, 170);
  const pb = await said();
  f = path.join(DIR, 'now.png'); await page.screenshot({ path: f });
  shots.push({ f, fo: fb, cap: 'NOW: the same rain. Every town\'s drain runs under the streets to the wash: ' + b.landings + ' landings, one at his door (' + b.nearest + ' block). The street floods, the raft is tied there with its name on it. His phone: "' + pb + '"' });
  /* the dark opens: stood seven blocks from a landing under the fog */
  const c = await fr.evaluate((zoom) => { const RR = BohemiaRainRaft, st = RR.stops().filter(s => s.kind === 'raft'), hid = (q) => fogHides(q[0], q[1]); let pick = null;
    for (const L of st) { if (!hid(L.at) || pick) continue;
      for (let r = 7; r <= 9 && !pick; r++) for (let dy = -r; dy <= r && !pick; dy++) for (let dx = -r; dx <= r && !pick; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = L.land[0] + dx, y = L.land[1] + dy; if (!cityWalkable(x, y)) continue; const dist = s => Math.max(Math.abs(s.land[0] - x), Math.abs(s.land[1] - y));
        if (st.some(o => o !== L && dist(o) <= r + 1)) continue; pick = { L, at: [x, y] }; } }
    if (!pick) return null;
    city.x = pick.at[0]; city.y = pick.at[1]; CITY_GLIDE.tx = null; try { fogReveal(city.x, city.y, 2); } catch (e) {}
    setZoomAt(zoom * 0.55); camHold(); RR.wasFlow = false; RR.told = null; render(); render(); return { town: pick.L.towns[0].name, told: RR.told }; }, ZOOM);
  if (c) { await sleep(2000); await fr.evaluate(() => render()); await sleep(400);
    const pc = await said(); const fc = await frameOf(2, 300); f = path.join(DIR, 'dark.png'); await page.screenshot({ path: f });
    shots.push({ f, fo: fc, cap: 'THE DARK OPENS: out on the map, ' + c.told.blocks + ' blocks from ' + c.town + ' under the fog. The washes start, his phone names it ("...' + pc.replace(/^.*(nearest one ties up by [a-z ]+)\..*$/, '$1') + '") and the dark opens over its raft.' }); }
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const cell = (s, PW) => { const k = PW / s.fo.w; return '<figure style="width:' + PW + 'px"><div class="c" style="width:' + PW + 'px;height:' + Math.round(s.fo.h * k) + 'px"><img style="width:' + (s.fo.W * k).toFixed(1) + 'px;left:' + (-s.fo.x * k).toFixed(1) + 'px;top:' + (-s.fo.y * k).toFixed(1) + 'px" src="data:image/png;base64,' + fs.readFileSync(s.f).toString('base64') + '"></div><figcaption>' + s.cap.replace(/</g, '&lt;') + '</figcaption></figure>'; };
  const cells = [shots[0], shots[1]].map(s => cell(s, 425)), wide = shots[2] ? cell(shots[2], 864) : '';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:12px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px;margin-bottom:14px}figure{margin:0}' +
    '.c{overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;image-rendering:pixelated}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>A STRANGER MEETS THE RAFT</h1><p>In your first rain there is a raft near you now. Most towns have a landing, your phone says where the nearest is, and the dark opens over it.</p><div class="row">' + cells.join('') + '</div><div class="row">' + wide + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 82, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify({ before: a, drewBefore: da, now: b, drewNow: db, dark: c }));
  await br.close();
})().catch(e => { console.error(e); process.exit(1); });
