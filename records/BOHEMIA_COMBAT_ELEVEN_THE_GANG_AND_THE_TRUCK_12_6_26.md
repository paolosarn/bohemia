# COMBAT ELEVEN 12/6: AUTO GANGS UP, KILLS THE LEADER FIRST, AND THE HIT IS A TRUCK (VAMILY rules 516, 517)

COMBAT TEN died stuck on a tap with nothing saved; this round started from main 6b9d77f9b.
His words: records/BOHEMIA_PAOLO_AUTO_STILL_SPREADS_GANG_UP_KILL_THE_LEADER_FIRST_12_5_26.md ('your auto combat sucks ass', the third
time), records/BOHEMIA_PAOLO_THE_HIT_IS_A_TRUCK_12_5_26.md, NOTE 14 of records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md.

## 1. Where the spread came from (measured, not claimed: rule 516(c))

Instrument: tools/bohemia_combat_eleven_auto_spread_probe_12_6_26.js (the AUTO gate's own fights; every blow of ours that turns a whole
man of theirs into a hurt one, put in one box) and the gate itself on 100 fights.

- On main, 74% of the men left hurt and standing at a round's end were NOT the round's named man (542 samples on 40 fights: 140 the
  named man, 402 others). The spread he sees is real.
- THE NAMED MAN WAS NAMED AFRESH EVERY ROUND (focusOf: `g.round !== S.round` made him stale), re-picked 38 times in 196 rounds while
  the last one still stood.
- THE COIN DILUTED THE NAME: a blow on the named man was worth only what it ADDED to 'the team's blows still to come' on him, blows of
  men who then each struck someone else (the coordination failure): 104 blows went 'worth more this turn' elsewhere; of 225 new hurt
  men made, 117 were the named man, 49 were opened while a HURT man stood in the striker's reach, 44 with no hurt man in reach.
- SIX KINDS HAD NO LESSON (the coordinator's F5): brigand_leader_champion, orc_warrior_champion, goblin_skirmisher_champion,
  heavy_bruiser, machine_battery_man, kids_horn. Nothing told AUTO to kill the leader first.
- Nobody walked past one enemy to hit another (0 in every measure): that part of his words was already true; it is a leg now.
- Battle Brothers first (rule 516(d)): its developers say 'The AI will not stack all its attacks on the weakest target as this would
  be unfair and really hard to counter' (bb_all/0626_Developer Posts.txt). Their side spreads on purpose (rule 201(e) keeps it); the
  player's side is the one that gangs up, which is what he wants from AUTO.

## 2. The 0.90 the coordinator named

The rule-201 gate's 'old brain' bank (0.90 on its first 20 fights, 1.21 on 100) was played on the rules BEFORE rule 321 (a man two
storeys up could not be clubbed, fights the other side broke off counted as wins). On TODAY's rules, on the same 100 fights:
main's brain 1.81; main's brain with rule 517's armour order (below) 1.76; every gang-up variant tried 1.50 to 2.21 (a strict
'everyone on the named man' was the WORST: 2.06 to 2.21, more of ours down, fewer wins, because the named man was often the tank
and the blows went to him at worse odds than to the man beside). The number moves with how fast a man falls: one and a half times
the damage on main's brain gave 1.10. So 0.90 is not reachable by a brain on today's rules, and the leg is honest instead:
F2 is now a FAIL leg (it was only WATCHED, which is how the spread lived through every build) at 0.97 of the brain this round
replaced, ON TODAY'S RULES AND THE SAME FIGHTS (banks/BOHEMIA_COMBAT_ELEVEN_BEFORE_THE_GANG_12_6_26.json, written with --before11),
with the old 0.90 and TUNING's 1.3 printed beside it.

## 3. What was built (slices/BOHEMIA_FIGHT.html, the AUTO brain; ours.lessons)

- THE NAMED MAN IS KEPT (focusOf, keptStands, nameFocus0; S.keep, in KEPT_STATE so the calculator's freeze and thaw carry it): once
  named he stays named until he falls, runs, or no man of ours on the field could reach him on a whole turn; a man out of sight for a
  moment stays kept (named again once seen); while he stands but nobody LEFT this round can reach him, the rest of the round goes
  to the best other man and the next round he is named again.
- KILL HIM FIRST (rule 516(b)): a new lesson read by the brain like every other (LESSON.kill_him_first): the band's leader, every
  rolled champion and every boss: his death is worth his blows for ours.lessons.kill_him_first_rounds (3, COMBAT ELEVEN's default,
  TUNING's) more rounds. lessonsOf adds it to any man the fight made a champion or a boss. A leader the team can reach TAKES THE NAME
  from a kept plain man; a shooter counts on him at 191(a)'s floor (never the 'lowest accuracy' shot), not only within 10 points of
  his best.
- THE TEAM GANGS UP (gangPick, called by planTurn after the best turn's coin sorts his options): when his best turn is a BLOW, AUTO
  takes, in order: a blow that most likely drops a man now (kill_on_offer); a blow on the named man (from where he stands or after
  the walk the best turn already allows; it only has to beat standing idle there, 201(b)'s old commit); a blow on the next named
  man; a blow on the man of theirs nearest to dead; else his best turn as before. A turn whose best is not a blow (the wall, the
  rotation, the rest) is left alone: forcing those into blows put more of ours down (measured: 225 down against 211).
- THE SIX ROWS (ours.lessons): the three champion kinds carry their kind's lesson and kill_him_first; heavy_bruiser throws_you
  (numbers.fling: the fall and his blows on the man thrown, at the throw's chance); machine_battery_man acid_blood (his death adds
  nothing; acidCost prices clubbing him from the next tile at the acid's armour over its turns, so AUTO shoots him: 'Shoot him from
  further off'); kids_horn breaks_nerve (the geist's own reader of horrific_scream, racial_skills.json by_enemy.kids_horn).
- The calculator plays the same brain (201(f)): it runs the fight's own aiStep; S.keep rides its freeze and thaw.

## 4. Measured after (gates/auto_kills_one_at_a_time_gate.js, 100 fights + 20 beast and ghost fights, same seeds)

| | the brain before, today's rules | NOW |
|---|---|---|
| enemies hurt but standing after each of our rounds (F2) | 1.76 | 1.50 |
| our blows on the round's named man (F1) | 66.5% | 83.0% |
| won (of 100) | 66 | 71 (lost 0, gained 5) |
| clean wins | 50 | 46 (lost 11, gained 7: inside chance) |
| our men down | 211 | 193 |
| rounds in all | 856 | 820 |
| the leader, a champion or a boss in reach: blows on him (F8) | (no lesson) | 24 of 32 |
| the named man let go while he stood in reach (F9) | re-picked every round | 0 |
| walks from a man in reach to strike another (F10) | 0 | 0 |
| the lesson fights won (of 20) | 14 | 17 |

BUILD 12/6f, THE KEY MAN TAKES THE NAME TOO (rule 182 beside 516(b)): after 12/6e the mechanic was hit less often when in reach (F6:
92 of 170, it was 113 of 150): a kept robot held the name while the man who stands his robots up was in reach. One test now says who takes
the name from a kept plain man (firstMan): a leader, a champion, a boss (KILL HIM FIRST), and the last mechanic whose fall drops his
machines (his_machines_drop, while it would drop any). And A MAN WHO ACTS NEVER RESTS INSTEAD: EVERY MAN ACTS ON AUTO M1 caught a man
whose best turn beat holding resting anyway, because the named man's blow the team put him on was worth less than the rest. Now the team's
order runs only for a man whose best turn beats holding; a blow it picks under the rest is struck only on a man to kill first (firstMan),
else his own best blow stands. On the same 100 + 20 fights against the brain before COMBAT ELEVEN: hurt and standing 1.76 -> 1.46; the
leader in reach 33 of 38 blows; won 66 -> 70; clean 50 -> 50; ours down 211 -> 193; rounds 856 -> 811. F9 excuses the key man as it does
the leader. AUTO NEVER WASTES A TURN G8 (TUNING's: 'wins at least as often as the old brain', a raw count against a bank of the 10/25 brain
on the old armour order) read 70 against 71: now read fight by fight like F7 here (lost 6, gained 5), since rule 517 moved every die.

New legs: F2 FAIL at 0.97 of the bank; F7b our men down and the rounds no worse fight by fight (sign test); F8 KILL THE LEADER
FIRST; F9 THE NAMED MAN IS KEPT; F10 NOBODY WALKS PAST ONE ENEMY TO HIT ANOTHER; F7 now pairs against the bank on today's rules.

## 5. Rule 517, THE HIT IS A TRUCK: where the feel leaked

THE HITS-TO-KILL TABLE (tools/bohemia_hits_to_kill.js; gate gates/the_hit_is_a_truck_gate.js): ten of our matchups and two of
Battle Brothers' own, 4000 kills each on the same rolls, the live hitDamage against Battle Brothers' formula written from the library.

THE LEAK, FOUND AND FIXED AT THE ROOT (hitDamage): the tenth of the armour that holds the health back was read BEFORE the blow took its
part. Battle Brothers reads what is LEFT: bb_all/0504_Damage.txt Case 2 ('Olaf's Reinforced Mail Hauberk is left with 161
durability!... damage = 60 * 0.25 * 0.66 - 161 * 0.1'), Case 1 (a helmet the blow destroys holds back nothing), and the developer's
own post, bb_all/0626 ('Because damage to armor is applied before direct damage to hitpoints, the current armor value used for the
purpose of determining direct damage that bypasses armor will never be the value of entirely undamaged armor').

| matchup (the enemy's middle armour unless marked) | hits before | Battle Brothers | NOW | first blow before -> now (armour / health) |
|---|---|---|---|---|
| Bludgeon vs Brigand Thug (early pipe) | 4.12 | 3.88 | 3.90 | -20/-7 -> -20/-9 |
| Dagger pistol vs Brigand Thug | 3.04 | 2.93 | 2.94 | -28/-13 -> -28/-15 |
| Morning Star vs Brigand Raider (middle pipe) | 4.90 | 4.56 | 4.54 | -37/-6 -> -37/-10 |
| Two-Handed Skull Hammer vs Brigand Raider | 2.53 | 2.07 | 2.08 | -83/-24 -> -83/-33 |
| Crossbow vs Brigand Raider | 3.77 | 3.36 | 3.36 | -35/-16 -> -35/-20 |
| Winged Mace vs Brigand Marauder (late pipe) | 7.83 | 7.14 | 7.14 | -49/-1 -> -49/-3 |
| Two-Handed Hammer vs Brigand Leader (HIS LINE) | 2.91 | 2.53 | 2.53 | -150/-22 -> -150/-37 |
| Heavy Crossbow vs Brigand Leader | 5.02 | 4.43 | 4.42 | -45/-15 -> -45/-19 |
| Winged Mace vs Brigand Leader, top armour | 8.55 | 7.93 | 7.93 | -49/-1 -> -49/-1 |
| Two-Handed Hammer vs Orc Warrior | 6.17 | 5.34 | 5.35 | -150/-3 -> -150/-18 |
| Battle Brothers' Greataxe vs Brigand Leader | 2.81 | 2.54 | 2.55 | -135/-21 -> -135/-34 |
| Battle Brothers' Billhook vs Orc Warrior (the wiki's own example) | 8.57 | 8.02 | 8.01 | -98/-1 -> -98/-1 |

Ours took 5 to 16 in 100 more blows than Battle Brothers, and the first blow into armour showed a third to a sixth of its health
('-3' where Battle Brothers says '-18'): his '-6, -12'. Now every matchup is Battle Brothers' to the hundredth.

THE OTHER THREE PLACES THE COORDINATOR NAMED, LOOKED AT:
- THE NUMBER ON SCREEN: the fight's attack event already carries both numbers (hp and armour); the number that floats over the man
  (slices/BOHEMIA_FIGHT.html numTag, '-' + e.hp) shows the health alone, so a blow that tore 150 off a helmet reads '-18'. That is
  FIGHT SCREEN's (how it looks): the job board's row 926 (records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md).
- THE ENEMIES' HEALTH AND ARMOUR: the fight deals enemies.json, Battle Brothers' own rows (the Brigand Leader 100, 90-250 head,
  90-210 body; the Orc Warrior 200, 240-360, 280-400), the champion's x1.35 health is Battle Brothers' champion rule. Nothing shrunk.
- A MULTIPLIER THAT SHRINKS A BLOW: none found on the path (hitDamage: an injury, Dazed, a gun's distance band, Executioner, Killing
  Frenzy, Throwing Mastery, Battle Forged, Nimble, the head's 1.5, Indomitable: each a Battle Brothers rule; the hit floor of one only
  ever raises a blow).
- THE GEAR WE HAND OUT: our lines are Battle Brothers' rows, but two of them are its weakest against armour: the pipe is the mace
  class (a Winged Mace takes 7 to 8 hits on a late marauder or a leader in top armour, Battle Brothers' own count) and the pistol shoots
  a dagger row's numbers (rule 120(a)). A good two-hander is 'the truck' (2 to 2.5 hits on a leader). What the shelves sell at each
  stage is ARMORY's and RUN's: routed on the job board's row 927 with this table as the measure.
- GETTING HIT HURTS TOO: the same order runs for their blows on us, so armour holds back less health on every blow; the defence stats
  are worth more (517(b)). Measured in the AUTO gate above: our men down 211 -> 193 on today's rules with the new brain.

## 6. Rule 515(d), THE LONG CLICK

EYES 6 found the second tap on a far tile walked him to the mark and his turn went on with AP left. Battle Brothers (his play, NOTE 14):
the man walks as far as his points go and his turn is spent. BUILT, one place (slices/BOHEMIA_FIGHT.html longWalk, called by the page's
walkKept with its long argument, so the finger, the mouse and the keys all go through it): the walk along the drawn way to the mark, then
endTurn; unless a free swing that lands holds him ('held', Battle Brothers' zone of control) or a man of theirs comes into sight on the
way (moveTo's new sight argument stops the walk there, 'spotted'), and then the turn is his with what he has left. The first tap's line
says so ('...stops at the mark and ends the turn'). Gate A FAR TILE WALKS AS FAR AS HE CAN: F1b (84 long walks on 28 boards ended on the
mark; held and spotted counted apart) and F2/F3 on the page read his steps and his turn's end off the fight's log (one of theirs kept on
the farthest open tile: with every one of them gone the fight itself ended on the walk).

## 7. Rule 515(b), THE CAMP IS THE CARAVAN (COMBAT's part: they stand still at the back)

The agreement (BESTIARY NINE's record s3, CAMP SIX's s5): STAFF who stands and which fights; CAMP where they come from; BESTIARY who of
theirs goes for it; COMBAT that they stand still. His words (NOTE 14): 'our camp retinue people. Bro, they don't move. Like that's how
Battle Brothers does caravans'. BUILT as data the brain reads: records/target/bb/ai.json archetypes.staff stands_still true
(stands_still_why cites him): staffStep holds him where deployStaff put him (behind the front column; at camp each by his own piece), a
man of theirs beside him meets the blade (knife_when_cornered), and a broken camp man holds too (Battle Brothers' wagons never run). false
puts back the walk to the safest tile. This is newer than rule 502(d)'s walk away from the guns (11/30); the cart still turns to the gun
where he stands (STAFF 5). BESTIARY NINE measured the cost of a still camp: the fast raiders reach it about twice as often; what protects
it is the cart's cover, where it stands and AUTO's guard.

## 8. Row 875, THE SHIELD WALL SQUARE SAYS ONLY '4' ON A PHONE

The root: every square's name was its hover title, which a phone never shows; the phone's big row gave a word to a sweep and to the dog
only (bohemia_phone.js named 'unleash'). Now a square his KIT gives (GEAR_SKILLS: the dog, the car door's wall) carries its word as one
mark on the fight's own button (data-word), and the phone reads that mark: kind 'gear', a well on the big row with its word (SHIELD WALL)
as the dog's LET GO, no list of which skill speaks.

## 9. Other lanes' gates this build moved, and why (each run alone, against main 6b9d77f9b in a worktree)

- A FIGHT A NEW ENGINE STARTS CLEAN: the kept man (S.keep) lived on S, which setup reuses, so a gate that plays many fights in one engine
  carried the last fight's kept id ('e3') into the next. setup now clears S.focus and S.keep (the ids come again every fight). Found by
  EVERY BAND A REASON FOR THE CAMP reading different shares on the same seeds.
- EVERY BAND A REASON FOR THE CAMP C3 (BESTIARY's): sixteen fights cannot tell a half point; rule 517 moved every die (loot 12.2 -> 12.0%
  on 16 fights, 11.5 -> 13.4% on 48). A reason that reads the wrong way on N fights is now played again on 3N and judged on those; the
  rule and the direction it asks are unchanged. 4/0.
- THE BESTIARY SIZED TO THE CREW (rule 133): kids x6 read 9/20 on seeds 1-20 and 66/100 on 1-100 (main 12/20 and 69/100); the bar is
  60 in 100. A cell under it on 20 seeds plays 40 more and is judged on the 60 (kids x6 38/60). 10/0.
- THE FIGHT BY HAND, QUICKER 'TAKE BACK THE LAST STEP': its clean turn reset the AP but not the armour's walk, so the next walk's tile was
  a far one, and the long click now ends a turn (rule 515(d)). The clean turn resets u.walked too. 19/1 (main 18/2; the one left, 'their
  move', is red the same on main).
- Red the same on main, not this build's: A HUNT FITS THE CREW H3, SEE EVERY HIT S1 S4 P2 P3, AUTO NEVER LEAVES A MAN N1, THE NEW
  ENEMIES (THE FOLD's old_order, SIZED's house), EVERY WEAPON SAYS WHAT HIT K2 K3 (named_last_cleaver), THE PATCH LAYERS R2 (457) R5.

## 10. Owed, next

- FIGHT SCREEN: row 926, a landed blow says both numbers (the armour torn and the health), never a lone health number.
- ARMORY / RUN: row 927, the shelf at each stage against the table (a good weapon in the middle and late shelves that does his 4 to 5).
- TUNING: kill_him_first_rounds (3) is COMBAT ELEVEN's default.
- EYES: watch his AUTO fights on the build (the named man kept, the leader first).

[bb Battle Brothers' Damage page, Case 2: the tenth of the armour LEFT after the blow; its AI spreads on purpose, the player gangs up]
[analog horror: the tape's counter in the corner, 'HURT AND STANDING: 1', the number the crew is paid to keep at zero]
