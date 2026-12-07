/* ============================================================================
   BOHEMIA -- THE BEASTS CRY, EACH ITS OWN (SOUNDS SEVEN 12/7/26; VAMILY rule 575, Paolo 12/7: 'The enemies and the animals that I
   hit also have to make noise too when I hit them, dumbass.'; research and design first, rule 556:
   records/BOHEMIA_SOUNDS_SEVEN_EVERY_BLOW_CRIES_OUT_12_7_26.md).

   THE BANK of every beast family's cries (slices/fight_cries/: tools/bohemia_sounds_the_beasts_cry.py, real CC0 recordings of real
   animals, nothing synthesized): three HURT takes by how hard the blow landed (a graze, a hit, a heavy blow) and the DEATH take a
   killing blow draws. Two players read it: the punch's (engine/bohemia_punch_heard.js: the cry after a blow) and the deaths'
   (engine/bohemia_death_sounds.js: the killing blow). One bank, one place (rule 495(b)).

   CHEAP ON A PHONE (rule 512): the file's bytes (0.6 MB) are fetched once when a fight comes up; a family is DECODED ALONE, only when
   its beast is on the board (the fight says which: BOHEMIA_COMBAT_STARTED's beasts) or first struck, through the piece decoder
   (engine/bohemia_mp3_pieces.js, THE ONE DECODER at 22.05 kHz: animal cries live under 11 kHz), at most NUM.HELD families held,
   all let go between fights (BOH_DECODE.fightOnly). A family about 3 to 8 s: 0.3 to 0.7 MB decoded, not the 6.9 MB of the whole.
   Without the piece decoder (a page that does not carry it) the file is decoded whole, the old way.

   const C = BOH_CRIES.make({ dir: 'fight_cries/', out: fn -> { AC, bus } });
   C.load();  C.need(['coyote', 'feral_bull']);
   C.take(kind, 'hurt', sev, heavy) / C.take(kind, 'death') -> { buf, off, dur, db, fam, k } | null (not decoded yet: it is asked for,
     the caller plays what it played before, never silence)
   BOH_CRIES.familyOf(idx, kind) -> the family a beast row cries as ('wolf', 'hog', 'mammoth' ...)
   ============================================================================ */
(function (root) {
  'use strict';
  var NUM = {
    HELD: 8,          /* families held decoded at once (a fight has one to four kinds of beast) */
    BAND: 11000       /* the cries' band (Hz): THE ONE DECODER decodes them at 22.05 kHz (tools/bohemia_sounds_the_beasts_cry.py --check) */
  };
  function familyOf(idx, kind) {
    if (!idx || kind == null) return null;
    var k = String(kind).toLowerCase();
    if (idx.kinds && idx.kinds[k]) return idx.kinds[k];
    var G = idx.guess || [];
    for (var i = 0; i < G.length; i++) { try { if (new RegExp(G[i][0]).test(k)) return G[i][1]; } catch (_e) {} }
    return null;
  }
  /* the hurt take for how hard it landed: a heavy blow the heavy cry, a graze (under the bank's graze line) the small one */
  function takeK(idx, sev, heavy) {
    if (heavy) return 2;
    var g = idx && typeof idx.graze_under === 'number' ? idx.graze_under : 0.2;
    return typeof sev === 'number' && sev < g ? 0 : 1;
  }
  function make(opts) {
    opts = opts || {};
    var S = {
      NUM: NUM, dir: opts.dir || 'fight_cries/', idx: null, bytes: null, F: null, c: null, whole: null,
      fams: {}, pending: {}, loading: null, err: null, used: 0, log: [],
      out: opts.out || null,
      ctx: function () { var o = this.out && this.out(); return o && o.AC ? o : null; },
      ready: function () { return !!(this.idx && this.bytes && (this.c !== null || this.whole)); },
      load: function () {
        var self = this, o = this.ctx(); if (this.ready()) return Promise.resolve(true); if (this.loading || !o) return this.loading;
        var AC = o.AC, P = root.BOH_PIECES;
        this.loading = (this.idx ? Promise.resolve(this.idx) : fetch(this.dir + 'index.json').then(function (r) { if (!r.ok) throw new Error('index ' + r.status); return r.json(); }))
          .then(function (idx) { self.idx = idx; return self.bytes ? self.bytes : fetch(self.dir + idx.file).then(function (r) { if (!r.ok) throw new Error(idx.file + ' ' + r.status); return r.arrayBuffer(); }); })
          .then(function (ab) {
            self.bytes = ab; var url = self.dir + self.idx.file;
            if (P && typeof self.idx.onset === 'number') {
              self.F = P.frames(ab);
              return P.calibrate(AC, ab, self.F, self.idx.onset, url, NUM.BAND).then(function (c) { self.c = c; });
            }
            var D = root.BOH_DECODE;   /* no piece decoder on this page: the whole file, the old way */
            return (D ? D.decode(AC, ab.slice(0), url, NUM.BAND) : new Promise(function (res, rej) { AC.decodeAudioData(ab.slice(0), res, rej); }))
              .then(function (b) { self.whole = b; });
          })
          .then(function () { self.loading = null; return true; })
          .catch(function (e) { self.err = String(e); self.loading = null; return false; });
        return this.loading;
      },
      /* decode the families of these beast kinds (the board's), each alone */
      need: function (kinds) {
        var self = this; if (!this.ready()) { var L = this.load(); if (L && L.then) L.then(function (ok) { if (ok) self.need(kinds); }); return; }
        (kinds || []).forEach(function (kd) { var f = familyOf(self.idx, kd); if (f) self.fam(f); });
      },
      fam: function (f) {
        var self = this, F = this.idx && this.idx.families[f]; if (!F) return null;
        if (this.whole) return { buf: this.whole, sh: 0 };
        var h = this.fams[f]; if (h) { h.used = ++this.used; return h; }
        if (this.pending[f] || !this.ready()) return null;
        var o = this.ctx(), P = root.BOH_PIECES; if (!o || !P) return null;
        var sp = P.span(this.F, F.span[0], F.span[1]);
        this.pending[f] = P.piece(o.AC, this.bytes, this.F, sp[0], sp[1], this.dir + this.idx.file, NUM.BAND).then(function (buf) {
          delete self.pending[f];
          self.fams[f] = { buf: buf, sh: P.map(self.F, self.c, sp[0]), used: ++self.used, f0: sp[0] };
          var names = Object.keys(self.fams);
          while (names.length > NUM.HELD) {   /* the family heard longest ago goes */
            names.sort(function (a, b) { return self.fams[a].used - self.fams[b].used; });
            delete self.fams[names.shift()];
          }
          self.log.push({ fam: f, s: +buf.duration.toFixed(2), rate: buf.sampleRate }); if (self.log.length > 60) self.log.shift();
        }).catch(function (e) { delete self.pending[f]; self.err = String(e); });
        return null;
      },
      take: function (kind, what, sev, heavy) {
        var f = familyOf(this.idx, kind); if (!f) { if (!this.ready() && !this.loading) this.load(); return null; }
        var F = this.idx.families[f]; if (!F) return null;
        var h = this.fam(f); if (!h) return null;
        var k = what === 'death' ? 0 : takeK(this.idx, sev, heavy), t = (what === 'death' ? F.death : F.hurt)[k];
        if (!t) return null;
        return { buf: h.buf, off: t[0] + h.sh, dur: t[1], db: t[2], fam: f, k: k, what: what };
      },
      held: function () { return Object.keys(this.fams); },
      /* THE FIGHT'S OWN SOUND ONLY IN A FIGHT: the decoded families go between fights; the bytes stay (never a second download) */
      release: function () { this.fams = {}; this.whole = null; return true; },   /* the piece decoder's calibration stays: the file has not changed */
      wake: function () { if (!this.ready() && !this.loading) this.load(); }
    };
    return S;
  }
  root.BOH_CRIES = { NUM: NUM, familyOf: familyOf, takeK: takeK, make: make };
})(typeof window !== 'undefined' ? window : globalThis);
