# PERKS 2, ROUND 1 (12/3/26): NO PERK ON HIS PHONE DOES NOTHING ANY MORE, AND THE IMPLANT PERKS ON ONE CARD

VAMILY rule 509(e)(f). PERKS 2 is a BUILDING lane for the perk tree only (CHARACTER 7 keeps the looks).

HIS WORDS (12/3, answering the tree card perks-the-tree-12-2): 'lets try to see what sort of combination we can make. battle
brothers has good pers too dont get me wrong. but i feel like were also going to have cyberware shit going on so we can add a
perk or 2 to that type shit'.

RULED (509(e)): Battle Brothers' tree is the base (option A). Each implant brings a perk or two, earned by fitting the part,
grounded in what the real part does. (f): the combination is shown on a VOTE card before it is built; the base is built now.

## 1. WHAT WAS BROKEN, MEASURED, AND WHERE EACH CAUSE WAS (rule 495(e))

The study (records/BOHEMIA_PERKS_EVERY_PERK_CHANGES_HOW_YOU_PLAY_12_2_26.md s6) measured 4 of 51 perks offered on his phone that
did nothing. Building it found a fifth: DECOY, his own perk (Paolo 11/3, rule 367), was never offered at all.

| perk (ours / Battle Brothers') | what it did before | the cause | the fix, at the root |
|---|---|---|---|
| STREET SCHOOL / Student | nothing (read nowhere) | no code read 'student' | slices/BOHEMIA_FIGHT.html xpShare(): every share of a kill's experience reaching him through experience() is +20% while he is under level 11 (Battle Brothers' XP gain multiplier); engine/bohemia_roster.js levelUp(): one more perk point as he reaches 11, then the perk goes quiet |
| NATURAL / Gifted | nothing (read nowhere) | no code read 'gifted' | engine/bohemia_roster.js takePerk() -> ON_TAKE.gifted: one waiting raise, every stat at the top of its no-star roll (the wiki: 'maximum rolls but without talents'); he picks his four like any level; his level and points do not move. The crew screen names it (NATURAL: EVERY ROLL AT ITS BEST, PICK 4 TO RAISE) |
| SHAKES IT OFF / Resilient | nothing ('live when the fight has dazed and stunned') | the fight's bad effects with a count of turns were each set in their own place and none asked | slices/BOHEMIA_FIGHT.html lasts(): every setter asks it (the whip's bleeding, the tusk's gash, the needle's poison, the acid); with the perk, each lasts its row's one turn. A stun and a disarm already last one |
| LIGHT ON HIS FEET / Nimble | nothing ('waiting on the formula') | the wiki gives no curve ('lowered exponentially') | slices/BOHEMIA_FIGHT.html nimbleShare(), applied in hitDamage() to the health half of a blow before the armour's part (Battle Brothers' DamageReceivedRegularMult): min(1, 1 - 60/100 + max(0, weight - 15)^1.23 x 1/100). The weight is his body piece and helmet's own, Brawny NOT off (wornRaw(), split out of wornWeight(); the wiki: 'Brawny does not affect this perk') |
| DECOY (ours) | never offered | the level-up lists perk_translation.json's rows and DECOY had none (the fight had it since COMBAT 7) | the row is added (his name, his line). This is also why THE PERKS ARE LIVE was red on main since 11/10 ('50 of 51'): green 47/0, struck from the quarantine, the ratchet 380/302 -> 379/301 |
| CARGO POCKETS, QUICK HANDS | worked, but marked 'outside the fight' | a stale mark | marked live (the fight reads both) |

BATTLE BROTHERS FIRST (rule 499(h)), from our library (reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/1892_Student,
0838_Gifted, 1684_Resilient, 1424_Nimble): each is built as Battle Brothers has it, then nothing added. The one number the wiki
does not give is Nimble's curve: it is the one Battle Brothers players read out of the game's script and quote on Steam ('If
Fat > 15 then: 0.4 + (FAT penalty above 15)^1.23 x 0.01 else: = 40%', steamcommunity.com/app/365360/discussions, March 2021;
a reply there doubts 1.23 against 1.2, unverified). Trust 2 of 3, said in perks.json's nimble curve_source. Where it applies
(before the armour's part, on health only) is the same forum's (a November 2019 thread: 'Nimble is applied early in the formula
directly to the Regular Damage field').

WHAT HE FEELS, IN NUMBERS: LIGHT ON HIS FEET with nothing on: a 50 blow takes 20. In a 60-weight kit (plate): 50, the perk gives
nothing. Brawny changes neither. STREET SCHOOL: a 100 share of a kill reaches him as 120 under level 11, 100 at 11; a plain man
has 10 points at 11, a STREET SCHOOL man 11. NATURAL at level 3: hp +4, fatigue +4, resolve +4, initiative +5, melee +3, ranged
+4, melee defence +3, ranged defence +4 on offer; he takes four.

## 2. THE GATE: NO PERK OFFERED DOES NOTHING (gates/no_perk_offered_does_nothing_gate.js, in the suite)

N1 every perks.json row is on the list the level-up offers (51 of 51); N2 nothing offered is held or waiting; N3 every offered
perk is read by id in the fight's rules or the level-up's own module (50 by the fight, 1 by the level-up only: NATURAL); N4 the
engine (STREET SCHOOL's point, NATURAL's raise); N5 the fight on his phone's profile (SHAKES IT OFF 2,3 -> 1,1; LIGHT ON HIS FEET
50 -> 20 bare, 50 -> 50 in plate, Brawny no change; STREET SCHOOL 100/120/100 and the fifth reaching his xpGained, 6.80 against a
mate's 5.67; DECOY his button and the cutout stands). PLANT --plant: a row nobody reads turns N3 red. 12/0, planted red.

## 3. THE COMBINATION CARD (perks2-the-implant-perks-12-3)

Sheet: records/target/perks2_the_implant_perks_12_3/the_implant_perks.webp (tools/bohemia_perks2_the_implant_perks_card_12_3_26.js,
drawn with the 12/2 card tool's pieces). Four phones: THE PARTS on a man, then D, E, F. Nothing of it is built before his letter.

THE PARTS are rule 486's and ECONOMY THREE's (records/target/bb/implants.json): the microprocessor knee 1,500 AA, the powered
arm 1,200, the camera eye 4,000, the cochlear ear 700, the salvaged pacemaker 160. The brain chip is there as never_sold: 'a
story, never a shelf'; it brings no perk on any of the three ways.

EVERY PERK IS WHAT THE REAL PART DOES (draft words; COMBAT and TUNING own the rules and numbers once a way is picked):
| part | perk | the real thing under it | the catch (real) |
|---|---|---|---|
| THE KNEE | MARCHES ON IT: walking costs him no breath | a microprocessor knee sets its resistance every step (his rule's own example: 'never tires on the march') | 25 hours a charge: no night's rest, dead weight |
| THE KNEE | CAUGHT STUMBLE: nothing shoves him or knocks him down | it locks when it senses a stumble | |
| THE ARM | STEADY GRIP: a burst keeps its aim (the burst's recoil, ARMORY 3's) | motors hold a grip without a tired muscle (his rule's example: 'holds the heavy gun steady') | the hand opens slowly: a swap costs 1 AP more |
| THE ARM | WON'T LET GO: nobody takes his weapon (the whip's disarm) | a powered hand holds until it is told to open | |
| THE EYE | SEES THE FLASH: at night every man who fired shows to him | the retinal implant gives flashes and edges, never faces | never repaired; 1 in 3 goes dark in years (implants.json) |
| THE EAR | SWITCHED OFF: no taunt or shout reaches him, nor ON ME | the processor comes off and he hears nothing | a month to learn the sound |
| THE HEART | KEEPS TIME: struck down, his death roll is halved | keeps a failing heart in time (the ICD kind shocks a stopped one) | the one part that is no upgrade |

THE THREE WAYS (each says where they sit, how many, what each does):
- D, THE PART'S OWN BRANCH (LEADS, the default, the realistic one): fit the part and its perks are his, NO LEVEL POINT. Each
  wakes when the part has healed in and he has learned it (about 2 weeks for a limb, a month for the ear, two for the eye; a
  pacemaker at once). 7 perks (2 knee, 2 arm, 1 eye, 1 ear, 1 heart). Cyberpunk's Relic tree is earned outside the levels the
  same way: the SHAPE only (509(e)). Realism leads: a real prosthetic does its job the day it works, not after a level.
- E, ONE SLOT ON THE TREE: a row 8 with one slot; the part fills it with its one perk, paid with a level point. 5 perks, one at a
  time (two parts, still one slot).
- F, THE PART SHARPENS A PERK HE HAS: no new perk; each part makes one Battle Brothers perk he took do more (the knee + KNOWS THE
  BLOCK: rubble, stairs and slopes cost him a flat walk; the arm + RIFLE WORK; the eye + SEES IT COMING; the ear + NOTHING SCARES
  HIM; the heart + ALLEY CAT). 5 pairs.

## 4. NEXT (the queue, in order)

1. THE 26 THAT ARE ONLY A NUMBER (509(f)): STREET SCHOOL and NATURAL (the 2 KEEP) now do what they say. 24 left: 16 ADD and 8
   FOLD (study s6). Each: Battle Brothers' perk first from the library, the job built in the fight's owning function, its felt
   numbers in records/target/bb/ours.json (the one table, TUNING's), a leg in the gate. First: the ones whose mechanic the fight
   already has (BOW WORK quiet against the sleepers, CLEAVER WORK's bleed when he walks, MACHETE WORK against a miss, KEEPS YOU
   OUT's shove, AXE WORK's split); then the ones that need a new press (THE NAME THEY WHISPER's shout) or the dial (LEAVES A
   MARK, HEADHUNTER).
2. His letter on D/E/F, then build that way.
3. THE LOOK (X/Y/Z) waits on his letter; default Y; not built.
4. CARGO POCKETS: the fight gives +2 bag slots but the crew screen has two; its bag half works (a bag item weighs nothing).

[bb Battle Brothers' four quiet perks are built as it built them: Student's XP multiplier and its eleventh-level point, Gifted's
max-roll level-up without talents, Resilient's one-turn effects, Nimble's curve from the game's own script]
[analog horror: the parts are pre-collapse medical stock with the clinic's asset tags still on them; the knee logs every step to
a server that has not answered in years]
