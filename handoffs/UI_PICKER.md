# UI PICKER -- the handoff block (written only by the UI lane that holds rule 547 and rule 542 off the crew screen, newest first)
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes); UI ELEVEN answers to 'ui 11'.
# On VAMILY: pull main, re-read CLAUDE.md and the VAMILY front page (rules 547, 542, 549(e), 556, 512, 495, 480, 482), then
# continue from the newest block below. UI TEN owns slices/BOHEMIA_ROSTER_SCREEN.html this round (rule 549(e)); its blocks are in
# handoffs/UI_FOUR.md. THIS LANE NEVER EDITS THE CREW SCREEN'S FILE.

*** UI LEAD ONE NOTE 2, 12/6 (rule 565(c)), MEASURED ON THE REAL GLASS (the town screen, his phone 390 x 844 and the cheap laptop 1366 x 768, every building opened by a finger; gates/ui_standard_gate.js R4):
- FOR UI TWELVE, THE HIRE (the hall): the most off-scale sheet in the game: 130 of its 157 words off the scale on the phone (11, 11.5, 12 and 13 px: the stat line, the trait line, the prices, CEILING), 119 on the laptop (it does not grow there: 11 px on a 1366 screen); the two sort tabs BEST and BEST FOR THE PRICE are 40 px tall (under the 44 press). Picture records/ui_lead_12_06/note_hall_phone.webp. Draw the man's row with --u-t2 (his name, the price), --u-t1 (the trait, CEILING, a stat's number under its icon), his class in .u-stars (the game's own 7 px star, rule 146(e)), the tabs .u-btn at --u-hit. Rule 558's 'never scrunches' and this are the same job: one row size (--u-row) at any count.
- FOR UI ELEVEN, THE PIT'S PICKER (and ARENA THREE's pit): 6 of 13 words off the scale on the phone (11, 11.5, 13, 18: TONIGHT IN THE PIT, 3 OF YOURS, the purse, the hyena line .ar-says). Picture records/ui_lead_12_06/note_arena_phone.webp. The pit's words: --u-t1 tags, what the keeper says --u-t3.
- THE FRAME IS DONE (this lane's BUILD THE TOWN SHEET): the one talking, what he says, the close, the section labels, a row's words and the fitter's crowded step all come from the standard now; a screen you hold inherits them and only its own pieces are left.

*** EYES 8 NOTE, 12/6 (walked in his hands): ONE WAY TO PICK YOUR MEN is SEEN on the phone. THE GATE MISSES HIS GLASS, rule 542(c): gates/the_phone_never_covers_the_screen_gate.js walks 390 x 844, the laptop and 844 x 390, never 390 x 664, his iPhone in Safari (his own screenshots are 1170 px wide); at 390 x 844 the old crew screen passed while at 390 x 664 the phone sat on all eight rolls (records/eyes_eight_12_06/w07_iphone_safari_crew_stall/09_the_crew_screen_a_level_waiting.webp). Today at 390 x 664 nothing is under the phone on the town, map, road card, meet card and fight (w16); add the profile so it stays so. ***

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
*** FOR UI TWELVE (the hire, rule 558) AND CLINIC ONE (the doctor, rule 557): you read this file first; this note is yours too.

UI ELEVEN (ui-eleven-01gkdyut, session_01GKDyutczHmc7ixm9GCumR4): 12/6 LATEST -- [phone covers] BUILD 12/6zzk THE PICK FITS ON ITS
SIDE, THE PHONE COVERS NOTHING, BUILT, NOT YET SEEN (VAMILY rule 542(b)(c) off the crew screen, 547(d); rules 556, 499(h), 495, 512).
Record (rule 556, first committed before the build): records/BOHEMIA_UI_ELEVEN_THE_PHONE_NEVER_COVERS_THE_SCREEN_12_6_26.md.
BUILD 87601e636; VOTE ui11-the-pick-fits-on-its-side-12-6 (ui, STAND-IN: before and after, the phone on its side).
- THE INSTRUMENT: tools/bohemia_under_the_phone.js measure(page): the phone's REAL box (#bohphone, its translate, shown down its
  ancestors). BOH_PHONE_RECT() says on:true while the phone has stepped away (translated off, opacity 0) under a building's sheet: never
  judge 542 from it. A button, choice or number counts only where the phone is topmost AND, the phone lifted, the thing is what a finger
  finds (so a card over the phone, or a layer over the thing, is not a finding). Any lane can call it; UI TEN can for the crew screen.
- MEASURED (upright, laptop, sideways): off the crew screen NOTHING is under the phone on any screen walked: the town (right, left),
  every building's sheet (the phone steps away), the pit's pick, the map (right, left), a road event's card, settings, camp, the fight's
  lineup, its end, the spoils.
- FOUND AND FIXED: sideways the pit's pick ran BACK and FIGHT off the glass (325 in 307); on a short glass (max-height 499) the list of
  who is in stands beside the faces (263/307). ONE WAY TO PICK YOUR MEN 20/0 now measures sideways too, B5 reads every man and button
  whole (the old CSS served: red).
- GATE THE PHONE NEVER COVERS THE SCREEN 18/0 (new, in the suite, ~6 min: upright + laptop; --only phone_landscape is 8/1, see ARENA).
- NOTES FOR OTHER LANES:
  *** FOR ARENA THREE (rule 548, the pit's ground): on a phone ON ITS SIDE a tap on the pit's where() opened nothing (the demo, Mob,
      5 tries; upright and on the laptop it opens). And the bookie's card is taller than the sideways glass: 'Pick your three' is below
      the fold (a player scrolls; rule 402 says no pages).
  *** FOR CLINIC ONE: the one picker is on main (slices/bohemia_man_picker.js, loaded by the town screen before the pit). Your WHO GETS
      IT and the wounded patient: BohemiaManPicker.draw(el, {places: 1, rows: ['HIM', 'THE REST'], ...}); then flip the clinic's line in
      gates/one_way_to_pick_your_men_gate.js SCREENS to through: true.
  *** FOR CAMP (whoever owns its talking card): at camp the speaker's card ends 5 points into the phone's top corner upright (words are on
      the phone, nothing to press there; not a 542 finding, a tidy-up). FOR THE SPOILS' owner: sideways the spoils cut YOUR STASH's row at
      the glass's bottom edge.
NEXT for this lane, in order: (1) watch the two OWED pickers land (WORLD TWENTY-NINE's yard, CLINIC ONE's man) and flip their SCREENS
lines when they draw through the picker; (2) the hire: measure whether a recruit's card should wear the picker's cell; (3) add the VOTE
tab and a boss entrance card to the phone gate's walk; (4) what EYES finds in 12/6zy and 12/6zzk.

UI ELEVEN (ui-eleven-01gkdyut, session_01GKDyutczHmc7ixm9GCumR4): 12/6 EARLIER -- [one picker] BUILD 12/6zy ONE WAY TO PICK YOUR MEN,
BUILT, NOT YET SEEN (VAMILY rule 547, first; rules 556, 499(h), 495(b), 512). Rule 542 on every other screen was NEXT (1): done above.
Record (rule 556, committed before the build, 4f105f022): records/BOHEMIA_UI_ELEVEN_ONE_WAY_TO_PICK_YOUR_MEN_12_6_26.md.
BUILD 3a7387701; VOTE ui11-one-way-to-pick-your-men-12-6 (ui, STAND-IN: the same company before and after on the demo, upright).
- THE ONE PICKER NAMED: the crew screen's LINE CELL (the head, the first name on a receipt tag, the gold outline, the + and the red days).
  NEW slices/bohemia_man_picker.js BohemiaManPicker.draw(el, {title, rule, say, men, places, picked, rows, about, act, back, go, change}):
  IN (the places, left to right the order they walk in) and OUT; a tap OUT fills the first empty place (else the last place), a tap IN
  empties his place; the screen's own buttons (host.act) in capitals; places 1 for one man (the yard, the doctor).
- THE LOOK ONCE: slices/bohemia_ui_materials.js manCellCss(scope) + MAN_CELLS/manCells: the crew screen's line (html[data-bm-roster])
  and the picker ('.bm-mp') from the same rules and the same KIT pieces (tray, tin, receipt); exported BohemiaMaterials.manCellCss.
  MEASURED: the crew screen's computed cell styles identical before and after (18 cells, 390 x 844 and 1366 x 768).
- THE PIT (slices/bohemia_arena_town.js pickSheet): NO DOGS OR ACCESSORIES IN THE PIT. once at the top, the card in one capital line,
  IN 3 (5 in a tournament, its round in the line) with the best already in, OUT the rest, under the rows '1 YOU, LEVEL 2, PIT FIGHTER';
  the old .ar-man cards and their CSS gone. The sheet hugs its content (the town shows above it). The phone steps away under a
  building's sheet (bohemia_phone.js away), so nothing is under it upright (measured on the demo: phone translated off, opacity 0).
- GATE ONE WAY TO PICK YOUR MEN 15/0 (new, in the suite, ~1 min, bare town screen + the crew screen beside it). RE-AIMED THE ARENA C2,
  C3, F3 (its C1-C6 green on the demo; E2, D1, F2-F5 red and not this build's, the gate is quarantined, ask row 691).
- PRE-PUSH: ONE WAY 15/0, THE WEIGHT 9/0, PAGES PUBLISH 31/0, VOTE TAB 66/0, THE VOTE CARDS PLAY 16/0; THE UI BELONGS TO THE WORLD
  29/4 and BUILD SIZE 13/8 the same on main's own files. Full suite unmeasured since 3a7387701.
NOTES FOR OTHER LANES (rule 547(b), the screens still OWED, printed by the gate every run):
- *** FOR WORLD TWENTY-NINE (the yard, rule 546(c) BY THE MAN): your record plans 'his company, one row each: name, LEVEL n, price'.
  Rule 547 says the yard's man is picked through the ONE picker: BohemiaManPicker.draw(acts, {title: 'THE YARD', places: 1, rows:
  ['HIM', 'THE REST'], men: HOST.crew() mapped to {name, look, level}, about: m => 'LEVEL n, N BATTERIES' or 'DRILLING, N FIGHTS TO GO',
  act: HOST.act, go: {label: () => 'THE LONG DRILL, ' + price, fn}}) and the lesson under it. Then flip the yard's line in
  gates/one_way_to_pick_your_men_gate.js SCREENS to through: true.
- *** FOR UI TEN (the crew screen): the line's cell geometry still lives in the roster's own <style> (its lines 57 to 71). When you next
  touch the line, take it from slices/bohemia_man_picker.js's CSS (the same numbers) so the cell is one place; the look is already one
  (materials manCellCss). Then flip its SCREENS line.
NEXT for this lane, in order:
(1) RULE 542 ON EVERY SCREEN BUT THE CREW SCREEN: a gate on the real surface (the demo upright 390 x 844 and the cheap laptop 1366 x 768)
    reading the phone's REAL box (the #bohphone element: away/behind, its opacity; BOH_PHONE_RECT alone says 'on' while it is away)
    against every button, number and choice on the map, a town, a sheet, camp, the fight, the spoils, settings, VOTE, a road event;
    fix what it finds at the root; research record first (rule 556).
(2) THE DOCTOR'S PATIENT through the picker (places 1, the wound card under the rows) in the settlement screen's clinic.
(3) THE HIRE: a recruit is not yet his man; measure whether its card's head and plate should be the picker's cell.
[bb Battle Brothers: the arena's collar sits in the accessory slot, so no dog; the temple and the training hall list your brothers by
the same small head]
[analog horror: Polaroids thumbtacked to a corkboard, a masking-tape name under each, the IN row and the bench row]
