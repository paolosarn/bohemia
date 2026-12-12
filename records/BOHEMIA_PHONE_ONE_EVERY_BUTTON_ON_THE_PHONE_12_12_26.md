# PHONE ONE 12/12: EVERY BUTTON ON THE PHONE, THE LINE-UP IN IT (VAMILY rule 238(a)(b)(h), rule 600, ask row 1089)

BUILD 12/12u - EVERY BUTTON ON THE PHONE, THE LINE-UP IN IT. Session PHONE ONE (session_01GKDyuwiyY5yMVLrZa8BPdz). Also rule 238(i)
(YOUR PLACE onto the phone, ask row 1092), added by the coordinator mid-round.

## s0 HIS WORDS, AND THE ROOT

Paolo 12/12, with his screenshot of the fight's opening (records/paolo_screens/BOHEMIA_PAOLO_THE_LINE_UP_IS_NOT_IN_THE_PHONE_12_12_26.png:
the formation strip EVERYONE / + NEW and the CAMP DRAG A MAN HERE box at the bottom left, outside the phone; the phone beside it showing
FIGHT, the speed keys, STRIKE and 'You have no skills yet. A level brings a perk.'):

> 'You implemented new UI, but you don't put it where I want you to put it. How many times have I told you anything that's a clickable
> button can be in the phone, especially since there's nothing to do in the phone before I'm actually in control of the guys. I don't
> understand why you couldn't have put that team layout in the phone, especially before I'm in control of the guys... you say you write
> these laws, but I don't know if you're not checking them.'

Rule 238(a), his words 10/26: 'all the buttons are gonna be on the iPhone... all buttons will be on the phone so we're gonna have to make
things tinier, and that's OK, don't be scared to do that'. THE PHONE NEVER GROWS (238(b)).

THE ROOT, measured: rule 238 had no machine gate for six weeks (10/26 to 12/12). FORMATIONS TWO (12/10e) read rule 542 ('beside the phone,
never under it') as leave to build beside it, and nothing caught it. He was right that nobody was checking.

## s1 THE LINE-UP IS THE PHONE'S SCREEN, BEFORE TURN ONE

Before he is in control of his men (the fight's opening, FIGHT.S.deploy, not AUTO, not the pit's own picks), the phone's fight face turns
into the line-up:

* top: FIGHT (the big key that starts it) and the fight's row (WAIT, END ROUND, RETREAT, AUTO, the speed): they are the fight's own and
  RETREAT from the lineup stays one press away;
* then his saved lines as small cards, one under the other: EVERYONE first, then his saved lines (six at most), then + NEW. Each card is the
  line's picture (two rows of nine, every man's face in his place, the main man's gold under him), its name and how many go. The picked
  line is the one gold (THE STANDARD). The cards scroll inside the phone; the phone never grows (238(b));
* under them CAMP: the faces of who stays back (16 points each, a row that scrolls), or DRAG A MAN HERE when nobody does. A man picked on
  the board turns its label into '<NAME> TO CAMP' with the gold rim.

What a finger does, all of FORMATIONS TWO's behaviour kept (rule 600, slices/bohemia_lines_strip.js stays the one place it is worked out):

| press | what happens |
|---|---|
| a card | his men stand in that line at once; everyone else walks back to CAMP |
| + NEW | he stands alone, a new card picked |
| a face at CAMP | that man comes in (the cap refused and said) |
| a man tapped on the board, then CAMP | he stays back (the main man never: 'You always go.') |
| a man DRAGGED off the board onto the phone's CAMP | he stays back (the drag crosses from the fight's page to the phone's; the board does not pan under the phone while he is carried there) |
| the picked card's name | an input on the phone; typed, ENTER keeps it |
| the picked card's X | once arms it (DELETE?), twice deletes it and EVERYONE stands |

The moment FIGHT is pressed the phone is the fight's own keys again (the man's card, RELOAD, STRIKE, the skills).

The board carries nothing of it: in the game the strip never shows (BohemiaLinesStrip.inPhone). On COMBAT's bench (BOHEMIA_FIGHT.html opened
on its own, no phone drawn there) the strip is exactly as FORMATIONS TWO built it, and PICK A LINE WHEN THE FIGHT OPENS is 29/0 on it.

How it is built (PLUMBER 15's rule, 507: the phone keeps nothing of a fight's page): the fight's page answers P.lineup() (plain words,
numbers and ids: the cards, CAMP's men, the man picked on the board, the armed X), P.linePic(id, cell) and P.lineFace(id) (pictures drawn,
copied by the phone and let go), and P.lineAct(kind, arg) presses through the strip's own functions. The drop over CAMP reads the phone's
tray in the fight page's own pixels (BohemiaPhone.offset, new).

## s2 THE OLD WORDS GO

'You have no skills yet. A level brings a perk.' (and 'X has no skills yet', 'No skills on this man yet') is gone from the phone. In the
opening the phone shows the line-up; in the fight it shows what he can do and nothing about what he cannot. A man carrying a dog is still
told how to let it go (DOGS ONE, rule 603): that is a press he has.

## s3 THE SWEEP: EVERY PRESS OUTSIDE THE PHONE, BEFORE AND AFTER

The instrument: tools/bohemia_every_button_on_the_phone.js (every thing a finger can press right now: a button, a link, an input,
[role=button], .act, [onclick], a tab stop, anything drawn with a pointing finger; shown, on the glass, and what the glass hands a finger at
its box; OUTSIDE the phone's real box). Played on the demo, a stranger's new game, real touches, his phone upright (390 x 844) and on its
side (844 x 390). The allow-list, named: the board's tiles, the town's buildings, the map itself, the hover card (238(a), 238(h)).

| screen | BEFORE (12/12q) | AFTER (12/12u) |
|---|---|---|
| a town (at rest) | 0 outside | 0 |
| the map | 1: WHAT IS NEXT (WORLD THIRTY-TWO's tracker, rule 613), a 30-point button top left (8,52 upright; 8,50 sideways) and its list | 0: WHAT IS NEXT is a small well in the phone's row (crew, relations, WHAT IS NEXT, settings) showing the map's own flag and needle; a tap is its list on the phone's own page; a line tapped is tracked on the map. The map's button still paints (its picture is the phone's) and never stands on the glass while the phone is up |
| the fight's opening | the line-up strip: EVERYONE and + NEW (cards, 16,725 to 203,778 upright), the CAMP tray (a tap target with no pointer, found by reading the code), every saved line's card and X | 0: all of it is the phone's screen (s1) |
| a fight turn, his man up | 0 | 0 |
| the map, YOUR PLACE's lone button (rule 238(i), his screenshot records/paolo_screens/BOHEMIA_PAOLO_YOUR_PLACE_AND_THE_BOSS_BUTTON_12_12_26.png) | the big gold YOUR PLACE beside the phone (158 x 48 upright): LATER's (before he plants) and the way home (planted, away) | 0: it is the phone's band button (YOUR PLACE, where the clock word stands); one tap does what it did (LATER's opens the flow again, the way home walks him home); the glass draws nothing for it; like the glass's own it waits while a card, the map's voice or a meeting holds the glass. Planted and home, the band is still the record's door (its bill, who lives there) |
| the phone's size | 124 x 276 upright, 111.6 x 248.4 sideways, the same on every screen | the same (238(b): it never grew) |

FOUND, NOT MOVED THIS ROUND (named for the coordinator; the gate holds the first one so it can only shrink):

| screen | what stands outside the phone | why not this round, and the next step |
|---|---|---|
| a road event's card on the map (A KID WITH A CAN) | its choices: 3 buttons (34,389 to 356,537 upright) | 42 checker and tool files across the lanes press or read these choices where they stand (grep data-road, 12/12); moving them is its own job. THE NEXT STEP: the person texts him and he answers on the phone (the card keeps the face and the words; the choices become the phone's reply keys). Held by the gate's B7: the choices are the only presses outside the phone with a card up, 3 at most |
| the spoils, after the fight | LOOT ALL, MAKE CAMP, LEAVE (the screen's foot), the three counts (+N BATTERIES...) and every piece left (the slots) | the spoils is a screen that grows out of the phone's corner and the phone steps away under it (UI's EVERY SCREEN POPS OUT OF THE PHONE); 63 checker and tool files press its foot (grep lootall and #leave, 12/12). THE NEXT STEP: its foot (LOOT ALL, MAKE CAMP, LEAVE) on the phone the way the crew screen's DONE is (UI 11/2's precedent); the pieces stay the screen's own, like the stash's pockets |
| YOUR PLACE's talking panel on the map (his best man's face and one line, with LOOK FOR GROUND / LATER, PLANT HERE / CLOSE, WALK THERE, GO IN) | its two buttons under the face's line | the same kind as the road card: a person says one thing and the answer is right under it. THE NEXT STEP is the road card's: the face and the words on the glass, the answer on the phone. Its spot marks (a face and three bars on each good block) stand on their blocks: the map's own marks, a tap on the map |
| a building's sheet in a town (the hall, the board, the stall, the bar, the smith, the armourer, the barber, the clinic, the train, the lot) | each sheet's close and its buys, sells, hires, slots | the phone steps aside for a shop by his own word (10/27: 'if you're in the shop, the phone animated to the shop, just so it's not there anymore'); a sheet is the building's own screen and its goods are the building's, as the town's buildings are (238(a)'s own aside). Not counted as a defect; named so nobody reads it as missed |

## s4 THE GATE (a law without a machine gate is not enforced)

gates/every_button_on_the_phone_gate.js, registered in gates/bohemia_gates.py as EVERY BUTTON ON THE PHONE, so every lane's suite runs it:

* B0 PLANTED: a button laid on the map beside the phone is found (the instrument can see);
* B1 a town, B2 the map, B3 the fight's opening, B4 a fight turn with his man up: no press outside the phone (the allow-list aside);
* B3 the line-up is the phone's screen (EVERYONE, + NEW and CAMP in the phone, no strip on the board, no stale 'no skills' words);
* B6 FORMATIONS TWO's line-up whole on the phone, with real fingers: + NEW, a face at CAMP tapped in, a man dragged off the board onto the
  phone's CAMP (a real touch drag across the two pages), a man tapped then CAMP tapped, the main man always goes, the name typed, the X twice;
* B4 the phone is the fight's own keys again after FIGHT;
* B5 the phone is one size on the map, in the town, at the opening and on his turn;
* B7 THE DEBT ONLY SHRINKS: a road card's choices are the only presses outside the phone on the map with a card up, 3 at most.

Both orientations. --probe prints every press outside the phone and never fails (the sweep, for any lane). --shoot <folder> writes a
picture at every step.

YOUR PLACE IS EASY (HOME BASE's gate) re-aimed in the same commit to rule 238(i): Y3 (LATER leaves one YOUR PLACE) and H2 (the way
home) now ask for the phone's band button, inside the phone, a press on top, and nothing on the glass; tools/bohemia_your_place_glass.js
presses it there. 76/0, the same count as on main.

THE PHONE (UI TWO's gate) re-aimed to 238(h): the fight opens on the line-up; FIGHT is pressed on the phone and its legs read the fight's
own keys on his man's turn. 274/0.

THE MAP SAYS LESS (WORLD THIRTY-TWO's gate) re-aimed in the same commit to the newer rule: W4 THE TRACKER is the phone's well and the
phone's page (the map's button never on the glass); W5 is THE PHONE NEVER GROWS (at LARGEST the phone and the well are the size they were),
where it asked the map's button to grow 1.3 times.

## s5 THE PICTURES (rule 565: before and after, upright and sideways)

records/target/phone_one/:
* PHONE_ONE_OPENING_UPRIGHT_BEFORE_AFTER_12_12.jpg: the fight's opening at 390 x 844, before (the strip beside the phone, 'You have no
  skills yet') beside after (the line-up in the phone);
* PHONE_ONE_OPENING_SIDEWAYS_BEFORE_AFTER_12_12.jpg: the same at 844 x 390;
* PHONE_ONE_THE_LINE_UP_UPRIGHT_12_12.jpg: the phone with a saved line picked (THE TWO) and a man at CAMP;
* PHONE_ONE_THE_MAP_UPRIGHT_BEFORE_AFTER_12_12.jpg: the map's WHAT IS NEXT, top left before, in the phone's row after.

## s6 NEXT (not built, named)

1. The road card's choices on the phone (the reply), then B7 asks for none; YOUR PLACE's talking panel the same way.
2. The spoils' foot on the phone (LOOT ALL, MAKE CAMP, LEAVE), then a gate leg for the spoils.
3. The crew screen's line strip (FORMATIONS TWO's own NEXT) built into the crew screen's own screen, never beside the phone.

[bb Battle Brothers keeps one formation on its roster screen and has no button outside its own panels; ours puts the line-up in the
phone's glass before turn one, one tap a line]
[analog horror: the lines are tapes on the phone's little screen; pick the cassette, the men walk out to their marks, the rest sit by the
fire off the frame]
