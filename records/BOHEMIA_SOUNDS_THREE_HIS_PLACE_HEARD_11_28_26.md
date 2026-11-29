# HIS PLACE, HEARD THROUGH ITS ONE CAMERA (SOUNDS THREE, 11/28/26, shipped 11/29; VAMILY rule 496, ask row 720)

BUILD 11/29s - YOUR PLACE HEARD. VOTE card sounds3-his-place-heard-11-28 (TAB: VOTE; page slices/BOHEMIA_HIS_PLACE_HEARD_11_28_26.html).

## WHAT HE SAID AND WHAT WAS ASKED
- Paolo 11/28 (rule 496(a)): 'one camera angle from that angle from now on so we can focus more on the assets that we need to create
  from just one intimate security camera perspective'.
- Ask row 720 (HOME BASE 3, 11/22): his place's security footage plays the hum the 11/3 camera page he said yes to played
  (slices/crashbox/feed_b.mp3, THE NIGHT CAMERA: crickets, a lamp's ballast ticking twice a bar, a far siren, through 'a security
  camera's tiny mic', 350 Hz to 5 kHz). HOME BASE wires no sound; it was never wired.
- The routines 11/28 and 11/29: 'his place's own sound under the one camera'.

## MEASURED BEFORE (main 381062740)
- Under the one camera his place played the town's desert bed (vote/settlement_heard/bed_day, bed_night): the same bed as every
  settlement in the valley. Nothing standing on a plot made a sound; a tap on a thing at his place opened its sheet in silence
  (open('h<lot>') returned before the sound was told). feed_b.mp3 was named only by the dead 11/3 page.
- feed_b as asked is a 10 s loop with a siren in it: looped, a siren every 10 s, six a minute. So its RECIPE is kept (the ballast on
  keys 4 and 9, the tiny mic's band, the night) and made long, and the siren moved to the far pool (heard every 20 to 50 s, never on a loop).

## WHAT IS BUILT, WHERE THE CAUSE WAS (rule 495)
The cause: the settlement's sound module (engine/bohemia_settlement_heard.js) had no idea his place existed, and the screen, the one
place that knows what stands there, never told it. Fixed in the two owning places:
- THE SOUNDS: tools/bohemia_his_place_heard.py (imports the bank, licences and stages of tools/bohemia_from_a_recording.py; no copy)
  renders slices/vote/his_place_heard/ (22 files, 709 KB, 26 CC0 recordings):
  - THE CAMERA'S MIC, at the source: an electret capsule's band 300 Hz to 5 kHz (4th order), the camera's AGC (3:1, slow release:
    the pumping every cheap camera mic has), then the footage's tape (rule 354's PS1 tape: saturation, head bump, its own band). Mono.
  - THE CAMERA'S BED: cam_day (the desert wind, one far dog; the lamp is off) and cam_night (a thin wind, one far cricket at the town
    bed's own -18 dB, his 10/17 note; the ballast ticking on keys 4 and 9 of every 120 BPM bar, as feed b had it). 25 s each, stepped
    every 24 s (twelve bars), each at the town bed's rms for its hour (the same AMBIENCE bus and slider).
  - EVERY THING HE CAN STAND (the screen's HF_PIECE: 8 builds, 4 places, 3 boss prizes) and a plot still going up: garden (steps on
    gravel, a can poured), tank (a drip ringing in steel), solar (the frames ticking in the heat), roof (its door), wall (loose tin in
    the wind), shed (its door swinging), pump (three strokes and the water), stall (a can set down), yard (sneakers on gravel, a man
    breathing), forge (three hammer blows over a fire), lookout (timbers creaking high up), grinder (a motor at half speed, something
    wet), cook (a fire and a lid), open (the pipe bangs, water runs), purify (a pump's hum, clean water dropping), building (a saw and
    a hammer). One rms for all (-27 dBFS); the distance is the engine's.
  - THE FAR POOL through the same mic: the town's own far horn, helicopter, crow and siren, heard by this mic.
- THE PLAYER: engine/bohemia_settlement_heard.js home(F): while his place's footage is on, the camera's bed replaces the town's,
  started on the shell's bar (BOHEMIA_BEAT; the ballast lands on the beat); every thing standing answers now and then, ONE AT A TIME
  (never two at once, even when the frame hides and comes back mid-sound), never the same plot twice running, each on the shell's
  next beat, louder the nearer its plot is to the lens: the inverse-square law on the camera's real metres (CAM 1's mount and the
  lots' boxes in records/target/home_settlement/manifest.json; plot 2 at 20.6 m, plot 6 at 30.4 m: 3.36 dB). At night the people's
  work stops (no watering, pumping, drill, hammer, stall, building) and the place's own things go on, 3 dB down. A tap on a thing
  ('h<lot>') plays it up close through EFFECTS. Hidden is silent (the frame's own HUSH, the timer stopped).
- THE SCREEN, three lines (slices/BOHEMIA_SETTLEMENT_SCREEN.html): homeFeedSync tells the sound what stands (homeFeedHeard(), on and
  off), the slot export carries done (a plot going up), and open('h<lot>') tells the sound which thing was tapped. No patch block.

## THE GATE: HIS PLACE HEARD (gates/his_place_heard_gate.js, in the suite), 16/0
D1 every id the screen can stand has its file and the engine's list is the same; D2 the files measured, CC0 only; D3 the mic's band
(under 200 Hz and over 7 kHz at least 24 dB down; PLANTED: the town's bed reads red, -10.3 dB under 200 Hz); D4 the beds at the town
bed's level (within 0.5 dB); D5 the ballast on keys 4 and 9, the loop twelve bars. ON THE DEMO, by real taps on a fresh place:
H1 the camera's bed; H2 the wall (front plot 2), the tank (6) and the garden (7) heard going up, then as themselves the next morning
(rule 497 landed this round: only the wall, tank, shed and garden are open at the start, so those are what a new place can build);
H3 the front plot 3.36 dB over the middle, the camera's metres; H4 four things in 30 s, none over another, none twice running, every
one booked on the beat, every file loaded; H5 a tap on the tank plays the tank through EFFECTS; H6 at night the camera's night bed
and the garden never heard; H8 PLANTED: the beat out of reach, a thing simply starts; H7 hidden: no timer, no bed, the hush at 0.
Also run: ONE CAMERA, AND IT BUILDS 23/0, THE VOTE TAB 66/0, ALPHA LOADS 20/0, THE PATCH LAYERS ONLY GO DOWN 11/0, PAGES PUBLISH
30/0 (885 of 900 MB). Reds that are main's own (the same on untouched main): SETTLEMENT HEARD's 'every file the page asked for' (three
fight_ground *_art.json missing), THE SETTLEMENT SCREEN's two shop legs (a hatchet's name, the bar's price), the GATE REGISTRY's
orphans (50 on main, 49 with this gate registered).

## SAID OUT LOUD
- Nobody's ear is claimed. The levels are numbers (the town bed's rms, the camera's metres); he is the ear, on the card.
- The people walking at his place (496(d), ARMORY 3's next) have no steps of their own yet: when they walk on the footage, their steps
  through this mic are the next piece (the footsteps bank has gravel, asphalt and wood).
- The card plays at the game's bed level without the AMBIENCE slider (the slider is the player's, in the game).

[bb Battle Brothers' towns sound by what is in them (a smithy hammers, a harbour has gulls); his place now sounds by what he built.]
[analog horror: every sound at his place is what a cheap security camera's mic would catch, its AGC pumping, on the footage's tape.]
