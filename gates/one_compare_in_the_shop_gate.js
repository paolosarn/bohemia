#!/usr/bin/env node
/* ============================================================================
   ONE COMPARE IN THE SHOP  (UI THIRTEEN, 12/7/26; VAMILY rule 583(c); rules 499(h), 477, 397, 542, 565, 569, 556, 495)

   PAOLO 12/7, his screenshot of NOLAN BLACKWOOD, THE SMITH: 'every time I shop to compare how it is compared to the other items on
   my team, it's always fucked up on the bottom of the screen. Sometimes it's not, sometimes it is.' MEASURED BEFORE (his picture,
   six men; ours, the demo as published, 390 x 844): the weapon card floating over the shelf and the bag AND the strip under the bag
   naming the same piece; six faces in a 46 px row, names run together, one man's difference shown; the strip's buttons off the
   edge (records/BOHEMIA_UI_THIRTEEN_ONE_COMPARE_IN_THE_SHOP_12_7_26.md).

   THE REAL SURFACE: the demo on the published tree (tools/bohemia_eyes_stranger_kit.js), a new game to the first town, a company of
   six (three hired men written where the hall's own hire writes them, bohemia.hired.v1, his picture's names), every shop the town
   has (the smith, the gun shop, the armourer), real taps, at a phone upright (390 x 844), HIS GLASS (390 x 664) and a cheap laptop
   (1366 x 768). In each shop three pieces tapped, then the shop shut and opened again and a piece tapped (a second visit):
     C1 ONE COMPARE: no floating card on the glass, the piece's name drawn once on the sheet
     C2 no shelf or bag piece covered by the compare or anything else (the topmost thing at a visible piece's middle is the piece)
     C3 every man his own row, his name whole (no name wider than its box) and no two rows touching
     C4 every man shows his difference (an arrow and how much, '·' the same, '×' cannot take it)
     C5 the compare and its buttons whole on the glass, inside the sheet, and not under the phone
     C6 one box all visit: the compare the same height for every piece and on the second visit
     C7 nothing threw
     C8 583(e) EVERY MAN REACHED (Paolo 12/7, the live demo: 'the weapon comparison is even more offscreen now, for my team members';
        on its side 'I could finally see the top three people, but I couldn't scroll down to see more'): a FULL CREW of twenty, and
        every man's row brought whole into the list's view, either standing there or by a REAL finger drag on the list (the mouse's
        wheel on the laptop) that really moves it; when men are below, the list's foot says how many ('▼ N MORE')
   AT FOUR SIZES: a phone upright (390 x 844), his glass (390 x 664), a phone on its side (844 x 390) and a cheap laptop (1366 x 768).
   PLANTED (upright): the floating card put back (the shop's own data-own-compare taken off) turns C1 red.
   node gates/one_compare_in_the_shop_gate.js [--shots DIR] [--no-laptop] [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const K = require(path.join(ROOT, 'tools', 'bohemia_eyes_stranger_kit.js'));
const ARGS = process.argv.slice(2);
const SHOTS = ARGS.includes('--shots') ? ARGS[ARGS.indexOf('--shots') + 1] : null;
const TMP = SHOTS || fs.mkdtempSync(path.join(os.tmpdir(), 'one_compare_'));
/* his picture's men first (the names that ran together), then a full crew: twenty with his three (rule 583(e)) */
const HIRES = ['OTIS HATCHER', 'RASHAD BRAMBLE', 'JAVIER AGUILAR', 'GARRETT GAINES', 'TOBIAS PIKE', 'NOLAN BLACKWOOD', 'HECTOR VILLANUEVA', 'MARCUS DELACROIX',
  'EZEKIEL MONTGOMERY', 'RUFUS OKONKWO', 'LUCIANO FERRARO', 'DMITRI VOLKOV', 'SANTIAGO MENDOZA', 'BARNABY WHITLOCK', 'CORNELIUS ASHWORTH', 'THADDEUS QUINCY', 'MAXIMILIAN ORTEGA'];
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); return c; };

const sheetOf = async (k) => { const s = await k.settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e : null; }).then(x => x ? s : null).catch(() => null); };
const building = async (k, key) => { const s = await k.settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null); return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
/* the phone's box in the town frame's own pixels */
const phoneIn = async (k, s) => {
  const p = await k.page.evaluate(() => { const e = document.getElementById('bohphone'); if (!e || !e.classList.contains('on') || e.classList.contains('away')) return null; const st = getComputedStyle(e);
    if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < 0.05) return null; const r = e.getBoundingClientRect(); return r.width > 4 ? [r.left, r.top, r.right, r.bottom] : null; }).catch(() => null);
  if (!p) return null; const sc = await s.f.evaluate(() => innerWidth).then(w => w / s.b.width).catch(() => 1);
  return [(p[0] - s.b.x) * sc, (p[1] - s.b.y) * sc, (p[2] - s.b.x) * sc, (p[3] - s.b.y) * sc].map(Math.round);
};
/* what the town's sheet shows once a piece is tapped, in its own pixels */
const READ = (a) => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width < 1 || r.height < 1 ? null : [r.left, r.top, r.right, r.bottom].map(Math.round); };
  const ov = (x, y) => !!x && !!y && x[0] < y[2] - 0.5 && x[2] > y[0] + 0.5 && x[1] < y[3] - 0.5 && x[3] > y[1] + 0.5;
  const vis = e => { const r = R(e); if (!r) return false; for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
  const sh = document.getElementById('sheet'), SB = R(sh), W = innerWidth, H = innerHeight;
  const glass = SB ? [Math.max(0, SB[0]), Math.max(0, SB[1]), Math.min(W, SB[2]), Math.min(H, SB[3])] : [0, 0, W, H];
  const card = document.getElementById('bwcard'), cardOn = !!card && vis(card) && card.style.display !== 'none';
  const tip = document.getElementById('bptip'), tipOn = !!tip && vis(tip) && (tip.textContent || '').trim().length > 0;   /* the resting-mouse tip (rule 316) is a floating card too */
  const sel = window.BohemiaSettlement && BohemiaSettlement.state && BohemiaSettlement.state.shopSel, it = sel && sel.it;
  const nm = it ? String(it.name).replace(/^(a|an) /, '').toLowerCase() : '';
  /* the piece's name drawn on the sheet: every visible leaf whose words are its name (the card, the strip's title) */
  const named = nm ? [...sh.querySelectorAll('b, span, div, em')].filter(e => !e.children.length && vis(e) && (e.textContent || '').trim().toLowerCase() === nm && !e.closest('#shelfgrid, #baggrid')).length : 0;
  const strip = document.getElementById('shopstrip'), SR = R(strip);
  /* C2: the pieces on the glass, the topmost thing at each one's middle */
  /* a piece counts where it is on the glass: inside every box that clips it (the bag's own box moves, rule 583: a piece scrolled
     out of it is in the moving list, not under anything) */
  const clip = el => { let q = glass.slice(); for (let e = el.parentElement; e && e !== sh; e = e.parentElement) { const st = getComputedStyle(e); if (/(hidden|clip|auto|scroll)/.test(st.overflowX + st.overflowY)) { const p = R(e) || q; q = [Math.max(q[0], p[0]), Math.max(q[1], p[1]), Math.min(q[2], p[2]), Math.min(q[3], p[3])]; } } return q; };
  const tiles = [...document.querySelectorAll('#shelfgrid .slot, #baggrid .slot')].filter(vis).map(t => ({ t, r: R(t), q: clip(t) })).filter(x => x.r[1] >= x.q[1] && x.r[3] <= x.q[3] && x.r[0] >= x.q[0] && x.r[2] <= x.q[2]);
  const shelfAll = [...document.querySelectorAll('#shelfgrid .slot')].filter(vis).length, shelfOn = tiles.filter(x => x.t.closest('#shelfgrid')).length;
  const covered = tiles.filter(x => { const e = document.elementFromPoint((x.r[0] + x.r[2]) / 2, (x.r[1] + x.r[3]) / 2); return !e || !x.t.contains(e); }).map(x => { const e = document.elementFromPoint((x.r[0] + x.r[2]) / 2, (x.r[1] + x.r[3]) / 2); return (x.t.dataset.id || '?') + ' under ' + (e ? (e.id ? '#' + e.id : e.className || e.tagName) : 'nothing'); });
  /* C3, C4: the men */
  const rows = [...document.querySelectorAll('#shopstrip #shopfaces > button')].filter(vis).map(b => { const n = b.querySelector('.cmpnm') || b.querySelector('span'), d = b.querySelector('.dv');
    return { man: b.dataset.man, box: R(b), on: b.classList.contains('on'), name: n ? n.textContent.trim() : '', whole: !!n && n.scrollWidth <= n.clientWidth + 1 && n.scrollHeight <= n.clientHeight + 1 && (!R(n) || R(n)[2] <= R(b)[2] + 0.5),
      dv: d ? d.textContent.trim() : '', dvOn: !!d && vis(d) && !!R(d) && R(d)[3] <= Math.min(H, SB ? SB[3] : H) + 0.5, had: (b.querySelector('.cmphad') || {}).textContent || '' }; });
  const touching = []; rows.forEach((x, i) => rows.forEach((y, j) => { if (i < j && ov(x.box, y.box)) touching.push(x.man + '/' + y.man); }));
  /* C5: the compare and its buttons on the glass, inside the sheet, clear of the phone */
  const keys = [...document.querySelectorAll('#shopstrip .ss-acts > .act')].filter(e => vis(e) && !e.dataset.dim).map(e => ({ t: (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), r: R(e) }));
  const inGlass = r => !!r && r[0] >= glass[0] - 1 && r[2] <= glass[2] + 1 && r[1] >= glass[1] - 1 && r[3] <= glass[3] + 1;
  /* a key's words whole: inside the key, inside the glass, none cut in its own box (the spare's line ran past its key, 12/7) */
  const keysCut = [...document.querySelectorAll('#shopstrip .ss-acts > .act')].filter(e => vis(e) && !e.dataset.dim).filter(e => { const kr = R(e); if (!inGlass(kr)) return true;
    return [...e.querySelectorAll('span, em')].some(w => { const wr = R(w); return !!wr && (wr[0] < kr[0] - 1 || wr[2] > kr[2] + 1 || wr[1] < kr[1] - 1 || wr[3] > kr[3] + 1 || w.scrollWidth > w.clientWidth + 1 || w.scrollHeight > w.clientHeight + 2); }); })
    .map(e => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30));
  return { open: BohemiaSettlement.state.open, item: it ? it.id : null, nm, cardOn: cardOn || tipOn, tipOn, card: cardOn ? R(card) : null, named, strip: SR, stripH: SR ? SR[3] - SR[1] : 0, glass,
    stripIn: inGlass(SR), under: a && a.ph ? ov(SR, a.ph) : false, tiles: tiles.length, covered, shelfAll, shelfOn, bagMoves: !!document.querySelector('#sheet .ns-bag[data-bagmoves]') && (() => { const g = document.querySelector('#sheet .ns-bag[data-bagmoves]'); return g.scrollHeight > g.clientHeight + 1; })(), rows, touching, keys: keys.map(k => k.t), keysCut };
};
const DV = /^([▲▼]\d+|·|×)$/;

/* C8: the men's list, read in the town frame: which rows stand whole inside the list's own view (and the sheet's, and the glass) */
const LIST = () => { const fs = document.querySelector('#shopstrip #shopfaces'); if (!fs) return null; const r = fs.getBoundingClientRect(), sh = document.getElementById('sheet').getBoundingClientRect();
  const t = Math.max(r.top, sh.top, 0), b = Math.min(r.bottom, sh.bottom, innerHeight);
  const rows = [...fs.querySelectorAll(':scope > button')], vis = rows.filter(x => { const q = x.getBoundingClientRect(); return q.top >= t - 1 && q.bottom <= b + 1 && q.height > 1; }).map(x => x.dataset.man);
  return { vis, n: rows.length, row: rows.length ? Math.round(rows[0].getBoundingClientRect().height) : 44, top: fs.scrollTop, max: fs.scrollHeight - fs.clientHeight, box: [r.left, t, r.right, b], cue: fs.classList.contains('cmp-more') ? (getComputedStyle(fs, '::after').content || '') + ' ' + (fs.dataset.more || '') : '', more: +(fs.dataset.more || 0), iw: innerWidth }; };
async function reach(k, s) {
  const seen = new Set(); let st = await s.f.evaluate(LIST); if (!st) return { n: 0, seen: 0 };
  const out = { n: st.n, at0: st.vis.length, cue0: st.cue.replace(/"/g, ''), cueOk: st.vis.length === st.n || (st.more > 0 && /MORE/.test(st.cue)), moves: 0, moved: false, how: k.laptop ? 'wheel turn' : 'finger drag' };
  st.vis.forEach(v => seen.add(v));
  for (let i = 0; i < 40 && seen.size < st.n; i++) {
    const sc = s.b.width / st.iw, x = s.b.x + (st.box[0] + st.box[2]) / 2 * sc, y1 = s.b.y + (st.box[3] - 8) * sc, y0 = s.b.y + (st.box[1] + 8) * sc, before = st.top;
    if (k.laptop) { await k.page.mouse.move(x, (y0 + y1) / 2); await k.page.mouse.wheel(0, Math.max(30, (y1 - y0) - st.row - 4)); }
    else { /* a slow finger, held still before it lifts (no fling): the list moves by what the finger moved, a row less than the view,
              so every row stands whole in the view at some point (a fling may carry a row past unseen; a reader's eye would catch it) */
      const dist = Math.max(24, (y1 - y0) - st.row * sc - 4 * sc), ya = y1, yb = y1 - dist, steps = 14;
      await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: ya }] });
      for (let j = 1; j <= steps; j++) { await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: ya + (yb - ya) * j / steps }] }); await k.wait(24); }
      await k.wait(250); await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
    await k.wait(700);
    st = await s.f.evaluate(LIST); st.vis.forEach(v => seen.add(v));
    if (st.top > before + 0.5) { out.moves++; out.moved = true; } else break;
  }
  out.seen = seen.size; out.missing = (await s.f.evaluate(() => [...document.querySelectorAll('#shopstrip #shopfaces > button')].map(b => b.dataset.man))).filter(m => !seen.has(m));
  out.shot = await k.shot('reached the last man');
  return out;
}

async function walk(o, errsAll) {
  const tag = o.tag; console.log('\n' + tag);
  const k = await K.open({ out: path.join(TMP, tag.replace(/[^a-z0-9]+/gi, '_')), page: 'demo', laptop: !!o.laptop, side: !!o.side, vp: o.vp || null, cpu: 1, world: 'K7QM9X', dpr: 2 });
  try {
    const d = await k.door(); if (!ok(tag + ': the door reaches the first town', d.inGame)) return;
    await k.wait(2500);
    /* SEEDED, said: three hired men written where the hall's hire writes them (bohemia.hired.v1), copies of his second man */
    let s = await k.settle();
    const crew = await s.f.evaluate((HIRES) => { const c = BohemiaSettlement.shopCrew(), t = c[1] || c[0]; if (!t) return 0;
      const h = JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]') || [];
      HIRES.forEach((n, i) => { if (h.some(x => x && x.name === n)) return; h.push({ hid: 'gate-583-' + i, name: n, look: t.look, background: 'militia', stats: JSON.parse(JSON.stringify(t.stats)), gear: JSON.parse(JSON.stringify(t.gear || {})) }); });
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(h)); return BohemiaSettlement.shopCrew().map(m => m.name); }, HIRES).catch(e => String(e.message));
    ok(tag + ': a full crew (' + (Array.isArray(crew) ? crew.length + ': ' + crew.slice(0, 6).join(', ') + '...' : crew) + ')', Array.isArray(crew) && crew.length >= 20);
    const order = await s.f.evaluate(() => BohemiaSettlement.order()).catch(() => []);
    const shops = ['smith', 'arms', 'armourer'].filter(x => order.indexOf(x) >= 0);
    ok(tag + ': the town has a shop (' + shops.join(', ') + ')', shops.length > 0, JSON.stringify(order));
    const s1 = await sheetOf(k); if (s1) { await k.tapIn(s1.f, '#close'); await k.wait(1200); }
    const visit = async (key, n, label) => {
      const b = await building(k, key); if (!b) return null;
      await k.tap(b); await k.until(async () => !!(await sheetOf(k)), 12000); await k.wait(1500);
      s = await sheetOf(k); if (!s) return null;
      const out = [];
      const ids = await s.f.evaluate(() => [...document.querySelectorAll('#shelfgrid .slot.full')].map((t, i) => i)).catch(() => []);
      const pick = [0, Math.floor(ids.length / 2), ids.length - 1].filter((v, i, a) => v >= 0 && a.indexOf(v) === i).slice(0, n);
      for (const i of pick) {
        await s.f.evaluate((i) => { const t = document.querySelectorAll('#shelfgrid .slot.full')[i]; if (t) t.setAttribute('data-gate-tap', '1'); document.querySelectorAll('[data-gate-tap]').forEach(x => { if (x !== document.querySelectorAll('#shelfgrid .slot.full')[i]) x.removeAttribute('data-gate-tap'); }); }, i);
        const t = await k.where(s.f, '[data-gate-tap="1"]'); if (!t) continue;
        await k.tap(t); await k.wait(1400);   /* long enough for a resting mouse's tip (650 ms) to have come */
        const ph = await phoneIn(k, s);
        const r = await s.f.evaluate(READ, { ph });
        const topTip = await k.page.evaluate(() => { const t = document.getElementById('bptip'); if (!t) return false; const st = getComputedStyle(t), b = t.getBoundingClientRect(); return st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0.05 && b.width > 4 && (t.textContent || '').trim().length > 0; }).catch(() => false);
        if (topTip) { r.cardOn = true; r.tipOn = true; }
        r.shot = await k.shot(label + ' ' + key + ' ' + (r.item || i));
        if (!out.length && !/again/.test(label)) r.reach = await reach(k, s);
        out.push(r);
      }
      const c = await sheetOf(k); if (c) { await k.tapIn(c.f, '#close'); await k.wait(1200); }
      return out;
    };
    const firstH = {};
    for (const key of shops) {
      const rs = await visit(key, 3, tag);
      if (!ok(tag + ' ' + key + ': three pieces tapped on the shelf', !!rs && rs.length >= 2, rs && rs.length)) continue;
      if (rs[0] && rs[0].reach) { const R = rs[0].reach;
        ok(tag + ' ' + key + ' ' + rs[0].item + ': C8 EVERY MAN REACHED (' + R.seen + ' of ' + R.n + ' rows brought whole into view; ' + R.at0 + ' on the glass at first' + (R.at0 < R.n ? ', the foot said "' + R.cue0 + '"' : '') + '; ' + R.moves + ' ' + R.how + (R.moves === 1 ? '' : 's') + ' that moved it)',
          R.n >= 20 && R.seen === R.n && (R.at0 === R.n || (R.moved && R.cueOk)), JSON.stringify(R.missing || []).slice(0, 200) + ' | ' + (R.shot || '')); }
      rs.forEach((r, i) => {
        const T = tag + ' ' + key + ' ' + r.item + ': ';
        ok(T + 'C1 one compare (no floating card' + (r.cardOn ? (r.tipOn ? ', a resting tip over the shelf' : ', the card at ' + JSON.stringify(r.card)) : '') + '; the name drawn ' + r.named + ' time)', !r.cardOn && r.named <= 1, r.shot);
        ok(T + 'C2 no piece covered (' + r.tiles + ' on the glass; the shelf whole ' + r.shelfOn + '/' + r.shelfAll + (r.bagMoves ? '; the bag moves in its own box' : '') + ')', r.covered.length === 0 && r.shelfOn === r.shelfAll, r.covered.slice(0, 5).join(', '));
        ok(T + 'C3 every man his own row, his name whole (' + r.rows.filter(x => !x.whole).map(x => x.name + ' CUT').concat([r.rows.length + ' rows']).join(' | ') + ')', r.rows.length >= 20 && r.rows.every(x => x.whole) && r.touching.length === 0, r.touching.join(', '));
        ok(T + 'C4 every man shows his difference (' + r.rows.length + ' rows: ' + r.rows.slice(0, 6).map(x => x.man.split(' ')[0] + ' ' + x.dv).join(', ') + '...)', r.rows.length >= 20 && r.rows.every(x => DV.test(x.dv)) && r.rows.filter(x => x.on).length === 1);
        ok(T + 'C5 the compare whole on the glass, in the sheet, clear of the phone (strip ' + JSON.stringify(r.strip) + ' in ' + JSON.stringify(r.glass) + '; keys ' + r.keys.join(' | ') + ')', r.stripIn && !r.under && r.keysCut.length === 0, r.keysCut.join(' | '));
      });
      const hs = rs.map(r => r.stripH); firstH[key] = hs[0];
      ok(tag + ' ' + key + ': C6 one box for every piece (' + hs.join(', ') + ' px)', hs.every(h => Math.abs(h - hs[0]) <= 1));
    }
    if (shops.length) { const again = await visit(shops[0], 1, tag + ' again');
      ok(tag + ' ' + shops[0] + ': C6 the second visit draws the same box (' + (again && again[0] && again[0].stripH) + ' px, first ' + firstH[shops[0]] + ')', !!again && !!again[0] && Math.abs(again[0].stripH - firstH[shops[0]]) <= 1 && !again[0].cardOn); }
    if (o.plant && shops.length) {
      const b = await building(k, shops[0]); await k.tap(b); await k.until(async () => !!(await sheetOf(k)), 12000); await k.wait(1500); s = await sheetOf(k);
      await s.f.evaluate(() => { document.querySelectorAll('[data-own-compare]').forEach(e => e.removeAttribute('data-own-compare')); });
      const w = await k.where(s.f, '#shelfgrid .slot[data-item^="weapon:"]');
      if (w) { await k.tap(w); await k.wait(900); const r = await s.f.evaluate(READ, {}); ok(tag + ' PLANTED: the floating card put back, C1 goes red (card on ' + r.cardOn + ')', r.cardOn); }
      else ok(tag + ' PLANTED: a weapon on the shelf to plant with', false);
    }
  } catch (e) { ok(tag + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  const fin = await k.finish(); errsAll.push(...fin.errs.map(e => tag + ': ' + (e.e || e)));
}

(async () => {
  const errs = [];
  await walk({ tag: 'a phone upright (390 x 844)', plant: !ARGS.includes('--no-plant') }, errs);
  await walk({ tag: 'his glass (390 x 664)', vp: { width: 390, height: 664 } }, errs);
  await walk({ tag: 'a phone on its side (844 x 390)', side: true }, errs);
  if (!ARGS.includes('--no-laptop')) await walk({ tag: 'a cheap laptop (1366 x 768)', laptop: true }, errs);
  ok('C7 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\nONE COMPARE IN THE SHOP: ' + pass + ' ok, ' + fail + ' failed  (pictures: ' + TMP + ')');
  process.exit(fail ? 1 : 0);
})();
