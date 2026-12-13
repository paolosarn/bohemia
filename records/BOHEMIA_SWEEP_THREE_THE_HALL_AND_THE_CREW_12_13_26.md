# SWEEP THREE: THE HALL AND THE CREW (12/13/26)

Ask row 1138 (Paolo 12/13: 'I need you to do a full sweep of all this AI slop that is annoying me and pissing me off. Bro, I tell you so
often what's annoying, what's not working now, what's ugly, and you don't give a shit.' And: 'when I mean full sweep, the whole enchilada
of the game.'). My area: THE HIRE HALL, THE CREW SCREEN, A MAN'S SHEET, THE BAG AND STASH, THE PERK TREE, EQUIPPING AND THE DOG ON THE BELT.

## IN PLAIN WORDS

I played your crew screens the way you do: a new game (3 men), then your late game (day 52, 40,000 batteries, 12 men, the stash 34 of 36,
two dogs). I hired two men at the Church's hall with real taps, opened every man's sheet, took gear on and off, put a dog on a belt, moved a
man from FRONT to BACK with my finger, picked perks with one tap and with a double tap, sorted the stash, and let a man go.

I found 17 things wrong. The worst five you would hit every time you open the crew screen:
1. Tap any weapon and a big cream paper card pops up over your man. It covers him and his slots, and it looks like another game.
2. The line that says what a piece does (and "tap it again to put it on") is faint grey on sand, cut off after three lines, and it sits on
   top of another line. On its side the line is cut by the bottom of the screen.
3. DISMISS, and its PAY / NOTHING / KEEP HIM, are fat buttons on the screen, not on the phone.
4. On INVENTORY your man stands in a crowd of the camp's people, all the same size, so you can't tell which one is him.
5. "LEVEL 9 10 BATTERIES A NIGHT": his level and his pay run together. On the phone it wraps and pushes ARMOUR and SORT under DONE.

## HOW I PLAYED (so nobody has to trust me)

- THE BUILD: main 17c06f719 (BUILD 12/13k on the demo), served from the repo the way the site serves it (tools/bohemia_drive_the_demo.js,
  the demo, comments as in the repo). The live host is blocked from this box.
- THE PHONE: 390 x 844 upright and 844 x 390 on its side (the same game turned), touch, real finger taps at screen points through
  Playwright; a drag is a real touch start, eight moves and a touch end. A small 'thumb' server in this session's scratch kept one game
  alive between steps (not in the repo).
- THE NEW GAME: NEW GAME through the title (the driver's real tap), the Night Shift crew (YOU, DESI, RAUL), day 1, 290 batteries.
- THE HALL: Church, tapped on the map, the posts tapped in town. Hired SHANE HARGROVE (20) and EVERETT CORDOVA (24) with real taps on
  HIRE; 290 -> 270 -> 246.
- HIS LATE GAME, SET UP, NOT PLAYED: day 52 and 40,000 batteries through the map's own functions (DAY.day, loopSettleBats, saveNow, as
  ENDGAME ONE's day-52 tool does); seven more men written into the hired list at levels 8 and 9 (12 in the company); 28 pieces put in the
  stash with the game's own item maker (BohemiaRoster.itemOf) and two dogs with the kennel's own icon and numbers: STASH 34/36. Then every
  press after that was a real tap.
- Pictures: records/target/sweep_three/ (n = upright, s = on its side, z = a close-up at the phone's 3x pixels; a = after a fix).

## THE LIST, RANKED (how often he meets it x how much it annoys)

| # | what is wrong | how often | law broken | shot | where it lives | who |
|---|---|---|---|---|---|---|
| 1 | TAP A WEAPON AND A CREAM PAPER CARD POPS OVER HIS MAN. Every tap on a weapon on the crew screen, the stash or his MAIN HAND slot, the compare tap and the wear tap, opens the 'pawn ticket' card (TWO-HANDED, HITS, REACHES, STAFF CANNOT CARRY IT, MORE). It covers his figure and his slots, it is paper and brown ink in a VHS game, and it pops up. The shop already stood it down (rule 583); the crew screen never did. The held finger already shows the same facts on the dark hover card. | every weapon he looks at | screen laws 3, 8, 16 | n37_claymore_on.jpg, n37z_claymore.jpg | slices/BOHEMIA_ROSTER_SCREEN.html (a weapon on this screen answers with the screen's own compare); slices/bohemia_ui_weapon_card.js | MINE |
| 2 | THE COMPARE LINE CANNOT BE READ. Under his slots the screen says what a piece is and what he wears there ('NOSE-GUARD RIOT HELMET holds 105... YOUR HEAD: surplus hard hat... TAP IT AGAIN TO PUT IT ON'). Upright it is small grey letters on bright sand and the camp's people, no backing; it is cut at three lines ('...the first swap a turn is free). 20' and the rest is gone); the stash's 'More room: a hand cart...' line sits right under it in fainter grey (re-measured: they touch, they do not overlap; the first pass called it an overlap). On its side it has a box, but the box hangs 19 px off the bottom of the glass, its second line cut in half. | every tap on a piece or a slot | screen laws 3, 12 (data over a VHS backing that reads) | n24_helmet_tap1.jpg (and the crop in the record's s2), n39z_said.jpg, s01z_left.jpg | slices/BOHEMIA_ROSTER_SCREEN.html #said, #baggrow | MINE |
| 3 | DISMISS IS OFF THE PHONE. On every hired man's card a fat white DISMISS sits on the glass at the top right; pressed, PAY 1 BATTERY / NOTHING / KEEP HIM are three more fat buttons there, and the man's name is cut to 'EVERETT CORDO...'. The phone already carries STATS, INVENTORY, ALL, WEAPONS, ARMOUR, SORT and DONE for this screen. | every hired man he opens | screen law 1 (rule 238) | n04_desi.jpg, n33_dismiss_ask.jpg | slices/BOHEMIA_ROSTER_SCREEN.html (#dismiss, .ask), slices/bohemia_phone.js (the crew page) | MINE |
| 4 | HIS MAN IS LOST IN A CROWD. On INVENTORY his figure stands in the middle of the camp, and the camp's people stand right there with him at the same size: with 12 men four or five figures overlap his, so 'which one is him' has no answer. | every INVENTORY with a company | screen law 3 (clean), rule 624 (clean) | n21_crew_late.jpg, n21z_doll.jpg | slices/BOHEMIA_ROSTER_SCREEN.html, slices/bohemia_crew_camp.js | MINE |
| 5 | LEVEL AND PAY RUN TOGETHER. 'ROAD KNIGHT LEVEL 9 10 BATTERIES A NIGHT' reads LEVEL 910 (the screen's two spaces are folded to one). On the phone the line wraps to two and pushes ARMOUR and SORT 5 px under DONE. | every hired man | cut text; rule 238(b) (the phone never grows, its pieces get smaller) | n28_ramon.jpg, n28z_phone.jpg | slices/BOHEMIA_ROSTER_SCREEN.html (.sub), slices/bohemia_phone.js | MINE |
| 6 | THE BOHEMIAN LETTERS VANISH. Each stat's first letter (B O H E M I A N, rule 615) is gold, and on the camp's light ground it is gone: the stats read LK, FF, P, ND, RK, NI, VD, RV. Worst on its side. | every STATS | rule 615; screen law 12 (reads in the sun) | n22z_stats.jpg, s02_stats_side.jpg | the crew screen's stat rows (engine/bohemia_stats.js .bst-ab, styled per screen) | MINE |
| 7 | 'YOU's bag is empty', 'YOU's off hand is empty'. His own man is called YOU's. | every tap on his own empty slot | words | n39z_said.jpg | slices/BOHEMIA_ROSTER_SCREEN.html tapSlot | MINE |
| 8 | 'BAGSPARE'. The picked BAG slot prints its label and '+ SPARE' on top of each other. | every bag slot he taps | cut text | n39z_said.jpg | slices/BOHEMIA_ROSTER_SCREEN.html (.gslot.pick) | MINE |
| 9 | THE DOG GOES ON IN ONE TAP. Every other piece in the stash is tap to compare, tap again to wear; a dog goes onto whoever is picked on the first tap, so a stray tap moves the dog. One action, two ways (rule 626(d): the double tap does the main action, newer than 519(b)'s one tap). | each dog he moves | rule 626(d) | n26_dog_one_tap.jpg | slices/BOHEMIA_ROSTER_SCREEN.html tapItem | MINE |
| 10 | THE FIGURE WEARS SOMETHING ELSE. A new game's YOU: his HEAD slot is a yellow hard hat and his OFF HAND a red car door; the figure between them wears an olive army helmet and holds a teal spiked board. One thing, two looks. | every new game | screen law 15; one thing, two looks | n06z_top.jpg, n06z_fig.jpg | the body's wear art (engine/bohemia_wear.js, the fight's looks) | MINE to name; the art to the coordinator |
| 11 | THE PHONE'S TWO TABS: on is gold, off is white, off with a perk waiting is dark with gold letters; the tab he is NOT on is the brightest. | every crew open | one look | n01z_phone.jpg, n28z_phone.jpg | slices/bohemia_phone.js (crew page) | UI SEVENTEEN shipped the crew page's tabs in the tape after this pass (20f84722d); re-checked after the rebase |
| 12 | '3 / 20 12 IN A FIGHT': the company count and the fight count read as one run of numbers on the phone. | every crew open | cut text | n01z_phone.jpg | slices/BOHEMIA_ROSTER_SCREEN.html (#title), the phone reads it | MINE |
| 13 | THE HALL: BEST FOR THE PRICE puts the men he already hired at the top (SHANE, HIRED, first). | each hall visit | - | n13_hall_price.jpg | slices/BOHEMIA_SETTLEMENT_SCREEN.html hallSorted | MINE (the hall's list) |
| 14 | THE HALL: the sort tap changes the keeper's line from two lines to three and every man moves 18 px. | each sort tap | no jump | n12_hall_hire2.jpg, n13_hall_price.jpg | slices/BOHEMIA_SETTLEMENT_SCREEN.html | MINE (the hall's list) |
| 15 | A starred stat says its name twice: 'MRK ** 34 MARKSMANSHIP'. | every STATS | one thing, one name | n01z_top.jpg | engine/bohemia_stats.js (name:'starred') | listed only: STATS ONE chose it (rule 615) |
| 16 | A new game's empty stash says nothing: its line 'The stash is empty...' is drawn 0 px tall; only 'More room...' shows. | a new game | - | n06_crew_reopen.jpg | slices/BOHEMIA_ROSTER_SCREEN.html #bag .none | MINE |
| 17 | The perk tree drew at 22 px on the first open of a new game and grew to 30 px after the first perk was taken (every square moved). Not seen again on later opens. | once a session | no jump | n01_crew_open_up.jpg, n03_perk_tap2.jpg | slices/bohemia_perk_tree.js fit | MINE (needs a clean repro) |

## CHECKED AND WORKING (seen, so nobody re-checks them)
- HIRE is one tap and the money moves (290 -> 270); a second hire moves no row (HUNT ONE's fix holds); the hired man stays, dimmed.
- The hall's eight read BLK OFF HP END / MRK INI AVD NRV (BOHEMIAN across two lines); the hall list scrolls under a fixed sort bar.
- A perk: one tap shows its card IN THE PHONE with TAKE IT; a second tap, or a fast double tap, takes it. The tree holds still after.
- A man dragged by a finger from FRONT to an empty BACK slot moves; every slot keeps its box (ROSTER TWO's gate).
- Tap a slot: the stash cuts to what fits, TAKE OFF first; tap a piece, tap again: it goes on and the old piece goes to the stash's end.
- A two-hander takes both hands and the car door goes to the stash; the OFF HAND says BOTH HANDS.
- A held finger on a piece shows the dark hover card (CLAYMORE, MAIN HAND, NOW PISTOL, CHANGE +38, BLOCK -15...): readable.
- SORT sorts. A full stash refuses TAKE OFF and TOMAS says 'Bag's full. At camp, a hand cart holds twelve more. 100 batteries.' with his face.
- DISMISS works: NOTHING lets Everett go, his pipe and jacket back in the stash.

## NOT REPORTED (my harness, not the game)
- Seven of the men I wrote into the hired list by hand changed surnames on every open (RAMON DORSEY, then RAMON ADEYEMI). They came from my
  list, not a hall; the two men hired with real taps never changed. Not a finding.
- My first two dogs had no icon because I built them without one; with the kennel's own icon they draw right.

## HANDED (in other lanes' systems)
- THE HALL HAS NO PHONE and its own X (screen law 16): SWEEP TWO / UI SEVENTEEN (already PATROL ONE N4, the coordinator's #1).
- THE HALL OPENS WITH DESI'S 'Not yet. At 250 followers...' over the keeper, and 'Hire at a town hall.' inside the hall: SWEEP TWO (the
  coordinator's #9). It also moves every row 18 px when the keeper's line replaces it on the first hire.
- The crew screen's see-through over a busy camp (the perk rows and stats faint): UI SEVENTEEN (the coordinator's #4). My #2 and #6 are the
  two spots on this screen where the words vanish; I fix those two only.

## THE FIXES (each with a before and an after shot; all upright AND on its side unless it says otherwise)

| # | build | what changed | before | after | gate leg |
|---|---|---|---|---|---|
| 1 | 12/13p (ba47feb49) | a tap on a weapon on the crew screen (stash, MAIN HAND) never pops the paper card: the screen draws its own one compare (data-own-compare, as the shop since rule 583); the weapon's blows (rule 397) ride on the held finger's dark card | n37_claymore_on.jpg | a03_weapon_on.jpg (no card, the line says what happened) | THE CREW SCREEN READS R1 |
| 2 | 12/13p | the one line stands on THE STANDARD's tape ghost in the camera's edged letters; a long line reaches down over the stash's how-it-grows line (hidden while it speaks), never over a piece; the stash never moves; on its side it lifts back onto the glass; tighter lines, never letters under 11 px | n24_helmet_tap1.jpg, n39z_said.jpg, s01z_left.jpg | a02z_said.jpg, a04z_bag_slot.jpg ('...20 in the stash fit.' whole), a06_side_compare.jpg | R2, R3 |
| 3 | 12/13u (a22363b72) | DISMISS is a key on the phone (his STATS page's row); pressed, the phone's row is the question alone (PAY 51 / NOTHING / KEEP HIM, two rows, nothing clipped under DONE); the line asks 'LET RAMON GO?' with his days and the payoff; the card on the glass carries no button | n04_desi.jpg, n33_dismiss_ask.jpg | a10_stats_dismiss_on_phone.jpg, a12z_phone_ask.jpg, a11_dismiss_ask_on_phone.jpg (the line) | R10 |
| 4 | 12/13u | his figure on INVENTORY stands alone: a man of the camp whose drawing would lie over it steps out of the picture while the sheet is up | n21z_doll.jpg | a13z_doll.jpg | R11 |
| 5 | 12/13p, 12/13u | 'ROAD KNIGHT · LEVEL 9 · 10 BATTERIES A NIGHT' on his card; the phone reads 'ROAD KNIGHT · LEVEL 9', one line; the phone's three key rows fit their box (29 px rows; ARMOUR and SORT were clipped 1 px under DONE) | n28_ramon.jpg, n28z_phone.jpg | a10_stats_dismiss_on_phone.jpg, a14z_phone_hired.jpg, a15z_phone_rows.jpg | R6 |
| 6 | 12/13p | the BOHEMIAN letters and the stars wear the black edge | n22z_stats.jpg, s02_stats_side.jpg | a05z_stats.jpg | R8 |
| 7 | 12/13p | 'Your bag is empty', 'You carry no gun that loads' | n39z_said.jpg | a04z_bag_slot.jpg | R4 |
| 8 | 12/13p | a picked BAG slot keeps BAG and + SPARE apart (the RAISE button's .pick rule dressed it: now button.pick, in the screen and in bohemia_ui_materials.js) | n39z_said.jpg | a04z_bag_slot.jpg | R5 |
| 12 | 12/13p | '12 / 20 · 12 IN A FIGHT' on the title and the phone | n01z_phone.jpg | a12z_phone_ask.jpg | R7 |
| 14 | 12/13v | the hall's sort tap keeps the keeper's line (never re-rolled), so the sort bar and every man stay put | n12_hall_hire2.jpg -> n13_hall_price.jpg (18 px) | h02_hall_after_sort.jpg (measured 207, 314, 421, 528 before and after) | A HIRE KEEPS HIS PLACE H6 |
| 11 | - | the phone's tabs: UI SEVENTEEN's 12/13l put them on the tape (on gold, off the dark key); seen after the rebase | n01z_phone.jpg | a14z_phone_hired.jpg | (UI SEVENTEEN's) |

Gates: THE CREW SCREEN READS (new, registered) 21/0 upright and sideways, --plant 18 red; A HIRE KEEPS HIS PLACE 13/0 with H6 (red on the old
hall code, 2 of 2); re-aimed to the newer screens: THE TOWN'S PART E17 (the dot; quarantined), THE COMPANY SCREEN, BATTLE BROTHERS SIMPLE
(DISMISS on STATS: +1 tap in its path budget, back to INVENTORY for its swipe: 50/2, the same two STATS-budget reds as untouched main), ONE
COMPANY, A MAN LET GO IS GONE (quarantined). Green with each build: THE CREW SCREEN SHOWS FACES 40/0, ROSTER SCREEN 15/0, EVERY BUTTON ON THE
PHONE 22/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0. Main's own reds, measured on untouched main: THE CREW SCREEN READS THE STASH 22/1 (its
44 px floor against ROSTER TWO's 38 px tiles), CLIMBING (a throw at its line 59).

## ROUTED (what is left, and why)

- #9 THE DOG GOES ON IN ONE TAP: not changed. Rule 519(b) chose one tap for a dog on purpose (Battle Brothers' way) and three DOGS gates
  (ONE DOG IS ONE ITEM, THE ONE DOG, EVERY DOG HE BUYS) press it once; rule 626(d) (12/12) says a double tap does the main action. Newest
  date wins, but it is his to say whether a dog should go on like every other piece: the coordinator.
- #10 THE FIGURE WEARS SOMETHING ELSE (an olive army helmet for the yellow hard hat, a teal spiked board for the red car door): the body's
  wear art for the new crew's surplus pieces; an art job (the coordinator: CHARACTER / COOK).
- #13 THE HALL'S PRICE SORT PUTS HIRED MEN FIRST: not changed; sinking them on a sort tap and keeping them in place on a hire (HUNT ONE's
  rule) needs the hall to remember its shown order; small, next round.
- #15 a starred stat says its name twice (MRK ** 34 MARKSMANSHIP): STATS ONE's choice under rule 615; the coordinator.
- #16 a new game's empty stash says nothing (its line drawn 0 px tall): next round.
- #17 the perk tree at 22 px on a new game's first open: not seen again on a second new game (30 px from the first open); not fixed.
- #18 NEW, found on screen law 17 (his laptop, 1920 x 1080): the crew screen keeps a phone's sizes up top (slots 60 px, the stash's 44 px
  cells, the eight's 11 px rows) and leaves the bottom half bare sand (a16_laptop_inventory.jpg, a17_laptop_stats.jpg); the crew screen's
  widescreen layout is its own build: the coordinator (ROSTER).

[bb Battle Brothers' character screen: the man stands alone on his paper doll, the item's tooltip is the one compare, right click equips anything, the dismiss is a button on the screen's own frame]
[analog horror: the crew screen is a camcorder's playback paused on your men at the fire; its words sit on the tape's dark band, never on the sand]
