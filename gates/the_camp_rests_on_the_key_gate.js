#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE MEASURES FRAMES, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE CAMP RESTS ON THE KEY (CAMP FOUR, 11/28/26; VAMILY rule 480(c), the routine 'camp at night smooth'; rule 495).
   MEASURED BEFORE (the demo on a phone slowed four times, the GPU canvas, the camp at night at rest, records/
   BOHEMIA_CAMP_FOUR_THE_CAMP_COMES_ALIVE_11_27_26.md): 9.7 to 14 frames a second upright and on its side, every frame over 33 ms, not one
   long task: the glass redrew the camp's whole canvas every frame and laid the hidden map's whole canvas under it.
   NOW: a camp at rest is drawn once a key of the beat (three a beat at 120 BPM, what its men, its fire and its idles step on;
   BohemiaCampLook.rests / restSkip, slices/bohemia_camp_look.js), never between; while the hours run it is drawn the same way except
   through the dusk and the dawn; and while a place covers the glass the map's canvas is off it (BOHEMIA_CITY_WORLD.html
   mapLeavesTheGlass). On the demo, upright and on its side, CPU 4x, the GPU canvas, the camp made at 21:00 with his men whole:
     K1 AT REST, ONCE A KEY: over 6 s at rest more frames skipped than drawn, the pictures a second under a third of the frames a second
        (a man's drift step every six seconds is drawn every frame)
     K2 THE FRAMES COME BACK: in one session, at rest, the frames a second on the key at least 1.4 times every frame's (two rounds each,
        the better of each way: this box swings a step 2x between samples)
     K3 THE MAP OFF THE GLASS UNDER THE CAMP: the map's canvas hidden while the camp covers the glass, and back on the glass the moment
        he hits the road
     K4 A FINGER DRAWS EVERY FRAME: a drag on the glass and the half second after it, every frame drawn
     P1 PLANTED (window.__CAMP_EVERY_FRAME): K1's own count reads every frame drawn
   node gates/the_camp_rests_on_the_key_gate.js [--profile phone_portrait|phone_landscape]
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x != null ? '  [' + x + ']' : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(200); } return null; }

async function run(profile) {
  const P = '[' + profile + '] ';
  let d; try { d = await D.open({ profile, pages: true, throttle: 4, gpu: true, door: 180000, engage: true, fog: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'PTBTDN'); } catch (e) {}" }); }
  catch (e) { ok(P + 'the demo opened', false, String(e.message).slice(0, 160)); return; }
  const p = d.page, fr = d.fr, M = (fn, a) => p.evaluate(fn, a);
  try {
    await waitFor(() => fr.evaluate(() => typeof MODE !== 'undefined' && !!window.BohemiaMapCamp), 90000); await sleep(3000);
    const btn = (sel) => M((sel) => { const e = [...document.querySelectorAll(sel)].find(x => x.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
    for (let i = 0; i < 3; i++) { if (!(await fr.evaluate(() => !!(LOOP.open && LOOP.frame && LOOP.frame.style.display === 'block')))) break;
      const b = await btn('#bohphone.on .lv, #bohphone.on .app[data-app=leave]'); if (b) await p.touchscreen.tap(b[0], b[1]); else await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(2500); }
    await fr.evaluate(D.offTheTown); await sleep(1000);
    await fr.evaluate(() => { try { HUNT = null; } catch (e) {} try { travelStop(); } catch (e) {}
      const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.men) { for (const k in s.men) { const m = s.men[k]; m.lostHp = 0; m.lostH = 0; m.lostB = 0; m.wound = null; } localStorage.setItem(KEY, JSON.stringify(s)); }
      T.min = 21 * 60; try { render(); } catch (e) {} });
    await sleep(2500);
    const heal = await btn('#bohphone.on .app[data-app=heal]'); if (!heal) { ok(P + 'HEAL on the phone', false, 'none'); return; }
    await p.touchscreen.tap(heal[0], heal[1]);
    const L = () => fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, C = w && w.BohemiaCampLook, B = w && w.BohemiaCampBoard; if (!C || !B) return null;
      const st = C.state(); return { board: B.state().state, night: st.night, hour: st.hour, drew: w.__TOWN_DRAWN | 0, rest: C.restState ? C.restState() : null, rests: C.rests ? C.rests(w.performance.now()) : null }; });
    const up = await waitFor(async () => { const s = await L(); return s && s.board === 'in' && s.rests ? s : null; }, 120000);
    if (!up) { ok(P + 'K1 the camp at rest at night', false, JSON.stringify(await L())); return; }
    await M(() => { try { BohemiaFrameMeter.start(); } catch (e) {} });
    const SW = (on) => fr.evaluate((on) => { LOOP.frame.contentWindow.__CAMP_EVERY_FRAME = on; }, on);
    const meas = async (ms) => { const l0 = await L(), a = await M(() => performance.now()); await sleep(ms); const b = await M(() => performance.now()), l1 = await L();
      const f = await M(([a, b]) => BohemiaFrameMeter.read(a, b), [a, b]); return { fps: f.fps, p50: f.p50, max: f.max, long: f.longTasks, frames: f.frames, secs: (b - a) / 1000, drawn: l1.drew - l0.drew, skipped: l1.rest.skipped - l0.rest.skipped }; };
    /* K1 */
    await sleep(3000);
    const k1 = await meas(6000), perSec = k1.drawn / k1.secs;
    /* at rest a man still takes his drift step every six seconds (__CAMP_WAITS_FOR_HIM__), drawn every frame while he walks: so at rest
       more frames are skipped than drawn, and the pictures a second stay under a third of the frames */
    ok(P + 'K1 AT REST, ONCE A KEY: more frames skipped than drawn, the pictures a second under a third of the frames a second (the night at ' + up.hour + ':00)', up.night && k1.skipped > k1.drawn && perSec < k1.fps / 3,
      JSON.stringify(Object.assign({ perSec: Math.round(perSec * 10) / 10 }, k1)));
    /* K2: the same session, both ways, twice */
    const every = [], key = [];
    for (let r = 0; r < 2; r++) { await SW(true); await sleep(700); every.push(await meas(4000)); await SW(false); await sleep(700); key.push(await meas(4000)); }
    const bE = Math.max.apply(null, every.map(x => x.fps)), bK = Math.max.apply(null, key.map(x => x.fps));
    ok(P + 'K2 THE FRAMES COME BACK: at rest, on the key at least 1.4 times every frame\'s frames a second, the same session', bK >= 1.4 * bE,
      'on the key ' + key.map(x => x.fps + ' fps (p50 ' + x.p50 + ', worst ' + x.max + ' ms)').join(', ') + '; every frame ' + every.map(x => x.fps + ' fps (p50 ' + x.p50 + ', worst ' + x.max + ' ms)').join(', ') + '; ' + (bK / Math.max(0.1, bE)).toFixed(2) + 'x');
    /* P1: planted every frame */
    await SW(true); await sleep(700); const p1 = await meas(3000); await SW(false); await sleep(700);
    ok(P + 'P1 PLANTED (window.__CAMP_EVERY_FRAME): K1\'s own count reads every frame drawn, nothing skipped', p1.skipped === 0 && p1.drawn >= 0.7 * p1.frames, JSON.stringify(p1));
    /* K4: a finger on the glass */
    const box = await M(() => { const f = document.getElementById('cityFrame'), r = f.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * 0.55]; });
    await p.mouse.move(box[0], box[1]); await sleep(60);
    const l0 = await L(), a4 = await M(() => performance.now());
    for (let i = 0; i < 12; i++) { await p.mouse.move(box[0] + (i % 2 ? 6 : -6), box[1]); await sleep(60); }
    await sleep(300); const b4 = await M(() => performance.now()), l1 = await L();
    const f4 = await M(([a, b]) => BohemiaFrameMeter.read(a, b), [a4, b4]), d4 = l1.drew - l0.drew, s4 = l1.rest.skipped - l0.rest.skipped;
    ok(P + 'K4 A FINGER DRAWS EVERY FRAME: a move on the glass and the half second after it, nothing skipped', s4 === 0 && d4 >= 0.7 * f4.frames && d4 >= 3, JSON.stringify({ drawn: d4, skipped: s4, frames: f4.frames }));
    /* K3: the map under the camp, then the road */
    await sleep(1200);   /* the finger's half second gone */
    const k3a = await fr.evaluate(() => { const f = LOOP.frame, cs = getComputedStyle(f), r = f.getBoundingClientRect(), P = window.parent, BM = P && P !== window ? P.BohemiaMotion : null, bar = document.getElementById('menubar') || document.getElementById('bmtb');
      return { vis: document.getElementById('cv').style.visibility, covered: !!(f && f.style.display === 'block'), under: mapUnderAPlace(), op: cs.opacity, bg: f.dataset.bg != null, r: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)], bar: bar ? Math.round(bar.getBoundingClientRect().bottom) : null, busy: !!(BM && BM.busy && BM.busy()), hold: !!(BM && BM.campHold && BM.campHold.on && BM.campHold.on()) }; });
    await fr.evaluate(() => { try { BohemiaMapCamp.road(); } catch (e) {} });
    const k3b = await waitFor(() => fr.evaluate(() => { const open = !!(LOOP.frame && LOOP.frame.style.display === 'block'); return open ? null : { vis: document.getElementById('cv').style.visibility, offs: window.__MAP_OFF_GLASS | 0 }; }), 8000);
    ok(P + 'K3 THE MAP OFF THE GLASS UNDER THE CAMP: its canvas hidden while the camp covers the glass, on the glass the moment he hits the road',
      k3a.covered && k3a.vis === 'hidden' && !!k3b && k3b.vis === '', JSON.stringify({ under: k3a, after: k3b }));
  } catch (e) { ok(P + 'the gate ran to its end', false, String(e && e.message || e).slice(0, 300)); }
  finally { try { await d.close(); } catch (e) {} }
}
(async () => {
  console.log('\nTHE CAMP RESTS ON THE KEY (rule 480(c)): the demo, CPU 4x, the GPU canvas, the camp at night at rest\n');
  const i = process.argv.indexOf('--profile'), only = i > 0 ? process.argv[i + 1] : null;
  for (const pr of only ? [only] : ['phone_portrait', 'phone_landscape']) await run(pr);
  console.log('\nTHE CAMP RESTS ON THE KEY: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('THE CAMP RESTS ON THE KEY: ' + pass + ' passed, ' + (fail + 1) + ' failed (threw)'); process.exit(1); });
