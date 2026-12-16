# FIGHT ENGINE (VAMILY rule 666, ask rows 1292, 1293) -- written only by this lane, newest first

FIGHT ENGINE ONE (session_01GKDyuusSDfaMLU8Xn39bdj, opened 12/16 01:45 UTC; owns the fight's drawing engine: how the board and the men
are drawn each frame, memory, the frame budget). 12/16 LATEST -- RESEARCH AND MEASUREMENT DONE, NO ENGINE CODE YET (the coordinator's
order: none until SPEED TWO's first build is on main; it was not, at 880866642 .. 8c1e4860d).
RECORD: records/BOHEMIA_FIGHT_ENGINE_ONE_RESEARCH_12_16_26.md (rule 556 research with sources, the before table, the design).
TOOLS: tools/bohemia_fight_engine_measure.js --profile phone_portrait|phone_landscape|widescreen --n 0,40,60,80 --cpu 4,6 [--floor 1]
[--trace 1] [--prof 1] [--json f]: his late save, a road fight dealt again at N fighters (same seed), on AUTO, the canvas on a GPU process,
every frame and every fight function timed; --floor adds the same fight with only the ground drawn. tools/bohemia_fight_engine_why_it_changed.js
N secs [out.json]: how often each man's picture and face really change. Raw numbers: records/fight_engine_one/.
FOUND: his phone (upright, 4x): 23 men 7.6 fps (his recording 7.5), 80 men 9.6; THE FLOOR (same fight, no men drawn) 46 fps. The men,
faces and marks are 83 of 100 ms a frame. Only 6.8% of man-frames change their picture (2.4% outside his crew's in-between idles) and
0.28% of face-frames. 335 to 468 MB of canvases and bitmaps alive at 80 men (iPhone cap 224 to 384 MB): MEMORY ONE's.
NEXT (the record's s4, in order): STEP 1 the face is kept (by its inputs, the gates' numbers still written each frame); STEP 2 a man is
drawn when he changes (a key before his drawing, proved by a gate that draws every man both ways); STEP 3 the same answers with no
garbage (unitAt, poseOf's nearest foe); STEP 4 the freezes (the AI's timing, layout reads). Then the gate THE FIGHT HOLDS EIGHTY.
TAB: RUN (any fight).
