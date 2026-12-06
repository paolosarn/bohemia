#!/usr/bin/env node
/* ==========================================================================
   THE MAKER PLAYERS LOVE  (CHARACTER ELEVEN, 12/6/26, VAMILY rule 518 (a)(c); Paolo 12/6: 'the character customization is
   bullshit and dog shit. It's terrible'; the research and design: records/BOHEMIA_CHARACTER_ELEVEN_THE_MAKER_PLAYERS_LOVE_RESEARCH_12_6_26.md)

   THE ROOT IT GUARDS: after CHARACTER TEN the chair changed only his head (five rows, all on a 14-pixel head); three quarters
   of the man on the road is his clothes (the record, s4) and nobody could change them; there was no way back from a tap.
   This gate seats a stranger in the chair (engine/bohemia_main_man.js over the real kit) at a phone's size and a cheap laptop's
   and plays it with real taps:
     C1 *** CLOTHES FIRST, EACH A WHOLE MAN ***: the chair opens on CLOTHES; one tile an outfit on the rail (5+), each tile HIM
        whole and standing in it (a drawn man taller than he is wide, his feet on the tile's floor)
     C2 *** ONE TAP DRESSES HIM ***: a tap on another outfit puts it on (parts.outfit), the mirror's man changes below his collar
        and his head stays where it was; the line under the tiles names the outfit
     C3 UNDO (the research's 'undo and recover'): a tap on UNDO puts back what he wore; the dice and then UNDO give back the man
        before the dice, every part; UNDO with nothing to undo changes nothing (plant: it is dimmed and a tap does nothing)
     C4 *** IT FITS THE GLASS *** (390 x 844 and 1366 x 768): every tab, tile and button inside the window, no two overlapping, no
        word cut off (a tab, a button, the line), every tab and tile 44 px or more for a thumb; plant: a tile laid over another is caught
     C5 PLAIN WORDS: every word on the chair (tabs, buttons, tiles' names, the line) is capital letters and spaces, no code names
        (no underscore, no 'CLEAN', no 'OWN' alone), and the line says SKIN and HAIR with their colours
     C6 THE MARKS FACES 1 MADE: the MARK row holds the broken nose, the cauliflower ear and the clouded eye, each tile drawn
     C7 nothing threw
   node gates/the_maker_players_love_gate.js
   ========================================================================== */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const done = () => { console.log('THE MAKER PLAYERS LOVE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const SHOTS = process.env.BOHEMIA_SHOT_DIR || null;
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const K = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/man_kit/kit.json'), 'utf8'));

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ok('playwright is here', false); return done(); }
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const B = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  for (const [name, vp, touch] of [['phone', { width: 390, height: 844 }, true], ['laptop', { width: 1366, height: 768 }, false]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e)));
    try {
      await p.goto(B + '/slices/man_kit/kit.json'); await p.setContent('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#000"></body></html>');
      await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} window.BOHEMIA_MAN_KIT_BASE = location.origin + '/slices/man_kit/'; });
      for (const s of ['engine/bohemia_crew_faces.js', 'engine/bohemia_idles.js', 'engine/bohemia_man_kit.js', 'engine/bohemia_main_man.js']) await p.addScriptTag({ url: B + '/' + s });
      await p.evaluate(() => { window.__DONE = null; BohemiaMainMan.make({ doc: document, origin: 'wolf', onDone: (r) => { window.__DONE = r; } }); });
      await p.waitForFunction(() => window.__MAIN_MAKER && window.__MAIN_MAKER.armedAt && window.__MAIN_MAKER.parts && document.querySelectorAll('#mainmaker .tile').length, null, { timeout: 20000 });
      const tap = async (sel) => { const r = await p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, sel);
        if (!r) return false; if (touch) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y); return true; };
      const settle = async (ms) => { await p.waitForTimeout(ms || 900); };
      await p.waitForFunction(() => window.__MAIN_MAKER.drew.stills >= document.querySelectorAll('#mainmaker .tile[data-row="outfit"]').length, null, { timeout: 15000 }).catch(() => {});
      await settle(600);
      /* C1 */
      const c1 = await p.evaluate(() => { const tiles = [...document.querySelectorAll('#mainmaker .tile[data-row="outfit"]')];
        const tab = document.querySelector('#mainmaker .tab.on'), first = document.querySelector('#mainmaker .tab');
        const men = tiles.map(t => { const c = t.querySelector('canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
          for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
          return { v: t.dataset.v, w: x1 - x0 + 1, h: y1 - y0 + 1, floor: c.height - 1 - y1 }; });
        return { tab: tab && tab.dataset.tab, first: first && first.dataset.tab, word: first && first.textContent, men }; });
      ok('*** C1 CLOTHES FIRST, EACH A WHOLE MAN *** (' + name + '): the chair opens on ' + c1.word + '; ' + c1.men.length + ' outfits, each tile a standing man ' + c1.men.map(m => m.w + 'x' + m.h).join(', '),
        c1.tab === 'outfit' && c1.first === 'outfit' && c1.men.length >= 5 && c1.men.length === (K.outfits || []).length && c1.men.every(m => m.h > 1.6 * m.w && m.h > 60 && m.floor <= 6), JSON.stringify(c1));
      /* C2: one tap dresses him (the mirror breathes and turns, so his standing front is composed from the parts before and after) */
      const want = (K.outfits || []).filter(o => !o.own).map(o => o.id)[0];
      const pre2 = await p.evaluate(() => ({ parts: JSON.parse(JSON.stringify(window.__MAIN_MAKER.parts)), drew: window.__MAIN_MAKER.drew.mirror }));
      await tap('#mainmaker .tile[data-row="outfit"][data-v="' + want + '"]'); await settle(1400);
      const mm1 = await p.evaluate(() => JSON.parse(JSON.stringify(window.__MAIN_MAKER))), facts1 = await p.evaluate(() => document.querySelector('#mainmaker .facts').textContent);
      const cmp = await p.evaluate(([a, b2]) => { const A = BohemiaManKit.frame(a, 'S'), Bf = BohemiaManKit.frame(b2, 'S'); if (!A || !Bf) return null;
        const da = A.getContext('2d').getImageData(0, 0, A.width, A.height).data, db = Bf.getContext('2d').getImageData(0, 0, A.width, A.height).data;
        let top = -1, bot = -1, hi = -1, n = 0;
        for (let y = 0; y < A.height; y++) for (let x = 0; x < A.width; x++) { const i = (y * A.width + x) * 4; if (!da[i + 3] && !db[i + 3]) continue; if (top < 0) top = y; bot = y;
          if (da[i] !== db[i] || da[i + 1] !== db[i + 1] || da[i + 2] !== db[i + 2] || da[i + 3] !== db[i + 3]) { n++; if (hi < 0) hi = y; } }
        return { n, at: (hi - top) / Math.max(1, bot - top) }; }, [pre2.parts, mm1.parts]);
      const label = ((K.outfits || []).find(o => o.id === want) || {}).label;
      ok('*** C2 ONE TAP DRESSES HIM *** (' + name + '): a tap on ' + label + ' and he wears it (' + mm1.parts.outfit + ', the mirror drawn ' + (mm1.drew.mirror - pre2.drew) + ' more times); his front changed in ' + (cmp && cmp.n) + ' pixels, the highest '
        + (cmp && Math.round(cmp.at * 100)) + '% down him (his head kept); the line says ' + JSON.stringify(facts1.split(' · ')[0]),
        mm1.parts.outfit === want && mm1.man === 'main' && mm1.drew.mirror > pre2.drew && !!cmp && cmp.n > 300 && cmp.at > 0.12 && facts1.indexOf(label) === 0, JSON.stringify({ cmp }));
      /* C3: undo */
      await tap('#mainmaker .undo'); await settle(900);
      const u1 = await p.evaluate(() => window.__MAIN_MAKER.parts.outfit);
      const pre = await p.evaluate(() => JSON.stringify(window.__MAIN_MAKER.parts));
      await tap('#mainmaker .dice'); await settle(900);
      const rolled = await p.evaluate(() => JSON.stringify(window.__MAIN_MAKER.parts));
      await tap('#mainmaker .undo'); await settle(900);
      const back = await p.evaluate(() => ({ parts: JSON.stringify(window.__MAIN_MAKER.parts), off: document.querySelector('#mainmaker .undo').classList.contains('off'), hist: window.__MAIN_MAKER.history }));
      const own = (K.own && K.own.outfit) || 'jacket';
      ok('C3 UNDO (' + name + '): the outfit back to ' + u1 + '; the dice rolled a new man and UNDO gave back the one before it, every part; with nothing left UNDO is dimmed (' + back.off + ')',
        u1 === own && rolled !== pre && back.parts === pre && back.off === true && back.hist === 0, JSON.stringify({ pre, rolled, back }));
      /* plant: UNDO with nothing to undo changes nothing */
      await tap('#mainmaker .undo'); await settle(500);
      const still = await p.evaluate(() => JSON.stringify(window.__MAIN_MAKER.parts));
      ok('C3 plant: UNDO with nothing to undo changes nothing', still === pre);
      /* C4: it fits the glass, on every tab */
      const tabs = await p.evaluate(() => [...document.querySelectorAll('#mainmaker .tab')].map(t => t.dataset.tab));
      const bad = [], small = [], cut = [];
      for (const t of tabs) {
        await tap('#mainmaker .tab[data-tab="' + t + '"]'); await settle(500);
        const r = await p.evaluate(() => { const W = innerWidth, H = innerHeight, out = [];
          document.querySelectorAll('#mainmaker .tab, #mainmaker .tile, #mainmaker button, #mainmaker input, #mainmaker .facts').forEach(e => { const q = e.getBoundingClientRect();
            out.push({ k: (e.className || e.tagName) + ':' + (e.dataset.v || e.dataset.tab || e.textContent || '').slice(0, 14), x: q.x, y: q.y, w: q.width, h: q.height, sw: e.scrollWidth, cw: e.clientWidth, sh: e.scrollHeight, ch: e.clientHeight,
              tile: e.classList.contains('tile') || e.classList.contains('tab'), facts: e.classList.contains('facts'), mir: !!e.closest('.mirror') }); });
          return { W, H, out }; });
        const els = r.out;
        els.forEach(e => { if (e.x < -0.5 || e.y < -0.5 || e.x + e.w > r.W + 0.5 || e.y + e.h > r.H + 0.5) bad.push(t + ' off the glass ' + e.k);
          if (e.tile && (e.w < 44 || e.h < 44)) small.push(t + ' ' + e.k + ' ' + Math.round(e.w) + 'x' + Math.round(e.h));
          if (e.sw > e.cw + 1 || (e.facts && e.sh > e.ch + 1)) cut.push(t + ' ' + e.k); });
        for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) { const a = els[i], c = els[j];
          if (a.mir && !c.mir || !a.mir && c.mir) { /* the mirror's own buttons sit on its glass, away from the rows */ }
          const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x), oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
          if (ox > 1 && oy > 1) bad.push(t + ' ' + a.k + ' over ' + c.k); }
        if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'maker_' + name + '_' + t + '.png') });
      }
      ok('*** C4 IT FITS THE GLASS *** (' + name + ' ' + vp.width + ' x ' + vp.height + '): ' + tabs.length + ' tabs, every tab, tile and button on the glass, none over another (' + bad.length + '), none cut off (' + cut.length + '), none under 44 px (' + small.length + ')',
        !bad.length && !cut.length && !small.length, bad.concat(cut, small).slice(0, 6).join(' | '));
      /* plant: a tile laid over another is caught by the same measure */
      const planted = await p.evaluate(() => { const t = [...document.querySelectorAll('#mainmaker .tile')]; if (t.length < 2) return null; const a = t[0].getBoundingClientRect(); t[1].style.position = 'fixed'; t[1].style.left = a.x + 'px'; t[1].style.top = a.y + 'px';
        const b2 = t[1].getBoundingClientRect(); const ox = Math.min(a.x + a.width, b2.x + b2.width) - Math.max(a.x, b2.x), oy = Math.min(a.y + a.height, b2.y + b2.height) - Math.max(a.y, b2.y); t[1].style.position = t[1].style.left = t[1].style.top = ''; return ox > 1 && oy > 1; });
      ok('C4 plant: a tile laid over another reads as over (' + planted + ')', planted === true);
      /* C5: plain words */
      const words = await p.evaluate(() => { const w = []; document.querySelectorAll('#mainmaker .tab, #mainmaker .go, #mainmaker .dice, #mainmaker .undo, #mainmaker .facts, #mainmaker .namebar b').forEach(e => w.push(e.textContent.trim()));
        document.querySelectorAll('#mainmaker .tab').forEach(t => { t.click(); document.querySelectorAll('#mainmaker .tile').forEach(x => w.push(x.getAttribute('aria-label'))); }); return w; });
      const off = words.filter(s => !s || /[_a-z]/.test(s) || /\bCLEAN\b/.test(s) || /^OWN$/.test(s) || !/^[A-Z0-9 '·&,.-]+$/.test(s));
      const facts = words.find(s => / · /.test(s)) || '';
      ok('C5 PLAIN WORDS (' + name + '): ' + words.length + ' words on the chair, ' + off.length + ' in code; the line reads ' + JSON.stringify(facts), !off.length && / SKIN /.test(facts) && / HAIR/.test(facts), off.slice(0, 6).join(' | '));
      /* C6: the three marks */
      await tap('#mainmaker .tab[data-tab="mark"]'); await settle(1500);
      const c6 = await p.evaluate(() => ['broken_nose', 'cauliflower_ear', 'clouded_eye'].map(v => { const t = document.querySelector('#mainmaker .tile[data-row="mark"][data-v="' + v + '"]'); if (!t) return { v, there: false };
        const c = t.querySelector('canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return { v, there: true, label: t.getAttribute('aria-label'), drawn: n }; }));
      ok('C6 THE MARKS FACES 1 MADE (' + name + '): ' + c6.map(m => (m.label || m.v) + (m.there ? ' ' + m.drawn + ' px' : ' MISSING')).join(', '), c6.every(m => m.there && m.drawn > 2000), JSON.stringify(c6));
      ok('C7 nothing threw (' + name + ')', !errs.length, errs.slice(0, 2).join(' | '));
    } catch (e) { ok('the ' + name + ' chair ran', false, String(e && e.stack || e).slice(0, 300)); }
    await ctx.close();
  }
  await b.close(); srv.close(); done();
})();
