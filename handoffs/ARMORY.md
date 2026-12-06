# ARMORY (the lane's own block; newest on top, written only by ARMORY)

## ARMORY 7 (ARMORY SEVEN), 12/6: THE GEAR WE HAND OUT (BUILD 12/6u), BUILT, NOT YET SEEN
The coordinator's round: rule 517 my side (the gear we hand out, row 927), 520(a) the shops' half, 521 no gun's data promises a free load,
then ARMORY SIX's NEXT. Record: records/BOHEMIA_ARMORY_SEVEN_THE_GEAR_WE_HAND_OUT_12_6_26.md (PART ONE Battle Brothers' own scripts, read
whole: ninkjin/battle-brothers-scripts is public, `git clone --depth 1 --filter=blob:none --sparse` works from this box, add_repo is not needed).
VOTE card armory7-the-gear-we-hand-out-12-6 (stand_in). Gate THE GEAR WE HAND OUT 8/0 (new, in the suite; --plant: G2 G3 G4 red).
- MEASURED (tools/bohemia_armory_the_gear_we_hand_out.js, --before replays the old shelf): the door and the drops were already Battle
  Brothers' (the pistol 2.93 on a thug, Battle Brothers' axe 2.84 middle). THE SHELF WAS NOT: one value band by the town's size, so a town's
  gun shop never sold the dearest quarter (83 deliveries in 100 held a weapon at his line on a Brigand Leader, best 4.17 hits; Battle
  Brothers 100, 2.77) and a town's armour shop held a mail coat 37 in 100 (Battle Brothers 100).
- AT THE ROOT: armory.json shop_odds 'bb' = Battle Brothers' weaponsmith, fletcher, marketplace and armorer lists verbatim; value.shops maps
  them to ours (smith = weaponsmith + fletcher, armourer = armorer, arms = marketplace); valley pieces as rare as the two nearest-worth
  Battle Brothers rows, tier-gated; holds = Battle Brothers' delivery size (smith 26, armourer 22, arms 7 + 6). tools/bohemia_armory.py
  writes 'shop' {smith, arms, armourer, beside} on weapons.json and armor.json rows, '_shop' holds on weapons.json; check refuses stale.
  engine/bohemia_shelf_odds.js deal()/shelf() is the one owner; the town screen's restock asks it (__THE_SHOPS_OWN_LIST__); the value
  band, the camp's starter loop and RARE_W are gone. AFTER: 100 in 100, best 3.18; mail coat 100, best body 245 (Battle Brothers 251).
- THE TABLE HAS THE GEAR: tools/bohemia_hits_to_kill.js gearRows() reads this measure's stages() (the door's pistol on the thug 2.93; a
  town's and a fort's most stocked weapon at his line on the Leader: the Heavy Crossbow 4.44). COMBAT owns the table; I added three rows.
- 521: every one of 66 guns is paid from the pool (G8); the Firelance tube no longer says 'refilled after'; rockets say what they cost;
  armory.json _about_round_12 says what fire.rounds means now; the readers read 'mag' first (engine/bohemia_roster.js armOf,
  slices/bohemia_ui_three_items.js). The fight's 'ammo' text is its magazine counter (weapon.ammo): LEAVE IT ON THE ROWS (I tried taking it
  off: spendOne, readyShot and nine more read it, the magazine would never empty).
- RE-AIMED, not loosened: THE SHELF READS THE TOWN S2/S3 (the list's own R 60, SO.shelf), THE PLACES BESIDE A TOWN S5 (SO.shelf hands the
  place), THE SHOP SAYS WHAT IT DOES C2 (a shield that moves both of his defences: the armorer's list has the common wooden shield).
MEASURED, NOT MINE (the same on clean main f411bbd38): THE SHOP SAYS WHAT IT DOES W1 (the crew screen reads MELEE DEF undefined).
THE FOURTEEN EYES FOUND: F537 and F529 green (the shelf legs); F530 (the jobs' wiring) and F536 (a raised stat after RAISE THEM) red, outside
this diff's path, not run on main (the gate is 15 min).
NEXT HERE (rule 482): (1) 520(a) THE SHOP'S HALF: a weapon on a gun shop's shelf shown on a man who holds one gets a third button, BUY IT AS
A SPARE, into his first empty bag slot (BohemiaRoster.bagKeys, the shop wear line slot 'bag1'), saying SWAP and its AP: the patch is
written and tested in the record's NEXT; (2) own names for Battle Brothers' plain rows on the shelf (two swords on a delivery share 'good
machete', one is hidden; WORDS); (3) the ore smelter's other second rolls (fighting axe 35, noble sword 45, warhammer 45, greataxe 40...)
and the lumber camp's axes when WORLD's attached places carry them; (4) ARMORY SIX's NEXT (1) to (5) still open (the machines' champion,
the Barbarian King's and the Orc Warlord's named weapons, the market's damaged gear, wear models, K6 on the hit event).
[bb Battle Brothers' every shop keeps its own list, every piece its own roll, whatever the town's size; the price is the gate]
[analog horror: the gun shop's back wall, one empty nail for every piece that was not delivered, the tags still hanging]

## ARMORY 6 (ARMORY SIX), 12/5: EVERY WEAPON SAYS WHAT HIT, THE CHAMPION WEARS HIS PRIZE, EACH NAMED PIECE ITS OWN ICON, NINE IN OUR SKIN (BUILD 12/5d), BUILT, NOT YET SEEN
The coordinator's round: rule 515(a) (weight between the weapon kinds) and ARMORY FIVE B's NEXT (1) to (3), in order. One commit, 2235af095.
Record: records/BOHEMIA_ARMORY_SIX_EVERY_WEAPON_SAYS_WHAT_HIT_12_5_26.md (PART ONE Battle Brothers read first; PART TWO what shipped; THE LIST).
VOTE cards armory6-every-weapon-says-what-hit-12-5 and armory6-the-champion-wears-his-prize-12-5. Gate EVERY WEAPON SAYS WHAT HIT 12/0 (new).
- 515(a): armory.json 'hits_as' (six kinds, each what it sounds like and its shake: small, big the heavy one's alone); the tool writes 'hits_as' on
  EVERY weapons.json row (229: club 57, blade 45, pistol 18, rifle 32, shotgun 12, heavy 65) and ours.weapon_kinds; check refuses a stale one.
  At the root in the fight: pistolShot carries the pistol's kind (it said the javelin's 'club'); fistsRow carries bare_hands. THE LIST is on
  top of handoffs/SOUNDS_THREE.md (SOUNDS FIVE) and handoffs/FIGHT_SCREEN.md (FIGHT SCREEN SEVEN). A new weapon gets its kind from the tool.
- NEXT (1) THE CHAMPION WEARS HIS PRIZE: engine/bohemia_wear.js of() reads a fight unit's seenWearing when its own rows are empty (drawn only,
  never weighed); champPart sets it. CHARACTER's file, one branch; their placeholders (a named helmet is a big dark dome) are theirs to improve.
- NEXT (2) OWN ICONS: slices/bohemia_ui_materials.js finishIcon: a named piece in its own finish (the look in his hand) with its feats (spike,
  horns, mail, closed mail); a shield its finish through; the bosses' hand-cut prizes keep theirs. EVERY ITEM HAS AN ICON 10/0, 484 distinct.
- NEXT (3) NINE IN OUR SKIN: the Keepers' (Barbarian Chosen, bb_all/0180) Short-Face, Dire Chain, Containment, Dire Skull, Sloth Claw, Latifrons;
  the Heavies' (Orc Warrior/Warlord) Push Bar; the Mechanic's (Fallen Hero) Server Door, Hatchback. 'only_for' their pages; champion_named
  'by_faction' sends a rolled champion to his family's page (the cause: our Keepers are our own kinds, the Barbarian Chosen's page never read).
  Keepers 50 of 75 champions in their own six; Heavies 18 of 59 the Push Bar; road crews and the Old Order none.
MEASURED, NOT MINE (the same on clean main): PATCH LAYERS R2 R5 (457 hook lines, 91 copies: this build added none), SOURCED NUMBERS (2), THE
SPOILS (the walk's tap), DRAWS WHAT HE WEARS H2, EACH ORIGIN O6a, REPO BUDGET (stale measurement).
NEXT HERE (rule 482): (1) the machines roll no champion (BESTIARY: bohemia_enemies.json champions.by_faction has no 'machines'), so the Server
Door and the Hatchback wait; the Old Order on Battle Brothers' Honor Guard page (a named weapon only, bb_all/0090) if BESTIARY agrees; (2) the
Barbarian King's and the Orc Warlord's own named weapons (Named Rusty Warblade, Skull Hammer, Orc Cleaver, Orc Axe) in our skin, by_kind lists
(today they deal the class's champion weapon); (3) the market's cheap and damaged gear where a town has no smith (with ECONOMY, ARMORY 5's (4));
(4) own wear models for the 41 named pieces (COOK, CHARACTER); (5) when SOUNDS FIVE and FIGHT SCREEN SEVEN wire the kinds, re-run the gate's K6
on their hit event and add a leg that a heavy hit shakes big.
[bb Battle Brothers gives every weapon family its own swing and impact and a grunt on the man hit; a champion's named piece is his kind's own]
[analog horror: the Containment's hazard stripes still read DO NOT OPEN, upside down on his chest]

## ARMORY 5 (ARMORY FIVE B), 12/4: THE CHAMPION'S ONE NAMED PIECE (BUILD 12/4z) AND HIS NAMED GUN IS HIS OWN GUN (BUILD 12/4zd), BUILT, NOT YET SEEN
The coordinator's round done in its order: the champion's named piece first, then the guns. Record: records/BOHEMIA_ARMORY_FIVE_THE_
CHAMPIONS_ONE_NAMED_PIECE_12_4_26.md (PART ONE Battle Brothers read whole, PART TWO 12/4z, PART THREE 12/4zd). VOTE cards
armory5-the-champions-named-piece-12-4 (95138ee7c) and armory5-the-named-guns-12-4 (c137938c4). THE GUNS GROW UP 38/0.
- 12/4z: a champion carries ONE named piece, Battle Brothers' way (bb_all/0291: a quarter each weapon, shield, armour, helmet; every one
  of the 21 champion pages' own odds in armory.json 'champion_named' by_kind -> ours.armory_champion). 32 new pieces: 11 armours, 12
  helmets (Battle Brothers' own named numbers, the middle of the wiki's ranges, its worth), 9 shields (two stats better, named_of a plain
  shield). The fight: champPiece / champPart / oneHandOf / namedWorn; wornPiece MOVED into the fight from the page's spoilsOf (one owner);
  a named shield's finish in hand (finishOf(v, 'shield')); the card says 'ON HER: THE CHAPEL DOOR (HER SHIELD)'.
- 12/4z, AT THE ROOT: `python3 tools/bohemia_armory.py write` (the FULL write) is safe again: ORIGINS' armour rows are kept whole (their
  tool's), and a weapon copied off its family no longer takes the family's 'shop' roll. Idempotent.
- 12/4zd: champNamed matched the family only, so a pistol champion was handed a melee knife (the two named daggers were the only dagger
  rows that did not shoot) and an AR a bolt rifle, a launcher a shotgun, a drone bottles: now his own gun made better (same fire), seven
  new named guns (The Pawn Ticket, Payday Loan, Margin Call, Fire Sale, Closing Bell, Bailout, Overdraft), priced by ECONOMY's tool.
  All 29 named weapons drew as a PIPE: objOf now draws a named piece as its plain piece (bohemia_ui_materials.js; 'draws'); the icon cache
  keyed by object.
MEASURED, NOT MINE (the same on clean main): ORIGINS O6a (a home town with no armour shop: flaky), A TWO-HANDER T3/T4, THE BATTERY TABLE's
CITY_WORLD copy (W4), MARKET PACK ART w_pistol, OPTIMIZE LOOT (townSellMult), THE FIGHT IS CLOSE P1/B1, SHOP SAYS W1.
NEXT HERE (rule 482, improve what is there): (1) a champion's named coat or helmet SHOWS on him in the fight (engine/bohemia_wear.js is
CHARACTER's: enemies draw no worn pieces today; the card and the spoils show it); (2) own icons for the named pieces (they draw as their
plain piece with the named glint now; COOK for models); (3) Battle Brothers' barbarian, orc and undead named armours, helmets and shields
in our skin (by_kind falls back to the leader's lists for those kinds); (4) the market's cheap and damaged gear where a town has no smith
(with ECONOMY). THE DOG FOR SALE IS DONE: CAMP FIVE shipped it (BUILD 12/4zc), off this list.
[bb a champion carries ONE named piece, rolled by his own page; a named piece is its plain piece made better]
[analog horror: The Pawn Ticket still has the pawn shop's paper tag tied to the trigger guard, the number faded]

## ARMORY 4, 12/1: THE SHELF READS THE TOWN, THE RARE GREATSWORD, SEVEN BEAT-UP GUNS (BUILD 12/2b), BUILT, NOT YET SEEN
The coordinator's round (rule 503, 499(h)) done whole. Record: records/BOHEMIA_ARMORY_FOUR_THE_SHELF_READS_THE_TOWN_12_1_26.md. VOTE card
armory4-the-shelf-reads-the-town-12-1. Gate THE SHELF READS THE TOWN 10/0 (new, in the suite; S1/S2 PLANTED; P1-P3 on the demo, fog on).
- BATTLE BROTHERS' OWN SHOP SCRIPTS are read (ninkjin/battle-brothers-scripts, attach it with add_repo: read-only, public): every shop its own
  list, a piece on the shelf when rand(0, 100) >= R; the Greatsword the weaponsmith's only, R 60; ore smelters a second roll R 45; the
  Zweihander carries it. The record's PART ONE has every shop's list (weaponsmith, armorer, fletcher, marketplace, kennel) and the price
  factors (smiths 1.25, market 1.0, kennel 0.75).
- engine/bohemia_shelf_odds.js (new): trades(place) reads WORLD 19's place.shops for place.mixFor; rare(rows, at, rnd) deals a row's own
  rolls (weapons.json 'shop', written by tools/bohemia_armory.py from armory.json shop_odds). The town screen's restock asks it: no gun shop
  no gun shelf, no armour shop no armour shelf, a camp's one stall its half (sign and keeper GUNS / PLATE, armsWord), the starters on the
  camp's stall (they were on a gun shelf no camp has a door for), an origin's own armour only where its home has an armour shop.
- The greatsword: 40.4 deliveries in 100 at a gun shop (Battle Brothers 40.6); about 2 places sell one at a time; never the band. The
  Two-Hander (house_greatsword) carries it (was a Warbrand): 8 of 8 hold it, it drops 175 in 200.
- Seven beat-up guns (worn_of): snub revolver, lever rifle, night-sight AR, scoped deer rifle, double shotgun, sawed-off, pump shotgun; every
  pre-collapse gun now has one. Pictures: tools/bohemia_armory4_the_shelf_reads_the_town_card_12_1_26.js.
- This lane's published proof pictures recompressed (armory3_hands, wolf_longsword, the cards and icons): PAGES PUBLISH is red on main
  (902.13 MB of 900, PLUMBER's), this build left it lighter than main.
ROUTED: ECONOMY FIVE the smiths' 1.25 price factor and the greatsword's price (about 4 jobs here, 8 to 13 contracts in Battle Brothers: the
price is what makes it rare there); WORLD the attached places (an ore smelter is the greatsword's second roll; watchtowers and outposts put
dogs and military gear on the market); ORIGINS a home town with no armour shop shows none of its own armour; BESTIARY and TUNING the
Two-Hander's heavier blade (85 to 100 against 50 to 75) in the House's middle mix.
NEXT HERE: THE DOG FOR SALE: the company's belt now exists on main (engine/bohemia_roster.js company() belt, CAMP FOUR's dog by the fire), so
the kennel ('dogs' in place.shops; Battle Brothers' kennel R 0, 0.75 times; the market of a place with a stone watchtower R 60) can sell the
guard dog onto a man's belt; it needs a door (WORLD 19: no town picture has a kennel; a keeper at the stall is the cheap way). Then the
market's cheap and damaged gear where a town has no smith (with ECONOMY); the champion's named armour, helmet or shield; own icons for
the 22 champion pieces.
MEASURED FOR THE CHAMPION'S NAMED PIECE (not built: it lives in the fight's champOn and the spoils' wear(), BOHEMIA_FIGHT.html, where COMBAT 8
was working this round; one system, one session): Battle Brothers' own bandit_leader.nut makeMiniboss gives a champion ONE named piece, 1 in
4 each a named melee weapon, a named shield, a named armour, a named helmet (bb_all/0291's '25% chance of a Named Axe...' is the weapon's
quarter). Ours hands the named weapon every time (round seven). To build it: named body/head rows (armory.json 'body'/'head' with 'named',
but a full `python3 tools/bohemia_armory.py write` rewrites ORIGINS' armour rows: make the tool keep them first), a named shield row, champOn
rolls the quarter and sets the piece (an enemy's armour is numbers, armB/armH, until wear() names its row), the spoils' partFound always
drops a named body/head/shield, and THE GUNS GROW UP's champion leg re-aimed to the four kinds.
[bb Battle Brothers' shops each keep their own list, every piece rolled by its rarity; the greatsword is the weaponsmith's, R 60]
[analog horror: the greatsword hangs behind the gun counter on two bent nails, its price on masking tape]

## ARMORY 3 -> ARMORY 4 (12/1): HANDOFF READY. THE ROUND THE COORDINATOR SENT (not started here: this chat is past its length)
'Your NEXT list (the rare greatsword as prize gear, gun variations), Battle Brothers first (499(h)). Rule 503 is coming: not every town
sells guns or armour (WORLD 19 builds each town's mix from records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md: gear lives in forts);
make sure your shop stock reads a town's mix and does not assume every town has everything. Register a VOTE card.'
WHERE TO START: read the town mix record first; the shelf is slices/BOHEMIA_SETTLEMENT_SCREEN.html restock() (line ~653; round three
already keeps named pieces off every shelf there); the armory's tier (camp/town/fort) is each piece's armory.tier in weapons.json; the
dog's file says sold_at town and fortress (records/target/bb/hounds.json) and should read the same mix once WORLD 19 writes it.
STILL OPEN FROM THIS CHAT: the dog on a shelf and in the company's gear (a belt slot), the armoured dogs (55, 85), the dog's icon; the
champion's named armour, helmet or shield; own icons for the 22 champion pieces; TUNING to re-measure the Lone Wolf with the longsword
(14 of 20 against two and three dire wolves). The greatsword as prize gear exists (The Headliner, a champion's); a boss or a lair's own
greatsword is the next step if BOSSES wants one. Gate: gates/the_guns_grow_up_gate.js (35/0), every leg planted.

## ARMORY 3, 11/30 round eight: THE DOG AND THE LONE WOLF'S BLADE (BUILD 11/30c), BUILT, NOT YET SEEN
VOTE card armory3-the-dog-and-the-lone-wolfs-blade-11-30. The Lone Wolf starts with the Longsword in both hands (origins.json wolf kit);
the Greatsword is prize gear (The Headliner). FOR TUNING: alone against two and three dire wolves he now wins 14 of 20 (17+ with sword and
shield); EACH ORIGIN ITS OWN O5's bar is two in three; re-measure the god (rule 500). NEXT HERE: the dog on a shelf in towns and forts and
in the company's gear (the belt slot), the armoured dog (55 and 85), its own icon; the champion's named armour, helmet or shield.

## ARMORY 3, 11/30: THE DOG ON THE BELT, ITS FILE (for COMBAT SIX, the moment it exists)
THE DOG'S FILE: records/target/bb/hounds.json. slot (belt, no fatigue, one a man), unleash (3 AP, 15 fatigue, a free tile next to him,
acts at once, on its own), behaviour (rushes fleeing/ranged/specialists/men not in melee; men already on him keep on him; area hits the
dog; no morale when it dies; dies for good), dogs[0] guard_dog (German Shepherd, enemy_row wardog, bite wardog_bite_10, numbers, look
slices/fight_rig/beast_feral_dog_shepherd.webp, price 41 AA by gun_street.json, sold_at town and fortress, never a camp), armored_later.
Every number cites bb_all/1033_Hounds, 2174_Wardog, 2175_Wardog Armor, 2176_Wardog Bite.

## ARMORY 3, 11/28 round seven: THE CHAMPIONS' PIECES (BUILD 11/28m)
BUILT, NOT YET SEEN. Record: the ROUND SEVEN section of records/BOHEMIA_ARMORY_THREE_THE_GUNS_GROW_UP_AND_THE_DRONE_11_27_26.md. VOTE card
armory3-the-champions-pieces-11-28. 22 champion named pieces (armory.json 'named' champion), champOn puts the one of his class and grip in a
champion's hand (always drops); every named piece (bosses' too) has its own finish in hand (ours.armory_finish, finishOf/finishCell in the
fight's hand drawing); six worn guns for the one-off types. THE GUNS GROW UP 32/0.
NEXT: the champion's named armour, helmet or shield (Battle Brothers' champion carries one of four), with CHARACTER 4's champion looks;
icons of their own for the 22 (they use their class's icon in a gold frame now); the drone's sounds with SOUNDS 3.

## ARMORY 3, 11/28: PAOLO SPOKE TO THIS CHAT ABOUT HIS PLACE (ask rows 788, 789), NOT A WEAPONS ROUND
He said his place's building was broken and asked for one camera; it was fixed in HOME BASE's code the same round (BUILD 11/28k, see
handoffs/HOME_BASE.md's note from ARMORY 3). The weapons lane's own NEXT is unchanged: named armour and helmets, the champions' kit a tier
up with BESTIARY 4, the drone's sounds with SOUNDS 3.

## ARMORY 3, 11/27 round three: THE PRIZES NO STALL SELLS (rule 493(c), 495; BUILD 11/27zy)
BUILT, NOT YET SEEN. The record's ROUND THREE section. armory.json 'named' + 'named_of' (eight prizes, one per boss: the Locksmith, the
Machinist, the Plate, the Tooth, the Lens, the Cistern, the Smith, the Dogs); boss_act_one.json names each as the boss's weapon; the
shelf's pick passes named rows (settlement restock); engine/bohemia_spoils.js drops a named piece every time; the fight's spoils report
marks it. Icons in bohemia_ui_materials.js. Gate THE GUNS GROW UP 28/0. Proof ONLY=bosses. VOTE armory3-the-named-prizes-11-27.
NEXT: named armour and helmets (Battle Brothers' named armours: the same 'named' key on armory body/head rows); the champions' tier up
with BESTIARY 4 (carried_by on the named or the armory's better rows for each champion kind); a named prize for bosses 13 to 18 that hold
no armory piece yet (THE BARBER needs a kind that shoots, BOSSES' call).
[bb Battle Brothers: champions always carry a named item, and named items always drop]
[analog horror: a hammer worn to a mirror, lying where its smith fell]

## ARMORY 3, 11/27 round two: BEAT-UP GUNS, THE DRONE LIT BEFORE YOU SEND IT (rule 490(e), 482; BUILD 11/27q)
BUILT, NOT YET SEEN. The record's ROUND TWO section. armory.json keys 'worn_of' + 'worn' {hit, value_pct} (six beat-up pieces) and
'own_gun' (COOK's own gun pictures by_row in slices/fight_rig/own_guns.json); the Double Shotgun; fire_shapes 'Launch Drone' (cross),
fire_bands drone flat line; the fight's nextAct says SEND / SPOT and the drone's men ON IT. Gate THE GUNS GROW UP 23/0. Proof ONLY=hands,cross.
VOTE armory3-worn-guns-and-the-drone-lit-11-27. Shops stock by tier with no change (measured).
NEXT: own models for the AR, Kalash, belt-fed, rockets, drone kit (COOK SIX; no Blender here); the whine and blast (SOUNDS 3); the
roles (BESTIARY 3); a worn version for the rockets and the belt if he likes the beat-up ones.
[bb Battle Brothers sells the same weapon at different qualities by its row; ours by its wear]
[analog horror: a beat-up rifle with the paint worn to the metal, taped where it cracked]

## ARMORY 3, 11/27: THE GUNS GROW UP, AND THE DRONE (rules 489(b), 490; ask rows 758, 762, 763; BUILD 11/27h)
BUILT, NOT YET SEEN. records/BOHEMIA_ARMORY_THREE_THE_GUNS_GROW_UP_AND_THE_DRONE_11_27_26.md (PART ONE the cited research: the 393
million guns, 32 million semi-automatic rifles, the switches, the FGC-9 and the Luty, the RPG-7 and the LAW, Ukraine's 1.5 million FPV
drones and the shotguns that drop them, night and heat sights, Battle Brothers' ranged ladders, its gunpowder areas, the Fire Pot,
the Firelance; PART TWO what shipped).
- Sixteen pieces in records/target/bb/armory.json, new key 'fire' {mode semi|burst|belt|rocket|tube|drone|spot, burst, mag, rounds,
  per_shot, consumable, sight}; blocks fire_numbers (-> ours.armory_fire), fire_bands (-> ours.range_bands rocket, drone), fire_shapes
  (-> weapon_shapes.json Traverse, Fire Rocket, marked 'armory'). RUN `python3 tools/bohemia_armory.py write weapons` (NEW: weapons
  only; a full `write` rewrites ORIGINS' armour rows, measured, do not).
- The fight: __ARMORY_THREE__ in slices/BOHEMIA_FIGHT.html (burstOn, launchDrone, droneLands, shootDrone, spotOn, armoryFirst, the
  hooks in strike/canStrike/resolveAttack/shapeTiles/beginTurn/afterAction/sideSees/chanceWith/vision/reach/settleRounds); the
  drawing drawDroneGround, drawDrones, droneIcon, the SHOOT THE DRONE square (its key is in the bar's key).
- Icons: sixteen in slices/bohemia_ui_materials.js. Gate gates/the_guns_grow_up_gate.js (new, 19/0); weapon_shapes_gate.js amended.
- Proof: tools/bohemia_armory_three_proof.js (ONLY=burst,belt,rocket,drone,mine,spot) -> records/target/armory/armory3_*.jpg.
- VOTE: armory3-the-guns-grow-up-11-27 (slices/vote/ARMORY3_THE_GUNS_GROW_UP_11_27.html).
NEXT for this lane (rule 482: improve what is there first): the drone's whine and the blast's sound (SOUNDS); a drone of his own
picked by hand lights its cross before the tap (the preview shows the man's tile only today); the burst's preview says rounds;
variations by condition (beat-up/solid/good) for the armory's guns; the operator, rocket man and gunner roles land with BESTIARY 2.
[bb Battle Brothers: four ranged ladders by worth, the enemy's rank carries the tier, gunpowder hits an area you always see lit]
[analog horror: the drone feed's scan lines crawl down the lit tiles; you hear it before you see it]

## ARMORY 2, 11/2: THE WHIP AND THE POOL POLE SPEAR (rule 320, ask lines 316 and 317; BUILD 11/3zr)
SHIPPED, NOT YET SEEN. records/BOHEMIA_ARMORY_THE_WHIP_AND_THE_POOL_POLE_SPEAR_11_2_26.md.
- Five pieces in records/target/bb/armory.json (written by tools/bohemia_armory.py): the pool pole spear (a one-tile spear, the
  funny starter), the extension cord (the starter whip), the live wire (stun one in four, a cell a lash), the barbed wire (three
  bleeding stacks, cuts bare hands), the rodeo bullwhip (+10, the crack's nerve check). New spec keys: starter, prop, lash, tune, whip.
- The fight: ours.whip (reach 2, Battle Brothers' bleeding and Disarm, AUTO's two weights); isWhip/reachOf; bleeding ticks at the
  bleeding man's turn end; DISARM on the sweep's button; the stun takes his next turn; the preview tapes two tiles and lights the
  man picked or armed; AUTO lashes from the second tile; THE LASH drawn (LASH_KEYS, six keys a beat, the crack on the landing's key).
- The shops: a 'starter' row on every camp's smith shelf. The purse: the fight's cellsBurned leaves it at the end (the alpha).
- Gates: gates/the_whip_reaches_two_tiles_gate.js (new, 13/0); melee_is_one_tile... amended (a whip reaches two, never three).
- Proof: tools/bohemia_armory_whip_proof.js (ONLY=lash for the lashes alone) -> records/target/armory/whip_*.
NEXT for this lane: the other six of the coordinator's ten whips (velvet rope's hook disarm, fire hose knockback, choke-chain pull,
charger cable two lashes, seatbelt bruise, lab-beast hide) as armory.json entries plus their effects in lashCosts/whipLanded; own 3D
models for the five (COOK); gloves when CHARACTER draws them (the barbed wire's 150 line); a crack and a cord sound (SOUNDS).

## ARMORY 1, 11/2: FOURTEEN WEAPONS AND NINE ARMOURS (rule 302, ask line 289)
records/BOHEMIA_ARMORY_TWELVE_GUNS_AND_BLADES_AND_NINE_ARMOURS_11_2_26.md.
