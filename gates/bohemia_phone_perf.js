#!/usr/bin/env node
/* ============================================================================
   BOHEMIA PHONE PERF — THE INSTRUMENT (9/5/26, PLUMBER lane, [sixty fps])

   Paolo 9/5: "we can have a permanent pipe fixer always working ... helping make
   the game as slimmest it can be, fastest it can be, 60 fps."

   THE JOB SAID: "Write the numbers before touching anything." This file is how
   the numbers get taken. It changes nothing about the game; it opens the game on
   a phone-shaped browser, walks it, fights in it, and writes down what it cost.

   WHY IT EXISTS AT ALL. Of ~485 gates in this repo, exactly one measured
   anything about speed (frame_budget_gate, 8/15, redraws per touch move) and
   NOTHING had ever measured the three numbers a player actually feels:

       how long from tapping the link to being able to walk
       how many frames a second the walk gets
       how many frames a second the fight gets

   VAMILY 9/4 wrote it down plainly: "Frame rate, load time and size on a real
   phone have NEVER been measured (dispatch item 7, unowned since 8/25)."

   HOW IT MEASURES, AND EVERY CHOICE IS ARGUABLE SO EVERY CHOICE IS WRITTEN DOWN:

   1. OVER HTTP, GZIPPED, NOT file://. The page he taps arrives from GitHub Pages
      over a network, compressed. A file:// number is a number about a disk and
      would flatter the load time by the entire transfer. So this serves the repo
      from a local server that gzips exactly the extensions Pages does, and the
      run can be throttled to a phone network.

   2. A PHONE-SHAPED BROWSER: 390x844 at devicePixelRatio 3 with touch, which is
      the iPhone profile the rest of this repo's gates already use, and EVERY
      input is a real touch event through CDP. A click() on a pad button proves
      nothing about a thumb.

   3. CPU THROTTLING, AND WHAT IT IS AND IS NOT. Chromium can slow its main
      thread by a fixed factor (Emulation.setCPUThrottlingRate). 4x is the
      industry stand-in for a mid-tier phone against a desktop-class core, and it
      is what Lighthouse's mobile preset uses. IT IS A STAND-IN. It slows script
      and layout; it does not reproduce a phone's GPU, its memory bandwidth, its
      thermal throttle or its browser. A number here is a floor on the trouble,
      never a substitute for the real device.
      SO THIS FILE NEVER SAYS "ON A PHONE" ABOUT A NUMBER IT DID NOT TAKE ON ONE.
      It records the host, the throttle and the shape of the emulation with every
      figure, and the record it writes says out loud which line still owes a real
      handset.

   4. FRAMES ARE COUNTED AT THE PLACE THAT PAINTS, NOT AT A STOPWATCH OUTSIDE.
      The walked city drives its own animation: a 500ms metronome (BEAT, the
      120 BPM law) arms animate(), which is a requestAnimationFrame chain calling
      render() until the beat is out. So the honest measure of "frame rate
      walking" is render() calls per second WHILE A DIRECTION IS HELD, taken
      inside the page, with the timestamp of every call.

   5. AND AGAINST A CEILING, WHICH IS THE PART THAT MAKES IT TRAVEL. An absolute
      fps is a fact about the machine that took it: headless Chromium in a
      container does not necessarily hand out 60 rAF callbacks a second even to
      an empty page. So every run also measures the EMPTY rAF RATE on the same
      page in the same second, and reports the ratio. "The walk holds 96% of the
      frames this browser was willing to give" is a claim that survives moving to
      another machine; "43 fps" is not.

   6. BATTERY IS NOT GUESSED. Ten minutes of battery on a real handset cannot be
      taken from a container and this file does not pretend otherwise. What it
      CAN take is the thing that drains the battery: main-thread CPU time, read
      from Chromium's own Performance.getMetrics (TaskDuration), over a fixed
      window of standing still and a fixed window of walking. That is reported as
      CPU seconds per wall second, and projected over ten minutes as CPU-minutes.
      The mAh number stays owed, and the record says so.

   USAGE
     node gates/bohemia_phone_perf.js                    # both pages, 1x and 4x
     node gates/bohemia_phone_perf.js --page alpha       # one page
     node gates/bohemia_phone_perf.js --cpu 4            # one throttle
     node gates/bohemia_phone_perf.js --net slow4g       # throttle the network too
     node gates/bohemia_phone_perf.js --battery          # add the 30s CPU windows
     node gates/bohemia_phone_perf.js --json out.json    # write the numbers

   It is ALSO a library: gates/fps_on_a_phone_gate.js imports bootToPlay() and
   walkSample() so the gate and the instrument can never measure two different
   things by drifting apart.
   ========================================================================== */
'use strict';

const path = require('path');
const fs = require('fs');
const http = require('http');
const zlib = require('zlib');

const ROOT = path.dirname(__dirname);

/* the phone. same profile the rest of the gates use, so numbers compare. */
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3,
                hasTouch: true, isMobile: true, serviceWorkers: 'block' };

/* Lighthouse's mobile network preset, which is the one everybody quotes when
   they say "slow 4G": 1.6 Mbit down, 750 kbit up, 150ms round trip. */
const NETS = {
  none:   null,
  slow4g: { offline: false, downloadThroughput: 1.6 * 1024 * 1024 / 8,
            uploadThroughput: 750 * 1024 / 8, latency: 150 },
  fast4g: { offline: false, downloadThroughput: 9 * 1024 * 1024 / 8,
            uploadThroughput: 1.5 * 1024 * 1024 / 8, latency: 60 }
};

const PAGES = {
  alpha: 'slices/BOHEMIA_ALPHA_0_9.html',
  demo:  'slices/BOHEMIA_DEMO.html'
};

function requirePlaywright() {
  for (const g of ['/opt/node22/lib/node_modules', '/usr/lib/node_modules',
                   '/usr/local/lib/node_modules']) {
    try { return require(path.join(g, 'playwright')); } catch (_e) {}
  }
  return require('playwright');
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---- THE SERVER --------------------------------------------------------- */
/* Pages compresses text and does not compress images. So does this. Anything
   else and the transfer number is fiction. */
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json',
               '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css',
               '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
               '.txt': 'text/plain', '.wav': 'audio/wav', '.mp3': 'audio/mpeg' };
const TEXTY = /\.(html|js|json|css|webmanifest|txt|svg)$/;

/* THE SERVER MUST NOT BE THE SLOW THING. The first draft gzipped 4.6 MB and
   3.7 MB from scratch on every single request, on the same box as the browser,
   and it showed: two runs of the same page measured 2.4s and 13.9s to reach the
   walked world. That spread was the compressor, not the game. Bodies are built
   once and held, so what is being timed is the download and the page. */
const CACHE = new Map();
function bodyFor(f, gz) {
  const k = f + '|' + (gz ? 'z' : 'r');
  if (!CACHE.has(k)) {
    const raw = fs.readFileSync(f);
    CACHE.set(k, gz ? zlib.gzipSync(raw, { level: 6 }) : raw);
  }
  return CACHE.get(k);
}

function startServer() {
  return new Promise(resolve => {
    const srv = http.createServer((rq, rs) => {
      let u;
      try { u = decodeURIComponent(rq.url.split('?')[0]); } catch (_e) { u = rq.url; }
      const f = path.normalize(path.join(ROOT, u));
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
        rs.statusCode = 404; rs.end('not here'); return;
      }
      const ext = path.extname(f);
      const gz = TEXTY.test(ext) && /gzip/.test(rq.headers['accept-encoding'] || '');
      const body = bodyFor(f, gz);
      rs.setHeader('content-type', MIME[ext] || 'application/octet-stream');
      if (gz) rs.setHeader('content-encoding', 'gzip');
      rs.setHeader('content-length', body.length);
      rs.end(body);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

/* ---- THE WITNESS INSIDE THE PAGE ---------------------------------------- *
   THE PROBE CANNOT TIME THE JAM FROM OUTSIDE IT. Measured, and this is the third
   and last version of this timing: after the walked world reported itself ready
   at 2.78s, the very next evaluate -- one getImageData on a 96x96 corner -- took
   NINE POINT SIX EIGHT SECONDS to come back, and when it did the canvas had
   9,216 lit pixels. The city had been painted the whole time. One continuous
   main-thread task, roughly ten seconds long, had the renderer to itself and
   nothing else could run: not the game's own metronome, not a thumb, not a
   question from node. THAT BLOCK IS THE REAL FINDING, and every version of this
   timing that asks the page a question while it is happening measures the block
   and calls it the game.

   So the milestones are recorded BY A WITNESS INSIDE EACH FRAME, on that frame's
   own clock, and only read out afterwards when the thread is free again:
     - when a canvas first has real pixels in it
     - when a held direction first moves the person
     - every long task the browser reports, with its start and its length
   performance.timeOrigin turns each frame's clock into wall time, so numbers
   from the shell and from the city frame land on one timeline. Probe latency
   stops mattering entirely, which is the only way any of these numbers can be
   trusted while the thread is jammed.                                          */
const WITNESS = `(() => {
  if (window.__BOH_W) return;
  const W = { origin: performance.timeOrigin, painted: null, firstStep: null,
              watchStep: false, hx0: null, hy0: null, longtasks: [], beatTimers: [] };
  window.__BOH_W = W;
  try {
    new PerformanceObserver(l => {
      for (const e of l.getEntries()) W.longtasks.push([Math.round(e.startTime), Math.round(e.duration)]);
    }).observe({ entryTypes: ['longtask'] });
  } catch (e) {}
  /* ---- THE BEAT, WATCHED WHERE IT ACTUALLY FIRES -------------------------
     THE 120 BPM LAW IS THE OLDEST MECHANICAL LAW IN THIS REPO AND NOTHING HAS
     EVER CHECKED THAT THE BEAT LANDS ON TIME. Every gate that touches it checks
     that the number 500 appears, or that a step happened -- not that the step
     happened WHEN IT WAS SUPPOSED TO. A metronome is a setInterval, and a
     setInterval on a blocked main thread does not fire late by a little: it
     fires when the thread is free, however long that takes, and then the game
     is playing to a beat the music is no longer on.
     So the witness wraps setInterval before any page script runs and records
     the real firing times of anything registered at roughly a beat (400-600ms,
     which is 100 to 150 BPM and cannot catch a UI ticker at 2s or a poll at
     100ms). It CALLS THROUGH to the original callback untouched -- this observes
     the beat, it does not change it. */
  try {
    const realSI = window.setInterval;
    window.setInterval = function (fn, delay) {
      if (typeof fn === 'function' && delay >= 400 && delay <= 600) {
        const slot = { delay: delay, t: [] };
        W.beatTimers.push(slot);
        const wrapped = function () {
          if (slot.t.length < 4000) slot.t.push(performance.now());
          return fn.apply(this, arguments);
        };
        return realSI.call(window, wrapped, delay);
      }
      return realSI.apply(window, arguments);
    };
  } catch (e) {}

  const tick = () => {
    try {
      if (W.painted === null) {
        const c = document.querySelector('#stage canvas') || document.querySelector('canvas');
        if (c && c.width) {
          const d = c.getContext('2d').getImageData(0, 0, Math.min(c.width, 64), Math.min(c.height, 64)).data;
          let lit = 0;
          for (let i = 3; i < d.length; i += 4) if (d[i] > 0) lit++;
          if (lit > 500) W.painted = performance.now();
        }
      }
      if (W.watchStep && W.firstStep === null && typeof hx !== 'undefined') {
        if (hx !== W.hx0 || hy !== W.hy0) W.firstStep = performance.now();
      }
      /* 9/28 (RUN, rule 38c): on the demo's map the first play is the PARTY moving, not
         his feet -- the city is crossed on the map by a tap and nowhere else. */
      if (W.watchStep && W.firstStep === null && W.cx0 != null && typeof city !== 'undefined') {
        if (city.x !== W.cx0 || city.y !== W.cy0) W.firstStep = performance.now();
      }
    } catch (e) {}
  };
  setInterval(tick, 60);
})()`;

/* HOW THE MILESTONES ARE TIMED, AND IT TOOK THREE GOES TO GET AN HONEST NUMBER.
   This is the part of the file most likely to lie, so the whole story stays.

   waitForFunction POLLS INSIDE THE PAGE, AND THE PAGE IS THE THING THAT IS JAMMED.
   Playwright's default is requestAnimationFrame polling; the entire subject of
   this file is that the walked city's rAF is starved while 19.4 MB of sprite
   banks download and bake on the same main thread. So the milestone did not fire
   when its condition became true, it fired when the starvation let up. Measured:
   PAINTED at 14.4s, first step at 18.5s.
   SWITCHING TO TIMER POLLING ({polling:120}) BARELY HELPED -- 11.7s -- because a
   setTimeout chain inside the page is queued behind the same long tasks.
   A SCREENSHOT SETTLED IT. At 2.0 seconds the demo shows the city, the character,
   the eight-way pad and the day card, all drawn. The game was never that slow;
   the instrument was watching through the jam it was trying to measure, and would
   have published a first-play number SIX TIMES too big.
   SO THE POLL LIVES OUT HERE, in node, one evaluate at a time across CDP: it is
   scheduled as a fresh task rather than waiting its turn in the page's own timer
   queue, and measured against the screenshot it agrees -- MODE human, eight pad
   buttons and a painted canvas, all at 2.8s.
   THE LESSON, which is this repo's oldest one: a measurement taken through the
   thing being measured is not a measurement. */
async function pollUntil(target, fn, timeoutMs, stepMs) {
  const t0 = Date.now();
  const step = stepMs || 100;
  while (Date.now() - t0 < timeoutMs) {
    let v = null;
    try { v = await target.evaluate(fn); } catch (_e) { v = null; }
    if (v) return Date.now() - t0;
    await sleep(step);
  }
  throw new Error('timed out after ' + timeoutMs + 'ms waiting for a boot milestone');
}

/* ---- BOOT TO THE FIRST STEP --------------------------------------------- *
   TIME TO FIRST PLAY is not "the page loaded" and it is not "a canvas appeared".
   It is the moment a thumb pressing a direction MOVES THE PERSON. Everything
   before that is a stranger looking at a screen wondering whether it is broken.
   Milestones are kept separately because the gap between them is the diagnosis:
   a slow door is a download problem, a slow world is a parse problem, a slow
   first step is a card in the way.                                           */
async function bootToPlay(page, base, pageFile, log, opts) {
  const say = log || (() => {});
  const M = {};
  const t0 = Date.now();
  const at = () => Date.now() - t0;

  await page.goto(base + '/' + pageFile, { waitUntil: 'domcontentloaded' });
  await require(require('path').join(__dirname, '..', 'tools', 'bohemia_open_the_game.js')).openTheGame(page).catch(() => false);   /* RUN EIGHT 12/7, rule 579: the alpha opens on VOTE; its game waits for RUN */
  M.dom = at();

  /* the front door: his logo, and the first thing tappable */
  await pollUntil(page, () => {
    const f = document.getElementById('front');
    return !!(f && getComputedStyle(f).display !== 'none');
  }, 120000);
  M.door = at();

  const box = await page.evaluate(() => {
    const r = document.getElementById('front').getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  await page.touchscreen.tap(box.x, box.y);
  M.tapped = at();

  /* the walked city is an IFRAME (BOHEMIA_CITY_WORLD.html), which is the whole
     reason the shell's own byte count is only half the load story. */
  let fr = null;
  for (let i = 0; i < 400 && !fr; i++) {
    await sleep(100);
    fr = page.frames().find(f => /CITY_WORLD/.test(f.url()));
  }
  if (!fr) throw new Error('the walked city frame never appeared');

  /* MODE and the pad are declared with let/const at the top of that document, so
     they are NOT properties of contentWindow -- they can only be read from
     inside the frame by bare name. Reading them through the parent returns
     undefined forever, which is a 90-second timeout that looks like a hang. */
  /* 9/28 (RUN, rule 38b/c, [no city walk]): THE DEMO OPENS ON THE MAP. The world is ready
     when the walked street has its pad (the alpha, and anything still booting a street) OR
     when the demo has put the map up; waiting for MODE human on the demo now waits forever. */
  await pollUntil(fr, () =>
    typeof MODE !== 'undefined' && (
      (MODE === 'human' && document.querySelectorAll('.pb').length === 8) ||
      (MODE === 'city' && typeof DEMO_ON_MAP !== 'undefined' && DEMO_ON_MAP === true)), 120000);
  M.world = at();
  M.onMap = await fr.evaluate(() => MODE === 'city');
  /* WHAT HAD TO ARRIVE BEFORE ANYTHING WAS ON SCREEN. This is the stable load
     number; "bytes before you can MOVE" is much larger and much noisier, because
     it counts whatever the late loader managed to pull during the jam. */
  if (opts && typeof opts.bytesNow === 'function') M.bytesAtWorldReady = opts.bytesNow();

  /* ---- THE THUMB GOES DOWN THE MOMENT THERE IS A PAD TO PRESS ------------ *
     AND THE ORDER HERE IS THE WHOLE MEASUREMENT. An earlier version tidied up
     first -- cleared the card, read the pad's coordinates, checked the state --
     and only then pressed. Every one of those steps is a question for the page,
     every question queues behind the jam, and so the touch was not dispatched
     until the jam was over. That measures the jam and calls it the game.
     A person does not wait politely. They see arrows and they press them. So the
     pad's coordinates are read the instant the pad exists (the thread is free at
     that moment, which is how the world-ready poll just answered), and from then
     on this only presses and waits -- the witness inside the page records when
     the person actually moved, on the page's own clock, and it is read out
     whenever the thread is free again. */
  /* A PICTURE, TAKEN THE INSTANT THE WORLD SAYS IT IS READY, and taken through
     the compositor rather than through the page: page.screenshot() keeps
     answering while the main thread is blocked solid, which is how this round
     found out the city is fully drawn long before anything inside the page can
     say so. The witness's paint mark below is therefore "when the witness could
     first CONFIRM paint", not "when it painted" -- the picture is the honest
     answer to the second question and it is saved beside the record. */
  if (opts && opts.shotPath) {
    try { await page.screenshot({ path: opts.shotPath }); M.screenshotAt = at(); }
    catch (_e) {}
  }

  const pad = M.onMap ? await mapPoint(page, fr) : await padPoints(page, fr);
  const cdp = page.__cdp;
  await fr.evaluate(() => { const W = window.__BOH_W;
    W.hx0 = (typeof hx !== 'undefined') ? hx : null;
    W.hy0 = (typeof hy !== 'undefined') ? hy : null;
    W.cx0 = (typeof city !== 'undefined' && MODE === 'city') ? city.x : null;
    W.cy0 = (typeof city !== 'undefined' && MODE === 'city') ? city.y : null;
    W.firstStep = null; W.watchStep = true; });
  M.padReady = at();
  if (M.onMap) {
    /* ON THE MAP A PERSON TAPS WHERE THEY WANT TO GO, once, and waits to see the party move.
       A second tap would STOP the journey (volume 01's right-click), so this only taps
       again if nothing has moved after two seconds -- the thumb that got nothing. */
    let movedOnMap = false;
    await touchDown(cdp, pad.up); await sleep(90); await touchUp(cdp);
    for (let i = 0; i < 200 && !movedOnMap; i++) {
      await sleep(150);
      movedOnMap = await fr.evaluate(() => !!(window.__BOH_W && window.__BOH_W.firstStep !== null))
        .catch(() => false);
      if (!movedOnMap && i % 14 === 13) { await touchDown(cdp, pad.up); await sleep(90); await touchUp(cdp); }
    }
  } else {

  /* THE FIRST PRESS IS SPENT ON THE CARD, and that is not a guess. On boot
     #daycard is inset:0 over the whole walked surface: the browser's own hit
     test returns the CARD for all eight direction buttons, so the first thumb
     press lands on the card's backdrop and dismisses it instead of walking.
     This presses like a person: a press, then a held press, then more, until
     somebody moves. */
  await touchDown(cdp, pad.up); await sleep(120); await touchUp(cdp);
  await touchDown(cdp, pad.up);
  let stepped = false;
  for (let i = 0; i < 200 && !stepped; i++) {
    await sleep(150);
    stepped = await fr.evaluate(() => !!(window.__BOH_W && window.__BOH_W.firstStep !== null))
      .catch(() => false);
    if (!stepped && i % 8 === 7) {          /* re-press: a thumb that gets nothing tries again */
      await touchUp(cdp); await sleep(80); await touchDown(cdp, pad.up);
    }
  }
  await touchUp(cdp);
  }
  M.firstStepSeenAt = at();

  /* ---- put every witness mark on one wall clock ------------------------- */
  const W = await fr.evaluate(() => ({ origin: window.__BOH_W.origin,
    painted: window.__BOH_W.painted, firstStep: window.__BOH_W.firstStep,
    longtasks: window.__BOH_W.longtasks.slice(0, 400) }));
  const wall = ms => (ms == null ? null : Math.round(W.origin + ms - t0));
  M.paintConfirmedMs = wall(W.painted);   /* NOT when it painted: when the witness could say so */
  M.painted = M.paintConfirmedMs;
  M.firstStep = wall(W.firstStep);
  M.movedAtAll = W.firstStep !== null;
  const lt = W.longtasks || [];
  M.blockedMsTotal = lt.reduce((a, b) => a + b[1], 0);
  M.longestBlockMs = lt.reduce((a, b) => Math.max(a, b[1]), 0);
  M.longTaskCount = lt.length;
  M.longestBlockStartedAtMs = (lt.find(x => x[1] === M.longestBlockMs) || [null])[0];
  M.cardWasInTheWay = await fr.evaluate(() => {
    const c = document.getElementById('daycard');
    return !!(c && c.classList.contains('on'));
  }).then(still => !still);   /* it was there and the presses cleared it */
  M.wayCleared = (await clearTheWay(fr)).clear;

  say('  boot: dom ' + M.dom + 'ms, door ' + M.door + 'ms, world ' + M.world +
      'ms, painted ' + M.painted + 'ms, FIRST STEP ' + M.firstStep + 'ms' +
      '   (main thread blocked ' + M.blockedMsTotal + 'ms in ' + M.longTaskCount +
      ' long tasks, worst ' + M.longestBlockMs + 'ms)');
  return { frame: fr, marks: M, pad };
}



/* ---- WAIT FOR THE PAGE TO STOP BEING BUSY -------------------------------- *
   Every unstable number in this file came from measuring a page that had not
   finished booting. The walked city's idle rAF ceiling read 21.1 fps and 61.2
   fps on two runs of the same tree, minutes apart, and the low one was taken
   while the page was still finishing deferred work after the first paint.

   So nothing is sampled until the main thread has actually gone quiet, measured
   rather than slept through: Chromium's own TaskDuration over a rolling window,
   under a threshold, or the budget runs out and the run says it never settled.
   This is the same argument as bohemia_settle.js -- wait for the condition, not
   for the clock -- applied to CPU instead of to DOM mutations.                 */
async function awaitQuiet(cdp, maxMs, thresholdPercent) {
  const t0 = Date.now();
  const th = thresholdPercent || 12;
  let last = await cpu(cdp);
  let quiet = false, seen = [];
  while (Date.now() - t0 < (maxMs || 12000)) {
    await sleep(700);
    const now = await cpu(cdp);
    const d = cpuDelta(last, now);
    last = now;
    seen.push(d.busyPercent);
    if (d.busyPercent < th) { quiet = true; break; }
  }
  return { quiet, waitedMs: Date.now() - t0, sawPercent: seen };
}

/* ---- CLEAR THE WAY ------------------------------------------------------ *
   THE WAKE CARD SITS OVER THE PAD, and it is not a one-off: #daycard is inset:0
   and it comes back (the day's news, the road card, the market). Every sample in
   this file taps a direction button, so every sample has to know the card is
   gone -- and "gone" means the browser's own hit test returns the BUTTON, not
   that a flag was cleared a second ago.

   THIS COST A WHOLE MEASUREMENT BEFORE IT WAS WRITTEN. The control run called
   cardHide() once at 2.5s, the card appeared at 3s, and the walk that followed
   reported 0 frames, 0 cells moved and a 1.2% idle main thread -- a page that
   looks perfectly healthy and a sample that measured a thumb pressing a card.
   A perf number taken through an overlay is not a slow number, it is no number.  */
async function clearTheWay(target, tries) {
  for (let i = 0; i < (tries || 12); i++) {
    const state = await target.evaluate(() => {
      const b = document.querySelector('.pb');
      if (!b) return 'no pad';
      const r = b.getBoundingClientRect();
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      if (top && top.classList && top.classList.contains('pb')) return 'clear';
      try { if (typeof cardHide === 'function') cardHide(); } catch (_e) {}
      try { const c = document.getElementById('daycard'); if (c) c.classList.remove('on'); } catch (_e) {}
      return top ? ((top.id || top.className || top.tagName) + '') : 'nothing';
    });
    if (state === 'clear') return { clear: true, tries: i };
    await sleep(250);
  }
  return { clear: false, tries: tries || 12 };
}

/* the eight pad buttons, in PAGE coordinates (the frame is offset by the tab
   strip, and a touch is dispatched to the page, not to the frame) */
/* 9/28 (RUN, rule 38c): WHERE A THUMB TOUCHES THE DEMO'S MAP to go somewhere -- a block it
   could stand on, three to six blocks of road away, found the way the travel gate finds it.
   Returned in the pad's own shape so every caller that presses pad.up presses the map. */
async function mapPoint(page, fr) {
  const off = await page.evaluate(() => {
    const f = document.getElementById('cityFrame');
    const r = f.getBoundingClientRect(); return { x: r.x, y: r.y };
  });
  const q = await fr.evaluate(() => {
    const c = document.getElementById('cv'), r = c.getBoundingClientRect();
    const kx = (window.CVW || c.width) / r.width, ky = (window.CVH || c.height) / r.height;   /* CSS pixels: the backing store is the phone pixels on the map (10/1) */
    for (let sy = 60; sy < r.height - 60; sy += 11) for (let sx = 20; sx < r.width - 20; sx += 11) {
      const cell = CBcellAt(sx * kx, sy * ky); if (!cell || !cityWalkable(cell[0], cell[1])) continue;
      const p = cityRoute(city.x, city.y, cell[0], cell[1]);
      if (p && p.length - 1 >= 3 && p.length - 1 <= 6) return { x: r.x + sx, y: r.y + sy };
    }
    return { x: r.x + r.width * 0.3, y: r.y + r.height * 0.35 };
  });
  const P = { x: off.x + q.x, y: off.y + q.y };
  return { up: P, right: P, down: P, left: P, all: [P], map: true };
}

async function padPoints(page, fr) {
  const off = await page.evaluate(() => {
    const f = document.getElementById('cityFrame');
    const r = f.getBoundingClientRect(); return { x: r.x, y: r.y };
  });
  const b = await fr.evaluate(() => [...document.querySelectorAll('.pb')].map(e => {
    const r = e.getBoundingClientRect();
    return { ch: e.textContent, x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }));
  const P = i => ({ x: off.x + b[i].x, y: off.y + b[i].y });
  return { up: P(0), right: P(2), down: P(4), left: P(6), all: b.map((_, i) => P(i)) };
}

const touchDown = (cdp, p) => cdp.send('Input.dispatchTouchEvent',
  { type: 'touchStart', touchPoints: [{ x: p.x, y: p.y, id: 1 }] });
const touchMove = (cdp, p) => cdp.send('Input.dispatchTouchEvent',
  { type: 'touchMove', touchPoints: [{ x: p.x, y: p.y, id: 1 }] });
const touchUp = cdp => cdp.send('Input.dispatchTouchEvent',
  { type: 'touchEnd', touchPoints: [] });

/* ---- THE FRAME PROBE ---------------------------------------------------- *
   Wraps render() where it is declared and records the timestamp and cost of
   every call. It is a counter around the real function: nothing is skipped,
   nothing is queued, the page draws exactly what it would have drawn.        */
const PROBE = `(() => {
  if (window.__PP) { window.__PP.t = []; window.__PP.ms = []; return 'again'; }
  const P = { t: [], ms: [] };
  const o = window.render;
  if (typeof o !== 'function') return 'no render';
  window.render = function () {
    const a = performance.now();
    const v = o.apply(this, arguments);
    P.t.push(a); P.ms.push(performance.now() - a);
    return v;
  };
  window.__PP = P;
  return 'installed';
})()`;

/* THE CEILING, AND IT HAS TO PAINT. This is what makes an fps number portable:
   the game's rate is only meaningful as a fraction of the rate this browser was
   handing out at all.

   AN EMPTY rAF CHAIN IS NOT THAT RATE, and measuring one is the second mistake
   this file made. Chromium drives requestAnimationFrame off the compositor's
   BeginFrame, and a callback chain that paints NOTHING produces no damage, so
   headless hands it frames lazily: measured 14.9 fps for an empty chain on the
   same document, in the same second, in which the walk was drawing 59.2. The
   walk then scored 397% OF THE CEILING -- an impossible number that is really
   just a broken denominator, reported twice before it was chased down.
   So the ceiling loop DRAWS: one pixel into a real on-screen canvas per frame,
   which is the cheapest thing that still counts as damage. Cheap enough that
   the number is the browser's cadence and not the drawing's cost, real enough
   that the browser has a reason to keep giving frames. */
async function rafCeiling(fr, ms) {
  return fr.evaluate(w => new Promise(res => {
    const c = document.querySelector('#stage canvas') || document.querySelector('canvas');
    const g = c ? c.getContext('2d') : null;
    let n = 0; const t0 = performance.now();
    const step = () => {
      n++;
      if (g) { g.fillStyle = (n & 1) ? 'rgba(0,0,0,0.004)' : 'rgba(255,255,255,0.004)'; g.fillRect(0, 0, 1, 1); }
      if (performance.now() - t0 >= w) res({ frames: n, ms: +(performance.now() - t0).toFixed(1), painted: !!g });
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), ms);
}

function stats(list) {
  if (!list.length) return { n: 0 };
  const s = [...list].sort((a, b) => a - b);
  const q = p => s[Math.min(s.length - 1, Math.floor(p * s.length))];
  return { n: s.length, min: +s[0].toFixed(2), med: +q(0.5).toFixed(2),
           p95: +q(0.95).toFixed(2), max: +s[s.length - 1].toFixed(2),
           mean: +(s.reduce((a, b) => a + b, 0) / s.length).toFixed(2) };
}

/* ---- THE YARDSTICK: HOW FAST IS THIS BOX, RIGHT NOW ---------------------- *
   A TIME BUDGET WITHOUT ONE OF THESE IS A GATE THAT GOES RED ON A BUSY AFTERNOON.
   Measured, on one tree, this session: the demo reached its first step in 14.1 s
   while the box was quiet and 19.9 s an hour later while it was not. Nothing in
   the game changed. A budget pinned at 19.5 s would have failed the second run
   and been switched off by whoever met it, which is the exact death this whole
   pair of files keeps arguing about.

   The empty-page rAF ceiling already answers "can this browser paint at 60?" and
   it stays at 60.x whatever else is happening, because vsync is not contended.
   IT CANNOT SEE CPU CONTENTION AT ALL. So this is the other half: a fixed lump of
   integer work, no allocation, no I/O, no DOM, run in the page and timed. Same
   work every time, so the only thing that can move the number is the machine.

   The budget records the yardstick it was set against, and the gate scales its
   TIME lines by the ratio -- so "18 seconds on a box running 1.4x slow" is judged
   as the 13 seconds it really is. The scale is clamped, because a yardstick is a
   correction and must never become an excuse: past 3x this stops being a busy
   afternoon and starts being a machine that cannot judge a frame rate.          */
async function cpuYardstick(target, reps) {
  const runs = [];
  for (let i = 0; i < (reps || 5); i++) {
    const ms = await target.evaluate(() => {
      const t0 = performance.now();
      let x = 12345;
      for (let i = 0; i < 4000000; i++) { x = (x * 1103515245 + 12345) & 0x7fffffff; }
      return { ms: performance.now() - t0, sink: x };
    }).catch(() => null);
    if (ms) runs.push(ms.ms);
    await sleep(30);
  }
  if (!runs.length) return null;
  const st = stats(runs);
  /* the MEDIAN, not the mean: one scheduling hiccup in five should not move it */
  return { ms: st.med, spread: [st.min, st.max], samples: runs.length };
}

/* ---- WAS THE BEAT ON TIME? ---------------------------------------------- *
   Reads what the witness recorded and turns it into the only question the 120
   BPM law actually asks: did the beat land when it was due? A beat is 500ms
   (BEAT = 500 in the walked city, and the law is 120 BPM everywhere). LATE is
   measured in whole beats missed, because that is what a player hears: a beat
   90ms late is a wobble, a beat 500ms late is a beat that never happened.      */
async function beatCheck(target, windowMs) {
  const before = await target.evaluate(() => {
    const W = window.__BOH_W;
    if (!W) return null;
    return W.beatTimers.map(s => ({ delay: s.delay, n: s.t.length }));
  }).catch(() => null);
  if (!before) return { watched: false, why: 'no witness in this frame' };
  /* windowMs 0 means "read what the witness already has", which is how the boot
     window gets measured -- nobody can open a fresh window on a jam that is over */
  if (windowMs > 0) await sleep(windowMs);
  const r = await target.evaluate(() => {
    const W = window.__BOH_W;
    return W.beatTimers.map(s => ({ delay: s.delay, t: s.t.slice(-400) }));
  }).catch(() => null);
  if (!r || !r.length) return { watched: false, why: 'nothing registered at beat cadence' };
  /* PICK THE METRONOME BY ITS PERIOD, NOT BY HOW BUSY IT IS. The first draft took
     the busiest timer in the 400-600ms band and got a 400ms UI ticker (tpVis /
     reportChrome), then reported "median gap 400ms, due 400ms" as if the beat
     were perfect -- a green light measured off the wrong clock. BEAT = 500 under
     the 120 BPM law, so the metronome is the 500ms timer; only if there is none
     does this fall back to the busiest in the band, and it says which it used. */
  const exact = r.filter(x => x.delay === 500);
  const pool = exact.length ? exact : r;
  const m = pool.slice().sort((a, b) => b.t.length - a.t.length)[0];
  const pickedBy = exact.length ? 'its 500ms period (the 120 BPM beat)'
                                : 'being the busiest timer in the 400-600ms band -- NO 500ms TIMER EXISTS HERE';
  const gaps = [];
  for (let i = 1; i < m.t.length; i++) gaps.push(m.t[i] - m.t[i - 1]);
  if (!gaps.length) return { watched: false, why: 'the beat never fired in the window' };
  const g = stats(gaps);
  const due = m.delay;
  return {
    watched: true, beatMs: due, fires: m.t.length, timersAtBeatCadence: r.length,
    pickedBy: pickedBy, allDelays: r.map(x => x.delay),
    gapMs: g,
    /* a beat is LATE when it lands more than a tenth of a beat after it was due;
       it is a MISSED BEAT when the gap swallowed a whole beat or more */
    latePercent: +(100 * gaps.filter(x => x > due * 1.1).length / gaps.length).toFixed(1),
    missedBeatPercent: +(100 * gaps.filter(x => x >= due * 2).length / gaps.length).toFixed(1),
    worstGapMs: g.max, worstBeatsSwallowed: +(g.max / due).toFixed(1)
  };
}

/* ---- WALK ---------------------------------------------------------------- *
   Hold one direction for holdMs. Count the paints. The metronome is 500ms, so a
   6s hold is twelve beats, twelve step animations, and every frame of them.    */
async function walkSample(page, fr, pad, holdMs, dir) {
  /* WHICH WAY HE WALKS, AND WHY IT IS AN ARGUMENT NOW (9/18, PLUMBER, row [sixty fps]).
     Every walk in this file pressed pad.up, including the settled one that runs AFTER a
     sixty-second first-minute walk in the same direction. So by the time the settled
     sample started, the player had been walking north for over a minute and was against
     something. Reproduced on demand, one boot each, everything else identical:

         skipFirstMinute = true    settled walk   60.0 fps   363 renders   110 cells
         skipFirstMinute = false   settled walk    8.8 fps    55 renders     3 cells

     8.8 is the number the record has been carrying, and the gate -- which skips the
     first-minute walk -- read 55.8 off the same tree. THAT IS THE WHOLE 6.3x
     DISAGREEMENT, and neither number was about the game's speed: the good-bursts rate
     was 60.2 in BOTH runs. The game drew at sixty the entire time. One player was
     walking and the other was pressed against a wall.
     The direction defaults to 'up', so every existing caller behaves exactly as before. */
  const cdp = page.__cdp;
  const at = pad[dir || 'up'] || pad.up;
  const way = await clearTheWay(fr);
  await fr.evaluate(PROBE);
  await fr.evaluate(() => { window.__PP.t = []; window.__PP.ms = []; });
  const before = await fr.evaluate(() => [hx, hy]);
  const t0 = Date.now();
  await touchDown(cdp, at);
  /* a held thumb is not perfectly still; a move every beat keeps the hold alive
     the way a real one does and never leaves the button */
  while (Date.now() - t0 < holdMs) {
    await sleep(250);
    await touchMove(cdp, { x: at.x + (Math.random() * 2 - 1), y: at.y + (Math.random() * 2 - 1) });
  }
  await touchUp(cdp);
  const wall = Date.now() - t0;
  const r = await fr.evaluate(() => {
    const P = window.__PP;
    const gaps = [];
    for (let i = 1; i < P.t.length; i++) gaps.push(P.t[i] - P.t[i - 1]);
    return { renders: P.t.length, cost: P.ms.slice(), gaps,
             costTotal: +P.ms.reduce((a, b) => a + b, 0).toFixed(1),
             span: P.t.length > 1 ? P.t[P.t.length - 1] - P.t[0] : 0 };
  });
  const after = await fr.evaluate(() => [hx, hy]);
  const moved = after[0] !== before[0] || after[1] !== before[1];
  const cells = Math.abs(after[0] - before[0]) + Math.abs(after[1] - before[1]);
  /* frames that belong to an animation, not the gap between two beats: an
     interval longer than a third of a beat is the page resting, not a slow
     frame, and folding rests into an fps number is how a still page scores 2 fps */
  const inAnim = r.gaps.filter(g => g <= 166);
  const fps = r.span > 0 ? +(r.renders / (r.span / 1000)).toFixed(1) : 0;
  const animFps = inAnim.length ? +(1000 / stats(inAnim).med).toFixed(1) : 0;
  /* A SAMPLE THAT DID NOT MOVE IS NOT A SLOW SAMPLE, IT IS A BROKEN ONE. That rule was
     already here and it was already right. WHAT WAS WRONG WAS THE THRESHOLD: it asked
     "did he move AT ALL", and one cell passed. Measured 9/18, same tree, same hold:

         a walking player      110 to 123 cells in 6 s     about 19 cells a second
         a stuck player          3 cells in 6 s            about 0.5 a second

     Both said moved:true, and the stuck one was reported as a frame rate of 8.8 fps.
     THE FLOOR IS TWO CELLS PER SECOND OF HOLD: ten times under a healthy walk and four
     times over a stuck one, so it cannot bite an ordinary sample and cannot miss a
     player pressed against a wall. An invalid sample is excluded from every band by
     the code that reads this, and it carries WHY in its own body rather than leaving
     the next reader to wonder why a number vanished. */
  const CELLS_PER_SECOND_FLOOR = 2;
  const needCells = Math.max(1, Math.round(CELLS_PER_SECOND_FLOOR * wall / 1000));
  const kept = cells >= needCells;
  return {
    heldMs: wall, moved, cells, wayCleared: way.clear, direction: dir || 'up',
    cellsPerSecond: +(cells / Math.max(0.001, wall / 1000)).toFixed(1),
    cellsNeeded: needCells,
    invalidBecause: !(moved && r.renders > 0) ? 'nobody moved and nothing rendered'
      : !kept ? 'the player covered ' + cells + ' cell(s) in ' + (wall / 1000).toFixed(1)
        + ' s, under the ' + needCells + ' this hold needs. He is against something, so '
        + 'this is a STUCK sample and not a slow one. The rate the page actually drew at '
        + 'while it was drawing is ' + animFps + ' fps.'
      : null,
    valid: moved && r.renders > 0 && kept,
    renders: r.renders,
    rendersPerSecond: +(r.renders / (wall / 1000)).toFixed(1),
    fpsOverTheWholeHold: fps,
    fpsWhileAnimating: animFps,
    frameGapMs: stats(inAnim),
    renderCostMs: stats(r.cost),
    /* WHERE THE MAIN THREAD ACTUALLY WENT. Painting and "everything else" are
       different problems with different owners, and one number cannot tell them
       apart. Measured 9/5: the walk pinned the thread at 98% while the painting
       inside it was 180ms of 6,460 -- under 3%. The frame rate problem in this
       game is not the drawing. */
    paintingMsTotal: r.costTotal,
    framesOver16_7ms: inAnim.length ? +(100 * inAnim.filter(g => g > 16.7).length / inAnim.length).toFixed(1) : null
  };
}

/* ---- STAND STILL -------------------------------------------------------- *
   What the game costs when nobody is touching it. On a phone this is the number
   that decides whether the battery drains in a pocket.                         */
async function idleSample(fr, ms) {
  await fr.evaluate(PROBE);
  await fr.evaluate(() => { window.__PP.t = []; window.__PP.ms = []; });
  await sleep(ms);
  return fr.evaluate(w => {
    const P = window.__PP;
    return { renders: P.t.length, perSecond: +(P.t.length / (w / 1000)).toFixed(2),
             msTotal: +P.ms.reduce((a, b) => a + b, 0).toFixed(1) };
  }, ms);
}

/* ---- CPU, WHICH IS THE BATTERY ------------------------------------------ */
async function cpu(cdp) {
  const { metrics } = await cdp.send('Performance.getMetrics');
  const g = k => (metrics.find(m => m.name === k) || {}).value || 0;
  return { task: g('TaskDuration'), script: g('ScriptDuration'),
           layout: g('LayoutDuration'), recalc: g('RecalcStyleDuration'), ts: g('Timestamp') };
}
const cpuDelta = (a, b) => ({
  taskS: +(b.task - a.task).toFixed(2), scriptS: +(b.script - a.script).toFixed(2),
  layoutS: +(b.layout - a.layout).toFixed(2), wallS: +(b.ts - a.ts).toFixed(2),
  busyPercent: +(100 * (b.task - a.task) / Math.max(0.001, b.ts - a.ts)).toFixed(1)
});

/* ---- THE CONTROL, AND IT IS THE MOST IMPORTANT MEASUREMENT IN THE FILE ---- *
   The walked city is a PAGE (slices/BOHEMIA_CITY_WORLD.html) that the alpha and
   the demo both show inside an iframe. So the same city can be measured twice:
   on its own, and inside the shell he actually taps. The difference between the
   two is what the shell costs, and nothing in this repo had ever separated them.

   A SAME-ORIGIN IFRAME SHARES ITS PARENT'S MAIN THREAD. There is one renderer
   thread for the document and every same-origin frame in it, so anything the
   shell is doing is time the city cannot use to draw. That is not a theory to
   argue about, it is a number this function takes.                            */
async function measureControl(opts) {
  const { chromium } = requirePlaywright();
  const { srv, port } = await startServer();
  const base = 'http://127.0.0.1:' + port;
  const browser = await chromium.launch();
  const out = { page: 'city-world-alone', file: 'slices/BOHEMIA_CITY_WORLD.html',
                cpuThrottle: opts.cpu, host: hostFacts() };
  try {
    const ctx = await browser.newContext(PHONE);
    await ctx.addInitScript(WITNESS);
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    page.__cdp = cdp;
    await cdp.send('Performance.enable');
    if (opts.cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: opts.cpu });

    const t0 = Date.now();
    await page.goto(base + '/slices/BOHEMIA_CITY_WORLD.html', { waitUntil: 'domcontentloaded' });
    await pollUntil(page, () =>
      typeof MODE !== 'undefined' && MODE === 'human' &&
      document.querySelectorAll('.pb').length === 8, 120000);
    out.readyMs = Date.now() - t0;
    out.settled = await awaitQuiet(cdp, 15000);
    out.wayCleared = await clearTheWay(page.mainFrame());

    /* AND A BLANK PAGE IN THE SAME BROWSER IN THE SAME RUN, so "the machine can
       do 60" is a measurement rather than an assumption. Without this line an
       fps number has no scale at all: 20 fps could be a slow game or a slow box
       and there would be no way to tell them apart. */
    const blank = await ctx.newPage();
    await blank.setContent('<canvas id=c width=390 height=800 style="width:390px;height:800px"></canvas>');
    const bc = await rafCeiling(blank.mainFrame(), 1500);
    out.emptyPageCeilingFps = +(bc.frames / (bc.ms / 1000)).toFixed(1);
    await blank.close();
    await page.bringToFront();
    await sleep(400);

    const c = await rafCeiling(page.mainFrame(), 1500);
    out.idleCeilingFps = +(c.frames / (c.ms / 1000)).toFixed(1);
    out.cpuYardstick = await cpuYardstick(page.mainFrame(), 5);

    const i0 = await cpu(cdp); await sleep(3000); const i1 = await cpu(cdp);
    out.idleCpu = cpuDelta(i0, i1);

    const pad = await padPointsTop(page);
    const w0 = await cpu(cdp);
    out.walk = await walkSample(page, page.mainFrame(), pad, opts.holdMs);
    const w1 = await cpu(cdp);
    out.walk.cpu = cpuDelta(w0, w1);
    out.walk.cpu.paintingPercentOfBusy = out.walk.cpu.taskS > 0
      ? +(100 * (out.walk.paintingMsTotal / 1000) / out.walk.cpu.taskS).toFixed(1) : null;
    out.walk.fractionOfTheCeiling = out.emptyPageCeilingFps
      ? +(out.walk.rendersPerSecond / out.emptyPageCeilingFps).toFixed(3) : null;
  } finally {
    await browser.close();
    srv.close();
  }
  return out;
}

/* the same pad, when the city IS the page and there is no iframe offset */
async function padPointsTop(page) {
  const b = await page.evaluate(() => [...document.querySelectorAll('.pb')].map(e => {
    const r = e.getBoundingClientRect();
    return { ch: e.textContent, x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }));
  const P = i => ({ x: b[i].x, y: b[i].y });
  return { up: P(0), right: P(2), down: P(4), left: P(6), all: b.map((_, i) => P(i)) };
}

/* ---- ONE RUN ------------------------------------------------------------ */
/* ---- THE LEAN PASS ------------------------------------------------------ *
   THE ROW SAYS "THE DEMO AND THE ALPHA", AND THE GATE ONLY HELD THE DEMO.
   That is not a small omission: the alpha is the ONE LINK he taps, every turn,
   forever (the 7/18 one-link law), so the surface with no budget on it was the
   surface he actually plays. But a second full pass would push this gate from
   ~60s to ~120s in a suite that already finishes with forty-nine seconds to
   spare against its own budget, and a gate that makes the suite unrunnable
   protects nothing.

   THE FIRST TRY WAS A FULL SECOND PASS AND IT MEASURED 122 SECONDS. So there are
   two lean modes and the gate uses the smaller one:
     lean: true    skips the fight and the second ceiling  (about 55s)
     lean: 'boot'  stops after the first step and the beat  (about 20s)
   The gate uses 'boot' and runs in 75s all in. That is a real choice with a
   reason rather than a corner cut quietly: the walked city inside the alpha is
   the same file the demo pass already measures to death, and the fight is the
   same COMBAT_B64 frame in both (within 1.5 fps: 19.0 alpha, 17.8 demo), so
   re-walking and re-fighting a second surface buys almost nothing per second
   spent. What ONLY the alpha can break is its own shell, and a boot is exactly
   the measurement of that. What is skipped is printed in the gate's own output
   every run, so nobody can read a boot pass as a full one. */
async function measure(opts) {
  const { chromium } = requirePlaywright();
  const { srv, port } = await startServer();
  const base = 'http://127.0.0.1:' + port;
  const out = { page: opts.page, file: PAGES[opts.page], cpuThrottle: opts.cpu,
                net: opts.net, host: hostFacts() };
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext(PHONE);
    await ctx.addInitScript(WITNESS);
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 140)));
    let bytes = 0, requests = 0;
    const wire = [];
    page.on('response', async r => {
      requests++;
      try {
        const h = await r.allHeaders();
        const n = parseInt(h['content-length'] || '0', 10) || 0;
        bytes += n;
        wire.push({ url: r.url().replace(/^https?:\/\/[^/]+/, ''), bytes: n });
      } catch (_e) {}
    });
    const cdp = await ctx.newCDPSession(page);
    page.__cdp = cdp;
    await cdp.send('Performance.enable');
    if (opts.cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: opts.cpu });
    if (NETS[opts.net]) {
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', NETS[opts.net]);
    }

    const boot = await bootToPlay(page, base, PAGES[opts.page], opts.log,
                                  Object.assign({ bytesNow: () => bytes }, opts));
    out.firstPlay = boot.marks;
    out.transfer = { bytesToFirstPlay: bytes, requestsToFirstPlay: requests };

    /* THE CEILING IS TAKEN TWICE, AND THE FIRST DRAFT OF THIS FILE GOT IT WRONG.
       Measured once immediately after boot it read 20.9 fps -- while the page was
       still finishing its opening work -- and the walk then scored 287% OF THE
       CEILING, which is not a fast walk, it is a broken denominator. A ceiling is
       only a ceiling when the page is idle, so it is sampled after the world has
       settled AND again at the end of the run, and the higher of the two is what
       this browser was really willing to give. */
    /* ---- THE STRANGER'S FIRST WALK, TAKEN BEFORE ANYTHING IS ALLOWED TO SETTLE.
       This is the walk a person actually gets, and it is not the same walk as the
       one thirty seconds later, because the world is still arriving underneath it:
       BOHEMIA_CITY_TILES_LATE.js waits for the first painted frame and then pulls
       eight more sprite banks -- 19.4 MB gzipped, 23.9 MB of script -- one at a
       time, downloading, parsing and baking on THE SAME MAIN THREAD the walk draws
       on. The late loader is deliberate and it is the right call (its own comment
       records the measurement: shipping them as deferred tags turned a five second
       wait into twenty-nine). But it means there are two true frame rates in this
       game and only one of them is the one he lands on. Both get measured. */
    if (!opts.skipFirstMinute && opts.lean !== 'boot') {
      const c0e = await cpu(cdp);
      out.walkFirstMinute = await walkSample(page, boot.frame, boot.pad, opts.holdMs);
      const c1e = await cpu(cdp);
      out.walkFirstMinute.cpu = cpuDelta(c0e, c1e);
      out.walkFirstMinute.cpu.paintingPercentOfBusy = out.walkFirstMinute.cpu.taskS > 0
        ? +(100 * (out.walkFirstMinute.paintingMsTotal / 1000) / out.walkFirstMinute.cpu.taskS).toFixed(1) : null;
    }

    /* THE BEAT THROUGH THE BOOT, read off what the witness already recorded --
       the jam is over by now and there is no way to open a window on it after
       the fact, which is exactly why the witness records from the first line of
       the page instead of being switched on when somebody remembers to look. */
    out.beatDuringBoot = await beatCheck(boot.frame, 0);

    /* ---- lean 'boot' STOPS HERE, AND THAT IS THE WHOLE POINT OF IT. It exists
       so the gate can hold the ALPHA without doubling its own cost: measured, a
       full second surface took this gate from 60s to 122s, in a suite that
       finishes with forty-nine seconds to spare against its own budget. A gate
       that makes the suite unrunnable protects nothing.
       WHAT A BOOT PASS COVERS is exactly the alpha's own risk: the shell. The
       walked city inside it is the same file the demo pass already measured to
       death, so re-walking it in a second surface buys almost nothing per second
       spent. What it does NOT cover is named out loud by the gate rather than
       left for somebody to assume. */
    if (opts.lean === 'boot') {
      out.lean = 'boot';
      out.transfer.bytesOverTheWire = bytes;
      out.transfer.requests = requests;
      out.pageErrors = errs.slice(0, 6);
      return out;
    }

    out.lean = !!opts.lean;
    out.settledBeforeSampling = await awaitQuiet(cdp, opts.lean ? 20000 : 25000);
    out.cpuYardstick = await cpuYardstick(boot.frame, 5);
    /* the standing-still paint count and the three-second idle CPU window are
       RECORD numbers: the gate asserts neither, so it skips both and gives the
       five seconds back to a suite that has none to spare. */
    if (!opts.skipIdleWindows) out.standingStill = await idleSample(boot.frame, 2000);
    out.rafCeiling = await rafCeiling(boot.frame, 1500);
    out.rafCeiling.fps = +(out.rafCeiling.frames / (out.rafCeiling.ms / 1000)).toFixed(1);

    /* the same blank-page yardstick the control takes, in this browser, this run */
    {
      const blank = await ctx.newPage();
      await blank.setContent('<canvas id=c width=390 height=800 style="width:390px;height:800px"></canvas>');
      const bc = await rafCeiling(blank.mainFrame(), 1500);
      out.emptyPageCeilingFps = +(bc.frames / (bc.ms / 1000)).toFixed(1);
      await blank.close();
      await page.bringToFront();
      await sleep(400);
    }

    out.settled = await awaitQuiet(cdp, 15000);
    if (!opts.lean && !opts.skipIdleWindows) {
      const i0 = await cpu(cdp); await sleep(3000); const i1 = await cpu(cdp);
      out.idleCpu = cpuDelta(i0, i1); }

    out.transfer.bytesByTheSettledWalk = bytes;
    const c0 = await cpu(cdp);
    /* and the same walk once the world has stopped arriving: the steady state */
    /* AND THE SETTLED WALK GOES THE OTHER WAY, for the reason in walkSample's header:
       pressing the same direction twice measures a player who has already walked into
       something. Down is simply not-up; nothing about the compass matters, only that it
       is not the direction the first-minute walk spent sixty seconds pushing. */
    out.walk = await walkSample(page, boot.frame, boot.pad, opts.holdMs,
                                opts.skipFirstMinute ? 'up' : 'down');
    const c1 = await cpu(cdp);
    out.walk.cpu = cpuDelta(c0, c1);
    out.walk.cpu.paintingPercentOfBusy = out.walk.cpu.taskS > 0
      ? +(100 * (out.walk.paintingMsTotal / 1000) / out.walk.cpu.taskS).toFixed(1) : null;
    /* and the beat once nothing is arriving any more: the steady state */
    out.beatSettled = await beatCheck(boot.frame, 5000);

    let ceil2 = null;
    if (!opts.lean) {
      ceil2 = await rafCeiling(boot.frame, 1200);
      ceil2.fps = +(ceil2.frames / (ceil2.ms / 1000)).toFixed(1);
      out.rafCeilingAfter = ceil2;
    }
    out.rafCeiling.best = Math.max(out.rafCeiling.fps, ceil2 ? ceil2.fps : 0);
    /* AGAINST RENDERS PER SECOND, NOT AGAINST A MEDIAN GAP. The median gap said
       59.9 fps on a walk that drew 129 frames in 6.2 seconds, which is 20.7 a
       second: the distribution is bimodal -- a short burst of 16.7ms frames and
       then a long stall -- and the median lands inside the burst and reports the
       best moment of the walk as if it were the walk. Frames delivered over wall
       time is the number a thumb feels. The median is kept below as information
       because the gap between the two IS the judder. */
    /* AND THE YARDSTICK IS THE EMPTY PAGE, NOT THE GAME PAGE'S OWN IDLE CEILING.
       That in-page ceiling is itself a measurement of the game (it is throttled
       by whatever the page is still doing) and it moved 21.1 -> 61.2 between two
       runs of one tree, so dividing by it turns a stable number into an unstable
       one. An empty canvas in the same browser in the same run reads 60.x every
       single time, which is what a denominator is for. */
    out.walk.fractionOfTheCeiling = out.emptyPageCeilingFps
      ? +(out.walk.rendersPerSecond / out.emptyPageCeilingFps).toFixed(3) : null;

    if (opts.fight && !opts.lean) out.fight = await fightSample(page, boot.frame, opts).catch(
      e => ({ reached: false, why: String(e.message).slice(0, 160) }));

    if (opts.battery) {
      const b0 = await cpu(cdp);
      await sleep(opts.batteryMs);
      const b1 = await cpu(cdp);
      out.battery = { standingStill: cpuDelta(b0, b1), windowMs: opts.batteryMs };
      const b2 = await cpu(cdp);
      await walkSample(page, boot.frame, boot.pad, opts.batteryMs);
      const b3 = await cpu(cdp);
      out.battery.walking = cpuDelta(b2, b3);
      out.battery.cpuMinutesPerTenMinutesWalking =
        +(out.battery.walking.busyPercent / 100 * 10).toFixed(2);
      out.battery.note = 'CPU time is what drains a battery, and it is all a container can ' +
        'honestly report. MILLIAMP-HOURS ON A REAL HANDSET ARE STILL OWED.';
    }
    out.transfer.bytesOverTheWire = bytes;
    out.transfer.requests = requests;
    out.transfer.biggest = wire.slice().sort((a, b) => b.bytes - a.bytes).slice(0, 10);
    out.pageErrors = errs.slice(0, 6);
  } finally {
    await browser.close();
    srv.close();
  }
  return out;
}

/* ---- THE FIGHT ---------------------------------------------------------- *
   The fight lives in its own frame (COMBAT_B64, decoded into #combatFrame) and
   the walked city reaches it through cityEncounterIn, which is the same bus the
   dial speaks. This drives that door rather than opening the COMBAT tab by hand,
   because the tab is not the surface a player arrives through.                */
async function fightSample(page, cityFrame, opts) {
  const started = await page.evaluate(() => {
    try {
      if (typeof cityEncounterIn !== 'function') return 'no cityEncounterIn';
      cityEncounterIn({ packageId: 1, label: 'a perf sample' });
      return 'called';
    } catch (e) { return 'threw: ' + String(e).slice(0, 90); }
  });
  if (started !== 'called') return { reached: false, why: started };

  /* THE FIGHT IS AN about:srcdoc FRAME (COMBAT_B64 written into #combatFrame), so
     it cannot be found by URL and has no name. The first draft of this hunted
     page.frames() with a url filter, found nothing, fell through to a probe that
     wrapped a function the frame does not have, and reported 0 fps ON A FIGHT
     THAT WAS RUNNING FINE. A perf number that reads zero because the probe missed
     is the most expensive kind of wrong: it looks like a catastrophe and it sends
     somebody optimising a page that was never slow. Take the frame off the
     ELEMENT, which is the only handle that is actually stable. */
  let cf = null;
  for (let i = 0; i < 300 && !cf; i++) {
    await sleep(100);
    const h = await page.$('#combatFrame');
    if (h) { const c = await h.contentFrame(); if (c && (await c.evaluate(() => document.querySelectorAll('canvas').length).catch(() => 0)) > 0) cf = c; }
  }
  if (!cf) return { reached: false, why: 'the combat frame never showed a canvas' };

  const alive = await cf.evaluate(() => ({
    canvases: document.querySelectorAll('canvas').length,
    drawFn: typeof window.draw, renderFn: typeof window.render,
    fns: Object.getOwnPropertyNames(window).filter(k => /^(render|draw|paint|frame|tick|beat)/i.test(k)).slice(0, 12)
  })).catch(e => ({ err: String(e).slice(0, 90) }));

  /* count PAINTS, not a named function: the fight's draw entry point is not
     guaranteed to be called render(), and a perf number that depends on
     guessing a function name is a number that silently becomes zero. So the
     probe wraps the 2D context itself, which is what the pixels go through. */
  await cf.evaluate(() => {
    if (window.__FP) return;
    const P = { t: [], n: 0 };
    const proto = (self.CanvasRenderingContext2D || {}).prototype;
    if (proto && !proto.__ppWrapped) {
      const o = proto.drawImage;
      proto.drawImage = function () { P.n++; return o.apply(this, arguments); };
      proto.__ppWrapped = true;
    }
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = function (cb) {
      return raf(function (t) { P.t.push(performance.now()); return cb(t); });
    };
    window.__FP = P;
  });
  await sleep(200);
  await cf.evaluate(() => { window.__FP.t = []; window.__FP.n = 0; });
  await sleep(opts.fightMs);
  const r = await cf.evaluate(w => {
    const P = window.__FP;
    const gaps = [];
    for (let i = 1; i < P.t.length; i++) gaps.push(P.t[i] - P.t[i - 1]);
    return { rafFrames: P.t.length, drawCalls: P.n, gaps, windowMs: w };
  }, opts.fightMs);
  const inAnim = r.gaps.filter(g => g <= 400);
  const beat = await beatCheck(cf, 0);
  const ceil = await rafCeiling(cf, 1200);
  ceil.fps = +(ceil.frames / (ceil.ms / 1000)).toFixed(1);
  return {
    reached: true, alive,
    rafFramesPerSecond: +(r.rafFrames / (opts.fightMs / 1000)).toFixed(1),
    drawCallsPerSecond: +(r.drawCalls / (opts.fightMs / 1000)).toFixed(1),
    /* THE NUMBER THAT EXPLAINS THE OTHER TWO: how much painting one frame of the
       fight asks for. A frame rate is an outcome; this is the cause. */
    drawCallsPerFrame: r.rafFrames ? Math.round(r.drawCalls / r.rafFrames) : null,
    fpsWhileAnimating: inAnim.length ? +(1000 / stats(inAnim).med).toFixed(1) : 0,
    frameGapMs: stats(inAnim),
    rafCeiling: ceil, beat: beat,
    fractionOfTheCeiling: ceil.fps ? +((inAnim.length ? 1000 / stats(inAnim).med : 0) / ceil.fps).toFixed(3) : null
  };
}

function hostFacts() {
  const os = require('os');
  return { platform: os.platform(), cpus: os.cpus().length,
           model: (os.cpus()[0] || {}).model || '?',
           totalMemGB: +(os.totalmem() / 1073741824).toFixed(1),
           node: process.version };
}

/* ---- REPEATS, BECAUSE ONE RUN OF THIS IS NOT A NUMBER -------------------- *
   Measured 9/5, same tree, same box, four consecutive runs of the alpha: the
   walked world was ready at 2.4s, 10.1s, 12.3s and 13.9s, and the frames the
   shell offered read 19.2, 19.5, 52.4 and 60.4. A single sample of any of those
   would have been quoted as fact and half of them would have been wrong by 3x.
   So every headline number here is a MEDIAN OF REPEATS, and the spread is kept
   beside it, because a wide spread is itself a finding about the build.        */
function median(xs) {
  const v = xs.filter(x => typeof x === 'number' && isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  return +(v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2).toFixed(2);
}
function summarise(runs) {
  const pick = f => runs.map(f);
  const band = xs => { const v = xs.filter(x => typeof x === 'number' && isFinite(x));
    return v.length ? { med: median(v), lo: +Math.min(...v).toFixed(2), hi: +Math.max(...v).toFixed(2), n: v.length } : null; };
  const S = {
    page: runs[0].page, cpuThrottle: runs[0].cpuThrottle, net: runs[0].net, repeats: runs.length,
    emptyPageCeilingFps: band(pick(r => r.emptyPageCeilingFps)),
    cpuYardstickMs: band(pick(r => r.cpuYardstick ? r.cpuYardstick.ms : null)),
    walkFpsDelivered: band(pick(r => r.walk && r.walk.valid ? r.walk.rendersPerSecond : null)),
    walkFrameMs: band(pick(r => r.walk && r.walk.renderCostMs ? r.walk.renderCostMs.med : null)),
    walkMainThreadBusyPercent: band(pick(r => r.walk && r.walk.cpu ? r.walk.cpu.busyPercent : null)),
    walkPaintingPercentOfBusy: band(pick(r => r.walk && r.walk.cpu ? r.walk.cpu.paintingPercentOfBusy : null)),
    walkFractionOfEmptyPage: band(pick(r => r.walk ? r.walk.fractionOfTheCeiling : null)),
    invalidWalkSamples: runs.filter(r => r.walk && !r.walk.valid).length,
    runsThatNeverWentQuiet: runs.filter(r => (r.settled || r.settledBeforeSampling || {}).quiet === false).length
  };
  if (runs[0].firstPlay) {
    S.firstPlayMs = band(pick(r => r.firstPlay.firstStep));
    S.doorMs = band(pick(r => r.firstPlay.door));
    S.worldReadyMs = band(pick(r => r.firstPlay.world));
    S.paintedMs = band(pick(r => r.firstPlay.painted));
    S.mainThreadBlockedMsDuringBoot = band(pick(r => r.firstPlay.blockedMsTotal));
    S.longTaskCount = band(pick(r => r.firstPlay.longTaskCount));
    S.longestSingleBlockMs = band(pick(r => r.firstPlay.longestBlockMs));
    S.bytesAtWorldReady = band(pick(r => r.firstPlay.bytesAtWorldReady));
    S.bytesToFirstPlay = band(pick(r => r.transfer.bytesToFirstPlay));
    S.bytesOverTheWire = band(pick(r => r.transfer.bytesOverTheWire));
    S.walkFpsFirstMinute = band(pick(r => r.walkFirstMinute && r.walkFirstMinute.valid ? r.walkFirstMinute.rendersPerSecond : null));
    S.walkBusyFirstMinutePercent = band(pick(r => r.walkFirstMinute && r.walkFirstMinute.cpu ? r.walkFirstMinute.cpu.busyPercent : null));
    S.requests = band(pick(r => r.transfer.requests));
    S.framesOfferedInsideTheShellFps = band(pick(r => r.rafCeiling.best));
    S.idleMainThreadBusyPercent = band(pick(r => r.idleCpu ? r.idleCpu.busyPercent : null));
    S.fightFpsDelivered = band(pick(r => r.fight && r.fight.reached ? r.fight.rafFramesPerSecond : null));
    S.fightDrawCallsPerFrame = band(pick(r => r.fight && r.fight.reached ? r.fight.drawCallsPerFrame : null));
    S.fightNotReached = runs.filter(r => r.fight && !r.fight.reached).length;
    S.beatLatePercentDuringBoot = band(pick(r => r.beatDuringBoot && r.beatDuringBoot.watched ? r.beatDuringBoot.latePercent : null));
    S.beatMissedPercentDuringBoot = band(pick(r => r.beatDuringBoot && r.beatDuringBoot.watched ? r.beatDuringBoot.missedBeatPercent : null));
    S.worstBeatsSwallowedDuringBoot = band(pick(r => r.beatDuringBoot && r.beatDuringBoot.watched ? r.beatDuringBoot.worstBeatsSwallowed : null));
    S.beatLatePercentSettled = band(pick(r => r.beatSettled && r.beatSettled.watched ? r.beatSettled.latePercent : null));
    S.beatMissedPercentSettled = band(pick(r => r.beatSettled && r.beatSettled.watched ? r.beatSettled.missedBeatPercent : null));
    S.beatMedianGapMsSettled = band(pick(r => r.beatSettled && r.beatSettled.watched ? r.beatSettled.gapMs.med : null));
  } else {
    S.framesOfferedToThePageFps = band(pick(r => r.idleCeilingFps));
    S.idleMainThreadBusyPercent = band(pick(r => r.idleCpu ? r.idleCpu.busyPercent : null));
    S.readyMs = band(pick(r => r.readyMs));
  }
  return S;
}


/* ---- THE RECORD --------------------------------------------------------- *
   The instrument writes its own record, both halves of it: the JSON the gate
   reads and the page a person reads. Nothing is typed in by hand, so the two can
   never drift apart and nobody has to trust that a number in prose matches the
   number in the budget -- they are the same number, written once.

   THE BUDGET IS DERIVED FROM THE MEASUREMENT, WITH HEADROOM FOR THE SPREAD that
   was measured alongside it. A ratchet set at the median of a noisy sample is a
   gate that goes red on an ordinary Tuesday for no reason and gets switched off;
   a ratchet set at the worst run plus a margin catches a real regression and
   nothing else.                                                               */
function buildRecord(summaries, runs) {
  const find = (p, c) => summaries.find(S => S.page === p && S.cpuThrottle === c);
  const demo = find('demo', 1) || find('alpha', 1);
  const alpha = find('alpha', 1);
  const ctrl = find('city-world-alone', 1);
  const v = (b, k) => (b && b[k] != null ? b[k] : null);
  const M = {
    surface: 'Chromium ' + PHONE.viewport.width + 'x' + PHONE.viewport.height +
             ' at dpr ' + PHONE.deviceScaleFactor + ', touch, mobile, over http with gzip',
    timeToFirstPlayMs: v(demo.firstPlayMs, 'med'),
    timeToFirstPlayWorstMs: v(demo.firstPlayMs, 'hi'),
    doorMs: v(demo.doorMs, 'med'),
    worldReadyMs: v(demo.worldReadyMs, 'med'),
    mainThreadBlockedMsDuringBoot: v(demo.mainThreadBlockedMsDuringBoot, 'med'),
    longestSingleBlockMs: v(demo.longestSingleBlockMs, 'med'),
    longTaskCount: v(demo.longTaskCount, 'med'),
    bytesBeforeAnythingIsOnScreen: v(demo.bytesAtWorldReady, 'med'),
    bytesToFirstPlay: v(demo.bytesToFirstPlay, 'med'),
    bytesByTheEndOfTheRun: v(demo.bytesOverTheWire, 'med'),
    walkFpsFirstMinute: v(demo.walkFpsFirstMinute, 'med'),
    walkFpsFirstMinuteWorst: v(demo.walkFpsFirstMinute, 'lo'),
    walkFpsSettled: v(demo.walkFpsDelivered, 'med'),
    walkFpsSettledWorst: v(demo.walkFpsDelivered, 'lo'),
    walkFrameMs: v(demo.walkFrameMs, 'med'),
    mainThreadBusyWalkingPercent: v(demo.walkMainThreadBusyPercent, 'med'),
    idleMainThreadBusyPercent: v(demo.idleMainThreadBusyPercent, 'med'),
    mainThreadBusyWalkingWorstPercent: v(demo.walkMainThreadBusyPercent, 'hi'),
    paintingPercentOfThatBusy: v(demo.walkPaintingPercentOfBusy, 'med'),
    fightFps: v(demo.fightFpsDelivered, 'med'),
    fightFpsWorst: v(demo.fightFpsDelivered, 'lo'),
    fightDrawCallsPerFrame: v(demo.fightDrawCallsPerFrame, 'med'),
    beatLatePercentDuringBoot: v(demo.beatLatePercentDuringBoot, 'med'),
    beatMissedPercentDuringBoot: v(demo.beatMissedPercentDuringBoot, 'med'),
    worstBeatsSwallowedDuringBoot: v(demo.worstBeatsSwallowedDuringBoot, 'med'),
    beatLatePercentSettled: v(demo.beatLatePercentSettled, 'med'),
    beatMissedPercentSettled: v(demo.beatMissedPercentSettled, 'med'),
    beatMedianGapMsSettled: v(demo.beatMedianGapMsSettled, 'med'),
    /* filled by a separate --net slow4g run and merged in; null until then */
    slow4gDoorMs: null, slow4gWorldReadyMs: null, slow4gTimeToFirstPlayMs: null,
    /* filled by a separate --battery run and merged in; null until then */
    cpuBusyStandingStillPercent: null,
    cpuBusyWalkingPercent: null,
    cpuMinutesPerTenMinutesWalking: null,
    batteryWindowMs: null,
    emptyPageCeilingFps: v(demo.emptyPageCeilingFps, 'med'),
    cpuYardstickMs: v(demo.cpuYardstickMs, 'med'),
    controlWalkFpsSettled: ctrl ? v(ctrl.walkFpsDelivered, 'med') : null,
    controlMainThreadBusyWalkingPercent: ctrl ? v(ctrl.walkMainThreadBusyPercent, 'med') : null,
    controlIdleBusyPercent: ctrl ? v(ctrl.idleMainThreadBusyPercent, 'med') : null,
    alphaTimeToFirstPlayMs: alpha ? v(alpha.firstPlayMs, 'med') : null,
    alphaWalkFpsSettled: alpha ? v(alpha.walkFpsDelivered, 'med') : null,
    alphaWalkFpsFirstMinute: alpha ? v(alpha.walkFpsFirstMinute, 'med') : null,
    alphaFightFps: alpha ? v(alpha.fightFpsDelivered, 'med') : null,
    alphaBeatMissedPercentSettled: alpha ? v(alpha.beatMissedPercentSettled, 'med') : null,
    alphaMainThreadBusyWalkingPercent: alpha ? v(alpha.walkMainThreadBusyPercent, 'med') : null
  };
  const worst = (b, k, d) => (b && b[k] != null ? b[k] : d);
  const budget = {
    /* THESE ARE THE SEED VALUES FROM THIS SAMPLE ALONE. They are immediately
       replaced below by the same lines computed across the retained history --
       read the long comment there for why one sample is not allowed to set a
       budget in either direction. Every ceiling is the worst run plus a margin,
       every floor the worst run minus one; headroom is not generosity, it is the
       measured spread. */
    timeToFirstPlayMs: Math.ceil(worst(demo.firstPlayMs, 'hi', 20000) * 1.35 / 500) * 500,
    walkFpsSettled: Math.max(5, Math.floor(worst(demo.walkFpsDelivered, 'lo', 30) * 0.75)),
    /* THE CPU LINE GETS A MUCH WIDER MARGIN THAN THE REST, AND IT EARNED IT. Set
       at 1.3x the worst of three runs (41%) it went red on the very next run at
       41.9% -- a gate red on arrival for noise, which is precisely how a budget
       gets switched off by the next session that meets it. Main-thread busy is
       the noisiest thing measured here because it also counts whatever else the
       box is doing. 1.8x still catches the thing worth catching (a doubling) and
       does not fire on the spread. */
    mainThreadBusyWalkingPercent: Math.min(85, Math.ceil(worst(demo.walkMainThreadBusyPercent, 'hi', 60) * 1.8)),
    fightFps: Math.max(3, Math.floor(worst(demo.fightFpsDelivered, 'lo', 15) * 0.7)),
    bytesToFirstPlay: Math.ceil(worst(demo.bytesToFirstPlay, 'hi', 20971520) * 1.15),
    /* THE BEAT, SETTLED. A swallowed beat is not slowness, it is the game playing
       to a clock the music is not on, so this one is held tighter than the rest.
       It is still a ratchet and not the law: the settled build swallows about 3%
       of its beats today, which is not "almost none" and is not being written
       down as if it were. The boot window swallows one beat in six and is
       reported, not asserted, because fixing that IS [slim build] and [hot path]. */
    beatMissedPercentSettled: Math.max(4, Math.ceil((worst(demo.beatMissedPercentSettled, 'hi', 2) + 2) * 1.5)),
    /* ---- AND THE SAME THREE LINES FOR THE ALPHA, which is the surface he
       actually taps (the one-link law) and which had no budget on it at all
       until now. The alpha is checked by a LEAN pass in the gate -- boot, beat,
       settled walk, no fight -- so only the lines that pass measures are here. */
    alphaTimeToFirstPlayMs: alpha ? Math.ceil(worst(alpha.firstPlayMs, 'hi', 20000) * 1.35 / 500) * 500 : null,
    alphaWalkFpsSettled: alpha ? Math.max(5, Math.floor(worst(alpha.walkFpsDelivered, 'lo', 30) * 0.75)) : null,
    alphaBeatMissedPercentSettled: alpha ? Math.max(4, Math.ceil((worst(alpha.beatMissedPercentSettled, 'hi', 2) + 2) * 1.5)) : null,
    /* how far the two files may drift in what they must download before a city is
       on screen. Deterministic to the byte within a sample, so this can be tight;
       a megabyte of headroom is already generous for two files that are 6,897
       bytes apart on disk. */
    twinByteDriftBytes: 1048576,
    /* the box this budget was set on, so a gate on a slower or busier one can
       scale the TIME lines instead of going red at the machine */
    takenAtCpuYardstickMs: v(demo.cpuYardstickMs, 'med'),
    maxYardstickScale: 3,
    minimumHostCeilingFps: 45
  };
  /* ---- HOW THE BUDGET IS SET, AND A RULE OF MINE THAT WAS WRONG ----------
     THE FIRST VERSION DERIVED THE BUDGET FROM WHATEVER THE LATEST SAMPLE HAPPENED
     TO BE, so a slow afternoon would rewrite it upwards and bake a regression in
     as the new normal. I fixed that with a one-way ratchet: take the STRICTER of
     the old budget and the new one, never the looser. That fix was itself wrong,
     and the evidence turned up two refreshes later.

     A ONE-WAY RATCHET IS RIGHT FOR A STABLE METRIC AND WRONG FOR A METRIC WHOSE
     OWN SPREAD IS FORTY PERCENT. Measured across refreshes on one unchanged tree:
     time to first play sampled 14.1 s, 18.7 s, 19.9 s and 19.7 s, and the CPU
     yardstick barely moved between them (28.1 to 28.7 ms), so this is not the box
     being busy -- it is the build's own jam varying in length. Pinned at 19.5 s
     from the luckiest sample, the ratchet would have failed the next ordinary run
     of an unchanged game, and a gate that goes red for nothing is a gate the next
     session switches off. That is the exact death this whole pair of files keeps
     arguing about, and I walked into it while writing the argument down.

     SO THE BUDGET IS SET FROM THE WORST CASE ACROSS THE LAST SIX REFRESHES, not
     from the latest sample and not from the luckiest one. One unlucky refresh can
     raise a line, which is correct: it is evidence about how wide this build
     really swings. What stops that from hiding a real slowdown is that a refresh
     is a DELIBERATE act somebody runs (--record); a regression trips the standing
     budget first, and somebody has to look at it before any number moves. Same
     model as repo_budget_gate's recorded measurement, for the same reason.
     THE HISTORY IS KEPT IN THE RECORD so the movement is visible rather than
     inferred, and every refresh says which lines moved and why. */
  const HISTORY_KEEP = 6;
  const sample = {
    takenOn: new Date().toISOString(),
    cpuYardstickMs: v(demo.cpuYardstickMs, 'med'),
    firstPlayHi: v(demo.firstPlayMs, 'hi'),
    walkFpsLo: v(demo.walkFpsDelivered, 'lo'),
    busyHi: v(demo.walkMainThreadBusyPercent, 'hi'),
    fightLo: v(demo.fightFpsDelivered, 'lo'),
    bytesHi: v(demo.bytesToFirstPlay, 'hi'),
    beatHi: v(demo.beatMissedPercentSettled, 'hi'),
    alphaFirstPlayHi: alpha ? v(alpha.firstPlayMs, 'hi') : null,
    alphaWalkFpsLo: alpha ? v(alpha.walkFpsDelivered, 'lo') : null,
    alphaBeatHi: alpha ? v(alpha.beatMissedPercentSettled, 'hi') : null
  };
  let history = [];
  try {
    const prev = JSON.parse(fs.readFileSync(
      path.join(ROOT, 'records/BOHEMIA_PHONE_PERF_9_5_26.json'), 'utf8'));
    if (Array.isArray(prev.history)) history = prev.history;
  } catch (_e) { /* first refresh: this sample is the whole history */ }
  history = history.concat([sample]).slice(-HISTORY_KEEP);

  const across = (key, pick) => {
    const vals = history.map(h => h[key]).filter(x => typeof x === 'number' && isFinite(x));
    if (!vals.length) return null;
    return pick === 'hi' ? Math.max(...vals) : Math.min(...vals);
  };
  const setFrom = (key, pick, fn, fallback) => {
    const w = across(key, pick);
    return w == null ? fallback : fn(w);
  };
  const budget2 = {
    timeToFirstPlayMs: setFrom('firstPlayHi', 'hi', w => Math.ceil(w * 1.35 / 500) * 500, budget.timeToFirstPlayMs),
    walkFpsSettled: setFrom('walkFpsLo', 'lo', w => Math.max(5, Math.floor(w * 0.75)), budget.walkFpsSettled),
    mainThreadBusyWalkingPercent: setFrom('busyHi', 'hi', w => Math.min(95, Math.ceil(w * 1.3)), budget.mainThreadBusyWalkingPercent),
    fightFps: setFrom('fightLo', 'lo', w => Math.max(3, Math.floor(w * 0.7)), budget.fightFps),
    bytesToFirstPlay: setFrom('bytesHi', 'hi', w => Math.ceil(w * 1.15), budget.bytesToFirstPlay),
    beatMissedPercentSettled: setFrom('beatHi', 'hi', w => Math.max(4, Math.ceil((w + 2) * 1.5)), budget.beatMissedPercentSettled),
    alphaTimeToFirstPlayMs: setFrom('alphaFirstPlayHi', 'hi', w => Math.ceil(w * 1.35 / 500) * 500, budget.alphaTimeToFirstPlayMs),
    alphaWalkFpsSettled: setFrom('alphaWalkFpsLo', 'lo', w => Math.max(5, Math.floor(w * 0.75)), budget.alphaWalkFpsSettled),
    alphaBeatMissedPercentSettled: setFrom('alphaBeatHi', 'hi', w => Math.max(4, Math.ceil((w + 2) * 1.5)), budget.alphaBeatMissedPercentSettled)
  };
  /* ---- THE CLAMP: A HISTORY ENTRY CARRIES NO BUILD IDENTITY ---------------
     (9/15-16, PLUMBER, row [sixty fps]. The defect was found by refreshing this
     record and reading what the gate then held.)

     THE RULE ABOVE IS RIGHT AND ITS ARGUMENT IS GOOD, AND IT HAS ONE HOLE. "Worst
     case across the last six refreshes" is reasoning about ONE UNCHANGED TREE --
     that is what the comment above says, in those words. But nothing in a history
     entry says which build it came from, so a sample from a build with a real bug
     in it anchors the budget straight across the fix. Measured, on this file:

         the fight budget the gate held      >= 10 fps
         what the build actually did            57 fps

     A 5.7x REGRESSION IN THE FIGHT WOULD HAVE PASSED GREEN. The history shows
     exactly how: fightLo 17.6, 25, 15.4, 15.6, then 54.3 once somebody fixed the
     fight and somebody else finally re-measured.

     THE SECOND HALF OF THE HOLE, AND IT IS THE BIGGER ONE. The 40% spread that
     justified this rule was measured on ONE metric, time to first play, and then
     one headroom rule was applied to every metric. Measured 9/16, four passes of
     one unchanged tree (plus two more from the refresh before it):

         bytes to first play            0.0%      the fight              0.5%
         beats missed, demo             0.0%      boot blocking          4.2%
         the city walking alone         1.4%      walking, demo          4.4%
         main thread walking            8.3%      walking, alpha        52.0% (*)

         (*) that one is an INVALID sample and the instrument says so on the line:
             a card sits over the pad, so the driven thumb moves nobody. The
             largest spread on any VALID metric is 8.3%.

     Bytes literally do not move. The fight varies by half a percent across four
     passes. Giving those the same headroom as a metric that swings 40% is how a
     budget stops being one.

     SO: keep the worst-of-history (that part is doing real work against a slow
     afternoon), and clamp it so it can never sit further from what the build does
     TODAY than that metric's OWN measured spread plus a stated margin.

     THE MARGIN IS 0.25, and it is grounded rather than picked: three times the
     largest spread measured on any valid metric across six passes of one unchanged
     tree. It cannot make a budget red on arrival -- a low is always clamped BELOW
     today's measurement and a high always ABOVE it -- so the death this pair of
     files keeps arguing about is not reachable from here.

     AND A FLOOR ON MY OWN RULE: a spread computed from fewer than three samples is
     not a spread. Under that, the clamp is skipped entirely, the old behaviour
     stands, and the record SAYS SO on its face rather than letting a reader assume
     the clamp was applied. */
  const MARGIN = 0.25;
  const MIN_SAMPLES_FOR_A_SPREAD = 3;
  const spreadOf = (b) => {
    if (!b || b.med == null || !b.n || b.n < MIN_SAMPLES_FOR_A_SPREAD) return null;
    if (!isFinite(b.med) || b.med === 0) return null;
    return Math.abs((b.hi - b.lo) / b.med);
  };
  /* budget key -> [the band it is about, 'lo' if bigger is better else 'hi'] */
  const CLAMP = {
    timeToFirstPlayMs: [demo.firstPlayMs, 'hi'],
    fightFps: [demo.fightFpsDelivered, 'lo'],
    /* BOTH WALK LINES ARE BACK IN, AND THE ROOT CAUSE IS FIXED RATHER THAN EXCLUDED
       (9/18). They were taken out on 9/16 because the record read the settled walk at
       8.8 fps while the gate read 55.8 on the same tree, and no spread inside this
       record could see a 6.3x gap. The cause was in this file: every walk pressed
       pad.up, including the settled one that runs after a sixty-second first-minute
       walk in the same direction, so the settled sample measured a player pressed
       against something. Measured before and after, one boot each:
           before   60.0 fps / 110 cells   against   8.8 fps /   3 cells
           after    58.3 fps / 110 cells   against  50.9 fps / 110 cells
       A 6.3x disagreement became 1.15x, which is ordinary run-to-run noise. The
       exclusion was the right call while the numbers disagreed and the wrong thing to
       keep once they did not. */
    walkFpsSettled: [demo.walkFpsDelivered, 'lo'],
    mainThreadBusyWalkingPercent: [demo.walkMainThreadBusyPercent, 'hi'],
    bytesToFirstPlay: [demo.bytesToFirstPlay, 'hi'],
    beatMissedPercentSettled: [demo.beatMissedPercentSettled, 'hi'],
    alphaTimeToFirstPlayMs: [alpha && alpha.firstPlayMs, 'hi'],
    alphaWalkFpsSettled: [alpha && alpha.walkFpsDelivered, 'lo'],
    alphaBeatMissedPercentSettled: [alpha && alpha.beatMissedPercentSettled, 'hi'],
  };
  /* *** TWO WALK LINES ARE DELIBERATELY NOT IN THAT LIST, AND FINDING OUT WHY IS THE
     SECOND HALF OF THIS ROUND. ***

     I clamped them, ran the gate, and one went red on an ordinary run. So I compared
     every held line's RECORD value against the GATE's own live value, same tree, same
     afternoon, and two of them do not describe the same thing at all:

         metric                          this record      the gate live      apart
         fight fps                            60               60            agree
         bytes to first play           51,190,304       51,190,304           agree
         beats missed, settled                 2              2.6            close
         main thread walking                 6.4 %           15.8 %           2.5x
         frames walking, settled             8.8 fps         55.8 fps         6.3x

     NO SPREAD COMPUTED INSIDE THIS RECORD CAN SEE EITHER GAP, because the two numbers
     are not taken the same way: the gate walks the demo shell live, this record's walk
     sample is its own. A clamp is only ever as good as the agreement between the
     measurement it is derived from and the measurement it will be held against, and for
     these two lines they disagree by more than any margin should paper over.

     THAT DISAGREEMENT IS THE FINDING, not an inconvenience: the gate has been holding
     two budgets derived from numbers that do not describe what the gate measures.
     Reconciling the two walk samples is its own job with its own measurement.

     SO BOTH KEEP THEIR HISTORY-DERIVED BUDGET. I did NOT widen MARGIN until the red went
     green: that would have loosened the fight's clamp too, and the fight is the one that
     actually needed fixing. Fixing the symptom by weakening the fix is how a budget
     becomes a decoration in the first place. */
  const clamped = [];
  const noSpread = [];
  for (const k of Object.keys(CLAMP)) {
    if (budget2[k] == null) continue;
    const [band, dir] = CLAMP[k];
    const sp = spreadOf(band);
    if (sp == null) { noSpread.push(k); continue; }
    const room = 1 + sp + MARGIN;
    const near = dir === 'lo' ? band.med / room : band.med * room;
    const before = budget2[k];
    /* a LOW budget may not sit BELOW `near`; a HIGH budget may not sit ABOVE it */
    budget2[k] = dir === 'lo' ? Math.max(budget2[k], +near.toFixed(2))
                              : Math.min(budget2[k], Math.ceil(near));
    if (budget2[k] !== before) {
      clamped.push(k + ': history said ' + before + ', the build does ' + band.med
        + ' with ' + (100 * sp).toFixed(1) + '% spread over ' + band.n
        + ' passes, so the budget is ' + budget2[k]);
    }
  }

  const moved = [];
  for (const k of Object.keys(budget2)) {
    if (budget2[k] == null) continue;
    if (budget[k] !== budget2[k]) moved.push(k + ': ' + budget[k] + ' -> ' + budget2[k]);
    budget[k] = budget2[k];
  }
  budget.__basis = {
    setFrom: 'the worst case across the last ' + history.length + ' refresh(es), not the ' +
             'latest sample and not the luckiest one -- see the comment in ' +
             'gates/bohemia_phone_perf.js for why a one-way ratchet was wrong here, ' +
             'THEN CLAMPED so no line can sit further from what the build does today ' +
             'than that metric\'s own measured spread plus ' + (100 * MARGIN) + ' points',
    movedThisRefresh: moved,
    refreshesKept: HISTORY_KEEP,
    clampMargin: MARGIN,
    clampedThisRefresh: clamped,
    /* SAID OUT LOUD RATHER THAN ASSUMED: these lines got no clamp because their band
       carried fewer than three samples, so there was no spread to compute. Run the
       refresh with more repeats to bring them in. */
    notClampedTooFewSamples: noSpread,
    notClampedOnPurpose: {},
    minSamplesForASpread: MIN_SAMPLES_FOR_A_SPREAD
  };

  /* *** THE PHONE-SHAPED PASS, REPORTED AND NEVER ASSERTED. (9/15, PLUMBER, row
     [sixty fps], after Paolo's second play: "it's kinda not running as smoothly as I
     would like.")

     THIS TOOL HAS MEASURED A 4x THROTTLE SINCE 9/5 AND THEN THROWN IT AWAY. The
     default is `cpus = [1, 4]`, but the documented refresh is `--cpu 1 --record`, so
     every number in this record, and therefore every number the gate holds and every
     number this fleet has quoted, describes a machine several times faster than the
     thing in his hand. That is how "the fight runs at 60" and "it is kinda not running
     smoothly" are both true.

     Measured 9/15, one window, the throttle proven real by the yardstick in the same
     run (31.2 ms at 1x against 128.7 ms at 4x, so 4.1x):

         the fight       59.9 fps at 1x     20.5 fps at 4x on the demo, 11.6 on the alpha
         boot blocking   17.2 s at 1x      111.7 s at 4x, in 137 long tasks
         the beat        10.3% late at 1x   15.6% late at 4x once settled

     It is NOT asserted and it never fails anything, for the same reason the GOAL block
     is only ever printed: a line that is red on arrival gets switched off by the next
     session that hits it, and the ratchet that protects this build is the 1x one that
     already works. This block exists so nobody can quote a frame rate again without
     seeing what the same build does on a phone-shaped CPU. */
  const p4 = find('demo', 4) || find('alpha', 4);
  const a4 = find('alpha', 4);
  const c4 = find('city-world-alone', 4);
  const onAPhoneShapedCpu = p4 ? {
    whatThisIs: 'The same build at a 4x CPU throttle, the knob DevTools uses. Reported, '
      + 'never asserted. Nobody in this repo has ever measured a real handset, so 4x is a '
      + 'stand-in with a stated multiplier, not a claim about any particular phone.',
    cpuThrottle: 4,
    yardstickMsAt1x: v(ctrl && ctrl.cpuYardstickMs, 'med'),
    yardstickMsAt4x: v(c4 && c4.cpuYardstickMs, 'med'),
    fightFps: v(p4.fightFpsDelivered, 'med'),
    alphaFightFps: a4 ? v(a4.fightFpsDelivered, 'med') : null,
    mainThreadBlockedMsDuringBoot: v(p4.mainThreadBlockedMsDuringBoot, 'med'),
    longTaskCount: v(p4.longTaskCount, 'med'),
    longestSingleBlockMs: v(p4.longestSingleBlockMs, 'med'),
    worldReadyMs: v(p4.worldReadyMs, 'med'),
    beatLatePercentSettled: v(p4.beatLatePercentSettled, 'med'),
    beatMissedPercentSettled: v(p4.beatMissedPercentSettled, 'med'),
    /* THE CONTROL IS THE POINT OF THIS BLOCK: the walked city on its own barely moves
       under the throttle (55.2 -> 54.7 fps). So the renderer is not what collapses on a
       phone; the SHELL BOOT is. That sentence is worth more than any single number
       here, and it is only available because the control is measured at both rates. */
    controlWalkFpsAt1x: v(ctrl && ctrl.walkFpsDelivered, 'med'),
    controlWalkFpsAt4x: v(c4 && c4.walkFpsDelivered, 'med'),
    walkNote: 'The throttled WALK sample is not carried here. The instrument marks it '
      + 'INVALID (the driven thumb never moved anybody while the boot was still blocking) '
      + 'and an invalid sample must not be laundered into a record by copying its number.',
  } : null;

  return {
    history: history,
    what: 'BOHEMIA -- how fast the game is on a phone-shaped browser. Taken by ' +
          'gates/bohemia_phone_perf.js, held by gates/fps_on_a_phone_gate.js.',
    onAPhoneShapedCpu: onAPhoneShapedCpu,
    /* HOW THIN THIS SAMPLE WAS, ON THE FACE OF THE RECORD. The documented refresh
       asks for 3 repeats; a refresh run with fewer is not wrong, but a reader must
       not have to guess. A band computed from two passes is a band from two passes
       and the record now says so out loud. (PLUMBER 9/15.) */
    repeatsThisRefresh: (demo && demo.fightFpsDelivered && demo.fightFpsDelivered.n)
      || (demo && demo.walkFpsDelivered && demo.walkFpsDelivered.n) || null,
    takenOn: new Date().toISOString(),
    staleAfterDays: 30,
    refreshCommand: 'node gates/bohemia_phone_perf.js --repeat 3 --record',  /* NO --cpu: the default is [1, 4] and the 4x pass fills onAPhoneShapedCpu. Pinning it to --cpu 1 is what threw the phone-shaped numbers away for nine days (PLUMBER 9/15). */
    host: hostFacts(),
    measured: M,
    goal: { timeToFirstPlayMs: 5000, walkFps: 60, fightFps: 60,
            source: 'VAMILY.md, PLUMBER row [sixty fps] FPS-ON-A-PHONE, Paolo 9/5' },
    budget: budget,
    owed: [
      'BATTERY IN TEN MINUTES ON A REAL HANDSET. No container can report milliamp-hours. ' +
      'What is here instead is main-thread CPU time, which is what a battery pays for.',
      'A REAL PHONE, FULL STOP. Chromium at 390x844 with a CPU throttle is a stand-in: it ' +
      'does not reproduce a phone GPU, its memory bandwidth, its thermal throttle or Safari.',
      'THE REAL LINK OVER A REAL NETWORK. These numbers come off a local server; the load ' +
      'time a stranger gets also carries GitHub Pages, TLS and whatever their signal is.'
    ],
    summaries: summaries,
    runCount: runs.length,
    repeatsPerConfiguration: (summaries[0] || {}).repeats || 1
  };
}

function recordProse(R) {
  const MB = n => (n / 1048576).toFixed(2) + ' MB';
  const s = n => (n / 1000).toFixed(1) + ' s';
  const M = R.measured, G = R.goal, B = R.budget;
  return `# BOHEMIA -- HOW FAST IT IS ON A PHONE (refreshed ${R.takenOn.slice(0, 10)})

PLUMBER lane, VAMILY row [sixty fps] FPS-ON-A-PHONE. The row said "Write the numbers
before touching anything." These are the numbers. Nothing in the game was changed to
get them, and nothing in the game was changed after taking them.

This file is REGENERATED by the instrument, never typed: every figure below and every line
of the budget at the bottom come out of the same run, so the prose and the gate can never
disagree. Refresh it with the command at the foot of the page.

## THE SHORT VERSION

| what a person meets | what it does | what he asked for | verdict |
|---|---|---|---|
| tap the link, see the city | ${s(M.worldReadyMs)} | -- | fine |
| tap the link, then MOVE | ${s(M.timeToFirstPlayMs)} | under ${s(G.timeToFirstPlayMs)} | MISSED by ${(M.timeToFirstPlayMs / G.timeToFirstPlayMs).toFixed(1)}x |
| main thread blocked while you wait | ${(M.mainThreadBlockedMsDuringBoot / 1000).toFixed(1)} s | -- | -- |
| the first minute of walking | ${M.walkFpsFirstMinute} fps | 60 fps | MISSED by ${(G.walkFps / Math.max(1, M.walkFpsFirstMinute)).toFixed(1)}x |
| walking, once it settles | ${M.walkFpsSettled} fps | 60 fps | ${M.walkFpsSettled >= 54 ? 'MET' : 'MISSED by ' + (G.walkFps / Math.max(1, M.walkFpsSettled)).toFixed(1) + 'x'} |
| a fight | ${M.fightFps} fps | 60 fps | MISSED by ${(G.fightFps / Math.max(1, M.fightFps)).toFixed(1)}x |
| beats swallowed while you wait | ${M.beatMissedPercentDuringBoot}% | 0% | MISSED |
| beats swallowed once settled | ${M.beatMissedPercentSettled}% | 0% | ${M.beatMissedPercentSettled <= 1 ? 'MET' : 'close'} |
| downloaded before anything is on screen | ${M.bytesBeforeAnythingIsOnScreen != null ? MB(M.bytesBeforeAnythingIsOnScreen) : 'not measured this round'} | -- | -- |
| downloaded before you can move | ${MB(M.bytesToFirstPlay)} | -- | -- |
| downloaded by the end of one session | ${MB(M.bytesByTheEndOfTheRun)} | -- | -- |

## THE THREE THINGS THAT ARE ACTUALLY WRONG

**1. THE FIRST MINUTE IS THE WORST MINUTE, AND IT IS THE ONLY ONE A STRANGER SEES.**
The walked city pulls its sprite banks AFTER the first frame paints -- eight more
script files, 19.4 MB gzipped, one at a time, downloading and parsing and baking on
the same main thread the game draws on. So the walk measures ${M.walkFpsFirstMinute} fps
while that is happening and ${M.walkFpsSettled} fps once it is done. Both are true. Only
the first one is the one somebody who just tapped the link gets, and it is the one that
decides whether they keep tapping.
The late loader is not a mistake -- its own comment carries the measurement that put it
there (shipping those banks as deferred tags turned a five second wait into twenty-nine).
The problem is that nothing covers the gap it creates.

**2. THE WORLD IS DRAWN IN ${s(M.worldReadyMs)} AND YOU STILL CANNOT MOVE FOR ${s(M.timeToFirstPlayMs)}.**
Door at ${s(M.doorMs)}. The walked world says it is ready at ${s(M.worldReadyMs)}, and a
screenshot taken at that moment (saved beside this file) shows the city, the character, the
eight-way pad and the day card, all drawn. Then the main thread is BLOCKED FOR
${(M.mainThreadBlockedMsDuringBoot / 1000).toFixed(1)} SECONDS across ${M.longTaskCount} long
tasks, the worst single one ${(M.longestSingleBlockMs / 1000).toFixed(1)} seconds long, while
the sprite banks download and bake. Nothing can run in that window: not the game's metronome,
not a thumb, not a question asked from outside. A thumb held on the pad from the moment the
pad exists does not move anybody until ${s(M.timeToFirstPlayMs)}.
This is on a desktop-class box, over localhost, with no network delay at all. On a phone on
a real network, the transfer goes on top.

**3. A FIGHT RUNS AT ${M.fightFps} FPS AND ASKS FOR ${M.fightDrawCallsPerFrame} drawImage CALLS A FRAME.**
The 120 BPM law lives in the fight. A beat the frames cannot keep up with is a beat
nobody can play to.

## THE BEAT, AND THIS IS THE 120 BPM LAW'S FIRST REAL CHECK

Nothing in this repo had ever checked that the beat LANDS ON TIME. Gates check that the
number 500 is in the code, or that a step happened; none of them asked whether the step
happened WHEN IT WAS DUE. A metronome is a setInterval, and a setInterval on a blocked
main thread does not run a little late, it runs when the thread is free.

  during the boot window    ${M.beatLatePercentDuringBoot}% of beats late, ${M.beatMissedPercentDuringBoot}% SWALLOWED WHOLE
  worst single stretch      ${M.worstBeatsSwallowedDuringBoot} beats' worth of silence in one gap
  once it settles           ${M.beatLatePercentSettled}% late, ${M.beatMissedPercentSettled}% swallowed, median gap ${M.beatMedianGapMsSettled} ms against 500

Through the boot window, about one beat in ${Math.round(100 / Math.max(1, M.beatMissedPercentDuringBoot))}
never happens at all, and the worst single gap ate ${M.worstBeatsSwallowedDuringBoot} beats of
silence. That is the same ${(M.mainThreadBlockedMsDuringBoot / 1000).toFixed(1)} second block from
the section above, seen from the side the 120 BPM law cares about.

Settled is much better but it is NOT clean: ${M.beatMissedPercentSettled}% of beats are still
swallowed whole and ${M.beatLatePercentSettled}% land more than a tenth of a beat late, on a
median gap of exactly ${M.beatMedianGapMsSettled} ms. The median being perfect and the tail
being ragged is the signature of a thread that is mostly free and occasionally busy, which is
what a walk on this build is.

## AND THE SAME THING ON A PHONE'S NETWORK, WHICH IS THE ONE THAT COUNTS

Everything above comes off a local server, so the transfer is free. A phone's is not.
Run again through Chromium's slow-4G profile -- 1.6 Mbit down, 150 ms round trip, which is
the preset everybody means by "a bad signal" -- the same demo, same box, same build:

${M.slow4gTimeToFirstPlayMs == null ? '  Not measured this round.' :
`  the logo appears                 ${(M.slow4gDoorMs / 1000).toFixed(1)} s   (${(M.doorMs / 1000).toFixed(1)} s on the local server)
  the city is drawn                ${(M.slow4gWorldReadyMs / 1000).toFixed(1)} s   (${(M.worldReadyMs / 1000).toFixed(1)} s)
  you can MOVE                     ${(M.slow4gTimeToFirstPlayMs / 1000).toFixed(1)} s   (${(M.timeToFirstPlayMs / 1000).toFixed(1)} s)

So a stranger on a bad signal looks at a blank screen for ${(M.slow4gDoorMs / 1000).toFixed(0)} seconds before the logo
even arrives, and waits ${(M.slow4gTimeToFirstPlayMs / 1000).toFixed(0)} seconds before a thumb does anything. Against a five
second goal that is ${(M.slow4gTimeToFirstPlayMs / 5000).toFixed(0)}x.

One thing gets BETTER on the slow link, and it is worth understanding rather than
celebrating: the beat is fine through the boot (0% swallowed instead of ${M.beatMissedPercentDuringBoot}%),
because when the network is the bottleneck the art arrives in dribbles and the main thread
gets gaps to breathe in. The jam is not caused by the download. It is caused by parsing and
baking the art once it lands, which is why a faster connection makes that part WORSE.`}

## THE BATTERY, AS HONESTLY AS A CONTAINER CAN PUT IT

${M.cpuMinutesPerTenMinutesWalking == null ? 'Not measured this round.' :
`Milliamp-hours need a real handset and nothing here can invent them. What a battery actually
pays for is main-thread CPU time, and that can be measured, over a fixed window with a thumb
held down and again with nobody touching anything:

  standing still, doing nothing     ${M.cpuBusyStandingStillPercent}% of one core
  walking                           ${M.cpuBusyWalkingPercent}% of one core
  ten minutes of walking            ${M.cpuMinutesPerTenMinutesWalking} CPU-minutes

The row asked for ten minutes, so these are ten real minutes each, not a short sample
multiplied up: ${(M.batteryWindowMs / 60000).toFixed(0)} minutes standing still and
${(M.batteryWindowMs / 60000).toFixed(0)} minutes with a thumb held down, back to back.

AND THE INTERESTING NUMBER IS THE FIRST ONE, NOT THE SECOND. Standing still costs
${M.cpuBusyStandingStillPercent}% of a core and playing costs ${M.cpuBusyWalkingPercent}%, so
DOING NOTHING COSTS ${Math.round(100 * M.cpuBusyStandingStillPercent / M.cpuBusyWalkingPercent)}%
OF WHAT PLAYING COSTS. Ten minutes of the game sitting open and untouched burns about
${(M.cpuBusyStandingStillPercent / 100 * 10).toFixed(2)} CPU-minutes. On a phone in a pocket
that is heat and battery for nothing, and it is a much cheaper thing to fix than a frame rate.

These read lower than the ${M.mainThreadBusyWalkingPercent}% in the table above, and both are
right: that one is a five second hold taken moments after the world settles, this one is a ten
minute hold with the beat running steadily. The short window catches the peak, the long one
catches the average, and a battery is drained by the average.

MILLIAMP-HOURS ARE STILL OWED. CPU time is what a battery pays for, but the bill also has a
screen, a radio and a thermal throttle on it, and none of those exist here.`}

## AND ONE FINDING THAT IS NOT A NUMBER

**THE WAKE CARD SITS ON TOP OF THE PAD.** On boot, #daycard is inset:0 over the whole
walked surface, and the browser's own hit test returns the CARD for all eight direction
buttons. A stranger's first presses do nothing. This was found because the instrument's
first walk sample moved nobody and reported a perfectly healthy-looking 0 fps.

## THE SHELL TAX

The walked city is one page, and it can be measured twice: on its own, and inside the demo
that wraps it in an iframe. The steady thing is the COST, not the frame rate.

  standing still, the city alone      ${M.controlIdleBusyPercent != null ? M.controlIdleBusyPercent : '~1'}% of the main thread
  standing still, inside the demo     ${M.idleMainThreadBusyPercent}% of the main thread
  walking, the city alone             ${M.controlMainThreadBusyWalkingPercent}% of the main thread
  walking, inside the demo            ${M.mainThreadBusyWalkingPercent}% of the main thread

A same-origin iframe SHARES its parent's main thread, so every millisecond the shell spends
is a millisecond the city cannot draw in. The frames-per-second difference between the two is
real but noisy (the demo's settled walk ranged ${M.walkFpsSettledWorst} to ${M.walkFpsSettled}
fps across runs, and a later gate run of the same tree read even higher), so the CPU numbers
above are the ones to trust and the ones to watch.

And of the thread the walk does use, only ${M.paintingPercentOfThatBusy}% is painting: the
frame-rate problem in this game is not the drawing.

## HOW THESE WERE TAKEN, AND WHAT THEY ARE NOT

${M.surface}. Every input is a real touch event. Every headline number is the MEDIAN OF
${R.repeatsPerConfiguration} RUNS of that configuration (${R.runCount} runs in all) with its
spread kept beside it in the JSON, because single runs of this disagreed by 3x. Frame rates are frames DELIVERED over wall time, not the median gap
between frames -- the gap distribution is bimodal and its median reports the best moment
of a walk as if it were the whole walk.

AND THE BOX ITSELF IS MEASURED, not assumed. Two yardsticks run inside every pass: an empty
canvas painting on requestAnimationFrame (${M.emptyPageCeilingFps} fps here, so this machine
can deliver 60 and these numbers are about the game), and a fixed lump of integer work timed
in the page (${M.cpuYardstickMs} ms here). The second one exists because the first cannot see
CPU contention at all -- vsync is not contended, so the rAF ceiling reads 60.x on a box that
is crawling. Measured on one tree in one session: first play read 14.1 s on a quiet box and
19.9 s an hour later with nothing in the game changed. The budget records the yardstick it was
set against and the gate scales its time and frame-rate lines by the ratio, clamped, so a busy
afternoon is corrected for and a genuinely unfit machine is refused rather than excused.

STILL OWED:
${R.owed.map(o => '  - ' + o).join('\n')}

## THE ALPHA, WHICH IS THE LINK HE ACTUALLY TAPS

Everything above is the DEMO. The alpha is the other surface, and under the one-link law it
is the only URL he ever gets, so it is measured too:

  tap the link, then MOVE       ${M.alphaTimeToFirstPlayMs == null ? 'not measured' : (M.alphaTimeToFirstPlayMs / 1000).toFixed(1) + ' s'}   (demo ${(M.timeToFirstPlayMs / 1000).toFixed(1)} s)
  walking, once it settles      ${M.alphaWalkFpsSettled == null ? 'not measured' : M.alphaWalkFpsSettled + ' fps'}   (demo ${M.walkFpsSettled} fps)
  walking, first minute         ${M.alphaWalkFpsFirstMinute == null ? 'not measured' : M.alphaWalkFpsFirstMinute + ' fps'}   (demo ${M.walkFpsFirstMinute} fps)
  a fight                       ${M.alphaFightFps == null ? 'not measured' : M.alphaFightFps + ' fps'}   (demo ${M.fightFps} fps)
  beats swallowed once settled  ${M.alphaBeatMissedPercentSettled == null ? 'not measured' : M.alphaBeatMissedPercentSettled + '%'}   (demo ${M.beatMissedPercentSettled}%)

The two files are within a few thousand bytes of each other and both load the same walked
city, so the numbers track closely, which is the point. The gate now boots BOTH every run and
asserts that they still need the same bytes to put a city on screen (measured 2,938 bytes
apart, deterministic to the byte within a sample). The day that number jumps is the day one of
them got a change the other did not, and it is not something anybody would catch by hand.

## THE BUDGET THE GATE NOW HOLDS

The goal (60 / 60 / five seconds) is REPORTED on every gate run and never asserted: the
build misses all three today, and a gate that is red on arrival gets switched off by the
next session that hits it. What is asserted is a RATCHET at today's truth plus the measured
spread, so the day somebody makes this WORSE is a red line instead of a drift nobody sees.

  time to first play          <= ${B.timeToFirstPlayMs} ms
  frames walking, settled     >= ${B.walkFpsSettled} fps
  main thread while walking   <= ${B.mainThreadBusyWalkingPercent} %
  frames in a fight           >= ${B.fightFps} fps
  bytes before you can move   <= ${B.bytesToFirstPlay}
  beats swallowed, settled    <= ${B.beatMissedPercentSettled} %
  and on the alpha, by a BOOT pass (first play, the beat through the boot, the bytes):
  time to first play          <= ${B.alphaTimeToFirstPlayMs} ms
  and the two files must still need the same bytes to draw a city, within ${B.twinByteDriftBytes}

  THE ALPHA'S WALK, FIGHT AND SETTLED BEAT ARE MEASURED HERE AND NOT GATED LIVE, and that is
  a stated blind spot rather than an oversight. A full second surface in the gate measured
  122 seconds against the 60 it had been, in a suite that finishes with forty-nine seconds to
  spare; a boot pass costs twenty and covers what only the alpha can break, which is its own
  shell. The walked city inside it is the same file the demo pass already measures.
  Their budgets (walking >= ${B.alphaWalkFpsSettled} fps, beats swallowed <= ${B.alphaBeatMissedPercentSettled}%)
  are kept here so a refresh keeps tracking them.
  and the host must hand an empty canvas >= ${B.minimumHostCeilingFps} fps, or it cannot judge

Refresh with: \`${R.refreshCommand}\`
Held by: gates/fps_on_a_phone_gate.js   Taken by: gates/bohemia_phone_perf.js
`;
}

/* ---- CLI ---------------------------------------------------------------- */
async function main() {
  const a = process.argv.slice(2);
  const arg = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
  const has = k => a.includes(k);
  const pages = arg('--page') ? [arg('--page')] : ['alpha', 'demo'];
  const cpus = arg('--cpu') ? [Number(arg('--cpu'))] : [1, 4];
  const net = arg('--net', 'none');
  const opts = {
    net, holdMs: Number(arg('--hold', 6000)), fightMs: Number(arg('--fightms', 4000)),
    battery: has('--battery'), batteryMs: Number(arg('--batteryms', 30000)),
    fight: !has('--nofight'), log: s => console.log(s)
  };
  const reps = Number(arg('--repeat', 1));
  if (has('--record')) opts.shotPath = path.join(ROOT, 'records/BOHEMIA_PHONE_PERF_FIRST_SCREEN_9_5_26.png');
  const runs = [];
  const summaries = [];
  if (!has('--nocontrol')) {
    for (const c of cpus) {
      const group = [];
      for (let k = 0; k < reps; k++) {
        console.log('\n=== THE WALKED CITY ON ITS OWN (the control) at CPU x' + c +
                    (reps > 1 ? '  [run ' + (k + 1) + ' of ' + reps + ']' : '') + ' ===');
        const r = await measureControl(Object.assign({}, opts, { cpu: c }));
        console.log('  frames offered  : ' + r.idleCeilingFps + ' fps to the city page, vs ' +
                    r.emptyPageCeilingFps + ' fps to an empty page');
        console.log('  idle main thread: ' + r.idleCpu.busyPercent + '% busy');
        console.log('  WALKING         : ' + r.walk.rendersPerSecond + ' fps delivered, ' +
                    r.walk.renderCostMs.med + ' ms a frame, main thread ' + r.walk.cpu.busyPercent +
                    '% busy' + (r.walk.valid ? '' : '   <-- INVALID SAMPLE, the thumb never moved anybody'));
        runs.push(r); group.push(r);
      }
      summaries.push(summarise(group));
    }
  }
  for (const p of pages) {
    for (const c of cpus) {
     const group = [];
     for (let k = 0; k < reps; k++) {
      console.log('\n=== ' + p.toUpperCase() + ' at CPU x' + c +
                  (net !== 'none' ? ' on ' + net : '') +
                  (reps > 1 ? '  [run ' + (k + 1) + ' of ' + reps + ']' : '') + ' ===');
      const r = await measure(Object.assign({}, opts, { page: p, cpu: c }));
      console.log('  first play      : ' + r.firstPlay.firstStep + ' ms' +
                  (r.firstPlay.cardWasInTheWay ? '  (a card was over the pad)' : ''));
      console.log('  to first play   : ' + (r.transfer.bytesToFirstPlay / 1048576).toFixed(2) +
                  ' MB;  by the end of the run ' + (r.transfer.bytesOverTheWire / 1048576).toFixed(2) +
                  ' MB in ' + r.transfer.requests + ' requests');
      console.log('  FIRST-MINUTE WALK: ' + (r.walkFirstMinute ? r.walkFirstMinute.rendersPerSecond : '?') +
                  ' fps while the art is still landing');
      console.log('  frames offered  : ' + r.rafCeiling.best + ' fps inside the shell, vs ' +
                  r.emptyPageCeilingFps + ' fps to an empty page in the same browser');
      console.log('  WALKING         : ' + r.walk.rendersPerSecond + ' fps delivered (' +
                  r.walk.fpsWhileAnimating + ' fps in the good bursts), ' +
                  r.walk.renderCostMs.med + ' ms a frame, main thread ' +
                  r.walk.cpu.busyPercent + '% busy' +
                  (r.walk.valid ? '' : '   <-- INVALID SAMPLE, the thumb never moved anybody'));
      if (r.beatDuringBoot && r.beatDuringBoot.watched)
        console.log('  THE BEAT        : ' + r.beatDuringBoot.latePercent + '% late and ' +
                    r.beatDuringBoot.missedBeatPercent + '% of beats swallowed whole during boot; ' +
                    (r.beatSettled && r.beatSettled.watched ? r.beatSettled.latePercent + '% late once settled (median gap ' + r.beatSettled.gapMs.med + 'ms, due ' + r.beatSettled.beatMs + 'ms)' : 'settled not measured'));
      if (r.fight) console.log('  FIGHTING        : ' + (r.fight.reached
        ? r.fight.fpsWhileAnimating + ' fps' : 'NOT REACHED -- ' + r.fight.why));
      if (r.battery) console.log('  CPU walking     : ' + r.battery.walking.busyPercent +
                  '% busy -> ' + r.battery.cpuMinutesPerTenMinutesWalking + ' CPU-min per 10 min');
      runs.push(r); group.push(r);
     }
     summaries.push(summarise(group));
    }
  }
  console.log('\n================ MEDIANS ================');
  for (const S of summaries) {
    console.log(S.page + ' x' + S.cpuThrottle + ' (' + S.repeats + ' run(s))');
    for (const k of Object.keys(S)) {
      const v = S[k];
      if (v && typeof v === 'object' && v.med != null)
        console.log('   ' + k.padEnd(32) + v.med + '   [' + v.lo + ' .. ' + v.hi + ']');
    }
  }
  const outf = arg('--json');
  if (outf) {
    fs.writeFileSync(outf, JSON.stringify({ summaries, runs }, null, 2));
    console.log('\nwrote ' + outf);
  }
  if (has('--record')) {
    const R = buildRecord(summaries, runs);
    const j = path.join(ROOT, 'records/BOHEMIA_PHONE_PERF_9_5_26.json');
    const m = path.join(ROOT, 'records/BOHEMIA_PHONE_PERF_9_5_26.md');
    fs.writeFileSync(j, JSON.stringify(R, null, 2));
    fs.writeFileSync(m, recordProse(R));
    console.log('wrote ' + j + '\nwrote ' + m);
  }
  return { summaries, runs };
}

module.exports = { measure, measureControl, pollUntil, beatCheck, cpuYardstick, WITNESS, summarise, median, awaitQuiet, buildRecord, recordProse, padPointsTop, clearTheWay, bootToPlay, walkSample, idleSample, rafCeiling, padPoints,
                   startServer, requirePlaywright, PHONE, PAGES, NETS, stats,
                   touchDown, touchMove, touchUp, cpu, cpuDelta, PROBE };

if (require.main === module) {
  main().then(() => process.exit(0)).catch(e => { console.error('ERR ' + e.message); process.exit(1); });
}
