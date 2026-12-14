/* BOHEMIA -- THE FIGHT'S OWN LOADING SCREEN (the coordinator, VAMILY rule 641, ask rows 1148, 1161 to 1163).

   PAOLO 12/13: 'right now that overworld transition zooming in stuff honestly it just looks so ugly bro. It makes people confused
   like what's going on... rather than a proper just still of a loading screen, maybe even kind of GIF like we have for the loading
   screens... the coolest combat loading screen to really capture the feeling of Bohemia.' Then, of THE LAST POLICE DRONE: 'the
   combat loading page is decent. I like it... try to make one more in a completely different direction.'

   THE ZOOM DIES (rule 641 (a), a NEW RULING over 407): between the map and the fight stands one loading screen, a REEL: a looping
   picture made from the game's own models (twelve keys a bar at 120 BPM, tall and wide, HD, one picture a key), its own quiet sound,
   and the words its world would show. Two reels roll, never the same twice running (window.__FIGHT_LOAD_REEL holds one):
     drone  THE LAST POLICE DRONE: the city's last patrol drone films the fight in thermal for a dispatch that stopped answering
     book   THE BOOK: a dead casino's sportsbook still takes bets on real fights, and tonight it is yours
   The fight is built under it; its bar is the build's real steps (the fight's page made, its fight running, its board drawn), never a
   timer (rule 641 (b)); when the board is up it holds to the end of the bar and cuts in on the one. The words are
   slices/fightload/<reel>.json (draft:true, WORDS' to change).

   ONE PICTURE A KEY (ask row 1168, Paolo 12/14: 'Yo the combat loading screen dont load frfr'): the HD reels went out as ONE sheet a
   view (twelve keys in a 3 x 4 grid, 4608 x 3456, 15.9 million pixels, 64 MB decoded) and an iPhone paints nothing for a picture that
   size. Each key is now its own file (fightload/<reel>_<view>_NN.webp, 1.3 million pixels), the page shows one at a time, the
   first is decoded before the fight starts building under it, and the screen holds while the fight is still loading (45 s, not the
   zoom's 22 s, so it never cuts into the fight's own LOADING THE GROUND).

   BohemiaFightLoad.show(d, go) -> true when it took the hand-over (go() builds the fight), false when it could not (the zoom runs).
   window.__FIGHT_DRONE_OFF = true: the old zoom. BohemiaFightLoad.state(): 'off' | 'up' | 'cut'. */
(function () {
  'use strict';
  var W = window, D = document;
  var KEYS = 12, BEAT = 500, KEY_MS = BEAT * 4 / KEYS;
  var REELS = ['drone', 'book'];
  /* THE REELS' OWN FOLDER (ask row 1168): the site publishes only what a page names, and a folder the code builds names in ships
     whole (tools/bohemia_publish_list.js rule 3); in crashbox/ under built names their words files never reached the site */
  var DIR = 'fightload/';
  var ST = { state: 'off', el: null, raf: 0, t0: 0, ready: false, readyAt: 0, steps: 0, audio: null, r: null, F: null, reel: null };
  var WORDS = {   /* the page's own copy if a file is late (the file wins) */
    drone: { draft: true, unit: 'BOHEMIA PD  AIR 2', patrol: 'PATROL 0447  CONTRACT LAPSED', mode: 'WHT HOT', zoom: 'NFOV  4.0x',
      dispatch: 'DISPATCH: 10-71 SHOTS FIRED', nounits: 'NO UNITS AVAILABLE', heat: 'HEAT SIGNATURES', uplink: 'UPLINK',
      lost: 'SIGNAL LOST', batt: 'BATT', where: '36.1699N  115.1398W' },
    book: { draft: true, bets: 'BETS IN', closed: 'BOOK CLOSED' }
  };
  var DATA = {};
  REELS.forEach(function (n) {
    try {
      var x = new XMLHttpRequest(); x.open('GET', DIR + n + '.json', true);
      x.onload = function () { try { var j = JSON.parse(x.responseText); DATA[n] = j; if (j.words) for (var k in j.words) WORDS[n][k] = j.words[k]; } catch (e) {} };
      x.send();
    } catch (e) {}
  });
  function lastReel() { try { return W.localStorage.getItem('bohemia.fightload.last'); } catch (e) { return null; } }
  function pickReel() {
    if (W.__FIGHT_LOAD_REEL && REELS.indexOf(W.__FIGHT_LOAD_REEL) >= 0) return W.__FIGHT_LOAD_REEL;
    var last = lastReel(), pool = REELS.filter(function (n) { return n !== last; });
    return pool[Math.floor(Math.random() * pool.length)] || REELS[0];
  }
  /* the next reel's picture asked for ahead (only the one the next fight will show, only its shape for this glass) */
  var NEXT = pickReel(), PICS = {};
  function view() { return W.innerWidth >= W.innerHeight ? 'wide' : 'tall'; }
  function srcOf(n, v, k) { return DIR + n + '_' + v + '_' + (k < 10 ? '0' : '') + k + '.webp'; }
  /* THE MEMORY IT HOLDS (ask row 1171, Paolo 12/14: 'Settlements are havig problems loading now'): 12/14a decoded all twelve keys
     of the next reel six seconds after the game opened and held them all game, 64 MB of a phone the towns needed. Now only the
     bytes of the next reel's FIRST key are asked for ahead (one small file, never decoded); the twelve are made when the screen goes
     up, only the first is decoded on purpose (the rest as they come on the glass), and every one is let go when the screen leaves. */
  function prefetch(n) { try { var x = new XMLHttpRequest(); x.open('GET', srcOf(n, view(), 0), true); x.send(); } catch (e) {} }
  function warm(n, v) {
    v = v || view(); var id = n + v; if (PICS[id]) return PICS[id];
    var ims = [], P = PICS[id] = { ims: ims, v: v };
    for (var k = 0; k < KEYS; k++) { var im = new Image(); im.decoding = 'async'; im.alt = ''; im.src = srcOf(n, v, k); ims.push(im); }
    var dec = function (im) { try { if (im.decode) return im.decode().catch(function () {}); } catch (e) {} return new Promise(function (r) { if (im.complete) r(); else { im.onload = im.onerror = function () { r(); }; } }); };
    P.first = dec(ims[0]);
    return P;
  }
  function release() {
    for (var id in PICS) { try { PICS[id].ims.forEach(function (im) { im.removeAttribute('src'); }); } catch (e) {} }
    PICS = {};
  }
  setTimeout(function () { prefetch(NEXT); }, 6000);

  function css() {
    if (D.getElementById('fdroneCss')) return;
    var s = D.createElement('style'); s.id = 'fdroneCss';
    s.textContent = "@font-face{font-family:'BohemiaROM';src:url(fonts/BohemiaROM-Regular.woff2) format('woff2');font-display:block}"
      + "@font-face{font-family:'BohemiaCasing';src:url(fonts/BohemiaCasing-Regular.woff2) format('woff2');font-display:block}"
      + '#fdrone{position:fixed;inset:0;z-index:2147482000;background:#000;overflow:hidden;cursor:default;touch-action:none;-webkit-user-select:none;user-select:none}'
      + '#fdrone .pic{position:absolute;left:50%;top:50%}'
      + '#fdrone .pic img{position:absolute;left:0;top:0;width:100%;height:100%;visibility:hidden;-webkit-user-drag:none;pointer-events:none}'
      + '#fdrone .osd{position:absolute;color:#f4f4f0;font-family:BohemiaROM,ui-monospace,Menlo,monospace;letter-spacing:1px;line-height:1.35;'
      + 'text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000,0 0 3px #000;white-space:nowrap;pointer-events:none}'
      + '#fdrone .tl{left:max(14px,env(safe-area-inset-left));top:max(12px,env(safe-area-inset-top))}'
      + '#fdrone .tr{right:max(14px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));text-align:right}'
      + '#fdrone .bl{left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom))}'
      + '#fdrone .br{right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));text-align:right}'
      + '#fdrone .mid{left:0;right:0;text-align:center}'
      + '#fdrone .no{color:#fff;background:#b8281c;padding:1px 6px;box-shadow:0 1px 0 #000;text-shadow:none}'
      + '#fdrone .tag{position:absolute;transform:translate(-50%,-100%)}'
      + '#fdrone .bar i{display:inline-block;width:9px;height:9px;margin-left:3px;border:1px solid #f4f4f0;box-shadow:0 0 0 1px #000;vertical-align:-1px}'
      + '#fdrone .bar i.on{background:#f4f4f0}'
      + '#fdrone .tear{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.9) 0 2px,rgba(0,0,0,0) 2px 5px),#7a7a76}'
      + '#fdrone .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e0392b;margin-right:6px;box-shadow:0 0 0 1px #000}'
      /* THE BOOK's words are chalk: the tally of bets coming in, struck through five at a time, then the book closed */
      + '#fdrone .chalk{font-family:BohemiaCasing,BohemiaROM,ui-monospace,monospace;color:#ece6d6;letter-spacing:2px;text-shadow:0 0 2px rgba(0,0,0,.9),0 1px 3px #000}'
      + '#fdrone .tally i{display:inline-block;width:3px;margin-left:5px;background:#ece6d6;opacity:.18;vertical-align:-3px;transform:rotate(4deg);box-shadow:0 0 2px #000}'
      + '#fdrone .tally i.on{opacity:1}'
      + '#fdrone .stamp{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) rotate(-6deg);color:#d23b2a;border:3px solid #d23b2a;padding:4px 14px;'
      + 'font-family:BohemiaCasing,BohemiaROM,monospace;letter-spacing:3px;opacity:0;text-shadow:none;background:rgba(0,0,0,.25)}';
    D.head.appendChild(s);
  }
  function el(tag, cls, parent, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; parent.appendChild(e); return e; }

  /* the loop covers the glass, the middle kept; its twelve keys are twelve pictures, one shown at a time */
  function fit(pic, n, v) {
    var J = DATA[n] || {}, fr = (J.frame && J.frame[v]) || (v === 'wide' ? [1536, 864] : [864, 1536]);
    var k = Math.max(W.innerWidth / fr[0], W.innerHeight / fr[1]), w = Math.ceil(fr[0] * k), h = Math.ceil(fr[1] * k);
    pic.style.width = w + 'px'; pic.style.height = h + 'px'; pic.style.marginLeft = (-w / 2) + 'px'; pic.style.marginTop = (-h / 2) + 'px';
    var P = warm(n, v);
    if (pic.__v !== v) { while (pic.firstChild) pic.removeChild(pic.firstChild); P.ims.forEach(function (im) { im.style.visibility = 'hidden'; pic.appendChild(im); }); pic.__v = v; pic.__k = -1; }
    return { k: k, w: w, h: h, v: v, P: P };
  }
  function showKey(pic, k) {
    if (pic.__k === k) return; var ims = pic.childNodes;
    if (pic.__k >= 0 && ims[k] && !(ims[k].complete && ims[k].naturalWidth > 0)) return;   /* a key not here yet: hold the last one, never a black frame */
    if (pic.__k >= 0 && ims[pic.__k]) ims[pic.__k].style.visibility = 'hidden';
    if (ims[k]) ims[k].style.visibility = 'visible';
    pic.__k = k; pic.setAttribute('data-k', k);
  }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function gameDay() {
    try { var cw = D.getElementById('cityFrame').contentWindow; var d = cw && (cw.DAY || (cw.eval && cw.eval('typeof DAY!=="undefined"?DAY:null'))); if (d && d.day) return d.day | 0; } catch (e) {}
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

  /* each reel's own words on the glass; each returns what the clock moves (progress, the beat, the key, the cut) */
  var OVER = {
    drone: function (root, fs, r) {
      var w = WORDS.drone;
      var tl = el('div', 'osd tl', root); tl.style.fontSize = fs + 'px';
      var u = el('div', '', tl); el('span', 'dot', u); u.appendChild(D.createTextNode(w.unit));
      el('div', '', tl, w.patrol);
      var tr = el('div', 'osd tr', root); tr.style.fontSize = fs + 'px';
      el('div', '', tr, w.mode); el('div', '', tr, w.zoom);
      var bl = el('div', 'osd bl', root); bl.style.fontSize = fs + 'px';
      el('div', '', bl, w.where);
      var clock = el('div', '', bl, '');
      var br = el('div', 'osd br', root); br.style.fontSize = fs + 'px';
      var bar = el('div', 'bar', br); bar.appendChild(D.createTextNode(w.uplink));
      var cells = []; for (var i = 0; i < 6; i++) cells.push(el('i', '', bar));
      el('div', '', br, w.batt + ' 11%');
      var mid = el('div', 'osd mid', root); mid.style.fontSize = (fs + 1) + 'px';
      /* the dispatch: on a tall glass in the empty road below the men; on a wide one on the bottom edge between the corner words, off the men */
      mid.style.bottom = (r.view === 'tall' ? Math.round(W.innerHeight * 0.17) : Math.max(14, Math.round(W.innerHeight * 0.03))) + 'px';
      el('div', '', mid, w.dispatch);
      var nou = el('span', 'no', el('div', '', mid)); nou.textContent = w.nounits;
      var tag = el('div', 'osd tag', root); tag.style.fontSize = Math.max(10, fs - 2) + 'px';
      var day = gameDay();
      return {
        steps: function (n) { for (var j = 0; j < cells.length; j++) cells[j].className = j < Math.round(n / 3 * cells.length) ? 'on' : ''; },
        tick: function (t, k, F) {
          var secs = Math.floor(t / 1000);
          clock.textContent = (day ? 'D' + day + '  ' : '') + '03:' + pad(14 + Math.floor(secs / 60), 2) + ':' + pad(22 + secs % 60, 2);
          nou.style.visibility = (Math.floor(t / BEAT) % 2) ? 'hidden' : 'visible';
          var J = DATA.drone, boxes = J && J.box && J.box[F.v];
          if (boxes && boxes[k]) {
            var bx = boxes[k];
            tag.style.left = (W.innerWidth / 2 + (bx[0] - 0.5) * F.w) + 'px'; tag.style.top = (W.innerHeight / 2 + (bx[1] - 0.5) * F.h - 4) + 'px';
            tag.textContent = w.heat + ' ' + ((J && J.count) || 7);
          }
        },
        cut: function () { mid.style.visibility = 'hidden'; var lost = el('div', 'osd mid', root, w.lost); lost.style.top = '46%'; lost.style.fontSize = (fs + 4) + 'px'; return true; }
      };
    },
    book: function (root, fs, r) {
      var w = WORDS.book;
      var br = el('div', 'osd br chalk', root); br.style.fontSize = (fs + 3) + 'px';
      var bar = el('div', 'tally', br); bar.appendChild(D.createTextNode(w.bets));
      var marks = []; for (var i = 0; i < 6; i++) { var m = el('i', '', bar); m.style.height = Math.round(fs * 1.3) + 'px'; marks.push(m); }
      var stamp = el('div', 'stamp', root, w.closed); stamp.style.fontSize = Math.round(fs * 2.2) + 'px';
      return {
        steps: function (n) { for (var j = 0; j < marks.length; j++) marks[j].className = j < Math.round(n / 3 * marks.length) ? 'on' : ''; },
        tick: function () {},
        cut: function () { stamp.style.opacity = '1'; return false; }   /* the book closes: a stamp, no tear */
      };
    }
  };

  function show(d, go) {
    if (W.__FIGHT_DRONE_OFF) return false;
    if (ST.state !== 'off') end();
    css();
    var reel = ST.reel = (W.__FIGHT_LOAD_REEL && REELS.indexOf(W.__FIGHT_LOAD_REEL) >= 0) ? W.__FIGHT_LOAD_REEL : NEXT;
    try { W.localStorage.setItem('bohemia.fightload.last', reel); } catch (e) {}
    var r = ST.r = { t0: performance.now(), steps: [], view: view(), reel: reel };
    var root = ST.el = el('div', '', D.body); root.id = 'fdrone'; root.setAttribute('data-reel', reel);
    var pic = ST.pic = el('div', 'pic', root); ST.F = fit(pic, reel, r.view); showKey(pic, 0);
    var fs = Math.max(11, Math.min(22, Math.round(Math.min(W.innerWidth, W.innerHeight) / 34)));   /* 11 on a phone, 22 on his laptop (screen law 17) */
    var O = OVER[reel](root, fs, r);
    var tear = el('div', 'tear', root);
    /* the reel's sound, quiet (the feeds sit at -33 dB, the fight's reels at -30) */
    try { if (!W.__FIGHT_DRONE_MUTE) { var a = ST.audio = new Audio(DIR + reel + '.mp3'); a.loop = true; a.volume = 0.55; var p = a.play(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
    try { if (!W.NFC) W.NFC = { state: 'off' }; W.NFC.state = 'in'; W.NFC.since = performance.now(); } catch (e) {}
    ST.state = 'up'; ST.t0 = performance.now(); ST.ready = false; ST.steps = 0;
    var built = false;
    var build = function () { if (built) return; built = true; r.buildAt = Math.round(performance.now() - r.t0); try { go(); } catch (e) { r.err = String(e && e.message || e); } };
    /* the first key decoded and given a frame on the glass before the build's long tasks start (a phone that has not decoded it
       paints black until the build lets go); never more than 1.5 s for it */
    var started = false, start = function () { if (started) return; started = true; r.firstAt = Math.round(performance.now() - r.t0); W.requestAnimationFrame(function () { W.requestAnimationFrame(build); }); };
    try { ST.F.P.first.then(start, start); } catch (e) { start(); }
    setTimeout(start, 1500);
    var cutAt = 0;
    var tick = function () {
      if (ST.state === 'off') return;
      var now = performance.now(), t = now - ST.t0, kf = Math.floor(t / KEY_MS), k = kf % KEYS;
      var F = ST.F; showKey(pic, k);
      var n = stepsNow(); if (n > ST.steps) { ST.steps = n; r.steps.push([n, Math.round(t)]); }
      O.steps(ST.steps); O.tick(t, k, F);
      if (!ST.ready && ST.steps >= 3) { ST.ready = true; ST.readyAt = now; r.readyMs = Math.round(t); }
      var timedOut = t > 45000;   /* a fight that never says it is up is shown anyway; held longer than the zoom's 22 s, because cutting
                                     early only shows the fight's own LOADING THE GROUND (ask row 1168) */
      if ((ST.ready || timedOut) && !cutAt) {
        /* hold to the end of this bar (never less than one whole bar on the glass), then cut on the one */
        var bars = Math.max(1, Math.ceil(t / (KEYS * KEY_MS)));
        cutAt = ST.t0 + bars * KEYS * KEY_MS; r.timedOut = !ST.ready;
      }
      if (cutAt && now >= cutAt - KEY_MS && ST.state === 'up') {   /* the last key: the reel's own end (the signal goes, or the book closes) */
        ST.state = 'cut'; if (O.cut()) tear.style.opacity = '1';
      }
      if (cutAt && now >= cutAt) { r.cutMs = Math.round(t); end(); return; }
      ST.raf = W.requestAnimationFrame(tick);
    };
    ST.raf = W.requestAnimationFrame(tick);
    W.__FIGHT_DRONE_LAST = r;
    NEXT = pickReel(); setTimeout(function () { prefetch(NEXT); }, 4000);
    return true;
  }
  function end() {
    try { W.cancelAnimationFrame(ST.raf); } catch (e) {}
    try { if (ST.audio) { ST.audio.pause(); ST.audio.src = ''; } } catch (e) {}
    try { if (ST.el) ST.el.remove(); } catch (e) {}
    release();   /* the reel's pictures let go: a phone needs that memory for the fight and the towns */
    try { if (W.NFC) { W.NFC.state = 'off'; W.NFC.since = performance.now(); } } catch (e) {}
    ST.el = null; ST.pic = null; ST.audio = null; ST.state = 'off';
  }
  W.addEventListener('resize', function () { try { if (ST.pic && ST.state !== 'off') { var k = ST.pic.__k; ST.F = fit(ST.pic, ST.reel, view()); showKey(ST.pic, k < 0 ? 0 : k); } } catch (e) {} });
  W.BohemiaFightLoad = { show: show, end: end, state: function () { return ST.state; }, last: function () { return ST.r; }, reels: REELS.slice(),
    held: function () { var n = 0; for (var id in PICS) n += PICS[id].ims.length; return n; } };
})();
