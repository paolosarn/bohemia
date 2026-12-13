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
| THE BOARDS | 13 places, 19 jobs dealt | the careful company's day-52 board after the reads: 52 / 1,404 / 2,495 / 2,500 (min / median / p75 / max); a 1-skull job pays 1,760 and a 2-skull one hits the one-job ceiling, 2,500 |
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
and has 26,000 left. The careful company's day-52 income (section 5: about 1,320 a day net) buys one man's whole best kit every day. Nothing on a shelf is a chase.

## 5. WHERE THE MONEY COMES FROM AND WHERE IT GOES (the careful company, the live board)

CORRECTED IN THE SAME ROUND, BEFORE ANY BUILD SHIPPED: the first reading of this table read the boards the moment a deal landed,
before the map's danger reads were in, so every job was its OLD sum (the fallback), not the number the purse pays. Both tools now wait
for every job's read (measured: 10 to 30 seconds a day). The table below is the true before, read on clean main (a worktree of
1f33f28ba) after the reads: records/target/endgame_one/money_curve_before.json.

| day | men | strength | followers | CLOUT | the night | jobs read | paid min / median / p75 / max | band worth (median) |
|---|---|---|---|---|---|---|---|---|
| 5 | 4 | 43 | 177 | x1.15 | 12 | 13 | 21 / 141 / 179 / 398 | 640 |
| 12 | 6 | 75 | 488 | x1.43 | 22 | 14 | 43 / 169 / 176 / 616 | 550 |
| 20 | 9 | 129 | 903 | x1.79 | 32 | 14 | 27 / 400 / 454 / 650 | 1,150 |
| 30 | 11 | 179 | 1,469 | x2.29 | 46 | 20 | 34 / 519 / 587 / 1,979 | 1,250 |
| 40 | 11 | 201 | 2,082 | x2.82 | 46 | 22 | 42 / 804 / 1,079 / 2,500 | 1,525 |
| 52 | 12 | 243 | 2,832 | x3.48 | 58 | 19 | 52 / 1,404 / 2,495 / 2,500 | 2,355 |
| 70 | 12 | 291 | 4,065 | x4.5 | 64 | 18 | 95 / 2,295 / 2,500 / 2,500 | 3,005 |
| 100 | 13 | 363 | 6,254 | x4.5 | 81 | 20 | 452 / 2,500 / 2,500 / 2,500 | 4,750 |

CASH ON HAND (buying nothing): day 12 1,387; day 30 7,232; DAY 52 27,018; day 70 51,652; day 100 96,270.
A DAY AROUND DAY 52: in 1,237 from jobs, 61 from hoards, 76 from spoils; out 57 for the night. Net about +1,320 a day.
ALL 100 DAYS: jobs 84,221 (83%), hoards 10,340 (10%), spoils 6,736 (7%); the night 5,177.
By day 70 the median job hits the one-job ceiling (2,500): every job a late company takes pays the most a job can pay.

His real 40,000 is half again the careful company's 27,018: he took the dearest jobs, sold what he won, ran more fights. Either way
the shape is the same: THE SPEND IS BATTLE BROTHERS' AND THE INCOME IS ABOUT TEN TIMES IT.

- THE SPEND IS IN LINE: 57 a night for twelve at day 52 against Battle Brothers' about 53 (530 crowns: a mixed twelve's wages,
  food and medicine at day 50, the research s1.4).
- THE INCOME IS NOT, for four reasons, each measured:
  1. CLOUT on pay ran in a straight line from x1 to x4.5 at 4,000 followers (renown.json pay_mult, TUNING 10/25: 'no formula
     printed'). Battle Brothers' own formula IS printed (the Game Guide, 'How much do they pay?'): (renown x 0.3%) ^ 0.39, never
     under 1.35, never over 2.7 (at 4,256). Ours paid a day-52 company x3.48 where Battle Brothers pays x2.3.
  2. A job's pay grows twice with the company. Its fight part is the worth of the bands it deals (JOBS NINE, rule 563), and
     the bands grow with the company's strength (the party math, Battle Brothers' own): 3,000 to 5,400 worth at day 52 against
     about 550 at day 12 (the medians above). Battle Brothers grows the party with the roster but NOT the pay ('Renown does not factor into
     contract difficulty, but it does factor heavily into contract rewards'; roster strength sets the difficulty only). So a
     late job was paid once for the name and again for the size.
  3. The one-job ceiling is 2,500 (job_pay.json most, ten car batteries). Battle Brothers' dearest contract is about 9,900
     crowns, 990 of ours.
  4. A boss's hoard (790 to 1,150) is computed at the old top of CLOUT (x4.5): each is ten of Battle Brothers' day-50 contracts.
- BATTLE BROTHERS AT DAY 50 (the research, s1.5): a 2-skull job pays 630 to 705 crowns (63 to 71 of ours), a 3-skull 915 to
  1,025 (92 to 103), the dearest kind 4,600 to 5,100 (460 to 510). Ours at day 52: p75 2,495, median 1,404.
- BATTLE BROTHERS' CASH (no source prints it; the designers' own ambition lines are the proxy, s1.6): a few thousand to
  10,000 crowns at day 50 (300 to 1,000 of ours), 10,000 to 30,000 at day 100 (1,000 to 3,000), and above 30,000 counts as rich
  (an event raises every wage). That is a company that buys its kit. Ours, buying nothing, holds 27,018 at day 52.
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

## 8. STEP 2: WHAT THIS LANE BUILT (BUILD 12/13r - THE LATE GAME IS WORTH IT)

1. THE MONEY AT BATTLE BROTHERS' CURVE (nothing a save holds is taken: every change is to what is paid from now on)
   - CLOUT on pay is Battle Brothers' own formula (renown.json pay_mult.value.curve; engine/bohemia_renown.js payMult): x1 for a
     nobody, a ramp to x1.35 at 720 followers, then (followers x 0.003) ^ 0.39, never over x2.7. Day 52's x3.48 is x2.3; day 70's
     x4.5 is x2.65.
   - THE PAY GROWS BY THE NAME, NOT BY THE SIZE (job_pay.json danger.by_company: from_strength 45, exp 1.1; engine/bohemia_job_pay.js
     fromDanger; slices/bohemia_job_danger.js hands the company's strength, and the town's screen carries it with the contract so the
     board's number is the number paid): the price a point of danger is held for a company up to strength 45 (the start's crew) and
     falls past it, so a stronger company's bigger band pays what the smaller company's band paid it (Battle Brothers: roster strength
     sets the difficulty, renown the reward). On one day, for one company, a harder job still pays more (rule 563 stands).
   - THE ONE-JOB CEILING is Battle Brothers' dearest contract at ten to one, 1,000 (was 2,500; the one table's band moved with it).
   - THE BOSSES' HOARDS are re-worked through their own rule and tool ('at least the hard job a company built for the bosses is
     offered', now as that company is paid it): 110 to 470 (were 790 to 1,150).
   - THE SINKS were already Battle Brothers' at ten to one (the shelves' worth, the retinue, wages x1.1 a level, food a man a night,
     implants at CLINIC ONE's endgame prices); with the income in line they are a chase again (s9).
2. THE CRISIS ON ITS OWN, AT OUR PACE (party_math.json crisis): warned on day 32 to 38 (+5 on NEW HERE), the war live 14 days
   after (day 46 to 52), the next 50 to 100 days after the last ends; both of Battle Brothers' strength floors kept, so a slow company
   still waits. Was warned 50 to 60, live 70 to 80: his day 52 was calm. CRISIS ONE's own gate re-aimed to the careful company read
   off the live board (it had a slower guess of our company).
3. GOALS THAT POINT AT THE NEXT BIG THING (records/target/bb/ambitions.json, eight new rows, each a Battle Brothers ambition page in
   the dump with its reward; slices/bohemia_company_goals.js late() hands their facts): THE NEXT BIG ONE (a boss still standing;
   Defeat Kraken), A NAMED SET (a named weapon, coat and helmet: the champions carry them; Named Item Set), A LEGEND FOUND (Discover
   Unique Locations), END IT (the crisis at his hand, on the list only while one is live; Defeat Civil War), TWELVE OF THEM, ALL DOWN
   (Win Against 12, 250), A MAN WITH THE GIFT (three stars in three stats; Have Talent, day 40), FIVE THOUSAND BANKED (Have 50,000
   Crowns), 8,000 FOLLOWERS (Invincible). The list no longer ends at 2,750 followers.
4. THE HUNT FOR KILLERS (rare_recruits.json hunt; slices/BOHEMIA_SETTLEMENT_SCREEN.html rareHunt): a post's slot holds a rare man at
   the table's 6 in 100 x the place (a fortress x1.6, a camp x0.6: Battle Brothers' great men stand by the kind of place) x the
   company's name (x1 for a nobody to x2 at THE LEGEND). At THE LEGEND a fortress's slot is a rare man 19 times in 100. A MAN WITH THE
   GIFT is the goal for it, and TWENTY MEN (already a goal) is the reason: 'the hurt can sit one out now', Battle Brothers' own.

## 9. BEFORE AND AFTER (the careful company, the live board after the danger reads; records/target/endgame_one/money_curve_before.json
## and money_curve_after.json; node tools/bohemia_endgame_one_the_money_curve.js)

| | before (main 1f33f28ba) | after (12/13r) |
|---|---|---|
| batteries at day 12 | 1,387 | 1,209 |
| batteries at day 30 | 7,232 | 2,918 |
| BATTERIES AT DAY 52 | 27,018 | 7,680 |
| batteries at day 70 | 51,652 | 13,238 |
| batteries at day 100 | 96,270 | 24,168 |
| the p75 job at day 12 / 30 / 52 / 100 | 176 / 587 / 2,495 / 2,500 | 113 / 128 / 286 / 377 (the war's contracts 755 to 1,000 from day 46) |
| a day around day 52, in | jobs 1,237, hoards 61, spoils 76 | jobs 193, hoards 15, spoils 76 |
| a day around day 52, out | the night 57 | the night 57 |
| the night against Battle Brothers' (12 men, day 50) | 57 against 53 | the same |

His real 40,000 was 1.48 times the careful company's 27,018; played the same way, the same company now holds about 11,400 at day
52. THE BAND the gate holds (TUNING's one table, section Z): day 52 2,000 to 9,000, day 100 4,000 to 30,000. Battle Brothers' careful
company is about 2,500 at day 50 (no source prints it; the designers' own ambition lines are the proxy: Have 10,000 Crowns offered
under 9,000 after Make Nobles Aware); ours runs a job every 1.9 days to its 3 (x1.6), the default start is FULL SHELVES (x1.5), and
rule 117 puts ours a little easier (x1.3): about 7,800, plus the bosses' hoards; by day 100 the war's contracts carry it further.

WHAT THE BATTERIES BUY NOW, AND HOW FAST: around day 52 the careful company nets about 227 a day (was about 1,320). One man's best
plain kit (a coat about 700, a helmet about 350, a weapon about 330) is six days of it (was one); twelve men's is 73 days; an implant
is 13 to 77 days. The shelves are a chase again, and a named set only comes off champions.

THINGS LEFT TO DO AT DAY 52 (before: the boards and nothing else; the crisis not yet warned; the goals ended at 2,750):
- the war is live (warned from day 32 to 38, live 46 to 52): sieges to break, convoys, the side he picks, the last fight;
- the goals go on: the next boss, a named set off the champions, a legend, END IT, twelve down, a man with the gift, five thousand
  banked, 8,000 followers (P3 of the gate: with the fourteen early goals kept, day 52 offers three of these);
- the hunt: the forts' halls deal a rare man x1.6, and the name doubles it by THE LEGEND;
- the money has somewhere to go: the best plain kit for twelve, implants, the retinue, his place.

## 10. PICTURES, AND HIS STANDING SCREEN LAWS (records/target/endgame_one/, the demo on a phone, upright and on its side)

- day52_feed_phone_portrait.png / _landscape.png: his day 52 walked there day by day from day 28 by the map's own crisis clock (a
  company of his size, strength 297), the early goals kept. THE phone in its corner on THE FEED: WHAT DO WE GO AFTER? A NAMED SET 0 OF
  3, TWELVE OF THEM, ALL DOWN 0 OF 12, THE NEXT BIG ONE 0 OF 1. On the way his best man told the war's rumours on his own (warned day
  39 on NEW HERE, told on days 43, 46, 49 and 52: 'Heard on the road: Two boys with new rifles and no idea how to hold them. Somebody
  is paying for an army.'; records/target/endgame_one/shots.json); in this picture the map's voice is held by a first-minute teach line
  ('Tap anywhere on the map...', TEACH's, there because the picture skips his first minute), so the rumours are on the FEED below the
  goals, not on the glass. Law 1 (every button on the phone): the goals are pressed on the phone. Law 2, law 3, law 8 (nothing pops
  up; text from a mouth): kept. Laws 4 to 7 and 9 to 16: nothing of this build is drawn on the map, in the fight or in a minigame.
- fortress_hall_legend_phone_portrait.png / _landscape.png: a fortress's hiring hall at THE LEGEND (4,000 followers), its slots at
  19.2 in 100 a rare man (the table's 6 x1.6 the fortress x2 the name; was 6 in every town and fortress at every name). This week's
  roll, a raided town's halved post of four, holds none (four slots at 19.2 is a rare man in about 57 weeks of 100); the first run of
  the tool, on day 1's week, dealt EMMETT NOVAK, ROAD RAIDER, RARE, LEVEL 3, POLE HOOK at the same hall. The hall is the town screen's
  own (STORE and UI lanes'); this build changed only how often a rare man stands in it.
