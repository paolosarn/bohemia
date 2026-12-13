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
