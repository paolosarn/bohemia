# CAMP FIVE: THE DOG FOR SALE, AT REST BY THE FIRE (12/4/26)

BUILD 12/4zc - THE DOG FOR SALE, AT REST BY THE FIRE. The coordinator's round: VAMILY rules 480, 482, 495, 499 ((f) his note 5, the dog
on the belt; (h) Battle Brothers first), 510 (one act; nothing in this lane changes). CAMP FOUR's NEXT, in order:
(1) the dog sold and carried; (2) a lie and rest clip for the dog, so it lifts its head and sleeps; (3) his watchman half off the left
edge of the upright glass at night; (4) HEAL cold, the followers' carts, Cn5. All four are built. VOTE card camp5-the-dog-for-sale-12-4.

## 1. THE DOG FOR SALE AND CARRIED

### Battle Brothers first (rule 499(h))
- bb_all/1033_Hounds.txt: 'Wardogs can occasionally be purchased from ordinary Markets in settlements with Barracks and Stone
  Watchtower. However, Kennels will offer a number of both unarmored and armored Wardogs'. 'Base Worth value for Wardog is 200'.
  'Once released, the accessory slot will be filled with a collar until the hound is killed or until the battle ends.'
- ARMORY 4's read of the decompiled scripts (records/BOHEMIA_ARMORY_FOUR_THE_SHELF_READS_THE_TOWN_12_1_26.md part one): the kennel's
  war dog R 0 (every delivery) at 0.75 times; 'A stone watchtower or a fortified outpost puts war dogs (R 60) ... on the MARKETPLACE'.
  fillStash: on the shelf when rand(0, 100) >= R, so R 60 is 41 deliveries in 101.
- The coordinator's town-mix count (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md): kennels stand only in SMALL and MEDIUM
  forts; the attached places table (s5) gives each file's stone watchtower and fortified outpost after the cap (large forts 65 to 85).

### Measured before
- No place in the valley ever rolled a kennel: 0 of 2,000 games (our forts are Battle Brothers' LARGE forts: the Remnants' mountains
  fort, the Cartel's steppe fort, the Mob's farm fort; no small or medium fort exists). No attached place was rolled at all
  (place.attached was read for prices and never set). So no shelf could sell a dog.
- The crew screen's ACCESSORY slot said 'Nothing in the valley goes on an accessory yet' and was a different key ('acc') from the belt
  the fight and the camp read ('belt').
- The fight sent home every dog it let go and whether it fell (BOHEMIA_FIGHT.html dogsOut, the over message's 'dogs'); nothing read
  it: a dog killed in a fight would stand on its man's belt again and lie by the fire.

### Now
- THE WATCH BESIDE A TOWN: records/target/bb/town_mix.json 'posts' (written from the record's s5 by tools/bohemia_camp5_town_posts.py,
  46 files, 39 with a military place); engine/bohemia_town_mix.js posts() rolls each once a game on its OWN stream (the shops' roll is
  byte for byte the same with or without it: 0 places moved in 200 games). The map hands the town its posts with its shops
  (BOHEMIA_CITY_WORLD.html townMixPosts). Measured over 2,000 games: a dog's watch at the Cartel 95%, the Mob 94%, the Remnants 80%;
  one game in 2,000 with none anywhere.
- THE DOG ON THE MARKET: engine/bohemia_shelf_odds.js dogs(place, hounds, rnd): the kennel R 0 at 0.75 where 'dogs' was rolled; the
  market R 60 for EACH stone watchtower or fortified outpost; records/target/bb/hounds.json 'shops' holds the numbers and sources.
  One watch 40.2% of deliveries (Battle Brothers 40.6%), two watches 0.82 dogs a delivery. A fort's delivery carries a dog about half
  the time (the Cartel 52.8%, the Mob 50.4%, the Remnants 32.5%).
- THE STALL SELLS IT: slices/bohemia_dog_stall.js (its own module, not a patch block: THE PATCH LAYERS R1 held the settlement screen at
  57/57): 'A DOG FROM THE WATCH', the Guard Dog with its picture, 'ON A BELT. LET GO, IT FIGHTS. BITE 20-35 HITS 50', BUY at the
  town's price (hounds.json price 41, the fortress and the town's standing: 56 at the Cartel). One tap says where it goes, two buy it.
  It goes ON A MAN'S BELT (rule 210, the screen's own wearBought: the shop's line, the hand-over, a hire's card, the climb): the man
  the shop's strip shows, else YOU, else the next free belt; every belt full or no company known yet, the stash. After a buy: 'YOU
  TOOK THE WATCH'S DOG. THE WATCH SELLS ONE NOW AND THEN, NEW STOCK TOMORROW'. A watch with no dog this delivery says when the next
  comes. Words draft:true.
- THE DOG'S ICON: slices/market_icons/a_guard_dog.png, the fight's own Shepherd standing side on, no pixel changed
  (tools/bohemia_camp5_the_dog_icon.py).
- THE CREW SCREEN: ACCESSORY is the belt (slot key 'belt'); a dog from the stash goes on it with two taps or a drag, comes off like
  any piece, and a dismissed man's dog comes back to the stash. engine/bohemia_roster.js slotFor: kind 'dog' -> 'belt'; gearIds keeps
  the belt.
- A DOG KILLED IN A FIGHT IS GONE: engine/bohemia_dog_belt.js fell(dogs, crew) takes it off its man's belt in every saved file (the
  hand-over, a hire's card, the climb, the shop's lines, YOU's by its flag); the shell calls it as the fight ends and keeps the dogs in
  the after-fight queue; the crew screen applies the same (offMen) to the men it holds. A dog that lived is back on the belt.
- THE CAMP: a dog the stall put on a man is by the fire before the crew screen has ever opened (the camp look lays the shop's lines
  over the hand-over, and with none yet reads the town's one company list).
- A hire's belt rides into the fight (the shell's door).

## 2. THE DOG AT REST BY THE FIRE
- Measured: the camp laid the fight's FALL clip's middle frame (flat on its side, legs out): the pose the fight uses for a dog killed.
- Now: the same Shepherd model the fight's sheet came from (reference/models/bohemia/own_body/feral_dog_shepherd.glb), posed with the
  fight's own posing tool (tools/bohemia_combat_the_fight_poses.py main(), only its beast clips swapped) and rendered by DIRECTION's
  master rig with the same changes and samples as a fight beast, at the fight's own length (1.241 m from BEASTS 2's audit, so one size
  in camp and fight): LIE (on its belly, forelegs out, hind legs folded, head up; two keys, the head turns) and REST (head down on its
  paws; two keys, the tail's tip). tools/bohemia_camp5_the_dog_at_rest.py pose / preview / render / pack;
  slices/camp_dog/beast_feral_dog_shepherd_rest.webp (8 facings x 4, 13 KB) and camp_dog.json.
- The camp (slices/bohemia_camp_look.js dogPose): by day head up, the head turning every 5 s; at night asleep, head down, and for 3 s
  in every 23 it lifts its head and lays it down again. No rest sheet: the fall frame, as before.

## 3. THE NIGHT WATCH ON THE GLASS
- Measured on the demo upright (390 x 781 glass, the tall camp at 0.41): the glass shows x 71 to 1020 of the tall picture; the watch's
  edge spot at -470 from the fire stood at x 76: on the glass at 2 css px, half his body off the left edge (the right edge's +470 the
  same). On its side he was at 54 of 844, fine.
- Now engine/bohemia_camp_life.js GEO.tall.edges at +-390 and +-370: upright he stands at 35 of 390, on its side 46 of 844.

## 4. HEAL COLD, THE FOLLOWERS' CARTS, Cn5
- HEAL COLD: the shell read the camp's page ahead only after a fight's LEAVE with a man mending. Now the map asks the same warm-up the
  first time it is on the quiet map with a man mending, once a page load (BOHEMIA_CITY_WORLD.html healWarmFirst in healPaint), so a
  game picked up with CONTINUE or a man hurt off a fight is warm too; the shell's ten minutes and 'every man whole' still let it go.
  Measured (full speed, the demo upright, two men hurt with no fight): HEAL to the camp drawn 1,562 ms warm against 2,058 ms cold.
- THE FOLLOWERS' CARTS: in the set-up every follower walked out of the carrier with his cart. Now each pushes his cart in off the road
  the carrier came in on (from the left), one after another from the roll until the fire is lit, facing the way he goes, his cart's
  wheels the same way (campCart's face), then stands at his spot facing his work. Men still climb out of the carrier, now facing the
  way they walk too.
- Cn5 (THE CAMP IS THE FIGHT'S BOARD): measured, once his men were whole the camp gave the free men their scenes (talk, smoke, drink,
  sit: THE CREW LIVES), and the three pickers (through the dead, the lookout, the man at a house's wall) took only men cooking,
  cleaning or binding a cut, so nobody went through the dead. One rule now (easyAct): the scenes are easy jobs. Cn5 green on the
  suburb and the Strip upright and the freeway on its side (that run's Cn3 'not measured' is main's red).

## GATES
- THE DOG FOR SALE (new, in the suite) 12/0: S1-S5 static (the record's table, the roll on its own stream, Battle Brothers' odds, the
  belt in four files, the wiring), A1-A5 the town screen, crew screen and fight, B1-B2 the demo.
- THE DOG BY THE FIRE 11/0 (re-aimed D1/D3 to the rest sheet; new D6 THE NIGHT WATCH ON THE GLASS, both ways).
- HEAL IS WARM OFF A FIGHT (new, in the suite) 4/0, planted __HEAL_COLD.
- THE FOLLOWERS ROLL IN (new, in the suite) 4/0.
- THE CAMP IS THE FIGHT'S BOARD --quick 10/0; --only strip --way upright 10/0; --only freeway --way side 8/1 (Cn3 'not measured',
  main's).
- THE CAMP COMES ALIVE 7/0; THE CAMP WAITS FOR HIM 18/0; THE SHELF READS THE TOWN 10/0; NOT EVERY TOWN HAS THE SAME STUFF 13/0;
  THE DOG, THE WAY OUT AND THE GOOD TILE 15/0; DEMO BUILD 25/0; PAGES PUBLISH 30/0 (900 MB of the 900 cap).
- THE PATCH LAYERS: R1 green (the settlement screen 57/57: the dog's stall is a module); R2 and R5 red on plain main (the fight's
  hooks 456 > 422, the pasted 'fill'), not this build's: the settlement screen's hooks 403 as on main.
- EQUIP FROM THE STASH: red on plain main the same way (the smith's 'Buy it' disabled, the purse short, step 1), before anything this
  build touches.

## ROUTED (one line each, nothing built in another lane's file beyond the marked calls)
- ARMORY: the armoured dogs (55, 85) and the Warhound are hounds.json's armored_later; the market and kennel rows read them the day they
  exist. A kennel never rolls in this valley (no small or medium fort): if he wants kennels, a place's size or kind changes (WORLD).
- ECONOMY / WORLD: the other attached places (farms, mines, ore smelters) are not rolled; each would add 3% to the town's prices
  (Battle Brothers' Game Guide) through place.attached, which the stall already reads. The ore smelter's second greatsword roll needs it.
- COMBAT: Battle Brothers unleashes a dog on top of a brother killed with it still on his belt; ours keeps it on the dead man's gear.
- UI: the dog's numbers on the item card (bite 20-35, 50 hits, LET GO) in the crew screen's compare line read plain words today.
- DIRECTION / BEASTS: the rest pose was set by eye from side and three-quarter previews; the S facing reads tall from the front.

[bb Battle Brothers: a war dog comes off a market only where a watch or a barracks stands, and rides in the accessory slot until it is
killed.]
[analog horror: the night camera finds the dog asleep by the fire; every so often it lifts its head toward something you cannot see,
and lays it down again.]
