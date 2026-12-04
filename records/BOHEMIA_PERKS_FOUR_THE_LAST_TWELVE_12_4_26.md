# PERKS 4, ROUND 1 (12/4/26): THE LAST TWELVE THAT WERE ONLY A NUMBER, EACH A JOB ON A MOVE THE FIGHT ALREADY HAS

VAMILY rule 509(e)(f); PERKS 4 is the building lane for the perk tree only (CHARACTER keeps the looks). PERKS 3's NEXT, in order:
(1) the 12 still only a number get a real job, Battle Brothers first from our library, every felt number in the one table;
(2) the implant perks wait on his D, E or F; (3) the LOOK waits (default Y); (4) CARGO POCKETS' two more bag slots. Rule 512: nothing
grows past the budgets. (2) and (3) are not touched.

HIS WORDS (12/3, on the tree card): 'lets try to see what sort of combination we can make. battle brothers has good pers too dont get
me wrong'. RULED 509(e): Battle Brothers' tree is the base; 'the 26 number-only perks each get a job'. PERKS 3 built fourteen of the
26 (two halves and twelve of ours); this round builds the last twelve. NO PERK THE LEVEL-UP OFFERS IS ONLY A NUMBER ANY MORE.

## 1. WHAT WAS BUILT, AND WHERE EACH LIVES (rule 495(e))

Battle Brothers' own half of each perk stays where it was read. Ours sits on top, each in the fight's owning function, each number its
own row in records/target/bb/ours.json (perk_*, and `dazed` for Battle Brothers' own status). One block of functions under THE PERKS
in slices/BOHEMIA_FIGHT.html's rules ('PERKS 4', after PERKS 3's 'OUR HALF OF EVERY PERK'); no patch block, no hook line (THE PATCH
LAYERS: FIGHT 28/456/0, the same as main).

| perk (ours / Battle Brothers') | Battle Brothers first (the library) | ours: the new thing it does | where | numbers (ours.json) |
|---|---|---|---|---|
| BUILT LIKE A DOOR / Colossus | +25% health (bb_all/0421); Knock Back 'except... rooted, immune, or blocked' (bb_all/1130); Indomitable, immune to knock back and grab (bb_all/1077) | NOBODY MOVES HIM: no shove, no KEEPS YOU OUT, no sweep's knock, no charge, no trample, no fling, no drag takes him off his tile; the page says STANDS | movable() (the one test all seven ask), pushes() where a landed blow would push | perk_built_like_a_door.immovable true |
| HEADHUNTER / Head Hunter | the next blow finds the head too (bb_all/0956, kept) | HE RINGS THE BELL: a head hit of his leaves the man DAZED, Battle Brothers' own status (bb_all/0514: -25% damage dealt, -25% initiative, -25% Fatigue, 2 turns) | daze() in apply on a head hit; dazedMult in hitDamage, curIni, rawFatMax; turnOver counts down; lasts() and SHAKES IT OFF hold it | dazed: turns 2, damage_pct -25, initiative_pct -25, max_fatigue_pct -25; perk_headhunter.dazes true |
| HARD HEAD / Steel Brow | head hits no extra damage (bb_all/1879, kept) | THE BELL DOES NOT RING: a head hit never dazes him (their riflemen and shotgunners carry HEADHUNTER, ours.perk_builds) | bellRings() (every daze asks it; machines and men immune to stun never ring either) | perk_hard_head.bell_never_rings true |
| LEAVES A MARK / Crippling Strikes | a third less damage to wound (bb_all/0457, kept) | HE PICKS THE LIMB: the wound he leaves fits the man: a man with a gun, a bow or a bottle loses the arm (the wound most off his aim), anyone else the leg (the wound that costs his walk most); none of that kind open, the roll | pickLimb() in injure() | perk_leaves_a_mark: shooter_takes ranged_skill_pct, walker_takes extra_ap_per_tile_moved |
| FINISHER / Executioner | +20% on the wounded (bb_all/0716, kept) | THE LINE SEES IT: his kill of a man already wounded makes every man of that side check his nerve once more (ripple's own death check, his own men untouched) | finish() in fall after ripple; ripple(..., hisOnly) | perk_finisher.extra_checks 1 |
| THREADS THE NEEDLE / Bullseye | a blocked line -50 not -75 (bb_all/0324, kept: 'only applies when the intended target has cover') | HE FINDS THE GAP: the cars, walls and sheds on the target's own tile count nothing against his shot (the shot's reasons say 'gap') | gapShare() in chanceWith | perk_threads_the_needle.cover_share 0 |
| CARRIES THE WEIGHT / Brawny | the armour a third lighter (bb_all/0285, kept) | HE PULLS HIM FREE: as his turn closes, a friend beside him in a net or under a beast's pin is hauled out, the moment a friend wakes a sleeper (Battle Brothers' Alp, 'woken by a friend') | pullFree() in turnOver | perk_carries_the_weight: beside_tiles 1, frees_per_turn 1 |
| NO QUIT / Relentless | half the tiredness off initiative, no Wait penalty (bb_all/1674, kept) | HE DIGS DEEP: once a turn the blow or shot he has no breath for, he takes anyway; his breath to its top and no further | winded() (ONE function now: it was written twice and the second silently replaced the first, so RECOVER's button and THE WINDED MAN ACTS ask the same test), spendBreath() in strike and sweep | perk_no_quit.blows_per_turn 1 |
| BLOOD UP / Killing Frenzy | +25% damage 2 turns after a kill (kept); AND 'the character attracts more attention from opponents' (bb_all/1118), NEVER READ until now; Berserk's 'slightly more' (bb_all/0232) with it | Battle Brothers' attention wired: their brain weighs him higher. Ours: THE PAIN WAITS: while his frenzy runs, a blow that hurts him makes him check no nerve | attention() in bestTarget; bloodUp() in apply | perk_blood_up: no_struck_check true, attention_mult 1.25, berserk_attention_mult 1.1 (the wiki gives no number; ours, TUNING's) |
| SLEDGE WORK / Hammer Mastery | Shatter +5 (kept); Destroy Armor's +33% still WAITS (COMBAT) | HE BREAKS THE GUARD: a sledge blow that lands ends the man's shield wall and his riposte guard (Battle Brothers' stun 'Removes Shieldwall, Spearwall, Riposte', bb_all/1893, without the stun) | sledgeBreaks() in apply; breakGuard() the one place a wall and a guard end (the big cat's drag calls it too) | perk_sledge_work.breaks_guard true |
| BOTTLE WORK / Throwing Mastery | +30% at two houses, +20% at three (bb_all/2003, kept) | HE LIGHTS THE RAG: hit or miss, the tile the man stood on burns 1 round (the fire pot's own burning ground: a man ending his turn there takes On Fire's 15 to 30); never under his own man; a sling's stone and a drone are no bottle | lightRag() in strike | perk_bottle_work: burn_rounds 1, not_bottles [staff_sling, nomad_sling, champ_throwing_2] |
| AXE WORK / Axe Mastery | Round Swing +5 (kept); Split Shield's +50% still WAITS on a shield that takes damage (COMBAT) | HE HOOKS THE DOOR: an axe blow that lands on a man with a car door drags it down: the door gives nothing and his wall ends until his next turn | hookDoor() in apply; shieldDef reads doorDown; beginTurn lifts it | perk_axe_work.hooks_door true |

THE STUDY'S ADDS THAT HAD NOTHING TO STAND ON, SAID: BUILT LIKE A DOOR's 'carry a downed friend off' (a man struck down has his fate
rolled the moment he falls); LEAVES A MARK's and HEADHUNTER's dial (the dial is SET ASIDE, rule 63a: the limb fits the man instead);
SLEDGE WORK's 'break a door or a fence' (the board's cover is drawn once and never breaks); AXE WORK's 'split a shield outright'
(shields take no damage; COMBAT's WAITS). Each got the real job its knack has on a move the fight already has.

THE ENEMY CARRIES THEM TOO (ours.perk_builds): the pipe men have BUILT LIKE A DOOR and HARD HEAD, the sledge men BUILT LIKE A DOOR,
SLEDGE WORK and BLOOD UP, the riflemen and shotgunners HEADHUNTER and THREADS THE NEEDLE, the bottle men BOTTLE WORK and THREADS THE
NEEDLE. So his men are dazed by their riflemen, lose their wall to their sledges, and burn where their bottles break.

ROOT FIXES ON THE WAY (rule 495(b)):
- seven push sites each asked the immune list on their own, five never asked Indomitable: now one movable().
- two functions named winded() in the fight; the later one silently replaced the earlier everywhere. Now one, with an optional skill.
- the drag's own copy of 'his wall and his guard end' is breakGuard().
- the fight's bag took R('ap.bag_slots') even for a man with Bags and Belts: it now takes bagSlots(c), the one count.
- AN OLD AUTO HOLE THIS BUILD EXPOSED (EVERY MAN ACTS ON AUTO M1 went red: 1 of 2,032 turns, 'airport r6 c11 Bundle of Throwing Axes
  @12,6 why unable_near'; main 0 of 2,079, because the new jobs change the dice and the fights run differently): his AUTO thrower
  with every axe thrown stood beside a man of theirs turn after turn. A bundle counts its throws in u.ammo, not u.rounds, so
  rule 478's dryGun never saw it empty and his fists never came up. dryGun now reads an empty bundle of his the same way (never the
  pistol's shot, which rides a thrown row and reloads; never a drone; theirs keep their own blade swap). M1 0 stood, 2,014 of 2,031.

ON HIS PHONE (perk_translation.json, draft): the twelve skins say both halves in one line (all 84 characters or fewer, THE PERKS FIT's
92); each row carries 'job' (our half alone) and 'job_by'. In the fight the page's feed gets a line and a pop for each (STANDS, DAZED,
THE ARM / THE LEG, FINISHES IT, PULLED FREE, DIGS DEEP, GUARD BROKEN, LIT, DOOR DOWN); the fight writes no words on the board (rule 67).
No icon changes rim: all twelve stay carried (gold), none became a button.

## 2. CARGO POCKETS (NEXT (4)): THE ROOT HALF BUILT, THE DRAWING ROUTED

Battle Brothers' Bags and Belts: 'Unlock two extra bag slots... Items placed in bags no longer give a penalty to Maximum Fatigue,
except for two-handed weapons' (bb_all/0170). The no-weight half was already read (bagFat, worn). The slots: engine/bohemia_roster.js
bagKeys(perks) is the one place a man's bag slot keys come from (rules.json ap.bag_slots, perks.json extra_bag_slots); company() hands
the fight that many, gearIds() reads every bag slot he has, and the fight's bagFor takes bagSlots(c). NOT DRAWN: the crew screen
draws bag1 and bag2 (BAG_GEAR); its upright camp layout places each slot in a fitted grid (four rows a side, 54 px each, measured to
fit the glass), so two more slots need UI's layout. ROUTED to UI (the crew screen's owner): draw C.bagKeys(m.perks) under him, add
bag3/bag4 to SLOT_NAME, gearOf and rolledIn; everything under it already reads them.

## 3. THE GATE: NO PERK OFFERED DOES NOTHING grows N8m to N8w (46/0)

On the real fight page at his phone's profile, every number read off ours.json: m BUILT LIKE A DOOR held, said STANDS, without it
pushed a house; n HEADHUNTER dazed 2, damage 40 -> 30, initiative -24, breath 35 -> 26, a body hit / HARD HEAD / no perk none,
SHAKES IT OFF 1; o LEAVES A MARK the shooter Broken Arm, on foot Broken Leg, the real injure() Broken Leg, no perk the roll;
p FINISHER theirs Wavering, his Steady, unwounded or no perk nothing (the nerve made a sure fail through the rules row, then put
back); q THREADS THE NEEDLE 51 -> 61 in cover (10 defence), the open 64 / 64; r CARRIES THE WEIGHT freed, farther or no perk not,
read in turnOver; s NO QUIT winded he swings (real strike), breath at its top, not twice, not without; t BLOOD UP plain and cold
Wavering, blood up Steady, attention 1 / 1.25 / 1.1, read in bestTarget; u SLEDGE WORK broke, a pipe or no perk not; v BOTTLE WORK
lit 1 round, a sling / his own man's tile / no perk not, read in strike; w AXE WORK 40 -> 0, lifted at his turn, a pipe or no perk
not. N9: sixteen of our halves said over the man.

## 4. THE CARD (VOTE: perks4-the-last-twelve-12-4, a stand-in: it shows, it asks nothing)

records/target/perks4_the_last_twelve_12_4/the_last_twelve.webp, one picture (rule 512; tools/bohemia_perks4_the_last_twelve_card_12_4_26.js,
which requires PERKS 3's card tool's look and word reader, now exported, never copied): the twelve rows (the icon as it ships, the
name, the new thing, his phone's line) and THE REAL FIGHT ON HIS PHONE: the suburb board at 390 x 844, his bottle man two houses from
a thug, then one bottle thrown and MISSED on purpose, and the ground under the thug burning anyway. The tool stages it on the real page
through FIGHT.strike and refuses to write the card if the bottle hit, the ground did not burn, or the page threw.

## 5. NOT BUILT, SAID

- The implant perks (D / E / F) and the tree's LOOK (X / Y / Z, default Y): his letters.
- CARGO POCKETS' two slots on the crew screen: UI's layout (s2).
- SEES IT COMING's man is still not DRAWN flat (ANIMATION / CHARACTER, PERKS 3's route stands); a dazed man and a hooked door are
  not drawn either (the pop and the feed say them).
- Split Shield's and Destroy Armor's Battle Brothers numbers still WAIT on presses the fight lacks (COMBAT); N6's WAITS stays 11.

[bb Battle Brothers' own moves gave the jobs: Knock Back's 'immune', the Dazed status, the stun's 'removes Shieldwall, Riposte', the
fire pot's burning ground, the Alp's 'woken by a friend', and Killing Frenzy's attention, which the wiki always had and we never read]
[analog horror: the bottle's rag is a strip of a bank's old lobby carpet; it burns blue for a second before it burns orange]
