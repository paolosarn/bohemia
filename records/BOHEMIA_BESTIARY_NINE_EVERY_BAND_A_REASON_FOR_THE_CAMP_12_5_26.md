# BESTIARY 9 -- EVERY BAND A REASON FOR THE CAMP, AND THE LIGHT MEN'S NIMBLE ON ITS DAY (12/5/26)

The coordinator's VAMILY 12/5: 'do BESTIARY EIGHT's NEXT, in order, at full effort. Rule 515(b) means enemies may now go for the camp
at the back, so give each beast and band a reason to, or not to, the way Battle Brothers' raiders go for the wagons. Agree it with
COMBAT TEN.' Rules 480, 482, 495, 499(h), 510 to 515. Paolo 12/5 (NOTE 14): 'our camp retinue people... they don't move... that's how
Battle Brothers does caravans... you kind of want to protect your caravan... not every battle... in the outdoors... most of them will.'
Bank: banks/BOHEMIA_BESTIARY_NINE_EVERY_BAND_A_REASON_12_5_26.json. VOTE bestiary9-every-band-a-reason-for-the-camp-12-5.

## 1. BESTIARY 8's NEXT (1): THE BESTIARY FLOOR F10, AT THE ROOT
F10 asks of every man BESTIARY added: a crew of six new hands beats his band 6 in 10 at the first phase that deals him, or he makes
it no harder than one in ten. BESTIARY 8 named the duelist; MEASURED on main 6c83cf271 the leg held five reds (the gate prints four):
- the hired duelist: 4 in 10 with him, 6 without (60 seeds: 18 against 31).
- the casino's doorman: 3 with, 9 without. The Old Order's riot line: 5 with, 10 without; its command unit (the head, always dealt) 5.
- the House's greatsword: its band never dealt it in 20 (probed on day 21).
- and one the leg cannot see (a band of one kind has no 'without'): the flock's faithful on day 2, six new hands won 0 in 20.
THE CAUSE, MEASURED (tools in the bank): PERKS 2 (12/3) made Nimble and Dodge live. The act's lightened men carry their wiki soldier's
whole perk list (the swordmaster's, the assassin's, the cultist's) in armour cut to the act's low end (the duelist 0-40 / 40-90 where
the swordmaster wears 0-200 / 115-190), and Nimble's share is set by the armour's weight (perks.json nimble, the forum's curve): a man
in rags takes 40 percent of every blow's health damage from day one. Dropping perks one at a time from the duelist, forty seeds, his
band of two against six new hands: as is 5 won, no Nimble 17, no Dodge 12, neither 32, no perks 38; two hired guns 13.
BATTLE BROTHERS FIRST: its own early light fighters get these two perks on a day (records/target/bb/enemies.json: the nomad leader
'Nimble after day 40', the nomad cutthroat 'Dodge after day 35', the outlaw 'Dodge after day 40', the drummer 'Dodge after day 30'), and
the fight already reads that form (perksByName). BUILT, data only (bohemia_enemies.json rows[].stats.perks, the wiki's list with the
day): the duelist, the doorman, the smoker, the head taker and the flock's three take Nimble after day 40; the two from the assassin
(the doorman, the smoker) take Dodge after day 35 as well. The House's sergeant (FACTIONS', heavier armour) is left as it is.
THE OLD ORDER: its first band was two patrols and a riot suit (130 head, 100-135 body, a kite shield and Shield Expert) on day 2.
Battle Brothers buys a band from its spawn list by its budget (bb_all/0827_Game Guide.txt L238): the cheapest units fill the cheapest
bands. BUILT: the first band is the patrols and the command unit; the riot line comes with the early band (day 8).
THE PROBE DAY, RE-AIMED: BESTIARY 8 made a phase with blend_days come in over those days, so on its first day a middle phase is 2 of 7
of the band. F10 (gates/the_bestiary_floor_men.js) now probes a phase on the first day it stands whole; a phase with no blend_days on
the day after it opens, as before. Not a loosening: the greatsword is dealt 5 in 20 there and the same six win 1 in 10 with him and
without him.
AFTER: the duelist 6 with, 6 without (60 seeds 33 / 31); the doorman 9 / 9; the riot line 9 / 9 on day 9; the command unit 10; the
smoker 7 / 10; the preacher 6 / 7; the faithful on day 2, 12 in 20. THE BESTIARY FLOOR --no-browser 13/0 (was 12/1).

## 2. RULE 515(b): EVERY BAND A REASON FOR THE CAMP
BATTLE BROTHERS: the caravan's donkeys stand on the field, not in the turn order, 180 health, melee defence -30; 'Enemies prefer
attacking donkeys over your brothers'; losing one halves the escort's pay, losing all fails it (bb_all/0657_Donkey.txt,
bb_all/0703_Escort Caravan.txt). Its brigands and nomads are the bands that hit caravans on the road. The preference is the target's
worth (an easy hit that cannot hit back), not a faction rule.
THE REAL WORLD: raiders went for the baggage (Agincourt, Britannica: peasants under local lords plundered Henry's baggage behind the
lines); bears and feral hogs raid camps for food (the park services' food-storage rules exist because of it); hunting predators take
the weakest of a herd; grazers charge what threatens them and never hunt people; a hungry crowd goes for the food.
WHAT WE HAD (STAFF 11/21, ai.json camp_pull): a pull by the roster's FAMILY, raiders x1.5, beasts x0.6, everyone else a default x0.5.
Ten families had no stated reason; one 'beasts' family put a bison and a wolf at one pull; the House's dogs, the water people and
the takers sat in two families each (the bigger pull won).
BUILT, ONE TABLE (records/target/bb/ai.json camp_pull): eight reasons, each a pull, his-ear words ('says') and a why; every row faction
a band of theirs deals (40) is named in by_faction:
- LOOT x1.5 'They came for what you carry.': brigands, the water people and nomads, the keepers and barbarians, the kids and goblins.
- FOOD x1.25 'The cart smells like food.': the short-faced bear, hogs, coyotes, feral dogs, teratorns, the flock.
- PREY x1 'They take the weakest.': dire wolves and hyenas, the mountain lion, the American lions, the sabre-tooth, the jaguar, the
  cheetah. No thumb on the scale: the blow's own worth already favours the softest thing on the board.
- PAID x0.5 'They were paid to break your company.': the House and its dogs, the hired guns, the casino, the heavies.
- ORDERS x0.5 'They run the last order they were given.': the Old Order, the mechanic's robots, the haunting.
- HOME x0.5 'They want you off their street.': the block watch.
- THREAT x0.3 'It fights what is in front of it.': bison, the long-horned bison, bulls, the mammoth, camels, horses, llamas, goats,
  shrub-oxen, the stilt-legged horses, the ground sloth.
- ONE MAN x0.3 'They came for one man.': the head takers.
The raiders' x1.5 and the soldiers' x0.5 are STAFF's measured numbers, kept. The pull reaches the blow, the walk and the hunt as
before (walk_weight, hunt_steps: loot two steps nearer, food one), and THE RAID FROM BEHIND is now the loot bands' (ai.json raid.reasons
['loot']): the keepers and the kids come round to his back edge too. The fight reads it in one place (BOHEMIA_FIGHT.html campReason,
read by campPull and raidFromBehind); the roster's families stay FACTIONS' (roster.json), the pull no longer copies them.
THE GATE (gates/every_band_a_reason_for_the_camp_gate.js, EVERY BAND A REASON FOR THE CAMP, ~2.5 min, in the suite) 4/0: C1 the table
(every faction named, the order loot > food > prey = 1 > paid/orders/home > threat/one_man, every grazer on threat); C2 the blow reads
it; C3 on the live fight every pull at 1 against the file's, 16 fights a band: loot brigands 6.8 -> 11.0% of their blows on his camp,
food coyotes 2.0 -> 5.9%, prey wolves 12.2 = 12.2%, threat bison 6.1 -> 5.5%, paid hired 8.7 -> 8.2%, one man takers 6.1 -> 4.5%;
C4 asked 6 times the brigands raid 6, the kids 4, the House 0, the flock 0. --plant (a herd on loot, the House on the raid) C1 C4 red.
THE STAFF FIGHT TOO's S9b re-aimed with it (every faction a band deals has its reason; was: the pull's family lists equal roster.json's).

## 3. THE AGREEMENT: WHO HOLDS WHAT OF THE CARAVAN (with COMBAT TEN, STAFF SIX, CAMP SIX)
CAMP SIX's record s5 (12/5) split it: STAFF SIX who of the camp stands in a fight and which fights have it; COMBAT TEN where they stand
and that they stand still; CAMP where they come from. BESTIARY NINE holds the fourth seam: WHO OF THEIRS GOES FOR IT AND WHY (this
table). No peer session was reachable from here, so the agreement is this section, written for the three to read.
FOR COMBAT TEN (the camp standing still): MEASURED with every staff turn ended where he stands (tools/bohemia_bestiary_nine_the_camp_bench.js
--stand; 8 men of level 3, 3 of his camp, count 9, day 20, 8 seeds a band), against the camp as it moves today:
  their blows on his camp  moving -> standing     his camp dead a fight  moving -> standing
  brigands (loot)            6.8 -> 14.2%                                2.25 -> 3.00 (a band his eight lose to)
  keepers (loot)            10.6 -> 20.6%                                1.00 -> 1.25
  coyotes (food)            10.9 -> 25.8%                                0.50 -> 0.88 (won 100 both)
  hogs (food)                4.6 -> 11.6%                                0.63 -> 1.38
  wolves (prey)             11.1 ->  7.4%                                0.38 -> 0.63
  hired (paid)               9.0 -> 11.0%;  casino 5.8 -> 8.7%;  machines (orders) 3.1 -> 7.6%;  watch (home) 0 -> 0.6%
  bison (threat)             3.6 ->  6.1%;  mammoths 0 -> 9.6% (the trample walks through a line, whatever stands in it)
  The reasons keep their order when the camp stands; the cost of standing is that the fast camp raiders (coyotes, hogs) reach it twice
  as often. Battle Brothers' wagons are 180-health donkeys behind a cart that blocks; ours are people who die when struck down (C7).
  The table needs no change for a still camp. What protects it is yours and STAFF's: the cart as cover, where it stands, AUTO's guard
  (ai.json guards_the_camp). If a still camp loses more than one in three to a band he beats, that is the knob to turn first, not the
  reasons.
FOR STAFF SIX (which fights have the camp): every band's reason is in by_faction; a fight with no camp reads none of it. A lone giant
(threat, one animal) or a head taker (one man) is the camp's quietest fight; coyotes, hogs and every raider band its loudest.
FOR WORDS / FIGHT SCREEN (rule 19(c), text from a mouth): each reason's 'says' is a draft line for his man to shout when a man of
theirs turns for the camp ('They came for what you carry.'), never a card. Not built here.

## 4. BESTIARY 8's NEXT (2): MOST JOBS FIT AT DAY 90, MEASURED, NOT MINE TO MOVE
tools/bohemia_world_most_jobs_fit.js --n 20 on this tree: day 1 95/80/80, day 20 100/90/85, day 50 95/60/55, day 90 90/50/50 won by
star (M1 wants 85/60/30-90): the day-90 two-skull is the red. The tool counts a job the map's way (party_math job_bb base_men 4/6/7.2 x
Battle Brothers' multiplier, 2.41 at his strength 288) and caps it at job.max 13; at day 90 both the two- and three-skull jobs sit on
that cap (14.5 and 17.4 asked), so they are the same 13 late brigands and the stars stop telling them apart. The game's own band
(engine/bohemia_band_stands.js most(), party_math most per_man 1.75 cap 21) does not stop at 13, so in play the two-skull is 14 or 15
and harder still. The coin flip is twelve men of level 8 in the city shelf's kit against the late band (the marauder's heavy armour
after day 60, the leader, a champion): TUNING's felt numbers and WORLD's tool, as BESTIARY 8 routed. Two asks, named: WORLD, the tool
reads the game's most(); TUNING, the city shelf's day-90 kit against the late marauder.

## 5. BESTIARY 8's NEXT (5), ROW 825 (3): THE CARAVAN HE RUNS DOWN, HALF BUILT (BUILD 12/5q)
TRACED: the map's chase door (BOHEMIA_CITY_WORLD.html mapContact, PARTY_CHASE) hands the fight every party he runs down as 'brigands' (the
map's 'not rolled yet') with a roster of people, and no party.people; the fight's road roll (roadOpts) then rolls the road's faction for it.
MEASURED BEFORE (the fight's own roll of that party, count 8, day 40, 200 seeds): 37 beast bands (coyotes 13, hogs 7, bulls 6, llamas 5,
horses 2, shrub-oxen 2, a bison, a lion), and the people bands thinned by their faction (the House 6, the water people 6, the hired 4).
BUILT: the door names its party people (pm.people = 'human', BESTIARY 7's rule for a road card): 0 beast bands in 200. THE GIANTS ARE ONE A4
holds the door (red without it). LEFT, WORLD's: which of our factions a map faction's caravan is (the Mob's, the Caravans'), so the band is
its own and its count the plate's; then the map rolls it through the fight's math (rule 208(e)) and the card says what stands.

## 6. THE REST OF THE LIST (BESTIARY 8's (3), (4), (6), (7)), NOT REACHED THIS ROUND
(3) the wipe's face (WORDS, RUN); (4) PLUMBER: 33 men on a phone's board; (6) the shakedown's words; (7) BESTIARY 5's list.

## ROUTED
COMBAT TEN: s3 (the still camp's numbers; the table needs no change). STAFF SIX: s3 (which fights). WORDS, FIGHT SCREEN: the reasons'
'says' in a mouth. TUNING: s4 (the day-90 kit), every pull in the table (draft). WORLD: s4 (the job tool's cap), s5 (a map faction's caravan as our faction). FACTIONS: the House's
sergeant keeps Nimble in its act-one armour (measured nothing red; the same cause if it ever is).
[bb Battle Brothers' raiders go for the wagons because the donkeys are the easy kill and the prize; a herd never does]
[analog horror: the radio in the cart keeps playing the cook's station while something circles it]
