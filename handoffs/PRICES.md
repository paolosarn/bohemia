# PRICES -- the handoff block (written only by PRICES; newest on top)
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes). VAMILY rule 628. RESEARCH ONLY:
# nothing in the game changes from this lane; TUNING owns every number when it moves.

PRICES ONE (session_01GKDyutzwPXzgTa413T6nVC): 12/13 LATEST -- [every price] (VAMILY rule 628, ask row 1103; Paolo 12/12: 'compare the
price of everything in Battle Brothers to their currency compared to ours... It doesn't make us feel like we're scrounging and scavenging
and scrounging just to survive... when we start implementing some shit when it comes to prices across everything, then it will be similar
to that shit'). RESEARCH, DONE. Nothing in the game changed; no BUILD stamp.
Record: records/BOHEMIA_PRICES_ONE_EVERY_PRICE_SIDE_BY_SIDE_12_13_26.md.

WHAT IS ON MAIN:
- records/target/bb/price_compare.json: 796 rows, every Battle Brothers price the repo's wiki copy holds (126 weapons, 78 body armour,
  87 helmets, 19 shields, 17 provisions, medicine, tools, ammo, 12 trade goods, 4 dogs and dog armour, 18 followers, the hall's hire
  formula, 77 backgrounds' wages at level 1 and 11, contracts by skulls and fame, 15 origins' start purses, tavern, temple, training,
  harbor, sell-back, the daily cost of 6, 12 and 20 men), plus ARMORY's own 185 pieces against their twins; each with its crowns and
  page, the ten-to-one target, OUR LIVE number (derived from the game's own files and arithmetic, never typed) and the gap. And the
  scrounge curve: Battle Brothers' first 20 days (a model from its own rates) beside ours (MEASURED by playing the demo).
- tools/bohemia_prices_one_price_compare.js writes it (node it after any price change); tools/bohemia_prices_one_the_scrounge_walk.js
  plays the demo 20 game days the careful way (records/target/prices_one_12_13/scrounge_walk.json; two more runs kept beside it).
- gates/every_price_side_by_side_gate.js, in the suite as EVERY PRICE SIDE BY SIDE: REPORTS every live price off its target by more
  than 25% and every price that moved; NEVER FAILS (rule 628(c)). On this commit: 796 rows, 48 off target, 0 moved.

THE FINDINGS (the record's sections 1 to 3):
- The things are Battle Brothers' at ten to one, almost to the battery: weapons, armour, shields, medicine, tape, trade goods, followers,
  start purses, temple, training (0 gap on every shelf piece but ARMORY's real-dollar guns and the shotgun family, both written down).
- The money coming in is not: a job pays about twice Battle Brothers' contract (get-it-back 57/101/143 against 35/54/79), fame x2.7 at the top
  (Battle Brothers' own since ENDGAME ONE this round; x1 at the start against x1.35), FULL SHELVES x1.5 on every job by default against Battle Brothers' x1.0; and the walk did 1.85 jobs a day against its
  four days for one.
- THE SCROUNGE CURVE, MEASURED (the demo, BUILD 12/13x, 20 nights, 45 real minutes, every fight won): 290 to 7,393 batteries for three
  men (37 jobs, 171 a job in the middle, 1.85 jobs a day, 382 a day in, 27 out); Battle Brothers' same company (a model from its rates)
  2,900 to 4,041 crowns, 404 at ten to one: 18.3 times; less a real fight's wear (16 a fight, 65 fights) still 15.7 times. Ours could
  buy the shop's dearest armour for every man from day 5. Dearer than Battle Brothers: food as bought 6.3 a man's night (bread 0.52),
  rent 244, fame at the start x1 (x1.35); loot 0 (unsettled: the walk or the game). The same walk on the old fame line (12/13k): 7,882.
- Battle Brothers' four scrounge rules: the bill never stops and a job takes days (ours HALF), loot sells for a sixth and supplies never
  sell back (ours HALF: the stall buys supplies at half, rule 242), every fight costs you to keep what you have (ours YES), the pay is
  small against the bill (ours NO).

ROUTED (record s4): TUNING the six levers in order (jobs a day against pay a job; FULL SHELVES x1.5; CLOUT's start x1 against x1.35, the top already matched; the stall buying
supplies at half; the founders' free wage; the hall at four fifths); ECONOMY the three whips (no reason written); ARMORY/BESTIARY the
Warhound and the two dog armours (no twin).

NOT REACHED, SAID: fandom and Steam are refused by this box's network (403 at the proxy), so every number is the repo's wiki copy plus
search excerpts; contract type values other than Return Item 400 are in Battle Brothers' scripts, not here; Battle Brothers' curve is a
model, not a played save; our walk forces every fight to a win, so it has no loot and no wear (the wear is subtracted beside it).

GATES: EVERY PRICE SIDE BY SIDE (new, report only), HANDOFF 10/0. Red on clean main and not mine: THE BATTERY IS REAL T2/T3 (a place the
table names is not on disk), GATE REGISTRY (60 orphans, mine registered), BUILD SIZE. Full suite unmeasured since the suite line.
NEXT IF REOPENED: his word on the levers (TUNING's to build); then the walk again on the changed numbers, and the gate's R2 list shrinks.
[bb prices: Battle Brothers' catalogue is ours already, at ten to one; what makes it scrounge is not a price on a shelf, it is that a
contract takes four days of the bill and loot sells for a sixth]
[analog horror: a company that is never short is a company with nothing to lose; the dread is the night the wagon is empty]
