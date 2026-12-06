/* ============================================================================
   BOHEMIA -- AN MP3 IN PIECES: DECODE ONLY THE PART THAT WILL PLAY (SOUNDS SIX 12/6/26; ask row 869, VAMILY rule 512(c):
   'the memory a whole session uses about half of today's... a cheap 4 GB laptop's browser tab'; rule 495(b): one thing, one place).

   WHY: a browser decodes an mp3 WHOLE into 32-bit samples. The voices' two sound sheets are 356 s of one speaker after another
   (26 voice families end to end): decoded they are 29.9 MB held all session (SOUNDS FIVE's census, 12/5), while a town hears
   three or four families. A song's level is 64 s (6.1 MB at 24 kHz), three of them in a fight.

   HOW, on the file as it is (no re-encode, nothing changes on disk):
   - frames(ab): walks the MPEG-1 Layer III frame headers (the sync, the bitrate, the rate, the padding), past an ID3 tag; the
     first frame is LAME's Info/Xing frame when it carries the tag (it holds no sound and tells a decoder to trim the encoder's
     delay) and is never put in a piece, so every piece is a plain stream with the same habit in every browser.
   - piece(AC, ab, F, f0, f1, url[, band]): the bytes of frames f0..f1-1, decoded by THE ONE DECODER (engine/bohemia_decode.js:
     the folder's band picks the rate). An mp3 frame may borrow bits from the frames before it (the bit reservoir), so a piece
     starts WARM frames before the first frame that matters; those first samples are never played.
   - calibrate(AC, ab, F, onsetS, url): where THIS browser puts a sound in a piece. A piece from the first sound frame is
     decoded (half a second past the file's known first onset, onsetS, the tool's own measure: the first sample over -40 dBFS,
     after digital silence from the file's start) and its first sample over the line is found: c = where it landed - onsetS.
     Then for a piece that starts at frame f, the file's time t plays at  t + c - (f - first) * 1152 / rate  in the piece.
     Measured once a file; the same for every piece, since every piece is the same kind of stream.
   - map(F, c, f0): that shift for a piece from f0 (seconds to ADD to a file time to get the piece's time).
   USE: var F = BOH_PIECES.frames(ab); BOH_PIECES.calibrate(AC, ab, F, idx.onset, url).then(c => ...);
        BOH_PIECES.span(F, t0, t1) -> [f0, f1] the frames covering file times t0..t1 with the warm-up;
        BOH_PIECES.piece(AC, ab, F, f0, f1, url).then(buf => source.start(at, t + BOH_PIECES.map(F, c, f0), dur))
   Gate: gates/the_voices_by_family_gate.js (every family's piece against the whole file's decode, sample by sample). */
(function (root) {
  'use strict';
  var BR = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], SR = [44100, 48000, 32000];
  var P = {
    WARM: 8,           /* frames of warm-up before the first frame that matters (the reservoir reaches back at most 511 bytes: two
                          or three frames at these rates; eight is 209 ms, never heard) */
    made: 0, mb: 0, log: [],
    frames: function (ab) {
      var b = new Uint8Array(ab), i = 0, out = [], sr = 0;
      if (b.length > 10 && b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) i = 10 + ((b[6] & 127) << 21 | (b[7] & 127) << 14 | (b[8] & 127) << 7 | (b[9] & 127));
      while (i + 4 <= b.length) {
        if (b[i] !== 0xff || (b[i + 1] & 0xe0) !== 0xe0) { i++; continue; }
        var ver = (b[i + 1] >> 3) & 3, lay = (b[i + 1] >> 1) & 3, bri = b[i + 2] >> 4, sri = (b[i + 2] >> 2) & 3, pad = (b[i + 2] >> 1) & 1;
        if (ver !== 3 || lay !== 1 || bri === 0 || bri === 15 || sri === 3) { i++; continue; }
        var r = SR[sri], len = Math.floor(144 * BR[bri] * 1000 / r) + pad;
        if (!sr) sr = r;
        if (r !== sr || i + len > b.length) break;
        out.push(i, len); i += len;
      }
      var n = out.length / 2, first = 0;
      if (n) {   /* LAME's Info / Xing frame: its side info is all zero and the tag sits where the sound would (mono 21, stereo 36) */
        var o = out[0], mono = ((b[o + 3] >> 6) & 3) === 3, t = o + (mono ? 21 : 36);
        var tag = String.fromCharCode(b[t], b[t + 1], b[t + 2], b[t + 3]);
        if (tag === 'Info' || tag === 'Xing') first = 1;
      }
      return { pos: out, n: n, rate: sr, spf: 1152, first: first };
    },
    /* the frames covering file times t0..t1 (seconds), with the warm-up before and two frames after */
    span: function (F, t0, t1) {
      var f0 = F.first + Math.floor(t0 * F.rate / F.spf) - P.WARM, f1 = F.first + Math.ceil(t1 * F.rate / F.spf) + 3;
      return [Math.max(F.first, f0), Math.min(F.n, f1)];
    },
    map: function (F, c, f0) { return c - (f0 - F.first) * F.spf / F.rate; },
    piece: function (AC, ab, F, f0, f1, url, band) {
      f0 = Math.max(F.first, f0 | 0); f1 = Math.min(F.n, f1 | 0);
      var a = F.pos[2 * f0], z = F.pos[2 * (f1 - 1)] + F.pos[2 * (f1 - 1) + 1];
      var bytes = ab.slice(a, z), D = root.BOH_DECODE;
      var p = D ? D.decode(AC, bytes, url, band) : new Promise(function (res, rej) { try { var q = AC.decodeAudioData(bytes, res, rej); if (q && q.then) q.then(res, rej); } catch (e) { rej(e); } });
      return p.then(function (buf) {
        P.made++; P.mb += buf.length * buf.numberOfChannels * 4 / 1048576;
        P.log.push({ url: String(url || '').replace(/^.*\//, ''), f0: f0, f1: f1, s: +buf.duration.toFixed(2), mb: +(buf.length * 4 / 1048576).toFixed(2), rate: buf.sampleRate });
        if (P.log.length > 60) P.log.shift();
        return buf;
      });
    },
    /* the first sample over the line, from a time on */
    onsetIn: function (buf, from, line) {
      var d = buf.getChannelData(0), sr = buf.sampleRate, i = Math.max(0, Math.floor((from || 0) * sr)), th = line || 0.01;
      for (; i < d.length; i++) if (Math.abs(d[i]) > th) return i / sr;
      return null;
    },
    calibrate: function (AC, ab, F, onsetS, url, band) {
      var f1 = Math.min(F.n, F.first + Math.ceil((onsetS + 0.5) * F.rate / F.spf) + 2);
      return P.piece(AC, ab, F, F.first, f1, url, band).then(function (buf) {
        var at = P.onsetIn(buf, 0, 0.01);
        return at == null ? 0 : at - onsetS;
      });
    }
  };
  root.BOH_PIECES = P;
})(typeof window !== 'undefined' ? window : globalThis);
