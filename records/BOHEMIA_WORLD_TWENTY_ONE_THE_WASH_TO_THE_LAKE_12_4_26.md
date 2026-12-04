# THE WASH TO THE LAKE (WORLD 21, 12/4/26)

WORLD 18's NEXT (handoffs/WORLD_THIRTEEN.md): "the Las Vegas Wash out of the valley to Lake Mead (a raft that comes out on the lake:
the region's wash line runs to Bohemia Bay)". The coordinator's VAMILY 12/4: "Then WORLD 18's NEXT, the roads." Rule 501 (Paolo
11/30: 'if it's raining in the city... hop on some makeshift ass economic apocalypse raft... we could play with Lake Mead a little
bit'); rules 480(b), 482, 495, 499(h) (Battle Brothers' harbor: travel between ports, priced by distance times men).

## REAL FIRST

The Las Vegas Wash is the valley's one drain: every storm drain in the valley empties into it, and it runs east through the Clark
County Wetlands Park into Lake Mead's Las Vegas Bay. In a flash flood it runs bank to bank. The region builder already draws it
(tools/bohemia_world_region.py WASHES: 'Las Vegas Wash to the Bay', (36.10, -115.00) to (36.12, -114.88); Las Vegas Bay (36.13,
-114.84)). A flood runs downhill: one way.

## MEASURED FIRST (the demo, valley K7QM9X)

- The rolled valley's open wash runs [55,43] to [19,43] then south to [19,89]: it never leaves the valley.
- The region's real wash ('s' blocks touching the lake) ended 29 to 33 blocks short of the valley's nearest water block.
- Its nearest wet block opened into a ONE-BLOCK wetland pond (water component of 1) two blocks from the lake proper (2,280 blocks,
  the water all three marinas float on).
- So the rain raft (the valley's washes and drains) and the lake boat (the three marinas) were two networks that never met.

## BUILT (slices/bohemia_rain_raft.js, WORLD 18's module; one thing, one place)

- **outflow(N)**: once the real land is in, in idle time (requestIdleCallback; 19 to 20 ms on this box, never in a frame): the lake
  is the water the first marina floats on (8 ways); the wet wash is every region block coded 's' that touches that lake and every
  wash block joined to it (a road over the wash is still the wash: the code, never the pass); the nearest pair (a valley water block,
  a wet-wash block, a real channel not a lone shore block) is joined by a short run over anything but the lake and the peaks; under
  the valley's streets that run is a storm trunk (closed: the raft's one bulb under the grates), out on the open ground the flood on
  top; then down the wet wash to its mouth on the lake. The blocks join the network's water, so the map's own brown band (draw) runs
  out to the lake while the washes run, with no new drawing code.
- **raftToDock(from, to)**: a raft from any landing: down the network to the mouth, across the lake (lakeRoute, the boat's own),
  up the marina's pier; the landing, the town opening, the fare (ECONOMY's raft fare by the straight distance, the file's price
  block) and the clock (the raft's 1.6 minutes a block) are the ride's own.
- **The card**: a landing's raftman lists the landings first, then the two nearest marinas, 'DOWN THE WASH TO {to}' (the file's
  word, draft); five choices at most, as before.
- **One way**: a marina's boatman offers only the lake (a flood does not carry a raft back up the wash).
- **RR.toLake**: the switch the gate plants off; RR.outflow() the read.
- Demo valley, measured: the run 30 blocks (15 under the streets, 15 open), 13 down the real wash to the mouth at [-23,50] on the
  lake; Anarchists to Boulder Beach 114 blocks (33 under the streets, 28 on the ground and the wash, 23 on the lake), 7 batteries,
  182 minutes; Callville Bay 10 batteries, 205 minutes.

## GATES (foreground, one browser at a time, timeout 560)

- **THE WASH TO THE LAKE 7/0** (new, gates/the_wash_to_the_lake_gate.js, in the suite): F1 the files, W1 the outflow and its water
  drawn at the mouth, W2 the raft's card with the marinas at the file's fares, W3 one way, W4 a real ride to Boulder Beach (under the
  grates 13 frames, landed on the pier, the town open, the fare and the clock paid), P1 planted (the lake run off: no marina), W5.
- **THE RAIN RAFT 16/0**, re-aimed one line (L4: the landings on the card are min(landings - 1, 5 - marinas), each priced by the
  file's raft fare, the marinas found by id); its L5 'a real tap on the farthest destination' now rides down the wash to Callville
  Bay: paid 10, the clock up 204 minutes (128 blocks x 1.6 = 205), under the street 11 frames, landed, the town open.
- THE PATCH LAYERS: mine unchanged (R2 the fight page's, main's own).

## FOR OTHER LANES

- ECONOMY: the lake ride is priced as a raft (straight distance, the raft's rate): Anarchists to Boulder Beach 7 for one man. If the
  lake leg should cost the boat's rate, the file's price block is the one place.
- RUN TWO: BohemiaRainRaft.offer(id) still opens the card from anywhere (a THE DOCK door on a marina's town screen; a THE WASH door
  on a landing town's while it rains).
- SOUNDS FOUR: RR.heard() already says when the raft is under the street; the open lake leg is a raft on open water.
- A valley that rolls no wash network near the region's wash gets no lake run (outflow returns null): the card is as before.

VOTE world21-the-wash-to-the-lake-12-4 (a picture, stand_in): records/target/WORLD_TWENTY_ONE_THE_WASH_TO_THE_LAKE.webp
(tools/bohemia_world_twenty_one_the_wash_to_the_lake_picture.js).
