# ARMORY 7, 12/6: THE GEAR WE HAND OUT (VAMILY rule 517, the job board's row 927; rules 499(h), 495, 512, 520(a), 521)

His words (rule 517, 12/5): 'even the strongest enemies, if you got a good weapon and you got good armor, you can get them down in four
or five hits maximum... I'm seeing -6, -12, that's not how Battle Brothers is'. COMBAT ELEVEN found and fixed the blow itself (the tenth
of the armour read before the blow; THE HIT IS A TRUCK H1: every matchup Battle Brothers' to the hundredth) and routed the other half
here (row 927): 'check what the town and city shelves sell at each stage against the table'.

## PART ONE: HOW BATTLE BROTHERS DOES IT (its decompiled scripts, ninkjin/battle-brothers-scripts, read whole)

- THE DOOR. A New Company and Rebuilding a Company start three companions (scripts/skills/backgrounds/companion_*; the wiki's item pages
  say the same, bb_all/2235 'Starting weapon for Companion (2Hand)', 1288 '(1Hand)', 1166 and 1125 '(Ranged)'): the Woodcutter's Axe;
  the Militia Spear and a wooden shield; the Light Crossbow and a knife. A hire brings his background's gear (a farmhand a pitchfork, a
  militia man a militia spear): junk, on purpose.
- THE SHELF. Every shop keeps its OWN LIST and every piece on it rolls its own rarity every delivery, WHATEVER THE TOWN'S SIZE
  (settlements/buildings/weaponsmith_building.nut, fletcher_building.nut, marketplace_building.nut, armorsmith_building.nut
  onUpdateShopList; building.nut fillStash: on the shelf when rand(0, 100) * RarityMult >= R). The weaponsmith's list (50 entries, the
  DLC blocks in, a row printed twice rolls twice): dagger 20 x2, rondel dagger 55, boar spear 30 x2, fighting spear 50, hand axe 20,
  shortsword 20 x2, javelins 10 x2, throwing axes 10 x2, pike 45 x2, billhook 45, longaxe 45, falchion 35 x2, morning star 40 x2,
  arming sword 50 x2, military cleaver 50, winged mace 40, fighting axe 55, noble sword 65, military pick 50, warhammer 65, flail 55,
  greatsword 60, warbrand 60, greataxe 60, two-handed hammer 60, ... (all of it in records/target/bb/armory.json shop_odds.bb). The
  fletcher's: bows and crossbows R 10 to 30. The armorer's: padded leather 20 up to lamellar harness 75, noble mail 90, sallet 70,
  barbute 80. The marketplace's: the bludgeon, the militia spear, the pitchfork, the knife, the hatchet, the short bow, javelins, a
  sackcloth, a tunic, a hood, a buckler, a wooden shield.
- SO A BATTLE BROTHERS COMPANY can buy a greataxe or a two-handed hammer (R 60: four deliveries in ten) at ANY weaponsmith from the first
  day; what holds it back is the price (2,400 and 2,000 crowns, a few contracts), never the town's size. A delivery holds about 26 pieces
  at the weaponsmith (the sum of (101 - R) / 101), 12 at the fletcher, 22 at the armorer, 13 at the marketplace.

## PART TWO: MEASURED BEFORE (tools/bohemia_armory_the_gear_we_hand_out.js --before; landed blows, Battle Brothers' formula, the
## stage's strongest man at the middle of his armour row; 300 deliveries a shop)

| | ours | Battle Brothers |
|---|---|---|
| THE FIRST HOUR, the door's weapons on a Brigand Thug | best 1.75 (the Lone Wolf's longsword), middle 2.92 (the pistol) | best 2.07 (the axe), middle 2.84 |
| THE TENTH HOUR, a town's gun shop: a delivery holds a weapon that drops a Brigand Leader in 5 or fewer | 83 in 100, the best on it 4.17 hits | 100, 2.77 |
| THE LATE GAME, a fort's gun shop, the Leader / the Marauder | 96 / 88 in 100, best 3.42 / 3.87 | 100 / 100, 2.77 / 3.16 |
| A TOWN'S ARMOUR SHOP holds a mail coat (150+) / a helmet (140+) | 37 / 44 in 100, the best body 134 | 100 / 100, 251 |
| THE DROPS of the middle mix, the best / the middle on a Leader | 2.50 / 8.25 | (loot is loot: Battle Brothers' brigands carry junk too) |

THE FINDING (what proves us wrong): the door and the drops are Battle Brothers' own. THE SHELF IS NOT. Our gun shop dealt SEVEN pieces from
ONE LADDER OF WORTH across every weapon in the game, cut by the town's size (a camp the cheapest 40 in 100, a town the 15th to the 75th, a
fort the 30th up). So a TOWN NEVER SOLD THE DEAREST QUARTER, which is exactly where the weapons that drop a Leader in 4 to 5 live (the
greataxe, the two-handed hammer, the polehammer, the noble sword); half a shelf was loot Battle Brothers never sells (an orc's axe, a
goblin's pike, an ancient sword); and the ARMOUR SHOP was worse: a town held a mail coat in 37 deliveries in 100 against Battle Brothers'
every one. 'The enemies wear mid armour while we sit at the knife-and-club end' was true of the town's shelves, not of the door.

## PART THREE: WHAT SHIPPED (BUILD 12/6u - THE GEAR WE HAND OUT)

1. EVERY SHOP KEEPS BATTLE BROTHERS' OWN LIST (the root: the shelf's deal). records/target/bb/armory.json shop_odds 'bb' holds the four
   lists as the scripts print them; 'value.shops' says which of ours keeps which (the gun shop the weaponsmith's and the fletcher's, the
   armour shop the armorer's, a camp's stall the marketplace's and, a village with a gun or an armour shop, that list too).
   tools/bohemia_armory.py writes each row's rolls ('shop' {smith, arms, armourer: [R..], beside}) onto weapons.json and armor.json and
   its check refuses a stale one; a row no list names sells nowhere (loot only, Battle Brothers' way). THE VALLEY'S OWN PIECES (the
   zip gun, the AR, the belt-fed...) are as rare as the two Battle Brothers rows nearest their worth on that shop's lists (its lists run
   rarer the dearer: the knife 10, the arming sword 50, the greataxe 60, the noble sword 65), a fort's piece on a fort's shelf only; the
   two starters R 0 at a camp's stall (always there). ARMORY 4's one-row block (the greatsword's R 60) is now one row of the list.
2. THE SHELF HOLDS BATTLE BROTHERS' DELIVERY SIZE (weapons.json '_shop' holds; 12/6zn: 12 a shop, PART FIVE): the gun shop 26, the armour shop 22, a camp's stall 7
   weapons and 6 armour (the marketplace's 7.1 and 5.9). Our gun shop keeps two Battle Brothers lists and the valley's pieces, so more can
   come than fit; then the ones that stay are drawn evenly from what came (engine/bohemia_shelf_odds.js shelf), so every piece keeps its
   odds against every other. A shelf scrolls; it was 7 and 8 pieces.
3. ONE OWNER (rule 495): engine/bohemia_shelf_odds.js deal() and shelf() deal every shelf; the town screen's restock
   (slices/BOHEMIA_SETTLEMENT_SCREEN.html, __THE_SHOPS_OWN_LIST__) asks it with the town's size, its RarityMult (a trait's items_mult)
   and the shelf's size; the value band, the camp's starter loop and the one-row rare roll are gone from the page.
4. THE TABLE HAS THE GEAR (for COMBAT ELEVEN): tools/bohemia_hits_to_kill.js carries three rows more, read off this measure's stages():
   the door's most common weapon (the pistol, 2.93 on the Thug), and the weapon a town's and a fort's gun shop stocks most often that
   meets his line on the Leader (the Heavy Crossbow, our best rifle row: 4.44, on 43 and 36 deliveries in 100). When the shelves or the
   kits change, the table follows.
5. RULE 521, NO GUN PROMISES A FREE LOAD: every one of the 66 guns is paid from the company's one pool (an entry in ours.gun_rounds, the
   fight's pooled()), the drone kits apart (their own charges: AMMO ONE); the Firelance tube no longer says 'one use a fight, refilled
   after' (armory.json and every rocket's skill now say it is paid from the company's rounds); armory.json _about_round_12 says what
   'fire.rounds' means now (it marks a gun the pool pays for and loads a test board; it is never what he carries in); the crew screen's
   and the item card's magazine read 'mag' first (engine/bohemia_roster.js armOf, slices/bohemia_ui_three_items.js armOf), its comment no
   longer says the fight loads every gun full.

## PART FOUR: MEASURED AFTER (the same tool, the same seeds)

| | before | now | Battle Brothers |
|---|---|---|---|
| a town's gun shop holds a weapon at his line on a Brigand Leader | 83 | 100 | 100 |
| the best on it (hits) | 4.17 | 3.18 | 2.77 |
| a fort's, the Leader / the Marauder | 96 / 88 | 100 / 92 | 100 / 100 |
| the best on it | 3.42 / 3.87 | 3.24 / 3.68 | 2.77 / 3.16 |
| a town's armour shop: a mail coat / a helmet | 37 / 44 | 100 / 100 | 100 / 100 |
| the best body / head | 134 / 134 | 245 / 255 | 251 / 256 |
| pieces a delivery: a town's gun shop / armour shop / a camp's stall | 7.4 / 8 / 7 | 26 / 21.5 / 13 | 38 (two shops) / 22 / 13 |

Still not Battle Brothers': the best on our shelf is a third of a hit worse, because the valley's own pieces share the 26 places. The Orc
Warrior (200 health, 340 armour) is 5.7 hits even for Battle Brothers' best shelf weapon: his line is for men, not orcs.


## PART FIVE: 520(a), THE SHOP'S HALF (BUILD 12/6zn - A SPARE IN HIS BAG, THE SHELF FITS HIS PHONE)

His words (rule 520(a), 12/6): 'Is it easy to switch weapons mid combat or is it painful or is it some tiny ass button?' FIGHT SCREEN 8
(BUILD 12/6g) made the fight's square say SWAP and its weapon, and the crew screen's empty bag slot say + SPARE. MEASURED, the shop's
half: a gun shop's strip had two buttons (buy it and wear it, or to the stash); a spare had to go to the stash and be carried to his bag
on another screen, and nothing in the shop said a bag existed.
BUILT (slices/BOHEMIA_SETTLEMENT_SCREEN.html, __A_SPARE_IN_HIS_BAG__): a weapon on the shelf shown on a man who already holds one has a
third button, BUY IT AS A SPARE, its line 'in his bag: SWAP, 4 AP' (rules.json ap.swap_item, read off the loaded rules); one tap pays and
packs it into his first empty bag slot (engine/bohemia_roster.js bagKeys: two, four with Bags and Belts), written the shop wear lines'
own way (engine/bohemia_shop_wear.js, slot 'bag1'), so the crew screen and the fight's door read it (company() hands gear.bag to the
fight); his hands stay as they were; the keeper says 'Raul packs the boar spear in his bag. In a fight, SWAP takes it in hand for 4 AP.'
His bags full, the button says so. Gate A SPARE IN HIS BAG (new; --plant, the button off: B1 B2 red).

THE SHELF FITS HIS PHONE (the same build; found by SCROLLING IS ILLEGAL N9 on 12/6u): Battle Brothers' delivery size (26 at the gun shop)
does not fit a phone on its side beside his 36-slot bag (48 tiles on the glass): the shop was 48 of 59. NOW a shop holds 12 (the armour
shop 5 coats, 5 helmets, 2 shields, each kind its own room so a shield is always there; a camp's stall 6 of each half), and when more
come the room is shared by worth: two of the cheap third, three of the middle, seven of the dear (armory.json holds.share, TUNING's to
tune). MEASURED, the same 300 deliveries: thirds evenly 90 in 100 at his line on a Leader; a quarter, a quarter, a half 97; a sixth, a
quarter, the rest 98 (the default). A town's gun shop: 98 in 100, best 3.32 hits (was 83, 4.17; Battle Brothers 100, 2.77); a fort's:
the Leader 99 (was 96), the Marauder 87 (was 88: the one line no better, 3.81 hits against 3.87); a town's armour shop: a mail coat and a
helmet 100 (was 37 and 44), the best body 248. SCROLLING IS ILLEGAL back to main's 35/2 (smith 48/48). The table's gear rows follow:
the door's pistol 2.93, a town's most stocked weapon at his line the Pike, a fort's the Heavy Crossbow.
THE SHOP SAYS WHAT IT DOES C2 re-aimed to its own rule 251(a): a stat the shield leaves where it was has no line, and that is right.
FOUND, NOT MINE (UI): on the demo at 390 x 844 the shop strip's buy row stands at 776 to 820 in a 781-tall town frame, main the same: a
finger reaches it only with the sheet scrolled (the gates press it after scrollIntoView). A SPARE IN HIS BAG presses its button's own click.

## GATES
THE GEAR WE HAND OUT 8/0 (new, in the suite; G1 the lists, G2 the tenth hour, G3 the late game, G4 good armour, G5 the shelf fits, G6 the
town screen deals it, G7 the table has the gear, G8 no free load; --plant, the old band: G2 G3 G4 red). THE SHELF READS THE TOWN 10/0
(S2 and S3 re-aimed to the list; the demo walk P1-P3 green), EVERY SHOP DEAREST FIRST 10/0, THE SHOP BY SIZE 12/0, THE HIT IS A TRUCK,
tools/bohemia_armory.py check green (it also cleared EVERY WEAPON SAYS WHAT HIT's stale named_last_cleaver, red on main).

## NEXT HERE
- 520(a), the shop's half: a weapon on a gun shop's shelf for a man who already holds one says it can ride in his BAG as a spare (SWAP in a
  fight), and one tap buys it into his bag (the crew screen's half is FIGHT SCREEN 8's + SPARE).
- Own names for Battle Brothers' plain rows on the shelf (two swords on one delivery still share 'good machete' and one is hidden): WORDS.
- The ore smelter's second rolls (Battle Brothers: the fighting axe 35, the noble sword 45, the warhammer 45, the greataxe 40...) when
  WORLD's attached places carry them; the lumber camp's axes; a watchtower's military gear on the market.
- ECONOMY: what a delivery's top piece costs against a tenth hour's purse (the greataxe about 300 batteries at a gun shop).

[bb Battle Brothers' every shop keeps its own list, every piece its own roll, whatever the town's size; the price is the gate]
[analog horror: the gun shop's back wall, one empty nail for every piece that was not delivered, the tags still hanging]
