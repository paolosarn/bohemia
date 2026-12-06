#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE READS THE BROWSER'S MEMORY FROM THE OPERATING SYSTEM, SO IT RUNS WITH THE BOX TO ITSELF.
   ============================================================================
   THE TAB FITS A CHEAP LAPTOP (PLUMBER 16, 12/5/26; VAMILY rule 512(c), Paolo 12/4: 'helps people like with cheap ass like laptop,
   laptops or whatever like still playing stuff'; ask row 868, EYES 5: 'THE TAB IS 2 GB, THE BUDGET COUNTS A QUARTER OF IT... A gate
   that refuses a build whose tab passes the line, on the laptop and on the phone'; records/BOHEMIA_PLUMBER_SIXTEEN_THE_TAB_AND_THE_FRAMES_12_5_26.md).
   THE COUNT IS THE OPERATING SYSTEM'S: tools/bohemia_iphone_count.js tabMem, this browser's page process and GPU process, each one's
   proportional share (PSS), read after every step of his path (two fights, five towns, two fights, five towns; the way in at 4x,
   nothing collected, the bench's valley); and Chromium's own memory dump (memDump) after the tenth town, so a line names who holds it.
     T1 THE LAPTOP'S TAB at its most after any step at most laptop_most_mb (gates/BOHEMIA_TAB_BUDGET.json, only down; main 6c83cf271
        2,087 MB; this build 1,537; the 400 MB target printed with its gap)
     T2 TOWNS LEAVE NOTHING ON THE LAPTOP: the tab after the tenth town at most the first town's plus towns_grow_mb (main +322;
        this build -67)
     T3 THE DECODED-PICTURE CACHE after ten towns (cc/image_memory) at most cc_after_towns_mb (main 371 after five towns; this build
        51): the town's own picture and its walkers' sheets are bitmaps closed when the town lets go
        (BOHEMIA_SETTLEMENT_SCREEN.html __THE_TOWN_IS_DRAWN_FROM_A_BITMAP__, engine/bohemia_rig_bodies.js walkSheet)
     T4 THE MAP'S PEOPLE AT THE SIZE THEY ARE DRAWN: on the laptop's 1x glass every people sheet the map unpacked is at most the
        size it is drawn (engine/bohemia_idles.js __A_SHEET_AT_THE_SIZE_IT_IS_DRAWN__, BOHEMIA_CITY_WORLD.html mapSheetK): sheets cut,
        and what they hold at most 0.25 of their files' size (0.46 squared, rounded up)
     T5 THE PHONE'S TAB (the demo upright, 390 x 844 at 3x) at its most at most phone_most_mb (main 2,223 at its most, EYES 5)
     T6 (PLUMBER 17, 12/6) THE LAPTOP'S TAB AT ITS MOST AT ANY MOMENT: read every 400 ms through the whole walk (inside the fights,
        the ways in and home), at most laptop_any_moment_mb (main e0146110b: 1,883 inside a fight while every after-a-step line read
        1,505 to 1,582)
     C1 NO CRASH, NO RELOAD, NO PAGE ERROR on either walk
     P1 PLANT the old ways (window.__MAP_SHEETS_FULL, __TOWN_PICTURE_AS_IMG, __WALKS_AS_IMG) on a laptop walk of two fights and five
        towns: T3's test and T4's test read red
   About 10 minutes. node gates/the_tab_fits_a_cheap_laptop_gate.js [--no-phone] [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const HP = require(path.join(ROOT, 'tools', 'bohemia_his_path.js'));
const IC = require(path.join(ROOT, 'tools', 'bohemia_iphone_count.js'));
const B = JSON.parse(fs.readFileSync(path.join(ROOT, 'gates', 'BOHEMIA_TAB_BUDGET.json'), 'utf8'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const argv = process.argv.slice(2);

/* one walk of his path; the tab after every step, the map's sheets and Chromium's dump after the last town */
async function walk(profile, plan, arm) {
  const tab = [], out = { tab, errs: null, at: null, dump: null, crashed: 0, loads: 0 };
  const steps = HP.planSteps(plan, 1), last = steps.length;
  let n = 0;
  /* PLUMBER 17 12/6 (T6): the tab read every 400 ms through the whole walk, the fights' insides and the ways in and home among it
     (every other line reads it AFTER a step: main's walk read 1,505 to 1,582 there while the tab stood at 1,883 inside a fight) */
  let run = true, B0 = null; out.any = 0; out.anyAt = null; let phase = 'the map';
  const sampler = (async () => { while (run) { if (B0) { try { const t = await IC.tabMem(B0); if (t && t.tab > out.any) { out.any = t.tab; out.anyAt = phase; } } catch (e) {} } await new Promise(r => setTimeout(r, 400)); } })();
  const rows = await HP.walk({ steps, profile, stripped: profile === 'laptop', throttle: 4, collect: false, label: profile, log: false, arm: arm || '',
    onOpen: async (d) => { B0 = d.browser; },
    onStep: async (kind, k, M, d) => { phase = 'after ' + kind + ' ' + k;
      n++; const t = await IC.tabMem(d.browser); tab.push({ kind, k, tab: t ? t.tab : null });
      if (n === last) {
        try { out.at = await d.fr.evaluate(() => ({ at: window.BohemiaIdles && BohemiaIdles.atSize ? BohemiaIdles.atSize() : null, K: window.MAP_SHEET_K ? { most: MAP_SHEET_K.most, dpr: MAP_SHEET_K.dpr } : null, dpr: devicePixelRatio })); } catch (e) { out.at = null; }
        try { out.dump = await IC.memDump(d.browser); } catch (e) { out.dump = null; }
      } } });
  run = false; try { await sampler; } catch (e) {}
  out.errs = rows.errs || []; out.crashed = rows.crash ? rows.crash() : 0; out.loads = rows.loads ? rows.loads() : 0; out.stepErrs = rows.filter(r => r && r.err).map(r => r.err);
  return out;
}
const most = (w) => w.tab.reduce((a, x) => Math.max(a, x.tab || 0), 0);
const after = (w, kind, k) => { const r = w.tab.find(x => x.kind === kind && x.k === k); return r ? r.tab : null; };
const cc = (w) => w.dump ? (w.dump['cc/image_memory'] || 0) : null;

(async () => {
  console.log('THE TAB FITS A CHEAP LAPTOP (rule 512(c), ask row 868): the tab as the operating system counts it, his path, the way in at 4x, nothing collected');
  const PLAN = 'ffTTTTTffTTTTT';
  const L = await walk('laptop', PLAN);
  console.log('  the laptop: ' + L.tab.map(x => x.kind[0] + x.k + ' ' + x.tab).join(', ') + ' MB; the decoded-picture cache after the last town ' + cc(L) + ' MB; the map\'s sheets ' + JSON.stringify(L.at));
  if (L.dump) console.log('  who holds it (Chromium\'s dump, MB): ' + ['partition_alloc/partitions/array_buffer', 'partition_alloc/partitions/buffer', 'malloc', 'v8/main', 'v8/workers', 'canvas', 'cc/image_memory', 'web_cache', 'blink_gc', 'discardable'].map(k => k.split('/').pop() + ' ' + Math.round(L.dump[k] || 0)).join(', '));
  const m = most(L);
  ok('T1 THE LAPTOP\'S TAB AT ITS MOST at most ' + B.laptop_most_mb + ' MB (main 2,087; the target ' + B.target_mb + ')', m > 0 && m <= B.laptop_most_mb, m + ' MB, ' + (m - B.target_mb) + ' over the target');
  ok('T6 THE LAPTOP\'S TAB AT ITS MOST AT ANY MOMENT, read every 400 ms, inside the fights too, at most ' + B.laptop_any_moment_mb + ' MB (main e0146110b 1,883 in a fight; the target ' + B.target_mb + ')', L.any > 0 && L.any <= B.laptop_any_moment_mb, L.any + ' MB (the step before: ' + L.anyAt + ')');
  const t1 = after(L, 'town', 1), t10 = after(L, 'town', 10);
  ok('T2 TOWNS LEAVE NOTHING: the tab after the tenth town at most the first town\'s + ' + B.towns_grow_mb + ' MB (main +322)', t1 != null && t10 != null && t10 - t1 <= B.towns_grow_mb, 'first ' + t1 + ', tenth ' + t10 + ' (' + (t10 - t1 >= 0 ? '+' : '') + (t10 - t1) + ')');
  ok('T3 THE DECODED-PICTURE CACHE after ten towns at most ' + B.cc_after_towns_mb + ' MB (main 371 after five)', cc(L) != null && cc(L) <= B.cc_after_towns_mb, cc(L) + ' MB');
  const A = L.at && L.at.at, kOk = !!(A && A.cut > 0 && A.fileMB > 0 && A.heldMB <= A.fileMB * 0.25);
  ok('T4 THE MAP\'S PEOPLE AT THE SIZE THEY ARE DRAWN (1x: held at most 0.25 of the files)', kOk, A ? A.cut + ' sheets cut, ' + A.whole + ' whole, ' + A.heldMB + ' of ' + A.fileMB + ' MB' : 'no reading');
  let cOk = !L.crashed && !L.loads && !L.errs.length && !L.stepErrs.length, cW = 'the laptop: crashed ' + L.crashed + ', reloads ' + L.loads + ', errors ' + (L.errs.concat(L.stepErrs).slice(0, 2).join(' | ') || 'none');
  if (!argv.includes('--no-phone')) {
    const P = await walk('phone_portrait', PLAN);
    console.log('  the phone: ' + P.tab.map(x => x.kind[0] + x.k + ' ' + x.tab).join(', ') + ' MB; the decoded-picture cache ' + cc(P) + ' MB');
    const pm = most(P);
    ok('T5 THE PHONE\'S TAB AT ITS MOST at most ' + B.phone_most_mb + ' MB (main 2,223)', pm > 0 && pm <= B.phone_most_mb, pm + ' MB');
    cOk = cOk && !P.crashed && !P.loads && !P.errs.length && !P.stepErrs.length; cW += '; the phone: crashed ' + P.crashed + ', reloads ' + P.loads + ', errors ' + (P.errs.concat(P.stepErrs).slice(0, 2).join(' | ') || 'none');
  }
  ok('C1 NO CRASH, NO RELOAD, NO PAGE ERROR', cOk, cW);
  if (!argv.includes('--no-plant')) {
    const X = await walk('laptop', 'ffTTTTT', 'window.__MAP_SHEETS_FULL = true; window.__TOWN_PICTURE_AS_IMG = true; window.__WALKS_AS_IMG = true;');
    const XA = X.at && X.at.at;
    console.log('  planted, the old ways: the decoded-picture cache after five towns ' + cc(X) + ' MB; the map\'s sheets ' + JSON.stringify(X.at));
    ok('P1 PLANT the old ways: T3 reads red (the cache past ' + B.cc_after_towns_mb + ' MB) and T4 reads red (no sheet cut)', cc(X) != null && cc(X) > B.cc_after_towns_mb && !(XA && XA.cut > 0 && XA.heldMB <= XA.fileMB * 0.25), 'cache ' + cc(X) + ' MB; sheets ' + (XA ? XA.cut + ' cut, ' + XA.heldMB + ' of ' + XA.fileMB + ' MB' : 'no reading'));
  }
  console.log('THE TAB FITS A CHEAP LAPTOP: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
