# COOK EIGHT: THE SHOPS READ, THE FOURTEEN TOWNS REDRAWN WITH THE KENNEL AND THE YARD (12/4/26)

BUILD 12/4zzi - THE SHOPS READ (dd0fda3ba, six towns) and BUILD 12/4zzk - THE KENNEL AND THE YARD (the other eight). All fourteen towns, all
112 pictures (8 a town), every night rendered (28 of 28 phone sides).

COOK SEVEN's NEXT (handoffs/COOK_FIVE.md, its 12/2 block, '*** RULE 503, THE SHOPS', work item (1)); VAMILY rule 503 (Paolo 12/1: 'Not
all of them have armory. Not all of them have weapons. There's a mix. That's why you want to go explore'), rule 510(g) (Paolo 12/4:
'add more scientific cyber punk vibes... of course Bohemian style': more science and salvaged tech in what is drawn, inside the analog
horror law), rules 480(b)(c), 482, 495, 441. Tool: tools/bohemia_cook8_the_shops_read_12_4_26.py.

## WHAT WAS WRONG (measured on main before this build)
Every shop of a town was one storefront. Church's gun shop, armour shop, doctor, barber and bar were five copies of one concrete block with
a fascia of fallen letters; a fortress's gun shop was its barber's ground floor with nothing on it; a camp's doctor and barber were two
tents. Rule 503 makes the mix of shops the reason to travel (WORLD 19 rolls it, engine/bohemia_town_mix.js), and a shop he cannot tell
from its neighbour is a mix he cannot see. No town had a kennel or a yard to walk into (handoffs/WORLD_FOURTEEN.md: 'dogs and training
open the day a town has a door for them').

## WHAT EVERY SHOP WEARS NOW (by shape, never by text: his phone shows a town at about 15 points a metre, every sign is 2 to 4 m)
- GUNS: a rifle's silhouette (stock, receiver, magazine, barrel, scope) black on a bone board over the door; a red dot on the scope that
  lights at night with nobody holding it; ammo cans stacked at one end of the front, a rack of five rifles leaned at the other.
- ARMOUR: a plate carrier with its pouches and a helmet over it, black on bone; a dummy in an olive vest and helmet by the door, three riot
  shields leaned on the wall.
- DOCTOR: a cross in a black lightbox, pharmacy green (never the red cross, the protected emblem), lit at night; a gurney and three green
  oxygen bottles; out front a salvaged scanner's ring on a pallet, its bed, its cable run to a crate of car batteries (510(g)).
- BARBER: crossed scissors on a board; the striped pole on its bracket (two ribbons wound round a glass core, its caps and ball); a barber's
  chair out on the walk, its leather gone oxblood.
- BAR: a cocktail glass in neon tube on a black board, the bowl alight at night and the stem dead; kegs stacked, stools out front.
- SALVAGE (510(g)): every block shop's roof carries a solar panel or two on an angle-iron frame, a whip antenna, a hubcap dish, and a cable
  dropped down the corner.
Where a shop has a wall, the sign hangs on it under the wall's top and over the door; tents, sheds, shacks and the ranch houses carry it on
a post at the walk by the door. A fortress's one building is two trades: the upper trade's sign high, the ground floor's low (the gun shop
under the barber, the armour shop under the doctor). A camp's arms and bar patches get a post sign and their props at their edge.

## THE KENNEL AND THE YARD
- THE KENNEL (box key 'dogs', the mix's own shop key): chain-link runs on a slab (three; two in the smaller kennel), a doghouse in each,
  bowls, two dogs (one lying, one standing), feed sacks, a dog's silhouette on the gate post, and a salvaged camera on a post watching the
  runs with its red eye lit at night.
- THE YARD (box key 'train', the screen's own half-built YARD: KEEPERS.train, B.train 'THE YARD'): sand in a post-and-rail fence open to
  the street, tyre dummies with arms, a tyre run, a pull-up frame, a man-shaped target on its stand, a rack of practice poles, and a dummy
  with a dead television for a head that shows snow at night. The smallest yard (a training corner) keeps one tyre dummy.
- WHERE (decided, rule 'build it, don't ask'): the yard where the town can roll a training hall (counted over 400 seeds of the mix:
  Cartel, Mob and Remnants always, Network 39%, Caravans 10%); a kennel where the people would keep dogs (Battle Brothers keeps kennels in
  small and medium forts and none of ours is one, so no town rolls dogs today: WORLD's call): the Cartel, the Trades' scrap yard, the
  Homeless in the wash, the Anarchists, the Remnants' K-9.
- PLACED AGAINST EVERY CHECK, IN BOTH COMPOSITIONS (rule 220): each place is laid as the render lays it and must leave every door walked to
  from both ends of the street, every tap and keeper clear of both phone corners, every step clear, every door within 120 px of ground (the
  screen's own townOk), and in the upright it must stand outside both phone corners (the four layouts clear them). The full size first,
  then smaller ones; scenery the gates call props (a wreck, a parked truck, a patrol car) may make way, counted against the spot. A place
  is drawn only where it was found in BOTH the wide and the upright picture.
- RESULT (the spots, records/target/cook_town_screens/cook8/spots.json): kennels at the Anarchists (by the street), the Homeless (in the wash,
  in place of the mattresses upright) and the Trades (by the works); yards at the Caravans (in place of a parked trailer and the propane
  upright, a semi side on) and the Remnants (the full yard side on, a training corner upright in place of the patrol car). NO ROOM: the
  Cartel's, the Mob's and the Network's uprights have no free ground at any of the sizes (their open yard is all taps: the stall, the board,
  the hiring posts, the lot, the build ground, the bar's fire), and the Remnants' upright none for a kennel: those places are not drawn (a
  place stands in both pictures or in neither).

## HOW IT WAS MADE (rule 495: one thing, one place)
The scenes are the towns' own (tools/bohemia_cook_every_town_its_own_screen_10_25_26.py, the wide re-lay, the upright layout), rendered by
RUN FIVE's whole-town render (tools/bohemia_run5_the_town_drawn_whole_11_6_26.py) and shipped by its ship and the four layouts'. This
tool adds one step after the layout (dress), one placement (the kennel and the yard), and one upright render that BUILDS THE SCENE ONCE
and draws its three pictures (the plain upright, the phone right, the phone left: each side's corner cleared as a dry run of the four
layouts' own clear_corners, hidden for its render and put back), where the old way built the scene three times. Every night is rendered
(rule 356(g), no fade; the phone gate's N7 reads night_drawn 'rendered': a night made from the plain one by the four layouts' night_from
was tried and refused by it, so the six towns first drawn that way had their side nights rendered in a second pass that builds the scene
once and renders only those two).
FOUND AND FIXED ON THE WAY:
- THE GLIDE TOOL WROTE A STALE GLIDE (rule 495(a)): RUN FIVE 11/6 opened the wide pictures EXT px on both sides and moved their taps;
  tools/bohemia_cook_every_town_the_glide_10_26_26.py kept reading the moved taps against the unmoved scenes, so run as it stood it pinned
  nothing and wrote a glide its own gate calls stale (the gate re-aims the taps itself). Its main now computes on the 2060 frame; run on
  main before this build it reproduced the stored glide byte for byte.
- A SIGN 4 CM PROUD OF A WALL moved Church's upright gun shop's step one pixel into the phone's corner ('keeper under the phone smith'):
  every sign and roof piece is now a piece of the picture the walk never measures; no shop's box, door or step moves.
- A BILLBOARD ON A ONE-STOREY SHOP'S ROOF hid the stall behind Church's gun shop ('step of stall on smith'): signs hang on walls only.
- A PROP WIDER THAN ITS END OF THE FRONT stood on Custom's doctor's step: each prop has its reach, and goes only where it fits in its end.
- RUN FIVE'S SIDE SHIP SHIPPED NOTHING WITHOUT A RENDERED NIGHT, while the four layouts' ship beneath it makes one: it now ships a side
  drawn by day (tools/bohemia_run5_the_town_drawn_whole_11_6_26.py ship_tall).
- THE CARTEL OUTGROWS THE BOX (RUN FIVE measured 13.6 GB): its wide render was killed for memory again; it is drawn last, alone, with RUN
  FIVE's own two settings (--simplify: the rig's dents cut once, finer than a pixel at the screen's size; --no-denoise: 32 samples). A
  browser gate run beside a render killed a render too: no browser gate runs while a town draws.
SPEED: a wide town about 11 minutes on this box's four cores; an upright town built once and drawn three ways (six renders) about 14.

## WHAT IT COSTS (rule 480(c))
Every picture keeps its pixel size (3260 x 1092 wide, 1024 x 1820 plain upright, 1024 x 2080 each phone side), so the screen decodes and
draws the same pixels as before. ALL FOURTEEN, 112 pictures: 33.04 MB before, 31.96 MB now.
THE FRAME WALK (tools/bohemia_frame_walk.js --no-alpha --stop 'town > shop', the demo upright, the CPU slowed four times, the same box, a
checkout of the commit before against now, run back to back with nothing drawing):
                                   before (6c38614f4)                    now
  the town he wakes in             11.3 fps, 33 over 50 ms, worst 133    10.5 fps, 30 over 50 ms, worst 150
  map > town                        6.9 fps, 45 over 50 ms, worst 533     5.9 fps, 46 over 50 ms, worst 1317
  town > shop                      16.9 fps, 22, worst 450 (armourer)     8.3 fps, 26, worst 200 (no shop: Blues sells none)
NOT A PAIR: the walk opens the town of each new game, Reds before and Blues now, so the steps are different towns; the box's own walk is
choppy at every step (the map itself 2 to 9 fps, the boot 12 to 15), PLUMBER's line. A same-town paired walk is OWED (the census takes its
town from the new game: it needs an arm to pin the town).

## PROOF
ALL FOURTEEN, on the real screen through the demo on a phone both ways (gate THE TOWN IS ONE PICTURE, every town opened in both
compositions, both phone sides, day and night): every town on the glass after its door (P0 52 of 52 upright and 52 of 52 on its side),
under and round the phone the town's own picture (P2 52 of 52 both ways), nothing cut (P4), nothing threw (Z both ways). The kennel's and
the yard's taps: every door walked to from both ends of the street, clear of both phone corners, each with its glide id (EVERY TOWN TALL
AND WIDE legs 4 to 6 and 10).

## THE GATES
Before -> after (run on main before any change, then after the ship of all fourteen):
  EVERY TOWN TALL AND WIDE        10/1 -> 10/1 (its red is old: Blues wide's doors from the right, the same list before and after)
  EVERY TOWN SCREEN ITS OWN        8/0 -> 8/0
  NOTHING TAPPABLE UNDER THE PHONE 22/0 -> 22/0 (N7 went red on the made-from nights and green again on the rendered ones)
  THE TOWN IS ONE PICTURE          11/2 -> 11/2 (its two reds are old: P1 asks 56 views both ways and the demo opens 13 towns, 52)
    P3 NO MIRRORED BAND went red with the last eight (Homeless wide night 0.167 against its 0.15 line, column 1812) and is green again at
    the check's root (rule 495(a), a stale calibration comes back to the truth): the line was calibrated 'every town's picture 0.00', but
    main's own Homeless wide night already read 0.143 (0.154 by a second decoder). What it read at 1812: two segments of the wash's flat
    night concrete (there before) and the new cocktail glass on its sign, a symmetric thing standing on the seam. A copy is continuous, so
    a seam now mirrors only where three or more segments IN A ROW mirror. Re-measured: all 84 drawings 0; planted into Homeless wide day
    and run through the gate itself, a band flipped under itself 0.54 and the old pad's square mirrored four ways and tiled over the
    bottom-left third 0.25: both still fail it. P0 52/52 and P2 52/52 both ways, P4, Z nothing threw.
  PAGES PUBLISH                    29/1 (900.3 MB) -> 30/0 (857 MB with the studio's own cleaning since)
  THE PACKS ARE THE BAR            9/2 -> 9/2 (its reds are old debt; this tool is on K1's list with the 54 cook tools that draw in 3D)
COOK's own tall-and-wide gate names the door props and post signs as props (front_, sign_): each goes where its end of the front has room,
so a narrow upright shop carries fewer; the shops stay buildings, every one in both pictures.

## ROOM ON THE SITE (rule 482(c))
The site read 900.3 MB of its 900 MB cap before this build (other lanes since 897). COOK TWO's two street-kit review sheets
(kit_street/sample_board.webp and before_after.webp, 1.97 MB) were published inside the fight's folder though no page loads them (only the
tools that drew them name them): moved to records/target/cook2_kit_street_review/, the street kit tool writes its sheet there now, and the
pack gate's debt list loses their two lines (THE PACKS ARE THE BAR 9/2 before and after: its two reds are old debt). PAGES PUBLISH 30/0, 897 MB.

## FOR THE OTHER LANES
- RUN TWO: the boxes 'dogs' and 'train' are in towns[name].wide/.tall/.tall_left/.tall_right with their doors; ORDER and RL leave them out,
  so nothing changes on screen until you wire them (KEEPERS.train exists; a kennel sheet does not).
- WORLD: kennels are drawn at the Anarchists, the Homeless and the Trades; no town rolls dogs today (records/target/bb/town_mix.json: kennels are Battle Brothers' small
  and medium forts). The yard is drawn at the Caravans and the Remnants.
- THE CARTEL, MOB AND NETWORK UPRIGHTS HAVE NO FREE GROUND for a yard (their open yard is all taps: stall, board, hiring posts, the lot,
  the build ground, the bar's fire); a re-lay of the fort upright (COOK, the four layouts' frame) comes before their yards.
- PACK GATE K1 lists this tool with the 54 cook tools that draw in 3D through the master rig rather than from the tile packs (the towns
  always have); named, not hidden.

[bb Battle Brothers' town screen: every building's trade reads at a glance, the weaponsmith's racks, the armourer's mannequins, the
temple's steeple, the kennel's runs]
[analog horror: a red dot on a rifle's scope still on at night with nobody holding it; a dummy with a television for a head, snow on its
screen; a camera on a pole whose red eye watches empty runs]
