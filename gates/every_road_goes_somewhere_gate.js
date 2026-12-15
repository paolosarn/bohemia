#!/usr/bin/env node
/* EVERY ROAD GOES SOMEWHERE (ROADS ONE 12/15/26, ask row 1209). Paolo 12/15, over his screen of a fight board with a strip of road
   that starts and ends in the middle of the ground (records/paolo_screens/PAOLO_A_ROAD_TO_NOWHERE_ON_THE_FIGHT_BOARD_12_15_26.png):
   'make sure on any combat map anytime there are no roads that dont connect to other roads at all time bro if there is a road it has
   to connect someway to the edge of the map okay cmon'. Record: records/BOHEMIA_ROADS_ONE_EVERY_ROAD_GOES_SOMEWHERE_12_15_26.md.

   MEASURED BEFORE (tools/bohemia_roads_one_measure.js --before, 12 seeds: 2,628 boards, 2,398 in the open air): 45 boards with a piece
   of road that touched no edge (the pass's highway alone on a mountain or desert board, a desert road block, the marina's quay), and
   1,266 with a road that ran and stopped on open ground in the middle of the board (52.8 in 100): a road into a yard, a lot, the sand.

   The live fight's own deal, headless, the page's own loadAll and the modules its head loads (tools/bohemia_roads_one_measure.js):
   the MAP's way (real valleys, every kind of cell, the ground the map's door stamps on it), every PLACE board as the map stands it and
   from its field, every district by KIND with no ground, the WILD past the valley's edge, the FREEWAY's own boards.
     E1 ONE NETWORK TO THE EDGE: on every board, every piece of road reaches an edge of the board (or a casino's floor it serves, or a
        drawn end)                                                                         planted: a strip of road alone in the sand, red
     E2 NO ROAD STOPS IN THE OPEN: no road runs (two tiles or more, longer than it is wide, its whole width stopping) and stops with open
        ground past it; it stops only at something real (a wall, a house, a wreck, water, the board's edge, a barrier, the cul-de-sac's
        bulb)                                                                              planted: a road's extension cut away, red
     E2r THE RING: no road of the ring drawn round the board runs into the board where the board has no road
     E3 A DRAWN END IS DRAWN: every end the join could not run on carries a barrier across it on the board, and every walled-in piece
        really has no way out over open ground
     E4 THE BEFORE: the same boards with the join as it was (goes_somewhere false): orphans and open ends both there (the legs bite)
     E5 NO TWO BOARDS THE SAME, THE TILE A HOUSE: the MAP's boards on different spots nine in ten or more different (rule 46; the same
        spot is the same board by design, 46a) and never fewer different than before the join ran its roads on, every board 20 x 15 tiles of
        12 m (a house, rule 9/4), every kind of the map's cells, every place, the wild and the freeway dealt
     E6 nothing threw
   Run: node gates/every_road_goes_somewhere_gate.js [--seeds N]      (about a minute) */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const M = require(path.join(ROOT, 'tools/bohemia_roads_one_measure.js'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
(async () => {
  const t0 = Date.now(), ctx = await M.fight(), F = ctx.FIGHT, RN = ctx.DB.ours.road_network.value;
  const list = M.boards(ctx, +arg('--seeds', 6));
  const tot = { boards: 0, open: 0, interior: 0, orphan: [], ends: [], ring: [], drawn: 0, drawnBad: [], walled: 0, walledBad: [], errors: [], modes: {}, tags: {}, sizes: {}, seen: {}, cells: {}, mapBoards: 0 };
  let sample = null;
  list.forEach(q => { let S; try { S = M.deal(ctx, q); } catch (e) { tot.errors.push(q.tag + ': ' + e.message); return; }
    tot.boards++; tot.modes[q.mode] = (tot.modes[q.mode] || 0) + 1; tot.tags[q.mode + ':' + q.tag] = 1; tot.sizes[S.w + 'x' + S.h] = (tot.sizes[S.w + 'x' + S.h] || 0) + 1;
    const r = M.read(ctx, S); if (r.interior) { tot.interior++; return; } tot.open++;
    if (q.mode === 'MAP' && !tot.cells[q.opts.cell.join(',')]) { tot.cells[q.opts.cell.join(',')] = 1; tot.mapBoards++; tot.seen[JSON.stringify(S.boardDef.blocks) + ':' + Array.from(r.road || []).join('')] = 1; }   /* a spot once: the same spot is the same board by design (the cell seeds the deal, rule 46a), and a landmark stands on the same spot in every valley */
    r.orphans.forEach(o => tot.orphan.push(q.tag + '@' + o.at.join(',') + ' ' + o.block));
    r.ends.forEach(e => tot.ends.push(q.tag + '@' + e.at.join(',') + ' ' + e.block));
    r.ring.forEach(e => tot.ring.push(q.tag + ' ring@' + e.at.join(',') + ' into ' + e.into.join(',')));
    const L = S.boardDef.laid, ended = (L && L.roads && L.roads.ended) || [];
    ended.forEach(e => { const W = S.w, isRoad = r.road && r.road[e[1] * W + e[0]];
      const bar = (S.boardDef.cover || []).some(c => /barrier|jersey/.test(c.piece) && Math.floor(c.x_m / 12) === e[0] && Math.floor(c.y_m / 12) === e[1]);
      if (bar) { tot.drawn++; return; }
      /* no barrier: a walled-in piece; no walk over open ground may reach the edge from it */
      tot.walled++; const H = S.h, seen = new Uint8Array(W * H), qq = [[e[0], e[1]]]; seen[e[1] * W + e[0]] = 1; let out = false;
      const open = (x, y) => { const t = S.terrain[y][x]; return t !== 'blocked' && t !== 'water' && !/^height/.test(t); };
      while (qq.length && !out) { const p = qq.pop(); if (p[0] === 0 || p[1] === 0 || p[0] === W - 1 || p[1] === H - 1) { out = true; break; }
        D4.forEach(d => { const u = p[0] + d[0], v = p[1] + d[1]; if (u >= 0 && v >= 0 && u < W && v < H && !seen[v * W + u] && open(u, v)) { seen[v * W + u] = 1; qq.push([u, v]); } }); }
      if (out || !isRoad) tot.walledBad.push(q.tag + '@' + e.join(',')); });
    if (!sample && q.mode === 'MAP' && r.pieces && L && L.road && (L.roads.goes || 0) > 0) sample = { q, ends: L.roads.goes }; });
  const byMode = Object.keys(tot.modes).map(k => k + ' ' + tot.modes[k]).join(', ');
  check(tot.orphan.length === 0 && tot.open > 1200, 'E1', 'ONE NETWORK TO THE EDGE: ' + tot.open + ' boards in the open air (' + byMode + '; ' + tot.interior + ' inside a building), '
    + tot.orphan.length + ' pieces of road that reach no edge' + (tot.orphan.length ? ': ' + tot.orphan.slice(0, 5).join('; ') : ''));
  /* planted E1: a strip of road alone in open ground on a board that passes */
  { const S = M.deal(ctx, sample.q), L = S.boardDef.laid, W = S.w; let at = null;
    for (let y = 2; y < S.h - 2 && !at; y++) for (let x = 2; x < W - 5 && !at; x++) { let ok = true;
      for (let yy = y - 1; yy <= y + 1 && ok; yy++) for (let xx = x - 1; xx <= x + 3 && ok; xx++) if (L.road[yy * W + xx] || S.terrain[yy][xx] === 'blocked' || /^height/.test(S.terrain[yy][xx])) ok = false;
      if (ok) at = [x, y]; }
    const keep = L.road.slice(); if (at) for (let k = 0; k < 3; k++) L.road[at[1] * W + at[0] + k] = 1;
    const r = M.read(ctx, S); L.road.set(keep);
    check(!!at && r.orphans.length > 0, 'E1p', 'planted: a strip of road alone in the open at ' + (at ? at.join(',') : '?') + ' on ' + sample.q.tag + ' is caught (' + r.orphans.length + ' orphan, ' + r.ends.length + ' open ends)'); }
  check(tot.ends.length === 0, 'E2', 'NO ROAD STOPS IN THE OPEN: ' + tot.ends.length + ' roads that run and stop with open ground past them' + (tot.ends.length ? ': ' + tot.ends.slice(0, 5).join('; ') : ' (every end at a wall, a house, a wreck, water, the edge, a barrier or the cul-de-sac\'s bulb)'));
  /* planted E2: the run the join laid past an end taken away again (the board as it was dealt, its extension cut) */
  { const S = M.deal(ctx, sample.q), L = S.boardDef.laid, W = S.w, H = S.h; let cut = 0;
    RN.goes_somewhere = false; const S0 = M.deal(ctx, sample.q), r0 = M.read(ctx, S0); RN.goes_somewhere = true;
    const keep = L.road.slice(); const S1 = M.deal(ctx, sample.q), L1 = S1.boardDef.laid;
    for (let i = 0; i < W * H; i++) if (L1.road[i] && !r0.road[i]) { L1.road[i] = 0; cut++; }
    const r = M.read(ctx, S1); L.road.set(keep);
    check(cut > 0 && r.ends.length + r.orphans.length > 0, 'E2p', 'planted: the ' + cut + ' tiles the join ran on past the ends of ' + sample.q.tag + ' cut away: caught (' + r.ends.length + ' open ends, ' + r.orphans.length + ' orphans)'); }
  check(tot.ring.length === 0, 'E2r', 'THE RING ROUND THE BOARD (the city drawn past its edge): ' + tot.ring.length + ' ring roads running into the board where it has no road' + (tot.ring.length ? ': ' + tot.ring.slice(0, 4).join('; ') : ''));
  check(tot.drawnBad.length === 0 && tot.walledBad.length === 0, 'E3', 'A DRAWN END IS DRAWN: ' + tot.drawn + ' ends with a barrier across them, ' + tot.walled + ' walled-in pieces, every one with no way out over open ground'
    + (tot.walledBad.length ? ': ' + tot.walledBad.slice(0, 4).join('; ') : ''));
  /* E4 the before; and the MAP's boards as they were, to hold variety against */
  let distinct0 = 0;
  { RN.goes_somewhere = false; const seen0 = {};
    const cells0 = {}; list.filter(q => q.mode === 'MAP').forEach(q => { if (cells0[q.opts.cell.join(',')]) return; cells0[q.opts.cell.join(',')] = 1; const S = M.deal(ctx, q), r = M.read(ctx, S); if (!r.interior) seen0[JSON.stringify(S.boardDef.blocks) + ':' + Array.from(r.road || []).join('')] = 1; });
    distinct0 = Object.keys(seen0).length;
    const { tot: b } = await M.measure({ ctx, list: list.filter((q, i) => i % 2 === 0) }); RN.goes_somewhere = true;
    check(b.orphanBoards > 0 && b.endBoards > 0 && b.ringBoards > 0, 'E4', 'THE BEFORE (the join as it was, every second board): ' + b.orphanBoards + ' boards with a road piece that reaches no edge, ' + b.endBoards + ' of ' + (b.boards - b.interior) + ' with a road that stops in the open, ' + b.ringBoards + ' with a ring road stopping at the board'); }
  const distinct = Object.keys(tot.seen).length, sizes = Object.keys(tot.sizes), mapKinds = Object.keys(tot.tags).filter(k => /^MAP:/.test(k)).length,
    places = Object.keys(tot.tags).filter(k => /^PLACE:place_/.test(k)).length, P = ctx.DB.ours.place_boards.value.places, nPlaces = Object.keys(P).filter(k => P[k].built).length;
  check(distinct >= distinct0 && distinct >= tot.mapBoards * 0.9 && sizes.length === 1 && sizes[0] === '20x15' && ctx.DB.ground.tile_metres === 12 && mapKinds >= 60 && places === nPlaces && tot.modes.WILD > 0 && Object.keys(tot.tags).some(k => /freeway|interchange/.test(k)),
    'E5', 'NO TWO BOARDS THE SAME, THE TILE A HOUSE: ' + distinct + ' different boards on ' + tot.mapBoards + ' different spots of the map (rule 46; ' + distinct0 + ' before the join ran its roads on: never fewer); every board ' + sizes.join('/') + ' tiles of ' + ctx.DB.ground.tile_metres + ' m; ' + mapKinds + ' kinds of the map\'s cells, ' + places + ' of ' + nPlaces + ' places, the wild, the freeway');
  check(tot.errors.length === 0, 'E6', 'nothing threw (' + tot.boards + ' deals)' + (tot.errors.length ? ': ' + tot.errors.slice(0, 3).join('; ') : ''));
  console.log('\nEVERY ROAD GOES SOMEWHERE: ' + pass + ' passed, ' + fail + ' failed (' + Math.round((Date.now() - t0) / 1000) + ' s)');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
