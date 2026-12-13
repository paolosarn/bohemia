# ENDGAME ONE: DAY 52, MEASURED BY PLAY (12/13/26)

Lane ENDGAME ONE. VAMILY ask row 1128; rules 612, 614, 493, 499(h), 526, 459, 568, 117.
Paolo 12/13: 'It's day 52, and I have 10 certified killers, and I have 40K batteries. I've run out of things to do. The only
fun thing to attempt to do is to try to go through the settlements and find more killers.'
And 12/12: he is on Battle Brothers day 250 with two crises behind him and wants the late game worth it before the nation game.

This page is STEP 1, written and committed before any build: what a day-52 company meets in the live demo today, and how
Battle Brothers runs days 50 to 200. Step 2's build and the after numbers are section 8, added when they land.

## 1. HOW IT WAS MEASURED

Two instruments, both the DEMO on a phone held upright (tools/bohemia_drive_the_demo.js), every number the live game's own:

- `node tools/bohemia_endgame_one_day52.js` puts the company in HIS state (day 52, him and nine hired killers at levels
  7 to 9, 40,000 batteries, 2,700 followers) and reads what the game offers it: every place's board through the map's own
  deal (BohemiaBoardShelf.pick) paid through the map's own sum (loopJobPay, the number the purse credits); the night's bill
  (billFood, billWages); the crisis (BohemiaCrisis.status, then walked on to day 130 by its own tick); the goals
  (BohemiaAmbitions.offer on the map's own facts); the bosses.
- `node tools/bohemia_endgame_one_the_money_curve.js` puts a CAREFUL company (pays its night, buys nothing else; men, levels
  and followers from CLINIC ONE's curve, which was calibrated on his own day 12: 564 batteries, 514 followers) at days 5,
  12, 20, 30, 40, 52, 70 and 100, reads every board at each, and adds up a purse: a job every 1.9 days at the 75th percentile
  of what the boards pay that day, a boss every 8 days from day 20 (his hoard), the spoils of 1.6 fights a job sold at the
  stall at ten to one, the night every night.

A note on the board's own pay: a job's pay waits on the map's danger read (slices/bohemia_job_danger.js, planned in a budget),
so a reading taken in the first second after a deal is the old sum. Both tools read after the reads are in (measured: all 19
of day 52's jobs read inside 10 seconds).

## 2. HIS COMPANY AT DAY 52 (the live game)

| | |
|---|---|
| men | 12 (him, the founding two, nine hired at 7 to 9) |
| company strength | 297 (Battle Brothers' formula: 12 strongest at 10 + 2 a level) |
| followers | 2,700, THE CREW EVERYBODY KNOWS; 4 of 5 retinue seats open |
| CLOUT on pay | x3.36 (x3.48 at the curve's 2,832) |
| the night | 41 batteries in wages (the wagon feeds them); 57 with food bought |
| batteries | 40,000 |

## 3. EVERYTHING A DAY-52 COMPANY CAN STILL DO, AND WHAT EACH PAYS

| thing | what is there at day 52 | what it pays |
|---|---|---|
| THE BOARDS | 13 places, 19 jobs dealt | 1 skull 50 / 388 / 1,233 (min / median / max); 2 skulls 111 / 796 / 2,500; 3 skulls 186 / 1,255 / 2,117. A 2-skull job hits the one-job ceiling, 2,500 |
| THE CRISIS | NOTHING YET. This valley warns on day 58 and starts the war on day 78 (CRISIS ONE's band: warned 50 to 60, started 70 to 80, Battle Brothers' 50 to 70 / 80 to 100). At his day 52 the map is calm and nobody has said a word | the war's jobs, when it comes |
| THE GOALS | 14 Battle Brothers ambitions. Offered at day 52: A TOWN ON OUR SIDE, A PLACE FOUND AND PUT DOWN. The list ends at 2,750 followers (Glorious). No goal points at a boss, a legendary place, the crisis, a famed set, a great man, a big fight, a bank to build | +100 followers each (250 the named piece) |
| THE BOSSES | 23 (boss_act_one.json); 13 keep a hoard | the hoards 790 to 1,150 each, 12,500 together, and what each gives his place (rule 568) |
| LEGENDARY PLACES | 1 or 2 a valley (world_state.json marks.legend: THE LAST ATM, THE CRATER...) | the cartographer's double find pay (10 to 40). NO fight and NO prize behind any of them (Battle Brothers' have the Black Monolith's 47 and a 20,000 armour) |
| CHAMPIONS | WILD ONE is building champion beasts now; the men's champions carry a named piece (prize_worth.json) | the piece, and 15 followers |
| RARE MEN | 14 kinds (rare_recruits.json), 6% a slot at every post of their tiers, levels 2 to 3 | his own fun: 'go through the settlements and find more killers' |
| THE ARENA | the Mob's pit | 35 to 50 a fight |
| THE ROAD | wild bands' carts 6 to 18, the cartographer 10 to 40 a place | small |

## 4. WHAT THE BATTERIES BUY, AND HOW FAST HE BUYS IT ALL

Every shelf is the wiki's worth at ten to one (engine/bohemia_pricetable.js): the dearest plain coat about 700 (Battle Brothers'
Coat of Plates 7,000), the best helmet about 350 (Full Helm 3,500), the best weapons 280 to 350. Champion pieces (700 to 1,500)
are never sold (rule 493(c)). Implants 3,000 to 17,500 (CLINIC ONE: an endgame price). The retinue 200 to 400 a seat.
His place's builds cost goods, not batteries.

Ten men in the best plain kit on the shelves: about 10 x (700 + 350 + 330) = 13,800. With 40,000 he buys that out on one visit
and has 26,000 left. The careful company's day-52 income (section 5: about 790 a day) buys one man's whole best kit every 1.7
days. Nothing on a shelf is a chase.

## 5. WHERE THE MONEY COMES FROM AND WHERE IT GOES (the careful company, the live board)

| day | men | strength | followers | CLOUT | the night | jobs read | paid min / median / p75 / max |
|---|---|---|---|---|---|---|---|
| 5 | 4 | 43 | 177 | x1.15 | 12 | 13 | 19 / 74 / 110 / 430 |
| 12 | 6 | 75 | 488 | x1.43 | 22 | 14 | 58 / 92 / 139 / 534 |
| 20 | 9 | 129 | 903 | x1.79 | 32 | 14 | 30 / 121 / 150 / 362 |
| 30 | 11 | 179 | 1,469 | x2.29 | 46 | 20 | 38 / 216 / 371 / 1,137 |
| 40 | 11 | 201 | 2,082 | x2.82 | 46 | 22 | 47 / 546 / 804 / 1,874 |
| 52 | 12 | 243 | 2,832 | x3.48 | 58 | 19 | 52 / 585 / 1,175 / 1,832 |
| 70 | 12 | 291 | 4,065 | x4.5 | 64 | 18 | 74 / 540 / 1,910 / 2,500 |
| 100 | 13 | 363 | 6,254 | x4.5 | 81 | 20 | 74 / 1,472 / 2,207 / 2,500 |

CASH ON HAND (buying nothing): day 12 1,046; day 30 4,776; DAY 52 17,751; day 70 33,912; day 100 71,486.
A DAY AROUND DAY 52: in 654 from jobs, 61 from hoards, 76 from spoils; out 57 for the night. Net about +730 a day.
ALL 100 DAYS: jobs 59,437 (78%), hoards 10,340 (14%), spoils 6,736 (9%); the night 5,177.

His real 40,000 is twice the careful company's: he took the dearest jobs, sold what he won, and ran more fights. Either way
the shape is the same: THE SPEND IS BATTLE BROTHERS' AND THE INCOME IS ABOUT TEN TIMES IT.

- THE SPEND IS IN LINE: 57 a night for twelve at day 52 against Battle Brothers' about 53 (530 crowns: a mixed twelve's wages,
  food and medicine at day 50, the research s1.4).
- THE INCOME IS NOT, for four reasons, each measured:
  1. CLOUT on pay ran in a straight line from x1 to x4.5 at 4,000 followers (renown.json pay_mult, TUNING 10/25: 'no formula
     printed'). Battle Brothers' own formula IS printed (the Game Guide, 'How much do they pay?'): (renown x 0.3%) ^ 0.39, never
     under 1.35, never over 2.7 (at 4,256). Ours paid a day-52 company x3.48 where Battle Brothers pays x2.3.
  2. A job's pay grows twice with the company. Its fight part is the worth of the bands it deals (JOBS NINE, rule 563), and
     the bands grow with the company's strength (the party math, Battle Brothers' own): 3,000 to 5,400 worth at day 52 against
     about 600 to 1,000 at day 12. Battle Brothers grows the party with the roster but NOT the pay ('Renown does not factor into
     contract difficulty, but it does factor heavily into contract rewards'; roster strength sets the difficulty only). So a
     late job was paid once for the name and again for the size.
  3. The one-job ceiling is 2,500 (job_pay.json most, ten car batteries). Battle Brothers' dearest contract is about 9,900
     crowns, 990 of ours.
  4. A boss's hoard (790 to 1,150) is computed at the old top of CLOUT (x4.5): each is ten of Battle Brothers' day-50 contracts.
- BATTLE BROTHERS AT DAY 50 (the research, s1.5): a 2-skull job pays 630 to 705 crowns (63 to 71 of ours), a 3-skull 915 to
  1,025 (92 to 103), the dearest kind 4,600 to 5,100 (460 to 510). Ours at day 52: p75 1,175, median 585.
- BATTLE BROTHERS' CASH (no source prints it; the designers' own ambition lines are the proxy, s1.6): a few thousand to
  10,000 crowns at day 50 (300 to 1,000 of ours), 10,000 to 30,000 at day 100 (1,000 to 3,000), and above 30,000 counts as rich
  (an event raises every wage). That is a company that buys its kit. Ours, buying nothing, holds 17,751 at day 52.
- Battle Brothers also TAXES A HOARD: 'Player Is Rich' (over 30,000 crowns, every man's wage +4) and 'Greedy Demands Raise'
  (over 4,000, +8 a day). We have none.

## 6. BATTLE BROTHERS' DAY 50 TO 200, FROM THE LIBRARY

Every line from reference/library/grok/wiki/PAGES_ALL.tar.gz (bb_all/<file>), read for this record.

- THE MONEY PRESSURE: wages x1.1 a level to level 11 (x2.59, 0827 L766) while pay can grow at most x2 (CLOUT 1.35 to 2.7);
  a mixed twelve costs about 530 crowns a day at day 50, 670 at day 100, twenty men 770 and 950; low-kind contracts lose money
  for a premium roster; the profit is the high-kind noble contracts (they open at Professional, 1,050), loot, treasure and
  named gear. Selling gear pays 13 to 20% of its worth.
- THE SINKS: named weapons 1,400 to 5,000, named armour 2,000 to 15,000, named helmets 2,000 to 8,000; legendary items 12,000
  to 20,000; the best shop coat 7,000 and helmet 3,500; a follower 2,000 to 4,000 (a full five 11,500 to 18,500); the Cart
  5,000, Wagon 10,000, Big Wagon 20,000; a level-3 hedge knight about 6,500 to hire, 42 a day rising to 91.
- THE AMBITIONS PAST THE EARLY CHAIN (0053 and each page): Glorious 2,750 (day 30), Invincible 8,000 (day 60, past 4,000),
  Named Item (250 renown), Named Item Set (day 50), Have 10,000 and 50,000 Crowns, Roster of 20, Armor Mastery, the Masteries,
  Allied Nobles, Win Against 24, Defeat 4 of a kind's places (a trophy), Discover the Unique places (three, then all), Have Talent
  (a man with 3 stars in 3 stats, day 100), Defeat Kraken (day 100, 20 ambitions), the crisis ambitions (end it; renown 1,500),
  Cart and Wagon, Arena wins. There is NO 'kill a champion' ambition; the Bounty Hunter pays for champions.
- LEGENDARY LOCATIONS (1161 and each page): guarded far from the towns (the Black Monolith's 47 dead and the Emperor's Armor,
  the Witch Hut, the Reliquary...), each a fight a strong company goes looking for and a prize no shop sells.
- CHAMPIONS (0363): 1 to 2% a man, -99% on 1-skull work, +5% on 3-skull, -1% before day 90; always carry a named item; 'quite
  difficult to see many if not any before day 101'.
- NAMED ITEMS (0827 L908-1004): camps far from towns (up to two each), champions, a 1% shop roll, events.
- THE CRISIS (1146): foretold day 50 to 70, starts 80 to 100, a roster floor, lasts 30 to 100 days, the next within 100 after
  at least 50 of peace; the noble war first.
- RECRUITING LATE (0370, 1971, 0828): the great backgrounds spawn by PLACE (hedge knights in citadels 2.6 to 5.7%, sellswords
  in mountain forts about 8%, retired soldiers in wooden keeps 7 to 15%, Disbanded Troops +3 to +8); the Recruiter adds 2 to 4
  men a settlement; 20 in the roster, 12 in a fight; the reason for 20 in Battle Brothers' own words: 'so that the wounded may
  rest and the weary regain their strength'.

## 7. OURS AGAINST IT: HAVE, HALF, LACK

| Battle Brothers | ours | where |
|---|---|---|
| wages by background, x1.1 a level | HAVE | backgrounds.json, engine/bohemia_wages.js |
| the night (food, wages) at twelve men | HAVE, in line (57 a night against 53) | nightly_bill.json |
| CLOUT on pay, 1.35 to 2.7 | HALF: a straight line to 4.5 | renown.json pay_mult |
| pay grows by renown, NOT by roster | LACK: ours grows by both | job_pay.json danger |
| the dearest contract about 990 | HALF: ceiling 2,500 | job_pay.json most |
| shelves at worth, ten to one | HAVE | price_table.json, armory |
| named gear only from hard things | HAVE (champions, lairs) | prize_worth.json |
| a tax on a hoard | LACK | |
| the crisis on its own, at the company's peak | HALF: built (CRISIS ONE), but it comes after the company has nothing left to do (warn 50 to 60, start 70 to 80 on a company that peaks near day 45) | party_math.json crisis |
| late ambitions (Invincible, the set, talent, the crisis, the unique places, the bank, a big win) | HALF: 14 goals, ending at Glorious | ambitions.json |
| legendary places with a fight and a prize | LACK (a mark and a find pay) | world_state.json |
| great men by place, and a reason for 20 | HALF: 6% a slot by tier only, levels 2 to 3 | rare_recruits.json |

## 8. STEP 2: WHAT THIS LANE BUILDS (in this order), AND THE AFTER NUMBERS

1. THE MONEY: CLOUT on Battle Brothers' own curve; the fight part of a job's pay grows slower than the band (bigger bands still
   pay more, never in a straight line); the one-job ceiling at Battle Brothers' dearest contract; the hoards re-worked through
   their own tool. Nothing a save holds is taken.
2. THE CRISIS ON ITS OWN, AT OUR PACE: warned and started in the band Battle Brothers uses for its first crisis, scaled to the
   day our company reaches the same strength.
3. GOALS THAT POINT AT THE NEXT BIG THING: Battle Brothers' late ambitions in our words, each reading a fact the game counts.
4. THE HUNT FOR KILLERS: great men by the kind of place, more of them as the name grows, and the reason to want twenty.

(The after numbers land below this line in the same record when the build ships.)
