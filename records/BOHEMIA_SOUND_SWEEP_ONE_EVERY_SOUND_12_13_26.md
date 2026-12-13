# SOUND SWEEP ONE: EVERY SOUND AND SONG, RANKED (12/13/26)

Ask row 1138, the coordinator's four area sweepers. This lane: every sound and song (the title, the map's bed and ambience, towns,
shops, the hall, the phone, the fights and the one fight song TOURNIQUET (rule 587), the dial, scavenging, payday and money (619(n)),
bosses (619(m): the heartbeat, the first silence), events, his place, the loading stand-ins).

PAOLO 12/13: "I need you to do a full sweep of all this AI slop that is annoying me and pissing me off." "the whole enchilada of the
game." The standing sound law: analog horror for every pixel and every sound (9/20); NO SAND (the second votes, 32e: the noise recipe
is dead, real material only); never a real person's recording, voice or likeness. His standing screen law 15 (12/13): no old asset, no
stand-in while loading.

## 0. HOW IT WAS HEARD

One ear under every door, new this round: tools/bohemia_sound_sweep_one_ear.js. Every ear before it hooked a door the game names
(playSFX, synthV, BOH_SFX.render, a message) and each one learned that a step, a chime, a cry came through another door. This one sits
on the browser's own audio API in every document (the shell, the map's frame, the fight's frame, the town's frame) before any script
runs: every buffer started (which file, or who made it, and its level at the speaker: the buffer's peak times the largest gain on its
path), every oscillator by caller, every AudioContext, every media element and speech call (none: no real voice anywhere), the one
dispatcher's every ask and whether anything stands behind it, each sound bank's moment of readiness, the songbook's song and level
each change, and a recording of the end of the chain (the shell's brickwall) cut by scene.

The demo (as he plays it), phone upright (390 x 844), two walks:
- RUN 1: the title, the door, his first town, the map (travel by three taps), a town's eight buildings opened one by one, a road fight.
  The fight never left its line-up (no AUTO), so run 1 hears the line-up only. Its other scenes stand.
- RUN 2: the same plus the phone's apps, a payday night (paid and short), THE POT's boss fight and a road fight, both on AUTO to the end.
Summaries: records/sound_sweep_one_12_13/ (before_run1_* and before_run2_*: scenes off the recording, every sound by count and level,
the asks, the banks' readiness). The raw ears (13 to 15 MB a run) and the recordings are not in the repo; the tools make them again.
Every file's loudness: tools/bohemia_sound_sweep_one_level.py (the loudest 400 ms, flat and through a phone's band: two 350 Hz high
passes, the fleet's own phone measure); every song level's integrated loudness by ffmpeg's ebur128. Sand: tools/bohemia_sound_sweep_one_sand.js
renders every live take of every bank event twice in an OfflineAudioContext, as it is and with its two noise layers off.

A NOTE ON MY OWN INSTRUMENT, SAID OUT LOUD: run 2's live meter on the brickwall read 15 to 18 dB hotter than the recording of the same
brickwall in the town scenes (it agreed in the fights and in all of run 1). Every level in this record is off the recording, not that
meter. And run 1's per-start levels read a default gain value as 1 where a ramp set it lower (fixed before run 2: a param with
automation reads its largest set value).

## 1. THE LIST, WORST FIRST (how often he hears it, times how wrong it is)

| # | What he hears | Where (tab) | How often | Measured | Status |
|---|---|---|---|---|---|
| 1 | THE SONGS ARE 11 dB APART. One town's song is twice as loud as the next. | MAP and every town (the demo, the RUN tab) | Every song change, all game | Level 1 (what plays on the map and in town) of the 30 road songs: -34.9 to -23.9 LUFS. His nine sit at -25.8 to -28.0 (SLOW BLEED and SLOW CREEP lifted +6.02 already); the eighteen more songs and the new four at -30.8 to -34.9, nothing lifting them. The same first town on two boots: -33.4 dBFS and -22.0 dBFS at the speaker. | FIX 1 |
| 2 | THE TOWN NEVER STOPS CLATTERING. Hammer, broom, crate, pot under everything. | Every town screen, every sheet he opens | Every second he is in a town | The walkers' job sounds, 5.0 to 6.1 a second without a break, 600 in two minutes (run 1); the hammer every beat with a tap between, the broom every beat. A sheet ducks them to 0.35, never stops them. | FIX 2 |
| 3 | THE FIRST VOICE IS THE OLD ONE, THEN IT CHANGES. | The door and the first town | Every new game; then every time a family comes back | After NEW GAME: 109 syllables of the 8/11 voice (superseded 10/24 by the recorded squiggle), then the recorded voice 38 s later. And a man whose voice family was not decoded yet said his line in the NEAREST family's voice, his next in his own: 26 families, 8 held, so it comes back all game. | FIX 3 |
| 4 | THE TOWN'S ANSWERS JUMP IN LEVEL. The clinic's door slams, the board's nail whispers. | Every town, every building tapped | Every tap | The building answers, through a phone's band: the clinic's door -11.5, the hall -12.1, the lot -12.5, the bar -13.9 ... the board's nail -23.0, the armourer -22.3, the clinic's door shutting -22.5: 11.5 dB apart, all at the same gain. The town screen has its own AudioContext and no limiter after it. | FIX 4 |
| 5 | THE FIGHT IS 15 dB LOUDER THAN THE MAP AND SITS ON THE LIMITER. | The fight (off the map) | Every fight | Through a phone's band: the map -37.3 dB, the road fight -21.9, the boss -21.9. The brickwall took up to 4.2 dB off (THE POT) and 2.8 (the road). The fight song's level 3 is -11.5 LUFS, 3 to 4 dB over his nine's level 3; the guns ride +12.2 dB into the compressor by design (tuned at the output, tools/bohemia_bullet_lands_level.js). | HALF: FIX 1 closes 5 to 8 dB of the gap for the quiet songs; the fight's own level is HANDED (s.3) |
| 6 | HIS SONG STARTS ON THE LIVE SYNTH, THEN SWAPS TO THE RECORDING. | The door, the first seconds of the game | Every new game | The songbook's live-engine steps: 20 (2.5 s of SLOW BLEED from his engine, then the recording took over mid-phrase). | FIX 5 |
| 7 | THE FIRST JOURNEY CAN WALK ON THE OLD MODELLED STEPS AND SWITCH. | MAP, the first road | The first journey, when it comes fast | The recorded shoes are fetched at BEGIN as a script; a journey begun before they land walked on TRAVELBED and switched mid-road. | FIX 6 |
| 8 | A FIGHT'S FIRST DEATH, SHOT OR BLOW CAN BE THE OLD SYNTH, THEN THE RECORDING. | The fight | The first seconds of a fight whose bank is still decoding | Measured readiness on run 2: guns, the blows and the voices ready before the first fight; the deaths 30 s after first play; the beasts' cries only when THE POT's fight began. No stand-in played in run 2's two fights; the code still played the old fall, shot or blow whenever its bank was not in (and the fight's banks are let go after every fight and decoded again at the next). | FIX 7 (the decision, s.2) |
| 9 | ONE OF THE SIX 'YOU GET HIT' TAKES IS SAND. | The fight, his man hit | 1 in 6 of his men's hits | hurt_more.4: 89% of its energy is the noise layers (the next worst live take, shot_more.4, 13%). It is a 'more' take added beside his one approved take (hurt.2), never thumbed. | FIX 8 |
| 10 | THREE FIGHT MOMENTS ASK FOR A SOUND AND GET NOTHING. | The fight | swap 5, clear 2, wipe 1 in two fights | 'swap' (a weapon changed) and 'wipe': every candidate thumbed down by him (GRAVEYARD IS FINAL, silent by his ruling). 'clear' (the fight over), 'clear_still', 'gone_quiet', 'equip': never judged, no take, silent. The fight's end is heard in the music's own turn (AFTERSONG). | KEPT AS RULED; the unjudged four HANDED (s.3) |
| 11 | PAYDAY SHORT IS A CLICK 21 dB UNDER PAYDAY PAID. | MAP, the night bill | When he cannot pay | Rendered: the battery clunk's loudest 400 ms -12.4 dB, the empty click -33.3 dB, both at MONEY_LEVEL 0.9. A click that quiet under a song is not heard on a phone. | HANDED to SMALL TWO (its fresh 12/12 design; s.3) |
| 12 | THE TITLE'S CAMERA HUM AND WIND, THE HOUR STRIKE, THE PHONE, THE BOSS'S HEARTBEAT. | TITLE, MAP, the phone, THE POT | Heard and in place | The title: the camera feed's own loop (crashbox feed_e/p, -40 dB) and nothing else, as rule 361 asks. The phone's taps and back: the bank's takes he passed (ui_tap 3, ui_back 3). The heartbeat (619(m)): a lub-dub, two beats, at -24 dB with the song held, then the song on the bar line: as built. | NOTHING TO FIX |

Every sound asked in run 2 (13 names through the one dispatcher): before_run2_asks.json. Every buffer started: before_run*_sounds.json.

## 2. THE STAND-INS: DECIDED THE REALISTIC WAY

The music shell plays an older sound until a newer recording loads, on purpose, 'never silent' (records/BOHEMIA_ASSETS_ONE_EVERY_OLD_ASSET_12_13_26.md
section 4): the old shot, the old fall, the 8/11 voice, TRAVELBED, his song live.

THE DECISION: a sound that has a current recording never plays its old stand-in. It is asked for before the game can need it, and if
it is still not in when he gets there, that moment is silent (and counted), the way law 15 waits for pictures. The one exception is a
recording that FAILED to load (a network error): then the older sound is the sound the game has, and it plays.

WHY THIS AND NOT 'NEVER SILENT':
- The ear learns what a thing sounds like in one hearing. A gun that sounds like one gun on the first shot and another on the third is
  two guns; a man who speaks in one voice and then another is two men (ONE ID, ONE WHOLE PERSON). That switch is what reads as 'slop'.
- It is what real game audio does. A sound event whose bank is not loaded plays NOTHING in the engines the industry ships with (Wwise
  and FMOD both: the bank is loaded with the level or the encounter, a missing bank is a silent event and a warning), and film never cuts
  a different take of the same sound into one scene. Nobody ships a second, older sound as a placeholder for the first.
- Measured, the silent case is rare once the recordings are asked for early: run 2's two fights met every bank already in; the voice
  bank is the one that was late (it waited for first play plus 4 s, and the people of the first town were already talking).
- Silence is the law's own instrument (9/20: 'silence used as an instrument'); a wrong sound is not.

WHAT THAT MEANS FOR EACH (as built, after the commit of this record; two of the first drafts were wrong and are said below):
- THE VOICE (FIX 3): until the bank is in, a line is silent (the words still show, from the mouth) and the bank is asked for; never the
  8/11 voice. The bank is asked the moment first play comes (it waited 4 s more). A man whose family is not decoded yet is said IN HIS
  OWN VOICE A MOMENT LATE: his family decodes (one piece of the sheet, a fraction of a second) and the line plays then, if within 0.9 s
  (NUM.LATE_MS); later, or from a frame he has left, it is let go. Never another family's voice.
  FIRST DRAFT, WRONG: a family not in made the line silent and the six families were decoded up front. The gates caught both: THE BUSY
  TOWN TALKS' keeper (his first line, the one that matters, came out silent) and THE VOICES BY FAMILY V3 (six families held 11.8 MB against
  its budget of 6 for a cheap laptop). 'A moment late' answers both.
- HIS SONG (FIX 5): from first play on, a song whose recording is on its way waits silent for it and comes in faded on its step (and on
  the beat: the old 'wait for the beat on his engine' steps are silent too); his engine plays live only a song with no recording asked
  for, or one whose recording failed. BEFORE FIRST PLAY nothing is fetched, on purpose (PLUMBER, rule 418(a), FIRST PLAY IS LIGHT P4:
  no song recording before the first screen): the title's tap and the door play his song from his engine, and its recording comes in
  with the town, the scene changing under it, never mid-phrase in the same scene.
- THE ROAD (FIX 6): once the recorded shoes are asked for (BEGIN), a journey waits silent for them; both surfaces are fetched with the
  script, long before the first road. TRAVELBED walks only if the script failed.
- THE FIGHT (FIX 7): the death, the blow and the gun whose bank is still decoding answer 'done' (handled, counted in .waited): the shell
  plays nothing for that moment instead of the old synth. A bank that FAILED to load (its error set; a gun file's own failure) answers as
  before and the old sound stands. His 'that was you' (hurt) plays on top as always, and a round's landing stays the bullets'. The fight's
  banks are asked for before the first fight (the guns and blows 25 s after the music, the deaths 30 s after first play) and decoded
  again when a fight's frame comes up.

## 3. HANDED (another lane's system, or a sound that is his choice)

- COMBAT / FIGHT SCREEN / SOUNDS (the fight's mix): the fight sits 15 dB over the map through a phone and the brickwall works up to 4.2 dB
  in a boss fight. The fight song's level and the guns' +12.2 dB were tuned at the output on purpose and are held by THE FIGHT'S MUSIC
  YOU CAN HEAR (leg 2: the music over the effects, his 10/25 'I only hear the sound effects'); lowering the fight without breaking that
  is a rebalance of the whole fight, music and effects together, not a sweep. Numbers in before_run2_scenes.json.
- SMALL TWO (619(n)): payday short's click sits 21 dB under the clunk; a click that cannot be heard under the song is a missing sound.
- SOUNDS (the unjudged four): 'clear', 'clear_still', 'gone_quiet', 'equip' are asked and have no take and no ruling. A sound for them
  is a sound choice: his, through a VOTE card (rule 580). 'swap', 'wipe', 'let_go', 'high_ground', 'fight_step', 'body_land',
  'cell_vest', 'ghost_whisper', 'road_stop', 'boss_found', 'arena_drag', 'arena_ran', 'phone_open/close/tap', 'payday_short' in the
  bank are his graveyard (the recordings play the ones a recording owns).
- RUN TWO (the busy town is theirs as a screen): FIX 2 changes only how often the walkers' job sounds play; their walk, their jobs and
  the mutters are untouched.
- Every running lane named on the prompt: their screens are theirs; this lane touched sound files and sound tables only.

## 4. THE FIXES (built after this record's commit; before and after in s.5)

FIX 1 THE SONGS AT ONE LEVEL: tools/bohemia_sound_sweep_one_song_levels.py sets each road song's play gain (its measured.json
play_gain_db, read by the songbook) so its level 1 lands at his nine's level (-27.0 LUFS, their median), within 1.5 dB left alone (so his
nine keep theirs); the three levels inside a song keep their gaps (his turn hits as hard as before). The fight song is not a road song
and keeps its level (s.3).
FIX 2 ONE JOB A SECOND: slices/bohemia_busy_heard.js: the whole town's job sounds through one hand, at most one every 1000 ms (two beats),
the loudest due one (the nearest man) wins; the watchman's boots keep their beat.
FIX 3 HIS OWN VOICE OR NONE: engine/bohemia_voice_recorded.js (never another family's voice; his own a moment late, NUM.LATE_MS) and its
glue in tools/bohemia_squiggle_patch.py (never the 8/11 voice; the bank at first play).
FIX 4 THE TOWN'S ANSWERS AT ONE LEVEL: tools/bohemia_sound_sweep_one_trims.py writes each building answer's trim (to -20 dB through the
phone's band; a lift stops 1 dB under the file's peak) into engine/bohemia_settlement_heard.js. His place's things keep their own
loudness (a cold room's hum is quieter than a forge in the world too) and the camera's distance.
FIX 5 NO LIVE SONG WHILE THE RECORDING COMES: tools/bohemia_sounds_the_songs_go_in_patch.py (playStep).
FIX 6 NO OLD STEPS: the shell's travel glue (__NO_OLD_STEPS__).
FIX 7 NO OLD FIGHT SOUNDS: engine/bohemia_death_sounds.js, engine/bohemia_bullet_lands.js, engine/bohemia_punch_heard.js (a bank decoding
answers 'done'; the shell's dispatch is untouched) and engine/bohemia_guns_heard.js (a gun file that failed is remembered).
FIX 8 NO SAND IN THE HURT: hurt_more.4 out of every pool (SAND in the shell's one dispatcher, alpha and tools/bohemia_sfx_wire_patch.py's
template both: that tool is out of step with the alpha, re-running it rewrites 8,800 lines, so it was NOT re-run; named for PLUMBER).

GATE: gates/sound_sweep_one_gate.js (in the suite as SOUND SWEEP ONE): every road song's level 1 inside a band of the target; the town's
answers inside a band; the town's job sounds at one a second or fewer over a minute of walkers; no live take a quarter or more noise in
the pools the game asks; no stand-in once its recording is in (the voice, the song, the steps, the fight: the code paths and the demo).

## 5. BEFORE AND AFTER (measured, the same instruments)

| # | What | Before | After | Held by |
|---|---|---|---|---|
| 1 | The road songs' level 1 as played (level + play gain), LUFS | -34.9 to -25.8 (9.1 dB apart; the files 11.0) | -28.0 to -25.8 (2.2 dB apart; his nine untouched) | SOUND SWEEP ONE S1 |
| 2 | The town's job sounds a second | 5.0 to 6.1 (run 1, every town scene) | 1.01 over two minutes of six walkers (dry, the page's own tick); 21 in the first town's first 20 s on the demo, never closer than 1000 ms | S3, S8 |
| 3 | 8/11 voice syllables after NEW GAME | 109 (run 1), 109 (run 2) | 0 (the demo, door to the first town's 20 s); a man whose family is decoding: his own voice within 0.9 s | S4, S8; THE VOICES BY FAMILY 12/0, THE BUSY TOWN TALKS' keeper green |
| 4 | The town's building answers, phone band, spread | 11.5 dB (-11.5 to -23.0) | 1.9 dB (-20.0 to -21.9) | S2; SETTLEMENT HEARD 22/0 |
| 5 | His engine's live steps after first play while a recording was on its way | 20 (2.5 s, then the swap mid-phrase) | 0 (the steps at first play = the steps 20 s into the town; 9 steps waited silent) | S8 |
| 6 | A first road on TRAVELBED while the shoes load | possible on every new game | never once they are asked (BEGIN); TRAVELBED only on a failed script | S6 |
| 7 | A fight's death, blow or shot on the old synth while its bank decodes | the old one, every time a bank was not in | silent and counted; the old one only on a failed load | S5 |
| 8 | Live takes a quarter or more noise in the pools | 1 (hurt_more.4, 89%) | 0 | S7 |

The fight's mix (row 5 of s.1) is unchanged by this round and handed (s.3). Not re-heard on his phone: numbers and the gate only; nobody's
ear is claimed.

## 6. THE BUILD (BUILD 12/13w - EVERY SOUND SWEPT; u was taken while it rebased) AND ITS GATES

Pre-push pass on the rebased tree (main e2917a497 plus this build): SOUND SWEEP ONE 15/0 (the demo leg included; --plant 8 red), DEMO
BUILD 25/0, PAGES PUBLISH 31/0 (846 MB of 900). The gates that read the files this build changed: THE SONGS GO IN 151/0, DEATH SOUNDS
THAT TERRIFY 20/0, EVERY BLOW CRIES OUT 8/0, THE VOICES BY FAMILY 12/0, HIS PLACE HEARD 16/0, ONE DECODER 4/0, SETTLEMENT HEARD 22/0
(its night-trim leg re-aimed: 0.5 times the file's own trim). Re-aimed to the newer rule: THE SQUIGGLE, CREEPIER's 'he hears it the next
time somebody talks' reads the voice's handle when it speaks (a man is said in his own family a moment late; the leg had snapshot it at
the call); green twice at 0.45 s over -45 dB, once 0.35 s against its 0.4 (said out loud: it sits near its bar).
RED, AND NOT THIS BUILD'S (measured): THE BUSY TOWN TALKS' 'each strike pitched apart' (1 repeat) and 'the watchman's boots' (1 or 2 at
the edge of a walk) are red on main's own file too; ONE SONG ONLY's O2b (the faction songs) and O10 (the settings sliders 33 px, UI
SEVENTEEN's 12/13l) are other systems; THE SQUIGGLE, CREEPIER's Praat leg, THE PC PLAYTEST, THE SOUND, SFX WIRED and SOUND REACHABLE
are on the quarantine list (their failing lines are not this sweep's). tools/bohemia_sounds_the_punch_patch.py no longer runs on main's
fight file (an anchor moved under it: 'SND.fall(true, { side: u.side }); say('The mechanic'): the punch engine was checked inlined
verbatim instead; named for SOUNDS. tools/bohemia_sfx_wire_patch.py is out of step with the alpha (s.4 FIX 8).
