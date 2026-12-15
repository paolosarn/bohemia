# HARVEST THREE: NO FLAT CAP. THE TAKE IS THE HOURS, THE HEAT AND THE ROOM (12/15/26)

Ask row 1218, a bug of VAMILY rule 655 with (b)(c)(e)(f); builds on rules 648 (the harvest), 654 (the kit), 646 (nothing saved before
the map) and 388 (the dead men). Lane HARVEST THREE. TAB: RUN (any fight where men or beasts died: the end screen's HARVEST).
BUILD 12/15zd - TEN MEN GIVE TEN MENS MEAT.

## His words

'how come i can harvest some people but not all'

## Measured before (main 90cc4c549, his late save, a road fight against ten men, won, the phone upright)

- HARVEST said '2 H 20'. The tape asked 'And them?'; THEM TOO put THREE sacks of 40 kg in the bag: 120 kg of the ten men's 245.
- The rest went nowhere and nothing said so: the strip read '2 H 20 nobody talks about. 3 sacks in the bag.'; the tarp on the map was
  taken off whole once three sacks were in (slices/bohemia_carcass.js harvestTake: `out.sacks < cutsOf(gp)`, cutsOf capped at 3).
- The cause in the data: carcass.json people.stash.most = 3 (engine/bohemia_harvest.js peopleGoods) and meat_stash.most = 3 for a beast
  (beastGoods; the harvest overrode it with work.most_cuts = 60, a flat 60 that a mammoth's meat passes).
- A SECOND CAUSE, FOUND ON THE WAY (a probe: seven sacks and a cut in the bag before a fight, a knife beside them): after the fight the
  knife was there and all eight pieces of meat were gone, the map's carcass counting 'spoiled: 8'. The end screen marks a piece he just
  took as new with `it.fresh = true` and on LEAVE deletes `fresh` from everything in the bag; a cut or a sack keeps its MINUTES TO SPOIL
  in the same field (bohemia_carcass.js cutItem). So the map's next hour read nought and threw every cut and sack he carried in the
  ditch. Harvest ten men, fight again, the sacks are gone: the same question from him, a second way.
- What gives no meat, by design and kept (carcass.json people.no_meat): the kids, the machines (the mechanic's robots, the Old Order's
  suits), the battery man (battery acid for blood), a ghost. Nothing said why.

## The numbers (rule 556: the research is HARVEST TWO's, records/BOHEMIA_HARVEST_TWO_THE_KIT_AND_THE_HOURS_12_15_26.md; one new number)

- A dead man is worked like a carcass of his weight (70 kg, carcass.json people.kg_a_man): one practised man 5.56 x 70^0.68, about 1 h 40
  for the whole body into sacks; two at most on one body (work.cap); the crew splits over the bodies, the best hands first; a man who will
  not touch them (rule 388's refusers) keeps watch. Each body more is more hours: twelve men on one body 80 min, five 3 h 25, ten 6 h.
- The meat a man gives: 70 kg x 0.35 = 24.5 kg (BESTIARY TEN's muscle share). Ten men 245 kg, in sacks of about the sack's 40 kg, every
  kilo in one: seven sacks of 35 kg (cutsFor: as many bags as the meat needs, never a 'most'). A bison the same: 520 kg, 13 cuts.
- THE SPOIL CLOCK (new, harvest.json work.spoil.open_h = 4): a body or a kill that lies UNOPENED in the day's heat longer than four
  hours has turned before the knives reach it; at night four over keep.night_loss (0.35), about 11 h. Sources: Clemson HGIC 3517 (a deer
  above 50 F air refrigerated within 3 to 4 hours); USDA (perishable food above 90 F unsafe after one hour); Idaho Fish and Game (big
  muscles go bone sour within hours in warm weather); Penn State Extension (field dress within the hour). Four is the outside of
  Clemson's window for a carcass the crew has not yet opened. The schedule (engine/bohemia_harvest.js schedule) drops a job nobody has
  started by then (j.turned) and the men go where the work still pays.
- So the take is set ONLY by the hours (more bodies, more hours, and the heat caps what the hands can reach), the heat and the bag's
  room. Measured: ten men by twelve of his with a butcher, a hunter and a roll, at night: all ten, 245 kg, 7 sacks, 5.6 h. His late save
  (12 men, the Church start, four refuse): all ten, 5 h 35. One man alone by day: one body (6.4 h for a green man with his own knife),
  nine turn. Three men: five of ten.

## What is built (BUILD 12/15zc)

1. NO FLAT CAP (engine/bohemia_harvest.js __NO_FLAT_CAP__, carcass.json, harvest.json): meat_stash.most, people.stash.most and
   work.most_cuts are gone from the data and the code (a '_no_most' note says why where they stood); cutsFor makes the bags.
2. THE DEAD MEN ON THE SAME HOURS (work() covers the beasts and THEM in one schedule; HARVEST TWO's NEXT (2) done): people_each (a flat
   40 min a man) is gone.
3. HARVEST SAYS IT BEFORE HE COMMITS (rule 655(e)): under the word, the hours, what died ('10 BODIES', '2 BEASTS · 4 BODIES'), the kilos
   he would take ('245 KG') and what fits ('ALL FITS', '3 OF 7 FIT', 'BAG FULL'), each its own short line that wraps, never cut (law 18).
4. THE CARD FOR EVERY HARVEST (it opened only for beasts): the quiet ask (rule 648(d)) moved onto the card, before the hours are spent:
   his man's face says 'And them?', THEM TOO / LEAVE THEM, FEWER / MORE, '10 OF 10 · 245 KG', the sacks, what the sun gets first ('THE
   SUN GETS 1 FIRST. MORE HANDS, OR WAIT FOR NIGHT.'), '4 WON'T TOUCH THEM. THEY KEEP WATCH.'. Men alone: THEM TOO is the default (he
   pressed HARVEST over men alone); with beasts: LEAVE THEM, his to add. The tape plays his answer after the beasts (hvAnswer).
5. WHAT IS LEFT IS SAID IN ONE LINE, FROM A MOUTH (rule 655(f)): on the card's own face strip and on the end strip: 'We leave 6 of them.
   No room in the cart.', 'We leave 1 of them. They turned before the knives got to them.', 'We leave 2 of them. Your call.', '2 cuts stay
   on the kill. No room in the cart.'. MAKE ROOM stands when the bag is short.
6. NOTHING LEFT GOES NOWHERE (bohemia_carcass.js harvestTake): the bodies he left (no room, or his call) stay under the tarp on the map
   with their kilos (six left, 147 kg) for a tap later; a sack the map has no room for goes back on the tarp; only the bodies the heat
   turned and what a crew walked off with are gone, and both are said. Each sack keeps what the harvest made it keep.
7. NO MEAT, WHY? (carcass.json people.no_meat_why; harvest.json words why_*): the card counts the bodies that give nothing; WHY? makes his
   man say it, once a press, plain: 'Kids. We don't touch kids. Nobody does.' 'Metal and wire. Nothing on them to eat.' 'Battery acid for
   blood. It'd kill whoever ate it.' 'There's nothing there to cut, jefe.' Never a lecture, never gore.
8. THE NEW MARK NEVER EATS THE MEAT'S CLOCK (slices/BOHEMIA_SPOILS_SCREEN.html markNew): the end screen's new-loot mark leaves a number in
   'fresh' alone (LEAVE, LOOT ALL, a take, OPTIMIZE and its undo). Measured after: seven sacks and a cut through a fight, each 1500 -> 1440
   minutes (the fight's hour), nothing spoiled.
9. THE MAP'S ONE TAP (rule 522(a), WORLD 27's): every cut that fits goes in, the data's hour A CUT (meat_stash.butcher_mins), so a bigger
   kill is more hours; '{hrs} hours with the knives...' when it is more than one.
10. The money table and its gate (tools/bohemia_economy_two_the_battery_table.js, records/target/bb/battery_table.json,
    gates/prices_swing_hard_gate.js S10) said a bison is three cuts; it is every cut its meat makes: 13, 1,287 at the Mob's stew pot.
    The leg now holds one cut (99) under the board's top job (300) and prints the whole bison. ROUTED: how much meat one town buys in a
    day is ECONOMY's to rule (the real limit on a whole bison's worth, not a cap).

Checked from his late save (tools/bohemia_harvest_three_many_dead_eyes.js) on the phone upright 390 x 844, sideways 844 x 390 and the
1920 x 1080 laptop: ten men (all ten, 245 kg, 7 sacks, the clock 60 + 335 min); eight men, a kid and a machine (seven of eight, one
turned, WHY? said); a bag with room for three ('We leave 6 of them. No room in the cart.', three sacks in, six under the tarp). Sideways
the card's rows scroll inside it and START stays on the glass; upright START and NOT NOW are pinned to the card's foot.

## The gate

gates/the_take_is_the_hours_the_heat_and_the_room_gate.js, THE TAKE IS THE HOURS THE HEAT AND THE ROOM: N1 to N10 and R (its head).
13 passed, 0 failed. PLANTED, each red on its own leg: cap (N3), data (N1), flat (N4), silent (N5), why (N6), tarp (N9), leave (N10).
Re-aimed and green: THE HARVEST 9/0 (H5: the ask on the card), THE KIT AND THE HOURS 10/0, THE KILL GOES IN THE STASH 14/0 with its
plants (K2: an hour a cut), PRICES SWING HARD 13/0 (S10), THE COOK AT CAMP 10/0, THE MEAT GOES FIRST 5/0, LOOT ALL STAYS PUT 16/0, THE
HARVEST IS HEARD 7/0 (alone; under three browsers at once its beat leg read 338 ms off once). RED ON MAIN TOO, NOT THIS LANE'S (run on a
clean main checkout, the same leg red): THE SPOILS 'LOOT ALL (a real tap)' 27/1, OPTIMIZE LOOT S1 (the button 0 x 0).

## Still owed

- ECONOMY: a town's appetite a day (a whole bison is now 1,287 at one stew pot).
- The map's kill and tarp keep 48 h (carcass.json keep_h) whatever the heat; the harvest's spoil clock is four hours unopened. The map's
  rule is WORLD's; the two should agree.
- The map's one tap costs an hour a cut, not the harvest's own hours (the engine is not on the map's page).
- hide.most (three rolls a kill at most) is a cap on hides, not meat; BESTIARY's, left as it is.
