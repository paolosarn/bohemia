#!/usr/bin/env node
/* ============================================================================
   UI SIXTEEN: THE SWEEP, HIS GAME SEEN THE WAY HE HOLDS IT (12/12/26; VAMILY rule 607).
   'You can literally just screenshot anything and see something that's going wrong... The clock at the top right corner is out
   of space... I'm tired of these fat-ass buttons... in our settings we have a change UI thing for a reason' (Paolo 12/12).
   One fresh game through the door on the stranger's kit (tools/bohemia_eyes_stranger_kit.js, never forked), then every screen he can
   reach, at his iPhone UPRIGHT (390 x 844) and ON ITS SIDE (844 x 390), WITH THE NOTCH'S SAFE AREA (Chromium's own override:
   upright 59 top and 34 foot, the island's; on its side 59 each side and 21 foot), at every step of the settings' UI SIZE
   (SMALL, NORMAL, LARGE, LARGEST). At every stop THE FIT, read inside every frame:
     CUT     a word cut off by its own box (its line runs past a box that hides what spills), or off the glass
     NOTCH   a word or a key inside the notch's safe area
     OVER    two words or keys drawn on top of each other (both on top where they stand, their boxes crossing)
     PHONE   a word or key of a screen under the docked phone (rule 542)
     FAT     a key drawn taller than THE KEY (32 px at NORMAL, times the screen's UI size): the hit area may be bigger, the drawing not
   node tools/bohemia_ui_sixteen_sweep.js <outdir>
     SW_SIZES=0,1,2,3 (default all) | SW_SIDES=up,side (default both) | SW_PARTS=bar,town,shops,crew,settings,map,phone,camp
     SW_SHOTS=1 (pictures at every stop; default only NORMAL) | SW_DPR=2 | SW_NOINSET=1 (no notch)
   Writes fit.json (every stop's findings) and the pictures. tools only; gates/ui_sixteen_sweep_gate.js runs it.
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');

const KEY_PX = 32;   /* THE KEY: the drawn height of a key at NORMAL on a phone (THE STANDARD's --u-key) */
const SIZES = ['SMALL', 'NORMAL', 'LARGE', 'LARGEST'];
const ZOOM = [1, 1, 1.15, 1.3];   /* bohemia_ui_no_scroll.js SIZES: what a size may grow a screen by */
const SIDES = { up: { w: 390, h: 844, inset: { top: 59, bottom: 34, left: 0, right: 0 } }, side: { w: 844, h: 390, inset: { top: 0, bottom: 21, left: 59, right: 59 } } };

/* THE FIT, inside one frame. o = { off: [x, y, k] this frame on the glass, safe: insets (top frame only counts them), key: max key px,
   glass: [W, H] } */
const FIT = (o) => {
  const out = { cut: [], over: [], fat: [], off: [], words: 0, keys: 0 };
  const W = innerWidth, H = innerHeight;
  const vis = (x) => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.right > 0 && r.top < H && r.left < W && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
  const op = (e) => { let a = 1; for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const s = getComputedStyle(x); a *= +s.opacity; if (s.visibility === 'hidden' || s.display === 'none') return 0; } return a; };
  const nm = (e) => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''));
  const said = (e) => (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30);
  const top = (e, x, y) => { const t = document.elementFromPoint(x, y); return !!t && (t === e || e.contains(t) || t.contains(e)); };
  /* the words: each text run's own drawn box (a Range), the box that holds it */
  const runs = []; const tw = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) {
    const t = (n.textContent || '').trim(); if (!t || t.length < 2) continue; const e = n.parentElement; if (!e || /^(SCRIPT|STYLE|NOSCRIPT|TITLE|OPTION)$/.test(e.tagName)) continue;
    if (!vis(e) || op(e) < 0.2) continue; if (e.closest('[aria-hidden=true]')) continue;
    const rg = document.createRange(); rg.selectNodeContents(n); const rs = [...rg.getClientRects()].filter(r => r.width > 1 && r.height > 1); if (!rs.length) continue;
    const r = rs.reduce((a, b) => ({ left: Math.min(a.left, b.left), top: Math.min(a.top, b.top), right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) }), { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 });
    runs.push({ e, t: t.replace(/\s+/g, ' ').slice(0, 40), r, rs });
  }
  out.words = runs.length;
  for (const w of runs) {
    /* a word in a list that moves (overflow auto or scroll: the hall's men, rule 558) and moved out of its box is not cut and not off
       the glass: it is below, a finger away. Only a box that HIDES what spills (hidden, clip) cuts a word */
    let away = false;
    for (let a = w.e.parentElement; a && a !== document.body && a.nodeType === 1; a = a.parentElement) { const s = getComputedStyle(a);
      if (/(auto|scroll)/.test(s.overflowY + ' ' + s.overflowX) && (a.scrollHeight > a.clientHeight + 1 || a.scrollWidth > a.clientWidth + 1)) { const b = a.getBoundingClientRect(), zk = a.offsetWidth > 0 ? b.width / a.offsetWidth : 1;
        if (w.r.bottom > b.top + (a.clientTop + a.clientHeight) * zk + 1 || w.r.top < b.top - 1 || w.r.right > b.left + a.clientWidth * zk + 1 || w.r.left < b.left - 1) away = true; break; } }
    if (away) continue;
    /* CUT: a box between the word and the page that hides what spills, and the word's line past it */
    let cut = null;
    for (let a = w.e; a && a !== document.body && a.nodeType === 1; a = a.parentElement) {
      const s = getComputedStyle(a); const hid = /(hidden|clip)/.test(s.overflowX + ' ' + s.overflowY); if (!hid) continue;
      /* a box drawn larger by CSS zoom (the UI SIZE) keeps its client sizes in its own pixels: read them on the glass */
      const b = a.getBoundingClientRect(), zk = a.offsetWidth > 0 ? b.width / a.offsetWidth : 1;
      const bl = b.left + a.clientLeft * zk, bt = b.top + a.clientTop * zk, br = bl + a.clientWidth * zk, bb = bt + a.clientHeight * zk;
      const hx = /(hidden|clip)/.test(s.overflowX), hy = /(hidden|clip)/.test(s.overflowY);
      const spillX = hx && (w.r.right > br + 1.5 || w.r.left < bl - 1.5), spillY = hy && (w.r.bottom > bb + 2 || w.r.top < bt - 2);
      if (spillX || spillY) { cut = { by: nm(a), how: spillX ? 'side' : 'foot' }; break; }
    }
    const st = getComputedStyle(w.e); if (!cut && st.textOverflow === 'ellipsis' && w.e.scrollWidth > w.e.clientWidth + 1) cut = { by: nm(w.e), how: 'ellipsis' };
    if (!cut && w.e.style && /-webkit-box/.test(st.display) && w.e.scrollHeight > w.e.clientHeight + 2) cut = { by: nm(w.e), how: 'clamp' };
    if (cut) out.cut.push({ t: w.t, el: nm(w.e), by: cut.by, how: cut.how });
    /* OFF the glass, and (the top frame) inside the notch */
    const g = { l: o.off[0] + w.r.left * o.off[2], t: o.off[1] + w.r.top * o.off[2], r: o.off[0] + w.r.right * o.off[2], b: o.off[1] + w.r.bottom * o.off[2] };
    if (g.l < -1 || g.t < -1 || g.r > o.glass[0] + 1 || g.b > o.glass[1] + 1) out.off.push({ t: w.t, el: nm(w.e), why: 'off the glass', at: [g.l, g.t, g.r, g.b].map(Math.round) });
    else if (o.safe && ((o.safe.top && g.t < o.safe.top - 1) || (o.safe.left && g.l < o.safe.left - 1) || (o.safe.right && g.r > o.glass[0] - o.safe.right + 1) || (o.safe.bottom && g.b > o.glass[1] - o.safe.bottom + 1)))
      out.off.push({ t: w.t, el: nm(w.e), why: 'in the notch', at: [g.l, g.t, g.r, g.b].map(Math.round) });
  }
  /* OVER: two words on top where they stand, their lines crossing (each its own element, neither holding the other) */
  const onTop = runs.filter(w => { const cx = (w.r.left + w.r.right) / 2, cy = (w.r.top + w.r.bottom) / 2; return top(w.e, Math.max(0, Math.min(W - 1, cx)), Math.max(0, Math.min(H - 1, cy))); });
  for (let i = 0; i < onTop.length; i++) for (let j = i + 1; j < onTop.length; j++) {
    const a = onTop[i], b = onTop[j]; if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e)) continue;
    let hit = 0; for (const p of a.rs) for (const q of b.rs) { const ix = Math.min(p.right, q.right) - Math.max(p.left, q.left), iy = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top); if (ix > 2 && iy > 2) hit = Math.max(hit, ix * iy); }
    if (hit > 6) out.over.push({ a: a.t, b: b.t, ea: nm(a.e), eb: nm(b.e), px: Math.round(hit) });
  }
  /* FAT: every key, its drawn box; a key is short words on a press (a row with a face or a picture is a row, never a key) */
  const keys = [...document.querySelectorAll('button, [role=button], [role=radio], .act, .setbtn, .u-btn, .u-go, .u-quiet')].filter(vis)
    .filter(k => op(k) > 0.2 && !k.querySelector('canvas, img, .face') && said(k).length <= 24 && !k.closest('#bohphone .scr .pg') );
  out.keys = keys.length;
  for (const k of keys) { const r = k.getBoundingClientRect(); const zf = parseFloat(getComputedStyle(k).zoom) || 1;
    if (r.height > o.key + 1.5) out.fat.push({ t: said(k), el: nm(k), h: Math.round(r.height), w: Math.round(r.width) }); }
  return out;
};

async function sweep(o) {
  const OUT = o.out; fs.mkdirSync(OUT, { recursive: true });
  const sizes = (o.sizes || [0, 1, 2, 3]), sides = (o.sides || ['up', 'side']);
  const PART = o.parts || 'bar,town,shops,crew,settings,map,phone,camp'; const HAS = (p) => PART.split(',').indexOf(p) >= 0;
  const k = await K.open({ out: OUT, page: 'demo', cpu: 1, world: o.world || 'K7QM9X', dpr: o.dpr || 1, vp: { width: 390, height: 844 } });
  const { page, log, wait, until, city, settle, where, findText, tap } = k;
  const res = { stops: [], key: KEY_PX, made: new Date().toISOString() };
  const setSide = async (sd) => { const S = SIDES[sd]; await page.setViewportSize({ width: S.w, height: S.h });
    if (!o.noInset) { try { await k.cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: S.inset }); } catch (e) { log('  no safe-area override', String(e).slice(0, 80)); } }
    await wait(1800); };
  const setSize = async (n) => { await page.evaluate((n) => { try { BohemiaNoScroll.size(n); } catch (e) {} }, n); await wait(1400); };
  /* the fit on every frame of the glass, each frame placed (its offset and its scale) so OFF and NOTCH are read on the glass */
  const fitAll = async (name, sd, n) => {
    const S = SIDES[sd], all = {};
    for (const f of page.frames()) { const fn = f.url().split('/').pop().split('?')[0] || 'top'; try {
      let off = [0, 0, 1];
      if (f !== page.mainFrame()) { /* Playwright's box is on the glass already, through every frame between */
        const h = await f.frameElement(); const bb = h && await h.boundingBox(); if (!bb || bb.width < 4 || bb.height < 4) continue;
        const iw = await f.evaluate(() => innerWidth).catch(() => 0); off = [bb.x, bb.y, iw ? bb.width / iw : 1]; }
      const r = await f.evaluate(FIT, { off, safe: o.noInset ? null : S.inset, key: KEY_PX * ZOOM[n], glass: [S.w, S.h] });
      if (r.words || r.keys) all[fn] = r; } catch (e) {} }
    /* PHONE (rule 542): a key or word of a screen's frame under the docked phone, read at the top page */
    const phone = await page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return null; const r = p.getBoundingClientRect(), s = getComputedStyle(p); if (r.width < 4 || s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.1) return null; return [r.left, r.top, r.right, r.bottom]; }).catch(() => null);
    const pic = (o.shots || n === 1) ? await k.shot(sd + '_' + SIZES[n] + '_' + name) : null;
    const st = { name, side: sd, size: SIZES[n], pic, phone, fit: all };
    const sum = (key) => Object.keys(all).reduce((a, f) => a + all[f][key].length, 0);
    st.count = { cut: sum('cut'), off: sum('off'), over: sum('over'), fat: sum('fat') };
    res.stops.push(st); fs.writeFileSync(path.join(OUT, 'fit.json'), JSON.stringify(res, null, 1));
    log('FIT', sd, SIZES[n], name, JSON.stringify(st.count), Object.keys(all).map(f => f + ':' + ['cut', 'off', 'over', 'fat'].map(x => all[f][x].slice(0, 3).map(z => z.t || (z.a + '|' + z.b)).join('/')).join(' ; ')).join(' || ').slice(0, 700));
    return st; };
  const inTown = async () => city().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false);
  const sheetOn = async () => { const s = await settle(); if (!s) return false; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return !!(e && e.classList.contains('on')); }).catch(() => false); };
  const closeSheet = async () => { const s = await settle(); if (!s) return; await k.tapIn(s.f, '#close'); await wait(1200); if (await sheetOn()) { await s.f.evaluate(() => { try { document.getElementById('close').click(); } catch (e) {} }).catch(() => {}); await wait(800); } };
  const building = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
    return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
  const closeSettings = async () => { const x = await findText('#setclose,div,button', '^BACK TO THE GAME$'); if (x) { await tap(x); await wait(1200); } };
  try {
    const d = await k.door(); if (!d.inGame) throw new Error('the door never reached the first town'); await wait(4000);
    const order = await (async () => { const s = await settle(); return s ? s.f.evaluate(() => { try { return BohemiaSettlement.order(); } catch (e) { return null; } }).catch(() => null) : null; })();
    const keys = (Array.isArray(order) ? order : []).map(x => typeof x === 'string' ? x : (x && (x.key || x.k || x.id))).filter(Boolean).slice(0, 10);
    res.buildings = keys;
    for (const sd of sides) { await setSide(sd);
      for (const n of sizes) { await setSize(n);
        if (!(await inTown()) && HAS('town')) { /* back into the first town for the next pass */ await city().evaluate(() => { try { const nm = Object.keys(ctBases())[0]; } catch (e) {} }).catch(() => {}); }
        if (HAS('town') || HAS('bar')) await fitAll('the town at rest', sd, n);
        if (HAS('shops')) for (const key of keys) { try { const b = await building(key); if (!b) continue; await tap(b); if (await until(sheetOn, 8000)) { await wait(900); await fitAll('the town · ' + key, sd, n); } await closeSheet(); } catch (e) { log('  shop threw', key, String(e).slice(0, 120)); } }
        if (HAS('crew')) { try { const c = await where(page.mainFrame(), '#bohphone .app[data-app=crew]'); if (c) { await tap(c); if (await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false); }, 20000)) { await wait(1500); await fitAll('the crew screen', sd, n);
              const rf = k.roster(); const bag = rf && await where(rf, 'button,.act,div', '^(BAG|INVENTORY)$'); if (bag) { await tap(bag); await wait(1500); await fitAll('the crew screen, the bag', sd, n); } }
            const dn = await findText('button,.act', '^DONE$'); if (dn) { await tap(dn); await wait(2000); } } } catch (e) { log('  crew threw', String(e).slice(0, 120)); } }
        if (HAS('settings')) { try { const g = await where(page.mainFrame(), '#bohphone .app[data-app=settings]'); if (g) { await tap(g); if (await until(async () => !!(await findText('#setclose,div', '^BACK TO THE GAME$')), 8000)) { await wait(700); await fitAll('the settings', sd, n); } await closeSettings(); } } catch (e) { log('  settings threw', String(e).slice(0, 120)); } }
        if (HAS('phone')) { try { const apps = await page.evaluate(() => [...document.querySelectorAll('#bohphone .app[data-app]')].filter(a => { const r = a.getBoundingClientRect(); return r.width > 4 && r.height > 4; }).map(a => a.getAttribute('data-app'))).catch(() => []);
            for (const a of [...new Set(apps)].filter(a => !/crew|play|camp|settings|heal/.test(a)).slice(0, 6)) { const p = await where(page.mainFrame(), '#bohphone .app[data-app=' + a + ']'); if (!p) continue; await tap(p); await wait(1500); await fitAll('the phone · ' + a, sd, n);
              const hm = await where(page.mainFrame(), '#bohphone .home'); if (hm) { await tap(hm); await wait(800); } } } catch (e) { log('  phone threw', String(e).slice(0, 120)); } }
      } }
    if (HAS('map')) { await setSide('up'); await setSize(1);
      const lv = (await findText('button,div,.act', '^LEAVE$')); if (lv) { await tap(lv); await until(async () => !(await inTown()), 20000); await wait(4000); }
      for (const sd of sides) { await setSide(sd); for (const n of sizes) { await setSize(n); await fitAll('the map', sd, n);
        if (HAS('camp')) { const cb = await where(page.mainFrame(), '#bohphone .app[data-app=camp]'); if (cb && n === 1) { await tap(cb); await wait(3500); await fitAll('the camp', sd, n); const out = await findText('button,.act,div', '^(BREAK CAMP|LEAVE|PACK UP|MOVE ON|DONE)$'); if (out) { await tap(out); await wait(3000); } } } } } }
  } catch (e) { log('THE SWEEP STOPPED:', String(e).slice(0, 300)); res.stopped = String(e).slice(0, 300); }
  fs.writeFileSync(path.join(OUT, 'fit.json'), JSON.stringify(res, null, 1));
  const r = await k.finish(); res.errs = r.errs.length; log('DONE | page errors', r.errs.length);
  return res;
}
module.exports = { sweep, FIT, KEY_PX, SIZES, SIDES };
if (require.main === module) {
  const L = (s) => s ? s.split(',') : undefined;
  sweep({ out: process.argv[2] || '/tmp/ui16_sweep', sizes: process.env.SW_SIZES ? L(process.env.SW_SIZES).map(Number) : undefined, sides: L(process.env.SW_SIDES),
    parts: process.env.SW_PARTS, shots: !!process.env.SW_SHOTS, dpr: +(process.env.SW_DPR || 1), noInset: !!process.env.SW_NOINSET }).then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
}
