# WORLD 19 -- THE TIME OF NIGHT (11/30/26)

BUILD 11/30f - THE TIME OF NIGHT. Lane WORLD 19 (successor of WORLD 17, the districts). VOTE card
`world19-the-time-of-night-11-30` (tile, STAND-IN). Gate: `gates/the_time_of_night_gate.js` (THE TIME OF NIGHT, in the suite).
Picture: `node tools/bohemia_world19_the_time_of_night_card_11_30_26.js` -> `records/target/WORLD19_THE_TIME_OF_NIGHT_11_30.webp`.

## s1. The ask

WORLD 17's NEXT (handoffs/WORLD_FOURTEEN.md, round three, 11/29): "THE TIME OF NIGHT. Lit at dusk, most houses dark past one in the
morning, the gangs' blocks and the Strip on all night, the fires last longest." It serves VAMILY rule 485(a)(b) (Paolo 11/26: "Lets go
cyberpunk vibes but their world has a running economy vibes": "people go to work and come home ... the city's money moves whether he is
there or not, and he can see it"), rule 482(b) (cook every round: something he can see that is better than it was), rule 480(c)
(never choppy) and rule 495 (one owning module, the fix at the root).

Before this build every lived-in house kept its lamp (or, with no power, its fire) lit from dusk to dawn: the map at 7 PM and at 3 AM
was the same picture.

## s2. Realism first: when a house goes dark

- A lamp costs a battery and batteries are the money (9/4), so a powered house lights at dusk and goes to bed early. Real-world anchor:
  in the American Time Use Survey the typical adult falls asleep around 22:30 to 23:00 on a weeknight; with power scarce we put the
  median a little earlier (22:34) and the tail short: 87% of grid houses dark by 01:00, one in sixteen up all night (a watch, a sick
  child, a light left on), 12% of the early ones back on from 04:30 (the early risers).
- People with no power sleep earlier still. Yetish et al. (Current Biology, 2015) measured three societies without electricity (the
  Hadza, the San, the Tsimane): sleep came on about 3.3 hours after sunset and they woke before sunrise. So a house living by its fire
  banks it at bedtime, 20:30 to 00:40 (median about 22:20).
- A fire is not put out, it is BANKED: covered with its ash so the coals keep till morning and it can be stoked again without a new
  light. This is where the word curfew comes from (Old French cuevrefeu, "cover fire"; A. Roger Ekirch, At Day's Close, 2005, on
  households and their banked hearths before electric light). So a fire burns low through the small hours (its coals drawn at 0.3 of
  the flame's light), nearly half go out between 01:00 and 05:40, and three in ten are stoked to a flame again from 04:30.
  "The fires last longest" is this: at five in the morning 67% of the fires still glow, against 11% of the grid's lamps.
- A gang's block keeps late hours: the light is theirs (engine/bohemia_powergrid.js, "light = territory") and so is the show of it. A
  house on a faction's OWN circuit (POWER.at().faction, the Network's grid included) is lit 85% at one and 56% at three. A house on a
  neighbourhood's wire that only runs under a faction's ground carries that faction's mark (WORLD 17's whose streets) but keeps ordinary
  hours: it is the faction's turf, not the faction's house.
- The Strip, the street lamps, the towers' floors, the towns' own fires, a rebuilt block's panels and the embers in the char are not
  homes and stay on all night, exactly as painted.
- Lights come on through the first hour of dark (18:00 to 19:20), one house at a time; a fire is lit for the cooking before dark (by 18:40).

The sources above are cited from the lane's own knowledge this round, not fetched; the numbers they set are the gate's (T1 to T3).

## s3. Measured first: why there is no second lights layer

The handoff's plan was two layers from the painter (homes apart from lamps and neon). MEASURED: the whole painting is 2,400 texels a
side (24 a block, the valley 96 plus a pad of 2 each side), so one RGBA layer is 23 MB; PLUMBER 10's iPhone count (11/28) stood at 269 MB
of canvas against Safari's 256. A second layer was not affordable. MEASURED on the demo's valley instead (VEGAS7, the census of
engine/bohemia_population.js): 922 lived-in house blocks, of which only 86 have power (lamps) and 836 live by fire; the painter's
lights picture holds about 46,000 lit texels, of which 16,600 are homes', in 12,100 runs (a run: side by side on one row, one colour)
for 2,365 homes. The list of them is 139 KB.

So the one picture is edited in place: a home's runs are cleared when it goes dark and put back (full, or at 0.3 for banked coals) when
it lights. Cost on this box's demo, the CPU four times slower (phone profile, GPU canvas): a whole night's change at once is 6 to 13 ms
(too much for one frame), a budget of 480 runs a frame is 0.3 to 3.6 ms, so a jump from 19:30 to 03:00 is carried over 21 frames and
the typical frame pays 0.2 ms (gate P4).

## s4. What was built (rule 495: where the cause was, in the owning module)

`engine/bohemia_district_look.js` (WORLD 17's module, the one place the painter asks how a block looks):
- `vbDistrictHours(kind, mk, hx, hy, sd)` (painter half, handed to the worker as source): a home's hours, packed on | bank | off | wake
  in four-minute steps from dusk. One roll a home on the VALLEY's own grid (four cells a block a side), so the far painting and the close
  tiles roll the same home the same way.
- `vbDistrictHomes(ti, tk, ts, P, L)` (painter half): the home light texels grouped by home and run-length coded.
- The page half: `nightStep(min)`, `want(sch, nm)`, `nightStore(L, P, homes, crop)`, `nightBytes(store, bytes, nm)` (the hour laid into
  the bytes before a picture is made), `nightApply(store, ctx, nm, budget)` (the hour kept on a picture already made), `nightCount`.
- `grids()` now also returns `own`: 1 where a block's mark is the wire's own faction's (a gang's block), 0 where it is only the ground's.

`slices/BOHEMIA_CITY_WORLD.html` (the painter and the map's two lights draws, no logic of the hours):
- vbCityCore records, for every lights texel a home wrote last (a house's lamp window or its glow, a fire window or its glow), its
  index, its home and its hours; anything written after by a non-home (rebuilt panels, embers, a town's fire) takes it back.
- vbCityInput and vbBoxInput hand the painter the `own` grid beside `occ` (the same grids for the whole painting and a tile).
- vbCityLand builds the store and lays the hour into the bytes before the picture is made (no flash of every house at dusk); vbTileLand
  builds a close tile's store cropped to the blocks it keeps; a tile's lights are made from its bytes with the hour already in them.
- vbCityLightsDraw and vbTilesDraw keep the hour (vbNightApply) inside VB_NIGHT's budget, a frame's share shared by the whole painting and
  the close tiles.

## s5. Proof

- THE TIME OF NIGHT 13/0 (new, in the suite): T1 to T7 static (the hours, the order, one roll a home, the store and a jump carried a
  budget a frame ending where the bytes laid at once end with a PLANTED red, the page hands the hours to the worker and calls them once,
  a gang's block PLANTED); P1 the real valley (2,356 homes, 12,092 runs, the store 139 KB; 91% dark or banked at one), P2 35,733 of
  35,733 lights that are not a home's identical at 19:30 and 03:00, every home's run as its hour says (0 wrong), P3 a close tile made at
  three has the hour in it, P4 a jump carried in 21 frames, at most 486 runs a frame, 0.5 ms at worst, nothing threw.
- WHOSE STREETS 18/0 (S7 re-aimed: both inputs carry `own` from the same grids); THE MAP'S LIGHTS READ AS LIGHTS 9/0; THE PATCH LAYERS
  ONLY GO DOWN 11/0 (CITY_WORLD 152 blocks / 1,787 hooks / 16 overrides, no new block); DEMO BUILD 25/0 (re-cut for the stamp).
- The picture (row 1 the same frame at 1 AM, BEFORE every lived-in house lit, AFTER the hours; rows 2 and 3 AFTER at 7:30 PM, 10:30 PM,
  3 AM, 5:30 AM): the settlement at block (33, 45), 30 people's fires and one powered house in five by five blocks, the map at a block
  90 px. Before against after at 1 AM: the orange fire windows across the settlement are banked to coals.

## s6. Fixed the same round: one roll a house at every zoom (BUILD 11/30n - ONE ROLL A HOUSE AT EVERY ZOOM)

MEASURED (s6 of the first draft said "read from the code, not measured"): on the demo's valley, the box of 8 x 8 blocks with the most
lived-in houses (22, 18), the whole painting against a close tile painted at the same scale (24 texels a block): only 92 of the far
painting's 307 lit texels were lit where the tile lit them, and 14,220 of 36,864 day texels (39%) differed. The control (two tiles of the
same blocks from different corners) agreed texel for texel, so the comparison was sound and the far painting was the one rolling
elsewhere. THE CAUSE: vbCityCore rolls every texel on u = qu + XS. The painter already had HP (hashPad, a tile's VB_CPAD) so a tile's
COARSE rolls (rq) land where the whole painting's do (block + the pad), but XS left HP out, so every per-texel and per-house roll on a
close tile landed two blocks from the far painting's: which house shows a fire or stays dark, the tarps, the dug yards, the gang tags,
the boarded windows and the ground's noise all moved to other houses when he pinched in past the hand-over (a block 27 px).
THE FIX (one line, at the root): XS = (X0 + HP - PAD) * S. The whole painting (HP = PAD, no org) is exactly as it was; the close tiles
now roll as it does. AFTER: 307 of 307, 0 day texels different. Gate THE TIME OF NIGHT P5 (PLANTED: the old way, 92 of 307, red).

Also fixed: A DIFFERENT VALLEY EVERY GAME's V4 'the painting re-baked with the state' waited a fixed 2.5 s for a painting that takes 2 to
4 s on a painter of its own, and went red on 3 to 5 of its 5 valleys run to run (the same on the tree before 11/30). It now waits for the
painting carrying the state to land (40 s at most); the check itself is unchanged: 60/0.

Still red on main, not this lane's build: EVERY TOWN LOOKS ITS OWN 7/1 (THE HEART LOOKS LIKE THE CITY), as WORLD 17 named it 11/27.
Not run: THE MAP PAINTS ON EVERY CORE (about 20 minutes, solo, longer than one foreground call; it times the painters, which this does
not change).

The map at night still reads grey (rule 73: night keeps at least 55% of the day's light, so it is playable in the sun); the lights show
the hour as warm points, not as a darkening city.

## s7. Built and thrown away the same round: the trailer parks and the gated blocks (WORLD 17's next district reads)

Built in the module and the painter, measured, and NOT shipped (rule 89: what he cannot see did not ship; STOP PRODUCING). On VEGAS7: 71
trailer-park blocks (18 lived in), 20 gated blocks (3 lived in). An empty park stripped for its scrap (rust frames and holes on half its
trailers, blown sand), a lived-in one under tarps with its yard cluttered; an empty gated block's wall breached, a lived-in one's raised
with junk. In a painted box it changed 13% of a lived-in park's texels and 46% of an empty one's, the gated walls about 25 texels a block.
THE FINDING: shot from the game's camera at a block 108 px, BEFORE and AFTER were the same picture. From a block 96 px every house lot
and every trailer is the studio's standing model (slices/bohemia_map_houses.js, COOK's ranch houses and COOK PROPS' single-wide), which
covers the painting's roofs; the walls are a line a few pixels wide. Shipping it would have changed only the far zoom, and made the far
map and the close map disagree, the defect s6 fixed. The same is already true of WORLD 17's tarps and dug yards (11/28): they read at the
far zoom only. The road for any lived-in or empty look on a house or a trailer up close is the models' own variants: that is art (rule
100, the cook lanes), named here for DIRECTION and COOK, never painted by this lane.

[bb Battle Brothers' towns are the same picture at noon and at midnight; ours go to bed, and the ones that do not are telling you whose
street it is.]
[better than bb: the hour on the map says something: at three in the morning the blocks still lit are a gang's, and the glow left in a
settlement is its fires banked to coals.]
[analog horror: at three in the morning, one window still lit on a street of banked fires, and it is not on a gang's block.]
