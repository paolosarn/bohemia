# BOHEMIA -- THE WATER FARE, THE SHOP BY SIZE, AND THE SHOPS' CLOCK (ECONOMY SIX, 12/1/26; built 12/2, BUILD 12/2e)

The coordinator's round for ECONOMY (handoffs/ECONOMY_TWO.md, ECONOMY FIVE's HANDOFF READY of 12/1): (1) the rain raft's and the lake
boat's price (VAMILY rule 501(e): 'WORLD builds it, ECONOMY prices it'; 501(a): 'Battle Brothers' harbor... priced by distance times
men'); (2) rule 503's prices ('Battle Brothers' price by size'; 'a specialist shop about 25% dearer than the market'); (3) rule 504(a),
the shops restock on a clock (Battle Brothers: every 3 days), with WORLD 19.

Paolo's words behind it: 11/30 'hop on some makeshift ass economic apocalypse raft'; 12/1 'Not all of them have armory. Not all of them
have weapons. There's a mix. That's why you want to go explore'; 12/1 'make it clear to the player that it takes a certain amount of time
for quests to recharge and settlements to get new recruits... you plan your route'.

## 1. THE WATER FARE (rule 501(e))

BATTLE BROTHERS FIRST. bb_all/1763_Settlement buildings, the Harbor: 'From the docks here, you can instantly travel to the ports of other
settlements. Not for free of course. There is a base price for each port (determined by distance), which is multiplied by the number of
men in the party (and likely truncated to nearest 10) to give the final price. Prices of a few hundred crowns are typical.' Its developer
blog (Oceans, Sea Travel and big Update Preview, moddb.com): 'a small fee (depending on distance and the number of men in your employ)'.
The exact base per tile is not on the wiki or the web (searched); the decompiled scripts are outside this session's reach.

WHAT BATTLE BROTHERS SELLS IS THE DAYS. A few hundred crowns for a company of about twelve is about the wages and food of the two or three
days the walk would take: its harbor is near break-even on money and wins on time. That is the anchor ours uses.

MEASURED BEFORE (WORLD 18's stand-in, slices/bohemia_rain_raft.js priceOf): men x a man's night of food (2) x the straight walk's days x
k (1), rounded up: Boulder Beach to Echo Bay 6 for three men; the wash 3 for three. It billed food only, no wage, and the raft cost the
same a block as the boat.

OURS (records/target/BOHEMIA_RAIN_RAFT.json price, ECONOMY's block; slices/bohemia_rain_raft.js fare(), the one place it is worked):
- A MAN'S FARE: one battery for every 40 straight blocks on the boat, every 25 on the raft; at least one a head; times the men; rounded to
  a whole battery (Battle Brothers' ten crowns is one battery at the 10:1 ruling).
- THE BOAT, 1 FOR 40: a plain man's day is 3 (food 2, records/target/bb/nightly_bill.json, and the plainest wage 1: backgrounds.json's
  least daily wage, 3 crowns, at ten to one and never under one, engine/bohemia_roster.js); he walks 134 blocks a day on open ground (the
  map's 10.752 minutes a block); the days a block cost 0.022 a man; 1 for 40 is 0.025: the walk's upkeep and an eighth more for the
  boatman.
- THE RAFT, 1 FOR 25 (x1.6 the boat): a flood ride meets the water's events 35 in 100 against the boat's 20 (x1.75, the file's
  event_chance; 31 flood deaths in the valley's channels since 1960), and it runs only while the washes run, when nobody else will take
  you.
- THE LEAST: one a head (a ferry's least fare).
- THE DISTANCE: straight, stop to stop, as Battle Brothers' 'determined by distance' between ports (the wash winds 2.3 times the straight
  line; a fare by the channel's length would bill the raft's own detours).

THE NUMBERS (the region's real docks; the demo's first rain, a real tap, gate THE RAIN RAFT L4/L5):
| ride | straight blocks | 1 man | 3 men | 12 men | before (3 men) |
|---|---|---|---|---|---|
| BOULDER BEACH to CALLVILLE BAY (boat) | 31 | 1 | 3 | 12 | 2 |
| CALLVILLE BAY to ECHO BAY (boat) | 88 | 2 | 7 | 26 | 4 |
| BOULDER BEACH to ECHO BAY (boat, the whole lake) | 117 | 3 | 9 | 35 (= 350 crowns) | 6 |
| ANARCHISTS to HOMELESS (raft) | 7 on the channel | 1 | 3 | 12 | |
| ANARCHISTS to CHURCH (raft) | | | 5 | | |
| ANARCHISTS to the north towns (raft) | 70 on the channel, about 50 straight | 2 | 6 | 24 | 3 |
A three-man crew across the whole lake pays 9: under a third of a one-skull killing job (30), a night and a half of its own keep; it
saves 0.7 of a day on foot. Twelve men pay 35, Battle Brothers' 'few hundred crowns'.

GATE THE WATER FARE (gates/the_water_fare_gate.js, no browser): W1 the file and the table; W2 twelve pay twelve times one; W3 the short
hop cheapest and across the lake dearest, twelve across in Battle Brothers' band (20 to 50); W4 never cheaper than the walk's own food
for 1 to 14 men and 1 to 300 blocks (the least is 1.13 x); W5 the raft dearer than the boat; W6 one place (priceOf calls fare and nothing
else); W7 four plants red. 7/0. THE RAIN RAFT D1 and L4 re-aimed to the set block (16/0 on the demo). The one table: band a_fare (1 to
5), the three numbers held; 'price.*.blocks' named not batteries.

FOUND ON THE WAY, FIXED AT THE ROOT (rule 495(a)): THE BOATMAN AT BOULDER BEACH SAID NOTHING. The card picks the keeper's line by
(rides + the stop's block x) % lines; Boulder Beach sits at block x -37 (west of the valley's origin) and -37 % 2 is -1 in JavaScript, so
the line was undefined and the bubble empty (his fare line 'N of you, so it's M batteries a trip' with it). Now a true modulo. FOR WORLD
18: the fix is one line in your module's offer().

## 2. THE SHOP BY SIZE (rule 503(d))

BATTLE BROTHERS FIRST. bb_all/0827_Game Guide: 'The base price multiplier is defined by the settlement level: Level 1 (small): 95%, Level
2 (medium): 102%, Level 3 (large): 110%. To that value is added the number of attached locations x 3%. This number ranges from 3 to 8
(9-24%). It is therefore best to buy in small villages with few attached locations and sell in large developed cities.' The relations
are added to or taken from the same base; the situations multiply it. bb_all/1763: the Armorer 'Not cheap. Typical prices here are about
25% higher than a similar item in the Market'; the Weaponsmith and the Fletcher the same. The coordinator's record
(records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md s3, from settlement.nut): 0.95 / 1.02 / 1.10, +0.03 per active usable location,
buying and selling both.

MEASURED BEFORE (slices/BOHEMIA_SETTLEMENT_SCREEN.html restock): every gear shop in every place charged a piece's bare worth (its catalog
value at ten to one) x the standing x the card: a camp's arms stall and a fortress's gun shop the same 30 for the same gun. Only the
stall's supplies and trade goods took the size (stall_prices.json size_mult since rule 265(b)); what a shop paid for his gear ignored the
size (the stall used its own sum, size over the fortress's).

OURS (engine/bohemia_stall_prices.js: townMult, shopMult, gearBuy; records/target/bb/stall_prices.json: size_mult, attached_add,
shop_mult):
- THE TOWN'S MULTIPLIER on everything it sells and buys: size (0.95 / 1.02 / 1.10) + 0.03 for each attached place it keeps working; the
  standing added to it (Battle Brothers adds, it does not multiply); then the town's card. Every price in the stall engine reads it now
  (the stall's goods, the tape, the trade goods, gear).
- THE SHOP'S OWN, on what it sells: a town's gun shop and armour shop x1.25 (Battle Brothers' weaponsmith, fletcher and armorer: our
  town_mix.json translates them to these two); a camp's one arms stall is the market's gear (x1: the camp's junk off the bottom of the
  list, the shelf's band 0 to 40%).
- WHAT HE SELLS: the town's multiplier, never the shop's markup (Battle Brothers sells at the settlement's price): a piece worth 30
  fetches 4 everywhere (a seventh x the size: 4.07, 4.37, 4.71); a dearer piece shows the gap (worth 300: 40, 43, 47). The stall pays
  what the town pays (one price for his gear at any counter).
- ATTACHED PLACES: none is rolled yet (WORLD 19's record: 'not rolled yet'), so 0.03 x 0 adds nothing today. The town screen counts
  S.place.attached (each { id, active }) the day WORLD rolls them; no other wiring is owed.
- THE SHELVES WAIT FOR THE PRICE FILE (restock's guard), so a shelf never prices twice in front of him.

THE NUMBERS (the shelf's own band, the median and the dearest weapon; before -> after, a calm town, no card):
| place | shop | x | median gun | dearest gun |
|---|---|---|---|---|
| camp | arms stall | 0.95 | 20 -> 19 | 40 -> 38 |
| town | gun shop | 1.275 | 50 -> 64 | 140 -> 179 |
| fortress | gun shop | 1.375 | 103 -> 142 | 350 -> 481 |
| fortress | armour shop | 1.375 | | body armour 800 -> 1,100 |
On the demo (the picture): Trades (camp) arms 20 -> 24, Anarchists (town) gun shop 25 -> 40, Cartel (fortress) gun shop 60 -> 103: each
also carries its card's x1.25 (it did before: the same card made THE SMITH MENDS' 56).
WHAT IT DOES TO HIS ROUND: the same gun is 38% dearer in a fortress than its bare worth and 45% dearer than in a camp; a camp's stall is
where the cheap pieces are, a fortress where the good ones are and the price for them (Battle Brothers: 'buy in small villages... sell in
large developed cities'). It is Battle Brothers' own spread, before its 3 to 8 attached places (ours none yet), so ours stays 9 to 24
points under its prices for now (rule 117(a): start easier).

## 3. THE SHOPS' CLOCK (rule 504(a), the stock part)

BATTLE BROTHERS FIRST. bb_all/0827: 'Shops resupply every 3 days but situations can force a restock'; bb_all/1763 (the Marketplace):
'Barring caravans and special settlement situations, the selection of market items usually refreshes every 3 days.' Each settlement
keeps its own clock (settlement.nut, the coordinator's read 12/1, rule 504(a)).

MEASURED BEFORE: the shelf re-rolled every 3 map days on ONE clock for the whole valley (floor(day / 3), RESTOCK_DAYS typed in the page):
every town restocked the same night, and nothing on any screen said when.

OURS: engine/bohemia_stall_prices.js shopClock(file, place, day) -> { period, days, from, next, left, today }, from
stall_prices.json shop_restock (days 3, own_clock true): each place's clock offset by its own name (FNV), so the valley's towns restock on
three different nights. The shelf's roll and 'what you bought stays bought' follow the period (restockPeriod() is the clock now; the
typed 3 is gone). THE SHELF'S HEAD says it: 'THEIR SHELF ... NEW STOCK IN 2 DAYS' / 'NEW STOCK TOMORROW' / 'NEW STOCK TODAY' (gold on the
day it came). Words draft:true.

FOR WORLD 19 AND THE HEIR OF UI FIVE (records/BOHEMIA_UI_FIVE_THE_ROUND_OF_THE_TOWNS_HOW_IT_READS_12_1_26.md asks WORLD 19 for one
BohemiaTownClock.of(place, day, min)): its 'stock' part is this clock, already the shelf's own: stock.next = { day: shopClock(file,
place, day).next, min: 0 }; fresh = a delivery since he last opened a shop there (period > the period he saw; 'today' alone is the day it
came). Call BohemiaStallPrices.shopClock with records/target/bb/stall_prices.json and the place's name as the town screen has it (S.place.name,
e.g. 'Anarchists'); never a second timer (rule 495(b)). The men (2 days) and the jobs (504(d)) are WORLD 19's, STAFF 4's and JOBS 3's.

GATE THE SHOP BY SIZE (gates/the_shop_by_size_gate.js, about 2 minutes): D1 the file (each number quoted); D2 the engine's one rule for
every worth 1 to 600; D3 attached places add 3 each, none adds nothing; D4 the standing added; D5 the clock over 14 places and 60 days;
D6 one place on the page; P1 every shelf at worth x size x shop (camp 0.964, town 1.279, fortress 1.376 by rounding); P2 what he sells,
the shop and the stall alike; P3 the head reads the clock, a new roll on its day; P4 the demo's real town (Anarchists, x1.275, 'NEW STOCK
IN 2 DAYS'); P5 nothing threw; PLANT (the markup out of the engine: 22 wrong prices; one global clock: P3 red). 12/0.

## 4. THE PRE-PUSH PASS (the gates that read the files in this diff)

GREEN: THE WATER FARE 7/0, THE SHOP BY SIZE 12/0 (+plant), THE RAIN RAFT 16/0, BUY VERSUS SELL 45/0 (two quotes made word for word),
THE BATTERY IS REAL data 5/0 (the floor's typed copies 2 -> 3, gearBuy), THE PRIZES ARE WORTH THE BLOOD 7/0, NO RUN ENDS FOR TAPE 20/0,
THE STALL'S DAY data 8/0, THE VALLEY AT THE STALL data 8/0, HIS PLACE EARNED PRICED 6/0, THE NEW GUNS PRICED 7/0, TAPE AT EVERY STALL
8/0 (alone), EVERY SHOP DEAREST FIRST 10/0, NOT EVERY TOWN HAS THE SAME STUFF 13/0, EACH ORIGIN ITS OWN 19/0, THE PRICE AT A GLANCE demo
7/0, THE PATCH LAYERS R1 (no new block: this build's page helpers carry no patch marker).
RED, NOT THIS BUILD'S (the same on clean main): TRADE GOODS CARRIED L7 (the map's marks after the second tap), THE SMITH MENDS M1/M4,
THE STALL BUYS AND SELLS P1 (UI THREE: 'main's own'), THE PATCH LAYERS R2 (the fight page's dog, the alpha's camp, the hall's stars) and
R5 (a 'fill' copied in three slices). Full suite unmeasured since this sha.

THE ONE TABLE seeded first (standing): JOBS 2's new stolen and hunt jobs, the night watch, the board's qd-aa15 and 25 pays moved by their
lanes taken in; JOBS 2's turn numbers (rate, at, pay_x) named not batteries. 756 numbers in 21 files, 167 typed copies.

## ROUTED
- WORLD 19: S.place.attached when attached places roll (the price follows on its own); BohemiaTownClock's stock part is shopClock (s3).
- WORLD 18: the boatman's line fix in your offer() (s1).
- UI (UI FIVE's heir): the stock clock to read on the phone's place line, from shopClock (s3); the shelf's head line is this lane's.
- TUNING (research): gear in a fortress 38% over its worth, Battle Brothers' own spread before attached places; if a felt price should
  move, it is size_mult or shop_mult in one file, nothing else.
- ARMORY 4: a shop's piece is worth x the town x the shop now: a new piece's catalog value is all it needs.

[bb Battle Brothers sells the days at its harbor, prices a big town dearer both ways, its smiths a quarter over the market, and restocks
every 3 days on each town's own clock; ours the same, and says the clock out loud.]
[analog horror: the boatman counts heads, not bags; the date of the next truck chalked on the gun shop's shutter, rubbed out and
written again.]
