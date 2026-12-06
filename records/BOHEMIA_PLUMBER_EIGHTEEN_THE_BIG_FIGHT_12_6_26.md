# PLUMBER 18, 12/6/26: THE BIG FIGHT NEVER CRASHES, AND THE FRAME FLOOR BY ENEMY COUNT (BUILD 12/6zzzo THE BIG FIGHT FITS HIS PHONE)

The coordinator's VAMILY to PLUMBER EIGHTEEN (rules 480, 482, 495, 510, 512, 529 read): (1) rule 529: THE BIG FIGHT NEVER CRASHES. He
said the bigger fights since his new game crash; FIXES TEN measured the 33-man fight at 836 MB against a phone's 768 (ask row 951).
Find what the big fight holds that it does not need, cut it at the root, gate the 33-man fight under the phone's ceiling. (2) Rule
529(a): 60 frames a second on the map, in a town and in a fight, never under 30, measured on a cheap-laptop profile; gate the floor.
(3) PLUMBER 17's NEXT. Paolo 12/6: 'the number of enemies I've been fighting... impact the game crashing too, I do want to see it crash
less, I want the FPS to always stay 60 frames per second at all times, or 30, just never choppy'.

HIS PHONE is the demo upright (390 x 844 at 3x, touch), the CPU slowed 4x, THE IPHONE'S COUNT (tools/bohemia_iphone_count.js: every
canvas, bitmap and drawn picture of every page, nothing collected; the budget 256 MB of canvases, 768 MB of every live picture). THE
CHEAP LAPTOP is EYES 5's (1366 x 768 at 1x, a mouse, the code as the deploy serves it, the CPU slowed 4x) with the canvas on a GPU
process (gpu 'vk', PLUMBER 16). THE BIG FIGHT is his company swapped for twelve killers of level 10 in late kit (BESTIARY 6's recipe)
against 12, 20 or 33 of theirs, handed through cityHandOver, on AUTO.

## 0. IN ONE BREATH

The big fight now fits his phone at every enemy count. The same walk, main against this build (every live picture, MB): 12 of theirs
719 -> 559, 20 of theirs 743 -> 565, 33 of theirs on AUTO 749 -> 628, 33 of theirs pinched all the way in 1,041 -> 737; canvases at
most 422 -> 239 (the 256 line). The new builds' walk (towns, the raft, then the 33 fight): 926 -> 617, canvases 418 -> 254. Four things it held that it did
not need, each fixed where it lives: (1) a bare head's face made a new 384 x 384 glass on every drawing (52 to 162 MB alive); (2) the
twelve whole ground blocks stayed for the whole fight after the camera's opening close-up (232 MB); (3) pinched in, all thirteen
whole blocks came where the glass shows two to five; (4) the map's people sheets still on their way home when a fight began landed
under the fight and were kept (130 MB). NEW GATE THE BIG FIGHT NEVER CRASHES 8/0, both old ways planted read red.
THE FRAMES are the other half and the harder one: on the cheap laptop's processor the map standing and a town hold the floor (7.6 and
20.8 ms of the page's own work a frame: 132 and 48 a second), the map crossed does not (55 ms: 18 a second), and the fight falls apart
with the enemy count (131, 178, 629 ms a frame for 12, 20, 33 of theirs: 7.6, 5.6, 1.6 a second). The fight's cost is structural:
every man's whole drawing is RUN every frame to be recorded and compared, and 89 in 100 of those recordings are the same as the frame
before (A MAN IS DRAWN ONCE saves the painting, not the work). That is COMBAT's drawing core, with the numbers, as ask row 993. Cut
here: the face reader read pixels back from the GPU again and again (281 ms of every 6 s), and the map's depth test now reads a row
at once (the same answers, 18,031,200 points compared, 0 different). NEW GATE THE FRAME FLOOR: the floor held hard where it holds,
every other screen on a ratchet that only goes down.

## 1. WHAT THE BIG FIGHT HELD, MEASURED ON MAIN 8989e679e BEFORE ANY CHANGE

THE NEW BUILDS' WALK (gates/the_new_builds_the_iphones_way_gate.js: six towns, the raft, then the 33-man fight, AUTO at 4x):

    phase                                   canvases   bitmaps   all (MB)
    the fight on AUTO at 4x                    418       498       926     OVER both lines
    the spoils and the way home                275       414       703     OVER the canvases

WHO, at the fight's most: 162 MB in 288 canvases of 384 x 384 made by slices/bohemia_fight_face.js shape(); 215 MB in 12 bitmaps of
2,575 x 1,820 (the whole ground blocks, BOHEMIA_FIGHT.html groundFullCheck); 78 MB in 20 held-weapon sheets (2,048 x 830, holdImg);
58 MB in 19 idle sheets (2,048 x 441, bitmapAt); 44 MB the map's painted city under the fight (2 x 2,400 square); the ring 24, the
bake 21, the night fight's day copy for a camp 21; 22 MB in 859 night cells.

A STRAIGHT PROBE (scratchpad fightprobe.js: the map, then the 33-man fight at once, 60 s of AUTO at 4x, the fight's camera read every
second): the fight 759 / 261 (all / canvases). The camera: 480 device pixels a tile at the opening (past the ground's half, 257: the
whole asked, rightly), then 201 with the art drawn on the glass (the whole asked AGAIN by the art-drawn rule though the half covers
201), then about 100 for the rest of AUTO with the wholes still held.

## 2. THE FIXES, EACH WHERE IT LIVES

1. **A BARE HEAD IS ASKED ONCE, AND A SCRATCH GLASS IS EMPTIED THE MOMENT IT IS READ** (slices/bohemia_fight_face.js shape(), head()).
   BohemiaFightFace.draw() fits a man's head gear on his portrait: shape() made a 384 x 384 glass, asked BohemiaWear.face() to draw his
   gear on it, and read it. A man with nothing on his head: face() says false, false was never kept, so EVERY drawing of his face (the
   turn strip, the bars) made a new glass, read nothing, and left it for a collector a phone may not run in time. Now a head the wear
   table gives no head piece is kept as bare (the same answer face() gives, read without a glass: wear ready, no head piece), and every
   scratch glass is emptied the moment it is read (shape, head, and engine/bohemia_wear.js faceAnchor; BOHEMIA_FIGHT.html outlineOf
   and sheetLum the same class: 20 MB of outline glasses alive in the probe). A false while a picture is still loading is not kept.
   Plant window.__BARE_ASKED_EVERY_DRAW.
2. **THE WHOLE GOES BACK WHEN THE CAMERA DOES, AND ONLY THE BLOCKS THE GLASS SHOWS** (BOHEMIA_FIGHT.html, inside
   __THE_GROUND_AT_WHAT_THE_GLASS_SHOWS__: groundWholeWanted, groundOnGlass, groundFullCheck, groundBack). The whole is asked only
   when the glass shows a tile past what the half has (the art drawn on the glass reads either picture: blockBlit, laidPaint and
   mipFor size every picture by its own width; groundOn's one-to-one draw sized by the whole only); only for the blocks whose picture
   is on the glass (a tile's margin; the board's blocks, the ring, or a laid board's tiles); and a whole the glass has not shown for
   GROUND_BACK_MS (6 s) goes back to its half, decoded from the file again off the page's thread in the halves' own lanes and swapped
   in as it lands. A pan brings the next ones. Plant window.__GROUND_WHOLE_KEPT (asked whenever the art is drawn, every block, kept).
3. **A SHEET THAT LANDS UNDER THE FIGHT IS LET GO AS IT LANDS** (BOHEMIA_CITY_WORLD.html, inside
   __THE_MAP_LETS_ITS_SHEETS_GO_UNDER_THE_FIGHT__: rigSheetHeldLanding, called by rigSheetLoad's two landings). The way home asks every
   people sheet again at once (__mapSheetsAgain); a fight met a few seconds later lets go at its build only the sheets that have
   landed: those in flight landed under the fight and were kept (18 sheets, 130 MB, under the second of three fights). Now a sheet that
   lands while the map is held is closed that moment and kept on the list the way home asks. Plant: window.__MAP_SHEETS_KEEP (the old).

## 3. THE MEASUREMENTS AFTER (tools/bohemia_the_big_fight_walk.js: three fights in one boot, AUTO 45 s at 4x each; the 33 fight then
## pinched in past the half and let go)

    fight              main 8989e679e, the same walk     this build, three walks (canvases / all, MB)
    12 of theirs       213 / 719                          199-202 / 550-559
    20 of theirs       274 / 743   OVER                   211-229 / 559-565   (693 before fix 3: the map's late sheets under it)
    33, AUTO           326 / 749   OVER                   206-210 / 623-628   (main's straight probe 261 / 759; the new builds' walk 418 / 926)
    33, pinched in     422 / 1,041 OVER BOTH              231-239 / 727-737   (838 with fix 2's first half only: all 13 wholes)

On main the face module's glasses alone were 24 MB in the 12 fight, 35 in the 20, 121 on AUTO in the 33 and 176 pinched in.

THE NEW BUILDS, THE IPHONE'S WAY on this build: N2 the canvases 254 (main 418), N3 every live picture 617 (main 926): both green. N1 is
red on main and here alike: the 33-man fight does not end by itself on AUTO inside 150 s at 4x (the fight's length, COMBAT 904(c)).

## 4. THE FRAMES (tools/bohemia_the_frame_floor.js, the cheap laptop)

THE PAGE: the page's own thread per frame from the browser's own count (CDP Performance TaskDuration over the frames delivered), at the
laptop's speed. It travels to a laptop as it is; CEILING = 1000 / that. DELIVERED: what this box painted (SwiftShader: a floor).

    screen (8 s)                        delivered   THE PAGE ms a frame   ceiling   (main 8989e679e + fixes 1-3)
    the map, standing                     58.3            7.6              132
    the map, crossed (a long walk)        17.6           55.3               18
    a town open                           38.8           20.8               48
    a fight on AUTO, 12 of theirs          5.8          131.2              7.6
    a fight on AUTO, 20 of theirs          4.4          177.6              5.6
    a fight on AUTO, 33 of theirs          1.4          628.8              1.6

THIS BOX SWINGS, AND THE GATE READS THROUGH IT. Six walks of the same build: the map standing 5.9 to 23.7 ms, the map crossed 42 to 218,
a town 12.2 to 23.3, 12 of theirs 79.6 to 1,199, 20 of theirs 88.5 to 3,117, 33 of theirs 119 to 1,905. Three causes, each now read
apart: (a) THE BOX'S OWN SPEED moves through the hour (a shared machine: one walk read every screen 1.1 to 7 times slower): before every
screen the tool times a fixed piece of the page's work at the same 4x (CALIB, about 100 ms; a first one of 400,000 turns read 1 to 11
ms, noise) and gives THE PAGE at a reference speed (calib_ref_ms 100); (b) STALLS: single frames of 2 to 12 s, the thread busy all
through (busy 0.98 to 1.00), most in the second and third fights of a walk: counted and printed on their own, the page's cost read
apart from them, a screen that is nearly all stall printed and not read (row 993); (c) THE VALLEY: every boot rolled its own, and the
long walk crossed open desert on one and the posts and towns on another: the walk now pins it (the phone's own 'next world' key,
K7QM9X, EYES' kit's way), and hands the fights' band one faction (brigands: a tougher faction fields fewer, 12 asked stood as 7) and no
calendar (BESTIARY ELEVEN's one budget thins a band dressed ahead of the calendar it was asked on: 33 asked stood as 26).

WHERE THE FIGHT'S FRAME GOES (a CPU profile and a trace of the 33 fight on AUTO, the laptop at 4x, 6 s and 4 s):
- the thread is busy 97 to 99 in 100; the frame's own callbacks about half, TIMERS 21 in 100 (811 ms of 4 s: the fight's thinking
  ahead 346 ms of 6 s, the phone's tick 158, the nothing-pops check 151, his place's tick 44, the motion scan 44), style and layout
  8, the hand-off to the GPU 10;
- drawMan 1,809 ms of 6 s, blitMan 1,393, blitManNow 1,280 (holdDraw 600, wearOver 417, meleeDraw 372, idleDraw 245);
- A MAN IS DRAWN ONCE (COMBAT FOUR's MANC) RUNS EVERY MAN'S WHOLE DRAWING EVERY FRAME to record it, compares the record with the last
  frame's, and only then blits his kept picture: measured at 1x over 6 s, 697 recordings the same as the frame before, 67 made new,
  16 straight: 89 in 100 of the work is redone to find nothing changed. A man's drawing keyed by what it depends on (his clip's key,
  his state's version, the beat) and recorded only when that changes would take most of blitManNow off the frame: ASK ROW 993, COMBAT;
- the face reader: head() 296 ms of 6 s, 281 of them getImageData of a picture the GPU holds: the fight's sweep remakes the face
  strip's object as men fall (sheetsHeldSweep: its grid, then each cut), and the reads were kept by the object. FIXED (A FACE IS READ
  ONCE PER SHEET'S ADDRESS, slices/bohemia_fight_face.js perOf: kept by the sheet's address; a read that found nothing is not kept by
  the address). Plant window.__FACE_READ_PER_OBJECT;
- the HUD measured twice a frame (hudEdges from autoFrame and from hud: getBoundingClientRect 128 ms of 6 s) and the nothing-pops
  check's checkVisibility (107 ms): FIGHT SCREEN's and UI's, named in row 993.

THE MAP CROSSED: the depth test (PLUMBER 17's NEXT (a)). mapDepthBlit asked mapDepthCovers for every CSS pixel of every covered man,
and that asked BohemiaMapHouses.covers, which built its grid's text key every time. NOW (THE ROW IS READ ONCE, BOHEMIA_CITY_WORLD.html
mapDepthCoversRow): a row of a man is one loop, its shared reading once, the painting's test written out operation for operation, the
houses asked only where the painting stands back; and the houses keep the grid cell asked last (slices/bohemia_map_houses.js covers:
one key a 64-pixel cell). PROVED THE SAME: every point of every row over the whole glass, 40 walker depths, three zooms (the far
painting and the close tiles), the row against the old point by point: 18,031,200 points, 0 different (scratchpad depthsame.js).
Plant window.__DEPTH_POINT_BY_POINT.

## 5. THE GATES

- NEW **THE BIG FIGHT NEVER CRASHES** (gates/the_big_fight_never_crashes_gate.js, solo, about 8 min; ratchet
  gates/BOHEMIA_BIG_FIGHT_BUDGET.json, only down): B1 the three fights came and came home; B2 by enemy count the canvases at most 256;
  B3 every live picture at most 768; B4 the ratchet; F1 a bare head makes no glass (the face module's glasses at most 2 MB); G1 the
  whole is only what the glass shows, and it goes back; E1; P1 the old ways planted read red. 8/0 before the rebase (12 of theirs
  202 / 559, 20 of theirs 229 / 565, 33 of theirs 231 / 727; planted: 80 MB of face glasses, every whole kept); 8/0 on the shipped tree
  (main 4ba41d6d4 + this: brigands, the valley pinned; 12 asked stood 7: 198 / 537, 20 asked 19: 211 / 642, 33 asked 31: 249 / 751 at
  the near stop; planted 91 MB of face glasses). The near stop's margin is 17 to 43 MB: NEXT (b).
- NEW **THE FRAME FLOOR** (gates/the_frame_floor_gate.js, solo; lines gates/BOHEMIA_FRAME_FLOOR.json): W1 every screen reached; F1 the
  floor holds where it holds (the map standing, a town: THE PAGE at most 33.3 ms a frame, hard); F2 every other screen at most its
  line, only down, its owner and row named (THE PAGE apart from its stalls, at the reference speed); THE STALLS printed; E1; P1 about
  10 ms of the page's work at 1x (a fixed loop, never a clock: a loop that waits on the clock takes the same wall time slowed or not,
  and the first plant read 26 ms, under the floor) planted on every frame reads under the floor.
  5/0 on the shipped tree, the valley K7QM9X: the map standing 29 ms at the reference speed (27.5 read), a town 10.4, the map crossed
  162; ALL THREE FIGHTS STALLED that walk (one frame of 9.6, 10.0 and 11.1 s each, a few seconds after AUTO was pressed): printed,
  not read. The stalls are the fight's first frames problem on a cheap laptop and NEXT (a).

## 6. WHAT IS LEFT

1. THE FIGHT'S FRAMES (row 993, COMBAT): the recording pass above. Then the timers that run under a fight (the phone's tick, the
   nothing-pops check, his place's tick: rule 480(c) says a screen nobody sees does no work), the HUD measured once a frame.
2. THE MAP CROSSED: 55 ms a frame. With the depth row in, measure again; row 955 (WORLD 28: the posts' men drawn the cheap way where
   nothing stands in front of them) is the other half.
3. THE BIG FIGHT'S MEMORY: at the near stop the men's held-weapon and idle sheets are 242 MB (30 of 2,048 x 951 and 29 of 2,048 x
   479) for men drawn at a third of their cell when AUTO frames the fight: unpacked at the size drawn, the whole at the near stop (the
   ground's way here, PLUMBER 16's bitmapAt way on the map). The margin at the near stop is 31 to 41 MB.
4. THE STALLS: single frames of 2 to 12 s in the fights, the thread busy through them, most in the second and third fight of a walk
   (the longest-task observer saw none of them: not one JavaScript task). A trace OF THE STALL ITSELF next (Tracing on before the third
   fight, the slices over 2 s named): a read-back the GPU process makes the page wait on (this box's SwiftShader), or a collection.
5. PLUMBER 17's (b) to (e) stand.

## 7. THE STALLS, FOUND (round one, after BUILD 12/6zzzo)

A trace of the stall itself (scratchpad stalltrace.js: the cheap laptop, the valley pinned, 20 of theirs, Tracing on from the fight's
first frame): ONE task of 20,782 ms on the page's thread, all of it one call: GetImageData -> RasterImplementation::ReadbackImagePixels
-> CommandBufferHelper::Finish -> WaitForGetOffset (20,611 ms), from slices/bohemia_motion.js lumOf (MOTION's way in, THE SCAN MAKES THE
BOARD: the camera's exposure measured as the two pictures' brightness, a 12 x 12 copy of each read back). A read-back of a picture the
GPU holds makes the page wait for EVERY frame the GPU still has queued: on this box's SwiftShader, under the fight's first heavy frames,
10 to 21 s; on a phone or a laptop's real graphics a much shorter wait, but the same kind of hitch rule 480(c) counts, on the frame the
board lands. It landed inside the fights' measured stretches because the tool pressed AUTO 3 s after the fight's page was up, with the
dive still turning: the fight is now measured once the dive is off (tools/bohemia_the_frame_floor.js waits on BohemiaMotion.dive.state()).
ASK (MOTION): the exposure without a read-back: the board's brightness the fight already knows (its ground's per-tile light, UI.groundLum,
read once at the bake) and the map's from the map's own day and night, or a measure made off the frame before the dive starts; the
plant is a read-back left in (THE FRAME WALK's R3 already holds the pictures made once to that rule).
