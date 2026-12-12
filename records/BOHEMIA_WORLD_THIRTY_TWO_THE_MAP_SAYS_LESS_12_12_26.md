# WORLD THIRTY-TWO: THE MAP SAYS LESS, AND ONE SMALL TRACKER (12/12/26)

VAMILY rules 608 and 613, ask rows 1061, 1070, 1072. BUILD 12/12c. TAB: MAP (the demo's map, out of a town).

Paolo 12/12, his long 'full suite' message:
- 'when I'm in the world map there's like way too much text on screen showing me the offscreen map locations'
- 'I don't need it to display new men, new work, new stock stuff, like just say that altogether bro... that's a lot of writing to
  display on the map... I don't want there to be so much random bullshit.'
- 'It's really hard to keep track of the next boss that I can kill and stuff, so... another button that can help us track all of
  these things, but always just keep the UI proper.'

## s1 MEASURED BEFORE (main af9069885, the demo, his phone 390x844 upright and 844x390 sideways)

Every town walked into on day 1, day 9 now, the fog lifted, three zooms. Pictures: records/target/world32/BEFORE_AND_AFTER_12_12.jpg.

- NAMES CUT BY THE GLASS'S EDGE, every frame: upright at the middle zoom 'NEMPLOYMENT OFFICE', 'ARK STATION', 'THE B',
  'COLORFUL · NEW MEN,' and 'TOCK 1050'; pulled out 'ANIMAL S', 'CHU', 'OMEL', 'STOCK 1050'; sideways 'THAT STILL PLAYS' and
  'THE LONG TABLE · THE FLOCK' at the right edge. THE CAUSE, six painters, each its own margin: a town's plate drawn for a town up to
  40 px off the glass (and a lit one slid back onto it), the region's places from 60 px out, the close view's town names slid in from
  40 px out, the land's ranges and lakes slid along the edge to be read, his map's plates from 30 px out, the camps' and road blocks'
  plates from 60 px out. And one real edge sign: when he asks where a good sells best, the best town off the glass got its battery
  and 'BEST 40 PRIMM' pinned to the glass's edge (slices/bohemia_his_map.js edgeSell).
- THE NEWS WRITTEN OUT: 'REDS · NEW MEN, STOCK', 'NETWORK · NEW MEN, STOCK 1050', 'COLORFUL · NEW MEN, STOCK' (WORLD 19's and UI SIX's
  plate, townPlateText).
- PLACES NAMED AT EVERY ZOOM HE PLAYS AT: at the opening zoom (a block 18 px) and pulled out, THE DOME, CHANNEL 8, HOME CENTER (twice),
  CLARK STATION, THE HALF HOTEL, THE BANK, ANIMAL SHELTER, QUAD PIT, A BARRICADE, THE COOK FIRE, the wild camps, and I-15 twice:
  real places from a block of 20 px, camps, lairs and road blocks from 10 to 14, wild homes from 14.
- THE PLANTED CHECK (the module off, the same 25 frames): words cut by the glass in 25 of 25 frames upright, 24 of 25 sideways
  ('SEVEN MAGIC MOUNTAINS', 'BOHEMIA BAY', 'THE INTAKE', 'HOMELESS', 'BOULDER CITY', 'JEAN', 'MT CHARLESTON LODGE', 'TULE SPRINGS').
- NOTHING TRACKS WHAT IS NEXT on the map: the next boss is a skull only where he is found, the main quest a line on the phone.

## s2 BATTLE BROTHERS FIRST (rule 499(h), 608(c))

How little its world map says: each settlement has its name in one short label under it; a camp, a ruin, a legendary place or a
roaming party carries no words on the map, and pointing at it is how you learn what it is and how dangerous it looks; nothing names a
place past the screen's edge, there are no arrows to off-screen places, the map is panned and zoomed to look. A town's new recruits or
new stock are not written on the map at all: you learn them by going. OURS keeps the one thing his own round of the towns asked for
(rule 504(a): 'it takes a certain amount of time for quests to recharge and settlements to get new recruits... you plan your route'),
as one mark, and puts the words behind a tap. Valheim's own pins (rule 243(b)(2)) are the tracker's pins.

## s3 WHAT IS BUILT (slices/bohemia_map_says_less.js, BohemiaMapLess)

(1) THE GLASS (608(a)). glassFit(x, y, w, h, ax, ay): null when the place's own point is off the glass or the plate cannot sit on it,
else the plate slid wholly inside. Every painter asks it: the town plates and every MAP_PLATES plate (mapPlatesDraw: a plate for a
place off the glass is dropped with its tap box; one stepped off the glass by the no-overlap nudge waits), mapNameFree (a box off the
glass is never free: the real places, the landmarks), the region's places (a job's name too), his map's plates (places, bosses,
crosses, pins, prices), the camps' and road blocks' plates (bohemia_world_state_map.js), the close view's town names, the land's names
and road shields (a range, a lake or a road whose own point is off the glass is not named at its edge; a road's number once a frame,
not at every bend). The edge sign for the best price is deleted (edgeSell); he pulls out to see the valley's prices.

(2) THE NEWS MARK (608(b)). townPlateText is the name only; townPlateNews(name) is what came in since (men, stock, work). A town with
news wears one amber diamond (5 px, the round marks' lit amber with their one-pixel shade) after its name, its room counted in the
plate. A tap on it (bohemia_map_finger.js, before any other answer) puts the news in words on the map's line, 'CARAVANS: NEW MEN, NEW
STOCK.', plus what is still to come, and does not walk him. The held finger's clock line and the phone's three marks are unchanged.

(3) PLACES SAY THEIR NAME UP CLOSE (608(c), the coordinator's 'remove any other map text that does not earn its place'). One number,
BohemiaMapLess.PLACE_TW = 40 (a block 40 px, the close view; the map opens at 18): a real place, a camp, a lair, a legend or a road
block names itself only from there in; its picture and its tap stand at every zoom. A wild home is named only once he taps it (Battle
Brothers' camps), and a beaten band's cart carries no 'THEIR CART' (its tap still says it). Towns, a job's place, a boss's count and
skulls (rule 599(d)) stand at every zoom.

(4) THE TRACKER (613). One button, 30 x 30 px, left, 6 px under the top bar (#bmtb), clear of the phone: a white flag on the tape's
35% black, a pale one-pixel edge. A tap opens a short list on the same backing (white blocky letters with a black edge, rule 597(f)),
one line each: the next boss on the ladder (BohemiaHisMap.next(), rule 599) in red with his skulls (BohemiaBosses.warn) and how many
stand there, and where he is (FOUND, A SIGN POINTS TO HIM, or NOT FOUND YET); MAIN and the main quest's next step (QUEST LINES'
tracker, the phone's MAIN slot; NOTHING YET until one comes, rule 510(h)); his last three pins. A tap on a line tracks it: an amber
ring on its ground (the lit town's ring, on the beat) with a skull or a flag over it, drawn last over the fog; the button's flag
becomes an amber needle pointing from his crew toward it, so a tracked place off the glass is pointed to from the button, never from
the glass's edge (608(a), rule 473). A second tap lets it go; a boss that falls hands the tracking to the next boss, a step that
moves to the next step. Kept per player in localStorage 'bohemia.tracker.v1'. Its size follows UI SIZE (bohemia.uisize.v1: SMALL 0.9,
NORMAL 1, LARGE 1.15, LARGEST 1.3). Every word draft:true.

## s4 MEASURED AFTER (the same setup)

- No word cut by the glass in 25 of 25 frames upright (245 words) and 25 of 25 sideways (190 words); no town plate for a town off the
  glass. Upright at the opening zoom the names went from 12 (HOME CENTER twice, I-15 twice) to the towns and what is close.
- 13 of 13 towns had news on day 9: 44 marks drawn over the upright frames, 34 sideways, never two on one town, never one on a town
  with none; no plate says NEW MEN, NEW STOCK or NEW WORK.
- A real tap on CARAVANS' mark: 'CARAVANS: NEW MEN, NEW STOCK.' on the map's line, the tap read as 'news', the crew where it stood.
- The tracker: THE POT (3 MEN, A SIGN POINTS TO HIM), MAIN (TALK TO WENDELL AT HIS SAUSAGE STALL ON THE MOB'S STEW ROW.), PIN DANGER;
  tracking the pin drew its ring on the glass and turned the needle, a second tap let it go, then the boss.

## s5 GATES

THE MAP SAYS LESS (gates/the_map_says_less_gate.js, new, in the suite) 17/0 on the final tree. DEMO BUILD 25/0. PAGES PUBLISH 31/0.
RE-AIMED to 608(b) (the plate is the name, the news one mark a tap says): THE ROUND OF THE TOWNS P2 (green), THE ROUND READS R2 and R4
(green on the demo upright, on its side and the alpha; its own planted run goes red as it should, exit 0).
Green with it: NO NAME COVERS ANOTHER 10/0, THE WILD IS FULL OF BANDS 11/0.
RED HERE AND RED ON PLAIN MAIN 3eded5f1b, the same legs, run the same hour on this box with this work stashed (so not this change):
HIS MAP F2 and F4 (main: F2, F4, F6; here C1 instead of F6, a frame-cost leg read while four gates shared the box), WHERE IT SELLS BEST
W3 and W4 (main 10/4; here also the computer leg's reopen tapped a card with a touch call, the driver's clearCards on a profile
without touch: a card that did or did not come up), THE BIG HOUSES SAY THEIR PRICE B1, B2, B5, B6 (bigHouse answers null; the board's
label has no padlock image). A TAP OPENS WHAT HE TAPPED P2 (THE MOB MUSEUM's picture to the ground), red on main per WORLD THIRTY-ONE.

## s6 NOT MINE, NAMED

- THE ROUND OF THE TOWNS P1 is red on this tree on the hall keeper's sentence, not the map: Caravans' keeper said 'New faces come
  tomorrow, compa.' and the check wants 'tomorrow.' (the Spanglish tag after it). The hall's words; RUN TWO's / WORDS'.
- The phone's own glass shows a copy of the map's words behind its screen (seen upright: 'REDS ◆', 'CHANNEL 8' inside the phone).
  UI SIXTEEN's sweep.
- The map's line (#packline: 'REDS CAME THROUGH HERE JUST NOW. A PATROL, AND THEY ARE CLOSE.') can sit over a town's mark sideways.

## s7 NEXT ON THIS LANE

- The tracker could carry the held jobs too (the phone already lists them); his word decides.
- A boss's skulls show once the fight's reader has played his band (BohemiaBosses.warn); before the read the line has his men only.
