# COMBAT THIRTEEN: EACH MAN TO HIS JOB (rule 530, with 562(b)) -- research and cooked design, 12/6

VAMILY rule 530 (Paolo 12/6, the second time after rule 394: 'on auto, if my melee person has a gun in their bag, and my gun person
has a melee in their bag, they shouldn't use it... the melee guy should never pull out a weapon unless he's physically unable to get
there... I don't know why my melee guy would pull out a pistol if in one or two moves he can get someone with his weapon') and 562(b)
('If he has a crazy ass claymore, why is he still pulling out a pistol'). COMBAT TWELVE held this rule and died on a permission prompt
with nothing saved (the coordinator's note on handoffs/COMBAT.md, 20:35 UTC); COMBAT THIRTEEN takes it first, then rule 551
(records/BOHEMIA_COMBAT_THIRTEEN_THE_BIG_SWING_AND_HIS_LEVELS_12_6_26.md). Written before the build (rule 556).

## 1. Battle Brothers first (rule 499(h))

- THE BAG IS FOR THE PLAN, NOT THE COIN: Battle Brothers' two bag slots carry the spare (a second weapon, a shield, javelins); every
  swap costs AP, and Quick Hands makes one a turn free (bb_all/1613: 'Swapping any item in battle except for shields becomes a free
  action with no Action Point cost once every turn'). Its fighters are BUILT for a job: a two-hander's perks (Greatsword's Swing,
  Reach Advantage) are wasted in a dagger, a marksman's (Bullseye) in a sword. The player swaps for a reason: the throwing man draws
  his axe when they close, the polearm man his sword when he is surrounded.
- SOME GUNS CANNOT FIRE ENGAGED: the handgonne 'Can not be used while engaged in melee' (bb_all/0935). Ours lets a gun fire from the
  tile beside (rule 185, ours.gun_min_range 1), so a gunman almost never has to draw his blade; rule 187's bands are where a gun cannot
  fire.
- THEIR BRAIN (recalled, not read: the network refuses battlebrothersgame.com and the Legends repo is outside this session's reach):
  the enemy's switch-to-melee and switch-to-ranged behaviours swap only on a state change (engaged, or the ammunition gone), never on a
  per-turn coin. That is the shape of his rule: a role, not a coin.
- THE REAL WORLD: a soldier fights with the weapon he trained on; the sidearm is the last resort (out of ammunition, a stoppage, a man
  inside his reach), never the choice while his own weapon can do the job. The infantryman with a rifle does not draw his pistol to
  shoot a man he could rifle; the pikeman draws his sword only when the pike is useless.

## 2. Measured (before), main a4048577e

tools/bohemia_combat_thirteen_jobs_probe_12_6_26.js, 100 seeded AUTO fights on the probe's companies (YOU with the claymore and the
pistol in his bag; a club man carries a pistol, a pistol man a pipe, a rifleman a pistol, by ours.bag), every swap AUTO made for his
men, weighed against the rule at the moment it was made:
- 724 swaps in 100 fights.
- A MELEE MAN DREW A GUN 157 times; 156 of them with a man of theirs reachable with his own weapon within two of his walks.
- A GUNMAN DREW HIS MELEE 60 times; 57 of them with rounds in the pool and a man of theirs he could shoot from where he stood.
- 507 swaps back to his own weapon: the dance he sees, out and back.
- ROOT: rule 394's brain (__AUTO_KNOWS_ITS_MAN__, COMBAT 8) offers every bag weapon as an option each turn, priced by this turn's
  blows plus kit_next_turn of the difference; a pistol shot now looks worth more than a walk, and next turn the club looks worth more
  again. It is a coin, every turn, and the coin flips.

## 3. The cooked design (what he sees)

A man's JOB is what is in his hands when the fight starts (530(d): the crew screen's choice of hands is his order). On AUTO:
- THE MELEE MAN never takes his bag's gun while any man of theirs can be reached with his own weapon within TWO of his turns' walks
  (the fight's own walk map, two full turns of his walk, his armour's cap in it). He closes in (rule 394(a)'s walk) and swings. He
  draws the gun only when nobody can be reached at all (every way blocked, a man up a wall he cannot climb) or he cannot walk (the net,
  rooted). YOU with the claymore and the pistol: the claymore, every time someone is in two walks.
- THE GUNMAN keeps his gun while the company's pool has rounds for it and he has a shot or can step to one; he draws his bag's blade only
  when the pool is dry for it (rule 521), or a man of theirs stands beside him where his gun cannot fire (rule 187's bands).
- Back to his own weapon is always allowed (the coin prices it as before). The shield goes on as rule 394 says.
- What he sees: the club men walk in and swing, the gunmen keep shooting; no pistol out and pipe back in the same two turns.

## 4. The gate (530(e)), in gates/the_big_swing_gate.js

J1: over 100 AUTO fights of the probe's companies, ZERO melee-to-gun swaps while a man of theirs is reachable within two walks;
J2: ZERO gun-to-melee swaps with rounds and a shot; J3 (562(b)): the planted board (YOU, the claymore, the pistol in his bag, three of
theirs two walks off) walks and never draws; J4: a melee man netted (he cannot walk) with nobody in reach may still draw (the rule's
one door stays open); wins on the same fights no worse than before beyond chance.

[bb] Battle Brothers builds a man for a job and the bag carries the plan B; its own brain swaps on a state change, never a coin.
[analog horror] the pistol stays in the waistband; the claymore's long pale arc is the one weapon the tape follows.
