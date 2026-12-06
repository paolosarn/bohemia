# WHAT YOU ARE TOLD IS WHAT YOU FIGHT (BESTIARY ELEVEN, 12/6/26, VAMILY rule 554; rule 556's research and design, written before the build)

PAOLO 12/6: "there's so many times in this game where it'll let you think that you're talking to a human or you're about to fight a
human, and then you fight animals. Like, what the fuck is going on?"

Patched door by door twice (BESTIARY SEVEN 12/4 'people cards stay people', party.people on the road card and the hunter; BESTIARY NINE
12/5 'caravan and patrol chases', party.people on the chase) and it came back, because the doors it was patched at are three of fourteen
and the cause was never at a door.

## s1 THE CAUSE, MEASURED (the fight's own deal in node, tools/bohemia_bestiary_eleven_the_told.js --before)

The map hands most fights to the fight as a party of faction 'brigands': partyMath() returns 'brigands' for every party it sizes, and
the job file says 'brigands' for 75 of its 82 foes, the road events 17 of 20, the places 8 of 9, the side quests 3 of 3. In every one of
those files 'brigands' MEANS a crew of people (JOBS 11/20 says so in its own comment: 'the danger reader turns the job's brigands into
whoever holds that district'). The fight read it as something else: ours.road_factions.from = 'brigands' marks a party 'not rolled yet',
and roadOpts() re-rolls it from ONE table (bohemia_enemies.json road.by_act folded into ours.road_factions) that holds 12 people
factions, 2 machine factions and 25 animal factions, weighted by the ground, the hour and the beasts he has not met.

BEFORE, a party handed as 'brigands' with no card guard, 3,132 deals (every district of the valley x three acts x day and night x six
seeds, his sixth fight): **1,495 animal bands (48 in 100)**. A people card on a cemetery: **40 of 40 the dead** (graveyardBand() takes
any party on the graveyard's ground). The casino's security bot card (arch 'bot') was re-rolled among the people factions (a man, not a
machine). BESTIARY SEVEN's guard (party.people) and BESTIARY NINE's covered the road card, the hunter and the chase; the job board's
base job, every job-kind leg that fights people (75 rows), the road events (17), the places (8), the raid at his gate, taking a seat and
the three street crews never had it.

The fourteen doors (every BOHEMIA_CITY_ENCOUNTER, all through cityHandOver, the one door): the board's base job (loopArrived), a job
kind's leg (bohemia_job_kinds.js fight), a road event with a face and choices (bohemia_road_events.js fightFor), the map's road card
(roadContactFight), the crew that hunts him down (mapContact HUNT), a map party he runs down (mapContact PARTY_CHASE), the raid at his
gate, taking a seat, the pit (arenaFight), a boss (bohemia_his_map.js startFight + bohemia_bosses.js dress), a boss's machines and his
riggers (bohemia_bosses.js), a place's fight (bohemia_place_visits.js fightAt), the street crews (streetFightOnStep, streetTapFight,
cityFightOnEnter). The re-hands (ENGAGE on the meet card, a fight resumed after the page died) carry the same message. The places the
fight picked its enemies without the door's who: roadOpts (the region, the act, the hour, the unmet beasts), graveyardBand (the ground),
bandFor/first_band (the fallback). The map's own read of a job (bohemia_job_danger.js roll, the card's count) runs the same setup.

## s2 HOW BATTLE BROTHERS DOES IT (rule 499(h): first how Battle Brothers did it)

- A PARTY ON THE MAP SHOWS WHAT IT IS before you meet it: its figure, its banner, and on a hover its kind and size ('Brigand Raiders',
  'Direwolves', 'a small band'); its TRACKS are its kind's own (human boots, orc feet, beast paws, the undead's drag) (library
  battle_brothers/01_WORLDMAP.md 'TRACKS', 'SCOUTING'; 10_UI_AND_FEEL.md 'Hovering a party shows its kind and size').
- THE ENGAGE SCREEN NAMES THEM AGAIN, and the battle deals exactly the parties on that screen (the ones close enough join, and they are
  on the screen too). Nothing on the board was not on the screen.
- A CONTRACT NAMES ITS ENEMY (clear a brigand camp, hunt direwolves, a goblin raid), and a beast hunt sends you to beasts on purpose
  (08_CONTRACTS_EVENTS.md). A road EVENT is a picture, words and two to four choices; the fight it starts is the people (or the animal)
  in that picture.
- THE TWIST IS TOLD. Battle Brothers' plain jobs turn (Return Item: 70 the thieves, 15 a necromancer with them, 15 a buyer who offers more,
  rule 499(g)), but the turn is a screen with words BEFORE the fight: 'the thieves have a necromancer with them'. A surprise is a told
  surprise. It never deals wolves under a 'thieves' contract without saying so.
- THE REAL WORLD: a dispatcher never sends animal control to a robbery. 'Who is it' is the first question every guard, cop and soldier
  asks, and the answer decides the gear, the plan and the fear. People and animals are not two flavours of one fight: animals come at you
  for food or fear and run when hurt; people come for what you carry and talk first.

What made it great: you are never lied to, so the choice to engage is YOUR choice, and a bad fight is your mistake, never the game's.
What makes a bad version bad (ours, measured): the words and the board come from two different rolls, so the words lose half the time.

## s3 THE COOKED DESIGN: WHAT HE SEES, MINUTE BY MINUTE

- He taps the BOARD in a town, a job says 'get the cold box back from the thieves': the card says 2 men, the map mark is men under a flag,
  the meet card says 4 MEN, THE BLOCK WATCH (the ground picks which people: the Watch holds the suburbs), and the board is four neighbors.
  Never a horse. Every time, every seed.
- A man on the road talks to him, three choices, he picks FIGHT: the board is that man and his people.
- He chases a caravan drawn as people under a flag: people. A crew hunts him down: the crew on its card.
- A beast hunt ('something takes the goats at night', 'hunt the bear in the hills'): animals, the ground's animal or the one named.
- A cemetery: a crew he was told about is that crew, fought among the graves. The dead come when a door says the dead.
- The casino's security bot: a machine.
- A boss: the man and his crew (the beastmaster and his dogs; the mechanic and his robots).

## s4 THE RULE, BUILT AT THE ROOT

ONE WORD ON EVERY DOOR: party.told, what the door told him. It is one of the four kinds, 'people', 'beasts', 'machines', 'the dead'
('dead'), or one faction exactly ('watch', 'bears', 'takers'). The door sets it; nothing after the door may change it; the party's
faction is what the deal resolved inside it.

- THE KINDS ARE DATA: bohemia_enemies.json told (a modder's block): each kind's first faction (the lesson fight's: people 'brigands',
  beasts 'beasts', machines 'machines', dead 'ghosts'), which factions are machines and the dead (every other faction is people unless the
  bestiary marks it beast), the dogs people keep, and the job file's word for 'a crew of people' ('brigands' -> people).
- THE FIGHT DEALS ONLY THAT (BOHEMIA_FIGHT.html fight-rules, the one place a band is dealt, so the map's roll and the card read it too):
  roadOpts re-rolls only inside the told kind (the ground, the act, the hour and the unmet beasts still pick WHICH people or which animal);
  an exact told is dealt as itself; the graveyard's dead only when the door told the dead; a who-less hand-over (an old save) is read as
  its faction's kind ('brigands' = people, never 'anything') and marked. S.told says what was promised, what stood, and whether it fit.
- THE ONE DOOR CARRIES IT: engine/bohemia_told.js (the map's module): BohemiaTold.ofFoe(foe) turns a job file's foe into the told word;
  cityHandOver puts a roster door's told on the party it sizes and counts a door that said nothing (window.__TOLD_MISSING); the shell's
  door (nfOpts) and the map's roll (bohemia_job_danger.js) carry it whole. BESTIARY SEVEN's party.people and BESTIARY EIGHT's party.who
  fold into it (one thing, one place, rule 495(b)).
- WHAT A BAND IS: every man of it is people, every animal a beast, a robot a machine, a geist the dead; a people band may keep its dogs
  (the beastmaster's hounds, Battle Brothers' wardogs); a machine band walks with its men (the mechanic, the battery man). A band fits its
  told when every member is the told kind or rides with it, and at least one member is the told kind itself.

## s5 THE GATE (rule 554(d))

gates/what_you_are_told_is_what_you_fight_gate.js: every door's told kind against the board's kind over many seeded games:
- T1 THE FIGHT'S DEAL: every told kind and a sample of exact factions, every district, three acts, day and night, many seeds, his first
  fights and his later ones: the band fits, every time; and THE CAUSE planted back (the told ignored) reads red.
- T2 EVERY DOOR IN THE SOURCE says who: every BOHEMIA_CITY_ENCOUNTER in the map's files sets told (or is a re-hand of one that did).
- T3 EVERY DOOR PLAYED: the real map page, each of the fourteen doors driven through cityHandOver on many seeds: told set, the roll's
  band fits its told, the shell's door (nfOpts) hands it whole, nothing counted who-less.
- T4 the kinds' data is whole (every faction the road can deal has a kind; the four firsts exist).

## s6 WHAT IT COSTS AND WHAT MOVES

- Half the road's animal fights were lies; he will meet animals now only through doors that say animals (the beast hunts, the road
  events that say 'beasts', the packs drawn for a job, the pit's beasts). THE HEALER IS MET's H2 measured the healer's share of road
  parties handed as 'brigands', the lie itself; it is re-aimed to the parties told 'beasts' (the healer still comes first while unmet).
- The fight balance gates that measured 'a typical company against its jobs' measured some of those jobs as animals; they are re-run.

## s7 FOR WORDS FOUR (a list, not touched here: rule 554(e))

Doors whose words do not say who plainly enough now that the board follows the door: 'trouble on the road' (road events' default
label), 'out on the block' (street crews), the raid's 'The raid on X' (who raids), the pit's 'The pit' (men or animals), 'interior'.
The road card's casino security bot now deals a machine; its card's words should say so.

## s8 BUILT AND MEASURED (BUILD 12/6zz)

- THE DEAL (gates/what_you_are_told_is_what_you_fight_gate.js T1, the live rules headless): every told kind over every district, three
  acts, day and night, fights 0, 1 and 6: 6,264 deals, 0 misfits; 34 factions told exactly, 0 misfits; a party told nothing that the map
  calls 'brigands', 522 deals, all people; the cemetery: a crew told people stood among the graves as people, told the dead, the dead.
  Planted (the kinds forgotten, the old one-table road): 134 misfits in 261, red.
- ONE HOLE FOUND BY THE GATE, CLOSED IN THE BAND MAKER: 3 'machines' deals in 6,264 stood the mechanic and his wired battery men with no
  robot (partyFor's draw). A band of a kind that is not people now holds at least one of its own kind: the last man drawn (never the head)
  gives way to the faction's most common kind of it; no die moves.
- EVERY DOOR PLAYED ON THE REAL DEMO (T3): the road card 48/48 (40 people, 8 the casino's bot as a machine), the hunters 18/18, the chase
  13/13, the board's job 8/8 (a rescue exactly the Watch), the pit 2/2 (men and beasts), 23 bosses 23/23 (THE FILTER his machines, THE
  DOGS a man and his hounds), every job on six towns' boards as its card reads it: 2,095 fights, 0 the wrong kind; the shell's door
  handed every told whole; 0 doors said nothing.
- THE OLD GUARDS FOLDED: party.people (BESTIARY 7, three setters, one reader) and party.who (BESTIARY 8) are gone from the doors, the roll,
  the shell and the fight; THE GIANTS ARE ONE A3/A4 and THE HEALER IS MET H2 re-aimed to the told (the healer is now measured on roads
  told beasts: 32.2 in 100 while unmet, 9.5 once met; a road told people deals it 0 times).
- THE THREE ROAD EVENTS THAT NAMED THEIR ANIMAL in words but said only 'beasts' in data (they dealt dire wolves and hyenas): 'the lab
  coyotes' coyotes, 'the lab lion' (an American lion, Tule Springs) prides, 'the coyotes that live under the pass' coyotes.
- THE FRAME (VOTE bestiary11-what-you-are-told-12-6): the fight page at phone size handed exactly the board job's party (five, told
  people, day 20, the open desert, his sixth fight, seed 4): main dealt a short-faced bear (his own man: 'This is where it sleeps, boss,
  and we walked in'); now three keepers. tools/bohemia_bestiary_eleven_the_told_frames.js <tag> [seed].
- NOT FIRED ON THE GLASS (held by T2's source check and T1's deal): the road events' and the places' fights (their foes all told words,
  T2d), the raid at his gate and taking a seat (told people), the three street crews (told people).

[bb A Battle Brothers party shows its kind before you meet it, and the engage screen names everyone on the board; a twist is told before the fight]
[analog horror: the tape's caption says MEN, and the tape shows men]
