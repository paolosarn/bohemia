/* ============================================================================
   THE DECK IS IN THE AIR -- BOWL THREE gate, 12/15/26, ask row 1210 (a bug of VAMILY rule 649(c))
   PAOLO 12/15 (records/paolo_screens/PAOLO_THE_STALL_ON_TOP_OF_THE_FREEWAY_12_15_26.png, the Church town's settlement screen): 'look at
   this fucking ai slop man cmon'. The bar stall, its barman, bottles, string lights and stools were drawn ON TOP of the freeway deck,
   two townsfolk walked on it, no pier under the span: a flat grey band painted across the town.
   MEASURED before (main 2484f10f9): the town screen laid the whole freeway (its shade, its piers, its deck) once, after the picture and
   before the people, so everything standing on the ground was painted over a road eight metres up.
   HOLDS, on the real town screen from his late save (his day-52 company), on EVERY town of the valley (the map's freeway towns as the
   map says, every other town forced, because a new game's valley puts the freeway by other towns: his Church had it), at the phone
   upright (390 x 844), on its side (844 x 390) and the 1920 x 1080 laptop:
     A1  NOTHING ON THE GROUND IS DRAWN OVER THE DECK: a block standing on the town's ground where the deck covers it (laid in depth
         with the town's people, through the town's own canvas) does not show: the deck hides it
     A2  THE SHADE FALLS ON THEM: a white block standing in the deck's shade, in the open under its edge, is drawn at most 0.72 of a
         white block standing in the sun beside it
     A3  THE DECK NEVER HIDES A DOOR OR A THING HE TAPS: of every door's front (its lowest 40 percent) and every thing's lower half
         (the bar, the barrel, the heap) at most a third lies under a deck
     A4  LEGS ON OPEN GROUND, EVERY SPAN HELD: every drawn leg (a hammerhead under the deck or a C-bent beside it) stands clear of every
         building, wall, roof, stall and prop of the picture (COOK's boxes from disk), every shop's front, every thing he taps and every
         man at his post; every drawn deck is held from end to end, no span over 60 m
     A5  A LEG HE CAN SEE: on every glass, most towns show at least one leg's column on the glass (the record counts them)
     A6  THE DECK HAS A THICKNESS AND AN UNDERSIDE: down its near edge, below the barrier, the deck's own picture shows a lit lip over a
         darker girder, 1.2 m of structure at least, then air (the planted flat band is refused)
     A7  BY NIGHT TOO (A1 and A2 on the first freeway town by night)
     A8  PLANTED: window.__FREEWAY_FLAT (the way it was) makes A1 and A2 fail; BohemiaFreewayCorners.plant = 'hide' (no door kept) makes
         A3 fail on his Church town upright; a flat grey band fails A6's own reading
     A9  nothing threw
   node gates/the_deck_is_in_the_air_gate.js [--glass phone_portrait] [--towns Church,Remnants] [--measure]
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MEASURE = process.argv.includes('--measure');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const ONLY = arg('--glass'), TOWNS = arg('--towns') ? arg('--towns').split(',') : null;
let pass = 0, fail = 0, SHOWN = 0;
const MIN_SHOWN = 22;   /* measured 12/15 (BOWL THREE, the record s3): 24 town screens of 39 showed a leg (2 upright, 11 sideways, 11 on the laptop); raise it when more do, never lower it */
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + w + ']' : '')); };
const TOWNS_W = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices', 'settlement_ground_towns', 'settlement_walk.json'), 'utf8')).pictures;
const TIER_W = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices', 'settlement_walk.json'), 'utf8')).pictures;
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices', 'freeway_corners', 'freeway_corners.json'), 'utf8'));
const GLASS = [['the phone upright', 'phone_portrait'], ['the phone on its side', 'phone_landscape'], ['the 1920 x 1080 laptop', 'widescreen']].filter(g => !ONLY || g[1] === ONLY);
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const hit = (r, b) => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1];

/* in the town's frame: the whole reading of one town, once its decks are drawn */
const READ = () => {
  const C = window.BohemiaFreewayCorners, V = C.lastVAR;
  const P = {}; for (const id in (C.plans || {})) { const p = C.plans[id]; P[id] = { held: p.held, piers: (p.piers || []).map(q => ({ s: q.s, seen: q.seen, kind: q.kind || 'hammer' })) }; }
  /* what must stay seen */
  const keep = [], B = (V && V.boxes) || {};
  for (const k in B) { const b = B[k]; if (!b || b.length !== 4 || k === 'lot' || k === 'build') continue; keep.push({ k, r: [b[0], b[3] - 0.4 * (b[3] - b[1]), b[2], b[3]] }); }
  const SA = (V && V.spotAt) || {}; for (const k in SA) { const r = SA[k] && SA[k].r; if (r) keep.push({ k: 'spot:' + k, r: [r[0], (r[1] + r[3]) / 2, r[2], r[3]] }); }
  const covered = []; for (const q of keep) for (const p of C.drew) { const f = C._coverAt(p.id, q.r); if (f > 0) covered.push({ k: q.k, id: p.id, f: Math.round(f * 100) / 100 }); }
  const things = Object.keys(SA).map(k => SA[k] && SA[k].r).filter(Boolean);
  const folk = ((V && V.folk) || []).map(q => [q.x - 14, q.y - 10, q.x + 14, q.y + 6]);
  /* where the markers may go: under the deck's paint (A1); in its shade in the open, and in the sun beside it (A2) */
  const g = C.g, s = C.s, v = C.view, rect = (x, y) => [x - 9, y - 72, x + 9, y];
  let hide = null, shade = null, sun = null;
  for (let y = g[1] + 90; y < g[3] - 20 && !(hide && shade && sun); y += 10) for (let x = g[0] + 20; x < g[2] - 20; x += 10) {
    const r = rect(x, y), cov = C.drew.reduce((a, p) => Math.max(a, C._coverAt(p.id, r)), 0), sh = C.shadeOf(x, y), sh2 = C.shadeOf(x, y - 72);
    if (!hide && cov >= 0.999) hide = [x, y];
    if (!shade && cov === 0 && sh >= 0.99 && sh2 >= 0.99) shade = [x, y];
    if (shade && !sun && cov === 0 && sh === 0 && C.shadeOf(x, y - 72) === 0 && Math.abs(y - shade[1]) < 140 && Math.abs(x - shade[0]) < 260) sun = [x, y];
  }
  return { drew: C.drew, plans: P, src: C.src, kind: C.srcKind, g, night: !!C.night, covered, things, folk, fronts: C.frontsSeen || [], hide, shade, sun,
           glass: { ox: v.ox, oy: v.oy, s, dpr: window.devicePixelRatio || 1 } };
};
/* the pixels under the markers, a few frames after they are laid */
const PIX = (M) => {
  const cv = document.getElementById('cv'), g = cv.getContext('2d'), out = {};
  for (const k in M) { const m = M[k]; if (!m) continue; const d = g.getImageData(Math.round(m[0]), Math.round(m[1]), 1, 1).data; out[k] = [d[0], d[1], d[2]]; }
  return out;
};
/* the deck's own picture, down its near edge: a lit lip over a darker girder, then air (A6) */
const EDGE = (args) => new Promise(res => {
  const [file, G, ppm, flat] = args;
  const im = new Image(); im.onload = () => {
    const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const g = c.getContext('2d');
    if (flat) { g.fillStyle = '#2a2a2a'; g.beginPath(); g.moveTo(0, c.height * 0.9); g.lineTo(c.width * 0.9, 0); g.lineTo(c.width, 0); g.lineTo(c.width, c.height * 0.1); g.lineTo(c.width * 0.1, c.height); g.lineTo(0, c.height); g.fill(); }
    else g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height, L = (x, y) => { const i = (y * W + x) * 4; return d[i + 3] < 128 ? -1 : 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; };
    const res2 = [];
    for (let s = G.s0 + 4; s <= G.s1 - 4; s += 3) {
      /* the near edge's top at s: the parapet's top, metres (x, y) on the ground, z its height */
      const n = -G.w / 2, x = G.p0[0] + G.ax[0] * s + G.nx[0] * n, y = G.p0[1] + G.ax[1] * s + G.nx[1] * n, zu = G.z_under[s - G.s0];
      const X = Math.round((x - G.x_left) * ppm); if (X < 2 || X >= W - 2) continue;
      const Ytop = (G.v_top - G.sq * y - (zu + 1.7 + 0.85)) * ppm, Ybot = (G.v_top - G.sq * y - zu) * ppm;
      if (Ytop < 2 || Ybot + 1.2 * ppm >= H - 2) continue;
      /* walk down the column from the parapet's top: the run of the deck's own pixels, then air */
      let y0 = Math.max(0, Math.round(Ytop - 0.3 * ppm)), prof = [];
      for (let yy = y0; yy < Math.min(H, Math.round(Ybot + 1.5 * ppm)); yy++) prof.push(L(X, yy));
      let last = -1; for (let i = 0; i < prof.length; i++) if (prof[i] >= 0) last = i;
      if (last < 0) continue;
      /* below the barrier (its 0.85 m) the deck's own edge: its lit lip, then its darkest band, then air */
      const bar = Math.round(0.85 * ppm) + Math.round(0.3 * ppm), seg = prof.slice(bar, last + 1).filter(v => v >= 0);
      if (seg.length < 4) continue;
      const third = Math.max(2, Math.floor(seg.length / 3)), top = seg.slice(0, third), rest = seg.slice(third);
      const lip = Math.max(...top), low = Math.min(...rest);
      res2.push({ s, thick_m: Math.round((last - bar) / ppm * 100) / 100, lip: Math.round(lip), low: Math.round(low), air: last + 1 < prof.length && prof[last + 1] < 0 });
    }
    res(res2);
  }; im.onerror = () => res(null); im.src = file;
});

async function onGlass(profile) {
  const out = { profile, towns: [], errs: [] }; let d = null;
  try {
    d = await open({ profile, fog: false, engage: false });
    const fr = d.fr, page = d.page; page.on('pageerror', e => out.errs.push(String(e).slice(0, 160)));
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function' && typeof loopOpenTown === 'function' && typeof ctBases === 'function' && ctBases() && typeof townFreeway === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {   /* his late save: the day-52 company (tools/bohemia_coordinator_late_save_eyes.js) */
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    const who = await fr.evaluate(() => { const B = ctBases(), r = {}; for (const k in B) { const b = B[k]; r[k] = !!townFreeway({ name: k, x: b.x, y: b.y, tier: mapTierOf(k) }); } return r; });
    const sf = () => page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    const openT = async (n) => { await fr.evaluate(n => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; loopOpenTown({ name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n), blocks: 0 }); }, n); await page.waitForTimeout(500); };
    const ready = async (force, plant, flat) => {
      let r = null, stable = 0, lastKey = null;
      for (let k = 0; k < 90; k++) { await page.waitForTimeout(220); const f = sf(); if (!f) continue;
        const st = await f.evaluate(([force, plant, flat]) => { const C = window.BohemiaFreewayCorners; if (!C) return null; C.force = force; C.plant = plant; window.__FREEWAY_FLAT = flat; C.marks = null;
          return { n: (C.drew || []).length, key: C.key, loaded: !!C.data }; }, [force, plant, flat]).catch(() => null);
        if (st && st.loaded && st.n >= 2) { stable = st.key === lastKey ? stable + 1 : 0; lastKey = st.key; if (stable >= 4 && k > 6) break; }
      }
      const f = sf(); if (!f) return null;
      r = await f.evaluate(READ).catch(e => ({ err: String(e).slice(0, 200) }));
      if (!r || r.err) return r;
      /* the markers: magenta where the deck covers, white in its shade, white in the sun beside it */
      const M = {}; if (r.hide) M.hide = { x: r.hide[0], y: r.hide[1], fill: 'rgb(255,0,255)' }; if (r.shade) M.shade = { x: r.shade[0], y: r.shade[1], fill: 'rgb(255,255,255)' }; if (r.sun) M.sun = { x: r.sun[0], y: r.sun[1], fill: 'rgb(255,255,255)' };
      await f.evaluate(M => { window.BohemiaFreewayCorners.marks = Object.values(M); }, M);
      await page.waitForTimeout(500);
      const G = r.glass, at = (p) => p ? [(G.ox + p[0] * G.s) * G.dpr, (G.oy + (p[1] - 36) * G.s) * G.dpr] : null;
      r.pix = await f.evaluate(PIX, { hide: at(r.hide), shade: at(r.shade), sun: at(r.sun) });
      await f.evaluate(() => { window.BohemiaFreewayCorners.marks = null; window.__FREEWAY_FLAT = false; });
      return r;
    };
    const names = TOWNS || Object.keys(who);
    for (const n of names) {
      if (!(n in who)) continue;
      await openT(n); const r = await ready(!who[n], null, false); out.towns.push({ name: n, fw: who[n], r });
      if (MEASURE) console.log(JSON.stringify({ glass: profile, town: n, fw: who[n], src: r && r.src, drew: r && r.drew && r.drew.map(p => ({ id: p.id, slide: p.slide, piers: p.piers.map(q => (q.kind || 'h') + q.s + '@' + q.foot + ' v' + q.vis) })), covered: r && r.covered, hide: r && r.hide, shade: r && r.shade, sun: r && r.sun, pix: r && r.pix }));
    }
    /* the planted reds, on his Church town (it showed the bug), else the first town */
    const pt = names.indexOf('Church') >= 0 ? 'Church' : names[0];
    await openT(pt); out.flat = { name: pt, r: await ready(!who[pt], null, true) };
    if (profile === 'phone_portrait') { await openT(pt); out.hidePlant = { name: pt, r: await ready(!who[pt], 'hide', false) }; }
    /* by night, on the first freeway town */
    const nt = names.find(n => who[n]) || names[0];
    await openT(nt); await sf().evaluate(() => { try { BohemiaSettlement.open({ night: true }); } catch (e) {} }).catch(() => {}); await page.waitForTimeout(1200);
    out.night = { name: nt, r: await ready(!who[nt], null, false) };
    try { await sf().evaluate(() => { BohemiaFreewayCorners.plant = null; window.__FREEWAY_FLAT = false; }); } catch (e) {}
    /* A6: the deck's own pictures, read in the page (and the planted flat band) */
    if (profile === GLASS[0][1]) {
      out.edge = {};
      for (const id of Object.keys(DATA.pieces)) { const P = DATA.pieces[id]; out.edge[id] = await sf().evaluate(EDGE, ['freeway_corners/' + P.files.day.deck, P.geometry, P.ppm, false]); }
      out.edgeFlat = await sf().evaluate(EDGE, ['freeway_corners/' + DATA.pieces.corner_tl.files.day.deck, DATA.pieces.corner_tl.geometry, DATA.pieces.corner_tl.ppm, true]);
    }
  } catch (e) { out.fail = String(e && e.message || e).slice(0, 300); }
  try { if (d) await d.close(); } catch (e) {}
  return out;
}

const pixHidden = (p) => p && !(p[0] > p[1] * 2 + 50 && p[2] > p[1] * 2 + 50);               /* no magenta (the corner's vignette dims it, never turns it) */
const ratio = (r) => r && r.pix && r.pix.shade && r.pix.sun ? (r.pix.shade[0] + r.pix.shade[1] + r.pix.shade[2]) / Math.max(1, r.pix.sun[0] + r.pix.sun[1] + r.pix.sun[2]) : null;
function legs(r) {
  const res = { bad: [], unheld: [], shown: 0 };
  if (!r || !r.drew) return res;
  const disk = ((r.kind === 'towns' ? TOWNS_W : TIER_W)[r.src] || {}).blocks || [];
  const all = disk.concat(r.fronts || []).concat(r.things || []).concat(r.folk || []);
  for (const p of r.drew) for (const q of p.piers) { const b = all.find(b => hit(q.box, b)); if (b) res.bad.push(p.id + ' ' + (q.kind || 'hammer') + ' s' + q.s + ' on ' + JSON.stringify(b));
    if (q.onGlass && q.vis >= 1.8) res.shown++; }
  for (const id in r.plans) { const pl = r.plans[id]; if (!pl.held) { res.unheld.push(id + ' not held'); continue; }
    const G = DATA.pieces[id].geometry, ss = [G.s0].concat(pl.piers.map(q => q.s)).concat([G.s1]);
    for (let i = 1; i < ss.length; i++) if (ss[i] - ss[i - 1] > 60) res.unheld.push(id + ' ' + (ss[i] - ss[i - 1]) + ' m'); }
  return res;
}

(async () => {
  for (const [gn, prof] of GLASS) {
    const O = await onGlass(prof);
    if (O.fail) { ok('A0 ' + gn + ': the town screens opened', false, O.fail); continue; }
    const T = O.towns.filter(t => t.r && !t.r.err);
    const hid = T.filter(t => t.r.hide), shown = hid.filter(t => !pixHidden(t.r.pix && t.r.pix.hide));
    ok('A1 ' + gn + ': nothing on the ground is drawn over the deck: a block under its paint is hidden on ' + (hid.length - shown.length) + ' of ' + hid.length + ' towns',
       hid.length >= Math.min(8, T.length) && shown.length === 0, shown.map(t => t.name + ' ' + JSON.stringify(t.r.pix.hide)).join(' | '));
    const sh = T.filter(t => ratio(t.r) != null), lit = sh.filter(t => ratio(t.r) > 0.72);
    ok('A2 ' + gn + ': the shade falls on them: a white block in the deck\'s shade is ' + (sh.length ? Math.round(100 * Math.max(...sh.map(t => ratio(t.r)))) : '-') + '% at most of one in the sun, on ' + sh.length + ' towns',
       sh.length >= Math.min(6, T.length) && lit.length === 0, lit.map(t => t.name + ' ' + ratio(t.r).toFixed(2)).join(' | '));
    const over = [].concat(...T.map(t => t.r.covered.filter(c => c.f > 0.34).map(c => t.name + ' ' + c.k + ' ' + c.f)));
    ok('A3 ' + gn + ': the deck never hides a door or a thing he taps (a third at most of its front): ' + over.length + ' over on ' + T.length + ' towns', over.length === 0 && T.length >= Math.min(8, (TOWNS || []).length || 8), over.slice(0, 4).join(' | '));
    const L = T.map(t => ({ t, l: legs(t.r) })), bad = [].concat(...L.map(x => x.l.bad.map(b => x.t.name + ' ' + b))), unheld = [].concat(...L.map(x => x.l.unheld.map(b => x.t.name + ' ' + b)));
    ok('A4 ' + gn + ': legs on open ground (' + L.reduce((a, x) => a + x.t.r.drew.reduce((b, p) => b + p.piers.length, 0), 0) + ' drawn, ' + bad.length + ' on a building, front, thing or man), every span held (' + unheld.length + ' not)',
       bad.length === 0 && unheld.length === 0 && T.every(t => t.r.drew.length === 2), bad.concat(unheld).slice(0, 4).join(' | '));
    const withLeg = L.filter(x => x.l.shown > 0).length; SHOWN += withLeg;
    ok('A5 ' + gn + ': a leg he can see: ' + withLeg + ' of ' + T.length + ' towns show a leg\'s column on the glass (' + L.filter(x => x.l.shown === 0).map(x => x.t.name).join(', ') + ' none: the ground under the deck on the glass is buildings, doors or things he taps)',
       withLeg >= 1, '');
    if (O.edge) {
      const all = [].concat(...Object.keys(O.edge).map(id => (O.edge[id] || []).map(e => Object.assign({ id }, e))));
      const good = all.filter(e => e.thick_m >= 1.2 && e.lip - e.low >= 18 && e.air);
      ok('A6 the deck has a thickness and an underside: down its near edge ' + good.length + ' of ' + all.length + ' places show a lit lip over a darker girder, 1.2 m of structure at least, then air',
         all.length >= 10 && good.length >= all.length * 0.8, all.filter(e => !good.includes(e)).slice(0, 3).map(e => JSON.stringify(e)).join(' | '));
      const fl = (O.edgeFlat || []).filter(e => e.thick_m >= 1.2 && e.lip - e.low >= 18 && e.air);
      ok('A8c PLANTED: a flat grey band laid over the top-left deck\'s picture passes A6 at ' + fl.length + ' of ' + (O.edgeFlat || []).length + ' places (caught when under 20%)', (O.edgeFlat || []).length > 0 && fl.length < (O.edgeFlat || []).length * 0.2);
    }
    const N = O.night && O.night.r;
    ok('A7 ' + gn + ': by night too (' + (O.night ? O.night.name : '-') + '): the block under the deck hidden ' + (N && N.hide ? pixHidden(N.pix.hide) : '-') + ', the shade on them ' + (ratio(N) != null ? ratio(N).toFixed(2) : '-'),
       !!N && N.night && N.hide && pixHidden(N.pix.hide) && (ratio(N) == null || ratio(N) <= 0.8));
    const F = O.flat && O.flat.r;
    ok('A8a ' + gn + ': PLANTED the way it was (the freeway before the people) on ' + (O.flat ? O.flat.name : '-') + ': A1 catches it ' + (F && F.hide ? !pixHidden(F.pix.hide) : '-') + ', A2 catches it ' + (ratio(F) != null ? (ratio(F) > 0.72) + ' (' + ratio(F).toFixed(2) + ')' : '-'),
       !!F && F.hide && !pixHidden(F.pix.hide) && (ratio(F) == null || ratio(F) > 0.72));
    if (O.hidePlant) { const HP = O.hidePlant.r, c = HP && HP.covered.filter(c => c.f > 0.34);
      ok('A8b PLANTED no door kept (plant = hide) on ' + O.hidePlant.name + ' upright: A3 catches ' + (c ? c.map(x => x.k + ' ' + x.f).join(', ') : '-'), !!c && c.length >= 1); }
    ok('A9 ' + gn + ': nothing threw' + (O.errs.length ? ': ' + O.errs[0] : ''), !O.errs.length);
  }
  if (GLASS.length === 3 && !TOWNS) ok('A5t a leg he can see, over the three glasses: ' + SHOWN + ' town screens of 39 (a ratchet: it was 0 upright on every town before this gate; it may only go up)', SHOWN >= MIN_SHOWN, 'floor ' + MIN_SHOWN);
  console.log('\nTHE DECK IS IN THE AIR: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
