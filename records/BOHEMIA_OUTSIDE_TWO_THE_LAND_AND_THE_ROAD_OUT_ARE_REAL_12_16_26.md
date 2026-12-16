# OUTSIDE TWO: THE LAND AND THE ROAD OUT ARE REAL (12/16/26; ask row 1295; VAMILY rule 664)

THE ASK (the coordinator's rule-664 read of OUTSIDE ONE's own after-pictures of BUILD 12/16f, records/outside_one/03, 07, 10): past the
valley the land draws as big flat blocky squares, a mosaic; the road out is a thin stair-stepped zigzag line, a stick on the ground; the
burn barrel camp's smoke is big grey pixel blobs. Paolo 12/15 on the first version: 'LOOK AT THE STICK FIGUIRE OF THIS FUCKED UP ASS OUT
OF CITY ROAD CLIPPING THROUGH THE MOUNTAIN ITS SO FUCKING UGLYY... SO MUCH FUCKING SLOP'. Kept, never undone: OUTSIDE ONE's carving of the
land to the real roads' grade and its men drawn whole (its gate THE ROAD OUT FOLLOWS THE GROUND, re-aimed only where the drawing moved).

## 1. WHAT I FOUND (his late save, the I-15 north, the US-95 north-west, NV-160, the laptop first, then the phone both ways)
Tool: gates/the_land_and_the_road_out_are_real_gate.js --shots <dir> (the pictures), and a scratch probe that photographed the same spots
250 ms, 1.5 s and 5 s after the camera stopped.
- THE MOSAIC IS A STAND-IN, NOT THE PAINTING. The land past the valley is painted sharp for one camera, off the main thread (vbView), and
  only once the camera has been still a beat: 2.1 to 2.8 s on this box after every pinch, and for the whole of a walk past the ground's
  margin. Until it lands the glass showed the far bake under it, laid unsmoothed at TWO TEXELS A BLOCK: at the laptop's opening zoom a
  texel is 34 points, at the close zoom 78: flat squares of colour. OUTSIDE ONE's pictures 07 and 10 were taken in that gap. On his phone
  the sharp paint is about nine times the pixels of the laptop's: the gap is longer there. SLOP HUNT MAP's rule (nothing stands in on the
  map) and standing screen law 15 (no stand-in while loading) both forbid it.
- AND THE SHARP PAINTING ITSELF WAS A MOSAIC CLOSE IN. Its scrub, stones and grit were cells of a fixed size on the ground (a third and a
  fifth of a block), right at the far stop and flat diamonds 24 to 43 points wide at the close zooms (picture 02 below). Measured: 11
  percent of the land's pixels in a flat patch eight points square on the laptop's close zoom; the stand-in 18 to 54.
- THE ROAD WAS DRAWN BLOCK TO BLOCK. The road out was a stroke from one block's edge to the next: a road at a slant across the square grid
  was a staircase of right angles (90 degrees every half block), with a pale kerb each side; a thin stick at every zoom. The grid is only
  the real road's line put on squares (WORLD's coordinates rasterised a block at a time), so the line itself was there to be had back.
  Also found: short spurs of road two to six blocks long ending in nothing (where two real roads braid, the I-15 and Las Vegas Boulevard
  north of the rim): roads to nowhere, slop list kind 3.
- THE SMOKE: the camps' smoke had two drawings. MARKERS ONE's soft puffs (slices/bohemia_map_markers_real.js) only once the markers'
  sheet was in; until then, and on any glass where it never came, the old column of grey squares (four points a square close in) stood in.
  Picture 03 is that. The soft smoke never needed the sheet.

## 2. WHERE I LOOKED (realism first, rule 556)
- A desert interstate's curves: AASHTO's design tables give a minimum radius of about 1,800 ft (550 m) at 70 mph with 8 percent
  superelevation; in the open desert the I-15 and US-95 run long tangents joined by curves of a mile or more, and bend only through the
  passes (the I-15 through the gap at Apex, NV-160 up to Mountain Springs). At 384 m a block that is a radius of a block and a half or
  more: the smoothing here (a Gaussian a block and a third wide) never bends tighter than that.
- A highway's width: 12-ft lanes, a 10-ft outside shoulder and a 4-ft inside one; a rural divided interstate's median 50 ft and up
  (Interstate standards). On the map's own drawn scale (a block is 96 m drawn, laws/BOHEMIA_ADDENDUM_VALLEY_SCALE_LAW_7_6_26.md) that is
  a divided interstate about 38 m across, a two-lane state route 23 m, a dirt track 11 m; and never thinner than a road can be seen.
- The ground: creosote and bursage scrub grows in patches with bare ground between (a bush a metre or two across, spaced by its roots'
  competition); the right of way either side of a desert highway is graded and cleared of it.
- FINDING THAT PROVED US WRONG: the mosaic was not the painting at all at the zooms he plays; it was the stand-in, and it was on the glass
  every time the camera had moved in the last two seconds. A gate that photographs the map after it settles could never see it.

## 3. BUILD 12/16k: WHAT IS BUILT
- THE LAND NEVER STANDS IN AS BLOCKS (slices/BOHEMIA_CITY_WORLD.html __THE_LAND_NEVER_STANDS_IN_AS_BLOCKS__): (1) the last sharp land
  is kept and laid at the new zoom (the camera's map is a scale and a shift of the old one), smoothed, until the new one lands
  (vbViewScaled); (2) a quick pass lands first, the same land at one sample every two and a half points (a sixth of the work on the
  laptop, a fiftieth on his phone; 260 to 400 ms here against 2.3 to 3.2 s for the sharp one), laid smoothed, then the sharp one replaces
  it (vbViewTick, vbViewLand); (3) where neither covers, the bake is laid smoothed (vbDraw), never as blocks; the far stop's own two-point
  texels stay crisp, the look he liked (rule 104f).
- THE LAND HAS ITS GRAIN AT EVERY ZOOM (vbView __THE_LAND_HAS_ITS_GRAIN_AT_EVERY_ZOOM__): a grain is never wider than about five of the
  glass's points (BF, GF from the zoom; the far stop's sizes kept); the scrub grows in patches; each bush throws its shadow on the side
  away from the sun.
- THE ROAD IS A ROAD (slices/bohemia_region.js __THE_ROAD_IS_A_ROAD__): the road's blocks are joined into whole runs between junctions,
  ends and the rim; at a junction the two runs that go on most nearly straight (same class) are one road; each run is laid at a quarter
  block and smoothed (mirrored through its ends so the rim joins stay put), and a road that meets another is laid onto its line. Drawn as
  a band on the ground at the land's height, as wide as its class's width seen through the camera (a road across the glass wider than one running up it, in five steps; strokes, for the phone, s4b): the ditch's
  shadow, the gravel shoulder, the asphalt; close in the freeway's dirt median, its lane dashes and edge lines, a state route's yellow
  centre dashes, a track's two ruts; lit by its slope; behind a ridge not drawn. Spurs under seven blocks that end in nothing are not drawn
  (the walking grid keeps them). The land is cut along the same line (the carve, with a knight's step so a slant holds its grade, at three quarters of the grade so the last short piece into a junction holds it too); the
  graded verge either side is the land's own colour, cleared of scrub. His feet and his men round him, the cart and every party on a road
  block out there are drawn on the line (R.roadSnap); the camera, the places, the names and the taps are not moved.
- SMOKE IS SMOKE (slices/bohemia_world_state_map.js __SMOKE_IS_SMOKE__): the camps' smoke is the soft smoke at once, pale wood smoke that
  reads over the dark city and the desert alike (slices/bohemia_map_markers_real.js o.light, added); the squares never stand in.
- Old ways, a checker's plants only: window.__LAND_MOSAIC, window.__ROAD_STAIRS, window.__SMOKE_SQUARES.

## 4. MEASURED (his late save; the gate's numbers, three glasses)
- Flat patches four points square in the land past the valley, roads off, the lake out: 0 settled everywhere; at the first look 0 to
  0.0053, and 0.014 once at the farthest zoom on the phone upright (the smoothed bake's even ground while the painter finished the last
  camera's sharp land: soft, no square in it); 9 spots and zooms a glass; the old way planted: 0.10 to 0.72 at the first look.
- The road: 41 to 45 runs, the worst turn in any block 32.5 to 39.2 degrees (the old drawing 90 every half block); the line within 0.75
  of a block of the old block middles; his feet on the line at every spot (0 off).
- The grade along the smoothed line: p95 0.129 a block (the grade 0.13; first cut 0.16 without the knight's step, fixed before shipping).
- The smoke: soft at every camp looked at, 0 squares, with the sheet held back.
- The gate, the finished build: the laptop 11/0, the phone upright 11/0, sideways 11/0; THE ROAD OUT FOLLOWS THE GROUND 12/0 (its grade max 0.146, none over; its band 14 of 14), THE MAP'S MARKERS ARE REAL 11/0.

## 4b. RULE 668 (b): NO BUILD MAKES THE PHONE SLOWER (it landed mid-round; measured before shipping, and it caught my first cut)
Measured at phone speed (pixel ratio 3, the CPU slowed 4x), his late save, out on the I-15 north at the opening zoom: standing, dragged,
a pinch in and out, and after the pinch; this build and main's own code swapped in and out on the same box, alternated.
- MY FIRST CUT WAS SLOWER AND DID NOT SHIP: the road as filled pieces cost 150 to 180 ms a ground paint (the old band 2 to 6); the soft land
  laid at high quality under the sharp land every frame cost a third of a frame; the kept land smoothed through a pinch most of a frame;
  the map dragged at 4.7 frames a second against main's 9.9 and pinched at 2.1 against 2.9 to 6.3.
- FIXED: the road as strokes, one path a class, a light and a slant, runs off the glass skipped (0.4 to 2 ms a ground paint, under the old
  band's 1 to 13); the bake not laid at all under the sharp land, and smoothed (at the cheap quality) only on the glass the sharp land
  does not cover; the kept land laid plainly through a pinch (it is at the glass's own device pixels); the quick pass alone smoothed.
  A frame's repaint, medians of alternated samples in one page: this build 144 ms against the old drawing's 211; a pinch frame 132 against
  157.
- THE WHOLE MAP, alternated runs (the box swings run to run: main's own standing read 8 to 32): this build standing 13 to 38, dragged
  7.6 to 11, pinched 3.4 to 3.8, after the pinch 24 to 44; main standing 9 to 27, dragged 3.2 to 12.9, pinched 2.2 to 5.7, after 14 to 25.
  Within the box's swing on every number and better after a pinch (the sharp land lands faster: the quick pass).
- ONCE, WHEN THE REGION'S LAND LANDS: the road's runs and curves are built in 0.36 s at phone speed (the thinning before them, OUTSIDE
  ONE's, 0.45 s, already there); the land read for the drawing 0.16 to 0.25 s (the old band's own, 0.16 to 0.25).
- The fight is not touched by this build.

## 5. PICTURES LOOKED AT (rule 664(b)), records/outside_two/
- 01_before_the_mosaic_stand_in_nv160_laptop: NV-160 on the laptop 250 ms after the camera stopped, BUILD 12/16h: the stand-in mosaic.
- 02_before_the_stair_road_and_flat_grain_laptop: a road out on the laptop close in, settled, 12/16h: the stair-step road, its pale kerb,
  and the sharp land's flat grain diamonds.
- 03_after_i15_n_one_curve_through_the_gap_laptop: the I-15 north through the gap to Apex at the opening zoom, the road in one curve.
- 04_after_us95_divided_highway_close_laptop: close in on the US-95: a divided highway (median, lanes, edge lines, shoulders), the bend,
  a state route beside it with its yellow dashes, his men on the road.
- 05_after_first_look_land_only_never_squares_laptop: the first look at a new zoom (roads off, the land alone): soft land, no square.
- 06_after_i15_n_through_the_gap_upright, 07_after_nv160_close_upright: the phone upright, the opening zoom and close in.
- 08_after_us95_sideways: the phone sideways, the US-95 and a state route bending through the ranges.
- 09_after_camp_smoke_soft_laptop: THE GENERATOR CAMP's smoke on the laptop: a soft wisp off the fire, darker low, paler high.
Against the ten kinds: K3 (a road to nowhere, the spurs) gone where looked; K4 (the smoke's ghost blocks) gone; K8 crammed: no; K10 choppy:
the land no longer pops from squares to sharp, it sharpens from soft. STILL SEEN, NOT MINE OR NOT THIS ROUND, named: the quick pass is soft for a third of a
second; a road can stop half a block short of the valley's rim where the rim's rock is read as standing in front of it (OUTSIDE ONE's
ridge test, kept); a far mountain's snow crests draw as pale streaks (the painter's crest colour); the region's places' own pieces (APEX's power
plant) carry short straight access roads of their own.

## 6. GATE
gates/the_land_and_the_road_out_are_real_gate.js THE LAND AND THE ROAD OUT ARE REAL: L1, L2, R1 to R4, S1, E1 and the planted reds P1
(__LAND_MOSAIC), P2 (__ROAD_STAIRS), P3 (__SMOKE_SQUARES), each red. 11/0 on all three glasses (the phone upright, sideways, the laptop), the finished build.
Re-aimed, not undone: THE ROAD OUT FOLLOWS THE GROUND's R2 samples the asphalt beside a curved road's middle line (a freeway's median and
a route's centre dashes run down the middle), and a dirt road is read with the tracks (it is drawn as packed dirt, not asphalt); THE MAP'S MARKERS ARE REAL's M3b reads the camps' smoke through RM.smoke as before.
