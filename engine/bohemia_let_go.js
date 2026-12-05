/* ============================================================================
   LET GO (PLUMBER 13, 12/4/26; VAMILY rule 507, Paolo 12/1: 'I can't do two successful battles in a row without a crash, and that
   includes leaving in and out of cities too'; rule 495(b): one thing, one place).
   A SCREEN THAT IS PUT AWAY FREES WHAT IT DREW; IT DOES NOT ONLY FORGET IT. Forgetting (a cache set to {}) leaves every picture
   alive until the browser's next garbage collection, and a phone collects when it likes: MEASURED (tools/bohemia_his_path.js
   --no-collect, the demo upright, fight fight, five towns, fight fight, five towns, the iPhone's count read once per address): the
   pictures alive climbed 181 -> 510 MB over ten towns, every town's day and night pictures (14 MB each) and its tall pieces (8 MB
   each) still decoded on the map behind the next town. PLUMBER 12 closed the town's idle sheets (bitmaps) the same way, in
   engine/bohemia_idles.js release(); this is the same rule for every other kind a screen draws from.
     picture(im)  an <img> / Image lets go of its address: its handlers off (a retry never fires), its load stopped, the browser's one
                  decoded copy of the address loses this holder that moment (WebKit's CachedImage loses its client and becomes a dead
                  resource, the first thing its memory cache prunes). A later drawImage of it draws nothing and throws nothing.
     canvas(c)    emptied to 0 x 0: its pixels go that moment
     bitmap(b)    an ImageBitmap closed: its pixels go that moment, whoever still holds it
     any(x)       whichever of the three x is (anything else is left alone)
     all(o, keep) every value of an object or array (a cache), each let go, except those in keep (an array of things still drawn)
   A thing let go must never be drawn again by its page: the page empties its own cache beside the call and asks anew.
   ============================================================================ */
(function (root) {
  'use strict';
  /* by name, not instanceof: a picture made in another frame of the same game is another realm's element */
  function isImg(x) { return !!x && typeof x === 'object' && x.nodeType === 1 && x.tagName === 'IMG'; }
  function isCanvas(x) { return !!x && typeof x === 'object' && x.nodeType === 1 && x.tagName === 'CANVAS'; }
  function isBitmap(x) { return !!x && typeof x === 'object' && Object.prototype.toString.call(x) === '[object ImageBitmap]'; }
  function picture(im) {
    if (!isImg(im)) return false;
    try { im.onload = null; im.onerror = null; im.removeAttribute('srcset'); im.removeAttribute('src'); } catch (e) { return false; }
    /* PLUMBER 16 12/5 (rule 512(c)): the bitmap a page drew this picture from (im._bm, the town's __THE_TOWN_IS_DRAWN_FROM_A_BITMAP__)
       goes with it, closed: its pixels that moment */
    if (im._bm) { bitmap(im._bm); im._bm = null; }
    return true;
  }
  function canvas(c) {
    if (!isCanvas(c)) return false;
    try { c.width = 0; c.height = 0; } catch (e) { return false; }
    return true;
  }
  function bitmap(b) {
    if (!isBitmap(b)) return false;
    try { b.close(); } catch (e) { return false; }
    return true;
  }
  function any(x) { return picture(x) || canvas(x) || bitmap(x); }
  function all(o, keep) {
    var n = 0; if (!o || typeof o !== 'object') return 0;
    var ks = Object.keys(o);
    for (var i = 0; i < ks.length; i++) { var v = o[ks[i]]; if (keep && keep.indexOf(v) >= 0) continue; if (any(v)) n++; }
    return n;
  }
  root.BohemiaLetGo = { picture: picture, canvas: canvas, bitmap: bitmap, any: any, all: all };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaLetGo;
})(typeof window !== 'undefined' ? window : this);
