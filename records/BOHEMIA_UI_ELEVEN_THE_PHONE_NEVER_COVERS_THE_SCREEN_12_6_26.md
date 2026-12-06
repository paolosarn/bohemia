# THE PHONE NEVER COVERS THE SCREEN, OFF THE CREW SCREEN: THE RESEARCH, THE MEASUREMENT AND THE DESIGN (UI ELEVEN, 12/6/26)

VAMILY rule 542 (Paolo 12/6, his screenshot records/paolo_screens/BOHEMIA_PAOLO_THE_PHONE_COVERS_THE_LEVEL_UP_12_6_26.png: 'Do you
see how the phone is like in the way of the UI and shit?'). Rule 549(e) splits it: UI TEN takes the crew screen (his picture is the
crew screen's level-up), UI ELEVEN takes every OTHER screen and the gate (b), (c). Written before the build (rule 556).

## 1. HOW BATTLE BROTHERS DOES IT (rule 499(h))
- Nothing of Battle Brothers floats over a screen. The world map's controls sit on the map's own edges (the top bar, the corner
  buttons); a town, the character screen, a fight's end are whole screens that own the glass while they are open; the fight's HUD is
  a strip at the bottom edge, never over a tile you have to read. The rule under all of it: a panel is either a screen or an edge.
- Our phone is a held object (the 9/11 law), so it is neither: it must behave like an edge where it stays (the map, a town, camp, the
  fight) and leave the glass where a screen needs all of it (the second votes, 9/23: THE PHONE IS IN THE CITY VIEW ONLY).

## 2. THE REAL WORLD
- A phone's own interface: a floating button never sits over content; the content scrolls or pads so its last row clears the button
  (the platforms' safe areas and content insets). Map apps pad the camera by the panel's width so the middle of what you see moves off
  the covered margin (our phone's padding, BohemiaPhone.padding, from the 10/26 research).
- A dashboard in a car: the phone mount is placed where no gauge is; nobody reads the speed through the phone.

## 3. WHAT IS TRUE TODAY, MEASURED (tools/bohemia_under_the_phone.js, the demo, real touches; 12/6, main 3a7387701)
THE INSTRUMENT reads the phone's REAL box (#bohphone with its translate, shown down its ancestors), because BOH_PHONE_RECT() says
'on' even while the phone has stepped away under a building's sheet (translated off, opacity 0); and a thing counts as covered only
when, at a point of the overlap, the phone is the topmost thing on the glass AND, with the phone lifted, the thing is what a finger
finds there. A thing: a button, a link, an input, [role=button], .act, [onclick], or any element whose own text holds a digit.
PLANTED: a button laid where the phone stands is found (1 under), upright and on its side.
| screen | upright 390 x 844 | laptop 1366 x 768 | on its side 844 x 390 |
|---|---|---|---|
| the town, the phone on the right and the left | 0 | 0 | 0 |
| every building's sheet (hall, board, stall, bar, clinic, smith, armourer, yard, lot, build) | 0, the phone steps away | 0 | 0 |
| the pit's WHO GOES IN | 0, the phone steps away | 0 | the pit's door did not open to a tap on its side (ARENA's, noted) |
| the map, the phone right and left | 0 | 0 | 0 |
| a road event's card (A KID WITH A CAN) | 0 | 0 | 0 |
| the settings card | 0, the phone hidden | 0 | 0 |
| the fight's lineup | 0 (its controls are ON the phone) | 0 | 0 |
| the fight's end and the spoils | 0, the spoils cover the phone | 0 | 0 |
| camp | 0 | 0 | 0 |
| THE CREW SCREEN (his picture) | UI TEN's (rule 549(e)) | | |
(The gate's run, 12/6, filled the last cells: every one 0.) So off the crew screen the phone covers nothing today. The danger is tomorrow: the next card, sheet or label any lane adds. Seen in
passing, not a rule 542 defect: camp's talking card ends 5 points into the phone's top corner (its words are on the phone, nothing to
press there); the spoils on its side cut YOUR STASH's row at the glass's bottom edge (the spoils' owner).

FOUND ON ITS SIDE, FIXED IN THIS BUILD (rule 547(d), the same round): the pit's WHO GOES IN ran BACK and FIGHT off the glass's bottom
edge on a phone on its side (844 x 390: content 325 in a sheet of 307; the twelve-man company 339). On a short glass the list of who is
in now stands beside the faces (slices/bohemia_man_picker.js, max-height 499): 263 and 270 in 307, every man and both buttons whole.
gates/one_way_to_pick_your_men_gate.js now measures on its side too (B1 to B5) and B5 reads every man and button whole on the glass.

## 4. THE COOKED DESIGN
- Where the phone stays (the map, a town, camp, the fight), it is an edge: every screen there lays its buttons, numbers and choices
  in the glass the phone leaves (the town's frame, the map's padding, the fight's controls on the phone itself).
- Where a screen needs the whole glass (a building's sheet, the pit's pick, the spoils, settings, VOTE), the phone steps away and
  comes back the beat the screen closes (slices/bohemia_phone.js away, kept as it is).
- THE GATE holds it for every lane: gates/the_phone_never_covers_the_screen_gate.js walks the demo with real touches upright and on a
  cheap laptop: the town (the phone right and left), every building's sheet, the pit's pick, the map (right and left), a road event's
  card, settings, the fight's lineup, its end and the spoils, camp; on each: NOTHING under the phone; PLANTED: a button where the phone
  stands is caught. The crew screen is UI TEN's leg of the same rule (it may call the same instrument).

[bb Battle Brothers: a panel is a screen or an edge; nothing floats over a tile or a number you must read]
[analog horror: a phone face-down on the dashboard, its corner over nothing but the cracked vinyl]
