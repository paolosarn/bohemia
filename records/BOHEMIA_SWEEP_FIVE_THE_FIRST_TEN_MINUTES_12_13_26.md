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
| 4 | CONTINUE while the valley loads: 'the valley is still loading' in near-black ink on the night picture, and CONTINUE slides left when the line appears. UI SEVENTEEN fixed the ink in BUILD 12/13l (after my first pass); I re-check it on its build. | u30_continue_3s.jpg | the title | FIXED by UI SEVENTEEN (BUILD 12/13l), re-checked: after_continue_wait_line.jpg |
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

## THE FIXES (BUILD 12/13v - BEGIN AT ONCE, THE MEN KEEP THEIR ARMOUR)

#4 (CONTINUE's waiting line) was fixed by UI SEVENTEEN's BUILD 12/13l while this lane played; re-checked on it: 'the valley is still
loading' reads in bone under CONTINUE, centred, nothing slides (after_continue_wait_line.jpg). Not touched here.

### FIX 1: BEGIN AT ONCE (#1)
- WHERE: slices/BOHEMIA_CITY_WORLD.html mapFinalLook, block __A_NEW_GAME_DOES_NOT_WAIT_FOR_THE_FAR_PAINTING__.
- WHAT: a new game with nothing to CONTINUE (mapStranger: no save on the phone; a NEW GAME over a save reloads with the save put
  aside, so it counts too), fog on (the demo: the game opens in a town, startInTown), still held for first play: the final look asks
  for the painting and does not wait on it. The land past the city still comes first. A phone with a save keeps the wait, because
  CONTINUE opens on the map (rule 174(b)). window.__PAINTING_BEFORE_BEGIN is the old way.
- AND THE RUSHED PLAYER (screen law 15): measured, a player who leaves his first town before the painting lands (about 35 s into the
  page on this box) met the land's bare brown blur with no city on it (before_tape_bare_ground_if_rushed.jpg). Now, only on a start that
  skipped the wait, the map's own tape covers the whole glass until the painting lands (him, his men and the names over it, as the fog
  always draws them), and the ground comes in whole in the frame it lands (__THE_GROUND_DEVELOPS_UNDER_THE_TAPE__, fogDraw):
  after_tape_while_painting.jpg, after_tape_ground_landed.jpg.
- BEFORE / AFTER: NEW GAME to BEGIN lit 39, 47, 62 s -> 1.7 to 2.6 s (five runs); BEGIN to the barber about 4 s; GO to the first town's
  LEAVE 5.9 to 6.1 s (after_begin_lit_2s.jpg, after_first_town.jpg).
- NOT FIXED, ROUTED (PLUMBER, CITY ONE): the painter itself. vbCityCore takes 15 to 30 s a paint in this Chromium and 2.5 s in node on
  the same input; a CPU profile puts 12 s in the garbage collector and an allocation profile 4.7 GB a paint (numbers boxed: the function
  runs unoptimized); V8's --no-maglev alone takes it to 12 s. CONTINUE still waits for it (26 to 36 s here), as rule 174(b) asks. His
  iPhone runs Safari's engine, so his numbers are not these; his laptop's Chrome is.

### FIX 2: THE MEN KEEP THEIR ARMOUR AFTER CONTINUE (#2)
- WHERE: slices/BOHEMIA_CITY_WORLD.html mapWearOn (CHARACTER's block in RUN's file), __THE_ARMOUR_COMES_BACK_WITH_HIM__.
- WHAT: a man with a piece on who could not be dressed this draw (the wear sheet not in, his head not read yet) asks for one more draw
  on the next frame, five a second at most, only while it keeps failing; a man whose piece never draws in a minute is let go.
  window.__WEAR_NO_RETRY is the old way.
- BEFORE / AFTER: the gate's own planted run (the old way): all three men's last picture bare; this build: all three dressed (hard
  hat and vest). Before: x_armour_before_after_continue_crop.jpg (left as he left, right after CONTINUE).

### FIX 3: NOTHING UNDER BEGIN (#3)
- WHERE: slices/bohemia_ui_crashbox.js fitDoor (the door's picks; UI's file, the frozen title menu not touched).
- WHAT: while the load is on the glass the door measures itself and steps the picks down until nothing the box overlaps reaches under
  it: keys 44 -> 38 -> 34 -> 30 (the receipt line away) -> 30 with the big name letters off the door -> 26 -> the bar away (the box's
  own WAIT says it). An origin's plate never goes under 38 (three lines of THE CREW THAT IS LEFT at 11 px).
- BEFORE / AFTER: 390 x 844 the box over the load's line and bar (u02_after_new.jpg) -> clear at 34 px keys (after_fit_390x844.jpg);
  390 x 664 (Safari with its bars) the box over the HINTS keys -> clear (after_fit_390x664.jpg); on its side unchanged and clear
  (after_fit_844x390.jpg).
- SEEN, NOT MINE: at 667 x 375 (a small phone on its side) THE CREW THAT IS LEFT is cut on its plate at the untouched size (the door's
  sideways grid, UI).

### THE GATE: THE FIRST TEN MINUTES (gates/the_first_ten_minutes_gate.js, registered), 12/0
B0 PLANTED the painting wait comes back with the flag; B1 NEW GAME to BEGIN inside 15 s (1.7 to 2.6 s); N1 nothing under the box at
390 x 844, 390 x 664, 844 x 390; N2 every origin's name whole; T1 GO to the first town inside 15 s; P1 the tape over a missing painting;
S1 CONTINUE keeps every field (the day and hour, the batteries' ledger, every man's name, level, xp and gear, followers, supplies, the
bag, the main quest, the bosses' ledger, every fog cell he had seen, his spot); A1 every man dressed after CONTINUE (SWEEP5_PLANT_WEAR=1
goes red: all three bare); X nothing threw. Not a leg, on purpose: 'NEW GAME never moves' (his rules 357 and 358).

### THE PRE-PUSH PASS (the gates that read the files in this diff; VAMILY rule 13(a))
| gate | this build | main's own files (served from an overlay) |
|---|---|---|
| THE FIRST TEN MINUTES (new) | 12/0 (planted wear run red as it must be) | - |
| DEMO BUILD | 25/0 | - |
| PAGES PUBLISH | 31/0 | - |
| ONLY THE FINAL LOOK | 10/0 after F2 RE-AIMED (red on main: 'a person on the glass' read 12 s after GO while the first town covers the resting map; title to GO now 7.0 s) | F2 red |
| FIRST PLAY IS LIGHT | 4/3 (P2 files, P5 gang and idle sheets in 30 s, P6 a computer's bytes) | 1/6 (the same three, plus P1 28.7 MB, P4, P7) |
| THE LOADING MENU IS FROZEN | 10/0 | - |
| THE FRONT DOOR | 7/0 after D1 RE-AIMED (44 px thumb of 10/2 -> the house's small key 26, rule 607 and UI SIXTEEN's THE KEY) | - |
| THE FRONT SCREEN, JUST THE FONT | 40/2 after J7 RE-AIMED the same way (its plant made to out-rank the fit); the 2 are J4, on the QUARANTINE | 39/3 (J4 x2, J5) |
| THE START SCREEN | 10/2: T9 (NEW GAME over a save is three taps since the keep-aside rule; the gate taps twice) red on main too; T2 (the title's menu over where BEGIN stands) changes with the feed the title rolls, by rule 357 | 11/1 (T9) |
| THE DOOR WAITS | 10/0 | - |
| THE SCREEN HOLDS THE LOADING | 27/0 | - |
| A FRESH PHONE SEES THE DOOR | 9/0 | - |
| THEY MEND ON THE MARCH | 14/0 | - |
| THE SAVE COMES BACK THE SAME | 26/0 | - |
| EVERY BUTTON ON THE PHONE | 22/0 | - |
| STOP AND COME BACK | 19/6: its own server serves slices/ only, so engine/ 404s and the map throws ('BohemiaMoneyWords is not defined'); the harness, not the build (tools/bohemia_serve_the_site.js names this class) | - |
| THE CAMERA FEEDS | see below | - |

### SEEN WHILE FIXING (not mine, routed)
- After CONTINUE on a spot he has barely walked from, the fog's tape (WORLD TWO's his map fogDraw) cuts across his men's chests at
  the opening zoom, their heads in the static; on a fresh start the same men stand whole over it. Seen on two CONTINUEs; the shot
  was not kept. To see it: a new game, LEAVE the first town without walking, reload, CONTINUE. -> MAP TWO.

[bb Battle Brothers' new campaign screen starts the world the moment you press Start and shows a plain loading screen for a few
seconds; it never makes you wait for a part of the world you are not looking at]
[analog horror: the wait is the camera's own readout; it should be short enough that the feed is the mood, not the waiting room]
