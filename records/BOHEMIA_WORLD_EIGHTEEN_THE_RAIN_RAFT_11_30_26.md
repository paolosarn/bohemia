# THE RAIN RAFT (WORLD 18, 11/30/26; VAMILY rule 501; BUILD 11/30j THE RAIN RAFT)

Paolo 11/30 (records/BOHEMIA_PAOLO_THE_RAIN_RAFT_11_30_26.md): 'if it's raining in the city, maybe that allows people to fast
travel between the settlements, and it's this creepy sewage boat thing, hop on some makeshift ass economic apocalypse raft... A
little more rain... just a little bit though... in Battle Brothers... only 3 through 4 typically are on the coast... we could play
with Lake Mead a little bit, maybe make it a little bigger.'

## MEASURED BEFORE (the demo, main 3ecfe59fb)
- THE MAP NEVER SHOWED WEATHER. engine/bohemia_weather.js was read only by the fight (cityWorldNow); the map drew no rain, no wet,
  nothing. Rain fell about one day in thirty (0.99 a month over 570 valleys) and the first rain landed on day 14 at the median; a
  third of valleys had none by day 20.
- THE LAKE YOU SAW WAS NOT THE LAKE YOU WALKED. The land painter (vbCore) drew its own made-up lake past the valley's corner
  (centred about -7, 103: round Railroad Pass) while the region's real land (engine/BOHEMIA_REGION_LAND.json) has Lake Mead 30 to
  220 blocks east. BOULDER BEACH, CALLVILLE BAY, THE INTAKE, BOHEMIA BAY and ECHO BAY stood on dry painted ground beside water that
  existed only as a wall in the pass grid (2,527 blocks nobody could see or cross). records/target/WORLD18_THE_RAIN_RAFT_11_30.jpg's
  fourth moment is the same place now.
- THE ARMS WERE PONDS. On the land data the Overton Arm (ECHO BAY's water, 135 blocks) and the Virgin Basin were cut off from
  Boulder Basin; on the real lake they are one water.
- OUT ON THE REGION THE CREW FLOATED. mapStandLift clamped any block past the valley to the valley's rim and read its berm height:
  by the lake the crew stood a mountain's height over the water.
- The valley's flood channels: one open wash (60 blocks, the Las Vegas Wash from mid-city to Lake Las Vegas) broken where streets
  cross it, and 104 blocks of storm trunks under the city (om.under.storm). 4 of 13 towns sit within 4 blocks of the open wash; with
  the trunks, 7 of 13.

## WHAT BATTLE BROTHERS DOES (bb_all/1763_Settlement buildings, the Harbor)
'From the docks here, you can instantly travel to the ports of other settlements. Not for free of course. There is a base price
for each port (determined by distance), which is multiplied by the number of men in the party (and likely truncated to nearest 10)
to give the final price. Prices of a few hundred crowns are typical.' Three or four coastal towns a map.

## NOW
1. A LITTLE MORE RAIN (rule 501(c); engine/bohemia_weather.js; the 7/28 law's BUILT line). DIST 43 / 14 / 3 days in sixty: rain
   1.54 a month over 570 valleys (was 0.99), still the rarest weather by far; sun and cloud keep their 7/28 shares. THE FIRST RAIN:
   a valley whose dice give no rain by day 9 rains once between day 5 and 9 (the first rain now lands by day 9 in every valley,
   median day 6), so the washes are met early and never in the first second. flow(): 1 while it rains, draining to 0 over 3 hours
   (real: a monsoon storm's runoff peaks inside the hour and the channel is a trickle a few hours later), carried past midnight.
   gates/weather_gate.js re-aimed to the amended law (33/0). The map page's inlined copy swapped byte for byte.
2. THE LAKE A LITTLE BIGGER (rule 501(a)). tools/bohemia_world_region.py: three real channels the discs had left out, the Narrows
   into the Virgin Basin, the Virgin Basin up into the Overton Arm, and the arm as one arm instead of three pools, drawn a little
   wider than the drawn-down lake has them: 2,755 blocks of water (was 2,527, +9%), and BOULDER BEACH, CALLVILLE BAY and ECHO BAY on
   one lake (2,280 blocks joined). Region gates green (REGION LAND 61/0, THE DISTRICTS JOIN 29/0, REGION BASES 365/0, A PLACE IS
   NAMED ONCE 7/0, OVER THE MOUNTAIN 7/0).
3. THE REAL LAKE IS PAINTED. vbCore paints the lake from the region's own water (inp.water: the pass grid's 3) when the real land
   is in; the made-up corner lake stays only for a valley with no real land. slices/bohemia_region.js asks the painter once more
   (in its worker, off the main thread, about 0.8 s) when the real land lands after the first painting, by either road it arrives
   (MEASURED: three of four boots the land came after the first painting by the second road, and the lake was never asked for until
   that road asked too). Every one of the land's 2,755 lake blocks is painted water (the gate's L1).
4. THE STAND LIFT. Past the valley there is no berm: mapStandLift returns 0 there (the crew stands on the boat on the lake).
5. THE LAKE BOAT, ALWAYS (slices/bohemia_rain_raft.js; records/target/BOHEMIA_RAIN_RAFT.json). The three marinas each have a pier
   from the town's block out to the water (the drawdown left them short of it: the pier is how a real marina followed the water) and
   a boat at its end, every hour: a pontoon off a dead marina, a tin box for a cabin, the outboard dead, a street-sign pole for a mast
   and a stained bedsheet (slices/map_markers/rain_raft.webp, baked in small 3-D blocks at the map's own angle by
   tools/bohemia_world_eighteen_the_rain_raft_bake.py). A tap on the boat (walking there first if he is not beside it): the
   boatman's card on the road's own mouth card (RENATA at Boulder Beach, OLD DUKE at Callville Bay, MARISOL at Echo Bay), every other
   dock with its price and its hours; a choice and the boat crosses the lake on the glass in a few seconds with his crew standing
   on it, the clock paying the crossing (2 minutes a block: a pontoon under a sheet or oars on flat water), and he lands at the other
   town's door and the town opens. Boulder Beach to Echo Bay: 128 blocks of water, 4.3 hours, 6 batteries for three men.
6. THE WASH RAFT, ONLY WHILE THE WASHES RUN. While flow() > 0 the open wash fills with chocolate-brown flood water and dirty foam,
   and every town within 4 blocks of the wash or a storm trunk has a landing (4 landings for 7 towns on the demo valley: ANARCHISTS,
   HOMELESS, CHURCH, and MOB · NETWORK · REDS · VOLUNTEERS sharing one). Where a street crosses the wash the water goes under it in
   a culvert, so the wash's own line joins the broken open pieces. At a landing under a street the drain floods and the raft is tied
   on it. LALO of the tunnel people (the Homeless hold the washes) runs it. The ride: 1.6 minutes a block (a flood in a concrete
   channel at 3 to 6 m/s), his crew on the raft in the open; UNDER THE STREET THE CREW IS GONE FROM THE GLASS AND ONLY THE RAFT'S ONE
   BULB MOVES UNDER THE GRATES (the analog horror). Anarchists to the north towns: 70 blocks, 1.9 hours, 3 batteries (the walk is
   about 5.4 hours). When the water drains the rafts are gone. The feed hears it come and go (@thewash, a post, never a card).
7. THE RAIN ON THE MAP. Its own light layer over the map (a canvas over #cv, pointer-events none) at 30 a second, only while it
   rains: a darker sky, sparse streaks, and now and then one band of the picture going grey for a frame (the tape, not a filter on
   top). The map does not redraw for it.
8. THE RIDE CAN STOP (rule 501(d)). Real flash floods are deadly (31 deaths in the valley's channels since 1960): a raft ride meets
   an event 35 in 100, a boat 20 in 100, halfway, on the road's own mouth card: THE GRATE (cut loose and duck, or climb out), THE BODY
   IN THE RACK (his pack, or haul him on for the grinder: nothing goes to waste), THE WOMAN ON THE LEDGE (under the street only),
   THE WALL OF WATER (hold on, or up the bank), a hand on the raft in the dark (a post); on the lake THE DRIFTING HOUSEBOAT (maybe a
   fight), the bathtub ring's ramp in the air (a post), THE MAN ON THE INTAKE TOWER. 'Get off here' puts him on the nearest block he
   can stand on and the raft goes on without him. No event types a number of batteries.
9. THE PRICE IS ECONOMY'S (rule 501(e)), asked in handoffs/WORLD_THIRTEEN.md. Until it is set, the file's 'price' block: the bill
   the walk would have cost: men x a man's night (records/target/bb/nightly_bill.json, 2) x the straight walk's days on open ground
   (the map's own 10.752 minutes a block) x k (1), rounded up, never under the price table's floor (1). Battle Brothers' shape (a base
   by distance times the men); no new number typed. It reads cheap against Battle Brothers' 'few hundred crowns' (about 30 batteries
   at the 10:1 ruling): ECONOMY's k.

## FOUND ON THE WAY, FIXED AT THE ROOT (rule 495(a))
- the lake painted where it is not (3 above), the arms as ponds (2), the crew floating past the valley (4).
- a ride's arrival opened the town 0.65 s after landing even if he had tapped elsewhere in that moment: it opens only if he is
  still standing where he landed.

## THE FRAME (rule 480(c)), measured on the demo upright, this box
- dry, the valley: 0.03 ms a frame for this module (0.14 at the CPU slowed four times); at the docks 0.5 ms slowed.
- raining, two rafts on the glass: 2.2 to 3.3 ms a frame (10 to 26 ms slowed four times), all of it the depth cut that hides a raft
  behind the building in front of it (mapDepthBlit over a 127 x 100 box); the water 0.1 to 0.2 ms. Only while it rains and a raft is
  on the glass, and only on frames the map draws anyway (the rain's layer does not ask the map to redraw). FOR PLUMBER: the raft's
  cut could be cached while the camera is still; named, not done (BohemiaRainRaft.ms carries the parts each frame).
- the publish list is 896 MB of a 900 MB cap after this ship (the clip 1.26 MB).

## CHECKS
- gates/the_rain_raft_gate.js (new, in the suite) 16/0, twice in a row: the data, the lake one water, the real lake painted block
  for block, dry, the first rain by the weather's own clock, a real tap on the raft and its card at the file's prices, a real tap
  riding it (purse, clock, under the street, landed, town open), an event and 'up the bank', the boat with the crew on it, planted
  reds; the demo upright and the alpha on its side.
- gates/weather_gate.js 33/0 (re-aimed). THE LAKE HAS ITS RING 8/0. THE REAL CORNER 16/0. THE MAP FRAMES AROUND THE PHONE 24/0.
  DEMO BUILD 25/0 (re-cut). PAGES PUBLISH 30/0. THE PATCH LAYERS ONLY GO DOWN: the map page 152 / 1,787 / 16, unchanged (no block,
  no hook added); its one red (R2) is the fight page's +25 hooks from COMBAT SEVEN's d91f4f80d on main itself.
- Red on main itself, unchanged by this: THE VALLEY HAS AN EDGE E13 (one light), THE FAR END AT THE PHONE'S PIXELS D0 and P1, IT IS
  CALLED BOHEMIA J and V (other files; this file's one hit taken out).
- Full suite unmeasured since this sha.

## THE PICTURE AND THE CLIP (from the game's own camera, a phone upright, the dark lifted)
records/target/WORLD18_THE_RAIN_RAFT_11_30.jpg (four moments: the rain over the valley with the brown wash and the rafts at their
landings; the raftman's card; his crew riding the wash; the boat crossing Lake Mead) and records/target/world18_rain_raft/the_rain_raft.mp4
(27 s: a real tap on the raft, a real tap on the longest ride, down the wash and under the street; then a real tap on the boat at
Boulder Beach and across to Echo Bay). tools/bohemia_world_eighteen_the_rain_raft_clip.js films it.

## NOT DONE, NEXT
- THE DOCK AND THE RAFT ON THE TOWN SCREEN (Battle Brothers' harbor is a building in the town): today he takes the boat from the map,
  beside the town; a door on the settlement screen is RUN TWO's file (slices/BOHEMIA_SETTLEMENT_SCREEN.html): BohemiaRainRaft.offer(id)
  opens the card from anywhere; the stop's id is BohemiaRainRaft.stops().
- the Las Vegas Wash out of the valley to Lake Mead (the region's own 's' line to Bohemia Bay): a raft that comes out on the lake.
- ECONOMY's price; PLUMBER's cached cut.
