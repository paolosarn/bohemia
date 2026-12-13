# PRICES ONE: EVERY BATTLE BROTHERS PRICE, SIDE BY SIDE WITH OURS (12/13/26)

VAMILY rule 628 (ask row 1103). RESEARCH ONLY: nothing in the game changed. Brief: records/BOHEMIA_GROK_BRIEF_EVERY_PRICE_SIDE_BY_SIDE_12_12_26.md
(Grok never answered; PRICES ONE did it).

His words (Paolo 12/12): "compare the price of everything in Battle Brothers to their currency compared to ours, because I know we were not
putting it off, and I know we have so much more to implement in terms of pricing and stuff, and all the pricing and shit is fucked up. It
doesn't make us feel like we're scrounging and scavenging and scrounging just to survive, but just get a price of everything on Battle
Brothers and understand that when we start implementing some shit when it comes to prices across everything, then it will be similar to
that shit."

## THE ANSWER IN FOUR LINES (for him, eighth grade)

1. The THINGS are priced right. Every gun, armour, helmet, shield, medicine, tape, trade good, follower, start purse, temple and training
   price is Battle Brothers' own number divided by ten, almost to the battery.
2. The MONEY COMING IN is wrong. A job pays about twice what Battle Brothers pays, and the door starts every game on the richest
   setting (every job half again). (Fame was paying 4.5 times at the top; ENDGAME ONE moved it to Battle Brothers' own 2.7 this round.)
3. The biggest gap is TIME. In Battle Brothers one job takes about four days, so its pay has to cover four days of wages and food.
   When we played ours, the crew finished about one and a half jobs every day, and the three starting men eat from the wagon and are
   never paid. So the bill is tiny next to the pay.
4. We PLAYED the demo for 20 game days the careful way. Our crew of three went from 290 to 7,393 batteries. Battle Brothers' same
   crew ends at about 404. That is eighteen times richer, and from day 5 we could buy the best armour in the shop for every man.
   That is why it never feels like scrounging.

## 0. HOW TO READ EVERY ROW

Every row has four numbers. **BB crowns**: Battle Brothers' own price, from the wiki page in the repo's copy
(reference/library/grok/wiki/PAGES_ALL.tar.gz, through the extracts the lanes already pulled: records/target/bb/weapons.json, armor.json,
backgrounds.json, retinue.json, hounds.json, origins.json, price_table.json, contract_terms.json). **Target**: those crowns at TEN TO ONE
(records/target/bb/price_table.json conversion, rule 74: ten crowns a battery, never under one for a thing you buy; a cost per day keeps its
decimals). **Ours live**: what the game charges or pays TODAY, derived from the same files and the same arithmetic the game runs (the shop's
priceOf, engine/bohemia_stall_prices.js gearBuy and buyShown, engine/bohemia_wages.js, the hall's formula x BOHEMIA_HALL_PRICE.json easier,
the nightly bill, the clinic's clinicPrice, the bar's roundPrice), never typed by hand. **Gap**: live minus target. A row is OFF when
|live - target| > 25% of the target + half a battery (the half battery is whole-battery rounding; a share or a multiplier has no slack).

The place every price is read at: a medium town (Battle Brothers x1.02, ours tier town x1.02), no attached places working, neutral
standing, no situation. Both games stack the SAME multipliers on top (Battle Brothers' Game Guide, bb_all/0827, which ours copied in
records/target/bb/stall_prices.json): a small place x0.95, medium x1.02, large x1.10, +3% for each attached place it keeps working; the
weaponsmith and the armorer (our gun shop and armour shop) +25% over the market (bb_all/1763). So where the worth matches, every shop price
matches.

All 796 rows, with their sources: records/target/bb/price_compare.json. The full per-item tables are the appendix at the bottom.

## 1. EVERY PRICE, SIDE BY SIDE (the groups; every item is in the appendix)

| what | Battle Brothers | ten to one | ours, live now | gap |
|---|---|---|---|---|
| **Weapons**, 126 Battle Brothers rows (base and DLCs; named and legendary left out), 53 on our shelves | Knife 30 to Masterwork Bow 3,500 (on our shelves: Knife 30 to Greatsword, Noble Sword, Heavy Crossbow 3,200) | 3 to 350 | 3 to 320, the same | **0 on all 53** |
| at a town's gun shop (Battle Brothers' weaponsmith, x1.02 x1.25) | e.g. a 1,000 crown weapon is 1,275 | 128 | 128 | 0 |
| **Our own weapons** (ARMORY's 105: zip gun, guns, drones, whips), 61 on shelves | twin = the mean of the two Battle Brothers rows each one fights like | | | **14 OFF, all on purpose or named** |
| guns and drones priced in real working days (records/target/bb/gun_street.json: dollars / $243 a day x 4 AA) | M4 guard carbine: Crossbow/Boondock Bow mean 500 | 50 | 140 | +180% |
| | night-sight AR: Light Crossbow/Composite Bow 350 | 35 | 110 | +214% |
| | scout drone: Crude Javelins/Spiked Bolas 175 | 18 | 60 | +233% |
| the shotgun family (gun_street.json HELD: its twin is the Handgonne, Battle Brothers' only firearm, an end-game piece) | double shotgun: Handgonne/Hunting Bow 1,800 | 180 | 40 | -78% |
| | pipe shotgun: Handgonne/Short Bow 1,600 | 160 | 9 | -94% |
| the whips (no reason written anywhere: a finding) | extension cord, live wire, rodeo bullwhip: Battle Whip/Thorned Whip 425 | 43 | 18, 62, 98 | -58% to +128% |
| a beat-up piece | Battle Brothers: priced by the durability left (bb_all/1763) | twin x 0.55 | x 0.55 (armory.json worn) | 0 where the clean one is 0 |
| **Body armour**, 78 Battle Brothers rows, 17 on our shelves | Sackcloth 20 to Coat of Plates 7,000 (on our shelves: Sackcloth 20 to Heavy Lamellar 5,000) | 2 to 500 | the same | **0 on all 17** |
| 16 rows TUNING 2 lowered (rule 370(3) 'price is power': a worse piece never costs more than a better one), none on a shelf but one helmet | e.g. Ancient Plate Harness 2,800 | 280 | 160 | -43% (never sold) |
| **Helmets**, 87 rows, 25 on shelves | Mouthpiece 15 to Decorated Full Helm 4,000 | 2 to 400 | the same; Kettle Hat with Closed Mail 200 for 220 | 0 (one at -9%) |
| **Shields**, 19 rows, 4 on shelves | Buckler 45 to Kraken Shield 1,200 | 5 to 120 | the same | 0 |
| **Our own armour** (ARMORY: 35 body, 33 helmets, 12 shields; 43 of them champions' named pieces, never on a shelf) | twin mean | | the same within a battery | 0 |
| **Food**, a man's day (2 units of a 25-unit stack, bb_all/1608) | Ground Grains 50 a stack = 4 a man-day; Bread 65 = 5.2; Smoked Ham 95 = 7.6; Wine 110 = 8.8; Masterfully Cured Rations 150 = 12 | 0.40 to 1.20 (bread 0.52) | **2 a man a night** (nightly_bill.json; the stall's 2) | **+67% to +400% (bread +285%)** |
| the same food, PER FIGHT (Battle Brothers about one fight a map day; ours about 5.2 by rule 264(g)'s trips, 2.55 on the measured walk) | bread 5.2 a man a fight | 0.52 | 2 / 5.2 = 0.38 to 2 / 2.55 = 0.78 | -27% to +50% |
| **Medical Supplies**, one point (a wound's day) | 200 for 20 = 10 (bb_all/2018) | 1 | 1 (a dose) | 0 |
| **Tools and Supplies**, one point (mends 15 durability) | 200 for 20 = 10 | 1 | 1 (a roll of tape) | 0 |
| **Ammunition**, one point (an arrow, a bolt; a handgonne shot is 2, a throwing weapon 3) | 100 for 50 = 2 | 0.20 | 1 for 6 rounds = 0.17 | -15% |
| **Trade goods**, 12 (Peat Bricks 100 ... Uncut Gems 520, bb_all/2018) | 100 to 520 | 10 to 52 | 10 to 52 (charcoal ... pawnshop gold, each names its twin) | **0 on all 12** |
| **Wardog** (bb_all/1033: worth 200; the kennel sells at 0.75) | 153 at a medium town's kennel | 15 | **31** (the Guard Dog: worth 41 in working days x 0.75 x 1.02) | +107% (ECONOMY NINE kept it by realism, 12/6) |
| Warhound 250, Wardog Armor 50 (bb_all/2175; bb_all/1033 says 200), Heavy Wardog Armor 150 | | 25, 5, 15 | not in our game | no twin |
| **Retinue**, 18 followers (each follower's page) | Cook, Minstrel 2,000 ... Agent, Bounty Hunter 4,000 | 200 to 400 | 200 to 390 | 0; seven are 10 under (290 for 300, 390 for 400: ECONOMY THREE, two kinds of battery on a button) |
| **Hiring**, level 1 at the post (base 30 to 150 + 1.25 x his kit + 500 x (level - 1)^1.5, bb_all/0827) | militia 405 to 525; farmhand 205 to 325; messenger, brawler 93 to 213; thief 149 to 269; butcher 255 to 375 | 9 to 53 | **four fifths**: militia 32 to 42, farmhand 16 to 26 | **-20% on every man** (BOHEMIA_HALL_PRICE.json easier 0.8, TUNING rule 117: start easier than Battle Brothers) |
| the rare man at a big town's post (rare_recruits.json, level 2, before his kit) | hedge knight 650, swordmaster 900 | 65, 90 | 52, 72 | -20% |
| **Wages**, 77 backgrounds, a day (base 3 to 35, x1.1 a level to 11) | farmhand, militia, thief 10; sellsword, hedge knight 35; level 11 x2.59 | 1 to 3.5; level 11 up to 9.1 | 1 to 4; level 11 up to 9 | 0 to rounding; beggar and cripple 1 for 0.3 (the floor) |
| who is paid | every man, even the founders | | **the founding crew is never paid** (wages.js: 'three of you and nothing owed') | a New Crew's three cost 0 a day in wages against Battle Brothers' 46 crowns |
| **Contracts**: get it back (Return Item: type 400 x random 0.9-1.1 x skulls^1.3 x renown x1.35 to x2.7, bb_all/0827 'How much do they pay?') | 1 skull 352, 2 skulls 544, 3 skulls 790 (unknown company) | 35, 54, 79 | **57, 101, 143** (our get-it-back jobs x1.5 FULL SHELVES) | **+62% to +86%** |
| the same at the top of fame | 705, 1,087, 1,580 | 70, 109, 158 | **154, 271, 385** (x2.7 CLOUT: renown.json, ENDGAME ONE 12/13; it was x4.5, 257 to 641) | **+118% to +149%** |
| a board job, the middle one, day one | the developers: 'a bandit contract will pay around 400-600' (bb_all/0626); the wiki's worked contract 610 + 10 a head = 760 (bb_all/0441) | 40 to 60 | 96 (job_pay.json middle 64 x1.5) | +140% |
| the fame multiplier, a company nobody knows | x1.35 from day one (bb_all/0827: 'cannot be lower than 1.35') | 1.35 | **x1**, a ramp to x1.35 at 720 | -26% (ours LOWER) |
| the fame multiplier at the top | x2.7 (4,256 renown) | 2.7 | x2.7 (ENDGAME ONE 12/13, Battle Brothers' own curve; x4.5 until this round) | 0 |
| the easiest economy over the posted pay | x1.0 (each harder step pays 10% less, bb_all/0828) | 1.0 | **x1.5** (the door opens on FULL SHELVES) | +50% |
| **Start purse**, 15 origins x high/medium/low funds (origins.json from each origin's page) | A New Company 2,900 / 2,400 / 1,900 | 290 / 240 / 190 | 290 / 240 / 190 (FULL / THIN / BARE) | **0 on all 45**; the door opens on FULL = Battle Brothers' HIGH funds |
| **Tavern**: a drink for the patrons buys a rumour (bb_all/1931: '20 x buying price multiplicator') | 20 x 1.02 = 20 | 2 | **a battery a man** (3 men 3, 12 men 12; one round buys the rumour and the morale) | +50% (3 men) to +500% (12 men) |
| **Temple**: treat a wound (20 x the town x the days left x (1 + 0.2 a level), bb_all/1936) | 3 days, level 1: 61; 7 days, level 5: 257 | 6, 26 | 6, 25 (the clinic copies the formula) | 0 |
| **Training Hall**, Veteran's Lessons (bb_all/1763) | 253 at level 1, 1,106 at level 10 | 25, 111 | 25, 111 (the town yard) | 0 |
| **Harbor**: a company of 12 to the next port (bb_all/1763: 'a few hundred crowns') | about 300 | 30 | 12 (the boat: one a man per 40 blocks) | -60% |
| **A shop pays for your gear** | about 15% of its worth (expert 13.6% a village to 17.7% a city; veteran about 1 in 6.67, bb_all/1244) | 0.15 | **1/7 = 0.14** (SELL_CUT) | 0 |
| **The stall pays for your supplies** | **nothing** for tools, medicine or ammo; food only (bb_all/1244, bb_all/2150) | 0 | **half** of what it charges (stall_prices.json sell_share, his rule 242) | OFF |
| **Repair at the smith** | 'a costly price, heavily depends on the item's worth' (bb_all/1763; no formula on the page) | | twice the tape it takes (stall_prices.json mend) | no number to compare |
| **The daily cost of 6 men** (3 founders + 3 hired at level 1: wages + 2 units of bread a man) | 107 a day (wages 66, food 31) | 10.7 | **15 a night** (12 food + 3 wages) | +40% a day; per fight 2.9 to 5.9 against 10.7 (ours 5.2 or 2.55 fights a day) |
| **12 men** (+ 9 hired at level 3) | 218 (wages 155, food 62) | 21.8 | **33** (24 + 9) | +51% a day; per fight 6.3 to 12.9 against 21.8: **-41% to -71%** |
| **20 men** (+ 17 hired at level 5) | 399 (wages 295, food 104) | 39.9 | **57** (40 + 17) | +43% a day; per fight 11 to 22 against 40: **-44% to -73%** |
| a player's own mid-game report | 'my brothers cost about 450 per day' (a Steam thread, search excerpt only) | 45 | | |

THE PATTERN. Ours copied Battle Brothers' catalogue exactly (gear, supplies, trade, followers, starts, temple, training) and then made four
choices of its own that all point the same way: food dearer a day (2 a man where bread is 0.52) but the founders free, hires 20% cheaper,
jobs paying about twice (and, until ENDGAME ONE this round, fame paying 4.5 times at the top instead of 2.7).

## 2. THE SCROUNGE CURVE: THE FIRST 20 DAYS

THE CAREFUL PLAN, THE SAME ON BOTH SIDES (written before the walk, never tuned to its answer): A New Company of three on the start the
door deals (our FULL SHELVES = Battle Brothers' HIGH funds, 290 batteries = 2,900 crowns), no hires, every fight won, food bought when
under three nights, the best-paying job of two skulls or fewer (Battle Brothers' careful start: plain get-it-back work, rule 499(h)).

OURS IS MEASURED: tools/bohemia_prices_one_the_scrounge_walk.js played the baked demo (DEMO - BUILD 12/13x, main 6ba3c692c) on a phone
held upright, headless, 20 nights, 45 real minutes: the pad at 4x, real touches in the towns (the stall, the board, Take it, LEAVE), the
phone's GO and its board of the valley's best-paid jobs to choose where to walk, every road card and job talk answered with its first lit
choice, every fight won (every man of theirs falls, then the fight's own end), LOOT ALL and LEAVE. 89 town visits, 39 jobs taken, 37
paid, 2 dropped (a hunt and an escort the walk could not finish), 65 fights. Four of the 39 were three-skull jobs that the walk's read of
the town board let through (it reads the skulls on the phone's board, not on the town's): offered at 116, 545, 674 and 349. The purse's
own ledger (engine/bohemia_purse.js) says where every battery came from: records/target/prices_one_12_13/scrounge_walk.json.

BATTLE BROTHERS' IS A MODEL from its own rates (this box cannot run Battle Brothers; every rate and its page is in the comment above
bbModel in tools/bohemia_prices_one_price_compare.js): 46 crowns of wages a day (three companions, base 14, level 2), 2 units of bread
a man a day at 2.65, a get-it-back contract every four days (352 at one skull, then 544 at two: the renown floor x1.35 holds all 20
days), one fight a day selling about 110 crowns of loot (THE ONE ESTIMATE: three tier-one pieces at the Game Guide's 'a Hatchet... 37'),
and a won fight's wear (9.1 tools, 1.5 medicine, 10 bolts) restocked every fourth day.

THE PURSE AT EACH NIGHTFALL (day N = the morning after night N - 1):

| day | Battle Brothers (model), crowns | at ten to one | ours, measured (purse at nightfall) | ours less a real fight's wear | our jobs done | our fights | ours over Battle Brothers |
|---|---|---|---|---|---|---|---|
| 1 (the door) | 2900 | 290 | 290 | 290 | 0 | 0 | 1x |
| 2 | 2964 | 296 | 816 | 736 | 3 | 5 | 2.8x |
| 3 | 3028 | 303 | 1375 | 1215 | 7 | 10 | 4.5x |
| 4 | 3091 | 309 | 1832 | 1576 | 10 | 16 | 5.9x |
| 5 | 3229 | 323 | 2078 | 1742 | 12 | 21 | 6.4x |
| 6 | 3293 | 329 | 2441 | 2057 | 14 | 24 | 7.4x |
| 7 | 3356 | 336 | 2593 | 2193 | 16 | 25 | 7.7x |
| 8 | 3420 | 342 | 2967 | 2503 | 19 | 29 | 8.7x |
| 9 | 3216 | 322 | 2920 | 2424 | 19 | 31 | 9.1x |
| 10 | 3280 | 328 | 3083 | 2587 | 20 | 31 | 9.4x |
| 11 | 3343 | 334 | 3063 | 2535 | 20 | 33 | 9.2x |
| 12 | 3407 | 341 | 3341 | 2733 | 23 | 38 | 9.8x |
| 13 | 3475 | 348 | 3986 | 3330 | 25 | 41 | 11.5x |
| 14 | 3539 | 354 | 3969 | 3297 | 25 | 42 | 11.2x |
| 15 | 3603 | 360 | 4674 | 3922 | 27 | 47 | 13x |
| 16 | 3667 | 367 | 5250 | 4450 | 30 | 50 | 14.3x |
| 17 | 3613 | 361 | 5537 | 4657 | 31 | 55 | 15.3x |
| 18 | 3677 | 368 | 6204 | 5260 | 32 | 59 | 16.9x |
| 19 | 3740 | 374 | 6421 | 5445 | 34 | 61 | 17.2x |
| 20 | 3804 | 380 | 7053 | 6045 | 36 | 63 | 18.6x |
| 21 | 4041 | 404 | 7393 | 6353 | 37 | 65 | 18.3x |

WHERE OURS IS TOO RICH, IN NUMBERS:
- **Twenty nights: +7,103 batteries against Battle Brothers' +114** (1,141 crowns). By day 21 ours holds 7,393, Battle Brothers' 404:
  **18.3 times**. Less every real fight's wear the walk never paid (16 a fight for three men: 9 tape, 6 in rounds, 1 dose; 65 fights,
  1,040), still **6,353, 15.7 times**. Without the four three-skull jobs that slipped through (1,684 offered), still about 14 times.
- **The money in: 382 a day against Battle Brothers' 23** (2,336 crowns of contracts + 2,200 of loot over 20 days). Our 37 jobs paid
  7,649: **171 a job in the middle** (29 to 674), against a get-it-back contract's 35 to 54 at ten to one; and **1.85 jobs a day against
  0.25** (a contract every four days). Per fight: 118 against 23.
- **The money out: 27 a day** (food 302, rent on gang ground 244, the nightly bill 0), against Battle Brothers' about 17 a day at ten to
  one (wages 4.6, food 1.4, the wear about 11). The founders are never paid (0 against 46 crowns a day), and the wagon fed the crew
  every night, so the nightly bill took nothing in 20 nights.
- **The purse never went under its start.** Battle Brothers' three men end day 20 able to put one Leather Scale Armor (140) on each
  man; ours could put the dearest body armour the armour shop stocks (Heavy Lamellar, 285, 638 each) on every man from DAY 5 on:

| day | Battle Brothers: the best body armour for every man, five days of the bill kept | ours, the same |
|---|---|---|
| 1 | 290: Mail Shirt (130) at 83 | 290: Mail Shirt (130) at 83 |
| 5 | 323: Mail Shirt (130) at 83 | 2078: Heavy Lamellar Armor (285) at 638 |
| 10 | 328: Mail Shirt (130) at 83 | 3083: Heavy Lamellar Armor (285) at 638 |
| 20 | 380: Leather Scale Armor (140) at 102 | 7053: Heavy Lamellar Armor (285) at 638 |

WHERE OURS IS TOO POOR (dearer than Battle Brothers), IN NUMBERS, all small against the money in:
- **Food at the stall: 6.3 a man's night as bought** (48 nights for 302; 2.0 to 12.0 a night: the town's size, its need and the day's
  shelf climbing as it empties, engine/bohemia_stall_prices.js theDay), against the bill's listed 2 and Battle Brothers' bread 0.52.
- **Rent on gang ground: 244** (114 small bills, ECONOMY FIVE's heads rule). Battle Brothers has no rent.
- **Loot: 0.** The walk's 65 won fights paid nothing off the bodies into the purse and SELL THE JUNK never found a piece to sell;
  Battle Brothers' early money is mostly loot (its own guide: 'looting equipment and valuables is actually where the money is at',
  bb_all/0834). Whether that is the walk (what LOOT ALL took) or the game is NOT settled here: a finding for the next walk.
- **The fame multiplier at the start: x1 against Battle Brothers' x1.35** (renown.json pay_mult, a ramp to x1.35 at 720).

WHEN IT EASES. Battle Brothers' three men never ease in 20 days on these rates: +57 crowns a day. Every fight's wear costs about a
third of a contract and there are about four fights to each contract, so the wear eats about what the contracts pay; days 8 and 16 dip
with the restock. Ours never pinches: by the second morning the crew holds 2.8 times its start.
Battle Brothers on MEDIUM funds (2,400) ends day 20 at about 354 at ten to one; ours on THIN SHELVES (240) is not walked here.

TWO MORE RUNS, KEPT, BOTH AGREE:
- records/target/prices_one_12_13/scrounge_walk_run_c_the_old_fame_line.json: the same walk on main 03e643f12 (BUILD 12/13k), before
  ENDGAME ONE put fame on Battle Brothers' curve this round: 290 to **7,882** in 20 nights, 33 jobs paying 8,178 (192 in the middle),
  51 fights. The new curve made almost no difference in the first 20 days.
- records/target/prices_one_12_13/scrounge_walk_run_a_nearest_towns.json: the plan walking only to the nearest towns (before the walk
  read the phone's board): 290, 523, 644, 1,718, 2,208 by night 4, then flat at about 2,400 for six days while the four nearest boards
  stayed empty. The boards near you run dry; the valley's do not.
(Two more runs stopped on the walk's own faults, a job's talk card it could not answer and a hunt whose kills a forced win never counted;
both fixed before the measured walks.)

## 3. WHAT MAKES SCROUNGING FEEL LIKE SCROUNGING (Battle Brothers' four price rules, and whether we have each)

1. **The bill never stops, and a job takes days.** Battle Brothers pays every man at noon and feeds every man every day, and the clock runs
   on the map whether he works or not; a contract is 3 to 5 days there and back, so one job's pay has to cover four days of the bill
   (rule 264(f)). **Ours: HALF.** The bill is there (nightfall, food and the hired men's pay), but the walk finished 1.85 jobs a day,
   the founders are never paid, the wagon fed them every night, and our clock stands still in a town (TUNING 3: 0 minutes in 6 s
   standing still): the measured walk paid 0 batteries of nightly bill in 20 nights (its food was bought at the stall, 302).
2. **Loot sells for a sixth, and supplies never sell back.** A shop pays about 15% of a piece's worth (bb_all/1244), so the dead men's
   gear is worth little, and tools, medicine and ammo can never be turned back into money: what you buy is gone. **Ours: HALF.** Gear
   sells at 1/7 (the same), but the stall buys back his food, meds, rounds and tape at HALF (his rule 242), so a full wagon is a bank.
3. **Every fight costs you to keep what you have.** Tools to mend (a point per 15 durability), medicine every day a man is hurt, ammo for
   every shot; a weapon worn to nothing breaks for good. Money goes into staying where you are, not getting richer. **Ours: YES.** Tape,
   meds and rounds are priced one to one with Battle Brothers' (section 1) and every round fired is one off the pool (rule 521). But at
   171 a job in the middle (the walk), a fight's wear (about 16 for three men: 9 tape, 6 in rounds, 1 dose) is a tenth of what a job
   pays; in Battle Brothers a fight's wear (about 126 crowns: 91 tools, 15 medicine, 20 ammo) is a third of a contract's 352, and there
   are about four fights to a contract.
4. **The pay is small against the bill, and it grows slowly.** A start contract (352 for a one-skull get-it-back) is about six days of a
   three-man company's wages and food (62 a day), and fame only doubles it at the very top. **Ours: NO.** On the walk a job paid 29 to
   674, 171 in the middle, and a three-man crew's night costs 6 (nothing while the wagon has food): one job in the middle is 28 nights
   of the bill; and fame lifts it to x2.7 (x4.5 until this round).

Two smaller ones: **food spoils** (Battle Brothers' provisions last 7 to 16 days, bb_all/1608; ours: the meat spoils, the wagon's food and
water does not) and **the start is plain** (small jobs until the name grows; ours: YES, rule 499(h)).

## 4. ROUTED (research only: nothing here is built; TUNING owns every number when it moves, rule 628)

- **TUNING** (the one table): the scrounge levers in the order they matter, each with its Battle Brothers number beside it:
  (a) the pay against the time: our jobs pay for hours and fights (job_pay.json margin 1, per_fight 26) while a day holds about five of
  them; Battle Brothers' contract pays for days. Either fewer jobs a day (the board's refill, the distances: TUNING 3's round of the
  towns) or less a job. (b) The door's FULL SHELVES x1.5 on every job (Battle Brothers' easiest is x1.0). (c) CLOUT: DONE at the top by
  ENDGAME ONE this round (x2.7, Battle Brothers' own curve); what is left is the start (ours x1, Battle Brothers x1.35 from day one,
  bb_all/0827), which makes ours POORER at the start, the one lever pointing the other way. (d) The stall buying supplies back at half (Battle Brothers 0;
  his rule 242 decided it, so it is his to re-weigh). (e) The founders' free wage (Battle Brothers pays every man). (f) The hall at four
  fifths (rule 117).
- **ECONOMY**: the whips (extension cord, live wire, rodeo bullwhip) are 18 to 98 against a twin of 43 with no reason written; the
  shotgun family is already on gun_street.json's HELD list.
- **ARMORY / BESTIARY**: the Warhound (250), Wardog Armor (50) and Heavy Wardog Armor (150) have no twin yet (hounds.json armored_later).
- **WORDS**: nothing.
- **EVERY LATER PRICE CHANGE**: read records/target/bb/price_compare.json first, run `node tools/bohemia_prices_one_price_compare.js`
  after, and the gate EVERY PRICE SIDE BY SIDE lists what moved and what is off.

## 5. THE DATA FILE AND THE GATE

- records/target/bb/price_compare.json: 796 rows (126 Battle Brothers weapons, 105 of ours, 78 + 35 body armour, 87 + 33 helmets,
  19 + 12 shields, 17 provisions, 3 supplies, 12 trade goods, 4 dogs, 18 followers, 26 hires, 154 wages, 10 contract rows, 45 start purses,
  2 tavern, 2 temple, 2 training, 1 harbor, 2 sell-back, 3 upkeep); each with its Battle Brothers crowns and page, the ten-to-one target,
  our live number and where it lives, the gap, and OFF. Plus the scrounge curve (both sides) and the summary by group. draft:true; the
  game reads nothing in it.
- tools/bohemia_prices_one_price_compare.js writes it; tools/bohemia_prices_one_the_scrounge_walk.js plays the demo for the curve
  (records/target/prices_one_12_13/scrounge_walk.json).
- gates/every_price_side_by_side_gate.js, in the suite as EVERY PRICE SIDE BY SIDE: R1 the file (rows, the ten-to-one rule, a source on
  every row), R2 every live price OFF its target by more than 25% (re-derived from the live files at that moment), R3 every price that
  MOVED since the file was written. IT REPORTS, IT NEVER FAILS (rule 628(c)). On this commit: === EVERY PRICE SIDE BY SIDE: REPORT ONLY, 796 rows, 48 off target, 0 moved (it never fails) === (48: 16 food, 14 of our own
  weapons, 9 contract rows, 3 upkeep, 2 wages at the floor, the dog, the tavern round, the harbor, the stall buying supplies back).

## 6. WHAT I COULD NOT REACH, SAID PLAINLY

- The web: battlebrothers.fandom.com and steamcommunity.com are refused by this box's network (HTTP 403 at the proxy; the fetch agent got
  the same), so every Battle Brothers number is the repo's own copy of the wiki (2,255 pages) plus search-result excerpts. Players' guides
  for the first 20 days could not be read.
- Contract type values: the wiki gives only 'return item' 400 and 'find artifact' 2,000 (bb_all/0827); every other type's value is in
  the game's scripts, which are not on this box. The developers' '400-600 for a bandit contract' and the worked 760 are the cross-checks.
- The tavern's round for the company: the page says it 'scales with the number of men' and gives no number; only the patrons' drink
  (20 x the town) is priced.
- Battle Brothers' side of the scrounge curve is a MODEL from its own rates, not a played save (this box cannot run Battle Brothers).
  Its one estimate, the loot a fight sells for (110), is marked as one.
- Our side forces every fight to a win (the gates' own way), so it is the richest a careful crew can be, not the average. The wear a
  real fight costs is subtracted beside it, plainly marked.

[bb prices: Battle Brothers' catalogue is ours already, at ten to one; what makes it scrounge is not a price on a shelf, it is that a
contract takes four days of the bill and loot sells for a sixth]
[analog horror: a company that is never short is a company with nothing to lose; the dread is the night the wagon is empty]

## APPENDIX: EVERY ROW

### weapon (126)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Knife | 30 | 3 | 3 | 0 |  |
| Dagger | 180 | 18 | 18 | 0 |  |
| Notched Blade (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Rondel Dagger | 400 | 40 | 40 | 0 |  |
| Qatal Dagger (not on a shelf) | 1000 | 100 | 100 | 0 |  |
| Estoc (not on a shelf) | 2600 | 260 | 260 | 0 |  |
| Broken Ancient Sword (not on a shelf) | 200 | 20 | 20 | 0 |  |
| Shortsword | 350 | 35 | 35 | 0 |  |
| Saif (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Falchion | 500 | 50 | 50 | 0 |  |
| Cruel Falchion (not on a shelf) | 900 | 90 | 90 | 0 |  |
| Ancient Sword (not on a shelf) | 850 | 85 | 85 | 0 |  |
| Scimitar | 1000 | 100 | 100 | 0 |  |
| Arming Sword | 1250 | 125 | 125 | 0 |  |
| Shamshir | 2900 | 290 | 290 | 0 |  |
| Noble Sword | 3200 | 320 | 320 | 0 |  |
| Fencing Sword | 1550 | 155 | 155 | 0 |  |
| Rhomphaia (not on a shelf) | 1300 | 130 | 130 | 0 |  |
| Warbrand | 1600 | 160 | 160 | 0 |  |
| Longsword | 1700 | 170 | 170 | 0 |  |
| Greatsword | 3200 | 320 | 320 | 0 |  |
| Executioner's Sword (not on a shelf) | 2900 | 290 | 290 | 0 |  |
| Wooden Stick (not on a shelf) | 35 | 4 | 4 | 0 |  |
| Claw Club (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Bludgeon | 90 | 9 | 9 | 0 |  |
| Nomad Mace (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Light Southern Mace (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Morning Star | 650 | 65 | 65 | 0 |  |
| Heavy Southern Mace (not on a shelf) | 2000 | 200 | 200 | 0 |  |
| Winged Mace | 2000 | 200 | 200 | 0 |  |
| Gnarly Staff (not on a shelf) | 1000 | 100 | 100 | 0 |  |
| Tree Limb (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Cudgel (not on a shelf) | 300 | 30 | 30 | 0 |  |
| Lute (not on a shelf) | 120 | 12 | 12 | 0 |  |
| Two-Handed Spiked Mace (not on a shelf) | 900 | 90 | 90 | 0 |  |
| Two-Handed Mace | 1100 | 110 | 110 | 0 |  |
| Two-Handed Flanged Mace | 1900 | 190 | 190 | 0 |  |
| Polemace (not on a shelf) | 1400 | 140 | 140 | 0 |  |
| Goedendag | 600 | 60 | 60 | 0 |  |
| Militia Spear | 180 | 18 | 18 | 0 |  |
| Ancient Spear (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Goblin Skewer (not on a shelf) | 300 | 30 | 30 | 0 |  |
| Boar Spear | 750 | 75 | 75 | 0 |  |
| Fire Lance (not on a shelf) | 750 | 75 | 75 | 0 |  |
| Fighting Spear | 2250 | 225 | 225 | 0 |  |
| Warfork | 400 | 40 | 40 | 0 |  |
| Spetum | 750 | 75 | 75 | 0 |  |
| Hatchet | 210 | 21 | 21 | 0 |  |
| Crude Axe (not on a shelf) | 800 | 80 | 80 | 0 |  |
| Handaxe | 900 | 90 | 90 | 0 |  |
| Fighting Axe | 2800 | 280 | 280 | 0 |  |
| Head Splitter (not on a shelf) | 1100 | 110 | 110 | 0 |  |
| Axehammer (not on a shelf) | 800 | 80 | 80 | 0 |  |
| Woodcutter's Axe (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Heavy Rusty Axe (not on a shelf) | 2000 | 200 | 200 | 0 |  |
| Bardiche | 2200 | 220 | 220 | 0 |  |
| Greataxe | 2400 | 240 | 240 | 0 |  |
| Man Splitter (not on a shelf) | 1500 | 150 | 150 | 0 |  |
| Longaxe | 1200 | 120 | 120 | 0 |  |
| Wooden Flail (not on a shelf) | 40 | 4 | 4 | 0 |  |
| Reinforced Wooden Flail (not on a shelf) | 300 | 30 | 30 | 0 |  |
| Flail | 1300 | 130 | 130 | 0 |  |
| Three-Headed Flail | 1500 | 150 | 150 | 0 |  |
| Two-Handed Wooden Flail | 500 | 50 | 50 | 0 |  |
| Two-Handed Flail | 1400 | 140 | 140 | 0 |  |
| Berserk Chain (not on a shelf) | 1300 | 130 | 130 | 0 |  |
| Antler Cleaver (not on a shelf) | 120 | 12 | 12 | 0 |  |
| Butcher's Cleaver (not on a shelf) | 110 | 11 | 11 | 0 |  |
| Falx (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Blunt Cleaver (not on a shelf) | 600 | 60 | 60 | 0 |  |
| Scramasax (not on a shelf) | 700 | 70 | 70 | 0 |  |
| Khopesh (not on a shelf) | 1300 | 130 | 130 | 0 |  |
| Military Cleaver | 1900 | 190 | 190 | 0 |  |
| Head Chopper (not on a shelf) | 1100 | 110 | 110 | 0 |  |
| Thorned Whip (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Battle Whip | 450 | 45 | 45 | 0 |  |
| Two-Handed Saif (not on a shelf) | 1800 | 180 | 180 | 0 |  |
| Rusty Warblade (not on a shelf) | 1600 | 160 | 160 | 0 |  |
| Crypt Cleaver (not on a shelf) | 2000 | 200 | 200 | 0 |  |
| Two-Handed Scimitar (not on a shelf) | 2400 | 240 | 240 | 0 |  |
| Pickaxe (not on a shelf) | 120 | 12 | 12 | 0 |  |
| Military Pick | 900 | 90 | 90 | 0 |  |
| Warhammer | 2300 | 230 | 230 | 0 |  |
| Two-Handed Mallet (not on a shelf) | 500 | 50 | 50 | 0 |  |
| Two-Handed Skull Hammer (not on a shelf) | 1300 | 130 | 130 | 0 |  |
| Two-Handed Hammer | 2000 | 200 | 200 | 0 |  |
| Polehammer | 1500 | 150 | 150 | 0 |  |
| Pitchfork | 150 | 15 | 15 | 0 |  |
| Broken Ancient Bladed Pike (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Hooked Blade (not on a shelf) | 700 | 70 | 70 | 0 |  |
| Jagged Pike (not on a shelf) | 800 | 80 | 80 | 0 |  |
| Ancient Bladed Pike (not on a shelf) | 600 | 60 | 60 | 0 |  |
| Warscythe (not on a shelf) | 700 | 70 | 70 | 0 |  |
| Pike | 900 | 90 | 90 | 0 |  |
| Swordlance (not on a shelf) | 1300 | 130 | 130 | 0 |  |
| Billhook | 1400 | 140 | 140 | 0 |  |
| Pollaxe (not on a shelf) | 3000 | 300 | 300 | 0 |  |
| Wonky Bow (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Boondock Bow (not on a shelf) | 250 | 25 | 25 | 0 |  |
| Short Bow | 200 | 20 | 20 | 0 |  |
| Reinforced Boondock Bow (not on a shelf) | 500 | 50 | 50 | 0 |  |
| Composite Bow (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Hunting Bow | 600 | 60 | 60 | 0 |  |
| War Bow | 2900 | 290 | 290 | 0 |  |
| Masterwork Bow (not on a shelf) | 3500 | 350 | 350 | 0 |  |
| Light Crossbow | 300 | 30 | 30 | 0 |  |
| Crossbow | 750 | 75 | 75 | 0 |  |
| Heavy Crossbow | 3200 | 320 | 320 | 0 |  |
| Spiked Impaler (not on a shelf) | 2000 | 200 | 200 | 0 |  |
| Handgonne (not on a shelf) | 3000 | 300 | 300 | 0 |  |
| Bundle of Spiked Bolas (not on a shelf) | 200 | 20 | 20 | 0 |  |
| Bundle of Crude Javelins (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Bundle of Javelins | 200 | 20 | 20 | 0 |  |
| Bundle of Heavy Javelins (not on a shelf) | 300 | 30 | 30 | 0 |  |
| Bundle of Throwing Axes | 200 | 20 | 20 | 0 |  |
| Bundle of Heavy Throwing Axes (not on a shelf) | 300 | 30 | 30 | 0 |  |
| Throwing Spear | 80 | 8 | 8 | 0 |  |
| Staff Sling | 150 | 15 | 15 | 0 |  |
| Nomad Sling (not on a shelf) | 300 | 30 | 30 | 0 |  |
| Throwing Net (not on a shelf) | 50 | 5 | 5 | 0 |  |
| Reinforced Throwing Net (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Acid Flask (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Flask of Blessed Water (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Fire Pot (not on a shelf) | 600 | 60 | 60 | 0 |  |
| Smoke Pot (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Flash Pot (not on a shelf) | 500 | 50 | 50 | 0 |  |

### weapon_ours (105)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| zip gun (twin: Knife / Dagger) | 105 | 11 | 11 | 0 |  |
| snub revolver (twin: Notched Blade / Rondel Dagger) | 375 | 38 | 38 | 0 |  |
| lever rifle (twin: Light Crossbow / Crossbow) | 525 | 53 | 53 | 0 |  |
| scoped deer rifle (twin: Crossbow / Heavy Crossbow) | 1975 | 198 | 198 | 0 |  |
| sawed-off shotgun (twin: Handgonne / Light Crossbow) | 1650 | 165 | 165 | 0 |  |
| pump shotgun (twin: Handgonne / Heavy Crossbow) | 3100 | 310 | 310 | 0 |  |
| crowbar (twin: Nomad Mace / Light Southern Mace) | 250 | 25 | 25 | 0 |  |
| bike-lock chain (twin: Wooden Flail / Reinforced Wooden Flail) | 170 | 17 | 17 | 0 |  |
| box cutter (twin: Butcher's Cleaver / Falx) | 230 | 23 | 23 | 0 |  |
| framing hammer (twin: Pickaxe / Military Pick) | 510 | 51 | 51 | 0 |  |
| broom bayonet (twin: Militia Spear / Boar Spear) | 465 | 47 | 47 | 0 |  |
| pawn-shop katana (twin: Arming Sword / Shamshir) | 2075 | 208 | 208 | 0 |  |
| splitting maul (twin: Woodcutter's Axe / Heavy Rusty Axe) | 1200 | 120 | 120 | 0 |  |
| sign-post halberd (twin: Hooked Blade / Billhook) | 1050 | 105 | 105 | 0 |  |
| pool pole spear (twin: Militia Spear / Ancient Spear) | 165 | 17 | 17 | 0 |  |
| extension cord (twin: Battle Whip / Thorned Whip) | 425 | 43 | 18 | -25 | OFF |
| live wire (twin: Battle Whip / Thorned Whip) | 425 | 43 | 62 | 19 | OFF |
| barbed wire (twin: Thorned Whip / Battle Whip) | 425 | 43 | 36 | -7 |  |
| rodeo bullwhip (twin: Battle Whip / Thorned Whip) | 425 | 43 | 98 | 55 | OFF |
| tire iron (twin: Bludgeon / Nomad Mace) | 95 | 10 | 10 | 0 |  |
| golf club (twin: Wooden Stick / Bludgeon) | 62.5 | 6 | 6 | 0 |  |
| bowie knife (twin: Shortsword / Saif) | 350 | 35 | 35 | 0 |  |
| pipe wrench (twin: Military Pick / Warhammer) | 1600 | 160 | 160 | 0 |  |
| tomahawk (twin: Hatchet / Handaxe) | 555 | 56 | 56 | 0 |  |
| slot machine handle (twin: Claw Club / Cudgel) | 200 | 20 | 20 | 0 |  |
| switched pistol (twin: Dagger / Rondel Dagger) | 290 | 29 | 29 | 0 |  |
| box smg (twin: Notched Blade / Qatal Dagger) | 675 | 68 | 68 | 0 |  |
| pipe smg (twin: Knife / Notched Blade) | 190 | 19 | 19 | 0 |  |
| printed carbine (twin: Light Crossbow / Bundle of Javelins) | 250 | 25 | 25 | 0 |  |
| ranch ar (twin: Light Crossbow / Hunting Bow) | 450 | 45 | 45 | 0 |  |
| guard carbine (twin: Crossbow / Boondock Bow) | 500 | 50 | 140 | 90 | OFF |
| kalash (twin: Crossbow / Short Bow) | 475 | 48 | 48 | 0 |  |
| belt-fed saw (twin: Heavy Crossbow / Light Crossbow) | 1750 | 175 | 175 | 0 |  |
| pipe shotgun (twin: Handgonne / Short Bow) | 1600 | 160 | 9 | -151 | OFF |
| semi-auto shotgun (twin: Handgonne / War Bow) | 2950 | 295 | 295 | 0 |  |
| rocket launcher (twin: Handgonne / Spiked Impaler) | 2500 | 250 | 250 | 0 |  |
| throwaway rocket (twin: Handgonne / Crossbow) | 1875 | 188 | 188 | 0 |  |
| charge drone (twin: Bundle of Heavy Javelins / Throwing Spear) | 190 | 19 | 30 | 11 | OFF |
| scout drone (twin: Bundle of Crude Javelins / Bundle of Spiked Bolas) | 175 | 18 | 60 | 42 | OFF |
| night-sight ar (twin: Light Crossbow / Composite Bow) | 350 | 35 | 110 | 75 | OFF |
| thermal hunting rifle (twin: Heavy Crossbow / Spiked Impaler) | 2600 | 260 | 260 | 0 |  |
| beat-up ranch ar (twin: Light Crossbow / Hunting Bow) | 450 | 25 | 25 | 0 |  |
| beat-up kalash (twin: Crossbow / Short Bow) | 475 | 26 | 26 | 0 |  |
| beat-up guard carbine (twin: Crossbow / Boondock Bow) | 500 | 28 | 77 | 49 | OFF |
| beat-up switched pistol (twin: Dagger / Rondel Dagger) | 290 | 16 | 16 | 0 |  |
| beat-up box smg (twin: Notched Blade / Qatal Dagger) | 675 | 37 | 37 | 0 |  |
| rusted belt-fed (twin: Heavy Crossbow / Light Crossbow) | 1750 | 96 | 96 | 0 |  |
| patched launcher (twin: Handgonne / Spiked Impaler) | 2500 | 138 | 138 | 0 |  |
| expired throwaway tube (twin: Handgonne / Crossbow) | 1875 | 103 | 103 | 0 |  |
| patched charge drone (twin: Bundle of Heavy Javelins / Throwing Spear) | 190 | 10 | 17 | 7 | OFF |
| cracked scout drone (twin: Bundle of Crude Javelins / Bundle of Spiked Bolas) | 175 | 10 | 33 | 23 | OFF |
| fogged thermal rifle (twin: Heavy Crossbow / Spiked Impaler) | 2600 | 143 | 143 | 0 |  |
| beat-up semi-auto shotgun (twin: Handgonne / War Bow) | 2950 | 162 | 162 | 0 |  |
| beat-up snub revolver (twin: Notched Blade / Rondel Dagger) | 375 | 21 | 21 | 0 |  |
| beat-up lever rifle (twin: Light Crossbow / Crossbow) | 525 | 29 | 29 | 0 |  |
| beat-up night-sight ar (twin: Light Crossbow / Composite Bow) | 350 | 19 | 61 | 42 | OFF |
| beat-up scoped deer rifle (twin: Crossbow / Heavy Crossbow) | 1975 | 109 | 109 | 0 |  |
| beat-up double shotgun (twin: Handgonne / Hunting Bow) | 1800 | 99 | 22 | -77 | OFF |
| beat-up sawed-off shotgun (twin: Handgonne / Light Crossbow) | 1650 | 91 | 91 | 0 |  |
| beat-up pump shotgun (twin: Handgonne / Heavy Crossbow) | 3100 | 171 | 171 | 0 |  |
| double shotgun (twin: Handgonne / Hunting Bow) | 1800 | 180 | 40 | -140 | OFF |
| the locksmith's ring (twin: Wooden Flail / Reinforced Wooden Flail) (not on a shelf) | 170 | - | 51 | - | n/a |
| the machinist's pipe (twin: Handgonne / Short Bow) (not on a shelf) | 1600 | - | 72 | - | n/a |
| the press mallet (twin: Two-Handed Mallet / Two-Handed Mallet) (not on a shelf) | 500 | - | 150 | - | n/a |
| the tooth's lancet (twin: Butcher's Cleaver / Falx) (not on a shelf) | 230 | - | 69 | - | n/a |
| the ground-glass rifle (twin: Light Crossbow / Composite Bow) (not on a shelf) | 350 | - | 330 | - | n/a |
| the valve key (twin: Bludgeon / Nomad Mace) (not on a shelf) | 95 | - | 30 | - | n/a |
| the last hammer (twin: Warhammer / Warhammer) (not on a shelf) | 2300 | - | 690 | - | n/a |
| the kennel leash (twin: Thorned Whip / Battle Whip) (not on a shelf) | 425 | - | 108 | - | n/a |
| the barber's razor (twin: Butcher's Cleaver / Falx) (not on a shelf) | 230 | - | 69 | - | n/a |
| the ink needle (twin: Militia Spear / Boar Spear) (not on a shelf) | 465 | - | 141 | - | n/a |
| the ward's knife (twin: Shortsword / Saif) (not on a shelf) | 350 | - | 105 | - | n/a |
| the seven iron (twin: Wooden Stick / Bludgeon) (not on a shelf) | 62.5 | - | 18 | - | n/a |
| the pruning hook (twin: Billhook / Billhook) (not on a shelf) | 1400 | - | 420 | - | n/a |
| the last cleaver (twin: Butcher's Cleaver / Military Cleaver) (not on a shelf) | 1005 | - | 303 | - | n/a |
| the ice pick (twin: Pickaxe / Military Pick) (not on a shelf) | 510 | - | 153 | - | n/a |
| the tax collector (twin: Fighting Axe / Fighting Axe) (not on a shelf) | 2800 | - | 400 | - | n/a |
| the repo man (twin: Greataxe / Greataxe) (not on a shelf) | 2400 | - | 460 | - | n/a |
| the quiet limb (twin: Masterwork Bow / Masterwork Bow) (not on a shelf) | 3500 | - | 460 | - | n/a |
| la carnicera (twin: Military Cleaver / Military Cleaver) (not on a shelf) | 1900 | - | 380 | - | n/a |
| the long shift (twin: Two-Handed Scimitar / Two-Handed Scimitar) (not on a shelf) | 2400 | - | 320 | - | n/a |
| the notary (twin: Heavy Crossbow / Heavy Crossbow) (not on a shelf) | 3200 | - | 440 | - | n/a |
| the last tip (twin: Qatal Dagger / Qatal Dagger) (not on a shelf) | 1000 | - | 300 | - | n/a |
| the eviction notice (twin: Estoc / Estoc) (not on a shelf) | 2600 | - | 325 | - | n/a |
| the last call (twin: Handgonne / War Bow) (not on a shelf) | 2950 | - | 533 | - | n/a |
| three strikes (twin: Three-Headed Flail / Three-Headed Flail) (not on a shelf) | 1500 | - | 340 | - | n/a |
| the wrecking ball (twin: Two-Handed Flail / Two-Handed Flail) (not on a shelf) | 1400 | - | 280 | - | n/a |
| the foreclosure (twin: Warhammer / Warhammer) (not on a shelf) | 2300 | - | 420 | - | n/a |
| the gavel (twin: Two-Handed Hammer / Two-Handed Hammer) (not on a shelf) | 2000 | - | 400 | - | n/a |
| the jackpot (twin: Heavy Southern Mace / Heavy Southern Mace) (not on a shelf) | 2000 | - | 400 | - | n/a |
| the pit boss (twin: Two-Handed Flanged Mace / Two-Handed Flanged Mace) (not on a shelf) | 1900 | - | 340 | - | n/a |
| the toll gate (twin: Pollaxe / Pollaxe) (not on a shelf) | 3000 | - | 420 | - | n/a |
| the surveyor's pin (twin: Fighting Spear / Fighting Spear) (not on a shelf) | 2250 | - | 320 | - | n/a |
| the pitchfork (twin: Spetum / Spetum) (not on a shelf) | 750 | - | 280 | - | n/a |
| the showman (twin: Noble Sword / Noble Sword) (not on a shelf) | 3200 | - | 420 | - | n/a |
| the headliner (twin: Greatsword / Greatsword) (not on a shelf) | 3200 | - | 460 | - | n/a |
| the bad check (twin: Bundle of Heavy Throwing Axes / Bundle of Heavy Throwing Axes) (not on a shelf) | 300 | - | 140 | - | n/a |
| the slingshot kid (twin: Nomad Sling / Nomad Sling) (not on a shelf) | 300 | - | 54 | - | n/a |
| the pawn ticket (twin: Notched Blade / Rondel Dagger) (not on a shelf) | 375 | - | 69 | - | n/a |
| the payday loan (twin: Notched Blade / Qatal Dagger) (not on a shelf) | 675 | - | 123 | - | n/a |
| the margin call (twin: Light Crossbow / Hunting Bow) (not on a shelf) | 450 | - | 81 | - | n/a |
| the fire sale (twin: Crossbow / Short Bow) (not on a shelf) | 475 | - | 87 | - | n/a |
| the closing bell (twin: Heavy Crossbow / Light Crossbow) (not on a shelf) | 1750 | - | 316 | - | n/a |
| the bailout (twin: Handgonne / Spiked Impaler) (not on a shelf) | 2500 | - | 452 | - | n/a |
| the overdraft (twin: Bundle of Heavy Javelins / Throwing Spear) (not on a shelf) | 190 | - | 54 | - | n/a |

### body (78)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Tattered Sackcloth (not on a shelf) | 0 | 1 | 1 | 0 |  |
| Sackcloth | 20 | 2 | 2 | 0 |  |
| Linen Tunic | 45 | 5 | 5 | 0 |  |
| Cloth Sash (not on a shelf) | 30 | 3 | 3 | 0 |  |
| Leather Wraps (not on a shelf) | 40 | 4 | 4 | 0 |  |
| Monk's Robe (not on a shelf) | 45 | 5 | 5 | 0 |  |
| Noble Tunic (not on a shelf) | 100 | 10 | 5 | -5 | OFF |
| Wizard's Robe (not on a shelf) | 60 | 6 | 5 | -1 |  |
| Apron (not on a shelf) | 55 | 6 | 6 | 0 |  |
| Butcher's Apron (not on a shelf) | 55 | 6 | 6 | 0 |  |
| Undertaker's Apron (not on a shelf) | 65 | 7 | 7 | 0 |  |
| Leather Tunic (not on a shelf) | 65 | 7 | 7 | 0 |  |
| Thick Furs (not on a shelf) | 40 | 4 | 4 | 0 |  |
| Nomad Robe (not on a shelf) | 50 | 5 | 4 | -1 |  |
| Dark Thick Tunic (not on a shelf) | 75 | 8 | 8 | 0 |  |
| Thick Tunic | 75 | 8 | 8 | 0 |  |
| Gladiator Harness (not on a shelf) | 150 | 15 | 8 | -7 | OFF |
| Animal Hide Armor (not on a shelf) | 80 | 8 | 8 | 0 |  |
| Padded Surcoat (not on a shelf) | 90 | 9 | 9 | 0 |  |
| Thick Nomad Robe (not on a shelf) | 80 | 8 | 8 | 0 |  |
| Rugged Surcoat (not on a shelf) | 100 | 10 | 9 | -1 |  |
| Dark Rugged Surcoat (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Padded Vest (not on a shelf) | 140 | 14 | 10 | -4 |  |
| Wanderer's Coat (not on a shelf) | 180 | 18 | 18 | 0 |  |
| Gambeson (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Leather Nomad Robe (not on a shelf) | 140 | 14 | 14 | 0 |  |
| Reinforced Animal Hide Armor (not on a shelf) | 120 | 12 | 12 | 0 |  |
| Blotched Gambeson (not on a shelf) | 160 | 16 | 13 | -3 |  |
| Linothorax (not on a shelf) | 180 | 18 | 18 | 0 |  |
| Scrap Metal Armor (not on a shelf) | 130 | 13 | 13 | 0 |  |
| Padded Leather | 200 | 20 | 20 | 0 |  |
| Stitched Nomad Armor (not on a shelf) | 200 | 20 | 20 | 0 |  |
| Cultist Leather Robe (not on a shelf) | 240 | 24 | 24 | 0 |  |
| Patched Mail Shirt (not on a shelf) | 250 | 25 | 22 | -3 |  |
| Leather Lamellar Armor | 300 | 30 | 30 | 0 |  |
| Hide and Bone Armor (not on a shelf) | 220 | 22 | 22 | 0 |  |
| Reinforced Leather Armor (not on a shelf) | 500 | 50 | 50 | 0 |  |
| Direwolf Hide Armor (not on a shelf) | 500 | 50 | 50 | 0 |  |
| Ancient Mail (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Plated Nomad Mail (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Southern Mail Shirt (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Worn Mail Shirt (not on a shelf) | 400 | 40 | 40 | 0 |  |
| Basic Mail Shirt | 450 | 45 | 45 | 0 |  |
| Assassin's Robe (not on a shelf) | 1400 | 140 | 140 | 0 |  |
| Ancient Double Layer Mail (not on a shelf) | 450 | 45 | 45 | 0 |  |
| Ancient Scale Harness (not on a shelf) | 750 | 75 | 55 | -20 | OFF |
| Mail Shirt | 650 | 65 | 65 | 0 |  |
| Mail with Lamellar Plating (not on a shelf) | 750 | 75 | 75 | 0 |  |
| Ancient Breastplate (not on a shelf) | 900 | 90 | 55 | -35 | OFF |
| Direwolf Mail Armor (not on a shelf) | 900 | 90 | 90 | 0 |  |
| Leather Scale Armor | 800 | 80 | 80 | 0 |  |
| Rugged Scale Armor (not on a shelf) | 550 | 55 | 55 | 0 |  |
| Adorned Mail Shirt (not on a shelf) | 1050 | 105 | 105 | 0 |  |
| Mail Hauberk | 1000 | 100 | 100 | 0 |  |
| Noble Mail | 2500 | 250 | 250 | 0 |  |
| Light Scale Armor | 1300 | 130 | 130 | 0 |  |
| Heavy Iron Armor (not on a shelf) | 700 | 70 | 70 | 0 |  |
| Decayed Reinforced Mail Hauberk (not on a shelf) | 1000 | 100 | 70 | -30 | OFF |
| Ancient Plated Mail Hauberk (not on a shelf) | 2000 | 200 | 160 | -40 |  |
| Footman's Armor | 1600 | 160 | 160 | 0 |  |
| Ancient Scale Coat (not on a shelf) | 2400 | 240 | 160 | -80 | OFF |
| Adorned Warrior's Armor (not on a shelf) | 1600 | 160 | 160 | 0 |  |
| Southern Long Mail Shirt with Padding (not on a shelf) | 1800 | 180 | 160 | -20 |  |
| Ancient Plate Harness (not on a shelf) | 2800 | 280 | 160 | -120 | OFF |
| Reinforced Mail Hauberk | 2000 | 200 | 200 | 0 |  |
| Ancient Plated Scale Hauberk (not on a shelf) | 3200 | 320 | 200 | -120 | OFF |
| Lamellar Harness | 3000 | 300 | 300 | 0 |  |
| Thick Plated Barbarian Armor (not on a shelf) | 1200 | 120 | 120 | 0 |  |
| Scale Armor | 4000 | 400 | 400 | 0 |  |
| Decayed Coat of Scales (not on a shelf) | 3000 | 300 | 300 | 0 |  |
| Heraldic Hauberk (not on a shelf) | 4000 | 400 | 400 | 0 |  |
| Sellsword's Armor | 4500 | 450 | 450 | 0 |  |
| Decayed Coat of Plates (not on a shelf) | 4000 | 400 | 400 | 0 |  |
| Heavy Lamellar Armor | 5000 | 500 | 500 | 0 |  |
| Padded Mail and Lamellar Hauberk (not on a shelf) | 5600 | 560 | 560 | 0 |  |
| Adorned Heavy Mail Hauberk (not on a shelf) | 6000 | 600 | 600 | 0 |  |
| Coat of Scales (not on a shelf) | 6000 | 600 | 600 | 0 |  |
| Coat of Plates (not on a shelf) | 7000 | 700 | 700 | 0 |  |

### body_ours (35)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| a football-pad padded vest (twin: Padded Surcoat / Padded Vest) | 115 | 12 | 10 | -2 |  |
| a duct-taped carpet padded vest (twin: Gambeson / Linothorax) | 165 | 17 | 17 | 0 |  |
| a licence-plate padded vest (twin: Scrap Metal Armor / Patched Mail Shirt) | 190 | 19 | 19 | 0 |  |
| a riot-gear plate carrier (twin: Mail Shirt / Light Scale Armor) | 975 | 98 | 98 | 0 |  |
| road-sign full riot armour (twin: Heavy Iron Armor / Footman's Armor) | 1150 | 115 | 115 | 0 |  |
| a black-band padded vest (twin: Padded Leather / Leather Lamellar Armor) (not on a shelf) | 250 | 25 | 25 | 0 |  |
| a surplus padded vest (twin: Padded Leather / Leather Lamellar Armor) (not on a shelf) | 250 | 25 | 25 | 0 |  |
| a road-dust padded vest (twin: Padded Leather / Leather Lamellar Armor) (not on a shelf) | 250 | 25 | 25 | 0 |  |
| a hi-vis padded vest (twin: Padded Surcoat / Gambeson) (not on a shelf) | 120 | 12 | 12 | 0 |  |
| an armband work jacket (twin: Leather Tunic / Thick Tunic) (not on a shelf) | 70 | 7 | 7 | 0 |  |
| a tool-belt padded vest (twin: Thick Tunic / Gambeson) (not on a shelf) | 112.5 | 11 | 11 | 0 |  |
| a funeral-coat plate carrier (twin: Basic Mail Shirt / Reinforced Mail Hauberk) (not on a shelf) | 1225 | 123 | 123 | 0 |  |
| a torn-patch plate carrier (twin: Basic Mail Shirt / Reinforced Mail Hauberk) (not on a shelf) | 1225 | 123 | 123 | 0 |  |
| a trophy-hung plate carrier (twin: Basic Mail Shirt / Reinforced Mail Hauberk) (not on a shelf) | 1225 | 123 | 123 | 0 |  |
| a lab-coat padded vest (twin: Thick Tunic / Gambeson) (not on a shelf) | 112.5 | 11 | 11 | 0 |  |
| an ash-robe work jacket (twin: Leather Tunic / Thick Tunic) (not on a shelf) | 70 | 7 | 7 | 0 |  |
| a black-suit padded vest (twin: Thick Tunic / Gambeson) (not on a shelf) | 112.5 | 11 | 11 | 0 |  |
| a numbered work jacket (twin: Leather Tunic / Thick Tunic) (not on a shelf) | 70 | 7 | 7 | 0 |  |
| a hide-patch padded vest (twin: Padded Leather / Leather Lamellar Armor) (not on a shelf) | 250 | 25 | 25 | 0 |  |
| a fight-robe plate carrier (twin: Basic Mail Shirt / Reinforced Mail Hauberk) (not on a shelf) | 1225 | 123 | 123 | 0 |  |
| a gilded full riot armour (twin: Coat of Scales / Coat of Plates) (not on a shelf) | 6500 | - | 800 | - | n/a |
| The Bouncer, a plate carrier (not on a shelf) | - | - | 200 | - | n/a |
| The Roadie, a plate carrier (not on a shelf) | - | - | 400 | - | n/a |
| The Floor Man, full riot armour (not on a shelf) | - | - | 550 | - | n/a |
| The High Roller, full riot armour (not on a shelf) | - | - | 900 | - | n/a |
| The Union Colours, full riot armour (not on a shelf) | - | - | 700 | - | n/a |
| The Showgirl, full riot armour (not on a shelf) | - | - | 800 | - | n/a |
| The Contractor, full riot armour (not on a shelf) | - | - | 1000 | - | n/a |
| The Coin Tray, full riot armour (not on a shelf) | - | - | 1100 | - | n/a |
| The Big Cat, full riot armour (not on a shelf) | - | - | 1500 | - | n/a |
| The Vault Door, full riot armour (not on a shelf) | - | - | 1400 | - | n/a |
| The Safe Deposit, full riot armour (not on a shelf) | - | - | 1500 | - | n/a |
| The Short-Face, a plate carrier (not on a shelf) | - | - | 400 | - | n/a |
| The Dire Chain, full riot armour (not on a shelf) | - | - | 550 | - | n/a |
| The Containment, full riot armour (not on a shelf) | - | - | 900 | - | n/a |

### helmet (87)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Mouthpiece (not on a shelf) | 15 | 2 | 2 | 0 |  |
| Headscarf (not on a shelf) | 30 | 3 | 2 | -1 |  |
| Hood | 40 | 4 | 4 | 0 |  |
| Straw Hat | 60 | 6 | 6 | 0 |  |
| Nomad Head Wrap (not on a shelf) | 40 | 4 | 4 | 0 |  |
| Southern Head Wrap (not on a shelf) | 50 | 5 | 5 | 0 |  |
| Hunter's Hat (not on a shelf) | 70 | 7 | 6 | -1 |  |
| Feathered Hat (not on a shelf) | 80 | 8 | 6 | -2 |  |
| Leather Headband (not on a shelf) | 30 | 3 | 3 | 0 |  |
| Engineer's Hat (not on a shelf) | 50 | 5 | 5 | 0 |  |
| Gunner's Hat (not on a shelf) | 50 | 5 | 5 | 0 |  |
| Jester's Hat (not on a shelf) | 70 | 7 | 6 | -1 |  |
| Cultist Hood (not on a shelf) | 20 | 2 | 2 | 0 |  |
| Undertaker's Hat (not on a shelf) | 120 | 12 | 12 | 0 |  |
| Witchhunter's Hat (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Dark Cowl (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Assassin's Head Wrap (not on a shelf) | 60 | 6 | 6 | 0 |  |
| Aketon Cap (not on a shelf) | 70 | 7 | 6 | -1 |  |
| Open Leather Cap (not on a shelf) | 60 | 6 | 5 | -1 |  |
| Leather Head Wrap (not on a shelf) | 60 | 6 | 5 | -1 |  |
| Desert Stalker's Head Wrap (not on a shelf) | 120 | 12 | 12 | 0 |  |
| Full Leather Cap (not on a shelf) | 80 | 8 | 8 | 0 |  |
| Full Aketon Cap (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Nomad Leather Cap (not on a shelf) | 110 | 11 | 11 | 0 |  |
| Bear Headpiece (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Blade Dancer's Head Wrap (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Cultist Leather Hood (not on a shelf) | 140 | 14 | 14 | 0 |  |
| Nomad Light Helmet (not on a shelf) | 140 | 14 | 14 | 0 |  |
| Physician's Mask (not on a shelf) | 170 | 17 | 17 | 0 |  |
| Duelist's Hat (not on a shelf) | 200 | 20 | 20 | 0 |  |
| Rusty Mail Coif (not on a shelf) | 150 | 15 | 14 | -1 |  |
| Mail Coif | 200 | 20 | 20 | 0 |  |
| Closed Mail Coif | 250 | 25 | 25 | 0 |  |
| Ancient Household Helmet (not on a shelf) | 250 | 25 | 25 | 0 |  |
| Reinforced Mail Coif | 300 | 30 | 30 | 0 |  |
| Nasal Helmet | 350 | 35 | 35 | 0 |  |
| Wrapped Southern Helmet (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Leather Helmet (not on a shelf) | 320 | 32 | 32 | 0 |  |
| Heavy Mail Coif (not on a shelf) | 375 | 38 | 38 | 0 |  |
| Padded Dented Nasal Helmet (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Kettle Hat | 450 | 45 | 45 | 0 |  |
| Sallet Helmet | 1200 | 120 | 120 | 0 |  |
| Masked Kettle Helmet (not on a shelf) | 550 | 55 | 55 | 0 |  |
| Flat Top Helmet | 500 | 50 | 50 | 0 |  |
| Nordic Helmet | 500 | 50 | 50 | 0 |  |
| Spiked Skull Cap with Mail (not on a shelf) | 500 | 50 | 50 | 0 |  |
| Nomad Reinforced Helmet (not on a shelf) | 450 | 45 | 35 | -10 |  |
| Padded Nasal Helmet | 550 | 55 | 55 | 0 |  |
| Beastmaster's Headpiece (not on a shelf) | 350 | 35 | 35 | 0 |  |
| Ancient Legionary Helmet (not on a shelf) | 600 | 60 | 35 | -25 | OFF |
| Assassin's Face Mask (not on a shelf) | 1800 | 180 | 180 | 0 |  |
| Padded Kettle Hat | 650 | 65 | 65 | 0 |  |
| Nasal Helmet with Rusty Mail (not on a shelf) | 600 | 60 | 60 | 0 |  |
| Crude Metal Helmet (not on a shelf) | 550 | 55 | 55 | 0 |  |
| Padded Flat Top Helmet | 800 | 80 | 80 | 0 |  |
| Zweihander's Helmet (not on a shelf) | 850 | 85 | 85 | 0 |  |
| Crude Faceguard Helmet (not on a shelf) | 650 | 65 | 65 | 0 |  |
| Closed Flat Top Helmet (not on a shelf) | 1000 | 100 | 100 | 0 |  |
| Closed and Padded Flat Top (not on a shelf) | 1100 | 110 | 110 | 0 |  |
| Ancient Honor Guard Helmet (not on a shelf) | 1000 | 100 | 100 | 0 |  |
| Barbute Helmet | 2600 | 260 | 260 | 0 |  |
| Closed Scrap Metal Helmet (not on a shelf) | 800 | 80 | 80 | 0 |  |
| Nasal Helmet with Mail | 1250 | 125 | 125 | 0 |  |
| Steppe Helmet with Mail | 1250 | 125 | 125 | 0 |  |
| Southern Helmet with Coif (not on a shelf) | 1250 | 125 | 125 | 0 |  |
| Bascinet with Mail | 1400 | 140 | 140 | 0 |  |
| Kettle Hat with Mail | 1500 | 150 | 150 | 0 |  |
| Gladiator Helmet (not on a shelf) | 2200 | 220 | 220 | 0 |  |
| Flat Top with Mail | 1800 | 180 | 180 | 0 |  |
| Decayed Closed Flat Top With Mail (not on a shelf) | 1250 | 125 | 125 | 0 |  |
| Covered Decayed Closed Flat Top With Mail (not on a shelf) | 1250 | 125 | 125 | 0 |  |
| Nasal Helmet with Closed Mail | 2000 | 200 | 200 | 0 |  |
| Decayed Full Helm (not on a shelf) | 1500 | 150 | 150 | 0 |  |
| Adorned Closed Flat Top (not on a shelf) | 2000 | 200 | 200 | 0 |  |
| Kettle Hat with Closed Mail | 2200 | 220 | 200 | -20 |  |
| Heavy Horned Plate Helmet (not on a shelf) | 1300 | 130 | 130 | 0 |  |
| Heavy Lamellar Helmet (not on a shelf) | 2500 | 250 | 250 | 0 |  |
| Decayed Great Helm (not on a shelf) | 2000 | 200 | 200 | 0 |  |
| Nordic Helmet with Closed Mail | 2600 | 260 | 260 | 0 |  |
| Conic Helmet with Closed Mail | 2600 | 260 | 260 | 0 |  |
| Flat Top with Closed Mail | 2600 | 260 | 260 | 0 |  |
| Conic Helmet with Faceguard | 3000 | 300 | 300 | 0 |  |
| Closed Flat Top with Mail (not on a shelf) | 3000 | 300 | 300 | 0 |  |
| Turban Helmet (not on a shelf) | 3200 | 320 | 320 | 0 |  |
| Adorned Full Helm (not on a shelf) | 3700 | 370 | 370 | 0 |  |
| Full Helm (not on a shelf) | 3500 | 350 | 350 | 0 |  |
| Decorated Full Helm (not on a shelf) | 4000 | 400 | 400 | 0 |  |

### helmet_ours (33)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| a goalie-mask hard hat (twin: Full Aketon Cap / Nomad Light Helmet) | 120 | 12 | 12 | 0 |  |
| a football riot helmet (twin: Leather Helmet / Kettle Hat) | 385 | 39 | 37 | -2 |  |
| a welding-mask riot helmet (twin: Masked Kettle Helmet / Crude Faceguard Helmet) | 600 | 60 | 55 | -5 |  |
| a gas-visor full riot helm (twin: Closed and Padded Flat Top / Bascinet with Mail) | 1250 | 125 | 125 | 0 |  |
| a names-taped hard hat (twin: Aketon Cap / Full Aketon Cap) (not on a shelf) | 85 | 9 | 8 | -1 |  |
| a surplus hard hat (twin: Aketon Cap / Full Aketon Cap) (not on a shelf) | 85 | 9 | 8 | -1 |  |
| a sun-wrap rag hood (twin: Hood / Aketon Cap) (not on a shelf) | 55 | 6 | 5 | -1 |  |
| a hi-vis hard hat (twin: Aketon Cap / Full Aketon Cap) (not on a shelf) | 85 | 9 | 8 | -1 |  |
| an orange-bandana rag hood (twin: Hood / Aketon Cap) (not on a shelf) | 55 | 6 | 5 | -1 |  |
| a headlamp rag hood (twin: Hood / Aketon Cap) (not on a shelf) | 55 | 6 | 5 | -1 |  |
| a black-ribbon riot helmet (twin: Nasal Helmet / Padded Nasal Helmet) (not on a shelf) | 450 | 45 | 45 | 0 |  |
| a steel-pot hard hat (twin: Aketon Cap / Full Aketon Cap) (not on a shelf) | 85 | 9 | 8 | -1 |  |
| a hand-print riot helmet (twin: Nasal Helmet / Padded Nasal Helmet) (not on a shelf) | 450 | 45 | 45 | 0 |  |
| a respirator rag hood (twin: Hood / Aketon Cap) (not on a shelf) | 55 | 6 | 5 | -1 |  |
| a bone-cowl rag hood (twin: Hood / Aketon Cap) (not on a shelf) | 55 | 6 | 5 | -1 |  |
| a fur-ruff hard hat (twin: Mail Coif / Closed Mail Coif) (not on a shelf) | 225 | 23 | 23 | 0 |  |
| a sparring riot helmet (twin: Nasal Helmet / Padded Nasal Helmet) (not on a shelf) | 450 | 45 | 45 | 0 |  |
| a gilded full riot helm (twin: Closed Flat Top with Mail / Full Helm) (not on a shelf) | 3250 | - | 600 | - | n/a |
| The Lineman, a riot helmet (not on a shelf) | - | - | 200 | - | n/a |
| The Coyote, a riot helmet (not on a shelf) | - | - | 200 | - | n/a |
| The Sand Rider, a full riot helm (not on a shelf) | - | - | 500 | - | n/a |
| The Headdress, a full riot helm (not on a shelf) | - | - | 600 | - | n/a |
| The Bellhop, a full riot helm (not on a shelf) | - | - | 600 | - | n/a |
| The Rooster, a full riot helm (not on a shelf) | - | - | 700 | - | n/a |
| The Lab Hide, a full riot helm (not on a shelf) | - | - | 750 | - | n/a |
| The Bomb Squad, a full riot helm (not on a shelf) | - | - | 750 | - | n/a |
| The Racer, a full riot helm (not on a shelf) | - | - | 700 | - | n/a |
| The Drum Major, a full riot helm (not on a shelf) | - | - | 800 | - | n/a |
| The Riot Captain, a full riot helm (not on a shelf) | - | - | 800 | - | n/a |
| The Desert Inn, a full riot helm (not on a shelf) | - | - | 600 | - | n/a |
| The Dire Skull, a full riot helm (not on a shelf) | - | - | 500 | - | n/a |
| The Sloth Claw, a full riot helm (not on a shelf) | - | - | 500 | - | n/a |
| The Latifrons, a full riot helm (not on a shelf) | - | - | 800 | - | n/a |

### shield (19)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Buckler | 45 | 5 | 5 | 0 |  |
| Wooden Skirmisher Shield (not on a shelf) | 45 | 5 | 5 | 0 |  |
| Reinforced Skirmisher Shield (not on a shelf) | 65 | 7 | 7 | 0 |  |
| Old Wooden Shield (not on a shelf) | 60 | 6 | 6 | 0 |  |
| Ancient Auxiliary Shield (not on a shelf) | 80 | 8 | 8 | 0 |  |
| Wooden Shield | 100 | 10 | 10 | 0 |  |
| Heavy Metal Shield (not on a shelf) | 250 | 25 | 25 | 0 |  |
| Feral Shield (not on a shelf) | 50 | 5 | 5 | 0 |  |
| Adarga Shield (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Ancient Coffin Shield (not on a shelf) | 100 | 10 | 10 | 0 |  |
| Worn Kite Shield (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Kite Shield | 200 | 20 | 20 | 0 |  |
| Lindwurm Shield (not on a shelf) | 800 | 80 | 80 | 0 |  |
| Sipar Shield (not on a shelf) | 250 | 25 | 25 | 0 |  |
| Decayed Heater Shield (not on a shelf) | 150 | 15 | 15 | 0 |  |
| Heater Shield | 250 | 25 | 25 | 0 |  |
| Living Tree Shield (not on a shelf) | 1000 | 100 | 100 | 0 |  |
| Ancient Tower Shield (not on a shelf) | 200 | 20 | 20 | 0 |  |
| Kraken Shield (not on a shelf) | 1200 | 120 | 120 | 0 |  |

### shield_ours (12)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| The Dragon, a riot shield (not on a shelf) | - | - | 80 | - | n/a |
| The Squad Car, a riot shield (not on a shelf) | - | - | 100 | - | n/a |
| The Spinner, a riot shield (not on a shelf) | - | - | 150 | - | n/a |
| The Billboard, a riot shield (not on a shelf) | - | - | 80 | - | n/a |
| The Chapel Door, a car door (not on a shelf) | - | - | 100 | - | n/a |
| The Neon Wing, a riot shield (not on a shelf) | - | - | 100 | - | n/a |
| The Checkpoint, a riot shield (not on a shelf) | - | - | 150 | - | n/a |
| The Getaway, a car door (not on a shelf) | - | - | 60 | - | n/a |
| The Stop Sign, a riot shield (not on a shelf) | - | - | 70 | - | n/a |
| The Push Bar, a riot shield (not on a shelf) | - | - | 50 | - | n/a |
| The Server Door, a riot shield (not on a shelf) | - | - | 60 | - | n/a |
| The Hatchback, a riot shield (not on a shelf) | - | - | 70 | - | n/a |

### food (17)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Ground Grains (a man's day: 2 of 25 units) | 4 | 0.4 | 2 | 1.6 | OFF |
| Rice (a man's day: 2 of 25 units) | 4.8 | 0.48 | 2 | 1.52 | OFF |
| Roots and Berries (a man's day: 2 of 25 units) | 4.8 | 0.48 | 2 | 1.52 | OFF |
| Bread (a man's day: 2 of 25 units) | 5.2 | 0.52 | 2 | 1.48 | OFF |
| Dried Fish (a man's day: 2 of 25 units) | 5.6 | 0.56 | 2 | 1.44 | OFF |
| Mushrooms (a man's day: 2 of 25 units) | 5.6 | 0.56 | 2 | 1.44 | OFF |
| Beer (a man's day: 2 of 25 units) | 6 | 0.6 | 2 | 1.4 | OFF |
| Dried Fruits (a man's day: 2 of 25 units) | 6.4 | 0.64 | 2 | 1.36 | OFF |
| Dates (a man's day: 2 of 25 units) | 6.4 | 0.64 | 2 | 1.36 | OFF |
| Goat Cheese (a man's day: 2 of 25 units) | 6.8 | 0.68 | 2 | 1.32 | OFF |
| Mead (a man's day: 2 of 25 units) | 7.2 | 0.72 | 2 | 1.28 | OFF |
| Smoked Ham (a man's day: 2 of 25 units) | 7.6 | 0.76 | 2 | 1.24 | OFF |
| Cured Venison (a man's day: 2 of 25 units) | 7.6 | 0.76 | 2 | 1.24 | OFF |
| Dried Lamb (a man's day: 2 of 25 units) | 8.4 | 0.84 | 2 | 1.16 | OFF |
| Wine (a man's day: 2 of 25 units) | 8.8 | 0.88 | 2 | 1.12 | OFF |
| Masterfully Cured Rations (a man's day: 2 of 25 units) | 12 | 1.2 | 2 | 0.8 |  |
| Strange Meat (loot) (a man's day: 2 of 25 units) | 4 | 0.4 | 2 | 1.6 | OFF |

### supply (3)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Medical Supplies, one point (a wound's day) | 10 | 1 | 1 | 0 |  |
| Tools and Supplies, one point (mends 15 durability) | 10 | 1 | 1 | 0 |  |
| Ammunition, one point (an arrow or bolt; a handgonne shot is 2, a throwing weapon 3) | 2 | 0.2 | 0.17 | -0.03 |  |

### trade_good (12)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| CHARCOAL (twin: Peat Bricks) | 100 | 10 | 10 | 0 |  |
| CASINO LINEN (twin: Cloth Rolls) | 140 | 14 | 14 | 0 |  |
| MOUNTAIN TIMBER (twin: Quality Wood) | 180 | 18 | 18 | 0 |  |
| STRIPPED COPPER WIRE (twin: Copper Ingots) | 220 | 22 | 22 | 0 |  |
| TURQUOISE (twin: Amber Shards) | 260 | 26 | 26 | 0 |  |
| HIDES (twin: Furs) | 300 | 30 | 30 | 0 |  |
| COFFEE AND CHILE (twin: Spices) | 320 | 32 | 32 | 0 |  |
| SALT (twin: Salt) | 340 | 34 | 34 | 0 |  |
| CANDLES AND INCENSE (twin: Incense) | 380 | 38 | 38 | 0 |  |
| PHARMACY STOCK (twin: Dyes) | 400 | 40 | 40 | 0 |  |
| RUNWAY CLOTH (twin: Silk) | 460 | 46 | 46 | 0 |  |
| PAWNSHOP GOLD (twin: Uncut Gems) | 520 | 52 | 52 | 0 |  |

### dog (4)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Wardog (ours: Guard Dog) | 200 | 15 | 31 | 16 | OFF |
| Warhound (no twin yet) | 250 | 25 | - | - | n/a |
| Wardog Armor (no twin yet: hounds.json armored_later) | 50 | 5 | - | - | n/a |
| Heavy Wardog Armor (no twin yet) | 150 | 15 | - | - | n/a |

### retinue (18)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| The Cook | 2000 | 200 | 200 | 0 |  |
| The Scout | 2500 | 250 | 250 | 0 |  |
| The Lookout | 2500 | 250 | 250 | 0 |  |
| The Paymaster | 3500 | 350 | 350 | 0 |  |
| The Blacksmith | 3000 | 300 | 290 | -10 |  |
| The Surgeon | 3500 | 350 | 350 | 0 |  |
| The Agent | 4000 | 400 | 390 | -10 |  |
| The Alchemist | 2500 | 250 | 250 | 0 |  |
| The Bounty Hunter | 4000 | 400 | 390 | -10 |  |
| The Brigand | 2500 | 250 | 250 | 0 |  |
| The Cartographer | 2500 | 250 | 250 | 0 |  |
| The Drill Sergeant | 3500 | 350 | 350 | 0 |  |
| The Minstrel | 2000 | 200 | 200 | 0 |  |
| The Negotiator | 3000 | 300 | 290 | -10 |  |
| The Quartermaster | 3000 | 300 | 290 | -10 |  |
| The Recruiter | 3000 | 300 | 290 | -10 |  |
| The Scavenger | 3000 | 300 | 290 | -10 |  |
| The Trader | 3500 | 350 | 350 | 0 |  |

### hire (26)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Hire a farmhand, level 1, cheapest roll (kit: knife, bludgeon, sackcloth) | 205 | 20.5 | 16 | -4.5 |  |
| Hire a farmhand, level 1, dearest roll (kit: knife, bludgeon, sackcloth) | 325 | 32.5 | 26 | -6.5 |  |
| Hire a messenger, level 1, cheapest roll (kit: knife, sackcloth) | 93 | 9.25 | 7 | -2.25 |  |
| Hire a messenger, level 1, dearest roll (kit: knife, sackcloth) | 213 | 21.25 | 17 | -4.25 |  |
| Hire a butcher, level 1, cheapest roll (kit: knife, butcher_s_cleaver, leather_wraps) | 255 | 25.5 | 20 | -5.5 |  |
| Hire a butcher, level 1, dearest roll (kit: knife, butcher_s_cleaver, leather_wraps) | 375 | 37.5 | 30 | -7.5 |  |
| Hire a brawler, level 1, cheapest roll (kit: knife, sackcloth) | 93 | 9.25 | 7 | -2.25 |  |
| Hire a brawler, level 1, dearest roll (kit: knife, sackcloth) | 213 | 21.25 | 17 | -4.25 |  |
| Hire a thief, level 1, cheapest roll (kit: knife, leather_tunic) | 149 | 14.88 | 11 | -3.87 |  |
| Hire a thief, level 1, dearest roll (kit: knife, leather_tunic) | 269 | 26.88 | 21 | -5.87 |  |
| Hire a militia, level 1, cheapest roll (kit: knife, militia_spear, padded_surcoat) | 405 | 40.5 | 32 | -8.5 |  |
| Hire a militia, level 1, dearest roll (kit: knife, militia_spear, padded_surcoat) | 525 | 52.5 | 42 | -10.5 |  |
| Rare man at the post: hedge_knight, level 2 (before his kit) | 650 | 65 | 52 | -13 |  |
| Rare man at the post: sellsword, level 2 (before his kit) | 650 | 65 | 52 | -13 |  |
| Rare man at the post: swordmaster, level 2 (before his kit) | 900 | 90 | 72 | -18 |  |
| Rare man at the post: assassin, level 2 (before his kit) | 610 | 61 | 48 | -13 |  |
| Rare man at the post: beast_slayer, level 2 (before his kit) | 560 | 56 | 44 | -12 |  |
| Rare man at the post: retired_soldier, level 2 (before his kit) | 560 | 56 | 44 | -12 |  |
| Rare man at the post: gladiator, level 2 (before his kit) | 650 | 65 | 52 | -13 |  |
| Rare man at the post: adventurous_noble, level 2 (before his kit) | 610 | 61 | 48 | -13 |  |
| Rare man at the post: witchhunter, level 2 (before his kit) | 550 | 55 | 44 | -11 |  |
| Rare man at the post: melee_nomad, level 2 (before his kit) | 620 | 62 | 49 | -13 |  |
| Rare man at the post: barbarian, level 2 (before his kit) | 580 | 58 | 46 | -12 |  |
| Rare man at the post: king_s_guard, level 2 (before his kit) | 630 | 63 | 50 | -13 |  |
| Rare man at the post: oathtaker, level 2 (before his kit) | 590 | 59 | 47 | -12 |  |
| Rare man at the post: raider, level 2 (before his kit) | 620 | 62 | 49 | -13 |  |

### wage (154)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Adventurous Noble, level 1, a day | 25 | 2.5 | 3 | 0.5 |  |
| Adventurous Noble, level 11, a day | 64.8 | 6.48 | 6 | -0.48 |  |
| Anatomist, level 1, a day | 12 | 1.2 | 1 | -0.2 |  |
| Anatomist, level 11, a day | 31.1 | 3.11 | 3 | -0.11 |  |
| Apprentice, level 1, a day | 8 | 0.8 | 1 | 0.2 |  |
| Apprentice, level 11, a day | 20.7 | 2.07 | 2 | -0.07 |  |
| Assassin, level 1, a day | 25 | 2.5 | 3 | 0.5 |  |
| Assassin, level 11, a day | 64.8 | 6.48 | 6 | -0.48 |  |
| Southern Assassin, level 1, a day | 25 | 2.5 | 3 | 0.5 |  |
| Southern Assassin, level 11, a day | 64.8 | 6.48 | 6 | -0.48 |  |
| Barbarian, level 1, a day | 20 | 2 | 2 | 0 |  |
| Barbarian, level 11, a day | 51.9 | 5.19 | 5 | -0.19 |  |
| Bastard, level 1, a day | 14 | 1.4 | 1 | -0.4 |  |
| Bastard, level 11, a day | 36.3 | 3.63 | 4 | 0.37 |  |
| Beast Slayer, level 1, a day | 15 | 1.5 | 2 | 0.5 |  |
| Beast Slayer, level 11, a day | 38.9 | 3.89 | 4 | 0.11 |  |
| Beggar, level 1, a day | 3 | 0.3 | 1 | 0.7 | OFF |
| Beggar, level 11, a day | 7.8 | 0.78 | 1 | 0.22 |  |
| Belly Dancer, level 1, a day | 20 | 2 | 2 | 0 |  |
| Belly Dancer, level 11, a day | 51.9 | 5.19 | 5 | -0.19 |  |
| Bowyer, level 1, a day | 8 | 0.8 | 1 | 0.2 |  |
| Bowyer, level 11, a day | 20.7 | 2.07 | 2 | -0.07 |  |
| Brawler, level 1, a day | 13 | 1.3 | 1 | -0.3 |  |
| Brawler, level 11, a day | 33.7 | 3.37 | 3 | -0.37 |  |
| Butcher, level 1, a day | 7 | 0.7 | 1 | 0.3 |  |
| Butcher, level 11, a day | 18.2 | 1.82 | 2 | 0.18 |  |
| Caravan Hand, level 1, a day | 8 | 0.8 | 1 | 0.2 |  |
| Caravan Hand, level 11, a day | 20.7 | 2.07 | 2 | -0.07 |  |
| Companion (2Hand), level 1, a day | 14 | 1.4 | 1 | -0.4 |  |
| Companion (2Hand), level 11, a day | 36.3 | 3.63 | 4 | 0.37 |  |
| Companion (1Hand), level 1, a day | 14 | 1.4 | 1 | -0.4 |  |
| Companion (1Hand), level 11, a day | 36.3 | 3.63 | 4 | 0.37 |  |
| Companion (Ranged), level 1, a day | 14 | 1.4 | 1 | -0.4 |  |
| Companion (Ranged), level 11, a day | 36.3 | 3.63 | 4 | 0.37 |  |
| Converted Crusader, level 1, a day | 30 | 3 | 3 | 0 |  |
| Converted Crusader, level 11, a day | 77.8 | 7.78 | 8 | 0.22 |  |
| Cripple, level 1, a day | 3 | 0.3 | 1 | 0.7 | OFF |
| Cripple, level 11, a day | 7.8 | 0.78 | 1 | 0.22 |  |
| Crusader, level 1, a day | 25 | 2.5 | 3 | 0.5 |  |
| Crusader, level 11, a day | 64.8 | 6.48 | 6 | -0.48 |  |
| Cultist, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Cultist, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Daytaler, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Daytaler, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Deserter, level 1, a day | 11 | 1.1 | 1 | -0.1 |  |
| Deserter, level 11, a day | 28.5 | 2.85 | 3 | 0.15 |  |
| Disowned Noble, level 1, a day | 18 | 1.8 | 2 | 0.2 |  |
| Disowned Noble, level 11, a day | 46.7 | 4.67 | 5 | 0.33 |  |
| Regent in Absentia, level 1, a day | 18 | 1.8 | 2 | 0.2 |  |
| Regent in Absentia, level 11, a day | 46.7 | 4.67 | 5 | 0.33 |  |
| Eunuch, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Eunuch, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Executioner, level 1, a day | 12 | 1.2 | 1 | -0.2 |  |
| Executioner, level 11, a day | 31.1 | 3.11 | 3 | -0.11 |  |
| Farmhand, level 1, a day | 10 | 1 | 1 | 0 |  |
| Farmhand, level 11, a day | 25.9 | 2.59 | 3 | 0.41 |  |
| Fisherman, level 1, a day | 7 | 0.7 | 1 | 0.3 |  |
| Fisherman, level 11, a day | 18.2 | 1.82 | 2 | 0.18 |  |
| Flagellant, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Flagellant, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Monk turned Flagellant, level 1, a day | 5 | 0.5 | 1 | 0.5 |  |
| Monk turned Flagellant, level 11, a day | 13 | 1.3 | 1 | -0.3 |  |
| Gambler, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Gambler, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Gladiator, level 1, a day | 35 | 3.5 | 4 | 0.5 |  |
| Gladiator, level 11, a day | 90.8 | 9.08 | 9 | -0.08 |  |
| Gravedigger, level 1, a day | 5 | 0.5 | 1 | 0.5 |  |
| Gravedigger, level 11, a day | 13 | 1.3 | 1 | -0.3 |  |
| Graverobber, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Graverobber, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Hedge Knight, level 1, a day | 35 | 3.5 | 4 | 0.5 |  |
| Hedge Knight, level 11, a day | 90.8 | 9.08 | 9 | -0.08 |  |
| Historian, level 1, a day | 8 | 0.8 | 1 | 0.2 |  |
| Historian, level 11, a day | 20.7 | 2.07 | 2 | -0.07 |  |
| Houndmaster, level 1, a day | 7 | 0.7 | 1 | 0.3 |  |
| Houndmaster, level 11, a day | 18.2 | 1.82 | 2 | 0.18 |  |
| Hunter, level 1, a day | 20 | 2 | 2 | 0 |  |
| Hunter, level 11, a day | 51.9 | 5.19 | 5 | -0.19 |  |
| Indebted, level 1, a day | 0 | 0 | 0 | 0 |  |
| Indebted, level 11, a day | 0 | 0 | 0 | 0 |  |
| Barbarian Indebted, level 1, a day | 0 | 0 | 0 | 0 |  |
| Barbarian Indebted, level 11, a day | 0 | 0 | 0 | 0 |  |
| Southern Indebted, level 1, a day | 0 | 0 | 0 | 0 |  |
| Southern Indebted, level 11, a day | 0 | 0 | 0 | 0 |  |
| Juggler, level 1, a day | 7 | 0.7 | 1 | 0.3 |  |
| Juggler, level 11, a day | 18.2 | 1.82 | 2 | 0.18 |  |
| Killer on the Run, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Killer on the Run, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| King's Guard, level 1, a day | 30 | 3 | 3 | 0 |  |
| King's Guard, level 11, a day | 77.8 | 7.78 | 8 | 0.22 |  |
| Lindwurm Slayer, level 1, a day | 28 | 2.8 | 3 | 0.2 |  |
| Lindwurm Slayer, level 11, a day | 72.6 | 7.26 | 7 | -0.26 |  |
| Lumberjack, level 1, a day | 13 | 1.3 | 1 | -0.3 |  |
| Lumberjack, level 11, a day | 33.7 | 3.37 | 3 | -0.37 |  |
| Manhunter, level 1, a day | 10 | 1 | 1 | 0 |  |
| Manhunter, level 11, a day | 25.9 | 2.59 | 3 | 0.41 |  |
| Mason, level 1, a day | 8 | 0.8 | 1 | 0.2 |  |
| Mason, level 11, a day | 20.7 | 2.07 | 2 | -0.07 |  |
| Messenger, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Messenger, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Militia, level 1, a day | 10 | 1 | 1 | 0 |  |
| Militia, level 11, a day | 25.9 | 2.59 | 3 | 0.41 |  |
| Miller, level 1, a day | 7 | 0.7 | 1 | 0.3 |  |
| Miller, level 11, a day | 18.2 | 1.82 | 2 | 0.18 |  |
| Miner, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Miner, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Minstrel, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Minstrel, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Monk, level 1, a day | 5 | 0.5 | 1 | 0.5 |  |
| Monk, level 11, a day | 13 | 1.3 | 1 | -0.3 |  |
| Pacified Flagellant, level 1, a day | 5 | 0.5 | 1 | 0.5 |  |
| Pacified Flagellant, level 11, a day | 13 | 1.3 | 1 | -0.3 |  |
| Melee Nomad, level 1, a day | 28 | 2.8 | 3 | 0.2 |  |
| Melee Nomad, level 11, a day | 72.6 | 7.26 | 7 | -0.26 |  |
| Ranged Nomad, level 1, a day | 28 | 2.8 | 3 | 0.2 |  |
| Ranged Nomad, level 11, a day | 72.6 | 7.26 | 7 | -0.26 |  |
| Oathtaker, level 1, a day | 22 | 2.2 | 2 | -0.2 |  |
| Oathtaker, level 11, a day | 57.1 | 5.71 | 6 | 0.29 |  |
| Orc Slayer, level 1, a day | 25 | 2.5 | 3 | 0.5 |  |
| Orc Slayer, level 11, a day | 64.8 | 6.48 | 6 | -0.48 |  |
| Peddler, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Peddler, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Pimp, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Pimp, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Poacher, level 1, a day | 8 | 0.8 | 1 | 0.2 |  |
| Poacher, level 11, a day | 20.7 | 2.07 | 2 | -0.07 |  |
| Raider, level 1, a day | 28 | 2.8 | 3 | 0.2 |  |
| Raider, level 11, a day | 72.6 | 7.26 | 7 | -0.26 |  |
| Ratcatcher, level 1, a day | 4 | 0.4 | 1 | 0.6 |  |
| Ratcatcher, level 11, a day | 10.4 | 1.04 | 1 | -0.04 |  |
| Refugee, level 1, a day | 4 | 0.4 | 1 | 0.6 |  |
| Refugee, level 11, a day | 10.4 | 1.04 | 1 | -0.04 |  |
| Retired Soldier, level 1, a day | 15 | 1.5 | 2 | 0.5 |  |
| Retired Soldier, level 11, a day | 38.9 | 3.89 | 4 | 0.11 |  |
| Sellsword, level 1, a day | 35 | 3.5 | 4 | 0.5 |  |
| Sellsword, level 11, a day | 90.8 | 9.08 | 9 | -0.08 |  |
| Servant, level 1, a day | 4 | 0.4 | 1 | 0.6 |  |
| Servant, level 11, a day | 10.4 | 1.04 | 1 | -0.04 |  |
| Shepherd, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Shepherd, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Squire, level 1, a day | 20 | 2 | 2 | 0 |  |
| Squire, level 11, a day | 51.9 | 5.19 | 5 | -0.19 |  |
| Swordmaster, level 1, a day | 35 | 3.5 | 4 | 0.5 |  |
| Swordmaster, level 11, a day | 90.8 | 9.08 | 9 | -0.08 |  |
| Tailor, level 1, a day | 5 | 0.5 | 1 | 0.5 |  |
| Tailor, level 11, a day | 13 | 1.3 | 1 | -0.3 |  |
| Thief, level 1, a day | 10 | 1 | 1 | 0 |  |
| Thief, level 11, a day | 25.9 | 2.59 | 3 | 0.41 |  |
| Vagabond, level 1, a day | 6 | 0.6 | 1 | 0.4 |  |
| Vagabond, level 11, a day | 15.6 | 1.56 | 2 | 0.44 |  |
| Wildman, level 1, a day | 12 | 1.2 | 1 | -0.2 |  |
| Wildman, level 11, a day | 31.1 | 3.11 | 3 | -0.11 |  |
| Witchhunter, level 1, a day | 13 | 1.3 | 1 | -0.3 |  |
| Witchhunter, level 11, a day | 33.7 | 3.37 | 3 | -0.37 |  |

### contract (10)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Get it back (Battle Brothers' Return Item), 1 skull, renown 0 (the floor, x1.35) | 352 | 35.2 | 57 | 21.8 | OFF |
| Get it back (Battle Brothers' Return Item), 1 skull, renown 4,256+ (the top, x2.7) | 705 | 70.5 | 154 | 83.5 | OFF |
| Get it back (Battle Brothers' Return Item), 2 skulls, renown 0 (the floor, x1.35) | 544 | 54.4 | 101 | 46.6 | OFF |
| Get it back (Battle Brothers' Return Item), 2 skulls, renown 4,256+ (the top, x2.7) | 1087 | 108.7 | 271 | 162.3 | OFF |
| Get it back (Battle Brothers' Return Item), 3 skulls, renown 0 (the floor, x1.35) | 790 | 79 | 143 | 64 | OFF |
| Get it back (Battle Brothers' Return Item), 3 skulls, renown 4,256+ (the top, x2.7) | 1580 | 158 | 385 | 227 | OFF |
| A board job, the middle one, day one (every job kind) | 400 | 40 | 96 | 56 | OFF |
| The fame multiplier on a contract, a company nobody knows | 1.35 | 1.35 | 1 | -0.35 | OFF |
| The fame multiplier on a contract, at the top | 2.7 | 2.7 | 2.7 | 0 |  |
| What the easiest economy pays over the posted contract | 1 | 1 | 1.5 | 0.5 | OFF |

### start_purse (45)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Rebuilding a Company (ours: THE CREW THAT IS LEFT), high funds = our FULL SHELVES | 2500 | 250 | 250 | 0 |  |
| Rebuilding a Company (ours: THE CREW THAT IS LEFT), medium funds = our THIN SHELVES | 2000 | 200 | 200 | 0 |  |
| Rebuilding a Company (ours: THE CREW THAT IS LEFT), low funds = our BARE SHELVES | 1500 | 150 | 150 | 0 |  |
| A New Company (ours: A NEW CREW), high funds = our FULL SHELVES | 2900 | 290 | 290 | 0 |  |
| A New Company (ours: A NEW CREW), medium funds = our THIN SHELVES | 2400 | 240 | 240 | 0 |  |
| A New Company (ours: A NEW CREW), low funds = our BARE SHELVES | 1900 | 190 | 190 | 0 |  |
| Southern Mercenaries (ours: UP FROM HENDERSON), high funds = our FULL SHELVES | 2900 | 290 | 290 | 0 |  |
| Southern Mercenaries (ours: UP FROM HENDERSON), medium funds = our THIN SHELVES | 2400 | 240 | 240 | 0 |  |
| Southern Mercenaries (ours: UP FROM HENDERSON), low funds = our BARE SHELVES | 1900 | 190 | 190 | 0 |  |
| Trading Caravan (ours: THE WATER TRUCK), high funds = our FULL SHELVES | 1650 | 165 | 165 | 0 |  |
| Trading Caravan (ours: THE WATER TRUCK), medium funds = our THIN SHELVES | 1400 | 140 | 140 | 0 |  |
| Trading Caravan (ours: THE WATER TRUCK), low funds = our BARE SHELVES | 1150 | 115 | 115 | 0 |  |
| Peasant Militia (ours: THE BLOCK WATCH), high funds = our FULL SHELVES | 1250 | 125 | 125 | 0 |  |
| Peasant Militia (ours: THE BLOCK WATCH), medium funds = our THIN SHELVES | 1000 | 100 | 100 | 0 |  |
| Peasant Militia (ours: THE BLOCK WATCH), low funds = our BARE SHELVES | 750 | 75 | 75 | 0 |  |
| Band of Poachers (ours: THE SCAVENGERS), high funds = our FULL SHELVES | 2500 | 250 | 250 | 0 |  |
| Band of Poachers (ours: THE SCAVENGERS), medium funds = our THIN SHELVES | 2000 | 200 | 200 | 0 |  |
| Band of Poachers (ours: THE SCAVENGERS), low funds = our BARE SHELVES | 1500 | 150 | 150 | 0 |  |
| Oathtakers (ours: THE PROMISE KEEPERS), high funds = our FULL SHELVES | 1500 | 150 | 150 | 0 |  |
| Oathtakers (ours: THE PROMISE KEEPERS), medium funds = our THIN SHELVES | 1000 | 100 | 100 | 0 |  |
| Oathtakers (ours: THE PROMISE KEEPERS), low funds = our BARE SHELVES | 500 | 50 | 50 | 0 |  |
| Deserters (ours: THE DESERTERS), high funds = our FULL SHELVES | 1250 | 125 | 125 | 0 |  |
| Deserters (ours: THE DESERTERS), medium funds = our THIN SHELVES | 1000 | 100 | 100 | 0 |  |
| Deserters (ours: THE DESERTERS), low funds = our BARE SHELVES | 750 | 75 | 75 | 0 |  |
| Northern Raiders (ours: THE RAIDERS), high funds = our FULL SHELVES | 1250 | 125 | 125 | 0 |  |
| Northern Raiders (ours: THE RAIDERS), medium funds = our THIN SHELVES | 1000 | 100 | 100 | 0 |  |
| Northern Raiders (ours: THE RAIDERS), low funds = our BARE SHELVES | 750 | 75 | 75 | 0 |  |
| Anatomists (ours: THE LAB RATS), high funds = our FULL SHELVES | 3200 | 320 | 320 | 0 |  |
| Anatomists (ours: THE LAB RATS), medium funds = our THIN SHELVES | 2700 | 270 | 270 | 0 |  |
| Anatomists (ours: THE LAB RATS), low funds = our BARE SHELVES | 2200 | 220 | 220 | 0 |  |
| Davkul Cultists (ours: THE FAITHFUL), high funds = our FULL SHELVES | 2900 | 290 | 290 | 0 |  |
| Davkul Cultists (ours: THE FAITHFUL), medium funds = our THIN SHELVES | 2400 | 240 | 240 | 0 |  |
| Davkul Cultists (ours: THE FAITHFUL), low funds = our BARE SHELVES | 1900 | 190 | 190 | 0 |  |
| Manhunters (ours: THE DEBT COLLECTORS), high funds = our FULL SHELVES | 2500 | 250 | 250 | 0 |  |
| Manhunters (ours: THE DEBT COLLECTORS), medium funds = our THIN SHELVES | 2000 | 200 | 200 | 0 |  |
| Manhunters (ours: THE DEBT COLLECTORS), low funds = our BARE SHELVES | 1500 | 150 | 150 | 0 |  |
| Beast Slayers (ours: THE HUNTERS), high funds = our FULL SHELVES | 1875 | 187.5 | 188 | 0.5 |  |
| Beast Slayers (ours: THE HUNTERS), medium funds = our THIN SHELVES | 1500 | 150 | 150 | 0 |  |
| Beast Slayers (ours: THE HUNTERS), low funds = our BARE SHELVES | 1125 | 112.5 | 113 | 0.5 |  |
| Gladiators (ours: THE FIGHT PIT), high funds = our FULL SHELVES | 950 | 95 | 95 | 0 |  |
| Gladiators (ours: THE FIGHT PIT), medium funds = our THIN SHELVES | 700 | 70 | 70 | 0 |  |
| Gladiators (ours: THE FIGHT PIT), low funds = our BARE SHELVES | 450 | 45 | 45 | 0 |  |
| Lone Wolf (ours: THE LONE WOLF), high funds = our FULL SHELVES | 1250 | 125 | 125 | 0 |  |
| Lone Wolf (ours: THE LONE WOLF), medium funds = our THIN SHELVES | 1000 | 100 | 100 | 0 |  |
| Lone Wolf (ours: THE LONE WOLF), low funds = our BARE SHELVES | 750 | 75 | 75 | 0 |  |

### tavern (2)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Drinks for the patrons, one rumour (a medium town) | 20 | 2 | 3 | 1 |  |
| A round for a company of 12 (Battle Brothers: the rumour drink is 20 whatever the size) | 20 | 2 | 12 | 10 | OFF |

### temple (2)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Temple: treat a 3-day wound on a level 1 man | 61 | 6.1 | 6 | -0.1 |  |
| Temple: treat a 7-day wound on a level 5 man | 257 | 25.7 | 25 | -0.7 |  |

### training (2)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Training Hall, Veteran's Lessons, a level 1 man | 253 | 25.3 | 25 | -0.3 |  |
| Training Hall, Veteran's Lessons, a level 10 man | 1106 | 110.6 | 111 | 0.4 |  |

### harbor (1)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| Harbor: a company of 12 to the next port | 300 | 30 | 12 | -18 | OFF |

### sell_back (2)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| A shop pays for your gear (a share of its worth) | 0.16 | 0.15 | 0.14 | -0.01 |  |
| The stall pays for your supplies (food, meds, rounds, tape) | 0 | 0 | 0.5 | 0.5 | OFF |

### upkeep (3)

| item | BB crowns | target | ours live | gap | off |
|---|---|---|---|---|---|
| 6 men a day (3 founders + 3 hired at level 1), wages and food | 107 | 10.7 | 15 | 4.3 | OFF |
| 12 men a day (3 founders + 9 hired at level 3), wages and food | 218 | 21.8 | 33 | 11.2 | OFF |
| 20 men a day (3 founders + 17 hired at level 5), wages and food | 399 | 39.9 | 57 | 17.1 | OFF |
