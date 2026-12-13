/* ==== THE CREW TILE (ROSTER TWO, VAMILY rule 624, Paolo 12/12, LOCKED) ====
   His words, two screenshots of the crew screen's FRONT/BACK line-up: 'Do you see how ugly and cluttered and fucking tight and
   ugly even my own crew's screen is... I don't know if I want to see their helmets anymore, bro... it's like the top of their
   helmets for some of the portraits, but not their full face.' And: 'why do the slots... change size?... Why isn't it just
   fucking clean and static, bro?'
   ONE TILE, ONE FUNCTION, any screen may call it (the crew screen draws every man with it; PHONE ONE's line-up may too):
   (a) THE FACE, NOT THE HELMET: the man's own portrait, bare-headed (his helmet shows on his body in the fight and on his gear
       sheet, never here), cropped on his EYES: the eyes on one line at EYE_AT of the face box, the box a fixed number of
       eye-widths across (head and shoulders), the same crop for every man. Where the eyes sit on each portrait is MEASURED
       (slices/bohemia_crew_tile_eyes.js, from PORTRAIT's own rendered eye frames), never guessed per screen.
   (b) CLEAN: the face, the name under it, and at most ONE small mark, only when something needs him: the days left on a wound,
       else a level or perk waiting ('+'). The mood face, the knockdown beads and a second chip never stack on the tile; they
       live on his own sheet.
   (c) STATIC: the tile draws inside its box and never sizes it; the box is the screen's (the crew screen: one fixed grid cell).
   API: BohemiaCrewTile.fill(el, man, {mark}) puts the face, the name and the one mark into el (a box the screen sized);
        BohemiaCrewTile.face(man) a bare canvas; BohemiaCrewTile.crop(look) the crop; BohemiaCrewTile.markOf(man) the default mark.
   ==== */
(function (root) {
  'use strict';
  var N = 128;              /* the tile's canvas: the portrait's own resolution, scaled by the box, never by the pixels */
  var EYE_AT = 0.42;        /* the eye line, from the top of the face box: the eyes a little above the middle, the chin and collar under */
  var WIDE = 3.2;           /* the face box is this many eye-widths across: the whole head and the top of the shoulders */
  var MIN = 56, MAX = 128;  /* never a crop past the portrait's own 128; never one so tight it is only a nose */

  function table() { return root.BOHEMIA_CREW_TILE_EYES || null; }
  function eyes(look) {
    var T = table(); if (!T) return { x: 63.5, y: 70.5, w: 43, est: true };
    var k = look === 'main' && !T.looks.main ? T.main : look, e = T.looks[k];
    if (!e) return { x: T.fallback[0], y: T.fallback[1], w: T.fallback[2], est: true };
    return { x: e[0], y: e[1], w: e[2], est: T.est.indexOf(k) >= 0 };
  }
  /* the crop on the 128 portrait: a square of s, the eyes centred across it and EYE_AT down it; it may run past the picture's
     edge (the empty part is the tile's own dark), so the eye line never moves to stay inside */
  function crop(look) {
    var e = eyes(look), s = Math.max(MIN, Math.min(MAX, e.w * WIDE));
    return { x: +(e.x - s / 2).toFixed(2), y: +(e.y - EYE_AT * s).toFixed(2), s: +s.toFixed(2), eyeX: e.x, eyeY: e.y, est: e.est };
  }
  /* the one painter: the portrait (or any 128 canvas of it) laid into a canvas of n through the crop. A checker calls this same
     function to compare pixels, so the tile and its proof can never disagree on the geometry */
  function paintCrop(x, im, c, n) {
    var k = n / c.s; x.drawImage(im, -c.x * k, -c.y * k, N * k, N * k);
  }

  var IMG = {};
  function image(u, cb) { var im = IMG[u]; if (!im) { im = IMG[u] = new Image(); im.decoding = 'async'; im.src = u; }
    if (im.complete) { cb(im.naturalWidth ? im : null); return; }
    im.addEventListener('load', function () { cb(im); }); im.addEventListener('error', function () { cb(null); }); }

  /* his face, bare-headed, his marks for life on it (an eye patch is his face; a helmet is not), breathing on the one clock */
  function face(m) {
    var F = root.BohemiaCrewFaces, look = m && m.look, fresh = !!(F && look && F.has(look));
    var c = document.createElement('canvas'); c.width = c.height = N; c.className = 'head';
    c.dataset.face = fresh ? 'fresh' : 'none'; c.dataset.look = look || ''; c.dataset.helmet = 'off';
    var cr = crop(look); c.dataset.crop = [cr.x, cr.y, cr.s].join(','); c.dataset.eyeAt = String(EYE_AT); if (cr.est) c.dataset.eyeEst = '1';
    var x = c.getContext('2d');
    if (!fresh) { x.fillStyle = '#1a1410'; x.fillRect(0, 0, N, N); x.fillStyle = '#3b3026'; x.beginPath(); x.arc(64, 58, 22, 0, 7); x.fill(); x.fillRect(26, 92, 76, 36);
      /* the faces' list may still be loading: the dim head now, his own face the moment the list knows him */
      if (F && look && F.ready) F.ready(function () { if (F.has(look) && c.dataset.face !== 'fresh') { c.dataset.face = 'fresh'; draw(); } });
      return c; }
    var MK = root.BohemiaManKit;
    if (look === 'main' && MK && !MK.ready() && MK.whenReady) { MK.whenReady(function () { draw(); }); return c; }
    draw(); return c;
    function draw() {
      var u = F.src(look, 'rest', N); if (!u) return;
      image(u, function (im) {
        if (!im) return;
        /* ONE pass: the portrait straight through the crop (a scratch canvas in between shifts every soft edge by up to 32
           levels), his marks and his breath drawn in the portrait's own 128 space under the same crop */
        function paint(dy, life, img, key) {
          var W = root.BohemiaWoundFaces, k = N / cr.s, pic = img || im;
          x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, N, N); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
          x.setTransform(k, 0, 0, k, -cr.x * k, -cr.y * k); if (dy) x.translate(0, dy);
          if (!dy) { x.setTransform(1, 0, 0, 1, 0, 0); paintCrop(x, pic, cr, N); x.setTransform(k, 0, 0, k, -cr.x * k, -cr.y * k); }
          else x.drawImage(pic, 0, 0, N, N);
          if (W && look) { try { if (life && !img && W.lifeOver) W.lifeOver(x, look, life, N); } catch (e) {}
            try { W.over(x, look, key || 'rest', N, function () { paint(dy, life, img, key); }); } catch (e) {} }
          x.setTransform(1, 0, 0, 1, 0, 0);
        }
        c.__tileShow = function (img, key) { paint(0, null, img, key); };   /* talk() shows his mouths through the same crop */
        paint(0, null);
        var W = root.BohemiaWoundFaces; if (W && W.live) W.live(c, look, N, function (dy, life) { if (!c.__talk) paint(dy, life); });
      });
    }
  }

  /* HE SAYS HIS LINE ON HIS TILE: the crew faces' own talk (one syllable a half beat, PORTRAIT's four mouths), drawn through the
     tile's crop and bare-headed (the old talk repainted the whole portrait with his helmet over the tile, uncropped) */
  function talk(c, look, line) {
    var F = root.BohemiaCrewFaces; if (!c || !F || !F.has(look) || !c.__tileShow) return F && F.talk ? F.talk(c, look, line) : false;
    try { if (root.top && line) root.top.postMessage({ type: 'BOHEMIA_VOICE', speaker: 'face:' + look, text: String(line) }, '*'); } catch (e) {}
    if (c.__talk) clearInterval(c.__talk);
    var seq = F.sounds(line), k = 0, frames = {};
    ['rest', 'A', 'E', 'O', 'M'].forEach(function (key) { var u = F.src(look, key, N); if (u) image(u, function (im) { if (im) frames[key] = im; }); });
    function show(key) { var im = frames[key] || frames.rest; c.dataset.mouth = key; if (im) c.__tileShow(im, frames[key] ? key : 'rest'); }
    c.__talk = setInterval(function () {
      if (k >= seq.length || (k > 0 && !c.isConnected)) { clearInterval(c.__talk); c.__talk = null; show('rest'); c.dataset.said = '1'; return; }
      show(seq[k++]);
    }, F.SOUND_MS || 250);
    return true;
  }

  /* the one mark, or none: a wound's days left matter more than a level waiting (he may not stand in the next fight) */
  function markOf(m) {
    if (!m || m.dead) return null;
    if (m.hurt && m.hurt.days > 0) return { kind: 'days', text: (m.hurt.days | 0) + 'd' };
    if ((m.rolls && m.rolls.length) || m.points > 0) return { kind: 'up', text: '+' };
    return null;
  }

  var CSS = ''
    + '.ctile{container-type:inline-size;overflow:hidden}'
    + 'html body .ctile>canvas.head{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:auto!important;aspect-ratio:1/1;transform:none!important;image-rendering:auto;pointer-events:none}'
    + 'html:not(#ct-a):not(#ct-b):not(#ct-c) body .ctile>b{position:absolute!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;height:var(--ct-band,18%)!important;margin:0!important;padding:0 2px!important;display:flex!important;align-items:center;justify-content:center;'
    +   'background:rgba(8,6,4,.62)!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#efe4cc!important;font:400 8px/1 "BohemiaCasing",ui-monospace,monospace!important;font-size:var(--ct-name,clamp(7px,17cqw,12px))!important;'
    +   'letter-spacing:.3px!important;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:clip;pointer-events:none;text-shadow:0 1px 0 #000}'
    + 'html:not(#ct-a):not(#ct-b):not(#ct-c) body .ctile>b[data-long]{font-size:var(--ct-name-long,clamp(6px,14cqw,11px))!important;letter-spacing:0!important;padding:0 1px!important}'
    + 'html body .ctile>i.mk{position:absolute!important;top:2px!important;right:2px!important;left:auto!important;bottom:auto!important;margin:0!important;min-width:12px;height:12px;padding:0 2px!important;border-radius:6px!important;'
    +   'font:700 9px/12px ui-monospace,monospace!important;font-size:clamp(7px,15cqw,11px)!important;line-height:1.3!important;height:auto!important;text-align:center;font-style:normal;pointer-events:none;box-shadow:0 1px 0 #000!important}'
    + 'html body .ctile>i.mk.days{background:#6a1e14!important;color:#fbe9dc!important}'
    + 'html body .ctile>i.mk.up{background:linear-gradient(#f4cf7c,#d9a650)!important;color:#140d05!important}';
  function css(doc) { doc = doc || document; if (doc.getElementById('crewtile-css')) return; var s = doc.createElement('style'); s.id = 'crewtile-css'; s.textContent = CSS; (doc.head || doc.documentElement).appendChild(s); }

  /* __ONE_NAME_ONE_MAN__ (PATROL ONE 12/13/26, ask row 1126, the scorecard's N2). MEASURED on the live build's late save (twelve men,
     nine hired at the Colorful and Blues posts with real taps): three tiles read RAUL (RAUL BLACKWOOD, RAUL CARRASCO and the crew's
     own RAUL), because the tile shows a first name and the posts hire first names that repeat. Battle Brothers never lets two men
     read the same. label(man, crew): his first name, alone when no other man in the same company shares it; when one does, his first
     name and his surname's first letter (RAUL B., RAUL C.); when that letter is shared too, his first initial and his whole surname
     (R. BLACKWOOD). A man with one name keeps it. crew is the company the screen draws (men or their names) */
  function label(m, crew) {
    var n = String((m && m.name) || '').trim(), w = n.split(/\s+/), first = w[0] || '';
    if (!crew || !crew.length || w.length < 2) return first;
    var last = w[w.length - 1], same = 0, sameLetter = 0;
    for (var i = 0; i < crew.length; i++) {
      var on = String((crew[i] && (crew[i].name || (typeof crew[i] === 'string' ? crew[i] : ''))) || '').trim(); if (!on || on === n) continue;
      var ow = on.split(/\s+/); if (ow[0] !== first) continue;
      same++; if (ow.length > 1 && ow[ow.length - 1].charAt(0) === last.charAt(0)) sameLetter++;
    }
    if (!same) return first;
    return sameLetter ? first.charAt(0) + '. ' + last : first + ' ' + last.charAt(0) + '.';
  }

  /* fill a box the screen sized: his face, his first name (label(): never one another man in the company wears), the one mark.
     Nothing here sets the box's size. o.crew: the company the screen draws, so two men never read the same */
  function fill(el, m, o) {
    o = o || {}; css(el.ownerDocument);
    el.classList.add('ctile');
    el.appendChild(face(m));
    var b = el.ownerDocument.createElement('b'); b.textContent = label(m, o.crew); if (b.textContent.length > 7) b.dataset.long = '1'; el.appendChild(b);
    var mk = o.mark === undefined ? markOf(m) : o.mark;
    if (mk) { var i = el.ownerDocument.createElement('i'); i.className = 'mk ' + (mk.kind === 'days' ? 'days' : 'up'); i.textContent = mk.text; i.setAttribute('aria-hidden', 'true'); el.appendChild(i); el.dataset.mark = mk.kind; }
    return el;
  }

  root.BohemiaCrewTile = { N: N, EYE_AT: EYE_AT, WIDE: WIDE, eyes: eyes, crop: crop, paintCrop: paintCrop, face: face, talk: talk, markOf: markOf, label: label, fill: fill, css: css };
})(typeof window !== 'undefined' ? window : this);
