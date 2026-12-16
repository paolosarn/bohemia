# OUTSIDE ONE: THE ROAD OUT FOLLOWS THE GROUND (12/15/26; ask row 1236; VAMILY rule 664)

PAOLO 12/15, his screen records/paolo_screens/PAOLO_THE_ROAD_THROUGH_THE_MOUNTAIN_12_15_26.png:
'BRO LIKE LOOK AT THE STICK FIGUIRE OF THIS FUCKED UP ASS OUT OF CITY ROAD CLIPPING THROUGH THE MOUNTAIN ITS SO FUCKING UGLYY!!!!!!!!!! SO MUCH FUCKING SLOP'.
His screen: past the valley, a flat dark road strip with a pale kerb pasted straight over a 3-D mountain, and his men and carts drawn
as thin see-through outlines. Slop list kinds K3 (a road through a mountain, a thing that cannot be) and K4 (stick-figure people).

MINE (the coordinator's brief): the roads outside the city and how the party is drawn outside the city. NOT MINE, left alone: the map's
markers (MARKERS ONE), the map's wider slop sweep (SLOP HUNT MAP, its scorecard read before each push), the cart and its pusher's
rules (CART TWO, on main), the map's drawing cost (SPEED ONE), motion (SMOOTH ONE and TWO).

## 1. WHAT I FOUND (measured from his late save, the fog on, the valley crossed, the party put down on the roads out)
Tool: tools/bohemia_outside_one_eyes.js <profile> <outdir> [spots] [zooms]: his late save, out of the town by the phone's LEAVE key,
the party put down on every pass the roads out cut through the valley's rim mountain and on the road-out blocks with the most painted
mountain round them, a picture at each zoom.
- THE OUTLINES ARE THE MAP'S DEPTH GHOST. Every walker on the map is drawn in depth with the painting (__YOU_WALK_BEHIND_IT__, RUN
  10/25, rule 196(b)): where the painting says what is painted at a pixel stands nearer the camera than his feet, that pixel of him is
  cut, and when most of a man is cut his outline shows instead (MAP_DEPTH.ghost, the coordinator's default, 'his to kill'). On the
  passes this was the rim's own rock: the roads out are joined to the valley's streets through the rim (__THE_PASSES__, WORLD 11/2),
  which turns the rim's mountain blocks on the way into road blocks, painted flat at street level, while the mountain blocks beside
  them keep the rim's height and stand up in front of the road. So the man on the road was 'behind' the mountain: cut or outlined.
  Before: 3 of 9 pictures upright with an outline, two men of four outlined on the NV-147 pass (picture 01), the man at the cart an
  outline on the US-95 pass (picture 02).
- THE ROAD STRIP IS DRAWN FLAT. Two pieces: inside the valley's box, the pass blocks' street band (__THE_STREETS_JOIN__) is drawn at
  street level over the painting, where the rim's rock stands over it; outside, the real roads out (engine/BOHEMIA_REGION_LAND.json,
  the I-15, the 95, the 93, NV-160, NV-159, NV-157, NV-147...) are drawn by slices/bohemia_region.js R.drawRoads as a flat dark band at
  height 0 over the land painting, whose mountains are the painter's own (vbCore's basin-and-range noise) and know nothing of the real
  roads: 1,173 to 1,243 of about 3,300 road-out blocks (three valleys) have more than three blocks of painted mountain within two
  blocks. The painter also carves ITS OWN made-up roads out of the land (from where the valley's freeways meet its edge, wiggling out),
  which are not the real ones.
- AT EVERY ZOOM: the outline came at every zoom where the valley's painting is drawn (the far stop to the near stop); out on the
  region (no painting depth past the rim) the men were drawn whole but floated flat over the land's relief.

## 2. BUILD 12/15zv: HIS MEN WHOLE ON THE ROAD OUT (the party first, as asked)
- slices/BOHEMIA_CITY_WORLD.html, vbCityCore (the valley's painter, every piece of it: the whole painting, its quarters, the close
  tiles and the region places' patches) __THE_LAND_NEVER_HIDES_HIS_MEN__: a pixel owned by the ground he walks on (a mountain texel,
  a texel of open ground, anything on a rim mountain block such as a dirt track over it) says it stands AT its ground, never toward
  the camera, so it never cuts a man and never draws him as his outline. Built things still do: a house, a tower, the freeway deck in
  front of his legs (rule 196(b), 'behind the buildings... or behind the freeway').
- The old way, a checker's plant: window.__TERRAIN_HIDES_THE_PARTY (it rides the painting's key, so the painting bakes again).
- Measured after, his late save: 0 outlines and 0 cut pieces of his party in 27 pictures on the six rim passes and three roads out at
  three zooms (51 with the old way planted); 0 pixels of mountain standing in front of a man in the painting (281,131 the old way).
- PICTURES LOOKED AT (rule 664(b)), records/outside_one/: 01 and 02 before (upright, outlines on the NV-147 and US-95 passes); 03
  after upright (US-95 pass, four men and the man at the cart whole, colour and shadow), 04 after sideways (I-15 N pass), 05 after on
  the laptop (US-95 pass at a mid zoom). Against the ten kinds: K4 gone on all three glasses. STILL THERE, NOT YET FIXED, NAMED: K3,
  the road band flat over the rim and over the land's mountains (pictures 03 to 05), the next build; and on the I-15 N pass a road two
  blocks wide drawn as a ladder of diamonds (picture 04), the same next build.
- Gate: gates/the_road_out_follows_the_ground_gate.js THE ROAD OUT FOLLOWS THE GROUND 6/0 on the phone upright (P1 planted red).

## 3. BUILD 12/16f: THE ROAD OUT FOLLOWS THE GROUND

### 3a. Where I looked (realism first, rule 556)
- How the real roads leave the Las Vegas valley: through gaps and passes, never over the tops. US-93 / I-11 crosses the River
  Mountains at Railroad Pass, about 2,358 to 2,387 ft (Wikipedia 'Railroad Pass (Nevada)'; AARoads 'I-11/U.S. 93-95 North'; NDOT's
  map, El 2373): a low saddle a few hundred feet over the valley floor. NV-160 climbs the Spring Mountains to Mountain Springs Summit,
  about 5,490 to 5,502 ft (Wikipedia 'Mountain Springs Summit'; NDOT's map table, 5502; TopoZone): a real climb of some 3,000 ft. The
  I-15 north and south and US-95 north-west leave over open fans and gaps.
- How steep a highway climbs: an interstate holds to about 6 percent in mountainous country (5 at the faster design speeds), more
  only by a design exception (WSDOT's design manual table for Interstate and full access control; the Interstate standards
  summaries; FHWA's design-exception guidance). Steeper than that, real roads go round, switch back or cut.
- This painting's vertical: Mt Charleston stands about 16 blocks of lift over the valley in the painter, its real relief about
  2,930 m, and a block is 384 m of ground (laws/BOHEMIA_ADDENDUM_VALLEY_SCALE_LAW_7_6_26.md): about 2.1 times the real vertical. So 6
  percent is 0.13 a block on the painting; a dirt track is let climb 0.22.
- FINDING THAT PROVED US WRONG: the painter's ranges were made-up noise that knew nothing of the real roads, and it carved its OWN
  made-up roads out (wiggling from where the valley's freeways meet its edge), so the painting had passes where no road runs and
  mountains where the real roads do.

### 3b. What is built
- THE LAND IS CUT TO THE REAL ROADS (slices/BOHEMIA_CITY_WORLD.html vbRoadCarve, __THE_ROAD_OUT_FOLLOWS_THE_GROUND__): the real roads out
  (slices/bohemia_region.js R.roadsOutInput: every drawn link, the tracks to the places off a road, the places) go to the land's painter;
  each road block's height is the lowest the land under it allows that never climbs or falls faster than its grade (a shortest path
  from every block's own, the valley's edge on the flat); the land is cut down to it with banks of 0.42 a block (under the camera's own
  0.5, so a bank never stands up as a wall in front of the road: the cut is a saddle, a pass) and filled up to it close to the road where
  it dips (an embankment, never a valley raised); the bed flat across; each place out there on a flat pad at its own ground's height
  (the Mt Charleston lodge stays up its mountain). The painter's made-up roads out are named still (the shields) but never carved.
- THE BAND STANDS ON THE GROUND (slices/bohemia_region.js R.drawRoads): every piece of the road out is drawn at the land's height where
  it runs (one formula, vbLandHt, for the sharp painting, his feet and the band), lit by the slope it climbs in the painting's own
  banded light, and a piece the land in front of it (or the valley's rim) rises over is not drawn: it is behind the hill. The bed under
  it in the sharp painting is the road's, lit the same way.
- ONE LINE DOWN A WIDE ROAD: where the region's road is two or three blocks wide (the I-15 north of the rim, the interchanges) the band is
  drawn down its middle line (the road thinned for the drawing, never for the walking), not as a ladder of diamonds: one-block holes
  where two roads braid a block apart (the I-15 and the old Las Vegas Boulevard north of the rim) filled first, then blocks peeled from
  each side while the road stays joined the same way, then the stubs of two blocks or less the peeling leaves cut back (a real dead end
  is longer; a place's block always stays). Measured north of the rim on the laptop: a braid of diamonds before, one staircase line
  after (123 blocks peeled, 9 stubs cut on that valley).
- THE RIM OPENS AT ITS PASSES (vbRimCapValley): the valley's rim mountain falls toward every pass block a road out cuts through it, on the
  same 0.42 bank: the road through the rim runs in a gap, the whole painting and every close tile alike.
- HE STANDS ON THE LAND OUT THERE (mapStandLift): past the valley his men, the cart and every walker stand at the land's height as it is
  drawn (the road's bed on its grade, the open ground), the lake flat; and each place's picture stands on its pad.
- Old ways, a checker's plants: window.__ROADS_FLAT_OVER_THE_LAND (nothing cut, the band flat at 0), window.__RIM_PASS_WALLS, and
  window.__ROAD_LADDERS (the ladder drawing).

### 3c. Measured (his late save)
- Along every drawn piece of road out (4,562 pieces): the land under the road never rises faster than 0.13 a block (the grade), p95 0.13;
  the old way: p95 1.17, worst 2.79, 1,799 pieces over the grade.
- The carve: 3,869 road blocks, the deepest cut 12.6 blocks (a range a road goes through), the highest fill 3.3 (close to the road only).
- The rim: 297 rim blocks near 56 pass blocks, none over the pass's bank (199 the old way, worst 2.9 blocks over).
- The sharp land past the valley paints faster than before (1.3 to 1.5 s against 2.0 s on this box: the road beds skip the rock's noise).
- What it costs: the road band 0.6 ms a ground paint (0.3 before; the ground is painted once and slid), plus 33 ms once when a new land
  lands (which pieces stand behind a ridge). OTHER GATES READ ON THIS TREE AND ON MAIN'S OWN CODE, side by side: OVER THE MOUNTAIN 7/0;
  NOTHING STANDS IN ON THE MAP 10/0; THE RAIN RAFT 14/2 on both (L5, L7 red on main without this too); THE MAP CROSSES WITHOUT PAINTING
  ITSELF AGAIN 4/1 on both (R3, this box draws in software: 483 ms median here, 417 on main, the same red, noise between runs).
- A bug of my own on the way, found by measuring before shipping: the first carve read each block's height back from a 32-bit store
  against the search's 64-bit value and skipped almost every block it lowered (420 pieces still jumping up to 6 blocks); fixed, then
  0 over the grade.

### 3d. Switchbacks: not built, and why
A switchback is a road whose path zigzags up a slope too steep for its grade. The real roads' paths are real (WORLD's coordinates) and
the party walks them on the pass grid; turning them into zigzags would move the real roads and the travel times. Our ranges are the
painter's own, so the honest fix is the other way round: the land gets its passes where the real roads are (what is built). A track
that a future lane lays up a real steep face is where a switchback belongs.

### 3e. Pictures looked at (rule 664(b)), records/outside_one/
- Before: his screen; 03 to 05 (after the men's fix, before this: the band flat over the rim and the land's ranges, the ladder of diamonds
  on the I-15 N pass sideways, picture 04).
- After: 07 upright (roads out on the land, his men whole); 08 sideways (the I-15 north out of the rim's gap); 09 laptop (the I-15 north
  as one line through the gap in the range to Apex, the rim open beside it); 10 laptop (a road out on the land). 45 pictures in all
  (three glasses, five spots, three zooms), 0 outlines.
- Against the ten kinds: K3 (a road through a mountain) gone where looked; K4 (stick figures) gone; K8 (the ladder of diamonds) gone.
  STILL SEEN, NOT MINE OR NOT THIS ROUND, named: the land past the valley shows the far painting's coarse diamonds for a second or two
  after the camera stops before the sharp one lands (the map's drawing, SPEED's / the map's lanes); a diagonal road out on a square grid
  reads as a fine zigzag close in (the band's old staircase drawing; smoothing it is the next step of this lane if he calls it).

## 4. GATE
gates/the_road_out_follows_the_ground_gate.js THE ROAD OUT FOLLOWS THE GROUND 12/0 on the phone upright: O1, O2, R1 to R4, and the planted
reds P1 (__TERRAIN_HIDES_THE_PARTY: O1, O2), P2 (__ROADS_FLAT_OVER_THE_LAND: R1, R2), P3 (__RIM_PASS_WALLS: R3), each red.
