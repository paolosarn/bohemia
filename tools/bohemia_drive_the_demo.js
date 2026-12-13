/* ============================================================================
   DRIVE THE DEMO LIKE A PLAYER (9/13/26, LIFE + CITY lane)

   Rule 14: THE DEMO'S FIRST FIVE MINUTES ON A PHONE IS THE ONLY MEASURE OF THE GAME.
   You cannot measure that by setting variables. This lane proved it twice, expensively:

     [tiles not slabs]  I set TW by hand, rendered, and reported "zero images at every
                        zoom". The game recomputes TW every frame from its own zoom, so
                        I had measured a camera the game never has. Two screenshots
                        labelled TW=18 and TW=28 came back PIXEL-IDENTICAL and I nearly
                        read them as a before/after. The real number was the opposite.
     [freeway reads]    Same again with city.x and MODE: four attempts at a before/after
                        picture, every one a frame the game repainted before the shutter.

   SO THIS DRIVES REAL POINTER EVENTS AT REAL SCREEN COORDINATES, and it exists because
   four separate traps sit between a script and the glass. Every one cost this lane a
   round:

     1. THE IFRAME OFFSET. The canvas lives in an iframe, so a rect measured inside it
        is iframe-relative. A tap needs the frame's own box added or it lands nowhere.
     2. THE CARD. A card sits over the glass at the door and eats every tap silently --
        the whole screen reads as "nothing happened". ITS BUTTON SAYS "GET UP". I
        guessed NOT NOW / SKIP / CLOSE / OK, none of which exist, and got a clean
        "nothing moved" from all four.
     3. A TEXT SELECTOR IS NOT A FINGER. Clicking by text matched a hidden copy and
        did nothing; a touch at the element's real screen position worked.
     4. ASSIGNMENT IS NOT INPUT. MODE, TW, city.x and CZOOM are all recomputed by the
        loop. The only honest way in is the control a player uses.

   WHAT IT ANSWERS, measured on the shipped demo 9/13:
     - the way into CITY mode is the PINCH, and it works on the first hard squeeze
       (HZOOM 44 -> 11, mode human -> city). The round button is deliberately quiet
       when nothing is in front of you and the CITY chip is built but never appended,
       so the pinch is the only door -- and it opens.
     - on foot the walked surface paints 37.4M pixels of ART against 9.2M of flat fill:
       FOUR FIFTHS OF WHAT HE SEES IS ART. "the streets don't look like streets" is
       therefore not a missing renderer; the pixels are there and they read flat.

   USE IT:  const D = require('./tools/bohemia_drive_the_demo.js');
            const d = await D.open();          // boots the demo, clears the card
            await d.pinchOut();                // crosses the seam into CITY
            await d.shot('/tmp/x.png');        // the canvas only, no chrome
            console.log(await d.state());
            await d.close();
   ========================================================================== */
'use strict';
/* this box's Playwright first; a machine without it (GitHub's runner, .github/workflows/weight.yml) uses the one it installed */
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
               '.json': 'application/json', '.png': 'image/png',
               '.webmanifest': 'application/manifest+json' };

/* ---- WHAT THIS DRIVER UNDERSTANDS, AND WHAT IT DOES WITH ANYTHING ELSE ----
   (9/22, PLUMBER, row [driver says].)

   PEOPLE (f75eb900) and SOUNDS (c6566f47) both asked this driver for the ALPHA in the
   same round and both got the DEMO. `opts.alpha` was not a thing it read, so it was
   dropped in silence, the baked demo opened, and an alpha change measured on it came
   back as A BELIEVABLE WRONG NUMBER WITH NO ERROR.

   Reproduced before fixing:
       asked for: { alpha: true }
       opened   : BOHEMIA_DEMO.html
       stamp    : DEMO - BUILD 9/21f - NOTHING POPS UP

   A red is an argument. A believable wrong number is a lane spending a round chasing a
   change that was never in the file it looked at, and neither lane had any way to know.

   THE NAME WAS NEVER THE REAL BUG. `alpha` is simply the one that got misspelled first;
   `page`, `useAlpha`, `flie` would all have been dropped exactly the same way. So this
   driver now knows its own vocabulary and REFUSES anything outside it. An option a tool
   does not understand is a question it was asked and did not answer, and answering with
   a number anyway is the whole failure. */
/* 'door' and 'runtab' ADDED 9/24 BY THE LANE THAT FORGOT THEM (UI). I introduced both
   knobs on 9/23 (TRAP 6 and TRAP 7 below) and did not put them in this list, so the very
   first caller that tried to pass one -- my own throttled probe -- got a throw from the
   guard that exists to catch exactly this. The list is the vocabulary; a knob that is not
   in it does not exist. */
/* 'base' ADDED 11/6 BY PLUMBER 6 (rule 418(a), the live site's real weight): a site root to open instead of this little server,
   e.g. 'https://paolosarn.github.io/bohemia'. Only GitHub's runner can reach the live site (this box's proxy refuses github.io),
   so .github/workflows/weight.yml is its one caller. Unset, nothing changes. */
/* 'gpu' ADDED 11/7 BY PLUMBER 7 (rule 418(c), 'any kid on a little laptop'): THIS BOX DRAWS EVERY CANVAS IN SOFTWARE ON THE PAGE'S OWN
   THREAD (Chromium reports 2d_canvas 'unavailable_software': SwiftShader is not trusted for it), so a 4x CPU throttle multiplies every
   pixel the map paints, which no phone and no laptop with integrated graphics does: theirs is drawn by the GPU, off the page's thread.
   gpu: true launches with the GPU's canvas on (SwiftShader as the GPU, in its own process, untouched by the throttle): the page's
   thread records the drawing and the GPU process paints it, the shape of a cheap laptop's integrated graphics or a phone. Unset,
   nothing changes. */
const GPU_ARGS = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--enable-gpu-rasterization', '--use-angle=swiftshader', '--enable-accelerated-2d-canvas'];
/* PLUMBER 16, 12/5/26 (ask row 870, VAMILY rule 512(c), 'every checker honest'): MEASURED on this box's Chromium (158), the args above
   no longer do what the comment above says: the browser target's SystemInfo reads 2d_canvas 'unavailable_software', rasterization
   'disabled_software', gpu_compositing 'disabled_software' with them and without them (SwiftShader through GL is refused for the 2D
   canvas now), so gpu: true still draws every canvas in software ON THE PAGE'S THREAD and a 4x throttle multiplies every pixel. That is
   left as it is (every gate that passes gpu: true keeps the numbers it was written against). gpu: 'vk' is the shape the comment means:
   SwiftShader as a Vulkan GPU, which this Chromium accepts (2d_canvas 'enabled', rasterization 'enabled_force', gpu_compositing
   'enabled'): the page's thread records, the GPU process paints on its own cores, untouched by the throttle. SwiftShader paints far
   slower per pixel than a laptop's GPU, so a frame there is still a floor; what it shows truly is what the PAGE'S THREAD costs. */
const GPU_ARGS_VK = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--use-vulkan=swiftshader', '--enable-features=Vulkan,DefaultANGLEVulkan,VulkanFromANGLE', '--use-angle=vulkan', '--enable-gpu-rasterization', '--enable-accelerated-2d-canvas'];
const KNOWN_OPTS = ['profile', 'alpha', 'again', 'arm', 'bare', 'base', 'beforeGoto', 'beforeTap', 'boot', 'door', 'engage', 'file', 'fog', 'gpu', 'keepCards', 'maker',
                    'net', 'netlog', 'noWorker', 'pages', 'runtab', 'serve', 'settle', 'stripped', 'throttle', 'walk', 'warmup', 'world'];
/* 'walk' ADDED 11/21 BY FIXES 3 (__THE_ALPHA_OPENS_ON_THE_MAP__, rule 38(b)): the alpha's city now opens on the map, as the demo's
   does, and the walked street lives only on the bench. walk: true keeps the alpha's city on the bench's walk (window
   __BOH_THE_BENCH_WALKS in every document before its scripts), for the checkers that hold what lives there (the walk director's
   moments, the pad's hold, the stride). No player meets it. Unset, the alpha is the game. */
/* THE WAITS ARE MILLISECONDS, AND ONLY MILLISECONDS (PLUMBER 9/29, [one driver]). Every one
   of these is read as `opts.x || default` and compared against a clock, so `runtab: true`
   became a wait of ONE millisecond: one try, and a pass only when the RUN box happened to
   be there already. This lane's own map-density tool did exactly that for a round and got
   lucky. A wrong type now throws, the same way an unknown option does. */
const MS_OPTS = ['boot', 'door', 'runtab', 'settle', 'world'];
const ALPHA_FILE = 'BOHEMIA_ALPHA_0_9.html';
const DEMO_FILE = 'BOHEMIA_DEMO.html';

/* __A_ROAD_FIGHT_OFF_THE_TOWN__ (PLUMBER 8, 11/10/26, the full suite). Since A TOWN IS ALWAYS A DOOR (11/6) and A TOWN IS SAFE
   (CAMP 10/26, rule 273(b)), a road crew met on a town's painted ground, or right outside it, is held at the town's door: no fight
   starts there. The demo starts him in a town, so a check that steps once and calls roadContactFight met them on the town's ground
   on some seeds and on the road on others: SCRAP IS TAPE, OPTIMIZE LOOT, THE HEAL BUTTON, ONE FIGHT and THE ONE SONG went red on
   the seeds that start near a town's edge (measured: the same call true on one boot, false on the next). This is the one way off:
   pass it to the map frame's evaluate before the road fight; it puts the party on the nearest cell that is no town's ground and
   no town's safe square (the receipt gate's own walk, 11/9) and says where. Never used to dodge a fight the game should refuse:
   it only moves the party, the game decides. */
function offTheTown() {
  try { stepOnce(0); stepOnce(4); } catch (_e) {}
  const free = (x, y) => { try { return !townGround(x, y) && !townSafeAt(x, y) && (typeof cityWalkable !== 'function' || cityWalkable(x, y)); } catch (_e) { return true; } };
  try { TOWN_EXIT = null; } catch (_e) {}
  if (free(city.x, city.y)) return [city.x, city.y];
  for (let r = 1; r < 60; r++) for (let a = 0; a < 16; a++) {
    const x = Math.round(city.x + Math.cos(a * Math.PI / 8) * r), y = Math.round(city.y + Math.sin(a * Math.PI / 8) * r);
    if (free(x, y)) { city.x = x; city.y = y; return [x, y]; }
  }
  return null;
}
/* and the fight handed over from there: asked again each second (the map's road parties load after the door on a busy box) until
   the map hands it over, then the fight frame once its board and men are in. Returns the fight frame, or null. */
async function roadFightOffTheTown(d, ev, waitMs) {
  const p = d.page, fr = d.fr; ev = ev || { id: 'toll_crew', name: 'the toll crew', seq: 1 };
  await fr.evaluate(offTheTown).catch(() => null);
  let handed = false;
  for (let i = 0; i < 60 && !handed; i++) {
    handed = await fr.evaluate((e) => { try { return !!roadContactFight(e); } catch (_e) { return false; } }, ev).catch(() => false);
    if (!handed) await p.waitForTimeout(1000);
  }
  if (!handed) return null;
  const t0 = Date.now();
  while (Date.now() - t0 < (waitMs || 90000)) {
    const h = await p.$('#fightFrame'); const c = h && await h.contentFrame();
    if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) return c;
    await p.waitForTimeout(150);
  }
  return null;
}

/* PLUMBER 14, 12/4 (rule 512(c)): a code file as the deploy publishes it (comments stripped, the same tree), cached on the disk by its
   path, size and time; the original's path when nothing could be stripped */
function strippedCopy(f) {
  try {
    const st = fs.statSync(f), key = require('crypto').createHash('sha1').update(f + '|' + st.size + '|' + st.mtimeMs).digest('hex');
    const dir = path.join(require('os').tmpdir(), 'bohemia_stripped'), out = path.join(dir, key + path.extname(f));
    if (fs.existsSync(out)) return out;
    const r = require(path.join(__dirname, 'bohemia_strip_comments.js')).stripFile(f);
    if (!(r.saved > 0)) return f;
    fs.mkdirSync(dir, { recursive: true });
    const tmp = out + '.' + process.pid; fs.writeFileSync(tmp, r.out); fs.renameSync(tmp, out);
    return out;
  } catch (e) { return f; }
}

/* PLUMBER 14 B, 12/4 (rule 512(c)): a file the deploy publishes changed (tools/bohemia_publish_list.js siteCopy), written once a run to
   a file named by its content; the source's own path when the deploy copies it as it is */
const SITE_COPIED = {};
function siteCopied(rel, f) {
  try {
    if (rel !== 'slices/fight_rig/packed/index.json') return f;
    if (SITE_COPIED[rel]) return SITE_COPIED[rel];
    const c = require(path.join(__dirname, 'bohemia_publish_list.js')).siteCopy(rel); if (c === null) return f;
    const dir = path.join(require('os').tmpdir(), 'bohemia_site_copies'), out = path.join(dir, require('crypto').createHash('sha1').update(c).digest('hex') + path.extname(f));
    if (!fs.existsSync(out)) { fs.mkdirSync(dir, { recursive: true }); const tmp = out + '.' + process.pid; fs.writeFileSync(tmp, c); fs.renameSync(tmp, out); }
    return (SITE_COPIED[rel] = out);
  } catch (e) { return f; }
}

async function open(opts) {
  opts = opts || {};
  const strange = Object.keys(opts).filter(k => KNOWN_OPTS.indexOf(k) < 0);
  if (strange.length) {
    throw new Error('the driver does not understand ' + strange.join(', ')
      + '. It knows: ' + KNOWN_OPTS.join(', ') + '. This throws instead of ignoring you '
      + 'because a dropped option is how PEOPLE and SOUNDS both measured the demo while '
      + 'asking for the alpha, and got a believable wrong number with no error.');
  }
  const badMs = MS_OPTS.filter(k => k in opts && !(typeof opts[k] === 'number' && opts[k] > 0));
  if (badMs.length) {
    throw new Error('the driver reads ' + badMs.join(', ') + ' as a wait in MILLISECONDS; got '
      + badMs.map(k => k + '=' + JSON.stringify(opts[k])).join(', ') + '. `true` would be a wait of '
      + 'one millisecond. Leave it out for the default, or give a number.');
  }
  /* alpha: true is the plain way to ask, and file: still wins if both are given, because
     a caller naming an exact file has been more specific than a caller naming a surface. */
  const WANT = opts.file || (opts.alpha ? ALPHA_FILE : DEMO_FILE);
  /* EXTENDED 9/20 (PLUMBER, rule 14(g), for [never worse] under Paolo's rule 18c).
     opts.serve maps a URL to a file ANYWHERE on disk, so a CANDIDATE cut sitting in a
     throwaway tree can be walked while every chunk it loads still comes from the real
     slices/. The ratchet has to score the cut the tree is ABOUT to push, and rule 14(a)
     says only RUN re-cuts the demo, so writing a candidate into slices/ is not open to
     this lane and would collide with whoever else is working. One map, opt-in, and the
     server behaves exactly as before when nobody passes it. */
  const serve = opts.serve || {};
  /* opts.pages (PLUMBER 10/9, [first load]): SERVE LIKE GITHUB PAGES. This little server sends no
     caching rules, so a browser re-downloads every file it asks for twice, and no compression, so
     text crosses the wire at full size. The real site (GitHub's documented behaviour; github.io is
     refused by this box's proxy, so it could not be read live) sends Cache-Control: max-age=600, an
     ETag, Last-Modified, answers If-None-Match with 304, and gzips text. A byte count taken without
     those blames the game for the test server. Off unless asked, so no other caller changes. */
  const zlib = require('zlib');
  const TEXTY = /\.(html?|js|mjs|json|css|txt|svg|md|webmanifest)$/i;
  /* EXTENDED 10/24 (RUN, [the crash and the save], rule 141: 'when it crashes and I reload, it doesn't remember').
     opts.again: a driver this one already opened. The game opens AGAIN on the SAME PHONE: the same browser, the same
     context (so the same storage), the same server and port (storage is per origin, and the port is in the origin),
     in a new tab, the way he reopens the link after the tab died. The old tab is the caller's to have crashed first
     (page.goto('chrome://crash'): the renderer dies with no pagehide, no unload, no last word, like a phone killing it). */
  const again = opts.again || null;
  const server = again ? again.server : http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    /* PLUMBER 14, 12/4 (rule 512(c)): BOHEMIA_SERVE_OVERLAY=<folder> serves a file from that folder when it has one, else from the repo,
       so any gate can play what the DEPLOY builds (the site folder after tools/bohemia_strip_comments.js) instead of the repo's copy */
    const OV = process.env.BOHEMIA_SERVE_OVERLAY, ov = OV ? path.join(OV, u.replace(/^\//, '')) : null;
    let f = serve[u] || (ov && fs.existsSync(ov) && !fs.statSync(ov).isDirectory() ? ov : path.join(ROOT, u.replace(/^\//, '')));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    /* PLUMBER 14, 12/4 (rule 512(c)): opts.stripped (or BOHEMIA_SERVE_STRIPPED=1) serves a code file the way the DEPLOY does, its
       comments stripped (tools/bohemia_strip_comments.js, the same tree or as copied), from a disk cache keyed by the file's size and
       time; so a reading of the first download, or a gate that plays the game, meets what the live site sends. Off unless asked. */
    if ((opts.stripped || process.env.BOHEMIA_SERVE_STRIPPED === '1') && !serve[u] && /\.(m?js|html?)$/i.test(f)) f = strippedCopy(f);
    /* PLUMBER 14 B, 12/4 (rule 512(c), THE SHEET SHIPS ONCE): the deploy publishes the fight's atlas index CHANGED (it says which sheets
       ship whole; tools/bohemia_publish_list.js siteCopy), so a server playing the site as the deploy builds it serves that copy too */
    if ((opts.stripped || process.env.BOHEMIA_SERVE_STRIPPED === '1') && !serve[u]) f = siteCopied(u.replace(/^\//, ''), f);
    const head = { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' };
    if (opts.pages) {
      const st = fs.statSync(f), tag = '"' + st.size.toString(16) + '-' + Math.floor(st.mtimeMs).toString(16) + '"';
      Object.assign(head, { 'Cache-Control': 'max-age=600', 'ETag': tag, 'Last-Modified': st.mtime.toUTCString(), 'Vary': 'Accept-Encoding' });
      if (req.headers['if-none-match'] === tag) { res.writeHead(304, head); return res.end(); }
      if (TEXTY.test(f) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
        head['Content-Encoding'] = 'gzip'; res.writeHead(200, head);
        return fs.createReadStream(f).pipe(zlib.createGzip({ level: 6 })).pipe(res);
      }
    }
    /* RUN 10/25 (__THE_SHEETS_ARE_PACKED__, rule 173): a file sent whole says its size, as GitHub Pages does; the fight asks a
       sheet's size with a HEAD before it uses the sheet's atlas, and a server that never says leaves every man on his whole sheet */
    try { head['Content-Length'] = fs.statSync(f).size; } catch (e) {}
    res.writeHead(200, head);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(f).pipe(res);
  });
  if (!again) await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  const browser = again ? again.browser : await chromium.launch(opts.gpu ? { args: opts.gpu === 'vk' ? GPU_ARGS_VK : GPU_ARGS } : undefined);
  /* A PHONE, because that is the only surface rule 14 talks about. */
  /* opts.noWorker (PLUMBER 9/29, [one driver], UI's ask 9/24): the alpha registers an
     always-fresh service worker (slices/sw.js), and a worker answers requests itself, so a
     probe that throttles or logs the NETWORK measures the worker, not the wire. Blocking it
     makes every request a real one. Off unless asked: the player's phone has the worker. */
  /* opts.profile (COMBAT 10/4, rules 62 and 72: 'fit on an iPhone screen, fit differently flipped, on widescreen
     monitors'): the four screen classes. Unset is the phone held upright, as before. */
  const PROFILES = {
    phone_portrait: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
    phone_landscape: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
    tablet: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
    computer: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, hasTouch: false, isMobile: false },
    /* EYES 5, 12/4 (rule 512(c), Paolo 12/4: 'cheap ass laptops'): the cheap laptop's screen, 1366 x 768 at 1x (the most common
       laptop panel in the world's cheap machines), a mouse, no touch. Pair it with throttle 4 and gpu: true (integrated graphics). */
    laptop: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1, hasTouch: false, isMobile: false },
    /* COORDINATOR 12/13 (standing screen law 17, Paolo: 'my widescreen laptop monitor'): his widescreen, 1920 x 1080 at 1x, a mouse */
    widescreen: { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, hasTouch: false, isMobile: false } };
  const prof = PROFILES[opts.profile || 'phone_portrait'];
  const ctx = again ? again.ctx : await browser.newContext(Object.assign({}, prof, {
    serviceWorkers: opts.noWorker ? 'block' : 'allow' }));
  /* EXTENDED 9/20 (PORTRAIT, rule 14(g), for [faces first]). opts.arm is a string of
     JavaScript run on EVERY new document BEFORE any page script, in the page AND in
     the city iframe. It exists because a question like "whose face does a stranger
     actually meet" cannot be answered after the fact: the answer is a list of calls
     that already happened, and anything armed after boot has missed the ones that
     matter. THIS LANE'S OWN HISTORY IS THE REASON -- [a human being] took three cuts
     to learn that a probe attached late reports a pass has run zero times about a pass
     that has already painted three bodies. Arm before the page, or measure nothing.
     Off unless a caller passes it, so no existing use of this driver changes. */
  if (opts.arm && !again) await ctx.addInitScript({ content: opts.arm });
  if (opts.walk && !again) await ctx.addInitScript({ content: 'window.__BOH_THE_BENCH_WALKS = true;' });
  /* opts.engage (RUN 10/25, __MEET_BEFORE_YOU_FIGHT__, rule 151(e)): the map now asks ENGAGE or FALL BACK before a fight his
     walking walks into. A checker that walks into a fight to measure the fight presses ENGAGE, the way a player would, the
     moment the card stands (the same precedent as spoilsLeave after a forced win). Off unless a caller passes it: a driver
     that plays like a stranger meets the card and has to answer it. */
  /* opts.fog (RUN 10/25, __A_FRESH_START_AND_A_FOG_OF_WAR__, rule 155(b)): a new game's map is dark past what he has seen. A
     checker that measures the map's own painting (its pixels, its people, its towns) passes fog: false and measures the map
     with the dark lifted (localStorage bohemia.fog.off); a driver that plays like a stranger meets the dark. */
  /* AND A CHECKER IN gates/ MEASURES THE BENCH'S VALLEY BY DEFAULT: the 160-odd gates written before rule 155 measure the
     systems on the one valley from the Church start with nothing hidden, so a gate gets fog: false unless it asks for the
     stranger's game (fog: true, as gates/a_fresh_start_and_a_fog_of_war_gate.js does); every tool outside gates/ (EYES, the
     coordinator's five minutes, a lane's look) meets the game a stranger meets. */
  const FROM_GATE = /[\\/]gates[\\/]/.test((require.main && require.main.filename) || '');
  if ((opts.fog === false || (opts.fog == null && FROM_GATE)) && !again) await ctx.addInitScript({ content: "try { localStorage.setItem('bohemia.fog.off', '1'); } catch (e) {}" });
  if (opts.engage && !again) await ctx.addInitScript({ content: "setInterval(function(){ try { if (window.MEET && MEET.up && window.MEET_DONE) { window.__MEET_ENGAGED_BY_CHECKER = (window.__MEET_ENGAGED_BY_CHECKER | 0) + 1; MEET_DONE(true); } } catch (e) {} }, 250);" });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));

  /* EXTENDED 9/15 (PLUMBER, rule 14(g): every lane that walks the five minutes uses
     this or extends it). TWO THINGS PAOLO ASKED FOR BY NAME ON HIS SECOND PLAY:
     "it's kinda not running as smoothly as I would like, MAYBE IT'S CAUSE THINGS ARE
     LOADING IN REAL TIME."

     (1) opts.throttle -- a CPU throttling rate, the same knob DevTools uses. This
         container is not a handset and never was; every fps number this fleet has
         posted was measured on a machine several times faster than the thing in his
         hand, which is why "57 fps" and "not running smoothly" can both be true.
     (2) loads -- every response the page takes, with the millisecond it landed and
         how big it was, so "what loads while he is playing" is a LIST and not a
         feeling. `firstPaint` is stamped the moment the city frame exists, and
         anything after that is loading DURING play.

     Both are off unless a caller asks, so no existing use of this driver changes. */
  const t00 = Date.now();
  const loads = [];
  let firstPaintAt = null;
  page.on('response', (r) => {
    const u = r.url();
    const rel = u.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
    /* SIZE FROM DISK, NOT FROM THE HEADER. This little server streams the file and
       never sets content-length, so every row read 0 KB on the first cut and "28 files
       arrived during play" came with no weight attached. A list of names is an
       accusation; a list of names and megabytes is a measurement. */
    let bytes = 0;
    try { bytes = fs.statSync(path.join(ROOT, rel.replace(/^\//, ''))).size; } catch (e) {}
    loads.push({ at: Date.now() - t00, url: rel, status: r.status(), bytes });
  });
  const cdpEarly = await ctx.newCDPSession(page);
  if (opts.throttle && opts.throttle > 1) {
    await cdpEarly.send('Emulation.setCPUThrottlingRate', { rate: opts.throttle });
  }
  /* EXTENDED 10/9 (PLUMBER, [first load], rule 72 line 12; extend the one driver, never fork it).
     opts.net: a phone's network, { down: kbit/s, up: kbit/s, rtt: ms }, the same knob DevTools uses,
     so "how long on cell data" is measured instead of guessed. This box's loopback serves 17 MB in
     well under a second; a phone on LTE does not.
     opts.netlog: every response's bytes on the wire and the moment it finished, in ms from the moment
     the page's own document was requested, from the browser's network events (frames included), so
     "what had to arrive before the title" is a list with sizes, not a feeling. Both off unless asked. */
  const netlog = [];
  if (opts.net || opts.netlog) await cdpEarly.send('Network.enable');
  if (opts.net) {
    await cdpEarly.send('Network.emulateNetworkConditions', { offline: false,
      latency: opts.net.rtt || 0, downloadThroughput: (opts.net.down || 0) * 1000 / 8,
      uploadThroughput: (opts.net.up || opts.net.down || 0) * 1000 / 8 });
  }
  /* opts.beforeGoto(cdp, page) (PLUMBER 10/9, [first load]): a hook with the browser's own debugging
     session BEFORE the page is requested, for instruments that must see the very first millisecond
     (a CPU profile of the boot). Off unless asked. */
  if (typeof opts.beforeGoto === 'function') await opts.beforeGoto(cdpEarly, page);
  if (opts.netlog) {
    const sent = {}; let base = null;
    cdpEarly.on('Network.requestWillBeSent', (e) => {
      if (base === null && e.type === 'Document') base = e.timestamp;
      /* PLUMBER 14 12/4: who asked (the initiator's file, line and function), so a byte before the door has an owner to name */
      const ini = e.initiator || {}, cf = ini.stack && ini.stack.callFrames && ini.stack.callFrames[0];
      const from = cf ? (cf.url || '').replace(/^https?:\/\/[^/]+/, '') + ':' + (cf.lineNumber + 1) + (cf.functionName ? ' ' + cf.functionName : '')
        : ini.url ? ini.url.replace(/^https?:\/\/[^/]+/, '') + (ini.lineNumber != null ? ':' + (ini.lineNumber + 1) : '') : ini.type || '';
      sent[e.requestId] = { url: e.request.url.replace(/^https?:\/\/[^/]+/, '').split('?')[0], type: e.type, at: e.timestamp, from };
    });
    /* a download cut off on purpose (a reader that stops once it has what it needs) never
       "finishes"; its bytes are the chunks that arrived, so those are counted too */
    const got = {};
    cdpEarly.on('Network.dataReceived', (e) => { got[e.requestId] = (got[e.requestId] || 0) + (e.encodedDataLength || 0); });
    /* PLUMBER 14, 12/4 (rule 512(c), the first download): A RESPONSE THE SERVICE WORKER ANSWERED IS MARKED sw. The worker
       (slices/sw.js, registered on the first open) fetches the file itself, zipped like any request, and hands the page the
       UNZIPPED body; the page's own events then report the unzipped size as if it crossed the wire. Measured on the demo:
       BOHEMIA_CITY_WORLD.html read 6,615,057 bytes, encoded and decoded the same, while the server sent it gzipped (2.4 MB).
       A reader that wants the wire's bytes takes the file's own zipped size for these (tools/bohemia_first_load.js does). */
    const viaSw = {};
    cdpEarly.on('Network.responseReceived', (e) => { if (e.response && e.response.fromServiceWorker) viaSw[e.requestId] = true; });
    const done = (e, bytes, how) => {
      const r = sent[e.requestId]; if (!r) return;
      netlog.push({ url: r.url, type: r.type, bytes, how, sw: !!viaSw[e.requestId], from: r.from,
        startMs: base === null ? null : Math.round((r.at - base) * 1000),
        endMs: base === null ? null : Math.round((e.timestamp - base) * 1000) });
    };
    /* the page's OWN document is reported as 0 bytes in loadingFinished (measured 10/9: a 2.4 MB page
       read 0 KB), so the chunks that arrived are the fallback; without it a later full re-read of the
       page had no first copy to be compared with */
    cdpEarly.on('Network.loadingFinished', (e) => done(e, Math.max(e.encodedDataLength || 0, got[e.requestId] || 0), 'finished'));
    cdpEarly.on('Network.loadingFailed', (e) => done(e, got[e.requestId] || 0, e.canceled ? 'cancelled' : 'failed'));
  }

  const tGoto = Date.now();
  /* THE DRIVER SAYS WHAT IT OPENED, ONCE, WITHOUT BEING ASKED. The row wanted this
     printed "in every result line so a number always says what it is about", and the
     durable place for that is here rather than in each caller: a lane that forgets to
     print it is exactly the lane that will be surprised by it. */
  console.log('  [driver] opening ' + WANT
    + (WANT === ALPHA_FILE ? '  (THE ALPHA, where every lane ships)'
       : WANT === DEMO_FILE ? '  (the baked demo, which only RUN re-cuts)' : ''));
  await page.goto((opts.base ? String(opts.base).replace(/\/$/, '') : 'http://127.0.0.1:' + port) + '/slices/' + WANT,
    { waitUntil: 'load', timeout: 300000 });
  /* RUN EIGHT 12/7 (VAMILY rule 579): the alpha opens on its VOTE tab and boots no game until RUN is tapped; this driver
     drives the game, so on the alpha it taps RUN the way he does, first (tools/bohemia_open_the_game.js; a no-op on the demo
     and on a one-file surface). d.openedTheGame says what it did. */
  const OPEN = require(path.join(ROOT, 'tools/bohemia_open_the_game.js'));
  let openedTheGame = opts.bare ? false : await OPEN.openTheGame(page).catch(() => false);
  /* EXTENDED 10/2 (COMBAT, [rebuild], rule 14g: extend the one driver, never fork it).
     opts.bare: a ONE-FILE surface with no front door and no city frame (the rebuilt fight,
     slices/BOHEMIA_FIGHT.html; the loop is the same shape). Same server, same phone, same
     arm; the door and the city frame are skipped because there are none, and the caller
     gets the page, the browser and the errors. Off unless asked, so nothing else changes. */
  if (opts.bare) {
    return { page, ctx, browser, errs, server, netlog, cdp: cdpEarly, openedFile: () => WANT, isAlpha: () => false,
      says: () => 'measured on ' + WANT + ' (a one-file surface)',
      close: async () => { await browser.close(); server.close(); } };
  }
  /* WAIT FOR THE DOOR, DO NOT GUESS HOW LONG IT TAKES (COOK 9/14, [streets fixed] r3).
     The two waits here were blind: 15 s for the front splash, 22 s for the city frame.
     That is tuned to the DEMO on one machine. Pointed at the ALPHA -- which is where
     every building lane ships, and which carries whatever landed since the last cut --
     the splash had not appeared inside 15 s, the click hit nothing, and the driver threw
     "no city frame" on a game that boots perfectly. A lane reading that would conclude
     the alpha is broken. So both waits now POLL for the thing they were waiting for and
     keep the old numbers only as the ceiling. Nothing changes for the demo; the alpha
     becomes reachable. */
  const until = async (fn, ms) => {
    const t0 = Date.now();
    for (;;) {
      try { if (await fn()) return true; } catch (_e) {}
      if (Date.now() - t0 > ms) return false;
      await page.waitForTimeout(250);
    }
  };
  /* EXTENDED 9/14 (SOUNDS, rule 14g: every lane that walks the five minutes uses this
     or extends it). A HOOK BEFORE THE TAP, because some instruments have to be in
     place BEFORE the door opens or they measure the wrong five minutes. The ear is
     the case that forced it: the front tap is the first sound in the game and the
     song takes the beat off the pulse a moment later, so a recorder installed after
     the tap misses the only part nobody has ever checked. It is a no-op unless a
     caller passes it, so no existing use of this driver changes.
     KEPT WHERE SOUNDS PUT IT, BEFORE THE TAP -- it now runs after the door is SEEN
     rather than after a blind 15 s, which is the same moment or earlier, never later. */
  /* TIME UNTIL HE CAN TAP ANYTHING, stamped where the wait already happens rather than
     guessed afterwards. Rule 18a asks for "a real screen when the alpha and the demo
     open, NOTHING TAPPABLE UNTIL LOADED"; this is the number that says whether that is
     true, and [never worse] refuses a push that makes it bigger. (PLUMBER 9/20.) */
  let tappableAt = null, tappableCold = null;
  const doorSeen = () => page.evaluate(() => {
    const f = document.getElementById('fronttap') || document.getElementById('front');
    return !!(f && getComputedStyle(f).display !== 'none');
  });
  await until(() => doorSeen()
    .then(v => { if (v && tappableAt === null) tappableAt = Date.now() - tGoto; return v; }),
    opts.boot || 15000);

  /* *** opts.warmup: MEASURE THE SECOND LOAD, AND SAY SO. (9/21, PLUMBER, row [cold
     read].) ***
     The ratchet this lane shipped on 9/20 refused a CLEAN TREE the first time WORLD ran
     it in a fresh container: tappableMs 548 -> 1223, allowed 740. Eight runs after it
     read 555-660. A ratchet that cries wolf on a lane's first run teaches re-running
     until it agrees, which spends exactly the authority it exists to build.
     MEASURED, five loads in ONE browser on one unchanged tree:
         load 1   1240 ms        load 2   620      load 3   625
         load 4    598 ms        load 5   589
     The first load is twice the rest and the rest agree inside 6%. The cost is the FIRST
     LOAD -- cold HTTP cache, cold code cache -- not the container, so ONE RELOAD fixes
     it for about a second rather than a whole extra boot.
     BOTH NUMBERS SURVIVE. The cold load is what a stranger actually gets and it stays on
     the record as tappableColdMs; the warm one is what a RATCHET can compare run to run.
     Reporting only the warm number would be this lane flattering itself. Opt-in, so no
     other caller's timing changes. */
  if (opts.warmup) {
    tappableCold = tappableAt;
    tappableAt = null;
    const tReload = Date.now();
    await page.reload({ waitUntil: 'load', timeout: 300000 });
    openedTheGame = await OPEN.openTheGame(page).catch(() => false);   /* rule 579: the reload rests on VOTE again */
    await until(() => doorSeen()
      .then(v => { if (v && tappableAt === null) tappableAt = Date.now() - tReload; return v; }),
      opts.boot || 15000);
  }
  if (typeof opts.beforeTap === 'function') await opts.beforeTap(page);
  /* *** TRAP 7: THE DOOR HAS A TITLE IN FRONT OF IT, AND A STRANGER GOES THROUGH IT. (RUN 10/9, [a fresh phone
     sees the door], EYES 1bdc7023.) *** The knock below clicks #front from a script, which entered straight past
     the demo's title (NEW GAME / CONTINUE / SETTINGS), so a walk "as a stranger" read no title and no picks.
     The shell now drops every click on the door while the title is up, so the driver does what a person does:
     NEW GAME with a real touch on a wiped phone, CONTINUE over a save. A caller that already went through it
     in beforeTap (throughTheTitle) finds no title here and nothing changes. d.title says what happened. */
  let titleWas = { seen: false, via: null };
  try {
    const T = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
    const up = () => page.evaluate(() => !!(window.BOH_TITLE && BOH_TITLE.up && BOH_TITLE.up())).catch(() => false);
    if (await up()) {
      titleWas.seen = true;
      const hasSave = await page.evaluate(() => { try { return !!BOH_TITLE.saved(); } catch (_e) { return false; } }).catch(() => false);
      if (hasSave) {
        const tEnd = Date.now() + (opts.door || 90000);
        while (Date.now() < tEnd && await up()) { if (await T.continueThroughTitle(page)) titleWas.via = 'continue'; await page.waitForTimeout(400); }
      } else if (await T.throughTheTitle(page, opts.door || 90000)) titleWas.via = 'new';
    }
  } catch (_e) { /* no helper, no title: the knock is the whole door */ }
  /* TRAP 5, AND IT IS TRAP 3 WEARING A HAT: THERE ARE TWO FRONT DOORS AND ONLY ONE OF
     THEM OPENS. The alpha carries BOTH #fronttap and #front. This picked #fronttap with
     an || and clicked it, and on the alpha that is the wrong element: measured, the
     splash sat there with #fronttap present and display:block for eighty seconds while
     nothing happened, and the driver reported "no city frame" on a game that boots fine.
     Tapping #front opened it on the first try. So TAP BOTH, with a real finger, and keep
     click() as the belt: neither costs anything and between them every surface opens. */
  const knock = async () => {
    for (const id of ['fronttap', 'front']) {
      /* RUN 10/25 (__ONLY_THE_FINAL_LOOK__, rule 174): A KNOCK IS NEVER A PICK. The door now waits for the map's final look, so
         this knocks a few times more while it says WAIT, and the middle of #front is the new company's picks: measured, the knock
         landed on an origin card and the game began as A NEW CREW (three men) under a gate that had picked THE BLOCK WATCH. While
         the picks are on the door the finger goes only to BEGIN, and only once it can begin; the scripted click below still goes
         to both, as before (the door's own handler lets a checker's click through and ignores it until the load is ready). */
      const b = await page.evaluate((i) => {
        const f = document.getElementById(i);
        if (!f || getComputedStyle(f).display === 'none') return null;
        const nc = document.getElementById('newco');
        if (nc && nc.offsetHeight > 0 && (i !== 'fronttap' || !window.__LOAD_READY)) return null;
        const r = f.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) return null;
        return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
      }, id);
      /* the 'computer' profile has no touchscreen, and tapping one threw before the door (RUN 10/18): a mouse there */
      if (b) { if (prof.hasTouch) await page.touchscreen.tap(b.x, b.y); else await page.mouse.click(b.x, b.y); }
      await page.evaluate((i) => { const f = document.getElementById(i); if (f) f.click(); }, id);
    }
    /* RUN THREE [make your main guy] (rule 263(b)): a new game sits him in the barber's chair before his squad's tape; a stranger
       takes the origin's own man with one real tap on GO once it is armed (its first second is dark); opts.maker 'stay' leaves the
       chair up for a checker that makes him itself */
    if (opts.maker !== 'stay') {
      const g = await page.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w || w.dataset.armed !== '1') return null;
        const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      if (g) { if (prof.hasTouch) await page.touchscreen.tap(g.x, g.y); else await page.mouse.click(g.x, g.y); }
    }
  };
  await knock();
  /* *** TRAP 6: KNOCKING IS NOT THE SAME AS GETTING IN. (UI 9/23) ***
     The tap above fires the moment the door is SEEN. Rule 18a made the door's own
     handler open with `if(!window.__LOAD_READY) return;`, and __LOAD_READY is set far
     down the file, so THE DRIVER'S KNOCK RACES THE LOAD and the loser gets a splash it
     thinks it already walked through. Nothing downstream notices: the city frame is
     built and alive UNDER the splash, so `fr.evaluate` answers every question happily
     while a real finger at those coordinates lands on #loadgl. MEASURED, top page,
     first real click after open(): `document.elementFromPoint` -> loadgl, and the frame
     saw no pointerdown at all -- which is how a probe of mine read "the phone does not
     open on the first touch" about a phone that opens fine, and how a pinch that never
     crossed the seam got labelled THE CITY.
     A LIVE ORACLE UNDER AN OVERLAY IS THE SAME DEFECT CLASS AS A HANDLER ON AN
     UNTOUCHABLE ELEMENT (RUN, 9/23) -- it answers, and the answer is about a screen
     nobody is looking at.
     So: knock, then CHECK THE DOOR IS BEHIND US, and knock again until it is. Bounded,
     and it costs nothing at all on a boot where the old single knock already worked. */
  /* *** THE DOOR CHECK NAMED TWO IDS AND THE THING THAT WAS ACTUALLY IN THE WAY WAS A
     THIRD. (9/24, PLUMBER, row [bb budget].) *** It asked only whether #fronttap or
     #front is displayed. #loadgl is a SEPARATE full-page overlay and it can outlive
     the door -- the comment directly below has named it since it was written, and the
     check still did not test for it.
     REPRODUCED ON THE GLASS, one boot of the alpha: the door reported BEHIND US, and
     the top page's elementFromPoint at the frame's centre, 150 above it and 150 below
     it all returned div#loadgl. EIGHT squeezes changed nothing (mode stayed human,
     czoom stayed 1) because every one of them landed on the overlay. Inside the frame
     canvas#cv answered happily at its own centre the whole time, so nothing downstream
     noticed. On another boot of the same file two squeezes reached the map, so it is
     INTERMITTENT, which is why a single green run never caught it.
     So the question stops being "is one of these two elements hidden" and becomes the
     only one that matters: CAN A FINGER REACH THE GAME. That is the third time this
     lane has moved a check from a SPELLING (a list of ids) to a MEANING, and it covers
     #fronttap, #front, #loadgl and anything anybody adds later, for free. */
  const doorStillThere = () => page.evaluate(() => {
    const named = document.getElementById('fronttap') || document.getElementById('front');
    if (named && getComputedStyle(named).display !== 'none' && named.offsetParent !== null)
      return true;
    /* and the real test: is the play surface reachable from the top page at all? */
    const frames = Array.from(document.querySelectorAll('iframe'))
      .filter(f => { const r = f.getBoundingClientRect(); return r.width > 40 && r.height > 40; });
    if (!frames.length) return false;          /* nothing to reach yet; the clock decides */
    const f = frames[0], r = f.getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return !(hit && (hit === f || f.contains(hit) || hit.contains(f)));
  });
  /* KEEP KNOCKING UNTIL IT OPENS, ON A CLOCK RATHER THAN A COUNT. A count was the first
     cut and it was wrong for the alpha: the alpha is a bigger load than the demo, so a
     fixed fourteen knocks ran out while the door was still legitimately waiting for
     __LOAD_READY, and gates on the alpha carried on measuring the splash. MEASURED on
     the alpha before this: you_can_start_it_gate printed "NOTHING REACHABLE. The shell
     says the first body point is under: DIV#loadgl" -- a whole gate whose subject was
     the front splash. The budget is the thing to bound, not the patience. */
  const tKnock = Date.now();
  while ((await doorStillThere()) && Date.now() - tKnock < (opts.door || 90000)) {
    await page.waitForTimeout(700);
    await knock();
  }
  const doorLeft = !(await doorStillThere());
  const doorMs = Date.now() - tKnock;

  let fr = null;
  await until(async () => {
    fr = page.frames().filter(f => /BOHEMIA_CITY_WORLD/.test(f.url()))[0];
    return !!fr;
  }, opts.settle || 22000);
  if (!fr) { await browser.close(); server.close(); throw new Error('no city frame'); }
  /* the city frame exists: from here on, anything that arrives is loading DURING PLAY */
  if (firstPaintAt === null) firstPaintAt = Date.now() - t00;
  /* and the frame existing is not the world being there */
  /* FIXES 3 11/21 (__THE_ALPHA_OPENS_ON_THE_MAP__): THE GAME IS ON THE MAP (rule 38(b)), so the world is there when the map is up
     (MODE 'city' with the map's own opener done), not only when the dead walk's eight pads are. MEASURED before: this wait asked
     for the walk alone and the demo never walks, so every open of the demo sat here the whole 120 s (open took 148 s). */
  await until(() => fr.evaluate(() => typeof MODE !== 'undefined' && ((MODE === 'human'
    && document.querySelectorAll('.pb').length === 8) || (MODE === 'city' && typeof DEMO_ON_MAP !== 'undefined' && DEMO_ON_MAP === true))),
    opts.world || 120000);
  /* TRAP 1: the frame's own box, added to every coordinate below. */
  let fb = await (await fr.frameElement()).boundingBox();
  /* *** TRAP 7: A HIDDEN FRAME HAS NO BOX, AND THE ALPHA NOW HIDES IT ON PURPOSE. ***
     Paolo ruled twice that the alpha must not open on the run, so since 9/22 it lands on
     the VOTE tab after BEGIN -- which means the RUN panel, the one holding the city
     frame, is display:none the instant the door opens. boundingBox() returns null for a
     hidden element and every coordinate in this file reads .x off it, so open() threw
     `Cannot read properties of null (reading 'x')` on the alpha. NOBODY SAW IT UNTIL NOW
     because the driver never got through the alpha's door in the first place (TRAP 6
     above): it stood on the splash, where the RUN panel is still the shown one.
     A driver of the WALKED CITY means to be on RUN, so walk to RUN, then take the box. */
  if (!fb) {
    await page.evaluate(() => {
      const t = document.querySelector('.tab[data-p="run"]'); if (t) t.click(); });
    await until(async () => {
      fb = await (await fr.frameElement()).boundingBox(); return !!fb; }, opts.runtab || 20000);
  }
  if (!fb) { await browser.close(); server.close();
    throw new Error('the city frame is on the page but has no box: its panel is hidden '
      + 'and tapping the RUN tab did not show it'); }

  const tapAt = (x, y) => page.touchscreen.tap(fb.x + x, fb.y + y);
  /* TRAP 3: a real finger at the element's real position, never a text click. */
  const tapEl = async (sel) => {
    const h = await fr.$(sel); if (!h) return false;
    const b = await h.boundingBox(); if (!b) return false;
    await tapAt(b.x + b.width / 2, b.y + b.height / 2);
    return true;
  };

  /* TRAP 2: the card, and its button says GET UP.

     AND IT HAS TO BE PATIENT, NOT PROMPT (9/14, FACTIONS). This used to stop at the
     first pass that found nothing -- `if (!hit) break` -- so a card that appears one
     beat after the sweep is never cleared at all. Measured on the demo: the day card
     was up over the whole canvas with elementFromPoint returning DIV#daycard at every
     point a finger could land, so every pinch, tap and reading after it was taken
     through a card. A driver that boots behind a card it cannot dismiss makes every
     lane's five minutes wrong at once, and quietly.

     IT ALSO PRESSES THE CARD'S OWN WAY OUT. The label list is a guess that has been
     wrong before ("I guessed NOT NOW / SKIP / CLOSE / OK, none of which exist"); the
     card's exit control carries its own mark, and that is not a guess. */
  const clearCards = async () => {
    for (let i = 0; i < 8; i++) {
      let hit = false;
      /* the card's own way out first, because it is the card's and not mine */
      for (const sel of ['.dcgo[data-act="go"]', '[data-act="close"]', '.dcgo']) {
        const h = await fr.$(sel).catch(() => null);
        if (h && await h.isVisible().catch(() => false)) {
          const b = await h.boundingBox();
          if (b) { await tapAt(b.x + b.width / 2, b.y + b.height / 2); hit = true; break; }
        }
      }
      if (!hit) for (const label of ['GET UP', 'NOT NOW', 'SKIP', 'CONTINUE', 'CLOSE', 'OK']) {
        /* VISIBLE ONLY (RUN 10/18): the first text="CLOSE" on the page is the phone's
           hidden close (span#phoneclose), so the notes box's own CLOSE was never
           pressed and every walk that opened NOTES stayed under it (15 of 21). */
        const h = await fr.$(`text="${label}" >> visible=true`).catch(() => null);
        if (h && await h.isVisible().catch(() => false)) {
          const b = await h.boundingBox();
          if (b) { await tapAt(b.x + b.width / 2, b.y + b.height / 2); hit = true; break; }
        }
      }
      await page.waitForTimeout(hit ? 1400 : 900);
      /* KEEP GOING EVEN WHEN A PASS FINDS NOTHING, until the glass is really clear.
         The question is not "did I press something", it is "is the canvas reachable". */
      const clear = await fr.evaluate(() => {
        const c = document.querySelector('canvas'); if (!c) return false;
        const b = c.getBoundingClientRect();
        const el = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
        return !!el && el.tagName === 'CANVAS';
      }).catch(() => true);
      if (clear) break;
    }
  };
  /* EXTENDED 9/15 (LIFE + CITY, [eyes: shape rows], rule 14g). KEEP THE CARDS UP.
     The day card is the first thing in the game and three of its rows are reported
     dead; you cannot test a row on a card this driver has already dismissed. With
     opts.keepCards the boot stops at the door with the card still standing, and
     d.clearCards() dismisses it whenever the caller is ready. Default unchanged, so
     no existing use of this driver moves. */
  if (!opts.keepCards) await clearCards();
  await page.waitForTimeout(1200);

  const box = await fr.evaluate(() => {
    const c = document.querySelector('canvas'); const r = c.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height }; });
  const CX = fb.x + box.x + box.w / 2, CY = fb.y + box.y + box.h / 2;
  const cdp = await ctx.newCDPSession(page);

  /* TRAP 4: the seam is crossed by a PINCH, not by assigning MODE. Fingers together
     is zoom out is toward the city; measured, one hard squeeze does it.

     TRAP 6 (9/14, FACTIONS): AND A FINGER THAT LANDS ON A BUTTON IS NOT ON THE
     CANVAS. This pinch used to lay the two fingers left and right of centre, 150 px
     apart. On a 390 px phone that puts the left one at x=45, and the left edge of
     this game is a rail of controls -- elementFromPoint at that spot returns
     DIV#rungbtn "STANDING", not the canvas. A pointerdown on a button never reaches
     the canvas's own handler, so the canvas saw ONE finger, its two-finger branch
     never ran, and the squeeze did nothing at all. Measured on the demo:

       fingers ACROSS, 150 -> 25   mode human, HZOOM 44, unchanged, every time
       the SAME squeeze UP/DOWN    mode CITY, HZOOM 44 -> 11, on the first try

     Nothing was wrong with the game: the seam obeys Paolo's 8/2 ruling and opens on
     the first honest squeeze. What was wrong was this instrument, and rule 14(g)
     points every lane at it, so a lane using it could walk away certain the city
     view was dead. IT ASKS THE PAGE WHO IS UNDER EACH FINGER NOW, and picks an axis
     where both are really on the canvas, so a rail added tomorrow cannot silently
     break it again. */
  const clearAxis = async (r) => await fr.evaluate((rad) => {
    const c = document.querySelector('canvas'); const b = c.getBoundingClientRect();
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    const onCv = (x, y) => { const el = document.elementFromPoint(x, y);
      return !!el && el.tagName === 'CANVAS'; };
    if (onCv(cx, cy - rad) && onCv(cx, cy + rad)) return 'v';
    if (onCv(cx - rad, cy) && onCv(cx + rad, cy)) return 'h';
    return null;
  }, r);

  const pinch = async (from, to, steps) => {
    steps = steps || 20;
    /* the widest spread this gesture reaches is what has to be clear */
    const wide = Math.max(from, to);
    let axis = await clearAxis(wide);
    if (!axis) axis = await clearAxis(Math.round(wide * 0.7));
    if (!axis) axis = 'v';   /* say so rather than silently doing nothing */
    for (let i = 0; i <= steps; i++) {
      const r = from + (to - from) * i / steps;
      const pts = axis === 'v'
        ? [{ x: CX, y: CY - r, id: 1 }, { x: CX, y: CY + r, id: 2 }]
        : [{ x: CX - r, y: CY, id: 1 }, { x: CX + r, y: CY, id: 2 }];
      await cdp.send('Input.dispatchTouchEvent', {
        type: i === 0 ? 'touchStart' : 'touchMove', touchPoints: pts });
      await page.waitForTimeout(28);
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(1500);
  };

  /* BOHEMIA_FRAME_LOG (PLUMBER 7, 11/7, rule 400(d), ask line 441: 'every UI change at 60 frames a second'): set to a file path, the
     frame meter records from here to close(), and close() writes every frame time and the motion layer's log of every change
     (BohemiaMotion.log) to it, one JSON line a session; any checker that drives the demo can be read for its changes' frames that
     way, unchanged (tools/bohemia_every_change_at_sixty.js reads it). Unset, nothing changes. */
  const FRAME_LOG = process.env.BOHEMIA_FRAME_LOG || null;
  /* BOHEMIA_PAGEERROR_LOG (PLUMBER 7, 11/7): set to a file path, every page error any checker's run meets is written there with its
     stack, one JSON line each (a gate keeps only the message: a 'drawImage ... not of type' in SMOOTH IS A BUDGET and EVERYONE IN THE
     FIGHT HOLDS came without a place). Unset, nothing changes. */
  if (process.env.BOHEMIA_PAGEERROR_LOG) page.on('pageerror', e => { try { fs.appendFileSync(process.env.BOHEMIA_PAGEERROR_LOG, JSON.stringify({ at: Date.now(), script: (require.main && require.main.filename || '').split(/[\\/]/).pop(), msg: String(e).slice(0, 300), stack: String(e && e.stack || '').slice(0, 2000) }) + '\n'); } catch (x) {} });
  if (FRAME_LOG) { try { await page.evaluate(() => { try { window.BohemiaFrameMeter && BohemiaFrameMeter.start(); } catch (e) {} }); } catch (e) {} }
  const frameLogWrite = async () => { if (!FRAME_LOG) return; try {
    const got = await page.evaluate(() => ({ origin: performance.timeOrigin, at: location.pathname, frames: window.BohemiaFrameMeter ? BohemiaFrameMeter.read(null, null) : null,
      t: window.BohemiaFrameMeter && BohemiaFrameMeter.times ? BohemiaFrameMeter.times() : null,
      log: window.BohemiaMotion && BohemiaMotion.log ? JSON.parse(JSON.stringify(BohemiaMotion.log)) : null,
      dive: window.BohemiaMotion && BohemiaMotion.dive && BohemiaMotion.dive.log ? JSON.parse(JSON.stringify(BohemiaMotion.dive.log.map(r => ({ kind: r.kind, t0: r.t0, ms: r.ms, phases: r.phases, reduced: r.reduced })))) : null }));
    got.script = (require.main && require.main.filename || '').split(/[\\/]/).pop(); got.profile = opts.profile || 'phone_portrait';
    fs.appendFileSync(FRAME_LOG, JSON.stringify(got) + '\n'); } catch (e) {} };
  return {
    page, fr, ctx, browser, errs, server,
    /* what loaded, and where the door was in that list (PLUMBER 9/15) */
    loads, cdp: cdpEarly, netlog,
    firstPaintMs: () => firstPaintAt,
    bootAt: () => t00,          /* the driver's zero, so a caller can share one axis */
    /* WHICH FILE THIS NUMBER IS ABOUT. The row asked for it by name: "PRINT which file
       it opened in every result line so a number always says what it is about." A result
       that cannot say what it measured is a result nobody can check. */
    openedFile: () => WANT,
    isAlpha: () => WANT === ALPHA_FILE,
    says: () => 'measured on ' + WANT + (WANT === ALPHA_FILE ? ' (the alpha)'
      : WANT === DEMO_FILE ? ' (the baked demo)' : ''),
    tappableMs: () => tappableAt,   /* how long before a finger has anything to press */
    /* the FIRST load, which is what a stranger gets; null unless opts.warmup asked for
       a second one. Never dropped: a ratchet needs the steady number, a person needs
       the honest one, and they are not the same number. */
    tappableColdMs: () => tappableCold,
    throttle: opts.throttle || 1,
    lateLoads: () => loads.filter(l => firstPaintAt !== null && l.at > firstPaintAt),
    state: () => fr.evaluate(() => ({
      mode: typeof MODE !== 'undefined' ? MODE : '?',
      tw: typeof TW !== 'undefined' ? +TW.toFixed(1) : null,
      czoom: typeof CZOOM !== 'undefined' ? +CZOOM.toFixed(3) : null,
      hzoom: typeof HZOOM !== 'undefined' ? +HZOOM.toFixed(3) : null,
      hx: typeof hx !== 'undefined' ? hx : null,
      hy: typeof hy !== 'undefined' ? hy : null })),
    clearCards, tapEl, tapAt,
    /* pageEval (DIRECTION 9/22, minimal extension under rule 14g): the 9/22b door
       holds until BEGIN and ignores the boot tap above BY DESIGN (rule 18a), so a
       caller needs to read the top page (is the text BEGIN yet, is #front gone)
       to walk through it. Exposing evaluate is cheaper and honester than teaching
       this file every future overlay. */
    pageEval: (fn, arg) => page.evaluate(fn, arg),
    /* DID THE DRIVER ACTUALLY GET IN? A caller that sends real pointers has to be able
       to refuse to report when the answer is no, rather than measure the splash. */
    doorIsBehindUs: () => doorLeft,
    /* how long the door held after the first knock, so a caller can say whether it
       waited or walked straight in rather than guessing */
    doorMs: () => doorMs,
    /* TRAP 7: whether the demo's title stood in front of the door, and how the driver went through it ('new' or 'continue') */
    title: titleWas,
    /* rule 579: on the alpha, whether the driver tapped RUN to ask for the game ('asked'), found it asked ('already'), or
       had no workshop to ask (false: the demo) */
    openedTheGame: () => openedTheGame,
    pinchOut: () => pinch(150, 25),          /* toward the city */
    /* *** GET TO THE MAP AND PROVE YOU ARE ON IT (9/24, PLUMBER, row [bb budget]). ***
       A squeeze is a touch gesture at fixed coordinates, and whether it lands is not
       something the caller can see. MEASURED over four attempts at budgeting the map:
       one boot reached it in TWO squeezes (human/czoom 1 -> city/czoom 1 -> city/czoom
       0.208), and another sat at human/czoom 1 AFTER FOUR -- the squeezes did nothing
       at all that boot. Both boots then answered every question I asked, happily, and
       the second one was answering about the STREET. That is the same defect the door
       knock already guards against on this driver: a live oracle under an overlay
       answers, and the answer is about a screen nobody is looking at.
       So this squeezes until THE STATE PROVES the map is up, and THROWS with the state
       it got stuck at rather than handing back a surface it could not reach. Nobody
       should be able to measure the street and call it the map.
       The proof is czoom, not MODE: MODE flips to 'city' on the FIRST squeeze while
       czoom is still 1 and the map is not up. Only czoom crossing well under 1 means
       the valley is actually on screen (0.208 measured, tw 18 -> 3.7). */
    toMap: async (tries = 8) => {
      const at = async () => { try { return await fr.evaluate(() => ({
        mode: typeof MODE !== 'undefined' ? MODE : '?',
        czoom: typeof CZOOM !== 'undefined' ? +CZOOM.toFixed(3) : null })); }
        catch (e) { return { mode: '?', czoom: null }; } };
      const there = (s) => s.mode === 'city' && s.czoom !== null && s.czoom < 0.5;
      let s = await at();
      for (let i = 0; i < tries && !there(s); i++) {
        await pinch(150, 25);
        await page.waitForTimeout(2200);
        s = await at();
      }
      if (!there(s)) throw new Error('toMap: after ' + tries + ' squeezes the map is still not '
        + 'up (mode=' + s.mode + ' czoom=' + s.czoom + '). Refusing to hand back the street '
        + 'as if it were the map -- every number measured here would be about the wrong screen.');
      console.log('  [driver] the map is up: czoom ' + s.czoom);
      return s;
    },
    pinchIn:  () => pinch(25, 150),          /* back down to the street */
    /* the canvas only: the phone chrome is not the game */
    shot: async (file) => { await page.waitForTimeout(700);
      await page.screenshot({ path: file,
        clip: { x: fb.x + box.x, y: fb.y + box.y, width: box.w, height: box.h } }); },
    /* every visible control by WHAT IT SAYS, because that is all he has */
    controls: () => fr.evaluate(() => {
      const out = [], seen = {};
      for (const el of Array.from(document.querySelectorAll('div,button,span'))) {
        if (el.children.length > 2) continue;
        const t = (el.textContent || '').trim();
        if (!t || t.length > 28 || seen[t]) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) continue;
        if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
        const st = getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0) continue;
        seen[t] = 1; out.push({ text: t, id: el.id || '' });
      }
      return out; }),
    clearCards,
    close: async () => { await frameLogWrite(); await ctx.close(); await browser.close(); server.close(); }
  };
}

module.exports = { open, offTheTown, roadFightOffTheTown, strippedCopy };

/* run it directly for a look: node tools/bohemia_drive_the_demo.js /tmp/out */
if (require.main === module) {
  (async () => {
    const out = process.argv[2] || '/tmp/demo';
    const d = await open();
    console.log('at the door : ' + JSON.stringify(await d.state()));
    console.log('controls    : ' + (await d.controls()).map(c => c.text).join(' | '));
    await d.shot(out + '_00_door.png');
    await d.pinchOut();
    console.log('after pinch : ' + JSON.stringify(await d.state()));
    await d.shot(out + '_01_city.png');
    await d.pinchIn();
    console.log('back down   : ' + JSON.stringify(await d.state()));
    await d.shot(out + '_02_street.png');
    console.log('page errors : ' + (d.errs.length ? d.errs[0] : 'none'));
    await d.close();
  })().catch(e => { console.log('FAILED: ' + e.message); process.exit(1); });
}
