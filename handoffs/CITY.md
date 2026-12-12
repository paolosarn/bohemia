# CITY (one file per lane, written only by CITY; newest block on top)

CITY ONE (12/12; VAMILY rule 622, ask row 1095; Paolo 12/12: 'the city has not seen an update... more organized, less AI sloppy. The
freeways can actually look like freeways where there's shadows underneath them, and overpasses and underpasses... I'm tired of seeing the
colored outline of the different settlements... I'd rather just see buildings with that settlement's color on them... Just run better and
look better.'). Session session_01GKDyuw1yT3WZ6dQm3oSZJH. TAB: MAP. Record: records/BOHEMIA_CITY_ONE_THE_CITY_LOOKS_REAL_12_12_26.md.
Pictures: records/target/city1/ (BEFORE_*.jpg, AFTER_*.jpg, BEFORE_AND_AFTER_12_12.jpg).
- STEP 1 BUILD 12/12v (4abec0d77) THE FREEWAYS ARE FREEWAYS: in vbCityCore (slices/BOHEMIA_CITY_WORLD.html), all marked __THE_FREEWAYS_ARE_FREEWAYS__:
  the deck on straight sides (no berm), DECK/FWD arrays, the dark slot and a column every 4 q on every face the camera sees, parapets, the
  interchange as two decks and corner flyovers over open ground, curved bends, at grade where only open land is round it, frontage roads
  and capped heights on the camera's side, a fallen span in ~30. inp.fwOld = the old berm. Gate re-aimed: THE MAP STANDS UP U8.
- STEPS 2+3 BUILD 12/12z NO OUTLINES, THE COLOUR IS ON THE BUILDINGS (shipped together: the colour reads only once the roofs are seen):
  DELETED the territory border loop in renderCity (MAP_TURF_ONE_STROKE, MAP_TURF_STROKES, window.__TURF_INK gone; __holderInk kept for
  the tracks and the lights) and the town edge's ground outline (slices/bohemia_town_edge.js keeps the name line and, mouse or finger
  only, the door ring). vbHoldGrid(DLP) hands the painter whose ground each block is (inp.hold, in the painting's key); engine/
  bohemia_district_look.js vbDistrictDay(..., hold, bk, hq) paints a third of a holder's houses and half its bigger buildings' roofs
  and a tower's banner in its colour, quiet. Tidy: thin parapets and q-square rooftop units (was hollow boxes and spikes), window
  bands a storey tall at every zoom (VB_STOREY_BANDS; was a moire), a tract's two roof colours and two stuccos (was confetti).
  Law amended: laws/BOHEMIA_LAW_COLOUR_IS_TERRITORY_8_26_26.md (12/12). Gates re-aimed: FACTION COLOUR (on the buildings, no outline),
  FACTION TOWNS Q5, THE MAP NEVER WAITS ON THE GLASS W6, A TOWN'S EDGE AND WASD E1's words, WHOSE STREETS S7. Estates and gated
  streets keep their own tile (D1).
- STEP 4 (speed) next: the far painting drawn from halving sizes (VB_MIP), measured before and after.
- NOT MINE, NAMED: WHOSE STREETS P2, THE STREETS JOIN J5, THE MAP STANDS TALLER W1/W3b/W4/C1 are red on plain main bd866a5a4 the same
  hour (run alone in a clean worktree), all on the quarantine list; DERIVED FRESHNESS's alpha drift is WORLD THIRTY-ONE's named one.
