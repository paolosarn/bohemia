#!/usr/bin/env node
/* THE COOK SMOKES WHAT TURNS, the picture for its VOTE card (CAMP SEVEN, 12/6/26; VAMILY rule 522(e); the gate
   gates/the_cook_at_camp_gate.js plays the same). The demo on a phone held upright. Panels from the game's own camera:
     1 THE MAP: Graciela the cook with the company, one tap on a coyote kill: 20 minutes on the clock, not the hour, and she says so
       from her own mouth with her face (the map's voice);
     2 THE CAMP: a second kill at his feet and a turning cut in the stash, MAKE CAMP: she butchers the kill there and smokes the turning
       cut into the wagon's food; her line at the top of the camp with her face;
   and under them the stash's own meat as his stash keeps it, before the camp and after, with the wagon's food. Nothing saved.
   node tools/bohemia_camp7_the_cook_picture.js [--out file.png] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'the_cook_smokes.png')));
const DIR = path.join(require('os').tmpdir(), 'camp7_cook'); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => window.BohemiaCarcass && BohemiaCarcass.ready && BohemiaCarcass.ready() && window.BohemiaCamp && BohemiaCamp.LOADED.read, null, { timeout: 300000 });
  await fr.evaluate(drive.offTheTown).catch(() => null);
  /* the map's voice waits out the first sixty seconds of play (rule 32a) */
  await fr.waitForFunction(() => { const t0 = window.HUNT_T0; return t0 && performance.now() - t0 > 62000; }, null, { timeout: 180000 }).catch(() => null);
  const a = await fr.evaluate(() => { BohemiaCamp.hire('cook'); BohemiaCarcass.reset(); localStorage.setItem('bohemia.bag.v1', '[]');
    const c = BohemiaCarcass.fightHome({ outcome: { victory: true, bodies: [{ kind: 'coyote', beast: true }, { kind: 'coyote', beast: true }] }, at: { gx: city.x, gy: city.y } });
    try { setZoomAt(2.6); camHold(); } catch (e) {} render(); const p = BohemiaCamp.person('cook'); return { id: c && c.id, t0: T.day * 1440 + T.min, cook: p.name, look: p.look }; });
  const b = await fr.evaluate((a) => { BohemiaCarcass.take(a.id); try { camHold(); } catch (e) {} render(); const L = BohemiaCarcass.last().taken.slice(-1)[0] || {}; return { mins: T.day * 1440 + T.min - a.t0, line: L.line }; }, a);
  await page.waitForFunction(() => { const fs = [...document.querySelectorAll('iframe')].map(f => { try { return f.contentDocument; } catch (e) { return null; } }).filter(Boolean); return fs.some(doc => { const v = doc.getElementById('bmvoice'); return v && v.offsetWidth > 0 && /jefe/.test(v.textContent); }); }, null, { timeout: 20000 }).catch(() => null);
  await sleep(1200); const f1 = path.join(DIR, 'map.png'); await page.screenshot({ path: f1 });
  /* the camp: a second kill at his feet, a turning cut and a fresh one in the stash, his men whole */
  const before = await fr.evaluate(() => { const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.men) { for (const k in s.men) { const m = s.men[k]; m.lostHp = 0; m.lostH = 0; m.lostB = 0; m.wound = null; } localStorage.setItem(KEY, JSON.stringify(s)); }
    const C = BohemiaCarcass, bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); const t = C.cutItem('meat', 'bighorn', 40); t.fresh = 200; bag.unshift(t);
    localStorage.setItem('bohemia.bag.v1', JSON.stringify(bag)); C.spoil(0);   /* the stash's own names, fresh or turning, from the meat's module */
    const bag2 = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]');
    C.fightHome({ outcome: { victory: true, bodies: [{ kind: 'feral_hog', beast: true }] }, at: { gx: city.x, gy: city.y } });
    const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); return { bag: bag2.filter(i => i.kind === 'meat').map(i => ({ name: i.name, icon: i.icon })), food: W.food | 0 }; });
  await fr.evaluate(() => BohemiaMapCamp.make());
  const sf = await (async () => { for (let k = 0; k < 120; k++) { const f = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())); if (f && await f.evaluate(() => !!window.__CAMP_SAID).catch(() => false)) return f; await sleep(500); } return null; })();
  await sleep(900); const f2 = path.join(DIR, 'camp.png'); await page.screenshot({ path: f2 });
  const after = await fr.evaluate(() => { const bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'), W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}');
    return { bag: bag.filter(i => i.kind === 'meat').map(i => ({ name: i.name, icon: i.icon })), food: W.food | 0, camp: BohemiaCarcass.last().camp || null }; });
  const said = sf ? await sf.evaluate(() => window.__CAMP_SAID).catch(() => null) : null;
  await fr.evaluate(() => { try { campBreak('left'); } catch (e) {} BohemiaCamp.letGo('cook'); });
  await d.close();
  const icon = (p) => { try { return 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'slices', p)).toString('base64'); } catch (x) { return ''; } };
  const esc = (s) => String(s || '').replace(/</g, '&lt;');
  const tiles = (bag) => '<div class="tiles">' + bag.map(i => '<div class="t"><img src="' + icon(i.icon) + '"><span>' + esc(i.name) + '</span></div>').join('') + '</div>';
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const shot = (f, cap) => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(f).toString('base64') + '"></div><figcaption>' + cap + '</figcaption></figure>';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}h2{font-size:14px;color:#f0e2c2;letter-spacing:1px;margin:14px 0 6px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px}figure{margin:0;flex:1}' +
    '.c{border:2px solid #3a2f22}.c img{display:block;width:100%}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}' +
    '.tiles{display:flex;flex-wrap:wrap;gap:8px}.t{width:120px;height:92px;background:#2a231a;border:1px solid #4a3a26;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.t img{width:46px;height:46px;object-fit:contain;image-rendering:pixelated}.t span{font-size:11px;text-align:center;line-height:1.2;padding:0 4px}</style>' +
    '<h1>THE COOK SMOKES WHAT TURNS</h1><p>With ' + esc(a.cook) + ' the cook in your camp, a kill takes 20 minutes, not an hour. At camp she butchers a kill lying by the fire, and any meat about to turn she smokes into food that keeps.</p>' +
    '<div class="row">' + shot(f1, 'ON THE MAP, ONE TAP ON THE KILL: ' + b.mins + ' minutes on the clock. Her: "' + esc(b.line) + '"') +
    shot(f2, 'MAKE CAMP: she works the hour. Her: "' + esc(said ? said.line : (after.camp || {}).line) + '"') + '</div>' +
    '<h2>YOUR STASH BEFORE THE CAMP (the wagon: ' + before.food + ' nights of food)</h2>' + tiles(before.bag) +
    '<h2>AFTER THE CAMP (the wagon: ' + after.food + ' nights of food)</h2>' + tiles(after.bag));
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify({ a, b, before, after, said }));
  await br.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
