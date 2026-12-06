# SOUNDS SIX -- THE VOICES BY FAMILY: ONLY THE VOICES THAT SPEAK ARE DECODED (12/6/26)

BUILD 12/6zr - THE VOICES BY FAMILY. Ask row 869, VAMILY rule 512(c) (a session's memory about half of today's; the crash of
12/2 was memory), 495 (at the root, one place), 480(c). SOUNDS FIVE's NEXT (2), done before (1) THE SONGS IN PIECES because it is
the bigger number (29.9 MB against about 15 in a fight) and it builds the piece decoder the songs need.

## 1. MEASURED BEFORE
- SOUNDS FIVE's census (12/5, tools/bohemia_sounds_five_audio_alive.js): the voices' two sheets (slices/voice_heard/squiggle.mp3,
  125.7 s, the six; squiggle_more.mp3, 230.1 s, the twenty real people) decoded whole at 22.05 kHz: 10.6 + 19.4 = 29.9 MB, held all
  session, from the first line on; half of every sound the game held. Re-measured here: the plant (no piece decoder) holds 29.93 MB.
- A town hears three or four of the 26 families; a long session at most a dozen.

## 2. THE FILE, READ (no re-encode, nothing on disk changes)
- Both sheets: MPEG-1 Layer III, mono, 44.1 kHz, 48 and 56 kbps frames, an ID3 tag (45 bytes), then LAME's Info frame (frame 0,
  no sound, the tag that tells a decoder to trim the encoder's delay), then 4,814 and 8,812 sound frames of 1,152 samples.
- Families sit end to end: the six 20 to 23 s each (cand-1 0.10 to 20.18 s ... cand-7 105.19 to 123.77), the breaths 123.80 to
  125.68; the twenty 9.5 to 13.3 s each.

## 3. BUILT
- engine/bohemia_mp3_pieces.js (new, BOH_PIECES, one script tag in the alpha's head; the demo re-cut): frames(ab) walks the frame
  headers past the ID3 tag and knows the Info frame (left out of every piece, so every piece is the same plain stream in every
  browser); span(F, t0, t1) the frames covering a time span with 8 frames of warm-up (the bit reservoir reaches back at most
  511 bytes); piece() decodes a span through THE ONE DECODER (engine/bohemia_decode.js: the voices' folder decodes at 22.05 kHz);
  calibrate() finds where THIS browser puts the file's first onset in a piece (Chromium 25.08 ms: the encoder's 576 and the
  decoder's 529 samples, no longer trimmed because the Info frame is not in the piece); map() the shift for a piece from frame f.
- engine/bohemia_voice_recorded.js (SOUNDS', inlined in the alpha by tools/bohemia_squiggle_patch.py, loaded by the settlement
  screen): load() fetches index.json and the first sheet's bytes, calibrates, decodes the first family and the breaths; every
  other family is decoded from its own frames the first time it speaks (fam, famNow); a voice not in yet is said by the nearest
  family in by pitch while its own decodes (the way the twenty were said before their sheet came), so from his second line a
  person is his own voice; the last FAMS_HELD (8) families kept, the rest let go (a count, never the clock, orders them); the
  breaths their own piece; borrow(T) speaks through another player's families (the town's walkers, slices/bohemia_busy_heard.js:
  one copy on the phone); warm(AC[, ids]) for a render that must not wait; held() says what is decoded. A page with no piece
  decoder (the settlement screen opened alone, the gates' bare pages) decodes each sheet whole as it comes in, exactly the old
  way, every family on it at once and none let go.
- The checks that read the old fields re-aimed with reasons: THE PC PLAYTEST, THE SOUND (borrow, warm), the level tool (the
  family's own piece), ONE DECODER D3 (the voices reach the one decoder through the piece decoder).

## 4. CHECKED
- Gate THE VOICES BY FAMILY 12/0 (new, in the suite): V2 every one of the 26 families and the breaths decoded from its frames
  against the whole sheet's decode: 7 of 7 and 20 of 20 identical sample for sample at the file's 44.1 kHz; within one sample at
  22.05 kHz (the rate converter's phase: the whole decode trims 1,105 samples, an odd number, before halving the rate; a piece
  does not; 23 microseconds, inaudible). V3 the real demo: the first line recorded (cand-7 standing in for am-41), the second his
  own (am-41), no sheet decoded whole, 4.5 MB held (cand-1, cand-7, am-41, the breaths). V4 fourteen people, thirteen families:
  8 held, 8.78 MB. V5 a borrowing player decodes nothing of its own. V6 the plant: no piece decoder, 29.93 MB.
- ONE DECODER 4/0. THE SQUIGGLE, CREEPIER 17/2 and THE PC PLAYTEST, THE SOUND 13/2: the same reds on main before this build
  (no Praat on this box; no breath inside a line; a town line 5.39 s; the song after the battle a faction's), measured both ways.
- DEMO BUILD 25/0. FIRST LOAD R1 6.8 of 7.5 MB (T1 T2 red on this box, as before).

## 5. SAID OUT LOUD
- Memory: 29.9 MB all session became 4.5 MB after one speaker and at most about 9 MB, plus the two sheets' mp3 bytes kept (2.1 MB)
  so a family decodes without a second download. Measured in Chromium; Safari's decoder was not on this box: the calibration is
  measured per browser on the file itself, so a decoder that puts the sound elsewhere is found, not assumed.
- The first line of a person whose voice is not in yet is said in the nearest voice in by pitch (about 50 to 150 ms of decode);
  his next line is his. NEXT: warm the families of the people on screen when a town opens, so even the first line is his.
- Nobody's ear claimed; EYES hears a town's talk on his phone (179).

[bb Battle Brothers' sounds load per scene from many small files; ours keeps two sheets and decodes only the voices that speak.]
[analog horror: one tape, twenty-six people on it; the machine only threads the stretch of tape where the one talking is.]
