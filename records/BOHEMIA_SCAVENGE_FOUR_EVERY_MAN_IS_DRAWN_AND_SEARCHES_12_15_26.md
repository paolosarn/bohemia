# SCAVENGE FOUR: EVERY MAN IS DRAWN AND SEARCHES (12/15/26)

Ask row 1193 (after rows 1178 and 1179, SCAVENGE THREE's BUILD 12/15e). Lane SCAVENGE FOUR, opened by the coordinator 12/15.
Gate EVERY MAN IS DRAWN AND SEARCHES (gates/every_man_is_drawn_and_searches_gate.js, in the suite after THE SCAVENGE SCREEN IS CLEAN).
Pictures: records/target/scavenge_four/. No VOTE card (rule 580: a fix, not a look choice of his).

## s1 What he said

Paolo 12/15, after 12/15e ('every man on the ground'): 'and the ryhtym looting mini game my people are invisible not doing searching
animations so keep that in mind'. Two things: on HIS phone his men are still not drawn on the scavenge board, and none of them plays a
searching move.

## s2 Why 12/15e passed and his phone did not (REPRODUCED)

12/15e's gate played the coordinator's late save: twelve stock men (person_town_N looks). His save has the man HE MADE in the maker
(RUN THREE, rule 263(b); CHARACTER TEN, rule 518): bohemia.main.v1, look 'main', composed from his parts by engine/bohemia_man_kit.js and
NEVER A FILE. The fight loads the kit; the scavenge page did not. So the scavenge page asked the server for fight_rig/main.webp, which does
not exist: the handle failed, the failure was kept, and his main man was never drawn.

Reproduced from the late save with a made man written in (tools in the gate): Homeless, upright, the board dealt 6 men, CHUY (main.webp)
'sheet failed, never drawn', the other 5 drawn. That is his laptop's picture in row 1179 exactly (two men: one missing, his own), and it is
the man he plays.

Three more ways a man stayed blank on a phone once his picture went, all in slices/BOHEMIA_SCAVENGE.html and slices/bohemia_sheets.js:
1. A sheet that failed once (a dropped connection on a phone) was never asked again: the handle stayed failed for the page's life, and the
   sheet loader kept its failed index, table and size check as answers too, so asking again would have failed from memory.
2. A picture let go (a bitmap closed, an image's address dropped) left a handle with nothing in it, never asked again.
3. A cut drawing made on a canvas the phone gave no memory to (Safari's cap on canvases: such a canvas draws nothing and reads back
   empty; WebKit took the cap out in mid 2023 per PLUMBER 8's research, older phones still have it) came out empty and was KEPT as
   'nobody here', so that man was never drawn again.
And the warm bake (the board baked while he reads the lot's sheet) asked the men's sheets as if they were pictures: it threw on the first
man and asked nobody after him.

None of the three could be reproduced as HIS cause from here (no iPhone, no WebKit browser on this box: only Chromium is installed); the
made man is the cause reproduced. The three are closed anyway and the gate plays each one.

## s3 What is in the game now

EVERY MAN IS DRAWN (__A_LOST_PICTURE_IS_FETCHED_AGAIN__):
- THE MAN HE MADE: his composed atlas is copied from the page the game opens over (his town has already composed him to stand him in
  camp): a bitmap of the scavenge page's own, so a let-go here never empties the town's. He stands with his mates from the first frame
  ('borrowed'). When the town is still composing him (it had just opened), he is taken from there the moment it is done, never composed
  twice (12 s, then made here). When no page above has him, the kit is loaded on the scavenge page and composes him there ('made here',
  2.4 to 4.2 s on this box; he waits, invisible, and appears once: law 15). The kit is not on the page from the start because it composes
  the moment it loads.
- A LOST OR FAILED PICTURE IS ASKED AGAIN: half a second on, then doubling, never past 8 s, from every frame that draws him; the moment it
  lands his drawings are cut and any empty cut of his is thrown away. slices/bohemia_sheets.js no longer keeps a failed index, table or
  size check (the next ask fetches it again).
- A CUT THAT READS BACK EMPTY IS CHECKED: an empty cut is kept only when the canvas proves it can hold a pixel; a cut whose own pixels read
  back empty is never kept; a failed cut is tried again a second on, never every frame. A man whose cut cannot be made is drawn STRAIGHT
  FROM HIS SHEET (the cell from the atlas through its table onto the board's own canvas, no new canvas on the way: the aftermath's way).
- The warm bake asks every man's sheet (a handle), so his drawings are ready when the press comes.

EVERY MAN ON A FIND SEARCHES (__EVERY_MAN_ON_A_FIND_SEARCHES__), reuse-first: ANIMATION's town activities (slices/rig_town, rendered on
each man's own build at the fight's pixel, played by engine/bohemia_idles.js, the way the aftermath plays a man looting the dead):
- A HOUSE'S DOOR AND A DEAD CAR: LOOT (FM 3-21.8's search: down on a knee, both hands in, rummaging out and in, digging, a glance over his
  shoulder).
- THE JUNK: UNPACK (bent into the heap, rummaging, a bundle hauled up and tossed onto the pile).
- THE FIND: the moment it comes out he LIFTS IT AND LOOKS AT IT on the next beat (the loot's 'find': pulled out, held up, looked at,
  pocketed; the junk's 'dig': hauled up, tossed), then stands holding it (his carry). Nothing found: he stands.
- EVERY KEY ON THE SONG'S GRID: the town moves play on the scavenge song's own clock (beatAt: three keys a beat at 120, the rig's
  keys_per_beat), each man his own offset; measured, every change lands the first frame past a key.
- HIS SIZE IS THE FIGHT'S: the same css-per-sheet-pixel as his standing drawings (THE GROUND MAY ZOOM, THE PERSON MAY NOT), his feet where
  they stood, pixels unsmoothed. Analog horror at the source: the moves are the rig's own renders under the dusk and the torch, nothing
  added on top.
- A LOOK THE TOWN NEVER RENDERED (the man he made: his kit carries the fight's moves only) searches DOWN ON A KNEE (his own sheet's kneel,
  the fall's first key) and stands up holding the find. If his parts are the kit's own man (YOU's clothes), he plays YOU's town moves.
- A MAN WALKING TO A FIND WALKS (his six-key walk, unchanged); the men waiting keep their step on the beat (unchanged).
- His move's sheet is asked the moment he is sent (it lands while he walks); each man's town table is asked as the game starts; where
  his lift begins on his clock is worked out at the tap, never inside the phrase. Everything this page decoded is let go when it closes.

## s4 The gate

gates/every_man_is_drawn_and_searches_gate.js, registered as EVERY MAN IS DRAWN AND SEARCHES. From his late save WITH A MADE MAN at
390x844, 844x390 and 1920x1080, Homeless's lot searched with a real finger (a mouse on the laptop):
- D1 every man drawn (the made man included), each seen by his own pixels (the canvas read with him and with only him left out).
- D2 every picture let go and every cut forgotten mid-play: all drawn again within 4 s (measured 181 to 805 ms).
- D3 canvases with no memory (simulated: every canvas made from then on draws nothing and reads back empty): all still drawn (all ten
  straight from the sheet).
- D4 (upright) the scavenge page's first two fetches of every atlas cut and the whole sheets 404 (the published site ships atlases only):
  all drawn, each sheet asked again (18 cut, 9 asked again, 169 to 280 ms).
- D5 (upright) the made man composed on the scavenge page itself: drawn again (2.4 to 4.2 s).
- S1 a man sent walks; S2 through the phrase his drawing is a search move every frame (the loot or unpack, or the kneel), never a stand,
  three keys or more; S3 every change the first frame past a song key; S4 the find lifted within two beats, then held standing.
- PLANTED (upright): __SCAV_NO_REFETCH + pictures dropped, __SCAV_CEL_TRUSTS_ANY + dead canvases, __SCAV_NO_MADE (the made man asked as
  a file, no kit), __SCAV_STILL_SEARCH (the still poses): each red.
- Each size plays a different thing: a house's door upright (LOOT, lifted 1 beat after the phrase), the junk on its side (UNPACK, hauled
  up 0.87 beats after), a car on the laptop (LOOT, 1.1 beats after). Every change of a move the first frame past a song key (3 to 58 ms
  past it: one frame on this box).

RESULT (the shipped tree, BUILD 12/15l): upright 17/0, on its side 11/0, the laptop 11/0 (39/0), the ten men of the late save plus his made man 10 of 10
at every size.

## s5 Checked against his standing screen laws

1 nothing pressed outside the phone added; 2 the phone covers nothing new; 3 nothing new on the screen but his men moving; 8 nothing pops;
12 the moves are the rig's own renders; 13 no placeholder (a man not yet in waits, he is never a box); 15 he appears once, as himself;
16 one phone, unchanged; 17 the three sizes (pictures below); 18 no new words.

## s6 Pictures (records/target/scavenge_four/)

BEFORE_UPRIGHT_HIS_MADE_MAN_NOT_DRAWN (the old way planted, __SCAV_NO_MADE: the made man asked as a file; he is missing),
AFTER_UPRIGHT_BOARD_EVERY_MAN_HIS_MADE_MAN_TOO (all drawn, his made man in the black jacket), AFTER_UPRIGHT_SEARCHES_A_DOOR_THEN_LIFTS_THE_FIND
(down on a knee at a door, then the find held up and looked at), AFTER_SIDEWAYS_BOARD_EVERY_MAN, AFTER_SIDEWAYS_DIGS_IN_THE_JUNK_THEN_HAULS_IT_UP
(bent into the heap, then a bundle hauled up), AFTER_LAPTOP_BOARD_EVERY_MAN, AFTER_LAPTOP_KNEELS_AT_A_CAR, AFTER_UPRIGHT_NO_CANVAS_MEMORY_DRAWN_
STRAIGHT_FROM_THE_SHEET (canvases with no memory: every man still there). The look script: records/scavenge_four/look.js.

## s7 What I could not check

His own phone. No WebKit on this box (only Chromium is installed), so Safari's own decoder and canvas were simulated, not run. His own
made man's parts (the gate makes a man with a jacket, olive skin, a buzz); any parts compose the same way.

## s8 Routed

CHARACTER: the made man has no town moves (rig_town is rendered for stock looks and YOU only), so his search is the kneel on his own
sheet; composing his town moves from parts would give him the loot and the dig too. ANIMATION: the loot is 'looting the dead' (a body
before him); a door and a car read with it, a search-a-door move of its own would read better.

## s9 Gates on the shipped tree

EVERY MAN IS DRAWN AND SEARCHES 39/0 (upright 17/0 again on the tree rebased onto BOWL TWO's 12/15k); THE SCAVENGE SCREEN IS CLEAN upright
18/0; THE SCAVENGE GAME IS PART OF THE GAME 12/0; SCAVENGE IS THE RHYTHM 42/0 (its P4 caught the kneeling man held still inside a beat on
the first try: the searching man keeps the crew's drop on the beat now); DEMO BUILD 25/0; PAGES PUBLISH 31/0; HANDOFF 10/0; GATE
REGISTRY 6/1 (the same old orphans as main; this gate is registered).
