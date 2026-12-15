#!/usr/bin/env node
/* ============================================================================
   THE SCAVENGE GAME IS PART OF THE GAME (SCAVENGE ONE, 12/13/26; VAMILY rule 634(e) and the finds half of 634(c); his screen law 16
   ONE GAME, ONE PHONE; record records/BOHEMIA_SCAVENGE_ONE_PART_OF_THE_GAME_12_13_26.md).
   PAOLO 12/13 (a screenshot, records/paolo_screens/BOHEMIA_PAOLO_THE_SCAVENGE_GAME_IS_DISCONNECTED_12_13_26.png): 'it doesn't have the
   phone in the correct place. It looks like it's a different part of the game. When the phone's on the screen, I don't know why we
   don't incorporate it more... disconnected slop'; and (rule 634): 'you don't even put the icons of the things that we're scavenging.
   You just say it out loud'.
   What it holds:
     S1 NO PANEL OF ITS OWN, IN THE CODE: slices/BOHEMIA_SCAVENGE.html has no plate, no strip under the board, no 'TAP A LIT SPOT', no
        dashed outline; it asks THE phone for its page (BohemiaPhone.scavenge); slices/bohemia_phone.js carries that page ('scav') the
        way its other pages are added; the fight's bake leaves the grid out only when asked (campBoard.grid === false).
     S2 ON THE GLASS (the bench, a phone upright and on its side): while the game is up THE phone is on, its page is SCAVENGE, in the
        phone's one rectangle (BOH_PHONE_RECT), the rows of things (in words: SCAVENGE THREE 12/15) and LEAVE inside it, no strip; nothing else of the page has any area
        on the glass but its canvases (no panel, no bar); the board's grid is off; the crew is a knot, never a line or a column.
     S3 EVERY FIND IS A THING: a spot played on the beat pops its find as its own picture (the top bar's own supply icon) on the board,
        lands it in the phone's bag as that picture (loaded, drawn), LEAVE lays out THE HAUL (on the board and in the phone's wells,
        the same pictures), TAKE IT ALL sends it home: the visit ends with exactly the finds he saw.
     S4 IN THE REAL GAME (the demo, a phone upright): a town's lot, 'Search the lot': THE shell's phone stays in its one place (the same
        rectangle as in the town, never stepped aside) on its SCAVENGE page from the press; the game's page draws no panel; the phone's
        row sends a man; LEAVE and TAKE IT ALL on the phone; the town pays the finds.
     M  PLANTED FAILS: a plate put back on the page, a find with no picture, the grid left on, the crew stood in a column: each red.
   Run: node gates/scavenge_one_part_of_the_game_gate.js [--no-real] [--shots DIR]   (about three minutes; the real leg two more)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.resolve(__dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const SHOTS = arg('--shots', null), NO_REAL = process.argv.includes('--no-real');
let pass = 0, fail = 0;
const ok = (name, good, why) => { good ? pass++ : fail++; console.log((good ? '  ok   ' : '  FAIL ') + name + (why !== undefined ? '  [' + String(why).slice(0, 520) + ']' : '')); return good; };
const caught = (name, red) => ok('PLANTED: ' + name + ' goes red', red === false, red === false ? 'caught' : 'NOT CAUGHT: the check passed a planted wrong thing');
const code = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/(^|[^:'"\\])\/\/.*$/gm, '$1');

/* ------------------------------------------------------------------ S1: the code */
const PAGE = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SCAVENGE.html'), 'utf8'), PHONE = fs.readFileSync(path.join(ROOT, 'slices/bohemia_phone.js'), 'utf8');
const FIGHT = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
function s1(page, phone, fight) {
  const c = code(page), bad = [];
  if (/id\s*=\s*["']plate["']|#plate\b|getElementById\(\s*['"]plate['"]\s*\)/.test(c)) bad.push('the page has its own plate');
  if (/getElementById\(\s*['"]leave['"]\s*\)|id\s*=\s*["']leave["']/.test(c)) bad.push('the page has its own LEAVE');
  if (/function\s+strip\s*\(|function\s+stripRect\s*\(|TAP A LIT SPOT/.test(c)) bad.push('the strip under the board is back');
  if (/setLineDash\s*\(/.test(c)) bad.push('a dashed outline is drawn');
  if (!/BohemiaPhone\.scavenge\s*\(/.test(c)) bad.push('the page never asks the phone for its page');
  if (!/supply_icons\//.test(c)) bad.push('the finds are not the supply pictures');
  if (!/campBoard\s*=\s*\{[^}]*grid:\s*false/.test(c)) bad.push('the board is not asked without its grid');
  const pc = code(phone);
  if (!/scav:\s*'SCAVENGE'/.test(pc) || !/H\.page === 'scav'/.test(pc) || !/scavenge:\s*function/.test(pc)) bad.push('the phone has no SCAVENGE page');
  if (!/if \(scavWin\(\)\) return 'scavenge'/.test(pc)) bad.push('the phone does not know the game is on the glass');
  if (!/campBoard\.grid === false/.test(code(fight))) bad.push('the fight bakes the grid whatever it is asked');
  return bad;
}
{ const bad = s1(PAGE, PHONE, FIGHT);
  ok('S1 no panel of its own, in the code: no plate, no LEAVE of its own, no strip, no dashed outline; it asks THE phone for its SCAVENGE page; the finds are the supply pictures; the board asked with no grid and the fight honours it', bad.length === 0, bad.join('; ') || 'clean');
  caught('S1, the plate put back', s1(PAGE.replace('<div id="wait"><b></b></div>', '<div id="wait"><b></b></div>\n<div id="plate"><button id="leave">LEAVE</button></div>'), PHONE, FIGHT).length === 0);
  caught('S1, a dashed ring back on the dirt', s1(PAGE.replace('function mark(s) {', 'function mark(s) { g.setLineDash([9, 5]);'), PHONE, FIGHT).length === 0); }

/* ------------------------------------------------------------------ the bench legs */
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
function serve() {
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Content-Length': fs.statSync(f).size }); if (q.method === 'HEAD') return r.end(); fs.createReadStream(f).pipe(r); });
  return new Promise(res => srv.listen(0, '127.0.0.1', () => res(srv)));
}
const SHAPES = { upright: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, 'on its side': { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } };
async function bench(br, base, shape, plant) {
  const ctx = await br.newContext(SHAPES[shape]), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 200)));
  if (plant) await p.route(/BOHEMIA_SCAVENGE\.html/, async route => { const r = await route.fetch(); let b = await r.text(); b = plant(b); await route.fulfill({ response: r, body: b }); });
  await p.goto(base + '/slices/BOHEMIA_SCAVENGE.html?bench=suburb&seed=11');
  await p.waitForFunction(() => window.SCAV && ['play', 'empty', 'failed'].includes(SCAV.phase), null, { timeout: 90000 });
  await p.waitForFunction(() => !!document.querySelector('#bohphone.on .scv .sgo'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(900);   /* the phone's entrance over */
  return { ctx, p, errs };
}
/* S2: what is on the glass */
const glass = (p) => p.evaluate(() => {
  const ph = document.getElementById('bohphone'), st = SCAV.state(), out = { bad: [] };
  if (!ph || !ph.classList.contains('on')) { out.bad.push('no phone on the glass'); return out; }
  const r = ph.getBoundingClientRect(), R0 = window.BOH_PHONE_RECT ? BOH_PHONE_RECT() : null, pg = ph.querySelector('.page');
  out.phone = [r.left, r.top, r.width, r.height].map(Math.round);
  if (!R0 || Math.abs(R0.left - r.left) > 1.5 || Math.abs(R0.top - r.top) > 1.5 || Math.abs(R0.width - r.width) > 1.5) out.bad.push('the phone is not in its one rectangle');
  if (!pg || pg.dataset.page !== 'scav' || !pg.classList.contains('on')) out.bad.push('the phone is not on its SCAVENGE page (' + (pg && pg.dataset.page) + ')');
  const inside = (e) => { if (!e) return false; const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0 && q.left >= r.left - 0.5 && q.right <= r.right + 0.5 && q.top >= r.top - 0.5 && q.bottom <= r.bottom + 0.5; };
  const rows = [...ph.querySelectorAll('.scv .sr')];
  if (!rows.length || !rows.every(inside)) out.bad.push('the rows of things are not inside the phone');
  if (!rows.every(b => b.querySelector('img') && b.querySelector('img').naturalWidth > 0)) out.bad.push('a row without the picture of its thing');
  /* SCAVENGE THREE 12/15 (ask row 1178, re-aimed): the beat's strip on the phone is gone ('three dots and X2' meant nothing to him); the
     beat is seen on the dial over the man. Every row says what a press does and how many are left, in words */
  if (ph.querySelector('.scv canvas')) out.bad.push('a strip on the phone\'s page');
  if (!rows.every(b => /[A-Za-z]{3,}/.test((b.querySelector('b') || {}).textContent || '') && /[A-Za-z]{3,}/.test((b.querySelector('s') || {}).textContent || ''))) out.bad.push('a row without its words');
  if (!inside(ph.querySelector('.scv .sgo'))) out.bad.push('LEAVE is not inside the phone');
  out.rows = rows.map(b => b.dataset.k + ' ' + b.querySelector('s').textContent);
  /* nothing else of the page has area: only its canvases, the loading pulse (hidden), the phone and its own helpers */
  [...document.body.querySelectorAll('*')].forEach(e => { if (e.closest('#bohphone') || e.tagName === 'CANVAS' || e.tagName === 'SCRIPT' || e.tagName === 'STYLE' || e.id === 'bohphoneinset') return;
    const q = e.getBoundingClientRect(), cs = getComputedStyle(e); if (q.width > 1 && q.height > 1 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.02) out.bad.push('a panel of its own: ' + (e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ')[0] : ''))); });
  out.grid = st.grid; if (st.grid !== 'off') out.bad.push('the board baked with its grid');
  /* the crew: a knot, never a line or a column (three or more men: they span both ways, never a strip under a tile thick, and no one
     column of tiles holds more than half of them: the fight's deploy line, the before, was one column) */
  const k = st.knot; out.knot = k.length;
  if (k.length >= 3) { const xs = k.map(m => m.x), ys = k.map(m => m.y), w = Math.max.apply(null, xs) - Math.min.apply(null, xs), h = Math.max.apply(null, ys) - Math.min.apply(null, ys);
    const col = {}; k.forEach(m => { const c = Math.round(m.x); col[c] = (col[c] || 0) + 1; });
    const most = Math.max.apply(null, Object.values(col));
    out.span = [+w.toFixed(2), +h.toFixed(2), most];
    if (w < 0.9 || h < 0.9 || most > Math.ceil(k.length / 2)) out.bad.push('the crew stand in a line (' + w.toFixed(2) + ' x ' + h.toFixed(2) + ' tiles, ' + most + ' in one column)'); }
  /* and no man stands on a heap of junk (his feet inside its footprint) */
  st.spots.filter(s => s.kind === 'ground').forEach(s => { k.forEach(m => { if (Math.abs(m.x - s.x) < 0.6 && m.y - s.y > -0.95 && m.y - s.y < 0.55) out.bad.push('a man stands on the heap at ' + s.x + ',' + s.y); }); });
  return out; });
/* a spot played on the beat (real touches at each beat's time) */
async function playOne(p, kind) {
  const s = (await p.evaluate(() => SCAV.state())).spots.filter(q => q.state === 'open' && (!kind || q.kind === kind))[0]; if (!s) return null;
  await p.touchscreen.tap(s.px, s.py);
  for (let i = 0; i < 200; i++) { if (await p.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await p.waitForTimeout(40); }
  const a = (await p.evaluate(() => SCAV.state())).act; if (!a) return null;
  const vp = p.viewportSize();
  for (const n of a.notes) { await p.evaluate(at => new Promise(r => { const f = () => { const d = at - performance.now(); d <= 1 ? r() : setTimeout(f, Math.min(d, 25)); }; f(); }), n.at); await p.touchscreen.tap(Math.round(vp.width * 0.4), Math.round(vp.height * 0.5)); }
  for (let i = 0; i < 200; i++) { if (await p.evaluate(() => !SCAV.act)) break; await p.waitForTimeout(40); }
  return a;
}
const phoneBtn = (p) => p.evaluate(() => { const e = document.querySelector('#bohphone.on .scv .sgo'); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: e.textContent }; });
/* S3: every find is a thing */
async function finds(p, shotTag) {
  const out = { bad: [] };
  await playOne(p, 'house'); await playOne(p);
  await p.waitForTimeout(1300);   /* the pops have landed in the bag */
  const mid = await p.evaluate(() => { const st = SCAV.state(), bag = [...document.querySelectorAll('#bohphone .scv .sfd img')];   /* SCAVENGE THREE: FOUND's wells (the bag that spilled onto LEAVE is gone) */
    return { finds: st.finds.filter(f => f.got).map(f => f.got), icons: st.icons, bag: bag.map(i => ({ src: i.getAttribute('src'), w: i.naturalWidth, h: i.getBoundingClientRect().height })) }; });
  out.finds = mid.finds;
  const PIC = { medicine: 'meds', food: 'food', battery: 'batteries', tape: 'tape', ammo: 'rounds' };
  if (!mid.finds.length) out.bad.push('nothing was found to show');
  mid.finds.forEach((g, i) => {
    const want = 'supply_icons/' + PIC[g] + '.png';
    if (!mid.icons.some(c => c.where === 'board' && c.got === g && String(c.src).endsWith(want))) out.bad.push(g + ' never drawn on the board as its picture');
    const b = mid.bag[i]; if (!b || !String(b.src).endsWith(want) || !(b.w > 0) || !(b.h >= 12)) out.bad.push(g + ' not in the phone\'s bag as its picture (' + JSON.stringify(b) + ')'); });
  if (mid.bag.length !== mid.finds.length) out.bad.push('the bag holds ' + mid.bag.length + ' pictures for ' + mid.finds.length + ' finds');
  if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'scavenge_one_bag_' + shotTag + '.png') });
  const lv = await phoneBtn(p); if (!lv || !/LEAVE/.test(lv.t)) { out.bad.push('no LEAVE on the phone'); return out; }
  await p.touchscreen.tap(lv.x, lv.y); await p.waitForTimeout(500 + 500 * mid.finds.length + 600);
  const h = await p.evaluate(() => { const st = SCAV.state(), w = [...document.querySelectorAll('#bohphone .scv .shl i img')];
    return { phase: st.phase, haul: st.haul, icons: st.icons.filter(c => c.where === 'haul').map(c => c.got), wells: w.map(i => ({ src: i.getAttribute('src'), w: i.naturalWidth })) }; });
  if (h.phase !== 'haul' || !h.haul || h.haul.length !== mid.finds.length) out.bad.push('LEAVE did not lay out THE HAUL (' + h.phase + ')');
  if (h.icons.length !== mid.finds.length || h.wells.length !== mid.finds.length || !h.wells.every(w => w.w > 0)) out.bad.push('THE HAUL is not every find as its picture (board ' + h.icons.length + ', wells ' + h.wells.length + ')');
  if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'scavenge_one_haul_' + shotTag + '.png') });
  const tk = await phoneBtn(p); if (!tk || !/TAKE/.test(tk.t)) { out.bad.push('no TAKE IT ALL on the phone'); return out; }
  await p.touchscreen.tap(tk.x, tk.y); await p.waitForTimeout(1000 + 250 * mid.finds.length + 1400);
  const d = await p.evaluate(() => { const st = SCAV.state(); return { done: st.done ? st.done.finds.map(f => f.got).filter(Boolean) : null, flown: st.haul ? st.haul.filter(x => x.flown).length : 0, page: document.querySelector('#bohphone .page') ? document.querySelector('#bohphone .page').dataset.page : null }; });
  if (!d.done || JSON.stringify(d.done) !== JSON.stringify(mid.finds)) out.bad.push('the visit did not end with exactly the finds he saw (' + JSON.stringify(d.done) + ')');
  if (d.flown !== mid.finds.length) out.bad.push('not every find went up (' + d.flown + ')');
  if (d.page === 'scav') out.bad.push('the phone kept the game\'s page after it ended');
  out.wells = h.wells.length; out.flown = d.flown;
  return out;
}

(async () => {
  const srv = await serve(), base = 'http://127.0.0.1:' + srv.address().port;
  const { chromium } = require('playwright'); const br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  try {
    for (const shape of Object.keys(SHAPES)) {
      const B = await bench(br, base, shape); const g = await glass(B.p);
      if (SHOTS) await B.p.screenshot({ path: path.join(SHOTS, 'scavenge_one_glass_' + shape.replace(/ /g, '_') + '.png') });
      ok('S2 ' + shape + ': THE phone on its SCAVENGE page in its one rectangle, the rows (each with its thing\'s picture and its words), no strip, LEAVE inside it; no panel of the page\'s own; the grid off; the crew a knot',
        g.bad.length === 0 && !B.errs.length, (g.bad.join('; ') || 'phone ' + g.phone + ', rows ' + (g.rows || []).join(', ') + ', grid ' + g.grid + ', crew of ' + g.knot + ' spans ' + JSON.stringify(g.span)) + (B.errs[0] ? ' ERR ' + B.errs[0] : ''));
      const F = await finds(B.p, shape.replace(/ /g, '_'));
      ok('S3 ' + shape + ': every find a thing: popped on the board as its own supply picture, in the phone\'s bag as that picture, THE HAUL on the board and in the phone\'s wells, TAKE IT ALL sends each home, the visit ends with exactly what he saw',
        F.bad.length === 0 && !B.errs.length, (F.bad.join('; ') || (F.finds || []).join(', ') + ': ' + F.wells + ' wells, ' + F.flown + ' sent up') + (B.errs[0] ? ' ERR ' + B.errs[0] : ''));
      await B.ctx.close();
    }
    /* M: planted fails */
    { const B = await bench(br, base, 'upright', b => b.replace('<div id="wait"><b></b></div>', '<div id="wait"><b></b></div><div id="plate" style="position:fixed;right:8px;bottom:8px;width:132px;height:200px;background:#261e1a">SCAVENGE</div>'));
      caught('S2, a plate of its own put back on the glass', (await glass(B.p)).bad.length === 0); await B.ctx.close(); }
    { const B = await bench(br, base, 'upright', b => b.replace("grid: false, pick:", "grid: true, pick:"));
      caught('S2, the board baked with its grid', (await glass(B.p)).bad.length === 0); await B.ctx.close(); }
    { const B = await bench(br, base, 'upright', b => b.replace("if (fits(px, py, ps[0], ps[2], ps[3])) out.push({ x: px, y: py, dir: 0 });", "out.push({ x: heart.x, y: heart.y + out.length * 0.9, dir: 0 });"));
      caught('S2, the crew stood in a column', (await glass(B.p)).bad.length === 0); await B.ctx.close(); }
    { const B = await bench(br, base, 'upright', b => b.replace("function iconUrl(got) { return new URL('supply_icons/' + (ICON[got] || got) + '.png', location.href).href; }", "function iconUrl(got) { return ''; }"));
      caught('S3, a find with no picture (only its word)', (await finds(B.p, 'planted')).bad.length === 0); await B.ctx.close(); }

    /* S4: the real game */
    if (!NO_REAL) {
      const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
      const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
      const cityOf = P => P.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url())), townOf = P => P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url())), gameOf = P => P.frames().find(f => /BOHEMIA_SCAVENGE\.html/.test(f.url()));
      let d = null, note = 'not run';
      try {
        d = await drive.open({ profile: 'phone_portrait', keepCards: true, beforeTap: async (pg) => {
          for (let i = 0; i < 400; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
          await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
        const P = d.page; await P.waitForTimeout(3000); await d.clearCards().catch(() => {}); await P.waitForTimeout(1200);
        const bases = await cityOf(P).evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ n, t: mapTierOf(n), x: bs[n].x, y: bs[n].y })); });
        const b = bases.find(q => q.n === 'Homeless') || bases.find(q => q.t === 'camp') || bases[0];   /* the scavenge ground is camp ground (TOWN THREE, rule 634(c)) */
        await cityOf(P).evaluate(b => { city.x = b.x; city.y = b.y; loopOpenTown({ name: b.n, x: b.x, y: b.y, tier: b.t }); }, b);
        let sf = null; for (let i = 0; i < 160 && !sf; i++) { await P.waitForTimeout(250);
          for (const x of townOf(P)) if (await x.evaluate(n => { try { const S = BohemiaSettlement; return S.ready() && S.state.place && S.state.place.name === n && !document.getElementById('arrive') && S.picIn(); } catch (e) { return false; } }, b.n).catch(() => false)) sf = x;
          if (i === 40) await cityOf(P).evaluate(() => { try { btwFrameRest(); } catch (e) {} }).catch(() => {}); }
        if (!sf) throw new Error('the town ' + b.n + ' did not come up');
        await P.waitForTimeout(900);
        const phoneIn = () => P.evaluate(() => { const e = document.getElementById('bohphone'), r = e && e.getBoundingClientRect(), pg = e && e.querySelector('.page');
          return e ? { on: e.classList.contains('on'), away: e.classList.contains('away'), rect: [r.left, r.top, r.width, r.height].map(Math.round), page: pg ? pg.dataset.page : null, screen: e.dataset.screen } : null; });
        const town = await phoneIn();
        const fb = await (await sf.frameElement()).boundingBox(); let btn = null;
        for (let k = 0; k < 6 && !btn; k++) { const q = await sf.evaluate(() => BohemiaSettlement.where('lot')).catch(() => null); if (q) await P.touchscreen.tap(fb.x + q.x, fb.y + q.y); await P.waitForTimeout(700);
          btn = await sf.evaluate(() => { if (BohemiaSettlement.state.open !== 'lot') return null; const e = [...document.querySelectorAll('#sbody .act')].find(x => /Search the lot/.test(x.textContent || '')); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null); }
        if (!btn) throw new Error('no Search the lot button under a finger');
        await P.touchscreen.tap(fb.x + btn.x, fb.y + btn.y);
        const seen = []; let gf = null, st = null;
        for (let i = 0; i < 240; i++) { const ph = await phoneIn(); seen.push(ph); gf = gameOf(P); st = gf ? await gf.evaluate(() => window.SCAV && SCAV.state ? SCAV.state() : null).catch(() => null) : null; if (st && ['play', 'empty', 'failed'].includes(st.phase)) break; await P.waitForTimeout(250); }
        if (!st || st.phase !== 'play') throw new Error('the game did not start: ' + (st ? st.phase + ' ' + st.err : 'no page'));
        await P.waitForTimeout(1200);
        const inGame = await phoneIn();
        const panels = await gf.evaluate(() => [...document.body.querySelectorAll('*')].filter(e => { if (e.tagName === 'CANVAS' || e.tagName === 'SCRIPT' || e.tagName === 'STYLE') return false; const q = e.getBoundingClientRect(), cs = getComputedStyle(e); return q.width > 1 && q.height > 1 && cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.02; }).map(e => e.id || e.tagName));
        const away = seen.slice(2).filter(s => s && (s.away || !s.on)).length, sameRect = JSON.stringify(town.rect) === JSON.stringify(inGame.rect);   /* from half a second after the press (the lot's sheet had the phone aside; the phone's tick is 200 ms) */
        /* a row on the phone sends a man */
        const row = await P.evaluate(() => { const e = document.querySelector('#bohphone.on .scv .sr:not(:disabled):not(.hold):not(.done)'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, k: e.dataset.k }; });
        if (row) await P.touchscreen.tap(row.x, row.y);
        let sent = null; for (let i = 0; i < 60 && !sent; i++) { await P.waitForTimeout(80); sent = await gf.evaluate(() => SCAV.act ? SCAV.act.spot.kind : null); }
        /* played on the beat with a finger on the board (so there is a find to lay out and send up) */
        { for (let i = 0; i < 200; i++) { if (await gf.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await P.waitForTimeout(40); }
          const a = (await gf.evaluate(() => SCAV.state())).act, gb = await (await gf.frameElement()).boundingBox();
          if (a) for (const n of a.notes) { await gf.evaluate(at => new Promise(r => { const f = () => { const dd = at - performance.now(); dd <= 1 ? r() : setTimeout(f, Math.min(dd, 25)); }; f(); }), n.at); await P.touchscreen.tap(gb.x + gb.width * 0.4, gb.y + gb.height * 0.5); } }
        for (let i = 0; i < 250; i++) { if (await gf.evaluate(() => !SCAV.act)) break; await P.waitForTimeout(80); }
        await P.waitForTimeout(1300);
        const found = await gf.evaluate(() => SCAV.state().finds.filter(f => f.got).map(f => f.got));
        const lv = await phoneBtn(P); if (lv) await P.touchscreen.tap(lv.x, lv.y);
        await P.waitForTimeout(1500);
        const tk = await phoneBtn(P); let took = null;
        if (tk && /TAKE/.test(tk.t)) { await P.touchscreen.tap(tk.x, tk.y); await P.waitForTimeout(300); took = await gf.evaluate(() => (SCAV.state().log.filter(l => l.t === 'take').pop() || {}).to || null).catch(() => null); await P.waitForTimeout(2400); } else await P.waitForTimeout(1200);
        const after = await sf.evaluate(() => ({ frame: !!document.getElementById('scavgame'), done: (window.__settleLog || []).filter(m => m.act === 'scavenge-done').length, paid: (window.__settleLog || []).filter(m => m.act === 'scavenge').map(m => m.kind) }));
        const upToBar = !!took && took.length === found.length && took.every(t => t.bar && t.y < 80);
        const back = await phoneIn();
        const okReal = inGame.on && !inGame.away && inGame.page === 'scav' && inGame.screen === 'scavenge' && sameRect && away === 0 && panels.length === 0 && row && sent === row.k && found.length >= 1 && upToBar && !after.frame && after.done === 1 && JSON.stringify(after.paid) === JSON.stringify(found) && back && back.page !== 'scav';
        note = 'town ' + b.n + ': phone in the town ' + JSON.stringify(town.rect) + ', in the game ' + JSON.stringify(inGame.rect) + (sameRect ? ' (the same)' : ' (MOVED)') + ', page ' + inGame.page + ', screen ' + inGame.screen + '; stepped aside ' + away + ' of ' + Math.max(0, seen.length - 2) + ' looks from half a second after the press; the game\'s own panels: ' + (panels.join(',') || 'none') + '; the phone\'s ' + (row ? row.k : 'NO') + ' row sent a man to ' + sent + '; found ' + (found.join(',') || 'nothing') + '; LEAVE then ' + (tk ? tk.t : 'nothing') + ', each find up to its own count in the top bar: ' + (upToBar ? 'yes' : 'NO ' + JSON.stringify(took)) + '; the game gone ' + !after.frame + ', the town paid ' + (after.paid.join(',') || 'nothing') + '; the phone back on ' + (back && back.page || 'its home');
        ok('S4 in the real game (the demo, upright): from Search the lot THE phone stays in its one place on the SCAVENGE page (never aside), the game draws no panel, a phone row sends a man, LEAVE and TAKE IT ALL on the phone, the town pays', !!okReal, note);
      } catch (e) { ok('S4 in the real game', false, String(e && e.message || e) + ' | ' + note); }
      finally { if (d) { await d.browser.close().catch(() => {}); try { d.server.close(); } catch (e) {} } }
    }
  } finally { await br.close(); srv.close(); }
  console.log('\nTHE SCAVENGE GAME IS PART OF THE GAME: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
