# WORLD 19 -- NOT EVERY TOWN HAS THE SAME STUFF (12/1/26)

BUILD 12/1e - NOT EVERY TOWN HAS THE SAME STUFF. Lane WORLD 19.
VAMILY rule 503 (Paolo 12/1, playing Battle Brothers: 'I go from settlement to settlement in Battle Brothers. There's diversity. Not all
cities and settlements have the same stuff... That's why you want to go explore. Not all of them have armory. Not all of them have
weapons. There's a mix.'). The coordinator's routine: Battle Brothers first, from its own settlement scripts, then every settlement in our
Vegas rolls its own mix the same way by its size and kind, so no two read the same and each shop is worth the trip; the map shows what a
place has once he has been there. ECONOMY prices it; his own place is HOME BASE's.
VOTE card `world19-the-town-mix-12-1` (ui, STAND-IN). Gate: `gates/not_every_town_has_the_same_stuff_gate.js` (in the suite).
Picture: `node tools/bohemia_world19_the_town_mix_card_12_1_26.js` -> `records/target/WORLD19_THE_TOWN_MIX_12_1.webp`.

## s1. Measured before

`slices/settlement_ground_towns/settlement_ground.json`: all fourteen places opened the same shops by their size. Every town and every
fortress: a gun shop, an armour shop, the bar, the barber, the doctor (plus the hall, the board, the stall, the lot). Every camp: the one
stall for guns and armour, the bar, the barber, the doctor. The size was the only difference, and it never changed. That is his complaint.

## s2. Battle Brothers first

The coordinator counted the decompiled scripts (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md): 46 northern settlement files,
each with its own onBuild() rolls; six building slots, two taken by recruits and the market, so four shops inland and three on the coast.
Gear lives in forts (armorer 71%, weaponsmith 67%), comfort in villages (a tavern in every medium and large village, a temple in every
large one, barbers only in medium and large villages), training halls only in large places (97% of large forts), kennels only in small and
medium forts, and small places are thin (0.8 shops on average, a small village usually none).

## s3. Ours, the same way

`records/target/bb/town_mix.json` (draft, a modder's file) holds every one of the 46 files' rolls as the record reads them: a building
always, a building on its own roll, or exactly one of a list (the record's 'or', 'never both' and chained second rolls). Translated to our
shops by what each does (rule 48): armorer the ARMOUR shop, weaponsmith and fletcher the GUN shop (ours sells the ranged weapons and their
rounds), temple the DOCTOR, barber the BARBER, tavern the BAR, kennel DOGS, training hall TRAINING, taxidermist nothing of ours yet.

- SIZE: our camp is Battle Brothers' small, our town its medium, our fortress its large.
- KIND: each faction by what it is (BOHEMIA_FACTION_GRAPH's own notes) and where it lives in Las Vegas. Forts: the Remnants (the
  mountains fort, Nellis under the mountains: guns, armour and the bar every time), the Cartel (the steppe fort, the dry roads south), the
  Mob (the farm fort, the Strip fed on tribute). Villages: the Network (the tundra village: its protection is manufactured, it sells
  comfort), the Caravans (the steppe village, a trading post), the Reds (the mining village), the Blues and the Church and the Volunteers
  (the farming village), the Anarchists and the Colorful (the steppe village), the Homeless (the swamp village: the flood tunnels under the
  wash), the Trades (the snow village, the small one that makes gear). The Church and the Volunteers always keep their doctor (a church
  heals; healthcare is what the Volunteers are). Battle Brothers has no large mining village: the data names the snow village to stand in.
- HIS OWN PLACE (Custom) is never rolled: it stays HOME BASE's.
- ONE ROLL A GAME: engine/bohemia_town_mix.js rolls every place from the valley's seed, using the world seed's own hash and generator
  (engine/bohemia_world_seed.js: rule 495, no second copy).
- NO TWO ALIKE, WHERE THE ROLLS ALLOW IT: each place keeps its own natural roll unless another place already opens the same shops; then
  the places that can vary least choose first and a cornered one makes an earlier one give way (a small search). Measured over 1,000
  games: 0 repeats, 64 to 66% of places keep their natural first roll, half a millisecond a game.
- THE PIGEONHOLE, FOUND AND FIXED IN THE KINDS: Battle Brothers' large forts always have both smiths and never a barber, so four large
  forts can only open three different sets of our five shops (guns+armour, +bar, +doctor) and a pair always read alike (measured: the
  Remnants and the Network, 215 games in 400). The Network is the least a fort of the four, so it became the village it is.
- THE COST, SAID: forcing no-two-alike moves Battle Brothers' odds where places collide (the thin camps most: the Homeless' doctor rises
  well over its file's 22%). M2 of the gate checks Battle Brothers' own odds with the no-two-alike rule off: every one of 414 building
  chances within 0.86 points of the record's table.

## s4. What he sees

- IN A TOWN: only the shops it rolled have a keeper at the door and answer a tap; a shop it did not roll STANDS BOARDED UP (planks across
  its front, the same planks a sick town nails over its clinic). A camp may have nothing to buy but its hall, its board, its stall.
- ON THE MAP: his map remembers what a town had the moment he walks in; a held finger on that town says it ('REDS: ARMOUR · BAR'), a town
  he has not walked into says nothing (rule 433: a detail when he asks; rule 438: no sign floating at rest). A new game opens inside the
  nearest town, which counts as a visit.
- Today's demo valley (VEGAS7's seed on this box): Anarchists guns and bar; Blues bar and doctor; Caravans armour, bar, barber, doctor;
  Cartel guns, armour, doctor; Church bar, barber, doctor; Colorful the bar; Homeless nothing; Mob guns and armour; Network armour, bar,
  doctor; Reds armour and bar; Remnants guns, armour, bar; Trades the one stall; Volunteers the doctor.

## s5. Where it lives (rule 495)

- `engine/bohemia_town_mix.js`: the roll (one owning module). `records/target/bb/town_mix.json`: the numbers and the kinds.
- `slices/BOHEMIA_CITY_WORLD.html`: loads both, `townMixAll()` rolls once a game, `townMixOpen(name)` hands a town its stations in the
  open message (`place.mix`, the doors it opens, and `place.shops`, every shop it rolled with dogs and training, both with `place.mixFor`,
  so a stale mix never reaches another place), and tells his map. FOR ARMORY 4 (its handoff: 'make sure your shop stock reads a town's
  mix'): read `S.place.shops` when `S.place.mixFor === S.place.name`; a town whose shops hold 'dogs' is where the guard dog is sold.
- `slices/BOHEMIA_SETTLEMENT_SCREEN.html`: `townMixClose()` after the screen lays its stations: a shop not rolled loses its door and its
  keeper and is boarded up (`drawPlanks`, shared with the sickness look).
- `slices/bohemia_his_map.js`: `shopsSeen`, `shopsAt`, the held finger's line.
- THE BENCH (localStorage bohemia.fog.off, rule 155(b), what the checkers in gates/ measure by default) keeps every shop open, as it keeps
  the fog and his map's signs off: about 35 older checkers walk into a town through the map and tap a shop, and they measure the shops
  themselves, not the mix. The mix is the stranger's game, the one he plays; this lane's gate plays that game.

## s6. Not done, named

- DOGS and TRAINING are rolled and kept (`shops.dogs`, `shops.training`) but no town opens them: no town picture has a kennel or a training
  yard to walk into, and a dog cannot be carried until the stash and the crew screen have the belt (ARMORY 3's hounds.json, slot 'belt';
  COMBAT's fight already reads it). The day either exists, the town opens it with no change to the roll. FOR ARMORY / RUN TWO / HOME BASE.
- PRICES: ECONOMY prices the shops (rule 503(d)); Battle Brothers' price multiplier by size (0.95 / 1.02 / 1.10) and +0.03 per attached
  location (the record s3) are for ECONOMY FIVE.
- ATTACHED LOCATIONS (the record s3: watchtowers, workshops, the militia camp change goods and recruits) are not rolled yet.

[bb Battle Brothers rolls each settlement's buildings from its size and its kind; ours the same, and no two of ours read alike.]
[better than bb: Battle Brothers tells you a town's buildings only by hovering it; ours remembers what you found when you walked in, and
the shop a town lost stands boarded on its street.]
[analog horror: the gun shop's door is nailed shut, and somebody is still living upstairs.]
