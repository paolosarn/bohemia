#!/usr/bin/env node
/* ============================================================================
   THE SPAGHETTI BOWL GATE (BOWL ONE 12/15/26, VAMILY rule 649(a), ask row 1185)

   PAOLO 12/15: 'Bro, on the map, the spaghetti bowl looks like fucking dog shit, bro. You should take a look at it, bro. It really
   looks bad. So it can't look bad.'

   It reads THE PAINTER'S OWN TEXELS: on the demo, through the one driver, it paints the valley's interchange and two blocks round it
   (vbCityCore, the painter the map draws with, at 96 texels a block, the detail of the near stop) and reads every texel's height (hs)
   and kind and part (coli), and the painter's own freeway counts (stand.fwy). It judges them by ITS OWN reading of the valley
   (om.at), not by the painter's rule:
     B1  THE BOWL IS FOUND: vbBowls finds every interchange block of the valley as one bowl, and an arm on every side a freeway
         block arrives on
     B2  DECKS OVER DECKS: the deck surfaces over the bowl stand at five levels or more (the ground counted), each holding 2% of
         the bowl, and the highest flyover stands at least 2.3 times the arms' own deck
     B3  NO DISC AT A CORNER: each corner block of the bowl is ramps over open ground, a deck on more than 12% of it and less than
         half (a freeway bend painted it a quarter disc, 78%)
     B4  THE ARMS MEET IT: where a freeway arrives, its lanes and the bowl's meet at one height (95% of the edge within 1.5 texels)
     B5  ONE BOWL AT EVERY ZOOM AND FROM EVERY TILE: the bowl painted from another tile's corner is the same, texel for texel
     B6  THE SLOT AND THE COLUMNS: under the decks the painter laid its dark slot and its columns, and all sixteen blocks were the
         bowl's (none a bend, none a lone knot)
     B7  THE SPAN THAT FELL: one flyover broken, its slab in pieces below it (on the deck under it or the ground)
     B8  PLANTED: the old knot (inp.bowls withheld: the corners as bends, one slab, four loops) is caught by B2 or B3
     B9  nothing threw
   AND THE FREEWAY AT A FREEWAY TOWN'S CORNERS (rule 649(c), ask row 1186), on the real town screen at 390 x 844, 844 x 390 and
   1920 x 1080 (standing screen law 17):
     C1  THE MAP SAYS WHO: the map's townFreeway agrees, town by town, with MY reading of the valley (its ground, 4, 3 or 2 blocks
         round its block, and the ring round that, holds a freeway block); at least one town is a freeway town
     C2  BOTH CORNERS ON EVERY GLASS: a freeway town draws the top-left piece over the glass's top-left corner and the bottom-right
         piece over its bottom-right, each reaching 80 px in (whatever the glass shows)
     C3  THEY ARE ON THE GLASS: the glass's corners differ with them and without them (a 120 px corner box: 15% at least each, 60%
         the two together; dark asphalt over a dark yard changes less), the town's middle stays the town's (under 25% of its middle box)
     C4  BY NIGHT TOO: the night pieces drawn, and the lamp's pool on the glass
     C5  A TOWN BY NO FREEWAY WEARS NONE
     C6  PLANTED: the screen that does not hear the map's word (fw withheld) draws none, and C2 would catch it
   AND THE TOWN IN IT LEANS CARAVANS (rule 649(b)), on a seeded bench (code K7QM9X) with and without the mark a new game keeps:
     D1  a marked game's Caravans stand beside the bowl: one to three blocks off its box, never on a freeway block, pinned
     D2  an unmarked game (begun before the rule) keeps its seat: the placer's own answer for the code without the pin
     D3  their yard: the bowl's corner nearest them holds rigs parked on the dirt (the painter's texels, at 96 a block)
     D4  PLANTED: the unmarked game is caught by D1
   node gates/the_spaghetti_bowl_gate.js [--measure] [--corners-only] [--bowl-only] [--caravans-only]   (--measure prints the counts and passes)
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MEASURE = process.argv.includes('--measure');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };

/* in the page: paint the bowl and read it */
function judge(plant) {
  const N = om.n, FW = VB_CLASS.freeway, LAND = VB_CLASS.land, S = 96, Qn = Math.round(S / 12), T = Qn / 2, TK = (VB_TALL && VB_TALL.freeway) || 3;
  const isI = (x, y) => { const t = x >= 0 && y >= 0 && x < N && y < N ? om.at(x, y) : null; return !!(t && t.district === 'interchange'); };
  const isF = (x, y) => { const t = x >= 0 && y >= 0 && x < N && y < N ? om.at(x, y) : null; return !!(t && vbClassOf(t.district) === FW); };
  let nI = 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (isI(x, y)) nI++;
  const B = vbBowls(), out = { nI, bowls: B.length, area: B.reduce((a, b) => a + (b.x1 - b.x0 + 1) * (b.y1 - b.y0 + 1), 0) };
  if (!B.length) return out;
  const b = B[0], M = 2, n = Math.max(b.x1 - b.x0, b.y1 - b.y0) + 1 + 2 * M;
  /* my own reading of its arms */
  let aN = 0, aS = 0, aW = 0, aE = 0;
  for (let x = b.x0; x <= b.x1; x++) { if (isF(x, b.y0 - 1)) aN = 1; if (isF(x, b.y1 + 1)) aS = 1; }
  for (let y = b.y0; y <= b.y1; y++) { if (isF(b.x0 - 1, y)) aW = 1; if (isF(b.x1 + 1, y)) aE = 1; }
  out.arms = { mine: [aN, aS, aW, aE], its: [b.n, b.s, b.w, b.e] };
  const paint = (ox, oy) => { const inp = vbBoxInput(ox, oy, n, S); inp.coli = 1; if (plant) inp.bowls = null; const c = vbCityCore(inp); return { c, ox, oy, P: c.P }; };
  const A = paint(b.x0 - M, b.y0 - M);
  const at = (R, gu, gv) => { const u = gu - R.ox * S, v = gv - R.oy * S; if (u < 0 || v < 0 || u >= R.P || v >= R.P) return null; const o = v * R.P + u, ci = R.c.coli[o];
    return { h: R.c.hs[o], cls: ci < 0 ? -1 : (ci % 512) >> 4, part: ci < 0 ? -1 : ci & 15 }; };
  const U0 = b.x0 * S, V0 = b.y0 * S, U1 = (b.x1 + 1) * S, V1 = (b.y1 + 1) * S, deckH = 1.2 * T * TK;
  /* B2: the levels */
  const bins = {}; let tot = 0, ground = 0, top = 0;
  for (let gv = V0; gv < V1; gv++) for (let gu = U0; gu < U1; gu++) { const q = at(A, gu, gv); if (!q) continue; tot++;
    if (q.h === 0) { ground++; continue; }
    if (q.cls !== FW || !(q.part === 0 || q.part === 5 || q.part === 6)) continue;
    const L = q.h / (T * TK); if (L > top) top = L; const k = (Math.round(L * 2) / 2).toFixed(1); bins[k] = (bins[k] || 0) + 1; }
  const lv = Object.keys(bins).filter(k => bins[k] >= 0.02 * tot).sort((p, q) => p - q);
  out.levels = (ground >= 0.02 * tot ? ['ground'] : []).concat(lv); out.bins = bins; out.tot = tot; out.top = +top.toFixed(2);
  /* B3: the corners */
  out.corners = [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]].map(([bx, by]) => { let d = 0, a = 0;
    for (let gv = by * S; gv < (by + 1) * S; gv++) for (let gu = bx * S; gu < (bx + 1) * S; gu++) { const q = at(A, gu, gv); if (!q) continue; a++; if (q.cls === FW && q.h > deckH) d++; }
    return +(d / Math.max(1, a)).toFixed(3); });
  /* B4: where the arms arrive */
  let ed = 0, eo = 0;
  const lane = q => q && q.cls === FW && (q.part === 0 || q.part === 5 || q.part === 6) && q.h > deckH;
  const edge = (gu, gv, du, dv) => { const p = at(A, gu, gv), q = at(A, gu + du, gv + dv); if (!lane(p) || !lane(q)) return; ed++; if (Math.abs(p.h - q.h) <= 1.5) eo++; };
  for (let gu = U0; gu < U1; gu++) { if (b.n) edge(gu, V0, 0, -1); if (b.s) edge(gu, V1 - 1, 0, 1); }
  for (let gv = V0; gv < V1; gv++) { if (b.w) edge(U0, gv, -1, 0); if (b.e) edge(U1 - 1, gv, 1, 0); }
  out.edge = { n: ed, same: eo };
  /* B5: from another tile's corner */
  const A2 = paint(b.x0 - 1, b.y0 - 3); let same = 0, cmp = 0;
  for (let gv = V0; gv < V1; gv++) for (let gu = U0; gu < U1; gu++) { const p = at(A, gu, gv), q = at(A2, gu, gv); if (!p || !q) continue; cmp++; if (Math.abs(p.h - q.h) < 1e-6 && p.part === q.part) same++; }
  out.seam = { cmp, same };
  /* B6, B7 */
  out.fwy = A.c.stand && A.c.stand.fwy ? { knot: A.c.stand.fwy.knot, under: A.c.stand.fwy.under, pier: A.c.stand.fwy.pier } : null;
  let rubble = 0;
  for (let gv = V0; gv < V1; gv++) for (let gu = U0; gu < U1; gu++) { const q = at(A, gu, gv); if (!q || q.cls !== FW) continue;
    const L = q.h / (T * TK); if (q.part === 9 || ((q.part === 6 || q.part === 8) && L > 0.05 && L < 0.75)) rubble++; }   /* on a deck: broken concrete (the painter's hole, no other on a bowl's deck); on the ground: a freeway texel below every deck */
  out.rubble = rubble;
  return out;
}

const CORNERS_ONLY = process.argv.includes('--corners-only'), BOWL_ONLY = process.argv.includes('--bowl-only');
const GLASS = [['the phone upright', 'phone_portrait'], ['the phone on its side', 'phone_landscape'], ['the 1920 x 1080 laptop', 'widescreen']];
/* one glass: open a freeway town, read the corners by day and night, a town by no freeway, and the plant */
async function cornersOn(profile) {
  const out = { profile, errs: [] }; let d = null;
  try {
    d = await open({ profile, fog: false, engage: false });
    const fr = d.fr, page = d.page; page.on('pageerror', e => out.errs.push(String(e).slice(0, 160)));
    await fr.waitForFunction(() => typeof loopOpenTown === 'function' && typeof ctBases === 'function' && ctBases() && typeof townFreeway === 'function', null, { timeout: 180000 });
    out.who = await fr.evaluate(() => { const B = ctBases(), N = om.n, F = (x, y) => { if (x < 0 || y < 0 || x >= N || y >= N) return false; const t = om.at(x, y); return !!(t && /^(freeway|beltway|interchange)$/.test(t.district)); };
      const r = {}; for (const k in B) { const b = B[k], tr = mapTierOf(k), n = tr === 'fortress' ? 4 : tr === 'town' ? 3 : 2, x0 = (b.x | 0) - (n >> 1), y0 = (b.y | 0) - (n >> 1);
        let mine = 0; for (let y = y0 - 1; y <= y0 + n; y++) for (let x = x0 - 1; x <= x0 + n; x++) if (F(x, y)) mine = 1;
        r[k] = { mine, map: townFreeway({ name: k, x: b.x, y: b.y, tier: tr }) }; } return r; });
    const fw = Object.keys(out.who).filter(k => out.who[k].map), no = Object.keys(out.who).filter(k => !out.who[k].map);
    out.town = fw.indexOf('Caravans') >= 0 ? 'Caravans' : fw[0]; out.plain = no[0];
    const sf = () => page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    const openT = async (n) => { await fr.evaluate(n => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; loopOpenTown({ name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n), blocks: 0 }); }, n); await page.waitForTimeout(600); };
    const read = async (want, plant) => { let r = null;
      for (let k = 0; k < 80; k++) { await page.waitForTimeout(250); const f = sf(); if (!f) continue;
        if (plant) await f.evaluate(() => { if (window.BohemiaFreewayCorners) BohemiaFreewayCorners.fw = false; }).catch(() => {});
        r = await f.evaluate(() => { const C = window.BohemiaFreewayCorners; return C ? { drew: C.drew, fw: C.fw, W: innerWidth, H: innerHeight, loaded: !!C.data, night: !!C.night } : null; }).catch(() => null);
        if (r && r.loaded && r.drew.length >= want && k > 6) break; }
      return r; };
    const diff = async () => sf().evaluate(async () => {
      const cv = document.querySelector('#scene canvas') || document.querySelector('canvas'); if (!cv) return null;
      const raf = () => new Promise(f => requestAnimationFrame(() => f())); const k = cv.width / innerWidth, B = Math.round(120 * k);
      const grab = () => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      await raf(); await raf(); const a = grab(); BohemiaFreewayCorners.on = false; await raf(); await raf(); await raf(); const b = grab(); BohemiaFreewayCorners.on = true; await raf();
      const box = (x0, y0) => { let n = 0, t = 0; for (let y = y0; y < y0 + B; y++) for (let x = x0; x < x0 + B; x++) { const i = (y * cv.width + x) * 4; t++; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) n++; } return n / t; };
      return { tl: box(2, 2), br: box(cv.width - B - 2, cv.height - B - 2), mid: box(Math.round(cv.width / 2 - B / 2), Math.round(cv.height / 2 - B / 2)) }; }).catch(() => null);
    if (out.town) {
      await openT(out.town); out.day = await read(2); out.dayDiff = await diff();
      await sf().evaluate(() => { try { BohemiaSettlement.open({ night: true }); } catch (e) {} }).catch(() => {}); await page.waitForTimeout(1200);
      out.night = await read(2); out.nightDiff = await diff();
    }
    if (out.plain) { await openT(out.plain); out.plainRead = await read(99); }
    if (out.town) { await openT(out.town); out.plant = await read(99, true); }
  } catch (e) { out.fail = String(e && e.message || e).slice(0, 300); }
  try { if (d) await d.close(); } catch (e) {}
  return out;
}
/* the Caravans by the bowl: a seeded bench, with the mark a new game keeps or without it */
async function caravansOn(mark) {
  const out = { mark, errs: [] }; let d = null;
  try {
    const arm = "try{localStorage.setItem('bohemia.world.bench.v1','K7QM9X');" + (mark ? "localStorage.setItem('bohemia.world.bench.bowl','1');" : "localStorage.removeItem('bohemia.world.bench.bowl');") + "}catch(e){}";
    d = await open({ fog: false, engage: false, arm });
    const fr = d.fr; d.page.on('pageerror', e => out.errs.push(String(e).slice(0, 160)));
    await fr.waitForFunction(() => typeof ctBases === 'function' && ctBases() && typeof vbBowls === 'function', null, { timeout: 180000 });
    Object.assign(out, await fr.evaluate(() => {
      const B = ctBases(), C = B.Caravans, bw = vbBowls()[0], N = om.n, t = om.at(C.x, C.y);
      const ds = BohemiaTowns.districtsOf(om, BohemiaCityEdit.cat), P0 = BohemiaWorldSeed.place(ds, WORLD_SEED, { classic: CT_BASES_BAKED, n: N });
      const r = { code: WORLD_SEED, marked: WORLD_BOWL, car: { x: C.x, y: C.y, kind: C.kind, pinned: !!C.pinned }, onFreeway: !!(t && /^(freeway|beltway|interchange)$/.test(t.district)),
        off: bw ? Math.max(bw.x0 - C.x, C.x - bw.x1, bw.y0 - C.y, C.y - bw.y1, 0) : -1, unpinned: P0.bases.Caravans ? { x: P0.bases.Caravans.x, y: P0.bases.Caravans.y } : null, yard: bw ? bw.yard : -2, trailers: 0 };
      if (bw && bw.yard >= 0) {   /* the painter's own texels of the yard's corner block */
        const S = 96, bx = bw.yard & 1 ? bw.x1 : bw.x0, by = bw.yard >> 1 ? bw.y1 : bw.y0, inp = vbBoxInput(bx - 1, by - 1, 3, S); inp.coli = 1; const c = vbCityCore(inp), Tt = Math.round(S / 12) / 2 * ((VB_TALL && VB_TALL.freeway) || 3);
        for (let v = S; v < 2 * S; v++) for (let u = S; u < 2 * S; u++) { const o = v * c.P + u, ci = c.coli[o], cl = ci < 0 ? -1 : (ci % 512) >> 4, h = c.hs[o];
          if (cl === VB_CLASS.freeway && h > 0.6 * Tt && h < 1.2 * Tt) r.trailers++; } }
      return r; }));
  } catch (e) { out.fail = String(e && e.message || e).slice(0, 300); }
  try { if (d) await d.close(); } catch (e) {}
  return out;
}
const covers = (r, c) => { if (!r || !r.drew) return false; const p = r.drew.find(q => q.corner === c); if (!p) return false;
  return c === 'tl' ? (p.x <= 1 && p.y <= 1 && p.x + p.w >= 80 && p.y + p.h >= 80) : (p.x <= r.W - 80 && p.y <= r.H - 80 && p.x + p.w >= r.W - 1 && p.y + p.h >= r.H - 1); };

const CARAVANS_ONLY = process.argv.includes('--caravans-only');
(async () => {
  if (!BOWL_ONLY && !CORNERS_ONLY) {
    const M = await caravansOn(true), U = await caravansOn(false);
    if (MEASURE) console.log(JSON.stringify({ marked: M, unmarked: U }));
    ok('D1 a new game\'s Caravans stand beside the bowl: ' + (M.car ? M.car.kind + ' at ' + M.car.x + ',' + M.car.y + ', ' + M.off + ' blocks off it' + (M.onFreeway ? ', ON THE FREEWAY' : '') + (M.car.pinned ? ', pinned' : '') : M.fail),
       !!M.car && M.marked && M.off >= 1 && M.off <= 3 && !M.onFreeway && M.car.pinned);
    ok('D2 a game begun before keeps its seat: ' + (U.car ? U.car.x + ',' + U.car.y + ' (the placer without the pin: ' + JSON.stringify(U.unpinned) + ')' : U.fail),
       !!U.car && !U.marked && !!U.unpinned && U.car.x === U.unpinned.x && U.car.y === U.unpinned.y && !U.car.pinned);
    ok('D3 their yard under the flyovers: the corner ' + M.yard + ' of the bowl holds ' + M.trailers + ' texels of parked rigs (at least 300)', M.yard >= 0 && M.trailers >= 300);
    ok('D4 PLANTED, the unmarked game (' + (U.car ? U.off + ' blocks off the bowl' : '-') + ') is caught by D1', !!U.car && !(U.marked && U.off >= 1 && U.off <= 3 && !U.onFreeway && U.car.pinned));
    ok('D5 nothing threw' + ((M.errs.concat(U.errs)).length ? ': ' + M.errs.concat(U.errs)[0] : ''), !M.errs.concat(U.errs).length);
    if (CARAVANS_ONLY) return done();
  }
  if (!BOWL_ONLY) {
    for (const [gn, prof] of GLASS) {
      const O = await cornersOn(prof);
      if (MEASURE) console.log(JSON.stringify({ glass: gn, town: O.town, plain: O.plain, day: O.day, dayDiff: O.dayDiff, night: O.night && O.night.drew, nightDiff: O.nightDiff, plainRead: O.plainRead && O.plainRead.drew, plant: O.plant && O.plant.drew, fail: O.fail }));
      if (O.fail) { ok('C0 ' + gn + ': the town screen ran [' + O.fail + ']', false); continue; }
      const who = O.who || {}, dis = Object.keys(who).filter(k => who[k].mine !== who[k].map);
      ok('C1 ' + gn + ': the map says who: ' + Object.keys(who).filter(k => who[k].map).join(', ') + ' by a freeway; it agrees with my reading on ' + (Object.keys(who).length - dis.length) + ' of ' + Object.keys(who).length, dis.length === 0 && !!O.town, dis.join(', '));
      ok('C2 ' + gn + ': ' + O.town + ' wears both corners on the glass (top-left and bottom-right, 80 px in at least)', covers(O.day, 'tl') && covers(O.day, 'br'), JSON.stringify(O.day && O.day.drew));
      ok('C3 ' + gn + ': they are on the glass: corners ' + (O.dayDiff ? Math.round(O.dayDiff.tl * 100) + '% and ' + Math.round(O.dayDiff.br * 100) + '% changed, the middle ' + Math.round(O.dayDiff.mid * 100) + '%' : '-') + ' (15% each, 60% together; the middle under 25%)',
         !!O.dayDiff && O.dayDiff.tl >= 0.15 && O.dayDiff.br >= 0.15 && O.dayDiff.tl + O.dayDiff.br >= 0.6 && O.dayDiff.mid < 0.25);
      ok('C4 ' + gn + ': by night too: ' + (O.night ? O.night.drew.length + ' pieces, night ' + O.night.night : '-') + ', corners ' + (O.nightDiff ? Math.round(O.nightDiff.tl * 100) + '% / ' + Math.round(O.nightDiff.br * 100) + '%' : '-'),
         !!O.night && O.night.night && covers(O.night, 'tl') && covers(O.night, 'br') && !!O.nightDiff && O.nightDiff.tl + O.nightDiff.br >= 0.5);
      ok('C5 ' + gn + ': a town by no freeway (' + O.plain + ') wears none', !!O.plainRead && O.plainRead.loaded && O.plainRead.drew.length === 0, JSON.stringify(O.plainRead && O.plainRead.drew));
      ok('C6 ' + gn + ': PLANTED, the screen deaf to the map\'s word draws ' + (O.plant ? O.plant.drew.length : '-') + ' pieces: C2 would go red', !!O.plant && !(covers(O.plant, 'tl') && covers(O.plant, 'br')));
      ok('C7 ' + gn + ': nothing threw' + (O.errs.length ? ': ' + O.errs[0] : ''), !O.errs.length);
    }
    if (CORNERS_ONLY) return done();
  }
  let d;
  try { d = await open({ fog: false }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const errs = []; d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 120; i++) { if (await d.fr.evaluate(() => !!(typeof vbCityCore === 'function' && typeof vbBowls === 'function' && window.om && om.n))) break; await d.page.waitForTimeout(500); }
    const R = await d.fr.evaluate(judge, false);
    const O = await d.fr.evaluate(judge, true);
    if (MEASURE) console.log(JSON.stringify({ real: R, plant: { levels: O.levels, top: O.top, corners: O.corners, fwy: O.fwy } }, null, 1));
    ok('B1 the bowl is found: ' + R.bowls + ' bowl over ' + R.area + ' of the valley\'s ' + R.nI + ' interchange blocks; its arms N S W E ' + (R.arms ? R.arms.its.join('') : '-') + ' (mine ' + (R.arms ? R.arms.mine.join('') : '-') + ')',
       R.bowls >= 1 && R.area === R.nI && R.arms && R.arms.its.join() === R.arms.mine.join() && R.arms.its.reduce((a, c) => a + c, 0) >= 2);
    ok('B2 decks over decks: ' + (R.levels || []).length + ' levels (' + (R.levels || []).join(', ') + ' T), the top deck ' + R.top + ' T against the arms\' 3 (at least 5 levels, the top at least 6.9)',
       (R.levels || []).length >= 5 && R.top >= 6.9);
    ok('B3 no disc at a corner: the corner blocks are deck on ' + (R.corners || []).map(c => Math.round(c * 100) + '%').join(', ') + ' (each over 12% and under 50%; a bend\'s disc is 78%)',
       R.corners && R.corners.length === 4 && R.corners.every(c => c > 0.12 && c < 0.5));
    ok('B4 the arms meet it: ' + (R.edge ? R.edge.same + ' of ' + R.edge.n : '-') + ' lane texels across its edges at one height (95%)', R.edge && R.edge.n > 200 && R.edge.same >= 0.95 * R.edge.n);
    ok('B5 one bowl from every tile: ' + (R.seam ? R.seam.same + ' of ' + R.seam.cmp : '-') + ' texels the same from another tile\'s corner', R.seam && R.seam.cmp > 1000 && R.seam.same === R.seam.cmp);
    ok('B6 the slot and the columns: ' + (R.fwy ? 'its blocks ' + R.fwy.knot + ', slot ' + R.fwy.under + ', columns ' + R.fwy.pier : '-') + ' (all ' + R.area + ' blocks the bowl\'s, a slot and columns under it)',
       R.fwy && R.fwy.knot === R.area && R.fwy.under > 2000 && R.fwy.pier > 200);
    ok('B7 the span that fell: ' + R.rubble + ' texels of its slab in pieces below it (at least 40)', R.rubble >= 40);
    ok('B8 planted, the old knot: ' + (O.levels || []).length + ' levels, top ' + O.top + ' T, corners ' + (O.corners || []).map(c => Math.round(c * 100) + '%').join(' ') + ': caught by B2 or B3',
       !(((O.levels || []).length >= 5 && O.top >= 6.9)) || !(O.corners && O.corners.every(c => c > 0.12 && c < 0.5)));
    ok('B9 nothing threw' + (errs.length ? ': ' + errs[0] : ''), !errs.length);
  } catch (e) { ok('the gate ran [' + String(e && e.message || e).slice(0, 200) + ']', false); }
  await d.close();
  done();
})();
function done() { console.log('THE SPAGHETTI BOWL: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail && !MEASURE ? 1 : 0); }
