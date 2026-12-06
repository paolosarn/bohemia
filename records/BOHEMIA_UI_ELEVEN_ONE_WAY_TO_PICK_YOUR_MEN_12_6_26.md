# ONE WAY TO PICK YOUR MEN: THE RESEARCH AND THE COOKED DESIGN (UI ELEVEN, 12/6/26)

VAMILY rule 547 (Paolo 12/6, his screenshot records/paolo_screens/BOHEMIA_PAOLO_WHO_GOES_IN_IS_UGLY_12_6_26.jpg: 'This is so
fucking ugly too... why does it look like it's not meshing with the other UI we already have for picking characters'), built
under rule 556 (research how awesome it can be first, then the cooked design, then the build, the build commit cites this page).
Rule 499(h): how Battle Brothers did it first, then ours.

## 1. HOW BATTLE BROTHERS PICKS MEN (the library and the play)
- THE ARENA (reference/library/grok/wiki/pages/0131, 0620; our record BOHEMIA_ARENA_HOW_BATTLE_BROTHERS_DOES_IT_11_3_26.md s1):
  up to three men; on accepting you are handed ARENA COLLARS and you put one in each fighter's ACCESSORY slot on the ONE
  character screen. That is why no war dog can come in. Battle Brothers never builds a second screen for the arena: you pick
  on the screen where you already manage your men, and the collar is the mark. Its weak spot (and why Paolo asked on 11/3 for
  'easier'): the collar juggling is three trips through the paperdoll.
- THE TEMPLE, THE TRAINING HALL, THE TAVERN: each building opens a panel with your brothers listed by the same small portrait
  head and the same name plate you see everywhere else; you pick a man, then the building's choice for him shows, then you pay.
  The portrait never changes size or style from screen to screen. One man, one face, one plate, in every building.
- THE ROSTER STRIP: the bottom of the character screen is two rows of portrait cells (the formation) and a reserve. A man is
  always the same square head with his name under it. Picking is a tap on that square.
- WHAT MAKES IT GOOD: you learn one picture of each man and you read him in a glance everywhere; the screen only adds what this
  place needs (a price, a wound, the collar), never a new way to draw a man.

## 2. THE REAL WORLD
- A coach's lineup board: every player is one photo magnet; the coach slides magnets from the BENCH row to the STARTING row.
  The number of open spots on the starting row says how many go in, with no words. The magnets are the same on every board.
- A fight card at a promoter's window: the rule of the house is printed once at the top ('NO WEAPONS. NO REFUNDS.'), never
  stamped on each fighter's photo.
- A triage board in a clinic: the patients' names in one column, the one being seen moved to the top; the board does not
  redraw the patient for each doctor.

## 3. WHAT MADE OURS BAD (measured from his picture and from the demo at 390 x 844)
- The pit drew its own second style: three cards 170 px wide, a 104 px face (a helmet filled the box), a number badge, 'LEVEL 5',
  and a red X slot with 'accessory: does not count' on EVERY man (a rule that is the same for all of them, said three times).
- Mixed type: 'pick 3' and 'Back' in lower case against the game's capitals; the bookie's sentence in a third size.
- It shared nothing with the crew screen's line (FRONT, BACK, KEPT: a square head cell, the first name on a receipt tag, a gold
  outline for the one picked), which IS the game's picker for men. Three men filled the whole phone; five in a tournament scrolled.

## 4. THE ONE PICKER (named, REUSE-FIRST)
The crew screen's LINE CELL is the picker the game already has: the head (PORTRAIT's fresh face, engine/bohemia_crew_faces.js),
the first name on a receipt tag in BohemiaCasing, the tin plate, the gold outline for the picked man, the gold + when a level
waits, the red days tag for a wound. Its look already lives once in the shared materials (slices/bohemia_ui_materials.js:
ROSTER_CSS and the KIT table); its size is the crew screen's (46 on a phone, 52 from 700 wide, 72 from 1100 wide).
NEW: slices/bohemia_man_picker.js (BohemiaManPicker) draws ANY man-picking screen out of those cells, and the materials dress
its cells with the very same rules as the crew screen's (one selector list, two places). The crew screen itself is UI TEN's
this round (rule 549(e)); its own copy of the cell's geometry (BOHEMIA_ROSTER_SCREEN.html lines 57 to 71) folds onto the module
when UI TEN next touches the line (NOTE in handoffs/UI_PICKER.md).

## 5. THE COOKED DESIGN: WHAT HE SEES, HEARS AND DOES (the pit's WHO GOES IN)
- 0 s: he taps 'Pick your three' on the bookie's card. The sheet becomes the picker, the same height as the card was, no scroll.
- Top line: WHO GOES IN on the left in the game's gold capitals, 3 OF 3 on the right (how many are in, of how many places).
- Under it ONE plain line, the house rule: NO DOGS OR ACCESSORIES IN THE PIT. Then what he faces and pays, in capitals:
  2 CAUGHT RAIDERS. THE PURSE: 35 BATTERIES, ONLY ON A WIN.
- THE TWO ROWS, the coach's board in the crew screen's own cells:
  IN   [3 places, the best three already standing in them, left to right is the order they walk in]
  OUT  [everybody else in the company, the same cells, wrapping]
  A tap on a man OUT puts him in the first empty place (if none is empty, he takes the last place and that man goes OUT).
  A tap on a man IN takes him OUT and leaves his place empty, so the next tap fills exactly that place. Never more than the
  places. A wounded man carries his days in red, as on the crew screen; the + shows when a level waits.
- Under the rows, one line per man IN, in order: 1 YOU, LEVEL 2, PIT FIGHTER (his level and his pit rank: what he needs to judge
  the fight without opening anything). A man who is hurt says HURT in red there.
- The buttons are the sheet's own receipt buttons, in capitals: BACK, and FIGHT WITH 3 (PICK SOMEBODY when nobody is in, off).
- Sizes: the cell is the crew screen's at that screen (46 / 52 / 72); five men in a tournament fit on the phone without a scroll.
- The tap is a click on the beat-safe UI path (no sound added here; the sheet's own press sound stands).
- The same picker for ONE man (the yard of rule 546, the doctor's patient): places 1, the row IN reads THE MAN, and the screen's
  own choice for him (the lesson and its price, the wound card and its price) follows under the rows.

## 6. EVERY SCREEN THAT PICKS MEN, AND WHO MOVES IT
| screen | today | through the one picker |
|---|---|---|
| the pit's WHO GOES IN (slices/bohemia_arena_town.js) | its own cards | THIS BUILD (UI ELEVEN) |
| the tournament's five (same file) | its own cards | THIS BUILD |
| the fight's lineup (the crew screen's FRONT/BACK) | IS the picker's source | UI TEN (crew screen owner): fold its cell geometry onto the module |
| the yard's man (rule 546, slices/bohemia_town_yard.js) | a list of buttons | WORLD TWENTY-NINE, its first job, by the man: call BohemiaManPicker with places 1 |
| the doctor's patient (the settlement screen's clinic) | one injury card per man | UI ELEVEN next, places 1, the card under the rows |
| the hire (the settlement screen's hire cards) | the recruit's card (not yet a man of his) | the recruit is not a man of the company: the card stays, its head drawn the same way; measured next |

## 7. THE GATE (rule 547(e))
gates/one_way_to_pick_your_men_gate.js: (a) every man-picking screen's file calls BohemiaManPicker and carries no card style of
its own for a man (the pit's .ar-man, .ar-face, .ar-slot gone); (b) on the real surface (the settlement screen with a company, at
390 x 844 and 1366 x 768) the pit's picker draws every man as a picker cell, the cell the crew screen's size at that screen
(measured on the crew screen beside it), the name tag in the crew screen's type, the house rule one line at the top and no mark
on any man, five fit without a scroll, and the buttons are the sheet's own; (c) PLANTED: the old cards come back, red.

[bb Battle Brothers: the arena's collar sits in the accessory slot, so no dog; the temple and the training hall list your brothers
by the same small head]
[analog horror: the names on masking tape under Polaroids on a corkboard, the bench row and the in row, a thumbtack each]
