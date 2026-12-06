# PLUMBER 17, 12/6/26: THE IDLE WORKERS, THE FIGHT'S GROUND, AND THE TAB AT ITS TRUE MOST (BUILD 12/6zv THE LAPTOP CARRIES LESS)

The coordinator's VAMILY to PLUMBER SEVENTEEN, carrying PLUMBER SIXTEEN's job (rules 512, 514 to 528 read): (1) the biggest holders in
the tab, measured the operating system's way, cut at the root until the budget holds, the game playing the same; (2) the map's frames
on the cheap laptop, crossing the map and the first seconds back after a fight; (3) each budget held by a gate. Rule 512(c) (Paolo
12/4: 'I love that like the lower quality like the more accessible... helps people like with cheap ass like laptop, laptops or
whatever like still playing stuff').

THE CHEAP LAPTOP is EYES 5's: 1366 x 768 at 1x, a mouse, the CPU slowed 4x, the code exactly as the deploy serves it. THE TAB is the
page's process and its GPU process, each one's proportional share (PSS), read from the operating system (tools/bohemia_iphone_count.js
tabMem). WHO HOLDS IT is Chromium's own memory dump (memDump, memory-infra), by allocator.

## 0. IN ONE BREATH

The tab's TRUE most is inside a fight, where no gate looked: his path on the cheap laptop sampled every 300 ms peaks at 2,081 to 2,164 MB
on main (d2b91be85, 8ac0cf159); this build 1,825 to 1,900, about 180 to 340 MB less (the gate's own walk: 1,907 and 2,146; main 2,242). At the door, before he plays: about 1,010 -> 830 MB. A fight's ground
pictures 274 -> 38 to 99 MB. The fog's cover laid once a draw (it was laid 2.6 to 4.2 times a draw). Still about 4.5 times the 400 MB
target: section 6 names what holds the rest. AND MAIN LOST MAP FRAMES THIS HOUR: the gang posts and the leaders' people on the road
(WORLD 27, 12/6i and 12/6s) put men on the map that each pay the map's depth test pixel by pixel (15,000 to 22,000 tests a draw); THE
MAP CROSSES' R3 (median frame at most 170 ms) reads 333 on the merged tree and 133 to 400 on main in probes: ask row 955.

## 1. WHAT THE TAB WAS MADE OF, MEASURED ON MAIN e0146110b BEFORE ANY CHANGE

At the door, before he has done anything, the tab is already about 1,000 MB (renderer 960, GPU 51). Chromium's dump of the page's
process, collected (two collections of the page's garbage):

    allocator (MB)                         the door    after a fight    after a town
    partition_alloc array_buffer             250           224              201
    malloc (bitmaps, Skia, the rest)         267           273              275
    v8 main heap (live)                       84            87               97
    v8 workers                               114           120              109
    canvas                                   106           122              123
    partition_alloc buffer (Blink's)          95           115              135
    discardable (decoded pictures)             0            16 to 93         14 to 90
    cc image_memory                           30            39               41

THE ARRAY BUFFERS: 982 of them, 264 MB, at the door. The page's own JavaScript can reach 62 MB of them (a heap snapshot: the voices'
sheets SQUIGGLE 30 MB, the map's depth 5.5, the region's three land copies 11.3, the painting's depth 5.5, ...) and the decoded
sounds are 60 MB (every decodeAudioData wrapped, the buffers counted alive). THE REST WERE IN THE WORKERS.

THE WORKERS: the page runs five at the door, all made by the map's page: the land painter (VB.worker), the painting's two tile
painters (VBT.pool, half the cores), BohemiaWear's mask reader, the job reader (bohemia_job_danger.js). Ended one at a time at the
door (each ended, then the dump): the tab 1,012 -> 833 MB. The land painter alone held about 85 MB of array buffers; the mask reader
about 65 MB of the tab; the job reader 88 MB of its own heap. A scan of every painter's globals found 3 MB alive (VB_LAST, the land's
heights). THE CAUSE: the scratch of each worker's LAST job (vbCore's height fields and pictures at 2,400 texels square, the mask
reader's unpacked sheets and pixel strips, the job reader's plays), and a worker that has nothing more to do never collects: the
page's own collector never visits a worker, and a worker collects only when it allocates again. So each held its last job's scratch
for the whole session.

THE TRUE MOST IS INSIDE THE FIGHT, WHERE NO GATE LOOKED. Every gate and EYES read the tab AFTER a step (after the way home, after
LEAVE). Sampled every 300 ms through his path (two fights, five towns) on main: the map 1,206 at its most, INSIDE THE FIGHT 1,883,
after a fight 1,728, after a town 1,835. Inside a fight (the board up, 6 s in): 1,644 to 1,740 MB, malloc 688, canvas 224: the fight's
pictures alive 380 MB of bitmaps, of them the GROUND 274 MB (58 pictures; the blocks whole, 2,575 x 1,820, 17.9 MB each) and the men's
rig sheets 179 MB (people whole 3,600 x 1,288; the gun sheets 2,160 x 3,864, 32 MB each).

## 2. THE FIXES, EACH WHERE IT LIVES

1. **A PAINTER WITH NOTHING TO DO IS LET GO** (slices/BOHEMIA_CITY_WORLD.html `__A_PAINTER_WITH_NOTHING_TO_DO_IS_LET_GO__`: vbPainter,
   vbRest, VB_SRC, VB_REST). On the map a painter that has said nothing for 45 s with nothing asked of it is ended; under a fight or a
   town (vbViewHeld: where the tab is at its most) a painter that baked a WHOLE picture (the land, the whole painting: the 80 MB scratch)
   is ended at once, and a light one that only painted views or tiles stays. MEASURED FIRST AT 8 s: ended that soon, the walk after a
   town paid to make them again, 5.2 to 7.6 frames a second against 7.5 to 10.1 with them kept (valley K7QM9X, 4x); with the rule above,
   6.2 and 8.8 against 6.6 and 8.3: the same within the box's noise; the next ask makes it again
   from the same text (one address, so no copy of the text is left behind), so every picture is painted by the same code from the same
   rolls. The land painter is a handle every caller already reaches as VB.worker (postMessage; the region's and the lake's asks too):
   it counts what is asked and answered, and a painter made again is first handed the land's heights its last bake left (VB.last, a
   copy the bake now sends the page, about 3 MB), so the far land is painted at once as before. The tile painters are ended from the
   pool's idle list (vbTileSend makes one again). Plant `window.__PAINTERS_KEPT`.
   PROVED THE SAME: the same view painted on the page from VB.last and by a painter made again: 0 of 960,000 bytes differ; a walk after
   the rest lands the land asked ahead through the painter made again (VBV.lands 6 -> 7, misses 0).
2. **AN IDLE MASK READER IS LET GO** (engine/bohemia_wear.js `__AN_IDLE_MASK_READER_IS_LET_GO__`): ended 6 s after its last sheet with
   none waiting; the next sheet makes it again (the same file, the same bits). Plant `root.__MASK_READER_KEPT`.
3. **AN IDLE JOB READER IS LET GO** (slices/bohemia_job_danger.js `__AN_IDLE_JOB_READER_IS_LET_GO__`): ended 8 s after its line empties;
   the next read makes it again with the same rules and lines (the same dice, the same plays). Measured: at the door it is busy for a
   minute and more reading the boards, so this frees it between reads, not at the door. Plant `root.__JOB_READER_KEPT`.
4. **A DEPTH SLOT IS THE SIZE OF THE MAN** (slices/BOHEMIA_CITY_WORLD.html mapDepthSlot `__A_SLOT_IS_THE_SIZE_OF_THE_MAN__`): the map's
   96 depth slots started at a new canvas's 300 x 150 and only grew, for a man of about 30 x 60: 17 MB of canvases. They start at one
   pixel and grow to the biggest man they carried; every draw reads its own corner, so the pixels are the same. Plant
   `window.__DEPTH_SLOTS_WIDE`.
5. **THE PAINTING'S NIGHT PICTURE STAYS IN THE PAINTER** (the painter's 'city' answer): vbCityLand throws it away on landing (VBC.night =
   null); it no longer crosses to the page (23 MB of the page's garbage at every whole painting).
6. **THE LAPTOP BAKES FROM THE HALF TOO** (slices/BOHEMIA_FIGHT.html `__THE_LAPTOP_BAKES_FROM_THE_HALF_TOO__`, groundHalfCovers): COMBAT
   FIVE's half (11/27, the phone's way: a block decoded at half its width, a quarter of the memory, the whole block fetched the moment
   the camera goes in past what the half shows) now on every glass whose bake the half covers: the bake's tile is 160 (UI.tw), the
   art's 515, the half's 257. Paolo 10/10 voted the ground at its own pixels NO ('Can't tell difference'). The ground in a laptop's
   fight 274 -> 99 MB. Plant `window.__GROUND_WHOLE_ON_A_COMPUTER` (a computer kept the whole art).

## 3. THE MEASUREMENTS AFTER

THE TRUE MOST, his path (two fights, five towns, twice), the cheap laptop, the bench's valley, sampled every 300 ms (scratchpad probe
peak, the same walk both ways):

    phase                     main d2b91be85     this build (two walks)
    the map                       1,168             1,343 / 1,361      (the sampling's first readings land inside the first way in)
    INSIDE A FIGHT                2,164             1,825 / 1,857
    the map after a fight         1,753             1,728 / 1,796
    the map after a town          1,841             1,772 / 1,809
    the whole walk                2,164             1,825 / 1,857

Inside a fight 6 s in (the board up, his men standing; old main e0146110b): 1,644 to 1,740 -> 1,368 to 1,487. The ground's pictures in a
fight: 58 pictures 274 MB -> 99 MB (the halves; boards with fewer blocks 38 to 84). At the door, collected: 987 -> 828; as it is: 1,013 to
1,141 -> 933 (the job reader still busy reading boards).
THE GATE'S OWN WALK (THE TAB FITS A CHEAP LAPTOP on the merged tree, before the rebase onto 8ac0cf159): T1 after-a-step most 1,705 (the
line 1,850 holds; PLUMBER 16 read 1,537 on 12/5r: main grew under this round), T6 any moment 1,907, T2 towns +146, T3 the cache 56, T4
the people cut, T5 the phone 2,003, C1 clean, P1 red.
MAIN GREW THIS HOUR, NOT THIS BUILD: the same continuous walk on main e0146110b (12/6f) peaked at 1,883; on d2b91be85 (12/6zf, 40
commits later: the leaders' web, the posts and envoys, the quest lines, the implants, the meat) 2,164 (+281).

## 4. THE FRAMES

1. **THE COVER IS LAID ONCE A DRAW** (slices/bohemia_the_real_fog.js `__THE_COVER_IS_LAID_ONCE_A_DRAW__`, ONE_RENDER.post in
   BOHEMIA_CITY_WORLD.html `__A_LAYER_OVER_THE_MAP_IS_LAID_ONCE_A_DRAW__`). MEASURED (8 s of a long walk at 4x): the map is asked to draw
   3.7 times a frame (187 asks, 50 frames: the movers' tween, the glide, the beat, the land landing) and __ONE_RENDER_A_FRAME__ draws it
   once (49 draws), but the real fog's wrapper sits OUTSIDE that stop: the cover (a whole-glass picture) was laid at every ASK, over a
   picture not drawn again, and a draw moved to the next frame got no cover from it. Now once a draw; a moved draw is covered by
   ONE_RENDER.post. A/B on the old base, the same tree, the plant `window.__FOG_EVERY_ASK` toggled: 11.6 / 12.1 frames a second (median
   67 ms) against 8.3 / 9.2 (median 100 to 117); main e0146110b 5.9 / 8.4. The planted walk laid 796 covers for 307 draws.
   A LOOK NOTE: the cover's soft edge round what he has seen was laid two to nine times over while he walked (more opaque, frame to
   frame); now it is laid once, as it always was standing still.
2. **ON THE CURRENT MAIN THE WALK IS HELD BY THE MAP'S MEN** (scratchpad probe who_draws: every map draw part wrapped with a clock, 8 s
   at 4x): renderCity 2.9 to 3.6 s; the depth test mapDepthCovers called 782,575 to 1,268,760 times (15,000 to 22,000 a draw), the depth
   cut mapDepthBlit 1.5 to 2.4 s, mapPersonDraw 1,234 to 2,428 calls; the gang posts' draw 0.57 to 1.14 s (21 posts asked a draw, 3 on the
   glass, each two men, a flag and a barricade through the depth cut). A fixed valley (K7QM9X), two walks each: main d2b91be85 6.0 / 6.2,
   this build 4.6 / 6.5 before the painters' rule above, 6.2 / 8.8 after. Ask row 955 (WORLD) names the cost; the depth test is
   PLUMBER's NEXT.
3. **THE FIRST SECONDS BACK AFTER A FIGHT**: profiled (the way home and 8 s after, 4x): the ground painted whole again (mapGroundEnd 3.1 s
   inclusive over the way home), the land's landing render 3.2 s; once the dive is off the map ran 29.9 frames a second for 8 s. Not cut
   this round: NEXT.

## 5. THE GATES

- NEW **NOTHING WAITS WITH ITS SCRATCH** (gates/nothing_waits_with_its_scratch_gate.js, ~8 min): W1 the painters rest at the door, W2 a
  painter made again paints the same land (0 of 960,000 bytes), W3 the walk's land lands through it, W4 the mask reader rests, W5 the job
  reader rests, W6 no depth slot at 300 x 150, W7 the painting's night stays in the painter, W8 one cover a draw, W9 the laptop's fight
  ground at half, W10 under a fight no painter keeps a whole bake, E1; P1 the five old ways planted read red.
- **THE TAB FITS A CHEAP LAPTOP** gains T6, THE TAB AT ITS MOST AT ANY MOMENT (read every 400 ms through the whole walk, the fights'
  insides among it): the line laptop_any_moment_mb 2,250 (gates/BOHEMIA_TAB_BUDGET.json, only down). The gate's own walk swings about
  150 MB with the browser's collection: this build 1,907 and 2,146, main 8ac0cf159 2,242 on one walk; the 300 ms probe main 2,081 to
  2,164 against this build 1,825 to 1,900. The line holds the fight's peak from growing; it comes down as section 6's items land. Its cap in the suite 900 -> 1,500 s (it walks the phone too: about 15 min).
- **A REAL FOG OF WAR** F4 RE-AIMED (WORLD's gate): it read the frame's LAST cover only (under 4 ms a frame), and the cheap copies laid at
  every ask hid the rebuild before them; it now sums every cover in the frame (BohemiaRealFog.coverMs, under 16 ms: 6.0 to 10.9
  measured), checks one cover a draw, and walks once more with the old way planted (red: 55 covers for 13 draws). Green 11/0 (demo-up).
- The pre-push results on the rebased tree: section 7.

## 6. WHAT IS LEFT ON THE ROAD TO 400 (the laptop, this build)

0. FIRST, A CRASH NAMED BY FIXES TEN (row 951, rule 529(a)): the 33-man fight on the iPhone budget peaks at 836 MB of live pictures
   (768) and 322 of canvases (256): the cut by enemy count is PLUMBER's. Next round leads with it.

1. INSIDE A FIGHT (the true most): the men's rig sheets whole, 117 to 179 MB (people 3,600 x 1,288, the gun sheets 2,160 x 3,864 at 32
   MB each) for men drawn at about a third of their cell on a 1x glass: PLUMBER 16's map way (unpacked at the size drawn, the whole sheet
   again at the near stop). The fight's canvases 224 to 246 MB: the map under the fight keeps its painted city (VBC.day and VBC.lights
   44 MB), the land past it (12), the houses (8); the fight's bake 21, its ring 24, its mips 17, the dive's four pictures 15.
2. THE PAGE'S OWN GARBAGE: array buffers 300 to 500 MB as the tab stands against 120 to 220 collected; this box's V8 sizes itself for 16 GB
   (a 64 MB young space against about 16 to 32 on a 4 GB laptop): the laptop's real tab is likely smaller than this box reads; a
   --js-flags run at a 4 GB laptop's heap sizes would say how much (instrument, not the game).
3. THE SOUNDS: 60 MB at the door, 105 after a fight (SOUNDS SIX's 12/6zr cut the voices by family this hour: re-measure). And
   engine/bohemia_decode.js lets a fight-only sound go only on the 8th second after a fight (AWAY_S ===): one decoded after it stays until
   the next fight ends (ask row 956).
4. THE JOB READER: about 90 MB of its own heap while it reads the boards (a minute and more at the door): rests now when its line empties.
5. Blink's buffers 100 to 240 MB (the pages' text among them), v8 main 85 live (160 to 210 as it stands), malloc 250 to 500.

## 7. THE PRE-PUSH PASS ON THE REBASED TREE (main 8ac0cf159, BUILD 12/6zr; rule 13: the gates that read the files in this diff)

NOTHING WAITS WITH ITS SCRATCH 12/0 (new). A REAL FOG OF WAR demo-up 11/0 (F4: 14 covers for 14 draws, the old way planted 176 for 41).
TWO FIGHTS AND TEN TOWNS 14/0. THE MAP PAINTS ON EVERY CORE 6/0 twice alone (--quick); in the full run beside the other gates its Q2 read
the whole painting's ask first once (S 24: the lights' re-ask landing before the near stop's tiles; main green on the same --quick).
THE TAB FITS A CHEAP LAPTOP: T1 1,819 (line 1,850), T2 +48, T3 55.5, T4 cut, T5 the phone 1,796, C1, P1 green; T6 2,146 against the
line then set at 2,000 (the line is 2,250 now: section 5). THE MAP CROSSES WITHOUT PAINTING ITSELF AGAIN: R1 2 paints, R2, P1, E1 green;
R3 RED: alone, main 8ac0cf159 200 ms median (5.5 fps), this build 217 and 233 (5.1, 4.6): the same within the walk's swing (the
gate's valley is lit, the bench's: no fog cover there to save; 383 beside TWO FIGHTS). Red on main since the posts' men: row 955.
Full suite unmeasured since THE SUITE LINE.
