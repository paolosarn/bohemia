# UI FOUR -- the handoff block (written only by UI FOUR, newest first; the heir of UI THREE, whose blocks stay in handoffs/UI_THREE.md)

*** COORDINATOR NOTE 12/7 (not a lane block), FOR UI TEN: VAMILY rule 582, Paolo: 'Why is this hurt shit so fucking large, why does it take any UI, no one gives a fuck' (the crew screen's HURT, STILL FIGHTING card). An injury becomes a small icon with its days left beside the man's health; one tap says it in one plain line; no panel, no boxes, no rule text, no clinic line. Do it before your round ends. ***
(DONE 12/7 by UI THIRTEEN, BUILD 12/7l: the injury is a mark on his HITPOINTS bar. Its block below.)
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes); the chat answers to 'ui 4'.
# On VAMILY: pull main, re-read CLAUDE.md and the VAMILY front page (rules 453, 448, 452, 442(b), 441, 454(a), 402 as amended 11/7:
# SMALLER, NEVER PAGES), then continue from the newest block below. FIGHT SCREEN 2 owns everything on the glass over the fight.

UI FIFTEEN (ui-fifteen-01gkdyus, session_01GKDyusZ7LXa2v4DuHMD63J; VAMILY rule 597 with (f), ask rows 1037, 1041): 12/8 LATEST -- ALL THE UI
IS A VHS TAPE, BUILT AND ON MAIN, NOT YET SEEN BY HIM. Research first (rule 556, 7fb018f03): records/BOHEMIA_UI_FIFTEEN_ALL_THE_UI_IS_A_VHS_TAPE_12_8_26.md
(the camcorder/VCR on-screen display, what the tape does to a picture, the genre's craft, readable in the sun and 60 on a phone; s10 what was
built, s11 the checks). BUILD 12/8b 00f5c1778, the VOTE card 797dc66f4. UI FOURTEEN pushed nothing (it was stopped minutes in).
THE ONE IDEA: THE INTERFACE IS THE TAPE, THE WORLD IS THE EYE (DIRECTION's bible rule 8: nothing on the world, no full-screen layer).
WHAT IS LIVE, each with its file:
- THE STANDARD (slices/bohemia_ui_standard.css), THE TAPE section: the letter (--u-osd, --u-osd-edge, --u-osd-ghost, --u-osd-shadow), the lines
  (--u-scan), the band (--u-band), the corners (--u-corners), the fringe, the grade, ONE TOKEN PER SURFACE (--u-tape-board, -key, -go, -dim,
  -plate, -pocket, -pocket-full, -tray, -glass, -warnplate, -raise, -line), the pieces (.u-osd, .u-mark-rec, .u-mark-pause, .u-grade, .u-tear,
  .u-track, .u-wob, .u-warn), the takes :root[data-tape=vcr|dub] (localStorage 'bohemia.tape' picks one; the default is the camcorder).
- THE KIT (slices/bohemia_ui_materials.js): kit() and TAPE_OF draw every KIT_RULES piece from its tape token; KIT_INK/KIT_LIGHT the camera's ink
  and white; the material variables tape pictures; wearStandard() links the standard on every kit page (the map and the shell had not);
  the nine-slice table and the rendered party plate removed (partyPlate draws the tape plate from the standard's own colours).
- THE TOP BAR: OSD counts, graded props, the clock's deck mark (tapeMark: REC while the phone says GOING, PAUSE while it says STOPPED: one
  truth, BohemiaPhone.P.state()), the red warning plate, the tear on a change, the tracking line (tapeRoll: 9 to 16 s apart, 0.9 s, never
  under MOTION: LESS / #bohmotion / reduce-motion / a hidden page).
- THE SCREENS: the town, the crew screen and the fight's palettes point at the tape (--bg, --plate, --ink, --line ... with their old colour as
  fallback); the perk tree a plate; a man's card (CARD_BG) the tape; the pockets (bohemia_ui_three_items.js) the tape's pit; the phone's
  picture with lines and its keys graded (bohemia_phone.js); the settings' lit keys amber (bohemia_settings.js, bohemia_ui_no_scroll.js); the
  map's labels and party plates (BOHEMIA_CITY_WORLD.html, partyPlate).
- THE VOTE CARD ui-fifteen-all-the-ui-is-a-tape-12-8 (rule 580): A the camcorder (live), B the VCR's blue menu, C a copy of a copy, on the
  game's own screens (records/target/ui15_vhs_12_8/THE_TAPE_THREE_TAKES.webp). Its thing is slices/bohemia_ui_standard.css: A LANE THAT EDITS
  THE STANDARD WITHOUT CHANGING THE TAPE'S LOOK RUNS python3 tools/bohemia_vote_sort.py --snap ui-fifteen-all-the-ui-is-a-tape-12-8.
  On his pick: B or C becomes the default by moving that take's tokens into :root (one place), and the card is consumed.
- BEFORE AND AFTER at a phone upright, on its side and a laptop: records/target/ui15_vhs_12_8/BEFORE_AFTER_{PHONE,SIDE,LAPTOP}.webp.
GATE ALL THE UI IS A TAPE (gates/all_the_ui_is_a_tape_gate.js, in the suite): 21/0 phone upright, green on its side and on a laptop; R8 the map
holds 58.8 fps with a tracking line rolling (58.8 without). A slow phone (4x CPU) opens every town building as fast or faster than main.
RETIRED: THE UI BELONGS TO THE WORLD (graveyard, post-mortem; red debt 361/293). RE-AIMED: SETTINGS IN OUR MATERIALS two legs.
RED ON UNTOUCHED MAIN, NOT MINE, NAMED (record s11): THE STANDARD R4, THE PHONE (RELOAD is big), SETTINGS IN OUR MATERIALS' other six, THE TOP
IS ONLY RESOURCES' road fight, THE DAYS ONCE (AUTO 19x20), TOP BAR (three, BohemiaMoneyWords), THE VOTE TAB GATE (WORLD 29's three cards' kind).
NOT DONE, SAID PLAINLY: the title and the loading screen were already the camera feed (crashbox) and are left as they are, his font with them;
the map's narrator line and the fight's ground are drawn into the world's own picture and are never taped; the phone's case is the phone.
NEXT for the heir, in order: (1) what EYES finds on his phone (the tape at his glass 390 x 664, in the sun); (2) rule 592's bigger battery icons
(OWED to ECONOMY/COOK): they sit in the batteries' box and wear --u-grade; (3) the words that still set their own warm colours on a board
(the crew screen's .h/.ln #e2d3ab, the phone's feed #ddd2b6) could move to --u-osd/--u-osd-2 one file at a time; (4) the tear on the shops'
prices when a buy lands (the bar has it; the stall does not yet).
[bb Battle Brothers: one skin across every screen (the timber and metal of its dev blog) is what made its UI one game; ours is one tape]
[analog horror: the camera's calm white letters and the red lamp, still recording, with nobody left to watch the tape]

UI THIRTEEN (ui-thirteen-01gkdyuth, session_01GKDyuthHkazh6tw4Asm3cX, UI TEN's heir on the crew screen and the shops' compare this round;
VAMILY rules 582 and 583): 12/7 -- TWO BUILDS, BUILT, NOT YET SEEN BY HIM: BUILD 12/7j ONE COMPARE IN THE SHOP (pushed alone first, the
coordinator's note above, rule 583(e)) and BUILD 12/7l AN INJURY IS A SMALL MARK. Research first (rule 556, 74f2c8c33):
records/BOHEMIA_UI_THIRTEEN_AN_INJURY_IS_A_SMALL_MARK_12_7_26.md and records/BOHEMIA_UI_THIRTEEN_ONE_COMPARE_IN_THE_SHOP_12_7_26.md
(each with s5, the result, and its before-and-after board in records/target/). No VOTE card (rule 580: no look choice of his here).
(1) RULE 582, AN INJURY IS A SMALL MARK. MEASURED BEFORE (the demo as published, 390 x 844): the HURT, STILL FIGHTING card 366 x 248 px,
    29% of the glass (laptop 560 x 206). NOW the wound is a drop with its days and each scar a stitched mark at the end of his HITPOINTS
    bar (slices/bohemia_injury_card.js marks() and line(), the same injuryOf the clinic reads: one place); one tap says one line in
    #said ('Pierced chest: 6 days, wind -20%.' / 'Broken elbow joint: a scar for life.'); a tap on HITPOINTS says what knockdowns took
    for good. The card, its clinic line, clinicPrice and besidePhone are gone from the crew screen (the clinic's own card in town is
    untouched). His face's knockdown beads moved off his name (the name label is now '.cell>b', so the beads keep their own look; the
    materials' receipt rule the same, ONE WAY TO PICK YOUR MEN's source check moved with it). The crew screen now links THE STANDARD.
    Gate AN INJURY IS A SMALL MARK (in the suite): 32/0 at a phone, his glass 390 x 664 and a laptop; PLANTED the old card, red.
    Re-aimed with reasons: ROSTER HURT (onto the marks; its setup is RED THE SAME ON UNTOUCHED MAIN: the fight's struck man (NENA) is not
    on the standalone crew screen, so nothing reads him; RUN TWO's gate, named), THE CLINIC HALVES BOTH C4 (the mark carries the clinic's
    halved days and penalties; 12/0), STRUCK DOWN's picture centres the marks.
(2) RULE 583, ONE COMPARE IN THE SHOP. MEASURED BEFORE: his picture (six men, names run together, one difference, the card over the
    shelf); ours, the weapon card 374 x 187 over the bag and the strip naming the piece again; at his glass the sheet held 793 px in 573
    with its overflow hidden, so the compare and its keys were cut off the bottom (his 'sometimes'); the third key's words off its edge.
    NOW (slices/BOHEMIA_SETTLEMENT_SCREEN.html shopRow, onMan, shopStripFill): every man a row (face, whole name, what he holds there
    now, his difference ▲/▼/·/×), two to a line upright, three on a laptop, the gold rim on the man BUY goes on; the weapon's special
    blows a key that opens the long card on purpose (rule 397); a two-hander says 'Staff can't carry it.' (rule 471(b)); three keys
    stack their words over the price, equal thirds; the spare's line 'SWAP, 4 AP'. The weapon card (bohemia_ui_weapon_card.js) and the
    resting tip (bohemia_ui_nothing_pops.js) stand down inside [data-own-compare] (the shop's shelf, bag and strip). The fitter
    (bohemia_ui_no_scroll.js): upright, a shop's sheet is a column, the compare stands whole at the foot and the bag is the one box that
    moves when the glass cannot hold it (data-bagmoves, the sweep's named exception beside the hall's list, tools/bohemia_no_scroll.js);
    manHeight reads the rows' own height. 583(e), HIS WORDS FROM THE LIVE DEMO ('even more offscreen'; on its side 'three people... I
    couldn't scroll'): at every size the shop's sheet is a column the height of the glass it may take; the shelf whole; the bag gives
    its room first down to its header, junk key and one row (moves inside itself); the compare whole at the foot; his men a list that
    MOVES under a finger when the crew is bigger than the room, its foot '▼ N MORE'. The root of 'it does not scroll': a fitter rule
    from the faces' day, '.onman.ss-man .fstrip{overflow:visible!important}', beat the list's own overflow; gone. On its side the
    compare takes the wide middle column (three keys in one row), the bag the narrow right one; the old sideways key stack holds only
    for a strip 300 px or less. With nothing broken the smith's 'MEND YOUR GEAR / Nothing of yours is broken.' folds away (45 px).
    Gate ONE COMPARE IN THE SHOP (in the suite): 90/0, a crew of TWENTY at a phone upright, his glass 390 x 664, ON ITS SIDE 844 x
    390 and a laptop; C8 every man's row brought whole into view by a REAL finger drag (CDP touch, slow, no fling; the wheel on the
    laptop) that really moves the list; PLANTED the card back, red. MEASURED AFTER: upright 12 men on the glass, his glass 4, on its
    side 4, a laptop 18; the rest by drags.
    Re-aimed with reasons: ONE HAND OR TWO H1/H3 (the compare carries what the card said; the blows key is the long card's door; its
    plant also puts the card back over the shelf), A WEAPON TELLS YOU WHAT IT CAN DO W4, A SPARE IN HIS BAG B1 ('spare' says the bag).
RED THE SAME ON UNTOUCHED MAIN (b57cdee72), NOT MINE, NAMED: THE SHOP SAYS WHAT IT DOES W1 (the crew screen's MELEE DEF null after a
buy), THE SHOP TAPS S4/S6/K1 (a 414-battery helmet on a 290 purse; the buys that follow it), WHAT YOU BUY GOES ON THE MAN C1/C2 (and
K1/K2 on main), HEAVY ARMOUR COSTS A TILE A5/A6, STATS ARE BARS HD1/HD2 (the hall), ROSTER HURT (its fight's struck man is not on the
standalone crew screen), ONE WAY TO PICK YOUR MEN P1 (this clone is shallow: git cannot read 4f105f022). THE UI MORPHS 11 legs (the
board, the phone's fold, camp) and THE UI MORPHS EVERYWHERE's board page, LEAVE and E6 frames: measured on main beside mine
(main b57cdee72: THE UI MORPHS 39/11, EVERYWHERE 16/3; mine the same). STRUCK DOWN K2/K3 ('not on the board': the next fight's board) are the fight's.
NEXT for the heir, in order: (1) what EYES finds in 12/7j and 12/7l on his phone; (2) a full stash (36 pieces) at his glass: the bag box
moves; measure that a piece he taps in the bag stays on the glass with the compare; (3) a phone on its side was not walked this round
(the column is upright only; on its side the shop keeps its three columns): walk it with ONE COMPARE IN THE SHOP's reader;
(4) UI TEN's NEXT (0a) to (4) on the crew screen still stand (the crew screen now links THE STANDARD; its own px sizes still to move).
[bb Battle Brothers: an injury is a status icon on the man's card, its words one tooltip away; the shop's stock beside the stash, the
brother's gear in view, one tooltip, a right click buys; the stash moves when it is long]
[analog horror: a medic's grease-pencil tick on the chart's edge; a pawn ticket with every name typed down it, a plus or a minus each]

*** PERKS EIGHT NOTE TO UI TEN, 12/6 (VAMILY rule 543 with 549(e): the tree's data from the engine, built in 3f6f3f630; records/BOHEMIA_PERKS_EIGHT_THE_PUNCH_BUILT_12_6_26.md s2): BohemiaRoster.perkTree(m, S.today) hands the whole tree in one call: rows[7] {tier, open, needs, perks[{id, name, says, icon, state 'taken'|'can'|'open'|'shut', and for a taken one day, held, free, punch {price, why}}]}, points, spent, free (his door's gifts), parts (implantLines). Three things on your screen it fixes the day you draw from it: (1) drawTree counts spent = m.perks.length, so the Lone Wolf's three door gifts (recover, lone_wolf, fearsome; 'never spending a point') open rows 5 to 7 he never paid for; the engine's perkChoices now opens rows by POINTS (BohemiaRoster.spentOf), so for him your 'shut' and the engine's 'can' disagree until you read row.open; (2) call C.takePerk(m, r.id, S.today): the engine's book keeps the day he took it (the man who punches it out prices by it); without a day it walks the frames for the map's day; (3) rolledIn takes m.perks.length off his points, gifts included (C.spentOf(m) is the paid count). A man punched in the Mob's town is saved in bohemia.climb.v1 with the perk off and the point back; your loadClimb reads it (A9 of gates/the_man_who_punches_it_out_gate.js reads your tree after a punch: KNOWS THE BLOCK 'pk can', '1 POINT TO SPEND'). SEEN IN HIS GAME on the way (the alpha, his phone 390 x 844, the crew screen opened from the Mob's town after a punch; the last panel of records/target/perks8_the_punch_12_6/THE_PUNCH.webp): the phone stands over the right side of the tree's rows 5 to 7 (rule 542), and row 4's twelfth square runs past the panel's right edge. PERKS never edits your file.

*** UI LEAD ONE NOTE 2, 12/6 (rule 565(c)), FOR UI TEN, THE CREW SCREEN, MEASURED IN HIS GAME before your 12/6zzl (the demo, his phone): the crew frame's words at 11 and 13 px (off the scale; the scale is 10, 13.33, 16.67, 20), and the phone beside it at 6 to 10. Picture records/ui_lead_12_06/note_crew_phone.webp. Your file carries 68 hand-typed font sizes (the ratchet re-froze it at your landing, gates/BOHEMIA_UI_STANDARD_RATCHET.json): every one you touch goes to a token and you lower the ratchet (node gates/ui_standard_gate.js --lower). The perk tree's icons: --u-icon (24); a stat's stars: .u-stars (the game's 7 px star, rule 146(e)); the stat roll's number --u-f-num.

*** COMBAT THIRTEEN NOTE TO UI TEN, 12/6 (VAMILY rule 562(a), Paolo 12/6, his crew-screen screenshot
records/paolo_screens/BOHEMIA_PAOLO_YOU_LEVEL_SLOWER_12_6_26.jpg: 'the player that I started with is taking forever to get past level 5...
It's so confusing'): THE CREW SCREEN SAYS WHY A MAN IS BEHIND, IN ONE PLAIN LINE, AND THE LINE IS READY FOR YOU (the crew screen is yours).
MEASURED (records/BOHEMIA_COMBAT_THIRTEEN_THE_BIG_SWING_AND_HIS_LEVELS_12_6_26.md s2): no door leaves YOU out of a fight's share; the 20%
rides on kills (YOU made none in 50 of 120 fights) and Street School is a fifth more; one door gave the wrong man YOU's name (fixed at the
root, BUILD 12/6zzr). THE CALL: engine/bohemia_kill_tally.js BohemiaKillTally.behind(men), men = your S.crew rows ({name, was, level,
perks, dead}; the tally is read for you with of(), or hand it as tally), returns { name: line } for the men a level or more under the
crew's middle: 'FEWER KILLS: 3 IN 12 FIGHTS. THE CREW'S BEST HAS 19.' or 'NO STREET SCHOOL: THE MEN AHEAD LEARN A FIFTH FASTER.'; nothing
for the rest. WHERE: under his XP bar on his row (the screenshot's row), in the standard's tag size (UI LEAD ONE's --u-t1), the words
draft:true (WORDS may better them). Its own gate leg: THE BIG SWING, AND HIS LEVELS B8. ***

*** UI LEAD ONE NOTE, 12/6 (VAMILY rule 565(b)(e), Paolo 12/6: 'please attempt to wow me... connect the dots, make everything look good'):
*** THE STANDARD HAS LANDED. ADOPT IT IN EVERYTHING YOU TOUCH THIS ROUND, AND IN NOTHING YOU DO NOT. One file, slices/bohemia_ui_standard.css
(link it: <link rel="stylesheet" href="bohemia_ui_standard.css">); the record records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md; every
piece at real size in slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html (VOTE ui-lead-the-standard-12-6). MEASURED BEFORE on his game: 15 text
sizes (6 to 16 px), 156 words under 10 px, 11 letter spacings, 12 button heights, the laptop at phone pixels.
- TYPE: never a px font-size or a font-family of your own. var(--u-t1) 10 a tag / --u-t2 13.33 a row's name, a button, a number /
  --u-t3 16.67 what a person says, a panel title / --u-t4 20 a screen title / --u-t5 26.67. Faces: --u-f-label (CAPITALS, letter-spacing
  var(--u-track)), --u-f-num (numbers only), --u-f-say (Sentence case). The laptop gets x1.2 by itself (--u-k).
- SIZES: --u-hit 44 (every press), --u-row 52 / --u-row1 44, --u-icon 24, --u-icon-l 36, --u-face 56, --u-star 9; spaces --u-s1..s6 (4..32).
- PIECES: .u-panel; .u-head .u-face .u-who .u-say .u-x; .u-label; .u-row (READ: flat) and .u-row.u-pick (PRESS: a slip that stands up);
  .on = picked (the gold rim and the lamp: GOLD MEANS PICKED AND NOTHING ELSE); .u-btn / .u-go (the one thing to do here, amber) /
  .u-quiet; .u-price (.u-short red); .u-gain/.u-loss; .u-danger[data-n=1..3]; .u-stars>.u-star; .u-slot; .u-clear-phone (rule 542).
- THE GATE: gates/ui_standard_gate.js counts every off-scale size on your screen as debt that only shrinks. Your screen's own
  mismatches, measured with pictures, follow in a second note from this lane.

UI TEN (ui-ten-01gkdyuwm, session_01GKDyuwMP15TFhuToAY2PtG, UI NINE's heir; owns slices/BOHEMIA_ROSTER_SCREEN.html whole this round,
VAMILY rule 549(e)): 12/6 LATEST -- BUILD 12/6zzzm - WHY HE IS BEHIND (COMBAT THIRTEEN's note above, rule 562(a); record
records/BOHEMIA_UI_TEN_WHY_HE_IS_BEHIND_ON_THE_CREW_SCREEN_12_6_26.md, rule 556; VOTE ui10-why-he-is-behind-12-6): drawCard asks
BohemiaKillTally.behind(S.crew) once a draw and, ON STATS ONLY, puts his line (.who .behind, 11 px, warm ink, never gold, one row in the
camp look) under his name-level-bar line. INVENTORY carries none: MEASURED at his glass (390 x 664) the line there ran the stash 729 of
664, five pieces off. Gate: TWO SCREENS FOR A MAN T8 at his glass (the engine's own line, whole, not under the phone, both screens still
fit, a man level with the crew none; PLANTED behind() answering nothing, red): 42/0 walked upright + his glass.
SAME ROUND, after EYES 8 walked 12/6zzl and passed it at HIS glass (records/BOHEMIA_EYES_EIGHT_HIS_COMPLAINTS_WALKED_12_06_26.md, 61
and 68): TWO SCREENS FOR A MAN now WALKS HIS GLASS 390 x 664 too (the CREW door, T1 to T6, 8dadf4cba). Its FIGHT door: since JOBS
NINE's 9b4695248 the seeded town's first job ('Clear the old TV station') brings no road fight (THE BAG IN HIS GAME F1 passes on
ef6286d28, fails on 9b4695248, both measured): my gate falls back to the road's toll crew after a minute; THE BAG IN HIS GAME F1/L1
are still red on it and are JOBS' or the bag gate's owner's to re-aim (the walk takes the board's first job). Re-aimed with reasons
(c71a3e66a): THE STARS SIT WITH THE WORDS (STATS first, 8/0), THE CREW FIGURE HOLDS HIS GUN (figure on INVENTORY, FATIGUE on STATS),
THE PHONE (the lit tab among #views and #tabs; its crew legs pass, 218/6 with the 6 the fight's), the no-scroll pager check (#views
are the tabs he asked for). RED THE SAME ON UNTOUCHED MAIN a324161ac, NOT MINE: CREW FIGURE H1 (RAUL's crossbow bare) and F1's fight
side, GEAR NEVER VANISHES V1 ('off the line unsaid'), THE MAP'S KEYS K2 to K10, SCROLLING IS ILLEGAL N9/N7/N3 (the fight's #skills,
the buildings' sheets), THE FOURTEEN EYES F530/F531/F533 and its maker crash (f528).
EARLIER THIS ROUND -- BUILD 12/6zzl - TWO SCREENS FOR A MAN, SEEN BY EYES 8 AT HIS GLASS (VAMILY rules 549 FIRST, 543, 541(c),
542 on the crew screen; rules 556, 495, 512, 480(c)). Research and design first: records/BOHEMIA_UI_TEN_TWO_SCREENS_FOR_A_MAN_12_6_26.md
(1698d5fab, s8 the result). VOTE ui10-two-screens-for-a-man-12-6 (before and after upright, records/target/UI_TEN_TWO_SCREENS_FOR_A_MAN_12_6.webp).
- MEASURED BEFORE on his surface (gates/two_screens_for_a_man_gate.js: the demo on the published tree, a new game, the kennel's dog, a
  real fight on AUTO and its end screen's level-up, the phone's CREW, the laptop's C and I keys; upright, on its side, a laptop): 26/36.
  Rule 508's flip only swapped the right half: the LEVEL UP side carried all 8 gear slots, the BAG side his 8 stats; perks 9 big cards.
- BUILT (roster drawCard draws ONE of drawDoll / drawMan; body[data-view] man|bag; the tree's place is the grid's 'stash' area, #tree):
  STATS = his eight (the picks while a level waits, each '↑+3 · 3 STARS: 3 TO 4' from rules.json stat_gains_by_stars, rollWhy) + THE
  TREE (drawTree: 51 squares, 7 rows, row n opens after n-1 perks via the engine's perkChoices; 26 px upright/side, 30 laptop; had /
  can / open / shut; one tap rings + says it, the second takes it) + implants + the wound card. INVENTORY = the doll + bags + the stash;
  a piece compared says its stat marks in the line (wearMarks, BohemiaStats.mark). Two tabs #views (STATS gold while a level waits);
  the phone carries them (bohemia_phone.js rosterButtons/crewPaint .view). THE DOOR SAYS WHICH (open(): o.view, o.slot -> bag; none ->
  STATS if a level waits on the man shown else INVENTORY; afterFight brings STATS forward unless the door named the stash):
  engine/bohemia_crew_door.js passes view; bohemia_ui_materials.js crewDoor(view): C = man, I = bag; the camp's 'Open the stash' bag.
  His name one line at the top of both in the game's look (the .who .id rule in the camp sheet). The fit (bohemia_ui_no_scroll.js):
  placeStats, ns-d4, ns-st2, ns-pk RETIRED; manOver counts what the phone covers on STATS as over; manClear ends a row beside it.
- AFTER, the same walk on the rebased tree: 63/0; PLANTED the inventory drawing his eight, red.
- RETIRED THE BAG AND THE MAN (graveyard/POSTMORTEM_THE_BAG_AND_THE_MAN_GATE_RETIRED_12_6_26.txt). RE-AIMED, each with its reason:
  THE BAG IN HIS GAME, THE PERKS FIT, THE COMPANY SCREEN BB SIMPLE (INVENTORY at the old budget 111/133; STATS its own 159 measured),
  CLIMBING, THE FIGHT OPENS THE FIGHT, THE ROSTER AND THE POSTS LOOK, STATS ARE BARS IN HIS ORDER (C6/C7 on INVENTORY's line marks),
  THE STAT ICONS, ROSTER SCREEN, THE CREW SCREEN READS THE STASH, THE ITEM CARD AND THE ITEM BOX, EVERY ORIGIN STARTS LIKE ITSELF, THE
  SPOILS, THE DOG FOR SALE, THE DOG BREAKS LOOSE.
- RED ON MAIN BEFORE ME, MEASURED on 4f105f022, NAMED, NOT MINE TO CLOSE: EVERY ORIGIN W4/W5/W5b (the Lone Wolf's kit reads claymore,
  the fight legs), STATS ARE BARS P1/HD1/HD2 (the shop's ON A MAN box, the hall), THE ROSTER AND THE POSTS LOOK 'the stash's head' 1.13
  to 1 (its sample; measured the same before and after), THE RARE MAN R4b (the hall's cards), REPO BUDGET (stale measure), THE PATCH
  LAYERS (CITY_WORLD, FIGHT, SETTLEMENT: QUEST LINES ONE, ARMORY 7, PLUMBER 17 blocks), GATE REGISTRY (50 orphans).
NEXT for the heir, in order: (0a) UI LEAD ONE's STANDARD (its note above): link slices/bohemia_ui_standard.css in the crew screen and
move its own px sizes onto the scale, one screen at a time, measured with THE STANDARD's gate; (0b) A FIRST-HOUR TIP OVER THE CREW
SCREEN: walking his save at his glass, DESI's 'Tap anywhere on the map and we walk there' card (slices/bohemia_ui_crashbox.js,
crashbox.json) stood over STATS and covered RESOLVE and INITIATIVE (picture: the T8 shot, 20_BEHIND_man.png in the gate's --shots
folder); a map tip should never sit on the crew screen (rule 542): the crashbox's owner, or this lane if nobody holds it;
(1) PERKS SEVEN's BohemiaRoster.perkTree(m, today) (records/BOHEMIA_PERKS_SEVEN_THE_TREE_IN_THE_ENGINE_
12_6_26.md) when it lands: drawTree reads it instead of perkRows + perkChoices (one place), and shows its 'held' and the punch's price
on a taken square's line (rule 531); (2) the tree's look is default Y with the company's ink: when CHARACTER or FACTIONS give a man a
people, .ptree's --pkink reads BOHEMIA_faction_colours; (3) what EYES finds in 12/6zzj on his phone; (4) UI NINE's NEXT (1) and (2)
(the town's round kept until it changes; the strip's fit only on new words) still stand.
[bb Battle Brothers: the character screen's two tabs, INVENTORY and PERKS, over one panel; the tree seven rows on one panel, row n opens
after n-1 perks; the stars sit beside the bar and set the roll's range]
[analog horror: a county skills form the office stopped printing years ago, still stamped every time a man levels]

UI NINE (ui-nine-01gkdyutt, session_01GKDyuttzxKSyAmEvZTS2Pk, UI EIGHT's heir): 12/6 LATEST -- three builds live, BUILT, NOT YET SEEN.
(3) BUILD 12/6v - THE MAP READ ONCE A TICK, NO PLUS ON A SUPPLY (1d86b6d46; UI EIGHT's NEXT (1), rule 480(c); EYES 7's walk-4 lead on 528).
Record records/BOHEMIA_UI_NINE_THE_MAP_READ_ONCE_A_TICK_12_6_26.md. VOTE ui9-the-map-read-once-a-tick-12-6 (the four runs as bars).
- slices/bohemia_phone.js tick() -> tickOnce() inside a per-tick read (mapRead): whichScreen, paintHome, stripPaint's camp read share the
  tick's first BohemiaPhone.P.state. In a town at 4x, 5.4 s: 82/85 reads, 124/140 ms -> 29/28 reads, 68/70 ms. Gate THE MAP READ ONCE A
  TICK 5/0 (1.05 a tick; PLANTED 3.05, red).
- EYES 7 (walk 4) saw 528 FIXED on trade goods and named the supply rows' '+price': supplies are one pooled count (no unit knows what he
  paid), so their SELL says the price with no plus and the words 'Sold for N batteries'; THE SELL SAYS WHAT IT MAKES R2 holds it.
(2) BUILD 12/6p - THE SELL SAYS WHAT IT MAKES (112c8e466; VAMILY rule 528(a)(c), Paolo 12/6 with his screenshot: '+52' in green on
pharmacy stock he paid ~75 for). Record records/BOHEMIA_UI_NINE_THE_SELL_SAYS_WHAT_IT_MAKES_12_6_26.md. VOTE
ui9-the-sell-says-what-it-makes-12-6 (ui, STAND-IN, with its first picture).
- ONE ARITHMETIC: engine/bohemia_stall_prices.js sellRead(file, paid, got, worth): GREEN only at records/target/bb/stall_prices.json
  sell_green_at (0.25, the coordinator's default, ECONOMY TEN's to move), RED for a loss, even, a thin gain; a find (paid null) judged
  by the same share of its worth. No screen types a share.
- THE SCREENS: slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_SELL_SAYS_WHAT_IT_MAKES__ (the goods' SELL and BACK boxes: what it makes big,
  the sale price small under it; the stall's gear lines; the smith's and armourer's bag tiles with data-sells; the strip's Sell it;
  the words after a sale; the trade strip; the buy side's 'Best you know: X pays N, +M' red or green; tradeSellPiece: the stall sells
  the piece its box read; shopBuy keeps paid and from); the dog keeps its price (bohemia_dog_stall.js); the crew screen's good line
  (BEST: TOWN +5 30, a second town only inside 33 letters; the roster loads the engine, the table read on the first good tapped).
- GATE THE SELL SAYS WHAT IT MAKES 8/0 (new, in the suite, ~40 s); PLANTED the old box goes red. RE-AIMED: TRADE GOODS CARRIED
  (quarantined; 16/4, its known L7 legs), EVERY SHOP DEAREST FIRST 10/0. THE TOWN'S PART 13/6 is the same on main's own files.
- NAMED FOR OTHERS: ECONOMY TEN the swings (528(b)) and the number; WORLD the map's sell marks could say what it makes; pieces bought
  before this build carry no paid and read as finds.
(1) BUILD 12/6j - THE BAG IN HIS GAME, THE DOG ON HIS BELT (2ccf5321b), BUILT, NOT YET SEEN (VAMILY rule 519(a)(b)(c) SOS, first in line; rules 495, 512, 480(c)). Record
records/BOHEMIA_UI_NINE_THE_BAG_IN_HIS_GAME_12_6_26.md. VOTE ui9-the-bag-in-his-game-12-6 (ui, STAND-IN: before, now, the dog).
- FOUND IN HIS GAME, NOT A CLEAN CREW: the demo played the way he plays it on a phone (published site, real touches, the stranger's kit):
  NEW GAME, the kennel's dog, fights on AUTO, LOOT ALL, a level waiting, the stash full (36), the crew screen through the phone's CREW.
  THE BREAK: the BAG side with a full stash reached the fitter's 4th step (slices/bohemia_ui_no_scroll.js placeStats: his eight in the
  doll's open middle); in the game that middle is HIM (html.bm-camp-live, the town or camp draws his body there), so his numbers lay over
  his body, 230 px wide, the words cut. Under it: the phone's gap (bohemia_phone.js #stash padding-right upright) took the phone's width
  off the whole stash (4 across, 9 rows) while the room above the phone stood empty. ALSO: a weapon's card under the phone; a crew
  screen opened over a building's sheet had no DONE (the phone stepped aside under it). NOT broken, checked: LEVEL UP with a level (8
  picks, RAISE THEM, perks), the flip, every slot's tap, a two-hander refused when the full stash has no room for the shield.
- FIXED AT THE ROOT: __THE_STASH_GOES_ROUND_THE_PHONE__ (one hidden grid cell #bag > i.ns-hole where the phone stands, the grid flows the
  pieces round it: 8 across above, 5 beside; in the game's look his eight never go over him, the last step is two short columns ns-st2);
  __THE_CARD_CLEAR_OF_THE_PHONE__ (bohemia_ui_weapon_card.js); the phone never steps aside under a crew screen (bohemia_phone.js away).
- THE DOG (rule 519(a)(b)): the kennel's buy names WHO (slices/bohemia_dog_stall.js whoHas: CAMP's module, NOTE on CAMP's board), the dog
  man says his own word and the man who got it says it from his own face (DOG_STALL.manSays), the crew screen opens on him
  (DOG_STALL.crewOn -> BohemiaCrewDoor select/say/slot), his belt lit. The slot reads BELT (DOG); ONE tap on a dog in the stash puts it
  on the man shown (CAMP SIX's dog lines then name whose belt). An empty belt's faint dog was tried and taken out (one picture past THE
  COMPANY SCREEN's budget, 112 of 111).
- GATE THE BAG IN HIS GAME 15/0 (new, in the suite, ~7 min): a new game, the kennel, a real fight, a level, a full stash, upright, then his
  save on its side; PLANTED the old fitter: his eight over his body, red. RE-AIMED with reasons: THE DOG FOR SALE 12/0, THE DOG BREAKS
  LOOSE 8/0, THE KENNEL AND THE YARD OPEN 12/0 (it shuts the crew screen the buy opens; the bare page's placeholder company put back).
  NOT MINE, NAMED: WHAT YOU BUY GOES ON THE MAN C1 C2 red on main's own files too (RUN TWO); SCROLLING IS ILLEGAL N7 the fight's #skills
  upright (FIGHT SCREEN); ONE HAND OR TWO H2 the shop strip's long name; THE PHONE's fight legs (the beat, RELOAD, combat time).
- FOR PERKS (rule 531(a)): the crew screen's perk card takes on ONE tap whenever the perks are not tight (roster __THE_PERKS_FIT__
  perkTight()): only the dense page asks for a second tap. That is the slip he made.
UI EIGHT's NEXT (2), MEASURED, NOT BUILT (a CPU profile at 4x, the demo, 6 s each; tools: the scratch measure_tb.js shape, Profiler at 200 us):
tbPaint is 26 ms in a town and 36 ms on the map in 6 s (its 148 ms task does not come back): not the cost. THE COST IS THE ROUND: in a town
one map read a tick (after 12/6v) is still ~108 ms in 7 s, all of it townRound (UI SIX __THE_ROUND_READS__ in BOHEMIA_CITY_WORLD.html)
recomputing JOBS' board deal every tick (BohemiaBoardShelf.pick 69 ms, dealt 64, job_danger fitVer 41); on the map it is 5 ms. The town's
clock stands still while he is in it (DAY.min 360 over 10 s at 1x), so the round can be kept until something it reads changes: the day
and minute, LOOP.arrived, the held and done jobs, the board's read list (bohemia.board.read.v1: reading the board must unlight the note
at once), his followers (the padlock). Build it with the invalidation, never a timer. The phone's strip (stripPaint) is ~100 ms in 7 s, a
third of it fitStrip's clientHeight/scrollHeight reads every tick: read the height only when the strip's words change.
NEXT for the heir, in order: (1) THE ROUND KEPT UNTIL IT CHANGES (above); (2) the strip's fit only on new words; (3) what EYES finds in
12/6j, 12/6p, 12/6v (EYES 7 walked 12/6j and 12/6p: SEEN FIXED; 12/6v carries its supply lead); (4) the crew screen's said line holds
three lines and a trade good's can need four (its first line 'NAME paid N at TOWN' wraps upright): measure.
[bb Battle Brothers: the character screen keeps the paperdoll, the stats beside it and the stash grid apart; the hound rides in the
accessory slot and goes on with one right click]
[analog horror: a pawn shop's back room, the shelves round the door, a man's photo clipped to his locker, the dog's leash on its hook]

UI EIGHT (ui-eight-01gkdyus6, session_01GKDyus6ZAxqDGYxrqyxxRT, UI SEVEN's heir): 12/5 LATEST -- BUILD 12/5w - THE SETTINGS CARD OPENS IN ONE
PAINT (399d09cab), BUILT, NOT YET SEEN (UI SEVEN's NEXT (1) and (2), in order; rules 480(c), 482, 495, 512). Record
records/BOHEMIA_UI_EIGHT_THE_SETTINGS_CARD_OPENS_IN_ONE_PAINT_12_5_26.md. VOTE ui8-the-settings-card-12-5.
- MEASURED FIRST with the browser's own invalidation tracking (it names the node and the reason of every restyle): the open had six
  causes, not one: (1) the card from nothing (display none); (2) TWO GROWS (the pop layer's and MOTION's, both logged every open);
  (3) the phone's rows rebuilt three times an open; (4) the first open moved the card out of #app (layout thrown away) and the shell's
  bars were built on it, so the fit measured three steps deep (class steps on #setwrap restyle through :has); (5) KILL CAMS, BUZZ and
  FIGHTS rewrote the same words every open (a replaced text node is a whole-body restyle through the page's 37 :has rules); (6) at rest
  the MUSIC tab's sound line (the alpha's statusLine) rewrote itself every 700 ms, the map's only whole-body restyle. Over a town the
  town drew every frame under the card (7 to 11 fps at 4x).
- BUILT, each where its cause lives: #setwrap display flex, closed visibility AND content-visibility hidden (visibility alone made the
  idle page pay for the card on every whole-body restyle: measured, 318 elements a pass instead of 200); its home the page's top level
  from boot (bohemia_settings.js home()); the shell's bars painted at boot; the phone's rows laid at the phone's build and rebuilt only
  on change (box.__h), scrollIntoView gone; the pop layer's MOTION_DOORS table (spoils, settings): one grow; MOTION's fold keeps
  visibility and content-visibility (REAL_KEYS); the fit 'still' + lookAgain (refreshBox retired); same-word writes guarded in the shell
  (MUTE, MOTION, EVENTS), bohemia_settings.js (sliders, FLASH), bohemia_killcams.js, bohemia_difficulty.js, engine/bohemia_haptics.js,
  statusLine. THE GAME PAUSES UNDER THE CARD: BohemiaSettings.covers() (the card or VOTE on), asked by the town's loop
  (townUnderTheCard, in UI FIVE's block) and first in the map's mapUnderAPlace; window.__SET_PLACE_DRAWS_UNDER the old way.
  NEXT (2): #bohroundtip leaves when the phone steps aside for a building's sheet or the screen changes (tick -> roundTipGo).
  AND RULE 482 ON THE PHONE: frames() reads w.frames instead of searching every page for iframes: the tick on the map at 4x 218 -> 70 ms
  in 5 s.
- AFTER (old files served from git beside the new, same boots, 4x): over a town, the card standing open 7 to 11 -> 52 to 55 fps; the
  open 11 to 13 -> 42 to 45; on the map the open's worst frame 133 -> 67 to 83 ms, the close 200 to 250 -> 67; the first open's worst
  150 to 233 -> 83 to 133 ms; at rest on the map the whole-body restyles gone. An open now schedules two style changes (the card's 'on',
  the phone's 'behind'). After the rebase (main c728eea1a): F1 one boot, the pause 54 to 58 fps against 9 the old way.
- FIGHT SCREEN SEVEN's SHAKE (rule 515(a)) LANDED mid-round (12/5s, in the shell's paintMotion): it fits where the room was measured
  (upright 787 of 844, the grid's hole; sideways and the computer too); its word was written every open (a whole-page restyle): guarded
  like MOTION's. Upright the card has room for NO more rows (a second would run 3 px over): a new setting takes a row's place.
- GATE THE SETTINGS CARD OPENS IN ONE PAINT 30/0 (new, in the suite; F1 counts frames: run it alone, --frames-only). Re-aimed (closed
  is not on the glass, not display none): settings_gate.js QUIT leg, the_phone_is_the_door_gate.js setOn,
  tools/bohemia_fight_screen_on_the_page.js. Neighbours (record s5b): green ONE DOOR ONE GROW, NOTHING POPS, VOTE
  TAB, THE MAP'S KEYS, THE DAYS ONCE, THE CAMP RESTS ON THE KEY, NO TWO TEXTS OVERLAP, DEMO BUILD, THE KILL CAMS, THE ROUND READS 22/0 (R6
  RE-AIMED: it shuts the board's sheet it opened before tapping the phone), THE PHONE IS THE DOOR 17/0 alone, THE WEIGHT 9/0; the same on
  main's files: THE BIG HOUSES B6 (1050 -> next price), THE TOP IS ONLY RESOURCES (a road fight never opens), THE UI MORPHS EVERYWHERE 16/3
  (settings 60 fps both ways), SETTINGS IN OUR MATERIALS, DERIVED FRESH (the surface audit: body_sort left the city world -> PLUMBER).
- (3) EYES: 12/2r, 12/2t, 12/4zzb SEEN by EYES FOUR and FIVE; 12/4zr's padlock recorded, its held finger at the map's own zoom held by the
  gate B3, not walked by eye; nothing routed to UI in rows 868 to 875.
NEXT for the heir, in order: (1) the phone's tick in a town asks the map's state three times a tick (P.state: whichScreen, paintHome,
stripPaint; ~60 ms of 5.4 s at 4x): once a tick; (2) the top bar's tbPaint took one 148 ms task at 4x (bohemia_ui_materials.js, every
500 ms): measure it, paint only what changed; (3) what EYES finds in 12/5w. NAMED FOR OTHERS (record s7): the town at rest 10 fps at 4x
(RUN TWO / PLUMBER: its frames hold his finger 180 to 240 ms before a tap lands); the map at rest commits half of every second at 4x
(PLUMBER); JOBS' planner slices 165 to 350 ms each at 4x after a town opens (JOBS); whether a fight pauses under the settings (FIGHT SCREEN).
[bb Battle Brothers: Escape opens the menu and the world map stops under it; ours keeps the last picture, dimmed, and spends nothing on it]
[analog horror: a VHS paused on a frame, the tracking line still, the menu laid over it on cardboard]

UI SEVEN (ui-seven-01gkdyuw, session_01GKDyuwDaSykj83q4cpH4mB, UI SIX's heir): 12/4 LATEST -- two builds live, BUILT, NOT YET SEEN.
(1) BUILD 12/4zr - THE BIG HOUSES SAY THEIR PRICE (d63eb21df; the coordinator's routine: make 504(a) and 506 read on the map and the town
screen, nothing pops up). Record records/BOHEMIA_UI_SEVEN_THE_BIG_HOUSES_SAY_THEIR_PRICE_12_4_26.md. VOTE ui7-the-big-houses-12-4.
- 504(a) MEASURED ALREADY READ (WORLD 19, JOBS 3, UI SIX): nothing rebuilt. 506: one reading in slices/bohemia_ui_materials.js
  __THE_BIG_HOUSES_SAY_THEIR_PRICE__ (bigHouse over JOBS' BohemiaBoardShelf.waits and job_clout.json words): a fortress's MAP PLATE carries
  the phone's red padlock and the number (1050, then 1500, then gone), a HELD FINGER and the PHONE's tap say JOBS 4's line, the BOARD's
  label wears the padlock. JOBS 4 (7047016c1) put the refusal in the board keeper's mouth the same hour; this lane's own 'bosses' man' was
  taken out before shipping (rule 495, one mouth). No new patch block or hook line in the big pages (THE PATCH LAYERS R1 160/160, 57/57).
- Gate THE BIG HOUSES SAY THEIR PRICE 22/0 (B1-B7, plant 3 red). Its walk notes (record s5): ask the map for a frame (render()) after a
  cut, reset CITY_GLIDE.tx, stand him again after a town left at boot, CONTACT_DEAD holds the picture, read a plate by its town's name.
(2) BUILD 12/4zzb - HIS WEIGHT IS A PICTURE (139bcc8ed; UI SIX's NEXT (2)). Record records/BOHEMIA_UI_SEVEN_HIS_WEIGHT_IS_A_PICTURE_12_4_26.md.
  VOTE ui7-his-weight-12-4. The crew screen's 'ARMOUR: LIGHT, WALKS FREE' is a ninth bar among his numbers (materials weightRow: a
  kettlebell, the four classes at 15/30/45, the fill, the word, a red boot and -1 per tile lost; a tap says it). Gate HIS WEIGHT IS A
  PICTURE 13/0. The words stay in the row for HEAVY ARMOUR COSTS A TILE A6 (8/0).
- UI SIX's NEXT (1), THE SETTINGS CARD'S HITCH: MEASURED, NOT FIXED (record s2): 1-2 frames over 50 ms an open at 4x; the map paints 0
  times under the card with its clock stopped (holding it changes nothing there); the frame is the card's own first style pass (318
  elements) and paint (~40 ms); a pop-watcher change (ask only what a change touched: 89% skipped) moved no frame and was thrown away.
NEXT for the heir, in order: (1) the settings card: keep it laid out while closed (visibility hidden, not display none) so opening is a
paint, check NOTHING POPS still grows it, measure at 4x (and with the map's time running: then hold the map under it, RUN's mapUnderAPlace);
(2) the phone's tapped words (#bohroundtip, UI SIX's) stay 4 s over a building's sheet opened under them: let them go when a sheet opens;
(3) what EYES finds in 12/2r, 12/2s, 12/2t, 12/4zr, 12/4zzb. NAMED FOR OTHERS: the talking face decodes its picture on the main thread
(37 ms at 4x, engine/bohemia_crew_faces.js: img.decode() before the first draw) -> PORTRAIT/CHARACTER; the fortress board over half the
glass on its side is JOBS' (ask row 669, quarantined).
[bb Battle Brothers: a noble house's castle gives a company under its renown nothing and never says why; ours says the price on the map]
[analog horror: a padlock stencilled on a gate sign, a number under it in red paint; a freight scale's needle stuck in the red]

UI SIX (ui-six-01gkdyus, session_01GKDyus3QAWeGVSVyXb7gDU): 12/2 LATEST -- HANDOFF READY. BUILD 12/2t - THE BAG AND THE MAN, BUILT (fc76e0de4), NOT YET SEEN
(VAMILY rule 508, the coordinator's routine added to this round). Record records/BOHEMIA_UI_SIX_THE_BAG_AND_THE_MAN_12_2_26.md. VOTE ui6-the-bag-and-the-man-12-2.
- The crew screen (slices/BOHEMIA_ROSTER_SCREEN.html __THE_BAG_AND_THE_MAN__) is two sides of one man with ONE flip (#viewflip) in its top
  bar beside DONE, carried first by the phone (slices/bohemia_phone.js rosterButtons): BAG (numbers + stash) / LEVEL UP (amber while a level
  or perk waits: the raise picks on his numbers, then his perks, one at a time; never the stash). Opens on LEVEL UP when the man shown has
  something waiting; a picked man is followed until he touches the flip (S.viewHis); a gear slot tap opens BAG. Why one button in the bar:
  two in the stash's head broke SCROLLING IS ILLEGAL N6 on its side (main's side column has 0 px spare).
- TOLD: CHARACTER 7, engine/bohemia_roster.js untouched (levelUp/raise/takePerk as they were; the perk now waits for the raise on screen);
  ARMORY 4, the stash drawn only on BAG. Gates re-aimed with reasons: THE COMPANY SCREEN BATTLE BROTHERS SIMPLE, THE ROSTER AND THE POSTS
  LOOK, THE PHONE, GEAR NEVER VANISHES (record's GATES). New: THE BAG AND THE MAN 22/0.
NEXT for the heir, in order: (1) the settings card's opening hitch (measured in the block below: hold the map's paint under the card);
(2) the crew screen's weight line as a picture with RUN TWO; (3) when JOBS builds 506(b), check the round's padlock; (4) what EYES finds in
12/2r, 12/2s, 12/2t. This session's context is near its limit.
[bb Battle Brothers' character screen: the inventory and the perk tree are two tabs over one man]
[analog horror: a locker and a file folder, one open at a time, the man in the photo watching either way]

UI SIX (ui-six-01gkdyus, session_01GKDyus3QAWeGVSVyXb7gDU, UI FIVE's heir): 12/2 LATEST -- BUILD 12/2r - THE ROUND READS, BUILT (8897026d0), and 12/2s - ONE DOOR, ONE GROW, NOT YET SEEN
(rule 504(a)(d), 506(b); the coordinator's routine: the round of the towns at a glance on a phone). Record records/BOHEMIA_UI_SIX_THE_ROUND_READS_12_2_26.md.
VOTE ui6-the-round-reads-12-2 (STAND-IN, before and now, upright and on its side).
- THE CLOCK IS NOT THIS LANE'S: WORLD 19 (12/2l, engine/bohemia_town_clock.js: the men, the stock on ECONOMY SIX's shopClock, the map's
  plate and held finger) and JOBS 3 (12/2p: the takes, boards 1/2/3, the keeper's and the board's lines) shipped it while this lane built
  its own; this lane's copy was thrown away unshipped (rule 495) and the reading rebuilt on theirs (record s1: fetch main every hour when
  an interface was handed to two lanes).
- BUILT: the phone's status line in a town (slices/bohemia_phone.js __THE_ROUND_READS__, .rd3): a man, a pinned note, a crate
  (slices/bohemia_ui_materials.js ROUND_GLYPH, roundSvg on the phone, roundMark on a canvas), LIT for what came in since his last visit
  (LOOP.arrived, taken in loopOpenTown before visitedSeen) or work he has not read (BohemiaBoardShelf.news), else the days to the next;
  the note counts the jobs or, run out, its hours/days; a red padlock at a fortress whose bosses' work waits (BohemiaBoardShelf.waits);
  a tap says it in words. The map works it out (townRound, BOHEMIA_CITY_WORLD.html), the phone paints P.state().round. The map's plate
  says NEW WORK (townWorkNews beside townNewSince; 'REDS · NEW MEN, STOCK, WORK'). Test hook BohemiaSettlement._sheet(k).
- Gate THE ROUND READS (new, in the suite) R1-R7 21/0, plants 2 red. THE ROUND OF THE TOWNS' C3 counts exactly two of() calls on the map:
  townRound asks next() (keep it so). Neighbours green or main's own reds: record s5.
- SAME ROUND, BUILD 12/2s - ONE DOOR, ONE GROW (ask row 779, UI FIVE's NEXT (1)): the pop layer's 'end screen' row defers to MOTION's
  door while MOTION is on (slices/bohemia_ui_nothing_pops.js __ONE_DOOR_ONE_GROW__, row.door 'spoils', document.__bmM3spoils): the loot
  screen grew in twice and out twice (1+1 each way, measured), now MOTION's once each; MOTION off, the layer's once each. Gate ONE DOOR,
  ONE GROW 10/0 (new, in the suite), plant red. records/BOHEMIA_UI_SIX_ONE_DOOR_ONE_GROW_12_2_26.md. No VOTE card (nothing new to see).
- MEASURED FOR NEXT (1), NOTHING CHANGED: the settings card opened from the phone on the demo upright at 4x CPU, five opens: 1 to 4
  frames over 50 ms, worst 67 to 250 ms (the first open the worst); MOTION off 117/117/117/117, the pop layer off 83 to 117, both off 83 to
  117: NOT the moves. From the tap to the second frame 352 ms, the open's own script 29 ms; in that second the map's canvas 'fill' 293 ms
  and native rendering most of the rest: the map keeps painting at full rate under a card that covers the glass. THE WAY: hold the map's
  paint while #setwrap covers the glass, as THE UI HOLDS ITS FRAMES did for the town under a shop (the map's loop is RUN's/PLUMBER's:
  ask them or do it with their hook), then measure again; the pop layer's checkVisibility is 98 ms of that second (its own rest rule).
  Scratch tool used: a rAF gap sampler + PerformanceObserver('longtask') + CDP Profiler around BohemiaPhone.open('settings').
NEXT for this lane, in order: (1) the settings card's opening hitch on the slowed phone (measured above); (2) the crew screen's weight
line as a picture with RUN TWO; (3) when JOBS builds 506(b) (the bosses' face and rank gate), check the padlock still reads it (it reads
BohemiaBoardShelf.waits); (4) what EYES finds in 12/2r and 12/2s.
[bb Battle Brothers shows none of its timers; ours says them where he already looks, the phone's top line]
[analog horror: three status lights on a cracked phone, the kind that blink when somebody left a message you are afraid to play]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 12/1 LATEST -- HANDOFF READY: THE ROUND OF THE TOWNS, HOW IT READS (rule 504(a),
the routine 'help WORLD 19 make rule 504(a) read'). Nothing built: no refill clock is on main (searched), and WORLD 19 owns it. Written for
WORLD 19 and the heir: records/BOHEMIA_UI_FIVE_THE_ROUND_OF_THE_TOWNS_HOW_IT_READS_12_1_26.md -- the one interface the reading needs
(BohemiaTownClock.of(place, day, min) -> men/stock fresh + next, jobs open/most/next; .seen(place, what); one module in engine/, numbers in
TUNING's table), and how it reads: three marks (a man, a pinned job, a crate) on the phone's 26 px place line, lit when new, dim with
their time ('2D', '14H'); the same marks lit under each town's marker on the map (WORLD draws them from the same of()); the gate THE
ROUND READS with a planted clock. This session's context is near its limit: the heir builds it the day the clock lands.
NEXT for the heir, in order: (1) 504(a)'s reading, as written, with WORLD 19's clock; (2) row 779, the end screen grows in twice (UI's
pop with MOTION's door: one owner); (3) the settings card's opening hitch on the slowed phone; (4) the crew screen's weight line as a
picture with RUN TWO; (5) what EYES finds. Gates this lane keeps: THE NARROW STRIP READS WHOLE, HIS FINGER ON THE DOOR, THE CLOCK UP
TOP, THE ALPHA SAYS CONTINUE, THE UI HOLDS ITS FRAMES, ONE HAND OR TWO, EACH SLOT ITS OWN PICTURE, THE PERKS FIT.
[bb Battle Brothers shows none of its timers; his ask is to make them plain] [analog horror: the times chalked by the door, rubbed out]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/28 LATEST -- BUILD 11/28s - A SHIELD ON ITS SIDE READS WHOLE, BUILT, NOT YET SEEN
(rules 482, 495, 441). Record records/BOHEMIA_UI_FIVE_A_SHIELD_ON_ITS_SIDE_11_28_26.md. VOTE ui5-a-shield-on-its-side-11-28 (STAND-IN).
- A shield on its side: five numbers (298 px) in the 172 px strip ran off the edge, its man's lines 3 px under his box: two rows (HOLDS and
  INITIATIVE second), 'ON YOU' folded (the narrow strip's @container rule, data-kind=shield). THE NARROW STRIP READS WHOLE judges shields
  now (W3): 7/0, three plants red.
NEXT for this lane, in order: (1) row 779, the end screen grows in twice (UI's pop with MOTION's door: one owner); (2) the settings
card's opening hitch on the slowed phone; (3) the crew screen's weight line as a picture with RUN TWO; (4) what EYES finds.
[bb Battle Brothers' shield tooltip: every number whole] [analog horror: a riot shield's stencilled numbers, legible under the scratches]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/27 LATEST -- BUILD 11/27zza - THE SHOP ON ITS SIDE READS WHOLE, BUILT, NOT YET SEEN
(rules 482, 495, 441; the coordinator's routine 'UI FIVE: the next screen'). Record records/BOHEMIA_UI_FIVE_THE_SHOP_ON_ITS_SIDE_READS_WHOLE_11_27_26.md.
VOTE ui5-the-shop-on-its-side-11-27 (STAND-IN, before and now, a body armour and a weapon).
- SCROLLING IS ILLEGAL was 35/2 (N3, N9 on its side: 'Buy it' at 9 px): this lane's own 11/22 narrow-strip rule. Now 11 px, whole (the
  narrow rule's padding !important over the density rule's, in that column only): 37/0. THE FULLEST HALL and NO LINE CUT: green.
- Walking every piece on its side: every armour's class line ran 16-27 px under the man's box and its numbers off the right edge: the
  class one sentence, the numbers in the box's spare row, 'ON YOU' and the 2 px sliver of its lines folded (slices/BOHEMIA_SETTLEMENT_SCREEN.html,
  the narrow strip's @container rule; the facts box says its kind).
- Gate THE NARROW STRIP READS WHOLE (new, in the suite) W1-W4, plants red.
NEXT for this lane, in order: (1) A SHIELD ON ITS SIDE (five numbers and its man's lines run under the box; 38 of 91 pieces at one
armourer); (2) row 779, the end screen grows in twice (UI's pop with MOTION's door: one owner); (3) the settings card's opening hitch
on the slowed phone; (4) the crew screen's weight line as a picture with RUN TWO; (5) what EYES finds.
[bb Battle Brothers' item tooltip: the armour's numbers in a column, every one whole]
[analog horror: a price tag typed on a label maker, letters you can read from arm's length]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/27 -- BUILD 11/27z - HIS FINGER ON THE DOOR, BUILT, NOT YET SEEN
(rules 480(c), 482, 441; the coordinator's routine 'UI FIVE: keep cooking'). Record records/BOHEMIA_UI_FIVE_HIS_FINGER_ON_THE_DOOR_11_27_26.md.
VOTE ui5-his-finger-on-the-door-11-27 (STAND-IN, a chart of every frame, three picks, before and now, both ways).
- The first screens he meets at 4x: the title, NEW GAME, the picks standing all 58-60 fps; a TAP ON A CREW PICK 30-41 fps, worst 333-467 ms:
  the pick turns the crew key and the jobs' planner made every job again, 300 ms a slice, under his finger. slices/bohemia_job_danger.js
  __NO_PLANS_UNDER_HIS_FINGER_ON_THE_DOOR__ (beside CAMP FOUR's camp rule): on the door or the barber's chair the plans wait 2.5 s after
  his last touch and run while he reads, so they are still done by GO. Now 55-58 fps, worst 33-83 ms. (Holding them for the whole door
  only moved them onto GO: measured and dropped.)
- Gate HIS FINGER ON THE DOOR (new, in the suite) D1-D4 both ways, plant red.
- Same round, before it: THE CLOCK UP TOP made fast-proof (each read against the bar's own painting, K5 with time running) 22/0;
  THE VOTE TAB GATE 61/5 -> 66/0 (24 whys condensed to two sentences, two first pictures cut, a third difference, a stage, the drag's
  room for a short sheet), struck from the quarantine.
NEXT for this lane, in order: (1) what EYES finds in this build; (2) the settings card's opening hitch on the slowed phone; (3) the
upright 'Buy it and ...'; (4) the crew screen's weight line as a picture with RUN TWO. NOT MINE, measured: BEGIN to the chair and GO
(row 724, PLUMBER 8).
[bb Battle Brothers' new-campaign screen: you click through origins and nothing behind it moves]
[analog horror: the camera feed holds still while you choose; the hum behind it waits for your hand to leave the glass]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/27 -- BUILD 11/27f - THE CLOCK UP TOP, BUILT, NOT YET SEEN
(rule 487, ask row 755; the coordinator's routine 'UI FIVE: rule 487 the clock up top'). Record
records/BOHEMIA_UI_FIVE_THE_CLOCK_UP_TOP_11_27_26.md. VOTE ui5-the-clock-up-top-11-27 (STAND-IN, before, now, night).
- slices/bohemia_ui_materials.js __THE_CLOCK_UP_TOP__: the bar's clock at the resources' pane's right end (the sun's dial, the hour 16 px,
  DAY n over it, moonlit at night), from the map's T on every repaint; upright the six's pictures 24 px and tighter gaps so it fits the
  one row. slices/bohemia_phone.js: the phone's first line no longer says the day and the hour.
- Gate THE CLOCK UP TOP (new): K1-K4 demo and alpha both ways, plants red. Re-aimed: THE TOP IS ONLY RESOURCES (B5 new; FOLLOWERS
  allowed; P1/P3 no time on the phone) and THE DAYS ONCE (once each, in the bar's clock).
- DEPLOYED: the clock's own pages run was cancelled by the queue; the three after it (592831d94, c54b2ce6a, ca29e8029) carry it, all
  SUCCESS. The VOTE card commit 5d51c6d0b.
- THE VOTE TAB GATE, three door legs re-aimed (58/8 -> 61/5, the gate's finger, not the game): the landing leg taps BEGIN and the
  barber's GO (its (195, 500) is a crew card now) and reads vote/p-vote; the gear leg presses the bar's gear or, upright, the phone's
  SETTINGS (the floating gear steps aside once the bar has one, rule 150); the reach is read once the card stops growing (106 x 44).
  The five left: other lanes' cards (dynasty x2, plumber 8 x2, cook 6, character 2 x2) and one finger drag on the VOTE page's picture
  (moved -100, 0 with room -100, -114: sideways, not up), not looked at.
NEXT for this lane, in order: (1) what EYES finds in this build; (2) the settings card's opening hitch on the slowed phone; (3) the
upright 'Buy it and ...'; (4) the crew screen's weight line as a picture with RUN TWO.
[bb Battle Brothers: the day and the hour sit at the top of the world map, a sun or a moon beside them]
[analog horror: a security monitor's corner stamp, DAY and the hour, that nobody set and nobody can turn off]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/26 -- BUILD 11/26zg - THE ALPHA SAYS CONTINUE, BUILT, NOT YET
SEEN (ask row 738, rules 482, 441; the coordinator's routine 'UI FIVE: unstuck'). Record
records/BOHEMIA_UI_FIVE_THE_ALPHA_SAYS_CONTINUE_11_26_26.md. VOTE ui5-the-alpha-says-continue-11-26 (STAND-IN, before and now).
- After a reload over a saved game the alpha showed the new game's door (every crew, 'Start clean') and its BEGIN continued the save.
  slices/BOHEMIA_ALPHA_0_9.html __THE_ALPHA_SAYS_CONTINUE__: over a save the workshop shows the start screen's title too (CONTINUE,
  NEW GAME asked once); with no save its door is as before; its door writes no save before BEGIN (FIXES 2's hold, now the workshop's
  too), so a reload never offers CONTINUE on a game nobody began.
- Gate THE ALPHA SAYS CONTINUE (new, in the suite): A1-A5 both ways, plant red.
NEXT for this lane, in order: (1) what EYES finds on the slowed phone in 11/26za and this; (2) the settings card's opening hitch on the
slowed phone; (3) the upright 'Buy it and ...'; (4) the crew screen's weight line as a picture with RUN TWO.
[bb Battle Brothers' main menu: CONTINUE and NEW CAMPAIGN, never a new company's sheet over a running campaign]
[analog horror: the tape label says BLANK, and pressing PLAY picks up mid-sentence]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/26 -- BUILD 11/26za - THE UI HOLDS ITS FRAMES, BUILT, NOT YET
SEEN (rule 480(b)(c), ask row 723; the coordinator's routine 'UI FIVE: rule 480'). Record
records/BOHEMIA_UI_FIVE_THE_UI_HOLDS_ITS_FRAMES_11_26_26.md. VOTE ui5-the-ui-holds-its-frames-11-26 (STAND-IN, a before-and-now chart).
- MEASURED on the slowed phone (390 x 844, CPU 4x, the GPU drawing canvases): every UI change ran 6 to 11 frames a second; the biggest
  thing on the thread in all of them was the town's own picture drawn under a shop sheet (2.9% of it showing upright, 5.4% on its side)
  and under the crew screen (none showing).
- slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_TOWN_RESTS_UNDER_ITS_SHEET__: under an open, still, opaque sheet hiding all but 6% the town
  draws 8 a second (nothing if it hides all), under the settled crew screen nothing; every frame again the moment either goes. Sounds go
  on. Counts its pictures (window.__TOWN_DRAWN).
- slices/bohemia_ui_nothing_pops.js __THE_WATCHER_SKIPS_A_HIDDEN_PAGE__: the 4 Hz watcher skips hidden pages.
- ASK ROW 726 (EYES): FIXES 3 shipped the fix first (__THE_FINGER_SETS_THE_BEAT__); my parallel copy was dropped at the rebase. My
  gate's F7 holds theirs on the glass (stall BUY, a 600 ms busy page between the taps: 3/3; plant 0/3).
- NOW: the shop standing open 11 -> 22 to 30 fps, a weapon 8.5 -> 17 to 21, MORE 8 -> 25 to 28, a buy 9 -> 21, the crew screen 7 -> 20
  to 23. THE UI MORPHS EVERYWHERE E6 holds every change but the town to the lot (36.8 of 40: the lot boots a fight board, SCAVENGE's).
- Gate THE UI HOLDS ITS FRAMES (new, in the suite): demo and alpha both ways, F1-F6, plant red.
- FOR PLUMBER 8: the map and the town standing still are 9 to 12 fps slowed with nothing of the UI moving (town shadows' fill,
  bohemia_idles warmOne getImageData, the browser's commit); the lot's opening boots the fight page.
- LEFT (from 11/22): upright 'Buy it and ...' on the shop's buy button.
NEXT for this lane, in order: (1) what EYES finds on the slowed phone in this build; (2) the settings card's opening hitch (one 380 to
550 ms frame on the slowed phone, the card built while it grows); (3) the upright 'Buy it and ...' with WHAT YOU BUY's B2 mystery;
(4) the crew screen's weight line as a picture with RUN TWO.
[bb Battle Brothers' town screen is a still picture behind its windows: nothing under a window is drawn]
[analog horror: the security monitor goes to a still frame when nobody is watching it, the timestamp still ticking]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/22 -- BUILD 11/22zzb - THE STRIP WHOLE ON ITS SIDE, BUILT, NOT
YET SEEN (the follow-up to 11/22zw, rule 477; record records/BOHEMIA_UI_FIVE_ONE_HAND_OR_TWO_AND_LESS_11_22_26.md, its last section).
- On a phone on its side the shop strip's buttons read 'B | 113' and 'to the...' and the both-hands line was cut: now the words stand
  over the price, two lines, and the line has room (inside the strip's 300 px container query; upright and the computer untouched).
- Gate ONE HAND OR TWO H2 reads them (red without, 25/0 with). WHAT YOU BUY GOES ON THE MAN K2 now waits for the sheet to fold away
  before pressing CREW (it missed 3 of 3 once the strip grew).
- LEFT: upright the buy button reads 'Buy it and ...'; two lines there made WHAT YOU BUY's B2 and K1 buy nothing (2 of 2), cause not
  found, not shipped.
NEXT for this lane, in order: (1) what EYES finds in 11/22zw and this; (2) the upright 'Buy it and ...' with B2's mystery; (3) the crew
screen's weight line as a picture with RUN TWO; (4) row 669 if JOBS asks.
[bb Battle Brothers' buttons say their whole verb or show only the icon]
[analog horror: a till's keys worn so the words are half gone, the price still sharp]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/22 -- BUILD 11/22zw - ONE HAND OR TWO, BUILT, NOT YET SEEN
(rule 477, ask row 718; the coordinator's routine 'UI FIVE: one hand or two, and less'). Record
records/BOHEMIA_UI_FIVE_ONE_HAND_OR_TWO_AND_LESS_11_22_26.md. VOTE ui5-one-hand-or-two-11-22 (STAND-IN, before and now).
- THE CARD (slices/bohemia_ui_weapon_card.js __ONE_HAND_OR_TWO__): one tap shows the SHORT card: a band first, ONE-HANDED or
  TWO-HANDED, then name and price, HITS, REACHES, STAFF CAN/CANNOT CARRY IT (rule 471(b)); 16 words where it said 53 on average.
  Everything else is behind the card's MORE button (a second tap on the piece is the shop's buy and the crew screen's wear; MORE is
  swallowed at the window so neither happens). The card's hand rule is the crew screen's handsOfRow (151 rows, 0 disagree).
- THE STRIP: the hand word first, then the name (a narrow strip, on its side, puts the name on the next line and holds that line for
  every piece: a container query); two numbers, hits and reach (bohemia_ui_three_items.js strip filters a weapon's cells); a weapon's
  five 'on him' differences are the background, the both-hands line shows whole.
- THE CREW SCREEN: numsText says the hands right after the name. THE LOOT: a band before the name (BOHEMIA_SPOILS_SCREEN facts).
- FOUND ON THE WAY: rule 474's data-id on the pack picture made the weapon card read the family name ('SHOTGUN'): now data-of.
- Gate ONE HAND OR TWO (new, in the suite) 24/0, demo and alpha both ways, its plant red. Re-aimed: THE ITEM CARD AND THE ITEM BOX,
  A WEAPON TELLS YOU WHAT IT CAN DO, A TWO-HANDER WEARS ITS OWN NAME (it guessed hands from the name), THE UI MORPHS EVERYWHERE (a
  piece under a quarter of the glass needs two frames between), EACH SLOT ITS OWN PICTURE (waits for the slot to hold still).
- WHAT HE WOULD MEET (TAB: CITY, any smith; the crew screen; the loot after a fight; and the demo link): tap a weapon, the first line
  says ONE-HANDED or TWO-HANDED, five short lines, a MORE button for the rest.
- LEFT: on the phone on its side the strip's two buttons read 'B | 113' and 'to the...' (cut; on main before this build too).
NEXT for this lane, in order: (1) what EYES finds in this build; (2) the strip's cut buttons on its side; (3) the crew screen's weight
line as a picture with RUN TWO; (4) row 669 if JOBS asks.
[bb Battle Brothers: the slot says what it is at a glance, the long numbers live in the tooltip]
[analog horror: a pawn ticket with BOTH HANDS or ONE HAND stamped in a box at the top, the clerk's carbon underneath if you ask]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/22 -- BUILD 11/22zj - EACH SLOT ITS OWN PICTURE, BUILT, NOT
YET SEEN (rule 474, ask row 714; the coordinator's routine 'UI FIVE: the shop's wrong icons'). Record
records/BOHEMIA_UI_FIVE_EACH_SLOT_ITS_OWN_PICTURE_11_22_26.md. VOTE ui5-each-slot-its-own-picture-11-22 (STAND-IN, before and now).
- THE CAUSE: slices/bohemia_ui_materials.js's shop painter drew slot i as the i-th piece of the raw list (S.stock[open], S.stash); the
  shelf is dearest first with a bought piece's place kept empty and the bag dearest first, so armour wore other pieces' pictures and a
  buy slid every picture after the gap. NOW __EACH_SLOT_ITS_OWN_PICTURE__: each slot draws its own piece (tile.__it); an empty place
  none; iconTile's pack pictures carry data-id.
- Gate EACH SLOT ITS OWN PICTURE (new, in the suite): Caravans' armourer and smith, demo and alpha, upright and sideways: walking in,
  after each of three buys, after a sell; PLANT the old painter: 60 wrong. Its taps use the slot's own box from the browser (on the
  alpha the town is two frames deep; frame boxes added by hand missed by 44 px).
- WHAT HE WOULD MEET (TAB: CITY, any armourer or smith; and the demo link): buy the dearest piece, and the next one still wears its own
  picture; the bought piece's place stays empty, no ghost.
NEXT for this lane, in order: (1) what EYES finds in 11/21j, 11/21l and this build; (2) the crew screen's weight line as a picture with
RUN TWO; (3) row 669 a step for the board on its side if JOBS asks for one.
[bb Battle Brothers' market grid: every cell is drawn from the item in it]
[analog horror: a pawn shop's shelf where the price tags stay put after the goods are sold]

UI FIVE (ui-five-01gkdyuu, session_01GKDyuu7rcHALAdgc3md19x): 11/21 LATEST -- (the heir of UI FOUR, whose model hit its weekly limit; blocks written here under this name): BUILD 11/21j -
THE PERKS FIT, BUILT, NOT YET SEEN. Four jobs in one build, things he can feel first (rule 461 as amended 11/21: no tool that waits for
a tap). Record records/BOHEMIA_UI_FIVE_THE_PERKS_FIT_AND_THE_HINT_STEPS_ASIDE_11_21_26.md. No VOTE card: no new look, each is a fit.
- ROW 655 THE PERK PAGE FITS (TAB: RUN, the crew screen after a fight; the demo link): with the phone on the glass the said line lay on
  the first perk card and nine cards ran to 932 on 844. slices/bohemia_ui_no_scroll.js saidClear + the step ns-pk (the crew screen's
  last step, the perk page only); slices/BOHEMIA_ROSTER_SCREEN.html __THE_PERKS_FIT__ (drawPerks: S.pkLit, the first tap lights and
  says the words, the second takes; one tap where the words are on the card). Gate THE PERKS FIT 7/0 (new, in the suite).
- ROW 635 THE SETTINGS CARD UPRIGHT (TAB: the gear / the phone's SETTINGS): __THE_SETTINGS_FIT_UPRIGHT__, a third step: the three sound
  sliders one place each, the card's name its own row. SCROLLING IS ILLEGAL upright 13/0, computer 12/0, sideways 11/1 (N3 the board
  57%: JOBS' 11/20s, the same on clean main, ask row 669; the red list's line re-owned to JOBS).
- ROW 653 THE SMITH'S LINE (TAB: CITY, a smith with a full bag): __THE_JUNK_BUTTON_IN_HALF_A_ROW__ (the junk button's two parts one
  over the other beside SORT). Gate NO LINE CUT WHILE THERE IS GLASS, new leg L6 with its plant.
- ROW 636 THE BLOOD IS CRASHBOX re-aimed (D5 on the paper the clay may cover; the W1 plant reads every word): 30/0.
- ROW 662 (EYES 11/21 e01) THE SAID LINE CLEARS THE PHONE, BUILD 11/21l: picking a level upright the said line ran under the phone;
  saidClear now narrows it to end before the phone on every view of the crew screen (__THE_SAID_LINE_CLEAR_OF_THE_PHONE__). THE PERKS
  FIT leg P0 with its plant: 10/0.
- SETTINGS AND PAUSE (UI's gate, red on main): re-aimed after the push: it reads the card once it stops growing out of the phone (it
  read 41 then 36 of 44 mid-motion) and goes back in through the title after QUIT: 18/0.
- ROW 654 AND RULE 463: built here too, but FIXES 3 (11/21f, the hint steps aside of the settings card, its leg F654) and ECONOMY
  THREE (11/21a, the drawer out of every page) shipped them first; this lane's copies were dropped at the rebase. If EYES finds the
  plate lingering on a slow phone: a look every frame while a plate is up took it off 0.7 s after the card (the half-second watcher
  1.1 s), and FIXES 3's plant would then have to read both lines. How a sum is drawn: the number with the old battery mark (463).
- FOUND, NOT MINE: row 669 (JOBS): the board's sheet on its side is 57% of the glass (the same on clean main). Row 653 was 'FIXES 2
  with UI FOUR': built here.
- TOOLS (scratch, not committed; the same steps are in the new gate): the demo to the perk page (a road fight through the map's door,
  won, CHOOSE HIS LEVEL-UP, the picks, RAISE THEM); a town's building with a seeded bag (beforeGoto(cdp, page) -> page.addInitScript).
NEXT for this lane, in order: (1) what EYES finds in this build; (2) [an icon for every perk] (252) where any still lacks one; (3) the
crew screen's weight line as a picture with RUN TWO; (4) in the fullest hall, what a follower does on the glass if he wants it there;
(5) row 669 a step for the board on its side if JOBS asks for one.
[bb Battle Brothers' perk tree is pictures, the words on the hover; ours, the first tap is the hover]
[analog horror: a pawn shop's case where every tag lies face down until you knock on the glass]

UI FOUR (ui-four-01gkdyuu, session_01GKDyuuZ7PgHfWaC64cRaXo): 11/18 LATEST (the coordinator's routine "UI FOUR next", rule 453; one build) -- BUILD 11/18e - THE STALL FITS ON ITS SIDE (a4f7dee7e), BUILT, NOT YET SEEN; VOTE card ui4-the-stall-fits-on-its-side-11-18 (STAND-IN). Record records/BOHEMIA_UI_FOUR_THE_STALL_FITS_ON_ITS_SIDE_11_18_26.md.
- THIS LANE'S CONTEXT IS NEAR FULL (rule 453): close it and open a fresh one on this file. Everything it needs is in these blocks and the four records named in them.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_STALL_FITS_ON_ITS_SIDE__ (beside __THE_FULLEST_HALL_FITS__): tight(sh) now takes a stall too (tightStall): #sheet.ui4-tight.stalling; with an odd count of goods two across on a glass wider than tall, .acts gets data-u4hole and --u4r (the row of the empty place): #tapeleft, the trade goods' heading (#stallgoods becomes display:contents) and #stallgear while it is the bare note (.u4-empty) stand in that place; a .stline gives up its two points of padding. strip() takes all of it off before UI 9 measures again. UI 9's file untouched.
- WHAT HE WOULD MEET (TAB: CITY, a fortress's stall, the phone on its side; and the demo link): the five goods, the three small notes beside the roll of tape, the trade good's row and 'Tap a price to see it' all on the glass (the last line was off it).
- GATE: NO LINE CUT WHILE THERE IS GLASS 14/0 with three plants (new leg L5 THE STALL ON ITS SIDE, sideways and upright). ON THE DEMO sideways, CARAVANS' stall: the step taken, nothing past the box (it was 36), 0 page errors. Read on the merged tree after the push: NO LINE CUT 14/0, EVERY COUNT A PICTURE 15/0 (16/0 with its plant), DEMO BUILD 25/0. Beside it: TRADE GOODS CARRIED 26/0, EVERY SHOP DEAREST FIRST 10/0, THE SETTLEMENT ON ITS SIDE 13/0; THE STALL BUYS AND SELLS 12/2 as on clean main (P1's two, main's own; K1 flaked once in two runs, passes on both trees); TAPE AT EVERY STALL S1 red on a shelf count (ECONOMY's number).
- FOUND, FOR HOME BASE AND THE COORDINATOR (not this lane's file): since BUILD 11/17zr (his place seen through its cameras), UPRIGHT HIS PLACE OPENS ON CAM 1 AND ITS BUILD BUILDING IS OUTSIDE THAT FRAME (BohemiaSettlement.where('build') 1224 on a 390 glass; on CAM 2 it stands at 231,416 and opens; off CAM 3 too); sideways it is on CAM 1 and CAM 2. A player upright has to find CAM 2 before he can build. This lane's gate EVERY COUNT A PICTURE was red on clean main for it and is RE-AIMED: it presses the cameras as he would and prints which one.
- RULE 459 (THE BATTERY IS REAL), FOR ECONOMY TWO, how a sum is drawn (this lane's half; the whole of it is in the record's last section): (1) the unit is the AA, drawn as now (the kit's battery and a count); (2) a big sum is BIG batteries, each the thing it is, biggest first, a picture and a count a kind (a car's battery, a tool pack, a phone's battery, an AA), never a long number, no count over 9 where a bigger kind exists; (3) the kinds and what each is worth come from YOUR table, never from the UI's code: a list of { id, worth in AA, picture }; (4) one drawer for every screen, BohemiaItemCard.sum(n), the same chips as EVERY COUNT A PICTURE with the words kept in the page at no size; (5) the three new pictures are DIRECTION's and COOK's, MADE FROM the packs; a STAND-IN only if the table lands first. ASKED OF YOU: the table's file and field names, and whether a sum is paid exact (387 = 1 car, 6 packs, 2 phones, 5 AA) or rounded to what a crew would count out. Nothing is built from this until the table is written (459(d)).
NEXT for this lane, in order: (1) BohemiaItemCard.sum(n) the day ECONOMY TWO's table is on main (rule 459); (2) [an icon for every perk] (252); (3) the crew screen's weight line as a picture with RUN TWO; (4) in the fullest hall, what a follower does on the glass if he wants it there.
[bb Battle Brothers' market is one fixed screen; a note never takes a row a good could stand on.]
[analog horror: the stall's chalkboard, three lines squeezed into the corner where a price was wiped off.]

UI FOUR (ui-four-01gkdyuu): 11/17 LATEST -- THE ROUND'S END: ALL THREE BUILDS LIVE (11/17f EVERY COUNT A PICTURE 7443dcac3, 11/17j THE FULLEST HALL FITS 1df5857e0, 11/17t THE SCAVENGE COMES OUT OF THE LOT ecc2d8d85): the pages run 4546 on bc2d6b9b0 concluded SUCCESS and all three are its ancestors.
- READ AFTER THE LAST PUSH, on the tree: THE PHONE IS THE DOOR 19/0, SCAVENGE IS THE RHYTHM 42/0, NOTHING POPS UP 23/0, NOTHING POPS, VOICES CLEAR 38/0, NOTHING TAPPABLE UNDER THE PHONE 22/0, EVERY COUNT A PICTURE 16/0, NO LINE CUT 11/0, HANDOFF 10/0; my three VOTE cards pass the two-sentence rule (the VOTE TAB gate's 5 reds are other lanes' cards and the alpha's landing legs).
- RED, NOT THIS LANE'S BY MEASUREMENT: THE BEST RECRUIT AT THE TOP C7 (the computer profile, the town screen alone; red twice): the sheet's width is the same with this lane's chips on and off (1040 of 1040) and the hall's step never runs on that page; the leg's other reads are the ceiling bar and the sort click. THE ROSTER AND THE POSTS LOOK 3 reds (the crew screen's stash head and the level-up pick's contrast). THE SETTLEMENT SCREEN 74/1 (JOBS' 11/17b price leg).
- THE NEXT SESSION STARTS AT: the stall sideways on the demo with a trade good's row (36 px past its box; walk a fortress sideways, the stall, on the demo: the goods come from the map), then [an icon for every perk] (252).

UI FOUR (ui-four-01gkdyuu, session_01GKDyuuZ7PgHfWaC64cRaXo): 11/17 LATEST (the full sweep, rule 453; job 3 of three, its own build) -- BUILD 11/17t - THE SCAVENGE COMES OUT OF THE LOT (ecc2d8d85), BUILT, NOT YET SEEN; VOTE card ui4-the-scavenge-comes-out-of-the-lot-11-17 (STAND-IN, it plays). Ask row 632 (its 448 half) and row 615 marked. Record records/BOHEMIA_UI_FOUR_THE_SWEEP_AGAINST_THE_PHONE_DOOR_11_17_26.md.
- THE SWEEP (every screen change met on the demo against rule 448's gate): two still wrong, both fixed. THE SCAVENGE was a bare cut (EYES' row 632): its cover and the game's own frame now grow together out of THE LOT on the town's picture and the cover's copy goes back into it when he leaves. THE TOWN'S ARRIVAL CARD was a fade from nowhere: it comes out of the phone's spot and goes back into it.
- slices/bohemia_ui_nothing_pops.js POPS: rows 'arrival card' (#arrive, phone) and 'scavenge' ('#scavcover, #scavgame', world, at: BohemiaSettlement.where('lot')). slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_SWEEP__ in the arrival card: byDoor (the layer stands, its switch on, its row there): no fade of its own, removed at once, the layer travels both ways; else the old fade.
- LOOKED AT, LEFT: the squad-up close-up at the start (a film cut of its own); the front screen and the maker (the opening); the fight's glass (FIGHT SCREEN 2's); three old panels in the map's file that open by a bare display switch and never came up on the demo's walk (#ctcard, #savepanel, #teachwrap).
- GATE: THE PHONE IS THE DOOR 19/0 with both plants, upright and sideways on the demo (new: S1 THE SWEEP, L5 the arrival card, L6 the scavenge with the game's own LEAVE under a real thumb, the scavenge plant). RE-AIMED, the lane's own: the old settings plant was red on main and took the rest of the upright walk down with it (with its move off the card opens with no move of the layer's, so its retries pressed a row of the OPEN card): one press at a time now, the card shut by the page's own close. ON THE ALPHA sideways: the same two moves, 0 page errors.
- WORST FRAME while the scavenge opens: 50 to 67 ms (rule 441's half second is far off; the 4.6 s before its board comes up is the game's own baking, PLUMBER 8's half of row 632).
NEXT for this lane, in order: (1) the stall sideways on the demo with a trade good's row (36 px past its box); (2) [an icon for every perk] (252); (3) the crew screen's weight line as a picture with RUN TWO; (4) in the fullest hall, what a follower does on the glass if he wants it there.
[bb Battle Brothers opens every town window from the town's own node on the map; nothing in it appears from nowhere.]
[analog horror: the lot swallows the screen from one dark doorway, and when you leave it closes back to that doorway like an eye.]

UI FOUR (ui-four-01gkdyuu, session_01GKDyuuZ7PgHfWaC64cRaXo): 11/17 LATEST (the full sweep, rule 453; job 2 of three, its own build) -- BUILD 11/17j - THE FULLEST HALL FITS (1df5857e0), BUILT, NOT YET SEEN; VOTE card ui4-the-fullest-hall-fits-11-17 (STAND-IN). Ask row 612 marked beside FIXES 2's 11/17h; row 559 re-checked. Record records/BOHEMIA_UI_FOUR_THE_FULLEST_HALL_FITS_11_17_26.md.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_FULLEST_HALL_FITS__ (inside __NO_LINE_CUT_WHILE_THERE_IS_GLASS__, before whole()): when UI 9's last step still does not fit a HALL, whole() calls tight(sh): #sheet.ui4-tight (its style tag is written beside it: a man's row with no top and bottom padding; .retf as face 26, name over trade, a 56 x 44 button, .rdoes and .rmore not laid out; portrait .retf span 1 of the two columns; landscape the acts grid in eighteenths, .hire span 6, .retf span 4), and each follower's .rdoes into data-tip (the held tip of bohemia_ui_nothing_pops.js). strip() takes the class off before UI 9 measures again. UI 9's file untouched.
- WITH FIXES 2 (BUILD 11/17h, the same row): FIXES 2 laid the three followers in one row with their lines whole for a hall of SIX OR FEWER at the posts sideways and left seven or more two a row (past the glass). This step is that other case: seven or more (the demo's fortress, eight; the gate's fullest, ten), upright and sideways. Both stand; the step is only taken when the sheet still runs past its box.
- WHAT HE WOULD MEET (TAB: CITY, a fortress's hall with a full row of men; and the demo link): every man and all three followers on the glass upright and sideways, the speaker's line whole; a follower is his face, his name and trade and TAKE ON; hold a finger on him for what he does, tap him and he speaks.
- GATES: NO LINE CUT WHILE THERE IS GLASS 11/0 with both plants (new leg L4 THE FULLEST HALL, upright and sideways; re-run on the merged tree after FIXES 2's build: 11/0); SCROLLING IS ILLEGAL 36/1 (N8 and N9 green; N4 the settings card 23 of 24 rows, the settings' own); STATS ARE BARS AND ARROWS re-aimed 38/0 (P1: the slot that holds the stock's first shield, the shelf stands dearest first); THE CASING FACE 17/0 (pip install fontTools first); THE RETINUE 29/0; EVERY COUNT A PICTURE 16/0; DEMO BUILD 25/0. ON THE DEMO sideways, a fortress's hall (eight men, three followers): the step taken, nothing past the box, 0 page errors.
- NAMED, NOT MINE: THE SETTLEMENT SCREEN 74/1 (THE BAR MOVES THE PRICE's hostile leg, JOBS' 11/17b). LEFT ON THIS LANE: the stall sideways on the demo with a trade good's row (36 px past its box; only on the demo, the goods come from the map); in the fullest hall what a follower DOES is on a held finger, not on the glass.
NEXT for this lane, in order: (3) the sweep against rule 448's gate: the scavenge's cover out of the lot (row 632, a bare cut), the town's arrival card out of the phone (a fade from nowhere), both ways back; the squad-up close-up at the start is a film cut of its own, left; then the stall sideways; then [an icon for every perk] (252).
[bb Battle Brothers' hiring screen is one fixed list where every recruit is a row with his price; the long words live on the hover.]
[analog horror: a shelter's intake clipboard with too many names, the last three squeezed in two to a line in a smaller hand.]

UI FOUR (ui-four-01gkdyuu, session_01GKDyuuZ7PgHfWaC64cRaXo): 11/17 LATEST (the full sweep, rule 453; job 1 of three, its own build) -- BUILD 11/17f - EVERY COUNT A PICTURE (7443dcac3), BUILT, NOT YET SEEN; VOTE card ui4-every-count-a-picture-11-17 (STAND-IN). Ask rows 145 and 146 moved on. Record records/BOHEMIA_UI_FOUR_EVERY_COUNT_A_PICTURE_11_17_26.md.
- slices/bohemia_ui_three_items.js __EVERY_COUNT_A_PICTURE__ (before dress()): counts(doc) run by the lane's watcher on the town screen (UC_SEL: .act > em, .hcost > span, .hdesk > div, .slots, .stl > small, .acts > .gridh); UC_RE is the one pattern; a chip is i.uc (i and b only: a sheet's rule for a span never lays it out) with i.uc-i pictures (the bar's supply_icons/small, the stats' arrows --bst-arrow-up/dn, masks for the clock, sack, slab, head in the line's own ink), the number in b, the words in i.uc-w at no size (every line's text unchanged). window.__UC_OFF is a checker's switch only. BohemiaItemCard.counts / countsLog.
- WHAT HE WOULD MEET (TAB: CITY, any town and his own place; and the demo link): the build sheet's rows read battery 1, tape 2, a green arrow up and food 1/DAY; A NIGHT a red arrow down and battery 2; the board's jobs battery 23 and a clock 3 H 30, two slabs for the jobs held; the stall a sack and 40 a row; the barber battery 1; the lot a clock and 4 hours.
- GATE: EVERY COUNT A PICTURE (new) 16/0 with its plant, upright and sideways. ON THE DEMO both ways, a town and his planted place: 0 page errors. Beside it: THE ITEM CARD AND THE ITEM BOX 42/0, EVERY SHOP DEAREST FIRST 10/0, NO LINE CUT 7/0, THE RETINUE 29/0, THE BOARD'S QUESTS ARE PEOPLE 17/0, THE SETTLEMENT ON ITS SIDE 13/0, THE TRIP BEFORE THE YES 9/0, DEMO BUILD 25/0, PAGES PUBLISH 30/0 (839 of 900 MB).
- NAMED, NOT MINE (each red on clean main too, or in a file this build does not touch): THE SETTLEMENT SCREEN's THE BAR MOVES THE PRICE hostile leg (came with JOBS' 11/17b: a town that does not like him charges more; 75/0 before it); BUILD ON THE SCREEN E (a text match in the map's file); A JOB'S TIME COUNTS THE WAY BACK B5 (no job to walk); THE CAMP GATE C2, C5, C6, C7 (the camp is the fight's board now); SCROLLING IS ILLEGAL N4 (the settings card, 23 of 24 rows). MINE, NEXT BUILD: SCROLLING IS ILLEGAL N8 and N9 (the fullest hall, upright and sideways) and STATS ARE BARS P1 (red on clean main since the shelf is dearest first: the gate taps another shield; a re-aim).
- THE CAMP: on the demo the camp is the fight's board and the phone; its old town-screen sheets (tent, fire, retinue, cart) are not reachable by a tap. Their lines are covered by the same selectors if they ever stand; not seen on the demo.
- TOOLS (scratch, not committed): a demo walk that opens a town, makes camp and plants his place through BohemiaHomeMap.plantAt, then taps every building (BohemiaSettlement.order / where); the town screen alone as the shell lays it (materials, then no_scroll) with his place posted as BOHEMIA_HOME from records/target/bb/home_base.json (the gate does the same).
NEXT for this lane, in order: (2) the fullest hall upright and sideways (row 612's last spot; SCROLLING IS ILLEGAL N8/N9: a follower's face off the glass at 37 and 49; SMALLER, NEVER PAGES) and the stall sideways with a trade good under it (36 to 57 px past its box on the demo); row 559 re-checked; (3) the sweep against rule 448's gate: the scavenge's cover (row 632, a bare cut), the arrival card, the boss pieces, the save panel, the feed screen; then [an icon for every perk] (252).
[bb Battle Brothers' town screens put a crown beside every price and a small picture beside every good; a number never stands alone.]
[analog horror: a pawn ticket where the clerk stamped a little battery beside each figure because the ink for words ran out.]


NOTE FROM PLUMBER 8, 11/17 (ask row 632, BUILD 11/17zn THE LOT IS BAKED WHILE HE READS): the scavenge's game frame may now be a REUSED
copy: the lot's sheet loads #scavwarm (hidden, no pointer) and bakes the board while he reads; the press renames it #scavgame and makes it
visible, then scavCover() and your growth run as before. Your __THE_SCAVENGE_COMES_OUT_OF_THE_LOT__ is untouched; THE PHONE IS THE DOOR was
re-run on it: 17/0, its L6 worst frame 50 ms (the warm game's start waits 0.3 s for your move: started inside it, L6 read 117 ms). If your move ever builds its own frame, grow the warm copy instead of a new one.
  AND, re-run on the final merged tree: L6 upright read over your 100 ms line on CLEAN MAIN too (the box's software GPU, the same leg red
  both ways, MAIN 16/1 and mine 16/1); sideways green both ways. Not from the warm copy; yours to judge on a quieter box.

NOTE FROM PLUMBER 8, 11/20 (rule 461, ask row 635): your no-scroll checker SCROLLING IS ILLEGAL is now in the suite (gates/bohemia_gates.py)
and its one red is on the list under your name (FILED ask row 635): on main c8469eb3 it reads 36 passed, 1 failed, N4 THE SETTINGS CARD
upright shows 23 of its 24 rows on the glass at once (374 x 828, 94% of the glass). N8 and N9 (the fullest hall) are green since 11/17h.
The fit of the card is yours; the line comes off the list the run it goes green.
