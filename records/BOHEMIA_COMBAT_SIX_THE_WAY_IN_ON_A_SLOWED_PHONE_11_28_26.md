# COMBAT SIX: THE WAY IN ON A SLOWED PHONE, MEASURED (11/28/26, BUILD 11/28zb)

The coordinator's routine 11/28 ('the way into a fight and back out, smooth and quick on a slowed phone (no hitch, no long wait)'),
VAMILY rules 407, 420, 484, 495. Measured first, on the demo upright with the CPU slowed 4x, then the fight page's own causes fixed
where they live (slices/BOHEMIA_FIGHT.html), and the causes that live in other lanes' code routed with their numbers.

## THE WAY IN, ONE CLOCK (ENGAGE = 0; the demo upright, 4x, the GPU canvas; tools: a scratch probe reading the dive's phases and the
## fight page's own __FIGHT_T marks on one clock, a CPU profile and a browser trace of the same walk)

| ENGAGE + | what |
|---|---|
| 0.95 s | the camera starts down (the come) |
| 3.84 s | the hold: the map's last stop picture held while the fight builds |
| 5.76 s | the fight page starts (start()) |
| 5.97 s | its pictures asked |
| 8.47 s | its ground in (2.5 s) |
| 8.99 s | the board baked |
| 11.35 s | the turn (the board's first two frames, about 2.4 s) |
| 13.29 s | the fight is his (the turn, the grid scan, by design about 2 s) |

The software recording (tools/bohemia_combat_five_the_way_in_record.js) read ENGAGE to the fight 15.8 s with a 10.1 s hold; the
way out: the end screen's dark cover 4.4 s before the end screen drew, then LEAVE to the map 6.3 s with frames of 200 to 583 ms.

## WHAT EACH PART IS

1. HOLD TO START, 1.9 s: THE WARM PAGE IS DROPPED. The shell opens the fight page hidden when the meet card is up (PLUMBER 8's
   nfWarm). Read at ENGAGE after a 2.5 s card at 4x: the page's document complete 293 ms before, its data not yet in, so nfOpen dropped
   it ('engaged before it was read', NFW.used 0, NFW.dropped 1) and the fight page was made cold at the camera's stop. Unthrottled the
   same walk uses the warm page (used 1). The drop guards a 434 ms frame PLUMBER 8 measured when a reading page is kept through the
   come. ROUTED (PLUMBER 8): keep a warm page whose document is complete and let it finish its data (its own prefetch is already one
   round trip), or open it earlier than the card (the party is seen on the map before it meets him).
2. ASKED TO GROUND, 2.5 s: the ground's halves decoded strictly one after another (12 blocks; each a file read, a decode and two waits
   for a slowed page's turn). FIXED: two lanes (GROUND_LANES 2; window.__GROUND_ONE_AT_A_TIME the old way); on the fight's own page
   with the same fight's orders replayed (3 each way, 4x): 2,230 -> 1,776 ms median. Two whole decodes alive at most (36 MB a
   moment). A whole block (the pinch) still lands after every half still decoding.
3. THE BOARD'S FIRST FRAMES, about 2.4 s: the ring round the board (laidPaint over the laid area, 1,400 tiles into one 24 MB canvas)
   was PAINTED TWICE in every fight: ringCanvas built its key from UI.ringKey before surround() had set it for this board, so the
   first ring was kept under a stale key and painted whole again (two paints of 64 to 705 ms in the demo; 150 + 122 ms on the 11 v 16
   bare page). FIXED at the root: the deal first, then the key; and the ring kept by the bake's own number (UI.bakeN), not by the board
   canvas turned to text ('[object HTMLCanvasElement]' for every board). One paint now (135 ms bare; 606 to 705 ms on a suburb board in
   the demo). Painting the ring earlier (while the men's sheets load) was tried and taken back: it moved 0.7 s out of the first frame
   into the build, no shorter in all.
4. THE MAIN THREAD UNDER THE HOLD (a CPU profile of the 9.6 s hold): 53% the page's own rendering, 8.4% the fight's build, 6.9% the
   phone (bohemia_phone.js), 6.8% the dive (bohemia_motion.js), 5.4% the map, 4.8% the nothing-pops watcher (bohemia_ui_nothing_pops.js:
   checkVisibility 653 ms, getBoundingClientRect 327 ms, querySelectorAll 231 ms over the walk), 2.3% the materials, 1.8% the crashbox,
   5.4% idle. The fight builds on what is left. ROUTED (PLUMBER 8, UI, MOTION): what is covered by the dive's picture need not render
   or watch while the fight builds.
5. THE WAY OUT: the end screen's page loads behind its opaque cover (#spoilsdoor) and draws at about 3.5 s at 4x (COMBAT FOUR's
   'ready' 11/26); the board rests under it (it is covered). ROUTED (RUN TWO / PLUMBER 8): a warm end screen, read while the fight
   plays, as the fight is read while the card is up. LEAVE to the map 6.3 s is the dive's climb, by design, with frames of 200 to 583 ms.

## THIS BOX IS NOT HIS PHONE

The canvas here is drawn in software (SwiftShader even in the GPU mode), so every drawImage-heavy step (the ring, the first frame,
the dive's map pictures) reads several times slower than an iPhone's Metal canvas would. The steps that are the same on any phone:
the warm page dropped and read twice, the decode chain's waits for the page's turn, the scripts and rendering of covered UI.

## GATES

- THE FIGHT HOLDS WHAT IT SHOWS 10/0 without the demo (H7 new: the ring painted once and the ground in two lanes; H7 red on clean
  main: 2 paints, no lanes); 12/0 with it last round.
- THE ZOOM DOWN INTO THE BOARD: 30/2 on the first run (P Z1 one loading-line frame of 229 at the hold, COMBAT FIVE's known 2-of-9;
  P4 T2 522 ms against 500), 32/0 on the second; clean main 32/0 once.
- MAKE CAMP FROM THE FIGHT 11/0 (it reads the ring); THE PATCH LAYERS R1-R3 at the ratchet (FIGHT 28/427/0), R5 42/41 red on main
  (another lane's copied hz/rngOf).

[bb Battle Brothers reads the battle while its card is up]
[analog horror: the tape should already be cued when he presses play]
