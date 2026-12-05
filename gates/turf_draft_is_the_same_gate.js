#!/usr/bin/env node
/* ==========================================================================
   THE TURF DRAFT IS THE SAME  (HOME BASE 8, 12/5/26; ask row 794, VAMILY rules 480(c), 495(a), 512)

   MEASURED (the demo, a phone upright, the CPU slowed four times): the second PLANT HERE ('Are you sure?') froze the page 857 to 897 ms.
   Its own render spent 432 ms in engine/bohemia_towns.js turf(): the draft scanned every block of the valley, and every block it
   touches, for every faction, for every pick (about 131 ms a call on a desktop). Planting moves his outfit's seat onto the map, so the
   whole valley's ground is drafted again. FIXED AT THE ROOT: the same picks, made from each faction's frontier (the free blocks touching
   ground it holds, kept as it grows): about 12 ms a call.

   THIS GATE HOLDS THE ANSWER EQUAL. The old draft is written out below as the plain rule (the slow scan, the ruler); on valleys from the
   real generator with seats dealt at random, every block's owner from the engine's turf() is the rule's owner.
     T1  N valleys x seat sets: every block the same owner as the plain rule's draft
     T2  faster: the engine's turf() under a third of the plain rule's time on the same valleys
     P1  PLANTED: the engine's answer with one block's owner swapped reads red on T1's own test
   Run: node gates/turf_draft_is_the_same_gate.js   (about 10 s)
   ========================================================================== */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'engine/bohemia_towns.js'));
const M = require(path.join(ROOT, 'engine/bohemia_overmap.js'));
const CE = require(path.join(ROOT, 'engine/bohemia_cityedit.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 600) + ']' : '')); };
const cat = CE.cat;

/* THE PLAIN RULE (the draft as it was written 9/6, steps 1 to 3 of turf(): his overrides, the capitals, then each faction in order picks
   the most valuable free block touching ground it holds, the nearest free block to its seat when boxed in), block owners only */
function rule(m, towns) {
  const B = T.blocksOf(m, cat), n = B.n, HOLDS = T.HOLDS || {};
  const order = towns.slice().sort((a, b) => ((b.power || 0) - (a.power || 0)) || (a.faction < b.faction ? -1 : 1));
  const owner = new Array(B.blocks.length).fill(null);
  for (const hk in HOLDS) { const hp = hk.split(','), hx = hp[0] | 0, hy = hp[1] | 0; if (hx < 0 || hy < 0 || hx >= n || hy >= n) continue; const hb = B.id[hy * n + hx]; if (hb >= 0 && !owner[hb]) owner[hb] = HOLDS[hk]; }
  for (const t of order) { if (t.x < 0 || t.y < 0 || t.x >= n || t.y >= n) continue; const bi = B.id[t.y * n + t.x]; if (bi >= 0 && !owner[bi]) owner[bi] = t.faction; }
  const touch = B.blocks.map(() => ({}));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (B.id[y * n + x] >= 0) continue; const near = {};
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const rx = x + dx, ry = y + dy; if (rx < 0 || ry < 0 || rx >= n || ry >= n) continue; const rb = B.id[ry * n + rx]; if (rb >= 0) near[rb] = 1; }
    const ks = Object.keys(near); for (const u of ks) for (const v of ks) if (u !== v) touch[u | 0][v | 0] = 1; }
  let left = owner.filter(o => !o).length, guard = 0;
  while (left > 0 && guard++ < 4000) { let moved = false;
    for (const t of order) { if (!left) break; const fid = t.faction; let pick = -1, best = -1;
      for (let bj = 0; bj < owner.length; bj++) { if (owner[bj]) continue; let adj = false; for (const nb in touch[bj]) if (owner[nb | 0] === fid) { adj = true; break; } if (!adj) continue;
        const w = B.blocks[bj].worth; if (w > best || (w === best && pick >= 0 && bj < pick)) { best = w; pick = bj; } }
      if (pick < 0) { let nd = Infinity; for (let bk = 0; bk < owner.length; bk++) { if (owner[bk]) continue; const d = Math.abs(B.blocks[bk].cx - t.x) + Math.abs(B.blocks[bk].cy - t.y); if (d < nd || (d === nd && pick >= 0 && bk < pick)) { nd = d; pick = bk; } } }
      if (pick >= 0) { owner[pick] = fid; left--; moved = true; } }
    if (!moved) break; }
  return { B, owner };
}
const FACS = ['Mob', 'Church', 'Network', 'Reds', 'Volunteers', 'Cartel', 'Anarchists', 'Custom', 'Remnants', 'Bikers', 'Union', 'Raiders'];
const same = (R, at) => R.B.blocks.every((b, i) => { const p = at(b.cells[0], b.cells[1]); return (p ? p.faction : null) === R.owner[i]; });
let cases = 0, bad = [], tRule = 0, tEngine = 0, planted = null;
for (let s = 1; s <= 4; s++) {
  const m = M.buildOvermap(s * 7919), n = m.n || M.OVER_N;
  let x = (s * 2654435761) >>> 0; const rnd = () => { x = (Math.imul(x ^ (x >>> 15), 2246822507) + 0x6d2b79f5) >>> 0; return (x >>> 8) / 16777216; };
  for (let k = 0; k < 2; k++) {
    const nt = 4 + Math.floor(rnd() * 9), towns = [];
    for (let i = 0; i < nt; i++) towns.push({ faction: FACS[i], x: Math.floor(rnd() * n), y: Math.floor(rnd() * n), power: Math.floor(rnd() * 4) * 10, tier: 'town' });
    let t0 = Date.now(); const R = rule(m, towns); tRule += Date.now() - t0;
    t0 = Date.now(); const E = T.turf(m, cat, towns); tEngine += Date.now() - t0;
    cases++; if (!same(R, E.at)) bad.push('valley ' + s + ' set ' + k);
    if (!planted) { const i = R.owner.findIndex(o => !!o), b = R.B.blocks[i], other = FACS.find(f => f !== R.owner[i]);
      planted = same(R, (xx, yy) => (xx === b.cells[0] && yy === b.cells[1]) ? { faction: other } : E.at(xx, yy)); }
  }
}
ok('T1 ' + cases + ' valleys and seat sets: every block the same owner as the plain rule\'s draft' + (bad.length ? ' (differs: ' + bad.join(', ') + ')' : ''), bad.length === 0 && cases === 8, bad.join('; '));
ok('T2 the engine\'s turf() ' + tEngine + ' ms against the plain rule\'s ' + tRule + ' ms (under a third)', tEngine * 3 < tRule, tEngine + ' / ' + tRule);
ok('P1 planted: one block\'s owner swapped reads red on T1\'s test', planted === false);
console.log('THE TURF DRAFT IS THE SAME: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
