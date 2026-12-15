# AUTO TWO: ON AUTO THE DOGS WAIT UNTIL EVERY ENEMY IS HELD (12/15/26)

BUILD 12/15p - ON AUTO THE DOGS WAIT.

VAMILY rule 657 (a)(b)(c)(d), ask row 1204. The fight's AUTO brain for his side (when it lets a dog go) and their side's pick of who
to strike (a dog against a man). Nothing else touched: the dog's pictures are DOGS ONE's (ask row 1205), the men's drawing ARMS ONE's.

Paolo 12/15, verbatim: 'also the autocombat for the dogs you should only let them loose on the enemies when all enemies are touched by
atleast 1 of our men. if not its like their garuenteed to die in battle and i hate that. in autoombat only make sure to let them loose
once all of our men border all of their men. not before. and dont make it 100% garuntee they wont get targeted by an enemy but for the
most part in battle brothers they tried to go after the men first so yeah. dont release dogs in auto combat until all of our squad is
equal to the amount of enemies left and my squad is able to be targeted (the next tile) to enemy units please and ty'

## s1. BATTLE BROTHERS FIRST (rule 556, rule 499(h))

- The wiki (reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/2174_Wardog.txt and 2182_Warhound.txt, Tips): 'Enemies prioritize
  brothers over dogs, however will still hit dogs with area attacks... There are a few exceptions like Necrosavants and Barbarian
  Madman, who will attack dogs first'; 'Be careful with timing when using dogs to avoid losing them pointlessly.' bb_all/1033_Hounds:
  'Try to unleash hounds only when you are certain that they will help your battle. A free kill for the enemies can easily set them
  on confident morale.'
- The code, READ, not recalled, in the Legends copy of the game's scripts (github.com/Battle-Brothers-Legends/Legends-public at
  3dff037599ef1bda1cfe7607ceaf61a8b9614a69; the vanilla scripts are not public, Legends hooks them and writes its own the vanilla way):
  - mod_legends/hooks/ai/tactical/behavior.nut queryBestMeleeTarget: every target in reach is scored by queryTargetValue and the best
    score wins (bestScore starts at -9000, so a lone target in reach is always struck); Legends multiplies that value by the target's
    AggroMult on top of the vanilla value.
  - The war animals a player lets loose, written the vanilla wardog's way, set the target's worth multiplier in onInit beside the two
    lines the vanilla wardog is known to carry (immune to injuries, immune to disarm): scripts/entity/tactical/legend_white_warwolf.nut
    and legend_cat.nut 'b.TargetAttractionMult = 0.1; b.IsAffectedByInjuries = false; b.IsImmuneToDisarm = true;', the sighthound
    (which inherits the vanilla wardog) 0.5.
  - So Battle Brothers' 'men first' is a WEIGHT on the target's worth, never a filter: a dog is worth a tenth of the same blow on a
    man, a dog alone in reach is struck, and an area blow catches it with the rest. Our 0.1 is the vanilla-pattern number.
- Battle Brothers has no AUTO for the player; when to let the dog go is the player's craft ('be careful with timing'). Rule 657(a) is
  his own timing, made AUTO's.

## s2. MEASURED BEFORE

Where AUTO decided (slices/BOHEMIA_FIGHT.html): dogMoment, called first in every AUTO step of a man of his (aiStepAuto). The old moment
was note 5's 'when he is surrounded': two or more of theirs beside the handler. Their pick: menFirst, a WALL in both their brains
(bestTarget and blowsHere): a man of theirs who could strike any man of his never picked the dog.

The batch: tools/bohemia_auto_two_the_dogs_wait.js, headless on the fight's own rules, both sides AUTO, 40 seeded fights of each of six
kinds (240 fights): his late road fight as the map handed it (records/target/auto_one/late_opts.json, his twelve against eleven day-92
brigands, four of his hires with the guard dog), the same with his main man made the one who can take anything (AUTO ONE's), four of
his against four brigands (two dogs), six against six with a marksman (three dogs), three against five (two dogs), the lone wolf
against three thugs. The before is the old page itself (origin/main ef1ae9475's slices/BOHEMIA_FIGHT.html, --old), and the switch-off
(--before: ours.auto_dogs_wait.on false, ours.dog_draws_eyes.on false) reproduces it number for number on all 240 fights.

| 240 fights | before (the old brain) | after |
|---|---|---|
| dogs let go by AUTO | 151 | 216 |
| let go while one of theirs was free or his men fewer | 140 (93%) | 0 |
| of those AUTO let go, dead at the end | 61 (40%) | 5 (2.3%) |
| dogs let loose by a fallen man (Battle Brothers' own rule) | 323 | 398 |
| of those, dead | 247 (76%) | 278 (70%) |
| all dogs dead | 308 | 283 |
| blows of theirs on a dog / on a man | 912 / 6,420 | 796 / 6,561 |
| fights won | 137 | 132 |
| his men down | 1,064 | 1,075 |

By kind (won; let go; early; dead of those let go; loose; dead of those loose):

| kind | before | after |
|---|---|---|
| late (12 v 11, day 92) | 0; 19; 19; 18; 141; 113 | 0; 0; 0; 0; 160; 117 |
| lateup (his main made strong) | 0; 24; 24; 20; 136; 125 | 0; 0; 0; 0; 160; 149 |
| even (4 v 4) | 40; 15; 9; 1; 6; 1 | 40; 64; 0; 3; 9; 1 |
| six (6 v 6) | 40; 34; 30; 7; 16; 2 | 40; 92; 0; 1; 19; 1 |
| short (3 v 5) | 33; 33; 32; 9; 16; 6 | 34; 44; 0; 1; 30; 10 |
| lone (1 v 3) | 24; 26; 26; 6; 8; 0 | 18; 16; 0; 0; 20; 0 |

Files: records/target/auto_two/dogs_before_old_brain.json and dogs_after.json.

## s3. WHAT WAS BUILT

(a) THE DOGS WAIT (__ON_AUTO_THE_DOGS_WAIT__: dogsHeld, dogMoment; ours.auto_dogs_wait). On AUTO a dog is let go only when BOTH hold:
    every man of theirs who still fights stands on a tile next to a man of his who still fights, and his men who still fight are at
    least as many as theirs. 'Still fights' is on the field, not running, not a cutout; a dog is never one of 'his men' (fighter), so
    a dog already out never makes the count and a dog beside a man of theirs never holds him. Until then the dog stays on the belt, at
    its handler's side (it is not on the board, so it cannot wander into reach). The moment it holds, the handler's next AUTO step
    lets it go onto the free tile beside the most of them, and it takes the next turn (Battle Brothers' 'will act right away').
    DECIDED, and why: a man of theirs who RUNS neither blocks the moment nor counts: he strikes nobody (canStrike refuses a fleeing
    man) and he is the dog's own work (Battle Brothers' Dev Blog: the wardog is 'a tool for the player to chase down any enemy';
    the dog's file rushes 'fleeing' first). Kept as it was: a man who falls with the dog on him lets it loose on his tile (Battle
    Brothers' 'automatically unleashed on top of the dead brother', CAMP SIX's rule): that is no choice of AUTO's, and it is where
    most dogs still die (s2: 70% of those), on fights his company is losing.
(b) THE DOG DRAWS FEW EYES (__THE_DOG_DRAWS_FEW_EYES__: dogEyes in bestTarget and in blowsHere; ours.dog_draws_eyes). A weight, never
    a wall: a blow of theirs on a dog of his is worth 0.1 of the same blow on a man (Battle Brothers' TargetAttractionMult). Beside a
    fresh man and a fresh dog they strike the man (6 of 6 boards); beside a man nobody can hurt and a hurt dog (20 of 50) they bite
    the dog; a dog alone in reach is struck; area blows catch it with the rest. Over the gate's 40 seeded street fights a dog is
    struck 0.22 times a round it stands, a man 0.63.
(c) HIS HAND IS UNTOUCHED: LET GO on his bar never asks dogsHeld; on a turn he plays himself he lets a dog go whenever he likes (the
    gate frees one alone against four with two free).
Both switches are TUNING's numbers table (records/target/bb/ours.json), tuned:false; on false brings back the old brain exactly.

## s4. SEEN ON THE REAL SURFACE (657(d))

tools/bohemia_auto_two_the_dogs_play.js on the live demo from his late save (the coordinator's: day 52, 44,000 batteries, his company
at level 9), the guard dog on four hires' cards (THE ROAD KNIGHT, OLD SARGE, THE HUNTER, THE BUTCHER), a road fight off the town,
FIGHT, then AUTO by a real tap on its half; the phone upright (390x844), sideways (844x390) and the laptop (1920x1080). The late save's
hires come with no kit on their cards and would fight with fists; the tool gives each a plain weapon, padded leather and a mail coif
(AUTO ONE's probe did the same).
- HIS REAL ROAD FIGHT is eleven day-92 brigands (five marauders at 115 blood and about 200 armour, against his men's 80) and AUTO
  loses it on every glass, before and after. No moment is ever held, so AUTO lets no dog go; the dogs come out only when their men
  fall in rounds 2 to 4 (Battle Brothers' rule), and mostly die there.
- STAGED, said so: the same fight with only the five weakest of theirs kept (four raiders and the marksman). AUTO runs with every dog on
  its belt while theirs are free, lets the dogs go when every one of theirs is held, and wins.
What each glass showed (each run read every turn off the fight as it opened; 'early' is an AUTO LET GO with one of theirs free or his
men fewer, 'kept' a handler's AUTO turn that opened held with the dog on his belt and kept it):

| glass | fight | result | AUTO let go (round: his v theirs, free) | early | kept | broke loose under a fallen man | dogs dead |
|---|---|---|---|---|---|---|---|
| phone upright 390x844 | real | lost | none (never held) | 0 | 0 | 4 | 4 of 4 |
| phone upright | staged 5 | won | r3 10v2 0, r3 10v1 0, r3 10v1 0, r4 11v1 0 | 0 | 0 | 0 | 0 of 4 |
| phone sideways 844x390 | real | lost | none | 0 | 0 | 4 | 3 of 4 |
| phone sideways | staged 5 | won | r3 10v3 0, r3 10v3 0, r4 10v3 0 | 0 | 0 | 1 | 0 of 4 |
| laptop 1920x1080 | real | lost | none | 0 | 0 | 4 | 2 of 4 |
| laptop | staged 5 | won | r3 11v1 0, r4 10v1 0, r4 10v1 0, r5 10v0 0 | 0 | 0 | 0 | 0 of 4 |

No page errors on any run. The sheets, one per glass, each three panels (his real fight on AUTO with the dogs on the belts; the staged
five on AUTO, the dogs waiting; the staged five held, a dog let go, the phone saying the dog is loose and its collar stays in the
ACCESSORY): records/target/auto_two/THE_DOGS_WAIT_PHONE_PORTRAIT.png, THE_DOGS_WAIT_PHONE_LANDSCAPE.png, THE_DOGS_WAIT_WIDESCREEN.png
(tools/bohemia_auto_two_the_dogs_sheet.py). The fight's look is as the other lanes left it; nothing on the glass changed but when the
dog goes.

## s5. GATES

- ON AUTO THE DOGS WAIT (new, in the suite; gates/on_auto_the_dogs_wait_gate.js, about 15 s): W1 held on built boards (a free one,
  fewer men, only a dog beside: not; a runner never blocks), W2 ringed by two with two free it stays, held it goes and acts next,
  W3 40 seeded AUTO fights: none let go early, none kept once held (55 let go), W4 the men first by weight, W5 a weight not a wall,
  W6 his hand, W7 the numbers are data. --plant (the old moment, no preference): W2, W3, W4, W7 red. --plant-wall (the old wall):
  W5, W7 red.
- THE DOG, THE WAY OUT AND THE GOOD TILE: RE-AIMED with reasons in the file: G2's 'never the dog' reads the weight (dogEyes) instead of
  menFirst's wall (its own leg, none of theirs swings at the dog beside him, still holds 6 of 6); G5 'AUTO lets it go when he is
  ringed' is rule 657's moment now (ringed by two of four it stays; one left beside him, it goes). 12/0.
- Green on this tree: DEMO BUILD 25/0, KILL THE HANDLER 14/0, THE DOG BREAKS LOOSE 8/0, THE DOG FIGHTS LIKE BATTLE BROTHERS 14/0, AUTO
  NEVER WASTES A TURN 9/0. AUTO KILLS ONE AT A TIME 11/1: F9 red on a clean copy of origin/main with the same line ('1 let go while he
  stood in reach: 51:e0->e8@r1'), not this lane's (AUTO ONE named it red on main too).

## s6. NOT DONE / SEEN, NOT MINE

- Most dogs that still die are the ones let loose under a fallen man, on fights his company is losing (s2). That rule is Battle
  Brothers' and CAMP SIX's; if he wants the dog to stay on a fallen man's belt on AUTO, it is a ruling, not a number.
- The lone wolf wins fewer on AUTO (24 -> 18 of 40): the dog that used to come out the moment he was ringed now waits for the last of
  them. That is his rule ('not before'), written down so it is no surprise.
- Seen, DOGS ONE's: a guard dog takes an 'injury' event on a hit (the W5 board), while Battle Brothers' war dogs are immune to
  injuries (IsAffectedByInjuries = false in the vanilla-pattern files above).
- Seen, the coordinator's: the late save's road fight hands day-92 brigands to a day-52 company whose ten hires carry no kit.

[bb] queryBestMeleeTarget keeps the best score of every target in reach; a war animal's TargetAttractionMult (0.1) makes a dog a tenth
of a man there, never nothing.
[analog horror] the dog waits on its leash at its man's heel until the street is held; on the glass nothing changes but the moment.
