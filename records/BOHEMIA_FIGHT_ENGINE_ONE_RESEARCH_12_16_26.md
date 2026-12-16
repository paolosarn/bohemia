# FIGHT ENGINE ONE: HOW A PHONE HOLDS 60 TO 80 FIGHTERS (research and measurement, VAMILY rule 666, rule 556)

Paolo 12/16, with a screen recording of a city fight on AUTO on his iPhone: 'Bro like fucking watch this man im fucking cryingggg' and
'Bro you have to create a whole efficient coding system where we can hold up to 60-80 fighters on screen fr idk what u need to do but you
need a good hard think and dive and research bro holy fuck'. Ask rows 1292, 1293. The coordinator measured his recording at about 7.5 new
pictures a second with freezes up to 1.6 s (records/paolo_screens/phone_fight_7fps_12_16_26/).

This record is written BEFORE any engine code (rule 556(b)(d)). It has four parts: what the best shipped games and the platform docs say
(with sources), what our fight measures today on a phone-shaped browser at 23, 40, 60 and 80 fighters, what that means here (each
technique: what it costs, what it buys, measured where possible), and the design in steps, biggest win first.

## 0. IN ONE BREATH

- Drawing is not the wall. On an iPhone with Safari 26, Canvas 2D draws 10,000 small sprites inside 60 fps, about 1 microsecond a
  drawImage (2dbench, section 1). Eighty men at six draws each is about half a millisecond. Our men cost 30 to 60 ms a frame at a mid
  phone's speed. The time is OUR CODE deciding how to draw each man, every frame, again.
- A man's picture changes at most six times a second (the rig is drawn at three keys a beat, 120 BPM: rule AN ENVELOPE RAMPS SLOWER THAN
  THE GRID). The fight re-works every man's whole picture sixty times a second to find out, ten times what the picture needs.
- So the engine's first job is the one every shipped game does: KEEP what has not changed (the still ground already is; a man's picture
  and his face are not), and do the deciding only when something did. Then: no allocation in the frame, no layout read in the frame, the
  AI never inside a drawn frame, and only then (if fill is still the wall) the men on the GPU.

## 1. WHAT THE BEST GAMES AND THE PLATFORM DO (sources)

(Gathered by a research pass 12/16; MDN, webkit.org, web.dev and pixijs.com were blocked by this box's network, so those come from search
excerpts; marked UNVERIFIED where not checked.)

1. CANVAS 2D AGAINST WEBGL ON AN IPHONE. 2dbench on iOS 18.7, Safari 26.6.1, DPR 3 (https://github.com/debuffjp/2dbench/issues/20):
   Canvas 2D drawImage holds 60 fps up to 10,000 sprites (1k: 3 ms, 10k: 10 ms, 20k: 18 ms a frame); PixiJS sprites 20,000; PixiJS
   particles 200,000. These are tiny sprites, so this is the per-call cost, not fill. Batching: one draw call per run of sprites sharing a
   texture (PixiJS: https://pixijs.com/8.x/guides/concepts/performance-tips; Phaser: atlas sprites bundle into one call,
   https://phaser.io/tutorials/advanced-rendering-tutorial/part2; Godot: 1,000 sprites from 4,000 calls to 4,
   https://docs.godotengine.org/en/3.5/tutorials/performance/batching.html). THE IPHONE LESSON: Phaser's 16-texture batch stalled on
   bufferSubData on iOS; on an iPhone SE, texture binds at 60 fps: single-texture 5,248, multi-texture 192, the 3.60 mobile pipeline
   15,104 (https://github.com/phaserjs/phaser/blob/v3.60.0/changelog/3.60/MobilePerformance.md). WebGL2 on iOS Safari since 15
   (https://caniuse.com/webgl2).
2. THE STILL BACKGROUND KEPT AS ONE PICTURE. MDN's canvas optimizing page (read from its GitHub source): pre-render on an offscreen canvas
   and draw it once a frame; layer canvases so the unchanging background is not redrawn; avoid needless state changes, shadowBlur and text
   in the frame; render screen differences only. Compositor-only properties are transform and opacity
   (https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count). Too many composited layers crashed iOS 15.6 at
   over 1 GB (https://bugs.webkit.org/show_bug.cgi?id=243949).
3. IPHONE SAFARI'S CANVAS MEMORY. A total cap on canvas backing stores: 224 MB (iOS 12, https://developer.apple.com/forums/thread/112218),
   256 MB (https://bugs.webkit.org/show_bug.cgi?id=190280), 384 MB (iOS 15, https://pqina.nl/blog/total-canvas-memory-use-exceeds-the-maximum-limit/).
   Past it getContext('2d') returns null and the canvas draws nothing. Release a canvas with width = height = 0 before dropping it.
   Max canvas area 16.7 million pixels to iOS 17, 67 million from iOS 18 (https://bugs.webkit.org/show_bug.cgi?id=271002). The tab is
   killed near 1.5 GB soft, 2 GB hard on recent iPhones (https://discourse.threejs.org/t/memory-limit-crash-on-ios-26/86978). A decoded
   sheet is w x h x 4 bytes. getImageData on a GPU canvas is a synchronous read-back (our own SPEED ONE found 54 s on this box).
4. GARBAGE. WebKit's Riptide collector runs alongside the page but still stops it to scan stacks; 'garbage collection can easily take 10 ms
   or more' (https://webkit.org/blog/7122/introducing-riptide-webkits-retreating-wavefront-concurrent-garbage-collector/). The rule of
   real-time JS: create nothing in a typical frame; arrays cleared with length = 0; pools
   (https://www.construct.net/en/blogs/construct-official-blog-1/write-low-garbage-real-time-761, https://web.dev/articles/speed-static-mem-pools).
5. THE SIMULATION APART FROM THE DRAWING. Fixed timestep with interpolation (https://gafferongames.com/post/fix_your_timestep/); the AI
   time-sliced across frames or in a worker. OffscreenCanvas 2D in Safari from 16.4, WebGL in a worker from iOS 17
   (https://caniuse.com/offscreencanvas). SharedArrayBuffer needs COOP/COEP headers that GitHub Pages cannot send.
6. CULLING AND FAR STAND-INS. Skip what is off the glass (PixiJS leaves this to the application). Far zoom: pre-scaled half and quarter
   sheets so a far man reads a quarter of the pixels; crowd LOD bands where viewers do not notice (https://arxiv.org/html/2510.20558).
7. SHIPPED GAMES. Hades renders 3-D characters to thousands of 2-D frames, never real-time 3-D
   (https://steamcommunity.com/app/1145360/discussions/0/1738883810796606862): OUR exact pipeline (the rig's sheets). Battle Brothers:
   an in-house C++ engine, sprites as 'brushes' (an atlas plus a manifest; community notes), the player fields at most 12
   (https://battlebrothersgame.com/?p=21307); its big fights stay readable by the small hex board, the 12 cap, one unit a tile and the
   turn order bar, not by drawing tricks. Total War: GPU instancing and far impostors
   (https://www.intel.com/content/dam/develop/external/us/en/documents/instancing-and-oit-in-total-war-three-kingdoms.pdf). Vampire
   Survivors shipped on Phaser 3 in a browser shell, then moved to Unity for performance. Advance Wars caps 50 units an army.
8. THE FULL-GLASS FLASH. Alpha blending is overdraw and on a tile GPU switches off hidden-surface removal
   (https://developer.android.com/topic/performance/rendering/overdraw). The cheap form is exactly what we have: a div whose opacity the
   compositor changes; never a globalAlpha fillRect over the whole canvas.
9. THE FRAME ON IOS. Safari caps rAF at 60 Hz on ProMotion iPhones by default (https://bugs.webkit.org/show_bug.cgi?id=272226); LOW POWER
   MODE CAPS IT AT 30 (https://bugs.webkit.org/show_bug.cgi?id=215745, 'intended'). So 60 is the ceiling he can ever see, and 30 is the
   honest ceiling with his battery saver on (his recording's status bar shows 23% battery: a phone at 20% asks to turn it on).

## 2. WHAT OUR FIGHT MEASURES TODAY (tools/bohemia_fight_engine_measure.js)

THE TOOL. His late save (the coordinator's: day 52, 44,000 batteries, nine hires at level 7 to 9), a road fight off the town, then the same
fight dealt again at N fighters (his company as handed, their band grown by repeating its own kinds, a fixed seed so two builds deal the
same board), on AUTO; the canvas on a GPU process (gpu 'vk': the page's thread records, the GPU paints, as on his iPhone); the page's thread
slowed 4x (a mid phone, the coordinator's measure of his) and 6x. Every frame of the fight's own requestAnimationFrame; every one of the
fight's drawing functions timed (self time); the trace's garbage collection, paint and composite; the heap; every live canvas, image and
bitmap the page made (what the iPhone counts against its canvas cap); the full-glass white.

Main 880866642 (BUILD 12/16h on the glass), the demo, seed 1666, 8 s a stretch after 8 s settled, gpu 'vk' (2d_canvas enabled,
rasterization enabled_force). 'page ms a frame' is the page's whole thread (the browser's own count) over the frames; 'men', 'faces',
'sim+AI' are the fight's own functions' self time a frame. The portrait 80 at 4x is the clean run (floor80.json); the matrix's own 80 at 4x
overlapped a profiler run on this box and is left out. FLOOR = the same fight with only the ground drawn (UI.groundOnly): no man, face
or mark, the rules, the AI, the camera, the HUD and the shell all still running.

| glass | fighters | cpu | fps | median ms | p95 | worst | frames over 50 ms | freezes over 200 ms | page ms a frame | men | faces | sim+AI | heap MB | canvas+bitmap MB |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| portrait | 23 | 4x | 7.6 | 100 | 366.6 | 500 | 46 | 14 | 124.6 | 36.58 | 8.46 | 7.9 | 215 | 272 |
| portrait | 23 | 6x | 9.5 | 83.4 | 250 | 300.1 | 57 | 6 | 101.3 | 27.07 | 6.64 | 8.68 | 215 | 287 |
| portrait | 40 | 4x | 11.9 | 66.7 | 200.1 | 283.4 | 61 | 6 | 81.5 | 31.89 | 5.81 | 4.92 | 215 | 331 |
| portrait | 40 | 6x | 8.8 | 100 | 233.4 | 366.6 | 62 | 5 | 110.5 | 41.64 | 7.46 | 6.38 | 215 | 344 |
| portrait | 60 | 4x | 13.1 | 66.7 | 133.4 | 216.6 | 70 | 1 | 74.3 | 31.09 | 5.23 | 4.67 | 215 | 392 |
| portrait | 60 | 6x | 8.1 | 116.6 | 216.7 | 266.7 | 65 | 7 | 118.7 | 51.71 | 8.61 | 9.11 | 215 | 396 |
| portrait | 80 | 6x | 3.9 | 300 | 433.4 | 450 | 30 | 21 | 247 | 91.42 | 14.58 | 37.97 | 215 | 410 |
| landscape | 23 | 4x | 7.5 | 116.7 | 283.4 | 349.9 | 45 | 15 | 127.2 | 36.08 | 9.84 | 5.61 | 228 | 271 |
| landscape | 23 | 6x | 9.2 | 83.4 | 266.6 | 383.4 | 62 | 5 | 103.5 | 30.32 | 5.37 | 8.01 | 228 | 288 |
| landscape | 40 | 4x | 22.4 | 49.9 | 83.4 | 133.3 | 41 | 0 | 43.3 | 19.79 | 3.59 | 2.05 | 228 | 347 |
| landscape | 40 | 6x | 11.8 | 66.7 | 183.3 | 266.7 | 68 | 2 | 81.8 | 31.47 | 5.49 | 2.46 | 228 | 358 |
| landscape | 60 | 4x | 13.4 | 66.7 | 150 | 266.6 | 67 | 2 | 72.8 | 32.94 | 5.87 | 3.77 | 228 | 385 |
| landscape | 60 | 6x | 7.3 | 116.8 | 233.4 | 283.3 | 58 | 9 | 131 | 57.24 | 9.68 | 15.91 | 228 | 391 |
| landscape | 80 | 4x | 14.2 | 66.6 | 149.9 | 233.3 | 63 | 2 | 68.2 | 35.86 | 6.37 | 3.74 | 228 | 468 |
| landscape | 80 | 6x | 6 | 150 | 283.3 | 400 | 47 | 12 | 164 | 63.52 | 10.8 | 17 | 228 | 415 |
| widescreen | 23 | 1x | 58.9 | 16.7 | 16.7 | 33.4 | 0 | 0 | 9.6 | 3.6 | 0.76 | 0.17 | 215 | 278 |
| widescreen | 23 | 4x | 16.1 | 50 | 150 | 366.6 | 57 | 2 | 60 | 18.26 | 3.45 | 2.67 | 215 | 292 |
| widescreen | 40 | 1x | 43.6 | 16.7 | 50 | 66.6 | 4 | 0 | 10.2 | 5.23 | 0.78 | 0.26 | 215 | 347 |
| widescreen | 40 | 4x | 16.7 | 50 | 116.7 | 166.7 | 66 | 0 | 58.7 | 24.29 | 4.14 | 1.28 | 215 | 341 |
| widescreen | 60 | 1x | 21.7 | 49.9 | 83.3 | 133.4 | 50 | 0 | 20.2 | 9.17 | 1.28 | 0.91 | 215 | 401 |
| widescreen | 60 | 4x | 16.4 | 50.1 | 116.7 | 166.7 | 67 | 0 | 58.9 | 28.41 | 5.08 | 3.85 | 215 | 385 |
| widescreen | 80 | 1x | 58.4 | 16.7 | 16.8 | 50.1 | 2 | 0 | 12 | 7.03 | 1.37 | 0.34 | 215 | 435 |
| widescreen | 80 | 4x | 10.7 | 83.3 | 183.3 | 233.4 | 66 | 4 | 91.6 | 39.5 | 7.26 | 8.29 | 215 | 446 |
| portrait | 80 | 4x | 9.6 | 83.4 | 216.7 | 299.9 | 71 | 7 | 99.9 | 48.05 | 9.51 | 6.54 | 242 | 335 |
| portrait FLOOR | 80 | 4x | 46 | 16.7 | 50 | 200 | 16 | 0 | 16.6 | 0 | 0.02 | 1.64 | 242 | 337 |
| portrait | 80 | 6x | 4.8 | 216.6 | 366.6 | 400.1 | 38 | 21 | 202 | 71.05 | 16.43 | 17.56 | 242 | 351 |
| portrait FLOOR | 80 | 6x | 26.6 | 16.7 | 116.6 | 349.9 | 34 | 5 | 34.9 | 0 | 0.09 | 6.06 | 242 | 352 |

READ IT LIKE THIS:
- HIS PHONE TODAY (upright, 4x): 23 men 7.6 fps with 14 freezes in 8 s (his recording: 7.5 fps, freezes to 1.6 s: THE TOOL MATCHES HIM);
  80 men 9.6 fps, 71 of 76 frames over 50 ms. At 6x (an older phone) 80 men is 4.8 fps, 21 freezes.
- THE FLOOR AT 4X IS 46 FPS (16.6 ms of the page a frame): the same 80-man fight with the men not drawn. So the men, their faces and their
  marks cost about 83 ms of the 100 a frame; everything else of the page costs 17. At 6x the floor is 26.6 fps.
- THE LAPTOP (widescreen) at full speed: 23 men 58.9 fps, 80 men 58.4 (the page 12 ms a frame); the box's SwiftShader GPU makes some
  laptop rows noisy (60 men 21.7 fps with the page at 20 ms: the GPU process, not the page). At 4x (a cheap laptop) 80 men 10.7.
- GARBAGE IS NOT THE WALL: 6 to 30 ms of collection in 8 s, the worst one 6 to 18 ms (one 633 ms major collection showed only when two
  browsers fought for this box's memory).
- MEMORY IS NEAR THE CEILING: at 80 men the page holds about 1,050 canvases (113 MB) and 192 bitmaps (222 MB): 335 MB of pictures, the
  heap 242 MB. iPhone Safari's canvas cap is reported at 224 to 384 MB (section 1.3). A fight of 80 is at the edge of the phone's cap.
- THE FULL-GLASS WHITE: up 1 to 12 frames in 8 s at a peak of 0.42 to 0.58 opacity. It is a div whose opacity the compositor changes
  (no canvas pass); the trace's paint for the whole stretch is 120 to 210 ms (about 1 to 2 ms a frame, with or without the white). Not
  the wall; it stays as GUNS ONE built it (rule 663).

2b. WHERE THE MEN'S TIME GOES (a sampling profile, 80 men, 4x, upright; self and inclusive ms a frame; the profile ran beside another
browser so the absolute numbers are high, the shares are what count): frame 139.6, draw 123.3, drawMan 114.6 (82% of the frame), blitMan
79.1, blitManNow 48.0, blitManCells 34.2, idleDraw 16.1 (bohemia_idles frame 6.2, its in-betweens 'mixed' 4.5), holdDraw 12.5, meleeDraw
11.2, drawFace 15.2, layOver 8.6, the recorder (MANC.op) 8.2, poseOf 6.0, armsFace 3.7. The AI (aiStep -> planTurn -> bestTurn ->
huntField's flood fill, wallPiece, squeezes) 20.5 a frame on average and in single long frames (the freezes). Self: drawImage 26.3,
unitAt 8.1 (the rules' 'who stands on this tile' builds a new array of every man each call), createImageBitmap 7.9 (sheets re-cut to
the cells used as men turn: MEMORY ONE's memory), checkVisibility + getBoundingClientRect 9.7 (the HUD and the voice watcher reading
the layout), set filter 3.4, save/restore/clip 10.9.

2c. HOW OFTEN A MAN'S PICTURE REALLY CHANGES (scratch probe: every man kept by the recorder, every remake logged; 80 men, 12 s, 1x):
- 49,280 man-frames, 3,366 remakes: 6.8%. Of those 2,460 are 'a canvas remade between frames': his own crew's idle in-betweens (SMOOTH
  ONE's 'mixed', a new blended picture every frame, rule 662(f)). Everyone else: 906 remakes in about 37,000 man-frames, 2.4%.
- 58 of the 80 men changed in under 2.5% of frames.
- THE FACES: 49,280 face draws, 136 changes: 0.28%. A face over a man is the same picture 99.7% of the time.
So about 95% of the work the fight does on the men every frame paints a picture identical to the one already on the glass, and 99.7% of
the work on the faces. That is the engine's first job.

## 3. WHAT IT MEANS HERE (each technique, cost and buy)

1. KEEP WHAT HAS NOT CHANGED (MDN's pre-render, every engine's cached sprite). BUYS: measured above, 95% of the men's work and 99.7% of
   the faces'; the men and faces are 83 of the 100 ms. COSTS: a key per man and per face that says, cheaply, before any drawing, whether
   anything he is drawn from moved; a wrong key is a picture that lags reality (slop, rule 664), so the key is PROVED, not trusted: a
   gate draws every man both ways each frame and counts any frame where the kept picture and the drawn one differ (must be 0). Memory:
   the recorder's kept canvases already exist (one a man); the faces add one small canvas a man (about 30 x 30 device px: 4 KB each).
2. THE STILL GROUND AS ONE PICTURE. ALREADY DONE: at every zoom the fight sits on the far path (zoom 0.213 on his phone) and the board and
   its ring are drawn once into a glass-sized sheet and laid in one copy (COMBAT TWO 11/7, 'THE TWO BLITS KEPT'); the floor run proves it:
   ground 0.02 ms a frame. A pan or a zoom repaints it; the camera holds still from the bell (rule 588(a)). Nothing to buy here now.
3. WEBGL FOR THE MEN. BUYS: fill and blending on the GPU, the men in a few batched calls. COSTS: a rewrite of every man's layered
   drawing (body, idle, gun, wear, hurt, night, grip, carried things, the layers over him): weeks, and every lane's draw code with it.
   THE MEASUREMENT SAYS NOT YET: drawImage self is about a quarter of the men's time, the decision code three quarters, and Canvas 2D on an
   iPhone draws 10,000 sprites in a frame. Kept pictures cut the draw calls to about one a man. WebGL waits until a measurement shows
   fill is the wall.
4. NO ALLOCATION IN THE FRAME. BUYS: the GC is small today (not the wall), but the hot helpers that build arrays per call are also the
   slow ones: unitAt (8 ms a frame), poseOf's nearest-foe sort (a filter and a sort of every man, for every standing man, every frame:
   80 x 80 a frame). The same answers with a loop. COSTS: none to the look; each rewritten helper must return exactly what it returned.
5. THE AI OUT OF THE DRAWN FRAME. BUYS: the freezes (14 to 21 frames over 200 ms in 8 s). The AI decides one man at a time inside the
   frame that asks; at 80 men one decision is a flood fill and a plan over the whole board. COSTS: the rules and the AI are COMBAT's and
   AUTO's; the engine's part is WHEN it runs (thinkAhead already plans the next man during the last man's motion), not what it decides.
6. CULLING. On his phone the camera frames every man (rule 104a, fitBoth): nothing is off the glass, nothing to cull. On a pinch in it
   would buy; a man whose box is off the glass already draws nothing visible but still runs his code; the kept-picture key skips him too.
7. FAR STAND-INS. NOT USED: at his phone's far stop a man is 65 css px, 195 device px, the rig's own two device pixels a pixel; a
   quarter sheet would show. His FULL PIXEL ruling (7/31) stands.
8. LAYOUT READS IN THE FRAME (hudEdges, the voice watcher): 9.7 ms a frame at 80 men in the profile; a read only when the HUD changed.
9. THE FRAME'S CEILING ON IOS: 60 Hz, and 30 in Low Power Mode (section 1.9). The gate holds 60 where the floor allows and says when the
   floor is the hardware's.

## 4. THE DESIGN, IN STEPS (biggest win first; each shipped and measured; built on SPEED TWO's first build once it is on main)

STEP 1, THE FACE IS KEPT: each man's face (the bands, the eyes and mouth, the outline, the ring) drawn once into his own small canvas and
laid each frame in one copy; drawn again only when a value it is drawn from changes (its size, his nerve, the blink's half of the beat,
every band's fill, the heal, the damage tick, the blow's price, the ring). Every number the gates read off the face (its box, its bars,
the wind) still written every frame. Expected: faces 9.5 -> about 1 ms a frame at 80 men, 4x.
STEP 2, A MAN IS DRAWN WHEN HE CHANGES: before his drawing runs, a key of what his picture is made from (where he stands to the device
pixel, his pose and its key, his facing, his idle's frame, the sheets he is drawn from, his hurt, the night at his tile, his alpha, the
camera's zoom); the same key as his kept picture's and the picture is laid in one copy with none of his drawing run. Proved by a gate
that draws every man both ways and must find no frame where they differ. Expected: men 48 -> 10 to 15 ms a frame (his crew's in-betweens
stay drawn every frame).
STEP 3, THE SAME ANSWERS WITH NO GARBAGE: unitAt, the nearest foe in poseOf, and the other per-man, per-frame helpers the profile names,
as loops (identical results, a gate leg compares them).
STEP 4, THE FREEZES: the AI's decision kept out of a drawn frame where the engine can (its timing, never its choice); the layout reads
once per HUD change.
THE GATE (THE FIGHT HOLDS EIGHTY): 80 fighters, the phone upright at 4x and pixel ratio 3, from his late save: fps against the floor
measured in the same run, no frame over a beat (500 ms) and none over 200 ms, the heap and the canvas memory under their numbers, the
picture the same as the old way's (pixels compared with the kept paths switched off), each leg with a planted red.

## 5. NOTES FOR OTHER LANES (found, not mine to fix)

- MEMORY: 335 to 468 MB of canvases and bitmaps alive in an 80-man fight (1,050 canvases), against iPhone Safari's 224 to 384 MB canvas
  cap: MEMORY ONE's sheets (ask 1170) at 80 men.
- A probe wrapping window.Image (this lane's own first tool) made the fight throw 'drawImage ... not of type' errors; the wrapper is gone,
  0 errors since. Not a game bug.

## 6. ROUND ONE, BUILT AND MEASURED (BUILD 12/16l - THE FIGHT HOLDS EIGHTY)

SPEED TWO's BUILD 12/16j landed while this lane prototyped, and it shipped two of this record's steps its own way: a face over a man
that holds still kept as one picture (__A_FACE_IS_DRAWN_ONCE__, 97 to 99 in 100 face draws) and 'who stands on this tile' as a loop
(__THE_BRAIN_ASKS_ONCE__), plus the bar read only when it moves and the sheets cut off the glass. This lane's own versions of the first two
were measured (this lane's kept face: 4,279 kept faces compared pixel for pixel, 0 different; faces 7.3 -> 3.9 ms a frame at 80 men, 4x)
and then DROPPED, so the fight has one of each (rule: build on SPEED TWO, never undo it).

WHAT THIS BUILD SHIPS
1. __THE_SAME_ANSWERS_WITH_NO_GARBAGE__ on what SPEED TWO left as filters: who a man is by his id (byId: a filter of every man per call,
   asked for every man every frame through FIGHT.current() and the marks) and the nearest of theirs each standing man turns to (a filter
   AND a sort of every man, for every standing man, every frame: 6,400 comparisons and 160 new arrays a frame at 80 men). Both are loops
   that return the same man (the first of a tie in the board's order, as the stable sort gave). window.__GARBAGE_BACK: the old way.
   On the fight held still (no man acts, every man idles on his clocks; tools/bohemia_fight_engine_measure.js --still 1, three runs),
   80 men at 4x: the page 48.9 -> 41.9, 48.1 -> 43.8 and 44.0 -> 44.4 ms a frame (within this box's noise to 14% less). SPEED TWO's
   gate B1 (AUTO's brain, six whole fights old way and new, the logs to the byte) green with it: AUTO decides exactly as before.
2. GATE THE FIGHT HOLDS EIGHTY (gates/the_fight_holds_eighty_gate.js, solo, about 7 min; rule 668(b): FIGHT ENGINE ONE's gate holds the
   fight): 80 fighters from his late save, his phone upright at pixel ratio 3, 4x. 13/0 with every plant red. G1 the same answers (300
   tiles, 80 ids, 80 wanted facings); P1 the same moment drawn old and new with the page's clock held: 0 pixels different (control 0);
   S1 on the still fight never slower; S2 the live fight's worst frame 183 to 250 ms (none over a beat); S3 the live 80-man fight 16 to
   21.8 fps at 4x against a ratchet of 7 (the target 60, the floor printed beside it: 54 to 56 fps); M1 heap 228 MB, canvases and bitmaps
   258 to 281 MB in about 900 canvases (ceilings 360 and 400). Plants: the last of a tie (G1 red), the new picture a point off (P1 red),
   a 256 MB canvas (M1 red).
3. THE TOOL: tools/bohemia_fight_engine_measure.js grew --ab (old and new take turns in one fight), --still (the AI held), --floor (only the
   ground drawn) and --prof (the sampling profile, inclusive); tools/bohemia_fight_engine_why_it_changed.js counts real picture changes.

WHERE HIS PHONE STANDS NOW (upright, a mid phone's speed, 4x, after SPEED TWO's 12/16j and this build)
  a road fight (23 men)   7.6 fps this morning -> 27.3 fps (the floor 51.4)
  80 fighters             9.6 fps this morning -> 9.5 to 21.8 fps live (the fight's moment swings it), the floor 54 to 56
  The men's drawing is the wall at 80: 52 ms of the page's 102 a frame in the worst stretch (0.65 ms a man a frame at 4x).
  The laptop (1920 x 1080, full speed): 80 men 58 fps before; unchanged.

THE WHOLE-MAN CACHE (step 2): BUILT, PROVED THE SAME LOOK, AND MEASURED A LOSS AT A PHONE'S SPEED, SO NOT SHIPPED.
Kept on branch fight-engine-one-kept-men-wip (__A_MAN_IS_DRAWN_WHEN_HE_CHANGES__). What it does: a man's body (shadows, body, what he
holds and wears, the layers over him) taken down once by the fight's own recorder, played into his own picture, laid in one copy until
anything he is drawn from changes: where he stands, the camera, his pose and facing, nerve, blood, sheets, hurt, the layers in front,
the night, the glass settings his drawing inherits, and HIS CLOCKS (every idle, held idle and SMOOTH ONE in-between told when it next
changes, the same sums as BohemiaIdles.between), with a backstop of one beat. What the pixel check found on the way, each fixed there:
(a) a drawing inherits the glass's settings the man before left (image smoothing, alpha): keyed; (b) a canvas's path survives save and
restore, so a reused picture must be reset (ctx.reset()); (c) MEMORY ONE's keeper lets go of the pictures a man was not drawn from in a
while, so a kept man's pictures are touched each frame as if drawn (else his next drawing showed the fallback way for a frame);
(d) a picture not in yet is redrawn two frames later. RESULT: the look the same (0.15% of pixels differ, every one a sprite laid on a
half pixel and sampled a column over, the same man to the eye: the rasterizer's rounding, which the glass does by itself too); hits 72%
of man-frames at full speed, BUT at 4x the men cost 41 -> 48.7 ms a frame: at 10 to 20 frames a second most men's clocks tick between
two frames, and a remake (record, replay, copy) costs about twice a straight drawing. NEXT ROUND: a remake drawn straight into his
picture (the glass's methods already pass through the recorder's wrappers: a redirect there costs nothing extra), the hit path without
an allocation (the glass transform read once a frame), then measure again at 4x and 6x before it ships.

THE FULL-GLASS WHITE (the coordinator asked it measured): a div whose opacity the compositor changes (#shotflash), up 1 to 31 frames in
8 s at a peak of 0.42 to 0.58; the page's paint is 1 to 2 ms a frame with or without it. It is not the cost; on a slow phone it is the
LOOK: a white drawn once and held for one slow frame (100 to 300 ms at 4x) reads as a glitch (ask row 1300). Faster frames shorten it.

MEMORY (MEMORY ONE's, ask row 1170): an 80-man fight holds about 900 to 1,400 canvases and 95 to 192 bitmaps, 258 to 468 MB of pictures
by the run, against iPhone Safari's reported 224 to 384 MB canvas cap. Ask row 1307.
