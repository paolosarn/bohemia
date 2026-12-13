# BOSSES TEN: EVERY BOSS ON HIS OWN GROUND, AND HIS LAIR IS PART OF THE CITY (12/13/26)

VAMILY rule 638 as amended, (a) to (e). Ask rows 1129, 1130. BUILD 12/13s - EVERY BOSS ON HIS OWN GROUND.

Paolo 12/13: "I wish the Valheim-like bosses were implemented better. It feels like all I do is like pull up to some fucked up
part of the map where it's like a sticker sitting on top of the city map rather than being part of the city map. And then fighting
a boss. But, you know, even when I fight the boss, bro, like their map tiles, it's not even like a semi-customized version of the
map, the combat map we already have. It's just the same. Like for the tap, for the cook, for any of the rest of the bosses, like it
doesn't seem like there's any attempt at like unique customization for their boss fights at all. Not even a fucking little bit
would go a long way, you know?" Then: "Each boss doesn't need its own fight map. Just even some customization to the maps already.
... And then maybe once in a blue moon, you'll see some similar map from an old boss after you kill the boss. Just to keep the
game fresh, but not before you kill the boss, only after."

## 1. PLAYED FIRST (the demo upright, 390 x 844, a new game; tools/bohemia_bosses_ten_shots.js)

Pictures: records/target/bosses_ten/before_pot_* and before_tap_* (the lair at three zooms, his door, his board).

- THE LAIR WAS A STICKER, MEASURED. His place was a rendered picture (slices/boss_places/kitchen_before_0.png, tower_before_0.png)
  with its own pale square ground slab, drawn by slices/bohemia_bosses.js paint() AFTER the finished map, at
  max(1.3 blocks, 64 CSS px): at the far zoom (a block 5.4 px) THE KITCHEN stood 71 px wide, thirteen blocks; at the middle zoom
  (28.8 px) 71 px, two and a half blocks; close (75.6 px) 109 px, a block and a half. The block's own city buildings still stood
  behind and around it; it had another light and another style; a name box over it. THE TAP's tower stood on a slab bigger than
  his block, over the edge of the valley's slope.
- THE BOARD WAS A PLAIN BLOCK, MEASURED. THE POT's fight was dealt 'suburb + lots + main' (the card: A ROAD THROUGH HOUSES,
  ARTERIAL): 82 pieces, all walls, sheds, dead cars, rubble, two pumps. THE TAP's: 'strip + suburb + lots', 80 pieces, the same
  cars and walls. Not one thing of a kitchen or a pump house; his men a column on their start line like any band.

## 2. HOW THE BEST GAMES DO IT (rule 638(c): Valheim and Battle Brothers first)

- Battle Brothers' legendary locations (the Black Monolith, the Sunken Library, the Witch Hut) are fought on the terrain the world
  tile deals, with the location's own set pieces standing on it: the monolith in the middle, the library's ruins; the fight is a
  normal tactical map, dressed. The lesson: dress the board you have; never a new map type per place.
- Valheim's bosses each stand at their own altar in a biome that is already the game's; the altar and its offerings are the
  dressing. After a boss falls his biome keeps the mark (the tree stumps, the altar empty).
- The rule we take: the board the fight would already deal, DRESSED for him, and (Paolo's own) once in a blue moon after he falls an
  ordinary fight near his old place wears the same dressing.

## 3. WHAT WAS BUILT

### (a)(d) HIS GROUND, DRESSED (slices/bohemia_boss_boards.js, slices/BOHEMIA_FIGHT.html __HIS_GROUND_DRESSED__)
One data file, records/target/bb/boss_boards.json, a row a boss, all 23 (THE MIDWIFE's marked fight:false):
- front: his trade's things in a row across his front, cover for his men (THE POT: the food court's tables, the condiments, a
  picnic table: his serving line; THE TAP: pipes underfoot and a valve stand).
- back: his place behind his line, one cluster (THE POT: the firehouse kitchen's range, the hot food case, the food stand, the
  walk-in coolers; THE TAP: the mainline pump, the day tank, the manifold, stacked water).
- deco: the small things of his trade, each on an open tile beside one of his things (one to a tile at most: the sixth votes'
  'one car some, three cars more' holds).
- high: a raised thing whose tile is high ground (THE TAP's tower rig, THE SURVEYOR's boarding stairs, THE BURN's berm).
- fires: his fires, live all night (THE POT two cook fires, THE BURN three barrels, THE SMITH two, THE MACHINIST one weld).
- lamps: his side's lamps all live (THE FILTER's plant, THE WARD's clinic, THE COLD's compressor) or all dead (THE TAP, THE BURN).
- crew: where the lesson plays: THE TAP's poachers, THE SURVEYOR's marksmen, THE CLIMB's marksmen, THE CISTERN's slingers start up
  on his raised things; THE LENS himself starts up high; THE POT and THE FILTER stand behind their line.
- colour: his own, faded, the accent of his place in the city's painting.
Every piece is a FINISHED piece of the insides' kits (slices/fight_ground/<inside>/, COOK FIVE to COOK NINE's art): 86 kinds, no
stand-in, nothing drawn new, nothing old (screen laws 13 and 15). The litter nearest each spot (a dead car, a rubble heap) is swapped
for his thing first so the board keeps its share of cover. A blocking piece never stands on either start line, and if it would cut
the board in two the fight takes it back (B.dress.walks). The dressing rolls on the board's own blocks, never the fight's dice.
MEASURED on the fight's own page (gate F1): every one of the 22 who fight stands on his dressed board, 8 to 15 of his things each.

### (e) THE ECHO, AFTER HE FALLS ONLY (slices/bohemia_bosses.js (37), slices/BOHEMIA_ALPHA_0_9.html nfOpts, the fight's bossDress)
The map's one door (cityHandOver, wrapped the way loopOpenTown is) rolls once a fight: an ordinary fight (no boss, no pit, no room)
within echo.near_blocks (6) of a FALLEN boss's old place is handed his dressing one fight in echo.one_in (20), rolled on the cell and
the day, never the day he fell. Only the map's fallen list is read, so a boss who stands is never echoed; the fight dresses an echo
only when the map's roll says fallen:true (gate F3). TUNING owns the two numbers.

### (b) HIS LAIR IS PART OF THE CITY (slices/BOHEMIA_CITY_WORLD.html vbLairShape, vbLairsInput; slices/bohemia_bosses.js lairs)
A found boss's place is PAINTED INTO THE CITY by the city's own painter, on his real block, as a one-block place of the town painter
(the way every home base is built in, twPaint): one lot the size of the block, its landmark his own shape (vbLairShape: a height in T
and a material at each point of the block's frame, the landmarks' own grammar: THE KITCHEN's restaurant, copper pot and black
stack, its serving line and cook fire; THE PUMP HOUSE's water tower on its legs over the pump house, the valve wheel in his red;
THE HOIST's dead casino tower with the cage at the top; and so on for all 23), his colour on its accent. The block's houses give
way to his yard; his building stands in the map's own light, height, shadow, night and VHS grain. When he falls the painting is
made again with his place AFTER (his fire out, his lights on, his cage down, his wall blown). The painting's key carries the
lairs (':L'), the tiles get the same list (vbTownsAndLairs). The block is one the painter builds on (placeAt now passes over the
reservoir's water, a freeway deck, the rail, a road: MEASURED, THE TAP's first place was on the water and was never drawn).
Nothing is laid on top: no picture, no slab; while the painting is made again his place waits, never a stand-in. The fall's beat
tracks in over the map itself (wipeLive: the glass's own rows slipped, one pale scanline), and the painting is asked again at the
wipe. MEASURED (gate L1): his place one block wide at every zoom: 5 px at the far zoom (was 71), 29 at the middle (was 71), 76
close (was 109).

## 4. WHAT I COULD NOT DO, SAID OUT LOUD
- On this box the city's whole painting takes 20 to 35 s to land after a find or a fall (CITY ONE measured 2.4 s steady on
  theirs; the boot's own work shares the painters here). Until it lands his place is not drawn. A phone will be faster than
  this box's first painting; PLUMBER can measure it.
- His label (THE KITCHEN in its box, the skulls and THE POT 3) is MAP TWO's and WORLD's; untouched.
- The props are drawn at true metres and the men at their fixed size, so his things read best a pinch in; the fight's camera
  and its look are FIGHT SCREEN SEVENTEEN's.
- The long boss walks (BOSSES ACT ONE, THE FIRST BOSS, THE TAP, THE FILTER, THE NEXT THREE) were not re-run: each is a solo
  walk. BOSSES ACT ONE A2 is re-aimed to take a place still being painted (pl.waiting).

## 5. RESULTS (pre-push pass, this box)
HIS GROUND, DRESSED 24/0 (new). DEMO BUILD 25/0. PAGES PUBLISH 31/0. THE MAP STANDS UP 13/0 (the city painter, no lair on a new game:
its key and pixels unchanged). A BOSS IS A FIXED FIGHT 22/0 alone (21/1 once beside two other page gates: W3's rumour read timed out).
VOTE TAB 63/3: its three reds are other lanes' cards (world29 kinds, transitions-one, perks-one), this card clean. EVERY BOSS HIS OWN
MOUTH 13/1: M7 (the tracker's boss line) red the same on clean main 8d6b9b15e, not this build. FACTION TOWNS: quarantined stale (the
dead day card). Full suite unmeasured since main's last SUITE LINE.
Pictures: records/target/bosses_ten/BOSSES_TEN_HIS_GROUND_BEFORE_AFTER.webp (the first six bosses' boards, plain over dressed);
before_board_* and after_board_* (the fight's page, a pinch in); after_tap_lair_* (THE PUMP HOUSE in the city's painting, before and
after he falls, far, middle, close, bare at the near stop); before_pot_*, before_tap_* (the sticker and the plain board, played).

## 6. ROUTED
- TUNING: echo.one_in 20 and echo.near_blocks 6 are first shapes.
- MAP TWO: the plate over a lair now sits on the block's own top edge (blockRect), drawn by the bosses' module as before.
- PLUMBER: the city painting's land time after a find on a phone (ask a repaint: BohemiaBosses.last().repaint).
- FIGHT SCREEN: his props read best one pinch in from the opening frame.

[bb Battle Brothers' legendary places are fought on the world's own terrain with the place's own set pieces stood on it]
[analog horror: the kitchen is still on the map after he is dead, the stack cold, and the tables on his street are still set]
