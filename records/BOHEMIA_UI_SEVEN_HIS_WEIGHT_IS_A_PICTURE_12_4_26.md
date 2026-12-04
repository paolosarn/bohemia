# BOHEMIA -- HIS WEIGHT IS A PICTURE, AND THE SETTINGS CARD'S HITCH MEASURED (UI SEVEN, 12/4/26; UI SIX's NEXT (1) and (2); rules 377(5), 400, 433, 480(b)(c), 482, 495)

BUILD 12/4zzb - HIS WEIGHT IS A PICTURE. VOTE card ui7-his-weight-12-4. Gate HIS WEIGHT IS A PICTURE (new, in the suite).

## 1. HIS WEIGHT IS A PICTURE (UI SIX's NEXT (2); UI THREE's sweep 'every box a bar', records/BOHEMIA_UI_THREE_EVERY_BOX_A_BAR_AND_THE_SWEEP_11_11_26.md:
'the crew screen's ARMOUR: LIGHT, WALKS FREE is still words, RUN TWO's weight line, ask 406')

BEFORE (main): under his eight bars on the crew screen's BAG side, a dark box of words, 'ARMOUR: LIGHT, WALKS FREE' (COMBAT 7's line,
rule 377(5)), the only line of his numbers that was not a picture.
NOW (slices/bohemia_ui_materials.js __HIS_WEIGHT_IS_A_PICTURE__ weightRow, called by slices/BOHEMIA_ROSTER_SCREEN.html): a ninth row
among his numbers, built from engine/bohemia_stats.js's own parts so it reads as one of them: a kettlebell (a new mark in the house's
pixel glyphs beside the round's man, note, crate and padlock), a bar cut in Battle Brothers' four classes at their own edges
(records/target/bb/ours.json armour_weight: 15, 30, 45; the heaviest drawn to 60), filled to what the body and the helmet weigh together
in his class's colour (light olive, medium amber, heavy rust, heaviest blood), the number and the class's word on it, and at its end a
red boot with -1 for each tile the weight takes off his walk (engine/bohemia_roster.js weightClass, the fight's own row); a dim boot when
it only slows him on rough ground; nothing when he walks free. A tap says it in words (the screen's own line, draft): 'ARMOUR: HEAVIEST,
ONE LESS TILE. The body and the helmet weigh 62 together: every tile he walks costs more.' The sentence stays in the row for a reader and
for COMBAT 7's gate (HEAVY ARMOUR COSTS A TILE A6 reads it, 8/0). A screen without the materials keeps the old line.
Gate HIS WEIGHT IS A PICTURE (gates/his_weight_is_a_picture_gate.js) 13/0 on the demo upright and on its side and the alpha upright:
W1 a coat of plates on a full helm (62, HEAVIEST, the fill full, a boot and -1, whole on the glass, the words kept); W2 his own light
gear (11, LIGHT, 18% of the bar, no boot); W3 a tap says it; W4 nothing threw; PLANTED weightRow answers nothing: W1 W2 red.
Neighbours: HEAVY ARMOUR COSTS A TILE 8/0 (A5, the fight's lit reach, 7/1 once under a three-gate load, green alone and on main),
THE BAG AND THE MAN 22/0, STATS ARE BARS IN HIS ORDER 38/0.

## 2. THE SETTINGS CARD'S OPENING HITCH (UI SIX's NEXT (1)): MEASURED, NOT FIXED, AND WHY

UI SIX's reading (its block): 1 to 4 frames over 50 ms when the phone's SETTINGS opens on the demo upright at 4x CPU, the first open the
worst; its guess, 'the map keeps painting at full rate under a card that covers the glass'.
MEASURED HERE (the demo upright, 4x CPU, after the start town is left, six opens each, a frame-gap sampler in the shell): the card open,
1 to 2 frames over 50 ms, the worst 83 to 233 ms; with nothing opened (the control), 0 to 1, the worst 17 to 67. THE MAP DOES NOT PAINT
UNDER THE CARD IN THIS STATE: renderCity ran 0 times in the 1.5 s after each open (its clock stopped, the map draws only on a change), so
holding its paint under the card changed nothing (measured: the same 1 to 3 frames over 50 ms). UI SIX's 293 ms of 'fill' was measured
with the map's time running; a map that is moving under the card is the case to hold, and THE UI HOLDS ITS FRAMES' rule (mapUnderAPlace)
is the place to add it, the map being RUN's.
WHERE THE FRAME GOES (a browser trace of one open, the main thread): the card's own first style pass (318 elements, display none to
flex) and its first paint (about 40 ms at 4x, 15 of it the card's pictures); the pop layer's watcher (slices/bohemia_ui_nothing_pops.js
check) forces that style pass early in a microtask (24 ms of a 70 ms task). Built and thrown away: the watcher asked only about the
pop-ups a change could have touched (89% of its asks skipped), and the frames did not move (A/B of style and layout time on the map and in
a town: within the noise), so it is not shipped (rule 495: no change without a measured gain). One more stall seen in the same second,
NOT THIS LANE'S: the phone's talking face (BohemiaMaterials tenTick -> a face drawn) decoded its picture synchronously, 37 ms at 4x;
engine/bohemia_crew_faces.js could decode its sheets before their first draw (img.decode()) -> PORTRAIT / CHARACTER.
THE WAY, for the heir: keep the card laid out while it is closed (visibility hidden instead of display none, so opening is a paint and
not a style pass of 318 elements), check that NOTHING POPS still grows it (its 'settings' row asks checkVisibility, which honours
visibility), and measure again.

[bb Battle Brothers' character screen: the armour's weight is a number with its Maximum Fatigue cost beside it; ours is a bar in its
four classes and a boot that loses a tile]
[analog horror: a freight scale's needle stuck in the red, and a boot print that stops one square short]
