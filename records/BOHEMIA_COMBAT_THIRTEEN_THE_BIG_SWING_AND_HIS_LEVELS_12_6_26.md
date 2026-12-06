# COMBAT THIRTEEN: THE BIG SWING, THE FREE SWINGS, AND WHY YOU LEVELS SLOWER (research and cooked design, 12/6)

VAMILY rules 551 (with (g), his ask row 975), 562 (ask row 986), written before the build (rule 556). Rules 480, 482, 495, 499(h),
512, 516, 530 stand. Every number below is measured on main 1b34515c7 (before COMBAT TWELVE's rule-530 build lands) with
tools/bohemia_combat_thirteen_xp_probe_12_6_26.js: 120 seeded AUTO fights, the live fight's rules through the tuning bench
(tools/bohemia_tuning_auto_brain.js), a company of 4, 6 or 8 at level 5 (his screenshot's level), YOU first with a CLAYMORE (the
greatsword: Overhead Strike, Split, Swing) in his hands and a PISTOL in his bag, everyone else on the crew's own kit, five kinds
of enemy at 0.8 to 1.25 times the map's count.

## 1. Battle Brothers first (rule 499(h))

- THE SKILLS (bb_all/1908, 1848, 1713, 0908): Swing, 6 AP, 30 fatigue, 'hits up to 3 targets counterclockwise', -5% to hit;
  Split, 6 AP, 30 fatigue, 'hits 2 targets in a straight line', -5%; Round Swing (the greataxe), 6 AP, 35 fatigue, 'hits up to 6
  targets', -15%. The greatsword carries Overhead Strike, Split, Swing and Split Shield. Ours already plays these shapes on our
  squares (records/target/bb/weapon_shapes.json: Swing the struck man and the next two tiles of his ring, Split the man and the one
  straight behind, Round Swing all eight round him). One difference kept: Battle Brothers' Swing also cuts your own men in the arc;
  ours (shapeFoes) catches only the other side.
- THE FREE SWINGS (bb_all/0424 Combat Mechanics): 'Any unit trying to leave a tile under Zone of Control will suffer automatic
  strikes from the hostiles controlling the ZoC... If all strikes miss, the unit leaves the tile. If any strike hits, the attempt
  to leave the tile fails.' Ours is the same rule (moveTo: every man whose ring he leaves swings, one hit and he stays, the AP for
  the step spent). Footwork leaves without them; Rotation trades places out.
- HOW THEIR BRAIN WEIGHS IT (Battle Brothers' own enemy melee brain, ai_engage_melee, read in the Legends copy by COMBAT EIGHT,
  records/BOHEMIA_COMBAT_EIGHT_THE_SHIELD_HOLDS_12_1_26.md s1): a tile to fight from loses score for every extra opponent whose ring
  covers it (EngageMultipleOpponentsPenalty), and 'a man already in a ring weighs an engage elsewhere by 1 - the sum of the free
  swings' hit chances'. That second line is exactly his rule 551(g): the chance each free swing lands, summed, against the gain.
- THE FINDING THAT PROVES US WRONG (rule 6's one finding): Battle Brothers' own AI does NOT line up a swing. Its attack behaviours
  score a sweep from the tile the man already stands on (recalled, not read: battlebrothersgame.com and indiedb are refused by this
  box's network and the Legends repo is outside this session's GitHub reach, so the attack scripts themselves were not opened), and
  its engage behaviour PENALISES the tile beside more opponents, the very tile a greatsword wants. Its zweihander catches three
  'on accident', which is what Paolo sees in ours. A PLAYER sets the swing up: his own note 4 (rule 499(e)): 'get to the good tile
  then the swing that hits three'. So ours goes past their brain and plays it like the player he is: the claymore man walks to the
  tile that catches the most, and steps out of a ring for it only when the free swings' odds are good.
- THE REAL WORLD: the two-handed sword was the weapon for the crowd, not the duel. The Portuguese montante masters (Domingos Luis
  Godinho 1599; Diogo Gomes de Figueiredo, Memorial of the Practice of the Montante, 1651) teach its rules for fighting several men
  at once: keep them at the end of the blade, turn so the wide cut takes more than one, never step into the middle of them. The
  Landsknecht double-pay man carried it at the front of the formation for the same reason. What made the bad versions bad: an AI
  that walks into the middle of a crowd for the big swing eats the free swings and then everyone's blows next turn and dies; ours
  keeps the danger term (the hurt he takes on the tile he ends on, next round) inside the same coin, and the odds gate in front.

## 2. Measured (before)

THE BIG SWING (551(c)), by his TURNS (652 turns of YOU's over 120 fights; a turn is a walk and a swing, several of the fight's steps):
- His claymore struck 419 blows of choice; 86 were sweeps, 79 of them caught two or more. Two or more caught on 19% of his blows.
- A sweep catching two or more was on offer FROM WHERE HE STOOD on 41 turns: he took it on 24. Of the 17 he passed: 13 went to a
  single blow on the round's named man (gangPick, rule 516: the named man's blow comes before any other), 2 to the next named
  man, 1 to a kill on offer, 1 to his breath (a sweep is 30 fatigue).
- A better sweep (two or more, more than where he stood) was ONE WALK AWAY on 82 turns: 13 of them he was in a ring (a man of
  theirs beside him) and the brain never walks a man out of a ring (planTurn: 'a man in a ring of theirs does not walk out of it'),
  so 0 of 13; out of a ring he walked and swung on 54 of 69, the 15 left again mostly the named man's single blow.
- gangPick's 'on the named man' reads a sweep as on him only when its kill chance on him is over zero (gone[id] > 0), so a sweep
  that catches the named man but cannot drop him counts as off him.

WHY YOU LEVELS SLOWER (562(a)):
- THE FIGHT NEVER LEAVES HIM OUT. experience() hands the 80% to every fighter of his side on the board (the down and the dead
  included; never the staff or the dog), the 20% to the killer, and xpShare's Student is the only multiplier. YOU earned 178.6 a
  fight against 159.3 for each other man (kills 1.11 against 0.90): he is AHEAD on the average. But he is under the party's mean in
  67 of 120 fights (the median fight 0.91 of the mean) and last of all in 11: his experience is lumpy, because the 20% rides on
  kills and he made none in 50 of 120 fights (the others none in 301 of 600).
- HE GOES DOWN TWICE AS OFTEN: YOU down in 79 of 120 fights against 266 of 600 for the others (66% against 44%): the claymore man
  has no shield and stands in front; a down man keeps the party's 80% but makes no more kills. In the fights he stayed up he made
  241 against 220; down, 146 against 143.
- THE PISTOL: 19 of 652 turns in his hands, drawn 9 times, all 9 with a man of theirs within two of his walks. That is rule 530 in
  his own hands; COMBAT TWELVE is on it now and 562(b)'s case goes in my gate on top of its build.
- THE DOORS AFTER THE FIGHT, READ: the fight's word home carries each man's xpGained, kills and main flag (homeMessage), the shell
  keeps it (nfAfterKeep, bohemia.fight.after.v1), the Drill Sergeant scales it by each man's own level (xpDrill), the crew screen
  matches a row to a man by NAME (afterFight) and grants it (engine/bohemia_roster.js grant). Laid-up men are never benched
  (laid() is false since rule 234), YOU always stands inside the cap and before the staff (setup's 'YOU always stands'). No door
  drops his share.
- ONE DOOR GIVES THE WRONG MAN HIS NAME (found on the way, an XP leak the other way): the fight takes the FIRST row of the company it
  is handed as the main man (setup reads ours.crew[0], which is YOU, for row 0 and keeps row 0's own name only when it is the name he
  made). The crew screen's company() never says who the main man is. So any fight whose first man is not YOU fields that man as
  'YOU' (the main man who never dies) and his row comes home named YOU: the pit when YOU is not his first pick, and any door that
  reorders the line. His kills then climb YOU, and the man himself gets nothing. Root fix: the company says who the main man is
  (company() carries main), and the fight reads it instead of guessing by place.
- BATTLE BROTHERS' OWN MODIFIERS (bb_all/1165 Level and Experience): the 20/80 split, -15% flat, Student +20% to level 11, Bright
  +10%, Dumb -15%, backgrounds (Apprentice +10%, Mason +5%, Wildman -15%), Veteran's Lessons +35% for 3 battles, the small-squad cut.
  Ours reads the split, the flat cut and Student; a hire who took Student, or the man he sent to the training yard, climbs a fifth
  to a third faster than YOU on the same fights. That is the player's choice, and the crew screen's line names it.

## 3. The cooked design (what he sees, minute by minute)

A fight on AUTO, YOU with the claymore, three brigands coming in a loose line:
- Turn one he walks in, and where two of them stand side by side he stops on the tile that puts both inside the Swing's arc (not the
  tile in front of the named man alone) and swings: the log says 'YOU's swing caught 2 of 2'. This is how it already plays out of a
  ring 54 times in 69; it now also wins over the single blow on the named man (below).
- Turn two he is in a ring, one brigand on him, two more a step to his left. Before: he chops the one in front, every turn, to the
  end. Now AUTO does the math his words ask for: the brigand beside him gets a free swing if he steps (that brigand's own chance to
  hit him, the fight's hit chance: his melee skill against YOU's melee defence, the shield, the height), and every other man whose
  ring he leaves on the way. If the chance he walks clear is at least the floor (TUNING's row, 0.5 to start: 'a high percentage or
  decent one for them to not get hit') AND the coin (the swing's worth if he gets there, times the chance he does, less the free
  swings' expected hurt, plus what he is left with if he is held) beats swinging from where he stands, he steps and swings: a
  floating word over him, LINES UP, and the log 'YOU steps out to line up the swing (61% clear)'. With low defence against a good
  swordsman he stays and swings where he is.
- THE ORDER OF THE TEAM (rule 516 with 551(b)), for a man whose weapon sweeps: a kill on offer first; then a sweep that catches the
  named man and others (the best blow on the board); then a sweep that catches two or more; then the named man's single blow, the
  next named man, the man nearest to dead, as COMBAT ELEVEN built. A sweep is 'on' a man when its shape catches him, whatever its
  kill chance. Only a man whose weapon sweeps changes; a pipe or a gun plays exactly as before, so 516's gang-up holds.
- THE PISTOL STAYS IN THE BAG (562(b)): COMBAT TWELVE's rule 530 (a melee man never draws the bag's gun while any of theirs can be
  reached in two of his walks). My gate adds his exact case: YOU, the claymore in hand, the pistol in the bag, men two walks away: he
  walks and swings, never draws.
- THE LEVELS (562(a)): no door leaves him out; the name door is fixed at the root (the company says who the main man is). The crew
  screen's one line on why a man is behind goes to UI TEN (the crew screen is theirs): when a man's level trails the crew's
  median by a level or more, under his bar: 'FEWER KILLS: 2 IN HIS LAST 10 FIGHTS, THE CREW'S MOST 9' (the kills ride home in every
  fight's row already, bohemia.fight.after.v1 rows[].kills and the roster's tally), or 'DOWN EARLY: OUT OF 6 OF HIS LAST 10 FIGHTS'
  when downs are the bigger cause, or 'NO STREET SCHOOL' when the men ahead of him took Student. The words are draft:true.

## 4. The gate (551(e), 562(c))

Over many seeded AUTO fights of the probe's company (YOU with the claymore and the pistol), the brain before (main) against now:
- B1: his swings that catch two or more, of his blows of choice, far more often than before (at least 1.4 times main's share).
- B2: of the turns a two-or-more sweep was on offer from where he stood, he takes it on at least 85% (a kill on offer and his
  breath are the only reasons not to; each skip carries its reason).
- B3: the walks out of a ring for a swing: each one's predicted chance to be held (1 - pass) is kept; the held share over all of
  them is no more than the predicted mean plus the binomial 95% margin (the walks get hit no more than their odds said), and no
  walk is taken under the floor.
- B4: 562(b): no turn of YOU's with the claymore in his hand ends with the bag's pistol drawn while a man of theirs is within two of
  his walks; and the planted case (YOU, the claymore, the pistol, three men two walks away) walks and swings.
- B5: 562(c): YOU's experience a fight inside the party's spread (at least the 25th percentile of the other men's, over the fights).
- B6: rule 516's gang-up gate (gates/auto_kills_one_at_a_time_gate.js) green as it stands on the same tree.
- B7: the name door: a company handed with its main man second fields him as the main man under his own name, and the first man
  under his.

[bb] Battle Brothers' greatsword is a crowd weapon its own AI uses by accident; the player lines it up. Ours lines it up for him, and
leaves a ring for it only on the free swings' own odds (1 - their chances, Battle Brothers' engage weight). [analog horror] the
claymore's arc is the one moment the tape holds still: two men fold in one frame, and the word over him is typed, not shouted.

## 5. Built and measured after (BUILD 12/6zzzs, on top of rule 530's BUILD 12/6zzzr)

COMBAT TWELVE died with rule 530 unsaved; COMBAT THIRTEEN built 530 first (records/BOHEMIA_COMBAT_THIRTEEN_EACH_MAN_TO_HIS_JOB_12_6_26.md),
then this, in slices/BOHEMIA_FIGHT.html, block __THE_BIG_SWING__:
- blowsHere: a sweep's option carries the ids its shape catches (caught).
- gangPick (rule 516's order, 551(a)(b)): after a kill on offer, a sweep catching the named man and others; then a sweep catching
  ours.auto_big_swing.min_caught (2) or more beats a SINGLE BLOW on the named man (never the coin's own better turn that is not a blow:
  rule 394's swap and shield on a man four clubs surround); a sweep is 'on' a man when its shape catches him.
- planTurn, THE LINEUP (551(g)): a man in a ring whose weapon sweeps may step out to a tile his walk reaches where a sweep catches two
  or more and more than from where he stands, only when freeSwings (every man whose ring he leaves on the way, the fight's own hit
  chance on the tile he leaves, swung in turn until one lands, as moveTo rolls them) gives a chance to walk clear of
  walk_pass_floor (0.5) or more, scored by add() with that chance and the free swings' expected hurt, and taken by the team's order
  only over his best from where he stands. Emits 'lineup'; the feed says 'You step out to line up the big swing. 95% they miss the
  free hit.' (LINEUP_SAYS, draft).
- the walk in (hunt, no blow this turn): of tiles as near, the one where a sweep next turn catches more of them, approach_steps_per_extra
  (0.5) of a step a man past the first (lineupAt).
AFTER, the gate's 120 fights (the bank is the tree with rule 530, before this build): his blows catching two or more 77 of 411 (18.7%)
-> 90 of 414 (21.7%); the chances taken 75 of 133 (56%) -> 88 of 109 (81%); YOU 171.7 a fight against the others' 164.7 (won 65 -> 67).
The planted board (one man holding him, two side by side a step away): good odds, he steps out (95% clear) and the Swing reaches both;
bad odds (a strong man, his defence low), he stays and swings where he stands; 52 walks at a middling chance were held 21 times
against the odds' 17.2 +- 6.6. On the real page at both sizes: records/target/combat13/COMBAT13_THE_BIG_SWING_PHONE_12_6.webp and
_LAPTOP_12_6.webp (tools/bohemia_combat_thirteen_lineup_stills.js), before on the left, now on the right.
THE HONEST CEILING: only about a quarter of his turns ever have two men where one swing can reach them (109 to 133 of ~410); the
brain now takes 81% of those. 'Far more often' than that needs the fight to plan two turns ahead, which rule 516's gang-up (one man
at a time) pulls against; the next step, if he still sees single blows, is a two-turn set-up (the record's open question, TUNING's
walk_pass_floor and approach_steps_per_extra first).
Rule 516 held (AUTO KILLS ONE AT A TIME 12/0: hurt and standing 1.59, our men down 209 against 211, won 68 clean 50; 'the big swing'
named as the reason on 26 blows off the named man).
