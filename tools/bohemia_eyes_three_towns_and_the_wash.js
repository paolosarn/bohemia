/* ============================================================================
   EYES 3: THREE TOWNS AND THE WASH, WALKED AS A STRANGER ON A SLOWED PHONE (12/2/26; VAMILY rule 503 'Not all of them have armory.
   Not all of them have weapons. There's a mix. That's why you want to go explore.' (WORLD 19 BUILD 12/1e, ARMORY 4 BUILD 12/2b);
   rule 501 the rain raft (WORLD 18 BUILD 12/1f THE WASH IS ONE WATER); rule 507: every crash or freeze on the way is logged).
   The demo at 390x844 (EYES_SIDE=1: 844x390), the CPU slowed 4x (EYES_CPU), a new game through the door, valley EYES_WORLD.
   EYES_PART=towns (default): the first town as it opens, then the two nearest towns he has not been to, each reached by a finger on
   the town where the map draws it (if it is off the glass at the map's own zoom, the map's own townTap, and the log says so); in each
   town: what stands open and what stands boarded (the screen's own __TOWN_MIX_HERE), a still, a finger on every open gun or armour
   stall (the sheet's words: what the shelf holds), a finger on one boarded shop (what a stranger gets); then back on the map a held
   finger (600 ms) on the first town: what his map says it had.
   EYES_PART=wash: the valley's first rain by its own clock (BohemiaWeather.nextFlow, the same clock WORLD 18's clip uses), him
   stood by the southmost raft landing, the map at its own zoom: a still; the map closer (the zoom the raft's card is read at): a
   still; a finger on the raft, its card, the longest ride, stills as it runs and when he lands.
   Every step: frames a second, the worst frame, frames over 50 ms on the top page, the longest task in any frame, page errors.
   A FREEZE is a step whose answer never came or a frame over 1,000 ms; a CRASH is a page error or a page that stops answering.
   node tools/bohemia_eyes_three_towns_and_the_wash.js <outdir>
   ========================================================================== */
'use strict';
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/eyes_towns';
const BASE = 'https://paolosarn.github.io/bohemia/', FILE = 'slices/BOHEMIA_DEMO.html', PUBLISHED = ['slices/', 'engine/', 'records/target/'];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.webm': 'audio/webm',
  '.opus': 'audio/ogg', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.txt': 'text/plain', '.woff2': 'font/woff2' };
const SIDE = !!process.env.EYES_SIDE, CPU = +(process.env.EYES_CPU || 4), PART = process.env.EYES_PART || 'towns';
fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(OUT, 'run.log');
const log = (...a) => { const s = new Date().toISOString().slice(11, 19) + ' ' + a.join(' '); fs.appendFileSync(LOG, s + '\n'); console.log(s); };
const METER = `(function(){ if (window.__EYES_FR) return; var F = window.__EYES_FR = [], L = window.__EYES_LONG = [], last = 0;
  if (window === window.top) { var f = function (t) { if (last) F.push([Math.round(t), Math.round(t - last)]); last = t; if (F.length > 40000) F.splice(0, 20000); requestAnimationFrame(f); }; requestAnimationFrame(f); }
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { L.push([Math.round(e.startTime + performance.timeOrigin), Math.round(e.duration), location.pathname.split('/').pop()]); }); }).observe({ entryTypes: ['longtask'] }); } catch (e) {} })();`;

(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const VP = SIDE ? { width: 844, height: 390 } : { width: 390, height: 844 };
  const ctx = await browser.newContext({ viewport: VP, deviceScaleFactor: 1, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.route('**/*', async (route) => {
    const u = route.request().url(); if (!u.startsWith(BASE)) return route.abort();
    const rel = decodeURIComponent(u.slice(BASE.length).split('?')[0].split('#')[0]), f = path.join(ROOT, rel);
    if (!PUBLISHED.some(p => rel.startsWith(p)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'max-age=600' } });
  });
  await ctx.addInitScript({ content: METER });
  if (process.env.EYES_WORLD) await ctx.addInitScript({ content: "try { if (!sessionStorage.getItem('eyes.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(process.env.EYES_WORLD) + "); sessionStorage.setItem('eyes.seeded', '1'); } } catch (e) {}" });
  const page = await ctx.newPage(), errs = [], trouble = [];
  page.on('pageerror', e => { errs.push(String(e).slice(0, 200)); log('PAGEERROR', String(e).slice(0, 160)); });
  page.on('crash', () => { trouble.push({ kind: 'CRASH', at: 'the page crashed' }); log('CRASH the page crashed'); });
  const cdp = await ctx.newCDPSession(page); if (CPU > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(300); } return null; };
  const city = () => page.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url())) || null;
  const box = async (f) => { if (f === page.mainFrame()) return { x: 0, y: 0 }; const h = await f.frameElement(); return h ? h.boundingBox() : null; };
  const VIS = `(x) => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 4 && r.height > 4 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; }`;
  const findText = async (sel, re) => { for (const f of page.frames()) { try {
      const b = await f.evaluate(([sel, re, VIS]) => { const vis = eval(VIS); const e = [...document.querySelectorAll(sel)].filter(x => new RegExp(re, 'i').test((x.textContent || '').trim().replace(/\s+/g, ' '))).filter(vis).pop();
        if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: Math.round(r.width), h: Math.round(r.height), t: e.textContent.trim().slice(0, 40) }; }, [sel, re, VIS]);
      if (b) { const fb = await box(f); if (fb) return Object.assign(b, { x: fb.x + b.x, y: fb.y + b.y, frame: f.url().split('/').pop().split('?')[0] }); } } catch (e) {} } return null; };
  const glass = async () => { const out = { buttons: [], said: [] }; for (const f of page.frames()) { try {
      const g = await f.evaluate((VIS) => { const vis = eval(VIS);
        const b = [...document.querySelectorAll('button, [role=button], .btn, a')].filter(vis).map(x => (x.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28)).filter(s => /\S/.test(s));
        const s = [...document.querySelectorAll('[data-says], .says, .line, .voice, #bpSay, .hbsay, .hb-say, #travelsay, .travelsay')].filter(vis).map(x => x.textContent.trim().replace(/\s+/g, ' ').slice(0, 110)).filter(Boolean);
        return { b: b.slice(0, 16), s: s.slice(0, 4) }; }, VIS);
      out.buttons.push(...g.b); out.said.push(...g.s); } catch (e) {} } return out; };
  const meter = async () => page.evaluate(() => ({ t: Math.round(performance.now()), o: Math.round(performance.timeOrigin) }));
  const span = async (from) => { const F = await page.evaluate((t) => (window.__EYES_FR || []).filter(x => x[0] >= t), from.t);
    let L = []; for (const f of page.frames()) { try { L = L.concat(await f.evaluate((t) => (window.__EYES_LONG || []).filter(x => x[0] >= t), from.t + from.o)); } catch (e) {} }
    const ms = F.reduce((a, x) => a + x[1], 0) || 1; return { fps: +(F.length / (ms / 1000)).toFixed(1), worst: F.reduce((a, x) => Math.max(a, x[1]), 0), over50: F.filter(x => x[1] > 50).length,
      longest: L.reduce((a, x) => x[1] > a[0] ? [x[1], x[2]] : a, [0, '']) }; };
  const steps = []; let n = 0;
  const shot = async (name) => { const p = path.join(OUT, String(++n).padStart(2, '0') + '_' + name.replace(/[^a-z0-9]+/gi, '_').slice(0, 50) + '.png'); try { await page.screenshot({ path: p }); } catch (e) {} return path.basename(p); };
  const save = () => fs.writeFileSync(path.join(OUT, 'walk.json'), JSON.stringify({ side: SIDE, cpu: CPU, part: PART, steps, errs, trouble }, null, 1));
  const note = (S) => { steps.push(S); if (S.frames && S.frames.worst > 1000) trouble.push({ kind: 'FREEZE', at: S.name, worst: S.frames.worst, longest: S.frames.longest });
    if (S.answered === false) trouble.push({ kind: 'NO ANSWER', at: S.name, secs: S.secs }); save(); };
  const step = async (name, tapAt, answer, ms, extra) => {
    const t0 = await meter(), w0 = Date.now();
    if (tapAt) await page.touchscreen.tap(Math.round(tapAt.x), Math.round(tapAt.y));
    const ok = answer ? await until(answer, ms || 30000) : true; await wait(1200);
    const m = await span(t0), g = await glass(), pic = await shot(name), more = extra ? await extra().catch(e => 'THREW ' + String(e).slice(0, 100)) : undefined;
    const S = { name, answered: !!ok, secs: +((Date.now() - w0) / 1000).toFixed(1), frames: m, said: g.said, buttons: g.buttons.slice(0, 14), pic, more };
    note(S); log('STEP', name, '| answered', S.answered, S.secs + ' s | fps', m.fps, 'worst', m.worst, 'over50', m.over50, 'longest', JSON.stringify(m.longest), '| said', JSON.stringify(g.said).slice(0, 220), '| more', JSON.stringify(more || null).slice(0, 700));
    return S; };
  const settle = async () => { const c = city(); if (!c) return null; const h = await c.$('#settleFrame'); if (!h) return null; const f = await h.contentFrame(); const b = await h.boundingBox(); return f && b ? { f, b } : null; };
  const mixHere = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => window.__TOWN_MIX_HERE ? JSON.parse(JSON.stringify(window.__TOWN_MIX_HERE)) : null).catch(() => null); };
  const sheetText = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e.innerText.replace(/\s+/g, ' ').slice(0, 900) : null; }).catch(() => null); };
  const closeSheet = async () => { const s = await settle(); if (!s) return; const c = await s.f.evaluate(() => { const x = document.getElementById('close'); if (!x) return null; const r = x.getBoundingClientRect(); return r.width > 1 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }).catch(() => null);
    if (c) { await page.touchscreen.tap(Math.round(s.b.x + c.x), Math.round(s.b.y + c.y)); await wait(1500); } };
  /* a block of the map to the glass: the map's own projection (CBcellAt's inverse) and the canvas's size on the page */
  const blockOnGlass = async (bx, by) => { const c = city(); const fb = await box(c);
    const p = await c.evaluate(([bx, by]) => { const cv = document.getElementById('cv'), r = cv.getBoundingClientRect();
      const ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY);
      const sx = ox + (bx - by) * TW / 2, sy = oy + (bx + by) * TH / 2 + TH / 2; return { x: r.left + sx * r.width / CVW, y: r.top + sy * r.height / CVH, w: innerWidth, h: innerHeight }; }, [bx, by]);
    return { x: fb.x + p.x, y: fb.y + p.y, on: p.x > 30 && p.y > 60 && p.x < p.w - 30 && p.y < p.h - 140 }; };
  /* the road may stop him: a road card (a face and choices) or a meet card; the stranger's answer: the last choice on a card (walk on), ENGAGE a meet and AUTO the fight */
  const roadHands = async (where) => { const c = city(); if (!c) return null;
    const st = await c.evaluate(() => { const rc = document.getElementById('roadcard'); const rcOn = rc && rc.offsetParent !== null && getComputedStyle(rc).display !== 'none';
      return { road: rcOn ? rc.innerText.replace(/\s+/g, ' ').slice(0, 300) : null, meet: !!(window.MEET && MEET.up), fighting: !!(LOOP && LOOP.fighting) }; }).catch(() => null);
    if (!st) return null;
    if (st.road) { const b = await c.evaluate(() => { const bs = [...document.querySelectorAll('#roadcard button')].filter(x => x.offsetParent !== null); const e = bs[bs.length - 1]; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: e.textContent.trim() }; });
      log('  ROAD CARD on the way to', where, '|', st.road.slice(0, 200), '| the stranger takes', b && b.t); if (b) { const fb = await box(c); await page.touchscreen.tap(fb.x + b.x, fb.y + b.y); await wait(2000); } return 'road: ' + st.road.slice(0, 120) + ' -> ' + (b && b.t); }
    if (st.meet || st.fighting) { log('  A FIGHT on the way to', where); await c.evaluate(() => { try { if (window.MEET && MEET.up && window.MEET_DONE) MEET_DONE(true); } catch (e) {} });
      const ff = await until(async () => page.frames().find(f => /BOHEMIA_FIGHT\.html/.test(f.url())), 30000);
      if (ff) { await wait(2000); await ff.evaluate(() => { try { UI.auto = true; UI.hand = 4; } catch (e) {} }).catch(() => {});
        const over = await until(async () => { const f = page.frames().find(f => /BOHEMIA_FIGHT\.html/.test(f.url())); if (!f) return 'closed'; return await f.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null); }, 150000);
        for (let i = 0; i < 10; i++) { const sp = page.frames().find(f => /SPOILS_SCREEN|BOHEMIA_FIGHT\.html/.test(f.url())); if (!sp) break; const b = await findText('button', '^LEAVE$'); if (b) await page.touchscreen.tap(b.x, b.y); await wait(2500); }
        log('  the fight ended', over); return 'fight: ' + over; } }
    return null; };

  /* where he stands, where the camera looks, which town is nearest, whether its ground is out of the dark */
  const whereHe = async () => city().evaluate(() => { const bs = ctBases(); let near = null, bd = 1e9; for (const nm in bs) { const b = bs[nm]; if (!b) continue; const d = Math.max(Math.abs((b.x | 0) - city.x), Math.abs((b.y | 0) - city.y)); if (d < bd) { bd = d; near = nm + ' ' + d + ' blocks'; } }
    const seen = {}; for (const nm in bs) { const b = bs[nm]; if (b) seen[nm] = fogSeen(b.x | 0, b.y | 0); }
    return { at: [city.x, city.y], pan: [Math.round(panX), Math.round(panY)], glide: (typeof CITY_GLIDE !== 'undefined' && CITY_GLIDE) ? [CITY_GLIDE.tx, CITY_GLIDE.ty] : null, nearest: near, fogOn: FOG.on, seenTowns: Object.keys(seen).filter(k => seen[k]) }; });

  /* ---------------- the door ---------------- */
  const tBoot = Date.now();
  await page.goto(BASE + FILE, { waitUntil: 'load', timeout: 300000 });
  await until(async () => { const b = await findText('div,button,span', '^NEW GAME$'); if (b) { await page.touchscreen.tap(b.x, b.y); return true; } return false; }, 150000); await wait(2500);
  await until(async () => { const b = await findText('#fronttap', 'BEGIN'); if (b) { await page.touchscreen.tap(b.x, b.y); return true; } return false; }, 150000); await wait(4000);
  for (let i = 0; i < 20; i++) { const b = await findText('button,div', '^GO$'); if (!b) { if (i > 2) break; await wait(2500); continue; } await page.touchscreen.tap(b.x, b.y); await wait(3000); }
  const inGame = await until(async () => { const c = city(); return c && await c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city' && !!LOOP.open); }, 150000);
  log('in the first town after', ((Date.now() - tBoot) / 1000).toFixed(0), 's', inGame ? '' : '(NEVER)');
  if (!inGame) { trouble.push({ kind: 'NO ANSWER', at: 'the door: never reached the first town' }); save(); await browser.close(); return; }
  await wait(5000);
  const first = await city().evaluate(() => ({ name: LOOP.open.name, x: LOOP.open.x | 0, y: LOOP.open.y | 0 }));
  log('first town', JSON.stringify(first));

  const readTown = async (label) => {
    await until(async () => { const m = await mixHere(); return m && m.place; }, 20000);
    const mix = await mixHere();
    const S = await step(label + ': the town as it opens', null, null, 0, async () => ({ mix, shopsRolled: await city().evaluate((nm) => { try { return { open: townMixOpen(nm), shops: townMixShops(nm) }; } catch (e) { return String(e); } }, mix && mix.place) }));
    const s = await settle(); if (!s || !mix) return { mix };
    const stalls = (mix.boxes || []).filter(k => /^(arms|smith|armourer)$/.test(k));
    const shelves = [];
    for (const k of stalls) {
      const q = await s.f.evaluate((k) => { try { return BohemiaSettlement.where(k); } catch (e) { return null; } }, k).catch(() => null);
      if (!q) { shelves.push({ k, where: null }); continue; }
      const st = await step(label + ': a finger on ' + k, { x: s.b.x + q.x, y: s.b.y + q.y }, async () => !!(await sheetText()), 15000,
        async () => ({ sheet: await sheetText(), stock: await s.f.evaluate(() => { try { const st = BohemiaSettlement.state.stock || {}; const o = {}; for (const kk in st) o[kk] = (st[kk] || []).filter(i => !i.yours).map(i => (i.kind || '?') + ':' + (i.name || i.id || '?')).slice(0, 14); return o; } catch (e) { return String(e); } }).catch(() => null) }));
      shelves.push({ k, sheet: st.more && st.more.sheet, stock: st.more && st.more.stock });
      await closeSheet();
    }
    /* the boarded shops are judged by eye on the still (the screen keeps their boxes in a closure: no finger position to read) */
    return { mix, shelves, boarded: mix.boarded, pic: S.pic };
  };

  if (PART === 'towns') {
    const towns = [];
    towns.push(Object.assign({ name: first.name, how: 'the first town (a new game opens in it)' }, await readTown('town 1 ' + first.name)));
    for (let k = 2; k <= 3; k++) {
      const lv = await findText('button', '^LEAVE$');
      await step('LEAVE town ' + (k - 1), lv, async () => city().evaluate(() => !LOOP.open), 30000, whereHe);
      await wait(1500);
      const seen = towns.map(t => t.name);
      const next = await city().evaluate((seen) => { const bs = ctBases(); let best = null, bd = 1e9; for (const nm in bs) { const b = bs[nm]; if (!b || seen.indexOf(nm) >= 0 || /^custom$/i.test(nm)) continue; const d = Math.max(Math.abs((b.x | 0) - city.x), Math.abs((b.y | 0) - city.y)); if (d < bd) { bd = d; best = { name: nm, x: b.x | 0, y: b.y | 0, blocks: d }; } } return best; }, seen);
      if (!next) { log('no other town'); break; }
      const g = await blockOnGlass(next.x, next.y);
      let how;
      const t0 = await meter(), w0 = Date.now(), hour0 = await city().evaluate(() => (DAY.day * 24 + DAY.min / 60)).catch(() => null);
      if (g.on) { how = 'a finger on the town where the map draws it (' + Math.round(g.x) + ',' + Math.round(g.y) + ')'; await page.touchscreen.tap(Math.round(g.x), Math.round(g.y)); }
      else { how = 'OFF THE GLASS at the map\'s own zoom (' + Math.round(g.x) + ',' + Math.round(g.y) + '): the map\'s own townTap'; await city().evaluate((t) => townTap(loopTownAt(t.x, t.y, 0) || { name: t.name, x: t.x, y: t.y }), next); }
      log('to', JSON.stringify(next), how);
      const events = [];
      const arrived = await until(async () => { const r = await roadHands(next.name); if (r) events.push(r);
        return city().evaluate((nm) => !!(LOOP.open && LOOP.open.name === nm), next.name); }, 240000);
      const m = await span(t0), hour1 = await city().evaluate(() => (DAY.day * 24 + DAY.min / 60)).catch(() => null);
      const S = { name: 'the road to ' + next.name, how, blocks: next.blocks, answered: !!arrived, secs: +((Date.now() - w0) / 1000).toFixed(1), gameHours: hour0 != null && hour1 != null ? +(hour1 - hour0).toFixed(2) : null, events, frames: m, pic: await shot('arrived ' + next.name) };
      note(S); log('STEP', S.name, '| arrived', S.answered, S.secs + ' s, game hours', S.gameHours, '| fps', m.fps, 'worst', m.worst, 'over50', m.over50, 'longest', JSON.stringify(m.longest), '| events', JSON.stringify(events));
      if (!arrived) { const where = await city().evaluate(() => ({ x: city.x, y: city.y, open: LOOP.open && LOOP.open.name })).catch(() => null); log('NEVER ARRIVED', JSON.stringify(where)); break; }
      await wait(4000);
      towns.push(Object.assign({ name: next.name, how, blocks: next.blocks }, await readTown('town ' + k + ' ' + next.name)));
    }
    /* back on the map: a held finger on the first town */
    const lv = await findText('button', '^LEAVE$'); await step('LEAVE the last town', lv, async () => city().evaluate(() => !LOOP.open), 30000, whereHe); await wait(2000);
    /* a held finger on each town he walked into, where the painting puts the town's own block (the map's own CBcellAt read over the
       glass every 6 px: the point nearest the block's ground whose finger lands ON the block, as a thumb on the drawn town would) */
    const held = [];
    for (const t of towns) {
      const tb = await city().evaluate((nm) => { const b = ctBases()[nm]; return b ? [b.x | 0, b.y | 0] : null; }, t.name); if (!tb) continue;
      const g = await blockOnGlass(tb[0], tb[1]), fb0 = await box(city());
      const pt = await city().evaluate(([gx, gy, tx, ty, W, H]) => { const cv = document.getElementById('cv'), r = cv.getBoundingClientRect(); let best = null, bd = 1e9;
        for (let y = 70; y < H - 150; y += 6) for (let x = 30; x < W - 30; x += 6) { let c = null; try { c = CBcellAt((x - r.left) * CVW / r.width, (y - r.top) * CVH / r.height); } catch (e) {} if (!c) continue;
          const dd = Math.max(Math.abs(c[0] - tx), Math.abs(c[1] - ty)); if (dd !== 0) continue; const dg = Math.hypot(x - gx, y - gy); if (dg < bd) { bd = dg; best = { x, y }; } }
        return best; }, [g.x - fb0.x, g.y - fb0.y, tb[0], tb[1], VP.width, VP.height]);
      if (!pt) { held.push({ town: t.name, block: tb, note: 'no point on the glass lands on its block at this zoom' }); log('HELD FINGER', t.name, 'no point on the glass lands on its block'); continue; }
      const t0 = await meter();
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: fb0.x + pt.x, y: fb0.y + pt.y, id: 5 }] }); await wait(900);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(1500);
      const menu = await city().evaluate(() => { const m = document.getElementById('hismapmenu'); return m && m.style.display !== 'none' ? m.innerText.replace(/\s+/g, ' ').slice(0, 300) : null; });
      const mem = await city().evaluate((tb) => { try { return BohemiaHisMap.shopsAt(tb[0], tb[1]); } catch (e) { return String(e); } }, tb);
      const pic = await shot('held finger on ' + t.name);
      held.push({ town: t.name, block: tb, finger: [Math.round(fb0.x + pt.x), Math.round(fb0.y + pt.y)], menu, remembered: mem, pic });
      note({ name: 'a held finger on ' + t.name, finger: [fb0.x + pt.x, fb0.y + pt.y], menu, remembered: mem, frames: await span(t0), pic });
      log('HELD FINGER on', t.name, 'at', Math.round(fb0.x + pt.x) + ',' + Math.round(fb0.y + pt.y), '| his map says', JSON.stringify(menu), '| remembered', JSON.stringify(mem));
      await city().evaluate(() => { try { BohemiaHisMap.close(); } catch (e) {} }); await wait(600);   /* the menu's own close (a tap on the map would walk him) */
    }
    const menu = held.map(h => h.town + ': ' + (h.menu || h.note)).join(' | ');
    /* THE THUMB: every point a TAP calls the town (its plate and its building, MAP_TOWN_HIT, what mapTapWhich answers 'town' on),
       every 4 px; how many of them a HELD finger answers with the town's shops (his map's blockAt -> shopsAt, within 3 blocks) */
    const thumb = await city().evaluate((names) => { const out = {};
      for (const h of MAP_TOWN_HIT) { if (names.indexOf(h.name) < 0) continue; const o = out[h.name] || (out[h.name] = { tapTown: 0, holdShops: 0, holdOther: {} });
        for (const R of [h.plate, h.bld]) { if (!R) continue; for (let y = R.y + 2; y < R.y + R.h - 1; y += 4) for (let x = R.x + 2; x < R.x + R.w - 1; x += 4) {
          let w = null; try { w = mapTapWhich(x, y); } catch (e) {} if (!w || w.what !== 'town' || w.name !== h.name) continue; o.tapTown++;
          let c = null; try { c = CBcellAt(x, y); } catch (e) {} const s = c ? BohemiaHisMap.shopsAt(c[0], c[1]) : null;
          if (s && s.name === h.name) o.holdShops++; else { const k = s ? s.name : 'nothing'; o.holdOther[k] = (o.holdOther[k] || 0) + 1; } } } }
      for (const k in out) out[k].pct = out[k].tapTown ? Math.round(100 * out[k].holdShops / out[k].tapTown) : null; return out; }, towns.map(t => t.name));
    log('THE THUMB (points a tap calls the town; of them, a held finger says its shops):', JSON.stringify(thumb));
    note({ name: 'the thumb: a tap and a hold on the same drawn town', thumb });
    /* the valley pinched all the way out: which towns stand out of the dark after three visits */
    await city().evaluate(() => { try { setZoomAt(0.01); camHold(); render(); } catch (e) {} }); await wait(3000);
    note({ name: 'the valley pinched out after three towns', pic: await shot('the valley pinched out') });
    fs.writeFileSync(path.join(OUT, 'towns.json'), JSON.stringify({ side: SIDE, cpu: CPU, towns, heldFinger: held, menu, thumb, trouble, errs }, null, 1));
  }

  if (PART === 'washnet') {   /* every raft landing in the first rain: stood there at the map's own zoom and at 2.6, how much water the glass draws, and why not */
    const lv = await findText('button', '^LEAVE$'); await step('LEAVE the first town', lv, async () => city().evaluate(() => !LOOP.open), 30000); await wait(1500);
    const rows = await city().evaluate(async () => { const W = BohemiaWeather, nf = W.nextFlow(BOH_ONE_SEED() >>> 0, 1, 0, 60); DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
      const sl = (ms) => new Promise(r => setTimeout(r, ms)); await sl(500);
      const N = (function () { try { return BohemiaRainRaft.stops ? null : null; } catch (e) { return null; } })();
      const stops = BohemiaRainRaft.stops().filter(s => s.kind === 'raft'), out = [];
      const z0 = (typeof setZoomAt === 'function') ? null : null;
      for (const st of stops) { const r = { stop: st.name, land: st.land, open: st.open };
        for (const z of [null, 2.6]) { city.x = st.land[0]; city.y = st.land[1]; CITY_GLIDE.tx = null; if (z) setZoomAt(z); camHold(); render(); await sl(250); render();
          r[z ? 'z26' : 'own'] = Object.assign({}, BohemiaRainRaft.drew); }
        setZoomAt(1); out.push(r); }
      return out; });
    for (const r of rows) log('LANDING', JSON.stringify(r));
    /* the whole wash in the first rain: its blocks, how many open to the sky, how many in the dark for a new game on day 2 */
    const net = await city().evaluate(() => { const N = BohemiaRainRaft.net; if (!N || !N.cells) return 'no net';
      let cells = 0, open = 0, openDark = 0; for (const k in N.cells) { const c = N.cells[k]; cells++; if (c.open) { open++; try { if (fogHides(c.x, c.y)) openDark++; } catch (e) {} } }
      return { cells, open, under: cells - open, openInTheDark: openDark, stops: (N.stops || []).length }; });
    log('THE WASH', JSON.stringify(net));
    note({ name: 'every raft landing in the first rain', rows, net });
  }

  if (PART === 'wash') {
    const lv = await findText('button', '^LEAVE$'); await step('LEAVE the first town', lv, async () => city().evaluate(() => !LOOP.open), 30000); await wait(1500);
    const from = await city().evaluate(() => { const W = BohemiaWeather, nf = W.nextFlow(BOH_ONE_SEED() >>> 0, 1, 0, 60); DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
      const st = BohemiaRainRaft.stops().filter(s => s.kind === 'raft').sort((a, b) => b.at[1] - a.at[1])[0];
      city.x = st.land[0] + 1; city.y = st.land[1] + 1; CITY_GLIDE.tx = null; camHold(); render(); return { stop: st.name, id: st.id, land: st.land, day: DAY.day, min: DAY.min, zoom: (typeof ZOOM !== 'undefined' ? ZOOM : null) }; });
    log('the first rain by its own clock, him by the landing', JSON.stringify(from));
    await wait(5000);
    await step('the rain at the map\'s own zoom', null, null, 0, async () => city().evaluate(() => { try { const s = BOH_ONE_SEED() >>> 0, t = DAY.min / 1440; return { weather: BohemiaWeather.at(s, DAY.day, t), flow: BohemiaWeather.flow(s, DAY.day, t), raft: BohemiaRainRaft.hits.length }; } catch (e) { return String(e); } }));
    await city().evaluate(() => { setZoomAt(2.6); camHold(); render(); }); await wait(3500);
    await step('the wash closer (zoom 2.6)', null, null, 0, async () => city().evaluate(() => Object.assign({}, BohemiaRainRaft.drew || {})));
    if (process.env.EYES_DIFF) {   /* the same frame with the raft file's drawing off, then on: where on the glass the water is, and how much it changes */
      await city().evaluate(() => { try { BohemiaRainRaft.on = false; render(); } catch (e) {} }); await wait(400); const off = await page.screenshot();
      await city().evaluate(() => { try { BohemiaRainRaft.on = true; render(); } catch (e) {} }); await wait(400); const on = await page.screenshot();
      fs.writeFileSync(path.join(OUT, 'diff_off.png'), off); fs.writeFileSync(path.join(OUT, 'diff_on.png'), on); log('DIFF stills written (raft drawing off / on)'); }
    if (process.env.EYES_CLOSEST) { await city().evaluate(() => { setZoomAt(99); camHold(); render(); }); await wait(3500); await step('the wash at the closest zoom', null, null);
      await city().evaluate(() => { setZoomAt(2.6); camHold(); render(); }); await wait(2500); }
    const hit = await city().evaluate((id) => { const h = BohemiaRainRaft.hits.find(x => x.s.id === id) || BohemiaRainRaft.hits[0]; const cv = document.getElementById('cv').getBoundingClientRect(); return h ? { x: cv.left + h.box.x + h.box.w / 2, y: cv.top + h.box.y + h.box.h * 0.6 } : null; }, from.id);
    const fb = await box(city());
    if (hit) {
      await step('a finger on the raft', { x: fb.x + hit.x, y: fb.y + hit.y }, async () => city().evaluate(() => { const rc = document.getElementById('roadcard'); if (!rc) return false; const r = rc.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(rc).display !== 'none'; }), 15000,
        async () => city().evaluate(() => { const rc = document.getElementById('roadcard'); return rc ? rc.innerText.replace(/\s+/g, ' ').slice(0, 500) : null; }));
      const ride = await city().evaluate(() => { const bs = Array.from(document.querySelectorAll('#roadcard button')); const b = bs[bs.length - 2]; if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: b.textContent.trim() }; });
      if (ride) {
        const t0 = await meter(), w0 = Date.now(); await page.touchscreen.tap(fb.x + ride.x, fb.y + ride.y);
        const shots = []; let under = false;
        for (let i = 0; i < 60; i++) { const s = await city().evaluate(() => ({ ride: !!BohemiaRainRaft.ride, away: !!window.__MAP_YOU_AWAY })).catch(() => ({ ride: false }));
          if (s.away && !under) { under = true; shots.push(await shot('the raft under a street')); }
          if (i === 4 || i === 12) shots.push(await shot('the raft riding ' + i));
          if (!s.ride && i > 3) break; await wait(500); }
        const m = await span(t0), landed = await city().evaluate(() => ({ last: BohemiaRainRaft.last, x: city.x, y: city.y, open: LOOP.open && LOOP.open.name })).catch(() => null);
        note({ name: 'the ride: ' + ride.t, secs: +((Date.now() - w0) / 1000).toFixed(1), under, frames: m, landed, shots, pic: await shot('landed') });
        log('STEP the ride', ride.t, '| secs', ((Date.now() - w0) / 1000).toFixed(1), '| under a street', under, '| fps', m.fps, 'worst', m.worst, 'over50', m.over50, 'longest', JSON.stringify(m.longest), '| landed', JSON.stringify(landed).slice(0, 300));
      } else log('no ride button on the raft card');
    } else log('no raft to tap');
  }
  save(); log('page errors', errs.length, '| trouble', JSON.stringify(trouble));
  await browser.close();
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
