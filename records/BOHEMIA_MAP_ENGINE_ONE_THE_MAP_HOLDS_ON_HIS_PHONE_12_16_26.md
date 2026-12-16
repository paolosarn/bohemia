# MAP ENGINE ONE, 12/16/26: THE MAP HOLDS ON HIS PHONE (BUILD 12/16m - THE MAP SLIDES UNDER HIS FINGER, step 1)

VAMILY rule 668 (the phone is the platform), ask rows 1299 and 1300. Paolo 12/16: 'its almost like unplayable on my phone rn combat and
map so choppy like for me this is a phone game first and ur breaking my heart be smart research deep dive learn and fix this slow ass
fucking game please'; 'the graphics be glitching'. Read first: SPEED ONE's record (BOHEMIA_SPEED_ONE_THE_GLASS_NEVER_WAITS_12_15_26.md,
its s7 next step was the map walking), SLOP HUNT MAP, MARKERS ONE, CART TWO, OUTSIDE ONE, SMOOTH TWO's handoffs; FIGHT ENGINE ONE's
research for the fight. Nothing of theirs undone. The research, written first: records/BOHEMIA_MAP_ENGINE_ONE_RESEARCH_12_16_26.md.

## 0. IN ONE BREATH

On his phone a finger dragging the map painted the WHOLE ground again on every frame: the ground's picture only slid while the party
walked, and a standing map keeps no margin, so every drag frame was a 'still' map painted whole, the city's whole painting laid through
the 45-degree transform onto three million device pixels each time. Now the picture he already has is moved under his finger and only
the strip that comes into the glass is painted, by the same code, pixel for pixel. Three more things stole his frames while the map moved
and stop now: the danger planner's 200 to 480 ms pieces (on his iPhone they run on a plain timer, Safari has no idle callback), the phone's
board dealing every place's jobs once a second, and the phone's two cards planning their jobs on the spot when a walk turned the day (one
frame of 5.6 seconds). The coordinator's meter at phone speed: dragged 6.5 -> 8.1 upright, 4.4 -> 6.0 sideways, 4.1 -> 6.2 on the laptop at
4x; this lane's touch drag 3.2 -> 5.4 to 7.2 (fog off as the coordinator measures; 8.6 with his fog on). Not 60 yet: the men on the map, the planner's own piece, the page's own painting and the pinch
are next, in that order, each measured below.

## 1. HOW IT WAS MEASURED

tools/bohemia_map_engine_measure.js (new): his late save exactly as the coordinator's hourly meter makes it (tools/bohemia_coordinator_phone_fps.js:
day 52, 44,000 batteries, nine hires at 7 to 9, the fog off), the valley pinned (K7QM9X), a town open at the start closed; the phone upright
(390 x 844 at pixel ratio 3, touch), on its side (844 x 390), his laptop (1920 x 1080); the page's thread slowed 4x (Emulation.setCPUThrottlingRate)
only during a stretch. Stretches of 6 s: still (the opening zoom), drag (one finger four ways, CDP touch at 16 ms), pinch (two fingers out to
the far stop, in to the near stop and out), travel (the map's own travelTo to the farthest walkable block within 24). On each: every frame
(rAF in the map's page: median, p95, worst, over 16.7 / 33 / 125 ms), the page's thread a frame (the browser's TaskDuration), the JS heap,
EVERY CANVAS ALIVE in every page (every canvas made is held weakly from boot and its pixels counted: the iPhone's old line is 224 MB), and
--prof the sampling profiler with every sample charged to the LAYER that drew it: the child (and grandchild) of the innermost renderCity it
sat under, else the task's own top function. --gpu vk runs the canvas on a GPU process (SwiftShader as Vulkan, PLUMBER 16), as his iPhone's
Safari draws it (a GPU process since iOS 15, the research s3.3); --fog 1 his real fog.

## 2. WHERE THE FRAMES WENT (before: main fec6965c0, phone upright, 4x, fog off)

| stretch | fps | median ms | worst ms | the layers that took it (ms sampled) |
|---|---|---|---|---|
| still | 27.3 | 16.7 | 400 | browser's own (program) 3,131; the planner (planSlice) 1,678; the phone board 268 + its tick |
| drag | 3.2 | 316.6 | 933 | renderCity 11,787 of 18,846 (the city's painting laid whole, vbCitySoftDraw, 6,627; restore 5,675 self is its flush); planner 1,798; phone board 576 |
| pinch | 3.3 | 300 | 1,083 | renderCity 11,659 (the far stop's bands' men drawn and cut: 6,931 on the step-2 run) |
| travel | 0.9 | 166.6 | 5,583 | the phone board 5,103 (inside it: post -> bleed -> read -> planOne -> fightsFor 1,968: the two cards planning their jobs for the day the walk turned) |

The GPU path (the page's own thread, what travels to his phone): a drag's top costs were the bands' men 2,332 of 12,883, the board 1,165,
the tolls 706, the planner 363; standing, the planner 2,122 of 8,501, the crashbox hint's timer 940, the collector 529.

## 3. THE BUILDS, EACH WHERE IT LIVES (each with its old way as a switch, each planted red in the gate)

1. __THE_GROUND_SCROLLS_UNDER_HIS_FINGER__ (slices/BOHEMIA_CITY_WORLD.html mapGroundScroll, mapGroundEnd's strip branch, mapHandDraw;
   MAP_GROUND.hand set by the map's one-finger pan, let go at the lift). The picture moved by the camera's step in whole device pixels into a
   second picture of the same size (MG.cv2, 11 MB on his phone, let go under a fight with the first), the ground painted whole by the same code
   under a clip of the strip(s) that came in, the two pictures swapped. The drag draws once a frame, in the frame. Found on the way and fixed:
   (a) the sharp land past the valley (vbViewDraw) drew only into the first picture, so the strip showed the coarse land (the gate's G2 read
   69 in 100 of a strip different at the far zoom; a one-frame pop, rule 668(e)): it draws into the strip now; (b) a land that landed under
   the finger blanked the ground (a whole paint) and asked for itself again, the walk's own loop (PLUMBER 16) under the hand (a trap on the
   ground's key: 12 blanks in one drag, 11 of them this): under the hand it waits and the lift paints once with it. Old ways:
   window.__GROUND_REPAINTS_UNDER_THE_HAND, __VIEW_LAND_UNDER_THE_HAND. A WALK KEEPS PLUMBER 16's wide picture: the first cut scrolled the walk
   too and a walk from a standing picture (no margin) copied the whole glass every frame (THE MAP CROSSES' walk 466 ms a frame): taken out.
2. __NO_PLANS_WHILE_THE_MAP_MOVES__ (slices/bohemia_job_danger.js planSlice, mapMoving): a plan nobody reads now waits while his finger, two
   fingers or the road move the map, and 400 ms after; at most 20 s in a row. Old way: __PLANS_WHILE_THE_MAP_MOVES.
3. __A_CARD_WITH_A_READ_NEVER_WAITS_FOR_THE_NEXT__ (bohemia_job_danger.js read(o, place, 'soft'), bleed's fifth argument; bohemia_phone_board.js
   post): a phone card whose job has a read (LAST) shows it red while the new day's is made in the gaps (paintOne's R.prev, F28). A card with no
   read is planned at once, as before. Old way: __CARD_PLANS_AT_ONCE.
4. __THE_BOARD_WAITS_WHILE_THE_MAP_MOVES__ (bohemia_phone_board.js paint): while the map moves the board deals at most every 4 s; the tick
   after it stops deals at once. Old way: __BOARD_TICKS_WHILE_THE_MAP_MOVES.

THE SAME PICTURE (rule 664): a whole paint is not exactly translation-safe on this box: at two zooms a texel edge that falls exactly on a
pixel's middle rounds one way or the other (a regular grid of one-shade differences, scratch check: 6.5 in 100 of the glass between a picture
scrolled six steps and a whole paint at the same camera; between two whole paints a few pixels apart it is the same kind of noise). So the
gate holds the honest claim: the moved part IS the last whole paint, moved, pixel for pixel, and the strip IS the whole paint at the new
camera (2 and 63 of 67,509 strip pixels differ at the two zooms, float ties; 0 at the other two).

## 4. BEFORE AND AFTER

The coordinator's own meter (tools/bohemia_coordinator_phone_fps.js, its mouse drag, CPU 4x on every glass; one run each, the box's noise is
large: the same build read 13.6 and 16.8 standing upright an hour apart):

| glass | standing fps (worst ms) before -> after | dragged fps (worst ms) before -> after |
|---|---|---|
| phone upright | 15.3 (586) -> 17.5 (413) | 6.5 (777) -> 8.1 (480) |
| phone sideways | 3.3 (1,124) -> 13.8 (604) | 4.4 (1,078) -> 6.0 (975) |
| laptop 1920 x 1080 (CPU 4x) | 4.9 (773) -> 12.8 (964) | 4.1 (804) -> 6.2 (882) |

This lane's meter (touch drag at 16 ms, the phone upright, 4x, fog off), main fec6965c0 -> this build: the drag 3.2 fps (median 316.6, worst
933) -> 5.4 to 7.2 (median 66.7 to 166.6, worst 433 to 833) over five runs; the city's painting under the drag 6,627 -> 514 to 631 ms sampled;
the planner under the drag 1,798 -> 0; travel's worst frame 5,583 -> 717 to 1,250 ms. Fog ON (his real map): still 12.3, drag 8.6, pinch 4.7,
travel 2.6 (main not measured fog-on with this tool; the coordinator measures fog off). The raw profiles: records/map_engine_one/
profile_before_main_phone_portrait.json, profile_after_gpu_phone_portrait.json, profile_after_fog_on_phone_portrait.json; the meter's
lines: coordinator_meter_before_after.txt. Memory: the JS heap 58 to 108 MB, every canvas alive
146 to 200 MB (the iPhone's old line 224).

Pictures (rule 664, the three glasses, his late save, the map before a drag, mid-drag with the finger down, after the lift):
records/map_engine_one/drag_phone_portrait_before_middle_after.jpg, drag_phone_landscape_before_middle_after.jpg,
drag_widescreen_before_middle_after.jpg, looked at by this lane: the strip and the moved picture are one map, no seam, no coarse land, the sharp land past
the valley on the laptop's wide glass whole in all three; DESI's 'We need a place of our own' card is the game's own event, not this build.

## 5. THE GATE

NEW **THE MAP HOLDS ON HIS PHONE** (gates/the_map_holds_on_his_phone_gate.js, ~5 min, upright by default, --profile for the other glasses):
F1 the floor in records/map_engine_one/ratchet.json (standing at least 10, dragged at least 4.5 a second at 4x upright; heap at most 160 MB,
every canvas at most 220 MB; the floor only rises); G1 a real drag scrolls (13 scrolls, 0 whole paints measured); G2 the same picture at
four zooms; G3 no plan under his hand (45 to 76 waiting, 0 made); G4 a card's next plan left to the gaps; G5 the board waits. PLANTED in the
same page, each red: P1 the ground whole under the hand (0 scrolls, 6 to 9 whole paints), P2 the plans while the map moves (2 slices), P3 a
card that plans at once, P4 the board's tick, P5 a picture moved three pixels wrong (2.3 million pixels). Runs: 14 passed, 0 failed.

Rebased onto main 988826a38 (OUTSIDE TWO's 12/16k land, SPEED TWO's 12/16j fight) and run again there: 14 passed, 0 failed (standing
25.5, dragged 6.2 a second; 16 scrolls, 0 whole paints under the drag; heap 67 MB, every canvas 133 MB). DEMO BUILD 25/0, HANDOFF 10/0,
GATE REGISTRY 6/1 (the 62 old orphans red on main; this gate registered).

THE OTHER GATES THAT READ THESE FILES (rule 13(a)): THE GLASS NEVER WAITS --quick 10/0; THE ROAD OUT FOLLOWS THE GROUND 12/0; A PLAIN WAY TO
DROP A JOB 6/0; THE GROUND IS NOT REPAINTED BEHIND THE DOOR 3/0. RED ON CLEAN MAIN TOO, THE SAME LINES, NOT THIS BUILD'S (each run on a
worktree of main fec6965c0 the same hour): THE PINCH MOVES THE PICTURE 9/3 (G2, G3, G5: the same numbers on main), THE PHONE 265/9 (BREAK
CAMP and the fight's combat time, three glasses; 'nothing thrown': a drawImage TypeError, see s6), THE MAP CROSSES WITHOUT PAINTING ITSELF
AGAIN 4/1, R3 (the walk's median frame over its 170 ms line: main 500 and 450 ms, this build 483 and 450 ms, run alternately; its plant
P1 bites on both).

## 6. WHAT IS LEFT (named; mine unless said)

1. THE MEN ON THE MAP: the bands' men, the tolls, the crowd, the cart drawn every frame, each with his cut (mapDepthBlit): 1.4 s of a 6 s drag
   at 4x in software, 2.3 s of 13 on the GPU path. A man's cut picture kept with his cover and his pose (a pose changes six times a second at
   most, rule 400's twelve keys a bar), the far stop's bands at their own detail.
2. THE PLANNER'S PIECE: one plan 200 to 480 ms at 4x (the band rolled by the fight's whole setup 1.0 s of 1.9; the routes the rest); it still
   runs while the map stands. The roll in a worker; SPEED ONE's caution stands (the page's engine carries state from one roll to the next:
   measure the page's bands against the worker's first). JOBS / WORLD own the file; the cost lands on the map.
3. THE STANDING MAP: the browser's own painting of the page '(program)' 2.6 to 3.2 s of 6 standing at 4x in software; the crashbox hint's
   500 ms timer (0.9 s of 8.5 on the GPU path; it measures iframes for layout every tick).
4. THE PINCH: 2.2 to 4.7 a second (the picture laid at new sizes 1.9 s; at the far stop with the fog off every band's men).
5. THE WALK: 1.7 to 2.6 a second (the bands and the cart every frame).
6. THE drawImage THROW on clean main ('Failed to execute drawImage ... The provided value is not of type', THE PHONE's 'nothing thrown',
   the coordinator's meter) is the fight card's face (drawPortrait): row 1305, SPEED TWO's. Not the map's: the gate's E1 reads no page
   error on the map's own stretches.

TAB: RUN (the map).
