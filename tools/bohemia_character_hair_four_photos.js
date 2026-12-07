#!/usr/bin/env node
/* BOHEMIA -- CHARACTER [hair four]: THE NEW CUTS PHOTOGRAPHED IN THE REAL GAME, AT A PHONE'S SIZE (VAMILY rule 565(d): no lane
   says a thing is live without a real picture from the live build).

   The way he gets there, in the real alpha: a town (the settlement screen, a frame below the top, the way the city hosts it),
   tap the barber, Sit in the chair, The mirror; the HAIR tab; one tap on the new cut. Photographed on a 390 x 844 phone (two
   device pixels a CSS pixel), the mirror turned to the front, the side and the back (its own arrows, a tap each), and the face.
       node tools/bohemia_character_hair_four_photos.js [tag,tag] [demo]
           -> records/target/character/hair_four/IN_THE_GAME_<tag>.webp (and _demo when the demo cut is the page)
*/
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const OUT = path.join(ROOT, 'records/target/character/hair_four');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.css': 'text/css' };
const CUTS = { fauxhawk_wolf_cut: 'brown', emo_side_part: 'dyed_black', side_swoop: 'black', scene_chop: 'auburn', straight_curtain: 'black' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
(async () => {
  const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(CUTS);
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const PORT = srv.address().port;
  const { chromium } = require('playwright');
  const b = await chromium.launch(); fs.mkdirSync(OUT, { recursive: true });
  const report = {};
  for (const tag of only) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ALPHA_0_9.html', { waitUntil: 'load' });
    await require(path.join(ROOT, 'tools', 'bohemia_open_the_game.js')).openTheGame(p).catch(() => false);
    await p.waitForFunction(() => typeof buildFaceEditor === 'function', null, { timeout: 120000 });
    await p.evaluate(() => { const f = document.getElementById('front'); if (f) f.click(); });
    await p.waitForTimeout(800);
    await p.evaluate(() => { const f = document.createElement('iframe'); f.id = '__settle'; f.src = 'BOHEMIA_SETTLEMENT_SCREEN.html';
      f.style.cssText = 'position:fixed;inset:0;width:390px;height:844px;z-index:99999;border:0;background:#000'; document.body.appendChild(f); });
    let S = null;
    for (let i = 0; i < 160 && !S; i++) { await p.waitForTimeout(250); S = p.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url())); if (S && !(await S.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.ready()).catch(() => false))) S = null; }
    await S.evaluate(() => BohemiaSettlement.open({ place: { tier: 'town', name: 'THE WASH, NORTH LAS VEGAS' }, traits: [], batteries: 20 })); await S.waitForTimeout(700);
    const fb = await (await S.frameElement()).boundingBox();
    await S.evaluate(() => BohemiaSettlement.where('barber')); await S.waitForTimeout(300);   /* the first call brings it into view */
    const pt = await S.evaluate(() => BohemiaSettlement.where('barber'));
    await p.mouse.click(fb.x + pt.x, fb.y + pt.y + 20); await S.waitForTimeout(900);
    if (!(await S.evaluate(() => BohemiaSettlement.state.open === 'barber'))) { await p.mouse.click(fb.x + pt.x, fb.y + pt.y); await S.waitForTimeout(900); }
    await S.click('#sbody .act:has-text("Sit in the chair")'); await S.waitForTimeout(400);
    /* the man he made before, as he walked in (his own cut); the cut is put on by a real tap below */
    await S.evaluate((c) => localStorage.setItem('bohemia.main.v1', JSON.stringify({ look: 'main', name: 'CHUY', parts: { skin: 'tan', hair: 'own', colour: c || 'brown', beard: null, mark: null }, made: true, at: Date.now() - 5000 })), CUTS[tag]);
    await S.click('#sbody .act:has-text("The mirror")'); await p.waitForTimeout(2600);
    const tapSel = async (sel) => { const r = await p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, sel);
      if (!r) return false; await p.touchscreen.tap(r.x, r.y); return true; };
    await tapSel('#mainmaker .tab[data-tab="hair"]'); await p.waitForTimeout(900);
    const tapped = await tapSel('#mainmaker .tile[data-row="hair"][data-v="' + tag + '"]');
    await p.waitForTimeout(2600);
    const st = await p.evaluate(() => ({ parts: window.__MAIN_MAKER && window.__MAIN_MAKER.parts, facts: (document.querySelector('#mainmaker .facts') || {}).textContent,
      tiles: [...document.querySelectorAll('#mainmaker .tile[data-row="hair"]')].map(t => t.dataset.v).slice(0, 8) }));
    const shots = [];
    const shot = async (name) => { const f = path.join(OUT, 'IN_THE_GAME_' + tag + '_' + name + '.png'); await p.screenshot({ path: f }); shots.push(f); };
    await shot('front');
    /* the mirror's own turn: its arrow buttons when it has them, else the arrow keys */
    for (const [name, n] of [['side', 2], ['back', 2]]) {
      for (let i = 0; i < n; i++) {
        const r = await tapSel('#mainmaker .turn.r');
        if (!r) await p.keyboard.press('ArrowRight');
        await p.waitForTimeout(500);
      }
      await p.waitForTimeout(700); await shot(name);
    }
    report[tag] = { tapped, parts: st.parts, line: st.facts, first_tiles: st.tiles, errors: errs.slice(0, 3), shots: shots.map(f => path.relative(ROOT, f)) };
    console.log(tag, JSON.stringify(report[tag]));
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'IN_THE_GAME.json'), JSON.stringify(report, null, 1));
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
