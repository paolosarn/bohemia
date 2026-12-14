#!/usr/bin/env node
/* ============================================================================
   THE CROSSWALKS ARE REAL GATE (STREETS ONE 12/14/26, ask row 1175)

   PAOLO 12/14 (a shot of the map close in, in the rain, his company on the elevated freeway, a grid of street blocks below it with
   a zebra on every crossing block, six or seven side by side): 'bro 6-7 crosswalk streets touching eachother like this is ai fucking
   slop man cmon'.

   It reads THE PAINTER'S OWN TEXELS: on the demo, through the one driver, it paints every tile of the valley that holds a street
   (vbCityCore, the painter the map draws with, at 60 texels a block: the detail the map shows from a block 40 CSS px wide, where
   the zebras first show) and asks it which texels it painted as a crosswalk's stripe (the painter's own xwt, set on the very line
   that paints the stripe), and reads every texel's kind and part (coli). A crosswalk is the stripes of one block next to one of its
   edges (block, side); its box is where its stripes lie, in the valley's q (a block is 12 q, a q is 3 m). It then judges them by
   ITS OWN reading of the valley's blocks (om.at and vbClassOf), not by the painter's rule:
     X1  NO TWO CROSSWALKS TOUCH: two across the same way at least half a block apart (6 q), two of different blocks at least 3 q
         apart (one crossing's own legs meet at its corners, as they do on a real street)
     X2  A CROSSWALK ONLY WHERE A REAL STREET CROSSES A REAL STREET: its block is a street with a street on both axes (or the Strip
         where a street meets it), the street across its leg runs straight on, and the block is not in a 2 x 2 of street (a bulb)
     X3  NONE UNDER THE FREEWAY'S DECK: no crosswalk in a block the freeway touches (its eight neighbours)
     X4  THE REAL CROSSINGS KEEP THEM: of the grid's four-way crossings away from the freeway and the bulbs, 95% or more carry all
         four (so a painter that paints none cannot pass)
     X5  THE KERBS AGREE: (a) no kerbed island in the middle of the asphalt (a crossing's corner whose two sides and diagonal are all
         street); (b) every crossing's zebra lies in line with its corners' kerbs (inside the first q of its edge), never a frame
         round the middle
     X6  THE LANES STOP AT A BAR: the street coming in to a crossing's crosswalk carries a white bar across its inbound lanes
     X7  PLANTED: the old painting (window.__CROSSWALKS_OLD: a zebra on every open side of every crossing, a frame inside it, one
         across every house street's mouth) is caught by X1 and X2
     X8  nothing threw
   node gates/the_crosswalks_are_real_gate.js [--measure]   (--measure prints the counts and passes)
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MEASURE = process.argv.includes('--measure');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };

/* in the page: paint, read, judge */
function judge(old) {
  const S = 60, Qn = 5, N = om.n, NT = Math.ceil(N / VB_TILE), M = VB_TILE_M, n = VB_TILE + 2 * M;
  const C = VB_CLASS, ROAD = C.road, BLVD = C.blvd, FW = C.freeway, PT = { top: 3, line: 5 };
  const STR = c => c === ROAD || c === BLVD;
  const cls = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? -1 : vbClassOf((om.at(x, y) || {}).district);
  const CL = new Int16Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) CL[y * N + x] = cls(x, y);
  const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? -1 : CL[y * N + x];
  if (old) window.__CROSSWALKS_OLD = true; else delete window.__CROSSWALKS_OLD;
  const XW = new Map();   /* 'bx,by,side' -> box in q and a texel count */
  const parts = new Map();   /* block index -> Uint8Array(S*S) of parts, for the street blocks only */
  const t0 = performance.now(); let tiles = 0;
  for (let ty = 0; ty < NT; ty++) for (let tx = 0; tx < NT; tx++) {
    let any = false;
    for (let by = ty * VB_TILE; by < Math.min(N, (ty + 1) * VB_TILE) && !any; by++) for (let bx = tx * VB_TILE; bx < Math.min(N, (tx + 1) * VB_TILE); bx++) if (STR(at(bx, by))) { any = true; break; }
    if (!any) continue;
    const inp = vbTileInput(tx, ty, S); inp.coli = 1; inp.xwOut = 1; if (old) inp.xwOld = 1;
    const c = vbCityCore(inp), CO = c.coli, P = c.P, X = c.xwt; tiles++;
    const ox = inp.org[0], oy = inp.org[1];
    for (let by = ty * VB_TILE; by < Math.min(N, (ty + 1) * VB_TILE); by++) for (let bx = tx * VB_TILE; bx < Math.min(N, (tx + 1) * VB_TILE); bx++) {
      if (!STR(at(bx, by))) continue;
      const pa = new Uint8Array(S * S), u0 = (bx - ox) * S, v0 = (by - oy) * S;
      for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) {
        const o = (v0 + v) * P + (u0 + u); let ci = CO[o]; let pt = 255;
        if (ci >= 0) { ci &= 1023; if (ci >= 512) ci -= 512; pt = ci & 15; if ((ci >> 4) !== ROAD && (ci >> 4) !== BLVD) pt = 200 + (ci >> 4); }
        pa[v * S + u] = pt;
        if (X && X[o]) {
          const cu = (u + 0.5) / Qn, cv = (v + 0.5) / Qn, dN = cv, dE = 12 - cu, dS = 12 - cv, dW = cu, m = Math.min(dN, dE, dS, dW);
          const side = m === dN ? 0 : m === dE ? 1 : m === dS ? 2 : 3, key = bx + ',' + by + ',' + side;
          let b = XW.get(key); if (!b) { b = { bx, by, side, x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, t: 0 }; XW.set(key, b); }
          const qx = bx * 12 + u / Qn, qy = by * 12 + v / Qn;
          b.x0 = Math.min(b.x0, qx); b.y0 = Math.min(b.y0, qy); b.x1 = Math.max(b.x1, qx + 1 / Qn); b.y1 = Math.max(b.y1, qy + 1 / Qn); b.t++;
        }
      }
      parts.set(by * N + bx, pa);
    }
  }
  delete window.__CROSSWALKS_OLD;
  const R = { tiles, ms: Math.round(performance.now() - t0), crosswalks: 0, touch: 0, touchEx: [], where: 0, whereBy: {}, whereEx: [], deck: 0, deckEx: [],
              four: 0, fourFull: 0, fourEx: [], island: 0, islandEx: [], frame: 0, frameEx: [], bars: 0, barsOk: 0, barEx: [] };
  const L = [...XW.values()].filter(b => b.t >= 3);   /* a stray texel is not a crosswalk */
  R.crosswalks = L.length;
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const fwNear = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && at(x + dx, y + dy) === FW) return true; return false; };
  const goesOn = (x, y) => { const c = at(x, y); return c < 0 || STR(c) || c === FW || vbThruOf(at, x, y) !== 0; };   /* the street runs on: a street, under the freeway, through a lot, or off the valley */
  const inSq = (x, y) => { for (let dy = -1; dy <= 0; dy++) for (let dx = -1; dx <= 0; dx++) if (STR(at(x + dx, y + dy)) && STR(at(x + dx + 1, y + dy)) && STR(at(x + dx, y + dy + 1)) && STR(at(x + dx + 1, y + dy + 1))) return true; return false; };
  /* X1 */
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j], par = (a.side & 1) === (b.side & 1), same = a.bx === b.bx && a.by === b.by;
    if (same && !par) continue;
    const dx = Math.max(0, Math.max(a.x0, b.x0) - Math.min(a.x1, b.x1)), dy = Math.max(0, Math.max(a.y0, b.y0) - Math.min(a.y1, b.y1)), d = Math.sqrt(dx * dx + dy * dy);
    if (par ? d < 6 - 1e-6 : d < 3 - 1e-6) { R.touch++; if (R.touchEx.length < 8) R.touchEx.push(a.bx + ',' + a.by + '/' + 'NESW'[a.side] + ' ~ ' + b.bx + ',' + b.by + '/' + 'NESW'[b.side] + ' ' + d.toFixed(2) + ' q'); }
  }
  /* X2, X3 */
  const why = (b) => {
    const c = at(b.bx, b.by), nx = b.bx + DX[b.side], ny = b.by + DY[b.side], nc = at(nx, ny), hz = (b.side & 1) === 1;
    if (!STR(c)) return 'not a street block';
    if (nc !== ROAD) return 'no street across its leg';
    if (!goesOn(nx + DX[b.side], ny + DY[b.side]) || (hz ? (STR(at(nx, ny - 1)) || STR(at(nx, ny + 1))) : (STR(at(nx - 1, ny)) || STR(at(nx + 1, ny))))) return 'the street across it does not run straight on';
    if (c === ROAD && inSq(b.bx, b.by)) return 'a bulb (a 2 x 2 of street)';   /* the Strip is two blocks wide by design: its own run is no bulb */
    if (c === ROAD) { const h = STR(at(b.bx - 1, b.by)) || STR(at(b.bx + 1, b.by)), v = STR(at(b.bx, b.by - 1)) || STR(at(b.bx, b.by + 1)); if (!h || !v) return 'one street, no crossing'; }
    if (c === BLVD && !(hz ? (at(b.bx, b.by - 1) === BLVD || at(b.bx, b.by + 1) === BLVD) : (at(b.bx - 1, b.by) === BLVD || at(b.bx + 1, b.by) === BLVD))) return 'the Strip does not run on past it';
    return null;
  };
  for (const b of L) {
    const w = why(b); if (w) { R.where++; R.whereBy[w] = (R.whereBy[w] || 0) + 1; if (R.whereEx.length < 8) R.whereEx.push(b.bx + ',' + b.by + '/' + 'NESW'[b.side] + ' ' + w); }
    if (fwNear(b.bx, b.by)) { R.deck++; if (R.deckEx.length < 6) R.deckEx.push(b.bx + ',' + b.by + '/' + 'NESW'[b.side]); }
    /* X5b: a crossing's zebra in line with its corners' kerbs */
    const c = at(b.bx, b.by);
    if (c === ROAD) { const e = b.side === 0 ? b.y1 - b.by * 12 : b.side === 2 ? (b.by + 1) * 12 - b.y0 : b.side === 3 ? b.x1 - b.bx * 12 : (b.bx + 1) * 12 - b.x0;
      const along0 = (b.side & 1) ? b.y0 - b.by * 12 : b.x0 - b.bx * 12, along1 = (b.side & 1) ? b.y1 - b.by * 12 : b.x1 - b.bx * 12;
      const legRoad = STR(at(b.bx + DX[b.side], b.by + DY[b.side])) && (STR(at(b.bx - 1, b.by)) || STR(at(b.bx + 1, b.by))) && (STR(at(b.bx, b.by - 1)) || STR(at(b.bx, b.by + 1)));
      if (legRoad && (e > 1.0 + 1e-6 || along0 < 1.0 - 1e-6 || along1 > 11.0 + 1e-6)) { R.frame++; if (R.frameEx.length < 6) R.frameEx.push(b.bx + ',' + b.by + '/' + 'NESW'[b.side] + ' ' + e.toFixed(2) + ' q in, along ' + along0.toFixed(2) + '-' + along1.toFixed(2)); } }
  }
  /* X4: the grid's four-way crossings */
  const has = new Set(L.map(b => b.bx + ',' + b.by + ',' + b.side));
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
    if (at(x, y) !== ROAD || fwNear(x, y) || inSq(x, y)) continue;
    let all = true; for (let i = 0; i < 4; i++) { const nx = x + DX[i], ny = y + DY[i], hz = (i & 1) === 1;
      if (at(nx, ny) !== ROAD || !goesOn(nx + DX[i], ny + DY[i]) || (hz ? (STR(at(nx, ny - 1)) || STR(at(nx, ny + 1))) : (STR(at(nx - 1, ny)) || STR(at(nx + 1, ny))))) { all = false; break; }
      if (fwNear(nx, ny) || inSq(nx, ny)) { all = false; break; } }
    if (!all) continue;
    R.four++; let k = 0; for (let i = 0; i < 4; i++) if (has.has(x + ',' + y + ',' + i)) k++;
    if (k === 4) R.fourFull++; else if (R.fourEx.length < 6) R.fourEx.push(x + ',' + y + ' ' + k + ' of 4');
  }
  /* X5a: no island in the middle of the asphalt */
  for (const [k, pa] of parts) { const x = k % N, y = (k / N) | 0; if (at(x, y) !== ROAD) continue;
    let ns = 0; for (let i = 0; i < 4; i++) if (STR(at(x + DX[i], y + DY[i]))) ns++; if (ns < 3) continue;   /* a crossing or a T (a bend's own round island at a bulb's middle is its turning circle) */
    const CN = [[-1, -1, 0, 0], [1, -1, S - Qn, 0], [1, 1, S - Qn, S - Qn], [-1, 1, 0, S - Qn]];
    for (const [dx, dy, u0, v0] of CN) {
      if (!(STR(at(x + dx, y)) && STR(at(x, y + dy)) && STR(at(x + dx, y + dy)))) continue;
      let top = 0; for (let v = v0 + 1; v < v0 + Qn - 1; v++) for (let u = u0 + 1; u < u0 + Qn - 1; u++) if (pa[v * S + u] === PT.top) top++;
      if (top > (Qn - 2) * (Qn - 2) / 2) { R.island++; if (R.islandEx.length < 6) R.islandEx.push(x + ',' + y + ' corner ' + dx + ',' + dy); } } }
  /* X6: the bar */
  for (const b of L) { if (at(b.bx, b.by) !== ROAD) continue;
    const nx = b.bx + DX[b.side], ny = b.by + DY[b.side]; if (at(nx, ny) !== ROAD) continue; const pa = parts.get(ny * N + nx); if (!pa) continue;
    R.bars++; let lines = 0;
    for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) { if (pa[v * S + u] !== PT.line) continue; const cu = (u + 0.5) / Qn, cv = (v + 0.5) / Qn;
      const d = b.side === 0 ? 12 - cv : b.side === 2 ? cv : b.side === 1 ? cu : 12 - cu;   /* from the edge it shares with the crossing */
      const across = (b.side & 1) ? cv : cu;   /* across its lanes */
      if (d >= 0.2 && d < 0.8 && across > 1.2 && across < 10.8) lines++; }
    if (lines >= Qn) R.barsOk++; else if (R.barEx.length < 6) R.barEx.push(nx + ',' + ny + ' to ' + b.bx + ',' + b.by + ' ' + lines + ' bar texels'); }
  return R;
}

(async () => {
  const d = await open({ fog: false });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 400; i++) { if (await fr.evaluate(() => !!(window.om && om.n && typeof vbCityCore === 'function' && typeof vbTileInput === 'function')).catch(() => false)) break; await page.waitForTimeout(500); }
    for (let i = 0; i < 120; i++) { if (await fr.evaluate(() => { try { vbCityInput(); } catch (e) {} return !!(window.VB_TOWNS && VB_TOWNS.list && VB_TOWNS.list.length); }).catch(() => false)) break; await page.waitForTimeout(250); }
    const has = await fr.evaluate(() => typeof vbCrossings === 'function');
    if (!has) console.log('  the painter has no crosswalk reading (vbCrossings): the old painting is all there is');
    const now = await fr.evaluate(judge, false);
    const old = await fr.evaluate(judge, true);
    const show = (R) => JSON.stringify({ tiles: R.tiles, ms: R.ms, crosswalks: R.crosswalks, touch: R.touch, where: R.where, whereBy: R.whereBy, deck: R.deck, four: R.four, fourFull: R.fourFull, island: R.island, frame: R.frame, bars: R.bars, barsOk: R.barsOk });
    console.log('  now: ' + show(now));
    console.log('  old: ' + show(old));
    if (!MEASURE) {
      ok('X1 NO TWO CROSSWALKS TOUCH (6 q across the same way, 3 q between blocks)', now.touch === 0, now.touch + ' pairs of ' + now.crosswalks + ' crosswalks' + (now.touchEx.length ? '; ' + now.touchEx.join(' | ') : ''));
      ok('X2 A CROSSWALK ONLY WHERE A REAL STREET CROSSES A REAL STREET', now.crosswalks > 0 && now.where === 0, now.where + ' of ' + now.crosswalks + ' ' + JSON.stringify(now.whereBy) + (now.whereEx.length ? '; ' + now.whereEx.join(' | ') : ''));
      ok('X3 NONE UNDER THE FREEWAY\'S DECK', now.deck === 0, now.deck + (now.deckEx.length ? ': ' + now.deckEx.join(' | ') : ''));
      ok('X4 THE REAL CROSSINGS KEEP THEM (95% of the grid\'s four-ways carry all four)', now.four > 20 && now.fourFull >= now.four * 0.95, now.fourFull + ' of ' + now.four + (now.fourEx.length ? '; ' + now.fourEx.join(' | ') : ''));
      ok('X5a THE KERBS AGREE: no island in the middle of the asphalt', now.island === 0, now.island + (now.islandEx.length ? ': ' + now.islandEx.join(' | ') : ''));
      ok('X5b THE KERBS AGREE: every crossing\'s zebra in line with its corners\' kerbs', now.frame === 0, now.frame + (now.frameEx.length ? ': ' + now.frameEx.join(' | ') : ''));
      ok('X6 THE LANES STOP AT A BAR short of every crossing\'s crosswalk', now.bars > 0 && now.barsOk === now.bars, now.barsOk + ' of ' + now.bars + (now.barEx.length ? '; ' + now.barEx.join(' | ') : ''));
      ok('X7 PLANTED: the old painting is caught (X1 and X2 bite)', old.touch > 50 && old.where > 50 && old.frame > 50, 'old: ' + old.touch + ' touching, ' + old.where + ' where no street crosses, ' + old.frame + ' framed, ' + old.island + ' islands');
      ok('X8 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | ') || 'clean');
    }
  } catch (e) { fail++; console.log('  FAIL threw: ' + String(e && e.stack || e).slice(0, 400)); }
  await d.close();
  console.log('THE CROSSWALKS ARE REAL: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
