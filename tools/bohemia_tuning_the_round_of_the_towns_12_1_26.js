#!/usr/bin/env node
/* TUNING 3, 12/1/26 -- THE ROUND OF THE TOWNS, MEASURED (VAMILY rule 504(b), RESEARCH ONLY: this tool changes no game file).
   Paolo 12/1: 'it takes a couple of days to get from settlement to settlement in Battle Brothers, but in our game it takes like 6
   hours... the pacing of even the resources doesn't feel the same... I don't know if we have to make the map larger and add more
   wasteland and desert. Don't do anything in regards to that. Maybe just do some research.'

   Opens the committed demo on the phone profile, leaves the first town the way a player does, and on the map's own path finder
   (cityRoute) and its own clock (cityStepMins, the same cost a block pays when he walks it) costs:
     1. every route between the valley's 14 places (the faction seats, CT_BASES), in blocks and game minutes;
     2. every route between those 14 and the region's places out in the desert (BOH_REGION.places), and among the region's bases;
     3. whether the clock moves while he stands still on the map (Battle Brothers' does; the code comment says ours does not);
     4. the travel clock's own numbers (engine/bohemia_travel_speeds.json) for real seconds.
   Then, in node: each place's nearest neighbour, the shortest round through all 14 (exact, Held-Karp), the round through the
   region's bases (nearest neighbour + 2-opt), and what each costs in game days, real seconds, food and pay.
   Writes records/target/tuning_round_of_the_towns_12_1/probe.json. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = path.join(ROOT, 'records/target/tuning_round_of_the_towns_12_1');
fs.mkdirSync(OUT, { recursive: true });
const R = { at: new Date().toISOString(), tool: 'tools/bohemia_tuning_the_round_of_the_towns_12_1_26.js' };

(async () => {
  const d = await open({ profile: 'phone_portrait', door: 120000, engage: true });
  const p = d.page, fr = d.fr;
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const until = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn().catch(() => false)) return true; await p.waitForTimeout(100); } return false; };
  const tapIn = async (sel) => { const h = await p.$(sel); if (!h) return false; const b = await h.boundingBox(); if (!b) return false; await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); return true; };
  try {
    if (await until(() => fr.evaluate(() => !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened)), 20000)) {
      await until(() => p.evaluate(() => { const e = document.getElementById('bohphone'); return !!e && e.classList.contains('on') && e.dataset.screen === 'town'; }), 8000);
      await p.waitForTimeout(800); await tapIn('#bohphone .bpctx .lv');
      await until(() => fr.evaluate(() => !LOOP.open), 8000); await p.waitForTimeout(600);
    }
    await until(() => p.evaluate(() => { const e = document.getElementById('bohphone'); return !!e && e.classList.contains('on') && e.dataset.screen === 'map'; }), 30000);
    /* the region's real land lands after the first painting: wait for it */
    await until(() => fr.evaluate(() => !!(window.BOH_REGION && BOH_REGION.real && BOH_REGION.places && BOH_REGION.places.length)), 30000);
    await p.waitForTimeout(1500);

    /* 3. the clock standing still: no journey, six real seconds */
    R.stillClock = await fr.evaluate(async () => {
      try { travelStop(); } catch (e) {}
      const read = () => { try { const o = {}; for (const k in DAY) if (typeof DAY[k] === 'number') o[k] = DAY[k]; return o; } catch (e) { return null; } };
      const hud = () => { try { const e = document.querySelector('#clock, #dayclock, .clock'); return e ? e.textContent.trim() : null; } catch (e) { return null; } };
      const a = read(), ha = hud(); await new Promise(r => setTimeout(r, 6000)); const b = read(), hb = hud();
      return { before: a, after: b, hudBefore: ha, hudAfter: hb, speed: TRAVEL_SPEED };
    });

    /* 1 and 2. the routes */
    const t0 = Date.now();
    R.routes = await fr.evaluate(() => {
      const bs = ctBases() || {}, V = [];
      for (const n in bs) V.push({ name: n, x: bs[n].x | 0, y: bs[n].y | 0, where: 'valley' });
      const G = (window.BOH_REGION && BOH_REGION.places || []).map(q => ({ name: q.name, x: q.x | 0, y: q.y | 0, tier: q.tier, role: q.role, km: q.km, road: q.road, where: 'region' }));
      const snap = (x, y) => { if (cityWalkable(x, y)) return [x, y]; for (let r = 1; r <= 3; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.max(Math.abs(a), Math.abs(b)) === r && cityWalkable(x + a, y + b)) return [x + a, y + b]; return null; };
      const cost = (A, B) => { const p0 = snap(A.x, A.y), p1 = snap(B.x, B.y); if (!p0 || !p1) return null; const r = cityRoute(p0[0], p0[1], p1[0], p1[1]); if (!r) return null;
        let m = 0, road = 0; for (let i = 1; i < r.length; i++) { const c = cityStepMins(r[i][0], r[i][1]); m += c; if (c < 6) road++; } return { blocks: r.length - 1, mins: Math.round(m), roadBlocks: road }; };
      const vv = [], vr = [], rr = [];
      for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) vv.push([i, j, cost(V[i], V[j])]);
      const bases = G.map((g, k) => k).filter(k => G[k].role === 'base');
      for (let i = 0; i < V.length; i++) for (const k of bases) vr.push([i, k, cost(V[i], G[k])]);
      for (let a = 0; a < bases.length; a++) for (let b = a + 1; b < bases.length; b++) rr.push([bases[a], bases[b], cost(G[bases[a]], G[bases[b]])]);
      return { valley: V, region: G, vv, vr, rr, cityN: om.n };
    });
    R.routesMs = Date.now() - t0;
    R.clock = await fr.evaluate(() => ({ steps: TRAVEL_CLOCK.steps, regular: TRAVEL_CLOCK.regular, pick: TRAVEL_CLOCK.pick, from: TRAVEL_CLOCK.from, beatMs: typeof BEAT === 'number' ? BEAT : 500,
      minPerCell: MIN_PER_CELL, FN: typeof FN === 'number' ? FN : null, paved: PAVED_SPEED.factor }));
  } catch (e) { R.err = String(e && e.stack || e).slice(0, 600); }
  finally { R.errs = errs; fs.writeFileSync(path.join(OUT, 'probe.json'), JSON.stringify(R, null, 1)); await d.close(); }
  console.log('probe written', R.err ? 'WITH ERROR ' + R.err : 'ok', 'routes ' + (R.routes ? R.routes.vv.length + '/' + R.routes.vr.length + '/' + R.routes.rr.length : 0) + ' in ' + R.routesMs + ' ms');
})();
