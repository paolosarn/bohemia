# WORLD 24: THE PLACES BESIDE A TOWN (12/4/26)

BUILD 12/4zzm - THE PLACES BESIDE A TOWN. BUILT, NOT YET SEEN. VOTE world24-the-places-beside-a-town-12-4 (ui, STAND-IN).
Gate: THE PLACES BESIDE A TOWN 13/0 (gates/the_places_beside_a_town_gate.js, in the suite).
The job: WORLD 22's NEXT (1) ATTACHED PLACES, the Battle Brothers way, and (2) the town screen's tap on a SHUT shop. Rules 503 (Paolo 12/1:
'Not all cities and settlements have the same stuff... That's why you want to go explore'), 504(a) ('plus one per attached place'), 499(h)
(Battle Brothers first, then ours), 495 (at the root, one thing one place), 433 (a detail when he taps), 480(b) and 482 (improve what is
there), 512 (light: the door's weight checked), 510 (one act: EYES 4's 'this generation' line).

## 1. MEASURED BEFORE
- No town of ours had a single attached place. town_clock.json said 'no town of ours has attached places yet, so plus none'; ECONOMY SIX's
  price hook (stall_prices.json attached_add, +3% each) and ARMORY 4's smelter roll (armory.json: 'R 45 waits on WORLD's attached places')
  both waited on this lane. CAMP FIVE rolled only the four military ones (posts), each alone and with no cap.
- The hall: 3 / 5 / 7 men by size, every refill, and never more than twelve could stand there (the post dealt two batches of six).
- A finger on a shut shop did nothing.
- The day's end card said 'this generation: N buildings up' (EYES 4 s6; rule 510 has one act).

## 2. BATTLE BROTHERS FIRST
- The coordinator's count of its own settlement files (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md): s5 every attached place of
  all 46 northern files with its chance after the cap; s2 the cap (small 3, medium 4, large forts 5, large villages 6) and the roster
  (minimum 3 / 5 / 7, maximum plus one per working place); s3 what they change (+3% prices each, goods, recruits, patrols; a usable non-military
  one starts ruined 8% of the time).
- What each one does: the wiki page (reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/1765_Settlements and attached locations.txt), read
  this round, in section 3.
- Battle Brothers' map tooltip on a settlement lists its attached places: ours is his map's held finger (rule 433).

## 3. OURS, PLACE BY PLACE (his words draft:true; 'does' for the lane that owns it; kept out of the game's file for the door's weight)
| id | his words | what it does (Battle Brothers; built: +1 man and +3% for every working one) |
|---|---|---|
| amber_collector | the glass pickers | amber to trade |
| beekeeper | the beehives | mead; farmhands come looking |
| blast_furnace | the foundry | the armour shop makes heavy armour |
| brewery | the brewery | beer |
| dye_maker | the dye works | dyes to trade |
| fishing_huts | the fish ponds | dried fish and throwing nets; fishermen come looking |
| fletchers_hut | the reloading bench | rounds at the market |
| fortified_outpost | the walled checkpoint | militia, deserters, old soldiers, sellswords and hedge knights come looking; one more patrol; its market sometimes sells a war dog (CAMP FIVE) |
| gatherers_hut | the foragers | roots and berries |
| gem_mine | the turquoise dig | uncut stones to trade |
| goat_herd | the goat pens | goat cheese |
| harbor | the dock | the dock (rule 501(a), the lake boat: never rolled here) |
| herbalists_grove | the herb garden | medicine at the market |
| hunters_cabin | the hunters' camp | cured meat |
| leather_tanner | the tannery | more light armour at the armour shop |
| lumber_camp | the house wreckers | good wood to trade; woodcutters come looking |
| militia_trainingcamp | the militia camp | militia, deserters and old soldiers come looking for work; the town fields one more patrol |
| mushroom_grove | the mushroom cellar | mushrooms, the strange ones too; cultists come looking |
| orchard | the orchard | dried fruit |
| ore_smelters | the scrap smelter | the gun shop gets its best pieces: the greatsword's second roll (R 45, ARMORY's shop_odds) |
| peat_pit | the charcoal pit | fuel bricks to trade |
| pig_farm | the pig farm | smoked ham; farmhands come looking |
| salt_mine | the salt dig | salt to trade |
| stone_watchtower | the concrete guard tower | militia, deserters and old soldiers come looking for work; the town fields one more patrol; its market sometimes sells a war dog (CAMP FIVE) |
| surface_copper_vein | the wire strippers | copper to trade |
| surface_iron_vein | the car crusher | a wider choice of weapons at the gun shop |
| trapper | the trappers | furs to trade |
| wheat_fields | the wheat field | grain and bread; farmhands come looking |
| winery | the still | wine |
| wooden_watchtower | the lookout tower | militia, deserters and old soldiers come looking for work; the town fields one more patrol |
| wool_spinner | the sewing room | cloth to trade |
| workshop | the machine shop | tools and supplies at the market |
Built this round: every one +1 man at the hall and +3% on prices; the scrap smelter's greatsword roll. FOR ARMORY: blast furnace, tannery,
car crusher (the shops' stock). FOR ECONOMY: the market's goods (machine shop, reloading bench, herb garden and the food and trade lines).
FOR PEOPLE: the trades that come looking (the military ones, farmhands, fishermen, woodcutters, cultists). FOR FACTIONS / WORLD 13: one more
patrol for each military one. FOR DIRECTION / COOK: a picture of each on the map where the town stands (none yet; until then the keeper and
his map's held finger name them).

## 4. HOW IT ROLLS (tools/bohemia_world24_attached_places.py, engine/bohemia_town_mix.js attached)
- The record keeps the chance AFTER the cap, not the order the file calls them in. The tool takes the record's order (highest first) and
  fits each place's raw chance so that rolling them in that order and stopping at the cap gives back the record's chance (raw = chance /
  the chance there is still room). 43 of 46 files fit exactly. Three cannot reach their last place's chance under the cap
  (large_mountains_fort 10.1 points short on its wheat field: the Remnants; large_snow_fort 3.6; large_tundra_fort 3.4): named in the data
  ('short') and in the gate, the same way the cap cuts the last calls in Battle Brothers' own files.
- Once a game per place, on its own stream (the shops' roll never moves: 0 of 200 games). Measured over 20,000 games a file: every place
  within 0.75 points of the record past the named shortfall, never past the cap, 8.0% of the others start burned, no military one ever.
- CAMP FIVE's watch (the war dog's door) is now the military part of the same roll (rule 495(b)); its chances agree with the record
  (S1), THE DOG FOR SALE stays 5/0 (Cartel 96%, Mob 98%, Remnants 82% keep a dog's watch).
- Men: engine/bohemia_town_clock.js menRoll, between the size's men and one more per working place, evenly, the same all of a refill's days
  (1,000 refills of a fortress with four: 190 / 205 / 199 / 220 / 186 for 7 to 11). The record names both ends, not how the script picks.
- Measured and fixed on the way (rule 495(a)): menRoll's first draft took a bare hash's top bits, which barely move between neighbouring
  refills (7 to 11 men came 2, 86, 22, 28, 62 times in 200): now the seed's own stream. The hall's post dealt at most twelve: now as many
  batches of six as the town has men (Caravans' fair asked 14).

## 5. WHAT HE SEES (the demo, the stranger's game)
- THE HALL: 'Men from the pig farm, the trappers and four more places want work.' (the news first: a full hall's sheet keeps its keeper to
  one line under UI 9's no-scroll layer, and the old 'These want work.' took the whole of it); a town with news says it after the news:
  'Some walked in from the lookout tower, the militia camp and two more places out past the wall. The dye works burned, the still too, so
  nobody comes from there.' Network 7 men before, 12 now.
- HIS MAP: a held finger on a town he has walked into: 'BESIDE IT: PIG FARM · TRAPPERS · MILITIA CAMP · LOOKOUT TOWER · FORAGERS · CHARCOAL PIT'
  (burned ones counted: '2 BURNED').
- A SHUT SHOP: a finger on it and the nearest one in the street answers with his face: 'The gun shop? Shut since the money died. Remnants
  has guns, a few hours north. You know the place.' The town is the valley's own roll (a local knows), the hours the road's on rough going
  (MIN_PER_CELL x FN a block), the way it lies, and 'You know the place.' when his map has been there. Nothing close: 'Try the forts.'
  (Battle Brothers: gear lives in forts.) A shut shop counts as a building for the crowd's fair tap (a body in front only answers on his body).
- PRICES: everything a town with working places sells and buys, +3% each (a fortress with three: 1.19), ECONOMY's own hook, unchanged.
- THE SHELF: a gun shop with a working scrap smelter beside it carries the greatsword 73.5% of deliveries (40.6% without).
- THE BENCH (fog off, what older checkers measure): no places, no nearest-shop answers, the hall as before.

## 6. GATES (foreground, this box)
THE PLACES BESIDE A TOWN 13/0 (new). THE DOG FOR SALE static 5/0, NOT EVERY TOWN HAS THE SAME STUFF static 8/0, THE WEIGHT 7/0 (the door 9.0 of
9.6 MB; town_mix.json +3.1 KB on the wire after the 'does' table moved here), DERIVED FRESHNESS 11/0; the rest in the commit message.
RE-AIMED (rule 495(a), the reason in a comment in each): THE ROUND OF THE TOWNS P1 (the men are menRoll's for the working places), the
century record's B5 ('since you came', rule 510).

## 7. NOT DONE, AND WHY
- A picture of each place on the map: art, DIRECTION's and COOK's (rule 100); asked in the handoff, never drawn as paint here.
- The goods, the armour and weapon stock, the recruits' trades and the patrols (section 3): each its owner's system; the data names them.
- His place (Custom) rolls none: it is HOME BASE's and grows by what he builds (rule 497).

[bb Battle Brothers builds a town's farms, mines and towers outside its walls; each one sends men to its hall, puts 3% on its prices and
changes what it sells, and its map tooltip lists them.]
[analog horror: the keeper names the smelter and the guard tower his men walked in from, and then the foundry, which burned, so nobody comes
from there.]
