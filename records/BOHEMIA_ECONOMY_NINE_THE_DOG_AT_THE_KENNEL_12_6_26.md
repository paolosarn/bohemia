# ECONOMY NINE: THE DOG AT THE KENNEL, CHECKED AGAINST BATTLE BROTHERS; THE TABLE CLEAN; ECONOMY SEVEN'S NEXT (12/6/26)

BUILD 12/6b - THE DOG'S PRICE CHECKED, THE PLACES BESIDE PRICED. The coordinator's VAMILY to ECONOMY NINE (ECONOMY EIGHT died on a
tap with its work unsaved; started from main 6b9d77f9b, rebased on c78b3e332): rules 480, 482, 495, 499(h), 459 with (f), 510 to 517, 512; ECONOMY SEVEN's
NEXT in order; 'WORLD TWENTY-SIX opened the kennel (BUY about 40): check the dog's price against Battle Brothers' kennel, in the one
battery table.' VOTE card economy9-the-dog-at-the-kennel-12-6.

## 1. THE DOG AT THE KENNEL, AGAINST BATTLE BROTHERS' KENNEL

BATTLE BROTHERS (the wiki in reference/library/grok/wiki/PAGES_ALL.tar.gz):
- bb_all/1033_Hounds.txt: 'Base Worth value for Wardog is 200 crowns and 250 for Warhound. Wardog Armor ... costs 200'; 'Kennels will
  offer a number of both unarmored and armored Wardogs ... with a regularly refreshed stock'; a market sells one now and then in a
  place with a watchtower.
- ARMORY 4's read of the scripts (records/BOHEMIA_ARMORY_FOUR_THE_SHELF_READS_THE_TOWN_12_1_26.md): the kennel's war dog R 0 (every
  delivery) at 0.75 times its worth (fillStash 0.75; the market 1.0, the smiths 1.25). Kennels stand in small and medium places only.
- The town's own price goes on top (size 0.95 / 1.02 / 1.10, +0.03 an attached place, the situations, the standing).
- So Battle Brothers' wardog at a kennel is 150 crowns before the town: 15 of ours at the kept ten to one.

OURS (records/target/bb/hounds.json, ARMORY 3 and ECONOMY FIVE 11/30): the Guard Dog, a working-line German Shepherd trained to guard,
$2,500 (pups from working lines $1,500 to $2,500; trained for protection $5,000 and up), worth 41 AA by the rule every gun is priced by
(gun_street.json: usd / 243 a median skilled day x 4 AA a skilled day). At the kennel: round(410 x 0.75 / 10) = 31 at the market's 1;
29 at a camp's size, 32 at a town's. MEASURED ON THE PAGE: Anarchists (a town, nothing beside it, no card) 32 (THE KENNEL AND THE YARD
OPEN A1, this build). 'About 40' is the same 31 through the town's own layers, all Battle Brothers' (the places beside it, the town's
cards, the standing): EYES 6 bought it at 43 in Anarchists on the demo (three places working beside it, the dye works, the still and the
reloading bench: 1.11 before its cards and standing) and saw 39 in the Trades. Not decomposed further: EYES' walk kept no card list.

THE COMPARISON, each a measure a player feels (Battle Brothers in its crowns; ours in batteries):

| the dog against             | Battle Brothers                        | ours                                         | ours / BB |
|-----------------------------|----------------------------------------|----------------------------------------------|-----------|
| its own worth, ten to one   | 200 crowns = 20                        | 41                                           | 2.05      |
| at a kennel, before the town| 150 = 15                               | 31                                           | 2.05      |
| a hired man's wage          | 15 days of a median man (10 a day)     | about 10 nights of a man paid 3 a night      | 0.7       |
| a cheap man at the hall     | about half of one (a 325-crown hire)   | 1.2 cheap men (26 at the hall, EYES 6)       | 2.6       |
| a job                       | a fifth of a worked contract (760)     | half a median board job (62), a third on FULL| 1.6 to 2.5|

READING IT: Battle Brothers' kennel is ours exactly (every delivery, three quarters of the worth, small and middle places, the town on
top). The worth is not Battle Brothers': ours is about twice its, because ours is a real trained guard dog priced in working days, the
same rule as every gun, drone and implant; Battle Brothers' catalog of medieval gear is what the ten to one is for. Against the bill he
pays every night it is cheaper than Battle Brothers' (10 nights of a man against 15 days); against a hire or a job it is two to two and
a half times dearer.

DECIDED (realism first, rule 459; EVERYTHING IS A THUMB): A, KEPT. A trained guard dog costs what it really costs in working days; its
shop and its discount are Battle Brothers'. His letter on the card can move it: B, Battle Brothers' own worth (20, so 15 at a kennel,
the dog a cheap buy he can lose and rebuy), one number in hounds.json (price.usd and price.aa) through the table.

IN THE ONE TABLE (records/target/bb/battery_table.json):
- where: hounds.json shops.value.kennel.P (0.75) and market.P (1), unit ratio, owner ECONOMY (Battle Brothers' kennel in our table).
- sums: a_dog_at_the_kennel 31 ('the Guard Dog (41, a real trained guard dog in working days, as every gun) at a kennel's 0.75 ... 29
  at a camp's size, 32 at a town's') and a_dog_bb_own 15 ('Battle Brothers' own wardog (worth 200 crowns) through the same kennel at 10
  to one: ours is 2.05 times it, kept by realism').
- THE GATE: THE BATTERY IS REAL T7 (gates/the_battery_is_real_gate.js, no browser): the dog's worth is the guns' rule on its dollars
  (41), its crowns ten to one, Battle Brothers' kennel 0.75 R 0 and its market 1, the table's sum the page's own (the shelf's priceOf
  then engine/bohemia_stall_prices.js gearBuy), in the gear_piece band, Battle Brothers' own beside it. PLANTED: the dog's AA moved to
  20 in hounds.json turns T2 and T7 red.

## 2. THE TABLE WAS RED ON MAIN, FIVE FAULTS (WORLD 26's yard)

- Two COPY GONE: the old fortress yard's 'swap a mastery' button (WORLD 26 took the sheet out for Battle Brothers' training hall);
  the two copies are out of the table.
- training_hall.json crowns_per_battery 10: a where-row, unit ratio (the catalog rule's copy the yard reads), owner WORLD.
- training_hall.json course_crowns l1 253 and l10 1106: Battle Brothers' own crowns for Veteran's Lessons, in the table's catalogs
  (a worth in crowns the ten to one turns; the yard's lesson 25 to 111 batteries times the town).
- Now: 765 numbers in 23 files, 160 typed copies, 19 sentences; every number the table's.

THE TABLE'S SECOND WRITER RETIRED (JOBS 6's handoff (7)): tools/bohemia_economy_two_write_the_table.py and its copies file were the
table's how-to (its _about said: add a place there, run it, then seed). MEASURED against a copy of the live table: it drops 8 where-rows
and 3 bands lanes added to the JSON (the dog, the raft's fares, the ceiling, the hoard, the champion's prize, the reserve, the kennel's
three quarters, the yard's rate) and puts back 4 dead copies. Rule 495(b): one place. Both are in graveyard/the_table_writer_12_6_26/
with graveyard/POSTMORTEM_THE_TABLE_WRITER_12_6_26.txt; the table's _about now says: edit this file, then seed.

## 3. ECONOMY SEVEN'S NEXT, IN ORDER

(a) THE CAMP BOOK'S WORDS: engine/bohemia_camp.js word() was a fourth copy of the line filler (the bounty hunter's '{n} batteries for
{who}'s head', the cartographer's '{name} paid us {n} batteries for {place}'); it fills through BohemiaMoneyWords.fill now (node
requires it beside the book). The cartographer's line on the map (slices/BOHEMIA_CITY_WORLD.html cartographerPay) was a pasted filler of
its own (agree, then three replaces): it asks the camp book. The spoils' fallback line glued a count to ' batteries': bat(). AND A NEW
COPY FOUND: WORLD 26's yard (slices/bohemia_town_yard.js) carried the old filler's body (THE ONE BATTERY D4 red on main): it calls the
one. The town screen and the spoils screen load the money words before the yard and the camp book (D5 now counts engine books).
(b) THE HAND SINGULARS: the feed stream's battery(n) ('one battery'), owing's loan line ('a battery') and lender line, own power's 'kept
a battery' ask bat(): THE ONE BATTERY D3 from 7 to its count (see the gate line). Left, and why: power build's 'one of your buildings
made a battery' and the city page's 'One of them made you a battery' count BUILDINGS, not batteries (the noun follows the buildings);
they are WORDS' to phrase.
(c) HIS PLACE: HIS PLACE, EARNED, PRICED H7: 3 of 10 earned rows wired by the live builds (the field, the seed store, the vat), each
equal to home_worth.json. Nothing off.
(d) THE PLACES BESIDE A TOWN ON THE PAGE: THE SHOP BY SIZE P6 (new): the real town screen handed a fortress with four places beside it,
three working and one burned, counts 3 and prices its gun shop at 1.10 + 3 x 0.03 = 1.19 on every piece (a greatsword worth 320: 440
with none, 476 with three); none, 1.10.
(e) CLOUT's x4.5 against Battle Brothers' 2.7: TUNING has not answered (handoffs/TUNING.md: no line). The ceiling holds 2,500. Carried.

## 4. RULE 512 (small, light)

No new page weight: one comment line moved two script tags; the camp book, the yard and three engine modules got shorter. The card's
pictures in records/target: 94 KB + 34 KB.

## GATES (this build)

THE BATTERY IS REAL (data) 6/0 with T7; THE ONE BATTERY 10/0 (D3 7 -> 2); THE KENNEL AND THE YARD OPEN (town) 11/0; THE SHOP BY SIZE 12/0 with P6; HIS PLACE, EARNED,
PRICED 7/0; THE FEED IS ALIVE 31/0 (one 'browser closed' flake in a back-to-back run, green alone); THE FEED TALKS ABOUT THE WHOLE
WORLD 8/0; the rest on the handoff.

## ROUTED

- FOR TUNING: (1) the dog: A kept by realism, B is Battle Brothers' own worth; (2) the yard's lessons are Battle Brothers' full price
  while the hall's hires are four fifths of it (rule 117's 'easier'): one number, training_hall.json, if the start should be easier;
  (3) CLOUT's x4.5 against 2.7, still.
- FOR WORDS: power build's and the city's prodLine 'made a battery' (buildings' counts in prose).
- FOR ARMORY: the armoured war dogs (hounds.json armored_later) are Battle Brothers' kennel stock too; priced the same way when they come.

[bb Battle Brothers' kennel sells its war dog every delivery at three quarters of its 200-crown worth, in small and middle places only.]
[analog horror: the dog man writes the price in chalk on the run's gate, and under it the price of the dog that came back.]
