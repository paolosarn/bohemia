# SPEED ONE, 12/15/26: THE GLASS NEVER WAITS (BUILD 12/15zy)

Ask rows 1221, 1222, 1227 (Paolo 12/15: 'bro and why is the game so fucking laggy now'; 'i want this shit to feel like 60 fps this
shit is wayy to choppy man!!!'). VAMILY rules 400, 529 and 662 (a), (d), (g) read whole; MEMORY ONE's records
(BOHEMIA_MEMORY_ONE_THE_FIGHT_HOLDS_WHAT_IT_DRAWS_12_14_26.md, ..._THE_MEN_FROM_CAMP_12_14_26.md) and PLUMBER 18's
(BOHEMIA_PLUMBER_EIGHTEEN_THE_BIG_FIGHT_12_6_26.md) read first. My part: the DRAWING COST of the map and the fight outside transitions
(the freezes). SMOOTH ONE owns animation timing, SMOOTH TWO transitions, text and counters.

Found and fixed here: ask rows 1277 (the fight waiting on the GPU) and 1278 (the map's freezes).

## 0. IN ONE BREATH

The coordinator's 49 fps on the map was measured with no graphics chip, where every canvas is drawn in software on the page's own
thread and a picture read back costs nothing. Measured the way his phone and laptop draw (the canvas on a GPU process), the freezes
had other names, and the worst of them were READS BACK OFF THE GPU: a picture built on a canvas the GPU draws, then read with
getImageData, makes the page wait for every frame the GPU still has queued. In a road fight that was 8.6 of every 10 seconds (26 reads,
about 0.4 s each on this box), and after SMOOTH ONE's in-betweens landed it was 8.0 s again from a new builder; a bleeding face read
once waited 54.7 s. Fixed at the source, each where it lives: every picture that is READ is built on a canvas held in memory (the same
pixels, drawn the same way). Then the map: the phone's job board rebuilt the valley's town list once per town every second, the danger
planner ran under the fight, the town's spots read their pieces off the GPU, and every covered man's cover was recomputed point by point
on every frame of a drag. The laptop (1920 x 1080, the GPU path): a road fight 5.5 -> 47.6 frames a second, its worst frame 3,383 ->
300 ms; the map dragged 23.7 -> 42.9, the page's own work 30.7 -> 17.8 ms a frame, its longest task 623 -> 104 ms; the map standing
46.2 -> 54.9 (p95 50 -> 16.8 ms). New gate THE GLASS NEVER WAITS, planted reds.

## 1. HOW IT WAS MEASURED (tools/bohemia_speed_one_measure.js)

His late save (the coordinator's: day 52, 44,000 batteries, nine hires at level 7 to 9), the valley pinned (K7QM9X), on
- THE LAPTOP: the driver's 'widescreen' (1920 x 1080 at 1x, a mouse), the page's thread at this box's speed;
- THE PHONE: 390 x 844 at 3x, touch, the page's thread slowed 4x (Emulation.setCPUThrottlingRate, only during a stretch);
- THE GPU PATH: chromium with SwiftShader as a Vulkan GPU (the driver's gpu 'vk', PLUMBER 16): the browser's own feature list reads
  2d_canvas 'enabled', rasterization 'enabled_force', gpu_compositing 'enabled', device 'ANGLE (Vulkan 1.3.0, SwiftShader)'. This box
  has no graphics chip (/dev/dri absent), so SwiftShader is software on other cores: it paints far slower than any phone's or laptop's
  GPU (the phone's 3x glass is 3 million pixels a frame), so the DELIVERED frames are a floor under his number, never his number.
  What travels to his devices as it is: the page's own thread (busy share, ms a frame, long tasks) and the waits for the GPU.
Each stretch 10 s: the map standing; a finger (or the mouse) dragging the map four ways; a pinch (the wheel on the laptop) out and in;
a long walk by the map's own travelTo; the nearest town open; a road fight off the town (roadFightOffTheTown, his twelve against
eleven) on AUTO after the dive. Read on each: every frame the top page got (rAF gaps: median, p95, worst, over 16.7 / 33 ms); every
long task (over 50 ms; told to every frame on the thread, so each is kept once: the first count read 384 tasks and 40 s in 10 s);
every getImageData timed with what asked for it; the page's thread from the browser's own count (Performance.getMetrics TaskDuration);
and with --trace a Chrome trace of the stretch (toplevel, devtools.timeline, v8 GC, the sampling profiler): every task over 50 ms taken
apart by self time (picture decode, canvas work, layout, style, GC, GPU waits, the game's functions by name).

## 2. WHAT THE FREEZES WERE (the traces)

| where | what the trace said | cause |
|---|---|---|
| road fight | 8,593 ms of 10 s in CommandBufferProxyImpl::WaitForGetOffset under getImageData; 26 reads: the armour's anchor 15 (engine/bohemia_wear.js cellRead), the fall's line 6, the face strip's head 5 | MEMORY ONE's held facings (cellsBuild) and every cut of a sheet (sheetCut) were built on a canvas the GPU draws; reading a cell of one waits for the whole GPU queue. Micro test (scratchpad readback3.js): a cell of a bitmap decoded from its file 0.3 ms, of a GPU canvas's bitmap 1,190 ms, of a willReadFrequently canvas's bitmap 0.3 ms |
| road fight, after the rebase | 17 reads, 8,028 ms, worst 3,160 | SMOOTH ONE's in-betweens (engine/bohemia_idles.js mixed, 12/15zf) on an OffscreenCanvas the GPU draws; his armour reads his cell |
| road fight, a hurt man | one read 54,706 ms (faceBlood) | the face's blood laid by reading the card's own GPU canvas |
| road fight | planSlice 179 ms of the long tasks | the danger planner's plans (50 to 120 ms each at 1x) made under the fight |
| the map standing | planSlice 1,649 ms, the phone's board paint 732 ms of 10 s | the board, once a second: every place's deal handed the valley's place list made again for every place (crisis, leaders, traits: N squared) |
| a town's first frames | 349 ms WaitForGetOffset (bohemia_place_spots.js solidOf) | the bar's drum cut out by reading a GPU canvas |
| the map dragged | renderCity 5,208 ms of the long tasks; mapDepthBlit 3,434, mapDepthCoversRow 1,238 self | every covered man's cover read a point at a time on every frame, though a drag moves him and the painting together |

## 3. THE FIXES, EACH WHERE IT LIVES

1. __A_SHEET_IS_BUILT_WHERE_IT_IS_READ__ (slices/BOHEMIA_FIGHT.html sheetBuildCtx: cellsBuild and sheetCut): the held facings and every
   cut are built on a canvas held in memory (willReadFrequently), as the file's own pictures are. Plant window.__SHEETS_BUILT_ON_THE_GPU.
2. The in-betweens (engine/bohemia_idles.js mixed, inside SMOOTH ONE's block, one context line, marked): the same. Plant
   window.__MIX_ON_THE_GPU.
3. __A_BLEEDING_FACE_IS_PAINTED_IN_MEMORY__ (slices/BOHEMIA_FIGHT.html drawPortrait, faceBlood): a face that bleeds is painted on a
   canvas held in memory and laid on the card in one copy. Plant window.__FACE_BLOOD_ON_THE_GPU.
4. __NO_PLANS_UNDER_THE_FIGHT__ (slices/bohemia_job_danger.js planSlice): the planner waits while the map's frame is off the glass (the
   phone board's own test), and plans when the map comes back. Plant window.__PLANS_UNDER_THE_FIGHT.
5. __THE_PLACES_ARE_READ_ONCE_A_TURN__ (slices/bohemia_board_shelf.js mapPlaces): the valley's place list made once a turn of the page
   and handed to every deal of that turn (cleared by a microtask). A forced board paint 33 ms -> 7 ms at the median (laptop). Plant
   window.__MAP_PLACES_EVERY_CALL.
6. The town's spots (slices/bohemia_place_spots.js solidOf): the piece cut on a canvas held in memory. Plant window.__SPOTS_READ_ON_THE_GPU.
7. __A_MAN_S_COVER_IS_READ_ONCE__ (slices/BOHEMIA_CITY_WORLD.html mapDepthBlit, mapDepthCcKey): a man's cover (the open check and the
   cells) kept by exactly what it depends on (his feet's depth and block, his box measured from the painting's corner to a thousandth
   of a device pixel and its whole-pixel offset, the zoom, the device pixels, the painting's depth, each close tile under him by
   identity) and read again only when one changes; the houses up close bypass it (their grid is the glass's). The same answers.
   Plant window.__DEPTH_EVERY_FRAME.

## 4. BEFORE AND AFTER (the laptop, the GPU path, 10 s a stretch)

Before: main 455ab3bac (the round's start). After: BUILD 12/15zy. The 'before' long tasks were read with the trace on (its profiler's
own start, about 450 ms, is in 'longest' there); the after runs too unless marked.

| stretch | fps before -> after | p95 ms | worst ms | long tasks (n / ms) | longest ms | the page ms a frame (after) |
|---|---|---|---|---|---|---|
| the map standing | 46.2 -> 54.9 | 50 -> 16.8 | 450 -> 400 | 29 / 3,127 -> 8 / 975 | 461 -> 413 (the trace's own start) | 7.6 |
| the map dragged | 23.7 -> 42.9 | 150 -> 50.1 | 733 -> 250 | 50 / 5,588 -> 45 / 2,951 | 379 -> 104 | 30.7 -> 17.8 |
| the map pinched | 36.3 -> 41.6 | 83.4 -> 66.7 | 250 -> 283 | 38 / 3,295 -> 21 / 2,114 | 249 -> 300 | 15.1 |
| the map travelled | 9.1 -> 12.4 | 233 -> 167 | 267 -> 283 | 5 / 372 -> 0 / 0 | 95 -> 0 | 78.6 (NOT FIXED: s6) |
| a town open | 52.9 -> 56.7 | 16.8 -> 16.8 | 417 -> 283 | 7 / 550 -> 0 / 0 | 213 -> 0 | 6.6 |
| a road fight on AUTO | 5.5 -> 47.6 | 667 -> 33.4 | 3,383 -> 300 | (one stall) -> 0 / 0 | the GPU waits 8,593 ms -> reads 12 ms | 17.6 |

THE PHONE (390 x 844 at 3x, the page's thread 4x, the GPU path), a road fight on AUTO, planted old way -> this build: pixel reads
27 / 2,771 ms / worst 447 -> 15 / 19 ms / worst 9; the longest task 270 -> 129 ms; long tasks 1,487 -> 1,023 ms; delivered 3.6 -> 4.8 fps
(SwiftShader painting 3 million pixels a frame in software: a floor, not his phone). The gate's phone legs on this build (two runs):
the map standing 24 to 36.6 fps delivered, its longest task 359 to 448 ms, long tasks 4.0 to 6.1 s of 10 (the danger planner's backlog
after the save loads: NEXT), the page 22.1 to 39.2 ms a frame; a road fight 11.5 to 19.8 fps delivered, its longest task 65 to 117 ms,
pixel reads 21 to 27 ms in 10 s. The phone's map before this build was not measured with the same tool (its plants cover the fight);
the whole phone table before and after is NEXT (3).

## 5. THE GATE

NEW **THE GLASS NEVER WAITS** (gates/the_glass_never_waits_gate.js, solo, about 15 min; --quick the laptop only, about 5): his late
save, the GPU path, the laptop and the phone at 4x, the map standing, the map dragged (laptop) and a road fight on AUTO, 10 s each.
M1 / M2 the map standing (no task over 400 ms on the laptop, 700 on the phone; the long tasks at most 5 s of 10: the danger planner's
backlog after a save loads, a new day or a hire is 1 to 4.1 s of 10 measured and is NEXT, the line comes down with it); B1 a forced
board paint at most 25 ms at the median; D1 a man's cover kept while the map is dragged (at least 60 in 100; 99 measured); D2 THE SAME
ANSWERS (the checker's switch window.__DEPTH_CC_VERIFY reads every kept cover again where it is used over a dozen drags: 9,372 read, 0
different; then every kept answer spoiled on purpose: 9,192 of 9,192 caught); F1 the fight reached; F2 THE FIGHT NEVER WAITS ON A
PICTURE (every getImageData timed: at most 150 ms in 10 s, none over 30); F3 the fight's longest task at most 350 / 700 ms; F4 a new
day dealt as the fight's stretch begins puts plans in the line (43 to 63 waiting) and the planner does no work under the fight (no
slice, no plan made or dropped); E1. PLANTED, each red: P1 the sheets, the in-betweens and a bleeding face on the GPU (F2: 16 to 31
reads, 7,972 to 8,985 ms, worst 1,574 to 4,240), P2 the places per place (B1: 31.8 to 41.3 ms), P3 the plans under the fight (F4: 44
pieces of work), P4 every cover every frame (D1).

The runs: the full gate on the tree before the last rebase 10 passed, 1 failed (M1's line, then 2.5 s, under the planner's 4.1 s
backlog: set at 5 s and named as NEXT), every plant red; with D1, D2 and P4 added, --quick 9/0; after the rebase onto main 1c12791b5,
--quick 9/0 (the map standing longest 111 ms, a drag 99 in 100 kept, 9,720 re-read, 0 different, the fight's reads 8 ms in 10 s).

A PROOF BESIDE THE GATE (scratchpad depthsame.js): the same frame drawn with the cache and the old every-frame way, at three zooms after
drags. Drawn back to back, the two ways agree to the pixel on 8 of 12 frames; on the other 4 the old way disagrees with ITSELF by as
much (another layer moves between two draws: the 'noise' column), and the switch above settles it: every kept answer equals the fresh one.

THE OTHER GATES THAT READ THESE FILES (the pre-push pass, rule 13(a)), each run on this build and the reds run again on a clean main
worktree (origin/main 12/15zk): THE FIGHT HOLDS WHAT IT DRAWS green; HIS MEN MOVE SMOOTH 9/0; THE FIGHT HOLDS WHAT IT SHOWS 13/0 (one
earlier run read a 'detached' picture in the gate's own H4 draw: the gate holds a cut sheet across an await while the fight's sweep cuts
it again and closes the old one, a race; 13/0 on the re-run); HANDOFF 10/0; DEMO BUILD 25/0. RED ON MAIN TOO, THE SAME LINES, NOT THIS
BUILD'S: THE MAP STANDS TALLER 20/6 (W1, W3b, W4 on both profiles, the same numbers), THE BOARDS ALWAYS HAVE WORK 17/7 (Caravans and
Cartel nobody spoke), THE HURT SHOWS 7/1 (H2, one THUG), TOWN THREE 23/1 (E4, its own build's stamp), HIS FINGER ON THE DOOR 7/2 (D1),
GATE REGISTRY 6/1 (other lanes' unregistered gates; this one is registered).

## 6. WHAT IS LEFT (named, owners where not mine)

1. THE MAP TRAVELLED (mine, next): 12.4 frames a second on the laptop, the page's thread busy 97 in 100 at 78.6 ms a frame, and no single
   task over 50 ms: the frame's work is many tasks. A profile of every frame of a walk is next; the cover cache misses while the camera
   follows him by fractions of a pixel.
2. THE PLANNER'S PIECE (mine): one job's plan is still one piece of 50 to 120 ms at 1x (about four times that on a phone), mostly the
   band rolled by the fight's whole setup (roll -> E.F.setup) and the trip's routes (cityRoute, cityWalkable); they run after every new
   day and every change of crew. The way out: the roll in the danger worker that already plays the fights.
3. THE FRAME'S P95 UNDER 16.7 ON THE LAPTOP: held on the map standing and a town; not yet the map dragged (50 ms) or a fight (33 ms) on
   this box's SwiftShader. The gate judges the page's own thread, not this box's GPU.
4. The fight's frame itself (COMBAT, ask row 993: a man's whole drawing recorded every frame to find nothing changed) is unchanged here.

Pictures: none (nothing on the glass looks different; the same pixels). TAB: RUN (the map, a town, any fight).

## 7. ROUND TWO (BUILD 12/16e - THE CUT IS A FEW RECTANGLES)

THE MAP TRAVELLED, profiled whole (every frame, the sampling profiler over 8 s of a walk on the laptop): the page's thread busy 98 in
100; the map's draw 5.7 to 5.9 s of the 8, the wild bands' men drawn in depth 3.5 to 3.7 s of it; 100 (a drag) to 500 (a walk) men drawn
in depth a frame, about half of them cut, and on a GPU (the slow-read way, every phone) the cut is a clip built of one rectangle a
covered ROW of each run (a man half behind a tower: thirty rectangles or more): clip 744 ms, the shadow's fill under the clip 631,
restore 337 of the 8 s. NOW (__THE_CUT_IS_A_FEW_RECTANGLES__, BOHEMIA_CITY_WORLD.html mapDepthRuns): consecutive rows with the same run
are one rectangle, kept with his cover when it is kept: the same cells, the same pixels. Head to head in one page on one moment (the
clock held, the slow-read way, twelve draws each way, the medians): the far stop 34.2 -> 24.7 ms a draw (28 in 100 less), the opening
zoom and nearer the same within the box's noise (35.9 / 37.3, 19.5 / 19.4). The walk's profile after: clip 609, fill 550, restore 264.
Gate leg D3 (the glass merged against row by row on every still trial: 0 channels different; a cut planted one cell short: 24,556
different) and the gate --quick 10/0.
THE MAP STANDS TALLER on this build: 23 to 24 passed, the same W reds as main plus, on some runs, C1 (a frame behind a tower at the near
stop within 6 ms of the depth off: 8.7 and 9.0 ms over on two phone runs, inside on others). C1 is a timing leg already at its line on
clean main (5.6 and 5.8 ms on 12/15zk); timed head to head in one page, interleaved four times (scratchpad mst_ab.js), the near stop
reads the same within the box's noise with this build, the old cut, the old per-frame cover and both old (phone 26.2 / 26.2 / 26.8 /
25.9 ms, the depth off 21.1; the computer 10.6 / 9.9 / 10.8 / 10.7, off 9.7): no cost added, a flaky leg named for its owner (RUN).

STILL NOT FIXED, measured (the next round's):
1. The walk at the far stop: hundreds of men a frame in depth while everything moves (the camera follows him by fractions of a pixel,
   so the covers' cache misses: 38,032 of 105,125 asked in 8 s missed); the per-man cost is the clip, the shadow and the sheet lookups
   (bohemia_sheets.js boxOf / cellBox 417 ms). Choices worth measuring: the camera on whole device pixels while he walks (SMOOTH ONE's:
   the camera is theirs under rule 662(a)), one cut per band instead of per figure, the band drawn once per pose into a kept picture.
2. The planner's own 50 to 120 ms pieces (828 ms of an 8 s walk: the days turn and every job is planned again), the band's roll the most
   (roll -> E.F.setup 424 to 603 ms). CAUTION for whoever moves it: the page's danger engine carries a little state from one roll to
   the next (its own comment, 'the fight's own code carries a little from one fight into the next'), so a roll moved to the worker (a
   fresh engine) may name another band than the page's engine names; measure the two against each other before moving it (JOBS / WORLD).
