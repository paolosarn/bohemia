# COMBAT SEVEN: THE DOG, THE WAY OUT AND THE GOOD TILE (11/30/26, BUILD 11/30i)

The coordinator's routine for COMBAT SEVEN (the successor of COMBAT SIX), VAMILY rules 499 and 500; Paolo 11/30 playing Battle Brothers
from the top, records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md notes 4, 5, 7, 8. Started from the exact places COMBAT
SIX named (records/BOHEMIA_COMBAT_SIX_THE_BIG_BLADE_AND_THE_DOG_11_30_26.md). All three built in the fight's own module
(slices/BOHEMIA_FIGHT.html, rule 495: the cause where it lives), every number in a data row with its source.

Gate: gates/the_dog_the_way_out_and_the_good_tile_gate.js (THE DOG, THE WAY OUT AND THE GOOD TILE) 11/0; --plant (LET GO at 4 AP, no
guard) turns G1, G6, G7 red. VOTE card: combat7-the-dog-the-way-out-and-the-good-tile-11-30 (slices/vote/COMBAT7_...).

## (b) THE DOG, FIGHT SIDE (__THE_DOG_ON_HIS_BELT__)

HIS WORDS (note 5): 'I usually release him when all the enemies are surrounding me from all angles. And then I kill 1 or 2... they will
auto aggro to hit me, not my dog... if my dog died, it's dead.'
THE LIBRARY: bb_all/1033_Hounds ('release the hound in any adjacent and unoccupied hex for a cost of 3 AP and 15 fatigue'; 'Will act
right away after being unleashed'; 'When a hound kills an enemy, the Experience will be split evenly between all brothers'; 'You can place
a hound and use rotation on it'), bb_all/2174_Wardog ('Dogs rush the enemy... prioritize fleeing units, ranged units, specialists and those
who is not engaged in melee'; 'When they flee or die, dogs don't cause morale checks on their allies'; 'Enemies prioritize brothers over
dogs, however will still hit dogs with area attacks'; immune to injuries).

BUILT, one door (ARMORY 3's file, records/target/bb/hounds.json, now one of the fight's DATA_FILES, read through hound(); no second dog):
- A man whose gear's belt slot (hounds.json slot.value) names a dog carries it (crewUnit: u.belt, the file's row).
- LET GO is one more of the fight's skills ('unleash' in ACTIVE; skillNums gives the file's 3 AP and 15 fatigue while the dog is on his
  belt; skillTargets: the free tiles next to him on his own storey, no squeeze between two corners). On his bar it is a square with its
  own picture (the Shepherd's head, the leash off the collar, the clip open), its AP under it, titled with the file's button word.
- letGo: the dog is made from the file's row (its numbers, its bite wardog_bite_10, the wardog's look and its Shepherd rig body), on his
  side, owner his id; it is spliced into the round's order as the very next turn. Its body sheet is loaded with him at the fight's start
  (the sheet list counts the dog on his belt), so it is drawn the frame he lets it go (before that fix it stood invisible: measured on the
  page, its health bar but no body).
- It is under nobody's hand (crewControlled), played by the brain with the wardog's archetype: ai.json kinds.wardog 'rusher' (NEW ROW,
  bb_all/2174's 'Dogs rush the enemy'; armored_wardog the same). Its pick (dogWants): the runner, the shooter, the specialist, the man
  nobody is on, in the file's order, before a better bite.
- fighter(v): ONE shared test, 'one of the company's fighting men: never the camp, never a dog'. It replaced every 'not staff' that meant
  that (closedOut, afterAction's who-holds-the-board, the party's share, the origin's way, the rounds settle, crewControlled, the end
  screen's looks and men, the home message's crew). So a dog alone holds no board, takes no share, never rides home in crew.
- Its fall: dead, never down (immune to injuries), 'dead' with dog:true; ripple skips his side for a dog (theirs still take heart);
  a kill by the dog splits the killer's share among his men. The home message carries dogs: [{id, owner, dead}] (dogsOut) so the
  company can take a fallen dog off his belt.
- menFirst: every blow a man of theirs picks from (bestTarget, blowsHere) leaves the dog out while a man of his is in reach; a sweep's
  shape still strikes it.
- AUTO lets it go the way he does: when two or more of theirs stand beside him (dogMoment), onto the free tile beside the most of them.

PROVED ON THE PAGE (tools/bohemia_combat_seven_the_dog_probe_11_30_26.js, the upright phone): his bar shows LET GO, 3 AP; one tap lights
the free tiles teal and says 'Tap a free tile next to you. The dog goes from there, right away, on its own.'; a tap on the tile: the
Shepherd stands there, the next turn is the dog's, it bit four times, nobody swung at it, he took the blows; the home message's crew is
his one man and dogs lists the guard dog alive. Stills: records/target/combat7/1 to 4.

NOT DONE HERE (handed on): the company's belt (engine/bohemia_roster.js company() hands main, off, body, head, bag only: add belt:
id(g.belt) when ARMORY puts the dog on a shelf and in the gear); the shell taking a fallen dog off his belt from dogs[]; the dog's sound
(the fight asks sfx 'let_go': SOUNDS, a real leash clip and a real dog); the houndmaster's confident dog (bb_all/1031); the dog's own
walk toward the backline (its pick is built; its walk still goes to the nearest); the armoured dogs.

## (c) RULE 500, HARD NEVER IMPOSSIBLE: THE WAY OUT (__THE_WAY_OUT__)

HIS WORDS (note 7): 'it can be hard, but it doesn't have to be impossible where I have to keep re-rolling my saves.'
MEASURED FIRST (headless on the fight's own rules; 80 losing fights a row: four men in their own kit against six thugs and three raiders
on the suburb, RETREAT ordered from round 2 once his men were down to 60 percent of their health or one had fallen):
- no guard: 50% of his men got out; a man ringed by two or more of theirs 13%; in 10 of 80 fights NOBODY got out.
- WHY (each man who did not get out): the biggest share went down BEFORE their first running turn (their turns come after theirs);
  next, the free swing on leaving their reach that lands and holds him on the tile (106 held over the 80 fights); the run's path was
  not the hole (a run weighing the distance from them instead of the nearest edge moved nothing: 50% and 67%).
- An unfair first try is on the record and thrown out: the first 60 fights gave his men no armour (only a weapon), so one hit killed.
BATTLE BROTHERS' OWN ANSWER, never built here (the code said 'ours has none until TUNING finds one'): bb_all/0583, Dev Blog 105: 'they'll
get a defense bonus for moving through zones of control, the amount of which scales with the chosen difficulty level... there's a
reasonable chance that they succeed, so that retreating always remains an option.'
BUILT: retreatGuard(u): while his retreat runs, a free swing at a man of his leaving their reach lands ours.retreat_guard points less
often (NEW ROW, by the door's pick, the steps ours.hit_roll_shift reads), resolveAttack's 'guard'; never theirs, never outside a retreat.
THE NUMBER, MEASURED (80 fights each; men out / ringed men out / fights with nobody out):
  0: 50 / 13 / 10    20: 59 / 27 / 5    30: 62 / 33 / 4    40: 66 / 48 / 2    50: 70 / 58 / 2    60: 72 / 57 / 2
Rule 500's bar on the door's two easy picks (Battle Brothers' Beginner, rule 117(a)): a ringed man gets out about half the time and a
company almost never loses every man: 50. OUTLIVED IT (their Veteran) 25; the step past it 0. TUNING may move them.
WHAT IS LEFT (named, not hidden): a man ringed by three can still fall on the way out (that is 'hard'); the men struck down before
their first running turn are the price of pressing it late; the main man never dies (the third votes) and the Lone Wolf wakes in town
(rule 500(b)). The road back after a loss is ECONOMY's and JOBS' half of rule 500(c).

## (d) THE GOOD TILE READS AS GOOD BEFORE HE STEPS (__THE_GOOD_TILE__)

HIS WORDS (note 4): 'I need to pull up to the defensive tile and then do a round swing.' Note 1: he wins by retreating to one high tile.
BUILT: goodTiles(u, reach) in the rules: among the tiles his walk reaches this turn, a ROOF (a step above where he stands: high ground is
a roof; every storey is accuracy both ways) and, for a man who swings, a NARROW one where only ours.good_tile.narrow_max (3) of theirs
can stand beside him to swing (comeAt: the open tiles round it a man can step onto, his own men's tiles not counted, no squeeze between
corners). The best ours.good_tile.marks (3): the best high one and the best narrow one first, so a roof never crowds out the doorway.
The page tapes them in the reach's chalk, a strip of gaffer tape with HIGH or ONLY 2 / ONLY 3 (seven letters added to the tape's
glyphs), worked out once a spot (never a frame).
MEASURED: on the headless template boards, 191 of his turns over six kinds of board: 155 showed a good tile, 130 a roof, 85 a narrow
spot (58 ONLY 3, 20 ONLY 2, 7 ONLY 1). On the page's own laid boards (the city's blocks), first turns on 18 boards: every one showed
HIGH, 2 showed a narrow spot (the suburb's roofs are everywhere); suburb board 1 puts ONLY 2 in the gap between two warehouses beside
him. Still: records/target/combat7/5_the_good_tile_seed1.webp.
BUILD 11/30l - THE GOOD TILE SAYS WHY: a finger held on a taped narrow tile says 'Only 2 of them can stand next to you here. Hold it and
let them come to you.' (goodSay beside buildingSay; a roof already says its height); proved on the page (the probe's HELD line, gate P2).
NEXT: cover for a shooter.

## (a) COMBAT SIX's big blade: now held by a gate leg

P3 of the gate runs COMBAT SIX's probe (tools/bohemia_combat_six_the_big_blade_probe_11_30_26.js): SWING lights three tiles of the ring
and strikes the men on them, SPLIT two in a line. Its stills re-taken framed on his man (the probe's centerOn never existed; aimAt +
clampCam + a held camera now; it also waits for the page to open his turn, which clears an armed sweep, or SWING read as a plain HIT):
records/target/combat7/6_big_blade_swing_on_him.webp (SWING 52% -77 on the man tapped, 52% -32 on the second) and 6_big_blade_split_on_him,
section 4 of the same VOTE card's page.

## RULE 499(j), SHIELD THE NEW MAN (the coordinator's routine 'COMBAT SEVEN: shield the new man', his note 11)

HIS WORDS: 'I can just have him right behind my other guy. And anyone trying to attack my weak guy, my strong ass guy will kill.'
MEASURED (tools/bohemia_combat_seven_shield_the_new_man_bench_11_30_26.js, headless on the fight's own rules; his strong man holds his
tile and swings at whoever comes beside him, the new man's attackers first; three thugs; 12 rounds):
(1) THEY GO FOR THE NEW MAN: REAL. A man of theirs who stands beside both picks the new man 106 of 107 times (behind), 171 of 176 (at the
    board's edge). Gate G9 holds it (8 of 8).
(2) THE ZONE OF CONTROL: REAL AND BATTLE BROTHERS' OWN (rules.json zone_of_control: leaving costs every free swing, a landed swing holds
    him). Walking off the strong man costs his free swing: gate G10, 8 of 8. Every man who struck the new man from beside both stood in the
    strong man's reach; the strong man put down 86 of 120 thugs over 40 fights.
    BUT THE SHIELD DOES NOT SAVE THE NEW MAN YET (40 fights each, the new man in his own kit): down 26 of 40 right behind the strong man,
    29 of 40 standing apart, 21 of 40 behind him with his back to the board's edge (a level-one knife man with nothing on: 29, 29, 28 of
    30). WHY: on our square board (his third votes: the grid is square) the new man behind has 7 open sides, 4 of them beside the strong
    man too; diagonal steps bring them to those tiles from two tiles out, so they ENTER the strong man's reach and never LEAVE it (no free
    swing), and two or three of them strike the new man before the strong man's turn comes. Battle Brothers' hexes give him 5 open
    sides, 2 shared; the library says nothing about how its enemies weigh standing in a strong man's reach.
    NOT CHANGED THIS ROUND, on purpose: the fix is in their brain's choice of where to strike from and moves every fight's balance; it
    needs Battle Brothers' own answer first (rule 499(h)), then this bench to prove it. Handed to the next combat chat as job (1).
(3) HEAVY ARMOUR EATS STAMINA: REAL (gearFat, Battle Brothers' weight off his maximum fatigue, and off his initiative). The same man,
    stamina 100: bare 90, a padded vest and cap 83, a mail shirt and coif 74, scale armour and a mail-backed helmet 48; initiative 100,
    93, 84, 58. Gate G11.
The 20/80 experience split: left as it is (the routine's word).

### 12/1: THE SAME, MEASURED IN A REAL FIGHT (the routine 'Paolo said go: next round')
tools/bohemia_combat_seven_shield_in_a_real_fight_11_30_26.js: the fight's own page, upright, at 4x, the suburb's own laid board (the
city's blocks, not the headless template), his strong man (level 6, longsword, scale armour, mail-backed helmet) and a new man in the
company's own kit (DESI, the militia crossbow) against three thugs; his two played the way he plays them (the strong man holds and swings,
SWING when it catches two, the new man's attackers first; the new man holds and strikes back), theirs on the page's own brain. 9 fights each:
  behind the strong man: the new man down 3 of 9, 47 blows on him (5.2 a fight); the strong man dropped 24 of 27 thugs; won 8 of 9
  three tiles apart:      the new man down 4 of 9, 64 blows on him (7.1 a fight); the strong man dropped 21 of 27; won 8 of 9
So on the real board the shield works, a little: about a quarter fewer blows on the new man, and the strong man kills nearly everyone who
comes for him (Paolo's 'my strong ass guy will kill'). It is not yet the clear protection he describes. No picture went to the VOTE tab: the
stills the probe took (SHOTS=<dir>) were several rounds after the moment and did not read on a phone; nothing in the game changed this round.
BATTLE BROTHERS' OWN ANSWER (rule 499(h)) COULD NOT BE READ FROM HERE: the library has no page on how its enemies weigh a tile in a strong
man's reach; its AI dev blogs (Dev Blog 27, 'AI in Battle Brothers', a utility-based AI) live on battlebrothersgame.com and vrdb.com, and
this session's network refuses both hosts (ENOTFOUND). Bring those two pages into the library (or the hosts into the environment) before
anyone changes their brain's choice of where to strike from; the enemy count is BESTIARY 6's (rule 502), untouched here.

## PROOF
THE DOG, THE WAY OUT AND THE GOOD TILE 11/0 (G1 to G8 headless, P1 to P3 on the page); planted 5/3 as meant. THE DECOY 6/0; A BEAST
BITES LIKE A BEAST 8/0; THE GUNS GROW UP 35/0; RETREAT IS A RUN FOR THE EDGE 5/0; AN EARLY RETREAT GETS OUT 5/0; A RETREAT GETS HIM
AWAY 14/0; THE EDGE IS THE WAY OUT 7/0; RETREAT AND THE ROUT, A CHASE 13/0; FATIGUE COMES BACK EVERY TURN 8/0; EVERY PERK A PICTURE 5/0;
THE STAFF FIGHT TOO --quick 38/0 after S11c and S11d were re-aimed to the shared fighter() (they read the old 'not staff' text; both
still hold the camp out of the hand-back and his hand). THE FIGHT READS ONLY SOURCED NUMBERS 8/2, the same two reds on untouched main
(quarantined). THE FIGHT ON THE LIVE PATH timed out (quarantined, as on main).

[bb Battle Brothers' hound (Unleash 3 AP, acts at once, no morale on its death) and Dev Blog 105's retreat through zones of control]
[analog horror: the good tile is gaffer tape on the ground, the crew's own marks; the dog's leash clip hangs open on the square]
