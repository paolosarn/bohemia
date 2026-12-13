# FIXES FOURTEEN: THE PIT TAKES A FINGER (12/12/26, VAMILY rule 621, ask row 1091)

PAOLO 12/12, playing on his phone: 'I am trying to enter the pit, the arena in the mob settlement, and it's not letting me. I can't
click anything. This UI is so fucked up.'

## 1. REPRODUCED ON THE DEMO, ON A TOUCH PHONE

Through the one driver (tools/bohemia_drive_the_demo.js), Playwright with hasTouch and isMobile, real touches at real screen points,
and for every button the element a finger at its centre actually meets, down all three frames (the demo, the map's frame, the town's
frame). Three sizes: upright 390 x 844 (his own screenshots are 1170 x 2532, the phone full screen), a phone's Safari with its bars
390 x 664, and on its side 844 x 390. The Mob's town opened by the map's own door; the pit tapped where the town says it stands.

The tap on the pit itself always landed: the bookie's sheet came up every time. WHAT ATE HIS TAPS WAS THE SHEET:

| size | night | the pit's sheet (content / room) | what a finger could press |
| --- | --- | --- | --- |
| 390 x 844 | a plain night | 494 / 494 | everything |
| 390 x 844 | the tournament's week, day 1 | 644 / 558 | ENTER THE TOURNAMENT only; PICK YOUR THREE and WALK AWAY under the edge |
| 390 x 844 | the tournament's week, day 4 | 686 / 558 | NOTHING: all three buttons under the edge |
| 390 x 664 | every night | 468 / 417 | PICK YOUR THREE; WALK AWAY under the edge |
| 844 x 390 | every night | 452 / 316 | NOTHING: both buttons under the edge |

And the sheet cannot be moved by a finger: a real touch drag from 80% to 25% of the sheet's height left its scrollTop at 0. The
town's no-scroll layer (slices/bohemia_ui_no_scroll.js, rule 402, Paolo 11/4: 'scrolling is fucking illegal') sets the sheet
`overflow:hidden!important` and puts any scroll straight back to the top. So a button under the sheet's edge is a button nobody
can ever press. That is 'it's not letting me, I can't click anything': he sees the card, the button that lets him in is gone.

Ruled out on the way, each measured: no invisible layer over the town (elementFromPoint down the frames lands on the town's own
canvas at the pit); TRANSITIONS ONE's pop (bohemia_phone_pop.js) leaves no live move and its band takes no finger (pointer-events
none on #bpop); the phone steps away under a building's sheet and covers nothing; the comment-stripped copy the deploy publishes
(BOHEMIA_SERVE_STRIPPED) behaves the same as the repo's; reopening the town three times, the pit opens every time. A town's person
who stops him (#roadcard, a dimmed card with a face) can walk up a second after he arrives and stand over an open sheet: that card is
a real screen with its own buttons, answered like a player, not a dead layer.

## 2. WHICH CHANGE BROKE IT (bisected)

The coordinator named the 12/12 builds (12/12b to 12/12m). Measured: NOT ONE OF THEM. The same walk served the tree of BUILD 12/12a
(242feaa6f, before all of them; the files of that commit as an overlay through BOHEMIA_SERVE_OVERLAY) and it was broken the same way:
upright plain 466 / 466, the tournament's week 616 / 534 with PICK YOUR THREE and WALK AWAY under the edge, Safari 440 / 404 with WALK
AWAY under it. The 12/12 builds moved the numbers by about 28 px each way (the sheet a little taller, the room a little taller) and
crossed no line.

The history, deepened to find the lines (git log -S):
- **e5aff31ea, 11/3, ARENA piece (e) THE STRIP'S TOURNAMENT**: the tournament's box under tonight's card, with its own buttons inside
  it, and once he is in it a SECOND full card of foes (the round's), so the pit's sheet grew by 150 to 250 px in tournament week.
- **f81028d2a, 11/7, UI 9 BUILD 11/7i SMALLER, NEVER PAGES**: the town's sheet locked, slices/bohemia_ui_no_scroll.js TOWN_CSS
  `html body #sheet.ns-d1{overflow:hidden!important;...}` and fit()'s `box.addEventListener('scroll', ... box.scrollTop = 0)`. Its
  contract said it out loud: 'A box that cannot fit even then is left overflowing (locked, never scrolled) and SAID in
  BohemiaNoScroll.state(box).over'. The shops and the hall got density steps; the pit's card never did, so the pit was such a box.
- And why nothing caught it: THE ARENA's gate scrolled the sheet by script (`b.scrollIntoView`) before every tap ('a tall card: he
  scrolls to the button'), a move a finger cannot make on that sheet.

So the breaking change is f81028d2a's lock landing on e5aff31ea's tall pit, and the line is TOWN_CSS's `overflow:hidden!important`
with no step for the pit's card.

## 3. THE FIX, AT THE ROOT (rule 495)

1. **The pit fits its glass** (slices/bohemia_arena_town.js, the pit's own module): the pit takes the same steps every town sheet
   takes, keyed on the no-scroll layer's classes (ns-d2, ns-d3, added only while the sheet does not fit): the foes smaller, the words
   one line, the house rules on a held finger (the card's data-tip, read by bohemia_ui_nothing_pops.js), the card laid beside its
   foes, each foe a chip at the last step. ONE row of choices, the last thing on the sheet: the tournament's own buttons (ENTER THE
   TOURNAMENT, FIGHT ROUND n, QUIT THE TOURNAMENT) moved out of its box into that row. The round he is in is ONE line (the night's card
   above already shows the foes' bodies). Every size in the card is THE STANDARD's (--u-t1 to --u-t4), no typed px left.
2. **A box that never scrolls never cuts its own choices** (slices/bohemia_ui_no_scroll.js, the owner of the lock): when a sheet still
   does not fit after its last step, its row of choices (the picker's buttons, else the last row of the sheet that is only buttons)
   is pinned to its bottom edge (`ns-pin`, sticky, the sheet's own black behind it), so what is cut is words, never a button.
   state().over still says it and a new `pinned` says the pin stood, so a gate still fails a sheet that does not fit.
3. **The yard** (found by the sweep): the Mob's yard holds the one picker AND the man who punches perks out (engine/bohemia_the_punch.js,
   his row at the foot of the yard's sheet); on Safari and on its side that row stood under the edge (376 / 316). The picker
   (slices/bohemia_man_picker.js) and his row take the same steps now: the picker tighter at the last step and, on a short wide glass,
   its buttons beside its rows; his row a short one.

AFTER, the same walk: upright plain 486 / 486, every night fits; Safari 409 / 409; on its side 278 / 278; the tournament's week and
its last round fit at all three sizes (BohemiaNoScroll over 0, nothing pinned).

## 4. THE WHOLE PATH, WALKED AS HE PLAYS IT

The pit; PICK YOUR THREE; WHO GOES IN (rule 547, the one picker) with every man, BACK and FIGHT WITH n landing; a man OUT tapped goes
IN; BACK goes back to the card; ENTER THE TOURNAMENT opens the pick of five; FIGHT WITH 3; the fight in the pit with exactly the men
picked; won; the spoils left; back in the Mob's town with the bookie saying 'You won. 40 batteries...' and 40 batteries more in his
purse. Every other place in the Mob's town (the hall, the board, the stall, the smith, the armourer, the yard, the lot) at all three
sizes: every button shown on its sheet lands (a button in a list that scrolls by design pressed where a finger scrolls it to). One
of his own men can stand on a door; the tap opens the crew screen (the man under the finger answers, EYES [eyes: crowd taps]): a real
answer, said in the gate's line, not a dead tap.

NOT FIXED HERE, NAMED: at 390 x 664 the smith's and the armourer's bag shows one row of cells and the shop strip, empty until a piece
is picked, stands over the rest; the bag scrolls (rule 583's one box that moves), so every cell is reachable, but three rows under an
empty strip is room thrown away (the shops' owner). Rule 238: the town's buttons belong on the phone; PHONE ONE is moving every
button there this round (238(h)), so this lane did not fork that system: the pit's buttons are now ONE row, the easiest thing for
PHONE ONE to lift onto the phone whole.

## 5. THE GATE

gates/every_tap_in_the_pit_lands_gate.js, in the suite as EVERY TAP IN THE PIT LANDS: P1 to P6 the pit's six nights (tonight, the
fifth, a dead generator, the tournament's week, its last round, already fought) at three sizes, every button lands; P7 the pick by
taps; P8 the whole path home paid; T1 every other place of the Mob's town; Q the pit's sheet fits; X PLANTED the pit's file and the
town's lock as they stood before (0c818ecfc) on its side: its buttons dead. THE ARENA's gate re-aimed: no scripted scroll, a finger
presses the button where it stands, and the tournament's buttons are read from the pit's one row.
