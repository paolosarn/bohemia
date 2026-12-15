# MARKERS ONE: THE MAP'S MARKERS ARE REAL (12/15/26; ask row 1229; standing screen laws 13 and 15; COLOUR IS TERRITORY; VAMILY rule 664)

PAOLO 12/15, over his screen of the map with six markers circled in red (records/paolo_screens/PAOLO_THE_SLOP_MAP_MARKERS_12_15_26.png):
'LOOK BROT THESE FUCKING SLOP LOGOS I COLORED IN RED ARE SO DOGSHIT MAN COME THE FUCK ON'.

THE MAP'S MARKERS ARE MINE (this lane's). SLOP HUNT MAP sweeps the rest of the map and routed the markers, flags and skulls here
(records/BOHEMIA_SLOP_HUNT_MAP_12_15_26.md, ROUTED). Nothing of SLOP HUNT MAP's, SPEED ONE's, CART TWO's or SMOOTH ONE/TWO's was undone:
this lane touched only the marker painters named below and added its own files.

## 1. WHAT THE MAP DREW (found and pictured from his late save with a world code, records/target/markers_one/eyes/before_after_laptop_tw40.webp, left)

| his circle | what it was | where it was painted |
|---|---|---|
| a flat brown slab with a yellow glow by the hills | a beast's lair at the mountain's foot: a rust slab 10 x 3 pixels and four bone-white pixels (the glow, his sight's edge on the hill) | slices/bohemia_world_state_map.js wreck(), slices/bohemia_wild_bands.js drawHome (beasts) |
| an orange-and-white striped bar on the freeway | a shut road, A BARRICADE / A CHECKPOINT: one row of orange and cream pixels over a row of sand | bohemia_world_state_map.js roadblock('barricade') |
| a yellow flag on a pole with a small orange tent | a wild home, THE KIDS' camp: a grey triangle, a square of the flag colour, an orange square for a fire, a black stick and a rectangle | bohemia_wild_bands.js drawHome (camp) |
| a brown bus-like slab | a lair again (THE DRAGGED BUS, BONE WASH): the same rust slab | wreck() |
| a red flag on a pole with a tiny orange mark | THE ROAD CREWS' camp | drawHome (camp) |
| a blue flag on a pole with a tiny yellow mark | THE WATER PEOPLE's camp (yellow: the fire's night colour) | drawHome (camp) |

EVERY MARKER KIND THE MAP DRAWS, with what it was (all fillRect squares except where said):
- the valley's own places (WORLD 7, bohemia_world_state_map.js): CAMP (a dithered smoke column, a 2 x 1 fire square), LAIR (the rust slab),
  RUIN (a column of pixels), LEGEND (a pixel mast and a red pixel), ROAD BLOCKS on the freeway (TRUCK a cream slab, OVERPASS grey dashes,
  BARRICADE the striped bar), the shut PASSES out of the valley (SLIDE a sand triangle, CHECKPOINT the striped bar).
- the wild's homes (WORLD 31, bohemia_wild_bands.js): CAMP (the triangle, the squares, the stick flag), ROBOT YARD (two grey rectangles
  and a lamp pixel, the stick flag), BEAST LAIR (the rust slab, a bare stick); a beaten band's CART (the wagon, already 3-D).
- every FLAG on the map (mapFlagDraw, BOHEMIA_CITY_WORLD.html): a 1.3-px stick and an 11 x 7 rectangle with a fold line: a band at rest,
  a gang post's colours, the client's colours at a town's gate, the job's red flag where its band is out of sight.
- NOT YET TOUCHED, NEXT BUILD (still this lane's): the SKULLS over every band (a pixel glyph: information, so it goes into the map's
  own label style), the gang posts' and tolls' barrier kit, a town under siege's camp (bohemia_crisis.js), a boss's place from afar
  (bohemia_bosses.js: THE TAP's tent), his pins and crosses (bohemia_his_map.js), a job's packs and camp (bohemia_job_kinds.js), the
  graves and the carcass.

## 2. WHAT THEY ARE NOW (BUILD 12/15zq)

REAL THINGS, modelled in Blender (tools/bohemia_markers_one_the_map_markers_are_real_12_15_26.py, bpy 4.2 in a python3.11 venv) and
rendered through the master rig's sun, film and wear at the source (tools/bohemia_direction_master_rig.py light_and_film, source_pass,
dent_pass, imported untouched; NEON ONE's kit for the parts), at THE MAP'S OWN CAMERA: orthographic, 30 degrees above the ground, the
ground's grid turned 45 so its two axes run down-right and down-left two across to one down exactly as iso() draws the map, heights
stretched 1/sin(60) so a metre up is the same pixels as a metre across (the map's people's proportion). Each with its contact shadow
caught on the ground (the rig's 0.42), its edge on or off (no blur), the ring one step darker. ONE FAMILY, ONE RULER: half of true
size beside his men, drawn with the men's ruler (the wagon's: 98 art px a man), so they grow and shrink with the people at every zoom.
One sheet, slices/map_markers/real/markers.webp (1024 x 788, 17 pictures, 0.3 MB) and its tint layer.

- BARRICADE (across a road, both ways the grid runs): three water-filled jersey barriers, one painted white, a chip out of one; a
  sawhorse with its reflective stripes gone grey; sandbags at both ends; a burn drum (its fire drawn live); a shop mannequin in a hard
  hat and a vest stood up behind the line, the guard nobody is.
- TRUCK (both ways): a box truck on its side across the lanes, its fleet stripe faded, its axles in the air, the rear door torn open and
  the pallets out on the road; the cab twisted off the hitch nose-first into the lane, one headlight gone, glass on the road.
- OVERPASS (both ways): the deck broken in two, one half flat on the road, the other leaning off its pier, parapets, the lane paint,
  rebar out of the break, rubble, a car crushed under the tilted half.
- SLIDE: boulders and scree across the pass, one car's roof under it.
- LAIR, three wrecks so a dozen lairs are not one van a dozen times (picked by the place's own block, so a place keeps its look): a work
  van on its side, a pickup on its roof, a sedan with its roof peeled back; claw gouges raked in fours; a dug hollow with the spoil round
  it; the ribcage of something big half sunk, long bones, a skull; a pile of shoes by the van.
- CAMP, two (picked the same way): a canvas ridge tent, a blue poly tarp lean-to over crates, a stone fire ring with logs and a pot on a
  tripod, a lawn chair facing away from the fire toward the road; or a dome tent, two shopping carts with a tarp strung between them over
  a mattress, a barrel fire. Each on its trodden ground, its BANNER on a pole in the owner's colour, and TWO OF THE BAND'S OWN MEN at the
  fire (the map's own people, the band's own looks, at the camp's scale, idling on the beat). The fire is drawn live: a flicker on the
  beat by day, a glow at night.
- ROBOT YARD: two robot hulks sat down against each other, one's visor still red (drawn live), a scrap heap, a tyre, a work lamp on a pole
  aimed at them (lit at night), its banner.
- RUIN: a three-storey shell, soot up the wall over every black window, one bay's top storey gone, the parapet broken, what fell out of
  it on the ground; one window that is not black.
- MAST: a three-legged lattice on its guys, a dish, a hut at its foot with its door hanging; the red light at the top blinks on the beat.
- BANNER (every flag on the map): a weighted foot, a pole with a cap, a crossbar, the cloth hanging off it in folds, two winds. The cloth
  is a white layer multiplied by the owner's colour live (COLOUR IS TERRITORY: one picture is every faction's), as tall as the old flag.

NOTHING STANDS IN (screen law 15): the sheet is asked once the door is open (never under the title); until it is in, a marker is not
drawn at all, and appears once, as itself. The painted squares stay only behind MARKERS.on = false (a checker's red).

## 3. HOW THEY DRAW (the files)
- slices/bohemia_map_markers_real.js: BohemiaMarkers.draw(id, sx, footY, { tint, gx, gy }) and .banner(px, footY, tall, col, beat),
  .pick(base, x, y) for the variants; in depth with the city (a tower in front cuts it), averaged when drawn below its own pixels (a
  laptop at one device pixel a point), the live lights on the beat.
- slices/bohemia_world_state_map.js: the valley's camps, lairs, ruins, masts, shut roads and passes; a road block lies across its road
  (the shut cells' spread) and is drawn on the road's own deck (never cut by the freeway it stands on); a camp the band calls home takes
  that band's colour; the smoke stands up from the camp's own fire; at night the glow sits on the fire ring.
- slices/bohemia_wild_bands.js drawHome: the wild's camps, yards and lairs, with the keepers.
- BOHEMIA_CITY_WORLD.html mapFlagDraw: the banner, everywhere a flag stands.

## 4. CHECKED (rule 664: pictures of the real game, looked at against the ten kinds)
- Before and after at the same camera on the laptop, every kind in the game: records/target/markers_one/eyes/before_after_laptop_tw40.webp.
- The map as he plays it (fog on, the valley explored, his late save; SLOP HUNT MAP's eyes, which it asked every lane to use):
  records/target/markers_one/eyes/fog_on_laptop_z45.webp, fog_on_upright_z75.webp, fog_on_sideways_z45.webp, fog_on_sideways_z75.webp.
- Every picture at its own pixels: records/target/markers_one/the_markers_at_their_own_pixels.webp.
- Against the list: K5 (flat chips) is the find and it is gone for every kind above; K4 (floating) none: each stands on its shadow and its
  ground; K3 (cannot be) a barricade lies across its road, a road block sits on the deck, not under it; K8 (crammed) the first pass's
  tinted camps read as a red blob at the opening zoom on the phone: the tent is canvas and the tarp blue now, only the banner carries the
  colour; and twelve lairs were one van twelve times: three wrecks and two camps, picked by the block. K10 (choppy) the fire flickers on
  the beat, the banner's two winds change every second beat.
- FOUND, NOT MINE: on the phone upright, at the late save's open, WENDELL's card covers most of the map (a road event): SLOP HUNT MAP's.

## 5. THE GATE
gates/the_map_markers_are_real_gate.js, in the suite as THE MAP'S MARKERS ARE REAL: M1 the sheet (every kind, the map camera, one ruler),
M2 every cell a render, never a flat chip (colours, light and shade, a soft shadow, five parts), M3 the painters go through the real
drawer, M4 on the glass from his late save with a world code at the far zoom, the opening zoom and close (every kind drawn by the real
drawer, at least 12 px tall far out, never past 170 close, many colours where it stands), M5 MARKERS.on = false planted on the same frame
(the real drawer draws nothing, the old chip is back with fewer colours), M6 nothing threw. Planted reds: the camp's cell taken out (M1),
the lair cut to three flat colours (M2), mapFlagDraw without the banner (M3), the before on the glass (M5).

## REFERENCE CHECK
Real Las Vegas and Nevada first: NDOT's water-filled barriers and type III barricades at a freeway closure; the tent city under I-15 off
Owens Avenue (ridge and dome tents, blue tarps on shopping-cart frames, lawn chairs, a fire in a rim); a jackknifed box truck on I-15 at the
Spaghetti Bowl; the Lake Mead Parkway rockfall; a burned apartment block in North Las Vegas, soot over every window; the Black Mountain
radio masts over Henderson. The twins on the map: the caravan's truck (the master rig, 0.6 of true) and the people. No reference game
added (Battle Brothers' map, the overworld's own, sets only the token idea: a place is a little diorama, bigger than a party).
## ANALOG HORROR, AT THE SOURCE
A mannequin in a hard hat guarding the barricade; a lawn chair at the fire facing away from it, toward the road; a pile of shoes by the
van the beast dragged; one window in the burned shell that is not black; a dead machine's visor still red; a mast's light blinking over a
valley with no power.

## 6. BATCH TWO (BUILD 12/15zw): THE REST OF THE MAP'S MARKS
Looked at every other mark the map draws (records/target/markers_one/eyes/batch_two_*.webp, his late save, the three glasses):
- THE GANG POSTS AND TOLLS (bohemia_gang_posts.js, bohemia_map_traffic.js tollDraw): already the fight's own 3-D cover kit and the gang's
  own men; their flag was mapFlagDraw's stick and is the real banner since 12/15zq. Nothing else to remake.
- HIS PINS AND A FOUND BOSS'S SKULL (bohemia_his_map.js): DIRECTION's icons through the rig (11/2, his own 'five pixels by five pixels'
  ruling), pins he places himself (Valheim's map, rule 243); a found boss's place is the boss's own painted piece once he is down
  (bohemia_bosses.js, COOK FIVE's renders). Left as they are: they are his map's pins, by his rulings, not things standing in the valley.
- THE GRAVES (bohemia_graves.js): two painted slats on a smear -> a mound of turned dirt with stones and a cross of two weathered slats
  lashed with wire; his own man's cross is darker and carries his helmet. The box the gate reads is the canvas's own pixels, as before.
- THE FALLEN UNDER A TARP (bohemia_carcass.js bundle): three grey ovals with lines -> each one wrapped in its own tarp, tied at the neck,
  the waist and the knees, laid side by side, a boot showing (one, or three for two or more). No blood, no face (rule 522(d)).
- A TOWN UNDER SIEGE (bohemia_crisis.js): four grey triangles and colour squares round the walls -> three real camps in the attackers'
  colour; THE TAKER'S FLAG a real banner; A RAIDED TOWN's smoke squares -> soft dark smoke off the roofs.
- A JOB'S CAMP (bohemia_job_kinds.js campDraw): a glow, a dark rectangle and a triangle flame -> a real camp under the job's red banner;
  its men and its plate as before.
- THE VALLEY'S CAMPS' SMOKE (bohemia_world_state_map.js): a dithered column of squares -> soft puffs rising on the clock and leaning off
  the wind, from the camp's own fire (BohemiaMarkers.smoke).
- THE SKULLS OVER A BAND (bohemia_wild_bands.js skullsAt): a dark square behind each skull, floating -> the map's own tape (the party
  plate's black strip, the colour a pixel late), one strip, the skulls in the danger's colour: the information rides as the map's label.
New pictures in the sheet: grave, grave_mine, bundle_1, bundle_3 (21 in all, 1024 x 832, 0.3 MB). Gate THE MAP'S MARKERS ARE REAL 11/0
(M3b the rest through the real drawer, M3bp the graves' slats planted back: red).
GATES READ BY THIS BATCH: GRAVES WHERE YOU FOUGHT 4/0 (its D2 reads the canvas's pixels where each grave stands: the real grave's box is
now in the canvas's own pixels, as the slats' was); THE CRISIS COMES 36/0; EVERY JOB KIND: the camp legs C1 to C4 green, the gate then
threw in a later job kind ('Cannot read properties of null (reading 0)') with nothing of this lane's in it; THE DEAD SHRINK WITH THE MAP
red before this batch too (14/6 on this lane's first build alone, 15/5 with it: the alpha's S2 and S4, a beast's kill measured against
whatever else moves on the glass beside it). FOUND, NOT MINE: GRAVES WHERE YOU FOUGHT D1's second fight is seed-dependent (0 crosses on
some valleys before this lane).
