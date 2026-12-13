# SWEEP FIVE: THE FIRST TEN MINUTES, AND SAVE AND LOAD (12/13/26)

Ask row 1138. Paolo 12/13: 'I need you to do a full sweep of all this AI slop that is annoying me and pissing me off.' 'the whole
enchilada of the game.' The second votes (9/23): nothing is forced and nothing happens in the first second; the first sixty seconds are
a game. My area: the title and loading screens, NEW GAME, the crew and valley setup, the difficulty picks, the barber, the first town
and its first tips, the first trip on the map, the first fight, SAVE and CONTINUE.

## IN PLAIN WORDS

I played the opening five times on a phone held upright (390 x 844) and twice on its side (844 x 390): two new games all the way to
the first fight and past it, one with the hardest picks (THE LONE WOLF, OUTLIVED IT, BARE SHELVES, SHOW THE TOWNS, hints off), every
one of the fifteen origins picked on the setup screen both ways, and two saves closed and brought back with CONTINUE.

The worst three:
1. After you pick your crew, BEGIN makes you wait 40 to 60 seconds. It is waiting for a painting of the far-off city that a new game
   does not even show (you start inside a town). On this box the wait ran 39 s, 47 s and 62 s (the last one hit the 60-second timer).
2. Come back with CONTINUE and your men lose their helmets and vests on the map. The armour pictures land a moment after the map's
   first picture, and the map does not draw again until something moves.
3. Upright, the WAIT / BEGIN box sits on top of the loading line and the loading bar (the picks are 59 px taller than the room left).

## HOW I PLAYED (so nobody has to trust me)

- The demo served from main the way Pages serves it (tools/bohemia_serve_the_site.js), main 17c06f719 (BUILD 12/13k), in Playwright's
  Chromium, real touch taps at screen points, one long-lived browser driven a tap at a time (a small server in my scratch folder).
- Phones: 390 x 844 upright, 844 x 390 on its side, fresh storage per new game; CONTINUE in the same storage after the tab was closed
  (and once after a reload).
- Times are wall clock on this box (4 cores, no GPU, no throttle). They are not his iPhone's times (Safari runs a different engine);
  where a time depends on the engine I say so.
- Shots: records/target/sweep_five/ (u = upright, s = sideways, n2 = the second upright game, x = a crop).

## THE STEPS, TIMED (upright, first game)

| step | time | shot |
|---|---|---|
| page opens to NEW GAME pressable | 1.9 s | u01_title.jpg |
| NEW GAME to the setup screen | under 1 s | u02_after_new.jpg |
| setup screen to BEGIN lit (WAIT until then) | 39 s, 47 s, 62 s (three games) | u02_after_new.jpg |
| BEGIN to the barber | about 1 s | u09_begin_plus4.jpg |
| GO to the first town on the glass | 3 to 5 s (the tape, PLAY MOB) | u10_go_plus5.jpg |
| LEAVE to the map | about 4 s | u14_map_12s.jpg |
| the first trip (a tap on the map) to stopping | about 10 s | u17_travel_9s.jpg |
| ENGAGE to the fight's opening | about 4 s | u23_fight_started.jpg |
| the fight on AUTO at 2x (3 v 3, THE POT) | about 3 min 05 s | u26_spoils.jpg |
| CONTINUE pressed to the map | 26.5 s (the title waits on the load) | u30_continue_3s.jpg, u31_continue_in.jpg |

Sitting on the title is never wasted: the game loads behind it. Press NEW GAME after 55 s on the title and BEGIN is lit at once. A
stranger presses NEW GAME in two seconds, so he meets the whole wait on the setup screen.

## EVERY PROBLEM, WORST FIRST (how often he meets it x how bad)

| # | what | shot | where it lives | who |
|---|---|---|---|---|
| 1 | BEGIN waits 40 to 60 s for the far painting of the city (FINAL_LOOK says 'the painting', then 'the towns in the painting'; once the 60 s timer opened it). A new game opens in a town that covers the map (__FIRST_PLAY_IS_LIGHT__ already lets the people stream in behind it), so the painting is not part of the first look. The painter (vbCityCore) took 15 to 25 s a paint in this Chromium and 2.5 s in node on the same input, so the size of the wait depends on the browser; the wait itself is waste on any browser. | u02_after_new.jpg | slices/BOHEMIA_CITY_WORLD.html mapFinalLook | MINE |
| 2 | CONTINUE: his men lose their helmets and vests on the map (data intact: every man keeps his gear). The map draws on demand; its first picture after CONTINUE lands before the armour sheet and the head reads are in (BohemiaWear: 'the rest next frame'), and the map at rest asks for no next frame. A forced redraw puts every piece back. A new game hides it only because the idles are held for the first play. | x_armour_before_after_continue_crop.jpg, n2_after_continue.jpg, x_armour_back_on_a_redraw_crop.jpg | mapWearOn (CHARACTER's block in RUN's file) | MINE |
| 3 | Upright, the WAIT / BEGIN box covers the loading line and the loading bar on every origin (the picks end at y 741, the line and bar sit at 751 to 811, the box at 756 to 804). UI SEVENTEEN measured it over the HINTS keys on its own walk (its record s5, #7; HUNT ONE #20) and left it for the next lane with the door. | u02_after_new.jpg, u40_origin_lonewolf.jpg | the door's picks (slices/bohemia_ui_crashbox.js) | MINE |
| 4 | CONTINUE while the valley loads: 'the valley is still loading' in near-black ink on the night picture, and CONTINUE slides left when the line appears. UI SEVENTEEN fixed the ink in BUILD 12/13l (after my first pass); I re-check it on its build. | u30_continue_3s.jpg | the title | UI SEVENTEEN (re-check) |
| 5 | The first fight's door, ENGAGE / FALL BACK, is two fat buttons on the meet card, off the phone (rule 238). PATROL ONE's F2 handed the road events' and Wendell's cards; this card is the same kind. | u21_meet_card_settled.jpg | the meet card | HANDED: UI SEVENTEEN (cards onto the phone) |
| 6 | THE LONE WOLF starts with 0 rounds and the top bar shouts GUNS DRY in red from his first second, but he carries a longsword and a rondel dagger, no gun. A red alarm for a thing that is not happening (the second votes: nothing forced in the first second). | u43_town_wolf.jpg, s05_town.jpg | the top bar (slices/bohemia_ui_materials.js, the burn ledger's stops) | HANDED: UI SEVENTEEN (the top bar) |
| 7 | FULL SHELVES ('jobs pay 50% more') is picked by default. | u02_after_new.jpg | the door's picks | HANDED: ENDGAME ONE (the money) |
| 8 | The barber's figure is blurry next to the sharp face; on its side his feet touch the frame's bottom edge. | u09_begin_plus4.jpg, s04_barber.jpg | the barber | HANDED: EYES ONE (already on it) |
| 9 | THE WATER TRUCK says 'You're two drivers with a water tank' over 'YOU AND 2 MEN' (three people). | s02_setup.jpg (facts) | the origins' words | HANDED: the coordinator (WORDS) |

## CHECKED AND NOT A DEFECT

- NEW GAME SITS AT A DIFFERENT HEIGHT ON EACH TITLE PICTURE (the coordinator's #5): measured, upright from 24% to 80% of the screen
  height, on its side the left or the right column, and the picture changes every 40 s. That is his own ruling: rule 357 (11/3,
  LOCKED: 'wherever you place all the text... it feels like it was meant to be placed there by what's going on in the background') and
  rule 358(b) freezes the menu, the four words and how the feeds roll ('any other change waits for his word'). Not changed. If he wants
  one place, it is one line (placeWords keeps the first feed's place), and it is his word to give.
- THE SAVE ROUND TRIP, by data and by eye: day and clock (DAY 1 15:23), batteries (321, with the purse's three entries), the crew (3,
  names, levels, xp, every piece of gear), followers (60), supplies, the bag, the main quest, the bosses' ledger (THE POT's verb), the
  fog (1,102 cells seen) and the spot on the map, all the same after the tab was closed and CONTINUE pressed, and again after a reload.
  Only the drawing of the armour was lost (#2).
- Every one of the fifteen origins on its side: the facts box fits, no name cut, nothing over the loading row.
- The barber's 'who are you?' is the player naming himself, not rule 627's crowd question.
- The town's arrival card (the town's name and its keeper's line on black, the town drawn in after) is the arrival, by design.
- Desi's town tip comes after 3 s, once; the map tip after a quiet spell, once; HINTS OFF silences both.
- The first fight teaches on its own glass (Desi: 'Drag a man to where you want him.', 'Tap a chalk tile, then tap it again. He walks.').

## LANES NOW (not touched; their systems)

UI SEVENTEEN (the title's two lines sideways, settings, cards onto the phone), EYES ONE (the barber's figure), ENDGAME ONE (the money
and the difficulty's pay), STORE THREE, SWEEP TWO, SWEEP THREE, SWEEP FOUR, SOUND SWEEP ONE, MAP TWO, FIGHT SCREEN SEVENTEEN, COMBAT
FIFTEEN, BOSSES TEN, WILD ONE, HOME BASE THIRTEEN and FOURTEEN, PATROL ONE, LEDGER ONE, PRICES ONE.

## THE FIXES

(filled as each build ships, worst first, with before and after shots)

[bb Battle Brothers' new campaign screen starts the world the moment you press Start and shows a plain loading screen for a few
seconds; it never makes you wait for a part of the world you are not looking at]
[analog horror: the wait is the camera's own readout; it should be short enough that the feed is the mood, not the waiting room]
