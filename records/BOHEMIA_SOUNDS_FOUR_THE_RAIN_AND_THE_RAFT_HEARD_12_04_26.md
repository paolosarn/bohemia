# THE RAIN, THE RAFT AND THE LAKE BOAT, HEARD (SOUNDS FOUR, 12/4/26)

VAMILY rule 501 (Paolo 11/30: 'Vegas has a huge wash and sewer system... if it's raining in the city, maybe that allows people to
fast travel between the settlements, and it's this creepy sewage boat thing, hop on some makeshift ass economic apocalypse raft... A
little more rain in our Bohemia than regular... we could play with Lake Mead a little bit'). SOUNDS THREE's NEXT, done in order.
Rules read on the front page this round: 480 (improve what we have, never choppy), 482 (clean: leftovers go), 495 (no duct tape: one
thing, one place), 499(h) (Battle Brothers first, then ours), 510 (one act; Bohemia keeps going as it is), the analog horror law.

## MEASURED BEFORE

- WORLD 18's rain, the washes running for three hours after it, the raft (open wash and the storm trunks under the street) and the
  pontoon across Lake Mead (slices/bohemia_rain_raft.js) made no sound. In a storm the map played its dry desert wind
  (MAPDESERT, bed_day.mp3) and nothing else; a ride through a flash flood was silent from push-off to landing.
- The map's state (mapState(), RUN's, BOHEMIA_CITY_WORLD.html) carried no weather and no ride, so the shell had nothing to play to.
- The published site was 899 of 900 MB (the publish list, 943.17 million bytes).

## FIRST THE ROOM (rule 482(c), CLEAN)

29 files the game never plays were shipping: the A/B copies of the 10/17 and 10/18 cards (before_*.mp3, the raw window of each
recording, and the two kept 'rainforest' beds), 2.53 MB, because the settlement's folder ships whole (the engine builds names in it).
All three cards were voted long ago (sounds-the-settlement-heard-whole-10-17, sounds-a-desert-not-a-rainforest-10-18,
sounds-the-title-is-the-desert-10-18). Moved, not deleted, to reference/library/sound_bank/ab_archive/<folder>/ (in the repo, outside
the site); tools/bohemia_from_a_recording.py now writes them there (ab()), and gates/settlement_heard_gate.js reads the kept beds there
and has a new leg: no A/B copy ships with the live beds. The site after the whole round: 898 MB.

## WHAT WAS MADE (tools/bohemia_water_heard.py -> slices/vote/water_heard/, 12 files, 659 KB)

Every file from a real CC0 recording (ESC-50's per-clip licence list; Freesound authors in the manifest and in
reference/library/sound_bank/esc50_cc0/LICENCES.md, 14 new rows), through the game's tape (FR's stages, imported, never copied).

| file | what | bus | how loud |
|---|---|---|---|
| rain | rain on a plastic roof (the shanties), a steady rain, near drops | ambience | the desert bed + 2 dB |
| wash_far | a real rush slowed to half into a big concrete channel, heard across the city, nothing over 2.2 kHz | ambience | bed - 8 dB, times the flow |
| thunder_1..3 | three real thunders, nothing over 1.8 kHz (miles off), the tape blooming on the roll | ambience | bed + 4 dB |
| raft_open | two real rushes slowed into a flood channel, a shore's wash; a barrel's hollow knock (one blow of a big wood knock, slowed), a plank's end, the lashed timbers creaking every other bar | effects | bed + 4 dB or under |
| raft_under | the same in a concrete box culvert (FR's room model, new kind 'culvert': 3 m by 2.4 m, 40 m, rt60 2.4 s, convolved round the loop so the tail rings over the seam), drips off the roof, a car park's low air | effects | bed + 4 dB or under |
| boat | the lake's chop on the pontoon's drums, the wind in the sheet, two oars: the catch on beat three of every bar (thirty strokes a minute), the drive and the blade out a beat later | effects | bed + 3 dB or under |
| raft_off, raft_in, boat_off, boat_in | the push-off (a creak, a splash, a knock), the raft hitting its landing (one heavy blow, the water slapping), a pole off the dock and the first stroke, the drums bumping the pilings | effects | bed + 6 dB |

REALISM FIRST: WORLD's data says the lake boat is 'a pontoon under a bedsheet sail or two oars' (records/target/BOHEMIA_RAIN_RAFT.json,
lake.mins_why), so it is heard as oars and water, never an outboard motor (a motor was the first plan and is wrong: no fuel). The
valley's washes are real (the Las Vegas Wash, the Flamingo Wash, the flood district's channels and tunnels), run only in and after rain,
and kill people; the tunnels under the Strip are real and people lived in them.

ANALOG HORROR AT THE SOURCE: no filter on the game's output. The subjects are the horror: a flood under a dead city in the dark, the
raft's own knocks coming back off a tunnel nobody can see the end of, water dripping where people slept, thunder the tape cannot hold.

## ON THE BEAT (rule 7), AND HEARD

- Every loop is eight bars at 120 BPM plus the one-second overlap (17 s files, a 16 s step); every knock, tick, creak, drip and oar
  stroke is placed on a beat of that grid, never in the first second or past the sixteenth (the engine crossfades there).
- ON THE BEAT MEANS THE BLOW IS ON THE BEAT: the big knock clip opens on a bright click and its hollow blow lands 0.3 s later (measured);
  on_attack() trims every beat sound so its main blow, in its own band, sits 10 ms after its start.
- HEARD, NOT HIDDEN: every beat thing is placed to stand 7 to 10 dB over the water in its own band and the tool fails any that stands
  under 4 dB after the tape (measured: knocks 6.4 to 7.0 dB, ticks 5.3 to 6.1, creaks 4.3 to 5.8, drips 8.0, oar strokes 5.3, the
  release 5.0). Two things this caught: the knocks were first 0 to 2 dB out (the mix hit the tape's knee: now fed at -12 dBFS), and a
  limiter flattened the planks (6 dB to 2): a loop with blows is now never limited, it is set lower instead (at_rms_or_under).
- THE SEAM, as the engine plays it (two copies, linear one-second fades): the seam bar against the loop's middle bars, -2.1 to +0.9 dB.
- REPRODUCIBLE: FR's ray tracer draws fresh rays every run (raft_under's peak moved 0.6 dB between two runs of one recipe); the culvert's
  impulse is rendered once and frozen (reference/library/sound_bank/rooms/culvert.flac). Two runs now give the same md5.

## WHERE IT LIVES (rule 495: one thing, one place)

- slices/bohemia_rain_raft.js (WORLD's): RR.heard() says what the ear needs, read where it is known: raining, flow, and the ride
  {kind, under (its cell runs under the street, as __MAP_YOU_AWAY reads it), held, n (rides counted)}. Seven lines, no marker.
- slices/BOHEMIA_CITY_WORLD.html (RUN's mapState()): one field, water: BohemiaRainRaft.heard(). No marker, no hook line.
- engine/bohemia_water_heard.js (SOUNDS'): the one player. Loaded by ONE script tag in the alpha's head; the demo is the alpha's cut.
  It reads the 'bohemia-mapstate' event the shell already raises; plays only where the map's desert plays (MAPDESERT.want(), the one
  rule); starts every loop and moment on window.__beatNext; ambience on __ambBus, the rides on __sfxOut. Nothing loads before the
  weather or a ride asks (rule 418(a)).
- The patch census is unchanged by this round (blocks, hooks, copies: the same numbers with and without it).

## THE CHECK: gates/the_water_heard_gate.js, THE WATER HEARD, 27/0 (in the suite)

W1 the tool's own check, every named file on disk, 12 files under 800 KB and -1 dBFS. W2 one script tag in each page, no copy pasted,
mapState carries the water, the demo is the cut. W3 the raft module in a box: dry, raining, draining (0.37), open, under, the boat.
W4 the rules on the alpha (the gate the only poster). W5 THE REAL DEMO: the weather's own first rain (day 2) heard; a real raft ride of
71 blocks, 22 under the street, heard raft_open then raft_under, pushed off and landed; the town that opens takes over; a real boat ride
Boulder Beach to Echo Bay heard 23 of 25 looks, pushed off and bumped in. W6 every loop and moment started on the shell's grid with a
song playing (13 of 13). W7 the site publishes them; nothing threw.
Also run this round, green: MAP HEARD 17/0, TRAVEL STEPS 31/0, THE RAIN RAFT 16/0 (WORLD's, after the edit to its file), THE WATER FARE
7/0, DEMO BUILD 25/0, PAGES PUBLISH 30/0 (898 of 900 MB).
Red before this round and unchanged by it (not this lane's): SETTLEMENT HEARD's 'every file the page asked for' (three fight boards'
art json missing: justice, hangar, natmuseum); THE PATCH LAYERS ONLY GO DOWN R2 and R5 (COMBAT 8 b6d65f66f and CHARACTER 7 8664a0f35's
hooks and a pasted fill()).

## SAID OUT LOUD

- NEVER CHOPPY (rule 480(c)), measured honestly on this box (the demo, the CPU slowed 4x, GPU args, a storm starting and a raft ride,
  13 s of frames): 8.8 fps with the water heard, 9.6 with its files blocked; frames over 50 ms 37 and 36. This box is far slower than a
  phone (the map alone is under 10 fps here), so it says the sound adds no new hitch, not that the map is smooth. The frame walk
  (PLUMBER 8) walks no storm yet: NOTEd.
- Nobody's ear is claimed. The files were chosen and checked by numbers and by their pictures; he is the ear, on the card.
- ESC-50 clips are five seconds; before the game ships every original should be re-pulled by its Freesound id (the bank's standing note).

## NOTES ROUTED

- RUN: mapState() carries `water` now (one field, asked of the raft module). Nothing else of the map changed.
- WORLD: bohemia_rain_raft.js has RR.heard() (read-only). A ride's `held` (an event card up) is posted; the sound keeps running under
  the card, which is right for a flood. If a future event should hush the water, heard() is where it says so.
- PLUMBER 8: the frame walk has no storm and no ride; a step 'it rains, a raft ride' would hold this round's sound to rule 480.
- PLUMBER 9: the shell now has four two-copy loop players (MAPDESERT, TITLEWIND, the settlement's Loop, this module's Loop), written
  apart; one engine loop player the others call would retire three. Not moved this round (two are inline in the alpha).
- EYES AND EARS: hear it on his phone (rule 179): the card, then the map in the first rain and a raft ride.

[bb Battle Brothers' world map changes its ambience with the ground under the party; it has no weather, and its ports move you in one
jump, so there is no ride to hear. Ours keeps the ground's bed and adds the storm and the ride, our own way.]
[analog horror: a flood under a dead city in the dark; the raft's knocks come back off a tunnel nobody can see the end of.]
