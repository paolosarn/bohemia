#!/usr/bin/env node
/* SCAVENGE ONE: the scavenge game on its bench (opened alone, it draws its own phone), phone upright and sideways; shots to a folder.
   node records/scavenge_one/bench.js <outdir> [seed] [kind] */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.resolve(__dirname, '../..');
const OUT = process.argv[2] || '/tmp', SEED = process.argv[3] || '11', KIND = process.argv[4] || 'suburb';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const { chromium } = require('playwright'); const br = await chromium.launch();
  for (const [tag, vp] of [['upright', { width: 390, height: 844 }], ['sideways', { width: 844, height: 390 }]]) {
    const ctx = await br.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
    await p.goto(base + '/slices/BOHEMIA_SCAVENGE.html?bench=' + KIND + '&seed=' + SEED);
    await p.waitForFunction(() => window.SCAV && ['play', 'empty', 'failed'].includes(SCAV.phase), null, { timeout: 90000 });
    await p.waitForTimeout(1500);
    const shot = async (n) => { await p.screenshot({ path: path.join(OUT, tag + '_' + n + '.png') }); };
    await shot('1_board');
    let st = await p.evaluate(() => SCAV.state());
    console.log(tag, 'phase', st.phase, 'spots', st.spots.map(s => s.kind + '@' + s.px + ',' + s.py).join(' '), 'phone', JSON.stringify(st.phone), 'grid', st.grid, 'men', st.men.length, 'knot', JSON.stringify(st.knot.slice(0, 4)));
    console.log(' phoneState', JSON.stringify(await p.evaluate(() => window.BohemiaPhone && BohemiaPhone.scavState ? BohemiaPhone.scavState() : null)).slice(0, 600));
    for (let k = 0; k < 2; k++) {
      const s = (await p.evaluate(() => SCAV.state())).spots.filter(q => q.state === 'open')[0]; if (!s) break;
      if (k === 1) { const b = await p.evaluate((kk) => { const e = document.querySelector('#bohphone .scv .sr[data-k="' + kk + '"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, s.kind); if (b) { await p.touchscreen.tap(b.x, b.y); console.log(' sent by the phone row', s.kind); } else await p.touchscreen.tap(s.px, s.py); }
      else await p.touchscreen.tap(s.px, s.py);
      for (let i = 0; i < 200; i++) { if (await p.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await p.waitForTimeout(40); }
      const a = (await p.evaluate(() => SCAV.state())).act; if (!a) { console.log(' no phrase'); break; }
      let mid = false;
      for (const nt of a.notes) {
        await p.evaluate(at => new Promise(r => { const f = () => { const d = at - performance.now(); d <= 1 ? r() : setTimeout(f, Math.min(d, 30)); }; f(); }), nt.at);
        await p.touchscreen.tap(vp.width * 0.4, vp.height * 0.5);
        if (!mid && nt.i >= 1) { mid = true; await shot('2_phrase_' + k); }
      }
      for (let i = 0; i < 200; i++) { if (await p.evaluate(() => !SCAV.act)) break; await p.waitForTimeout(40); }
      await p.waitForTimeout(350); await shot('3_pop_' + k);
      await p.waitForTimeout(700); await shot('4_bag_' + k);
    }
    /* LEAVE on the phone -> THE HAUL */
    const lv = await p.evaluate(() => { const e = document.querySelector('#bohphone .scv .sgo'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: e.textContent }; });
    console.log(' leave button', JSON.stringify(lv));
    if (lv) await p.touchscreen.tap(lv.x, lv.y);
    await p.waitForTimeout(1600); await shot('5_haul');
    st = await p.evaluate(() => SCAV.state()); console.log(' haul', JSON.stringify(st.haul), 'phase', st.phase);
    const tk = await p.evaluate(() => { const e = document.querySelector('#bohphone .scv .sgo'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: e.textContent }; });
    console.log(' take button', JSON.stringify(tk));
    if (tk) await p.touchscreen.tap(tk.x, tk.y);
    await p.waitForTimeout(420); await shot('6_taking');
    await p.waitForTimeout(2500);
    st = await p.evaluate(() => SCAV.state()); console.log(' done', JSON.stringify(st.done && { why: st.done.why, finds: st.done.finds.map(f => f.got) }), 'icons', st.icons.map(i => i.where + ':' + i.got).join(' '));
    console.log(' errors', errs.slice(0, 5));
    await ctx.close();
  }
  await br.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
