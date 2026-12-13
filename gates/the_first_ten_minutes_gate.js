/* THE FIRST TEN MINUTES (SWEEP FIVE 12/13/26, ask row 1138; the second votes 9/23: nothing forced, nothing in the first second, the
   first sixty seconds are a game; screen law 15; records/BOHEMIA_SWEEP_FIVE_THE_FIRST_TEN_MINUTES_12_13_26.md).
   Paolo 12/13: 'I need you to do a full sweep of all this AI slop that is annoying me and pissing me off.' MEASURED before, on the demo
   played as a stranger with real taps: BEGIN said WAIT 39, 47 and 62 s after NEW GAME (the far painting of the valley, which a new game
   does not show); the WAIT / BEGIN box sat on the load's line and bar upright (and on the HINTS keys on a shorter glass); after CONTINUE
   his men stood on the map without their helmets and vests until something moved. One leg per thing a machine can see:
     B1 a stranger presses NEW GAME the moment it is up: BEGIN lights inside 15 s (the old way 39 to 62 s; this build about 2.5 s)
     B0 PLANTED: with window.__PAINTING_BEFORE_BEGIN the final look waits on the painting again (the leg can fail)
     N1 nothing on the setup screen sits under the WAIT / BEGIN box: upright 390 x 844, a short glass 390 x 664, on its side 844 x 390
     N2 every origin's name is whole on its plate at the size the door fitted it to (THE CREW THAT IS LEFT, three lines)
     T1 BEGIN, the barber's GO, and the first town's LEAVE is on the phone inside 15 s of GO
     P1 the tape: with the painting missing on a start that skipped the wait, the map draws its tape over the whole glass, and draws the
        ground again the moment the painting is back (screen law 15: nothing half-drawn while it loads)
     S1 the save round trip: on the map, the tab closed, a new tab, CONTINUE: the day and the hour, the batteries, every man and every
        piece he wears, the followers, the supplies, the bag, the main quest, the bosses' ledger, the fog and his spot are all the same
     A1 after CONTINUE, at rest: each man's last picture on the map wears his helmet and vest (BohemiaWear.on watched from the start);
        SWEEP5_PLANT_WEAR=1 runs it with window.__WEAR_NO_RETRY (the old way) and A1 must go red
     X  nothing threw
   NOT A LEG, ON PURPOSE: 'NEW GAME never moves'. Each camera feed places the menu's words in its own quiet place by his rule 357 and the
   menu is frozen by rule 358(b) until his word; the record says so.
   node gates/the_first_ten_minutes_gate.js */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const S = require(path.join(ROOT, 'tools/bohemia_serve_the_site.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const cityOf = (p) => p.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url())) || null;
async function until(fn, ms, step) { const end = Date.now() + ms; while (Date.now() < end) { const v = await fn().catch(() => null); if (v) return v; await sleep(step || 250); } return null; }
async function tap(p, xy) { await p.touchscreen.tap(xy[0], xy[1]); }
const titleKey = (k) => (k2) => { const b = document.querySelector('#title .bm-start [data-k=' + k2 + ']'); if (!b || b.disabled) return null;
  const r = b.getBoundingClientRect(); return r.width > 4 && getComputedStyle(b.parentElement).visibility !== 'hidden' ? [r.x + r.width / 2, r.y + r.height / 2] : null; };
const UNDER = () => { const ft = document.getElementById('fronttap').getBoundingClientRect();
  return [...document.querySelectorAll('#newco h4, #newco button, #newco input, #loadgl, #loadrow, #cbxorgfacts')]
    .filter(x => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden' && getComputedStyle(x).display !== 'none')
    .filter(x => { const r = x.getBoundingClientRect(); return r.height > 0 && r.bottom > ft.top + 1 && r.top < ft.bottom - 1 && r.right > ft.left && r.left < ft.right; })
    .map(x => (x.id || (x.innerText || '').slice(0, 16).replace(/\n/g, ' '))); };
const SNAP = () => { const o = {}; const t = (k, f) => { try { o[k] = f(); } catch (e) { o[k] = 'ERR ' + e.message; } };
  t('clock', () => document.getElementById('hclock').textContent); t('batt', () => JSON.stringify(purseGet().entries.map(e => e.amount + ':' + e.ref)));
  t('crew', () => crewMen().map(m => [m.name, m.level, m.xp, JSON.stringify(m.gear || null)].join('|')));
  t('fog', () => { const a = []; for (let i = 0; i < FOG.seen.length; i++) if (FOG.seen[i]) a.push(i); return a; });   /* compared as 'nothing seen is forgotten' */
  ['bohemia.bag.v1', 'bohemia.main.v1', 'bohemia.supplies.v1', 'bohemia.renown.v1', 'bohemia.bosses.v1'].forEach(k => t(k, () => localStorage.getItem(k)));
  t('spot', () => { const s = (window.top.CITYSAVE || CITYSAVE).load().data; return [s.hx, s.hy, s.cx, s.cy, s.day, s.min].join(','); });
  return o; };
/* every man's LAST draw on the map, dressed or not (BohemiaWear.on wrapped the moment the engine sets it, in every frame) */
const WEAR_HOOK = "(function(){ var v; try { Object.defineProperty(window, 'BohemiaWear', { configurable: true, get: function(){ return v; }, set: function(x){ v = x;"
  + " if (x && x.on && !x.__g) { var o = x.on; x.on = function(ctx, c, ox, oy, s, f, wear, opt){ var r = o.apply(this, arguments);"
  + " try { if (opt && /^map:/.test(opt.who)) (window.__WEAR_LAST = window.__WEAR_LAST || {})[opt.who] = !!r; } catch (e) {} return r; }; x.__g = 1; } } }); } catch (e) {} })();";
async function phone(browser, w, h, arm) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true });
  if (arm) await ctx.addInitScript({ content: arm });
  return ctx;
}
async function toSetup(p) {
  const at = await until(() => p.evaluate(titleKey(), 'new'), 30000); if (!at) return null;
  await tap(p, at); const t0 = Date.now();
  const lit = await until(() => p.evaluate(() => /BEGIN/.test((document.getElementById('fronttap') || {}).innerText || '')), 120000, 200);
  return { t0, ms: lit ? Date.now() - t0 : null };
}
(async () => {
  const errs = [];
  const srv = await S.serve(0);
  const browser = await chromium.launch();
  const url = S.url(srv, 'BOHEMIA_DEMO.html');
  try {
    /* ---- B0 PLANTED ---- */
    { const ctx = await phone(browser, 390, 844, 'window.__PAINTING_BEFORE_BEGIN = true;'); const p = await ctx.newPage(); await p.goto(url);
      const fr = await until(async () => { const f = cityOf(p); return f && await f.evaluate(() => typeof mapFinalLook === 'function' && typeof VBC !== 'undefined').catch(() => false) ? f : null; }, 30000);
      const r = fr ? await fr.evaluate(() => ({ look: mapFinalLook(), why: FINAL_LOOK.why, day: !!VBC.day })) : null;
      if (r && r.day) console.log('  n/a  B0 PLANTED: the painting was already in when asked (a fast box); not provable here');
      else ok('B0 PLANTED: with __PAINTING_BEFORE_BEGIN the final look waits on the painting', !!r && !r.look && /painting/.test(r.why), r && r.why);
      await ctx.close(); }
    /* ---- B1, N1 (upright), N2, T1, P1, S1, A1 on one upright phone ---- */
    const ctx = await phone(browser, 390, 844, WEAR_HOOK + (process.env.SWEEP5_PLANT_WEAR ? 'window.__WEAR_NO_RETRY = true;' : '')); let p = await ctx.newPage(); p.on('pageerror', e => errs.push('U: ' + String(e.message).slice(0, 160)));
    await p.goto(url);
    const st = await toSetup(p);
    ok('B1 a stranger: NEW GAME to BEGIN lit inside 15 s', !!st && st.ms !== null && st.ms <= 15000, st && st.ms + ' ms');
    const u1 = await p.evaluate(UNDER);
    ok('N1 upright 390 x 844: nothing under the BEGIN box', u1.length === 0, u1.join(', ') || 'clear');
    const clip = await p.evaluate(() => [...document.querySelectorAll('#newco .strip .org')].filter(o => { const b = o.querySelector('b'); const r = b.getBoundingClientRect(), q = o.getBoundingClientRect(); return r.bottom > q.bottom + 0.5 || b.scrollHeight > b.clientHeight + 1; }).map(o => o.innerText.replace(/\n/g, ' ')));
    ok('N2 every origin\'s name whole on its plate (fitted step ' + await p.evaluate(() => (window.BohemiaCrashbox && BohemiaCrashbox.fit) ? BohemiaCrashbox.fit().step : '?') + ')', clip.length === 0, clip.join(', ') || 'all whole');
    const bxy = await p.evaluate(() => { const r = document.getElementById('fronttap').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await tap(p, bxy);
    const go = await until(() => p.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w || w.dataset.armed !== '1') return null; const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width > 4 ? [r.x + r.width / 2, r.y + r.height / 2] : null; }), 30000);
    let tGo = Date.now(); if (go) await tap(p, go);
    const leave = await until(() => p.evaluate(() => { const L = [...document.querySelectorAll('#bohphone .lv, .lv')].filter(b => b.getClientRects().length && b.getBoundingClientRect().width > 10); if (!L.length) return null; const r = L[0].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }), 30000, 200);
    const townMs = leave ? Date.now() - tGo : null;
    ok('T1 GO to the first town, LEAVE on the phone, inside 15 s', !!go && townMs !== null && townMs <= 15000, townMs + ' ms');
    if (leave) { await sleep(1500); await tap(p, leave); }
    let fr = await until(async () => { const f = cityOf(p); return f && await f.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !(LOOP && LOOP.open)).catch(() => false) ? f : null; }, 20000);
    /* P1: the tape, planted on the live map (the painting taken away and given back) */
    if (fr) { const r = await fr.evaluate(async () => { const keep = { day: VBC.day, light: FINAL_LOOK.light }; FINAL_LOOK.light = (FINAL_LOOK.light | 0) || 1; VBC.day = null;
        try { render(); } catch (e) {} const n1 = MAP_DREW.fogPending | 0;   /* MAP_DREW is this frame's own count */
        VBC.day = keep.day; FINAL_LOOK.light = keep.light; const pend = fogPaintingPending(); let n2 = -1; if (keep.day) { try { render(); } catch (e) {} n2 = MAP_DREW.fogPending | 0; }
        return { n1, n2, pend, back: !!keep.day }; });
      ok('P1 the painting missing: the map draws its tape over the glass', r.n1 >= 1, 'tape draws this frame ' + r.n1);
      ok('P1 the painting back: no tape over the ground', !r.back || (r.pend === false && r.n2 === 0), 'painting ' + (r.back ? 'in, tape draws ' + r.n2 : 'still coming') + ', pending ' + r.pend); }
    else ok('P1 the map after LEAVE', false, 'no map');
    /* S1: the save round trip */
    await sleep(3000);
    fr = cityOf(p); const before = fr ? await fr.evaluate(SNAP) : null;
    await p.close(); p = await ctx.newPage(); p.on('pageerror', e => errs.push('C: ' + String(e.message).slice(0, 160)));
    await p.goto(url);
    const cont = await until(() => p.evaluate(titleKey(), 'continue'), 30000);
    if (cont) await tap(p, cont);
    const inMs = await until(() => p.evaluate(() => { const t = document.getElementById('title'); return !t || t.classList.contains('gone'); }), 150000, 500);
    await sleep(8000);
    fr = cityOf(p); const after = fr ? await fr.evaluate(SNAP) : null;
    /* the fog: every cell he had seen is still seen (the map's reveal around his spot may add more on the way back in) */
    const lostFog = before && after && Array.isArray(before.fog) && Array.isArray(after.fog) ? before.fog.filter(i => after.fog.indexOf(i) < 0).length : -1;
    const diff = before && after ? Object.keys(before).filter(k => k !== 'fog' && JSON.stringify(before[k]) !== JSON.stringify(after[k])) : ['no snapshot'];
    if (lostFog !== 0) diff.push('fog');
    if (before && Array.isArray(before.fog)) { before.fog = before.fog.length + ' cells seen'; } if (after && Array.isArray(after.fog)) { after.fog = after.fog.length + ' cells seen, ' + lostFog + ' forgotten'; }
    ok('S1 CONTINUE brings back every field (' + (before ? Object.keys(before).length : 0) + ')', !!cont && !!inMs && diff.length === 0, diff.map(k => k + ': ' + String(before && before[k]).slice(0, 160) + ' => ' + String(after && after[k]).slice(0, 160)).join(' || ') || (before && before.clock + ', ' + before.crew.length + ' men'));
    const wear = fr ? await fr.evaluate(() => ({ last: window.__WEAR_LAST || {}, gaveUp: MAP_WEAR_AGAIN.gaveUp })) : null;
    const men = wear ? Object.keys(wear.last) : [], bare = men.filter(k => !wear.last[k]);
    ok('A1 after CONTINUE at rest: every man\'s last picture on the map wears his pieces (' + men.length + ' men)' + (process.env.SWEEP5_PLANT_WEAR ? ' [PLANTED: __WEAR_NO_RETRY, this should fail]' : ''),
      men.length >= 2 && bare.length === 0 && wear.gaveUp === 0, bare.length ? 'bare: ' + bare.join(', ') : men.join(', '));
    await ctx.close();
    /* N1 on the other glasses */
    for (const [w, h] of [[390, 664], [844, 390]]) {
      const c2 = await phone(browser, w, h); const q = await c2.newPage(); q.on('pageerror', e => errs.push(w + 'x' + h + ': ' + String(e.message).slice(0, 160)));
      await q.goto(url); const at = await until(() => q.evaluate(titleKey(), 'new'), 30000); if (at) await tap(q, at); await sleep(2500);
      const u = await q.evaluate(UNDER).catch(() => ['no door']);
      ok('N1 ' + w + ' x ' + h + ': nothing under the WAIT / BEGIN box', !!at && u.length === 0, u.join(', ') || 'clear');
      await c2.close();
    }
  } catch (e) { ok('the walk ran', false, String(e && e.stack || e).slice(0, 300)); }
  ok('X nothing threw', errs.length === 0, errs.slice(0, 3).join(' | ') || 'none');
  await browser.close(); srv.close();
  console.log('\nTHE FIRST TEN MINUTES: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
