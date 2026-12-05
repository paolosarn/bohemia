# A STRANGER MEETS THE RAFT (WORLD TWENTY-FIVE, 12/5/26, BUILD 12/5f, and 12/5g THE RAFT WEARS ITS NAME)

Ask row 874 (EYES FIVE, records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_LAPTOP_12_04_26.md s2, 12/4ze): A STRANGER'S
FIRST RAIN HAS NO RAFT NEAR HIM. At the first town (Anarchists, valley K7QM9X) nothing of the water was drawn on his glass in
32 s; the valley's raft network in that rain had two wash landings (Reds 33 blocks off, the Mob 40, both in the fog): 2 of 13
towns. Rule 501(b), his words 11/30: 'all settlements next to a wash and sewer system, which is most of them, maybe you'd be able
to fast travel'.

## THE CAUSE, MEASURED (rule 12: measure first)
- slices/bohemia_rain_raft.js buildNet takes the valley's open wash, its line under the crossings and the storm trunks under the
  city (om.under.storm: the strip trunk, the downtown trunk, the basins, the west collector, all L-pathed to the wash's head), keeps
  the biggest connected run, and gives a landing to every town whose ground is within reach_blocks (4) of it.
- reach 4 was measured 11/30 on the OLD fixed valley (the bench, CT_BASES_BAKED): 7 of 13 towns. Since A NEW VALLEY EVERY GAME
  (WORLD 6, 11/2, rule 318) a stranger's game seats the fourteen bases by its campaign code on real places, and most of them stand
  away from the five trunks.
- 40 new games' codes, the seeded bases on the real valley (BohemiaWorldSeed.place, the page's own): the network served
  **3.5 of 14 towns on the mean, 1 at the least, 6 at the most**. Nobody had measured it since the seed.
- K7QM9X reproduced EYES FIVE exactly: his start Anarchists [50, 8], landings w52_41 (Reds) and w52_48 (the Mob) only.
- Not WORLD 21's build: main's raft module before 12/4ze gave the same landings (EYES checked; the drains were never there).

## WHAT IS REAL
The Las Vegas valley's flood system is not five pipes. The Clark County Regional Flood Control District's system is hundreds of
miles of channels and storm drains (the canon's own figure in the valley code: 600+ real miles); every street is built to carry
the flood curb to curb into drop inlets, the inlets into the storm drain under the arterial, the drains into the channels, the
channels (Flamingo Wash, Tropicana Wash, Duck Creek, the Las Vegas Wash itself, 3 to 5 km apart) into the Las Vegas Wash, and the
wash into Lake Mead. Drainage is a tree: small drains feed bigger ones. People live in the big drains.

## THE FIX, WHERE THE CAUSE LIVES (rule 495(a))
1. **THE TOWN'S OWN DRAIN** (buildNet -> townDrains): a town past reach of the valley's water gets its own drain under the
   streets to the nearest water within `drain_blocks` (records/target/BOHEMIA_RAIN_RAFT.json, 12, with its measured why), the
   nearest town first, and each drain is water the next town's drain may join (drains feed drains). 90 degrees, vertical then
   across (the valley's own lPath order), ending on the street beside the town's ground. Closed (under the street): on a ride
   only the raft's bulb moves under the grates; the landing is WORLD 22's flooded street at the town's door. Why here and not in
   the valley generator: the trunks are built before anybody is seated (the bases are read off the built valley), so the town's
   drain is read where both are, in the module that owns the water.
2. **THE NET KNOWS WHO IS SEATED**: the net was cached by om.seed alone; a net built before the bases were worked out kept no
   landing for the whole game. It is rebuilt when ctBases() hands a different set.
3. **THE PHONE SAYS WHERE** (tellNearest): when the washes start, @thewash's post names the landing nearest him ('nearest one ties
   up by anarchists', words.feed_rain.txt_near, draft, the feed's own name for a place) and the dark opens over it the way a job's
   place opens once the phone named it (bohemia_job_kinds.js lightTheDark: the fog's own fogReveal, SHOW THE TOWNS' circle, kept
   with the game), on the landing and up the glass over the blocks the raft stands over (a raft is a man's size at every zoom;
   the real fog's cover over those blocks cut it at the waterline in the first picture). A landing nobody named stays dark
   (Paolo 11/22: the real fog).
4. **THE MAP'S FRAME, NOT GROWN WHERE IT CAN BE HELPED** (PLUMBER SIXTEEN holds the map's frames): the water's frame loop reads the
   open blocks once (N.open), never a walk through every drain under the streets; the landing's raft is cut on its own box
   (vesselGeo: the picture, its waterline, its bulb's glow), not a fixed 120 x 100.

5. **THE RAFT WEARS ITS NAME** (BUILD 12/5g, the same round, rule 482): at the map's own zoom the landing at his town's door stood
   behind his crew (nothing is drawn over the crew) and the town took the tap round it. The landing the phone named now wears one
   plate, RAFT (words.plate, draft), in the map's own pen (MAP_PLATES: it yields to other names like a town's, the map keeps it off
   his crew); over the raft, or, when his crew stands in front of it there, at the waterline on the raft's side away from them (the
   map had stepped it under their feet onto ground the fog still held, where the fog's cover hid it: measured). A tap on it is a tap
   on the raft (the card when he is there, the walk there when he is not). One plate while the washes run; the dry map has none.

## THE NUMBERS
| | before | after |
|---|---|---|
| towns with a landing, 40 new games (the bench valley), mean / least / most | 3.5 / 1 / 6 | 9.3 / 6 / 13 (drain 12) |
| the same, on the stranger's K7QM9X valley (the gate's V1) | 4.2 / 2 | 10.5 / 7, most of them in 37 games of 40 |
| K7QM9X, his first rain at Anarchists: landings / nearest | 2 / 33 blocks | 13 / 1 block |
| on his glass at the map's own zoom (TW 18) | rafts 0, landWater 0, flood 0 | rafts 1, landWater 1, flood 31 |
| drain blocks added under the streets, mean (max) | 0 | 62 (142); none drawn |
| building the net (desktop) | 1.2 ms | 1.2 ms |

The drain reach, measured (the data file's why): 0 blocks 3.5 (1); 8 blocks 6.8 (4); 10 blocks 8.0 (4); **12 blocks 9.3 of 14
(6)**; 16 blocks 12.0 (8, nearly all: past 'most'). 12 blocks is 4.6 km at the region law's 384 m, the real spacing of the big
washes.

THE FRAME, the phone's CPU slowed 4x, 40 frames, the raft module's whole draw (RR.ms.all), K7QM9X in the first rain:
| | main | this build |
|---|---|---|
| at Reds' landing (a landing on the glass in both), median | 7.3, 9.0 ms (two runs) | 6.7, 5.4 ms |
| the water loop, median | 0.1 to 0.4 ms | 0 to 0.1 ms |
| at Anarchists (his first town), median / p90 | 0.2 / 1.0 ms (nothing there) | 7.6 to 9.8 / 14 to 16.5 ms (the landing) |
THE CUT IS THE COST, NOT THE DRAWING: a mapDepthBlit costs about 0.7 microseconds a CSS pixel of its box on the slowed phone (an
empty draw over 200 x 100 took 5.2 ms; the flood's own 124 x 62 cut 5.2 to 5.7 ms with 0.06 to 0.34 ms of drawing inside; the
raft's fixed 120 x 100 cut 6.6 ms, its own 83 x 79 box 4.2 ms). So a landing on the glass costs about a quarter less than it did
on main, and a stranger now meets one more often: in the rain, at a town. FOR PLUMBER SIXTEEN, below.

## GATES
- A STRANGER MEETS THE RAFT 7/0 (new, gates/a_stranger_meets_the_raft_gate.js, in the suite): F1 the files; S1 his first rain at
  his first town (the post names Anarchists, 1 block, the raft, the water and the flood on his glass, and 12/5g: RAFT among the map's
  names); S2 a real tap on that raft
  opens the raftman's card there (CHURCH 3, CARAVANS 3, REDS 4, two marinas); S3 out on the map 7 blocks from Blues under the fog,
  the dark opens over it and the raft is drawn, a landing nobody named stays dark; P1 PLANTED (no drains, the way it was): 2
  landings, the nearest 33 blocks, 0 rafts on his glass (EYES FIVE's finding); V1 40 valleys; N1.
- THE RAIN RAFT 16/0 on the build as shipped (rebased on 12/5b): L3 now 6 landings serve 9 towns on the bench (was 4 serving 7).
  Before the rebase its alpha-on-its-side L2 (the boats in the dry at Boulder Beach) went red twice: a race, not this change (the
  same read with main's raft module failed the same way in a probe; something in the alpha moves him back to his saved spot,
  [48, 48], a few seconds after the gate stands him at the marina). FOR RUN / PLUMBER below.
- THE WASH TO THE LAKE 7/0; THE WATER FARE 7/0; THE WATER HEARD 27/0; THE TOWNS READ TRUE 11/0 (P3 now walks 10 landings of a
  stranger's game, every one floods); ONE BATTERY 10/0.

## [bb] and [analog horror]
[bb] Battle Brothers' harbor is a building inside the coastal town, open every hour, and the town's own screen shows it: a port
is never hidden from the man standing in it (bb_all/1763). Ours in the rain is the same promise: the landing at the town's door,
and the phone names the nearest one.
[analog horror] the dark opens over one bulb on a pole, tied at a flooded street nobody else is standing in.

## ROUTED
- FOR PLUMBER SIXTEEN (the map's frames): the depth cut is the cost of every landing, not the drawing (above). A cut computed once
  while the camera is still and the painting the same (mapDepthBlit's covered cells for a box and a ref) would make a landing
  nearly free; that is the map page's function, not this module's.
- FOR RUN TWO (WORLD 23's NEXT (2), still open): THE WASH door on a landing town's settlement screen while it rains,
  BohemiaRainRaft.offer(id) (the town's stop: BohemiaRainRaft.stops().filter(s => s.kind === 'raft' && s.towns.some(t => t.name ===
  town))). At the map's own zoom a landing at his town's door stands behind his crew (rule: nothing is drawn over the crew); the
  town screen is where a harbor reads in Battle Brothers.
- FOR RUN / PLUMBER: the alpha on its side moves him back to his saved spot seconds after a gate stands him somewhere (THE RAIN
  RAFT L2 above): find the late restore.
- FOR DIRECTION: the raft and the flood at the map's own zoom (TW 18) read small; the card shows them at 2.4.
- FOR ECONOMY: the price block is untouched; longer rides now exist (a drain's blocks count in the clock, the fare is the straight
  distance as before).

Picture (re-made 12/5g with the plate): records/target/WORLD_TWENTY_FIVE_A_STRANGER_MEETS_THE_RAFT.webp (tools/bohemia_world_twenty_five_a_stranger_meets_the_raft_picture.js).
VOTE world25-a-stranger-meets-the-raft-12-5.
