/* THE LAPTOP IS HELD LIKE THE PHONE (WIDE ONE 12/14/26; standing screen law 17; ask rows 1172 and 1174(a); the coordinator's eyes
   12/13 round three, records/BOHEMIA_COORDINATOR_EYES_12_13_26.md; record records/BOHEMIA_WIDE_ONE_EVERY_SCREEN_ON_THE_LAPTOP_12_14_26.md).
   Paolo 12/13: 'You don't know how to serve me for my phone and then my widescreen laptop monitor.' Paolo 12/14 in Homeless on his
   1917 x 863: 'it like leans on one side of the screen... then i come back on this other side of the screen like wtfffff'.
   MEASURED before: the phone stood at 155 x 345 on his laptop, its feed's words 7.5 px seen from arm's length; the town's camera put
   Homeless's own left edge 60 px off the glass with 240 px of empty desert on the right, and SEARCH THE LOT slid it 267 px to centre
   the lot (the scavenge game's grow-out asked the town where() the lot was, and where() pans) and never back; the shop was a 1040 px
   strip in the middle of the laptop with the phone sent away; the barber's man was 28 x 108 pixels drawn 8 to 1.
   One leg per thing a machine can see, on the demo, from his late save's money (no new game played first):
     P1 THE PHONE GROWS ON A COMPUTER: his 1917 x 863 and 1920 x 1080 with a mouse: the phone stands 55 to 61 percent of the glass's
        height, its smallest word at least 10 px on the glass
     P2 THE PHONE KEEPS ITS SIZE ON A PHONE: upright 1, on its side 0.9 (the phone never grows on a phone)
     T1 THE TOWN IN THE MIDDLE: his 1917 x 863, Homeless, Network, Mob, Church: every door out from under the phone (hard 0) and the
        town's own middle within 32 px of the middle of what the phone leaves (the grown phone is a 256 px column of his glass)
     T2 THE FRAME HOLDS: every building's sheet opened and closed, and Homeless's lot searched (the scavenge game up and done), leave
        the camera exactly where it stood on arrival
     S1 A SHOP ON A COMPUTER: the smith at 1917 x 863: the phone stays in its corner, the shop takes at least 80 percent of the width
        it leaves and nothing of the shop is under the phone, its cells at least 56 px
     S2 A SHOP ON A PHONE IS AS IT WAS: upright, the phone still steps aside for the shop (10/27)
     M1 THE MIRROR AT FOUR TIMES ON A LAPTOP: 1920 x 1080 and 1917 x 863 at 1x: the barber's man drawn from the 4x sheet
        (slices/man_kit/hd/), at least half the mirror tall; the choices fill the right half from its top; upright the 1x kit
     X  nothing threw
   PLANTED (WIDE_ONE_PLANT=1): window.__PHONE_COMPUTER_SCALE_OFF (P1), the lot's grow-out pans the town again (T2),
   window.__PHONE_AWAY_ON_A_COMPUTER (S1) and window.__MIRROR_NO_HD (M1) must each go red.
   node gates/the_laptop_is_held_like_the_phone_gate.js   (about 4 minutes) */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PLANT = process.env.WIDE_ONE_PLANT === '1';
let pass = 0, fail = 0;
const errs = [];
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 700) + ']' : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const ARM = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}"
  + (PLANT ? "; window.__PHONE_COMPUTER_SCALE_OFF = true; window.__PHONE_AWAY_ON_A_COMPUTER = true;" : '');

async function boot(profile, W, H) {
  const d = await drive.open({ profile, fog: false, engage: false, arm: ARM });
  d.page.on('pageerror', e => errs.push(profile + ': ' + String(e).slice(0, 160)));
  if (W) await d.page.setViewportSize({ width: W, height: H });
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function' && typeof ctBases === 'function', null, { timeout: 240000 });
  await d.fr.evaluate(() => { DAY.day = 52; loopSettleBats(44000, 'the laptop gate'); });
  await sleep(2500);
  return d;
}
const phoneOf = (page) => page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return null; const r = p.getBoundingClientRect(), cs = getComputedStyle(p);
  const st = window.BohemiaPhone && BohemiaPhone.state && BohemiaPhone.state(), sc = st && st.rect ? st.rect.scale : 1;
  let small = 99; for (const e of p.querySelectorAll('*')) { if (e.children.length) continue; const t = (e.textContent || '').trim(); if (t.length < 3) continue; const q = e.getBoundingClientRect(); if (q.width < 2 || q.height < 2) continue;
    const c = getComputedStyle(e); if (c.visibility === 'hidden' || c.display === 'none' || +c.opacity < 0.2) continue; small = Math.min(small, parseFloat(c.fontSize) * sc); }
  return { left: r.left, top: r.top, width: r.width, height: r.height, W: innerWidth, H: innerHeight, scale: sc, small: Math.round(small * 10) / 10,
    away: p.classList.contains('away'), shown: cs.visibility !== 'hidden' && cs.display !== 'none' }; });
async function openTown(d, T) {
  await d.fr.evaluate((T) => { try { if (LOOP.open) loopClose(); } catch (e) {} const b = ctBases()[T]; loopOpenTown({ name: T, x: b.x | 0, y: b.y | 0, tier: mapTierOf(T) }); }, T);
  const sf = () => d.page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
  await d.page.waitForFunction(() => true);
  for (let i = 0; i < 60; i++) { const s = sf(); const okp = s && await s.evaluate((T) => !!(window.BohemiaSettlement && BohemiaSettlement._cam && BohemiaSettlement._cam().place === T && BohemiaSettlement.picIn && BohemiaSettlement.picIn()), T).catch(() => false); if (okp) break; await sleep(500); }
  await sleep(2500);
  return sf();
}
const camOf = (s) => s.evaluate(() => { const c = BohemiaSettlement._cam(); return { ox: c.ox, oy: c.oy, s: Math.round(c.s * 10000) / 10000, L: window.__FOUR_LAYOUTS || null, phone: c.phone, W: c.W, town: c.town }; });

(async () => {
  /* ---------------- his laptop: P1, T1, T2, S1 ---------------- */
  let d = await boot('widescreen', 1917, 863);
  try {
    const p = await phoneOf(d.page);
    const p1a = p && p.height >= 0.55 * p.H && p.height <= 0.61 * p.H + 1 && p.small >= 10;
    await d.page.setViewportSize({ width: 1920, height: 1080 }); await sleep(2500);
    const q = await phoneOf(d.page);
    const p1b = q && q.height >= 0.5 * q.H && q.height <= 0.61 * q.H + 1 && q.small >= 10;
    ok('P1 THE PHONE GROWS ON A COMPUTER (1917 x 863: ' + (p && Math.round(p.width) + ' x ' + Math.round(p.height) + ' at ' + p.scale + ', smallest word ' + p.small + ' px') + '; 1920 x 1080: ' + (q && Math.round(q.width) + ' x ' + Math.round(q.height) + ' at ' + q.scale + ', ' + q.small + ' px') + ')',
      !!(p1a && p1b), JSON.stringify({ p, q }));
    await d.page.setViewportSize({ width: 1917, height: 863 }); await sleep(2500);
    /* T1 */
    const T1 = [];
    for (const T of ['Homeless', 'Network', 'Mob', 'Church']) {
      const s = await openTown(d, T); if (!s) { T1.push({ T, none: true }); continue; }
      const c = await camOf(s), col = c.phone ? c.W - c.phone.left + 14 : 0;
      T1.push({ T, hard: c.L && c.L.hard, mid: c.L && c.L.mid, col: Math.round(col), ok: !!c.L && c.L.hard === 0 && c.L.mid != null && Math.abs(c.L.mid) <= 32 });
    }
    ok('T1 THE TOWN IN THE MIDDLE (' + T1.map(r => r.T + ' ' + (r.none ? 'NONE' : 'off the middle of what the phone leaves by ' + r.mid + ' px, the phone\'s column ' + r.col + ', hard ' + r.hard)).join('; ') + ')', T1.length === 4 && T1.every(r => r.ok), JSON.stringify(T1.filter(r => !r.ok)));
    /* T2: every sheet, then the lot */
    const s = await openTown(d, 'Homeless');
    if (PLANT) await s.evaluate(() => { BohemiaSettlement._at = function (k) { return BohemiaSettlement._where(k); }; });   /* the old grow-out: where() pans */
    const c0 = await camOf(s), moved = [];
    const order = await s.evaluate(() => BohemiaSettlement.order());
    for (const k of order) {
      if (k === 'lot') continue;
      await s.evaluate((k) => BohemiaSettlement._sheet(k), k); await sleep(900);
      await s.evaluate(() => BohemiaSettlement._hide()); await sleep(700);
      const c = await camOf(s); if (c.ox !== c0.ox || c.oy !== c0.oy || c.s !== c0.s) moved.push(k + ' ' + c.ox + ',' + c.oy);
    }
    let lot = 'no lot';
    if (order.indexOf('lot') >= 0) {
      await s.evaluate(() => BohemiaSettlement._sheet('lot')); await sleep(1200);
      const btn = await s.evaluate(() => { const a = [...document.querySelectorAll('#sheet .act')].find(x => /search the lot/i.test(x.textContent || '')); if (!a || a.disabled) return null; a.click(); return true; });
      await sleep(3500);
      const up = await s.evaluate(() => !!document.getElementById('scavgame'));
      await s.evaluate(() => { try { window.scavDone({ played: 0, board: 1, why: 'the gate', finds: [] }); } catch (e) {} });
      await sleep(1500); await s.evaluate(() => BohemiaSettlement._hide()); await sleep(900);
      const c = await camOf(s); if (c.ox !== c0.ox || c.oy !== c0.oy || c.s !== c0.s) moved.push('the lot ' + c.ox + ',' + c.oy + ' (arrived ' + c0.ox + ',' + c0.oy + ')');
      lot = btn ? (up ? 'searched, the game up and done' : 'searched, no game frame') : 'nothing to search';
    }
    ok('T2 THE FRAME HOLDS (Homeless: ' + order.filter(k => k !== 'lot').length + ' sheets opened and closed, the lot ' + lot + ')', moved.length === 0 && order.length > 2, JSON.stringify(moved));
    /* S1 */
    const s2 = await openTown(d, 'Church');
    await s2.evaluate(() => BohemiaSettlement._sheet('smith')); await sleep(1800);
    const sh = await s2.evaluate(() => { const e = document.getElementById('sheet'), r = e.getBoundingClientRect(), cell = document.querySelector('#shopbox .slot'); return { left: r.left, right: r.right, on: e.classList.contains('on'), cell: cell ? Math.round(cell.getBoundingClientRect().height) : 0 }; });
    const off = await (await s2.frameElement()).boundingBox(), ph = await phoneOf(d.page);
    const right = sh.right + (off ? off.x : 0);
    ok('S1 A SHOP ON A COMPUTER (the phone ' + (ph && !ph.away ? 'in its corner' : 'SENT AWAY') + '; the shop ' + Math.round(sh.right - sh.left) + ' of the ' + (ph ? Math.round(ph.left) : '?') + ' px it leaves, its right edge ' + Math.round(right) + ', cells ' + sh.cell + ' px)',
      !!(sh.on && ph && !ph.away && right <= ph.left - 8 && (sh.right - sh.left) >= 0.8 * ph.left && sh.cell >= 56), JSON.stringify({ sh, ph }));
    await s2.evaluate(() => BohemiaSettlement._hide());
  } catch (e) { ok('X the laptop legs ran', false, String(e).slice(0, 300)); }
  await d.close();

  /* ---------------- a phone upright and on its side: P2, S2 ---------------- */
  const P2 = [];
  for (const [prof, want] of [['phone_portrait', 1], ['phone_landscape', 0.9]]) {
    d = await boot(prof);
    try {
      const p = await phoneOf(d.page); P2.push({ prof, scale: p && p.scale, ok: !!p && Math.abs(p.scale - want) < 0.001 });
      if (prof === 'phone_portrait') {
        const s = await openTown(d, 'Church'); await s.evaluate(() => BohemiaSettlement._sheet('smith')); await sleep(1800);
        const q = await phoneOf(d.page);
        ok('S2 A SHOP ON A PHONE IS AS IT WAS (upright: the phone ' + (q && q.away ? 'steps aside' : 'STAYED') + ')', !!(q && q.away), JSON.stringify(q));
      }
    } catch (e) { P2.push({ prof, err: String(e).slice(0, 200) }); }
    await d.close();
  }
  ok('P2 THE PHONE KEEPS ITS SIZE ON A PHONE (' + P2.map(r => r.prof + ' ' + r.scale).join(', ') + ')', P2.length === 2 && P2.every(r => r.ok), JSON.stringify(P2));

  /* ---------------- M1: the barber's mirror, on a blank page with the maker alone ---------------- */
  {
    const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
    const http = require('http'), fs = require('fs');
    const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/__blank.html') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end('<!doctype html><meta charset=utf-8><body></body>'); }
      const f = path.join(ROOT, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'Content-Type': ({ '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' })[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
    await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
    const b = await chromium.launch(), M1 = [];
    for (const [name, vp, dpr, touch, want] of [['widescreen', { width: 1920, height: 1080 }, 1, false, 'kit4'], ['his', { width: 1917, height: 863 }, 1, false, 'kit4'], ['upright', { width: 390, height: 844 }, 3, true, 'kit']]) {
      const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dpr, hasTouch: touch, isMobile: touch }), pg = await ctx.newPage(); pg.on('pageerror', e => errs.push('mirror: ' + String(e).slice(0, 160)));
      await pg.goto(base + '/__blank.html');
      await pg.evaluate((P) => { try { localStorage.clear(); } catch (e) {} window.BOHEMIA_MAN_KIT_BASE = location.origin + '/slices/man_kit/'; if (P) window.__MIRROR_NO_HD = true; }, PLANT);
      for (const s of ['engine/bohemia_crew_faces.js', 'engine/bohemia_idles.js', 'engine/bohemia_man_kit.js', 'engine/bohemia_main_man.js']) await pg.addScriptTag({ url: base + '/' + s });
      await pg.evaluate(() => { BohemiaMainMan.make({ doc: document, origin: 'wolf', onDone: () => {} }); });
      await pg.waitForFunction((w) => { const bc = document.querySelector('#mainmaker .mirror canvas.body'); return window.__MAIN_MAKER && __MAIN_MAKER.armedAt && bc && bc.dataset.body === w; }, want, { timeout: 30000 }).catch(() => {});
      await sleep(1500);
      const m = await pg.evaluate(() => { const bc = document.querySelector('#mainmaker .mirror canvas.body'), mir = document.querySelector('#mainmaker .mirror'), rt = document.querySelector('#mainmaker .right');
        if (!bc) return null; const d = bc.getContext('2d').getImageData(0, 0, bc.width, bc.height).data; let y0 = bc.height, y1 = -1;
        for (let y = 0; y < bc.height; y++) for (let x = 0; x < bc.width; x += 2) if (d[(y * bc.width + x) * 4 + 3]) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const tiles = [...document.querySelectorAll('#mainmaker .grid .tile')].map(t => t.getBoundingClientRect()), tabs = document.querySelector('#mainmaker .tabs').getBoundingClientRect();
        return { body: bc.dataset.body, man: y1 >= 0 ? Math.round((y1 - y0 + 1) / devicePixelRatio) : 0, mirror: Math.round(mir.getBoundingClientRect().height), hd: (window.__MAIN_MAKER.body || {}).hd || 0,
          gap: tiles.length ? Math.round(Math.min(...tiles.map(t => t.top)) - tabs.bottom) : null, rightTop: Math.round(rt.getBoundingClientRect().top), tabsTop: Math.round(tabs.top), upright: innerWidth < innerHeight }; });
      M1.push({ name, m, ok: !!m && m.body === want && m.man >= 0.5 * m.mirror && (m.upright || (m.gap !== null && m.gap <= 24 && m.tabsTop - m.rightTop <= 8)) });
      if (process.env.BOHEMIA_SHOT_DIR) await pg.screenshot({ path: path.join(process.env.BOHEMIA_SHOT_DIR, 'wide_one_mirror_' + name + '.png') });
      await ctx.close();
    }
    await b.close(); srv.close();
    ok('M1 THE MIRROR AT FOUR TIMES ON A LAPTOP (' + M1.map(r => r.name + ': ' + (r.m ? r.m.body + (r.m.hd ? ' at ' + r.m.hd : '') + ', the man ' + r.m.man + ' of a ' + r.m.mirror + ' mirror' + (r.m.upright ? '' : ', the choices ' + r.m.gap + ' px under the tabs') : 'NONE')).join('; ') + ')',
      M1.every(r => r.ok), JSON.stringify(M1.filter(r => !r.ok)));
  }
  ok('X nothing threw', errs.length === 0, JSON.stringify(errs.slice(0, 4)));
  console.log('\nTHE LAPTOP IS HELD LIKE THE PHONE: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (PLANTED: P1, T2, S1 and M1 must be red)' : ''));
  process.exit(PLANT ? 0 : (fail ? 1 : 0));
})().catch(e => { console.log('FATAL', e); process.exit(1); });
