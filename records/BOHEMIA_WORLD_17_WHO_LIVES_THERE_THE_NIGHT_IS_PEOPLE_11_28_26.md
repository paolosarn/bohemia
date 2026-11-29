# WHO LIVES THERE, THE NIGHT IS PEOPLE (WORLD 17, round two, 11/28/26)

The coordinator's routine (11/28): 'the next districts reading who lives there and why, and the map's life at night (who is out, which
blocks light up), never choppy; out of WORLD 16's roads'. VAMILY rules 485(a), 482, 495. BUILD 11/28m - WHO LIVES THERE, THE NIGHT IS
PEOPLE. VOTE world17-who-lives-there-11-28 (tile, STAND-IN).

## 1. MEASURED FIRST (the demo's default valley)

- The census (engine/bohemia_population.js, Paolo 7/29: about 300 people in all the valley, 'some clusters, some no mans lands, some
  random spread') has always known who lives in each neighbourhood. The map never showed it. Of 2,553 house blocks: 1,631 nobody (64%),
  328 one household, 488 a few, 106 a settlement.
- MY OWN 11/27zzg MADE THE NIGHT WRONG: a building got power from the lit street it faces, so every house on a lit street burned at
  night, the empty ones too: 140 empty house blocks lit, against 86 lived-in ones with power. The light on the map was wiring, not people.

## 2. RESEARCH

- REAL: in blackout cities the lit windows at night are the occupied homes; the empty ones are black whatever the street carries, and
  homes with people and no grid show fire and candle light (Lebanon's blackout nights, Human Rights Watch 2020/2023; Gaza and Kharkiv
  night photography of districts lit only where people stayed). A street lamp is the grid's; a window is somebody home.
- BATTLE BROTHERS: a settlement's map picture says what lives there (its size, its kind) without a word; ours says it with its windows.
- CYBERPUNK 2077 (rule 485, its world's construction only): a district is read by who is in it, day and night, before a word.
- THE FINDING THAT PROVED US WRONG: section 1's 140 empty houses burning on lit streets, my own build.

## 3. BUILT (engine/bohemia_district_look.js, the painter calls it; the page carries no copy)

- occupancy(n, nbOf, zoneAt, headsAt): the census a block (3 a settlement, 2 a few houses, 1 one household, 0 nobody), asked once a
  neighbourhood.
- vbDistrictLight(occ, fed, u, v, Q, sd): an empty house is dark whatever its street carries; a lived-in one with power its lamps; a
  lived-in one without power a fire in the window (a settlement's houses 55%, a few 35%, one household 25%), one roll a house lot so a
  house is lit or dark whole; not known: as before. The fire glows onto the sill and the yard round it.
- vbDistrictDay(..., occ, yard): a lived-in house shows it by day: a tarp over 12% of its roof (faded blue or brown) and its yard dug in
  rows (a settlement's yards 74%, one household's 25%), never green (rule 341); an empty house as it was.
- THE PAGE: vbDistrictGrids now carries the census grid and is CACHED on what it depends on (the valley, the grid object, its dark wires,
  the valley's state, the palette, the grid faction): made once (18 to 23 ms), handed back after (0.1 ms); the whole 5-second input
  2.6 ms warm. No patch block, no hook line (the city page's hooks 1788, under its ratchet).

## 4. GATES

WHOSE STREETS 17/0 (S8 the census, S9 the night is people, S10 the lived-in look, P5 the real valley: 140 empty houses on lit streets
dark, 198 fire texels in a settlement with no power, 171 lit window texels against 363 where empty houses stood on a lit street, the
grids cached). THE MAP'S LIGHTS READ AS LIGHTS 9/0: its W1 leg re-aimed (PLUMBER 7's): a window burns only where people live, so its
test tile is handed people as well as power; the painter +1% (inside its 15%). Red on main, not this build: THE PATCH LAYERS R5 pasted
copies 42 > 41 (other lanes' files, named to PLUMBER 9 on 11/27).

## 5. ROUTED

- WORLD 16 (the map's people): 'who is out at night' is the map's walkers; the census grid is VB_DL.occ (a block's 0 to 3) beside
  VB_DL.turf, one answer for the painting and the walkers.
- NEXT ON THIS LANE: the time of night (lit at dusk, most houses dark past one in the morning, the gangs' blocks and the Strip on all
  night); the districts' next read (the trailer parks and the estates: who lives in a gated estate now).

[bb Battle Brothers' settlements look like what lives in them; ours shows it in its windows.]
[analog horror: one window lit on a street of black ones, and it is a fire, not a lamp.]

## 6. 11/29: THE POOLS ARE THE WATER (BUILD 11/29a, round three; the coordinator's routine: 'the next districts reading who lives there
## and why')

- WHY THEY LIVE THERE: the census only seats a settlement where there is power or water (bohemia_population.js zoneAt). An estate's
  pool was wet one in five at random, people or none. Now vbDistrictDay(..., pool): where people live the pool is kept full (dark water,
  their tank); where nobody lives it is dry and cracked, dirt in its deep end; not known: as before. The painter hands it an estate's or
  a gated block's pool texels (houses, sub kind not trailer or apartment, PART.row or PART.line).
- MEASURED: the demo's valley has 49 estate and gated blocks, 15 lived in. A pool is a few texels; in the game at a block 90 px the
  change does NOT read on his phone (two framings shot and thrown away). Shipped as a small fix with no VOTE card: it is correct and
  free, and not something he can see. The visible next build is the time of night (handoff).
- GATES: WHOSE STREETS 18/0 (S11 new); DEMO BUILD 25/0; PAGES PUBLISH 30/0; THE PATCH LAYERS 11/0.
