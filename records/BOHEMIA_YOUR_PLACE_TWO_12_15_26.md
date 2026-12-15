# YOUR PLACE TWO: PUT IT ANYWHERE YOU OWN, AND SAY WHY (12/15/26)

VAMILY rule 652, ask row 1190. Lane YOUR PLACE TWO. TAB: RUN (walk into your place).

His words (12/15), on his place's night camera with HIS POT picked and the dashed slots in one back row, a nurse from the clinic
asking 'Where does it go?' (records/paolo_screens/PAOLO_HIS_PLACE_THE_SLOTS_12_15_26.png):
'why can't I move the thing I want to like a closer part? Like, what's going on? Like, it's not explained to me properly. Like, do
I not own the other 8 slots? I don't even like how the slots don't even fill the whole thing. Like, I hate this, bro... It's not
good right now.'

## MEASURED BEFORE (the code and the manifest, this round)

- His place is twelve lots in three rows of four (the 11/3 pipeline's block: front y 6 to 16 m, middle 18 to 28, back 30 to 40,
  each row a step up). Every building on his camera is a picture rendered for ONE lot (records/target/home_settlement/manifest.json,
  pieces.<id>.states.<state>.pics['1_tall_<lot>']).
- A piece was rendered only on ITS OWN ROW and the rows behind it (rule 354(i), 11/3: 'a height limit per row so the tallest piece
  of a front lot never covers a lot behind it'; the 11/22 overflow added the rows behind). So:
  - HIS POT (the kitchen), the roof (house_plain), the lookout and where his people sleep (tents, shacks, the house taken back)
    could stand on the BACK FOUR ONLY: 8 of 12 lots were impossible for them. That is exactly his screenshot: MOVE lit lots 9, 10, 12.
  - The eight middle pieces (garden bed, water tank, solar panel, shed, pump, forge, grinder, kennel) never on the front four.
  - The front pieces (wall, stall, yard, memorial, the main, the purifier) were already on all twelve.
- 'Do I not own the other 8 slots?': the map DOES keep a count (BohemiaHome.lotsOpen: 4 lots at planting, 4 more each time every
  open lot has something standing, home_base.json plan.open/grow), but the camera never showed it. Any of the 12 lots took a thing;
  nothing on the ground said which were his.
- MOVE said 'Where does it go?' (no name of the thing, no word of what he is doing). The build strip said nothing.

## THE FIX

### (a) The slots fill his whole ground
All twelve lots are always on the ground: his own (the survey paint, breathing while he can build, lit while he picks a spot) and
the ones not his yet, LOCKED (a sparse dotted line and a padlock painted in the middle of the lot in the footage's own pale). No
strip of the block is without a slot. While he picks a spot, a spot of his hidden behind a nearer thing has its line drawn again
over that thing, and a tap there takes it. The camera opens framed on ALL his own ground (his empty lots too), never only the lots
with something on them.

### (b) Anything on any lot he owns, and a built one moves
- THE PICTURES: every piece his place can hold now has its picture on all twelve lots: the pipeline got `--front-only` (the rows in
  front of a piece's own row) and BOHEMIA_HOME_ONECAM=1 (his one camera only, CAM 2 and 3 died 11/28); post_hi_pieces now merges
  into what a piece had (it replaced the whole entry). Rendered this round with bpy 5.3: 14 pieces (8 middle on the near row, 6 back
  on the near and middle rows), every state and beat, upright and sideways, at the PS1 size, the loading screen's size by night and
  by day. Same model, seeds, light, tape and cut as the pictures they sit beside.
- WHICH LOTS ARE HIS (yp2Owned): the first ones in YP2_ORDER (the row nearest the gate, from the gate's middle out: 2, 3, 1, 4; then
  6, 7, 5, 8; then 10, 11, 9, 12), as many as the map has opened, plus one for each thing he has that the map's count leaves out
  (a boss's prize, a burned lot, where his people sleep), never fewer than the things he has, and any lot he already put something
  on (grandfathered: nothing he placed is ever taken away). The near row first because he asked for 'a closer part'.
- WHERE THINGS FALL: what he put somewhere stands there; the rest fall on his own lots, their own row first when that row is his,
  else the nearest of his (low things still prefer the front, tall things the back, rule 354(i)'s taste kept as a default, never a
  wall); where they sleep takes his farthest free lot and moves for anything he builds or moves there (never pinned).
- MOVE and HOLD-AND-DRAG: any lot of his but its own; a thing there swaps (where they sleep just moves; a burned lot is rebuilt where
  it stands). The build strip on any plot of his offers a piece of any row (no more 'GOES FURTHER BACK', 'THE BACK ROW IS FULL').

### (c) Locked says how, and one line says what he is doing
- A tap on a locked lot: one of his own people says it in one line, 'Not ours yet. Fill every spot we have and 4 more open.' (the 4
  is the plan's grow). While he picks a spot the same mouth says it and MOVE stays on.
- MOVE says what he is doing: 'Pick a spot for his pot.' (a boss's thing by its own name; a build as 'the garden bed').
- The build strip the first time: 'Pick what we build here.' (after that the pictures alone, YOUR PLACE ONE's way).
- Words in home_base.json look.words (pick_spot {thing}, the_thing {name}, pick_build, locked {n}), draft:true, read by id and
  filled by slots (rule 644).

### (d) Nothing else changed
The place's look, the plate, the night and day cameras, the lens, the pieces' own look: untouched. This is the layout and the words.

## GATE
gates/your_place_two_slots_gate.js (HIS PLACE: PUT IT ANYWHERE YOU OWN): S1 every piece on all 12 lots at every size (planted red:
one lot of HIS POT taken out of a copy); S2 the rule in the screen; S3 the words; PLAY on the demo from his late save, real taps,
upright: L1 the slots cover his ground, L2 any lot of his takes a building, L3 a built one moves (the pot near, a swap with the
garden bed, the tank carried by hold), L4 a locked one says why. PLANTED REDS every run: L1 to L4 played again with the old rule
(window.__YP2_OFF) and every leg must go red.
Player: tools/bohemia_your_place_two_shots.js --tag <tag> [--only <profile>]; pictures records/target/your_place_two/.

## RE-AIMED (the old rule encoded, re-aimed to 652, nothing loosened)
- ONE CAMERA, AND IT BUILDS O2 (his plots + locked plots = the twelve), O3 (a locked plot says how it opens), O4 (a front plot
  offers any row).
- YOUR PLACE, PLANTED F6 (no THE BACK ROW IS FULL on a free plot of his; it was red on main already), F7 (the overflow on any lot of
  his; its planted leg: HF_NO_BEHIND now means 'no picture off its own row').

## RESULT (checked from his late save on the phone upright 390x844, sideways 844x390 and the 1920x1080 laptop)
Pictures: records/target/your_place_two/after_<n>_<step>_<glass>.jpg (inside, MOVE on HIS POT, a locked lot tapped while picking,
the pot on a near lot, the pot swapped with the garden bed, a locked lot tapped, the build strip with its first line, the tank held and
carried, set down) and after_log_<glass>.json (every step's state). On all three glasses every step did what it says: HIS POT (a back
piece) lit lots 1, 3, 4, 6, 7 (every lot of his but its own, the near row too) and went to lot 1; MOVE onto the garden bed swapped
them; the tank, held, carried to lot 2; a locked lot gave 'Not ours yet. Fill every spot we have and 4 more open.'; MOVE said 'Pick a
spot for his pot.'; the build strip on a near lot offered the wall, the shed and the roof (a back piece) with 'Pick what we build
here.' the first time. No page errors.

THE RENDERS: 14 pieces x their states x the lots in front of their row, upright and sideways: 432 PS1 pictures (his one camera), 432
at the loading screen's size by night, 432 by day; about 1h40 on 4 cores with bpy 5.3 (a container restart mid-way: the PS1 set and
the pieces already done were kept, the rest re-run). Pages publish 837 MB of 900.

GATES: see the handoff block (handoffs/YOUR_PLACE_TWO.md) for each gate's count and which reds were red on main before this round.

[bb Battle Brothers has no home of its own; Stardew Valley's farm, the feel only (rule 343): your land is yours to arrange, and the
land you do not have yet is plainly fenced]
[analog horror: survey paint and a padlock stencilled on dead ground, under a sodium light that buzzes]
