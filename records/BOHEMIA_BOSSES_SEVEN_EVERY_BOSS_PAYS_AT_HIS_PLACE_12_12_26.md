# BOSSES SEVEN: EVERY BOSS PAYS AT HIS PLACE, NOTHING ON THE PHONE OR THE MAP (12/12/26)

VAMILY rule 568 (b), rule 599 (e), rule 611 (b), rule 343. Paolo 12/12, with a screenshot of the map's phone showing the boss's button
'COOK: HEAL YOUR MEN' (records/paolo_screens/BOHEMIA_PAOLO_YOUR_PLACE_AND_THE_BOSS_BUTTON_12_12_26.png): 'when we kill bosses, I don't
want their little bullshit action trophy like cook food, heal quicker on my phone either... You keep fucking shit up... every time I have
to clean one little thing, that's something you should already know.' Rule 568, 12/6: 'anytime I kill a mini boss, their benefits give it
to me for my settlement... I don't think I would want anything where it's some extra bullshit on the overworld map. Just have it go to my
settlement, bro, for real. Any bonuses, go to my settlement.'

Written before the build (rule 556). Words draft:true; every number is a shape TUNING owns.

## 1. MEASURED FIRST (the demo, a new game, his place planted, THE POT fallen the map's own way, phone upright)

Picture: records/target/bosses_seven/before_phone_portrait_1_map_phone.png. Off a town, the phone's band is a gold button
'COOK: HEAL YOUR MEN' with his pot on it (BohemiaBosses.verbHere() = {id: cook, button: 'COOK: HEAL YOUR MEN'}). At his place the pot
stands on lot 11; its sheet says 'HIS POT, from THE POT. It feeds one person who lives here, a battery off every night's bill.'
(before_phone_portrait_3_prize_sheet.png): the thing is home, the BENEFIT is a phone button on the map.

HOME BASE TEN's record (s7) said 'No boss's reward is a map effect.' It was wrong: it counted the hoards and the prize pieces and missed
the 23 VERBS, which are all phone buttons used on map blocks, and the after-fall rewards the map hands out at stops. Every one, from
slices/bohemia_bosses.js and records/target/bb/boss_act_one.json:

THE 23 VERBS: each a button on the phone's band (slices/bohemia_phone.js, the .vb button, __THE_BOSS_VERB_ON_THE_PHONE__), lit where it
works on the map, used on a block, the block marked on the map with a plate, the change played on the map, the number rising off his men:
COOK (POT), OPEN (TAP), PURIFY (FILTER), BURN, SURVEY, CLIMB, PICK (LOCKSMITH), BLOW (CHARGE), WELD (MACHINIST), PRESS (PLATE), FIX
(TOOTH), LOOK (LENS), FADE (BARBER), MARK (INK), TRACK (DOGS), TREAT (WARD), CATCH (CISTERN), SMELT (SMITH), DELIVER (MIDWIFE), SOW
(SOIL), SEED, CULTURE (VAT), CHILL (COLD). Her after card said 'press COOK on your phone' and TAKE IT flew his pot onto that button.

THE AFTER-FALL MAP REWARDS (bonuses that live on the overworld map):
- THE TAP: his pipe becomes a line of mains for OPEN (a map verb spot).
- THE FILTER: his dropped robots are wrecks on the map; stepping on one strips +tape.
- THE BURN: his drums 'burn for you': at night, 2 blocks round each, you see like in the day (a map sight buff).
- THE SURVEYOR: his side is lifted out of the fog for good and chain lines run to every town (a map reveal and map routes).
- THE CLIMB: the people he kept stand at the foot of his towers; you walk onto each to take her home.
- THE MACHINIST: his swept road is 40% faster than the ground round it, for good (a map travel buff).
- THE WARD: in his reach the blood comes back twice as fast (a map heal zone).
- THE CISTERN, THE SOIL, THE SEED, THE VAT, THE COLD: a stop on one of his tanks, fairways, beds, feed tanks or reefers picks FOOD.
- THE SMITH: a stop on one of his anvils mends the company's armour whole.
- THE MIDWIFE: houses on the map where a birth is coming, brought through by DELIVER.
- THE SEED's verb plants plots on map blocks that pay food every day.
- THE POT's till (30) and THE TOOTH's refund are paid straight into the purse on the map.

THE WORLD REACTING (kept: the boss's own menace ending, not a bonus): THE POT's checkpoints shoved to the kerb, THE LOCKSMITH's gates
cut, THE CHARGE's mines dug up, THE MACHINIST's nails swept (the road back to plain ground), THE PLATE's wagon parked, THE TOOTH's
collectors gone, THE LENS's haze lifted, THE BARBER's line painted over, THE INK's gates open, THE DOGS' runs empty, every place's after
picture. Rule 568 (b): 'the world may still react in words and in the leaders' web, but the bonus is in his place.'

## 2. HOW THE BEST DID IT (the departments he named)

- BATTLE BROTHERS (the company, rule 6 of the reference law): its retinue (bb_all/1940 to 1975, records/target/bb/retinue.json) is the
  closest thing to what he asked. The Cook, the Blacksmith, the Surgeon, the Scout: each a person in the camp, NONE of them a button.
  'Hitpoints regenerate faster', 'repairs gear faster with fewer tools', 'injuries heal a day faster': passive, always on, read off a
  card. Our engine already reads three of them (engine/bohemia_condition.js: cook_hp_per_hour, blacksmith_repair_mult,
  surgeon_injury_days). Battle Brothers' legendary places pay in named gear and crowns, never in a power you trigger.
- VALHEIM (the world's shape and progression, rule 243): a boss pays two ways. Its drop unlocks building at your base (Eikthyr's antlers
  make the pickaxe, the Elder's key opens the swamp, Bonemass's wishbone): our half, and HOME BASE's unlocks already copy it (rule 497).
  Its trophy hung on the stones gives a FORSAKEN POWER you trigger with a key on a cooldown: exactly the 'action trophy' he refused. We
  take the base half and drop the power.
- STARDEW VALLEY (your own settlement that changes because of you, rule 343): the Community Center's bundles change the farm for good
  (the greenhouse, the minecarts, the bridge). Nothing to press; you walk home and it is different.

THE FINDING THAT PROVES US WRONG: we copied Valheim's Forsaken power 23 times. Battle Brothers, the game he named for the company, gives
its camp's people ZERO buttons, and Valheim's own players treat the power as the weak half of a boss.

## 3. THE DESIGN (what he sees)

ONE LAW: a beaten boss sends his thing or his person HOME. It stands at his place (a piece on a lot, or a person living there), and its
help is PASSIVE, in one of four shapes, read off the thing's sheet at his place:
- REST: while the company is at his place (camped there or inside its screen), once a game day: the crew heals there faster, wounds close,
  armour is mended. Battle Brothers' Cook and Surgeon, at home.
- DAY: every morning his place puts goods by into the company's supplies, the way his own buildings already do (HOME BASE's morning).
- MADE: every few days a thing made at his place goes into the bag.
- WATCH: his lookout sees further.

| # | boss | goes home as | at his place (passive, no button) |
|---|------|--------------|-----------------------------------|
| 1 | THE POT | HIS POT, your kitchen | REST: resting here the crew eats hot and heals twice as fast |
| 2 | THE TAP | HIS WRENCH, your main | DAY: +1 food and water, +1 battery (the neighbours pay for jugs) |
| 3 | THE FILTER | HIS FILTER, your purifier | REST: resting here every fresh wound closes a day sooner, each day |
| 4 | THE BURN | HIS FUEL | DAY: +1 battery (his fuel runs your generator) |
| 5 | THE SURVEYOR | HIS MAP | WATCH: your lookout sees 4 blocks further |
| 6 | THE CLIMB | HIS HOOK, and the people he kept move straight in | DAY: +1 battery (your people strip the dead floors) |
| 7 | THE LOCKSMITH | HIS PICK SET | DAY: +1 tape (the lockers round your place) |
| 8 | THE CHARGE | HIS POWDER | DAY: +1 tape (scrap blown loose by your gate) |
| 9 | THE MACHINIST | HIS PIPE GUN | MADE: a pipe gun every 3 days, into the bag |
| 10 | THE PLATE | HIS MALLET | MADE: a pressed plate every 3 days, into the bag |
| 11 | THE TOOTH | HIS FORCEPS | REST: resting here, the worst wound comes out once a day |
| 12 | THE LENS | HIS SPYGLASS | WATCH: your lookout sees 6 blocks further |
| 13 | THE BARBER | HIS RAZOR | REST: resting here, a fade once a day: +25 clout for a battery |
| 14 | THE INK | HIS NEEDLES | REST: resting here, one man a day takes the mark: +50 clout, once a man |
| 15 | THE DOGS | HIS DOG | DAY: +1 food (the dog hunts round your place) |
| 16 | THE WARD | THE NURSE moves in | REST: resting here she sees every man once a day (health back, fresh wounds treated; it takes medicine) |
| 17 | THE CISTERN | THE KEEPER moves in | DAY: +2 food and water (rain off your roofs) |
| 18 | THE SMITH | THE APPRENTICE moves in | DAY: +3 tape; REST: resting here, every piece of armour mended whole once a day |
| 19 | THE MIDWIFE | THE MIDWIFE moves in | MADE: every 5 days a birth at your place, +25 clout (it counts for the milestone, rule 510(d)) |
| 20 | THE SOIL | THE GREENKEEPER moves in | DAY: +3 food |
| 21 | THE SEED | THE LIBRARIAN moves in | DAY: +2 food |
| 22 | THE VAT | THE TECH moves in | DAY: +4 food |
| 23 | THE COLD | THE ENGINEER moves in | REST: resting here, every cut of meat in the stash back on ice once a day (two days more, never past three) |

The after-fall MAP rewards fold in: the ward's heal zone into the nurse, the tanks', fairways', beds', feed tanks' and reefers' food into
the keeper, greenkeeper, librarian, tech and engineer, the anvils into the apprentice, THE CLIMB's people walk home by themselves, THE
POT's till and THE TOOTH's refund wait at his gate as a hoard (HOME BASE TEN's door, BohemiaHomeMap.hoard), THE SURVEYOR's map hangs on
his lookout (no fog lifted, no lines drawn), THE BURN's drums go out for everybody (no night sight), THE MACHINIST's road is plain ground,
THE FILTER's wrecks are wrecks.

WHAT HE SEES: her after card says where it went and what it does there ('HIS POT IS YOURS: IT STANDS AT YOUR PLACE. Your kitchen now:
resting at your place, the crew eats hot and heals twice as fast.'); TAKE IT flies the pot into the phone's YOUR PLACE door, never onto a
button. On the phone and the map: nothing new, ever. At his place: the piece on its lot, its sheet saying what it does; a person living
there says it from her own mouth; the mayor's desk has one line, FROM THE BOSSES, the day's goods and what resting there does; resting
there, one line on the feed when it did something.

## 4. THE GATE

EVERY BOSS PAYS AT HIS PLACE (gates/every_boss_pays_at_his_place_gate.js): no boss control on the phone or the map (the phone has no
boss button and reads no verb; the bosses' file hands out no verb, no band, no use; no row carries a button); every one of the 23 has a
home benefit the engine pays, its line on the thing at his place; no after-fall map reward is left (no stop picks food, no wreck strips,
no night sight, no fast road, no heal zone, no fog lifted, no till into the purse with a place planted); on the demo upright, THE POT,
THE TAP and THE FILTER fallen: the phone shows no boss button anywhere, his place holds the three, a morning pays their goods, resting
there heals twice as fast. Planted fails for each leg.

## 5. ROUTED

- HOME BASE: the bosses' persons stand among his people (CAM 3); when the twelve lots are full a prize is kept in the hall: its help
  still pays (the engine reads the beaten verbs, not the lot), and the desk line names it.
- TUNING: every number in the home blocks (records/target/bb/boss_act_one.json verb.home) is a first shape from the verb's own numbers.
- PHONE ONE: the phone's band loses the boss button; YOUR PLACE stays theirs.

[bb Battle Brothers' Cook never asks you to press anything: she is at the fire and the men heal faster]
[analog horror: the pot is on your stove now, still black from his kitchen, and somebody has written THE POT on its lid in grease pencil]
