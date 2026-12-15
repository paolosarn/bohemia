# BOWL THREE: THE DECK IN THE AIR (12/15/26)

Ask row 1210, a bug of VAMILY rule 649(c), after BOWL ONE's 12/15f (the freeway at a town's corners) and BOWL TWO's 12/15k (its legs on
open ground). Lane BOWL THREE. Tab: RUN (any town by the freeway; his Church town had it).

PAOLO 12/15 (his screen records/paolo_screens/PAOLO_THE_STALL_ON_TOP_OF_THE_FREEWAY_12_15_26.png): 'look at this fucking ai slop man
cmon'. The Church town's settlement screen, the freeway deck across the top-left corner as a flat grey band with lane lines, and the bar
stall, its bartender, bottles, string lights and stools drawn ON TOP of the deck; no pier in sight under that span. Earlier, of the deck
itself: 'this looks decent'. What was slop is how it sat in the town.

## s0. WHAT WAS WRONG, REPRODUCED FROM HIS LATE SAVE (main 2484f10f9; tools/bohemia_bowl_three_eyes.js, every town, three glasses)

His valley in the late save puts the freeway by the Anarchists, Caravans, Remnants and Volunteers; his own game put it by the Church (a new
game's valley moves it), so every other town was opened with the freeway forced, the way BOWL TWO's gate does.

1. DRAW ORDER (every town, every glass). The town screen laid the whole freeway once, after the town picture and before anything that
   stands on the ground: the shade, the piers, then the deck. Then it drew the people, the bar, the barrel, the heap and what is being
   built. So everything at ground level under or behind the deck was painted over a road eight metres up: on the Church upright the bar
   stall (its barman, bottles, string lights and stools) and two of the town's people stood on the deck, exactly his screen. The light a
   door catches under his finger (the picture's own pixels, added) was also laid over the deck.
2. NOTHING UNDER IT WAS IN ITS SHADE. The shade fell on the ground only; a man or a stall under the deck was drawn in full sun.
3. THE SHADE FLATTENED THE STREET. The shade picture is near black at 0.79 alpha, laid as a wash: the ground under the deck kept 21
   percent of its contrast, a flat dark band instead of the street with its stones and lines in shade.
4. THE DECK'S PICTURE HAD NO UNDERSIDE. BOWL ONE's deck is one solid block of concrete 1.7 m deep: from the town's camera its edge is one
   flat grey face the grey of the barrier, then the shade. Nothing says it is a slab on girders in the air.
5. NO LEG IN SIGHT. On the phone upright no town showed a leg (BOWL TWO's own count: 0 of 13): the ground under the deck's near edge is
   the back row of buildings on every tall picture, and a hammerhead under the middle is hidden by the deck itself at this camera.
6. FOUND ON THE WAY: once the deck is drawn over what is under it, it HIDES what is under it, and on the Church upright that was the whole
   bar (a thing he taps); on other towns a door's front (the barber's, the clinic's).
7. THE ORDER OF SLIDES: BOWL TWO took the first slide whose legs held the deck; on most towns that slide showed no leg. Now,
   of the slides that hide no door, the one whose legs cost least (a leg he sees counts), so a deck moves a few metres for a leg.

## s1. WHAT IS BUILT

THE TOWN SCREEN (slices/bohemia_freeway_corners.js, slices/BOHEMIA_SETTLEMENT_SCREEN.html __UNDER_THE_DECK__):
- three passes a frame. BohemiaFreewayCorners.draw (before the people): the shade MULTIPLIED into the ground (the street keeps its stones
  and lines at 0.46 of its light) and the plan. .items (in the people's own list, in depth): each leg, so a man behind a column is hidden
  by it and a man in front of it covers it. .over (after the people, the town's things, what is being built and the light the doors
  catch; before the words and the bars over his men's heads): the deck and its lamp. The deck hides whatever stands under or behind it,
  the way a road in the air does from a camera looking down at 45 degrees; a man under its near edge shows in the gap under it.
- THE SHADE FALLS ON THEM: BohemiaFreewayCorners.shadeOf(x, y) reads, from the deck's line in metres, how deep in its shade a point of the
  ground stands; the town screen draws a man, a stall or a thing standing there on a scrap canvas the size of the thing, darkens his own
  pixels by the light the ground keeps (never the ground round him), and lays him in his place in depth.
- THE DECK NEVER HIDES A DOOR OR A THING HE TAPS: each deck's picture is read once at a sixth of its pixels; a deck that would hide more
  than a third of a door's front (its lowest 40 percent) or of a thing's lower half slides toward its own corner (up to 12 m) until it
  does not. On the Church upright the deck moves 4 m toward the corner and the bar stands under its edge: the counter, the stools and the
  barman's legs in its shade, his head under the deck.
- THE LEGS: BOWL TWO's hammerheads stay; a leg he can see is now worth more than an even span (the planner's bonus); no leg's column may
  hide 30 percent of a door's front or a thing's lower half; the bar, the barrel, the heap and every man at his post keep their ground
  (no footing on them). And where the ground under the deck's near edge is buildings, the C-BENT: real viaducts step over what they
  cannot stand on with an outrigger, the column on open ground beside the deck, its cap beam reaching across under the girders. Here a
  1.8 m column 3.5 or 6 m outside the near edge, its 9.5 m cap laid at the deck's underside whatever its height (the deck hides what of
  it runs under the girders), in the sun (it stands outside the shade), paint as high as a man can reach and the soot of a fire kept
  against it.

THE PICTURES (tools/bohemia_bowl_three_the_deck_in_the_air_12_15_26.py, Blender 4.2, through BOWL TWO's render, the towns' camera, the
master rig's sun, film and wear):
- the decks re-rendered with BOWL ONE's top untouched (asphalt, lanes, barriers, cars, lamp, gantry) and the solid block replaced by a
  0.45 m slab, its cast fascia proud of it and a shade lighter, five precast I-girders under it (web and flanges, 1.25 m), the outer ones'
  flanges 0.2 m in from the edge. THE FINDING THAT PROVED ME WRONG: my first trial put the outer girders 1.7 m in (the usual overhang)
  and its picture showed no girder at all: at the towns' camera (45 degrees through the 1/cos stretch) a ray passes under anything more
  than about 0.5 m inside the edge, so only a girder at the edge shows. The underside's depth is the same 1.7 m, so every pier still
  meets it (freeway_corners.json z_under unchanged).
- water down concrete: the fascia, the girders and the barrier's face streaked by a tall noise in the material (never boxes), rust under
  the scupper pipes, one spalled patch with its rebar out, a stained bedsheet tied to the barrier with whatever was painted on it washed
  to a shape [analog horror].
- bent_0, bent_1 (the column, its cracked pad, its dirt kept to 1.6 m, a cart chained to one) and bent_cap, by day and night.

REFERENCE CHECK: the I-15 and US-95 viaducts through Las Vegas: precast I-girder decks on hammerheads and bents, outrigger (C) bents
where a column cannot stand under the deck, a cast fascia with a drip edge, water and rust streaks under every drain. No reference game.

## s2. SEEN (his late save, every town of the valley, the phone upright, sideways and the 1920 x 1080 laptop; by night)

Pictures in records/target/bowl3/ (BEFORE_AND_AFTER_12_15.jpg: his screen beside the same corner now).
- Church upright: the deck 4 m toward its corner; the bar under its edge, the counter and stools in its shade, the barman's head under
  the deck; the crosswalk running on under it in shade with its stripes; the town's people under it darker. No leg on this glass: the
  only open ground beside the deck's edge is in front of the bar, and a C-bent there hid a third of it (a first build stood it there;
  the rule took it out). On the laptop the Church shows a leg.
- The deck's edge now reads as a structure: the barrier's top, its streaked face, the fascia's lit lip, the girder's dark band, then air
  and the shaded street.
- Sideways and the laptop: hammerheads behind the deck and C-bents beside it; a leg he sees on 11 of 13 towns on each.
- By night the shade is lighter (the night's own) and the deck still hides what it covers.

## s3. THE GATE

THE DECK IS IN THE AIR (gates/the_deck_is_in_the_air_gate.js), from his late save, every town of the valley (freeway towns as the map
says, the rest forced), at 390 x 844, 844 x 390 and 1920 x 1080:
A1 a block standing on the ground where the deck covers it is hidden by the deck (drawn in depth with the people, through the town's own
canvas); A2 a white block in the deck's shade is drawn at most 0.72 of one in the sun beside it; A3 no door's front or thing's lower half
more than a third under a deck; A4 every drawn leg clear of the picture's boxes, shop fronts, things and men at their posts, every span
held (60 m at most); A5 a leg he can see on every glass, and a ratchet over the three (MIN_SHOWN, raise only); A6 down the deck picture's
near edge a lit lip over a darker girder, 1.2 m of structure at least, then air; A7 by night; A8 PLANTED: window.__FREEWAY_FLAT (the way it
was) fails A1 and A2, plant = 'hide' fails A3 on the Church upright, a flat grey band fails A6's own reading; A9 nothing threw.

THE COUNTS (main f1133b00a + this, his late save, 13 towns a glass): the phone upright 11/0, on its side 10/0, the laptop 10/0. A1 the
block under the deck hidden on 13 of 13 towns on every glass; A2 a block in the shade drawn at 41 to 44 percent of one in the sun (the
plant, the way it was: 90 to 95 percent, caught); A3 0 doors or things over a third under a deck (the plant: the Church's bar 0.80 and its
stall 0.46, caught); A4 1 + 14 + 13 legs drawn (a run before the cheapest-slide pick), 0 on a building, front, thing or man, every span
held; A5 a leg he can see on 2 of 13 towns upright, 11 sideways, 11 on the laptop: 24 of 39 town screens (BOWL TWO's count before: 0
upright; the ratchet holds 22); A6 19 of 19 places down the decks' near edges show the lip over the girder (the planted flat band: 0 of
15); A7 by night: hidden, the shade 0.55 to 0.59.
OTHER GATES ON THIS TREE: THE FREEWAY STANDS ON ITS OWN FEET 25/0; THE SPAGHETTI BOWL --corners-only 21/0. Red on main with or without
this change (run both ways, the same lines): settlement_screen_gate (the face maker; 'good claymore'), the_bars_over_their_heads_gate B2,
town_three_gate E4, the_town_is_one_picture_gate P1/P2. Not mine.

## s4. WHAT IS NOT DONE

- On the phone upright most towns still show no leg: the ground under and beside the deck's near edge on the tall pictures is the
  storefront row and its doors; a leg there would hide a door. The deck is held by legs past the glass.
- The bottom-right deck's legs still fall past the bottom of the glass.
- The cars on the deck are BOWL ONE's boxes (his 'looks decent' kept them).
- The benches of the smith and the armourer (drawn outside the people's list) are not darkened under the deck; none stands under one on
  his valley's towns.
