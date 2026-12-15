#!/usr/bin/env node
/* ==========================================================================
   HIS PLACE, LAID OUT LIKE THE TOWNS  (HOME BASE 6, 11/29/26, VAMILY rule 498, ask row 802)

   PAOLO 11/29: 'my custom sideways settlements still suck, you have to learn how you did the other regular settlements.'
   MEASURED BEFORE, the demo sideways (844 x 310 of glass; records/BOHEMIA_HOME_BASE_LIKE_THE_TOWNS_11_29_26.md): a town's picture
   covers the glass and the phone stands over its edge; a sheet lies along the bottom and the picture stays above it, aimed at the
   building (the hall's sheet 206 px, the picture 104 px above it). His place: the footage stood in the left 551 px with 293 px of black
   on the phone's side; a tap on a plot opened a 237 px desk and the footage went into the 12 px BESIDE it (black above the sheet).

   ON THE DEMO, a new game, his place planted with a garden:
     T1  A TOWN (the nearest regular town, the hall by a real tap): its sheet's height and the picture above it, measured live
     L1  SIDEWAYS, HIS PLACE ARRIVED: the footage covers the glass like a town's picture (no black), every plot's middle on the glass
         and under no phone or panel (what is at that point is the screen itself); P1 PLANTED: the old fit (551 px wide) reads red
     L2  SIDEWAYS, A REAL TAP ON A PLOT OPENS BUILD: the sheet at most 70 percent of the glass (a town's hall: 206 px at
         Blues, 286 at Church), along the bottom; the footage stands above it, the glass's whole width, the tapped plot in it; nothing in the sheet scrolls; every build
         row a thumb tall (44 px) and on the glass; P2 PLANTED: the old 12 px beside the 237 px sheet reads red
     L3  UPRIGHT STAYS AS IT WAS (rule 498(c)): the footage whole (fitted, not covered), the desk stacked (the man's line, what the
         place can do, A NIGHT), the footage above the sheet; P3 PLANTED: the sideways band upright reads red
   Run: node gates/his_place_like_the_towns_gate.js [--only phone_landscape|phone_portrait]
   ========================================================================== */
'use strict';
const DESK = require(require('path').join(__dirname, '../tools/bohemia_home_desk.js'));
const path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 900) + ']' : '')); };
const done = () => { console.log('HIS PLACE, LAID OUT LIKE THE TOWNS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const PROFS = ['phone_landscape', 'phone_portrait'].filter(p => !arg('--only') || p === arg('--only'));
const covers = (v, g) => v.X <= 0.5 && v.Y <= 0.5 && v.X + v.W >= g.W - 0.5 && v.Y + v.H >= g.H - 0.5;
const above = (v, s, g) => v.W >= g.W - 1 && v.Y <= 0.5 && Math.abs(v.Y + v.H - s.top) <= 2 && v.H >= 60;
(async () => {
  for (const prof of PROFS) {
    console.log('ON THE DEMO, ' + prof);
    const side = prof === 'phone_landscape';
    const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr;
    for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap)).catch(() => false)) break; await P.waitForTimeout(250); }
    const settle = async (home) => { let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(h => { try { return BohemiaSettlement.ready() && (!h || (!!(window.__HOME_FEED && window.__HOME_FEED.on) && !!window.__HOME_PLOTS_DRAWN())); } catch (e) { return false; } }, home).catch(() => false)) { fr = x; break; } }
      if (fr) { for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); } await P.waitForTimeout(2500); } return fr; };
    const sheetOf = fr => fr.evaluate(() => { const s = document.getElementById('sheet'), r = s.getBoundingClientRect(), g = document.getElementById('cv').getBoundingClientRect(), b = document.getElementById('sbody');
      return { top: r.top - g.top, h: r.height, gH: g.height, gW: g.width, scroll: [s.scrollHeight, s.clientHeight, b.scrollHeight, b.clientHeight], open: BohemiaSettlement.state.open }; });
    let town = null;
    if (side) {
      const tn = await F.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(); let best = null; Object.keys(bs).forEach(n => { const q = Math.hypot(bs[n].x - city.x, bs[n].y - city.y); if (!best || q < best.q) best = { n, q }; }); const n = best.n, t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); return n; });
      const fr = await settle(false);
      if (fr) { const fb = await (await fr.frameElement()).boundingBox(); const w = await fr.evaluate(() => { const x = BohemiaSettlement.where('hall'); return x ? [x.x, x.y] : null; });
        if (w) { await P.touchscreen.tap(fb.x + w[0], fb.y + w[1]); await P.waitForTimeout(1600); } town = await sheetOf(fr); }
      ok('T1 A TOWN (' + tn + ', the hall by a real tap): its sheet ' + (town ? Math.round(town.h) + ' px of ' + Math.round(town.gH) + ', the picture ' + Math.round(town.top) + ' px above it' : 'did not open'), !!town && town.open === 'hall', JSON.stringify(town));   /* measured, never judged: a busy hall takes what it needs (Blues 206 px, Church 286) */
    }
    await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
      for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 30; wagonPut(w); BohemiaHomeMap.placeBuild('garden'); DAY.day = 3; BohemiaHomeMap.goIn(); });
    const fr = await settle(true);
    if (!fr) { ok('his place opened by the map\'s own door', false); await d.close(); continue; }
    const fb = await (await fr.frameElement()).boundingBox();
    const glass = await fr.evaluate(() => { const r = document.getElementById('cv').getBoundingClientRect(); return { W: r.width, H: r.height }; });
    const v1 = await fr.evaluate(() => window.__HOME_FEED_VIEW());
    if (side) {
      const plots = []; for (let n = 1; n <= 12; n++) { const p = await fr.evaluate(n => window.__HOME_PLOT_AT(n), n); if (!p) { plots.push({ n, off: true }); continue; }
        const at = await P.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + (e.id ? '#' + e.id : '') : null; }, [fb.x + p.x, fb.y + p.y]);
        const inner = await fr.evaluate(p => { const e = document.elementFromPoint(p.x, p.y); return e ? e.id : null; }, p);
        plots.push({ n, x: Math.round(p.x), y: Math.round(p.y), at, inner }); }
      const free = plots.filter(p => !p.off && p.x >= 0 && p.x <= glass.W && p.y >= 0 && p.y <= glass.H && /^IFRAME/.test(p.at || '') && p.inner === 'hfeed');
      ok('L1 SIDEWAYS, HIS PLACE ARRIVED: the footage ' + Math.round(v1.W) + ' x ' + Math.round(v1.H) + ' at ' + Math.round(v1.X) + ',' + Math.round(v1.Y) + ' on a glass of ' + Math.round(glass.W) + ' x ' + Math.round(glass.H) + ' (covers it, as a town\'s picture does); ' + free.length + ' of 12 plot middles on the glass under nothing',
         covers(v1, glass) && free.length === 12, JSON.stringify({ v1, plots }));
      ok('P1 planted: the old fit (551 px wide, black on the phone\'s side) reads red on L1', !covers({ X: 0, Y: 0, W: 551, H: 310 }, glass));
      /* RE-AIMED 12/15 by YOUR PLACE TWO (VAMILY rule 652): an EMPTY plot of his (a new place owns the near row and one lot behind it, where his people
         sleep), never a locked one or the tents */
      const p6 = await fr.evaluate(() => { const Y = window.__YP2 ? window.__YP2() : null; for (const n of [6, 7, 5, 8, 10, 2, 3, 1, 4]) { const p = window.__HOME_PLOT_AT(n); if (p && p.empty && (!Y || Y.owned.indexOf(n) >= 0)) { const e = document.elementFromPoint(p.x, p.y); if (e && e.id === 'hfeed') return Object.assign({ n }, p); } } return null; });
      await P.touchscreen.tap(fb.x + p6.x, fb.y + p6.y); await P.waitForTimeout(1800); await DESK.more(P, fr);   /* AMENDED HOME BASE 7 12/4 (plan G): the whole desk is a tap on MORE */
      const s2 = await sheetOf(fr), v2 = await fr.evaluate(() => window.__HOME_FEED_VIEW()), pl = await fr.evaluate(n => window.__HOME_PLOT_AT(n), p6.n);
      const rows = await fr.evaluate(() => [...document.querySelectorAll('#sbody .act[data-build], #sbody .act[data-place]')].map(e => { const r = e.getBoundingClientRect(); return [e.dataset.build || e.dataset.place, Math.round(r.height), Math.round(r.top), Math.round(r.bottom)]; }));
      const capH = glass.H * .7, noScroll = s2.scroll[0] <= s2.scroll[1] + 1 && s2.scroll[2] <= s2.scroll[3] + 1;
      /* RE-AIMED 12/13 by HOME BASE THIRTEEN (VAMILY rule 633(a): one plan): the desk is three builds, not the old twelve-plus grid */
      const l2 = (s, v) => s.open === 'build' && s.h <= capH && above(v, s, glass) && !!pl && pl.y < s.top && pl.y > 0 && noScroll && rows.length >= 1 && rows.length <= 3 && rows.every(r => r[1] >= 44 && r[3] <= glass.H + 1);
      ok('L2 SIDEWAYS, A REAL TAP ON PLOT ' + p6.n + ' OPENS BUILD: the sheet ' + Math.round(s2.h) + ' px (the town\'s hall ' + (town ? Math.round(town.h) : '?') + ', at most ' + Math.round(capH) + '), the footage ' + Math.round(v2.W) + ' x ' + Math.round(v2.H) + ' above it with plot ' + p6.n + ' at y ' + (pl ? Math.round(pl.y) : '?') + '; scrolls ' + (noScroll ? 'nothing' : JSON.stringify(s2.scroll)) + '; ' + rows.length + ' rows, the shortest ' + Math.min(...rows.map(r => r[1])) + ' px',
         l2(s2, v2), JSON.stringify({ s2, v2, pl, rows }));
      ok('P2 planted: the old 12 px beside a 237 px sheet reads red on L2', !l2(Object.assign({}, s2, { h: 237, top: 73 }), { X: 832, Y: 0, W: 12, H: 310 }));
    } else {
      /* RE-AIMED 12/13 by YOUR PLACE ONE (VAMILY rule 645(a), his 11/16 'some intimate shit... like security cameras'): upright the camera opens
         close on his yard (1.6x or more) and covers the glass, never letterboxed (it was the whole picture fitted, 1x, the lamp head and the sky
         a third of it) */
      const whole = v1.X <= .5 && v1.Y <= .5 && v1.X + v1.W >= glass.W - .5 && v1.Y + v1.H >= glass.H - .5 && v1.z >= 1.55;
      const p6 = await fr.evaluate(() => { const Y = window.__YP2 ? window.__YP2() : null; for (const n of [6, 7, 5, 8, 2, 3, 1, 4]) { const p = window.__HOME_PLOT_AT(n); if (p && p.empty && (!Y || Y.owned.indexOf(n) >= 0)) return p; } return window.__HOME_PLOT_AT(6); });   /* RE-AIMED 12/15 by YOUR PLACE TWO: an empty plot of his */
      await P.touchscreen.tap(fb.x + p6.x, fb.y + p6.y); await P.waitForTimeout(1800); await DESK.more(P, fr);   /* AMENDED HOME BASE 7 12/4 (plan G): the whole desk is a tap on MORE */
      const s3 = await sheetOf(fr), v3 = await fr.evaluate(() => window.__HOME_FEED_VIEW());
      const kids = await fr.evaluate(() => { const b = document.getElementById('sbody'); const t = q => { const e = b.querySelector(':scope>' + q); return e ? Math.round(e.getBoundingClientRect().top) : null; }; return { who: t('.who:not(.yp2say)'), first: t('.yp2say'), can: t('.hplanrow'), desk: t('.hdesk'), earned: t('.hearned'), acts: t('.acts') }; });   /* RE-AIMED 12/15 by YOUR PLACE TWO (rule 652(c)): the one line the first strip carries ('Pick what we build here.') is not a mouth's paragraph */
      /* RE-AIMED 12/13 by HOME BASE THIRTEEN (rule 633(a)): the chip row, the night box and N OF M OPEN are cut from the desk: his own mouth, then the plan */
      /* RE-AIMED 12/13 by YOUR PLACE ONE (VAMILY rule 645(b)(e)): the desk is one strip of pictures (no mouth's paragraph over it): the
         strip, nothing else (it was his own mouth, then the plan) */
      const stacked = k => k.acts != null && k.who == null && k.can == null && k.desk == null && k.earned == null;
      ok('L3 UPRIGHT AS IT WAS: the footage whole (' + Math.round(v1.W) + ' x ' + Math.round(v1.H) + ', fitted, not covered), BUILD on plot 6: the desk stacked (' + JSON.stringify(kids) + '), the footage above the sheet (' + Math.round(v3.H) + ' px over ' + Math.round(s3.top) + ')',
         whole && stacked(kids) && s3.open === 'build' && v3.Y + v3.H <= s3.top + 2, JSON.stringify({ v1, kids, v3, s3 }));
      ok('P3 planted: the old desk back (the night box under the mouth) reads red on L3', !stacked(Object.assign({}, kids, { desk: (kids.who || 0) + 10 })) && !stacked(Object.assign({}, kids, { who: (kids.acts || 0) - 40 })));
    }
    await P.screenshot({ path: path.join(require('os').tmpdir(), 'hb6_like_towns_' + prof + '.png') });
    await d.close();
  }
  done();
})().catch(e => { console.error(e); process.exit(1); });
