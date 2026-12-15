# THE SLOP HUNT, SCREENS (12/15/26)

Ask row 1226, Paolo 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO CLEAN IT UP HOLY FUCK
THAT WOULD BE FUCKING NICE'. Four hunters, one area each. This one: EVERY MENU AND SCREEN THAT IS NOT THE MAP, A TOWN OR A FIGHT (the
title and the first minutes, the loading screens, the crew screen and its stats, perks, bag and dismiss, the phone and its pages, the
camp's sheets, settings, saving and loading, the level-up, the VOTE tab, tooltips, the portraits and talking faces).

Gate: THE SLOP HUNT, SCREENS (gates/slop_hunt_screens_gate.js), one leg per class fixed, each with a planted red in the source and on
the live demo upright. Pictures: records/slop_hunt_screens/.

## THE CHECKLIST, FROM HIS OWN WORDS

Read from every ask row since 600 where he called a thing slop, AI, dogshit, ugly, fake, ghost, invisible, floating, cluttered, empty,
not making sense or confusing, and his standing screen laws (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md). The kinds:

1. TEXT THAT SAYS NOTHING, OR SAYS IT TWICE (958 'awkward human conversation... repeat it to me', 1223 'extra bullshit text').
2. MADE-UP NUMBERS AND PROMISES THE GAME DOES NOT KEEP (1206 'pretend ass numbers', 987 '300 batteries... not making sense').
3. TWO SCREENS THAT DISAGREE ABOUT ONE THING (1182 'This not making sense').
4. THINGS DRAWN OVER OR UNDER THE WRONG THING (1210 the stall on the freeway, 969 the pit over a car, 655 the perk line over a card).
5. FLOATING OR INVISIBLE THINGS (1004 armour floating, 1170/1176/1179 invisible men, 1090 floating garages, 608 floating word labels).
6. A PICTURE THAT DOES NOT MATCH ITS NEIGHBOURS OR ITS SUBJECT (1114/1167 old ass assets, 1173 a 2-D car in a 3-D world).
7. PLACEHOLDERS: a dash, a dark box, a sign on a stick, a silhouette standing in for a thing (screen law 13, rule 634).
8. AN INTERNAL KEY ON THE GLASS (1214/1215 'Custom').
9. EMPTY OR CRAMMED GLASS (1220 the left third empty, 1098 'ugly and cluttered and tight', 1073 'fat ass buttons', 964 perks too big).
10. WORDS A SPEAKER WOULD NOT SAY (1206 'This is it' on bad ground, 1214 a caravan driver speaking for the Church).
11. A FACE THAT IS MUSH (1182 'a green mush with a band-aid', 648 the helmet seam, 1098 the helmets on the portraits).
12. THE THREE GLASSES: every screen upright 390 x 844, sideways 844 x 390 and his 1920 x 1080 (screen law 17).

## THE WALK

His late save (day 52, 44,000 batteries, ten killers; tools/bohemia_coordinator_late_save_eyes.js) on the phone upright, sideways and
the 1920 laptop: the crew screen's STATS and INVENTORY, the phone's FEED, RELATIONS, YOUR PLACE, MAIN QUEST and WHAT IS NEXT, the
settings card. A fresh start on the upright phone: the title, the new company's door.

## THE FINDS

| # | Find | Where | Picture | State |
|---|------|-------|---------|-------|
| S1 | INVISIBLE WORDS. 'More room: a pickup bed at camp, 27 more for 500 batteries.' (how his stash grows, rule 635) is the old card's dim 9 px ink laid straight on the camp's dirt: on the bag page he cannot read it on any glass (upright under the slots, sideways over the portraits, the laptop at the top). The perk tree's 'A point every level' line the same class. | crew screen, INVENTORY | S1_S2_before_bag_upright.jpg, S1_S2_before_bag_laptop.jpg | FIXED 12/15zc: every .grow line over the camp wears the screen's light ink and its one-pixel shadow, 10 px; measured luminance .93 (was the dim ink). |
| S2 | A DASH IN AN EMPTY SLOT. The ACCESSORY slot (and an empty AMMO, a bare HEAD or BODY, a fallen dog's collar) said '—': a dash standing in for a thing. | crew screen, INVENTORY | S1_S2_before_bag_upright.jpg | FIXED 12/15zc: an empty slot shows the faint shape of what goes in it (Battle Brothers' way), from the game's own pictures (the hard hat, the work jacket, the car door, the pipe, his dog, a box of rounds) in one pale ink at a seventh of its strength, so it reads as the slot's shape and never as something he owns. |
| S3 | AN EMPTY DARK BOX BESIDE MUTE. The brightness test picture ('slide until you can just see him') was the settings grid's own item after BRIGHT, and the grid's dense packing lifted it into the hole beside MUTE, four rows from the slider it tests: upright, a dark box with nothing in it beside the sound. | settings | S3_before_settings_upright.jpg | FIXED 12/15zc: the picture is the BRIGHT row's last piece, beside the bars, on every glass. |
| S4 | A NAME SAID TWICE. MAIN QUEST, NEXT: 'WENDELL · WENDELL'S LINKS, ON THE STEW ROW': the giver's name glued before a place that already carries it. | phone, MAIN QUEST | S4_before_main_quest.jpg | FIXED 12/15zc: one way to say a giver and his place (whoAt): a place that names him is the whole line, else 'NAME · PLACE', else the name alone. |
| S5 | TWO TRUTHS FOR ONE SWITCH, AND A PROMISE NOTHING KEEPS. The new company's door said NEW HERE is 'every enemy crew is one man smaller' and OUTLIVED IT 'one man bigger'; the settings card said NEW HERE is 'Crews as they come'. Read in the code: the door's crew -1/+1 is read by nothing (the map's loopJobCrew is never called), so the door promised a number the game never applies; the settings line is the true one (records/target/bb/party_math.json difficulty_levels). | title, the new company's door; settings, FIGHTS | S5_before_door_fights.jpg | FIXED 12/15zc: the door's three lines are the short form of the same rows the settings card reads ('your shots land more, theirs less; harder men come late', 'crews as they come; harder men come sooner', 'bigger crews and Battle Brothers' own aim'), read from the file (draft:true). |
| S6 | FACES THAT ARE MUSH. Every crew tile and the map's talking face (THE ROAD KNIGHT) is a bald, blobby, putty-coloured ball with smeared features; at the tile's size several read as the same potato. MEASURED: every face is a 128 px render of the 3-D head (records/target/portrait/crew/<look>/rest_128.png, records/target/character/barber/person_<id>/face/), and the tile crops about 64 to 90 px of it round the eyes and stretches that 4 to 5 times with smoothing (slices/bohemia_crew_tile.js). The fix is the faces rendered bigger at the source, not a filter. | crew screen tiles; the talk panel on the map | walk pictures | OPEN, this lane's biggest (no portrait lane is running). |
| S7 | THE SLOT'S PICTURE IS NOT WHAT HE WEARS. HEAD shows a yellow hard hat while his body wears a green army helmet; OFF HAND a small red box while he holds a car door. MEASURED: the item is 'a surplus hard hat' and the slot draws a hard hat, so the slot is right and the BODY is drawn in the wrong hat. | crew screen, INVENTORY | S1_S2_before_bag_laptop.jpg | OPEN, next batch. |
| S8 | THE CAMP'S PEOPLE UNDER THE PAPER DOLL. On the laptop a camp man sits on a crate under the BAG pockets and another stands under the HEAD column, half covered by the slots. | crew screen, INVENTORY, laptop | S1_S2_before_bag_laptop.jpg | OPEN, next batch. |
| S9 | THE TALK PANEL IS FAT ON THE UPRIGHT PHONE. 'We need a place of our own.' in letters about 30 px tall, LOOK FOR GROUND and LATER as big as the phone (his 1073: 'I'm tired of these fat ass buttons'). | the map's talk panel | S9_before_talk_upright.jpg, S9_tried_talk_upright.jpg | OPEN. TRIED 12/15 and held back: the line and keys at his font's other crisp size, 10, read well upright, but the panel lays itself beside the phone by its 20 px size (row 792), so sideways LATER landed under the phone and YOUR PLACE IS EASY went red alone. Next: the size and the placement together. |
| S10 | SETTINGS ON THE LAPTOP: a small card of tiny letters in the middle of the 1920 glass, the keys list crammed inside it, BACK TO THE GAME dangling alone at its bottom left. Cause: the keys list was one grid item two places wide and twenty rows tall, so its grid row stretched and the list's last lines ran over each other. | settings, laptop | S10_before_settings_laptop.jpg | FIXED 12/15zo (BUILD 12/15zo - ONE SETTINGS CARD): the keys are one band across the card, four pairs a line, before SAVE, QUIT and BACK TO THE GAME, which end the card together; the card 568 px tall (was about 770). S10_after_settings_laptop.jpg. |
| S11 | THE SAVE CARD TALKS LIKE A PROGRAMMER AND FLOATS FREE. SETTINGS, SAVE opens 'SUSPEND SAVE / SAVES ITSELF AS YOU GO · ONE SAVE · PICKS UP WHERE YOU LEFT OFF / KEPT IN: SAVED TO THIS DEVICE. AUTOSAVES SURVIVE A RELOAD.' as a box in the middle of the map, not out of the phone (screen laws 1 and 10). | settings, SAVE | b3 walk | OPEN, next batch (its words are SAY LESS TWO's to cut; its place is mine). |
| S12 | THE CAMP SAT LIKE A CLASS PHOTO. Upright, the men who sit at camp sat on crates in one straight evenly spaced row, eight backs to the camera, 150 px in front of the fire (an arc 175 wide and only 40 tall, engine/bohemia_camp_life.js GEO.tall). On the laptop three pairs sat closer than 40 px, in each other's laps (the first votes: NOBODY STANDS ON ANYBODY). | make camp | S12_before_camp_upright.jpg | FIXED 12/15zt (BUILD 12/15zt - ROUND THE FIRE): upright a half-circle facing the fire, its ends at the fire's sides, the middle in front, the fire's button never covered; on the laptop an arc down the fire's left, front to back, 200 by 110, everyone facing it, no two under 40 px. S12_after_camp_upright.jpg, S12_after_camp_laptop.jpg. |
| S13 | THE CAMP FLASHES WORDS OVER THE WORLD. When the rest stops, the camp's clock tape writes 'STOP  NOBODY HURT' (or EVERYONE WHOLE, MORNING) over the top of the camp for about three seconds, outside the phone, while his man already says it on the phone with his face. | make camp, sideways | S13_camp_tape_sideways.jpg | KEPT, NOT SLOP: his own ruling, rule 487 (11/27: 'take it off the phone and put it at the top of the screen'), held by THE CAMP COMES ALIVE C1. |

Ask rows: S1 to S10 are rows 1241 to 1250; S11 is 1268; S12 and S13 are 1273 and 1274.

## FOR OTHER LANES (found, not touched)

- FOR SAY LESS TWO: the MAIN QUEST page says the same errand three times (the NEXT line's place, its sentence 'Talk to Wendell at his
  sausage stall on the Mob's stew row.', and SO FAR 'A sausage maker on the Mob's stew row sent word...'), and WHAT IS NEXT says it a
  fourth time. How much it says is SAY LESS TWO's.
