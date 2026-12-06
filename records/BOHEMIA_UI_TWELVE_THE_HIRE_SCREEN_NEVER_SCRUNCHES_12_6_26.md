# THE HIRE SCREEN NEVER SCRUNCHES: THE RESEARCH AND THE COOKED DESIGN (UI TWELVE, 12/6/26)

VAMILY rule 558 (Paolo 12/6: 'often when I'm recruiting people, and then there's quite a bit of people, the UI is so fucked up with
the stars and the shit. It's so fucking ugly, bro. It gets scrunched down and it looks broken and it's just terrible.'), built under
rule 556 (research first, then the cooked design, then the build; the build commit cites this page), rule 499(h) (Battle Brothers
first), rule 547 (one way to pick your men; UI ELEVEN's picker, records/BOHEMIA_UI_ELEVEN_ONE_WAY_TO_PICK_YOUR_MEN_12_6_26.md),
rule 542 (nothing under the phone), rules 480, 482, 495, 512.

## 1. WHAT HE SAW, MEASURED (main 1b34515c7, the fullest hall the game deals)
The fullest hall is the one the scrolling gate already names: a fortress (NELLIS GATE), the fair's cards (every settlement trait with
recruits_mult over 1), the recruiter in camp. It deals 11 men and 3 followers.
- PHONE UPRIGHT (390 x 844): the sheet is pushed to its LAST step (classes ns-d1 ns-d2 ns-d3 and UI FOUR's ui4-tight on top). Every
  man's row is squeezed to 48 px. On that step the stars leave CHARACTER 6's strip (it is written :not(.ns-d3)) and fall back to UI 9's
  5 px marks stacked in a 5 px column after the number: in the picture they are a dark red smear over the number and down through
  the bar ('39' and its stars read as one blot). 'CEILI' is cut on the rare man's row. This is the scrunch.
- LAPTOP (1366 x 768): also the last step. Two columns of 325 px; on the last step the eight stats are pushed BESIDE the face and
  the HIRE button (grid area 'face st act'), so eight numbers share about 170 px: 'BARGA', 'G FRAGILE', 'MEL COCKY', 'DRY-FARM HA'
  cut, the numbers touching.
- PHONE ON ITS SIDE (844 x 390): three columns of 261 px, rows of 44 and 53 px (not even one size), and two followers off the
  bottom of the glass (CHUY MORALES half cut).
- THE CAUSE (one place): rule 402 as amended 11/7 ('make things TINIER... not a next page'). slices/bohemia_ui_no_scroll.js fits a
  town's sheet by stepping it down (ns-d1, ns-d2, ns-d3) until it fits, and slices/BOHEMIA_SETTLEMENT_SCREEN.html's
  __THE_FULLEST_HALL_FITS__ (UI FOUR) adds one more squeeze for a hall. Each step takes height and width off every man's row. With
  four men the hall stays on step one and looks fine; with eleven it reaches the last step and breaks. The more men, the worse,
  which is exactly his sentence: 'when there's quite a bit of people'.

## 2. HOW BATTLE BROTHERS DOES IT (rule 499(h): first)
- THE HIRE SCREEN is a LIST of the volunteers in the town, one entry per man, every entry the same size: his small portrait, his
  name, his background, what he costs. The selected man's whole page (his story, his gear, his level) is beside the list. A big city
  offers more men than a village; the list does not shrink its entries to fit them, it simply runs longer (the library,
  reference/library/battle_brothers/10_UI_AND_FEEL.md: 'the recruits (a row of faces with background and cost)'; and the play).
- WHAT IT HIDES: Battle Brothers keeps a recruit's traits behind a try-out fee and his talents (the stars) until he is yours; the
  developers said they reveal no more at hiring than necessary, and players hire and reload to see the stars (Steam discussions;
  our records/BOHEMIA_RUN3_THE_BEST_RECRUIT_AT_THE_TOP_10_26_26.md). OURS SHOWS THEM on purpose (rules 146(e), 216(e), 499(j)): so
  our entry carries more than Battle Brothers' does, and must be laid out to carry it at one size.
- WHAT MAKES IT GOOD: you read a long list at the speed of your eyes because every entry is the same shape at the same place; the
  first entry and the twelfth look alike. A list that changes shape when it gets longer (ours) breaks that.

## 3. HOW THE BEST PHONE SCREENS KEEP A LONG LIST OF PEOPLE READABLE
- ONE SET ROW HEIGHT. Material's list spec gives each kind of row one height and keeps it: 72 for two lines, 88 for three
  (m1.material.io/components/lists; Angular Material's list stylesheet hard-codes 72 and 88 'per the spec'). The row never shrinks
  because the list is long; the list scrolls.
- A THUMB-SIZED BUTTON on every row (Apple's 44 point floor, already this game's TAP floor, BohemiaNoScroll.TAP).
- ONE SCROLLING REGION, THE LIST ONLY. The heading (who is talking, how the list is sorted) stays put; only the people move under
  the finger. Galaxy of Heroes pins the squad above the roster for the same reason (EA's forums: the pinned row is what makes a long
  roster quick). Marvel Rivals tried a radial roster and went back to a plain grid because the wheel was slower to read (PC Gamer,
  VideoGamer).
- THE TELL OF A BAD LIST: entries that change size or shape with the count (ours), words cut with dots to make room, numbers
  touching each other. A long list that scrolls is normal; a list that crushes is broken. That is his sentence.

## 4. THE COOKED DESIGN: WHAT HE SEES AND DOES
- He taps the hall. The keeper's face and line on top, the switch BEST / BEST FOR THE PRICE under it: these stay put.
- Under them, THE LIST: every man ONE SET ROW, the same height at every count, laid the same way every time:
  - his face in the one picker's cell size (46 on a phone, 52 from 700 wide: rule 547, UI ELEVEN's cell; the crew screen's line),
  - his name and trade in one line (gold, the game's capitals),
  - TWO set lines under it: his ceiling bar, GUN or MELEE and BARGAIN (or RARE and his level) on the first; his trait and his
    weapon on the second. Always two lines, so a man with less to say is the same height as a man with more,
  - his eight stats in ONE LINE across the row's whole width, each in its own column: the stars ABOVE the number side by side at
    the kit's own 7 px size (CHARACTER 6's strip, rule 499(j)), the icon and the number, the bar to the most possible under it
    (UI THREE, rule 223). Never the 5 px stacked marks again, at any count, at any size,
  - HIRE with the price and the night on the right, a thumb tall.
- MANY MEN: the list runs longer and scrolls in its own box, the heading still. Four or five men (most towns) still fit on the glass
  without a scroll on a phone; the fullest hall (eleven men and three followers) scrolls. The followers stay at the bottom of the
  same list, as they stand now.
- THE SIZES: one column on a phone upright; two columns side by side from 700 wide (the laptop, the phone on its side), each column
  the same set row. A column is never narrower than the eight stats need: if two would be too narrow, it stays one.
- THE PHONE (rule 542): the list's box ends where the phone's begins. Nothing he can press or read is under it.
- UI SIZE (rule 403): LARGE and LARGEST draw the whole sheet bigger as before; the rows stay one size among themselves; SMALL no longer
  squeezes the hall's rows (it was a step down; a man's row has one size now).

## 5. THE ONE PICKER (rule 547), AND WHAT IS UI ELEVEN'S
UI ELEVEN builds slices/bohemia_man_picker.js (BohemiaManPicker) from the crew screen's line cell. Checked on main 1b34515c7: NOT
LANDED (no module, no gate, no handoffs/UI_PICKER.md). UI ELEVEN's own table says the hire 'stays a card, its head drawn the same
way; measured next', because a recruit is not yet a man of his. So this build does not make a second picker. It does this much:
- the hire row's face is the picker cell's size at each screen (46 / 52), so the hall and the picker read as one family,
- the face is drawn through ONE function (hireHead), which hands the drawing to BohemiaManPicker when it is there (its cell for a
  man who is not yet his). When UI ELEVEN lands, the hall takes its cell without another change here. Said in handoffs/UI_HIRE.md.

## 6. RULE 402 AND RULE 558 (newest wins, said once)
Rule 402 (11/4, 11/7) made every screen fit with no scroll by making it smaller. Rule 558 (12/6) says the hire list is the one place
that scrolls when it is long, because smaller broke it. Newest wins (CLAUDE.md, truth hierarchy 3). So:
- the dense look's fitter no longer steps the hall's rows down (ns-d2 and ns-d3 rules for .hire retired; UI FOUR's hall squeeze in
  __THE_FULLEST_HALL_FITS__ retired, its stall half kept);
- the no-scroll sweep (tools/bohemia_no_scroll.js) knows the one exception by its law: a box marked as the hire list (rule 558) may
  scroll when its rows at the set size do not fit; every other box with a press inside it is still a crime;
- the scrolling gate's hall legs (N3's hall, N8, N9's hall) are re-aimed to rule 558: every man in the list, every row the set
  row, the list the only box that moves, nothing else on the sheet scrolls. The checker-bites leg stays.

## 7. THE GATE (rule 558(c)): gates/the_hire_screen_never_scrunches_gate.js
On the real surface (the demo, the town opened the game's way, then the fullest hall: the fortress, the fair, the recruiter), on a
phone upright (390 x 844) and a cheap laptop (1366 x 768):
- R1 every man is a row and every row is the set row: no row shorter (or taller) than the set height, by more than a pixel;
- R2 no star overlaps another star, and every star is the kit's 7 px, above its own stat's number, inside its own column;
- R3 nothing on any row is cut: the name, the ceiling line and the trait line each whole inside the row;
- R4 the list scrolls only when it is long (more rows than fit), the sheet itself never scrolls, and every man can be reached:
  scrolled to the last man, his HIRE is on the glass and pressable;
- R5 nothing under the phone: no row, button or star of the list overlaps the phone's box;
- R6 the same at a small hall (a camp's few men): all on the glass, no scroll;
- P PLANTED: the old squeeze put back (the hall stepped to ns-d3 with UI 9's stacked marks) goes red on R1 and R2.

[bb Battle Brothers: the hire screen is one list of volunteers, one same-size entry each (portrait, name, background, cost); a big
city's list is longer, never smaller; the selected man's page stands beside it]
[analog horror: a parole board's clipboard, one typed line per man, the same line every page; the photo stapled at the same corner]

## 8. WHAT WAS BUILT (BUILD 12/6zzzd - THE HIRE LIST NEVER SCRUNCHES)
WHERE THE CAUSE WAS (rule 495(e)): the town sheet's fitter (slices/bohemia_ui_no_scroll.js, rule 402's 'smaller, never pages') stepped
the hall's rows down as the hall grew, and UI FOUR's __THE_FULLEST_HALL_FITS__ squeezed once more. The fix is in that owning module.
- slices/bohemia_ui_no_scroll.js, THE HALL section rewritten: ONE SET ROW (HIRE_ROW 97 px: five fixed lines 15/15/15/15/27, exposed as
  BohemiaNoScroll.HIRE_ROW); hallRows builds three set lines (ns-l1 the ceiling; ns-l2 RARE, his level and his weapon; ns-l3 his
  trait); the sheet is a column (ns-hall) and the hall's list is the one box that moves (data-hirelist, overflow-y auto, a sticky sort
  switch, a fade strip on its bottom edge while there is more below, ns-more); the rows never step (the ns-d2 and ns-d3 hall rules,
  the short glass's last-step layouts and UI 9's 5 px stacked marks are retired, net smaller file); two columns once the list is 720
  wide (a container query on the body); a narrow list (a 360 phone) closes the longest name's letters and drops CEILING beside
  BARGAIN; a larger UI size grows the hall only as far as every row stays whole (hallWhole in the fit's cap).
- slices/BOHEMIA_SETTLEMENT_SCREEN.html: hireHead draws a recruit's head as THE ONE PICKER'S CELL (BohemiaManPicker.cell, UI ELEVEN's
  slices/bohemia_man_picker.js, landed on main during this build): the crew screen's square, his face, his first name on the tag, 46
  on a phone, 52 from 700 x 500, 72 from 1100 x 600 (on a laptop the 72 stands beside his eight); a picture, not a press. The rare
  man's kit words are their own piece (.hkit, a held finger away). CHARACTER 6's star strip holds at every step. UI FOUR's hall
  squeeze retired (its stall step kept).
- tools/bohemia_no_scroll.js: the sweep's one named exception (rule 558): the hall's list moving up and down, and a man's press
  scrolled out of it; anything else that moves is still a crime.
- MEASURED AFTER (the same fullest hall, the standalone town screen at four sizes and the real demo at two): 12 men, EVERY ROW 97.0 px
  (phone 390 x 844, a 360 x 780 phone, the phone on its side 844 x 390, a 1366 x 768 laptop), 64 stars all 7 x 7, none touching,
  nothing cut, the list moving (phone 665 px showing, 1530 held; laptop two columns, 617 of 871); a camp's 3 men all on the glass,
  the list still. In a town the phone steps away under a building's sheet (UI ELEVEN's measure), so nothing is under it.
- GATES: THE HIRE SCREEN NEVER SCRUNCHES (new, R1 to R7 and the plant). RE-AIMED to rule 558 with the reason in each: SCROLLING IS
  ILLEGAL N3's hall, N8, N9's hall (HALL_REACH: the set row, on the glass or in the hall's list); NO LINE CUT WHILE THERE IS GLASS L4
  (reached = on the glass or across the moving list; the follower brought up before the tap) and its plant (the list locked);
  ONE WAY TO PICK YOUR MEN's hire line THROUGH.
- NOT DONE, SAID: THE STANDARD (rule 565, UI LEAD ONE, landed during this build) draws a star at 9 px, a row's type at 13.33 and the
  floor at 10; the hall keeps the kit's 7 px star (HIS STARS PLAINLY H1) and the 11 px floor (BohemiaNoScroll.FLOOR). Bringing the
  hall onto the standard is the next build, with UI LEAD ONE (handoffs/UI_HIRE.md).
