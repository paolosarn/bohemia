# SWEEP ONE: EVERYTHING CONNECTED, FOUND AND RANKED (ask row 1118, 12/13/26)

Paolo 12/13: "I just really need you to go on a hunt to find things that aren't the way that they're supposed to be. Like, I don't
know why you're so rude to me. There's so many things that need to be connected a lot better so it stops annoying me. Like, these
inconsistencies is really breaking my heart. Do a full sweep please."

The pattern this round (what hurt him): a scavenge game with its own panel instead of the phone; black signs on sticks; old test
mannequins loading first; his place calling itself CUSTOM SETTLEMENT; a shop list that jumps; FLOATING LEFTOVER TEXT STRIPS; a town
screen with its own CREW and LEAVE bar. Each is one part of the game not matching the rest.

Read first and not repeated here: HUNT ONE (records/BOHEMIA_HUNT_ONE_EVERYTHING_ANNOYING_12_12_26.md, 21 frictions) and ASSETS ONE
(records/BOHEMIA_ASSETS_ONE_EVERY_OLD_ASSET_12_13_26.md, 15 old assets). Where this sweep meets one of theirs it says so in a word.

## HOW IT WAS PLAYED
The demo (slices/BOHEMIA_DEMO.html, BUILD 12/13e) served the way Pages publishes it (tools/bohemia_serve_the_site.js), on a live
Playwright phone (touch, mobile, one real tap per call, a screenshot after each), upright 390 x 844 and sideways 844 x 390: the title,
NEW GAME, the crew picks, the barber, the first town (the bar, the hall), the phone's CREW (the crew screen, stats, perks), LEAVE, the
map in the dark, a tap to travel, the road, a camp (Volunteers), a road fight (its opening board, turn one, AUTO), the spoils, LOOT ALL,
MAKE CAMP, the camp, SETTINGS, then a reload and CONTINUE sideways: the map, Reds, the stall, the phone's RELATIONS.
Shots: records/target/sweep_one/ (u = upright, s = sideways). Each screen checked against his 16 standing screen laws
(records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md), line by line.

## THE RANKED LIST (how often a player meets it x how much it breaks the feel of ONE game, 1 to 5 each)

| # | What does not match | Where (tab) | Often x breaks | Shot | Laws | Owner | State |
|---|---|---|---|---|---|---|---|
| 1 | THE TOWN'S FLOATING LINE. Every town and camp carries a strip along its bottom with no mouth: 'THE COOK: Graciela Ochoa will work for you now. Find her in a town's hall.' (it sat there for the whole visit, and came back on the camp). 31 writers share it: the hall's hires, the builds, the mirror, 'Not enough batteries.', 'On your map: ...', 'You head back out to the map.' | RUN, every town and camp | 5 x 4 = 20 | u13_road_desi.jpg, u14_camp_settled.jpg | 8 (nothing pops up, text from a mouth), 3 (leftover UI), 16 | settlement screen's last line (#heard), no running lane | FIXED 12/13g |
| 2 | THE MAP'S FLOATING LINE. The map carries the same kind of strip over the land, bottom left, no mouth: 'REDS CAME THROUGH HERE JUST NOW. A PATROL, AND THEY ARE CLOSE.'; a boss's 'THE FILTER IS DOWN. CLEAN WATER OPENS.'; 'Contract from ...'; 'Setting out: 5 blocks, about 1.2 h.'; 'Stopped.'; 'Arrived: ...'. About 50 writers share one element (#packline). HUNT ONE #16 named four of them; this is the whole surface. | RUN, the map | 5 x 4 = 20 | u11_map.jpg | 8, 4 (the map says less), 3 | the map's line (#packline), CITY ONE's surface, not running | FIXED 12/13g |
| 3 | THE FIGHT'S OPENING BOARD SAYS WHAT THE PHONE SAYS. Before turn one a strip on the board: 'Your line, before the fight.', 'THE TWO: 2 go. FIGHT when ready.', 'Your line, as you left it. FIGHT when ready.', 'Kept. Drag another, or FIGHT.' The phone's own screen is the line-up then (238(h)) and already says FIGHT and the line's name. | RUN, every fight's opening | 5 x 3 = 15 | u16_fight_open.jpg | 7 and 9 (no words on the board, 605(i)(k)), 8, 1 | the fight's #say in deploy, no running lane (EVENTS ONE named the line THE TWO; its system is the event's fight, not the board's words) | FIXED 12/13g |
| 4 | THE SPOILS IS A SCREEN WITHOUT THE PHONE. The end of every won fight covers the phone and brings its own bar of three fat buttons (LOOT ALL, MAKE CAMP, LEAVE) and its own floating line 'Tap a piece to see it. Tap it twice to take it, or LOOT ALL.' (HUNT ONE #3 listed the buttons; the line and the missing phone are this sweep's) | RUN, the end of every won fight | 5 x 4 = 20 | u18_spoils.jpg | 16, 1, 8 | the spoils screen: HUNT ONE is running in this file (its #14 is the spoils' crew panel); PHONE ONE named it as its next (b), not running | ROUTED |
| 5 | A TOWN'S SHEETS SEND THE PHONE AWAY. The hall, the bar and the stall open as sheets and the phone leaves the glass while they are up; every other screen keeps the phone in its corner. HUNT ONE's #7 fix took 'a sheet sends the phone aside' as the rule; law 16 says the phone stays in its one place on every screen. | RUN, every building in a town | 5 x 3 = 15 | u08_hall.jpg, u09_hall_settled.jpg, u07_bar.jpg, s06_stall.jpg | 16, 2 | the settlement screen's sheets: STORE ONE owns the shop's lists, TOWN THREE the spots; the frame is shared | ROUTED (coordinator: one call for every sheet) |
| 6 | THE CAMP'S MAP BUTTON IS OUTSIDE THE PHONE. A fat MAP plate at the bottom middle of every camp, beside the phone that already carries HIT THE ROAD; it also shows through SETTINGS when SETTINGS is open over a camp. (HUNT ONE #3 named it in a list; nobody moved it) | RUN, every camp | 4 x 3 = 12 | u19_camp.jpg, u20_camp_after.jpg, u21_settings.jpg | 1, 16 | the camp's look (slices/bohemia_camp_look.js), CAMP lanes, not running | FIXED 12/13j |
| 7 | THE CAMP TALKS WITH A FLOATING 'TAP TO SKIP'. While his man's camp line plays, a pulsing 'TAP TO SKIP' sits on the camp's ground; the talk card above it is empty for its first second. | RUN, every camp | 4 x 2 = 8 | u19_camp.jpg | 8, 3 | the camp's look, not running | FIXED 12/13j |
| 8 | ONE ACT, TWO WORDS. Back to the map is LEAVE on the phone in a town and HIT THE ROAD on the phone in a camp (and MAP, #6). | RUN, town and camp | 4 x 2 = 8 | u06_first_town.jpg, u20_camp_after.jpg | one word per thing | CAMP FOUR's word (hit_the_road_every_time_gate.js holds it) | ROUTED (coordinator: a word choice his lanes ruled) |
| 9 | TWO FACES AT ONCE IN THE HALL. Opening the hall, TEACH ONE's YOU card ('No place by the fire for him. At 250 followers another opens.') stands over the keeper's own speaking card, both talking, the keeper's half hidden. Under the count, 'Hire at a town hall.' is said inside the town hall. | RUN, a town's hall | 3 x 2 = 6 | u08_hall.jpg, u09_hall_settled.jpg | 8 (one face speaks at a time, 32a) | TEACH ONE (running) | ROUTED |
| 10 | SETTINGS IS ITS OWN SCREEN. A full-glass panel over the phone with its own close (BACK TO THE GAME), the fat yellow buttons the rest of the game left behind, a test door ('START THE CRISIS NOW (TEST)', HUNT ONE #12) and 'VOTE ON WHAT IS NEW', a door to the VOTE tab, in the demo, which has no vote tab by law. | RUN, settings | 2 x 3 = 6 | u21_settings.jpg | 3, 10, 16 | the settings card in the shell, UI SIXTEEN's look (rule 607), not running | ROUTED (coordinator) |
| 11 | THE TITLE'S LOADING WORDS UNDER CONTINUE. Sideways, CONTINUE pressed before the valley is in prints 'the valley is still loading' half under CONTINUE, the two lines on top of each other. | RUN, the title | 1 x 2 = 2 | s02_continue.jpg | 3 | the title (RUN), not running | ROUTED (coordinator, beside HUNT ONE #20) |

## CHECKED AND MATCHING
- The top bar (batteries, ammo, tape, meds, food, FOLLOWERS, the day and the hour): the same numbers, font and places on the map, in a town,
  in a camp and on the spoils (u06, u11, u18, u19, s03).
- The eight stats read B O H E M I A N in order on the hall's rows and on the crew screen (BLK OFF HP END / MRK INI AVD NRV) (u09, u10).
  The full word shows only on a starred stat's bar: that is CHARACTER 6's rule 499(j), not a second way.
- Every person who speaks in a town, on the road, in the fight and on the spoils speaks from a card with a name and a face (DESI, KAI
  ZAMORA, WENDELL MACARAEG, DANILO MACARAEG, MINH NGUYEN) (u06, u07, u09, u13, u16, u18, s06).
- The phone sits in the same corner, the same size, on the map, in towns and camps, in the fight and its line-up, upright and sideways
  (u06, u11, u16, u17, u19, s03, s05).
- The crew screen opens with the phone holding STATS, INVENTORY and DONE (u10).

## THE FIXES (a build at a time, highest rank first, each with a gate)

BUILD 12/13g - THE WORDS GO IN THE PHONE (#1, #2, #3). One way for a sentence nobody's face says: a post on the phone.
- THE MAP (#2): slices/BOHEMIA_CITY_WORLD.html __THE_LINE_GOES_IN_THE_PHONE__. In the game (the demo and the alpha's map, never the
  bench) the map's line (#packline) is never drawn on the glass; every sentence its ~50 writers hand it becomes a post on the phone's
  feed through the feed's own mouth (BohemiaFeed.mouth): 'NAME: words' is NAME's post, anything else his crew's own page (@nightshift).
  Travel's running words (Setting out, Arrived, Stopped., You are standing there.) are not posted: the phone's band already says GOING
  and STOPPED. The same words twice in a minute post once. One helper, window.ctLineToPhone(txt, who), for every frame.
  Before: u11_map.jpg ('REDS CAME THROUGH HERE JUST NOW...' over the land). After: x02_map_filter_in_phone.jpg (a boss's 'THE FILTER is
  down. CLEAN WATER opens.' in the phone's strip, nothing on the land).
- THE TOWN (#1): slices/BOHEMIA_SETTLEMENT_SCREEN.html heard() -> heardToPhone. In the game the town's last line (#heard) is never drawn
  (no empty band along the bottom either, the picture runs to the glass's foot); each line is the phone's post the same way.
  Before: u13_road_desi.jpg, u14_camp_settled.jpg ('THE COOK: Graciela Ochoa will work for you now...' along the bottom). After:
  x04_town_cook_in_phone.jpg (@cook in the phone's strip, the town clean to the bottom).
- THE FIGHT'S OPENING (#3): slices/BOHEMIA_FIGHT.html sayOnPhone and deploySay, slices/bohemia_phone.js .lusay. While the line-up stands
  on the phone the board carries no words: the opening's naming line ('Your line, before the fight.', 'THE TWO: 2 go. FIGHT when
  ready.') is not said at all (the phone's line-up shows the line in gold and its count); what the setting says after a press ('YOU:
  tap a chalk dot, or drag him.', 'Only inside the chalk.', 'You always go.', the cap) reads on the phone's line-up page, two small
  lines above CAMP whose room is kept even when empty, so CAMP never moves under a finger carrying a man (EVERY BUTTON ON THE PHONE B6
  caught the first cut, which grew the row and slid CAMP 16 px mid-drag). COMBAT's bench (no phone) keeps the old words on its board.
  Before: u16_fight_open.jpg. After: x05_fight_open_after.jpg (the board clean), x06_fight_setting_on_phone.jpg (the line on the phone).
- Each element keeps its words for every writer and checker that reads them; only the surface moved. window.__LINE_ON_GLASS = true is
  the old strip on all three, for a before picture and the gate's planted leg.
- GATE gates/one_game_no_floating_strip_gate.js (ONE GAME, NO FLOATING STRIP) 15/0, upright and sideways: T1 T2 the town, M1 M2 the map,
  M0 planted (the old strip on the glass is found), F1 F2 the fight's opening, X. Re-aimed: THE LAST LINE CLEARS THE PHONE (HUNT ONE's
  L2/L3 now hold the newer rule: no box on the glass, the whole line read in the phone's strip) 7/0.
- PRE-PUSH: DEMO BUILD 25/0, PAGES PUBLISH 31/0, EVERY BUTTON ON THE PHONE 22/0, PICK A LINE WHEN THE FIGHT OPENS 29/0, THE PHONE 274/0
  alone (with three other browsers beside it on this box its beat legs read late; alone green), WHO SAYS THIS 8/1 with the same red on
  untouched main (the walked city's face 'ink 0%', not this build's).
- CHECKED AGAINST HIS 16 LAWS, both sizes: nothing new outside the phone (1); the phone never grows, its line-up row has a fixed room
  (2); three floating words off the glass, none added (3, 4, 8, 9, 16); nothing else on any screen changed.

BUILD 12/13j - THE CAMP'S MAP ON THE PHONE (#6, #7).
- THE CAMP'S MAP (#6): slices/bohemia_phone.js (.bpctx .mp, appPress 'campmap', the band's 'camp' state) and slices/bohemia_camp_look.js
  (camppeek-css). In a camp the phone's band carries a small MAP key at its right end, beside RESTING or HIT THE ROAD (one line, the
  word fitted, its door picture dropped in a camp so it reads); one tap is the very peek the plate made (BohemiaCampMap.peek). While the
  game's phone is up the glass draws no MAP plate (it also no longer shows through SETTINGS); a page with no phone keeps the plate.
  Before: u19_camp.jpg, u20_camp_after.jpg (the fat MAP plate beside the phone), u21_settings.jpg (MAP through SETTINGS). After:
  u30_camp_map_on_phone.jpg, s30_camp_map_on_phone.jpg (HIT THE ROAD | MAP in the phone, nothing on the camp's ground).
- TAP TO SKIP (#7): slices/bohemia_camp_look.js. The pulsing plate on the camp's ground while the pitch plays is gone; a tap still skips it,
  like every other moment in the game.
- GATE: ONE GAME, NO FLOATING STRIP grows C1 (a camp made with the phone's HEAL: no plate on the glass, MAP inside the phone, its tap shows
  the map with the camp standing) and C2 (no TAP TO SKIP drawn): 19/0 upright and sideways. Re-aimed: THE CAMP IS HIS OWN K8 presses the
  phone's MAP when the phone is up (the plate on a page with no phone). Its reds are main's own: on untouched main 35/13 (K5, K6, K7, K8
  the clock does not run while peeking, K11), on this build 37/11, the same legs and none new.
- PRE-PUSH: DEMO BUILD 25/0, PAGES PUBLISH 31/0, EVERY BUTTON ON THE PHONE 22/0, THE PHONE 274/0 alone.
- SEEN ON THE WAY, NOT TOUCHED: the camp's ground draws a huge blurred boulder across its lower left (u30_camp_map_on_phone.jpg), a small
  prop stretched far past its pixels; routed to ASSETS ONE (old or wrong art) with the shot.

## ROUTED (for the coordinator and the running lanes; SWEEP ONE did not touch these)
- #4 THE SPOILS WITHOUT THE PHONE: its three buttons and its line belong on the phone like the crew screen's DONE (PHONE ONE's named next
  (b)); HUNT ONE is running in the spoils screen now (its #14), so nobody else should cut that file this round. Coordinator: open it
  after HUNT ONE, or hand it to HUNT ONE.
- #5 THE TOWN'S SHEETS AND THE PHONE: one call for the whole settlement frame (the hall, the bar, the stall, the smith, the board): the
  sheet fits beside the phone, never over it, the phone never leaves. STORE ONE (the shop's lists) and TOWN THREE (the spots) both run in
  that frame now. Coordinator.
- #8 LEAVE and HIT THE ROAD: pick one word for back to the map. Coordinator (CAMP FOUR's gate holds HIT THE ROAD).
- #9 TEACH ONE: the limit line waits while a keeper is speaking (one face at a time), and 'Hire at a town hall.' does not say it inside
  the hall.
- #10 SETTINGS: the panel in THE STANDARD's tape, small buttons, the test door off the player's settings (HUNT ONE #12), the VOTE door out
  of the demo (the alpha keeps it). Coordinator, UI.
- #11 the title's two lines on top of each other sideways. Coordinator, RUN.
- ASSETS ONE: the camp's huge blurred boulder (u30_camp_map_on_phone.jpg, lower left), a prop stretched far past its own pixels.
- CITY ONE's surface, for the coordinator: map names still show through the phone's glass sideways (s30, 'ANARCH...' behind the play key; HUNT ONE #17 named it).

## THE GATE
gates/one_game_no_floating_strip_gate.js (in the suite as ONE GAME, NO FLOATING STRIP), a leg per fix a machine can see.
