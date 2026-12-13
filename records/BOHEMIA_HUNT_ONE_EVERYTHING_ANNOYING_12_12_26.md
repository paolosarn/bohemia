# HUNT ONE: EVERYTHING ANNOYING, FOUND AND RANKED (VAMILY rule 626, 12/12/26)

Paolo 12/12: "I need you to go on the hunt for everything that's super annoying and shouldn't be the way it should be,
because it removes from playing the game. Like, now I gotta wrestle with the game because the UI is fucked up."

## HOW IT WAS PLAYED
The demo (slices/BOHEMIA_DEMO.html, BUILD 12/12r) served on this box, driven by a live Playwright phone with real touch
taps at real coordinates (a thumb server, one tap per call, a screenshot after each): upright 390 x 844 and sideways
844 x 390. The whole road: the title, NEW GAME, the crew picks, the barber's chair, the first town (board, take a job,
hire hall, stall, bar), LEAVE, the map, travel, the ENGAGE card, a fight (by hand, then AUTO), the spoils, back to the map,
the walk back to be paid, the town again, the phone's apps (relations, settings, crew), SAVE, camp, the crew screen
(stats, a perk, the bag), WHAT IS NEXT, the first boss (THE POT) from his sign to his card to his fight to his spoils,
a reload and CONTINUE, QUIT and CONTINUE. Screenshots: records/target/hunt_one/*.jpg (u = upright, s = sideways; the 64 raw shots were cut to the 34 the list cites).

MEASURED ON THIS BOX (not a phone, so a floor): GO to a ready town picture 7.4 s (5.2 s with no town at all); ENGAGE to a
fight he can touch 5.6 s; a 19-block walk under 2 s; a fight on AUTO 43 s (the boss) to about 100 s (the first);
CONTINUE from a cold reload 4.0 s, after QUIT 0.8 s; LEAVE on the spoils to the map 0.8 s; camp 3 s.

## THE RANKED LIST (how often a player hits it x how bad it is, 1 to 5 each)

| # | What annoys | Where (tab) | Often x bad | Shot | Owner | State |
|---|---|---|---|---|---|---|
| 1 | Tapping LOOT ALL twice also MAKES CAMP: LOOT ALL vanishes after one tap and MAKE CAMP slides into its place under the thumb. Measured: a double tap took the loot, made camp, and the clock jumped an hour (RESTING). | RUN, the end of every won fight | 5 x 4 = 20 | u49_boss_spoils.jpg, u50_lootall_dbl.jpg, u26_lootall.jpg | spoils screen, no running lane | FIXED 12/12x |
| 2 | The walk back to a town to be paid stopped at its gate once: paid, but the town did not open; one more tap to go in. NOT REPRODUCED: played again with a come-back job (Don Beto's debt), a tap on the lit ring paid him AND opened the town. Seen once, on the first walk after a fight (the map was still settling from the fight's dive, #13). Kept on the list for the next hunt. | RUN, the map | 2 x 3 = 6 | u29_arrive_town.jpg, u30_tap_town.jpg, u61_back_ring.jpg | the map's arrival | WATCH (next hunt) |
| 2b | A job's mark drawn over its town asks WHICH ONE? (the job or the town): a second tap for every walk to a job that waits at a town. | RUN, the map | 3 x 2 = 6 | u60_which_one.jpg | the map's finger (FIXES TEN's chooser, not running) | ROUTED (coordinator) |
| 3 | Buttons still outside the phone (rule 238): ENGAGE / FALL BACK, the line-up strip (EVERYONE, + NEW, CAMP), WHAT IS NEXT, the camp's MAP, the spoils' LOOT ALL / MAKE CAMP / LEAVE, DESI's LOOK FOR GROUND / LATER. | RUN, map, fight, camp | 5 x 2 = 10 | u17_travel_end.jpg, u18_fight_open.jpg, u35_whatisnext.jpg, u37_camp.jpg, u52_continue.jpg | PHONE ONE | ROUTED |
| 4 | The fight's tiles are 36 x 25 px at the opening zoom on an upright phone, and a walk is two taps on the same tile: a near miss on a 25 px row previews the wrong house. | RUN, the fight | 5 x 2 = 10 | u19_fight_turn1.jpg, u20_fight_tap1.jpg | the fight's camera (COMBAT), no running lane named | ROUTED (coordinator) |
| 5 | ENGAGE to a fight you can touch is 5.6 s, and through it the phone already says END TURN (the last fight's word) before it turns to FIGHT. | RUN, the fight's opening | 5 x 2 = 10 | u47_boss_fight.jpg, u48_boss_fight_2.jpg | the stale word: PHONE ONE; the wait: PLUMBER | ROUTED |
| 6 | Hire hall: one HIRE re-draws the list and every row jumps about 97 px; the man above slides under the thumb, so a second tap hires him. | RUN, a town's hire hall | 3 x 3 = 9 | u10_hall.jpg, u12_hire_tap.jpg | settlement screen's hall (not the shop) | FIXED 12/12x |
| 7 | A town's bottom line ("On your map: Clear the old TV station...") runs under the phone and is cut off. | RUN, every town | 4 x 2 = 8 | u09_tap_outside_sheet.jpg, u10_hall.jpg | settlement screen (not the shop) | FIXED 12/12x |
| 8 | After the first boss the phone carries a "COOK: HEAL YOUR MEN" button: his standing law 5 says no such button anywhere. | RUN, the map's phone | 4 x 2 = 8 | u52_continue.jpg | BOSSES SEVEN | ROUTED |
| 9 | The crew screen's bag: a double tap equips, then the bag closes the gap so every piece slides one place left, and a card pops over the slots. | RUN, crew screen | 4 x 2 = 8 | u40_inventory.jpg, u41_inv_dbl.jpg | ROSTER ONE | ROUTED |
| 10 | The fight's five small controls (wait, end round, retreat, auto, speed) are 21 x 22 px each with no gap. RETREAT asks first, so no accident, but a thumb hunts. | RUN, the fight's phone | 4 x 2 = 8 | u19_fight_turn1.jpg | PHONE ONE | ROUTED |
| 11 | SETTINGS, SAVE inside a town: the save panel opens UNDER the town, nothing shows, and it waits on the map for later. | RUN, settings | 2 x 3 = 6 | u33_settings_save.jpg, u34_map_with_savepanel.jpg | settings card and the city's save panel, no running lane | FIXED 12/12x |
| 12 | The player's settings carry "START THE CRISIS NOW (TEST)": a test door a player can press. | RUN, settings | 2 x 3 = 6 | u32_settings.jpg | the late game's test hook (CRISIS, not running) | ROUTED (coordinator: delete or move to the workshop) |
| 13 | Back from a fight, the map shows a close city view for about 1.5 s, then the fogged map; the fight's REC stamp sits over the top bar meanwhile. | RUN, the map after a fight | 5 x 1 = 5 | u27_back_on_map.jpg, u28_map_after_wait.jpg | CITY ONE | ROUTED |
| 14 | After LOOT ALL the crew panel jumps from two columns to one. Nothing tappable moves once fix 1 is in. | RUN, the spoils | 5 x 1 = 5 | u25_spoils_door.jpg, u26_lootall.jpg | spoils screen | LEFT (cosmetic) |
| 15 | The first town after GO: about 5 s of black with a name card before the picture (7.4 s to a ready town, sideways). | RUN, the first minute | 1 x 4 = 4 | u04_after_go.jpg, u05_town_wait.jpg | the first load (RUN, PLUMBER) | ROUTED |
| 16 | The map's text boxes with no speaker (CONTRACT FROM..., SETTING OUT..., THEY ARE DOWN..., NETWORK CAME THROUGH...) stack over the map (9/20 law: text comes from a mouth). | RUN, the map | 4 x 1 = 4 | u15_map.jpg, s07_map.jpg | CITY ONE | ROUTED |
| 17 | Labels pile up at a boss: THE KITCHEN over the boss's plate, his plate over his men's heads; map names show through the phone's glass. | RUN, the map | 2 x 2 = 4 | u44_at_sign.jpg, u45_boss_look.jpg | CITY ONE | ROUTED |
| 18 | The boss's name is written on the fight board over his face (605(i): no words on the board). | RUN, a boss fight | 2 x 2 = 4 | u48_boss_fight_2.jpg | FIGHT SCREEN SIXTEEN | ROUTED |
| 19 | SAVE and QUIT sit 6 px apart; QUIT goes to the title at once (CONTINUE brings him back in 0.8 s). | RUN, settings | 1 x 2 = 2 | s08_settings.jpg, s09_after_quit.jpg | settings card, no running lane | LEFT: a second tap on every quit costs more than a 0.8 s CONTINUE; two older gates press QUIT once |
| 20 | At the door, BEGIN sits over the loading bar. | RUN, the door | 1 x 1 = 1 | u02_newcrew.jpg | the door (RUN) | ROUTED |

## CHECKED AND NOT A DEFECT
- The phone's small app buttons (26 x 28): his rule 238 says tiny is fine, a finger's reach past each, never over another. They are apart.
- Dropping a job on the phone arms first (a second tap drops it); RETREAT in the fight asks first.
- A tap outside any town sheet closes it (one tap, like Battle Brothers' click-away).
- A long press on a recruit shows his card; a tap on a piece of loot shows it and a second takes it; a perk: tap reads, tap again takes; a double tap in the crew bag equips (rule 626(d) holds on all four).
- The fight's two-tap walk: the first tap is the path preview, a phone's version of Battle Brothers' hover. Kept; its tile size is #4.
- Travel, camp, LEAVE and CONTINUE are quick (numbers above).

## BATTLE BROTHERS' CONVENIENCES, AGAINST OURS
- BB opens the town when the party reaches the town you clicked: ours does, except on the walk back to be paid (#2).
- BB's loot screen never moves its buttons under you: ours did (#1).
- BB's hire list: a hired man leaves the list, but the HIRE button is a separate panel, so a double click cannot hire the man behind him: ours could (#6).
- BB's hover card on everything: our long press and first tap cover it (checked above).
- BB's inventory sort and right-click equip: SORT and the double tap are there.

## THE FIXES (a build at a time, each with a gate)
BUILD 12/12x - THE HUNT, ROUND ONE. Each fix was played before and after with real taps; each gate was run on the old file first and
went red, then green on the new one.

FIX 1, #1 LOOT ALL STAYS PUT (slices/BOHEMIA_SPOILS_SCREEN.html __LOOT_ALL_STAYS_PUT__). Once LOOT ALL has stood on the end screen it
stays, dimmed, saying ALL TAKEN, until the screen closes; MAKE CAMP and LEAVE never move under the thumb. A fight with nothing to take
never shows it. Before: u49_boss_spoils.jpg, u50_lootall_dbl.jpg (a double tap made camp). After: u90_fix1_after_lootall_dbl.jpg,
s90_fix1_after_lootall_dbl.jpg (a double tap: ALL TAKEN, no camp). Gate gates/loot_all_stays_put_gate.js 16/0 (old file: 11/5, P3 on
the phone 'leaving' set by the second tap).

FIX 3, #6 A HIRE KEEPS HIS PLACE (slices/BOHEMIA_SETTLEMENT_SCREEN.html __A_HIRE_KEEPS_HIS_PLACE__). The man just hired keeps his row,
dimmed, HIRED, until the hall closes; the hall's medians and sort read the same men, so no row moves; the row he hired from is held
under his thumb if the keeper's new line changes the sheet's height. Before: u10_hall.jpg, u12_hire_tap.jpg. After:
u91_fix3_hall_after_hire_dbl.jpg, s91_fix3_hall_after_hire_dbl.jpg (a double tap on HIRE: one man hired, the second tap lands on his
dim HIRED). Gate gates/a_hire_keeps_his_place_gate.js 11/0 (old file: 6/5, sideways a second tap hired a second man).

FIX 4, #7 THE LAST LINE CLEARS THE PHONE (slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_LAST_LINE_CLEARS_THE_PHONE__). While the phone
stands, the town's last line keeps out of its column and wraps instead (a sheet sends the phone aside, so then it runs full width).
Before: u09_tap_outside_sheet.jpg. After: u92_fix4_town_last_line.jpg, s92_fix4_town_last_line.jpg. Gate
gates/the_last_line_clears_the_phone_gate.js 7/0 on the demo (old file: 6/1, two of its text boxes under the phone).

FIX 5, #11 SAVE SHOWS WHERE YOU ARE (slices/BOHEMIA_CITY_WORLD.html __SAVE_SHOWS_OVER_THE_TOWN__, the alpha's doSave
__SAVE_SHOWS_WHERE_YOU_ARE__). The save panel stands over the town (z 61 over the town's 60); over a fight, the spoils or the crew screen
it cannot be seen, so SAVE saves right there and says SAVED on the button. Before: u33_settings_save.jpg, u34_map_with_savepanel.jpg.
After: u93_fix5_save_in_town.jpg, s93_fix5_save_in_town.jpg. Gate gates/save_shows_where_you_are_gate.js 8/0 on the demo (main's
files: 3/5, the panel under the town and waiting on the map; in a fight SAVE said nothing).

CHECKED AGAINST HIS STANDING SCREEN LAWS (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md), each fix at both sizes: no new button
anywhere (1); nothing new over the phone and the phone never grows (2); one look, the dimmed buttons in THE STANDARD's plate (3); no
words added to the map or the board (4, 7, 9); no popup added, the save panel is the one he asked for by pressing SAVE (8).
GATES RUN BEFORE THE PUSH: the four new ones above; DEMO BUILD 25/0; PAGES PUBLISH 31/0; MAKE CAMP FROM THE FIGHT 11/0; OPTIMIZE LOOT
22/0; THE SPOILS 28/0; HIS STARS, PLAINLY 10/0 (the hall). SETTINGS GATE is red on main as on this build ('it clears the thumb at
34x34', then a throw in the dead walked street before it reaches SAVE): not this build's, named for the coordinator.

## ROUTED (for the coordinator; HUNT ONE did not touch these)
- PHONE ONE: #3 (every button outside the phone, the list above with shots; PHONE ONE's BUILD 12/12u landed after this hunt was played and moved WHAT IS NEXT onto the phone, seen in u92; the next hunt re-checks the rest), #5 (the phone says END TURN while a new fight loads), #10 (five 21 px fight controls with no gap).
- BOSSES SEVEN: #8 (COOK: HEAL YOUR MEN on the phone, law 5).
- ROSTER ONE: #9 (the bag closes the gap after an equip; a card over the slots after a double tap).
- FIGHT SCREEN SIXTEEN: #18 (the boss's name on the board).
- CITY ONE: #13 (the after-fight flash and the REC stamp over the bar), #16 (speakerless text boxes on the map), #17 (labels piled at a boss, names through the phone's glass).
- The coordinator: #2b (WHICH ONE? when a job's mark sits on its town), the SETTINGS GATE red on main (above), #4 (the fight's tile size at the opening zoom; no running lane owns the fight camera), #12 (the TEST button in the player's settings), #15 (the first town's black wait, RUN and PLUMBER), #20 (BEGIN over the loading bar, RUN).

## THE HUNT RUNS AGAIN (626(e))
After every big build: this record is the standing list. Strike a line when its fix is seen on the demo at both sizes.
