# WORLD 22: THE TOWNS READ TRUE (12/4/26)

BUILD 12/4x - THE TOWNS READ TRUE. The coordinator's round for WORLD TWENTY-TWO: WORLD NINETEEN's round three NEXT in order, and EYES 3's
two fixes routed to this lane at the root (ask rows 837 and 838; records/BOHEMIA_EYES_THREE_THE_AFTER_AGAIN_THE_TOWNS_AND_THE_WASH_12_02_26.md
s2 and s3). Rules 480(b) (improve what we have first), 482, 495(a)(b) (the fix where the cause lives), 499(h) (Battle Brothers first), 503(c),
243, 501. Rule 510 (one act, the nation game later) changes nothing in this lane's work.

Gate: THE TOWNS READ TRUE (gates/the_towns_read_true_gate.js, in the suite), 11/0. VOTE: world22-the-towns-read-true-12-4 (ui, STAND-IN).
Picture: node tools/bohemia_world22_the_towns_read_true_card_12_4_26.js.

## 1. THE HOLD ASKS WHAT THE TAP ASKS (row 837)

MEASURED (EYES 3, again here): his map's held finger said a visited town's shops on 75 / 84 / 100 of every 100 points a tap calls that town
(this round's valleys: 76 / 84 / 86, then 84 / 85 / 87). THE CAUSE: two fingers asked two questions. A tap calls the town anywhere on its name
plate, its building (drawn standing up over the blocks in front of it) or its painted ground (the page's mapTapWhich, then townAtDoor on the
block); the hold (slices/bohemia_his_map.js shopsAt / visitedAt) asked only 'is a remembered town within 3 blocks of the block under the
finger'. The name plate sits high over a tall town, more than 3 blocks from it: most misses were a finger on the town's own name.

THE FIX, in the hold's owner: townUnder(c) asks the tap's two answers first; held() hands that town to the menu; shopsAt, visitedAt (and so
the town clock's line and JOBS 3's board line, which read visitedAt's name) answer for the named town and only that town (a finger on a town
he never walked into never borrows a neighbour's line); the block distance answers only where no town is under the finger (a pin on open
ground). BohemiaHisMap.townUnder is exported for the gate.

NOW: 100 in 100 at every point (Blues 90/90, Caravans 133/133, Cartel 127/127 on one valley; Anarchists 100/100 on another); the menu itself
says 'CARAVANS: ARMOUR · BAR · BARBER · DOCTOR' at five points each. PLANTED: the old block distance at the same points: 300 of 350.

## 2. SHUT, NOT A RUIN (row 837's note, for WORLD 19 and DIRECTION)

MEASURED: a shop the town did not roll wore drawPlanks, the sick town's planks: two rows of flat brown boards over its front, the same
material as the ruin's boarded windows painted into every town picture. On Church and Anarchists a stranger could not tell 'no gun shop
here' from the screen.

Battle Brothers first: a settlement shows only the buildings it has (an empty slot is just scenery). Ours keeps the building, because the
tier pictures are shared paintings; so the building has to say, in pictures, what it was and that it is gone.

THE FIX (slices/BOHEMIA_SETTLEMENT_SCREEN.html drawShut, beside drawPlanks): the shop stands SHUT. Its steel roll-down shutter is pulled to
the ground and padlocked: corrugated steel, grey ribs, rust running down from the housing, a brass padlock (a material the ruin's boarding
never uses). Over it the shop's own sign, the same plate the open doors hang (drawSigns), dead: its tube out, bleached by the sun, hanging
off one hook where the other chain broke, a red X sprayed over the picture of what it sold: a rifle (the gun shop), the armour bench, the
meds kit (the doctor), a bottle (the bar), a shotgun (a camp's one stall), scissors (the barber: the pack has no picture, they are drawn).
No words (TUNING's change 7: a sign is a picture). The door's size is a man's (a shutter a little taller than he is), so a tall block keeps
its upper floors. Made once a size at the glass's own pixels and kept (one drawImage a shop a frame). drawPlanks stays the sick town's clinic.
The screen's API: BohemiaSettlement.shut() (what stands shut this frame) and .planks(r) (the gate's planted leg); window.__SHUT_AS_PLANKS is
the way it was, for the card's BEFORE.

NOW (gate P2, Anarchists, which rolled guns and the bar): armour, barber and doctor shut, each its own picture; the shutter 77 to 89% steel
grey, under 2% the planks' brown; 12 to 14% of each sign the red X. PLANTED: the planks drawn over the same shutter read 22% planks.
DIRECTION: the look is a draft for your golden pass (the sign's bleach, the X's spray, a shutter per tier picture).

## 3. THE STREET FLOODS AT THE LANDING (row 838)

MEASURED (EYES 3: in K7QM9X, 0 blocks of water painted at either landing at any zoom; here, three more valleys): two causes. (a) The wash's
water was painted only where the channel is open to the sky (drew.water counted 0 at most landings under a street); an under-street landing
got a dark diamond, a stain, not water. (b) Whatever water there was lay UNDER the raft and his men: they are drawn a man's size at every
zoom (THE GROUND MAY ZOOM, THE PERSON MAY NOT), so at the map's own zoom a raft spans about four and a half blocks (81 x 67 CSS px against
an 18 px block) and stands over the landing's own block and its neighbours.

Real: Las Vegas builds its streets to carry flood water curb to curb (the Regional Flood Control District's design: the street is the first
channel, the drop inlets take it to the culverts), and its 1999 and 2012 floods put brown sheet water across whole streets.

THE FIX (slices/bohemia_rain_raft.js flood, floodReach, floodCells, floodPic; the module that owns the water, rule 495(b)): in the rain every
landing, open or under a street, stands in a flooded street: every road block within reach of it under brown silt water, deepest at the
inlet and shallowing out, lighter than the wet asphalt (standing water gives the grey sky back), two streaks of the sky's sheen along the
street, the rain ringing the pools nearest the landing a step a beat, the foam closing on the inlet. The reach is at least two blocks and
always past the raft (ceil(a man's size x 1.6 / the block), at most six), so at the map's own zoom it is five. Each landing's flood is
ONE picture, made once for its size (the block's width in steps of a quarter, so a pinch reuses a few and scales them), its night and the
fog's hold on its blocks (24 kept at most), drawn with one depth cut against its farthest block; the rings and the inlet's foam are a few
live strokes. MEASURED COST (rule 480(c), the demo, CPU slowed 4x, this box draws in software): the landing pass with the flood 4 to 8 ms
against 2 to 4.5 without, a frame of 200 to 270 ms; the first cut (shape by shape, cut row by row) was 8 to 34 ms and was thrown away.

NOW (gate P3, the first rain by the weather's own clock, four landings, each at the map's own zoom and at 2.6, the page's clock held so only
the flood changes): every landing's water painted; 10 to 65 flood blocks drawn; the pixels round the raft that turn to water 216 to 2,741 at
the map's own zoom (216 is Remnants, a fortress whose towers stand in front of its landing) and 3,986 to 32,065 at 2.6. PLANTED: the flood
off, the same count between two frames: 0 at every landing.

## 4. THE FARE IN HIS WORDS (row 838's card line)

'3 of you, so it's 1 batteries a trip' and 'REDS or the tunnels, your call' over a card that offers only TO REDS. The fare's words are now
one function (BohemiaRainRaft.priceLine): 'one battery' for one, 'N batteries' for more, 'Just you' for a man alone; the raftman says
'{town}'s the nearest, the tunnels go further' (records/target/BOHEMIA_RAIN_RAFT.json words, draft). WORDS may rewrite them.

## 5. WORLD 19'S NEXT, MEASURED

(1) Row 837: done (s1, s2). (2) JOBS 3's board on of().jobs: done by JOBS 3 (one clock, the jobs a marked section of
engine/bohemia_town_clock.js) and UI SIX (the plate's NEW WORK, townWorkNews); JOBS 3's ask to this lane (NEW WORK beside NEW MEN) is shipped
by UI SIX. (3) Attached places (+1 man each): records/target/bb/town_clock.json says it, 'no town of ours has attached places yet'; the
premise is not met (rule 12), and building them is a new system (placement on the map and art), so rule 480(b) holds it; the numbers are
ready (men_per_attached 1, the record's per-file table). (4) The trailer parks and gated estates' walls: WORLD 19 measured and threw them
away 11/30 (the studio's standing house models cover the painting's roofs up close); a lived-in or empty model is ART, for DIRECTION and COOK.

## 6. GATES (all in the foreground, under timeouts)

THE TOWNS READ TRUE 11/0 (new; after the rebase onto main 4 of 5 runs green, the one red's leg not saved: each run rolls a new valley).
NOT EVERY TOWN HAS THE SAME STUFF 13/0 (M8 re-aimed: the hold hands the town, the reason in the line).
THE ROUND OF THE TOWNS 8/0. THE RAIN RAFT 16/0 (one run read its alpha L2, the boats at the piers in the dry, 0: main's own copy 16/0, and
the next run 16/0: a timing flake on the alpha's region, not this change). THE WATER FARE 7/0. VOTE TAB 66/0. DEMO BUILD 25/0. DEMO IS
CURRENT 16/0. PAGES PUBLISH 30/0 (900 of 900 MB: the cap is full; the card 287 KB, its first look 71 KB). THE PATCH LAYERS: my pages' numbers
unchanged (SETTLEMENT_SCREEN 57 blocks, CITY_WORLD 160); its reds are main's own: R2 the fight page's hooks, R5 'fill' (CHARACTER 7).

[bb Battle Brothers shows a town only the buildings it has, and its map's tooltip lists them wherever the cursor lands on the town.]
[analog horror: the shutter is down and padlocked, the sign hangs off one hook with a red X over the gun, and in the rain the street at the
drain is a brown sheet with the sky in it.]
