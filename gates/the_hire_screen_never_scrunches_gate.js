/* ==========================================================================
   THE HIRE SCREEN NEVER SCRUNCHES  (UI TWELVE, 12/6/26, VAMILY rule 558; ask row 982)

   PAOLO 12/6: 'often when I'm recruiting people, and then there's quite a bit of people, the UI is so fucked up with the stars and
   the shit. It's so fucking ugly, bro. It gets scrunched down and it looks broken and it's just terrible.'

   MEASURED BEFORE (main 1b34515c7, the fullest hall: a fortress, the fair's cards, the recruiter in camp, eleven men): the town's
   fitter stepped the hall to its last step and UI FOUR's squeeze on top, every row 48 px, the stars 5 px marks stacked over the
   numbers, 'CEILI' cut; on a laptop the eight squeezed beside the face. Record and design:
   records/BOHEMIA_UI_TWELVE_THE_HIRE_SCREEN_NEVER_SCRUNCHES_12_6_26.md (rule 556).

   ON THE REAL SURFACE: the demo, through the title, the town opened the game's way, then the fullest hall the game deals at the
   fortress (whichever day deals the most men), the hall tapped with a real finger or mouse; on a phone upright (390 x 844) and a
   cheap laptop (1366 x 768):
     R1 every man is a row and every row is THE SET ROW (BohemiaNoScroll.HIRE_ROW): none shorter or taller by more than a pixel
     R2 every star is the kit's 7 px, no star overlaps another, each sits on its own stat's row before its number (rule 616, re-aimed 12/12) and inside its column
     R3 nothing on a row is cut: the name and the three set lines each whole in their own box
     R4 the list is the hall's one moving box (data-hirelist) and moves only when it is long; nothing else on the glass scrolls (the
        no-scroll sweep, rule 558's exception named); moved to its end by a real wheel or swipe, the last man's HIRE is on the glass
        and it is what a finger there presses
     R5 nothing under the phone: no row, star or HIRE the list shows overlaps the phone's box (rule 542), at rest and at the end
     R6 a small hall (a camp's few men) is the same set row, all of them on the glass, and its list does not move
     R7 every man's head is the ONE picker's cell (rule 547(b): BohemiaManPicker.cell, the crew screen's square, his face and his first
        name on the tag) at the picker's own size at that screen (46, 52, 72), a picture and not a press
     E  nothing threw
   P  PLANTED (the settlement screen alone, the same fullest hall): the old squeeze put back (the last step's grid, UI 9's 5 px stacked
      marks): R1 and R2 go red.
   node gates/the_hire_screen_never_scrunches_gate.js [--only phone_portrait|laptop] [--plant]
   ========================================================================== */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const NS = require(path.join(ROOT, 'tools/bohemia_no_scroll.js'));
const T = require(path.join(ROOT, 'tools/bohemia_ui_company_screen_count.js'));
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 400) + ']' : '')); return g; };
const ONLY = (() => { const i = process.argv.indexOf('--only'); return i > 0 ? process.argv[i + 1] : null; })();
const PROFS = ['phone_portrait', 'laptop'].filter(p => !ONLY || p === ONLY);
const FAIR = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/settlement_traits.json'), 'utf8')).traits.filter(t => t && t.recruits_mult > 1).map(t => t.id);

/* the hall as it lies on the glass, read in the town's own frame */
const READ = () => {
  const sh = document.getElementById('sheet'), list = sh.querySelector('#sbody > .acts'), rows = [...sh.querySelectorAll('#sbody .hire')];
  const R = e => { const q = e.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom, w: q.width, h: q.height }; };
  const lr = list ? R(list) : null, SET = (window.BohemiaNoScroll && BohemiaNoScroll.HIRE_ROW) || 0;
  const zoom = (document.getElementById('sbody') || {}).currentCSSZoom || 1;
  const out = { n: rows.length, set: SET, zoom, list: lr, hirelist: !!(list && list.getAttribute('data-hirelist')), moves: !!list && list.scrollHeight > list.clientHeight + 1,
    sheetMoves: sh.scrollHeight > sh.clientHeight + 1 && !/hidden|clip/.test(getComputedStyle(sh).overflowY), cls: sh.className, rows: [] };
  rows.forEach(h => {
    const hr = R(h), cut = [], stars = [], bad = [];
    h.querySelectorAll('.nm, .ns-hl > div').forEach(x => { if (x.scrollWidth > x.clientWidth + 1) cut.push((x.className || 'nm') + ' "' + x.textContent.trim().slice(0, 26) + '" ' + x.scrollWidth + '/' + x.clientWidth); });
    h.querySelectorAll('.hstats span.bst-row').forEach(sr => { const col = R(sr), num = sr.querySelector('.bst-n'), nr = num ? R(num) : null;
      sr.querySelectorAll('.bmstar').forEach(s => { const q = R(s); stars.push(q);
        if (Math.abs(q.w - 7 * zoom) > 0.6 || Math.abs(q.h - 7 * zoom) > 0.6) bad.push('a star ' + q.w.toFixed(1) + 'x' + q.h.toFixed(1));
        /* RE-AIMED 12/12 BY STATS ONE (VAMILY rule 616, newest date wins): a man's stars sit ON their stat's row, before its number */
        if (q.t < col.t - 0.6 || q.b > col.b + 0.6 || (nr && q.r > nr.l + 0.6)) bad.push('a star not on its row before its number (' + sr.dataset.stat + ')');
        if (q.l < col.l - 0.6 || q.r > col.r + 0.6) bad.push('a star out of its column (' + sr.dataset.stat + ')'); }); });
    let over = 0; for (let i = 0; i < stars.length; i++) for (let j = i + 1; j < stars.length; j++) { const a = stars[i], c = stars[j];
      if (Math.min(a.r, c.r) - Math.max(a.l, c.l) > 0.5 && Math.min(a.b, c.b) - Math.max(a.t, c.t) > 0.5) over++; }
    const bt = h.querySelector(':scope > .act'), br = bt ? R(bt) : null;
    const cl = h.querySelector('.hhead > .bm-mp.hcell .cell.full'), ln = cl && cl.parentElement, cw = ln ? parseFloat(getComputedStyle(ln).getPropertyValue('--cw')) * zoom : 0, cr = cl ? R(cl) : null;
    const head = cl ? { w: cr.w, cw, press: cl.hasAttribute('role') || cl.hasAttribute('data-pick'), face: !!cl.querySelector('canvas.head.face'), tag: !!cl.querySelector('b') } : null;
    out.rows.push({ name: (h.querySelector('.nm') || {}).textContent || '?', h: hr.h, box: hr, cut, nstars: stars.length, overlap: over, bad, hire: br, head });
  });
  return out;
};

async function townFrame(d) {
  const P = d.page;
  const townUp = async () => { for (const x of P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && !BohemiaSettlement.camp().camp && !document.getElementById('arrive'); } catch (e) { return false; } }).catch(() => false) && await NS.frameShown(x)) return x; return null; };
  let sf = await townUp();
  if (!sf) { await d.fr.evaluate(() => { const bs = ctBases(), n = Object.keys(bs).find(k => /church/i.test(k)) || Object.keys(bs)[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); }).catch(() => {});
    for (let i = 0; i < 60 && !sf; i++) { await P.waitForTimeout(400); sf = await townUp(); if (!sf && i === 15) await d.fr.evaluate(() => { try { btwFrameRest(); } catch (e) {} }).catch(() => {}); }
    await P.waitForTimeout(1200); }
  return sf;
}
async function press(P, prof, x, y) { if (prof === 'laptop') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); }
/* the hall opened with a real press at its place on the glass */
async function openHall(P, sf, prof, setup) {
  await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }); await P.waitForTimeout(500);
  await sf.evaluate(setup.fn, setup.arg); await P.waitForTimeout(1500);
  let opened = null;
  for (let i = 0; i < 3 && opened !== 'hall'; i++) { const w = await sf.evaluate(() => BohemiaSettlement.where('hall')), fb = await (await sf.frameElement()).boundingBox();
    if (w) await press(P, prof, fb.x + w.x, fb.y + w.y); await P.waitForTimeout(2000); opened = await sf.evaluate(() => BohemiaSettlement.state.open); }
  await P.waitForTimeout(800);
  return opened === 'hall';
}
const FULLEST = { fn: (tr) => { const c = JSON.parse(localStorage.getItem('bohemia.camp.v1') || '{}'); c.retinue = ['recruiter']; localStorage.setItem('bohemia.camp.v1', JSON.stringify(c));
  let best = 1, most = -1; for (let d = 1; d <= 14; d++) { BohemiaSettlement.open({ place: { name: 'NELLIS GATE', tier: 'fortress' }, traits: tr, day: d, batteries: 400 }); const n = BohemiaSettlement.recruits().length; if (n > most) { most = n; best = d; } }
  BohemiaSettlement.open({ place: { name: 'NELLIS GATE', tier: 'fortress' }, traits: tr, day: best, batteries: 400 }); }, arg: FAIR };
const SMALL = { fn: () => { const c = JSON.parse(localStorage.getItem('bohemia.camp.v1') || '{}'); c.retinue = []; localStorage.setItem('bohemia.camp.v1', JSON.stringify(c));
  let best = 1, least = 99; for (let d = 1; d <= 14; d++) { BohemiaSettlement.open({ place: { name: 'JEAN', tier: 'camp' }, traits: [], day: d, batteries: 400 }); const n = BohemiaSettlement.recruits().length; if (n >= 2 && n < least) { least = n; best = d; } }
  BohemiaSettlement.open({ place: { name: 'JEAN', tier: 'camp' }, traits: [], day: best, batteries: 400 }); }, arg: null };

/* the phone's box in the town frame's own pixels (null when it is not on the glass) */
async function phoneIn(P, sf) {
  const fb = await (await sf.frameElement()).boundingBox();
  const r = await P.evaluate(() => { const e = document.getElementById('bohphone'); if (!e) return null; const q = e.getBoundingClientRect(), s = getComputedStyle(e);
    if (q.width < 2 || q.height < 2 || s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return null; return { l: q.left, t: q.top, r: q.right, b: q.bottom }; });
  return r ? { l: r.l - fb.x, t: r.t - fb.y, r: r.r - fb.x, b: r.b - fb.y } : null;
}
const meets = (a, b) => !!a && !!b && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 0.5 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 0.5;
const clipTo = (a, c) => ({ l: Math.max(a.l, c.l), t: Math.max(a.t, c.t), r: Math.min(a.r, c.r), b: Math.min(a.b, c.b) });
function underPhone(o, ph) {
  if (!ph || !o.list) return [];
  return o.rows.filter(r => { const v = clipTo(r.box, o.list); return v.b - v.t > 1 && meets(v, ph); }).map(r => r.name.trim().slice(0, 18));
}
function judgeRows(o) {
  const set = o.set * o.zoom, odd = o.rows.filter(r => Math.abs(r.h - set) > 1).map(r => r.name.trim().slice(0, 16) + ' ' + r.h.toFixed(1));
  const stars = o.rows.filter(r => r.overlap || r.bad.length).map(r => r.name.trim().slice(0, 16) + ': ' + (r.overlap ? r.overlap + ' overlapping, ' : '') + r.bad.slice(0, 2).join(', '));
  const cut = o.rows.filter(r => r.cut.length).map(r => r.name.trim().slice(0, 16) + ': ' + r.cut.join('; '));
  return { odd, stars, cut, nstars: o.rows.reduce((a, r) => a + r.nstars, 0) };
}

async function demoLegs(prof) {
  console.log('-- ' + prof);
  const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800);
  } });
  const P = d.page;
  try {
    await P.waitForTimeout(3000); await d.clearCards().catch(() => {}); await P.waitForTimeout(1500);
    const sf = await townFrame(d);
    if (!ok(prof + ' the town is on the glass', !!sf)) { await d.close(); return; }
    const up = await openHall(P, sf, prof, FULLEST);
    if (!ok(prof + ' the fullest hall opened with a real press', up)) { await d.close(); return; }
    const o = await sf.evaluate(READ), j = judgeRows(o), ph = await phoneIn(P, sf);
    await P.screenshot({ path: '/tmp/hire_never_scrunches_' + prof + '.png' }).catch(() => {});
    ok('R1 ' + prof + ' every man is a row and every row is the set row (' + o.n + ' men, ' + (o.set * o.zoom).toFixed(1) + ' px, ' + o.cls + ')', o.n >= 10 && o.set > 0 && !j.odd.length, j.odd.join(' | '));
    ok('R2 ' + prof + ' every star the kit\'s 7 px, on its own row before its number, inside its column, none on another (' + j.nstars + ' stars)', j.nstars > 0 && !j.stars.length, j.stars.slice(0, 3).join(' | '));
    ok('R3 ' + prof + ' nothing on a row is cut (the name and the three set lines whole)', !j.cut.length, j.cut.slice(0, 3).join(' | '));
    const heads = o.rows.filter(r => !r.head || !r.head.face || !r.head.tag || r.head.press || !r.head.cw || Math.abs(r.head.w - r.head.cw) > 0.6).map(r => r.name.trim().slice(0, 16) + (r.head ? ' ' + r.head.w.toFixed(1) + '/' + r.head.cw : ' no cell'));
    ok('R7 ' + prof + ' every man\'s head is the one picker\'s cell (BohemiaManPicker.cell: the crew screen\'s square, his face, his first name on the tag) at the picker\'s size here (' + (o.rows[0] && o.rows[0].head ? o.rows[0].head.cw : '-') + ' px), a picture, not a press', o.n > 0 && !heads.length, heads.slice(0, 3).join(' | '));
    const cr = NS.crimes(await NS.sweepAll(P));
    ok('R4 ' + prof + ' the list is the hall\'s one moving box and moves because it is long (' + (o.list ? Math.round(o.list.h) : 0) + ' px showing ' + o.n + ' rows of ' + (o.set * o.zoom).toFixed(0) + '); nothing else scrolls', o.hirelist && o.moves && !o.sheetMoves && !cr.length, cr.slice(0, 2).map(NS.line).join(' | ') || (o.sheetMoves ? 'the sheet itself moves' : ''));
    const under0 = underPhone(o, ph);
    /* to the end of the list with a real wheel or swipe, never by setting it */
    const fb = await (await sf.frameElement()).boundingBox(), cx = fb.x + (o.list.l + o.list.r) / 2, cy = fb.y + (o.list.t + o.list.b) / 2;
    for (let i = 0; i < 12; i++) {
      if (prof === 'laptop') { await P.mouse.move(cx, cy); await P.mouse.wheel(0, 600); }
      else {   /* a finger dragged up the list (CDP's synthesized gesture does nothing in this browser; raw touches are a finger) */
        const cdp = await P.context().newCDPSession(P), y0 = Math.min(cy + 150, fb.y + o.list.b - 10);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: y0 }] });
        for (let k = 1; k <= 12; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx, y: y0 - k * 25 }] }); await P.waitForTimeout(16); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await cdp.detach().catch(() => {}); }
      await P.waitForTimeout(250);
      if (await sf.evaluate(() => { const l = document.querySelector('#sheet #sbody > .acts'); return l.scrollTop + l.clientHeight >= l.scrollHeight - 2; })) break;
    }
    await P.waitForTimeout(500);
    const e = await sf.evaluate(READ), last = e.rows[e.rows.length - 1], ph2 = await phoneIn(P, sf);
    const atEnd = await sf.evaluate(() => { const l = document.querySelector('#sheet #sbody > .acts'); return { top: l.scrollTop, end: l.scrollTop + l.clientHeight >= l.scrollHeight - 2 }; });
    let hit = null;
    if (last && last.hire) { const hx = (last.hire.l + last.hire.r) / 2, hy = (last.hire.t + last.hire.b) / 2;
      hit = await sf.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y), rows = document.querySelectorAll('#sheet .hire'), b = rows[rows.length - 1].querySelector(':scope > .act'); return !!el && !!b && (el === b || b.contains(el)); }, [hx, hy]);
      hit = hit && hy > Math.max(0, e.list.t) && hy < Math.min(e.list.b, fb.height) && !meets(last.hire, ph2); }
    ok('R4 ' + prof + ' moved to its end by a real ' + (prof === 'laptop' ? 'wheel' : 'swipe') + ' (' + atEnd.top + ' px), the last man\'s HIRE (' + (last ? last.name.trim().slice(0, 18) : '-') + ') is on the glass and pressed there', atEnd.end && atEnd.top > 0 && !!hit);
    const under1 = underPhone(e, ph2);
    ok('R5 ' + prof + ' nothing the list shows is under the phone, at rest and at the end (' + (ph ? 'the phone at ' + [ph.l, ph.t, ph.r, ph.b].map(Math.round).join(',') : 'no phone on the glass') + ')', !under0.length && !under1.length, under0.concat(under1).join(', '));
    /* R6: a small hall */
    const up2 = await openHall(P, sf, prof, SMALL);
    const s = up2 ? await sf.evaluate(READ) : { n: 0, rows: [] }, js = judgeRows(s);
    const onGlass = s.rows.filter(r => s.list && r.box.t >= s.list.t - 0.5 && r.box.b <= s.list.b + 0.5).length;
    ok('R6 ' + prof + ' a small hall (' + s.n + ' men): the same set row, every man on the glass, the list still', up2 && s.n >= 2 && !js.odd.length && !js.stars.length && !js.cut.length && onGlass === s.n && !s.moves, (js.odd.concat(js.stars, js.cut).slice(0, 3).join(' | ')) || (s.moves ? 'the list moves' : onGlass + ' of ' + s.n + ' on the glass'));
    ok('E ' + prof + ' nothing threw', !d.errs.length, d.errs.slice(0, 2).join(' | '));
  } catch (err) { ok(prof + ' ran to the end', false, String(err && err.stack || err).slice(0, 300)); }
  await d.close();
}

/* P: the old squeeze put back on the settlement screen alone, the same fullest hall */
async function planted() {
  const srv = await T.serve(8961); const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage();
  try {
    await p.goto('http://127.0.0.1:8961/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 30000 });
    await p.addScriptTag({ url: 'bohemia_ui_materials.js' }); await p.addScriptTag({ url: 'bohemia_ui_no_scroll.js' });
    await p.evaluate(FULLEST.fn, FULLEST.arg); await p.waitForTimeout(1200);
    const xy = await p.evaluate(() => BohemiaSettlement.where('hall')); await p.touchscreen.tap(xy.x, xy.y); await p.waitForTimeout(2200);
    const clean = judgeRows(await p.evaluate(READ));
    await p.evaluate(() => { const S = 'html body #sheet.ns-d1.ns-d3', st = document.createElement('style');
      st.textContent = S + ' .hire{grid-template-columns:32px minmax(0,1fr) 70px!important;grid-template-rows:none!important;grid-template-areas:"face nm act" "face st act"!important;padding-top:0!important;padding-bottom:0!important}'
        + S + ' .hire>*{grid-area:auto!important}' + S + ' .hire .hhead canvas.face{grid-area:face!important;width:32px!important;height:32px!important}' + S + ' .hire .nm{grid-area:nm!important}' + S + ' .hire>.act{grid-area:act!important}'
        + S + ' .hire .ns-hl{display:none!important}' + S + ' .hire .hstats{grid-area:st!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;padding:0 2px!important}'
        + 'html body #sheet.ns-d1.ns-d3:not(#z1):not(#z2):not(#z3):not(#z4) .hire .hstats span.bst-row .bst-st{position:static!important;display:inline-flex!important;flex-direction:column!important;width:5px!important;height:auto!important;order:3!important}'
        + 'html body #sheet.ns-d1.ns-d3:not(#z1):not(#z2):not(#z3):not(#z4) .hire .hstats span.bst-row .bst-st .bmstar{flex:0 0 5px!important;width:5px!important;height:5px!important}';
      document.head.appendChild(st); document.getElementById('sheet').classList.add('ns-d2', 'ns-d3'); });
    await p.waitForTimeout(300);
    const pl = judgeRows(await p.evaluate(READ));
    ok('P PLANTED (the old squeeze: the last step\'s grid, 5 px stacked marks): R1 and R2 go red (clean ' + clean.odd.length + '/' + clean.stars.length + ', planted ' + pl.odd.length + ' odd rows, ' + pl.stars.length + ' rows of bad stars)', !clean.odd.length && !clean.stars.length && pl.odd.length > 0 && pl.stars.length > 0, pl.stars.slice(0, 1).join(''));
  } catch (err) { ok('P the plant ran', false, String(err && err.stack || err).slice(0, 300)); }
  await b.close(); srv.close();
}

(async () => {
  for (const p of PROFS) await demoLegs(p);
  if (!ONLY || process.argv.includes('--plant')) await planted();
  console.log('THE HIRE SCREEN NEVER SCRUNCHES: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
