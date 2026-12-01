# Battle Brothers: The Town Mix (what each place has, in percent)

Source: ninkjin/battle-brothers-scripts, decompiled vanilla scripts, scripts/entity/world/settlements (47 settlement files), with the slot, harbor and counter rules read from scripts/entity/world/settlement.nut and settlements/buildings/.

How to read every number below:

- A percent is the chance the building exists right after the settlement is generated, read straight from that file's `onBuild()`.
- "Steady state": the world already holds at least one kennel, fletcher, barber and taxidermist (the global counters in `this.Const.World.Buildings` are above zero). The FIRST eligible settlement built gets some buildings forced; see caveat 1.
- The DLC flag `this.Const.DLC.Unhold` (Beasts and Exploration) is assumed ON. The no-DLC numbers are in the per-file notes.
- Group rows are unweighted: each settlement type (each file) counts once. How many of each type the world generator actually spawns is not in this folder.
- Recruits (crowd) and the marketplace are in every settlement, 100%. They are not counted as "shops" below.
- `rand(1, 100) <= 33` is 33%, not 33.3%. `rand(1, 3) == 1` is 33.3%.

## 1. Summary: buildings by size and kind (steady state, DLC on)

| Group | Types | Armorer | Weaponsmith | Fletcher | Temple | Barber | Kennel | Tavern | Training hall | Taxidermist | Alchemist | Arena | Harbor built in | Avg shops |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Small villages | 8 | 4 | 8 | 11 | 10 | 0 | 0 | 5 | 0 | 20 | 0 | 0 | 1 of 8 | 0.6 |
| Small forts | 8 | 35 | 31 | 4 | 0 | 0 | 29 | 0 | 0 | 0 | 0 | 0 | 1 of 8 | 1.0 |
| **Small, all** | 16 | 20 | 19 | 7 | 5 | 0 | 15 | 3 | 0 | 10 | 0 | 0 | 2 of 16 | 0.8 |
| Medium villages | 8 | 11 | 8 | 7 | 25 | 29 | 0 | 100 | 0 | 10 | 0 | 0 | 1 of 8 | 1.9 |
| Medium forts | 8 | 88 | 88 | 17 | 25 | 0 | 29 | 42 | 0 | 0 | 0 | 0 | 1 of 8 | 2.9 |
| **Medium, all** | 16 | 49 | 48 | 12 | 25 | 15 | 15 | 71 | 0 | 5 | 0 | 0 | 2 of 16 | 2.4 |
| Large villages | 7 | 40 | 14 | 24 | 100 | 54 | 0 | 100 | 18 | 29 | 0 | 0 | 1 of 7 | 3.8 |
| Large forts | 7 | 93 | 86 | 26 | 22 | 0 | 0 | 62 | 97 | 0 | 0 | 0 | 1 of 7 | 3.9 |
| **Large, all** | 14 | 66 | 50 | 25 | 61 | 27 | 0 | 81 | 57 | 14 | 0 | 0 | 2 of 14 | 3.8 |
| City state, 3rd and later built | 1 | 100 (southern) | 100 (southern) | 0 | 100 (southern) | 0 | 0 | 0 | 0 | 0 | 100 | 0 | coast only | 4 |
| City states, first three together | 1 | 67 | 67 | 0 | 100 | 0 | 0 | 0 | 0 | 33 | 100 | 33 | coast only | 4 |
| All villages (every size) | 23 | 17 | 10 | 14 | 43 | 26 | 0 | 67 | 5 | 19 | 0 | 0 | 3 of 23 | 2.0 |
| All forts (every size) | 23 | 71 | 67 | 15 | 15 | 0 | 20 | 33 | 30 | 0 | 0 | 0 | 3 of 23 | 2.5 |
| **All 46 northern types** | 46 | 44 | 39 | 14 | 29 | 13 | 10 | 50 | 18 | 10 | 0 | 0 | 6 of 46 | 2.3 |

"Harbor built in" counts the types that add the port themselves (fishing villages and coast forts). Any other settlement gets a harbor only if its tile touches the sea (see section 2); that is geography, not a roll, and its rate cannot be read from these files.

What the table says in plain words:

- Gear lives in forts. A fort has an armorer 71% and a weaponsmith 67% of the time; a village 17% and 10%. Medium and large forts nearly always have both smiths.
- Comfort lives in villages. Every medium and large village has a tavern; every large village has a temple; barbers appear only in medium and large villages.
- Size unlocks buildings. Kennels exist only in small and medium forts. Training halls exist only in large settlements (97% of large forts). Alchemists and the arena exist only in the southern city states.
- Small places are thin: on average under one shop each, and a small village has no shop at all most of the time.

## 2. Slots: how many buildings a place can hold

- Every settlement has exactly **6 building slots** (`this.m.Buildings.resize(6, null)` in settlement.nut). Slot 5 is always recruits, slot 2 is always the marketplace.
- Slot 3 is the harbor when the settlement is coastal: `build()` puts `port_building` in slot 3 before `onBuild()` runs. So an inland settlement has **4 free shop slots** and a coastal one has **3**.
- Coastal means: a neighbouring tile is Ocean or Shore AND a reachable deep-ocean map edge is found; otherwise `IsCoastal` is set back to false.
- Fishing villages and coast forts also place the port in slot 3 themselves. If such a place is not really coastal, `port_building.isHidden()` hides it, so those types never have more than 3 shop slots either way.
- `addBuilding()` with no free slot silently drops the building (and still bumps the world counter).
- Shop counts the code produces: small 0 to 2 (mean 0.8), medium 1 to 3 (mean 2.4), large 3 to 4 (mean 3.8), city state 4. Every large type except the coast fort and the fishing village rolls 4 shops (the large farming village rolls 3 or 4), so it fills all 4 inland slots exactly.
- Attached-location cap (`AttachedLocationsMax`): small 3, medium 4, large forts 5, large villages 6, city state 6. Fishing villages and coast forts get +1 (small, medium) or +2 (large) for the harbor dock.
- Other size and kind effects in `build()` and `updateRoster()`: starting Resources 100 / 150 / 200 by size, +50 for a fort, +100 for a city state. Hiring roster minimum 3 / 5 / 7 by size; the maximum is that minimum plus one per active attached location; southern settlements get +2 minimum and +1 maximum.

## 3. Summary: attached locations by size and kind

Chances are after the per-settlement cap, assuming every placement finds a tile (terrain failures can only lower them). Military-looking ones are named in their own columns.

| Group | Cap | Wooden watchtower | Stone watchtower | Fortified outpost | Militia training camp | Most likely others (avg chance) |
|---|---|---|---|---|---|---|
| Small villages | 3 (fishing 4) | 3 (only the snow village, 25) | 0 | 0 | 0 | wheat fields 22, pig farm 19, hunters cabin 19, herbalists grove 19, gatherers hut 19, trapper 16 |
| Small forts | 3 (coast 4) | 28 (all 8 types) | 0 | 0 | 0 | gatherers hut 47, leather tanner 36, wheat fields 19, surface iron vein 19, hunters cabin 19 |
| Medium villages | 4 (fishing 5) | 18 (all 8 types) | 0 | 0 | 0 | wheat fields 23, trapper 23, leather tanner 22, peat pit 21, pig farm 19 |
| Medium forts | 4 (coast 5) | 0 | 76 (all 8 types) | 54 (7 of 8; none at the mountains fort) | 0 | ore smelters 38, blast furnace 34, workshop 27, leather tanner 24 |
| Large villages | 6 (fishing 8) | 77 (all 7 types) | 0 | 0 | 73 (all 7 types) | herbalists grove 27, trapper 26, peat pit 24, hunters cabin 23 |
| Large forts | 5 (coast 7) | 0 | 72 (all 7 types) | 68 (6 of 7; none at the mountains fort) | 0 | ore smelters 89, blast furnace 77, workshop 39 |
| City state | 6 | 0 | 80 (southern version) | 0 | 70 (southern version) | southern goat herd 1 to 2 always rolled; incense dryer, silk farm, plantation; southern dye maker 0 to 1; harbor docks x2 and southern fishing huts 0 to 1 only if coastal |

The pattern: villages guard with a wooden watchtower; medium and large forts with a stone watchtower plus a fortified outpost; large villages add a militia training camp. Large forts almost always smelt ore (ore smelters, blast furnace). Most types also roll a "trade pair" where one of the two is guaranteed and the other is 50% (for example wheat fields and orchard at the small farm fort).

City-state special: the 1st, 2nd and 3rd southern settlement in the entity list get 2 incense dryers, 2 silk farms and 2 plantations respectively; every other combination rolls 0 to 1 of each. The cap of 6 cuts the later calls (dye maker, goat herd) often; that was not enumerated because it depends on the coastal flag and the southern index.

What an attached location changes, as far as settlement.nut shows:

- Recruits: +1 to the hiring roster maximum per active location; each location can also edit the recruit background list (`onUpdateDraftList`).
- Prices: the shop price multiplier is 0.95 / 1.02 / 1.10 by size, +0.03 per active usable location (buying and selling both).
- Goods: each active location adds its trade goods to the settlement's produce (`onUpdateProduce`) and edits shop stock (`onUpdateShopList`). The marketplace stocks a fallback food when the matching location is missing, for example (no fishing huts: dried fish at size 2+; no pig farm: smoked ham at any size; no wheat farm: bread; no beekeeper, goat herd, orchard or winery: mead, goat cheese, dried fruit, wine at size 3).
- Patrols: each active MILITARY attached location raises the settlement faction's unit cap by 1, starting from 1 (`onAttachedLocationsChanged`).
- Ruins at start: a usable, non-military location has an 8% chance to be built inactive.
- If the settlement is destroyed, all its attached locations go inactive.

## 4. Per-file table: buildings (steady state, DLC on)

Harbor "100" means the file adds the port itself; "coast only" means it appears only if the tile is coastal. Avg shops excludes recruits, marketplace and harbor.

| File | Armorer | Weaponsmith | Fletcher | Temple | Barber | Kennel | Tavern | Training hall | Taxidermist | Harbor | Avg shops | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| small_coast_fort.nut | 33.3 | 33.3 | - | - | - | 33.3 | - | - | - | 100 | 1.00 | One of three. Kennels == 0 forces the kennel. |
| small_farm_fort.nut | 33.3 | 33.3 | - | - | - | 33.3 | - | - | - | coast only | 1.00 | Same as coast fort. |
| small_forest_fort.nut | 33.3 | - | 33.3 | - | - | 33.3 | - | - | - | coast only | 1.00 | Kennels == 0 forces kennel; else Fletchers == 0 forces fletcher. |
| small_mountains_fort.nut | 50 | 50 | - | - | - | - | - | - | - | coast only | 1.00 | Two separate 50% rolls: both 25%, neither 25%. If Kennels == 0, a kennel and NO smiths. |
| small_snow_fort.nut | 33.3 | 33.3 | - | - | - | 33.3 | - | - | - | coast only | 1.00 | Kennels == 0 forces kennel. |
| small_steppe_fort.nut | 33.3 | 33.3 | - | - | - | 33.3 | - | - | - | coast only | 1.00 | Kennels == 0 forces kennel. |
| small_swamp_fort.nut | 33.3 | 33.3 | - | - | - | 33.3 | - | - | - | coast only | 1.00 | `!Kennels == 0` quirk, caveat 3. |
| small_tundra_fort.nut | 33.3 | 33.3 | - | - | - | 33.3 | - | - | - | coast only | 1.00 | `!Kennels == 0` quirk, caveat 3. |
| small_farming_village.nut | - | - | - | 25 | - | - | 18.8 | - | - | coast only | 0.44 | Tavern is a second 25% roll only if the temple roll fails. |
| small_fishing_village.nut | - | - | - | 20 | - | - | - | - | - | 100 | 0.20 | |
| small_lumber_village.nut | - | - | 33.5 | - | - | - | - | - | 33 | coast only | 0.67 | Taxidermist forced if none exists. No DLC: fletcher 50. |
| small_mining_village.nut | - | - | 33.5 | - | - | - | - | - | 33 | coast only | 0.67 | Same as lumber village. |
| small_snow_village.nut | 30 | 21 | - | - | - | - | - | - | - | coast only | 0.51 | Weaponsmith is a second 30% roll only if the armorer roll fails. |
| small_steppe_village.nut | - | - | 18.8 | 14.1 | - | - | 25 | - | - | coast only | 0.58 | Chain of three 25% rolls: tavern, then fletcher, then temple. |
| small_swamp_village.nut | - | - | - | 22.1 | - | - | - | - | 33 | coast only | 0.55 | Taxidermist forced if none. No DLC: temple 33. |
| small_tundra_village.nut | - | 40 | - | - | - | - | - | - | 60 | coast only | 1.00 | `Taxidermists == 0 \|\| rand(1, 100)` is always true, caveat 4. No DLC: temple 12. |
| medium_coast_fort.nut | 50 | 50 | - | 33.3 | - | 33.3 | 33.3 | - | - | 100 | 2.00 | Armorer or weaponsmith, never both. `!Kennels == 0` quirk, caveat 3. |
| medium_farm_fort.nut | 100 | 100 | - | 33.3 | - | 33.3 | 33.3 | - | - | coast only | 3.00 | Kennels == 0 forces kennel. |
| medium_forest_fort.nut | 50 | 50 | 100 | 33.3 | - | 33.3 | 33.3 | - | - | coast only | 3.00 | Kennels == 0 forces kennel. |
| medium_mountains_fort.nut | 100 | 100 | - | - | - | - | 100 | - | - | coast only | 3.00 | No roll at all. |
| medium_snow_fort.nut | 100 | 100 | - | 33.3 | - | 33.3 | 33.3 | - | - | coast only | 3.00 | Kennels == 0 forces kennel. |
| medium_steppe_fort.nut | 100 | 100 | 33.3 | 33.3 | - | 33.3 | - | - | - | coast only | 3.00 | Fletchers == 0 forces fletcher, then Kennels == 0 forces kennel. |
| medium_swamp_fort.nut | 100 | 100 | - | 33.3 | - | 33.3 | 33.3 | - | - | coast only | 3.00 | Kennels == 0 forces kennel. |
| medium_tundra_fort.nut | 100 | 100 | - | - | - | 33.3 | 66.7 | - | - | coast only | 3.00 | Kennels == 0 forces kennel. |
| medium_farming_village.nut | - | - | - | 50 | 50 | - | 100 | - | - | coast only | 2.00 | Barbers == 0 forces barber. |
| medium_fishing_village.nut | - | - | - | 33 | 33 | - | 100 | - | - | 100 | 1.66 | 66% gate, then barber or temple. Barbers == 0 makes barber 66. |
| medium_lumber_village.nut | - | - | 25 | 25 | 25 | - | 100 | - | 25 | coast only | 2.00 | Forced in order if missing: taxidermist, fletcher, barber. No DLC: fletcher, barber, temple 33.3 each. |
| medium_mining_village.nut | 33.3 | 33.3 | - | 33.3 | - | - | 100 | - | - | coast only | 2.00 | |
| medium_snow_village.nut | 33.3 | 33.3 | - | - | 33.3 | - | 100 | - | - | coast only | 2.00 | |
| medium_steppe_village.nut | - | - | 33.3 | - | 33.3 | - | 100 | - | - | coast only | 1.67 | Temple branch is unreachable; 33.3% get no extra shop. Caveat 4. |
| medium_swamp_village.nut | - | - | - | 33.3 | 33.3 | - | 100 | - | 33.3 | coast only | 2.00 | Taxidermist forced if none. No DLC: temple 66.7, barber 33.3. |
| medium_tundra_village.nut | 25 | - | - | 25 | 25 | - | 100 | - | 25 | coast only | 2.00 | Taxidermist forced if none. No DLC: temple 50, armorer 25, barber 25. |
| large_coast_fort.nut | 50 | 50 | - | - | - | - | 100 | 100 | - | 100 | 3.00 | Armorer or weaponsmith, never both. |
| large_farm_fort.nut | 100 | 100 | 33.3 | 33.3 | - | - | 33.3 | 100 | - | coast only | 4.00 | Fletchers == 0 forces fletcher. |
| large_forest_fort.nut | 100 | 100 | 100 | - | - | - | 20 | 80 | - | coast only | 4.00 | Training hall 80 or tavern 20. |
| large_mountains_fort.nut | 100 | 100 | - | - | - | - | 100 | 100 | - | coast only | 4.00 | No roll at all. |
| large_snow_fort.nut | 100 | 100 | - | 40 | - | - | 60 | 100 | - | coast only | 4.00 | |
| large_steppe_fort.nut | 100 | 50 | 50 | 30 | - | - | 70 | 100 | - | coast only | 4.00 | Fletcher or weaponsmith; Fletchers == 0 forces fletcher. |
| large_tundra_fort.nut | 100 | 100 | - | 50 | - | - | 50 | 100 | - | coast only | 4.00 | |
| large_farming_village.nut | 50 | - | - | 100 | 100 | - | 100 | - | - | coast only | 3.50 | Fletchers == 0 forces a fletcher instead of the armorer roll. |
| large_fishing_village.nut | - | - | - | 100 | 60 | - | 100 | 40 | - | 100 | 3.00 | Barbers == 0 forces barber. |
| large_lumber_village.nut | - | - | 100 | 100 | - | - | 100 | - | 100 | coast only | 4.00 | No DLC: armorer 50 or training hall 50 instead of taxidermist. |
| large_snow_village.nut | 50 | 50 | - | 100 | 50 | - | 100 | 50 | - | coast only | 4.00 | Barbers == 0 forces barber. |
| large_steppe_village.nut | 80 | - | 20 | 100 | 90 | - | 100 | 10 | - | coast only | 4.00 | Barbers == 0 forces barber. |
| large_swamp_village.nut | 50 | - | 50 | 100 | - | - | 100 | - | 100 | coast only | 4.00 | No DLC: barber 80 (forced if none) or training hall 20. |
| large_tundra_village.nut | 50 | 50 | - | 100 | 75 | - | 100 | 25 | - | coast only | 4.00 | Taxidermist only when DLC on AND none exists yet; otherwise barber 75 / training hall 25. |

### city_state.nut (southern, Size 3)

Always: southern recruits (slot 5), southern marketplace (slot 2), alchemist, southern temple. Then two picks, driven by world counters, not by dice, except one coin flip:

| City state, in build order | Pick 1 | Pick 2 |
|---|---|---|
| 1st | arena (Arenas == 0) | southern weaponsmith (none yet) |
| 2nd | southern armorer (none yet) | southern taxidermist (DLC on, none yet); southern weaponsmith if DLC off |
| 3rd and later | southern weaponsmith 50% or southern armorer 50% | always the other one |

No tavern, barber, kennel, fletcher or training hall in any city state. As written, only one arena exists per world (caveat 9).

## 5. Per-file table: attached locations (chance after the cap)

Military-looking locations in bold. Chance = at least one is built, after `AttachedLocationsMax`, assuming every placement finds a tile.

| File | Cap | Attached locations and chance |
|---|---|---|
| small_coast_fort.nut | 4 | fishing huts 100, harbor 100, leather tanner 50, **wooden watchtower** 50 |
| small_farm_fort.nut | 3 | orchard 75, wheat fields 75, surface iron vein 50, leather tanner 38, **wooden watchtower** 25 |
| small_forest_fort.nut | 3 | gatherers hut 75, hunters cabin 75, fletchers hut 50, leather tanner 38, **wooden watchtower** 25 |
| small_mountains_fort.nut | 3 | goat herd 75, wheat fields 75, ore smelters 50, blast furnace 38, **wooden watchtower** 25 |
| small_snow_fort.nut | 3 | gatherers hut 75, hunters cabin 75, surface iron vein 50, leather tanner 38, **wooden watchtower** 25 |
| small_steppe_fort.nut | 3 | beekeeper 75, gatherers hut 75, fletchers hut 50, leather tanner 38, **wooden watchtower** 25 |
| small_swamp_fort.nut | 3 | gatherers hut 75, mushroom grove 75, leather tanner 50, herbalists grove 38, **wooden watchtower** 25 |
| small_tundra_fort.nut | 3 | gatherers hut 75, pig farm 75, surface iron vein 50, leather tanner 38, **wooden watchtower** 25 |
| small_farming_village.nut | 3 | wheat fields 100, orchard 50, wool spinner 38, herbalists grove 25 |
| small_fishing_village.nut | 4 | fishing huts 100, harbor 100, amber collector 50, herbalists grove 50 |
| small_lumber_village.nut | 3 | lumber camp 100, gatherers hut 75, hunters cabin 75, herbalists grove 25 |
| small_mining_village.nut | 3 | goat herd 75, wheat fields 75, surface copper vein 50, surface iron vein 38, salt mine 25 |
| small_snow_village.nut | 3 | gatherers hut 75, hunters cabin 75, trapper 50, leather tanner 38, **wooden watchtower** 25 |
| small_steppe_village.nut | 3 | beekeeper 75, winery 75, dye maker 50, fletchers hut 38, goat herd 25 |
| small_swamp_village.nut | 3 | peat pit 100, mushroom grove 75, pig farm 75, herbalists grove 12 |
| small_tundra_village.nut | 3 | pig farm 75, trapper 75, surface iron vein 50, herbalists grove 38 |
| medium_coast_fort.nut | 5 | harbor 100, fishing huts 85, leather tanner 80, surface iron vein 70, workshop 65, **stone watchtower** 38, **fortified outpost** 25 |
| medium_farm_fort.nut | 4 | **fortified outpost** 80, wheat fields 80, orchard 70, **stone watchtower** 70, ore smelters 38, blast furnace 25, herbalists grove 16 |
| medium_forest_fort.nut | 4 | **stone watchtower** 85, fletchers hut 75, leather tanner 75, **fortified outpost** 65, hunters cabin 38, wheat fields 25 |
| medium_mountains_fort.nut | 4 | goat herd 75, **stone watchtower** 75, wheat fields 75, workshop 75, ore smelters 38, blast furnace 25, salt mine 16 |
| medium_snow_fort.nut | 4 | **stone watchtower** 85, blast furnace 75, ore smelters 75, **fortified outpost** 65, hunters cabin 38, trapper 25, workshop 16 |
| medium_steppe_fort.nut | 4 | **stone watchtower** 85, blast furnace 75, ore smelters 75, **fortified outpost** 65, fletchers hut 38, workshop 25, goat herd 16 |
| medium_swamp_fort.nut | 4 | **stone watchtower** 85, pig farm 80, mushroom grove 70, **fortified outpost** 65, leather tanner 38, herbalists grove 25, workshop 16 |
| medium_tundra_fort.nut | 4 | **stone watchtower** 85, blast furnace 75, ore smelters 75, **fortified outpost** 65, pig farm 38, brewery 25, workshop 16, herbalists grove 9 |
| medium_farming_village.nut | 4 | wheat fields 100, wool spinner 91, brewery 65, orchard 38, **wooden watchtower** 16 |
| medium_fishing_village.nut | 5 | amber collector 100, fishing huts 100, harbor 100, workshop 38, herbalists grove 25, **wooden watchtower** 16 |
| medium_lumber_village.nut | 4 | fletchers hut 75, hunters cabin 75, leather tanner 75, lumber camp 69, herbalists grove 25, **wooden watchtower** 16, wheat fields 9 |
| medium_mining_village.nut | 4 | salt mine 80, goat herd 75, wheat fields 75, gem mine 70, workshop 38, **wooden watchtower** 25 |
| medium_snow_village.nut | 4 | trapper 100, leather tanner 75, surface iron vein 75, surface copper vein 38, **wooden watchtower** 25 |
| medium_steppe_village.nut | 4 | dye maker 100, winery 85, hunters cabin 65, gatherers hut 38, fletchers hut 25, **wooden watchtower** 16 |
| medium_swamp_village.nut | 4 | peat pit 100, herbalists grove 85, pig farm 65, mushroom grove 50, **wooden watchtower** 17 |
| medium_tundra_village.nut | 4 | pig farm 85, trapper 85, gatherers hut 65, peat pit 65, surface iron vein 38, leather tanner 25, herbalists grove 16, **wooden watchtower** 9 |
| large_coast_fort.nut | 7 | fishing huts 100, harbor 100, **stone watchtower** 80, blast furnace 75, ore smelters 75, **fortified outpost** 70, workshop 25, amber collector 16 |
| large_farm_fort.nut | 5 | **fortified outpost** 80, wheat fields 80, blast furnace 75, ore smelters 75, **stone watchtower** 70, orchard 57, workshop 25, herbalists grove 16, fletchers hut 9 |
| large_forest_fort.nut | 5 | fletchers hut 85, **fortified outpost** 80, ore smelters 75, **stone watchtower** 70, herbalists grove 65, blast furnace 62, hunters cabin 25, lumber camp 16, wheat fields 9 |
| large_mountains_fort.nut | 5 | ore smelters 100, **stone watchtower** 80, workshop 78, blast furnace 75, goat herd 75, wheat fields 75 |
| large_snow_fort.nut | 5 | ore smelters 100, **fortified outpost** 80, workshop 80, blast furnace 75, **stone watchtower** 70, trapper 70, hunters cabin 12, fletchers hut 6 |
| large_steppe_fort.nut | 5 | blast furnace 100, ore smelters 100, **fortified outpost** 80, **stone watchtower** 70, fletchers hut 50, workshop 38, goat herd 25 |
| large_tundra_fort.nut | 5 | ore smelters 100, **fortified outpost** 85, pig farm 85, blast furnace 75, brewery 65, **stone watchtower** 65, workshop 25 |
| large_farming_village.nut | 6 | wheat fields 100, **wooden watchtower** 85, wool spinner 85, brewery 65, **militia training camp** 65, orchard 58, herbalists grove 25 |
| large_fishing_village.nut | 8 | fishing huts 100, harbor 100, amber collector 85, **militia training camp** 75, **wooden watchtower** 75, workshop 65, herbalists grove 44 |
| large_lumber_village.nut | 6 | hunters cabin 75, lumber camp 75, **militia training camp** 75, **wooden watchtower** 75, fletchers hut 50, leather tanner 47, herbalists grove 41, wheat fields 33 |
| large_snow_village.nut | 6 | trapper 100, blast furnace 75, **militia training camp** 75, ore smelters 75, **wooden watchtower** 75, hunters cabin 44, surface copper vein 34 |
| large_steppe_village.nut | 6 | dye maker 100, winery 100, **wooden watchtower** 80, **militia training camp** 70, hunters cabin 44, leather tanner 34, fletchers hut 25 |
| large_swamp_village.nut | 6 | peat pit 100, mushroom grove 88, herbalists grove 80, **wooden watchtower** 80, **militia training camp** 70, pig farm 70, workshop 16 |
| large_tundra_village.nut | 6 | pig farm 85, trapper 85, **militia training camp** 80, **wooden watchtower** 70, gatherers hut 65, peat pit 65, blast furnace 44, ore smelters 34, workshop 25 |
| city_state.nut | 6 | **southern stone watchtower** 80, **southern militia training camp** 70 (both rolled first, so the cap never cuts them); southern goat herd 1 to 2, southern dye maker 0 to 1, incense dryer / silk farm / plantation (2 at southern index 1 / 2 / 3, else 0 to 1); coastal only: harbor x2, southern fishing huts 0 to 1. Cap effect on the later calls not enumerated. |

## 6. Caveats

1. **First-of-its-kind forcing.** Many files check a world counter (`this.Const.World.Buildings.Kennels`, `Fletchers`, `Barbers`, `Taxidermists`, and in the city state `Arenas`, `WeaponsmithsOriental`, `ArmorsmithsOriental`, `TaxidermistsOriental`). When it is 0, that settlement gets the building no matter the dice. The counters go up in `addBuilding()`. The order settlements are built in, and where the counters are reset for a new world, live in the world generator, which is not in this repo, so per-world numbers for the first settlements cannot be given. The tables show the steady state. Files with each check: Kennels (small coast, farm, forest, mountains, snow, steppe forts; medium farm, forest, snow, steppe, swamp, tundra forts), Fletchers (small forest fort, medium lumber village, medium steppe fort, medium steppe village, large farm fort, large farming village, large steppe fort), Barbers (medium farming, fishing, lumber, steppe villages; large fishing, snow, steppe, swamp villages), Taxidermists (small lumber, mining, swamp, tundra villages; medium lumber, swamp, tundra villages; large tundra village).
2. **DLC.** `this.Const.DLC.Unhold` gates every taxidermist and changes the branches in the per-file notes. Item stock inside the shops also checks `Unhold` and `Wildmen`, but that does not change which buildings exist.
3. **`if (!this.Const.World.Buildings.Kennels == 0)`** appears in small_swamp_fort, small_tundra_fort and medium_coast_fort. In Squirrel `!` binds tighter than `==`, so this is `(!Kennels) == 0`, a bool compared with an integer, which Squirrel's equality treats as false. Read literally, the kennel shortcut never fires and the `else` branch always runs, which is what the tables use. If the original source meant `Kennels != 0`, then once any kennel exists those three types would ALWAYS get a kennel (small swamp and tundra forts: kennel 100, no smiths; medium coast fort: kennel 100, no tavern or temple). The decompiled text cannot settle which was intended.
4. **Dead or always-true branches, read as written.** medium_steppe_village: `else if (r == 2 || Barbers == 0)` comes before `else if (r == 2)` for the temple, so the temple can never be built and r == 3 builds nothing. small_tundra_village: `Taxidermists == 0 || this.Math.rand(1, 100)` is always true (rand returns 1 to 100), so with the DLC every non-weaponsmith small tundra village gets a taxidermist and the temple branch is unreachable.
5. **Second rolls.** `else if (this.Math.rand(1, 100) <= N)` rolls fresh dice, so the second building's chance is (1 minus the first) times N. Example: small farming village tavern = 0.75 x 0.25 = 18.75%.
6. **Harbors are geography.** `build()` adds the port to any settlement whose tile touches Ocean or Shore with a reachable deep-ocean edge. How often a non-fishing, non-coast type lands on the coast cannot be read here. `port_oriental_building.nut` exists in buildings/ but nothing in this repo adds it; a coastal city state gets the plain `port_building` from `build()`.
7. **Coastal overflow.** A coastal settlement has only 3 shop slots. Types that roll 4 shops lose their LAST `addBuilding` call if they happen to be coastal: large farm fort (the fletcher/temple/tavern pick), large farming village (the fletcher/armorer pick, when rolled), large forest fort (weaponsmith), large lumber village (taxidermist, or the no-DLC pick), large mountains fort (weaponsmith), large snow, steppe and tundra forts (the tavern/temple pick), large snow and tundra villages (the armorer/weaponsmith pick), large steppe and swamp villages (the armorer/fletcher pick), and the city state (its southern temple). Medium and small types never exceed 3 shops, so they are not affected.
8. **Attached-location chances are upper bounds.** They assume every placement finds a legal tile within 1000 tries (terrain lists, near-road rule, distance rule). They also ignore the 8% "starts ruined" roll. The individual `attached_location/*.nut` scripts are NOT in this repo, so which ones are flagged military or usable, what goods and recruits each adds, and what the military ones actually do in the world cannot be confirmed here; "military-looking" is by name only.
9. **City state arena.** As written, the arena is built only when `Arenas == 0`, so one city state per world gets it. The number of city states is not set in this folder; the `n == 1 / 2 / 3` checks for incense, silk and plantation suggest the generator expects three, which is what the "first three together" row assumes.
10. **Decompiled source.** Some blocks in city_state.nut are mangled by the decompiler (empty `if` bodies in the terrain loops); none of them touch the building picks. Every number here is read from the text as shown, not from the running game.
11. **Rounding.** Summary tables round to whole percents; per-file tables keep one decimal where it matters (18.8 = 18.75, 14.1 = 14.0625, 33.5 = 0.67 x 0.5, 22.1 = 0.67 x 0.33).
