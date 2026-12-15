# BOWL TWO: THE FREEWAY STANDS ON ITS OWN FEET (12/15/26)

Ask row 1195, a bug of VAMILY rule 649(c). Lane BOWL TWO. Tab: RUN (a town by the freeway).

PAOLO 12/15 (his screen records/paolo_screens/PAOLO_THE_FREEWAY_LEG_ON_A_WALL_12_15_26.png, the Remnants' town screen's top-left
freeway corner from BOWL ONE's BUILD 12/15f): 'this looks decent just keep in mind that freeway leg doesnt look organic especially when
just slappen ontop of a buildings wall and shit not looking pysically possible pls'.

The deck is kept (his 'this looks decent'). Only its legs move.

## s0. WHAT WAS WRONG, MEASURED (main 1e7e0cb10)

BOWL ONE baked eight two-column bents (1.3 x 1.6 m columns) into the two corner pictures at fixed places along the deck (s = 34, 54, 74,
94 m on the top-left, 20 to 80 on the bottom-right). The town screen lays each picture with its anchor on the glass's corner, so where
the legs land on the town depends only on where the glass's corner sits on the picture: nothing ever asked what the town has there.
On the Remnants upright the s = 54 bent's near column stood on the barber's roof edge and its wall (his screen).

## s1. WHAT IS BUILT

THE PICTURES (tools/bohemia_bowl_two_the_freeway_stands_on_its_own_feet_12_15_26.py, Blender 4.2, the towns' own camera, sun, film and
wear, BOWL ONE's deck untouched):
- each deck rendered twice, with its shadow catcher and without, and split: corner_<id>_deck_<day|night>.webp (the deck and all on it,
  no legs) and corner_<id>_shade_<day|night>.webp (its shade on the ground alone). The old pictures with the legs in them are gone.
- THE SUN RUNS ALONG THE FREEWAY: the rig's sun (40, 0, -35) travels toward (0.573, 0.819) in plan, the deck's own line (0.577, 0.816),
  so the deck's shade lies right under it and no sun reaches a pier: each pier is lit by the sky and the bounce only, as it stands.
- three piers (pier_<0|1|2>_<day|night>.webp): a hammerhead's column 1.8 m along the deck, 2.4 across (the real viaducts' 2 to 3 m
  under a 15 m three-lane deck; BOWL ONE's bents were 1.3 m), 12.6 m of it to be cut at the deck's underside; its footing's pad showing
  through the ground, broken in three, a corner off and lying beside it with its rebar out of the break; rubble; the ground round it
  soaked dark, cracks running out from the pad, an oil stain (worked in the ground's metres, through the camera); its contact shadow
  caught on the ground and kept to the dirt's 2.5 m reach. On the town's two faces paint as high as a man can reach, and a tally of days
  scratched in white [analog horror]. Pier 1: a tarp lean-to lashed to it, a mattress and a blanket under, a cart with somebody's things.
  Pier 2: a burned barrel in its ash, tyres stacked against it. Pier 0: a mattress stood on end, a crate.

THE TOWN SCREEN (slices/bohemia_freeway_corners.js):
- the deck's line in the ground's metres is in freeway_corners.json (geometry: its start, its direction, the underside's height every
  metre), so for every metre along it and seven places across it (the middle; 1.5 and 3 m either side; 4.5 and 5.5 m to the near
  side: a single column may sit off centre under its cap) the screen knows where a pier's foot lands on the town picture and how
  tall its column is.
- THE FINDING THAT PROVED ME WRONG (seen in his late save sideways, not in any number): at the towns' 45 degree camera a 15 m deck
  hides a column standing under its middle unless the deck is more than 9.2 m up. On the Remnants sideways the first leg stood on open
  ground, the gate was green, and the picture showed no leg at all: the deck's near edge covered it to its foot. The screen now works
  out, for every foot, how much of its column shows under the deck's near edge (the underside at the foot's own x: zu + 0.707 x
  (7.5 + n) x (-1.73) m, -1.22 m a metre of n), and a column he can see (1.8 m of it at least, on the glass) is preferred; a leg
  hidden behind the deck is still a real leg, so it may stand there too, on open ground like any other.
- a foot may land only where its whole footing (the pad, the dirt round it, what stands at its base: the foot box the tool measures from
  the pier's own picture) clears every box the town picture holds (COOK's measured boxes, settlement_walk.json: buildings, walls,
  fences, tents, stalls, wrecks, towers, tanks, crates, drums, boards, lamps, fires, roof to front foot; the arena's pit) by 6 px, and
  every shop's front (where the keeper and his customers stand).
- a column may stand only under deck that is drawn (never a leg under nothing), or with the deck past the town's edge.
- the piers are chosen together, so the deck is held from end to end: 16 to 46 m apart, near 34 (the real viaducts 25 to 60), near the
  middle of the deck, the fewest the glass shows. If a stretch has no room for a leg, the deck slides along its own line (4 or 8 m; a
  line moved along itself is the same line on the glass) or up to 4 m toward its own corner, never over more of the town and never so
  far its picture leaves the glass's corner; then spans to 60 m. A deck with no room anywhere is not drawn (never a deck on nothing).
- drawn: the shade, the piers back to front (each cut 0.35 m inside the deck's underside, which the deck covers), the deck over them,
  the sodium head's pool. The footings join the town's walk blocks (so nobody walks through a pier) and the walk grid is rebuilt.
- worked out once a picture, a size of glass and a town's doors; a turn of the glass stands them again.

## s2. SEEN (his late save: the four freeway towns of his valley, Anarchists, Caravans, Remnants, Volunteers; three glasses)

Pictures records/target/bowl2/ (BEFORE_AND_AFTER_12_15.jpg: his screen beside the same corner now).
- THE PHONE UPRIGHT (390 x 844, the tall pictures): on all four towns, and on every other town forced, the ground under the top-left
  deck is the back row of buildings (Remnants: the barber, the clinic, the yard wall; Anarchists, Volunteers: the dark sheds behind the
  market). No foot may land there, so the deck's legs stand just past the glass: s = 40 m off the left edge, s = 74 m off the top, a
  34 m span across the corner, which is the real viaducts' 25 to 60. The bottom-right deck's legs fall past the bottom of the glass.
  Nothing stands on a roof, a wall or a sign.
- THE PHONE SIDEWAYS (844 x 390, the wide picture): the Remnants' leg stands in the dirt in front of the barber, 5.5 m to the near side
  of the deck's middle, 2.5 m of its column showing under the deck's edge, its tags and its cracked pad on the ground; on the other three
  the leg stands on open ground behind the deck (the deck hides it, as it would).
- THE LAPTOP (1920 x 1080): the same, the deck held by legs behind it and past the glass.
- BY NIGHT (the Remnants sideways): the pier dark in the deck's shade, the sodium head's pool still buzzing over the deck.
- The gate's own count over the whole valley (13 towns) is in s3.

## s3. THE GATE

THE FREEWAY STANDS ON ITS OWN FEET (gates/the_freeway_stands_on_its_own_feet_gate.js), on every town of the valley at 390 x 844,
844 x 390 and 1920 x 1080 (the map's freeway towns as the map says, every other town forced: a new game's valley puts the freeway by
other towns): F1 every freeway town draws both decks; F2 no shown pier's footing over any building, wall, roof, stall, prop (the
boxes read from disk by the gate itself) or shop front; F3 every deck held end to end, no span over 60 m; F4 every shown pier painted,
a third of the towns at least show a leg; F5 the footings in the town's walk blocks; F6 by night; F7 PLANTED a leg moved back onto a
building (BohemiaFreewayCorners.plant = 'wall') caught by F2; F8 nothing threw.

THE COUNTS (13 towns a glass, main 665f7f924 + this): the phone upright 0 piers on the glass (every leg past it; the plant still caught
on the Anarchists, a leg moved onto [0,327,90,500]); sideways 13 piers on 13 towns, 2 of them clear of the deck where he sees the column,
0 on a building, every deck held; the laptop 13 piers on 13 towns, 0 on a building, every deck held. 25 ok (24 on the first run; the
plant had nothing to move upright, fixed). THE SPAGHETTI BOWL --corners-only 21/0 with it (C2 and C3: the decks still cover the glass's
corners; slides are 0 on every town of his valley).

## s4. WHAT IS NOT DONE

- On the phone upright no leg shows on any town: the ground under the top-left deck is buildings on every tall picture. An outrigger
  bent (the column beside the deck, its cap reaching under it: how real viaducts step over what they cannot stand on) could put one in
  a plaza; not built.
- The bottom-right deck's legs almost always fall past the bottom of the glass, under the phone.
- People are drawn after the freeway, so a man walking just behind a pier's foot is drawn in front of its column (the footings keep
  everybody off the pad itself).
