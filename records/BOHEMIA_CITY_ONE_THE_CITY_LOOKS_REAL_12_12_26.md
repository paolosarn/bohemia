# CITY ONE: THE CITY LOOKS REAL AND RUNS SMOOTH (12/12/26)

VAMILY rule 622, ask row 1095. Session CITY ONE (session_01GKDyuw1yT3WZ6dQm3oSZJH). Tab: MAP.

PAOLO 12/12: 'the city has not seen an update. When you first made it I didn't really provide you much, but I don't know if you
want to do research, I feel like the city itself can look better, more organized, less AI sloppy. The freeways can actually look
like freeways where there's shadows underneath them, and overpasses and underpasses and shit like that. I'm tired of seeing the
colored outline of the different settlements, that makes it look really sloppy and ugly. I'd rather just see buildings with that
settlement's color on them pretty much. I think the city could look better. We have some tokens that we can use. Just run better
and look better.'

Written before the build (rule 556) and finished with the build's numbers. His standing screen laws
(records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md) checked line by line in s7.

## s0. WHAT THE MAP IS, MEASURED BEFORE ANY CHANGE (main 4e010cb2d, the demo, 390 x 844 phone, fog lifted)

The map he sees is ONE painting (vbCityCore in slices/BOHEMIA_CITY_WORLD.html), made in workers: every block of the 96 x 96 valley
is turned into a height and a colour texel by texel, the sun casts it, and the picture is drawn on the 2:1 diamond. Past a block 27
CSS px it is repainted sharper in 8 x 8 block tiles (36, 60, 96, 128 texels a block). On top of it each frame: the territory border
lines (one stroke per faction per frame, __WHO_HOLDS_THE_GROUND__ / __ONE_STROKE_A_COLOUR__), the town edge of WORLD 28
(slices/bohemia_town_edge.js), the people, the parties, the names.

Before pictures (three zooms, day and night, the same spot, the phone upright): records/target/city1/BEFORE_*.jpg.

What looked sloppy, from those pictures:
1. THE FREEWAY: a flat grey band at the opening zoom; close in it stands on a dirt BERM whose sides slope down a third of a block
   each way, so it reads as a road bed with grey banks, never a bridge. No shadow under it, no columns, no guard walls you can see.
   The interchange is ONE FLAT CONCRETE SLAB two blocks wide.
2. THE OUTLINES: at the opening and mid zooms a lattice of green, teal, red, blue, gold and white lines runs down the middle of the
   streets (every faction's territory border), and a gold diamond rings the town his crew stands at. They are drawn on top of the
   painting, so they read as a sticker over the city.
3. THE BLOCKS: nearly every block is the same tall grey box field, packed to the street on all four sides, towers jammed against the
   freeway (they hide its face and its shadow). No parking, no setbacks, no open lots: one even grey carpet at the mid zoom.
4. NIGHT: the same carpet darker; only the Strip's neon and a few lamps.

Speed before (this box's Chromium, no throttle; the map's own render() timed inside the page):
- a full repaint of the map frame: 60 to 67 ms at the far stop (a block 1.9 px), 71 to 77 ms at the city view (7.3 px),
  20 to 26 ms at the close stop (85 px).
- a frame while the camera pans (the ground cache slides): 64 / 73 / 19 ms.
- requestAnimationFrame over 4 s, still: 35 to 41 fps (p95 83 ms: the paint is spiky); panning: 59 to 60 fps.
- the whole painting, painted once in a worker: 4.2 to 4.4 s (S 24, 2,400 x 2,400 texels); a close tile (S 60): 0.67 s.

## s1. THE REAL VALLEY FROM ABOVE (research, both angles: the real world first, then how maps and games keep a city readable)

Sources are web pages read through search extracts (the box's proxy refused direct reads of en.wikipedia.org and mutcd.fhwa.dot.gov);
"computed" is arithmetic on sourced inputs.

FREEWAYS
- I-15 through Las Vegas is NOT one long viaduct: it rides short bridges over Twain, Sahara and Charleston, the railroad and Dean
  Martin Dr pass under it, and Flamingo, Tropicana, Harmon, Hacienda and Sunset cross OVER it (bridgelookup.com/bridge/337316,
  /337670, /338005; aaroads.com/guides/i-015-north-paradise-nv; dot.nv.gov I-15 central corridor). The long elevated freeway is the
  I-11/US-95 Downtown Viaduct (the old I-515), two parallel multi-span bridges from I-15 to Eastern Ave, about 60 years old, its
  hinges replaced in 2021 (en.wikipedia.com/wiki/I-515; acppubs.com 2021 rehab).
- Lanes 12 ft; right shoulder 10 ft; left shoulder 10 ft at 6+ lanes. I-15 is 5 through lanes each way Flamingo to Sahara, up to 11
  with auxiliaries. Computed: one direction of 5 lanes about 80 ft, both with the barrier about 165 ft, about 190 with auxiliaries.
- Median barrier 32 in (42 in to stop a truck), the F-shape or the single slope (tfhrc.gov; tti.tamu.edu).
- Lane paint: dashes 10 ft long, 30 ft gaps, 4 to 6 in wide; the left edge yellow, the right edge white (MUTCD part 3).
- Clearance 16 ft minimum on the Interstate; computed with a 6 ft girder and a 1 ft deck, the road surface stands about 23 ft over the
  street under it. Spans of precast girders run 80 to 200 ft (FHWA examples use two 110 ft spans); piers are hammerheads, wall
  piers or multi-column bents.
- The shadow: noon sun 76 to 77 degrees high in June, 31 in December (timeanddate.com). Computed for a 23 ft deck: 5 to 39 ft north
  at noon, 20 to 76 ft toward the east and northeast at 3 pm. A hard, dark shadow; the desert's air does little to soften it.
- THE SPAGHETTI BOWL (I-15 / US-95 / I-515): a stack, finished 1968, rebuilt late 1990s with the loops REMOVED; the new flyovers
  opened August 2000; Project Neon added an HOV flyover in 2019. From above: long sweeping flyover curves on their own columns, the
  viaduct coming in elevated from the east. Height not found (the Centennial Bowl flyover is 60 to 75 ft).
- Diamond ramps: the off ramp leaves about 1,200 ft before the cross street; SPUIs on the 215.

THE GRID AND THE BLOCKS
- Arterials on the section lines one mile apart (100 ft right of way), collectors on the half mile (80 ft), local streets 60 ft;
  township lines 120 ft (Clark County transportation element). The city counts about 10 blocks a mile.
- Inside each square mile: walled subdivisions of curving streets and cul-de-sacs, BACKING onto the arterials, so the arterials are
  lined with block walls (lasvegassun.com 2010). Lots 4,356 to 6,500 sq ft, 20 ft front setback and driveway, 5 ft sides, 15 ft rear.
- Commercial: strip malls at the arterial corners with their parking in front; parking easily takes more than half a commercial site
  (streetsblog); CityCenter's garage alone holds 11,000 cars. Roofs: concrete tile (tan, terracotta) on houses, flat white or grey
  membrane on commercial. Downtown's 1905 townsite had 20 ft alleys through each block.
- Washes: 722 miles of channels, 133 natural; Las Vegas Wash about 120 ft wide; Flamingo Wash a concrete box under the Strip. Lake
  Mead's white bathtub ring 100 to 170 ft (the painter already has it, __THE_LAKE_HAS_ITS_RING__).

WHAT MAKES A TOP-DOWN CITY READ AS REAL INSTEAD OF NOISE (cartography and games)
- A road hierarchy: each class of road wider and paler than the one under it, and a quiet base under the important things (Penn State
  GEOG 486; Axis Maps visual hierarchy; Esri cartography principles): blur it and the freeways, then the arterials, still read.
- One light for the whole scene; surfaces facing the same way get the same tone; cast shadows tie things into one space.
- A small palette; texture used sparingly (Slynyrd pixel blogs). SimCity 2013 cut every detail not relevant to the simulation.
- Rest for the eye: open ground, parking and low buildings between the tall ones; repeated building types per zone.

IN RUIN
- What fails first on a viaduct: the expansion joints and the hinge seats (the I-515 viaduct already needed new hinges); in a quake
  short columns fail in shear and spans slide off their seats (Northridge). So a fallen span, its two ends broken off, is the real
  failure, not a melted road.
- Abandoned cars: left on the OUTBOUND lanes and shoulders, out of gas, in long lines, trucks stuck on ramps (Rita 2005, Atlanta
  2014, Paradise 2018).

## s2. THE FINDING THAT PROVED US WRONG

We had the freeway as a raised road everywhere on a dirt berm. The real I-15 rolls: up over some streets, down under others, at
grade across the open desert, and the long viaduct is US-95 downtown. So the map's freeway is now: a DECK on straight sides through
the built city (a viaduct where the city is, with the dark slot under it and columns every 32 m), at grade where only open land
lies round it, ramping between the two along its run; its true ends ramp down over six q. Every freeway block is still the same
cell the travel, the fights (rule 432's four boards) and the gates read.

## s3. WHAT WAS BUILT (filled in as each step ships)

STEP 1, THE FREEWAYS ARE FREEWAYS (BUILD 12/12v, 4abec0d77; __THE_FREEWAYS_ARE_FREEWAYS__, all in vbCityCore, painted once a picture,
nothing added to a frame). inp.fwOld paints the old berm.
- THE DECK: every freeway block stands at its height (3 T before the tall table, 9 T on the map) on STRAIGHT SIDES: the sloped berm
  banks are gone. Only a true end of the freeway ramps down, over six q (the old bank rose in one and a half).
- THE SLOT AND THE COLUMNS: DECK holds each deck texel's own surface height; when the picture is made, every face of a deck the camera
  sees is, under its fascia (the top fifth), the dark slot under a bridge (the shaded ground under it, lighter at the foot, near black
  up under the slab), with a lit concrete column every 4 q (32 m: the real valley's 80 to 200 ft spans) along the run.
- THE SHADOW: with straight sides the painter's own sun (one sweep from the north-west) now casts the deck's full shadow on the ground
  beside it, a third to half a block, hard and dark.
- THE GUARD WALLS: a parapet along each outer edge of the deck (the Jersey barrier down the median and the bridge parapets at a pass
  were already there).
- OVERPASSES AND UNDERPASSES: where a street crosses (the map's own pass test, vbPassAxis), the street runs on the ground under the
  deck, the deck's slot dark over it, its parapets either side; the ramps run from the deck down to the street at the pass, as before.
- THE INTERCHANGE: was one flat concrete slab. Now, across its knot of blocks: the lower deck one way, the upper deck crossing over it
  the other way (rising 3 T to 5.6 T off its arms), a flyover loop in each corner on its own columns, and the ground under it open
  gravel. A freeway that turns a corner turns on a curve (its outer corner open ground), not a square slab.
- THE CITY RAISES IT, THE DESERT LETS IT DOWN (s2): a freeway block with anything built round it stands on its deck; one with only
  open land round it lies at grade, and the block between ramps along its run.
- THE FRONTAGE ROAD: a built block on the camera's side of a freeway (the freeway west or north of it) gives the 2.5 q along the
  freeway to a frontage road and its walk (Dean Martin Dr and Frank Sinatra Dr along the real I-15) and stands no taller than the deck
  beyond it, so the deck's face, its columns and its shadow are seen, never a wall of towers in front of it.
- IN RUIN: one span in about thirty has fallen, chosen once for the whole width of its freeway: its two ends broken off ragged, the
  slab in pieces in the street below. The cars left in the lanes stay where they stopped.
- GATE RE-AIMED: THE MAP STANDS UP U8's mutation now cuts the deck and the interchange (the old line it cut is the inp.fwOld branch).

STEP 2, NO OUTLINES; THE FACTION'S COLOUR IS ON ITS BUILDINGS (BUILD 12/12z, shipped with step 3: the colour needs step 3's roofs).
- DELETED, not hidden: the territory border loop in renderCity (every holder's edges down the middle of the streets, one stroke a
  colour since 11/26; MAP_TURF_ONE_STROKE, MAP_TURF_STROKES and window.__TURF_INK went with it). __holderInk stays: the tracks and the
  lights are drawn in it.
- DELETED: the coloured outline of a town's ground in slices/bohemia_town_edge.js (WORLD 28, rule 534(a)); a town under the mouse or
  a held finger still lights the line round its name and the ring on the block a click enters by; the cursor still says it.
- ON THE BUILDINGS: vbHoldGrid hands the painter whose ground each block is (turfGrid's own: the same territory the lines outlined,
  8,850 of 9,216 blocks held by 13 holders on the demo's valley), as the palette's index, in the painting's key (a change of hands
  repaints). vbDistrictDay paints a third of a holder's houses and half of its bigger buildings with its colour on the roof (a painted
  roof, a tarp, a sheet) and a banner down a tower's or a casino's face; one roll a building; the colour a fifth of the way to grey
  (the tape's palette, rule 597(f)); never on a burned shell or a frame the money left; an estate or a gated street keeps its own
  pale tile (the money's enclave wears nobody's paint, and the districts keep reading apart: THE MAP STANDS UP D1 went red without it). The old roof patches (14 in 100 of 3 q squares,
  which read as specks) give way to it on a held block; the gang tags at the foot of the walls and the neon on a gang's own wire stay.
- THE LAW AND ITS GATE: laws/BOHEMIA_LAW_COLOUR_IS_TERRITORY_8_26_26.md amended 12/12; gates/faction_colour_gate.js re-aimed (the
  painter run twice, with and without whose ground it is: the changed pixels per holder and their hue against the holder's; no border
  loop and no town outline in the source; the frame publishes no border inks). Re-aimed with it: FACTION TOWNS Q5 (no border on the
  tracks' frame), THE MAP NEVER WAITS ON THE GLASS W6 (no borders at all; the frame's strokes within the old leg's own allowance,
  112), A TOWN'S EDGE AND WASD E1's words, WHOSE STREETS S7 (both inputs carry the same hold grid).

STEP 3, ORGANIZED BLOCKS (BUILD 12/12z; the painter; every change on the valley's own rolls, so a tile and the whole painting agree).
- ROOFS: a works or shop box's parapet was a whole q wide and a storey high, so from above every roof read as a hollow box (the roof
  itself hidden behind it) bristling with one-texel spikes (8 in 100 roof texels lifted 1.5 T). Now a thin lip (0.4 q) a metre high and
  the roof's plant as units a q square on 7 in 100 cells. The roof is seen, and it carries the holder's colour.
- WALLS: a wall's window bands were one texel at every zoom, five times as many on a close tile as on the whole painting: a wavy moire
  down every tower. Now a band a storey tall (T texels) at every zoom (VB_STOREY_BANDS), a tower's a touch softer.
- TRACTS: a house's roof and walls were any of its theme's colours, lot by lot: confetti from above. The real valley's tract houses
  were built a square mile at a time by one developer with two or three roof tiles; now a tract (three blocks a side) has two roof
  colours and two stuccos from its theme, seven in ten the first.
- THE FREEWAY'S EDGE (step 1): frontage roads and capped heights on the camera's side, so the freeway is never walled off.
- CAUGHT AFTER IT SHIPPED (12/12z), FIXED IN 12/12ze: THE MAP STANDS TALLER H2 went red (a shop stood 1.51 times its 2165008f height,
  the law says at least twice): its storey-high parapet and its spikes had carried that height. The shop's box now carries it
  (VB_TALL.shop 2.2 -> 2.9; 2.0 times). Steps 2 and 3 had not been run against that gate before they shipped; they are now.
- WHAT WAS NOT DONE, AND WHY: no block changed what it is (a tower block never became a parking lot): the fight's board is cut from
  the cell's district (THE BOARD IS THE CITY AT THAT SPOT reads the painting's lots), so turning blocks into lots on the map alone would
  break the map-board agreement; that is a FIGHT-and-map job together. Building heights keep his 10/25 'taller taller taller'.

STEP 4, RUNS BETTER (BUILD 12/12ze, THE CITY PAINTS FAST AGAIN).
- THE FINDING: steps 1 to 3 grew vbCityCore past the size the script engine (V8) will optimize. MEASURED in node on the demo's whole
  valley (96 x 96 blocks, 24 texels a block), steady state after the first paint: the painter before CITY ONE 2.16 s; as shipped in
  12/12v and 12/12z 10.9 s (every texel run unoptimized, the cost the same whatever was switched off: freeways off 10.6 s, the holders'
  colour off 9.8 s), and 2.4 s once the size limit is lifted by hand. The painters' workers were busy five times as long on his phone,
  which competes with the frame on a phone's few cores.
- THE FIX: every freeway and holder addition moved OUT of vbCityCore into small pure helpers the painters' workers are handed with it
  (vbFwBlock, vbFwEnd, vbFwGrade, vbFwKnot, vbFwFallen, vbFwFront, vbFwUnder, vbHoldRoll). The painter is optimized again: 2.38 s
  steady (first paint, with the engine's compile, 4.46 s against 4.48 s before). Pixel for pixel the same pictures (the whole valley
  and three close tiles compared byte for byte against the inline code run with the limit lifted: identical).
- THE BORDER LOOP that went with step 2 ran every frame over all 9,216 blocks and stroked one path per holder; the frame at the whole
  valley now strokes 106 times (main had 128 with the borders, THE MAP NEVER WAITS ON THE GLASS W6).
- TRIED AND TAKEN BACK: the far painting kept at half and quarter size (a mip chain, 7 MB). Measured head to head in one page
  (15 repaints each, three times, switch on and off): no difference at a block 1.9, 7.3 and 18 px, about 5 ms faster at 4.1 px. Not
  worth 7 MB of a phone's memory (rule 512), so it is not shipped.
- THE FRAME, BEFORE AND AFTER (the demo at 390 x 844, this box's software canvas, render() timed in the page, a forced repaint of the
  ground, median of 12): before (main bd866a5a4) 55.8 / 53.6 / 22.4 ms at a block 1.9 / 7.3 / 85 px; after (12/12ze) 59.4 / 60.6 /
  25.2 ms. Within this box's run-to-run spread (the same build measured 56 to 67 ms at the far stop across runs); NOT a frame-time win.
  The honest summary: the city now paints a raised freeway, its shadow, the holders' colours and tidier blocks at the old cost, and
  the bug that made it five times slower is fixed; the frame itself is no faster.
- THE NEXT REAL LEVER (named, not built, PLUMBER's ground): under a block 27 px the map repaints its ground at the phone's full
  device pixels (a 2,400-texel painting drawn on its diamond, half of a repaint's time in the profile at the opening zoom) although
  the painting's texels are already 2.25 device px; a ground picture at half the device pixels there would cut a repaint about four
  times, but it loses the whole-pixel slide (PLUMBER 7's 7.6 ms to 0.07 ms copy while panning) unless the slide is kept at that size.

## s7. HIS STANDING SCREEN LAWS, CHECKED (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md), on the MAP, upright and sideways

Pictures: records/target/city1/ BEFORE_*, AFTER_* (upright, three zooms, day and night), BEFORE_SIDEWAYS_*, AFTER_SIDEWAYS_* (844 x 390,
the opening zoom, day and night), BEFORE_AND_AFTER_12_12.jpg (the six side by side).
1. Every button on the phone: no button added anywhere; the town's outline under a mouse was not a button. Holds.
2. The phone never covers the screen: untouched. Holds.
3. Small, clean, one VHS look: the holders' colours are worn a fifth of the way to grey on a share of roofs and banners, never a box
   over the world; the old UI (the border lines, the town ring) DELETED, not hidden. Holds.
4. The map says less: two layers of lines gone, no label added. Holds.
5 to 11 (bosses, shutters, the fight face, pop-ups, the fight screen, screens out of the phone, the stats): not touched by this job.
12. Analog horror: the ruin carries it (a fallen span, the cars left in the lanes, the dark slot under the deck, the colour worn).
