# PAOLO 12/5/26: AUTO STILL SPREADS. GANG UP ON ONE, KILL THE LEADER FIRST (VAMILY rule 516)

HIS WORDS (voice to text, kept as said; 'Malay only team' is 'melee-only team'):
'Yeah, and your auto combat still sucks like I don't see my team trying to like squish the other team one percent of the time like
you're spreading people apart you know like they're having them attack people in the walk to other people like I don't understand
the targeting bro like if I have a Malay only team bro they should be like trying to kill one person at a time collectively as much
as they can together, you know most likely, preferably you know, depending on how quickly they can get to the other person, but like
the strongest leader like bro, kill him before he has a chance to do lots of damage overtime right things like that like the auto
combat still not I don't know what research you've done for the auto combat but it's like far from perfect'

WHAT HE ASKED BEFORE (the same ask, a second time):
- Rule 201, 10/25 (records/BOHEMIA_PAOLO_AUTO_KILLS_ONE_AT_A_TIME_10_25_26.md): 'I don't see teammates working together to target one
  enemy... all the damage is spreading apart equally on all the opponents'.
- Rule 182 (AUTO KNOWS EVERY ENEMY'S LESSON), 176 (AUTO NEVER WASTES A TURN), 188 (EVERY MAN HAS A JOB EACH TURN), 70 ('AUTO IS FAR').

WHAT WAS BUILT FOR IT (COMBAT TWO, 10/25; records/BOHEMIA_COMBAT_TWO_AUTO_KILLS_ONE_AT_A_TIME_10_25_26.md; slices/BOHEMIA_FIGHT.html
'THE TEAM PICKS ONE'): once a round AUTO names one enemy, scored by the chance the team kills him before he acts again times what his
death is worth (his own blows, the machines that drop with him, the man of ours he is about to put down; Lanchester's square law:
a kill removes his damage every round after); every man then strikes where his blows buy most, so the team should pile on the named
man; a gate asked for 60 percent of our hits a round on him and at most 1.3 enemies hurt but standing.

WHAT HE SEES: the opposite. So either the brain is not what plays in the build he plays, or its sums let the men drift (a step costs
more than a blow buys, so each man hits whoever is nearest; the named man changes every round; a man walks past one enemy to reach
another). Nobody knows which until it is measured in his own fights. THE GATE PASSING WHILE HE SEES SPREAD IS THE FINDING.

THE COORDINATOR'S READ, FOR THE LANE (not a ruling):
1. Measure first, in the build he plays (the alpha's fight, his phone): 20 AUTO fights of a melee-only crew and 20 mixed; per round,
   how many enemies took a blow, the share of blows on the named man, how often the named man changes, every man who walked past an
   enemy, and every off-target blow with its reason.
2. Find the root. Then fix the brain, not the gate: a melee team closes on ONE man, the nearest-to-reach first, as many as can get
   there; a man already in a fight stays on his man only if leaving costs a free hit AND the named man is not two steps away.
3. THE LEADER FIRST: the enemy's champion, captain or strongest hitter is the named man whenever the team can reach him, because his
   blows over the rest of the fight are the biggest number on the board (this is rule 201(a)'s own score; if the score does not pick
   him, the score is wrong).
4. Battle Brothers first (rule 499(h)): read how its AI picks targets in the library before inventing.
5. The gate counts what he sees: blows spread per round, and the leader's rounds alive.

## 12/6, THE THIRD TIME: 'The combat killing me now i wish auto was better now that the game and fights more like battle brothers ur auto combat sucks ass'

MEASURED BY THE COORDINATOR, 12/6 02:40 UTC (main 1cb9bb806; node gates/auto_kills_one_at_a_time_gate.js --n 20 --jobs 4, the live
fight's rules, TUNING's 20 fights, AUTO on both sides, beside the brain before COMBAT 4 on the same seeds):
- F1 PASSES AND MEANS LITTLE: 70.9% of our blows land on the round's named man; but the named man is re-picked every round, and 95
  blows went elsewhere as 'out of reach'.
- F2, THE SPREAD HE SEES, IS WORSE THAN THE OLD BRAIN: 1.36 enemies hurt but standing after each of our rounds, against 0.90 for the
  brain before; TUNING's bar 1.3 NOT MET; the gate only WATCHES it, so it never failed a build.
- F5 FAILS: SIX KINDS HAVE NO LESSON, AMONG THEM THE LEADERS: brigand_leader_champion, orc_warrior_champion,
  goblin_skirmisher_champion, heavy_bruiser, machine_battery_man, kids_horn. AUTO has no reason to kill the leader first: his 516(b).
- F7 PASSES ON WINS, LOSES ON EVERYTHING HE FEELS: won 17 of 20 both ways, but clean wins 11 against 15, our men down 20 against 13,
  rounds 149 against 124: longer fights, more of ours hurt.
THE JOB, FOR THE NEXT COMBAT ROUND (it leads): F2 becomes a FAIL leg at or under the old brain's 0.90; a named man is KEPT until he
falls unless he goes out of every man's reach; every champion and leader gets its lesson (his damage over the fight); the hits-to-kill
table of rule 517 beside it; then EYES watches his fights.
