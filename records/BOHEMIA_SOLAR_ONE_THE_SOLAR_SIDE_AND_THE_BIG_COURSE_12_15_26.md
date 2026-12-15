# SOLAR ONE: THE SOLAR SIDE AND THE ONE BIG COURSE (12/15/26)

VAMILY rules 647 (THE SOLAR SIDE) and 650 (ONE BIG GOLF COURSE); ask rows 1183 and 1188. Lane SOLAR ONE.
BUILD 12/15g - THE SOLAR SIDE AND THE LAKE COURSE. TAB: RUN (the map: pull out, look south-east of the city; the course by LAKE BOHEMIA).

## 1. HIS WORDS
- 1183: 'in the map generation, there's a complete misunderstanding. So basically, one side of the, like, of Vegas is going to be,
  like, all solar panels. Like, that's what Elon Musk was talking about... And, like, Bohemia is, like, on the border of that... I want
  to see way more flat land on the side of the map that the solar panels are on... make the solar panels look good when it's on the map
  any way you got to... realistic and, like, maybe a couple don't work, but, like, a lot still do... a huge important thing to Bohemia,
  as is Lake Mead type shit... more main quest shit'
- 1188: 'I want to see like one big golf course on the map, bro. That was huge. I haven't seen that.'

## 2. MEASURED BEFORE (his late save: day 52, 44,000 batteries, the demo, phone upright; records/target/solar1/BEFORE_*)
- The land past the valley is painted by the map's own painter (vbCore in slices/BOHEMIA_CITY_WORLD.html) from basin-and-range
  NOISE: ridges on every side, right up to the city's south edge. The real land the party walks on (engine/BOHEMIA_REGION_LAND.json,
  WORLD's) is a different thing, and only its LAKE had ever been handed to the painter.
- 'ELDORADO SOLAR' was a word over plain grey painted desert. The real land under it carried a 190-block blob of panels ('p') that
  nobody drew, 227 'p' blocks in the whole region.
- Inside the valley the generator's solar is a strip four blocks deep along the NORTH rim (x 7 to 88), 301 blocks, and the dam and
  lake cluster sits on the opposite border ('on the SOLAR-OPPOSITE border', layoutFromSeed): the misunderstanding he means. On the map
  it reads as nothing.
- Golf: the valley's canon (Paolo 7/5, FOOD OVER BMX and THE GOLF DECAY LAW) plowed every dead course into farms and kept ONE
  operational. On his seed that one is a 2-block speck with the street grid punched through it. Nobody can find it.

## 3. RESEARCH FIRST (rule 556), BOTH ANGLES
The real world (sources found by search; this box blocks most direct page fetches, so a few numbers are marked verify):
- THE ELDORADO VALLEY, south-west of Boulder City: Copper Mountain Solar 1 to 5 (about 802 MWac on about 4,000 acres; CM1 48 MW in
  2010, then the largest PV plant in the US; CM3 250 MWac on 1,400 acres, fixed tilt; CM4 single-axis trackers, north-south rows),
  Boulder Solar I and II (150 MWac, about 900 acres, trackers), Techren 1 to 5 (about 400 MWac), Nevada Solar One (64 MW of parabolic
  troughs, 2007). The substations: SCE Eldorado, LADWP McCullough and Marketplace in one 500 kV complex about 10 miles south-west of
  Boulder City (Path 62); a 220 kV line from Ivanpah added 2013. Boulder City bought the 107,500-acre Eldorado Valley Transfer Area in
  1995 (86,423 acres a tortoise easement); FY25 it leased 11,765 acres, about 2,130 MW. Sources: wikipedia Copper_Mountain_Solar_Facility;
  pv-magazine 2010/12/02; sempra.com copper-mountain-solar-4; wikiwand Boulder_Solar, Techren_Solar_Project; acciona Nevada Solar One;
  wikipedia Path_62; sce.com eldorado-ivanpah; files.clarkcountynv.gov 1995 bcce easement; bcnv.org Energy-Revenues-Brochure-FY25.
- NORTH-EAST: the Dry Lake solar zone at Apex (about 5,700 acres, verify; Harry Allen 100 MWac; Dry Lake East 200 MW) and Gemini near
  Moapa (690 MWac on about 7,100 BLM acres, 1.8 M panels). Sources: doi.gov press releases; blm.gov; powermag.com.
- MUSK, National Governors Association, July 15 2017: 'a fairly small corner of Nevada or Texas or Utah... about 100 miles by 100
  miles of solar panels' to power the US, batteries '1 mile by 1 mile'. Source: futurism.com.
- RACKING: fixed tilt faces south, 76% of US fixed-tilt at 20 to 30 degrees (eia.gov 37372); single-axis trackers rotate east-west on
  north-south rows, 92 to 99% of new US builds (LBNL 2026 utility-scale slides). Land: about 5 acres a MW (NREL 67180).
- UNMAINTAINED: soiling about 0.2% a day in the south-west (escholarship), 5 to 20% in long dry spells, dew cements dust (NREL);
  hail cracked Fighting Jays in 2024 (pv-tech); trackers stuck flat gallop in wind; cable and panel theft at unguarded farms
  (UK 750 km in 8 months of 2024, Germany 50 km from one 11 MW farm in 2025, Chile 2026). That is the wear on the map: dust, cracks,
  rows down, rows taken, the two nearest the city stripped.
- GOLF: the real valley let its courses go (Badlands 2016, Silverstone 2015, Black Mountain 2017; the sources tie them to money and
  housing, and the water rules make it final: AB 356 bans Colorado River water on nonfunctional turf from 2027; the golf water budget
  cut from 6.3 to 4.0 acre-feet an acre in 2024; 900+ acres of turf removed). The median 18-hole course is 146 acres (27 fairway,
  49 rough, 3.3 greens), fairways 25 to 65 yards wide (gcmonline; msu.edu).
The best games ever made:
- [bb world map] Battle Brothers draws its world new each campaign; the ground is tiles and the detail (trees) are objects laid over
  them; steppe is its fastest open ground (1.0), tundra and badlands 0.9, desert 0.75, forest and hills 0.65, hills see 1.25 farther
  (fan wiki). OUR TAKE: the solar side is our steppe: the widest flat ground on the map, fast to cross, and what makes it a place is
  the objects on it (the plants, the yards, the towers), never a texture.
- THE FINDING THAT PROVES US WRONG: the map's own painter had never been told where the land is. Every 'make the map look real' round
  painted noise beside a real dataset; the solar side was in the data (190 blocks) and the picture said hills.

## 4. WHICH SIDE, AND WHY (rule 647(a))
SOUTH-EAST: the Eldorado Valley. Measured on the real land: open desert at x 85 to 118, y 100 to 175 between the McCullough Range
(x 50 to 90) and the Eldorado Mountains (x 122+), the dry lake in the middle, Boulder City at its north-east corner, Railroad Pass
and the road to Lake Mead and the dam beside it. The north-east is the Apex industrial park, the landfill and the Muddy Mountains.
The McCullough's north half is the only thing between the valley's south edge and the sea, so it goes flat (his 'way more flat land'),
and its south tail stays as the sea's south-west shore.

## 5. WHAT IS BUILT
THE LAND (tools/bohemia_world_region.py solar_side, golf_course; engine/BOHEMIA_REGION_LAND.json solarSide, golfCourse):
- THE LOBE: 5,268 flat blocks (777 km2 of real ground) south of the valley, its north edge the valley's south edge; 1,650 blocks of
  hills and peaks made flat; a ragged edge two blocks deep.
- THE FIELD: 48 fenced plants (the bands 5 to 9 blocks deep, the plants 6 to 13 wide: Copper Mountain 3 is about 7 x 6), 2,667 panel
  blocks (about 96,000 acres: Boulder City's whole transfer area; about 19 GW at 5 acres a MW). A block of open desert between
  neighbours (the service road and the line corridor); never on a road, a wash, the dry lake, a place, the spine or a trunk's corridor.
  9 plants are trackers (north-south rows), the rest fixed racks (east-west rows tilted south). Worn: 4 in 5 plants worn under a third
  (94%); the nearer the city the more taken; the two nearest STRIPPED (the glass gone, the posts left standing in their rows).
- THE HUB: the collector yard (Eldorado, McCullough and Marketplace in one fence) at the real spot; THE SPINE north-south through the
  field; a FEEDER along the gap north of every band; every plant's substation on its north fence with its drop to the feeder; FOUR
  TRUNKS out: two 500 kV into the city's south edge, one north-east past Boulder City to the dam, one 220 kV south-west to Ivanpah.
- THE ELDORADO SOLAR office: its 3 x 3 yard in the field (the place stands on the plant it names).
THE PAINTER (slices/BOHEMIA_CITY_WORLD.html __THE_SOLAR_SIDE__, __THE_ONE_BIG_COURSE__; slices/bohemia_region.js hands both in
beside the lake; engine/bohemia_region_land.js solarSide(compass), golfCourse(compass), x mirrored by the compass):
- The bake carves the lobe and the course flat (a soft four-block shore up into the ranges) and paints each plant its mean colour; a
  range's name never sits on the flat (BLACK MOUNTAINS walks out past the sea to the hills beyond it).
- The sharp view, one sample a phone pixel: rows tilted south (the sky in the glass at the high edge, the frame, the shadow), trackers
  frozen at their own angles, the module seams close up, a gravel road inside every fence and every two blocks, a concrete pad and its
  inverter at the crossings, the chain-link fence with its posts, the substation yard (transformers in rows, the control house), the
  collector yard's bays, feeders along the gaps, the trunks on lattice towers that STAND UP (lift in the marcher), the wires.
- Detail by the phone's own pixels a block (ppb): the plant's mean far out, the roads and the fence from a few pixels a block, the
  rows from about twelve; a row smaller than a pixel is averaged, never shimmering.
- COST, MEASURED (the sharp view in its worker, phone upright, the same spot): before 2.3 s and 5.1 s (mid-close, near), after 3.2 s
  and 6.7 s; per sample the same as before (0.75 against 0.76 microseconds at the near stop); the rest is more ground showing where
  the hills used to hide it (6.8 M samples to 8.9 M). Off the main thread.

## 6. THE ONE BIG COURSE (rule 650)
WHICH AND WHY: KEPT GREEN. The valley's canon kept exactly one course operational and asked '[PENDING: does someone powerful keep it]';
realism says a green course in 2050 needs its OWN water; the one water in the region nobody else can touch is the made lake behind
its earthen dam (LAKE BOHEMIA, the real Lake Las Vegas: a private lake whose resorts' courses were watered from it). So THE LAKE
COURSE is kept green by whoever holds that lake, beside a city that rations what it drinks. That is the morbid part, and the map says
it in colour, never in words (the data's keptWhy is the only sentence, for the machine).
WHAT: 18 holes, par 72 (four par 3s, four par 5s), routed in six lanes of three the way the desert courses are (a lane out, a lane
back), 13 x 14 blocks at the map's drawn scale (a par 4 is 3.7 blocks, 355 m): 171 blocks of golf ground, the size of many city
blocks; 43 bunkers, 4 ponds, the cart path down every hole and across the turns, 127 trees in clumps between the lanes, the clubhouse
and its FULL pool, the car park WITH THE MEMBERS' CARS IN IT, the driving range. The Las Vegas Wash keeps its channel through the
course (the rain raft rides it). Painted from its geometry, every edge smoothed by the phone's own pixel: the rough browning in
patches where the heads do not reach, the fairways mown in stripes with their doglegs, the greens with their collar and the pin,
bunkers and ponds as blobs, the oleander hedge on the property line.
WHERE: by LAKE BOHEMIA, 4 blocks off the valley's east rim (seen from the city at the opening zoom on the laptop).
LEFT AS IT IS: the valley's own 2-block operational course (golfOp) still stands, because a fight board's template deals on golf
cells; plowing it is the canon's question and touches another lane's boards (routed below).

## 7. ANALOG HORROR, AT THE SOURCE
The sea is the value doing the work, the hue a ghost (navy glass under the dust, the land's own ruined greys); most rows clean and
generating while the world is dead; the wrong thing is the two plants nearest the city, stripped: a field of posts in the order the
panels stood, like markers. The course is the one green thing in a grey valley and a little too green; the members' cars are parked.

## 8. WHAT A QUEST WILL NEED (rule 647(d); NOTHING OF IT IS BUILT)
- WHO HOLDS IT: a faction or a power for the field and one for the collector yard (FACTIONS); the hub is the valve on the city's
  power, the trunks are the city's south-edge supply.
- BATTERIES ARE THE MONEY (9/4): a plant charges batteries; the quest's economy needs a rate a plant, a yard's cut, and what a cut
  line does to a district's lights (ECONOMY, WORLD: the valley's night lights already read power by owner).
- GROUND TO FIGHT ON: the field's blocks deal the DESERT board today (records/target/bb/wild_ground.json maps pass 0 to desert);
  a 'solar' wild board exists in the list (rule 637); route ELDORADO SOLAR and the field's cells to it, and a yard board for the hub
  (WILD, COMBAT TWO).
- PLACES: ELDORADO SOLAR is already a fortress fight place in the field; the collector yard and a stripped plant are candidates for
  their own (a scavenge ground: SCAVENGE).
- THE COURSE: who holds the lake (FACTIONS); the course as a place on its own or LAKE BOHEMIA's ground (WORLD); what the members do
  when the city comes to the fence.

## 9. CHECKED
- Gate THE SOLAR SIDE (gates/the_solar_side_gate.js, in the suite): 38/0; its mutations each red; SOLAR_ONE_PLANT=1 (the hills put
  back on the side) red. It runs the painter's own functions out of the page on both compasses.
- Pictures from his late save (records/target/solar1/): phone upright far, mid, close and near for the field and for the course;
  sideways close on the field; the 1920 x 1080 laptop at its opening zoom (the sea lower left, the course top left by the lake) and
  the whole valley. On the laptop my scripted zoom set the camera but the frame did not follow it (the shot stayed at the whole
  valley); his own wheel and pinch are not that path; named for the next round, not hidden.
- Region gates on the new land: REGION LAND 61/0 (the generator writes the same bytes), THE DISTRICTS JOIN 29/0, REGION BASES 365/0,
  OVER THE MOUNTAIN 7/0, THE FREEWAY IS ONE ROAD 31/0, THE REAL CORNER 16/0, THE MISSING REAL PLACES 16/0, A PLACE IS NAMED ONCE 7/0,
  SEVEN MAGIC MOUNTAINS 11/0, THE ONE RULER 33/0, THE NEWS DOWN THE ROAD 28/0, THE WATER FARE 7/0. RED AND RED BEFORE ME: THE REGION
  IS BATTLE BROTHERS' SIZE 7/2 (R4, R5, the same on the old land), IT IS CALLED BOHEMIA J (other files; my one 'Las Vegas' in the data
  was reworded and the land is off its list), THE RAIN RAFT 14/2 (L5, L7: the town does not open after a landing; the same 14/2 on
  the old files), THE FAR END AT THE PHONE'S PIXELS D0 (the same on the old files), THE VALLEY HAS AN EDGE E13 ONE LIGHT (north rim,
  0.688 on the old files too), DERIVED FRESHNESS (the alpha re-derives +1/-3 on clean main, +2/-4 here: the stamp).
- FOUND AND FIXED BEFORE SHIP: THE VALLEY HAS AN EDGE E4 went red (BLACK MOUNTAINS missing): the first cut dropped a range's name that
  sat on the flattened side; now the name walks out the way it faces, past the flat, to the hills still there (E4 green, 8 names).
  And a plain % on a negative block (a mirrored map's west) broke the module seams and fence posts there: every fraction is vbFr now.

## 10. NEXT
1. THE VALLEY'S NORTH STRIP: the generator's 4-row solar strip on the north rim still shows on the laptop and fights 'one side';
   shrink it to the north-east quarter (the real Apex and Dry Lake fields) or give it back to the desert, measured against his save.
2. The laptop zoom path for the eyes tool (WIDE ONE's camera), so the field and the course are pictured close on the 1920 x 1080.
3. Night: the substations' one lamp, the course's sprinklers in the dark (the city's light pass does not reach the region).
4. The clubhouse stands up (a lifted block like the towers), the ELDORADO SOLAR yard drawn as the plant's office.

## ROUTED
- WILD / COMBAT TWO: the solar side's blocks and ELDORADO SOLAR fight on the 'solar' wild board, the hub on a yard board (section 8).
- FACTIONS: who holds the field, the yard and the lake (section 8). ECONOMY: a plant's battery rate.
- WORLD: the valley's golfOp (the canon's last course) plowed or kept, now that the one big course is the lake's.
- [bb ...] the steppe as the model for the flat side (section 3).
