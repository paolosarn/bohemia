# JOBS 2 -- THE ROAD AND THE LINE (BUILD 11/28t - THE ROAD AND THE LINE), 11/28/26

VAMILY rule 494(c)(d)(e) (Paolo 11/27: 'in Battle Brothers there's so many different quest types... I feel like we're not doing enough
in a lot of that universe'); the coordinator 11/28: 'each a Bohemia version built or a written reason, the map ones first (a person
walked somewhere safe, a camp burned, raiders driven off a road, a place held, a lost thing found by its sign), each playing differently
on the map'. The list and the reasons: records/BOHEMIA_JOBS_TWO_BATTLE_BROTHERS_WHOLE_CONTRACT_LIST_11_27_26.md.

## THE COORDINATOR'S FIVE, WHERE EACH STANDS
- a person walked somewhere safe: ESCORT (envoy) and the six town-to-town caravans (11/27zzd). HAVE.
- a camp burned: BURN and CAMP. HAVE.
- raiders driven off a road: THE ROAD, BUILT HERE (GAP 2).
- a place held: WATCH (night-watch, 11/14) is Battle Brothers' Hold Fortress: a place out there held through a night, two fights at the
  same spot with the small hours between. HAVE (the contract list's GAP 5 was wrong to call it missing; corrected there).
- a lost thing found by its sign: GET (recover-return) and FOLLOW. HAVE.

## BUILT (records/target/BOHEMIA_JOB_KINDS.json, data a modder edits; slices/bohemia_job_kinds.js legs)
THE ROAD (kind road-crews; Battle Brothers' Intercept Raiding Parties, bb_all/1089, and Marauding Greenskins, bb_all/1241): two toll
crews ON THE PAVED ROAD out of the client's town (the legs' 'road' spot: a paved block), the second farther along; each a fight sharing
the contract (0.65); back to be paid. Ours: the crash's toll crews; the road is the money.
  Ruth Delgado (Trades), 'Clear the two tolls on the scrap road', 1 skull, 60
  Chema Robles (Blues), 'Clear the road to the clinic', 2 skulls, 112
  Vinnie Caruso (Mob), 'Take the freeway road back', 3 skulls, 164
THE LINE (kind the-line; Battle Brothers' Patrol, bb_all/1529: 'Patrol two settlements, then come back'): the client's colours walked
to two OTHER towns, an hour at each gate on the clock (Battle Brothers has you visit; ours makes the visit the clock); one time in three
a crew that hates the colours waits on the road; back to be paid. A walk pays its hours (ECONOMY's bake: no killing expected).
  Tomasa Reyes (Volunteers), 'Walk our colours through two towns', 1 skull, 23
  Hermana Clara Vidal (Church), 'Show the Church's crew at two gates', 2 skulls, 33
  Ivo Marsh (Network), 'Walk the Network's line past the towers', 3 skulls, 42
A HUNT A NEW CREW CAN TAKE (GAP 6): Abuela Nieves, 'Run off the coyotes at the chicken pens', 1 skull, three coyotes in packs of one
or two. MEASURED on the demo, the danger reader's own read for a new crew of three on day 1: 0.93 to 0.99 (a clean win); before it,
every hunt on the shelf read under the day's floor early.
Every person speaks in two sentences with the pay in the second; words draft:true.

## FIXED ON THE WAY (each measured on the demo)
- A JOB'S TOWNS ARE DIFFERENT TOWNS (slices/bohemia_job_kinds.js legSpot, __THE_LINE__): the Church's line went to the Colorful twice
  and the Network's found one town in its range and made the second up; now a town a job already goes to is never its next town, and
  with none in the leg's range the nearest other one stands before a made place.
- A TOWN'S OWN PEOPLE TAKE TURNS (slices/bohemia_board_shelf.js __THE_TOWNS_PEOPLE_TAKE_TURNS__): with several people of its own, the
  same one asked first in every window (the Trades: the copper truck four windows running, the scrap road never); now the first asker
  turns with the board window (rule 425 kept: the town's own person asks first, one of them).
- EVERY KIND, THE VALLEY'S PASS, A LAST RESORT (__EVERY_KIND_HE_MEETS__): with every early board full of its market day's work and its
  own person, hunting was never dealt by day 13 on the demo; now, when no slot is free, the pass may take a board's last job (never its
  first) whose kind is on offer at another place too. On the demo (EYES' sweep, no name): all nine kinds dealt on day 1.

## GATES
THE ROAD AND THE LINE (new, gates/the_road_and_the_line_gate.js) 5/0: R1 the data; R2 planned at their own towns on the demo (the tolls
on paved road 4 to 7 blocks apart; the lines through two other towns: Mob and Reds, Colorful and Mob, Church and Reds), each posted at
its own town in its first four windows but the two three-skull jobs at a fortress (they wait for 1,050 FOLLOWERS, rule 453); R3 THE ROAD
start to end (taken at the Trades, two fights on the road, back, paid 90 with his clout); R4 THE LINE start to end (taken at the
Volunteers, the Mob then the Reds, an hour or more at each gate on the clock, back, paid 38); R5 the coyotes read 0.93 to 0.99 for a new
crew on day 1, nothing threw.
THE KINDS HE MEETS 7/0 (K6 on the demo: all nine on day 1); A JOB HAS ONE DOOR 4/0; THE BOARDS ALWAYS HAVE WORK 24/0; THE NEW KINDS
6/0 (N4's text check moved to the turn-taking line; its plant still bites); THE TOWN'S BOOK 10/0; EVERY FOE AGREES 4/0; pay --check.
One-kind boards: 1 of 575 board-days (the Caravans' own, the caravan house, on day 21).

## NEXT
493(c) the company's next goal on the phone, a face says it; GAP 3 draw him out (with BESTIARY 4's champions), GAP 4 the dirty work
(with FACTIONS and WORLD 16's caravans).

[bb Battle Brothers' patrol is a walk you are paid to be seen on; ours makes you stand at the gate long enough to be seen]
[analog horror: the toll crew's fire is still warm when you get there, and their tally is cut into the guardrail]
