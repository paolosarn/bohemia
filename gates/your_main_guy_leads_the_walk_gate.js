#!/usr/bin/env node
/* ============================================================================
   YOUR MAIN GUY LEADS THE WALK GATE (RUN 10/26, row [your main guy leads the walk], rule 263(a), the map leg of 263(c)).

   PAOLO 10/26: 'the character that's walking through Bohemia is not ... the main character of the origin.'

   MEASURED BEFORE: the map's lead was CHARACTER's generic 'body' (BOHEMIA_RIG_PEOPLE), dark skin and dark hair; the crew screen and
   the fight draw the main man as the combat rig's YOU (slices/fight_rig/you.webp), pale with white hair: two different men.

   On the demo, through the one driver, the phone and the computer (node gates/your_main_guy_leads_the_walk_gate.js [profile]):
     Y1 his sheet is the fight's own YOU, cut and not redrawn: every frame of BOHEMIA_RIG_YOU equals the fight sheet's pixels at the
        same clip and turn (read in the page, both pictures decoded)
     Y2 the man drawn at the front of his party is drawn from that sheet (the map's own record of the look it drew)
     Y3 ON THE GLASS: the lead's head, read off the map's canvas, is his (closer to YOU's head than to the old body's), at the
        opening zoom and at 2.4
     Y4 the crew screen's main man is the same man (the roster's own look for the man flagged main)
     Y5 a main man with a look of his own (what RUN THREE's maker writes on the saved company): that look's model leads
     Y6 MUTATION: his sheet failed, the old body leads, and Y3 reads it as the other man
     Y7 nothing threw
     Y0 (FIXES 6, 11/28) THE MAP IS HIS FIRST SCREEN: on the bench a game begins on the map, no town, and the shell's FIRST PLAY says so
        ('the map, no town', 2.5 s after BEGIN), so his men's sheets come in then, not at the 45 s fallback
     Y0s A STRANGER'S NEW GAME (the dark on: the barber's chair, the squad up close, then his first town): FIRST PLAY is still the town
        he starts in, never 'the map' while the tape covers it (measured once without this: 4 s after BEGIN, 36.9 MB before his town)
     Y0m MUTATION (the phone only): the map's word that it is his screen taken away (the before: the shell read w.MODE, a let never
        on the map's window), FIRST PLAY falls to '45 s after BEGIN'
   RE-AIMED 11/28 BY FIXES 6 (CAMP FOUR's suite, rule 495): Y2, Y3, Y5, Y6 read 'null' because the legs read the map before its people
   were in: the wait asked for RIG_YOU and RIG_PEOPLE, never his two men's sheets (rigAllReady's mapCrewSheetsIn), and until those are
   in the map draws him as the stand-in ('cook'), so MAP_DREW.youLook is never written. Measured: 42 s of 'cook' after the door,
   because the shell's FIRST PLAY could not see the map was up (the cause, fixed where it lives: the map says its own mode and whether
   it is his screen, window.mapMode and window.mapIsHisScreen beside its MODE, and the shell's first play asks it). The legs now wait for the map's own 'the 3-D people are in' (rigAllReady), 60 s at
   most, and say so if it never came.
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };

/* in the page: the head colour of a frame (the top fifth of the man's own pixels), off a sheet or the glass */
const HEADS = () => {
  const avg = (d, w, h) => { let ys = [], r = 0, g2 = 0, b = 0, n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 200) ys.push(y);
    if (!ys.length) return null; const top = Math.min(...ys), bot = Math.max(...ys), lim = top + (bot - top) * 0.16;
    for (let y = top; y <= lim; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3] > 200) { r += d[i]; g2 += d[i + 1]; b += d[i + 2]; n++; } }
    return n ? [r / n, g2 / n, b / n] : null; };
  const frame = (img, x, y, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); q.drawImage(img, x, y, w, h, 0, 0, w, h); return q.getImageData(0, 0, w, h).data; };
  window.__HEAD = { avg, frame };
};

/* the shell's FIRST PLAY, read once it has come (or 60 s): why it came */
const firstPlay = async (page) => { for (let i = 0; i < 120; i++) { const fp = await page.evaluate(() => window.__FIRST_PLAY || null).catch(() => null); if (fp) return fp; await page.waitForTimeout(500); } return null; };

async function run(profile) {
  console.log('\n-- ' + profile + ' --');
  const d = await open({ profile, fog: false });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const fp = await firstPlay(page);
  ok('Y0 the map is his first screen on the bench, and FIRST PLAY says so (his men come in then, not at the 45 s fallback)', !!fp && fp.why === 'the map, no town', fp ? fp.why + ' at ' + (fp.ms / 1000).toFixed(1) + ' s' : 'FIRST PLAY NEVER CAME IN 60 s');
  await fr.evaluate(() => { try { if (LOOP.frame && LOOP.frame.style.display === 'block') loopClose(); } catch (e) {} });   /* the game may open in a town (rule 236): the map is what this reads */
  /* the map's own 'the 3-D people are in' (the cast, the people, his sheet and his two men's): until then he is the stand-in */
  let people = false;
  for (let i = 0; i < 120 && !people; i++) { people = await fr.evaluate(() => { try { render(); return !!(rigAllReady() && MAP_DREW && MAP_DREW.you); } catch (e) { return false; } }); if (!people) await page.waitForTimeout(500); }
  if (!people) console.log('  (THE 3-D PEOPLE NEVER CAME IN 60 s: the legs below read the stand-in)');
  await page.waitForTimeout(500);
  await fr.evaluate('(' + HEADS.toString() + ')()');
  /* Y1: the cut against the fight's own sheet */
  const y1 = await fr.evaluate(async () => {
    const F = await (await fetch('fight_rig/fight_rig.json')).json(), L = F.looks.you, im = new Image(); im.src = 'fight_rig/' + L.file; await im.decode();
    const M = RIG_YOU.meta, want = [F.cols.indexOf('stand')].concat([0, 1, 2, 3, 4, 5].map(k => F.cols.indexOf('walk@' + k)));
    const dx = M.w / 2 - L.foot[0], dy = (M.foot - 2) - (L.foot[1] + 8);
    let frames = 0, bad = 0, worst = 0;
    for (let di = 0; di < 8; di++) for (let ci = 0; ci < want.length; ci++) {
      const a = __HEAD.frame(RIG_YOU.img, ci * M.w, di * M.h, M.w, M.h);
      const c = document.createElement('canvas'); c.width = M.w; c.height = M.h; const q = c.getContext('2d');
      q.drawImage(im, want[ci] * L.w, di * L.h, L.w, L.h, dx, dy, L.w, L.h);
      const b = q.getImageData(0, 0, M.w, M.h).data; let diff = 0;
      for (let k = 0; k < a.length; k += 4) if (b[k + 3] > 200) diff = Math.max(diff, Math.abs(a[k] - b[k]), Math.abs(a[k + 1] - b[k + 1]), Math.abs(a[k + 2] - b[k + 2]));
      frames++; worst = Math.max(worst, diff); if (diff > 2) bad++; }
    return { frames, bad, worst };
  });
  ok('Y1 his map sheet is the fight\'s own YOU, cut and not redrawn', y1.frames === 56 && y1.bad === 0, y1.frames + ' frames, ' + y1.bad + ' off, the worst ' + y1.worst + ' levels');
  /* the two heads, off the sheets */
  /* RE-AIMED 12/13 (ASSETS ONE, rule 634(d)): the map no longer fetches BOHEMIA_RIG_PEOPLE (nothing draws from it); the old 'body' is
     asked here, for the comparison only */
  await fr.evaluate(() => { try { rigSheetLoad(RIG_PEOPLE, 'BOHEMIA_RIG_PEOPLE'); } catch (e) {} });
  await fr.waitForFunction(() => RIG_PEOPLE.state >= 2, null, { timeout: 60000, polling: 500 }).catch(() => null);
  const ref = await fr.evaluate(() => ({ you: __HEAD.avg(__HEAD.frame(RIG_YOU.img, 0, 0, RIG_YOU.meta.w, RIG_YOU.meta.h), RIG_YOU.meta.w, RIG_YOU.meta.h),
    body: (() => { const m = RIG_PEOPLE.meta, gi = m.gangs.indexOf('body'); const c = window.rigSheetCellCanvas ? rigSheetCellCanvas(RIG_PEOPLE, gi * 8, 0) : null;   /* CHARACTER 3 11/27: the cell at its whole size, the sheet packed or whole (__THE_MAPS_PEOPLE_ARE_PACKED__) */
      return __HEAD.avg(c ? __HEAD.frame(c, 0, 0, m.w, m.h) : __HEAD.frame(RIG_PEOPLE.img, 0, gi * 8 * m.h, m.w, m.h), m.w, m.h); })() }));
  const onGlass = async (z) => fr.evaluate((z) => {
    /* WHOSE BODY leads, read with CHARACTER's armour layer off (10/26, __THE_ARMOUR_HE_WEARS_SHOWS__ puts a helmet on his head; that
       layer is CHARACTER's gate's, THE ARMOUR HE WEARS SHOWS): the head under it is the man */
    const W0 = window.BohemiaWear ? BohemiaWear.off : null; if (window.BohemiaWear) BohemiaWear.off = true;
    /* ONE MOMENT FOR THE PAIR (FIXES 6, 11/28): the frame with him and the frame without him are drawn at the same instant (the map's
       clock held still across both), or a man's idle or walk frame that ticks between the two draws reads as 'his' pixels. Measured on
       the computer at the opening zoom: one pair in six took about 300 more pixels (930 against 620) and 2 of 4 runs read a man of his
       crew's dark head as his (87,71,61); held still, 6 of 6 read his 620 */
    const PN = performance.now.bind(performance), DN = Date.now, T0 = PN(), D0 = DN(); performance.now = () => T0; Date.now = () => D0;
    try {
    ZGEST.fresh = true; setZoomAt(z); camHold(); CAMF.from = null; render();
    const Y = MAP_DREW.you; if (!Y) return null; const k = CV_DPR || 1, h = (Y.h || 60);
    const x0 = Math.max(0, Math.round((Y.x - h * 0.7) * k)), y0 = Math.max(0, Math.round((Y.y - h * 1.4) * k)), W = Math.round(h * 1.4 * k), H = Math.round(h * 1.5 * k);
    const look = MAP_DREW.youLook || null;
    const A = g.getImageData(x0, y0, W, H).data;
    /* the same frame with him left out (the map's own call for his body answers nobody once): what changed is HIM */
    const keep = window.mapPeopleOf; window.mapPeopleOf = function (p, i) { return p === 'you' ? null : keep(p, i); };
    try { render(); } finally { window.mapPeopleOf = keep; }
    const B = g.getImageData(x0, y0, W, H).data; render();
    const mine = new Uint8ClampedArray(A.length); let n = 0;
    for (let q = 0; q < A.length; q += 4) if (Math.abs(A[q] - B[q]) + Math.abs(A[q + 1] - B[q + 1]) + Math.abs(A[q + 2] - B[q + 2]) > 24) { mine[q] = A[q]; mine[q + 1] = A[q + 1]; mine[q + 2] = A[q + 2]; mine[q + 3] = 255; n++; }
    return { look, head: __HEAD.avg(mine, W, H), z: CZOOM, his: n };
    } finally { if (window.BohemiaWear) BohemiaWear.off = W0; performance.now = PN; Date.now = DN; }
  }, z);
  const dist = (a, b) => a && b ? Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) : 1e9;
  const g1 = await onGlass(1), g2 = await onGlass(2.4);
  ok('Y2 the man at the front of his party is drawn from his own sheet', g1 && g1.look === 'you' && g2 && g2.look === 'you', JSON.stringify([g1 && g1.look, g2 && g2.look]));
  const nearer = (gl) => gl && gl.head && dist(gl.head, ref.you) < dist(gl.head, ref.body);
  ok('Y3 on the glass the lead\'s head is his, not the old body\'s, at the opening zoom and at 2.4', nearer(g1) && nearer(g2),
     'YOU ' + (ref.you || []).map(Math.round) + ', the old body ' + (ref.body || []).map(Math.round) + '; drawn ' + [g1, g2].map(o => o && o.head ? o.head.map(Math.round) + ' (' + Math.round(dist(o.head, ref.you)) + ' / ' + Math.round(dist(o.head, ref.body)) + ')' : 'none').join(', '));
  /* Y4: the crew screen's main man */
  /* the roster lives in the town's and the crew screen's frames: a town opened, its roster asked for the man flagged main */
  await fr.evaluate(() => { const bs = ctBases() || {}; let best = null; for (const n in bs) { const b = bs[n]; if (!b) continue; const dd = Math.max(Math.abs(b.x - city.x), Math.abs(b.y - city.y)); if (!best || dd < best.d) best = { name: n, x: b.x | 0, y: b.y | 0, d: dd, tier: mapTierOf(n) }; } if (best) loopOpenTown(best); });
  let sf = null; for (let i = 0; i < 60 && !sf; i++) { const fh = await fr.$('#settleFrame'); sf = fh ? await fh.contentFrame() : null; if (!sf) await page.waitForTimeout(300); }
  const y4 = sf ? await sf.evaluate(async () => { for (let i = 0; i < 60 && !(window.BohemiaRoster && BohemiaRoster.data && BohemiaRoster.data.backgrounds); i++) await new Promise(r => setTimeout(r, 250));
    try { return BohemiaRoster.manOf({ name: 'HIM', main: true, background: 'farmhand' }, 0).look; } catch (e) { return 'err ' + e.message; } }) : 'no town';
  await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await page.waitForTimeout(500);
  ok('Y4 the crew screen\'s main man wears the same look (the roster\'s own man flagged main)', y4 === 'you', 'the roster says ' + y4);
  /* Y5: a main man with his own look */
  const y5 = await fr.evaluate(async () => {
    const keep = localStorage.getItem('bohemia.company.v1');
    const idx = RIG_MIX && RIG_MIX.index && RIG_MIX.index.sheets ? RIG_MIX.index.sheets : null; let look = null;
    if (idx) for (const n in idx) { if (idx[n] && idx[n].length) { look = idx[n][0]; break; } }
    if (!look) return { look: null };
    localStorage.setItem('bohemia.company.v1', JSON.stringify([{ name: 'HIM', main: true, look }]));
    let got = null; for (let i = 0; i < 40 && !got; i++) { MAP_CREW_LOOKS.at = 0; render(); if (MAP_DREW.youLook === look) got = look; else await new Promise(r => setTimeout(r, 250)); }
    if (keep == null) localStorage.removeItem('bohemia.company.v1'); else localStorage.setItem('bohemia.company.v1', keep);
    MAP_CREW_LOOKS.at = 0; render();
    return { look, got, now: MAP_DREW.youLook };
  });
  ok('Y5 a main man with a look of his own (the maker\'s): that look leads', !!y5.look && y5.got === y5.look && y5.now === 'you', JSON.stringify(y5));
  /* Y6 MUTATION */
  await fr.evaluate(() => { window.__KEEP_YOU = { state: RIG_YOU.state, sets: RIG_YOU.sets }; RIG_YOU.state = 3; RIG_YOU.sets = {}; });
  const m1 = await onGlass(2.4);
  await fr.evaluate(() => { RIG_YOU.state = __KEEP_YOU.state; RIG_YOU.sets = __KEEP_YOU.sets; render(); });
  /* RE-AIMED 12/13 (ASSETS ONE, rule 634(d), screen law 15: nothing stands in for him): his sheet failed used to put CHARACTER's 10/19
     'body' at the front; now nobody is drawn in his place (MAP_DREW.youLook 'failed', no pixels of a man where he stands) */
  ok('Y6 MUTATION: his sheet failed, NOBODY stands in for him (never the 10/19 body): nothing of a man is drawn where he stands', !!m1 && m1.look === 'failed' && (m1.his | 0) < 30, m1 ? m1.look + ', ' + m1.his + ' pixels of a man' : 'none');
  ok('Y7 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  await d.close();
}

(async () => {
  const want = process.argv[2];
  for (const p of want ? [want] : ['phone_portrait', 'computer']) { try { await run(p); } catch (e) { ok('the gate ran on ' + p, false, String(e.message).slice(0, 220)); } }
  if (!want || want === 'phone_portrait') {
    /* Y0s: a stranger's new game, the dark on: the chair and the squad tape cover the map, then his first town */
    try {
      console.log('\n-- phone_portrait, a stranger\'s new game (the dark on) --');
      const d = await open({ profile: 'phone_portrait', fog: true });
      const fp = await firstPlay(d.page);
      ok('Y0s a stranger\'s new game: FIRST PLAY is the town he starts in, never the map under the squad tape', !!fp && fp.why === 'the town he starts in', fp ? fp.why + ' at ' + (fp.ms / 1000).toFixed(1) + ' s' : 'never in 60 s');
      await d.close();
    } catch (e) { ok('Y0s ran', false, String(e.message).slice(0, 220)); }
    /* Y0m MUTATION: the map's word that it is his screen taken away in the map's own frame before its script runs (the way before:
       the shell read w.MODE, a let that is never on the map's window) */
    try {
      console.log('\n-- phone_portrait, the map\'s word that it is his screen taken away (the before) --');
      /* a frame's first document is about:blank and the map's page takes over that same window (same origin), so the plant goes in
         there; measured: an arm that asked for the map's path never ran in the map's window */
      const arm = "if (window !== window.top && (location.href === 'about:blank' || /BOHEMIA_CITY_WORLD/.test(location.pathname))) { try { Object.defineProperty(window, 'mapIsHisScreen', { configurable: false, get: function(){ return undefined; }, set: function(){} }); } catch (e) {} }";
      const d = await open({ profile: 'phone_portrait', fog: false, arm });
      const fp = await firstPlay(d.page);
      ok('Y0m MUTATION: without the map\'s word FIRST PLAY falls to the 45 s fallback', !!fp && fp.why === '45 s after BEGIN', fp ? fp.why + ' at ' + (fp.ms / 1000).toFixed(1) + ' s' : 'never in 60 s');
      await d.close();
    } catch (e) { ok('Y0m ran', false, String(e.message).slice(0, 220)); }
  }
  console.log('\nYOUR MAIN GUY LEADS THE WALK: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
