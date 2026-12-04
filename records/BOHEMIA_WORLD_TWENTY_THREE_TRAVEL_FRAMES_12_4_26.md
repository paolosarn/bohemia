# TRAVEL'S FRAMES ON THE SLOWED PHONE, AND WHERE THEY GO (WORLD 23, 12/4/26)

VAMILY rules 480(c), 512, 495(a); EYES 4's row 731 (records/BOHEMIA_EYES_FOUR_THE_WHOLE_GAME_12_04_26.md s5): "TRAVEL (the phone's
job tapped, the party walking): 7.8 to 7.9 fps, worst 417 ms... the main thing a Battle Brothers player does and the choppiest screen".
MEASURED ONLY THIS ROUND: a fix was built, measured and backed out (below). Tool: tools/bohemia_world_twenty_three_travel_frames.js
(the demo upright, the town shut by its own loopClose, off its ground, a long walk by the map's own travelTo, every frame's time and a
CPU profile of the map's thread folded by function, the canvas calls charged to who made them).

## The numbers (this box draws in software; 4x CPU)
- Travel: 2.2 to 2.4 fps, median 333 to 350 ms a frame, worst 1.1 to 1.6 s, every frame over 50 ms (5 runs, different valleys).
- WITH THE MAP'S DRAW SWITCHED OFF (window.render a no-op): 31 fps. The map's draw is the whole cost; the phone's screen, the fog
  cover alone, the HUD are not (each switched off: no change).
- Profile of 6 s: native time ("program", the canvas's raster and the compositor) 2.7 to 3.6 s; the map's renderCity 1.4 to 1.7 s;
  the real fog's cover 0.9 to 1.3 s (its drawImage 0.6 to 0.9 s); the people on the map (mapPersonDraw) 0.55 to 0.67 s, their
  shapes' fill 0.52 s; HIS PLACE's best-spot search 0.26 to 0.61 s (below); UI's nothing-pops check 0.18 s (checkVisibility).
- FIRST MEASUREMENT WAS WRONG AND IS NAMED: offTheTown moves the party but does not shut the town, so the first profile walked with
  the town's screen still up and its own loop drawing (the settlement screen's drawPeople 1.0 s of 7.8). The tool now shuts it.

## The finding: the map asks for 2.4 draws a frame and its overlays run on every ask
- Unthrottled, 4 s of travel (GPU canvas on): 169 to 242 asks for a draw, 57 to 89 real draws (ONE_RENDER: skipped 89 to 129,
  merged 57 to 89). RUN's 10/16 gate (__ONE_RENDER_A_FRAME__) draws once a frame, but two files wrap `render` AFTER that gate and so run
  on EVERY ask: slices/bohemia_the_real_fog.js (the cover over the unseen, laid on the glass each time) and slices/bohemia_job_kinds.js
  (lightTheDark before each ask). A draw the gate moves to the next frame (later) runs neither: that frame would show the map with no
  cover (measured 0 such frames on travel: every moved draw was merged; the beat's timers ask 23 times in 4 s).
- THE FOG GATE'S F4 READS THE CHEAP REPEAT. gates/a_real_fog_of_war_gate.js F4 samples BohemiaRealFog.last.ms once a frame, which is
  the LAST cover of the frame: a repeat on the same camera, about 0.03 ms. The cover laid with the real draw is 5 to 10 ms a frame on
  this box (unthrottled), with a rebuild on most blocks he walks into new ground (20 to 120 ms). On main F4 reads 0.03 to 1.7 ms and
  is green; the truth is over its 4 ms bar.

## What was built and backed out (so the next round starts from the numbers)
1. ONE_RENDER.before / ONE_RENDER.after: the fog cover and the job layer's dark ride the one draw (once a real draw, the moved one
   too, never for an ask that drew nothing). Measured: the cover's time over 6 s fell 1,300 -> 888 ms; frames unchanged within noise
   (the raster bounds the box).
2. The fog's lift (246 -> 255) done in the quarter-size mask instead of a whole copy of RUN's 992 x 992 fog twice per block seen:
   the worst cover frame fell 121 -> 25 ms.
With (1), F4 reads the truth and goes RED (mean 4.7 to 10.4 ms a frame against its 4 ms bar). With (2) alone, F4 went red once in
four (4.63 ms on the alpha sideways; its sampler catches a real draw by chance). Rule: never ship red, never loosen a check. Both are
backed out; the diff is in this record's two items and is a few lines each.

## The next job (WORLD, the map's draw loop)
- Make the cover cheap enough to meet F4 in truth, THEN put it in the one draw and re-aim F4 to sum every cover of a frame (it reads
  the last today). Candidates, measured cost first: (a) the lift in the mask (item 2); (b) lay only the part of the cover that is
  unseen on the glass (its blocks' box from FOG, plus the valley's edge), nothing when all he sees is seen; (c) rebuild at most once a
  beat while he walks.
- FOR HOME BASE (its system, not touched): before he plants his place, homeState measures a better spot on EVERY new block he
  stands on (homeChoose + homeBetter -> homeCandidates: 625 probes), so on a walk it runs every step: 0.26 to 0.61 s of 6 s of travel
  on the slowed phone. The marks already wait until he stops ('the marks while he looks, not while he walks'); the search could too.
- FOR UI: bohemia_ui_nothing_pops.js check -> shownNow -> checkVisibility, 0.18 s of 6 s while he travels.
- FOR PLUMBER: "program" (native raster and compositing) is 38 to 44% of travel on this box; a full-glass canvas at the phone's 3x is
  2.7 million pixels a frame (rule 65a keeps the pixel count).
