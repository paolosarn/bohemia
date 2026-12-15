#!/usr/bin/env node
/* ROADS ONE (12/15/26, ask row 1209). Paolo 12/15, over his screen of a fight board with a strip of road that starts and ends in
   the middle of the ground (records/paolo_screens/PAOLO_A_ROAD_TO_NOWHERE_ON_THE_FIGHT_BOARD_12_15_26.png): 'make sure on any combat
   map anytime there are no roads that dont connect to other roads at all time bro if there is a road it has to connect someway to the
   edge of the map okay cmon'.

   THE MEASURE, the live fight's own deal (the page's own loadAll and the modules it loads, headless), over every way a board is made:
     MAP    the map's way: real valleys (engine/bohemia_overmap.js), every kind of cell, the ground the map's own door stamps on it
            (vbZoneGround, run from the map page's text), so a plain cell deals its zone board (dealZone), a road its land's
     PLACE  every place board (place_boards) the way the map stands it where the place is (opts.template) and dealt from its field
     KIND   every district with no ground handed (the old door, a job, a bench)
     WILD   past the valley's edge: the wild ground (engine/bohemia_wild_ground.js's districts, the city's concrete swapped out)
     FREEWAY the freeway's own boards (slices/bohemia_freeway_boards.js)
   ON EACH BOARD, from what is drawn (the laid board's road where it is laid, the block pictures' asphalt where it is not):
     ORPHAN    a piece of road that touches no edge of the board (and runs into no casino's floor, the building it serves)
     OPEN END  a road that runs and then stops on open ground in the middle of the board (the tile past its end is open ground,
               nothing drawn there that ends it: no wall, no wreck, no house, no water, no barricade, no cul-de-sac's bulb)

     node tools/bohemia_roads_one_measure.js [--seeds N] [--json out.json] [--list]
   The gate (gates/every_road_goes_somewhere_gate.js) uses read() and boards() from here, so there is one reading and not two. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/* the fight page, headless, the way the page itself loads: its data script, its loadAll (every file it fetches), the modules its
   head loads (the street board, the one table, the freeway, the insides, the boss boards), then its rules */
async function fight(patch) {
  const html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const grab = id => { const m = html.match(new RegExp('<script id="' + id + '">([\\s\\S]*?)<\\/script>')); if (!m) throw new Error('THE FIGHT MOVED: no script ' + id); return m[1]; };
  const ctx = { console, Math, JSON, Date, Object, Array, String, Number, Error, Promise, Map, Set, Uint8Array, Int32Array, Float64Array, Uint16Array,
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }, performance: { now: () => Date.now() },
    fetch: u => { const p = path.join(ROOT, 'slices', String(u).split('?')[0]); return Promise.resolve(fs.existsSync(p)
      ? { ok: true, json: () => Promise.resolve(JSON.parse(fs.readFileSync(p, 'utf8'))), clone() { return this; } } : { ok: false, json: () => Promise.resolve(null), clone() { return this; } }); } };
  ctx.window = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(grab('fight-data') + ';this.DB=DB;this.loadAll=loadAll;this.setSeed=function(s){SEED=s>>>0;};', ctx);
  await ctx.loadAll();
  ['slices/bohemia_street_board.js', 'engine/bohemia_fight_kinds.js', 'slices/bohemia_freeway_boards.js', 'slices/bohemia_casino_floor.js',
   'slices/bohemia_flood_tunnels.js', 'slices/bohemia_parking_garage.js', 'slices/bohemia_big_inside.js', 'slices/bohemia_boss_boards.js'].forEach(f => {
    try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); } catch (e) { ctx.__loadErr = (ctx.__loadErr || []).concat(f + ': ' + e.message); } });
  let rules = grab('fight-rules'); if (patch) rules = patch(rules);
  vm.runInContext(rules + ';this.FIGHT=FIGHT;', ctx);
  return ctx;
}

/* ---------------- THE READING: what is drawn on one dealt board ---------------- */
function read(ctx, S) {
  const B = S.boardDef || {}, L = B.laid || null, W = S.w, H = S.h, RN = ctx.DB.ours.road_network.value;
  const out = { W, H, laid: !!(L && L.road), interior: !!B.interior, family: B.family || null, pieces: 0, orphans: [], ends: [], ring: [], road: null };
  if (B.interior) return out;
  const blockAt = (x, y) => { const g = B.blocks; if (!g) return null; const r = g[Math.floor(y / 5)]; return r ? r[Math.floor(x / 5)] || null : null; };
  const kindAt = (x, y) => { const n = blockAt(x, y); return n ? String(n).split('|')[0].split('.')[0] : null; };
  const NOP = {}; (RN.no_paint || []).forEach(k => NOP[k] = 1);
  let road = new Uint8Array(W * H);
  if (L && L.road) road = Uint8Array.from(L.road);
  else if (L && L.tiles) {   /* a laid board with no join (the freeway's own): its street tiles are its road */
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const t = String((L.tiles[y] && L.tiles[y][x]) || ''); if (t === 'street' || t === 'road' || /^deck/.test(t) || t === 'lane') road[y * W + x] = 1; }   /* the freeway's deck (deck0, deck1...) is its road; the drop is the void past the parapet */
  } else {   /* not laid: the block pictures' own asphalt, as the join reads it (asphalt_dark on a kind that has asphalt, open) */
    const LIFT = ctx.DB.streetDress && ctx.DB.streetDress.lift, ASPH = {}; (RN.asphalt || []).forEach(k => ASPH[k] = 1);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = blockAt(x, y); if (!n) continue; const p = String(n).split('|'), info = LIFT && LIFT[p[0]]; if (!info || !info.dark) continue;
      const fl = p[1] || '', sx = fl.indexOf('h') >= 0 ? 4 - x % 5 : x % 5, sy = fl.indexOf('v') >= 0 ? 4 - y % 5 : y % 5, t = S.terrain[y][x];
      if (info.dark[sy * 5 + sx] >= (RN.asphalt_dark || 30) && ASPH[kindAt(x, y)] && t !== 'blocked' && t !== 'water' && !/^height/.test(t)) road[y * W + x] = 1; }
    /* a piece under min_piece each way is a shadow, as the join reads it */
    const seen = new Uint8Array(W * H), MINP = RN.min_piece || 3;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!road[y * W + x] || seen[y * W + x]) continue; const c = [], q = [[x, y]]; seen[y * W + x] = 1;
      while (q.length) { const p = q.pop(); c.push(p); D4.forEach(d => { const u = p[0] + d[0], v = p[1] + d[1]; if (u >= 0 && v >= 0 && u < W && v < H && road[v * W + u] && !seen[v * W + u]) { seen[v * W + u] = 1; q.push([u, v]); } }); }
      let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; c.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      if (x1 - x0 + 1 < MINP && y1 - y0 + 1 < MINP) c.forEach(p => { road[p[1] * W + p[0]] = 0; }); }
  }
  out.road = road;
  const on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && road[y * W + x] > 0;
  /* the pieces */
  const id = new Int32Array(W * H).fill(-1), pcs = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!on(x, y) || id[y * W + x] >= 0) continue; const c = [], q = [[x, y]]; id[y * W + x] = pcs.length;
    while (q.length) { const p = q.pop(); c.push(p); D4.forEach(d => { const u = p[0] + d[0], v = p[1] + d[1]; if (on(u, v) && id[v * W + u] < 0) { id[v * W + u] = pcs.length; q.push([u, v]); } }); }
    pcs.push(c); }
  out.pieces = pcs.length;
  const edge = (x, y) => x === 0 || y === 0 || x === W - 1 || y === H - 1;
  const floorBeside = (x, y) => D4.some(d => { const u = x + d[0], v = y + d[1]; return u >= 0 && v >= 0 && u < W && v < H && !!NOP[kindAt(u, v)]; });
  const drawnEnds = (L && L.roads && L.roads.ended) || [];   /* the join's own drawn ends: a barricade it stood where a road could go nowhere */
  const endAt = {}; drawnEnds.forEach(e => { endAt[e[1] * W + e[0]] = 1; });
  pcs.forEach((c, i) => {
    if (c.some(p => edge(p[0], p[1]))) return;
    if (c.some(p => floorBeside(p[0], p[1]))) return;
    if (c.some(p => endAt[p[1] * W + p[0]])) return;
    out.orphans.push({ at: c[0], n: c.length, kind: kindAt(c[0][0], c[0][1]), block: blockAt(c[0][0], c[0][1]) });
  });
  /* the open ends: a road that runs (at least two tiles behind, longer than it is wide) and stops with open ground ahead */
  const solid = (x, y) => !!(S.solid && S.solid[y] && S.solid[y][x]);
  const house = (x, y) => !!(L && L.tiles && L.tiles[y] && L.tiles[y][x] === 'house');
  const shut = (x, y) => { const t = S.terrain[y][x]; return t === 'blocked' || t === 'water' || /^height/.test(t) || solid(x, y) || house(x, y) || !!NOP[kindAt(x, y)]; };
  const run = (x, y, dx, dy) => { let n = 0; while (on(x, y)) { n++; x += dx; y += dy; } return n; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!on(x, y)) continue;
    D4.forEach(d => { const ax = x + d[0], ay = y + d[1]; if (ax < 0 || ay < 0 || ax >= W || ay >= H) return; if (on(ax, ay) || shut(ax, ay)) return;
      const back = run(x, y, -d[0], -d[1]); if (back < 2) return;
      const a0 = run(x, y, d[1], d[0]), a1 = run(x, y, -d[1], -d[0]); if (back <= a0 + a1 - 1) return;
      for (let k = 1 - a1; k <= a0 - 1; k++) if (on(x + d[1] * k + d[0], y + d[0] * k + d[1]) || !on(x + d[1] * k - d[0], y + d[0] * k - d[1])) return;   /* its whole width stops here, every lane with road behind it: a turn is not an end */
      if (endAt[y * W + x] || endAt[ay * W + ax]) return;
      const k = kindAt(x, y), lx = x % 5, ly = y % 5; if (k === 'culdesac' && lx > 0 && ly > 0 && lx < 4 && ly < 4) return;   /* the cul-de-sac's bulb is its end, drawn as one */
      out.ends.push({ at: [x, y], dir: d, kind: k, block: blockAt(x, y) }); }); }
  /* THE RING (the city drawn round the board): a road of the ring that runs into the board (longer behind than it is wide) where the
     board has no road, read off the ring's own pictures (asphalt in its picture on an asphalt kind, or the street kit's piece) */
  if (L && L.ground && L.ring && L.AW) { const R = L.ring, AW = L.AW, AH = L.AH || (H + 2 * R), LIFT = ctx.DB.streetDress && ctx.DB.streetDress.lift, ASPH = {}; (RN.asphalt || []).forEach(k => ASPH[k] = 1);
    const S2N = {}; Object.keys(LIFT || {}).forEach(n => { if (LIFT[n].src) S2N[LIFT[n].src] = n; });
    const inB = (ax, ay) => ax >= R && ay >= R && ax < R + W && ay < R + H;
    const rr = (ax, ay) => { if (ax < 0 || ay < 0 || ax >= AW || ay >= AH || inB(ax, ay)) return false; const g = L.ground[ay * AW + ax] || ''; if (g.indexOf('kit_street/') >= 0) return true;
      const i = g.indexOf('#'); if (i < 0) return false; const nm = S2N[g.slice(0, i)]; if (!nm || !ASPH[nm.split('.')[0]]) return false; const t = g.slice(i + 1).replace(/[hv]/g, '').split(','); return LIFT[nm].dark[(+t[1]) * 5 + (+t[0])] >= (RN.asphalt_dark || 30); };
    for (let ay = 0; ay < AH; ay++) for (let ax = 0; ax < AW; ax++) { if (!rr(ax, ay)) continue;
      D4.forEach(d => { const u = ax + d[0], v = ay + d[1]; if (!inB(u, v)) return; let back = 0, bx = ax, by = ay; while (rr(bx, by)) { back++; bx -= d[0]; by -= d[1]; }
        let across = 1; for (let k = 1; rr(ax + d[1] * k, ay + d[0] * k); k++) across++; for (let k = 1; rr(ax - d[1] * k, ay - d[0] * k); k++) across++;
        if (back < 2 || back <= across) return; if (!on(u - R, v - R)) out.ring.push({ at: [ax - R, ay - R], into: [u - R, v - R] }); }); } }
  return out;
}

/* ---------------- THE BOARDS: every way a board is made ---------------- */
const VALLEY_SEEDS = [1337, 7, 42, 2026, 99, 31337, 2, 3, 5, 8, 13, 21];
function fnText(src, name) { const a = src.indexOf('function ' + name + '('); if (a < 0) return null; let i = src.indexOf('{', a), dep = 0;
  for (; i < src.length; i++) { if (src[i] === '{') dep++; else if (src[i] === '}') { dep--; if (!dep) break; } } return src.slice(a, i + 1); }
function mapCells(perKind, valleys) {
  const O = require(path.join(ROOT, 'engine/bohemia_overmap.js')), FKn = require(path.join(ROOT, 'engine/bohemia_fight_kinds.js'));
  const PAGE = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8'), zg = new Function('return ' + fnText(PAGE, 'vbZoneGround'))();
  const out = [], have = {};
  (valleys || VALLEY_SEEDS).forEach((sd, vi) => { const m = O.buildOvermap(sd), N = m.n, LN = O.houseLanes({ n: N, at: m.at }), TR = new Int32Array(N * N);
    for (const t of m.tiles) if (t.track) TR[t.y * N + t.x] = t.track;
    /* a spread of each kind's cells: every k-th, so each valley gives a few of each */
    const byD = {}; for (const t of m.tiles) { (byD[t.district] = byD[t.district] || []).push(t); }
    Object.keys(byD).forEach(d => { const list = byD[d], want = Math.max(1, Math.ceil(perKind / (valleys || VALLEY_SEEDS).length)), step = Math.max(1, Math.floor(list.length / want));
      const took = {};
      for (let i = 0, k = 0; i < list.length && k < want; i += step, k++) { const t = list[(i + vi * 7) % list.length], a = FKn.answer(d), pc = FKn.piece(d);
        if (!a || !pc || !pc.deal || took[t.x + ',' + t.y]) continue; took[t.x + ',' + t.y] = 1;   /* a cell once a valley */ const lb = LN[t.y * N + t.x] | 0;
        const G = { cell: [t.x, t.y], district: d, zone: a.zone || null, cls: a.class || null, building: a.building || null, ground: pc.deal.ground, kind: pc.deal.kind, families: pc.deal.families.slice(),
          street: lb ? { way: (lb & 3) === 1 ? 'ew' : (lb & 3) === 2 ? 'ns' : null, ends: (lb & 12) >> 2, mouths: (lb & 240) >> 4 } : null };
        zg(m, G, FKn, TR); have[d] = (have[d] || 0) + 1;
        out.push({ mode: 'MAP', tag: d, opts: { district: d, cell: [t.x, t.y], ground: G }, seed: sd * 131 + t.x * 977 + t.y }); } }); });
  return out;
}
function boards(ctx, n) {
  const N = n || 12, list = [], P = ctx.DB.ours.place_boards.value.places;
  mapCells(N * 2).forEach(q => list.push(q));
  Object.keys(P).filter(k => P[k].built).forEach(pid => { for (let i = 0; i < N; i++) {
    list.push({ mode: 'PLACE', tag: 'place_' + pid, opts: { district: P[pid].districts[i % P[pid].districts.length], cell: [10 + i * 7, 20 + i * 3], template: { id: pid, board: 'place_' + pid, tx: i % 3, ty: i % 2, flip: !!(i & 1), cell: [10 + i * 7, 20 + i * 3] } }, seed: 4400 + i });
    list.push({ mode: 'PLACE', tag: 'own_' + pid, opts: { district: P[pid].districts[i % P[pid].districts.length], cell: [30 + i * 5, 40 + i * 9], place: true }, seed: 5400 + i }); } });
  ctx.DB.boardKinds.districts.forEach(r => { for (let i = 0; i < Math.max(2, N >> 1); i++) list.push({ mode: 'KIND', tag: r.district, opts: { kind: 'suburb', district: r.district, cell: { gx: (i * 37 + 11) % 90, gy: (i * 53 + 7) % 90 } }, seed: 900 + i }); });
  /* the wild: the districts the region names, the city's concrete swapped (wild_ground.json in_the_wild_instead) */
  try { const WG = J('records/target/bb/wild_ground.json'), FKn = require(path.join(ROOT, 'engine/bohemia_fight_kinds.js')), own = o => Object.keys(o).filter(k => k.charAt(0) !== '_');
    const INSTEAD = {}; own(WG.in_the_wild_instead).forEach(k => { INSTEAD[k] = WG.in_the_wild_instead[k]; });
    const named = Array.from(new Set(own(WG.by_pass).map(k => WG.by_pass[k]).concat(own(WG.places).map(k => WG.places[k]))));
    named.forEach(d => { for (let i = 0; i < N; i++) { const cell = [150 + i * 11, -60 - i * 7], a = FKn.answer(d) || {}, pc = FKn.piece(d) || {}, dl = pc.deal || {};
      list.push({ mode: 'WILD', tag: 'wild_' + d, opts: { district: d, cell, inside: false, ground: { cell, district: d, zone: a.zone || null, cls: a.class || null, building: a.building || null, ground: dl.ground || null, kind: dl.kind || null, families: (dl.families || []).slice(),
        street: i % 3 === 0 ? { way: i % 2 ? 'ew' : 'ns', ends: 3, mouths: 0, road: 'region' } : null, zone_place: dl.zone_place && dl.zone_place !== 'beside' ? dl.zone_place : null }, wildGround: { district: d, from: 'region', instead: INSTEAD } }, seed: 9100 + i }); } }); } catch (e) {}
  return list;
}
function deal(ctx, q) {
  ctx.setSeed(q.seed >>> 0);
  ctx.FIGHT.setup(Object.assign({ night: false, auto: true, formation: null, deploy: false }, q.opts));
  return ctx.FIGHT.S;
}

async function measure(o) {
  o = o || {};
  const ctx = o.ctx || await fight(o.patch), list = o.list || boards(ctx, o.seeds);
  const tot = { boards: 0, interior: 0, laid: 0, unlaid: 0, withRoad: 0, orphanBoards: 0, orphans: 0, endBoards: 0, ends: 0, ringBoards: 0, ring: 0, badBoards: 0, byMode: {}, byTag: {}, byKind: {}, endKind: {}, samples: [], errors: 0, err: [] };
  list.forEach(q => { let S; try { S = deal(ctx, q); } catch (e) { tot.errors++; if (tot.err.length < 5) tot.err.push(q.tag + ': ' + e.message); return; }
    const r = read(ctx, S); tot.boards++;
    const m = tot.byMode[q.mode] = tot.byMode[q.mode] || { boards: 0, orphanBoards: 0, endBoards: 0, badBoards: 0 }; m.boards++;
    const t = tot.byTag[q.tag] = tot.byTag[q.tag] || { mode: q.mode, boards: 0, orphanBoards: 0, endBoards: 0 }; t.boards++;
    if (r.interior) { tot.interior++; return; }
    if (r.laid) tot.laid++; else tot.unlaid++;
    if (r.pieces) tot.withRoad++;
    if (r.orphans.length) { tot.orphanBoards++; m.orphanBoards++; t.orphanBoards++; tot.orphans += r.orphans.length; r.orphans.forEach(p => { tot.byKind[p.kind] = (tot.byKind[p.kind] || 0) + 1; }); }
    if (r.ends.length) { tot.endBoards++; m.endBoards++; t.endBoards++; tot.ends += r.ends.length; r.ends.forEach(p => { tot.endKind[p.kind] = (tot.endKind[p.kind] || 0) + 1; }); }
    if (r.ring.length) { tot.ringBoards++; tot.ring += r.ring.length; }
    if (r.orphans.length || r.ends.length) { tot.badBoards++; m.badBoards++; if (tot.samples.length < 400) tot.samples.push({ mode: q.mode, tag: q.tag, seed: q.seed, opts: q.opts, family: r.family, laid: r.laid, orphans: r.orphans, ends: r.ends.slice(0, 6), blocks: S.boardDef.blocks }); }
  });
  return { tot, ctx };
}

if (require.main === module) (async () => {
  const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
  const before = process.argv.indexOf('--before') > 0, t0 = Date.now(), ctx0 = await fight();
  if (before) ctx0.DB.ours.road_network.value.goes_somewhere = false;   /* the join as it was before ROADS ONE */
  const { tot, ctx } = await measure({ seeds: +arg('--seeds', 12), ctx: ctx0 });
  console.log(before ? 'BEFORE (the join without ROADS ONE)' : 'NOW');
  if (ctx.__loadErr) console.log('module load errors: ' + ctx.__loadErr.join('; '));
  const pct = (a, b) => (a / Math.max(1, b) * 100).toFixed(1) + '%';
  const open = tot.boards - tot.interior;
  console.log('ROADS ONE MEASURE: ' + tot.boards + ' boards dealt (' + tot.interior + ' inside a building, no road; ' + tot.laid + ' laid, ' + tot.unlaid + ' not laid; ' + tot.withRoad + ' with a road; ' + tot.errors + ' errors) in ' + Math.round((Date.now() - t0) / 1000) + ' s');
  console.log('  a board with a road piece that reaches no edge (ORPHAN): ' + tot.orphanBoards + ' of ' + open + ' (' + pct(tot.orphanBoards, open) + '), ' + tot.orphans + ' pieces');
  console.log('  a board with a road that stops on open ground (OPEN END): ' + tot.endBoards + ' of ' + open + ' (' + pct(tot.endBoards, open) + '), ' + tot.ends + ' ends');
  console.log('  either: ' + tot.badBoards + ' of ' + open + ' (' + pct(tot.badBoards, open) + ')');
  console.log('  THE RING round the board: a ring road running into the board where it has no road: ' + tot.ringBoards + ' boards, ' + tot.ring + ' places');
  Object.keys(tot.byMode).forEach(k => { const m = tot.byMode[k]; console.log('  ' + k.padEnd(8) + m.boards + ' boards: orphan ' + m.orphanBoards + ', open end ' + m.endBoards + ', either ' + m.badBoards); });
  console.log('  orphan pieces by block kind: ' + JSON.stringify(tot.byKind));
  console.log('  open ends by block kind: ' + JSON.stringify(tot.endKind));
  const worst = Object.keys(tot.byTag).map(k => [k, tot.byTag[k]]).filter(x => x[1].orphanBoards || x[1].endBoards).sort((a, b) => (b[1].orphanBoards + b[1].endBoards) - (a[1].orphanBoards + a[1].endBoards));
  if (process.argv.indexOf('--list') > 0) worst.forEach(([k, v]) => console.log('    ' + v.mode + ' ' + k + ': ' + v.boards + ' boards, orphan ' + v.orphanBoards + ', open end ' + v.endBoards));
  else console.log('  worst: ' + worst.slice(0, 14).map(([k, v]) => k + ' ' + v.orphanBoards + '/' + v.endBoards + ' of ' + v.boards).join(', '));
  if (tot.err.length) console.log('  errors: ' + tot.err.join(' | '));
  const out = arg('--json', null); if (out) fs.writeFileSync(out, JSON.stringify(tot, null, 1));
})().catch(e => { console.error(e); process.exit(2); });

module.exports = { fight, read, boards, deal, measure, mapCells };
