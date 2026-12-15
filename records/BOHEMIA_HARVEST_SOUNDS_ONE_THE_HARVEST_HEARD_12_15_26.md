# HARVEST SOUNDS ONE: THE HARVEST IS HEARD (12/15/26)

VAMILY rule 648(f), ask row 1207. Lane HARVEST SOUNDS ONE (session_01GKDyusHHq8GCEqZVp8M4Wc). BUILD 12/15v - THE HARVEST IS HEARD.
TAB: RUN (any fight's end screen where something living died: HARVEST, START) and VOTE (two cards, each plays the tape).
Research and design, committed before the build (rule 556): records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_RESEARCH_12_15_26.md.

## His words

Paolo 12/15: 'during the harvesting shit i need 2 hear like 2 of the uglist most uncomfortable meat harvesting sounds possible please'.

## Measured before

- The harvest's tape (slices/bohemia_harvest_scene.js, HARVEST ONE 12/15d) plays BLEED, OPEN, SKIN, QUARTER, COOL, two beats each at
  120 BPM. The end screen asked for one sound during it, the shell's 'equip' on QUARTER and COOL, and 'equip' has no take (SOUND SWEEP
  ONE's row 10: never judged, never made): the harvest was SILENT.
- This container cannot reach a foley library (freesound.org, archive.org: refused by the network), and the CC0 bank on disk
  (tools/bohemia_from_a_recording_sources.json, 116 ESC-50 clips) holds no meat, no celery, no fruit.

## What is built

1. TWO SOUNDS FROM THE PHYSICS OF THE REAL MATERIAL (tools/bohemia_harvest_sounds_one.py; slices/harvest_heard/open.mp3, joint.mp3,
   30 KB each, mono 44.1 kHz 96 kbps). No noise generator in the file: the seeded numbers only place and size EVENTS; every sample is
   those events ringing through the material:
   - WET is bubbles (van den Doel 2005): a damped sine at the Minnaert frequency (6.52 kHz mm / d), damping 0.043 f + 0.0014 f^1.5
     raised 1.3 to 3.2 times for blood and fat, the pitch rising as it nears the surface; 3 to 14 mm for the release and the cavity,
     under 2.5 mm for a celery's cells bursting.
   - TEARING is a fibre bundle (Weibull strengths, the load shared, breaks in avalanches), each break an impulse into the material's
     modes: MEAT (92 to 1,150 Hz, rings 22 to 90 ms), HIDE (140 to 2,300 Hz), GREEN fibre (310 to 4,900 Hz), the STALK (1.3 to 6.5 kHz:
     the celery snap, 150 fibres in 7 ms), BONE (1.8 to 6.9 kHz; held short in the meat for the scrape), the STEEL of the blade (2.9,
     5.3, 8.1 kHz, damped by the meat).
   - THE BLADE AND THE LIGAMENT are stick-slip friction: the stick time is the force drop over the hand's spring and speed, so as the
     load climbs the creak SLOWS and each slip hits harder (the opening's pause: 46 slips; the joint's creak: 44).
   - THE BELLY WALL OPENING and THE BALL LEAVING ITS SOCKET are a Helmholtz cavity whose pitch moves with its opening (390 falling to
     105 Hz; 170 rising to 550 Hz), rung by the pressure let go and the wet film across it rupturing. THE JOINT'S POP is one cavity
     forming in its fluid (430 Hz, 28 ms) with the bone's ring under it.
   - THE CAMCORDER, at the source (the scene is a camcorder by a lantern): its mic an inch away (75 Hz to 8.8 kHz, the proximity's
     +5 dB under 190 Hz, a +2.5 dB presence at 3.8 kHz), its automatic gain riding the level (it leans in up to +9 dB in the quiet,
     so its own 60 Hz mains swells under the creak; the give slams it to -1 dB), the tape's wow (0.55 Hz) and flutter (8.3 Hz), the
     tape's soft saturation. No reverb, no hiss.
2. THE KNIFE'S FIRST OPENING (harvest_open, 2.45 s), from OPEN's first beat: the point on the wet hide; THE PAUSE, one beat, the hide
   resisting the steel in a creak that tightens; THE GIVE on the next beat (the hide's tension let go in one low wet knock, the
   fibres in one avalanche, 46 thick bubbles of the release); the knife running fibre by fibre in 27 sticking slips, wet all the way;
   two fingers going in under the belly skin (a slow squeeze); the belly wall falling open on the beat after (the cavity's falling
   schlup and the wall's weight); four slow drips, the last one late.
3. A JOINT PARTING (harvest_joint, 2.3 s), from QUARTER's first beat: the blade's scrape into the hip on the cartilage; THE PAUSE, the
   ligament creaking slower and harder under the lever; THE GIVE on the next beat (the snap, 150 stiff fibres in 7 ms and 60 more
   tearing on, 70 cells bursting, the cavitation pop, the leg's weight dropping); the ball sucked out of its socket (the seal's pitch
   rising, 22 slips, cut off with a wet release); three tendon fibres ticking apart, a drip.
4. ON THE BEAT (engine/bohemia_harvest_heard.js, slices/bohemia_harvest_heard.js, the alpha and the demo): the end screen posts
   harvest_open as OPEN starts and harvest_joint as QUARTER starts, with how late the tape saw the beat (it draws at 24 frames a second)
   and when it sent it (performance.timeOrigin + now, the clock every frame of the page shares); the shell's one BOHEMIA_SFX door asks
   the harvest's player first; it starts the sound as far into itself as the two delays add up to, so the give, one beat after the
   sound's 0, lands ON the next beat. MEASURED from his late save: the message alone took 11 to 49 ms (66 ms on the sideways phone
   before the trip was counted); now the give is 4 ms from the tape's beat on all three glasses. SKIP stops both with the picture
   (harvest_stop, a 30 ms fade). Its two files are fetched and decoded when a fight comes up (60 KB), so they are in before any end
   screen (measured: ready on all three glasses); if not, the moment is silent and counted, never another sound. The dead men's tarp
   stays silent: the tape looks away there, and so does the sound.
5. MIXED WITH THE MUSIC (tools/bohemia_harvest_sounds_one_level.js, the bullets' chain in a real Chromium): each give's loudest 100 ms
   lands where a fight's blow sits, -16 (the opening, gain -11.2 dB) and -15 (the joint, -9.8 dB), the chain's peak -4.5 and -3.5;
   nothing ducks the music; the pause sits 10.7 dB under each give and the drips 25 to 30 dB under, so the body of each sound is under
   the music and the give comes through it. The give is where it says in the decoded file: 0.5396 and 0.5421 s against 0.540.
6. THE VOTE TAB (rule 580: a sound is his choice): two open cards, harvest-sounds-one-the-knife-goes-in-12-15 and
   harvest-sounds-one-a-joint-gives-12-15, each snapshotting its own file (tools/bohemia_vote_sort.py --ask, --snap), each a page
   (slices/BOHEMIA_THE_HARVEST_HEARD_OPEN_12_15_26.html, ..._JOINT_...) where the harvest's own tape plays with the game's own player
   through the game's chain: PLAY THE HARVEST (both, as in the game), THIS SOUND ALONE (the card's step). A, keep it; B, uglier; C,
   kill it. Seen on a phone upright (the tape 358 px) and a 1920 x 1080 laptop (the tape 1,236 px beside the words).

SAID OUT LOUD, THE PATCH LAYERS: the shell's one BOHEMIA_SFX door gains one marked line (__THE_HARVEST_HEARD__, asking the harvest's
player first, like the deaths' and the punch's lines beside it): +1 hook line in the alpha and the demo (394 and 389) on THE PATCH LAYERS
ONLY GO DOWN's R2, which was already over its ratchet on main (393 > 356, other lanes' 12/15 hooks). No new block, no override, no
pasted copy: the player and its glue load by script tag (engine/bohemia_harvest_heard.js, slices/bohemia_harvest_heard.js), never
inlined, so R4 and R5 do not move.

## Not sand, measured

The median spectral flatness (400 Hz to 8 kHz, every frame within 20 dB of the loudest) of the two sounds: 0.0006 and 0.0001. The dead
recipe (white noise through a band under the very same envelope, the tool's --plant-sand) measures 0.457 and 0.454.

## The gate

gates/the_harvest_is_heard_gate.js, registered as THE HARVEST IS HEARD in gates/bohemia_gates.py. 9/0 with --glass=all (S1 to S6, S5 on
the phone upright, sideways and the laptop, and R). Planted, each red on its own leg: sand (S2), silent (the end screen posts nothing:
S4, S5), offbeat (the shell 250 ms late and blind to it: S5), vote (the cards gone: S6).
THE PRE-PUSH PASS (the gates that read the files in this diff), green: THE HARVEST 9/0 (the end screen this lane posts from), ALPHA LOADS
20/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0, HANDOFF 10/0, ATTEMPT 15/0. RED, NOT THIS LANE'S (none of their failing lines is a file or card
of this diff): THE VOTE TAB 63/3 (other lanes' cards: three 12/6 kinds, four long whys, three art cards with no stage), THE VOTE TAB SHOWS
ONLY HIS LOOKS 14/2 (13 unsorted 12/12 and 12/13 cards, two 'ui' cards), LANGUAGE (the settlement dial and the feed's twins, red on main
since 12/15d), THE KIT AND THE HOURS 9/1 (K8: a fresh start's first stall shows the roll at 18 and the buy takes nothing; this diff
touches no stall or town file; routed to HARVEST THREE and the coordinator), THE PATCH LAYERS ONLY GO DOWN (R1 to R3 and R5 over their
ratchets on main; this diff's +1 hook line is said above). Full suite unmeasured since the last SUITE LINE.

## Listen-check, measured (what an ear checks, by numbers)

| | length | the give | pause under the give | loudest 100 ms in the game | chain peak | flatness |
|---|---|---|---|---|---|---|
| the knife's first opening | 2.45 s | +500 ms (decoded 0.5396) | 10.7 dB | -16.0 | -4.5 | 0.0006 |
| a joint parting | 2.30 s | +500 ms (decoded 0.5421) | 10.6 dB | -15.0 | -3.5 | 0.0001 |

SAID OUT LOUD: no ear in this container heard them. What was checked is what can be measured: the length, the give on the beat, the
pause under the give, the level against the fight's blows, the spectrogram (the creak's slips tightening through the pause, the give a
full-band crack on the beat, the cavity's pitch falling, the drips' rising bubbles, short and thick after a first cut read as cartoon
'bloops' on the spectrogram and was made viscous: xi 0.55 to 0.25, damping 1.9 to 3.2 times). Whether they are ugly enough is his:
that is what the two VOTE cards are for.

[bb Battle Brothers has no harvest and no harvest sound; its gore is heard only in the blows. Ours puts the meat sound where the work
is, on the tape, on the beat.]

[analog horror: a camcorder mic an inch from the work, its automatic gain leaning in while nothing happens and slammed when the hide
gives; the tape bends the pitch; nothing is added after.]

## What is next (this lane)

1. His VOTE: keep, uglier or kill, each. 'Uglier' has room: slower (the pause two beats), closer (more proximity), wetter (the release
   longer), a second voice of the same event a hair later (the tape's double).
2. The skin step's own sound (the hide pulled off: a long peel of fibres and suction) and the cool step's (the bag set down), if he
   wants more than two.
3. 'equip' still has no take (SOUND SWEEP ONE row 10): not this lane's.
