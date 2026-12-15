/* BOHEMIA -- THE HARVEST IS HEARD (HARVEST SOUNDS ONE, 12/15/26; VAMILY rule 648(f), ask row 1207).
   PAOLO 12/15: 'during the harvesting shit i need 2 hear like 2 of the uglist most uncomfortable meat harvesting sounds possible please'.
   Research and design: records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_RESEARCH_12_15_26.md. Record: records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_HARVEST_HEARD_12_15_26.md.

   The harvest's tape (slices/bohemia_harvest_scene.js) is BLEED, OPEN, SKIN, QUARTER, COOL, two beats each at 120 BPM. The end screen
   (slices/BOHEMIA_SPOILS_SCREEN.html) posts, the moment a step starts:
     { type: 'BOHEMIA_SFX', ev: 'harvest_open',  late: ms, sent: ms }   OPEN's first beat: the knife's first opening
     { type: 'BOHEMIA_SFX', ev: 'harvest_joint', late: ms, sent: ms }   QUARTER's first beat: a joint parting
     { type: 'BOHEMIA_SFX', ev: 'harvest_stop' }              SKIP, or the tape put away: both cut off with the picture
   late: how long after the beat the step was seen (the tape draws at 24 frames a second, so up to 42 ms); sent: when the end screen
   sent it, on the clock every frame of the page shares (performance.timeOrigin + now). This player starts the sound as far into itself
   as both add up to (measured on a sideways phone: the message alone took 66 ms on a busy frame), so THE GIVE, one beat after the
   sound's 0, lands ON the next beat, not after it.
   The two sounds (slices/harvest_heard/: tools/bohemia_harvest_sounds_one.py, physical models of the real material, never the noise
   recipe, never a recording of a person; levels through the game's own chain, tools/bohemia_harvest_sounds_one_level.js) play on the
   effects bus like the blows, mixed with the music, nothing ducked.
   Until its two files are in, a harvest sound is silent and counted (SOUND SWEEP ONE s.2: no stand-in; 'waited'); never another sound.

   const H = BOH_HARVEST_HEARD.make({ dir: 'harvest_heard/', out: fn -> { AC, bus } });
   H.load();  H.heard(msg) -> 'done' (its event: played, or silent and counted) | null (not its event) */
(function (root) {
  'use strict';
  var NUM = {
    PRE: 0.004,        /* start 4 ms early: the sound's 0 is never eaten */
    LATE_MAX: 0.3,     /* s: a post later than this is a hitch, not a frame: the sound still starts at its 0 */
    STOP_S: 0.03,      /* SKIP: the sound gone with the picture, a 30 ms fade (never a click) */
    DB: 0.0            /* the index's own gain lands it at its mark; nothing on top */
  };
  var EVENTS = { harvest_open: 1, harvest_joint: 1 };
  function make(opts) {
    opts = opts || {};
    var nowMs = opts.now || function () { return (root.performance && performance.now()) || Date.now(); };
    var absNow = function () { return (root.performance && performance.timeOrigin ? performance.timeOrigin : 0) + nowMs(); };
    var S = {
      NUM: NUM, dir: opts.dir || 'harvest_heard/', idx: null, bufs: {}, loading: null, err: null, playing: [], log: [], waited: 0, count: 0,
      out: opts.out || null,
      ready: function () { var self = this; return !!(this.idx && Object.keys(EVENTS).every(function (n) { return !!self.bufs[n]; })); },
      ctx: function () { var o = this.out && this.out(); return o && o.AC ? o : null; },
      load: function () {
        var self = this, o = this.ctx(); if (this.loading || this.ready() || !o) return this.loading;
        var AC = o.AC;
        this.loading = fetch(this.dir + 'index.json').then(function (r) { if (!r.ok) throw new Error('index ' + r.status); return r.json(); })
          .then(function (idx) {
            return Promise.all(Object.keys(EVENTS).map(function (n) {
              var v = idx.voices[n]; if (!v) throw new Error('no ' + n);
              return fetch(self.dir + v.file).then(function (r) { if (!r.ok) throw new Error(v.file + ' ' + r.status); return r.arrayBuffer(); })
                .then(function (ab) { return new Promise(function (res, rej) { AC.decodeAudioData(ab, res, rej); }); })
                .then(function (b) { self.bufs[n] = b; });
            })).then(function () { self.idx = idx; });
          })
          .catch(function (e) { self.err = String(e && e.message || e); self.loading = null; });
        return this.loading;
      },
      stop: function () {
        var o = this.ctx(); if (!o) return;
        var t = o.AC.currentTime;
        this.playing.forEach(function (p) { try { p.g.gain.setTargetAtTime(0, t, NUM.STOP_S / 3); p.s.stop(t + NUM.STOP_S * 2); } catch (_e) {} });
        this.playing = [];
      },
      play: function (name, lateMs, sentAbs) {
        var o = this.ctx(); if (!o) return null;
        var v = this.idx.voices[name], b = this.bufs[name], AC = o.AC;
        /* how late it is now: the tape saw the step late (lateMs), and the message took its own time to get here (sent: the end
           screen's clock, timeOrigin + now, the one clock every frame of the page shares) */
        var trip = sentAbs > 0 ? Math.max(0, absNow() - sentAbs) : 0;
        var lateAll = (+lateMs || 0) + trip;
        var late = lateAll / 1000 > NUM.LATE_MAX ? 0 : Math.max(0, lateAll / 1000);
        var s = AC.createBufferSource(), g = AC.createGain(), self = this;
        s.buffer = b; g.gain.value = Math.pow(10, ((v.db || 0) + NUM.DB) / 20);
        s.connect(g); g.connect(o.bus);
        var at = AC.currentTime, from = Math.max(0, v.at_s + late - NUM.PRE), dur = Math.max(0.05, v.dur_s - late + NUM.PRE);
        s.start(at, from, dur);
        var rec = { s: s, g: g, name: name }; this.playing.push(rec);
        s.onended = function () { var i = self.playing.indexOf(rec); if (i >= 0) self.playing.splice(i, 1); try { s.disconnect(); g.disconnect(); } catch (_e) {} };
        /* when THE GIVE lands, in this page's clock (ms): the buffer's 'from' plays now, the give is at_s + give_s in the buffer */
        var giveIn = (v.at_s + v.give_s - from) * 1000;
        this.count++;
        var e = { ev: name, late: Math.round((+lateMs || 0)), trip: Math.round(trip), t: nowMs(), give_at: nowMs() + Math.max(0, giveIn), abs: absNow() + Math.max(0, giveIn), db: v.db, from: +from.toFixed(4) };
        this.log.push(e); if (this.log.length > 60) this.log.shift();
        return e;
      },
      heard: function (m) {
        if (!m || !m.ev) return null;
        if (m.ev === 'harvest_stop') { this.stop(); this.log.push({ ev: 'harvest_stop', t: nowMs() }); return 'done'; }
        if (!EVENTS[m.ev]) return null;
        if (!this.ready()) { if (!this.loading && !this.err) this.load(); this.waited++; this.log.push({ ev: m.ev, silent: true, why: this.err || 'not in yet', t: nowMs() }); return 'done'; }
        this.play(m.ev, m.late, +m.sent || 0);
        return 'done';
      }
    };
    return S;
  }
  root.BOH_HARVEST_HEARD = { NUM: NUM, EVENTS: EVENTS, make: make };
})(typeof window !== 'undefined' ? window : globalThis);
