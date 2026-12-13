# SAY LESS (VAMILY rules 643 and 642, ask row 1160) -- written only by this lane, newest first

SAY LESS ONE (session_01GKDyuveU93wgMH9Hx9vtXg): 12/13 LATEST -- VAMILY rules 643 and 642, ask row 1160 (Paolo 12/13, his clinic after
one tap on the doc: 'so much description for nothing a bunch of icons and UI garbage for nothing when in doubt allow me to scroll down';
his VOTE notes: 'remove that 1 hour til morning til healed', 'Click the heal button at the bottom right again and it goes until next
morning'). BUILD 12/13ze - SAY LESS, ON MAIN, SEEN IN PICTURES AT THE THREE SIZES, NOT YET IN HIS HANDS. No VOTE card (rule 580: fixes).
Record: records/BOHEMIA_SAY_LESS_ONE_12_13_26.md (how measured, what was wrong, what changed, before/after per screen, gates, routed).
Pictures and the word lists: records/target/say_less_one/ (before_* and after_* webp; before/ and after/ <size>.json, every word of every
sheet). Measured on his late save (tools/bohemia_say_less_measure.js <size> <dir> [towns] [only]).
DONE:
- 643 THE CLINIC: a row a man (his face, his name, the wound, '4 days to 2', TREAT with the price); the riveted card gone from the clinic;
  the debuff now and after a tap on the row; the patch one button; PARTS, no hint, no 'NO PARTS HERE'. 245 words / 15 boxes / 25 lines lost
  under the glass -> 56 / 5 / 0 (upright).
- 643(c) THE SHEET SCROLLS: slices/bohemia_ui_no_scroll.js townSheet: one dense dress, no ns-d2/ns-d3 step, the sheet overflow-y auto,
  its scroll his (opts.scrolls); the keeper's line never clamped. The shop's fixed screen (625(d)) untouched.
- 643(d) THE KEEPER'S ONE SENTENCE: firstSaid() on the town's news, the bar's news, the board's keeper, a shop's hello; the hall's one
  sentence (oneSaid: who wants work, when more come); new short lines for the bar, barber, lot, yard, stall, camp.
- 643(b): the bar's round explanation, the stall's 'BUY WHERE IT IS MADE...' and 'More in the back', the mirror's sub, MELEE/GUN, the
  camp's 'AN HOUR A BEAT WHILE YOU REST' and what-each-man-does list, the limit lines unless AT the limit (teachAtLimit).
- The retinue: a row says one thing (the count, or the first thing he does), the rest a tap away; the camp's grid never cuts a trade,
  no dead NOT YET box.
- A service a town lacks is not there: no parts shelf sign; the sick town never says 'we have no doctor'.
- 642: slices/bohemia_wait_strip.js DELETED with 1 HOUR; campHealPress (BOHEMIA_CITY_WORLD.html __ONE_REST_BUTTON__): make camp TILL
  HEALED; stopped, a tap runs TILL MORNING; running, a tap stops; left alone every wait stops at the morning (engine/bohemia_wait.js);
  a bug fixed on the way (the healed branch never asked for the morning stop: the clock crept a minute a beat past 06:00).
GATES: SAY LESS AND LET HIM SCROLL (new, in the suite) 24/0 at the three sizes (his late save; --plant red); re-aimed with reasons:
  THE CLINIC HALVES BOTH 12/0, THE WAIT WORKS 23/0 (both profiles; its W11 found the morning-stop bug, fixed), THE HEAL BUTTON 18/0,
  CAMP HOLDS 14/0 (642: the same button runs on or stops, HIT THE ROAD takes him back), A HIRE KEEPS HIS PLACE 13/0, THE SHOP IS ONE
  FIXED SCREEN 110/1 (env), THE CLINIC'S COUGH 9/0, THE DOCTOR FITS THE PART 19/0, THE RETINUE R6, THE PLACES BESIDE A TOWN 13/0,
  THE ROUND OF THE TOWNS 8/0, THE KENNEL AND THE YARD OPEN S4/A4, the pit's Q; main's own reds listed in the record s5.
  Rebased over YOUR PLACE ONE's 12/13zc and 12/13zd (both touched the settlement screen's home feed, none of mine): the stamp moved to
  12/13ze, the demo re-cut, the touched gates and YOUR PLACE ONE's own gates re-run on the merged tree.
ASK ROW 1160: not on main yet when this shipped (the asks list ends at 1145); the coordinator writes it, status: SHIPPED 12/13ze,
  643 and 642 on every settlement screen and the camp; the yards (rows 1153, 1154) are NEXT (1) below.
NEXT (in order): (1) THE YARDS (his votes, ask rows 1153 and 1154): yard_open() beside WORLD 29's gym in
  tools/bohemia_cook8_the_shops_read_12_4_26.py (COOK EIGHT's pen, its header lines 24-25), render the Network, the Remnants and the Cartel
  open, Caravans and the Mob both and rolled per game from the save's seed (the record's section 6 has the way); (2) the hall row's
  reach and trait amount and the tile's first name (four gates hold them: SWEEP THREE / UI); (3) the board's client rows and 'Held: 0 of
  2' (JOBS); (4) his place is YOUR PLACE ONE's (rule 645); (5) the laptop's small sheet is WIDE ONE's (law 17).
[bb Battle Brothers' temple: a list of the wounded, a portrait, the injury, the price, one button; nothing explains itself on the row]
[analog horror: less paper on the glass leaves the town's picture and the tape in sight]
TAB: RUN (any town's clinic, hall, bar, barber, stall, yard, lot; your camp; the phone's heal button).
