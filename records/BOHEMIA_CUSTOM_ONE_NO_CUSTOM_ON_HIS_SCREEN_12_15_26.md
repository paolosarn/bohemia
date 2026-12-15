# CUSTOM ONE: NO CUSTOM ON HIS SCREEN (12/15/26)

Ask rows 1214 and 1215. His screen: records/paolo_screens/PAOLO_CHURCH_DELIVERY_TO_CUSTOM_12_15_26.png. ON THE ROAD, A CARAVANS
DRIVER ('a box truck on three wheels, the stencil on its door'): 'Hey! We're the Church delivery to Custom...'

His words: 'church delivery to custom are you fucking insane' and 'think about all angles this shit happens at with the custom shit
bro cmon'.

BUILD 12/15x - YOUR NAME, NEVER THE CODE'S. Gate NO CUSTOM ON HIS SCREEN (gates/no_custom_on_his_screen_gate.js). Instrument
tools/bohemia_custom_one_measure.js. TAB: RUN (the map and its road cards, every town, his place, the phone, the MUSIC tab).

## 1. The two bugs, and why they happened

1. 'Custom' is the code's key for HIS outfit (canon's player slot, engine/bohemia_between.js MINE). It was being said as a word.
   The road card's '{party} delivery to {toward}' got {toward} = 'Custom' because THE VALLEY'S PARTIES TREATED HIS SLOT AS A SEAT
   LIKE ANY OTHER: engine/bohemia_parties.js sendFrom let any town send a caravan to 'the nearest place it has no feud with', and
   his slot was one of those places. And his slot itself SENT PARTIES: in his day-52 save the valley held 'patrol:Custom>Cartel',
   a patrol of his own outfit walking the map without him.
2. The speaker was typed: 'A CARAVANS DRIVER', look faction_caravans, on an event that takes ANY caravan party near him. A Church
   caravan came along, so a Caravans man said 'We're the Church delivery'. The man and his own words disagreed.

## 2. Measured before (his late save, the coordinator's day-52 loader, widescreen; the instrument plants a party of every outfit,
   his slot included, bound for every place, his included, beside him on the map, and fires the real road event)

| leg | what | before | after |
|---|---|---|---|
| R | road cards rendered | 784 | 650 shown, 134 refused (the director plays another event) |
| R | cards that say 'Custom' | 106 | 0 |
| R | a speaker for a party who is not of it | 182 | 0 |
| P | party plates and party lines ('TO CUSTOM', 'carrying to Custom') | 104 of 1,092 | 0 of 1,092 |
| P | parties of his own outfit walking the valley | 1 (patrol:Custom>Cartel) | 0 |
| T | every town's plate, round, clock, job line, 'going to' | (new leg) | 0 of 78 |
| S | strings that reached his screen saying CUSTOM (map, 13 towns and their presses, his planted place, 8 phone pages, all 90 road events) | 2 of 1,628: his place's MAP PLATE read 'CUSTOM' (mapPlatesDraw), the MUSIC tab's row read 'CUSTOM' | see s5 |

A SEEDED GAME (his kind of game, a campaign code) was measured too. records/target/bb/world_seed.json lists 'Custom' among its
factions, so a seeded valley can list his slot among the TOWNS every board and list reads (ctBases). In the measured seed
(K7QM9X) the town list did not carry it, so the seeded numbers match the bench ones; the code that reads the town list for jobs
(escorts, patrol posts, a job's next town) now refuses his slot either way.

## 3. The fix, at the source

- ONE NAMER (engine/bohemia_home.js sayFaction and isMine; the city's homeSay and homeIsMine, exported on BohemiaHomeMap.say and
  .isMine). His slot's key says his company's name, the name he typed (as a person writes it: 'the Night Shift'; on a plate in
  capitals); with no name, 'your place' from the words file (records/target/bb/home_base.json names.say_none, say_none_up,
  draft:true). Every other key is already its word (Church, Caravans, Mob). It lives in the city's FIRST inline script block on
  purpose: the plates and the valley's news run in the blocks below during boot. MEASURED: the first cut answered 'not his' before
  engine/bohemia_home.js loaded, and his place's plate went on reading CUSTOM; it now knows his slot without the engine.
- THE VALLEY (engine/bohemia_parties.js): his seat sends nothing (Battle Brothers' map has one party of the player's: his company;
  his men move when he moves); no caravan is bound for his place (nothing real sends it: nobody trades there). A crew coming to
  take from him stays (a raid on his place is real) and is said by his company's name. BohemiaParties.say asks the namer.
- THE ROAD (slices/bohemia_road_events.js): every key slot ({party} {toward} {raided} {raider} {town}) is said through the namer;
  a party of his own outfit never rides up to him as a stranger; a caravan bound for his place is never a road event; a raid on HIS
  place is his place's to tell (its own resolver), never a stranger's 'out of the Custom town'; 'the town' is somebody's town, never
  his. A FILLER THAT CANNOT BE FILLED TRUTHFULLY PICKS ANOTHER EVENT: the director renders every word of the card with the context
  (who, what he says, the choices, the answers) and drops the event when the slot's id or a hole would show. A mood's place stays the
  key ('faction:church'), never the word.
- THE SPEAKER FOLLOWS THE PARTY (records/target/BOHEMIA_ROAD_EVENTS.json, ev_the_broken_delivery): 'A {party_up} DRIVER' with
  '{party_look}' (the crew faces' faction_<key>), and the convoy boss who pays is 'THE {party_up} CONVOY BOSS' in that look (in the
  convoy robbers' warning too). The words: 'Hey! We're the Church delivery to the Mob.' (was 'to Mob' and, his screen, 'to Custom').
- THE MAP: the party plate (partyGoing: 'TO <his company>'), every town plate (townPlateText: his place by its title, rule 632(a)),
  the hover card's party name, the gang post's wanted line, the camp map's crew label, the valley's day line ('X sent a crew onto Y's
  ground'), the keep-clear line, the rent line (his own ground bills nobody: no line), the relation cost lines, PEOPLE YOU PUT UP.
- THE JOBS (slices/bohemia_job_kinds.js towns()): an escort, a patrol's post or a job's next town never goes to his slot.
- THE ENVOYS (slices/bohemia_envoys.js): no envoy from or to his slot walks.
- THE MUSIC TAB (slices/BOHEMIA_ALPHA_0_9.html): his outfit's song row is named by his company.

## 4. Seen, from his late save, at the three sizes (law 17)

The card he met, rebuilt as it reads now (a Church caravan bound for the Mob beside him): A CHURCH DRIVER, the Church's face, 'Hey!
We're the Church delivery to the Mob.', PUSH THE TRUCK TO THE CONVOY with CHURCH LIKES YOU. Looked at on a phone upright (390x844),
on its side (844x390) and on the 1920x1080 laptop: the card sits in the middle on the laptop, the phone in its corner, the words wrap
whole, nothing cut. records/custom_one_12_15/.

## 5. The on-screen sweep after the fix (his late save, a seeded game, this build)

| glass | strings heard | say 'Custom' | road cards (shown / refused) | wrong speaker | plates and lines |
|---|---|---|---|---|---|
| phone upright 390x844 | 1,649 | 0 | 650 / 134 | 0 | 0 of 1,092 |
| phone sideways 844x390 | 1,655 | 0 | 650 / 134 | 0 | 0 of 1,092 |
| laptop 1920x1080 (the gate, 13/13) | 1,707 | 0 | 650 / 134 | 0 | 0 of 1,092 |

The 134 refused: 108 are his slot (a party of his outfit, or a caravan bound for his place, or a raid on it), 26 are a raid with
no raided town (fired by hand before, they read 'out of the nearest town'). With the map as it is in his save, the director's
own check deals 64 of the 90 road events, 26 wait on their needs as before, and the truth check holds back NONE.

THE SWEEP FOUND FOUR MORE ANGLES THE CODE READ ALONE DID NOT: the phone's RELATIONS page listed his own outfit ('CUSTOM', from a
relation bar), the MUSIC tab named a song's category tag 'CUSTOM', my own first build stamp said the word (renamed), and his
place's map plate is drawn DURING BOOT before the home module loads, so the namer had to stand without it.

THE INSTRUMENT IS PROVEN TO SEE: the gate's L4 turns the namer off inside the page and the same check finds the leak; the static
legs' three planted reds (--plant=namer, speaker, caravan) each turn their leg red.

Re-aimed to the new rule in the same commit: WORLD's parties_move_gate 'HOW MANY A PLACE SENDS' (his seat sends 0) and
records/target/bb/region_bases.json valley_measured 28 -> 27 (13 patrol, 10 caravan, 4 crew), ours 68 -> 67. Reds seen next door
that are the same on main: homebases_gate 2, wants_send_parties_gate 1, home_base_gate D1 (expects 'YOUR CAMP'; rule 632(a) made it
his company) and D3/D4 (the new ground lines), parties_move_gate's browser leg ('#daycardIn .dcgo').

## 6. What this did not touch

- The feed's own lines already said his company for his outfit (HOME BASE TWELVE, rule 632(a)); the leaders' web has no seat of his
  (records/target/bb/leaders.json seats), so their feed triggers cannot name him.
- Internal ids stay 'Custom' (the save, the turf, the relations' keys, the music's CANON_DEFAULTS): a key is fine where only the
  code reads it. The rule is only that it never reaches his eyes.
- [bb] How Battle Brothers does it: a caravan belongs to a settlement of a faction and travels between that faction's own and allied
  settlements; the player's company is never a destination (it has no settlement), and the player is the map's one party of his.
- Analog horror: nothing drawn; the words keep the road's morbid realism (a driver begging help for medicine, two guys with bats).
