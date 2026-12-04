# COMBAT 9: EVERY SHIELD WALLS (12/4)

VAMILY rule 499(j) (Paolo 11/30 note 11: 'I can just have him right behind my other guy. And anyone trying to attack my weak guy, my
strong ass guy will kill') and 499(h) (Battle Brothers first, then ours). COMBAT 8's NEXT (1): the pistol at the new man.
BUILD 12/4b - EVERY SHIELD WALLS. VOTE card combat9-every-shield-walls-12-4 (slices/vote/COMBAT9_EVERY_SHIELD_WALLS_12_4.html).
Gate EVERY SHIELD WALLS (gates/every_shield_walls_gate.js, ~1.5 min, in the suite) 9/0; --plant (the row off) W3, W5, W6, P1 red.

## 1. The question COMBAT 8 left

COMBAT 8 made the melee shield real (their brain avoids a tile in two of our rings) and measured the second leak (its record s5b): their
thugs carry a pistol (rule 489) and shoot the new man from a clear angle about 2.4 tiles off; 0 of 137 shots at him were blocked by the
strong man. It called it 'not a brain fix: TUNING's pistol at two to four tiles, and the car door on the new man (Battle Brothers' answer)'.

## 2. Measured first: where the new man's hurt comes from (headless, the fight's own rules)

The scratch probe (the shield-holds bench plus who hit him with what): the strong man L6 (longsword, scale, mail-backed helmet) at the
map's edge, the new man L1 (a wooden stick) on the edge tile behind him, three brigand thugs; the strong man swings at the new man's
attackers first, the new man stands. 30 seeds an arm, 12 rounds at most.

Flat board:

| layout | new man has | down | downed by a shot | shot hurt on him | blow hurt on him | their chance (avg) |
|---|---|---|---|---|---|---|
| edge | nothing | 17/30 | 13 | 1,321 | 152 | 51% at 2.42 tiles |
| edge | car door (wooden_shield) | 6/30 | 2 | 452 | 246 | 39% |
| edge | car door, locked each turn | 0/30 | 0 | 0 (9 shots, 0 hits) | 38 | 24% |
| open | nothing | 29/30 | 20 | 1,736 | 478 | 51% |
| open | car door | 23/30 | 10 | 965 | 709 | 39% |
| open | car door, locked each turn | 4/30 | 0 | 0 | 376 | 24% |

The suburb's laid boards (houses and all, FLAT=0):

| layout | new man has | down | shots / hits on him |
|---|---|---|---|
| edge | nothing | 12/30 | 50 / 22 |
| edge | car door | 5/30 | 22 / 9 |
| edge | car door, locked | 1/30 | 0 / 0 |
| open | nothing | 28/30 | 74 / 33 |
| open | car door | 26/30 | 64 / 23 |
| open | car door, locked | 12/30 | 17 / 2 |

READ: the pistol IS the leak (at the edge 9 in 10 of his hurt came from shots). Battle Brothers' answer works: the shield, and its wall.
Fights won fall in the locked arms only because the bench caps a fight at 12 rounds and the new man never swings; lost stays 0 to 2 of 30.

## 3. How Battle Brothers does it

- Every shield but the buckler carries Shieldwall (the wiki's shield rows, records/target/bb/armor.json shields[].skills: 18 of 19 rows;
  the buckler has Knock Back only). Shieldwall: 4 AP, 20 fatigue, 'Doubles Melee Defense and Ranged Defense shield stats for 1 turn
  (including the Shield Expert perk bonus). Grants additional +5 Melee Defense and +5 Ranged Defense for each adjacent ally also using
  the Shieldwall skill' (bb_all/1780_Shieldwall (20 fatigue).txt; bohemia_enemies.json numbers.shieldwall already held these).
- Their shooters' brain (the Legends mod's copy of ai_engage_ranged.nut, compileTargets, read this round): a target is scored by
  queryTargetValue, raised by a sixth for every opponent of the shooter beside it (scatter) and lowered for every ally of the shooter
  beside it; a melee man not already held in zones of control within RangedEngageMaxDangerDist is DANGER the shooter keeps away from.
  Ours already weighs the same (bestTurn's dangerOn, threatReach: a man already beside another of ours keeps to his own reach). So the
  brain is not the gap, as COMBAT 8 said; the gap was the wall.
- OURS BEFORE: Shieldwall lived only in their shield line's brain (FACTIONS 11/3: canWall / wall, A.shield_wall). A man of his could
  carry a car door and never lock it: no square, nothing on AUTO.

## 4. Built (slices/BOHEMIA_FIGHT.html, EVERY SHIELD WALLS; ours.every_shield_walls)

- THE RULE, ONE PLACE: wallsWith(shield) reads the row's skills; wallNums(u) gives the wall's cost (NEW('shieldwall')) to any man whose
  shield walls (his side only while ours.every_shield_walls.on); canWall and wall now go through canUse / useSkill, so their shield line
  and his men share one wall. 'shieldwall' is an ACTIVE skill; GEAR_SKILLS ['unleash', 'shieldwall'] are the squares his kit gives
  (the dog's LET GO moved under the same name). canUse shuts it while he is walled; beginTurn already ends the wall.
- HIS SQUARE: SHIELD WALL, the car door braced (iconCanvas 'shieldwall'), its AP on it; one tap says what it does
  (SELF_SAYS.shieldwall, draft), the second locks it (Battle Brothers' habit and rule 312). canAct counts a kit square as something left.
- ON THE BOARD: a walled man (either side) wears a blue car door right of his bars until his next turn (WALL_MARK, after the cover mark).
- AUTO: (a) planTurn lists 'wall' in the same coin as everything else: worth what it takes off their blows and shots on him where he
  stands before his next turn (dangerOn bare less dangerOn locked), its 20 breath in the next-turn term; never what makes him act when
  nothing hits this turn (left out of 'hits': a man with nothing to strike walks to the fight, rule 435). (b) endSpend locks the door
  with the AP his turn leaves when it saves more than end_spend_floor and the breath carries his blow next turn.
- MEASURED ON AUTO (the new man on AUTO, 30 fights): he walks in and fights, and the planner rarely picks the wall (striking, or a swap to
  his bag pistol, scores higher on his weak blow); W6 holds that AUTO's turn end locks it with 5 AP left and three thugs on him and that
  the planner weighs it ('wall -17/18+18'). The big gain is by hand, which is how he plays the new man behind the strong one.
- ON THE PAGE (tools/bohemia_combat_nine_every_shield_walls_probe_12_4_26.js, 5 seeds, real taps): the square on every one of his turns,
  60 locks; their shots on the new man 6 (row off) -> 0 (on), blows 23 -> 13; the new man down 2 of 5 -> 3 of 5 (by blows, five fights
  is too few to read: the headless 30-fight arms are the measure). Stills: records/target/combat9/.

## 5. Gates

EVERY SHIELD WALLS 9/0 (new): W1 data, W2 every shield but the buckler, W3 his square (4 AP, 20 breath, shut till his next turn), W4
the door doubled (40 -> 25 -> 20 with a locked friend), W5 the bench (no door down 12, held 4, locked 0 of 20; shot hits 23 / 10 / 0),
W6 AUTO, W7 theirs keep theirs, P1 the page, W8. Planted: W3, W5, W6, P1 red.
Ran green: THE SHIELD HOLDS 5/0, HEAVY ARMOUR COSTS A TILE 8/0, THE TURN ENDS ITSELF 8/0, NO PERK OFFERED DOES NOTHING 22/0.
SEE EVERY HIT: S1 RE-AIMED to the truth (it counted 8 squares; the dog made 9 on 11/30, stale since; it now counts the PERK squares,
ACTIVE less GEAR_SKILLS, still 8); P2, P3 red the same on clean main.
AUTO PLAYS THE BEST TURN B6 red on clean main AND here, moved the right way: clean main won 17, his men down 73, abilities 6; with the
wall won 18, down 71, abilities 26 (the 20 more are AUTO locking doors); its old-brain arm says 19 / 67 both times.
VOTE TAB 66/0; DEMO BUILD 25/0 (the demo re-cut); PAGES PUBLISH 30/0; THE DOG, THE WAY OUT AND THE GOOD TILE 15/0.
PATCH LAYERS: no hook line of mine (the heading has no __MARKER__, rule 495(c)); R2 and R5 red on clean main (other lanes').

## 6. Grok's round five, my system (reference/library/grok/GROK_ASK_53_FIGHT_SWEEP_2026_12_03.md, PASSED WITH A WARNING)

Its four gaps were read off the master file; all four are in the fight already: the zone of control's free swing (resolveAttack free,
G10 of THE DOG gate), the initiative a round (curIni), the climb's extra AP (stepCost by level), every weapon's AP and fatigue from the
wiki's rows (skillAP, skillFat over weapons.json). Nothing to build from it.

## 7. Routed

- BESTIARY: their men with a car door (not their shield line) still never lock it; Battle Brothers' brain is one for every side, and
  wallNums already gives it to them, but their planner leaves it out (u.side === 'you'), because it changes their strength (rule 502 is
  yours). One line to open it.
- ARMORY / RUN: the new man needs a car door to have the square; the crew screen's off hand slot holds one (rule 149). Battle Brothers'
  recruits come with their background's kit; ours with the crew row's jobs.
- TUNING: the pistol at two to four tiles (COMBAT 8's (1)); our thugs hit 51% at 2.4 tiles (a tile is a house, about 12 m, so about 30 m); real handgun hit
  rates at that range are far lower (the RAND NYPD study). Research is yours; damage waits on him (489(d)).

## 8. Next for the combat lane

(1) COMBAT SEVEN's (1) stands, routed (the dog's belt and shell). (2) His AUTO and the ring rule (Battle Brothers' brain is one for every
side; measure first). (3) Their planner's wall, if BESTIARY says yes. (4) The older lists in handoffs/COMBAT_THREE.md.

[bb Battle Brothers: Shieldwall on every shield but the buckler, 4 AP, the shield doubled for a turn]
[analog horror: the car door's window is taped over; through it the tape shows nothing but the door]

## 9. BUILD 12/4c - THE LINE SAYS IT IS DONE

The second tap on a self skill (SHIELD WALL, RECOVER, ADRENALINE, INDOMITABLE, RALLY) used it and left "Tap it again to use it." under it
(seen on the first still of the locked door). skillTap now says the line as done (selfSay(u, id, done), read before the use), or clears it
when the use ended his turn. Gate leg P1 holds it for the wall.

## 10. HIS AUTO AND THE RING RULE, MEASURED (the next job, nothing to build)

Scratch probe (headless, both sides on their brains, 24 fights on the suburb's laid boards, his four (a longsword L4, the new man with a
car door L2, a boar spear L3, a hand axe L2) against five thugs or two raiders and two thugs): his melee men walked 117 times; 5 ended on a
tile in two of their rings, and all 5 had a blow from it; none walked into two rings with nothing to hit. Theirs: 0 of 183 (the shield
holds, COMBAT 8). Won 16 of 24. READ: AUTO's best turn already prices every man who can hit the tile it ends on (dangerOn), which is
Battle Brothers' ring penalty in its own coin; a ring rule on his side would touch at most 5 in 117 walks, each a blow it chose. Not built.
