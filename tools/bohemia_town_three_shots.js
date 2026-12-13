#!/usr/bin/env node
/* BOHEMIA -- TOWN THREE SHOTS (TOWN THREE 12/13/26, VAMILY rule 634 (a), (b), (c) tier).
 * Opens the real settlement screen at phone size over a local server and photographs every tappable spot that the place draws
 * as a thing of its own (the hiring post, the bar, the scavenge ground), upright (390 x 844) and sideways (844 x 390), by day
 * and by night, at every place in the county list and at the company's own camp. For each spot it writes what is drawn there
 * (view.spots: its art's name, where it stands on the glass) and a crop of it at three times the phone's pixels.
 *   node tools/bohemia_town_three_shots.js before|after [PLACE ...]
 * Writes records/target/town_three/<tag>_<place>_<up|side>[_night].png (full glass) and <tag>_crop_<place>_<spot>_<up|side>.png,
 * and records/target/town_three/SHOTS_<tag>.json. PNGs are turned to webp by the caller (tools/bohemia_town_three_webp.py).
 */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const { chromium } = require('playwright');
const REPO = path.dirname(__dirname);
const TAG = process.argv[2] || 'after';
const ONLY = process.argv.slice(3);
const OUT = path.join(REPO, 'records/target/town_three');
fs.mkdirSync(OUT, { recursive: true });
const PLACES = JSON.parse(fs.readFileSync(path.join(REPO, 'banks/BOHEMIA_WHO_LIVES_WHERE_10_17_26.json'), 'utf8')).places;
const SHOT = ['THE TUNNELS (Homeless)', 'JEAN', 'THE COLORFUL CAMP', 'HENDERSON', 'THE CHAPEL (Church)', 'THE STRIP (Mob)', 'HOOVER DAM', 'THE SHOPS (Trades)'];
const PORT = 8800 + Math.floor(Math.random() * 90);
const slug = s => s.replace(/[^A-Z0-9]+/gi, '_').replace(/^_|_$/g, '');
(async () => {
  const srv = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: REPO, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 900));
  const b = await chromium.launch();
  const out = { tag: TAG, places: [], camp: {}, errors: [] };
  for (const side of [false, true]) {
    const ctx = await b.newContext({ viewport: side ? { width: 844, height: 390 } : { width: 390, height: 844 }, deviceScaleFactor: 3 });
    const p = await ctx.newPage();
    p.on('pageerror', e => out.errors.push((side ? 'side ' : 'up ') + String(e).slice(0, 200)));
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html?place=HENDERSON&tier=town');
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.folk().length, { timeout: 60000 });
    const o = side ? 'side' : 'up';
    const list = PLACES.filter(pl => ONLY.length ? ONLY.indexOf(pl.name) >= 0 : true);
    for (const pl of list) {
      for (const night of [false, true]) {
        if (night && SHOT.indexOf(pl.name) < 0) continue;
        await p.evaluate(a => BohemiaSettlement.open({ place: { name: a.pl.name, tier: a.pl.tier }, traits: [], night: a.night, arrival: false }), { pl, night });
        await p.waitForTimeout(1600);
        await p.waitForFunction(() => BohemiaSettlement.ready(), { timeout: 20000 }).catch(() => {});
        await p.waitForTimeout(600);
        const r = await p.evaluate(() => {
          const S = BohemiaSettlement, order = S.order(), signs = S.signs ? S.signs() : [], sp = S.spots ? S.spots() : null;
          return { order, signs, spots: sp, night: S.night(), lot: S.lot ? S.lot() : null };
        });
        r.name = pl.name; r.tier = pl.tier; r.side = side; r.nightAsked = night;
        out.places.push(r);
        if (SHOT.indexOf(pl.name) >= 0 || ONLY.length) {
          await p.screenshot({ path: path.join(OUT, TAG + '_' + slug(pl.name) + '_' + o + (night ? '_night' : '') + '.png') });
          if (!night) for (const k of ['hall', 'bar', 'lot']) {
            if (r.order.indexOf(k) < 0) continue;
            const g = await p.evaluate(k => { const S = BohemiaSettlement; S.where(k); const sp = S.spots ? S.spots() : null; if (sp && sp[k] && sp[k].glass) return sp[k].glass; const sg = (S.signs ? S.signs() : []).filter(s => s.k === k)[0]; if (!sg) return null; const v = S._view(); return [v.ox + sg.r[0] * v.s, v.oy + sg.r[1] * v.s, v.ox + sg.r[2] * v.s, v.oy + (sg.r[4] || sg.r[3]) * v.s]; }, k);
            await p.waitForTimeout(900);
            const g2 = await p.evaluate(k => { const S = BohemiaSettlement; const sp = S.spots ? S.spots() : null; if (sp && sp[k] && sp[k].glass) return sp[k].glass; const sg = (S.signs ? S.signs() : []).filter(s => s.k === k)[0]; if (!sg) return null; const v = S._view(); return [v.ox + sg.r[0] * v.s, v.oy + sg.r[1] * v.s, v.ox + sg.r[2] * v.s, v.oy + (sg.r[4] || sg.r[3]) * v.s]; }, k);
            const vw = side ? 844 : 390, vh = side ? 390 : 844;
            if (g2) { const pad = 40, x = Math.max(0, g2[0] - pad), y = Math.max(0, g2[1] - pad), w = Math.min(vw - x, g2[2] - g2[0] + pad * 2), h = Math.min(vh - y, g2[3] - g2[1] + pad * 2);
              if (w > 10 && h > 10) await p.screenshot({ path: path.join(OUT, TAG + '_crop_' + slug(pl.name) + '_' + k + '_' + o + '.png'), clip: { x, y, width: w, height: h } }); }
            await p.screenshot({ path: path.join(OUT, TAG + '_' + slug(pl.name) + '_' + k + '_' + o + '.png') });
          }
        }
      }
    }
    if (!ONLY.length || ONLY.indexOf('CAMP') >= 0) {
      await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'YOUR CAMP', tier: 'camp', district: 'suburb', block: [40, 40] }, camp: true, arrival: false, day: 3, min: 600, night: false, traits: [] }));
      await p.waitForTimeout(5000);
      out.camp[o] = await p.evaluate(() => { const S = BohemiaSettlement; return { order: S.order(), signs: S.signs ? S.signs() : [], spots: S.spots ? S.spots() : null, lot: S.lot ? S.lot() : null }; });
      await p.screenshot({ path: path.join(OUT, TAG + '_CAMP_' + o + '.png') });
      const g = await p.evaluate(() => { const S = BohemiaSettlement; if (S.order().indexOf('lot') < 0) return null; S.where('lot'); return true; });
      if (g) { await p.waitForTimeout(900); await p.screenshot({ path: path.join(OUT, TAG + '_CAMP_lot_' + o + '.png') }); }
    }
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'SHOTS_' + TAG + '.json'), JSON.stringify(out, null, 1));
  console.log('places', out.places.length, 'errors', out.errors.length, out.errors.slice(0, 5));
  await b.close(); srv.kill();
})().catch(e => { console.error(e); process.exit(1); });
