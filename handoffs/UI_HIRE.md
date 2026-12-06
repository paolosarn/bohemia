# UI HIRE -- the handoff block (written only by the UI lane that holds the hire screen, rule 558; newest first)
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes); UI TWELVE answers to 'ui 12'.
# On VAMILY: pull main, re-read CLAUDE.md and the VAMILY front page (rules 558, 547, 542, 565, 556, 512, 495, 482, 480, 499(h)),
# read handoffs/UI_PICKER.md (UI ELEVEN, the one picker) and handoffs/UI_LEAD.md (UI LEAD ONE, THE STANDARD), then continue from the
# newest block below. UI TEN owns slices/BOHEMIA_ROSTER_SCREEN.html (rule 549(e)); this lane never edits it.

UI TWELVE (ui-twelve-01gkdyuve, session_01GKDyuvEobqWiFAZyhRXUCu): 12/6 LATEST -- [hire scrunch] BUILD 12/6zzzd THE HIRE LIST NEVER
SCRUNCHES, BUILT, NOT YET SEEN (VAMILY rule 558; rules 547(b), 542, 556, 499(h), 495, 512, 480, 482).
BUILD 96286833e. Record (rule 556, committed before the build): records/BOHEMIA_UI_TWELVE_THE_HIRE_SCREEN_NEVER_SCRUNCHES_12_6_26.md (s1 to s7 the
research and the design, s8 what was built). VOTE ui12-the-hire-screen-never-scrunches-12-6 (ui, STAND-IN: before and now, phone and
laptop, the same fortress hall).
- THE CAUSE (one place): rule 402's fitter (slices/bohemia_ui_no_scroll.js) stepped the hall's rows down as it grew (ns-d2, ns-d3) and
  UI FOUR's __THE_FULLEST_HALL_FITS__ squeezed once more: at eleven men a row was 48 px and the stars 5 px marks stacked on the numbers.
- NOW: every man ONE SET ROW (BohemiaNoScroll.HIRE_ROW 97 px) at every count and size; the three set lines (ceiling; RARE, level and
  weapon; trait); the eight on one line, the kit's 7 px stars side by side over each number; the hall's list the ONE box that moves
  (data-hirelist), a sticky BEST / BEST FOR THE PRICE, a fade on its bottom edge while there is more; two columns from 720 wide; the
  head is UI ELEVEN's picker cell (hireHead -> BohemiaManPicker.cell, 46/52/72 by the picker's own sizes, a picture not a press).
- THE ONE PICKER: UI ELEVEN's module landed on main mid-build (3a7387701); this build did NOT make a second picker. The hire's line in
  gates/one_way_to_pick_your_men_gate.js SCREENS is THROUGH now (its file calls window.BohemiaManPicker). A recruit is not yet his man,
  so the hall keeps its row (the price, the stars, HIRE) and wears the picker's cell as his head.
- RULE 402 vs 558, NEWEST WINS: the no-scroll sweep (tools/bohemia_no_scroll.js crimes) has ONE named exception, the hall's list moving
  up and down. RE-AIMED with the reason in each: SCROLLING IS ILLEGAL (N3's hall, N8, N9's hall: HALL_REACH), NO LINE CUT WHILE THERE
  IS GLASS (L4 and its plant: the list locked).
- GATE THE HIRE SCREEN NEVER SCRUNCHES (new, in the suite, ~4 min): the real demo, the town opened the game's way, the fullest hall the
  fortress deals, a real tap; phone 390 x 844 and laptop 1366 x 768: R1 the set row, R2 stars 7 px none on another, R3 nothing cut, R4
  the list the one mover and a real wheel or finger reaches the last man's HIRE (CDP's synthesized scroll gesture does nothing in this
  browser: the gate drags raw touches), R5 nothing under the phone, R6 a camp's small hall still, R7 the head is the picker's cell;
  PLANTED the old squeeze: R1 and R2 red.
- MEASURED: 12 men, every row 97.0 px on a 390 phone, a 360 phone, the phone on its side and a 1366 laptop; 64 stars 7 x 7; nothing cut.
  In a town the phone steps away under a building's sheet, so R5 holds by the phone's own rule (UI ELEVEN measured the same).
- PRE-PUSH: see the build commit (the gates it ran, green and red, each named; the reds the same on main are said there).
NOTES FOR OTHER LANES:
  *** FOR UI LEAD ONE (rule 565, THE STANDARD): the hall is not on the standard yet. Measured mismatches: a star 7 px (the kit's, held by
      HIS STARS PLAINLY H1) against the standard's 9; the row's words 11 px (BohemiaNoScroll.FLOOR) against t2 13.33 and the floor t1 10;
      the head 46/52/72 (the picker's cell) against --u-icon-l 36. The hall's set row (HIRE_ROW) is one number in one place: when the
      standard's sizes come to the hall, change the grid rows and HIRE_ROW together, and re-aim H1 with CHARACTER.
  *** FOR CHARACTER (HIS STARS PLAINLY): H1 still reads 7 px stars over the number; the hall never takes the last step now, so the
      strip (your __UI_THREE_STATS__ block) holds at every count (its :not(.ns-d3) is gone).
  *** FOR FIXES (the hall's followers): your last-step follower layouts on a short glass (FIXES 11/10, FIXES 2 11/17, FIXES NINE 12/5)
      were unreachable once the hall stopped stepping and are retired; the followers stand in the same list, their words whole (UI
      THREE's whole-lines pass lets them out because the sheet always fits now). The upright d2 accordion rules stay (SMALL size).
NEXT for this lane, in order: (1) what EYES finds in 12/6zzzd; (2) the hall onto THE STANDARD with UI LEAD ONE (above); (3) the same
set-row-and-list for any other long list of people he meets (the board's clients, the camp's followers) if he sees them crush.
[bb Battle Brothers: the hire screen is one list of volunteers, one same-size entry each (portrait, name, background, cost); a big
city's list runs longer, never smaller]
[analog horror: a parole board's clipboard, one typed line per man, the same line every page, the photo stapled at the same corner]
