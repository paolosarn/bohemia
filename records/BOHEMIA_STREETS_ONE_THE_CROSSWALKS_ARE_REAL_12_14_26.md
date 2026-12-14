# STREETS ONE: THE CROSSWALKS ARE REAL (12/14/26)

Ask row 1175. Session STREETS ONE (session_01GKDyuuskKqK1A4gGf3budN). TAB: MAP (zoom in).

PAOLO 12/14 (his shot, records/paolo_screens/PAOLO_CROSSWALKS_TOUCHING_12_14_26.png: the map close in, in the rain, his company on the
elevated freeway, below it a paved patch of street blocks each framed by zebra stripes, six or seven side by side): 'bro 6-7 crosswalk
streets touching eachother like this is ai fucking slop man cmon'.

The job (the coordinator's VAMILY): find how the map's streets are laid and painted and why every crossing tile gets a crosswalk; make the
streets read like a real Las Vegas grid (a crosswalk only where a real street crosses a real street, on the sides people cross, never two
touching, none under the freeway's deck, the lane lines and kerbs agreeing); real pictures at the map's close zoom on the three glasses,
before and after; a gate that fails on two crosswalks touching or one painted where no street crosses. Touch only the map's streets.

## s1. HOW THE MAP'S STREETS ARE LAID AND PAINTED (measured, main 8177fbb04, the demo's valley, 96 x 96 blocks)

- LAID: engine/bohemia_overmap.js. Mile arterials on every ninth row and column (x % 9 == 0, y % 9 == 0), one half-mile collector between
  them (column 4 or 5 of each mile, one pick a mile-column; the same for rows), so the grid's own crossings are 4 or 5 blocks apart. Then
  the LANDMARK ACCESS SPUR (7/21) carves a 1-wide spur through desert to anything with no street and caps it with a SOLID 2 x 2 OF STREET
  (capWithBulb, 'a real cul-de-sac bulb'). Where a spur and its bulb come to lie against the grid's own streets, they make fat patches of
  street: 2 x 2, 3 x 3 and longer.
- PAINTED: slices/BOHEMIA_CITY_WORLD.html vbCityCore (the one painter, in workers; the map draws its tiles at 36, 60, 96 or 128 texels a
  block, and the zebras show from 60, a block 40 CSS px wide). __THE_STREETS_JOIN__ (WORLD 11/2) reads each street block's join mask (which
  of its four sides meets a street) and paints its shape: straight, bend, end, or, for three or four joins, A CROSSING. The crossing branch
  painted a zebra on EVERY open side, set just inside the crossing (1.25 to 2.1 q from its edge), the four meeting at its corners as a
  closed square frame, and a kerbed island in every corner. Nothing asked whether the street across that side was a real street.
- WHY EVERY CROSSING TILE GETS ONE, AND WHY THEY TOUCH: inside a fat patch every block has three or four street neighbours, so every block
  is 'a crossing' and every one paints its frame; two blocks side by side put two zebras 2.5 q apart across their shared edge. Measured:
  501 of the valley's 2,570 street blocks read as crossings and 290 pairs of them touch (my class map of the valley,
  records/target/streets1/VALLEY_CLASSES_BEFORE.txt). His shot is one of those patches beside the I-15's deck.
- AND ONE MORE: every house street's mouth onto an arterial (__THE_CORNERS_JOIN__, WORLD 11/10) carried its own zebra across the arterial's
  walk, so a zebra every block down every arterial lined with houses.
- The gate's reading of the old painting (X7 below, the painter's own stripes): 3,638 zebras; 1,437 pairs touching; 2,715 where no street
  crosses (2,114 with no street across the leg: the house streets' mouths; 476 where the street across does not run on; 105 in a bulb; 20
  on one street); 252 beside the freeway; 1,492 framed round the middle; 257 kerbed islands in the middle of the asphalt.

## s2. THE REAL VALLEY (research)

- Clark County and the City of Las Vegas mark crosswalks at signalized intersections, which is where the section-line arterials and the
  half-mile collectors cross; a subdivision's street meeting an arterial is unsignalized and normally unmarked (a legal crossing, kerb
  ramps, no paint). MUTCD part 3B.18: crosswalk markings at signalized locations on the legs pedestrians use; at unsignalized ones only
  where an engineering study calls for them; a stop line (part 3B.16) 4 ft before the crosswalk across the approach lanes.
- A crosswalk lies across the mouth of the street it crosses, in line with the sidewalks either side, kerb ramp to kerb ramp; at a corner
  two crosswalks meet at the ramp, never overlapping, never a closed frame round the middle of the intersection.
- Continental markings (the Las Vegas default on arterials): bars parallel to traffic, 12 to 24 in wide, 12 to 60 in apart.
- Under a viaduct (the I-515 downtown, the I-15's short bridges): the street passes under in the deck's shadow; the crossings people use
  are at the ramp terminals out from under it.

## s3. WHAT WAS BUILT (BUILD 12/14f - THE CROSSWALKS ARE REAL; __THE_CROSSWALKS_ARE_REAL__)

ONE READING, worked out once a valley and read by the painter: vbCrossings(clsAt, jm, x0, y0, w), called from vbStreetFlags (so the whole
valley's masks, VB_STF, carry it and every tile slices its own blocks out, seams agreeing), a pure helper handed to the painters' workers.
- A crosswalk only on a leg of a block where TWO REAL STREETS CROSS: a street on both axes, and on each leg the block past it runs straight
  on (not a stub, a bend or a bulb).
- NEVER IN A BULB OR A RUN OF CROSSING BLOCKS: a block in a 2 x 2 of street, or with a crossing block beside it, is a paved turning place:
  its kerbs round its outside, NO ISLAND INSIDE IT (a corner whose diagonal is a street too is open asphalt).
- NEVER WHERE THE FREEWAY IS BESIDE THE BLOCK (any of its eight neighbours): nobody walks under the deck.
- NEVER ON A LEG THAT MEETS THE STRIP: the Strip's own mouth carries it, across its walk (kept, now one of the candidates).
- A HOUSE STREET'S MOUTH IS A KERB RAMP: its asphalt opens the arterial's walk as before, no paint.
- NEVER TWO TOUCHING: candidates are kept in order (the Strip's mouths, then four-ways, then T's) and one is dropped if a kept one across
  the same way lies within half a block (6 q, 18 m), or any of another block within 3 q.
- THE ZEBRA LIES ACROSS THE MOUTH, IN LINE WITH THE CORNERS' KERBS (0.12 to 0.88 q in from the block's edge, kerb to kerb), never a frame
  round the middle; the bars run with the traffic, 0.42 q (1.25 m) on and off.
- THE LANES COMING IN STOP AT A WHITE BAR short of it, across the inbound lanes only (0.3 q from the edge; westbound keeps to the north
  half, eastbound the south, southbound the west, northbound the east).
- THE CROSSING'S ASPHALT HAS ITS YEARS (vbXwFill): with the frames gone, a bulb read as a slab of empty asphalt (my first after picture
  of his spot); the lanes already carry the cars left the day it stopped and the sand drifted at their kerbs, the crossings carried
  neither. Now up to four cars stopped in a crossing block (one in 80% of them, then 65, 50, 35% for each more), on a lane, either way,
  in the lanes' own paints and heights, and the sand drifted against its closed kerbs the lanes' way. TRIED AND TAKEN BACK: one car in
  half the blocks (measured on the bulb by his spot: one car in five blocks, still a slab), and sand blown right across the asphalt
  (it read as pale camo blotches ending in hard lines at the block edges). The fight's board reads the cars as cars like the lanes'
  (THE BOARD IS THE CITY AT THAT SPOT), so the board is the same street.
- window.__CROSSWALKS_OLD (inp.xwOld) paints the old way, for the gate's plant.

NOT TOUCHED (outside the map's streets): the generator's bulbs and spurs (the fight's board is cut from the same blocks, THE BOARD IS THE
CITY AT THAT SPOT), the freeway, the Strip's own paint, the house streets themselves.

## s4. THE GATE

gates/the_crosswalks_are_real_gate.js (THE CROSSWALKS ARE REAL). It paints every street tile of the valley at 60 texels a block, takes the
painter's own stripe texels (xwt, set on the line that paints each stripe) and its parts (coli), groups the stripes into crosswalks (one
block, one side), and judges them by its own reading of the valley's blocks (om.at, vbClassOf), not the painter's rule:
X1 no two touch (6 q across the same way, 3 q between blocks; one crossing's own legs meet at its corners); X2 only where a real street
crosses a real street; X3 none beside the freeway; X4 95% of the grid's four-ways carry all four; X5a no kerbed island in the middle of the
asphalt; X5b every crossing's zebra in line with its kerbs; X6 the lanes coming in stop at a bar; X7 PLANTED, the old painting caught by
X1 and X2; X8 nothing threw.

RESULT on this build, the demo's valley (143 tiles painted): 913 crosswalks; X1 0 pairs touching; X2 0 where no street crosses; X3 0
beside the freeway; X4 177 of the grid's 177 four-ways carry all four; X5a 0 islands; X5b 0 framed; X6 906 of 906 approaches stop at a bar;
X7 the old painting: 3,638 zebras, 1,437 pairs touching, 2,708 where no street crosses, 1,492 framed, 257 islands, 252 beside the freeway;
X8 clean. 9 passed, 0 failed. (Its first run caught 7 of the Strip's own mouths as 'bulbs': the gate's 2 x 2 test counted the Strip's
two-block run; the Strip is two wide by design, so the gate's bulb test is for the streets, not the Strip.)

## s5. SPEED (the painter must stay under the size the script engine optimizes, CITY ONE s3 step 4)

The page's own painter timed in the demo on this box (its workers painting at the same time, so the numbers are high and noisy; two runs
each, main then this build then again): a 60-texel tile, five tiles: main 839 / 752 and 825 / 721 ms, this build 768 / 732 ms; a
128-texel tile, three: main 5,672 and 6,244 ms, this build 5,684 ms; the whole painting: main 10.2 to 13.6 s, this build 10.2 to 11.9 s.
The same. The new logic runs once a valley outside the painter (vbCrossings) and two small helpers per texel only in crossing blocks.

## s6. PICTURES (the late save, his day-52 company, through tools/bohemia_coordinator_late_save_eyes.js; the map at its closest stop, a
## block 85 CSS px; the laptop also at a block 200 px; before = main's painter served over this tree, BOHEMIA_SERVE_OVERLAY)

records/target/streets1/, every one BEFORE beside AFTER: SBS_UPRIGHT_* (phone 390 x 844), SBS_SIDEWAYS_* (844 x 390), SBS_LAPTOP_*
(1920 x 1080, and *_close200 at a block 200 px) at seven spots: A his spot (the company on the I-15's deck, the bulb north of it at
blocks 27-29, 9-10), B a bulb on a collector (40, 7), C the US-95 deck and a bulb beside it (14, 31), D the grid's own crossings (63, 49),
E the Strip's mouths (44, 45), F the south end's patches (36, 91), G his spot one stop out (a block 45 px). The crops at full detail:
SBS_HIS_SPOT_THE_BULB_BY_THE_FREEWAY_UPRIGHT_CROP.jpg, SBS_HIS_SPOT_LAPTOP_CROP.jpg, SBS_A_REAL_CROSSING_LAPTOP_CROP.jpg (four zebras in
line with the kerbs, the bars, and no zebra across the house streets' mouths down the arterials). VALLEY_CLASSES_BEFORE.txt: the valley's
blocks as the painter read them, the crossings marked.
WHAT THE PICTURES SHOW: the bulb by his freeway spot and every bulb like it is one paved turning place, kerbed round its outside, cars
stopped in it, no zebra; the grid's own crossings keep four zebras each, across the mouths, kerb to kerb, the lanes stopping at a bar;
the arterials lined with houses carry no zebra at every house street; nothing changes on the Strip but its mouths' spacing check.
One retake: his spot upright was first caught while the tiles were still painting on a loaded box (the soft far painting under it, an
edge measure of 17 against 26 for the before); taken again alone, 28.

## s6b. PRE-PUSH (this box; each red run again alone on untouched main 8177fbb04's painter, served over this tree)
- Green: THE CROSSWALKS ARE REAL 9/0; THE BOARD IS THE CITY AT THAT SPOT 193/0; THE CORNERS JOIN 7/0; THE MAP STANDS UP 13/0; A STREET IN
  FRONT OF EVERY HOUSE 10/0; THE MAP STREETS JOIN J1 to J4 and J6.
- Red here and the same on main (not this build's): THE MAP STREETS JOIN J5 (the soft painting skipped 0 of 2 frames at the closest
  stop: main the same, 18.6 MB of tiles both); THE STRIP READS AS THE STRIP 'ON THE GLASS' (0.04% of the glass the marquees' paint,
  median chroma 1.8, main identical).
- Full suite unmeasured since the SUITE LINE's d97cecd3.

## s7. HIS STANDING SCREEN LAWS (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md), on the MAP, the three glasses

1 to 11, 13 to 16: no button, word, box, phone or screen touched; nothing added on top of the map. 12 analog horror: the paint is worn
(the same line grey as every lane line), the ruin's cars still where they stopped. 17: checked on the phone upright, sideways and the
1920 x 1080 laptop (s6). 18: no word added.
