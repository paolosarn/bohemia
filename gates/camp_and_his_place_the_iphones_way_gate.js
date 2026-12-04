#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE READS THE BROWSER'S MEMORY THROUGH EVERY STEP, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py).
   ============================================================================
   CAMP AND HIS PLACE THE IPHONE'S WAY (PLUMBER 10, 11/28/26; VAMILY rule 484(a) AMENDED, Paolo 11/27: 'combat keeps crashing, like
   when I get into combat and then when I finish it, it's insane'; HIS ANSWER A: the page goes white or reloads by itself; rule 480(c):
   every screen; rule 496(d): his place is now drawn at the loading screen's size, 432 x 768, with his people walking).
   IN AND OUT THE IPHONE'S WAY counts a fight from the map and home. The two other screens a long session goes in and out of had no
   count: CAMP (made on the map, its board laid by a hidden copy of the fight page) and HIS PLACE (the settlement screen with the one
   camera at the loading screen's size, his pieces at that size, his people walking). This walks both from the map and back, the
   iPhone's way (tools/bohemia_iphone_count.js: nothing collected, every 300 ms, every canvas in every page, every bitmap, every
   decoded picture), on the demo, the CPU slowed 4x, upright (390 x 844) and sideways (844 x 390).
     K1 camp made from the map: its board page came, the camp stood
     K2 THE IPHONE BUDGET IN CAMP: every live picture at any step into, in and out of camp at most 768 MB; the canvases at most 256 MB
     K3 camp broken: its board page gone, and back on the map, after a collection (what is still held, not what waits on a collector),
        the canvases alive at most the map's own before it + 24 MB
     H1 his place opened by the map's own door (planted, his four buildings, the one camera on, his people walking)
     H2 THE IPHONE BUDGET AT HIS PLACE: every live picture at any step into, at and out of his place at most 768 MB; canvases 256 MB
     H3 his place left: back on the map, after a collection, the canvases alive at most the map's own before it + 24 MB
     B1 THE RATCHET: back on the map after both, after a collection, every live picture at most the map's own at the start + 104 MB (78
        to 99 measured, all of it the hidden settlement screen's, its holders printed; what waits on a collector is K2's and H2's, counted
        at every step); it may only come down
   MEASURED 11/28 (PLUMBER 10): camp's night board was baked with two whole copies beside it, and camp read 274 to 295 MB of canvas, over
   the 256; with the night laid in strips it reads 191. His place reads 645 to 731 MB in all, most of it decoded pictures (the town's
   grounds at the loading screen's size, the walkers' sheets) that its let-go drops and a collector takes: after a collection the map
   holds 434 to 472 MB, about what it held before he went in.
   The most of every step printed with its owners (WHO: who made the bitmaps, pictures and canvases alive at the most of each screen).
   --upright / --sideways: one side alone. About 4 minutes a side.
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const IC = require(path.join(ROOT, 'tools', 'bohemia_iphone_count.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const REST_PLUS_MB = 24;
/* B1 THE RATCHET (11/28, the first readings): after both screens and a collection the map holds 78 to 99 MB more than at the start (six
   runs, both ways), all of it the hidden settlement screen's (its glass, a draw canvas, his place's picture held by something past the
   let-go, his walkers' sheets, idles; ask row 799); the holders are printed every run. It may only come down.
   PULLED DOWN 12/4 (PLUMBER 13, rule 507): the hidden settlement screen now frees its pictures and empties its glass when put away
   (engine/bohemia_let_go.js, townLetGo), and the map under a place holds no idle sheet: +3 MB upright, +14 sideways (one run each) */
const BACK_PLUS_MB = 24;

async function walk(side) {
  const tag = side ? 'sideways' : 'upright';
  const d = await D.open({ profile: side ? 'phone_landscape' : 'phone_portrait', door: 180000, engage: true, pages: true, gpu: true, throttle: 4, arm: IC.REG });
  const p = d.page, fr = d.fr, M = (fn, a) => p.evaluate(fn, a), out = { tag };
  let crashed = 0; p.on('crash', () => { crashed++; });
  const S = IC.sampler(p, 300, { who: true });
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
  const quiet = () => fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} }).catch(() => {});
  /* what is still held: two collections first (the sampler holds off), then the count */
  const rest = async () => { await sleep(1500); S.hold = true; try { await d.cdp.send('HeapProfiler.enable'); for (let i = 0; i < 2; i++) { await d.cdp.send('HeapProfiler.collectGarbage'); await sleep(300); } } catch (e) {}
    const s = await M(IC.SAMPLE), w = await M(IC.WHO).catch(() => null); S.hold = false; return s ? { cv: s.cv, all: s.cv + s.bm + s.im, bm: s.bm, im: s.im, who: w } : null; };
  try {
    S.phase = 'map'; await sleep(3000); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(3000); await quiet();
    out.map0 = await rest();
    /* ---- CAMP: made on the map (the phone's HEAL, else the map's camp toggle), its board waited in, broken the same way ---- */
    const heal = async () => { const h = await M(() => { const e = [...document.querySelectorAll('#bohphone.on .app[data-app=heal]')].find(x => x.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
      if (h) { await p.touchscreen.tap(h[0], h[1]); return 'the phone\'s HEAL'; } await fr.evaluate(() => BohemiaMapCamp.toggle()); return 'the map\'s camp toggle'; };
    const camp = () => fr.evaluate(() => { const cw = LOOP.frame && LOOP.frame.contentWindow; let b = null; try { b = cw.BohemiaCampBoard.state().state; } catch (e) {}
      return { board: b, frame: !!top.document.getElementById('campboardframe'), on: !!(window.__CAMP ? __CAMP.on : CAMP.on), shown: !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open && LOOP.open.camp) }; }).catch(e => ({ err: String(e).slice(0, 80) }));
    S.phase = 'into camp'; out.campHow = await heal();
    const cin = await waitFor(async () => { const c = await camp(); return c.on && c.shown && c.board === 'in' ? c : null; }, 90000);
    out.campIn = cin || await camp();
    S.phase = 'camp'; await sleep(6000);
    S.phase = 'out of camp'; await heal();
    const cout = await waitFor(async () => { const c = await camp(); return !c.on && !c.frame ? c : null; }, 30000);
    out.campOut = cout || await camp(); await sleep(3000);
    S.phase = 'map after camp'; await quiet(); out.map1 = await rest();
    /* ---- HIS PLACE: planted near him, his four buildings, opened by the map's own door, left by the leave ---- */
    await waitFor(() => fr.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data())), 15000);
    await require(path.join(ROOT, 'tools', 'bohemia_home_earned.js')).install(fr);   /* rule 497: his buildings are earned first, a player's way */
    const planted = await fr.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = Math.max(2, DAY.day | 0); let at = null; const x0 = city.x, y0 = city.y;
      for (let r = 0; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const c = BohemiaHomeMap.choose(x, y); if (c && c.g && c.g.ok) { at = [c.x, c.y]; break; } }
      if (!at) return false; BohemiaHomeMap.plantAt(at[0], at[1]); try { window.__HOME_EARN(true); } catch (e) {} const w = wagonGet() || {}; w.tape = 60; w.food = 12; wagonPut(w); ['grinder', 'forge', 'yard', 'lookout'].forEach(b => BohemiaHomeMap.placeBuild(b)); DAY.day += 1; return true; }).catch(() => false);
    await sleep(1500);
    S.phase = 'into his place';
    if (planted) await fr.evaluate(() => BohemiaHomeMap.goIn()).catch(() => {});
    let hp = null; const t0 = Date.now();
    while (planted && !hp && Date.now() - t0 < 60000) { await sleep(400); for (const x of p.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { hp = x; break; } }
    S.phase = 'his place'; await sleep(8000);
    out.home = hp ? await hp.evaluate(() => ({ sh: window.__HOME_FEED.sh, walkers: (window.__HOME_WALKERS || []).length, hi: Object.values((window.__HOME_FEED_DRAWN && window.__HOME_FEED_DRAWN() || {}).sizes || {}).filter(v => v === 'hi').length })).catch(() => ({})) : null;
    S.phase = 'out of his place';
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {});
    await waitFor(() => fr.evaluate(() => !(LOOP.frame && LOOP.frame.style.display === 'block')), 20000); await sleep(3000);
    S.phase = 'map after his place'; await quiet(); out.map2 = await rest();
    await sleep(3000); out.map3 = await rest();
  } finally { out.peak = await S.stop(); out.who = S.who; out.crashed = crashed; try { await d.close(); } catch (e) {} }
  return out;
}

(async () => {
  const a = process.argv.slice(2);
  const sides = a.includes('--upright') ? [false] : a.includes('--sideways') ? [true] : [false, true];
  for (const side of sides) {
    const R = await walk(side), t = R.tag, P = R.peak;
    const most = (keys, k) => keys.reduce((q, x) => Math.max(q, (P[x] || {})[k] || 0), 0);
    const CK = ['into camp', 'camp', 'out of camp'], HK = ['into his place', 'his place', 'out of his place'];
    Object.keys(P).forEach(k => console.log('  ' + t + ' (the most of ' + k.padEnd(19) + ': canvases ' + P[k].cv + ' MB, bitmaps ' + P[k].bm + ' MB, pictures ' + P[k].im + ' MB, all ' + P[k].sum + ' MB; the renderer ' + P[k].ren + ' MB)'));
    const r = (x) => x ? x.cv + ' MB of canvas, ' + x.all + ' MB in all' : '?';
    console.log('  ' + t + ' at rest on the map, after a collection: at the start ' + r(R.map0) + '; after camp ' + r(R.map1) + '; after his place ' + r(R.map2) + '; 3 s on ' + r(R.map3));
    /* what is held after both that was not at the start, by maker (after a collection) */
    if (R.map0 && R.map3 && R.map0.who && R.map3.who) { const grew = [];
      ['cv', 'bm', 'im'].forEach(kind => { const a = R.map0.who[kind] || {}, b = R.map3.who[kind] || {}; Object.keys(b).forEach(k => { const dm = b[k][0] - ((a[k] || [0])[0]); if (dm >= 2) grew.push([dm, kind, (b[k][1] - ((a[k] || [0, 0])[1])), k]); }); });
      grew.sort((x, y) => y[0] - x[0]); console.log('  ' + t + ' HELD AFTER BOTH THAT WAS NOT AT THE START (after a collection):\n' + grew.slice(0, 12).map(g => '      +' + Math.round(g[0]) + ' MB ' + g[1] + ' (+' + g[2] + ') ' + g[3]).join('\n')); }
    Object.keys(R.who).filter(k => !/^map/.test(k) || process.env.BOHEMIA_WHO_ALL).forEach(k => console.log('  ' + t + ' WHO at the most of ' + k + ' (' + R.who[k].sum + ' MB, ' + R.who[k].cvMB + ' of canvas):\n' + IC.whoLines(R.who[k], 7)));
    ok(t + ': K1 camp made from the map (' + R.campHow + '), its board in, the camp standing', !!(R.campIn && R.campIn.on && R.campIn.board === 'in'), JSON.stringify(R.campIn));
    const cAll = most(CK, 'sum'), cCv = most(CK, 'cv');
    ok(t + ': K2 THE IPHONE BUDGET IN CAMP: every live picture into, in and out of camp at most ' + IC.BUDGET_ALL_MB + ' MB, the canvases at most ' + IC.BUDGET_CANVAS_MB + ' MB', cAll > 0 && cAll <= IC.BUDGET_ALL_MB && cCv <= IC.BUDGET_CANVAS_MB, cAll + ' MB, canvases ' + cCv + ' MB');
    ok(t + ': K3 camp broken: its board page gone, back on the map the canvases at most the map\'s own before it + ' + REST_PLUS_MB + ' MB', !!(R.campOut && !R.campOut.on && !R.campOut.frame && R.map0 && R.map1 && R.map1.cv <= R.map0.cv + REST_PLUS_MB), JSON.stringify(R.campOut) + '; ' + (R.map0 && R.map0.cv) + ' -> ' + (R.map1 && R.map1.cv) + ' MB');
    ok(t + ': H1 his place opened by the map\'s own door: the one camera on, his pieces at the loading screen\'s size, his people walking', !!(R.home && R.home.hi > 0 && R.home.walkers >= 2), JSON.stringify(R.home));
    const hAll = most(HK, 'sum'), hCv = most(HK, 'cv');
    ok(t + ': H2 THE IPHONE BUDGET AT HIS PLACE: every live picture into, at and out of his place at most ' + IC.BUDGET_ALL_MB + ' MB, the canvases at most ' + IC.BUDGET_CANVAS_MB + ' MB', hAll > 0 && hAll <= IC.BUDGET_ALL_MB && hCv <= IC.BUDGET_CANVAS_MB, hAll + ' MB, canvases ' + hCv + ' MB');
    ok(t + ': H3 his place left: back on the map the canvases at most the map\'s own before it + ' + REST_PLUS_MB + ' MB', !!(R.map1 && R.map2 && R.map2.cv <= R.map1.cv + REST_PLUS_MB), (R.map1 && R.map1.cv) + ' -> ' + (R.map2 && R.map2.cv) + ' MB');
    ok(t + ': B1 THE RATCHET: back on the map after both, after a collection, every live picture at most the map\'s own at the start + ' + BACK_PLUS_MB + ' MB (78 to 99 measured 11/28, 3 and 14 on 12/4 after the town frees what it drew; the settlement screen\'s, ask row 799; only down)', !!(R.map0 && R.map3 && R.map3.all <= R.map0.all + BACK_PLUS_MB) && R.crashed === 0, (R.map0 && R.map0.all) + ' -> ' + (R.map3 && R.map3.all) + ' MB; crashes ' + R.crashed);
  }
  console.log('\nCAMP AND HIS PLACE THE IPHONE\'S WAY: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nCAMP AND HIS PLACE THE IPHONE\'S WAY: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
