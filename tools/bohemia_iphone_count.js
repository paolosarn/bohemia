/* ============================================================================
   THE IPHONE'S COUNT (PLUMBER 10, 11/28/26; VAMILY rule 484(a) AMENDED, Paolo 11/27: 'combat keeps crashing, like when I get into
   combat and then when I finish it'; HIS ANSWER A: the page goes white or reloads by itself, which is Safari on an iPhone ending the
   tab for memory; rule 495(b): one thing, one place).
   ONE PLACE FOR THE COUNT. It was pasted, the same characters, in IN AND OUT THE IPHONE'S WAY and TWENTY FIGHTS HOLD MEMORY FLAT
   (PLUMBER 8, 11/27); every gate that counts memory the iPhone's way requires it from here and never forks it.
   THE BUDGET, FROM THE RESEARCH (records/BOHEMIA_PLUMBER_IN_AND_OUT_THE_IPHONES_WAY_11_27_26.md): WebKit capped the canvases of a page
   at a share of the phone's memory (256 MB reported on an iPad on iOS 12, 288 MB on an iPhone X, 384 MB on iOS 15; the cap was taken
   out of WebKit in June 2023 because pages were killed for memory first); an iPhone's tab process is killed past a soft limit of about
   1.5 GB (lower on phones with less memory). So: the canvases at most 256 MB at every step, and every live picture (canvases, bitmaps,
   decoded pictures) at most 768 MB, half the tab's limit, the rest for the code, the heap, the page and the sound.
   WHAT IS COUNTED, NOTHING COLLECTED BY FORCE (an iPhone counts a canvas's pixels against the page until it is emptied or collected,
   and cannot drop a bitmap's pixels under pressure):
     REG      armed in every page before its own code runs (tools/bohemia_drive_the_demo.js opts.arm): every canvas and <img> made in
              code (document.createElement, new Image) and every ImageBitmap (createImageBitmap) is kept as a WeakRef by the top page
              with the page and the function that made it; T.__RN counts every one MADE, by kind, page and function (PLUMBER 15: what
              a screen made, collected or not)
     SAMPLE   run in the top page: every canvas and <img> written in any page (walked through every frame) plus every one the
              registry still holds; canvases width x height x 4, pictures their decoded size ONCE PER ADDRESS (PLUMBER 13, 12/4: the
              browser shares one decoded copy among every element of an address; imEach is the old count, every element its own)
              AND ONLY ONCE DRAWN OR SHOWN (PLUMBER 15, 12/4: a loaded picture is its file's bytes until something draws it; imAll
              is PLUMBER 13's count, every address unpacked; imLoaded the addresses loaded and never drawn), bitmaps theirs; by
              page and maker
     WHO      run in the top page: the bitmaps and the pictures alive, grouped by who made them, biggest first (where the memory is)
     ren()    the box's renderer processes' resident memory (printed, never judged: this box's Chromium is not an iPhone)
   ============================================================================ */
'use strict';
const fs = require('fs');
const { execSync } = require('child_process');

const BUDGET_CANVAS_MB = 256, BUDGET_ALL_MB = 768;

const REG = "(function(){ var T = window.top; if (window === T) { T.__R = { cv: [], im: [], bm: [] }; T.__RN = {}; T.__radd = function (k, e, w) { T.__R[k].push({ r: new WeakRef(e), w: w }); var q = k + ' ' + String(w).replace(/ < .*$/, ''); T.__RN[q] = (T.__RN[q] || 0) + 1; };"
  /* PAGES (PLUMBER 13, 12/4): every page's own tag, an object on its global, kept as a WeakRef by the top page: a tag alive after a
     collection is a page alive (its global object is still reachable). A document count also counts every SVG picture's own document.
     The WeakRef is made by the TOP page's function: one made in the page's own realm would keep that page alive from the top's list
     (the leak's own class; measured: every fight's page kept, 3 after 3 fights, before this was moved) */
  + " T.__PG = []; T.__pgadd = function (o) { T.__PG.push(new WeakRef(o)); }; }"
  /* every document is tagged (a frame's first document can be about:blank or a srcdoc renamed later); PAGES names it when it counts */
  + " try { if (T.__pgadd) { window.__PAGE_TAG = { w: window, p: String(location.href) }; T.__pgadd(window.__PAGE_TAG); } } catch (x) {}"
  + " var who = function () { var st = ''; try { st = String(new Error().stack || '').split('\\n').slice(3, 5).map(function (l) { return l.trim().replace(/^at /, '').replace(/\\(?(https?|file):[^ )]*\\//, '(').replace(/:\\d+\\)?$/, ')'); }).join(' < ').slice(0, 100); } catch (x) {} return String(location.pathname).split('/').pop() + ' | ' + st; };"
  + " var ce = Document.prototype.createElement; Document.prototype.createElement = function (n) { var e = ce.apply(this, arguments); try { var t = String(n).toLowerCase(); if (t === 'canvas') T.__radd('cv', e, who()); else if (t === 'img') T.__radd('im', e, who()); } catch (x) {} return e; };"
  + " try { var I0 = window.Image; var I1 = function (a, b) { var e = new I0(a, b); try { T.__radd('im', e, who()); } catch (x) {} return e; }; I1.prototype = I0.prototype; window.Image = I1; } catch (x) {}"
  /* DRAWN (PLUMBER 15, 12/4): a picture is unpacked when it is drawn (into a canvas, a pattern, a bitmap) or shown on the page, not when
     it loads; every draw marks its source, so SAMPLE counts an address unpacked only once something drew or showed it */
  + " var mk = function (s) { try { if (s && s.tagName === 'IMG') s.__dr = 1; } catch (x) {} };"
  + " [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D].forEach(function (K) { if (!K) return; var P = K.prototype, di = P.drawImage, cp = P.createPattern;"
  + "   P.drawImage = function (s) { mk(s); return di.apply(this, arguments); }; if (cp) P.createPattern = function (s) { mk(s); return cp.apply(this, arguments); }; });"
  + " try { var cib = window.createImageBitmap; if (cib) window.createImageBitmap = function () { mk(arguments[0]); var st = ''; try { st = String(new Error().stack || '').split('\\n').slice(2, 4).map(function (l) { return l.trim().replace(/^at /, '').replace(/\\(?(https?|file):[^ )]*\\//, '(').replace(/:\\d+\\)?$/, ')'); }).join(' < ').slice(0, 110); } catch (x) {} return cib.apply(window, arguments).then(function (b) { try { T.__radd('bm', b, who() + ' | ' + st); } catch (x) {} return b; }); }; } catch (x) {}"
  + " })();";

/* run in the top page (page.evaluate(SAMPLE)): { cv, im, bm } in MB, and by: canvases by page and maker */
const SAMPLE = () => {
  const T = window, R = T.__R; if (!R) return null;
  const cs = new Set(), is = new Set(), by = {};
  const walk = (w) => { try { const d = w.document; d.querySelectorAll('canvas').forEach(c => cs.add(c)); d.querySelectorAll('img').forEach(i => is.add(i)); for (let i = 0; i < w.frames.length; i++) walk(w.frames[i]); } catch (e) {} };
  walk(T);
  R.cv = R.cv.filter(x => { const e = x.r.deref(); if (e) { cs.add(e); e.__w = e.__w || x.w; } return !!e; });
  R.im = R.im.filter(x => { const e = x.r.deref(); if (e) { is.add(e); e.__w = e.__w || x.w; } return !!e; });
  R.bm = R.bm.filter(x => !!x.r.deref());
  let cv = 0, im = 0, bm = 0;
  cs.forEach(c => { const px = (c.width | 0) * (c.height | 0); cv += px; const k = (c.__w || ((c.ownerDocument && String(c.ownerDocument.location.pathname).split('/').pop()) + ' | in the page' + (c.id ? ' #' + c.id : '')) || '?'); by[k] = (by[k] || 0) + px; });
  /* a picture is decoded ONCE PER ADDRESS (PLUMBER 13, 12/4): every <img> and Image() of one address shares one decoded copy in the
     browser's memory cache (WebKit's CachedImage, Blink's ImageResource: one per address per process, the frames of one origin
     included), so five Image()s of fight_rig/you.webp are one 17.6 MB picture, not 88 MB. imEach keeps the old count (every element
     its own copy) so a reading can say what the old count would have printed */
  /* AND UNPACKED ONLY ONCE DRAWN OR SHOWN (PLUMBER 15, 12/4): a browser keeps a loaded picture's FILE (its bytes, a few percent of its
     unpacked size) and unpacks it the first time it is drawn into a canvas or painted on the page. MEASURED in this box's Chromium: 24
     town pictures (222 MB unpacked) loaded and never drawn grew the page by 14 MB; drawn once into a 4 x 4 canvas, by 238 MB. WebKit
     the same (an image's frames are decoded on its first draw). So `im` counts an address unpacked once any element of it was drawn
     (REG marks every draw's source) or is on the page with a box; `imAll` is every address at its unpacked size (PLUMBER 13's count),
     `imLoaded` the addresses never drawn (their unpacked size, what a draw would cost) */
  const addr = new Set(), seenU = {}; let imEach = 0, imAll = 0, imLoaded = 0;
  const ipg = {}, pgOf = (e) => { try { return String(e.ownerDocument.location.pathname).split('/').pop(); } catch (x) { return '?'; } };
  const shown = (i) => { try { return !!i.__dr || (i.isConnected && i.getClientRects().length > 0); } catch (x) { return true; } };
  is.forEach(i => { if (!(i.complete && i.naturalWidth)) return; const u = i.currentSrc || i.src || ''; if (u) seenU[u] = (seenU[u] || 0) | (shown(i) ? 1 : 0); });
  is.forEach(i => { if (!(i.complete && i.naturalWidth)) return; const px = i.naturalWidth * i.naturalHeight, u = i.currentSrc || i.src || ''; imEach += px; if (u && addr.has(u)) return; if (u) addr.add(u); imAll += px;
    if (u ? seenU[u] : shown(i)) im += px; else imLoaded += px;
    const pg = pgOf(i); ipg[pg] = ipg[pg] || [0, 0]; ipg[pg][0] += px; ipg[pg][1]++; });
  /* cvPage: the canvases alive by the page that holds them (PLUMBER 13: what a screen put away still holds) */
  const cpg = {}; cs.forEach(c => { const px = (c.width | 0) * (c.height | 0); if (!px) return; const pg = pgOf(c); cpg[pg] = cpg[pg] || [0, 0]; cpg[pg][0] += px; cpg[pg][1]++; });
  const bby = {}, bpg = {}; R.bm.forEach(x => { const b = x.r.deref(); if (b && b.width) { bm += b.width * b.height; bby[x.w] = bby[x.w] || [0, 0, '']; bby[x.w][0] += b.width * b.height; bby[x.w][1]++; if (!bby[x.w][2]) bby[x.w][2] = b.width + 'x' + b.height;
    const pg = String(x.w || '?').split(' | ')[0]; bpg[pg] = bpg[pg] || [0, 0]; bpg[pg][0] += b.width * b.height; bpg[pg][1]++; } });
  T.__BBY = bby;
  const MB = (px) => Math.round(px * 4 / 1048576);
  const byMB = {}; Object.keys(by).forEach(k => { const m = MB(by[k]); if (m) byMB[k] = m; });
  /* bmPage: the live bitmaps by the page that made them, [MB, count] (PLUMBER 12: what a page holds that it no longer draws) */
  const bmPage = {}; Object.keys(bpg).forEach(k => { bmPage[k] = [MB(bpg[k][0]), bpg[k][1]]; });
  /* imPage: the pictures alive by the page that holds them, once per address (the first page found), [MB, addresses] */
  const imPage = {}; Object.keys(ipg).forEach(k => { imPage[k] = [MB(ipg[k][0]), ipg[k][1]]; });
  const cvPage = {}; Object.keys(cpg).forEach(k => { cvPage[k] = [MB(cpg[k][0]), cpg[k][1]]; });
  return { cv: MB(cv), im: MB(im), bm: MB(bm), by: byMB, bmPage, imPage, cvPage, imEach: MB(imEach), imAll: MB(imAll), imLoaded: MB(imLoaded), imN: is.size, imAddr: addr.size };
};

/* run in the top page (page.evaluate(WHO)): where the bitmaps and pictures are, by maker (and the picture's file), biggest first */
const WHO = () => {
  const R = window.__R, out = { bm: {}, im: {}, cv: {} }; if (!R) return out;
  out.bmSrc = {};   /* PLUMBER 15: which files a maker's bitmaps are (a sheet made off the frame carries its address) */
  R.bm.forEach(x => { const b = x.r.deref(); if (b && b.width) { const k = x.w.slice(0, 110); out.bm[k] = out.bm[k] || [0, 0, b.width + 'x' + b.height]; out.bm[k][0] += b.width * b.height * 4 / 1048576; out.bm[k][1]++;
    if (b.src) { out.bmSrc[k] = out.bmSrc[k] || []; if (out.bmSrc[k].length < 60) out.bmSrc[k].push(String(b.src).split('/').slice(-2).join('/')); } } });
  const is = new Set(), cs = new Set();
  const walk = (w) => { try { const d = w.document; d.querySelectorAll('img').forEach(i => is.add(i)); d.querySelectorAll('canvas').forEach(c => cs.add(c)); for (let i = 0; i < w.frames.length; i++) walk(w.frames[i]); } catch (e) {} };
  walk(window);
  R.im.forEach(x => { const i = x.r.deref(); if (i) { i.__w = i.__w || x.w; is.add(i); } });
  R.cv.forEach(x => { const c = x.r.deref(); if (c) { c.__w = c.__w || x.w; cs.add(c); } });
  /* one decoded copy per address (SAMPLE's rule): a picture's MB once, under the first maker found, the count of elements beside it */
  const at = {};
  /* PLUMBER 15: an address nothing drew or showed is listed apart (out.imLoaded): loaded, not unpacked */
  const dr = {}; is.forEach(i => { if (i.complete && i.naturalWidth) { const u = String(i.currentSrc || i.src || ''); let s = true; try { s = !!i.__dr || (i.isConnected && i.getClientRects().length > 0); } catch (x) {} if (s) dr[u] = 1; } });
  out.imLoaded = {};
  is.forEach(i => { if (i.complete && i.naturalWidth) { const u = String(i.currentSrc || i.src || ''); const O = dr[u] ? out.im : out.imLoaded; if (u && at[u]) { O[at[u]] && O[at[u]][1]++; return; } const k = String(i.__w || ((i.ownerDocument && String(i.ownerDocument.location.pathname).split('/').pop()) + ' | in the page')).slice(0, 110) + ' ' + u.split('/').slice(-2).join('/').slice(0, 50); if (u) at[u] = k; O[k] = O[k] || [0, 0]; O[k][0] += i.naturalWidth * i.naturalHeight * 4 / 1048576; O[k][1]++; } });
  cs.forEach(c => { const px = (c.width | 0) * (c.height | 0); if (!px) return; const k = String(c.__w || ((c.ownerDocument && String(c.ownerDocument.location.pathname).split('/').pop()) + ' | in the page' + (c.id ? ' #' + c.id : ''))).slice(0, 110); out.cv[k] = out.cv[k] || [0, 0, c.width + 'x' + c.height]; out.cv[k][0] += px * 4 / 1048576; out.cv[k][1]++; });
  return out;
};
/* run in the top page (page.evaluate(PAGES)) after a collection: the pages alive (their tag still reachable), by name, about:blank
   frames left out; { n, by } */
const PAGES = () => {
  const G = window.__PG || [], by = {}; let n = 0;
  window.__PG = G.filter(r => { const t = r.deref(); if (!t) return false; let u = t.p; try { u = String(t.w.location.href) || u; } catch (e) {}
    if (/^about:/.test(u)) return true; const k = u.split('?')[0].split('/').pop(); n++; by[k] = (by[k] || 0) + 1; return true; });
  return { n, by };
};
/* run in the top page (page.evaluate(PICS_OF, [page, n])): the n biggest pictures one page holds, once per address, [MB, file, maker,
   on the page or not]: what a page put away still holds (PLUMBER 13) */
const PICS_OF = ([pg, n]) => {
  const R = window.__R, seen = new Set(), out = [], at = new Set();
  const walk = (w) => { try { if (String(w.location.pathname).split('/').pop() === pg) { w.document.querySelectorAll('img').forEach(i => seen.add(i)); (R ? R.im : []).forEach(x => { const e = x.r.deref(); if (e && e.ownerDocument === w.document) { e.__w = e.__w || x.w; seen.add(e); } }); }
    for (let k = 0; k < w.frames.length; k++) walk(w.frames[k]); } catch (e) {} };
  walk(window);
  seen.forEach(i => { if (!(i.complete && i.naturalWidth)) return; const u = String(i.currentSrc || i.src || ''); if (at.has(u)) return; at.add(u);
    out.push([Math.round(i.naturalWidth * i.naturalHeight * 4 / 1048576 * 10) / 10, u.split('/').slice(-2).join('/'), String(i.__w || 'in the page').slice(0, 120), i.isConnected]); });
  return out.sort((a, b) => b[0] - a[0]).slice(0, n || 8);
};
/* WHO's answer as printable lines, the n biggest of each kind */
function whoLines(w, n) {
  const top = (o) => Object.entries(o || {}).sort((a, b) => b[1][0] - a[1][0]).slice(0, n || 8).map(([k, v]) => '      ' + String(Math.round(v[0])).padStart(4) + ' MB in ' + v[1] + (v[2] ? ' (' + v[2] + ')' : '') + ' ' + k);
  return ['    bitmaps:'].concat(top(w.bm), ['    pictures:'], top(w.im), ['    canvases:'], top(w.cv)).join('\n');
}

/* the box's renderer processes' resident memory, MB (printed only) */
function ren() { try { let r = 0; execSync('ps -eo rss,args --no-headers', { encoding: 'utf8', maxBuffer: 64e6 }).split('\n').forEach(l => { const m = l.trim().match(/^(\d+)\s+(.*)$/); if (m && /chrom/i.test(m[2]) && /--type=renderer/.test(m[2])) r += +m[1]; }); return Math.round(r / 1024); } catch (e) { return null; } }
/* the renderer and the GPU process, MB (printed only) */
function procMem() {
  try { let r = 0, gpu = 0; execSync('ps -eo rss,args --no-headers', { encoding: 'utf8', maxBuffer: 64e6 }).split('\n').forEach(l => { const m = l.trim().match(/^(\d+)\s+(.*)$/); if (!m || !/chrom/i.test(m[2])) return;
      if (/--type=renderer/.test(m[2])) r += +m[1]; else if (/--type=gpu-process/.test(m[2])) gpu += +m[1]; });
    return { ren: Math.round(r / 1024), gpu: Math.round(gpu / 1024) }; } catch (e) { return { ren: null, gpu: null }; }
}

/* THE TAB AS THE OPERATING SYSTEM COUNTS IT (PLUMBER 16, 12/5/26; VAMILY rule 512(c), ask row 868, EYES 5: 'the tab is 2 GB, the
   budget counts a quarter of it'). The count above reads the pictures; a cheap laptop's operating system counts the whole tab: the
   page's process (every page of the game, their JavaScript, their sounds, their buffers, the browser's own caches of decoded pictures)
   and the GPU process that holds its pictures. tabMem(browser) reads THIS browser's own processes (the browser target's
   SystemInfo.getProcessInfo, so a second browser on the box is never counted) and each one's proportional share of its memory
   (PSS, /proc/<pid>/smaps_rollup: a page shared with another process is split, nothing counted twice), in MB: { renderer, gpu, tab
   (the two together: EYES 5's 'THE TAB'), browser, other, all }. One reader: tools/bohemia_eyes_five_the_cheap_laptop.js and
   gates/the_tab_fits_a_cheap_laptop_gate.js both read it.
   memDump(browser) is Chromium's own memory dump (memory-infra, what chrome://tracing shows) for the page's process: every allocator
   to depth 4, in MB, so a number names who holds it (cc/image_memory: the decoded-picture cache; partition_alloc/partitions/array_buffer:
   the sounds decoded whole and every typed array; v8: the pages' and the workers' JavaScript; canvas: the canvases' pixels). */
async function tabMem(browser) {
  const o = { renderer: 0, gpu: 0, browser: 0, other: 0, n: 0 };
  let procs = null;
  try { const bc = await browser.newBrowserCDPSession(); procs = (await bc.send('SystemInfo.getProcessInfo')).processInfo; await bc.detach().catch(() => {}); } catch (e) { return null; }
  (procs || []).forEach(p => { let pss = 0; try { const r = fs.readFileSync('/proc/' + p.id + '/smaps_rollup', 'utf8').match(/^Pss:\s+(\d+)/m); pss = r ? +r[1] : 0; } catch (e) { return; }
    const kind = p.type === 'renderer' ? 'renderer' : p.type === 'GPU' ? 'gpu' : p.type === 'browser' ? 'browser' : 'other'; o[kind] += pss; o.n++; });
  Object.keys(o).forEach(k => { if (k !== 'n') o[k] = Math.round(o[k] / 1024); });
  o.tab = o.renderer + o.gpu; o.all = o.renderer + o.gpu + o.browser + o.other; return o;
}
async function memDump(browser) {
  const bc = await browser.newBrowserCDPSession(), chunks = [];
  bc.on('Tracing.dataCollected', e => { chunks.push(...e.value); });
  const done = new Promise(r => bc.once('Tracing.tracingComplete', r));
  await bc.send('Tracing.start', { traceConfig: { includedCategories: ['disabled-by-default-memory-infra'], memoryDumpConfig: { triggers: [] } }, transferMode: 'ReportEvents' });
  await new Promise(r => setTimeout(r, 400));
  await bc.send('Tracing.requestMemoryDump', { deterministic: false, levelOfDetail: 'detailed' }).catch(() => {});
  await bc.send('Tracing.end'); await done; await bc.detach().catch(() => {});
  const names = {}; chunks.filter(e => e.ph === 'M' && e.name === 'process_name').forEach(e => { names[e.pid] = e.args.name; });
  const out = {};
  chunks.filter(e => e.ph === 'v' && e.args && e.args.dumps).forEach(e => { if (!/Renderer/i.test(names[e.pid] || '')) return; const A = e.args.dumps.allocators || {};
    Object.keys(A).forEach(k => { if (k.split('/').length > 4) return; const at = A[k].attrs || {}, v = at.effective_size || at.size; if (!v) return;
      out[k] = Math.round((out[k] || 0) + parseInt(v.value, 16) / 1048576 * 10) / 10; }); });
  return out;
}

/* a sampler on a page: every `ms`, nothing collected, the most of each phase (canvases, bitmaps, pictures, all together); with
   opts.who, WHO is read the moment a phase reaches a new most, so S.who[phase] says who held the memory at that phase's peak */
function sampler(page, ms, opts) {
  const sleep = (t) => new Promise(r => setTimeout(r, t));
  const S = { phase: 'start', peak: {}, who: {}, run: true, hold: false };
  S.done = (async () => { while (S.run) { if (!S.hold) { try { const s = await page.evaluate(SAMPLE); if (s) { const ph = S.phase, P = S.peak[ph] = S.peak[ph] || { cv: 0, im: 0, bm: 0, sum: 0, ren: 0 }, sum = s.cv + s.im + s.bm;
          if (opts && opts.who && sum > P.sum) { try { const w = await page.evaluate(WHO); w.sum = sum; w.cvMB = s.cv; S.who[ph] = w; } catch (e) {} }
          P.cv = Math.max(P.cv, s.cv); P.im = Math.max(P.im, s.im); P.bm = Math.max(P.bm, s.bm); P.sum = Math.max(P.sum, sum); P.ren = Math.max(P.ren, ren() || 0); } } catch (e) {} } await sleep(ms || 300); } })();
  S.stop = async () => { S.run = false; try { await S.done; } catch (e) {} return S.peak; };
  S.most = (k) => Object.keys(S.peak).reduce((q, p) => Math.max(q, S.peak[p][k || 'sum']), 0);
  return S;
}

module.exports = { BUDGET_CANVAS_MB, BUDGET_ALL_MB, REG, SAMPLE, WHO, PAGES, PICS_OF, whoLines, ren, procMem, sampler, tabMem, memDump };
