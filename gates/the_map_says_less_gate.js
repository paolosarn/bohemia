#!/usr/bin/env node
/* ============================================================================
   THE MAP SAYS LESS GATE (WORLD THIRTY-TWO, 12/12/26; VAMILY rules 608 and 613, ask rows 1061, 1070, 1072).
   PAOLO 12/12: 'when I'm in the world map there's like way too much text on screen showing me the offscreen map locations'; 'I don't
   need it to display new men, new work, new stock stuff, like just say that altogether bro'; 'It's really hard to keep track of the
   next boss that I can kill and stuff, so... another button that can help us track all of these things, but always just keep the UI
   proper.' Record: records/BOHEMIA_WORLD_THIRTY_TWO_THE_MAP_SAYS_LESS_12_12_26.md. The code: slices/bohemia_map_says_less.js.

   THE FILES (no browser):
     F1 the map loads the module; a town's plate is its name only (no 'NEW MEN', no 'NEW STOCK', no 'NEW WORK' written on the map);
        the plate painter draws the one mark; every name painter asks the glass (mapNameFree, the region's places, his map's plates,
        the camps' and road blocks' plates, the land's names); the edge sign for the best price is gone; a wild home is named on a tap;
        a place that is not a town names itself only up close (one number, PLACE_TW)
   THE REAL PAGE (the demo, his phone upright and on its side, every town walked into on day 1, day 9 now, the fog lifted):
     W1 NO NAME OFF THE GLASS: at five zooms and five pans (towns pushed to every edge), every word the map's glass draws lies wholly on
        the glass (each fillText's box through the canvas's own transform), and no town's plate stands for a town off the glass
     P1 PLANTED: the same frames with the module off (BohemiaMapLess.on false) draw words cut by the glass's edge: the check bites
     W2 ONE MARK A TOWN: no plate's words carry NEW MEN, NEW STOCK or NEW WORK; a town with news on the glass wears exactly one mark;
        a town with none wears none
     W3 A TAP SAYS IT: a real tap on a mark puts the town's news in words on the map's line (NEW MEN or NEW STOCK or NEW WORK) and
        does not walk him
     W4 THE TRACKER (re-aimed 12/12 by PHONE ONE to rule 238(h): every button on the phone): a small well in the phone's row (28 px or
        less), inside the phone, the map's own button never on the glass; a tap opens the list on the phone's page; its first line is
        the next boss on the ladder (his map's next) with how many stand there; a MAIN line says the main quest's next step (or that
        none has come); a pin he dropped is on it; a tap on a line tracks it (the ring on its ground when it is on the glass, the
        needle turned); a second tap lets it go
     W5 THE PHONE NEVER GROWS (re-aimed 12/12 by rule 238(b)): at LARGEST the phone and its tracker well are the size they were
     W6 nothing threw
   node gates/the_map_says_less_gate.js        SAYS_LESS_FILES=1 the files only. About 4 minutes.
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const done = () => { console.log('\nTHE MAP SAYS LESS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* ---------------- F: the files ---------------- */
{
  const map = rd('slices/BOHEMIA_CITY_WORLD.html'), ml = rd('slices/bohemia_map_says_less.js');
  const loads = /<script src="bohemia_map_says_less\.js"><\/script>/.test(map);
  const nameOnly = /function townPlateText\(name\)\{ return String\(name\)\.toUpperCase\(\); \}/.test(map) && !/' \\u00b7 NEW '/.test(map);
  const marks = /__ML\.mark\(g, P,/.test(map) && /news:__nw, town:__n, ax:__ax0/.test(map);
  const glass = /BohemiaMapLess\.boxOn\(b\)/.test(map) && /__ML\.glassFit\(P\.lx/.test(map) && /ML\.glassFit\(bx, ty - 10, w, 13, q\.sx/.test(rd('slices/bohemia_region.js'))
    && /ML\.glassFit\(sx - w \/ 2, sy, w, h, sx, sy\)/.test(rd('slices/bohemia_his_map.js')) && /ML\.glassFit\(sx - w \/ 2, sy, w, h, sx, sy\)/.test(rd('slices/bohemia_world_state_map.js'))
    && /sx0 < 0 \|\| sx0 > CVW/.test(map);
  const noEdge = !/function edgeSell/.test(rd('slices/bohemia_his_map.js'));
  const wild = /if \(WB\.homeSel === h\.id\) \{/.test(rd('slices/bohemia_wild_bands.js')) && !/plate\(Wd\('cart_name'\)/.test(rd('slices/bohemia_wild_bands.js'));
  const near = /ML\.PLACE_TW = \d+;/.test(ml) && /BohemiaMapLess\.PLACE_TW/.test(rd('slices/bohemia_real_places.js')) && /placeTW\(\)/.test(rd('slices/bohemia_world_state_map.js'));
  const finger = /BohemiaMapLess, nh = MLs && MLs\.hitAt/.test(rd('slices/bohemia_map_finger.js'));
  const draftWords = /draft:true/.test(ml) && !/—/.test(ml);
  ok('F1 the module loads (' + loads + '); the plate is the name only (' + nameOnly + ') with its one mark (' + marks + '); every painter asks the glass (' + glass + '); no edge sign for the best price (' + noEdge + '); a wild home named on a tap, no cart words (' + wild + '); places named up close, one number (' + near + '); the finger knows the mark (' + finger + '); words draft, no em dash (' + draftWords + ')',
     loads && nameOnly && marks && glass && noEdge && wild && near && finger && draftWords);
}
if (process.env.SAYS_LESS_FILES) done();

const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));

/* the page's own frames, every word the map's glass draws: its box through the canvas's transform, in the glass's pixels */
const FRAMES = (o) => {
  var ctx = g, P = CanvasRenderingContext2D.prototype, real = P.fillText, rec = [];
  P.fillText = function (t, x, y) {
    if (this === ctx && String(t).trim()) { var m = this.getTransform(), w = this.measureText(String(t)).width, al = this.textAlign, x0 = al === 'center' ? x - w / 2 : (al === 'right' || al === 'end') ? x - w : x;
      var a = m.a || 1, dd = m.d || 1, bx0 = (x0 * a + m.e) / a, bx1 = ((x0 + w) * a + m.e) / a, by0 = (y * dd + m.f) / dd - 8, by1 = (y * dd + m.f) / dd + 2;
      rec.push({ t: String(t).slice(0, 40), x0: bx0, x1: bx1, y0: by0, y1: by1 }); }
    return real.apply(this, arguments); };
  var out = [], b = zoomBounds(), p0 = { x: panX, y: panY };
  try {
    o.zooms.forEach(function (f) { o.pans.forEach(function (pp) {
      setZoomAt(b[0] + (b[1] - b[0]) * f, CVW / 2, CVH / 2); panX = p0.x + pp[0] * CVW; panY = p0.y + pp[1] * CVH;
      try { if (typeof CAMF !== 'undefined') CAMF.on = false; } catch (e) {}
      rec = []; render();
      var cut = rec.filter(function (r) { return r.x0 < -1 || r.x1 > CVW + 1 || r.y0 < -1 || r.y1 > CVH + 1; });
      /* a town's plate stands only for a town on the glass */
      var offTown = [];
      try { var B = ctBases(); (MAP_TOWN_HIT || []).forEach(function (T) { if (!T.plate || T.region || T.real || T.street) return; var bb = B[T.name]; if (!bb) return; var q = iso(bb.x | 0, bb.y | 0, MAP_DEPTH.ox, MAP_DEPTH.oy);
        if (q.sx < 0 || q.sx > CVW || q.sy + TH / 2 < 0 || q.sy + TH / 2 > CVH) offTown.push(T.name); }); } catch (e) {}
      var plates = rec.map(function (r) { return r.t; }).filter(function (t) { return /NEW (MEN|STOCK|WORK)/.test(t) && !/^[A-Z' ]+: NEW/.test(t); });
      out.push({ f: f, pan: pp, tw: +TW.toFixed(1), words: rec.length, cut: cut.map(function (r) { return r.t; }), offTown: offTown, newWords: plates, marks: BohemiaMapLess.marks, hits: BohemiaMapLess.hits.map(function (h) { return h.name; }) });
    }); });
  } finally { P.fillText = real; panX = p0.x; panY = p0.y; }
  return out;
};

(async () => {
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    let d; const errs = [];
    try { d = await drive.open({ fog: true, profile: prof }); }
    catch (e) { ok(prof + ' the demo boots [' + String(e.message).slice(0, 120) + ']', false); continue; }
    const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    try {
      await fr.waitForFunction(() => window.BohemiaMapLess && window.TOWN_CLOCK && TOWN_CLOCK.data && window.BohemiaHisMap && BohemiaHisMap.state() && typeof loopClose === 'function' && typeof ctBases === 'function' && ctBases(), null, { timeout: 300000 });
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} const gb = ctBases(); Object.keys(gb).forEach(n => { try { BohemiaHisMap.visitedSeen(n, 1, [gb[n].x | 0, gb[n].y | 0]); } catch (e) {} });
        try { FOG.all = true; } catch (e) {} DAY.day = 9; DAY.min = 600; try { daySync(); } catch (e) {} render(); });
      await page.waitForTimeout(2500);
      const O = { zooms: [0.05, 0.15, 0.3, 0.55, 1], pans: [[0, 0], [0.42, 0], [-0.42, 0], [0, 0.32], [0, -0.32]] };
      const after = await fr.evaluate(FRAMES, O);
      const cutA = after.filter(x => x.cut.length), offA = after.filter(x => x.offTown.length), words = after.reduce((a, x) => a + x.words, 0);
      ok(prof + ' W1 NO NAME OFF THE GLASS: ' + after.length + ' frames, ' + words + ' words drawn, ' + cutA.length + ' frames with a word cut by the glass ' + JSON.stringify(cutA.slice(0, 3).map(x => [x.f, x.pan, x.cut.slice(0, 4)])) + ', ' + offA.length + ' with a plate for a town off the glass ' + JSON.stringify(offA.slice(0, 2).map(x => x.offTown)),
         after.length === 25 && words > 50 && !cutA.length && !offA.length);
      const planted = await fr.evaluate(new Function('o', 'BohemiaMapLess.on = false; try { return (' + FRAMES.toString() + ')(o); } finally { BohemiaMapLess.on = true; render(); }'), O);
      const cutP = planted.filter(x => x.cut.length);
      ok(prof + ' P1 PLANTED, THE MODULE OFF: ' + cutP.length + ' of ' + planted.length + ' frames draw a word cut by the glass ' + JSON.stringify(cutP.slice(0, 2).map(x => x.cut.slice(0, 3))), cutP.length >= 3);
      /* W2 one mark a town: the frames' own plates and marks */
      const news = await fr.evaluate(() => { const B = ctBases(), o = {}; Object.keys(B).forEach(n => { o[n] = townPlateNews(n); }); return o; });
      const newW = after.filter(x => x.newWords.length);
      const dup = after.filter(x => { const c = {}; x.hits.forEach(n => { c[n] = (c[n] | 0) + 1; }); return Object.keys(c).some(k => c[k] > 1); });
      const wrong = after.filter(x => x.hits.some(n => !(news[n] && news[n].length)));
      const withNews = Object.keys(news).filter(n => news[n].length).length, marked = after.reduce((a, x) => a + x.marks, 0);
      ok(prof + ' W2 ONE MARK A TOWN: ' + withNews + ' of ' + Object.keys(news).length + ' towns have news; ' + marked + ' marks drawn over the frames; plates with NEW words ' + newW.length + ' ' + JSON.stringify(newW.slice(0, 1).map(x => x.newWords)) + '; a town with two marks ' + dup.length + '; a mark with no news ' + wrong.length,
         withNews > 0 && marked > 0 && !newW.length && !dup.length && !wrong.length);
      /* W3 a real tap on a mark */
      await fr.evaluate(() => { const b = zoomBounds(); setZoomAt(b[0] + (b[1] - b[0]) * 0.3, CVW / 2, CVH / 2); render(); });
      await page.waitForTimeout(400);
      const hit = await fr.evaluate(() => { render(); const A = mapOpenArea(), H = BohemiaMapLess.hits.filter(h => { const c = h.box.x + h.box.w / 2, m = h.box.y + h.box.h / 2; const r0 = cv.getBoundingClientRect(), el = document.elementFromPoint(r0.left + c * r0.width / CVW, r0.top + m * r0.height / CVH);
          return c > A.x0 + 4 && c < A.x1 - 4 && m > A.y0 + 4 && m < A.y1 - 4 && el === cv; }); const h = H[0]; if (!h) return null;   /* a mark a finger can reach (no line or card over it) */
        const r = cv.getBoundingClientRect(); return { name: h.name, news: h.news, x: r.left + (h.box.x + h.box.w / 2) * r.width / CVW, y: r.top + (h.box.y + h.box.h / 2) * r.height / CVH, at: [city.x, city.y] }; });
      let w3 = null;
      if (hit) { await page.touchscreen.tap(hit.x, hit.y); await page.waitForTimeout(900);
        w3 = await fr.evaluate(() => ({ line: (document.getElementById('packline') || {}).textContent || '', tap: window.__MAP_TAP || null, at: [city.x, city.y], going: typeof TRAVEL !== 'undefined' && !!TRAVEL })); }
      ok(prof + ' W3 A TAP SAYS IT: ' + (hit ? hit.name + ' ' + JSON.stringify(hit.news) : 'no mark on the open glass') + ' -> the line "' + (w3 && w3.line) + '", the tap read as ' + (w3 && w3.tap && w3.tap.what) + ', he stands ' + JSON.stringify(w3 && w3.at) + ' (was ' + JSON.stringify(hit && hit.at) + ')',
         !!hit && !!w3 && /NEW (MEN|STOCK|WORK)/.test(w3.line) && w3.tap && w3.tap.what === 'news' && !w3.going && w3.at[0] === hit.at[0] && w3.at[1] === hit.at[1]);
      /* W4 the tracker */
      await fr.evaluate(() => { try { const S = BohemiaHisMap.state(); BohemiaHisMap.drop(city.x + 2, city.y + 1, 'danger'); } catch (e) {} BohemiaMapLess.tracked = null; try { localStorage.removeItem('bohemia.tracker.v1'); } catch (e) {} render(); });
      /* PHONE ONE 12/12 (VAMILY rule 238(a)(h), newer than 613's 'under the top bar'): WHAT IS NEXT is the phone's: its well in the phone's
         row, its list on the phone's own page; the map's own button stays drawn (its picture is the phone's) but never on the glass */
      const bt = await page.evaluate(() => { const b = document.querySelector('#bohphone .bprow .trk'), r = b ? b.getBoundingClientRect() : null, P = document.getElementById('bohphone').getBoundingClientRect();
        return r ? { x: r.left, y: r.top, w: r.width, h: r.height, inPhone: r.left >= P.left - 1 && r.right <= P.right + 1 && r.top >= P.top - 1 && r.bottom <= P.bottom + 1 } : null; });
      const mapBtn = await fr.evaluate(() => { const b = BohemiaMapLess.button(); return !!b && getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().width > 0; });
      if (bt) { await page.touchscreen.tap(bt.x + bt.w / 2, bt.y + bt.h / 2); await page.waitForTimeout(700); }
      const L = await fr.evaluate(() => { const n = BohemiaHisMap.next(), mq = window.BohemiaQuestLinesMap && BohemiaQuestLinesMap.tracker ? BohemiaQuestLinesMap.tracker() : null;
        return { next: n ? n.n : null, men: n && window.BohemiaBosses ? (BohemiaBosses.men(n.n) || []).length : null, mq: mq ? { title: mq.title, step: mq.steps[0] ? mq.steps[0].text : null } : null }; });
      const pg = await page.evaluate(() => { const g = document.querySelector('#bohphone .page'); return { open: !!g && g.classList.contains('on') && g.dataset.page === 'track', rows: [...document.querySelectorAll('#bohphone .page .pb .tkr')].map(r => ({ id: r.dataset.id, kind: r.dataset.kind, text: r.textContent })) }; });
      L.open = pg.open; L.rows = pg.rows;
      const r0 = L.rows[0] || {}, mainRow = L.rows.find(r => r.kind === 'main'), pinRow = L.rows.find(r => r.kind === 'pin');
      const bossOk = !!L.next && r0.kind === 'boss' && r0.text.indexOf(String(L.next).toUpperCase()) === 0 && (L.men == null || r0.text.indexOf(L.men + ' MEN') >= 0);
      const mainOk = !!mainRow && (L.mq ? (L.mq.step ? mainRow.text.indexOf(String(L.mq.step).toUpperCase().slice(0, 20)) >= 0 : true) : /NOTHING YET/.test(mainRow.text));
      ok(prof + ' W4a THE TRACKER ON THE PHONE (rule 238(h)): its well ' + (bt ? Math.round(bt.w) + 'x' + Math.round(bt.h) + ' inside the phone ' + bt.inPhone : 'MISSING') + ', the map\'s own button on the glass ' + mapBtn + '; a tap opens the phone\'s page ' + L.open + ': ' + JSON.stringify(L.rows.map(r => r.text)) + ' (the ladder\'s next ' + L.next + ', ' + L.men + ' men; the main quest ' + JSON.stringify(L.mq) + ')',
         !!bt && bt.w <= 28 && bt.h <= 30 && bt.inPhone && !mapBtn && L.open && bossOk && mainOk && !!pinRow);
      /* track the pin (it is on the glass, two blocks off), then the boss; a second tap lets it go: on the phone's page */
      const tapRow = async (kind) => { let p = await page.evaluate((k) => { const r = [...document.querySelectorAll('#bohphone .page.on .pb .tkr')].find(b => b.dataset.kind === k); if (!r) return null; const q = r.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }, kind);
        if (p) { await page.touchscreen.tap(p.x, p.y); await page.waitForTimeout(500); } return !!p; };
      await tapRow('pin'); await fr.evaluate(() => render());
      const t1 = await fr.evaluate(() => ({ tracked: BohemiaMapLess.tracked, ring: BohemiaMapLess.drewRing, at: BohemiaMapLess.trackAt, ang: BohemiaMapLess.ang }));
      await tapRow('pin'); await fr.evaluate(() => render());
      const t2 = await fr.evaluate(() => ({ tracked: BohemiaMapLess.tracked, ring: BohemiaMapLess.drewRing }));
      await tapRow('boss'); await fr.evaluate(() => render());
      const t3 = await fr.evaluate(() => ({ tracked: BohemiaMapLess.tracked, at: BohemiaMapLess.trackAt, ang: BohemiaMapLess.ang, said: BohemiaMapLess.said }));
      ok(prof + ' W4b A TAP TRACKS IT: the pin ' + JSON.stringify(t1) + '; again, let go ' + JSON.stringify(t2) + '; the boss ' + JSON.stringify(t3),
         t1.tracked && t1.tracked.kind === 'pin' && t1.ring && t1.at && t1.at.on && t1.ang != null && !t2.tracked && !t2.ring && t3.tracked && t3.tracked.kind === 'boss' && (t3.at ? t3.ang != null : !!t3.said));
      /* W5 THE UI SIZE, re-aimed by rule 238(b) (THE PHONE NEVER GROWS): at LARGEST the phone and its tracker well are the size they were */
      const z = await page.evaluate(async () => { const b = () => document.querySelector('#bohphone .bprow .trk').getBoundingClientRect(), ph = () => document.getElementById('bohphone').getBoundingClientRect();
        const w0 = b().width, p0 = ph().width; let was = null; try { was = localStorage.getItem('bohemia.uisize.v1'); localStorage.setItem('bohemia.uisize.v1', '3'); } catch (e) {}
        await new Promise(r => setTimeout(r, 400)); const w1 = b().width, p1 = ph().width; try { if (was == null) localStorage.removeItem('bohemia.uisize.v1'); else localStorage.setItem('bohemia.uisize.v1', was); } catch (e) {} return { w0, w1, p0, p1 }; });
      ok(prof + ' W5 THE PHONE NEVER GROWS (rule 238(b)): the tracker well ' + z.w0.toFixed(1) + ' px, at LARGEST ' + z.w1.toFixed(1) + '; the phone ' + z.p0.toFixed(1) + ' then ' + z.p1.toFixed(1), Math.abs(z.w1 - z.w0) < 0.5 && Math.abs(z.p1 - z.p0) < 0.5);
      if (process.env.SAYS_LESS_SHOTS) { try { await fr.evaluate(() => BohemiaMapLess.openList()); await page.screenshot({ path: path.join(process.env.SAYS_LESS_SHOTS, prof + '_tracker.png') }); } catch (e) {} }
      ok(prof + ' W6 nothing threw', !errs.length && !(await fr.evaluate(() => BohemiaMapLess.err)), errs.slice(0, 2).join(' | '));
    } catch (e) { ok(prof + ' the walk [' + String(e && e.message || e).slice(0, 300) + ']', false); }
    finally { try { await d.close(); } catch (e) {} }
  }
  done();
})();
