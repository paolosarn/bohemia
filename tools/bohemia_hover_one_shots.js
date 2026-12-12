#!/usr/bin/env node
/* ============================================================================
   HOVER ONE: THE CARD'S PICTURES (12/12/26; VAMILY rule 618, rule 565(d): no claim without a real picture at both sizes).
   The card on a town, a band, a man and a piece, on his phone (390 x 844, a finger held still) and on a computer (1366 x 768, the
   mouse resting), from the real demo for the map and the real pages for the fight and the crew screen.
     node tools/bohemia_hover_one_shots.js [outdir]   (default records/target/hover_one_12_12)
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname), OUT = path.resolve(process.argv[2] || path.join(ROOT, 'records/target/hover_one_12_12'));
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const serve = () => { const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]), f = path.join(ROOT, u.replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); }); return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv))); };
const said = [];
async function shot(pg, name, frame) {
  const f = frame || pg.mainFrame(); const s = await f.evaluate(() => { const s = BohemiaHover.status(); return { on: s.on, text: s.last && s.last.text, place: s.place }; });
  const p = path.join(OUT, name + '.png'); await pg.screenshot({ path: p }); said.push({ name, on: s.on, text: s.text, place: s.place }); console.log(name, s.on ? 'ON' : 'off', (s.text || '').slice(0, 140));
}
const rest = async (pg, x, y) => { await pg.mouse.move(x, y); await sleep(60); await pg.mouse.move(x + 1, y); await sleep(500); };
const hold = async (pg, x, y) => { const cdp = await pg.context().newCDPSession(pg); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(650); return cdp; };
const lift = async (cdp) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(600); };

(async () => {
  const { open, offTheTown } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  for (const prof of ['phone_portrait', 'computer']) {
    const d = await open({ profile: prof, fog: false }); const fr = d.fr, pg = d.page, phone = prof !== 'computer', tag = phone ? 'PHONE' : 'COMPUTER';
    await sleep(5000); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await fr.evaluate(offTheTown).catch(() => null); await sleep(1500);
    const fb = await (await fr.frameElement()).boundingBox();
    const town = await fr.evaluate(() => { render(); const c = document.getElementById('cv').getBoundingClientRect(), k = c.width / CVW;
      const t = MAP_TOWN_HIT.filter(q => q.plate && q.plate.y > 160 && q.plate.y < CVH - 320 && q.plate.x > 40 && q.plate.x + q.plate.w < CVW - 40)[0];
      return t ? { x: c.left + (t.plate.x + t.plate.w / 2) * k, y: c.top + (t.plate.y + t.plate.h / 2) * k } : null; });
    if (town) { if (phone) { const c = await hold(pg, fb.x + town.x, fb.y + town.y); await shot(pg, 'MAP_TOWN_' + tag, fr); await lift(c); } else { await rest(pg, fb.x + town.x, fb.y + town.y); await shot(pg, 'MAP_TOWN_' + tag, fr); await pg.mouse.move(5, 5); } }
    const you = await fr.evaluate(() => { const c = document.getElementById('cv').getBoundingClientRect(), k = c.width / CVW, Y = MAP_DREW.you; return Y ? { x: c.left + Y.x * k, y: c.top + (Y.y - Math.max(12, (Y.h || 40) * 0.4)) * k } : null; });
    if (you) { if (phone) { const c = await hold(pg, fb.x + you.x, fb.y + you.y); await shot(pg, 'MAP_COMPANY_' + tag, fr); await lift(c); } else { await rest(pg, fb.x + you.x, fb.y + you.y); await shot(pg, 'MAP_COMPANY_' + tag, fr); await pg.mouse.move(5, 5); } }
    const band = await fr.evaluate(() => { try { travelStop(); } catch (e) {} DAY.day = Math.max(DAY.day | 0, 5); try { daySync(); } catch (e) {}
      const W = window.BohemiaWild; if (!W || !W.list) return null; const L = W.list(), N = om.n; let best = null;
      for (let y = -24; y < N + 24; y += 2) for (let x = -24; x < N + 24; x += 2) { if (!cityWalkable(x, y)) continue; const inV = x >= 0 && y >= 0 && x < N && y < N; if (inV && !sightAtOpen(x, y)) continue;
        city.x = x; city.y = y; let n = 0; L.forEach(b => { if (W.heSees(b) && !(b.at.x === b.home.x && b.at.y === b.home.y)) n++; }); if (!best || n > best.n) best = { x, y, n }; }
      if (!best) return null; city.x = best.x; city.y = best.y; try { __G.x = best.x; __G.y = best.y; } catch (e) {} try { render(); } catch (e) {}
      const c = document.getElementById('cv').getBoundingClientRect(), k = c.width / CVW;
      const h = (W.hits || []).filter(q => q && q.box && q.box.x > 30 && q.box.y > 140 && q.box.x + q.box.w < CVW - 30 && q.box.y + q.box.h < CVH - Math.min(320, CVH * 0.3))[0];
      return h ? { x: c.left + (h.box.x + h.box.w / 2) * k, y: c.top + (h.box.y + h.box.h / 2) * k } : null; });
    await sleep(600);
    if (band) { if (phone) { const c = await hold(pg, fb.x + band.x, fb.y + band.y); await shot(pg, 'MAP_BAND_' + tag, fr); await lift(c); } else { await rest(pg, fb.x + band.x, fb.y + band.y); await shot(pg, 'MAP_BAND_' + tag, fr); } }
    await d.close();
  }
  const srv = await serve(), base = 'http://127.0.0.1:' + srv.address().port + '/slices/';
  const { chromium } = require('playwright'); const b = await chromium.launch();
  for (const phone of [true, false]) {
    const tag = phone ? 'PHONE' : 'COMPUTER';
    const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 3 } : { viewport: { width: 1366, height: 768 } });
    let pg = await ctx.newPage(); await pg.goto(base + 'BOHEMIA_FIGHT.html'); await sleep(6500);
    const man = await pg.evaluate(() => { const v = FIGHT.S.units.filter(u => u.side === 'you' && FIGHT.onField(u) && FIGHT.shown(u)).map(u => ({ u, X: sx((u.x + .5 + stagger(u.y)) * UI.tw), Y: sy((u.y + .9) * UI.th) - manH() * .45 })).filter(p => p.X > 40 && p.X < W - 40 && p.Y > TOPH + 160 && p.Y < H - BOTH - 20)[0];
      return v ? { x: v.X, y: v.Y } : null; });
    if (man) { if (phone) { const c = await hold(pg, man.x, man.y); await shot(pg, 'FIGHT_MAN_' + tag); await lift(c); } else { await rest(pg, man.x, man.y); await shot(pg, 'FIGHT_MAN_' + tag); } }
    await pg.close(); pg = await ctx.newPage();
    await pg.goto(base + 'BOHEMIA_ROSTER_SCREEN.html'); await sleep(3500);
    await pg.evaluate(() => { const S = BohemiaRosterScreen.state, me = S.crew[S.sel] || S.crew[0], its = [], ids = {};
      S.crew.forEach(m => ['body', 'main', 'head'].forEach(k => { const g = m.gear && m.gear[k], mine = me.gear && me.gear[k]; if (g && (!mine || g.id !== mine.id) && !ids[g.id] && its.length < 3) { ids[g.id] = 1; its.push(g); } }));
      localStorage.setItem('bohemia.bag.v1', JSON.stringify(its)); });
    await pg.reload(); await sleep(3500);
    if (!phone) { const m = await pg.evaluate(() => { const e = document.querySelectorAll('#front [data-man]')[1] || document.querySelector('[data-man]'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      await rest(pg, m.x, m.y); await shot(pg, 'CREW_MAN_' + tag); await pg.mouse.move(5, 5); }
    await pg.evaluate(() => { const v = document.querySelector('#views button[data-view="bag"]'); if (v) v.click(); }); await sleep(500);
    const it = await pg.evaluate(() => { const e = document.querySelector('#bag .slot[data-bag]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    if (it) { if (phone) { const c = await hold(pg, it.x, it.y); await shot(pg, 'CREW_ITEM_' + tag); await lift(c); } else { await rest(pg, it.x, it.y); await shot(pg, 'CREW_ITEM_' + tag); } }
    await ctx.close();
  }
  await b.close(); srv.close();
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify(said, null, 1));
  console.log('pictures:', said.length, 'cards on:', said.filter(s => s.on).length, '->', OUT);
})().catch(e => { console.error(e); process.exit(1); });
