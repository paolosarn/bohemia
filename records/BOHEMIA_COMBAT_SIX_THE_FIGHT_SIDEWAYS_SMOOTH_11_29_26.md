# COMBAT SIX: THE FIGHT SIDEWAYS, SMOOTH (11/29/26, BUILD 11/29zt)

The routine 'COMBAT SIX: the fight sideways smooth' (VAMILY rules 480(c), 484, 495): FIGHT SCREEN 5 left the fight's choppiness on a
sideways phone ('ON ITS SIDE AT 4X the fight's frame loop starves around the sheet ... 4.9 fps; the profile: the board's
drawMan/blitManNow and sheetDraw'). Found on a slowed phone and fixed where the cause lives.

## MEASURED FIRST

FIGHT SCREEN 5's own walk (tools/bohemia_fight_screen_the_walk.js demo sideways <out> heavies, FRAMES=1: the phone on its side,
844 x 390 at one device pixel a point, the CPU slowed 4x), four plain runs: his turn (07 to 09: the sheet opened and closed, a square
tapped) at 3.5 to 4.9 fps for about 15 s in two of them, 15 to 31 fps in the other two. The same fight, the same band.

A copy of the walk that reads the fight's state on his turn (scratch, not shipped) caught the slow mode with every frame piece timed:
- not the ring (painted once, kept), not a missing picture, not the zoom, not the night, not the board;
- drawMan / blitMan: 17 to 25 ms a man on average (the most 150 to 967 ms for one man) against 1.4 ms in a fast run;
- MANC.mode was 'keep' in every slow run: COMBAT FOUR's __A_MAN_IS_DRAWN_ONCE__ picker (11/22) times the men drawn straight for 6
  frames and kept (each man in his own canvas, laid in one draw) for 8, keeps the cheaper for 240 frames, then asks again. Its trial
  read the kept way at 0.56 to 1.2 ms a man against 1.6 to 2.5 straight; after it, the kept way cost 17 to 25 ms a man, and the choice
  stood 240 frames: 40 to 60 s at 4 to 6 fps.
- In the same fight, three windows of 3 s each (as picked, forced straight, forced kept), three runs: kept 4.3, 4.7, 6.0 fps; straight
  15.7, 26.3, 29.3 fps.
- On this box's other browser setup (tools/bohemia_drive_the_demo.js, three device pixels a point) the kept way IS the cheaper: 21 fps
  kept against 17 straight (kept 0.5 to 1.3 ms a man against 2.9 to 6.2). So the picker is right to exist; what was wrong is that its
  answer was never checked again.

## THE FIX (slices/BOHEMIA_FIGHT.html, mancTune: the picker's own module)

The kept way is timed the same way every frame it is used (the men's loop in draw(), the number the picker already reads). Over each
MANC_WATCH (12) frames, a man costing more than the straight way did in its trial by a quarter and by a quarter of a millisecond
(MANC_WORSE 1.25, MANC_WORSE_MS 0.25) drops it at once ('the kept way grew', in MANC.picked); the next trial waits twice as long (up to
eight times MANC_HOLD); dropped twice, it is not tried again in that fight (each trial is eight frames of the kept way).
window.__MANC_UNWATCHED: the old way.

## AFTER

The walk, four plain runs on its side at 4x: his turn 9.6 to 37 fps, never the 4 to 6 fps stretch (the 9.6 was a trial of the kept way,
before the second drop rule); three of the four dropped the kept way within its watch (kept 1.5 to 5.7 ms a man against straight 1.0
to 1.1). On the three-pixel setup the kept way stays (dropped 0, kept 0.5 to 1.3 ms against 2.9 to 6.2).

## GATES

- A MAN IS DRAWN ONCE 12/1: M7 THE KEPT WAY IS WATCHED (new: planted, the straight way's cost set near nothing: dropped within its
  watch) and M7p (the old way keeps it) green; M3 THE HIT'S RED red, and red the same on main's fight page (c1 'made+kept'), not this
  change. M6 THE GLASS PICKS THE CHEAPER WAY green (kept 3.3 against straight 6.4 ms a man).
- THE FIGHT HOLDS WHAT IT SHOWS 10/0 (--nodemo); THE PATCH LAYERS 11/0 (FIGHT 28/422/0).

## FOUND, NOT FIXED (for the next round, the held art)

On the three-pixel setup a fight sideways opens at zoom 0.508, where the glass draws the ground's art itself (drawGround, UI.zoom x DPR
over 1.02), and groundFullCheck then fetches every WHOLE ground block (gFull 10 to 13, the ground 233 to 271 MB) though a tile there is
244 device pixels and the half blocks hold 257. COMBAT FIVE kept 'the art drawn on the glass is always the whole art' on purpose; Paolo
10/10 voted the ground 'at its own pixels' NO ('Can't tell difference'). Upright the same fight holds 39 to 101 MB of ground.

[bb Battle Brothers draws its men the same way every frame; the cheap trick that stops being cheap is dropped]
[analog horror: the tape should never stutter because the machine got clever]

## THE WAY BACK OUT, MEASURED (the routine's second half; not this lane's code, routed)

The demo upright at 4x, a won road fight, LEAVE pressed with a finger, two runs (a scratch probe timing the way home's parts, every
frame of the top page and the browser's own long tasks), and FIGHT SCREEN 5's walk with TRACE on the end screen and after LEAVE:
- LEAVE to the map settled: 6.8 and 9.1 s; the top page's frames at 1.9 to 2.3 a second, the worst 1.1 to 2.2 s.
- THE FIGHT'S OWN PART IS SMALL: __fightLetGo (every bitmap closed, every canvas emptied) 55 to 57 ms; the fight's frame removed 4 to
  19 ms; cityFightHome 14 to 18 ms.
- The way home's one task (MOTION's nfHome wrapper, bohemia_motion.js homeW) 463 to 509 ms (the bar and tray copied, the climb's
  pictures made); then the climb's own long tasks 280 to 830 ms (the map drawn for the climb's pictures) -> MOTION.
- The map's job plans (bohemia_job_danger.js planSlice, an idle callback) 208 and 221 ms each, run under the climb: motionBusy() reads
  BohemiaMotion.busy(), which counts the screen-to-screen changes and not the dive or the climb, and gives up waiting after 1.5 s of
  motion anyway -> JOBS (count the dive; wait out a climb he is watching).
- Under the end screen, before LEAVE: one 929 ms task, the phone board's paint (bohemia_phone_board.js paint, in the map's page) ->
  the phone's lane (UI / FIGHT SCREEN).
- The map's sheets and frames waking after the fight -> PLUMBER 8 (its __mapSheetsAgain is asked while the climb plays).
