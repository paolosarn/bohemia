# TUNING 3: THE ROUND OF THE TOWNS, THE ROAD BETWEEN THEM, AND WHERE THE CASTLES SIT (12/1/26)

VAMILY rule 504(b) and rule 506(c). RESEARCH ONLY: no game file was changed, nothing on the map moved, and nothing changes until he
picks (his words: 'Don't do anything in regards to that. Maybe just do some research').

> **PAOLO 12/1 (504):** *"the pacing of Battle Brothers map is like, it takes a couple of days to get from settlement to settlement,
> but in our game it takes like 6 hours... the pacing of even the resources doesn't feel the same... I don't know if we have to make the
> map larger and add more wasteland and desert... if you do it right you're just hitting a big circle, hitting all the cities... And we
> could even do better than that."*
> **PAOLO 12/1 (506):** *"the biggest, most important cities, the castle cities... I don't quite know the map on that or the rhyme or
> reason, maybe you can do research on that."*

Two VOTE cards, kind verdict, the options drawn (not only words): `tuning3-the-road-between-towns-12-1` (records/target/
tuning_round_of_the_towns_12_1/road.webp) and `tuning3-the-big-houses-castles-12-1` (castles.webp). Tools:
`tools/bohemia_tuning_the_round_of_the_towns_12_1_26.js` (the probe, the live demo) and
`tools/bohemia_tuning_the_round_of_the_towns_card_12_1_26.js` (the math, numbers.json and the two pictures). Draft bank:
`banks/BOHEMIA_TUNING_THE_ROUND_OF_THE_TOWNS_12_1_26.json` (draft, never read by the game).

## s1. OURS, MEASURED ON THE LIVE DEMO

The probe opens the committed demo on his phone's profile (390 x 844), leaves the first town the way a player does, waits for the
region's real land, and costs every route on the map's own path finder (`cityRoute`) at the map's own clock (`cityStepMins`, the cost a
block pays when he walks it: 5.376 game minutes on a road, 10.752 on open ground or streets, 19.35 in the hills or a wash, 32.26 on a
mountain; engine/BOHEMIA_REGION_LAND.json speeds). 78 valley routes, 273 valley-to-desert, 210 desert-to-desert, none failed, 5.6 s.

| | number | how |
|---|---|---|
| towns in the valley (the faction seats) | 13 (his own place is the 14th) | ctBases() on the demo's world |
| to the NEXT town | **1.2 game hours** median (1.0 to 4.1) | each town's nearest by route |
| a usual trip (any two valley towns) | **3.9 hours** median, the farthest 9.7 | all 78 pairs. His 'like 6 hours' is this trip, felt |
| a loop of 5 nearby towns (start + its 4 nearest) | **10 hours (0.42 days)**, 6.8 to 15.8 by start | exact shortest loop from each of the 13 |
| all 13 valley towns in one round | **28.8 hours (1.2 days)**, 319 blocks | exact (Held-Karp) |
| real time, that loop of 5 / all 13, at his 2x | **28 s / 80 s** (14 s / 40 s at 4x) | 4 blocks a second at 2x (engine/bohemia_travel_speeds.json pick 2; 2 a second at 1x, the 120 BPM beat) |
| a game day of marching in real seconds at 2x | 67 on a road, 33 on open ground (134 / 67 at 1x) | 1,440 / minutes a block / 4 |
| the clock when he stands still on the map | **0 game minutes in 6 real seconds** | DAY.min read before and after, no journey. The map's own comment: 'NO BACKGROUND TICKING (his pacing ruling) and I-MOVE-YOU-MOVE' |
| food | 2 a man a night (records/target/bb/nightly_bill.json) | Battle Brothers' 2, flat |
| towns already out in the desert on the map | 21 bases (and 17 fight places), 0.2 to 1.3 days from the city | BOH_REGION.places (WORLD's real land, 496 x 496 blocks, 190 km) |
| the desert towns' next town | 4.1 hours median | their nearest by route, the valley counted |
| a ring of 6 far desert towns + the valley | **5.4 days**, legs 8 to 27 hours (median 19.7), 1,210 blocks, **5 min at 2x** | Mob > Moapa > Indian Springs > Pahrump > Primm > Searchlight > Boulder City |
| a loop of 5 among those | **3.55 days**, legs 13 to 21 hours, 837 blocks, **3.5 min at 2x** | the same yardstick as the valley's |

The desert places open a settlement screen on arrival (slices/bohemia_region.js 'arrival'), but WORLD 19's town mix rolled only the
valley's fourteen (records/BOHEMIA_WORLD_19_NOT_EVERY_TOWN_HAS_THE_SAME_STUFF_12_1_26.md s1 to s3): they are thin today.

## s2. BATTLE BROTHERS (every number labelled; records/target/tuning_round_of_the_towns_12_1/bb_inputs.json carries each source)

The decompiled scripts (ninkjin/battle-brothers-scripts) were not on this box, and attaching them asks for a tap nobody gives (rule
461(c)): the 2- and 3-day refill clocks are the coordinator's read of scripts/entity/world/settlement.nut (rule 504(a)); the rest is our
wiki copy (reference/library/grok/wiki/PAGES_ALL.tar.gz) and the web through search excerpts (fandom, battlebrothersgame.com and Reddit
are egress-blocked from this container; nothing was fetched from GitHub).

- **A day is 105 real seconds at 1x** (SOURCED, Game Mechanics: 'about 1 minute 45 seconds'); 2x exists, and 'Very Fast' since 1.5.2.2
  (3x on a mod page only). **The clock runs whenever the map is not paused**; it stops in a town, an event or a fight (SOURCED).
- **Terrain multiplies the march** (SOURCED, the Global Map table): plains, farmland and steppe 1; tundra, oasis and badlands 0.9; snow and
  desert 0.75; forest and hills 0.65; shore and swamp 0.5; mountains 0.25. Roads are 'the fastest way to travel over land' (no number
  published). Night is slower (no number). The Scout follower +15%.
- **The map**: about 140 x 140 hexes (modders, RECALL), 25% larger since Beasts and Exploration (SOURCED); 19 northern settlements plus 3
  southern city states today (forum), a 'typical 17' on the old wiki (SOURCED); 3 to 5 days end to end (players, RECALL), 2 to 4 in
  EYES' 10/17 read.
- **The next town is about a day** (DERIVED: about 22 places on about 24,500 tiles is 1,100 tiles a place, 36 tiles to a neighbour on a
  hex lattice, at 28 to 40 tiles a day 0.9 to 1.3 days). Players: 'most of the other contracts can be finished within half a day',
  early escorts 'a day or less', escorts of 3 days avoided. His own feel: 'a couple of days'.
- **A loop of 5 nearby towns is about 5 days** (DERIVED, 4.5 to 6.5), 4.4 real minutes at 2x. Players run small loops, 'a 3-city trade
  loop... going in a circle picking up quests along the way', one circle '~1.5k - 2k profit' (forum, RECALL). The whole map is never
  one round; no published loop length (NOT FOUND).
- **The refill clocks**: recruits every 2 days (6 to 12 to hire), shops every 3 (SOURCED). A loop of 5 meets new men 2.5 times and new
  stock 1.7 times.
- **Food** 2 a man a day, times the ground: steppe, snow, hills, swamp 1.1, badlands 1.25, desert 1.5, mountains 2 (SOURCED). A loop of 5:
  10 a man. **Pay** 3 to 35 crowns a man a day by background, once a day at noon (SOURCED).

## s3. THE FINDING THAT PROVES US WRONG

**It is not our clock. It is the distance.** Our game day already runs at Battle Brothers' real-time pace (67 real seconds a day on a
road at 2x against their 52.5 at 2x). What differs is how far apart the towns are: the next town is about 20 times closer in game hours
(1.2 against about 24), and a loop of 5 is 12 times shorter in game days (0.42 against 5) **and 9 times shorter in real time** (28 seconds
against 4.4 minutes). So 'a slower clock' on its own fixes the day count and nothing he feels on the glass: the towns still pass in 28
seconds, and a day would flash by in 7.

Two more, said plainly:
- **Rule 504(a) on today's map**: Battle Brothers' 2-day recruits and 3-day stock, built as they are, mean a loop of 5 towns meets new
  men 0.2 times and new stock 0.1 times: he comes back to the same faces about four loops in a row. The 'this town has new men' line
  the coordinator asked for will mostly say not yet. That is the same complaint from the other side ('it takes a certain amount of time
  for quests to recharge'), and it is why the three options below are not separable from 504(a).
- **Our clock stands still when he does; theirs runs.** In Battle Brothers waiting costs food and pay; ours costs nothing until he moves
  (or fights: rule 505 adds an hour a fight). Any option that wants the bill to bite has to count this.
- **The pace math of 10/26 was a patch for the same distance** (records/BOHEMIA_COORDINATOR_THE_PACE_MATH_OUR_DAY_AGAINST_BATTLE_BROTHERS_10_26_26.md,
  rule 264): our day holds 4 to 6 of theirs in fights, so healing runs x5 (condition.json), the tape shelf refills daily (stall_prices
  tape_shelf restock_days 1, bb 3), trade weekly. Options A and B undo the reason for those; each would need its numbers measured again.

## s4. THE REAL WORLD (realism first)

- Walking pace about 5 km/h; a day's march on foot over many days is about 25 to 35 km (a Roman legion's standard 20 Roman miles, about
  30 km; general knowledge). Our clock marches 4.3 km/h on a road for all 24 hours: 103 km a day, three to four real days' marching.
- The real places around Las Vegas (the region file's own straight-line km from the city's middle): Boulder City 35, Primm 62,
  Indian Springs 66, Pahrump 73, Searchlight 77, Moapa 79. On foot at 30 km a day: one to three days each, about Battle Brothers' feel.
  The valley itself is 37 km across: a real walker needs over a day to cross it; ours takes about 8 hours.
- So the realistic answer is the bigger map: real Vegas is a city in a desert with its towns a day or more out, which is what Battle
  Brothers' spacing feels like. A realistic B exists too (the march has a real day, about ten hours of walking and the rest camp: about
  x2.4), but it fixes the days and not the glass.

## s5. THE OPTIONS FOR HIS DECISION (the road card), AND WHAT EACH DOES TO A ROUND OF THE TOWNS

Each on the same yardstick, a loop of 5 nearby towns (the card's bars, numbers.json options):

| | to the next town | loop of 5, game days | loop of 5, real at 2x | new men on the loop | new stock | food a man a loop | what it costs |
|---|---|---|---|---|---|---|---|
| Battle Brothers | about 1 day | 5 | 4.4 min | 2.5 | 1.7 | 10 | |
| ours now | 1.2 h | 0.42 | 28 s | 0.2 | 0.1 | 0.8 | |
| **A. a bigger map, more desert** | 20 h | 3.55 | 3.5 min | 1.8 | 1.2 | 7.1 | the most work: the round goes out to the desert towns already on the map (Boulder City, Searchlight, Primm, Pahrump, Indian Springs, Moapa); they need the town mix, men, jobs and shops; the valley becomes the big city in the middle; healing x5, the tape shelf and trade go back toward Battle Brothers' |
| **B. a slower clock, same map (x10 a block)** | 12 h | 4.2 | 28 s | 2.1 | 1.4 | 8.4 | one number (minutes a block); but a day flies by in 7 real seconds of walking (now 67), the night strobes, and every pace-math scaling has to be undone |
| **C. same map, towns refill faster** | 1.2 h | 0.42 | 28 s | 2.5 (new men every 4 h) | 1.7 (every 6 h) | 0.8 (the bill would need x12 to bite like theirs) | data numbers only (504(a)'s clocks in hours); the towns still feel close, his complaint stays half-answered |

The realism-first default leads: **A**. It is also the only option where the loop matches Battle Brothers in game days AND in real
minutes, and the land for it is already drawn (WORLD's region, rule 109 'as big as Battle Brothers'). The cost is the biggest build
on the list. A and C mix well (the desert loop, and the valley's own towns on faster clocks as the city); B mixes poorly with anything
the player sees.

## s6. THE CASTLES (rule 506(c)): HOW BATTLE BROTHERS PLACES THEM, AND OURS

**Battle Brothers** (bb_inputs.json castles; labels there):
- 3 noble houses, made fresh each campaign; since 1.1 every northern settlement belongs to one; the split runs from 6/6/5 to 10/5/2.
- Forts: 2 of each size (fortified manor, castle, stronghold) on a map of 17 to 19; 'at least 1 military settlement per faction' (a
  map-generation mod's notes on vanilla); a house keeps its capital through the noble war; a fort offers only its own house's jobs, and the
  big war jobs wait on renown (rule 506(a): 1,500 to 1,600, the coordinator's read of the scripts).
- Land: the design's words, 'noble houses each start with a small region consisting of several settlements under their control'; the
  exact rule (nearest castle or not) NOT FOUND. Tight village spacing can leave 'no room for the noble houses' fortresses' (modders):
  the forts are placed with room around them.
- Roads 'connect these beacons of civilization, often snaking around the dark forests' (dev blog 7).
- South: 3 city states, each its own power under a vizier, as big as the north's largest cities, 'where water is to be found' in the
  desert; most maps have no road between them.

**Ours** (the probe's routes, slices/settlement_ground_towns tiers, engine/BOHEMIA_faction_graph.json power):
- 13 gangs, one place each: 5 fortresses (Caravans, Cartel, Mob, Network, Remnants), 4 towns, 4 camps (and his own).
- The three strongest in act one are fortresses: the Remnants (14), the Mob (13), the Cartel (12). That is Battle Brothers' three
  houses already, by power.
- But they sit in the middle, and close: the Cartel and the Remnants, at permanent war in the canon, are **1.2 hours apart**; the Mob
  and the Network 1.3; fortress to fortress 3.7 hours median.
- Every other place given to the nearest of the three: the Mob 6 (Church, Homeless, Network, Reds, Trades, Volunteers), the Cartel 3
  (Anarchists, Blues, Caravans), the Remnants 1 (Colorful): lopsided like Battle Brothers' 10/5/2.
- In the desert: Boulder City and Pahrump are fortress-tier bases; Hoover Dam, the Intake, Eldorado Solar, Lenzie Station, Creech,
  Mercury, Ivanpah Solar and the Tule Springs lab are fortress-tier fight places.

**The castles card's options:** A, three big houses with land, Battle Brothers' way (the three strongest hold a castle-city each, the
nearest small places fly their colours and get their patrols, their big jobs wait on his name: 506(b)); B, the castles go out into the
desert (the big houses' seats are the strongholds past the valley, a day or more out, the valley's towns between: goes with the road
card's A); C, keep one gang, one place (only the clout gate marks the big places). What each does to a round: A puts three colours on
the valley's loop and a house's patrols on its roads; B makes the castles the far points of the desert loop (a ring through three seats
is days, the big jobs at the end of the road); C changes nothing on the road.

## s7. ROUTED (nobody builds until he picks)
- **WORLD 19 / JOBS 3, building 504(a)**: on today's map Battle Brothers' 2-day and 3-day clocks meet a loop of five 0.2 and 0.1 times
  (s3). Keep the clocks as data numbers (days, or hours) so A, B or C is one edit, and the 'new men' line reads its own clock.
- **WORLD** (if A): the desert places need WORLD 19's mix, recruits, jobs and shops; the loop's roads are already drawn (__THE_ROADS_OUT_JOIN__).
- **FACTIONS** (castles A or B): the three houses' lands and patrols; the seats in the desert for B.
- **ECONOMY** (C): the bill per day against a 10-hour loop (x12 to bite like theirs).
- **TUNING** (this lane, after his pick): re-measure the pace math (healing x5, the tape shelf, trade, injury days) on the picked map.
- **The coordinator**: the two VOTE cards; his pick is one letter each.

[bb the round: Battle Brothers puts the next town about a day out and a loop of five about five days long, so every town has new men
when you come back; ours puts the next town an hour out, so a loop finds the same faces]
[analog horror: the road between two towns is long enough to be afraid on; an hour of road is not]
