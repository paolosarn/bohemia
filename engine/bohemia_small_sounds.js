/* ============================================================================
   THE SMALL SOUNDS (SMALL TWO, 12/12/26; VAMILY rule 619 (m) and (n)).
   Paolo: 'simple but I want it to feel so good: economic apocalypse, realistic and morbid.' Analog horror for every sound, at the source
   (9/20): physical models only (struck bodies, modes that ring down), never a noise bed (NO SAND, 9/23), never a real person's recording.

   (n) THE SOUND OF MONEY: a heavy battery clunk when payday is paid ('payday_paid'), a dry empty click when he is short ('payday_short').
       The map's nightly bill (BOHEMIA_CITY_WORLD.html crewBillNight, wrapped by slices/bohemia_sound_of_money.js) asks the shell's one
       dispatcher (playSFX) by those names; the shell hands them here.
       THE CLUNK: an 18 kg lead battery set down on boards. The floor's body modes (62, 118, 240 Hz, sagging as they ring), the plastic
       case's clack (820, 1350 Hz, short), the contact pulse, the terminals' small metal ring, and the little second knock as it settles,
       through a soft tape-like saturation. Heavy, dull, worth something.
       THE CLICK: a spring latch with nothing behind it. A press tick and a quieter release, a thin hollow ring of an empty tin box. Dry:
       no room, no tail. It sounds like nothing coming out.
   (m) THE BOSS'S FIRST SILENCE: when a boss fight starts (the fight's frame in the page with the shell's NF.opts.boss), the music drops
       away to a heartbeat for the first turn, then comes in on the bar line when the turn passes (the fight's second BOHEMIA_FIGHT_TURN:
       whoever moved first has finished). The music is held by ONE gain after his music slider (MUSVOL -> hold -> OUT): his slider and
       the dialogue duck are never written. A boss fight that ends, or a first turn longer than HOLD_MAX_S, lets it in. The heartbeat:
       a muffled lub-dub (thumps falling in pitch, as a struck body does, with the valves' short knock a phone's speaker can carry),
       one every HEART_BEATS beats at 120 BPM.
   The felt numbers are in the tuning table (records/BOHEMIA_TUNING_NUMBERS_TABLE_DRAFT_9_28_26.json small.*).
   Read hooks: window.__SMALL_SOUNDS (every money sound played), window.__BOSS_SILENCE (the hold's state and its log).
   ============================================================================ */
(function (root) {
  'use strict';
  var HEART_BEATS = 2, HEART_LEVEL = 0.26, HOLD_DOWN_S = 0.35, HOLD_MAX_S = 60, MONEY_LEVEL = 0.9;
  var TAU = Math.PI * 2;
  /* a mode: a sine that rings down, its pitch sagging a little as it dies (a struck plate or a floor board) */
  function mode(d, sr, at, f0, f1, amp, decay, attackMs) {
    var s = Math.round(at * sr), n = d.length, len = Math.min(n - s, Math.round(decay * 7 * sr)), ph = 0, atk = Math.max(1, (attackMs || 1.5) * sr / 1000);
    for (var i = 0; i < len; i++) { var t = i / sr, f = f1 + (f0 - f1) * Math.exp(-t / (decay * 1.4)); ph += TAU * f / sr;
      d[s + i] += Math.sin(ph) * amp * Math.exp(-t / decay) * (1 - Math.exp(-i / atk)); }
  }
  /* the contact itself: a raised-cosine pulse a few milliseconds wide (what a hard body hitting another puts in) */
  function pulse(d, sr, at, ms, amp) { var s = Math.round(at * sr), len = Math.max(2, Math.round(ms * sr / 1000));
    for (var i = 0; i < len && s + i < d.length; i++) d[s + i] += amp * 0.5 * (1 - Math.cos(TAU * i / len)); }
  function sat(d, k) { var t = Math.tanh(k); for (var i = 0; i < d.length; i++) d[i] = Math.tanh(k * d[i]) / t; }
  function norm(d, peak) { var m = 0; for (var i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i])); if (m > 0) for (var j = 0; j < d.length; j++) d[j] *= peak / m; return d; }
  function lowpass(d, sr, hz) { var a = Math.exp(-TAU * hz / sr), y = 0; for (var i = 0; i < d.length; i++) { y = (1 - a) * d[i] + a * y; d[i] = y; } }

  function clunk(sr) {
    var d = new Float32Array(Math.round(0.9 * sr));
    function knock(at, a) {
      pulse(d, sr, at, 3.2, 0.9 * a);
      mode(d, sr, at, 74, 58, 1.00 * a, 0.16, 2.5);    /* the boards under it */
      mode(d, sr, at, 131, 112, 0.55 * a, 0.10, 2);
      mode(d, sr, at, 252, 236, 0.42 * a, 0.06, 1.5);   /* the part a phone's speaker carries */
      mode(d, sr, at + 0.002, 820, 790, 0.20 * a, 0.022, 0.8);   /* the case's clack */
      mode(d, sr, at + 0.002, 1350, 1310, 0.10 * a, 0.014, 0.6);
      mode(d, sr, at + 0.005, 3120, 3100, 0.035 * a, 0.05, 0.4);  /* the terminals, a small metal ring */
    }
    knock(0.004, 1); knock(0.074, 0.24);   /* down, and the little settle */
    lowpass(d, sr, 4200); sat(d, 1.7);
    return norm(d, 0.62);
  }
  function click(sr) {
    var d = new Float32Array(Math.round(0.26 * sr));
    function tick(at, a) { pulse(d, sr, at, 0.5, 0.8 * a); mode(d, sr, at, 1960, 1900, 0.45 * a, 0.012, 0.2); mode(d, sr, at, 4300, 4250, 0.22 * a, 0.005, 0.15);
      mode(d, sr, at + 0.001, 640, 610, 0.12 * a, 0.035, 0.5); }   /* the empty tin's thin hollow */
    tick(0.003, 1); tick(0.088, 0.45);    /* the press, and the release: nothing came out */
    return norm(d, 0.42);
  }
  function heart(sr) {
    var len = Math.round(HEART_BEATS * 0.5 * sr), d = new Float32Array(len);
    mode(d, sr, 0, 56, 31, 1.0, 0.07, 5); mode(d, sr, 0, 96, 70, 0.25, 0.04, 5);        /* lub */
    mode(d, sr, 0.3125, 48, 29, 0.62, 0.06, 5); mode(d, sr, 0.3125, 84, 64, 0.16, 0.035, 5);   /* dub, his PULSE's gap */
    /* THE VALVES: what a phone's small speaker can carry (it plays little under 150 Hz): the knock of the valves closing, short */
    mode(d, sr, 0.004, 150, 112, 0.30, 0.045, 3); mode(d, sr, 0.006, 380, 340, 0.10, 0.014, 1.5);
    mode(d, sr, 0.3165, 170, 128, 0.22, 0.04, 3); mode(d, sr, 0.318, 420, 380, 0.07, 0.012, 1.5);
    lowpass(d, sr, 700);   /* heard from inside the chest */
    return norm(d, 0.9);
  }
  var RENDER = { payday_paid: clunk, payday_short: click };
  function features(d, sr) {   /* what a gate reads back: how long it rings above -40 dB, how bright it is (zero crossings a second), what a phone plays of it */
    var peak = 0, last = 0, zc = 0; for (var i = 0; i < d.length; i++) { var v = Math.abs(d[i]); if (v > peak) peak = v; }
    for (var j = 0; j < d.length; j++) { if (Math.abs(d[j]) > peak * 0.01) last = j; if (j && (d[j] >= 0) !== (d[j - 1] >= 0)) zc++; }
    /* phone: the share of its energy above 150 Hz, what a phone's small speaker can play (a one-pole high-pass) */
    var a = Math.exp(-TAU * 150 / sr), y = 0, x0 = 0, e = 0, tot = 0; for (var k = 0; k < d.length; k++) { y = a * (y + d[k] - x0); x0 = d[k]; e += y * y; tot += d[k] * d[k]; }
    return { peak: peak, ringMs: Math.round(1000 * last / sr), zcPerS: Math.round(zc / (d.length / sr)), phone: tot > 0 ? Math.round(1000 * e / tot) / 1000 : 0 };
  }

  var LOG = []; root.__SMALL_SOUNDS = LOG;
  var CACHE = {};
  function buf(AC, ev) { var k = ev + '@' + AC.sampleRate; if (CACHE[k] && CACHE[k].ctx === AC) return CACHE[k].b;
    var d = (ev === 'heart' ? heart : RENDER[ev])(AC.sampleRate), b = AC.createBuffer(1, d.length, AC.sampleRate); b.copyToChannel ? b.copyToChannel(d, 0) : b.getChannelData(0).set(d);
    CACHE[k] = { ctx: AC, b: b }; return b; }
  function has(ev) { return !!RENDER[ev]; }
  function play(ev, bus, AC) {
    if (!RENDER[ev] || !AC || !bus) return null;
    var s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf(AC, ev); g.gain.value = MONEY_LEVEL; s.connect(g); g.connect(bus); s.start(AC.currentTime + 0.01);
    var rec = { ev: ev, at: Date.now(), t: AC.currentTime, len: s.buffer.duration }; LOG.push(rec); if (LOG.length > 30) LOG.shift();
    return rec;
  }

  var API = { has: has, play: play, clunk: clunk, click: click, heart: heart, features: features, HEART_BEATS: HEART_BEATS, HEART_LEVEL: HEART_LEVEL, HOLD_MAX_S: HOLD_MAX_S, MONEY_LEVEL: MONEY_LEVEL };
  root.BohemiaSmallSounds = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (typeof document === 'undefined' || !root.addEventListener) return;

  /* ---------- (m) THE BOSS'S FIRST SILENCE, in the shell (the alpha and the demo cut from it) ---------- */
  var B = { on: false, frame: null, turns: 0, hold: null, heart: null, heartBus: null, log: [], engaged: 0, released: 0, why: null, since: 0 };
  root.__BOSS_SILENCE = B;
  function mus() { try { return typeof MUS !== 'undefined' ? MUS : root.MUS || null; } catch (e) { return root.MUS || null; } }
  function nf() { try { return typeof NF !== 'undefined' ? NF : root.NF || null; } catch (e) { return root.NF || null; } }
  function holdNode() {
    var M = mus(); if (!M || !M.AC || !M.MUSVOL || !M.OUT) return null;
    if (B.hold && B.hold.context === M.AC && B.hold.__from === M.MUSVOL) return B.hold;
    var g = M.AC.createGain(); g.gain.value = 1;
    try { M.MUSVOL.disconnect(M.OUT); } catch (e) {}
    M.MUSVOL.connect(g); g.connect(M.OUT); g.__from = M.MUSVOL; B.hold = g;
    return g;
  }
  function sfx() { try { var o = root.__sfxOut && root.__sfxOut(); return o && o.bus ? o.bus : null; } catch (e) { return null; } }
  function nextBar(M) { try { var step = M.step | 0, toBar = (16 - (step % 16)) % 16, t = M.nextT || M.AC.currentTime; return Math.max(M.AC.currentTime + 0.12, t + toBar * 0.125); } catch (e) { return null; } }
  function engage(f) {
    var M = mus(), g = holdNode(); if (!M || !g) return false;
    var AC = M.AC, t = AC.currentTime;
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0.0001, t + HOLD_DOWN_S);
    try { var hb = AC.createGain(); hb.gain.value = 0; hb.connect(sfx() || M.OUT); var s = AC.createBufferSource(); s.buffer = buf(AC, 'heart'); s.loop = true; s.connect(hb);
      s.start(t + HOLD_DOWN_S * 0.5); hb.gain.setValueAtTime(0, t); hb.gain.linearRampToValueAtTime(HEART_LEVEL, t + HOLD_DOWN_S); B.heart = s; B.heartBus = hb; } catch (e) {}
    B.on = true; B.frame = f; B.turns = 0; B.engaged++; B.since = Date.now(); B.why = null;
    B.log.push({ ev: 'hold', at: Date.now(), boss: (nf() && nf().opts && nf().opts.boss && nf().opts.boss.n) || null }); if (B.log.length > 20) B.log.shift();
    return true;
  }
  function release(why) {
    if (!B.on) return; var M = mus(); B.on = false; B.released++; B.why = why;
    try { var AC = M.AC, t = AC.currentTime, at = why === 'turn' ? (nextBar(M) || t + 0.5) : t + 0.25, g = B.hold;
      g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.setValueAtTime(0.0001, Math.max(t, at - 0.3)); g.gain.linearRampToValueAtTime(1, at);
      if (B.heartBus) { B.heartBus.gain.cancelScheduledValues(t); B.heartBus.gain.setValueAtTime(B.heartBus.gain.value, t); B.heartBus.gain.linearRampToValueAtTime(0, at + 0.4); }
      var s = B.heart; if (s) setTimeout(function () { try { s.stop(); } catch (e) {} }, Math.max(0, (at + 0.5 - t) * 1000)); } catch (e) {}
    B.heart = null; B.log.push({ ev: 'in', at: Date.now(), why: why, held: Date.now() - B.since }); if (B.log.length > 20) B.log.shift();
  }
  setInterval(function () {
    try {
      var f = document.getElementById('fightFrame'), n = nf();
      if (B.on && (!f || f !== B.frame)) return release('over');
      if (B.on && Date.now() - B.since > HOLD_MAX_S * 1000) return release('long');
      if (B.on || !f || f === B.seen) return;
      if (!(n && n.opts)) return;
      B.seen = f;
      if (n.opts.boss && !root.__BOSS_SILENCE_OFF) engage(f);
    } catch (e) { B.err = String(e && e.message || e); }
  }, 100);
  root.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!B.on || !d) return;
    if (d.type === 'BOHEMIA_FIGHT_OVER') return release('over');
    if (d.type !== 'BOHEMIA_FIGHT_TURN') return;
    try { var n = nf(); if (n && n.frame && ev.source !== n.frame.contentWindow) return; } catch (e) {}
    B.turns++; if (B.turns >= 2) release('turn');   /* the first turn told, then the turn passes: the song comes in */
  });
  API.boss = B; API.release = release;
})(typeof window !== 'undefined' ? window : this);
