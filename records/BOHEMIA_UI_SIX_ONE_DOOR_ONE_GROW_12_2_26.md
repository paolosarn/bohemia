# BOHEMIA -- ONE DOOR, ONE GROW (UI SIX, 12/2/26; ask row 779 FOUND BY FIXES 4 11/27; rules 480(c), 482, 495; UI FIVE's NEXT (1))

FIXES 4 11/27 (row 747's measurement, the demo upright, 1x and 4x): 'THE END SCREEN GROWS IN TWICE, AND THE FIRST IS NEVER SEEN': UI's
__NOTHING_POPS__ 'end screen' row (slices/bohemia_ui_nothing_pops.js) popped #spoilsdoor out of the phone the moment it was on the page (a
263 ms stepped grow, will-change on a full-glass layer) while MOTION 3's door (slices/bohemia_motion.js watchSpoils) held it at opacity 0
until the loot page was drawn, then grew it again from its own box. Two owners for one door. The ask: one owner.

## MEASURED (the demo upright, the loot screen opened and closed the shell's own way: spoilsOpen with a won fight's pockets, spoilsClose)

| case                        | the pop layer: in / out | MOTION's door: in / out |
| before (main 21f5b196f)     | 1 / 1                   | 1 / 1                   |
| now, MOTION on              | 0 / 0                   | 1 / 1                   |
| now, MOTION off (setting)   | 1 / 1                   | 0 / 0                   |

The out was doubled too (the layer's shrink of a removed node and MOTION's spoilsClose fold).

## THE FIX (__ONE_DOOR_ONE_GROW__)

A row in the pop layer's table may name a MOTION door (row.door: 'spoils'). While MOTION has armed that door on the page (document
.__bmM3spoils, set by watchSpoils) and is not switched off (__MOTION_THREE_OFF), the layer neither grows the door in nor shrinks it out;
MOTION does both. MOTION off: the row as before (nothing pops either way). The row stays in the table, so THE PHONE IS THE DOOR's L4 still
names the screen. window.__POPS_TO_MOTION counts the deferrals.

Why not MOTION dropping its hold: MOTION's hold is what keeps the screen dark until the loot page is drawn (no blank frame); the layer's
grow ran over a screen that was still empty. The owner that knows when the page is ready keeps the door.

## GATE ONE DOOR, ONE GROW (gates/one_door_one_grow_gate.js), 10/0

G1 MOTION on: one grow in and one fold out, MOTION's, none of the layer's; G2 MOTION off: the layer's once each; G3 nothing threw; on the
demo upright and on its side and the alpha upright. PLANTED (the row's door taken off): 1 and 1 both ways, G1 red.
Neighbours: NOTHING POPS UP 23/0, THE PHONE IS THE DOOR 17/0 alone (13/4 with a second browser running: its frame-time legs on the
settings, a sheet and the scavenge, not the loot door).

Nothing new to see on his screen (the first grow was never seen); the loot screen does one grow's work instead of two. No VOTE card.

[bb Battle Brothers' loot screen opens once, and it is there]
[analog horror: one door, one hinge; a second hinge squeaking behind a door that never moved is the kind of sound that keeps you up]
