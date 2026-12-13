#!/usr/bin/env node
/* ============================================================================
   THE SHOP IS ONE FIXED SCREEN  (STORE THREE, 12/13/26; VAMILY rule 625(a)(b)(c)(d), rule 583; ask rows 1099 and 1125)

   PAOLO 12/13, his screenshot of Bishop Rucker, the smith (records/paolo_screens/BOHEMIA_PAOLO_THE_COMPARE_PUSHED_OFF_THE_BOTTOM_12_13_26.png):
   'At the bottom, I can tell that's where you have the comparison of the current weapons and armor for our team. But it just keeps
   getting pushed down more and more to the bottom. The more items I have in my shit and the more items that the store has in their
   shit... we can have some scrolling elements.' PAOLO 12/12: 'I'm trying to sell an item, and then I click it, and then like it slides
   back to the top of the list. Bro, I should just be able to easily double click everything.'
   MEASURED BEFORE (the demo, the first town's smith, a shelf of 34): upright 390 x 844 the compare was 5 px tall at the very foot, its
   words under the glass, with a bag of 8, 20 and 36; on its side 844 x 390 the shelf, BUY IT and the headers drew over each other and
   the bag fell off the bottom (records/BOHEMIA_STORE_THREE_THE_SHOP_IS_ONE_FIXED_SCREEN_12_13_26.md, records/target/store_three/before_*).

   THE REAL SURFACE: the demo on the published tree (tools/bohemia_eyes_stranger_kit.js), a new game to the first town, its smith (and its
   kennel, the same shop), REAL taps, at a phone upright (390 x 844), his glass in Safari (390 x 664), a phone on its side (844 x 390),
   a cheap laptop (1366 x 768, a mouse) and his widescreen laptop (1920 x 1080, standing screen law 17). The shelf and the bag are filled where the shop keeps them (S.stock, S.stash), said.
     F1 THE COMPARE IS ON THE GLASS: a shelf of 34 and a bag of 36, the compare band and every key in it wholly inside the glass and
        the sheet, a piece picked or not
     F2 IT NEVER MOVES: the band's box the same within a pixel for a shelf of 8 and a bag of 2, a shelf of 34 and a bag of 8, 20 and 36,
        and with a piece picked
     F3 THE PAGE NEVER SCROLLS: the sheet, its body and the frame hold what they show (the shelf and the bag scroll in their own boxes)
     F4 TWO BOXES THAT SCROLL: the shelf and the bag each in its own box, both on the glass, each holding more than it shows when full
     F5 ONE TAP PICKS: a tap on a bag piece lights it and fills the compare; nothing sold, nothing moved
     F6 A DOUBLE TAP SELLS, AND THE LIST STAYS (625(a)(b)): the bag scrolled down by a real finger (the mouse's wheel on the laptop), two
        sales in a row, each one double tap: the piece gone, the purse up, no sheet, the bag's box exactly where his thumb left it, the
        next piece in the sold one's place
     F7 A DOUBLE TAP BUYS: the shelf scrolled down, one double tap on a piece: bought (in the bag or on the man), the shelf's box where it was
     F8 A KEEP ASKS ONCE: a piece he marked KEEP: the first double tap only asks, the second sells
     F9 THE KENNEL IS THE SAME SHOP (upright): its compare in the same band, on the glass
     F10 nothing threw
   PLANTED (upright): the fixed layout's style taken off, F1 or F2 goes red.
   node gates/the_shop_is_one_fixed_screen_gate.js [--shots DIR] [--no-laptop] [--no-plant] [--only up|glass|side|laptop|wide]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const K = require(path.join(ROOT, 'tools', 'bohemia_eyes_stranger_kit.js'));
const ARGS = process.argv.slice(2);
const SHOTS = ARGS.includes('--shots') ? ARGS[ARGS.indexOf('--shots') + 1] : null;
const ONLY = ARGS.includes('--only') ? ARGS[ARGS.indexOf('--only') + 1] : null;
const TMP = SHOTS || fs.mkdtempSync(path.join(os.tmpdir(), 'shop_fixed_'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 400) + ']' : '')); return c; };

/* the shop's shelf and bag, filled where the shop keeps them; a bag of n pieces the smith buys */
const FILL = (a) => {
  const S = BohemiaSettlement.state, k = a.k;
  const pool = [].concat(S.stock.smith || [], S.stock.arms || [], S.stock.armourer || []).filter(x => x && !x.yours);
  const clone = (x, i, tag) => Object.assign(JSON.parse(JSON.stringify(x)), { gateFill: tag + i, keep: undefined, looted: false });
  if (a.shelf != null) { const base = (S.stock[k] || []).filter(x => !x.gateFill); const shelf = base.slice(0, a.shelf); for (let i = 0; shelf.length < a.shelf && pool.length; i++) shelf.push(clone(pool[i % pool.length], i, 'sh')); S.stock[k] = shelf; S.shelfOrder = {}; }
  if (a.bag != null) { const weap = pool.filter(x => x.kind === 'weapon'); const src = weap.length ? weap : pool; S.stash.length = 0; for (let i = 0; i < a.bag && src.length; i++) S.stash.push(clone(src[(i * 5 + 1) % src.length], i, 'bg')); }
  try { BohemiaPurse.credit(S.purse, 'electricity', 50000, 'gate:store3', S.place.name, S.day); } catch (e) {}
  return { shelf: (S.stock[k] || []).length, bag: S.stash.length };
};
/* what the shop's sheet shows, in the town frame's own pixels */
const READ = () => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(v => Math.round(v)); };
  const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
  const sh = document.getElementById('sheet'), sb = document.getElementById('sbody'), band = document.getElementById('shopband'), strip = document.getElementById('shopstrip');
  const SB = R(sh), W = innerWidth, H = innerHeight, glass = SB ? [Math.max(0, SB[0]), Math.max(0, SB[1]), Math.min(W, SB[2]), Math.min(H, SB[3])] : [0, 0, W, H];
  const inG = r => !!r && r[0] >= glass[0] - 1 && r[1] >= glass[1] - 1 && r[2] <= glass[2] + 1 && r[3] <= glass[3] + 1;
  const keys = [...document.querySelectorAll('#shopstrip .ss-acts > .act')].filter(vis).filter(e => !e.dataset.dim);
  const keysOut = keys.filter(e => !inG(R(e))).map(e => (e.textContent || '').trim().slice(0, 24));
  const box = id => { const e = document.getElementById(id); if (!e) return null; const cs = getComputedStyle(e); return { r: R(e), t: Math.round(e.scrollTop), max: e.scrollHeight - e.clientHeight, moves: /(auto|scroll)/.test(cs.overflowY), inG: inG(R(e)) }; };
  const se = document.scrollingElement || document.documentElement;
  const S = BohemiaSettlement.state;
  return { open: S.open, fixed: !!document.getElementById('shopbox'), band: R(band), bandIn: inG(R(band)), stripIn: inG(R(strip)), rest: !!strip && strip.classList.contains('sx-rest'), keys: keys.length, keysOut,
    sheetScroll: sh ? sh.scrollHeight - sh.clientHeight : -1, bodyScroll: sb ? sb.scrollHeight - sb.clientHeight : -1, pageScroll: se.scrollHeight - innerHeight, sheetTop: sh ? sh.scrollTop : 0,
    shelf: box('shelfbox'), bag: box('bagbox'), sel: S.shopSel ? (S.shopSel.it.gateFill || S.shopSel.it.id) : null, said: (document.querySelector('#shopstrip .ss-said') || {}).textContent || '',
    nBag: S.stash.length, glass, W, H };
};
/* the bag's (or the shelf's) pieces wholly in sight inside their box, middle first: [x, y, tag, sells] in the frame's pixels */
const INSIGHT = (id) => {
  const box = document.getElementById(id); if (!box) return [];
  const b = box.getBoundingClientRect();
  return [...box.querySelectorAll('.slot.full')].map(t => { const r = t.getBoundingClientRect(); return { t, r }; })
    .filter(x => x.r.top >= b.top - 0.5 && x.r.bottom <= b.bottom + 0.5 && x.r.width > 4 && !x.t.classList.contains('nosale') && !x.t.classList.contains('gone'))
    .map(x => [Math.round(x.r.left + x.r.width / 2), Math.round(x.r.top + x.r.height / 2), (x.t.__it && (x.t.__it.gateFill || x.t.__it.id)) || '?', +(x.t.dataset.sells || 0), x.t.classList.contains('dear') ? 1 : 0]);
};
const AT = ([x, y]) => { const e = document.elementFromPoint(x, y), t = e && e.closest('.slot'); return t && t.__it ? (t.__it.gateFill || t.__it.id) : null; };

async function walk(o, errsAll) {
  const tag = o.tag; console.log('\n' + tag);
  const k = await K.open({ out: path.join(TMP, tag.replace(/[^a-z0-9]+/gi, '_')), page: 'demo', laptop: !!o.laptop, side: !!o.side, vp: o.vp || null, cpu: 1, world: 'K7QM9X', dpr: 1 });
  const sheetOn = async () => { const s = await k.settle(); if (!s) return null; const on = await s.f.evaluate(() => { const e = document.getElementById('sheet'); return !!e && e.classList.contains('on'); }).catch(() => false); return on ? s : null; };
  const toPage = (s, sc, p) => ({ x: s.b.x + p[0] * sc, y: s.b.y + p[1] * sc });
  const close = async () => { const c = await sheetOn(); if (c) { await k.tapIn(c.f, '#close'); await k.wait(1100); } };
  const openShop = async (key, fill) => {
    let s = await k.settle(); if (fill) await s.f.evaluate(FILL, Object.assign({ k: key === 'dogs' ? 'kennel' : key }, fill));
    const q = await s.f.evaluate((key) => BohemiaSettlement.where(key), key).catch(() => null); if (!q) return null;
    await k.tap({ x: s.b.x + q.x, y: s.b.y + q.y }); await k.until(sheetOn, 12000); await k.wait(1500);
    s = await sheetOn(); if (!s) return null; const iw = await s.f.evaluate(() => innerWidth); s.sc = s.b.width / iw; return s;
  };
  const dbl = async (s, p) => { const P = toPage(s, s.sc, p); if (k.laptop) { await k.page.mouse.click(Math.round(P.x), Math.round(P.y), { clickCount: 1 }); await k.wait(90); await k.page.mouse.click(Math.round(P.x), Math.round(P.y), { clickCount: 2 }); } else { await k.tap(P); await k.wait(110); await k.tap(P); } };
  /* a slow finger up the box (no fling), or the wheel on a laptop */
  const drag = async (s, id, dy) => {
    const r = await s.f.evaluate((id) => { const e = document.getElementById(id), b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }, id);
    const x = (r[0] + r[2]) / 2, y1 = r[3] - 10, P1 = toPage(s, s.sc, [x, y1]);
    if (k.laptop) { await k.page.mouse.move(P1.x, P1.y - 20); await k.page.mouse.wheel(0, dy); await k.wait(600); return; }
    const yb = P1.y - Math.min(dy, (r[3] - r[1] - 20)) * s.sc, steps = 14;
    await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: P1.x, y: P1.y }] });
    for (let j = 1; j <= steps; j++) { await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: P1.x, y: P1.y + (yb - P1.y) * j / steps }] }); await k.wait(24); }
    await k.wait(250); await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await k.wait(600);
  };
  try {
    const d = await k.door(); if (!ok(tag + ': the door reaches the first town', d.inGame)) return;
    await k.wait(2500); await close();
    const s0 = await k.settle(); const order = await s0.f.evaluate(() => BohemiaSettlement.order()).catch(() => []);
    if (!ok(tag + ': the town has a smith (' + order.join(', ') + ')', order.indexOf('smith') >= 0)) return;
    /* F1 F2 F3 F4: the band's box across shelves and bags */
    const bands = [];
    for (const f of [{ shelf: 8, bag: 2 }, { shelf: 34, bag: 8 }, { shelf: 34, bag: 20 }, { shelf: 34, bag: 36 }]) {
      const s = await openShop('smith', f); if (!ok(tag + ': the smith opens (shelf ' + f.shelf + ', bag ' + f.bag + ')', !!s)) continue;
      const r = await s.f.evaluate(READ); r.f = f; r.shot = await k.shot(tag + ' shelf' + f.shelf + ' bag' + f.bag); bands.push(r);
      if (f.bag === 36) {
        const pick = await s.f.evaluate(INSIGHT, 'bagbox'); if (pick.length) { await k.tap(toPage(s, s.sc, pick[0])); await k.wait(900); const rp = await s.f.evaluate(READ); rp.f = { shelf: 34, bag: 36, picked: true }; rp.shot = await k.shot(tag + ' picked'); bands.push(rp); }
      }
      await close();
    }
    const full = bands.filter(b => b.f.shelf === 34);
    full.forEach(b => ok(tag + ' F1 the compare on the glass (shelf ' + b.f.shelf + ', bag ' + b.f.bag + (b.f.picked ? ', a piece picked, ' + b.keys + ' keys' : '') + ': band ' + JSON.stringify(b.band) + ' in ' + JSON.stringify(b.glass) + ')',
      b.fixed && b.bandIn && b.stripIn && b.keysOut.length === 0 && (!b.f.picked || (b.keys >= 1 && !b.rest)), b.keysOut.join(' | ') + ' ' + b.shot));
    const b0 = bands[0] && bands[0].band;
    ok(tag + ' F2 it never moves (' + bands.map(b => (b.f.picked ? 'picked' : b.f.shelf + '/' + b.f.bag) + ' ' + JSON.stringify(b.band)).join(', ') + ')',
      bands.length >= 4 && !!b0 && bands.every(b => b.band && b.band.every((v, i) => Math.abs(v - b0[i]) <= 1)));
    ok(tag + ' F3 the page never scrolls (sheet ' + bands.map(b => b.sheetScroll).join('/') + ', body ' + bands.map(b => b.bodyScroll).join('/') + ', frame ' + bands.map(b => b.pageScroll).join('/') + ' px past what they show)',
      bands.length >= 4 && bands.every(b => b.sheetScroll <= 1 && b.bodyScroll <= 1 && b.pageScroll <= 1 && b.sheetTop === 0));
    const big = bands.find(b => b.f.bag === 36 && !b.f.picked);
    /* a box that holds every piece in sight (a laptop's glass) has nothing to scroll; a box that does not, scrolls inside itself */
    ok(tag + ' F4 the shelf and the bag each in its own box that scrolls when it must, both on the glass (shelf ' + (big && big.shelf && big.shelf.max) + ' px more, bag ' + (big && big.bag && big.bag.max) + ' px more)',
      !!big && !!big.shelf && !!big.bag && big.shelf.moves && big.bag.moves && big.shelf.inG && big.bag.inG);
    /* F5 F6: one tap picks; two sales in a row by double tap, the bag scrolled down */
    {
      let s = await openShop('smith', { shelf: 34, bag: 36 });
      await drag(s, 'bagbox', 120);
      let r0 = await s.f.evaluate(READ);
      if (!r0.bag || r0.bag.t < 20) { await drag(s, 'bagbox', 120); r0 = await s.f.evaluate(READ); }
      const moved = !!r0.bag && (r0.bag.t >= 20 || r0.bag.max <= 1);
      ok(tag + ' the bag scrolled down by a ' + (k.laptop ? 'wheel turn' : 'real finger') + ' (' + (r0.bag && r0.bag.t) + ' px' + (r0.bag && r0.bag.max <= 1 ? ', every piece already in sight' : '') + ')', moved);
      const seen = await s.f.evaluate(INSIGHT, 'bagbox');
      const tgt = seen[Math.min(seen.length - 1, Math.floor(seen.length / 2))];
      if (ok(tag + ' a piece of his in sight in the scrolled bag (' + seen.length + ')', !!tgt)) {
        await k.tap(toPage(s, s.sc, tgt)); await k.wait(700);
        const r1 = await s.f.evaluate(READ);
        ok(tag + ' F5 one tap picks it (' + r1.sel + ', the compare filled, ' + r1.nBag + ' in the bag, the bag at ' + (r1.bag && r1.bag.t) + ')', r1.sel === tgt[2] && !r1.rest && r1.nBag === r0.nBag && !!r1.bag && Math.abs(r1.bag.t - r0.bag.t) <= 1);
        await k.wait(700);
        for (let n = 1; n <= 2; n++) {
          s = await sheetOn(); s.sc = s.b.width / (await s.f.evaluate(() => innerWidth));
          const before = await s.f.evaluate(READ), bats0 = await s.f.evaluate(() => BohemiaSettlement.bats());
          const list = await s.f.evaluate(INSIGHT, 'bagbox'); const t = list[Math.min(list.length - 1, Math.floor(list.length / 2))];
          if (!ok(tag + ' sale ' + n + ': a piece in sight (' + list.length + ')', !!t)) break;
          const nextTag = await s.f.evaluate(([tg]) => { const all = [...document.querySelectorAll('#bagbox .slot.full')].map(x => x.__it && (x.__it.gateFill || x.__it.id)); const i = all.indexOf(tg); return i >= 0 ? all[i + 1] || null : null; }, [t[2]]);
          await dbl(s, t); await k.wait(1300);
          s = await sheetOn(); const after = s ? await s.f.evaluate(READ) : null, bats1 = s ? await s.f.evaluate(() => BohemiaSettlement.bats()) : 0;
          const there = s ? await s.f.evaluate(AT, [t[0], t[1]]) : null;
          const gone = s ? await s.f.evaluate((tg) => !BohemiaSettlement.state.stash.some(x => (x.gateFill || x.id) === tg), t[2]) : false;
          const sh = await k.shot(tag + ' sale ' + n);
          ok(tag + ' F6 sale ' + n + ': one double tap sold ' + t[2] + ' (' + before.nBag + ' -> ' + (after && after.nBag) + ' pieces, ' + bats0 + ' -> ' + bats1 + ' batteries, "' + ((after && after.said) || '').slice(0, 40) + '")',
            !!after && gone && after.nBag === before.nBag - 1 && bats1 > bats0 && after.fixed && after.open === 'smith', sh);
          ok(tag + ' F6 sale ' + n + ': the bag stays where his thumb left it (' + before.bag.t + ' -> ' + (after && after.bag && after.bag.t) + ' px) and ' + (nextTag || 'the next piece') + ' slid into its place (' + there + ')',
            !!after && !!after.bag && Math.abs(after.bag.t - before.bag.t) <= 2 && (!nextTag || there === nextTag), 'the band ' + JSON.stringify(after && after.band));
        }
      }
      await close();
    }
    /* F7: a double tap buys, the shelf scrolled down */
    {
      let s = await openShop('smith', { shelf: 34, bag: 4 });
      await drag(s, 'shelfbox', 110);
      const r0 = await s.f.evaluate(READ);
      const list = (await s.f.evaluate(INSIGHT, 'shelfbox')).filter(x => !x[4]); const t = list[Math.floor(list.length / 2)];
      if (ok(tag + ' the shelf scrolled down (' + (r0.shelf && r0.shelf.t) + ' px' + (r0.shelf && r0.shelf.max <= 1 ? ', every piece already in sight' : '') + '), a piece in sight (' + list.length + ')', !!t && !!r0.shelf && (r0.shelf.t >= 20 || r0.shelf.max <= 1))) {
        const was = await s.f.evaluate(() => ({ bag: BohemiaSettlement.state.stash.length, bats: BohemiaSettlement.bats() }));
        await dbl(s, t); await k.wait(1300); s = await sheetOn();
        const r1 = s ? await s.f.evaluate(READ) : null, now = s ? await s.f.evaluate((tg) => ({ bag: BohemiaSettlement.state.stash.length, bats: BohemiaSettlement.bats(), onShelf: (BohemiaSettlement.state.stock.smith || []).some(x => (x.gateFill || x.id) === tg) }), t[2]) : null;
        const sh = await k.shot(tag + ' bought');
        ok(tag + ' F7 one double tap bought ' + t[2] + ' (' + was.bats + ' -> ' + (now && now.bats) + ' batteries; the bag ' + was.bag + ' -> ' + (now && now.bag) + '; ' + ((r1 && r1.said) || '').slice(0, 50) + ')',
          !!now && now.bats < was.bats && !now.onShelf && !!r1 && r1.fixed, sh);
        ok(tag + ' F7 the shelf stays where his thumb left it (' + r0.shelf.t + ' -> ' + (r1 && r1.shelf && r1.shelf.t) + ' px)', !!r1 && !!r1.shelf && Math.abs(r1.shelf.t - r0.shelf.t) <= 2);
      }
      await close();
    }
    /* F8: a piece he marked KEEP asks once */
    {
      let s = await openShop('smith', { shelf: 20, bag: 6 });
      await s.f.evaluate(() => { BohemiaSettlement.state.stash.forEach(x => { x.keep = true; }); });
      await close(); s = await openShop('smith', null);
      const t = (await s.f.evaluate(INSIGHT, 'bagbox'))[0];
      if (ok(tag + ' a KEEP piece in sight', !!t)) {
        const n0 = await s.f.evaluate(() => BohemiaSettlement.state.stash.length);
        await dbl(s, t); await k.wait(1000); const r1 = await s.f.evaluate(READ);
        await k.wait(600); s = await sheetOn(); s.sc = s.b.width / (await s.f.evaluate(() => innerWidth));
        const t2 = (await s.f.evaluate(INSIGHT, 'bagbox')).find(x => x[2] === t[2]) || t;
        await dbl(s, t2); await k.wait(1300); s = await sheetOn(); const n2 = s ? await s.f.evaluate(() => BohemiaSettlement.state.stash.length) : -1;
        ok(tag + ' F8 a KEEP asks once (first double tap: ' + n0 + ' -> ' + r1.nBag + ' pieces, "' + r1.said.slice(0, 48) + '"; second: ' + n2 + ')', r1.nBag === n0 && /KEEP/.test(r1.said) && n2 === n0 - 1);
      }
      await close();
    }
    /* F9: the kennel is the same shop */
    if (o.kennel && order.indexOf('dogs') >= 0) {
      const s = await openShop('dogs', { bag: 12 }); const r = s ? await s.f.evaluate(READ) : null; const sh = await k.shot(tag + ' the kennel');
      ok(tag + ' F9 the kennel is the same fixed shop (' + (r && r.open) + ', band ' + JSON.stringify(r && r.band) + ', the sheet ' + (r && r.sheetScroll) + ' px past)', !!r && r.fixed && r.bandIn && r.sheetScroll <= 1, sh);
      await close();
    }
    /* PLANTED: the fixed layout's style off: F1 or F2 goes red */
    if (o.plant) {
      const s = await openShop('smith', { shelf: 34, bag: 36 });
      await s.f.evaluate(() => { const e = document.getElementById('store3-css'); if (e) e.disabled = true; });
      await k.wait(1500); const r = await s.f.evaluate(READ);
      const red = !(r.bandIn && r.stripIn) || (!!b0 && !r.band.every((v, i) => Math.abs(v - b0[i]) <= 1)) || r.sheetScroll > 1;
      ok(tag + ' PLANTED: the fixed layout off, the compare leaves its place or the glass (band ' + JSON.stringify(r.band) + ', in ' + r.bandIn + ', the sheet ' + r.sheetScroll + ' px past)', red, await k.shot(tag + ' planted'));
      await s.f.evaluate(() => { const e = document.getElementById('store3-css'); if (e) e.disabled = false; });
    }
  } catch (e) { ok(tag + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  const fin = await k.finish(); errsAll.push(...fin.errs.map(e => tag + ': ' + (e.e || e)));
}

(async () => {
  const errs = [];
  const W = [
    { key: 'up', tag: 'a phone upright (390 x 844)', plant: !ARGS.includes('--no-plant'), kennel: true },
    { key: 'glass', tag: 'his glass (390 x 664)', vp: { width: 390, height: 664 } },
    { key: 'side', tag: 'a phone on its side (844 x 390)', side: true },
    { key: 'laptop', tag: 'a cheap laptop (1366 x 768, a mouse)', laptop: true },
    { key: 'wide', tag: 'his widescreen laptop (1920 x 1080, a mouse)', laptop: true, vp: { width: 1920, height: 1080 } }   /* standing screen law 17 (Paolo 12/13) */
  ].filter(w => (!ONLY || w.key === ONLY) && !(w.laptop && ARGS.includes('--no-laptop')));
  for (const w of W) await walk(w, errs);
  ok('F10 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\nTHE SHOP IS ONE FIXED SCREEN: ' + pass + ' ok, ' + fail + ' failed  (pictures: ' + TMP + ')');
  process.exit(fail ? 1 : 0);
})();
