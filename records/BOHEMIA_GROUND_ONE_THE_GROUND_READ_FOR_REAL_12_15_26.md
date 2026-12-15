# THE GROUND, READ FOR REAL: NO MOUTH PRAISES BAD GROUND (GROUND ONE, 12/15/26)

VAMILY rule 658(a)(b), ask row 1206; with rules 343, 492, 555, 645, 652. TAB: RUN (the map, LOOK FOR GROUND / YOUR PLACE).

His screen (records/paolo_screens/PAOLO_THIS_IS_IT_ON_A_BAD_SPOT_12_15_26.png): TOBIAS PIKE says 'This is it. Plant it.' over WATER 1
of 3 (red), POWER 0, ROAD 3, SAFE 2, SCRAP 1, FOOD 1 (red), ANARCHISTS 7 BLOCKS, NO JOBS, HELD BY ANARCHISTS. His words: 'bro how are
you going to tell me this is it when its dogshit. sounds like this can be a main quest of how we settle into the best place possible
for these values. thse pretend asss numbers anyway'.

Built: (a) and (b). Cooked, not built: (c), the main quest, records/BOHEMIA_GROUND_ONE_THE_MAIN_QUEST_COOKED_12_15_26.md.

## 1. MEASURED BEFORE (his late save, day 52, the demo as it was; and a fresh start, same valley)

- **'This is it. Plant it.'** was the 'arrived' step's one line, said on ANY block he walked to that could be planted, and 'Good
  ground. Plant it here.' on any block he stood on that could be planted. 'Could be planted' was water 1 and road 1: 1,163 blocks
  of the valley. Where he stands in his late save (48,47) the old grade was WATER 1, POWER 0, ROAD 3, SAFE 0, SCRAP 0, FOOD 1, and the
  man said 'Good ground. Plant it here.'
- **WATER** was the distance to the nearest block of eight kinds, whatever it was: 152 blocks (74 the lake's water, 60 washes, 8 flood
  basins, 3 reservoirs, 3 of the dead waterpark, 2 treatment plants, 1 pump station, 1 intake). **Running: 0.** A dry wash next door
  was 3 pips; so was a flood basin, the dead waterpark's empty pools, and a pump and a treatment plant with no power (0 of the 3 on a
  live circuit). The springs counted as food only.
- **POWER** was the distance to the nearest solar farm, substation, power plant or battery plant: 305 blocks (301 solar farm).
  **Live: 0.** The map's own grid has 3,494 circuit blocks and 420 of them are live; the probe never asked it. SOLAR ONE's solar side
  (48 plants south of the valley, 2 stripped) was not read.
- **ROAD** was arterials only, by distance.
- **SAFE** was 3 minus the distance mark to the nearest TOWN (any of the 13 seats but his) or party. The party half never ran: it read
  p.x and p.y and a party keeps its place in p.at, so not one crew on the move ever counted. A town's walls counted as danger; whose
  turf the block was counted for nothing (his screen: HELD BY ANARCHISTS at SAFE 2). The wild's 46 camps and lairs (WORLD THIRTY-ONE)
  were not read. Raids, his dead, found bosses: not read.
- **FOOD** counted farm, granary, reclaim and springs blocks; no market, no game. **SCRAP** counted salvage kinds minus looted: real.
- **The marks' bars** were the spot's place among its neighbours: the best of a bad lot wore 3 bars.
- Nothing was rolled: the numbers were 'pretend' because they counted the wrong things, not dice. Probe cost 0.156 ms a block; the
  first look on a new block 103 ms.

## 2. NOW

engine/bohemia_home.js grade() takes what the map found (p.src) and weighs it by records/target/bb/home_base.json grade; the map's
slices/BOHEMIA_CITY_WORLD.html homeProbe hands it the real things, the nearest of each kind with how far and which way:

- **WATER**: the lake 3, a reservoir 3, the intake 3, the springs 3; a pump or the treatment plant 3 ONLY while its block is on a live
  circuit (POWER.at live), else 0 ('A pump, 2 blocks north. Dead, no power.'); the wash 1 at most ('Only the wash, 4 blocks north.
  Dig for it.'); a flood basin 0, the dead waterpark 0. Pips by distance as before (1, 3, 6 blocks), capped by what the thing is.
- **POWER**: any block on a live circuit 3 by distance ('A live line, 2 blocks south.'); a solar side plant still standing 3
  ('A solar plant still runs'), a stripped one 0; a dead solar farm 1 ('Dead panels. We'd wire them.'); a dead substation, power
  plant or battery plant 0.
- **ROAD**: a road (arterial) 3, a freeway ramp 3, the freeway with no ramp 2.
- **SAFE**: starts at 3; every real threat takes its cost once: another crew's turf 1 (2 when that crew is at blood with his outfit),
  a wild camp of men within 5 blocks 1, a lair within 4 1, a seat's crew where it stands now within 6 1, a raid on a base within 6
  in the last 14 days 1, one of his own buried within 3 1, a found boss within 3 2. A town is not a threat any more.
- **FOOD**: the fields as before, plus a town's market within 3 blocks (2) and a beast's lair within 6 (game, 1; and the lair costs
  SAFE: the tradeoff is real).
- **THE VERDICT** (home_base.json grade.verdict): GOOD is water 2+, safe 2+, road 2+, food 1+ and nobody else's turf (power and
  scrap are luxuries); WEAK is water 1 or less, or safe 1 or less; the rest FAIR. Another crew's turf is never good, and is not weak
  by itself (measured: every block of the valley is some crew's turf; held-is-weak read 1,148 of 1,163 weak, so it costs SAFE and
  'good' instead).
- **THE LINE** (engine step(), words flow.lines, flow.wrong): good ground alone hears 'This is it. Plant it.' / 'Good ground. Plant it
  here.'; fair ground says what is thin and 'It'll do (here).'; weak ground says what is wrong, worst first, two at most ('Water's
  far. Mob's turf.') and where better ground is ('Better north-east.' / 'Better, far south-east.') or 'Nothing better near.'. On weak
  ground with better ground found, WALK THERE is the gold button with PLANT and CLOSE beside it, planting still his; where the panel
  is narrow (upright beside the phone, 232 px) WALK THERE takes the first row and the two share the row under it (measured: in one row
  it was cut to 'WALK THER'); sideways and on the laptop one row, so the panel never climbs over the top bar (measured: two rows put its
  top over the batteries sideways).
- **WHERE BETTER IS**: when nothing within twelve blocks is better than the ground he stands on, the search goes on out to 36 blocks
  (on slices of 12 ms) for ground of a higher verdict, and the man says which way.
- **THE MARKS** on the map wear the ground's own verdict: good 3 bars, fair 2, weak 1; good ground sorts first.
- **A TAP ON A PIP**: the pip is a button; his man says why ('The lake, next door.', 'Anarchists' turf.', 'One block worth picking.',
  'Blues' market, 3 blocks east.'), from flow.whys by id; the same pip again and the step's line comes back.
- Words by id, all draft:true; none typed in the code (the gate checks). Probe cost 0.104 ms a block (the world's lists read once
  every two seconds, not once a block); the first look 88 ms.

## 3. MEASURED AFTER (his late save, the alpha, phone upright; the same on a fresh start)

- The 1,163 plantable blocks: **14 good, 139 fair, 1,010 weak**. What is wrong, counted: water 946, another crew's turf 1,124, safe
  258, food 443, road 33, power 448, scrap 706. WATER pips: 946 at 1, 164 at 2, 53 at 3. POWER: 448 at 0, 338 at 1, 250 at 2, 127 at 3.
  SAFE: 258 at 1, 878 at 2, 27 at 3. The good ground is by the water south-east of the Strip (63,60 and its neighbours).
- Where he stands in his late save: WATER 1, POWER 0, ROAD 3, SAFE 2, SCRAP 0, FOOD 2, WEAK: DESI says 'Water's far. Mob's turf.
  Better, far south-east.' WALK THERE walks the company 15 blocks to fair ground, where he says 'Colorful's turf. It'll do here.'
- Beside the good ground (63,60): 'Good ground. Plant it here.' (marks 2 2 3 3 0 1).
- His screen's ground, rebuilt in the gate from the same things: WEAK, 'Water's far. Anarchists' turf. Better north-east.'

## 4. THE GATE

gates/ground_one_no_mouth_praises_bad_ground_gate.js (in the suite as NO MOUTH PRAISES BAD GROUND): engine G1 his screen, G2 good, G3
fair, G4 6,144 grades of every mix of the real things never praise ground that is not good, G5 the pips follow the things, G6 every pip
of every grade has its why, G7 the words by id; P1 the old step, P2 the old by-distance grade, P3 an empty why each read red. On the
map, his late save AND a fresh start: M1 40 blocks across the valley re-read off the raw map by the gate itself (om.at, POWER.at,
the solar side, turfAt and BohemiaBetween, the wild's homes, the crews' p.at, the raids ledger, his map) equal the game's four new
pips (P: the old reading disagrees on 40 of 40); M2 a reservoir edited in beside a dry block makes its WATER 3 and a dead pump does
not, and the edit taken out puts it back; M3 by real taps the line is the engine's, never praise on ground that is not good, the six
marks are the grade's, the panel clear of the top bar, a tap on WATER says the water's why, again and the line is back (P: the old
line forced reads red); M4 good
ground stood beside; M5 WALK THERE walked and what he says where he stops. --profile phone_portrait, phone_landscape, widescreen.
gates/your_place_is_easy_gate.js re-aimed by this ruling, each in its own lines: A1 (the bars are the verdict's), A2 (ground that is
not good says its fault), Y4 (where he stops his man reads THAT ground; 'This is it' only on good ground; PLANT there, one gold), Y5
(presses PLANT, or the plain PLANT under WALK THERE on weak ground). And its Y2/P2 now measure the panel only while it is on the glass:
the game's own hint plate comes up on a fresh game's second day and the panel steps aside for it (one face at a time); with the ground
search now honest the gate's own setup ran a few seconds longer and its measurement landed on the hint twice (the panel read 0x0;
measured with a probe: hidden 'hint' every sample).

## 5. PICTURES

records/target/ground1/<glass>_late_1_his_ground, _late_2_why_water, _late_3_walked_there, _late_4_good_ground and _fresh_1_his_ground,
for phone_portrait (390x844), phone_landscape (844x390) and widescreen (1920x1080). Results on the demo: 30/0 at each glass.

## 6. WHAT IS NOT DONE (for the quest's lane)

The main quest (c) is cooked only. The springs are a block of one kind; when the valley's water is dealt per game (the world state),
the probe reads it the same way. The man still says the faults of fair ground two at most; the third is on the pips.

[bb] Battle Brothers reads a settlement by its attached locations and its situations; our six pips are that reading for open ground,
and its relations are why another crew's turf costs. [analog horror] the one pump on the live line humming in a dead street.
