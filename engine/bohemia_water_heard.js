/* BOHEMIA -- THE WATER HEARD (SOUNDS FOUR, 12/4/26; VAMILY rule 501, SOUNDS THREE's NEXT).

   PAOLO 11/30 (rule 501): 'if it's raining in the city, maybe that allows people to fast travel between the settlements, and it's
   this creepy sewage boat thing, hop on some makeshift ass economic apocalypse raft'. WORLD 18 built the rain, the washes running
   for three hours after it, the raft down the open wash and under the street, and the pontoon across Lake Mead
   (slices/bohemia_rain_raft.js). MEASURED 12/4 BEFORE THIS: every one of them was silent; in a storm the map played its dry desert
   wind, and a ride through a flash flood made no sound at all.

   WHAT PLAYS, all of it on the map only, exactly where the map's desert plays (MAPDESERT.want(): the map posted in the last 1.5 s,
   no settlement screen, the RUN or MAP tab, the page visible, not the quiet front screen), the files in slices/vote/water_heard/
   (real CC0 recordings through the game's tape, tools/bohemia_water_heard.py, levels baked against the desert bed's own):
     - THE RAIN while it rains, over the desert wind (AMBIENCE).
     - THE WASHES RUNNING, far off, while the channels run (the rain and three hours after), as loud as they run (flow 1 to 0):
       the sound that says the raft is there (AMBIENCE).
     - FAR THUNDER while it rains, one strike every 18 to 45 s, on the beat (AMBIENCE).
     - THE RIDE: the raft in the open wash, the raft under the street (a crossfade of 0.8 s the moment its cell goes under or
       comes out), the pontoon on the lake; the push-off when a ride starts and the bump when it lands (EFFECTS).
   ON THE BEAT: every loop and every moment starts on the shell's grid (window.__beatNext, THE ONE BEAT), and every knock, drip
   and oar stroke inside a loop sits on a beat of it (the tool's check holds that).
   WHAT IT READS: the map's state (window event 'bohemia-mapstate', RUN's mapState()), its field `water` (the raft module's
   heard(): raining, flow, ride {kind, under, held, n}). Nothing else; no frame is reached into.
   FIRST PLAY IS LIGHT (rule 418(a)): nothing loads until the weather or a ride asks for it.
   Gate: gates/the_water_heard_gate.js. */
(function (root) {
  'use strict';
  var DIR = 'vote/water_heard/';
  var LEVEL = 0.45;                              /* the map desert's own gain: the files carry their levels against its bed */
  var THUNDER = ['thunder_1', 'thunder_2', 'thunder_3'];
  var XF = 1.0;                                  /* two copies overlapped by one second: the files are eight bars and this */

  var W = root.BOH_WATER = { log: [], last: null, at: 0, buf: {}, loading: {}, rideN: null, rideKind: null, thunderT: null, want: false };

  function AC() { try { if (typeof MUS === 'undefined') return null; MUS.audio(); return MUS.AC || null; } catch (e) { return null; } }
  function amb() { try { return (root.__ambBus && root.__ambBus()) || null; } catch (e) { return null; } }
  function fx() { try { var o = root.__sfxOut && root.__sfxOut(); return o ? o.bus : null; } catch (e) { return null; } }
  function onBeat(ac, lead) { var t = ac.currentTime + (lead || 0.05); try { return root.__beatNext ? root.__beatNext(t) : t; } catch (e) { return t; } }

  function load(ac, id) {
    if (W.buf[id]) return Promise.resolve(W.buf[id]); if (W.loading[id]) return W.loading[id];
    return (W.loading[id] = fetch(DIR + id + '.mp3').then(function (r) { if (!r.ok) throw new Error(id + ' ' + r.status); return r.arrayBuffer(); })
      .then(function (ab) { return new Promise(function (res, rej) { ac.decodeAudioData(ab, res, rej); }); })
      .then(function (b) { W.buf[id] = b; return b; })
      .catch(function (e) { delete W.loading[id]; W.log.push({ id: id, err: String(e) }); throw e; }));
  }

  /* ONE LOOP: a file of eight bars and one second, two copies overlapped by that second (the map desert's way), started on the
     beat, its gain a level that can move (the washes follow the flow; under and open cross). */
  function Loop(name, bus) { this.name = name; this.bus = bus; this.id = null; this.g = null; this.timer = null; this.level = 0; }
  Loop.prototype.play = function (id, level, fadeS) {
    var ac = AC(); if (!ac) return;
    if (this.id === id) { this.set(level, fadeS); return; }
    this.stop(fadeS); var self = this; this.id = id; this.level = level;
    load(ac, id).then(function (b) {
      if (self.id !== id || self.g) return;
      var out = self.bus(); if (!out) { self.id = null; return; }
      var t0 = onBeat(ac), g = self.g = ac.createGain();
      g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(self.level, t0 + (fadeS || 1.2)); g.connect(out);
      W.log.push({ on: id, at: Math.round(t0 * 1000) / 1000, level: Math.round(self.level * 1000) / 1000 });
      var step = b.duration - XF;
      (function one(at) {
        if (self.id !== id || self.g !== g) return;
        var s = ac.createBufferSource(); s.buffer = b; var v = ac.createGain(); s.connect(v); v.connect(g);
        v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(1, at + XF);
        v.gain.setValueAtTime(1, at + b.duration - XF); v.gain.linearRampToValueAtTime(0, at + b.duration);
        s.start(at);
        self.timer = setTimeout(function () { one(at + step); }, Math.max(100, (at + step - ac.currentTime - 0.5) * 1000));
      })(t0);
    }).catch(function () { if (self.id === id) self.id = null; });
  };
  Loop.prototype.set = function (level, fadeS) {
    this.level = level; var g = this.g, ac = AC(); if (!g || !ac) return;
    try { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setValueAtTime(g.gain.value, ac.currentTime); g.gain.linearRampToValueAtTime(level, ac.currentTime + (fadeS || 1.0)); } catch (e) {}
  };
  Loop.prototype.stop = function (fadeS) {
    if (!this.id) return;
    W.log.push({ off: this.id }); this.id = null; if (this.timer) clearTimeout(this.timer); this.timer = null;
    var g = this.g, ac = AC(); this.g = null; if (!g || !ac) return;
    try { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setValueAtTime(g.gain.value, ac.currentTime); g.gain.linearRampToValueAtTime(0, ac.currentTime + (fadeS || 0.6)); } catch (e) {}
    setTimeout(function () { try { g.disconnect(); } catch (e) {} }, ((fadeS || 0.6) + 0.3) * 1000);
  };

  var RAIN = new Loop('rain', amb), WASH = new Loop('wash', amb), RIDE = new Loop('ride', fx);
  W.loops = { rain: RAIN, wash: WASH, ride: RIDE };

  function once(id, bus, gain) {
    var ac = AC(); if (!ac) return;
    load(ac, id).then(function (b) {
      var out = bus(); if (!out) return;
      var s = ac.createBufferSource(); s.buffer = b; var v = ac.createGain(); v.gain.value = gain == null ? LEVEL : gain; s.connect(v); v.connect(out);
      var at = onBeat(ac, 0.03); s.start(at); W.log.push({ once: id, at: Math.round(at * 1000) / 1000 });
    }).catch(function () {});
  }

  function thunderNext() {
    if (W.thunderT) clearTimeout(W.thunderT);
    W.thunderT = setTimeout(function () {
      W.thunderT = null; if (!RAIN.id) return;
      once(THUNDER[(Math.random() * THUNDER.length) | 0], amb); thunderNext();
    }, 18000 + Math.random() * 27000);
  }

  /* THE DECISION, every map state (500 ms) and every second: the map desert's own rule says whether the map is heard */
  function update() {
    var d = W.last, water = d && d.water, map = false;
    try { map = !!(root.__MAPDESERT && root.__MAPDESERT.want()); } catch (e) { map = false; }
    if (!d || Date.now() - W.at > 1500) map = false;
    W.want = map;
    var rain = map && water && water.raining, flow = map && water ? Math.max(0, Math.min(1, +water.flow || 0)) : 0;
    if (rain) { RAIN.play('rain', LEVEL); if (!W.thunderT) thunderNext(); } else RAIN.stop(1.5);
    if (flow > 0.02) WASH.play('wash_far', LEVEL * flow, 2.0); else WASH.stop(2.0);
    /* THE RIDE: a new ride (its n) is pushed off; a ride gone lands; under the street and out of it crossfade */
    var r = water && water.ride;
    if (r && r.n !== W.rideN) { W.rideN = r.n; W.rideKind = r.kind; once(r.kind === 'boat' ? 'boat_off' : 'raft_off', fx); }
    if (!r && W.rideKind) { once(W.rideKind === 'boat' ? 'boat_in' : 'raft_in', fx); W.rideKind = null; }
    if (r && map) RIDE.play(r.kind === 'boat' ? 'boat' : (r.under ? 'raft_under' : 'raft_open'), LEVEL, 0.8);
    else RIDE.stop(0.6);
  }
  W.update = update;
  W.state = function () { return { want: W.want, rain: RAIN.id, wash: WASH.id, washLevel: WASH.level, ride: RIDE.id, rideN: W.rideN, thunder: !!W.thunderT, water: W.last && W.last.water || null, log: W.log.slice(-20) }; };

  root.addEventListener('bohemia-mapstate', function (e) {
    var d = e && e.detail; if (!d) return;
    W.last = d; W.at = Date.now();
    setTimeout(update, 0);   /* after the shell's own listener has heard the same state (MAPDESERT.hear) */
  });
  setInterval(update, 1000);
})(typeof window !== 'undefined' ? window : this);
