# CREW THREE: ANY HALL SENDS FOR HIM (12/16/26)

VAMILY rule 670(g), ask row 1320. Built on CREW TWO's THE SHELTER LINE (BUILD 12/16q, rule 670(c)(f)).

Paolo 12/16, on getting his let-go men back from the nearest town's shelter line: 'At any settlement i dont remember the settlement
i kicked them nearby idk'.

## s1 What was there (measured)

- A man let go walked to the shelter line of the town nearest the company (startTownPick at the moment of the let-go) and only THAT
  town's hall listed him (engine BohemiaShelter.here(town)). Every other hall said nothing about him. Paolo did not know which town
  was nearest when he let his men go, so he could not find them: the man was there, the door to him was in one town of fourteen.
- The town was written as its code key in the line that told him where the man went: 'He walks to the shelter at Church' (the
  outfit's key, the same word the map plate draws in capitals). The feed's 'left the line at Church' the same.
- His two veterans the old highlight fault let go (rule 670(b)) are claimed by the first town with a hall he opens after 12/16q; from
  then they too were only in that one town's hall.

## s2 What is built

- ENGINE (engine/bohemia_shelter_line.js): `all(day, town)` lists EVERY man still waiting in any town's line, the same row as
  here() plus `town` (whose line he stands in) and `here` (that town is this one); this town's men first, then the man closest to
  leaving. `takeBack(name, day, from)` works from any hall: the same price (first_night + per_night a night, the file's numbers), the
  same record laid back on; a man from another town's line is `far` and the keeper's line says where word went. `townSay(key, how)`:
  a town's key as he reads it, through CUSTOM ONE's one namer (BohemiaHome.sayFaction): 'up' is the map plate's own word (CHURCH,
  CARTEL), 'the' inside a sentence ('the Church'); his own place by his company's name, never 'Custom'.
- THE HALL (slices/BOHEMIA_SETTLEMENT_SCREEN.html __ANY_HALL_SENDS_FOR_HIM__): AT THE SHELTER lists every waiting man, each card:
  his face, his name, `LEVEL 9 · 3 NIGHTS · CHURCH` (HERE for this town's own line), what he owes and how much thinner he is, TAKE BACK
  with the price. The picture's line by the hall is still this town's men only: a man waits where he waits. TAKE BACK from another
  town's hall: the purse pays the same, the man is back whole, the keeper says it from his mouth: 'I sent word to the Church. LUIS
  ORTEGA is back with you. You paid the shelter 8 batteries.'
- THE LET-GO LINE (slices/BOHEMIA_ROSTER_SCREEN.html): 'He walks to the shelter at the Church. Any town's hall can send for him.'
- WORDS (records/target/bb/shelter_line.json, draft:true): sub carries {town}; where_here 'HERE'; nights 'FIRST NIGHT', 'ONE NIGHT',
  '{n} NIGHTS' (the head already says AT THE SHELTER, so the nights no longer repeat it); back_far, back_far_paid; walks_to and
  walks_off say any hall can send for him. The nights, the 10-night limit and the prices are unchanged.
- Battle Brothers first: a dismissed brother is gone for good, so there is nothing to copy; this is ours, on the hall's own sheet,
  where the men looking for work already are.

## s3 His two veterans

Claimed by the first hall he opens (as before), then listed in every hall, fresh and free, with the town that claimed them; TAKE
BACK from any hall brings them back for nothing (gate legs A4, L2, L5). If they were never claimed (he has not opened a town with a
hall since 12/16q), the first hall he opens claims them and lists them HERE.

## s4 Seen (his late save, day 52 then 55, 44,000 batteries; a man let go near the Church, the hall opened in the Mob)

Pictures records/target/crew_three/ on the phone upright (390x844), on its side (844x390) and the 1920x1080 laptop:
- every waiting man listed in the Mob's hall: MIGUEL SOTO (unclaimed fault man, joined the Mob's line: HERE), LUIS ORTEGA (LEVEL 9,
  3 NIGHTS, CHURCH, owes 8, thinner -3/-3), TOMAS REYES (fault man claimed by the Church: CHURCH, owes nobody);
- TAKE BACK on LUIS ORTEGA: 44,000 -> 43,992, the keeper's line names the Church and the 8.
- Found and fixed on the way: on the upright phone the card's level line, inline after the name, broke mid-line and a line started
  with its separator dot ('· HERE' alone); gluing the dot left lopsided gaps and split FIRST / NIGHT, so the line now sits on its own
  line under his name: it fits whole on the upright phone (LEVEL 10 · FIRST NIGHT · VOLUNTEERS, the longest, about 217 of 227 px)
  and still wraps if a translation runs 40 percent longer.
- Pictures (records/target/crew_three/): upright, sideways and laptop, the Mob's hall listing all three; upright and laptop after
  TAKE BACK (44,000 -> 43,992, the keeper's line).
- Found, NOT mine, left as it is: in the Mob, Wendell's quest-line mouth card comes up over the hall as he walks in (QUEST LINES'
  'WENDELL'S LINKS, ON THE STEW ROW'); it answers only a finger lifted past its first beat (its guard), so the gate answers it the
  way a player does before going to the hall.

## s5 The gate

gates/any_hall_sends_for_him_gate.js, ANY HALL SENDS FOR HIM in the hall's table. Headless A1 to A5 and the engine plant A6 (all()
swapped for here(): A1 red). Live on the three glasses, every press a finger: L1 let go on the crew screen, L2 a different town's hall
lists him with the first town's name, his level, 3 NIGHTS and 2 + 2 x 3, L3 TAKE BACK takes exactly that and the keeper names the
town, L4 back whole less three nights, L5 the fault's veteran back for nothing, L6 nothing thrown. Planted: __PLANT_HALL_HERE_ONLY
(L2 red), __PLANT_SHELTER_FREE (L3 red), __PLANT_SHELTER_NO_RECORD (L4 red). CREW TWO's THE SHELTER LINE: its L1 and H5 read the
town through the namer now ('at the Church').

## s6 The phone (rule 668)

Nothing per frame: the list is read only when the hall's sheet is built (once a beat and a half at most, like here()); the picture's
line by the hall is unchanged. No map or fight code touched.
