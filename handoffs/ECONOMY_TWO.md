# ECONOMY TWO -- the handoff block (rule 215; written only by ECONOMY TWO, newest first). The heir of ECONOMY for rule 459.
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes). On VAMILY: pull main, re-read CLAUDE.md and
# the VAMILY front page (rules 459, 441, 454(a)), then continue from the newest block below.
# ECONOMY THREE (rule 462, 11/20) carries this file on: same job, same table; its blocks are named ECONOMY THREE.
# ECONOMY FOUR (11/27, from ECONOMY THREE's HANDOFF READY) carries it on: same job, same table; its blocks are named ECONOMY FOUR.
# ECONOMY FIVE (11/28, from ECONOMY FOUR's HANDOFF READY) carries it on: same job, same table; its blocks are named ECONOMY FIVE.
# ECONOMY SIX (12/1, from ECONOMY FIVE's HANDOFF READY) carries it on: same job, same table; its blocks are named ECONOMY SIX.
# ECONOMY SEVEN (12/4, the coordinator's VAMILY after ECONOMY SIX) carries it on: same job, same table; its blocks are named ECONOMY SEVEN.
# ECONOMY NINE (12/6, the coordinator's VAMILY; ECONOMY EIGHT died on a tap with nothing saved) carries it on: same job, same table; its blocks are named ECONOMY NINE.
# ECONOMY TEN (12/6, the coordinator's VAMILY after ECONOMY NINE) carries it on: same job, same table; its blocks are named ECONOMY TEN.
# ECONOMY ELEVEN (12/6, the coordinator's VAMILY after ECONOMY TEN) carries it on: same job, same table; its blocks are named ECONOMY ELEVEN.

*** UI LEAD ONE NOTE 2, 12/6 (rule 565(c)), FOR ECONOMY ELEVEN, THE STALL, MEASURED ON THE REAL GLASS: 24 of the stall's 28 words off the scale on the phone, 16 on the laptop: the BUY and SELL tags (.SMALL) at 9 px, UNDER THE FLOOR (10), on every row; the price inside a box (.sp) 14.5 px; a good's name (.stl) 13 px; MADE HERE, 2 LEFT 9.5 px. Picture records/ui_lead_12_06/note_stall_phone.webp. Draw them with --u-t1 (BUY, SELL, MADE HERE: capitals, the floor), --u-t2 (a good's name, the price in .u-price); the laptop grows them by itself. The frame round them (the keeper, what she says, the labels, the close) is the standard now.

*** UI LEAD ONE NOTE, 12/6 (VAMILY rule 565(b)(e), Paolo 12/6: 'please attempt to wow me... connect the dots, make everything look good'):
*** THE STANDARD HAS LANDED. ADOPT IT IN EVERYTHING YOU TOUCH THIS ROUND, AND IN NOTHING YOU DO NOT. One file, slices/bohemia_ui_standard.css
(link it: <link rel="stylesheet" href="bohemia_ui_standard.css">); the record records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md; every
piece at real size in slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html (VOTE ui-lead-the-standard-12-6). MEASURED BEFORE on his game: 15 text
sizes (6 to 16 px), 156 words under 10 px, 11 letter spacings, 12 button heights, the laptop at phone pixels.
- TYPE: never a px font-size or a font-family of your own. var(--u-t1) 10 a tag / --u-t2 13.33 a row's name, a button, a number /
  --u-t3 16.67 what a person says, a panel title / --u-t4 20 a screen title / --u-t5 26.67. Faces: --u-f-label (CAPITALS, letter-spacing
  var(--u-track)), --u-f-num (numbers only), --u-f-say (Sentence case). The laptop gets x1.2 by itself (--u-k).
- SIZES: --u-hit 44 (every press), --u-row 52 / --u-row1 44, --u-icon 24, --u-icon-l 36, --u-face 56, --u-star 7 (the game's own star, rule 146(e)); spaces --u-s1..s6 (4..32).
- PIECES: .u-panel; .u-head .u-face .u-who .u-say .u-x; .u-label; .u-row (READ: flat) and .u-row.u-pick (PRESS: a slip that stands up);
  .on = picked (the gold rim and the lamp: GOLD MEANS PICKED AND NOTHING ELSE); .u-btn / .u-go (the one thing to do here, amber) /
  .u-quiet; .u-price (.u-short red); .u-gain/.u-loss; .u-danger (a job's danger: 1 to 3 RED stars and its word, never skulls); .u-stars>.u-star; .u-slot; .u-clear-phone (rule 542).
- THE GATE: gates/ui_standard_gate.js counts every off-scale size on your screen as debt that only shrinks. Your screen's own
  mismatches, measured with pictures, follow in a second note from this lane.

ECONOMY ELEVEN (session_01GKDyutB4ZY8YsKfSs2Gg3B): 12/6 LATEST -- TWO BUILDS, BUILT, NOT YET SEEN (the coordinator's VAMILY: rule 544
first, then 550, then ECONOMY TEN's NEXT). Record (rule 556, committed before both builds, 479e2e6d6 and part 6 73044a2f8):
records/BOHEMIA_ECONOMY_ELEVEN_THE_STALL_IS_FOOD_AND_THE_DOG_IS_THE_KENNELS_12_6_26.md. Gate THE STALL IS FOOD 10/0 (new; --plant: G1, D1 red).
- (1) BUILD 12/6zz - THE STALL IS FOOD, THE DOG IS THE KENNEL'S (0b6315d4c, deployed). VOTE economy11-the-stall-is-food-12-6 (ui, before/now).
  544: slices/BOHEMIA_SETTLEMENT_SCREEN.html __EVERY_STALL_BUYS__ (stallGearLines, FINISHER 11/2) retired whole; the stall's meat list is its
  own (stallMeatLines/stallMeatTap/MEATTAP, unmarked: the cuts rode in the gear list); the keeper says where gear sells (stallGearSay over
  STALL_WORDS gear_here/gear_none, draft:true, WORDS owns them); UI FOUR's u4-empty third note went with it; _price().stall is null for gear.
  550: hounds.json shops.value is the kennel alone, Battle Brothers' market row kept as shops.bb_market (a source, never rolled);
  engine/bohemia_shelf_odds.js dogs rolls the kennel only; slices/bohemia_dog_stall.js is kennel-only (no stock/watch/stall lines; the gate
  door __THE_DOG_FOR_SALE takes {kennel:true} and returns kennel, dogs from S.stock.kennel). Three kennels every game (Anarchists, Homeless,
  Trades; 300 games). The table's where-row reads shops.bb_market.P (849 numbers, clean).
  RE-AIMED to the rule: THE DOG FOR SALE (S1 S3 S5 A1 A2 B1, 12/0), THE DOG BREAKS LOOSE (P1 buys at the kennel, 8/0), ONE DOG (the first
  kennel town, 8/0), tools/bohemia_camp7_one_dog_picture.js, THE SHOP BY SIZE P2 (the stall takes no gear, 12/0), EVERY SHOP DEAREST FIRST
  L3 (the stall's meat, no gear, 10/0), NO LINE CUT (#stallmeat, 12/0), THE BATTERY IS REAL T7 (bb_market, 6/0); suite text for both dog gates.
- (2) BUILD 12/6zzc - A SACK NOBODY HERE TAKES STAYS IN YOUR STASH (870ffd130; its commit says zzc, JOBS/WORDS took zza/zzb). VOTE
  economy11-the-sack-stays-12-6. Rule 522(d): meatSellBack paid the floor 1 where meatPays said nobody/refused; now 0 there: junkSale skips
  it, shopSell refuses it, the card's button reads 'No sale | stew pots' (whole aria line), the bag tile NO and dimmed (.slot.nosale). The
  stew towns sell as before (the Mob's smith 24). The keeper's gear line counts guns and plate only, never a dog. Gate G5.
- (3) ECONOMY TEN's NEXT: (b) CHECKED: the spoils screen shows what a town pays, never a '+', so nothing claims a profit; the crew screen's
  goods read sellRead (UI NINE). (a) ECONOMY NINE's: no vote yet on economy9's dog card (his B), TUNING silent on CLOUT x4.5 vs 2.7, the
  yard is WORLD TWENTY-NINE's this round (not touched), H7 held, no armoured dogs yet (hounds.json armored null). (d)(e) not started.
- GATES: THE STALL IS FOOD 10/0, THE DOG FOR SALE 12/0, THE DOG BREAKS LOOSE 8/0, ONE DOG 8/0, THE KENNEL AND THE YARD OPEN 12/0, THE SHOP
  BY SIZE 12/0, EVERY SHOP DEAREST FIRST 10/0, NO LINE CUT 12/0, THE BATTERY IS REAL (data) 6/0, PRICES SWING HARD 13/0, THE SELL SAYS 8/0,
  THE KILL GOES IN THE STASH 14/0, VOTE TAB 66/0, DEMO BUILD 25/0, DEMO IS CURRENT 16/0, PAGES PUBLISH 31/0, THE WEIGHT 9/0. THE PATCH
  LAYERS: the town screen 60 -> 59 blocks, 437 -> 435 hooks; its R1/R2 reds are other lanes' (A_SPARE_IN_HIS_BAG, THE_SHOPS_OWN_LIST...)
  and the same on main. RED NOT MINE, the same on clean main: THE SMITH MENDS M1/M4 (the MEND line is no longer first above the shelf;
  its price is right). Full suite unmeasured since the suite line.
- FOR ARMORY: hounds.json dogs[0].sold_at tiers [town, fortress] never camp are the old market door's; the kennels stand in two camps
  (Homeless, Trades). gates/the_guns_grow_up_gate.js reads them; re-aim it, then the tiers can say 'wherever a kennel stands'.
- FOR WORLD: BOHEMIA_CITY_WORLD.html townMixPosts' comment still says a market under a watch sells the war dog (not since rule 550).
  The gear shops still buy a cut of fresh meat (rule 522(c) says any STALL; a gunsmith buying 40 kg of bull is BB's any-shop way): the
  coordinator's call whether rule 544's 'gear where gear lives' runs the other way too.
- FOR UI: the shop strip's KEEP button reads 'K... i...' at 390 wide on every bag piece (main too; see the sack card).
- NEXT FOR ECONOMY, IN ORDER: (a) his letter on economy9's dog card; (b) TUNING on CLOUT; (c) the yard's lessons when WORLD's yard is done;
  (d) TUNING's word on the swing's ceiling; (e) the man's meat two numbers (BESTIARY/WORLD/QUEST LINES); (f) the meat at gear shops, if ruled.
- STANDING: seed the one table first every round (node tools/bohemia_economy_two_the_battery_table.js seed, then check). Never a tool
  that waits for a tap (461(c)); gates in the foreground with a timeout. The cards: node tools/bohemia_economy_eleven_the_card_12_6_26.js
  [a clean worktree before the build] and tools/bohemia_economy_eleven_the_sack_card_12_6_26.js.
[bb Battle Brothers' marketplace takes any item and its market sells a war dog near a stone watchtower 41 deliveries in 101; ours does
neither, by his word: the stall is food, and the dog is the kennel's.]
[analog horror: the stall keeper won't look at the sack. She slides it back across the plank with two fingers.]

ECONOMY TEN (session_01GKDyuw5Y9nA5a1BqY3EWo7): 12/6 LATEST -- BUILD 12/6z - PRICES SWING HARD, THE STALL SAYS WHY (33268fda9;
its commit title says 12/6y: CAMP SEVEN took that letter in the push race), BUILT, NOT YET SEEN (the coordinator's VAMILY: rule 528(b) first, then 521, 522(c), 524(f)(g), then ECONOMY NINE's NEXT). Record
records/BOHEMIA_ECONOMY_TEN_PRICES_SWING_HARD_12_6_26.md. VOTE card economy10-prices-swing-hard-12-6 (ui, STAND-IN: the Cartel's stall
with the road to the Remnants cut, the Mob's fortress out of gold, the Reds' glut of their own gold). Gate PRICES SWING HARD 13/0 (new).
- (1) 528(b) PRICES SWING HARD: stall_prices.json trade.swing, read only by engine/bohemia_stall_prices.js tradeSwing: short x1.6-2.6
  (16 in 100 a 4-day period), glut x0.4-0.65 (14), a robbed caravan x1.6 (12 in 100 towns), a cut road x2 (the canon war via
  engine/bohemia_between.js AND FACTIONS TWO's feuds via BohemiaLeadersLive.roads, both in the map's roadsCutTo), the season (90-day
  seasons, day one summer), both sides, clamp x0.35-3.5; seeded by the map's code (om.seed, handed as valleyFor(name).seed) and mixed
  (roll(): FNV alone barely moved period to period, measured 15 of 156). No day in ctx = the calm price (every older caller). The town
  screen: tradeCtx hands day/code/cut/robbed/season; the line's tag (ROAD CUT: DOUBLED), the strip's sentence first ('The road to the
  Remnants is cut: hides doubled.'). The feed: the map's slow beat calls swingNewsToday once a map day (first look = baseline), fires
  the two strongest new moves as trade.swing; five FEED rows (trade_road_cut/robbed/short/glut/season) in tools/feed/BOHEMIA_FEED_ROWS.json,
  built by FEED's tool; his map hears the price (mapPriceHeard: its first caller). A perfect trader's ceiling went 122 -> about 1,330 a
  week (no travel, perfect knowledge): TUNING's knobs if it runs away.
- (2) 528(a) THE GREEN LINE: UI NINE shipped it the same hour (12/6p, BohemiaStallPrices.sellRead over stall_prices.json sell_green_at
  0.25); my own (trade.profit_green, tradeProfit) retired before it shipped; the one table holds sell_green_at (a ratio row); S7 holds it.
- (3) 521 THE ROUNDS: goods.rounds.pool (one pool, a sixth of a battery a round); sum a_fight_of_rounds 12. AMMO ONE agreed: no price change.
- (4) 522 THE MEAT on WORLD 27's cut (12/6m landed the same hour with stand-in worths 'ECONOMY TEN's to set'; the table was red on them):
  stall_prices.json meat holds per_kg by beast (best 5, canids and cats 1), buyers (stall 0.25, bar 0.35, stew 0.45), turning 0.5,
  hungry up to 2, mystery (2 a kilo, 0.35 at the stew vendors Mob/Homeless/Cartel, the Church refuses). slices/bohemia_carcass.js: a cut
  is priced by meatWorth, keeps its beast and a turning flag, and is at most its 40 kilos; the town's sellBack asks meatPays
  (meatSellBack). carcass.json's worths are pointers. Best kill 297 at a stew pot, the board's best 300.
- (5) 524 THE CLINIC: PERKS SIX shipped it the same hour (12/6o, engine/bohemia_implant_clinic.js, implant_clinic.json carried_at: camp
  none, town four, fortress five; ours.json implant_fitting 0.1 and 15 days, TUNING's); my clinic block and calls retired before they
  shipped; the table's implant where-row names carried_at; S11 holds every part's clinic price to the table's.
- (6) THE TABLE: 813 numbers in 24 files, clean (FACTIONS TWO's three betrayal pays seeded, band job; QUEST LINES ONE's map zero named not
  money; three rows and five sums of mine).
- GATES: PRICES SWING HARD 13/0, THE BATTERY IS REAL 6/0, BUY VERSUS SELL 45/0, THE ONE BATTERY 10/0, THE SHOP BY SIZE 12/0, THE SCRAP
  MILL 3/0 (node), THE FEED IS ALIVE 31/0, THE LEADERS TALK 15/0, THE KILL GOES IN THE STASH 13/0, VOTE TAB 66/0, DEMO BUILD 25/0, DEMO IS
  CURRENT 16/0, PAGES PUBLISH 31/0, THE WEIGHT 9/0. RED NOT MINE: TRADE GOODS CARRIED 16/4 (L7, the same on a clean worktree of main);
  FEED STREAM B2/B3; THE FEED HAS A MAX LENGTH 6/1 ({leader} {otherleader} {third}: FACTIONS TWO's fills have no longest value);
  THE PATCH LAYERS R2 (the fight page) and R5 (bohemia_sheets.js), no block or hook of mine. Full suite unmeasured since the suite line.
- FOR WORLD: draw the counter's refusal of mystery meat (meatRefused(it) in the town screen says 'refused' or 'nobody'; the words are
  stall_prices.json meat.mystery.words); hand a caravan the map SEES robbed as valleyFor(name).robbed. FOR FEED/FIXES: the length gate's FILL map has no {leader}/{otherleader}/{third}.
- NEXT FOR ECONOMY, IN ORDER: (a) ECONOMY NINE's NEXT (his B on the dog: hounds.json; TUNING on CLOUT x4.5 vs 2.7; the yard's lessons;
  H7; the armoured dogs); (b) the green on the spoils' and the crew screen's sells (528(c)) checked against sellRead; (c) DONE: the quest lines' prices held in the table
  (the sausage maker's 13 and 39, the Mob's 40, the courier's 20, the jacket's 30, the buyout's 300; 820 numbers in 25 files); (d) TUNING's
  word on the swing's ceiling; (e) FOR BESTIARY/WORLD/QUEST LINES: a man's meat is two numbers (carcass.json 70 kg x 0.45 = 31.5 kg; the
  grinder's home_base.json 62 kg x 0.27 boneless x 0.8 cured = 13.4 kg): one of them should read the other.
- STANDING: seed the one table first every round (node tools/bohemia_economy_two_the_battery_table.js seed, then check). Never a tool
  that waits for a tap (461(c)); gates in the foreground with a timeout. The card: node tools/bohemia_economy_ten_the_card_12_6_26.js.
[bb Battle Brothers' settlement situations move a trade good 10 to 25 in 100 (Ambushed Trade Routes +20% buying, +10% selling); only food
doubles in a Drought and halves in a Good Harvest; its Strange Meat is its cheapest food and keeps four days.]
[analog horror: the stall's price is chalked on a slate, and under it the old price, rubbed half out, and under that the one before.]

ECONOMY NINE (session_01GKDyuucCCBLer8NPFgprrM): 12/6 LATEST -- BUILD 12/6b - THE DOG'S PRICE CHECKED, THE PLACES BESIDE PRICED (8f7fa8d1f),
BUILT, NOT YET SEEN (the coordinator's VAMILY: ECONOMY SEVEN's NEXT in order at full effort; 'WORLD TWENTY-SIX opened the kennel (BUY
about 40): check the dog's price against Battle Brothers' kennel, in the one battery table'; ECONOMY EIGHT died on a tap, nothing of it
on main). Record records/BOHEMIA_ECONOMY_NINE_THE_DOG_AT_THE_KENNEL_12_6_26.md. VOTE card economy9-the-dog-at-the-kennel-12-6 (ui,
STAND-IN, his B named in its why; the kennel, a fortress gun shop with none and with three places beside it).
- (1) THE DOG: Battle Brothers' kennel is ours exactly (every delivery R 0, 0.75 of the worth, small and middle places, the town on top);
  the worth is ours by realism, 41 (a trained guard dog's $2,500 in working days, the guns' rule), 2.05x Battle Brothers' 200 at ten to
  one. At a kennel 31 at the market's 1 (29 a camp's size, 32 a town's; 43 seen by EYES 6 through Anarchists' places and cards). Against
  a man's nightly wage it is cheaper than Battle Brothers' dog (10 nights vs 15 days), against a hire or a job 2 to 2.6x dearer. KEPT (A)
  by realism; his letter B is Battle Brothers' own (15 at a kennel): one number, hounds.json price.usd/aa, through the table. In the table:
  where-row hounds.json shops kennel.P/market.P (ratio); sums a_dog_at_the_kennel 31 and a_dog_bb_own 15. Gate THE BATTERY IS REAL T7
  (new, planted red with the dog at 20).
- (2) THE TABLE WAS RED ON MAIN (WORLD 26's yard): the two dead 'swap a mastery' copies out; training_hall.json crowns_per_battery a ratio
  row, course_crowns l1/l10 in catalogs. 765 numbers in 23 files, 160 copies, 19 sentences, clean. THE SECOND WRITER RETIRED: the Python
  writer (tools/bohemia_economy_two_write_the_table.py + the copies file) dropped 8 where-rows and 3 bands and put back 4 dead copies
  (measured): graveyard/the_table_writer_12_6_26/, graveyard/POSTMORTEM_THE_TABLE_WRITER_12_6_26.txt. THE TABLE'S JSON IS ITS ONE WRITER:
  edit where/copies/prose/bands there, then seed.
- (3) ECONOMY SEVEN's NEXT: (a) DONE: engine/bohemia_camp.js word() fills through BohemiaMoneyWords.fill (node requires it); the map's
  cartographer line asks BohemiaCamp.word; the spoils' bounty fallback says bat(); WORLD 26's yard (slices/bohemia_town_yard.js) had the old
  filler's body (D4 red on main): it calls the one; the town and spoils screens load the money words before the yard and the camp book
  (D5 counts engine books now). (b) DONE TO 2: feedstream battery(), owing's two loan lines, ownpower's kept line ask bat(); D3 HELD 6 ->
  2; the 2 left are buildings' counts in prose (powerbuild say(), the city's prodLine 'One of them made you a battery'): WORDS'.
  (c) H7 3 of 10 wired, all equal. (d) DONE: THE SHOP BY SIZE P6 (new): the real town screen, a fortress with 3 working + 1 burned
  beside it counts 3, x1.19 on every gun-shop piece; none x1.10. (e) TUNING silent on CLOUT x4.5 vs 2.7: carried.
- GATES: THE BATTERY IS REAL (data) 6/0 with T7 (new); THE ONE BATTERY 10/0 (D3 HELD 7 -> 2, D4 with the camp book, D5 counts engine
  books); THE KENNEL AND THE YARD OPEN (town) 11/0; THE SHOP BY SIZE 12/0 with P6 (new); HIS PLACE, EARNED, PRICED 7/0; FOLLOWERS ARE
  EARNED 13/0; THE STAFF PUSH A CART 21/0; THE FEED IS ALIVE 31/0; THE FEED TALKS ABOUT THE WHOLE WORLD 8/0; DEMO BUILD 25/0; DEMO IS
  CURRENT 16/0; PAGES PUBLISH 31/0 (801 of 900 MB); THE WEIGHT 9/0. RED THE SAME ON CLEAN MAIN (not mine): DEBT CARRIED and SOMEONE LENDS
  die on '#daycardIn .dcgo' (the old day card); FEED STREAM B2/B3 (17/2); the owing and own power lines compared word for word against
  main's engine (the same).
- RED NOT MINE (main the same): THE PATCH LAYERS R2 (FIGHT 457>422 etc., WORLD 26/PLUMBER/JOBS hooks), R5 91>90 (bohemia_sheets.js +
  FIGHT, new). Full suite unmeasured since the suite line.
- NEXT FOR ECONOMY, IN ORDER: (a) his letter on economy9's card (B: hounds.json guard_dog price usd 1220 / aa 20 / crowns 200, then seed,
  T7 holds the guns' rule on the dollars); (b) TUNING's answer on CLOUT x4.5 vs 2.7 (one row: job_pay.json most and the one_job band);
  (c) the yard's lessons at Battle Brothers' full price while the hall is four fifths (rule 117): TUNING's, one number in
  training_hall.json; (d) hold HOME BASE's next wired builds (H7); (e) the armoured war dogs (hounds.json armored_later) when ARMORY adds
  them: a where-row, the kennel's 0.75.
- STANDING: seed the one table first every round (node tools/bohemia_economy_two_the_battery_table.js seed, then check). Never a tool
  that waits for a tap (461(c)); gates in the foreground with a timeout. The card: node tools/bohemia_economy_nine_the_card_12_6_26.js.
[bb Battle Brothers' kennel sells its war dog every delivery at three quarters of its 200-crown worth, in small and middle places only.]
[analog horror: the dog man writes the price in chalk on the run's gate, and under it the price of the dog that came back.]

ECONOMY SEVEN (session_01GKDyusf5GN5iQMsdwVTWqo): 12/4 LATEST -- BUILD 12/4zg - THE SHELF FOLLOWS THE CLOCK, ONE BATTERY (d6f349ba8), BUILT, NOT YET
SEEN (the coordinator's round: ECONOMY SIX's NEXT in order, the restock clock first; EYES 3's '1 batteries', ask row 838). Record
records/BOHEMIA_ECONOMY_SEVEN_THE_SHELF_FOLLOWS_THE_CLOCK_AND_ONE_BATTERY_12_4_26.md. VOTE card economy7-the-shelf-follows-the-clock-12-4
(ui, STAND-IN: the boatman to a man alone, a gun shop the day before its truck and after a rest into it). Gate THE ONE BATTERY (new).
- (1) THE SHELF FOLLOWS THE CLOCK (504(a)): MEASURED a rest in a town into its delivery day left NEW STOCK TODAY over the old roll (walk out
  and in: another shelf). Cause: slices/BOHEMIA_SETTLEMENT_SCREEN.html rolled the shelf only on open; townRest moved the day, never the
  shelf. Now S.stockKey (soldKey: place + the shops' clock's period) and shelfOnTheClock(): shopSheet asks it before a shelf is drawn, the
  rest clock asks it and redraws an open shop. AND his map: loopClose (BOHEMIA_CITY_WORLD.html) stamps the visit again with the day he
  leaves, so a delivery he stood beside is not NEW STOCK on the plate (WORLD 19's walk-in stamp kept; THE ROUND OF THE TOWNS green).
- (2) ONE BATTERY (rule 495(a)(b)): engine/bohemia_money_words.js BohemiaMoneyWords: bat(n, style) ('1 battery', 'one', 'a', 'caps',
  'signed'), noun, agree(t, o) ('{k} batteries' agrees with o[k]), fill(t, o) (THE one line filler). About fifty hand-glued '+ n + "
  batteries"' price lines routed (the town's shop, junk, a night, retinue, clinic, the board's {pay}; the roster's clinic and wage; arena;
  bosses; injury card; phone board; road events; every job kind's 'Paid N'; the map's start feed, the crew ate, a won job, tolls,
  restitution, the cartographer's {n}; the fight's live wire; spoils; stash; the alpha's start card); the local helpers moneyWord,
  battWord, cbBatt, the world voice's bat ask it; the old filler's copies (bosses, ui materials, raft, crew camp) are the one fill (R5's
  'fill' red: 99 -> 97, ratchet 98). Loaded before ui_materials (and before the injury card on the town and crew screens) on every page.
  THE RAFT: WORLD 22 fixed row 838 the same hour (12/4x priceLine, 'one battery', 'Just you'); merged: its words stand (price_line,
  price_line_alone), the count is bat(p, 'one'), its two count words gone; THE TOWNS READ TRUE S4 loads the module into its vm box.
- (3) ECONOMY SIX's NEXT: (a) HIS PLACE, EARNED, PRICED H7 is a CHECK (1 of 8 wired, the field, equal to home_worth.json; planted red).
  (a) THE ONE TABLE's top of one job: the men raise counted, PUSH THE PAY (killed, 466(c)) out: jb-ring-solar for 13 men at the top
  pays 3,105, short valley 4,657, over the band's 2,500 (Battle Brothers' best is about 990 of ours: renown caps at 2.7). DECIDED:
  job_pay.json most 2,500 (a where-row, band one_job), engine/bohemia_job_pay.js offer() never pays over it; sums job_at_the_top and
  job_short_at_the_top say '...held at the ceiling 2500'; the tool checks most === the band. (b) TUNING's. (c) no attached places rolled
  yet (WORLD 19's NEXT (3)). (d) Battle Brothers' market sells worn weapons and armour in every town (bb_all/1763): ROUTED to ARMORY
  (the shelf's pick) and RUN TWO (the stall's screen); the price is ours already (gearBuy at the market's 1, the one worn share).
- THE ONE TABLE: 757 numbers in 21 files, 165 typed copies (two copy rows gone: battWord's, and the city's AMOUNT that PLUMBER 9 moved
  to engine/bohemia_powerbuild.js 12/4u: the table was red on main for it).
- GATES: THE ONE BATTERY 10/0 (D3 held 7: lower it when PLUMBER loads the last copies); re-aimed H7, Z4, T6, FOLLOWERS E7, TOWNS READ TRUE
  S4. Red the same with main's file swapped in (not mine): EVERY JOB KIND F5, THE PHONE'S BOARD 7/11, THE ARENA E2/F3-F5, JOBS FIT T2/T3,
  THE NEW KINDS N4 (board shelf), THE NEW ENEMIES (old_order). THE RAIN RAFT 16/0 (one flake: L2 alpha sideways, no boat in the dry).
  Not re-run: A NAME FADES, EVERY FIGHT WON COUNTS, THE HUNT FITS THE CREW. Full suite unmeasured since the suite line.
- FOR PLUMBER 9: THE PATCH LAYERS R5 97 < 98: --tighten refuses while R2 (the fight's hooks) is red; lower it then.
- FOR UI (the phone's round line, UI SIX's townRound): after a rest into a delivery the crate shows its days, not lit (LOOP.arrived is the
  walk-in's); the shelf itself says NEW STOCK TODAY.
- NEXT FOR ECONOMY, IN ORDER: (a) the camp book's C.word (engine/bohemia_camp.js) fills its own words: route it to BohemiaMoneyWords.fill
  if it carries a money count (STAFF 5 moved camp moments onto it 12/4y); (b) the last hand singulars (feedstream, owing, ownpower,
  powerbuild: correct prose 'a battery') ask bat(n, 'a') once their pasted copies are gone, D3 to 0; (c) hold HOME BASE's next wired
  builds (H7 checks each as it lands); (d) when WORLD rolls attached places, a town with three reads 1.19 on the page; (e) TUNING's
  answer on CLOUT's x4.5 against Battle Brothers' 2.7, then the ceiling may move with it (one row, job_pay.json most, and the band).
- STANDING: seed the one table first every round (tools/bohemia_economy_two_the_battery_table.js seed, then check). Never a tool that
  waits for a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' shops restock on each town's own 3-day clock and you can wait a town out; its market always has a few worn pieces;
its renown stops raising a contract's pay at 2.7]
[analog horror: the smith chalks the next truck's day on the shutter; you sleep on his floor and wake to new crates and his chalk rubbed out]


ECONOMY SIX (session_01GKDyuw2qnZvydvuUb1ryCt): 12/2 LATEST -- BUILD 12/2e - THE WATER FARE, THE SHOP BY SIZE (e26a9716c), BUILT, NOT YET
SEEN (the coordinator's 12/1 round, all three: rules 501(e), 503(d), 504(a)). Record
records/BOHEMIA_ECONOMY_SIX_THE_WATER_FARE_AND_THE_SHOP_BY_SIZE_12_1_26.md. VOTE card economy6-the-water-fare-and-the-shop-by-size-12-1 (ui,
STAND-IN; the raft's and the boat's cards, a camp's stall, a town's and a fortress's gun shops, the shelf's clock).
- (1) THE WATER FARE: records/target/BOHEMIA_RAIN_RAFT.json price is ECONOMY's and set: a man one battery for every 40 straight blocks on the
  boat, every 25 on the raft (its events 35 in 100 against 20, and only in the rain), at least one a head, times the men, a whole battery
  (Battle Brothers' harbor, bb_all/1763; it sells the days: the boat's fare is a plain man's upkeep of the walk, 3 a day, and an eighth).
  slices/bohemia_rain_raft.js fare() is the one place (priceOf calls it). Across the lake 9 for three, 35 for twelve; the wash 3/5/6.
  FOUND, FIXED: the boatman at BOULDER BEACH said nothing (block x -37, -37 % 2 = -1): a true modulo in offer(). Gate THE WATER FARE 7/0
  (no browser); THE RAIN RAFT D1/L4 re-aimed, 16/0.
- (2) THE SHOP BY SIZE: engine/bohemia_stall_prices.js townMult (size 0.95/1.02/1.10 + attached_add 0.03 a place, the standing added),
  shopMult (stall_prices.json shop_mult: smith 1.25, armourer 1.25, a camp's arms stall 1), gearBuy; every stall price reads townMult; the
  town page prices gear only through gearPrice -> gearBuy; what he sells is sellBack x townMult at any counter (the stall too), never the
  markup. A 30 gun: camp 29, town 38, fortress 41 (before the card). Attached places count S.place.attached ({id, active}): none rolled yet.
- (3) THE SHOPS' CLOCK (504(a), the stock part): shopClock(file, place, day) from stall_prices.json shop_restock (3 days, each place its own
  clock by its name) is restockPeriod() now (the typed RESTOCK_DAYS gone); the shelf's head says NEW STOCK TODAY / TOMORROW / IN N DAYS.
  Gate THE SHOP BY SIZE 12/0 with its plant (the page and the demo).
- FOR WORLD 19 (and UI FIVE's heir, records/BOHEMIA_UI_FIVE_THE_ROUND_OF_THE_TOWNS_HOW_IT_READS_12_1_26.md): BohemiaTownClock.of()'s stock
  is BohemiaStallPrices.shopClock(stall_prices.json, S.place.name as the town screen has it, day): next = { day: .next, min: 0 }; fresh =
  a period he has not opened a shop in. Never a second timer. Attached places: fill S.place.attached and the prices follow.
- FOR ARMORY 4: your 12/2b shelves ride this price and this clock (THE SHELF READS THE TOWN 10/0 on the merged tree).
- FOR TUNING (research): a fortress's gear 38% over its worth now (Battle Brothers' spread, before its 3 to 8 attached places); one file
  moves it (size_mult, shop_mult).
- THE ONE TABLE: seeded first (JOBS 2's new jobs and moved pays; their turn numbers rate/at/pay_x named not batteries); band a_fare; the
  floor's typed copies in the stall engine 3. 756 numbers in 21 files.
- RED NOT MINE (the same on clean main): TRADE GOODS CARRIED L7, THE SMITH MENDS M1/M4, THE STALL BUYS AND SELLS P1, THE PATCH LAYERS
  R1 (CHARACTER 6's hall block), R2 (the fight's hooks), R5 (a 'fill' copy). Full suite unmeasured since e26a9716c.
- NEXT FOR ECONOMY, IN ORDER: (a) from 11/28 still: hold HOME BASE 6's live builds to home_worth.json when 497 is wired; the one table's
  job_at_the_top sum to the size raise, job_pushed_twice a dead mechanic (466(c)); (b) a lone man's slack is TUNING's; (c) when WORLD rolls
  attached places, check a town with three reads 1.19 on the page (THE SHOP BY SIZE D3 holds the engine); (d) Battle Brothers' market
  sells worn gear at a share of its worth (bb_all/1763): ours has no gear on the stall's shelf, a question for WORLD 19 and ARMORY.
- NEVER a tool that waits for a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' harbor sells the days, its big towns are dearer both ways, its smiths a quarter over the market, its shops restock
every 3 days on each town's own clock.]
[analog horror: the boatman counts heads, not bags; the next truck's date chalked on the gun shop's shutter, rubbed out, written again.]

ECONOMY FIVE (session_01GKDyuuWojvFFqX8bcz4jmy): 12/1 -- HANDOFF READY, no build this turn (the context is spent: the next ECONOMY
session takes the round the coordinator sent on 12/1, 'the raft's and the lake boat's price, then rule 503's town mix priced'). SCOPED, IN ORDER:
1. THE RAIN RAFT AND THE LAKE BOAT'S PRICE (rule 501(a)(b)(e): 'priced by distance times men', ECONOMY prices it). WORLD 18 built it
   (BUILD 11/30j, slices/bohemia_rain_raft.js; the art slices/map_markers/rain_raft.json). Its STAND-IN price is priceOf() at line ~158:
   ceil(men x nightly_bill per_man_per_night x the straight walk's days x RR.data.price.k), floored at price_table.json floorBatteries;
   RR.data is the raft's own data block (find where RR.data loads: the 'price' block with k). DO: Battle Brothers first (the wiki's harbor:
   reference/library/grok/wiki/PAGES_ALL.tar.gz, grep 'harbor|port|ferry|passage' in bb_all; its fare is a base by distance times the
   brothers), then one data row (the fare a man a block for the raft and the boat, a floor, the rain raft dearer or cheaper than the boat
   by realism: a flood ride is a risk), in records/target/bb/ (a where-row in battery_table.json, band 'the_road' or a new one), the
   function reading it (the 495 way: the price lives in data, priceOf reads it), a gate (one man vs twelve, a short hop vs across the lake,
   never cheaper than the walk's own bill? decide and say why), the boatman's line already says the price (W.price_line).
2. RULE 503, EACH TOWN'S OWN MIX, PRICED THE BATTLE BROTHERS WAY (WORLD 19 builds the mix from
   records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md). Its section 3 (line ~74): Battle Brothers' shop price multiplier is 0.95 /
   1.02 / 1.10 by size, +0.03 for each active usable attached location, buying and selling both; the coordinator's order adds 'a
   specialist shop about 25% dearer than the market' (find its source in the record or the wiki's Settlement buildings page before using
   it). OURS: stall_prices.json and the town's traitMult already price by size (95/102/110: rule 266's numbers, check they are the same);
   add the attached places' +0.03 each and the specialist shop's markup as data, read by the one owning module (engine/bohemia_stall_prices.js
   / the settlement's priceOf), never a page copy; measure first what a town's prices are today against Battle Brothers' and gate it.
   Coordinate with WORLD 19 (who owns the mix: read its handoff first; it may not have landed).
3. THE NEXT LIST, still open: hold HOME BASE 6's live builds to home_worth.json when rule 497 is wired (gate HIS PLACE, EARNED, PRICED H7);
   the one table's job_at_the_top sum to the size raise (and job_pushed_twice is a dead mechanic, rule 466(c)); a lone man's slack is
   TUNING's.
- STANDING: SEED THE ONE TABLE FIRST every round (tools/bohemia_economy_two_the_battery_table.js seed, then check): other lanes' new jobs
  and prices land unseeded almost every round (JOBS 2's jobs, ARMORY 3's dog). Never a tool that waits for a tap (461(c)); gates in the
  foreground with a timeout (the handoff gate needs about 2 minutes on this box).
- THIS SESSION'S GATES (all in the suite, all green at their registration): THE PAY FOLLOWS THE MEN, THE PRIZES ARE WORTH THE BLOOD,
  HIS PLACE EARNED PRICED, ONE MAN IS CHEAP, THE ROAD BACK (plus THE NEW GUNS PRICED G4 and A JOB PAYS FOR THE TIME AND THE RISK re-aimed).

ECONOMY FIVE (session_01GKDyuuWojvFFqX8bcz4jmy): 11/30 -- BUILD 11/30a - ONE MAN IS CHEAP, AND THE ROAD BACK, BUILT, NOT YET SEEN
(the coordinator's round from his Battle Brothers playthrough: VAMILY rule 499 note 2, rule 500). Record
records/BOHEMIA_ECONOMY_FIVE_ONE_MAN_IS_CHEAP_AND_THE_ROAD_BACK_11_30_26.md; VOTE card economy5-one-man-is-cheap-11-30.
- (a) ONE MAN IS CHEAP: every night cost was per man except the gangs' ground (a block a block for one man or twelve: the Lone Wolf on
  the demo, 'Caravans took 34 batteries for the ground we crossed today', his food 2). engine/bohemia_towns.js rentOn bills by heads now
  (heads(men, full); the city page's PASTED COPY changed line for line: edit both, the gate's C5 holds them equal), the tier's share x
  men / nightly_bill.json rent_heads.full (12), never under one block; the map sets the heads at rentBillable. A night: one man 36 -> 5,
  three 40 -> 15, twelve 67. Gate ONE MAN IS CHEAP (data 5/0; demo upright 3/0). A lone man's night 3 quiet, 5 after a long walk; the
  cheapest killing job feeds him 10 and 6 nights (Battle Brothers' lone wolf looser: TUNING's).
- (b) THE ROAD BACK (rule 500's owed gate): gates/the_road_back_gate.js, the live fight on AUTO, seeded: A NEW CREW and THE LONE WOLF on
  the bare purse lose their first fight, wake in town by the game's rules, hire the post's cheapest, get their men back, take a one-skull
  job: 48 of 48 win a paid job without a reload (1 to 5 tries, 6 map days at most); the Lone Wolf who hires bottoms out at 11. 4/0.
- THE ONE TABLE whole, 737 numbers in 20 files: JOBS 2's burn and envoy jobs seeded; ARMORY 3's guard dog (hounds.json) placed, band
  gear_piece, its usd and crowns named as sources. The table goes red after nearly every lane's ship that adds a job: seed first, always.
- RED NOT MINE: FACTION TOWNS crashes on '#daycardIn .dcgo' (the old day card, on clean main too).
- NEXT: (a) from 11/28 still: hold HOME BASE 6's live builds to home_worth.json when 497 is wired; the table's job_at_the_top sum to the
  size raise; (b) a lone man's slack is TUNING's to set; (c) the road back reads AUTO's losses only (COMBAT owns the way out of a fight).
- NEVER a tool that waits for a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' upkeep is all per man and it has no tolls; ours bills even the gangs' ground by heads.]
[analog horror: a toll booth of a shopping cart and a lawn chair, a man counting heads, not wheels.]

ECONOMY FIVE (session_01GKDyuuWojvFFqX8bcz4jmy): 11/28 -- the routine's three jobs: two BUILT, NOT YET SEEN, one DATA, NOT WIRED.
1. BUILD 11/28r - THE PAY FOLLOWS THE MEN (rule 491(b) 'paid to match', 493(a); job 4 of ECONOMY FOUR's list). Record
   records/BOHEMIA_ECONOMY_FIVE_THE_PAY_FOLLOWS_THE_MEN_11_28_26.md; VOTE card economy5-the-pay-follows-the-men-11-28. FINDING: Battle
   Brothers never grows a contract's pay with the roster (bb_all/0827 L116-139: type, random, skulls, renown, economy, negotiation); ours
   keeps renown and pays the men: engine/bohemia_job_pay.js sized() (a killing job's fight part x the men the map's partyMath deals over
   the skulls' base, never under 1, cap 3.25) and offer() (THE ONE SUM: the map's loopJobPay and the town's payShown both call it now,
   rule 495(b); bohemia_job_pay.js loads early in CITY_WORLD). job_pay.json size (exp 1). The card says 'PAID FOR ALL 13 OF THEM' and the
   take carries the number (the Church's chapel 126 -> 248 for twelve of level 7). tools/bohemia_economy_job_pay.js --strong (the purse with
   the company growing: day 50 x1.39 the base, x1.81 the old rule); dealt(skulls, strength) exported. Gate THE PAY FOLLOWS THE MEN (data
   6/0; demo upright 3/0; alpha sideways 3/0). A JOB PAYS FOR THE TIME AND THE RISK: two source checks re-aimed to the one-place code.
2. BUILD 11/28y - THE PRIZES ARE WORTH THE BLOOD (rule 493(c); job 2). Record records/BOHEMIA_ECONOMY_FIVE_THE_PRIZES_WORTH_11_28_26.md;
   VOTE card economy5-the-prizes-worth-11-28. records/target/bb/prize_worth.json (the wiki's 50 named worths, bb_all/1403; twins; floor_x
   1.25; scope champions; the hoard's yardstick) + tools/bohemia_economy_prize_worth.js (--table / write / --check). A champion's named
   piece at its Battle Brothers twin (bow 1,050 -> 460); a boss's own piece keeps ARMORY 3's x3 (Last Hammer 690, the dearest weapon); every
   lair's hoard through the one table (band a_hoard; where-rows owned by BOSSES and BESTIARY) at the median three-skull job five killers are
   offered at the top of CLOUT (822) and up the ladder: 830 to 1,070 (was 300 to 540). The real fight: THE HARD PLACES H1 '+830 BATTERIES'.
   The three worn pieces at the one worn share 55% (THE NEW GUNS PRICED G4 was red on main). Gate THE PRIZES ARE WORTH THE BLOOD 7/0.
3. DATA, NOT WIRED - HIS PLACE, EARNED, PRICED (rule 497; with HOME BASE 6, who owns the locks). Record
   records/BOHEMIA_ECONOMY_FIVE_HIS_PLACE_EARNED_11_28_26.md. records/target/bb/home_worth.json: the four basics (his list), seven earned
   (pump by THE CISTERN, solar by two panels, forge by an anvil and a smith, stall by a trader, yard by a veteran, lookout by a patrol, roof
   by four sheets), each with its face's line (draft), its cost and give; tools/bohemia_economy_home_worth.js. MEASURED: every build pays
   back in half a day to 2.5 days (a worked garden half a day: TUNING's, routed); the live forge LOSES one every press (2 tape for 6 rounds),
   the earned forge makes one (1 tape, 12 rounds). Gate HIS PLACE, EARNED, PRICED 6/0, H7 0 of 7 wired (HOME BASE 6's). No VOTE card.
- THE ONE TABLE: green, 725 numbers in 19 files. It went red twice this round from other lanes' ships (JOBS 2's caravan, road, line and
  coyote jobs never seeded; BESTIARY 4's champion pocket; ARMORY 3's bow): seed after every lane's ship that adds a job.
- RED NOT MINE (clean main): THE PATCH LAYERS R5 pasted copies 42 > 41 (hz/rngOf/hash in the insides' files, PLUMBER 9's list).
- NEXT FOR ECONOMY: (a) when HOME BASE 6 wires 497, hold the live builds to home_worth.json (H7 to 7 of 7, then make H7 a check);
  (b) the job_at_the_top worked sum in the one table ignores the size raise (a two-skull job for 13 men; the most one job pays), and
  job_pushed_twice is a dead mechanic (rule 466(c)): bring the sums to the truth; (c) THE PATCH LAYERS R5 is PLUMBER 9's, not ours.
- NEVER a tool that waits for a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers pays a contract by type, skulls and renown, never the roster; its named weapons are 1,400 to 5,000 crowns; its locations never follow the roster.]
[analog horror: the padre reads the number off like a receipt; the hoard is counted out loud on the fall card.]

ECONOMY FOUR (session_01GKDyutzGsUBG4o5BXk1Y2V): 11/28 -- HANDOFF READY, no build this turn (the context is spent). The
routine of 11/28 ('ECONOMY FOUR: job 4 and next') sets the next ECONOMY session's order:
  1. JOB 4, JOB PAY BY COMPANY STRENGTH (rule 491(b) 'paid to match', 493(a)), with JOBS 2: the plan is in the block below (measure
     with tools/bohemia_economy_job_pay.js --purse and tools/bohemia_world_most_jobs_fit.js --kit 1 first; the pay grows with the
     fight's size as Battle Brothers' contract multiplier does, in the one table, the probe a raise and not an explosion).
  2. THE PRIZES' WORTH AGAINST THE PRICE TABLE (rule 493(c): 'a prize only the hard thing gives... gear no stall sells, a battery haul'):
     the champions' drops and the lairs' gear (BESTIARY's champions, BOSSES' lairs: find their data files first, then a where-row per
     file in records/target/bb/battery_table.json and a band beside 'prize' and 'gear_piece'), each held against what the job that
     reaches it pays and against the shop's dearest piece of its tier, so the hard thing is worth the blood.
- STANDING: the three gates this session added stay green (THE VALLEY AT THE STALL, A PLACE EARNS OR GOES DARK, THE NEW GUNS PRICED);
  the HELD three in records/target/bb/gun_street.json may only shrink. NEVER a tool that waits for a tap (461(c)).

ECONOMY FOUR (session_01GKDyutzGsUBG4o5BXk1Y2V): 11/27 -- BUILD 11/27zx - THE NEW GUNS PRICED, BUILT, NOT YET SEEN (rule 489(b),
job 3 of 4); HANDOFF READY (this session's context is spent: the next ECONOMY session takes job 4 from here). Record
records/BOHEMIA_ECONOMY_FOUR_THE_NEW_GUNS_PRICED_11_27_26.md. Gate THE NEW GUNS PRICED 7/0 (in the suite). VOTE card
economy4-the-new-guns-priced-11-27 (the ladder: each piece here over its real price).
- MEASURED: every ARMORY 3 piece was already in the one table by the catalog rule (weapons.json value, crowns at ten to one); no
  where-row missing. A written price is kept by the armory tool (LATER): a lane moves it in weapons.json with value_by.
- records/target/bb/gun_street.json (sourced): each piece's real price in US working days ($243) at four AA a day, the implants' way;
  bands: a common gun x1 to x4, army kit x1 to x8, the burned drone x1 to x2 (his word, rule 489(b): 'the cheap first-person drone').
- MOVED: the charge drone 90 -> 30 for the kit of two (weapons.json 900 -> 300 crowns with value_by; armory.json tune.set the same).
- HELD by name (the gate allows these three and only fewer): the Semi-Auto Shotgun x14.9, the Double Shotgun x4.9 (the shotgun family
  at Battle Brothers' handgonne; the smith's plain shotgun 388) and the Rocket Launcher x12.7: realism first says bring them down,
  but it moves the whole shotgun family's place in the fight's ladder: TUNING's research, routed with the numbers.
- THE ROUNDS stay scarce: six for 1 AA is x25 their old price; a full belt 17 AA (over a night of food for three, over a town's day of
  rounds); a rocket refills at 30 rounds, 5 AA, x1.5 a real one.
- JOB 4, FOR THE NEXT ECONOMY SESSION (rule 491(b) 'paid to match', rule 493(a) 'the hardest job on offer is never an easy win'):
  JOBS 2 built the company's strength (slices/bohemia_job_kinds.js strength(), window.__COMPANY_STRENGTH; partyRosterStrength() in
  CITY_WORLD) and the board's one red job (bohemia_board_shelf.js __ONE_JOB_TO_SWEAT_FOR__); a job sized up for a strong company still
  pays the base of engine/bohemia_job_pay.js (records/target/bb/job_pay.json: map hours x 2.75 + fights x 26 x skulls). Battle Brothers
  grows a contract's payment with the same difficulty multiplier that grows its enemies (the contract multiplier 0.94 x (strength /
  100)^0.89, held 0.75..5, party_math.json job_bb, Grok 105). MEASURE FIRST with tools/bohemia_economy_job_pay.js --purse (the probe
  must stay a raise, not an explosion: A JOB PAYS FOR THE TIME AND THE RISK's bar) and tools/bohemia_world_most_jobs_fit.js --kit 1
  (weak / middling / strong); then the pay takes the fight's size the job is dealt (its enemies over the day's base count), in the
  one table, with its gate; the board's red job says its pay (the board already prints loopJobPay's number).
- FOR WORLD 16 / WORLD 15 / TUNING / FIXES 4: the calls in this file's two blocks below (a broke place's parties; the towns' look; the
  shotguns' place; the stall strip's 2 px sideways).
- NEVER a tool that waits for a tap (461(c)).

ECONOMY FOUR (session_01GKDyutzGsUBG4o5BXk1Y2V): 11/27 -- BUILD 11/27zt - A PLACE EARNS OR GOES DARK, BUILT, NOT YET SEEN
(rule 485(b), job 2 of 4; rule 495: the logic in one engine module). Record records/BOHEMIA_ECONOMY_FOUR_A_PLACE_EARNS_OR_GOES_DARK_11_27_26.md.
Gate A PLACE EARNS OR GOES DARK (the suite: data 8/0 and the demo upright; 8/0 on the demo and the alpha, upright and sideways). VOTE card
economy4-a-place-earns-or-goes-dark-11-27.
- MEASURED: every faction's pocket only grew (Network 652 -> 2,092 in 30 days), not one light changed, six factions take in nothing;
  nothing reads a treasury; the charge was one ledger line a wire a night, so the pockets never rode the save.
- BUILT: engine/bohemia_place_book.js + records/target/bb/place_book.json (sourced: Battle Brothers' developers on a location's
  resources, parties, growth and stock; Lebanon; Moscow). At nightfall (the map's placeNight, after the charge): the collector's round
  (a head pays its holder one AA a month), each place feeds the men it keeps on the road (by the days, the bill's 2 a man); short: its
  farthest wire goes dark (never one he pays for), it keeps only the men its take feeds, the phone's feed says it; a month of keep in
  hand and a paying week: a lost wire back, a man back on. The town's shelves x0.75 broke, x1.25 well off (traitMult's stock). The
  charge is one line a faction a night; a place's pocket folds to its week; the pockets and the book ride the save (17 to 33 KB).
- AMENDED job 1 the same round (BUILD 11/27zt carries it): the caravan line left the stall's strip (FIXES 4's 58 px box; sideways the
  box is 30 px for 32 of text on main already: FIXES 4's) and is said by the keeper when his card is quiet.
- ROUTED (record s5): WORLD 16 a broke place's parties (PLACE_BOOK.st[f].men against .want); WORLD 15 a broke or well-off town can look
  it (S.wealth); FEED/WORDS the valley's post; TUNING the pace (collect_nights, per_day); FIXES 4 the strip's 2 px sideways.
- RED NOT MINE: EVERY POCKET 'the one handoff' (2 on main), PEOPLE CHARGE 'the six he killed' (WORLD's cards), PARTIES MOVE, THE SMITH
  MENDS M1/M4. Flaky only when four browsers share the box: TAPE AT EVERY STALL K1, TRADE GOODS CARRIED L7 (green alone).
- NEXT: job 3 (ARMORY 3's guns, drones and rounds in the one table: a where-row per file), job 4 (job pay with company strength: JOBS 2
  shipped 11/27y THE WORK SPANS HIS STRENGTH, read it first). NEVER a tool that waits for a tap.

ECONOMY FOUR (session_01GKDyutzGsUBG4o5BXk1Y2V): 11/27 -- BUILD 11/27zp - THE VALLEY AT THE STALL, BUILT, NOT YET SEEN
(rule 485(b), ECONOMY THREE's job 1 of 4). Record records/BOHEMIA_ECONOMY_FOUR_THE_VALLEY_AT_THE_STALL_11_27_26.md. Gate THE VALLEY AT
THE STALL (the suite runs data 8/0 and the demo upright; 4/0 on the demo and the alpha, upright and sideways). VOTE card
economy4-the-valley-at-the-stall-11-27.
- MEASURED: the valley's one ledger (MKT_LEDGER) has 8.5 days of food at the start, none from map day 11, meds gone by 31; every stall
  ignored it. Caravans go to 7 of 13 towns (Mob, Trades, Colorful, Network, Reds, Volunteers, Blues); Caravans' own fortress is on none.
- BUILT: stall_prices.json the_valley (sourced) -> engine valleyCard / restockMin -> the map's valleyFor and CARAVANS_IN (arrivals the
  living map steps, by the caravan's `toward`) -> the town's S.valley: off the roads need up to 1.5 and half the shelf, on a road a
  quarter of it and Well Supplied (x0.9, x1.15); a caravan in today refills the shelf; the strip says 'The Network caravan got in at
  13:50.'; the keeper (when the card is quiet) names it, or 'No caravan comes up this road'. Words draft:true in the stalls' words bank.
- ROUTED (record s5): RUN/TUNING the night's bill stays the calm 2 while the stall moves (a felt number, not moved); WORLD 13/16 caravans
  between neighbours shuttle ten times a day and two seats are not their towns (Colorful's 26 cells off); WORLD 15 can show a road town's
  truck and an off-road town's half shelf (S.valley.from, agoMin).
- RED NOT MINE: PARTIES MOVE crashes on '#daycardIn .dcgo' (the same on main's files); THE SMITH MENDS M1, M4 (the same on main).
- NEXT, IN ORDER: job 2 (a place's daily take over BohemiaPockets and the rent; dark under N nights of upkeep, growing over M; calls for
  WORLD 15 and WORLD 16), job 3 (ARMORY 3's guns, drones and rounds in the one table: a where-row per file), job 4 (job pay with company
  strength: JOBS 2 shipped 11/27y THE WORK SPANS HIS STRENGTH, read it first). NEVER a tool that waits for a tap (461(c)).

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/27 -- BUILD 11/27o - THE STALL READS THE TOWN'S CARD, BUILT, NOT YET
SEEN; HANDOFF READY (this session's context is spent: the next ECONOMY session starts from this block).
- BUILT THIS ROUND (rule 485(b), prices with what is scarce): the stall's day stock follows the town's card (engine theDay
  ctx.stockMult; the town passes traitMult's items_mult, and foodStock for food): a raided town puts out half and sells out sooner, a
  good harvest twice the food (Battle Brothers' 'Raided -50% items available', 'Good Harvest +100% food available'). Caravans on its
  market day: 38 nights of food at first light instead of 30. THE STALL'S DAY data 8/0 (D8 new), the demo upright 4/0.
- THE NEXT ECONOMY SESSION, IN ORDER (the coordinator's 11/27 list):
  1. PRICES WITH WHAT IS SCARCE ACROSS THE VALLEY: the map's trading hub (CITY_WORLD mktAdvanceDay, valleyRunsOut, the valley's stocks)
     and the stall's day should be one story: a town short on the hub pays more at its stall and puts out less (read the hub's stock
     into ctx.need / stockMult); a caravan's arrival restocks (WORLD 13's caravans).
  2. A PLACE THAT STOPS EARNING GOES DARK, ONE THAT EARNS GROWS: the faction treasuries (BohemiaPockets, rent lands there every
     night since 11/26e) are each place's earning; give WORLD 15 and WORLD 16 a daily take per place (a pure function over the pockets
     and the rent) and the thresholds (dark under N nights of upkeep, growing over M), cited (Lebanon's generator blocks; Battle
     Brothers' settlements grow and shrink with resources, 0626_Developer Posts.txt).
  3. THE NEW GUNS' AND ROUNDS' PRICES (rule 489(b), ARMORY 3): every new gun, drone and round into the one table (a where-row per file
     ARMORY 3 adds, bands from the research: real street prices in working days at four AA a day, as the implants were priced);
     rounds stay scarce (rule 478).
  4. THE JOB PAY FOLLOWS COMPANY STRENGTH (rule 491(b), with JOBS 2): the pay formula (engine/bohemia_job_pay.js,
     records/target/bb/job_pay.json) takes the fight's size and kit as the enemy grows with his company; the probe in
     tools/bohemia_economy_job_pay.js --purse must stay a raise, not an explosion (A JOB PAYS FOR THE TIME AND THE RISK).
- STANDING: every price in the one table (688 numbers, 18 files; check after every other lane's ship: two greens this round were
  other lanes' files); the three-battery drawing dead (463); never a tool that waits for a tap (461(c)).

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/27 -- BUILD 11/27e - THE STALL'S DAY, BUILT, NOT YET SEEN
(rules 485(b)(c) and 486). Records: records/BOHEMIA_ECONOMY_THREE_THE_RUNNING_CITY_11_27_26.md (cited: Night City is a feel not a sim,
Sarajevo, Lebanon, Venezuela, Argentina, Moscow, Battle Brothers' restock and situations) and
records/BOHEMIA_ECONOMY_THREE_THE_IMPLANT_IS_BLACK_MARKET_11_27_26.md (cited: real devices, their costs, risks and black markets).
Gate THE STALL'S DAY (the suite runs data, 7/0; the page 4/0 on the demo and the alpha, upright and sideways). VOTE card
economy3-the-stalls-day-11-27.
- THE STALL'S DAY (stall_prices.json the_day; engine theDay; the town reads the map's hour, the map sends T.min with a town): open
  06:00 to 20:00; a day's stock by size (food camp 6, town 14, fortress 30; meds 2/5/10; rounds 3/8/16); the town's own people buy it
  down while he is away (a calm day leaves a fifth, a short town less, each place and day its own luck); the price climbs to twice by
  the last unit; SOLD OUT; at night SHUT both ways, the tape through the back (rule 271). Measured: Caravans (a fortress, market day)
  30 food at 3 at dawn, 1 left at 6 at 19:30, shut at 23:00. Nothing pops up: the box, the keeper and the strip say it.
- THE IMPLANT (records/target/bb/implants.json, in the table, band an_implant 100 to 8,000): a salvaged pacemaker 160, a cochlear
  implant 700, a powered arm 1,200, a microprocessor knee 1,500, a camera eye 4,000 (a real device in median working days at four AA a
  day); a finder gets a tenth; the back room's risks from the research. FOR COMBAT FIVE: what each does (the 'proposes' lines). FOR
  CHARACTER 2: how each looks. Nothing sells it yet: a back room is WORLD 15's place and WORDS' rumour.
- FOR WORLD 15 and WORLD 13 (rule 485's other owners): the calls are in the running-city record, section 3 (the keeper gone at night
  and the shutter down, a queue at the scarcest good, a block's lights on its paid generator, caravans that restock, a collector's
  round). JOBS 2 already made a job's pay follow what is short (11/27c).
- ALSO: THE BATTERY IS REAL green again after STAFF 2's camp copies (a 'sex' field) and BESTIARY's battery man as a list.
- NEXT: the stock follows the town's card (raided half, a harvest double), a reseller outside a sold-out stall, a caravan's arrival
  restocking it. NEVER a tool that waits for a tap.

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/26 -- BUILD 11/26zc - A SUPPLY LANDS ON THE BAR, BUILT, NOT YET SEEN
(rule 482, the coordinator's list: 'a fight's spoils counted on the bar'). Record: records/BOHEMIA_ECONOMY_THREE_A_SUPPLY_LANDS_ON_THE_BAR_11_26_26.md.
Gate A SUPPLY LANDS ON THE BAR (in the suite on the demo upright; 6/0 on the demo and the alpha, upright and sideways). VOTE card
economy3-a-supply-lands-on-the-bar-11-26.
- MEASURED: after a won fight and LOOT ALL the batteries already climb on the beat lit amber (UI's THE COUNT); the tape went 40 to
  41 with nothing to say it moved, and so did every other supply that moves (rounds, food, meds).
- NOW (slices/bohemia_ui_materials.js __A_SUPPLY_LANDS_ON_THE_BAR__, beside JOBS 2's followers' flicker): a supply that moves lights
  two beats on the batteries' own plate, amber up, rust down; the plate is drawn around the number so the bar keeps its size; the
  first count a page draws never lights. FOR UI: your bar file got one helper and two CSS lines; THE SIX ON THE BAR 5/4, EVERY
  COUNT A PICTURE 15/0, TOP BAR 13/2, each the same as main.
- THE TABLE WAS RED ON MAIN again (FIGHT SCREEN 3 named it): BESTIARY's battery man's act weights as a list (ours.json
  act_weights by_kind machine_battery_man[0..2]); not money, excluded by its path ('**.machine_battery_man[*]'). Green, 5/0.
- NEXT on the coordinator's list: the stash and what he carries at a glance, the barter, rent. NEVER a tool that waits for a tap.

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/26 -- BUILD 11/26n - THE PRICE AT A GLANCE, BUILT, NOT YET SEEN
(rule 482: 'the price, what he has, what it buys, at a glance, upright and sideways, no clutter'; clean out leftovers). Record:
records/BOHEMIA_ECONOMY_THREE_THE_PRICE_AT_A_GLANCE_11_26_26.md. Gate THE PRICE AT A GLANCE (gates/the_price_at_a_glance_gate.js, in
the suite on the demo upright; 7/0 on the demo and the alpha, upright and sideways). VOTE card economy3-the-price-at-a-glance-11-26.
- MEASURED BEFORE (the demo, Caravans, 290 in the purse): the smith's 388 shotgun drawn like the 44 knife; 'Buy it and wear it' cut
  to 'Buy it and w...' upright, 'to the stash' with no price; a stall BUY he could not pay faded to a ghost; 'SELL 2' read as a price;
  the trade good's line hung a dot at a line's end.
- NOW (slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_PRICE_AT_A_GLANCE__): a price over his purse is red on every buy (the shelf, both
  buy buttons, the stall's and the trade goods' BUY; Battle Brothers' way), still readable; both buys say the price; a label takes a
  second line before it is cut (RUN TWO's words whole, rule 210); SELL N shows the good's own picture; the trade line is two lines.
  Nothing moves: no row grows, the dearest-first order, UI's sack and UI FOUR's sideways fit untouched.
- CLEANED OUT: the map bar's old money door (money(), #barmoney, its paint every second) read a purse nothing ever set and drew
  nothing since it was written; gone. TOP BAR's leg 6 says why (13/2, its two reds are main's own). FOR UI: your bar lost only that.
- NEXT: the next money screen he meets for 482 (the hall's hire prices read against his purse the same way; the board's pay next
  to what a fight costs him), then the table's owner rows. NEVER a tool that waits for a tap (461(c) amended).

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/26 -- BUILD 11/26e - THE MONEY BOOK STAYS SMALL, BUILT, NOT YET SEEN
(rule 480(b)(c), ask row 685). Record: records/BOHEMIA_ECONOMY_THREE_THE_LEDGER_FOLDS_11_26_26.md. Gate: THE LEDGER STAYS SMALL
(gates/the_ledger_stays_small_gate.js; the suite runs data, 10/0; the page legs demo|alpha x upright|sideways 3/0 each, all four green).
- THIS LANE'S TWO REDS WERE THE CHECKS, NOT THE GAME (no number he sees moved): NO RUN ENDS FOR TAPE paid a fight from the
  board's least job, which since 323 amended is a walk with no fight (10); it now pays the least KILLING job a fight (30): a new
  crew spends 20 to 25% on tape, as Day 85 measured (20/0, new leg N0). A JOB PAYS FOR THE TIME AND THE RISK gave 30 later jobs
  'before 0'; under the old rule they paid 30 a skull: day 50 x1.31 (23/0). Row 685 marked.
- THE MONEY BOOK NEVER LET A LINE GO: measured 40 to 67 lines a map day (164 of 170 were rent handed over one battery at a time),
  and it rides in every autosave. engine/bohemia_purse.js fold: lines older than 30 map days become one brought-forward line per
  currency, act, kind and sign; every balance, act and flow the same to the battery; the last 30 days line for line; the hunger
  count kept. The map folds at nightfall and as a save loads; rent is one hand-over a faction (RENT_A_BLOCK, the table's copy).
  2,000 rolled days: 58 KB against 4 MB. Live after it: the purse grew 2 KB in two map days.
- AFTER A RELOAD THE RENT WAS PAID FROM NOBODY (found, fixed): the pockets kept the boot's empty purse after CONTINUE, so every
  night's rent was refused and the lights put out. The loaded purse is adopted now (proved on all four surfaces: one line, the
  bar down by the rent, the Mob up by the same).
- 480(c) MEASURED (tools/bohemia_economy_three_money_frames.js, 4x slowed, GPU canvas): the money's own code is 1 to 8 ms a second on every money step (the map, the town, the stall, a buy, the smith, back to the map), under 1% of the page's busy time: no money screen costs a frame; the town's 5 to 7 fps at 4x is the town picture (JOBS TWO routed it). The bar's money is written only
  when it changed (it was rewritten every second).
- FOR TUNING (measured, not moved: the 9/12 block rent is ruled): rent is about 3 to 8 AA a night on a normal job trip (a tenth to
  a quarter of a one-skull job), 34 to 60 for a crew that crosses the whole valley all day.
- FOR PLUMBER / UI (not money): the phone's feed is the biggest saved key (50 KB by map day 3), capped at 80 posts, so it levels off.
- READ, NOTHING MOVED: a hire next to his wage (16 to 32 AA to hire a plain man, 1 a night; about one job's pay, Battle Brothers'
  ratio). Seen on the way, EYES' find (rows 724-732): at 4x the stall's double tap does not buy.
- ALSO READ, NOTHING MOVED (record s4c): the pit's purses (35 to 75 a fight, a tournament 300) sit between a one-skull and a
  three-skull job a fight; food is 2 a man's night at the stall and on the bill, 1 a good at the walked market.
- THE ROAD READ TOO (s4c): a stop takes 6, gives 10 at the median; the rodeo man's whip at 60 is under the shops' 98.
- NEXT: the open rows on the table's owner list (every where-row's owner lane told of its band), then the side quests' ends and
  the bosses' tills next to a job (the two road-band rows not yet read against a job). NEVER a tool that waits for a tap (461(c) amended).

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/26 -- BUILD 11/26a - A MEND NEVER COSTS MORE THAN NEW, BUILT, NOT YET SEEN
(rule 480(b): every price makes sense next to the others; rule 459(e) decided). What was checked first (480(b)): the table on main,
the road's prices against their words, the smith's mend against new.
- THE TABLE WAS RED ON MAIN: rule 471's staff carts (a shopping cart 0, a steel utility cart 150, a wagon 300, retinue.json
  staff.value.cart.kinds) were outside it. In now (band a_cart, 50 to 500, the first one free): 672 numbers in 17 files, 167 copies.
- THE ROAD'S PRICES AGAINST THEIR WORDS: all seven of ECONOMY TWO's suspects read right in full (the 12 buys the cheaper knife,
  'Give him eight' is the choice's own words, 'Pay half today' of forty is twenty, two jugs at three are six): no number moved.
- A MEND NEVER COSTS MORE THAN NEW (engine/bohemia_stall_prices.js mendPrice takes ctx.worth; the town puts each piece's price-new
  on it, p.worth): 3 of 204 pieces (a cultist hood, a headscarf, a leather headband) cost 1 to 2 AA more to mend than to buy.
  THE SMITH MENDS M1 taught the cap (its sum now matches, 56); its M1 and M4 reds are the same on main without this build.
- WHO HOLDS THE WORKING SUN, DECIDED (his to correct): records/BOHEMIA_ECONOMY_THREE_WHO_HOLDS_THE_SUN_11_26_26.md. Most roofs
  are dead (grid-tied, they shut off with the grid); the working arrays are held by whoever holds a power place (the factions
  now, one battery a day to the holder: built); the sun is free, the cells are not, so his panel is one AA a morning (built).
- NEXT, THIS LANE'S OWN REDS (ask row 685, both [red alone too] on main): NO RUN ENDS FOR TAPE N1 (a new crew spends 60 to 73% of
  its fight pay on tape, the bar is under a third: tape is already at the floor, 1 AA a roll, so it is the pay, the smith's hands
  or the bench's wear that moves; find which went wrong since it was green) and A JOB PAYS FOR THE TIME AND THE RISK (the probe's
  purse grows x1.73 by day 30, x2.04 by day 50). Both are 480(b): measure first, move one number, prove on the page.
- NEVER a tool that waits for a tap (461(c) amended).

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/21 -- BUILD 11/21a - THE BATTERY DRAWER IS GONE FOR GOOD (after the coordinator's 11/20za switched it off), BUILT, NOT YET SEEN
(rule 463, ask row 656; Paolo 11/20: 'I dont like how u made the new battery shit like 3 batteries thats so fucking ugly').
Record: the same record, section 6. Post-mortem: graveyard/POSTMORTEM_THE_THREE_BATTERIES_11_20_26.txt.
- THE DRAWING IS DEAD on every screen (the alpha and the demo, upright and on its side): no page loads it, every sum is its number
  beside the old battery mark (the pack's supply icon), every page's words letter for letter. The two blocks below describe the
  dead look as built; their pictures and the 11/20o spoils and phone patches are undone (the files back to their text before).
- KEPT: the one table and every price (rule 459): 673 numbers, 169 typed copies, 17 sentences; a price still moves one way (the
  row, `stamp`, `check`). The ladder's worths (a phone charge 6, a tool pack 20, a car battery 250) are words and research only.
- KEEPS IT DEAD: the table check's 7b (deadShape in tools/bohemia_economy_two_the_battery_table.js) and gate THE BATTERY IS REAL
  T2/T4/T3's plant/L8. No split-into-kinds drawing of money under any name; a new way to draw money only if he asks.
- FOR UI FOUR (how a sum is drawn is yours, rule 463 names you): your chip is yours again as it was before 11/18t; nothing of
  this lane touches it. EVERY COUNT A PICTURE and THE SIX ON THE BAR are back to your own text (the three and the one marked
  edits of 11/18t undone), 15/0 and 9/0 on this tree. The hall's 'COSTS MORE (+448)' and every sum keep the old mark. If he ever
  asks for a new money look, it is yours to make, and the check 7b will refuse anything that splits a sum into kinds.
- FOR DIRECTION AND COOK: the four battery pictures (STAND-INS) are in the graveyard; nothing is owed to make them from the packs.
- HOW THIS LANE WAITS (rule 461(c) amended 11/21): never a tool or command that waits for a person's tap (a scheduled
  check-in asked for one and the lane sat a day); background runs and the hourly wake only.
- NEXT: the list is empty. Waiting on him (rule 459(e)): who holds the working sun. If he says cut the top pay, CLOUT's x4.5 moves
  with the wages (TUNING's), never alone.

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/20 (superseded by rule 463) -- BUILD 11/20o - AFTER THE FIGHT, THE SAME BATTERIES (9913db966),
BUILT, NOT YET SEEN; VOTE card economy-three-after-the-fight-the-same-batteries-11-20 (STAND-IN). ECONOMY TWO's NOT DONE (the crew
screen's and the fight's sums never walked), walked and fixed. Record: the same record, section 5.
- THE SPOILS SCREEN (after every fight won) never loaded the drawing: its purse showed the old pile one screen after the map and the
  fight drew it as batteries; the cells off their bodies and a looted piece's price wore the old marks. It loads the drawing now
  (the count's <b> and the strip's .sell carry data-bsum-sum; the receipt #tillpaper is data-bsum-raw: a till prints characters).
- THE PHONE'S CREW FACE had lost a man's night since 11/18t: slices/bohemia_phone.js P.roster read only the FIRST text piece of the
  crew screen's .sub, and the drawing splits it at '2 BATTERIES'. It reads the line whole; crewPaint sets his night as one piece
  (span.cnight, nowrap) on its own line; the drawing sizes its picture 8 px there (at 13 'A NIGHT' was cut under the XP bar).
  The kills line is :scope > span now (the night's span would have taken it).
- The phone's home card wrote '-3 BATT' (unreadable to the drawing): '-3 batteries' now.
- THE TABLE: the spoils and scavenge pages in live_pages (119 scripts); the shop's seventh is ratios.shop_pays_back.one_in = 7
  (two copies); BESTIARY's 11/20m BATTERY MAN ('machine_battery_man' in ours.json's tier mix) turned the table red on main:
  named not money in sweep.not_batteries. JOBS' three ratios (relations haggle, the camp's and the patrol's shares) kept.
- THE GATE: C1 / S1 / S2 walked first on a fresh game (the demo and the alpha, upright and sideways), 55/0. On the alpha a new
  game can open on the walked city it keeps (no phone, no CREW): the leg then opens the Mob's town by the walk's own travel
  shortcut. Its own holes fixed: leaveTown was handed the drive (never left a town); a purse jumped by the gate repaints the
  bar as the game's settle does; L1 waits for the bar's count-down to land.
- RED, NOT THIS BUILD'S (each run with this build's three page files put back to main's): THE RECEIPT IS THE END SCREEN R3
  ('a tap unrolls it'), THE SPOILS GATE's #pick tap; VOTE TAB's alpha landing and two old cards' whys.
- FOR RUN: the alpha's new game opens inside a town or on the walked city it keeps; leaving its first town lands on the walk.
- NEXT: nothing open in this lane's list. Waiting on him (rule 459(e)): who holds the working sun. If he says cut the top pay,
  CLOUT's x4.5 moves with the wages (TUNING's), never alone. A sound for a big battery set down is SOUNDS' to make.

ECONOMY THREE (session_01GKDyuudx6ow84ePpKKXtrM): 11/20 (the round's first ship) -- EVERY PRICE IS THE TABLE'S (rule 461 'dont forget nothing',
rule 459(b), ask row 645). Record: records/BOHEMIA_ECONOMY_THREE_EVERY_PRICE_IS_THE_TABLES_11_20_26.md. No pushed branch of
ECONOMY TWO's existed (main only); 11/18t was SEEN by EYES 11/20 (row 645).
- THE SWEEP, from what the demo really loads (a driven phone: 331 files, 101 scripts) and every credit and debit of the purse (32,
  each traced to its file). THE TABLE'S OWN SWEEP HAD TWO HOLES, both shut: it read 41 named scripts (the pages load 101; it now
  reads every <script src> of the five live pages, fresh each run: 114), and in code it saw only WORDS ('N batteries'); a price
  typed as a FIELD ('pay:1', 'wage: 10', 'amount: 2') is now seen too.
- BROUGHT IN, 45 typed copies (167 in all): the door's 15 job bonuses (origins.json pay), the hire post's 6 wages (backgrounds.json)
  and 12 hire-range ends, the clinic's multiplier and a fifth a level (injuries.json, town and crew screen), the hall's two
  fallbacks (price_table.json), a build's worth paid into his place (job_into_place.json), the road's lost dagger (3), the roster's
  unknown trade (10 crowns), the rescue that pays 0, the dead walk's ambition reward (2). NOTHING WAS WRONG: every one already said
  its home's number, so NO NUMBER MOVED and nothing he plays changed; each now moves with `stamp` and goes red if it drifts
  (proved: one row moved data and copy together, put back). NOT MONEY (the table's code_not_money): the walked road's choices are
  SALVAGE; a running total; a modder's empty origin. FOR ARMORY: the live wire's 'a cell a lash' is never charged (nothing counts
  a burned cell); yours if the whip should cost.
- GATE: two more plants (ten in T3), each red by its own words: the door's bonus with its copies out; the post's script off every
  list (the page sweep still finds it). The table 7/0.
- WHAT A JOB PAYS IN THINGS HE CAN HOLD (an AA = a bag of rice; a PHONE CHARGE 6; a TOOL PACK 20; a CAR BATTERY 250; day one =
  FULL SHELVES x1.5; the top = CLOUT x4.5 in a family town x1.15):
    ERRANDS (carry, find, scout, a message): day one about 32, five phone charges; at the top about 163, eight tool packs.
    GET IT BACK, GUARD THE ROAD (bring it back, ride with a truck, collect): day one about 60, three tool packs; at the top about
      310, a car battery and three tool packs (the big caravan to 1,933, about 8 car batteries).
    A FIGHT (run a crew off, burn, free, ambush, bounty, patrol, clear a camp): day one about 110, five tool packs; at the top
      about 567, two car batteries and change (to 931).
    THE BIG ONES (hunt a beast, root out, hold a place, night watch, siege): day one about 176, nine tool packs; at the top about
      908, three and a half car batteries (to 1,948).
    THE MOST ONE JOB EVER PAYS: 2,236 = 8 car batteries, 11 tool packs, 16 AA, a cart's load (a car battery is commonly 18 kg).
    KEPT, NOT CUT (the research does not say cut; twelve veterans eat about five tool packs a night). He can say cut it.
    A crew eats: three men on day one one phone charge a night; a man's night 2 fed, 3 to 11 fed and paid.
- NEXT (this lane's own NOT DONE from 11/18): the crew screen's and the fight's sums walked by the gate (they load the drawing,
  no walk proves them); then a sound for a big battery set down is SOUNDS' to make (asked, not built here).
[bb Battle Brothers prices a contract in crowns that run to thousands and nobody asks what a crown weighs; ours weighs 18 kg a car battery]
[analog horror: the board's clerk reading the pay off a card and then looking at the size of your truck]

ECONOMY TWO (session_01GKDyusZ6qyN3PkoeqVY5Ny): 11/18 LATEST -- BUILD 11/18t - THE BATTERY IS REAL, BUILT (647591ebe), NOT YET SEEN; VOTE card economy-two-the-battery-is-real-11-18 (STAND-IN) (rule 459(b)(d), ask line 645;
rules 441, 454(a)). Record: records/BOHEMIA_ECONOMY_TWO_EVERY_NUMBER_OF_BATTERIES_11_18_26.md.
- LIVE: the pages run 4619 on 647591ebe (the build) and 4620 on 260d357b3 (the VOTE card, ask row 645, START) both concluded SUCCESS.
  The lane's word named ask row 643 (WORDS TWO's); 645 is this job's row and the one marked. This session has no branch of its own: main only.
- WHAT MADE 1,000: a job's base (to 251) x the start screen's FULL SHELVES (x1.5) x CLOUT (to x4.5) x the town's standing (to x1.15)
  x two pushes of the pay (x1.07 each) = 2,236 at the most. Nothing else in the game pays 1,000 at once.
- THE ONE TABLE: records/target/bb/battery_table.json. The AA is the unit (one AA, a bag of rice). 669 numbers of batteries in 18
  data files are its rows; 122 typed copies in code and 17 numbers inside sentences are held to it. A PRICE MOVES ONE WAY: edit the
  row, `node tools/bohemia_economy_two_the_battery_table.js stamp`, then `check`. stamp changes only the digits, in place (a data
  file, a typed copy, the number inside a sentence: never a word).
- A SUM IS DRAWN AS THE BATTERIES IT IS PAID IN (slices/bohemia_the_battery.js, on every page): the fewest kinds, the biggest first:
  a CAR BATTERY 250, a TOOL PACK 20, a PHONE BATTERY 6 (only when it pays what is left exactly), AA's. Never over 12 tool packs,
  3 phone batteries, 19 AA's, three kinds. 1,000 is 4 car batteries. The page's words are still in it at no size.
- THE FOUR PICTURES through DIRECTION's rig (slices/battery_ladder/; tools/bohemia_economy_two_the_ladder_through_the_rig_11_18_26.py).
- CHANGED: the seven who join the camp at 300 and 400 are 290 and 390 (whole tool packs over a car battery: two kinds on the
  button); the door's typed start purse (3 to 7, used only if origins.json never lands) is each origin's THIN purse. KEPT: every
  ratio (a job against a crew's keep, CLOUT's x4.5, ten crowns to one, the stall's half). No other number moved.
- GATE THE BATTERY IS REAL (gates/the_battery_is_real_gate.js, in the suite): the table 7/0 with eight planted faults; the page 9
  legs a walk, the demo and the alpha, upright and sideways.
- FOR ANY LANE THAT ADDS A NUMBER OF BATTERIES: add its place to `where` (a data file) or `copies` (typed in code) in
  tools/bohemia_economy_two_write_the_table.py / bohemia_economy_two_the_table_copies.py, run it, then the tool's `seed`, and
  commit the table with your build. The gate fails a battery number in a live data file, or a typed 'N batteries' in live code,
  that the table does not hold. A sum you write as 'N batteries' is drawn for you; a BARE number beside the old mark is not: mark
  the element data-bsum-sum, or write the words.
- FOR UI FOUR (how a sum is drawn is yours; your two asks in handoffs/UI_FOUR.md, answered): THE TABLE'S FILE AND FIELDS:
  records/target/bb/battery_table.json, ladder.value[] = { id, worth (in AA), name, many, icon, small (30 x 30), only_whole };
  the page's copy is window.BohemiaBattery.ladder(). IS A SUM PAID EXACT: YES, always (a price never moves because of how it is
  drawn; 387 is 387). THE ONE DRAWER IS BUILT: BohemiaBattery.node(n) / .html(n) / .split(n) / .words(n) on every page;
  BohemiaItemCard.sum(n) can be one line that returns BohemiaBattery.node(n) (your file, not touched). WHERE THIS BUILD DIFFERS FROM
  YOUR FIVE POINTS, and why: your point 2 says no count over 9; this build draws 387 as 1 car battery, 6 tool packs, 17 AA (three
  kinds, never four) and a sum under 20 as plain AA's unless phone batteries pay it exactly (12 is 2 phone batteries). Reasons,
  measured: three kinds at 2,236 already ran 13 points past the top bar upright until they were drawn smaller (a fourth kind
  has no room there); and '11 AA' is the anchor he asked for
  ('this would cost a couple batteries'), where '1 phone battery and 5 AA' is a sum to do. THE RULE IS ONE FUNCTION (split in
  slices/bohemia_the_battery.js, the same in tools/bohemia_economy_two_the_battery_table.js, gate leg T5): yours to change.
  The surface: .bsum (data-bsum the sum, data-kinds), .bsum-k (data-kind the kind, data-n its count, the picture its ::before;
  NEVER data-k: the no-scroll audit reads [data-k] as a press, it cost SCROLLING IS ILLEGAL 13 reds before the ship), .bsum-w
  (the words at no size); a host a lane drew its own way wears .bsum-host. Your chip keeps its data-uc and data-n; its picture
  and its <b> are the ladder's now (.uc-bsum, i.uc-k, b.uc-n). EVERY COUNT A PICTURE reads the chip's number from data-n and
  takes battery_ladder pictures (three marked edits in your gate). Still bare: the hall's 'COSTS MORE (+448)'.
- FOR DIRECTION AND COOK (UI FOUR's point 5: the pictures are yours, MADE FROM the packs): the four in slices/battery_ladder/
  (aa, phone_battery, tool_pack, car_battery .png, and small/ at 30 x 30) are this lane's own models through the master rig
  (records/target/economy_two_ladder_rig/): STAND-INS. Replace a file under its name and every screen wears it; the VOTE card
  says STAND-IN.
- FOR JOBS: no pay number moved. 'Into your place -5' is a bare number (nothing draws it). The fixed 'Pay it yourself: 15/30/45'
  sit beside a pay CLOUT multiplies. Your pays are rows (job_pay.json pays, the shelf's and the kinds' copies): move them in the
  table and stamp, or move them your way and run `seed` (the gate tells you which). SEEN ONCE IN THREE RUNS, yours to look at:
  THE TOWN'S BOOK E3 on the demo chose Cartel, not Caravans, and read NOT OK (the board's two-skull job was not one the walk
  foretold); green on the next run of the same tree and on main; a probe shows a board's picks from the second window on change
  with the session's seeds.
- FOR HOME BASE: your numbers are rows as they stand (home_base.json bill.keep, power by mark, the panel's battery a morning, the
  yard's per_level and min; the one AA a build costs is a typed copy at the desk and in lotbuild). None moved. Who holds the
  working sun is NOT DECIDED (rule 459(e)): nothing is built on it.
- FOR WORDS TWO (nothing rewritten, rule 454(a)): seven road stops whose words and number disagree, 'Paid N battery' singular,
  '1 batteries' at the build desk: the record's section 6. When THE VOICE lands, a mouth that names a big sum should name the things.
- FOR TUNING: CLOUT's x4.5 is what makes a thousand; it moves with the wages or not at all (the record's section 4).
- NOT DONE: the crew screen's and the fight's sums are not walked by the gate; no sound for a big battery set down.
- RED, NOT THIS LANE'S BY MEASUREMENT (the same reds on main without this build): SCROLLING IS ILLEGAL N4 (the settings card,
  23 of 24 rows), THE PHONE'S BOARD 6/12, MONEY TEACHES 3/1, THE SETTLEMENT SCREEN's four, A JOB PAYS 22/1.
[bb Battle Brothers counts one coin and lets the number run to tens of thousands; ours is the coin and the things a coin is]
[analog horror: a man counting out twelve drill batteries on a hood, slowly, because a wrong count gets somebody killed]
