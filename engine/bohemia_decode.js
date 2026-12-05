/* ============================================================================
   BOHEMIA -- ONE DECODER, AT THE RATE THE SOUND NEEDS, AND THE FIGHT'S SOUNDS ONLY IN A FIGHT
   (SOUNDS FIVE 12/5/26; ask row 869, VAMILY rule 512(c): 'the memory a whole session uses about half of today's... a cheap 4 GB
   laptop's browser tab, about 400 MB'; rule 495(b): one thing, one place).

   MEASURED FIRST (tools/bohemia_sounds_five_audio_alive.js: every decodeAudioData wrapped, every decoded sound tagged with its file,
   counted alive after two collections; the laptop, his path of two fights and five towns, main 6c83cf271): 112 MB at the first
   town, 131 MB from the first fight on, every step after. NOT THE SONGS, as row 869 said: one song level alive at a time, 11.6 MB.
   THE VOICES are half of it (voice_heard: squiggle.mp3 126 s and squiggle_more.mp3 230 s, 59.9 MB: the 230 s 'song' of the probe
   was the voices' sprite), then the deaths (19.1), the bullets' landings (17.6), the guns (8.2), the punch (8.1, 12.7 with the
   weight). Every one decoded at the context's own rate (44.1 or 48 kHz) and kept for the whole session.
   WHAT A SOUND HOLDS, MEASURED ON ITS OWN FILE (the share of its energy above a frequency, Welch, the whole file):
     voice_heard/   above 8 kHz -61 dB (squiggle), above 7 kHz -90 dB (squiggle_more); above 11 kHz -100 dB: nothing there
     fight_death/   above 11 kHz -46.7 dB         radio/   above 10 kHz -92.7 dB (a handheld's band)
     vote/songs/    a phone has decoded them at 24 kHz since 10/25; on a laptop a song's levels go to 24 kHz only when all three keep
                    40 dB under over 12 kHz (22 of the 31; nine carry a hat up there, -27 to -39 dB, and keep the laptop's full
                    rate), each song measured by the songs' patch (b24 in the book); a song's hit keeps the full rate
     the guns, the landings, the punch: above 11 kHz -27 to -32 dB: a crack lives there, so they keep the full rate
   So a sound whose band ends under a rate's half decodes AT that rate: the same sound, half the memory. The rates stop at 22.05 kHz
   on purpose: the browser plays a buffer at another rate through a linear interpolator, and at 22.05 kHz every image it makes of
   the band lands at 17 kHz or over and 11 dB or more under the band's own top (at 16 kHz the voices' images would sit at 14 kHz,
   17 dB under: the reason 16 kHz is not used). The gate re-measures every file of every folder in the table (gates/
   one_decoder_gate.py): a new file with treble in a band-limited folder goes red before it ships dull.
   AND THE FIGHT'S OWN SOUNDS ONLY IN A FIGHT: a player that says so (fightOnly) is let go AWAY_S after the fight's frame leaves
   the page and decoded again, from the bytes it kept (never a second download), the moment a fight's frame comes up (a slow phone
   shows the frame seconds before the board; the first death is turns later).
   USE: BOH_DECODE.decode(AC, arrayBuffer, url[, band]) -> Promise<AudioBuffer>   (url: the file's path, its folder picks the rate;
        band: the caller's own measured band in Hz, 0 for the context's rate)
        BOH_DECODE.fightOnly(name, { release: fn -> bool, wake: fn })
   ============================================================================ */
(function (root) {
  'use strict';
  /* the folders whose band was measured, and the band (Hz) every file in them stays under (the gate holds it) */
  var BANDS = [
    ['voice_heard/', 10500],
    ['fight_death/', 11000],
    ['radio/', 9500]
  ];   /* the songs pass their own band (each song measured by tools/bohemia_sounds_the_songs_go_in_patch.py: b24 in the book) */
  var RATES = [22050, 24000, 32000];   /* the lowest whose half covers the band; never under 22.05 kHz (see above) */
  var D = {
    BANDS: BANDS, RATES: RATES, AWAY_S: 8, made: 0, low: 0, log: [], fight: [], away: 0,
    bandOf: function (url) {
      var u = String(url || '');
      for (var i = 0; i < BANDS.length; i++) if (u.indexOf(BANDS[i][0]) >= 0 && (!BANDS[i][2] || BANDS[i][2].some(function (p) { return u.indexOf(p) >= 0; }))) return BANDS[i][1];
      return 0;
    },
    rateOf: function (url, AC, band) {
      var b = band != null ? band : D.bandOf(url); if (!b) return 0;
      for (var i = 0; i < RATES.length; i++) if (RATES[i] / 2 >= b) return (!AC || RATES[i] < AC.sampleRate) ? RATES[i] : 0;
      return 0;
    },
    /* the one decoder: at the rate the file's band needs when that is under the context's own, else the context's */
    decode: function (AC, ab, url, band) {
      var r = D.rateOf(url, AC, band), C = root.OfflineAudioContext || root.webkitOfflineAudioContext, d = null, i;
      if (r && C) for (i = RATES.indexOf(r); i >= 0 && i < RATES.length && !d; i++) { try { d = new C(1, 1, RATES[i]); } catch (e) { d = null; } }
      var by = d || AC;
      return new Promise(function (res, rej) {
        try { var p = by.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); } catch (e) { rej(e); }
      }).then(function (b) {
        D.made++; if (d) D.low++;
        D.log.push({ url: String(url || '').replace(/^.*\/slices\//, '').replace(/\?.*$/, ''), rate: b.sampleRate, s: +b.duration.toFixed(1), mb: +(b.length * b.numberOfChannels * 4 / 1048576).toFixed(2) });
        if (D.log.length > 120) D.log.shift();
        return b;
      });
    },
    fightOnly: function (name, p) { D.fight.push({ name: name, p: p }); },
    fighting: function () { try { return !!(root.document && document.getElementById('fightFrame')); } catch (e) { return false; } }
  };
  /* the fight watcher: wake every fight-only player while a fight's frame is up; let them go AWAY_S after it leaves */
  if (root.setInterval && root.document) root.setInterval(function () {
    if (D.fighting()) { D.away = 0; D.fight.forEach(function (f) { try { if (f.p.wake) f.p.wake(); } catch (e) {} }); return; }
    D.away++;
    if (D.away === D.AWAY_S) D.fight.forEach(function (f) { try { if (f.p.release && f.p.release()) D.log.push({ released: f.name, at: Date.now() }); } catch (e) {} });
  }, 1000);
  root.BOH_DECODE = D;
})(typeof window !== 'undefined' ? window : globalThis);
