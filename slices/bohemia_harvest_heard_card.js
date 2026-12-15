/* BOHEMIA -- THE HARVEST IS HEARD, THE VOTE CARD (HARVEST SOUNDS ONE 12/15/26; VAMILY rule 648(f), ask row 1207; rule 580: a sound
   is his choice, so it gets a card he can keep or kill; THE FIRST VOTES: THE VOTE TAB SHOWS THE THING).
   Shared by the two card pages (BOHEMIA_THE_HARVEST_HEARD_OPEN_12_15_26.html, BOHEMIA_THE_HARVEST_HEARD_JOINT_12_15_26.html): the
   harvest's own tape (slices/bohemia_harvest_scene.js, the game's file) plays with THE GAME'S OWN PLAYER (engine/bohemia_harvest_heard.js)
   handed the same messages the end screen hands the shell, through the music's own chain (the game's compressor and brickwall), so
   what he hears here is what a harvest plays. PLAY THE HARVEST: the whole tape, both sounds on their beats. THIS SOUND ALONE: the card's
   one sound, the tape on its step. The first tap unlocks the sound; when a file will not come, plain words. */
(function () {
  'use strict';
  var WHICH = document.documentElement.getAttribute('data-sound') || 'harvest_open';
  var STEP = { harvest_open: 'open', harvest_joint: 'quarter' };
  var AC = null, BUS = null, H = null, ctl = null, T = [];
  var say = function (t) { var e = document.getElementById('say'); if (e) e.textContent = t; };
  function audio() {
    if (AC) return AC;
    var C = window.AudioContext || window.webkitAudioContext; AC = new C();
    /* MUS.audio's chain: compressor -14 dB 6:1 knee 8, 2 ms / 120 ms; brickwall -5 dB 20:1, 1 ms / 80 ms */
    var cmp = AC.createDynamicsCompressor(); cmp.threshold.value = -14; cmp.knee.value = 8; cmp.ratio.value = 6; cmp.attack.value = 0.002; cmp.release.value = 0.12;
    var lim = AC.createDynamicsCompressor(); lim.threshold.value = -5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.08;
    BUS = AC.createGain(); BUS.connect(cmp); cmp.connect(lim); lim.connect(AC.destination);
    H = window.CARD_HEARD = BOH_HARVEST_HEARD.make({ dir: 'harvest_heard/', out: function () { return { AC: AC, bus: BUS }; } });
    return AC;
  }
  function stopAll() {
    T.forEach(clearTimeout); T = [];
    try { if (ctl) ctl.stop(); } catch (e) {} ctl = null;
    try { if (H) H.heard({ ev: 'harvest_stop' }); } catch (e) {}
    [].forEach.call(document.querySelectorAll('button.on'), function (b) { b.classList.remove('on'); });
  }
  var STEPS = [{ id: 'bleed', beats: 2 }, { id: 'open', beats: 2 }, { id: 'skin', beats: 2 }, { id: 'quarter', beats: 2 }, { id: 'cool', beats: 2 }];
  function startAt(i) { var b = 0; for (var k = 0; k < i; k++) b += STEPS[k].beats; return b * 500; }
  function tape(alone, btn) {
    stopAll(); if (btn) btn.classList.add('on');
    audio(); if (AC.state === 'suspended') AC.resume();
    say('Loading the two sounds...');
    var L = H.load();
    (L && L.then ? L : Promise.resolve()).then(function () {
      if (!H.ready()) { say('The sound did not load (' + (H.err || 'no file') + '). Try again.'); return; }
      var cv = document.getElementById('tape');
      var steps = STEPS;
      if (alone) {   /* the card's one step on the tape, its sound on it */
        var si = STEPS.findIndex(function (s) { return s.id === STEP[WHICH]; });
        steps = STEPS.slice(si, si + 2);
      }
      say(alone ? 'One beat of pause, then the give.' : 'The harvest.');
      ctl = BohemiaHarvestScene.play(cv, { part: 'beasts', beat: 500, steps: steps, beast: { src: null, kg: 70 }, night: true, seed: 1207,
        onStep: function (id, i) {
          var ev = id === 'open' ? 'harvest_open' : id === 'quarter' ? 'harvest_joint' : null;
          if (!ev || (alone && ev !== WHICH)) return;
          var st = ctl && ctl.state ? ctl.state() : null, at = st && st.stepAt.length ? st.stepAt[st.stepAt.length - 1] : 0, b0 = 0;
          for (var k = 0; k < i; k++) b0 += steps[k].beats;
          H.heard({ ev: ev, late: Math.max(0, Math.round(at - b0 * 500)) });
          [].forEach.call(document.querySelectorAll('#beats i'), function (t) { t.classList.toggle('on', t.dataset.ev === ev); });
        },
        onDone: function () { [].forEach.call(document.querySelectorAll('button.on'), function (b) { b.classList.remove('on'); }); say('Keep it or kill it.'); } });
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.play === 'all') tape(false, b);
    else if (b.dataset.play === 'alone') tape(true, b);
    else if (b.dataset.stop) { stopAll(); say('Stopped.'); }
  });
  window.__CARD = { play: function (alone) { tape(!!alone, null); }, state: function () { return { log: H ? H.log.slice() : [], scene: ctl && ctl.state ? ctl.state() : null, which: WHICH, ac: AC ? AC.state : null }; } };
})();
