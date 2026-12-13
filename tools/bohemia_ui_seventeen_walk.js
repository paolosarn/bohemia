#!/usr/bin/env node
/* ============================================================================
   UI SEVENTEEN: THE WALK (12/13/26; VAMILY rules 607, 597(f), 565, 238, 609; screen law 16).
   Paolo 12/12: 'organize things, clean things up, make the aesthetic of many things very similar... full VHS UI on my phone...
   smaller buttons... old text from past UI updates'. Paolo 12/13: 'so many things that need to be connected a lot better... these
   inconsistencies is really breaking my heart.'
   One fresh game through the door on the stranger's kit (tools/bohemia_eyes_stranger_kit.js, never forked), then the screens UI
   SIXTEEN left: THE TITLE (CONTINUE pressed before the valley is in), EVERY PAGE OF THE PHONE (each app's own page), THE SETTINGS,
   THE CAMP (its sheets: the fire, the tent, the cart, the retinue), at his iPhone UPRIGHT (390 x 844, the island's safe area) and
   ON ITS SIDE (844 x 390). At every stop a picture and THE LOOK, read in every frame:
     FONTS   every word's face (the one set: THE STANDARD's three, the camera's OSD, the logo's)
     KEYS    every key's drawn height (THE KEY: 32 at NORMAL; 26 small) and its press (the drawing and its ring, 44)
     WORDS   every word on the glass (the old-words sweep reads them)
     PHONE   the phone's rectangle (one place, never moves) and whether a screen's own panel stands where the phone should be
   node tools/bohemia_ui_seventeen_walk.js <outdir>   UW_SIDES=up,side  UW_PARTS=title,phone,settings,camp  UW_DPR=2
   Writes look.json and the pictures. tools only; gates/ui_seventeen_gate.js reads its LOOK.
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const SIDES = { up: { w: 390, h: 844, inset: { top: 59, bottom: 34, left: 0, right: 0 } }, side: { w: 844, h: 390, inset: { top: 0, bottom: 21, left: 59, right: 59 } } };

/* THE LOOK, inside one frame: every visible word's face and size, every key's drawn box and its press (the ::after ring) */
const LOOK = (o) => {
  const W = innerWidth, H = innerHeight, out = { fonts: {}, keys: [], words: [] };
  const vis = (x) => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.right > 0 && r.top < H && r.left < W && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
  const op = (e) => { let a = 1; for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const s = getComputedStyle(x); a *= +s.opacity; if (s.visibility === 'hidden' || s.display === 'none') return 0; } return a; };
  const nm = (e) => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''));
  const inScope = (e) => !o.scope || !!e.closest(o.scope);
  const tw = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) {
    const t = (n.textContent || '').trim(); if (!t || t.length < 2) continue; const e = n.parentElement; if (!e || /^(SCRIPT|STYLE|NOSCRIPT|TITLE|OPTION)$/.test(e.tagName)) continue;
    if (!inScope(e) || !vis(e) || op(e) < 0.2 || e.closest('[aria-hidden=true]')) continue;
    const st = getComputedStyle(e), fam = st.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    out.fonts[fam] = (out.fonts[fam] || 0) + 1;
    const r = e.getBoundingClientRect();
    out.words.push({ t: t.replace(/\s+/g, ' ').slice(0, 60), el: nm(e), font: fam, px: parseFloat(st.fontSize), at: [r.left, r.top].map(Math.round) });
  }
  const keys = [...document.querySelectorAll('button, [role=button], .act, .setbtn, .u-btn, .u-go, .u-quiet, .vb')].filter(vis).filter(k => inScope(k) && op(k) > 0.2);
  for (const k of keys) { const r = k.getBoundingClientRect(), a = getComputedStyle(k, '::after'); let pr = null;
    if (a && a.content && a.content !== 'none' && a.position === 'absolute') { const it = parseFloat(a.top) || 0, il = parseFloat(a.left) || 0; pr = [Math.round(r.width - 2 * il), Math.round(r.height - 2 * it)]; }
    out.keys.push({ t: (k.textContent || k.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30), el: nm(k), w: Math.round(r.width), h: Math.round(r.height), press: pr }); }
  return out;
};

async function walk(o) {
  const OUT = o.out; fs.mkdirSync(OUT, { recursive: true });
  const sides = o.sides || ['up', 'side'], PART = o.parts || 'title,phone,settings,camp', HAS = (p) => PART.split(',').indexOf(p) >= 0;
  const k = await K.open({ out: OUT, page: 'demo', cpu: 1, world: o.world || 'K7QM9X', dpr: o.dpr || 1, vp: { width: 390, height: 844 } });
  const { page, log, wait, until, city, settle, where, findText, tap } = k;
  const res = { stops: [], made: new Date().toISOString() };
  const setSide = async (sd) => { const S = SIDES[sd]; await page.setViewportSize({ width: S.w, height: S.h });
    try { await k.cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: S.inset }); } catch (e) {} await wait(1800); };
  const look = async (name, sd, scope) => {
    const all = {};
    for (const f of page.frames()) { const fn = f.url().split('/').pop().split('?')[0] || 'top'; try {
      if (f !== page.mainFrame()) { const h = await f.frameElement(); const bb = h && await h.boundingBox(); if (!bb || bb.width < 4 || bb.height < 4) continue; }
      const r = await f.evaluate(LOOK, { scope: f === page.mainFrame() ? scope || null : null }); if (r.words.length || r.keys.length) all[fn] = r; } catch (e) {} }
    const phone = await page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return null; const r = p.getBoundingClientRect(), s = getComputedStyle(p); if (r.width < 4 || s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.1) return null; return [r.left, r.top, r.right, r.bottom].map(Math.round); }).catch(() => null);
    const pic = await k.shot(sd + '_' + name);
    const st = { name, side: sd, pic, phone, look: all }; res.stops.push(st); fs.writeFileSync(path.join(OUT, 'look.json'), JSON.stringify(res, null, 1));
    const fonts = {}; Object.keys(all).forEach(f => Object.keys(all[f].fonts).forEach(x => fonts[x] = (fonts[x] || 0) + all[f].fonts[x]));
    log('LOOK', sd, name, 'phone', JSON.stringify(phone), 'fonts', JSON.stringify(fonts));
    return st; };
  try {
    if (HAS('title')) {
      /* THE TITLE (SWEEP ONE #11): CONTINUE pressed while the valley is still loading, on its side */
      await page.goto('https://paolosarn.github.io/bohemia/slices/BOHEMIA_DEMO.html', { waitUntil: 'load', timeout: 300000 });
      await until(async () => !!(await findText('div,button,span', '^NEW GAME$')), 150000); await wait(1500);
      for (const sd of sides) { await setSide(sd);
        await look('the title', sd);
        /* his case: a saved game, CONTINUE pressed before the valley is in (the title's own act, the load held not-ready for the picture) */
        await page.evaluate(() => { const T = window.BOH_TITLE; T.__wasReady = window.__LOAD_READY; window.__LOAD_READY = false; T.save = { day: 34, min: 99 };
          if (T.ui) T.ui.paint(T.save); T.act('cont'); });
        await wait(700); await look('the title · CONTINUE while loading', sd);
        await page.evaluate(() => { const T = window.BOH_TITLE; T.pending = null; T.save = null; window.__LOAD_READY = T.__wasReady; if (T.ui) T.ui.paint(null); });
      }
      await setSide('up');
    }
    const d = await k.door({ beforeGo: null }); if (!d.inGame) throw new Error('the door never reached the first town'); await wait(4000);
    for (const sd of sides) { await setSide(sd);
      await look('the town at rest', sd);
      if (HAS('phone')) {
        const apps = await page.evaluate(() => [...document.querySelectorAll('#bohphone .app[data-app]')].filter(a => { const r = a.getBoundingClientRect(); return r.width > 4 && r.height > 4; }).map(a => a.getAttribute('data-app'))).catch(() => []);
        res.apps = res.apps || {}; res.apps[sd] = apps; log('THE PHONE\'S APPS', sd, apps.join(','));
        for (const a of ['feed', 'relations', 'track', 'main', 'home']) {
          const okd = await page.evaluate((a) => { try { return BohemiaPhone.open(a); } catch (e) { return String(e); } }, a); await wait(1300);
          await look('the phone · ' + a, sd, '#bohphone');
          await page.evaluate(() => { try { const b = document.querySelector('#bohphone .page.on .ph'); if (b) b.click(); } catch (e) {} }); await wait(900);
        }
      }
      if (HAS('settings')) { try { const g = await where(page.mainFrame(), '#bohphone .app[data-app=settings]'); if (g) { await tap(g); await wait(1500); await look('the settings', sd); }
          const x = await findText('#setclose,div,button', '^BACK TO THE GAME$|^BACK$'); if (x) { await tap(x); await wait(1200); } } catch (e) { log('  settings threw', String(e).slice(0, 120)); } }
    }
    if (HAS('camp')) {
      await setSide('up');
      const D = require('./bohemia_drive_the_demo.js');
      const inTown = async () => city().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false);
      for (let i = 0; i < 4 && await inTown(); i++) { const lv = await where(page.mainFrame(), '#bohphone .bpctx .lv'); if (lv) await tap(lv); else await page.evaluate(() => { try { BohemiaPhone.press('leave'); } catch (e) {} }); await until(async () => !(await inTown()), 15000); await wait(2500); }
      await city().evaluate(D.offTheTown).catch(() => null); await wait(1500);
      await page.evaluate(() => { try { return BohemiaPhone.press('heal'); } catch (e) { return false; } });
      await until(async () => { const s = await settle(); if (!s) return false; return s.f.evaluate(() => { try { return !!window.BohemiaCampLook && (BohemiaSettlement.order() || []).some(k => /^(fire|tent|cart|supplies|f_)/.test(typeof k === 'string' ? k : (k && (k.key || k.k || k.id)) || '')); } catch (e) { return false; } }).catch(() => false); }, 40000);
      await wait(6000);
      log('THE CAMP\'S PIECES', JSON.stringify(await (async () => { const s = await settle(); return s ? s.f.evaluate(() => { try { return BohemiaSettlement.order(); } catch (e) { return String(e); } }).catch(() => null) : null; })()));
      for (const sd of sides) { await setSide(sd); await look('the camp', sd);
        for (const key of ['fire', 'tent', 'cart', 'retinue']) { try {
          const s = await settle(); if (!s) break;
          const q = await s.f.evaluate((key) => { try { const B = window.BohemiaSettlement; const ks = (B.order() || []).map(x => typeof x === 'string' ? x : (x && (x.key || x.k || x.id))); const k2 = ks.filter(x => (window.BohemiaCampLook ? BohemiaCampLook.sheetKey(x) : x) === key)[0]; return k2 ? B.where(k2) : null; } catch (e) { return null; } }, key).catch(() => null);
          if (!q) { log('  no', key, 'in this camp'); continue; }
          await tap({ x: s.b.x + q.x, y: s.b.y + q.y }); await wait(1800);
          await look('the camp · ' + key, sd);
          if (process.env.UW_PROBE) log('PROBE', key, sd, JSON.stringify(await s.f.evaluate(() => { const R = (q) => { const e = typeof q === 'string' ? document.querySelector(q) : q; if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).concat([e.id || e.className]); };
            const big = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 150 && r.height > 40 && cs.position !== 'static' && cs.visibility !== 'hidden' && cs.display !== 'none'; }).slice(0, 14).map(R);
            return { sheet: R('#sheet'), sbody: R('#sbody'), scene: R('#scene'), who: R('#sheet .who'), sheetB: getComputedStyle(document.documentElement).getPropertyValue('--sheet-b'), gapB: getComputedStyle(document.documentElement).getPropertyValue('--boh-phone-gap-b'), H: innerHeight, big }; }).catch(e => String(e))));
          await s.f.evaluate(() => { try { document.getElementById('close').click(); } catch (e) {} }).catch(() => {}); await wait(1000);
        } catch (e) { log('  camp sheet threw', key, String(e).slice(0, 120)); } } }
    }
  } catch (e) { log('THE WALK STOPPED:', String(e).slice(0, 300)); res.stopped = String(e).slice(0, 300); }
  fs.writeFileSync(path.join(OUT, 'look.json'), JSON.stringify(res, null, 1));
  const r = await k.finish(); res.errs = r.errs.length; log('DONE | page errors', r.errs.length);
  return res;
}
module.exports = { walk, LOOK, SIDES };
if (require.main === module) {
  const L = (s) => s ? s.split(',') : undefined;
  walk({ out: process.argv[2] || '/tmp/ui17_walk', sides: L(process.env.UW_SIDES), parts: process.env.UW_PARTS, dpr: +(process.env.UW_DPR || 1) }).then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
}
