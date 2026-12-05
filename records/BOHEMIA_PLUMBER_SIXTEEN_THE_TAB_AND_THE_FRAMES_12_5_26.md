# PLUMBER 16, 12/5/26: THE TAB AND THE FRAMES ON A CHEAP LAPTOP (BUILD 12/5t THE CHEAP LAPTOP BREATHES)

The coordinator's VAMILY to PLUMBER SIXTEEN (rules 512, 514, 515 read): (1) the map's people, about 290 MB, PLUMBER 15's handoff; (2) ask
row 868, the tab's weight as the operating system counts it, 1.5 GB after the first fight and 2.0 to 2.2 GB after ten towns, the target
about 400 MB; (3) ask row 870, the laptop's frames: crossing the map 4.6 frames a second, a town 23, the cause at the root. SOUNDS FIVE
owns the songs decoded whole (row 869): left alone. Rule 512(c) (Paolo 12/4: 'I love that like the lower quality like the more
accessible... helps people like with cheap ass like laptop, laptops or whatever like still playing stuff').

THE CHEAP LAPTOP is EYES 5's: 1366 x 768 at 1x, a mouse, the CPU slowed 4x, the code exactly as the deploy serves it. THE TAB is EYES 5's
count, now one reader (tools/bohemia_iphone_count.js tabMem): this browser's page process and GPU process, each one's proportional share
(PSS), read from the operating system. WHO HOLDS IT is Chromium's own memory dump (memDump, memory-infra).

## 0. IN ONE BREATH

His path on the cheap laptop (two fights, five towns, two fights, five towns): the tab at its most 2,087 -> 1,537 MB, after the tenth town
1,989 -> 1,373, and it no longer climbs town after town; the phone the same way 2,223 -> 1,713. The browser's cache of decoded pictures
after five towns 371 -> 51 MB. Crossing the map on the laptop 4.6 to 4.8 -> 5.7 to 7.5 frames a second (median frame 183 -> 117 to 133
ms); the ground repainted 11 to 12 times in 8 s of walking -> 2. Still 3.8 times the 400 MB target: section 5 names what holds the rest.

## 1. WHAT THE TAB IS MADE OF (the laptop, main 6c83cf271, Chromium's dump of the page's process)

    allocator (MB)                              the first town    after 2 fights    after 5 towns
    malloc (the people sheets' bitmaps, ...)         396              432               420
    partition_alloc array_buffer (songs, arrays)     251              299               271
    partition_alloc buffer (Blink's)                 121              176               200
    v8 main (every page's JavaScript)                165              190               173
    v8 workers                                       118              114               107
    cc image_memory (decoded pictures)               112              123               382
    canvas (the canvases' pixels)                    113              131               126

Of the workers, one isolate held 64 MB of young space and 15 to 20 MB of old for the whole session: the map's land painter (VB.worker),
which also keeps the land's height field the far land is painted from (VB_LAST); recycling it would cost a one-second re-bake.

## 2. THE FIXES, EACH WHERE IT LIVES

1. **THE MAP'S PEOPLE AT THE SIZE THEY ARE DRAWN** (engine/bohemia_idles.js `__A_SHEET_AT_THE_SIZE_IT_IS_DRAWN__`, BOHEMIA_CITY_WORLD.html
   `__THE_MAPS_PEOPLE_AT_THE_SIZE_THEY_ARE_DRAWN__`, engine/bohemia_wear.js readRect). The map's 39 people pictures (the gangs' and the
   towns' packed sheets, the idle sheets) are 322 MB unpacked; the map never draws a man bigger than the 112 box at 56 CSS px times his
   own men's 0.92 (a crowd's 2/3; the street stop is off): 0.46 of the file's pixels on a 1x screen, 0.92 on a 2x, all of it on a 3x
   phone. Each is now unpacked at that size (BohemiaIdles.bitmapAt: the file's header read for its size, createImageBitmap with
   resizeWidth/resizeHeight, nearest), and answers like the whole picture (naturalWidth, src: BohemiaWear's mask worker reads the file
   itself); the one draw (rigSheetDraw) scales the cell's rectangle and takes only the shrunk pixels whose nearest sample lies inside it.
   MEASURED, 400 cells of three sheets drawn at the map's size both ways: an idle sheet's cells touch with no gap, and without that
   edge rule 200 to 723 pixels a sheet came from the neighbouring pose; with it 5 to 13, the same as a packed sheet with a 2-pixel gap
   (3 to 9): the sampling's own noise. His iPhone (3x): k = 1, the same pixels as before. On the laptop the map holds them at 0.21 to
   0.25 of the files (32 of 90 MB at the first town). Plant `window.__MAP_SHEETS_FULL`.
2. **THE TOWN IS DRAWN FROM A BITMAP** (BOHEMIA_SETTLEMENT_SCREEN.html `__THE_TOWN_IS_DRAWN_FROM_A_BITMAP__`, engine/bohemia_let_go.js).
   The decoded-picture cache grew 98 -> 371 MB over five towns: a picture drawn into a canvas from an `<img>` is unpacked into that cache
   and letting the `<img>` go does not empty it; where the canvas is drawn in software (this box; a laptop whose graphics the browser
   will not use) nothing bounds it. A probe: six town pictures (3260 x 1092, 13.6 MB each) drawn from `<img>` and let go left 163 MB;
   drawn from bitmaps and closed, 0. The picture he looks at is now drawn from a bitmap of the same file (fetched again from the
   browser's cache once the `<img>` has loaded, unpacked off the thread), for the main draw, the three doors' glow (1,720 draws of
   pieces of the picture a visit, from the `<img>`), the lit building, a turn's glide and a camp's dusk; it is closed with its picture
   (BohemiaLetGo.picture closes `im._bm`). Never for a shape kept for a turn. While it unpacks, the other light's bitmap stands in if it
   is in, else the glass holds as for a picture still loading. Plant `window.__TOWN_PICTURE_AS_IMG`.
3. **THE WALKERS' SHEETS ARE BITMAPS** (engine/bohemia_rig_bodies.js walkSheet). After (2) the cache still grew 125 MB over five towns:
   the town's walkers' sheets (rig_walk/person_*.png, 4 to 8.4 MB each, eight to ten a town) from `<img>`. Now bitmaps kept in the
   cache release() frees; one that lands after a release is closed as it lands. Plant `window.__WALKS_AS_IMG`. The cache after five
   towns: 51 MB.
4. **THE LAND IS ASKED WHERE HE IS GOING** (BOHEMIA_CITY_WORLD.html `__THE_LAND_IS_ASKED_WHERE_HE_IS_GOING__`, vbViewAhead, vbViewLand).
   ROW 870'S ROOT. The ground picture slides under him by a whole-pixel copy (0.3 ms); what cost was the ground PAINTED WHOLE AGAIN, 11
   to 12 times in 8 s of walking (1.1 to 1.3 s of the 8, frames up to 132 ms), every one 'key' (MAP_GROUND.why): the land past the
   valley (the land painter's sharp picture of it for one camera, VBV) landed, blanked the ground, the ground was painted at the camera
   he had walked on to, the land was asked again for that camera, landed, blanked... a loop for as long as he walks. A laptop's glass
   is 76 blocks of a 96-block valley wide at the opening zoom, so that land is nearly always on it; a phone upright (21 blocks) seldom.
   NOW while a route walks the land is asked for the camera of the ground's NEXT paint (the first block of his route that moves the
   camera past the margin) and a land that lands waits for that paint; standing, it repaints at once as before. 11 to 12 -> 2 paints.
   Plant `window.__VIEW_LAND_EACH`.
5. **THE MARGIN FITS THE WALK** (BOHEMIA_CITY_WORLD.html `__THE_MARGIN_FITS_THE_WALK__`). While a route walks the ground picture's
   margin is ten blocks, never past 360 device pixels (the laptop 180 CSS px, his phone 120; was four blocks, 72): about 7 MB of picture
   on the laptop and 25 on the phone while he walks (19 before), none standing. `MAP_GROUND.travelK = 0` is the old way.
6. **THE SEARCH WAITS WHILE HE WALKS** (measured here: homeBetter's 625-block search on every block he walked into, 1.1 s of 8 s of
   laptop travel). Built here first; HOME BASE 8's BUILD 12/5j WHAT A SPOT GIVES landed the same fix in its own system in the same hour
   (homeState: no search while TRAVEL is set, one where he stops), so at the rebase this round's copy was dropped and theirs kept (one
   system, one owner). THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN R2 holds it from the laptop's side.

## 3. A MEASUREMENT PIPE THAT LIED: THE DRIVER'S 'GPU'

tools/bohemia_drive_the_demo.js `gpu: true` says the canvas is painted by a GPU off the page's thread. On this box's Chromium (158) the
browser target's SystemInfo reads 2d_canvas 'unavailable_software', rasterization 'disabled_software' with those flags and without
them: every frame number taken with `gpu: true` (EYES 5's laptop frames among them) paints the canvas in software on the page's thread,
the 4x throttle multiplying every pixel. `gpu: true` is left as it is (every gate keeps the numbers it was written against); NEW
`gpu: 'vk'` is the shape it meant (SwiftShader as a Vulkan GPU: 2d_canvas 'enabled', rasterization 'enabled_force'). On it, 8 s of
travel left the page's thread idle 86 in 100 of the time; the frames then wait on SwiftShader, far slower per pixel than a laptop's
graphics (200 full-glass copies 1,374 ms against 78 in software), so neither is his laptop's number. What is true on both: the page's
own work, which (4) and (6) cut. WORLD 23's travel tool takes `--profile laptop --stripped --gpu-vk` now.

## 4. THE GATES

- NEW **THE TAB FITS A CHEAP LAPTOP** (gates/the_tab_fits_a_cheap_laptop_gate.js, solo, ~10 min; ratchet gates/BOHEMIA_TAB_BUDGET.json,
  only down): T1 the laptop's tab at its most <= 1,850 (main 2,087, in the gate's lit valley 2,160; this build 1,537, lit 1,663), T2 towns leave nothing (tenth town <= first +
  150; main +322, this build -67), T3 the decoded-picture cache after ten towns <= 120 MB (main 371 after five), T4 the map's people
  held at <= 0.25 of their files on a 1x glass, T5 the phone's tab <= 2,050 (main 2,223, lit 1,954; this build 1,713, lit 1,964: the phone's peak swings 240 to 480 MB of array buffers with the browser's own collection, so this line holds against growth; after ten towns the phone's dump reads main 1,846 MB, this build 1,480), C1 no crash, P1 the old
  ways planted read red.
- NEW **THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN** (gates/the_map_crosses_without_painting_itself_again_gate.js, solo, ~3 min): R1
  the ground painted at most 4 times in 8 s of walking, R2 the search waits (HOME BASE 8's), R3 the median frame <= 170 ms (a floor on this box), P1
  planted reads red.
- The results of the pre-push pass are in section 6.

## 5. THE ROAD TO 400 (what holds the 1.37 to 1.54 GB that is left, the laptop after five towns)

0. the songs decoded whole: 196 MB of the array buffers (230 s = 38.7 MB, 21.1, 19.1, 17.6, 11.3 x 3, 9 x 6): SOUNDS FIVE, row 869.
1. the land painter worker: 64 MB of young space it never gives back and 15 to 20 MB of old; its land's height field could move to a
   small worker of its own so the painter can be let go when idle.
2. the pages' JavaScript, v8 main 170 to 200 MB (new space at its 64 MB most: the map's draw allocates every frame); Blink's buffers
   125 to 200 MB; malloc 250 to 280 MB after the people sheets were cut (the fight's atlases, the town's idle sheets: PLUMBER 15's
   item 1, one facing for the hall's men).
3. the painted city's night lights canvas kept by day (VBC.lights, 2400 x 2400, 22 MB).
4. ROW 870, the rest: on this box the frame is now mostly painting pixels; the page's thread's own share left in travel: the real
   fog's cover laid on every ask of a draw (2.4 asks a frame; WORLD 23's backed-out fix, its F4 gate reads the cheap repeat), the
   nothing-pops check (0.2 s of 8), the depth's read-backs. The town's 23 fps: not measured this round.

## 6. GATES RUN (rule 13: the pre-push pass on the files in this diff; the full suite unmeasured since the suite line)

On this build, rebased on main c992f14cf (BUILD 12/5f), the box to itself for the solo ones (then rebased again on 8a101f002, BUILD 12/5r: section 7): THE TAB FITS A CHEAP LAPTOP 7/0 (laptop
1,663 MB at its most in the gate's lit valley, towns +7, the cache 56 MB, the people held at 674 of 3,139 MB of files; the phone 1,964;
plants red: the cache 266.5 MB, no sheet cut), THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN 6/0 (3 paints, the search 0 with 10 waits,
median 83 ms; planted 11 paints), THE PINCH MOVES THE PICTURE 12/0, SMOOTH IS A BUDGET 26/0, TWO FIGHTS AND TEN TOWNS 14/0,
A WHOLE SESSION FITS A CHEAP LAPTOP 13/0 (the iPhone's count: the most 570 MB, PLUMBER 15's 575: his 3x phone draws the people whole, so that count moves little; the map at rest 436 to 485), A REAL FOG OF WAR 41/0 and YOUR CREW LIVES IN THE TOWN 10/0 alone, YOUR PLACE, PLANTED 250/2 (D22, the same on main), THE ARMOUR HE WEARS SHOWS 18/0,
THE MAP'S PEOPLE ARE PACKED 11/0, YOUR MAIN GUY LEADS THE WALK 18/0, THE SETTLEMENT IS BUSY 10/0, A SHEET IS READ ONCE 4/0, NOTHING
TAPPABLE UNDER THE PHONE 22/0, HIS PLACE HEARD 16/0, THE STAFF PUSH A CART 21/0, THE PEOPLE OF THE PLACE 40/0, THEY MEND ON THE MARCH
14/0, THE FAR END IS PAINTED 11/0, THE GROUND IS NOT REPAINTED BEHIND THE DOOR 3/0, WHAT HE SEES NOW 16/0, THE HOUSES STAND UP CLOSE 28/0,
DEMO BUILD green, PAGES PUBLISH 31/0, THE WEIGHT 7/0.
RED, THE SAME ON MAIN c992f14cf (a worktree, the same load): THE PATCH LAYERS R2/R5 (others' hook lines and a sheets helper; this build's
three blocks are written as their owning code, R1 green), YOUR PLACE IS EASY 66/2 (Y2/P2: the LATER button missing), EVERYBODY IDLES
38/3 (main 37/4: P1, C3, R5 are the data's), THE TOWN IS ONE PICTURE 12/2 (P1 counts 52 views against a fixed 56), THE VALLEY HAS AN
EDGE 12/2 (main 11/3), THE FAR END AT THE PHONE'S PIXELS 6/2, THE MAP AT THE PHONE'S PIXELS 13/3, THE CREW FIGURE HOLDS HIS GUN 5/1
(FATIGUE NaN), THE MAP NEVER WAITS ON THE GLASS 6/1 (W6 the borders), EVERY WEAPON SHOWS 9/6 (throwing), THE CAMP IS HIS OWN 43/5 run
three abreast (main 44/4: K5 the cart on the upright phone once more here, K7 the compass). Three gates abreast A REAL FOG OF WAR F4 (the cover 7.74 ms a frame) and YOUR CREW LIVES IN
THE TOWN K3 (three men still) read red under the load and green alone (above). Full suite unmeasured since the suite line.

## 7. THE SECOND PASS, ON MAIN 8a101f002 (BUILD 12/5r; main moved 37 commits under this round)

The rebase: the stamp and the demo re-cut (12/5t, FIGHT SCREEN 7 took 12/5s); the ask rows file joined with EYES 6's marks; HOME BASE 8's homeState kept (its
search waits while TRAVEL is set; this round's copy dropped) and bohemia_your_place.js left as main has it (it reports `open` itself).
Re-run on the merged tree, the box to itself for the solo ones: THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN 5/0 (2 paints, the land
asked ahead 2; the old way planted 14), THE TAB FITS A CHEAP LAPTOP 7/0 (the laptop 1,737 at its most, so its line set at 1,850: 113 over
the worst of two walks, 310 under main's 2,160; towns 1,640 -> 1,486; the phone 1,774), TWO FIGHTS AND TEN TOWNS 14/0, A WHOLE SESSION
FITS A CHEAP LAPTOP 13/0, YOUR PLACE PLANTED 254/0, YOUR PLACE IS EASY 74/0, THE MAP'S PEOPLE ARE PACKED 11/0, THE SETTLEMENT IS BUSY
10/0, NOTHING TAPPABLE UNDER THE PHONE 22/0, A SHEET IS READ ONCE 4/0, THE ARMOUR HE WEARS SHOWS 18/0, DEMO BUILD, PAGES PUBLISH, THE
WEIGHT green; THE PATCH LAYERS 9/2 (R2, R5: others', the same on main).

[bb Battle Brothers draws its world map from a few hundred sprites at the size it shows them; ours now unpacks its people at the size the
map draws them and lets a town's pictures go when the gate shuts]
[analog horror: the far mountains are painted for where the caravan is going, not where it was; the town is forgotten, picture and
people, the moment you walk out]
