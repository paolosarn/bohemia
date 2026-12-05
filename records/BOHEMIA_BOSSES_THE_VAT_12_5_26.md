# BOSSES THREE, 12/5/26: THE VAT, THE LADDER'S 22ND: POWER IN, MEAT OUT; HIS VAT AT YOUR PLACE (rules 480, 482, 493(c), 495, 497, 499(h), 510, 512) BUILD 12/5u

BOSSES TWO's NEXT 1 (handoffs/BOSSES.md 12/4): 'THE VAT (22), the ladder's next: culture protein at volume: it feeds a city, and real meat
becomes a luxury (the surviving bioreactors), Battle Brothers first, the same list.' Rule 510 (12/4): ONE ACT. The ladder's file calls
bosses 20 to 39 act two's; there is no act two now, so THE VAT is simply the 22nd boss of one ladder, his sign after THE SEED's like
every boss after the one before, and his rows carry no act.

## BATTLE BROTHERS FIRST (rule 499(h))
- THE PLACE: Battle Brothers' legendary places, a fixed fight a master guards with a named piece no shop sells (THE HARD PLACES,
  records/BOHEMIA_BOSSES_THE_HARD_PLACES_11_27_26.md). His is THE VAT HALL; his lair is twelve men round him, his prize THE LAST
  CLEAVER, Battle Brothers' Butcher's Cleaver and Military Cleaver met in the middle and made his (ARMORY's named-piece rule,
  bb_all/1403: durability always better, two more stats; 35 to 55, worth 3,030, three times the plain cleaver), his hoard 1,120
  batteries (ECONOMY's one table, the ladder's step of 30 over THE SEED's 1,090).
- HIS PEOPLE: Battle Brothers' city states (the southern cities of Blazing Deserts that feed their people off their own stores): the
  conscripts who guard them, the gunners, the Indebted who do the work, an officer champion. A food plant's company town.
- THE FOOD: Battle Brothers' provisions (reference/library/grok/GROK_40_EVERY_FOOD_2026_10_01.md, the wiki's Provisions page): a man
  eats two bites a day; ground grain is the cheapest food and goes off in a week; smoked ham, cured venison and dried lamb are the dearest
  and only sold where a pig farm or a hunting lodge is round the town (its attached locations, reference/library/grok/
  GROK_ATTACHED_LOCATIONS_BB_LIST_2026_10_24.md); strange meat off a beast is cheap and gone in four days. OURS ON TOP, the way the rule
  says: food is one count (rule 209), and THE VAT's verb turns batteries, the money, straight into it.

## THE REAL FLOOR (realism first)
- Protein grown on power: gas fermentation grows single-cell protein from hydrogen (water split by electricity), carbon dioxide and
  air, at plant scale (Solar Foods' Solein, Factory 01, Vantaa, Finland, opened 2024); mycoprotein is grown in continuous airlift
  fermenters of over 150,000 litres (Quorn, Billingham). The ladder's own research (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md):
  cost falls only with very large vessels, 'its lock is capacity'.
- Rule 388's floor: 'when a batch dies with the power the pot still has meat in it.' So CULTURE takes power, and without it the button
  says NO POWER.

## WHAT IS THERE NOW
- FOUND BY A SIGN (records/target/bb/boss_map.json row 22): a tin with no label on a fence post, a stamp in its lid: 'GROWN, NOT
  KILLED. THE VAT.', placed once THE SEED falls; his hall the nearest industrial, warehouse or storage block.
- HIM (records/target/bb/boss_act_one.json): 'THE MAN WHO FEEDS THE VATS', 'Eat up.' (rule 455's two words, quiet, draft), kind
  gladiator, his crew a polearm conscript, a gunner, an Indebted and a conscript, his own body (below). His fight is the works board.
- WHILE HE STANDS (slices/bohemia_bosses.js (32) HIS FEED TANKS, the reach engine's new 'vats' entry, one line): three stainless tank
  trailers round his hall, chained, his stencil on each, the culture lit in their sight glasses; the first time a day in his reach the
  number says HIS PROTEIN.
- WHEN HE FALLS: each tank's tap is anybody's: a stop on its block picks +3 FOOD, once a day a tank (at volume: a bed gave 2); his card
  says '3 FEED TANKS ARE YOURS' and 'HIS RATION CARDS: +1120 BATTERIES'; his hall's roll-up door up and lit, pallets of plain tins out
  front for anybody.
- HIS VERB, CULTURE ((33) in the page): at your place or his hall, once a day, 3 BATTERIES of power go into the vat and 12 FOOD come out
  into the wagon. That is four food a battery where the stall sells one food for two batteries (stall_prices.json): at volume, the vat
  beats buying, but it costs power every time. With fewer than 3 batteries the button says NO POWER (the row's own word for why it is off,
  read by one function, bandOf(), that the band and the gate both use). HIS STARTER hands it over: a 1 L glass bottle two-thirds full of
  flesh-coloured culture, a strip of masking tape round it (tools/bohemia_bosses_what_they_hand_you_11_3_26.py 'starter'); THE TECH
  (person_woman_2) is the person his hand names, the way THE SEED's librarian is.
- HIS BUILDING AT YOUR PLACE (rule 497): THE VAT, earned by CULTURE alone (home_base.json unlocks.vat: 'BEAT THE VAT', 'Meat walks off
  or it goes bad. Beat the man at the vat hall and we grow our own.'; builds.vat: 4 tape, +4 food a day, +3 worked, the most food of any
  build; ECONOMY's worth earned.vat); the lot catalogue's THE VAT (engine/bohemia_lotbuild.js); 4 OF 15 BUILDINGS OPEN at the start. Its
  picture at your place is the water tank's (slices/BOHEMIA_SETTLEMENT_SCREEN.html HF_PIECE) until HOME BASE cuts its own: SAID, NOT
  HIDDEN. ITS SOUND: 'THE VAT: A TANK THAT HUMS AND BUBBLES' (a real spin cycle slowed to half into the stirrer, real drops quickened
  into air bubbling up through the culture, a real can opened; CC0, tools/bohemia_his_place_heard.py, engine/bohemia_settlement_heard.js
  HOME_IDS), heard day and night (a machine, not people's work).
- HIS PICTURES (tools/bohemia_bosses_the_vat_places_12_5_26.py, THE SEED's way through COOK's map rig): THE VAT HALL before and after
  (a tilt-up concrete food plant and three stainless fermenters on their legs), his FEED TANK before and after, CULTURE's STARTER (a
  steel pail of culture, the jar, plain tins).
- HIS BODY (tools/bohemia_bosses_the_vat_body_12_5_26.py, the one kit and the one pack): a heavy thick-necked man, the last butcher on
  the Strip, a black french crop and full beard, a cheek burn, a BONE COCOON COAT (the plant's white coat) over a storm turtleneck, coal
  column trousers, coal mid boots, soot gloves; THE LAST CLEAVER in his fist, the starter jar in the other hand, a rack of sample vials on
  his belt. Never purple 0.0%. TRIED AND THROWN OUT on the stills: bone boots and a grey beard on a fair skin under the bone coat read as
  one pale egg; then a SALT SKULL (it takes no hair colour) kept the head a blank egg; the black crop gives him THE SMITH's dark cap,
  the read that holds at the fight's size. The culture at skin's pink read as a hand: a deeper rose behind clear glass.

## FOUND AND FIXED ON THE WAY (rule 495(a), at the root)
- THE BATTERY TABLE TOOK CULTURE'S PRICE FOR THE FADE'S. ECONOMY's one table finds THE BARBER's fade price in the page by the first
  match of 'cost = V.cost | 0 || n'; the first draft of CULTURE's batch had a typed fallback ('|| 3') above the fade's, and the prize tool
  stamped it to the fade's 1. The cause was the typed fallback: CULTURE's price and food now live in its row alone (the batch refuses a
  row with no price), and the gate's C1 holds it.
- THE BAND'S OFF WORDS were one inline expression in verbHere(); they are one function, bandOf(id, a), that verbHere and the new
  BohemiaBosses.verbBand(id) both read, and a row can name its own word for each 'why' (THE VAT's 'no batteries': NO POWER) instead of a
  power cut reading 'CULTURE TOMORROW'.
- THE WALK'S HAND LIST: the whole-ladder walk read what a boss held through a list of three (fairways, beds, anvils); it reads
  BohemiaBosses.reach(n), off the page's own REACH, so a new boss's reach needs no new line there.
- THE ONE TABLE COUNTS EVERY DIGIT in a sentence that names batteries: '3 BATTERIES IN, 12 FOOD OUT' held two numbers for its one row,
  so the tip and the hand's line say 'A DOZEN FOOD'; the rise after a batch still shows the real numbers from the row.

## BOSSES TWO's NEXT 2 AND 3
- NEXT 2 ('the plots... could become a building's job instead (his call, not asked)'): not asked and not built; it stays his call, and
  nothing in this round made the band longer for him to feel (CULTURE shows only at your place or his hall).
- NEXT 3 ('THE LIBRARIAN on CAM 3 at his place is not walked by a gate (THE SOIL's greenkeeper neither): a leg for both'). Walking it
  found the camera itself had moved: HOME BASE's ONE CAMERA (Paolo 11/28, ask row 788: 'one camera angle from that angle from now on')
  left his place on CAM 1 only and took the camera bar away. The next-three gate (BOSSES 11/10 and 11/18) still waited for that bar for
  every thing on a lot (CAM 2) and every person who moved in (CAM 3), and read 'his place did not open on its cameras': a stale check,
  red for THE BARBER to THE SMITH since 11/28 (measured 12/5 on THE SOIL's greenkeeper: she lives there, 4 of 5, his place opened on
  CAM 1, no bar). Back to the truth (rule 495(a)), in one place (495(b)): tools/bohemia_bosses_his_camera.js, both walks lifted out of
  the next-three gate and read the way HOME BASE's own gates read the one camera (window.__HOME_FEED_PEOPLE() for the people,
  BohemiaSettlement.where('h' + lot) and window.__HOME_DOORS for a lot's door). A road card over the town (the NEXT boss's sign turns up
  the moment he falls: THE ENVELOPE sat over THE SOIL's CAM 1) is answered first, the walk's own way. The next-three gate calls it, and
  the whole-ladder walk calls it under LADDER_CAM=1: THE SOIL's, THE SEED's and THE VAT's gates each have a K1 leg, THE GREENKEEPER,
  THE LIBRARIAN and THE TECH on his one camera by name (THE GREENKEEPER measured at 59, 464 on the glass, front row, 5 people drawn).

## THE LAIRS (tools/bohemia_bosses_lair_odds.js, five killers at level 14 in late kit, 40 fights a lair, seed 6600)
THE VAT first wrote with two gunners and a gladiator: won 8 in 100, 4 down, under the floor of 20. Tried: one gunner and an Indebted
(3), two Indebted (25), the boss's blood lower (25: his blood barely moves it, his conscripts do), one conscript (63), an officer for the
champion (58), three Indebted and no polearm (38). The whole table with the last two (THE PLATE to THE VAT, 480 fights each): with 38 the
ladder stops climbing (O2: the first three 41, the last three 29, under 15 apart); KEPT: two conscripts, a gunner, two Indebted, a polearm
conscript and an officer champion: twelve round him, won 25, 3.27 down, 0.68 dead a fight, rounds 33; the first three 41 against the last
three 24 (THE SOIL 20, THE SEED 28, THE VAT 25).

## THE GATES (rebased on main 8e505e719, BUILD 12/5l, then twice more to 65758ceb8, BUILD 12/5t, where THE VAT 18/0, DEMO BUILD 25/0 and THE WEIGHT 9/0 were run again; each walk ALONE: three walks side by side on this 4-core box made two false reds, below)
- THE VAT (new, gates/the_vat_gate.js, registered, about 8 min) 18/0: D1 his rows, THE VAT earned by CULTURE alone, his prize, his
  building's sound, his pictures; C1 CULTURE's price in its row alone; W1 played for real (the twenty-one before him found by their
  signs): found, fought to LEAVE, his map changed, '3 FEED TANKS ARE YOURS'; V1 the phone's band is CULTURE and a real tap took 3
  batteries and put 12 FOOD in the wagon; N1 a day on with the purse emptied CULTURE's button says NO POWER (the band itself showed FIX A
  TOOTH, a verb that works there, the way it always has) and lights again with the purse back; R1 a stop on his feed tank picked +3 FOOD;
  B1 the home engine opens THE VAT; H1 his own body on the walked board; K1 THE TECH on his one camera by name (7 people drawn). Planted
  fails for each.
- THE SEED 19/0 (K1 THE LIBRARIAN on the camera, new). THE SOIL 14/0 (K1 THE GREENKEEPER on the camera, new). THE LAIRS ARE WORTH IT
  10/0. NO BOSS A SURE WIN 6/0. THE HARD PLACES 8/0. EVERY BOSS HOLDS ITS FRAMES 13/0. HIS PLACE IS EARNED 26/0 (its pinned building
  count 14 to 15). HIS PLACE, EARNED, PRICED 7/0. HIS PLACE HEARD 16/0 (the vat's sound joins). BOSS LADDER 87/0. RULINGS 131/0. BUILD A
  LOT 62/0. THE BOSSES' MAP PIECES ARE FINISHED 8/0. THE SHEETS ARE PACKED 4/0 (one new pack). THE WEIGHT 7/0 (rule 512: the site 789 of
  its 870 MB line, the first download 9.0 of its 9.6 MB line; his sheet, 308 KB, is not in the first download). DEMO BUILD 25/0.
- THE PRIZES ARE WORTH THE BLOOD 6/1 (its pinned lair count 11 to 12): W4 is MAIN'S OWN RED, the same on a clean copy of main 8e505e719:
  THE BATTERY TABLE has 5 faults that are not this lane's (records/target/bb/training_hall.json's crowns and course prices with no place
  in the table; THE SETTLEMENT SCREEN's yard swap price copy gone). CULTURE's price is seeded in the table and its two sentences tied to
  it; the table says nothing about THE VAT.
- FALSE REDS, MEASURED AND NAMED (a gate that flakes is a finding): with THE VAT's, THE SEED's and THE SOIL's walks running beside THE
  LAIRS and THE HARD PLACES, THE VAT's V1 read SMELT on the band and THE SEED's read SOW (both 'at your place' verbs), and THE HARD
  PLACES read THE PLATE's fight as never stood; each was green run alone (THE VAT's walk alone stood at his door, 45,15, CULTURE on the
  band). The walk now records where the band was read (A.where: the company, his place, your place) so the next one is read, not guessed.
- NOT RE-RUN THIS ROUND: the next-three gate's runs (THE BARBER to THE SMITH CHANGES THE MAP, about 40 minutes each). Their H1 camera
  legs were stale red since 11/28 (the bar they tapped is gone); they now call the shared one-camera walk that THE SOIL's, THE SEED's and
  THE VAT's K1 legs passed with. The thing-on-a-lot half (seesThing) is walked by those runs only: the next round runs THE BARBER's.

[bb Battle Brothers' meat is the dearest thing on a town's stall and only where a pig farm or a hunting lodge is round the town; THE VAT
grows it on power at your own place, four food a battery, and his tanks are the town's farms you take]
[analog horror: before he falls the only light on his block is the culture behind the sight glasses, a dull flesh pink in steel; after,
the hall's door is the light, and the tins are plain, no label, nobody asks]
