#!/usr/bin/env node
/* ============================================================================
   THE FRAME FLOOR (PLUMBER 18, 12/6/26; VAMILY rule 529(a), Paolo 12/6: 'I want the FPS to always stay 60 frames per second at all
   times, or 30, just never choppy'; 'the number of enemies I've been fighting... impact the game crashing too'; rules 480(c), 512(c)).
   One boot of the demo on THE CHEAP LAPTOP (EYES 5's: 1366 x 768 at 1x, a mouse, the code as the deploy serves it, the CPU slowed 4x:
   this box's core is a server core and a cheap Celeron or Chromebook is about four to five times slower on one thread), the canvas on a
   GPU process (gpu 'vk': SwiftShader as a Vulkan GPU, PLUMBER 16: the page's thread records, the GPU process paints on its own cores),
   and every screen rule 529(a) names held for a stretch: the map standing, the map crossed (a long walk by the map's own travelTo), a
   town open, and a fight on AUTO BY ENEMY COUNT (his twelve killers against 12, 20 and 33 of theirs, handed through the one door every
   encounter uses).
   TWO NUMBERS A STRETCH, said apart so neither is mistaken for the other:
     DELIVERED   the frames this box painted a second (a one-pixel canvas drawn on every frame the top page gets): SwiftShader paints far
                 slower per pixel than any laptop's integrated graphics, so this is a floor under his laptop's number, never his number
     THE PAGE    the page's own thread, read from the browser (CDP Performance.getMetrics TaskDuration: every task of the game's pages,
                 their JavaScript, style, layout and the recording of every drawing; one renderer process, every frame of the game in it),
                 per delivered frame, at the cheap laptop's speed. This travels to a cheap laptop as it is: a page that spends 50 ms of
                 its thread on a frame cannot make 30 frames a second there however fast the graphics are. CEILING = 1000 / that: the
                 most frames a second the cheap laptop's processor can give the screen.
   AND THE LONGEST TASK of each stretch (a hitch: one task the thread could not break).
   USE: node tools/bohemia_the_frame_floor.js [--only map,walk,town,f12,f20,f33] [--secs 8] [--json out.json] [--profile laptop]
   It is the measuring half of gates/the_frame_floor_gate.js.
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const os = require('os');
const cp = require('child_process');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const THR = 4;

/* twelve killers made the crew screen's own way (BESTIARY 6's recipe, the new builds' walk's own); kept on the disk for the next boot */
function killers() {
  const keep = path.join(os.tmpdir(), 'bohemia_frame_floor_killers_L10_late.json');
  try { const j = JSON.parse(fs.readFileSync(keep, 'utf8')); if (j && (Array.isArray(j) ? j.length : Object.keys(j).length)) return j; } catch (e) {}
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p18floor-'));
  cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--men', '12', '--levels', '10', '--kit', 'late', '--n', '1', '--company-only', '1', '--company-out', path.join(tmp, 'co')], { stdio: 'ignore', timeout: 180000 });
  fs.copyFileSync(path.join(tmp, 'co_L10_late.json'), keep);
  return JSON.parse(fs.readFileSync(keep, 'utf8'));
}

/* the frame counter, in the top page: one pixel drawn on every frame it gets (one main thread for the page and its frames) */
const COUNTER = () => { if (window.__FF) return; window.__FF = { t: [] }; const c = document.createElement('canvas'); c.width = c.height = 1;
  c.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;z-index:99999;pointer-events:none;opacity:.01'; document.body.appendChild(c);
  const g = c.getContext('2d'); let i = 0; const tick = (t) => { g.fillStyle = (i++ & 1) ? '#000' : '#010101'; g.fillRect(0, 0, 1, 1); window.__FF.t.push(t); requestAnimationFrame(tick); }; requestAnimationFrame(tick); };

/* THE BOX'S OWN SPEED, READ BEFORE EVERY STRETCH (this box is a shared cloud machine: the same build read the map standing at 7.6, 9.6
   and 23.7 ms a frame on three walks an hour apart, a 12-man fight at 119 to 828). A fixed piece of the page's work (CALIB: the same
   loop of arithmetic and array writes every time) is timed on the page's thread at the same 4x, three times, the middle kept; every
   stretch's PAGE is also given at the reference speed (pageRef = pageMs x CALIB_REF / calib), so a line compares builds, not the
   box's hour. CALIB_REF: this box's read when the lines were set (gates/BOHEMIA_FRAME_FLOOR.json calib_ref_ms). */
/* about 25 ms of work at 1x (100 at 4x): long enough for the throttle's slices to apply evenly (400,000 turns read 1 to 11 ms: noise) */
const CALIB = () => { const t0 = performance.now(); let a = 0; const arr = new Float64Array(4096); for (let i = 0; i < 12000000; i++) { a += Math.sqrt(i) * 1.0001; arr[i & 4095] = a; } window.__CALIB_SINK = arr[7] + a; return performance.now() - t0; };
async function calib(d, cdp) {
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: THR });
  const r = []; for (let i = 0; i < 3; i++) r.push(await d.page.evaluate(CALIB));
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  return +r.sort((x, y) => x - y)[1].toFixed(1);
}
async function stretch(d, cdp, name, secs, before, ref) {
  const metric = async () => { const m = (await cdp.send('Performance.getMetrics')).metrics, o = {}; m.forEach(x => { o[x.name] = x.value; }); return o; };
  if (before) await before();
  const cal = await calib(d, cdp);
  await d.page.evaluate(() => { window.__FF.t = []; });
  /* the longest task: a trace of the stretch's top-level tasks would cost frames itself; the long tasks are read from each page's own
     observer instead (every page of the game, armed at its start) */
  await d.page.evaluate(() => { window.__LT = []; });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: THR });
  const m0 = await metric(), w0 = Date.now();
  await sleep(secs * 1000);
  const m1 = await metric(), w1 = Date.now();
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const f = await d.page.evaluate(() => { const t = window.__FF.t, iv = []; for (let i = 1; i < t.length; i++) iv.push(t[i] - t[i - 1]); return { n: iv.length, span: t.length > 1 ? t[t.length - 1] - t[0] : 0, iv }; });
  const lt = await d.page.evaluate(() => (window.__LT || []).slice());
  const so = f.iv.slice().sort((a, b) => a - b), task = (m1.TaskDuration - m0.TaskDuration) * 1000, wall = w1 - w0;
  const per = f.n ? task / f.n : task;
  /* A STALL is a frame past 2 s (the thread busy all through it: busy reads 0.97 to 1.00 in a fight); THE PAGE apart from the stalls
     is the rest of the thread's time over the rest of the frames: a stall is counted and named on its own, never averaged in */
  const stalls = f.iv.filter(x => x > 2000), stallMs = stalls.reduce((a2, b2) => a2 + b2, 0), perX = f.n > stalls.length ? Math.max(0, task - stallMs) / (f.n - stalls.length) : per;
  return { name, secs, frames: f.n, delivered: f.span ? +(f.n / (f.span / 1000)).toFixed(1) : 0, median: +(so[so.length >> 1] || 0).toFixed(1), worst: +(so[so.length - 1] || 0).toFixed(1),
    over33: so.filter(x => x > 34).length, busy: +(task / wall).toFixed(2), pageMs: +per.toFixed(1), ceiling: per > 0 ? +(1000 / per).toFixed(1) : null,
    calib: cal, pageRef: ref ? +(per * ref / cal).toFixed(1) : null, stalls: stalls.length, stallMs: Math.round(stallMs), pageX: +perX.toFixed(1), pageXRef: ref ? +(perX * ref / cal).toFixed(1) : null,
    script: +(((m1.ScriptDuration - m0.ScriptDuration) * 1000) / Math.max(1, f.n)).toFixed(1), longest: Math.round(Math.max(0, ...lt)), long: lt.length };
}

/* every page's long tasks into the top's list (armed in every page before its own code) */
const ARM_LT = "(function(){ try { var T = window.top; if (!T.__LT) T.__LT = []; new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { try { (window.top.__LT || []).push(e.duration); } catch (x) {} }); }).observe({ entryTypes: ['longtask'] }); } catch (x) {} })();";

async function measure(opts) {
  opts = opts || {};
  const only = opts.only || ['map', 'walk', 'town', 'f12', 'f20', 'f33'], secs = opts.secs || 8, out = { profile: opts.profile || 'laptop', throttle: THR, gpu: 'vk', stretches: [], errs: [] };
  const co = only.some(k => /^f/.test(k)) ? killers() : null;
  /* ONE VALLEY EVERY WALK (the map crossed read 42 to 140 ms a frame on the same build: every boot rolled its own valley, and the long walk
     crossed open desert on one and the posts and the towns on another): the valley's code set before the first page opens (EYES' kit's
     way, the phone's own 'next world' key), once a session */
  const seed = "try { if (!sessionStorage.getItem('ff.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(opts.world || 'K7QM9X') + "); sessionStorage.setItem('ff.seeded', '1'); } } catch (e) {}";
  out.world = opts.world || 'K7QM9X';
  const d = await D.open({ profile: opts.profile || 'laptop', gpu: 'vk', stripped: true, keepCards: true, engage: true, door: 300000, arm: seed + ARM_LT + (opts.arm || '') });
  d.page.on('pageerror', e => out.errs.push(String(e && e.message || e).slice(0, 160)));
  const fr = d.fr, p = d.page;
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable');
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
  const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
  const leaveTown = async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {}); await waitFor(async () => !(await townOpen()), 15000); };
  const fightFrame = async () => { const h = await p.$('#fightFrame'); const c = h && await h.contentFrame(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false) ? c : null; };
  try {
    await fr.waitForFunction(() => typeof travelTo === 'function' && typeof om !== 'undefined' && om && om.n && typeof partiesAll === 'function' && partiesAll(), null, { timeout: 300000 });
    if (await townOpen()) await leaveTown();
    await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} });
    await fr.evaluate(D.offTheTown).catch(() => null);
    await p.evaluate(COUNTER);
    await sleep(3000);
    if (only.includes('map')) out.stretches.push(await stretch(d, cdp, 'the map, standing', secs, null, opts.ref));
    if (only.includes('walk')) out.stretches.push(await stretch(d, cdp, 'the map, crossed (a long walk)', secs, async () => {
      await fr.evaluate(() => { HUNT = null; try { contactClear(); } catch (_e) {}
        let best = null, bd = 0; for (let dy = -24; dy <= 24; dy += 3) for (let dx = -24; dx <= 24; dx += 3) { const x = city.x + dx, y = city.y + dy;
          if (x < 1 || y < 1 || x >= om.n - 1 || y >= om.n - 1 || !cityWalkable(x, y)) continue; const dd = Math.abs(dx) + Math.abs(dy); if (dd > bd) { bd = dd; best = [x, y]; } }
        if (best) travelTo(0, 0, best); });
      await sleep(600);
    }, opts.ref));
    if (only.includes('walk')) { await fr.evaluate(() => { try { if (typeof TRAVEL !== 'undefined' && TRAVEL) TRAVEL.i = TRAVEL.path.length; } catch (e) {} }).catch(() => {}); await sleep(1500); }
    if (only.includes('town')) {
      const t = await fr.evaluate(() => { const bs = ctBases(); const n = Object.keys(bs).map(k => ({ name: k, x: bs[k].x | 0, y: bs[k].y | 0, d: Math.abs((bs[k].x | 0) - city.x) + Math.abs((bs[k].y | 0) - city.y) })).sort((a, b) => a.d - b.d)[0]; return n || null; });
      if (t) {
        await fr.evaluate((t) => { try { loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: mapTierOf(t.name) }); } catch (e) {} }, t);
        const up = await waitFor(townOpen, 20000); await sleep(4000);
        if (up) out.stretches.push(await stretch(d, cdp, 'a town open (' + t.name + ')', secs, null, opts.ref));
        await leaveTown(); await sleep(2500);
      }
    }
    for (const n of [12, 20, 33]) {
      if (!only.includes('f' + n)) continue;
      await p.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); localStorage.setItem('bohemia.fight.met.v1', '40'); }, co);
      const band = await fr.evaluate((n) => { T.day = 50; if (typeof DAY !== 'undefined' && DAY) DAY.day = 50; window.__COMPANY_STRENGTH = null; HUNT = null; try { contactClear(); } catch (_e) {}
        const pm = partyMath('job', { skulls: 3 }); pm.count = n; delete pm.cal;   /* no calendar handed: the band is not thinned for a dress ahead of it (BESTIARY ELEVEN): the count asked stands */ const roster = []; for (let i = 0; i < n; i++) roster.push({ arch: 'human' });
        const msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: 'A crew of ' + n, faction: 'brigands',   /* one faction every walk: a tougher one fields fewer for the same count (count_scale): 12 asked stood as 7 */
         draft: true, roster, party: pm, street: true, why: 'party:frame-floor', at: { gx: city.x + 2, gy: city.y + 1 } };
        return { asked: n, handed: !!cityHandOver(msg) }; }, n);
      const f = await waitFor(fightFrame, 150000);
      if (!f) { out.stretches.push({ name: 'a fight, ' + n + ' of theirs', missing: true, band }); continue; }
      const men = await f.evaluate(() => ({ mine: FIGHT.S.units.filter(u => u.side !== 'them').length, theirs: FIGHT.S.units.filter(u => u.side === 'them').length })).catch(() => null);
      /* THE DIVE IS OVER FIRST (PLUMBER 18, 12/6): the stalls of 9 to 21 s this tool read inside the fights were the way in, not the
         fight: the dive's exposure (slices/bohemia_motion.js lumOf) reads two pictures back off the GPU, and the page waits for every
         frame the GPU still has queued (a trace: GetImageData -> ReadbackImagePixels -> WaitForGetOffset, 20,611 ms on this box's
         SwiftShader). The fight is measured once the dive is off; the read-back is ask row 994 (MOTION) */
      const diveMs = Date.now(); await waitFor(() => p.evaluate(() => { const B = window.BohemiaMotion; return !(B && B.dive && B.dive.state && B.dive.state() !== 'off'); }), 90000);
      const diveWait = Date.now() - diveMs;
      await sleep(3000);
      await f.evaluate(() => { const b = document.getElementById('bauto'); if (b && !/ON|STOP/i.test(b.textContent)) b.click(); }).catch(() => {});
      await sleep(2500);
      const s = await stretch(d, cdp, 'a fight on AUTO, ' + n + ' of theirs', secs, null, opts.ref);
      s.men = men; s.diveWaitMs = diveWait; s.over = await f.evaluate(() => !!FIGHT.S.over).catch(() => null);
      out.stretches.push(s);
      /* home: the fight ended by the game's own end (every one of theirs down), the spoils left, back on the map */
      const still = await fightFrame();
      if (still) await still.evaluate(() => { if (FIGHT.S.over) return; FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; try { showOver('won'); } catch (e) {} }).catch(() => {});
      await waitFor(() => p.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !document.getElementById('fightFrame')), 60000); await sleep(1500);
      await p.evaluate(() => { try { if (window.SPOILS && SPOILS.frame && typeof spoilsLeave === 'function') spoilsLeave(); else if (typeof nfHome === 'function') nfHome(); } catch (e) {} });
      await waitFor(() => p.evaluate(() => !document.getElementById('fightFrame') && !document.body.classList.contains('nf-on')), 90000);
      await sleep(3000);
    }
  } finally { try { await d.close(); } catch (e) {} }
  return out;
}

function report(o) {
  const L = ['THE FRAME FLOOR: the cheap laptop (' + o.profile + ', CPU ' + o.throttle + 'x, the canvas on a GPU process: ' + o.gpu + ')',
    '  the valley ' + o.world + '\n  stretch                                   delivered  median  worst  >33ms   THE PAGE ms/frame  ceiling  busy  longest   the box (calib ms)  stalls (>2 s)  THE PAGE apart from them  and at the reference speed'];
  o.stretches.forEach(s => { if (s.missing) { L.push('  ' + s.name.padEnd(42) + ' NOT REACHED ' + JSON.stringify(s.band)); return; }
    L.push('  ' + s.name.padEnd(42) + String(s.delivered).padStart(6) + String(s.median).padStart(9) + String(s.worst).padStart(7) + String(s.over33).padStart(6) + String(s.pageMs).padStart(13) + String(s.ceiling).padStart(14) + String(s.busy).padStart(7) + String(s.longest).padStart(9) + ' ms' + String(s.calib).padStart(10) + String(s.stalls + ' (' + s.stallMs + ' ms)').padStart(16) + String(s.pageX).padStart(12) + (s.pageXRef != null ? String(s.pageXRef).padStart(12) : '') + (s.men ? '  ' + JSON.stringify(s.men) : '')); });
  if (o.errs.length) L.push('  page errors: ' + o.errs.slice(0, 3).join(' | '));
  return L.join('\n');
}

module.exports = { measure, report, stretch, calib, CALIB, COUNTER, ARM_LT };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  measure({ only: arg('--only') ? arg('--only').split(',') : null, secs: +(arg('--secs') || 8), profile: arg('--profile') || 'laptop', arm: arg('--arm') || '', ref: +(arg('--ref') || 0) || null }).then(o => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1)); console.log(report(o)); process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
