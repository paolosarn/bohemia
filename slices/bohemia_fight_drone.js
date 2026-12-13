/* BOHEMIA -- THE FIGHT'S OWN LOADING SCREEN: THE LAST POLICE DRONE (the coordinator, VAMILY rule 641, ask row 1148).

   PAOLO 12/13: 'right now that overworld transition zooming in stuff honestly it just looks so ugly bro. It makes people confused
   like what's going on... rather than a proper just still of a loading screen, maybe even kind of GIF like we have for the loading
   screens... the coolest combat loading screen to really capture the feeling of Bohemia, its combat and its world and the economic
   apocalypse.'

   THE ZOOM DIES (rule 641 (a), a NEW RULING over 407): between the map and the fight stands this one screen. The city's last patrol
   drone, still flying its route for a dispatch that stopped answering, films the fight in thermal (the loop is
   slices/crashbox/fight_drone_<tall|wide>.webp, twelve keys a bar at 120 BPM, made by tools/bohemia_coordinator_the_last_police_drone.py
   from the game's own models). The fight is built under it; the UPLINK bar is the build's real steps (the fight's page made, its
   files read, its board drawn), never a timer (rule 641 (b)); when the board is up it holds to the end of the bar and cuts in on the
   one, through one key of the drone losing its signal. The words are slices/crashbox/fight_drone.json (draft:true, WORDS' to change).

   BohemiaFightLoad.show(d, go) -> true when it took the hand-over (go() builds the fight), false when it could not (the zoom runs).
   window.__FIGHT_DRONE_OFF = true: the old zoom. BohemiaFightLoad.state(): 'off' | 'up' | 'cut'. */
(function () {
  'use strict';
  var W = window, D = document;
  var KEYS = 12, BEAT = 500, KEY_MS = BEAT * 4 / KEYS;
  var ST = { state: 'off', el: null, raf: 0, t0: 0, ready: false, readyAt: 0, steps: 0, words: null, audio: null, r: null };
  var WORDS = {   /* the page's own copy if the file is late (the file wins) */
    draft: true, unit: 'BOHEMIA PD  AIR 2', patrol: 'PATROL 0447  CONTRACT LAPSED', mode: 'WHT HOT', zoom: 'NFOV  4.0x',
    dispatch: 'DISPATCH: 10-71 SHOTS FIRED', nounits: 'NO UNITS AVAILABLE', heat: 'HEAT SIGNATURES', uplink: 'UPLINK',
    lost: 'SIGNAL LOST', batt: 'BATT', where: '36.1699N  115.1398W'
  };
  var DATA = null;
  try {
    var x = new XMLHttpRequest(); x.open('GET', 'crashbox/fight_drone.json', true);
    x.onload = function () { try { DATA = JSON.parse(x.responseText); if (DATA.words) for (var k in DATA.words) WORDS[k] = DATA.words[k]; } catch (e) {} };
    x.send();
  } catch (e) {}
  /* the loop's pictures, asked for at once so the first fight never waits on them */
  var PICS = {};
  ['tall', 'wide'].forEach(function (v) { var im = new Image(); im.decoding = 'async'; im.src = 'crashbox/fight_drone_' + v + '.webp'; PICS[v] = im; });

  function css() {
    if (D.getElementById('fdroneCss')) return;
    var s = D.createElement('style'); s.id = 'fdroneCss';
    s.textContent = "@font-face{font-family:'BohemiaROM';src:url(fonts/BohemiaROM-Regular.woff2) format('woff2');font-display:block}"
      + '#fdrone{position:fixed;inset:0;z-index:2147482000;background:#000;overflow:hidden;cursor:default;touch-action:none;-webkit-user-select:none;user-select:none}'
      + '#fdrone .pic{position:absolute;left:50%;top:50%;image-rendering:auto;background-repeat:no-repeat;will-change:background-position}'
      + '#fdrone .osd{position:absolute;color:#f4f4f0;font-family:BohemiaROM,ui-monospace,Menlo,monospace;letter-spacing:1px;line-height:1.35;'
      + 'text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000,0 0 3px #000;white-space:nowrap;pointer-events:none}'
      + '#fdrone .tl{left:max(14px,env(safe-area-inset-left));top:max(12px,env(safe-area-inset-top))}'
      + '#fdrone .tr{right:max(14px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));text-align:right}'
      + '#fdrone .bl{left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom))}'
      + '#fdrone .br{right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));text-align:right}'
      + '#fdrone .mid{left:0;right:0;text-align:center}'
      + '#fdrone .no{color:#fff;background:#b8281c;padding:1px 6px;box-shadow:0 1px 0 #000;text-shadow:none}'
      + '#fdrone .tag{position:absolute;transform:translate(-50%,-100%);font-size:11px}'
      + '#fdrone .bar i{display:inline-block;width:9px;height:9px;margin-left:3px;border:1px solid #f4f4f0;box-shadow:0 0 0 1px #000;vertical-align:-1px}'
      + '#fdrone .bar i.on{background:#f4f4f0}'
      + '#fdrone .tear{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.9) 0 2px,rgba(0,0,0,.0) 2px 5px),#7a7a76;mix-blend-mode:normal}'
      + '#fdrone .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e0392b;margin-right:6px;box-shadow:0 0 0 1px #000}';
    D.head.appendChild(s);
  }
  function el(tag, cls, parent, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; parent.appendChild(e); return e; }

  function view() { return W.innerWidth >= W.innerHeight ? 'wide' : 'tall'; }
  /* the loop covers the glass, the middle kept (the subject sits in the middle of every frame, like the feeds) */
  function fit(pic, v) {
    var w0 = v === 'wide' ? 768 : 432, h0 = v === 'wide' ? 432 : 768;
    var k = Math.max(W.innerWidth / w0, W.innerHeight / h0), w = Math.ceil(w0 * k), h = Math.ceil(h0 * k);
    pic.style.width = w + 'px'; pic.style.height = h + 'px'; pic.style.marginLeft = (-w / 2) + 'px'; pic.style.marginTop = (-h / 2) + 'px';
    pic.style.backgroundImage = 'url(crashbox/fight_drone_' + v + '.webp)';
    pic.style.backgroundSize = w + 'px ' + (h * KEYS) + 'px';
    return { k: k, w: w, h: h, v: v };
  }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function gameDay() {
    try { var cw = D.getElementById('cityFrame').contentWindow; if (cw && cw.DAY && cw.DAY.day) return cw.DAY.day | 0; } catch (e) {}
    return null;
  }
  function fightWin() { try { var f = D.getElementById('fightFrame'); return f && f.contentWindow && f.contentWindow.document ? f.contentWindow : null; } catch (e) { return null; } }
  /* the build's real steps: 1 the fight's page is there, 2 its fight is running (its files read), 3 its board is drawn and its
     loading cover gone (the same test the zoom used) */
  function stepsNow() {
    var fw = fightWin(); if (!fw) return 0;
    var n = 1;
    try { if (fw.FIGHT_UI || fw.FIGHT || fw.FIGHT_OPTS) n = 2; } catch (e) {}
    try { var l = fw.document.getElementById('load'); if (l && l.style.display === 'none' && fw.FIGHT_UI && fw.FIGHT_UI.board) n = 3; } catch (e) {}
    return n;
  }

  function show(d, go) {
    if (W.__FIGHT_DRONE_OFF) return false;
    if (ST.state !== 'off') end();
    css();
    var r = ST.r = { t0: performance.now(), steps: [], view: view() };
    var root = ST.el = el('div', '', D.body); root.id = 'fdrone';
    var pic = el('div', 'pic', root); ST.F = fit(pic, r.view);
    var fs = Math.max(11, Math.min(22, Math.round(Math.min(W.innerWidth, W.innerHeight) / 34)));   /* 11 on a phone, 22 on his laptop (screen law 17) */
    var tl = el('div', 'osd tl', root); tl.style.fontSize = fs + 'px';
    var u = el('div', '', tl); el('span', 'dot', u); u.appendChild(D.createTextNode(WORDS.unit));
    el('div', '', tl, WORDS.patrol);
    var tr = el('div', 'osd tr', root); tr.style.fontSize = fs + 'px';
    el('div', '', tr, WORDS.mode); el('div', '', tr, WORDS.zoom);
    var bl = el('div', 'osd bl', root); bl.style.fontSize = fs + 'px';
    el('div', '', bl, WORDS.where);
    var clock = el('div', '', bl, '');
    var br = el('div', 'osd br', root); br.style.fontSize = fs + 'px';
    var bar = el('div', 'bar', br); bar.appendChild(D.createTextNode(WORDS.uplink));
    var cells = []; for (var i = 0; i < 6; i++) cells.push(el('i', '', bar));
    var batt = el('div', '', br, WORDS.batt + ' 11%');
    var mid = el('div', 'osd mid', root); mid.style.fontSize = (fs + 1) + 'px';
    /* the dispatch: on a tall glass in the empty road below the men; on a wide one on the bottom edge between the corner words, off the men */
    mid.style.bottom = (r.view === 'tall' ? Math.round(W.innerHeight * 0.17) : Math.max(14, Math.round(W.innerHeight * 0.03))) + 'px';
    el('div', '', mid, WORDS.dispatch);
    var nou = el('span', 'no', el('div', '', mid)); nou.textContent = WORDS.nounits;
    var tag = el('div', 'osd tag', root); tag.style.fontSize = Math.max(10, fs - 2) + 'px';
    var tear = el('div', 'tear', root);
    var day = gameDay();
    /* the sound: the drone's own rotors over the street and the fight far below it, quiet (the feeds sit at -33 dB) */
    try { if (!W.__FIGHT_DRONE_MUTE) { var a = ST.audio = new Audio('crashbox/fight_drone.mp3'); a.loop = true; a.volume = 0.55; var p = a.play(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
    try { if (!W.NFC) W.NFC = { state: 'off' }; W.NFC.state = 'in'; W.NFC.since = performance.now(); } catch (e) {}
    ST.state = 'up'; ST.t0 = performance.now(); ST.ready = false; ST.steps = 0;
    var built = false;
    var build = function () { if (built) return; built = true; r.buildAt = Math.round(performance.now() - r.t0); try { go(); } catch (e) { r.err = String(e && e.message || e); } };
    /* give the first picture a frame on the glass before the build's long tasks start */
    W.requestAnimationFrame(function () { W.requestAnimationFrame(build); });
    var cutAt = 0;
    var tick = function () {
      if (ST.state === 'off') return;
      var now = performance.now(), t = now - ST.t0, kf = Math.floor(t / KEY_MS), k = kf % KEYS;
      var F = ST.F; pic.style.backgroundPosition = '0px ' + (-k * F.h) + 'px';
      var n = stepsNow(); if (n > ST.steps) { ST.steps = n; r.steps.push([n, Math.round(t)]); }
      for (var j = 0; j < cells.length; j++) cells[j].className = j < Math.round(ST.steps / 3 * cells.length) ? 'on' : '';
      var secs = Math.floor(t / 1000);
      clock.textContent = (day ? 'D' + day + '  ' : '') + '03:' + pad(14 + Math.floor(secs / 60), 2) + ':' + pad(22 + secs % 60, 2);
      nou.style.visibility = (Math.floor(t / BEAT) % 2) ? 'hidden' : 'visible';
      var boxes = DATA && DATA.box && DATA.box[F.v];
      if (boxes && boxes[k]) {
        var bx = boxes[k];
        tag.style.left = (W.innerWidth / 2 + (bx[0] - 0.5) * F.w) + 'px'; tag.style.top = (W.innerHeight / 2 + (bx[1] - 0.5) * F.h - 4) + 'px';
        tag.textContent = WORDS.heat + ' ' + (DATA.count || 7);
      }
      if (!ST.ready && ST.steps >= 3) { ST.ready = true; ST.readyAt = now; r.readyMs = Math.round(t); }
      var timedOut = t > 22000;   /* the zoom's own limit: a fight that never says it is up is shown anyway */
      if ((ST.ready || timedOut) && !cutAt) {
        /* hold to the end of this bar (never less than one whole bar on the glass), then cut on the one */
        var bars = Math.max(1, Math.ceil(t / (KEYS * KEY_MS)));
        cutAt = ST.t0 + bars * KEYS * KEY_MS; r.timedOut = !ST.ready;
      }
      if (cutAt && now >= cutAt - KEY_MS && ST.state === 'up') {   /* the last key: the signal goes */
        ST.state = 'cut'; tear.style.opacity = '1'; mid.style.visibility = 'hidden';
        var lost = el('div', 'osd mid', root, WORDS.lost); lost.style.top = '46%'; lost.style.fontSize = (fs + 4) + 'px';
      }
      if (cutAt && now >= cutAt) { r.cutMs = Math.round(t); end(); return; }
      ST.raf = W.requestAnimationFrame(tick);
    };
    ST.raf = W.requestAnimationFrame(tick);
    W.__FIGHT_DRONE_LAST = r;
    return true;
  }
  function end() {
    try { W.cancelAnimationFrame(ST.raf); } catch (e) {}
    try { if (ST.audio) { ST.audio.pause(); ST.audio.src = ''; } } catch (e) {}
    try { if (ST.el) ST.el.remove(); } catch (e) {}
    try { if (W.NFC) { W.NFC.state = 'off'; W.NFC.since = performance.now(); } } catch (e) {}
    ST.el = null; ST.audio = null; ST.state = 'off';
  }
  W.addEventListener('resize', function () { try { if (ST.el && ST.state !== 'off') { var p = ST.el.querySelector('.pic'); if (p) ST.F = fit(p, view()); } } catch (e) {} });
  W.BohemiaFightLoad = { show: show, end: end, state: function () { return ST.state; }, last: function () { return ST.r; } };
})();
