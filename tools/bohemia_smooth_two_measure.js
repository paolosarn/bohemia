/* SMOOTH TWO 12/15 (VAMILY rule 662(f)(g), ask rows 1227 and 1228; Paolo 12/15: 'from the way texts loads on screen to the numbers going
   up on my battery count to movement to combat i want this shit to feel like 60 fps' and 'AND ESPECIALLY THE TRANISITONS FROM ONE THING
   TO ANOTHER NO MATTER WHAT... STORE TRANSITIONS AND UI TRANSITIONS CHOPPY ASF'). MEASURE FIRST, FRAME BY FRAME.

   Loads his late save (the coordinator's day-52 company, tools/bohemia_coordinator_late_save_eyes.js's seed) and walks every transition
   he named, each one triggered through the same door a tap takes, and records for each:
     - every frame the page's thread drew (requestAnimationFrame in the top page: every same-origin frame shares that thread), its time;
     - every long task (over 50 ms) in every frame;
     - THE GLASS: the browser's own screencast of what was composited (a recording: each frame a JPEG with its time), so a blank frame, a
       flash or a jump is seen, not guessed; its luminance per frame is read after (a frame far darker or brighter than both ends of the
       move is a blank or a flash).
   node tools/bohemia_smooth_two_measure.js <profile> <outdir> [throttle] [only,comma,names] [--alpha]
   profiles as the driver: phone_portrait, phone_landscape, widescreen (1920x1080), laptop. The phone is measured slowed (4x, the
   fleet's phone-shaped CPU); the laptop at 1x. Writes <outdir>/<profile>/summary.json and each move's frames. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = path.join(process.argv[3] || '/tmp/sm2', PROFILE);
const THROTTLE = +(process.argv[4] || (/phone/.test(PROFILE) ? 4 : 1));
const ONLY = (process.argv[5] && process.argv[5] !== '-') ? process.argv[5].split(',') : null;
const ALPHA = process.argv.indexOf('--alpha') >= 0;
const SHOTS = process.argv.indexOf('--noshots') < 0;
const GPU = process.argv.indexOf('--gpu') >= 0 ? 'vk' : undefined;   /* the page's thread honest: SwiftShader paints in its own process (the driver's note, PLUMBER 16) */
fs.mkdirSync(OUT, { recursive: true });
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* the recorder, armed in every document before its scripts: rAF times (top only), long tasks (every frame) */
const OLD = process.argv.indexOf('--old') >= 0;   /* the way it was: every SMOOTH TWO switch off (the before, on the same build) */
const ARM = (OLD ? "window.__GLASS_STEPS = window.__GLASS_SHARES = window.__GLASS_BLANK = window.__GLASS_COLD = window.__GLASS_JUMPS = true;\n" : '') + "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}\n"
  + "(function(){ try { var W = window; W.__SM2 = { on: false, raf: [], lt: [] };"
  + " if (W.PerformanceObserver) { try { new PerformanceObserver(function(l){ if (!W.__SM2.on) return; l.getEntries().forEach(function(e){ W.__SM2.lt.push([performance.timeOrigin + e.startTime, e.duration]); }); }).observe({ type: 'longtask', buffered: false }); } catch (e) {} }"
  + " if (W.top === W) { var f = function(){ if (W.__SM2.on) W.__SM2.raf.push(performance.timeOrigin + performance.now()); requestAnimationFrame(f); }; requestAnimationFrame(f); }"
  + " } catch (e) {} })();";

async function main() {
  const d = await drive.open({ profile: PROFILE, fog: false, engage: true, arm: ARM, alpha: ALPHA, throttle: 1, gpu: GPU });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const cdp = await page.context().newCDPSession(page);
  const results = [];
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(3000);
    if (THROTTLE > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: THROTTLE });
    await page.waitForTimeout(2000);

    const frameOf = (re) => page.frames().find(f => re.test(f.url()));
    const settle = () => frameOf(/BOHEMIA_SETTLEMENT_SCREEN/);
    async function setOn(on) { for (const f of page.frames()) { try { await f.evaluate((o) => { if (window.__SM2) { window.__SM2.on = o; if (o) { window.__SM2.raf = []; window.__SM2.lt = []; } } }, on); } catch (e) {} } }
    async function collect() { let raf = [], lt = []; for (const f of page.frames()) { try { const r = await f.evaluate(() => window.__SM2 ? { raf: window.__SM2.raf, lt: window.__SM2.lt, top: window.top === window } : null); if (r) { if (r.top) raf = r.raf; lt = lt.concat(r.lt); } } catch (e) {} }
      const seen = {}; lt = lt.filter(x => { const k = Math.round(x[0]) + ':' + Math.round(x[1]); if (seen[k]) return false; seen[k] = 1; return true; }); return { raf, lt }; }
    /* a real tap at a point of a nested frame's own glass: walked up to the top page's glass */
    async function tapIn(f, fn, arg) {
      const p = await f.evaluate(fn, arg); if (!p || !(p.x >= 0)) throw new Error('nowhere to tap: ' + JSON.stringify(p));
      const top = await f.evaluate((q) => { var x = q.x, y = q.y, w = window; while (w !== w.top) { var fe = w.frameElement, r = fe.getBoundingClientRect(); x += r.left + fe.clientLeft; y += r.top + fe.clientTop; w = w.parent; } return { x, y }; }, p);
      if (/phone|tablet/.test(PROFILE)) await page.touchscreen.tap(top.x, top.y); else await page.mouse.click(top.x, top.y);
      return 'tapped at ' + Math.round(top.x) + ',' + Math.round(top.y);
    }

    async function measure(name, how, waitMs) {
      if (ONLY && ONLY.indexOf(name) < 0) { if (/^(map_to_town|town_to_map)$/.test(name)) { try { await how(); } catch (e) {} await page.waitForTimeout(waitMs); } return null; }
      const dir = path.join(OUT, name); fs.mkdirSync(dir, { recursive: true });
      const shots = [];
      const onFrame = async (ev) => { shots.push({ t: ev.metadata.timestamp * 1000, data: ev.data }); try { await cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }); } catch (e) {} };
      cdp.on('Page.screencastFrame', onFrame);
      if (SHOTS) await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 45, maxWidth: 480, maxHeight: 480, everyNthFrame: 1 });
      await page.waitForTimeout(400);
      await setOn(true);
      const t0 = await page.evaluate(() => performance.timeOrigin + performance.now());
      let ok = true, note = null;
      try { note = await how(); } catch (e) { ok = false; note = String(e).slice(0, 200); }
      await page.waitForTimeout(waitMs);
      await setOn(false);
      if (SHOTS) await cdp.send('Page.stopScreencast');
      cdp.off('Page.screencastFrame', onFrame);
      const { raf, lt } = await collect();
      const gaps = []; for (let i = 1; i < raf.length; i++) gaps.push(+(raf[i] - raf[i - 1]).toFixed(1));
      const sGaps = []; for (let i = 1; i < shots.length; i++) sGaps.push(+(shots[i].t - shots[i - 1].t).toFixed(1));
      shots.forEach((s, i) => fs.writeFileSync(path.join(dir, String(i).padStart(3, '0') + '_' + Math.round(s.t - t0) + '.jpg'), Buffer.from(s.data, 'base64')));
      const worst = gaps.length ? Math.max.apply(null, gaps) : null;
      /* THE MOVE ITSELF: the engine's own rows (BohemiaPop.log) that began in this window, tap to landing: the page's frames and the
         glass's frames inside it, and the time from the tap to the first frame of motion */
      const rows = await page.evaluate((t0) => (window.BohemiaPop && BohemiaPop.log || []).filter(r => r.t0 >= t0 - 50).map(r => ({ id: r.id, dir: r.dir, how: r.how, t0: r.t0, t1: r.t1, started: r.started, waitedReady: r.waitedReady, popMs: r.popMs, planned: r.planned })), t0).catch(() => []);
      const inWin = (a, b) => { const g = [], s = []; for (let i = 1; i < raf.length; i++) if (raf[i] > a && raf[i - 1] < b) g.push(raf[i] - raf[i - 1]); for (let i = 1; i < shots.length; i++) if (shots[i].t > a && shots[i - 1].t < b) s.push(shots[i].t - shots[i - 1].t); return { frames: g.length, worst: g.length ? Math.round(Math.max.apply(null, g)) : null, over16: g.filter(x => x > 17.5).length, glassWorst: s.length ? Math.round(Math.max.apply(null, s)) : null, glassFrames: s.length }; };
      const moves = rows.map(r => { const a = r.t0 + (r.waitedReady || 0), b = r.t1 || (r.t0 + 600); return Object.assign({ id: r.id, dir: r.dir, how: r.how, fromTapMs: Math.round(a + (r.started || 0) - t0), waitedReady: r.waitedReady || 0, ms: Math.round(b - a) }, inWin(a, b)); });
      const r = { name, ok, note, frames: raf.length, worst, over16: gaps.filter(g => g > 17.5).length, over33: gaps.filter(g => g > 34).length, over50: gaps.filter(g => g > 50).length,
        fps: raf.length > 1 ? +((raf.length - 1) * 1000 / (raf[raf.length - 1] - raf[0])).toFixed(1) : null,
        firstFrameMs: raf.length ? Math.round(raf[0] - t0) : null,
        longTasks: lt.map(x => [Math.round(x[0] - t0), Math.round(x[1])]).filter(x => x[0] > -50).sort((a, b) => b[1] - a[1]).slice(0, 8),
        gapsTop: gaps.map((g, i) => [Math.round(raf[i] - t0), g]).filter(x => x[1] > 17.5).sort((a, b) => b[1] - a[1]).slice(0, 10),
        glass: { frames: shots.length, worst: sGaps.length ? Math.max.apply(null, sGaps) : null, over33: sGaps.filter(g => g > 34).length }, moves };
      results.push(r);
      console.log(name.padEnd(18), ok ? '' : 'FAILED', 'frames', r.frames, 'fps', r.fps, 'worst', worst, 'ms; >16.7', r.over16, '>33', r.over33, '>50', r.over50, '| glass', shots.length, 'worst', r.glass.worst, '| lt', JSON.stringify(r.longTasks.slice(0, 4)), note ? ('| ' + JSON.stringify(note).slice(0, 60)) : '');
      moves.forEach(m => console.log('   move', m.id, m.dir, m.how, 'tap->motion', m.fromTapMs, 'waited', m.waitedReady, 'ms', m.ms, '| page frames', m.frames, 'worst', m.worst, '>16.7', m.over16, '| glass frames', m.glassFrames, 'worst', m.glassWorst));
      await page.waitForTimeout(1200);
      return r;
    }
    const inCity = (js) => () => fr.evaluate(js);
    const inSettle = (js) => async () => { const s = settle(); if (!s) throw new Error('no settlement frame'); return s.evaluate(js); };
    const tapText = (txt) => async () => { for (const f of page.frames()) { const loc = f.getByText(txt, { exact: true }); const n = await loc.count().catch(() => 0); for (let i = 0; i < n; i++) { const L = loc.nth(i); if (await L.isVisible().catch(() => false)) { await L.click({ timeout: 3000 }); return 'tapped ' + txt; } } } throw new Error('no ' + txt); };

    await page.waitForTimeout(1500);   /* the town's page is made on his first walk to a town (BohemiaGlass); the first door here is a cold one */
    await measure('idle_map', async () => 'nothing', 1500);
    await measure('map_to_town', inCity('(function(){ var t = startTownPick(); loopOpenTown(t); return t && t.name; })()'), 3500);
    await page.waitForTimeout(1500);
    const order = await (settle() ? settle().evaluate(() => { try { return BohemiaSettlement.order(); } catch (e) { return String(e); } }) : null);
    console.log('buildings', JSON.stringify(order));
    const keys = Array.isArray(order) ? order.map(o => typeof o === 'string' ? o : (o && (o.k || o.key || o.id))) : [];
    for (const k of ['shop', 'arms', 'smith', 'armourer', 'stall', 'hall', 'barber', 'clinic', 'bar', 'board']) {
      if (keys.length && keys.indexOf(k) < 0) continue;
      await measure('town_to_' + k, () => tapIn(settle(), (kk) => BohemiaSettlement._at(kk), k), 1600);
      await page.waitForTimeout(600);
      /* the sheet's own close where it stands on the glass; a shop's is the phone's (its own is under the glass): the sheet's hide, the call the phone's makes */
      await measure(k + '_to_town', async () => { const inGlass = await settle().evaluate(() => { var c = document.getElementById('close'), r = c && c.getBoundingClientRect(); return !!(r && r.width && r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth); });
        if (inGlass) return tapIn(settle(), () => { var c = document.getElementById('close'), r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        await settle().evaluate(() => BohemiaSettlement._hide()); return 'hidden'; }, 1300);
      await page.waitForTimeout(500);
    }
    await measure('town_to_map', inCity('loopClose(); "left"'), 2500);
    await page.waitForTimeout(1500);
    await measure('map_to_camp', inCity('(function(){ try { return campMake && campMake(); } catch (e) { return String(e); } })()'), 3500);
    await page.waitForTimeout(1500);
    await measure('camp_to_map', inCity('(function(){ try { return campBreak("smooth two"); } catch (e) { return String(e); } })()'), 2500);
    await page.waitForTimeout(1500);
    /* counters: the batteries going up by 37 on the map's bar (the deed's own call) */
    await measure('batteries_up', inCity('loopSettleBats(37, "smooth two"); "paid"'), 1500);
    /* THE WALK TO A TOWN AND ITS DOOR, the way he plays it: a tap on a town a few blocks off, the walk, the door on arrival (the town's
       picture warmed on the way when the build does that); recorded from the last steps of the walk */
    if (!ONLY || ONLY.indexOf('walk_to_town') >= 0) {
      const go = await fr.evaluate(() => { try { const b = ctBases(), here = [city.x, city.y]; let best = null, bd = 1e9; for (const n in b) { const d = Math.max(Math.abs(b[n].x - here[0]), Math.abs(b[n].y - here[1])); if (d >= 4 && d < bd) { bd = d; best = { name: n, x: b[n].x, y: b[n].y, tier: mapTierOf(n) }; } }
        if (!best) return null; try { if (typeof travelSpeedSet === 'function' && TRAVEL_SPEEDS && TRAVEL_SPEEDS.length) travelSpeedSet(Math.max.apply(null, TRAVEL_SPEEDS)); } catch (e) {} townTap(best); return { to: best.name, blocks: bd, going: !!TRAVEL }; } catch (e) { return String(e); } });
      console.log('walk', JSON.stringify(go));
      for (let i = 0; i < 600; i++) { const s = await fr.evaluate(() => TRAVEL ? (TRAVEL.path.length - TRAVEL.i) : -1).catch(() => -1); if (s < 0 || s <= 14) break; await page.waitForTimeout(100); }
      await measure('walk_to_town', async () => { for (let i = 0; i < 200; i++) { const o = await fr.evaluate(() => !!(LOOP.open && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (o) return 'door'; await page.waitForTimeout(50); } return 'no door'; }, 3000);
      const wm = await (settle() ? settle().evaluate(() => BohemiaSettlement._warm ? BohemiaSettlement._warm() : null) : null);
      console.log('warm', JSON.stringify(wm), 'glass', JSON.stringify(await page.evaluate(() => window.BohemiaGlass ? BohemiaGlass.stats() : null)));
      await measure('walk_town_to_map', inCity('loopClose(); "left"'), 2500);
      await page.waitForTimeout(1500);
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify({ profile: PROFILE, throttle: THROTTLE, alpha: ALPHA, old: OLD, at: new Date().toISOString(), results, errs: errs.slice(0, 10) }, null, 1));
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
}
main();
