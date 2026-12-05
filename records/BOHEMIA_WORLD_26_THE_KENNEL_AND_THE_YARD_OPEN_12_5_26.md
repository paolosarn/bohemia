# WORLD 26: THE KENNEL AND THE YARD OPEN, A SHUT SHOP GOES DARK, THE SICK TOWN AGREES (12/5/26)

BUILD 12/5k - THE KENNEL AND THE YARD OPEN. The coordinator's VAMILY to WORLD TWENTY-SIX (the towns): rows 871, 872, 873 (EYES FIVE's
3(a) to 3(d), records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_LAPTOP_12_04_26.md), then WORLD 24's NEXT. Rules read: 480, 482,
495, 499(h), 503, 510 to 515. VOTE card world26-the-kennel-and-the-yard-12-5. Gate: THE KENNEL AND THE YARD OPEN
(gates/the_kennel_and_the_yard_open_gate.js, in the suite).

## 1. ROW 871: THE KENNEL AND THE YARD OPEN, AND THE KENNEL SELLS THE DOG

### Measured before
- COOK EIGHT (12/4zzk) drew a kennel at Anarchists, the Homeless and the Trades, and a yard at Caravans and the Remnants, with tap boxes
  and doors ('dogs', 'train') in every shape of their pictures. The town screen's door list (pickVariant's ORDER) and its rolled list
  (townMixClose's RL) left both out, so neither had a door, and BohemiaSettlement.where answered nothing for them.
- The roll: no place in the valley ever rolled a kennel (Battle Brothers keeps kennels in small and medium FORTS; our forts are large,
  our small and medium places villages; CAMP FIVE: 0 of 2,000 games). Training rolled at the Cartel, the Mob and the Remnants always and
  the Network 39%, Caravans 10%, but no town's screen opened it.
- The yard's old sheet offered 'swap a veteran's mastery' to S.veterans, a list the map never hands (only the retired loop page did):
  it could never be used.

### Battle Brothers first (rule 499(h))
- THE KENNEL: 'Kennels will offer a number of both unarmored and armored Wardogs' (bb_all/1033_Hounds.txt); ARMORY 4's read of the
  scripts: the kennel's war dog R 0 (every delivery) at 0.75 times (records/target/bb/hounds.json shops.kennel, already in our data).
  Kennels stand in small and medium places only, a third of the time, and every world has one (the first fort is forced,
  records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md s4 and caveat 1).
- THE TRAINING HALL: 'Veterans here help train your mercenaries in exchange for money, giving them a boost in experience gain over a
  few battles. Training price is mainly influenced by level of the trainee, increasing proportionally with added levels (e.g. Veteran's
  Lessons costs 253G for a L1 recruit and 1106G for a L10 fighter)'; Sparring Fight +50% next battle, Veteran's Lessons +35% next 3,
  Rigorous Schooling +20% next 5 (reference/library/grok/wiki/CORE_WIKITEXT.md). Training halls only in large places (97% of large forts).

### Now
- THE DOORS ARE THE PICTURES': records/target/bb/town_mix.json stations.pictured names, for 'dogs' (THE KENNEL) and 'train' (THE YARD),
  the shop each needs and the towns whose pictures draw the door; engine/bohemia_town_mix.js pictured() adds them to a town's open
  stations AFTER the no-two-alike pick, so the shops' roll is byte for byte what it was (0 places moved over 2,000 games x 14 places).
  A town with the shop and no door drawn (the Cartel's, the Mob's and the Network's training halls) opens no door and his map names none
  (COOK EIGHT's NEXT (1) draws their yards; the town then joins the list, and the gate binds the list to the pictures).
- THE KENNEL TOWNS KEEP A KENNEL: Anarchists (medium), the Homeless and the Trades (small) 'always' have 'dogs' (town_mix.json kinds,
  the Church's way of keeping its doctor): Battle Brothers' size for a kennel, and the valley always has one, as Battle Brothers forces.
  Caravans (large) always keeps its yard; the Remnants rolls it every game (large_mountains_fort). All five open in every game.
- THE KENNEL SELLS: slices/bohemia_dog_stall.js kennel(): the dog man ('AT THE KENNEL') speaks; the kennel's own dog every delivery
  (engine/bohemia_shelf_odds.js dogs, R 0 at 0.75, split by where it is sold: kennelStock for THE KENNEL, stock for the watch's dog at
  THE STALL, S.stock.kennel and S.stock.dogs, each its own sold list); the stall's way (one tap says where it goes, from his mouth; two
  buy it onto a man's belt, else the stash). Measured: Anarchists 32 batteries on the bare page (0.75 of 41, the town's own on top),
  43 in the stranger's demo (his standing there).
- THE YARD TEACHES: slices/bohemia_town_yard.js and records/target/bb/training_hall.json: ONE BOUT +50% next fight, THE COURSE +35% next 3,
  THE LONG DRILL +20% next 5 (our names, the wiki's numbers); the course's price is Battle Brothers' straight line, 253 crowns at level 1
  to 1106 at level 10 (25 to 111 batteries at the town's 1.0), times the town's own multiplier; the other two priced by the learning
  they add against it (0.476 and 0.952 of the course: the wiki gives only the course's price; a Grok ask). One tap on a man: the
  lesson and its price in the keeper's mouth; a second pays. The lesson is kept in his place's own TRAINING YARD store
  (engine/bohemia_home.js train(store, name, day, lesson): a lesson's own numbers, one at a time as Battle Brothers), and the crew
  screen's after-fight count pays it out (BOHEMIA_ROSTER_SCREEN, BohemiaHome.trained): measured, Raul at level 4, 59 batteries at the
  Remnants (1.1), his next fight 100 -> 135 experience, two left.
- The map's NEAR_SHOP and the screen's SHUT_SAY know the kennel and the yard (a shut one's neighbour says where the nearest is); his
  map's held finger says KENNEL and YARD (BohemiaTownMix.WORDS).

## 2. ROW 872: A SHUT SHOP GOES DARK, THE HALL'S SIGN READS AS A HALL

### Measured before
- COOK EIGHT's fronts (a sign on the wall or its post, the props at the ends, salvage on a tall roof) are painted into the one picture
  every game shares; which shops a town has is rolled per game (rule 503). So a shut shop wore WORLD 22's shutter and dead sign AND its
  lit front: the clinic's green cross lit beside the red X (Anarchists, the Homeless, the Mob), the barber's scissors and pole (Anarchists,
  the Cartel, the Homeless), the bar's glass (the Homeless).
- RUN TWO's door sign over the hall was a pistol (DOOR_SIGNS, 'men with guns, for hire') in all thirteen towns, six of them with no gun
  shop; since 12/4zzi the gun shop wears a rifle, so a town showed two guns and one was the hall.

### Now
- THE FRONT COMES OFF AT THE SOURCE: tools/bohemia_world26_the_dead_signs.py takes every town picture (13 rolled towns x wide / tall /
  tall_left / tall_right x day / night = 104) as it was before COOK EIGHT dressed it (the dressing commit's parent) and as it is; where
  they differ near a shop that can be shut (the gun shop, the armour shop, the stall that sells both, the bar, the barber, the doctor) is
  that shop's front. Each differing piece goes to the nearest shop box (0 inside it, at most 90 px past it: a bar's glass stands on its
  own post at the back of its patch). Each piece is then one of two things, kept soft at the rim in one small atlas a picture
  (slices/settlement_ground_towns/dead_signs/, 104 atlases and dead_signs.json):
    TAKEN DOWN: where the old and the new picture agree round the piece (the median difference in a 6 px ring at most 9), the old
    pixels go back in (any light of the old picture's own inside it switched off too);
    SWITCHED OFF: where they do not (MEASURED: Blues' night picture before COOK EIGHT was lit another way; putting its pixels back left
    blotches and half a cross), the piece's own lights (bright, coloured, never the orange a lamp throws on sand, hue 18 to 60) are
    its own pixels gone grey at 36% (a dead tube).
  And a colour pass, because some fronts were in BOTH pictures (Blues' cross stood before COOK EIGHT, so the two could not show it):
  a shut doctor's pharmacy green and a shut bar's neon pink, small bright pieces within 90 px of the shop's box and never inside
  another shop's box, switched off the same way (measured: the Mob's glass glows pale, saturation 0.34 to 0.5, 54 px past its box).
  Nothing invented: every pixel is COOK's own render, of the building before the fronts or of the front itself, dark. His own place
  is never rolled and has none.
  SEEN BY THIS LANE on the pictures (before | after, the tool's previews): Anarchists day and night, Blues night, the Homeless upright,
  the Cartel night, the Mob upright at night: every shut doctor's cross gone or dark, the shut barbers' scissors and poles gone on the
  posts, the shut bars' glasses gone or dark, the props gone. A MISS, ROUTED: a FORTRESS barber's scissors plate hangs on the same wall as
  the gun shop's rifle (COOK EIGHT's fortress fronts carry two trades a building) and is neither in the two pictures' difference nor
  lit, so the Cartel's and the Mob's shut barber still show their white scissors plate (unlit). Next: the plate's own bounds from COOK's
  scene (its sign_barber object projected), or the plate by its bone colour in the barber's box.
- THE TOWN SCREEN: drawTraitLooks lays a shut shop's patches (deadSignsHere, deadSignDraw) before its shutter and dead sign; an open
  shop keeps its front. The atlas is asked only in a town with a shut shop, the picture on the glass only, and let go on LEAVE with the
  town's other pictures (townLetGo). window.__DEAD_SIGNS_LIT = the way it was (the card's BEFORE, the gate's PLANTED).
- THE HALL'S SIGN IS ITS MEN: the post's plate shows three men standing in a row, cut from the men at its post (their own rig stills,
  the town's crowd when the post is thin), each one silhouette in the plate's bone, the middle one in front (menSign); the plate, its
  flicker and its tap are drawSigns' as before. Freed on LEAVE.

## 3. ROW 873: THE SICK TOWN SAYS WHAT IT IS
- Measured: the sickness card's 'any' line 'They boarded up the clinic windows to keep it in' was said wherever the town had no line of
  its own for the building, and its look drew planks across the OPEN clinic (drawTraitLooks: 'boarded' on VAR.boxes.clinic, the open
  one; a shut one had been moved to closedBoxes): an open clinic read boarded beside its keeper's 'yours still come first'.
- Now: records/target/settlement_traits.json sickness says.any 'Half the block is coughing. The doc has them on cots, and the rest stay
  shut in at home.' where the clinic is open, says.any_no_clinic 'Half the block is coughing, and no doctor in town. They board up the
  sick houses to keep it in.' where it is not (traitLine asks which); the smith's line says 'the sick houses', not the clinic; an open
  clinic is never planked (the look's line taken out, its reason in a comment). FOR DIRECTION / COOK: a sick town now has no picture of
  its own; cots out front of an open clinic, a rag on a sick house's door, is art to ask for, never painted here.

## 4. RULE 512 AND THE CODE
- The site: about +3.5 MB of patch atlases (104 files, 15 to 80 KB), loaded one at a time and only where a shop is shut; the training hall's
  file 2.6 KB, the yard's module 7 KB. A town visit adds one atlas (about 1 MB decoded) and a 150 x 120 plate, both let go on LEAVE.
- Rule 495: the kennel lives in the dog's module (bohemia_dog_stall.js), the yard in its own (bohemia_town_yard.js), the trainer is
  his place's (one store, one train()); the town screen hands each what it borrows (DOG_STALL, TOWN_YARD). No new patch block, no new
  hook line (THE PATCH LAYERS: the settlement screen 57 blocks as before).
- RE-AIMED, the reason in its comment: THE TOWN AND THE HIRE H4 (the post's sign is its men, no longer the pistol).

## 5. GATES
THE KENNEL AND THE YARD OPEN (new, in the suite): S1 to S5 static, A1 to A5 the town screen, B1 the demo, B2 nothing threw. The rest in
the commit.

## ROUTED
- COOK EIGHT: the Cartel's, the Mob's and the Network's yards (their training halls roll and have no door); when drawn, add the town to
  town_mix.json stations.pictured.train; re-run tools/bohemia_world26_the_dead_signs.py build after any redraw of a town picture (its
  'before' is the parent of the commit that dressed it).
- DIRECTION: golden the hall's plate of men and the shut fronts; the sick town's own picture (section 3).
- ARMORY: the armoured war dogs (hounds.json armored_later) are Battle Brothers' kennel stock too (R 0); the kennel reads them the day
  they exist.
- GROK: Battle Brothers' own prices for Sparring Fight and Rigorous Schooling (the town_training_dialog script), and how a burned
  attached location comes back (WORLD 24's NEXT (1)).

[bb Battle Brothers' kennel sells war dogs every delivery in a small or medium place; its training hall teaches a man for crowns by
his level, three lessons, one at a time.]
[analog horror: the shut clinic's cross is gone from its post, a pale square on the wall where the lightbox hung; at the kennel the dog
man's dogs pace their runs.]
