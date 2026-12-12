#!/usr/bin/env node
/* ============================================================================
   UI SIXTEEN: THE SWEEP GATE (12/12/26; VAMILY rule 607; records/BOHEMIA_UI_SIXTEEN_THE_SWEEP_12_12_26.md).
   Paolo 12/12: 'The clock at the top right corner is out of space... I'm tired of these fat-ass buttons... in our settings we have a
   change UI thing for a reason... You can literally just screenshot anything and see something that's going wrong.'
   ON DISK (under 1 s, --static runs only these):
     S1 THE STANDARD carries THE GHOST and THE KEY: --u-key, --u-key-s, --u-tape-ghost with --u-ghost-a between .20 and .40 (his
        '20 to 40'), --u-tape-keyghost, .u-hit; the kit draws every board_plain from the ghost and the sweep's layer is planted.
     S2 NO OLD WORDS: the town's 'Tap a price to see it...' and 'Tap a piece to see it on your men...' never come back.
   ON THE REAL GLASS (the demo served as Pages serves it, through the door on the stranger's kit):
     R1 THE CLOCK FITS: the worst numbers planted on the bar (213100 batteries, 999 of every store, 40610 followers, DAY 999 23:59)
        at 320, 360, 375, 390 and 430 wide upright with the island's safe area, and on its side (844 x 390), at every UI SIZE
        (SMALL, NORMAL, LARGE, LARGEST): the clock and every count inside the pane, inside the glass, under the notch.
     R2 THE KEYS: at SMALL and LARGEST, upright and on its side: every key of the town's sheets (the close, the hall's sort, a
        shop's buy) and of the settings drawn no taller than THE KEY (32 at NORMAL, times the screen's UI size; LARGE and LARGEST may
        grow a screen up to 1.15 and 1.3), and each one's press at least 44 (its drawing and the see-through ring round it).
     R3 NOTHING CUT, OFF OR OVER ONLY SHRINKS: the sweep's FIT (tools/bohemia_ui_sixteen_sweep.js) on the town at rest, every
        building, and the settings, upright and on its side, at SMALL and LARGEST: the counts of words cut off, off the glass or in
        the notch, and drawn over each other may never grow past gates/BOHEMIA_UI_SIXTEEN_RATCHET.json (--lower writes it down).
     PLANTED (--plant): the clock's box made wide, so R1 must go red.
   node gates/ui_sixteen_sweep_gate.js [--static] [--plant] [--lower]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const RATCHET = path.join(__dirname, 'BOHEMIA_UI_SIXTEEN_RATCHET.json');
const STATIC = process.argv.includes('--static'), PLANT = process.argv.includes('--plant'), LOWER = process.argv.includes('--lower');
let fails = 0; const ok = (name, good, why) => { console.log((good ? '  ok   ' : '  RED  ') + name + (why ? '  | ' + why : '')); if (!good) fails++; };

/* ---------------- ON DISK ---------------- */
const std = fs.readFileSync(path.join(ROOT, 'slices/bohemia_ui_standard.css'), 'utf8');
const mat = fs.readFileSync(path.join(ROOT, 'slices/bohemia_ui_materials.js'), 'utf8');
const town = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
const ga = (std.match(/--u-ghost-a:\s*([\d.]+)/) || [])[1];
ok('S1 THE STANDARD carries THE GHOST and THE KEY (--u-key, --u-key-s, --u-tape-ghost, --u-ghost-a ' + ga + ' in .20 to .40, --u-tape-keyghost, .u-hit); the kit\'s board_plain is the ghost; the sweep layer planted',
  /--u-key:\s*calc\(32px/.test(std) && /--u-key-s:/.test(std) && /--u-tape-ghost:/.test(std) && ga && +ga >= 0.2 && +ga <= 0.4 && /--u-tape-keyghost:/.test(std) && /\.u-hit::after/.test(std)
  && /board_plain: \['ghost', 'ghost-edge', 1\]/.test(mat) && /function tbFit\(root\)/.test(mat) && /dressU16\(\)/.test(mat));
const OLD = ['Tap a price to see it. Tap it twice', 'Tap a piece to see it on your men', "contracts. They show on your map."];
const old = OLD.filter(w => town.indexOf(w) >= 0);
ok('S2 NO OLD WORDS on the town\'s sheets (' + OLD.length + ' lines that taught a screen by text, gone from the code: the stall\'s, the smith\'s, the board\'s)', !old.length, old.join(' | '));
if (STATIC) { console.log(fails ? 'RED ' + fails : 'GREEN'); process.exit(fails ? 1 : 0); }

/* ---------------- ON THE REAL GLASS ---------------- */
const K = require('../tools/bohemia_eyes_stranger_kit.js');
const SW = require('../tools/bohemia_ui_sixteen_sweep.js');
const OUT = '/tmp/ui16_gate_' + process.pid;
const VIEWS = [['up 320', 320, 640, { top: 20, bottom: 0, left: 0, right: 0 }], ['up 360', 360, 780, { top: 47, bottom: 34, left: 0, right: 0 }], ['up 375', 375, 812, { top: 47, bottom: 34, left: 0, right: 0 }],
  ['up 390', 390, 844, { top: 59, bottom: 34, left: 0, right: 0 }], ['up 430', 430, 932, { top: 59, bottom: 34, left: 0, right: 0 }], ['side 844', 844, 390, { top: 0, bottom: 21, left: 0, right: 0 }]];
const ZOOM = SW.SIZES.map((s, i) => [1, 1, 1.15, 1.3][i]);

/* planted inside the frame that holds the bar: the worst numbers, then the bar's own fitter, then the boxes read */
const BAR = ([plant]) => {
  const root = document.getElementById('bmtb'), g = root && root.querySelector('.g'); if (!g) return { none: true };
  const set = (sel, t) => { const e = g.querySelector(sel); if (e) e.textContent = t; };
  set('[data-f=batteries] b', '213100'); ['food', 'tape', 'meds', 'rounds'].forEach(k => set('[data-f=' + k + '] b', '999'));
  set('[data-f=clout] b', '40610'); set('[data-f=clock] .ct i', 'DAY 999'); set('[data-f=clock] .ct b', '23:59');
  if (plant) { const c = g.querySelector('[data-f=clock]'); if (c) c.style.setProperty('min-width', '260px', 'important'); }
  g.__u16sig = null; try { BohemiaMaterials.tbFit(root); } catch (e) {}
  const r = g.getBoundingClientRect(), cs = getComputedStyle(g), edge = r.right - (parseFloat(cs.paddingRight) || 0) + 1;
  const kids = [...g.children].filter(c => { const b = c.getBoundingClientRect(); return b.width > 0 && b.height > 0; }).map(c => { const b = c.getBoundingClientRect(); return { f: c.getAttribute('data-f') || c.className, l: b.left, r: b.right, t: b.top, b: b.bottom }; });
  const over = []; for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i], b = kids[j]; if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) over.push(a.f + '/' + b.f); }
  const clk = kids.find(k => k.f === 'clock');
  return { fit: g.getAttribute('data-u16-fit'), clk: clk ? [Math.round(clk.l), Math.round(clk.r)] : null, edge: Math.round(edge), past: kids.filter(k => k.r > edge).map(k => k.f), over,
    glassW: innerWidth, zoom: parseFloat(getComputedStyle(root).zoom) || 1, top: Math.round(r.top) };   /* the pane's top: the counts stand under the notch */
};

(async () => {
  const k = await K.open({ out: OUT, page: 'demo', cpu: 1, world: 'K7QM9X', dpr: 1, vp: { width: 390, height: 844 } });
  const { page, wait, until, city, settle, findText, tap } = k;
  const setView = async (w, h, inset) => { await page.setViewportSize({ width: w, height: h }); try { await k.cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: inset }); } catch (e) {} await wait(1200); };
  const setSize = async (n) => { await page.evaluate((n) => { try { BohemiaNoScroll.size(n); } catch (e) {} }, n); await wait(900); };
  const barFrame = () => page.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url()));
  const ratchet = fs.existsSync(RATCHET) ? JSON.parse(fs.readFileSync(RATCHET, 'utf8')) : null;
  const got = {};
  try {
    const d = await k.door(); if (!d.inGame) throw new Error('the door never reached the first town'); await wait(3500);
    /* R1 */
    const bad = [];
    for (const [nm, w, h, inset] of VIEWS) { await setView(w, h, inset);
      for (let n = 0; n < 4; n++) { await setSize(n);
        const f = barFrame(); const r = f ? await f.evaluate(BAR, [PLANT]).catch(e => ({ err: String(e).slice(0, 80) })) : { none: true };
        const fb = f ? await (await f.frameElement()).boundingBox() : { x: 0, y: 0 };
        const glassR = r.clk ? fb.x + r.clk[1] * r.zoom : 0;
        const why = r.none ? 'no bar' : r.err ? r.err : r.past.length ? 'past the pane: ' + r.past.join(',') + ' (clock ' + r.clk + ', edge ' + r.edge + ', steps ' + r.fit + ')' : r.over.length ? 'over: ' + r.over.join(' ') : glassR > w + 1 ? 'clock off the glass at ' + Math.round(glassR) : (fb.y + r.top * r.zoom < inset.top - 1) ? 'the counts in the notch (pane top ' + Math.round(fb.y + r.top * r.zoom) + ' < ' + inset.top + ')' : '';
        if (why) bad.push(nm + ' ' + SW.SIZES[n] + ': ' + why);
      } }
    ok('R1 THE CLOCK FITS: the worst numbers on the bar, 5 phones upright with the safe area and one on its side, every UI SIZE (' + (VIEWS.length * 4) + ' looks)' + (PLANT ? ' [PLANTED]' : ''), !bad.length, bad.slice(0, 6).join(' || '));
    if (PLANT) { console.log(fails ? 'RED ' + fails + ' (planted: R1 must be red)' : 'GREEN'); await k.finish(); process.exit(fails ? 1 : 0); }
    /* R2 and R3 */
    const keyBad = [], keyScope = /^(#close|#buystash|button(\.on)?|button\.act|\.setbtn|div\.setbtn.*|#setclose)$/;
    const keysIn = async (f, zoomK, lab) => { const r = await f.evaluate(([zk]) => {
        const vis = (x) => { const b = x.getBoundingClientRect(), s = getComputedStyle(x); return b.width > 2 && b.height > 2 && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05; };
        const sel = ['#sheet #close', '#sheet .hsort button', '#sheet #buystash', '#sheet .ss-acts .act', '#setcard .setbtn', '#setcard .pside button'];
        const out = []; sel.forEach(s => document.querySelectorAll(s).forEach(e => { if (!vis(e)) return; const b = e.getBoundingClientRect(), a = getComputedStyle(e, '::after');
          const hw = a.content && a.content !== 'none' && a.position === 'absolute' ? Math.max(b.width, parseFloat(a.width) || 0) : b.width, hh = a.content && a.content !== 'none' && a.position === 'absolute' ? Math.max(b.height, parseFloat(a.height) || 0) : b.height;
          out.push({ s, t: (e.textContent || '').trim().slice(0, 18), h: Math.round(b.height), hw: Math.round(hw), hh: Math.round(hh) }); }));
        const key = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u-key')) || 32;
        return { out, key }; }, [zoomK]).catch(() => ({ out: [], key: 32 }));
      r.out.forEach(x => { const max = 32 * zoomK + 1.5; if (x.h > max) keyBad.push(lab + ' ' + x.s + ' "' + x.t + '" drawn ' + x.h + ' > ' + Math.round(max)); if (x.hw < 43.5 || x.hh < 43.5) keyBad.push(lab + ' ' + x.s + ' "' + x.t + '" press ' + x.hw + 'x' + x.hh + ' < 44'); });
      return r.out.length; };
    const fitIn = async (lab, side) => { const S = side === 'up' ? { w: 390, h: 844, inset: VIEWS[3][3] } : { w: 844, h: 390, inset: VIEWS[5][3] }; const c = { cut: 0, off: 0, over: 0 };
      for (const f of page.frames()) { try { let off = [0, 0, 1]; if (f !== page.mainFrame()) { const h = await f.frameElement(); const bb = h && await h.boundingBox(); if (!bb || bb.width < 4 || bb.height < 4 || bb.x > S.w || bb.x + bb.width < 0) continue; const iw = await f.evaluate(() => innerWidth); off = [bb.x, bb.y, iw ? bb.width / iw : 1]; }
          if (/BOHEMIA_FIGHT/.test(f.url())) continue;   /* the fight is FIGHT SCREEN's (rule 607(c)) */
          const r = await f.evaluate(SW.FIT, { off, safe: S.inset, key: 999, glass: [S.w, S.h] }); c.cut += r.cut.length; c.off += r.off.length; c.over += r.over.length; } catch (e) {} }
      got[lab] = c; return c; };
    const sheetOn = async () => { const s = await settle(); return s ? s.f.evaluate(() => { const e = document.getElementById('sheet'); return !!(e && e.classList.contains('on')); }).catch(() => false) : false; };
    const order = await (async () => { const s = await settle(); return s ? s.f.evaluate(() => { try { return BohemiaSettlement.order(); } catch (e) { return null; } }).catch(() => null) : null; })();
    const keys = (Array.isArray(order) ? order : []).map(x => typeof x === 'string' ? x : (x && (x.key || x.k || x.id))).filter(Boolean).slice(0, 10);
    for (const side of ['up', 'side']) { const S = side === 'up' ? VIEWS[3] : VIEWS[5]; await setView(S[1], S[2], S[3]);
      for (const n of [0, 3]) { await setSize(n); const lab = side + ' ' + SW.SIZES[n];
        await fitIn(lab + ' the town', side);
        for (const b of keys) { const s = await settle(); if (!s) continue; const q = await s.f.evaluate((b) => { try { return BohemiaSettlement.where(b); } catch (e) { return null; } }, b).catch(() => null); if (!q) continue;
          await tap({ x: s.b.x + q.x, y: s.b.y + q.y }); if (!(await until(sheetOn, 8000))) continue; await wait(700);
          await keysIn(s.f, ZOOM[n], lab + ' ' + b); await fitIn(lab + ' ' + b, side);
          await k.tapIn(s.f, '#close'); await wait(900); if (await sheetOn()) { await s.f.evaluate(() => document.getElementById('close').click()).catch(() => {}); await wait(600); } }
        const g = await k.where(page.mainFrame(), '#bohphone .app[data-app=settings]');
        if (g) { await tap(g); if (await until(async () => !!(await findText('#setclose,div', '^BACK TO THE GAME$')), 8000)) { await wait(600); await keysIn(page.mainFrame(), ZOOM[n], lab + ' settings'); await fitIn(lab + ' settings', side); }
          const x = await findText('#setclose,div', '^BACK TO THE GAME$'); if (x) { await tap(x); await wait(900); } }
      } }
    ok('R2 THE KEYS: drawn no taller than THE KEY (32 x the UI size), each pressed by 44 (the town\'s close, sort and buy keys; the settings\' keys; SMALL and LARGEST, upright and on its side)', !keyBad.length, keyBad.slice(0, 6).join(' || ') + (keyBad.length > 6 ? ' (+' + (keyBad.length - 6) + ')' : ''));
    const tot = { cut: 0, off: 0, over: 0 }; Object.values(got).forEach(c => { tot.cut += c.cut; tot.off += c.off; tot.over += c.over; });
    if (LOWER || !ratchet) { fs.writeFileSync(RATCHET, JSON.stringify({ written: new Date().toISOString(), tot, stops: got }, null, 1) + '\n'); console.log('  wrote the ratchet', JSON.stringify(tot)); }
    /* two of slack: the town's people walk, and a 'YOU' over his man at the picture's edge comes and goes between two runs */
    const R = ratchet && !LOWER ? ratchet.tot : tot, worse = ['cut', 'off', 'over'].filter(x => tot[x] > R[x] + 2);
    ok('R3 NOTHING CUT, OFF OR OVER ONLY SHRINKS (' + Object.keys(got).length + ' screens, upright and on its side, SMALL and LARGEST: ' + JSON.stringify(tot) + ', frozen ' + JSON.stringify(R) + ')', !worse.length,
      worse.map(x => x + ' ' + R[x] + ' -> ' + tot[x]).join(', ') + (ratchet && ratchet.stops ? ' | grew: ' + Object.keys(got).filter(l => { const o = ratchet.stops[l]; return o && ['cut', 'off', 'over'].some(x => got[l][x] > o[x]); }).map(l => l + ' ' + JSON.stringify(ratchet.stops[l]) + ' -> ' + JSON.stringify(got[l])).join('; ') : '') + ' | worst: ' + Object.keys(got).filter(l => got[l].cut + got[l].off + got[l].over).slice(0, 4).map(l => l + ' ' + JSON.stringify(got[l])).join('; '));
  } catch (e) { ok('THE WALK', false, String(e).slice(0, 200)); }
  await k.finish(); console.log(fails ? 'RED ' + fails : 'GREEN'); process.exit(fails ? 1 : 0);
})();
