# MAP ENGINE (VAMILY rule 668, ask rows 1299, 1300) -- written only by this lane, newest first

MAP ENGINE ONE (session_01GKDyuw5qcWU9UBr7vSGbBx, opened 12/16 02:46 UTC; owns the MAP'S DRAWING ENGINE AND ITS SPEED ON A PHONE: how the
ground, the men, the marks and the names are drawn each frame, memory, the frame budget; FIGHT ENGINE ONE and SPEED TWO own the fight's).
12/16 LATEST -- BUILD 12/16m - THE MAP SLIDES UNDER HIS FINGER (step 1 of the map at 60 on his phone), NOT YET IN HIS HANDS. No VOTE card (rule
580: a fix). Records: records/BOHEMIA_MAP_ENGINE_ONE_RESEARCH_12_16_26.md (rule 556, about 140 sources, section H: each technique held
against our map), records/BOHEMIA_MAP_ENGINE_ONE_THE_MAP_HOLDS_ON_HIS_PHONE_12_16_26.md (the profile, the builds, before and after).
TOOL: tools/bohemia_map_engine_measure.js [--profile phone_portrait|phone_landscape|widescreen] [--cpu 4] [--only still,drag,pinch,travel]
[--secs 6] [--prof 1] [--fog 1] [--gpu none|vk] [--focus <function> --depth N] [--json f] [--shots dir]: his late save (the coordinator's),
every frame, the page's thread a frame, the heap, every canvas alive, and with --prof the sampling profiler charging every sample to the
LAYER of the map that drew it (the child of renderCity, else the task). The coordinator's own meter stays tools/bohemia_coordinator_phone_fps.js.
DONE (each with its old way as a switch, each planted red in the gate):
- __THE_GROUND_SCROLLS_UNDER_HIS_FINGER__ (BOHEMIA_CITY_WORLD.html mapGroundScroll, mapHandDraw, MAP_GROUND.hand): a drag moves the ground's
  picture by the camera's step in whole device pixels into a second picture and paints only the strip that came in, by the same code under
  a clip (was: the whole ground every frame of a drag, 'still'). The sharp land past the valley draws into the strip (vbViewDraw) and a land
  that lands under the hand waits for the lift (the walk's loop under the finger). Old way: window.__GROUND_REPAINTS_UNDER_THE_HAND,
  __VIEW_LAND_UNDER_THE_HAND. A walk keeps PLUMBER 16's wide picture (a walk scrolled from a standing picture was 466 ms a frame).
- __NO_PLANS_WHILE_THE_MAP_MOVES__ (bohemia_job_danger.js planSlice, mapMoving): the planner waits under his finger, a pinch and a walk (20 s
  at most). Old way: __PLANS_WHILE_THE_MAP_MOVES. Safari has no requestIdleCallback: on his iPhone the planner's slices ran on a timer.
- __A_CARD_WITH_A_READ_NEVER_WAITS_FOR_THE_NEXT__ (bohemia_job_danger.js read 'soft', bleed's 5th argument; bohemia_phone_board.js post): the
  phone's two cards never plan at once when a read stands (the walk's 5.6 s frame). Old way: __CARD_PLANS_AT_ONCE.
- __THE_BOARD_WAITS_WHILE_THE_MAP_MOVES__ (bohemia_phone_board.js paint): the board deals at most every 4 s while the map moves. Old way:
  __BOARD_TICKS_WHILE_THE_MAP_MOVES.
GATE: THE MAP HOLDS ON HIS PHONE (gates/the_map_holds_on_his_phone_gate.js, ~5 min, 14/0 upright; the floor in
records/map_engine_one/ratchet.json only rises).
NEXT (the record's s6, in order; measured first each time):
(1) THE MEN ON THE MAP: the wild bands' men, the tolls, the crowd, the cart drawn every frame with a cut each (mapDepthBlit; 1.4 s of a
    6 s drag at 4x, 2.3 s of 13 on the GPU path); a man's cut picture kept with his cover and his pose (he changes 6 times a second at
    most), the far stop's bands at their own detail.
(2) THE PLANNER'S PIECE: one plan 200 to 480 ms at 4x (the band rolled by the fight's whole setup, 1.0 s of 1.9): the roll in a worker
    (SPEED ONE's caution: the page's engine carries state from one roll to the next; measure page against worker first).
(3) THE STANDING MAP'S OWN TIME: '(program)' 2.6 to 3.1 s of 6 standing at 4x in software (the page's own painting of its DOM: find which
    layer repaints every frame), the crashbox hint's 500 ms timer (0.9 s of 8.5 on the GPU path: iframes measured for layout every tick).
(4) THE PINCH (THE PINCH MOVES THE PICTURE is 9/3 on clean main too, G2 G3 G5; PLUMBER 11's, read before touching): 2.2 to 4.7 a second; the picture laid at new sizes (mapGroundLay 1.9 s) and every band's men at the far stop (fog off).
(5) THE WALK: the bands and the cart every frame (1.7 to 2.6 a second).
ASK ROWS: 1299 and 1300 (statuses written), 1308 (found and fixed). The drawImage throw is row 1305 (SPEED TWO, the fight card's face).
TAB: RUN (the map).
