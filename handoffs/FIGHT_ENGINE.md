# FIGHT ENGINE (VAMILY rule 666, ask rows 1292, 1293; rule 668(b): this lane's gate holds the fight) -- written only by this lane, newest first

FIGHT ENGINE ONE (session_01GKDyuusSDfaMLU8Xn39bdj, opened 12/16 01:45 UTC; owns the fight's drawing engine: how the board and the men
are drawn each frame, memory, the frame budget; builds on SPEED TWO, never undoes it): 12/16 LATEST -- BUILD 12/16l - THE FIGHT HOLDS
EIGHTY. Record: records/BOHEMIA_FIGHT_ENGINE_ONE_RESEARCH_12_16_26.md (s1 research with sources, s2 the before table, s4 the design,
s6 round one built and measured). No VOTE card (rule 580: a fix, the same pixels).
SHIPPED: __THE_SAME_ANSWERS_WITH_NO_GARBAGE__ (byId and poseOf's nearest of theirs as loops, the same man; window.__GARBAGE_BACK the old
way); GATE THE FIGHT HOLDS EIGHTY (gates/the_fight_holds_eighty_gate.js, solo, ~7 min, 13/0, plants red): 80 men at pixel ratio 3 and
4x, the same picture to the pixel, no frame over a beat, the live fps ratchet (7; measured 16 to 21.8; the floor 54 to 56), heap and
pictures under 360 / 400 MB. SPEED TWO's 12/16j shipped the kept face and unitAt first: this lane's versions dropped.
TOOLS: tools/bohemia_fight_engine_measure.js --profile phone_portrait|phone_landscape|widescreen --n 0,40,60,80 --cpu 4,6 [--still 1]
[--ab '<js turning the old way on, given on>'] [--floor 1] [--prof 1] [--trace 1] [--json f]; tools/bohemia_fight_engine_why_it_changed.js.
RULE OF THIS BOX: a live AUTO fight swings 12 to 21 fps from one 8 s stretch to the next by itself; compare two ways with --ab --still.
WHERE HE STANDS (upright, 4x): 23 men 27.3 fps (7.6 this morning); 80 men 16 to 21.8 live (9.6 this morning); the men's drawing is the
wall at 80 (52 of 102 ms a frame at worst).
NEXT (in order): (1) THE WHOLE-MAN CACHE, branch fight-engine-one-kept-men-wip (__A_MAN_IS_DRAWN_WHEN_HE_CHANGES__): built, the same look
(0.15% of pixels, all half-pixel rasterizer rounding), 72% hits at 1x, but a LOSS at 4x (men 41 -> 48.7 ms): make a remake a straight
drawing INTO his picture (a redirect in the recorder's cx wrappers, mancInstall; the transform offset in setTransform; getTransform
answered without it; sheetDraw redirected; blitMan's own keep path off while redirecting), the hit path with no allocation (the glass's
transform read once a frame), then --ab --still at 4x and 6x, then ship with its pixel check as a gate leg. Its findings (s6): leftover
glass settings keyed, ctx.reset() before a play, a kept man's pictures touched each frame (MEMORY ONE's keeper), a picture not in redrawn
two frames later. (2) the AI's decision out of the drawn frame at 80 men (the worst live frames 183 to 250 ms are AUTO's turns): SPEED TWO
owns 'the AI's first think'; ask it before touching. (3) ask row 1307 with MEMORY ONE: 258 to 468 MB of pictures at 80 men.
FOUND: ask rows 1306 (SPEED TWO's gate H1 red on clean main), 1307 (pictures near the iPhone's canvas cap).
PICTURES: records/target/fight_engine_one/ (a road fight on AUTO from his late save: phone upright, sideways, 1920 x 1080; seen, the
same as before; the laptop's card showed an empty portrait with ask row 1305's drawImage error, SPEED TWO's open row).
TAB: RUN (any fight).
