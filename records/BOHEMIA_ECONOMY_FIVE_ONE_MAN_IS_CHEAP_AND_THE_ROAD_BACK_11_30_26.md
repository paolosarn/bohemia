# ECONOMY FIVE: ONE MAN IS CHEAP, AND THE ROAD BACK (11/30/26)

The coordinator's round from his Battle Brothers playthrough (VAMILY rules 499 and 500; records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_
FROM_THE_TOP_11_30_26.md notes 2 and 7). Gates ONE MAN IS CHEAP (data 5/0, demo upright 3/0) and THE ROAD BACK (4/0, the gate rule 500
owed). VOTE card economy5-one-man-is-cheap-11-30.

## s1 HIS WORDS

Note 2: 'it's pretty chill. I don't really have to buy food or repair items or any really items right now because I'm a one-man...
all the battles I'm winning, that I'm just getting food.' Note 7, rule 500: 'it can be hard, but it doesn't have to be impossible
where I have to keep re-rolling my saves.'

## s2 (a) ONE MAN IS CHEAP

HOW BATTLE BROTHERS DOES IT: every upkeep is per man (food a man a day, wages a man, repairs a man's kit; bb_all/0828_Game
Mechanics.txt), so one man eats little and his wins cover him, and the pressure grows with the crew. There are no tolls.

MEASURED, every charge at nightfall (slices/BOHEMIA_CITY_WORLD.html onNightfall): the crew's bill (food 2 a man, wages a hired man:
per man, right); the lights he holds and a loan (his own choices, none at the start); and THE GROUND'S RENT, a battery a block of a gang's
ground he used that day by the tier's thirds (engine/bohemia_towns.js rentOn), THE SAME FOR ONE MAN AS FOR TWELVE. On the demo, the
Lone Wolf after a long walk over Caravans' ground: 'Caravans took 34 batteries for the ground we crossed today.' His food that night
came off the wagon. The rent was the one night cost that ignored the men, and it was seventeen times his food.

BUILT (the cause where it lives, rule 495): rentOn bills by heads (engine/bohemia_towns.js heads(men, full); the city page's pasted copy
line for line, the gate holds it): the tier's share of every block x his men over a full company (records/target/bb/nightly_bill.json
rent_heads.full, 12: Battle Brothers counts its twelve), never under one block, counts not prices (EVERYTHING COSTS ONE). The map hands the
heads at rentBillable, the one entry the bill and the preview share, so what he reads is what he pays. Realism: a checkpoint takes its
toll a head.

NUMBERS (34 blocks of a fortress, food 2 a man, the hired paid by engine/bohemia_wages.js):

| company | a night before | a night now |
|---|---:|---:|
| 1 man | 36 | 5 |
| 3 men | 40 | 15 |
| 6 men (3 hired) | 49 | 32 |
| 9 men (6 hired) | 58 | 50 |
| 12 men (9 hired) | 67 | 67 |

A lone man's night is 3 on a quiet walk, 5 after a long one; the cheapest one-skull killing job (30) feeds him 10 and 6 nights, the
median (40) 13 and 8. Battle Brothers' lone wolf is looser still (an early contract of a few hundred crowns against about twenty a day):
TUNING's call whether ours should be calmer (routed). On the demo: 'Caravans took 3 batteries for the ground we crossed today.'

## s3 (b) THE ROAD BACK (rule 500's owed gate)

gates/the_road_back_gate.js: the live fight (slices/BOHEMIA_FIGHT.html on AUTO, seeded, the tuning grid's engine) and the game's own
rules. A NEW CREW (three men) and THE LONE WOLF (one), each on the BARE purse (190 and 75), lose their first fight (a three-skull job
sized by the map's party math, grown until it loses); they wake in town as __THE_WIPE_WAKES_IN_TOWN__ rules (the dead dead, the down
TAKEN, the batteries kept); then what a player does: hire the post's cheapest (engine/bohemia_goodbros.js, a brawler at 15) when fewer
than three stand with him (the Lone Wolf alone first, hiring after two losses), get his men back (the one-star rescue), take a one-skull
killing job sized to him; the bill every night.

MEASURED, 24 seeds each (48): every first fight lost; EVERY ONE reaches a won, paid job without a reload, in 1 to 5 tries and at most 6
map days; the batteries never go under zero. The tight spot: a Lone Wolf on the bare purse who has to hire bottoms out at 11 batteries.
Hard, never impossible.

FOUND ON THE WAY: the sim's first player counted his taken men as standing with him and never hired; a real player goes to the post. The
game was right, the sim was wrong, and the sim now plays it as he would.

## s4 ROUTED

- TUNING: a lone man's slack (ours 6 to 13 nights a win, Battle Brothers' several times more); rent_heads.full.
- COMBAT (rule 500(c)): a losing fight always has a way out; the sim reads only AUTO's lost fights.
- JOBS 2: a fresh crew always sees a one-skull job it can win (the sim takes one sized by the party math; the board's floor is JOBS').
- JOBS 2 again: seven more new jobs (burn, envoy) were not seeded into the one table: seeded here. ARMORY 3's guard dog (hounds.json, 41) placed in the table (band gear_piece, owner ARMORY): 737 numbers in 20 files.
- RED NOT MINE: FACTION TOWNS crashes on '#daycardIn .dcgo' (the old day card, as on clean main).

## s5 CHECKED

ONE MAN IS CHEAP data 5/0, demo upright 3/0; THE ROAD BACK 4/0 (24 seeds a company, about 30 s; the suite runs 16); THE LEDGER STAYS
SMALL 10/0; the one table whole (736 numbers). Full suite unmeasured since PLUMBER's line.

[bb Battle Brothers' upkeep is all per man and it has no tolls: one man is cheap and the crew is the pressure. Ours bills even the gangs' ground by heads.]
[analog horror: a toll booth made of a shopping cart and a lawn chair, a man counting heads, not wheels.]
