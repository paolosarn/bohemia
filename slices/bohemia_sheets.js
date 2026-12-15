/* ============================================================================
   THE SHEET SHIPS ONCE (PLUMBER 14, 12/4/26; VAMILY rule 512, Paolo 12/4: 'doesn't need to be large bro... help helps people with
   cheap ass laptops'; rule 495(b): one thing, one place).
   Every look and gun sheet of the fight (slices/fight_rig/<name>.webp) is also cut into an ATLAS: the same pixels, each cell cut to
   the box its pixels fill, with a table saying where each cell went (slices/fight_rig/packed/<stem>.webp + .json, RUN 10/25,
   tools/bohemia_run_the_sheets_packed.py; two empty pixels between cells, so a smoothed draw never borrows a neighbour). MEASURED
   (12/4): the site shipped both, 72.3 MB of whole sheets and 70.7 MB of atlases, the same 264 pictures twice; and nine screens drew
   from the whole sheet (decoded, a man's look is 30 MB on a phone; his atlas a sixth of it).
   NOW the whole sheet stays on the disk, where the cooks draw it, and only the atlas goes to the phone (tools/bohemia_publish_list.js
   PACKED_WHOLE). Every screen that draws a fight sheet reads it here:
     atlas(src)         the atlas alone (a PackedSheet) when it is fresh, else null (PLUMBER 14 C 12/5; the fight's packedLoad's shape)
     ask(src, onload)   a handle {img, done, failed, src}: img is the atlas (a PackedSheet) when it is cut from the sheet that is
                        there now, else the whole sheet (an <img>); null until it is in. onload(img) once it is.
     load(src)          the same as a promise
     draw(ctx, img, ...) drawImage for either (the 3, 5 and 9 argument forms): a PackedSheet's cells are read through its table,
                        so the same pixels land in the same box
     region(img, x, y, w, h)  {img, x, y, w, h} a pixel reader may read (wear's anchor): the whole sheet itself, or for an atlas a
                        canvas of that one cell, kept per sheet
     release(x)         a handle or a picture let go at once (an atlas bitmap closed, an <img> its address dropped)
     releaseAll(o)      every handle in a cache
     isPacked(img), over(P, atlas): the same table over another picture of the atlas (the dusk's copy)
   FRESH: the atlas is used only when it was cut from the sheet that is on the server now (the fight's rule since 10/25). ON THE SITE
   the deploy's copy of the index says which sheets ship whole (site.whole, tools/bohemia_publish_list.js siteCopy: their atlas is
   stale), so nothing is asked; FROM THE REPO the sheet's byte size (one HEAD, nothing downloaded) must equal the size it was cut from,
   and a server with NO whole sheet (a 404) has only the atlas. A sheet re-rendered and not re-cut keeps shipping whole and is drawn
   whole, as before. window.__SHEETS_WHOLE_ONLY: never the atlas (a gate's before).
   The fight keeps its own reader (BOHEMIA_FIGHT.html PackedSheet, the same shape: either side draws the other's). TRIED AND TAKEN BACK
   (PLUMBER 14 C 12/5): the fight's PackedSheet and packedLoad moved onto this file (atlas() below) drew the same 61 sheets to the hash, but
   THE FIGHT AS HE HEARS IT went red with it (the music silent for quarter seconds at the fight's first second and on its end screen, 6 to 14
   windows; 0 on main and 0 with the fight's own reader served back), so the fight keeps its own until that is understood.
   ============================================================================ */
(function (root) {
  'use strict';
  if (root.BohemiaSheets) return;
  var DIR = 'fight_rig/';
  var IX = {}, META = {}, FRESH = {};   /* by sheets folder: the index; by sheet: its table, whether its atlas is fresh */
  var stats = { atlas: 0, whole: 0, failed: 0, heads: 0 };

  function abs(src) { try { return new URL(src, root.document ? root.document.baseURI : root.location.href).href; } catch (e) { return String(src); } }
  /* 'https://x/slices/fight_rig/person_town_01.webp' -> ['https://x/slices/fight_rig/', 'person_town_01.webp'] */
  function split(u) { var i = u.lastIndexOf('/' + DIR); if (i < 0) return null; var dir = u.slice(0, i + 1 + DIR.length), name = u.slice(dir.length); return name && name.indexOf('/') < 0 ? [dir, name] : null; }
  function json(u) { return fetch(u).then(function (r) { return r.ok ? r.json() : null; }, function () { return null; }).catch(function () { return null; }); }

  function table(cells) {
    var b = atob(cells), u = new Uint16Array(b.length >> 1);
    for (var i = 0; i < u.length; i++) u[i] = b.charCodeAt(i * 2) | (b.charCodeAt(i * 2 + 1) << 8);
    return u;
  }
  /* the fight's shape (width and height are the whole sheet's; atlas, t, cols, cw): the fight's sheetIsPacked knows it by that */
  function PackedSheet(meta, atlas, src) {
    this.width = meta.w; this.height = meta.h; this.cw = meta.cw; this.ch = meta.ch; this.cols = meta.cols; this.rows = meta.rows;
    this.atlas = atlas; this.src = src; this.meta = meta;
    this.t = meta.t || (meta.t = table(meta.cells));
    this.complete = true;
  }
  PackedSheet.prototype.over = function (atlas) { return new PackedSheet(this.meta, atlas, this.src); };
  function isPacked(img) { return !!img && typeof img === 'object' && (img instanceof PackedSheet || (!!img.atlas && !!img.t && img.cols > 0 && img.cw > 0)); }
  function over(P, atlas) { return P instanceof PackedSheet ? P.over(atlas) : new PackedSheet(P.meta || { w: P.width, h: P.height, cw: P.cw, ch: P.ch, cols: P.cols, rows: P.rows, t: P.t }, atlas, P.src); }

  /* SCAVENGE FOUR 12/15 (ask row 1193, __A_LOST_PICTURE_IS_FETCHED_AGAIN__): an answer that did not come (a dropped connection on a
     phone, a server's bad minute) is not kept: the next ask fetches it again. Before, one failed index, table or size check was the
     answer for the rest of the page's life, so a screen that asked a sheet again (the scavenge game does, until his man is drawn) got
     the same failure from memory and the man stayed blank */
  function index(dir) { return IX[dir] || (IX[dir] = json(dir + 'packed/index.json').then(function (j) { if (!j) delete IX[dir]; return { sheets: j && j.sheets ? j.sheets : {}, site: j && j.site && Array.isArray(j.site.whole) ? j.site : null }; })); }
  /* the atlas is fresh: on the published site its index says so (site.whole names the sheets that ship whole: nothing asked); else the
     sheet on the server is the one it was cut from (one HEAD), or the server has no whole sheet (a 404) */
  function fresh(dir, name, e, site) {
    var k = dir + name; if (FRESH[k]) return FRESH[k];
    if (site) return (FRESH[k] = Promise.resolve(site.whole.indexOf(name) < 0));
    stats.heads++;
    return (FRESH[k] = fetch(dir + name, { method: 'HEAD' }).then(function (r) {
      if (r.status === 404) return true;
      return r.ok && +(r.headers.get('content-length') || 0) === e.bytes;
    }, function () { delete FRESH[k]; return false; }).catch(function () { delete FRESH[k]; return false; }));   /* a check that never got an answer is asked again next time */
  }
  function picture(u) {
    /* the atlas decoded off the page's thread where the phone can (a bitmap straight from its file), else an <img> */
    var viaImg = function () { return new Promise(function (res) { var im = new Image(); im.decoding = 'async'; im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = u; }); };
    if (root.__SHEET_ON_GLASS || typeof createImageBitmap !== 'function' || typeof fetch !== 'function') return viaImg();
    return fetch(u).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { return b ? createImageBitmap(b) : null; })
      .then(function (bm) { return bm || viaImg(); }, viaImg);
  }
  /* the sheet's atlas when it is fresh; null sends the caller to the whole sheet */
  function atlasOf(u) {
    var p = split(u); if (!p || root.__SHEETS_WHOLE_ONLY || typeof fetch !== 'function') return Promise.resolve(null);
    var dir = p[0], name = p[1], stem = name.replace(/\.[a-z]+$/i, '');
    return index(dir).then(function (ix) {
      var e = ix && ix.sheets[name]; if (!e) return null;
      return fresh(dir, name, e, ix.site).then(function (ok) {
        if (!ok) return null;
        var mk = dir + 'packed/' + stem + '.json';
        return (META[mk] || (META[mk] = json(mk))).then(function (m) {
          if (!m) delete META[mk];   /* a table that did not come is asked again next time */
          if (!m || m.bytes !== e.bytes) return null;
          return picture(dir + 'packed/' + m.atlas).then(function (a) {
            if (!a) return null;
            try { a.src = a.src || u; } catch (_e) {}
            return new PackedSheet(m, a, u);
          });
        });
      });
    }).catch(function () { return null; });
  }
  function whole(u) { return new Promise(function (res) { var im = new Image(); im.decoding = 'async'; im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = u; }); }
  function load(src) {
    var u = abs(src), MK = root.BohemiaManKit;
    if (MK && /\/fight_rig\/[^\/]+$/.test(u) && u.slice(u.lastIndexOf('/') + 1) === MK.LOOK + '.webp') return MK.fightSheet(PackedSheet, u);   /* CHARACTER TEN (rule 518): the made man, composed from his parts, never a file */
    return atlasOf(u).then(function (P) {
      if (P) { stats.atlas++; return P; }
      return whole(u).then(function (im) { if (im) stats.whole++; else stats.failed++; return im; });
    });
  }
  /* the atlas alone: a PackedSheet when it is fresh, else null (the caller has its own way to the whole sheet: the fight's, off the glass) */
  function atlas(src) { return atlasOf(abs(src)).then(function (P) { if (P) stats.atlas++; return P; }); }
  function ask(src, onload) {
    var h = { src: src, img: null, done: false, failed: false, gone: false };
    load(src).then(function (img) {
      if (h.gone) { release(img); return; }   /* let go before it came: it goes at once */
      h.img = img; h.done = true; h.failed = !img;
      if (img && onload) try { onload(img); } catch (e) {}
    });
    return h;
  }

  /* drawImage for either: a PackedSheet cell by cell through its table (the fight's packedDraw, the same sums) */
  function draw(ctx, img) {
    var a = arguments, n = a.length - 1;
    if (!isPacked(img)) { if (n >= 9) return ctx.drawImage(img, a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9]); if (n >= 5) return ctx.drawImage(img, a[2], a[3], a[4], a[5]); return ctx.drawImage(img, a[2], a[3]); }
    var sx = 0, sy = 0, sw = img.width, sh = img.height, dx, dy, dw, dh;
    if (n >= 9) { sx = a[2]; sy = a[3]; sw = a[4]; sh = a[5]; dx = a[6]; dy = a[7]; dw = a[8]; dh = a[9]; }
    else if (n >= 5) { dx = a[2]; dy = a[3]; dw = a[4]; dh = a[5]; }
    else { dx = a[2]; dy = a[3]; dw = sw; dh = sh; }
    if (!(sw > 0) || !(sh > 0)) return;
    var kx = dw / sw, ky = dh / sh, cw = img.cw, ch = img.ch, t = img.t;
    var c0 = Math.max(0, Math.floor(sx / cw)), c1 = Math.min(img.cols - 1, Math.ceil((sx + sw) / cw) - 1);
    var r0 = Math.max(0, Math.floor(sy / ch)), r1 = Math.min(img.rows - 1, Math.ceil((sy + sh) / ch) - 1);
    /* ONE CELL, SCALED (the map's beasts, the leader, the hires, the dog): drawn from the cell's own box (cellBox, kept), the same source
       rectangle the whole sheet was drawn with, so the browser's sums are the sheet's. MEASURED (150 sheets, 1,200 cells): piece by
       piece from the atlas, 1,129 edge pixels differed scaled with smoothing off (the pieces' own rounding); from the box, 0 */
    if (c0 === c1 && r0 === r1 && (kx !== 1 || ky !== 1) && sx >= c0 * cw && sy >= r0 * ch) {
      var B = cellBox(img, c0, r0); if (B) return ctx.drawImage(B, sx - c0 * cw, sy - r0 * ch, sw, sh, dx, dy, dw, dh);
    }
    /* THE SAME PIXELS SCALED TOO: a cell's box is read with the empty margin the packer left round it (PAD, two pixels, clear on the
       sheet too: the box is where the pixels end), so a scaled draw's edge and its smoothing fall on clear pixels exactly as they do on
       the whole sheet. MEASURED (150 sheets, 1,200 cells each way): tight boxes left 1,378 edge pixels different scaled with smoothing
       off and 67,057 with it on; with the margin, 0 */
    var A = img.atlas, AW = A.width, AH = A.height, PAD = 2;
    for (var r = r0; r <= r1; r++) for (var c = c0; c <= c1; c++) {
      var i = (r * img.cols + c) * 6, tw = t[i + 4], th = t[i + 5];
      if (!tw) continue;   /* an empty cell: nothing was there */
      var X = c * cw + t[i + 2], Y = r * ch + t[i + 3], ax = t[i], ay = t[i + 1];
      var x0 = Math.max(X - Math.min(PAD, ax), c * cw, sx), y0 = Math.max(Y - Math.min(PAD, ay), r * ch, sy);
      var x1 = Math.min(X + tw + Math.min(PAD, AW - ax - tw), (c + 1) * cw, sx + sw), y1 = Math.min(Y + th + Math.min(PAD, AH - ay - th), (r + 1) * ch, sy + sh);
      if (x1 <= x0 || y1 <= y0) continue;
      ctx.drawImage(A, ax + (x0 - X), ay + (y0 - Y), x1 - x0, y1 - y0, dx + (x0 - sx) * kx, dy + (y0 - sy) * ky, (x1 - x0) * kx, (y1 - y0) * ky);
    }
  }

  /* the boxes made from an atlas, kept per sheet (BOX_KEEP at most, the oldest let go): a cell's own box (cellBox) or a rectangle a
     pixel reader asked for (region). A man's cell is about 0.2 MB, so a sheet keeps at most about 2.4 MB of them */
  var REG = typeof WeakMap === 'function' ? new WeakMap() : null, BOX_KEEP = 12;
  function boxOf(img, k, make) {
    var per = REG && REG.get(img); if (!per) { per = { m: {}, order: [] }; if (REG) REG.set(img, per); }
    var c = per.m[k];
    if (c) { if (per.order[per.order.length - 1] !== k) { per.order.splice(per.order.indexOf(k), 1); per.order.push(k); } return c; }
    c = make(); per.m[k] = c; per.order.push(k);
    while (per.order.length > BOX_KEEP) { var old = per.order.shift(), oc = per.m[old]; delete per.m[old]; if (oc) { oc.width = 0; oc.height = 0; } }
    return c;
  }
  function cellBox(img, c, r) {
    if (!root.document) return null;
    var i = (r * img.cols + c) * 6; if (!img.t[i + 4]) return null;
    return boxOf(img, 'c' + c + ',' + r, function () {
      var b = root.document.createElement('canvas'); b.width = img.cw; b.height = img.ch;
      draw(b.getContext('2d'), img, c * img.cw, r * img.ch, img.cw, img.ch, 0, 0, img.cw, img.ch);   /* 1:1, from the atlas: the same pixels */
      return b; });
  }
  /* a rectangle a pixel reader may read: the whole sheet itself; for an atlas, the cell's box when it is one cell, else a canvas of it */
  function region(img, x, y, w, h) {
    if (!isPacked(img)) return { img: img, x: x, y: y, w: w, h: h, dx: 0, dy: 0 };
    var c = Math.floor(x / img.cw), r = Math.floor(y / img.ch);
    if (x === c * img.cw && y === r * img.ch && w === img.cw && h === img.ch) { var B = cellBox(img, c, r); if (B) return { img: B, x: 0, y: 0, w: w, h: h, dx: 0, dy: 0 }; }
    var R = boxOf(img, x + ',' + y + ',' + w + ',' + h, function () {
      var b = root.document.createElement('canvas'); b.width = Math.max(1, Math.round(w)); b.height = Math.max(1, Math.round(h));
      draw(b.getContext('2d'), img, x, y, w, h, 0, 0, w, h); return b; });
    return { img: R, x: 0, y: 0, w: w, h: h, dx: 0, dy: 0 };
  }

  function letGoPicture(x) {
    if (!x || typeof x !== 'object') return false;
    try {
      if (typeof x.close === 'function' && Object.prototype.toString.call(x) === '[object ImageBitmap]') { x.close(); return true; }
      if (x.nodeType === 1 && x.tagName === 'IMG') { x.onload = null; x.onerror = null; x.removeAttribute('src'); return true; }
      if (x.nodeType === 1 && x.tagName === 'CANVAS') { x.width = 0; x.height = 0; return true; }
    } catch (e) {}
    return false;
  }
  function release(x) {
    if (!x || typeof x !== 'object') return false;
    if (Object.prototype.hasOwnProperty.call(x, 'gone') && Object.prototype.hasOwnProperty.call(x, 'done')) {   /* a handle */
      x.gone = true; var im = x.img; x.img = null; return im ? release(im) : false;
    }
    if (isPacked(x)) {
      var per = REG && REG.get(x); if (per) { Object.keys(per.m).forEach(function (k) { var c = per.m[k]; c.width = 0; c.height = 0; }); REG.delete(x); }
      return letGoPicture(x.atlas);
    }
    return letGoPicture(x);
  }
  function releaseAll(o, keep) { var n = 0; if (!o || typeof o !== 'object') return 0; Object.keys(o).forEach(function (k) { var v = o[k]; if (keep && keep.indexOf(v) >= 0) return; if (release(v)) n++; }); return n; }

  root.BohemiaSheets = { ask: ask, load: load, atlas: atlas, draw: draw, region: region, release: release, releaseAll: releaseAll, isPacked: isPacked,
    over: over, PackedSheet: PackedSheet, stats: stats, DIR: DIR };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaSheets;
})(typeof window !== 'undefined' ? window : this);
