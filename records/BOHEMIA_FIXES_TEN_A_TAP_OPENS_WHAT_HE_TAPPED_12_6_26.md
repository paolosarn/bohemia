# FIXES TEN: A TAP OPENS WHAT HE TAPPED (12/6/26)

VAMILY rule 533 (a) (b) (c) (e), rule 534 (a) (FIXES TEN named as the taps' owner), rule 495 (a) (b), rule 480 (c), rule 512.
BUILD 12/6zs - A TAP OPENS WHAT HE TAPPED. VOTE card `fixes10-a-tap-opens-what-he-tapped-12-6`, picture
`records/target/fixes10/FIXES_TEN_A_TAP_OPENS_WHAT_HE_TAPPED.webp` (BEFORE: the museum's plain screen; NOW: the strip, his pile, the
demo on a phone upright at the game's own camera).

## His words
Paolo 12/6: 'clicking to join a settlement has always been this weird, unsure clicking thing, but now it's really messing things up:
the Mob Museum, the pot and the kitchen and an animal shelter are too close to each other, so when I'm trying to click on the pot
people or the animal shelter or the kitchen, it registers my click to enter the not-customized settlement of the Mob Museum, it's so
creepy'. EYES SIX, the same root: a finger on the raft opened the town under it.

## Measured first (a stranger's game on the demo, a phone upright, THE POT found on the block beside THE MOB MUSEUM)
The map's own tap code asked at the middle of each thing as drawn:

| finger on | a block 24 px | a block 40 px |
|---|---|---|
| THE POT's picture | THE MOB MUSEUM opened | THE MOB MUSEUM opened |
| the ANIMAL SHELTER's picture | THE BANK opened (the bank's name lies over the shelter's roof) | the shelter |

Screenshot of the pile at 40 px: ANIMAL SHELTER, THE BANK, THE KITCHEN (half under THE BANK's plate), THE MOB MUSEUM, THE POT's skull,
all inside one thumb.

## Three roots, each where it lives
1. THE ORDER, NOT THE FINGER, DECIDED (slices/BOHEMIA_CITY_WORLD.html mapTapWhat / mapTapWhich). Every town's name plate first (the
   newest drawn first), then every town's building, then the raft, the posts, the kills and the jobs, each asked only if nothing before
   it answered; the first box that held the finger won however far its middle. A boss's place was never asked at all: a finger on THE
   POT fell through to the ground. (WORLD TWENTY-SEVEN's 12/6zg, landed during this round, made the buildings pick the nearest middle
   and let the raft, posts, envoys and kills beat a town's building when nearer; the names still came first, the bosses were still not
   asked, nothing asked when two were equal, and the arrival below was untouched. This build replaces that layer with the one answer;
   its G11 and G12 legs stay green on it.)
2. THE WALK OPENED WHAT IT ENDED BESIDE (loopArrived: `loopTownAt(x, y, 1)`). A walk that ended within a block of any town or place
   opened it, whatever the walk was for. The walk to THE POT's door ended a block from THE MOB MUSEUM and the museum opened. The same
   reach in travelTo's 'he is standing there' branch.
3. THE PLACER PILED THEM UP. The real places kept one block between them (THE BANK two blocks from THE MOB MUSEUM, the ANIMAL SHELTER
   three), a boss kept off the faction towns only, and a boss's painting could be put on another place's own block
   (slices/bohemia_bosses.js placeAt; measured: THE POT's painting on the museum's block).

## The fix
- slices/bohemia_map_finger.js (new, the one owner of 'what is the finger on'), with records/target/bb/map_finger.json (the numbers,
  the mods law; the module's DEF must equal it):
  - every drawn thing that answers a tap is a MARK, read from what the frame drew: MAP_TOWN_HIT (towns, real places, region places),
    the hunters, MAP_PARTY_HIT, the raft's, posts' and envoys' hits, the kills, the jobs' marks, the bosses' painted places
    (BohemiaBosses.last().drew.places), his map's skulls and fallen places (bohemia_his_map.js now records the box of each, its plate()
    returns where it went);
  - THE NEAREST MARK UNDER THE FINGER WINS (533(a)): a name plate is read along its line; a building by its middle; one thing, its
    nearest mark;
  - A NAME IS DRAWN OVER EVERYTHING: a finger on exactly one name is on that thing (measured on the tower: Network's name over its
    gate's post);
  - TOO CLOSE TO TELL, A STRIP ASKS (533(b)): when the next thing is within tie_css (12 px) of the same distance, 'WHICH ONE?' over the
    finger, each choice its picture as the map drew it (40 px) and its name; one tap picks (asked again at the same spot, so a moved mark
    answers where it is); a tap anywhere else closes it and goes nowhere; Escape closes it;
  - A WALK REMEMBERS WHAT IT WAS FOR: while a mark's own answer runs, aiming() names it; travelPath keeps it (TRAVEL.aim);
    travelSteppedCore hands it to loopArrived(to, town, aim); the one-block reach opens a town only for a walk nothing aimed (another
    file's walk keeps its old reach); the bare ground's tap is BohemiaMapFinger.walk (534(a): a tap on the ground only walks);
  - apart(a, b): two blocks a thumb apart (44 px) at the zoom the game opens on (a block 18 px), the placer's question.
- engine/bohemia_overmap.js restampRealPlaces / placeRealPlace take apart (optional): a place within a thumb of one already kept moves
  to its next candidate a thumb from every other place; a place with no such block keeps the old one-block rule (never lost). Synced to
  every carrier (the map page, MAP_CURRENT, CURRENT_SLICE, RUN_CURRENT; ENGINE SYNC 19 modules, zero drift). slices/bohemia_real_places.js
  hands it in, and keeps each place a thumb from every town's seat too.
- The bosses: BOSSES FOUR's 12/6zh landed the bosses' own thumb in the same hour (bohemia_his_map.js crowded, boss_map.json apart 5
  blocks at the opening zoom); this round's duplicate was dropped in the merge and the play zoom here was set to the same opening zoom,
  so the map has ONE thumb. bohemia_bosses.js placeAt never paints a boss on another place's own block.

## Measured after
- Node, 30 valleys: places within a thumb, the old rule 13 (on 12 valleys), with the thumb 0; none lost; the farthest 10 blocks from its
  real spot.
- The demo (the gate's P2): 175 to 181 real fingers a run on 30 of 31 places (shark reef under the phone), at a block 24, 36 and 48 px,
  upright and sideways: every one went to what it touched (5 to 9 asked first). His pile planted: THE POT's skull walks to THE POT, the
  painting and the museum ask, the arrival at his door opens nothing (with no aim, the old reach opens THE MOB MUSEUM: the check bites),
  the old order sends 2 of 3 fingers to the museum.
- THE PATCH LAYERS: the map page's hook lines 1,783 -> 1,779 (the old order's four markers retired); blocks 160 = 160.

## Gates
- NEW: A TAP OPENS WHAT HE TAPPED (gates/a_tap_opens_what_he_tapped_gate.js, in the suite): static 3/0, upright 6/0, sideways 6/0.
- Re-aimed to the newer rule, never loosened: EVERY GANG AT ITS POSTS G2 and THE LEADERS' PEOPLE ON THE ROAD's hooks (the map's tap asks
  a post and an envoy through the finger now; the checks read it there); THE STRAT LOOKOUT's reset closes a strip the last finger left
  asking (T12 was the next finger closing it, which is the rule).
- Green with it: EVERY GANG AT ITS POSTS 14/0 (G11, G12 included), THE LEADERS' PEOPLE ON THE ROAD 9/0, A STRANGER MEETS THE RAFT 7/0,
  THE BOSSES IN THE WEB 23/0, ANY SIDE OF A TOWN IS ITS DOOR 18/0, THE MISSING REAL PLACES 16/0, THE REGION HAS ITS CITIES 5/0, THE PLACES
  SIT IN THE GROUND (demo upright) 7/0, ENGINE SYNC.
- RED ON MAIN BEFORE THIS, NOT MINE: THE STRAT LOOKOUT T10 (the finger on the tower's needle: WORLD TWENTY-SEVEN's gate guards now stand
  on the needle; main reads 'ground', this build reads 'post'), T3/T6 by day and night (flaky on main: red on main alone, green on one
  run here); THE PATCH LAYERS R2 (the fight page 456 > 422, COOK NINE) and R5 (92 > 90 pasted); GATE REGISTRY (50 old orphans).

## Routed
- WORLD (rule 534(a), its own): the tower's needle is not a mark (bohemia_the_strat.js wraps the map's tap); a gate post standing on the
  needle now takes the finger (T10). Make the needle a mark in the finger (kind 'tower', its drawn box, its aimed tap) so a post and the
  needle ask which. And the four hitAt helpers (raft, posts, envoys, kills, 12/6zg) have no caller after this build: yours to keep or
  retire.
- COOK (rule 533(d)): THE MOB MUSEUM opens the plain camp screen (the BEFORE picture): its own screen, or it does not open as a town.
- UI (534(c)): the strip is in the game's materials (dark plate, lit edge, casing face); yours to dress.
- EYES: a stranger's thumb on the pile at the opening zoom, upright and sideways.

[bb Battle Brothers' world map: a click on a settlement enters it, a click on the ground beside it only moves the party there]
[analog horror: two names printed on the same patch of static, and the map stops to ask which one you meant]
