/* ============================================================================
   BOHEMIA -- YOUR MAIN GUY: THE CHAIR (rule 263(b)(c), RUN THREE 10/26; REMADE BY CHARACTER TEN 12/6/26 for VAMILY rule 518)

   PAOLO 10/26: "before you start Bohemia should always be able to customize your main guy... it's probably gonna use a lot of
   the same UI stuff as when you go to the barber." PAOLO 12/6: "the character customization is bullshit and dog shit. It's
   terrible."
   WHAT WAS WRONG AT THE ROOT (rule 518): this chair picked one of 45 men rendered whole; a tap showed 'the nearest whole man who
   wears it', a double tap kept it and dimmed whatever no whole man wore with it. He scrolled other people; he never made his own.
   NOW HE IS PARTS ON ONE BODY (engine/bohemia_man_kit.js, tools/bohemia_character_the_kit.py): his skin, his cut, his hair's
   colour, his beard and his mark are layers on the one master rig, put together in the game, so EVERY combination is a whole
   man: on the map, in the fight, in the town and in the face he talks with (ONE ID, ONE WHOLE PERSON).

   THE SCREEN, FAST AND FUN ON A PHONE (518(c), rules 249 and 250):
     THE MIRROR, big: the man himself breathing (ANIMATION's idle, his own frames), his face beside him; he turns: once by
     himself when the lamp comes on, a drag turns him, a tap turns him an eighth.
     ONE ROW AT A TIME, six tabs at the thumb: CLOTHES (first, CHARACTER ELEVEN: three quarters of him on the road is his
     clothes), SKIN, HAIR, COLOUR, BEARD, MARK. A CLOTHES tile is HIM whole, standing in that outfit, his own head on. Every tile is HIS OWN FACE wearing that choice
     in his colours (never a stranger's head, never a swatch where a face can be), big enough for a thumb, all of them on the
     glass at once (nothing scrolls, nothing moves while he browses). ONE TAP PUTS IT ON: the mirror changes at once, the tile
     lights, the line under the tiles says what he wears; nothing pops up, nothing asks.
     THE DICE: a whole new man in one tap (a seed; tap again for another), clothes and all.
     UNDO (CHARACTER ELEVEN, the research's 'undo and recover'): every tap and every dice keeps what he had; UNDO puts it back,
     as many steps as he likes; dimmed when there is nothing to put back.
     NAME and GO at the thumb. GO with nothing changed keeps the origin's own man ('you'), as before; anything changed makes HIM
     (look 'main', his parts) and every screen draws him from his parts.
   THE BARBER IS THE SAME SCREEN (518(d), 263): make({mode: 'barber'}) opens on the man he already is and its button says DONE.
   NOTHING IN THE FIRST SECOND (the second votes): the lamp is off for a second, then flickers on; a tap before then does nothing.
   ANALOG HORROR at the source: one tube over the chair, an old mirror with a crack, the tape's grain under everything.

     BohemiaMainMan.get()          the record (localStorage bohemia.main.v1 {look, name, parts, origin, made, at}), or null
     BohemiaMainMan.look() / name()   his look ('main' when made, else 'you') and his name ('YOU' when none)
     BohemiaMainMan.make(o)        THE CHAIR over o.doc; o.onDone({look, name, made, parts}) on GO; o.mode 'barber' for the barber
   window.__MAIN_MAKER: what it showed, every tap, the man and the name on GO (the gate reads it). Words are attempts, draft:true.
   ============================================================================ */
(function (root) {
  'use strict';
  var KEY = 'bohemia.main.v1', QUIET = 1000, BEAT = 500;
  var BARBER_LOOK = 'person_town_20';   /* the man in the barber's apron: a rolled person of the place, his own HD face */
  var LINE = 'Sit, sit. Before the road takes you, who are you? Tap what you want and I will do it. Roll the dice if you want me to choose.';   /* draft:true; rule 552: whole sentences */
  var LINE_BARBER = 'Bueno. Sit. Same as before, or somebody new?';   /* draft:true */
  /* CLOTHES FIRST (CHARACTER ELEVEN, rule 518(a); records/BOHEMIA_CHARACTER_ELEVEN_THE_MAKER_PLAYERS_LOVE_RESEARCH_12_6_26.md s4:
     three quarters of the man on the road is his clothes, Battle Brothers' paper doll) */
  var TABS = [{ id: 'outfit', word: 'CLOTHES' }, { id: 'skin', word: 'SKIN' }, { id: 'hair', word: 'HAIR' }, { id: 'colour', word: 'COLOUR' }, { id: 'beard', word: 'BEARD' }, { id: 'mark', word: 'MARK' }];
  var KEYS = ['outfit', 'skin', 'hair', 'colour', 'beard', 'mark'];

  function get() { try { var m = JSON.parse(root.localStorage.getItem(KEY) || 'null'); return m && typeof m === 'object' && m.look ? m : null; } catch (e) { return null; } }
  function look() { var m = get(); return (m && m.look) || 'you'; }
  function name() { var m = get(); return (m && m.name) || 'YOU'; }
  function put(m) { try { root.localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} return m; }
  function clear() { try { root.localStorage.removeItem(KEY); } catch (e) {} }
  function same(a, b) { return KEYS.every(function (k) { return (a[k] || null) === (b[k] || null); }); }

  function css(doc) {
    if (doc.getElementById('mainmaker-css')) return;
    var st = doc.createElement('style'); st.id = 'mainmaker-css';
    st.textContent = ''
      + '#mainmaker{position:fixed;inset:0;z-index:2147483001;background:#070504;color:#e9dcc4;overflow:hidden;display:flex;flex-direction:column;'
      + 'font:13px/1.3 ui-monospace,Menlo,Consolas,monospace;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;'
      + 'padding:max(8px,env(safe-area-inset-top)) 10px max(8px,env(safe-area-inset-bottom));box-sizing:border-box;gap:6px}'
      + '#mainmaker *{box-sizing:border-box}'
      + '#mainmaker .grain{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;opacity:.08;pointer-events:none;z-index:3}'
      + '#mainmaker .tube{position:absolute;left:0;right:0;top:0;height:46%;pointer-events:none;z-index:0;background:radial-gradient(ellipse at 50% 0,rgba(236,226,190,.13),transparent 70%)}'
      + '#mainmaker .dark{position:absolute;inset:0;background:#050403;z-index:4;pointer-events:none;animation:mmlamp 1.45s linear forwards}'
      + '@keyframes mmlamp{0%{opacity:1}62%{opacity:1}66%{opacity:.35}70%{opacity:.92}75%{opacity:.18}80%{opacity:.62}86%{opacity:.08}100%{opacity:0}}'
      + '#mainmaker .wrap{position:relative;z-index:1;flex:1;min-height:0;display:flex;flex-direction:column;gap:6px}'
      + '#mainmaker .left,#mainmaker .right{display:flex;flex-direction:column;gap:6px;min-height:0;min-width:0}'
      + '#mainmaker .left{flex:1 1 auto}#mainmaker .right{flex:0 0 auto}'
      + '#mainmaker .who{display:flex;gap:8px;align-items:center;min-height:44px;flex:none}'
      + '#mainmaker .who canvas{width:44px;height:44px;flex:0 0 44px;border:1px solid #3a2f24;border-radius:3px;background:#0b0907;image-rendering:pixelated}'
      + '#mainmaker .who .nm{color:#d9a85a;font-size:11px;letter-spacing:2px}#mainmaker .who p{margin:2px 0 0;font-size:12px;line-height:1.25}'
      + '#mainmaker .mirror{position:relative;flex:1 1 0;min-height:150px;display:flex;align-items:flex-end;justify-content:center;padding:6px;'
      + 'border:2px solid #3b3024;border-radius:3px;background:radial-gradient(ellipse at 50% 30%,#1d1812 0,#0d0a08 62%,#080605 100%);'
      + 'box-shadow:inset 0 0 0 1px #0a0806,inset 0 0 30px rgba(0,0,0,.9),0 0 0 1px #5b4934,0 3px 0 #000;overflow:hidden;touch-action:none}'
      + '#mainmaker .mirror canvas{image-rendering:pixelated;image-rendering:crisp-edges}'
      + '#mainmaker .mirror canvas.crack{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.55}'
      + '#mainmaker .mirror canvas.hd{position:absolute;left:6px;top:6px;z-index:2;image-rendering:auto;border:1px solid #3a2f24;border-radius:3px;background:#0b0907;box-shadow:0 2px 0 #000;filter:contrast(1.08) saturate(.82) sepia(.12)}'
      + '#mainmaker .mirror canvas.body{filter:contrast(1.06) saturate(.85) sepia(.1)}'
      + '#mainmaker .dice{position:absolute;right:6px;top:6px;z-index:2;width:52px;height:52px;border:1px solid #6f5126;border-radius:4px;cursor:pointer;'
      + 'background:linear-gradient(180deg,#2a2016,#17110b);box-shadow:inset 0 1px 0 rgba(255,235,200,.12),0 2px 0 #000;color:#f4cf7c;font:inherit;font-size:10px;letter-spacing:1px;padding:0;touch-action:manipulation}'
      + '#mainmaker .dice svg{display:block;margin:4px auto 1px;width:26px;height:26px}'
      + '#mainmaker .undo{position:absolute;right:6px;top:64px;z-index:2;width:52px;height:44px;border:1px solid #3a2f24;border-radius:4px;cursor:pointer;'
      + 'background:linear-gradient(180deg,#1d1610,#100c08);color:#d9a85a;font:inherit;font-size:10px;letter-spacing:1px;padding:0;touch-action:manipulation}'
      + '#mainmaker .undo svg{display:block;margin:3px auto 1px;width:20px;height:16px}#mainmaker .undo.off{opacity:.35;cursor:default}'
      + '#mainmaker .turn{position:absolute;bottom:6px;z-index:2;width:44px;height:44px;border:1px solid #3a2f24;border-radius:50%;background:rgba(10,8,6,.7);color:#d9a85a;font:inherit;font-size:18px;cursor:pointer;touch-action:manipulation;padding:0}'
      + '#mainmaker .turn.l{left:6px}#mainmaker .turn.r{right:6px}'
      + '#mainmaker .tabs{display:flex;gap:4px;flex:none}'
      + '#mainmaker .tab{flex:1;min-height:44px;border:1px solid #3a2f24;border-radius:3px;background:linear-gradient(#0c0907,#17120d);color:#b9a684;font:inherit;font-size:11px;letter-spacing:1px;cursor:pointer;padding:0;touch-action:manipulation}'
      + '#mainmaker .tab.on{border-color:#d9a85a;color:#1a120a;background:linear-gradient(180deg,#f2d28a 0 46%,#d9a85a 46% 100%);box-shadow:inset 0 1px 0 #fff0c4}'
      + '#mainmaker .grid{display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px;overflow:hidden;flex:none;padding:2px}'
      + '#mainmaker .tile{position:relative;padding:0;margin:0;border:1px solid #2a2119;border-radius:4px;cursor:pointer;overflow:hidden;touch-action:manipulation;'
      + 'background:radial-gradient(ellipse at 50% 35%,#211a13,#0c0907 75%);box-shadow:inset 0 2px 7px rgba(0,0,0,.9),inset 0 -1px 0 rgba(255,235,200,.06)}'
      + '#mainmaker .tile canvas{position:absolute;inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);filter:contrast(1.06) saturate(.85) sepia(.1)}'
      + '#mainmaker .tile canvas.man{image-rendering:pixelated;image-rendering:crisp-edges}'
      + '#mainmaker .tile.on{outline:2px solid #f4cf7c;outline-offset:1px;box-shadow:inset 0 2px 7px rgba(0,0,0,.9),0 0 10px rgba(244,207,124,.35)}'
      + '#mainmaker .tile.on::after{content:"";position:absolute;right:3px;top:3px;width:8px;height:8px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff1c9 0 18%,#e8b04a 18% 60%,#6b4512 60%)}'
      + '#mainmaker .facts{min-height:34px;flex:none;display:flex;align-items:center;padding:3px 10px;border:1px solid #2a2119;border-radius:3px;background:#0d0a08;'
      + 'color:#d9c8a6;font-size:12px;letter-spacing:1px;line-height:1.3}'
      + '#mainmaker .namebar{display:flex;align-items:center;gap:8px;flex:none}'
      + '#mainmaker .namebar b{color:#d9a85a;font-size:11px;letter-spacing:1px;width:40px;flex:none}'
      + '#mainmaker input{flex:1;min-width:0;min-height:48px;font:inherit;font-size:16px;letter-spacing:3px;text-transform:uppercase;color:#f4cf7c;'
      + 'background:linear-gradient(#0c0907,#15100c);border:1px solid #3a2f24;border-radius:3px;padding:6px 10px;box-shadow:inset 0 2px 6px rgba(0,0,0,.85);outline:none}'
      + '#mainmaker input:focus{border-color:#d9a85a}#mainmaker input::placeholder{color:#8d7c5e}'
      + '#mainmaker .go{flex:0 0 34%;min-height:48px;font:inherit;font-size:18px;font-weight:700;letter-spacing:6px;color:#1a120a;cursor:pointer;'
      + 'background:linear-gradient(180deg,#f2d28a 0 46%,#d9a85a 46% 100%);border:1px solid #6f5126;border-radius:3px;'
      + 'box-shadow:inset 0 1px 0 #fff0c4,inset 0 -2px 0 #8a6427,0 2px 0 #000,0 3px 6px rgba(0,0,0,.6);touch-action:manipulation}'
      + '#mainmaker .go:active{box-shadow:inset 0 2px 0 #8a6427,0 1px 0 #000}'
      /* the computer, the glass wider than tall: the mirror on the left, the rows on the right */
      + '@media (min-aspect-ratio:1/1){#mainmaker .wrap{flex-direction:row;gap:12px}#mainmaker .left{flex:0 0 42%}#mainmaker .right{flex:1 1 auto;justify-content:flex-end}}'
      /* WIDE ONE 12/14 (ask row 1172, Paolo's laptop shot: the rows sat at the foot of the right half and its top 680 points were empty):
         on a laptop the right half is the choices: the tabs on top, the tiles filling the column (bigger, the faces drawn at 128),
         what he wears, his name and GO at its foot. A phone on its side (under 500 tall) keeps its rows at the foot */
      + '@media (min-aspect-ratio:1/1) and (min-height:500px){#mainmaker .right{justify-content:flex-start}#mainmaker .grid{flex:1 1 0;min-height:0}#mainmaker .grid.lines{align-content:flex-start}#mainmaker .facts{margin-top:auto}}'
      /* THE PHONE UPRIGHT (EYES ONE 12/13): he stands at his own pixels (about 110 points tall), so the mirror is as tall as he and its
         buttons need, never a dark well over a small man; the rows below take the room it gave back */
      + '@media (max-aspect-ratio:999/1000){#mainmaker .left{flex:0 0 auto}#mainmaker .mirror{flex:0 0 auto;height:var(--mm-h,172px)}'
      + '#mainmaker .right{flex:1 1 auto}#mainmaker .grid{flex:1 1 0;min-height:0}}'
      + '#mainmaker .grid.lines{justify-content:center;align-content:center}#mainmaker .grid .br{flex-basis:100%;height:0;display:block}';
    (doc.head || doc.documentElement).appendChild(st);
  }

  function make(o) {
    o = o || {};
    var doc = o.doc || document, KIT = root.BohemiaManKit, barber = o.mode === 'barber';
    var defName = String(o.defaultName || name() || 'YOU').toUpperCase();
    var S = root.__MAIN_MAKER = { origin: o.origin || null, mode: barber ? 'barber' : 'start', shown: Date.now(), armedAt: null, taps: [], tab: 'outfit',
      man: null, parts: null, name: null, done: null, made: null, kit: !!KIT, drew: { mirror: 0, tiles: 0, face: 0, stills: 0 }, turned: 0, dice: 0, undone: 0 };
    css(doc);
    var old = doc.getElementById('mainmaker'); if (old) old.remove();
    var el = function (t, c, par) { var e = doc.createElement(t); if (c) e.className = c; if (par) par.appendChild(e); return e; };
    var w = el('div'); w.id = 'mainmaker'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', barber ? 'the barber' : 'make your main guy');
    el('div', 'tube', w);
    var wrap = el('div', 'wrap', w), L = el('div', 'left', wrap), R = el('div', 'right', wrap);
    /* THE BARBER, speaking from his own face (text comes from a mouth with a portrait) */
    var who = el('div', 'who', L), bf = el('canvas', '', who); bf.width = bf.height = 64;
    var say = el('div', '', who), bn = el('div', 'nm', say); bn.textContent = 'THE BARBER';
    var bl = el('p', '', say); bl.textContent = barber ? LINE_BARBER : LINE;
    /* THE MIRROR */
    var mir = el('div', 'mirror', L), crack = el('canvas', 'crack', mir); crack.width = 120; crack.height = 160;
    var bc = el('canvas', 'body', mir), hc = el('canvas', 'hd', mir);
    var dice = el('button', 'dice', mir); dice.type = 'button'; dice.setAttribute('aria-label', 'a new man');
    dice.innerHTML = '<svg viewBox="0 0 26 26"><rect x="3" y="3" width="20" height="20" rx="4" fill="#e9dcc4" stroke="#2a2016" stroke-width="1.5"/>'
      + '<circle cx="8" cy="8" r="2" fill="#2a2016"/><circle cx="13" cy="13" r="2" fill="#2a2016"/><circle cx="18" cy="18" r="2" fill="#2a2016"/><circle cx="18" cy="8" r="2" fill="#2a2016"/><circle cx="8" cy="18" r="2" fill="#2a2016"/></svg>DICE';
    var undo = el('button', 'undo off', mir); undo.type = 'button'; undo.setAttribute('aria-label', 'undo');
    undo.innerHTML = '<svg viewBox="0 0 20 16"><path d="M7 2 L2 6 L7 10 M2 6 H12 A5 5 0 0 1 12 16" fill="none" stroke="#d9a85a" stroke-width="2"/></svg>UNDO';
    var tl = el('button', 'turn l', mir), tr = el('button', 'turn r', mir); tl.type = tr.type = 'button'; tl.textContent = '◀'; tr.textContent = '▶';
    tl.setAttribute('aria-label', 'turn him left'); tr.setAttribute('aria-label', 'turn him right');
    /* THE ROWS, one at a time */
    var tabs = el('div', 'tabs', R), grid = el('div', 'grid', R), facts = el('div', 'facts', R);
    var nb = el('div', 'namebar', R), nl = el('b', '', nb); nl.textContent = 'NAME';
    var inp = el('input', '', nb); inp.type = 'text'; inp.maxLength = 14; inp.placeholder = defName; inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'characters'); inp.setAttribute('spellcheck', 'false'); inp.setAttribute('aria-label', 'his name');
    if (barber && get() && get().name) inp.value = get().name;
    var go = el('button', 'go', nb); go.type = 'button'; go.textContent = barber ? 'DONE' : 'GO';
    var gc = el('canvas', 'grain', w); gc.width = 120; gc.height = 90;
    el('div', 'dark', w);
    (doc.body || doc.documentElement).appendChild(w);

    (function () { var x = crack.getContext('2d'), s = 9871, rnd = function () { s = (s * 1103515245 + 12345) >>> 0; return (s >>> 8) / 16777216; };
      x.strokeStyle = 'rgba(214,200,170,.35)'; x.lineWidth = 0.6; x.beginPath(); var px = 92, py = 0; x.moveTo(px, py);
      for (var i = 0; i < 9; i++) { px += (rnd() - .62) * 14; py += 6 + rnd() * 14; x.lineTo(px, py); }
      x.stroke(); x.beginPath(); x.moveTo(px - 4, py - 30); x.lineTo(px - 18, py - 16); x.stroke(); })();

    var cur = null, start = null, tab = 'outfit', hist = [], f = 0, done = false, t0 = performance.now(), raf = 0, timers = [], ROWS = null, tiles = [];
    var DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
    function word(row, id) {
      if (row === 'hair' && (id === 'own' || id === 'buzz')) return id === 'own' ? 'HIS OWN CUT' : 'BUZZ CUT';
      var r = ROWS && ROWS[row] || []; for (var i = 0; i < r.length; i++) if (r[i].id === id) return r[i].label; return '-'; }
    function line() {
      if (!cur || !ROWS) { facts.textContent = ''; return; }
      facts.textContent = word('outfit', cur.outfit) + ' · ' + word('skin', cur.skin) + ' SKIN · ' + word('hair', cur.hair) + ' · ' + word('colour', cur.colour) + ' HAIR · '
        + (cur.beard ? word('beard', cur.beard) : 'NO BEARD') + (cur.mark ? ' · ' + word('mark', cur.mark) : '');
    }
    /* the grid: every choice of the row on the glass at once, each tile the biggest square that lets all of them fit */
    var TALL = 1.4;   /* a CLOTHES tile is the whole man, so it stands taller than it is wide */
    function tileSize(n, tall) {
      var gw = grid.clientWidth || R.clientWidth || 360, room = Math.max(120, availH()), best = 44, k = tall ? TALL : 1;
      /* a CLOTHES row stands on ONE line when it can (the mirror keeps its room on a phone) and grows on a big screen: the
         man in a tile is pixel art, drawn at a whole number of screen pixels, so a bigger tile is a sharper man, not a blur */
      /* WIDE ONE 12/14: a laptop's column is the grid's own height: as few even lines as give the biggest tile, up to 260 */
      if (tall && bigWide()) { var big2 = 0, per2 = n;
        for (var rw = 1; rw <= n; rw++) { var pr = Math.ceil(n / rw), s3 = Math.min(320, Math.floor((gw - 4 - 4 * (pr - 1)) / pr), Math.floor((room - 4 * rw) / rw / k));
          if (s3 > big2) { big2 = s3; per2 = pr; } }
        if (big2 >= 60) { tilePer = per2; return big2; } }
      if (tall && !upright()) { var one = Math.min(168, Math.floor((gw - 4 - 4 * (n - 1)) / n), Math.floor((room - 4) / k));   /* the grid's 2 px padding a side, 4 px between */ if (one >= 60) return one; }
      /* UPRIGHT (EYES ONE 12/13): the mirror gave its room back, so the CLOTHES row takes as few lines as give the biggest tiles (the
         man inside never grows past his own pixels: drawStill), never more than the room */
      if (tall) { var big = 0, bestPer = n, fit = manTile();
        for (var rows = 1; rows <= n; rows++) { var per = Math.ceil(n / rows), s2 = Math.min(168, fit, Math.floor((gw - 4 - 4 * (per - 1)) / per));
          if (rows * (Math.round(s2 * k) + 4) <= room && s2 > big) { big = s2; bestPer = per; } }   /* the fewest even lines that give the biggest tile he fills */
        if (big >= 60) { tilePer = bestPer; return big; } }
      for (var sz = bigWide() ? 160 : 96; sz >= 44; sz -= 2) { var per = Math.max(1, Math.floor((gw + 4) / (sz + 4))); if (Math.ceil(n / per) * (Math.round(sz * k) + 4) <= room) { best = sz; break; } }
      return best;
    }
    /* a laptop (or any glass wider than tall and at least 500 points tall): the CSS's (min-aspect-ratio:1/1) and (min-height:500px) */
    function bigWide() { var v = doc.defaultView || root; return !upright() && v.innerHeight >= 500; }
    function upright() { var v = doc.defaultView || root; return v.innerWidth * 1000 <= v.innerHeight * 999; }   /* the CSS's (max-aspect-ratio:999/1000) */
    function faceN(sz) { var d = Math.min(3, (doc.defaultView || root).devicePixelRatio || 1); return sz * d > 110 ? 128 : 96; }   /* WIDE ONE: a big tile's face is the kit's 128 (it composes at 64 and 128, never stretched past it) */
    /* the CLOTHES tile he fills standing at his own pixels (drawStill's cap): his height at that size, the canvas's 2 px inset a side
       and drawStill's 3 px floor and air over his hair, as a tile's width (TALL) */
    var tilePer = 0;
    function manTile() { var d = Math.min(3, (doc.defaultView || root).devicePixelRatio || 1), dT = Math.max(1, Math.floor(d + 1e-6));
      return Math.max(60, Math.floor((Math.ceil((FOOT[1] - TOP + 4) * dT / d) + 14) / TALL)); }
    function availH() {
      var land = (doc.defaultView || root).innerWidth >= (doc.defaultView || root).innerHeight;
      var H = (doc.defaultView || root).innerHeight;
      if ((!land && upright()) || bigWide()) { var gh = grid.clientHeight; if (gh > 60) return gh - 4; }   /* upright the grid is the room the mirror left (its 2 px padding a side); on a laptop the column's (WIDE ONE) */
      return land ? H - 44 - 34 - 48 - 24 - 40 : Math.round(H * 0.40);
    }
    function buildTab(id) {
      tab = id; S.tab = id; grid.textContent = ''; tiles = [];
      tabs.querySelectorAll('.tab').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === id); b.setAttribute('aria-pressed', b.dataset.tab === id ? 'true' : 'false'); });
      tilePer = 0; var list = ROWS[id] || [], tall = id === 'outfit', sz = tileSize(list.length, tall);
      grid.classList.toggle('lines', tilePer > 0);
      list.forEach(function (it, i) {
        if (tilePer > 0 && i > 0 && i % tilePer === 0) { var br = el('i', 'br', grid); br.setAttribute('aria-hidden', 'true'); }   /* even lines, centred (EYES ONE 12/13) */
        var t = el('button', 'tile', grid); t.type = 'button'; t.style.width = sz + 'px'; t.style.height = Math.round(sz * (tall ? TALL : 1)) + 'px'; t.dataset.row = id; t.dataset.v = it.id === null ? '' : it.id;
        t.setAttribute('aria-label', it.label); t.title = it.label;
        var c = el('canvas', '', t), dpr = Math.min(3, (doc.defaultView || root).devicePixelRatio || 1);
        if (tall) { c.width = Math.round((sz - 4) * dpr); c.height = Math.round((Math.round(sz * TALL) - 4) * dpr); c.className = 'man'; } else c.width = c.height = faceN(sz);
        var e = { t: t, c: c, row: id, v: it.id, label: it.label, key: '' };
        t.addEventListener('click', function () { pickTile(e); });
        tiles.push(e);
      });
      paintTiles(); mark(); sizeBody();   /* the grid takes its room: the mirror has the rest */
    }
    function mark() { tiles.forEach(function (e) { var on = cur && (cur[e.row] || null) === (e.v || null); e.t.classList.toggle('on', !!on); e.t.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    /* a tile is HIS face wearing that choice, in his colours: drawn when its pictures are in, again when anything else he wears changes */
    /* NEVER CHOPPY (rule 480(c)): the tiles are painted a few a frame (6 ms of each), never all in one */
    var PQ = [], pumping = false;
    function pump() {
      if (pumping) return; pumping = true;
      root.requestAnimationFrame(function go() { var t = performance.now();
        while (PQ.length && performance.now() - t < 6) { try { PQ.shift()(); } catch (e) {} }
        if (PQ.length && !done) root.requestAnimationFrame(go); else pumping = false; });
    }
    function paintTiles(force) {
      if (!KIT || !cur) return;
      if (force) tiles.forEach(function (e) { if (e.row === 'outfit') e.key = ''; });   /* the 4x sheets came in: the CLOTHES tiles again */
      tiles.forEach(function (e) {
        var q = Object.assign({}, cur); q[e.row] = e.v; var k = JSON.stringify(q);
        if (e.key === k) return; e.key = k;
        if (e.row === 'outfit') {   /* a CLOTHES tile: HIM, whole, standing, facing us, in that outfit, his own head on */
          var still1 = function () { KIT.want(q, function () { PQ.push(function () { if (e.key !== k || done) return; var st = KIT.still(q); if (!st) return; drawStill(e.c, st); S.drew.stills++; S.drew.tiles++; }); pump(); }, 'still'); };
          if (hdOK && bigWide() && KIT.wantHD) { KIT.wantHD(q, function (ok) { if (!ok) { still1(); return; } PQ.push(function () { if (e.key !== k || done) return; var st = KIT.frameHD(q, 'S'); if (!st) { still1(); return; } drawStill(e.c, st, true); S.drew.stills++; S.drew.tiles++; S.drew.hd = (S.drew.hd | 0) + 1; }); pump(); }); return; }   /* WIDE ONE: the 4x turn in a laptop's tile */
          still1();
          return;
        }
        var mine = [cur.hair, cur.beard, cur.mark].filter(function (v) { return v && v !== e.v; });   /* what he wears from its own sheet, the tile's choice from the front faces */
        KIT.want(q, function () { PQ.push(function () { if (e.key !== k || done) return; var N = e.c.width, fc = KIT.face(q, 'rest', N); if (!fc) return;
          var x = e.c.getContext('2d'); x.clearRect(0, 0, N, N); x.drawImage(fc, 0, 0, N, N); S.drew.tiles++; }); pump(); }, 'tile', mine);
      });
    }
    /* the man cut to what is drawn and stood in the tile, his feet on its floor, as big as the tile lets him be */
    function drawStill(c, st, hd4) {
      var d = st.getContext('2d').getImageData(0, 0, st.width, st.height).data, x0 = st.width, x1 = -1, y0 = st.height, y1 = -1;
      for (var y = 0; y < st.height; y++) for (var xx = 0; xx < st.width; xx++) if (d[(y * st.width + xx) * 4 + 3]) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < 0) return;
      var w = x1 - x0 + 1, h = y1 - y0 + 1, k = Math.min((c.width - 8) / w, (c.height - 6) / h), x = c.getContext('2d');
      if (k >= 2) k = Math.floor(k);   /* a whole number of screen pixels a pixel of him: crisp */
      if (hd4) { x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = k % 1 !== 0; x.imageSmoothingQuality = 'high';
        x.drawImage(st, x0, y0, w, h, Math.round((c.width - w * k) / 2), Math.round(c.height - 3 - h * k), Math.round(w * k), Math.round(h * k)); return; }   /* WIDE ONE: a 4x turn fills the tile, reduced smooth */
      /* and never past his own pixels (EYES ONE 12/13, the 9/21 law): the tile's canvas is the glass's pixels, so no more of them
         for one of his than the glass has for one point of the page */
      var dT = Math.max(1, Math.floor(Math.min(3, (doc.defaultView || root).devicePixelRatio || 1) + 1e-6)); if (k > dT && upright()) k = dT;   /* sideways and on a laptop the tile holds him as big as it can, whole pixels (ask row 1172) */
      x.clearRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = k < 1; x.imageSmoothingQuality = 'high';
      x.drawImage(st, x0, y0, w, h, Math.round((c.width - w * k) / 2), Math.round(c.height - 3 - h * k), Math.round(w * k), Math.round(h * k));
    }
    function wear(p, why) {
      cur = KIT.clean(p); S.parts = Object.assign({}, cur); S.man = same(cur, start) ? (barber ? look() : 'you') : 'main';
      bodyKey = ''; frames = {}; line(); mark();
      KIT.want(cur, function () { if (done) return; measure(); sizeBody(); bodyKey = ''; paintTiles(); });
      hdFrames = {}; hdAsk();
    }
    /* WIDE ONE 12/14 (ask row 1172): on a laptop the mirror and the CLOTHES tiles draw his eight standing turns rendered at four times
       (engine/bohemia_man_kit.js frameHD; man_kit/hd/): as big as 12/14c made him, sixteen times the detail. The 4x pass is his
       standing turns, so on a laptop he stands still in the mirror (his breathing idle is the 1x kit's, on a phone); an outfit or a
       part with no 4x sheet keeps the 1x man. window.__MIRROR_NO_HD: the 1x mirror (a checker's switch) */
    var hdOK = false, hdFrames = {}, HDK = 0, HDTOP = 0, hdFor = '';
    function hdAsk() {
      if (!KIT || !KIT.wantHD || !cur || !bigWide() || root.__MIRROR_NO_HD) { hdOK = false; return; }
      var want = JSON.stringify(cur); hdFor = want;
      KIT.wantHD(cur, function (ok) { if (done || hdFor !== want) return; hdOK = !!ok; hdFrames = {}; if (ok) hdMeasure(); bodyKey = ''; sizeBody(); paintTiles(true); });
    }
    function hdMeasure() {
      var c = KIT.frameHD(cur, 'S'); if (!c) return; hdFrames.S = c;
      var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, top = c.height;
      for (var y = 0; y < c.height && top === c.height; y++) for (var x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3]) { top = y; break; }
      HDTOP = top;
    }
    function armed() { return S.armedAt != null; }
    /* UNDO (the research's 'undo and recover'): every tap and every dice keeps what he had, one tap puts it back, as many as he likes */
    function remember() { if (cur) { hist.push(Object.assign({}, cur)); if (hist.length > 64) hist.shift(); } undo.classList.toggle('off', !hist.length); undo.setAttribute('aria-disabled', hist.length ? 'false' : 'true'); S.history = hist.length; }
    function pickTile(e) {
      if (!armed() || done) return;
      S.taps.push({ row: e.row, v: e.v, t: Date.now() - S.shown });
      if ((cur[e.row] || null) === (e.v || null)) return;   /* the one he wears already: nothing to change, nothing to undo */
      remember();
      var p = Object.assign({}, cur); p[e.row] = e.v; wear(p, 'tap');
    }
    undo.addEventListener('click', function () { if (!armed() || done || !hist.length) return; S.undone++; S.taps.push({ undo: true, t: Date.now() - S.shown });
      var p = hist.pop(); undo.classList.toggle('off', !hist.length); undo.setAttribute('aria-disabled', hist.length ? 'false' : 'true'); S.history = hist.length; wear(p, 'undo'); });
    TABS.forEach(function (tb) { var b = el('button', 'tab', tabs); b.type = 'button'; b.dataset.tab = tb.id; b.textContent = tb.word;
      b.addEventListener('click', function () { if (!armed() || done) return; S.taps.push({ tab: tb.id, t: Date.now() - S.shown }); buildTab(tb.id); }); });
    dice.addEventListener('click', function () { if (!armed() || done || !KIT) return; S.dice++; S.taps.push({ dice: true, t: Date.now() - S.shown });
      remember(); wear(KIT.random(Date.now() + S.dice * 7919), 'dice'); });
    inp.addEventListener('input', function () { var v = inp.value.toUpperCase().replace(/[^A-Z' -]/g, '').replace(/\s+/g, ' '); if (v !== inp.value) inp.value = v; });
    inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') inp.blur(); });

    /* his face beside him: composed from the same parts (ONE ID, ONE WHOLE PERSON) */
    function drawHead() {
      if (!KIT || !cur) return; var fc = KIT.face(cur, 'rest', 128); if (!fc) return;
      var x = hc.getContext('2d'); x.clearRect(0, 0, hc.width, hc.height); x.drawImage(fc, 0, 0, hc.width, hc.height); hc.dataset.face = 'kit'; S.drew.face++;
    }
    /* his body: his own breathing idle (ANIMATION's poses and timeline), at the biggest whole number of screen pixels to the render's
       that stands him in the glass from his feet to the top of his hair (measured off his own standing still, so a big cut makes him
       step back a size, never run off the glass) */
    var z = 2, bodyKey = '', frames = {}, BW = 82, BH = 121, MW = 0, MH = 0, FOOT = [41, 110], TOP = 0;
    function hdOf() { return MW >= 460 ? 144 : 96; }
    function measure() {   /* his height in the render: the first drawn row of his standing still, from his feet */
      var K = KIT && KIT.loaded(); if (!K || !cur) return;
      FOOT = [K.fight.foot[0] + K.fight.origin[0], K.fight.foot[1] + K.fight.origin[1]];
      var c = KIT.frame(cur, 'S'); if (!c) return;
      var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, top = c.height;
      for (var y = 0; y < c.height && top === c.height; y++) for (var x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3]) { top = y; break; }
      TOP = top;
    }
    /* HE NEVER GROWS PAST HIS OWN PIXELS (EYES ONE 12/13, the coordinator's eyes item 6, records/BOHEMIA_COORDINATOR_EYES_12_13_26.md;
       the 9/21 law THE GROUND MAY ZOOM, THE PERSON MAY NOT). MEASURED BEFORE: his art is a soft render 28 x 108 pixels, and the
       mirror blew it up three times on a phone upright (nine of the phone's own pixels for one of his) and the canvas was the
       page's size, so the browser stretched it again: the smear next to the sharp face. NOW the mirror's canvas is the glass's own
       pixels (the page's size times the device's), and he is drawn at a WHOLE number of the glass's pixels for one of his, never
       more than one of his to one point of the page: the size his art holds, smoothing off. Smaller and sharp beats big and smeared. */
    var DPR = 1, DZ = 1;
    function dprOf() { var d = +((doc.defaultView || root).devicePixelRatio) || 1; return Math.max(1, Math.min(4, d)); }
    function sizeBody() {
      var K = KIT && KIT.loaded(); if (K) { BW = K.body_box[2] - K.body_box[0]; BH = K.body_box[3] - K.body_box[1]; }
      var tall = Math.max(40, FOOT[1] - TOP + 10);
      DPR = dprOf();
      DZ = Math.max(1, Math.floor(DPR + 1e-6));   /* the glass's pixels for one of his: whole, and no more than one point of the page */
      /* BIG ON A BIG GLASS (ask row 1172, Paolo 12/14 on his 1920 x 1080 laptop: 'why is our guy so tiny on this big ass screen'):
         one point a pixel of his left him 108 points tall in a mirror 780 tall. Sideways and on a laptop he is drawn as big as the
         mirror holds him, still a WHOLE number of the glass's pixels for one of his (crisp blocks, never the browser's smear the
         9/21 law and EYES ONE fought); upright the phone keeps its size (the mirror is cut to him there) */
      if (!upright()) DZ = 64;
      /* upright the mirror is as tall as he is at that size (his feet 6 off its floor, a little air over his hair) and its buttons
         (DICE, UNDO and the turn under them: 172) */
      if (upright()) mir.style.setProperty('--mm-h', Math.max(172, Math.ceil(tall * DZ / DPR) + 30) + 'px'); else mir.style.removeProperty('--mm-h');
      var r = mir.getBoundingClientRect(); MW = Math.max(1, Math.floor(r.width - 4)); MH = Math.max(1, Math.floor(r.height - 4));
      while (DZ > 1 && (tall * DZ / DPR > MH - 10 || BW * 0.7 * DZ / DPR > MW - 16)) DZ--;   /* and he fits the glass */
      z = DZ / DPR;
      /* WIDE ONE: the 4x man as big as the mirror holds him (a whole number of the glass's pixels for one of his from 2 up; between 1
         and 2 the 4x picture is drawn smooth, a reduction of sixteen times the detail, never a blow-up of the 1x) */
      HDK = 0; var HB = KIT && KIT.hd && KIT.hd();
      if (hdOK && HB && bigWide()) { var hTall = HB.foot[1] - HDTOP + 10 * HB.scale, kk = Math.min((MH * DPR - 10 * DPR) / hTall, (MW * DPR - 16 * DPR) / (HB.W * 0.7));
        if (kk >= 2) kk = Math.floor(kk); if (kk * HB.scale >= DZ * 0.9) HDK = Math.round(kk * 1000) / 1000; }
      bc.width = Math.max(1, Math.round(MW * DPR)); bc.height = Math.max(1, Math.round(MH * DPR));
      bc.style.width = MW + 'px'; bc.style.height = MH + 'px'; bc.style.position = 'absolute'; bc.style.left = bc.style.top = '2px';
      hc.width = hc.height = hdOf(); hc.style.width = hc.style.height = hdOf() + 'px'; bodyKey = ''; drawHead(); S.zoom = +z.toFixed(3);
      S.body = { dz: DZ, dpr: +DPR.toFixed(3), css: +z.toFixed(3), canvas: [bc.width, bc.height], page: [MW, MH], smooth: false };
    }
    function poseNow(now) {
      var K = KIT.loaded(), I = root.BohemiaIdles, at = null;
      try { at = I && I.at ? I.at('main:maker', now - t0, { set: 'bare', since: 0 }) : null; } catch (e) { at = null; }
      var p = at && at.pose, i = K.idles.indexOf(p);
      if (i < 0) { var br = ['C', 'R_out', 'R_mid', 'R_in', 'R_in', 'R_mid', 'R_out', 'C'], k = Math.floor((now - t0) / (BEAT / 3)) % 24; i = K.idles.indexOf(br[Math.floor(k / 3)]); }
      return Math.max(0, i);
    }
    var RIG = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    function drawBody(now) {
      if (!KIT || !cur || !KIT.loaded()) return;
      if (HDK > 0) { var hd = DIRS[f % 8], hk = 'hd:' + hd + ':' + HDK + ':' + bc.width; if (hk === bodyKey) return;
        var hc4 = hdFrames[hd]; if (!hc4) { hc4 = KIT.frameHD(cur, hd); if (hc4) hdFrames[hd] = hc4; }
        if (hc4) { var HB = KIT.hd(), x4 = bc.getContext('2d'); bodyKey = hk;
          x4.imageSmoothingEnabled = HDK % 1 !== 0; x4.imageSmoothingQuality = 'high'; x4.clearRect(0, 0, bc.width, bc.height);
          x4.drawImage(hc4, Math.round(bc.width / 2 - HB.foot[0] * HDK), Math.round(bc.height - 6 * DPR - HB.foot[1] * HDK), Math.round(hc4.width * HDK), Math.round(hc4.height * HDK));
          bc.dataset.body = 'kit4'; bc.dataset.facing = hd; S.drew.mirror++;
          S.body.drawn = [hc4.width, hc4.height, Math.round(hc4.width * HDK), Math.round(hc4.height * HDK)]; S.body.hd = HDK; S.body.smooth = !!x4.imageSmoothingEnabled; return; } }
      var d = DIRS[f % 8], K = KIT.loaded(), nm = K.idles.length ? 'IdleBare_' + d + '_k' + ('0' + poseNow(now)).slice(-2) : d, k = nm + ':' + DZ + ':' + bc.width;   /* his breathing idle; with none in the kit, his still */
      if (k === bodyKey) return;
      var c = frames[nm]; if (!c) { c = KIT.frame(cur, nm); if (!c) return; frames[nm] = c; }   /* never keep an empty answer: his pixels may still be on their way */
      bodyKey = k;
      var x = bc.getContext('2d'); x.imageSmoothingEnabled = false; x.clearRect(0, 0, bc.width, bc.height);
      /* his feet on the glass's floor, his middle at its middle, in the glass's own pixels: DZ of them for one of his */
      x.drawImage(c, Math.round(bc.width / 2 - FOOT[0] * DZ), Math.round(bc.height - 6 * DPR - FOOT[1] * DZ), c.width * DZ, c.height * DZ);
      bc.dataset.body = 'kit'; bc.dataset.facing = d; S.drew.mirror++;
      S.body.drawn = [c.width, c.height, c.width * DZ, c.height * DZ]; S.body.smooth = !!x.imageSmoothingEnabled;
    }
    function turn(n) { f = (f + n + 8) % 8; bodyKey = ''; frames = {}; S.turned++; }   /* the 4x turns are kept: eight, for this man */
    tl.addEventListener('click', function () { if (armed() && !done) { auto = false; turn(1); } });
    tr.addEventListener('click', function () { if (armed() && !done) { auto = false; turn(-1); } });
    /* a drag turns him: an eighth every 36 px; a tap turns him an eighth */
    var drag = null, auto = true;
    mir.addEventListener('pointerdown', function (ev) { if (ev.target.closest && ev.target.closest('button')) return; drag = { x: ev.clientX, f: f, moved: false }; });
    mir.addEventListener('pointermove', function (ev) { if (!drag || !armed() || done) return; var n = Math.round((ev.clientX - drag.x) / 36);
      if (n) { drag.moved = true; auto = false; var to = (drag.f - n + 800) % 8; if (to !== f) { f = to; bodyKey = ''; frames = {}; S.turned++; } } });
    mir.addEventListener('pointerup', function (ev) { if (!drag) return; var d0 = drag; drag = null; if (ev.target.closest && ev.target.closest('button')) return;
      if (!d0.moved && armed() && !done) { auto = false; turn(1); } });

    var gx = gc.getContext('2d'), gim = gx.createImageData(120, 90), seed = 424242;
    function tick() {
      if (done) return;
      var now = performance.now(), t = now - t0;
      if (((t / BEAT) | 0) !== tick.k) { tick.k = (t / BEAT) | 0; var d = gim.data;
        for (var i = 0; i < d.length; i += 4) { seed = (seed * 1103515245 + 12345) >>> 0; var v = seed >>> 24; d[i] = v; d[i + 1] = v * .92; d[i + 2] = v * .82; d[i + 3] = 255; }
        gx.putImageData(gim, 0, 0);
        root.__MAIN_MAKER.tube = t < QUIET ? 0 : 1;
        /* HE TURNS IN THE MIRROR by himself once, an eighth every two beats after the lamp, till a finger turns him */
        if (auto && t > QUIET && tick.k % 2 === 0 && S.autoTurned < 8) { S.autoTurned = (S.autoTurned | 0) + 1; turn(1); }
      }
      drawBody(now);
      raf = root.requestAnimationFrame(tick);
    }
    function end() {
      if (done || !armed()) return;
      var nm = inp.value.trim().replace(/\s+/g, ' ').toUpperCase();
      var changed = !!cur && !same(cur, start);
      var prev = get();
      var made = barber ? (changed || (prev && prev.look === 'main')) : changed;
      var rec = made ? { look: 'main', name: nm || defName, parts: Object.assign({}, cur), origin: o.origin || (prev && prev.origin) || null, made: true, kit: (KIT.loaded() || {}).version || null, at: Date.now(), draft: true }
        : { look: barber && prev ? prev.look : 'you', name: nm || defName, parts: null, origin: o.origin || (prev && prev.origin) || null, made: !!nm, at: Date.now(), draft: true };
      if (barber && prev && prev.look !== 'main' && !changed) { rec.look = prev.look; }
      done = true; put(rec);
      S.done = Date.now(); S.name = rec.name; S.made = rec.made; S.man = rec.look; S.parts = rec.parts;
      timers.forEach(clearTimeout); try { root.cancelAnimationFrame(raf); } catch (e) {}
      try { inp.blur(); } catch (e) {}
      /* the chair goes at once; his sheets are put together behind it, a slice a frame (every page composes its own the first time a
         screen asks for him, and draws him the frame they land) */
      w.style.transition = 'opacity .25s'; w.style.opacity = '0'; setTimeout(function () { try { w.remove(); } catch (e) {} }, 260);
      if (rec.look === 'main' && KIT) try { KIT.ready(); } catch (e) {}
      if (o.onDone) try { o.onDone({ look: rec.look, name: rec.name, made: rec.made, parts: rec.parts }); } catch (e) {}
    }
    go.addEventListener('click', function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); end(); });
    timers.push(setTimeout(function () { S.armedAt = Date.now(); w.dataset.armed = '1';
      try { var F = root.BohemiaCrewFaces; if (F && F.talk) F.talk(bf, BARBER_LOOK, bl.textContent); } catch (e) {} }, QUIET));
    var faces = function () { var F = root.BohemiaCrewFaces; if (F && F.has && F.has(BARBER_LOOK)) F.draw(bf.getContext('2d'), BARBER_LOOK, 64, function () {}); };
    if (root.BohemiaCrewFaces && root.BohemiaCrewFaces.ready) root.BohemiaCrewFaces.ready(faces); else faces();
    try { var I0 = root.BohemiaIdles; if (I0 && I0.load) I0.load(function () {}); } catch (e) {}
    /* the kit in, then the man he is now: the origin's own (YOU as he stands), or at the barber the man he made */
    var begin = function (ok) {
      if (!ok || !KIT) { S.failed = 'no kit'; facts.textContent = 'THE MIRROR IS DARK. GO KEEPS YOU AS YOU ARE.'; return; }
      ROWS = KIT.rows(); var prev = get();
      start = barber && prev && prev.look === 'main' && prev.parts ? KIT.clean(prev.parts) : KIT.own();
      wear(start, 'start'); buildTab(tab);
    };
    if (KIT) KIT.load(begin); else begin(false);
    tick();
    (doc.defaultView || root).addEventListener('resize', function rs() { if (done) { (doc.defaultView || root).removeEventListener('resize', rs); return; } if (!hdOK && bigWide()) hdAsk(); sizeBody(); if (ROWS) buildTab(tab); });
    return { el: w, go: end, man: function () { return cur; }, wear: function (p) { if (KIT && ROWS) wear(p, 'api'); } };
  }

  root.BohemiaMainMan = { KEY: KEY, get: get, look: look, name: name, put: put, clear: clear, make: make, TABS: TABS, QUIET: QUIET };
})(typeof window !== 'undefined' ? window : this);
