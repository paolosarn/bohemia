// BOHEMIA THE WORKSHOP -- the alpha opens on VOTE; the game is the demo's (RUN EIGHT, 12/7/26)
//
// VAMILY rule 579 (Paolo 12/7: 'I'm trying to open the alpha so I can do some of the voting shit, and it keeps opening up the
// game. Why is it loading the game? If I want to play the game, I'll play the fucking demo, bro. Why is the game in the alpha?').
// MEASURED BEFORE (main 1afbfcc0, a phone 390 x 844 and a laptop 1366 x 768, fresh and with a save): every open of the alpha built
// the game's city frame within 0.7 to 1.6 s (its boot tapped RUN behind the loading screen), pulled 14 of the game's files, and held
// the game's own door on the glass for 15 s and more (fresh: the picks and BEGIN; a save: the title's CONTINUE / NEW GAME); VOTE came
// only after BEGIN.
// NOW THE ALPHA IS THE WORKSHOP: it opens on VOTE at once (lit from the first paint, its page loading while the rest of the alpha is
// still arriving), with no title, no door, no new game, no continue, and no game booting behind it. The game loads only when he taps
// RUN himself, and then down the very path it always took (its door, then BEGIN, and he stays on RUN).
// ONE THING, ONE PLACE (rule 495(b)): this module is the one owner of the alpha's landing. The places that used to boot or show the
// game on open (the load kick, the title, the world's warm-up, the settings gear) ask it, BOH_WORKSHOP.resting(), instead of carrying
// their own rule; what waits for the game registers with BOH_WORKSHOP.then(fn) (the page's own boot does, so this file names no
// function of the page). THE DEMO IS UNTOUCHED BY CONSTRUCTION: the cutter sets __BOHEMIA_DEMO_BUILD in the head, before the <body>
// that loads this file, so BOH_WORKSHOP.on is false there and every branch here is the workshop's alone. A NEW GAME over a save
// reloads the page from inside the game (the title's forget, sessionStorage 'bohemia.title' = 'new'): the game was asked for on that
// tap, so the reload asks for it again (the title reads and clears its own mark).
// Loaded by slices/BOHEMIA_ALPHA_0_9.html as the first thing in <body>; BOH_WORKSHOP.land() is called once the tab bar and the
// panels are parsed. Gate: gates/the_alpha_opens_on_vote_gate.js; the checkers' finger: tools/bohemia_open_the_game.js.
(function (root) {
  'use strict';
  var doc = root.document;
  var W = root.BOH_WORKSHOP = { on: !root.__BOHEMIA_DEMO_BUILD, game: false, why: null, landed: 0, asked: 0, waiting: [] };
  W.resting = function () { return W.on && !W.game; };
  /* what waits for the game (the page's boot, the title): run now if the game is asked, else on his RUN */
  W.then = function (fn) { if (W.resting()) W.waiting.push(fn); else fn(); };
  W.land = W.ask = function () {};   /* the demo (and a page with no document): nothing to land, nothing to ask */
  if (!W.on || !doc) return;
  var html = doc.documentElement;
  html.classList.add('workshop');
  try { if (root.sessionStorage.getItem('bohemia.title') === 'new') { W.game = true; W.why = 'NEW GAME reloaded the page'; } } catch (_e) {}
  if (W.game) html.classList.add('workshop-game');
  /* VOTE, LIT AND LOADING: the tab's own two marks (the same ones its click moves) and its frame's own data-src, done here because
     his finger has nothing to tap yet (the tab handlers are written thousands of lines further down the alpha) */
  W.land = function () {
    if (!W.resting() || W.landed) return;
    var t = doc.querySelector('#tabs .tab[data-p="vote"]'), p = doc.getElementById('p-vote'), f = doc.getElementById('voteFrame');
    if (!t || !p || !f) { W.why = 'THE VOTE TAB IS GONE from the alpha'; try { console.error(W.why); } catch (_e) {} return; }
    var i, on = doc.querySelectorAll('#tabs .tab.on, #stage .panel.on');
    for (i = 0; i < on.length; i++) on[i].classList.remove('on');
    t.classList.add('on'); p.classList.add('on');
    if (!f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
    W.landed = root.performance ? root.performance.now() : 1;
    /* HIS FIRST TAP ON RUN ASKS FOR THE GAME, and only that: the game's own boot then taps RUN itself (the one path the game has
       ever booted down), so the tab's handlers run once, in the order they always ran */
    var rt = doc.querySelector('#tabs .tab[data-p="run"]');
    if (rt) rt.addEventListener('click', function (e) {
      if (!W.resting()) return;
      e.stopImmediatePropagation();
      W.ask('his tap on RUN');
    }, true);
  };
  W.ask = function (why) {
    if (W.game) return;
    W.game = true; W.why = why; W.asked = root.performance ? root.performance.now() : 1;
    html.classList.add('workshop-game');
    var q = W.waiting.splice(0);
    for (var i = 0; i < q.length; i++) { try { q[i](); } catch (_e) { try { console.error('THE WORKSHOP: a wait for the game threw: ' + _e); } catch (_e2) {} } }
  };
})(typeof window !== 'undefined' ? window : this);
