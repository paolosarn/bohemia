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

## 3. NEXT: THE ROADS FOLLOW THE GROUND (in flight)
The plan, realism first: the real roads out of the Las Vegas valley leave through gaps and passes, and the painted land must have its
passes where the real roads are: the land cut down to the road's own grade (a cut, a saddle through the range where the road crosses
it, an embankment where it dips), the road drawn at the land's height under the land's light, hidden behind a ridge in front of it, the
valley's rim opened at its passes, the painter's made-up roads out dropped where the real ones are known. Section 4 will carry the
research and the numbers when it ships.
