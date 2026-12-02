#!/usr/bin/env node
/* THE HOUR AT THE GATE, the picture for its VOTE card (WORLD 20, 12/2/26; slices/bohemia_gate_stand.js).
   The demo on a phone held upright, a new crew, the valley K7QM9X, no fog, the 1x pace: 'Walk our colours through two towns' taken at
   the Volunteers (the Anarchists' job), walked to its first gate at the map's near zoom with the camera on him; the hour is paused twice
   on the pad (the pause holds it) and filmed off the game's own camera, a quarter in and three quarters in; then two pictures side by side.
   node tools/bohemia_world_twenty_the_hour_at_the_gate_picture.js [--zoom 3.2] [--out records/target/WORLD_TWENTY_THE_HOUR_AT_THE_GATE.jpg] [--dir shots] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const Z = +arg('--zoom', 3.2), OUT = path.resolve(ROOT, arg('--out', 'records/target/WORLD_TWENTY_THE_HOUR_AT_THE_GATE.jpg'));
const DIR = path.resolve(ROOT, arg('--dir', 'records/target/world20_the_hour_at_the_gate')); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaGateStand && BohemiaGateStand.data, null, { timeout: 300000 });
  await sleep(3000);
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await sleep(250); } return false; };
  const settleOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.ready));
  const g = await fr.evaluate(() => { const b = ctBases().Volunteers; return townDoor(b.x, b.y); });
  await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, g);
  await waitFor(settleOpen, 90000); await sleep(1200);
  const sf = await (await fr.$('#settleFrame')).contentFrame();
  await sf.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 15000 }).catch(() => {});
  const title = await sf.evaluate((id) => { const o = BohemiaBoardShelf.shelf().offers.filter(x => x.id === id)[0]; if (!o) return null;
    const c = Object.assign({}, o, { says: String(o.says).replace(/\{pay\}/g, o.pay) }), S = BohemiaSettlement.state; S.held.push(o.id);
    window.parent.postMessage({ type: 'BOHEMIA_SETTLEMENT', act: 'contract', place: S.place.name, batteries: null, contract: c }, '*'); return o.title; }, 'jb-line-volunteers');
  await sleep(900); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(800);
  const L = await fr.evaluate(() => { const j = LOOP.held.filter(h => h.id === 'jb-line-volunteers')[0]; return j ? j.legs[0] : null; });
  if (!L) { console.log('the line job was not taken (' + title + ')'); await d.close(); process.exit(1); }
  console.log('took "' + title + '"; the first gate ' + L.townName + ' at ' + L.x + ',' + L.y);
  await fr.evaluate((z) => { try { travelSpeedSet(1); } catch (e) {} setZoomAt(z); try { camHold(); } catch (e) {} render(); }, Z);
  await sleep(1500);
  await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); try { camHold(); } catch (e) {} }, [L.x, L.y]);
  const shots = [];
  for (const want of [12, 40]) {
    const ok = await waitFor(() => fr.evaluate((w) => { const s = BohemiaGateStand.state(); return !!s && s.stood >= w; }, want), 60000);
    if (!ok) { console.log('no stand reached ' + want + ' min'); break; }
    await fr.evaluate(() => { try { travelSpeedSet(0); } catch (e) {} try { camHold(); } catch (e) {} render(); });
    await sleep(1400);
    const fb = await (await fr.frameElement()).boundingBox(), iw = await fr.evaluate(() => innerWidth), vw = page.viewportSize().width;
    const st = await fr.evaluate(() => ({ s: BohemiaGateStand.state(), drew: BohemiaGateStand.drew, clock: T.day + ' ' + Math.floor(T.min / 60 % 24) + ':' + String(Math.floor(T.min % 60)).padStart(2, '0'), said: (LOOP.said || []).slice(-1)[0] }));
    const f = path.join(DIR, 'stood_' + want + '.png'); await page.screenshot({ path: f });
    const cr = await fr.evaluate(() => { const r = g.canvas.getBoundingClientRect(); return { l: r.left, t: r.top, s: r.width / CVW }; });
    const k = fb.width / (iw || fb.width); st.cx = (fb.x + (cr.l + st.drew.sx * cr.s) * k) / vw; st.cy = (fb.y + (cr.t + (st.drew.fy - 20) * cr.s) * k) / vw;   /* his crew on the page, in widths */
    shots.push({ f, st }); console.log(JSON.stringify(st));
    await fr.evaluate(() => { try { travelSpeedSet(1); } catch (e) {} });
  }
  await waitFor(() => fr.evaluate(() => !BohemiaGateStand.state()), 30000);
  const after = await fr.evaluate(() => ({ log: (window.__GATE_STAND || []).slice(-3), said: (LOOP.said || []).slice(-2) }));
  console.log('after: ' + JSON.stringify(after)); if (errs.length) console.log('page errors: ' + errs.join(' | '));
  await d.close();
  if (shots.length < 2) process.exit(1);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 900 }, deviceScaleFactor: 1 });
  const crop = async (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const cells = [];
  for (const s of shots) cells.push('<figure><div class="c"><img style="left:' + Math.round(280 - s.st.cx * 1170 * 1.4) + 'px;top:' + Math.round(330 - s.st.cy * 1170 * 1.4) + 'px" src="' + await crop(s.f) + '"></div><figcaption>' + Math.round(s.st.s.stood) + ' MIN STOOD · ' + (s.st.drew ? s.st.drew.folk : 0) + ' FROM THE TOWN LOOKING</figcaption></figure>');
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:15px ui-monospace,Menlo,monospace;padding:18px;width:1180px;box-sizing:border-box}' +
    'h1{font-size:28px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 14px;color:#bfae8e}.row{display:flex;gap:18px}figure{margin:0;flex:1}' +
    '.c{height:620px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;width:1638px}figcaption{margin-top:8px;color:#f0b44c;letter-spacing:1px}</style>' +
    '<h1>THE HOUR AT THE GATE</h1><p>' + (title || '') + ': his crew stands at ' + L.townName + '\'s gate under the client\'s colours; the hour fills on the ground; the town comes out to look.</p><div class="row">' + cells.join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 1180, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 74, fullPage: true }); console.log('wrote ' + path.relative(ROOT, OUT));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
