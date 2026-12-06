# NOTHING LIVING IS DRAWN WHERE HE CANNOT SEE, AND THE GATE IS NOT A THING (WORLD TWENTY-EIGHT, 12/6/26)
# VAMILY rules 536 (a)-(f), 545 (a)-(f), 556 (this page is written BEFORE the build, and the build commit cites it), 499(h), 495, 512.
# Ask rows 957, 966, 980; row 955 (the posts' frame cost) rides on it.

## HIS WORDS
536: 'I shouldn't be able to see anyone unless they're in my vision... all of these settlement security, I should only see them if
they come into my regular view... what's the vision radius? It should be something similar to that, and you can see them when you walk
by... I don't need to see across the map where a security force is posted up.'
536(f): 'it's just so confusing seeing a tiny group of people not tied to a settlement on the map across the map. Why are you even
letting me know that there are people there if they weren't in my visual radius anyway?'
545: 'nobody gives a fuck about the mob gate... I click mob gate and like I can't even enter. There's nothing to enter.'

## 1. RESEARCH: HOW AWESOME IT CAN BE (Battle Brothers first, then the real world)
BATTLE BROTHERS (reference/library/grok/GROK_ASK_119_VISION_RADIUS_2026_10_25.md, the Global Map and Retinue pages):
- The world map draws a party ONLY inside your sight radius. Out of it there is nothing: no marker, no shadow, no count. A party walking
  out of the radius leaves the glass that frame. Footprints are the only trace (a track, not a body).
- What you DO see far off is places: a town, a fort, a location you discovered, a contract's marker. A place stays once found; people never.
- Sight is a radius times the ground: open 1, hills 1.25, mountains 2; night narrows it; the Lookout widens it 25%. The one follower
  that breaks the rule (the 'Brigand' retinue, bb_all/1949) shows caravans past your sight: a thing you BUY, and it is the exception
  that proves the rule (ours already has it in mapSeesParty, kept).
- A contract names a PLACE: the camp to burn, the spot the item was taken to, the town to deliver to; the enemy there is met in sight.
  An ambush on an escort is NEVER shown before it springs: it walks out of the trees when you can see it.
- Settlement icons are one picture. There is no 'gate' you can click apart from the town: the click on the town is the town.
- Clicking a party tells you nothing by itself; hovering gives its name and strength; clicking moves to intercept. Every click DOES something.
WHAT MADE IT GREAT: the empty map is the tension. You don't know what is round the next hill, so the hill matters, the Lookout matters,
night matters, and a band appearing at the edge of your circle is an event. WHAT MAKES BAD VERSIONS BAD: games that show every unit
everywhere (a cluttered board game) make sight a number nobody feels; games that ghost out-of-sight units ('last seen') give away what
should be a surprise. Ours today is the bad version: 21 posts, every town's gate crowd, every job's band, the hunters coming for him,
the commuters and the city's crowds, all drawn across the whole valley from the first minute.
THE REAL WORLD (records/BOHEMIA_TUNING_WHAT_YOU_SEE_IN_A_CITY_AND_MONEY_TEACHES_10_25_26.md, 384 m a block): in a city you see people
straight down the street you stand on (about 1.5 km by day, 4 blocks; 1 block at night with no power), your own block round you, and
nothing past a corner or a building. Our mapSees is exactly that. It is already the law for roaming parties (RUN 10/25); it was never
asked by the side files.

## 2. THE COOKED DESIGN: what he sees, minute by minute
- He starts a game. Round him: his block, and four blocks down the street he stands on. People he can see are drawn: a patrol walking
  toward him, a checkpoint's two men behind their barrier, the town's crowd at its door when he is beside it. Everything past that is
  the city with nobody in it: buildings, roads, towns as places with their names and flags.
- He walks. A street opens in front of him: a toll post's men appear at the end of it, four blocks down. He turns a corner: they are
  gone from the glass the same frame (Battle Brothers: no memory, no ghost).
- A crew coming for him: he sees it only when it is in his sight. Out of sight it still hunts him (the game knows; he does not). When it
  steps into his street it is there with its plate, COMING FOR YOU. That is the scare Battle Brothers makes.
- His jobs: the place the job sent him to keeps its pin (the ring, or a small plate with what the place is: CAMP, GET THE ITEM, THE
  HUNT'S GROUND). The people or beasts at it are drawn only when he can see the spot. A band that MOVES (the raiders, the thieves, a
  crew on patrol) shows nothing at all out of sight: it is people, not a place.
- A boss's men (his checkpoints' men, his collector at a town's gate, his packs at night, his wagon on its road) are seen only in sight;
  what is left of them after he falls is a thing on the ground (a place), seen once found.
- Towns: the building, its flag, its name, once found. The crowd at its gate (market day) is people: seen when he is near.
- THE GATE: a town's gate guards are no longer a separate thing on the map. No 'MOB GATE' name, no WHICH ONE? between a town and its
  own door, no second set of men piled at the door (the town already has its crowd at the gate, its own picture). The guards' JOB stays:
  walking into a town whose guards would draw on him still stops him at its door with their card.
- Taps: everything under his finger does something real. A land's name (a road, a range) only said its name and swallowed the walk;
  now a tap there walks, like the ground.

## 3. THE BUILD (one owning module, rule 495(b))
- slices/bohemia_map_sight.js (WORLD 8's WHAT HE SEES NOW) owns THE ONE SIGHT FOR THE LIVING: BohemiaMapSight.shows(kind, x, y)
  answers mapSees for that block (the bench's fog-off valley sees all, as before) and counts what was shown and hidden this frame
  (MAP_DREW.living), so one gate can read every drawer.
- Every drawer of a person or an animal on the map asks it before drawing: the roaming parties (the map's pass and the street zoom;
  the crew-coming-for-him exception goes), the hunting crew (huntDraw), the city's crowds and the gate crowd, the commuters and the
  collectors (bohemia_map_work.js), the escort's raiders, the trucks on the roads and the band leaving the road
  (bohemia_map_traffic.js), every post and every job's toll crew (tollDraw), the leaders' people (bohemia_envoys.js, already
  sighted; counted), every job's band and beasts (bohemia_job_kinds.js; places keep a pin), the old held job's three men
  (loopJobsDraw; its flag stays as the pin), the gate's townsfolk (bohemia_gate_stand.js), a boss's men (bohemia_bosses.js: checkpoints,
  collectors, packs, wagon).
- Not people (unchanged): towns, places, wrecks, the kill on its side (dead), his own crew and camp, the boss's place picture.
- 545: bohemia_gang_posts.js stands no gate post on the map (the gate's stop stays in step()); the finger's 'GATE' word goes; the land's
  name tap goes (bohemia_map_finger.js).
- Out-of-sight posts cost nothing: the sight is asked before tollDraw does any work (row 955).
- Gate: gates/nothing_living_where_he_cannot_see_gate.js, ONE gate over every drawer: (S) a scan of every file that draws a person or
  an animal on the map, each call must sit under the sight's ask; (L) the stranger's game with the fog on: everything drawn living is in
  sight, out-of-sight things were asked and hidden, a crew coming for him far off is not drawn, no gate post or GATE word is a tap, a tap
  on a land's name walks.

[bb] the world map draws a party only inside your sight; places stay, people never; the Brigand's caravans are the one bought exception.
[analog horror] the empty street is the horror: the city full of people you cannot see, and the band that is suddenly at the end of
your block.
