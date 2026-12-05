#!/usr/bin/env node
/* THE CAMP BENCH (BESTIARY 9 12/5, VAMILY rule 515(b): 'our camp retinue people... they don't move... that's how Battle Brothers does
   caravans... you kind of want to protect your caravan'). On the live fight's rules (tools/bohemia_fight_headless.js), for every band
   faction the fight deals: a company of 8 men (level 3) with 3 of his camp (cook, scout, surgeon) against the faction's band (count 9,
   day 20), both sides on AUTO, N seeded fights. Prints per band: its reason (ai.json camp_pull.by_faction of its men), the share of
   their blows that land on his camp, his camp dead a fight, and won. --stand: his camp stands still like Battle Brothers' wagons
   (rule 515(b), COMBAT TEN's half: here every staff turn is ended where he stands); --pull X: every pull set to X (the gate's control);
   --factions a,b; --n N; --json out.json. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const STAND = process.argv.includes('--stand'), N = +arg('--n', 30), PULL = arg('--pull', null);
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js')); require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const ctx = engine(), F = ctx.FIGHT, DB = ctx.DB;
Object.keys(store).forEach(k => delete store[k]); ['cook', 'scout', 'surgeon'].forEach(id => CAMP.hire(id)); const staff = CAMP.staff();
const men = (n, lv) => { const o = []; for (let i = 0; i < n; i++) o.push({ background: 'daytaler', level: lv }); return o; };
ctx.setSeed(1); F.setup({ kind: 'ruin', deploy: false, formation: null, flat: true, party: [{ kind: 'watch_neighbor', count: 1 }] });
const T = DB.ours.enemy_tiers.value, P = (DB.ai.camp_pull || {}).value || {};
const facs = (arg('--factions', '') || Object.keys(T.mix).join(',')).split(',').filter(Boolean);
const rowFac = k => { const r = DB.enemies.rows.filter(e => e.id === k)[0]; return r ? r.faction : null; };
if (PULL !== null) F.setPull(+PULL);
const out = {};
for (const f of facs) {
  let on = 0, all = 0, dead = 0, won = 0, n = 0; const why = {};
  for (let i = 0; i < N; i++) {
    ctx.setSeed(7000 + i);
    F.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, raid: false, party: { count: 9, faction: f, days: 20 } });
    F.S.units.filter(u => u.side === 'them').forEach(u => { const rf = rowFac(u.kind), r = (P.by_faction || {})[rf] || '?'; why[r] = (why[r] || 0) + 1; });
    let g = 0; while (!F.S.over && g < 30000) { const u = F.current(); if (!u) break; if (STAND && u.staff) F.endTurn(u); else F.aiStep(u); g++; }
    const by = {}; F.S.units.forEach(u => { by[u.id] = u; });
    F.S.log.forEach(e => { if (e.t === 'attack' && by[e.id] && by[e.id].side === 'them' && by[e.to] && by[e.to].side === 'you') { all++; if (by[e.to].staff) on++; } });
    dead += F.S.units.filter(u => u.staff && u.dead).length; if (F.S.result === 'won') won++; n++;
  }
  out[f] = { reasons: why, share: all ? +(on / all).toFixed(3) : 0, campDead: +(dead / n).toFixed(2), won: Math.round(100 * won / n) };
  console.log(f.padEnd(11), ('reasons ' + Object.keys(why).join('/')).padEnd(22), 'blows on the camp', (100 * out[f].share).toFixed(1).padStart(5) + '%', ' camp dead', out[f].campDead.toFixed(2), ' won', out[f].won);
}
if (arg('--json', null)) fs.writeFileSync(arg('--json'), JSON.stringify({ stand: STAND, n: N, pull: PULL, out }, null, 1));
