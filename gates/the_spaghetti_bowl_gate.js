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
   node gates/the_spaghetti_bowl_gate.js [--measure]   (--measure prints the counts and passes)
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

(async () => {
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
