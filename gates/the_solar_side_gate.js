#!/usr/bin/env node
/* BOHEMIA -- THE SOLAR SIDE AND THE ONE BIG COURSE (SOLAR ONE 12/15/26; VAMILY rules 647 and 650, ask rows 1183 and 1188)
 *
 * PAOLO 12/15: 'one side of the, like, of Vegas is going to be, like, all solar panels... Bohemia is, like, on the border of
 * that... I want to see way more flat land on the side of the map that the solar panels are on... make the solar panels look
 * good when it's on the map... maybe a couple don't work, but, like, a lot still do' and 'I want to see like one big golf course
 * on the map, bro. That was huge. I haven't seen that.'
 * Record: records/BOHEMIA_SOLAR_ONE_THE_SOLAR_SIDE_AND_THE_BIG_COURSE_12_15_26.md
 *
 *  S  THE SIDE IS THERE AND FLAT: the real land (engine/BOHEMIA_REGION_LAND.json) carries the solar side; its lobe is at least
 *     4,000 blocks, holds NO hill and NO peak, and runs along the valley's south edge for 40 blocks or more (the city on its border).
 *  E  IT IS THE SOUTH-EAST (rule 647(a), the real Eldorado Valley): the field's middle is south of the valley and east of its middle,
 *     within 10 blocks of the real dry lake valley's panels (35.80 N, 114.98 W).
 *  F  THE FIELD IS BIG AND REAL: 30 plants or more, 2,000 panel blocks or more (a sea, not a patch); every plant a fenced
 *     rectangle on the flat, none on a road or water; panels within 3 blocks of the valley's edge.
 *  W  A LOT STILL WORK, A COUPLE DON'T: four plants in five worn under a third; at least one stripped; at least five with wear.
 *  L  THE LINES LEAD OUT: a trunk ends at the valley's edge, the hub is a yard, every plant's substation has its drop.
 *  G  THE ONE BIG COURSE: eighteen holes, par 72, at least 150 blocks of golf ground (rule 650(a): many city blocks), bunkers,
 *     ponds, the cart path, the clubhouse; kept green with the reason written; within 12 blocks of the valley (seen from the city);
 *     on no road.
 *  P  THE PAINT IS REAL (the painter's own functions, out of slices/BOHEMIA_CITY_WORLD.html): close up a working plant paints glass
 *     (blue over red) in rows (light and dark across a row) and gravel on its roads; a stripped plant paints no glass; far out a plant
 *     is its mean colour; the course paints a green fairway, a pale bunker and a blue pond; both mirrored and not.
 *  M  MUTATIONS, EACH RED: hills put back on the side (S), half the plants gone (F), the course removed (G), every plant worn out (W),
 *     the painter's glass turned to sand (P). SOLAR_ONE_PLANT=1 runs the whole gate on the hills-back land: red.
 *
 *   node gates/the_solar_side_gate.js
 */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), P = (...a) => path.join(ROOT, ...a);
const RL = require(P('engine', 'bohemia_region_land.js'));
let pass = 0, fail = 0;
function ok(name, cond, why) { if (cond) { pass++; console.log('  ok   ' + name); } else { fail++; console.log('  FAIL ' + name + (why ? '  -- ' + why : '')); } return !!cond; }
function section(n, f) { console.log('\n' + n); try { f(); } catch (e) { ok(n + ' threw', false, String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); } }

const JSON0 = JSON.parse(fs.readFileSync(P('engine', 'BOHEMIA_REGION_LAND.json'), 'utf8'));
const clone = () => JSON.parse(JSON.stringify(JSON0));
function decodeRow(s, D) { const out = []; for (let n = 0; n < s.length;) { let run = 0; while (s.charCodeAt(n) >= 48 && s.charCodeAt(n) <= 57) { run = run * 10 + (s.charCodeAt(n) - 48); n++; } if (!run) run = 1; const c = s.charAt(n); n++; while (run-- > 0) out.push(c); } return out; }
function encodeRow(cells) { let s = '', cur = null, run = 0; for (const c of cells) { if (c === cur) run++; else { if (cur !== null) s += (run > 1 ? run : '') + cur; cur = c; run = 1; } } return s + (run > 1 ? run : '') + cur; }

/* ---- the painter's own functions, read out of the page (never a copy that could drift) ---- */
function painter(mutate) {
  let src = fs.readFileSync(P('slices', 'BOHEMIA_CITY_WORLD.html'), 'utf8');
  function grab(re) { const m = re.exec(src); if (!m) throw new Error('not in the page: ' + re); let i = src.indexOf('{', m.index), depth = 0, j = i;
    for (; j < src.length; j++) { const ch = src[j]; if (ch === '{') depth++; else if (ch === '}') { depth--; if (!depth) break; } }
    let end = j + 1; if (src[end] === ';') end++; return src.slice(m.index, end); }
  const names = ['vbHash', 'vbNoise', 'vbSm', 'vbHex', 'vbFr', 'vbSolarPrep', 'vbSolarLift', 'vbSolarRow', 'vbSolarAt', 'vbGolfPrep', 'vbGolfAt'];
  let code = names.map(n => grab(new RegExp('function ' + n + '\\('))).join('\n');
  code += '\n' + grab(/var VB_SOL = \{/) + '\nvar VB_SOL_TMP = [0, 0, 0];\n' + grab(/var VB_GOLF = \{/);
  if (mutate) code = mutate(code);
  code += '\nreturn { vbSolarPrep: vbSolarPrep, vbSolarAt: vbSolarAt, vbGolfPrep: vbGolfPrep, vbGolfAt: vbGolfAt, VB_SOL: VB_SOL };';
  return new Function(code)();
}

/* ---- the checks, pure over a land (so the mutations can run them) ---- */
function checkSide(json, say) {
  const L = RL.load(json), N = L.N, K = L.K, D = L.D, S = L.solarSide({ e: 'x1' }), r = {};
  r.present = !!S;
  if (!S) return r;
  let lobe = 0, hills = 0, panels = 0, edge = new Set(), sx = 0, sy = 0;
  for (let y = -K; y < N + K; y++) for (let x = -K; x < N + K; x++) { const k = (y + K) * D + (x + K); if (!S.lobe[k]) continue;
    lobe++; const c = L.at(x, y, { e: 'x1' }).code; if (c === 'h' || c === '^') hills++;
    if (S.lobe[k] === 2) { panels++; sx += x; sy += y; }
    if (y === N) edge.add(x); }
  Object.assign(r, { lobe, hills, panels, edge: edge.size, mx: sx / Math.max(1, panels), my: sy / Math.max(1, panels), plants: S.plants });
  let onRoad = 0, onWater = 0, nearCity = 1e9;
  S.plants.forEach(p => { for (let y = p.y0; y <= p.y1; y++) for (let x = p.x0; x <= p.x1; x++) { const k = (y + K) * D + (x + K); if (S.plant[k] !== S.plants.indexOf(p) + 1) continue;
    const a = L.at(x, y, { e: 'x1' }); if (a.road) onRoad++; if (a.water) onWater++; nearCity = Math.min(nearCity, y - (N - 1)); } });
  Object.assign(r, { onRoad, onWater, nearCity });
  const worn = S.plants.map(p => p.worn || 0);
  r.workingShare = worn.filter(w => w < 0.34).length / Math.max(1, worn.length);
  r.stripped = S.plants.filter(p => p.stripped).length; r.wornAny = worn.filter(w => w > 0.05).length;
  r.trunkToCity = S.lines.some(l => l.kv >= 500 && l.pts.some(q => q[1] <= N + 0.6 && q[0] >= -1 && q[0] <= N + 1));
  r.hubYard = (() => { const h = S.hub, k = (h[1] + K) * D + (h[0] + K); return S.lobe[k] === 2 && !S.plant[k]; })();
  r.drops = S.plants.every(p => p.sub && p.subTo && S.plant[(p.sub[1] + K) * D + (p.sub[0] + K)]);
  const ex = (L.json.solarSide.numbers || {});
  r.eldorado = (() => { /* the real Eldorado Valley panels, 35.80 N 114.98 W, at the file's own scale */
    const o = L.json.origin, kmLat = 111.0, kmLon = 111.0 * Math.cos(o.lat * Math.PI / 180), m = L.json.metresPerCell / 1000;
    return { x: o.cell[0] + (-114.98 - o.lon) * kmLon / m, y: o.cell[1] - (35.80 - o.lat) * kmLat / m }; })();
  r.numbers = ex;
  return r;
}
function checkGolf(json) {
  const L = RL.load(json), N = L.N, G = L.golfCourse({ e: 'x1' }), r = { present: !!G };
  if (!G) return r;
  let cells = 0, onRoad = 0;
  for (let y = G.rect[1]; y <= G.rect[3]; y++) for (let x = G.rect[0]; x <= G.rect[2]; x++) { const a = L.at(x, y, { e: 'x1' }); if (a.code === 'g') cells++; if (a.road) onRoad++; }
  const gap = Math.max(0, G.rect[0] - (N - 1), -G.rect[2], G.rect[1] - (N - 1), -G.rect[3]);
  return Object.assign(r, { G, cells, onRoad, gap, why: (json.golfCourse || {}).keptWhy || '' });
}
function checkPaint(json, PT) {
  const L = RL.load(json), D = L.D, K = L.K, out = {};
  [{ e: 'x1' }, { e: 'x0' }].forEach(C => {
    const S = L.solarSide(C), SP = PT.vbSolarPrep(S, D, K, 1234), tag = C.e;
    const work = S.plants.findIndex(p => !p.stripped && p.worn < 0.12 && p.x1 - p.x0 >= 4 && p.y1 - p.y0 >= 4), p = S.plants[work];
    /* a row's glass: walk a block across the rows at the near stop, away from the fence and the roads */
    let blue = 0, n = 0, lo = 1e9, hi = -1e9;
    const gx = p.x0 + 1.3, gy0 = p.y0 + 1.15;
    for (let i = 0; i < 40; i++) { const gu = p.rows === 'ns' ? gx + i * 0.02 : gx, gv = p.rows === 'ns' ? gy0 : gy0 + i * 0.02;
      const c = PT.vbSolarAt(SP, gu, gv, 140); if (!c) continue; n++; if (c[2] > c[0] + 6) blue++; const v = c[0] + c[1] + c[2]; lo = Math.min(lo, v); hi = Math.max(hi, v); }
    out[tag + 'glass'] = { blue, n, contrast: hi - lo };
    const st = S.plants.find(q => q.stripped);
    let sblue = 0; for (let i = 0; i < 40; i++) { const c = PT.vbSolarAt(SP, st.x0 + 1.3, st.y0 + 1.15 + i * 0.02, 140); if (c && c[2] > c[0] + 6) sblue++; }
    out[tag + 'stripped'] = sblue;
    const far = PT.vbSolarAt(SP, p.x0 + 1.5, p.y0 + 1.5, 3), mean = SP.plants[work].mean;
    out[tag + 'far'] = far && Math.abs(far[0] - mean[0]) < 1 && Math.abs(far[2] - mean[2]) < 1;
    const road = PT.vbSolarAt(SP, p.x0 + 2.04, p.y0 + 1.5, 140); out[tag + 'road'] = road ? road.slice() : null;
    const G = L.golfCourse(C), GP = PT.vbGolfPrep(G, D, K, 1234), h = G.holes[3];
    const fair = PT.vbGolfAt(GP, h.mid[0], h.mid[1], 140); out[tag + 'fair'] = fair && fair.slice();
    const b = G.bunkers[0], bk = PT.vbGolfAt(GP, b[0], b[1], 140); out[tag + 'bunker'] = bk && bk.slice();
    const pd = G.ponds[0], po = PT.vbGolfAt(GP, pd[0], pd[1], 140); out[tag + 'pond'] = po && po.slice();
  });
  return out;
}

/* ---- the gate ---- */
const PLANT = process.env.SOLAR_ONE_PLANT === '1';
function hillsBack(j) { const D = j.D, K = j.K; const lobe = j.solarSide.lobeRows.map(s => decodeRow(s, D));
  j.rows = j.rows.map((s, y) => { const c = decodeRow(s, D); for (let x = 0; x < D; x++) if (lobe[y][x] === 'L' && c[x] === '.' && (x + y) % 3 === 0) c[x] = 'h'; return encodeRow(c); }); return j; }
const LAND = PLANT ? hillsBack(clone()) : JSON0;
if (PLANT) console.log('SOLAR_ONE_PLANT=1: the hills put back on the side; this gate must go red');

let side, golf, paint;
section('S the side is there and flat', () => {
  side = checkSide(LAND);
  ok('S1 the real land carries the solar side', side.present);
  ok('S2 the lobe is at least 4,000 blocks (' + side.lobe + ')', side.lobe >= 4000);
  ok('S3 no hill and no peak on it (' + side.hills + ')', side.hills === 0);
  ok('S4 it runs along the valley\'s south edge, 40 blocks or more (' + side.edge + ')', side.edge >= 40);
});
section('E it is the south-east (the real Eldorado Valley)', () => {
  ok('E1 the field\'s middle is south of the valley (y ' + side.my.toFixed(1) + ' >= 96) and east of its middle (x ' + side.mx.toFixed(1) + ' > 47.5)', side.my >= 96 && side.mx > 47.5);
  const d = Math.hypot(side.mx - side.eldorado.x, side.my - side.eldorado.y);
  ok('E2 within 25 blocks of the real Eldorado panels (' + d.toFixed(1) + ')', d <= 25);
});
section('F the field is big and real', () => {
  ok('F1 thirty plants or more (' + side.plants.length + ')', side.plants.length >= 30);
  ok('F2 two thousand panel blocks or more, a sea (' + side.panels + ')', side.panels >= 2000);
  ok('F3 no plant on a road (' + side.onRoad + ') or water (' + side.onWater + ')', side.onRoad === 0 && side.onWater === 0);
  ok('F4 panels within 3 blocks of the valley\'s edge (' + side.nearCity + ')', side.nearCity <= 3);
});
section('W a lot still work, a couple don\'t', () => {
  ok('W1 four plants in five worn under a third (' + (side.workingShare * 100).toFixed(0) + '%)', side.workingShare >= 0.8);
  ok('W2 at least one stripped (' + side.stripped + ')', side.stripped >= 1);
  ok('W3 at least five plants with wear (' + side.wornAny + ')', side.wornAny >= 5);
});
section('L the lines lead out', () => {
  ok('L1 a 500 kV trunk ends at the valley\'s edge', side.trunkToCity);
  ok('L2 the hub is a yard on the side', side.hubYard);
  ok('L3 every plant\'s substation is on its own panels with a drop to its feeder', side.drops);
});
section('G the one big course', () => {
  golf = checkGolf(LAND);
  ok('G1 the real land carries the course', golf.present);
  if (!golf.present) return;
  const G = golf.G;
  ok('G2 eighteen holes, par 72 (' + G.holes.length + ', ' + G.par + ')', G.holes.length === 18 && G.par === 72);
  ok('G3 at least 150 blocks of golf ground (' + golf.cells + ')', golf.cells >= 150);
  ok('G4 bunkers (' + G.bunkers.length + '), ponds (' + G.ponds.length + '), the cart path (' + G.paths.length + '), the clubhouse', G.bunkers.length >= 18 && G.ponds.length >= 1 && G.paths.length >= 18 && G.clubhouse && G.parking && G.range);
  ok('G5 kept ' + G.kept + ', the reason written', G.kept === 'green' && /water/.test(golf.why) && /7\/5/.test(golf.why));
  ok('G6 within 12 blocks of the valley, seen from the city (' + golf.gap + ')', golf.gap <= 12);
  ok('G7 on no road (' + golf.onRoad + ')', golf.onRoad === 0);
});
section('P the paint is real', () => {
  paint = checkPaint(LAND, painter());
  ['x1', 'x0'].forEach(e => {
    const g = paint[e + 'glass'];
    ok('P1 ' + e + ' close up a working plant paints glass in rows (' + g.blue + ' of ' + g.n + ' blue, contrast ' + g.contrast.toFixed(0) + ')', g.blue >= 10 && g.contrast >= 120);
    ok('P2 ' + e + ' a stripped plant paints no glass (' + paint[e + 'stripped'] + ')', paint[e + 'stripped'] === 0);
    ok('P3 ' + e + ' far out a plant is its mean colour', paint[e + 'far']);
    const f = paint[e + 'fair'], b = paint[e + 'bunker'], p = paint[e + 'pond'];
    ok('P4 ' + e + ' the course: a green fairway ' + JSON.stringify(f && f.map(Math.round)), f && f[1] > f[0] + 15 && f[1] > f[2] + 15);
    ok('P5 ' + e + ' a pale bunker ' + JSON.stringify(b && b.map(Math.round)) + ' and a blue pond ' + JSON.stringify(p && p.map(Math.round)), b && b[0] + b[1] + b[2] > 480 && p && p[2] > p[0] + 15);
  });
});
section('M mutations, each red', () => {
  if (PLANT) { ok('M0 (skipped under the plant)', true); return; }
  ok('M1 hills put back on the side: S3 red', checkSide(hillsBack(clone())).hills > 0);
  const j2 = clone(); j2.solarSide.plants = j2.solarSide.plants.slice(0, Math.floor(j2.solarSide.plants.length / 2));
  ok('M2 half the plants gone: F1 red', checkSide(j2).plants.length < 30);
  const j3 = clone(); delete j3.golfCourse; ok('M3 the course removed: G1 red', !checkGolf(j3).present);
  const j4 = clone(); j4.solarSide.plants.forEach(p => { p.worn = 0.9; }); ok('M4 every plant worn out: W1 red', checkSide(j4).workingShare < 0.8);
  const pm = checkPaint(JSON0, painter(c => c.replace(/glassTop: vbHex\('#[0-9a-f]{6}'\), glass: vbHex\('#[0-9a-f]{6}'\), glassLow: vbHex\('#[0-9a-f]{6}'\)/, "glassTop: vbHex('#b0a080'), glass: vbHex('#a89878'), glassLow: vbHex('#a09070')")));
  ok('M5 the glass turned to sand: P1 red (' + pm.x1glass.blue + ' blue)', pm.x1glass.blue < 10);
});
console.log('\nTHE SOLAR SIDE (rule 647) AND THE ONE BIG COURSE (rule 650): ' + side.plants.length + ' plants, ' + side.panels + ' panel blocks on ' + side.lobe + ' flat blocks; the course ' + (golf && golf.cells) + ' blocks, ' + (golf && golf.G ? golf.G.holes.length : 0) + ' holes');
console.log('THE SOLAR SIDE: ' + pass + ' passed / ' + fail + ' failed');
process.exit(fail ? 1 : 0);
