# LEDGER ONE: NOTHING IS LOST (12/13/26)

Ask row 1136. Paolo 12/13: 'And I feel like if there was feedback I gave you a week ago, but you didn't implement it, then it's gone.'
The coordinator turns the LOST and PARTLY lists below into lanes. Rows 1000 and up are PATROL ONE's (records/BOHEMIA_PATROL_ONE_THE_SCORECARD_12_13_26.md); this page is rows 1 to 999.

## IN PLAIN WORDS

I went through every row of the ask list from row 1 to row 999: 1008 rows (nine row numbers are used twice).
23 were already marked DONE and I left them. The other 985 I checked one by one against the game's code, its data,
the rules (newest wins) and the newest pictures of the live game.

| what I found | rows |
|---|---|
| DONE: it is in the game now (the proof is on the row) | 787 |
| SUPERSEDED: a later rule replaced it | 78 (18 of these he simply said again later; that later row decides, list below) |
| PARTLY: half of it is in the game | 78 (40 in his own words) |
| LOST: asked, never built, still wanted | 42 (5 in his own words; 37 are problems a lane found, mostly checkers left red) |

So most of what he said made it in. What fell through the cracks is small in number but real. The loudest ones he would hit:

1. Row 990, LOST: 'I feel like this price is too low. For a base upgrade??? 6 batteries?' Missing: a base upgrade from the road still costs 6 batteries
2. Row 997, LOST: 'This is ass, a whole life for 6 batteries lmao' Missing: the road's money is still not scaled: a whole life for 6 batteries
3. Row 117, PARTLY: "The map's buildings taller, taller, taller; the party walks behind buildings, trees and the freeway (his legs hidden behind a house), at... Missing: only house lots near the camera are modelled: shops, works, towers, trees and the freeway stay painted and hide nobody, and far zooms do not hide his legs
4. Row 146, PARTLY: "Icons, not numbers, everywhere: every screen pictures first, green up / red down arrows, the only number by how much" Missing: EYES 11/20 still saw the shop's facts as words and numbers, and the crew screen's weight line in words; no later fix found
5. Row 161, PARTLY: All buttons on the phone; tiny is fine; the phone NEVER gets longer; buttons read by icon, not colour; I can see where my jobs are Missing: event and quest cards (road events, Desi's LOOK FOR GROUND/LATER, Wendell's card) still put fat buttons off the phone; handed to UI SEVENTEEN / HOME BASE THIRTEEN
6. Row 201, PARTLY: (said again) The camp button on the phone; no possible jobs on the phone; all buttons on the phone Missing: road event / Desi's place card / Wendell's quest card still put buttons off the phone (UI SEVENTEEN, HOME BASE THIRTEEN)
7. Row 344, PARTLY: ASSETS: every weapon its own 3D model in the hand (the pool pole and whips first), on the shelf, its icon Missing: the other ~107 weapons still drawn as their family's model in the hand, not their own
8. Row 345, PARTLY: ASSETS: every armour its own model on the body; the three bosses (POT, TAP, FILTER) rebuilt as real assets, their weapons in their hands Missing: the remaining armour classes (masks, hoods, hats, bandana, car door, riot armour) still placeholder shapes, not their own models

One I fixed myself (no lane owns the file and it was one line): row 672, the crew screen told YOU "RAISE THEM puts them on him" after your own level-up picks. It now says "on you", and a hire by his own name. Gate THE LEVEL-UP SPEAKS TO YOU (5/0; main's file 0/5).

## HOW I CHECKED (so nobody has to trust me)

- Every row not marked DONE: its status notes are claims, not proof. For each I looked for a later rule (VAMILY.md, newest date wins) or a later ask row that replaced it, then found the thing in slices/, engine/ or records/target/ and cited the file and line.
- Ten checkers read the code and data in parallel, one slice of rows each; I spot-checked their DONE and SUPERSEDED calls against the code and corrected one kind of mistake: a row he simply SAID AGAIN later is not "replaced", so those are listed apart with the later row's verdict.
- The screen: this box cannot open the live site. The freshest pictures of the live build at phone size are PATROL ONE's from this round (records/target/patrol_one/, the exact commit the site serves); I looked at the shop, the crew screen and a road event there. Where a row is a thing on screen, its proof is a code line that draws it plus, where one exists, a tester's picture of it live.
- A row is LOST only when the search shows it is not in the code. "Could not reach it" never counts as missing. Rows marked (unproven) below are problems a lane found where no fix is on record but nobody has replayed them since: one replay settles each.
- Not counted: a raw {company_men} word on PATROL ONE's road event picture (up_E_card.jpg). The event was fired by hand in the test; in real play that event only fires after the game fills the word (slices/bohemia_road_more.js:115). Not a bug he can hit.

## WHAT IS LOST OR HALF DONE, BY PART OF THE GAME

His own words first, loudest first (3 = he swore, repeated it or sent a screenshot; 0 = a lane found it). Each row's full proof is on its status in the ask list (LEDGER ONE 12/13).

### FIGHTS (25)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 480 | 3 | The transition from the map into the fight is still bad: more love now | 420 | PARTLY | he called the way in bad again on 11/26 (rule 484(b), ask row 748: 'the combat transition still sucks'); it still holds a frozen map picture for seconds while the fight builds |
| 823 | 3 | no scaling: a crew of killers still faces one or two enemies every fight; you don't care about my company's power level | 502(a)(b)(c): every way into a fight... | PARTLY | the wild's beasts still come as one or two against a strong company: his row 1124 / rule 637(c) (WILD ONE, open) |
| 5 | 2 | Ghosts: slight purple aura, from the Amalgamation, side content, no possession | 136 | PARTLY | a ghost has never been met in play: EYES 11/3 saw travel refuse the cemetery block and no fix is found |
| 430 | 2 | He likes the burned parts of town: make them smaller (a street or two), and a fight there is black and burnt down | 393 (amended) | PARTLY | a fight on a burned block is not black and burnt (no char ground, soot walls, ash, smoking beam): rule 393(e)'s burned board was never made |
| 450 | 2 | No loading screen into a fight: zoom straight into the street, the board is the city at that spot at the same layout and size | 407 (replaces 401(a)'s cloud dive) | PARTLY | the way in still holds the map's last picture frozen for seconds while the fight builds (the fight is his about 13 s after ENGAGE on a slowed phone, COMBAT SIX 11/28): a loading wait in all but name |
| 758 | 2 | The guns are too simple: automatic guns, more intense guns, maybe a rocket launcher, 2060 kind of stuff, and drones (none in the game) | 489(b) | PARTLY | the Kalash, belt-fed, tan AR, box SMG and rocket tube are not drawn as their own guns in his men's hands in the fight |
| 932 | 2 | Since a new game, the number of enemies I fight seems to make it crash; crash less; FPS always 60, or 30, never choppy | 529(a) | PARTLY | big fights still draw a few frames a second on a slow device (never 30 or 60) |
| 582 | 0 | FOUND BY PLUMBER 8 11/10 (the red debt: gate AUTO NEVER LEAVES A MAN, red on main, SMALL): ON AUTO HIS MAUL MAN CLIMBS A ROOF instead of reaching the runner beating his friend (N1, 5 of 25); if the new street boards put... | 441 | LOST | on AUTO his maul man still ends his walk to the runner on a roof (seeds 2 and 5); handed to COMBAT THREE 11/17 and never fixed |
| 689 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | LOST | THE FIGHT AS CLOSE AS IT CAN BE (12 legs) and THE STREETS JOIN (1 leg) still red, COMBAT TWO never fixed them |
| 800 | 0 | FOUND BY PLUMBER 10 11/28 (rule 484(b), rules 407, 420): THE WAY HOME KEEPS NO PICTURES ON THE MAP'S ROAD FIGHT: the dive's pictures kept for the way back up (DIVE.keptPics, slices/bohemia_motion.js finishCome's gone)... | 484(b), 407, 420 | LOST | the way home from a map road fight still keeps no pictures to rewind (the timer race is unfixed) |
| 885 | 0 | FOUND BY FIXES 9 12/5 (rules 495(a), 480(b); records/BOHEMIA_FIXES_NINE_THE_REDS_AT_THE_ROOT_12_5_26.md s3; red ALONE on main 6c83cf271, the game's own behaviour, not the checker): THE FIGHT'S AUTO MOVES: (a) THE... | 495(a), 480(b) | LOST (unproven) | AUTO's first move still breaks the line, the house-cover check and the kept-way watch were never reported fixed |
| 904 | 0 | FOUND BY FIXES 9 12/5 (rules 176(b), 332, 187(d); record s5; red ALONE on main 411ea6eff): AUTO'S BRAIN: (a) AUTO NEVER WASTES A TURN G2: four dances by AUTO in 100 fights (off one round and back the next, no swing:... | 176(b), 332, 187(d) | LOST (unproven) | AUTO's wasted turns, its range-band reads and the big fight's endless AUTO were never reported fixed |
| 907 | 0 | FOUND BY FIXES 9 12/5 (rule 493; record s5; red ALONE on main 411ea6eff): THE LAIRS ARE WORTH IT O2: the ladder climbs 11, not 15: the first three lairs won 41 in 100, the last three 30 | 493, 500 | LOST (unproven) | the lairs' reward ladder still does not climb as rule 493 says |
| 930 | 0 | FOUND BY AMMO ONE 12/6 (rule 521; records/BOHEMIA_AMMO_ONE_ONE_AMMO_POOL_12_6_26.md s5), two small things outside the ammo block, in the fight's own code: (a) THE ODDS WORKER DOES NOT SEE THE POOL: the worker has no... | 521(b)(c), 495 | LOST | the odds worker still ignores the ammo pool, and a burst cut short by the last rounds says nothing |
| 947 | 0 | FOUND BY PERKS SIX 12/6 (rule 524(g), small, an old gap): THE FIGHT NEVER READS hitpoints_pct: Infected Wound's -25% hitpoints (the clinic's bad fitting for an ear, an eye or a pacemaker) never bites, only its -25% max... | 524(g), 234 | LOST | Infected Wound's -25% hitpoints never bites in the fight |
| 993 | 0 | FOUND BY PLUMBER 18 12/6 (rule 529(a), measured: the fight on THE CHEAP LAPTOP, 1366 x 768, the CPU slowed 4x, the canvas on a GPU process, tools/bohemia_the_frame_floor.js): THE BIG FIGHT IS CHOPPY BY ITS OWN WORK. The... | 529(a), 480(c), 495(a) | LOST | every man is still drawn in full every frame to be recorded; the big fight stays choppy |
| 994 | 0 | FOUND BY PLUMBER 18 12/6 (rule 529(a), 480(c); a trace of the stall itself, the cheap laptop, the valley K7QM9X, 20 of theirs): THE WAY INTO A FIGHT WAITS FOR THE GPU. One task of 20,782 ms on the page's thread, all of... | 529(a), 480(c) | LOST | the way into a fight still waits on a GPU read-back (up to 20 s on a weak GPU) |
| 529 | 0 | FOUND BY EYES 11/8: THE PISTOL'S CARD SAYS 'THROW JAVELIN' (the javelin row it rides leaks its Battle Brothers skill name) and reads 'dmg 15-35' on the slot line and 'DAMAGE 30-45' on the card... | 437(c), 397 | PARTLY | in a fight the phone's main attack well still says STRIKE for a pistol, not SHOOT |
| 578 | 0 | FOUND BY PLUMBER 8 11/10 (the red debt: gate THE AFTERMATH, red on main, MEDIUM): ON A COMPUTER THE WINDOW OVER THE CREW AFTER A FIGHT IS NEAR BLACK: mean luminance 0.008 (the phone 0.14 to 0.16); the failing line: D2... | 441 | PARTLY | on a computer the end screen over a dark board (THE UNDERPASS) still reads near black (0.005 against a 0.012 floor); the lift or the underpass's own light was never built |
| 620 | 0 | FOUND BY EYES 11/14: FREEZES OVER 1 S IN A BOSS FIGHT (a second browser running): 1.52 s and 1.27 s during THE POT (records/BOHEMIA_EYES_WALK_THE_11_11_SHIPS_11_14_26.md) | 441(c), 447 | PARTLY | the boss-fight freezes were never measured on a real phone or a GPU box; nothing was fixed or ruled out |
| 679 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | SEE EVERY HIT still red (S1/S4), THE BIG INSIDES cannot answer in a 10-minute step again; FORMATION IS KEPT red again (now row 885) |
| 684 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | EVERY MAN HAS A JOB EACH TURN (J3, AUTO idles a man about 1 turn in 100) still red |
| 725 | 0 | FOUND BY EYES 11/26 (rule 480, the alpha on a phone slowed 4x): LEAVE FROM A FIGHT FREEZES ABOUT A SECOND: the end screen's LEAVE back to the map, frames of 1,050 ms upright and 1,367 ms sideways (tasks 599 and 972 ms),... | 480(c)(d), 441 | PARTLY | LEAVE from a fight back to the map still freezes about a second on a slowed phone |
| 747 | 0 | FOUND BY EYES 11/26 (the alpha on a phone slowed 4x): ON AUTO, ON THEIR TURN, THE PHONE STILL HOLDS HIS MAN'S BUTTONS, AND ONE OF THEIR FACES WAS EMPTY: with AUTO on and 'Their move.' on the board (the fight's current... | 482, 441; blank faces are the defect... | PARTLY | the empty portrait box on their THUG's card has no fix found |
| 942 | 0 | FOUND BY EYES 7 12/6 (rule 516(b), in his fights): AUTO kills the band's own leader late: 18 AUTO fights after BUILD 12/6e brought no champion or boss (none can roll before the late phase except on a three-skull job),... | 516(b) | PARTLY | the band's strongest hitter with no leader row is still not killed first on AUTO |

### THE MAP (9)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 117 | 3 | The map's buildings taller, taller, taller; the party walks behind buildings, trees and the freeway (his legs hidden behind a house), at every zoom | 196 | PARTLY | only house lots near the camera are modelled: shops, works, towers, trees and the freeway stay painted and hide nobody, and far zooms do not hide his legs |
| 353 | 2 | The map can turn 90 degrees per game while the places move | 344 | PARTLY | a true 90 degree turn of the valley per game is not built (only mirrors and the half turn) |
| 752 | 2 | Cyberpunk's vibes, and its world having a running economy | 485 | PARTLY | rule 485(c)'s cited research on how Night City's districts and economy feel alive was never written (no record names Night City); the 'vibe' half not shown |
| 736 | 0 | FOUND BY FIXES 3 11/26 (THE FOURTEEN EYES FOUND F531, every district of the valley dealt by the fight's own page against the card's reader): THE MEET CARD NAMES THE WRONG GROUND IN 32 OF 85 DISTRICTS. Since COMBAT... | 59, 151(e), 441, 480 | LOST | the meet card still names the outside board where the fight deals an inside, the garage or the tunnels (32 of 85 districts); the fight never exposes what it deals at a spot |
| 801 | 0 | FOUND BY PLUMBER 10 11/28 (rule 480(c), 'no hitch'; rule 32a, nothing pops): THE MAP JUMPS 25 PX THE MOMENT HE BEGINS: the map's glass is laid at the full 830 px before BEGIN and re-laid at BEGIN when a 49 px bar comes... | 480(c), 32a | LOST (unproven) | the map's glass is still laid at full height before BEGIN and re-laid when the top bar comes in, so the land jumps 25 px when he begins |
| 953 | 0 | FOUND BY FIXES TEN 12/6 (rules 533(a), 534(a); THE STRAT LOOKOUT T10 red on main before BUILD 12/6zt and after it): the tower's needle is not a mark in the map's finger (slices/bohemia_map_finger.js):... | 533, 534, 482(c) | LOST (unproven) | the Strat's needle is still not a mark of its own under his finger |
| 731 | 0 | FOUND BY EYES 11/26 (rule 480, the alpha on a phone slowed 4x): THE MAP AND THE TOWN NEVER SIT STILL ON A SLOW PHONE: standing still at 4x the town runs a task of about 300 to 520 ms every second and the map one of... | 480(c)(d), 441 | PARTLY | travelling on the map is still choppy (about 8 fps on a slowed phone) |
| 870 | 0 | FOUND BY EYES 5 12/4 (rules 480(c), 512(c); records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_LAPTOP_12_04_26.md s1c): ON A CHEAP LAPTOP CROSSING THE MAP IS A SLIDESHOW: travel 4.6 fps, back on the map after a... | 480(c), 512(c) | PARTLY | crossing the map on a cheap laptop is still a slideshow (6.7 fps travel, 4.6 back on the map, town 23, the drag) |
| 955 | 0 | FOUND BY PLUMBER 17 12/6 (rules 480(c), 512(c), ask row 870: the map's frames on a cheap laptop): THE MAP'S NEW MEN COST THE WALK ITS FRAMES. Since BUILD 12/6i EVERY GANG AT ITS POSTS and 12/6s THE LEADERS' PEOPLE ON... | 480(c), 512(c), 520(b), 527(a) | PARTLY | the posts he can see still go through the per-pixel depth test; the map's walk frames not re-measured |

### TOWNS (7)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 174 | 2 | One tap on a piece highlights it (an outline) and shows its facts in place; in the shop no second menu and no keeper asking; a double tap buys/sells/equips at once | 249 | PARTLY | the double tap that buys/sells/equips at once does not buy in a shop (confirmed broken on main 12/13, STORE THREE) |
| 296 | 2 | A delivery service: order any item for batteries, it arrives at a town in days (his "mini Amazon"); designed first | 303 | PARTLY | the build: no way to order an item for batteries and have it arrive at a town; the design's three forks never answered or defaulted |
| 948 | 1 | I saw someone vacuum seal meat in a Ziploc with a straw; cool; maybe it means something to us, maybe fun, maybe dialogue once | 535 | PARTLY | the SEAL IT tool (zip bags, sealed meat keeps about twice as long) is not built |
| 795 | 0 | FOUND BY EYES 2 11/28 (rule 494(a)(b)(d); still b01): WHY HE NEVER SAW A CARAVAN: on a town's board a caravan's row reads like every job (a face, 'Bring the seed sacks up from the river', PAID THERE, the pay, the... | 494(a)(d) | LOST | a caravan job on a town's board reads like every job: no caravan or escort word, no truck, no town it goes to |
| 893 | 0 | FOUND BY EYES 6 12/5 (records/BOHEMIA_EYES_SIX_THE_FULL_SWEEP_AND_THE_FIGHT_NOTES_12_05_26.md s5, s7 the dog bought): A SLOW SECOND TAP ON BUY SAYS NOTHING: the kennel's and the stall's buy wants two taps inside 450 ms... | 249, 150 | LOST (unproven) | a slow second tap on BUY still only repeats 'Tap it twice' with no reason given |
| 949 | 0 | FROM CAMP SEVEN 12/6 (rule 522(e), where the camp's cook meets WORLD 27's butcher; built against main, BUILD 12/6y): slices/bohemia_carcass.js take(id, o) now asks butcherMins() (the data's hour times... | 522(e), 535 | LOST | the butcher's line still starts a sentence lowercase, and SEAL IT is not in take() |
| 566 | 0 | FOUND BY PLUMBER 8 11/10 (a CPU profile of the town at rest on the demo, phone upright, CPU 4x slower, 9.5 s sampled, BUILD 11/10m): THE TOWN AT REST, WHAT COSTS ITS FRAMES: (1) the people's shadows, one anti-aliased... | 441, 400 | PARTLY | the town at rest still redraws the whole town picture every frame (no still layer under the people); PLUMBER parked it until EYES reads the frames on a real phone, never done |

### HIS PLACE (his own settlement and camp) (6)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 990 | 3 | 'I feel like this price is too low. For a base upgrade??? 6 batteries?' (his screenshot, A WATER HAULER) | 566 | LOST | a base upgrade from the road still costs 6 batteries |
| 356 | 3 | The custom settlement is really important: plant your own zone where you want (a smart system), everything in it customizable and easy, the mayor's feel, you pay its daily batteries, bosses' prizes build it, some bosses... | 347 | PARTLY | a spared boss moving in is not built; the fun of building it was re-asked 12/12 and is still in flight |
| 906 | 0 | FOUND BY FIXES 9 12/5 (rule 480(c); record s5; red ALONE on main 411ea6eff): THE CAMP COMES ALIVE C4 upright, HEAL IS WARM: the camp's page is not read on the quiet map (made at LEAVE 0, made on the map 0, HEAL took no... | 480(c), 472 | LOST (unproven) | the camp's first draw still waits about 2 s on a slowed phone (not re-measured) |
| 991 | 0 | FOUND BY FIXES ELEVEN 12/6 (the alpha upright, gates/one_dog_is_one_item_gate.js C3, 4 runs of 4): THE CAMP'S PITCH WAITS FOREVER: a fresh company, the kennel's dog bought, the crew screen the buy opens closed with... | board); the camp's own tap skips it,... | LOST (unproven) | after the kennel buy and the crew screen, MAKE CAMP's walk-in may still never start |
| 729 | 0 | FOUND BY EYES 11/26 (rule 480, the alpha on a phone slowed 4x): HIS PLACE: THE DOOR IN AND A CAMERA SWITCH FREEZE: at 4x walking into his place froze frames of 1,317 and 1,100 ms (a task 783 ms), and CAM 2 one frame of... | 480(c)(d), 441 | PARTLY | walking into his place still freezes over a second on a slowed phone |
| 873 | 0 | FOUND BY EYES 5 12/4 (records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_LAPTOP_12_04_26.md s3(d)): THE SICK TOWN SAYS ITS CLINIC IS BOARDED WHERE IT IS OPEN: the SICKNESS trait's stall line 'Half the block is... | 150 (the words match the thing) | PARTLY | his place's water tank still says '+1 FOOD /DAY' |

### THE CREW (men, gear, perks, hiring) (8)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 344 | 3 | ASSETS: every weapon its own 3D model in the hand (the pool pole and whips first: today drawn as the rebar spear and a chain), on the shelf, its icon | 337 | PARTLY | the other ~107 weapons still drawn as their family's model in the hand, not their own |
| 345 | 3 | ASSETS: every armour its own model on the body; the three bosses (POT, TAP, FILTER) rebuilt as real assets, their weapons in their hands | 337 | PARTLY | the remaining armour classes (masks, hoods, hats, bandana, car door, riot armour) still placeholder shapes, not their own models |
| 911 | 3 | The character customization is bullshit and dog shit, it's terrible | 518 | PARTLY | face shapes and body builds not built; nobody has played the new maker as a stranger |
| 938 | 3 | I accidentally picked a perk I didn't want (again); it's iron man; let someone in town reset perks by punching you, the price by how long you had it, a one-day debuff, introduced by a quest line; the stars stay | 531 | PARTLY | the quest line that introduces the punch man (531(f)) is not built |
| 206 | 2 | Research all of Battle Brothers' camp followers (the retinue) and bring them in: what each does to help | 270, 425(c) | PARTLY | 3 of the 18 followers still cannot be hired (the agent, the alchemist, the quartermaster): their systems were never built |
| 633 | 0 | FOUND BY EYES 11/17: DESI IS STILL UNMARKED: 619 holds ('CHOOSE A LEVEL-UP' under her, never HIS), but no screen can say HER: her row carries no she, and the canon says Desi is a woman... | 441 | LOST | DESI was ruled a woman 11/27 but no woman's body was made for her and her row was never marked 'she', so no screen can say HER |
| 946 | 0 | FOUND BY PERKS SIX 12/6 (rule 524(d)(e), 509(e)): THE PART SHOWS ON THE PERSON: a part a town's doctor fits (the knee, the arm, the ear, the eye, the pacemaker) changes nothing on the person's town sprite, crew card... | 524(e), 509(e) | LOST | a part the doctor fits never shows on the man (sprite, card or fight) |
| 532 | 0 | FOUND BY EYES 11/8: THE HALL: a MELEE man is hired 'with the pistol in his hands' and drawn with a pistol; BARGAIN pushes the trait word under the icon; Tasha is a 'he'; two Travis and two Ocampo in eight... | 437(c) | PARTLY | the hall can still deal two hires of one surname (two Ocampo seen again 11/20); the melee arm never confirmed by eye |

### THE PHONE (buttons, top bar, feed) (5)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 161 | 3 | All buttons on the phone; tiny is fine; the phone NEVER gets longer; buttons read by icon, not colour; I can see where my jobs are, not the good ones nearby | 238 | PARTLY | event and quest cards (road events, Desi's LOOK FOR GROUND/LATER, Wendell's card) still put fat buttons off the phone; handed to UI SEVENTEEN / HOME BASE THIRTEEN |
| 201 | 3 | (said again) The camp button on the phone; no possible jobs on the phone; all buttons on the phone | 268(b) | PARTLY | road event / Desi's place card / Wendell's quest card still put buttons off the phone (UI SEVENTEEN, HOME BASE THIRTEEN) |
| 275 | 2 | Every clickable lives on the phone where it can | 297 | PARTLY | road event, Desi's place card and Wendell's quest card buttons are still off the phone (UI SEVENTEEN, HOME BASE THIRTEEN) |
| 281 | 2 | Every interact button from combat to the city lives on the phone | 297 | PARTLY | road event, Desi's place card and Wendell's quest card buttons are still off the phone |
| 886 | 0 | FOUND BY FIXES 9 12/5 (rules 612, 480(c), 495(a); record s3; red ALONE on main 6c83cf271): THE PHONE AND THE CREW SCREEN: (a) EYES (the player's screen): the phone's job board cuts its words on the demo (the held card's... | 612, 480(c), 508 | LOST (unproven) | the job board's held card still cuts place and job words on the phone; the pick's timing never measured |

### STORY, QUESTS AND WORDS (8)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 997 | 3 | 'This is ass, a whole life for 6 batteries lmao' (his screenshot, THE BROTHER OF THE POT) | 571 | LOST | the road's money is still not scaled: a whole life for 6 batteries |
| 974 | 3 | 'All the broken English in this game needs to be fixed, bro. All of it.' | 552 | PARTLY | broken English still found in live lines (PATROL ONE N11, N12) |
| 707 | 2 | (vote 11/22) The voice never says 'it pays'; more cursing; his lines kept | 470(g) | PARTLY | three job board client lines still say 'it pays {pay} batteries' |
| 776 | 2 | we're not doing enough in a lot of that universe (Battle Brothers' contract kinds) | 494(c)(e) | PARTLY | two of the six written Bohemia versions (draw him out, the dirty work for a faction) never built; the war contracts still wait on a reason |
| 960 | 2 | 'we have a bunch of texts from before I gave you direction on how to speak moving forward that need to get fixed up too' | 539 | PARTLY | the old texts are not all fixed (e.g. 'Anarchists pays us to stay away') |
| 905 | 0 | FOUND BY FIXES 9 12/5 (rules 482, 494; record s5; red ALONE on main 411ea6eff, after JOBS 6's one deal, townJobsPick and townJobsCount through the board's jobsAt): (a) THE CARD READS CLEAN: 'the board did not open' on... | 482, 494 | LOST (unproven) | the board-card check and the real-place job on day 1 never reported fixed |
| 990 | 0 | FOUND BY FIXES ELEVEN 12/6 (main 63890b676 and after; records/BOHEMIA_FIXES_ELEVEN_ONE_DOG_IS_ONE_ITEM_12_6_26.md s6): A JOB HE TAKES THAT ENDS IN NOTHING: THE BAG IN HIS GAME F1/L1 went red with the board's roll (green... | 499(h), 495, 504 | LOST (unproven) | a collect job (Don Beto) walks him there and then nothing happens |
| 688 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | THE FEED'S WORDS W7: the night feed line still names no person |

### SOUND (3)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 160 | 1 | (the journal) Remake the faction songs later like the thirteen, keeping their intensities | 237(e) | LOST | the faction songs were never remade like the thirteen (three intensities); four factions now have no song at all after rule 576 pulled the bright ones |
| 888 | 0 | FOUND BY FIXES 9 12/5 (rule 207; record s3; red ALONE on main 6c83cf271): ONE SONG ONLY O8: on the demo REPO MAN never plays as the machine party in four seconds (its book: song null, playing false, 6 decoded, 0 hits,... | 207, 512(c) | LOST (unproven) | REPO MAN's machine party never plays on the demo; DEAD MANS SLIDE's machine stays on |
| 956 | 0 | FOUND BY PLUMBER 17 12/6 (rule 512(c), row 869's sounds): engine/bohemia_decode.js lets a fight-only sound go only on the EIGHTH second after a fight (D.away === D.AWAY_S): a fight-only sheet decoded after that second... | 512(c) | LOST | a fight sound decoded late is never let go, and the 12 MB punch sheet stays decoded all session |

### THE LOOK (art, clothes, models) (8)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 146 | 3 | Icons, not numbers, everywhere: every screen pictures first, green up / red down arrows, the only number by how much; the numeral count goes down | 224 | PARTLY | EYES 11/20 still saw the shop's facts as words and numbers, and the crew screen's weight line in words; no later fix found |
| 423 | 3 | The crawl: a scary, sad, dying crawl on the floor, with many uses | 390 | PARTLY | the crawl exists for the bare-armed crewman only; every other body/look and the other uses (crawling a tile, a job or quest built on it) were never made |
| 238 | 2 | The clothes look good: leather and layering, quality before count | 129 | PARTLY | the thirteen 'faction_*' one-piece looks, nine hall men still at three layers, homeless_1 and mob_2 (blue pieces) were never redressed |
| 298 | 2 | The wrongness: creepy, never gory; the machine-made uncanny as the act-one ghost, in the Crashbox HBO look; real art elements and a direction for them | 306 | PARTLY | the machine-made uncanny art elements: the redo on a new approach after his NO was never made |
| 384 | 2 | Not enough corpses in the world and on the fight maps; billions have died; as realistic as possible | 360 | PARTLY | the dead on the other twelve fight boards; the map's dead removed by his vote and not redone |
| 394 | 2 | The bodies lore-friendly: none in a busy civilized settlement; the gameplay of them simple | 360 (amended) | PARTLY | the dead pieces are made but never placed on any fight board or the map (COMBAT MAPS 3 / WORLD placing never done) |
| 746 | 0 | FOUND BY BESTIARY 2 11/26 (rule 480(b), its look reads): five enemy types still wear borrowed clothes (the flock's preacher faction_church and penitent faction_homeless, the hired guns' grenadier person_caravans_2, the... | 480(b) | LOST | five enemy types still wear borrowed clothes and the heavies' young still wear the road crew raiders' sheets (own looks never made) |
| 950 | 0 | FOUND BY CAMP SEVEN 12/6 (CAMP SIX's NEXT (4), measured): on a suburb board after a won fight the camp's tents, carts and fire read as standing on houses; measured in 8 camps, no piece's foot is on a house tile and none... | 515(b), 406(f) | LOST (unproven) | the camp's tents and carts still look like they stand on houses in a fight at camp |

### SPEED, FREEZES AND MEMORY (18)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 440 | 3 | The whole game feels like a slideshow; 60 frames a second always: a frame budget kept from now, more poses a second, glides not steps | 400 | PARTLY | 60 frames a second is not reached: crossing the map ran 4 to 5 fps on a cheap laptop, a town sheet opening 14 to 26 fps (EYES FIVE 12/4); the more-poses and glides pass never ran as its own job (carried on by rules 480, 529, 622) |
| 475 | 3 | Light as a Flash game: never taxing, any kid on a little laptop anywhere; the publish must never break his flow | 418 | PARTLY | on a cheap laptop the game is still taxing: crossing the map runs 4 to 5 frames a second (EYES FIVE 12/4); carried on by rules 512 and 622 |
| 441 | 2 | Every UI transition at 60 frames a second, never a slideshow | 400 (amended) | PARTLY | UI changes still well under 60 fps: a finger on the hall 22 fps (917 ms worst frame), LEAVE a town 5 to 20 fps (EYES FIVE 12/4); the town's grow and the phone's tick causes were routed, not fixed |
| 478 | 2 | The zoom down into the fight and the map itself are slow on a phone (MOTION measured about 5 frames a second, the map's own draw 199 ms a frame on a phone-shaped CPU); the first download 15.3 MB against the 10 MB ceiling | 418(a)(c), 400, 407 | PARTLY | the map and the zoom into a fight are still slow on a cheap device: crossing the map 4 to 5 fps on the cheap laptop (EYES FIVE 12/4), the way in about 13 s on a slowed phone (COMBAT SIX 11/28) |
| 723 | 2 | Turn up a full sweep, but improve on what we already have, and make sure the frames are never choppy for nothing | 480 | PARTLY | frames are still choppy on travel, camp and some openings on a slowed phone / cheap laptop |
| 860 | 2 | do you think we can do the successfully again like I still don't want the game to keep crashing... hosted the same flash games... I love that like the lower quality like the more accessible... doesn't need to be... | 512: a link that plays on a cheap... | PARTLY | the game still needs about 1.5 to 2 GB and crosses the map at a few frames a second on a cheap laptop |
| 724 | 0 | FOUND BY EYES 11/26 (rule 480, the alpha on a phone slowed 4x): THE DOOR INTO THE GAME FREEZES ON A SLOWED PHONE: the alpha at 4x, BEGIN to the barber took 36 s upright with frames frozen 5.1 s, 3.2 s and 2.3 s;... | 480(c)(d), 441 | LOST | the freeze from BEGIN into the game on a slowed phone; the block-at-a-time wake was never put back |
| 952 | 0 | FOUND BY FIXES TEN 12/6 (rule 512(c), 495(a)): every fight's load asks for four inside boards' art files that do not exist (HTTP 404: slices/fight_ground/justice/justice_art.json, natmuseum/natmuseum_art.json,... | 512(c), 495(a) | LOST | the fight still asks for art files that do not exist (now 10 wasted requests) |
| 561 | 0 | FOUND BY PLUMBER 8 11/10: THE BOOT AND THE RELOAD FREEZE: 20 to 26 s frozen in all while the game opens on his phone with the CPU slowed 4x, single stalls of 3 to 7 s in BOHEMIA_CITY_WORLD.html (a 6.5 MB page: its parse... | 441, 400 | PARTLY | the map page's one big start script (2.6 to 6.4 s frozen task at boot) was never split; the boot still freezes seconds behind the loading picture |
| 596 | 0 | FOUND BY PLUMBER 8 11/10 (the red debt: gate NOTHING COMES TWICE, red on main, SMALL): THE SAME DATA FILES ARE FETCHED AGAIN AND AGAIN: ours.json 8 times a session, armour_names, arena, condition, perk_translation,... | 441 | PARTLY | the network half is fine (the browser cache serves repeats), but ours.json is still read and parsed 8 times a session and five other files twice; never folded into one read |
| 613 | 0 | FOUND BY EYES 11/11: FREEZES OVER 1 S (with a second browser running): 1.58 s entering a fight, 1.43 s making camp, 1.03 and 1.12 s walking into a town (records/BOHEMIA_EYES_WALK_THE_11_10_SHIPS_11_11_26.md) | 441(c) | PARTLY | entering a fight still freezes: the board's 5 to 6 MB of pictures and the fight page's first draw are the wall left (COMBAT / PLUMBER next), never measured on a real phone; the town walk-in freeze never re-measured |
| 700 | 0 | FOUND BY PLUMBER 8 11/22 (the same profile, row 699): UI FOUR'S POP-UP WATCHER RUNS ON EVERY FRAME OF A FIGHT. slices/bohemia_ui_nothing_pops.js __NOTHING_POPS__ watches the whole page for style and class changes and,... | 441 | PARTLY | the watcher's check still runs on every style change batch in a fight; no coalescing to one check a frame |
| 740 | 0 | FOUND BY PLUMBER 8 11/26 (rule 480(d), THE FRAME WALK, the demo and the alpha upright, CPU 4x): ONE JOB'S DANGER PLAN IS ONE PIECE OF WORK: the board's plans are made in the frames' gaps (slices/bohemia_job_danger.js... | 480(c)(d), 441 | PARTLY | one job's danger plan is still one big piece of work on the page's thread: not split one fight per slice, not moved to the worker |
| 741 | 0 | FOUND BY PLUMBER 8 11/26 (rule 480(d), THE FRAME WALK): THE MAP READS ITS OWN PICTURE BACK OFF THE GPU: (1) its ink line (BOHEMIA_CITY_WORLD.html mapInkTop.busy, getImageData): 6.0 s of the page's time on the way home... | 480(c)(d), 441 | PARTLY | the sprite outline and the late tiles' poll still read pixels back off the canvas; the one-finger pan freeze has no fix found |
| 751 | 0 | FOUND BY PLUMBER 8 11/26 (rule 484(a), the brown town): THE MAP HOLDS ABOUT 133 TO 140 MB OF PICTURES AT REST, about half an iPhone's canvas allowance for one page by itself (an iPhone counts every canvas pixel a page... | 484 | PARTLY | the map's big 2400 x 2400 pictures are still held at rest; no zoom stop lets its picture go when off the glass |
| 794 | 0 | FOUND BY EYES 2 11/28 (rule 480(c); the CPU slowed 4x): THE SECOND PLANT HERE ('Are you sure?') FREEZES 0.6 s: a 582, 586 and 629 ms task in the demo's top page on three runs, every run | 480(c), 492(a) | PARTLY | the second PLANT HERE still freezes about 200 ms; the map re-laying its lanes and tracks when a base joins was never cut |
| 866 | 0 | FOUND BY EYES 4 12/4 (rules 507, 480(c); records/BOHEMIA_EYES_FOUR_THE_WHOLE_GAME_12_04_26.md s4, s7): (a) TWO FIGHTS AND TEN TOWNS L1 red before and after the 12/4 wave: the first five towns add 4 documents (17 -> 21)... | 507, 480(c), 495(a) | PARTLY | the hall still freezes 333 to 417 ms as it opens on a slowed phone (was 917) |
| 868 | 0 | FOUND BY EYES 5 12/4 (rule 512(c); records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_LAPTOP_12_04_26.md s1b): THE GAME'S TAB IS 2 GB ON A CHEAP LAPTOP, AND THE BUDGET COUNTS A QUARTER OF IT: over his path (two... | 512(c), 507 | PARTLY | the tab is still about 1.5 to 2 GB against the 400 MB a cheap laptop needs |

### CHECKERS AND PIPES (lanes found these; not his words) (20)

| row | loud | his words | rule | found | what is missing |
|---|---|---|---|---|---|
| 562 | 0 | FOUND BY PLUMBER 8 11/10 (REPO BUDGET, re-measured; its August number described a history that no longer exists): THE REPOSITORY GROWS ABOUT 66 MB A DAY: 2,909 MB of history now (the 11/8 restore's snapshot 2,802 MB,... | 441 | LOST | the repo keeps growing every ship: stamp still in the big alpha page, demo re-cut committed every ship, VOTE pictures still in git; nobody owns the fix |
| 680 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | LOST | A HUMAN BEING, TRAUMATIC, FROZEN BEFORE IT WAS KNOWN, RUMOURS TRAVEL still red (FACTIONS); no fix or re-aim found |
| 683 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | LOST | THE NEW ENEMIES gate still times out; never split or fixed |
| 687 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | LOST | the 16 boss CHANGES THE MAP gates still cannot answer in 10 minutes; BOSSES never split them |
| 694 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | LOST | SEARCH THE LOT ANSWERS gate still times out; TOWN FIX never split it |
| 696 | 0 | FOUND BY PLUMBER 8 11/22 (rule 461; the re-check on main 754d7dd2 ran every gate new on the table since the full pass): STAFF: 1 red: THE STAFF FIGHT TOO [red alone too, 11/22 alone run on 1d292b08c: timed out at 600 s... | 441, 461 | LOST | THE STAFF FIGHT TOO gate still times out; STAFF never split it |
| 891 | 0 | FOUND BY FIXES 9 12/5 (rules 495(b)(c), 480(c); record s3; red ALONE on main 6c83cf271): (a) THE PATCH LAYERS ONLY GO DOWN: R2 the fight page's hook lines 457 over 422 (the census names 'PLUMBER 13 f0051287d' for all of... | 495(b)(c), 480(c) | LOST | the fight page's pasted sheet reader and the extra hook lines were never folded; the lot's bake while he reads (W1) not reported fixed |
| 954 | 0 | FOUND BY FIXES TEN 12/6 (rule 495(c), THE PATCH LAYERS ONLY GO DOWN R1 on main 0c10f128a): BOHEMIA_SETTLEMENT_SCREEN.html carries 60 patch blocks against its ratchet of 57: A_SPARE_IN_HIS_BAG (ARMORY 7 8a92f9b09),... | 495(c) | LOST | the three patch blocks were never folded into their modules |
| 560 | 0 | FOUND BY PLUMBER 8 11/10 (gate NO FREEZE OVER HALF A SECOND, the walk after main moved to 11/10g THE CAMP IS THE FIGHT'S BOARD): LEAVING CAMP FREEZES 1.4 s on his phone with the CPU slowed 4x (camp > map, worst gap... | 441, 442(a) | PARTLY | leaving camp is still not under half a second every time (the gate still carries it as a known debt) |
| 674 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | 13 WORLD THIRTEEN checkers are still red on the debt list since 11/21 with no fix recorded |
| 675 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | the SETTLEMENT SCREEN checker is still red (4 failed) on the debt list |
| 676 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | 5 JOBS checkers still red (three time out at 600 s; THE NEW KINDS shows a find-a-person card that promises 1 lion and fights 5 coyotes) |
| 677 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | EVERY CHANGE AT SIXTY is still red on the debt list |
| 678 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | 4 UI checkers still red on the debt list: LOOK, THE MAPS BAR, THE CREW FIGURE HOLDS HIS GUN, NO TOP BAR IN THE FIGHT |
| 681 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | THE UI MORPHS, THE CAMP IS THE FIGHT'S BOARD and THE CAMP IS SET UP ON THE BOARD still red (MOTION 3), no fix found |
| 682 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | THE BESTIARY FLOOR gate still cannot answer in time (never split) |
| 690 | 0 | FOUND BY PLUMBER 8 11/21 (rule 461's full suite on main, every gate on the table answered by a real run: 747 green, 434 red, 0 not reached; a red marked [red alone too] failed again with the box to itself, one marked... | 441, 461 | PARTLY | THE DEAD ARE MADE still red (1 leg), COOK never fixed it |
| 750 | 0 | FOUND BY BESTIARY 2 11/26 (the gates for BUILD 11/26zn): THE TERATORN IS ONE MORE BEAST is red on main (6/1), T4 'no code names it but the two name tables': slices/bohemia_place_visits.js names the beast factions in its... | lions | PARTLY | the beast factions are still a typed list in place_visits.js (a new beast faction still needs this file edited); not read off the data |
| 798 | 0 | FOUND BY EYES 2 11/28 (rule 484(a), every checker honest): TWENTY FIGHTS HOLD MEMORY FLAT IS RED ON MAIN BY ITS OWN PLANTS: run alone in the foreground at BOHEMIA_MEM_FIGHTS=10, every real leg green both ways (heap 110... | 484(a), 495(a) | PARTLY | the gate's third plant (P3) still cannot bite, so the way-home leg of the memory check proves nothing |
| 903 | 0 | FOUND BY FIXES 9 12/5 (rules 507, 512(c), 480(c); records/BOHEMIA_FIXES_NINE_THE_REDS_AT_THE_ROOT_12_5_26.md s5; the slow ones of FIXES EIGHT's walk, each run ALONE on main 411ea6eff): MEMORY AND THE FIRST LOAD: (a) THE... | 507, 512(c), 480(c) | PARTLY | first-load weight, the canvases over twenty fights, the meet card wait and the flash's frames were never reported fixed |

### HE PARKED THESE HIMSELF ON 11/2 (never built; not lost by us, waiting on him)

| row | his words | found | what is missing |
|---|---|---|---|
| 268 | Saves never lost: the iPhone 7-day wipe (home screen), one save version with an upgrade every build, a backup and a save code | PARTLY | the save code to carry a save to another screen (rule 395's tape/QR) was never built; he parked the row 11/2 as not a priority for the demo |
| 269 | The game reports its own bugs: a copy-bug-report on the phone | LOST | the game's own copy-bug-report button on the phone was never built (parked by him 11/2) |
| 271 | Colour-blind reads: every faction a shape or pattern too | LOST | every faction's colour has no shape or pattern twin for colour-blind players (parked by him 11/2) |

## SAID AGAIN LATER (marked SUPERSEDED; the later row decides whether it is done)

| row | his words | carried by, and where it stands |
|---|---|---|
| 11 | The crash | rows 766 and 833 (crash guards, DONE); what is left lives in 932 (PARTLY), 993 and 994 (LOST) |
| 60 | The UI never AI slop (UI) | row 1126 (PATROL ONE, running) and rules 607, 626, 634 |
| 93 | It never crashes before a fight | rows 766 and 833 (DONE); what is left lives in 932 (PARTLY), 993 and 994 (LOST) |
| 96 | AUTO never wastes a turn, takes the high ground; the odds are true | rules 435, 516, 530 (rows 520 to 556, 895 to 910, 937, mostly DONE); left: 942 (PARTLY), 885 and 904 (LOST, unproven), row 1133 (COMBAT FIFTEEN, queued) |
| 109 | Every man has a job each turn (no melee man parked behind a house); AUTO's mistakes found before he finds them | rules 435 and 530 (row 937 DONE); left: 684 (PARTLY), 885 and 904 (LOST, unproven) |
| 114 | Most jobs fit the company like Battle Brothers (not 75% overpowered); the stars tell the truth | rules 502 and 563 (rows 825, 836, 987 DONE); left: 823 (PARTLY, the wild still sends one or two), row 1124 (WILD ONE, running) |
| 122 | AUTO kills one at a time: the team picks one target and everyone who can reach him hits him, unless moving costs a free hit | rule 516 (rows 895 to 910 DONE); left: 942 (PARTLY, the strongest hitter is not killed first) |
| 232 | The game looks good enough to go viral in a feed: every art and UI piece reads in a phone-sized upright picture | row 1126 (PATROL ONE, running) and rules 565, 607, 626 |
| 267 | More graphic assets, cleanup, polish and fewer bugs before the demo goes live | row 1126 (PATROL ONE, running) and rules 607, 626, 634 |
| 274 | No AI slop: nothing looks AI-made | row 1126 (PATROL ONE, running) and rules 626, 634 |
| 748 | It keeps crashing when entering combat, and the combat transition still sucks | rows 766 and 833 (DONE) and the way in, row 480 (PARTLY) |
| 761 | Combat keeps crashing, going in and when I finish it, it's insane (still, after the leak fix 11/26zp, zq was live) | rows 766 and 833 (DONE); what is left lives in 932 (PARTLY), 993 and 994 (LOST) |
| 774 | I have five combat people that are absolute killers; no more challenges, nothing else to do | row 1128 (ENDGAME ONE, running) |
| 894 | Too many batteries in our economy? A job gives 900 batteries, is that for real? (asked before, row 645) | rule 628 (PRICES ONE, running) and row 1128 (ENDGAME ONE, running) |
| 913 | I bought a dog, I don't know how to equip it; I told you to fix that | rule 630, row 1105 (PATROL ONE grades it) |
| 962 | 'do you even have the code set up to where the amount of stars next to a certain skill, you get more?... the skills with no stars go up by like 1 or 2, or not... | rule 577, row 1003 (PATROL ONE: PASS by data) |
| 964 | 'I asked you to make progress on the perk tree and you didn't do nothing. It looks like dog shit, and you have the UI of the perks way too big. They don't need... | row 1117 (PERKS ONE, BUILD 12/13i, PATROL ONE grades it) |
| 989 | 'please attempt to wow me, blow me away, amaze me. Please don't just do some hallucination bullshit. Please try to connect the dots, try to make everything... | rule 607 (rows 1058, 1059: PATROL ONE) |

## REPLACED BY A LATER RULE (60)

| row | his words | replaced by |
|---|---|---|
| 29 | The phone shows the two best-paying jobs, little text | rules 212 and 232 (the phone shows his jobs only) |
| 35 | Default map speed 1.22x, no fast buttons | rules 311 and 396 (hold PLAY to slide the speed, hold for 4x) |
| 46 | What the crew can't see reads grey-dark | rule 588(b) (he sees every enemy the whole fight) |
| 99 | Auto never uses abilities (only move, fire, the melee attack); tiles and targets done better | rule 551 (12/6: AUTO lines up the big swing, so AUTO now uses the multi-tile skill) |
| 132 | No phone on the settlement screen (it covers buttons; the phone is the map's only); in a town pinch out with two thumbs, or press ESCAPE,... | rules 213, 279 and 286 (the phone stays, one phone in one place, every town lays out around it) |
| 153 | (the coordinator's call on a fork of his rules) The winded Lone Wolf: AUTO never presses abilities; the Lone Wolf gets Recover for the... | rule 283(b) (RECOVER for any winded man) and rule 331/322 (AUTO) |
| 172 | Stats in my order everywhere: HP, fatigue, ranged attack, melee attack, ranged defence, melee defence, morale, initiative, so I can scan... | rule 615 (the eight stats spell BOHEMIAN) |
| 196 | Every stall buys everything I carry, even in a stall-only town (pays less) | rule 544 (no gear at the food stall) |
| 237 | Every asset is made ready for all three acts | rule 510 (one act) |
| 246 | The phone animates out of the way when a shop opens, and back when it closes | standing screen law 16 (Paolo 12/13, one game one phone) with rule 609 |
| 254 | The efficient week: powerful but slower, few chats at once, playtest notes batched | rule 411 (do more) and the full-sweep rules after it |
| 263 | The main quest: ON HOLD, nothing built or drafted until he opens that conversation (amended 11/2) | rule 555 (his quest lines are main quests) |
| 280 | The loading screen redone in the Crashbox look, alive while it loads | rule 342 (the loading screen is a camera) |
| 287 | Unique locations and themed bosses, each handing a verb that works on the city grid | rule 568 (12/6, again 12/12: a boss's reward goes to his settlement, no verb on the map/phone) and rule 638 (12/13: every boss fights on his own ground, ask row 1129) |
| 291 | The camp in every size, sideways and upright, voted NO 11/1: redo with the towns four layouts (rule 291) | rule 406 (the camp is pitched on the fight board) and rule 589 (12/7) |
| 292 | The injury card UI voted NO 11/1 ("ugly cluttered, try again"): redo clean | rule 582 (12/7: an injury is a small mark, never a panel; ask row 1008) |
| 293 | The struck-down and healing UI is ugly: redo it clean (with the injury card, 292) | rule 582 (12/7: an injury is a small mark, never a panel; ask row 1008) |
| 349 | (his VOTE, the twelve fight grounds) all kept, all 'work in progress', nine called dogshit: each place needs its OWN THINGS on the board,... | row 350 (ask line 374, rule 341) |
| 371 | Every camera shows all 12 lots, always, even when things get tall; the cameras cycle on their own, you can't pick the next; never make... | row 788 (11/28: 'one camera angle from that angle from now on', rule 354(h)/466(a) amended) |
| 392 | The top of the screen: only the resources; the time and the crew are on the phone; no sun, no day plate, no second crew button, no place... | rule 487 (11/27: the time of day goes back to the top of the screen) and rule 597 (the top bar is a VHS tape) |
| 399 | (VOTE) The settlement's camera angles are not intimate; it looks like shit | rule 496 (11/28, LOCKED: his place has ONE camera, the cuts between cameras are dead) and 611 (his settlement a place he wants to go) |
| 418 | Vultures (his sister's idea): circling the dead and following a company that kills | rule 431 (11/7: the map's vultures come down; his answer B: the vulture is an enemy, the teratorn, ask rows 516-517) |
| 429 | AUTO keeps drawing his Lone Wolf melee man's pistol; it should switch weapons like it knows its man (close in with the club; a man good at... | rule 530 (12/6, his second time: AUTO keeps each man to his job) |
| 431 | Surrounded, a man with a good gun and a good melee weapon should pull the melee weapon (measured: yes for one-handed, no for two-handed; he... | rule 530 (12/6: AUTO keeps each man to his job, replacing rule 394's weighing) |
| 434 | Carry the save to another screen without a cloud, a Game Boy style code no longer than a phone number (measured: the save is about 4,500... | his own word 11/4 ('never mind'), rule 395 |
| 444 | Scrolling is illegal: no screen with anything to press ever scrolls, phone or laptop; pages and tabs instead | rule 402 amended 11/7 (ask row 481: no scrolling means make the UI smaller, never pages or tabs) |
| 448 | Old screens and transitions still play before the new ones; one moment, one screen; the end-of-fight receipt merged into the victory... | rule 475 (11/22: the old receipt goes to the graveyard; the new end card is the only end screen, ask row 715) |
| 451 | Keep the fight as built; first the boards laid out from the map's streets with the same assets, then the zoom, then an analog-horror... | rules 423(a), 428 and 429 (11/7: the old layouts back, the place boards back, one map) and rule 420 / 484(b) (the way in, more love now) |
| 495 | The zoom down into the board needs more | rule 484 (ask row 725), rule 609 |
| 519 | He could not find where to scavenge: every building in a town carries a sign of what it is, the scavenge lot in view | rule 438(a) (row 523), rule 629 (row 1104) |
| 526 | FOUND BY EYES 11/8: THE PHONE'S OWN WORDS ARE 6 TO 7 PX: the clock, the job cards, the feed, the crew panel, against the 11 px floor, both... | rule 439 (his word 11/9) |
| 542 | FOUND BY EYES 11/9: ON AUTO A GUN MAN'S QUIET TURN LOOKS SKIPPED: a turn that is only a reload, a swap and a reload, a rest, or a wanted... | rule 605(i) (row 1057: no words over the board, the face shows it) |
| 555 | FOUND BY EYES 11/10: THE BOSS FIGHT'S QUIET TURNS SAY NOTHING: THE POT at 4x, 8 of 24 turns of his quiet (YOU, DESI, the pistol) with no... | rule 605(i) (row 1057) |
| 625 | (vote 11/14) His own place has the camera angles, the security cam feeds, like every settlement | rule 496 (11/28, his place: ONE camera, the cuts between three cameras dead; amends 466(a)'s 'several angles') |
| 640 | (his thinking, not locked) When things get better more people live in their cars, parked together in the ruins, a migrating camp; a cheap... | rule 510 (one act; the better future folds into the nation game) |
| 649 | FOUND BY EYES 11/18: THE RECEIPT LIES OVER THE WIPE'S LINE: upright after a wipe, 'SOMEBODY DRAGS YOU TO THE NEARE' and the rest runs under... | rule 475 (the old receipt is gone from every way a fight ends) |
| 655 | FOUND BY EYES 11/20: THE PERK PAGE OVERLAPS AND SCROLLS ON AN UPRIGHT PHONE: on the crew screen after a fight, PERK: the said line ('Nobody... | rules 543 (the perk tree, small) and 549 (two screens for a man) |
| 658 | He is not done with his homework (his replacement lines in the VOTE tab): nothing goes in yet | rule 553 (the freeze lifted; they curse in the game, now) |
| 663 | (vote 11/21) His place through the cameras is wrong: go back to the camera angles he was first shown | rule 496 (his place: one camera, and it builds) |
| 667 | The game gets too easy once the gear and traits line up: the camp's staff travel with you and fight, weak, run sooner, die for good, take a... | rule 589 (the camp stays out of the fight) |
| 671 | FOUND BY EYES 11/21: SIDEWAYS, AFTER RAISE THEM, HIS EIGHT STAT BARS LIE ON BOTH BAG SLOTS: on the crew screen's perk page (844 x 390) the... | rule 549 (two screens for a man) |
| 701 | (vote 11/22) The staff fight like staff: stay behind, take defensive spots, try not to be flanked or circled | rule 515(b) then rule 589(a) (the camp stays out of the fight) |
| 709 | The staff push a shopping cart in the shield's place, never removed, upgradable (other carts, a wagon), one-handed weapons only (pistol or... | rule 589(a)(b) (the camp stays out of the fight, rides behind him on the map) |
| 738 | FOUND BY EYES 11/26 (rule 482): AFTER A RELOAD THE ALPHA SHOWS A NEW CREW'S PAGE, BUT BEGIN CONTINUES HIS GAME: the alpha's front after a... | rule 579 (the alpha is the workshop, the game is the demo's) |
| 745 | FOUND BY BESTIARY 2 11/26 (rule 480(c)(d), the biggest pack on a slowed phone, 390 x 844, CPU 4x, the demo): THE PACK'S SIZE IS NOT WHAT... | rule 529(a) and ask row 993 (the fight's drawing core by enemy count) |
| 760 | Maybe raise gun damage later, 'we're gonna see about that' | rule 517 (the hit is a truck) |
| 780 | FOUND BY HOME BASE 5 11/27 (rule 480(c), the demo upright, the CPU slowed 4x, tools/bohemia_home_base_the_door_at_4x_11_27_26.js): AN... | rule 529(a) (the frame floor, map, town and fight) |
| 810 | I got a dog as my accessory I release any time, when they surround me; they keep hitting me not the dog; if the dog dies it's dead | rules 603 and 630 (the dog is an item and fights like Battle Brothers' hound) |
| 822 | my staff pushing the carts in combat are not scared of ranged weapons | rule 589(a) (the camp stays out of the fight; row 1018) |
| 835 | the inventory and the character / level-up perk screens are separate things; stop combining them, it should be a toggle | rule 549 (row 970) |
| 880 | the camp retinue stands still at the back like Battle Brothers' caravan; protect it; most outdoor fights | rule 589(a) (row 1018) |
| 887 | FOUND BY FIXES 9 12/5 (rules 229, 480(c); record s3; red ALONE on main 6c83cf271): THE UI MORPHS EVERYWHERE: the town's sheet goes back... | rule 609 (TRANSITIONS ONE) |
| 889 | FOUND BY FIXES 9 12/5 (rules 480(c), 495; record s3; red ALONE on main 6c83cf271): THE MAP NEVER WAITS ON THE GLASS W6: the whole valley on... | rule 622 (CITY ONE, no outlines) |
| 890 | FOUND BY FIXES 9 12/5 (rule 159; record s3; red ALONE on main 6c83cf271): THE STRIP READS AS THE STRIP: the demo's map at the near stop on... | rule 622 (CITY ONE) |
| 892 | FOUND BY EYES 6 12/5 (records/BOHEMIA_EYES_SIX_THE_FULL_SWEEP_AND_THE_FIGHT_NOTES_12_05_26.md s5, s7 12/5o): THE HALL ROW CUTS A MAN'S... | rule 616 (row 1083) |
| 908 | FOUND BY FIXES 9 12/5 (rules 612, 480(c); record s5; red ALONE on main 411ea6eff): ONE HAND OR TWO H2, the demo and the alpha upright: the... | rule 583 (rows 1009, 1125) |
| 911 | FOUND BY STAFF 7 12/6 (rule 515(b); records/BOHEMIA_STAFF_SEVEN_THE_CARAVAN_ON_THE_ROAD_12_6_26.md s5): THE CAMP NOW COMES ONLY TO THE... | rule 589(a) (row 1018) |
| 912 | FOUND BY STAFF 7 12/6 (rule 515(b), 499(h); record s6): BATTLE BROTHERS' ESCORT PAY HAS NO HOME: a haul's raid fight puts no client wagon... | rule 589 (rows 1018, 1019) |
| 926 | FOUND BY COMBAT ELEVEN 12/6 (rule 517(a), records/BOHEMIA_COMBAT_ELEVEN_THE_GANG_AND_THE_TRUCK_12_6_26.md s5): A HIT SAYS ONLY ITS HEALTH:... | rule 605(i) (row 1057) |
| 935 | In combat I want to see stamina bars over heads, for my team only | rule 605 (rows 1052, 1053) |

## WHO COULD TAKE THEM (a suggestion; the coordinator decides)

- Already on a running lane: the buttons off the phone on road events, Desi's card and Wendell's card (161, 201, 275, 281) are UI SEVENTEEN's and HOME BASE THIRTEEN's from PATROL ONE; double tap does not buy (174) is STORE THREE's; the wild sending one or two beasts at a strong company (823) is WILD ONE's; the late game and loose money (774, 894) are ENDGAME ONE's and PRICES ONE's.
- Money that is still silly (990 the 6-battery base upgrade, 997 a whole life for 6 batteries): the road events' fx.bats in records/target/BOHEMIA_ROAD_EVENTS.json, PRICES ONE's table should reach them.
- Never picked up by anyone: the delivery service (296), the faction songs at three intensities (160), the burned board (430), the dead on most fight boards (384, 394), the crawl for every body (423), every weapon and armour its own model (344, 345, 758), the clothes left undressed (238), the map turning a true 90 degrees (353), a spared boss moving into his place (356), SEAL IT (948), the punch man's quest line (938), the five enemies in borrowed clothes (746), the caravan job that reads like any job (795).
- The checkers left red since 11/21 (674 to 696) and the speed rows: PLUMBER's, as one batch.

## WHAT I CHANGED

- This page.
- Every audited row in records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md: its status now starts with LEDGER ONE 12/13 and the verdict, with the proof or what is missing; his words and the old notes are untouched behind it.
- Row 672 fixed: slices/BOHEMIA_ROSTER_SCREEN.html (the raise line), gate gates/the_level_up_speaks_to_you_gate.js, registered in the suite.

