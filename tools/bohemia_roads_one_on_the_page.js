#!/usr/bin/env node
/* ROADS ONE (12/15/26, ask row 1209): the real fight page, standalone, on a board the measure found (its own opts: the district,
   the cell and the ground the map's door stamps), BEFORE (the join without ROADS ONE: ours.json's road_network goes_somewhere false,
   served to the page as it loads) and NOW, at the three glasses (his phone upright 390 x 844, on its side 844 x 390, the 1920 x 1080
   laptop), the whole board pulled out (UI.far) and the camera where the fight opens.
     node tools/bohemia_roads_one_on_the_page.js <outdir> <cases.json>     cases: [{ "name": "...", "opts": {...} }]
   Writes <name>_<before|now>_<glass>_{whole,open}.png and page.json (the board's blocks and the join's own count). */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const GLASSES = [['upright', 390, 844, true], ['sideways', 844, 390, true], ['laptop', 1920, 1080, false]];
(async () => {
  const out = process.argv[2], cases = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')), only = (process.argv[4] || 'upright,sideways,laptop').split(',');
  fs.mkdirSync(out, { recursive: true });
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const { chromium } = require('playwright'); const br = await chromium.launch(); const errs = [], report = [];
  for (const c of cases) for (const when of ['before', 'now']) for (const g of GLASSES.filter(g => only.indexOf(g[0]) >= 0)) {
    const ctx = await br.newContext({ viewport: { width: g[1], height: g[2] }, deviceScaleFactor: 1, hasTouch: g[3], isMobile: g[3] });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(c.name + ' ' + String(e && e.message || e).slice(0, 160)));
    if (when === 'before') await p.route('**/records/target/bb/ours.json', async rt => { const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8'));
      j.road_network.value.goes_somewhere = false; await rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(j) }); });
    await p.addInitScript(o => { window.FIGHT_OPTS = o; try { localStorage.clear(); } catch (e) {} }, Object.assign({ speed: 1, night: false }, c.opts));
    await p.goto('http://localhost:' + srv.address().port + '/slices/BOHEMIA_FIGHT.html', { waitUntil: 'load' });
    await p.waitForFunction(() => { try { return !!eval('FIGHT').S.boardDef && document.getElementById('load').style.display === 'none'; } catch (e) { return false; } }, null, { timeout: 180000 });
    await p.waitForTimeout(3000);
    const info = await p.evaluate(() => { const S = eval('FIGHT').S, B = S.boardDef, L = B.laid; return { blocks: B.blocks, name: B.name, roads: L && L.roads ? { goes: L.roads.goes || 0, pieces: L.roads.goesPieces || 0, ended: (L.roads.ended || []).length, painted: L.roads.painted } : null }; });
    report.push(Object.assign({ case: c.name, when, glass: g[0] }, info));
    await p.screenshot({ path: path.join(out, c.name + '_' + when + '_' + g[0] + '_open.png') });
    await p.evaluate(() => { const U = eval('UI'); try { eval('camMine')(); } catch (e) {} U.zoom = U.far; try { eval('clampCam')(); } catch (e) {} });
    await p.waitForTimeout(900);
    await p.screenshot({ path: path.join(out, c.name + '_' + when + '_' + g[0] + '_whole.png') });
    await ctx.close();
  }
  fs.writeFileSync(path.join(out, 'page.json'), JSON.stringify(report, null, 1));
  await br.close(); srv.close(); console.log(JSON.stringify(report.map(r => [r.case, r.when, r.glass, r.name, r.roads]))); console.log('errors', errs.length, errs.slice(0, 4));
})();
