# UI SEVENTEEN: ONE LOOK, THE PHONE IN SIGHT (VAMILY rules 607, 597(f), 565, 238, 609, 615; screen laws 2, 3, 8, 16; SWEEP ONE #10 and #11; HUNT ONE #12)
# BUILD 12/13l - ONE LOOK, THE PHONE IN SIGHT (20f84722d on main; VOTE card ui-seventeen-one-look-12-13). TAB: RUN (the settings from the phone's SETTINGS app; any camp; the phone's pages; the title).

## 0. HIS WORDS
Paolo 12/12 (the full suite): 'organize things, clean things up, make the aesthetic of many things very similar. You haven't done the full VHS
UI vibe when I play on my phone... A lot of the text is like old text: watch out for elements that are part of past UI updates... if you have
data to show, just have some VHS horseshit behind it at a low opacity... I'm tired of these fat-ass buttons, I like it smaller than you do.'
Paolo 12/13: 'so many things that need to be connected a lot better... these inconsistencies is really breaking my heart.'
THE LANE'S BOUNDS (the coordinator's brief): the phone's apps (their own panels, never the phone or its main keys), the camp screens, the
settings, the title, old text. NOT TOUCHED: the town's frame, the spoils, the crew bag and teach lines (SWEEP TWO), the shop's lists (STORE
TWO), his place's screens (HOME BASE THIRTEEN), the map's labels (MAP TWO), the fight (FIGHT SCREEN SEVENTEEN).
The look applied is UI SIXTEEN's, researched first (records/BOHEMIA_UI_SIXTEEN_THE_SWEEP_12_12_26.md sections 1 to 4, rule 556): data on THE
GHOST (20 to 40 percent), the camera's white letters with their edge, the dark key with its thin white frame, amber for the one thing picked,
a key drawn small (32) and pressed by a thumb (44).

## 1. EVERY APP ON THE PHONE, LISTED FIRST (slices/bohemia_phone.js draws them; the phone's shell and main keys were not moved)
THE HOME FACE: PLAY (hold: the speed slider) and HEAL / CAMP, the two big keys; the band (LEAVE in a town, HIT THE ROAD and MAP at camp, YOUR
PLACE); the row: CREW, RELATIONS, WHAT IS NEXT (the flag), SETTINGS; the feed strip (a tap opens THE FEED). THE PAGES (each opens on the
phone's own glass, its back arrow at the top): THE FEED (the company's card, the goal, the posts, three filters), RELATIONS, WHAT IS NEXT,
MAIN QUEST, YOUR PLACE, WHO FIGHTS (a road event's pick), SCAVENGE (the scavenge game, SCAVENGE ONE's). THE FACES: YOUR COMPANY (the crew
screen's tabs and DONE), THE FIGHT (abilities, the line-up; FIGHT SCREEN's).
MEASURED BEFORE (main 03e643f12, the demo, upright with the island's safe area and on its side):
- THE FEED: the company's card on bone receipt paper with dark ink, its name in a bone box: the brightest box on the glass, off the tape.
- RELATIONS: words at 6.5 to 8.5 px ('never met' 7 px in a dim brown), UI LEAD ONE's (1) and UI SIXTEEN's NEXT (1), still open.
- WHAT IS NEXT: its lines at 6 px ('3 MEN · A SIGN POINTS TO HIM', 'NOTHING YET. IT COMES TO YOU'), its names 7 px.
- MAIN QUEST and YOUR PLACE: the page's body 7.5 px; the main quest's heads 6.5 px.
- WHO FIGHTS, SCAVENGE, YOUR COMPANY: their keys and rows bone tin (kit 'tin', the bone key) and a receipt plate, the old kit, not the tape.
- The page's head a plain strip with cream letters, no camera edge.

## 2. THE SETTINGS (SWEEP ONE #10, HUNT ONE #12), MEASURED BEFORE
- One card over the WHOLE glass, a near-black wall behind it (rgba .78 to .86), the phone faded to nothing under it (.behind: opacity 0):
  'its own screen' (laws 2, 16). On its side it ran edge to edge, five columns, rows scattered (THE PHONE's head mid-card).
- 'START THE CRISIS NOW (TEST)' in the player's settings (the late game's test door, bohemia_crisis.js door()).
- 'VOTE ON WHAT IS NEW' in the demo, a door to the VOTE tab, which the 9/20 law keeps in the alpha only.
- Its two names (SETTINGS, THE PHONE) on bone receipt chips with tape strips on the card's corners; the volume and light bars fat amber
  blocks; the sliders' handles 26 x 40 bone tags.
- THE SETTINGS GATE red on main: it served slices/ alone while the game now loads engine/ and records/target/ (so the game never came up
  whole: 'BohemiaMoneyWords is not defined', no phone), it pressed BEGIN at a fixed (195, 509), it looked for the 9/5 floating gear and
  swapped to the walked street (dead since 9/28: swapMode threw), and it held every key to a 44 px DRAWING (UI SIXTEEN's finding: 44 is
  the press, not the drawing).

## 3. THE CAMP (screen law 16), MEASURED BEFORE
- The phone stepped out of its corner whenever a camp sheet opened (the fire, a tent, the cart, the retinue): 'a sheet sends the phone
  aside' (10/27) against law 16's one phone in its one place.
- EVERY CAMP SHEET HAD LOST ITS SPEAKER, AND AN EMPTY 'YOU' CARD STOOD OVER THE CAMP INSTEAD. THE CAUSE, FOUND: the town screen declares
  function campSay twice (the camp sheet's own speaker, campSay(body, line), and CAMP SEVEN's line at the top of the camp, campSay(w, hook),
  12/6); the later declaration wins, so every sheet's call drew the top card with no line and the sheet's own face and words never came.
  Measured: #sbody's .who missing on all four sheets; #campwarn up with an empty line. On its side the empty card stood over the retinue's
  head ('FOLLOWERS 0 NOBODY' cut under it).

## 4. THE TITLE (SWEEP ONE #11), MEASURED BEFORE
- CONTINUE pressed while the valley loads: its line 'the valley is still loading' kept the dark ink it had on the old gold slab
  (#0e0a05); the crashbox title took the slab away (rule 357), so the line was a smudge on the night picture, and upright it wrapped into
  two lines under CONTINUE.
- The camera's corner readout (TRAIL 2 · REC, the place, the clock) painted 12 px from the picture's edge: upright it stood under the
  island, the clock on the home bar.

## 5. THE BUILD (where each cause lived, rule 495(e))
- slices/bohemia_ui_materials.js __UI_SEVENTEEN__ (after UI SIXTEEN's layer, the same four ids): THE SETTINGS: the wall behind the card
  clear (.16); the card's names the camera's letters with an edge, not paper; the tape strips off; the sliders a 4 px line and a 10 x 22
  white handle; the level bars a thin band in their press; every press a thumb on the glass over the card's own zoom (44 / --ns-z); the
  phone in sight while the card is up (.behind opacity 1) with its SETTINGS app lit. THE PHONE'S PAGES: the company's card a slip on the
  ghost, its name a dark field with a thin white frame; the crew face's tabs, the picker's keys, the scavenge rows and keys the dark key,
  the one thing picked amber; every reading word on a page at least 8 px of the phone's own pixels (0.8 of THE STANDARD's floor token, the
  phone never grows); the page's head in the camera's letters.
- slices/bohemia_ui_no_scroll.js settingsCard: THE CARD'S GLASS is the free box under the top bar, inside the safe area (its own probe),
  clear of the phone (above it upright, beside it on its side, the phone's own side read from the phone); the card may draw itself down
  to 0.7 to fit it (minZoom); one ORDER for its rows (the sound, the screen, the fight, the phone, the game) instead of the order lanes
  added them. data-u17-place says which way the phone was left free.
- slices/bohemia_phone.js: at camp the phone stays in its corner with a sheet open (a town still sends it aside: SWEEP TWO's frame);
  every frame's html says which screen the game is on (data-boh-screen).
- slices/BOHEMIA_SETTLEMENT_SCREEN.html: the camp sheet's speaker is campSheetSay (its four calls renamed); nothing else in the town's
  frame touched.
- slices/bohemia_crisis.js: the test door never builds in the demo (the alpha keeps it).
- slices/BOHEMIA_ALPHA_0_9.html + tools/bohemia_cut_the_demo.js: the VOTE door and the VOTE surface are marked __ALPHA_ONLY__ and the
  cutter cuts every such block (an opener without its closer stops the cut).
- THE TITLE: the line under a choice in the menu's bone, one line (in the U17 layer of slices/bohemia_ui_materials.js, OUTSIDE the start
  screen's own sheet: rule 358 freezes that block, its four words, their type and their places, and THE LOADING MENU IS FROZEN holds it
  byte for byte: 10/0); slices/bohemia_ui_crashbox.js paints the camera's readout 12 px inside the safe area (its paint code, not the
  frozen sheet).
- OLD TEXT GONE: 'START THE CRISIS NOW (TEST)' and 'VOTE ON WHAT IS NEW' off the player's settings; the empty 'YOU' card off the camp; the
  paper chips and tape strips off the settings card.

## 6. PICTURES (records/target/ui_seventeen/, the demo at his iPhone's size, dpr 2, BEFORE main 03e643f12 | AFTER this build)
SETTINGS.webp (upright and on its side), PHONE_PAGES.webp (home, feed, relations, what is next, main quest, his place), CAMP_UPRIGHT.webp
(at rest, the fire, a tent, the cart, the retinue), CAMP_SIDE.webp, TITLE.webp (CONTINUE while loading, both ways). The VOTE card:
records/target/UI_SEVENTEEN_ONE_LOOK_12_13.webp. The walk that took them: tools/bohemia_ui_seventeen_walk.js (the stranger's kit, never
forked; UW_PARTS, UW_SIDES, UW_DPR, UW_PROBE).
CHECKED AGAINST HIS STANDING SCREEN LAWS, both ways: 1 no new button anywhere (the settings' keys are the card's own; the door is the phone's
SETTINGS app); 2 the phone covers nothing and nothing covers the phone; 3 small, clean, one look; 8 one face speaks at a time (the empty card
gone, the sheet's own speaker back); 10 the card still opens out of the phone's spot (TRANSITIONS ONE's morph untouched); 11 no stat words
touched; 13 no placeholder added; 15 no old asset; 16 the phone in its one place on the settings and every camp sheet.

## 7. GATES (rule 13: the pre-push pass, the gates that read this diff)
- NEW: ONE LOOK, THE PHONE IN SIGHT (gates/ui_seventeen_gate.js, in the suite): 34/0, every leg planted (S1 the doors, S2 one name, R1 the
  title, R2 the phone's pages, R3 the settings, R4 the camp).
- SETTINGS (gates/settings_gate.js): 19/0, RE-AIMED to the newer rules (rule 495(a)): the published folders served, BEGIN by its own
  button, the door is the phone's SETTINGS app (rule 238), the press measured as the drawing and its reach, the phone in sight and the
  card under the bar, no TEST or VOTE door, back in through CONTINUE (rule 594(b)). Red on main before (a throw), green now.
- RE-AIMED: THE CRISIS COMES P1 (the demo has no test door; the war started through its hook), VOTE TAB leg 11 (the cut keeps NO VOTE door:
  the 9/20 law's 'no-door-in-the-demo leg' owed to UI).
- THE STANDARD S3: red on main from other lanes' files (bohemia_phone.js 73 -> 99 and others); this build adds none (its sizes are tokens).
- DEMO BUILD 25/0, PAGES PUBLISH 31/0. The rest of the pass: section 9.

## 8. ROUTED (not this lane's, with the picture or the line)
- HOME BASE THIRTEEN: slices/BOHEMIA_SETTLEMENT_SCREEN.html declares function homeFill TWICE (line ~2829 homeFill(t, o), the {n}/{days}/
  {what} filler; line ~7915 homeFill(line), {of}/{title}/{next}); the later wins, so every {n}, {days}, {what}, {p}, {who}, {dir} in his
  place's lines is left unfilled. The same bug class as campSay (section 3).
- SWEEP TWO: a town's sheets still send the phone aside (SWEEP ONE #5); the camp now keeps it, and the town can follow the same way
  (bohemia_phone.js tickOnce, the one condition). The keeper's line is clamped to three lines (two when tight) with the whole line on a held
  finger (UI 9's fitter): at camp the fire's and the retinue's line end in '...' upright.
- ASSETS ONE: the camp's camera, with a sheet open upright, shows a huge blurred prop across the lower glass (a hand on a stick, a bench),
  seen in CAMP_UPRIGHT.webp, before and after.
- The phone's home face (the feed strip 6.5 px, the job card's 6 to 7 px) and its main keys' bone pictures were left as drawn: the phone's
  shell and main keys are shared (PHONE ONE, the brief).
- DOGS / STORE TWO (the town's kennel, a real defect, not this build's): at SMALL and LARGEST upright the kennel's BUY key stands below the
  glass and the keeper's line is clamped (THE SWEEP's own tool, the same on clean main 03e643f12 and on this build: cut 1, off 1, and at
  LARGEST over 1; the gate's own main pass missed them on its sample, so THE SWEEP's R3 reads red on whichever pass lands the kennel).
- THE COORDINATOR'S THREE (records/BOHEMIA_COORDINATOR_EYES_12_13_26.md, routed to UI SEVENTEEN on main while this lane ran):
  #5 NEW GAME MOVES between title pictures: that is rule 357's own design (each camera feed places his four words in its quiet place), and
  rule 358(b) FREEZES the menu 'any other change waits for his word'. Not changed here. For the coordinator: if he wants one place, that is
  a ruling on the frozen menu (the gate asks for 'NEW RULING' in the commit), and the code is one line in placeWords (keep the first feed's
  place for the title's life).
  #7 BEGIN / WAIT OVER THE HINTS ROW AND THE LOADING LINE ON THE DOOR (also HUNT ONE #20): measured in this lane's walk too (after/
  06_the_front_his_picks.png: BEGIN 722 to 770 over the HINTS keys and 'DEVELOPING'). The door's choice keys are drawn 44 and more; THE KEY
  (32) gives back about 48 px. Not built this round (the next UI lane, with RUN's door).
  #4 THE PERK TREE FAINT OVER A BUSY TOWN: the crew screen's backing under the stats and the tree reads weak against people walking behind.
  Not built this round (ROSTER / PERKS files; the ghost's top of range, .40, and the halo under its words is the likely cure).

## 9. THE PRE-PUSH PASS, AS IT LANDED (rule 13(a); each red compared with clean main 03e643f12 in a worktree, the same gate or tool)
- GREEN: ONE LOOK, THE PHONE IN SIGHT 34/0; SETTINGS 19/0; THE CRISIS COMES 36/0; ALL THE UI IS A TAPE 43/0; THE SETTINGS CARD OPENS IN
  ONE PAINT 31/0; THE LOADING MENU IS FROZEN 10/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0.
- VOTE TAB 63/3: its door's reach re-aimed to the press (green; it was red on main: a 32 drawn key held to 44); the three reds are other lanes' cards in
  the registry (world29 cards without a kind, transitions-one-the-pop-12-12 and perks-one-the-tree-12-13 over two sentences, the first
  without a stage), not this build's.
- THE SWEEP R3: the kennel's cut, off and over (section 8), the same on clean main with the same sweep; main's own pass of the gate read
  green on a sample that missed them.
- SETTINGS IN OUR MATERIALS 10/5 and THE START SCREEN 10/2 (T2 the title's menu touching BEGIN upright, T9 NEW GAME over a save): the same
  reds, the same numbers, on clean main.
- THE STANDARD S3: red on main from other files; this build adds no typed size (its sizes are THE STANDARD's tokens).
- EVERY BUTTON ON THE PHONE 22/0.
- SCROLLING IS ILLEGAL 12/25, THE SAME LEGS RED ON CLEAN MAIN (N3 the sheets, N5 the crew screen, N6, N8, N9; N4 the settings card was red
  there too: words of 10 px against its 11 floor, level bars drawn 26 against a 44 DRAWING). SAID PLAINLY, A TRADE THIS BUILD MADE: the card
  now fits in the glass above the phone (upright 374 x 409 under the bar) by drawing itself smaller, so its smallest word went from 10 px
  to 7.5 px upright (the card's name) and its labels to 8.3 px; on its side 8.3 px. His words chose small and the phone in sight (rule
  607, screen laws 2 and 16); the floor of 10 to 11 px (UI 9, THE STANDARD) says otherwise. NEXT (the heir): win the height back instead of
  the zoom: THE PHONE's three rows (CREW, RELATIONS, SETTINGS, each ↑ ↓ and a word) packed one place each, and the two explaining lines
  (FIGHTS, KILL CAMS) under their keys at one line, should let the card draw at about 0.95.
