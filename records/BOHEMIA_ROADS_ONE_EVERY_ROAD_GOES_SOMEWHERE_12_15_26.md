# ROADS ONE: EVERY ROAD GOES SOMEWHERE (12/15/26, ask row 1209)

Paolo 12/15, over his screen of a fight board (records/paolo_screens/PAOLO_A_ROAD_TO_NOWHERE_ON_THE_FIGHT_BOARD_12_15_26.png):
'make sure on any combat map anytime there are no roads that dont connect to other roads at all time bro if there is a road it has
to connect someway to the edge of the map okay cmon'.

## 1. What his screen was

The mountain pass's own block (pass.2: rocks above, the highway across its middle row, the dead truck below), dealt alone into a
board of desert scrub and canyon. Its road runs five tiles, the width of one block, and stops on sand at both ends. Found on the
first sweep, the same picture, on a plain mountain cell (records/target/roads1/ has it before and after).

## 2. How a fight board gets its roads (read, then measured)

- The board is 4 x 3 blocks of 5 x 5 house tiles (20 x 15 tiles, 12 m each). The deal (slices/BOHEMIA_FIGHT.html dealOnce, dealZone,
  dealPlace, dealOwn) picks blocks from the cell's ground and zone, seeded by the cell (rule 46a). A road is painted INTO a block's
  picture (pass, scrubroad, subs, corner, lots, main, the Strip's...), so a road block's road runs to its own block's edge and stops
  there unless the block beside it happens to carry a road at the same row or column.
- Every board the old layouts deal is then laid (housesIn -> slices/bohemia_street_board.js fromTemplate), and the laid board runs
  THE JOIN (roadsJoin, COMBAT TWO 11/8, rule 429(h)): the road read off the pictures, a drive to every building, every piece joined
  to the main one, and the street kit's pieces painted where it joins (THE STREETS JOIN, rule 442(d), streetsMeet).
- THE HOLE: the join's step 6c ran a lone piece on to the edge only when the board had a second piece, and 6b only when the board
  had a building. A board with no building and one piece of road (every desert, mountain, solar and wash board) kept it where the
  deal put it. And nothing anywhere read a road that runs and then stops on open ground in the middle of a board: the join only
  asked whether the pieces were one network, so a suburb street that ran into a yard, a lot or the sand was 'joined' and still
  stopped dead on screen.
- The existing gate (EVERY BUILDING ON THE ROAD, R2) had the same two holes: it counts a stub only on a board with two pieces or
  more, and it deals without the ground the map's door stamps, so it never dealt a plain cell's zone board (dealZone), which is
  where the pass block lands alone. It was green 9/0 over the bug.

## 3. Measured before (tools/bohemia_roads_one_measure.js --before --seeds 12)

The live fight's own deal, headless (the page's own loadAll and every module its head loads), over every way a board is made: the
MAP's way (12 real valleys, every kind of cell, the ground the map's own door stamps, vbZoneGround run from the map page's text),
every PLACE board as the map stands it and dealt from its field, every district by KIND with no ground, the WILD past the valley's
edge, the FREEWAY's own boards.

| | boards | a road piece touching no edge | a road that stops on open ground | either |
|---|---|---|---|---|
| all, open air | 2,398 (230 more inside a building) | 45 (1.9%) | 1,266 (52.8%) | 1,275 (53.2%) |
| MAP | 1,662 | 35 | 967 | 974 |
| PLACE | 360 | 0 | 42 | 42 |
| KIND | 522 | 0 | 225 | 225 |
| WILD | 84 | 10 | 32 | 34 |
| FREEWAY (deck boards, 60) | 60 | 0 | 0 | 0 |

THE RING (the city drawn round the board, seen past its edge on the laptop and when the camera is at an edge): a road of the ring
that runs into the board where the board has no road, 506 boards, 2,570 places.

The orphans by block: the marina's quay 21, the pass 12, the desert road 12. The open ends by block: ruin 566, main 354, works 241,
stripe 260, stripw 217, yards 267, scrubroad 192, corner 180, lots 143, pass 137, golf 131, suburb_stem 103, culdesac 98, subs 71,
apron 70, marina 61, freeway 56 and the rest. Worst districts: substation (5 orphans in 29), the solar side, the mountain, the
desert, the dam and the reservoir.

AN OPEN END, exactly: a road that runs (two tiles or more behind it, longer than it is wide), its whole width stopping at once with
road behind every lane (a road turning a corner is no end), and open ground past it (not a wall, a house, a roof, water, a wreck or
a piece that blocks, a casino's floor or the board's edge). The cul-de-sac's bulb is its own end, drawn as one.

## 4. The fix, at the source: the join (slices/bohemia_street_board.js roadsJoin, step 6d, __EVERY_ROAD_GOES_SOMEWHERE__)

Every board that is laid passes through the join, whatever dealt it (the template, the zone, the place, the wild), so the fix is
one step there, after the join's own steps:

1. THE ROAD GOES ON AS ITSELF. An open end runs on straight, every lane of its width, in ITS OWN PICTURE: a clean tile of its own
   block's row (east-west) or column (north-south), its own mirroring (a car or barrel is a piece of its own and does not count as
   dirt in the picture; a prop modelled into the picture does). So the pass's highway goes on as the pass's highway, downtown's
   boulevard as the boulevard, the desert road as the desert road. It runs to the board's edge the way it is going (a road along
   the edge row runs on along it) and on through the ring round the board the same way (a ring house in its way is not drawn), or
   to the next road. New road value 4 in the join's map; flat, a street, what stood on it gone.
2. WHERE IT CANNOT GO STRAIGHT (a rock face, a house, a lane that is already the kit's): the straight line in the street kit's road,
   else the cheapest walk of open ground to the edge or the next road (a turn costs four tiles, so it turns once and runs), in the
   kit's road like every join (streetsMeet gives it its sidewalks, corners and mouths).
3. A PIECE THAT STILL REACHES NO EDGE joins one that does, else runs to the edge (the old 6b and 6c, now on every board).
4. A DRAWN END where no walk gets out: a barrier across the road (the street kit's sb_barrier, ROAD CLOSED), stood after the paint;
   a piece walled in on every side ends at its walls. At the gate's 6 seeds: 6 barriers in 1,374 open-air boards, no walled-in piece.
5. THE RING (ringMeets, before the street pieces are chosen, so THE STREETS JOIN reads the ring as it stands): a road of the ring that
   runs into the board where the board has no road, or stops on the ring's own open ground without going on a board road, is not
   drawn (its tiles take a tile of their own block that is not road: a bare one, else any one of its rough ground). A ring road that
   goes on a board road stays. Seen from his late save: the pass highway of a ring block that ran into the board's rocks is gone.
   The board itself never changes here.

ours.json road_network: goes_somewhere (absent = on; false = the join as before, the gate's before) and cost.end_turn (absent = 4).
Nothing in the deal moved: the same blocks, the same dice, the same seeds (rule 46 holds: the gate's E5 counts 580 different boards
on 596 different spots of the map, 577 before; never fewer). The tile stays a house (20 x 15 tiles of 12 m).

## 5. After (the same sweep, tools/bohemia_roads_one_measure.js --seeds 12)

| | boards | a road piece touching no edge | a road that stops on open ground |
|---|---|---|---|
| all, open air | 2,398 | 0 | 0 |
| MAP / PLACE / KIND / WILD / FREEWAY | 1,662 / 360 / 522 / 84 / 60 | 0 / 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |

THE RING: 0 boards, 0 places (from 506 and 2,570).

## 6. The gate: EVERY ROAD GOES SOMEWHERE (gates/every_road_goes_somewhere_gate.js), 9 passed, 0 failed, about 50 s

E1 every road piece reaches an edge (1,374 open-air boards at 6 seeds; E1p PLANTED a strip of road alone in the sand: caught);
E2 no road stops in the open (E2p PLANTED the run-on cut away: caught, 3 open ends); E2r no ring road runs into the board where
it has no road; E3 every drawn end has its barrier, a walled-in
piece has no way out over open ground; E4 the before (goes_somewhere false) has both (13 orphan boards, 389 of 696 with open ends at
every second board, and 165 with a ring road stopping at the board); E5 no two boards the same, never fewer than before, 20 x 15 tiles of 12 m, 87 kinds of the map's cells, 15 of
15 places, the wild, the freeway; E6 nothing threw. In the suite as EVERY ROAD GOES SOMEWHERE.

## 7. The gates next door

- EVERY BUILDING ON THE ROAD 9/0 (its R3 and R4 taught the new road value 4: a road gone on as itself shows its own picture's
  asphalt, flat, a street; R4 counts it with the painted tiles).
- A PLAIN CELL IS NOT THE PLACE 12/0, THE CREW STARTS ON ITS CELL 9/0, THE BOARD IS THE CITY AT THAT SPOT 193/0, EVERY ZONE ITS
  GROUND 6/0, EVERY MAP KIND HAS ITS FIGHT ANSWER 17/0, A STREET IN FRONT OF EVERY HOUSE 6/0, THE ONE RULER green.
- THE OLD LAYOUT, THE NEW HOUSES: red BEFORE this change (23/2: E3 the scramble theirs 55.6%, E4 outmatched); now 24/1 (E4 green,
  E3 theirs 57.1%). Not mine; named.
- THE STREETS JOIN (quarantined, FILED ask row 689): J3 NO SEAM IN THE PICTURES was red before this change with 10 seams on 5,635
  edges, every one the kit's narrow street meeting downtown's full-width main street (main.0, main.1). The first cut of this fix
  painted every run-on in the kit and took it to 65; the road going on as itself took it to 22 on 8,137 edges, the same kind
  (17 kit against main.1, 5 against main.0). The kit-to-main mouth is COMBAT TWO's row 689; this lane adds no new kind of seam.
  J1, J4 and J6 stayed green (the ring step runs before the pieces are chosen: run after them it broke all three, caught, moved).

## 8. Seen

- The real fight page (tools/bohemia_roads_one_on_the_page.js), the same boards before and after, phone upright, phone on its side,
  the 1920 x 1080 laptop: the mountain pass (his bug: the highway now runs to the left edge as itself and turns down to the bottom
  edge past the rock face on the right), a suburb (the streets that ran into yards now carry through), the rail yard (the ruin's
  streets run on across the yard to the edges). records/target/roads1/.
- His late save (tools/bohemia_coordinator_late_save_eyes.js, day 52, ten killers), the road fight off the town: on the freeway it
  deals THE UNDERPASS (the freeway's own board; its roads run edge to edge, nothing for this fix to do); moved onto a mountain cell
  and a suburb cell, the fights there. records/target/roads1/LATE_*.

## 9. Owed, named

- The ring keeps a road shoulder (the gravel band beside a pass highway is not road in the picture's reading) where its road was
  taken out; a faint band, outside the board.
- The kit's narrow street meeting downtown's full-width main street (ask row 689, COMBAT TWO's).

[bb roads] Battle Brothers first: its tactical map is cut from its terrain's template (the board kinds already follow that); this
round did not open the library on how its roads are laid, so nothing here is claimed from it; the rule held is his.
Analog horror line: a road that goes nowhere reads as a set piece, a stage; a road that runs off the edge into a dead city is the
world going on past the camera.
