/* ==========================================================================
   EVERY MAN IS DRAWN AND SEARCHES  (SCAVENGE FOUR, 12/15/26; ask row 1193, after rows 1178 and 1179)

   PAOLO 12/15, after SCAVENGE THREE's BUILD 12/15e ('every man on the ground'): 'and the ryhtym looting mini game my people are
   invisible not doing searching animations so keep that in mind'.

   12/15e drew 12 of 12 in the harness and his men were still blank on his phone. REPRODUCED: the harness's late save had no man made
   in the maker; his has (bohemia.main.v1, look 'main', composed from his parts by engine/bohemia_man_kit.js, never a file), and the
   scavenge page asked the server for fight_rig/main.webp, failed, kept the failure, and never drew him. So this gate plays from his
   late save WITH A MADE MAN, and then takes his pictures away the ways a phone does.

   FROM HIS LATE SAVE (the day-52 company of tools/bohemia_coordinator_late_save_eyes.js's seed, plus a made main man), at the three
   sizes of his standing screen law 17 (a phone upright 390x844, on its side 844x390, his laptop 1920x1080), a camp's lot searched with
   a real finger (a mouse on the laptop):
     D1 EVERY MAN IN THE PARTY IS DRAWN, THE MAN HE MADE INCLUDED: every man the board dealt is drawn this frame and SEEN by his own
        pixels (the game's canvas read with him and with only him left out: window.__SCAV_HIDE).
     D2 PICTURES DROPPED: every man's picture let go mid-play (each sheet's bitmap closed, the way a phone drops what it decoded) and
        every cut drawing forgotten: every man is drawn again within 4 s.
     D3 NO MEMORY FOR A CANVAS (Safari's cap on canvases: a canvas with no memory draws nothing and reads back empty; simulated: every
        canvas made from now on draws nothing): his cut drawings forgotten, every man is still drawn within 2 s.
     D4 THE FIRST FETCH FAILS (phone upright only; a dropped connection: the first two fetches of every atlas from each scavenge page
        are cut (the sheet loader tries a second way on its own) and the whole sheets answer 404, as on the published site where only
        the atlases ship): every man drawn within 9 s, his sheet asked again.
     D5 A PAGE WITH NOBODY ABOVE IT (phone upright only): the made man composed on the scavenge page itself (window.__SCAV_MADE_HERE),
        his picture dropped: he is drawn again within 25 s (the kit composes him in slices).
     S1 A MAN WALKING TO A FIND WALKS: sent by the phone's row, his drawing is his walk (cols 1 to 6), more than one key of it.
     S2 EVERY MAN ON A FIND SEARCHES: through the phrase his drawing is a search move (a town move: loot or unpack; or down on a knee
        where his look has none), never a stand, a carry or a swing, and it moves: at least three different keys.
     S3 ON THE BEAT: every change of his search move lands on the song's own grid (three keys a beat): the first frame past a key,
        never between two keys.
     S4 THE FIND: the phrase played on the beat, the find comes out and he lifts it and looks at it (the act's pull) within two beats,
        then stands holding it.
   PLANTED (upright, on the live game): the old ways must go red:
     P1 window.__SCAV_NO_REFETCH + pictures dropped: D2 red (a lost picture stays lost)
     P2 window.__SCAV_CEL_TRUSTS_ANY + no memory for a canvas: D3 red (an empty cut kept as 'nobody here')
     P3 window.__SCAV_NO_MADE + his picture dropped: D1 red for the made man (asked as a file that is not there)
     P4 window.__SCAV_STILL_SEARCH: S2 red (the still poses: a stand at the car, a swing at the door)

   Run: node gates/every_man_is_drawn_and_searches_gate.js [--size phone_portrait|phone_landscape|widescreen] [--shots DIR]
   About 3 minutes a size.
   ========================================================================== */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 700) + ']' : '')); return g; };
const red = (m, bad) => ok('PLANTED: ' + m + ' goes red', !!bad, bad ? 'caught' : 'NOT CAUGHT: the check passed a planted wrong thing');
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const SIZE = arg('--size'), SHOTS = arg('--shots');
const SIZES = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(s => !SIZE || s === SIZE);
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8]];
/* the man he made, as the maker writes him (RUN THREE, rule 263(b)): not the kit's own man, so he is composed from parts */
const MADE = { look: 'main', made: true, name: 'CHUY', at: 1765800000000, parts: { outfit: 'jacket', skin: 'olive', hair: 'buzz', colour: 'black', beard: null, mark: null } };
const cityOf = P => P.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url()));
const townOf = P => P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()));
const shot = async (P, name, clip) => { if (SHOTS) await P.screenshot(Object.assign({ path: path.join(SHOTS, name + '.png') }, clip ? { clip } : {})).catch(() => {}); };

async function lateSave(size) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" +
    'try { localStorage.setItem(\'bohemia.main.v1\', ' + JSON.stringify(JSON.stringify(MADE)) + '); } catch (e) {}';
  const d = await drive.open({ profile: size, fog: false, engage: false, arm });
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
  await d.fr.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
  }, [HIRES]);
  await d.page.waitForTimeout(2500);
  return d;
}
const fingerOf = (P, size) => async (x, y) => { if (size === 'widescreen') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); };
async function town(P, b) {
  const fr = cityOf(P); if (!fr) return null;
  await fr.evaluate(b => { city.x = b.x; city.y = b.y; loopOpenTown({ name: b.n, x: b.x, y: b.y, tier: b.t }); }, b).catch(() => {});
  for (let i = 0; i < 160; i++) { await P.waitForTimeout(250);
    for (const x of townOf(P))
      if (await x.evaluate(n => { try { const S = BohemiaSettlement; return S.ready() && S.state.place && S.state.place.name === n && !document.getElementById('arrive') && S.picIn(); } catch (e) { return false; } }, b.n).catch(() => false)) return x;
    if (i === 40) await fr.evaluate(() => { try { btwFrameRest(); } catch (e) {} }).catch(() => {}); }
  return null;
}
async function search(P, sf, tap) {
  const fb = await (await sf.frameElement()).boundingBox(); let btn = null;
  for (let k = 0; k < 6 && !btn; k++) { const q = await sf.evaluate(() => BohemiaSettlement.where('lot')).catch(() => null); if (!q) return { nolot: true };
    await tap(fb.x + q.x, fb.y + q.y); await P.waitForTimeout(800);
    btn = await sf.evaluate(() => { if (BohemiaSettlement.state.open !== 'lot') return null; const e = [...document.querySelectorAll('#sbody .act')].find(x => /Search the lot/.test(x.textContent || '')); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null); }
  if (!btn) return { nobutton: true };
  await tap(fb.x + btn.x, fb.y + btn.y);
  let gf = null, st = null;
  for (let i = 0; i < 300; i++) { try { const h = await sf.$('#scavgame'); gf = h ? await h.contentFrame() : null; } catch (e) { gf = null; }
    st = gf ? await gf.evaluate(() => window.SCAV && SCAV.phase).catch(() => null) : null; if (['play', 'empty', 'failed', 'closed'].includes(st)) break; await P.waitForTimeout(250); }
  if (st !== 'play') return { phase: st };
  await P.waitForTimeout(1600);
  return { gf };
}

/* D: every man drawn this frame and seen by his own pixels; waits up to ms for all of them */
const DRAWN = (ms) => (async () => {
  const S = SCAV, cv = document.getElementById('g'), cx = cv.getContext('2d'), D = cv.width / innerWidth;
  const raf = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const ink = (b) => { const X = Math.max(0, Math.floor(b.x * D)), Y = Math.max(0, Math.floor(b.y * D)), w = Math.min(cv.width - X, Math.ceil(b.w * D)), h = Math.min(cv.height - Y, Math.ceil(b.h * D));
    if (w <= 0 || h <= 0) return 0; const d = cx.getImageData(X, Y, w, h).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return n / (w * h); };
  const t0 = performance.now(); let miss = S.men.map(m => m.name);
  while (performance.now() - t0 < ms) { await raf(); const now = performance.now(); miss = S.men.filter(m => !(m._drawn && now - m._drawn.at < 120 && m._drawn.at > t0 + 40)).map(m => m.name);   /* drawn since the ask, not a frame from before it */ if (!miss.length) break; await new Promise(r => setTimeout(r, 100)); }
  const out = { n: S.men.length, crew: S.board.crew.length, bad: [], seen: {}, ms: Math.round(performance.now() - t0), made: S.made || null, refetched: S.refetched | 0, dead: S.deadCuts | 0,
    moves: S.men.map(m => m._drawn ? String(m._drawn.move).split(':')[0] : 'none') };
  if (S.men.length !== S.board.crew.length) out.bad.push(S.men.length + ' men of the ' + S.board.crew.length + ' the board dealt');
  miss.forEach(n => out.bad.push(n + ' is not drawn'));
  for (const m of S.men) { if (miss.indexOf(m.name) >= 0) continue;
    const b0 = m._drawn, b = { x: b0.x - 4, y: b0.y - 4, w: b0.w + 8, h: b0.h + 8 }; let on = 1, off = 0;
    for (let k = 0; k < 2; k++) { window.__SCAV_HIDE = m.i; await raf(); off = Math.max(off, ink(b)); window.__SCAV_HIDE = null; await raf(); on = Math.min(on, ink(b)); }
    window.__SCAV_HIDE = null; const own = on - off; out.seen[m.name] = +own.toFixed(3);
    if (!(own >= 0.03)) out.bad.push(m.name + ' is not seen on the glass (' + (own * 100).toFixed(1) + '% of his box is his)'); }
  return out;
})();
const drawn = (gf, ms) => gf.evaluate(DRAWN, ms).catch(e => ({ bad: ['the board could not be read: ' + e.message] }));
/* a phone drops the pictures: every sheet's bitmap closed (an image's address dropped), every cut drawing forgotten */
const DROP = () => { const S = SCAV; let n = 0; Object.keys(S.sheets).forEach(f => { const h = S.sheets[f], im = h && h.img, a = im && (im.atlas || im);
  try { if (a && typeof a.close === 'function') { a.close(); n++; } else if (a && a.removeAttribute) { a.removeAttribute('src'); n++; } } catch (e) {} }); S.cels = {}; S.cutWant = {}; S.cutQ = []; S.celT = null; return n; };
/* Safari's cap on canvases: every canvas made from now on draws nothing and reads back empty (the live board's are kept) */
const DEAD = () => { if (window.__DEAD_ON) return; window.__DEAD_ON = true; const live = new WeakSet([...document.querySelectorAll('canvas')]), orig = HTMLCanvasElement.prototype.getContext;
  const KEEP = new Set(['getImageData', 'measureText', 'getTransform', 'getContextAttributes', 'isPointInPath', 'isPointInStroke', 'createImageData', 'createLinearGradient', 'createRadialGradient', 'createPattern', 'save', 'restore', 'setTransform', 'resetTransform', 'transform', 'translate', 'scale', 'rotate', 'beginPath', 'closePath', 'moveTo', 'lineTo', 'arc', 'rect', 'ellipse', 'clip', 'setLineDash', 'getLineDash']);
  HTMLCanvasElement.prototype.getContext = function (type, o) { const c = orig.call(this, type, o); if (type !== '2d' || !c || live.has(this)) return c; if (this.__dead) return this.__dead;
    const P = new Proxy(c, { get(t, k) { const v = t[k]; if (typeof v === 'function') return KEEP.has(k) ? v.bind(t) : function () {}; return v; }, set(t, k, v) { t[k] = v; return true; } });
    this.__dead = P; window.__DEAD_MADE = (window.__DEAD_MADE | 0) + 1; return P; };
  SCAV.cels = {}; SCAV.cutWant = {}; SCAV.cutQ = []; SCAV.celT = null; SCAV.cutNo = {}; };

/* the phone's row sends a man; his drawing sampled every frame from the tap to the find and after, on the song's clock */
async function playWatched(P, gf, tap, opts) {
  const row = await P.evaluate((want) => { const all = [...document.querySelectorAll('#bohphone.on .scv .sr')].filter(b => !b.classList.contains('hold') && !b.classList.contains('done'));
    const e = all.find(b => !want || b.dataset.k === want) || all[0]; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, k: e.dataset.k }; }, opts.kind || null).catch(() => null);
  if (!row) return null;
  await gf.evaluate(() => { window.__WATCH = []; window.__WATCH_ON = true; const f = () => { if (!window.__WATCH_ON) return; const S = SCAV, A = S.act, m = A ? A.man : (S.__last || null); if (A) S.__last = A.man;
    if (m && m._drawn) window.__WATCH.push({ t: performance.now(), b: (m._drawn.at - S.clk.t0) / S.clk.bm, bm: S.clk.bm, pose: m.pose, phase: A ? A.phase : null, move: m._drawn.move, at: m._drawn.at, name: m.name, kind: A ? A.spot.kind : null });
    requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await tap(row.x, row.y);
  for (let i = 0; i < 200; i++) { if (await gf.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await P.waitForTimeout(40); }
  const a = (await gf.evaluate(() => SCAV.state())).act, gb = await (await gf.frameElement()).boundingBox();
  if (!a) return { row, watch: [] };
  if (opts.shot) { await P.waitForTimeout(1200); const bx = await gf.evaluate(() => { const m = SCAV.act && SCAV.act.man; return m && m._drawn ? m._drawn : null; });
    if (bx) await shot(P, opts.shot + '_searching', { x: Math.max(0, gb.x + bx.x - 80), y: Math.max(0, gb.y + bx.y - 90), width: Math.min(gb.width, bx.w + 160), height: bx.h + 150 }); }
  for (const n of a.notes) {
    await gf.evaluate(at => new Promise(r => { const f = () => { const dd = at - performance.now(); dd <= 1 ? r() : setTimeout(f, Math.min(dd, 25)); }; f(); }), n.at);
    if (n.type === 'up') { await P.mouse.up().catch(() => {}); continue; }
    if (a.kind === 'car' && n.type === 'down') { await P.mouse.move(gb.x + gb.width * 0.3, gb.y + gb.height * 0.5); await P.mouse.down(); continue; }
    await tap(gb.x + gb.width * 0.3, gb.y + gb.height * 0.5);
  }
  for (let i = 0; i < 250; i++) { if (await gf.evaluate(() => !SCAV.act)) break; await P.waitForTimeout(60); }
  if (opts.shot) { await P.waitForTimeout(700); const bx = await gf.evaluate(() => { const m = SCAV.__last; return m && m._drawn ? m._drawn : null; });
    if (bx) await shot(P, opts.shot + '_lifts_the_find', { x: Math.max(0, gb.x + bx.x - 80), y: Math.max(0, gb.y + bx.y - 90), width: Math.min(gb.width, bx.w + 160), height: bx.h + 150 }); }
  await P.waitForTimeout(4200);
  const watch = await gf.evaluate(() => { window.__WATCH_ON = false; return window.__WATCH; });
  const res = await gf.evaluate(() => SCAV.finds.slice(-1)[0] || null);
  return { row, watch, res, kind: a.kind };   /* (the kind of the thing he played) */
}
/* S1 to S4 from one watched spot */
function judgeSearch(W, size) {
  const w = W.watch || [], out = {};
  const walk = w.filter(q => q.phase === 'walk'), ph = w.filter(q => q.phase === 'phrase'), after = w.filter(q => !q.phase);
  const col = q => +String(q.move).split(':').pop();
  out.walk = { n: walk.length, keys: [...new Set(walk.map(q => q.move))] };
  out.S1 = walk.length === 0 || (walk.every(q => /^(cel|direct):[1-6]$/.test(q.move)) && (walk.length < 8 || out.walk.keys.length >= 2));
  const isSearch = q => /^act:(loot|unpack):/.test(q.move) || /^(cel|direct):15$/.test(q.move);
  const bad = ph.filter(q => !isSearch(q)), keys = [...new Set(ph.map(q => q.move))];
  out.phrase = { n: ph.length, keys: keys.slice(0, 12), bad: bad.slice(0, 3).map(q => q.move) };
  out.S2 = ph.length >= 20 && bad.length === 0 && keys.length >= 3;
  /* every change of a town move is the first frame past one of the song's keys (the frame before it was before that key): never
     between keys. Printed: how far past the key that frame was (a frame's length on this box) */
  const ch = [], off = []; for (let i = 1; i < ph.length; i++) if (ph[i].move !== ph[i - 1].move && /^act:/.test(ph[i].move) && /^act:/.test(ph[i - 1].move)) {
    const kb = ph[i].b * 3, frac = kb - Math.floor(kb); ch.push(Math.round(frac * (ph[i].bm || 500) / 3)); if (Math.floor(kb) === Math.floor(ph[i - 1].b * 3)) off.push(i); }
  out.S3ms = ch; out.S3off = off.length; out.S3 = ch.length >= 2 && off.length === 0;
  /* S4: after a find, the lift (the act's pull) within two beats of the phrase's end, then standing holding it */
  const end = ph.length ? ph[ph.length - 1].b : null, lift = after.filter(q => /^act:(loot|unpack):(LO|UN)_pull/.test(q.move));
  out.got = W.res && W.res.got; out.lift = lift.length ? +(lift[0].b - end).toFixed(2) : null; out.after = [...new Set(after.map(q => q.move))].slice(0, 10);
  out.S4 = !out.got ? null : lift.length > 0 && lift[0].b - end <= 2.05 && after.some(q => /^(cel|direct):18$/.test(q.move));
  return out;
}

async function run(size) {
  console.log('-- ' + size + ' (demo, his late save with the man he made)');
  const d = await lateSave(size), P = d.page, tap = fingerOf(P, size), errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const sh = (n) => size + '_' + n;
  try {
    const bases = (await cityOf(P).evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ n, t: mapTierOf(n), x: bs[n].x, y: bs[n].y })); })).filter(b => b.t === 'camp');
    const b = bases.find(x => x.n === 'Homeless') || bases[0];
    const sf = await town(P, b); if (!ok(size + ' ' + b.n + ' the camp came up', !!sf)) return;
    /* D4 is armed before the lot is tapped: the scavenge page's first fetch of every atlas is cut, its whole sheets answer 404 (the site's) */
    const cut = new Map(); let cuts = 0;   /* per page: the warm copy and the page he plays each lose their own first fetch */
    if (size === 'phone_portrait') await P.context().route(/\/slices\/fight_rig\/.*\.webp$/, (route, req) => {
      let fr = null; try { fr = req.frame(); } catch (e) { fr = null; }
      if (!fr || !/BOHEMIA_SCAVENGE/.test(fr.url())) return route.continue();
      const u = req.url();
      if (/\/fight_rig\/packed\//.test(u)) { const seen = cut.get(fr) || new Map(); cut.set(fr, seen); const k = seen.get(u) | 0; if (k < 2) { seen.set(u, k + 1); cuts++; return route.abort('connectionreset'); } return route.continue(); }
      return route.fulfill({ status: 404, body: '' });
    });
    const g = await search(P, sf, tap);
    if (!ok(size + ' ' + b.n + ' SEARCH THE LOT opens the game', !!g.gf, JSON.stringify(g))) return;
    const gf = g.gf;
    const crew = await gf.evaluate(() => SCAV.men.map(m => m.file));
    ok(size + ' the board dealt the man he made (main.webp) among ' + crew.length + ' men', crew.indexOf('main.webp') >= 0, crew.join(' '));
    let D = await drawn(gf, size === 'phone_portrait' ? 9000 : 6000);
    if (size === 'phone_portrait') ok(size + ' D4 THE FIRST FETCH FAILS: ' + cuts + ' atlas fetches cut and the whole sheets 404: every man drawn (' + D.n + ' of ' + D.crew + ', asked again ' + D.refetched + 'x, in ' + D.ms + ' ms)',
      D.bad.length === 0 && cuts > 0 && D.refetched > 0, D.bad.join('; ') || JSON.stringify(D.seen));
    ok(size + ' D1 EVERY MAN DRAWN, the man he made included (' + D.made + '): ' + D.n + ' of ' + D.crew + ', each seen by his own pixels', D.bad.length === 0 && /borrowed|made here/.test(D.made || '') && !/failed/.test(D.made || ''), D.bad.join('; ') || JSON.stringify(D.seen));
    if (size === 'phone_portrait') await P.context().unroute(/\/slices\/fight_rig\/.*\.webp$/).catch(() => {});
    await shot(P, sh('board'));
    /* D2 pictures dropped */
    let n = await gf.evaluate(DROP); D = await drawn(gf, 4000);
    ok(size + ' D2 PICTURES DROPPED (' + n + ' sheets let go, every cut forgotten): every man drawn again within 4 s (' + D.ms + ' ms, asked again ' + D.refetched + 'x)', D.bad.length === 0, D.bad.join('; ') || JSON.stringify(D.seen));
    /* S1 to S4: a spot played, watched frame by frame */
    /* each size a different thing (a house's door upright, the junk on its side, a car on the laptop; the first open one where the lot has none) */
    const W = await playWatched(P, gf, tap, { shot: SHOTS ? sh('man') : null, kind: { phone_portrait: 'house', phone_landscape: 'ground', widescreen: 'car' }[size] });
    const J = judgeSearch(W || {}, size);
    ok(size + ' S1 A MAN WALKING TO A FIND WALKS (a ' + (W && W.kind) + ')', J.S1, JSON.stringify(J.walk));
    ok(size + ' S2 EVERY MAN ON A FIND SEARCHES: a search move every frame of the phrase, never a stand, and it moves', J.S2, JSON.stringify(J.phrase));
    ok(size + ' S3 ON THE BEAT: every change of his move is the first frame past one of the song\'s keys, never between keys (' + J.S3ms.join(' ') + ' ms past the key)', J.S3, J.S3off + ' changes between keys');
    if (J.S4 !== null) ok(size + ' S4 THE FIND: he lifts it and looks (' + J.lift + ' beats after the phrase), then stands holding it', J.S4, JSON.stringify({ lift: J.lift, after: J.after }));
    else ok(size + ' S4 THE FIND: the phrase played on the beat brought nothing out', false, JSON.stringify(W && W.res));
    if (size === 'phone_portrait') {   /* (before D3: the kit composes him on canvases) */
      /* D5: nobody above has him: composed on this page */
      await gf.evaluate(() => { window.__SCAV_MADE_HERE = true; const h = SCAV.sheets['main.webp']; try { BohemiaSheets.release(h); } catch (e) {} SCAV.cels = {}; });
      D = await drawn(gf, 25000);
      ok(size + ' D5 A PAGE WITH NOBODY ABOVE IT: the man he made composed on the scavenge page (' + D.made + '), drawn again (' + D.ms + ' ms)', D.bad.length === 0 && /made here/.test(D.made || '') && !/failed/.test(D.made || ''), D.bad.join('; ') || D.made);
      await gf.evaluate(() => { window.__SCAV_MADE_HERE = false; });
    }
    /* D3 no memory for a canvas */
    await gf.evaluate(DEAD); D = await drawn(gf, 2000);
    const dead = await gf.evaluate(() => window.__DEAD_MADE | 0);
    ok(size + ' D3 NO MEMORY FOR A CANVAS (' + dead + ' canvases made dead): every man still drawn (' + D.moves.filter(x => x === 'direct').length + ' straight from his sheet)', D.bad.length === 0 && dead > 0, D.bad.join('; ') || JSON.stringify(D.seen));
    await shot(P, sh('board_no_canvas_memory'));
    if (size === 'phone_portrait') {
      /* PLANTED: the old ways, each must go red */
      await gf.evaluate(() => { window.__SCAV_NO_REFETCH = true; }); await gf.evaluate(DROP); D = await drawn(gf, 3000);
      red('P1 a lost picture stays lost (__SCAV_NO_REFETCH)', D.bad.length > 0);
      await gf.evaluate(() => { window.__SCAV_NO_REFETCH = false; }); await drawn(gf, 6000);
      await gf.evaluate(() => { window.__SCAV_CEL_TRUSTS_ANY = true; window.__DEAD_ON = false; }); await gf.evaluate(DEAD); D = await drawn(gf, 2500);
      red('P2 an empty cut kept as nobody (__SCAV_CEL_TRUSTS_ANY) on canvases with no memory', D.bad.length > 0);
      await gf.evaluate(() => { window.__SCAV_CEL_TRUSTS_ANY = false; SCAV.cels = {}; SCAV.cutNo = {}; }); await drawn(gf, 4000);
      /* the old page: no kit on it (the kit D5 loaded is put aside for the plant) and the made man asked as a file */
      await gf.evaluate(() => { window.__SCAV_NO_MADE = true; window.__KIT_ASIDE = window.BohemiaManKit; window.BohemiaManKit = undefined; const h = SCAV.sheets['main.webp']; try { BohemiaSheets.release(h); } catch (e) {} SCAV.cels = {}; }); D = await drawn(gf, 4000);
      red('P3 the man he made asked as a file (__SCAV_NO_MADE): he is not drawn', D.bad.some(x => /CHUY/.test(x)));
      await gf.evaluate(() => { window.__SCAV_NO_MADE = false; window.BohemiaManKit = window.__KIT_ASIDE; }); await drawn(gf, 9000);
      await gf.evaluate(() => { window.__SCAV_STILL_SEARCH = true; });
      const W2 = await playWatched(P, gf, tap, {}); const J2 = judgeSearch(W2 || {}, size);
      red('P4 the still poses (__SCAV_STILL_SEARCH): S2', W2 && W2.watch && W2.watch.length ? !J2.S2 : false);
      await gf.evaluate(() => { window.__SCAV_STILL_SEARCH = false; });
    }
    ok(size + ' no page error', errs.length === 0, errs.join(' | '));
  } finally { await d.close(); }
}

(async () => {
  console.log('\nEVERY MAN IS DRAWN AND SEARCHES (SCAVENGE FOUR, ask row 1193)\n');
  for (const s of SIZES) { try { await run(s); } catch (e) { ok(s + ' ran', false, e.stack || e.message); } }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
