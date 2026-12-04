#!/usr/bin/env node
/* ============================================================================
   THE FOLLOWERS ROLL IN (CAMP FIVE, 12/4/26; CAMP FOUR's NEXT (4) 'the followers' carts rolled in during the set-up'; STAFF 2's note
   11/22, rule 471: 'the set-up does not yet roll them in').
   MEASURED before: in the camp's set-up every follower walked out of the carrier with his cart beside him. Now each pushes his cart in
   off the road the carrier came in on (from the left), one after another until the fire is lit, his cart's wheels the way he goes
   (slices/bohemia_camp_look.js items: the pitch's follower walk, campCart's face).
   On the demo upright (a new valley, PTBTDN), the cook and the blacksmith hired, HEAL off a town by day:
     F1 each follower's cart is first drawn in the set-up left of where it ends, by more than half the picture's width of a tent row
     F2 while it rolls it faces east, the way he goes, and its place moves toward his spot (three readings or more, each further right)
     F3 the set-up done, each stands at his spot facing his work (not east), the line one after another (the cook first, the smith after)
     F4 nothing threw
   node gates/the_followers_roll_in_gate.js
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x != null ? '  [' + String(x).slice(0, 400) + ']' : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(150); } return null; }

(async () => {
  console.log('THE FOLLOWERS ROLL IN');
  const d = await D.open({ profile: 'phone_portrait', pages: true, throttle: 1, gpu: true, door: 180000, engage: true, fog: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'PTBTDN'); } catch (e) {}" });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await waitFor(() => fr.evaluate(() => typeof MODE !== 'undefined' && !!window.BohemiaMapCamp), 90000); await sleep(3000);
    await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} }); await sleep(1500);
    await fr.evaluate(D.offTheTown); await sleep(500);
    await fr.evaluate(() => { BohemiaCamp.hire('cook'); BohemiaCamp.hire('blacksmith'); HUNT = null; T.min = 12 * 60; try { render(); } catch (e) {} }); await sleep(600);
    await fr.evaluate(() => BohemiaMapCamp.make());
    const rec = { cook: [], blacksmith: [] }; let done = false;
    for (let i = 0; i < 400 && !done; i++) {
      const c = await fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, C = w && w.BohemiaCampLook; if (!C) return null;
        const st = C.state(); return { on: !!(st.pitch && st.pitch.on), was: !!st.pitch, carts: JSON.parse(JSON.stringify(w.__CAMP_CARTS || {})) }; }).catch(() => null);
      if (c) { for (const k in rec) { const q = c.carts[k]; if (q && (!rec[k].length || rec[k][rec[k].length - 1].at !== q.at)) rec[k].push({ x: q.x, face: q.face, pitch: q.pitch, at: q.at }); }
        if (c.was && !c.on && rec.cook.some(q => !q.pitch) && rec.blacksmith.some(q => !q.pitch)) done = true; }
      await sleep(40);
    }
    const sum = {};
    for (const k in rec) { const L = rec[k], P = L.filter(q => q.pitch), end = L.filter(q => !q.pitch).pop() || null, moving = P.filter(q => end && q.x < end.x - 4);
      let rising = 0; for (let i = 1; i < moving.length; i++) if (moving[i].x > moving[i - 1].x) rising++;
      sum[k] = { first: P[0] ? P[0].x : null, end: end && end.x, endFace: end && end.face, moving: moving.length, rising, faces: [...new Set(moving.map(q => q.face))], firstMoveAt: (P.find(q => P[0] && q.x > P[0].x + 4) || {}).at || null };   /* the first reading where it has left where it waited */ }
    ok('F1 each cart first drawn in the set-up left of where it ends: ' + JSON.stringify(Object.keys(sum).map(k => [k, sum[k].first, sum[k].end])),
       Object.keys(sum).every(k => sum[k].first != null && sum[k].end != null && sum[k].first < sum[k].end - 300));
    ok('F2 while it rolls it faces east and moves toward his spot: ' + JSON.stringify(Object.keys(sum).map(k => [k, sum[k].faces, sum[k].moving, sum[k].rising])),
       Object.keys(sum).every(k => sum[k].moving >= 3 && sum[k].rising >= 2 && sum[k].faces.length === 1 && sum[k].faces[0] === 'E'));
    ok('F3 the set-up done, each at his spot facing his work, one after another (the cook first): ' + JSON.stringify(Object.keys(sum).map(k => [k, sum[k].endFace, sum[k].firstMoveAt]).map(x => x.map(v => typeof v === 'number' ? Math.round(v) : v))),
       Object.keys(sum).every(k => sum[k].endFace && sum[k].endFace !== 'E') && sum.cook.firstMoveAt != null && sum.blacksmith.firstMoveAt != null && sum.cook.firstMoveAt < sum.blacksmith.firstMoveAt);
    ok('F4 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } catch (e) { ok('the demo ran', false, String(e.stack || e.message).slice(0, 300)); }
  finally { await d.close(); }
  console.log('\nTHE FOLLOWERS ROLL IN: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
