# BOSSES, 12/4/26: THE SEED, THE LADDER'S 21ST: PLANT IT ONCE, EAT EVERY DAY; HIS SEED STORE AT YOUR PLACE (BOSSES TWO; rules 482, 493(c), 495, 497, 499(h), 510), BUILD 12/4zza

The 11/29 record's NEXT 2: 'THE SEED (21): what was saved from before; this year's crop becomes next year's; his building at your place.'
Rule 510 (12/4): ONE ACT. The ladder's file calls bosses 20 to 39 act two's; there is no act two now, so THE SEED is simply the 21st boss
of one ladder, his sign after THE SOIL's like every boss after the one before, and his rows carry no act.

## BATTLE BROTHERS FIRST (rule 499(h))
- THE PLACE: Battle Brothers' legendary places, a fixed fight a master guards with a named piece no shop sells (THE HARD PLACES,
  records/BOHEMIA_BOSSES_THE_HARD_PLACES_11_27_26.md, from the library). His is THE SEED LIBRARY; his lair is twelve men round him,
  his prize THE PRUNING HOOK, Battle Brothers' Billhook made his (ARMORY's named-piece rule, bb_all/1403: durability always better, two
  more stats; 4,200, three times the plain hook), his hoard 1,090 batteries (ECONOMY's one table, the ladder's step of 30; written 1,130, then ECONOMY's tool re-priced every hoard
  40 lower on the merged tree because the hard jobs now pay less, JOBS 4 and ECONOMY SEVEN's 12/4 builds: THE PLATE 790 to THE SEED 1,090).
- HIS PEOPLE: Battle Brothers' billmen and men-at-arms (the noble foot that carry the Billhook), an arbalester, an officer champion:
  the farms' guard round the last seed in the valley.
- THE FOOD: Battle Brothers keeps food in the wagon, it spoils, and a town sells grain off the farms round it (its provisions; the wiki's
  Food Goes Bad, bb_all/0798: 'you lose 1 random stack of Food' after 11 days with more than 70). THE SEED's verb is the farm that is
  yours and never bought: OURS ON TOP, the way the rule says (first how Battle Brothers did it, then we add to it).

## WHAT IS THERE NOW (BUILD 12/4zza)
- FOUND BY A SIGN (records/target/bb/boss_map.json row 21): a seed envelope stapled to a library's book drop, 'SAVED 2031. ASK FOR THE
  SEED.', placed once THE SOIL falls; his place the nearest library, campus or park block.
- HIM (records/target/bb/boss_act_one.json): 'THE MAN WHO KEEPS THE DRAWERS', 'Not yours.' (rule 455's two words, quiet, draft), kind
  billman, his crew a billman, a man-at-arms, an arbalester and a militia veteran, his own body (below).
- WHILE HE STANDS (slices/bohemia_bosses.js (30) HIS SEED BEDS, the reach engine): three raised beds round his library, thin seedlings
  behind a chain-link panel, his envelopes stapled to stakes at the row ends; the first time a day in his reach the number says HIS SEED.
- WHEN HE FALLS: the panels go down and each bed is anybody's: a stop on its block picks +2 FOOD, once a day a bed; his card says
  '3 SEED BEDS ARE YOURS' and 'HIS LATE FEES: +1090 BATTERIES'; his library's doors open and lit, the beds full of beans up their poles,
  plants hung head down on a line under the eave (that is how seed is saved).
- HIS VERB, SEED (the ladder's best: 'save seed, so a harvest repeats without you finding one'), (31) YOUR PLOTS: off a town on open
  ground (a park, a golf course, a lawn, a campus, an estate, a ranch), once a day, never two plots on one block, up to six: a plot of
  dark soil with two rows of sprouts and the empty envelope on its stake, kept on the map for good. EVERY DAY THE MAP'S CLOCK TURNS EVERY
  PLOT PUTS +1 FOOD IN THE WAGON, wherever the company is, no stop and no tap (a company in a town or a fight is paid when it is back on
  the map, up to three days). The band says SEED, then SEED TOMORROW, then SIX PLOTS IN. HIS LIBRARIAN hands it over (the card's hand:
  his card-catalogue drawer of seed envelopes, tools/bohemia_bosses_what_they_hand_you_11_3_26.py 'drawer'); THE LIBRARIAN
  (person_woman_3) is the person his hand names, the way THE SOIL's greenkeeper is (not walked by a gate this round).
- HIS BUILDING AT YOUR PLACE (rule 497): THE SEED STORE, earned by SEED alone (home_base.json unlocks.seedstore: 'BEAT THE SEED', 'Everything
  we eat is something we never plant again. Beat the man with the drawers and we keep our own seed.'; builds.seedstore: 2 tape, +2 food a
  day, +1 worked; ECONOMY's worth earned.seedstore); the lot catalogue's SEED STORE (engine/bohemia_lotbuild.js); 4 OF 14 BUILDINGS OPEN at
  the start. Its picture at your place is the shed's (slices/BOHEMIA_SETTLEMENT_SCREEN.html HF_PIECE) until HOME BASE cuts its own: SAID,
  NOT HIDDEN. ITS SOUND: 'THE SEED STORE: A DRAWER OF SEED' (a real wood creak slowed into a drawer pulled out, real ticks run fast into
  seed poured into a jar, the drawer knocked shut; tools/bohemia_his_place_heard.py, engine/bohemia_settlement_heard.js HOME_IDS).
- HIS PICTURES (tools/bohemia_bosses_the_seed_places_12_4_26.py, THE SOIL's way through COOK's map rig): THE SEED LIBRARY before and
  after, his SEED BED before and after, the plot's SPROUTS.
- HIS BODY (tools/bohemia_bosses_the_seed_body_12_4_26.py, the one kit and the one pack): a tall gaunt old man, a grey horseshoe of hair
  round a bald crown, a SAND COCOON COAT over a charcoal turtleneck, charcoal crop trousers, ash slouch boots, a salvage satchel; THE PRUNING
  HOOK in his fist (an ash pole, an iron ferrule, a blued hooked blade with a back spike), a card-catalogue drawer packed with seed
  envelopes in the other hand, a ring of seed tags on his belt. Never purple 0.0%. TRIED AND THROWN OUT on the first stills: LONG DROP
  grey hair over an ASH WRAP COAT read as a grey hood with no face, a grey man on grey.

## FOUND AND FIXED ON THE WAY (rule 495(a), at the root)
- EVERY SOW DREW THE WRONG THING ON THE MAP. The map's verb marks came from a list typed by hand in slices/bohemia_bosses.js (PROP);
  THE SOIL's SOW (11/29) was never added, so every block he sowed showed THE FILTER's clean water. The list is gone: propOf(id) reads
  the verb row's own place_after (cook, open and purify got theirs in the data). Gate M1/M2 holds it.
- THE REACH KINDS WERE THREE HAND LISTS. The state's set-up, the after card's line and the food-giving kinds each named ward, tanks,
  anvils, fairways by hand; each now reads REACH (and REACH_FOOD for what gives FOOD), so a boss's new reach is one entry.
- THE DOGS' LAIR HAD GONE SOFT on main (other lanes' fight changes since 11/29): five killers won 85 in 100 and lost 0.75 men a fight,
  red on THE LAIRS ARE WORTH IT O3 before this round. His lair's wardog is a third warhound now (twelve round him, the hard places'
  eight to twelve): 65 won, 1.7 down.

## THE LAIRS (tools/bohemia_bosses_lair_odds.js, five killers at level 14 in late kit, 40 fights a lair)
THE SEED first wrote with billmen and militia: won 93 in 100, 0.6 down, an easy win. Tried: men-at-arms, footmen, billmen and crossbows
(73, 38, 45, 33, 40). Kept: his crew a billman, a man-at-arms, an arbalester and a militia veteran; his lair three men-at-arms, two
billmen, an arbalester and an officer champion: 12 round him, won 40, 2.67 down, 0.55 dead a fight. AFTER THE REBASE onto
12/4zc (other lanes' fight changes: COMBAT 9's shields wall, ARMORY 5's champion's named piece) the same lair fell to 15 in 100, under
the floor of 20: one man-at-arms fewer gave 35 (11 round him), but the ladder must climb (O2: the first three 15 in 100 easier than the
last three; on this tree the first three are 44): the second arbalester back: 12 round him, won 28, 3.15 down, 0.6 dead, THE SMITH 28
and THE SOIL 28 beside him.

## THE GATES (each in the foreground)
- THE SEED (new, gates/the_seed_gate.js, registered, about 7 min) 17/0: D1 his rows, his store earned by SEED alone, his prize, his
  pictures; M1/M2 every verb's mark has its own picture from its row; W1 played for real (the twenty before him found by their signs):
  found, fought to LEAVE, his map changed, '3 SEED BEDS ARE YOURS'; V1 the phone's band is SEED and a real tap plants a plot; Y1 a day on
  the map's clock and the plot paid FOOD with no stop or tap; R1 a stop on his bed picks FOOD; B1 the home engine opens THE SEED STORE;
  H1 his own body on the walked board. Planted fails for each.
- THE LAIRS ARE WORTH IT 10/0 (red on main: THE DOGS, fixed). THE HARD PLACES 8/0. THE PRIZES ARE WORTH THE BLOOD 7/0 (its pinned lair
  count 10 to 11, the table outgrew it; ECONOMY's tool wrote the hoard into the one battery table). HIS PLACE, EARNED, PRICED 6/0.
  THE SOIL 12/0 again after the shared code changed. EVERY BOSS HOLDS ITS FRAMES 13/0. NO BOSS A SURE WIN 6/0. BUILD A LOT 62/0.
  BOSS LADDER 87/0. RULINGS 131/0. THE BOSSES' MAP PIECES ARE FINISHED 8/0. DEMO BUILD 25/0. THE SHEETS ARE PACKED 4/0.
- HIS PLACE IS EARNED 22/0 on the final tree (HOME BASE 7 fixed its eight reds the same hour; its pinned 13 buildings brought to 14 in E1,
  and its progress words 'N OF 13 BUILDINGS OPEN' now read off the table, START and its size, never typed). RED ON MAIN, THE SAME COUNT
  AFTER (not this lane's): HIS PLACE HEARD 9/7 (SOUNDS'; its
  'every thing has its sound' leg went red with the new building and is green again with its sound).
- THE ARMORY TOOL'S WRITE also rewrote other lanes' armour notes (armor.json sources, items.json rows ORIGINS added): reverted, only THE
  PRUNING HOOK's own lines kept (weapons.json, items.json, rig_melee.json two_by_row). FOR ARMORY: its write is not a rerun that only adds.

[bb Battle Brothers' legendary places hold a master and a named piece no shop sells; its food comes off the farms round a town and
spoils in the wagon (Food Goes Bad): THE SEED's plots are the farm that is yours, and they never spoil because they are still in the ground]
[analog horror: before he falls the only white on the block is the paper, envelopes stapled to stakes on a fenced bed; after, the only
light is the library's doors and a line of plants hung head down to dry]
