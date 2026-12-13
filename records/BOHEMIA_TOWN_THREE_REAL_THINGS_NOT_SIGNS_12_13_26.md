# TOWN THREE: REAL THINGS, NOT SIGNS (12/13/26) -- THE DESIGN, WRITTEN BEFORE THE BUILD

VAMILY rule 634 (a), (b) and the tier half of (c). Screen laws 13 and 14 (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md).
His words (Paolo 12/13, screenshot records/paolo_screens/BOHEMIA_PAOLO_BLACK_SIGNS_ON_STICKS_NEVER_AGAIN_12_13_26.jpg):
'Bro, on my soul, I know you didn't just put a square opacity thing that says scavenge and call it a day... not all settlements
get the scavenging option. Probably you won't be able to scavenge a part of town that's a higher tier. Probably only low tier
vibes... Never again, bro. You can't just fucking put like a black sign with a black stick underneath and call it a day for our
game. Like, look at these three... where to recruit people, where you could get a drink to boost morale, or you can scavenge.'

## 1. THE SWEEP: EVERY PLACEHOLDER SPOT IN EVERY PLACE SCREEN (measured, records/target/town_three/SHOTS_before.json)

The tool (tools/bohemia_town_three_shots.js) opened the real settlement screen at phone size, upright and sideways, by day and
by night, at the 26 places of the county list and at his own camp, and read what is drawn over each door.

| where | spot | what was drawn | the drawer |
|---|---|---|---|
| all 26 places | THE HALL (who wants work) | a dark square plate with three bone silhouettes, on a black pole when raised | drawSigns + menSign |
| all 26 places | THE BAR (a drink for the men) | a dark square plate with a bottle icon (market_icons/w_bottles), on a black pole | drawSigns + SIGN_IM |
| all 26 places | THE LOT (scavenge) | a dark square plate with the word SCAVENGE (PICKED CLEAN), on a black pole; pinned to the glass's edge with an arrow when off it | drawSigns + scavSign + scavEdge |
| his camp | THE LOT | the same SCAVENGE plate on a pole, on open ground by the supplies | campLot + drawSigns |

Everything else he taps in a place is already a real thing, rendered in the place's own 3D picture or kit: the board (the
Elder's desk), the stall, the smith and the armourer (their benches), the barber, the clinic, the kennel and the yard (WORLD 26:
'where the picture draws them'), the pit (the arena's own rendered water and plywood), every piece of his camp (CAMP TWO's
kit), his home's lots (HOME BASE's footage; his own written SIGN on a lot is his words on a plate he chose, not a placeholder).
So the whole defect is ONE drawer and three plates, and replacing the drawer fixes every place at once, his home included.

What the plates were standing on (the before crops, records/target/town_three/before_crop_*): in a camp (THE TUNNELS, JEAN)
the bar's plate hung over BARE SAND; there is no bar in a camp's picture at all. The lot's plate hung over bare sand in JEAN and
over a building's roof in HENDERSON. The hall's plate hung over the men already waiting at a rail. The plates were not naming
three things; they were standing in for two things that were never built and covering one that was.

## 2. HOW BATTLE BROTHERS DOES IT, AND WHAT WE TAKE

Battle Brothers' settlement screen is one painted view of the town and every building in it is a small painting of that
building; you click the building, never a label (reference/library/battle_brothers/10_UI_AND_FEEL.md). Which buildings a
settlement has depends on what it is: a fishing village has no weaponsmith, a city has a temple and a harbour
(01_WORLDMAP.md: villages, towns, cities, each with its own set of buildings). There is no scavenge building in Battle Brothers;
digging is ours, and Battle Brothers' loot screen after a fight (the items laid out as their own icons) is the model for what
he sees when it pays out (that half is SCAVENGE ONE's, rule 634(e)).
TAKEN: each spot is a picture of the thing itself, drawn in the place's own art, standing on the place's own ground, and a
place gets only the things a place like it would have.

## 3. THE THREE THINGS (who gets it, where, why, what he sees: rule 634(b))

Every object is built from the game's OWN rendered 3D pieces (the fight board's props and CAMP TWO's kit, made on the rig's
camera, sun and wear: fight_ground/light_oil_drum, cover_dumpster, kit_cover/cover_car_burned, swapmeet/sm_coolers,
warehouse/wh_drums), drawn at the people's own scale (a person personH tall, the pieces at personH / 98, the camp kit's ruler)
and in depth with the people (a man standing in front of the barrel covers it; a man behind it is covered by it). The small
parts no model exists for (the flame, the cardboard, the plank, the bottles, the bulbs, the tarp) are drawn at the same pixel
size as the pieces, in the pieces' palette, never smoothed. At night every piece takes the dusk the people take (duskOf), and
the light each thing makes is added on top (the fire, the bulbs, the flashlight).

### 3a. THE HALL: THE MEN WHO WANT WORK, ROUND A BURN BARREL
- THE OBJECT: an oil drum burning trash, the men who want work standing round it, two pieces of torn cardboard with their asks
  in black marker, one propped against the drum and one hung on a string round the front man's neck (a sandwich board), in his
  depth, front and back.
- THE WORDS ON THE CARDBOARD, draft:true, in a scrawl, never the game's font: WORK, ANY WORK, WILL FIGHT, HAVE BOOTS,
  WORK 4 FOOD, 2 KIDS. Three to five letters a line so they read at a glance on a phone.
- WHY IT READS AT A GLANCE: everybody alive knows this picture. The Depression's men standing on a corner wearing their ask on a
  board; the day labourers at dawn outside a hardware store; the Hooverville barrel the men kept lit all night. It is the most
  realistic hiring post there is, and it is morbid without a drop of blood: grown men begging for any work, any at all.
- HOW HE KNOWS HE CAN TAP IT, WITHOUT A BOX: the fire moves (six keys, three a beat, the camp fire's own rhythm), sparks lift on
  the beat, and at night the barrel throws a pool of warm light on the ground and on the men round it, the brightest thing in
  the camp. The board on the front man lifts a little on the beat (he is holding it up to you). Under his finger the barrel, the
  board and the men catch the light like every other door (the lit pass draws the object itself, not a rectangle of picture).
- WHO GETS IT: every place with a hall (every town, camp and fortress that hires). A fortress keeps the barrel (a bread line
  forms wherever there is a wall to stand against).

### 3b. THE BAR: A PLANK ON TWO DRUMS, COOLERS, BOTTLES, A STRING OF BULBS
- THE OBJECT: a counter made of a plank laid over two rusted drums, a row of mismatched bottles on it (homebrew in old liquor
  bottles, one with a rag in its neck), a stack of coolers beside it, a string of bulbs on a wire over it; in a camp the whole
  thing sits under a sagging blue tarp on poles (the shebeen, the speakeasy of a squat camp). The barman (the bar's keeper, who
  already stands at the bar's spot) stands BEHIND his counter: the counter is laid in front of him, so the place is a man
  serving drinks, not a sign.
- WHY IT READS AT A GLANCE: bottles in a row on a plank and a string of bulbs are a bar in every language; nothing else in a
  camp has electric light. Where the dollar died, the bar is the last place that still has power and the thing everyone pays
  for first (Prohibition's blind pigs, a squat camp's cooler and tarp).
- HOW HE KNOWS HE CAN TAP IT: the bulbs glow (by day a little, by night a lot, a warm pool under them), one bulb is dead and one
  flickers and drops out on the beat now and then (analog horror at the source: the power is never clean); a bottle catches a
  glint on the beat. Under his finger the counter and the coolers catch the light.
- WHO GETS IT: every place with a bar. In a town or a fortress whose picture already draws a bar building, the counter stands on
  the street in front of its door (the bar spilled outside), no tarp.

### 3c. THE SCAVENGE GROUND: AN OPEN DUMPSTER AND A GUTTED CAR
- THE OBJECT: an open dumpster spilling trash and a burned-out car with its doors open, side by side on the lot's ground, loose
  junk round them; at night a flashlight somebody dropped in the dumpster still burns, its beam lying across the heap.
- WHY IT READS AT A GLANCE: an open dumpster and a stripped car are what scavenging looks like in every city that ever lost its
  money: Buenos Aires' cartoneros after the 2001 crash pulling carts through the night for cardboard and scrap, Venezuela's
  people in the garbage after 2016, Detroit's scrappers stripping cars and houses for copper. Morbid realistic, light touch.
- HOW HE KNOWS HE CAN TAP IT: a glint hops across the metal on the beat (something in there catches the light), and at night
  the flashlight's beam. PICKED CLEAN: no glint, no light, the junk strewn on the ground round the dumpster where somebody
  pulled it all out, the heap dark. He sees it is empty before he taps; the tap says so in one line from YOU.
- WHO GETS IT (rule 634(c), his 'probably only low tier vibes'), the town data's own tiers (settlement_ground_towns and the
  county list):
  - CAMP tier: YES, always. THE SHOPS, THE CLINIC, THE TUNNELS, THE COLORFUL CAMP, YOUR OWN CAMP (Custom), LAKE MEAD MARINA,
    JEAN, SEARCHLIGHT, MT CHARLESTON LODGE, MOAPA (10 places).
  - HIS OWN CAMP on the map: YES, always (he camps on a ruined block).
  - TOWN tier: ONLY WHILE IT IS WRECKED: a town that was raided (its 'raided' card, its burnt house) has a wrecked part to dig
    through until it recovers. Otherwise NO: the town's own people strip anything worth taking long before a stranger walks in.
    THE CHAPEL, DOWNTOWN, THE PARK, THE BLOCK PARTY, HENDERSON, BOULDER CITY, PRIMM, PAHRUMP, MESQUITE (9 places).
  - FORTRESS tier: NEVER. THE STRIP, NELLIS GATE, THE DATAFORT, THE YARDS, THE TRUCK STOP, HOOVER DAM, INDIAN SPRINGS (7).
    A fortress's walls keep its trash; its guards strip its dead.
  - HIS HOME (tier home): untouched, HOME BASE TWELVE is rebuilding it.
  The fight's dead (his 'a recent battle: more ammo') are searched on the same ground, so they follow the same rule: a camp's
  dead lie where they fell for him; a town's are stripped by the town unless it is wrecked; a fortress's by its guards.
  The heap is the door to SCAVENGE ONE's game; this lane never touches the game's own screen.

## 4. WHAT DIES
drawSigns, signRect, scavSign, menSign, scavEdge, scavDoorsOnGlass, DOOR_SIGNS, SIGN_IM and the edge plate with its arrow are
deleted, not hidden. A spot off the upright glass is no longer pinned to the edge by a plate: the place is wider than an upright
phone and he drags it, as he drags to every other building; the fire's light and the bulbs are seen from the edge of the glass
before the thing is (and TEACH ONE owns any line that says so).

## 5. THE GATE (in the suite, gates/town_three_gate.js)
No place screen draws a tappable spot with a plate: no dark fillRect plate, no strokeRect frame, no pole, no word drawn on the
picture by the spots' drawer; every spot names its own art (the files it draws from, each on disk); scavenging is offered only
where the tier allows (measured: 0 fortresses, 0 unwrecked towns, every camp and his camp; a raided town has it); every spot
opens its own building at phone size, upright and sideways; the after shots on disk.

## 6. CHECKED AGAINST HIS STANDING SCREEN LAWS (before shipping, again at the end)
1 every button on the phone: the objects are the town's things, pressed in the picture like its buildings (allowed). 2 the phone
never covers: the objects keep off FIT.phonePic. 3 small, clean, one VHS look: no box at all. 6 no shutters, no red X. 8 nothing
pops up; the cardboard is the men's own words on a real thing in the world, the only words drawn. 12 analog horror: the dead
bulb, the flashlight left burning, the fire throwing faces out of the dark. 13 no placeholder ever: this record. 14 a feature is
a design: section 3. 15 no old asset, no stand-in while loading: a piece not loaded is not drawn (never a grey box, never the
old plate). 16 one game, one phone: nothing here has its own panel.

[bb Battle Brothers' settlement screen paints each building and you click the building; a village gets fewer buildings than a
city. Ours paints each thing: the men round the barrel, the barman behind his plank, the dumpster; a camp gets the dumpster, a
fortress never does.]
[analog horror: one bulb on the bar's wire is dead and one drops out on the beat; at night a flashlight burns in the dumpster
with nobody holding it; the barrel's fire is the only thing that shows you the men's faces.]

## 7. BUILT (BUILD 12/13 REAL THINGS, NOT SIGNS), AND MEASURED BY PLAY

- slices/bohemia_place_spots.js: the three things, baked once a kind from the game's own renders (fight_ground/light_oil_drum,
  warehouse/wh_drums kept to the drum's own pixels, swapmeet/sm_coolers whole, cover_dumpster, kit_cover/cover_car_burned) plus
  the parts drawn at the same pixel: the fire (six keys, three a beat), the cardboard and its marker (a 3 by 5 hand, W and M five
  wide; the propped one at two pixels so WORK reads on a phone), the plank and its grain, the bottles (a rag in one neck, two
  glasses), the poles and the wire of seven bulbs (one dead, one that drops out on the beat), the camp's tarp (pitched on a ridge
  rope, sun-faded, stained, a square of duct tape, a torn bite, the hem drooping between grommets, the back corners roped out),
  the trash bags, the tyre, the cans. Night: every piece takes the people's dusk; the fire, the bulbs and the flashlight add
  their own light. Past twice its own pixels a thing is softened like the camp's ground (CAMP FOUR's digital zoom).
- slices/BOHEMIA_SETTLEMENT_SCREEN.html __REAL_THINGS_NOT_SIGNS__: where each thing stands (the barrel in the gap the men's line
  leaves at the hall's tap spot, a step in front of them; the counter in front of the barman with the poles and bulbs behind him;
  the heap on the lot's ground, the first place near it that covers no other door, nobody's body and no roof), drawn in depth
  with the people (drawPeople), the front man's board drawn with him, the barrel's light on the ground before the people and on
  them after, a tap on the thing is its door (spotAt, ahead of the buildings like the plates were), the thing catches the light
  under his finger and on the first visit (spotLit), never a rectangle of picture. scavHere and lotByTier: the tier rule, run
  after the traits land. The camp's lot ground is three men wide for the heap. DELETED: drawSigns, signRect, menSign, scavSign,
  scavEdge, scavDoorsOnGlass, signAt, DOOR_SIGNS, SIGN_IM, MEN_SIGN, SCAV_SIGN, the edge plate and its arrow.
- MEASURED (tools/bohemia_town_three_play.js, records/target/town_three/PLAY.json, the run that shipped): 26 places, a raided town
  and his camp, upright and sideways, a real finger: the tier right 56 of 56 (camps 10 of 10 with the heap, towns that stand 0 of 9,
  fortresses 0 of 7, the raided town and his camp with it); 132 of 132 taps on the things opened their own building; every other
  door opened itself (nothing stolen); 0 plates; picked clean dark and still the lot's door, both ways; 0 page errors. Pictures: records/target/town_three/after_* (upright and sideways, day and night, crops at three times the
  phone's pixels, the play's own shots).
- Re-aimed to rule 634: TOWN ONE B (the plate legs: now the heap is the door), THE KENNEL AND THE YARD OPEN S5 and A5 (the
  hall's plate of men: now the men round the barrel), THE TOWN AND THE HIRE H4 (the post's and the bar's plates: now the things
  themselves, tapped).

## 8. WHAT IS NOT DONE, SAID OUT LOUD
- The three things are composed from renders and hand-drawn parts on the canvas, not rendered in one Blender scene through
  COOK's settlement rig. They sit in the same light and scale as the people, but a single render of each (the barrel with its
  fire's light baked on the ground, the tarp bar, the heap) through tools/bohemia_cook_the_settlements_through_the_rig_10_20_26.py
  would be one notch more of a piece with the town's own picture. Routed to COOK / DIRECTION as the next step, not blocking.
- Upright, a place is wider than the phone, so a thing can be off the glass (the old plate was pinned to the edge with an arrow).
  Now he drags to it like to every other building; the fire's light and the bulbs are seen at the edge first. If he misses it,
  TEACH ONE's line or a light at the edge is the fix, never a plate.
- The scavenge game's own screen, its phone and the finds' icons are SCAVENGE ONE's (rule 634(e)).
