# WORLD 30: THE PLACES ARE LOCATIONS, NOT MINI SETTLEMENTS (12/6/26)

VAMILY rule 556 (research how great it can be before you build his idea), for rule 559 (Paolo 12/6: 'you have a bunch of like
radiant locations like the animal shelter for some reason that I can enter and it's like a mini settlement. No, I don't fucking want
that. The settlements are the settlements. My home, my base is a settlement that's custom and cool. But these, when I'm at the dome,
it's like a mini settlement. Bro, I'm tired of this mini settlement horseshit. It's either a full-on settlement or not, bro. Wasting my
time. There's nothing that it offers. Everything sucks.'). Lane: WORLD THIRTY (the places). Written before the first build commit and
cited by it. Rules read: 343, 409, 436, 480, 482, 495, 499(h), 510 to 512, 545, 554, 556, 559.

## 1. WHAT WE SHIP, MEASURED (main 1b34515c7)

- THE DOOR. Every arrival on the map asks loopTownAt(x, y) and hands what it answers to loopOpenTown(t), the one door into the
  settlement screen (slices/BOHEMIA_CITY_WORLD.html). loopTownAt answers three lists in turn: the fourteen faction seats and his planted
  place (ctBases), then the valley's real places (slices/bohemia_real_places.js, 'THE SCREEN: arriving opens it as a settlement screen'),
  then the region's places (slices/bohemia_region.js, 'arrival: a region place opens as a settlement, the same screen as every other').
- WHAT OPENS AS A MINI SETTLEMENT: 19 real places (records/target/bb/real_places.json: 15 in the valley, 4 out in the region) and all 38
  region places (engine/BOHEMIA_REGION_LAND.json: 21 'base' towns like BOULDER CITY and PRIMM, 17 'fight' places like HOOVER DAM and
  GYPSUM CAVE; 4 of them are the same as the real places). 53 places, none of them a faction town. The town mix rolls shops only for the
  fourteen seats (townMixAll reads ctBases), so the screen opens 'what its picture has' (slices/BOHEMIA_SETTLEMENT_SCREEN.html
  townMixClose): a camp picture's stalls and hall, under the place's name, with nobody's stock. That is the mini settlement he met.
- THE VISIT CARD IN FRONT OF IT (WORLD 14, slices/bohemia_place_visits.js): 18 of the 19 real places show a face and two choices, then a
  third, 'Walk in.', that opens the mini settlement. The card shows once a day at most; every other arrival goes straight to the screen.
  Under automation (a checker's browser) the card never shows, so the hundred gates that walk the map only ever saw the screen. The 34
  region places that are not real places have no card at all: arriving there is the screen and nothing else.
- NOT WORTH THE TRIP. The fights at the places pay 0 to 12 batteries (the bank's upper floors 4, the dome's arcade 6, the lab's pen four
  6 at two skulls, Clark Station's racks 12 at two skulls). A job of the same size pays 30 a skull at the floor and more for its hours
  (records/target/bb/job_pay.json: per_fight 26 x the skulls x the men it deals, the hours at 2.75 an hour, floor 30 a skull). The
  searches pay less than the crew costs: the bank's boxes, eight hours, 5.3 batteries expected (0.66 an hour against the crew's own
  1.375 an hour at twelve men). His words, 'There's nothing that it offers', are the numbers.

## 2. BATTLE BROTHERS FIRST (rule 499(h): how Battle Brothers did it, then ours)

Read from the wiki in our library (reference/library/grok/wiki/PAGES_ALL.tar.gz) and Grok's passed pages (ASK 60, 77, 92).
- A LOCATION IS NOT A SETTLEMENT. The Global Map page: settlements are where you resupply, recruit, heal and train; 'enemy camps which
  are revealed on taking contracts and on map exploration are locations that can be pillaged and destroyed.' A location has no market,
  no hall, no people to hire. Battle Brothers never opens a town screen for one.
- THE CAMP (brigand hideouts, orc and goblin camps, graveyards, ruins). Its map tooltip says who holds it and whether it has
  fortifications (Dev Blog 135). Entering shows ONE screen: the place's picture, a few lines, the defenders, and ATTACK or LEAVE. The fight
  is on the location's own ground: 'smaller camps may be a loose collection of bedrolls around a campfire... larger camps may even have
  fortifications, like wooden palisades'; you start to the left, they start in their camp. Win and the camp's loot is yours; named items
  are likelier in bigger camps farther from towns (Grok ASK 77, 92); the camp is destroyed and you gain renown (ours already has the
  clout for it, renown.json place_destroyed). Camps send parties and new ones appear: the map never runs out of them.
- THE LEGENDARY LOCATION (Dev Blog 106): 'Upon first approaching any such place, an event will be triggered. These events vary in
  complexity, and some will lead to epic battles... while others give opportunity for peaceful exploration, interaction and perhaps even
  puzzle solving... As a general rule, the more distant a location from civilized lands, the more challenging it will be. All of them
  will offer a unique reward for the daring explorer that can't be obtained in any other way, and which is suitably powerful for existing
  only once in every campaign.' About a dozen a campaign. The wiki's pages show the frame, every time two or three choices and one of
  them is always the way out that costs nothing:
    Black Monolith      'Go in.' / 'Fall back.' (nothing happens)        -> a huge fight -> The Emperor's Armor
    Sunken Library      'Rappel down into the dark!' / 'Let's not disturb what rests here.'   -> a fight -> The Black Book
    Witch Hut           the fight now, or leave and take it later          -> the Obsidian Dagger
    Abandoned Village   'To battle!' / 'Let's get out of here!'            -> Bloodletter's Reach
    Ancient Spire       peaceful: the fog of war is cleared in a large circle round the tower
    Ancient Statue      peaceful: every man gets a large mood boost
    Ancient Temple      a branching walk; flasks of blessed water; one branch costs a man a pierced arm
    Ruined Priory       a monk: pay 2500 crowns (80%: reputation, renown, a Noble Sword; 20%: half the men in a bad mood), or 40 tools
                        (75% / 25% a man badly hurt), or 'This isn't our problem.'
- CONTRACTS SEND YOU THERE: Raze Location, Find and Destroy Location (an ambition), Discover Location. A location is a job's destination.
- WHAT MAKES IT GREAT, in one line: you arrive, ONE thing is in front of you, you can see what it will cost and what it might pay, you
  choose, and what you get is something you could not get any other way. And you can always walk away.

## 3. VALHEIM, ONLY WHERE IT IS NAMED (rule 243: the map that fills in, your own pins, the boss found by a sign)

The one piece that is ours to take for places: THE BOSS FOUND BY A SIGN. A place can be the door that shows where a boss stands (our
road already reads a boss's sign the sign's own way: fx.boss.find, slices/bohemia_road_more.js, BohemiaHisMap.readSign). And the map
that fills in: a place can open another place in the fog (fx.open), which is Battle Brothers' Ancient Spire too.

## 4. THE REAL WORLD

- What is really in these buildings after a collapse is the place's own data, already researched by WORLD TEN and WORLD 14 (each row's
  sources and finds in records/target/bb/real_places.json): the bank's safe deposit boxes, the coaster's battery room under the dome, the
  T. rex's backup bank, the electric buses' battery packs, the power plants' black-start battery rooms. The things everybody grabs (water,
  food, batteries off the end caps) go in the first days of any disaster; what is left is what nobody thought of. That is why a place's
  find is specific and a search takes hours.
- Big roofed buildings get squatters and crews; a crew moves into what another crew left. So a cleared place does not stay empty: after
  a while somebody holds it again (Battle Brothers' camps that keep coming, in our world's own way).
- The towns past the valley (BOULDER CITY, PAHRUMP, PRIMM) are real towns, closed to strangers in a collapse: an armed company is met at
  the barricade, not let into the market. Their one thing is their trouble at the gate.

## 5. WHAT MADE THE BAD VERSION BAD (ours)

- A borrowed town picture with stalls nobody runs under a place's name: a 'mini settlement'.
- 'Walk in.' as a choice: a button that leads to the mini settlement, so the card itself pointed at the thing he hates.
- Two different things on one card (the bank's boxes and its upper floors), then a third: a menu, not a moment.
- Pay under the crew's own cost: nothing a place gave was worth the walk.
- Shown once a day, then the screen: the second visit was always the mini settlement.

## 6. THE COOKED DESIGN (what he sees, hears and does, minute by minute)

1. ON THE MAP the place keeps its picture and its name (no change). A tap walks the crew there (the map's own walk; WORLD 28's finger).
2. HE ARRIVES. The march stops. ONE card, the road's own mouth card (slices/bohemia_road_events.js): the place's head (THE DOME · THE
   NORTH STRIP), the face of who is there talking (who holds it, who lives in it, the last one who stayed), three or four short lines
   that say the one thing, then two or three buttons:
     the thing          FIGHT FOR IT / SEARCH IT / READ THE SIGN, its chip saying what it costs and what it pays:
                        'A FIGHT · ABOUT 64 BAT', '4 H · A CHANCE · ABOUT 22 BAT'
     the other way      pay them instead, a quicker look, take the one person who would come with you
     Walk on.           always there, costs nothing, the place waits (the road's own words for the way out, rule 454(a))
   No 'Walk in.' anywhere. Nothing opens the settlement screen.
3. HE CHOOSES. A fight goes through the one door into a fight (cityHandOver), its words naming who (rule 554: the door says who, the
   board deals that kind: men for men, a pack of dogs for dogs). A search passes its hours on the clock and may turn: the men upstairs
   hear the drill, the glass of the shark tank cuts a man. The result comes back in the same face's mouth, with what he got.
4. THE PAY IS WORTH THE TRIP, computed, never typed: the job table's own numbers (records/target/bb/job_pay.json, read through
   engine/bohemia_job_pay.js). A place's fight pays like a job of that size: the trip from the nearest town and back at 8.5 minutes a
   block, the hours on site, at the crew's cost an hour times one plus the margin, plus 26 a fight times the skulls times the men it dealt
   him (size), never under 30 a skull; then the start's bonus, his name's multiplier and the ceiling, the same sum the map pays a job
   (BohemiaJobPay.offer). A search is walking pay (the quiet margin, 0.5) for the same hours, plus the place's own finds. The farther
   from a town, the more it pays: Battle Brothers' 'the more distant, the more challenging', paid.
5. THE PRIZE, ONCE A GAME (Battle Brothers' legendary reward): the first time he wins a place's fight (or does its thing), its prize is
   his: a man who joins with his face and name, a named weapon from the armory's rows, a grow tower or a tank for his place (HOME BASE's
   gift seam), a boss's sign read, a place opened in the fog. Never twice.
6. IT COMES BACK. A place's thing rests on its own clock (every_days): a crew moves back into the arcade, the line has a new man at the
   front, the pack comes back to the shelter's fence. When every choice there is spent, after the place's rest (records/target/bb/
   locations.json rest_days) a crew moves into it: a fight for what holds it, paid like any. The map never runs out of places that do
   something.
7. ARRIVING WHILE IT RESTS: there is nothing to decide, so no card (rule 398): the same face says one line, on the map's voice and the
   feed, with when it comes back ('The arcade's empty. Another crew moves in, give it about 5 days.'). Nothing opens.
8. A JOB'S DESTINATION: when a job he holds sends him to the place, the job's leg is the thing (the job system's own arrival runs before
   the door, BohemiaJobKinds.arrived); the place's card does not stack on top of it.
9. A BOSS'S DOOR: a few places are where a boss is found (Channel 8 reads the names on the mast; the lab's board; GASS PEAK sees the
   valley): READ THE SIGN puts the boss's place on his map, the boss's door.

THE LINE (559(b), and the gate of 559(d)): the settlement screen opens for a faction town (the fourteen seats, ctBases) and his planted
place (his outfit's seat in ctBases once he plants, rule 343), and for his camp (the CAMP mode, which is not a place on the map). Every
other place answers its tap with its one thing. The line lives in one module (engine/bohemia_locations.js isSettlement), the map's door
asks it, and a gate holds it: no place but those opens the screen, no 'Walk in.' in any data, every place has its one thing with two or
three choices and the way out, and every fight's words name who it is.

## 7. EACH PLACE'S ONE THING (the data: real places in records/target/bb/real_places.json visit, the region's in records/target/bb/locations.json)

The valley and the real places out in the region:
  TULE SPRINGS LAB       FIGHT + BOSS'S DOOR  pen four's dire wolves (the words say wolves) / read the board by the door (the boss's sign) / walk on
  THE BANK               SCAVENGE + RISK      drill the safe deposit boxes, 8 h, the men upstairs may hear / run them off the upper floors first / walk on
  UNEMPLOYMENT OFFICE    A MAN                the man at the front of the line joins / feed the line / walk on
  HOME CENTER (east)     FIGHT                the crew in the lumber aisle / search the back while they sleep (they may wake) / walk on
  HOME CENTER (west)     SCAVENGE             the receiving dock with the key cutter / walk on
  CLARK STATION          FIGHT                take the charging racks from the men who hold the plant / pay the boiler crew to charge yours / walk on
  LENZIE STATION         SCAVENGE + RISK      strip the black-start battery room (the scrappers may come) / run the scrappers out first / walk on
  SHARK REEF             SCAVENGE + RISK      the tunnel under the big tank (the glass) / fish the big tank / walk on
  ANIMAL SHELTER         FIGHT                drive the feral pack off the fence (dogs) / take the keeper and the brindle / walk on
  THE MOB MUSEUM         FIGHT (the family's) collect a debt for the family / take the tour / walk on
  NATURAL HISTORY MUSEUM SCAVENGE + A PLACE   pull the T. rex's backup bank / read the cases (the lab comes out of the fog) / walk on
  CHANNEL 8              BOSS'S DOOR          read the names on the mast with her (a boss's sign) / buy a minute on the air / walk on
  THE BUS YARD           SCAVENGE             pull the battery pack out of a dead bus / take on the last mechanic / walk on
  THE GREENHOUSES        FIGHT (hold)         hold the doors when the hungry come tonight / buy a crate of greens / walk on
  THE COOLING CENTER     FIGHT (hold)         hold the generator against the night's thieves / put five on its rack / walk on
  THE DOME               FIGHT                clear the crew out of the arcade / strip the coaster's battery room (they may catch you) / walk on
  THE SCRAP MILL         A DEAL + FIGHT       buy the week's copper wire at the maker's price / hold the yard against the scrappers / walk on
  SPRING MOUNTAIN RANCH  FIGHT (hold)         stand guard against the rustlers tonight / buy a side of beef / walk on
  CALLVILLE BAY          FIGHT                move the roamers off the boat ramp / trade for dried bass / walk on
The region's other 34 (records/target/bb/locations.json region): each 'fight' place a fight for what holds it or a search with its risk,
its own words from its own 'what' (HOOVER DAM's powerhouse guard, THE INTAKE's pump crew, GYPSUM CAVE's sloth, ELDORADO and IVANPAH
SOLAR's panel strippers, GASS PEAK's towers that see the whole valley); each 'base' town its barricade: the gate's man, the town's one
trouble now (a fight for the town, paid like a job), what they know for a night's food (a place opened, a boss's sign), walk on.

## 8. NOT THIS LANE'S (named, for the owners)
- WORLD 28: the map's held finger on a place can say what holds it and when it comes back (BohemiaPlaceVisits.tip(name) answers it).
- JOBS 8 / WORDS 4 and 5: the chips' words and the lines are draft:true attempts; rule 538's 'what a kind choice gives' stays theirs.
- COMBAT TWO: the place's fight on its own ground (Battle Brothers' location environments: the camp drawn on the board).
- COOK FOUR / DIRECTION: each place's picture on the map (rule 408), unchanged here.

[bb Battle Brothers' locations are not towns: you arrive, one event or one camp is in front of you, ATTACK or LEAVE, and a legendary one
pays a reward that exists once a campaign.]
[analog horror: the arcade crew's tokens rattle in a bucket nobody can spend; the coaster runs once at eleven, empty, and the face on the
card stops talking until it has finished its run.]

## 9. WHAT WORLD THIRTY B BUILT (BUILD 12/6zzzt NO MINI SETTLEMENTS; WORLD THIRTY died on a permission prompt before its build)

- THE LINE, ONE MODULE: engine/bohemia_locations.js isSettlement (his camp, the fourteen seats, his own planted place via lotIsMine;
  a place record, real or region, is never a seat whatever its name). The map's one door (slices/BOHEMIA_CITY_WORLD.html loopOpenTown)
  asks it before it sets anything (loopIsSettlement); a page without the engine still refuses every place record.
- THE ONE THING: slices/bohemia_place_visits.js is now the place's whole answer: arrive(t) shows its card (the first TWO choices left
  in the place's order, always 'Walk on.'), or its one resting line; never the screen. The card is THE STANDARD's pieces (.u-panel,
  .u-head, .u-who, .u-say, .u-row.u-pick, .u-btn.u-quiet, .u-danger, .u-price), the standard linked into the map's frame; two columns
  on a wide glass (a laptop, a phone on its side). The first-minute hint steps aside for it (bohemia_ui_crashbox.js talkingElsewhere);
  the pops layer knows it (bohemia_ui_nothing_pops.js 'place card').
- THE PAY, COMPUTED: a fight pays its own finds plus BohemiaLocations.fightPay (the trip from the nearest faction town and back at 8.5
  minutes a block, an hour on site, at the crew's cost x (1 + margin), plus 26 x the skull mult x the men's size, never under 30 a
  skull, then the start, renown and the ceiling: BohemiaJobPay.offer). A search pays walking pay for its hours (quiet margin 0.5)
  plus its finds. MEASURED on the demo: the dome's arcade 56 to 59 batteries (was 6), the bank's boxes 28 to 34 (was 2 or 8), the
  lab's pens 132 at two skulls (was 6), a two-skull fight 150 blocks out 189. The chip says the sum before he presses, and the gate
  holds that the fight pays exactly what the chip said.
- THE PRIZE ONCE A GAME: 25 places carry one (a named gun from the armory's rows, a build for his place, a man); the chip names it
  while it waits ('+ THE ARCADE BOSS'S GUN').
- IT COMES BACK: spent, a place says one line with the days left (rule 398), then its thing returns (rest_days, 5 by default).
- THE DATA: records/target/bb/real_places.json (migrated by tools/bohemia_world30b_no_mini_settlements_migrate.py: 'Walk in.' gone,
  the order of each place's thing, the shelter's pack, Channel 8's mast, Callville's ramp, the scrap mill's deal and yard, the
  search risks that cut a man, prizes, rest lines) and records/target/bb/locations.json (the region's 34 places, each its own: the
  base towns their trouble at the barricade and what the gate knows, the fight places what holds them; frames for any place a
  modder adds). The scrap mill's stall is gone: its one deal is the week's copper wire at the maker's price (21 a coil, ECONOMY's
  own trade item); its yard has a fight answer (map_fight_kinds.json, piece re-derived by tools/bohemia_world_thirteen_pieces.py).
- A SCRIPTED BROWSER IS NOT A PLAYER (the road's rule, kept): under automation the card shows only when a checker asks
  (window.__PLACE_VISITS_ON); one that did not ask meets nothing at a place (before, it met the mini settlement).
- THE GATE: gates/no_mini_settlements_gate.js (in the suite as NO MINI SETTLEMENTS), N1 to N7 in node, R1 to R7 on the demo at 390 x 844
  and 1366 x 768: 21/0. Re-aimed to rule 559, each with its reason in the gate: THE PLACES GET THEIR USE 30/0, THE MISSING REAL
  PLACES 16/0, THE SCRAP MILL 19/0; the place-piece walks keep the card off (THE PLACES WEAR THEIR OWN PIECE 11/0).
- THE PICTURE: records/target/WORLD_THIRTY_B_NO_MINI_SETTLEMENTS.webp (the dome's card, his phone upright and the cheap laptop).
