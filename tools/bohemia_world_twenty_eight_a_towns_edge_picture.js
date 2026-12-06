#!/usr/bin/env node
/* A TOWN'S EDGE AND WASD, the picture for its VOTE card (WORLD 28, 12/6/26; VAMILY rule 534; record
   records/BOHEMIA_WORLD_TWENTY_EIGHT_A_TOWNS_EDGE_AND_WASD_12_6_26.md; gate gates/a_towns_edge_and_wasd_gate.js).
   The demo on a computer, late morning, the game's own camera. Three panels: BEFORE (the mouse on the bare ground: nothing lit, the plain
   arrow, a click only walks), NOW (the mouse on the town: its ground's edge in its colour, the door ring, its name outlined, a hand),
   and the settings card's KEYS list (W A S D walk, the arrows look).
   node tools/bohemia_world_twenty_eight_a_towns_edge_picture.js [--out file.webp] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', 'records/target/WORLD_TWENTY_EIGHT_A_TOWNS_EDGE_AND_WASD.webp'));
const DIR = path.join(require('os').tmpdir(), 'world28_edge'); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'computer', fog: false, keepCards: true });
  const fr = d.fr, page = d.page;
  await sleep(5000);
  await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  const t = await fr.evaluate(() => {
    DAY.min = 11 * 60; try { daySync(); } catch (e) {}
    const bs = ctBases(); let best = null;
    for (const n in bs) { const b = bs[n]; if (mapTierOf(n) !== 'town') continue; for (const [a, c] of [[3, 3], [4, 2], [2, 4]]) { const x = (b.x | 0) + a, y = (b.y | 0) + c; if (cityWalkable(x, y) && !townAtDoor(x, y)) { best = { n, x, y }; break; } } if (best) break; }
    if (!best) return null; try { travelStop(); } catch (e) {} city.x = best.x; city.y = best.y; setZoomAt(4.5); panX = 0; panY = 0; try { camHold(); } catch (e) {} render(); return best; });
  if (!t) throw new Error('no town');
  await sleep(1500);
  const fb = await (await fr.frameElement()).boundingBox();
  const cb = await fr.evaluate(() => { const b = document.getElementById('cv').getBoundingClientRect(); return { x: b.left, y: b.top, k: b.width / CVW }; });
  const at = (sx, sy) => ({ x: fb.x + cb.x + sx * cb.k, y: fb.y + cb.y + sy * cb.k });
  const marks = await fr.evaluate((n) => { render(); const h = MAP_TOWN_HIT.filter(q => q.name === n && q.plate)[0]; const me = iso(city.x, city.y, __MAP_OXY.ox, __MAP_OXY.oy);
    const b = ctBases()[n], tq = iso(b.x, b.y, __MAP_OXY.ox, __MAP_OXY.oy);
    return { plate: h ? { x: h.plate.x + h.plate.w / 2, y: h.plate.y + h.plate.h / 2 } : null, me: { x: me.sx, y: me.sy + TH / 2 }, town: { x: tq.sx, y: tq.sy + TH / 2 } }; }, t.n);
  const shots = [];
  /* BEFORE: the mouse on the bare ground below him */
  const bare = at(marks.me.x + 120, marks.me.y + 90); await page.mouse.move(bare.x, bare.y); await sleep(200); await page.mouse.move(bare.x + 1, bare.y); await sleep(700);
  const centre = at((marks.me.x + marks.town.x) / 2, (marks.me.y + marks.town.y) / 2 - 20);
  const clip = { x: Math.max(0, centre.x - 230), y: Math.max(0, centre.y - 200), width: 460, height: 400 };
  let f = path.join(DIR, 'before.png'); await page.screenshot({ path: f, clip }); shots.push({ f, cap: 'THE MOUSE ON THE BARE GROUND: nothing lights and the cursor is the plain arrow. A click here only walks.' });
  if (marks.plate) { const p = at(marks.plate.x, marks.plate.y); await page.mouse.move(p.x, p.y); await sleep(200); await page.mouse.move(p.x + 1, p.y); await sleep(800); }
  const st = await fr.evaluate(() => BohemiaTownEdge.status());
  f = path.join(DIR, 'now.png'); await page.screenshot({ path: f, clip }); shots.push({ f, cap: 'THE MOUSE ON ' + String(t.n).toUpperCase() + ': its ground lights its edge in its colour, the door you go in by gets a ring, its name is boxed, and the cursor is a hand. A click here goes in.' });
  await page.evaluate(async () => { try { BohemiaSettings.open(); } catch (e) {} await new Promise(r => setTimeout(r, 900)); const k = document.getElementById('setkeys'); if (k) k.scrollIntoView({ block: 'center' }); });
  await sleep(500);
  const kb = await page.evaluate(() => { const k = document.getElementById('setkeys'); if (!k) return null; const r = k.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  f = path.join(DIR, 'keys.png'); if (kb) await page.screenshot({ path: f, clip: { x: Math.max(0, kb.x - 8), y: Math.max(0, kb.y - 8), width: kb.w + 16, height: Math.min(kb.h + 16, 520) } });
  shots.push({ f, cap: 'ON A COMPUTER: W A S D walk your crew (hold to keep walking, let go to stop; walk into a town to go in), the arrows look around. The keys list is in the settings (Esc).' });
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1180, height: 900 }, deviceScaleFactor: 1 });
  const cell = s => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(s.f).toString('base64') + '"></div><figcaption>' + s.cap.replace(/</g, '&lt;') + '</figcaption></figure>';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:1180px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px}figure{margin:0;flex:1}' +
    '.c{height:440px;overflow:hidden;border:2px solid #3a2f22;display:flex;align-items:center;justify-content:center;background:#0c0a07}.c img{max-width:100%;max-height:100%}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>WHERE A CLICK GOES IN, AND WASD</h1><p>You always know where a click enters a town and where it only walks. On a computer, W A S D walk your crew.</p>' +
    '<div class="row">' + shots.map(cell).join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 1180, height: h });
  const png = OUT.replace(/\.webp$/, '.png'); await p.screenshot({ path: png, fullPage: true }); await br.close();
  try { require('child_process').execFileSync('python3', ['-c', 'import sys; from PIL import Image; Image.open(sys.argv[1]).save(sys.argv[2], "WEBP", quality=80)', png, OUT]); fs.unlinkSync(png); } catch (e) { console.log('kept the png'); }
  console.log('wrote ' + OUT + ' ' + JSON.stringify({ town: t.n, edge: st.drew }));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
