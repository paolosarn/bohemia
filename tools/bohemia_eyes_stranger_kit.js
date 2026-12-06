/* ============================================================================
   EYES: THE STRANGER'S KIT (EYES 4, 12/4/26; VAMILY rule 495(b) 'one thing, one place').
   Every EYES walk since 11/26 pasted the same forty lines (the page served the way Pages publishes it, the frame meter, the taps
   into an iframe, the glass read, a step with its frames and still). They live here once; a walk requires this and never forks it.
     const K = require('./bohemia_eyes_stranger_kit.js');
     const k = await K.open({ out, page: 'demo'|'alpha', side: false, cpu: 4, world: 'K7QM9X' });   // laptop: true, stripped: true (EYES 5)
     await k.door();                 // title -> NEW GAME -> BEGIN -> GO ... -> the first town; times each
     await k.step(name, tapAt, answerFn, ms, extraFn)   // one stranger's move: frames, worst frame, longest task, words, still, memory
     await k.tapIn(frame, sel)       // a real touch at an element's middle inside any frame
     k.city() k.settle() k.fight() k.roster() k.spoils()   // the frames
     await k.oneAct()                // rule 510: every visible word on every frame that still talks of acts or generations
     await k.finish()                // writes walk.json, closes
   The memory is THE IPHONE'S COUNT (tools/bohemia_iphone_count.js REG + SAMPLE): canvases, pictures, bitmaps in MB (256 / 768).
   ========================================================================== */
'use strict';
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const fs = require('fs'), path = require('path');
const IPH = require('./bohemia_iphone_count.js');
const ROOT = path.join(__dirname, '..');
const BASE = 'https://paolosarn.github.io/bohemia/', PUBLISHED = ['slices/', 'engine/', 'records/target/'];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.webm': 'audio/webm',
  '.opus': 'audio/ogg', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.txt': 'text/plain', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
/* every frame of the top page and every task over 50 ms in any frame */
const METER = `(function(){ if (window.__EYES_FR) return; var F = window.__EYES_FR = [], L = window.__EYES_LONG = [], last = 0;
  if (window === window.top) { var f = function (t) { if (last) F.push([Math.round(t), Math.round(t - last)]); last = t; if (F.length > 40000) F.splice(0, 20000); requestAnimationFrame(f); }; requestAnimationFrame(f); }
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { L.push([Math.round(e.startTime + performance.timeOrigin), Math.round(e.duration), location.pathname.split('/').pop()]); if (L.length > 4000) L.splice(0, 2000); }); }).observe({ entryTypes: ['longtask'] }); } catch (e) {} })();`;
const VIS = `(x) => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 4 && r.height > 4 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; }`;
/* rule 510 (Paolo 12/4: 'I don't want the game in three different acts. Everything will be in one act'): the words on his glass that still say otherwise */
const ACTS_RE = '\\bact (one|two|three|1|2|3|i{1,3})\\b|\\bacts\\b|\\bthree acts\\b|\\bgeneration|\\bgen [123]\\b|\\bgrandk|\\bheirs?\\b|\\bthe flip\\b|\\bera (one|two|three)\\b|\\bact[- ]one\\b';

async function open(o) {
  const out = o.out; fs.mkdirSync(out, { recursive: true });
  const LOG = path.join(out, 'run.log');
  const log = (...a) => { const s = new Date().toISOString().slice(11, 19) + ' ' + a.join(' '); fs.appendFileSync(LOG, s + '\n'); console.log(s); };
  const FILE = o.page === 'alpha' ? 'slices/BOHEMIA_ALPHA_0_9.html' : 'slices/BOHEMIA_DEMO.html', CPU = o.cpu == null ? 4 : o.cpu;
  /* EYES 5, 12/4 (rule 512(c), Paolo 12/4: 'cheap ass laptops'): o.laptop is the cheap laptop: 1366 x 768, a mouse (a click where a
     phone taps), no touch, its integrated graphics (the driver's GPU_ARGS: the canvas drawn off the page's thread, as a laptop does);
     o.stripped serves the code the way the deploy does (the driver's strippedCopy: comments stripped, the same tree) */
  const LAPTOP = !!o.laptop, GPU = LAPTOP || !!o.gpu;
  const GPU_ARGS = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--enable-gpu-rasterization', '--use-angle=swiftshader', '--enable-accelerated-2d-canvas'];
  const strippedCopy = o.stripped ? require('./bohemia_drive_the_demo.js').strippedCopy : null;
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--enable-precise-memory-info', '--js-flags=--expose-gc'].concat(GPU ? GPU_ARGS : []) });
  /* EYES 8, 12/6: o.vp = { width, height } is his real glass when it is not the default (his iPhone in Safari with its bars: 390 x 664) */
  const VP = o.vp || (LAPTOP ? { width: 1366, height: 768 } : o.side ? { width: 844, height: 390 } : { width: 390, height: 844 });
  const ctx = await browser.newContext({ viewport: VP, deviceScaleFactor: o.dpr || 1,   /* UI LEAD ONE 12/6: o.dpr 2 for the pictures he sees (rule 565(d)) */
    hasTouch: !LAPTOP, isMobile: !LAPTOP, serviceWorkers: 'block' });
  await ctx.route('**/*', async (route) => {
    const u = route.request().url(); if (!u.startsWith(BASE)) return route.abort();
    const rel = decodeURIComponent(u.slice(BASE.length).split('?')[0].split('#')[0]); let f = path.join(ROOT, rel);
    if (!PUBLISHED.some(p => rel.startsWith(p)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: '' });
    if (strippedCopy && /\.(m?js|html?)$/i.test(f)) f = strippedCopy(f);
    if (o.serve && o.serve[rel]) f = o.serve[rel];   /* EYES 5: one file served from elsewhere (a build's older copy), to find which change did it */
    return route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'max-age=600' } });
  });
  await ctx.addInitScript({ content: METER });
  await ctx.addInitScript({ content: IPH.REG });
  if (o.world) await ctx.addInitScript({ content: "try { if (!sessionStorage.getItem('eyes.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(o.world) + "); sessionStorage.setItem('eyes.seeded', '1'); } } catch (e) {}" });
  const page = await ctx.newPage(), errs = [], trouble = [], steps = [], acts = [];
  page.on('pageerror', e => { const s = String(e).slice(0, 220), st = String(e && e.stack || '').split('\n').slice(0, 6).map(l => l.trim().replace(/https:\/\/paolosarn\.github\.io\/bohemia\//g, '')).join(' | ').slice(0, 900);
    errs.push({ at: steps.length ? steps[steps.length - 1].name : 'boot', e: s, stack: st }); log('PAGEERROR', s.slice(0, 180), '| STACK', st); });
  page.on('crash', () => { trouble.push({ kind: 'CRASH', at: steps.length ? steps[steps.length - 1].name : 'boot' }); log('CRASH the page crashed'); });
  const cdp = await ctx.newCDPSession(page); if (CPU > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(300); } return null; };
  const byUrl = (re) => page.frames().find(f => re.test(f.url())) || null;
  const city = () => byUrl(/BOHEMIA_CITY_WORLD/), fight = () => byUrl(/BOHEMIA_FIGHT\.html/), roster = () => byUrl(/ROSTER_SCREEN/), spoils = () => byUrl(/SPOILS_SCREEN/);
  /* the fight he is IN is the page in #fightFrame; the shell keeps a WARM fight page for the next fight (PLUMBER 8 11/22,
     __THE_FIGHT_IS_READ_WHILE_HE_READS_THE_CARD__, let go after 90 s) which fight() also finds: never read that one as a fight */
  const fightNow = async () => { try { const h = await page.$('#fightFrame'); return h ? await h.contentFrame() : null; } catch (e) { return null; } };
  const box = async (f) => { if (f === page.mainFrame()) return { x: 0, y: 0 }; const h = await f.frameElement(); return h ? h.boundingBox() : null; };
  const settle = async () => { const c = city(); if (!c) return null; const h = await c.$('#settleFrame'); if (!h) return null; const f = await h.contentFrame(); const b = await h.boundingBox(); return f && b ? { f, b } : null; };
  /* a real touch at the middle of the last visible element matching sel (and its text re) in frame f */
  /* the box is the browser's own (ElementHandle.boundingBox): a frame drawn scaled (the crew screen) or nested still lands true */
  let pick = 0;
  const where = async (f, sel, re) => { if (!f) return null; try { const id = 'p' + (++pick); const b = await f.evaluate(([sel, re, VIS, id]) => { const vis = eval(VIS);
      const e = [...document.querySelectorAll(sel)].filter(x => !re || new RegExp(re, 'i').test((x.textContent || '').trim().replace(/\s+/g, ' '))).filter(vis).pop();
      if (!e) return null; e.setAttribute('data-eyes-pick', id); return { t: (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), dis: !!e.disabled }; }, [sel, re || '', VIS, id]);
    if (!b) return null; const h = await f.$('[data-eyes-pick="' + id + '"]'); const bb = h && await h.boundingBox(); if (!bb) return null;
    return Object.assign(b, { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2, w: Math.round(bb.width), h: Math.round(bb.height) }); } catch (e) { return null; } };
  const findText = async (sel, re) => { for (const f of page.frames()) { const b = await where(f, sel, re); if (b) return Object.assign(b, { frame: f.url().split('/').pop().split('?')[0] }); } return null; };
  const tap = async (p) => { if (!p) return false; if (LAPTOP) await page.mouse.click(Math.round(p.x), Math.round(p.y)); else await page.touchscreen.tap(Math.round(p.x), Math.round(p.y)); return true; };
  const tapIn = async (f, sel, re) => tap(await where(f, sel, re));
  const glass = async () => { const out = { buttons: [], said: [] }; for (const f of page.frames()) { try {
      const g = await f.evaluate((VIS) => { const vis = eval(VIS);
        const b = [...document.querySelectorAll('button, [role=button], .btn, a, .act')].filter(vis).map(x => (x.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28)).filter(s => /\S/.test(s));
        const s = [...document.querySelectorAll('[data-says], .says, .line, .voice, #bpSay, .hbsay, .hb-say, #travelsay, .travelsay, #said, #qline')].filter(vis).map(x => x.textContent.trim().replace(/\s+/g, ' ').slice(0, 120)).filter(Boolean);
        return { b: b.slice(0, 18), s: s.slice(0, 5) }; }, VIS);
      out.buttons.push(...g.b); out.said.push(...g.s); } catch (e) {} } return out; };
  /* every word on the glass, every frame: rule 510's scan */
  const oneAct = async (at) => { const hits = []; for (const f of page.frames()) { try {
      const h = await f.evaluate(([VIS, RE]) => { const vis = eval(VIS), re = new RegExp(RE, 'i'), o = [];
        const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { const t = (n.textContent || '').replace(/\s+/g, ' ').trim(); if (!t || !re.test(t)) continue; const e = n.parentElement; if (!e || /^(SCRIPT|STYLE)$/.test(e.tagName) || !vis(e)) continue; o.push(t.slice(0, 160)); }
        return o.slice(0, 12); }, [VIS, ACTS_RE]);
      h.forEach(t => hits.push({ at, frame: f.url().split('/').pop().split('?')[0], text: t })); } catch (e) {} }
    hits.forEach(h => { if (!acts.some(a => a.text === h.text && a.frame === h.frame)) { acts.push(h); log('  ONE ACT? words on his glass at', at, '|', h.frame, '|', h.text); } }); return hits; };
  const meter = async () => page.evaluate(() => ({ t: Math.round(performance.now()), o: Math.round(performance.timeOrigin) }));
  const span = async (from) => { const F = await page.evaluate((t) => (window.__EYES_FR || []).filter(x => x[0] >= t), from.t);
    let L = []; for (const f of page.frames()) { try { L = L.concat(await f.evaluate((t) => (window.__EYES_LONG || []).filter(x => x[0] >= t), from.t + from.o)); } catch (e) {} }
    const ms = F.reduce((a, x) => a + x[1], 0) || 1; return { fps: +(F.length / (ms / 1000)).toFixed(1), worst: F.reduce((a, x) => Math.max(a, x[1]), 0), over50: F.filter(x => x[1] > 50).length,
      longest: L.reduce((a, x) => x[1] > a[0] ? [x[1], x[2]] : a, [0, '']) }; };
  /* the pictures twice: as THE IPHONE'S COUNT has them (every <img> element its own decoded size) and once per picture (by its
     source: a browser decodes one source once, however many elements show it), with the elements that share the most */
  const PICS = () => { const by = {}; let els = 0; const walk = (w) => { try { w.document.querySelectorAll('img').forEach(i => { if (!i.complete || !i.naturalWidth) return; els++; const s = i.currentSrc || i.src; const o = by[s] || (by[s] = { n: 0, mb: i.naturalWidth * i.naturalHeight * 4 / 1048576 }); o.n++; }); for (let k = 0; k < w.frames.length; k++) walk(w.frames[k]); } catch (e) {} };
    walk(window); const ks = Object.keys(by); const top = ks.map(s => ({ src: s.split('/').pop().slice(0, 50), n: by[s].n, mb: +by[s].mb.toFixed(1), counted: Math.round(by[s].n * by[s].mb) })).sort((a, b) => b.counted - a.counted).slice(0, 3);
    return { els, srcs: ks.length, once: Math.round(ks.reduce((a, s) => a + by[s].mb, 0)), top }; };
  const mem = async () => { try { const s = await page.evaluate(IPH.SAMPLE); const h = await cdp.send('Runtime.getHeapUsage').catch(() => null); const p = await page.evaluate(PICS).catch(() => null);
      return s ? { cv: Math.round(s.cv), im: Math.round(s.im), bm: Math.round(s.bm), all: Math.round(s.cv + s.im + s.bm), heap: h ? Math.round(h.usedSize / 1048576) : null, imOnce: p && p.once, imEls: p && p.els, imTop: p && p.top } : null; } catch (e) { return null; } };
  let n = 0;
  const shot = async (name) => { const p = path.join(out, String(++n).padStart(2, '0') + '_' + name.replace(/[^a-z0-9]+/gi, '_').slice(0, 50) + '.png'); try { await page.screenshot({ path: p }); } catch (e) {} return path.basename(p); };
  const save = () => fs.writeFileSync(path.join(out, 'walk.json'), JSON.stringify({ page: FILE, side: !!o.side, laptop: LAPTOP, stripped: !!o.stripped, cpu: CPU, world: o.world || null, steps, errs, trouble, acts }, null, 1));
  const note = (S) => { steps.push(S); if (S.frames && S.frames.worst > 1000) trouble.push({ kind: 'FREEZE', at: S.name, worst: S.frames.worst, longest: S.frames.longest });
    if (S.answered === false) trouble.push({ kind: 'NO ANSWER', at: S.name, secs: S.secs });
    if (S.mem) { const once = S.mem.cv + (S.mem.imOnce == null ? S.mem.im : S.mem.imOnce) + S.mem.bm;
      if (S.mem.cv > IPH.BUDGET_CANVAS_MB || once > IPH.BUDGET_ALL_MB) trouble.push({ kind: 'OVER THE IPHONE', at: S.name, mem: S.mem, once });
      else if (S.mem.all > IPH.BUDGET_ALL_MB) trouble.push({ kind: 'OVER BY THE COUNT ONLY (pictures counted per element)', at: S.name, all: S.mem.all, once, top: S.mem.imTop }); } save(); };
  const step = async (name, tapAt, answer, ms, extra) => {
    const t0 = await meter(), w0 = Date.now();
    if (tapAt) await tap(tapAt);
    const ok = answer ? await until(answer, ms || 30000) : true; await wait(1200);
    const m = await span(t0), g = await glass(), pic = await shot(name), mm = await mem(), more = extra ? await extra().catch(e => 'THREW ' + String(e).slice(0, 100)) : undefined;
    await oneAct(name);
    const S = { name, answered: !!ok, secs: +((Date.now() - w0) / 1000).toFixed(1), frames: m, mem: mm, said: g.said, buttons: g.buttons.slice(0, 16), pic, more };
    note(S); log('STEP', name, '| answered', S.answered, S.secs + ' s | fps', m.fps, 'worst', m.worst, 'over50', m.over50, 'longest', JSON.stringify(m.longest), '| mem', JSON.stringify(mm), '| said', JSON.stringify(g.said).slice(0, 240), '| more', JSON.stringify(more || null).slice(0, 600));
    return S; };
  /* the door, the way he walks it: the title, NEW GAME, the front's BEGIN, every GO; each timed */
  /* hook (EYES 7): { beforeGo: async (goButton) => {} } runs before every GO is tapped (the chair is read there, rule 518) */
  const door = async (hook) => {
    const t = Date.now(), times = {};
    await page.goto(BASE + FILE, { waitUntil: 'load', timeout: 300000 });
    if (o.page === 'alpha') { /* the alpha opens on VOTE after its GO (the 9/20 law); the run tab is the game */ }
    /* the demo opens on its title (NEW GAME); the alpha straight on the front (BEGIN): whichever the glass shows first */
    await until(async () => { const b = await findText('div,button,span', '^NEW GAME$'); if (b) { times.title = (Date.now() - t) / 1000; await shot('the title'); await oneAct('the title'); await tap(b); return true; }
      return !!(await findText('#fronttap', 'BEGIN')); }, 150000); await wait(2500);
    await until(async () => { const b = await findText('#fronttap', 'BEGIN'); if (b) { times.front = (Date.now() - t) / 1000; await shot('the front, his picks'); await oneAct('the front'); await tap(b); return true; } return false; }, 150000); await wait(4000);
    for (let i = 0; i < 20; i++) { let b = await findText('button,div', '^GO$'); if (!b) { if (i > 2) break; await wait(2500); continue; } await oneAct('a GO');
      if (hook && hook.beforeGo) { try { await hook.beforeGo(b); } catch (e) { log('  the GO hook threw', String(e).slice(0, 160)); } b = await findText('button,div', '^GO$'); if (!b) continue; }
      await tap(b); await wait(3000); }
    if (o.page === 'alpha') { await wait(3000); await shot('the alpha lands (VOTE)'); await oneAct('the alpha lands (VOTE)');
      const r = await where(page.mainFrame(), '.tab[data-p="run"]') || await findText('.tab', 'RUN|PLAY|GAME'); times.voteTab = r ? r.t : 'no RUN tab'; if (r) { await tap(r); await wait(3000); } }
    const inGame = await until(async () => { const c = city(); return c && await c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city' && !!LOOP.open); }, 150000);
    times.firstTown = (Date.now() - t) / 1000; log('the door: title', times.title, 's, front', times.front, 's, the first town', times.firstTown, 's', inGame ? '' : '(NEVER)');
    if (!inGame) trouble.push({ kind: 'NO ANSWER', at: 'the door: never reached the first town' }); save(); return { inGame: !!inGame, times }; };
  const finish = async () => { save(); try { await browser.close(); } catch (e) {} return { steps, errs, trouble, acts }; };
  return { laptop: LAPTOP, page, ctx, cdp, browser, log, wait, until, city, fight, fightNow, roster, spoils, settle, box, where, findText, tap, tapIn, glass, oneAct, span, meter, mem, shot, step, note, save, door, finish,
    steps, errs, trouble, acts, out };
}
/* EYES 7, 12/6 (rule 495(b): one place): A DOOR INTO A FIGHT, fired through the map's OWN code, run inside the city frame with
   [how, what] (EYES 2's every-door way, moved here so a new walk never forks it):
     band:<agenda>   a party on the map he chases (PARTY_CHASE, mapContact: partySizeOf)
     hunt:<event>    a road event that comes for him (huntSpawn: crazed_wanderer, bounty_squad, casino_security_bot)
     card:<event>    a road event he takes on from its card (roadContactFight: scavenger_shakedown, toll_crew, patrols_collide)
   A meet card that asks is answered ENGAGE by ENGAGE_ALWAYS (an init script), the demo driver's MEET_DONE(true). */
const FIRE_DOOR = ([how, what]) => {
  try {
    if (LOOP.open) return 'in a town';
    try { contactClear(); } catch (e) {}
    const P = (partiesAll() || []).filter(p => p && p.at);
    const off = P.filter(p => { try { return !loopTownAt(p.at.x | 0, p.at.y | 0, 2); } catch (e) { return true; } });
    if (how === 'band') { const p = off.filter(q => q.agenda === what)[0] || P.filter(q => q.agenda === what)[0]; if (!p) return 'no ' + what + ' on the map (' + P.map(q => q.agenda).join(',') + ')';
      city.x = p.at.x | 0; city.y = p.at.y | 0; PARTY_CHASE = p.id; const n = partySizeOf(p); mapContact(); return { party: p.id, faction: p.from && p.from.faction, sized: n }; }
    const spot = off[0]; if (spot) { city.x = spot.at.x | 0; city.y = spot.at.y | 0; }
    if (how === 'hunt') { HUNT = null; const ok = huntSpawn({ id: what, name: what.replace(/_/g, ' '), kind: 'forced' }); if (!HUNT) return 'no hunter made (' + ok + ')';
      const c = HUNT.count; HUNT.at = [city.x, city.y]; mapContact(); return { hunter: HUNT ? HUNT.id : 'caught', sized: c }; }
    if (how === 'card') { roadContactFight({ id: what, name: what.replace(/_/g, ' '), seq: 1 }); return { card: what }; }
    return 'unknown door';
  } catch (e) { return 'THREW ' + String(e).slice(0, 120); } };
const ENGAGE_ALWAYS = "setInterval(function(){ try { if (window.MEET && MEET.up && window.MEET_DONE) { window.__EYES_ENGAGED = (window.__EYES_ENGAGED|0) + 1; MEET_DONE(true); } } catch (e) {} }, 250);";
module.exports = { open, ACTS_RE, VIS, METER, FIRE_DOOR, ENGAGE_ALWAYS };
