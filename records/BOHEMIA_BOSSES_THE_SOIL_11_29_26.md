# BOSSES, 11/29/26: THE SOIL, THE LADDER'S 20TH AND ACT TWO'S FIRST, AND HIS BUILDING AT YOUR PLACE (the routine 'BOSSES: 19 and up, each a building'; rules 482, 493, 495, 497; ask row 791)

The routine: 'bosses 19 and up toward the 60, each found by a sign, each handing a verb, and each beaten boss opening his building at
his place (497, into home_base.json's unlocks with HOME BASE 6).' Rule 497 (Paolo 11/28): 'I definitely don't want it [where] you just
have all buildings unlocked at the very start of the game'; (b) 'a boss beaten hands over the thing he ran (the 60 bosses, each a verb,
each a building or a piece of one)'.

## WHERE HE COMES FROM
records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md, act two, row 20: THE SOIL holds the golf courses, irrigation already in the ground; THE
LOCK (impossible before): your population is capped by food; besting him: farm the fairways, strip-fields on the dogleg ghosts, greens as
seedbeds. Boss 19 (THE MIDWIFE) was built 11/21 and closes act one; 20 is the first of act two's twenty.
WHAT ACT TWO IS, IS STILL UNRULED (nothing flips an act; engine/bohemia_acts.js is DYNASTY's): so THE SOIL's sign follows THE MIDWIFE's
the way every boss follows the one before, on the same valley map. Said plainly, not decided here.

## WHAT IS THERE NOW (BUILD 11/29v)
- FOUND BY A SIGN (records/target/bb/boss_map.json row 20, WORLD TWO's table, act 2): a flyer on a sprinkler head, 'KEEP OFF THE GRASS.
  THE SOIL.', placed once THE MIDWIFE is met; his place is the nearest golf, park or suburb block (the map's own district kinds).
- HIM (records/target/bb/boss_act_one.json, the ladder's one table; its rows from 20 are act two's): 'THE MAN WHO KEEPS THE GREENS',
  'Keep off.', his crew (a militia veteran, a militiaman, a marksman) and his lair (three marauders, two mercenaries, a bounty hunter,
  the brigand leader champion: eleven round him), his hoard 1,100 (ECONOMY's one table: the ladder's step from THE SMITH's 1,070, its
  tool's own write) and his prize THE SEVEN IRON (the Golf Club made his, ARMORY's spec and tool, an icon cut in ARMORY's hand). Five
  killers at their best win his lair 50 in 100 (THE LAIRS ARE WORTH IT now plays all ten lairs).
- WHILE HE STANDS (slices/bohemia_bosses.js (29) HIS FAIRWAYS, the reach the tanks and anvils already use): three of his greens round
  his clubhouse, watered, chained, his flag on the pin and a sprinkler running on grass nobody may eat off while the valley goes hungry;
  the first time a day in his reach the number says HIS GREENS.
- WHEN HE FALLS: each fairway is a strip-field: a stop on its block picks +2 FOOD, once a day a field; his card says '3 FAIRWAYS ARE
  FIELDS' and 'HIS PRO SHOP'S TILL: +1100 BATTERIES'; his clubhouse's lawn turned into rows, the chain down.
- HIS VERB, SOW (the phone's band where it works): at your place or his clubhouse, once a day, +3 FOOD. HIS GREENKEEPER hands it over
  (the card's hand), its icon a seed sack and a trowel (tools/bohemia_bosses_what_they_hand_you_11_3_26.py 'seedbag').
- HIS BUILDING AT YOUR PLACE (rule 497, with HOME BASE 6's table): YOUR FIELDS, earned by SOW alone
  (records/target/bb/home_base.json unlocks.field: 'BEAT THE SOIL', 'Food is what stops us growing. Beat the man at the clubhouse and
  we plow our own rows.'; builds.field: 3 tape, +3 food a day, +2 worked); the lot catalogue's FIELDS (engine/bohemia_lotbuild.js, the
  garden's kind); ECONOMY's worth (records/target/bb/home_worth.json earned.field: three times the garden bed, paid back in under a day,
  ECONOMY's H1 to H6 green). On the BUILD list it stands greyed 'BEAT THE SOIL' until he falls, then opens (4 OF 13 BUILDINGS OPEN at the
  start, was 12). Its picture at your place is the garden bed's (slices/BOHEMIA_SETTLEMENT_SCREEN.html HF_PIECE) until HOME BASE cuts
  its own: SAID, NOT HIDDEN.
- HIS PICTURES (tools/bohemia_bosses_the_soil_places_11_29_26.py, the sixteen-to-eighteen way through COOK's map rig, Blender 4.2 in a
  fresh venv): THE CLUBHOUSE before and after, his FAIRWAY before and after, the SEED TRAY SOW leaves.
- HIS BODY: NOT MADE THIS ROUND. The fight dresses a boss by his own look (slices/fight_rig/fight_rig.json, a look named for him) and
  the men's tool (CHARACTER's rig, the barber, the wardrobe) was not run; he fights in his kind's body and his card shows a tradesman's
  face from the crowd (person_trades_1) as a stand-in. FIRST THING NEXT ROUND.

## THE GATES
- THE SOIL (new, gates/the_soil_gate.js, about 7 min): D1 his rows, FIELDS earned by SOW alone, his pictures; W1 played for real on the
  demo upright (the nineteen before him found by reading their signs, the map's own BohemiaHisMap.readSign, WORLD 14's road way, then
  felled): found, fought to LEAVE, his map changed; V1 the phone's band is SOW at his place and a real tap puts +3 FOOD in the wagon;
  R1 a stop on his fairway picks +2 FOOD; B1 the home engine opens YOUR FIELDS from the bosses beaten. Planted fails. 10/0.
- THE LAIRS ARE WORTH IT: every lair now (ten), 10/0, THE SOIL 50.
- Other lanes' checks brought to the truth (a pinned count the table outgrew, never loosened): HIS PLACE IS EARNED (HOME BASE 6) 12 to 13
  buildings, 22/0; THE PRIZES ARE WORTH THE BLOOD (ECONOMY) 9 to 10 lairs, 7/0; HIS PLACE, EARNED, PRICED 6/0.
- FOUND AND FIXED, MINE (11/27): EVERY BOSS HOLDS ITS FRAMES' D1 was red since the hard places: a lair's card had no line for an empty
  hoard. Each lair has one now ('HIS HOARD WAS ALREADY GONE') and a fall that paid nothing says it, never '+0 BATTERIES'
  (slices/bohemia_bosses.js lairFell). 13/0 (one run in three its walk missed THE POT's beat; the next 13/0; not chased, said).
- tools/bohemia_bosses_the_whole_ladder_11_26_26.js: LADDER_QUICK=read (the earlier bosses found by reading their signs, not walked:
  eight minutes of walking to signs is what kept the 20th out of a ten-minute run) and LADDER_AFTER=1 (his verb by the phone's real
  button, a stop on what he held, the building's lock).

## NEXT (named for this lane)
1. THE SOIL's own body and face (the men's tool, the way 16 to 18 were made), so the fight and the card show him.
2. THE SEED (21): what was saved from before; this year's crop becomes next year's; his building at your place.
3. The same for every act-two boss after him, one a build, each a building at your place (rule 497), the ladder's own order.

[bb Battle Brothers' locations hold the land's resources until they are taken, and a taken one keeps giving; Valheim opens the next
tier when you bring home the boss's trophy: THE SOIL's fairways keep feeding you and his fall opens YOUR FIELDS]
[analog horror: a sprinkler running on a green behind a chain while the valley goes hungry, and the morning after, rows]
