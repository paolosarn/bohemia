# THE SLOP HUNT, TOWNS (12/15/26), the scorecard

Paolo 12/15 (ask row 1226): 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO CLEAN IT UP HOLY FUCK
THAT WOULD BE FUCKING NICE'. Four hunters, one per area: MAP, TOWNS (this record), FIGHT, SCREENS.
AREA: every settlement screen (the thirteen main towns, the smaller places, his place): the buildings and their signs, the people and
where they stand, props and stalls, the keepers and what they say, the hall, the barber, the clinic, the bar, the prizefighter, the
pit, scavenging's way in, the night camera on his place.
Gate: gates/slop_hunt_towns_gate.js (THE SLOP HUNT, TOWNS in the suite), one leg per class fixed, each with a planted red.
Pictures: records/slop_hunt_towns/.

## THE CHECKLIST, FROM HIS OWN WORDS

Read from every row of records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md where he called something slop, AI, dogshit, ugly, fake, ghost,
invisible, floating, cluttered, empty, confusing or not making sense (124 rows touch a town; the ones that set a kind are named), and
his standing screen laws (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md).

| Kind | His words that set it |
|---|---|
| K1 THINGS THAT CANNOT PHYSICALLY BE (a body in a pose no person stands in, a roof off its walls, a sign through a tent) | 1195 'not looking pysically possible'; 1210 'look at this fucking ai slop' (the stall on the freeway deck) |
| K2 DRAWN OVER OR UNDER THE WRONG THING | 1210 the stall drawn on top of the freeway; 414 a town cut by a straight line |
| K3 FLOATING OR INVISIBLE PEOPLE AND PROPS | 1179, 1193 'my people are invisible'; 1208 'pushed by nobody a ghost'; 721 'buildings float on top'; 1090, 1153 'floating garages' |
| K4 PLACEHOLDERS: a dark box with a word, a sign on a stick, a silhouette icon standing in for a thing | 1112 'a black sign with a black stick underneath... It can never happen like this ever again'; 634(a); screen law 13 |
| K5 TEXT THAT SAYS NOTHING, OR TOO MUCH | 1160 'so much description for nothing'; 1223 'way too much extra bullshit text'; 643, 661 |
| K6 MADE-UP NUMBERS, ROWS OF BARE NUMBERS | 1206 'thse pretend asss numbers'; 1178 'rows of bare numbers that say nothing' |
| K7 AN INTERNAL KEY ON THE GLASS | 1214, 1215 'church delivery to custom' |
| K8 A PICTURE THAT DOES NOT MATCH ITS NEIGHBOURS, AN OLD ASSET | 1173 'old ass 2d asset'; 634(d); screen law 15 |
| K9 EMPTY OR CRAMMED GLASS | 1220 'why is the left side of the screen so empty'; 789 'no one was walking around'; 772 'so freaking confusing' |
| K10 WORDS A SPEAKER WOULD NOT SAY | 1102 'asking people who they are'; 1214 'Hey! We're the Church delivery to Custom' |

## THE WALK

His late save (day 52, 44,000 batteries, ten killers; tools/bohemia_coordinator_late_save_eyes.js) on the demo, all thirteen main towns
opened one after another (Anarchists, Blues, Caravans, Cartel, Church, Colorful, Homeless, Mob, Network, Reds, Remnants, Trades,
Volunteers), on the phone upright (390 x 844), the phone on its side (844 x 390) and the laptop (1920 x 1080). Every picture was looked
at, then cut close where something read wrong.

## THE FINDS

| # | Kind | Where | What | Status |
|---|---|---|---|---|
| 1 | K1 | Caravans, upright (every town) | A townsman in the crowd by the bar stands with BOTH ARMS STRAIGHT OUT, a mannequin's T. The cause, measured: the stretch idle opens and closes on its stretch_h key, both arms level with the shoulders, held two keys (a third of a second) on all eight facings; on the sheets that key is 84 px wide where a standing man is 28 to 34. Picture 01. | FIXED, BUILD 12/15za: a town never deals the stretch (the look, roll, scratch, smoke, lean and strap stay; the breath between them stays), for the folk at the doors, the crowd, the post, his own man walking the town and his place's people. Gate T1/T2/T3, planted P1. |
| 1b | K1 | the stretch idle's own sheet (the camp, the fight board, anywhere else it is dealt) | The same arms-out key is drawn on every screen that deals the stretch with no filter (the camp's men: slices/bohemia_camp_look.js idles null). | FOR SMOOTH ONE / ANIMATION: the stretch's first and last key want an in-between that is not the bind pose (arms rising from the sides, elbows soft), or the key cut; the town no longer asks for it either way. |
| 2 | K1 | Church, every picture (wide, tall, both sides, day and night) | The bell tower's cap is drawn as a flat square wider than the tower, with a pale slab floating off its east side over the plaza: the roof is not on its walls. Baked in the town's render (church_small in tools/bohemia_cook_every_town_its_own_screen_10_25_26.py, the tcap ridge roof). Picture 02. | LOOKED AGAIN, NOT A FAULT: the 'slab' is a junk mattress lying on the plaza behind the tower (Blender's own answer: the objects whose picture box covers that spot are the nave's back roof, its gable and junk_mattress), with its shadow on the paving; the tower's cap is its 48-degree roof seen from above. Nothing changed. |
| 3 | K1 | Trades, every picture | The clinic tent: a hanging sign's pole drops from the gantry beam straight through the tent's roof, a pink board hung inside the canvas. Picture 03. | FIXED AT THE SOURCE, BUILD 12/15zs: it is the scrap yard's gantry crane, its engine block hung from 1.2 to 2.4 m and the clinic's 2.3 m tent stood under it. The crane holds it 3.6 m up now (gantry_crane, its 'crane'), and the pictures were re-rendered where they changed: the scene rebuilt exactly as shipped (the town tools pinned at a597c08a8), Cycles drawing only a border round each change, laid in with an 8 px feather after its edge band matched the shipped pixels (2 to 5 of 255, the webp's loss). Pictures 11, 12. |
| 4 | K4, K9 | Trades, Homeless (the kennel) | The kennel's runs stand empty and a black dog SILHOUETTE on a post stands in for the dogs. The kennel sells real dogs (its shelf is S.stock.kennel). Picture 04. | FIXED, BUILD 12/15zk: one of the dogs the keeper sells lies at the kennel (the camp's Shepherd at rest, slices/camp_dog/), in front of its runs at the spot the people in front hide least (two thirds in sight or no dog), only while one is for sale, never while loading. Seen upright, sideways and on the laptop (pictures 09, 10). Not in a run: the runs' front fence is painted into the picture, and a dog drawn inside would stand in front of the bars. The silhouette stays as the kennel's own sign, a kennel with its dog. Gate K1, K2, planted P4. |
| 5 | K4 | Colorful, Homeless, Trades (the camps) | Signs on sticks: the clinic's green cross on a black board on a black stick in front of its tent, the barber's scissors board on a stick behind his chair, the bar's cocktail glass on a post behind the live-drawn bar. Made by COOK EIGHT (12/4) before rule 634 (12/13) said never again. Picture 05. | FIXED AT THE SOURCE, BUILD 12/15zs (Trades upright first, every other town build by build): COOK EIGHT's dress() hangs no sign on a post for a tent, shed, shack or bare patch of ground; the clinic's tent gets the medic's crate (its green cross on the lid, lit at night, two oxygen bottles), the rest read by their own things. Post signs stood in 12 of 14 towns (Church and Reds have none). Gate B1, B2. |
| 6 | K2 | Anarchists, the laptop (and any town whose corner the freeway deck crosses) | The bar (the plank on two drums, its bottles, coolers and barman) is drawn ON the freeway deck at the top left. Picture 06. | FOR BOWL THREE (ask row 1210, the deck over the stall; running). |
| 7 | K9 | Anarchists, the laptop, the first town opened after boot | The town drew black for 9 s with only the phone and DESI's card. | NOT REPRODUCED: three more opens on the laptop drew the town by 5 s (two browsers were running on four cores the first time). |
| 8 | K10 | Blues' board, the Mob's board (any leader the web married off), every bar's gossip of a wedding | A leader said 'Colorful's daughter lives in my house now.' and the Mob's boss 'Network's daughter lives in my house now.': a gang given a daughter, the town's name where the father's goes; the gossip the same ('{a}'s daughter married into {b}'). Read off all 13 towns' sheets from his late save (every building opened, its words kept). | FIXED, BUILD 12/15zb: the bride's father is named ('Hoang Achebe's daughter lives in my house now.', seen on Blues' board), the gossip has the town marry a girl off, the betrayed line says 'The girl {other} gave me'. records/target/bb/leaders.json. Gate W1, planted P2. |
| 9 | K6, K10 | every hall and every shelf's head | The hall's keeper read the game's day counter aloud: 'These want work, more come looking on day 54.' A keeper counts days, he does not read a calendar. | FIXED, BUILD 12/15zb: 'more come looking in 2 days' (and 'tomorrow'), seen in Blues' hall upright. Gate W2, planted P3; gates/the_round_of_the_towns_gate.js reads the new words (8/0 green). |
| 10 | K7 (looked at, kept) | a leader's boss line ('We owe THE PLATE.', 'THE SEED sells us seed.') | A boss's name in capitals inside a sentence. KEPT: it is the game's one way of marking a boss (his card, the map's plate, every boss quest line in records/target/bb/boss_act_one.json); changing the keepers' lines alone would have the same boss read two ways. Tried and reverted in this lane, so it is written here, not done twice. | NOT CHANGED |
| 11 | K5 | every board (a job row and the relations line), the hall's retinue rows | 'WHAT THEY THINK OF YOU: NEUTRAL 50'; 'THEY WOULD TRAVEL WITH YOU 0 OF 4 PLACES THE NEXT AT 3350 FOLLOWERS'; a retinue row 'NOT YET 290' under '0 OF 12 HIRED'. Bare numbers and run-on lines on a sheet. | FOR SAY LESS TWO (rule 661(c), every card and menu; running). |
| 12 | K5 | every stall | Two rows for duct tape ('A stack of tape, 20 rolls' and 'A roll of tape'); the field kit's row 'SCROUNGED: KNIFE, STONE, BAGS, GLOVES, TWINE / NONE IN THIS DELIVERY / NONE'. | FOR STORE FOUR (rule 659, ask 1213; running). |
| 13 | (the bench, not his game) | every town, walked with the map's fog OFF | With the fog off the map rolls no town's shops: every shop the picture draws stands open and the kennels sell nothing (the late-save walker runs fog off). His game runs fog on. Every check from here is walked with fog on (o: FOG.on = true before the town opens). | NOTED |
