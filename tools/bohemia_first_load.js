/* HOW LONG UNTIL THE TITLE, AND UNTIL NEW GAME IS READY (PLUMBER 10/9, row [first load])
   ================================================================================
   PAOLO 10/5: "I feel like I gotta wait 40 seconds for this shit to load."
   Rule 66a: the title paints within two seconds of the tap, the world loads behind it,
   NEW GAME and CONTINUE light when it is ready. Rule 72, release line 12: about 17 MB
   before the first frame; time to first tap on cell data, measured.

   One reading = a FRESH browser (cold cache, no service worker yet: a stranger's first
   open), the demo page, through the one driver, on a phone-shaped CPU (4x throttle) and,
   when asked, a phone's network. Recorded from INSIDE the page, in ms since the tap:
     first paint     the browser's own first-contentful-paint
     title           the first frame with the title layer on screen (#title, not gone)
     buttons         the first frame its menu is visible (NEW GAME, CONTINUE, SETTINGS)
     ready           the game sets __LOAD_READY: the loading bar goes and NEW GAME is live
   and from the browser's network events: every file, its bytes, when it finished, so the
   bytes that had to arrive BEFORE the title are a list with sizes.

   node tools/bohemia_first_load.js [runs]      the demo at 4x CPU, then 4x + LTE
   require(...).readOnce(open, { throttle, net })
   ================================================================================ */
'use strict';
const path = require('path');

const ARM = `(() => {
  if (window.top !== window || window.__BOOT_T) return;
  const T = window.__BOOT_T = { title: null, buttons: null, ready: null, fcp: null };
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint' && T.fcp === null) T.fcp = e.startTime; })
    .observe({ type: 'paint', buffered: true }); } catch (e) {}
  const shown = (el) => { if (!el) return false; const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  /* PLUMBER 14 C 12/5 (rule 512(c)): THE ALPHA'S OWN DOOR. The workshop with no save never builds the title (its start screen skips
     itself: T.skipped 'workshop'); its door is the picks, #front, and its button is BEGIN, #fronttap (lit by __LOAD_READY like NEW GAME).
     The demo's flag is set in its head, before #front is parsed, so the demo is always read by its title */
  const tick = (now) => {
    let t = document.getElementById('title'), btn = null;
    if (!t && !window.__BOHEMIA_DEMO_BUILD) { const f = document.getElementById('front'); if (f) { t = f; btn = document.getElementById('fronttap'); T.door = 'front'; } }
    else if (t) T.door = 'title';
    if (T.title === null && t && !t.classList.contains('gone') && shown(t)) T.title = now;
    if (T.buttons === null && t && !t.classList.contains('gone')) {
      const m = btn || t.querySelector('.m') || t.querySelector('.menu');
      if (m && shown(m)) T.buttons = now; }
    if (T.ready === null && window.__LOAD_READY) T.ready = now;
    if (T.title === null || T.buttons === null || T.ready === null) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();`;

const LTE = { down: 12000, up: 3000, rtt: 70 };      /* a typical LTE phone: 12 Mbit/s down, 70 ms */

/* ONE READING, WITH NOBODY TOUCHING THE GLASS. The driver opens the page with its door
   left alone (opts.bare: no knock, no tap), because a stranger who has just opened the link
   has not tapped anything yet, and a driver that knocks mid-load changes what it measures. */
async function readOnce(open, o) {
  o = o || {};
  /* SERVED LIKE GITHUB PAGES (cache rules and gzip) unless a caller says otherwise: without them the
     test server, not the game, decides how many bytes a phone pays for */
  const d = await open(Object.assign({ bare: true, file: o.file || 'BOHEMIA_DEMO.html', arm: ARM, netlog: true,
    pages: o.pages !== false, throttle: o.throttle || 4 }, o.net ? { net: o.net } : {}, o.serve ? { serve: o.serve } : {},
    o.stripped ? { stripped: true } : {},     /* PLUMBER 14 12/4: the code as the deploy serves it, comments stripped */
    o.profile ? { profile: o.profile } : {}, o.gpu ? { gpu: true } : {}));   /* EYES 5 12/4 (rule 512(c)): a cheap laptop's screen and its integrated graphics */
  try {
    const t0 = Date.now(); let T = null;
    while (Date.now() - t0 < (o.wait || 240000)) {
      T = await d.page.evaluate(() => window.__BOOT_T ? Object.assign({}, window.__BOOT_T) : null).catch(() => null);
      if (T && T.ready !== null && T.title !== null && T.buttons !== null) break;
      await d.page.waitForTimeout(500);
    }
    T = T || {};
    /* [the one stopwatch] 10/17: o.linger (ms) keeps the page open after the door so what loads AFTER
       it is on the netlog too; without it the reading stops the moment NEW GAME is live. */
    if (o.linger && T.ready !== null) await d.page.waitForTimeout(o.linger);
    /* THE PAGE'S OWN DOWNLOAD. The browser's network events report every navigated document as 0
       bytes (measured 10/9: the 2.4 MB page and the 1.9 MB map both read 0 KB), so a later full
       re-read of the page had no first copy to match. The page's own timing records know: the
       navigation entry for the page, and the iframe entries for the frames it opened. */
    const sizes = await d.page.evaluate(() => {
      const n = performance.getEntriesByType('navigation')[0];
      const strip = (u) => u.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
      return { main: n ? [strip(n.name), n.transferSize] : null,
        frames: performance.getEntriesByType('resource').filter(e => e.initiatorType === 'iframe').map(e => [strip(e.name), e.transferSize]) };
    }).catch(() => ({ main: null, frames: [] }));
    const docSize = {}; if (sizes.main) docSize[sizes.main[0]] = sizes.main[1]; for (const [u, b] of sizes.frames) docSize[u] = b;
    /* PLUMBER 14 C 12/5: A FRAME STILL LOADING IS NOT FREE. The page's iframe entry is filed only when the frame's own load event fires;
       the alpha's city frame (1.15 MB) fires it after BEGIN lights about half the time, so two readings of the same door read 5.2 and 6.4
       MB. Every frame is asked for its own navigation entry, which it has as soon as its document arrived */
    for (const fr of d.page.frames()) {
      if (fr === d.page.mainFrame()) continue;
      const e = await fr.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return n ? [location.pathname, n.transferSize] : null; }).catch(() => null);
      if (e && e[1] > 0 && !(e[0] in docSize)) docSize[e[0]] = e[1];
    }
    const zlib = require('zlib'), fs = require('fs');
    const ROOT = path.join(__dirname, '..');
    const wire = {};
    const wireSize = (u) => { if (u in wire) return wire[u];
      const OV = process.env.BOHEMIA_SERVE_OVERLAY, ov = OV ? path.join(OV, u.replace(/^\//, '')) : null;   /* the file the driver served */
      const f = (o.serve && o.serve[u]) || (ov && fs.existsSync(ov) ? ov : path.join(ROOT, u.replace(/^\//, '')));
      let buf; try { buf = fs.readFileSync(f); } catch (e) { return (wire[u] = 0); }
      if ((o.stripped || process.env.BOHEMIA_SERVE_STRIPPED === '1') && !(o.serve && o.serve[u]) && /\.(m?js|html?)$/i.test(f)) {
        try { const r = require(path.join(__dirname, 'bohemia_strip_comments.js')).stripFile(f); if (r.saved > 0) buf = Buffer.from(r.out); } catch (e) {} }
      const w = (o.pages !== false && /\.(html?|js|mjs|json|css|txt|svg|md)$/i.test(f)) ? zlib.gzipSync(buf, { level: 6 }).length : buf.length;
      return (wire[u] = w); };
    /* PLUMBER 14, 12/4 (rule 512(c)): WHAT THE SERVICE WORKER ANSWERED IS COUNTED AT ITS WIRE SIZE. The worker (network first, and a
       stranger's browser has nothing cached) fetched it whole and zipped, then handed it to the page, and the page's own events get the
       count wrong BOTH WAYS: some read the unzipped size (the city page 6.3 MB, its wire 2.3 MB) and some read 0 (the city tiles, 1.1 MB
       on the wire, the fight page, the town screen: invisible). Such a response (the driver marks it sw) counts the file's own size on
       the wire, read from the disk the way the server sends it; a request cancelled or failed keeps what it read. Measured 12/4 on the
       demo, main 2e6cb4fba: the old count read 12.0 MB 'before ready' with both errors in it; the wire's own count is in
       records/BOHEMIA_THE_WEIGHT.json (tools/bohemia_the_weight.js --measure). */
    /* ONCE: the worker's fetch goes through the browser's own cache (Pages says max-age=600), so the second time a page asks the worker
       for a file it already fetched, nothing crosses the wire; only the FIRST answer for an address counts its wire size */
    const crossed = new Set();
    const net = d.netlog.map(n => (n.type === 'Document' && !n.bytes && docSize[n.url]) ? Object.assign({}, n, { bytes: docSize[n.url] }) : n)
      .slice().sort((a, b) => (a.startMs || 0) - (b.startMs || 0))
      .map(n => {
        if (n.sw && n.how === 'finished' && !/^data:/.test(n.url) && wireSize(n.url) > 0) {
          const first = !crossed.has(n.url); crossed.add(n.url);
          return Object.assign({}, n, { bytes: first ? wireSize(n.url) : 0, pageSaw: n.bytes });
        }
        if (n.bytes > 0) crossed.add(n.url);
        return n;
      });
    /* PLUMBER 14 C 12/5: A FRAME'S DOCUMENT ASKED FOR BEFORE THE DOOR IS BEFORE THE DOOR. Its 'finished' can come long after its bytes
       (the alpha's city page, answered by the service worker: asked at 2.4 s, its own scripts fetched from it by 3 s, 'finished' at 20.3 s,
       BEGIN lit at 17.9 s), and nothing in a frame runs until its document arrived, so counting it by its finish dropped 1.15 MB from
       half the alpha's readings. A document is counted when it was asked for; every other file when it finished */
    const before = (ms) => ms == null ? null : net.filter(n => (n.endMs != null && n.endMs <= ms)
      || (n.type === 'Document' && n.how === 'finished' && n.startMs != null && n.startMs <= ms));
    const sum = (a) => a ? a.reduce((s2, n) => s2 + (n.bytes || 0), 0) : null;
    const big = (a) => a ? a.slice().sort((x, y) => y.bytes - x.bytes).slice(0, 8)
      .map(n => ({ url: n.url, kb: Math.round(n.bytes / 1024), endMs: n.endMs })) : [];
    /* THE SAME FILE DOWNLOADED TWICE before NEW GAME is ready: two responses that each carried at
       least half of the file's largest response. A cache hit or a 304 is a request, not a download,
       and the first cut of this count called those duplicates (measured 10/9: with Pages' caching the
       "twice" list fell from 15 files to the ones that really crossed the wire twice). data: URLs are
       inline, not downloads. A read stopped early on purpose carries a fraction, so it is not a copy. */
    /* ONE YARDSTICK FOR "A FULL COPY": the file's own size on the wire, read from disk (gzipped when
       served like Pages, as text is). Comparing responses with each other mixed units: the page's
       navigation reads its decoded size (6.0 MB) while a re-read reads compressed (2.4 MB), and the
       re-read looked like 40% of a copy. A response of at least half the file is a copy. (wireSize is above, PLUMBER 14) */
    const groups = {};
    for (const n of (before(T.ready) || net)) { if (/^data:/.test(n.url)) continue; (groups[n.url] = groups[n.url] || []).push(n.bytes || 0); }
    const twice = Object.entries(groups).map(([u, bs]) => { const w = wireSize(u);
      const full = bs.filter(b => w > 4096 && b >= 0.5 * w).length; return { url: u, times: full, mb: +(bs.reduce((a, b) => a + b, 0) / 1048576).toFixed(2) }; })
      .filter(t => t.times > 1);
    return { says: d.says(), throttle: o.throttle || 4, net: o.net || null,
      fcp: T.fcp, title: T.title, buttons: T.buttons, ready: T.ready, door: T.door || null,
      bytesBeforeTitle: sum(before(T.title)), bytesBeforeReady: sum(before(T.ready)), bytesAll: sum(net),
      /* [the one stopwatch] 10/17: how many files cross the wire before and after the door (data: URLs are inline, not files) */
      filesBeforeReady: before(T.ready) ? before(T.ready).filter(n => !/^data:/.test(n.url)).length : null,
      filesAll: net.filter(n => !/^data:/.test(n.url)).length,
      filesBeforeTitle: before(T.title) ? before(T.title).length : null,
      biggestBeforeTitle: big(before(T.title)),
      /* PLUMBER 7 11/7 (rule 418(a)): what NEW GAME waits behind, the biggest twenty */
      biggestBeforeReady: before(T.ready) ? before(T.ready).slice().sort((x, y) => y.bytes - x.bytes).slice(0, 20).map(n => ({ url: n.url, kb: Math.round(n.bytes / 1024), endMs: n.endMs })) : [],
      /* PLUMBER 14 12/4 (rule 512(c)): every file that crossed the wire before NEW GAME, once each, at its counted bytes (THE WEIGHT
         gate re-reads these from the disk every run: tools/bohemia_the_weight.js --measure writes them down) */
      allBeforeReady: before(T.ready) ? Object.values(before(T.ready).filter(n => !/^data:/.test(n.url)).reduce((m, n) => {
        if (!m[n.url] || n.bytes > m[n.url].bytes) m[n.url] = { url: n.url, bytes: n.bytes || 0, sw: !!n.sw, from: n.from || '' }; return m; }, {})) : [],
      twice, errs: d.errs.length };
  } finally { await d.close(); }
}

const s = (ms) => ms == null ? 'never' : (ms / 1000).toFixed(1) + ' s';
const mb = (b) => b == null ? '?' : (b / 1048576).toFixed(1) + ' MB';
function line(r) {
  return 'first paint ' + s(r.fcp) + ' | title ' + s(r.title) + ' | buttons ' + s(r.buttons) + ' | NEW GAME ready ' + s(r.ready)
    + ' | before the title: ' + mb(r.bytesBeforeTitle) + ' in ' + r.filesBeforeTitle + ' files | before ready: ' + mb(r.bytesBeforeReady);
}

module.exports = { ARM, LTE, readOnce, line };

if (require.main === module) {
  const { open } = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
  const runs = +process.argv[2] || 2;
  (async () => {
    for (const [name, o] of [['4x CPU, no network limit', { throttle: 4 }], ['4x CPU + LTE (12 Mbit/s, 70 ms)', { throttle: 4, net: LTE }]]) {
      for (let i = 0; i < runs; i++) {
        const r = await readOnce(open, o);
        console.log(name + ' #' + (i + 1) + ': ' + line(r));
        r.twice.forEach(t => console.log('     TWICE ' + t.times + 'x  ' + t.mb + ' MB  ' + t.url));
        if (i === 0) r.biggestBeforeTitle.forEach(b => console.log('     ' + String(b.kb).padStart(6) + ' KB  ' + b.url + '  (done ' + s(b.endMs) + ')'));
      }
    }
    process.exit(0);
  })().catch(e => { console.error(e); process.exit(1); });
}
