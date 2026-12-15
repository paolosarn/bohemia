# BOWL ONE: THE SPAGHETTI BOWL AND THE FREEWAY TOWN (12/15/26)

VAMILY rule 649, ask rows 1185 and 1186. Lane BOWL ONE. Tab: RUN (the map, the interchange; a town by the freeway).

PAOLO 12/15 (1185): 'I don't know what settlement gets coded to get like the freeway interstate loop on the map. You know, like how
there's like the spaghetti bowl. I think we have it. I think that's awesome. Bro, on the map, the spaghetti bowl looks like fucking dog
shit, bro. You should take a look at it, bro. It really looks bad. So it can't look bad. And then whatever settlement is in, I think it
might lean more towards caravans. That's cool. Make sure the generation of that shit is like decent.'
PAOLO 12/15 (1186, his screen records/paolo_screens/PAOLO_THE_FREEWAY_CORNERS_HIGHLIGHTER_12_15_26.png, CARAVANS' settlement screen with
the top-left and bottom-right corners highlighted yellow): 'any settlement that gets that freeway shit, I don't know if it's just the
caravans or it could be anyone, whatever you think is best... If I play on my laptop or I flip my phone sideways... no matter what the
angle... the different corner angles can just have some of that freeway vibe on that, and then there's, like, a little more shadows'.

Three parts, in the order they ship: (a) the bowl on the map, (c) the freeway at the corners of every freeway town's screen, (b) the
town in the bowl leans caravans and stands beside the decks.

## s0. WHAT THE BOWL WAS, MEASURED (main fa9d3b6d1, his late save, the phone upright, five zooms)

Pictures: records/target/bowl1/BEFORE_phone_z13.jpg, BEFORE_phone_z24.jpg, BEFORE_phone_z47.jpg.

The map is ONE painting (vbCityCore in slices/BOHEMIA_CITY_WORLD.html), a height and a colour a texel, the sun swept across it, drawn on
the 2:1 diamond; past a block 27 CSS px it is painted sharper in tiles. CITY ONE (12/12, records/BOHEMIA_CITY_ONE_THE_CITY_LOOKS_REAL_12_12_26.md)
made the freeways decks on columns and gave the interchange 'the lower deck one way, the upper deck crossing over it, a flyover loop in
each corner'. What his phone shows of it:
1. THE FOUR CORNER BLOCKS WERE FOUR FLAT DISCS. The valley's interchange is a 4 x 4 run of blocks (x 50 to 53, y 19 to 22 on his save).
   A block was painted as part of the knot only if freeway stood on all four sides of it, so the four corner blocks were not: each was
   painted as a freeway BEND, a quarter circle of deck 12 q round its inner corner: 79% of the block, a flat disc. The four discs are
   what read first.
2. THE MIDDLE WAS ONE SLAB: the upper deck 0.4 of the knot wide, flat, crossing a lower deck 0.54 wide.
3. THE LOOPS WERE THIN WALLS: a ring 0.1 of the knot wide round each corner at 0.37, rising and falling on a sine, its parapet rows on a
   curve: in the heightfield every texel of a curved edge alternates an east face (shade 0.56) and a south face (0.76), so the loops
   read as ribbed stairs.
4. THE BLOCKS DID NOT AGREE ON ITS SIZE: each knot block looked at most two blocks each way (the tile's margin), so the west half of the
   bowl solved a three-block knot and the east half another three-block knot.
5. Three levels in all (the ground, 3 T, 5.6 T). His late save's parties stand on it at the city view.

## s1. THE REAL ONE (research, both angles)

- The Spaghetti Bowl (I-15 x US-95 x the old I-515, downtown Las Vegas): built in the 1960s; NDOT rebuilt it 1999 to 2000 with new,
  WIDER ramps and its two LOOPS TAKEN OUT (the old one had two loop ramps, closely spaced ramps, none wider than one lane, built for
  about 60,000 vehicles a day) (en.wikipedia.org/wiki/Spaghetti_Bowl_(Las_Vegas)). Project Neon added the HOV flyovers in 2019, I-15 north
  to US 95 north and US 95 south to I-15 south: one 81 ft tall and 2,600 ft long (ttnews.com Project Neon; reviewjournal.com 2019).
- A STACK: the two freeways on two levels and one more level for each pair of left-turn ramps: a four-level stack; the left turns are
  directional flyovers with mild curves, banked, each deck built to clear trucks under it: 'bridges on bridges' (en.wikipedia.org/wiki/
  Stack_interchange; practical.engineering 2024 'why are Texas interchanges so tall'). The right turns are the short direct connectors in
  each corner.
- In ruin (CITY ONE s1): what fails first on a viaduct is the hinge seat and the expansion joint (the US-95 viaduct downtown already
  needed new hinges in 2021); a span slides off its seat and falls whole, its two ends broken. The ramps are where a jam is worst;
  trucks stuck on ramps (Rita 2005, Atlanta 2014, Paradise 2018).
- The game's own first answer, Battle Brothers: its world map draws roads and their bridges as part of the painted land, one light, the
  shadow under the bridge doing the reading; nothing on the map is a sticker. Ours is the same rule: the bowl is painted in the
  painting's own texels and light, never an image laid over it.
- THE FINDING THAT PROVED US WRONG: we built 'a flyover LOOP in each corner'. The real bowl lost its loops in 2000; its turns are
  flyovers and connectors. So no loops now.
- Scale, computed: the top flyover stands 7.7 T before the map's tall table (a block is 24 T and 96 m, so 31 m), the real HOV flyover
  25 m; the map stands every freeway three times its height (VB_TALL.freeway, his 'taller taller taller' 10/25), so the bowl's levels
  keep the real proportions to each other and the map's to the city.

## s2. WHAT WAS BUILT, STEP 1: THE BOWL ON THE MAP (BUILD 12/15c)

All in the painter (the workers), once a picture; nothing added to a frame. __THE_SPAGHETTI_BOWL__ in slices/BOHEMIA_CITY_WORLD.html.
- ONE BOWL, FOUND ONCE (vbBowls, the page): each run of interchange blocks of the valley, its box, where its mainlines' medians run (from
  the freeway blocks that arrive on each side) and which arms it has. Handed to the whole painting and to every tile, so every block of
  it and every zoom paint the same bowl (gate B5: 147,456 of 147,456 texels the same from another tile's corner). All sixteen blocks are
  the bowl's, the corners too (no more bends).
- FIVE LEVELS (vbFwBowl): the ground (open gravel and scrub, the crews' dirt track round each corner); four right-turn CONNECTORS hugging
  the corners, dipping to 1.8 T on their own columns; the east-west MAINLINE at the freeway's own 3 T; the north-south MAINLINE rising to
  4.5 T over it; four left-turn FLYOVERS sweeping across the middle on two levels, 6.1 T and 7.7 T, each pair over the other (at four
  points all four decks stand one over another). Every deck its parapets, its lanes and their paint, the gore where a ramp leaves its
  mainline (the lanes win over a parapet where two decks meet at one height), the cars that stopped on it (fewer than the arms: the bowl's
  decks read; one connector is the jam that never cleared).
- THE COLUMNS: a column every 4 q under a mainline (the arms' own rhythm, so they line up across the seam), every 5.6 q along a ramp,
  counted along the ramp, never flickering texel to texel round a curve; never in a lane of the deck under it (it stands in the median,
  on a shoulder or on the ground).
- THE FACES: a tall deck keeps a girder's depth of fascia (1.1 T over its dark slot; a fifth of its height made a flyover's face a wall);
  a curved deck's face in one shade (the alternating east and south shades read as ribs); a ramp's slope is its surface (a riser one or
  two texels tall is lit as the deck), never a stair.
- THE SPAN THAT FELL: one flyover (rolled from the valley's seed) broken where its hinge let go, its ends ragged, its slab in pieces of
  dusty broken concrete on the freeway below it or the ground.
- The sun's own sweep casts every deck on what is below; the night painting carries it unchanged.

Pictures (his late save, 44,000 batteries, day 52; the bowl at the middle of the glass): records/target/bowl1/AFTER_phone_z13.jpg,
AFTER_phone_z24.jpg, AFTER_phone_z47.jpg (the phone upright), AFTER_phone_sideways.jpg (844 x 390), AFTER_laptop_1920.jpg and
AFTER_laptop_night.jpg (1920 x 1080), BEFORE_AND_AFTER_12_15.jpg.

Speed: the whole painting on this box 25.7 to 26.5 s with the bowl, 26.5 s without (the same box, the same boot; the box is slow and
busy, CITY ONE measured 4.2 s on its own); the bowl's helper sits outside vbCityCore, which grew by four lines.

Gate THE SPAGHETTI BOWL (gates/the_spaghetti_bowl_gate.js) 9/0: B1 one bowl over 16 of 16 interchange blocks, arms N S W E all found; B2
ten levels (ground, 2.0 to 7.5 T), the top 7.7 T; B3 each corner block 34% deck; B4 512 of 512 lane texels meet the arms at one height;
B5 147,456 of 147,456 the same from another tile; B6 16 blocks the bowl's, slot 39,522, columns 4,474; B7 the fallen slab's pieces; B8
PLANTED the old knot caught (3 levels, top 5.6 T, corners 79%); B9 nothing threw. THE MAP STANDS UP's U8 cut (the berm and the knot laid
flat) still finds its line.

## s3. STEP 2: THE FREEWAY AT A FREEWAY TOWN'S CORNERS (ask row 1186, BUILD 12/15f)

MEASURED before: no town screen showed any freeway; a town's map block was never read for one. The town screen is ONE picture of the
town (COOK EIGHT's 3-D renders at the towns' own camera: orthographic, tilted 45 degrees, 42.9 px a metre, heights stretched 1/cos45),
laid to cover the glass; the glass shows a different part of it on the phone upright (the tall pictures, 1,024 px wide), sideways
and on a laptop (the wide picture, 3,260 x 1,092).
WHO GETS IT (his 'whatever you think is best'): every town whose GROUND on the map touches a freeway: its own blocks as the painter
builds them (a fortress 4, a town 3, a camp 2, round its block) or the ring of blocks round them is freeway, a beltway or the
interchange (townFreeway on the map, handed in the town's open message as place.freeway). Not only the Caravans: a freeway does not
ask who lives beside it. On his late save's valley: the Remnants' prison, the Anarchists, the Volunteers' hospital, the Caravans'
truck stop and the Reds.
WHAT: two pieces of freeway, modelled in Blender at the towns' own camera through the master rig's sun, film and wear (the same as
NEON ONE's pieces), by day and by night, their shade caught on the ground under them (tools/bohemia_bowl_one_the_freeway_corners_12_15_26.py
-> slices/freeway_corners/):
- TOP-LEFT: the mainline crossing the corner on the diagonal (his yellow triangle: 14 m along the top, 14 m down the left), 10 m up where
  it leaves the glass and coming down off its viaduct toward the left edge (an approach ramp); three lanes, Jersey parapets, a girder's
  fascia, two-column bents every 20 m tagged as high as a man can reach, the cars that stopped on it (a sedan, a burned-out one, a semi),
  a lamp mast whose sodium head still comes on at night, and its shade laid over the town's corner (the sun runs almost along the
  freeway's diagonal, so the shade falls right under the deck: a dark band across the roofs below it).
- BOTTOM-RIGHT: the freeway's lanes across the corner, 9 m up: a sign gantry with its green panel hanging from one bolt, a lamp, a
  sedan and a burned-out one.
- HOW IT HOLDS ON EVERY GLASS (screen law 17): each piece's anchor is the corner of the glass in the picture's own pixels (the town
  screen's FIT.glassPic), worked out once a picture and a size of glass, so the top-left piece covers the top-left corner of whatever
  the glass shows and a pan moves it with the town; a turn of the phone lays it again. Drawn after the picture and NEON ONE's pieces,
  before the people (slices/bohemia_freeway_corners.js). Nothing is drawn until its own picture is in (law 15). At night the sodium
  head buzzes and drops out on the beat [analog horror].
- Seen from his late save on the Remnants' screen: the phone upright (the deck, a bent, the shade across the clinic's roof; the
  gantry under the phone), sideways, the 1920 x 1080 laptop by day and by night: records/target/bowl1/CORNERS_*.jpg.
  (Those in-game pictures were shot with the 16-sample test render; the shipped pieces are the same model at 64 samples.)
- Gate THE SPAGHETTI BOWL C1 to C7, at the three sizes on the Caravans' own screen (a freeway town on his save's valley): 21/0, planted
  red caught (the screen deaf to the map's word draws none); the bowl's B1 to B9 9/0.
- The slip ramp I first modelled under the mainline ran across the shop fronts (the clinic, the barber): cut; the mainline itself comes
  down off its viaduct instead, so the corner holds a deck, a ramp and its pillars and never reaches past his yellow.

## s4. STEP 3: THE TOWN IN THE BOWL LEANS CARAVANS (rule 649(b), BUILD 12/15h)

MEASURED: on his late save no town stands at the bowl (the nearest, REDS, is 9 blocks west). The fourteen seats are placed from the
campaign's code (engine/bohemia_world_seed.js, records/target/bb/world_seed.json): the Caravans stand on a truck stop, a terminal, the
warehouses, a storage yard or a swap meet. A game saved before keeps its bases (never move a base under a saved game).
DECIDED (realism first: a truck stop at an interchange is the most real thing in the valley): a NEW game's Caravans stand on the town
blocks beside the bowl, under and beside its decks, never on them (the town painter never paints a freeway block); a game already begun
keeps where its Caravans stand (its key is kept with the code, like the map's turn). The infield under the decks nearest the town is
their yard: trailers and rigs parked under the flyovers.

BUILT (BUILD 12/15h):
- THE MARK: a game begun from now (a typed or rolled code) keeps 'bohemia.world.bowl.v1' {code} beside its code; a saved game reads it
  back; a game begun before has none and keeps every seat where it stood; the bench walks it only when asked ('bohemia.world.bench.bowl').
  Written in the seed block's boot (tools/bohemia_world_seed_patch.py, re-run; never hand-edited in the page).
- THE PIN: engine/bohemia_world_seed.js place() takes opts.pin and stands a pinned seat FIRST, so every other seat keeps its distance
  from it (min_apart) as from any; without a pin it is the same placer, seat for seat. worldBowlPin picks the Caravans' block: a town
  block one to three blocks off the interchange's box, never a freeway block, their own kinds first (truck stop, terminal, warehouses,
  yard, swap meet), two blocks off before one or three, one roll of the code among equals. Their town's ground is painted under and
  beside the decks, never on them (the town painter never paints a freeway block).
- THE YARD: the bowl's corner nearest their seat (vbBowls yard) holds rigs parked in rows on the dirt under the flyovers.
- On a seeded bench (code K7QM9X): marked, the Caravans stand on a warehouse at 53,24, two blocks south of the bowl, its yard the bowl's
  south-east corner (700 texels of parked rigs at 96 a block); unmarked, the same code keeps them on the terminal at 55,64, the placer's
  own answer without the pin. Pictures: records/target/bowl1/CARAVANS_BY_THE_BOWL_city.jpg and _close.jpg.
- Gate THE SPAGHETTI BOWL D1 to D5 5/0 (D4 planted: the unmarked game caught by D1). A NEW VALLEY EVERY GAME 26/8 with and without
  this change (the same eight reds on main: N2, N5, N6 x4, N7 x2; on the quarantine list as LOAD); its N7 compares the game's seats
  with the game's own seeded list, which now carries the pin, so it reads a marked game right.

