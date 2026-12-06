# ECONOMY TEN: PRICES SWING HARD, THE MEAT, THE CLINIC'S PARTS, THE ROUNDS (12/6/26)

BUILD 12/6z - PRICES SWING HARD, THE STALL SAYS WHY (33268fda9; its commit title says 12/6y, a letter CAMP SEVEN took in the
push race). The coordinator's VAMILY, in order: rule 528(b) (prices swing hard, the
stall and the feed say why, the green threshold held for UI NINE), rule 521 (the ammo pool's row), rule 522(c)(d) (the meat by the
kilo, its spoiling, mystery meat at the stew vendors), rule 524(f)(g) (the implants at the doctor we already have, the 1-in-10 risk).
Rule 512 held: no new script on any page, no page weight beyond a few lines (PAGES PUBLISH 802 of 900 MB, THE WEIGHT 9/0).

## 1. RULE 528(b): PRICES SWING HARD

PAOLO 12/6: 'one thing different than Battle Brothers for sure: fluctuate the price a lot more... if it's gonna be positive, it has
to really feel great, instantly; I don't want the +1, +4 profit; just show me red until it's really making a buck.'

MEASURED FIRST: a trade good's price at a town moved only by the town's size (0.95 / 1.02 / 1.10, plus 0.03 a working place beside
it), the standing (up to 0.15) and the town's Battle Brothers card (Market Day x1.25, Well Supplied -10%). A calm carry from the
maker to a town that does not make it paid about +10 in 100 (Battle Brothers' made-here 1.0 buy against 1.1 sell elsewhere); camp
to fortress +27. Under his green line (25 in 100) almost every calm carry is red: so the margin has to come from the swing, which is
what he asked for. A perfect trader with every maker's batch sold at the best fortress anywhere, no travel, made 122 a week.

BATTLE BROTHERS FIRST (rule 499(h)): its prices move by Settlement Situations: Ambushed Trade Routes +20% buying, +10% selling, -25%
items (bb_all/0054); Besieged +25% buying, food +100% (0234); Drought food +100%, -50% food items (0671); Good Harvest food -50%
(0888). So a trade good moves 10 to 25 in 100; only food ever doubles or halves.

THE REAL WORLD: Sarajevo under siege (1992 to 1995): a kilo of sugar at 70 marks on the black market in mid-1993 against about 2
before the war (Vreme News Digest); 'prices at the market usually went up when the roads to Sarajevo were closed' and the value of
goods fell when a convoy got in (the FAMA collection's oral histories, famacollection.org); the siege prices collapsed in June 1994
once a little movement opened (Christian Science Monitor, 20 June 1994, 'Sarajevo Market: Barometer of Normality'); Peter Andreas,
Blue Helmets and Black Markets (Cornell 2008). A cut-off town's prices move two and three times in days.

OURS (records/target/bb/stall_prices.json trade.swing, read only by engine/bohemia_stall_prices.js tradeSwing):

| cause | what | how much | how often |
|---|---|---|---|
| short | the town ran out of the good | x1.6 to x2.6 | 16 in 100 town-goods a 4-day period |
| glut | a load came in at once | x0.4 to x0.65 | 14 in 100 |
| robbed | a caravan bound here robbed (one maker's goods) | x1.6 | 12 in 100 towns a period |
| road_cut | the road to every maker of it is cut | x2 | the canon war (Cartel and Remnants) always; FACTIONS TWO's feuds on the clock |
| season | the valley's year (90-day seasons, day one summer) | charcoal x1.5 in winter, x0.7 in summer; hides, timber, candles, pills dear in winter; salt and linen dear in summer | always |

All of it multiplies the town's price for that good BOTH ways (what it charges and what it pays), held between x0.35 and x3.5. A
maker's own batch is half while its good is short and double in a glut. Only a good carried in from elsewhere feels a cut road or a
robbed caravan. Seeded by the map's code, the place, the good and the period: one game is one valley, a reload never re-rolls.
The dice are the name's hash put through murmur3's finalizer: MEASURED, the plain hash (FNV-1a) of names that differ only in the
last digit lands close together, and only 15 of 156 town-goods changed from day 0 to day 1 (about 39 should); mixed, 23 (the rest
roll calm twice), and the feed's news went from 0 to 1 a day to 7 to 14.

MEASURED ON A SEEDED VALLEY (13 places x 12 goods x 120 days): 1,774 town-goods at x2 or more, 2,010 at x0.6 or under, a loud move
(x1.4 or more, x0.7 or less) in 34.8 in 100. The sale never reaches what the same stall charges (S3: 18,720 checked).

THE PERFECT TRADER (every maker's weekly batch bought at the maker and sold at the best fortress in the valley the next day, perfect
knowledge, no travel): calm 122 a week; swung 965 to 1,707 (8 games, mean 1,332). That is the ceiling nobody reaches: he knows only
what he saw and heard (his map), a maker's batch is 1 or 2 a week, and a round of the towns takes days. A real carry he hears about:
one bar of pawnshop gold paid 53, sold at a town that ran out for 163 (+110). TUNING owns the knobs (short.mult, clamp) if the late
game's purse runs away; the job band still tops a board job at 300 and one job at 2,500.

THE STALL SAYS WHY: engine/bohemia_stall_prices.js tradeWhy gives the strongest cause as one sentence and a tag
('The road to the Remnants is cut: hides doubled.' / ROAD CUT: DOUBLED). The town screen (slices/BOHEMIA_SETTLEMENT_SCREEN.html,
inside __TRADE_GOODS_CARRIED__): tradeCtx hands the engine the day, the map's code, the roads cut and the caravans robbed
(S.valley, which the map fills: valleyFor(name).seed/.cut/.robbed); the good's line carries the tag in small red capitals (blue when
it fell); the strip says the sentence first when he taps the price.

THE FEED SAYS WHY: once a map day the map (slices/BOHEMIA_CITY_WORLD.html, the valley block, swingNewsToday from the feed's slow
beat) asks BohemiaStallPrices.tradeSwingNews for every loud move that started today (never yesterday's), fires the two strongest as
trade.swing (cause, good, town, the maker's page, now, was), and his map hears the town's price (mapPriceHeard, the hook nobody had
called). FEED's rows (tools/feed/BOHEMIA_FEED_ROWS.json, five kinds trade_road_cut, trade_robbed, trade_short, trade_glut,
trade_season, five lines each, draft) built into feed_kinds.json by FEED's own tool. The first look is the baseline, nothing said.
Driven on the demo (phone) after the dice were mixed and the web's roads joined: two moves fired every day for six days (day 1: the Mob out of linen x2.53, 15 -> 39; the Anarchists' pills in a glut x0.43, 61 -> 26; day 6: the Church out of salt x2.92, 38 -> 111), each heard on his map, nothing threw. Before the mix: the Cartel's roads cut = [Remnants]; over six days two moves fired,
trade.swing robbed (pills at the Blues, the Cartel's caravan, 44 -> 71) and glut (pills at the Reds, 61 -> 33); both towns heard on
his map; nothing threw. The feed's engine driven in node with the five causes: 'the Remnants caravan got hit on the way to Cartel.
salt is 67 batteries there, was 33 batteries.', 'nothing gets through from the Remnants. salt in Cartel went from 33 batteries to
67 batteries.'

THE ROADS CUT (roadsCutTo in the map): the canon war (engine/bohemia_between.js: permanent war, the Cartel and the Remnants) and,
from this build, FACTIONS TWO's web (BUILD 12/6h, BohemiaLeadersLive.roads: a feud cuts the road between two towns for its days).

## 2. RULE 528(a): THE GREEN LINE (UI NINE's, held in the one table)

This build first wrote its own (trade.profit_green and tradeProfit); UI NINE shipped the same rule in the same hour (BUILD 12/6p, THE
SELL SAYS WHAT IT MAKES: BohemiaStallPrices.sellRead over stall_prices.json sell_green_at 0.25, drawn on every sell box). ONE PLACE:
mine is retired before it shipped, and the one table now holds UI NINE's number (a ratio row, sell_green_at.value 0.25). The gate's
S7 holds his pills (75 -> 52) red through sellRead.

## 3. RULE 521: THE ROUNDS' ROW

Unchanged price, now named as the pool: stall_prices.json goods.rounds (six rounds for one battery; Battle Brothers' ammunition, 100
crowns for 50 points, is 0.2 of ours a round) with a pool block (one pool; every round fired one off it; a burst of six is six; sells
back at the stall's half). The one table's where-row names it; the sum a_fight_of_rounds: a gunline of six firing twelve each burns
72 rounds, 12 batteries. AMMO ONE (12/6f) built the pool and changed nothing in the table (its handoff agrees).

## 4. RULE 522(c)(d): THE MEAT, ON WORLD 27's CUT

WORLD 27 shipped the meat in the stash in the same hour (BUILD 12/6m, THE MEAT SELLS FRESH: a cut about 40 kilos, 3 at most a kill,
butchered in an hour, kept 24 hours, TURNING its last 6, mystery meat in a sack; carcass.json meat_stash and people.stash) with two
stand-in worths marked 'ECONOMY TEN' (10 a cut, 8 a sack, sold for a seventh at any counter: 1 or 2 batteries). MEASURED after the
rebase: the one table red on both (two battery numbers with no row). ONE CUT, ONE PRICE, so this build prices WORLD's cut and types
no second cut: stall_prices.json meat keeps only what is ECONOMY's, read by meatWorth and meatPays:
- per_kg by the beast (the fight's enemy ids, all 29 of carcass.json's kinds): bison, bull, shrub-ox, hog 5; goat, llama 4; mammoth
  3; camel, horse, sloth, bear 2; the big cats, dogs, wolves, coyote, hyena, the teratorn 1; default 2. The anchor: a man's night of
  food is half a kilo of meat (carcass.json) and 2 batteries (nightly_bill.json), so 4 a kilo; Battle Brothers' meat is dearer than its
  grain (Dried Lamb 105, Smoked Ham 95 against Ground Grains 50: bb_all/1608_Provisions), so the best is 5. Horse and camel about 5
  dollars a kilo against beef's 11 (2025 retail).
- buyers, a wholesaler's share of the cut's worth: a stall a quarter, the bar's kitchen 0.35, the stew pot 0.45 (the farm-to-retail
  spread on beef runs near half, USDA ERS), the town's size on top; a turning cut half; a hungry town up to twice.
- MYSTERY MEAT: 2 a kilo (Battle Brothers' Strange Meat sits with its cheapest food), a stew vendor pays 0.35, quietly; the stew vendors
  are the Mob (the Strip's stew, rule 388), the Homeless and the Cartel; the Church refuses it; anywhere else nobody takes it. The
  counter's three lines are drafts (WORDS).
- THE WIRING, at the root: slices/bohemia_carcass.js prices each cut through BohemiaStallPrices.meatWorth (the beast's kilo times the
  cut's kilos; the cut keeps its beast and its TURNING flag), and a cut is what a man carries (at most the 40 kilos, the rest left on
  the kill: a bison's 405 kilos of meat had made three 135-kilo cuts); the town screen's sellBack asks meatPays for a cut
  (meatSellBack). carcass.json's two worths are pointers now (priced_by), not numbers.
- the best kill there is (a bison, three 40-kilo cuts, fresh, at the Mob's fortress stew pot) 297, the board's best job 300; one cut
  at a town's stall 51 (26 turning), the bar 71, the stew pot 92; a fallen man's 32-kilo sack at the Mob's pot 25.
- OPEN FOR WORLD: the refusal drawn at the counter (meatRefused(it) says 'refused' or 'nobody'; the counter's lines are in
  stall_prices.json meat.mystery.words); until then a refused sack sells for the floor, as before.

## 5. RULE 524(f)(g): THE PARTS AT THE DOCTOR (PERKS SIX's, priced by the one table)

This build first wrote a clinic block and two calls; PERKS SIX shipped the clinic in the same hour (BUILD 12/6o, THE DOCTOR FITS THE
PART: engine/bohemia_implant_clinic.js over implant_clinic.json carried_at, a camp none, a town four, a fortress all five; the risk in
ours.json implant_fitting, 0.1 and 15 days, TUNING's; the parts' prices read from implants.json, never typed). ONE PLACE: mine is
retired before it shipped. The one table holds the five prices (implants[*].price, the camera eye 4,000) and its where-row now names
PERKS SIX's carried_at; the gate's S11 holds the clinic's price for every part to the table's.

## 6. THE QUEST LINES' PRICES (rule 525: 'ECONOMY prices the sausage')

QUEST LINES ONE (12/6k THE SAUSAGE MAKER, 12/6q TWELVE HANDS) priced its lines from the one table's own rows and wrote 'ECONOMY TEN's
to move': records/target/BOHEMIA_QUEST_LINES.json sits outside records/target/bb, so the sweep never saw it. Now held: the sausage
maker's 13 a body (a stall's half of its food, less his salt, smoke, casing and the Mob's cut) and 39 for 'a certain kind', the Mob's
40 for a name, the courier's 20, the jacket's 30 (band the_road); the twelve's buyout 300 (band big). KEPT as written: each is worked
from the table's own rows. FOUND, NOT MINE: a man's meat is two numbers (carcass.json 70 kg x 0.45 = 31.5 kg; the grinder's 62 kg x
0.27 boneless x 0.8 cured = 13.4 kg), named for BESTIARY, WORLD and QUEST LINES.

## GATES

PRICES SWING HARD 13/0 (new, registered; S1 to S12 and P1 planted: a flat swing and a green line at 0 read red). THE BATTERY TABLE
check clean: 813 numbers in 24 files (red on main after FACTIONS TWO's 12/6h: its three betrayal jobs' pays had no row; seeded, band job; three where-rows of mine added: the meat a kilo in a new band a_kilo, the swing's and the meat's ratios with UI NINE's green line; five sums: a_fight_of_rounds 12, a_kill_of_meat_at_the_stew 297, a_sack_of_mystery_meat 25, the_top_implant
4,000, a_trade_good_at_the_top_of_its_swing 238). THE BATTERY IS REAL 6/0, BUY VERSUS SELL 45/0, THE ONE BATTERY 10/0, THE SHOP BY
SIZE 12/0, THE SCRAP MILL 3/0 (node), THE FEED IS ALIVE 31/0, THE FEED HAS A MAX LENGTH 7/0, THE WEIGHT 9/0, PAGES PUBLISH 31/0,
DEMO IS CURRENT 16/0, THE LEADERS TALK 15/0 (my roads read its web), THE KILL GOES IN THE STASH 13/0 (WORLD 27's, with the cut priced by the engine). RED NOT MINE: THE FEED HAS A MAX LENGTH 6/1 ({leader} {otherleader} {third}, FACTIONS TWO's fills, no longest value in the gate). RED THE SAME ON CLEAN MAIN (run in a worktree of origin/main): TRADE GOODS CARRIED 16/4 (L7, the tile on the
good, both profiles); FEED STREAM B2/B3; THE PATCH LAYERS R2 (the fight page's hooks) and R5 (bohemia_sheets.js): no block and no
hook added by this build.

## NEXT

(c) WORLD: the counter's refusal of mystery meat (meatRefused, the words in meat.mystery.words); (d) a robbed caravan
the map SEES (its parties) handed in as valleyFor(name).robbed; (e) TUNING: the swing's knobs if the purse runs away (the perfect
trader's ceiling above); (f) ECONOMY NINE's NEXT (his B on the dog, CLOUT x4.5 vs 2.7, the yard's lessons, H7, the armoured dogs).
