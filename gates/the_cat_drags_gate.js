#!/usr/bin/env node
/* THE CAT DRAGS (BESTIARY 5, 11/30/26; VAMILY rule 499(i): every Battle Brothers beast's trick real, seen and met; the audit's gap 3,
   records/BOHEMIA_BESTIARY_FIVE_THE_HEALER_IS_MET_11_30_26.md). Battle Brothers' serpent: 'Drag pulls the target closer to the serpent,
   ends Shieldwall, Spearwall and Riposte' (6 AP, 20 fatigue, bb_all/0661_Drag (20 fatigue).txt). Ours pinned and never dragged. Now the
   big cat (the stalker and the ambusher brains: the mountain lion, the jaguar, the sabre-tooth) hauls the man it holds down into the tile
   it leaves, backing a tile further from his friends, only when that takes him further from them. Headless on the live rules:
   D1 THE DATA: the stalker and the ambusher brains carry drags; numbers.drag is the page's 6 AP and 20 fatigue
   D2 THE DRAG: a man held down by a lion, his friends behind him: the lion's turn hauls him onto its tile, further from them, it backs a
      tile away, 6 AP gone, his wall is down; the event says so
   D3 NEVER TOWARD HIS FRIENDS: the same man with his friends on the lion's side is not dragged
   P1 PLANTED: the stalker brain without drags never drags (D2 can go red)
   About 5 s. Run: node gates/the_cat_drags_gate.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const N = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/bohemia_enemies.json'), 'utf8'));
ok('D1 THE DATA: the stalker and the ambusher drag; numbers.drag ' + JSON.stringify(N.numbers.drag && N.numbers.drag.value),
  N.brains.stalker.value.drags === true && N.brains.ambusher.value.drags === true && N.numbers.drag.value.ap === 6 && N.numbers.drag.value.fatigue === 20 && /0661_Drag/.test(N.numbers.drag.source));

const crew = n => { const c = []; for (let i = 0; i < n; i++) c.push({ background: 'farmhand', level: 1 }); return c; };
function scene(friendsSide, ne) {
  const ctx = engine(); if (ne) ctx.DB.newEnemies = ne;
  const F = ctx.FIGHT; ctx.setSeed(5);
  F.setup({ kind: 'ruin', deploy: false, formation: null, flat: true, company: crew(3), party: { count: 1, days: 20, difficulty: 1, faction: 'lions' } });
  const S = F.S, lion = S.units.filter(u => u.side === 'them' && u.kind === 'mountain_lion')[0], mine = S.units.filter(u => u.side === 'you');
  if (!lion || mine.length < 3) return null;
  S.units.forEach(u => { if (u !== lion && mine.indexOf(u) < 0) u.fled = true; });
  const y = Math.floor(S.h / 2), x0 = Math.floor(S.w / 2);
  const man = mine[0]; man.x = x0; man.y = y;
  lion.x = x0 + 1; lion.y = y; lion.lurking = false;
  const fx = friendsSide === 'behind' ? x0 - 3 : x0 + 4;
  mine[1].x = fx; mine[1].y = y; mine[2].x = fx; mine[2].y = y + 1;
  man.netted = { fails: 0, by: lion.id }; man.walled = true;
  S.events = []; S.log = S.log || []; S.order = [lion.id]; S.idx = 0; lion.begun = true; lion.ap = lion.apTurn; lion.fat = 0; lion.dragged = false; lion.upRound = null;
  const from = { x: lion.x, y: lion.y }, ap0 = lion.ap;
  try { F.aiStep(lion); } catch (e) { return { err: String(e && e.message || e) }; }
  const ev = S.events.concat(S.log || []).filter(e => e.t === 'skill' && e.skill === 'drags');
  const dFriends = u => Math.min(Math.max(Math.abs(mine[1].x - u.x), Math.abs(mine[1].y - u.y)), Math.max(Math.abs(mine[2].x - u.x), Math.abs(mine[2].y - u.y)));
  return { dragged: ev.length > 0, manAt: { x: man.x, y: man.y }, from, lionAt: { x: lion.x, y: lion.y }, apSpent: ap0 - lion.ap, walled: man.walled, near: dFriends(man), was: Math.abs(fx - x0) };
}
const d = scene('behind');
ok('D2 THE DRAG: the held man hauled onto the lion\'s tile, further from his friends (' + (d ? (d.err || JSON.stringify({ manAt: d.manAt, lionFrom: d.from, lionAt: d.lionAt, ap: d.apSpent, near: d.near + ' from ' + d.was })) : 'no scene') + ')',
  !!d && !d.err && d.dragged && d.manAt.x === d.from.x && d.manAt.y === d.from.y && (d.lionAt.x !== d.from.x || d.lionAt.y !== d.from.y) && d.apSpent >= 6 && d.walled === false && d.near > d.was);
const t = scene('beyond');
ok('D3 NEVER TOWARD HIS FRIENDS: with his friends past the lion it does not drag him (' + (t ? (t.err || (t.dragged ? 'DRAGGED' : 'held where he is')) : 'no scene') + ')', !!t && !t.err && !t.dragged);
{ const planted = JSON.parse(JSON.stringify(N)); delete planted.brains.stalker.value.drags;
  const p = scene('behind', planted);
  ok('P1 PLANTED: the stalker without drags never drags (' + (p ? (p.err || (p.dragged ? 'DRAGGED' : 'no drag')) : 'no scene') + ')', !!p && !p.err && !p.dragged); }
console.log('\nTHE CAT DRAGS: ' + pass + ' ok, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
