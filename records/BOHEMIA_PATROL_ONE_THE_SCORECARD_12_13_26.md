# PATROL ONE: THE SCORECARD (12/13/26)

Ask row 1126. Paolo 12/13: 'I need you to do a full sweep of all this AI slop that is annoying me and pissing me off... I tell you
so often what's annoying, what's not working now, what's ugly, and you don't give a shit.'

## IN PLAIN WORDS

I played the game the way you do, on a phone upright and on its side, from a new game and from a late save (day 52, 43,956
batteries, 12 men). I went back to every one of your complaints from row 1000 to row 1125 and your 13 newest screenshots.

THE COUNT, first pass (126 rows):

| | rows |
|---|---|
| PASS (fixed, I saw it; 9 of them 'by data', from the game's own files; 1 fixed by this lane; 3 from a second pass) | 57 |
| FAIL (still wrong: 1, handed; never built: 7) | 8 |
| PARTLY (half fixed) | 7 |
| OPEN (a lane is building it right now) | 26 |
| NOT REPLAYED (a sound, or a spot I could not reach; reason on the row) | 10 |
| NOT A SCREEN (a talk or a go, nothing to play) | 16 |
| SUPERSEDED (his later word replaced it) | 2 |

New slop I hit while playing that nobody had on a list: 12 (bottom of this page).

The worst three you would hit today:
1. In a fight, several faces blow up to three times their size at once (the 'big face' you hated). It happens on every mood change.
   Handed to FIGHT SCREEN SEVENTEEN.
2. On the map, Desi's 'LOOK FOR GROUND / LATER' card puts two big buttons off the phone, the same thing you hated about YOUR PLACE.
   Road events and Wendell's card do it too. Handed.
3. In towns, the bar still has a black board with a martini on a stick, and the camp's kennel a dog silhouette on a stick. The
   camp's three signs you showed me are gone, but this kind of sign is not. Handed to SWEEP TWO.

Fixed by me (no lane owned them), in BUILD 12/13m: Desi's map tip no longer follows you into towns or covers the perk tree on CREW;
your men never read the same name on CREW (RAUL, RAUL B., RAUL C.); and Wendell now says HOW to bag the meat: tap the bundle the
fight leaves on the map.

## HOW I PLAYED (so nobody has to trust me)

- THE LIVE BUILD: this box cannot open paolosarn.github.io (the network refuses it), so I played the exact commit the site serves:
  the `pages` run for 1e9d4ad30 (BUILD 12/13k) concluded SUCCESS, and nothing under slices/, engine/ or records/target changed between
  it and main a68e0f3bc. Every file was served the way the deploy builds it (comments stripped, BOHEMIA_SERVE_STRIPPED).
- PHONE SIZE: 390 x 844 upright and 844 x 390 on its side, touch, real finger taps at screen points (Playwright).
- HIS LATE GAME: a new game, then 44,000 batteries credited, day 52, supplies 110/241/27/115, and 9 men hired at the Colorful and
  Blues halls WITH REAL TAPS on Hire (12 in the company), saved, then the page opened fresh and CONTINUE pressed, as he does. The map's
  fog was lifted for the map shots (he has walked it by day 52).
- Every screen I passed was also measured: every press outside the phone (tools/bohemia_every_button_on_the_phone.js) and every cut
  line of text. Pictures: records/target/patrol_one/ (up_ = upright, side_ = on its side; T = town, C = crew, F = fight, M = map,
  E = event, N = new game, V = the alpha's VOTE, scav/ = the scavenge game replayed by its own gate).
- A row checked from the game's own data instead of a screen says 'by data'.

## EVERY FAIL, WORST FIRST (how often he hits it x how angry it made him)

| # | row | his words | what I saw | shot | where it lives | who |
|---|---|---|---|---|---|---|
| F1 | 1055 | 'Bro are you fucking insane' (the big face) | the mood pop doubles a face for a beat; on auto, 4 faces were 3x size in one frame, covering men | up_F_t21_dead2.jpg | the fight's face (BOHEMIA_FIGHT.html FACE, 'the changed face's pop') | HANDED: FIGHT SCREEN SEVENTEEN |
| F2 | 1092 | 'fat ass ugly button that says your place, why can't that be in the phone' | YOUR PLACE is gone, but on the map Desi's LOOK FOR GROUND and LATER are two fat buttons off the phone (and a road event's two choices, and Wendell's) | up_A_map_arrive.jpg, up_E_card.jpg, side_T_Mob_smith.jpg | slices/bohemia_your_place.js, slices/bohemia_road_events.js card | HANDED: HOME BASE THIRTEEN (the place card), UI SEVENTEEN (event and quest cards onto the phone) |
| F3 | 1112 | 'never a black sign with a black stick' | the camp's three signs are real things now, but the bar keeps a black board with a martini on a stick (Blues, Mob) and the camp kennel a dog silhouette board on a stick | up_T_Blues_arrive.jpg, up_T_Homeless_arrive.jpg | the town frame's spot signs | HANDED: SWEEP TWO |
| F4 | new | (laws 8 and 9: nothing pops up, nothing over what he is doing) | Desi's map tip 'Tap anywhere on the map and we walk there' follows him into a town and lies over the perk tree on CREW | up_T_Blues_arrive.jpg, up_C_crew_open.jpg | slices/bohemia_ui_crashbox.js hints | MINE: FIXED, BUILD 12/13m |
| F5 | new | (crew screen, rule 624: clean and readable) | three men read RAUL on the crew tiles (RAUL BLACKWOOD, RAUL CARRASCO and the crew's own RAUL); the tile shows only a first name | up_C_crew_open.jpg | slices/bohemia_crew_tile.js | MINE: FIXED, BUILD 12/13m (a regression of his 11/3 complaint) |
| F6 | 1000 | 'How am I supposed to do this?' | Wendell still only says 'Bag them and bring me the meat inside a day'; nothing tells him how to bag meat | side_T_Mob_smith.jpg | records/target/BOHEMIA_QUEST_LINES.json first_sale | MINE: FIXED, BUILD 12/13m (a won fight leaves a bundle on the map; one tap bags it; now the step says so) |
| F7 | 1029 | '2000 batteries... make the icon like a car battery' | 43,956 still wears the small AA battery picture | up_T_Blues_arrive.jpg (top bar) | the top bar | HANDED: the coordinator (UI + COOK, never opened) |
| F8 | 1018 | 'just a visual on the map... still in the crew' | never built (queued) | - | - | the coordinator |
| F9 | 1019 | 'they'll have a cart of people behind them too' | never built; bands on the map have no cart | up_M2_mid.jpg | - | the coordinator |
| F10 | 1010 | 'a quest where you learn how to increase your storage' | never built (TEACH ONE's line under the bag covers the how, not the quest) | up_T_Mob_smith.jpg | - | the coordinator |
| F11 | 1013 | 'Lake Mead fast travel... a whole quest' | never built | - | - | the coordinator |
| F12 | 1021, 1022 | 'calm benefits of just having a certain amount of batteries' | never built: 43,956 batteries change nothing | - | - | the coordinator |

Rows 1011 and 1012 (medicine hard to get) are superseded by his 1049 ('a little too hard'): medicine is now at every stall.

## EVERY ROW

Grades: PASS, FAIL, PARTLY, OPEN (a running lane is on it; the shot is how it looks now), NOT REPLAYED (why), NOT A SCREEN.

| row | grade | what I saw | shot |
|---|---|---|---|
| 1000 | PASS (fixed by PATROL ONE, BUILD 12/13m) | was FAIL (F6): the step now says to tap the bundle the fight leaves on the map | up_W_map_after_win.jpg, up_FIX_wendell_step.jpg |
| 1001 | NOT REPLAYED | a hit sound: I cannot hear; SOUNDS' log is the only witness | - |
| 1002 | PARTLY | Fluorescent Dawn is gone from every game file; whether the rest is creepy, not bubbly, needs his ear | - |
| 1003 | PASS by data | a level rolls on the star column: 0 stars 1-3, 1 star 3-4, 2 stars 4, 3 stars 4-5 (rules.json). Note: 2 and 3 stars differ by one point at most, so he may still feel 'the same' (TUNING) | - |
| 1004 | PASS | the dead lie with their armour on them, nothing floats | up_F_t21_dead2.jpg |
| 1005 | PASS | the alpha opens on VOTE, cards in 1.0 s, no title, no game frame | up_V_alpha_open.jpg |
| 1006 | PASS | VOTE: 70 waiting, 'Only how things look and sound' | up_V_alpha_open.jpg |
| 1007 | PASS (second pass) | a double tap on the camp kennel's Guard Dog bought it (43,956 -> 43,916) and put it straight on YOUR belt (the ACCESSORY slot; saved as worn). Note: nothing on the screen says which man got it, and the bag still reads 7/36, so 'where is my dog' can still happen; handed to STORE THREE (the double tap's answer) | up_S2_kennel_bought.jpg |
| 1008 | NOT REPLAYED | nobody in the late save was hurt | - |
| 1009 | OPEN STORE THREE | the smith: the crew's compare sits below a 36-slot bag, off the first screen | up_T_Mob_smith.jpg |
| 1010 | FAIL | see F10 | - |
| 1011 | superseded by 1049 | medicine at every stall | up_T_Blues_stall.jpg |
| 1012 | superseded by 1049 | - | - |
| 1013 | FAIL | see F11 | - |
| 1014 | NOT REPLAYED | sound | - |
| 1015 | NOT REPLAYED | sound | - |
| 1016 | PASS | the camera held still through 90 s of a 12 v 9 fight | up_F_t00_dead0.jpg to up_F_t28_dead3.jpg |
| 1017 | PASS | every enemy shows, no sight number | up_F_turn1.jpg |
| 1018 | FAIL | see F8 | - |
| 1019 | FAIL | see F9 | up_M2_mid.jpg |
| 1020 | NOT REPLAYED | sound | - |
| 1021 | FAIL | see F12 | - |
| 1022 | FAIL | see F12 | - |
| 1023 | OPEN PRICES ONE | 43,956 batteries; prices are PRICES ONE's research | up_T_Blues_stall.jpg |
| 1024 | PASS | CONTENT on CREW; the faces carry the mood in a fight | up_C_crew_open.jpg |
| 1025 | PASS | same | up_C_crew_open.jpg |
| 1026 | OPEN STORE THREE | see 1009 | up_T_Mob_smith.jpg |
| 1027 | OPEN STORE THREE | see 1009 | up_T_Mob_smith.jpg |
| 1028 | PASS (second pass) | see 1007 | up_S2_kennel_bought.jpg |
| 1029 | FAIL | see F7 | up_T_Blues_arrive.jpg |
| 1030 | OPEN PRICES ONE | - | - |
| 1031 | PASS by data | Sword Mastery is in the tree's data; sword pictures in the tree's fourth row | up_C_crew_open.jpg |
| 1032 | PASS | NEW GAME over a saved game asks TAP AGAIN, then ARE YOU SURE?, then goes | up_N_title_new_press1.jpg, up_N_title_new_press2.jpg |
| 1033 | PASS | same. Note: it says 'this ends your game on day 1' over a day-52 save; my save's day was set by hand, so this may be mine, not the game's | up_N_title_new_press1.jpg |
| 1034 | PASS by data | the barber's mirror row lists the fauxhawk wolf cut first after his own | up_T_Blues_barber.jpg |
| 1035 | PASS by data | emo side part second | - |
| 1036 | PASS by data | side swoop, scene chop, straight curtain next | - |
| 1037 | PASS (his taste) | the top bar is on the tape | up_T_Blues_arrive.jpg |
| 1038 | PASS by data | Hoover's line: 'a hundred and eighty-five thousand batteries a second. We used to call that two thousand megawatts' | - |
| 1039 | PASS by data | every boss a fixed fight, the crew it is set for climbs 3 men, 8, 9, 10, 11, 12 (boss_act_one.json) | - |
| 1040 | NOT A SCREEN | answered | - |
| 1041 | OPEN UI SEVENTEEN | the whole UI's tape | - |
| 1042 | PASS | the line-up is on the phone: EVERYONE 12, + NEW | up_F_open_lineup.jpg |
| 1043 | PASS | picked at the fight's open | up_F_open_lineup.jpg |
| 1044 | PASS | + NEW makes a smaller line | up_F_open_lineup.jpg |
| 1045 | PASS | CREW: 'A point every level up to 11, one more at 12' | up_C_crew_open.jpg |
| 1046 | NOT REPLAYED | the Sausage Maker's cold room is a quest step past where I could play | - |
| 1047 | NOT A SCREEN | - | - |
| 1048 | NOT A SCREEN | - | - |
| 1049 | PASS | a dose of meds, BUY 1, at the Blues stall | up_T_Blues_stall.jpg |
| 1050 | NOT REPLAYED | no dog in the fight this pass | - |
| 1051 | PASS | bands on the map: a riot-shield band with its skull mark, a pair walking, a crew at a burn barrel, three near TRADES | up_M2_mid.jpg |
| 1052 | PASS | his men three bands, theirs two | up_F_turn1.jpg |
| 1053 | PASS | same | up_F_turn1.jpg |
| 1054 | PASS | camp: no wait strip; RESTING and MAP on the phone | up_M_app_heal.jpg |
| 1055 | FAIL | see F1 | up_F_t21_dead2.jpg |
| 1056 | PASS | the mouth drawn through the bands | up_F_turn1.jpg |
| 1057 | PARTLY, OPEN FIGHT SCREEN SEVENTEEN | no numbers on the board, but a talking card sits on the fight (the leader's line, Desi's 'He's costing us, mano.') | up_F_turn1.jpg, up_F_t21_dead2.jpg |
| 1058 | OPEN UI SEVENTEEN | - | - |
| 1059 | OPEN UI SEVENTEEN | - | - |
| 1060 | PASS | the clock fits: DAY 52 13:34 upright | up_T_Blues_arrive.jpg |
| 1061 | OPEN MAP TWO | at mid zoom only BLUES and TRADES show | up_M2_mid.jpg |
| 1062 | PARTLY, OPEN FIGHT SCREEN SEVENTEEN | see 1057 | up_F_t21_dead2.jpg |
| 1063 | NOT REPLAYED | a motion; needs a video, not a still | - |
| 1064 | NOT REPLAYED | needs a crisis (day 80 and more) | - |
| 1065 | NOT A SCREEN | - | - |
| 1066 | NOT A SCREEN | - | - |
| 1067 | OPEN UI SEVENTEEN | - | - |
| 1068 | OPEN UI SEVENTEEN | - | - |
| 1069 | PASS | defence stars at the hall (BLK, AVD) | 01_hall_Blues.jpg |
| 1070 | OPEN MAP TWO | the phone says 1D, 2, 3D for men, stock, jobs | up_T_Blues_arrive.jpg |
| 1071 | OPEN HOME BASE THIRTEEN | - | - |
| 1072 | OPEN MAP TWO | - | - |
| 1073 | OPEN UI SEVENTEEN | - | - |
| 1074 | NOT A SCREEN | - | - |
| 1075 | NOT A SCREEN | - | - |
| 1076 | NOT A SCREEN | - | - |
| 1077 | PASS (second pass) | DISMISS on a man's sheet: 'LET ABEL GO? 51 DAYS WITH YOU', PAY 51 BATTERIES, NOTHING, KEEP HIM (Battle Brothers' payout by time served) | up_S2_dismiss_ask.jpg |
| 1078 | PARTLY | the kill tally is on the phone's man card ('NO KILLS YET'); the others not met | up_C_crew_open.jpg |
| 1079 | NOT A SCREEN | - | - |
| 1080 | NOT A SCREEN | - | - |
| 1081 | PASS | the crew screen: BLK OFF HP END MRK INI AVD NRV | up_C_crew_open.jpg |
| 1082 | PASS | same, and at the hall | 01_hall_Blues.jpg |
| 1083 | PASS | the hall: two lines of four, stars right after the letters, a bar under each | 01_hall_Blues.jpg |
| 1084 | PASS | VOTE card 'MORE NIGHT WATER' | up_V_alpha_open.jpg |
| 1085 | PARTLY | see 1078 | - |
| 1086 | NOT REPLAYED | the held finger on a town needs the map lit around a town; not done this pass | - |
| 1087 | NOT A SCREEN | - | - |
| 1088 | PASS | the mood only in the eyes and mouth | up_F_turn1.jpg |
| 1089 | PASS | the line-up inside the phone, nothing on the board | up_F_open_lineup.jpg |
| 1090 | PASS | no shutter or red X in Blues, Homeless, Mob, Network, Church | up_T_*_arrive.jpg |
| 1091 | PASS | the pit: Pick your three, Walk away | up_T_Mob_arena.jpg |
| 1092 | PARTLY | see F2 | up_A_map_arrive.jpg |
| 1093 | PASS | the whole face is the bands | up_F_turn1.jpg |
| 1094 | NOT A SCREEN | - | - |
| 1095 | PASS | freeways, blocks, no coloured outlines | up_M2_mid.jpg |
| 1096 | PASS by data | every boss his own lines (boss_lines.json) | - |
| 1097 | PASS by data | every boss a WIN line | - |
| 1098 | PASS | bare faces, one crop | up_C_crew_open.jpg |
| 1099 | OPEN STORE THREE | - | up_T_Mob_smith.jpg |
| 1100 | OPEN | HUNT ONE's round one is live; the hunt goes on as SWEEP TWO | - |
| 1101 | PASS | every slot one size, full or empty | up_C_crew_open.jpg |
| 1102 | PASS | no 'Who are you?' anywhere in the town's code; none met in five towns | - |
| 1103 | OPEN PRICES ONE | - | - |
| 1104 | PASS | Search the lot at the camp | up_T_Homeless_lot.jpg |
| 1105 | PASS | the camp kennel sells a dog for 40 | up_T_Homeless_dogs.jpg |
| 1106 | PASS | same (a kennel in the city sells) | up_T_Homeless_dogs.jpg |
| 1107 | PASS | the pit fighter's challenge: 2 v 2 (YOU and DESI). Under a script the pick page is skipped (his best go at once), so I saw the fight, not the pick | up_E_card.jpg, up_E_board.jpg |
| 1108 | NOT A SCREEN | - | - |
| 1109 | OPEN HOME BASE THIRTEEN | not planted this pass | - |
| 1110 | OPEN HOME BASE THIRTEEN | - | - |
| 1111 | PASS | only the camp has the lot (Blues and Mob have none); the finds are pictures | up_T_Homeless_lot.jpg, scav/scavenge_one_haul_upright.jpg |
| 1112 | PARTLY | see F3 | up_T_Blues_arrive.jpg, up_T_Homeless_arrive.jpg |
| 1113 | OPEN HOME BASE THIRTEEN | not planted this pass | - |
| 1114 | PASS | the bands on the map wear the fight's looks, no box heads | up_M2_mid.jpg |
| 1115 | PASS | 'More room: a hand cart at camp, 12 more for 100 batteries.' under the bag | up_T_Mob_smith.jpg |
| 1116 | PASS | the scavenge game on THE phone, the haul as pictures, TAKE IT ALL | scav/scavenge_one_haul_upright.jpg |
| 1117 | PASS (his taste) | the tree, drawn | up_C_crew_open.jpg |
| 1118 | OPEN SWEEP TWO | - | - |
| 1119 | NOT A SCREEN | - | - |
| 1120 | NOT A SCREEN | - | - |
| 1121 | NOT A SCREEN | - | - |
| 1122 | OPEN WILD ONE | my road fight was in the city (suburb board, right for the city) | up_F_turn1.jpg |
| 1123 | OPEN WILD ONE | - | - |
| 1124 | OPEN WILD ONE | 12 of his against 9 raiders | up_F_turn1.jpg |
| 1125 | OPEN STORE THREE | see 1009 | up_T_Mob_smith.jpg |

His 13 newest screenshots: THE_COMPARE_PUSHED_OFF_THE_BOTTOM (1125, OPEN), THE_SCAVENGE_GAME_IS_DISCONNECTED (1116, PASS),
MY_OWN_PLACE_SAYS_NOT_OUR_GROUND (1113, OPEN), BLACK_SIGNS_ON_STICKS (1112, PARTLY), OLD_ASS_ASSETS_LOAD_FIRST (1114, PASS),
THE_CREW_SCREEN_IS_TIGHT (1098, PASS), THE_SLOTS_CHANGE_SIZE (1101, PASS), YOUR_PLACE_AND_THE_BOSS_BUTTON (1092, PARTLY),
THE_LINE_UP_IS_NOT_IN_THE_PHONE (1089, PASS), THE_COOK_LINE_ON_THE_TAP (1096, PASS by data), THE_FACE_IS_THE_BARS (1093, PASS),
THE_FACE_IS_NOT_DONE (1088, PASS), THE_BIG_FACE_IS_INSANE (1055, FAIL: the pop).

## NEW SLOP I HIT (not on any list)

| # | what | shot | who |
|---|---|---|---|
| N1 | Desi's map tip follows him into a town and over the perk tree on CREW (F4) | up_T_Blues_arrive.jpg, up_C_crew_open.jpg | MINE: FIXED 12/13m |
| N2 | three men read RAUL on the crew tiles (F5) | up_C_crew_open.jpg | MINE: FIXED 12/13m |
| N3 | the board shows one man with two faces: OCTAVIO PRIETO, THE SPEAKER, a bald man in goggles at the top, a long-haired face on his own job card under it (ONE ID, ONE WHOLE PERSON) | up_T_Blues_board.jpg | HANDED: SWEEP TWO |
| N4 | every town sheet (hall, stall, smith, kennel, board, barber, pit) sends the phone away; the sheet carries its own X (law 16) | up_T_Blues_stall.jpg | HANDED: SWEEP TWO, UI SEVENTEEN |
| N5 | after LATER, an empty DESI box (face, no words) stays on the map | up_A_map_after_later.jpg | HANDED: HOME BASE THIRTEEN |
| N6 | two empty dark boxes in the phone's feed under the MAIN line, on every screen | up_M_app_heal.jpg | HANDED: UI SEVENTEEN |
| N7 | the kennel and smith sheets end in a tall empty dark box (the compare's space when nothing is picked) | up_T_Homeless_dogs.jpg | HANDED: STORE THREE |
| N8 | twelve faces over a tight block hide his own men; the city board is one suburb pattern repeated | up_F_turn1.jpg | HANDED: FIGHT SCREEN SEVENTEEN, WILD ONE |
| N9 | on its side in Mob, Wendell's card eats every tap on the town until answered (no shop opens behind it) | side_T_Mob_smith.jpg | HANDED: UI SEVENTEEN (cards onto the phone) |
| N10 | the stall's units read two ways: 'A stack of tape, 20 rolls' BUY 20, beside 'A roll of tape' SELL 2 for 1 | up_T_Blues_stall.jpg | HANDED: PRICES ONE |
| N11 | the board: 'Anarchists pays us to stay away' (pays, not pay) | up_T_Blues_board.jpg | MINE: FIXED 12/13m (records/target/bb/leaders.json) |
| N12 | the kennel keeper's line ends cut: 'It's market day. Everybody's out and...' | up_T_Homeless_dogs.jpg | HANDED: SWEEP TWO |

## FIXED BY THIS LANE

BUILD 12/13m - THE TIP STAYS ON THE MAP, NO TWO RAULS. Each re-played on the demo with his late save before it was called fixed.

| # | was | now | proof (shot) | gate leg |
|---|---|---|---|---|
| N1 (F4) | DESI's map tip rode into towns and lay over the perk tree on CREW for its whole hold | the tip steps aside the moment the place on the glass is not the one it spoke for, or CREW is up (checked every 120 ms with the phone's own test for CREW); it never starts under CREW; cut before it was all typed, it comes back whole later | side_FIX_crew_tiles.jpg (CREW, no tip), up_FIX_hint_on_map.jpg (the tip where it belongs) | PATROL ONE N1a, N1b |
| N2 (F5) | three tiles read RAUL on CREW. A REGRESSION: he said it 11/3 ('three of them are named the same'); the fix then made full names unique, and the 12/12 crew tile shows first names only | a tile adds a surname letter when two men share a first name: RAUL, RAUL B., RAUL C. (R. BLACKWOOD if the letter is shared too); the crew screen and the line-up picker both | up_FIX_crew_tiles.jpg, side_FIX_crew_tiles.jpg | PATROL ONE N2a, N2b, N2c |
| 1000 (F6) | Wendell's step: 'bag the meat'; he could not tell how | the step and Wendell's wait say it: 'tap the bundle they leave on the map'. Measured first: a won fight against nine men leaves a bundle on the map (221 kg); one tap bags it; nothing ever said so | up_W_map_after_win.jpg (the bundle beside the company), up_FIX_wendell_step.jpg | PATROL ONE N3 |
| N11 | 'Anarchists pays us to stay away' | 'Money from {other} keeps us away. We stay away. For now.' (reads right for every faction) | - | - |

Row 1000 moves from FAIL to PASS on the words; the bundle itself was already in the game.

FOR SWEEP FOUR (its record, 12/13, took F6 and N11 from this page's first pass, when they were handed with no lane): both are
already fixed and live in BUILD 12/13m (a825a2359). The gate PATROL ONE N3 asks only that the step and Wendell's wait name the tap
and the map, in any words, so a better line from SWEEP FOUR passes it.

Pre-push gates on this build: DEMO BUILD 25/0, PAGES PUBLISH 31/0, NO TWO MEN SHARE A NAME 9/0, THE CREW SCREEN SHOWS FACES 40/0,
ONE WAY TO PICK YOUR MEN 19/1 (the one red reads commit 4f105f022 from git, which this shallow clone does not hold: the planted
old pick, not the game; the same red on any shallow clone).
