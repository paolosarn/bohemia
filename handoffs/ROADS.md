# ROADS (ROADS ONE, ask row 1209) -- handoff 12/15

## DONE: BUILD 12/15z - EVERY ROAD GOES SOMEWHERE (NOT YET SEEN BY HIM)
Paolo 12/15: 'make sure on any combat map anytime there are no roads that dont connect to other roads at all time bro if there is a
road it has to connect someway to the edge of the map okay cmon' (his screen: the mountain pass block's highway alone on a desert board).
Record: records/BOHEMIA_ROADS_ONE_EVERY_ROAD_GOES_SOMEWHERE_12_15_26.md. Pictures: records/target/roads1/.

- THE FIX lives in slices/bohemia_street_board.js (fromTemplate -> roadsJoin step 6d __EVERY_ROAD_GOES_SOMEWHERE__, and ringMeets before
  streetsMeet). Every laid board: an open road end runs on straight AS ITSELF (its own block's picture, road value 4 in the join's map),
  else the kit's straight line, else the cheapest walk (a turn costs 4); a piece with no edge joins one or runs to the edge; no way out
  = a barrier (sb_barrier); the ring's roads that run into the board at no road or stop in the ring are not drawn.
- Switch: records/target/bb/ours.json road_network.value.goes_somewhere (false = before), cost.end_turn.
- MEASURED (tools/bohemia_roads_one_measure.js, 12 seeds, 2,398 open-air boards over every way a board is made): before 45 orphan
  boards, 1,266 with a road stopping in the open, 506 with ring stubs; now 0, 0, 0. Variety: 580 different boards on 596 spots, 577 before.
- GATE: EVERY ROAD GOES SOMEWHERE 9/0 (in the suite). EVERY BUILDING ON THE ROAD 9/0 (R3, R4 taught road value 4).
- Page tool: tools/bohemia_roads_one_on_the_page.js <out> <cases.json> (before/now, three glasses).

## REDS NEXT DOOR (named, not mine)
- THE STREETS JOIN J3 (quarantined, ask row 689): 10 seams before, 22 now on 8,137 edges, all the kit's narrow street against downtown's
  full-width main street (main.0/main.1). COMBAT TWO's kit-to-main mouth.
- THE OLD LAYOUT, THE NEW HOUSES: red before (23/2), now 24/1 (E3 the scramble, theirs 57.1%).

## OPEN, IF HE SEES IT
- A ring tile whose road was taken out keeps its gravel shoulder band (faint, outside the board).
