# COOK ELEVEN: THE NIGHT WATER (VAMILY rule 617; ask row 1084; 12/13/26)

Written BEFORE anything was made (the job's step 1). Sections 0 to 3 are the find and the recipe; section 4 is the plan.
Sections 5 on are added as the work lands.

## 0. HIS WORDS
Paolo 12/12: "on one of the screens that are like the home screens, you have this nighttime Lake Mead intake part of the dam and
it's so fucking sexy. It's so good, I want more like nighttime water visual... out of all your assets and art that you've made,
that nighttime water with like a light in it, like that Lake Mead intake, is really, really good looking... we can lean into that."
Paolo 12/13: "Use the rest of the credits... Go crazy... Go insane."
And the first time he said it, 11/7, rule 422, on his phone at the intake's noon: "The nighttime version of this was way better
please make it nighttime again, bro. It was so good. The water reflected so good."

## 1. WHERE IT IS (found)
- THE SCREEN: the front door (the title screen) of the demo and of the alpha. Under his letters, NEW GAME and CONTINUE, the whole
  glass is a security camera's feed, a different camera each time the game opens (never the one he saw last) and the monitor cuts to
  the next camera after 40 seconds. Ten feeds (a to j). The one he loves is feed d, THE INTAKE, readout CAM 07 · INTAKE · LAKE.
  Tab: the demo's front door, and the alpha's RUN tab front door.
- THE FILES (kept untouched by this lane, byte for byte):
  slices/crashbox/feed_d_tall.webp  432 x 768, six pictures stacked (4,608 tall), 86,876 bytes
  slices/crashbox/feed_d_wide.webp  768 x 432, six pictures stacked (2,592 tall), 39,572 bytes
  slices/crashbox/feed_d.mp3        its sound (the lake slapping the tower's foot, the wind over the dam, one far rifle shot)
- THE DATA: slices/crashbox/crashbox.json feed.options.d (frames 6, top_left cam, CAM 07, INTAKE · LAKE, reading signal, corner
  clock, tear, and the measured places for the words); the page's own copy of the same in slices/bohemia_ui_crashbox.js (D.feed).
- WHO MADE IT: UI 6, 11/3 (rules 342 and 348), with tools/bohemia_ui_the_camera_feeds.py scene d. Rule 357(f) moved it to noon on
  11/7; he asked for the night back the same day (rule 422) and the night render (d8c8e2c4b) is the one in the game; the tool's hour
  table says night for d so a re-render keeps it night.

## 2. THE RECIPE, STEP BY STEP (tools/bohemia_ui_the_camera_feeds.py, scene 'd', then --post)
THE RENDER (Blender 4.2's Python, Cycles on the CPU):
1. THE PLACE, in metres, from the game's own models: four intake towers (reference/models/bohemia/fight_props/shore_intake.glb)
   standing in the water two metres deep, a line of buoys, a boat; the canyon walls as dark rock blocks (0.13, 0.085, 0.06) and under
   them THE WHITE BATHTUB RING the falling lake left (0.62, 0.60, 0.55), a far wall closing the end; the dam's parapet rail in front.
2. THE WATER: a near-black glossy surface (base 0.012, 0.018, 0.022; roughness 0.08) with a noise bump (scale 6, strength 0.25) on
   object coordinates; each key the noise slides (0.035 m a key on y, a small sine on z), so the ripples move and the glitter crawls.
3. THE ONE LIGHT: the moon only, a sun lamp of 0.32 (blue-white 0.62, 0.72, 1.0; 2 degrees wide), 58 degrees down, turned 160
   degrees so it sits BEHIND THE SUBJECT: its reflection runs from the towers straight down the water to the lens. The sky's own light
   almost nothing (world 0.014, 0.017, 0.028). One red emissive cube on the second tower, blinking twice a bar on the grid (key 0
   and key 6): the one light still working for nobody.
4. THE CAMERA: high on the dam (22 m up), looking down the lake; each orientation its own composition, never a crop: tall 58
   degrees vertical field of view aimed at (8, 80, 4), wide 36 degrees aimed at (8, 84, 6). Standard view, exposure +1.5, 32
   samples, denoised, 4 bounces, transparent film (the sky goes in after).
5. THE LOOK AT THE SOURCE: the master rig's SOURCE PASS (tools/bohemia_direction_master_rig.py) on every material in the frame.
THE POST (numpy and Pillow, --post):
6. THE SKY behind the film: top (6, 8, 15) to horizon (20, 22, 30), 120 stars a 390 x 520 area, no glow.
7. THE POPULATION SNAP: every pixel pulled 30 percent toward the rig's prop palette (RIG.population('prop')).
8. THE MEDIUM, baked into every picture, 'cctv': colour thrown away (luma only), a one-pixel soft smear across, THE BLOOM (anything
   over 150 smeared sideways six pixels at 0.8: a tube camera dragging a light along its line; this is what turns the moon's sparkle
   into the streaked column he loves), the contrast pulled ((Y - 6) x 1.25 + 8), THE INTERLACE (every other line 0.86), the grey
   tinted green (0.86, 1.00, 0.84), the head-switching tear in the last three rows. No noise layer, no filter on the page.
9. SIX PICTURES A BAR (a security camera on twos), stacked into one WEBP sheet at quality 80; the page plays them on the beat.

## 3. WHY IT WORKS (the bar the new ones have to meet)
- ONE LIGHT, ON MOVING BLACK WATER. The only bright thing in the frame is a light's reflection broken into sparkle by the ripples; the
  column leads the eye from the subject to the lens. Everything else holds near black, so the column is the picture.
- THE CAMERA DRAGS THE LIGHT. The tube bloom smears each sparkle sideways; the interlace and the grey-green say an institution's camera,
  still recording, nobody watching (the 9/20 law: the old world keeps broadcasting).
- THE WRONG THING IS SMALL AND REAL. The towers in water that is too low, the white ring showing how far it fell, one red light
  blinking for nobody. Ordinary frame, still camera, long hold, nothing jumps.
- A REAL PLACE. Lake Mead's intakes and its bathtub ring are real, and the valley's water is the thing the economy died around.

## 4. THE PLAN (what this lane makes, each a real place of the valley, never a copy of the first)
The same pipe: tools/bohemia_ui_the_camera_feeds.py is imported, not edited; a new tool (tools/bohemia_cook_eleven_the_night_water.py)
adds new scenes and reuses its film settings, its source pass, its sky, its population snap and its medium, at the same sizes (432 x 768
tall, 768 x 432 wide, each its own composition). The rule for every new one: NIGHT, WATER, ONE LIGHT ON IT, the rest held dark, a real
place, a real camera that would be there, and a wrong thing that is small and true (morbid realistic, rule 526: never gore).
  k THE MARINA        Lake Mead's marina: the houseboats on a dock that kept stepping down after the lake; one solar lamp on the dock
                      still lit, its warm column on the black water; a bass boat swamped at its slip. Colour CCTV on the office pole.
  l THE TAILRACE      below the dam, Black Canyon: the Colorado black and moving between the walls, the powerhouse low on the river with
                      one window still lit, its light torn up by the current; the dam's face going up into the dark. A river camera.
  m THE TUNNEL        the flood channels under the Strip, where people really lived: a sheet of storm water running down the concrete
                      out of a culvert's mouth, and deep inside one lantern on a crate (somebody's home), its light on the water; a cart
                      on its side. A camcorder left on the ledge.
  n THE LAKE OUT FRONT the Strip's dead fountain lake in front of a dark casino: acres of still black water, the nozzles dead, one light
                      still burning UNDER the water. The casino's roof camera, colour.
  o THE POOL          a motel on the old Boulevard: the pool's one light still on under green water, a plastic chair on the bottom, the
                      doors in a row, one open. Colour CCTV over the pool.
  p LAKE LAS VEGAS    Henderson's private lake: the empty resort village across the water and its bridge, one window lit up there,
                      its reflection long on the still water. The grey camera's sibling.
  q THE SHORELINE     the lakebed the water left: cracked mud running down to the low lake and a rusted barrel standing in it, found
                      when the water went (Lake Mead, 2022, real); a trail camera's infrared flash on the wet edge.
  r THE WEIR          the Las Vegas Wash in the wetlands: the water pouring over a concrete step in the dark, one park lamp left on.
Each one its own sound from the CC0 bank (water drops, waves, rain, pouring water, crickets, wind), at the feeds' quiet (-33 dB rms).
WIRED: into the title's rotation beside the ten (the intake stays in it, unchanged); the places by water get their own (section 6).
THE VOTE: one card, the intake and every new one side by side (rule 580: a look choice is his).

## 5. WHAT WAS MADE (the build)
THE TOOL: tools/bohemia_cook_eleven_the_night_water.py. It imports the intake's own pipe (tools/bohemia_ui_the_camera_feeds.py: its
sizes, its bar, its medium()) and never edits it; the intake (feed d) is untouched byte for byte (gate N1 holds its sha256s). Same film
(Cycles, CPU, 32 samples, Standard view, transparent film for the sky), the same water (near-black, glossy, a noise bump whose
mapping slides each key), the same post (the sky, the population snap, the medium). Two things it adds, both measured:
- THE GLINTS (scene k): the denoiser reads a sparse sparkle as noise and wipes it. The marina rendered at 16 samples denoised had no
  column at all; with the denoiser off at 96 samples its lamp lays a glitter path to the lens like the intake's moon. GLINTS = {'k': 96}.
- dim= on a model: a building at night with no light of its own taken down to a shape (the casino tower behind the fountain lake).
THE SEVEN, each a real place of the valley at night, one light on its water, the rest held dark:
  k THE MARINA (CAM 04 · MARINA · DOCK C, colour CCTV, 6 a bar): the houseboats on the dock lit warm by the last solar globe, its
    glitter path across the bay to the pole camera, a bass boat swamped at its slip, the white ring on the far hills.
  l THE TAILRACE (GAUGE 2 · TAILRACE · RIVER, grey CCTV, 6): Black Canyon's walls, the dam's face going up into the dark with its
    pour lines, the powerhouse wings low on the river, one window lit and its light torn into a column by the current; once a bar
    the window blinks out, somebody walking past it.
  m THE TUNNEL (REC, cold tape, 12): the flood channel's storm water running out of the culvert's cell at the lens; deep in the dark
    one lantern on a crate beside a mattress, a couch and the jugs (people really lived in these); a cart on its side in the water.
  n THE LAKE OUT FRONT (CAM 31 · LAKE · NORTH, colour CCTV, 6): the Strip's dead fountain lake seen from the casino roof, the
    nozzles dead in their arcs, one fountain lamp still burning green-white UNDER the water on the basin floor, the dark tower
    across the boulevard a shape against the stars. No moon: its own glitter would have been a second light.
  o THE POOL (CAM 02 · POOL, colour CCTV, 6): a Boulevard motel, the doors in a row facing the pool, the pool light on under green
    water, a white stacking chair on the bottom.
  p LAKE BOHEMIA (CAM 09 · LAKE · BOARDWALK, grey CCTV, 6): Lake Las Vegas (the game's LAKE BOHEMIA, whose concierge says the eye in
    the sky still watches the boardwalk): the empty resort village across the still water, one window lit, its reflection long.
  q THE SHORELINE (REC, cold tape, 12): across a cove of the low lake, the cracked mud the water left, a rusted barrel standing in it
    (Lake Mead, 2022), the work light somebody left on beside it throwing its column back across the cove; the old shore high behind
    with its white ring.
TRIED AND DROPPED (STOP PRODUCING, 7/26: a fourth version means stop): r THE WEIR (three versions: the falling sheet read as rock and
the step as a wall) and then THE UNDERPASS (three: a streetlight too high puts its reflection at the lens, a car's dome light too
small to throw a column, a low camera saw the piers and not the light). Neither put its light on the water the way the intake does.
THE SOUNDS: tools/bohemia_cook_eleven_the_night_water_sounds.py, UI 6's chain imported, CC0 recordings only (ESC-50), every one at
-33.0 dB rms like the ten: the lake at the hulls and a dock creaking (k), the river's rush and the powerhouse hum (l), the dripping
concrete and once, far back, somebody coughing (m), the wind, the lamp's hum and a far civil-defence siren (n), crickets, the pool's
filter and one door (o), crickets across the water, the quay and the chapel clock striking in the empty resort (p), the wind on the
camcorder, the lake at the mud, the work light's generator and a dog far off (q).

## 6. WIRED
- THE TITLE (the home and loading screen: rule 66a, the loading IS a camera's feed): the seven join the roll in slices/crashbox/
  crashbox.json feed.options (k to q) and in the page's own defaults (slices/bohemia_ui_crashbox.js D.feed.options). The roll is
  seventeen feeds now, eight of them night water; a different one each time the game opens, never the last one, the monitor cutting
  to the next camera after 40 s (rule 348, unchanged). The words' places were measured on each feed's own frames by the feeds' own
  placer (tools/bohemia_ui_the_camera_feeds.py place(), run on a copy holding only the new seven, so the ten keep their entries).
- THE PLACES BY THE WATER: a region place never opens a settlement screen (rule 559); arriving shows its one card (slices/
  bohemia_place_visits.js). That card is the water place's own screen, so it now opens with the place's own camera across its top
  (nightBand), the Battle Brothers way (a location's window carries its picture over its words): crashbox.json feed.places maps the
  map's own names to feeds: THE INTAKE to the intake itself (d, untouched), HOOVER DAM to the tailrace (its card is THE POWERHOUSE and
  its last lineman: the one lit window), BOULDER BEACH and CALLVILLE BAY to the marina, BOHEMIA BAY and ECHO BAY to the shoreline the
  lake left, LAKE BOHEMIA to its own lake. The wide sheet cover-fit, its pictures on the beat, the camera's readout in its corners in
  his letters; hidden until the picture is in, its room kept (law 15: nothing stands in; the choices never move under his thumb).
- HOW THE CARD FITS (measured on the demo, phone upright 390 x 844 and sideways 844 x 390, every water place): THE CHOICES WIN. The
  band is sized before anything is drawn: upright it sits over the words and gives back whatever the card would overflow (the room is
  the panel's own, or the room over the phone when NOTHING POPS caps the card there, slices/bohemia_ui_nothing_pops.js fitOne);
  sideways it sits over the choices, where the room is. A card left with under 64 px of room (a long speech: HOOVER DAM's lineman,
  CALLVILLE BAY's harbormaster upright) puts its camera BEHIND its head instead, dimmed 38 percent under the name and the face (law 3's
  backing), the readout moved right. A thin strip crops low in the frame, where these pictures keep their water and their light.
  Upright: THE INTAKE band 340 x 84, HOOVER DAM head 340 x 91, BOULDER BEACH band 340 x 94, CALLVILLE BAY head 340 x 91, BOHEMIA BAY
  band 340 x 106, ECHO BAY band 340 x 77, LAKE BOHEMIA band 340 x 71. Sideways: every one a 273 x 117 band over its choices. All
  fourteen cards fit whole (every choice and WALK ON on the glass), 0 page errors.

## 7. MEASURED, AND THE SCREENS CHECKED AGAINST HIS STANDING SCREEN LAWS (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)
NIGHT AND ONE LIGHT, every frame of every sheet (gate N3; luma 0 to 255: the frame's mean, its middle pixel, its brightest tenth of a
percent): the intake 21 / 11 to 13 / 156 to 192; k 7 / 3 / 149 to 155; l 9 to 14 / 5 to 8 / 172 to 204; m 20 / 15 to 18 / 216 to 224;
n 12 to 17 / 5 / 254 to 255; o 19 to 24 / 21 / 254 to 255; p 16 / 13 / 233 to 234; q 21 to 26 / 15 / 249 to 253. The day feed (the
apron at its afternoon, 55 / 48) fails it, as it should. The first reading (the brightest HALF percent at 90) could not see the
tailrace's window (its column under half a percent of the frame: 84 at the half, 172 at the tenth), so the gate reads the tenth; the
window itself was also brightened (7,000 W from 2,600, its dip once a bar 0.45 from 0.25) so every frame keeps it.
THE WORDS: every new feed's title, line and two choices measured on all its frames by the feeds' own placer; THE CAMERA FEEDS C11 reads
all 34 screens (17 feeds, tall and wide) at 4.6 to 6.6 to 1 in the sun.
SIZES: the fourteen sheets 1.18 MB, the seven sounds 0.56 MB (80.5 KB each), asked for one at a time only when wanted (the title asks
a feed's picture the first time it is shown; a card asks its place's wide sheet when it opens).
SHOTS (records/target/cook_eleven/): title_<d,k..q>_<upright|sideways>.jpg (the demo's front door, the title's probe switch holding
each feed); place_<place>_<upright|sideways>.jpg (each water place's card, opened as his arrival opens it); COOK_ELEVEN_THE_NIGHT_WATER
.webp (the VOTE card's picture); shots.json (what each shot measured). Tool: tools/bohemia_cook_eleven_shoot_the_night_water.js.
THE LAWS, line by line:
  1 EVERY BUTTON ON THE PHONE: no new button anywhere; the title's two choices and the card's choices are where they were.
  2 THE PHONE NEVER COVERS THE SCREEN: unchanged; the card fits beside or over the phone as before (NOTHING POPS still places it).
  3 SMALL, CLEAN, ONE VHS LOOK: the band is the place's own picture inside its card, with a hairline; the head mode's backing is 38
    percent, never a box over the world; the readout is the title's own letters (BohemiaROM 10 px, cream with a black pixel round).
  8 NOTHING POPS: the card still opens out of the phone (bohemia_ui_nothing_pops.js); the band appears with it once its picture is in.
  12 ANALOG HORROR: every new picture is the intake's recipe at the source (a real camera's tape, grey or colour CCTV), one light, an
    ordinary frame with one wrong thing (the window still lit, the lantern in the drain, the lamp under the dead lake, the barrel).
  13 NO PLACEHOLDER: every picture is a real place of the valley rendered from the game's own models; nothing is a sign or an icon.
  15 NO OLD ASSET, NO STAND-IN WHILE LOADING: the band is hidden (its room kept) until its own picture is complete, then shown once as
    itself; a card with no band stays exactly as it was; the title's own rule (no feed picture before the first paint) holds (C8).
  16 ONE GAME, ONE PHONE: no screen of its own; the title is the title, the card is THE STANDARD's card.

## 8. GATES (the pre-push pass, rule 13(a))
THE NIGHT WATER (new, gates/the_night_water_gate.py, in the suite) 13/0; THE CAMERA FEEDS 25/0; THE LOADING MENU IS FROZEN 10/0 (more
feeds welcome, none taken away); NO MINI SETTLEMENTS 21/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0; REFERENCE CHECK and REUSE FIRST pass
for all three new tools (their reds are older tools: 104 unchecked against a frozen 85; 36 tools without a REUSE CHECK); THE PIXEL
FLOOR (quarantined, gates/BOHEMIA_QUARANTINE.txt line 266) its two older reds, none of them this lane's pictures, and a kind line
added for records/target/cook_eleven/. The full suite: unmeasured since this build's sha.

## 9. ROUTED (not this lane's to build)
- THE VOTE TAB (VOTE ONE): the sort lists three other lanes' cards as unsorted or update cards (town-three-real-things-not-signs-12-13
  has no ask; home-base-ten and home-base-twelve are kind ui after 12/7). Left alone; named here.
- TOWN / HOME BASE: a settlement on the water (none of the fourteen faction towns sits by the lake today) could take this recipe for
  its night picture; the settlement screens are theirs.
- SOUNDS: the seven feed sounds are at the feeds' quiet like the ten; a SOUNDS ear on them is welcome.
NEXT FOR A COOK: the weir and the underpass stay dropped unless he asks for them; more night water waits for his VOTE (C on the card).
