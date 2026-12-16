/* BOHEMIA UI MATERIALS (COMBAT, rule 67a, Paolo 10/4: 'the combat UI is all fucked up and not seamless').
   Battle Brothers' UI is made of the setting's own materials, wood, metal, paper and ink (Dev Blog 75).
   Ours is the same idea in our world: CARDBOARD for the bar, TAPE holding it on, a THERMAL RECEIPT for
   labels and the button you press to end a turn, CRACKED PHONE GLASS for the skill squares. Each is drawn
   once with light and form (a lit top, a shadowed foot, grain, wear) into a picture, and handed to CSS as
   --mat-cardboard, --mat-tape, --mat-receipt, --mat-glass, so the map, the settlement screen and the fight
   can wear the same bar (the first votes: one UI every second). Include it and call BohemiaMaterials.apply().
   The pictures are seeded, so every screen gets the same cardboard. */
(function () {
  'use strict';
  let seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  /* __A_PICTURE_IS_MADE_ONCE_A_SESSION__ (PLUMBER 8, 11/10/26; rule 441(c), rule 400(a): 'no step that freezes over half a second').
     MEASURED on the demo, his phone upright, the CPU slowed 4x, the canvas on a GPU process (tools/bohemia_freeze_census.js): every
     fight is a new page, and its first line here painted these eight seeded pictures again and turned each into a PNG (toDataURL):
     4.5 s of the fight's start (3.2 s in PNG encodes), with a whole stall of 4.75 s; the spoils, the settlement, the stash and the
     crew screens paid it again as each one opened. Where a GPU draws a canvas, toDataURL is a read-back (the page waits for the GPU
     to finish everything it was given) and then an encode on the page's thread. TWO FIXES, the same pixels:
     (1) a picture made to be ENCODED is made on the CPU (willReadFrequently: Chrome keeps it off the GPU, so the PNG never waits);
     (2) the seeded pictures are made ONCE A SESSION and kept on the top page (one origin, one tab): every page after the first takes
     the same PNG strings, and the seed is put back where making them would have left it, so every later picture is the same.
     window.__BM_KEEP_OFF = true (before the page) is the old way. */
  function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; if (!window.__BM_KEEP_OFF) { try { c.getContext('2d', { willReadFrequently: true }); } catch (e) {} } return c; }
  const KEPT = (function () { try { const t = window.top; if (t && t !== window && t.document) return t.__BM_KEPT || (t.__BM_KEPT = new t.Object()); } catch (e) {} return window.__BM_KEPT || (window.__BM_KEPT = {}); })();
  /* PLUMBER 15 12/4 (VAMILY rule 507, PLUMBER 11's rule; rule 512(c)): what is kept on the top page is made of the TOP page's own objects.
     The value make() returns ({ vars: {...}, seed }) is an object of the page that made it, so the first page to make it (often the
     first fight's) stayed alive the whole session in __BM_KEPT (MEASURED: a heap snapshot after four fights, __BM_KEPT -> apply -> its
     map -> that page's context). The kept values are words and numbers: a copy is read back through the top's own JSON.
     window.__BM_KEEP_FOREIGN: the old way */
  const KEPT_JSON = (function () { try { const t = window.top; if (t && t !== window && t.document && t.JSON) return t.JSON; } catch (e) {} return JSON; })();
  function kept(key, make) {
    if (window.__BM_KEEP_OFF) return make();
    const k = key + '|' + KEPT_VER(); if (Object.prototype.hasOwnProperty.call(KEPT, k)) { KEPT.hits = (KEPT.hits | 0) + 1; return KEPT[k]; }
    const v = make(); KEPT[k] = v && typeof v === 'object' && !window.__BM_KEEP_FOREIGN ? KEPT_JSON.parse(JSON.stringify(v)) : v; KEPT.made = (KEPT.made | 0) + 1; return v;
  }
  /* the version of what makes them: two pages of a session on two copies of this file never share a picture */
  let KV = null;
  function KEPT_VER() { if (KV === null) { let h = 0; const src = String(grain) + String(cardboard) + String(tape) + String(receipt) + String(glass) + String(cardedge) + String(mark);
    for (let i = 0; i < src.length; i++) h = (h * 31 + src.charCodeAt(i)) | 0; KV = (h >>> 0).toString(36); } return KV; }
  function grain(g, w, h, n, a, light) {
    for (let i = 0; i < n; i++) {
      const v = light ? 255 : 0;
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (a * rnd()).toFixed(3) + ')';
      g.fillRect(Math.floor(rnd() * w), Math.floor(rnd() * h), 1 + Math.floor(rnd() * 2), 1);
    }
  }
  /* corrugated cardboard: flutes under the liner, a lit top edge, a darker foot, scuffs, an old marker line */
  function cardboard() {
    const w = 256, h = 256, c = canvas(w, h), g = c.getContext('2d');
    const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, '#4a3826'); lg.addColorStop(1, '#2c2117');
    g.fillStyle = lg; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 6) { g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(x, 0, 2, h); g.fillStyle = 'rgba(255,220,170,.035)'; g.fillRect(x + 3, 0, 1, h); }
    grain(g, w, h, 2600, .16, false); grain(g, w, h, 1400, .06, true);
    for (let i = 0; i < 5; i++) { g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1 + rnd() * 2; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + 20 + rnd() * 50, y + rnd() * 8 - 4); g.stroke(); }
    return c;
  }
  /* yellowed packing tape, half see-through, a crease, a torn end */
  function tape() {
    const w = 96, h = 26, c = canvas(w, h), g = c.getContext('2d');
    g.fillStyle = 'rgba(214,190,128,.55)'; g.beginPath(); g.moveTo(3, 0);
    for (let x = 0; x <= w; x += 6) g.lineTo(x, rnd() * 2); g.lineTo(w, h); for (let x = w; x >= 0; x -= 6) g.lineTo(x, h - rnd() * 2); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,245,210,.28)'; g.fillRect(0, 3, w, 4);
    g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(0, h - 6, w, 3);
    grain(g, w, h, 300, .12, true);
    return c;
  }
  /* thermal receipt paper: warm white, a thermal fade toward the foot, the curl lit from the top left,
     and a TORN bottom edge (transparent teeth). UI 10/4: the old faded print rows sat behind every word
     printed on it and read as strike-throughs on the numbers drawer, so the paper is blank now; the
     printing is the type itself. */
  function receipt() {
    const w = 200, h = 120, c = canvas(w, h), g = c.getContext('2d');
    const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, '#ece6d4'); lg.addColorStop(.7, '#ddd4bd'); lg.addColorStop(1, '#c2b79c');
    g.fillStyle = lg; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h - 4);
    for (let x = w; x >= 0; x -= 4) g.lineTo(x, h - (((x / 4) % 2) ? 0 : 4) - rnd() * 1.2);
    g.closePath(); g.fill();
    const cl = g.createLinearGradient(0, 0, w, h); cl.addColorStop(0, 'rgba(255,255,255,.20)'); cl.addColorStop(.5, 'rgba(255,255,255,0)'); cl.addColorStop(1, 'rgba(70,52,30,.16)');
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = cl; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 0, w, 1);
    grain(g, w, h, 700, .07, false);
    g.globalCompositeOperation = 'source-over';
    return c;
  }
  /* the cut edge of corrugated board along the top of the bar: the liner torn back, the flutes showing
     as lit arches over dark hollows, every 6 px like the flutes in cardboard() (UI 10/4). TEN PIXELS, inside
     the bar's own top padding: the fight fits its board to the bar's height, and a taller bar made the
     board overflow the glass (THE REBUILT FIGHT PLAYS, scrub, 408 wide in 390) */
  function cardedge() {
    const w = 252, h = 10, c = canvas(w, h), g = c.getContext('2d');
    g.fillStyle = '#5a4630'; g.fillRect(0, 0, w, 2);
    for (let x = 0; x < w; x += 6) { g.fillStyle = 'rgba(255,230,190,.22)'; g.fillRect(x + rnd() * 2, 0, 2, 1); }
    g.fillStyle = '#20180f'; g.fillRect(0, 2, w, 6);
    for (let x = 0; x < w; x += 6) {
      g.fillStyle = '#6b5539'; g.fillRect(x, 2, 1, 6); g.fillRect(x + 5, 2, 1, 6);
      g.fillRect(x + 1, 2, 1, 2); g.fillRect(x + 4, 2, 1, 2);
      g.fillStyle = '#8a7150'; g.fillRect(x + 2, 2, 2, 1);
    }
    g.fillStyle = '#3a2c1e'; g.fillRect(0, 8, w, 2);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 9, w, 1);
    return c;
  }
  /* three printed marks for the receipt tags, 12x12 on a pixel grid, in the thermal ink:
     END TURN an hourglass, WAIT a clock face, AUTO a loop of two arrows (UI 10/4) */
  const MARKS = {
    end:  ['111111111111', '010000000010', '001000000100', '000111111000', '000011110000', '000001100000',
           '000001100000', '000010010000', '000100001000', '001011110100', '010111111010', '111111111111'],
    wait: ['000111111000', '001000000100', '010000100010', '100000100001', '100000100001', '100000100001',
           '100000111001', '100000000001', '100000000001', '010000000010', '001000000100', '000111111000'],
    auto: ['000011111000', '000100000110', '001000000111', '010000001111', '010000000000', '100000000000',
           '000000000001', '000000000010', '111100000010', '111000000100', '011000001000', '000111110000'],
    /* (the reshuffle's ring arrow, 10/9, is deleted: Paolo 10/10 'hell no'; the strip says AGAIN) */
    /* A TALENT STAR (UI [the roster and the posts look], 10/10): Battle Brothers' stars beside a stat, drawn, because
       the game's faces have no star and the glyph fell through to a system font */
    star: ['000001100000', '000001100000', '000011110000', '000011110000', '111111111111', '011111111110',
           '001111111100', '000111111000', '001111111100', '001110011100', '011100001110', '011000000110'],
    skull: ['000000000000', '000111111000', '001111111100', '011111111110', '011001100110', '011001100110',
            '011111111110', '001110011100', '000111111000', '000101101000', '000111111000', '000000000000']
  };
  /* ==== __THE_STARS_SIT_WITH_THE_WORDS__ (RUN TWO's block in UI's file, NOTE on UI's board; rule 146(e), Paolo 10/24: 'even
     on the hire screen the stars are a little too big and not nicely put with the UI's letters, so make the stars smaller';
     'jobs should just have stars as well'). MEASURED at his phone's size: the star was 10 points against capitals 7 to 8 tall
     (Casing at 10 and 11), centred or dropped a point below the line, touching the number. NOW ONE STAR, SEVEN CELLS ON
     SEVEN, drawn one cell to one point (so it is crisp at one, two and three device pixels a point), standing on the
     words' baseline at their capital height, a point apart. The same star a job's difficulty uses: BohemiaMaterials.stars(n)
     hands a row of n, ink or gold (rule 146(e): one mark, stars, everywhere). ==== */
  var STAR_CAP = ['0001000', '0001000', '1111111', '0111110', '0011100', '0110110', '1100011'];
  function starCap(ink) {
    const c = canvas(21, 21), g = c.getContext('2d'); g.fillStyle = ink;
    STAR_CAP.forEach(function (r, y) { for (let x = 0; x < 7; x++) if (r[x] === '1') g.fillRect(x * 3, y * 3, 3, 3); });
    return c;
  }
  function stars(n, o) {
    o = o || {}; starVars();
    const w = document.createElement('span'); w.className = 'bmstars'; w.dataset.stars = n | 0; w.setAttribute('aria-label', (n | 0) + ' star' + ((n | 0) === 1 ? '' : 's'));
    w.style.cssText = 'display:inline;white-space:nowrap;letter-spacing:0';
    for (let i = 0; i < (n | 0); i++) { const s = document.createElement('i'); s.className = 'bmstar'; s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'display:inline-block;width:7px;height:7px;margin-left:' + (i ? 1 : (o.gap == null ? 2 : o.gap)) + 'px;background:var(' + (o.red ? '--bm-mark-star-red' : o.ink ? '--bm-mark-star-ink' : '--bm-mark-star') + ') 0 0/7px 7px no-repeat;image-rendering:pixelated;vertical-align:baseline';
      w.appendChild(s); }
    return w;
  }
  /* ==== end __THE_STARS_SIT_WITH_THE_WORDS__ ==== */
  function mark(k, ink) {
    const rows = MARKS[k], c = canvas(36, 36), g = c.getContext('2d');
    g.fillStyle = ink || '#2a221a';
    rows.forEach(function (r, y) { for (let x = 0; x < 12; x++) if (r[x] === '1') g.fillRect(x * 3, y * 3, 3, 3); });
    return c;
  }
  /* THE STUDIO PASS ON THE BAR (UI [the demo's screens] round one, rule 54b; 71's tells: default fonts,
     centred labels, drop shadows, text where a picture belongs). Applied with the materials, so every
     screen that wears the bar gets it. The game's own faces: CASING (the stamped 5x8 cut) for labels on
     things, ROM (the character-cell cut) for what a thermal printer prints. Tags read from the left with a
     printed mark; paper casts a hard one-pixel contact edge, not a soft glow; a hint wraps, never cuts. */
  const FACES = "@font-face{font-family:'BohemiaCasing';src:url(fonts/BohemiaCasing-Regular.woff2) format('woff2');font-display:block}"
    + "@font-face{font-family:'BohemiaROM';src:url(fonts/BohemiaROM-Regular.woff2) format('woff2');font-display:block}"
    + "@font-face{font-family:'BohemiaBody';src:url(fonts/BohemiaBody-Regular.woff2) format('woff2');font-display:block}";
  const SKIN = FACES
    + ":root{--face-casing:'BohemiaCasing',ui-sans-serif,sans-serif;--face-rom:'BohemiaROM',ui-monospace,monospace}"
    + "html[data-materials] body{font-family:var(--face-rom)}"
    + "html[data-materials] #bot{background:var(--mat-cardedge) top left/252px 10px repeat-x,var(--mat-cardboard,#3a2c1e) 0 0/256px 256px}"
    + "html[data-materials] #round,html[data-materials] #bauto,html[data-materials] #bend,html[data-materials] #bwait{font-family:var(--face-casing);font-weight:400;letter-spacing:.5px;"
    +   "box-shadow:none;filter:drop-shadow(0 1px 0 rgba(0,0,0,.8))}"
    + "html[data-materials] #bauto,html[data-materials] #bend,html[data-materials] #bwait{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;"
    +   "text-align:left;padding:6px 7px 7px;line-height:1;background-size:100% 100%}"
    + "html[data-materials] #bauto::before,html[data-materials] #bend::before,html[data-materials] #bwait::before{content:'';display:block;width:12px;height:12px;background:center/12px 12px no-repeat}"
    + "html[data-materials] #bend::before{background-image:var(--mark-end)} html[data-materials] #bwait::before{background-image:var(--mark-wait)}"
    + "html[data-materials] #bauto::before{background-image:var(--mark-auto)}"
    + "html[data-materials] #bend{font-size:12px;width:76px;white-space:normal;word-spacing:100vw} html[data-materials] #bwait{font-size:11px} html[data-materials] #bauto{font-size:10px}"
    + "html[data-materials] #round{font-size:11px;padding:4px 6px 5px;background-size:100% 100%}"
    + "html[data-materials] #cnm{font-family:var(--face-casing);font-weight:400;font-size:10px;letter-spacing:.4px;text-shadow:0 1px 0 #000;align-self:flex-start;margin-left:4px}"
    + "html[data-materials] #say{font-family:var(--face-rom);font-size:11px;line-height:1.35;white-space:normal;overflow:visible;text-overflow:clip;text-align:left;"
    +   "left:0;right:0;margin:0 auto;width:max-content;max-width:92vw;transform:rotate(-.6deg);"
    +   "padding:5px 10px 8px;background-size:100% 100%;box-shadow:none;filter:drop-shadow(0 1px 0 rgba(0,0,0,.8))}"
    + "html[data-materials] #drawer{font-family:var(--face-rom);font-size:11px;background-size:100% 100%;padding-bottom:18px}"
    + "html[data-materials] #drawer .r{border-bottom:1px dotted rgba(42,34,26,.35)}"
    /* the drawer's title was gold on white paper, hard to read on the phone shot; a thermal
       printer has one ink, so the title is the ink, set in the casing face as a stamped header */
    + "html[data-materials] #drawer>div:first-child{color:#5c2410!important;font-family:var(--face-casing);font-weight:400!important;letter-spacing:.6px}"
    + "html[data-materials] #over .box{font-family:var(--face-rom);background-size:100% 100%;padding-bottom:20px}"
    + "html[data-materials] #over h2{font-family:var(--face-casing);font-weight:400;text-align:left;letter-spacing:1px}";
  function skin() {
    if (document.getElementById('bm-skin')) return;
    const st = document.createElement('style'); st.id = 'bm-skin'; st.textContent = SKIN;
    (document.head || document.documentElement).appendChild(st);
  }
  /* a cracked phone's glass: near-black, a glare from the top left, one crack that forks */
  function glass() {
    const w = 132, h = 132, c = canvas(w, h), g = c.getContext('2d');
    const lg = g.createLinearGradient(0, 0, w, h); lg.addColorStop(0, '#2a2622'); lg.addColorStop(1, '#0e0c0a');
    g.fillStyle = lg; g.fillRect(0, 0, w, h);
    const gl = g.createLinearGradient(0, 0, w * .6, h * .6); gl.addColorStop(0, 'rgba(255,255,255,.10)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gl; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * .7, 0); g.lineTo(0, h * .7); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(220,230,240,.22)'; g.lineWidth = 1;
    let x = w * .78, y = h * .08; g.beginPath(); g.moveTo(x, y);
    for (let i = 0; i < 7; i++) { x -= 6 + rnd() * 10; y += 10 + rnd() * 12; g.lineTo(x, y); if (i === 3) { g.moveTo(x, y); g.lineTo(x + 18, y + 14); g.moveTo(x, y); } }
    g.stroke();
    grain(g, w, h, 500, .06, true);
    return c;
  }
  function apply(root) {
    root = root || document.documentElement;
    if (root.dataset.materials) return;
    seed = 7;
    /* __A_PICTURE_IS_MADE_ONCE_A_SESSION__: the eight, made once (from seed 7, in this order) and the seed where they left it */
    const got = kept('apply', function () { const o = {}, put = function (k, c) { o[k] = 'url(' + c.toDataURL('image/png') + ')'; };
      put('--mat-cardboard', cardboard()); put('--mat-tape', tape()); put('--mat-receipt', receipt()); put('--mat-glass', glass());
      put('--mat-cardedge', cardedge()); put('--mark-end', mark('end')); put('--mark-wait', mark('wait')); put('--mark-auto', mark('auto'));
      return { vars: o, seed: seed }; });
    Object.keys(got.vars).forEach(function (k) { root.style.setProperty(k, got.vars[k]); }); seed = got.seed;
    skin();
    root.dataset.materials = '1';
  }

  /* ======================================================================================================
     THE START SCREEN'S LOOK and THE FRONT DOOR'S DRESS  (UI [the start screen's look], 10/5/26; rules 66, 67, 71)
     RUN builds the start screen's LOGIC (claimed e31bb315) and the front door's picks (BOH_START, #newco); this
     lane DRESSES them, here, so their files stay theirs (ONE SYSTEM ONE SESSION).
       startScreen(host, opts)  the whole look of NEW GAME / CONTINUE / SETTINGS, built into host, wired to RUN's
                                callbacks: opts = { onNew, onContinue, onSettings, saved:{day,min}|null, sub }.
                                Returns { root, paint(saved), arm(line), disarm(), destroy() }. It decides nothing:
                                what each tap does is RUN's.
                                THE THREE THINGS ARE THREE THINGS (the row): NEW GAME a card of cardboard taped to
                                the glass, CONTINUE a receipt (the run's day printed on it), SETTINGS a pane of
                                cracked phone glass. Each read from the left under its printed mark, 64 points.
                                Under it the valley at night under the dead grid, one block still powered.
       dressFrontDoor()         the picks while the valley loads, in RUN's terminal green (his pick, 'loads B',
                                kept): the fights and the shelves as taped cards, the origins as a sheet posted on
                                the terminal with the picked one ringed in marker, the crew's name as a form a
                                stranger fills. Applied by itself on any page that has #newco.
     ====================================================================================================== */
  var START_MARKS = {
    new: ['000111111000', '001000000100', '010000000010', '010001100010', '010001100010', '010111111010',
          '010111111010', '010001100010', '010001100010', '010000000010', '011111111110', '000000000000'],
    cont: ['000000000000', '011000000000', '011110000000', '011111100000', '011111111000', '011111111110',
           '011111111110', '011111111000', '011111100000', '011110000000', '011000000000', '000000000000'],
    set: ['000001100000', '001001100100', '000111111000', '010110011010', '001100001100', '111100001111',
          '111100001111', '001100001100', '010110011010', '000111111000', '001001100100', '000001100000']
  };
  function markURL(k, col) {
    var c = canvas(36, 36); var g = c.getContext('2d'); g.fillStyle = col;   /* made to be encoded: on the CPU (PLUMBER 8) */
    START_MARKS[k].forEach(function (r, y) { for (var x = 0; x < 12; x++) if (r[x] === '1') g.fillRect(x * 3, y * 3, 3, 3); });
    return c.toDataURL('image/png');
  }

  function ground(w, h) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d');
    var seed = 11; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0c1320'); sky.addColorStop(.52, '#1a2233'); sky.addColorStop(.62, '#2a2a33'); sky.addColorStop(1, '#0b0a09');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    var hz = Math.round(h * .58);
    /* the ridge, two depths, the far one lit by what is left of the sky */
    g.fillStyle = '#1e2230'; g.beginPath(); g.moveTo(0, hz);
    for (var x = 0; x <= w; x += 6) g.lineTo(x, hz - 18 - Math.sin(x / 47) * 10 - Math.sin(x / 13) * 3 - rnd() * 2);
    g.lineTo(w, hz + 2); g.lineTo(0, hz + 2); g.fill();
    g.fillStyle = '#121218'; g.beginPath(); g.moveTo(0, hz + 4);
    for (x = 0; x <= w; x += 4) g.lineTo(x, hz - 4 - Math.sin(x / 31 + 2) * 6 - rnd() * 2);
    g.lineTo(w, h); g.lineTo(0, h); g.fill();
    /* the valley floor: the dead grid, streets as faint lines, every block dark but one */
    for (var y = hz + 8; y < h; y += 7 + Math.round((y - hz) / 18)) { g.fillStyle = 'rgba(120,130,150,' + (0.05 + (y - hz) / h * .05).toFixed(3) + ')'; g.fillRect(0, y, w, 1); }
    for (var i = 0; i < 70; i++) { var px = rnd() * w, py = hz + 10 + rnd() * (h - hz - 10); g.fillStyle = 'rgba(150,160,180,.10)'; g.fillRect(Math.round(px), Math.round(py), 2, 1); }
    /* the one block with power: sodium lamps and their pools */
    var bx = w * .66, by = hz + 6;   /* just under the ridge: above the menu, never behind it */
    for (i = 0; i < 9; i++) {
      var lx = bx + (i % 3) * 14 + rnd() * 4, ly = by + Math.floor(i / 3) * 10 + rnd() * 3;
      var pool = g.createRadialGradient(lx, ly, 0, lx, ly, 22); pool.addColorStop(0, 'rgba(255,170,70,.30)'); pool.addColorStop(1, 'rgba(255,170,70,0)');
      g.fillStyle = pool; g.fillRect(lx - 22, ly - 22, 44, 44);
      g.fillStyle = '#ffd08a'; g.fillRect(Math.round(lx), Math.round(ly), 2, 2);
    }
    /* the pylons and their lines, black against the sky: the grid that died */
    g.strokeStyle = '#06070a'; g.fillStyle = '#06070a'; g.lineWidth = 1.5;
    var pyl = [[w * .1, hz - 6, 64], [w * .46, hz - 12, 44], [w * .86, hz - 9, 30]];
    pyl.forEach(function (p) { var X = p[0], Y = p[1], H = p[2];
      g.beginPath(); g.moveTo(X - H * .16, Y); g.lineTo(X, Y - H); g.lineTo(X + H * .16, Y); g.stroke();
      g.fillRect(X - H * .28, Y - H * .82, H * .56, 2); g.fillRect(X - H * .2, Y - H * .62, H * .4, 2); });
    g.lineWidth = 1; g.beginPath();
    for (var j = 0; j < 2; j++) { var a = pyl[j], b = pyl[j + 1];
      [-.28, .28].forEach(function (o) { var ax = a[0] + a[2] * o, ay = a[1] - a[2] * .82, bxx = b[0] + b[2] * o, byy = b[1] - b[2] * .82;
        g.moveTo(ax, ay); g.quadraticCurveTo((ax + bxx) / 2, Math.max(ay, byy) + 14, bxx, byy); }); }
    g.stroke();
    /* baked grain (R10: grime is baked, never a filter) */
    for (i = 0; i < w * h / 30; i++) { g.fillStyle = 'rgba(255,255,255,' + (rnd() * .035).toFixed(3) + ')'; g.fillRect((rnd() * w) | 0, (rnd() * h) | 0, 1, 1); }
    return c;
  }


  var LOOK_CSS = ''
    + '.bm-start{position:fixed;inset:0;z-index:250;background:#0b0a09;color:#e7dcc6;overflow:hidden;font-family:"BohemiaROM",ui-monospace,monospace;'
    +   '-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'
    + '.bm-start>canvas.gr{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}'
    + '.bm-start .t{position:absolute;left:20px;right:20px;top:max(56px,calc(env(safe-area-inset-top,0px) + 40px));display:flex;flex-direction:column;align-items:flex-start;gap:10px}'
    + '.bm-start .t canvas{width:min(100%,360px);height:auto;image-rendering:pixelated}'
    + '.bm-start .t .word{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:54px;letter-spacing:6px;color:#e2bd6a;line-height:1;'
    +   'text-shadow:0 2px 0 #3a2410,0 0 0 #000}'
    + '.bm-start .sub{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:11px;letter-spacing:2px;color:#d8ccb4;background:#14110d;padding:5px 8px 6px;border-left:2px solid #c8a35a}'
    + '.bm-start .m{position:absolute;left:16px;right:16px;bottom:max(64px,calc(env(safe-area-inset-bottom,0px) + 52px));display:flex;flex-direction:column;gap:14px}'
    + '.bm-start .b{position:relative;display:flex;align-items:center;gap:14px;min-height:64px;padding:10px 16px 10px 14px;text-align:left;border:0;cursor:pointer;'
    +   'outline:0;-webkit-appearance:none;appearance:none;font:inherit;filter:drop-shadow(0 1px 0 rgba(0,0,0,.9))}'
    + '.bm-start .b::before{content:"";flex:0 0 18px;height:18px;background:var(--bm-mark) center/18px 18px no-repeat}'
    + '.bm-start .b .tx{display:flex;flex-direction:column;gap:5px;min-width:0}'
    + '.bm-start .b b{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;font-size:19px;letter-spacing:1.6px;line-height:1}'
    + '.bm-start .b i{font-style:normal;font-size:11px;letter-spacing:.6px;line-height:1.2}'
    /* NEW GAME: a card of cardboard, two strips of tape holding it to the glass */
    + '.bm-start .b.card{color:#f6ead2;background:linear-gradient(rgba(12,8,4,.30),rgba(12,8,4,.30)),#3a2c1e var(--bm-cardboard) 0 0/256px 100%;transform:rotate(-.6deg)}'
    + '.bm-start .b.card i{color:#eadcc0}'
    + '.bm-start .b.card::after{content:"";position:absolute;top:-7px;left:26px;width:64px;height:16px;background:var(--bm-tape) center/100% 100%;transform:rotate(-5deg)}'
    + '.bm-start .b.card .tp2{position:absolute;top:-6px;right:30px;width:54px;height:15px;background:var(--bm-tape) center/100% 100%;transform:rotate(4deg)}'
    /* CONTINUE: a receipt, the day printed on it, the torn foot */
    + '.bm-start .b.rec{color:#231b13;background:#e2dac6 var(--bm-receipt) center/100% 100%;transform:rotate(.5deg)}'
    + '.bm-start .b.rec i{color:#1f1710}'
    + '.bm-start .b.rec:disabled{cursor:default}.bm-start .b.rec:disabled b{color:#6b5f4f}.bm-start .b.rec:disabled::before{opacity:.45}'
    /* SETTINGS: a pane of cracked phone glass */
    + '.bm-start .b.pane{color:#f1e7d2;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.22),inset 0 -2px 0 rgba(0,0,0,.65)}'
    + '.bm-start .b.pane i{color:#e2d8c2}'
    + '.bm-start .b.armed{color:#fff2e6;background:#5a1c10;transform:rotate(-.6deg)}.bm-start .b.armed i{color:#ffd9c8}'
    + '.bm-start .b i:empty{display:none}.bm-start .stamp{display:none!important}.bm-start .stamp{position:absolute;left:16px;right:16px;bottom:max(18px,calc(env(safe-area-inset-bottom,0px) + 10px));font-size:10px;letter-spacing:1.4px;color:#a89c86}'
    /* landscape, tablet, monitor (rule 62): the title left, the three things right, both centred on the height */
    + '@media (min-aspect-ratio: 4/3){.bm-start .t{right:52%;top:50%;transform:translateY(-50%)}'
    +   '.bm-start .m{left:auto;right:max(24px,6vw);width:min(380px,40vw);bottom:auto;top:50%;transform:translateY(-50%)}}';
  var FRONT_CSS = ''
    + 'html body #newco h4{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:11px;letter-spacing:2px;color:#9fc38f}'
    /* the fights and the shelves: taped cards; the picked one carries the tape and the amber edge */
    + 'html body #newco .row button{position:relative;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:12px;letter-spacing:1px;text-align:left;padding:8px 9px;'
    +   'color:#f2e6cc;border:0;border-radius:0;background:linear-gradient(rgba(12,8,4,.38),rgba(12,8,4,.38)),#3a2c1e var(--bm-cardboard) 0 0/256px 100%;filter:drop-shadow(0 1px 0 #000)}'
    + 'html body #newco .row button small{font-family:"BohemiaROM",ui-monospace,monospace;font-size:10px;opacity:1;color:#e6d6b6;margin-top:3px}'
    + 'html body #newco .row button.on{color:#120c06;background:linear-gradient(#f4cf7c,#d9a650);box-shadow:inset 0 1px 0 rgba(255,240,200,.6)}'
    + 'html body #newco .row button.on small{color:#2a1c0e}'
    + 'html body #newco .row button.on::after{content:"";position:absolute;top:-6px;left:50%;width:44px;height:13px;margin-left:-22px;background:var(--bm-tape) center/100% 100%;transform:rotate(-3deg)}'
    /* the origins: one sheet posted on the terminal, each origin a printed entry, the picked one ringed */
    + 'html body #newco .strip{gap:0;padding:10px 6px 8px;background:#e2dac6 var(--bm-receipt) center/100% 100%;filter:drop-shadow(0 1px 0 #000)}'
    + 'html body #newco .org{flex:0 0 172px;border:0;border-right:1px dashed rgba(42,34,26,.35);border-radius:0;background:transparent;padding:6px 10px;margin:0}'
    + 'html body #newco .org.on{background:transparent;border-color:rgba(42,34,26,.35);box-shadow:inset 0 0 0 2px #a8301c;border-radius:12px 5px 14px 6px}'
    + 'html body #newco .org b{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;font-size:13px;letter-spacing:.6px;color:#1f1710}'
    + 'html body #newco .org i{font-family:"BohemiaROM",ui-monospace,monospace;color:#1f1710;font-size:10px}'
    + 'html body #newco .org em{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:10px;letter-spacing:1px;color:#2c4a22;border:1.5px solid #2c4a22;background:transparent;transform:rotate(-2deg)}'
    + 'html body #newco .org em.d2{color:#6a4f10;border-color:#6a4f10}html body #newco .org em.d3{color:#8a3a12;border-color:#8a3a12}html body #newco .org em.d4{color:#9a1a12;border-color:#9a1a12}'
    /* the name: a form a stranger fills, the field a line on paper, ANOTHER a receipt tag */
    + 'html body #newco .name{gap:8px;padding:8px 8px 8px 10px;background:#e2dac6 var(--bm-receipt) center/100% 100%;filter:drop-shadow(0 1px 0 #000)}'
    + 'html body #newco .name span{border:0;border-bottom:2px solid #2a221a;background:transparent;color:#1f1710;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:1.4px;font-size:14px;padding:0 4px}'
    + 'html body #newco .name button{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:12px;letter-spacing:1px;text-align:left;padding:0 10px;color:#f2e6cc;border:0;border-radius:0;'
    +   'background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.2)}';
  var ROOTSET = false;
  function rootVars() {
    if (ROOTSET) return; ROOTSET = true;
    var R = document.documentElement.style, u = function (c) { return 'url(' + c.toDataURL('image/png') + ')'; };
    seed = 7;
    var got = kept('rootVars', function () { return { a: u(cardboard()), b: u(tape()), c: u(receipt()), d: u(glass()), seed: seed }; });   /* __A_PICTURE_IS_MADE_ONCE_A_SESSION__ */
    R.setProperty('--bm-cardboard', got.a); R.setProperty('--bm-tape', got.b);
    R.setProperty('--bm-receipt', got.c); R.setProperty('--bm-glass', got.d); seed = got.seed;
  }
  function style(id, css) { if (document.getElementById(id)) return; var st = document.createElement('style'); st.id = id; st.textContent = css; (document.head || document.documentElement).appendChild(st); }
  function dressFrontDoor() {
    if (!document.getElementById('newco')) return false;
    rootVars(); style('bm-frontdoor', FRONT_CSS); return true;
  }
  function clockOf(m) { m = Math.max(0, m | 0); var h = Math.floor(m / 60) % 24, r = m % 60; return (h < 10 ? '0' : '') + h + ':' + (r < 10 ? '0' : '') + r; }
  function startScreen(host, opts) {
    opts = opts || {}; host = host || document.body;
    rootVars(); style('bm-start-css', LOOK_CSS);
    /* THE FRONT SCREEN, JUST THE FONT (below): when the door asks for it, the title wears the bare look, his letters
       with the card taken out over the valley drawn at the letters' own pixel size */
    var bare = jtfOn(); if (bare) { jtfVars(); style('bm-jtf-css', JTF_CSS); }
    var root = document.createElement('div'); root.className = 'bm-start' + (bare ? ' jtf' : ''); root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'start');
    var W = Math.max(320, Math.min(1400, Math.round(innerWidth))), H = Math.max(320, Math.min(1400, Math.round(innerHeight)));
    var gr = bare ? groundBare(W, H) : ground(Math.round(W / 2), Math.round(H / 2)); gr.className = 'gr'; root.appendChild(gr);
    var t = document.createElement('div'); t.className = 't';
    /* his approved wordmark when the page has it (#logobig), else the name in the casing face */
    var src = bare ? null : document.getElementById('logobig'), mark = null;
    if (bare) t.appendChild(markCanvas(function () { return innerWidth > innerHeight ? innerWidth * 0.48 - 40 : innerWidth - 40; }));
    else if (src) { mark = document.createElement('canvas'); mark.width = src.width; mark.height = src.height; t.appendChild(mark); }
    else { var wd = document.createElement('div'); wd.className = 'word'; wd.textContent = 'BOHEMIA'; t.appendChild(wd); }
    var sub = document.createElement('div'); sub.className = 'sub'; sub.textContent = opts.sub || 'POST-ECONOMIC APOCALYPSE';   /* rule 348 (b): his four things, nothing else */ t.appendChild(sub);
    root.appendChild(t);
    var m = document.createElement('div'); m.className = 'm';
    /* THE START SCREEN: TWO WAYS, AND NOTHING ELSE ON IT (rule 348 (b), Paolo 11/3: 'the word Bohemia, underneath that just only
       post economic apocalypse, new game and continue... I don't even want settings. You gotta start playing the game to get into
       the settings'): two choices, no line under either (the <i> stays empty, for NEW GAME's TAP AGAIN when a game is kept); the
       settings live on the phone once he is playing; no version text on the glass (the stamp stays in the page, unseen) */
    m.innerHTML = '<button class="b card" data-k="new"><span class="tp2"></span><span class="tx"><b>NEW GAME</b><i></i></span></button>'
      + '<button class="b rec" data-k="continue"><span class="tx"><b>CONTINUE</b><i></i></span></button>';
    root.appendChild(m);
    var stamp = document.createElement('div'); stamp.className = 'stamp'; var bs = document.getElementById('buildstamp'); stamp.textContent = bs ? bs.textContent.trim() : ''; root.appendChild(stamp);
    var q = function (k) { return m.querySelector('[data-k="' + k + '"]'); };
    var MK = { 'new': ['new', '#f0c46a'], 'continue': ['cont', '#5a3a14'] };
    ['new', 'continue'].forEach(function (k) { q(k).style.setProperty('--bm-mark', 'url(' + markURL(MK[k][0], MK[k][1]) + ')');
      if (bare) { q(k).style.setProperty('--jtf-bone', 'url(' + markURL(MK[k][0], '#b3a993') + ')'); q(k).style.setProperty('--jtf-ink', 'url(' + markURL(MK[k][0], '#0e0a05') + ')'); } });
    var call = function (fn) { return function (e) { e.stopPropagation(); if (typeof fn === 'function') fn(e); }; };
    q('new').addEventListener('click', call(opts.onNew)); q('continue').addEventListener('click', call(opts.onContinue));
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click'].forEach(function (ev) { root.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    host.appendChild(root);
    var copyT = 0, copy = function () { if (!mark || !src) return; try { mark.getContext('2d').drawImage(src, 0, 0); } catch (e) {} if (++copyT < 20) setTimeout(copy, 500); };
    copy();
    var api = {
      root: root,
      paint: function (saved) {
        var c = q('continue'); c.disabled = !saved; root.classList.toggle('saved', !!saved);   /* the bare look lights the one next thing */
        c.querySelector('i').textContent = '';   /* rule 348 (b): CONTINUE says CONTINUE and nothing else (it was the day and the hour, or NO GAME SAVED) */
      },
      arm: function (line) { var n = q('new'); n.classList.add('armed'); n.querySelector('b').textContent = 'TAP AGAIN'; n.querySelector('i').textContent = line || 'YOUR GAME IS KEPT ASIDE'; },
      disarm: function () { var n = q('new'); n.classList.remove('armed'); n.querySelector('b').textContent = 'NEW GAME'; n.querySelector('i').textContent = ''; },
      destroy: function () { if (root.parentNode) root.parentNode.removeChild(root); }
    };
    api.paint(opts.saved || null);
    BM_TITLE = api;   /* __BATTLE_BROTHERS_KEYS__: Enter presses the lit choice */
    return api;
  }
  /* ======================================================================================================
     THE SETTLEMENT'S LABELS  (UI [the settlement's labels], 10/5/26; rule 71a, RUN TWO [one painted place])
     RUN TWO's settlement is one painted picture and a building names itself only under the finger. This is
     what that name looks like: a TORN TAG of receipt paper under the building, held by a strip of tape, its
     name stamped in CASING and its line printed in ROM, 44 points tall, read from the left, a hard one-pixel
     contact edge, clamped inside the glass. RUN TWO's picture calls settleTag() while the finger is down (its
     own plate stays as the fallback when this file is missing). dressSettlement() puts the pay and the price
     lines (the board's contracts, the stall's goods, every act in the keeper's sheet) in the receipt face;
     it applies by itself on any page that has the settlement's #sbody.
     ====================================================================================================== */
  var TAGPAPER = null, TAPEPIC = null;
  function settleTag(cx, box, title, line, W, H) {
    if (!TAGPAPER) { seed = 7; TAGPAPER = receipt(); TAPEPIC = tape(); }
    var F1 = '13px "BohemiaCasing", ui-sans-serif, sans-serif', F2 = '11px "BohemiaROM", ui-monospace, monospace';
    cx.save();
    cx.font = F1; var w1 = cx.measureText(title).width; cx.font = F2; var w2 = line ? cx.measureText(line).width : 0;
    var pw = Math.ceil(Math.max(w1, w2) + 30), ph = 44;
    var px = Math.round(Math.max(6, Math.min(W - pw - 6, box.x + box.w / 2 - pw / 2)));
    var py = Math.round(box.y + box.h + 8); if (py + ph > H - 6) py = Math.round(Math.max(6, box.y - ph - 8));
    /* the torn outline: straight top, ragged sides, a torn foot */
    var path = function () {
      cx.beginPath(); cx.moveTo(px, py); cx.lineTo(px + pw, py);
      for (var yy = py + 4; yy < py + ph; yy += 4) cx.lineTo(px + pw - ((yy / 4) % 2 ? 1.5 : 0), yy);
      for (var xx = px + pw; xx > px; xx -= 4) cx.lineTo(xx, py + ph - ((xx / 4) % 2 ? 0 : 3));
      for (yy = py + ph; yy > py; yy -= 4) cx.lineTo(px + ((yy / 4) % 2 ? 1.5 : 0), yy);
      cx.closePath();
    };
    cx.translate(0, 1); path(); cx.fillStyle = 'rgba(0,0,0,.85)'; cx.fill(); cx.translate(0, -1);   /* the contact edge */
    /* the paper, and a wash that keeps its darkest curl light enough for the ink in the sun (rule 73: the
       smallest tag's corner read 4.3:1 under +25% white without it, the armourer's 4.48 at a .38 wash) */
    path(); cx.save(); cx.clip(); cx.drawImage(TAGPAPER, px, py, pw, ph); cx.fillStyle = 'rgba(255,250,236,.52)'; cx.fillRect(px, py, pw, ph); cx.restore();
    cx.drawImage(TAPEPIC, Math.round(px + pw / 2 - 22), py - 6, 44, 12);
    cx.textAlign = 'left'; cx.textBaseline = 'alphabetic';
    cx.fillStyle = '#1f1710'; cx.font = F1; cx.fillText(title, px + 12, py + (line ? 19 : 27));
    if (line) { cx.fillStyle = '#1f1710'; cx.font = F2; cx.fillText(line, px + 12, py + 35); }
    cx.restore();
    var r = { x: px, y: py, w: pw, h: ph }; try { window.__SETTLE_TAG = r; } catch (e) {}
    return r;
  }
  var SETTLE_CSS = FACES
    + 'html body #sheet .act{border:0;border-radius:0;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;'
    +   'font-family:var(--u-f-say,"BohemiaBody",ui-sans-serif);font-size:var(--u-t2,13.3333px);filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));min-height:48px}'   /* THE STANDARD (UI LEAD ONE 12/6): a slip's words in SAY, not the dot-matrix */
    + 'html body #sheet .act span{flex:1 1 auto;text-align:left}'
    + 'html body #sheet .ss-acts .act{font-family:var(--u-f-label,"BohemiaCasing");text-transform:uppercase;letter-spacing:var(--u-track,.1em);filter:none}'   /* THE STANDARD: a key's label in capitals */
    + 'html body #sheet .ss-acts .act[disabled]{opacity:.6}'
    + 'html body #sheet .ss-acts .act>span{white-space:normal;overflow-wrap:normal;word-break:normal;line-height:1.15}'   /* a key's capitals take two lines before they are ever cut (THE PRICE AT A GLANCE G2) */
    + 'html body #sheet .act img.pk[src*="s_food."]{width:44px}'   /* UI [the bottle next to the can] (rule 240): the can and the bottle side by side at the stall */
    + 'html body #sheet .act em{color:#3e1608;font-family:var(--u-f-label,"BohemiaCasing");letter-spacing:var(--u-track,.1em);border-left:1px dashed rgba(42,34,26,.4);padding-left:var(--u-s2,8px)}'
    + 'html body #sheet .act[disabled]{opacity:1;color:#6b5f4f}html body #sheet .act[disabled] em{color:#7a6a58}'
    /* the bag's and the shelf's slots: cracked glass cells, the item's icon, its short name in ROM, the price stamped */
    + 'html body #sheet .slot{border:1px solid #0d0a07;border-radius:2px;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.12)}'
    + 'html body #sheet .slot.full{background:linear-gradient(rgba(12,8,4,.25),rgba(12,8,4,.25)),#3a2c1e var(--bm-cardboard) 0 0/256px 100%}'
    + 'html body #sheet .slot span{font-family:var(--u-f-num,"BohemiaROM");font-size:var(--u-t1,10px);color:#f0e2c4;text-shadow:0 1px 0 #000}'   /* THE STANDARD: 9 px was under the floor */
    + 'html body #sheet .slot em{font-family:var(--u-f-num,"BohemiaROM");font-size:var(--u-t1,10px);color:#f0c46a;text-shadow:0 1px 0 #000}'   /* a price is a NUMBER */
    /* THE MONEY IS SPELLED ONE WAY (UI [eyes: four spellings], rule 150): a tile's price is the number and the bar's own battery
       mark, never '138b' (the settlement marks it em.money; --bm-batt is the kit's battery, set in dressSettlement) */
    + 'html body #sheet .slot em.money{display:inline-flex;align-items:center;gap:2px}'
    + 'html body #sheet .slot em.money::before{content:"";flex:0 0 auto;width:10px;height:10px;background:var(--bm-batt) center/contain no-repeat;image-rendering:pixelated}'
    + 'html body #sheet .gridh{font-family:var(--u-f-label,"BohemiaCasing");font-size:var(--u-t1,10px);line-height:var(--u-lh-tag,1.6);letter-spacing:var(--u-track,.1em);color:var(--u-ink-2,#a8977c);text-transform:uppercase;padding-bottom:var(--u-s1,4px);border-bottom:1px solid var(--u-line,#3a2f24);box-shadow:0 1px 0 var(--u-lit,rgba(255,235,200,.1))}'   /* THE STANDARD: a section label, engraved */
    /* THE SCREENS PAST THE PHONE (UI [the screens past the phone], 10/22): from 700 wide the building's sheet is a window, not
       the phone's drawer stretched to the glass (a stall's price rows ran 1,416 points on a computer): at most 1,040 wide and
       centred, the one you are talking to on the left, what he sells (the rows, the shelf, the bag) on the right, the slots a
       thumb's size and no bigger */
    + '@media (min-width:700px){'
    +   'html body #sheet{left:50%;right:auto;width:min(1040px,calc(100vw - 24px));margin-left:calc(min(1040px, 100vw - 24px) / -2)}'
    +   'html body #sbody:has(> .who){display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);grid-auto-flow:row dense;grid-auto-rows:min-content;column-gap:16px;align-items:start;padding-right:48px}'   /* the close X keeps its own gutter at the top right */
    +   'html body #sbody:has(> .who) > *{grid-column:2;min-width:0}'
    +   'html body #sbody:has(> .who) > .who{grid-column:1;grid-row:1 / span 12}'
    +   'html body #sbody:has(> .who) > .acts{margin-top:0}'
    +   'html body #sheet .grid{grid-template-columns:repeat(auto-fill,minmax(56px,72px))}}';
  function dressSettlement() {
    if (!document.getElementById('sbody')) return false;
    rootVars(); style('bm-settle', SETTLE_CSS + manCellCss('html body .bm-mp '));   /* ONE MAN'S CELL (rule 547): the picker's men are the crew screen's cells */
    try { document.documentElement.style.setProperty('--bm-batt', 'url(' + supplyIcon('batteries') + ')'); } catch (e) {}
    try { document.fonts.load('13px "BohemiaCasing"'); document.fonts.load('11px "BohemiaROM"'); } catch (e) {}
    return true;
  }
  /* ======================================================================================================
     THE ITEM ICONS  (UI [item icons], 10/5/26; rule 76, Paolo 10/5: 'inventory space with icons')
     One icon per item: every row of weapons.json (126), armor.json body (78), head (87) and shields (19).
     Each is drawn, not typed: a 22x22 pixel grid cut by hand per OBJECT (what the item is in our world, the
     names RUN TWO's market gives them: a pipe, a fire axe, a hard hat, a car door...), lit from the top left
     with a hard dark outline (light and form, the perk icons' way), and made THIS item's by its own id: the
     handle's material, where the tape wraps, where the rust took, a chip off an edge, a scratch, a tint; its
     quality word (beat-up, solid, good) decides the wear. Loud and crude on purpose, inside the analog horror
     bible: nothing shines but a 'good' piece's one glint. 132 device pixels = 44 points on his phone.
       itemIcon(item, cssPx)      item = {id, kind:'weapon'|'body'|'head'|'shield', name} (RUN TWO's item)
       itemFromRow(kind, row, all) the same item made from a data row (mirrors RUN TWO's naming)
     ====================================================================================================== */
  var OBJ_CLASS = {dagger:'pistol', mace:'pipe', hammer:'sledge', crossbow:'rifle', firearm:'shotgun', throwing:'bottles', throwable_item:'bottles',
    sword:'machete', axe:'fire axe', spear:'rebar spear', cleaver:'cleaver', flail:'chain', polearm:'pole hook', bow:'compound bow'};
  /* MIRRORS RUN TWO's naming in BOHEMIA_SETTLEMENT_SCREEN.html (armourName, weaponItem's qualityWord) word for word,
     so the icon's object is the object the market's line names; the gate compares the two on every stocked item */
  function armourName(kind, dur) {
    if (kind === 'head') return dur < 40 ? 'a rag hood' : dur < 100 ? 'a hard hat' : dur < 180 ? 'a riot helmet' : 'a full riot helm';
    if (kind === 'shield' || kind === 'shields') return dur < 40 ? 'a car door' : 'a riot shield';
    return dur < 40 ? 'a work jacket' : dur < 100 ? 'a padded vest' : dur < 180 ? 'a plate carrier' : 'full riot armour';
  }
  var O1 = { axe: 'hatchet', hammer: 'framing hammer' }, O2 = { sword: 'claymore', cleaver: 'ditch blade', flail: 'tow chain', mace: 'sledge', hammer: 'sledge', axe: 'fire axe', spear: 'pole hook', polearm: 'pole hook' };   /* the object a weapon's class and grip make it (itemFromRow; objOf's fallback) */
  var ARMOUR_NAMES = null;   /* RUN TWO __THE_SHOP_SAYS_WHAT_IT_DOES__ */
  try { if (typeof fetch === 'function') fetch('../records/target/bb/armour_names.json').then(function (r) { return r.json(); }).then(function (j) { ARMOUR_NAMES = j; }).catch(function () {}); } catch (e) {}
  function itemFromRow(kind, row, all) {
    if (kind === 'weapon') {
      /* RUN TWO __A_TWO_HANDER_WEARS_ITS_OWN_NAME__ (rule 194): mirrors the market's rule, a two-hander in a class that holds both is a
         'two-hand' one, ranked among its own kind (the object it draws is the same thing, so its icon is unchanged) */
      if (row.armory) return { id: row.id, kind: 'weapon', name: row.armory.name, named: !!row.armory.named, cls: row['class'], hands: row.hands ? row.hands | 0 : (/^(bow|crossbow|firearm)$/.test(row['class']) ? 2 : 1), draws: row.armory.draws || null, finish: (row.armory.named && row.armory.named.finish) || null };   /* ARMORY 5: a named piece's picture is its plain piece's object (objOf) */   /* ARMORY 3: a named prize is drawn whole, never worn (qualOf) */   /* __THE_ARMORY__ (rule 302): the valley's own piece, its own name and its own drawn object */
      var hd = function (x) { return x.hands ? x.hands | 0 : (/^(bow|crossbow|firearm)$/.test(x['class']) ? 2 : 1); }, h = hd(row), rows = (all || [row]).filter(function (x) { return !x.armory; });
      var mixed = rows.some(function (x) { return x['class'] === row['class'] && hd(x) === 1; }) && rows.some(function (x) { return x['class'] === row['class'] && hd(x) === 2; });
      var c = OBJ_CLASS[row['class']] || 'pipe', same = rows.filter(function (x) { return x['class'] === row['class'] && hd(x) === h; }).sort(function (a, b) { return a.value - b.value; });
      var q = same.indexOf(row) / Math.max(1, same.length - 1);
      /* FIXES 11/9 (ask row 537, rule 424(c), EYES 11/8: a 'solid two-hand machete' on the one-hand machete's picture). A weapon is called by the OBJECT THE FIGHT DRAWS (slices/rig_melee/rig_melee.json by_class and two_by_class, WEAPONS 11/7): a two-handed sword is the claymore, a two-handed cleaver the ditch blade, a two-handed chain the tow chain, a two-handed mace or hammer the sledge, a two-handed spear the pole hook, a one-handed axe the hatchet, a one-handed hammer or pick the framing hammer. 'two-hand' is left only where no second object exists. The gate THE FOURTEEN EYES FOUND F537 holds every copy of this table to the fight's. */
      var ow = h === 2 ? (O2[row['class']] || ((mixed ? 'two-hand ' : '') + c)) : (O1[row['class']] || c);
      return { id: row.id, kind: 'weapon', name: (q < .34 ? 'beat-up ' : q < .67 ? 'solid ' : 'good ') + ow };
    }
    var k = kind === 'shields' ? 'shield' : kind;
    /* RUN TWO __THE_SHOP_SAYS_WHAT_IT_DOES__ (rule 202(d)): every shield, armour and helmet row its own name, the object word still in it
       (records/target/bb/armour_names.json, the market's own file); the bucket when the file is not read */
    var NM = ARMOUR_NAMES && ARMOUR_NAMES[k === 'shield' ? 'shields' : k];
    return { id: row.id, kind: k, name: (NM && NM[row.id]) || armourName(k, row.durability), dur: row.durability || 0, named: !!(row.armory && row.armory.named),
      finish: (row.armory && row.armory.named && row.armory.named.finish) || null, feats: (row.armory && row.armory.feats) || null };   /* ARMORY 6: its own finish and feats (finishIcon) */   /* ARMORY 5: a champion's named coat, helmet or shield is drawn as a named piece (qualOf) */
  }
  var OBJECTS = ['pistol', 'shotgun', 'rifle', 'pipe', 'sledge', 'bottles', 'machete', 'fire axe', 'rebar spear', 'cleaver', 'chain', 'pole hook', 'compound bow',
    'work jacket', 'padded vest', 'plate carrier', 'full riot armour', 'rag hood', 'hard hat', 'riot helmet', 'full riot helm', 'car door', 'riot shield',
    /* __THE_ARMORY__ (ARMORY, rule 302, Paolo 11/2: 'more weapons'): the valley's own pieces (records/target/bb/armory.json 'object'), each cut by hand below */
    'zip gun', 'snub revolver', 'lever rifle', 'deer rifle', 'sawed-off shotgun', 'pump shotgun', 'crowbar', 'bike-lock chain', 'box cutter', 'framing hammer',
    'broom bayonet', 'katana', 'splitting maul', 'halberd',
    /* ARMORY 2 (rule 320): the pool pole spear and the whips, the two-tile weapon */
    'pool pole spear', 'extension cord', 'live wire', 'barbed wire', 'bullwhip',
    /* WEAPONS (rule 424(b), Paolo 11/7: 'we need more one-handed weapons'): six one-handers a man finds in a dead Bohemia */
    'tire iron', 'golf club', 'bowie knife', 'pipe wrench', 'tomahawk', 'slot machine handle',
    /* ARMORY 3 (rules 489(b) and 490, Paolo 11/27: 'automatic guns or more intense guns, maybe even a rocket launcher... drones'): sixteen */
    'switched pistol', 'box smg', 'pipe smg', 'printed carbine', 'ranch ar', 'guard carbine', 'kalash', 'belt-fed saw', 'pipe shotgun', 'auto shotgun',
    'rocket launcher', 'throwaway rocket', 'charge drone', 'scout drone', 'night-sight ar', 'thermal hunting rifle', 'double shotgun',
    /* ARMORY 3 round three (rule 493(c)): the named prizes, each the boss's own, each its own look */
    "the locksmith's ring", "the machinist's pipe", 'the press mallet', "the tooth's lancet", 'the ground-glass rifle', 'the valve key', 'the last hammer', 'the kennel leash',
    /* BOSSES 11/28 (rule 493(c)): the three lairs that guarded no prize now do, each the boss's own (ARMORY's spec, its tool) */
    "the barber's razor", 'the ink needle', "the ward's knife",
    /* BOSSES 11/29: THE SOIL's (act two's first) */
    'the seven iron'];
  function objOf(item) {
    var n = String(item.name || '').toLowerCase();
    for (var i = OBJECTS.length - 1; i >= 0; i--) if (n.indexOf(OBJECTS[i]) >= 0) {
      /* 'riot helmet' is inside 'full riot helm'... the longest match wins */
      var best = OBJECTS[i]; OBJECTS.forEach(function (o) { if (n.indexOf(o) >= 0 && o.length > best.length) best = o; }); return best; }
    /* ARMORY 5 (12/4): a NAMED piece's own name holds no object (The Headliner, The Fire Sale): it is drawn as the piece it was made
       from: the armory's own object it names (draws: a Kalash, a belt-fed), else the object its class and grip make it (a two-handed
       mace a sledge, a crossbow a rifle). Measured before: all 29 champions' named weapons drew as a pipe in the stash, the shop and
       the champion's prize picture */
    if (item.kind === 'weapon' && item.draws && OBJECTS.indexOf(item.draws) >= 0) return item.draws;
    if (item.kind === 'weapon' && item.cls) { var o = (item.hands | 0) === 2 ? O2[item.cls] : O1[item.cls]; if (!o || OBJECTS.indexOf(o) < 0) o = OBJ_CLASS[item.cls]; if (o) return o; }
    return item.kind === 'head' ? 'hard hat' : item.kind === 'body' ? 'work jacket' : item.kind === 'shield' ? 'car door' : 'pipe';
  }
  function qualOf(item) { if (item && item.named) return 2; var n = String(item.name || '').toLowerCase(); return /beat-up|rag |work jacket|car door/.test(n) ? 0 : /good|full /.test(n) ? 2 : 1; }
  function hashStr(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var MAT = { steel: [154, 163, 168], dsteel: [92, 98, 104], rust: [150, 78, 38], wood: [134, 92, 52], red: [176, 46, 32], yellow: [214, 168, 40],
    black: [44, 42, 40], olive: [96, 104, 60], khaki: [150, 130, 88], glass: [128, 170, 186], tape: [206, 188, 140], rag: [214, 206, 186],
    leather: [96, 60, 36], green: [70, 120, 70], flame: [240, 140, 40], white: [236, 232, 222], brass: [190, 150, 70] };
  /* ARMORY 6 (12/5; ARMORY 5's NEXT (2), rule 499(h): Battle Brothers draws every named piece its own icon): A NAMED PIECE'S OWN ICON. It
     is its plain piece (objOf) in its OWN FINISH, the one it wears in his hand (armory.json named.finish, the fight's ours.armory_finish:
     brass, chrome, blued, bone, blood, black): a weapon's metal takes the finish; an armour, a helmet or a shield its shell (the most-used
     colour of its plain cut, never its glass) and its metal. A named helmet or coat carries its feats as the wear sheet draws them on the man
     (armour_looks.json: a spike on top, a mail curtain under the brim, closed mail over the face). The bosses' prizes are cut by hand
     ('the ...' objects) and keep their own brass. */
  var FINISH_MAT = { brass: ['brass', 'dbrass'], chrome: ['chrome', 'steel'], blued: ['blued', 'dblued'], bone: ['bone', 'dbone'], blood: ['blood', 'dblood'], black: ['matte', 'black'] };
  MAT.dbrass = [128, 96, 40]; MAT.chrome = [214, 220, 226]; MAT.blued = [72, 96, 138]; MAT.dblued = [40, 54, 82]; MAT.bone = [218, 206, 176];
  MAT.dbone = [160, 146, 114]; MAT.blood = [128, 42, 30]; MAT.dblood = [78, 24, 20]; MAT.matte = [62, 60, 58];
  function finishIcon(G, N, obj, item, put, rect, get) {
    var F = FINISH_MAT[item.finish]; if (!F || /^the /.test(obj)) return;
    var i, shell = null;
    if (item.kind !== 'weapon') { var n = {}; G.forEach(function (m) { if (m && !(item.kind === 'shield' ? /white|rag|tape|flame/ : /glass|white|rag|tape|flame/).test(m)) n[m] = (n[m] || 0) + 1; });   /* a named shield is its own metal through, never a riot shield's clear glass */
      shell = Object.keys(n).sort(function (a, b) { return n[b] - n[a]; })[0] || null; }
    for (i = 0; i < G.length; i++) { var m = G[i]; if (!m) continue;
      if (m === 'steel' || m === shell) G[i] = F[0]; else if (m === 'dsteel' || m === 'brass') G[i] = F[1]; }
    var ft = item.feats || [], top = -1, bot = -1, l = N, r = -1;
    for (i = 0; i < G.length; i++) if (G[i]) { var x = i % N, y = (i / N) | 0; if (top < 0) top = y; bot = y; l = Math.min(l, x); r = Math.max(r, x); }
    if (top < 0) return;
    var mid = Math.round((l + r) / 2);
    if (ft.indexOf('spike') >= 0 && item.kind === 'head') { for (i = 1; i <= 3; i++) put(mid, top - i, F[i === 3 ? 0 : 1]); put(mid - 1, top - 1, F[1]); put(mid + 1, top - 1, F[1]); }
    if (ft.indexOf('chain') >= 0) { for (x = l + 1; x < r; x++) for (y = bot + 1; y <= Math.min(N - 2, bot + 2); y++) if ((x + y) % 2 === 0) put(x, y, 'steel'); else put(x, y, 'dsteel'); }
    if (ft.indexOf('horns') >= 0 && item.kind === 'head') { var hy = top + 3; for (i = 0; i < 4; i++) { put(l - 1 - (i >> 1), hy - i, F[i === 3 ? 0 : 1]); put(r + 1 + (i >> 1), hy - i, F[i === 3 ? 0 : 1]); } }   /* a bull's horns, out and up */
    if (ft.indexOf('chain_closed') >= 0 && item.kind === 'head') { for (i = 0; i < G.length; i++) if (G[i] === 'glass') G[i] = ((i % N) + ((i / N) | 0)) % 2 ? 'steel' : 'dsteel'; }
  }
  var ICON_CACHE = {};
  /* RULE 397 (UI 8, 11/6): every icon carries the piece's own id (data-id), so a tap on it anywhere can open its card
     (slices/bohemia_ui_weapon_card.js reads it); the screens that set it themselves keep doing so */
  function itemIcon(item, cssPx) { var c = itemIcon0(item, cssPx); try { if (item && item.id && c && c.dataset && !c.dataset.id) c.dataset.id = item.id; } catch (e) {} return c; }
  function itemIcon0(item, cssPx) {
    cssPx = cssPx || 44;
    var key = item.id + '|' + item.name + '|' + cssPx + '|' + objOf(item) + '|' + qualOf(item) + '|' + (item.finish || '') + '|' + (item.feats || []).join('+');   /* ARMORY 6: a named piece's finish and feats are its own icon */   /* ARMORY 5: the object and the wear drawn are the key (a piece first drawn without its grip was kept as a pipe) */
    if (ICON_CACHE[key]) { var cc = document.createElement('canvas'); cc.width = ICON_CACHE[key].width; cc.height = ICON_CACHE[key].height; cc.getContext('2d').drawImage(ICON_CACHE[key], 0, 0);
      cc.dataset.obj = ICON_CACHE[key].dataset.obj; cc.dataset.q = ICON_CACHE[key].dataset.q; styleIcon(cc, cssPx); return cc; }
    var N = 22, G = [], i, j;
    for (i = 0; i < N * N; i++) G.push(null);
    var sd = hashStr(String(item.id || item.name)) || 1;
    var R0 = function () { sd ^= sd << 13; sd ^= sd >>> 17; sd ^= sd << 5; return ((sd >>> 0) % 100000) / 100000; };
    var obj = objOf(item), q = qualOf(item);
    var put = function (x, y, m) { x = Math.round(x); y = Math.round(y); if (x >= 1 && y >= 1 && x < N - 1 && y < N - 1) G[y * N + x] = m; };
    var rect = function (x, y, w, h, m) { for (var yy = y; yy < y + h; yy++) for (var xx = x; xx < x + w; xx++) put(xx, yy, m); };
    var line = function (x0, y0, x1, y1, m, t) { t = t || 1; var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (var k = 0; k <= n; k++) { var x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n; rect(Math.round(x - (t - 1) / 2), Math.round(y - (t - 1) / 2), t, t, m); } };
    var ell = function (cx, cy, rx, ry, m, hollow) { for (var yy = Math.floor(cy - ry); yy <= Math.ceil(cy + ry); yy++) for (var xx = Math.floor(cx - rx); xx <= Math.ceil(cx + rx); xx++) {
      var d = ((xx - cx) * (xx - cx)) / (rx * rx) + ((yy - cy) * (yy - cy)) / (ry * ry); if (d <= 1 && (!hollow || d >= .45)) put(xx, yy, m); } };
    var get = function (x, y) { return (x < 0 || y < 0 || x >= N || y >= N) ? null : G[y * N + x]; };
    var handle = ['wood', 'black', 'leather', 'wood', 'red'][Math.floor(R0() * 5)];
    var L = Math.round(R0() * 2) - 1;   /* one pixel longer or shorter */
    switch (obj) {
      case 'pistol': rect(4, 7, 13 + L, 4, 'dsteel'); rect(4, 8, 2, 2, 'black'); line(7, 11, 5, 17, handle === 'red' ? 'black' : handle, 4); put(10, 12, 'dsteel'); put(11, 13, 'dsteel'); put(10, 13, 'dsteel'); rect(15 + L, 6, 1, 1, 'dsteel'); break;
      case 'shotgun': line(2, 18, 7, 14, handle, 3); rect(7, 12, 4, 3, 'dsteel'); line(10, 12, 20 + L, 6, 'steel', 2); line(13, 12, 17, 10, 'wood', 2); break;
      case 'rifle': line(1, 19, 6, 15, handle, 3); line(6, 15, 20 + L, 5, 'dsteel', 2); line(9, 11, 14, 8, 'black', 2); put(15, 8, 'glass'); put(8, 12, 'glass'); put(10, 16, 'dsteel'); break;
      case 'pipe': line(4, 19, 15, 7 + L, 'steel', 3); rect(14, 3, 5, 4, 'dsteel'); rect(17, 7, 2, 2, 'dsteel'); break;
      case 'sledge': line(5, 20, 13, 9, handle, 2); rect(10, 3, 9 + L, 6, 'dsteel'); rect(10, 3, 9 + L, 1, 'steel'); break;
      case 'bottles': rect(8, 10, 6, 10, 'green'); rect(9, 9, 4, 1, 'green'); rect(10, 5, 2, 4, 'green'); line(10, 5, 13, 2, 'rag', 2); put(14, 1 + 1, 'flame'); put(13, 1 + 1, 'flame'); rect(9, 13, 4, 3, 'rag'); break;
      case 'machete': line(3, 19, 7, 15, handle, 2); line(8, 14, 19 + L, 3, 'steel', 3); line(9, 15, 19 + L, 5, 'dsteel', 1); rect(6, 14, 3, 2, 'dsteel'); break;
      case 'fire axe': line(4, 20, 15, 5, handle === 'red' ? 'wood' : handle, 2); rect(12, 2, 6, 5, 'red'); rect(17, 1 + 1, 2, 6, 'steel'); put(11, 4, 'red'); break;
      case 'rebar spear': line(3, 20, 16, 7, 'rust', 1); for (i = 4; i < 16; i += 2) put(3 + i, 20 - i, 'dsteel'); line(16, 7, 20 + Math.min(0, L), 2, 'steel', 2); rect(14, 8, 3, 2, 'tape'); break;
      case 'cleaver': rect(9, 4, 10 + L, 8, 'steel'); rect(9, 11, 10 + L, 1, 'dsteel'); line(4, 18, 9, 11, handle, 2); put(17 + L, 5, 'dsteel'); break;
      case 'chain': for (i = 0; i < 4; i++) ell(4.5 + i * 3.6, 17.5 - i * 3.6, 2.8, 2.1, 'steel', true); rect(15, 3, 5, 5, 'brass'); line(16, 3, 16, 1 + 1, 'steel', 1); line(19, 3, 19, 2, 'steel', 1); put(17, 2, 'steel'); put(18, 2, 'steel'); put(17, 5, 'black'); break;
      case 'pole hook': line(3, 20, 14, 8, handle === 'red' ? 'steel' : handle, 2); line(14, 8, 14, 3, 'dsteel', 2); line(14, 2, 19, 2, 'dsteel', 2); line(19, 2, 19, 6, 'dsteel', 2); put(17, 7, 'dsteel'); break;
      case 'compound bow': for (j = 2; j <= 19; j++) { var bx = 6 + Math.round(7 * Math.sin(Math.PI * (j - 2) / 17)); put(bx, j, 'black'); put(bx + 1, j, 'black'); } line(7, 2, 7, 19, 'rag', 1); ell(7, 2, 1.4, 1.4, 'dsteel'); ell(7, 19, 1.4, 1.4, 'dsteel'); rect(12, 9, 3, 4, handle === 'red' ? 'leather' : handle); break;
      case 'work jacket': rect(6, 6, 10, 13, 'khaki'); line(6, 7, 3, 15, 'khaki', 3); line(15, 7, 18, 15, 'khaki', 3); rect(9, 5, 4, 2, 'leather'); line(11, 7, 11, 18, 'dsteel', 1); rect(7, 12, 3, 2, 'olive'); break;
      case 'padded vest': rect(6, 5, 10, 14, 'olive'); for (j = 7; j < 18; j += 2) rect(6, j, 10, 1, 'black'); rect(9, 4, 4, 2, 'olive'); put(6, 5, null); put(15, 5, null); line(11, 5, 11, 18, 'dsteel', 1); break;
      case 'plate carrier': rect(5, 5, 12, 14, 'black'); rect(7, 7, 8, 7, 'dsteel'); rect(6, 15, 3, 3, 'olive'); rect(10, 15, 3, 3, 'olive'); rect(14, 15, 2, 3, 'olive'); rect(5, 4, 3, 2, 'black'); rect(14, 4, 3, 2, 'black'); break;
      case 'full riot armour': rect(6, 7, 10, 12, 'black'); ell(5, 8, 3, 2.2, 'dsteel'); ell(17, 8, 3, 2.2, 'dsteel'); rect(8, 8, 6, 5, 'dsteel'); rect(8, 14, 6, 3, 'dsteel'); rect(9, 5, 4, 2, 'black'); break;
      case 'rag hood': ell(11, 11, 7, 8.5, 'rag'); ell(11, 13, 3.2, 4, 'black'); rect(6, 18, 10, 2, 'rag'); break;
      case 'hard hat': ell(11, 12, 7, 6, 'yellow'); for (i = 0; i < N; i++) for (j = 13; j < N; j++) if (G[j * N + i] === 'yellow') G[j * N + i] = null; rect(3, 13, 16, 2, 'yellow'); line(11, 6, 11, 12, 'brass', 1); break;
      case 'riot helmet': ell(11, 11, 7, 7, 'black'); rect(6, 11, 10, 4, 'glass'); rect(6, 15, 10, 2, 'black'); break;
      case 'full riot helm': ell(11, 11, 7.5, 7.5, 'black'); rect(5, 9, 12, 7, 'glass'); rect(6, 17, 10, 2, 'dsteel'); rect(5, 8, 12, 1, 'dsteel'); break;
      case 'car door': rect(3, 4, 16, 15, R0() < .5 ? 'red' : 'olive'); rect(5, 5, 12, 6, 'glass'); rect(14, 13, 3, 1, 'dsteel'); rect(3, 18, 16, 1, 'black'); break;
      /* __THE_ARMORY__: the valley's own, scavenged, improvised, pre-collapse; grip bottom-left, business end top-right like the rest */
      case 'zip gun': rect(5, 7, 11 + L, 3, 'steel'); rect(4, 8, 2, 1, 'black'); line(8, 10, 7, 16, 'wood', 3); rect(6, 12, 4, 1, 'tape'); rect(6, 14, 4, 1, 'tape'); put(13, 6, 'dsteel'); put(14, 5, 'dsteel'); line(10, 10, 11, 12, 'dsteel', 1); break;
      case 'snub revolver': rect(4, 7, 6, 2, 'dsteel'); ell(11.5, 8.5, 2.6, 2.1, 'dsteel'); rect(11, 8, 2, 1, 'black'); rect(13, 6, 3, 4, 'dsteel'); put(16, 5, 'dsteel'); line(14, 10, 16, 16, handle === 'red' ? 'wood' : handle, 3); put(11, 11, 'dsteel'); put(12, 12, 'dsteel'); put(13, 12, 'dsteel'); break;
      case 'lever rifle': line(1, 19, 6, 15, 'wood', 3); line(6, 15, 20 + L, 5, 'dsteel', 2); rect(6, 13, 3, 2, 'brass'); line(11, 12, 15, 10, 'wood', 2); ell(8, 17, 1.8, 1.4, 'dsteel', true); break;
      case 'deer rifle': line(1, 19, 6, 15, 'wood', 3); line(6, 15, 20 + L, 5, 'dsteel', 2); line(7, 11, 14, 7, 'black', 2); put(14, 6, 'glass'); put(7, 10, 'glass'); put(9, 12, 'dsteel'); put(12, 10, 'dsteel'); line(11, 13, 14, 11, 'wood', 2); break;
      case 'sawed-off shotgun': line(3, 18, 7, 14, 'wood', 3); rect(7, 12, 3, 3, 'dsteel'); line(9, 11, 16, 7, 'steel', 1); line(10, 12, 17, 8, 'steel', 1); line(10, 13, 13, 11, 'wood', 2); put(16, 6, 'rust'); put(17, 7, 'rust'); break;
      case 'pump shotgun': line(1, 19, 6, 15, 'black', 3); rect(6, 13, 3, 3, 'dsteel'); line(8, 13, 20 + L, 6, 'dsteel', 2); line(11, 13, 15, 11, 'black', 3); put(8, 16, 'dsteel'); break;
      case 'crowbar': line(5, 19, 15, 5, 'red', 2); put(16, 4, 'red'); put(17, 4, 'red'); put(18, 5, 'red'); put(18, 6, 'red'); put(4, 19, 'red'); put(3, 18, 'red'); put(3, 20, 'dsteel'); break;
      case 'bike-lock chain': line(3, 18, 13, 8, 'black', 3); for (i = 0; i < 3; i++) put(5 + i * 3, 16 - i * 3, 'olive'); rect(13, 8, 6, 5, 'steel'); ell(16, 6.5, 2.2, 2.2, 'dsteel', true); put(16, 10, 'black'); put(16, 11, 'black'); break;
      case 'box cutter': line(4, 18, 12, 10, 'yellow', 3); for (i = 0; i < 3; i++) put(6 + i * 2, 16 - i * 2, 'black'); line(13, 9, 17, 5, 'steel', 1); put(14, 7, 'steel'); put(15, 6, 'steel'); put(12, 9, 'dsteel'); break;
      case 'framing hammer': line(5, 19, 12, 9, 'wood', 2); line(5, 19, 7, 16, 'black', 2); rect(8, 5, 9, 3, 'dsteel'); rect(17, 4, 2, 5, 'steel'); put(7, 4, 'dsteel'); put(6, 3, 'dsteel'); put(7, 6, 'dsteel'); put(6, 7, 'dsteel'); line(12, 8, 12, 9, 'wood', 1); break;
      case 'broom bayonet': line(2, 19, 14, 7, handle === 'red' ? 'red' : 'yellow', 2); line(14, 7, 19, 2, 'steel', 2); rect(13, 7, 2, 2, 'tape'); rect(12, 9, 2, 1, 'tape'); put(2, 20, 'black'); break;
      case 'katana': line(3, 19, 7, 15, 'black', 2); put(4, 17, 'white'); put(6, 16, 'white'); ell(8, 14, 1.7, 1.7, 'brass'); line(9, 13, 18, 4, 'steel', 2); line(10, 13, 19, 3, 'white', 1); break;
      case 'splitting maul': line(4, 20, 12, 8, 'wood', 2); rect(9, 3, 8, 5, 'dsteel'); put(8, 4, 'dsteel'); put(8, 5, 'dsteel'); put(7, 5, 'dsteel'); rect(17, 3, 2, 5, 'steel'); rect(10, 4, 5, 1, 'red'); break;
      /* ARMORY 2 (rule 320): the pool pole with its taped kitchen knife; the whips coiled, the business end top-right */
      case 'pool pole spear': line(1, 20, 14, 8, 'glass', 2); for (i = 0; i < 3; i++) put(4 + i * 4, 17 - i * 4, 'steel'); line(13, 9, 16, 6, 'black', 2); rect(13, 8, 2, 2, 'tape'); rect(12, 10, 2, 1, 'tape');
        line(16, 6, 20, 2, 'steel', 2); line(17, 6, 20, 3, 'white', 1); put(1, 20, 'dsteel'); break;
      case 'extension cord': ell(9, 12, 6, 5, 'flame', true); ell(10, 13, 4.5, 3.6, 'flame', true); line(3, 19, 5, 16, 'flame', 2); line(14, 9, 17, 6, 'flame', 1); rect(17, 3, 3, 3, 'white'); put(20, 3, 'brass'); put(20, 5, 'brass'); put(18, 6, 'black'); break;
      case 'live wire': rect(2, 14, 7, 6, 'dsteel'); rect(3, 16, 5, 2, 'yellow'); put(3, 13, 'red'); put(7, 13, 'black'); line(8, 14, 11, 11, 'black', 2); ell(14, 8, 4, 3.5, 'black', true);
        put(18, 4, 'white'); put(19, 3, 'glass'); put(17, 3, 'glass'); put(20, 5, 'glass'); put(19, 2, 'white'); break;
      case 'barbed wire': line(3, 19, 7, 15, 'wood', 3); rect(6, 15, 2, 1, 'tape'); line(7, 15, 18, 4, 'steel', 1); ell(15, 8, 3, 3, 'steel', true);
        for (i = 0; i < 4; i++) { var bx = 9 + i * 3, by = 13 - i * 3; put(bx - 1, by - 1, 'dsteel'); put(bx + 1, by + 1, 'dsteel'); put(bx + 1, by - 1, 'dsteel'); put(bx - 1, by + 1, 'dsteel'); } break;
      case 'bullwhip': line(3, 19, 7, 15, 'leather', 3); put(4, 18, 'brass'); put(6, 16, 'brass'); line(7, 15, 12, 8, 'leather', 2); line(12, 8, 17, 5, 'leather', 1); line(17, 5, 19, 8, 'leather', 1); put(19, 9, 'tape'); put(20, 10, 'tape'); put(10, 11, 'black'); put(8, 13, 'black'); break;
      /* WEAPONS (rule 424(b)): the six, cut by hand like the armory's, grip bottom-left, business end top-right */
      case 'tire iron': line(4, 19, 14, 9, 'black', 2); line(14, 9, 11, 6, 'black', 2); rect(9, 3, 3, 3, 'steel'); put(10, 4, 'rust'); put(3, 20, 'steel'); put(4, 20, 'steel'); for (i = 0; i < 3; i++) put(6 + i * 2, 16 - i * 2, 'dsteel'); break;
      case 'golf club': line(3, 20, 7, 16, 'black', 2); line(7, 16, 16, 7, 'steel', 1); rect(15, 3, 3, 4, 'steel'); put(18, 3, 'steel'); put(18, 4, 'steel'); put(16, 5, 'khaki'); put(17, 4, 'dsteel'); put(16, 7, 'black'); break;
      case 'bowie knife': line(4, 18, 8, 14, 'wood', 3); put(3, 19, 'brass'); put(2, 20, 'flame'); line(7, 12, 10, 15, 'brass', 1); line(9, 13, 16, 6, 'steel', 3); line(16, 6, 18, 4, 'steel', 1); line(11, 13, 17, 7, 'white', 1); put(17, 4, 'white'); break;
      case 'pipe wrench': line(4, 19, 13, 10, 'red', 2); put(5, 18, 'white'); put(6, 17, 'white'); put(7, 16, 'white'); rect(12, 6, 3, 5, 'dsteel'); rect(15, 4, 4, 2, 'dsteel'); rect(15, 8, 4, 2, 'dsteel'); put(13, 7, 'steel'); put(14, 8, 'steel'); put(3, 20, 'black'); break;
      case 'tomahawk': line(4, 19, 14, 9, 'wood', 2); line(4, 19, 7, 16, 'black', 2); rect(13, 6, 3, 3, 'dsteel'); rect(15, 3, 3, 7, 'dsteel'); line(18, 3, 18, 9, 'steel', 1); line(12, 9, 10, 11, 'dsteel', 1); put(10, 13, 'flame'); break;
      case 'slot machine handle': rect(2, 18, 4, 2, 'dsteel'); put(2, 20, 'steel'); put(5, 20, 'steel'); line(5, 17, 14, 8, 'steel', 2); put(9, 13, 'tape'); put(10, 12, 'tape'); put(14, 8, 'black'); put(13, 9, 'black'); ell(16, 6, 3, 3, 'red'); put(15, 5, 'white'); break;
      /* ARMORY 3 (rules 489(b), 490): the automatics, the belt, the rockets and the drones; grip bottom-left, business end top-right */
      case 'switched pistol': rect(4, 7, 13 + L, 4, 'black'); rect(5, 7, 12 + L, 1, 'dsteel'); line(7, 11, 5, 17, 'black', 4); put(10, 12, 'dsteel'); put(11, 13, 'dsteel'); rect(2, 8, 2, 2, 'white'); put(3, 10, 'white'); put(16 + L, 6, 'dsteel'); break;
      case 'box smg': rect(5, 6, 10, 5, 'black'); rect(15, 7, 4 + L, 2, 'dsteel'); line(9, 11, 9, 18, 'black', 3); rect(9, 17, 3, 2, 'dsteel'); put(12, 12, 'dsteel'); put(13, 13, 'dsteel'); rect(5, 6, 10, 1, 'dsteel'); line(5, 9, 2, 11, 'dsteel', 1); break;
      case 'pipe smg': line(4, 13, 18 + L, 6, 'steel', 3); line(6, 13, 5, 19, 'wood', 3); line(11, 11, 12, 17, 'rust', 2); rect(8, 10, 2, 2, 'tape'); rect(14, 7, 2, 2, 'tape'); put(19 + L, 5, 'dsteel'); break;
      case 'printed carbine': line(1, 19, 6, 15, 'khaki', 3); line(6, 15, 20 + L, 6, 'khaki', 2); line(14, 10, 20 + L, 6, 'dsteel', 1); line(9, 14, 10, 18, 'black', 2); for (i = 0; i < 4; i++) put(4 + i * 3, 17 - i * 2, 'olive'); put(12, 13, 'dsteel'); break;
      case 'ranch ar': line(1, 19, 6, 15, 'black', 3); line(6, 15, 15, 9, 'black', 3); line(15, 9, 20 + L, 6, 'dsteel', 1); line(10, 13, 11, 18, 'black', 2); put(12, 18, 'black'); rect(9, 9, 3, 1, 'dsteel'); put(13, 14, 'dsteel'); break;
      case 'guard carbine': line(1, 19, 6, 15, 'khaki', 3); line(6, 15, 15, 9, 'black', 3); line(15, 9, 20 + L, 6, 'dsteel', 1); line(10, 13, 11, 18, 'black', 2); put(12, 18, 'black'); rect(10, 8, 3, 2, 'black'); put(11, 8, 'red'); line(13, 11, 15, 10, 'khaki', 2); break;
      case 'kalash': line(1, 19, 6, 15, 'wood', 3); line(6, 15, 12, 11, 'dsteel', 3); line(12, 11, 16, 9, 'wood', 2); line(16, 9, 20 + L, 6, 'dsteel', 1); line(10, 13, 11, 16, 'dsteel', 2); line(11, 16, 13, 18, 'dsteel', 2); put(18 + L, 6, 'dsteel'); break;
      case 'belt-fed saw': line(1, 17, 5, 14, 'black', 3); line(5, 14, 17, 8, 'black', 3); line(17, 8, 20 + L, 6, 'dsteel', 1); rect(8, 13, 4, 3, 'olive'); for (i = 0; i < 4; i++) put(7 - i, 16 + i, 'brass'); line(15, 10, 13, 15, 'dsteel', 1); line(15, 10, 17, 15, 'dsteel', 1); break;
      case 'pipe shotgun': line(3, 18, 7, 14, 'rust', 3); line(7, 14, 19 + L, 5, 'steel', 3); rect(6, 14, 3, 1, 'tape'); rect(12, 10, 2, 2, 'tape'); put(5, 18, 'dsteel'); put(9, 15, 'red'); break;
      case 'auto shotgun': line(1, 19, 6, 15, 'black', 3); rect(6, 12, 5, 3, 'black'); line(10, 12, 20 + L, 6, 'dsteel', 1); line(10, 14, 18, 9, 'dsteel', 1); put(8, 16, 'dsteel'); for (i = 0; i < 3; i++) put(4 + i, 17 - i, 'red'); break;
      case 'rocket launcher': line(2, 18, 15, 8, 'dsteel', 2); line(6, 15, 9, 13, 'wood', 3); line(8, 15, 8, 18, 'black', 2); ell(17, 6.5, 2.6, 2.6, 'olive'); put(19, 4, 'olive'); put(20, 3, 'dsteel'); rect(10, 10, 2, 1, 'glass'); break;
      case 'throwaway rocket': line(2, 18, 18 + L, 5, 'olive', 3); rect(8, 12, 3, 1, 'yellow'); rect(14, 8, 2, 1, 'yellow'); line(9, 15, 9, 18, 'black', 2); put(2, 19, 'black'); put(19 + L, 4, 'black'); break;
      case 'charge drone': for (i = 0; i < 4; i++) { put(6 + i, 6 + i, 'dsteel'); put(15 - i, 6 + i, 'dsteel'); put(6 + i, 15 - i, 'dsteel'); put(15 - i, 15 - i, 'dsteel'); }
        [[5, 5], [16, 5], [5, 16], [16, 16]].forEach(function (q) { ell(q[0], q[1], 2.6, 1, 'glass', true); put(q[0], q[1], 'black'); }); rect(9, 9, 4, 4, 'black'); rect(9, 13, 4, 2, 'khaki'); put(12, 9, 'red'); break;
      case 'scout drone': for (i = 0; i < 4; i++) { put(6 + i, 6 + i, 'steel'); put(15 - i, 6 + i, 'steel'); put(6 + i, 15 - i, 'steel'); put(15 - i, 15 - i, 'steel'); }
        [[5, 5], [16, 5], [5, 16], [16, 16]].forEach(function (q) { ell(q[0], q[1], 2.6, 1, 'white', true); put(q[0], q[1], 'dsteel'); }); rect(9, 9, 4, 4, 'steel'); rect(10, 13, 2, 2, 'black'); put(10, 14, 'glass'); break;
      case 'night-sight ar': line(1, 19, 6, 15, 'black', 3); line(6, 15, 15, 9, 'black', 3); line(15, 9, 20 + L, 6, 'dsteel', 1); line(10, 13, 11, 18, 'black', 2); line(8, 9, 14, 5, 'olive', 3); put(15, 4, 'green'); put(7, 10, 'green'); break;
      case 'double shotgun': line(1, 19, 6, 15, 'wood', 3); rect(6, 13, 3, 3, 'dsteel'); line(8, 13, 20 + L, 6, 'steel', 1); line(8, 14, 20 + L, 7, 'dsteel', 1); line(10, 14, 14, 12, 'wood', 2); put(7, 16, 'dsteel'); put(5, 14, 'brass'); break;
      /* ARMORY 3 round three: the named prizes, brass where the boss kept them, never rusted */
      case "the locksmith's ring": line(3, 19, 9, 13, 'leather', 3); for (i = 0; i < 3; i++) ell(10 + i * 2.2, 11 - i * 2.2, 1.6, 1.4, 'steel', true); ell(16, 6, 3.4, 3.4, 'brass', true);
        rect(13, 9, 2, 3, 'brass'); rect(18, 8, 2, 3, 'brass'); rect(16, 10, 1, 3, 'steel'); rect(19, 3, 2, 2, 'brass'); put(14, 12, 'brass'); put(19, 11, 'brass'); break;
      case "the machinist's pipe": line(3, 18, 7, 14, 'wood', 3); line(7, 14, 19 + L, 5, 'steel', 3); rect(6, 13, 3, 2, 'brass'); rect(11, 10, 2, 3, 'brass'); rect(15, 7, 2, 3, 'brass'); put(9, 15, 'red'); put(19 + L, 4, 'white'); break;
      case 'the press mallet': line(4, 20, 12, 9, 'yellow', 2); put(5, 19, 'black'); put(7, 16, 'black'); rect(9, 2, 10, 6, 'dsteel'); rect(9, 2, 10, 1, 'white'); put(10, 4, 'brass'); put(17, 4, 'brass'); put(10, 6, 'brass'); put(17, 6, 'brass'); break;
      case "the tooth's lancet": line(4, 19, 9, 14, 'white', 2); put(5, 18, 'glass'); put(7, 16, 'glass'); rect(9, 13, 2, 2, 'brass'); line(11, 12, 18, 5, 'white', 1); line(11, 13, 18, 6, 'steel', 1); put(19, 4, 'red'); break;
      case 'the ground-glass rifle': line(1, 19, 6, 15, 'black', 3); line(6, 15, 15, 9, 'black', 3); line(15, 9, 20 + L, 6, 'dsteel', 1); line(10, 13, 11, 18, 'black', 2); line(7, 9, 14, 5, 'black', 3); ell(15, 4.5, 1.8, 1.8, 'glass'); put(15, 4, 'flame'); rect(9, 7, 2, 1, 'brass'); break;
      case 'the valve key': line(4, 18, 17, 5, 'steel', 2); line(4, 5, 17, 18, 'steel', 2); rect(3, 3, 3, 3, 'brass'); rect(16, 3, 3, 3, 'brass'); rect(3, 16, 3, 3, 'brass'); rect(16, 16, 3, 3, 'brass'); put(10, 11, 'dsteel'); put(11, 11, 'dsteel'); break;
      case 'the last hammer': line(5, 20, 12, 9, 'leather', 2); rect(5, 18, 2, 2, 'brass'); rect(8, 4, 10, 4, 'dsteel'); rect(18, 3, 2, 6, 'white'); line(7, 5, 5, 3, 'dsteel', 2); rect(11, 8, 2, 1, 'brass'); break;
      /* BOSSES 11/28: the three lairs' prizes, the same hand and the same brass */
      case "the barber's razor": line(3, 19, 9, 13, 'black', 2); put(4, 18, 'white'); rect(9, 11, 2, 2, 'brass'); line(11, 11, 19, 3, 'white', 2); line(12, 12, 19, 5, 'steel', 1); put(19, 2, 'red'); break;
      case 'the ink needle': line(2, 20, 14, 8, 'wood', 2); put(5, 17, 'white'); put(6, 16, 'white'); rect(13, 6, 3, 3, 'dsteel'); put(14, 7, 'brass'); line(16, 5, 20, 1, 'steel', 1); put(20, 1, 'black'); put(12, 9, 'brass'); break;
      case "the ward's knife": line(3, 19, 8, 14, 'black', 2); rect(8, 13, 2, 2, 'brass'); line(10, 12, 18, 4, 'white', 2); line(10, 13, 18, 6, 'steel', 1); put(19, 3, 'white'); put(17, 7, 'red'); break;
      case 'the seven iron': line(4, 20, 16, 5, 'steel', 1); line(3, 19, 7, 15, 'black', 2); rect(15, 3, 4, 3, 'white'); put(18, 6, 'steel'); put(15, 3, 'brass'); put(5, 18, 'brass'); break;
      case 'the kennel leash': ell(5, 17, 3, 2.4, 'red', true); line(7, 15, 18, 4, 'steel', 1); for (i = 0; i < 5; i++) { var kx = 9 + i * 2, ky = 13 - i * 2; put(kx - 1, ky, 'dsteel'); put(kx, ky - 1, 'dsteel'); put(kx + 1, ky + 1, 'brass'); } put(19, 3, 'brass'); break;
      case 'thermal hunting rifle': line(1, 19, 6, 15, 'wood', 3); line(6, 15, 20 + L, 5, 'dsteel', 2); rect(8, 7, 6, 3, 'black'); put(14, 7, 'flame'); put(7, 9, 'red'); line(11, 13, 14, 11, 'wood', 2); put(10, 12, 'steel'); break;
      case 'halberd': line(2, 20, 12, 10, 'dsteel', 2); for (i = 0; i < 3; i++) put(4 + i * 3, 18 - i * 3, 'black'); ell(15, 6, 4.6, 4.6, 'red'); rect(11, 6, 9, 1, 'white'); rect(11, 6, 1, 1, 'red'); put(15, 6, 'white'); break;
      case 'riot shield': rect(5, 2, 12, 18, 'glass'); rect(5, 8, 12, 2, 'white'); rect(5, 2, 12, 1, 'black'); rect(5, 19, 12, 1, 'black'); rect(10, 12, 2, 4, 'black'); break;
    }
    if (item.named && item.finish) finishIcon(G, N, obj, item, put, rect, get);   /* ARMORY 6: a named piece is its plain piece in its own finish */
    /* THIS ITEM: tape where it wraps, rust where it took, a chip, a scratch; the quality decides how much */
    var filled = []; for (i = 0; i < N * N; i++) if (G[i]) filled.push(i);
    var metal = filled.filter(function (k) { return /steel|red|yellow/.test(G[k]); });
    var grip = filled.filter(function (k) { return /wood|black|leather|khaki|olive|rag/.test(G[k]); });
    var nRust = q === 0 ? 4 + Math.floor(R0() * 4) : q === 1 ? 1 + Math.floor(R0() * 2) : 0;
    for (i = 0; i < nRust && metal.length; i++) G[metal[Math.floor(R0() * metal.length)]] = 'rust';
    if (q === 0 && grip.length) { var w0 = grip[Math.floor(R0() * grip.length)], wx = w0 % N, wy = (w0 / N) | 0; for (j = -1; j <= 1; j++) if (get(wx + j, wy - j)) G[(wy - j) * N + wx + j] = 'tape'; }
    var nScr = 1 + Math.floor(R0() * 3);
    for (i = 0; i < nScr && filled.length; i++) { var sk = filled[Math.floor(R0() * filled.length)]; if (G[sk] && G[sk] !== 'rust') G[sk] = G[sk] + '*'; }
    if (q < 2 && filled.length) { var edge = filled.filter(function (k) { var x = k % N, y = (k / N) | 0; return !get(x + 1, y) || !get(x, y + 1); }); if (edge.length) G[edge[Math.floor(R0() * edge.length)]] = null; }
    var tint = 1 + (R0() - .5) * .16;
    /* LIGHT AND FORM: lit where the top-left is open, shadowed where the bottom-right is, then the outline */
    var S6 = 6, cv = document.createElement('canvas'); cv.width = cv.height = N * S6; var g = cv.getContext('2d');
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var m = G[j * N + i];
      if (!m) { var near = get(i - 1, j) || get(i + 1, j) || get(i, j - 1) || get(i, j + 1);
        if (near) { g.fillStyle = '#120d08'; g.fillRect(i * S6, j * S6, S6, S6); } continue; }
      var scr = m.charAt(m.length - 1) === '*'; if (scr) m = m.slice(0, -1);
      var c = MAT[m] || MAT.steel, f = tint;
      if (!get(i - 1, j) || !get(i, j - 1)) f *= 1.28; else if (!get(i + 1, j) || !get(i, j + 1)) f *= .66;
      if (scr) f *= 1.18;
      g.fillStyle = 'rgb(' + Math.min(255, c[0] * f | 0) + ',' + Math.min(255, c[1] * f | 0) + ',' + Math.min(255, c[2] * f | 0) + ')';
      g.fillRect(i * S6, j * S6, S6, S6);
    }
    if (q === 2) { var top = filled.filter(function (k) { return G[k] && /steel|glass|yellow|red|black/.test(G[k]) && !get((k % N) - 1, (k / N) | 0); })[0];
      if (top == null) top = filled.filter(function (k) { return G[k] && !get((k % N) - 1, (k / N) | 0); })[0];   /* cloth and wood glint too */
      if (top != null) { g.fillStyle = '#fffbe8'; g.fillRect((top % N) * S6, ((top / N) | 0) * S6, S6, S6); } }
    cv.dataset.obj = obj; cv.dataset.q = q; ICON_CACHE[key] = cv;
    var out = document.createElement('canvas'); out.width = cv.width; out.height = cv.height; out.getContext('2d').drawImage(cv, 0, 0);
    out.dataset.obj = obj; out.dataset.q = q; styleIcon(out, cssPx);
    return out;
  }
  function styleIcon(c, cssPx) { c.style.width = cssPx + 'px'; c.style.height = cssPx + 'px'; c.style.imageRendering = 'pixelated'; c.className = 'bm-icon'; }
  /* the market's lines: each item line wears its icon (RUN TWO's state.stock and state.stash through its own API,
     BohemiaSettlement.state, matched by the line's name) */
  function iconTheMarket() {
    var body = document.getElementById('sbody'); if (!body || body.__bmIcons) return; body.__bmIcons = true;
    var paint = function () {
      var st = (window.BohemiaSettlement && BohemiaSettlement.state) || null; if (!st || !st.stock) return;
      /* by SHELF ORDER, not by name: two items can share a name (two 'beat-up bottles'), and the lines are made
         in the shelf's order, the stash's sells after them */
      var queue = ((st.open && st.stock[st.open]) || []).slice().concat(st.stash || []);
      Array.prototype.forEach.call(body.querySelectorAll('.act'), function (a) {
        var t = (a.querySelector('span') || a).textContent.replace(/^Sell your /, '');
        var at = -1; for (var i = 0; i < queue.length; i++) if (queue[i].name === t) { at = i; break; }
        if (at < 0) return;
        var it = queue.splice(at, 1)[0];
        if (a.querySelector('.bm-icon')) return;
        var ic = itemIcon(it, 40); ic.style.flex = '0 0 40px'; ic.style.marginRight = '8px'; ic.dataset.id = it.id; a.insertBefore(ic, a.firstChild);
      });
      /* RUN TWO's shop grids (THEIR SHELF, YOUR BAG, 5ba404c): the drawn icon takes the place of the placeholder mark.
         __EACH_SLOT_ITS_OWN_PICTURE__ (UI FIVE 11/22, VAMILY rule 474, Paolo 11/22: 'if I buy that one item then the UI of the slots gets
         fucked up. The icon will be the icon for something else... if I buy the most expensive item and there's something else I wanna
         buy that's the second most expensive item, it will still have the icon of that first item'). THE CAUSE: this painter took slot i
         as the i-th piece of the shop's raw list (S.stock[open], S.stash), true on 10/11 and false since the shelf stands dearest first
         (rule 452, __DEAREST_FIRST__) with a bought piece's place kept empty for the visit (shelfView), and the bag dearest first by what
         it fetches: so a shelf of armour wore other pieces' pictures from the start, and after a buy the raw list was one shorter while
         the shelf kept its gap, so every picture after it slid one place and the empty place wore the next piece's. NOW every slot is
         drawn from its OWN piece (the tile carries it: shopTile's __it), never by its place in a list: a buy, a sell, a re-sort or a
         restock rebuilds the tiles and each paints its own; an empty place paints nothing; a drawn icon of another piece is taken off */
      var dress = function (grid) {
        if (!grid) return;
        Array.prototype.forEach.call(grid.children, function (b) {
          var it = b.__it || null, old = b.querySelector('.bm-icon');
          if (!it || !it.id) { if (old) old.remove(); return; }   /* an empty place (a piece bought this visit): no picture */
          if (b.querySelector('img.pk')) { if (old) old.remove(); return; }   /* RUN TWO [the market in the pack's art] 10/11: his pack's own tile wins over the drawn icon */
          if (old && old.dataset.id === it.id) return; if (old) old.remove();
          var g = b.querySelector('i'); if (g) g.style.display = 'none';
          var ic = itemIcon(it, 30); ic.dataset.id = it.id; b.insertBefore(ic, b.firstChild);   /* 30 so the short name and the price still fit the slot */
        });
      };
      dress(document.getElementById('shelfgrid'));
      dress(document.getElementById('baggrid'));
    };
    try { new MutationObserver(paint).observe(body, { childList: true, subtree: true }); } catch (e) {}
    paint();
  }
  /* ======================================================================================================
     THE SIX ON THE MAP'S BAR, AND THE BAR ITSELF  (UI [six icons] + [the map's bar], 10/5/26)
     His fifth votes on THE SIX IN THE BAR: A, 'the icons could use work'. Rule 67a: ONE UI across map,
     settlement and fight. supplyIcon(kind) draws the six as small OBJECTS on a 10x10 grid (3 device pixels
     each: 30 px, the same 10 points the bar already gives them, so the bar still fits a 320 phone): an AA
     cell with its copper cap, a tin with its label, a first-aid box, three cartridges, a roll of tape, a
     water bottle; lit top-left, a hard outline, the family of the item icons. dressMapBar() dresses the bar
     and the speed pad in the materials (the cut cardboard, receipt tags for what is printed, glass for what
     is pressed or counted), applied by itself on the page that has #menubar (the city, the demo's map).
     ====================================================================================================== */
  var SUPPLY_URL = {};
  /* DIRECTION 11/2 [every icon through the rig]: the ten-by-ten grid was the 'five pixels by five pixels' icon. A supply the
     master rig has made is its render cut at 30 pixels (the 10 points these marks sit at, one art pixel to one phone pixel:
     slices/supply_icons/small/, tools/bohemia_direction_every_icon_through_the_rig_11_2_26.py); the grid is kept for NIGHTS */
  var SUPPLY_RIG = { batteries: 1, food: 1, water: 1, tape: 1, meds: 1, rounds: 1 };
  function supplyIcon(kind) {
    if (SUPPLY_RIG[kind]) return 'supply_icons/small/' + kind + '.png';
    if (SUPPLY_URL[kind]) return SUPPLY_URL[kind];
    var N = 10, G = []; for (var i = 0; i < N * N; i++) G.push(null);
    var put = function (x, y, m) { if (x >= 0 && y >= 0 && x < N && y < N) G[y * N + x] = m; };
    var rect = function (x, y, w, h, m) { for (var yy = y; yy < y + h; yy++) for (var xx = x; xx < x + w; xx++) put(xx, yy, m); };
    var C = { cell: [70, 74, 80], copper: [214, 140, 60], label: [200, 60, 40], tin: [176, 182, 186], paper: [232, 226, 210], red: [196, 40, 32],
      brass: [210, 168, 72], tip: [176, 104, 56], tape: [170, 176, 180], hole: null, blue: [92, 150, 196], cap: [230, 230, 236], green: [96, 160, 90] };
    switch (kind) {
      case 'batteries': rect(1, 3, 6, 4, 'cell'); rect(1, 3, 2, 4, 'green'); put(7, 4, 'copper'); put(7, 5, 'copper'); put(8, 4, 'copper'); put(8, 5, 'copper'); break;
      /* UI [the bottle next to the can] (rule 240): the can and the water bottle side by side, the bottle's neck clear */
      case 'food': rect(0, 3, 5, 6, 'tin'); rect(0, 5, 5, 2, 'label'); rect(0, 3, 5, 1, 'cap'); rect(6, 4, 3, 5, 'blue'); rect(6, 6, 3, 1, 'paper'); put(7, 3, 'blue'); put(7, 2, 'cap'); break;
      case 'meds': rect(1, 2, 8, 7, 'paper'); rect(4, 3, 2, 5, 'red'); rect(2, 4, 6, 2, 'red'); break;
      case 'rounds': for (var k = 0; k < 3; k++) { rect(1 + k * 3, 4, 2, 5, 'brass'); rect(1 + k * 3, 2, 2, 2, 'tip'); } break;
      /* THE TAPE RING IS DEAD (Paolo, his eleventh votes: 'it looks like someone is getting hung by a noose'; UI [icons at full
         pixels], 10/13): the slot keeps its place and its count and draws nothing until he votes FINAL on the pack's own tape roll
         (records/BOHEMIA_GRAVEYARD_UI_THE_TAPE_RING_10_13_26.md) */
      case 'tape': break;
      case 'water': rect(3, 3, 4, 6, 'blue'); rect(4, 1, 2, 2, 'cap'); rect(3, 5, 4, 1, 'paper'); break;
      /* the nights the batteries still feed the crew (UI [the ten changes], change 5): a moon, cut by the night it counts */
      case 'nights': rect(3, 1, 4, 1, 'paper'); rect(2, 2, 3, 1, 'paper'); rect(1, 3, 3, 4, 'paper'); rect(2, 7, 3, 1, 'paper'); rect(3, 8, 4, 1, 'paper');
        put(7, 7, 'paper'); put(6, 7, 'paper'); put(7, 2, 'paper'); break;
    }
    var get = function (x, y) { return (x < 0 || y < 0 || x >= N || y >= N) ? null : G[y * N + x]; };
    var S3 = 3, cv = document.createElement('canvas'); cv.width = cv.height = N * S3; var g = cv.getContext('2d', window.__PICTURES_ON_THE_GPU ? undefined : { willReadFrequently: true });
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var m = G[y * N + x];
      if (!m) { if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) { g.fillStyle = '#0c0805'; g.fillRect(x * S3, y * S3, S3, S3); } continue; }
      var c = C[m], f = 1; if (!get(x - 1, y) || !get(x, y - 1)) f = 1.25; else if (!get(x + 1, y) || !get(x, y + 1)) f = .7;
      g.fillStyle = 'rgb(' + Math.min(255, c[0] * f | 0) + ',' + Math.min(255, c[1] * f | 0) + ',' + Math.min(255, c[2] * f | 0) + ')'; g.fillRect(x * S3, y * S3, S3, S3);
    }
    SUPPLY_URL[kind] = cv.toDataURL('image/png');
    return SUPPLY_URL[kind];
  }
  var MAPBAR_CSS = ''
    /* the bar: a strip of the cut cardboard, its flutes along the foot where it meets the map */
    + 'html body #menubar{background:var(--bm-cardedge-up) bottom left/252px 10px repeat-x,linear-gradient(rgba(12,8,4,.45),rgba(12,8,4,.45)),#3a2c1e var(--bm-cardboard) 0 0/256px 100%;'
    +   'box-shadow:0 1px 0 #000}'
    /* what is printed (the hour, the place) on receipt tags in ink; the six counted on a pane of glass */
    + 'html body #barread .rd{color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;box-shadow:none;filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));border-radius:0}'
    + 'html body #barread .rd.six{color:#f2e4c6;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.18)}'
    + 'html body #barread .rd.six b{color:#f0c46a}'
    + 'html body #barread .sx img{width:10px;height:10px;display:block;image-rendering:pixelated}'
    + 'html body #barread .sx.none img{opacity:.55}'
    + 'html body #menubar #noteplate{color:#1f1710!important;background:#e2dac6 var(--bm-receipt) center/100% 100%!important;box-shadow:none!important;filter:drop-shadow(0 1px 0 rgba(0,0,0,.85))}'
    /* the speed pad: panes of cracked glass on a taped card, the speed you are at lit amber */
    + 'html body #speedpad{border-radius:2px;padding:8px 6px 6px;background:linear-gradient(rgba(12,8,4,.4),rgba(12,8,4,.4)),#3a2c1e var(--bm-cardboard) 0 0/256px 100%;filter:drop-shadow(0 1px 0 #000)}'
    + 'html body #speedpad::before{content:"";position:absolute;top:-6px;left:50%;width:56px;height:14px;margin-left:-28px;background:var(--bm-tape) center/100% 100%;transform:rotate(-2deg)}'
    + 'html body #speedpad .sp{border:1px solid #0d0a07;border-radius:2px;color:#f2e4c6;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.18);font-family:"BohemiaCasing",ui-sans-serif,sans-serif}'
    + 'html body #speedpad .sp.now{color:#120c06;background:linear-gradient(#f4cf7c,#d9a650);box-shadow:inset 0 1px 0 rgba(255,240,200,.6),inset 0 -2px 0 rgba(70,40,10,.55)}';
  function dressMapBar() {
    if (!document.getElementById('menubar') && !document.getElementById('speedpad')) return false;
    rootVars();
    if (!document.documentElement.style.getPropertyValue('--bm-cardedge-up')) {
      var up = kept('cardedge-up:' + seed, function () { var s0 = seed, e = cardedge(), f = canvas(e.width, e.height), fg = f.getContext('2d');
        fg.translate(0, e.height); fg.scale(1, -1); fg.drawImage(e, 0, 0);   /* the flutes face down, toward the map */
        return { url: 'url(' + f.toDataURL('image/png') + ')', seed: seed, from: s0 }; });
      seed = up.seed;   /* __A_PICTURE_IS_MADE_ONCE_A_SESSION__: made from the same seed, the same picture, the seed left where it would be */
      document.documentElement.style.setProperty('--bm-cardedge-up', up.url);
    }
    style('bm-mapbar', MAPBAR_CSS); style('bm-mode-44', MODE_44_CSS); return true;
  }
  /* ======================================================================================================
     THE TOP BAR, THE DAYS ONCE  (UI [the top bar, the days once], 10/22/26; rules 121(g) and 123: built into the
     game, no card). His NO on the three bars (10/19): 'How many times ur gonna show how many days?'. Every one said
     DAY 1 on its tag and '0 DAYS' beside the food, and the hour twice (the tag and the phone's own clock). The pick
     is B (his 10/19 'you could put so much things in the top of the screen', and his vote A on the six in one row)
     with every fact printed ONCE on the glass:
     - THE DAY once, on the left tag, beside a drawn sun or moon riding its arc by the hour (Battle Brothers' day
       dial). The hour's digits are the phone's clock only, which the city's bar already keeps in step.
     - THE FOOD a count, never days: the day eats one (BohemiaPurse 'day:ate'), so the count IS the days and the
       word is not printed a second time; on a red-inked receipt chip under three.
     - THE CREW: the drawn man, how many of the cap, a tick of health a man. A readout (the crew button is RUN TWO's).
     - THE STORES: batteries, food, meds, rounds, water on one pane of glass (tape stays dead, his eleventh votes);
       a store the game does not count is a dash, never an invented zero. Then where you are.
     - THE GEAR and NOTES at the right end. NOTES is the city's own button MOVED, its handler kept; the gear is a tag
       that presses the shell's own gear, and the shell's floating copy steps aside while this one is on the glass.
     Upright two rows (the reads under the presses); on its side one row. IN THE FIGHT THE TOP GOES (his 10/19:
     'during combat it doesn't go away'): the round, the turn order and AUTO ride the bottom bar's top edge, moved,
     never cloned, and the board runs to the top of the glass (the fight's hudEdges() reads TOPH 0 by itself).
     No gradient, glow, blur or soft shadow (rule 114 D10): the light is in the pixels.
     ====================================================================================================== */
  var TB = { built: false, man: '', gear: '' };
  function tbDark(c, a) { var d = canvas(c.width, c.height); var g = d.getContext('2d');   /* made to be encoded: on the CPU (PLUMBER 8) */
    g.drawImage(c, 0, 0); g.fillStyle = 'rgba(12,8,4,' + a + ')'; g.fillRect(0, 0, d.width, d.height); return d; }
  function tbDots(P, S, ink) { var cv = canvas(P[0].length * S, P.length * S); var g = cv.getContext('2d');   /* made to be encoded: on the CPU (PLUMBER 8) */
    for (var y = 0; y < P.length; y++) for (var x = 0; x < P[y].length; x++) { var k = P[y][x]; if (ink[k]) { g.fillStyle = ink[k]; g.fillRect(x * S, y * S, S, S); } }
    return cv.toDataURL('image/png'); }
  /* the man (the crew) and the gear, 10 dots at 2 px, in the receipt's ink, lit top-left */
  var TB_MAN = ['...aa.....', '..aaaa....', '..aabb....', '...bb.....', '.aaabbb...', 'a.abbb.b..', 'a.abbb.b..', '..b..b....', '..b..b....', '.bb..bb...'];
  var TB_GEAR = ['....aa....', '..a.aa.b..', '.aaaabbbb.', '..aa..bb..', 'aaa....bbb', 'aab....bbb', '..ab..bb..', '.abbbbbbb.', '..b.bb.b..', '....bb....'];
  /* the sun or the moon of the hour on its arc over a horizon, 18 x 11 dots at 2 px: the sun climbs from 06:00 and
     sets at 19:00, the moon crosses the night; whole above the horizon at either end, a hard ink ring so it reads on paper */
  function tbDial(min) {
    var h = (((min || 0) / 60) % 24 + 24) % 24, sun = h >= 6 && h < 19, t = sun ? (h - 6) / 13 : ((h - 19 + 24) % 24) / 11,
      NX = 18, NY = 11, S = 2, cx = 8.5, cy = 7.2, rx = 6, ry = 4.6, a = Math.PI * (1 - t), bx = cx + rx * Math.cos(a), by = cy - ry * Math.sin(a);
    /* PLUMBER 7, 11/7/26 (rule 418(c)): the bar repaints every half second and this made a new picture and a PNG of it each time
       (where a GPU draws the canvas, toDataURL is a read-back and an encode: 1.7 s of an 8 s reading on the phone-shaped CPU); the
       dots are worked out first and the same dots are the same PNG, kept */
    var cs = [], key = '';
    for (var y = 0; y < NY; y++) for (var x = 0; x < NX; x++) {
      var dx = x - bx, dy = y - by, d = Math.sqrt(dx * dx + dy * dy), ex = (x - cx) / rx, ey = (y - cy) / ry,
        arc = Math.abs(Math.sqrt(ex * ex + ey * ey) - 1) * ry, c = null;
      if (y === NY - 1) c = '#3a2e20';
      else if (d < 2.3) {
        var bite = !sun && Math.sqrt((dx - 1.3) * (dx - 1.3) + (dy + 0.9) * (dy + 0.9)) < 1.7;
        c = bite ? '#1f1710' : (sun ? (dx + dy < -0.8 ? '#ffe7a6' : '#e8a43e') : (dx + dy < -0.8 ? '#f6f0dc' : '#b9b2a0'));
      } else if (d < 3.2) c = '#1f1710';
      else if (y <= cy && arc < 0.5 && (x + y) % 2 === 0) c = '#8a7658';
      cs.push(c); key += (c || '.');
    }
    var DK = tbDial.kept || (tbDial.kept = new Map()); if (DK.has(key)) return DK.get(key);
    var cv = document.createElement('canvas'); cv.width = NX * S; cv.height = NY * S; var g = cv.getContext('2d', { willReadFrequently: true });   /* a picture made to be encoded: kept off the GPU, so the PNG never waits on it */
    for (var i = 0; i < cs.length; i++) if (cs[i]) { g.fillStyle = cs[i]; g.fillRect((i % NX) * S, Math.floor(i / NX) * S, S, S); }
    var url = cv.toDataURL('image/png'); if (DK.size > 400) DK.clear(); DK.set(key, url);
    return url;
  }
  /* UI [the ten changes] (10/24): the state of the moments the bar and the voice carry (filled in THE TEN CHANGES below) */
  var TEN = { count: null };
  /* every fact asked of the game, nothing kept here; null where the game knows nothing (the 10/19 lay's reads) */
  function tbFacts() {
    var f = { day: null, min: null, batteries: null, food: null, perDay: 1, crew: null, cap: null, place: null, six: {}, supplies: {}, eat: null };
    try { f.supplies = supplyCounts(); } catch (_e) {}
    try { var B0 = window.__BILL; if (B0 && B0.crew > 0) f.eat = B0.crew | 0; } catch (_e) {}   /* a man eats one a day: the crew the bill feeds */
    try { f.day = T.day | 0; f.min = T.min | 0; } catch (_e) {}
    try { var pb = purseBalances(); if (typeof pb.electricity === 'number') f.batteries = pb.electricity; if (typeof pb.resources === 'number') f.food = pb.resources; } catch (_e) {}
    /* UI [no tile name on the bar] (rule 262(a), Paolo 10/26: 'on the top of the UI I don't need to see that I'm on a freeway...
       the character sees it visually'): the ground he stands on is kept for the code (f.ground) and never written on the bar;
       the bar names a place only where it is one (a town's name, CAMP) */
    try { var t = om.at(city.x, city.y); f.ground = (t && t.district) ? String(t.district).toUpperCase() : null; } catch (_e) {}
    try { var R = window.__BAR_READ; if (R && R.six) f.six = R.six; } catch (_e) {}
    try { var p = window.parent.BOH_START && window.parent.BOH_START.picks(); if (p && p.company) {
      f.cap = p.roster || p.cap || null;   /* RUN TWO, EYES [eyes: one company number] (rule 150): the company's room, the crew screen's and the door's number; the fight's 12 is named on those two */
      f.crew = p.company.map(function (m) { return (typeof m.hp === 'number' && typeof m.hpMax === 'number' && m.hpMax > 0) ? m.hp / m.hpMax : 1; }); } } catch (_e) {}
    /* UI [the ten changes], change 5 (rule 133, TUNING's ONE BILL IN DAYS): the bill is the map's (RUN 10/23, window.__BILL):
       the crew it feeds is the crew (a man who walked is gone from the count), and the nights the batteries cover is the
       second number. A man the fight laid up (the crew screen's bohemia.climb.v1) is a red tick until he is back. */
    try { var B = window.__BILL; if (B && typeof B.crew === 'number') {
      f.days = typeof B.daysLeft === 'number' ? B.daysLeft : null; f.red = !!B.red;
      var n = Math.max(1, B.crew | 0), c = f.crew || [], out = [];
      for (var i = 0; i < n; i++) out.push(i < c.length ? c[i] : 1);
      f.crew = out; } } catch (_e) {}
    try { var cl = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}') || {}, men = (window.CREW_DEFS && CREW_DEFS.men) || [];
      if (f.crew) f.crew = f.crew.map(function (hp, i) { var m = men[i] && cl[men[i].name]; return (m && m.hurt && m.hurt.days > 0) ? Math.min(hp, 0.2) : hp; }); } catch (_e) {}
    /* the figure never jumps (change 6): mid-count it is the count; a change not yet counted shows what was there */
    if (TEN.count) { var __gv = tenGlideAt(TEN.count); f.batteries = __gv != null ? __gv : TEN.count.shown; } else if (TEN.armed && TEN.last != null) f.batteries = TEN.last;   /* SMOOTH TWO: mid-count, the figure where the glide has it (never a step back) */
    try { if (f.days != null && window.__BILL.perNight > 0 && typeof f.batteries === 'number') f.days = Math.floor(f.batteries / __BILL.perNight); } catch (_e) {}   /* the nights walk with the figure */
    return f;
  }
  var TOPBAR_CSS = ''
    + 'html body #menubar.bmtb>:not(#bmtb),html body .bmhost>:not(#bmtb){display:none!important}'
    + 'html body #menubar.bmtb,html body .bmhost{display:block!important;height:auto!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;'
    +   'background:var(--bm-cardedge-up) bottom left/252px 10px repeat-x,#2a2016 var(--bm-cardboard-dk) 0 0/256px 100%!important;box-shadow:0 1px 0 #000!important}'
    /* ONE HUD (rule 190): the fight's top is the bar, the whole width at the top of the glass on every screen class */
    + 'html body #top.bmhost{position:fixed!important;left:0!important;right:0!important;top:0!important;width:auto!important;transform:none!important;z-index:6!important;border-radius:0!important}'
    /* the town is laid under the map's bar; the phone stands over it where it stands on the map; the company screen and
       the notes are the whole glass, the same as from the map */
    + 'html.bm-town body #settleFrame{top:var(--bm-hud-h,0px)!important;height:calc(100% - var(--bm-hud-h,0px))!important}'
    /* UI [no phone in the town] (rule 211, Paolo 10/26: 'the phone on the settlement screen is so ugly... it's covering up other
       buttons'; EYES line 132: the town's LEAVE and the sheet's X sat under the phone's held jobs and a tap on LEAVE dropped a
       job): the old phone never shows in a town (at camp it stays: no town there, the feed runs on it); the jobs and DROP live
       on the town's board. UI TWO's corner phone (rules 212,
       213: one phone, one place, on every screen) marks itself data-phone="corner" and is let through */
    + 'html.bm-town:not(.bm-camp) body #cityfeed:not([data-phone="corner"]){display:none!important}'
    + 'html.bm-town body #notewrap{z-index:70!important}'
    + 'html.bm-town.bm-town-crew body #settleFrame{top:0!important;height:100%!important;z-index:90!important}'
    + '#bmtb{display:flex;flex-direction:column;gap:5px;box-sizing:border-box;padding:max(6px,env(safe-area-inset-top)) 8px 13px;font-family:"BohemiaCasing",ui-sans-serif,sans-serif}'
    /* ONE HUD: what the map's page gives the bar by inheritance (its line, its chips' tracking) the bar says itself, so the
       same bar built in the fight's page is the same to the pixel */
    + '#bmtb{line-height:1.4;font-weight:700;font-size:10px;letter-spacing:.4px;color:#e7d8bb;-webkit-text-size-adjust:100%;text-size-adjust:100%}'
    + 'html body .bmhost:not(#menubar) #bmtb #noteplate{letter-spacing:var(--skin-chiptrack,.4px)!important}'
    /* where you are: upright, in the presses' row (the glass is full of the six); on its side and wide, at the glass's end */
    + '#bmtb .r1 .wh{display:flex;align-items:center;flex:1 1 auto;min-width:0;height:44px;padding:0 2px 0 4px;box-sizing:border-box;overflow:hidden;'
    +   'font-size:10px;letter-spacing:.6px;line-height:1.15;color:#f2e4c6;text-shadow:0 1px 0 #000;font-weight:400}'
    + '#bmtb .r1 .wh span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}'
    + '#bmtb .r1 .wh:empty{display:none} #bmtb .r1 .wh:not(:empty)+.sp{display:none}'
    + '#bmtb .r2 .where{display:none}'
    + '@media (orientation:landscape) and (max-height:500px),(min-width:700px){#bmtb .r1 .wh{display:none!important} #bmtb .r2 .where{display:inline-block} #bmtb .r1 .sp{display:none}}'
    + '#bmtb .r{display:flex;align-items:center;gap:6px;min-width:0}'
    + '#bmtb .sp{flex:1 1 auto}'
    /* printed things are receipt tags in ink; pressed things are the same tag, 44 points */
    + '#bmtb .t,html body #menubar #bmtb #notebtn,html body #bmtb #notebtn{display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;min-height:44px;padding:0 9px;color:#1f1710;'
    +   'background:#e2dac6 var(--bm-receipt) center/100% 100%;border:0;border-radius:0;box-shadow:0 1px 0 #000;font-size:12px;letter-spacing:.8px;line-height:1;white-space:nowrap;margin:0;flex:0 0 auto}'
    + '#bmtb .t img{display:block;image-rendering:pixelated}'
    + '#bmtb .t.day b{font-weight:normal;font-size:15px;letter-spacing:1px}'
    + '#bmtb .t.crew b{font-weight:normal;font-size:14px} #bmtb .t.crew em{font-style:normal;font-size:10px}'
    + '#bmtb .t.crew{cursor:pointer;-webkit-tap-highlight-color:transparent;padding-left:6px} #bmtb .t.crew img.me{image-rendering:auto;box-shadow:0 0 0 1px #1f1710,1px 1px 0 1px rgba(10,6,3,.5);background:#2a2016}'
    + '#bmtb .t.gear{width:44px;padding:0;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + 'html body #menubar #bmtb #notebtn,html body #bmtb #notebtn{cursor:pointer;min-width:44px;justify-content:center;font-size:12px;-webkit-tap-highlight-color:transparent}'
    /* RULE 357 (a), Paolo 11/3: 'remove the Notes button from everywhere, I don't use it, no one uses it': the bar's NOTES is gone on the
       map, in the fight and on the spoils (still built, off the glass, so nothing that held it breaks; nothing presses it) */
    + 'html body #menubar #bmtb #notebtn,html body #bmtb #notebtn,html body #notebtn{display:none!important}'
    + 'html body #menubar #bmtb #noteplate,html body #bmtb #noteplate{display:inline;padding:0!important;font-family:inherit;font-size:12px;letter-spacing:.8px;color:#1f1710!important;background:none!important;filter:none!important;box-shadow:none!important}'
    + 'html body #menubar #bmtb #notebtn.on,html body #bmtb #notebtn.on{background:#e8bb62;box-shadow:inset 0 1px 0 #ffe2a0,inset 0 -2px 0 #8a5a1c,0 1px 0 #000}'
    + '#bmtb .ticks{display:inline-flex;gap:2px;align-items:flex-end;height:14px}'
    + '#bmtb .ticks i{display:block;position:relative;width:4px;height:14px;background:#b9ad92;box-shadow:inset 0 -1px 0 #6e6250}'
    + '#bmtb .ticks i b{position:absolute;left:0;bottom:0;display:block;width:4px;background:#2f6b2a}'
    + '#bmtb .ticks i.hurt b{background:#9a5a12} #bmtb .ticks i.bad b{background:#8a1a0c}'
    + '#bmtb .s.clout{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:0;white-space:nowrap;line-height:1} #bmtb .s.clout i{font-style:normal;font-size:9px;letter-spacing:.5px;opacity:.8;display:block} #bmtb .s.clout b{display:block}'   /* JOBS 11/21 __CLOUT_ON_THE_BAR__ */
    /* JOBS 2 11/22 __CLOUT_IS_FOLLOWERS__ (rule 470(b)): the word is FOLLOWERS, nine letters where CLOUT had five, so its label sits a
       hair tighter; the number flickers like a tape counter for a second when it moves (a fight won, a job done, a day gone), no '+N' */
    + '#bmtb .s.clout.fol i{font-size:7.5px;letter-spacing:0} @media (max-width:480px){#bmtb .g:has(.s.clout.fol){gap:7px}}'
    + '@media (max-width:379px){#bmtb .g:has(.s.clout.fol){gap:4px;padding-left:5px} #bmtb .s.clout.fol i{font-size:7px}} @media (max-width:359px){#bmtb .g:has(.s.clout.fol){gap:3px} #bmtb .s.clout.fol i{font-size:6.5px} #bmtb .s.clout.fol b{font-size:13px}}'   /* measured upright: 390 wide, the chip 9 px inside the glass with 3-figure food and the batteries counting down (at gap 10 and 8 px it ran 10 px off); at 375, 360 and 320 (UI's small icons under 360) with a 4-figure purse and 4,000 followers, each inside */
    + '#bmtb .s.clout.up b,#bmtb .s.clout.down b{animation:bmFolFlick 1.1s steps(1,end) 1}'
    + '#bmtb .s.clout.up b{color:#f3e2a8} #bmtb .s.clout.down b{color:#c98a6a}'
    + '@keyframes bmFolFlick{0%{opacity:1}12%{opacity:.2}24%{opacity:1}36%{opacity:.35}48%{opacity:1}60%{opacity:.6}72%{opacity:1}}'
    /* what you have and where, on one pane of glass darkened in its own pixels */
    + '#bmtb .g{display:flex;align-items:center;gap:10px;box-sizing:border-box;min-height:32px;padding:0 8px;background:#16130f var(--bm-glass-dk) center/cover;'
    +   'box-shadow:inset 0 1px 0 rgba(255,236,200,.18),0 1px 0 #000;border:1px solid #0d0a07;border-radius:0;flex:1 1 auto;min-width:0}'
    + '#bmtb .s{display:inline-flex;align-items:center;gap:4px;color:var(--u-osd,#f4f3ec);text-shadow:var(--u-osd-shadow);font-size:14px;white-space:nowrap;flex:0 0 auto}'
    + '#bmtb .s img{display:block;width:20px;height:20px;image-rendering:pixelated;filter:var(--u-grade)}'   /* THE TAPE: the camera's white with its edge; the props worn like a tape */
    /* the six are his pack's props, whole, in a 32-point box (96 phone pixels: the pack's own floor, rule 105) */
    + '#bmtb .s.six img{width:32px;height:32px;object-fit:contain;image-rendering:pixelated} #bmtb .g{min-height:40px}'
    /* UI [the bottle next to the can] (rule 240): food is the can and the water bottle side by side, 125 by 96, so its box is wider */
    + '#bmtb .s.six[data-f=food] img{width:42px}'
    + '#bmtb .s.six i.hold{display:none;font-style:normal;font-size:10px;letter-spacing:.8px;color:#ddd2b8;margin-left:2px} #bmtb .g.held .s.six i.hold{display:inline}'
    + '@media (max-width:359px){#bmtb .s.six img{width:26px;height:26px} #bmtb .s.six[data-f=food] img{width:34px} #bmtb .g{gap:6px}}'
    /* COORDINATOR 12/13 (ask row 1147; standing screen law 17; Paolo on his laptop: 'the top bar doesn't go all the way to the right'):
       on a wide screen the readouts sat in the left 400 px of a 1904 px bar with nothing until the clock. From 1000 px wide they are
       bigger and spread across the whole bar, the clock still last on the right; a phone (upright 390, sideways 844) does not change. */
    + '@media (min-width:1000px){html body #bmtb .g{justify-content:space-between;gap:18px;padding:0 20px} html body #bmtb .s{font-size:18px} html body #bmtb .s.six img{width:38px;height:38px} html body #bmtb .s.six[data-f=food] img{width:50px} html body #bmtb .s.clout.fol i{font-size:9px} html body #bmtb .g > .s.clk{margin-left:0!important}}'
    + '#bmtb .s b{font-weight:normal} #bmtb .s.none b{color:var(--u-osd-2,#ddd2b8)} #bmtb .s.none img{opacity:.6}'
    + '#bmtb .s b.low{color:#fff;padding:3px 5px;background:var(--u-tape-warnplate,#c92a1a);box-shadow:0 1px 0 #000}'   /* THE TAPE: the red plate, white letters */
    + '#bmtb .where{flex:0 1 auto;min-width:0;margin-left:auto;overflow:hidden;white-space:nowrap;font-size:11px;letter-spacing:1px;color:var(--u-osd,#f2e4c6)}'
    /* the two numbers (change 5): the batteries big, the nights beside them with the word, so a stranger reads 'nights left' */
    + '#bmtb .s.bats b{font-size:16px;min-width:3ch} #bmtb .s.days b{font-size:16px} #bmtb .s.days i{font-style:normal;font-size:10px;letter-spacing:.8px;color:var(--u-osd-2,#ddd2b8);margin-left:2px}'
    + '#bmtb .s.days.red i{color:var(--u-osd-red,#ff9a7e)}'
    /* the days on hold (rule 151(a)): the nights are off the glass until the pane is held (hovered with a mouse) */
    + '#bmtb .s.days.hold{display:none} #bmtb .g.held .s.days.hold{display:inline-flex}'
    + '#bmtb .g{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'
    + '#bmtb .g.held{box-shadow:inset 0 1px 0 rgba(255,236,200,.18),inset 0 0 0 1px #f0c47e,0 1px 0 #000}'
    /* a win counting up where the number lives (change 6): the figure lit amber on the beat while it climbs */
    + '#bmtb .s.bats.counting b{color:#120c06;text-shadow:var(--u-osd-ink-ghost);padding:2px 5px;background:#e8bb62;box-shadow:inset 0 1px 0 #ffe2a0,inset 0 -2px 0 #8a5a1c,0 1px 0 #000}'
    + '#bmtb .s.bats.counting.down b{background:#d98a6e;box-shadow:inset 0 1px 0 #f6c2a8,inset 0 -2px 0 #6e2a12,0 1px 0 #000}'
    /* __A_SUPPLY_LANDS_ON_THE_BAR__ (ECONOMY THREE 11/26): the same plate on any supply that moved, laid around the figure (its
       padding given back by a margin) so the bar does not grow */
    + '#bmtb .s.six.up:not(.bats) b,#bmtb .s.six.down:not(.bats) b{padding:2px 5px;margin:-2px -5px;color:#120c06;text-shadow:var(--u-osd-ink-ghost);background:#e8bb62;box-shadow:inset 0 1px 0 #ffe2a0,inset 0 -2px 0 #8a5a1c,0 1px 0 #000}'
    + '#bmtb .s.six.down:not(.bats) b{background:#d98a6e;box-shadow:inset 0 1px 0 #f6c2a8,inset 0 -2px 0 #6e2a12,0 1px 0 #000}'
    + '@media (max-width:359px){#bmtb .s.days i{display:none}}'
    /* CAMP EIGHT (rule 564(c)): each supply's days, small under its count, inside the pane's own height (the pane does not grow); red and
       a slow pulse, a red glow that comes and goes (two beats of 120, the words never dim) under the red line and at zero; still for a phone that asks for no motion */
    + '#bmtb .s.six{position:relative} #bmtb .s.six i.dl{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:1px;font-style:normal;font-size:7.5px;line-height:1;letter-spacing:.3px;color:var(--u-osd-2,#ddd2b8);white-space:nowrap;pointer-events:none}'
    + '#bmtb .s.six i.dl.low{color:var(--u-osd-red,#ff8a6a)} #bmtb .s.six.warn i.dl,#bmtb .s.six.warn b.low{animation:bmLowPulse 1s ease-in-out infinite}'
    + '#bmtb .g.held .s.six i.dl{visibility:hidden}'
    + '@keyframes bmLowPulse{0%,100%{filter:none}50%{filter:drop-shadow(0 0 3px #ff2a10) drop-shadow(0 0 1px #ff6a40)}} @media (prefers-reduced-motion:reduce){#bmtb .s.six.warn i.dl,#bmtb .s.six.warn b.low{animation:none}}'
    /* a phone under 360 points keeps every fact and drops only the cap's '/12' */
    + '@media (max-width:359px){#bmtb .t.crew em{display:none} #bmtb .g{gap:7px}}'
    /* on its side, and on any screen 700 wide (a tablet, a computer): one row, the reads between the day and the crew */
    + '@media (orientation:landscape) and (max-height:500px),(min-width:700px){#bmtb{flex-direction:row;align-items:center;gap:6px;padding:max(4px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) 12px max(8px,env(safe-area-inset-left))}'
    +   '#bmtb .r{display:contents} #bmtb .r1 .day{order:1} #bmtb .g{order:2;min-height:44px} #bmtb .r1 .crew{order:3} #bmtb .r1 .sp{display:none} #bmtb .r1 .x{order:4}'
    +   '#bmtb .r1 .gear{order:5} html body #menubar #bmtb #notebtn,html body #bmtb #notebtn{order:6}}'
    /* the shell's own floating gear steps aside while the bar's gear is on the glass (set from the city frame) */
    /* ==== __THE_TOP_IS_ONLY_RESOURCES__ (UI 7, rule 368, Paolo 11/3: 'The sun in the top left corner. I hate the time... I don't
       like that we have two crew visuals... the only thing that really should be at the top of the screen, UI wise, is the
       resources. Do you wanna look at the time? Look at your phone. If you wanna look at the crew, look at your phone').
       MEASURED FIRST (the demo at a5e7eaa6, 390 x 844): the band was 108 points tall and carried four things: the DAY plate with
       the sun's arc, the crew plate (his face, 3/20, the blood ticks), the place's name, and the resources' pane. The phone already
       said the place on its first line and had CREW: two crew buttons on one glass.
       NOW the band is the resources' pane and nothing else, on the map, in a town, at camp and on the fight's screens after it
       (every one of them builds this same bar). The day plate, the crew plate and the place stay in the page, off the glass: the
       phone's CREW presses that very crew tag (one handler, rule 286(b)) and the phone reads the place from it; the day and the
       hour are the phone's first line (bohemia_phone.js, __THE_DAY_ON_THE_PHONE__). The presses' row is gone for good: the gear (the
       one press left on the bar, and only while no phone is up to carry SETTINGS) stands at the end of the resources' row, so the band
       is one height from its first frame (measured: a band that shrank when the phone came up left the map a 49-point strip at its
       foot, and telling the map to re-fit mid-walk is a resize nobody asked for). Gate: gates/the_top_is_only_resources_gate.js. */
    + '#bmtb .t.day,#bmtb .t.crew,#bmtb .r1 .wh,#bmtb .where{display:none!important}'
    + '#bmtb .r1{display:none!important}'
    + '#bmtb .r2 .t.gear{flex:0 0 44px;margin-left:2px} #bmtb .r2 .g{min-height:44px}'   /* the pane as tall as the gear: one height with the gear or without (measured: 4 points of strip when the phone took the gear) */
    + '@media (orientation:landscape) and (max-height:500px),(min-width:700px){#bmtb .r2 .gear{order:5}}'
    /* __THE_CLOCK_UP_TOP__ (UI FIVE 11/27, rule 487): the clock at the resources' pane's right end; upright on a phone the six's pictures
       a size smaller and the gaps tighter, so the day and the hour fit beside them on the one row (the band keeps its one height) */
    + '#bmtb .s.clk{margin-left:auto;gap:5px;color:var(--u-osd,#f4e8cc)}'
    + '#bmtb .s.clk img.dial{width:30px;height:18px;image-rendering:pixelated}'
    + '#bmtb .s.clk .ct{display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:center;line-height:1;gap:1px}'
    + '#bmtb .s.clk .ct i{font-style:normal;font-size:9px;letter-spacing:.6px;color:var(--u-osd-2,#ddd2b8);white-space:nowrap}'
    + '#bmtb .s.clk .ct b{font-size:16px;letter-spacing:.5px;color:var(--u-osd,#ffd98a)}'
    + '#bmtb .s.clk.night .ct b{color:var(--u-osd-night,#b9c8e6)}'
    + '@media (orientation:portrait) and (max-width:480px){#bmtb .s.six img{width:24px;height:24px} #bmtb .s.six[data-f=food] img{width:32px}'
    +   ' #bmtb .g,#bmtb .g:has(.s.clout.fol){gap:4px;padding-left:6px;padding-right:6px} #bmtb .s.six{gap:2px} #bmtb .s.clk img.dial{width:26px;height:16px} #bmtb .s.clk{gap:3px}}'
    /* ==== end __THE_TOP_IS_ONLY_RESOURCES__ ==== */
    /* ==== THE TAPE ON THE BAR (UI FIFTEEN 12/8, VAMILY rule 597(c)(f); records/BOHEMIA_UI_FIFTEEN_ALL_THE_UI_IS_A_VHS_TAPE_12_8_26.md).
       The board and the pane are the tape's picture (the kit, from THE STANDARD); every count is the camera's white with its edge; the
       props graded; the clock the camcorder's stamp with the deck's mark before DAY (REC while the clock runs, PAUSE while it stands);
       a count that changes tears once (0.42 s); a tracking line rolls down the bar now and then (tapeRoll, below). ==== */
    + '#bmtb{position:relative}'
    + '#bmtb .s.six.up b,#bmtb .s.six.down b{animation:u-tape-tear .42s steps(1,end) 1}'
    + '#bmtb .s.clout.up b,#bmtb .s.clout.down b{animation:u-tape-tear .42s steps(1,end) 1,bmFolFlick 1.1s steps(1,end) 1}'
    + '#bmtb .s.clout i{color:var(--u-osd-2,#ddd2b8);opacity:1}'
    + '';
  var TB_SHELL_CSS = 'html.bm-gear-in-bar #gearbtn{display:none!important}';
  /* EYES [eyes: mode button] (E23's driven crawl, records/BOHEMIA_EYES_E23_ROUND_2_A_DRIVEN_CRAWL_FINDS_THE_MODE_BUTTON_AT_40_9_27_26.md):
     the round DROP IN button is 44.4% of the pad's box, and the pad at half size made it 40 x 40, four points under the thumb's
     floor. It keeps its share and never goes under 44 (on the demo's map the pad is off, rule 38b; the workshop still walks) */
  var MODE_44_CSS = 'html body #nav #mode{min-width:44px!important;min-height:44px!important}';
  /* THE SIX (UI [the PC playtest: the UI's part] (2)): ECONOMY's order, his pack's props, and the one reader of their counts */
  var SIX = ['batteries', 'food', 'water', 'tape', 'meds', 'rounds'];
  function packIcon(k) { return 'supply_icons/' + k + '.png'; }
  function supplyCounts() {
    var out = {}, P = window.BohemiaPurse, pu = null, cur = (P && P.CURRENCIES) || [], B = window.BOH_SUPPLIES;
    try { pu = typeof purseGet === 'function' ? purseGet() : null; } catch (e) {}
    try { if (typeof B === 'function') B = B(); } catch (e) { B = null; }
    if (!B) { try { B = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || 'null'); } catch (e) { B = null; } }   /* RUN TWO __THE_WAGON__: the company's counts, seeded at the door (engine/bohemia_origin_start.js), the same in every frame */
    SIX.forEach(function (k) {
      if (k === 'batteries') return;
      if (k === 'water') return;   /* RUN TWO __FOOD_AND_WATER_ARE_ONE__ (rule 209): water is in FOOD's one count; no screen shows water alone (the can with the bottle behind it is yours, NOTE) */
      var n = null;
      try { if (pu && cur.indexOf(k) >= 0) n = P.balance(pu, k); } catch (e) {}
      if (typeof n !== 'number' && B && typeof B[k] === 'number') n = B[k];
      if (typeof n === 'number' && isFinite(n)) out[k] = Math.max(0, Math.floor(n));
    });
    return out;
  }
  /* ONE HUD (rule 190): the bar's three parts, made once, from the MAP's facts, as the HTML every screen lays in its own bar.
     over: what a screen over the map knows better than the map (the town's own name and the purse it is spending) */
  var FOL = { n: null, dir: '', at: 0 };   /* JOBS 2 __CLOUT_IS_FOLLOWERS__: the last count the bar drew, and when it last moved */
  /* ECONOMY THREE 11/26 __A_SUPPLY_LANDS_ON_THE_BAR__ (rule 482: 'a fight's spoils counted on the bar'). MEASURED on the demo, a road
     fight won and LOOT ALL: the batteries climbed 290, 291, 292 lit amber on the beat (THE COUNT, below), but the tape went 40 to 41
     with nothing to say it moved, and so did rounds, food and meds bought at a stall or eaten at nightfall. NOW a supply's figure
     that moves lights for two beats, the batteries' own plate (amber up, rust down), drawn around the number so the bar keeps its
     exact size (nothing on the glass moves). The first count a page draws never lights (no moment, just the start). */
  var SUPMV = {};
  function supMove(k, n) { var m = SUPMV[k] || (SUPMV[k] = { n: null, dir: '', at: 0 }), now = Date.now();
    if (m.n != null && n !== m.n) { m.dir = n > m.n ? ' up' : ' down'; m.at = now; } m.n = n; return m.dir && now - m.at < 1000 ? m.dir : ''; }
  function hudParts(over) {
    var f = tbFacts(); over = over || {};
    if (over.place) f.place = hudEsc(over.place);
    if (typeof over.batteries === 'number' && isFinite(over.batteries)) f.batteries = Math.max(0, Math.floor(over.batteries));
    var day ='<img alt="" width="36" height="22" style="width:36px;height:22px" src="' + tbDial(f.min) + '"><b>' + ((typeof KEYS !== 'undefined' && KEYS.savedAt && performance.now() - KEYS.savedAt < 1500) ? 'SAVED' : 'DAY ' + (f.day == null ? '–' : f.day)) + '</b>';   /* F5 (__BATTLE_BROTHERS_KEYS__) says it once where the day is */
    /* UI [portrait menu] (rule 44b, Paolo 9/29: 'the portrait button that used to be the action button could be the character
       menu'): the crew tag wears HIS face (PORTRAIT's 'you', the crew screen's own) and is the door to his company */
    /* RUN THREE [make your main guy] (rule 263(b)): HIS face is the man he made before the game began (bohemia.main.v1) */
    var mine = 'you'; try { var mm = JSON.parse(localStorage.getItem('bohemia.main.v1') || 'null'); if (mm && mm.look) mine = mm.look; } catch (_e) {}
    var me = null; try { var CF = window.BohemiaCrewFaces; me = CF && CF.has(mine) ? CF.src(mine, 'rest', 64) : CF && CF.has('you') ? CF.src('you', 'rest', 64) : null; } catch (_e) {}
    var crew = me ? '<img class="me" alt="YOUR COMPANY" width="30" height="30" style="width:30px;height:30px" src="' + me + '">'
      : '<img alt="CREW" width="20" height="20" style="width:20px;height:20px" src="' + TB.man + '">';
    if (f.crew) {
      crew += '<b>' + f.crew.length + (f.cap ? '<em>/' + f.cap + '</em>' : '') + '</b><span class="ticks">';
      f.crew.forEach(function (hp) { var px = Math.max(2, Math.round(14 * hp)); crew += '<i class="' + (hp >= 0.66 ? '' : (hp >= 0.33 ? 'hurt' : 'bad')) + '"><b style="height:' + px + 'px"></b></i>'; });
      crew += '</span>';
    } else crew += '<b>–</b>';
    /* UI [the ten changes], change 5 (rule 133; TUNING: 'the bar shows two numbers, not five'): the batteries, and the
       nights they still feed the crew, said as NIGHTS: the bill is paid at nightfall, and his NO on the 10/19 bars ('How many
       times ur gonna show how many days?') keeps DAY on the bar once. The stall's food, meds and rounds are bought where they are sold; the bill is one
       number in batteries, so the three dashes and the food chip are off the bar. Until the map's bill is read (a page
       without it) the bar keeps the five it had. */
    /* UI [the days on hold] (rule 151(a), Paolo 10/24: 'it shouldn't show me how many days are left on the front; if I hold,
       or if this was a mouse and I hover over the batteries, then it displays how many days I have left to fund my crew';
       amends change 5's two numbers): the glass carries the batteries ONLY. The nights they feed the crew are in the same
       pane, shown only while a finger holds it (a mouse hovers it) and gone when let go. At the bill's red line the
       batteries themselves wear the red tag, so the warning is never only behind a hold. */
    /* UI [the PC playtest: the UI's part] (2) (rule 164 item 2, Paolo 10/24 on his PC: 'we have four different currencies in
       this game, you're only showing batteries, it's insane'; ECONOMY's six, records/BOHEMIA_ECONOMY_DAY_80_HOW_MANY_CURRENCIES_
       HIS_FOUR_ARE_BATTLE_BROTHERS_FOUR_AND_THE_GAME_COUNTS_ONE_10_25_26.md section 3): the glass carries THE SIX, left to right
       BATTERIES, FOOD, WATER, TAPE, MEDS, ROUNDS, each his pack's own prop (set A of the card he voted UP, 10/17) and a number.
       A supply stands on the glass the moment the game COUNTS it (supplyCounts: the purse's own key, or the map's BOH_SUPPLIES),
       never as a dash and never as an invented number; today the game counts the batteries. Held (hovered), the batteries show
       the nights the bill still has, and food and water the days they last (Battle Brothers shows food as days). Low is red. */
    var g = '', cnt = TEN.count ? ' counting' : '';
    /* ==== CAMP EIGHT 12/6, VAMILY rule 564(c) (Paolo 12/6: 'you need to do a better job at that top UI when I'm in the map screen... it
       has to alert you, or it's in the red, maybe you'll know how your last 3 days have been, and you'll do some math'; AMENDS rule
       151(a)'s days-on-hold for this bar: the days are on the front now; records/BOHEMIA_CAMP_EIGHT_NO_HEALING_WITHOUT_MEDICINE_12_6_26.md
       s4). Under every supply, small, the DAYS it lasts at his own last three days' use (engine/bohemia_burn.js, the one ledger: the
       bill's food and batteries, the camp's doses and tape, the fight's rounds); the batteries' days are the bill's own nights. Under
       records/target/bb/burn.json warn_days (3) the count and its days go red and pulse, a slow beat; at zero it says what stops
       ('NOBODY HEALS'). A supply nothing used shows no days. While the pane is held the old hold says its nights instead. ==== */
    var BR = window.BohemiaBurn || null;
    try { if (BR && f.day != null && f.min != null) BR.clock(f.day, f.min); } catch (_e) {}
    var burnOf = function (k, n, o) { if (!BR || typeof n !== 'number') return null; try { return BR.read(k, n, o || {}); } catch (_e) { return null; } };
    var dayTag = function (r) { if (!r || (!r.zero && r.days == null)) return '';
      var w = r.zero ? r.stops : (r.days > 99 ? '99+ DAYS' : r.days + (r.days === 1 ? ' DAY' : ' DAYS'));
      return '<i class="dl' + (r.low || r.zero ? ' low' : '') + '" data-days="' + (r.zero ? 0 : r.days) + '">' + hudEsc(w) + '</i>'; };
    SIX.forEach(function (k) {
      if (k === 'batteries') {
        var rb = typeof f.batteries === 'number' ? burnOf('batteries', f.batteries, typeof f.days === 'number' ? { days: f.days } : {}) : null;
        g += '<span class="s six bats' + cnt + (rb && (rb.low || rb.zero) ? ' warn' : '') + '" data-f="batteries"><img alt="BATTERIES" src="' + packIcon('batteries') + '"><b' + (f.red && !cnt ? ' class="low"' : '') + '>' + (typeof f.batteries === 'number' ? f.batteries : '–') + '</b>' + dayTag(rb) + '</span>';
        if (f.days != null) g += '<span class="s days hold' + (f.red ? ' red' : '') + '" data-f="nights"><img alt="NIGHTS" src="' + supplyIcon('nights') + '"><b' + (f.red ? ' class="low"' : '') + '>' + f.days + '</b><i>' + (f.days === 1 ? 'NIGHT LEFT' : 'NIGHTS LEFT') + '</i></span>';
        return;
      }
      var n = f.supplies[k]; if (typeof n !== 'number') return;
      var per = (k === 'food' || k === 'water') ? Math.max(1, f.eat || f.perDay || 1) : 0, last = per ? Math.floor(n / per) : null;
      var rk = burnOf(k, n, per ? { expect: per } : {}), low = rk ? (rk.low || rk.zero) : (per ? last < 3 : n <= 0);
      g += '<span class="s six' + supMove(k, n) + (rk && (rk.low || rk.zero) ? ' warn' : '') + '" data-f="' + k + '"><img alt="' + k.toUpperCase() + '" src="' + packIcon(k) + '"><b' + (low ? ' class="low"' : '') + '>' + n + '</b>'
        + (per ? '<i class="hold">' + last + (last === 1 ? ' NIGHT' : ' NIGHTS') + '</i>' : '') + dayTag(rk) + '</span>';   /* RUN TWO __THE_WAGON__: the wagon is eaten at nightfall, so its hold counts NIGHTS like the batteries' (his NO to the bar saying DAYS twice, THE DAYS ONCE) */
    });
    /* JOBS 11/21 __CLOUT_ON_THE_BAR__ (rule 466(c), Paolo on every-fight-won-counts: 'Where tf do you see your clout????'): the company's
       name, one number, on the bar he reads (Battle Brothers keeps renown with the company on the world map's top); the game's own count
       (BohemiaRenown, engine/bohemia_renown.js) and its own word, at the end of the stores (the crew tag is off the glass) */
    /* JOBS 2 11/22 __CLOUT_IS_FOLLOWERS__ (rule 470(b), Paolo: 'Put followers... kind of like your reputation'): the same chip, the same one
       count, now said as FOLLOWERS (BohemiaRenown.WORD); for a second after it moves it carries up or down (the flicker above) */
    try { var RN = window.BohemiaRenown; if (RN && RN.score) { var fn = RN.score(), fw = RN.WORD || 'FOLLOWERS', now = Date.now();
      if (FOL.n != null && fn !== FOL.n) { FOL.dir = fn > FOL.n ? ' up' : ' down'; FOL.at = now; } FOL.n = fn;
      var fmv = FOL.dir && now - FOL.at < 1200 ? FOL.dir : '';
      var fb = fn < 0 && RN.band ? RN.band().word : fn;   /* JOBS 5 __THE_NAME_GOES_BOTH_WAYS__: a name in debt is said by its band (FLAKES), the way the phone and the town say it, never a count under zero */
      g += '<span class="s clout' + (fw.length > 6 ? ' fol' : '') + fmv + (fn < 0 ? ' debt' : '') + '" data-f="clout" data-n="' + fn + '"><i>' + hudEsc(fw) + '</i><b>' + hudEsc(fb) + '</b></span>'; } } catch (_e) {}
    /* ==== __THE_CLOCK_UP_TOP__ (UI FIVE 11/27, VAMILY rule 487; Paolo 11/27: 'I feel like the players aren't connected to the time in the
       day, so... take it off the phone and put it at the top of the screen cause I feel like people aren't connecting'; amends rule 368's
       'the only thing at the top is the resources'). The day and the hour, and day or night, at the bar's right end where the eye already
       goes, on the map and every screen that wears this bar (a town, camp, the end screen), upright and on its side: the sun's dial (the
       sun on its arc by day, the bitten moon by night, the same dots the old day plate drew), the hour big, DAY n small over it, the hour
       moonlit at night. It is the map's own clock (T), read every time the bar repaints (twice a second), so it moves as time moves.
       The phone no longer carries it (bohemia_phone.js __THE_DAY_ON_THE_PHONE__, off). Words draft:true. ==== */
    if (f.day != null && f.min != null) {
      var hh = (((f.min / 60) | 0) % 24 + 24) % 24, mm = ((f.min % 60) + 60) % 60, nt = !(hh >= 6 && hh < 19), hm = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
      g += '<span class="s clk' + (nt ? ' night' : '') + '" data-f="clock" data-day="' + f.day + '" data-min="' + f.min + '" role="img" aria-label="DAY ' + f.day + ', ' + hm + ', ' + (nt ? 'night' : 'day') + '">'
        + '<img class="dial" alt="" src="' + tbDial(f.min) + '"><span class="ct"><i class="' + tapeMark() + '">DAY ' + f.day + '</i><b>' + hm + '</b></span></span>';
    }
    g += (f.place ? '<span class="where" data-f="place">' + f.place + '</span>' : '');
    /* ONE HUD: where you are, said once where it has room. The glass carries the six now (RUN TWO's wagon, rule 200), and on a
       phone held upright six counts fill the pane to its edge, so there the place stands in the presses' row between the crew
       and the gear (two short lines at most); on its side and from 700 wide it stays at the glass's right end */
    var wh = f.place ? '<span>' + f.place + '</span>' : '';
    return { day: day, crew: crew, g: g, wh: wh };
  }
  /* THE TAPE (UI FIFTEEN, rule 597(c)): the deck's mark before DAY tells the truth: REC, the red lamp, while the clock runs; PAUSE, two
     white bars, while it stands. The truth is the phone's own (bohemia_phone.js paintHome: GOING or STOPPED, from the map's
     BohemiaPhone.P.state(): a speed over 0 and the party going), so the lamp and the phone never disagree */
  function tapeMark() {
    var run = null;
    try { var P = window.BohemiaPhone && BohemiaPhone.P, st = P && P.state && P.state(); if (st) run = st.speed > 0 && st.going !== false; } catch (_e) {}
    if (run === null) try { run = (typeof window.__TRAVEL_SPEED === 'number' ? window.__TRAVEL_SPEED : 1) > 0; } catch (_e) { run = true; }
    return run ? 'u-mark-rec' : 'u-mark-pause';
  }
  /* THE TRACKING LINE (rule 597(c)): every 9 to 16 seconds a band rolls down the bar in 0.9 s and the pane sits a pixel off its line
     while it passes (transform only: the compositor carries it). Never while MOTION is LESS, the phone asks for less motion, or the
     page is off the glass; a page that is gone stops asking. */
  function tapeStill() {
    try { var S = window.top.BOHEMIA_SETTINGS; if (S && S.motion && S.motion()) return true; } catch (_e) {}
    if (document.getElementById('bohmotion')) return true;
    try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_e) { return false; }
  }
  function tapeRoll(root) {
    if (!root || root.__roll) return; root.__roll = 1;
    var tr = document.createElement('i'); tr.className = 'u-track'; tr.setAttribute('aria-hidden', 'true'); tr.appendChild(document.createElement('i')); root.appendChild(tr);
    var next = function () { setTimeout(go, 9000 + Math.random() * 7000); };
    var go = function () {
      if (!root.isConnected) return;
      if (document.hidden || tapeStill() || !root.offsetWidth) return next();
      var g = root.querySelector('.g'); tr.classList.add('on'); if (g) g.classList.add('u-wob');
      setTimeout(function () { tr.classList.remove('on'); if (g) g.classList.remove('u-wob'); next(); }, 950);
    };
    next();
  }
  function hudEsc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hudLay(root, parts) {
    Object.keys(parts).forEach(function (k) { var e = root.querySelector('[data-tb=' + k + ']'); if (e && e.__was !== parts[k]) { e.innerHTML = parts[k]; e.__was = parts[k]; } });
    /* __THE_GLASS_S_RATE__ (SMOOTH TWO 12/15, VAMILY rule 662(f), ask row 1227: 'the numbers going up on my battery count'): every count on
       the bar (batteries, nights, food, water, meds, rounds, FOLLOWERS) rolls from what the glass showed to the new number at the glass's
       rate, a third of a second, eased (the top's BohemiaGlass.roll), never a jump. window.__GLASS_JUMPS = the old jump. */
    try { var GL = window.top && window.top.BohemiaGlass; if (GL && GL.roll) GL.roll(root); } catch (_e) {}
    try { tbFit(root); } catch (_e) {}   /* UI SIXTEEN: the clock always fits (below) */
    /* the place is said once: the one on the glass is 'the place' (data-f) where the bar is one row, the presses' row's upright */
    var wide = false; try { wide = matchMedia('(orientation:landscape) and (max-height:500px),(min-width:700px)').matches; } catch (_e) {}
    var a = root.querySelector('.r2 .where'), b = root.querySelector('.r1 .wh');
    if (a) { if (wide) a.setAttribute('data-f', 'place'); else a.removeAttribute('data-f'); }
    if (b) { if (wide) b.removeAttribute('data-f'); else b.setAttribute('data-f', 'place'); }
  }
  /* NOTES says how many, the same count on every screen: a note written in the fight is counted on the map's NOTES too
     (the map's own box says it in the same words when it draws; this keeps it true between its draws) */
  function hudNoteCount() {
    var n = 0; try { n = (JSON.parse(localStorage.getItem('bohemia.notes.v1') || '[]') || []).length; } catch (_e) {}
    return n ? 'NOTES ' + n : 'NOTES';
  }
  function tbPaint() {
    var root = document.getElementById('bmtb'); if (!root || (HUD.screen && HUD.screen !== 'map')) return;   /* the fight paints its copy from the map's parts */
    hudTown();
    try { var pl = document.getElementById('noteplate'), nt = hudNoteCount(), open_ = window.BohemiaNotes && BohemiaNotes.isOpen && BohemiaNotes.isOpen();
      if (pl && !open_ && pl.textContent !== nt) { pl.textContent = nt; var nb = document.getElementById('notebtn'); if (nb) nb.classList.toggle('has', nt !== 'NOTES'); } } catch (_e) {}
    hudLay(root, hudParts(hudTownOver()));
    /* the shell's floating gear steps aside for good once the bar carries its own (UI [eyes: the gear on top], rule 150,
       EYES 10/24 item 14: it used to come back whenever a screen covered the bar, and floated over the crew screen's FRONT,
       its HITPOINTS and the town's picture). A screen over the map has its own way out (DONE, LEAVE, the fight's own bar);
       the settings are one tap away on the map's bar the moment he is back. */
    try {
      var gb = root.querySelector('.gear');
      var on = !!(gb && gb.isConnected), P = window.parent && window.parent !== window ? window.parent.document : null;
      if (P) { if (!P.getElementById('bm-tb-shell')) { var st = P.createElement('style'); st.id = 'bm-tb-shell'; st.textContent = TB_SHELL_CSS; P.head.appendChild(st); }
        P.documentElement.classList.toggle('bm-gear-in-bar', on); }
    } catch (_e) {}
  }
  /* the one door to the company (RUN TWO's engine/bohemia_crew_door.js, the settlement's CREW calls the same) */
  function crewDoor(view) {   /* UI TEN (rule 549): view 'man' (STATS) or 'bag' (INVENTORY), the C and I keys' own */
    var go = function () { try { if (!BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.open({ base: '', view: view || null, onDone: function () { try { tbPaint(); } catch (e) {} } }); window.__CREW_DOOR = (window.__CREW_DOOR | 0) + 1; } catch (e) {} };
    if (window.BohemiaCrewDoor) return go();
    try { var sc = document.createElement('script'); sc.src = '../engine/bohemia_crew_door.js'; sc.onload = go; document.head.appendChild(sc); } catch (e) {}
  }
  /* ======================================================================================================
     ONE HUD ON THE MAP, IN THE TOWN AND IN THE FIGHT  (UI [one HUD everywhere], 10/25/26; rule 190, enforcing rule 24)
     PAOLO 10/25: 'why does the UI at the top of the screen on the city map have to be different than the settlement UI...
     why do things have to change locations... why can't the crew on the map be the same as the crew in the settlement...
     why is there not something cohesive?'
     MEASURED FIRST, on the demo (390 x 844 and 1440 x 900): the map wore this bar (DAY, the crew with his face, the gear,
     NOTES, the batteries on glass, where you are; 108 points upright, 60 on a computer); the town wore its own (its name,
     '290 BATTERIES' in words, a CREW plate and LEAVE, 61 points, another font, another order); the fight wore nothing
     across the top. Three screens, three tops: rule 24's 'same buttons every second' had no gate, so it drifted.
     NOW ONE BAR, BUILT BY ONE FUNCTION (hudBuild) FROM ONE SET OF FACTS (the map's, hudParts):
     - THE MAP: the bar in the map's own top (#menubar), as it was.
     - THE TOWN: the town opens over the map, so the town is laid UNDER the map's own bar and phone (the same elements,
       not copies): its frame starts where the bar ends, the phone stands where it stands on the map, the bar's place is
       the town's name and its batteries the purse the town is spending; the town's own top row goes, CREW is the bar's
       crew tag (it presses the town's own CREW, so the town hears what changed), LEAVE is the town's own and keeps the
       bottom-right corner the map's speed pad keeps.
     - THE FIGHT: the fight is its own frame over the map, so the same function builds the same bar in the fight's own
       top (#top, emptied by fightNoTop), painted every half second from the MAP's parts; the fight measures its board
       under it by itself (hudEdges reads #top). The gear is the shell's, CREW opens the same company screen, NOTES
       writes into the same notes. THE PHONE STAYS OFF THE FIGHT'S BOARD: his own vote (9/23, THE PHONE IS IN THE CITY
       VIEW ONLY), and on the phone it would stand on the enemies' corner; it is never anywhere else.
     A screen ADDS its own things below or beside (the fight's turn row and skills at the bottom, the town's LEAVE in the
     corner); it never moves or redraws the bar. gates/one_hud_everywhere_gate.js measures it on all three, both profiles.
     ====================================================================================================== */
  var HUD = { screen: null, notes: false };
  function hudVars() {
    rootVars();
    var R = document.documentElement.style;
    /* __A_PICTURE_IS_MADE_ONCE_A_SESSION__ (PLUMBER 8): the same pictures from the same seed, made once a session (see kept()) */
    var needUp = !R.getPropertyValue('--bm-cardedge-up'), needDk = !R.getPropertyValue('--bm-cardboard-dk');
    if (needUp || needDk) {
      var hv = kept('hudVars:' + seed + ':' + (needUp ? 1 : 0) + (needDk ? 1 : 0), function () { var o = {};
        if (needUp) { var e = cardedge(), f = canvas(e.width, e.height), fg = f.getContext('2d');
          fg.translate(0, e.height); fg.scale(1, -1); fg.drawImage(e, 0, 0); o.up = 'url(' + f.toDataURL('image/png') + ')'; }
        if (needDk) { o.dk = 'url(' + tbDark(cardboard(), 0.5).toDataURL('image/png') + ')'; o.gdk = 'url(' + tbDark(glass(), 0.45).toDataURL('image/png') + ')'; }
        o.seed = seed; return o; });
      if (hv.up) R.setProperty('--bm-cardedge-up', hv.up);
      if (hv.dk) { R.setProperty('--bm-cardboard-dk', hv.dk); R.setProperty('--bm-glass-dk', hv.gdk); }
      seed = hv.seed;
    }
    if (!TB.man) { TB.man = tbDots(TB_MAN, 2, { a: '#3a2e20', b: '#1f1710' }); TB.gear = tbDots(TB_GEAR, 2, { a: '#3a2e20', b: '#1f1710' }); }
    style('bm-faces', FACES); style('bm-topbar', TOPBAR_CSS);
  }
  /* the bar itself: two rows upright (the presses over what you have and where), one row on its side and from 700 wide */
  function hudBuild(host, notesEl) {
    var root = document.createElement('div'); root.id = 'bmtb';
    var r1 = document.createElement('div'); r1.className = 'r r1';
    r1.innerHTML = '<span class="t day" data-tb="day" data-f="day"></span><span class="t crew" data-tb="crew" data-f="crew"></span><span class="wh" data-tb="wh" data-f="place"></span><span class="sp"></span>';
    if (notesEl) r1.appendChild(notesEl);
    var r2 = document.createElement('div'); r2.className = 'r r2';
    r2.innerHTML = '<div class="g" data-tb="g"></div>'   /* __THE_TOP_IS_ONLY_RESOURCES__ (rule 368): the gear at the resources' row's end, the presses' row gone */
      + '<span class="t gear" role="button" tabindex="0" aria-label="settings" data-f="gear"><img alt="" width="20" height="20" style="width:20px;height:20px" src="' + TB.gear + '"></span>';
    root.appendChild(r1); root.appendChild(r2);
    host.classList.add('bmhost'); host.appendChild(root); tapeRoll(root);
    /* the days on hold (rule 151(a)): a finger held on the batteries' pane shows the nights, let go and they go; a mouse
       shows them while it hovers (no focus hook: a phone focuses after the finger lifts, and the nights would stick) */
    var gp = r2.querySelector('.g'), hold = function (on) { if (gp.classList.contains('held') !== on) { gp.classList.toggle('held', on); TB.held = on; } };
    gp.setAttribute('aria-label', 'your batteries; hold for the nights they feed the crew');
    gp.addEventListener('pointerdown', function (e) { e.stopPropagation(); hold(true); });
    ['pointerup', 'pointercancel'].forEach(function (k) { gp.addEventListener(k, function (e) { if (e.pointerType !== 'mouse') hold(false); }); });
    gp.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold(true); });
    gp.addEventListener('pointerleave', function () { hold(false); });
    gp.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    var ct = r1.querySelector('.crew'); ct.setAttribute('role', 'button'); ct.setAttribute('tabindex', '0'); ct.setAttribute('aria-label', 'your company');
    ct.addEventListener('click', function (e) { e.stopPropagation(); if (!hudTownCrew()) crewDoor(); });
    /* the gear is the shell's own settings, from any frame */
    r2.querySelector('.gear').addEventListener('click', function (e) { e.stopPropagation();
      try { var sg = window.top.document.getElementById('gearbtn'); if (sg) sg.click(); } catch (_e) {} });
    return root;
  }
  function topBar() {
    var bar = document.getElementById('menubar'); if (!bar || !document.getElementById('barread')) return false;
    if (document.getElementById('bmtb')) return true;
    dressMapBar(); hudVars();
    /* what the right end already carried and still shows (NOTES on the demo; the workshop's chips too), moved, never cloned */
    var right = document.getElementById('barright'), keep = [];
    if (right) [].slice.call(right.children).forEach(function (n) { if (n.offsetWidth > 0) { if (n.id !== 'notebtn') n.classList.add('x'); keep.push(n); } });
    var root = hudBuild(bar, null), r1 = root.querySelector('.r1');
    keep.forEach(function (n) { r1.appendChild(n); });
    bar.classList.add('bmtb');
    HUD.screen = 'map';
    tbPaint(); TB.built = true;
    try { window.dispatchEvent(new Event('resize')); } catch (_e) {}
    setInterval(function () { try { tbPaint(); } catch (_e) {} }, 500);
    window.addEventListener('resize', function () { try { hudTown(); } catch (_e) {} });
    return true;
  }
  /* THE TOWN, from the map's side: the town's frame is laid under the bar, the phone over it where it stands on the map */
  function hudTown() {
    var sf = document.getElementById('settleFrame'), R = document.documentElement;
    if (sf && !sf.__bmWatch) { sf.__bmWatch = true;
      try { new MutationObserver(function () { try { tbPaint(); } catch (_e) {} }).observe(sf, { attributes: true, attributeFilter: ['style'] }); } catch (_e) {} }
    var on = !!sf && sf.style.display !== 'none';
    if (R.classList.contains('bm-town') !== on) R.classList.toggle('bm-town', on);
    /* the camp is the same screen with no town in it (rule 151(d)): the phone stays there (UI [no phone in the town] is the town's) */
    var camp = false; if (on) { try { var SW = sf.contentWindow; camp = !!(SW && SW.BohemiaSettlement && SW.BohemiaSettlement.camp && SW.BohemiaSettlement.camp().camp); } catch (_e) {} }
    if (R.classList.contains('bm-camp') !== camp) R.classList.toggle('bm-camp', camp);
    var host = document.getElementById('menubar');
    if (host) { var h = Math.round(host.getBoundingClientRect().bottom) + 'px'; if (R.style.getPropertyValue('--bm-hud-h') !== h) R.style.setProperty('--bm-hud-h', h); }
  }
  function hudTownWin() {
    if (!document.documentElement.classList.contains('bm-town')) return null;
    /* UI 7 (rule 369; MEASURED on main a5e7eaa6 and after: camp made on the map after a town, the town's frame stays display:block at
       opacity 0, so the phone's CREW opened the company screen INSIDE that unseen frame: the phone showed YOUR COMPANY over the bare
       map and the screen was nowhere). A town frame nobody can see never takes the crew: the map's own door opens it */
    try { var sf = document.getElementById('settleFrame'); if (sf && +getComputedStyle(sf).opacity < 0.05) return null; return sf && sf.contentWindow && sf.contentWindow.document ? sf.contentWindow : null; } catch (_e) { return null; }
  }
  function hudTownOver() {
    var w = hudTownWin(); if (!w) return null;
    /* the town's own words for both (its name, and the purse it is spending, printed on its own label every time it changes) */
    try { var d = w.document, n = d.getElementById('pname'), b = d.getElementById('bat'), v = b ? parseInt(String(b.textContent || '').replace(/[^0-9-]/g, ''), 10) : NaN;
      /* UI [eyes: the camp's clock] (EYES 10/25 q27: the camp's own bar cut its clock to 'DAY 1 12…'): the camp prints its clock
         where a town prints its name, and the bar already carries the day and the hour on its dial, so at camp the place is CAMP */
      var camp = false; try { camp = !!(w.BohemiaSettlement && w.BohemiaSettlement.camp && w.BohemiaSettlement.camp().camp); } catch (_e) {}
      return { place: camp ? 'CAMP' : n ? String(n.textContent || '').trim().toUpperCase() : null, batteries: isFinite(v) ? v : undefined }; } catch (_e) { return null; }
  }
  /* in the town the bar's crew is the town's own CREW, pressed, so the town re-reads its bag when the company closes */
  function hudTownCrew() {
    var w = hudTownWin(); if (!w) return false;
    try { var b = w.document.getElementById('crew'); if (!b) return false; b.click(); window.__CREW_DOOR = (window.__CREW_DOOR | 0) + 1; return true; } catch (_e) { return false; }
  }
  /* THE TOWN, from the town's side: its own top row goes when the map's bar is over it; LEAVE keeps the big action's corner */
  var TOWN_CSS = ''
    + 'html.bm-in-hud body #bar{display:none!important}'
    + '#bmcorner{position:fixed;right:10px;bottom:max(12px,env(safe-area-inset-bottom));z-index:40;padding:8px 6px 6px;border-radius:2px;'
    +   'background:linear-gradient(rgba(12,8,4,.4),rgba(12,8,4,.4)),#3a2c1e var(--bm-cardboard) 0 0/256px 100%;filter:drop-shadow(0 1px 0 #000)}'
    + '#bmcorner::before{content:"";position:absolute;top:-6px;left:50%;width:56px;height:14px;margin-left:-28px;background:var(--bm-tape) center/100% 100%;transform:rotate(-2deg)}'
    + 'html body #bmcorner #leave{display:block;min-width:96px;min-height:46px;margin:0;padding:0 12px;font-size:13px}';
  function hudInTown() {
    if (!document.getElementById('sbody') || !document.getElementById('leave') || !document.getElementById('bar')) return false;
    var P = null; try { P = window.parent !== window ? window.parent.document : null; } catch (_e) { P = null; }
    if (!P || !P.getElementById('bmtb')) return false;   /* on its own (or a map without the one bar) the town keeps its own top */
    if (document.getElementById('bmcorner')) return true;
    rootVars(); style('bm-town-hud', TOWN_CSS);
    document.documentElement.classList.add('bm-in-hud');
    var c = document.createElement('div'); c.id = 'bmcorner'; c.appendChild(document.getElementById('leave')); document.body.appendChild(c);
    /* LEAVE rides above the building's sheet while it is open, never under it and never over its words */
    var sh = document.getElementById('sheet'), lift = function () {
      var b = 12; try { if (sh && sh.classList.contains('on')) { var t = sh.getBoundingClientRect().top; if (t < innerHeight - 1) b = Math.max(12, Math.round(innerHeight - t + 10)); } } catch (_e) {}
      /* __ONE_PHONE__ (UI TWO, rule 213(a)): the phone holds its corner in the town too; LEAVE stands over it in the same corner, never under it */
      try { var pr = window.BOH_PHONE_RECT && window.BOH_PHONE_RECT(); if (pr && pr.on && pr.side === 'right') b = Math.max(b, Math.round(innerHeight - pr.top + 10)); } catch (_e) {}
      var v = b + 'px'; if (c.style.bottom !== v) c.style.bottom = v; };
    setInterval(lift, 100); lift();
    /* the company screen is the whole glass, the same as from the map: while it is open the town's frame takes the glass */
    var crewOn = function () { try { P.documentElement.classList.toggle('bm-town-crew', !!document.getElementById('crewdoor')); } catch (_e) {} };
    try { new MutationObserver(crewOn).observe(document.body, { childList: true }); } catch (_e) {}
    crewOn();
    HUD.screen = 'town';
    try { window.dispatchEvent(new Event('resize')); } catch (_e) {}
    return true;
  }
  /* THE FIGHT: the same bar, built in the fight's own top, painted from the map's parts */
  function hudMapWin() {
    try { var w = window.parent; if (w && w !== window) { var cf = w.document.getElementById('cityFrame'); if (cf && cf.contentWindow && cf.contentWindow.BohemiaMaterials && cf.contentWindow.BohemiaMaterials.hudParts) return cf.contentWindow; } } catch (_e) {}
    return null;
  }
  function hudFight() {
    var top = document.getElementById('top');
    if (!top || !document.getElementById('bmturnrow')) return false;
    if (document.getElementById('bmtb')) return true;
    /* the one bar is the GAME's: a fight opened on its own (COMBAT's bench, its gates) has no map and no facts to show,
       so it keeps its old top; inside the game the map is always there (the city frame under the fight) */
    if (!hudMapWin()) { HUD.benchTries = (HUD.benchTries | 0) + 1; return HUD.benchTries > 6; }
    hudVars();
    var nb = document.createElement('span'); nb.id = 'notebtn'; nb.setAttribute('role', 'button'); nb.setAttribute('tabindex', '0'); nb.setAttribute('aria-label', 'notes');
    nb.innerHTML = '<span id="noteplate">NOTES</span>';
    nb.addEventListener('click', function (e) { e.stopPropagation(); if (HUD.open) hudNoteClose(true); else hudNoteOpen(); });
    var root = hudBuild(top, nb);
    HUD.screen = 'fight';
    /* UI [no top bar in the fight] (rule 280, Paolo 10/26: 'when it's combat mode I don't need to see my batteries and the time
       of day... in combat it can completely go away'; amends 190's one HUD for the fight and 200(a)'s 'and in the fight'):
       while the fight is on, the bar is not drawn at all (html.bm-nobar): no batteries, no supplies, no clock, and the fight
       measures its top as 0, so the board gets the room. The bar is still BUILT here, off the glass, because the phone's CREW,
       NOTES and SETTINGS press its very buttons (UI TWO's barPress, rule 238(a)): one handler each, no button twice (286(b)).
       The moment the fight says it is over, the bar comes back, laid with the map's facts first, then dropped in from the top
       of the glass (rule 229, MOTION's layer: on twos, the tin leaning into its travel), the way the map's lifted off at the
       fight's door; the loot screen wears the same bar (hudLoot), and the map's is back under it. */
    var R = document.documentElement; R.classList.add('bm-nobar'); style('bm-fight-nobar', FIGHT_NOBAR_CSS);
    var paint = function () {
      if (R.classList.contains('bm-nobar')) return;   /* nothing to paint while the bar is off the glass */
      var M = hudMapWin(), parts = null;
      try { parts = M ? M.BohemiaMaterials.hudParts() : hudParts(); } catch (_e) { try { parts = hudParts(); } catch (_e2) {} }
      if (parts) hudLay(root, parts);
      try { var t = hudNoteCount(), pl = document.getElementById('noteplate'); if (pl && !HUD.open && pl.textContent !== t) pl.textContent = t; } catch (_e) {}
    };
    var over = function () {
      var done = hudFightOver();
      if (done === !R.classList.contains('bm-nobar')) return;
      if (done) { R.classList.remove('bm-nobar'); paint(); hudBarIn(root); }
      else R.classList.add('bm-nobar');   /* the same page started again (COMBAT's start()): the bar off again */
      try { window.dispatchEvent(new Event('resize')); } catch (_e) {}
    };
    paint(); setInterval(paint, 500); setInterval(over, 100);
    try { window.dispatchEvent(new Event('resize')); } catch (_e) {}
    return true;
  }
  var FIGHT_NOBAR_CSS = 'html.bm-nobar body #top.bmhost{display:none!important}';
  /* the fight's own word that it is over (COMBAT's FIGHT.S.over, the same flag the phone reads to strike back to its apps) */
  function hudFightOver() { try { return !!(typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.over); } catch (_e) { return false; } }
  /* the bar comes back from above the glass, through MOTION's one layer in the top page (a fade in place under LESS MOTION) */
  function hudBarIn(root) {
    try { var M = window.top.BohemiaMotion; if (!M || !M.fly || !M.copyOf) return false;
      var b = M.box(root); if (!b) return false;
      return !!M.fly({ id: 'bar', kind: 'piece', from: { x: b.x, y: -b.h - 12, w: b.w, h: b.h }, node: M.copyOf(root), to: root, rivets: false }); } catch (_e) { return false; }
  }
  /* THE LOOT SCREEN (rule 280(b): 'the bar comes back the moment the fight ends, the loot screen and the map'): RUN TWO's spoils
     screen is its own page over the fight, the whole glass, so the same bar is built at its top, painted from the MAP's parts, in
     the map's rectangle; the screen's own head (YOU WON, the tally) sits under it and keeps sticking under it as he scrolls. The
     phone's own rule reaches this page too (html.boh-phone-on: the gear and NOTES are the phone's, the crew chip a readout), so
     here the bar is what it shows (the day, the crew's blood, what he carries, the batteries the loot pays into) and the screen's
     own LOOT ALL, MAKE CAMP and LEAVE are its presses: no button twice (286(b)). Without the phone (an older build) the bar's
     own gear, NOTES and CREW work here as on the map. */
  var LOOT_CSS = ''
    + 'html body #bmloot.bmhost{position:-webkit-sticky!important;position:sticky!important;top:0!important;z-index:8!important}'
    + 'html.bm-loot body #bar{top:var(--bm-hud-h,0px)!important}';
  function hudLoot() {
    if (!document.getElementById('lootall') || !document.getElementById('word') || !document.getElementById('foot')) return false;
    if (document.getElementById('bmtb')) return true;
    /* the spoils screen opened on its own (RUN TWO's sample fight, its gates) has no map and no facts: it keeps its own head */
    if (!hudMapWin()) { HUD.benchTries = (HUD.benchTries | 0) + 1; return HUD.benchTries > 6; }
    hudVars(); style('bm-loot', LOOT_CSS);
    var host = document.createElement('div'); host.id = 'bmloot'; document.body.insertBefore(host, document.body.firstChild);
    var nb = document.createElement('span'); nb.id = 'notebtn'; nb.setAttribute('role', 'button'); nb.setAttribute('tabindex', '0'); nb.setAttribute('aria-label', 'notes');
    nb.innerHTML = '<span id="noteplate">NOTES</span>';
    nb.addEventListener('click', function (e) { e.stopPropagation(); if (HUD.open) hudNoteClose(true); else hudNoteOpen(); });
    var root = hudBuild(host, nb), R = document.documentElement;
    HUD.screen = 'loot'; R.classList.add('bm-loot');
    var paint = function () {
      var M = hudMapWin(), parts = null;
      try { parts = M ? M.BohemiaMaterials.hudParts() : null; } catch (_e) {}
      if (parts) hudLay(root, parts);
      try { var t = hudNoteCount(), pl = document.getElementById('noteplate'); if (pl && !HUD.open && pl.textContent !== t) pl.textContent = t; } catch (_e) {}
      var h = Math.round(host.getBoundingClientRect().height) + 'px'; if (R.style.getPropertyValue('--bm-hud-h') !== h) R.style.setProperty('--bm-hud-h', h);
    };
    paint(); setInterval(paint, 500); window.addEventListener('resize', paint);
    return true;
  }
  /* NOTES in the fight: the map's own box (its look copied from the map's page, its words into the same notes) */
  function hudNoteBuild() {
    var M = hudMapWin(); if (document.getElementById('notewrap')) return true;
    try { var cs = M && M.document.getElementById('notecss'); if (cs && !document.getElementById('notecss')) { var st = document.createElement('style'); st.id = 'notecss'; st.textContent = cs.textContent; document.head.appendChild(st); } } catch (_e) {}
    var w = document.createElement('div'); w.id = 'notewrap'; w.setAttribute('aria-hidden', 'true');
    w.innerHTML = '<div id="notecard"><h2>NOTES</h2><div id="notewhere"></div><textarea id="notetext" placeholder="what you are thinking"></textarea>'
      + '<div id="noterow"><div class="nb go" id="notesave">SAVE AND KEEP PLAYING</div><div class="nb" id="noteback">CLOSE</div><div class="nb" id="notecopy">COPY ALL</div><div class="nb" id="noteout">EXPORT</div></div>'
      + '<div id="notelist"></div></div>';
    document.body.appendChild(w);
    w.addEventListener('click', function (e) { if (e.target === w) e.stopPropagation(); });
    document.getElementById('notesave').addEventListener('click', function () { hudNoteClose(true); });
    document.getElementById('noteback').addEventListener('click', function () { hudNoteClose(false); });
    document.getElementById('notecopy').addEventListener('click', function () { hudNoteKeep(); var t = hudNoteText(), c = document.getElementById('notecopy'), said = function (ok) { c.textContent = ok ? 'COPIED' : 'COULD NOT COPY - USE EXPORT'; setTimeout(function () { c.textContent = 'COPY ALL'; }, 2200); };
      var old = function () { try { var ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); ta.remove(); return !!ok; } catch (_e) { return false; } };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(function () { said(true); }, function () { said(old()); }); return; } } catch (_e) {}
      said(old()); });
    document.getElementById('noteout').addEventListener('click', function () { hudNoteKeep(); var t = hudNoteText();
      try { var b = new Blob([t], { type: 'text/plain' }), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = 'BOHEMIA_NOTES_' + new Date().toISOString().slice(0, 10) + '.txt';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 800); } catch (_e) {} });
    HUD.notes = true;
    return true;
  }
  var NOTE_KEY = 'bohemia.notes.v1';
  function hudNoteRead() { try { return JSON.parse(localStorage.getItem(NOTE_KEY) || '[]') || []; } catch (_e) { return []; } }
  function hudNoteLine(c) { c = c || {}; return [c.build, (c.mode || '') + (c.district ? ' / ' + c.district : ''), (c.day != null ? 'DAY ' + c.day + (c.clock ? ' ' + c.clock : '') : ''), (c.secs != null ? c.secs + 'S IN' : '')].filter(Boolean).join('  ·  '); }
  function hudNoteText() { var M = hudMapWin(); try { if (M && M.BohemiaNotes) return M.BohemiaNotes.text(); } catch (_e) {}
    return hudNoteRead().map(function (n, i) { return (i + 1) + '. ' + n.text + '\n     ' + hudNoteLine(n.ctx); }).join('\n\n'); }
  function hudNoteDraw() { var l = document.getElementById('notelist'); if (!l) return; l.textContent = ''; var ns = hudNoteRead();
    for (var i = ns.length - 1; i >= 0; i--) { var d = document.createElement('div'); d.className = 'nn'; var b = document.createElement('b'); b.textContent = hudNoteLine(ns[i].ctx) + '  '; d.appendChild(b); d.appendChild(document.createTextNode(ns[i].text)); l.appendChild(d); }
    var pl = document.getElementById('noteplate'); if (pl) pl.textContent = ns.length ? 'NOTES ' + ns.length : 'NOTES'; }
  function hudNoteKeep() {
    var ta = document.getElementById('notetext'), t = ta ? String(ta.value || '').trim() : ''; if (!t) return;
    var M = hudMapWin(), ctx = {}; try { ctx = M && M.BohemiaNotes ? M.BohemiaNotes.where() : {}; } catch (_e) {}
    ctx.mode = HUD.screen || 'fight';
    var ns = hudNoteRead(); ns.push({ text: t, ctx: ctx, at: new Date().toISOString() });
    try { localStorage.setItem(NOTE_KEY, JSON.stringify(ns)); } catch (_e) {}
    ta.value = ''; hudNoteDraw();
  }
  function hudNoteOpen() {
    hudNoteBuild(); var w = document.getElementById('notewrap'); if (!w) return;
    var M = hudMapWin(), c = {}; try { c = M && M.BohemiaNotes ? M.BohemiaNotes.where() : {}; } catch (_e) {} c.mode = HUD.screen || 'fight';
    document.getElementById('notewhere').textContent = hudNoteLine(c); document.getElementById('notetext').value = '';
    hudNoteDraw(); w.classList.add('on'); w.setAttribute('aria-hidden', 'false');
    var b = document.getElementById('notebtn'); if (b) b.classList.add('on');
    HUD.open = true; try { document.getElementById('notetext').focus({ preventScroll: true }); } catch (_e) {}
  }
  function hudNoteClose(save) {
    if (!HUD.open) return; if (save) hudNoteKeep();
    var w = document.getElementById('notewrap'); if (w) { w.classList.remove('on'); w.setAttribute('aria-hidden', 'true'); }
    var b = document.getElementById('notebtn'); if (b) b.classList.remove('on');
    HUD.open = false; hudNoteDraw();
  }
  /* a note is typed, not played: while the box is open its keys reach the box and nothing under it (Escape closes it) */
  window.addEventListener('keydown', function (e) {
    if (!HUD.notes || !HUD.open) return;
    if (e.key === 'Escape') { hudNoteClose(false); e.stopImmediatePropagation(); e.preventDefault(); return; }
    var w = document.getElementById('notewrap'); if (w && e.target && w.contains(e.target)) e.stopImmediatePropagation();
  }, true);
  /* the fight: the strip across the top goes, its three things ride the bottom bar's top edge */
  var FIGHT_NOTOP_CSS = ''
    + 'html body #top:not(.bmhost){display:none!important}'
    + '#bmturnrow{display:flex;align-items:center;gap:6px;height:44px;margin:-4px 0 8px;flex:0 0 auto}'
    + 'html body #bmturnrow #round{transform:none;box-shadow:0 1px 0 #000;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:normal;letter-spacing:.8px;font-size:12px;padding:0 9px;height:44px;line-height:44px;box-sizing:border-box;background:#e2dac6 var(--bm-receipt) center/100% 100%}'
    + 'html body #bmturnrow #pool{transform:none;box-shadow:0 1px 0 #000;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:normal;letter-spacing:.8px;font-size:12px;padding:0 8px 0 7px;height:44px;box-sizing:border-box;gap:4px;background:#e2dac6 var(--bm-receipt) center/100% 100%}'
    + 'html body #bmturnrow #pool img{width:9px;height:17px}html body #bmturnrow #pool i{font-size:9px;line-height:13px}'   /* FIGHT SCREEN 8: the company's rounds, the round's own receipt */
    + 'html body #bmturnrow #order{flex:1 1 auto;height:44px;padding:0 4px;background:transparent}'
    + 'html body #bmturnrow #order canvas{width:36px!important;height:36px!important;border-radius:0;box-shadow:0 0 0 1px #0d0a07}'
    /* AUTO keeps the fight's own tag (paper with a hard one-pixel edge, its printed mark, read from the left); it only stands straight */
    + 'html body #bmturnrow #bauto{transform:none;margin:0;min-height:44px}'
    /* on its side, a tablet, a computer: the one-row bar keeps its whole width for the skills (the hit read widens STRIKE to
       96), so the turn row takes its own line along the bar's top edge, still nothing over the board */
    + 'html[data-screen=phone_landscape] #bot,html[data-screen=tablet] #bot,html[data-screen=computer] #bot{flex-wrap:wrap;row-gap:4px}'
    + 'html[data-screen=phone_landscape] #bmturnrow,html[data-screen=tablet] #bmturnrow,html[data-screen=computer] #bmturnrow{order:0;margin:0;flex:0 0 100%;min-width:0}'
    /* and the line's free middle is where the fight's hint goes on a wide glass (its placeSay() reads the room between the
       faces and AUTO): the faces keep their own width, AUTO the far end, the hint drawn over the bar's cardboard */
    + 'html[data-screen=phone_landscape] #bmturnrow #order,html[data-screen=tablet] #bmturnrow #order,html[data-screen=computer] #bmturnrow #order{flex:0 1 auto}'
    + 'html[data-screen=phone_landscape] #bmturnrow #bauto,html[data-screen=tablet] #bmturnrow #bauto,html[data-screen=computer] #bmturnrow #bauto{margin-left:auto}'
    + 'html body #say.instrip{z-index:5}';
  function fightNoTop() {
    var top = document.getElementById('top'), bot = document.getElementById('bot');
    if (!top || !bot || !document.getElementById('bauto') || !document.getElementById('order')) return false;
    if (document.getElementById('bmturnrow')) return true;
    rootVars(); style('bm-fight-notop', FIGHT_NOTOP_CSS);
    var row = document.createElement('div'); row.id = 'bmturnrow';
    ['round', 'pool', 'order', 'bauto'].forEach(function (id) { var e = document.getElementById(id); if (e) row.appendChild(e); });   /* pool: the company's rounds beside the round (FIGHT SCREEN 8, rule 521(d)) */
    bot.insertBefore(row, bot.firstChild);
    try { window.dispatchEvent(new Event('resize')); } catch (_e) {}
    return true;
  }
  /* THE PHONE'S LOOK (UI [the phone's look], rule 67a, 10/9): the cracked iPhone on the map in the bar's hand.
     The object is his (9/23 a cracked iPhone, 9/27 one crack, his A) and stays: the rail, the chips, the island,
     the one fracture, no tape. What changes is what it shares with the bar: the game's faces (CASING stamps the
     handles and the hour, ROM prints the posts), ink that passes the sun test on every post, a hard contact edge
     instead of the soft glow (71's drop shadow), and the family faces as cardboard cards from the same board as
     the bar, the one you are lit in the bar's amber, every one 44 points. 44 points for three faces needs 132 of
     glass, so the phone is 156 wide (still 19.5 by 9); a skin that sets its own width still wins. */
  var PHONE_CSS = ''
    + 'html body #cityfeed{--skin-phonew:156px;box-shadow:0 2px 0 #000,inset 0 1px 0 var(--skin-casetop,rgba(240,232,208,.34)),inset 0 -2px 3px rgba(0,0,0,.55)}'
    + 'html body #cityfeed.ring{box-shadow:0 0 0 2px rgba(216,180,90,.9),0 3px 0 #000,inset 0 1px 0 var(--skin-casetop,rgba(240,232,208,.34)),inset 0 -2px 3px rgba(0,0,0,.55)}'
    /* the status row: the hour stamped, the signal and the battery bright enough for the sun */
    + 'html body #cityfeedbar{color:#e2d3ab;border-bottom-color:#2e261a}'
    + 'html body #cityfeedclock{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:9px;letter-spacing:.5px;color:#eadcb4}'
    + 'html body #cityfeedsig{color:#c4b690}'
    + 'html body #cityfeedbatt{--skin-batt:#c4b690}'
    /* the posts: the handle and the words printed in ROM, every ink 4.5 to 1 in the sun. UI THREE 11/11, ask row 559 (PLUMBER 8,
       THE CASING FACE): the handles ('@waterline', '@marisol_v') are lowercase and CASING is caps only, so on his phone each fell
       back to another font; the handle now prints in the feed's own ROM, its gold and its size kept. */
    + 'html body #cityfeed .fp .who{font-family:"BohemiaROM",ui-monospace,monospace;font-size:9px;letter-spacing:.5px;color:#ead08e}'
    + 'html body #cityfeed .fp.mine .who{color:#a8f0e2} html body #cityfeed .fp.world .who{color:#f0c47e}'
    + 'html body #cityfeed .fp .txt{font-family:"BohemiaROM",ui-monospace,monospace;color:#ddd2b6}'
    /* the family: cardboard cards, read from the left, the one you are lit amber, 44 points each */
    + 'html body #actflip{gap:3px;padding:4px 5px 5px}'
    + 'html body #actflip .af{min-width:44px;min-height:44px;box-sizing:border-box;border:0;border-radius:2px;padding:3px 2px 4px;'
    +   'background:linear-gradient(rgba(12,8,4,.25),rgba(12,8,4,.25)),#3a2c1e var(--bm-cardboard) 0 0/128px 128px;'
    +   'box-shadow:inset 0 1px 0 rgba(255,220,170,.22),inset 0 -2px 0 rgba(0,0,0,.45),0 1px 0 #000}'
    /* UI THREE 11/11 (ask row 559, THE CASING FACE): a family card's name ('Cyrus') is mixed case in the caps-only CASING, so its
       small letters fell back to another font; stamped in capitals like every name on a card (the hall's JAMAL VANCE) */
    + 'html body #actflip .af .afn{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:8px;letter-spacing:.3px;line-height:1.1;color:#f2e4c6;text-transform:uppercase}'
    + 'html body #actflip .af .afy{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:7px;letter-spacing:.4px;color:#e0c890;opacity:1}'
    + 'html body #actflip .af.now{background:linear-gradient(#f4cf7c,#d9a650);border:0;box-shadow:inset 0 1px 0 rgba(255,240,200,.6),inset 0 -2px 0 rgba(70,40,10,.55),0 1px 0 #000}'
    + 'html body #actflip .af.now .afn{color:#120c06} html body #actflip .af.now .afy{color:#3a2208}'
    + 'html body #actflip .af canvas{border-radius:0;box-shadow:0 0 0 1px #0d0a07}'
    /* THE RESHUFFLE (UI [glass face]): the '?' that stood in for an arrow becomes the drawn ring on a pane of glass, a strip
       of its own under the face, 24 points tall and the card's width, so it never sits on the face and the flip keeps
       the whole card above it (44 points and more). The '?' stays in the page for a screen reader, painted at nothing */
    + 'html body #actflip .af:has(.afr){padding-bottom:31px}'
    + 'html body #actflip .af .afr{top:auto;left:3px;right:3px;bottom:3px;width:auto;height:24px;box-sizing:border-box;border:1px solid #0d0a07;border-radius:2px;'
    +   'font-size:0;color:transparent;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.18)}'
    /* THE ARROW DIED (Paolo 10/10, the seventh votes: 'hell no'): the strip says the word, stamped, AGAIN */
    + 'html body #actflip .af .afr::before{content:"AGAIN";display:block;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:9px;letter-spacing:.8px;line-height:1;color:#f2e4c6}'
    + 'html body #actflip .af .afr:active{background:linear-gradient(#f4cf7c,#d9a650)}'
    /* one of you so far: the card reads from the left, the face then the name, never a label centred in a box (71) */
    + 'html body #actflip .af:only-child{display:grid;grid-template-columns:28px auto;grid-template-rows:auto auto;column-gap:8px;row-gap:2px;'
    +   'justify-content:start;justify-items:start;align-content:center;padding:4px 8px}'
    + 'html body #actflip .af:only-child canvas{grid-row:1/3;grid-column:1} html body #actflip .af:only-child .afn{font-size:10px;align-self:end}'
    + 'html body #actflip .af:only-child .afy{font-size:8px;align-self:start}'
    /* the customize row's buttons are pressed too: 44 points, cardboard, the picked one amber */
    + 'html body #actedit .aeb{height:44px;border:0;border-radius:2px;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;color:#f2e4c6;'
    +   'background:linear-gradient(rgba(12,8,4,.25),rgba(12,8,4,.25)),#3a2c1e var(--bm-cardboard) 0 0/128px 128px;box-shadow:inset 0 1px 0 rgba(255,220,170,.22),0 1px 0 #000}'
    + 'html body #actedit .aeb.on{color:#120c06;background:linear-gradient(#f4cf7c,#d9a650)}'
    /* THE PHONE SHOWS TWO JOBS (UI [the phone shows two jobs], rule 148, Paolo 10/24: 'the phone really should only be
       displaying the top two jobs, the two highest paying jobs in the whole Bohemia city, and it doesn't need to display so
       much information, it's overkill with the amount of text you put on the phone'). The face is the hour and two cards;
       the chat stream (#cityfeedlist, still fed underneath for whoever reads it) is off the glass. A card is a thumb's 44
       points: the short what printed (ROM, one line), under it the stars (146(e)'s 7-point star), the pay beside the bar's
       own battery mark and the place stamped (CASING) at the right. The one marked for the map is lit amber like the speed
       you are at, shows the job's full words and the one touch that goes, and beats with the road. */
    + 'html body #cityfeed #cityfeedlist,html body #cityfeed #cityfeedfade{display:none!important}'
    /* A SMALL LIST IS A SMALL PHONE (UI [eyes: the empty phone], rule 150, EYES 10/24 item 20: on 10/24m the two jobs sat
       at the top of a full 19.5 by 9 slab and the bottom two thirds was black glass over a third of the map). The closed
       phone is as tall as what it holds: the hour and the jobs, the rail and the crack drawn round them; a picked job's
       longer words grow it, and it never grows past the handset's 19.5 by 9. Under the jobs is the phone's home strip, a thumb's
       48 points with the home bar drawn on it: the one place on the face that opens the phone (a job card marks the road). */
    + 'html body #cityfeed{height:auto;max-height:calc(var(--skin-phonew,132px) * 19.5 / 9)}'
    + 'html body #cityfeedscreen::after{content:"";flex:0 0 48px;order:99;background:linear-gradient(#c4b690,#c4b690) center 36px/40px 3px no-repeat}'
    + 'html body #bmboard{flex:0 0 auto;position:relative;z-index:1;padding:6px 5px 3px}'
    + 'html body #bmboard .fp.job{display:flex;flex-direction:column;justify-content:center;gap:4px;margin:0 0 5px;padding:6px 6px 6px 7px;min-height:44px;box-sizing:border-box;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;'
    +   'border-radius:2px;background:rgba(240,196,126,.08);box-shadow:inset 2px 0 0 #f0c47e}'
    + 'html body #bmboard .fp.job .txt{margin:0;line-height:1.15;white-space:nowrap;overflow:hidden}'
    + 'html body #bmboard .fp.job .meta{display:flex;align-items:center;gap:6px;margin:0;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:9px;letter-spacing:.5px;line-height:1;color:#eadcb4;white-space:nowrap}'
    + 'html body #bmboard .fp.job .meta .bmstars{line-height:1}'
    + 'html body #bmboard .fp.job .meta .bmstar{vertical-align:top}'
    + 'html body #bmboard .fp.job .meta .pay{display:inline-flex;align-items:center;gap:2px;color:#f4e2b4}'
    + 'html body #bmboard .fp.job .meta .batt{width:10px;height:10px;image-rendering:pixelated;display:block}'
    + 'html body #bmboard .fp.job .meta .at{margin-left:auto;color:#f0c47e;overflow:hidden}'
    + 'html body #bmboard .fp.job.picked{background:#e8bb62;box-shadow:inset 0 1px 0 #ffe2a0,inset 0 -2px 0 #8a5a1c;outline:2px solid transparent;outline-offset:1px;animation:bm-roadbeat 500ms steps(1,end) infinite}'
    + 'html body #bmboard .fp.job.picked .txt{white-space:normal;line-height:1.3}'
    /* UI [the ten changes], change 2: the picked card beats with the road's dots (its delay set on the map's clock) and says the next touch */
    + '@keyframes bm-roadbeat{0%{outline-color:#f0b44c}50%{outline-color:transparent}}'
    + 'html body #bmboard .fp.job .go{padding:3px 4px 4px;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:9px;letter-spacing:.5px;line-height:1.2;color:#f2e4c6;background:#1f1710;box-shadow:0 1px 0 #000}'
    + 'html body #bmboard .fp.job.picked .txt,html body #bmboard .fp.job.picked .meta,html body #bmboard .fp.job.picked .meta .pay,html body #bmboard .fp.job.picked .meta .at{color:#120c06}'
    /* YOUR JOBS and DROP (UI [the PC playtest: the UI's part] (5)): the job he holds is a receipt pinned above the offers, its DROP
       a red tin tag he can see; armed, the cost printed and two answers, DROP IT in red tin, KEEP IT in plain tin, 44 points each */
    + 'html body #bmheld{flex:0 0 auto;position:relative;z-index:1;padding:6px 5px 0}'
    + 'html body #bmheld .fp.held{margin:0 0 5px;padding:5px 5px 5px 7px;box-sizing:border-box;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;box-shadow:0 1px 0 #000;pointer-events:auto;border-radius:0}'
    + 'html body #bmheld .hrow{display:flex;align-items:center;gap:5px}'
    + 'html body #bmheld .hcol{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:3px}'
    + 'html body #cityfeed #bmheld .fp.held .txt{margin:0;font-family:"BohemiaROM",ui-monospace,monospace;font-size:10px;line-height:1.2;color:#1f1710;white-space:normal;overflow:hidden;max-height:2.4em}'
    + 'html body #bmheld .fp.held>.meta{margin-top:4px}'
    + 'html body #bmheld .meta{display:flex;align-items:center;gap:5px;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:9px;letter-spacing:.5px;line-height:1;color:#3a2e20;white-space:nowrap}'
    + 'html body #bmheld .meta .yours{color:#7a3d10} html body #bmheld .meta .pay{display:inline-flex;align-items:center;gap:2px} html body #bmheld .meta .batt{width:10px;height:10px;image-rendering:pixelated;display:block}'
    + 'html body #bmheld .meta .at{margin-left:auto;overflow:hidden}'
    + 'html body #bmheld button{flex:0 0 auto;min-width:44px;min-height:44px;padding:0 6px;border:0;border-radius:0;cursor:pointer;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:10px;letter-spacing:.8px;-webkit-tap-highlight-color:transparent}'
    + 'html body #bmheld button.drop,html body #bmheld button.yes{color:#f6e8d0;background:#9a3324;box-shadow:inset 0 1px 0 #d27a5e,inset 0 -2px 0 #4e1208,0 1px 0 #000}'
    + 'html body #bmheld button.no{color:#1f1710;background:#b9ad92;box-shadow:inset 0 1px 0 #e6dcc4,inset 0 -2px 0 #6a5c44,0 1px 0 #000}'
    + 'html body #bmheld .cost{margin:5px 0 4px;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:9px;letter-spacing:.4px;line-height:1.3;color:#4e1006}'
    + 'html body #bmheld .asks{display:flex;gap:5px} html body #bmheld .asks button{flex:1 1 0}'
    /* WHEN THE PHONE TURNS (UI [landscape], rule 50b, his Pocket City 2 shot 06): the same buttons re-laid to the corners.
       The bar stays across the top, the speed pad keeps the bottom right (the big action's corner), and the phone, which
       carries the family's faces, goes to the LEFT, where Pocket City keeps its face: from under the bar (its box starts at the bar's foot) to the foot of the
       glass. 390 points of height hold a phone 150 wide at 19.5 by 9 (325 tall); the face row tightens so three faces
       stay 44 points. One class of screen (a phone on its side: landscape, under 500 tall); portrait is untouched. */
    /* THE FLIP OFF THE FACE (UI [the flip off the face], Paolo's eleventh votes: 'you click the phone and it's in the
       menu; it will never be on the UI display of the phone itself'): the family's strip never shows on the phone's face;
       after the first crisis (rule 85) the opened phone's bar carries one entry, SWITCH TIMELINE, and the same strip opens
       under it; before the crisis the entry does not exist. DYNASTY's strip and its flip are used as they are. */
    + 'html body #cityfeedscreen > #actflip{display:none!important}'
    + 'html body #bmtimes{min-height:44px;margin:0 8px 0 auto;padding:0 12px;border:0;border-radius:0;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;'
    +   'filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:11px;letter-spacing:.8px;text-align:left;cursor:pointer}'
    + 'html body #bmtimes.on{color:#120c06;background:linear-gradient(#f4cf7c,#d9a650);filter:none;box-shadow:inset 0 1px 0 rgba(255,240,200,.6),inset 0 -2px 0 rgba(70,40,10,.55)}'
    + 'html body #bmtimespanel{flex:0 0 auto;display:none;padding:10px 10px 12px;background:linear-gradient(rgba(12,8,4,.32),rgba(12,8,4,.32)),#3a2c1e var(--bm-cardboard) 0 0/192px 192px;box-shadow:0 2px 0 #000}'
    + 'html body #bmtimespanel.on{display:block}'
    + 'html body #bmtimespanel .bmth{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:11px;letter-spacing:.8px;color:#eadcb4;margin:0 0 8px}'
    + 'html body #bmtimespanel #actflip{display:flex!important;justify-content:flex-start;align-items:flex-start;gap:6px;border:0;padding:0}'
    + 'html body #bmtimespanel #actflip .af{flex:0 0 96px;width:96px;max-width:96px}'   /* the cards keep a card's width, not the glass's */
    + 'html body #bmtimespanel #actflip .af:has(.afr){padding-bottom:51px}'   /* the opened phone makes every press 44 tall, AGAIN too: the card makes room under the name */
    + 'html body #phonebar{padding-left:60px}'   /* the shell's gear sits over the bar's left end (8..52) */
    /* NO BANDS AT ANY WIDTH (UI [the sideways sides]): the column's 640 cap and its 6 points of padding made a flat strip of
       the page's brown-grey down each side, 6 points upright, 102 on its side, more on a tablet. The map goes to the glass
       at every width, the way Battle Brothers' map fills the screen; the bar runs the whole width with it. */
    + 'html body .wrap:has(#stage){max-width:none;padding:0}'
    + 'html body .wrap:has(#stage) #menubar{margin:0}'   /* it pulled itself out over the 6 points of padding that is gone */
    + '@media (orientation:landscape) and (max-height:500px){'
    /* AND NO BANDS (UI [the sideways sides], Paolo 10/10 on the sideways map: 'what's up with the brown-grey sides, man'):
       the city's column was capped at 640 with 6 points of padding, so on a phone on its side two flat bands of the
       page's brown-grey framed the map. The map goes to the glass, edge to edge, the way Battle Brothers' map fills the
       screen at any width; the bar runs the whole width with it. The phone moves right of the shell's gear (8..52). */
    +   'html body #cityfeed{--skin-phonew:150px;left:58px!important;right:auto!important;top:4px!important}'
    +   'html body #actflip{gap:2px;padding:4px 2px 5px}'
    + '}';
  /* THE ROSTER AND THE POSTS (UI [the roster and the posts look], 10/10; Paolo 10/10: 'THIS UI IS ASS', 'the UI is so dog
     shit I can't even judge this'). RUN TWO's company screen (BOHEMIA_ROSTER_SCREEN.html) and the settlement's hire cards in
     the materials, their files untouched: the bar a strip of the cut cardboard, DONE a receipt tag; the line's cells cracked
     glass, a man stood on a cardboard backing with his name on a receipt tab; HIS PAGE a taped cardboard card (Battle
     Brothers' man page: the portrait, the story, the stats with stars, the gear, the perks), the stats printed on a receipt
     with the stars drawn; the gear and the bag as glass and cardboard pockets wearing the item icons; the level-up pick lit
     amber like the speed you are at, the perks as receipt tags; the hire cards the same card. The game's two faces, every
     word left-read, every pressed thing 44 points. */
  var CARD_BG = 'var(--u-tape-board-plain,#3a2c1e)';   /* THE TAPE (UI FIFTEEN 12/8, rule 597(f)): a man's card is the tape's picture, the cardboard gone */
  /* ONE MAN'S CELL (UI ELEVEN 12/6/26, VAMILY rule 547, Paolo 12/6: 'why does it look like it's not meshing with the other UI we
     already have for picking characters'; records/BOHEMIA_UI_ELEVEN_ONE_WAY_TO_PICK_YOUR_MEN_12_6_26.md): the crew screen's line cell
     is the game's one picker for men. Its look is written ONCE, here, for every place that draws it: the crew screen's line
     (html[data-bm-roster]) and BohemiaManPicker (slices/bohemia_man_picker.js, '.bm-mp', the pit, the yard, the doctor); the KIT
     dresses both from MAN_CELLS. The rules are the crew screen's as they were, byte for byte, the up badge moved in with them. */
  var MAN_CELLS = ['html[data-bm-roster] ', '.bm-mp '];
  function manCells(x) { return MAN_CELLS.map(function (s) { return s + x; }); }
  function manCellCss(S) {
    return S + '.cell{border:1px solid #0d0a07;border-radius:2px;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.12)}'
      + S + '.cell.full{background:' + CARD_BG + ';border-color:#0d0a07;box-shadow:inset 0 1px 0 rgba(255,220,170,.22),inset 0 -2px 0 rgba(0,0,0,.45),0 1px 0 #000}'
      + S + '.cell.sel{border-color:#0d0a07;outline:2px solid #f4cf7c;outline-offset:-1px}'
      + S + '.cell.over{outline:2px dashed #f4cf7c}'
      + S + '.cell>b{left:2px;right:2px;bottom:2px;padding:1px 2px;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;font-size:8px;letter-spacing:.3px;'
      +   'text-align:left;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;text-shadow:none;white-space:nowrap;overflow:hidden}'
      + S + '.cell i.up{background:linear-gradient(#f4cf7c,#d9a650);box-shadow:0 1px 0 #000}';
  }
  var ROSTER_CSS = FACES
    + 'html[data-bm-roster] body{font-family:"BohemiaROM",ui-monospace,monospace;background:#120e0a}'
    + 'html[data-bm-roster] #bar{background:var(--bm-cardedge-up) bottom left/252px 10px repeat-x,' + CARD_BG + ';border-bottom:0;box-shadow:0 1px 0 #000;padding-bottom:14px}'
    + 'html[data-bm-roster] #bar .t{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:.8px;font-size:15px;color:#f2e4c6}'
    + 'html[data-bm-roster] #done{border:0;border-radius:0;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));'
    +   'font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:.8px;text-align:left;padding:0 12px}'
    + 'html[data-bm-roster] .h,html[data-bm-roster] .ln{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;letter-spacing:.6px;color:#e2d3ab}'
    + manCellCss('html[data-bm-roster] ')   /* ONE MAN'S CELL (UI ELEVEN 12/6, rule 547): the line's cell, written once below */
    /* his page */
    + 'html[data-bm-roster] #card{position:relative;border:0;border-radius:2px;padding:14px 12px 12px;background:' + CARD_BG + ';box-shadow:inset 0 1px 0 rgba(255,220,170,.22),inset 0 -2px 0 rgba(0,0,0,.45),0 2px 0 #000}'
    + 'html[data-bm-roster] #card::before{content:"";position:absolute;top:-6px;left:50%;width:64px;height:14px;margin-left:-32px;background:var(--bm-tape) center/100% 100%;transform:rotate(-2deg);pointer-events:none}'
    + 'html[data-bm-roster] .face{border:1px solid #0d0a07;border-radius:0;box-shadow:0 0 0 2px #16130f,0 2px 0 2px #000;background:#0b0907}'
    + 'html[data-bm-roster] .nm{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:.8px;font-size:15px;color:#f4cf7c}'
    + 'html[data-bm-roster] .sub{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;letter-spacing:.5px;color:#eadcb4}'
    + 'html[data-bm-roster] .pain{font-style:normal;color:#f0e4c8;font-family:"BohemiaROM",ui-monospace,monospace}'
    + 'html[data-bm-roster] .xpbar{height:8px;border:1px solid #0d0a07;border-radius:0;background:#16130f var(--bm-glass) center/cover}'
    + 'html[data-bm-roster] .xpbar i{background:linear-gradient(#f4cf7c,#d9a650)}'
    + 'html[data-bm-roster] .stats{padding:9px 10px 14px;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));gap:3px 14px}'
    + 'html[data-bm-roster] .stats div{border-bottom:1px dotted rgba(42,34,26,.35);align-items:center}'
    /* THE COMPANY SCREEN (UI [the company screen, Battle Brothers simple], 10/25): his eight numbers printed on the receipt as
       icon and number, no box of their own; the level-up's picks the same eight on glass, the picked ones lit amber; the
       stash's tabs and his DISMISS receipt tags (DISMISS in the red ink of a cut-off notice); the comparison's slot lit */
    + 'html[data-bm-roster] .stats>div{background:none;border:0;border-bottom:1px dotted rgba(42,34,26,.35);border-radius:0;color:#1f1710;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;font-size:14px}'
    + 'html[data-bm-roster] .stats{padding:8px 10px 12px;gap:2px 10px}'
    + 'html[data-bm-roster] .lugrid button{border:1px solid #0d0a07;border-radius:2px;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.12);color:#f2e4c6}'
    + 'html[data-bm-roster] .lugrid button .v{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400}'
    + 'html[data-bm-roster] .lugrid button small{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;color:#e2d3ab}'
    + 'html[data-bm-roster] .lugrid button.on{border-color:#0d0a07;background:linear-gradient(#f4cf7c,#d9a650);color:#120c06}'
    + 'html[data-bm-roster] .lugrid button.on .v b{color:#1d5a12} html[data-bm-roster] .lugrid button.on small{color:#3a2a12}'
    + 'html[data-bm-roster] .levelup>b,html[data-bm-roster] #tabs .n{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;letter-spacing:.6px}'
    + 'html[data-bm-roster] #tabs .n{color:#e2d3ab}'   /* the stash's head reads in the sun (4.5 to 1, the old line head's ink) */
    + 'html[data-bm-roster] #tabs button,html[data-bm-roster] #dismiss,html[data-bm-roster] #keep{border:0;border-radius:0;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:.6px}'
    + 'html[data-bm-roster] #tabs button.on{filter:none;transform:translateY(1px);box-shadow:inset 0 -3px 0 #1f1710}'   /* the tab you are on is pressed in; amber is kept for the thing to do (a perk waiting) */
    + 'html[data-bm-roster] #tabs button.perk{color:#120c06;background:linear-gradient(#f4cf7c,#d9a650)}'
    + 'html[data-bm-roster] #dismiss{color:#8a1d0e}'
    + 'html[data-bm-roster] #letgo{border:0;border-radius:0;color:#fbe9dc;background:linear-gradient(#9c2b18,#6e1b0e);box-shadow:inset 0 1px 0 rgba(255,200,170,.35),0 1px 0 #000;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:.8px}'
    + 'html[data-bm-roster] .ask b{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;color:#f4b8a0}'
    + 'html[data-bm-roster] .gslot.cmp,html[data-bm-roster] .gslot.pick,html[data-bm-roster] #bag .slot.sel{outline:2px solid #f4cf7c;outline-offset:-1px}'
    + 'html[data-bm-roster] .gslot b.v{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400}'
    + 'html[data-bm-roster] #bag .slot b{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;text-shadow:0 1px 0 #000}'
    + 'html[data-bm-roster] .stats div>span:first-child{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;letter-spacing:.4px}'
    + 'html[data-bm-roster] .stats .stars,html[data-bm-roster] .stats .bmstars{display:inline;margin-left:3px;letter-spacing:0;vertical-align:baseline}'
    + 'html[data-bm-roster] .stats .stars .bmstar:first-child{margin-left:0}'
    + 'html[data-bm-roster] .gain{color:#1d5a12;font-family:"BohemiaCasing",ui-sans-serif,sans-serif}'
    + 'html[data-bm-roster] .gslot{border:1px solid #0d0a07;border-radius:2px;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.12);color:#f2e4c6;text-align:left;padding:4px;min-height:64px}'
    + 'html[data-bm-roster] .gslot.full{background:linear-gradient(rgba(12,8,4,.45),rgba(12,8,4,.45)),#16130f var(--bm-glass) center/cover}'
    + 'html[data-bm-roster] .gslot i{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;color:#e2d3ab;letter-spacing:.4px}'
    + 'html[data-bm-roster] .gslot .bm-icon{display:block;margin:2px 0}'
    + 'html[data-bm-roster] .gslot.over,html[data-bm-roster] .slot.over{outline:2px dashed #f4cf7c}'
    + 'html[data-bm-roster] .perks{font-family:"BohemiaROM",ui-monospace,monospace;color:#eadcb4}'
    /* climbing: the pick lit amber, the perks receipt tags */
    + 'html[data-bm-roster] button.pick{border:0;border-radius:2px;color:#120c06;background:linear-gradient(#f4cf7c,#d9a650);box-shadow:inset 0 1px 0 rgba(255,240,200,.6),inset 0 -2px 0 rgba(70,40,10,.55),0 1px 0 #000;'
    +   'font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:.8px;text-align:left;padding:0 12px}'
    + 'html[data-bm-roster] .plist button{border:0;border-radius:0;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));'
    +   'font-family:"BohemiaCasing",ui-sans-serif,sans-serif;letter-spacing:.4px;padding:6px 8px 8px}'
    + 'html[data-bm-roster] .plist button i{font-family:"BohemiaROM",ui-monospace,monospace;color:#3e1608;letter-spacing:0}'
    + 'html[data-bm-roster] #said{font-family:"BohemiaROM",ui-monospace,monospace;color:#eadcb4}'
    + 'html[data-bm-roster] #bag .slot{border:1px solid #0d0a07;border-radius:2px;background:#16130f var(--bm-glass) center/cover;box-shadow:inset 0 1px 0 rgba(255,236,200,.12);color:#f0e2c4;font-family:"BohemiaROM",ui-monospace,monospace}'
    + 'html[data-bm-roster] #bag .slot.full{background:' + CARD_BG + '}'
    + 'html[data-bm-roster] #ghost{border:0;border-radius:0;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;font-family:"BohemiaCasing",ui-sans-serif,sans-serif}'
    + 'html[data-bm-roster] #done:active,html[data-bm-roster] .plist button:active{filter:none;transform:translateY(1px)}'
    /* the drawn stars, wherever a star was typed */
    + '.bmstar{display:inline-block;width:7px;height:7px;margin-left:1px;background:var(--bm-mark-star) 0 0/7px 7px no-repeat;image-rendering:pixelated;vertical-align:baseline}'
    + 'html[data-bm-roster] .stats .bmstar,#sheet .hstats .bmstar{background-image:var(--bm-mark-star-ink)}'
    /* THE SCREENS PAST THE PHONE (UI [the screens past the phone], rule 62's four classes, 10/22): from 700 wide (a phone on
       its side, a tablet) up to where the screen's own laptop rule takes over at 1100, the company screen stops being the
       phone's column stretched: Battle Brothers' way, the line and who wears what on the left, his page and the bag beside
       it on the right, held in view while the left scrolls */
    + '';   /* (the 10/22 tablet columns: the company screen lays itself out from 700 wide since UI 10/25, Battle Brothers' shape) */
  /* the hire cards at the settlement's hall (RUN TWO's .hire): the same card as a man's page */
  var HIRE_CSS = ''
    + 'html body #sheet .hire{position:relative;border:0;border-radius:2px;padding:12px 8px 8px;margin-top:12px;background:' + CARD_BG + ';box-shadow:inset 0 1px 0 rgba(255,220,170,.22),inset 0 -2px 0 rgba(0,0,0,.45),0 2px 0 #000}'
    + 'html body #sheet .hire::before{content:"";position:absolute;top:-6px;left:50%;width:56px;height:14px;margin-left:-28px;background:var(--bm-tape) center/100% 100%;transform:rotate(2deg);pointer-events:none}'
    + 'html body #sheet .hire .face{border:1px solid #0d0a07;border-radius:0;box-shadow:0 0 0 2px #16130f,0 2px 0 2px #000}'
    + 'html body #sheet .hire .nm{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;letter-spacing:.8px;font-size:12px;color:#f4cf7c}'
    + 'html body #sheet .hire .hstats{margin-top:6px;padding:6px 8px 10px;color:#1f1710;background:#e2dac6 var(--bm-receipt) center/100% 100%;filter:drop-shadow(0 1px 0 rgba(0,0,0,.85));'
    +   'font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:10px;letter-spacing:.4px}'   /* the stamped face: the dot face thins to grey at 10 points */
    + 'html body #sheet .hire .hstats span{color:#1f1710;display:inline-flex;align-items:baseline;gap:0;white-space:nowrap}'
    + '.bmstar{display:inline-block;width:7px;height:7px;margin-left:1px;background:var(--bm-mark-star) 0 0/7px 7px no-repeat;image-rendering:pixelated;vertical-align:baseline}'
    + 'html body #sheet .hire .hstats .bmstar{background-image:var(--bm-mark-star-ink)}'
    + 'html body #sheet .hire .hstats .bmstar:first-of-type{margin-left:3px}';   /* __THE_STARS_SIT_WITH_THE_WORDS__: a point of air after the number */
  /* every typed star becomes a drawn one: the text node is split, the star count kept for a screen reader */
  function drawStars(root) {
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), hits = [], n;
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('★') >= 0) hits.push(n);
    hits.forEach(function (t) {
      var par = t.parentNode, txt = t.nodeValue, k = (txt.match(/★/g) || []).length;
      if (par && par.setAttribute && !par.getAttribute('aria-label')) par.setAttribute('aria-label', (par.textContent || '').replace(/★/g, '').trim() + (k ? ', ' + k + ' star' + (k > 1 ? 's' : '') : ''));
      var frag = document.createDocumentFragment(), parts = txt.split('★');
      parts.forEach(function (p, i) { if (p) frag.appendChild(document.createTextNode(p)); if (i < parts.length - 1) { var s = document.createElement('i'); s.className = 'bmstar'; s.setAttribute('aria-hidden', 'true'); frag.appendChild(s); } });
      par.replaceChild(frag, t);
    });
  }
  function starVars() {
    var R = document.documentElement.style;
    if (!R.getPropertyValue('--bm-mark-star')) { R.setProperty('--bm-mark-star', 'url(' + starCap('#f4cf7c').toDataURL('image/png') + ')');   /* __THE_STARS_SIT_WITH_THE_WORDS__ */
      R.setProperty('--bm-mark-star-ink', 'url(' + starCap('#3e1608').toDataURL('image/png') + ')'); }
    /* WORLD [the job tells the truth, in blood] (rule 208(b), Paolo 10/25: 'make sure on the job the stars are red'): a job's stars, {red: true} */
    if (!R.getPropertyValue('--bm-mark-star-red')) {   /* red, with a pixel of bone round it, so it reads on paper, on tin and on the blood */
      var rc = starCap('#efe6d0'), rg = rc.getContext('2d'), rr = starCap('#b8261b'); rg.globalCompositeOperation = 'source-over';
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) { rg.drawImage(starCap('#efe6d0'), d[0], d[1]); }); rg.drawImage(rr, 0, 0);
      R.setProperty('--bm-mark-star-red', 'url(' + rc.toDataURL('image/png') + ')'); }
  }
  function dressRoster() {
    if (!document.getElementById('lines') || !document.getElementById('card') || !document.getElementById('bag')) return false;
    rootVars(); starVars();
    if (!document.documentElement.style.getPropertyValue('--bm-cardedge-up')) {
      var e = cardedge(), f = document.createElement('canvas'); f.width = e.width; f.height = e.height; var fg = f.getContext('2d');
      fg.translate(0, e.height); fg.scale(1, -1); fg.drawImage(e, 0, 0);
      document.documentElement.style.setProperty('--bm-cardedge-up', 'url(' + f.toDataURL('image/png') + ')');
    }
    document.documentElement.setAttribute('data-bm-roster', '');
    style('bm-roster', ROSTER_CSS);
    var busy = false, paint = function () {
      if (busy) return; busy = true;
      try {
        drawStars(document.getElementById('card'));
        var RS = window.BohemiaRosterScreen && BohemiaRosterScreen.state, m = RS && RS.crew && RS.crew[RS.sel];
        /* his gear wears its icons, the bag its icons, by the screen's own state (slot and position) */
        if (m) Array.prototype.forEach.call(document.querySelectorAll('#card .gslot'), function (g) {
          var it = m.gear && m.gear[g.dataset.slot], old = g.querySelector('.bm-icon');
          if (g.dataset.collar === 'gone') { if (old) old.remove(); return; }   /* DOGS ONE (rule 603): over a fight, his dog was killed: the slot is empty (Battle Brothers' collar goes with it), whatever the save still holds until the fight ends */
          if (!it) { if (old) old.remove(); return; }
          if (old && old.dataset.id === it.id) return; if (old) old.remove();
          var ic = itemIcon(it, 30); ic.dataset.id = it.id; var lab = g.querySelector('i'); g.insertBefore(ic, lab ? lab.nextSibling : g.firstChild);
        });
        if (RS) Array.prototype.forEach.call(document.querySelectorAll('#bag .slot'), function (b, i) {
          if (b.dataset.bag == null && b.classList.contains('tile')) return;
          if (b.classList.contains('off')) return;   /* the company screen's TAKE OFF (UI 10/25): a word, no item */
          var it = RS.bag && RS.bag[b.dataset.bag != null ? +b.dataset.bag : i], old = b.querySelector('.bm-icon');   /* the stash is filtered: a tile names its own place in the bag */
          if (!it) { if (old) old.remove(); return; }
          if (old && old.dataset.id === it.id) return; if (old) old.remove();
          var gi = b.querySelector('i'); if (gi) gi.style.display = 'none';
          var ic = itemIcon(it, 30); ic.dataset.id = it.id; b.insertBefore(ic, b.firstChild);
        });
      } catch (e) {}
      busy = false;
    };
    try { new MutationObserver(paint).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    paint();
    try { document.fonts.load('15px "BohemiaCasing"'); document.fonts.load('11px "BohemiaROM"'); } catch (e) {}
    return true;
  }
  function dressPosts() {
    var body = document.getElementById('sbody'); if (!body) return false;
    rootVars(); starVars(); style('bm-hire', HIRE_CSS);
    var busy = false, paint = function () { if (busy) return; busy = true; try { drawStars(body); } catch (e) {} busy = false; };
    try { new MutationObserver(paint).observe(body, { childList: true, subtree: true }); } catch (e) {}
    paint(); return true;
  }
  /* the entry exists only after the first crisis; the strip moves into its panel the first time it is opened */
  function flipOffTheFace() {
    var bar = document.getElementById('phonebar'), wrap = document.getElementById('phonewrap'), box = document.getElementById('actflip');
    var face = document.getElementById('cityfeedscreen'), btn = document.getElementById('bmtimes'), panel = document.getElementById('bmtimespanel');
    if (!bar || !wrap) return;
    var open = false; try { open = !!(window.BohemiaActs && BohemiaActs.crisisStarted()); } catch (e) {}
    if (!open) {
      if (btn) btn.remove();
      if (panel) { if (box && box.parentNode === panel && face) face.insertBefore(box, document.getElementById('cityfeedfade')); panel.remove(); }
      return;
    }
    if (!panel) {
      panel = document.createElement('div'); panel.id = 'bmtimespanel'; panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', 'switch timeline');
      var h = document.createElement('div'); h.className = 'bmth'; h.textContent = 'WHO YOU ARE, AND WHEN';   /* draft:true */
      panel.appendChild(h); bar.parentNode.insertBefore(panel, bar.nextSibling);
    }
    if (!btn) {
      btn = document.createElement('button'); btn.id = 'bmtimes'; btn.type = 'button'; btn.textContent = 'SWITCH TIMELINE';   /* draft:true */
      var close = document.getElementById('phoneclose'); bar.insertBefore(btn, close || null);
      btn.addEventListener('click', function (ev) {
        try { ev.stopPropagation(); } catch (e) {}
        var on = !panel.classList.contains('on'), bx = document.getElementById('actflip');
        if (on && bx && bx.parentNode !== panel) panel.appendChild(bx);
        panel.classList.toggle('on', on); btn.classList.toggle('on', on);
        try { if (on && typeof ctActFlipPaint === 'function') ctActFlipPaint(); } catch (e) {}
      });
    }
    if (!wrap.classList.contains('on') && panel.classList.contains('on')) { panel.classList.remove('on'); btn.classList.remove('on'); }   /* the phone closed */
  }
  function dressPhone() {
    if (!document.getElementById('cityfeed')) return false;
    rootVars();
    var R = document.documentElement.style;
    if (!R.getPropertyValue('--bm-mark-skull')) { R.setProperty('--bm-mark-skull', 'url(' + mark('skull', '#eadcb4').toDataURL('image/png') + ')');
      R.setProperty('--bm-mark-skull-ink', 'url(' + mark('skull', '#120c06').toDataURL('image/png') + ')'); }
    style('bm-phone', PHONE_CSS);
    if (!window.__bmFlipOff) { window.__bmFlipOff = setInterval(flipOffTheFace, 600); flipOffTheFace(); }
    /* the city sizes its map from its column when it boots, which can be before this sheet lands: a phone on its side
       then drew the old 628 and left a black band where the column grew (UI [the sideways sides]); ask it to measure again */
    try { setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 0); setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 1500); } catch (e) {}
    return true;
  }
  /* ======================================================================================================
     THE FRONT SCREEN, JUST THE FONT  (UI [the front screen, just the font], 10/18/26)
     PAOLO 10/18: 'the loading screen, the Bohemia title card, I don't want the card behind it, I just want the crazy
     font... the whole front screen looks like dog shit.' (records/BOHEMIA_PAOLO_THE_FRONT_SCREEN_JUST_THE_FONT_NO_PLATE_
     10_18_26.md; this round: records/BOHEMIA_THE_FRONT_SCREEN_JUST_THE_FONT_10_18_26.md)
     MEASURED FIRST: his wordmark is 400 x 130 and fully opaque. 46,248 of its pixels are the grey card (a value under a
     quarter or a saturation under a quarter) and 5,731 are the gold letters with their spray and drips; nothing sits
     between the two. So the card comes out by a rule, not by hand: a pixel stays when it is gold, every kept pixel is his,
     and the letters are cropped to their own ink (321 x 71), drawn at one css pixel a pixel (three on his phone), the
     same size as every pixel around them.
     THE SYSTEM: a cold dark ground everywhere; GOLD ONLY FOR WHAT MATTERS, the name, a pick that is yours and the one next
     thing (rule 117); the gold is the wordmark's own three steps lit from the top (#e6c475, #c8ab63, #a78949); the
     terminal keeps his pick's green (loads B, 9/21) with its lines from the bottom and its real bar; words in the casing
     (stamped) or the ROM (printed) at 10 or 20 css px, where their ten dots a letter land on whole phone pixels; no
     gradient, glow, blur or round corner anywhere (rule 114 D10); every word 4.5 to 1 and again in the sun (rule 73);
     nothing blinks (bible R3); sideways the picks and the terminal stand side by side instead of running off the glass.
     ON ONLY WHERE THE DOOR SAYS SO: #front[data-look="just-the-font"]. The alpha carries data-look="classic" until RUN
     flips it at the cut (rule 93); on a door that does not ask, nothing here runs and the sheet matches nothing.
     ====================================================================================================== */
  var JTF = 'just-the-font';
  function jtfOn() { var f = document.getElementById('front'); return !!(f && f.getAttribute('data-look') === JTF); }
  /* his letters with the card taken out */
  var MARK = null, MARK_WAIT = [], MARK_ASKED = false;
  function keyMark(img) {
    var w = img.naturalWidth, h = img.naturalHeight, c = canvas(w, h), g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    var d = g.getImageData(0, 0, w, h), p = d.data, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (var i = 0; i < p.length; i += 4) {
      var mx = Math.max(p[i], p[i + 1], p[i + 2]), mn = Math.min(p[i], p[i + 1], p[i + 2]);
      if (mx < 64 || (mx - mn) * 4 < mx) { p[i + 3] = 0; continue; }   /* value under a quarter, or saturation under a quarter: the card */
      p[i + 3] = 255;
      var q = i >> 2, x = q % w, y = (q - x) / w;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (x1 < 0) return null;
    g.putImageData(d, 0, 0);
    var out = canvas(x1 - x0 + 1, y1 - y0 + 1);
    out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return out;
  }
  function wantMark(cb) {
    if (MARK) { cb(MARK); return; }
    MARK_WAIT.push(cb); if (MARK_ASKED) return; MARK_ASKED = true;
    var tries = 0;
    (function ask() {   /* his wordmark is a variable in the page, written a little after this file loads */
      if (typeof window.BOH_FRONT_LOGO_B64 !== 'string') { if (++tries < 400) setTimeout(ask, 25); return; }
      var im = new Image();
      im.onload = function () { MARK = keyMark(im); if (!MARK) return; var w = MARK_WAIT; MARK_WAIT = []; w.forEach(function (f) { try { f(MARK); } catch (e) {} }); };
      im.src = 'data:image/png;base64,' + window.BOH_FRONT_LOGO_B64;
    })();
  }
  /* the letters at the largest WHOLE scale that fits room() css pixels across: one on a phone, two on a tablet or a computer */
  var JTF_MARKS = [];
  function markCanvas(room) {
    var c = document.createElement('canvas'); c.className = 'jtf-mark'; c.width = 1; c.height = 1; c._room = room;
    JTF_MARKS.push(c); wantMark(function () { sizeMark(c); }); return c;
  }
  function sizeMark(c) {
    if (!MARK) return;
    if (c.width !== MARK.width || c.height !== MARK.height) {
      c.width = MARK.width; c.height = MARK.height; var g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(MARK, 0, 0);
    }
    var k = Math.max(1, Math.min(4, Math.floor((c._room ? c._room() : innerWidth - 32) / MARK.width)));
    c.style.width = (MARK.width * k) + 'px'; c.style.height = (MARK.height * k) + 'px';
  }
  /* THE VALLEY AT NIGHT, AT THE LETTERS' PIXEL SIZE: one css pixel a pixel, not two (rule 114's first tell is two pixel
     sizes on one screen), and NO SMOOTH FADE ANYWHERE (bible R4: every lumen has a source). The sky is two flat values
     meeting in an ordered band; the ridges are flat silhouettes; the dead grid of the valley; ONE BLOCK STILL HAS POWER,
     its sodium lamps and their pools in two stepped rings (R1, the one wrong thing; R7, the lit street with nobody home);
     the pylons that carried the grid, plotted pixel by pixel so no line has a soft edge. Painted once (R10). */
  function groundBare(w, h) {
    var c = canvas(w, h), g = c.getContext('2d'), img = g.createImageData(w, h), D = img.data, s = 23;
    function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    function put(x, y, k) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= w || y >= h) return; var i = (y * w + x) * 4; D[i] = k[0]; D[i + 1] = k[1]; D[i + 2] = k[2]; D[i + 3] = 255; }
    function line(x0, y0, x1, y1, k) { var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (var i = 0; i <= n; i++) put(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, k); }
    var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    var SKY_HI = [8, 10, 14], SKY_LO = [12, 16, 22], FAR = [9, 11, 15], NEAR = [6, 7, 9], FLOOR = [5, 6, 8], GRID = [12, 14, 18],
        DUST = [17, 19, 24], POLE = [2, 2, 3], LAMP = [255, 208, 138], POOL1 = [58, 42, 20], POOL2 = [30, 23, 13];
    var wide = w > h, hz = Math.round(h * (wide ? 0.72 : 0.58)), x, y, i;
    for (i = 0; i < w * h; i++) { D[i * 4] = SKY_HI[0]; D[i * 4 + 1] = SKY_HI[1]; D[i * 4 + 2] = SKY_HI[2]; D[i * 4 + 3] = 255; }
    /* the sky's last light, low over the ridge: the lower sky meets the upper in a sixteen-step ordered band */
    var band = Math.round(h * 0.14), yb = Math.max(0, hz - 46 - band);
    for (y = yb; y < hz; y++) { var t = Math.min(16, (y - yb) / band * 16); for (x = 0; x < w; x++) if (BAYER[(y & 3) * 4 + (x & 3)] < t) put(x, y, SKY_LO); }
    /* the far ridge, then the near one, flat */
    var far = [], near = [];
    for (x = 0; x < w; x++) { far[x] = Math.round(hz - 36 - Math.sin(x / 94) * 20 - Math.sin(x / 26) * 6 - r() * 2); near[x] = Math.round(hz - 8 - Math.sin(x / 62 + 2) * 12 - r() * 2); }
    for (x = 0; x < w; x++) { for (y = far[x]; y < h; y++) put(x, y, FAR); for (y = near[x]; y < h; y++) put(x, y, NEAR); for (y = hz + 6; y < h; y++) put(x, y, FLOOR); }
    /* the valley floor: the dead grid, its streets as lines that open up toward the glass */
    for (y = hz + 16; y < h; y += 14 + Math.round((y - hz) / 9)) for (x = 0; x < w; x++) if ((x + y) % 3) put(x, y, GRID);
    for (i = 0; i < w * (h - hz) / 220; i++) { x = r() * w; y = hz + 20 + r() * (h - hz - 20); put(x, y, DUST); put(x + 1, y, DUST); }
    /* the one block with power, under the ridge and clear of the menu: sodium lamps, each pool two stepped rings */
    var bx = wide ? w * 0.18 : w * 0.64, by = hz + 14, lamps = [];
    /* a block's corners and one mid-street pole, not a grid of nine; two of the poles dead */
    [[0, 0], [30, 2], [58, -1], [4, 21], [61, 19], [27, 40], [57, 41]].forEach(function (o, n) { if (n !== 2 && n !== 5) lamps.push([Math.round(bx + o[0] + r() * 3), Math.round(by + o[1] + r() * 3)]); });
    var lit = {};
    lamps.forEach(function (L) {
      for (var yy = -14; yy <= 14; yy++) for (var xx = -16; xx <= 16; xx++) {
        var e = Math.sqrt(xx * xx + yy * yy * 1.6), px = Math.round(L[0] + xx), py = Math.round(L[1] + yy), key = px + ',' + py, b = BAYER[(py & 3) * 4 + (px & 3)];
        var lv = e <= 5 ? (b < 10 ? 2 : 1) : e <= 9 ? (b < 6 ? 2 : b < 11 ? 1 : 0) : e <= 15 ? (b < 3 ? 1 : 0) : 0;
        if (lv > (lit[key] || 0)) { lit[key] = lv; put(px, py, lv === 2 ? POOL1 : POOL2); }
      }
    });
    lamps.forEach(function (L) { put(L[0], L[1], LAMP); put(L[0] + 1, L[1], LAMP); put(L[0], L[1] + 1, LAMP); put(L[0] + 1, L[1] + 1, LAMP); });
    /* the pylons and their cables against the sky: the grid that died */
    var pyl = wide ? [[w * 0.05, hz - 10, hz * 0.20], [w * 0.36, hz - 20, hz * 0.14], [w * 0.47, hz - 16, hz * 0.09]]
                   : [[w * 0.10, hz - 12, hz * 0.26], [w * 0.46, hz - 24, hz * 0.18], [w * 0.86, hz - 18, hz * 0.12]];
    pyl.forEach(function (p) {
      var X = Math.round(p[0]), Y = Math.round(p[1]), H = p[2];
      line(X - H * 0.16, Y, X, Y - H, POLE); line(X + H * 0.16, Y, X, Y - H, POLE);
      line(X - H * 0.28, Y - H * 0.82, X + H * 0.28, Y - H * 0.82, POLE); line(X - H * 0.28, Y - H * 0.82 + 1, X + H * 0.28, Y - H * 0.82 + 1, POLE);
      line(X - H * 0.2, Y - H * 0.62, X + H * 0.2, Y - H * 0.62, POLE);
    });
    for (var j = 0; j + 1 < pyl.length; j++) [-0.28, 0.28].forEach(function (o) {
      var a = pyl[j], b2 = pyl[j + 1], ax = a[0] + a[2] * o, ay = a[1] - a[2] * 0.82, cx = b2[0] + b2[2] * o, cy = b2[1] - b2[2] * 0.82;
      var mx = (ax + cx) / 2, my = Math.max(ay, cy) + 26, n = Math.ceil(Math.abs(cx - ax) * 1.5) + 1;
      for (var k = 0; k <= n; k++) { var tt = k / n, u = 1 - tt; put(u * u * ax + 2 * u * tt * mx + tt * tt * cx, u * u * ay + 2 * u * tt * my + tt * tt * cy, POLE); }
    });
    g.putImageData(img, 0, 0);
    return c;
  }
  var JD = 'html body #front[data-look="just-the-font"]';
  var JTF_CSS = [
    /* THE DOOR: the cold ground, his letters alone where the plate was, at the height the title will put them */
    JD + '{background:#07090b;justify-content:flex-start;gap:12px;padding-top:19vh;padding-top:19dvh}',
    JD + ' #logoplate{width:auto;background:none;padding:0;-webkit-clip-path:none;clip-path:none;line-height:0}',
    JD + ' #logobig{display:none}',
    JD + ' .jtf-mark,html body .bm-start.jtf .jtf-mark{display:block;margin:0 auto;image-rendering:pixelated;image-rendering:crisp-edges}',
    JD + ' #frontsub{padding:0;font-family:"BohemiaCasing",monospace;font-size:10px;letter-spacing:2px;color:#b3a993}',
    /* THE ONE NEXT THING sits where the thumb is, in the same place on every front screen; quiet until the game is in */
    JD + ' #fronttap{position:absolute;left:0;right:0;bottom:calc(40px + env(safe-area-inset-bottom,0px));z-index:2;width:max-content;min-width:208px;max-width:calc(100% - 32px);min-height:48px;margin:0 auto;padding:0 16px;'
       + 'display:flex;align-items:center;justify-content:center;font-family:"BohemiaCasing",monospace;font-size:10px;letter-spacing:4px;color:#a9bfa2;background:#07090b;border:1px solid #3a4a37;animation:none;text-shadow:none;box-shadow:none}',
    JD + '.jtf-lit #fronttap,' + JD + '.load.ready #fronttap{color:#0e0a05;background:#c8ab63;border-color:#0e0a05;box-shadow:inset 0 2px 0 #e6c475,inset 0 -2px 0 #a78949}',
    JD + '.jtf-big.jtf-lit #fronttap,' + JD + '.jtf-big.load.ready #fronttap{font-size:20px;letter-spacing:6px}',
    JD + ' #buildstamp{bottom:12px!important;font-family:"BohemiaROM",monospace!important;font-size:10px!important;letter-spacing:1px!important;color:#b3a993!important}',
    /* THE TERMINAL (his loads B): the whole phone is the screen, its glass flat, its lines thin and baked */
    JD + '.load{padding-top:16px;background:var(--jtf-tube) 0 0/100% 100% no-repeat,var(--jtf-scan) 0 0/1px 3px repeat,#0a0d0b}',
    JD + '.load #loadwrap{padding-top:16px}',
    JD + '.load #fronttap{width:208px;min-width:0;padding:0;background:#0a0d0b}',
    JD + ' #loadtag{padding:0 0 12px}',
    JD + ' #loadtag b{display:none}',
    JD + ' #loadtag i{margin-top:8px;font-family:"BohemiaCasing",monospace;font-size:10px;letter-spacing:2px;color:#a9bfa2}',
    /* THE PICKS, typed on the same glass: a 1 px line round each, the one that is yours in the wordmark's gold */
    JD + ' #newco{margin:0 0 10px;padding:0;border:0;background:transparent;font-family:"BohemiaROM",monospace;font-size:10px;letter-spacing:0;color:#c9dcc4}',
    JD + ' #newco h4{margin:12px 0 6px;font-family:"BohemiaCasing",monospace;font-weight:400;font-size:10px;letter-spacing:2px;color:#a9bfa2}',
    JD + ' #newco h4:first-child{margin-top:0}',
    JD + ' #newco .row{gap:6px}',
    JD + ' #newco .row button{position:relative;min-height:44px;padding:8px 8px 7px;text-align:left;border:1px solid #55684f;border-radius:0;background:#0a0d0b;color:#e7dcc6;filter:none;box-shadow:none;'
       + 'font-family:"BohemiaCasing",monospace;font-size:10px;letter-spacing:1px;line-height:10px}',
    JD + ' #newco .row button small{display:block;margin-top:6px;font-family:"BohemiaROM",monospace;font-size:10px;line-height:10px;letter-spacing:0;color:#a9bfa2;opacity:1}',
    JD + ' #newco .row button.on{background:#c8ab63;color:#0e0a05;border-color:#0e0a05;box-shadow:inset 0 1px 0 #e6c475,inset 0 -1px 0 #a78949}',
    JD + ' #newco .row button.on small{color:#0e0a05}',
    JD + ' #newco .row button::after,' + JD + ' #newco .row button.on::after{content:none;display:none}',
    JD + ' #newco .strip{gap:6px;padding:0 0 6px;background:none;filter:none}',
    JD + ' #newco .org{flex:0 0 172px;min-height:96px;margin:0;padding:8px;border:1px solid #55684f;border-radius:0;background:#0a0d0b;box-shadow:none;color:#c9dcc4}',
    JD + ' #newco .org.on{border-color:#c8ab63;border-radius:0;background:#0a0d0b;box-shadow:inset 0 0 0 1px #c8ab63}',
    JD + ' #newco .org b{font-family:"BohemiaCasing",monospace;font-weight:400;font-size:10px;letter-spacing:1px;color:#e7dcc6}',
    JD + ' #newco .org.on b{color:#e6c475}',
    JD + ' #newco .org i{font-family:"BohemiaROM",monospace;font-size:10px;line-height:14px;color:#bccfb6}',
    JD + ' #newco .org em{padding:2px 4px;border:1px solid currentColor;background:transparent;transform:none;font-family:"BohemiaCasing",monospace;font-size:10px;letter-spacing:1px;color:#a9cf99}',
    JD + ' #newco .org em.d2{color:#e3cf86}' + JD + ' #newco .org em.d3{color:#f0a47e}' + JD + ' #newco .org em.d4{color:#ff9a90}',
    JD + ' #newco .name{gap:6px;padding:0;background:none;filter:none}',
    JD + ' #newco .name span{min-height:44px;padding:0 4px;border:0;border-bottom:1px solid #a9bfa2;background:transparent;color:#e7dcc6;font-family:"BohemiaCasing",monospace;font-weight:400;font-size:10px;letter-spacing:2px}',
    JD + ' #newco .name button{min-width:88px;min-height:44px;padding:0 10px;border:1px solid #55684f;border-radius:0;background:#0a0d0b;color:#e7dcc6;box-shadow:none;'
       + 'font-family:"BohemiaCasing",monospace;font-size:10px;letter-spacing:1px;text-align:center}',
    /* THE LOG fills from the bottom as it always did; the one wrong line a shade, never a colour (R5) */
    JD + ' #loadgl{padding:6px 2px;background:transparent;font-family:"BohemiaROM",monospace;font-size:10px;line-height:20px;letter-spacing:0;color:#c9dcc4}',
    JD + ' #loadgl::before,' + JD + ' #loadgl::after{content:none;display:none}',
    JD + ' #loadgl .w{color:#a9bfa2}',
    /* THE BAR in the units it can prove: one cell a stage, lit from the top like everything else */
    JD + ' #loadrow{margin-top:10px;gap:10px}',
    JD + ' #loadwell{position:relative;height:12px;padding:0;border:1px solid #55684f;border-radius:0;background:#0a0d0b;box-shadow:none}',
    JD + ' #loadfill{height:10px;border-radius:0;transition:none;background:#9fc48f;box-shadow:inset 0 1px 0 #d4ebc8,inset 0 -1px 0 #6c8f60}',
    JD + ' #loadwell .jtf-tick{position:absolute;top:0;bottom:0;width:2px;background:#0a0d0b}',
    JD + ' #loadpct{min-width:52px;font-family:"BohemiaROM",monospace;font-size:10px;letter-spacing:1px;color:#c9dcc4}',
    JD + ' #title .notes{min-height:40px;padding:0 12px;display:flex;align-items:center;border:1px solid #55684f;border-radius:0;background:#07090b;color:#e7dcc6;box-shadow:none;text-shadow:none;'
       + 'font-family:"BohemiaCasing",monospace;font-size:10px;letter-spacing:3px}',
    /* RUN's NOTES sheet over the title: the same glass, KEEP IT the one next thing; the box types at 20 so a phone
       never zooms into it (iOS zooms any field under 16) */
    JD + ' #title .sheet{background:#07090b}',
    JD + ' #title .sheet .card{padding:16px;border:1px solid #55684f;background:#07090b;box-shadow:none}',
    JD + ' #title .sheet h2{margin:0 0 12px;font-family:"BohemiaCasing",monospace;font-weight:400;font-size:10px;letter-spacing:3px;color:#e7dcc6}',
    JD + ' #title .sheet textarea{min-height:120px;padding:8px;border:1px solid #55684f;border-radius:0;outline:0;background:#0a0d0b;color:#e7dcc6;font:20px/24px "BohemiaROM",monospace}',
    JD + ' #title .sheet textarea:focus{border-color:#c8ab63}',
    JD + ' #title .sheet textarea::placeholder{color:#8f8571}',
    JD + ' #title .sheet .cnt{font-family:"BohemiaROM",monospace;font-size:10px;color:#a9bfa2}',
    JD + ' #title .sheet .row .it{min-height:48px;padding:0;display:flex;align-items:center;justify-content:center;border:1px solid #55684f;background:#07090b;box-shadow:none;color:#e7dcc6;transform:none}',
    JD + ' #title .sheet .row .it b{font-family:"BohemiaCasing",monospace;font-weight:400;font-size:10px;letter-spacing:3px;color:inherit;text-shadow:none}',
    JD + ' #title .sheet .row .it[data-k=nsave]{border-color:#0e0a05;background:#c8ab63;color:#0e0a05;box-shadow:inset 0 2px 0 #e6c475,inset 0 -2px 0 #a78949}',
    JD + ' #standalonenote{font-family:"BohemiaROM",monospace!important;font-size:10px!important;color:#b3a993!important}',
    /* SIDEWAYS (and a tablet or a computer on its side): the picks on the left, the name, the log, the bar and BEGIN on
       the right, so nothing runs off the glass (measured before: the picks ran 74 px past the bottom and BEGIN sat on the
       origins) */
    '@media (min-aspect-ratio: 4/3){'
      + JD + '.load #loadwrap{display:grid;grid-template-columns:minmax(0,1fr) 340px;grid-template-rows:auto minmax(0,1fr) auto 62px;column-gap:20px;'
      +   'padding-bottom:calc(26px + env(safe-area-inset-bottom,0px))}'
      + JD + ' #newco{grid-column:1;grid-row:1 / 5;margin:0;min-height:0;overflow-y:auto;overscroll-behavior:contain}'
      + JD + ' #newco h4{margin:5px 0 3px}'
      + JD + ' #newco .row button{padding:6px 6px 5px}'
      + JD + ' #newco .row button small{margin-top:4px}'
      + JD + ' #newco .strip{padding-bottom:2px}'
      + JD + ' #newco .org{flex-basis:230px;min-height:0;padding:6px;gap:3px}'
      + JD + ' #newco .org i{line-height:12px}'
      + JD + '.load #buildstamp{left:auto!important;right:14px!important;width:340px;text-align:center!important}'
      + JD + ' #loadtag{grid-column:2;grid-row:1}'
      + JD + ' #loadgl{grid-column:2;grid-row:2;min-height:0}'
      + JD + ' #loadrow{grid-column:2;grid-row:3}'
      + JD + '.load #fronttap{left:auto;right:calc(80px + env(safe-area-inset-right,0px));margin:0;bottom:calc(30px + env(safe-area-inset-bottom,0px))}'
      + JD + '{padding-top:12vh;padding-top:12dvh}'
    + '}',
    /* A SHORT PHONE UPRIGHT (667 tall): the same tightening, so the log keeps three lines instead of one */
    '@media (max-aspect-ratio: 4/3) and (max-height: 720px){'
      + JD + ' #newco h4{margin:7px 0 4px}'
      + JD + ' #newco .row button{padding:6px 6px 5px}'
      + JD + ' #newco .row button small{margin-top:4px}'
      + JD + ' #newco .strip{padding-bottom:2px}'
      + JD + ' #newco .org{min-height:0;padding:6px;gap:3px}'
      + JD + ' #newco .org i{line-height:12px}'
      + JD + ' #loadtag{padding-bottom:8px}'
    + '}',
    /* THE TITLE (startScreen): the letters over the valley, the one next thing in gold, the other two quiet printed lines */
    'html body .bm-start.jtf{background:#07090b;font-family:"BohemiaROM",monospace}',
    'html body .bm-start.jtf .t{left:20px;right:20px;top:19%;align-items:center;gap:12px;transform:none}',
    'html body .bm-start.jtf .sub{padding:0;border:0;background:none;font-size:10px;letter-spacing:2px;color:#b3a993}',
    'html body .bm-start.jtf .m{gap:4px}',
    'html body .bm-start.jtf .b{min-height:48px;padding:0 14px;gap:12px;border:0;outline:0;background:transparent;color:#e7dcc6;box-shadow:none;filter:none;transform:none}',
    'html body .bm-start.jtf .b::before{flex:0 0 12px;height:12px;background:var(--jtf-bone) center/12px 12px no-repeat}',
    'html body .bm-start.jtf .b::after,html body .bm-start.jtf .b .tp2{content:none;display:none}',
    'html body .bm-start.jtf .b .tx{flex-direction:row;align-items:baseline;gap:12px}',
    'html body .bm-start.jtf .b b{font-size:10px;letter-spacing:3px;color:#e7dcc6}',
    'html body .bm-start.jtf .b i{font-size:10px;letter-spacing:1px;color:#b3a993}',
    'html body .bm-start.jtf .b.rec:disabled b,html body .bm-start.jtf .b.rec:disabled i{color:#5f594e}',
    'html body .bm-start.jtf .b.rec:disabled::before{opacity:.4}',
    'html body .bm-start.jtf:not(.saved) .b.card,html body .bm-start.jtf.saved .b.rec{min-height:64px;background:#c8ab63;color:#0e0a05;outline:1px solid #0e0a05;box-shadow:inset 0 2px 0 #e6c475,inset 0 -2px 0 #a78949}',
    'html body .bm-start.jtf:not(.saved) .b.card::before,html body .bm-start.jtf.saved .b.rec::before{background-image:var(--jtf-ink)}',
    'html body .bm-start.jtf:not(.saved) .b.card .tx,html body .bm-start.jtf.saved .b.rec .tx{flex-direction:column;align-items:flex-start;gap:6px}',
    'html body .bm-start.jtf:not(.saved) .b.card b,html body .bm-start.jtf.saved .b.rec b{font-size:20px;letter-spacing:4px;color:#0e0a05}',
    'html body .bm-start.jtf:not(.saved) .b.card i,html body .bm-start.jtf.saved .b.rec i{color:#0e0a05}',
    'html body .bm-start.jtf .b.armed{min-height:64px;background:#7a2414;outline:1px solid #0e0a05;box-shadow:inset 0 2px 0 #a8432c,inset 0 -2px 0 #4a1208}',
    'html body .bm-start.jtf .b.armed b,html body .bm-start.jtf .b.armed i{color:#fff2e6}',
    'html body .bm-start.jtf .stamp{text-align:center;font-size:10px;letter-spacing:1px;color:#b3a993}',
    JD + ' #title .bm-start.jtf .stamp{color:#b3a993}',   /* RUN's fallback title colours every .stamp under #title, and an id outranks a class */
    '@media (min-aspect-ratio: 4/3){html body .bm-start.jtf .t{right:52%;top:12%;bottom:auto;justify-content:flex-start;transform:none}}'
  ].join('\n');
  var JTF_VARS = false;
  function jtfVars() {
    if (JTF_VARS) return; JTF_VARS = true;
    var c = canvas(1, 3), g = c.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 2, 1, 1);   /* the tube's lines, baked */
    var R = document.documentElement.style; R.setProperty('--jtf-scan', 'url(' + c.toDataURL('image/png') + ')'); R.setProperty('--jtf-tube', 'none');
  }
  /* THE TUBE IS CURVED, SO THE CORNERS FALL AWAY (his loads B, 9/21: 'the corners going dark because a tube is curved';
     bible R8, an in-world screen). It was a radial gradient; here it is painted at the screen's own pixels, each corner
     a quarter circle with two dithered steps before the black, so the light still has no smooth fade (rule 114 D10) */
  function paintTube() {
    var f = document.getElementById('front'); if (!f) return;
    var w = Math.max(1, Math.round(innerWidth)), h = Math.max(1, Math.round(innerHeight)), key = w + 'x' + h;
    if (f._jtfTube === key) return; f._jtfTube = key;
    var c = canvas(w, h), g = c.getContext('2d'), img = g.createImageData(w, h), D = img.data, R = Math.round(Math.min(w, h) * 0.12);
    var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    [[0, 0, 1, 1], [w - R, 0, -1, 1], [0, h - R, 1, -1], [w - R, h - R, -1, -1]].forEach(function (q) {
      for (var y = 0; y < R; y++) for (var x = 0; x < R; x++) {
        var px = q[0] + x, py = q[1] + y, cx = q[2] > 0 ? R - x : x + 1, cy = q[3] > 0 ? R - y : y + 1, dd = Math.sqrt(cx * cx + cy * cy), b = BAYER[(py & 3) * 4 + (px & 3)];
        var a = dd > R ? 200 : dd > R - 5 ? (b < 8 ? 200 : 0) : dd > R - 12 ? (b < 3 ? 200 : 0) : 0;
        if (a) { var i = (py * w + px) * 4; D[i] = 0; D[i + 1] = 0; D[i + 2] = 0; D[i + 3] = a; }
      }
    });
    g.putImageData(img, 0, 0);
    f.style.setProperty('--jtf-tube', 'url(' + c.toDataURL('image/png') + ')'); f.dataset.jtfTube = '1';
  }
  function placeTicks() {
    var well = document.getElementById('loadwell'), pct = document.getElementById('loadpct'); if (!well) return;
    var n = +(((pct && pct.textContent) || '').match(/OF\s+(\d+)/) || [])[1] || 5, w = well.clientWidth;
    var ticks = well.querySelectorAll('.jtf-tick');
    if (ticks.length !== n - 1) { Array.prototype.forEach.call(ticks, function (t) { t.remove(); }); for (var i = 1; i < n; i++) { var t = document.createElement('i'); t.className = 'jtf-tick'; well.appendChild(t); } ticks = well.querySelectorAll('.jtf-tick'); }
    Array.prototype.forEach.call(ticks, function (t, i) { t.style.left = (Math.round(w * (i + 1) / n) - 1) + 'px'; });
  }
  var JTF_DONE = false;
  function frontJustTheFont() {
    if (!jtfOn()) return false;
    jtfVars(); style('bm-jtf-css', JTF_CSS);
    if (JTF_DONE) return true; JTF_DONE = true;
    var f = document.getElementById('front');
    var lp = document.getElementById('logoplate'); if (lp) lp.appendChild(markCanvas(function () { return Math.min(innerWidth - 32, 760); }));
    var lt = document.getElementById('loadtag');
    if (lt) lt.insertBefore(markCanvas(function () { return innerWidth > innerHeight * 4 / 3 ? 340 : Math.min(innerWidth - 28, 700); }), lt.firstChild);
    placeTicks(); paintTube();
    /* the one next thing lights when the game is really in (the door's own word for it is __LOAD_READY), and the word
       BEGIN is set big when it is short enough to be */
    setInterval(function () {
      var tap = document.getElementById('fronttap'), ready = !!window.__LOAD_READY;
      f.classList.toggle('jtf-lit', ready && !f.classList.contains('load'));
      f.classList.toggle('jtf-big', !!tap && (tap.textContent || '').length <= 8);
    }, 500);
    addEventListener('resize', function () { JTF_MARKS.forEach(sizeMark); placeTicks(); paintTube(); });
    return true;
  }
  /* ======================================================================================================
     THE HIT READ  (UI [the hit chance look], 10/19/26; rule 120(b); COMBAT [the fight says your weapon is weak] builds the
     numbers and places it, this block is only its look)
     PAOLO 10/18: 'the combat is still so fucking ass... the game doesn't explain to you at all that your weapon sucks.'
     (records/BOHEMIA_PAOLO_THE_COMBAT_IS_STILL_ASS_GUNS_FIRST_THE_AURA_AND_THE_FACE_IS_THE_BODYS_10_18_26.md; this round:
     records/BOHEMIA_THE_HIT_CHANCE_LOOK_10_19_26.md)
     MEASURED FIRST: the fight showed his chance as a 10 px number in the corner of the STRIKE square, and nothing at all
     about what the hit does to that man's armour. Battle Brothers shows the chance and its reasons when the cursor rests on
     a man and keeps the damage in the weapon's own tooltip; ours prints both on one slip of two-colour thermal paper:
     THE CHANCE big in the casing (30 px, three css pixels a dot), then TWO METERS of ten printed cells, his armour and his
     body, the cells this hit would take printed in the paper's red, the number beside them; ONE LINE in red only when the
     weapon is bad for him. After the swing the same slip says what it did (HIT or MISS, the cells gone). Everything else
     stays off it (rule 117: few numbers, big, one clear thing).
     THE PAPER is flat thermal stock lit from the top: three values hue-shifted (the lit top yellower, the foot redder),
     never darkened, a torn foot, the hard one-pixel contact edge drawn into it; no gradient, glow, blur or round corner
     (rule 114 D10). One css pixel a pixel for the paper, the cells, the marks and the 10 px print; ink #2a221a and the red
     #6e140c both pass 4.5 to 1 on it plain and under a flat 25% white (the sun, rule 73).
     COMBAT calls hitRead(read) with ITS numbers (the hit chance in, the dent out: its own resolveAttack at the mean roll)
     and puts the slip where the sheet's pick says: on the man ('tag'), out of the bar's top edge ('slip') or in the bar
     ('bar'); hitReadPlace() does the arithmetic. Nothing calls it until COMBAT does, so nothing in the game changes here.
     ====================================================================================================== */
  var HIT = { paper: [232, 224, 203], lit: [243, 241, 220], foot: [203, 181, 154], ink: '#2a221a', red: '#6e140c', redCell: [150, 34, 22],
    hollow: [184, 170, 140], cells: 10 };
  /* two pixel marks for the meters' labels, 12 x 12, one css pixel a dot: a plate (his armour) and a drop (his body) */
  var HIT_MARKS = {
    plate: ['011000000110', '111100001111', '111111111111', '111111111111', '011111111110', '011100001110',
            '011111111110', '011111111110', '001111111100', '001100001100', '000111111000', '000011110000'],
    drop:  ['000001100000', '000001100000', '000011110000', '000011110000', '000111111000', '001111111100',
            '001111111100', '011111111110', '011111111110', '011111111110', '001111111100', '000111111000']
  };
  var HIT_CSS = ".bm-hit{position:fixed;z-index:6;box-sizing:border-box;color:" + HIT.ink + ";pointer-events:none;border:0;border-radius:0;"
    + "box-shadow:none;filter:none;text-shadow:none;background-repeat:no-repeat;image-rendering:pixelated;font-family:'BohemiaROM',monospace;font-size:10px;line-height:10px;"
    + "padding:7px 8px 12px;display:grid;grid-template-columns:auto auto;column-gap:10px;align-items:center}"
    + ".bm-hit .bm-hit-ch{font-family:'BohemiaCasing',monospace;font-size:30px;line-height:30px;letter-spacing:0;white-space:nowrap}"
    + ".bm-hit .bm-hit-ch small{display:block;font-family:'BohemiaROM',monospace;font-size:10px;line-height:10px;margin-top:4px}"
    + ".bm-hit .bm-hit-m{display:grid;grid-template-columns:12px 79px auto;column-gap:4px;row-gap:6px;align-items:center}"
    + ".bm-hit .bm-hit-m canvas{display:block}"
    + ".bm-hit .bm-hit-n{font-family:'BohemiaCasing',monospace;font-size:20px;line-height:20px;color:" + HIT.red + ";white-space:nowrap;min-width:30px}"
    + ".bm-hit .bm-hit-n.none{color:" + HIT.ink + "}"
    + ".bm-hit .bm-hit-w{grid-column:1/3;color:" + HIT.red + ";margin-top:7px;white-space:normal;max-width:220px}"
    + ".bm-hit-tag{padding:6px 7px 11px;column-gap:8px}.bm-hit-tag .bm-hit-ch{font-size:20px;line-height:20px}"
    + ".bm-hit-tag .bm-hit-n{font-size:10px;line-height:10px;min-width:20px}.bm-hit-tag .bm-hit-m{row-gap:4px}.bm-hit-tag .bm-hit-w{max-width:170px}"
    + ".bm-hit-inbar{grid-template-columns:auto;padding:4px 7px 9px}.bm-hit-inbar .bm-hit-m{row-gap:4px}.bm-hit-inbar .bm-hit-w{grid-column:1;margin-top:5px;max-width:none}"
    /* the chance on the STRIKE square itself ('bar' puts the meters in the bar and the number on the button) */
    + ".bm-hit-sq{width:96px!important}.bm-hit-sq b{font-family:'BohemiaCasing',monospace!important;font-size:20px!important;line-height:20px!important;"
    +   "right:6px!important;bottom:13px!important;color:#f0d296!important;text-shadow:none!important;font-weight:400!important}";
  function hitDpr() { return Math.max(1, Math.min(3, Math.round(window.devicePixelRatio || 1))); }
  function rgb(c) { return 'rgb(' + c.join(',') + ')'; }
  /* the paper, w x h css pixels drawn at the device's pixels, every paper pixel one css pixel: the lit top row and the foot
     row hue-shifted off the stock, a torn foot (teeth every 4, 2 deep) and the contact edge under every tooth */
  function hitPaper(w, h) {
    var k = hitDpr(), c = canvas(w * k, h * k), g = c.getContext('2d'), P = function (x, y, ww, hh, col) { g.fillStyle = col; g.fillRect(x * k, y * k, ww * k, hh * k); };
    var s0 = seed; seed = 41;
    P(0, 0, w, h - 3, rgb(HIT.paper)); P(0, 0, w, 1, rgb(HIT.lit)); P(0, h - 5, w, 1, rgb(HIT.foot));
    for (var x = 0; x < w; x += 4) { var deep = (x / 4) % 2 ? 0 : 2; P(x, h - 4, 4, 2 - deep + 1, rgb(deep ? HIT.foot : HIT.paper)); P(x, h - 3 - deep + 2, 4, 1, '#0b0806'); }
    P(w - 1, 1, 1, h - 6, rgb(HIT.foot)); P(0, 1, 1, h - 6, rgb(HIT.lit));
    for (var i = 0; i < w * h / 40; i++) { var gx = Math.floor(rnd() * (w - 2)) + 1, gy = Math.floor(rnd() * (h - 8)) + 2; P(gx, gy, 1, 1, rgb(HIT.foot.map(function (v, j) { return Math.round((v + HIT.paper[j]) / 2); }))); }
    seed = s0;
    return c;
  }
  /* a meter: ten printed cells, 7 x 12 with a gap of 1; the cells he keeps in ink, the cells this hit takes in the red,
     what he has already lost hollow. take is rounded to whole cells, and anything at all shows one */
  function hitMeter(now, max, take, gone) {
    var n = HIT.cells, k = hitDpr(), cw = 7, W = n * (cw + 1) - 1, c = canvas(W * k, 12 * k), g = c.getContext('2d');
    c.style.width = W + 'px'; c.style.height = '12px';
    var have = max > 0 ? Math.round(n * Math.max(0, now) / max) : 0, t = max > 0 && take > 0 ? Math.max(1, Math.round(n * Math.min(now, take) / max)) : 0;
    if (now > 0 && have === 0) have = 1;
    t = Math.min(t, have);
    for (var i = 0; i < n; i++) {
      var x = i * (cw + 1), kept = i < have - t, hit = !kept && i < have;
      g.fillStyle = hit ? (gone ? rgb(HIT.hollow) : rgb(HIT.redCell)) : kept ? HIT.ink : rgb(HIT.hollow);
      if (kept || (hit && !gone)) { g.fillRect(x * k, 0, cw * k, 12 * k); g.fillStyle = kept ? '#4a3d30' : 'rgb(196,72,52)'; g.fillRect(x * k, 0, cw * k, 1 * k); }
      else { g.fillRect(x * k, 0, cw * k, k); g.fillRect(x * k, 11 * k, cw * k, k); g.fillRect(x * k, 0, k, 12 * k); g.fillRect((x + cw - 1) * k, 0, k, 12 * k); }
    }
    return c;
  }
  function hitMark(key, ink) {
    var k = hitDpr(), c = canvas(12 * k, 12 * k), g = c.getContext('2d'); c.style.width = c.style.height = '12px';
    g.fillStyle = ink || HIT.ink;
    HIT_MARKS[key].forEach(function (r, y) { for (var x = 0; x < 12; x++) if (r[x] === '1') g.fillRect(x * k, y * k, k, k); });
    return c;
  }
  /* read: { chance, armour: {now, max, take}, body: {now, max, take}, weak: bool, line: 'Your pipe barely dents his plate.',
             after: undefined | {hit: bool} }   opts: { mode: 'tag' | 'slip' | 'bar' }  -> the slip, not yet on the page */
  function hitRead(read, opts) {
    style('bm-hit-css', HIT_CSS);
    opts = opts || {};
    var el = document.createElement('div'); el.className = 'bm-hit bm-hit-' + (opts.mode === 'bar' ? 'inbar' : opts.mode || 'slip');   /* prefixed: the fight's own .bar is a 5 px meter */ el.setAttribute('data-hit-read', opts.mode || 'slip');
    var after = read.after, missed = after && !after.hit;
    if (opts.mode !== 'bar') {
      var ch = document.createElement('div'); ch.className = 'bm-hit-ch';
      ch.textContent = after ? (after.hit ? 'HIT' : 'MISS') : Math.round(read.chance) + '%';
      var sm = document.createElement('small'); sm.textContent = after ? (after.hit ? 'IT TOOK' : 'NOTHING') : 'TO HIT'; ch.appendChild(sm);
      el.appendChild(ch);
    }
    var m = document.createElement('div'); m.className = 'bm-hit-m';
    [['plate', read.armour], ['drop', read.body]].forEach(function (row) {
      var r = row[1] || { now: 0, max: 0, take: 0 }, take = missed ? 0 : Math.max(0, Math.round(r.take || 0));
      m.appendChild(hitMark(row[0]));
      m.appendChild(hitMeter(r.now, r.max, take, !!after));
      var n = document.createElement('span'); n.className = 'bm-hit-n' + (take ? '' : ' none'); n.textContent = take ? '-' + take : '0'; n.setAttribute('data-k', row[0]);
      m.appendChild(n);
    });
    el.appendChild(m);
    if (read.weak && read.line && !after) { var w = document.createElement('div'); w.className = 'bm-hit-w'; w.textContent = read.line; el.appendChild(w); }
    el._paint = function () {
      var r = el.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
      if (w < 8 || h < 8 || (el._pw === w && el._ph === h)) return;
      el._pw = w; el._ph = h; el.style.backgroundImage = 'url(' + hitPaper(w, h).toDataURL('image/png') + ')'; el.style.backgroundSize = w + 'px ' + h + 'px';
    };
    return el;
  }
  /* where the slip goes. ctx: { man: {x, head, feet} for 'tag' (css px on the glass), bar: the bar's rect for 'slip',
     stats: the bar's readout rect for 'bar', top: the lowest pixel of the top strip }. Whole css pixels, inside the glass. */
  function hitReadPlace(el, ctx) {
    var mode = el.getAttribute('data-hit-read'), W = innerWidth, H = innerHeight, top = Math.ceil(ctx.top || 0);
    if (!el.parentNode) document.body.appendChild(el);
    if (mode === 'bar' && ctx.stats) {
      /* the bar's readout: as wide as it, its foot on the readout's foot, taller only upward */
      var s = ctx.stats; el.style.width = Math.round(s.width) + 'px';
      var hh = el.getBoundingClientRect().height;
      el.style.left = Math.round(s.x) + 'px'; el.style.top = Math.round(Math.min(s.y, s.y + s.height - hh)) + 'px';
    } else {
      el.style.width = ''; el.style.width = Math.ceil(el.getBoundingClientRect().width) + 'px';   /* whole css pixels, so the paper is never resampled */
      var r = el.getBoundingClientRect(), x, y;
      if (mode === 'tag' && ctx.man) {
        x = ctx.man.x - r.width / 2; y = ctx.man.head - r.height - 6;
        if (y < top + 4) y = ctx.man.feet + 6;
      } else { var b = ctx.bar; x = (b ? b.x : 0) + 8; y = (b ? b.y : H) - r.height + 3; }
      var low = ctx.bar ? ctx.bar.y - r.height + 3 : H - r.height;
      x = Math.max(4, Math.min(W - r.width - 4, x)); y = Math.max(top + 4, Math.min(low, y));
      el.style.left = Math.round(x) + 'px'; el.style.top = Math.round(y) + 'px';
    }
    el._paint();
    return el.getBoundingClientRect();
  }
  /* 'bar': the chance (or HIT / MISS after the swing) on the STRIKE square at 20 px in the casing, the square 96 wide */
  function hitChanceOnButton(btn, read) {
    style('bm-hit-css', HIT_CSS);
    if (!btn) return; btn.classList.add('bm-hit-sq');
    var b = btn.querySelector('b'); if (!b) { b = document.createElement('b'); btn.appendChild(b); }
    b.textContent = read.after ? (read.after.hit ? 'HIT' : 'MISS') : Math.round(read.chance) + '%';
  }
  /* the moment the door is parsed (this file loads in the page's head, long before the end of a six-megabyte page), so
     the door's first frames are already bare; a page that finishes loading with no door stops asking */
  (function wait(n) {
    try { if (document.getElementById('loadwell')) { frontJustTheFont(); return; } } catch (e) { return; }
    if (document.readyState !== 'loading' || n > 900) return;
    setTimeout(function () { wait(n + 1); }, 16);
  })(0);
  function dressAll() { dressFrontDoor(); frontJustTheFont(); dressSettlement(); if (document.getElementById('sbody')) { iconTheMarket(); dressPosts(); } dressMapBar(); dressPhone(); dressRoster();
    /* the bar and the pad are built after load by the city's own modules: try again until they exist */
    if (!document.getElementById('bm-mapbar')) { var tries = 0, iv = setInterval(function () { if (dressMapBar() || ++tries > 40) clearInterval(iv); }, 500); }
    /* the top bar, the days once, on the map; the strip off the top in the fight (both pages build their bars after load) */
    /* ONE HUD (rule 190): the map's bar, the same bar in the fight's top, the town laid under the map's */
    var hudAny = function () { return topBar() || (fightNoTop() && hudFight()) || hudInTown() || hudLoot(); };
    if (!hudAny()) { var n = 0, it = setInterval(function () { if (hudAny() || ++n > 120) clearInterval(it); }, 500); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dressAll); else dressAll();

  /* ======================================================================================================
     THE KIT  (UI [the UI the Crashbox way], 10/23/26; rule 130(b), Paolo 10/23: 'the UI kind of still sucks, it
     doesn't look as elevated as the Crashbox style that we're going for'; 121(g): his biggest concern; the 9/20 rule:
     ALL THE UI LOOKS 3-D, built with light and form, delivered as pixels)
     The four materials above are drawn in canvas code (gradients and sprinkled dots): the one flat thing left on top
     of 3D people and 3D ground. tools/bohemia_ui_crashbox_kit.py now MODELS each material in Blender at its real
     thickness and renders it under the world's one sun the rig's way: bone-painted tin with rivets and a stamped
     panel (what you press), the same tin in olive (what is not picked) and amber (what is), corrugated board with the
     flutes showing (the bars and sheets), thermal paper (what the game prints), cracked glass on a bevel, a pocket
     pressed into a tin tray (a slot), packing tape. Each render is cut into nine pictures at slices/ui_kit/<piece>/
     (four corners, four edges, the middle); the middle and the edges are exactly one period of every mask, so they
     repeat at any size without a seam. kit(piece, scale) lays the nine as nine background layers (corners on top,
     then edges, the middle under), the box's own radius rounding the corners, so a button of any size is a slab of
     tin and a sheet of any size is a sheet of board. NOTHING HERE CHANGES A BOX'S SIZE: only its background, its
     corner, its shadow (one hard shadow down and to the right, from the same sun) and its press.
     KIT_CSS dresses every panel, button, bar and slot the player touches, on every screen this file is on; and the
     material variables are pointed at the rendered pictures, so anything not named still wears a rendered surface.
     ====================================================================================================== */
  /* (the nine-slice table, KIT, went with the rendered surfaces: THE TAPE ON THE KIT, below) */
  var KIT_BASE = (function () {   /* absolute, from this file's own address, so a page in any folder or frame finds the kit */
    try { var s = document.currentScript && document.currentScript.src; if (s) return s.replace(/[^\/]*$/, '') + 'ui_kit/'; } catch (e) {}
    try { return new URL('ui_kit/', document.baseURI).href; } catch (e) {}
    return 'ui_kit/';
  })();
  /* ==== THE TAPE ON THE KIT (UI FIFTEEN 12/8/26, VAMILY rule 597 with (f); research records/BOHEMIA_UI_FIFTEEN_ALL_THE_UI_IS_A_VHS_TAPE_12_8_26.md)
     Paolo 12/7: 'I'm tired of it looking uninspiring, like on some bullshit cowboy shit'; 12/8: 'I want ALL the UI VHS style'.
     The rendered tin, board, receipt and glass above WERE the cowboy look, and every screen wore them through this one function. Now
     each piece draws from THE STANDARD's one token for its surface (slices/bohemia_ui_standard.css, THE TAPE): the same pieces on the
     same selectors, the same boxes at the same sizes, the light where it was (a key stays light with dark letters: the OSD's inverted
     bar; a board stays dark with light letters: the tape's picture). The scale is the old nine-slice's and no longer reads. The
     rendered pictures stay on disk for what still reads them by name (the blood, the phone's own pieces, the spoils). ==== */
  /* UI SIXTEEN 12/12 (rule 607, records/BOHEMIA_UI_SIXTEEN_THE_SWEEP_12_12_26.md s4): every board_plain (the map's bar, a town's sheet, the
     settings, the crew screen's card, the notes, the .u-panel) is THE GHOST, the see-through tape; 'board' (the fight's own bar) is
     FIGHT SCREEN's and stays. 'key' is the small dark key on the ghost, 'slip' a row on it (never paper), 'ghostbar' the bar's own. */
  var TAPE_OF = { board: ['board', 'board-edge', 1], board_plain: ['ghost', 'ghost-edge', 1], board_bare: ['board-plain', 'board-edge', 1],
    ghostbar: ['ghost-bar', 'ghost-bar-edge', 1], key: ['keyghost', 'keyghost-edge', 1], slip: ['slip', 'slip-edge', 1],
    tin: ['key', 'key-edge', 2], tin_amber: ['go', 'key-edge', 2], tin_dark: ['dim', 'dim-edge', 1], receipt: ['plate', 'plate-edge', 2],
    glass: ['glass', 'glass-edge', 1], well: ['pocket', 'pocket-edge', 0], well_full: ['pocket-full', 'pocket-edge', 0], tray: ['tray', 'tray-edge', 1],
    warn: ['warnplate', 'key-edge', 3] };
  function kit(name) {
    var t = TAPE_OF[name] || TAPE_OF.board;
    return 'background:var(--u-tape-' + t[0] + ')!important;box-shadow:var(--u-tape-' + t[1] + ')!important;border-color:transparent!important;'
      + 'border-radius:var(--u-tape-r)!important;background-origin:border-box!important;background-clip:border-box!important;background-blend-mode:normal!important;'
      /* the letters on it: light ones wear the camera's edge and its colour ghost, dark ones a faint ghost of their own (inherited, so a
         word that says its own shadow keeps it) */
      + (t[2] === 1 ? 'text-shadow:var(--u-osd-shadow);' : t[2] === 2 ? 'text-shadow:var(--u-osd-ink-ghost);' : t[2] === 3 ? 'color:#fff!important;text-shadow:0 1px 0 rgba(0,0,0,.55)!important;' : '');
  }
  var KIT_SHADOW = 'filter:drop-shadow(2px 1px 0 rgba(10,6,3,.6))!important;';   /* the sun is up and to the left: a hard shadow down and right */
  var KIT_INK = 'color:var(--u-osd-ink)!important;text-shadow:var(--u-osd-ink-ghost)!important;', KIT_LIGHT = 'color:var(--u-osd)!important;text-shadow:var(--u-osd-shadow)!important;';   /* THE TAPE: the camera's ink and its white */
  var KIT_FACE = 'font-family:"BohemiaCasing",ui-sans-serif,sans-serif!important;font-weight:400!important;letter-spacing:.8px!important;';
  /* [piece, scale, selectors, what else]: every selector sits under html[data-kit] body, so it outranks the rule it dresses */
  var KIT_RULES = [
    /* THE FIGHT: the bar is board, what you press is tin, the skills sit in pockets, what it says is printed */
    ['board', 0.75, ['#bot'], 'background-color:#2a2016!important'],
    ['tin', 0.75, ['#bend', '#bwait', '#bauto', '#round', '#bmturnrow #round', '#bmturnrow #pool'], KIT_SHADOW + KIT_INK],   /* #pool: the company's rounds, the round's own tin (FIGHT SCREEN 8) */
    ['tin_amber', 0.75, ['#bauto.on'], KIT_SHADOW + KIT_INK + 'outline:0!important'],
    ['well', 1, ['#bot .sq:not(.big)'], ''],
    ['tray', 1, ['#order'], ''],
    ['receipt', 1, ['#say', '#drawer', '#over .box'], ''],
    /* THE MAP: the bar is board, its tags tin, what you carry in a tray, the speed pad olive with the one you run at in amber */
    ['ghostbar', 1, ['#menubar.bmtb', '.bmhost'], ''],   /* UI SIXTEEN: the bar is the camera's OSD on the picture, a low ghost fading out at its foot */
    ['board_plain', 1, ['#speedpad', '#bmtimespanel', '#bmcorner'], ''],
    ['tin', 0.75, ['#bmtb .t', '#menubar #bmtb #notebtn', '#bmtb #notebtn', '#bmtimes'], KIT_SHADOW],
    ['tin_amber', 0.75, ['#menubar #bmtb #notebtn.on', '#bmtb #notebtn.on'], KIT_SHADOW],
    ['tray', 0.85, ['#bmtb .g'], 'background:none!important;box-shadow:none!important;'],   /* UI SIXTEEN: no tray under the counts: the letters on the picture */
    ['warn', 0.5, ['#bmtb .s b.low'], ''],   /* THE TAPE: a count running out stands on the red plate, louder than the tape */
    ['tin_dark', 0.6, ['#speedpad .sp'], KIT_SHADOW + KIT_LIGHT],
    ['tin_amber', 0.6, ['#speedpad .sp.now'], KIT_SHADOW + 'color:#120c06!important;text-shadow:none!important;'],
    /* THE SETTLEMENT: its header and its sheet are board, CREW and LEAVE tin, what he sells printed, the slots pockets */
    ['board_plain', 1, ['html[data-bm-settle] #bar', '#sheet'], ''],
    ['key', 0.75, ['html[data-bm-settle] #crew', 'html[data-bm-settle] #leave'], KIT_LIGHT + KIT_FACE],
    ['board_plain', 0, ['html[data-bm-settle] #pname', 'html[data-bm-settle] #bat'], ''],
    ['key', 0.55, ['#sheet #close'], KIT_LIGHT],
    /* THE STANDARD (UI LEAD ONE 12/6): a shop's buy is the amber key (the one thing to do there), to the stash the bone key, a buy he
       cannot make the dark key; never a paper slip of words */
    ['tin_amber', 0.75, ['#sheet .ss-acts .act:not(.tostash):not([disabled])'], KIT_SHADOW + 'color:#120c06!important;text-shadow:none!important;'],
    ['key', 0.75, ['#sheet .ss-acts .act.tostash:not([disabled])'], KIT_LIGHT],
    ['tin_dark', 0.75, ['#sheet .ss-acts .act[disabled]'], KIT_LIGHT],   /* THE STANDARD (UI LEAD ONE 12/6): the close is the quiet key, never the loudest thing on the sheet */
    ['receipt', 1, ['#sheet .act'], ''],
    ['well', 1, ['#sheet .slot'], ''],
    ['well_full', 1, ['#sheet .slot.full'], ''],
    /* THE CREW SCREEN: board, a man's plate is tin, the line's empty places and the bag are pockets */
    ['board_plain', 1, ['html[data-bm-roster] #bar', 'html[data-bm-roster] #card'], ''],
    ['key', 0.75, ['html[data-bm-roster] #done'], KIT_LIGHT],
    /* YOUR JOBS on the phone (UI [the PC playtest: the UI's part] (5)): the held job a receipt, DROP and DROP IT tin in red ink, KEEP IT dark tin */
    ['receipt', 1, ['#bmheld .fp.held'], ''],
    ['tin', 0.5, ['#bmheld button.drop', '#bmheld button.yes'], KIT_SHADOW + 'color:#6e140c!important;text-shadow:none!important;' + KIT_FACE],
    ['tin_dark', 0.5, ['#bmheld button.no'], KIT_SHADOW + KIT_LIGHT + KIT_FACE],
    ['receipt', 1, ['html[data-bm-roster] .plist button'], ''],   /* the perks are printed tags, a whole line of words each */
    ['tin_amber', 0.75, ['html[data-bm-roster] button.pick'], KIT_SHADOW],   /* SWEEP THREE 12/13: button.pick, so a picked slot (.gslot.pick) never wears the RAISE button's tin */
    /* THE STANDARD (UI LEAD ONE 12/6, rule 565(b); slices/bohemia_ui_standard.css): the .u- classes wear the same kit, so a
       screen drawn with them is the game's own board, tin and paper. The picked state is the standard's gold OUTLINE (a kit
       surface takes the box-shadow) */
    ['board_plain', 1, ['.u-panel'], ''],
    ['key', 0.75, ['.u-btn'], KIT_LIGHT],
    ['tin_amber', 0.75, ['.u-btn.u-go'], KIT_SHADOW + 'color:#120c06!important;text-shadow:none!important;'],
    ['key', 0.75, ['.u-btn.u-quiet', '.u-x', '.u-btn[disabled]', '.u-btn.u-dead'], KIT_LIGHT],
    ['receipt', 1, ['.u-row.u-pick'], ''],
    ['well', 1, ['.u-slot'], ''],
    ['tray', 1, manCells('.cell'), ''],   /* ONE MAN'S CELL: the crew screen's line and the one picker */
    ['well', 1, ['html[data-bm-roster] .gslot', 'html[data-bm-roster] #bag .slot'], ''],
    ['well_full', 1, ['html[data-bm-roster] .gslot.full', 'html[data-bm-roster] #bag .slot.full'], ''],
    ['tin', 0.6, manCells('.cell.full'), ''],
    ['receipt', 1, ['html[data-bm-roster] .stats', 'html[data-bm-roster] #ghost'], ''],
    ['receipt', 0.5, manCells('.cell>b'), ''],
    /* THE START SCREEN AND THE FRONT DOOR, ONLY WHEN THEY ARE NOT HIS: the front screen he loved (rule 127(b), 130(b): 'the
       front screen's font he loved stays'; the door's just-the-font look, #front[data-look=just-the-font] and .bm-start.jtf)
       is left exactly as it is; any other start screen's three things stay three things (board, paper, glass), made real */
    ['board_plain', 1, ['.bm-start:not(.jtf) .b.card'], ''],
    ['receipt', 1, ['.bm-start:not(.jtf) .b.rec', '#front:not([data-look="just-the-font"]) #newco .strip', '#front:not([data-look="just-the-font"]) #newco .name'], ''],
    ['glass', 1, ['.bm-start:not(.jtf) .b.pane'], ''],
    ['glass', 0.75, ['#front:not([data-look="just-the-font"]) #newco .name button'], ''],
    ['tin_dark', 0.75, ['#front:not([data-look="just-the-font"]) #newco .row button'], KIT_LIGHT],
    ['tin_amber', 0.75, ['#front:not([data-look="just-the-font"]) #newco .row button.on'], 'color:#120c06!important;text-shadow:none!important;'],
    /* THE SETTINGS: a sheet of board, the title printed, the buttons tin, the bars olive lit amber */
    ['board_plain', 1, ['#setcard'], ''],
    ['receipt', 1, ['#setcard .seth'], ''],
    ['key', 0.75, ['#setcard .setbtn'], KIT_LIGHT],
    ['tin_dark', 0.6, ['#setcard .setbars .vb'], ''],
    ['tin_amber', 0.6, ['#setcard .setbars .vb.lit'], ''],
    /* a browser drops a whole rule over one pseudo-element it does not know, so each engine's handle is its own rule */
    ['tin', 0.5, ['#setcard .setslide input::-webkit-slider-thumb'], ''],
    ['tin', 0.5, ['#setcard .setslide input::-moz-range-thumb'], ''],
    /* THE NOTES (rule 130(b), Paolo 10/23: 'the UI kind of still sucks, it doesn't look as elevated as the Crashbox style'; the box
       he writes to the manager from, opened by the phone's NOTES on the map, in the town and in the fight): it was the last box he
       touches still drawn as a flat plate (#notecard: a colour and four inset lines). Now the box is a sheet of board, what he
       writes is thermal paper in the receipt's ink (he writes on the till roll the game prints on), the presses tin, SAVE AND
       KEEP PLAYING the amber one; the words printed on the board itself (NOTES, where he was, the notes he kept) are light ink.
       Same boxes, same sizes (the kit never changes one). */
    ['board_plain', 1, ['#notecard'], 'background-color:#2a2016!important'],
    ['receipt', 1, ['#notetext'], KIT_INK + 'caret-color:#6e140c!important;outline:0!important'],
    ['key', 0.75, ['#noterow .nb'], KIT_LIGHT],   /* the presses keep their own face and tracking: a new face would widen them */
    ['tin_amber', 0.75, ['#noterow .nb.go'], KIT_SHADOW + 'color:#120c06!important;text-shadow:none!important;']
  ];
  /* what the notes say that the kit's pieces do not carry: the hint in his empty roll in the receipt's grey, and the words printed
     on the board light, each with the hard one-pixel shadow down (rule 114's sun test on board: 4.5 to 1) */
  var NOTE_KIT_CSS = 'html[data-kit] body #notetext::placeholder{color:#6a5a44!important;opacity:1!important}'
    + 'html[data-kit] body #notecard h2{color:#f2e4c6!important;text-shadow:0 1px 0 #000!important;font-weight:400!important}'
    + 'html[data-kit] body #notewhere,html[data-kit] body #notelist .nn{color:#f4e9d2!important;text-shadow:0 1px 0 #000!important}'
    + 'html[data-kit] body #notelist .nn b{color:#f0c47e!important;font-weight:400!important}'
    + 'html[data-kit] body #notelist .nn{box-shadow:0 1px 0 rgba(0,0,0,.6),0 2px 0 rgba(242,228,198,.08)!important}'
    /* AUTO'S ODDS ON THE TIN (COMBAT's tint, rule 144: AUTO's colour is the odds): the tint was laid on the tin by multiply, which
       darkens the plate under the word as the odds firm up, to 3.3 to 1 in the sun (THE UI BELONGS TO THE WORLD, red on main
       before this). Laid by 'color' instead, the tin keeps its own light and takes only the hue: still green when the fight is
       his and red when it is not, the word AUTO always readable (rule 73). The tint's element and its numbers stay COMBAT's. */
    + 'html[data-kit] body #bauto .tint{mix-blend-mode:color!important}';
  /* the press: the slab goes down into its shadow (the individual translate composes with any rotate the rule set) */
  var KIT_PRESS = ['#bend', '#bwait', '#bauto', '#bmtb .t.gear', '#bmtb .t.crew', '#menubar #bmtb #notebtn', '#bmtb #notebtn', '#bmtimes', '#speedpad .sp', 'html[data-bm-settle] #crew',
    'html[data-bm-settle] #leave', '#sheet #close', 'html[data-bm-roster] #done', '#front:not([data-look="just-the-font"]) #newco .row button', '#setcard .setbtn', '#noterow .nb'];
  function kitCSS() {
    var pre = 'html[data-kit] body ', out = [];
    /* THE TAPE: anything that names a material by its variable (the bar's cardboard, a printed slip, a pane of glass) gets the tape's
       picture or its printed plate, each one image with its scan lines in it (a variable stands for one layer) */
    var tape = 'url(' + KIT_BASE + 'tape/tape.png)', rec = 'repeating-linear-gradient(to bottom,var(--u-tape-plate-hi) 0 2px,var(--u-tape-plate-lo) 2px 3px)',
      card = 'repeating-linear-gradient(to bottom,var(--u-tape-hi) 0 2px,var(--u-tape-black) 2px 3px)', gl = card;
    out.push('html[data-kit]{--mat-tape:' + tape + '!important;--bm-tape:' + tape + '!important;--set-tape:' + tape + '!important;'
      + '--mat-receipt:' + rec + '!important;--bm-receipt:' + rec + '!important;--set-rec:' + rec + '!important;'
      + '--mat-cardboard:' + card + '!important;--bm-cardboard:' + card + '!important;--bm-cardboard-dk:' + card + '!important;--set-card:' + card + '!important;'
      + '--mat-glass:' + gl + '!important;--bm-glass:' + gl + '!important;--bm-glass-dk:' + gl + '!important;--set-glass:' + gl + '!important}');
    KIT_RULES.forEach(function (rl) {
      var sel = rl[2].map(function (x) { return x.indexOf('html[') === 0 ? x.replace(/^html(\[[^\]]+\])/, 'html[data-kit]$1 body') : pre + x; }).join(',');
      if (!rl[1]) { out.push(sel + '{' + KIT_FACE + '}'); return; }
      out.push(sel + '{' + kit(rl[0]) + (rl[3] || '') + '}');
    });
    out.push(KIT_PRESS.map(function (x) { return (x.indexOf('html[') === 0 ? x.replace(/^html(\[[^\]]+\])/, 'html[data-kit]$1 body') : pre + x) + ':active'; }).join(',')
      + '{translate:1px 1px;filter:none!important}');
    out.push(NOTE_KIT_CSS);
    return out.join('\n');
  }
  /* THE TAPE lives in THE STANDARD: every page the kit is on wears it (the map, the shell with the phone and the settings did not link it) */
  var STD_HREF = KIT_BASE.replace(/ui_kit\/$/, '') + 'bohemia_ui_standard.css';
  function wearStandard() {
    if (document.querySelector('link[href*="bohemia_ui_standard.css"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = STD_HREF; l.id = 'u-standard';
    (document.head || document.documentElement).appendChild(l);
  }
  /* THE TAKES (rule 580): A the camcorder (the default), B 'vcr' the deck's blue menu, C 'dub' a copy of a copy; one key, every page */
  var TAPE_TAKES = { vcr: 1, dub: 1 };
  function tapeTake(root) {
    var t = null; try { t = localStorage.getItem('bohemia.tape'); } catch (e) {}
    if (TAPE_TAKES[t]) root.setAttribute('data-tape', t); else root.removeAttribute('data-tape');
  }
  function dressKit() {
    var root = document.documentElement;
    wearStandard(); tapeTake(root);
    if (document.getElementById('sbody') && !root.hasAttribute('data-bm-settle')) root.setAttribute('data-bm-settle', '');
    if (!document.getElementById('bm-kit')) {
      var st = document.createElement('style'); st.id = 'bm-kit'; st.textContent = kitCSS();
      (document.head || root).appendChild(st);
    }
    root.setAttribute('data-kit', '1');
    return true;
  }
  /* ======================================================================================================
     UI SIXTEEN: THE SWEEP (12/12/26; VAMILY rule 607; research records/BOHEMIA_UI_SIXTEEN_THE_SWEEP_12_12_26.md, committed first).
     PAOLO 12/12: 'The clock at the top right corner is out of space... I don't need things covering the screen: if you have data to
     show, just have some VHS horseshit behind it at a low opacity... I'm tired of these fat-ass buttons, I like it smaller than you
     do... in our settings we have a change UI thing for a reason.'
     MEASURED FIRST (tools/bohemia_ui_sixteen_sweep.js: his iPhone upright with the island's safe area and on its side, every UI SIZE):
     his own screenshot of 12/7 cut the clock's last figure off (21,310 batteries, 4,061 followers: the six, FOLLOWERS and the clock
     ran 9 px past the bar); every key was drawn 44 tall (the close X, the hall's BEST tabs, the settings' 41 keys, a shop's buy); the
     boards were the tape's OPAQUE black over the town; the sheets ran into the home bar's safe area.
     NOW, in this one place (every page the kit is on; the fight's own board and keys are FIGHT SCREEN's and are not named here):
     - THE BAR FITS ITSELF (tbFit): measured each time its words change length; while the clock would run past the pane it steps
       down, one step at a time: the sun's dial goes, the gaps close, the pictures a size smaller, the figures a size smaller. The
       clock's box never shrinks. Thinner: the pane 34 tall, its foot 6; a low ghost fading out under it (THE STANDARD's
       --u-tape-ghost-bar), the counts the camera's white straight on the picture.
     - THE KEY: every key on these screens drawn at THE STANDARD's --u-key (32 at NORMAL), a small key in a row at --u-key-s (26), the
       close X a 28 mark; each press reaches 44 round its drawing (::after, see-through), so a thumb never misses.
     - THE SAFE AREA: a town's sheet and the settings keep off the notch and the home bar (rule 542).
     Every size here is a STANDARD token, so the settings' UI SIZE (rule 403) grows and shrinks it with everything else. ==== */
  var U16 = 'html:not(#u16a):not(#u16b):not(#u16c):not(#u16d) body';   /* four ids: over every screen's own 44 (the fitter's two, the settings' one) */
  function u16(sels, decl) { return sels.map(function (x) { return U16 + ' ' + x; }).join(',') + '{' + decl + '}'; }
  var U16_HIT = 'position:relative!important;';
  function u16Hit(sels) { return sels.map(function (x) { return U16 + ' ' + x + '::after'; }).join(',') + "{content:''!important;position:absolute!important;left:50%!important;top:50%!important;width:max(100%,44px)!important;height:max(100%,44px)!important;transform:translate(-50%,-50%)!important;background:transparent!important;border:0!important;box-shadow:none!important;pointer-events:auto}"; }
  var U16_KEY = 'min-height:var(--u-key,32px)!important;height:var(--u-key,32px)!important;line-height:1!important;padding-top:0!important;padding-bottom:0!important;';
  var U16_KEYS = 'min-height:var(--u-key-s,26px)!important;height:var(--u-key-s,26px)!important;line-height:1!important;padding-top:0!important;padding-bottom:0!important;';
  var U16_TOWN_KEYS = ['#sheet .hsort button', '#sheet #buystash', '#sheet .ss-acts .act'];
  var U16_SET_KEYS = ['#setcard .setbtn', '#setcard #setui .setbtn', '#setcard .pside button', '#setcard .setrow button', '#setphone .pa button', '#setphone .pside button'];
  var U16_SET_BARS = ['#setcard .setbars .vb'];   /* a level's bar: drawn a slim step, pressed by 44 */
  /* THE PAPER IS A SLIP ON THE GHOST: every printed row of a town's sheet (a job, a stall's line, a hire, an errand) was bone paper
     with dark ink, the brightest thing on the glass, a box over the town. A hundred inks are written into those rows one by one, so
     the row is turned the way a negative is: lightness flipped, each hue kept (invert, then the hue turned back half a circle), its
     paper made a light see-through so the flip lands a dark see-through ghost; the pictures in it (faces, icons, the blood) are turned
     back so they keep their own colours. One rule, every row, no ink rewritten. */
  var U16_FLIP = 'filter:invert(1) hue-rotate(180deg)!important;';
  var U16_ROWS = ['#sheet .act:not(.ss-acts .act):not(#buystash)', '#sheet .u-row.u-pick', '#sheet .hire .hstats'];   /* .hstats: a hire's eight on their strip. PERKS ONE 12/13 (ask row 1117): the crew screen's perk tree left this list; it is no paper any more (slices/bohemia_perk_tree.js draws it on the tape's ghost, his own in colour), and this rule inverted the whole tree */
  var U16_ROW_PICS = []; U16_ROWS.forEach(function (r) { ['img', 'canvas', '.face', '.bm-icon', 'svg', '.bst-ic'].forEach(function (x) { U16_ROW_PICS.push(r + ' ' + x); }); U16_ROW_PICS.push(r + '::after'); });
  var U16_CSS = ''
    /* THE BAR */
    + u16(['#bmtb'], 'padding-bottom:6px!important;gap:2px!important')
    + u16(['#bmtb .r2 .g', '#bmtb .r2 .g:has(.s.clout.fol)'], 'min-height:34px!important')
    + u16(['#bmtb .r2 .t.gear'], 'flex:0 0 34px!important;width:34px!important;min-height:34px!important;height:34px!important')
    + u16(['#bmtb .s.clk'], 'flex:none!important')
    + u16(['#bmtb .g.u16-f1 .s.clk img.dial'], 'display:none!important')
    + u16(['#bmtb .g.u16-f1 .s.clk'], 'margin-left:auto!important')
    + u16(['#bmtb .g.u16-f2', '#bmtb .g.u16-f2:has(.s.clout.fol)'], 'gap:3px!important;padding-left:4px!important;padding-right:4px!important')
    + u16(['#bmtb .g.u16-f2 .s.six'], 'gap:1px!important')
    + u16(['#bmtb .g.u16-f3 .s.six img'], 'width:20px!important;height:20px!important')
    + u16(['#bmtb .g.u16-f3 .s.six[data-f=food] img'], 'width:26px!important')
    + u16(['#bmtb .g.u16-f3 .s.clout.fol i'], 'font-size:calc(var(--u-t1,10px) * .65)!important;letter-spacing:0!important')
    + u16(['#bmtb .g.u16-f4 .s b', '#bmtb .g.u16-f4 .s.bats b'], 'font-size:calc(var(--u-t1,10px) * 1.25)!important;min-width:0!important;letter-spacing:0!important')
    + u16(['#bmtb .g.u16-f4 .s.clk .ct b'], 'font-size:calc(var(--u-t1,10px) * 1.35)!important;letter-spacing:0!important')
    + u16(['#bmtb .g.u16-f4 .s.six img'], 'width:18px!important;height:18px!important')
    + u16(['#bmtb .g.u16-f4 .s.six[data-f=food] img'], 'width:22px!important')
    /* the last step (a 320 phone with six figures of batteries): the pane's own margins in, FOLLOWERS said by its number alone */
    + u16(['#bmtb .g.u16-f5', '#bmtb .g.u16-f5:has(.s.clout.fol)'], 'gap:2px!important;padding-left:2px!important;padding-right:2px!important')
    + u16(['#bmtb .g.u16-f5 .s.clout i'], 'display:none!important')
    + u16(['#bmtb .g.u16-f5 .s.clk .ct i'], 'font-size:calc(var(--u-t1,10px) * .75)!important;letter-spacing:0!important')
    /* THE TOWN'S SHEETS: the keys drawn small, the close a mark, the sheet off the notch and the home bar */
    + u16(U16_TOWN_KEYS, U16_KEY + U16_HIT)
    + u16Hit(U16_TOWN_KEYS)
    + u16(['#sheet .hsort'], 'margin:4px 0 2px!important;gap:4px!important;border:0!important')
    + u16(['#sheet .hsort button'], 'font-size:var(--u-t1,10px)!important;letter-spacing:var(--u-track,.1em)!important')
    + u16(['#sheet .hsort button:not(.on)'], 'background:var(--u-tape-keyghost)!important;box-shadow:var(--u-tape-keyghost-edge)!important;color:var(--u-osd)!important;text-shadow:var(--u-osd-shadow)!important')
    + u16(['#sheet #close'], 'min-width:28px!important;min-height:28px!important;width:28px!important;height:28px!important;padding:0!important;font-size:var(--u-t3,16.6667px)!important;line-height:1!important;' + U16_HIT)
    + u16Hit(['#sheet #close'])
    + u16(['#sheet'], 'padding-bottom:max(8px,env(safe-area-inset-bottom,0px))!important;padding-left:max(10px,env(safe-area-inset-left,0px))!important;padding-right:max(10px,env(safe-area-inset-right,0px))!important')
    /* THE SETTINGS: off the notch, every key the small key, the bars thin */
    + u16(['#setwrap'], 'padding-top:env(safe-area-inset-top,0px)!important;padding-bottom:env(safe-area-inset-bottom,0px)!important;box-sizing:border-box!important')
    + u16(U16_SET_KEYS, U16_KEY + U16_HIT)
    + u16Hit(U16_SET_KEYS)
    + u16(U16_SET_BARS, 'min-height:var(--u-key-s,26px)!important;height:var(--u-key-s,26px)!important;' + U16_HIT) + u16Hit(U16_SET_BARS)
    + u16(['#setcard .setrow'], 'min-height:var(--u-key,32px)!important')
    + u16(['#setcard .setbtn.on', '#setcard .setbtn.lit', '#setcard #setui .setbtn.on', '#setphone .pside button.now'], 'background:var(--u-tape-go)!important;box-shadow:var(--u-tape-key-edge)!important;color:#120c06!important;text-shadow:none!important')
    + u16(['#setphone .pa button', '#setphone .pside button:not(.now)'], 'background:var(--u-tape-keyghost)!important;box-shadow:var(--u-tape-keyghost-edge)!important;color:var(--u-osd)!important;text-shadow:var(--u-osd-shadow)!important;font-size:var(--u-t1,10px)!important')
    + u16(['#setphone .pa button'], 'width:32px!important;min-width:32px!important') + u16(['#setphone .pa button.hide'], 'width:56px!important')
    + u16(['#setphone .pa img'], 'width:24px!important;height:26px!important')
    + u16(['#setphone .pa', '#setphone .setrow'], 'margin-bottom:3px!important')
    /* THE PAPER IS A SLIP (above) */
    + u16(U16_ROWS, U16_FLIP + 'background:var(--u-scan-lite),linear-gradient(rgba(240,240,234,.58),rgba(244,244,238,.50))!important;box-shadow:inset 0 0 0 1px rgba(12,12,16,.42)!important;'
        + 'text-shadow:1px 0 0 rgba(255,255,255,.8),-1px 0 0 rgba(255,255,255,.8),0 1px 0 rgba(255,255,255,.8),0 -1px 0 rgba(255,255,255,.8),0 0 3px rgba(255,255,255,.95),0 0 7px rgba(255,255,255,.7)!important')
    + u16(U16_ROWS.map(function (r) { return r + ' *'; }), 'text-shadow:inherit!important')
    + u16(U16_ROW_PICS, U16_FLIP)
    /* THE HALO: every word on the ghost wears the camera's edge and a soft dark halo, so the picture can show round the words and the
       words still read 4.5 to 1 in the sun (rule 73; the broadcast caption's 'prominent outline and shadow') */
    + u16(['#sheet #sbody>.who', '#sheet #sbody>.who *:not(canvas)', '#sheet .slots', '#sheet .gridh', '#setcard .setlab', '#setcard .seth', '#setcard>p', '#setcard .setrow>span'], 'text-shadow:var(--u-osd-shadow),var(--u-osd-halo)!important')
    /* the one talking: a caption's soft band under his lines (the picture still there through it) */
    + u16(['#sheet #sbody>.who'], 'background:linear-gradient(90deg,rgba(8,9,12,.42),rgba(8,9,12,.32))!important')
    /* THE CREW SCREEN's tree head: the struck-out office's name is gone from the tree itself (PERKS ONE 12/13), so its hiding rule went too */
    /* THE PHONE: its DONE the small key (the amber one thing to do), its press a thumb */
    + u16(['#bohphone .cdone'], 'flex:0 0 var(--u-key,32px)!important;height:var(--u-key,32px)!important;min-height:0!important;' + U16_HIT) + u16Hit(['#bohphone .cdone'])
    + u16(['#bohphone .cdone img'], 'width:16px!important;height:17px!important')
    /* the phone's LEAVE in a town: the dark key with its thin frame, like every key on the ghost (it was the bone tin) */
    + u16(['#bohphone .bpctx .lv'], 'background:var(--u-tape-keyghost)!important;box-shadow:var(--u-tape-keyghost-edge)!important;color:var(--u-osd)!important;text-shadow:var(--u-osd-shadow)!important')
    /* a shop's strip with nothing picked is no box (its old line is gone): the town shows through where it waits */
    + u16(['#sheet .shopstrip'], 'background:var(--u-tape-ghost)!important;box-shadow:none!important;border-top-color:rgba(244,243,236,.14)!important')
    + '';
  /* the bar's clock always fits: measured whenever its words change length (or the glass or the UI size changes), stepped down
     while the last thing on the pane (the clock) would run past it; never more than the five steps */
  var U16_STEPS = ['u16-f1', 'u16-f2', 'u16-f3', 'u16-f4', 'u16-f5'];
  function tbFit(root) {
    var g = root && root.querySelector('.g'); if (!g || !g.isConnected) return;
    var gr = g.getBoundingClientRect(); if (gr.width < 4) return;
    var sig = g.textContent.length + '|' + Math.round(gr.width) + '|' + (root.style.zoom || '') + '|' + g.children.length;
    if (g.__u16sig === sig) return;
    U16_STEPS.forEach(function (c) { g.classList.remove(c); });
    var over = function () { var r = g.getBoundingClientRect(), cs = getComputedStyle(g), edge = r.right - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.borderRightWidth) || 0) + 0.5, last = r.left;
      for (var i = 0; i < g.children.length; i++) { var c = g.children[i], cr = c.getBoundingClientRect(); if (cr.width > 0 && cr.height > 0) last = Math.max(last, cr.right); }
      return last > edge; };
    for (var i = 0; i < U16_STEPS.length && over(); i++) g.classList.add(U16_STEPS[i]);
    g.__u16sig = g.textContent.length + '|' + Math.round(g.getBoundingClientRect().width) + '|' + (root.style.zoom || '') + '|' + g.children.length;
    g.setAttribute('data-u16-fit', String(U16_STEPS.filter(function (c) { return g.classList.contains(c); }).length) + (over() ? ' over' : ''));
  }
  function dressU16() {
    if (document.getElementById('bm-u16')) return;
    var st = document.createElement('style'); st.id = 'bm-u16'; st.textContent = U16_CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  /* ==== __UI_SEVENTEEN__ (12/13/26; VAMILY rules 607, 597(f), 565, 238; screen laws 2, 3, 16; SWEEP ONE #10; UI SIXTEEN's NEXT (1)).
     Paolo 12/12: 'make the aesthetic of many things very similar... full VHS UI on my phone... if you have data to show, just have some VHS
     horseshit behind it at a low opacity... smaller buttons'. Paolo 12/13: 'these inconsistencies is really breaking my heart.'
     UI SIXTEEN put the town's sheets and the settings' keys on the tape (the ghost, the dark key with its thin white frame, amber for the
     one thing picked); what it left still wore the older kit, and this layer brings it in line, in one place (after U16, the same four
     ids, so it outranks every screen's own rule and the kit's):
     - THE SETTINGS: no dark wall over the game (the wrap is clear; the card is the ghost); the phone stays in its corner in sight (the
       card fits beside it: slices/bohemia_ui_no_scroll.js settingsCard); the card's two names (SETTINGS, THE PHONE) the camera's letters,
       not paper chips; the tape strips off its corners; the sliders a thin line and a slim white handle; the level bars a thin band in
       their press (the press stays a thumb).
     - THE PHONE'S OWN PAGES (bohemia_phone.js draws them; only their look is here): the company's card, the crew face's tabs, the man
       picker's keys and the scavenge page were bone tin and receipt paper: now the dark key with its thin white frame and the ghost,
       amber only for the one thing to do; the reading words no smaller than 8 px on the phone's glass (6.5 to 7.5 before).
     Every size is a STANDARD token or the phone's own fixed pixels (the phone never grows, rule 238(b)). ==== */
  var U17 = 'html:not(#u17a):not(#u17b):not(#u17c):not(#u17d) body';
  function u17(sels, decl) { return sels.map(function (x) { return U17 + ' ' + x; }).join(',') + '{' + decl + '}'; }
  var U17_KEY = 'background:var(--u-tape-keyghost,rgba(10,11,14,.62))!important;box-shadow:var(--u-tape-keyghost-edge,inset 0 0 0 1px rgba(244,243,236,.58))!important;color:var(--u-osd,#f4f3ec)!important;text-shadow:var(--u-osd-shadow,0 1px 0 #000)!important;filter:none!important;border:0!important;border-radius:1px!important;';
  var U17_GO = 'background:var(--u-tape-go,linear-gradient(#f8cb5e,#dc9c2c))!important;box-shadow:var(--u-tape-key-edge,inset 0 0 0 1px rgba(0,0,0,.6))!important;color:#120c06!important;text-shadow:none!important;filter:none!important;border:0!important;';
  var U17_SLIP = 'background:rgba(8,9,12,.46)!important;box-shadow:inset 0 0 0 1px rgba(244,243,236,.2)!important;filter:none!important;color:var(--u-osd,#f4f3ec)!important;border:0!important;';
  var U17_LABEL = 'background:none!important;filter:none!important;transform:none!important;box-shadow:none!important;padding:0 0 2px!important;color:var(--u-osd,#f4f3ec)!important;'
    + 'text-shadow:var(--u-osd-shadow,0 1px 0 #000),var(--u-osd-halo,0 0 4px #000)!important;font-family:var(--u-f-label,"BohemiaCasing")!important;font-size:var(--u-t1,10px)!important;'
    + 'letter-spacing:var(--u-track,.1em)!important;line-height:1.3!important;border-bottom:1px solid rgba(244,243,236,.24)!important;';
  var U17_CSS = ''
    /* THE SETTINGS: the world in sight, the card beside the phone */
    + u17(['#setwrap'], 'background:rgba(4,4,6,.16)!important')
    /* the card's glass is set by the fit (its padding: under the bar, clear of the phone, inside the safe area); every press in a card
       drawn smaller than its size stays a thumb on the glass (44 over the card's own zoom) */
    + U16_SET_KEYS.concat(U16_SET_BARS).map(function (x) { return U17 + ' ' + x + '::after'; }).join(',') + '{width:max(100%,calc(44px / var(--ns-z,1)))!important;height:max(100%,calc(44px / var(--ns-z,1)))!important}'
    + u17(['#setcard::before', '#setcard::after'], 'display:none!important')
    + u17(['#setcard .seth', '#setcard #setphone .seth'], U17_LABEL + 'display:block!important;justify-self:stretch!important')
    + u17(['#setcard [id$=say]'], 'color:var(--u-osd-2,#dcd9cc)!important;text-shadow:var(--u-osd-shadow,0 1px 0 #000),var(--u-osd-halo,0 0 4px #000)!important')
    /* the sliders: a thin line, the part he set lit amber, a slim white handle; the press is still the whole row's height */
    + u17(['#setcard .setslide input::-webkit-slider-runnable-track'], 'height:4px!important;border:0!important;border-radius:0!important;box-shadow:0 0 0 1px rgba(0,0,0,.7)!important;'
        + 'background:linear-gradient(90deg,#f8cb5e,#dc9c2c) 0 0/var(--p,50%) 100% no-repeat,rgba(244,243,236,.28)!important')
    + u17(['#setcard .setslide input::-moz-range-track'], 'height:4px!important;border:0!important;background:rgba(244,243,236,.28)!important')
    + u17(['#setcard .setslide input::-moz-range-progress'], 'height:4px!important;background:#e8b04a!important')
    + u17(['#setcard .setslide input::-webkit-slider-thumb'], 'width:10px!important;height:22px!important;margin-top:-9px!important;border:0!important;border-radius:1px!important;filter:none!important;'
        + 'background:var(--u-osd,#f4f3ec)!important;box-shadow:0 0 0 1px #000,0 0 5px rgba(0,0,0,.9)!important')
    + u17(['#setcard .setslide input::-moz-range-thumb'], 'width:10px!important;height:22px!important;border:0!important;border-radius:1px!important;background:#f4f3ec!important;box-shadow:0 0 0 1px #000!important')
    + u17(['#setcard .setnum'], 'color:var(--u-osd,#f4f3ec)!important;text-shadow:var(--u-osd-shadow,0 1px 0 #000)!important')
    /* a level's bars: a thin band in the middle of each press (the press keeps its size, the drawing is the band) */
    + u17(['#setcard .setbars .vb'], 'border:0!important;box-shadow:none!important;background:linear-gradient(transparent 36%,rgba(244,243,236,.2) 36%,rgba(244,243,236,.2) 64%,transparent 64%)!important')
    + u17(['#setcard .setbars .vb.lit'], 'background:linear-gradient(transparent 36%,#f8cb5e 36%,#dc9c2c 64%,transparent 64%)!important')
    /* THE PHONE stays where it is while the card is up: in sight, under the clear wrap (a tap on it closes the card, as anywhere off it) */
    + u17(['#bohphone.behind', '#bohphone.behind.flipped'], 'opacity:1!important;transition:none!important')
    + u17(['#bohphone.behind .app[data-app=settings]'], 'box-shadow:0 0 0 1px #f8cb5e,0 0 6px rgba(248,203,94,.55)!important')
    /* THE PHONE'S PAGES: the company's card a slip on the ghost, its name a dark field with a thin white frame */
    + u17(['#bohphone .co'], U17_SLIP)
    + u17(['#bohphone .co .nm', '#bohphone .co input'], 'background:rgba(0,0,0,.5)!important;color:var(--u-osd,#f4f3ec)!important;border:1px solid rgba(244,243,236,.58)!important;box-shadow:none!important;text-shadow:var(--u-osd-shadow,0 1px 0 #000)!important')
    + u17(['#bohphone .co .nm u'], 'color:#f8cb5e!important;font-size:calc(var(--u-t1,10px) * .8)!important')
    + u17(['#bohphone .co .sub', '#bohphone .co .sub em'], 'color:var(--u-osd-2,#dcd9cc)!important;font-size:calc(var(--u-t1,10px) * .8)!important')
    + u17(['#bohphone .co .sub .fol b'], 'color:var(--u-osd,#f4f3ec)!important;text-shadow:var(--u-osd-shadow,0 1px 0 #000)!important')
    /* the feed's three filters and the crew face's tabs, the picker's keys, the scavenge page's rows and keys: the dark key; picked amber */
    + u17(['#bohphone .kf button'], U17_KEY)
    + u17(['#bohphone .kf button.on'], 'box-shadow:inset 0 0 0 1px #f8cb5e,0 0 4px rgba(248,203,94,.5)!important')
    + u17(['#bohphone .ctabs button', '#bohphone .page[data-page=pick] .bm-mp .mp-go .act', '#bohphone .scv .sr', '#bohphone .scv .sgo'], U17_KEY)
    + u17(['#bohphone .ctabs button.on', '#bohphone .ctabs button.view.on.perk', '#bohphone .page[data-page=pick] .bm-mp .mp-go .act.mp-fight', '#bohphone .scv .sr.on', '#bohphone .scv .sgo.tk'], U17_GO)
    + u17(['#bohphone .ctabs button.perk'], 'color:#f8cb5e!important')
    + u17(['#bohphone .scv .shl'], U17_SLIP)
    /* the reading words on the phone's glass: never under 8 px (the phone never grows; its words were 6.5 to 7.5) */
    + u17(['#bohphone .po .w', '#bohphone .rel .bd', '#bohphone .rel .why', '#bohphone .gol .gl', '#bohphone .gol .gn', '#bohphone .gol button', '#bohphone .scv .sbg em',
        '#bohphone .pb .tkr', '#bohphone .pb .tkr b', '#bohphone .pb .tkr i', '#bohphone .mqp .hd', '#bohphone .mqp .sx .w'], 'font-size:calc(var(--u-t1,10px) * .8)!important;line-height:10px!important')
    + u17(['#bohphone .pb'], 'font-size:calc(var(--u-t1,10px) * .8)!important;line-height:10px!important')
    + u17(['#bohphone .rel .why'], 'color:#cfc6b0!important')
    + u17(['#bohphone .ph'], 'color:var(--u-osd,#f4f3ec)!important;text-shadow:var(--u-osd-shadow,0 1px 0 #000)!important;background:rgba(0,0,0,.42)!important;box-shadow:inset 0 -1px 0 rgba(244,243,236,.16)!important')
    /* THE TITLE's line under a choice (SWEEP ONE #11): 'the valley is still loading' under CONTINUE kept the dark ink it had on the old gold
       slab, so with the slab gone (rule 357) it was a smudge on the night picture, and upright it wrapped into two lines. It takes the
       menu's own bone (the dark only where the menu itself is dark), one line, under its word. Kept OUT of the start screen's own sheet
       (slices/bohemia_ui_crashbox.js, the block rule 358 freezes): the four words, their type and their places are his and untouched */
    + u17(['#title .bm-start.jtf .b i', '#title .bm-start.jtf:not(.saved) .b.card i', '#title .bm-start.jtf.saved .b.rec i'], 'color:#efe6d2!important;font-style:normal;font-size:var(--u-t1,10px)!important;letter-spacing:1px!important;white-space:nowrap;line-height:1.2;opacity:.86')
    + u17(['#title .bm-start.jtf .b .tx:has(i:not(:empty))'], 'flex-direction:column!important;align-items:flex-start!important;gap:4px!important')
    + u17(['#title .bm-start.jtf.cbxp:not(.cbxw) .b .tx:has(i:not(:empty))'], 'align-items:center!important')
    + u17(['#title .bm-start.jtf.cbx-mdark .b i'], 'color:#17120b!important')
    + u17(['#title .bm-start.jtf .b.armed i'], 'color:#e2bd6a!important')
    + '';
  function dressU17() {
    if (document.getElementById('bm-u17')) return;
    var st = document.createElement('style'); st.id = 'bm-u17'; st.textContent = U17_CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  dressKit(); dressU16(); dressU17();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { dressKit(); dressU16(); dressU17(); });

  /* ======================================================================================================
     THE BLOOD IS CRASHBOX  (UI [the blood is CRASHBOX] + [the job tells the truth, in blood], 10/26/26; rule 208(c), Paolo
     10/25: 'the button itself looks bloody depending on how difficult the job is, especially if it's gonna be super
     overpowered like wolves... the button looking like some crashbox blood filter'; and 'not Crash Bandicoot, Crashbox')
     MEASURED FIRST: no button in the game could bleed; a job's danger had nowhere to go but its stars.
     The blood is red clay MODELLED and rendered through the kit's sun and camera (tools/bohemia_ui_blood.py): eight held
     stages of one clay, each holding all the stage before had and more, darker: a thumbprint, then a spatter and the
     blood pooling at the bottom edge, then fingers dragged from the top right and drips off the top edge lengthening each
     stage, then a palm's swipes, then soaked. Five pictures a stage (slices/ui_kit/blood/<stage>/): the thumb at the
     left end (past a face, if the button starts with one), the hand at the top right, the top edge and the bottom edge
     repeating along any width, the field repeating both ways from the button's middle. It is worn as the button's
     ::after, UNDER its words and its face and over its own tin or paper, and it never takes a tap.
     ONE NUMBER IN: the danger (WORLD's: the chance he comes home with a man dead or down). bloodStage() is the one scale,
     WORLD's own (job_danger.json): clean to 4 percent, eight stages between, soaked from 65. A button gets it by data-danger="0.37" (watched, so
     WORLD only sets the number; WORLD's reader hands it here, effa8af7) or by bleed(el, danger). When the danger changes the clay steps through every stage
     between, one held frame an eighth note (250 ms at 120 BPM), never a fade: stop-motion. A job seen before starts
     from the stage it last showed; a job seen for the first time bleeds in from clean.
     From the first stage the words get a one-pixel halo the colour of what the clay sits on (bone under dark ink, soot under
     light): on clean paper it is invisible, and where the clay crosses a letter (the thumbprint lands under a long title on
     the town's board, measured) the letter still reads.
     ====================================================================================================== */
  /* ONE SCALE: clean and soaked are WORLD's numbers (records/target/bb/job_danger.json blood_from and blood_full, its reader's
     CFG), read from the reader when it is on the page; the same two numbers stand here until then */
  var BLOOD = { stages: 8, hold: 250, clean: 0.04, soaked: 0.65, halo: 1,
    pieces: [['thumb', 34, 40], ['hand', 56, 44], ['top', 96, 40], ['foot', 112, 16], ['field', 128, 128]] };
  function bloodScale() {
    try { var W = window.BohemiaJobDanger || (window.parent && window.parent !== window && window.parent.BohemiaJobDanger), c = W && W.cfg && W.cfg();
      if (c && c.blood_full > c.blood_from) { BLOOD.clean = c.blood_from; BLOOD.soaked = c.blood_full; } } catch (e) {}
    return BLOOD;
  }
  /* a blood number 0..1 (WORLD's bloodOf, rule 254: the AUTO colour's scale) to a held stage: over 0 the thumbprint, 1 soaked */
  function bloodStageOf(b) { b = +b; return !(b > 0) ? 0 : b >= 1 ? BLOOD.stages : Math.max(1, Math.min(BLOOD.stages - 1, 1 + Math.floor(b * (BLOOD.stages - 1)))); }
  function bloodStage(d) {
    var B = bloodScale(); d = +d; if (!(d > B.clean)) return 0;
    return bloodStageOf((d - B.clean) / (B.soaked - B.clean));   /* WORLD's own bloodOf on its job_danger.json numbers */
  }
  function bloodCSS() {
    var pre = 'html[data-kit] body ', sz = BLOOD.pieces.map(function (p) { return p[1] + 'px ' + p[2] + 'px'; }).join(',');
    var out = [pre + '[data-bm-blood]{isolation:isolate}',
      pre + '[data-bm-blood]::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;border-radius:inherit;'
        + 'background-position:var(--blood-x,3px) 50%,100% 0,0 0,0 100%,0 50%;background-size:' + sz + ';'
        + 'background-repeat:no-repeat,no-repeat,repeat-x,repeat-x,repeat;image-rendering:auto;'
        /* THE WORDS ARE WIPED CLEAN (UI [eyes: the blood on the words]): the clay is cut away under every word, star and icon */
        + '-webkit-mask:var(--bm-blood-mask,none);mask:var(--bm-blood-mask,none);-webkit-mask-composite:xor;mask-composite:exclude}',
      pre + '[data-bm-blood="0"]::after{content:none}'];
    for (var s = 1; s <= BLOOD.stages; s++) {
      out.push(pre + '[data-bm-blood="' + s + '"]::after{background-image:' + BLOOD.pieces.map(function (p) { return 'url(' + KIT_BASE + 'blood/' + s + '/' + p[0] + '.png)'; }).join(',') + '}');
    }
    [['bone', '#e9ddc2'], ['soot', '#120c08']].forEach(function (h) {
      out.push(pre + '[data-blood-halo="' + h[0] + '"],' + pre + '[data-blood-halo="' + h[0] + '"] *{text-shadow:1px 0 0 ' + h[1] + ',-1px 0 0 ' + h[1] + ',0 1px 0 ' + h[1] + ',0 -1px 0 ' + h[1] + '!important}');
    });
    return out.join('\n');
  }
  var BLOOD_SEEN = {};
  function bloodKey(el) { return el.getAttribute('data-blood-key') || el.getAttribute('data-id') || el.getAttribute('data-job') || null; }
  function bloodPaint(el, s) {
    var first = !el.hasAttribute('data-bm-blood');
    el.setAttribute('data-bm-blood', s); if (first) bloodHolesSoon(el);
    if (s >= BLOOD.halo) {
      var c = (getComputedStyle(el).color.match(/\d+(\.\d+)?/g) || [0, 0, 0]).map(Number);
      el.setAttribute('data-blood-halo', (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 128 ? 'bone' : 'soot');
    } else el.removeAttribute('data-blood-halo');
  }
  function bloodStep(el, cur) {
    clearTimeout(el.__bloodT);
    bloodPaint(el, cur); var k = bloodKey(el); if (k) BLOOD_SEEN[k] = cur;
    if (cur === el.__bloodWant) return;
    el.__bloodT = setTimeout(function () { bloodStep(el, cur + (el.__bloodWant > cur ? 1 : -1)); }, BLOOD.hold);
  }
  /* ==== __THE_WORDS_ARE_WIPED_CLEAN__ (UI [eyes: the blood on the words], EYES 10/26 k17, q17, k18: 'a round clay blot sits ON
     the first letters of its title and the giver's name... the offer's Take it reads "●e it" under a blot'; rule 211(b), nothing
     covers a button). The clay is cut away under every line of words, every star and every small picture on the button, a
     point round each, the way a thumb wipes a label clean to read it: the words always sit on the button's own paper or tin.
     The holes are one mask on the clay (exclusive, so merged first, never two over one place), worked out again when the
     button's words, size or fonts change. ==== */
  function bloodHoles(el) {
    if (!el || !el.isConnected || !el.hasAttribute('data-bm-blood')) return;
    var R = el.getBoundingClientRect(); if (!R.width || !R.height) return;
    /* UI 5 (ask 129, EYES q58 and the town board measured upright 11/3: a drip lay BETWEEN two lines of one title, across 'come tell
       me.): a block of words is wiped as ONE label, the box round all its lines, a point and a half round it as before */
    var rs = [], pad = 1.5, add = function (q) { if (q.width > 0 && q.height > 0) rs.push([q.left - R.left - pad, q.top - R.top - pad, q.right - R.left + pad, q.bottom - R.top + pad]); };
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, rg = document.createRange();
    while ((n = tw.nextNode())) { if (!/\S/.test(n.nodeValue)) continue; var pe = n.parentElement; if (pe && getComputedStyle(pe).visibility === 'hidden') continue;
      rg.selectNodeContents(n); var L = rg.getClientRects(), U = null;
      for (var i = 0; i < L.length; i++) { var q = L[i]; if (!(q.width > 0 && q.height > 0)) continue;
        U = U ? { left: Math.min(U.left, q.left), top: Math.min(U.top, q.top), right: Math.max(U.right, q.right), bottom: Math.max(U.bottom, q.bottom) } : { left: q.left, top: q.top, right: q.right, bottom: q.bottom }; }
      if (U) add({ left: U.left, top: U.top, right: U.right, bottom: U.bottom, width: U.right - U.left, height: U.bottom - U.top }); }
    [].slice.call(el.querySelectorAll('.bmstar, img')).forEach(function (e) { add(e.getBoundingClientRect()); });
    /* merge until no two overlap (an exclusive mask would fill a place two holes share) */
    for (var again = true; again;) { again = false;
      for (var a = 0; a < rs.length && !again; a++) for (var b = a + 1; b < rs.length; b++) { var A = rs[a], B = rs[b];
        if (A[0] < B[2] && B[0] < A[2] && A[1] < B[3] && B[1] < A[3]) { rs[a] = [Math.min(A[0], B[0]), Math.min(A[1], B[1]), Math.max(A[2], B[2]), Math.max(A[3], B[3])]; rs.splice(b, 1); again = true; break; } } }
    var px = function (v) { return Math.round(v) + 'px'; };
    var m = rs.length ? ['linear-gradient(#000,#000)'].concat(rs.map(function (q) { return 'linear-gradient(#000,#000) ' + px(q[0]) + ' ' + px(q[1]) + '/' + px(q[2] - q[0]) + ' ' + px(q[3] - q[1]) + ' no-repeat'; })).join(',') : 'none';
    if (el.style.getPropertyValue('--bm-blood-mask') !== m) el.style.setProperty('--bm-blood-mask', m);
    el.__bloodHoles = rs.length;
  }
  var BLOOD_RO = null, BLOOD_DIRTY = [], BLOOD_RAF = 0;
  function bloodHolesSoon(el) {
    if (BLOOD_DIRTY.indexOf(el) < 0) BLOOD_DIRTY.push(el);
    if (!BLOOD_RAF) BLOOD_RAF = requestAnimationFrame(function () { BLOOD_RAF = 0; var L = BLOOD_DIRTY; BLOOD_DIRTY = []; L.forEach(bloodHoles); });
  }
  function bloodWatchEl(el) {
    if (el.__bloodRO) return; el.__bloodRO = 1;
    try { if (!BLOOD_RO) BLOOD_RO = new ResizeObserver(function (es) { es.forEach(function (e) { bloodHolesSoon(e.target); }); }); BLOOD_RO.observe(el); } catch (e) {}
    try { new MutationObserver(function () { bloodHolesSoon(el); }).observe(el, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  try { document.fonts && document.fonts.ready.then(function () { [].slice.call(document.querySelectorAll('[data-bm-blood]')).forEach(bloodHolesSoon); }); } catch (e) {}
  /* ==== end __THE_WORDS_ARE_WIPED_CLEAN__ ==== */
  /* bleed(el, danger) or bleed(el, danger, {blood: b}): WORLD's reader hands its own blood number (rule 254: one calculator, one
     scale, the AUTO colour), so whatever scale WORLD reads the runs on, the clay follows it with nothing changed here */
  function bleed(el, d, o) {
    if (!el || !el.getAttribute) return 0;
    var want = o && o.blood != null && isFinite(+o.blood) ? bloodStageOf(o.blood) : bloodStage(d), k = bloodKey(el);
    try { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; } catch (e) {}
    /* the thumb lands past a face that starts the button (the client's face on the town's board) */
    var f = el.firstElementChild;
    if (f && /^(CANVAS|IMG)$/.test(f.tagName) && f.offsetLeft < 16) el.style.setProperty('--blood-x', (f.offsetLeft + f.offsetWidth + 4) + 'px');
    bloodWatchEl(el); bloodHolesSoon(el);
    el.__bloodWant = want; el.setAttribute('data-bm-blood-to', want);
    var from = el.hasAttribute('data-bm-blood') ? +el.getAttribute('data-bm-blood') : (k && BLOOD_SEEN[k] != null ? BLOOD_SEEN[k] : 0);
    bloodStep(el, from);
    return want;
  }
  /* PROVISIONAL, ONLY WHERE WORLD'S READER IS NOT ON THE PAGE: a job row with no data-danger takes one from its stars, and
     the offer's Take it the row's it came from; data-danger wins the moment it is there. WORLD's reader (slices/
     bohemia_job_danger.js, effa8af7) plays each job on AUTO and sets data-danger itself, row and offer; its own data-blood is
     its 0..1 number and stays its own: this layer's stage is data-bm-blood (and data-bm-blood-to, the stage it is going to) */
  var STAR_DANGER = { 1: 0.06, 2: 0.25, 3: 0.52 }, BLOOD_LAST = null;
  function bloodWorld() { try { return !!(window.BohemiaJobDanger || (window.parent && window.parent !== window && window.parent.BohemiaJobDanger)); } catch (e) { return false; } }
  function bloodDangerOf(el) {
    if (el.hasAttribute('data-danger')) return +el.getAttribute('data-danger');
    if (bloodWorld()) return null;   /* WORLD's reader is here: its number comes (data-danger), the stars never stand in */
    var st = el.querySelector('[data-job-stars]');
    return st ? STAR_DANGER[+st.getAttribute('data-job-stars')] || 0 : null;
  }
  function bloodScan(root) {
    if (!root || !root.querySelectorAll) return;
    var L = root.matches && root.matches('[data-danger],.act.client') ? [root] : [];
    L = L.concat([].slice.call(root.querySelectorAll('[data-danger],.act.client')));
    L.forEach(function (el) { var d = bloodDangerOf(el); if (d != null && bloodStage(d) !== el.__bloodWant) bleed(el, d); });
    /* the offer: the Take it under the person who was just tapped */
    if (BLOOD_LAST != null) [].slice.call(root.querySelectorAll('#sbody .acts .act')).forEach(function (b) {
      if (!b.hasAttribute('data-danger') && /^\s*(take|drop it and take)/i.test(b.textContent) && b.__bloodWant == null) { b.setAttribute('data-blood-key', 'offer:' + BLOOD_LAST.k); BLOOD_SEEN['offer:' + BLOOD_LAST.k] = BLOOD_SEEN[BLOOD_LAST.k]; bleed(b, BLOOD_LAST.d); }
    });
  }
  function bloodWatch() {
    if (document.getElementById('bm-blood')) return;
    var st = document.createElement('style'); st.id = 'bm-blood'; st.textContent = bloodCSS(); (document.head || document.documentElement).appendChild(st);
    document.addEventListener('click', function (e) {
      var r = e.target && e.target.closest && e.target.closest('[data-bm-blood]');
      if (r && !/^\s*(take|drop it and take)/i.test(r.textContent)) { var d = bloodDangerOf(r); if (d != null) BLOOD_LAST = { d: d, k: bloodKey(r) || 'job' }; }
    }, true);
    try {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'attributes') { var el = m.target; bleed(el, +el.getAttribute('data-danger')); }
          else for (var j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) bloodScan(m.addedNodes[j]);
        }
      }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-danger'] });
    } catch (e) {}
    bloodScan(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bloodWatch); else bloodWatch();

  /* ======================================================================================================
     THE TEN CHANGES, THE UI'S PART  (UI [the ten changes: the UI's part], 10/24/26; rule 133, Paolo 10/23: 'the whole
     point of this project was to be like Battle Brothers but quicker and funner for normies... also kind of hardcore
     vibes if you're fucking around too much'; TUNING's page, records/BOHEMIA_TUNING_QUICKER_AND_FUNNER_FOR_NORMIES_THE_TEN_CHANGES_10_23_26.md)
     RUN built the map's half of changes 1 to 5 on 10/23. Five are the screen's:
       2  THE PHONE'S LIT TOWN: a job touched on the phone says, on the phone, what to touch next, and the picked post is
          the amber tin beating with the road's dots (the line is printed by slices/bohemia_phone_board.js).
       3  THE PARTY PLATE: RUN's plate on a party's flag (how many, skulls against his crew, where it is going) is a tin tag
          from the kit: the count beside a drawn man, the skulls, the danger in one word; a crew coming for him is the
          same tag rusted red (mapPlatesDraw asks partyPlate below; the old dark strip stays the fallback).
       5  TWO NUMBERS ON THE BAR: the batteries and the days they feed the crew (topBar above).
       6  A WIN IS A MOMENT: the battery number never jumps: every change counts where it lives, one tick an eighth note,
          at most six beats, each tick posted as BOHEMIA_MOMENT (SOUNDS plays it; this file makes no sound); what a fight
          dropped flies into the crew tag; the man it laid up shows his face and his days; a paid job is paid by its
          client's face; nightfall is the day's tally said by his second (fights won, batteries in and out, days left),
          one tap.
       8  ONE VOICE: his second says one line the first time each of seven things happens (the first fight's three are
          COMBAT's), never in the first sixty seconds of play, never stopping the march, a tap lets it go, each once.
     NOTHING POPS UP (rule 117(c); the second votes): a spoken line is a face at the foot of the map that the march walks
     past, and no line without a face is ever shown (rule 19c). The words are WORDS' to overwrite, draft:true:
     records/target/words/the_second_speaks.json, read at load; if it cannot be read, nobody speaks.
     ====================================================================================================== */
  var TEN_PAGE = (function () { try { var p = location.pathname; return /BOHEMIA_CITY_WORLD/.test(p) ? 'map' : (/BOHEMIA_(DEMO|ALPHA_0_9)\.html$/.test(p) ? 'shell' : ''); } catch (e) { return ''; } })();
  function tenBeat() { try { return (typeof window.BEAT === 'number' && window.BEAT > 0) ? window.BEAT : 60000 / (window.BPM || 120); } catch (e) { return 500; } }
  function tenPost(m) {
    m.type = 'BOHEMIA_MOMENT'; m.at = Math.round(performance.now());
    try { TEN.moments = (TEN.moments || []).concat([m]).slice(-80); window.__MOMENTS = TEN.moments; } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('bohemia-moment', { detail: m })); } catch (e) {}
    try { if (window.parent && window.parent !== window) window.parent.postMessage(m, '*'); } catch (e) {}
  }
  /* ---- THE SHELL: the fight's own word home carries who it laid up; kept for the map, which hears only won or lost ---- */
  if (TEN_PAGE === 'shell') window.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_FIGHT_OVER') return;
    try { window.__BM_FIGHT_OVER = { at: Date.now(), result: d.result, wipe: !!d.wipe, rounds: d.rounds | 0, drops: Array.isArray(d.drops) ? d.drops.slice(0, 8) : null,
      crew: (d.crew || []).map(function (c) { return { name: c.name, main: !!c.main, dead: !!c.dead, down: !!c.down, days: c.laidUpDays | 0, injury: c.injury ? c.injury.name : null }; }) }; } catch (e) {}
  });

  /* ---- THE COUNT: the bar's battery figure walks to what the purse holds, one tick an eighth note ---- */
  function tenReal() { try { return typeof window.loopBats === 'function' ? window.loopBats() : (purseBalances().electricity | 0); } catch (e) { return null; } }
  /* SOUNDS' count-up (engine/bohemia_bullet_lands.js, BUILD 10/24a; its NOTE on UI's board): posted BOHEMIA_COUNT_UP {from, to}
     at the moment the number starts to move, the shell answers BOHEMIA_COUNT_UP_PLAN {ticks, startMs, stepMs, landMs} in ITS
     clock (a real counter ticking once a 16th on the song's grid, then a battery dropped in a crate on the beat after the last
     tick, a bell when it climbs). The number takes one step a tick and the last number lands with the drop. No plan (no
     sound yet, the sprites still loading, a page with no shell): the number walks on the game's own eighth notes instead. */
  var COUNT_WAIT = 220;
  if (TEN_PAGE === 'map') window.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_COUNT_UP_PLAN') return;
    var K = TEN.count; if (!K || K.plan) return;
    var P = d.plan; if (!P || !(P.ticks > 0) || !(P.stepMs > 0)) { K.plan = 'none'; return; }
    var off = 0; try { off = window.parent.performance.timeOrigin - performance.timeOrigin; } catch (e) {}
    K.plan = { ticks: P.ticks | 0, startMs: P.startMs + off, stepMs: P.stepMs, landMs: P.landMs + off, onGrid: !!P.onGrid };
    clearTimeout(TEN.countT); tenStep();
  });
  function tenValue(K, n) { return K.from + Math.round((K.to - K.from) * n / (K.ticks + 1)); }
  function tenStep() {
    var K = TEN.count; if (!K) return;
    var now = performance.now(), P = K.plan && K.plan.ticks ? K.plan : null, n, next;
    if (P) {   /* SOUNDS' ticks: the step that has sounded by now, the next one when it will */
      K.ticks = P.ticks;
      if (now >= P.landMs - 4) n = K.ticks + 1; else n = Math.max(0, Math.min(K.ticks, Math.floor((now - P.startMs) / P.stepMs + 0.001) + 1));
      next = n <= K.ticks ? (n < K.ticks ? P.startMs + n * P.stepMs : P.landMs) : null;
    } else {   /* the game's own eighth notes (the map's beat is performance.now() over BEAT) */
      var e = tenBeat() / 2;
      n = Math.max(0, Math.min(K.ticks + 1, Math.floor((now - K.t0) / e + 0.001) + 1));
      next = n <= K.ticks ? K.t0 + n * e : null;
    }
    if (n > K.n) {
      K.n = n; K.shown = n > K.ticks ? K.to : tenValue(K, n);
      tenPost({ kind: n > K.ticks ? 'count_land' : 'count_tick', n: Math.min(n, K.ticks), of: K.ticks, value: K.shown, why: K.why, down: K.down, by: P ? 'sounds' : 'beat' });
      try { tbPaint(); } catch (e2) {}
      tenGlide();
    }
    if (next != null) { TEN.countT = setTimeout(tenStep, Math.max(0, next - performance.now())); return; }
    TEN.countT = setTimeout(function () { TEN.last = K.to; TEN.count = null; tenPost({ kind: 'count_done', value: K.to, why: K.why, by: P ? 'sounds' : 'beat' }); try { tbPaint(); } catch (e3) {} }, tenBeat() / 2);
  }
  /* __THE_GLASS_S_RATE__ (SMOOTH TWO 12/15, VAMILY rule 662(f), ask row 1227: 'the numbers going up on my battery count... feel like 60
     fps'). MEASURED (his late save, a pay on the map, every frame read): the figure took one step an eighth note (up to twelve steps, four
     a second), held between: a slideshow of a number. The ticks stay on the beat (SOUNDS' counter, its clicks and the crate's drop); the
     FIGURE now runs through every frame between them, straight from the first tick's time to the landing, so it passes each tick's own
     number exactly as that tick sounds. window.__GLASS_JUMPS = the old steps. */
  var TENGLIDE = { raf: 0, frames: 0 };
  function tenGlideSpan(K) { var P = K.plan && K.plan.ticks ? K.plan : null; if (P) return [P.startMs - P.stepMs, P.landMs]; if (K.plan === 'none') { var e = tenBeat() / 2; return [K.t0 - e, K.t0 + K.ticks * e]; } return null; }
  function tenGlideAt(K) { if (!K || window.__GLASS_JUMPS) return null; var sp = tenGlideSpan(K); if (!sp) return K.from; var a = sp[0], b = sp[1], u = b > a ? Math.max(0, Math.min(1, (performance.now() - a) / (b - a))) : 1; return Math.round(K.from + (K.to - K.from) * u); }
  function tenGlideFrame() {
    TENGLIDE.raf = 0; var K = TEN.count; if (!K || window.__GLASS_JUMPS) return;
    var sp = tenGlideSpan(K); if (!sp) { TENGLIDE.raf = requestAnimationFrame(tenGlideFrame); return; }
    var a = sp[0], b = sp[1], u = b > a ? Math.max(0, Math.min(1, (performance.now() - a) / (b - a))) : 1, v = Math.round(K.from + (K.to - K.from) * u);
    try { var el = document.querySelector('#bmtb [data-f=batteries] > b'); if (el && el.textContent !== String(v)) { el.textContent = String(v); TENGLIDE.frames++; } } catch (_e) {}
    if (u < 1) TENGLIDE.raf = requestAnimationFrame(tenGlideFrame);
  }
  function tenGlide() { if (!TENGLIDE.raf && !window.__GLASS_JUMPS) TENGLIDE.raf = requestAnimationFrame(tenGlideFrame); }
  window.__TEN_GLIDE = TENGLIDE;
  function tenCount(to) {
    var C = TEN.count, from = C ? C.shown : TEN.last;
    if (from == null || to == null || from === to) return;
    clearTimeout(TEN.countT);
    var ticks = Math.min(12, Math.abs(to - from)), eighth = tenBeat() / 2;
    C = TEN.count = { from: from, to: to, shown: from, n: 0, ticks: ticks, down: to < from, why: (C && C.why) || TEN.why || (to > from ? 'in' : 'out'), plan: null,
      t0: performance.now() + (eighth - (performance.now() % eighth)) };
    TEN.why = null;
    tenPost({ kind: 'count_up', from: from, to: to, ticks: ticks, why: C.why, down: C.down });
    try { if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'BOHEMIA_COUNT_UP', from: from, to: to }, '*'); } catch (e) {}
    /* a short wait for SOUNDS' plan; without one, the eighth notes */
    TEN.countT = setTimeout(function () { var K = TEN.count; if (K && !K.plan) { K.plan = 'none'; K.t0 = performance.now() + (eighth - (performance.now() % eighth)); tenStep(); } }, COUNT_WAIT);
    try { tbPaint(); } catch (e) {}
    tenGlide();   /* SMOOTH TWO __THE_GLASS_S_RATE__: the figure runs through every frame */
  }
  function tenWatch() {
    var r = tenReal(); if (r == null) return;
    /* nothing counts until the game has begun and settled (the start's own grant is not a moment), nor while a place is
       open over the bar: what was bought there counts when the bar is back on the glass */
    if (playS() < 3) { TEN.last = r; TEN.armed = false; return; }
    try { if (LOOP.frame && LOOP.frame.style.display === 'block') return; } catch (e) {}
    TEN.armed = true;
    if (TEN.last == null) { TEN.last = r; return; }
    if (TEN.count ? r !== TEN.count.to : r !== TEN.last) tenCount(r);
    var root = document.getElementById('bmtb'); if (root) { var b = root.querySelector('.s.bats'); if (b) b.classList.toggle('down', !!(TEN.count && TEN.count.down)); }
  }

  /* ---- THE VOICE: one face, one line, at the foot of the map; the march walks past it ---- */
  var VOICE = { q: [], on: null, el: null, said: {}, lines: null, t0: 0, shown: [], nights: 0, won: {}, hires: null, wasTown: false };
  var VOICE_KEY = 'bohemia.voice.once.v1';
  try { VOICE.said = JSON.parse(localStorage.getItem(VOICE_KEY) || '{}') || {}; } catch (e) { VOICE.said = {}; }
  var VOICE_CSS = ''
    + 'html body #bmvoice{position:fixed;z-index:41;left:8px;right:8px;max-width:440px;margin:0 auto;display:none;align-items:center;gap:8px;box-sizing:border-box;'
    +   'padding:7px 10px 10px 8px;pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;' + kit('board_plain', 1) + KIT_SHADOW + '}'
    + 'html body #bmvoice.on{display:flex}'
    + 'html body #bmvoice .face{flex:0 0 auto;width:62px;height:62px;box-sizing:border-box;padding:5px 4px 6px 6px;display:flex;align-items:center;justify-content:center;' + kit('well', 1) + '}'
    + 'html body #bmvoice .face canvas{display:block;width:50px;height:50px;image-rendering:pixelated}'
    + 'html body #bmvoice .say{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:4px}'
    + 'html body #bmvoice .hd{display:flex;align-items:center;gap:6px;max-width:100%}'
    + 'html body #bmvoice .who{font-size:11px;letter-spacing:1px;line-height:1;padding:4px 7px 5px;white-space:nowrap;' + kit('receipt', 0.75) + KIT_INK + '}'
    + 'html body #bmvoice .tag{font-size:11px;letter-spacing:1px;line-height:1;padding:4px 7px 5px;white-space:nowrap;color:#120c06;' + kit('tin_amber', 0.5) + '}'
    + 'html body #bmvoice .tag.red{' + kit('tin', 0.5) + 'color:#6e140c!important}'
    + 'html body #bmvoice .line{align-self:stretch;font-family:"BohemiaROM",ui-monospace,monospace;font-size:12px;line-height:1.35;padding:6px 8px 7px;min-height:18px;' + kit('receipt', 1) + KIT_INK + '}'
    + 'html body #bmvoice .line i{font-style:normal;visibility:hidden} html body #bmvoice .line i.on{visibility:visible}'
    + 'html body #bmvoice .more{font-size:9px;letter-spacing:1px;color:#f2e4c6;text-shadow:0 1px 0 #000;margin-left:auto}'
    /* RUN's walking man (#billtalk, the bill's own face) wears the same plate: one voice on the map, not two */
    + 'html body #billtalk{' + kit('board_plain', 1) + KIT_SHADOW + 'color:#1f1710!important;font-family:"BohemiaROM",ui-monospace,monospace!important;left:8px!important;right:8px!important;max-width:440px;margin:0 auto}'
    + 'html body #billtalk canvas{box-sizing:border-box;width:62px!important;height:62px!important;padding:5px 4px 6px 6px;' + kit('well', 1) + '}'
    + 'html body #billtalk>div{flex:1 1 auto;padding:6px 8px 7px;' + kit('receipt', 1) + KIT_INK + '}'
    + 'html body #billtalk>div b{color:#6e140c!important;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:normal;letter-spacing:1px}';
  function voiceLines() {
    if (VOICE.lines || VOICE.asked) return; VOICE.asked = true;
    try { fetch('../records/target/words/the_second_speaks.json').then(function (r) { return r.json(); }).then(function (j) { if (j && j.lines) VOICE.lines = j; }).catch(function () {}); } catch (e) {}
  }
  function voiceFaces(cb) {
    if (window.BohemiaCrewFaces) return cb && cb();
    if (!VOICE.facesAsked) { VOICE.facesAsked = true;
      if (![].slice.call(document.scripts).some(function (s) { return /bohemia_crew_faces\.js/.test(s.src || ''); })) {
        try { var sc = document.createElement('script'); sc.src = '../engine/bohemia_crew_faces.js'; document.head.appendChild(sc); } catch (e) {} } }
  }
  function L(id) { var j = VOICE.lines; return j && j.lines && j.lines[id] ? j.lines[id] : null; }
  function fill(t, o) { return window.BohemiaMoneyWords.fill(t, o); }   /* ECONOMY SEVEN 12/4: the one line filler (it was pasted in three files, THE PATCH LAYERS R5) */
  /* his second: the first man of the company after him who is still with him (ours.json's names and looks, the fight's
     and the crew screen's own) */
  function tenSecond(not) {
    var D = window.CREW_DEFS, men = (D && D.men) || [], looks = (D && D.looks) || [];
    var n = 3; try { n = (LOOP.start && LOOP.start.company && LOOP.start.company.length) || 3; } catch (e) {}
    var gone = {}; try { (window.crewWalked() || []).forEach(function (w) { gone[String(w.name).toUpperCase()] = 1; }); } catch (e) {}
    /* RUN 10/25 (EYES round 2 new 14, [eyes: the dead speak]): the dead and the taken never speak, and 'not' may be a list (every
       man the fight killed); with none of his men left, YOU say it */
    try { (window.crewDead ? window.crewDead() : []).concat(window.crewTaken ? window.crewTaken() : []).forEach(function (n) { gone[String(n).toUpperCase()] = 1; }); } catch (e) {}
    (Array.isArray(not) ? not : (not ? [not] : [])).forEach(function (n) { gone[String(n).toUpperCase()] = 1; });
    for (var i = 1; i < Math.max(2, n); i++) { var m = men[i]; if (m && looks[i] && !gone[String(m.name).toUpperCase()]) return { name: String(m.name), look: looks[i] }; }
    return (not && looks[0]) ? { name: 'YOU', look: looks[0] } : null;   /* RUN 10/25: a death is never left unsaid */
  }
  function lookOfMan(name) {
    var D = window.CREW_DEFS, men = (D && D.men) || [], looks = (D && D.looks) || [];
    for (var i = 0; i < men.length; i++) if (String(men[i].name).toUpperCase() === String(name).toUpperCase()) return looks[i] || null;
    return null;
  }
  /* the client who posted a job: the board's own person (RUN TWO's shelf), else the town's people */
  function clientOf(job) {
    try { var S = window.BohemiaBoardShelf && BohemiaBoardShelf.shelf(); if (S) for (var i = 0; i < S.offers.length; i++) if (S.offers[i].id === job.id && S.offers[i].client && S.offers[i].client.look) return { name: S.offers[i].client.name, look: S.offers[i].client.look }; } catch (e) {}
    var f = 'faction_' + String(job.from || '').toLowerCase().replace(/[^a-z]/g, '');
    try { if (window.BohemiaCrewFaces && BohemiaCrewFaces.has(f)) return { name: String(job.from).toUpperCase(), look: f }; } catch (e) {}
    return null;
  }
  function playS() { var t0 = window.HUNT_T0 || VOICE.t0; return t0 ? (performance.now() - t0) / 1000 : -1; }
  /* say: o = { id, line, who {name, look}, tag, red, prio (lower first), ttl (s), once, hold (beats), kind } */
  function say(o) {
    if (!o || !o.line || !o.who || !o.who.look || !String(o.who.name || '').trim()) return false;   /* FIXES 11/10 (ask row 552): no line under a blank name tag; a mouth with a face and a name, or nothing */
    if (o.once && VOICE.said[o.id]) return false;
    if (VOICE.q.some(function (x) { return x.id === o.id; }) || (VOICE.on && VOICE.on.id === o.id)) return false;
    o.asked = performance.now(); VOICE.q.push(o); voicePump(); return true;
  }
  function voiceBlocked() {
    if (playS() < 60) return 'the first sixty seconds';
    var bt = document.getElementById('billtalk'); if (bt && bt.style.display !== 'none' && bt.offsetWidth > 0) return 'the walking man';
    try { if (LOOP.frame && LOOP.frame.style.display === 'block') return 'a place is open'; } catch (e) {}
    try { if (window.parent !== window && window.parent.eval('typeof CITYFIGHT!=="undefined"&&!!CITYFIGHT')) return 'a fight'; } catch (e) {}
    if (!window.BohemiaCrewFaces) return 'no faces yet';
    if (voiceCardUp()) return 'a card asks';   /* __ONE_VOICE_AT_A_TIME__ */
    if (voiceHintUp()) return 'the hint plate';
    return '';
  }
  /* ==== __ONE_VOICE_AT_A_TIME__ (FIXES 3 11/21, ask row 670, FOUND BY EYES 11/21, e05: on the alpha's map about 8 s after LEAVE, Tia
     Carmen's card asked, DESI's hint plate stood over its NOT MY PROBLEM. and this voice said 'Oye. Posts on the phone are work.' at the
     foot: three at once). A card that asks (the road's, a boss asker's, a side quest's: BohemiaRoadEvents.card) or DESI's hint plate
     on the glass holds this voice: it waits, and a line a card cuts off comes back whole after it (the second votes: nothing pops up
     over anything; rule 32a: one face speaks at a time) ==== */
  function voiceCardUp() { try { return !!(window.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up()); } catch (e) { return false; } }
  function voiceHintUp() { try { var t = window.top.document.getElementById('cbxsay'); return !!(t && t !== VOICE.el && t.style.display !== 'none' && t.offsetWidth > 0); } catch (e) { return false; } }
  function voiceSyl(w) { var m = String(w).toLowerCase().match(/[aeiouy]+/g); return Math.max(1, m ? m.length : 1); }
  function voiceShow(o) {
    var F = window.BohemiaCrewFaces; if (!F || !F.has(o.who.look)) return false;   /* no face, no line (rule 19c) */
    if (!document.getElementById('bm-voice')) style('bm-voice', VOICE_CSS);
    var el = VOICE.el;
    if (!el) {
      el = VOICE.el = document.createElement('div'); el.id = 'bmvoice'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
      el.addEventListener('click', function (e) { try { e.stopPropagation(); } catch (_e) {} voiceHide('tap'); });
      ['pointerdown', 'touchstart', 'mousedown'].forEach(function (k) { el.addEventListener(k, function (e) { try { e.stopPropagation(); } catch (_e) {} }, { passive: true }); });
      document.body.appendChild(el);
    }
    var c = document.createElement('canvas'); c.width = c.height = F.SIZE || 128;
    var words = String(o.line).split(/\s+/), at = 0, half = tenBeat() / 2, html = '';
    var times = words.map(function (w) { var t = at; at += voiceSyl(w) * half; return t; });
    words.forEach(function (w, i) { html += (i ? ' ' : '') + '<i>' + esc(w) + '</i>'; });
    el.innerHTML = '<div class="face"></div><div class="say"><div class="hd"><span class="who"></span>' + (o.tag ? '<span class="tag' + (o.red ? ' red' : '') + '"></span>' : '') + '</div><div class="line">' + html + '</div></div>';
    el.querySelector('.face').appendChild(c);
    el.querySelector('.who').textContent = String(o.who.name).toUpperCase();
    if (o.tag) el.querySelector('.tag').textContent = o.tag;
    voicePlace(el); el.classList.add('on');
    try { F.draw(c.getContext('2d'), o.who.look, F.SIZE || 128); } catch (e) {}   /* the face at rest from the first frame, then the mouth */
    try { F.talk(c, o.who.look, o.line); } catch (e) {}
    /* the receipt prints the words as the mouth says them */
    var is = el.querySelectorAll('.line i'); VOICE.wordT = times.map(function (t, i) { return setTimeout(function () { if (is[i]) is[i].classList.add('on'); }, t); });
    var beats = Math.max(6, Math.min(20, Math.ceil(at / tenBeat()) + (o.hold || 3)));   /* the words said, then three beats to read them */
    VOICE.on = o; o.shownAt = performance.now(); o.until = o.shownAt + beats * tenBeat();
    if (o.once) { VOICE.said[o.id] = Date.now(); try { localStorage.setItem(VOICE_KEY, JSON.stringify(VOICE.said)); } catch (e) {} }
    VOICE.shown.push({ id: o.id, kind: o.kind || 'line', who: o.who.name, look: o.who.look, line: o.line, tag: o.tag || null, s: Math.round(playS() * 10) / 10, beats: beats });
    window.__VOICE = { on: o.id, shown: VOICE.shown.slice(-40), q: VOICE.q.map(function (x) { return x.id; }) };
    tenPost({ kind: 'voice', id: o.id, who: o.who.name });
    return true;
  }
  function voiceHide(why) {
    var o = VOICE.on; if (!o) return;
    (VOICE.wordT || []).forEach(clearTimeout); VOICE.wordT = null;
    if (VOICE.el) VOICE.el.classList.remove('on');
    o.gone = why; VOICE.on = null; VOICE.gap = performance.now() + tenBeat();   /* a beat of nothing between two faces */
    if (window.__VOICE) { window.__VOICE.on = null; window.__VOICE.last = { id: o.id, why: why }; }
  }
  /* above the speed pad, inside the glass, and clear of the phone (on its side the phone is on the left) */
  function voicePlace(el) {
    var H = window.innerHeight, b = 118;
    try { var p = document.getElementById('speedpad'), r = p && p.getBoundingClientRect(); if (r && r.height > 0 && r.top < H) b = Math.round(H - r.top + 8); } catch (e) {}
    el.style.bottom = b + 'px'; el.style.left = ''; el.style.top = ''; el.style.right = ''; el.style.margin = '';
    /* __ONE_PHONE__ (UI TWO 10/26, rule 213): the one phone holds his bottom corner; the line stands beside it (its bottoms level) when
       there is room for a face and a few words, else over it, never under it */
    try { var pr = window.BOH_PHONE_RECT && BOH_PHONE_RECT(); if (pr && pr.on) { var Wd = window.innerWidth, room = pr.side === 'left' ? Wd - pr.right - 16 : pr.left - 16;
      if (room >= 220) { el.style.margin = '0'; if (pr.side === 'left') { el.style.left = Math.round(pr.right + 8) + 'px'; el.style.right = '8px'; } else { el.style.left = '8px'; el.style.right = Math.round(Wd - pr.left + 8) + 'px'; } el.style.bottom = Math.max(8, Math.round(H - pr.bottom)) + 'px'; }
      else el.style.bottom = Math.max(b, Math.round(H - pr.top + 8)) + 'px';
      return; } } catch (e) {}
    try { var ph = document.getElementById('cityfeed'), q = ph && ph.getBoundingClientRect(), v = el.getBoundingClientRect();
      if (q && q.width > 0 && ph.classList.contains('on') && q.bottom > H - b - 80 && q.right < window.innerWidth / 2) el.style.left = Math.round(q.right + 8) + 'px'; } catch (e) {}
  }
  function voicePump() {
    var now = performance.now();
    if (VOICE.on && voiceCardUp()) { var cut = VOICE.on; voiceHide('a card');   /* __ONE_VOICE_AT_A_TIME__: the card speaks; this line comes back after it */
      if (cut.once) { delete VOICE.said[cut.id]; try { localStorage.setItem(VOICE_KEY, JSON.stringify(VOICE.said)); } catch (e) {} }
      cut.asked = now; VOICE.q.unshift(cut); window.__VOICE_CUT_BY_CARD = (window.__VOICE_CUT_BY_CARD | 0) + 1; return; }
    if (VOICE.on) { if (now >= VOICE.on.until) voiceHide('time'); else return; }
    VOICE.q = VOICE.q.filter(function (x) { return now - x.asked < (x.ttl || 45) * 1000; });
    if (!VOICE.q.length || (VOICE.gap && now < VOICE.gap)) return;
    var why = voiceBlocked(); VOICE.blocked = why; if (why) return;
    VOICE.q.sort(function (a, b) { return (a.prio || 5) - (b.prio || 5) || a.asked - b.asked; });
    while (VOICE.q.length) { var o = VOICE.q.shift(); if (voiceShow(o)) break; }
  }

  /* ---- WHAT HAPPENED: the fight home, the pay, the hurt, the night ---- */
  function tenDay() { try { return window.loopDay ? loopDay() : (T.day | 0); } catch (e) { return 0; } }
  function tenFightHome(d) {
    var o = d.outcome || {}, won = !!(o.victory || o.result === 'win'), job = null;
    try { var id = LOOP.fighting; (LOOP.held || []).forEach(function (h) { if (h.id === id) job = h; }); } catch (e) {}
    var paid = !!(job && won && !((o.alive | 0) > 0));
    /* WORLD [eyes: paid before it lands] (rule 150): a job of a kind (an escort, a hunt, a hold) is not paid by a won fight on its
       road; it pays when its own end lands, and says so then with the number that lands ('bohemia-job-paid', below) */
    try { if (paid && window.BohemiaJobKinds && BohemiaJobKinds.owns(job)) paid = false; } catch (e) {}
    var day = tenDay(); if (won && !((o.alive | 0) > 0)) VOICE.won[day] = (VOICE.won[day] | 0) + 1;
    TEN.why = paid ? 'pay' : (won ? 'win' : 'loss');
    var snap = null; try { snap = window.parent.__BM_FIGHT_OVER; if (!snap || Date.now() - snap.at > 60000) snap = null; } catch (e) {}
    TEN.lastFight = { won: won, paid: paid, job: job ? job.id : null, pay: job ? job.pay : 0, snap: snap, s: Math.round(playS() * 10) / 10 };
    var sec = tenSecond();
    if (paid) {
      var cl = clientOf(job), l = L('client_pay');
      if (cl && l) say({ id: 'pay:' + job.id, kind: 'pay', who: cl, line: fill(l.line, { pay: job.pay }), tag: '+' + job.pay, prio: 1, ttl: l.ttl || 45 });
      var f1 = L('first_pay'); if (f1 && sec) say({ id: 'first_pay', kind: 'teach', once: true, who: sec, line: f1.line, prio: 1, ttl: f1.ttl || 90 });
    }
    /* RUN 10/26 ([eyes: the held talk], rule 143(d), Paolo 10/24: 'people died I guess but they were still speaking'): after a
       wipe every man the fight left down is held by them (__THE_WIPE_WAKES_IN_TOWN__ takes him, and its message can land after this
       one), so he says nothing: not his own days, not who died; only a man with YOU speaks, else YOU */
    var wipe = !!(o.wipe || (snap && snap.wipe));
    if (snap) snap.crew.forEach(function (c) {
      if (c.main) return;
      var lk = lookOfMan(c.name);
      var other = tenSecond(snap.crew.filter(function (x) { return x && (x.dead || (wipe && !x.main && (x.down || x.taken))); }).map(function (x) { return x.name; }).concat([c.name]));   /* the one who says it about him is never him, nor any man the fight killed (RUN 10/25), nor one the wipe left down (RUN 10/26) */
      /* RUN 10/26 ([eyes: the held talk] round four, EYES q52: 'DESI · DEAD · ANH NAKAMURA didn't get up, carnal.' reads as DESI is dead):
         the tag sits beside the SPEAKER's name, so it names the dead man, never a bare word a stranger reads as the speaker's own state */
      if (c.dead) { var ld = L('dead'); if (ld && other) say({ id: 'dead:' + c.name + ':' + day, kind: 'dead', who: other, line: fill(ld.line, { name: c.name }), tag: String(c.name).toUpperCase() + ' DEAD', red: true, prio: 1, ttl: 45 }); return; }
      if (wipe) return;   /* RUN 10/26: held, he is not with YOU to say his days */
      if (c.down && c.days > 0 && lk) {
        var lh = L('hurt'); if (lh) say({ id: 'hurt:' + c.name + ':' + day, kind: 'hurt', who: { name: c.name, look: lk }, line: fill(lh.line, { days: c.days, name: c.name }), tag: 'OUT ' + c.days + ' DAYS', red: true, prio: 2, ttl: 45 });
        var fh = L('first_hurt'); if (fh && other) say({ id: 'first_hurt', kind: 'teach', once: true, who: other, line: fill(fh.line, { name: c.name }), prio: 2, ttl: 90 });
      }
    });
    if (snap && snap.drops && snap.drops.length) setTimeout(function () { tenDrops(snap.drops); }, tenBeat());
  }
  /* what a fight dropped flies into the crew tag (COMBAT names the drop in its word home: drops [{id, kind, name}]) */
  function tenDrops(list) {
    var tag = document.querySelector('#bmtb .t.crew'); if (!tag) return;
    var r = tag.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
    list.forEach(function (it, i) {
      var c = null; try { c = itemIcon(it, 36); } catch (e) {} if (!c) return;
      c.style.position = 'fixed'; c.style.zIndex = 42; c.style.left = Math.round(W / 2 - 18 + (i - (list.length - 1) / 2) * 40) + 'px'; c.style.top = Math.round(H * 0.45) + 'px';
      c.style.transition = 'transform ' + (2 * tenBeat()) + 'ms steps(8,end),opacity ' + tenBeat() + 'ms steps(2,end) ' + (2 * tenBeat()) + 'ms';
      document.body.appendChild(c);
      setTimeout(function () { var b = c.getBoundingClientRect(); c.style.transform = 'translate(' + Math.round(r.left + r.width / 2 - b.left - 18) + 'px,' + Math.round(r.top + r.height / 2 - b.top - 18) + 'px) scale(.5)'; c.style.opacity = '0'; }, 30 + i * tenBeat() / 2);
      setTimeout(function () { try { c.remove(); } catch (e) {} }, 4 * tenBeat() + i * tenBeat());
    });
    tenPost({ kind: 'drops', n: list.length });
  }
  /* nightfall: the day's tally, said by his second (fights won, batteries in and out, days left); one tap */
  var TEN_TALLY = false;   /* __NO_DAILY_RECAP__ */
  function tenNight() {
    var B = window.__BILL || {}, last = B.last || {}, day = last.day || (tenDay() - 1) || 1, inn = 0, out = 0;
    try { purseGet().entries.forEach(function (e) { if (e.currency !== 'electricity' || e.day !== day) return; if (/^start:/.test(String(e.ref || '')) || /^the crew starts/i.test(String(e.reason || ''))) return;   /* the start's own grant is not the day's */ if (e.amount > 0) inn += e.amount; else out -= e.amount; }); } catch (e) {}
    TEN.lastNight = { day: day, won: VOICE.won[day] | 0, in: inn, out: out, days: B.daysLeft, walked: last.walked || null };
    var sec = tenSecond(), l = L('tally');
    var won = VOICE.won[day] | 0;
    /* __NO_DAILY_RECAP__ (RUN 10/25, rule 164 item 6, Paolo on his PC: 'a whole daily recap I never asked for'): the tally stays
       counted in TEN.lastNight for whoever reads it; his second no longer says it at the foot of the map every night */
    if (TEN_TALLY && sec && l) say({ id: 'tally:' + day, kind: 'tally', who: sec, line: fill(l.line, { day: day, won: won, fights: won === 1 ? '1 fight' : won + ' fights', in: inn, out: out, days: B.daysLeft }), tag: 'DAY ' + day, red: !!B.red, prio: 2, ttl: 60, hold: 12 });
    var f = L('first_night'); if (f && sec) say({ id: 'first_night', kind: 'teach', once: true, who: sec, line: f.line, prio: 2, ttl: 90 });
  }
  /* the seven of the eight that are the map's (the first fight's three are COMBAT's): states read on the beat */
  function tenTeach() {
    if (!VOICE.lines) return;
    var sec = tenSecond(); if (!sec) return;
    var t = function (id, why) { var l = L(id); if (!l || VOICE.said[id]) return; if (why === 'done') { VOICE.said[id] = Date.now(); try { localStorage.setItem(VOICE_KEY, JSON.stringify(VOICE.said)); } catch (e) {} return; }
      if (why) say({ id: id, kind: 'teach', once: true, who: sec, line: fill(l.line, { per: (window.__BILL && __BILL.perMan) || 2 }), prio: 4, ttl: l.ttl || 30 }); };
    var held = 0, done = 0; try { held = LOOP.held.length; done = LOOP.done | 0; } catch (e) {}
    /* a job on the phone: said only while he has not taken one (a man who already works knows) */
    var post = document.querySelector('#bmboard .fp.job');
    if (held || done || window.BOH_PHONE_ROUTE) t('phone_job', 'done'); else if (post && post.offsetWidth > 0) t('phone_job', 'now');
    /* a crew in sight: while he has never looked at one */
    /* RUN 10/26 ([eyes: the normie hour, run] F8, EYES q14: 'Crew on the road. One touch sizes them up, a second goes.' with no crew
       in sight): 'in sight' is a party DRAWN on the glass this frame, its body in the open area (never under the phone, never off the
       glass), within eight blocks; the hunters the same */
    var near = false; try { var OA = window.mapOpenArea ? mapOpenArea() : null, inOA = function (b) { if (!b) return false; var cx = b.x + b.w / 2, cy = b.y + b.h / 2;
        return cx >= (OA ? OA.x0 : 0) && cx <= (OA ? OA.x1 : CVW) && cy >= (OA ? OA.y0 : 0) && cy <= (OA ? OA.y1 : CVH); };
      if (window.HUNT && HUNT.box && inOA(HUNT.box)) near = true;
      var pa = (MAP_DREW && MAP_DREW.partyAt) || {};
      (window.MAP_PARTY_HIT || []).forEach(function (h) { var g2 = pa[h.id]; if (g2 && Math.max(Math.abs(g2[0] - city.x), Math.abs(g2[1] - city.y)) <= 8 && inOA(h.box)) near = true; }); } catch (e) {}
    if ((window.__PARTY_LOOKS | 0) > 0) t('party_sight', 'done'); else if (near) t('party_sight', 'now');
    /* the first town: on the way to one, before he has ever been inside */
    try { if (LOOP.frame && LOOP.frame.style.display === 'block') VOICE.wasTown = true; } catch (e) {}
    var going = false; try { going = !!window.BOH_PHONE_ROUTE || !!(window.loopTownAt && loopTownAt(city.x, city.y, 3)); } catch (e) {}
    if (VOICE.wasTown) t('first_town', 'done'); else if (going) t('first_town', 'now');
    /* the first hire: the crew screen's hires grew */
    var hires = 0; try { hires = (JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]') || []).length; } catch (e) {}
    if (VOICE.hires == null) VOICE.hires = hires; else if (hires > VOICE.hires) { VOICE.hires = hires; t('first_hire', 'now'); }
  }
  function tenTick() {
    try { var n = window.__BILL_NIGHTS | 0; if (n > VOICE.nights) { VOICE.nights = n; TEN.why = 'night'; tenNight(); } } catch (e) {}
    try { tenWatch(); } catch (e) {}
    try { tenTeach(); } catch (e) {}
    try { voicePump(); } catch (e) {}
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---- THE PARTY PLATE (change 3): a tag on the flag, drawn into the map's own canvas ---- */
  /* THE TAPE (UI FIFTEEN 12/8, rule 597(f)): the tag is the OSD's inverted bar, the same as a key: the tape's light plate from THE
     STANDARD's own colours (--u-tape-key-hi, --u-tape-key-lo: a take swaps them), its scan lines, the colour bleeding off its sides,
     the pressed foot; red when he is hunted. Drawn once per size and kept (the map draws on demand) */
  var PLATE = { cache: {} };
  var PLATE_WORD = ['', 'EASY', 'EVEN', 'BAD ODDS'], PLATE_INK = ['#111114', '#111114', '#7a4a08', '#7a140c'];
  function plateSlab(w, h, red, dpr) {
    var cs = null; try { cs = getComputedStyle(document.documentElement); } catch (e) {}
    var hi = (cs && cs.getPropertyValue('--u-tape-key-hi').trim()) || '#f1f0ea', lo = (cs && cs.getPropertyValue('--u-tape-key-lo').trim()) || '#d5d3ca';
    var key = w + 'x' + h + (red ? 'r' : '') + dpr + hi + lo, c = PLATE.cache[key]; if (c) return c;
    c = document.createElement('canvas'); c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    var x = c.getContext('2d'); x.scale(dpr, dpr);
    var lg = x.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, hi); lg.addColorStop(1, lo); x.fillStyle = lg; x.fillRect(2, 0, w - 4, h);
    x.fillStyle = 'rgba(12,14,24,.08)'; for (var y = 2; y < h; y += 3) x.fillRect(2, y, w - 4, 1);   /* a scan line every third point */
    x.fillStyle = 'rgba(0,0,0,.24)'; x.fillRect(2, h - 2, w - 4, 2);   /* the pressed foot */
    x.fillStyle = 'rgba(255,52,64,.30)'; x.fillRect(w - 2, 0, 2, h);   /* the colour a pixel late, off its right side */
    x.fillStyle = 'rgba(48,206,255,.24)'; x.fillRect(1, 0, 1, h);
    if (red) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(150,40,22,.55)'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; }
    return (PLATE.cache[key] = c);
  }
  function plateShade(slab) {
    if (slab.__shade) return slab.__shade;
    var c = document.createElement('canvas'); c.width = slab.width; c.height = slab.height; var x = c.getContext('2d');
    x.drawImage(slab, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = 'rgba(10,6,3,.6)'; x.fillRect(0, 0, c.width, c.height);
    return (slab.__shade = c);
  }
  function plateMan(g, x, y, ink) { for (var yy = 0; yy < TB_MAN.length; yy++) for (var xx = 0; xx < TB_MAN[yy].length; xx++) if (TB_MAN[yy][xx] !== '.') { g.fillStyle = ink; g.fillRect(x + xx, y + yy, 1, 1); } }
  function plateSkull(g, x, y, ink) { var S = ['.####.', '######', '#.##.#', '######', '.####.', '.#..#.']; g.fillStyle = ink; for (var yy = 0; yy < S.length; yy++) for (var xx = 0; xx < 6; xx++) if (S[yy][xx] === '#') g.fillRect(x + xx, y + yy, 1, 1); }
  /* g: the map's canvas; P: RUN's plate (P.info = how many, skulls, where, hunted); true when drawn */
  function partyPlate(g, P) {
    var I = P && P.info; if (!I) return false;
    var dpr = 1; try { dpr = window.CV_DPR || window.devicePixelRatio || 1; } catch (e) {}
    var face = '"BohemiaCasing",ui-sans-serif,sans-serif', top = String(I.count), word = PLATE_WORD[Math.max(1, Math.min(3, I.skulls | 0))];
    var low = String(I.going || '') + (I.hunt && typeof I.blocks === 'number' ? ' · ' + I.blocks + (I.blocks === 1 ? ' BLOCK' : ' BLOCKS') : '');   /* WORDS [eyes: one blocks], rule 150 */
    g.save(); g.font = '12px ' + face; var wTop = g.measureText(top).width, wWord = g.measureText(word).width; g.font = '9px ' + face; var wLow = g.measureText(low).width;
    var row1 = 10 + 3 + wTop + 6 + (I.skulls | 0) * 8 + 4 + wWord, w = Math.ceil(Math.max(row1, wLow) + 16), h = 34;
    var slab = plateSlab(w, h, !!I.hunt, dpr);
    var cw = (window.CVW || g.canvas.width / dpr), lx = Math.round(Math.max(2, Math.min(cw - w - 2, P.sx - w / 2))), ly = Math.round(P.cy - h - 4);
    g.globalAlpha = 1; g.drawImage(plateShade(slab), lx + 2, ly + 1, w, h);   /* the hard shadow, down and right from the one sun */
    g.drawImage(slab, lx, ly, w, h);
    var ink = I.hunt ? '#3a0a04' : '#111114', x0 = lx + 8, y0 = ly + 5;
    plateMan(g, x0, y0 + 1, ink); g.font = '12px ' + face; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = ink; g.fillText(top, x0 + 13, y0 + 10);
    var kx = x0 + 13 + wTop + 6; for (var s = 0; s < (I.skulls | 0); s++) plateSkull(g, kx + s * 8, y0 + 3, PLATE_INK[Math.min(3, I.skulls | 0)]);
    g.fillStyle = PLATE_INK[Math.min(3, I.skulls | 0)]; g.fillText(word, kx + (I.skulls | 0) * 8 + 4, y0 + 10);
    g.font = '9px ' + face; g.fillStyle = ink; g.fillText(low, x0, y0 + 22);
    g.restore();
    try { MAP_DREW.partyPlateKit = (MAP_DREW.partyPlateKit | 0) + 1; window.__PLATE_KIT = { x: lx, y: ly, w: w, h: h, top: top, word: word, low: low, hunt: !!I.hunt }; } catch (e) {}
    return true;
  }

  if (TEN_PAGE === 'map') {
    window.addEventListener('message', function (ev) { var d = ev && ev.data; if (!d) return;
      if (d.type === 'BOHEMIA_START' && !VOICE.t0) VOICE.t0 = performance.now();
      if (d.type === 'BOHEMIA_CITY_COMBAT_END') { try { tenFightHome(d); } catch (e) {} } });
    /* WORLD [eyes: paid before it lands]: the client says paid once, when the money lands, with the number that lands */
    window.addEventListener('bohemia-job-paid', function (ev) { var d = ev && ev.detail; if (!d || !d.job || !(d.paid > 0)) return;
      try { var cl = clientOf(d.job), l = (d.paid < d.of && L('client_pay_part')) || L('client_pay');
        if (cl && l) say({ id: 'pay:' + d.job.id, kind: 'pay', who: cl, line: fill(l.line, { pay: d.paid }), tag: '+' + d.paid, prio: 1, ttl: l.ttl || 45 });
        var f1 = L('first_pay'), sec = tenSecond(); if (f1 && sec) say({ id: 'first_pay', kind: 'teach', once: true, who: sec, line: f1.line, prio: 1, ttl: f1.ttl || 90 });
        window.__JOB_PAY_SAID = { id: d.job.id, paid: d.paid, of: d.of, line: l ? fill(l.line, { pay: d.paid }) : null }; } catch (e) {} });
    voiceLines(); voiceFaces();
    setInterval(tenTick, 125);
  }
  /* UI [portrait menu] in the settlement: RUN TWO's CREW is already the same door (engine/bohemia_crew_door.js). His face on it
     was tried this round and taken off: an image beside the word moved the button's box while it loaded and the word's own
     read (THE UI BELONGS TO THE WORLD went 34/2); the button is RUN TWO's to dress with it, measured. */
  TEN.say = say; TEN.voice = VOICE; TEN.partyPlate = partyPlate; TEN.count_ = tenCount; TEN.crewDoor = crewDoor;

  /* ======================================================================================================
     __THE_STAT_ICONS__  (UI [the PC playtest: the UI's part] (3), 10/25/26; rule 164 item 4, Paolo 10/24 on his PC: 'we need
     awesome logos for everything... Battle Brothers has logos too, a heart, a shield'). A picture beside every stat wherever a
     man's numbers are read, Battle Brothers' way: HITPOINTS a heart, FATIGUE two lungs, RESOLVE a taped fist, INITIATIVE a
     bolt, MELEE SKILL a machete, RANGED SKILL a reticle, MELEE DEFENSE a steel shield, RANGED DEFENSE the drab shield shot
     through. Each is a solid lit by the kit's one sun (tools/bohemia_ui_stat_icons.py writes slices/stat_icons/, 72 pixels =
     24 points, one art pixel to one phone pixel). Laid on by CSS on the screens' own markup, nothing of theirs rewritten:
     the crew screen's rows and its level-up picks ([data-stat], [data-raise]), the hire's numbers (.hstats [data-stat]);
     in the fight the drawer's rows are matched by their words.
     ====================================================================================================== */
  var STAT_ICONS = ['hp', 'fatigue', 'resolve', 'initiative', 'melee_skill', 'ranged_skill', 'melee_defense', 'ranged_defense'];
  function statIcon(k) { return 'stat_icons/' + k + '.png'; }
  function statIconsCSS() {
    var b = 'content:"";display:inline-block;flex:0 0 auto;vertical-align:middle;background:center/contain no-repeat;image-rendering:pixelated;';
    return STAT_ICONS.map(function (k) {
      var u = 'background-image:url(' + statIcon(k) + ')';
      return '.stats [data-stat="' + k + '"]>span:first-child::before,.lugrid button[data-raise="' + k + '"]>span:first-child::before{' + b + 'width:24px;height:24px;margin:-3px 3px -3px 0;' + u + '}'
        + '.hstats span[data-stat="' + k + '"]::before{' + b + 'width:18px;height:18px;margin:-2px 3px 0 0;' + u + '}';
    }).join('') + '.stats [data-stat]>span:first-child{display:inline-flex;align-items:center} .stats [data-stat]{align-items:center;min-height:26px}'
      + '#drawer .r>span:first-child img.bm-stat{width:18px;height:18px;margin:0 4px -4px 0;image-rendering:pixelated}';
  }
  /* the fight's drawer says its rows in words (COMBAT's file): the words name the stat */
  var STAT_WORDS = [[/^health/i, ['hp']], [/^(?:fatigue|endurance)/i, ['fatigue']], [/^resolve/i, ['resolve']], [/^initiative/i, ['initiative']],
    [/^(?:melee skill|offense)/i, ['melee_skill', 'melee_defense']], [/^(?:ranged skill|marksmanship)/i, ['ranged_skill', 'ranged_defense']],   /* STATS ONE (rule 615): the BOHEMIAN words too */
    [/^damage/i, ['damage']]];   /* UI THREE [a damage icon] (rule 275(b)): the weapon card's Damage row wears damage's own picture (slices/stat_icons/damage.png) */
  function statIconsDrawer() {
    var d = document.getElementById('drawer'); if (!d || d.__bmStat) return; d.__bmStat = 1;
    var lay = function () { [].forEach.call(d.querySelectorAll('.r>span:first-child'), function (sp) { if (sp.querySelector('img.bm-stat')) return;
      var t = sp.textContent.trim(); for (var i = 0; i < STAT_WORDS.length; i++) if (STAT_WORDS[i][0].test(t)) { STAT_WORDS[i][1].slice().reverse().forEach(function (k) {
        var im = document.createElement('img'); im.className = 'bm-stat'; im.alt = ''; im.src = statIcon(k); sp.insertBefore(im, sp.firstChild); }); break; } }); };
    new MutationObserver(lay).observe(d, { childList: true }); lay();
  }
  try { style('bm-stat-icons', statIconsCSS()); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', statIconsDrawer); else statIconsDrawer();

  /* ======================================================================================================
     __THE_FIGHTS_BARS__  (UI [the PC playtest: the UI's part] (4), 10/25/26; rule 164 items 7 and 16, Paolo 10/24 on his PC:
     the UI is placeholder and must never look like AI slop; the fight's UI better than Battle Brothers', mobile first). MEASURED
     before: the man's plate carried three unlabelled 5-point strips of flat colour (green, grey, blue) with no number and no
     name, the browser's default progress bar, read only by its colour. Battle Brothers' bars each have a picture and the
     numbers printed in them (armour, hitpoints, fatigue). NOW each strip is a gauge: the stat's own icon in front (a heart,
     the steel shield for armour, the lungs for fatigue), a track sunk into the board (its upper lip in shade, its lower lip
     catching the kit's sun), the fill a lit tube drawn in pixels with grain, and 'now/most' printed in it in the casing face.
     The fight's own code still sets every width and colour (its side's red or green is read off it); nothing of COMBAT's moves.
     ====================================================================================================== */
  var BARS = { tube: {} };
  function barTube(rgb) {
    var key = rgb.join(','); if (BARS.tube[key]) return BARS.tube[key];
    if (!window.__BM_KEEP_OFF && KEPT['tube:' + key]) return (BARS.tube[key] = KEPT['tube:' + key]);   /* __A_PICTURE_IS_MADE_ONCE_A_SESSION__ (its own seed) */
    var W = 64, H = 16, c = canvas(W, H); var g = c.getContext('2d'), sd = 91;
    var rn = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    var prof = [1.45, 1.3, 1.16, 1.06, 1.0, 1.0, 0.97, 0.95, 0.92, 0.9, 0.86, 0.82, 0.76, 0.68, 0.58, 0.46];   /* lit along the top, round to its foot */
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var f = prof[y] * (0.94 + rn() * 0.12) * (x % 16 === 15 ? 0.82 : 1);   /* a seam every 16: a tube of cells, not a smear */
      g.fillStyle = 'rgb(' + Math.min(255, rgb[0] * f | 0) + ',' + Math.min(255, rgb[1] * f | 0) + ',' + Math.min(255, rgb[2] * f | 0) + ')'; g.fillRect(x, y, 1, 1);
    }
    return (BARS.tube[key] = KEPT['tube:' + key] = c.toDataURL('image/png'));
  }
  function barWell() {
    if (BARS.well) return BARS.well;
    if (!window.__BM_KEEP_OFF && KEPT.well) return (BARS.well = KEPT.well);   /* __A_PICTURE_IS_MADE_ONCE_A_SESSION__ (its own seed) */
    var W = 64, H = 16, c = canvas(W, H); var g = c.getContext('2d'), sd = 17;
    var rn = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var v = y === 0 ? 6 : y === 1 ? 10 : y === H - 1 ? 92 : y === H - 2 ? 44 : 22 + rn() * 7;   /* sunk: the top lip in shade, the foot lit */
      g.fillStyle = 'rgb(' + (v * 1.08 | 0) + ',' + (v * 0.95 | 0) + ',' + (v * 0.78 | 0) + ')'; g.fillRect(x, y, 1, 1);
    }
    return (BARS.well = KEPT.well = c.toDataURL('image/png'));
  }
  var FIGHT_BARS_CSS = ''
    + 'html body #stats{gap:4px}'
    + 'html body #stats .bar{position:relative;height:16px;margin-left:22px;overflow:visible;border-radius:0;background:#16110c var(--bm-bar-well) 0 0/64px 100% repeat-x;box-shadow:0 0 0 1px #0c0805}'
    + 'html body #stats .bar::before{content:"";position:absolute;left:-22px;top:-1px;width:18px;height:18px;background:center/contain no-repeat;image-rendering:pixelated}'
    + 'html body #stats .bar.bm-hp::before{background-image:url(stat_icons/hp.png)} html body #stats .bar.bm-arm::before{background-image:url(stat_icons/melee_defense.png)} html body #stats .bar.bm-fat::before{background-image:url(stat_icons/fatigue.png)}'
    + 'html body #stats .bar i{position:relative;height:12px;margin:2px 0;box-shadow:none;image-rendering:pixelated;background-size:64px 100%!important;background-repeat:repeat-x!important}'
    + 'html body #stats .bar i[data-bm-tube]{background-image:var(--bm-tube)!important}'
    + 'html body #stats .bar b.bm-num{position:absolute;right:5px;top:0;bottom:0;display:flex;align-items:center;padding-top:2px;line-height:1;font:400 10px "BohemiaCasing",ui-monospace,monospace;letter-spacing:.6px;color:#f4ead2;text-shadow:1px 1px 0 #0c0805,-1px 0 0 #0c0805,0 -1px 0 #0c0805;pointer-events:none}'
    + 'html body #stats .bar b.bm-num em{font-style:normal;opacity:.7}';
  function fightBars() {
    var st = document.getElementById('stats'), hp = document.getElementById('bhp'), am = document.getElementById('barm'), ft = document.getElementById('bfat');
    if (!st || !hp || !am || !ft || st.__bmBars) return !!(st && st.__bmBars);
    st.__bmBars = 1;
    document.documentElement.style.setProperty('--bm-bar-well', 'url(' + barWell() + ')');
    style('bm-fight-bars', FIGHT_BARS_CSS);
    var rows = [[hp, 'bm-hp', 'HEALTH'], [am, 'bm-arm', 'ARMOUR'], [ft, 'bm-fat', 'ENDURANCE']];   /* STATS ONE (rule 615): the BOHEMIAN names */
    rows.forEach(function (r) { var bar = r[0].parentNode; bar.classList.add(r[1]); bar.setAttribute('aria-label', r[2]);
      var n = document.createElement('b'); n.className = 'bm-num'; bar.appendChild(n); r.push(n); });
    var shown = function () { try { var U = window.FIGHT_UI, F = FIGHT; return (U && U.pend && U.pend.target) || F.current() || F.S.units[0]; } catch (e) { return null; } };
    var rgbOf = function (el) { var m = (el.style.backgroundColor || getComputedStyle(el).backgroundColor || '').match(/\d+/g); return m ? m.slice(0, 3).map(Number) : null; };
    var paint = function () {
      var v = shown(), fm = null; try { fm = v ? FIGHT.fatMax(v) : null; } catch (e) {}
      var nums = v ? [[v.hp, v.hpMax], [(v.armB | 0) + (v.armH | 0), (v.armBMax | 0) + (v.armHMax | 0)], [Math.round(v.fat), fm]] : [];
      rows.forEach(function (r, i) {
        var c = rgbOf(r[0]); if (c && r[0].dataset.bmRgb !== c.join(',')) { r[0].dataset.bmRgb = c.join(','); r[0].style.setProperty('--bm-tube', 'url(' + barTube(c) + ')'); r[0].setAttribute('data-bm-tube', ''); }
        var t = nums[i] && nums[i][1] != null ? nums[i][0] + '<em>/' + nums[i][1] + '</em>' : '';
        if (r[3].__t !== t) { r[3].__t = t; r[3].innerHTML = t; }
      });
      BARS.painted = (BARS.painted | 0) + 1; window.__BM_BARS = BARS;
    };
    var mo = new MutationObserver(paint); rows.forEach(function (r) { mo.observe(r[0], { attributes: true, attributeFilter: ['style'] }); });
    paint();
    return true;
  }
  /* THE END SCREEN (RUN TWO's one end screen, 717be9e0; item 4 'the loot screen not slop'): its XP bars were the browser's
     gradient strips (rule 114's loudest tell); they are the same sunk track and lit tube as the fight's gauges, what he had in
     bronze and what he just earned in gold. What they left wears his pack's own props beside its count (the batteries and the
     rounds of the bar, the scrap a crate of what they carried). (The receipt it was printed on is gone, rule 475(a).) */
  var SPOILS_CSS = ''
    + 'html body .xpbar{height:12px;border:0;border-radius:0;background:#16110c var(--bm-bar-well) 0 0/64px 100% repeat-x;box-shadow:0 0 0 1px #0c0805}'
    + 'html body .xpbar i{top:2px;bottom:2px;background:#8a6c44 var(--bm-tube-xp-was) 0 0/64px 100% repeat-x!important;image-rendering:pixelated}'
    + 'html body .xpbar u{top:2px;bottom:2px;background:#e2b45a var(--bm-tube-xp-now) 0 0/64px 100% repeat-x!important;image-rendering:pixelated}'
    + 'html body .count[data-count]{position:relative;padding-left:54px}'
    + 'html body .count[data-count]::before{content:"";position:absolute;left:8px;top:50%;width:40px;height:40px;margin-top:-20px;background:center/contain no-repeat;image-rendering:pixelated}'
    + 'html body .count[data-count=batteries]::before{background-image:url(supply_icons/batteries.png)} html body .count[data-count=rounds]::before{background-image:url(supply_icons/rounds.png)}'
    + 'html body .count[data-count=scrap]::before{background-image:url(supply_icons/scrap.png)}';
  function dressSpoils() {
    if (!document.getElementById('lootall') || !document.getElementById('counts')) return false;   /* FIGHT SCREEN THREE 11/22 (rule 475(a)): the end screen is known by its counts; it was known by the receipt's #tally, and the receipt is gone */
    var R = document.documentElement.style;
    R.setProperty('--bm-bar-well', 'url(' + barWell() + ')');
    R.setProperty('--bm-tube-xp-was', 'url(' + barTube([138, 108, 68]) + ')'); R.setProperty('--bm-tube-xp-now', 'url(' + barTube([226, 180, 90]) + ')');
    style('bm-spoils', SPOILS_CSS); return true;
  }
  (function () { var n = 0, go = function () { if (dressSpoils() || ++n > 40) return; setTimeout(go, 250); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();
  (function () { var n = 0, go = function () { if (fightBars() || ++n > 120) return; setTimeout(go, 500); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();

  /* ======================================================================================================
     __BATTLE_BROTHERS_KEYS__  (UI [the PC playtest: the UI's part] (1), 10/25/26; rule 164 item 1, Paolo 10/24 on his PC:
     'find out all the keyboard button clicks that were on Battle Brothers and do pretty much the exact same for Bohemia').
     Source: the wiki's Keyboard Shortcuts page, through Grok ask 105 (PASSED FILTER; Grok, unverified), checked against
     COMBAT's fight keys (the same page's tactical half, slices/BOHEMIA_FIGHT.html keyPress). Every frame loads this file, so
     one block answers the key wherever the focus is and hands it to the screen lying on top, the way the eye sees it:
       THE TITLE   Enter presses the lit choice (CONTINUE over a save, else NEW GAME); on the picks, Enter is BEGIN.
       THE MAP     the arrows move the camera while held (it lets go of the crew, like a drag); W A S D WALK HIS CREW while held
                   (WORLD 28 12/6, VAMILY rule 534(b), his ask over Battle Brothers' camera keys: slices/bohemia_town_edge.js walkKey);
                   the wheel, Page Up / Page Down and + / - zoom (one spin's rule: a run of presses stops at the far stop);
                   Shift or Return centres on the crew (and zooms in to the middle stop when out past it);
                   Space pauses (RUN's, kept); C or I opens the company (the one crew door); F shows or hides the
                   parties' tracks (off by his 151(f), on only when he asks); F5 saves now (the bar says SAVED);
                   F9 loads the last save (the title, CONTINUE lit); Esc closes what is open, and with nothing open the settings.
       A TOWN      Esc closes the open building, then leaves the town (LEAVE); C or I opens the company (CREW).
       THE COMPANY Esc, C or I closes it (DONE; a picker open closes first); Tab or D the next man, A the one before.
       THE FIGHT   COMBAT's own keys; a key pressed while the focus sits on the shell is handed to it.
     NOT BOUND, AND SAID: T (make or break camp) and R (the relations window) open things the game does not have; Ctrl+click
     on a neutral party (no neutral attack). How a key travels: the page's own listeners answer first (this listens on the
     window, behind them), and a key on a page with a frame over it is dispatched INTO that frame's document, so every
     listener there (RUN's space, the meet card's Enter and F, the fight's keyPress) answers as if it had the focus.
     ====================================================================================================== */
  var BM_TITLE = null;
  var KEYS = { page: '', held: {}, raf: 0, last: 0, panned: 0, n: 0, log: [], escOpen: false, savedAt: 0, prints: false };
  KEYS.page = (function () { try { var p = location.pathname;
    if (/BOHEMIA_(DEMO|ALPHA_0_9)\.html$/.test(p)) return 'shell';
    if (/BOHEMIA_CITY_WORLD/.test(p)) return 'map';
    if (/BOHEMIA_SETTLEMENT_SCREEN/.test(p)) return 'town';
    if (/BOHEMIA_ROSTER_SCREEN/.test(p)) return 'crew';
    if (/BOHEMIA_SPOILS_SCREEN/.test(p)) return 'spoils';
    return ''; } catch (e) { return ''; } })();
  var KEY_PAN = { arrowup: [0, -1], arrowdown: [0, 1], arrowleft: [-1, 0], arrowright: [1, 0] };   /* WORLD 28 (rule 534(b)): the arrows are the camera; W A S D walk the crew */
  function keyShown(el) { if (!el || !el.isConnected) return false;
    try { var s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden') return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch (e) { return false; } }
  function keyTyping(t) { var tag = t && t.tagName; return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || !!(t && t.isContentEditable); }
  function keyLog(what) { KEYS.n++; KEYS.log.push({ page: KEYS.page, what: what, at: Math.round(performance.now()) }); if (KEYS.log.length > 40) KEYS.log.shift(); window.__KEYS = KEYS; }
  /* what lies on top of this page, in the order it lies: the frame the key belongs to */
  function keyChild() {
    var ids = { shell: ['crewdoor', 'spoilsdoor', 'fightFrame', 'cityFrame'], map: ['crewdoor', 'settleFrame'], town: ['crewdoor'], spoils: ['crewdoor'] }[KEYS.page];
    if (!ids) return null;
    for (var i = 0; i < ids.length; i++) { var el = document.getElementById(ids[i]); if (!keyShown(el)) continue;
      var f = el.tagName === 'IFRAME' ? el : el.querySelector('iframe'); if (f && f.contentWindow) return f; }
    return null;
  }
  function keyPass(f, ev, type) { return keyPassWin(f.contentWindow, ev, type); }
  function keyPassWin(w, ev, type) {
    var d = null; try { d = w.document; } catch (e) { return false; }
    if (!d || !w.KeyboardEvent) return false;
    var e2 = new w.KeyboardEvent(type, { key: ev.key, code: ev.code, shiftKey: ev.shiftKey, altKey: ev.altKey, ctrlKey: ev.ctrlKey, metaKey: ev.metaKey, repeat: ev.repeat, bubbles: true, cancelable: true });
    try { d.dispatchEvent(e2); } catch (e) { return false; }
    return e2.defaultPrevented;
  }
  /* the shell keeps the key while its own things stand over the game: the settings, the title, the door's picks */
  function keyShellOwns() {
    var sw = document.getElementById('setwrap'), vw = document.getElementById('votewrap');
    if ((sw && sw.classList.contains('on')) || (vw && vw.classList.contains('on'))) return 'settings';
    try { if (window.BOH_TITLE && BOH_TITLE.up && BOH_TITLE.up()) return 'title'; } catch (e) {}
    if (BM_TITLE && keyShown(BM_TITLE.root)) return 'title';
    if (keyShown(document.getElementById('front'))) return 'door';
    return null;
  }
  function keyAnyOpen() {
    if (KEYS.page === 'shell') return keyShellOwns() === 'settings';
    if (KEYS.page !== 'map') return false;
    try { var dc = document.getElementById('daycard'); if (dc && dc.classList.contains('on')) return true; } catch (e) {}
    try { if (typeof VISTA !== 'undefined' && VISTA) return true; } catch (e) {}
    try { if (typeof MEET !== 'undefined' && MEET.up) return true; } catch (e) {}
    try { if (typeof PHONE_ON !== 'undefined' && PHONE_ON) return true; } catch (e) {}
    try { if (typeof LOOK !== 'undefined' && LOOK.on) return true; } catch (e) {}
    try { if (typeof OUTSIDE_PANELS !== 'undefined') for (var i = 0; i < OUTSIDE_PANELS.length; i++) if (panelIsOpen(document.getElementById(OUTSIDE_PANELS[i][0]))) return true; } catch (e) {}
    return false;
  }
  function keyPanLoop() {
    if (KEYS.raf) return;
    KEYS.last = performance.now();
    var step = function (now) {
      KEYS.raf = 0;
      var dx = 0, dy = 0; for (var k in KEYS.held) { dx += KEYS.held[k][0]; dy += KEYS.held[k][1]; }
      if (!dx && !dy) return;
      try { if (MODE !== 'city' || SKY || (typeof LOOP !== 'undefined' && LOOP.open)) { KEYS.held = {}; return; } } catch (e) { KEYS.held = {}; return; }
      var dt = Math.min(0.05, Math.max(0, (now - KEYS.last) / 1000)), n = Math.sqrt(dx * dx + dy * dy), px = 0.6 * Math.max(CVW, CVH) * dt;
      KEYS.last = now;
      try { camLetGo(); } catch (e) {}
      panX -= dx / n * px; panY -= dy / n * px; clampPan(); render();
      KEYS.panned += px;
      KEYS.raf = requestAnimationFrame(step);
    };
    KEYS.raf = requestAnimationFrame(step);
  }
  function keyZoom(dir) {
    if (SKY) { skyZoom(dir); return; }
    var now = performance.now();   /* the wheel's own rule (RUN's __THE_WHEEL_STOPS_AT_THE_FAR_STOP__): a run of presses is one gesture */
    if (now - (window.__WHEEL_T || 0) < 800) ZGEST.t = now; else ZGEST.fresh = true;
    window.__WHEEL_T = now;
    var fc = window.mapFocus ? mapFocus() : { x: CVW / 2, y: CVH / 2 };   /* RUN 10/26 (__THE_MAP_FRAMES_AROUND_THE_PHONE__, rule 213(d)): about the focus */
    setZoomAt(CZOOM * (dir > 0 ? 1.14 : 0.877), fc.x, fc.y);
  }
  function keyCentre() {
    try { if (SKY) skyExit(); } catch (e) {}
    camHold();
    if (CZOOM < 1) { ZGEST.fresh = true; setZoomAt(1); }   /* RUN 10/26: no pivot given is the map's focus (__THE_MAP_FRAMES_AROUND_THE_PHONE__) */
    render();
  }
  function keySettings() { try { var g = window.parent.document.getElementById('gearbtn'); if (g) { g.click(); return true; } } catch (e) {} return false; }
  function keyMap(ev, k, lk) {
    if (typeof MODE === 'undefined' || MODE !== 'city') return false;
    if (KEY_PAN[lk]) { if (!ev.repeat && !SKY) { KEYS.held[lk] = KEY_PAN[lk]; keyPanLoop(); keyLog('pan ' + lk); } return true; }
    if (!SKY && window.BohemiaTownEdge && BohemiaTownEdge.walkKey(lk, true, ev.repeat)) { if (!ev.repeat) keyLog('walk ' + lk); return true; }
    if (k === 'PageUp' || k === 'PageDown' || k === '+' || k === '=' || k === '-' || k === '_') { keyZoom(k === 'PageUp' || k === '+' || k === '=' ? 1 : -1); keyLog('zoom ' + k); return true; }
    if (k === 'Shift' || k === 'Enter') { if (!ev.repeat) { keyCentre(); keyLog('centre'); } return true; }
    if (lk === 'c' || lk === 'i') { if (!ev.repeat) { crewDoor(lk === 'i' ? 'bag' : 'man'); keyLog('crew'); } return true; }   /* C the man, I the inventory (UI TEN, rule 549) */
    if (lk === 'f') { if (!ev.repeat) { KEYS.prints = !KEYS.prints; window.MAP_PRINTS_SHOWN = KEYS.prints; try { render(); } catch (e) {} keyLog('tracks ' + (KEYS.prints ? 'on' : 'off')); } return true; }
    if (k === 'F5') { if (!ev.repeat) { var ok = false; try { ok = saveNow('key:F5'); } catch (e) {} if (ok) KEYS.savedAt = performance.now(); try { tbPaint(); } catch (e) {} keyLog('save ' + ok); } return true; }
    if (k === 'F9') { keyLog('load'); try { (window.top || window).location.reload(); } catch (e) { location.reload(); } return true; }
    if (k === 'Escape') { if (KEYS.escOpen) return false; if (keySettings()) { keyLog('settings'); return true; } return false; }
    return false;
  }
  function keyTown(ev, k, lk) {
    if (k === 'Escape') {
      var sh = document.getElementById('sheet'), x = document.getElementById('close');   /* a building's sheet open: its own close */
      if (sh && x && sh.classList.contains('on')) { x.click(); keyLog('town: shut'); return true; }
      var b = document.getElementById('leave'); if (keyShown(b) || (b && document.documentElement.classList.contains('boh-phone-on'))) { b.click(); keyLog('town: leave'); return true; } return false; }   /* __ONE_PHONE__ (UI TWO, rules 238(a), 286(b)): LEAVE is the phone's on the glass, pressing this same button; Escape presses it too */
    if (lk === 'c' || lk === 'i') { var c = document.getElementById('crew'); if (c && !ev.repeat) { c.click(); keyLog('town: crew'); } return !!c; }
    return false;
  }
  /* the company screen keeps its state to itself (BohemiaRosterScreen.state is a read): every key presses its own controls,
     a man's cell the way a finger does (its pointerdown, then its pointerup with no drag), the open slot to fold its picker */
  function keyCrew(ev, k, lk) {
    var R = window.BohemiaRosterScreen && BohemiaRosterScreen.state;
    if (k === 'Escape' || lk === 'c' || lk === 'i') { if (ev.repeat) return true;
      /* UI [the company screen, Battle Brothers simple] 10/25: Escape takes back the last tap (the dismiss question, the
         comparison, the stash cut to a slot) before it closes the screen */
      if (k === 'Escape' && window.BohemiaRosterScreen && BohemiaRosterScreen.cancel && BohemiaRosterScreen.cancel()) { keyLog('crew: took back'); return true; }
      var b = document.getElementById('done'); if (b) { b.click(); keyLog('crew: done'); } return !!b; }
    if (k === 'Tab' || lk === 'd' || lk === 'a') {
      try { var cells = [], seen = {}; [].forEach.call(document.querySelectorAll('.cell[data-man]'), function (c) { var i = +c.dataset.man; if (!seen[i]) { seen[i] = 1; cells.push(c); } });
        if (!cells.length || !R) return true;
        var at = -1; cells.forEach(function (c, j) { if (+c.dataset.man === R.sel) at = j; });
        var by = (lk === 'a' || (k === 'Tab' && ev.shiftKey)) ? -1 : 1, c = cells[((at < 0 ? 0 : at + by) % cells.length + cells.length) % cells.length];
        var r = c.getBoundingClientRect(), o = { bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1, isPrimary: true, pointerType: 'mouse' };
        c.dispatchEvent(new PointerEvent('pointerdown', o)); document.dispatchEvent(new PointerEvent('pointerup', o));
        keyLog('crew: man ' + R.sel); } catch (e) {}
      return true; }
    return false;
  }
  function keyShell(ev, k, own) {
    if (own === 'title' && k === 'Enter') {
      var r = BM_TITLE && BM_TITLE.root, c = r && r.querySelector('[data-k="continue"]'), nw = r && r.querySelector('[data-k="new"]');
      var b = (c && !c.disabled) ? c : nw; if (!b) return false;
      if (document.activeElement && document.activeElement.tagName === 'BUTTON' && r.contains(document.activeElement)) return false;   /* a focused choice presses itself */
      b.click(); keyLog('title: ' + b.getAttribute('data-k')); return true; }
    if (own === 'door' && k === 'Enter') { var ft = document.getElementById('fronttap'); if (keyShown(ft)) { ft.click(); keyLog('door: begin'); return true; } }
    return false;
  }
  function keyOn(ev) {
    if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || keyTyping(ev.target)) return;
    /* what stood open when the key went down (the capture below), not after the page's own listeners closed it */
    var k = String(ev.key || ''), lk = k.toLowerCase(), own = KEYS.page === 'shell' ? KEYS.own : null;
    /* the settings, the title or the door stand over every frame: a key pressed in a frame under them goes up to them */
    if (KEYS.page !== 'shell') { var T0 = null; try { T0 = window.top !== window && window.top.__KEYS; } catch (e) {}
      if (T0 && T0.owns && T0.owns()) { if (keyPassWin(window.top, ev, 'keydown')) ev.preventDefault(); return; } }
    if (!own) { var f = keyChild(); if (f) { if (keyPass(f, ev, 'keydown')) ev.preventDefault(); return; } }
    if (ev.altKey && KEYS.page !== 'shell') return;
    var done = KEYS.page === 'map' ? keyMap(ev, k, lk) : KEYS.page === 'town' ? keyTown(ev, k, lk) : KEYS.page === 'crew' ? keyCrew(ev, k, lk) : KEYS.page === 'shell' ? keyShell(ev, k, own) : false;
    if (done) ev.preventDefault();
  }
  function keyOff(ev) {
    var lk = String(ev.key || '').toLowerCase(); if (KEYS.held[lk]) delete KEYS.held[lk];
    if (KEYS.page === 'map' && window.BohemiaTownEdge) BohemiaTownEdge.walkKey(lk, false);   /* WORLD 28: a walk key let go stops at the next block */
    var f = keyChild(); if (f) keyPass(f, ev, 'keyup');
  }
  if (KEYS.page) {
    window.addEventListener('keydown', function (ev) { KEYS.own = KEYS.page === 'shell' ? keyShellOwns() : null; KEYS.escOpen = ev.key === 'Escape' ? keyAnyOpen() : false; }, true);   /* before anything closes */
    window.addEventListener('keydown', keyOn);
    window.addEventListener('keyup', keyOff);
    window.addEventListener('blur', function () { KEYS.held = {}; try { if (window.BohemiaTownEdge) ['w', 'a', 's', 'd'].forEach(function (k) { BohemiaTownEdge.walkKey(k, false); }); } catch (e) {} });
    if (KEYS.page === 'shell') KEYS.owns = keyShellOwns;
    window.__KEYS = KEYS;
  }

  /* ==== __THE_ROUND_OF_THE_TOWNS__ (UI SIX 12/2, VAMILY rule 504(a)(d), 506): the three marks a town's clock is read by, one picture
     each, the same pixels on the map's glass (a canvas) and on the phone's top line (an image): A MAN (the hall: new men), A PINNED NOTE
     (the board: its jobs), A CRATE (the shops: new stock), and a PADLOCK (a big place's bosses' work waits for his name). Lit = new since
     he last looked; dim = waiting, its time beside it. Read from engine/bohemia_town_clock.js, never guessed here. ==== */
  var ROUND_GLYPH = {
    men:   ['..XXX..', '..XXX..', '...X...', '.XXXXX.', 'X.XXX.X', '..XXX..', '..X.X..', '..X.X..'],
    jobs:  ['...X...', '.XXXXX.', '.X...X.', '.XXXXX.', '.X...X.', '.XXXXX.', '.X...X.', '.XXXXX.'],
    stock: ['XXXXXXX', 'XX...XX', 'X.X.X.X', 'X..X..X', 'X.X.X.X', 'XX...XX', 'XXXXXXX', '.......'],
    lock:  ['.XXX.', 'X...X', 'X...X', 'XXXXX', 'XX.XX', 'XX.XX', 'XXXXX', '.....'],
    /* UI SEVEN 12/4 __HIS_WEIGHT_IS_A_PICTURE__: what his armour weighs (a kettlebell) and what it does to his walk (a boot) */
    weight: ['..XXX..', '.X...X.', '.XXXXX.', 'XXXXXXX', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '.......'],
    boot:  ['.XXX...', '.XXX...', '.XXX...', '.XXX...', '.XXXXX.', 'XXXXXXX', 'XXXXXXX', '.......']
  };
  var ROUND_INK = { lit: '#f2c56a', dim: '#8d8068', lock: '#d0745c', shade: 'rgba(8,6,4,0.9)' };
  /* on a canvas: px the size of one pixel of the picture; a one-pixel shade under it so it reads on the light valley floor */
  function roundMark(g, kind, x, y, col, px) {
    var G = ROUND_GLYPH[kind]; if (!G || !g) return 0; px = px || 1;
    g.fillStyle = ROUND_INK.shade;
    for (var r = 0; r < G.length; r++) for (var c = 0; c < G[r].length; c++) if (G[r].charAt(c) === 'X') g.fillRect(x + (c + 1) * px, y + (r + 1) * px, px, px);
    g.fillStyle = col || ROUND_INK.lit;
    for (var r2 = 0; r2 < G.length; r2++) for (var c2 = 0; c2 < G[r2].length; c2++) if (G[r2].charAt(c2) === 'X') g.fillRect(x + c2 * px, y + r2 * px, px, px);
    return (G[0].length + 1) * px;
  }
  /* as an image, for the DOM (the phone): a crisp SVG of the same pixels */
  var ROUND_SVG = {};
  function roundSvg(kind, col) {
    var k = kind + '|' + (col || ''); if (ROUND_SVG[k]) return ROUND_SVG[k];
    var G = ROUND_GLYPH[kind]; if (!G) return '';
    var w = G[0].length + 1, h = G.length + 1, d = '', d2 = '';
    for (var r = 0; r < G.length; r++) for (var c = 0; c < G[r].length; c++) if (G[r].charAt(c) === 'X') { d += 'M' + (c + 1) + ' ' + (r + 1) + 'h1v1h-1z'; d2 += 'M' + c + ' ' + r + 'h1v1h-1z'; }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" shape-rendering="crispEdges"><path fill="' + ROUND_INK.shade + '" d="' + d + '"/><path fill="' + (col || ROUND_INK.lit) + '" d="' + d2 + '"/></svg>';
    return (ROUND_SVG[k] = 'data:image/svg+xml,' + encodeURIComponent(svg));
  }
  /* ==== /__THE_ROUND_OF_THE_TOWNS__ ==== */

  /* ==== __THE_BIG_HOUSES_SAY_THEIR_PRICE__ (UI SEVEN, 12/4/26; VAMILY rule 506(b), Paolo 12/1: 'the biggest, most important cities,
     the castle cities... you can't even get their quest until your renown, your clout, is at a certain level... You can still pull up
     to the city, do everything else, but you're not getting their quest because the important people don't think you're important
     enough to even talk to you'). MEASURED on main cb6701e27: a fortress's bosses' price read only inside the town (the phone's
     padlock, the board's orange label); on the map, where he plans his round, nothing said a big place would turn him away. JOBS 4
     (12/4zb, the same hour) put the refusal in the board keeper's mouth at the root. NOW ONE READING, here (rule 495(b): the pages
     only call it), of the board's own CLOUT needs and words (JOBS' module, BohemiaBoardShelf.waits over records/target/bb/
     job_clout.json; no number and no sentence copied):
       bigHouse(name, tier, day)   {need, have, word, shut, line} for a FORTRESS whose bosses' work waits for his FOLLOWERS, else null (small towns
                                   serve anybody, 506(b)); asked of every plate every frame, so kept per day and per FOLLOWERS count
       bigHouseLine(b)             the board's own words, for the held finger and the phone's tap: 'THE BOSSES TALK AT 1050 FOLLOWERS · YOU HAVE 0'
       plateLock(b, g)             the map plate's padlock: the room it takes at the plate's font; plateLockDraw paints the phone's own
                                   red padlock and the number after the name, inside the same plate
       lockLabel(label)            the board's label at a fortress wears the same padlock (the refusal is the board keeper's, JOBS 4)
     Draft words (rule 454(a)). ==== */
  var BIG = { key: '', map: {} };
  function upper(n) { try { return window[n] || (window.parent && window.parent !== window ? window.parent[n] : null) || null; } catch (e) { return window[n] || null; } }
  function bigHouse(name, tier, day) {
    try { var SH = upper('BohemiaBoardShelf'), R = upper('BohemiaRenown'); if (!name || tier !== 'fortress' || !SH || !SH.ready() || !SH.waits || !R) return null;
      var have = R.score(), k = (day | 0) + ':' + have; if (BIG.key !== k) BIG = { key: k, map: {} };
      if (Object.prototype.hasOwnProperty.call(BIG.map, name)) return BIG.map[name];
      var W = SH.waits(name, tier, day | 0);
      return (BIG.map[name] = W && W.need ? { need: W.need | 0, have: W.have | 0, word: R.WORD || 'FOLLOWERS', shut: !!W.shut, line: (W.words && W.words.line_shut) || null } : null); } catch (e) { return null; }
  }
  /* the board's own line (JOBS 4's words.line_shut in job_clout.json, under a big house's board), so the map, the finger, the phone and
     the board say one sentence */
  function bigHouseLine(b) { return b ? String(b.line || 'THE BOSSES TALK AT {need} {word} · YOU HAVE {have}').replace('{need}', b.need).replace('{word}', b.word).replace('{have}', b.have) : ''; }   /* draft:true */
  /* 4 px, the padlock's 6 with its shade, 2 px, the number: the plate's 3 px either side stays even */
  function plateLock(b, g) { if (!b) return null; var t = String(b.need); return { need: b.need, t: t, w: 12 + (g ? g.measureText(t).width : t.length * 6) }; }
  /* the plate's text is drawn centred at tx (left of the plate's middle by half the padlock's room); the padlock and number after it */
  function plateLockDraw(g, P, tx) {
    if (!g || !P || !P.lock) return false;
    var x = Math.round(tx + g.measureText(P.t).width / 2 + 4), ink = ROUND_INK.lock, al = g.textAlign;
    roundMark(g, 'lock', x, Math.round(P.ly + 2), ink, 1);
    g.textAlign = 'start'; g.fillStyle = ink; g.fillText(P.lock.t, x + 8, P.ly + 8.5); g.textAlign = al;
    return true;
  }
  /* the board's own label ('MORE WORK HERE AT 250 FOLLOWERS') wears the phone's red padlock, where it stands */
  function lockLabel(label) { if (!label || label.querySelector('img.lk')) return label; var im = document.createElement('img'); im.className = 'lk'; im.alt = ''; im.src = roundSvg('lock', ROUND_INK.lock); label.insertBefore(im, label.firstChild); return label; }
  /* ==== /__THE_BIG_HOUSES_SAY_THEIR_PRICE__ ==== */

  /* ==== __HIS_WEIGHT_IS_A_PICTURE__ (UI SEVEN, 12/4/26; UI SIX's NEXT (2), UI THREE's sweep 'every box a bar' (records/
     BOHEMIA_UI_THREE_EVERY_BOX_A_BAR_AND_THE_SWEEP_11_11_26.md: 'the crew screen's ARMOUR: LIGHT, WALKS FREE is still words, RUN TWO's
     weight line, ask 406'); rules 377(5), 433, 482). His armour's weight on the crew screen as the stat bars above it are drawn (engine/
     bohemia_stats.js's own parts: an icon, a bar with its number, the word on it): a kettlebell, a bar cut in Battle Brothers' four
     classes at their own edges (records/target/bb/ours.json armour_weight: 15, 30, 45; the last class drawn to 60), filled to what the
     body and helmet weigh together in his class's colour, the class's word on it, and at its end a boot with -1 in red for each tile
     the weight takes off his walk (engine/bohemia_roster.js weightClass, the fight's own row), a dim boot where it only slows him on
     rough ground, nothing where he walks free. The sentence stays in the row for a reader and a checker; a tap says it (the screen's). */
  var WROW_TINT = { light: '118,132,42', medium: '176,138,46', heavy: '176,86,38', heaviest: '163,48,30' }, WROW_TOP = 60, WROW_EDGES = [15, 30, 45];
  function weightRow(W, o) {
    o = o || {}; if (!W) return null;
    try { var BS = window.BohemiaStats; if (BS && BS.css) BS.css(); } catch (e) {}
    if (!document.getElementById('bm-wrow-css')) { var st = document.createElement('style'); st.id = 'bm-wrow-css';
      st.textContent = '.bm-wrow{position:relative}.bm-wrow .bst-ic{background:center/16px 18px no-repeat;image-rendering:pixelated}'
        + '.bm-wrow .bst-bar{overflow:hidden}.bm-wrow .bm-wz{position:absolute;top:0;bottom:0;z-index:0}'
        + '.bm-wrow .bst-fill{position:absolute;left:0;top:0;bottom:0}.bm-wrow .bst-tick{position:absolute}'
        + '.bm-wrow .bst-nm{display:flex!important}.bm-wrow .bm-walk{display:flex;align-items:center;justify-content:flex-end;gap:2px;font:400 13px "BohemiaCasing",ui-sans-serif,sans-serif;color:#f08a6c;text-shadow:0 1px 0 #000,0 0 2px #000;white-space:nowrap}'
        + '.bm-wrow .bm-walk img{width:14px;height:16px;image-rendering:pixelated;filter:drop-shadow(0 1px 0 #000)}.bm-wrow .bm-walk.rough img{opacity:.55}';
      (document.head || document.documentElement).appendChild(st); }
    var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
    var r = el(o.tag || 'div', 'bst-row bm-wrow' + (o.glass ? ' bst-glass' : '')); r.dataset.cls = W.id; r.dataset.weight = W.weight; r.dataset.less = W.less;
    r.appendChild(el('i', 'bst-sr', (o.say || 'ARMOUR: ') + W.say + ' '));   /* the words, for a reader and a checker; the picture is for the eye */
    var ic = el('i', 'bst-ic'); ic.style.backgroundImage = 'url("' + roundSvg('weight', '#d8c8a0') + '")'; ic.setAttribute('aria-hidden', 'true'); r.appendChild(ic);
    r.appendChild(el('i', 'bst-st'));
    var b = el('i', 'bst-bar'), pc = function (v) { return (Math.max(0, Math.min(1, v / WROW_TOP)) * 100).toFixed(2) + '%'; };
    var edges = [0].concat(WROW_EDGES, [WROW_TOP]), ids = ['light', 'medium', 'heavy', 'heaviest'];
    for (var i = 0; i < 4; i++) { var z = el('i', 'bm-wz'); z.style.left = pc(edges[i]); z.style.width = (parseFloat(pc(edges[i + 1])) - parseFloat(pc(edges[i]))).toFixed(2) + '%'; z.style.background = 'rgba(' + WROW_TINT[ids[i]] + ',' + (ids[i] === W.id ? '.16' : '.07') + ')'; b.appendChild(z); }
    var t = WROW_TINT[W.id] || '120,100,70', fi = el('i', 'bst-fill'); fi.style.width = pc(W.weight); fi.style.background = 'rgba(' + t + ',.6)'; fi.style.boxShadow = 'inset -1px 0 0 rgb(' + t + ')'; b.appendChild(fi);
    WROW_EDGES.forEach(function (e) { var tk = el('i', 'bst-tick'); tk.style.left = pc(e); b.appendChild(tk); });
    b.appendChild(el('i', 'bst-n', String(W.weight)));
    b.appendChild(el('i', 'bst-nm', W.name));
    r.appendChild(b);
    var wk = el('i', 'bm-walk' + (!(W.less > 0) && W.walk_ap > 0 ? ' rough' : ''));
    if (W.less > 0 || W.walk_ap > 0) { var bt = el('img'); bt.alt = ''; bt.src = roundSvg('boot', W.less > 0 ? '#e07a5f' : '#d8c8a0'); wk.appendChild(bt); if (W.less > 0) wk.appendChild(document.createTextNode('-' + W.less)); }
    r.appendChild(wk);
    return r;
  }
  /* ==== /__HIS_WEIGHT_IS_A_PICTURE__ ==== */

  window.BohemiaMaterials = { apply: apply, kit: kit, dressKit: dressKit, tbFit: tbFit, U16_STEPS: U16_STEPS, partyPlate: partyPlate, ten: TEN, cardboard: cardboard, tape: tape, receipt: receipt, glass: glass, cardedge: cardedge, mark: mark, SKIN: SKIN,
    startScreen: startScreen, dressFrontDoor: dressFrontDoor, frontJustTheFont: frontJustTheFont, groundBare: groundBare, settleTag: settleTag, dressSettlement: dressSettlement,
    manCellCss: manCellCss, MAN_CELLS: MAN_CELLS,
    itemIcon: itemIcon, itemFromRow: itemFromRow, statIcon: statIcon, STAT_ICONS: STAT_ICONS, SIX: SIX, packIcon: packIcon, supplyCounts: supplyCounts, OBJECTS: OBJECTS, supplyIcon: supplyIcon, dressMapBar: dressMapBar, topBar: topBar, topBarFacts: tbFacts, hudParts: hudParts, hudScreen: function () { return HUD.screen; }, hudNoteOpen: hudNoteOpen, fightNoTop: fightNoTop, dressPhone: dressPhone, dressRoster: dressRoster, dressPosts: dressPosts, drawStars: drawStars, stars: stars,
    roundMark: roundMark, roundSvg: roundSvg, ROUND_GLYPH: ROUND_GLYPH, ROUND_INK: ROUND_INK,
    bigHouse: bigHouse, bigHouseLine: bigHouseLine, plateLock: plateLock, plateLockDraw: plateLockDraw, lockLabel: lockLabel, weightRow: weightRow,
    hitRead: hitRead, hitReadPlace: hitReadPlace, hitChanceOnButton: hitChanceOnButton, HIT: HIT, bleed: bleed, bloodStage: bloodStage, bloodStageOf: bloodStageOf, bloodHoles: bloodHoles, BLOOD: BLOOD };
  /* __ONE_PHONE__ (UI TWO, 10/26, rules 212 and 213): the phone is its own file, slices/bohemia_phone.js; every page that wears
     this HUD loads it, the topmost page of the game draws it once, and every page answers BOH_PHONE_RECT() */
  try { if (!window.BohemiaPhone && !document.getElementById('bohphonejs')) { var phs = document.createElement('script'); phs.id = 'bohphonejs';
    phs.src = KIT_BASE.replace(/ui_kit\/$/, '') + 'bohemia_phone.js'; (document.head || document.documentElement).appendChild(phs); } } catch (e) {}
})();
