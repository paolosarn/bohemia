/* ============================================================================
   THE MAP SAYS LESS, AND ONE SMALL TRACKER (WORLD THIRTY-TWO, 12/12/26; VAMILY rules 608 and 613, ask rows 1061, 1070, 1072).
   PAOLO 12/12: 'when I'm in the world map there's like way too much text on screen showing me the offscreen map locations'; 'I don't
   need it to display new men, new work, new stock stuff, like just say that altogether bro... that's a lot of writing to display on
   the map... I don't want there to be so much random bullshit.' And: 'It's really hard to keep track of the next boss that I can kill
   and stuff, so... another button that can help us track all of these things, but always just keep the UI proper.'
   Record: records/BOHEMIA_WORLD_THIRTY_TWO_THE_MAP_SAYS_LESS_12_12_26.md.

   BATTLE BROTHERS FIRST (rule 499(h), 608(c)): its world map names its settlements in a word under each one and nothing else; a camp, a
   ruin or a party carries no words on the map (pointing at it is how you learn what it is), nothing names a place past the screen's
   edge, and the map is panned, never pointed out of. OURS, the same, plus the one thing his round of the towns (rule 504(a)) asks for.

   (1) THE GLASS (608(a)): a name stands on the map only when its place is on the glass, and its whole plate sits inside the glass.
       glassFit(box, ax, ay) is the one answer every painter asks (the towns' plates, the region's places, the land's names and the
       road shields through mapNameFree, his map's plates): a place off the glass has no name anywhere on it, never a name cut by the
       glass's edge, never a pointer at the edge (rule 473 already).
   (2) THE NEWS MARK (608(b)): a town he has walked into says what came in since (NEW MEN, NEW STOCK, NEW WORK) as ONE small amber
       diamond after its name. Nothing else is written. A tap on the diamond says it in words on the map's line (the same words the
       held finger and the phone already use), and says when the rest comes.
   (3) THE TRACKER (613): one small button under the top bar, left. A tap opens a short list: the next boss on the ladder (rule 599,
       his skulls and how many stand there), the main quest's next step (rule 510's one act, QUEST LINES' tracker), and his own pins
       (rule 243(b)(2)). A tap on a line tracks it: a ring on its spot on the map (Valheim's pin, rule 243) and a needle in the button
       that points the way from his crew; a second tap lets it go. The look is the tape's (rule 597(f)): white blocky letters with a
       black edge on a 35% tape backing, never an opaque box; its size follows the UI SIZE setting (bohemia.uisize.v1).
   Every word here is draft:true.
   ============================================================================ */
(function (root) {
  'use strict';
  var ML = root.BohemiaMapLess = root.BohemiaMapLess || {};
  ML.on = true; ML.hits = []; ML.marks = 0; ML.cut = 0; ML.kept = 0; ML.said = null; ML.err = null; ML.tracked = null; ML.open = false;
  var TKEY = 'bohemia.tracker.v1';
  var INK = { lit: '#f2c56a', shade: 'rgba(8,6,4,0.9)', ring: '#f0b44c', skull: '#ff6a55', w: '#f2e6c8' };

  function W() { try { return CVW; } catch (e) { return 390; } }
  function H() { try { return CVH; } catch (e) { return 736; } }
  function up(s) { return String(s == null ? '' : s).toUpperCase(); }

  /* ---------------- (1) THE GLASS ---------------- */
  var PADG = 2;
  /* a place that is not a town (a real place, a camp, a lair, a legend, a road block) names itself only from this block size up: the
     close view (the map opens at 18; Battle Brothers names only its settlements). A town, a job's place and a boss's count stand at
     every zoom. One number, here. */
  ML.PLACE_TW = 40;
  function onGlass(x, y) { return isFinite(x) && isFinite(y) && x >= 0 && x <= W() && y >= 0 && y <= H(); }
  /* a box [x, y, w, h] wholly on the glass */
  function boxOn(b) { return !!b && b[0] >= PADG && b[1] >= PADG && b[0] + b[2] <= W() - PADG && b[1] + b[3] <= H() - PADG; }
  /* the one answer: null when the place (ax, ay) is off the glass or the plate cannot sit on it; else the plate's left edge, slid
     inside the glass if it hung over a side */
  function glassFit(x, y, w, h, ax, ay) {
    if (!ML.on) return x;
    if (ax != null && !onGlass(ax, ay)) { ML.cut++; return null; }
    if (y < PADG || y + h > H() - PADG) { ML.cut++; return null; }
    if (w > W() - 2 * PADG) { ML.cut++; return null; }
    var nx = Math.max(PADG, Math.min(W() - PADG - w, x)); ML.kept++; return nx;
  }

  /* ---------------- (2) THE NEWS MARK ---------------- */
  var DIAMOND = ['..X..', '.XXX.', 'XXXXX', '.XXX.', '..X..'];
  var MARK_W = 9;   /* the room it takes after a name, at the plate's 9 px font: four of space and five of diamond */
  /* what came in since he was there: ['men', 'stock', 'work'] (the map's own reading, townNewSince) */
  function newsOf(name) { try { return typeof townNewSince === 'function' ? townNewSince(name) || [] : []; } catch (e) { return []; } }
  function drawGlyph(g, G, x, y, col, px) {
    px = px || 1; x = Math.round(x); y = Math.round(y);
    g.fillStyle = INK.shade;
    for (var r = 0; r < G.length; r++) for (var c = 0; c < G[r].length; c++) if (G[r].charAt(c) === 'X') g.fillRect(x + (c + 1) * px, y + (r + 1) * px, px, px);
    g.fillStyle = col;
    for (var r2 = 0; r2 < G.length; r2++) for (var c2 = 0; c2 < G[r2].length; c2++) if (G[r2].charAt(c2) === 'X') g.fillRect(x + c2 * px, y + r2 * px, px, px);
  }
  /* the plate's painter calls this after the name: the diamond at (x, y) (its top-left), its tap box kept for the finger */
  function mark(g, P, x, y) {
    if (!P || !P.news || !P.news.length) return false;
    drawGlyph(g, DIAMOND, x, y, INK.lit, 1);
    var b = { x: x - 6, y: y - 6, w: 17, h: 17 };   /* a finger's room round five pixels: the plate's own height and three more each way */
    ML.hits.push({ name: P.town || P.t, news: P.news.slice(), box: b });
    ML.marks++;
    return true;
  }
  function words(name, news) {
    var w = { men: 'NEW MEN', stock: 'NEW STOCK', work: 'NEW WORK' }, said = (news || []).map(function (k) { return w[k]; }).filter(Boolean);
    var line = up(name) + ': ' + (said.length ? said.join(', ') : 'NOTHING NEW');   /* draft:true */
    var nx = null; try { nx = typeof townClockLine === 'function' ? townClockLine(name) : null; } catch (e) { nx = null; }
    var rest = nx ? String(nx).split(' · ').filter(function (s) { return !/ IN$/.test(s); }) : [];   /* what is still to come, not what is in */
    return line + (rest.length ? '. ' + rest.join(', ') + '.' : '.');
  }
  var SAY = { el: null, t: 0, text: '' };
  function say(text) {
    try {
      var l = document.getElementById('packline'); if (!l) return false;
      l.textContent = text; l.style.display = 'block'; SAY.text = text; ML.said = text;
      clearTimeout(SAY.t); SAY.t = setTimeout(function () { try { if (l.textContent === SAY.text) { l.textContent = ''; l.style.display = 'none'; } } catch (e) {} }, 4500);
      return true;
    } catch (e) { return false; }
  }
  /* the finger (slices/bohemia_map_finger.js) asks: is this tap on a news mark? */
  function hitAt(sx, sy) {
    for (var i = ML.hits.length - 1; i >= 0; i--) { var h = ML.hits[i], b = h.box; if (sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h) return h; }
    return null;
  }
  function tapMark(h) { if (!h) return false; ML.tapped = (ML.tapped | 0) + 1; return say(words(h.name, h.news)); }

  /* ---------------- (3) THE TRACKER ---------------- */
  var SIZES = [0.9, 1, 1.15, 1.3];   /* SMALL, NORMAL, LARGE, LARGEST: the UI SIZE row's (slices/bohemia_ui_no_scroll.js) */
  function uiZ() { try { var v = localStorage.getItem('bohemia.uisize.v1'), n = v == null ? 1 : +v; return SIZES[n] || 1; } catch (e) { return 1; } }
  function hm() { return root.BohemiaHisMap || null; }
  function hmS() { try { var H0 = hm(); return H0 && H0.state ? H0.state() : null; } catch (e) { return null; } }
  function hidden(x, y) { try { return typeof fogHides === 'function' && fogHides(x | 0, y | 0); } catch (e) { return false; } }

  /* the next boss on the ladder: his name, how many stand there, the skulls, where (found, a sign out, or not yet) */
  function bossLine() {
    var H0 = hm(), S = hmS(); if (!H0 || !S || !S.boss || !H0.next) return null;
    var r = null; try { r = H0.next(); } catch (e) { r = null; } if (!r) return { id: 'boss', kind: 'boss', name: 'NO BOSS LEFT', where: 'THE LADDER IS DONE', done: true };   /* draft:true */
    var n = r.n, f = S.boss.found && S.boss.found[n], sg = S.boss.sign && S.boss.sign.n === n ? S.boss.sign : null;
    var wn = null; try { wn = root.BohemiaBosses && BohemiaBosses.warn ? BohemiaBosses.warn(n) : null; } catch (e) { wn = null; }
    var men = wn && wn.men ? wn.men : null; if (men == null) { try { var mm = root.BohemiaBosses && BohemiaBosses.men ? BohemiaBosses.men(n) : null; men = mm ? mm.length : null; } catch (e) {} }
    var at = f ? { x: f.x, y: f.y } : (sg && !hidden(sg.x, sg.y) ? { x: sg.x, y: sg.y } : null);
    var win = null; try { var FW = root.BohemiaFightWhy; win = FW && FW.boss ? FW.boss.win(n) : null; } catch (e) { win = null; }   /* BOSSES EIGHT 12/12 (rule 623(b)): what goes home to his place, the boss card's own WIN line */
    return { id: 'boss:' + n, kind: 'boss', name: up(n), men: men, skulls: wn && wn.skulls ? wn.skulls : 0, at: at, win: win,
      where: f ? 'FOUND' : (at ? 'A SIGN POINTS TO HIM' : 'NOT FOUND YET. A SIGN TURNS UP ON YOUR ROAD') };   /* draft:true */
  }
  /* the main quest's next step (QUEST LINES' tracker, the phone's MAIN slot) and where it is (its places() on the map) */
  function mainLine() {
    var Q = root.BohemiaQuestLinesMap, t = null; try { t = Q && Q.tracker ? Q.tracker() : null; } catch (e) { t = null; }
    if (!t) return { id: 'main', kind: 'main', name: 'MAIN', where: 'NOTHING YET. IT COMES TO YOU', none: true };   /* draft:true */
    if (t.ended) return { id: 'main', kind: 'main', name: 'MAIN', where: up(t.said || 'DONE'), done: true };
    var s = t.steps && t.steps[0], at = null;
    try { var P = Q.places ? Q.places() : []; for (var i = 0; i < P.length; i++) if (P[i].main && P[i].line === t.id) { at = { x: P[i].x, y: P[i].y }; break; } } catch (e) {}
    if (!at && s && s.town) { try { var B = ctBases(); for (var k in B) if (up(k) === up(s.town)) { at = { x: B[k].x | 0, y: B[k].y | 0 }; break; } } catch (e) {} }
    return { id: 'main:' + t.id, kind: 'main', name: 'MAIN', where: up(s ? s.text : 'WAIT. IT COMES TO YOU'), at: at };   /* draft:true */
  }
  function pinLines() {
    var H0 = hm(), P = []; try { P = H0 && H0.pins ? H0.pins() : []; } catch (e) { P = []; }
    var WD = { camp: 'CAMP', danger: 'DANGER', loot: 'LOOT', shop: 'SHOP', word: 'A WORD' };   /* his map's own words */
    return P.slice(-3).map(function (p) { return { id: 'pin:' + p.x + ',' + p.y + ':' + p.k, kind: 'pin', name: 'PIN', where: up(p.k === 'word' && p.w ? p.w : (WD[p.k] || p.k)), at: { x: p.x, y: p.y } }; });
  }
  function lines() { var out = []; var b = bossLine(); if (b) out.push(b); out.push(mainLine()); return out.concat(pinLines()); }
  ML.lines = lines;

  function loadT() { try { var v = JSON.parse(localStorage.getItem(TKEY) || 'null'); return v && v.id ? v : null; } catch (e) { return null; } }
  function saveT() { try { if (ML.tracked) localStorage.setItem(TKEY, JSON.stringify(ML.tracked)); else localStorage.removeItem(TKEY); } catch (e) {} }
  ML.tracked = loadT();
  /* the tracked line, fresh: a boss that fell, a step that moved, a pin he took off: it follows (or lets go) */
  function trackedNow() {
    if (!ML.tracked) return null; var L = lines(), id = ML.tracked.id, k = ML.tracked.kind;
    for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i];
    for (var j = 0; j < L.length; j++) if (L[j].kind === k && k !== 'pin') { ML.tracked = { id: L[j].id, kind: k }; saveT(); return L[j]; }   /* the next boss, the next step */
    ML.tracked = null; saveT(); return null;
  }
  function track(line) {
    if (!line) return false;
    if (!line.at && (line.none || line.done)) { say(line.name + ': ' + line.where + '.'); return true; }   /* nothing to track: it says so */
    if (ML.tracked && ML.tracked.id === line.id) { ML.tracked = null; saveT(); paintList(); paintBtn(); return true; }
    ML.tracked = { id: line.id, kind: line.kind }; saveT(); ML.tracks = (ML.tracks | 0) + 1;
    if (!line.at) say(line.name + ': ' + line.where + '.');   /* nothing on the map yet: it says why */
    paintList(); paintBtn();
    try { if (typeof render === 'function') render(); } catch (e) {}
    return true;
  }
  ML.track = function (id) { var L = lines(); for (var i = 0; i < L.length; i++) if (L[i].id === id || L[i].kind === id) return track(L[i]); return false; };

  /* ---- the button and the list (the tape's look, small) ---- */
  var D = { btn: null, cv: null, list: null, needle: null, css: false };
  function css() {
    if (D.css) return; D.css = true;
    var st = document.createElement('style'); st.id = 'mltrackcss';
    st.textContent = ''
      + '#mltrack{position:fixed;z-index:58;left:8px;top:70px;width:30px;height:30px;padding:0;margin:0;border:1px solid rgba(232,220,192,.5);'
      + 'background:rgba(15,16,19,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 1px 0 rgba(0,0,0,.6);cursor:pointer;touch-action:manipulation;transform-origin:0 0}'
      + '#mltrack canvas{display:block;width:28px;height:28px;image-rendering:pixelated}'
      + '#mltrack.on{border-color:#f0b44c}'
      + '#mltracklist{position:fixed;z-index:58;left:8px;top:104px;display:none;min-width:180px;max-width:min(300px,calc(100vw - 16px));padding:4px;'
      + 'background:rgba(15,16,19,.38);border:1px solid rgba(232,220,192,.35);transform-origin:0 0;'
      + 'font:700 11px BohemiaCasing,ui-monospace,monospace;letter-spacing:.8px;line-height:1.3;color:#f2e6c8;text-shadow:1px 1px 0 #000,-1px 0 0 #000,0 -1px 0 #000,1px 0 0 #000}'
      + '#mltracklist.on{display:block}'
      + '#mltracklist button{display:flex;align-items:center;gap:6px;width:100%;min-height:30px;margin:0;padding:3px 6px;border:0;border-bottom:1px solid rgba(232,220,192,.14);'
      + 'background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;text-shadow:inherit;cursor:pointer}'
      + '#mltracklist button:last-child{border-bottom:0}'
      + '#mltracklist button.tr{background:rgba(240,180,76,.16);box-shadow:inset 2px 0 0 #f0b44c}'
      + '#mltracklist b{color:#f0b44c;font-weight:700;flex:0 0 auto}'
      + '#mltracklist .bs b{color:#ff8a70}'
      + '#mltracklist i{font-style:normal;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
      + '#mltracklist .sk{flex:0 0 auto;display:inline-flex;gap:2px}'
      + '#mltracklist button.bs{flex-wrap:wrap;row-gap:1px}#mltracklist .mlwin{flex:1 0 100%;text-decoration:none;font-weight:400;font-size:10px;line-height:1.25;color:#cdb98e;white-space:normal}'   /* BOSSES EIGHT: the boss's WIN line under his row */
      + '#mltracklist .sk canvas{width:9px;height:8px;image-rendering:pixelated}'
      + '@media (prefers-reduced-motion:reduce){#mltrack,#mltracklist{transition:none}}'
      /* PHONE ONE 12/12 (VAMILY rule 238(a)(h): every button on the phone): while the game's phone is up, this button and its list are the
         phone's (slices/bohemia_phone.js: WHAT IS NEXT in its row, the list on its own page); the button still paints here, the phone
         shows its picture. On a page with no phone (a bench) it stands on the map as before */
      + 'html.boh-phone-on #mltrack,html.boh-phone-on #mltracklist{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
  }
  var SKULL = ['.XXXX.', 'XXXXXX', 'X.XX.X', 'XXXXXX', '.XXXX.', '.X..X.'];
  var FLAG = ['X.....', 'XXXXX.', 'XXXXXX', 'XXXXX.', 'X.....', 'X.....', 'X.....'];
  function skullCanvas() { var c = document.createElement('canvas'); c.width = 9; c.height = 8; drawGlyph(c.getContext('2d'), SKULL, 1, 0, INK.skull, 1); return c; }
  function topOf() {
    var t = 8; try { var bar = document.getElementById('bmtb'); if (bar) { var r = bar.getBoundingClientRect(); if (r.height > 4 && r.bottom > 0) t = Math.round(r.bottom) + 6; } } catch (e) {}
    try { var cv0 = document.querySelector('canvas#cv') || (typeof cv !== 'undefined' ? cv : null); if (cv0) { var rc = cv0.getBoundingClientRect(); if (rc.top + 6 > t) t = Math.round(rc.top) + 6; } } catch (e) {}
    return t;
  }
  function build() {
    if (D.btn || typeof document === 'undefined' || !document.body) return !!D.btn;
    css();
    var b = document.createElement('button'); b.id = 'mltrack'; b.type = 'button'; b.setAttribute('aria-label', 'what is next'); b.title = 'WHAT IS NEXT';   /* draft:true */
    var c = document.createElement('canvas'); c.width = 28; c.height = 28; b.appendChild(c);
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); ML.open ? close() : openList(); });
    var L = document.createElement('div'); L.id = 'mltracklist'; L.setAttribute('role', 'menu');
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'wheel'].forEach(function (ev) { L.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(b); document.body.appendChild(L);
    document.addEventListener('pointerdown', function (e) { if (ML.open && e.target !== b && !L.contains(e.target) && !b.contains(e.target)) close(); }, true);
    D.btn = b; D.cv = c; D.list = L;
    place(); paintBtn();
    return true;
  }
  function place() {
    if (!D.btn) return;
    var z = uiZ(), t = topOf();
    D.btn.style.top = t + 'px'; D.btn.style.transform = z !== 1 ? 'scale(' + z + ')' : '';
    D.list.style.top = Math.round(t + 30 * z + 4) + 'px'; D.list.style.transform = z !== 1 ? 'scale(' + z + ')' : '';
    D.z = z; D.top = t;
  }
  function openList() { if (!build()) return; ML.open = true; ML.opened = (ML.opened | 0) + 1; place(); paintList(); D.list.classList.add('on'); }
  function close() { ML.open = false; if (D.list) D.list.classList.remove('on'); }
  ML.openList = openList; ML.close = close;
  function paintList() {
    if (!D.list || !ML.open) return;
    var L = lines(), cur = trackedNow(); D.list.innerHTML = ''; D.rows = [];
    L.forEach(function (l) {
      var r = document.createElement('button'); r.type = 'button'; r.dataset.id = l.id; r.dataset.kind = l.kind; r.setAttribute('role', 'menuitem');
      if (l.kind === 'boss') r.className = 'bs';
      if (cur && cur.id === l.id) r.className += ' tr';
      var b = document.createElement('b'); b.textContent = l.name; r.appendChild(b);
      if (l.kind === 'boss' && l.skulls) { var sk = document.createElement('span'); sk.className = 'sk'; for (var i = 0; i < l.skulls; i++) sk.appendChild(skullCanvas()); r.appendChild(sk); }
      var w = document.createElement('i'); w.textContent = (l.kind === 'boss' && l.men ? l.men + ' MEN · ' : '') + l.where; r.appendChild(w);   /* draft:true */
      if (l.kind === 'boss' && l.win) { var wl = document.createElement('s'); wl.className = 'mlwin'; wl.textContent = 'WIN: ' + l.win; r.appendChild(wl); }   /* BOSSES EIGHT 12/12 (rule 623(b)): one small line, what he wins at his place */
      r.addEventListener('click', function (e) { e.stopPropagation(); track(l); });
      D.list.appendChild(r); D.rows.push({ id: l.id, kind: l.kind, text: r.textContent });
    });
    ML.listed = D.rows.slice();
  }
  /* the button: a flag, and once something is tracked, a needle from the middle toward it */
  function paintBtn() {
    if (!D.cv) return;
    var x = D.cv.getContext('2d'); x.clearRect(0, 0, 28, 28);
    var on = !!ML.tracked; D.btn.classList.toggle('on', on);
    if (!on || ML.ang == null) { drawGlyph(x, FLAG, 8, 6, on ? INK.ring : INK.w, 2); return; }
    var a = ML.ang, cx = 14, cy = 14, R = 10;
    x.save(); x.translate(cx, cy); x.rotate(a);
    x.fillStyle = INK.shade; x.beginPath(); x.moveTo(R + 1, 1); x.lineTo(-4, -4); x.lineTo(-2, 1); x.lineTo(-4, 6); x.closePath(); x.fill();
    x.fillStyle = INK.ring; x.beginPath(); x.moveTo(R, 0); x.lineTo(-5, -5); x.lineTo(-3, 0); x.lineTo(-5, 5); x.closePath(); x.fill();
    x.restore();
    x.fillStyle = INK.w; x.fillRect(13, 13, 2, 2);
  }

  /* ---- each map frame: the tracked spot's ring, the needle; the marks' boxes start fresh ---- */
  function begin() { ML.hits = []; ML.marks = 0; ML.cut = 0; ML.kept = 0; }
  function draw(ox, oy) {
    try {
      build();
      if (D.btn) { var z = uiZ(), t = topOf(); if (z !== D.z || t !== D.top) place(); }
      var T = trackedNow(); ML.drewRing = false; ML.trackAt = null;
      if (!T || !T.at || typeof iso !== 'function') { if (ML.ang != null) { ML.ang = null; paintBtn(); } return; }
      var q = iso(T.at.x, T.at.y, ox, oy), gy = q.sy + (typeof TH === 'number' ? TH * 0.5 : 8);
      var you = (typeof MAP_DREW !== 'undefined' && MAP_DREW && MAP_DREW.you) ? MAP_DREW.you : null, yx = you ? you.x : W() / 2, yy = you ? you.y : H() / 2;
      try { var cp = iso(city.x, city.y, ox, oy); yx = cp.sx; yy = cp.sy + TH * 0.5; } catch (e) {}
      var ang = Math.atan2(gy - yy, q.sx - yx), far = Math.hypot(gy - yy, q.sx - yx);
      ML.trackAt = { sx: Math.round(q.sx), sy: Math.round(gy), on: onGlass(q.sx, gy), far: Math.round(far) };
      if (ML.ang == null || Math.abs(ang - ML.ang) > 0.02) { ML.ang = ang; paintBtn(); }
      if (onGlass(q.sx, gy)) {   /* the ring on its ground, on the beat (the lit town's own ring) */
        var beat = 0; try { beat = mapArtBeat(); } catch (e) {}
        var rw = Math.max(14, Math.min(30, (typeof TW === 'number' ? TW : 18) * 0.7));
        g.save(); g.globalAlpha = 0.6 + 0.3 * ((beat % 2) ? 1 : 0); g.strokeStyle = INK.ring; g.lineWidth = 2;
        g.beginPath(); g.ellipse(q.sx, gy, rw, rw * 0.42, 0, 0, 7); g.stroke();
        g.globalAlpha = 1; drawGlyph(g, T.kind === 'boss' ? SKULL : FLAG, q.sx - 3, gy - rw * 0.42 - 10, T.kind === 'boss' ? INK.skull : INK.ring, 1);
        g.restore(); ML.drewRing = true;
      }
    } catch (e) { ML.err = String(e && e.message || e); }
  }

  ML.glassFit = glassFit; ML.boxOn = boxOn; ML.onGlass = onGlass;
  ML.newsOf = newsOf; ML.mark = mark; ML.MARK_W = MARK_W; ML.words = words; ML.hitAt = hitAt; ML.tapMark = tapMark; ML.say = say;
  ML.begin = begin; ML.draw = draw; ML.build = build; ML.trackedNow = trackedNow; ML.paintList = paintList;
  ML.button = function () { return D.btn; }; ML.list = function () { return D.list; };
})(typeof window !== 'undefined' ? window : this);
