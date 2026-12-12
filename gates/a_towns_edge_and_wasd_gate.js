#!/usr/bin/env node
/* ============================================================================
   A TOWN'S EDGE AND WASD GATE (WORLD 28, 12/6/26; VAMILY rule 534 (a)(b), 515(c), 556).
   Record: records/BOHEMIA_WORLD_TWENTY_EIGHT_A_TOWNS_EDGE_AND_WASD_12_6_26.md. Module: slices/bohemia_town_edge.js.

   PAOLO 12/6: 'you're not quite sure where the territory of the clickable stuff starts... could I press WASD to move my team around'.

   ON HIS COMPUTER (the demo, a mouse and a keyboard):
     E1 the mouse over a town's name lights that town (its door, its name; its ground's outline deleted 12/12, rule 622(c)) and the cursor is a hand; the
        mouse over bare ground lights nothing and the cursor is the arrow; what lights is what a click would open (the finger's answer)
     E2 his crew on or beside a town's ground lights that town
     K1 D held walks his crew (blocks crossed, the clock on), the camera with him; let go, he stops within a block
     K2 the arrows move the camera and never his crew
     K3 walking into a town with the keys enters it
     K4 the settings card lists the keys on a computer (W A S D walk, the arrows look, the fight's keys); a phone shows no list
     K5 nothing threw
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const { open, offTheTown } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const done = () => { console.log('\nA TOWNS EDGE AND WASD GATE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  const d = await open({ profile: 'computer', fog: false });
  const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  await sleep(5000);
  await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  await fr.evaluate(offTheTown).catch(() => null);
  await sleep(800);
  const cvBox = async () => { const fb = await (await fr.frameElement()).boundingBox(); const r = await fr.evaluate(() => { const b = document.getElementById('cv').getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height, k: b.width / CVW }; }); return { x: fb.x + r.x, y: fb.y + r.y, k: r.k }; };
  /* E1: stand him three blocks from a town, the mouse on its name, then on the bare ground */
  const t = await fr.evaluate(() => {
    const bs = ctBases(); let best = null;
    for (const n in bs) { const b = bs[n]; for (const [a, c] of [[4, 0], [0, 4], [-4, 0], [0, -4], [4, 4]]) { const x = (b.x | 0) + a, y = (b.y | 0) + c; if (cityWalkable(x, y) && !townAtDoor(x, y)) { best = { n, x, y, tx: b.x | 0, ty: b.y | 0 }; break; } } if (best) break; }
    if (!best) return null; try { travelStop(); } catch (e) {} city.x = best.x; city.y = best.y; setZoomAt(2); panX = 0; panY = 0; try { camHold(); } catch (e) {} render(); return best; });
  if (!t) { ok('a town with a block beside it', false); await d.close(); return done(); }
  await sleep(900);
  const plate = await fr.evaluate((n) => { render(); const h = MAP_TOWN_HIT.filter(q => q.name === n && q.plate)[0]; return h ? { x: h.plate.x + h.plate.w / 2, y: h.plate.y + h.plate.h / 2 } : null; }, t.n);
  let cb = await cvBox();
  if (plate) { await pg.mouse.move(cb.x + plate.x * cb.k, cb.y + plate.y * cb.k); await sleep(200); await pg.mouse.move(cb.x + plate.x * cb.k + 1, cb.y + plate.y * cb.k); await sleep(400); }
  const e1 = await fr.evaluate(() => { render(); return { st: BohemiaTownEdge.status(), cursor: document.getElementById('cv').style.cursor, which: (BohemiaMapFinger.which && window.__MAP_TAP) || null }; });
  /* the bare ground: a block of open road with nothing a click would open */
  const bare = await fr.evaluate(() => { const ox = __MAP_OXY.ox, oy = __MAP_OXY.oy;
    for (let r = 1; r < 6; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const x = city.x + a, y = city.y + b; if (!cityWalkable(x, y) || townAtDoor(x, y)) continue;
      const q = iso(x, y, ox, oy), sx = q.sx, sy = q.sy + TH / 2; if (sx < 40 || sy < 80 || sx > CVW - 40 || sy > CVH - 160) continue; if (BohemiaMapFinger.which(sx, sy)) continue; return { sx, sy }; }
    return null; });
  if (bare) { await pg.mouse.move(cb.x + bare.sx * cb.k, cb.y + bare.sy * cb.k); await sleep(200); await pg.mouse.move(cb.x + bare.sx * cb.k + 1, cb.y + bare.sy * cb.k); await sleep(400); }
  const e1b = await fr.evaluate(() => ({ st: BohemiaTownEdge.status(), cursor: document.getElementById('cv').style.cursor }));
  const lit = (e1.st.drew || []).filter(q => q.why === 'mouse');
  ok('E1 the mouse on ' + t.n + '\'s name lights its name and its door (no outline of its ground since 12/12, rule 622(c)), the cursor a hand; on the bare ground nothing lights and the cursor is the arrow',
     !!plate && e1.st.hover === t.n && lit.length === 1 && lit[0].name === t.n && !!lit[0].door && e1.cursor === 'pointer' && !!bare && !e1b.st.hover && e1b.cursor === '',
     JSON.stringify({ hover: e1.st.hover, lit: lit.map(q => q.name + (q.door ? ' door ' + q.door : '')), cursor: e1.cursor, bare: !!bare, after: e1b.st.hover, cursor2: e1b.cursor }));
  /* E2: his crew beside the town */
  const e2 = await fr.evaluate((t) => { const f = townFoot({ name: t.n, x: t.tx, y: t.ty }); let at = null;
    for (let y = f.y0 - 1; y <= f.y0 + f.n && !at; y++) for (let x = f.x0 - 1; x <= f.x0 + f.n && !at; x++) if (cityWalkable(x, y) && townFootDist(f, x, y) === 1) at = [x, y];
    if (!at) return null; city.x = at[0]; city.y = at[1]; render(); const st = BohemiaTownEdge.status(); return { at, party: st.party, drew: (st.drew || []).map(q => q.name + ':' + q.why) }; }, t);
  ok('E2 his crew beside ' + t.n + '\'s ground lights it', !!e2 && e2.party === t.n && e2.drew.indexOf(t.n + ':party') >= 0, JSON.stringify(e2));
  /* K1: D held walks, let go stops */
  await pg.mouse.move(cb.x + 20, cb.y + 20);
  const k0 = await fr.evaluate(() => { const bs = ctBases(); let best = null;
    for (let y = 2; y < om.n - 2 && !best; y++) for (let x = 2; x < om.n - 2 && !best; x++) { let run = true; for (let k = 0; k <= 6 && run; k++) { const a = x + k, b = y - k; if (!cityWalkable(a, b) || townAtDoor(a, b)) run = false; } if (run) best = [x, y]; }
    if (!best) return null; try { travelStop(); } catch (e) {} city.x = best[0]; city.y = best[1]; TRAVEL_SPEED = TRAVEL_SPEED || TRAVEL_DEFAULT; render(); return { at: best, min: (DAY.day | 0) * 1440 + (DAY.min | 0) }; });
  await pg.keyboard.down('d'); await sleep(2600);
  const k1a = await fr.evaluate(() => ({ at: [city.x, city.y], st: BohemiaTownEdge.status().walk, travel: !!TRAVEL, min: (DAY.day | 0) * 1440 + (DAY.min | 0) }));
  await pg.keyboard.up('d'); await sleep(2200);
  const k1b = await fr.evaluate(() => ({ at: [city.x, city.y], travel: !!TRAVEL, st: BohemiaTownEdge.status().walk }));
  const moved = k0 ? Math.max(Math.abs(k1a.at[0] - k0.at[0]), Math.abs(k1a.at[1] - k0.at[1])) : 0, after = Math.max(Math.abs(k1b.at[0] - k1a.at[0]), Math.abs(k1b.at[1] - k1a.at[1]));
  ok('K1 D held walks his crew right on the glass (' + moved + ' blocks, the clock ' + (k0 ? k1a.min - k0.min : 0) + ' min on); let go, he stops within a block (' + after + ' more)',
     !!k0 && moved >= 1 && k1a.at[0] > k0.at[0] - 1 && k1a.at[1] < k0.at[1] + 1 && k1a.min > k0.min && after <= 1 && !k1b.travel, JSON.stringify({ k0, k1a, k1b }));
  /* K2: the arrows move the camera, never the crew */
  const p0 = await fr.evaluate(() => ({ pan: [panX, panY], at: [city.x, city.y] }));
  await pg.keyboard.down('ArrowLeft'); await sleep(600); await pg.keyboard.up('ArrowLeft'); await sleep(300);
  const p1 = await fr.evaluate(() => ({ pan: [panX, panY], at: [city.x, city.y], travel: !!TRAVEL }));
  ok('K2 the arrows move the camera, never his crew', (p1.pan[0] !== p0.pan[0] || p1.pan[1] !== p0.pan[1]) && p1.at[0] === p0.at[0] && p1.at[1] === p0.at[1] && !p1.travel, JSON.stringify({ p0, p1 }));
  /* K3: a key walk into a town's own block enters it */
  const k3s = await fr.evaluate((t) => { const f = townFoot({ name: t.n, x: t.tx, y: t.ty }), dirs = { w: [-1, -1], s: [1, 1], a: [-1, 1], d: [1, -1] };
    for (const key in dirs) { const v = dirs[key]; for (let k = 1; k <= 3; k++) { const x = t.tx - v[0] * (Math.floor(f.n / 2) + k), y = t.ty - v[1] * (Math.floor(f.n / 2) + k); if (!cityWalkable(x, y) || townFootDist(f, x, y) < 1) continue;
      try { travelStop(); } catch (e) {} city.x = x; city.y = y; render(); return { key, at: [x, y] }; } } return null; }, t);
  if (k3s) { await pg.keyboard.down(k3s.key); await sleep(4000); await pg.keyboard.up(k3s.key); await sleep(1500); }
  const k3 = await fr.evaluate(() => ({ open: !!(LOOP.frame && LOOP.frame.style.display === 'block'), name: LOOP.open && LOOP.open.name, entered: BohemiaTownEdge.status().walk.entered }));
  ok('K3 walking into ' + t.n + ' with the keys enters it', !!k3s && (k3.entered === t.n) && (k3.open || k3.name === t.n), JSON.stringify({ k3s, k3 }));
  await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  /* K4: the keys list in the settings card on a computer */
  const k4 = await pg.evaluate(async () => { try { BohemiaSettings.open(); } catch (e) {} await new Promise(r => setTimeout(r, 900));
    const h = document.getElementById('setkeys'), rows = h ? Array.from(h.querySelectorAll('.skr')).map(r => r.textContent) : [];
    try { document.getElementById('setclose').click(); } catch (e) {} return { shown: !!h && h.offsetHeight > 0, rows }; });
  ok('K4 the settings card lists the keys on a computer (' + k4.rows.length + ' rows)', k4.shown && k4.rows.some(r => /^W A S D.*walk/.test(r)) && k4.rows.some(r => /^ARROWS/.test(r)) && k4.rows.some(r => /^R.*round/.test(r)), k4.rows.slice(0, 4).join(' | '));
  ok('K5 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  await d.close();
  /* K4b: a phone shows no keys list */
  const p = await open({ profile: 'phone_portrait', fog: false });
  await sleep(3000);
  const k4b = await p.page.evaluate(async () => { try { BohemiaSettings.open(); } catch (e) {} await new Promise(r => setTimeout(r, 700)); const h = document.getElementById('setkeys'); try { document.getElementById('setclose').click(); } catch (e) {} return { has: !!h }; });
  ok('K4b a phone shows no keys list', !k4b.has, JSON.stringify(k4b));
  await p.close();
  done();
})().catch(e => { ok('the gate ran', false, e.message); done(); });
