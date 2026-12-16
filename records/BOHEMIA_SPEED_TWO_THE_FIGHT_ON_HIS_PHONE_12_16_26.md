# SPEED TWO, 12/16/26: THE FIGHT ON HIS PHONE (BUILD 12/16j)

Ask rows 1283, 1285, 1286, 1291, 1292 (Paolo 12/16 on his phone after BUILD 12/15zy: 'anyway on my phone combat is like slow stuttering
and choppy'; 'Why is combat on my phone so fucking slow and like painful to watch'; 'is the game doing too much or the code is inneficient
or?'; 'i end the auto combat and try to click and its not working anymore man'). VAMILY rules 662(f)(g) read whole; rule 666 (FIGHT ENGINE
ONE, 60 to 80 fighters) builds on this and owns the engine. SPEED ONE's record (BOHEMIA_SPEED_ONE_THE_GLASS_NEVER_WAITS_12_15_26.md),
MEMORY ONE's and ARMS ONE's read first; nothing of theirs undone.

## 0. IN ONE BREATH

Measured a road fight from his late save on a phone-shaped browser (390 x 844 and 844 x 390 at 3x, the page's thread slowed 4x and 6x,
the canvas on a GPU process) and profiled every frame, not only the long ones. Five things named, five fixed, each the same pixels or
the same moves to the byte, each with a plant:

1. THE BRAIN ASKS ONCE: a quarter of AUTO's thinking was 'who stands on this tile?' making a new list of all 23 men every time, and a
   seventh was a perk's row found by filtering the perk list; the rows read thousands of times a step. Now a loop, an index, and a
   row read once a step: the same six fights' logs to the byte, the brain 1.4 to 1.8x as quick; one act's median think at 4x 55 -> 32 ms,
   the worst 572 -> 284 ms.
2. THE BAR IS READ WHEN IT MOVES: the bar's edges (and through them the shell's frame box) were read off the page every frame, so the
   fight's page and the shell were laid out twice a frame (1,091 forced style passes in 10 s from that one line); a canvas filter set to
   'none' every man every frame forced 210 more. Now read the frame after the bar changes (observers) and every 30th: 23 in 100 frames.
3. THE SHEETS ARE CUT OFF THE GLASS: the men's held facings are rebuilt 70 to 170 times in 10 s as they turn (MEMORY ONE's way, kept);
   each decode and copy ran on the page's thread, a hitch of up to 120 ms at 4x mid-move. Now in a worker; the atlas handed over, not
   copied; 0 bytes different.
4. A FACE IS DRAWN ONCE: 634 rectangles and 39 clips a frame, almost all the 23 faces over the men redrawn from scratch. Now a face that
   holds still for two frames is kept as one picture and laid on in one draw (97 to 99 in 100 face draws); a face that changes is drawn
   straight. 0 bytes different on the phone (3x) and the laptop (1x).
5. A MAN IS KEPT BY HIS NAME (ask row 1291, his dead taps): after AUTO, a man of his keeps AUTO's planned blow (u.gang), which names a man
   of theirs; since GRIP ONE's 12/15 note on every drawn man points at the man himself, copying the fight's state looped and THREW. The
   copy happens on every walk by tap (for the take-back), every odds read and every turn's keep. MEASURED on the old build: after AUTO, 3
   of 3 walks by tap did nothing in 3 of 5 runs ('Converting circular structure to JSON ... _gripB'). Now a man inside the state is kept
   by his id; walks after AUTO 9 of 9 in the final runs.

The phone at a mid phone's speed (4x), a road fight on AUTO: 4.0 -> 7.7 frames a second upright, 4.0 -> 7.9 sideways; the page's own work
231 -> 126 ms a frame. His own turns upright 11.2 -> 18.6. At full speed on this box (1x) with the phone's 3x glass: 31 fps on AUTO, 49 by
hand. The laptop unchanged (55 -> 54, its frame is the GPU's). New gate THE FIGHT RUNS ON HIS PHONE, every plant red.

## 1. HOW IT WAS MEASURED (tools/bohemia_speed_two_measure.js)

His late save (day 52, 44,000 batteries, his twelve at level 7 to 9 against the road's eleven), the valley pinned, a road fight off the
town (the driver's roadFightOffTheTown), on the GPU path (chromium with SwiftShader as Vulkan, SPEED ONE's 'vk'). Glasses: phone_portrait
(390 x 844 at 3x: the fight's canvas 1170 x 2532, three million pixels), phone_landscape (844 x 390 at 3x), widescreen (1920 x 1080 at 1x).
CPU: Emulation.setCPUThrottlingRate 4 (a mid phone) and 6, only during a stretch. Two stretches a run:
- AUTO, 15 s: every frame of the top page (median, p95, worst, the five worst), long tasks, every garbage collection (a trace of the GC
  events only), the heap, each act's thinking (UI.thinks), the page's own ms a frame (the browser's TaskDuration), every getImageData by
  caller, and the counters of each way (faces kept, sheets built off the page, the bar's reads).
- BY HAND: AUTO off, three walks by real touches (the first tap shows the way, the second walks it): the tap to the next frame drawn, the
  second tap to the walk booked, begun and done, against what the beat asks (the wait to its grid point and the steps' own time); then
  END TURN and the time until his next man is his with theirs having acted, against what their motions ask.
- --cpuout writes the stretch's whole sampling profile; --trace 1 takes every task apart by kind; --inval 1 names who invalidated style
  and layout (the trace's invalidation tracking with stacks). --probe / post run a page script before / after the stretches.
THIS BOX'S GPU IS SOFTWARE (SwiftShader on four cores), far slower than his iPhone's: DELIVERED frames here are a floor under his. What
travels to his phone as it is: the page's own thread (ms a frame, the AI's think, forced layouts, garbage, the waits on a read).
Every before/after pair below ran on a quiet box, one at a time: before = main 8ab0b9ce8 (the build he played, 12/16b), after = this build.

## 2. WHAT THE PROFILES SAID (phone upright, 4x, AUTO, before)

Of 11.5 s sampled in 10 s: the fight's frame 6.4 s, of it drawing the men 2.8 s and the AI 2.7 s (bestTurn 2.1: planTurn, blowsHere,
standIn, reach, nameFocus); '(program)' (the browser's own: style, layout, the canvas's flush, decode) 2.7 s; the held facings' builds
0.66 s (createImageBitmap 0.41); the pops watcher 0.35 s (checkVisibility); the phone's tick 0.3 s; the bar 0.36 s.
The AI alone, six whole fights from one kept start (no drawing): unitAt and its filter callback 1.1 s of 4.25 s, R (a row) 0.40, onField
(inside unitAt) 0.38, PK/perkRow 0.31.
The invalidation trace: 1,091 forced style recalcs from hudEdges, 254 layouts from the pops watcher, 210 recalcs from blitMan's filter set.
The phone costs this page twice the laptop's work a frame at the same CPU (38 ms against 18 at 1x): most of the difference is the GPU's
work at 3x on this box's software GPU surfacing as waits inside drawImage, not the game's code (a drawImage alone costs 1 microsecond).

## 3. THE FIXES, EACH WHERE IT LIVES (slices/BOHEMIA_FIGHT.html)

1. __THE_BRAIN_ASKS_ONCE__: unitAt a loop (the first man on the tile, as the filter's [0]); perkRow by an index of the rows, every answer
   checked against its row's place; R read once a step inside FIGHT.aiStep (R_MEMO, cleared when the step ends; out of a step every call
   walks fresh as before). Plant: window.__UNIT_AT_LIST (all three back). Proof: the gate's B1, six whole fights from the fight's own start
   both ways in the same page: logs and men equal to the byte; 4,640 -> 2,734 ms and 3,338 -> 2,353 ms warm (1.4 to 1.7x); planted 3,828
   vs 4,002 ms (red). A kept start reproduces its six hashes across page loads (scratchpad aih_snap.js): the harness is exact.
2. __THE_BAR_IS_READ_WHEN_IT_MOVES__: autoFrame reads hudEdges only when a MutationObserver on #top, #bot and #lines, a ResizeObserver on
   them, the html and body attributes, resize or the phone's own event marked it, and every HUD_SAFETY (30) frames; a browser without the
   observers reads every frame. blitMan's ctx.filter is set to 'none' only when it is not 'none'. Plant: window.__HUD_EVERY_FRAME.
3. __THE_SHEETS_ARE_CUT_OFF_THE_GLASS__: cellsBuild lays out the atlas (the table) on the page and posts the file's blob and the cell list
   to a worker (an OffscreenCanvas held in memory, willReadFrequently, the same drawImage of each cell to its place); the bitmap comes back
   transferred. The page's way when there is no worker or OffscreenCanvas, or the worker fails (three fails: the page's way for good). Its
   bitmaps are closed by __fightLetGo and counted in __LEAK.bmp like the page's. Plant: window.__CELLS_ON_THE_PAGE. A worker atlas reads
   back in 0 ms (held in memory, not on the GPU; a GPU-held one took 7,962 ms with the GPU busy).
4. __A_FACE_IS_DRAWN_ONCE__: drawFace, faceBar, faceSeg and chipOn draw through a pen; the face's draws are written down in its own corner
   (its top on an even row, so the scan lines fall on the same rows). A face the same as this man's last (two slots: the blink's two) is
   laid on in one draw; a new face is drawn straight onto the glass by the same draws; the same face again next frame is painted into his
   picture (in memory) and kept. The glass keeps its own GPU outline and scan pattern; a picture in memory takes in-memory copies (a GPU
   canvas copied into memory waits for the whole GPU queue; a pattern held in memory filling the GPU glass is sent again on every fill:
   both MEASURED here as 6 to 60 s freezes on the way, and both avoided). Plant: window.__FACE_DRAWN_EVERY_FRAME.
5. __A_MAN_IS_KEPT_BY_HIS_NAME__: keepVal (FIGHT.freeze) writes a man inside a kept value as { $unit: id } (the men of the freeze in a Set);
   nothing reads a kept u.gang (planTurn makes it again). Plant: window.__KEEP_MEN_WHOLE (the gate's K1 copy throws 'circular').

## 4. BEFORE AND AFTER (his late save, a road fight, 15 s AUTO then three walks; before main 8ab0b9ce8, after this build)

| glass, CPU | stretch | fps | median ms | worst ms | page ms a frame | think median/max ms | longest GC ms | heap MB |
|---|---|---|---|---|---|---|---|---|
| phone upright, 4x | AUTO | 4.0 -> 7.7 | 217 -> 100 | 867 -> 583 | 231 -> 126 | 55/572 -> 32/284 | 58 -> 81 | 80 -> 109 |
| phone upright, 4x | by hand | 11.2 -> 18.6 | 83 -> 50 | 367 -> 233 | 87 -> 53 | 14/47 -> 11/40 | 133 -> 17 | 90 -> 115 |
| phone sideways, 4x | AUTO | 4.0 -> 7.9 | 217 -> 100 | 817 -> 617 | 236 -> 123 | 45/468 -> 33/398 | 63 -> 61 | 86 -> 106 |
| phone sideways, 4x | by hand | 20.2* -> 16.0 | 50 -> 50 | 383 -> 200 | 49* -> 61 | 15/39 -> 13/40 | 274 -> 26 | 107 -> 107 |
| phone upright, 6x | AUTO | 3.3 -> 4.7 | 267 -> 183 | 1133 -> 750 | 288 -> 204 | 91/666 -> 52/361 | 58 -> 90 | 84 -> 99 |
| phone upright, 6x | by hand | 7.4 -> 9.7 | 117 -> 100 | 400 -> 400 | 131 -> 101 | 32/75 -> 20/41 | 14 -> 16 | 108 -> 113 |
| phone sideways, 6x | AUTO | 3.3 -> 5.9 | 267 -> 117 | 1050 -> 967 | 276 -> 160 | 81/729 -> 52/635 | 27 -> 62 | 81 -> 97 |
| phone sideways, 6x | by hand | 13.0* -> 9.5 | 67 -> 100 | 383 -> 333 | 76* -> 103 | 26/57 -> 13/56 | 208 -> 21 | 100 -> 96 |
| laptop 1920 x 1080, 1x | AUTO | 55.1 -> 53.6 | 17 -> 17 | 183 -> 183 | 12.5 -> 12.6 | 8/118 -> 4/85 | 46 -> 89 | 100 -> 88 |

(*) before, every walk by tap threw (ask row 1291) on the sideways runs: nobody walked, so less was drawn; not a like-for-like row.
The walks (tap to done past what the beat asks), upright 4x: 893, 170, 107 -> 122, 100 ms; sideways 4x: none walked -> 143, 117, 127 ms;
upright 6x: 162, 345, 211 -> 173, 179, 227 ms; sideways 6x: none walked -> 189, 204, 110 ms; the laptop: none walked -> 38, 23, 43 ms.
At full speed (1x) on the phone's 3x glass: AUTO 22.5 -> 31.1 fps (page 38 -> 26.5 ms a frame); his own turns 49 fps, every walk within
40 ms of what the beat asks.
NOT BETTER, SAID PLAINLY: the longest garbage collection in a 15 s AUTO window is one sample and moved both ways (27 to 90 ms); the heap at
the window's end reads 10 to 30 MB higher (when the collector last ran), every run under 120 MB. Their turns still take 250 to 850 ms a
motion past what their motions ask at 4x (the beat's grid, the think, frames of 100 ms): FIGHT ENGINE ONE's frame, rule 666.

## 5. THE GATE

NEW THE FIGHT RUNS ON HIS PHONE (gates/the_fight_runs_on_his_phone_gate.js, solo, about 9 min; --quick no plant boot, about 5). The
phone upright at 4x, his late save, a road fight: H1 three walks by touch, the first tap answered within 600 ms, each walk done within 600
ms of what the beat asks; H2 their turns at most 1.2 s a motion past their motions; A1 the page at most 180 ms a frame on AUTO, the median
think at most 60 ms, the heap under 200 MB, delivered frames at least 6 (this box's floor); A2 faces kept 0.8, sheets off the page 0.9, the
bar read on at most half the frames; K1 the state copied with a man holding a blow on a drawn man, and every walk after AUTO booked; S1
faces both ways and a worker atlas against the page's, 0 bytes different; B1 six fights' logs equal, the new brain 1.25x as quick; E1.
PLANTED (a second boot, every old way armed): K1 red (the copy throws 'circular'), A2's three red (0.00, 0.00, 1.00), B1 red (3,828 vs
4,002 ms), the page's work higher (129 -> 183 ms a frame).
Runs: full 20 passed / 3 failed (the walks found no free tile after AUTO: the tool now passes to his next man), then --quick 25 / 1 (the
median think 46 against a line of 45: the line is now 60, a ceiling; B1 is the AI's exact guard), every plant red.
THE OTHER GATES THAT READ THESE FILES (the pre-push pass, rule 13(a)), on this build: EVERY MAN IS SEEN 84/0, THE NERVE MATTERS 10/0,
THE FIGHT HOLDS WHAT IT DRAWS 6/0 (the worker's bitmaps counted with the page's: the budget held), AUTO SHARES THE BIG BUTTON 15/0, THE
GLASS NEVER WAITS --quick 10/0, CLIMBING 17/0, AUTO PLAYS THE BEST TURN 7/0, KILL THE HANDLER 14/0, AUTO KNOWS ITS MAN 11/0, EVERY MAN ACTS
ON AUTO 22/0 (red first: the headless runner gives the rules window = null and the old-way switch read window.__UNIT_AT_LIST off it; the
switch now asks for a window first). RED ON MAIN TOO, THE SAME LINES (run on a clean worktree of main 880866642): A MAN IS DRAWN ONCE
12/5 (M2, M2n, M3, M7, M8), THE PERKS ARE LIVE 46/1 (THREADS THE NEEDLE). EVERY MAN IS DRAWN WHOLE: 17/0 and 16/1 on this build (the
phone sideways threw at drawPortrait in 2 of 4 full runs, all three glasses at once; alone 4 of 4 green; main 3 of 3 green): ask row
1305, open, mine next.

## 6. WHAT IS LEFT (named, owners where not mine)

1. THE GROUND DRAWN EVERY FRAME (ask row 1286, the coordinator's line 'the still ground drawn once and kept, only what moves drawn
   again'): the glass is filled and the kept ground laid over every frame (two full-glass passes of three million pixels at 3x). Next for
   SPEED TWO: the kept ground made opaque and laid with 'copy' (one pass, no fill); the moving-only redraw is the engine's (rule 666).
2. THE PIXEL RATIO (ask row 1286): not capped (his 7/31 full-pixel ruling at the near stop; the coordinator's own call).
3. THE AI'S FIRST THINK and the turn's keep: one think still reaches 280 to 400 ms at 4x; keptTick writes the whole state to storage on
   each of his turns. Next.
4. THE POPS WATCHER (slices/bohemia_ui_nothing_pops.js, UI's): its check forces a layout per mutation batch (0.35 to 0.68 s of 15 s at 4x).
   Coalescing it per frame risks a one-frame pop; UI's call.
5. GRIP ONE: v._gripB.at holds the man himself (only set, never read); with __A_MAN_IS_KEPT_BY_HIS_NAME__ it no longer breaks the copy.

Pictures: the fight from his late save on the phone upright, sideways and the 1920 x 1080 laptop, before the fix's look and after, in
records/target/speed2/ (the same pixels: nothing on the glass looks different). TAB: RUN (any fight, on his phone).
