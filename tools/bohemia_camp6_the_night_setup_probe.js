#!/usr/bin/env node
/* THE CAMP'S CARTS IN A NIGHT SET-UP (CAMP SIX 12/5, CAMP FIVE's NEXT (3): 'the camp's carts in a NIGHT set-up (the same roll, under
   the dusk: checked by eye only)'). The demo upright, the cook and the blacksmith hired, HEAL off a town at 22:00: three pictures of the
   set-up while the carts roll in (early, middle, done) and each cart's readings (x, face, pitch) through it, so the eye check has the
   numbers beside it. Pictures: the proof shot's scratch folder (tools/bohemia_proof_shot.js; --shoot writes slices/vote/CAMP6_NIGHT_SETUP_12_5_a.png, _b, _c).
   node tools/bohemia_camp6_the_night_setup_probe.js [--hour 22] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const HOUR = +(process.argv[process.argv.indexOf('--hour') + 1] || 22) || 22;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(150); } return null; }
(async () => {
  const d = await D.open({ profile: 'phone_portrait', pages: true, throttle: 1, gpu: true, door: 180000, engage: true, fog: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'PTBTDN'); } catch (e) {}" });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const out = { hour: HOUR, shots: [], carts: { cook: [], blacksmith: [] }, errs };
  try {
    await waitFor(() => fr.evaluate(() => typeof MODE !== 'undefined' && !!window.BohemiaMapCamp), 90000); await sleep(3000);
    await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} }); await sleep(1500);
    await fr.evaluate(D.offTheTown); await sleep(500);
    await fr.evaluate(h => { BohemiaCamp.hire('cook'); BohemiaCamp.hire('blacksmith'); HUNT = null; T.min = h * 60; try { render(); } catch (e) {} }, HOUR); await sleep(600);
    await fr.evaluate(() => BohemiaMapCamp.make());
    let t0 = null, shot = 0, done = false;
    for (let i = 0; i < 500 && !done; i++) {
      const c = await fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, C = w && w.BohemiaCampLook; if (!C) return null;
        const st = C.state(); return { on: !!(st.pitch && st.pitch.on), was: !!st.pitch, night: !!(w.__CAMP_INFO_NIGHT || (st.info && st.info.night)), carts: JSON.parse(JSON.stringify(w.__CAMP_CARTS || {})) }; }).catch(() => null);
      if (c) {
        for (const k in out.carts) { const q = c.carts[k], L = out.carts[k]; if (q && (!L.length || L[L.length - 1].at !== q.at)) L.push({ x: Math.round(q.x), face: q.face, pitch: q.pitch, at: q.at }); }
        const moving = Object.keys(out.carts).some(k => out.carts[k].filter(q => q.pitch).length >= 2);
        if (c.on && moving && t0 == null) t0 = Date.now();
        const want = shot === 0 ? (t0 != null) : shot === 1 ? (t0 != null && Date.now() - t0 > 1100) : (c.was && !c.on);
        if (want && shot < 3) { const f = require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js')).proofShot(path.join(ROOT, 'slices/vote/CAMP6_NIGHT_SETUP_12_5_' + 'abc'[shot] + '.png')); await p.screenshot({ path: f }); out.shots.push({ f: f, pitch: c.on, night: c.night }); shot++; if (shot === 3) done = true; }
      }
      await sleep(40);
    }
  } catch (e) { out.err = String(e.stack || e.message).slice(0, 300); }
  finally { await d.close(); }
  for (const k in out.carts) out.carts[k] = { n: out.carts[k].length, first: out.carts[k][0] || null, faces: [...new Set(out.carts[k].filter(q => q.pitch).map(q => q.face))], last: out.carts[k][out.carts[k].length - 1] || null };
  console.log(JSON.stringify(out, null, 1));
})();
