# COMBAT 8: THE SHIELD HOLDS (12/1)

VAMILY rule 499(j) (Paolo 11/30, note 11: 'I can just have him right behind my other guy. And anyone trying to attack my weak guy, my
strong ass guy will kill') and 499(h) (Battle Brothers first, then ours). COMBAT SEVEN's handoff job (0): make the shield real.
BUILD 12/1zu - THE SHIELD HOLDS. VOTE card combat8-the-shield-holds-12-1. Gate THE SHIELD HOLDS (gates/the_shield_holds_gate.js) 5/0,
--plant 2 red.

## 1. How Battle Brothers does it (the research, the library had nothing)

battlebrothersgame.com, vrdb.com and web.archive.org are refused by this box's network. GitHub is not: the Legends mod
(github.com/Battle-Brothers-Legends/Legends-public) ships a FULL copy of Battle Brothers' own enemy melee brain as a hook,
mod_legends/hooks/ai/tactical/behaviors/ai_engage_melee.nut (1,405 lines). Read there:

- For every tile it could fight from (beside a target), `zocs = tile.getZoneOfControlCountOtherThan(_entity.getAlliedFactions())`:
  the men of the other side whose zone of control covers that tile.
- `tileScore -= zocs * Const.AI.Behavior.EngageMultipleOpponentsPenalty * EngageTargetMultipleOpponentsMult` (which tile).
- `if (zocs > 1) scoreMult *= pow(1 / (Const.AI.Behavior.EngageTargetMultipleOpponentsMult * EngageTargetMultipleOpponentsMult), zocs)`
  (how much the engage is worth at all against its other choices).
- The agent's own `EngageTargetMultipleOpponentsMult`: the Legends hooks set bandit_melee 0.25 and military_melee 0.25 on their
  hardest difficulty (less afraid), militia 1.5, bounty hunters 1.25, so a plain brigand is more afraid of two rings than that.
- Also there, kept for later: a man already in a ring weighs an engage elsewhere by 1 - the sum of the free swings' hit chances
  (ours already: a man in a ring does not walk out); `engagementsDeclared` spreads them off a man already engaged (ours: Battle
  Brothers' spread, 201(e)); the path cost through zones of control (`ZoneOfControlCost`).
- The constants themselves (config/ai.nut) are the game's own file, not in the mod; our two numbers are measured on our bench.

And the honest finding that proves us wrong about the shield (rule 6's 'one finding'): Battle Brothers' rule does NOT stop them
walking round the back of the new man in the open. It only works where every tile beside him is also beside the strong man: the
map's edge (where Paolo stood, note 1), a wall, a corner. Out in the open its own enemies go round, and so do ours now.

## 2. What was in our fight (measured before)

- The tile they fight from is chosen one turn early, by the closing walk (the brain below the best turn), which weighed only
  how near the fight a tile is: tiles beside both men and tiles beside one were the same to it.
- COMBAT SEVEN's bench gave the new man the 'knife' row: in our fight every dagger row is a PISTOL (rule 120(a)), and a gun holds no
  zone of control (rule 103). So on that bench the new man had no ring at all and the rule had nothing to count. The bench and the
  gate here give him a club (wooden_stick), the Battle Brothers new man.
- THE SECOND LEAK, NOT MINE: the thugs carry a pistol in the bag (rule 489, 'everybody is strapped') and swap to shoot the new man
  from three tiles. Over 30 fights in the open: 53 melee blows on him and 58 shots. Battle Brothers' blocked shot is already in
  (rule 230, -75 and the astray shot) but only when the strong man stands on the line of fire.

## 3. Built (slices/BOHEMIA_FIGHT.html, __THE_SHIELD_HOLDS__, three marked places; ours.json the_shield_holds)

- `ringsPast(u, x, y)`: their side only, the rings of ours on x,y past the first (every tile he can strike from is in his target's
  own ring, so the first is the same for all of them). 0 for his side: his AUTO keeps its own brain.
- The closing walk: a tile counts `extra_ring_steps` (1) steps farther from the fight per ring past the first.
- The best turn's walk then a blow: what the blow deals keeps `walk_keep_per_extra_ring` (0.25) a ring past the first
  (Battle Brothers' multiplier, (1/2)^2 at two rings).
- No new patch block or hook line; the row is draft, TUNING's to tune.

## 4. Measured after (headless, the fight's own rules; /tmp probe, the gate's arms are the same code)

The new man: level 1, a club, nothing on; the strong man: level 6, the longsword, scale armour, a mail-backed helmet; three thugs;
the strong man swings at whoever is beside him (the new man's attackers first), the new man holds; 12 rounds; 30 seeds.

| layout | row | new man down | melee on him | from a tile beside both | shots on him | won |
|---|---|---|---|---|---|---|
| behind, open | off | 28 | 36 | 23 | 71 | 19 |
| behind, open | on 0.5 | 29 | 27 | 11 | 81 | 18 |
| behind, open | on 0.25 | 29 | 32 | 6 | 84 | 18 |
| edge | off | 25 | 51 | 51 | 54 | 10 |
| edge | on 0.5 | 21 | 45 | 45 | 52 | 11 |
| edge | on 0.25 | 17 | 30 | 30 | 53 | 13 |
| apart | off / on | 27 / 27 | 58 / 58 | 0 | 65 / 65 | 17 / 17 |

0.25 and 0.1 measured the same at the edge (the rest are men already standing beside both, who strike from where they stand, as
Battle Brothers' attack behaviour does). Shipped 0.25. Rounds a fight unchanged (364 vs 369): nothing stalls.

On the page (tools/bohemia_combat_eight_the_shield_holds_probe_12_1_26.js, the real fight on an upright phone, the suburb's board, the
edge tile behind the strong man, the same seed off and on): seed 44, when two of theirs first reach his two: off, one beside the new
man and one beside the strong man; on, both beside the strong man only. Stills: records/target/combat8/.

Gates on this tree: THE SHIELD HOLDS 5/0 (new; --plant 2 red); THE DOG, THE WAY OUT AND THE GOOD TILE 14/0 (G7 the way out: fights
do not stall); THE ENEMY WANTS TO LIVE 4/0; THE SHIELD COVERS THE MAN BEHIND 6/0; THE EDGE IS THE WAY OUT 7/0 (once 6/1 with four
gates at once on the box, 7/0 twice alone); AUTO PLAYS THE BEST TURN 6/1, B6 red the same on clean main (won 18 before 20, down 71
before 65: the same numbers with and without this build).

## 5. FOR BESTIARY 6 (rule 502): what in the fight itself makes a geared crew untouchable

tools/bohemia_eyes_five_killers.js (copied to scratch with switches), five level-8 killers in late kit (reinforced mail hauberk,
bascinet with mail, a heater shield) with a killer's perks, against brigands at three skulls, 10 and then 12 of them, day 42,
12 seeds each, one thing taken away at a time. His men down a fight (won of 100):

| taken away | 10 brigands | 12 brigands |
|---|---|---|
| nothing (the game as it is) | 0.17 (100) | 0.42 (100) |
| the door's Beginner shift (ours.hit_roll_shift +5 his, -5 theirs) | 0.92 (92) | 0.83 (100) |
| their spread (all their archetypes) | 0.17 (100) | 0.42 (100) |
| their best-turn brain (the old walk) | 0.33 (100) | 0.42 (92) |
| this build's rule | 0.17 (100) | 0.42 (100) |
| every perk | 1.5 (75) | 3.58 (33) |
| nine_lives | 1.25 (83) | 0.67 (100) |
| battle_forged | 1.08 (83) | 1.42 (75) |
| colossus | 0.5 (100) | 1.0 (83) |
| underdog | 0.5 (92) | 1.08 (83) |
| steel_brow | 1.0 (83) | 0.67 (100) |
| the armour (a padded surcoat, no helmet) | 3.42 (42) | 3.83 (25) |

And the same company against 13 brigands dressed for day 100 (the job's most): won 25, 3.38 down a fight. So the cliff is steep:
10 to 12 brigands of day 42 cannot touch them; 13 of day 100 beat them.

READ: the brain is not what makes them untouchable (taking their spread or best turn away changes nothing much). Three things do:
(1) the late kit's armour, by far (the fight takes armour first, Battle Brothers' own); (2) the defensive perks stacked (nine lives,
battle forged, steel brow, colossus, underdog: each alone is worth 2 to 7 times the downs); (3) the door's default Beginner shift, a
10-point swing on every swing. All three are Battle Brothers' own and right for a veteran company; Battle Brothers' answer is the
enemy's kit and rung rising with the days (Raider, then Marauder and Leader, maces and hammers that go through mail), which is
BESTIARY 6's own (2) in its record s5 (rungs past one, swap units up). This lane changed none of it.

## 5b. THE PISTOL AT THE NEW MAN, MEASURED (research, nothing built)

/tmp probe on the fight's own rules (coverCut read from the shooter's tile at the shot): the new man a club behind the strong man,
three thugs (rule 489: a pistol in the bag), 30 seeds each. At the edge: 53 shots at him, 0 blocked by the strong man, 53 clear,
all 53 from a tile off his row and column, 2.4 tiles away on average. In the open: 84 shots, 0 blocked, 84 clear, all off-axis.
So the strong man never covers him from a gun: a shooter of theirs steps to an angle where the line is clear (their brain never
takes the -75 blocked shot when a clear one is a step away, rule 191(a)). Battle Brothers' own answers are the new man's shield
(the car door here, its ranged defence and the shield wall, which the fight has) and range (its early thugs carry none; ours carry
pistols by his ruling 489). Nothing to build in the brain; a question for TUNING (the pistol's reach and chance at two to four
tiles against a man with nothing on) and for the next combat chat: whether the crew screen should give the new man the car door.

## 5c. THE DOG'S WALK TO ITS PICK (COMBAT SEVEN's (2)): BUILT, MEASURED, TAKEN BACK

Battle Brothers first: the wardog runs the common engage brain (the Legends copy adds only a retreat behaviour to it), which walks to
the destination its target value scores best against the walk; the wiki row in hounds.json: 'If they have a choice, they prioritize
fleeing units, ranged units, specialists and those who is not engaged in melee'. Built two pieces in huntField and the closing walk:
with nobody in reach, the hunt field from its top-want men when one is within two of its walks; of the tiles it can bite from, a want
worth a step. MEASURED (/tmp probe, his man L6 with the guard dog, three or four thugs and a brigand marksman, 20 seeds):
- let go on his first turn: bites on the man it wanted most 19 of 112 -> 22 of 113; its first bite on that man 0 of 20 -> 0 of 20.
- let go by AUTO when he is ringed (Paolo's way): 1 of 81 -> 1 of 81.
WHY: the man it wants most is the shooter, who stands out of its reach when it is let go (shooters stand back); in reach there are only
the thugs on its man, and it already bites among them by its wants. Nothing to gain, so nothing shipped (rule 495: no change that
does not change what he feels). If the dog should run past the thugs for the shooter, that is a ruling, not Battle Brothers' own.

## 5d. THE SHOOTER'S COVER (COMBAT SEVEN's 'LEFT: cover for a shooter'), BUILD 12/2c, VOTE combat8-the-shooters-cover-12-2

Battle Brothers has no cover on the ground (its only good tile for a shooter is height, which HIGH already tapes); cover pieces are ours
(ours.cover_defence: their shots at a man on the tile ranged_per_piece 10 worse a piece, at most 3). So this is ours on Battle Brothers'
good-tile idea. BUILT (slices/BOHEMIA_FIGHT.html __THE_SHOOTERS_COVER__): goodTiles, for a shooter, keeps a tile with cover pieces from
which he still has a shot at a man of theirs his side sees (coverShotFrom); ordered more cover first; taped COVER (four letters added to
TAPE_GLYPH); a finger held on it says 'Cover here. Their shots at you are 10 points worse, and you can still shoot from it.' (draft). The
range card's strip never lands on a taped good tile (it covered COVER on the first picture). FOUND ON THE WAY: a second function named
shotFrom already lived in the same closure (the later one wins in JavaScript), so the first try called the wrong one; renamed.
MEASURED: a pistol man's first turn on 36 boards (six kinds, six seeds): COVER on 41, 0 wrong (each in reach, covered, a shot from it); a
club man never. Gate leg G12 (24 boards x two men): 28 COVER, 0 wrong, 0 on a club man. On the page: five suburb seeds, all taped.

## 8. EVERY FIGHT COSTS AN HOUR (VAMILY rule 505, the coordinator's routine 12/1 23:32), BUILD 12/2j (b6d65f66f), VOTE combat8-every-fight-costs-an-hour-12-2

Paolo 12/1: 'And fuck it, every battle, once it's done, it advances time by one hour. Fuck it.' Ours, his decision: Battle Brothers stops
the clock in a fight and starts it again after.
WHERE THE ONE CLOCK IS: the map's T (slices/BOHEMIA_CITY_WORLD.html), moved by advance(mins) (the day loop's food and pay at nightfall, the
roaming parties, the men's mending, the carcasses, then the top bar's clock, which reads T twice a second: UI FIVE's __THE_CLOCK_UP_TOP__).
The towns' refill clocks of rule 504 read the same day. WHERE A FIGHT ENDS FOR THE MAP: one consumer, __THE_FIGHT_COMES_HOME__, the listener on
BOHEMIA_CITY_COMBAT_END; its 8/21 note said 'no time cost either', which rule 505 now amends.
BUILT (__EVERY_FIGHT_COSTS_AN_HOUR__, three small marked places, no copy): the fight's homeMessage carries hours from ours.every_fight_costs_an_hour
(1, his number, not a draft; 0 for a lineup left); the shell's nfOverIn puts it on the outcome; the map's consumer calls advance(hours x 60)
once per fight (the hand-over's FIGHT_STAMP), before its won / lost / retreat / wipe branches, never for a lineup left. A wipe's four hours of
coming to stay on top (five in all). A loss that reloads the last save gets the save's clock, as a reload should.
MEASURED ON THE DEMO (gates/every_fight_costs_an_hour_gate.js, tools/bohemia_combat_eight_every_fight_costs_an_hour_probe_12_2_26.js): a road
fight through the map's own door handed at 06:05 and won: home at 07:05, the top bar the same; the same end message again: nothing; a retreat
outcome: one hour; a lineup left: none. The probe's stills: 06:05 before he set off, met at 06:21, home at 07:21.
RE-AIMED: THE CAMP WAITS FOR HIM's W8 (CAMP FOUR's 'the clock still through the set-up') measured the one jump of the fight's hour at the
very start of MAKE CAMP's set-up; the leg now holds the clock still after the fight's hour lands, and the jump before it exactly that hour.
GATES: EVERY FIGHT COSTS AN HOUR 5/0 (new, --plant 2 red); THE CAMP WAITS FOR HIM 18/0 (W8 re-aimed); MAKE CAMP FROM THE FIGHT 11/0;
THE WHOLE LOOP PLAYS 11/0; EVERY FIGHT WON COUNTS 4/0; A RETREAT GETS HIM AWAY 14/0; RETREAT FROM THE LINEUP 5/0; LEAVE WAITS FOR THE
SCREEN 7/0; DEMO BUILD 25/0; VOTE TAB 66/0. Red the same on clean main: THE WIPE WAKES IN TOWN W5b (a crewman speaks after the wipe).

## 6. NEXT for the combat lane

- The pistol shot at the new man: MEASURED in 5b (0 of 137 blocked; they step to a clear angle). Not a brain fix: TUNING's pistol
  numbers at two to four tiles, and the new man's car door (Battle Brothers' answer).
- COMBAT SEVEN's (1) stands: the belt and the shell for the dog (routed). Its (3), cover for a shooter's good tile: DONE, 5d. Its (2), the dog's walk
  to its pick, measured in 5c: nothing to gain, taken back.
- His AUTO could take the same rule (Battle Brothers' AI is one brain for every side); not done: AUTO's gates measure its own walks.

[bb Battle Brothers' ai_engage_melee: a tile in two zones of control is a tile they avoid]
[analog horror: the tape shows the gap they will not step into]
