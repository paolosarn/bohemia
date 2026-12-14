# CITY (one file per lane, written only by CITY; newest block on top)

STREETS ONE (12/14; ask row 1175; Paolo 12/14, his shot of the map close in beside the freeway: 'bro 6-7 crosswalk streets touching
eachother like this is ai fucking slop man cmon'). Session session_01GKDyuuskKqK1A4gGf3budN. TAB: MAP (zoom in).
Record: records/BOHEMIA_STREETS_ONE_THE_CROSSWALKS_ARE_REAL_12_14_26.md. Pictures: records/target/streets1/ (SBS_* before beside after,
upright, sideways, laptop; his spot SBS_HIS_SPOT_THE_BULB_BY_THE_FREEWAY_UPRIGHT_CROP.jpg).
- BUILD 12/14k - THE CROSSWALKS ARE REAL, BUILT, SEEN IN PICTURES FROM HIS LATE SAVE, NOT YET IN HIS HANDS:
  the painter (slices/BOHEMIA_CITY_WORLD.html __THE_CROSSWALKS_ARE_REAL__): vbCrossings (once a valley, inside vbStreetFlags, so VB_STF
  and every tile carry xw and kb) decides every zebra: only where two real streets cross (a street on both axes, each leg running straight
  on), never in a bulb or a run of crossing blocks, never beside the freeway (8 neighbours), never on a leg meeting the Strip (its mouth
  carries it), never two within 6 q across the same way or 3 q between blocks; vbXwCross paints it across the mouth in line with the
  corners' kerbs and leaves a bulb's inside corners open asphalt; vbXwBar the white bar on the inbound lanes; vbXwFill up to four cars
  stopped in a crossing and sand at its closed kerbs; a house street's mouth onto an arterial is a kerb ramp, no paint.
  window.__CROSSWALKS_OLD = the old painting (the gate's plant). Painter speed measured the same as main (s5).
  Gate THE CROSSWALKS ARE REAL (gates/the_crosswalks_are_real_gate.js, in the suite list) 9/0: 913 zebras, 0 touching, 0 where no
  street crosses, 177 of 177 four-ways keep four, 906 of 906 bars; the old painting red on X1 and X2.
- RULE FOR WHOEVER PAINTS THE MAP'S STREETS NEXT: a zebra goes through vbCrossings (xw), never straight onto a block's edge; the gate
  reads the painter's own stripe texels (xwt), so a zebra painted anywhere else is counted.
- NOT MINE, NAMED: the generator's 2 x 2 bulbs and their spurs (engine/bohemia_overmap.js capWithBulb) still make fat patches of street
  beside the grid; the map now paints them as one paved turning place. Turning them into what they were meant to reach (a lot, a drive)
  is a map-and-fight job together (the board is cut from the same blocks).
- Two pre-existing reds, the same on main: THE MAP STREETS JOIN J5 and THE STRIP READS AS THE STRIP 'on the glass' (record s6b).

MAP TWO (12/13; the coordinator's routed list: HUNT ONE #13 #16 #17, SWEEP ONE's camp boulder and names through the phone's glass; rules
608, 238(b), his standing screen laws 2, 3, 4, 8, 13, 15; Paolo 12/12-12/13: 'too much off-screen location text on the map'; 'these
inconsistencies is really breaking my heart'). Session session_01GKDyuukYUfVq8QeYx46xA1. TAB: MAP (and RUN: back from a fight, a camp).
Record: records/BOHEMIA_MAP_TWO_THE_MAP_MATCHES_THE_GAME_12_13_26.md. Pictures: records/target/map_two/ (before_* and after_*, u and s).
- BUILD 12/13y - THE MAP MATCHES THE GAME (c86c0b7a9), BUILT, SEEN IN PICTURES, NOT YET IN HIS HANDS:
  (1) no map name through the phone's glass: the wallpaper is copied before any name is painted (BOHEMIA_CITY_WORLD.html
  __NO_NAME_THROUGH_THE_GLASS__ mapWallTake / window.mapWallDraw; bohemia_phone.js P.wall reads it);
  (2) the names are drawn last, in one list: his map's plates, the bosses' place names and the camps' names go through mapLatePlate
  (__THE_NAMES_ARE_DRAWN_LAST__), after the crew, a boss's count stands, any other name steps up or waits; the boss's place name only from
  PLACE_TW up and slid inside the glass (bohemia_bosses.js placeNamed, glassFit): one name at his spot at the play zoom, both up close; another town's name is never stepped
  under his crew (only the town he stands at);
  (3) speakerless boxes: none left after SWEEP ONE's 12/13g, now held by the gate;
  (4) the come-down's tape (REW, timecode, corners) under the top bar (bohemia_motion.js barFoot, osdOn, osdPause);
  (5) the camp's ground at its own pixels: the window painted again by the fight's groundOn at 515 px a tile (was 237, every prop 5.9x
  blown up), BOHEMIA_FIGHT.html __THE_CAMP_AT_ITS_OWN_PIXELS__ campSharpWindow, in the camp's section of the fight page.
  Gate THE MAP MATCHES THE GAME (gates/the_map_matches_the_game_gate.js) 31/0 upright and sideways on the rebased tree (G1-G5, each with
  a planted before; it ticks the map for the boss's sign and waits for BOSSES TEN's repaint of his place). Other reds read in the record's
  PRE-PUSH, every one the same on untouched main.
- RULE FOR WHOEVER PAINTS A NAME ON THE MAP NEXT: hand it to window.mapLatePlate(box, draw(gx, dy), {rank, stands, t}) inside the map's
  frame, never paint words straight on the glass before mapPlatesDraw; the gate's G1 reads every word painted before the wallpaper's copy.
- ROUTED: UI SEVENTEEN: the phone's headline ticker caught mid-word; the camp's '■ STOP  NOBODY HURT' outside the phone. MOTION (not
  running): the come-down climb's length, if he still finds it long.

CITY ONE (12/12; VAMILY rule 622, ask row 1095; Paolo 12/12: 'the city has not seen an update... more organized, less AI sloppy. The
freeways can actually look like freeways where there's shadows underneath them, and overpasses and underpasses... I'm tired of seeing the
colored outline of the different settlements... I'd rather just see buildings with that settlement's color on them... Just run better and
look better.'). Session session_01GKDyuw1yT3WZ6dQm3oSZJH. TAB: MAP. Record: records/BOHEMIA_CITY_ONE_THE_CITY_LOOKS_REAL_12_12_26.md.
Pictures: records/target/city1/ (BEFORE_*.jpg, AFTER_*.jpg, BEFORE_AND_AFTER_12_12.jpg).
- STEP 1 BUILD 12/12v (4abec0d77) THE FREEWAYS ARE FREEWAYS: in vbCityCore (slices/BOHEMIA_CITY_WORLD.html), all marked __THE_FREEWAYS_ARE_FREEWAYS__:
  the deck on straight sides (no berm), DECK/FWD arrays, the dark slot and a column every 4 q on every face the camera sees, parapets, the
  interchange as two decks and corner flyovers over open ground, curved bends, at grade where only open land is round it, frontage roads
  and capped heights on the camera's side, a fallen span in ~30. inp.fwOld = the old berm. Gate re-aimed: THE MAP STANDS UP U8.
- STEPS 2+3 BUILD 12/12z (3299501aa) NO OUTLINES, THE COLOUR IS ON THE BUILDINGS (shipped together: the colour reads only once the roofs are seen):
  DELETED the territory border loop in renderCity (MAP_TURF_ONE_STROKE, MAP_TURF_STROKES, window.__TURF_INK gone; __holderInk kept for
  the tracks and the lights) and the town edge's ground outline (slices/bohemia_town_edge.js keeps the name line and, mouse or finger
  only, the door ring). vbHoldGrid(DLP) hands the painter whose ground each block is (inp.hold, in the painting's key); engine/
  bohemia_district_look.js vbDistrictDay(..., hold, bk, hq) paints a third of a holder's houses and half its bigger buildings' roofs
  and a tower's banner in its colour, quiet. Tidy: thin parapets and q-square rooftop units (was hollow boxes and spikes), window
  bands a storey tall at every zoom (VB_STOREY_BANDS; was a moire), a tract's two roof colours and two stuccos (was confetti).
  Law amended: laws/BOHEMIA_LAW_COLOUR_IS_TERRITORY_8_26_26.md (12/12). Gates re-aimed: FACTION COLOUR (on the buildings, no outline),
  FACTION TOWNS Q5, THE MAP NEVER WAITS ON THE GLASS W6, A TOWN'S EDGE AND WASD E1's words, WHOSE STREETS S7. Estates and gated
  streets keep their own tile (D1).
- STEP 4 BUILD 12/12ze THE CITY PAINTS FAST AGAIN: steps 1-3 had grown vbCityCore past V8's optimizing size (whole valley 10.9 s
  steady, was 2.16 s). Every addition moved into pure helpers handed to the workers with it (vbFwBlock, vbFwEnd, vbFwGrade, vbFwKnot,
  vbFwFallen, vbFwFront, vbFwUnder, vbHoldRoll; vbWorker's list): 2.38 s, pixel-identical. RULE FOR WHOEVER TOUCHES THE PAINTER NEXT:
  add code in a helper, never inline; VB_TALL.shop 2.2 -> 2.9 (H2 went red in 12/12z, fixed here); time the whole painting steady (tbench in the record's method) before and after. The mip chain
  was tried, measured no gain, not shipped. The frame is no faster (record s4); the next lever is the ground picture's resolution
  under a block 27 px (PLUMBER's mapGroundBegin), named in s4.
- DONE: rule 622 (a) to (f) built; NOT YET SEEN by him. NEXT if reopened: parking lots and yards as real blocks (needs the fight's board
  to agree, THE BOARD IS THE CITY AT THAT SPOT), streets OVER the freeway where it dips (the real I-15 rolls), the ground resolution.
- NOT MINE, NAMED: WHOSE STREETS P2, THE STREETS JOIN J5, THE MAP STANDS TALLER W1/W3b/W4/C1 are red on plain main bd866a5a4 the same
  hour (run alone in a clean worktree), all on the quarantine list; DERIVED FRESHNESS's alpha drift is WORLD THIRTY-ONE's named one.
