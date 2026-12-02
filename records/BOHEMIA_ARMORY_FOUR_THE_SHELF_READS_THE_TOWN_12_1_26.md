# ARMORY 4: THE SHELF READS THE TOWN, THE RARE GREATSWORD, AND SEVEN MORE BEAT-UP GUNS (12/1/26, BUILD 12/2b)

The coordinator's round for ARMORY 4: VAMILY rule 503 (Paolo 12/1: 'Not all of them have armory. Not all of them have weapons.
There's a mix. That's why you want to go explore.'): the shelf reads a town's own mix (WORLD 19's BUILD 12/1e, S.place.shops: gear
lives in forts); the rare greatsword as prize gear; then gun variations. Battle Brothers first (rule 499(h)). Paolo's own word on the
greatsword (records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md note 7): 'I spawned myself in a great sword that's
like rare.'

## PART ONE: HOW BATTLE BROTHERS DOES IT (read from its own decompiled scripts)

Source: ninkjin/battle-brothers-scripts (the decompiled vanilla scripts WORLD 19's town mix was counted from),
scripts/entity/world/settlements/buildings/*_building.nut (onUpdateShopList) and building.nut (fillStash), and
scripts/entity/world/attached_location/*.nut (onUpdateShopList).

- EVERY SHOP KEEPS ITS OWN LIST. Each piece on it is {R, P, S}: R the rarity, P a price factor, S the item. fillStash puts a piece on
  the shelf when `rand(0, 100) * RarityMult >= R` (101 outcomes; RarityMult 1.0 unless a situation moves it, 0.25 razed to 1.25 a fair).
  So R 60 is on the shelf 41 deliveries in 101.
- WHO SELLS WHAT. The weaponsmith: melee weapons, throwing weapons, at 1.25 times the market's price, full durability, named ones
  very rarely (each named melee weapon is put on its list 30% of the time at R 99). The armorer: armour, helmets, shields, paints and
  armour attachments, 1.25 times, named armour 33% at R 99. The fletcher: bows, crossbows, javelins, throwing axes, ammunition, 1.25
  times. The marketplace (every place): food, supplies, trade goods and the cheap gear (a bludgeon R 10, a militia spear, a pitchfork,
  a knife, a hatchet, a short bow, sackcloth, a linen tunic, a hood, a buckler, a wooden shield), 1.0 times, and it alone sells
  damaged gear (half its pieces at 40 to 100% condition). The kennel: the war dog R 0 (always), the armoured war dog R 0, at 0.75 times.
- THE GREATSWORD. On the weaponsmith's list at R 60 and on no other shop's base list (not the marketplace's, not the armorer's).
  An ORE SMELTER beside the place adds a second Greatsword roll at R 45 (ore_smelters_location.nut, with the fighting axe 35, noble
  sword 45, warhammer 45, flail 35, warbrand 35, greataxe 40, longaxe 50, two-handed hammer 50); the town-mix record counts ore
  smelters at 89% of large forts and 38% of medium ones. bb_all/0908_Greatsword.txt: 'Can be bought from a Weaponsmith. Ore Smelters
  increase availability. Can be looted from Brigand Leader, Hedge Knight, Zweihander.' records/target/bb/enemies.json: the Zweihander
  carries the Greatsword and nothing else; the Hedge Knight and the Brigand Leader one of ten weapons; their champions a named one.
- ATTACHED PLACES FEED THE SHOPS. A stone watchtower or a fortified outpost puts war dogs (R 60), mail, helmets, crossbows and
  military weapons on the MARKETPLACE; a leather tanner and a blast furnace put armour on the armorer; a lumber camp axes on the
  weaponsmith.
- WHAT THIS PROVES WRONG ABOUT US (the finding): our shelf picked every shop's pieces from one ladder of worth by the place's size, and
  never asked which shop the place had. A camp that rolled only Battle Brothers' armorer sold guns at its one stall; the starter junk
  (the pool pole spear, the extension cord) went on a camp's gun shelf, and a camp has no gun shop door (its one stall is 'arms'), so
  no player ever saw them.

## PART TWO: MEASURED BEFORE

- The shelf (slices/BOHEMIA_SETTLEMENT_SCREEN.html restock) rolled the camp's stall (4 weapons, 3 armour), a gun shelf (7) and an
  armour shelf (6 + 2 shields) for EVERY place, whatever WORLD 19's roll said. The doors were already boarded (WORLD 19), so in a town
  the leak was out of sight; in a camp's one stall it was on screen: Trades rolled guns only and sold 5 weapons and 4 armour.
- The greatsword came only off a fortress's value band: 7 deliveries in 100 at a fortress, never a town, never a camp (a sim of the
  shelf's own roll, 200 places x 30 deliveries). Nobody in the fight carried one: our Two-Hander (Battle Brothers' Zweihander) carried
  a Warbrand. The Headliner (a champion's named greatsword, round seven) was the only greatsword anybody held.
- Seven pre-collapse guns had one version only: the snub revolver, the lever rifle, the night-sight AR, the scoped deer rifle, the
  double shotgun, the sawed-off and the pump shotgun.

## PART THREE: WHAT SHIPPED (BUILD 12/2b - THE SHELF READS THE TOWN)

1. THE SHELF READS THE TOWN (engine/bohemia_shelf_odds.js, new; the town screen's restock asks it). trades(place) reads WORLD 19's
   place.shops when place.mixFor is this town: no gun shop, no gun shelf; no armour shop, no armour shelf; a camp's one stall sells
   only the half it rolled (a guns-only stall seven weapons and the starter junk, an armour-only stall five armour and two shields);
   both halves as before. A place the map did not roll (his own place, the bench with the fog off, an old message) keeps every shelf.
   The camp stall's sign and its keeper name the trade: GUNS AND PLATE, GUNS or PLATE (draft:true). An origin's own armour (ORIGINS'
   shelfFor) goes on its home town's armour shelf only where that town has one. The starters now sit on the camp's stall.
2. THE RARE GREATSWORD, BATTLE BROTHERS' WAY. records/target/bb/armory.json 'shop_odds' {greatsword: at smith, rolls [60]} is written
   by tools/bohemia_armory.py onto the greatsword's row as 'shop'; the shelf's value band never deals it; a gun shop (a town's, a
   fort's, or a camp's stall that sells guns) deals it by its own roll on the place's own stream, per delivery (restocks every 3 days,
   RUN TWO's clock). MEASURED: 40.4 deliveries in 100 on the screen's own stream (Battle Brothers 40.6); 5.2 gun shops a game (WORLD 19's
   roll, 500 games), so about 2 places sell one at a time; never at an armour shop; 400 batteries on the Anarchists' shelf (its 320 by
   worth, the town's own trait and bar). The ore smelter's second roll waits on WORLD's attached places (WORLD 19's NEXT): the day a
   place carries one, shop_odds takes a second roll and nothing else changes.
3. THE PRIZE OFF THE MAN WHO SWINGS IT. Our Two-Hander (house_greatsword, from Battle Brothers' Zweihander) carries the Greatsword, as
   the Zweihander does (records/target/bb/bohemia_enemies.json gear, with gear_why). In the fight 8 of 8 dealt hold it; he falls and it is
   on the ground 175 times in 200 (a plain weapon's roll, engine/bohemia_spoils.js). He comes in the House's middle and late mixes.
4. GUN VARIATIONS: seven beat-up guns (armory.json worn_of, round two's way: the same gun and damage, rule 489(d); 10 harder to land;
   55% of the price): Beat-up Snub Revolver 21 (of 38), Beat-up Lever Rifle 29 (53), Beat-up Night-Sight AR 61 (110), Beat-up Scoped
   Deer Rifle 109 (198), Beat-up Double Shotgun 22 (40), Beat-up Sawed-Off Shotgun 91 (165), Beat-up Pump Shotgun 171 (310). Each
   draws in his hands as COOK's own picture of its gun (own_guns.json by_row) and in the shop and the bag as its gun's icon worn.
   Every pre-collapse gun the armory sells now has a beat-up version (15 guns, 19 beat-up pieces).

## CHECKS

- THE SHELF READS THE TOWN (gates/the_shelf_reads_the_town_gate.js, new, in the suite) 10/0: S1 trades (PLANTED: another town's
  message reads null), S2 the greatsword's odds on the screen's own stream (PLANTED: a roll typed 30 reads off), S3 the wiring, S4 the
  Two-Hander holds and drops it, S5 every pre-collapse gun has a beat-up one; on the demo (fog on) P1 thirteen towns walked into, each
  shelf only what the town rolled, P2 the greatsword only on a shelf that sells weapons, P3 nothing threw.
- THE GUNS GROW UP 35/0 (WORN covers the nineteen); THE BESTIARY 10/0; WEAPON SHAPES 9/0; THE WHIP 13/0; EVERYBODY IS STRAPPED 5/0;
  OPTIMIZE LOOT 22/0; GOD GEAR 37/0; TWO HANDS 9/0; A TWO-HANDER WEARS ITS OWN NAME 8/0; SQUARE ICONS 28/0; THE ENEMY GROWS WITH HIS
  COMPANY 9/0. RED THE SAME ON MAIN'S COPY, NOT THIS BUILD: THE FIGHT READS ONLY SOURCED NUMBERS 8/2 (86 typed), NO AMMO N7, THE SPOILS'
  walk tap (quarantined), THE PATCH LAYERS R2 and R5.

## ROUTED

- FOR ECONOMY FIVE: Battle Brothers' smiths charge 1.25 times the market's price (the weaponsmith, the armorer and the fletcher's
  fillStash 1.25; the marketplace 1.0, the kennel 0.75). Ours has no market gear, so the number is not applied; and the greatsword is
  about 4 jobs' pay here against about 8 to 13 early contracts in Battle Brothers: what makes it feel rare there is its price.
- FOR WORLD (the next WORLD chat): attached places (WORLD 19's NEXT): an ore smelter beside a fort is the greatsword's second roll
  (R 45); a stone watchtower or an outpost puts war dogs and military gear on the market. The shelf reads place.attached the day it is
  handed to the town screen. An origin's home town that rolled no armour shop has none of the origin's own armour on sale (ORIGINS'
  'things only it can buy').
- FOR BESTIARY: the Two-Hander's Warbrand became the Greatsword (85 to 100 against 50 to 75); TUNING re-measures him in the House's
  middle mix.

## NEXT ON THIS LANE

The dog on a shelf (the kennel: 'dogs' in place.shops; Battle Brothers' kennel R 0, 0.75 times) and in the company's gear (the belt
slot: engine/bohemia_roster.js company(), COMBAT SEVEN's routed line); the market's cheap gear and damaged pieces (Battle Brothers'
marketplace list) where a town has no smith, with ECONOMY; the champion's named armour, helmet or shield; own icons for the 22 champion
pieces.

[bb Battle Brothers' shops each keep their own list, every piece rolled by its rarity; the greatsword is the weaponsmith's, R 60]
[analog horror: the greatsword hangs behind the gun counter on two bent nails, price written on masking tape]
