# THE ROADS' OWN LIFE (WORLD 16, 11/28/26; the routine 'the roads' own life (other caravans, patrols, wrecks), never choppy'; rules 485(b), 494, 482, 495; BUILD 11/28o THE ROADS' OWN LIFE)

## 1. MEASURED BEFORE (the demo, main fe64954eb)

- The one vehicle on the valley's roads was an 18-point picture of a truck facing south-west, sliding down ONE map column (om.layout.fwyX,
  the old I-15 line of the hand-made valley) whatever a generated valley's freeway did, a block a step, day and night, never stopping.
  Its tween (moversAdvance) drew the WHOLE map on every frame for 420 ms after every step, for that one picture.
- The valley's own caravans (10 of the 28 parties) walk cross-country with their wagons; patrols walk seat to border; nothing drove the
  roads between the towns. Nothing on a road said a road was dangerous.

## 2. BATTLE BROTHERS AND THE REAL WORLD

- Battle Brothers' world map: caravans run between settlements on the roads (faster on a road), and a road you travel shows who else is
  on it [reference/library/battle_brothers/01_WORLDMAP.md; the parties' own header, engine/bohemia_parties.js].
- The real collapse: what still moves goods moves by day, on the paved roads, in what still runs (Sarajevo's convoys, Lebanon's
  fuel trucks); wrecks are left where they died (records/BOHEMIA_ECONOMY_THREE_THE_RUNNING_CITY_11_27_26.md, section 1).

## 3. BUILT, IN ITS OWN MODULE (rule 495: one thing, one place)

slices/bohemia_map_traffic.js (BohemiaTraffic), loaded by the map page, called once a frame in the parties' pass:
- THE LINES: each town's two nearest towns it is not feuding with (BohemiaParties.friendliesOf), the nearest six pairs with a paved
  drive between them (freeway, arterial, Strip, beltway, interchange; 9 to 20 blocks on the demo valley), found once a valley in idle
  time (3.1 ms in all, the longest piece 0.6 ms).
- THE TRUCKS: two a line, the truck he voted UP (the eight facings MAP_CARAVAN shares), town to town and back on the paved road only, at
  one and a half times a walker's pace (a loaded truck picking its way through a broken city: at four times they read as cars racing
  across the map), by day only (06:00 to 21:00; a trip that would end after dark is not started), parked inside their town between
  trips. At most eight on the glass (BohemiaAmbient 'road_truck').
- SMOOTH ON THE CLOCK: a truck's place comes from the map's clock and the valley alone; the clock is read SMOOTHED (it steps a block's
  minutes at a time; between two steps it is eased over the time a step takes), so a truck rolls between blocks on every frame; a jump
  over an hour (sleep, camp, a load) is cut to.
- THE WRECKS: on two lines in three a burnt car (the fight kit's cover_car_burned) off the road's edge, never two within six blocks (three
  lines out of one town first put three side by side: a junkyard), the same blocks on every load (BohemiaAmbient 'road_wreck', six).
- RETIRED (rule 482(c)): the one-column cargo truck, its 2 KB inline picture and its 420 ms tween of whole-map draws on every step
  (moversAdvance now draws once when no plane flies). THE PATCH LAYERS ONLY GO DOWN: the city world's hook lines 1788 -> 1787, lowered.

## 4. PROVED

- Gate gates/the_roads_own_life_gate.js (THE ROADS' OWN LIFE, in the suite) 7/0: D1 six lines, every one a paved chain between towns not
  feuding, three wrecks apart; D2 trucks 03:00 0, 10:00 8, 16:40 2, 22:30 0, none off its paved line, the wrecks day and night; D3 the
  clock stepped as a journey steps it, 505 truck-frames, 122.8 blocks moved, the most between two frames 0.55 of a block; D4 the old
  truck gone; D5 the caps, planted off: 0 trucks; D6 the alpha on its side.
- WHAT LIVES ON THE MAP HAS A CAP 5/0. THE PATCH LAYERS ONLY GO DOWN: its R5 red (42 pasted copies against 41) is main's own (hz and
  rngOf in the inside places' modules), lowered on hooks by this build.
- The clip: records/target/world16_roads_own_life/the_roads_own_life.mp4 (tools/bohemia_world_sixteen_the_roads_own_life_clip.js).

## 5. NEXT

- The trucks carry their load (crates in the bed) and stop where a crew holds the road; a crew that meets a caravan of the town it
  feuds with leaves a fresh wreck (measured on the demo valley: 4 such meetings in three days, most at a town's edge).
- Fold __THE_CITY_GOES_TO_WORK__ and __THE_CARAVAN_DRIVES__ out of the map page into this module's neighbour (rule 495(c)).

[bb Battle Brothers: a road carries the world's own caravans between its towns; ours by day, on the paved road, with the burnt car where
one did not make it]
[analog horror: at 21:00 the last truck pulls into its town and the road is empty except for the car that has been burning there since
before you came]
