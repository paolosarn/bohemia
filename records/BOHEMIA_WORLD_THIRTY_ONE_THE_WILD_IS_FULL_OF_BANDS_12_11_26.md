# THE WILD IS FULL OF BANDS (WORLD THIRTY-ONE, 12/11/26)
VAMILY rule 604 (a)-(e), with rule 589(c)'s carts; ask row 1051. BUILD 12/11b - THE WILD IS FULL OF BANDS. BUILT, NOT YET SEEN.

> **PAOLO 12/11:** *'I never just see enemies roaming in the wild, like ever, like raider groups or orc groups, undead groups, nomad,
> brigands. That's what I see in Battle Brothers, and I never see anything ever in our game.'*

## s1 MEASURED BEFORE (the demo, a new game, his phone upright, the stranger's fog)
- The only roaming people on the map were the fourteen seats' own business (engine/bohemia_parties.js: 28 caravans, patrols and
  crews); the job packs, the hunters, the envoys and the posts. On the first morning, off the town: 0 of 28 parties in his sight.
- Nothing lived in the wild. The valley's camps and lairs (WORLD 7's landmarks: four camps' smoke, three lairs' wrecks) stood there
  and sent nobody; the region past the valley had no hostile place at all (EYES' four numbers, 10/17: 'locations 0, SHORT').
- His sight in the open was ONE BLOCK round him on the valley's own desert, and 6 out past its edge, while the fog lifted 6 and 9:
  two circles where Battle Brothers has one.

## s2 BATTLE BROTHERS FIRST (rule 499(h); the library, never recall where a page exists)
- reference/library/battle_brothers/01_WORLDMAP.md 'PARTIES AT ONCE': no fixed count; every location, settlements and hostile camps
  alike, buys parties out of what it has and sends them out; smaller ones send fewer and less often; a camp is weaker until its party
  returns; players report a group every one to two days.
- bb_all/0828_Game Mechanics.txt: non-contract locations and roaming parties scale mostly with distance to civilization and time,
  roaming parties slightly with the player; the size words: A few 2-3, Some 4-6, Many 7-10, Lots 11-13, A plethora 14+.
- bb_all/0299_Brigands.txt and the forum lines the search returned: brigands roam the wilderness near their hidden camps and the
  roads where they raid; camps that send parties are marked (red names).
- records/BOHEMIA_FACTIONS_HOW_FAR_A_COMPANY_SEES_ON_BATTLE_BROTHERS_MAP_10_18_26.md: no enemy party sees farther than you by day;
  the undead and werewolves keep their sight at night.
- THE SIGHT RADIUS, MEASURED AS FAR AS IT CAN BE: Battle Brothers never prints its base radius (FACTIONS grepped 2,256 wiki pages
  10/18). This round searched again (six web searches) and sent a reader to the five Nexus pages that would hold it (the Vision
  Radius, Location Scouting and Increased Sight mods): nexusmods.com does not resolve from this container; the two GitHub mods read
  give no number. What is known: ONE circle (the modders: 'the vanilla game clears fog of war at greater range than it discovers
  locations'), and a tile is about 20 to 40 minutes' walk against our block's 10.75 (EYES 10/17). So the radius is matched by what
  the eye gets: on his phone at the map's opening zoom (a block 18 points across, the glass 390 wide) 15 blocks is the circle reaching
  the glass's two sides, as Battle Brothers' circle fills its own view; about five of its tiles in walking time.

## s3 WHAT IS BUILT
- **The homes** (engine/bohemia_wild_bands.js homes, pure, from the campaign's code): every hostile kind of the roster, in our own
  skins (records/target/bb/roster.json families; records/target/bb/wild_bands.json): ROAD CREWS (Battle Brothers' brigands) in
  hideouts, the WATER PEOPLE (its nomads) at water camps, KIDS on bikes (its goblins) at bike camps, HEAVIES in exo-suits (its orcs)
  at the yards, KEEPERS (its barbarians) at the pens, THE MECHANIC and his robots (its necromancer) at the garages, THE OLD ORDER's
  machines (its ancient dead) at the last posts, THE FLOCK (its cultists) at the tents, and the lab beasts' LAIRS (each lair the
  animals of its ground, the hunts' own table). 46 homes, inside the valley's own open ground and the land 24 blocks past its edge,
  clear of the towns and the region's places; the valley's own camps and lairs (WORLD 7's smoke and wrecks) are homes first. A home
  is a place: drawn where the fog has lifted, its name over it through the map's own plates.
- **The bands** (bandAt, path, posAt): each home keeps one to three bands out; a band is out one to two and a half days and rests
  at home a few hours to a day before the next leaves; it walks out along lines it can walk (a street, the open desert, never cutting
  a building's corner), never past its roam, stands a while, looks round, and comes back the same way. A road crew leans to the roads.
  About 90 out at once. The same code gives the same bands on every device; nothing but the bands he beat is saved.
- **Drawn** (slices/bohemia_wild_bands.js): only inside his sight (mapShows, rule 536); people kinds as their men under their kind's
  flag (two for a few, three for some, four for many: they read at a glance), the Mechanic as his robot and him, the Old Order as two
  of its machines, a lair's beasts as the beasts; over every band its skulls against his company (pale one: fewer than his men; amber
  two: about his; red three: more). An organized band of four men or more pulls its cart (rule 589(c)).
- **A tap**: the first reads it ('SOME ROAD CREWS · LOOKING FOR A ROAD', the skulls); the second goes after it. Beside it, the meet
  card (who, why, their men against his as faces); ENGAGE is a fight with exactly those men: the band is rolled once by the fight's
  own band maker (BohemiaJobDanger.roll, rule 208(e)) and handed whole. Measured in the gate: two young heavies on the card, the same
  two on the board.
- **They see him** (no farther than he sees them by day; the beasts and the machines keep their day sight at night): a band that
  fears him (BohemiaBandStands.weaker, his company's line) keeps clear; a hunter that outnumbers him by more than one comes for him
  ('COMING FOR YOU'), from a minute after the door, never past its roam and six blocks more, never onto a town's ground, and gives
  up six steps after it loses him. Only about a third of the bands are hunters, and after any meeting the wild is quiet eight game
  hours. FALL BACK and it holds off six hours.
- **Beaten**: gone (kept with the game by the campaign's code), its home sends the next after two days; an organized band's cart
  stays on the road two days, one tap takes its batteries.
- **The sight** (slices/BOHEMIA_CITY_WORLD.html, marked __THE_WILD_IS_FULL_OF_BANDS__): on open ground (past the valley's edge, the
  valley's own desert, wash, basin, landfill, quarry, a mountain's rise, or a road at its edge) the fog lifts and a party is seen in
  ONE circle, 15 blocks by day, half at night (party_math.json wild.sight); from a road out across open ground too, while nothing
  built stands between. In the streets 151(g) stands: 4 down the street, nothing past a corner of houses.

## s4 THE NUMBERS (the one table: records/target/bb/party_math.json 'wild', every one ours and draft, TUNING's to move)
homes 10 road crews, 5 water, 5 kids, 3 heavies, 3 keepers, 3 the Mechanic, 2 the Old Order, 3 the Flock, 12 lairs; slots 3/3/3/2/2/2/2/2/3;
out 1 to 2.5 days, rest 0.25 to 1 day, after a loss 2 days; roam (blocks from home) road crews 3-14, water 4-18, kids 3-16, heavies
and keepers 2-10, the Mechanic 2-9, the Old Order 1-6, the Flock 2-10, beasts 2-12; pace against his minutes on the same ground 0.9
(kids, bikes) to 1.6 (the Old Order); size against the road's party math 0.8 (heavies) to 1.25 (kids); ring 24 blocks past the edge;
hunt share 0.35, quiet 8 h, hold 6 h, from 60 s after the door; carts from 4 men, 48 h, 6 to 18 batteries; sight open 15, night 0.5.

## s5 MEASURED AFTER (gates/the_wild_is_full_of_bands_gate.js, 11/0 on the demo; a new valley every run)
- Ten map days walked town to town and out to the region's places, every block: ON OPEN GROUND a band in his sight on 55 in 100
  blocks, two or more on 36 in 100, a mean of 1.43, up to 10 at once; 8 of 9 kinds seen; 7 meetings in ten days. Across four other
  valleys this round: mean 0.88 to 1.61, one or more 45 to 60 in 100. In the streets: a mean of 0.04 to 0.45 (the street rule).
- PLANTED (the old sight): the same first four days on open ground 15 in 100 against 61 in 100.
- Every band drawn is in his sight (0 outside), 82 kept out of it; a band of 24 that sees him comes for him (13 blocks to 3 in two game
  hours on one valley); one of 1 keeps clear (11 blocks to 16); a beaten band is gone, its slot quiet, its cart took 9 batteries.

THE PICTURE (rule 565, the demo, his phone upright, the map at 1.6, out past the valley's south-east edge): records/target/
WORLD31_THE_WILD_IS_FULL_OF_BANDS_12_11.jpg: two road crews pulling their carts, the Mechanic's robot and him, a band of kids, Ice Age
horses by the lake, the water people's and the kids' camps named, the skulls over every band.

## s6 THE FINDING THAT PROVES US WRONG
Two of them, both measured on the real page. (1) THE SIGHT WAS THE WALL, NOT THE COUNT: with the bands built and the old sight
kept, the first four days showed a band on 15 in 100 open blocks; Battle Brothers' one circle (the fog's own) took it to 61. The
map had two circles and a party in the open was seen in the smaller. (2) EVERY BAND THAT CAN COME, COMING, IS A POP-UP STORM: the
first cut sent every band that outnumbered him and saw him: 53 meetings in ten map days, then 33 with FALL BACK honoured, about one
every forty seconds at the default speed (rule 398(a): the pop-ups and his speed). Battle Brothers' parties do not all turn on you:
a third are hunters now, and the wild goes quiet after a meeting: 7 in ten days.

## s7 WHAT IS LEFT, NAMED
- Tracks: the bands leave no prints yet (BohemiaTowns.tracksAt reads the seats' parties only): FACTIONS' tracks, next.
- A home is a place you cannot take yet (Battle Brothers' raze a camp): a row for the coordinator (BOSSES / JOBS own fights at places).
- The region's far roads (past 24 blocks) have only the region's own business; homes there is a number in the table to move.
- Rule 589(b), his own camp's cart, is CAMP's; 589(c)'s carts for the seats' own war parties are not built (only the wild's).
- THE DERIVED FRESHNESS red on main is not this lane's: tools/bohemia_city_chunk_tile_bank.py would undo RUN EIGHT's hand edit to the
  alpha (rule 579, the workshop at rest warms nothing); RUN's maker needs the edit folded in.
- A TAP OPENS WHAT HE TAPPED is red on main without this commit (14/1: the MOB's picture tap goes to the ground on some valleys);
  it went red the same way on this tree. Not this lane's.
- The gate's walk teleports him block by block on the map's own clock (advance), never his finger: a stranger's play is EYES'.

## [bb the wild] Battle Brothers' camps and lairs send roaming parties that wander near home and the roads, hunt a weaker company and avoid a stronger one, read by their size words, seen only in the circle that lifts the dark. Ours copies every one of those and names it in our own skins.
## [better than bb] the skulls ride over every band at a glance (Battle Brothers makes you hover), and the meeting is always the band the map showed.
## [analog horror] a band standing too long at the edge of the circle; a cart left on the road at noon with its lamps still on.
