/* ============================================================================
   EYES: HIS PLACE, WALKED AS A STRANGER ON A SLOWED PHONE (VAMILY rules 492(a)(c), 496(a)(b)(c); Paolo 11/27: 'the settlement stuff
   on my phone was so freaking confusing'; 11/28: 'I clicked, but I couldn't build anything... the plots aren't even on the correct
   part of the land').
   The demo at 390x844 (EYES_SIDE=1: 844x390), the CPU slowed 4x (EYES_CPU), a new game through the door. Then only what a stranger
   does: wait for the one face that says the next thing, and tap the gold button it shows (LOOK FOR GROUND, WALK THERE, PLANT HERE,
   GO IN); inside, tap an empty plot the footage paints (the plot's middle the page reports, __HOME_PLOT_AT), take the first piece the
   desk lets stand there, then leave and come back by the way the glass shows (YOUR PLACE). The only thing moved by hand: the map's two
   clocks to day 2 (the face speaks from day 2). Every step: what the face said, the buttons on the glass, a still (dsf 1, for EYES'
   eye), the frames a second and the worst frame on the top page and the longest task in any frame, from the tap to the answer.
   node tools/bohemia_eyes_stranger_his_place.js <outdir>
   ========================================================================== */
'use strict';
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/eyes_stranger';
const BASE = 'https://paolosarn.github.io/bohemia/', FILE = 'slices/BOHEMIA_DEMO.html', PUBLISHED = ['slices/', 'engine/', 'records/target/'];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.webm': 'audio/webm',
  '.opus': 'audio/ogg', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.txt': 'text/plain', '.woff2': 'font/woff2' };
const SIDE = !!process.env.EYES_SIDE, CPU = +(process.env.EYES_CPU || 4);
fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(OUT, 'run.log');
const log = (...a) => { const s = new Date().toISOString().slice(11, 19) + ' ' + a.join(' '); fs.appendFileSync(LOG, s + '\n'); console.log(s); };
/* every frame of the top page and every task over 50 ms in any frame */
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
  /* EYES_WORLD=<seed>: the valley the next new game deals (the gates' own key), so a walk can be had again */
  if (process.env.EYES_WORLD) await ctx.addInitScript({ content: "try { if (!sessionStorage.getItem('eyes.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(process.env.EYES_WORLD) + "); sessionStorage.setItem('eyes.seeded', '1'); } } catch (e) {}" });
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => { errs.push(String(e).slice(0, 200)); log('PAGEERROR', String(e).slice(0, 160)); });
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
  /* what is on the glass: every visible button's words and size, and the longest line a face says */
  const glass = async () => { const out = { buttons: [], said: [] }; for (const f of page.frames()) { try {
      const g = await f.evaluate((VIS) => { const vis = eval(VIS);
        const b = [...document.querySelectorAll('button, [role=button], .btn, a')].filter(vis).map(x => { const r = x.getBoundingClientRect(); return (x.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); }).filter(s => /\S/.test(s.split(' ').slice(0, -1).join(' ')));
        const s = [...document.querySelectorAll('[data-says], .says, .line, .voice, #bpSay, .hbsay, .hb-say')].filter(vis).map(x => x.textContent.trim().replace(/\s+/g, ' ').slice(0, 90)).filter(Boolean);
        return { b: b.slice(0, 14), s: s.slice(0, 4) }; }, VIS);
      out.buttons.push(...g.b.map(x => x)); out.said.push(...g.s); } catch (e) {} } return out; };
  const meter = async () => page.evaluate(() => ({ t: Math.round(performance.now()), o: Math.round(performance.timeOrigin) }));
  const span = async (from) => { const F = await page.evaluate((t) => (window.__EYES_FR || []).filter(x => x[0] >= t), from.t);
    let L = []; for (const f of page.frames()) { try { L = L.concat(await f.evaluate((t) => (window.__EYES_LONG || []).filter(x => x[0] >= t), from.t + from.o)); } catch (e) {} }
    const ms = F.reduce((a, x) => a + x[1], 0) || 1; return { fps: +(F.length / (ms / 1000)).toFixed(1), worst: F.reduce((a, x) => Math.max(a, x[1]), 0), over50: F.filter(x => x[1] > 50).length,
      longest: L.reduce((a, x) => x[1] > a[0] ? [x[1], x[2]] : a, [0, '']) }; };
  const steps = []; let n = 0;
  const shot = async (name) => { const p = path.join(OUT, String(++n).padStart(2, '0') + '_' + name + '.png'); try { await page.screenshot({ path: p }); } catch (e) {} return path.basename(p); };
  /* one stranger's step: tap what is named (or nothing), wait for what should answer, and say how it went */
  const step = async (name, re, answer, ms) => {
    const t0 = await meter(), w0 = Date.now(); let tapped = null;
    if (re) { tapped = await findText('button, [role=button], div, span, a', re); if (tapped) await page.touchscreen.tap(tapped.x, tapped.y); }
    const ok = answer ? await until(answer, ms || 30000) : true; await wait(1200);
    const m = await span(t0), g = await glass(), pic = await shot(name);
    const S = { name, tapped: tapped ? tapped.t + ' (' + tapped.w + 'x' + tapped.h + ' in ' + tapped.frame + ')' : (re ? 'NOT ON THE GLASS: ' + re : null), answered: !!ok, secs: +((Date.now() - w0) / 1000).toFixed(1), frames: m, said: g.said, buttons: g.buttons.slice(0, 12), pic };
    steps.push(S); log('STEP', name, '|', S.tapped, '| answered', S.answered, S.secs + ' s | fps', m.fps, 'worst', m.worst, 'over50', m.over50, 'longest task', JSON.stringify(m.longest), '| said', JSON.stringify(g.said).slice(0, 200), '| buttons', JSON.stringify(g.buttons.slice(0, 8)).slice(0, 300));
    fs.writeFileSync(path.join(OUT, 'walk.json'), JSON.stringify({ side: SIDE, cpu: CPU, steps, errs }, null, 1)); return S; };

  await page.goto(BASE + FILE, { waitUntil: 'load', timeout: 300000 });
  await until(async () => { const b = await findText('div,button,span', '^NEW GAME$'); if (b) { await page.touchscreen.tap(b.x, b.y); return true; } return false; }, 150000); await wait(2500);
  await until(async () => { const b = await findText('#fronttap', 'BEGIN'); if (b) { await page.touchscreen.tap(b.x, b.y); return true; } return false; }, 150000); await wait(4000);
  for (let i = 0; i < 20; i++) { const b = await findText('button,div', '^GO$'); if (!b) { if (i > 2) break; await wait(2500); continue; } await page.touchscreen.tap(b.x, b.y); await wait(3000); }
  await until(async () => { const c = city(); return c && await c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city' && !!LOOP.open); }, 150000);
  await wait(4000);
  log('first town', await city().evaluate(() => LOOP.open && LOOP.open.name));
  await step('the first town', null, null);
  /* EYES_BOARD=1: the first town's board as he meets it (a finger on the board building where the town screen says it is), each job's
     words and its kind, then stop: does a caravan read as a caravan? */
  if (process.env.EYES_BOARD) {
    const sfh = await city().$('#settleFrame'), sf = sfh ? await sfh.contentFrame() : null, sb = sfh ? await sfh.boundingBox() : null;
    const q = sf ? await until(async () => sf.evaluate(() => { try { const B = window.BohemiaSettlement; if (!B || !B.ready()) return null; const w = B.where('board'); return w ? { x: w.x, y: w.y } : null; } catch (e) { return null; } }), 20000) : null;
    if (q) { await page.touchscreen.tap(sb.x + q.x, sb.y + q.y); await until(async () => sf.evaluate(() => { const s = document.getElementById('sheet'); return !!(s && s.classList.contains('on')); }), 15000); await wait(2500); }
    const sheet = sf ? await sf.evaluate(() => { const s = document.getElementById('sheet'); return s ? s.innerText.replace(/\s+/g, ' ').slice(0, 1600) : null; }) : null;
    const kinds = await city().evaluate(() => { try { const p = LOOP.open, pl = BohemiaBoardShelf.mapPlaces(loopDay() || 1); return (BohemiaBoardShelf.pick(pl.find(x => x.name === p.name), loopDay() || 1, { places: pl, held: [], done: [] }) || []).map(o => ({ title: o.title, kind: BohemiaJobKinds.kindOf(o), word: BohemiaJobKinds.word(o), town: o.town || o.to || null, pay: o.pay })); } catch (e) { return String(e); } });
    const pic = await shot('the board in the first town');
    log('BOARD', JSON.stringify({ tapped: !!q, sheet, kinds, pic }).slice(0, 2500));
    await browser.close(); return;
  }
  await step('LEAVE the town', '^LEAVE$', async () => city().evaluate(() => !LOOP.open), 30000);
  /* EYES_NIGHT=1: the map at night on the slowed phone: the clock to 23:00, standing 6 s, a finger dragging it, then stop */
  if (process.env.EYES_NIGHT) {
    await city().evaluate(() => { T.min = 23 * 60; });
    await wait(4000); await step('the map at night, standing', null, null);
    const t0 = await meter(), cx = Math.round(VP.width / 2), y0 = Math.round(VP.height * 0.45);
    for (let k = 0; k < 2; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: y0, id: 7 }] });
      for (let i = 1; i <= 30; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx + (k ? -4 : 4) * i, y: y0 + (k ? -3 : 3) * i, id: 7 }] }); await wait(17); }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(800); }
    const m = await span(t0), night = await city().evaluate(() => { try { return { night: isNight(), min: T.min }; } catch (e) { return String(e); } }), pic = await shot('the map at night, dragged');
    steps.push({ name: 'the map at night, dragged', night, frames: m, pic }); log('STEP night drag', JSON.stringify(night), 'fps', m.fps, 'worst', m.worst, 'over50', m.over50, 'longest', JSON.stringify(m.longest));
    fs.writeFileSync(path.join(OUT, 'walk.json'), JSON.stringify({ side: SIDE, cpu: CPU, steps, errs }, null, 1)); await browser.close(); return;
  }
  /* the face speaks from day 2: the map's two clocks moved by hand, nothing else */
  await city().evaluate(() => { T.day = 2; if (typeof DAY !== 'undefined' && DAY) DAY.day = 2; });
  await step('day 2 on the map: does a face say the next thing?', null, async () => !!(await findText('button,div,span', '^LOOK FOR GROUND$')), 40000);
  await step('LOOK FOR GROUND', '^LOOK FOR GROUND$', async () => !!(await findText('button,div,span', '^(PLANT HERE|WALK THERE|CLOSE)$')), 30000);
  /* walk on until the face says plant it (WALK THERE as often as it is offered) */
  for (let k = 0; k < 4; k++) {
    if (await findText('button,div,span', '^PLANT HERE$')) break;
    if (!(await until(async () => !!(await findText('button,div,span', '^(WALK THERE|PLANT HERE)$')), 8000))) break;   /* the gold button fades in after his words */
    if (await findText('button,div,span', '^PLANT HERE$')) break;
    await step('WALK THERE (' + (k + 1) + ')', '^WALK THERE$', async () => !!(await findText('button,div,span', '^(PLANT HERE|WALK THERE)$')) && await city().evaluate(() => !(TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length)), 150000);
  }
  await step('PLANT HERE', '^PLANT HERE$', async () => !!(await findText('button,div,span', '^(PLANT HERE|NOT YET)$')), 20000);
  await step('PLANT HERE (are you sure)', '^PLANT HERE$', async () => !!(await findText('button,div,span', '^GO IN$')), 40000);
  await step('GO IN', '^GO IN$', async () => { for (const f of page.frames()) { try { if (await f.evaluate(() => typeof window.__HOME_PLOT_AT === 'function' && !!window.__HOME_PLOT_AT(6))) return true; } catch (e) {} } return false; }, 90000);
  await wait(6000);
  await step('inside, standing (the arrival card gone?)', null, null);
  /* tap an empty plot the footage paints: the middle plot 6 */
  let hf = null; for (const f of page.frames()) { try { if (await f.evaluate(() => typeof window.__HOME_PLOT_AT === 'function')) hf = f; } catch (e) {} }
  const plots = hf ? await hf.evaluate(() => { const o = []; for (let i = 1; i <= 12; i++) { const p = window.__HOME_PLOT_AT(i); if (p) o.push({ n: i, x: Math.round(p.x), y: Math.round(p.y) }); } return o; }) : [];
  log('plots', JSON.stringify(plots));
  const fb = hf ? await box(hf) : { x: 0, y: 0 };
  const inView = plots.filter(p => fb.x + p.x > 10 && fb.x + p.x < VP.width - 10 && fb.y + p.y > 10 && fb.y + p.y < VP.height - 10);
  const pick = inView.find(p => p.n === 6) || inView[Math.floor(inView.length / 2)] || null;
  if (pick) {
    const t0 = await meter(), w0 = Date.now(); await page.touchscreen.tap(fb.x + pick.x, fb.y + pick.y);
    const ok = await until(async () => hf.evaluate(() => { const s = document.getElementById('sheet'); return !!(s && s.classList.contains('on')); }), 20000); await wait(1500);
    const m = await span(t0), g = await glass(), pic = await shot('tap plot ' + pick.n);
    const desk = await hf.evaluate(() => { const s = document.getElementById('sheet'); return s ? s.innerText.replace(/\s+/g, ' ').slice(0, 700) : null; });
    steps.push({ name: 'tap plot ' + pick.n, answered: !!ok, secs: +((Date.now() - w0) / 1000).toFixed(1), frames: m, buttons: g.buttons.slice(0, 14), desk, pic });
    log('STEP tap plot', pick.n, 'answered', !!ok, 'fps', m.fps, 'worst', m.worst, 'longest', JSON.stringify(m.longest), '| desk', (desk || '').slice(0, 400));
    log('  buttons', JSON.stringify(g.buttons).slice(0, 600));
    /* a locked piece first (rule 497(c)): a finger on the greyed PUMP HOUSE: who says how to earn it, and does the map point? */
    const lk = await hf.evaluate(() => { const e = document.querySelector('#sbody .act[data-build="pump"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, txt: e.innerText.replace(/\s+/g, ' ').trim(), dis: e.classList.contains('dis') || !!e.disabled }; });
    if (lk) { await page.touchscreen.tap(fb.x + lk.x, fb.y + lk.y); await wait(3500);
      const gl = await glass(), sh = await hf.evaluate(() => { const s = document.getElementById('sheet'); return s ? s.innerText.replace(/\s+/g, ' ').slice(0, 500) : null; }), pk = await shot('a locked piece tapped');
      steps.push({ name: 'the locked PUMP HOUSE tapped', row: lk, said: gl.said, sheet: sh, pic: pk }); log('STEP locked pump', JSON.stringify(lk), '| said', JSON.stringify(gl.said), '| sheet', (sh || '').slice(0, 300)); }
    /* the first piece the desk lets stand there: the water tank (the desk's own row, as his thumb finds it) */
    const tk = await hf.evaluate(() => { const e = document.querySelector('#sbody .act[data-build="tank"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, dis: e.classList.contains('dis') || e.disabled }; });
    if (tk && !tk.dis) {
      const t1 = await meter(); await page.touchscreen.tap(fb.x + tk.x, fb.y + tk.y);
      const landed = await until(async () => hf.evaluate(() => window.__HOME_LANDED || null), 15000); await wait(1500);
      const m1 = await span(t1), g1 = await glass(), pic1 = await shot('bought the water tank');
      steps.push({ name: 'WATER TANK on plot ' + pick.n, landed, frames: m1, said: g1.said, buttons: g1.buttons.slice(0, 10), pic: pic1 });
      log('STEP water tank', JSON.stringify(landed), 'fps', m1.fps, 'worst', m1.worst, 'longest', JSON.stringify(m1.longest), '| said', JSON.stringify(g1.said), '| buttons', JSON.stringify(g1.buttons.slice(0, 8)).slice(0, 300));
      const cl = await hf.evaluate(() => { const x = document.getElementById('close'); if (!x) return null; const r = x.getBoundingClientRect(); return r.width > 1 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
      if (cl) { await page.touchscreen.tap(fb.x + cl.x, fb.y + cl.y); await wait(2500); }
      const dr = await hf.evaluate(() => { try { const d = window.__HOME_PLOTS_DRAWN(), f = window.__HOME_FEED_DRAWN() || {}; return { slots: d.slots, going: (f.going || []).slice() }; } catch (e) { return String(e); } });
      await step('the desk shut: what the footage shows', null, null);
      log('  on the footage', JSON.stringify(dr).slice(0, 400));
      steps[steps.length - 1].footage = dr;
    } else log('the tank row', JSON.stringify(tk));
    /* the way back: leave, then come back by what the glass shows */
    await step('LEAVE his place', '^LEAVE$', async () => city().evaluate(() => !LOOP.open), 40000);
    await wait(3000);
    /* off somewhere else first (the button shows only more than a block from his place): a finger on the map well above his party */
    { const t0 = await meter(), w0 = Date.now(); await page.touchscreen.tap(Math.round(VP.width / 2), Math.round(VP.height * (SIDE ? 0.18 : 0.22)));
      const moved = await until(async () => city().evaluate(() => !!(TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length)), 8000);
      await until(async () => city().evaluate(() => !(TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length)), 120000); await wait(2500);
      const m = await span(t0), g = await glass(), pic = await shot('walked away');
      const where = await city().evaluate(() => { try { return { x: city.x, y: city.y, open: !!LOOP.open, name: LOOP.open && LOOP.open.name }; } catch (e) { return null; } });
      steps.push({ name: 'walked away (a tap on the map)', moved: !!moved, secs: +((Date.now() - w0) / 1000).toFixed(1), where, frames: m, said: g.said, buttons: g.buttons.slice(0, 10), pic });
      log('STEP walked away', 'moved', !!moved, JSON.stringify(where), 'fps', m.fps, 'worst', m.worst, '| said', JSON.stringify(g.said), '| buttons', JSON.stringify(g.buttons.slice(0, 9)).slice(0, 300));
      if (where && where.open) await step('a town opened on the way: LEAVE it', '^LEAVE$', async () => city().evaluate(() => !LOOP.open), 30000); }
    await step('the way back: YOUR PLACE on the glass?', '^YOUR PLACE$', async () => city().evaluate(() => !!LOOP.open), 150000);
  } else log('NO PLOT IN VIEW', JSON.stringify({ plots: plots.length, fb }));
  fs.writeFileSync(path.join(OUT, 'walk.json'), JSON.stringify({ side: SIDE, cpu: CPU, plots, pick, steps, errs }, null, 1));
  log('page errors', errs.length);
  await browser.close();
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
