# HOME BASE 9 -- THE LEADERS' WEB AT HIS DOOR: AN ENVOY AT HIS GATE, A FEUD THAT REACHES IT (12/6/26): rule 527, rule 556's record

PAOLO 12/6 (rule 527): 'I wanna see them really interact with each other more, like the leaders of settlements interacting with each
other... I want the world to feel like it's interacting with each other too.' 527(a): 'their envoys and caravans walk the map between
them, and he can meet them on the road'; (b) consequences; (c) he hears it. The coordinator's brief: when the web touches his place,
his place hears it: a leader's envoy can come to his door, and a feud can reach it.

## WHAT IS THERE, MEASURED (main 12/6zzg)
- FACTIONS TWO's web (engine/bohemia_leaders.js, slices/bohemia_leaders_live.js): one leader a town with a face and a name; about one
  act a day (trade, envoy, marry, feast, debt of bodies, threaten, feud, make peace, betray); it posts on the phone, a leader says it
  in his town, gossip carries it. HIS PLACE IS LEFT OUT ON PURPOSE (leaders_live towns(): 'mine(n)' filtered): no act ever names it,
  no envoy ever walks to it, a feud next door never touches it.
- WORLD 27 (12/6s): the web's caravans, envoys and patrols walk the map; on the road he can let them pass, ask the news, rob them.
- His standing with each town is the towns' own bar (BohemiaJobKinds.standing / hear, relations.json acts: favor +15, a poor job +5,
  negotiation fail -2.5, an offensive action -20), JOBS 8's road choices already move it.
- A raid on his place exists (A RAID ON YOUR BASE): a crew he sees coming, a fight at his gate on what he built, held or taken. It
  picks the nearest town that is not his friend (BohemiaLivingMap.crewAt), never a reason.

## HOW IT IS DONE WELL
- BATTLE BROTHERS FIRST (rule 499(h)): the noble houses go to war; while they are at war their patrols attack whoever sides with the
  other house; a house that likes you sends you its contracts, one that hates you closes its towns; events stop you on the road with a
  face and two or three choices (a messenger, a bribe from a monk to mend a house's standing, a third house's offer to defect at the
  cost of the two you leave; community records of its events). No home: nobody comes to YOUR door. Ours on top: his place is a
  place in the web, so the web's people come to it.
- THE REAL WORLD, MORBID REALISTIC (rule 526): a homestead between two armed sides is courted and squeezed by both: an envoy asks for
  supplies 'for the road' or for which side the gate is on; neutrality buys a little of both sides' contempt and, often, both sides'
  patience; picking one makes the other an enemy that comes (the Balkan villages of the 1990s between the lines; the cartels'
  'plata o plomo', the offer a household cannot refuse twice). The morbid is in what is asked and what it costs, never gore.
- THE FINDING THAT PROVES THE BRIEF WRONG: a 'feud reaches it' that just takes something from him with no warning is a pop-up
  punishment (the 9/20 law: nothing pops up; the second votes: nothing forced). In both the real world and Battle Brothers the
  feud reaches you BECAUSE OF A CHOICE you made, and you see it coming. So the feud reaches his place only after he picked a side
  (or turned an envoy away twice), and it comes as the raid he already knows: a crew he can see walking, a fight at his gate.

## THE COOKED DESIGN (what he sees, hears and does)
1. ON THE CLOCK, whether he is there or not: when the web acts between towns near his place (14 blocks or nearer), the nearer of the
   two leaders sends a man to his gate the next day; at most one waits at a time; he waits three days.
2. HE HEARS IT: the map's road voice says it once, plainly: 'A man from the Reds is at your gate.'
3. AT HIS PLACE: the man stands at the gate on the camera's footage, beside the plate with his place's name, one of the town's own
   people. A tap on him: his face and his mouth, 'KEN ORTIZ OF THE REDS SENDS ME.' and the ask, one line, then the choices:
   - A FEUD next door (the web's feud): 'The Blues cut our road. Your gate is between us. Whose side is it on?' THE REDS / THE BLUES /
     NOBODY'S. A side: that town +15 (a favor), the other -20 (an offensive act) AND THE FEUD REACHES HIM: the other side's crew sets
     out for his gate (the raid he knows: he sees it coming, he fights it at his gate on what he built, or the world settles it).
     NOBODY'S: both -2.5 (a talk that failed); nobody comes.
   - A FEAST, A TRADE, A DEBT next door: the ask is a thing his place makes: two food for a feast ('somebody's table is short so ours
     is full'), two water for a trade convoy, two tape for a debt paid in mended gear. GIVE: that town +5 (a small job well done) and
     the goods leave his place's supplies. NO: -2.5. Short of it: the button says what he lacks and stays dark.
   - Turned away (he never answers, or NO twice to one town): the man leaves at three days; the second time that town's crew comes.
4. The man walks out of the shot when it is answered; the line on the sheet says what happens next, in a few words.

## THE CHECK (a gate, real taps on the demo, both ways)
W1 engine: a feud between two towns near his place calls a SIDE man from the nearer; a trade calls an ASK man; a town far away calls
nobody; one man at a time; three days and he is gone; a reload walks to the same caller. W2 the answers: a side moves both bars and
marks the other town to come; NOBODY'S moves both a little and marks nobody; GIVE takes the goods; NO twice marks the town. ON THE
DEMO: W3 the man at the gate on the footage, a real tap opens his face, his line and 3 (or 2) choices at 44 px, along the bottom
sideways; W4 a real tap on a side: both bars moved, a crew from the other town walking at his place (the raid's own party), the man
gone from the footage. PLANTED: his place left out of the web again: no man, red.

Sources: Battle Brothers' relations and war rules (records/target/bb/relations.json, leaders.json school, bb_all/1670_Relations);
community records of its events (the monk's bribe, the defection offer); the 1990s Balkan frontline villages and 'plata o plomo'
(the household between two armed sides) as the real world's shape.
