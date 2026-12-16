/* BOHEMIA IDLES -- ANIMATION [everybody idles] (rule 130(a), Paolo 10/23, LOCKED: 'we need a lot of idle animations; right
   now everyone's standing still, making my brain fry; it's looking like a chess man and I don't want that vibe at all').
   NOBODY STANDS LIKE A CHESS PIECE: one player for every screen with a person on it.

   THE PICTURES: slices/rig_idles/<look>_<set>.webp, every distinct idle pose of that man in eight facings (a sheet per set:
   bare, carry, beast), rendered on the rig the
   way the fight renders him (tools/bohemia_animation_everybody_idles.py, the source records/target/animation/
   BOHEMIA_EVERYBODY_IDLES.json); slices/rig_idles/<look>_guns.webp, the three guns in his hands on the gun-held poses.
   Each cell is cut to what is drawn; [x, y, w, h, dx, dy] puts it back where it stood in the fight sheet's cell, so his feet
   are where they were (foot = the fight sheet's foot). A rolled person of the valley (RUN TWO's 152) has no fight cell: his
   cells sit in his render's full frame, and feet[f] is where his still stands in that frame, facing by facing.

   THE PLAY: time is cut into SLOTS of two bars (24 keys, three a beat at 120). A slot is one slow breath with the weight on
   one leg (the next breath on the other; slow, short or a sigh, his roll), or one of his idles; every slot starts and ends standing square, so any follows
   any. Each person has his own offset (no two in step), his own handful of idles (one a habit he does more), his own
   fidget (how often), all from his seed; nothing is stored, the same seed at the same time is the same pose.

     BohemiaIdles.load(cb)                    the index, once (cb(true|false))
     BohemiaIdles.ready()                     the index is in
     BohemiaIdles.has(look)                   this look has idle pictures
     BohemiaIdles.at(seed, now, o)            {slot, kind, pose}: o.set 'bare'|'carry'|'beast' (default bare), o.idles (a filter),
                                              o.since (when he began to stand: that slot stays a breath, so a man who
                                              stops walking does not land in the middle of a stretch), o.beatMs (500)
     BohemiaIdles.cell(look, set, pose, f)    {img, x, y, w, h, dx, dy, foot} for facing f (0..7, S SE E NE N NW W SW), once
                                              the sheet is in (null and it starts loading)
     BohemiaIdles.gun(look, gun, pose, f)     the same for his gun ('pistol'|'rifle'|'shotgun') on a gun-held pose; {hidden: true}
                                              where his body hides all of it
     BohemiaIdles.frame(look, seed, now, f, o)   at() and cell() in one: the cell to draw now, or null
     BohemiaIdles.image(file)                 one of the sheets once it is in (null and it starts loading)
     BohemiaIdles.map()                       the map's own models, their cells and poses, once in (null and it starts loading)
     BohemiaIdles.mapPeople()                 the same for the map's rolled people (RUN TWO's sheets in slices/rig_mix): a look's
                                              mix (the map sheet he stands on), file and poses; files[file] its cells
     BohemiaIdles.meta()                      the index: the timelines, the sets, the idles, which looks have pictures
     BohemiaIdles.DIRS                        S SE E NE N NW W SW */
(function (root) {
  'use strict';
  var DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
  var BASE = root.BOHEMIA_IDLES_BASE || 'rig_idles/';
  var META = null, state = 0, waiters = [], IM = {};
  var SLOT = 24;
  /* ARMS ONE 12/15 (ask row 1196, Paolo: 'weapons arent loading in combat'): A FILE THAT DID NOT COME IS ASKED AGAIN. The index and a
     look's cells failed once on a phone's dropped fetch and were never asked again, so his men stood on their stills for the whole
     session. Now a failed read is asked again after a wait that doubles (1, 2, 4, 8 s at most). root.__IDLES_NO_RETRY: the old way */
  var FAILS = 0, FAIL_AT = 0;
  function again(n) { return Math.min(8000, 1000 * Math.pow(2, Math.max(0, (n | 0) - 1))); }
  function nowMs() { return root.performance ? performance.now() : Date.now(); }
  function load(cb) {
    if (state === 3 && !root.__IDLES_NO_RETRY && nowMs() - FAIL_AT > again(FAILS)) state = 0;   /* ARMS ONE: asked again */
    if (state === 2 || state === 3) { if (cb) cb(state === 2); return; }
    if (cb) waiters.push(cb);
    if (state === 1) return;
    state = 1;
    function done(ok) { state = ok ? 2 : 3; if (!ok) { FAILS++; FAIL_AT = nowMs(); } else FAILS = 0; var w = waiters; waiters = []; w.forEach(function (f) { try { f(ok); } catch (e) {} }); }
    try {
      fetch(BASE + 'rig_idles.json').then(function (r) { return r.ok ? r.json() : null; })
        .then(function (m) { META = m; done(!!(m && m.looks)); }, function () { done(false); });
    } catch (e) { done(false); }
  }
  function ready() { if (!state || state === 3) load(); return state === 2; }
  /* a look's cells are their own small file, fetched the first time a screen asks for him (the whole cast is 600 KB of
     numbers; a fight needs a dozen men's) */
  var DATA = {};
  function data(name) {
    var e = DATA[name];
    if (e && !e.d && e.failAt && !root.__IDLES_NO_RETRY && nowMs() - e.failAt > again(e.fails)) e = null;   /* ARMS ONE: asked again */
    if (!e) {
      var was = DATA[name];
      e = DATA[name] = { d: null, fails: was ? was.fails | 0 : 0, failAt: 0 };
      var miss = function () { e.fails++; e.failAt = nowMs(); };
      try { fetch(BASE + name).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d) e.d = d; else miss(); }, miss); } catch (x) { miss(); }
    }
    return e.d;
  }
  /* THE MAN IS PARTS (CHARACTER TEN, rule 518): the made man's idle, composed from his own parts on this page
     (engine/bohemia_man_kit.js), in the very shape a look's file has */
  function kitIdles() { var M = root.BohemiaManKit; return M && M.ready() ? M.idles() : null; }
  function look_(look) { if (look === 'main') { var I = kitIdles(); return I ? I.data : null; } var L = ready() && META.looks[look]; return L ? data(L.json) : null; }
  function has(look) { return !!look_(look); }
  function map() { return ready() && META.map ? data(META.map.json) : null; }
  function mapPeople() { return ready() && META.map_people ? data(META.map_people.json) : null; }
  /* a small integer hash: the same person, the same numbers, on every screen */
  function hash(a, b) {
    var h = 2166136261 >>> 0, s = String(a) + '|' + (b === undefined ? '' : b);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15;
    return h >>> 0;
  }
  function unit(a, b) { return hash(a, b) / 4294967296; }
  /* who he is when he stands: his offset, his idles (a habit first), how often he fidgets */
  var PEOPLE = {};
  function person(seed, set, filter) {
    var key = seed + '|' + set + '|' + (filter ? filter.join(',') : '');
    var p = PEOPLE[key]; if (p) return p;
    var all = (META && META.idles && META.idles[set]) || [];
    if (filter) all = all.filter(function (k) { return filter.indexOf(k) >= 0; });
    var mine = all.slice().sort(function (a, b) { return hash(seed, a) - hash(seed, b); }).slice(0, Math.min(4, all.length));
    if (mine.length) mine.push(mine[0]);   /* his habit, twice as likely */
    p = PEOPLE[key] = { off: hash(seed, 'off') % (SLOT * 2), fidget: 0.45 + 0.4 * unit(seed, 'fidget'), idles: mine };
    return p;
  }
  function timeline(kind) { return META && META.timelines && META.timelines[kind]; }
  function poseIn(tl, k) {
    for (var i = 0; i < tl.length; i++) { if (k < tl[i][1]) return tl[i][0]; k -= tl[i][1]; }
    return 'C';
  }
  function at(seed, now, o) {
    o = o || {};
    var set = o.set || 'bare', bm = o.beatMs || 500, keyMs = bm / 3;
    if (!ready()) return null;
    var p = person(seed, set, o.idles);
    var k = Math.floor(now / keyMs) + p.off, slot = Math.floor(k / SLOT), kin = k - slot * SLOT;
    var odd = ((slot % 2) + 2) % 2;
    var br = (META.breathe && META.breathe[set]) || [['breatheR'], ['breatheL']], side = br[odd];   /* a man's weight on one leg, then the other */
    var kind = side[hash(seed, 'b' + slot) % side.length];   /* which breath, his roll for this slot */
    /* an idle only on his odd slots (never two in a row), never the slot he began to stand in */
    var still = o.since !== undefined && Math.floor((Math.floor(o.since / keyMs) + p.off) / SLOT) === slot;
    if (odd && !still && p.idles.length && unit(seed, slot) < p.fidget) kind = p.idles[hash(seed, 'i' + slot) % p.idles.length];
    var tl = timeline(kind); if (!tl) return null;
    return { slot: slot, kind: kind, pose: poseIn(tl, kin) };
  }
  /* __A_SHEET_IS_UNPACKED_BEFORE_IT_IS_DRAWN__ (PLUMBER 7, 11/7/26, a marked block in ANIMATION's file; ask line 441, rule 418:
     every change at sixty frames a second). MEASURED on the demo at 390 x 844: the first time he leaves a town the map draws its
     crowd from fourteen idle sheets it has never drawn (rig_idles/map_*.webp, 2048 wide, streamed in behind the town since
     FIRST PLAY), and a picture is unpacked the first time a canvas draws it, on the page's own thread: the fourteen in one frame,
     367 to 431 ms at full speed (about 1.7 s at 4x), the map frozen as the town shrinks into it. The browser's img.decode() does
     not reach a canvas (measured: 8 sheets drawn after it still took 247 ms). NOW a sheet is in once it is unpacked: drawn once
     into a one-pixel canvas in the page's idle time, one sheet a turn, 100 ms apart (26 to 57 ms each), so a canvas that draws it after takes
     1 ms (the one-pixel canvas asks to be kept on the CPU, willReadFrequently: on a GPU canvas its read would wait on the GPU); until then the screen draws what it draws for a sheet not in yet (the man's still). A checker's old way:
     window.__IDLES_NO_WARM = true. */
  var WARM = [], WARMING = false, WARMC = null, WARMST = { n: 0, ms: 0, max: 0, off: 0 };   /* off: of n, unpacked off the thread (__A_SHEET_DECODES_OFF_THE_FRAME__), 0 ms of the page's */
  function warmSoon() {
    if (WARMING || !WARM.length) return; WARMING = true;
    var go = function () { WARMING = false; warmOne(); warmSoon(); };
    setTimeout(function () {   /* a gap of frames between two sheets, then the page's idle time */
      try { if (typeof root.requestIdleCallback === 'function') { root.requestIdleCallback(go, { timeout: 600 }); return; } } catch (x) {}
      go(); }, WARMST.n ? 100 : 16);
  }
  function warmOne() {
    var e = WARM.shift(); if (!e) return; var t = (root.performance ? performance.now() : 0);
    try { if (!WARMC) { WARMC = document.createElement('canvas'); WARMC.width = 1; WARMC.height = 1; }
      var g = WARMC.getContext('2d', { willReadFrequently: true }); g.drawImage(e.im, 0, 0, 1, 1, 0, 0, 1, 1); g.getImageData(0, 0, 1, 1); } catch (x) {}   /* a canvas kept on the CPU: never a read back from a GPU */
    e.ok = true;
    var ms = (root.performance ? performance.now() : 0) - t; WARMST.n++; WARMST.ms += ms; WARMST.max = Math.max(WARMST.max, ms);
  }
  function loaded(e) {
    if (e.gone) return;   /* __A_SHEET_LET_GO_IS_CLOSED__: let go before it landed */
    if (root.__IDLES_NO_WARM || typeof document === 'undefined' || !e.im.naturalWidth) { e.ok = true; return; }
    WARM.push(e); warmSoon();
  }
  /* __A_SHEET_DECODES_OFF_THE_FRAME__ (CHARACTER 2, 11/26/26, rule 480(c) 'no character art costs frames'; a marked block in
     ANIMATION's file beside PLUMBER 7's). MEASURED at 390 x 844 on a CPU slowed four times (rule 480(d)'s phone): the warm above
     still unpacks each sheet ON the page's thread, one frame of 67 to 133 ms a sheet there (rig_idles/map_caravans.webp 133,
     rig_hold/faction_caravans.webp 67), past the 50 ms rule 480(d) allows; img.decode() and createImageBitmap(img) do not move
     it (116 to 133 ms). A bitmap made from the file's own bytes (fetch, blob, createImageBitmap) is unpacked OFF the thread: the
     worst frame while it lands 16.8 ms, its first draw 1 to 4 ms (records/BOHEMIA_CHARACTER_TWO_THE_CONE_COMES_OFF_11_26_26.md).
     So a sheet comes in that way when the browser can (the bitmap answers naturalWidth, complete and src like the picture it
     replaces); the picture and its warm stay for a browser that cannot, and window.__SHEETS_NO_BITMAP = true turns it off. */
  /* ==== __A_SHEET_AT_THE_SIZE_IT_IS_DRAWN__ (PLUMBER 16, 12/5/26, VAMILY rule 512(c), ask row 868; PLUMBER 15's road to 400, item 0)
     MEASURED (a cheap laptop, 1366 x 768 at 1x, his path, Chromium's own memory dump): the map unpacks its people's pictures at the
     size they were rendered (a man in a 112-wide box) and draws a crowd's man 37 CSS pixels wide (the box at 56, times MAP_PERSON_K
     2/3, never more: the street stop is off), his own men 52: on a 1x screen a third of every unpacked pixel is ever shown, on a 2x
     screen two thirds, on a 3x phone all of it. The map's 39 people pictures are 322 MB unpacked. NOW a page that draws a sheet
     smaller than its file says so (root.BOHEMIA_IDLES_K(url) -> k, 0 < k <= 1) and the sheet is unpacked at that size from the
     file's own bytes, off the thread, sampled the way the map draws it (nearest, imageSmoothing off), and it ANSWERS LIKE THE WHOLE
     PICTURE: naturalWidth/naturalHeight and src are the file's, so BohemiaWear's mask (its worker reads the file itself) and every
     table of cells stay in the file's pixels; __kx/__ky say how much smaller it is, and the one place that draws from it scales the
     cell's rectangle (the map's rigBlit). A page that sets no k (the town, the fight) unpacks every sheet whole, as before.
     bitmapAt(blob, k, url) is the ONE reader for a sheet at a size (the map's people sheets use it too, rule 495(b)); a browser that
     cannot resize (the options ignored) hands the whole sheet, and __kx is then 1. window.__SHEETS_AT_FILE_SIZE: the old way. */
  function sheetDims(b) {   /* a PNG's or a WebP's width and height from its first bytes; null when it is neither */
    if (!b || b.length < 30) return null;
    if (b[0] === 0x89 && b[1] === 0x50 && b[12] === 0x49 && b[13] === 0x48) return [((b[16] << 24) | (b[17] << 16) | (b[18] << 8) | b[19]) >>> 0, ((b[20] << 24) | (b[21] << 16) | (b[22] << 8) | b[23]) >>> 0];
    if (b[0] !== 0x52 || b[1] !== 0x49 || b[8] !== 0x57 || b[9] !== 0x45) return null;   /* RIFF....WEBP */
    var c = String.fromCharCode(b[12], b[13], b[14], b[15]);
    if (c === 'VP8X') return [1 + (b[24] | (b[25] << 8) | (b[26] << 16)), 1 + (b[27] | (b[28] << 8) | (b[29] << 16))];
    if (c === 'VP8 ') return [(b[26] | (b[27] << 8)) & 0x3fff, (b[28] | (b[29] << 8)) & 0x3fff];
    if (c === 'VP8L') return [1 + (b[21] | ((b[22] & 0x3f) << 8)), 1 + (((b[22] >> 6) & 3) | (b[23] << 2) | ((b[24] & 0x0f) << 10))];
    return null;
  }
  var ATK = { cut: 0, whole: 0, fileMB: 0, heldMB: 0 };   /* what came at a size: sheets cut, sheets whole, MB they would be whole, MB held */
  function bitmapAt(blob, k, u) {
    var href = u; try { href = new URL(u, document.baseURI).href; } catch (x) {}
    var mark = function (bm, W, H) {
      try { bm.naturalWidth = W; bm.naturalHeight = H; bm.complete = true; bm.src = bm.currentSrc = href;
        if (bm.width !== W || bm.height !== H) { bm.__kx = bm.width / W; bm.__ky = bm.height / H; ATK.cut++; } else ATK.whole++;
        ATK.fileMB += W * H * 4 / 1048576; ATK.heldMB += bm.width * bm.height * 4 / 1048576; } catch (x) {}
      return bm; };
    if (!(k > 0 && k < 0.999) || root.__SHEETS_AT_FILE_SIZE || typeof blob.slice !== 'function') return root.createImageBitmap(blob).then(function (bm) { return mark(bm, bm.width, bm.height); });
    var head = blob.slice(0, 64);
    var bytes = typeof head.arrayBuffer === 'function' ? head.arrayBuffer() : new Promise(function (ok, no) { var fr = new FileReader(); fr.onload = function () { ok(fr.result); }; fr.onerror = no; fr.readAsArrayBuffer(head); });
    return bytes.then(function (ab) {
      var d = sheetDims(new Uint8Array(ab));
      if (!d || !d[0] || !d[1]) return root.createImageBitmap(blob).then(function (bm) { return mark(bm, bm.width, bm.height); });
      var w = Math.max(1, Math.round(d[0] * k)), h = Math.max(1, Math.round(d[1] * k));
      return root.createImageBitmap(blob, { resizeWidth: w, resizeHeight: h, resizeQuality: 'pixelated' }).then(function (bm) { return mark(bm, d[0], d[1]); });
    });
  }
  /* ==== /__A_SHEET_AT_THE_SIZE_IT_IS_DRAWN__ ==== */
  function offFrame(u, e) {
    if (root.__SHEETS_NO_BITMAP || root.__IDLES_NO_WARM || typeof root.createImageBitmap !== 'function' || typeof root.fetch !== 'function') return false;   /* the planted old way (__IDLES_NO_WARM) is the old way */
    var asPicture = function () { e.im = new Image(); e.im.onload = function () { loaded(e); }; e.im.src = u; };
    var k = 1; try { if (typeof root.BOHEMIA_IDLES_K === 'function') k = +root.BOHEMIA_IDLES_K(u) || 1; } catch (x) { k = 1; }   /* __A_SHEET_AT_THE_SIZE_IT_IS_DRAWN__ */
    try {
      fetch(u).then(function (r) { if (!r.ok) throw new Error('' + r.status); return r.blob(); })
        .then(function (b) { return bitmapAt(b, k, u); })
        .then(function (bm) { if (e.gone) { try { bm.close(); } catch (x) {} return; }   /* __A_SHEET_LET_GO_IS_CLOSED__: let go while it was on its way */
          e.im = bm; e.ok = true; WARMST.n++; WARMST.off++; }, function () { if (!e.gone) asPicture(); });   /* its address too: BohemiaWear's once-a-sheet mask is keyed by it (__A_SHEET_IS_READ_ONCE__) */
    } catch (x) { asPicture(); }
    return true;
  }
  function sheet(file) {
    if (file === 'main_bare.webp') { var I = kitIdles(); return I ? I.img : null; }
    var u = BASE + file, e = IM[u];
    if (!e) {
      if (root.__IDLES_HELD) return null;   /* __THE_MAP_LETS_ITS_SHEETS_GO_UNDER_THE_FIGHT__ (PLUMBER 8, 11/27): none while the map is held under a fight */
      e = IM[u] = { im: null, ok: false };
      if (!offFrame(u, e)) { e.im = new Image(); e.im.onload = function () { loaded(e); }; e.im.src = u; }
    }
    return e.ok ? e.im : null;
  }
  function cell(look, set, pose, f) {
    if (!has(look)) return null;
    var L = look_(look), ps = L.poses[set || 'bare'], col = ps && ps[pose], Sh = L.sheets[set || 'bare'];
    if (!col || !Sh) return null;
    var i = col[((f | 0) % 8 + 8) % 8]; if (i === null || i === undefined) return null;
    var foot = (L.feet && L.feet[((f | 0) % 8 + 8) % 8]) || L.foot;
    /* MEMORY ONE 12/14 (ask row 1170, __THE_FIGHT_HOLDS_WHAT_IT_DRAWS__ in slices/BOHEMIA_FIGHT.html): a page that holds only the
       cells it draws (the fight) is asked for the cell: null, not held yet (the caller draws him as before); undefined, this
       module's own way (every other page) */
    var H = Sh.file !== 'main_bare.webp' && root.BOHEMIA_IDLES_CELL;
    if (H) { var r = H(BASE + Sh.file, Sh.cells, i, function () { var t = []; Object.keys(L.poses).forEach(function (s) { if (L.sheets[s] && L.sheets[s].file === Sh.file) t.push(L.poses[s]); }); return t; });
      if (r === null) return null;
      if (r) { var v = r.c; return { img: r.img, x: v[0], y: v[1], w: v[2], h: v[3], dx: v[4], dy: v[5], foot: foot, person: !!L.person }; } }
    var img = sheet(Sh.file); if (!img) return null;   /* a set a sheet: only what this screen plays is loaded */
    var c = Sh.cells[i];
    return { img: img, x: c[0], y: c[1], w: c[2], h: c[3], dx: c[4], dy: c[5], foot: foot, person: !!L.person };
  }
  function gun(look, g, pose, f) {
    var B = LASTB;   /* __HIS_MEN_MOVE_SMOOTH__: the gun asked right after his body's frame() goes between the same two poses */
    if (B && B.look === look && B.f === f && B.a === pose) { var ga = gun0(look, g, pose, f), gb = ga && !ga.hidden ? gun0(look, g, B.w.b, f) : null;
      return ga && gb && !gb.hidden ? mixed(ga, gb, B.w) : ga; }
    return gun0(look, g, pose, f);
  }
  function gun0(look, g, pose, f) {
    if (!has(look)) return null;
    var G = look_(look).guns; if (!G || !G.poses[g] || !G.poses[g][pose]) return null;
    var i = G.poses[g][pose][((f | 0) % 8 + 8) % 8];
    if (i === null) return { hidden: true };   /* his body hides the whole gun in this facing: nothing to lay over him */
    if (i === undefined) return null;
    var H = root.BOHEMIA_IDLES_CELL;   /* MEMORY ONE 12/14: the fight's held cells, as cell() above */
    if (H) { var r = H(BASE + G.file, G.cells, i, function () { return [G.poses]; });
      if (r === null) return null;
      if (r) { var v = r.c; return { img: r.img, x: v[0], y: v[1], w: v[2], h: v[3], dx: v[4], dy: v[5] }; } }
    var img = sheet(G.file); if (!img) return null;
    var c = G.cells[i];
    return { img: img, x: c[0], y: c[1], w: c[2], h: c[3], dx: c[4], dy: c[5] };
  }
  /* ARMS ONE 12/15 (ask row 1196): THE SHEETS A MAN OF THIS LOOK IS DRAWN FROM WHILE HE STANDS, for the fight, which holds a man's
     every picture for the way he faces before it draws him: [{url, cells, tables}] for his set's sheet and, holding a gun of kind g,
     the guns' sheet; null while the index or the look's cells are still coming; [] when the look has no idles or stands on his still
     (a rolled man of the valley). The look asked is the fight's own cell where it has one ('fight_' + look), as the fight draws it */
  function kit(look, set, g) {
    if (!ready()) return null;
    if (META.looks['fight_' + look]) look = 'fight_' + look;
    if (!META.looks[look]) return [];
    var L = look_(look); if (!L) return null;
    if (L.person) return [];
    var out = [], Sh = L.sheets[set || 'bare'];
    if (Sh && Sh.file !== 'main_bare.webp' && Sh.cells) out.push({ url: BASE + Sh.file, cells: Sh.cells, tables: function () { var t = []; Object.keys(L.poses).forEach(function (s) { if (L.sheets[s] && L.sheets[s].file === Sh.file) t.push(L.poses[s]); }); return t; } });
    var G = L.guns; if (g && G && G.poses && G.poses[g] && G.cells) out.push({ url: BASE + G.file, cells: G.cells, tables: function () { return [G.poses]; } });
    return out;
  }
  function frame(look, seed, now, f, o) {
    if (!has(look)) return null;
    var a = at(seed, now, o); if (!a) return null;
    var set = (o && o.set) || 'bare', c = cell(look, set, a.pose, f); if (!c) return null;
    c.kind = a.kind; c.pose = a.pose;
    LASTB = null;
    var w = between(function (k) { var q = at(seed, (k + 0.5) * keyOf(o), o); return q ? q.pose : null; }, now, keyOf(o), a.pose);   /* __HIS_MEN_MOVE_SMOOTH__ */
    if (w) { MIXST.asked = (MIXST.asked | 0) + 1; var d = cell(look, set, w.b, f); if (d) { LASTB = { look: look, f: f, a: a.pose, w: w }; return mixed(c, d, w); } MIXST.noCell = (MIXST.noCell | 0) + 1; }
    return c;
  }
  /* ==== __THE_TOWNS_ACTIVITIES__ (ANIMATION [the town's activities], rule 218(a), Paolo 10/26, LOCKED: 'everyone on your
     company... you can see them in the settlement, maybe flirting with a girl, maybe drinking some beer, maybe walking around,
     maybe talking to people... make it feel alive'). What a man of his company DOES in a town, on the same clock as the idles:
       BohemiaIdles.activities(look)                   the activities this look has pictures for ([] until his index is in):
                                                       'drink' 'smoke' 'talk' 'flirt' 'sit' 'stall'
       BohemiaIdles.townAt(seed, now, o)                {slot, kind, pose, act} for o.act, no look needed (the clock alone)
       BohemiaIdles.activity(look, seed, now, f, o)     the cell to draw now (as frame(): img x y w h dx dy foot, and kind,
                                                       pose, act), or null (not in yet: draw his idle or his still)
     o.act the activity; o.since when he began it (that slot is a breath); o.n his place in his company (0, 1, 2...: the
     crew's clocks spread evenly, so no two are in step); o.partner (talk) the second of a pair: give the
     two the SAME o.pair (any string the pair shares) and one of them partner: true, and one talks while the other listens,
     turn and turn about, a slot each; o.wall (flirt) a wall at his right hand: the hand up on it joins his idles.
     THE PICTURES: slices/rig_town/<look>_<act>.webp, a sheet PER ACTIVITY (a man drinking loads only his drink), rendered
     on each man's own build (tools/bohemia_animation_the_towns_activities.py, the source records/target/animation/
     BOHEMIA_THE_TOWNS_ACTIVITIES.json); his cells sit in his render's full frame and feet[f] is where his still stands, as
     his bare idles. Walking the street is the walk he has (slices/rig_walk, 'walk_plain'), its stops 'stall' or his idles. */
  var TBASE = root.BOHEMIA_TOWN_BASE || BASE.replace(/rig_idles\/?$/, 'rig_town/');
  var TOWN = null, tstate = 0, TDATA = {}, TP = {};
  /* THE CAMP'S TRADES' OWN CELLS (STAFF 3 11/27, VAMILY rule 495(b)): rig_staff.json beside the town's index, the same shape, read here
     with it: a camp person's body that carries only his trade's act (records/target/bb/retinue.json 'work'). Its looks are found by
     townLook only, never put in TOWN.looks, so the town's index keeps its rule (every man there has every act) and the town never deals
     these bodies. Was: slices/bohemia_camp_look.js pasted the index and laid it into TOWN.looks on a 500 ms timer. */
  var STAFFIX = null;
  function townLoad() {
    if (tstate) return tstate === 2;
    tstate = 1;
    try {
      fetch(TBASE + 'rig_town.json').then(function (r) { return r.ok ? r.json() : null; })
        .then(function (m) { TOWN = m; tstate = (m && m.looks) ? 2 : 3; }, function () { tstate = 3; });
      fetch(TBASE + 'rig_staff.json').then(function (r) { return r.ok ? r.json() : null; })
        .then(function (m) { STAFFIX = (m && m.looks) ? m.looks : {}; }, function () { STAFFIX = {}; });
    } catch (e) { tstate = 3; }
    return false;
  }
  function townLook(look) {
    if (!townLoad()) return null;
    var L = TOWN.looks[look] || (STAFFIX && STAFFIX[look]); if (!L) return null;
    var e = TDATA[look];
    if (!e) {
      e = TDATA[look] = { d: null };
      try { fetch(TBASE + L.json).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { e.d = d; }, function () {}); } catch (x) {}
    }
    return e.d;
  }
  function activities(look) { var L = townLook(look); return L ? Object.keys(L.sheets) : []; }
  /* his handful of an activity's variants (his habit first and twice as likely: the drinker sips, another swigs), his offset,
     how often he does one; a talker's turns are his own picks of the activity's say and hear */
  function townPerson(seed, act, wall) {
    var key = seed + '|' + act + '|' + (wall ? 'w' : ''), p = TP[key]; if (p) return p;
    var A = TOWN.activities[act], all = (A.idles || []).concat(wall && A.wall ? A.wall : []);
    var pick = function (list, n) { return list.slice().sort(function (a, b) { return hash(seed, act + a) - hash(seed, act + b); }).slice(0, Math.min(n, list.length)); };
    var mine = pick(all, 3);
    if (A.habit && all.indexOf(A.habit) >= 0 && unit(seed, act + 'habit') < 0.5) mine[0] = A.habit;   /* half of them lean on the activity's own habit */
    if (mine.length) mine.push(mine[0]);
    var f = A.fidget || [0.5, 0.85];
    p = TP[key] = { off: hash(seed, act + 'off') % SPAN, pz: pauses(seed, act),
      fidget: f[0] + (f[1] - f[0]) * unit(seed, act + 'fidget'), idles: mine,
      say: A.turns ? pick(A.turns.say, 2) : null, hear: A.turns ? pick(A.turns.hear, 2) : null };
    return p;
  }
  /* HIS OWN PAUSES: a block of eight slots and one slot's worth of keys laid between them his own way (0 to about 6 keys, his
     rest held), so no two men's slots start together (measured: on a bare clock any two men whose offsets differ by whole
     slots did every slot in step, about one pair in twenty-four; two of twelve drinkers shared 73 percent of their keys).
     Every key is still on the beat, three a beat; a slot is still its 24 keys */
  var BLOCK = 8, SPARE = SLOT, SPAN = BLOCK * SLOT + SPARE, PZ = {};
  function pauses(gseed, act) {
    var key = gseed + '|' + act; if (PZ[key]) return PZ[key];
    var w = [], s = 0, i;
    for (i = 0; i < BLOCK; i++) { w.push(0.2 + unit(gseed, act + 'gap' + i)); s += w[i]; }
    var g = w.map(function (x) { return Math.floor(x / s * SPARE); }), left = SPARE;
    g.forEach(function (x) { left -= x; });
    for (i = 0; left > 0; i = (i + 1) % BLOCK, left--) g[i]++;
    var st = [0]; for (i = 0; i < BLOCK; i++) st.push(st[i] + g[i] + SLOT);
    return (PZ[key] = { g: g, st: st });
  }
  function slotOf(k, pz) {   /* the slot key k falls in, and how far into its timeline (below 0: his pause before it) */
    var b = Math.floor(k / SPAN), r = k - b * SPAN, i = 0;
    while (i < BLOCK - 1 && r >= pz.st[i + 1]) i++;
    return { slot: b * BLOCK + i, kin: r - pz.st[i] - pz.g[i] };
  }
  function townAt(seed, now, o) {
    o = o || {};
    if (!townLoad() || !o.act || !TOWN.activities[o.act]) return null;
    var A = TOWN.activities[o.act], bm = o.beatMs || 500, keyMs = bm / 3, p = townPerson(seed, o.act, o.wall);
    var paired = A.turns && o.pair !== undefined;   /* a pair shares one clock and one set of pauses */
    /* o.n, his place in his company: the crew's clocks spread by the golden ratio, never two within half a second (a hash
       alone lets two of twelve land a key apart); without it, his seed's own */
    var off = paired ? hash(o.pair, 'pairoff') % SPAN : o.n !== undefined ? Math.floor((((o.n | 0) * 0.6180339887 + unit(o.act, 'n')) % 1) * SPAN) : p.off;
    var pz = paired ? pauses(o.pair, o.act) : p.pz;
    var at_ = slotOf(Math.floor(now / keyMs) + off, pz), slot = at_.slot, kin = at_.kin;
    var odd = ((slot % 2) + 2) % 2, kind;
    var first = o.since !== undefined && slotOf(Math.floor(o.since / keyMs) + off, pz).slot === slot;
    if (A.turns && !first) {
      var mineTurn = ((slot + (o.partner ? 1 : 0)) % 2 + 2) % 2 === 0;
      var L = mineTurn ? p.say : p.hear; kind = L[hash(seed, 't' + slot) % L.length];
    } else {
      var br = A.breathe || [[A.rest]], side = br[(((slot >> 1) + odd) & 1) % br.length];   /* his weight on one leg two slots, then the other (on the right every even slot, any two men stood in the same two pictures half the time) */
      kind = side[hash(seed, 'b' + o.act + slot) % side.length];
      if (odd && !first && p.idles.length && unit(seed, o.act + slot) < p.fidget) kind = p.idles[hash(seed, 'i' + o.act + slot) % p.idles.length];
    }
    var tl = TOWN.timelines[kind]; if (!tl) return null;
    /* an act played ONCE (the camp's 'rise', rule 259: from lying to standing): its one slot from o.since, then its rest (the
       standing he ends on) until the screen hands him his next act; never looped */
    if (A.once) { var k0 = o.since !== undefined ? Math.floor((now - o.since) / keyMs) : 1e9, t0 = TOWN.timelines[A.breathe[0][0]];
      if (k0 < 0 || k0 >= 24) return { slot: slot, kind: kind, pose: A.rest, act: o.act };
      for (var j = 0, r = k0; j < t0.length; j++) { if (r < t0[j][1]) return { slot: slot, kind: A.breathe[0][0], pose: t0[j][0], act: o.act }; r -= t0[j][1]; }
      return { slot: slot, kind: kind, pose: A.rest, act: o.act }; }
    if (kin < 0) return { slot: slot, kind: kind, pose: A.rest, act: o.act };   /* his pause: the rest he ended the last slot on */
    for (var i = 0, q = kin; i < tl.length; i++) { if (q < tl[i][1]) return { slot: slot, kind: kind, pose: tl[i][0], act: o.act }; q -= tl[i][1]; }
    return { slot: slot, kind: kind, pose: A.rest, act: o.act };
  }
  function tsheet(file) {
    var u = TBASE + file, e = IM[u];
    if (!e) { e = IM[u] = { im: null, ok: false }; if (!offFrame(u, e)) { e.im = new Image(); e.im.onload = function () { loaded(e); }; e.im.src = u; } }   /* __A_SHEET_IS_UNPACKED_BEFORE_IT_IS_DRAWN__, __A_SHEET_DECODES_OFF_THE_FRAME__ */
    return e.ok ? e.im : null;
  }
  function activity(look, seed, now, f, o) {
    var L = townLook(look); if (!L || !o || !L.sheets[o.act]) return null;
    var a = townAt(seed, now, o); if (!a) return null;
    var ps = L.poses[o.act][a.pose]; if (!ps) return null;
    var ff = ((f | 0) % 8 + 8) % 8, i = ps[ff]; if (i === null || i === undefined) return null;
    var Sh = L.sheets[o.act], img = tsheet(Sh.file); if (!img) return null;
    var c = Sh.cells[i];
    var out = { img: img, x: c[0], y: c[1], w: c[2], h: c[3], dx: c[4], dy: c[5], foot: (L.feet && L.feet[ff]) || L.foot, person: !!L.person,
      kind: a.kind, pose: a.pose, act: o.act };
    /* __HIS_MEN_MOVE_SMOOTH__: between this pose and the next, never for an act played once from o.since (its keys run from his own
       start, not the beat's grid) */
    var A = TOWN.activities[o.act];
    if (!(A && A.once)) {
      var km = keyOf(o), w = between(function (k) { var q = townAt(seed, (k + 0.5) * km, o); return q ? q.pose : null; }, now, km, a.pose);
      var j = w && L.poses[o.act][w.b] ? L.poses[o.act][w.b][ff] : null;
      if (j !== null && j !== undefined) { var e = Sh.cells[j]; return mixed(out, { img: img, x: e[0], y: e[1], w: e[2], h: e[3], dx: e[4], dy: e[5] }, w); }
    }
    return out;
  }
  /* ==== __HIS_MEN_MOVE_SMOOTH__ (SMOOTH ONE 12/15, VAMILY rule 662(b), ask rows 1222 and 1224; Paolo: 'this game is not fucking smooth
     and its choppy as fuck', then 'smooth a'; records/BOHEMIA_SMOOTH_ONE_HIS_MEN_MOVE_SMOOTH_12_15_26.md). MEASURED BEFORE (his late
     save, the fight on AUTO, a town, the camp, tools/bohemia_smooth_one_measure.js): every idle and act stepped from one drawn pose to
     the next on the beat's keys (three a beat, six a second) and held; a man breathing changed his whole drawing in one frame, a
     pop, four to six times a breath. NOW the last WINDOW keys before the next pose lands (slices/rig_idles/between.json window_keys)
     are drawn as in-betweens: the two drawn poses blended (the exact linear mix, premultiplied: the first laid at 1 - t, the second
     added at t), one new in-between every step_ms (24 a second, the film rate), eased in and out, so the next pose still LANDS ON
     ITS KEY (the beat) and only the pop is gone. HONEST ONLY WHERE THE BODY MOVES LITTLE: a pair blends only when its measured edge
     shift is at or under max_px (3 art px: breaths, looks, a sip, a drag); a pair that moves more (a stretch, a shake) keeps its
     hard key until the rig renders its in-betweens (the record's step two). THE MEMORY: an in-between is a small canvas (the two
     cells' box), made once and kept by what it shows (the two cells, the step) in a cache held under MIX_MB; nothing bigger is
     loaded. root.__SMOOTH_OFF = true: the old way (every pose held to its key), the gate's plant. ==== */
  var BTW = null, bstate = 0, LASTB = null, MIX = new Map(), MIXB = 0, MIX_MB = 10, MIXST = { made: 0, hit: 0, dropped: 0, peakMB: 0, lastAt: -1e9 };
  var IDS = (typeof WeakMap === 'function') ? new WeakMap() : null, IDN = 0;
  function betweenLoad() {
    if (bstate || typeof fetch !== 'function') return; bstate = 1;
    try { fetch(BASE + 'between.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { BTW = j; bstate = j ? 2 : 3; }, function () { bstate = 3; }); } catch (e) { bstate = 3; }
  }
  function keyOf(o) { return ((o && o.beatMs) || 500) / 3; }
  function ease(t) { return t * t * (3 - 2 * t); }
  function blends(a, b, prefix) { var v = BTW && BTW.pairs ? BTW.pairs[(prefix || '') + a + '>' + b] : undefined; return v !== undefined && v <= BTW.max_px; }
  /* where a pose stands against the next: null while it holds; else {b, t, step, n} for the in-between to draw now. poseAt(k) is the
     pose shown at key k (a pure function of the clock: the same man, the same answer); prefix names the table's family ('hold:PIdle:'
     for the fight's held idles, whose poses are key numbers) */
  function between(poseAt, now, keyMs, a, prefix) {
    prefix = prefix || '';
    if (root.__SMOOTH_OFF) return null;
    if (bstate !== 2) { betweenLoad(); return null; }
    var win = BTW.window_keys || 2, k = Math.floor(now / keyMs);
    for (var j = 1; j <= win; j++) {
      var b = poseAt(k + j); if (b === a) continue;
      if (b === null || b === undefined || !blends(a, b, prefix)) return null;   /* the table names a pair 'hold:PIdle:0>1': the family once */
      var back = 0; while (back < win && poseAt(k - back - 1) === a) back++;
      var W = Math.min(win, back + j), land = (k + j) * keyMs, u = (now - (land - W * keyMs)) / (W * keyMs);
      var n = Math.max(2, Math.round(W * keyMs / (BTW.step_ms || 41.67))), step = Math.floor(Math.max(0, Math.min(0.9999, u)) * n);
      if (u >= 0) MIXST.lastAt = now;   /* a screen that draws only when something changes (the camp at rest) draws every in-between now */
      if (step <= 0) return null;   /* the first step of the window is the pose itself */
      return { a: a, b: b, t: ease(step / n), step: step, n: n, now: now };
    }
    return null;
  }
  function idOf(o) { if (!IDS) return 0; var v = IDS.get(o); if (!v) { v = ++IDN; IDS.set(o, v); } return v; }
  /* an off-screen canvas where the browser has one (no element made, measured cheaper to make), else a canvas element */
  var MIXEL = false;   /* a page whose sheets only its own canvas draws (the fight's packed and held sheets answer the page's own drawImage,
                          which an off-screen canvas does not use): an off-screen draw that threw makes this page use elements from then on */
  function canvasOf(w, h) {
    if (typeof OffscreenCanvas === 'function' && !root.__SMOOTH_ELEMENTS && !MIXEL) { try { return new OffscreenCanvas(w, h); } catch (e) {} }
    if (typeof document !== 'undefined' && document.createElement) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
    return null;
  }
  /* THE FRAME'S SHARE (rule 662(d)): at most MIX_PER_FRAME new in-betweens are made in one frame (the clock the screen draws at, within
     12 ms); a man asked past it is drawn on his pose this frame and gets his in-between the next (a step late, never a frame late) */
  var MIX_PER_FRAME = 6, MIXW = { at: -1e9, real: -1e9, n: 0 };
  /* the in-between of cells A and B at w.t: a canvas the size of the two cells' box, kept by what it shows */
  function mixed(A, B, w) {
    if (!A || !B || !A.img || !B.img) return A;
    var key = idOf(A.img) + ':' + A.x + ',' + A.y + ',' + A.w + ',' + A.h + ',' + A.dx + ',' + A.dy + '|' + idOf(B.img) + ':' + B.x + ',' + B.y + ',' + B.w + ',' + B.h + ',' + B.dx + ',' + B.dy + '|' + w.step + '/' + w.n;
    var m = MIX.get(key);
    if (m) { MIX.delete(key); MIX.set(key, m); MIXST.hit++; }
    else {
      var tn = w.now != null ? w.now : nowMs(), tr = nowMs();
      if (Math.abs(tn - MIXW.at) > 12 || tr - MIXW.real > 12) { MIXW.at = tn; MIXW.real = tr; MIXW.n = 0; }   /* a new frame: by the clock it is drawn at, or by the wall's */
      if (MIXW.n >= MIX_PER_FRAME) { MIXST.late = (MIXST.late | 0) + 1; return A; }
      MIXW.n++;
      var x0 = Math.min(A.dx, B.dx), y0 = Math.min(A.dy, B.dy), x1 = Math.max(A.dx + A.w, B.dx + B.w), y1 = Math.max(A.dy + A.h, B.dy + B.h);
      var cv = null;
      for (var tries = 0; tries < 2; tries++) {
        cv = canvasOf(x1 - x0, y1 - y0); if (!cv) return A;
        /* SPEED ONE 12/15 (__A_SHEET_IS_BUILT_WHERE_IT_IS_READ__, ask rows 1221, 1227; rule 662(d)(g)): an in-between is a cell a man is
           drawn from, and his armour's anchor and his fall's line READ his cell (engine/bohemia_wear.js cellRead). MEASURED (his late save,
           a road fight on AUTO, the laptop, the canvas on a GPU): on a canvas the GPU draws, each read made the page wait for the whole
           GPU queue: 17 reads, 8.0 s of 10, the worst 3.2 s. Built on a canvas held in memory (willReadFrequently) it is the same pixels,
           drawn the same way, read without a wait. window.__MIX_ON_THE_GPU: the old way (a gate's plant) */
        var g = root.__MIX_ON_THE_GPU ? cv.getContext('2d') : cv.getContext('2d', { willReadFrequently: true }); if (!g) return A;
        try {
          g.imageSmoothingEnabled = false;
          g.globalAlpha = 1 - w.t; g.drawImage(A.img, A.x, A.y, A.w, A.h, A.dx - x0, A.dy - y0, A.w, A.h);
          g.globalCompositeOperation = 'lighter'; g.globalAlpha = w.t; g.drawImage(B.img, B.x, B.y, B.w, B.h, B.dx - x0, B.dy - y0, B.w, B.h);
          break;
        } catch (e) { if (MIXEL || typeof document === 'undefined') { MIXST.failed = (MIXST.failed | 0) + 1; return A; } MIXEL = true; }
      }
      m = { img: cv, w: x1 - x0, h: y1 - y0, dx: x0, dy: y0, bytes: (x1 - x0) * (y1 - y0) * 4 };
      MIX.set(key, m); MIXB += m.bytes; MIXST.made++;
      MIXST.peakMB = Math.max(MIXST.peakMB, Math.round(MIXB / 1048576 * 10) / 10);
      while (MIXB > MIX_MB * 1048576 && MIX.size > 1) { var k0 = MIX.keys().next().value, q = MIX.get(k0); MIX.delete(k0); MIXB -= q.bytes; MIXST.dropped++; }
    }
    var out = {}; for (var p in A) out[p] = A[p];
    out.img = m.img; out.x = 0; out.y = 0; out.w = m.w; out.h = m.h; out.dx = m.dx; out.dy = m.dy;
    out.between = { b: w.b, t: w.t, step: w.step, n: w.n };
    return out;
  }
  function smoothState() { return { on: !root.__SMOOTH_OFF && bstate === 2, table: bstate, made: MIXST.made, hit: MIXST.hit, dropped: MIXST.dropped, late: MIXST.late | 0, asked: MIXST.asked | 0, noCell: MIXST.noCell | 0, failed: MIXST.failed | 0, elements: MIXEL, cached: MIX.size, mb: Math.round(MIXB / 1048576 * 10) / 10, peakMB: MIXST.peakMB, capMB: MIX_MB, lastAt: MIXST.lastAt, stepMs: BTW && BTW.step_ms || 41.67 }; }
  /* ==== end __HIS_MEN_MOVE_SMOOTH__ ==== */
  /* ==== end __THE_TOWNS_ACTIVITIES__ ==== */
  root.BohemiaIdles = { load: load, ready: ready, has: has, at: at, cell: cell, gun: gun, frame: frame, hash: hash, DIRS: DIRS, kit: kit,
    between: between, mixed: mixed, smooth: smoothState, blends: function (a, b, prefix) { betweenLoad(); return blends(a, b, prefix); }, betweenTable: function () { betweenLoad(); return BTW; },   /* __HIS_MEN_MOVE_SMOOTH__ */
    image: sheet, map: map, mapPeople: mapPeople, activities: activities, townAt: townAt, activity: activity,
    town: function () { townLoad(); return TOWN; }, staffLooks: function () { townLoad(); return STAFFIX; },
    meta: function () { return META; },
    bitmapAt: bitmapAt, sheetDims: sheetDims, atSize: function () { return { cut: ATK.cut, whole: ATK.whole, fileMB: Math.round(ATK.fileMB * 10) / 10, heldMB: Math.round(ATK.heldMB * 10) / 10 }; },   /* __A_SHEET_AT_THE_SIZE_IT_IS_DRAWN__ */
    /* __THE_TOWN_LETS_GO__ (RUN 10/24, rule 141(e)): a screen that is put away lets go of every sheet it drew from (the town's
       idles were 188 MB decoded across three places and none was ever let go); the next frame() fetches what it needs again.
       __A_SHEET_LET_GO_IS_CLOSED__ (PLUMBER 12, 12/2/26, VAMILY rule 507, rule 495(a)). MEASURED (the demo upright, a town opened
       and left, the iPhone's count): the town screen let go of its 62 to 83 MB of idle sheets only by forgetting them, so their
       pixels stayed alive until the next garbage collection, 9 s and more on the map and into the next town, where that town's
       own sheets came in beside them. Walked fight, fight, five towns, fight, fight, five towns with nothing collected (a phone
       collects when it likes): the town screen's sheets at a visit's most 21 34 20 23 40 | 13 32 51 72 85, the same people
       fetched again beside their uncollected copies (85 sheets, ~290 MB, at the tenth town). Since 11/26 a sheet is a bitmap
       (__A_SHEET_DECODES_OFF_THE_FRAME__), and a bitmap can be closed: its pixels go that moment. NOW a let go closes every
       bitmap this page made (a picture, the old way, is forgotten as before), and one still on its way is closed as it lands:
       the same walk 17 19 19 21 17 | 19 19 21 17 19, and 0 MB of them on the map after a town. The page that lets go must hold
       no cell of them past this call (the town's own caches are emptied by townLetGo beside it); every cell is asked again with
       frame() / cell() / activity(), which fetch the sheet anew. Gate: TWO FIGHTS AND TEN TOWNS U1 and P2; record records/BOHEMIA_PLUMBER_TWELVE_NOTHING_PILES_UP_12_2_26.md.
       window.__SHEETS_LET_GO_UNCLOSED = true: the old way (forgotten, not closed), the gate's plant. */
    /* PLUMBER 15 12/4 (rule 512(c)): whether a let go has anything to let go (a sheet in hand or on its way): a screen put away asks
       it while it watches itself hidden (the town screen's townHolds), so a sheet asked after its let go is let go too */
    holds: function () { for (var u in IM) if (IM[u]) return true; return false; },
    release: function () {
      if (root.__SHEETS_LET_GO_UNCLOSED) { IM = {}; return; }
      for (var u in IM) { var e = IM[u]; if (!e) continue; e.gone = true; e.ok = false;
        try { if (e.im && typeof e.im.close === 'function' && !(typeof HTMLImageElement !== 'undefined' && e.im instanceof HTMLImageElement)) e.im.close(); } catch (x) {}
        e.im = null; }
      WARM.length = 0; IM = {}; MIX.clear(); MIXB = 0; LASTB = null; },   /* __HIS_MEN_MOVE_SMOOTH__: the in-betweens go with their sheets */
    warmed: function () { return { n: WARMST.n, ms: Math.round(WARMST.ms), max: Math.round(WARMST.max), waiting: WARM.length, off: WARMST.off }; } };   /* __A_SHEET_IS_UNPACKED_BEFORE_IT_IS_DRAWN__ */
  if (typeof module !== 'undefined') module.exports = root.BohemiaIdles;
})(typeof window !== 'undefined' ? window : this);
