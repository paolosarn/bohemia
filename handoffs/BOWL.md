BOWL THREE (bowl-three): 12/15 LATEST. Ask row 1210, a bug of VAMILY rule 649(c) (Paolo 12/15, his screen
records/paolo_screens/PAOLO_THE_STALL_ON_TOP_OF_THE_FREEWAY_12_15_26.png: 'look at this fucking ai slop man cmon': the Church town's bar
stall, its barman, bottles, string lights and stools drawn ON TOP of the freeway deck, no pier in sight).

SHIPPED: BUILD 12/15zj - THE DECK IS IN THE AIR, seen from his late save on every town (freeway forced where his valley has none) on the
phone upright, sideways and the 1920 x 1080 laptop, NOT YET IN HIS HANDS.
- THE ORDER: slices/bohemia_freeway_corners.js is three passes: .draw (before the people: the shade MULTIPLIED into the ground, the plan),
  .items (the legs in the people's list, in depth), .over (in the town screen's draw() after the people, the things and the doors' light,
  before the words; then the bars over his men's heads, late). __UNDER_THE_DECK__ in slices/BOHEMIA_SETTLEMENT_SCREEN.html (fwShadeDraw):
  an item standing in the deck's shade (.shadeOf from the deck's line in metres) is drawn on a scrap canvas the size of the thing and
  darkened by the light the ground keeps. Items now carry x (folk, walkers, spots, his lead). window.__FREEWAY_FLAT = the way it was.
- THE DECK HIDES NO DOOR: each deck's alpha read at 1/6; a slide that hides over a third of a door's front or a thing's lower half is
  passed over (slides now go to 12 m toward the corner); of the slides that hide nothing, the cheapest (a leg he sees counts, SHOW_K).
- THE LEGS: hammerheads as BOWL TWO's; a leg's column may not hide 30% of a door's front or a thing; footings keep off the things he taps
  and the men at their posts; the C-BENT (freeway_corners.json bents: n -11 or -13.5, bent_<0|1>, bent_cap laid at the deck's
  underside) where the ground under the deck's edge is buildings.
- THE PICTURES: tools/bohemia_bowl_three_the_deck_in_the_air_12_15_26.py (bpy 4.2: python3.11 -m venv v && v/bin/pip install bpy==4.2.0
  numpy pillow; render [corner_tl corner_br bents] [--quick] [--out <dir> for a trial]; about 20 minutes for both decks at 64 samples):
  BOWL ONE's top on a 0.45 m slab, a cast fascia, five I-girders (the outer flanges 0.2 m from the edge: any further in and this camera
  never sees them), streaked materials, rust under scuppers, a spall, a bedsheet. z_under unchanged.
GATE: THE DECK IS IN THE AIR (gates/the_deck_is_in_the_air_gate.js, A1 to A9, planted reds __FREEWAY_FLAT, plant = 'hide', a flat band;
--glass, --towns, --measure; about 8 minutes a glass). 11/0 upright, 10/0 sideways, 10/0 laptop. THE FREEWAY STANDS ON ITS OWN FEET 25/0,
THE SPAGHETTI BOWL --corners-only 21/0. EYES: node tools/bohemia_bowl_three_eyes.js <profile> <out> [towns] [--night].
NEXT ONLY IF ASKED: upright most towns still show no leg (the storefront row and its doors are under and beside the deck's edge); the
bottom-right deck's legs fall past the glass; the cars on the deck are BOWL ONE's boxes; the smith's and armourer's benches (drawn
outside the people's list) are not darkened under a deck.
TAB: RUN (any town by the freeway).

BOWL TWO (bowl-two): 12/15 LATEST. Ask row 1195, a bug of VAMILY rule 649(c) (Paolo 12/15, his screen
records/paolo_screens/PAOLO_THE_FREEWAY_LEG_ON_A_WALL_12_15_26.png: 'that freeway leg doesnt look organic especially when just slappen
ontop of a buildings wall and shit not looking pysically possible pls').

SHIPPED: BUILD 12/15k - THE FREEWAY STANDS ON ITS OWN FEET, seen from his late save (Anarchists, Caravans, Remnants, Volunteers; the phone
upright, sideways, the 1920 x 1080 laptop; by night), NOT YET IN HIS HANDS.
- The decks are BOWL ONE's, untouched, rendered with no legs and split from their shade (corner_<id>_deck_/_shade_<day|night>.webp); the
  old pictures with the legs baked in are gone. Three hammerhead piers (pier_<0|1|2>_<day|night>.webp: a 1.8 x 2.4 m column, a cracked
  pad with its corner off and its rebar out, the ground soaked and cracked round it, its contact shadow; tags and a tally of days;
  a tarp lean-to and a cart; a burned barrel and tyres). Lit by the sky only: the rig's sun runs exactly along the freeway's line, so
  no sun reaches a pier under its deck.
  Made by tools/bohemia_bowl_two_the_freeway_stands_on_its_own_feet_12_15_26.py (bpy 4.2: python3.11 -m venv v && v/bin/pip install
  bpy==4.2.0 numpy pillow; render [corner_tl corner_br piers] [--quick]; about 15 minutes at 64 samples). BOWL ONE's render now refuses
  to run without --i-know-it-bakes-the-legs.
- slices/bohemia_freeway_corners.js stands the piers: freeway_corners.json geometry (the deck's line in metres, its underside every
  metre) -> every metre along and seven places across, the foot box (all three piers' ground) clear of the picture's COOK boxes
  (VAR.pic.blocks, or settlement_walk.json for a tier picture) and the shop fronts by 6 px; a column only under drawn deck; chosen
  together 16 to 46 m apart (60 at the most), a column he can see under the deck's near edge preferred (vis >= 1.8 m); slides 4 or 8 m
  along its line, or up to 4 m toward its corner, if a stretch has nowhere; never a deck on nothing. Footings join the walk blocks
  (VAR.pic.blocks; BohemiaFreewayCorners.tierSet read by the screen's walkBlocks for a tier picture; walkDirty drops WALK.grid).
- THE FINDING: at the towns' 45 degree camera a 15 m deck hides a column under its middle unless it is over 9.2 m up, so most legs stand
  behind the deck or past the glass; upright the ground under the top-left deck is the back row of buildings on every town picture.
GATE: THE FREEWAY STANDS ON ITS OWN FEET (gates/the_freeway_stands_on_its_own_feet_gate.js, F1 to F9, planted red .plant='wall';
--measure, --glass <profile>). THE SPAGHETTI BOWL --corners-only still green.
NEXT ONLY IF ASKED: an outrigger bent (the column beside the deck, its cap reaching under it) would let a leg show upright in a busy
plaza; a smaller bare pier for tight spots; the bottom-right deck's legs almost always fall past the bottom of the glass.
TAB: RUN (a town by the freeway).

BOWL ONE (bowl-one): session_01GKDyuvyhmvAy9iitdDdbGx, 12/15. VAMILY rule 649, ask rows 1185 and 1186 (Paolo 12/15: 'on the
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
