BOWL ONE (bowl-one): session_01GKDyuvyhmvAy9iitdDdbGx, 12/15 LATEST. VAMILY rule 649, ask rows 1185 and 1186 (Paolo 12/15: 'on the
map, the spaghetti bowl looks like fucking dog shit, bro... It really looks bad. So it can't look bad... whatever settlement is in, I
think it might lean more towards caravans'; his highlighter screen: the freeway at a freeway town's corners, 'a little more shadows').

STEP 1 SHIPPED: BUILD 12/15c - THE SPAGHETTI BOWL, SEEN IN PICTURES FROM HIS LATE SAVE (phone upright at three zooms, sideways, the
1920 x 1080 laptop by day and night), NOT YET IN HIS HANDS.
The interchange on the map is one stack across all sixteen of its blocks, solved once (vbBowls on the page, handed to every painter;
vbFwBowl beside vbFwKnot in slices/BOHEMIA_CITY_WORLD.html, __THE_SPAGHETTI_BOWL__): the ground, four right-turn connectors dipping to
1.8 T in the corners, the east-west mainline at 3 T, the north-south one rising to 4.5 T over it, four left-turn flyovers at 6.1 and
7.7 T (no loops: the real bowl lost them in 2000). Columns counted along each deck, never in a lane below (NOP bit 4/2); a tall deck's
fascia a girder's depth (vbFwFasc); a curved face one shade; a ramp's riser lit as the deck (no stairs); one flyover fallen (rolled
from the bowl's seed), its slab dusty concrete (PART.hole) on the deck below.
GATE: THE SPAGHETTI BOWL (gates/the_spaghetti_bowl_gate.js) 9/0, planted red (bowls withheld: the old knot's discs). THE MAP STANDS UP
13/0 (its U8 cut still finds 'if (kl > 0) { lift = kl;'). THE MAP STANDS TALLER 20/6 with and without this change (its quarantined
W1/W3b/W4/C1). Record records/BOHEMIA_BOWL_ONE_THE_SPAGHETTI_BOWL_12_15_26.md; pictures records/target/bowl1/.
HOW I LOOK: node tools/bohemia_coordinator_late_save_eyes.js phone_portrait <out> <steps.json> with an aim step (setZoomAt(z), then panX/
panY from cityGlidePos and mapFocus, see the record) and a wait until VBT.fly is 0, or the close tiles have not landed.

STEP 2 SHIPPED: BUILD 12/15f - THE FREEWAY AT THE TOWN'S CORNERS (ask row 1186), seen from his late save on the Remnants' screen at
the three sizes, by day and night. townFreeway (map) -> place.freeway -> slices/bohemia_freeway_corners.js (drawn in the town screen's
draw() after NEON ONE's pieces, anchored on FIT.glassPic's corners); pieces from tools/bohemia_bowl_one_the_freeway_corners_12_15_26.py
(bpy 4.2: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow; render [corner_tl corner_br] [--quick]) ->
slices/freeway_corners/. Gate legs C1 to C7 in THE SPAGHETTI BOWL (--corners-only for them alone).
NEXT, IN THIS ORDER:
(c, done) ask row 1186: every town whose map cell touches a freeway shows decks, pillars and ramps at the top-left and bottom-right corners
    of its settlement screen (slices/BOHEMIA_SETTLEMENT_SCREEN.html, drawn like NEON ONE's pieces: a module called in draw()), its shade
    over the town, at 390 x 844, 844 x 390 and 1920 x 1080; the gate grows a leg for it (corner decks at three sizes, planted red).
(b, done) STEP 3 SHIPPED: BUILD 12/15h - THE CARAVANS BY THE BOWL: the mark 'bohemia.world.bowl.v1' kept with a new game's code (the seed
    block's boot, tools/bohemia_world_seed_patch.py), place() opts.pin (engine/bohemia_world_seed.js), worldBowlPin, the yard (vbBowls
    yard, vbFwBowl ground). Gate D1 to D5 (--caravans-only). A NEW VALLEY EVERY GAME 26/8 the same with and without (quarantined).
ALL THREE PARTS OF RULE 649 ARE BUILT. NEXT ONLY IF ASKED: the other knots where two freeways cross without an interchange still paint
    with the old knot (vbFwKnot's own branch); the bowl's night could light its high masts; the town screen's corners could carry a
    third piece for a town on two freeways.
TAB: RUN (the map, the interchange; a town by the freeway).
