/* SMALL TWO's drive (12/12/26, VAMILY rule 619 (h) to (n)): the two ways its gates meet the real thing.
   screen(rel)       one of the game's own screen pages, served from the repo (same origin, its data files fetched as on the site),
                     in a phone-sized Chromium page; for a screen the game opens in a frame and talks to by its own API
   demo(profile)     the demo he plays (tools/bohemia_drive_the_demo.js), at the map, ready; town(d) a town's screen through the map's
                     own door (loopOpenTown), the frame returned
   Nothing here decides anything; the gates do. */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(every || 250); } return null; }
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.css': 'text/css', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };

async function screen(rel, opts) {
  opts = opts || {};
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]), f = path.join(ROOT, u.replace(/^\//, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: opts.viewport || { width: 390, height: 844 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  if (opts.init) await page.addInitScript(opts.init);
  await page.goto('http://127.0.0.1:' + server.address().port + '/' + rel);
  return { page, errs, close: async () => { try { await browser.close(); } catch (e) {} server.close(); } };
}

async function demo(profile) {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await D.open({ profile: profile || 'phone_portrait', door: 180000, engage: true });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.stack || e && e.message || e)));
  await waitFor(() => d.fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && typeof ctBases === 'function'), 150000, 500);
  await sleep(1500);
  d.errs = errs; d.profile = profile || 'phone_portrait';
  return d;
}
async function town(d, pick) {
  const P = d.page;
  const up = async () => { for (const x of P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && !BohemiaSettlement.camp().camp && !document.getElementById('arrive'); } catch (e) { return false; } }).catch(() => false)) return x; return null; };
  let sf = await up();
  if (!sf) {
    await d.fr.evaluate((re) => { const bs = ctBases(), ks = Object.keys(bs), n = ks.find(k => new RegExp(re, 'i').test(k) && mapTierOf(k) !== 'camp') || ks.find(k => mapTierOf(k) === 'town') || ks[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); }, pick || 'church').catch(() => {});
    for (let i = 0; i < 60 && !sf; i++) { await sleep(400); sf = await up(); if (!sf && i === 15) await d.fr.evaluate(() => { try { btwFrameRest(); } catch (e) {} }).catch(() => {}); }
    await sleep(1200);
  }
  return sf;
}
/* a real finger (a tap on a phone, a click on a laptop) at a point in a frame */
async function press(d, frame, x, y) { const fb = await (await frame.frameElement()).boundingBox(); if (/^phone/.test(d.profile || 'phone')) await d.page.touchscreen.tap(fb.x + x, fb.y + y); else await d.page.mouse.click(fb.x + x, fb.y + y); }
async function pressSel(d, frame, sel) {
  const r = await frame.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0 ? { x: q.left + q.width / 2, y: q.top + q.height / 2 } : null; }, sel);
  if (!r) return false; await press(d, frame, r.x, r.y); return true;
}
/* a place's box on the town's picture, opened by a real press (BohemiaSettlement.where) */
async function openBox(d, sf, k) {
  for (let i = 0; i < 3; i++) { const w = await sf.evaluate((k) => BohemiaSettlement.where(k), k); if (w) await press(d, sf, w.x, w.y); await sleep(1800);
    if (await sf.evaluate(() => BohemiaSettlement.state.open)) return await sf.evaluate(() => BohemiaSettlement.state.open); }
  return null;
}
module.exports = { screen, demo, town, press, pressSel, openBox, waitFor, sleep, ROOT };
