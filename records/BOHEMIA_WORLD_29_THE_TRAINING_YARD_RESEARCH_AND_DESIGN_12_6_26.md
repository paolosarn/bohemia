# WORLD 29: THE TRAINING YARD, RESEARCHED BEFORE IT IS BUILT (12/6/26)

VAMILY rule 556 (research how awesome it can be first), for rule 546 (Paolo 12/6, his screenshot of RAUL BARAJAS, AT THE YARD:
'this guy didn't even have a building. I accidentally clicked him. I didn't even know this was in the game... you can only do it by
person. So you click the person, and then you have 3 options... I like the Battle Brothers option for the next 5 fights... just 5
fights... That's the only option you get') and rule 545's law inside the towns (a tap does one real thing, and the thing is where it
looks like it is). Lane: WORLD TWENTY-NINE (the towns). This page is written before the first build commit and cited by it.

## 1. WHAT WE SHIPPED, MEASURED (WORLD 26, BUILD 12/5k)
- The sheet listed THREE lessons first (ONE BOUT +50% next fight, THE COURSE +35% next 3, THE LONG DRILL +20% next 5), then the men.
  A man's price followed whichever lesson was lit. He has to read a menu before he can think about a man: backwards from Battle Brothers.
- THE YARD IS NOT A BUILDING. COOK EIGHT and COOK NINE drew it as an open pen: a sand square in a post-and-rail fence, tyre dummies,
  two paper targets, a pull-up frame (records/target/cook_town_screens/cook8/spots.json: Caravans, the Mob and the Network 6.4 x 4.0 m
  side on, the Cartel and the Remnants 4.6 x 3.2; upright, the four forts a 3.3 x 2.4 m 'training corner' between the phone's corners).
  No walls, no roof, its only sign a 0.8 m target on a 2.15 m post. Seen from his phone it is furniture in the square.
- THE KEEPER STANDS IN THE STREET. folkMake puts every keeper on the ground nearest his door (townDoor). The pen's door is its front
  rail's middle, in the open square, and the crowd knot and the walkers pass there. Raul Barajas reads as one more man in the crowd, so a
  tap on 'a man' opened a shop he never knew existed. That is the bug Paolo met, and it breaks rule 545: the tap did a real thing, but
  the thing was not where it looked like it was.

## 2. BATTLE BROTHERS FIRST (rule 499(h))
- THE TRAINING HALL is one of the settlement's buildings, drawn in the town's panorama and clicked like the others (the wiki's
  Building_07.png; reference/library/grok/wiki/CORE_WIKITEXT.md 'Training Hall'). It stands only in large places (97% of large forts;
  records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md), so finding one is a reason to travel (rule 503).
- THE FLOW, as he described it and as the game's dialog lays it out: the roster on the left, you click ONE brother, and his lessons
  show with HIS prices; you pay; the brother then carries a status effect showing the bonus and the battles left. One training bonus at
  a time per man.
- THE LESSONS: Sparring Fight +50% next battle, Veteran's Lessons +35% next 3, Rigorous Schooling +20% next 5 (the wiki's table).
  The price grows straight with the man's level: Veteran's Lessons 253 crowns at level 1, 1106 at level 10. The wiki gives no price for
  Rigorous Schooling; ours stays priced by the learning it adds against Veteran's Lessons (5 x 20% = 100% of a fight's learning against
  3 x 35% = 105%: 0.952 of the course), the one table in records/target/bb/training_hall.json. Battle Brothers' own number is a Grok ask
  (the town_training_dialog script), already routed by WORLD 26.
- WHAT PLAYERS SAY: the hall is 'too expensive' early, when the crowns are wages and gear; it pays for itself on the men who will live:
  'three future killers lvl 6, 7 and 8 I can and probably will send to the training hall again' (Steam discussions, below). So the choice
  that matters is WHICH MAN, never which lesson. That is exactly his ruling: one lesson, and the thinking goes into the man.
  Sources: https://steamcommunity.com/app/365360/discussions/0/2579854400741884673 ,
  https://steamcommunity.com/app/365360/discussions/0/575994948960164271 (searched 12/6; no page gave Rigorous Schooling's crowns).

## 3. THE REAL WORLD (realism first)
- Las Vegas trains fighters in small, plain buildings, never in the open: the old boxing gyms off the Strip (Johnny Tocco's Ringside Gym
  downtown, a one-room hall with heavy bags and a ring), the boxing clubs in strip-mall units. A gym is a door you walk into.
- After a collapse the cheapest sound building is a steel shipping container: Las Vegas already built a whole shopping street out of them
  (the Downtown Container Park on Fremont Street), and container gyms are a real kit (a 20-foot box, one side cut open, bags on the roof
  beam). Rule 510(g) asks for salvaged tech in what is drawn; a container gym is that, and it is a building he can see in one look.
- A trainer charges by how far along the man is (a beginner's course and a pro's camp are not the same money), as Battle Brothers does.

## 4. WHAT MADE BAD VERSIONS BAD
- A menu of lessons before the man (ours, 12/5): the decision he cares about came second.
- A shop with no building (ours, 12/5): he did not know it existed, and found it by accident.
- A keeper in the crowd (ours): a tap on 'a man' opened a shop. In Battle Brothers nobody in the street sells you anything; the
  building does.

## 5. THE COOKED DESIGN (what he sees, hears and does)
1. He walks into the Mob, the Cartel, the Network, the Remnants or Caravans (the five towns whose yard is drawn, in the games they roll a
   training hall). In the square he sees THE YARD as a building: a converted steel container gym, one long side opened under a
   half-raised roll-up shutter, a heavy bag hanging inside, a board on its roof with the man-shaped target (the yard's sign, COOK EIGHT's
   shape), the target's red bullseye lit at night; side on, the fenced drill ground with its tyre dummies and the dummy with a television
   for a head in front of it. Upright (his phone), where only a corner fits, the container alone, its doors open.
2. Its keeper stands IN its open door, apart from the crowd: nobody else stands within an arm of that door, and he is never moved into
   the street. A tap on the building or on him opens the yard. A tap on anybody else never opens a shop.
3. The sheet opens on the keeper's face: 'Pick a man. My veterans drill him, and his next five fights each teach him a fifth more.'
   Under it, his company, one row each: the man's name, LEVEL n and his price in batteries; a man already drilling reads
   'DRILLING, 3 FIGHTS TO GO' and cannot be picked.
4. TAP 1, THE MAN: his row lights, and right under it ONE row appears: 'THE LONG DRILL · +20% XP · NEXT 5 FIGHTS', his price on the
   right. The keeper says it with that man's name and level. Nothing is paid.
5. TAP 2, THE LESSON: paid. The batteries go, the equip sound plays, the keeper says 'Paid. Raul's next 5 fights count for more.', and
   Raul's row now reads DRILLING, 5 FIGHTS TO GO. Short of batteries: the keeper says the price and what he has; nothing is paid.
6. After each of Raul's next five fights the crew screen's count gives him +20% experience (engine/bohemia_home.js trained, unchanged).
7. ONE LESSON ONLY: the one-fight and three-fight lessons are gone from the data and the screen.

## 6. WHAT THIS ROUND BUILDS, AND HOW (rule 495)
- The lesson: records/target/bb/training_hall.json keeps ONE lesson (THE LONG DRILL, 1.2, 5 fights, 0.952 of the course), the words
  for the man-first flow; slices/bohemia_town_yard.js lists the men first and gives the one lesson under the picked man. Gate
  THE YARD IS A BUILDING (new) and THE KENNEL AND THE YARD OPEN S3 and A2 re-aimed to rule 546, reasons in their comments.
- The building: at the source, in COOK EIGHT's yard builder (tools/bohemia_cook8_the_shops_read_12_4_26.py yard(): the container gym
  added at the back of the pen, its roof sign; upright, the container alone), the five towns re-rendered by its own pipeline, the
  dead-sign patches re-made by WORLD 26's tool, measured against every walk check. If the box cannot render the five towns this round
  (a full town render is long on this box, the Cartel's 11.7 GB), the building ships in the round it finishes, and THIS round the screen
  still keeps the rule: the keeper stands in the yard's own ground, the crowd keeps off its door, the sign is the yard's.
- Rule 545 inside the towns: every keeper stands at his own door (measured for every town and shape); a tap on a crowd man never opens a
  shop; a shop's tap box is its drawn place.

## 7. ROUTED
- HOME BASE: his own place's TRAINING YARD (records/target/bb/home_base.json places.yard) is still Veteran's Lessons, +35% next 3.
  Paolo's 'That's the only option you get' reads for his place too: 1.2 and 5, and home_base_gate D17's 'left === 3' with it.
- GROK: Battle Brothers' own price for Rigorous Schooling (the town_training_dialog script).

[bb Battle Brothers' training hall is a building in its large towns; you click one brother and pay for his lesson by his level; he
carries the bonus for his next battles.]
[analog horror: inside the container the heavy bag still swings a little when nobody is there; the dummy's dead television shows snow.]

## 8. AS BUILT (written after the builds, against the design above)
- BUILD 12/6zzp (2965439d4), THE YARD: ONE LESSON, BY THE MAN. As designed in s5 steps 3 to 7, with one change from the page: rule 547
  (Paolo 12/6, the same hour: 'one way to pick your men, everywhere', and UI ELEVEN's picker landed while this was built) makes the
  man's list UI ELEVEN's one picker (the crew screen's face cells, IN and OUT) instead of the shop rows the page drew; tap 1 is a
  man's cell, tap 2 the button under the rows that reads THE LONG DRILL and his price. The keeper's words speak of any of his
  people (rule 203's women: 'Desi's next five fights'). Measured in the live demo, both sizes (the VOTE card): Desi at level 1 in
  the Remnants, 30 batteries (1.25 the town).
- KEEPERS APART: the fortress gun shop's man and the barber's stood on one spot (the shared door), all five, both shapes; now one
  body apart along the front (phone 102 px, laptop 59 px; 31 points apart is EYES' rule 150 floor).
- THE CONTAINER GYM: built in COOK EIGHT's yard() as s5 step 1 says. Seen on the quick and full renders: the roof reads pale (the
  sun takes a rust roof to the concrete roofs' white; the walls and the frame keep the red), the heavy bag first hung too deep
  (the roof hid it) and was moved to just inside the opening; at night the bullseye glows red and the TV dummy shows snow.
- THE SHUT BARBER UPSTAIRS (rule 545, WORLD 26's NEXT (2)): found while measuring the yard. The fortress barber shut over an open gun
  shop brought its shutter and dead sign down on the GUN SHOP's door (one street door), so the open gun shop read shut. Now no
  shutter there; its own board is switched off and wears the red X, from the board's exact box (COOK EIGHT's dress() now writes
  every wall sign's box at render time, records/target/cook_town_screens/cook8/signs.json; finding the board by its bone on the
  picture was tried first and missed half the shapes). The dead-signs tool also gives a front piece inside COOK's own
  'front_<shop>' outline to that shop (the barber's pole had gone with the gun shop).
- NO BARE GROUND IS A DOOR (rule 545 with rule 86): the BUILD spot on somebody else's ground opened a sheet that said 'not our
  ground' and nothing else; it is no door there now.
- THE FIVE TOWNS: the Network and the Remnants (BUILD 12/6zzzg), Caravans (12/6zzzn), the Mob (ARENA THREE's 12/6zzzl re-lay for rule
  548(a) rendered it with this yard; its keeper still stood at the old door until COOK EIGHT's ship() learned that a placed place's door
  follows its box, 12/6zzzn), the Cartel (the last build, rendered alone: it needs most of the box's memory).
- A YARD UNDER ANOTHER PICTURE: until the pit had its own ground the Mob's upright pit covered the yard; the screen gives a covered place
  no door and no keeper (EYES 8 w18: Raul in the crowd by the pit). After 12/6zzzl the Mob's yard keeps its own strip.
- A SHUT SHOP'S ANSWER: with nobody in the street the nearest keeper says where the trade is, and his own shop's sheet does not open.
