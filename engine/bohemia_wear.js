/* BOHEMIA WEAR -- CHARACTER [the armour he wears shows] (rule 272, Paolo 10/26, LOCKED: 'the weapons and the shield show,
   but the good armour I have on me doesn't show, like a police helmet... I know it's a lot of placeholder, we're gonna have
   to cook up so much art... it's not visually shown'; records/BOHEMIA_CHARACTER_THE_ARMOUR_HE_WEARS_SHOWS_10_26_26.md).
   NOTHING HE WEARS IS INVISIBLE: his helmet and his body armour are drawn on him wherever he is drawn, from the piece he has
   on, by one player every screen shares (the crew card, the fight, the camp, the map's close end, his portrait).

   THE PIECES: slices/wear/wear.webp, one placeholder per armour CLASS and extra (records/target/bb/armour_looks.json sorts
   every armor.json row into one: the police riot helmet, the motorcycle helmet, the welder's mask, the hard hat, the police
   vest, the car door strapped on, the plated jacket...), modelled in the rig's look and turned through the eight facings
   (tools/bohemia_character_the_armour_shows.py); slices/wear/wear_face.webp the same headgear for the portrait. COOK's own
   art for a named piece replaces its class's cells over the rounds; nothing here changes.

   WHERE HE IS: every picture of a man in this game is a cell of a sheet laid where it stood ([x, y, w, h, dx, dy]); his head
   is found on the cell's own pixels, once per cell (the first row wide enough to be a head, up to its top, down to the neck),
   so a piece sits on his head in every clip, sheet and screen without a table of joints. A man lying down drops his helmet
   on the ground beside him (Battle Brothers knocks it off); his body piece is not drawn on the ground (the fall has no layer).
   AMENDED 12/7 BY RIG ONE (VAMILY rule 578, Paolo: 'when mfs die their armor floats above them'): where the screen says the man is
   FALLING OR LYING (o.lie, the way his head lies), both pieces fall WITH him: his line is read off the cell's own pixels (where his
   head is, which way his body runs, how long it is on the glass) and his vest and his helmet are laid along it, turned with him and
   as short as he is, every key of the fall and after. Never his standing place, never upright on a lying man (see on() below).

     BohemiaWear.load(cb)                      the index and the class map, once (cb(true|false))
     BohemiaWear.ready()                       both are in
     BohemiaWear.piece(slot, id)               {slot, id, cls, key} the piece a 'head' or 'body' row is drawn as, or null
     BohemiaWear.of(man)                       {head, body} ids from anything that wears gear (a crew man, a company row, a
                                               fight unit's headRow and bodyRow)
     BohemiaWear.know(list)                    the men a screen holds (their looks and gear), so a screen that knows only a look
                                               (the camp, the map, a face) finds what that man wears
     BohemiaWear.fallback(list)                the company a screen began from (the door's), used where nothing newer is saved
     BohemiaWear.wearOf(look)                  {head, body} of the man with that look (know()n first, the saved company, the fallback)
     BohemiaWear.on(ctx, c, ox, oy, s, f, wear, o)   over the cell c = {img, x, y, w, h, dx, dy} that was just drawn at
                                               (ox + dx*s, oy + dy*s), s device pixels a pixel, facing f (0..7, S SE E NE N NW
                                               W SW): his body piece, then his head piece. o.tint(img) the screen's night
                                               version of a sheet; o.who his id (a cell not yet read uses his last place);
                                               o.where the screen's name for the count; o.hw a head's width on that sheet (25)
     BohemiaWear.face(ctx, img, size, look, wear, redo, crop)   his headgear over his portrait (img the portrait drawn at size,
                                               crop [sx, sy, sw, sh] if it is a cell of a sheet); redo() once the face sheet lands
                                               o.headAt [x, y]: his helmet drawn there, in the cell's pixels, not on his head
                                               (ANIMATION [they mend on the march]: off and in his fist)
                                               o.lie 0..7: the cell is a man FALLING OR LYING and his head lies that way on the
                                               glass (S SE E NE N NW W SW): both pieces are laid along his line, turned and
                                               foreshortened with him (the screen draws through ctx's save/translate/rotate/scale)
     BohemiaWear.anchor(img, x, y, w, h, hw)   where his head is on a cell: {cx, top, w} (or {lying}), null if none
     BohemiaWear.line(img, x, y, w, h, hw)     his line on a cell: {mx, my, ux, uy, len, e: [[x, y], [x, y]]} (the middle of his
                                               pixels, the way his body runs, his length along it, the middle of each end), null
     BohemiaWear.offThread                     true: pictures are read off the thread from the first (the slow phone's way, a
                                               checker's switch; the game turns it on itself after two slow reads)
     BohemiaWear.lieOff                        true: o.lie is not heard (the old way: a fallen man dressed as if he stood; the
                                               dead-fall gate's plant, to prove it sees the armour left standing)
     BohemiaWear.seen                          what each screen drew: seen[where]['head:riot_helmet'] = frames
     BohemiaWear.at[who]                       where his head was last drawn {x, y, s, where, d}, in the drawing context's units
     BohemiaWear.off                           true: nothing is drawn (a checker's plant, to prove the checker sees the loss) */
(function (root) {
  'use strict';
  var DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
  var BASE = root.BOHEMIA_WEAR_BASE || 'wear/';
  var DATA = root.BOHEMIA_WEAR_DATA || '../records/target/bb/armour_looks.json';
  var HW = 25;                                  /* his head across at the fight's 57 pixels a metre */
  var META = null, LOOKS = null, state = 0, waiters = [], IM = {}, KNOWN = {}, FALL = {}, LAST = {}, LIES = {}, SAVED = { at: 0, by: {} };
  var seen = {}, at = {};
  function load(cb) {
    if (cb) waiters.push(cb);
    if (state) { if (state > 1) done(state === 2); return; }
    state = 1;
    var j = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }); };
    try {
      Promise.all([j(BASE + 'wear.json'), j(DATA)]).then(function (a) { META = a[0]; LOOKS = a[1]; state = META && META.pieces && LOOKS ? 2 : 3;
        if (state === 2) { sheet(META.sheet); if (root.BOHEMIA_WEAR_FACES !== false) sheet(META.face_sheet); }   /* both sheets on their way at once */
        done(state === 2); },
        function () { state = 3; LOAD_FAILS++; LOAD_AT = nowMs(); done(false); });
    } catch (e) { state = 3; done(false); }
  }
  function done(ok) { var w = waiters; waiters = []; w.forEach(function (f) { try { f(ok); } catch (e) {} }); }
  var LOAD_FAILS = 0, LOAD_AT = 0;
  function ready() { if (state === 3 && !root.__WEAR_NO_RETRY && nowMs() - LOAD_AT > wait(LOAD_FAILS)) state = 0;   /* ARMS ONE: the index asked again */
    if (!state) load(); return state === 2; }
  /* ARMS ONE 12/15 (ask row 1196): A PICTURE THAT DID NOT COME IS ASKED AGAIN (1, 2, 4, 8 s): the armour's sheet failed once on a
     phone's dropped fetch and every man went bare of his armour for the session. root.__WEAR_NO_RETRY: the old way */
  function wait(n) { return Math.min(8000, 1000 * Math.pow(2, Math.max(0, (n | 0) - 1))); }
  function nowMs() { return typeof performance !== 'undefined' ? performance.now() : Date.now(); }
  function sheet(file, cb) {
    var e = IM[file];
    if (e && !e.ok && e.failAt && !root.__WEAR_NO_RETRY && nowMs() - e.failAt > wait(e.fails)) { var cbs0 = e.cbs, n0 = e.fails; e = null; IM[file] = null; delete IM[file]; IM.__again = (IM.__again | 0) + 1; e = IM[file] = { im: new Image(), ok: false, cbs: cbs0, fails: n0 }; sheetLoad(e, file); }
    if (!e) {
      e = IM[file] = { im: new Image(), ok: false, cbs: [], fails: 0 };
      sheetLoad(e, file);
    }
    if (!e.ok && cb && e.cbs.indexOf(cb) < 0 && e.cbs.length < 64) e.cbs.push(cb);
    return e.ok ? e.im : null;
  }
  function sheetLoad(e, file) {
    e.im.onload = function () { e.ok = true; e.failAt = 0; var c = e.cbs; e.cbs = []; c.forEach(function (f) { try { f(); } catch (x) {} }); };
    e.im.onerror = function () { e.fails = (e.fails | 0) + 1; e.failAt = nowMs(); };
    e.im.src = BASE + file;
  }
  function idOf(it) { return it ? (typeof it === 'string' ? it : it.id || null) : null; }
  function piece(slot, id) {
    if (!id || !ready()) return null;
    var r = LOOKS[slot] && LOOKS[slot][id]; if (!r) return null;
    var key = r['class'] + (r.feats || []).slice().sort().map(function (f) { return '+' + f; }).join('');
    if (!META.pieces[key]) key = r['class'];
    if (r.own && META.pieces[r.own]) key = r.own;   /* COOK [every armour its own] 11/3 (rule 337): the piece's own model, where it has one */
    return META.pieces[key] ? { slot: slot, id: id, cls: r['class'], key: key } : null;
  }
  function of(m) {
    if (!m) return null;
    if (m.headRow !== undefined || m.bodyRow !== undefined) {   /* a fight unit */
      /* ARMORY 6 (12/5, rule 499(h)): a man of theirs wears numbers (armB, armH), no rows; what he is SEEN wearing is m.seenWearing
         {head, body} (the fight sets it: a champion's named coat or helmet), drawn only, never weighed */
      var sw = m.seenWearing || {};
      return { head: idOf(m.headRow) || idOf(sw.head), body: idOf(m.bodyRow) || idOf(sw.body) };
    }
    var g = m.gear || m;
    return { head: idOf(g.head), body: idOf(g.body) };
  }
  function know(list) {
    (list || []).forEach(function (m) { if (m && m.look && (m.gear || m.headRow !== undefined)) KNOWN[m.look] = of(m); });
  }
  function fallback(list) {   /* the company a screen started from (the door's), read only when the crew screen has saved none */
    (list || []).forEach(function (m) { if (m && m.look && m.gear && !FALL[m.look]) FALL[m.look] = of(m); });
  }
  function wearOf(look) {
    if (!look) return null;
    if (KNOWN[look]) return KNOWN[look];
    var now = Date.now();
    if (now - SAVED.at > 1000) {   /* the crew screen's saved company, read at most once a second */
      SAVED = { at: now, by: {} };
      try { (JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []).forEach(function (m) { if (m && m.look && m.gear) SAVED.by[m.look] = of(m); }); } catch (e) {}
    }
    return SAVED.by[look] || FALL[look] || null;
  }
  /* ---- where his head is, read off the cell's own pixels (once a cell; a few new cells a frame) ---- */
  var CACHE = typeof WeakMap === 'function' ? new WeakMap() : null, SCR = null, BUDGET = { t: 0, n: 0 };
  /* __A_PICTURE_IS_READ_ONCE_A_SESSION__ (PLUMBER 8, 11/10/26; rule 441(c)): every fight is a new page, so this page's CACHE starts
     empty at every fight's start and every frame of every man's sheet was read again (each read unpacks a 2048-wide sheet the phone
     does not keep): 5.8 s of a fight's 24 s start on the phone-shaped CPU, the canvas on a GPU process, the worst stall in play.
     A frame's answer is the sheet's (its file and the frame's box), so it is kept on the top page for the session (one origin, one
     tab), the same answer, and every page after the first reads it there. root.BohemiaWear.keepOff = true is the old way. */
  var TOPKEEP = (function () { try { var t = root.top; if (t && t !== root && t.document) return t.__WEAR_ANCHORS_KEPT || (t.__WEAR_ANCHORS_KEPT = new t.Object()); } catch (e) {} return null; })();
  function topKey(img, key, hw) { var u = img && (img.currentSrc || img.src); return u ? String(u).replace(/^https?:\/\/[^/]+/, '') + '|' + key + '|' + (hw || 0) : null; }
  function topGet(k) { if (!TOPKEEP || !k || root.BohemiaWear.keepOff || !Object.prototype.hasOwnProperty.call(TOPKEEP, k)) return undefined; var v = TOPKEEP[k]; TOPKEEP.hits = (TOPKEEP.hits | 0) + 1; return v ? JSON.parse(v) : null; }
  function topPut(k, v) { if (TOPKEEP && k && !root.BohemiaWear.keepOff) { TOPKEEP[k] = v ? JSON.stringify(v) : ''; TOPKEEP.made = (TOPKEEP.made | 0) + 1; } }
  var ASYNC = { on: false, slow: 0, slowMs: 8, asked: 0, landed: 0, refused: 0, here: 0, hereMs: 0, atOnce: 0, wait: typeof WeakMap === 'function' ? new WeakMap() : new Map() };   /* PLUMBER 7: see anchor() */
  /* __A_SHEET_IS_READ_ONCE__ (PLUMBER 8, 11/17/26; rule 441(c), ask rows 613 and 620: the freezes entering a fight). MEASURED (the demo, phone
     upright, CPU 4x, the canvas on a GPU process, a CPU profile of a fight's start after 30 to 45 s on the map): the map dives in and
     draws his company close, and each new frame's head was read off its sheet: 10 to 21 reads, each one unpacking the WHOLE sheet
     again (map_town.webp 2048 x 1502, a fight sheet 3600 x 1288) for one frame of it: getImageData 2.5 s and createImageBitmap 2.0 s
     of a 13 s start; 10 reads came from 5 sheets. Now a sheet's see-through pixels are read ONCE, in strips of 512 rows, into a one-bit
     mask (a fight sheet 0.58 MB) kept on the top page for the session (every fight is a new page), at most one new sheet a frame and
     24 sheets kept; every frame of it is then found on the mask with nothing unpacked. The same pixels, the same answer (find() reads
     the mask as it read the cell). A canvas (no file) is read as before. root.BohemiaWear.cellReads = true is the old way. */
  /* PLUMBER 15 12/4 (VAMILY rule 507, PLUMBER 11's rule: a page never leaves an object it made in another page's keeping; rule 512(c)):
     the masks kept on the top page are the TOP page's own objects. The cache was an object literal of whichever page made it first and
     every mask an object (and a Uint32Array) of the page that read it, so those pages, finished fights among them, stayed alive while
     their masks were kept (MEASURED: a heap snapshot after four fights, __WEAR_SHEET_MASKS -> by -> a fight sheet's mask -> its map ->
     that page's context). Now the cache is made by the top's JSON and each mask copied into the top's own Object and Uint32Array
     (0.58 MB once a sheet). root.__WEAR_MASKS_FOREIGN: the old way */
  var MASKS_T = (function () { try { var t = root.top; if (t && t.document && t !== root && !root.__WEAR_MASKS_FOREIGN) return t; } catch (e) {} return null; })();
  var MASKS = (function () { try { var t = root.top; if (t && t.document) return t.__WEAR_SHEET_MASKS || (t.__WEAR_SHEET_MASKS = MASKS_T ? MASKS_T.JSON.parse('{"by":{},"order":[],"made":0,"used":0,"ms":0,"lastAt":-1000000000}') : { by: new t.Object(), order: [], made: 0, used: 0, ms: 0, lastAt: -1e9 }); } catch (e) {} return { by: {}, order: [], made: 0, used: 0, ms: 0, lastAt: -1e9 }; })();
  function maskEntry(W, H, bits) { var t = MASKS_T; if (!t) return { w: W, h: H, bits: bits }; var o = new t.Object(); o.w = W; o.h = H; o.bits = new t.Uint32Array(bits); return o; }
  var MASK_MAX = 24, MASK_STRIP = 512;
  /* PLUMBER 16 12/5 (rule 512(c), engine/bohemia_idles.js __A_SHEET_AT_THE_SIZE_IT_IS_DRAWN__): a sheet the map unpacked smaller than its
     file (img.__kx, img.__ky) still answers in the file's pixels (naturalWidth, src); a read of it on this page (the old ways below: no
     worker, a page from disk, a checker's switch) reads the file's rectangle from the shrunk picture, nearest, never a wrong rectangle.
     The worker's mask reads the file itself and is the same as before. */
  function readRect(g, img, x, y, w, h) {
    var kx = img && img.__kx, ky = img && img.__ky;
    if (!kx && !ky) { g.drawImage(img, x, y, w, h, 0, 0, w, h); return; }
    var sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false;
    g.drawImage(img, x * (kx || 1), y * (ky || 1), w * (kx || 1), h * (ky || 1), 0, 0, w, h); g.imageSmoothingEnabled = sm;
  }
  function sheetMask(img) {
    if (root.BohemiaWear.cellReads || !img || typeof img.naturalWidth !== 'number' || !img.complete) return null;
    var u = img.currentSrc || img.src, W = img.naturalWidth, H = img.naturalHeight;
    if (!u || !W || !H || W * H > 16777216) return null;
    var k = String(u).replace(/^https?:\/\/[^/]+/, '') + '|' + W + 'x' + H, m = MASKS.by[k];
    if (m) { MASKS.used++; return m; }
    if (!root.BohemiaWear.maskAtOnce && !MASK_OLD[k]) { var __mo = maskOffPage(img, k, W, H); if (__mo !== null) return __mo; }   /* __A_SHEET_IS_MASKED_OFF_THE_PAGE__ */
    var now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - MASKS.lastAt < 16) return 'wait';   /* one new sheet a frame: the rest wait a frame and he wears it where he just was */
    MASKS.lastAt = now;
    var t0 = now, bits = new Uint32Array(Math.ceil(W * H / 32)), cv = document.createElement('canvas'), sh = Math.min(MASK_STRIP, H);
    cv.width = W; cv.height = sh;
    var g = cv.getContext('2d', { willReadFrequently: true });
    for (var y0 = 0; y0 < H; y0 += sh) {
      var hh = Math.min(sh, H - y0); g.clearRect(0, 0, W, sh); readRect(g, img, 0, y0, W, hh);
      var d = g.getImageData(0, 0, W, hh).data, base = y0 * W;
      for (var i = 0, n = W * hh, p = 3; i < n; i++, p += 4) if (d[p] >= 128) { var q = base + i; bits[q >>> 5] |= (1 << (q & 31)); }
    }
    cv.width = 0; cv.height = 0;
    m = MASKS.by[k] = maskEntry(W, H, bits); MASKS.order.push(k); MASKS.made++;
    MASKS.ms += (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    while (MASKS.order.length > MASK_MAX) delete MASKS.by[MASKS.order.shift()];
    return m;
  }
  /* __A_SHEET_IS_MASKED_OFF_THE_PAGE__ (WORLD THIRTEEN 11/26, a marked block in CHARACTER's file, as PLUMBER 7's above; rule 480(c),
     the map's draw loop). MEASURED (the demo, a phone, the whole valley sliding, full speed): the first time the map met a sheet its
     whole mask was made in one frame: the 2048-wide picture unpacked on the page's thread to be read and 6 million pixels read: a
     112 ms frame at full speed, about 450 ms on a phone slowed 4x, once for every sheet (24 kept). Unpacking it off the thread and
     reading it a strip a frame was tried and taken back: where the GPU draws, the unpacked picture sat on the GPU and every strip's
     read waited for the whole GPU queue (a 5.3 s task at 4x). NOW a worker fetches the sheet's file, unpacks it and reads its mask on
     its own thread and hands back the bits; until they land the anchor waits as it always did ('wait': he wears it where he just
     was). The same file, the same bits, the same answer. A worker that cannot (no worker, a page from disk) leaves that sheet to the
     old way. root.BohemiaWear.maskAtOnce = true is the old way for every sheet. */
  var JOBS = {}, MASK_WORKER = null, MASK_OLD = {};
  /* __AN_IDLE_MASK_READER_IS_LET_GO__ (PLUMBER 17, 12/6/26; VAMILY rule 512(c), ask row 868; records/
     BOHEMIA_PLUMBER_SEVENTEEN_THE_IDLE_WORKERS_12_6_26.md). MEASURED (the demo on the cheap laptop, the tab as the operating system
     counts it): at the door this reader had unpacked the map's people sheets (2048 wide) and read them in 512-row strips, and the tab
     fell about 65 MB when it was ended: a worker with nothing more to do never collects its last job's pictures and pixel reads. NOW
     once no sheet is waiting and it has said nothing for MASK_REST_MS it is ended; the next sheet makes it again from the same text
     (the same file read the same way: the same bits). root.__MASK_READER_KEPT = true is the old way. */
  var MASK_URL = null, MASK_AT = 0, MASK_REST_MS = 6000, MASK_RESTS = 0;
  function maskRest() {
    if (!MASK_WORKER || root.__MASK_READER_KEPT) return;
    for (var k in JOBS) return;
    if (Date.now() - MASK_AT < MASK_REST_MS) return;
    try { MASK_WORKER.terminate(); } catch (e) {}
    MASK_WORKER = null; MASK_RESTS++;
    if (root.BohemiaWear) root.BohemiaWear.maskRests = MASK_RESTS;
  }
  try { setInterval(maskRest, 3000); } catch (e) {}
  function maskWorker() {
    if (MASK_WORKER !== null) return MASK_WORKER;
    MASK_WORKER = false;
    try {
      if (typeof Worker !== 'function' || typeof OffscreenCanvas !== 'function' || typeof Blob !== 'function' || typeof URL === 'undefined') return false;
      var src = 'onmessage=function(e){var q=e.data;fetch(q.url).then(function(r){if(!r.ok)throw new Error("http "+r.status);return r.blob();})'
        + '.then(function(b){return createImageBitmap(b);}).then(function(bm){var W=q.W,H=q.H;if(bm.width!==W||bm.height!==H)throw new Error("size");'
        + 'var S=512,oc=new OffscreenCanvas(W,Math.min(S,H)),g=oc.getContext("2d",{willReadFrequently:true}),bits=new Uint32Array(Math.ceil(W*H/32));'
        + 'for(var y0=0;y0<H;y0+=S){var hh=Math.min(S,H-y0);g.clearRect(0,0,W,S);g.drawImage(bm,0,y0,W,hh,0,0,W,hh);var d=g.getImageData(0,0,W,hh).data,base=y0*W;'
        + 'for(var i=0,n=W*hh,p=3;i<n;i++,p+=4)if(d[p]>=128){var x=base+i;bits[x>>>5]|=(1<<(x&31));}}try{bm.close();}catch(_){}'
        + 'postMessage({k:q.k,bits:bits},[bits.buffer]);}).catch(function(err){postMessage({k:q.k,err:String(err&&err.message||err)});});};';
      if (!MASK_URL) MASK_URL = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));   /* __AN_IDLE_MASK_READER_IS_LET_GO__: one address */
      var w = new Worker(MASK_URL);
      MASK_AT = Date.now();
      w.onmessage = function (e) {
        MASK_AT = Date.now();
        var q = e.data || {}, j = JOBS[q.k]; delete JOBS[q.k]; if (!j) return;
        if (q.err || !q.bits) { MASK_OLD[q.k] = q.err || 'no bits'; return; }
        MASKS.by[q.k] = maskEntry(j.W, j.H, q.bits); MASKS.order.push(q.k); MASKS.made++; MASKS.offPage = (MASKS.offPage | 0) + 1;
        MASKS.ms += (typeof performance !== 'undefined' ? performance.now() : Date.now()) - j.t0;
        while (MASKS.order.length > MASK_MAX) delete MASKS.by[MASKS.order.shift()];
      };
      w.onerror = function () { for (var k in JOBS) MASK_OLD[k] = 'worker error'; JOBS = {}; MASK_WORKER = false; };
      MASK_WORKER = w;
    } catch (e) { MASK_WORKER = false; }
    return MASK_WORKER;
  }
  function maskOffPage(img, k, W, H) {
    if (JOBS[k]) return 'wait';
    var w = maskWorker(), u = img.currentSrc || img.src;
    if (!w || !/^https?:/i.test(String(u))) { MASK_OLD[k] = 'no worker'; return null; }
    JOBS[k] = { W: W, H: H, t0: typeof performance !== 'undefined' ? performance.now() : Date.now() };
    MASK_AT = Date.now();
    try { w.postMessage({ k: k, url: String(u), W: W, H: H }); } catch (e) { delete JOBS[k]; MASK_OLD[k] = 'post'; return null; }
    return 'wait';
  }
  function cellAlpha(m, x, y, w, h) {   /* the cell as find() reads a cell: its alpha at every fourth byte */
    var d = new Uint8Array(w * h * 4), W = m.w, b = m.bits;
    for (var yy = 0; yy < h; yy++) { var sy = y + yy; if (sy < 0 || sy >= m.h) continue;
      for (var xx = 0; xx < w; xx++) { var sx = x + xx; if (sx < 0 || sx >= W) continue; var q = sy * W + sx; if (b[q >>> 5] & (1 << (q & 31))) d[(yy * w + xx) * 4 + 3] = 255; } }
    return d;
  }
  function find(d, w, h, hw) {
    var t = -1, b = -1, l = w, r = -1, x, y;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] >= 128) { if (t < 0) t = y; b = y; if (x < l) l = x; if (x > r) r = x; }
    if (t < 0 || b - t < 8) return null;
    var FH = b - t + 1, FW = r - l + 1;
    if (FW > FH * 1.05) return { lying: true, t: t, b: b, l: l, r: r };
    var R = {};
    function runs(y) {
      if (R[y]) return R[y];
      var out = [], x = 0, o = y * w * 4;
      while (x < w) { if (d[o + x * 4 + 3] >= 128) { var s0 = x; while (x < w && d[o + x * 4 + 3] >= 128) x++; out.push([s0, x]); } else x++; }
      return (R[y] = out);
    }
    function over(rs, c) { var best = null, bo = 0; rs.forEach(function (q) { var ov = Math.min(q[1], c[1]) - Math.max(q[0], c[0]); if (ov > bo) { bo = ov; best = q; } }); return best; }
    var y0 = -1, run = null;
    for (y = t; y < Math.min(b, t + Math.floor(0.5 * FH)) && y0 < 0; y++) {
      var rs = runs(y);
      for (var i = 0; i < rs.length; i++) if (rs[i][1] - rs[i][0] >= 0.55 * hw) { y0 = y; run = rs[i]; break; }
    }
    if (y0 < 0) return null;
    var cur = run, yt = y0;
    for (y = y0 - 1; y >= t; y--) { var up = over(runs(y), cur); if (!up) break; cur = up; yt = y; }
    cur = run; var ws = [];
    for (y = y0; y <= b && y - yt < 1.25 * hw; y++) {
      var dn = over(runs(y), cur); if (!dn) break; cur = dn; ws.push([y, dn]);
      if (dn[1] - dn[0] > 1.5 * hw) break;
    }
    var k = 0, lim = Math.max(1, Math.floor(0.8 * hw));
    for (i = 1; i < Math.min(ws.length, lim); i++) if (ws[i][1][1] - ws[i][1][0] > ws[k][1][1] - ws[k][1][0]) k = i;
    var q = ws[k][1];
    return { lying: false, cx: (q[0] + q[1]) / 2, top: yt, w: q[1] - q[0], t: t, b: b, l: l, r: r };
  }
  /* ---- RIG ONE (VAMILY rule 578): HIS LINE, read off a falling or lying man's cell. The middle of his pixels, the way his body runs
     (the long axis of his pixels: the eigenvector of their spread), his length along it, and the middle of the pixels within a head's
     length of each end (one end is his head, the other his feet; the screen says which way his head lies). A bounding box cannot say
     this: a man who falls toward the glass or away from it lies taller than he is wide, and the box called him standing ---- */
  function lineOf(d, w, h, hw) {
    var n = 0, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0, x, y, o;
    for (y = 0; y < h; y++) for (x = 0, o = y * w * 4 + 3; x < w; x++, o += 4) if (d[o] >= 128) { n++; sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y; }
    if (n < 24) return null;
    var mx = sx / n, my = sy / n, vxx = sxx / n - mx * mx, vyy = syy / n - my * my, vxy = sxy / n - mx * my;
    var a = 0.5 * Math.atan2(2 * vxy, vxx - vyy), ux = Math.cos(a), uy = Math.sin(a), s0 = Infinity, s1 = -Infinity, s;
    for (y = 0; y < h; y++) for (x = 0, o = y * w * 4 + 3; x < w; x++, o += 4) if (d[o] >= 128) { s = (x - mx) * ux + (y - my) * uy; if (s < s0) s0 = s; if (s > s1) s1 = s; }
    var reach = 0.9 * hw, e = [[0, 0, 0], [0, 0, 0]];   /* [sum x, sum y, count] of the pixels within a head of each end */
    for (y = 0; y < h; y++) for (x = 0, o = y * w * 4 + 3; x < w; x++, o += 4) if (d[o] >= 128) {
      s = (x - mx) * ux + (y - my) * uy;
      if (s <= s0 + reach) { e[0][0] += x; e[0][1] += y; e[0][2]++; }
      if (s >= s1 - reach) { e[1][0] += x; e[1][1] += y; e[1][2]++; }
    }
    var r = function (v) { return Math.round(v * 100) / 100; };
    return { mx: r(mx), my: r(my), ux: r(ux), uy: r(uy), len: r(s1 - s0), e: e.map(function (q) { return [r(q[0] / Math.max(1, q[2])), r(q[1] / Math.max(1, q[2]))]; }) };
  }
  function anchor(img, x, y, w, h, hw) { return cellRead(img, x, y, w, h, hw, ''); }
  function line(img, x, y, w, h, hw) { return cellRead(img, x, y, w, h, hw, 'line:'); }
  /* a cell read once (where his head is: kind ''; his line: kind 'line:'), by the same budget, the same masks and the same keeping;
     atOnce: read it on this frame, whatever the budget, a mask on its way or the slow phone's way (a fallen man's first key, never bare) */
  function cellRead(img, x, y, w, h, hw, kind, atOnce) {
    if (!img || !CACHE) return null;
    var per = CACHE.get(img); if (!per) { per = {}; CACHE.set(img, per); }
    var key = kind + x + ',' + y + ',' + w + ',' + h, reader = kind ? lineOf : find;
    if (per[key] !== undefined) return per[key];
    var tk = topKey(img, key, hw), kept = topGet(tk); if (kept !== undefined) { per[key] = kept; return kept; }   /* __A_PICTURE_IS_READ_ONCE_A_SESSION__ */
    var now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - BUDGET.t > 16) { BUDGET.t = now; BUDGET.n = 0; }
    if (BUDGET.n >= (root.BohemiaWear.BUDGET | 0) && !atOnce) return undefined;   /* the rest next frame: never a stall for reading pictures */
    BUDGET.n++;
    /* __A_SHEET_IS_READ_ONCE__: the cell found on its sheet's mask (the sheet read once a session) */
    var mk = sheetMask(img);
    if (mk === 'wait' && !atOnce) { BUDGET.n--; return undefined; }
    if (mk === 'wait') mk = null;
    if (mk) { var rm = null; try { rm = reader(cellAlpha(mk, Math.round(x), Math.round(y), Math.round(w), Math.round(h)), Math.round(w), Math.round(h), hw || HW); } catch (e) { rm = null; } per[key] = rm; topPut(tk, rm); return rm; }
    /* PLUMBER 7, 11/7/26 (rule 418(c)): WHERE THE GPU DRAWS THE PICTURES (every phone), a read of a gang sheet's frame into this CPU
       canvas decodes the whole 2048-wide sheet in software again (more sheets than the decode cache keeps): 2.7 s of an 8 s
       reading at the far stop, the map at 2 frames a second. Two reads slower than 8 ms say this is such a phone, and from then a
       frame is read the off-the-thread way (createImageBitmap of the frame's own rectangle), landing a moment later; until it
       lands he wears it where he just was (on() below), as a frame over the read budget always has. The same pixels are read. */
    /* RIG ONE (VAMILY rule 578, the root of his screenshot): the browser cuts a rectangle off the thread only from a picture it knows (an
       image, a canvas, a bitmap). The fight's sheets are its own packed atlases (slices/BOHEMIA_FIGHT.html PackedSheet, drawn through
       its own drawImage), so on a slow phone or laptop every cell of a fight sheet first met after the switch was refused here and read
       as NULL FOREVER, and a null cell wore his pieces where he last stood: a dead man's vest and helmet stood upright in the air over
       his body (MEASURED on the fight's page, the laptop at 4x: 16 of 38 reads refused). Now a picture the browser refuses is read on
       the thread, the way it was before the switch (the page's own drawImage knows its sheets), once a cell, kept as every read is */
    if (root.BohemiaWear.offThread) ASYNC.on = true;   /* the slow phone's way from the first read (a checker's switch) */
    if (ASYNC.on && typeof createImageBitmap === 'function' && !per['#here'] && !atOnce) {
      if (ASYNC.wait.has(per) && ASYNC.wait.get(per)[key]) return undefined;
      var wk = ASYNC.wait.get(per) || {}; wk[key] = 1; ASYNC.wait.set(per, wk); ASYNC.asked++;
      var refused = function () { per['#here'] = 1; ASYNC.refused++; delete wk[key]; };   /* not null: read here on the next frame */
      try {
        (img.__kx || img.__ky ? createImageBitmap(img, Math.round(x * (img.__kx || 1)), Math.round(y * (img.__ky || 1)), Math.max(1, Math.round(w * (img.__kx || 1))), Math.max(1, Math.round(h * (img.__ky || 1))), { resizeWidth: w, resizeHeight: h, resizeQuality: 'pixelated' })
          : createImageBitmap(img, x, y, w, h)).then(function (bm) {
          var r2 = null;
          try { if (!SCR) SCR = document.createElement('canvas');
            if (SCR.width < w || SCR.height < h) { SCR.width = Math.max(SCR.width, w); SCR.height = Math.max(SCR.height, h); }
            var g2 = SCR.getContext('2d', { willReadFrequently: true }); g2.clearRect(0, 0, w, h); g2.drawImage(bm, 0, 0);
            r2 = reader(g2.getImageData(0, 0, w, h).data, w, h, hw || HW); } catch (e) { r2 = null; }
          try { bm.close(); } catch (e) {}
          per[key] = r2; topPut(tk, r2); delete wk[key]; ASYNC.landed++;
        }, refused);
      } catch (e) { refused(); }
      return undefined;
    }
    var res = null, t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    try {
      if (!SCR) SCR = document.createElement('canvas');
      if (SCR.width < w || SCR.height < h) { SCR.width = Math.max(SCR.width, w); SCR.height = Math.max(SCR.height, h); }
      var g = SCR.getContext('2d', { willReadFrequently: true });
      g.clearRect(0, 0, w, h); readRect(g, img, x, y, w, h);
      res = reader(g.getImageData(0, 0, w, h).data, w, h, hw || HW);
    } catch (e) { res = null; }
    try { var dt = typeof performance !== 'undefined' ? performance.now() - t0 : 0;
      if (per['#here']) { ASYNC.here++; ASYNC.hereMs += dt; }   /* RIG ONE: a refused picture read here, timed (the slow device's cost, counted) */
      if (dt > ASYNC.slowMs && ++ASYNC.slow >= 2 && !root.BohemiaWear.syncAnchor) ASYNC.on = true; } catch (e) {}
    per[key] = res; topPut(tk, res);
    return res;
  }
  function count(where, slot, cls) { var w = seen[where || 'any'] = seen[where || 'any'] || {}; w[slot + ':' + cls] = (w[slot + ':' + cls] || 0) + 1; }
  function on(ctx, c, ox, oy, s, f, wear, o) {
    if (root.BohemiaWear.off || !wear || !c || !c.img || !ready()) return false;   /* off: a checker's plant (nothing drawn) */
    o = o || {};
    var hp = piece('head', wear.head), bp = piece('body', wear.body);
    if (!hp && !bp) return false;
    var im = sheet(META.sheet); if (!im) return false;
    if (o.lie != null && !root.BohemiaWear.lieOff) return onLying(ctx, c, ox, oy, s, f, hp, bp, im, o);   /* RIG ONE (rule 578): falling or lying, along his line (lieOff: the old way, the gate's plant) */
    var a = anchor(c.img, c.x, c.y, c.w, c.h, o.hw), who = o.who != null ? String(o.who) : null, dx = c.dx || 0, dy = c.dy || 0;
    if (a && !a.lying && who) { LAST[who] = { cx: a.cx + dx, top: a.top + dy, w: a.w }; delete LIES[who]; }   /* up again: his last line is let go */
    else if ((a === undefined || a === null) && who && LAST[who]) { a = LAST[who]; dx = 0; dy = 0; }   /* this cell not read yet: where he just was */
    if (!a) return false;
    var src = o.tint ? o.tint(im) || im : im, hw = o.hw || HW, drew = false;
    var put = function (key, d, x, y, k) {
      var q = META.pieces[key] && META.pieces[key][d]; if (!q) return false;
      ctx.drawImage(src, q[0], q[1], q[2], q[3], Math.round(x + q[4] * k * s), Math.round(y + q[5] * k * s), Math.round(q[2] * k * s), Math.round(q[3] * k * s));
      return true;
    };
    if (a.lying) {   /* down: the helmet knocked off beside him, on the ground at his side */
      var kd = 1;
      if (hp && put(hp.key, 'drop', ox + (dx + a.r + 4) * s, oy + (dy + a.b + 1) * s, kd)) { count(o.where, 'head', hp.cls); drew = true; }
      return drew;
    }
    var k = Math.max(0.7, Math.min(1.35, a.w / hw)); if (k > 0.88 && k < 1.14) k = 1;   /* his own head's size; a whole pixel near the ruler */
    var ax = ox + (dx + a.cx) * s, ay = oy + (dy + a.top + Math.min(a.w, hw * 1.2) / 2) * s, d = DIRS[((f | 0) % 8 + 8) % 8];
    if (who) at[who] = { x: ax, y: ay, s: s * k, where: o.where || 'any', d: d };   /* where his head was drawn, in the context's own units */
    if (bp && put(bp.key, d, ax, ay, k)) { count(o.where, 'body', bp.cls); count(o.where, 'body', bp.cls + '@' + d); drew = true; }
    /* THEY MEND ON THE MARCH (ANIMATION, ask line 314): o.headAt [x, y], the cell's own pixels: his helmet is off his head and in his
       fist (the middle of the bowl he holds), so it is drawn there and his head is bare */
    var hx = o.headAt ? ox + o.headAt[0] * s : ax, hy = o.headAt ? oy + o.headAt[1] * s : ay;
    if (hp && put(hp.key, d, hx, hy, k)) { count(o.where, 'head', hp.cls); count(o.where, 'head', hp.cls + '@' + d); if (o.headAt) count(o.where, 'head', 'held'); drew = true; }
    return drew;
  }
  /* ==== RIG ONE [armour falls] (VAMILY rule 578, Paolo 12/7, his screenshot: 'when mfs die their armor floats above them, so fucking
     bad'; records/BOHEMIA_RIG_ONE_THE_DEAD_FALL_WITH_THEIR_ARMOUR_ON_12_7_26.md). WHAT HE WEARS FALLS WITH HIM. MEASURED on the fight's
     own page: a dead man's pieces were laid by the STANDING read: the box test called a man lying toward or away from the glass
     standing (taller than wide) and put his vest and helmet upright on whatever it took for a head; a cell not read yet, or refused
     (see cellRead), put them where his head last was STANDING (his picture: the vest and helmet upright in the air over him); and a
     man lying across the glass lost his vest (the fall had no layer). Battle Brothers draws each worn piece's own corpse picture on the
     corpse, in the corpse's pose (an armour's and a helmet's corpse sprite under the body's, recalled, to be checked in the library).
     OURS, without a table of joints: the screen says which way his head lies (o.lie, the facing on the glass); his line is read off
     the cell (lineOf); the end of it that lies that way is his head, its middle the place both pieces hang from, exactly as his head's
     middle is when he stands; the pieces are turned so their up runs from his body to his head, and shortened along it by how short
     he lies on the glass against standing (a man lying away from the glass is foreshortened by the camera's 45; his vest with him).
     His own head's size as he stood. A cell not read yet uses his line a key ago, never his standing place; no line, nothing drawn. ==== */
  var LIE_V = [[0, 1], [1, 0.7], [1, 0], [1, -0.7], [0, -1], [-1, -0.7], [-1, 0], [-1, 0.7]];   /* S SE E NE N NW W SW on the glass */
  var STAND = 3.92;   /* a man standing, crown to soles, in heads on his cell (the rig's 98 px at 57 a metre; his head 25) */
  function onLying(ctx, c, ox, oy, s, f, hp, bp, im, o) {
    if (typeof ctx.save !== 'function' || typeof ctx.rotate !== 'function') return false;   /* a glass that cannot turn a piece lays none, never one upright */
    var hw = o.hw || HW, who = o.who != null ? String(o.who) : null, dx = c.dx || 0, dy = c.dy || 0;
    var ln = line(c.img, c.x, c.y, c.w, c.h, hw);
    if (ln === undefined && !(who && LIES[who])) { ln = cellRead(c.img, c.x, c.y, c.w, c.h, hw, 'line:', true); if (ln !== undefined) ASYNC.atOnce++; }   /* his first key down: read now, never a frame bare */
    if (ln && who) LIES[who] = { ln: ln, dx: dx, dy: dy };
    else if (ln === undefined && who && LIES[who]) { ln = LIES[who].ln; dx = LIES[who].dx; dy = LIES[who].dy; }
    if (!ln) return false;
    var v = LIE_V[((o.lie | 0) % 8 + 8) % 8], e = ln.e;
    var t0 = (e[0][0] - ln.mx) * v[0] + (e[0][1] - ln.my) * v[1], t1 = (e[1][0] - ln.mx) * v[0] + (e[1][1] - ln.my) * v[1];
    var hi = t1 >= t0 ? 1 : 0;
    if (Math.abs(t1 - t0) < 0.25 * Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1])) hi = e[0][1] <= e[1][1] ? 0 : 1;   /* across his line: the end higher on the glass */
    var sg = hi ? 1 : -1, th = Math.atan2(sg * ln.ux, -sg * ln.uy);   /* the turn that brings a piece's up onto his body-to-head */
    var kl = Math.max(0.55, Math.min(1, ln.len / (STAND * hw)));
    var L0 = who && LAST[who], k = L0 ? Math.max(0.7, Math.min(1.35, L0.w / hw)) : 1; if (k > 0.88 && k < 1.14) k = 1;
    var src = o.tint ? o.tint(im) || im : im, d = DIRS[((f | 0) % 8 + 8) % 8], drew = false;
    var ax = ox + (dx + e[hi][0]) * s, ay = oy + (dy + e[hi][1]) * s;
    ctx.save();
    try {
      ctx.translate(ax, ay); ctx.rotate(th); if (kl !== 1) ctx.scale(1, kl);
      var put = function (key) {
        var q = META.pieces[key] && META.pieces[key][d]; if (!q) return false;
        ctx.drawImage(src, q[0], q[1], q[2], q[3], Math.round(q[4] * k * s), Math.round(q[5] * k * s), Math.round(q[2] * k * s), Math.round(q[3] * k * s));
        return true;
      };
      if (bp && put(bp.key)) { count(o.where, 'body', bp.cls); count(o.where, 'body', bp.cls + '@lie'); drew = true; }
      if (hp && put(hp.key)) { count(o.where, 'head', hp.cls); count(o.where, 'head', hp.cls + '@lie'); drew = true; }
    } finally { ctx.restore(); }
    if (who && drew) at[who] = { x: ax, y: ay, s: s * k, where: o.where || 'any', d: d, lie: o.lie | 0, ang: Math.round(th * 180 / Math.PI), kl: Math.round(kl * 100) / 100 };
    return drew;
  }
  /* ==== end RIG ONE [armour falls] ==== */
  /* his portrait: the widest row of his head (in its top two thirds) is his head across; its top, or its middle if the frame
     cuts his crown off */
  var FACE = typeof WeakMap === 'function' ? new WeakMap() : null;
  function faceAnchor(img, crop) {
    if (!FACE) return null;
    var per = FACE.get(img); if (!per) { per = {}; FACE.set(img, per); }
    var key = crop ? crop.join(',') : 'all';
    if (per[key] !== undefined) return per[key];
    var a = null;
    try {
      var sx = crop ? crop[0] : 0, sy = crop ? crop[1] : 0, w = crop ? crop[2] : img.naturalWidth || img.width, h = crop ? crop[3] : img.naturalHeight || img.height;
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, sx, sy, w, h, 0, 0, w, h);
      var d = g.getImageData(0, 0, w, h).data, best = null, top = -1;
      c.width = 0; c.height = 0;   /* read: the scratch glass let go at once (PLUMBER 18 12/6, rule 529(a): a glass waiting for a collection counts on a phone) */
      for (var y = 0; y < Math.floor(h * 0.68); y++) {
        var x0 = -1, x1 = -1;
        for (var x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] >= 128) { if (x0 < 0) x0 = x; x1 = x; }
        if (x0 < 0) continue;
        if (top < 0) top = y;
        if (!best || x1 - x0 > best[2] - best[1]) best = [y, x0, x1];
      }
      if (best) {
        var bw = best[2] - best[1] + 1, cy = top <= 1 ? best[0] : Math.min(best[0], top + bw / 2);
        a = { cx: (best[1] + best[2] + 1) / 2, cy: cy, w: bw, iw: w };
      }
    } catch (e) { a = null; }
    per[key] = a;
    return a;
  }
  /* crop: [sx, sy, sw, sh] when the portrait is a cell of a sheet (the fight's faces), drawn at size x size */
  /* __A MAN WHO TALKS TO YOU LIFTS HIS MASK__ (COORDINATOR 12/15, ask row 1182; Paolo on a road card, the speaker's face a green mush
     with a band-aid floating on it: 'This not making sense... Its prob the weldwr mask'). MEASURED: the welder's mask (and every
     piece that covers his whole face) was drawn over the talking face, and his wound marks went on top of the mask, so the card
     showed a mask with a band-aid and a mouth under it. A real man flips a welding visor up to talk and pulls a dust mask down.
     how.talk (the talking faces, engine/bohemia_crew_faces.js): a full face piece is drawn flipped up on his crown, seen edge-on
     (UP_SQUASH of its height, its lower edge on his brow); a mouth piece is pulled down under his chin. The fight's faces
     (slices/bohemia_fight_face.js) pass no how and are as before. */
  var OFF_FACE = { welder_mask: 'up', own_welding_mask: 'up', own_goalie_mask: 'up', gas_mask: 'up', own_riot_gas_helmet: 'up', dust_mask: 'down' };
  var UP_SQUASH = 0.38, BROW_UP = 0.10, CHIN_DOWN = 0.62;
  function face(ctx, img, size, look, wear, redo, crop, how) {
    if (root.BohemiaWear.off) return false;
    if (!ready()) { if (redo) load(function (ok) { if (ok) redo(); }); return false; }
    wear = wear || wearOf(look);
    var hp = wear && piece('head', wear.head); if (!hp) return false;
    var fs = sheet(META.face_sheet, redo); if (!fs) return false;
    var q = META.pieces[hp.key] && META.pieces[hp.key].portrait, a = faceAnchor(img, crop); if (!q || !a) return false;
    var m = size / a.iw, k = a.w * m / (HW * 3);
    var dx = a.cx * m + q[4] * k, dy = a.cy * m + q[5] * k, dw = q[2] * k, dh = q[3] * k, off = how && how.talk && !root.__MASK_STAYS_DOWN ? OFF_FACE[hp.key] : null;
    if (off === 'up') { dh *= UP_SQUASH; dy = (a.cy - BROW_UP * a.w) * m - dh; }
    else if (off === 'down') { dh *= 0.5; dy = (a.cy + CHIN_DOWN * a.w) * m; }
    if (ctx.canvas && ctx.canvas.dataset) ctx.canvas.dataset.mask = off || '';
    var prev = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = true;
    ctx.drawImage(fs, q[0], q[1], q[2], q[3], dx, dy, dw, dh);
    ctx.imageSmoothingEnabled = prev;
    count('face', 'head', hp.cls);
    return true;
  }
  root.BohemiaWear = { DIRS: DIRS, HW: HW, OFF_FACE: OFF_FACE, load: load, ready: ready, piece: piece, of: of, know: know, fallback: fallback, wearOf: wearOf, on: on, face: face,
    off: !!root.BOHEMIA_WEAR_OFF, BUDGET: 24, anchor: anchor, line: line, offThread: false, readsOffThread: function () { return { on: ASYNC.on, slow: ASYNC.slow, asked: ASYNC.asked, landed: ASYNC.landed, refused: ASYNC.refused, here: ASYNC.here, hereMs: Math.round(ASYNC.hereMs * 10) / 10, atOnce: ASYNC.atOnce }; }, seen: seen, at: at, meta: function () { return META; }, looks: function () { return LOOKS; }, sheet: sheet };
  /* __THE_ARMOUR_COMES_AFTER_THE_DOOR__ (PLUMBER 14 C 12/5, VAMILY rule 512(c): the first download under 10 MB). MEASURED: the two sheets
     (wear.webp 536 KB, wear_face.webp 224 KB) crossed the wire before NEW GAME lit, asked by this line in the map's frame under the title.
     Inside the game (a frame whose top page has __afterDoor) the first load waits for NEW GAME to light; a fight, a town or a camp opened
     later finds the door open and loads at once, as before; a page on its own (a test, a tool) loads at once; anything that needs a piece
     sooner asks for it (ready() loads) */
  if (typeof fetch !== 'undefined') {
    var door = null; try { var tp = root.top; if (tp && tp !== root && typeof tp.__afterDoor === 'function') door = tp.__afterDoor(); } catch (e) {}
    if (door) door.then(function () { load(); }, function () { load(); }); else load();
  }
})(typeof window !== 'undefined' ? window : this);
