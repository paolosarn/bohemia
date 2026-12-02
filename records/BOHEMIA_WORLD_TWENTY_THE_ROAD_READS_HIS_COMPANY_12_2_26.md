# THE ROAD READS HIS COMPANY (WORLD 20, 12/2/26, round two)

Rule 502's road side (Paolo 11/30: 'It seems like you don't give a fuck about my company's power level every time'), WORLD 16's and
WORLD 18's NEXT: 'the road's events for a strong company'.

## 1. Measured first

The road director (slices/bohemia_road_events.js, CONTENT's) picks a row by ground, hour, flags, the day and what he carries
(needs.men, needs.bats). Nothing read how strong his company is: twelve killers of level 10 met the same road as three recruits.
BESTIARY 6's one line (engine/bohemia_band_stands.js, read through the map's partyMath('roaming')) is the game's one read of his
company: recruits 1.62 men on the demo, five level 5 men 4.5, twelve level 10 men 12.52.

Battle Brothers first (rule 499(h)): a weaker party avoids a stronger one, 'running mindless into a fight you will die in is quite
counter-intuitive... make it avoid stronger parties' (bb_all/0626_Developer Posts.txt L528), and the map shows the weaker party
going; a company with a name draws volunteers and challengers.

## 2. Built

- **needs.company {stands: N} | {under: N}** (slices/bohemia_road_more.js, WORLD's other side of the road's one seam): the row is a
  candidate when his line reads N men or more (under N); its words get {company_men} ('twelve', a mouth says the word). The line is
  read from partyMath, never typed here.
- **fx.scatter {n}**: the band that saw him gets off the road. slices/bohemia_map_traffic.js `leave`: n of them a block and a half
  up his road walk off the way he faces, over ten beats, fading in the last two, gone; the roads' own life, in the depth of the city.
- **The seam** (slices/bohemia_road_events.js, CONTENT's file, four words): n.company in the context needs, fx.scatter handed to
  the road's more, the chip 'THEY LEAVE'.
- **Four rows** (records/target/BOHEMIA_ROAD_EVENTS.json, lane WORLD 20, draft):
  - THE TOLL STEPS ASIDE (4 or more): a man at a barricade counts the crew and walks his four off the road;
  - THE KID WHO WANTS IN (3 or more, by day): a kid wants to carry for a crew with a name (a man for a night of food);
  - THE PIT FIGHTER (6 or more): he and his brother against your best, for a story;
  - THE BEND CLEARS (8 or more): a scout on an overpass calls the men on the bend off; five walk out into the scrub, or go take it.
  No Spanish (from 11/10 no new Spanglish line), no batteries typed (ECONOMY's table), each has a way to say no or a fight.
- **gates/the_road_reads_his_company_gate.js** (new, in the suite) 7/0.
- **gates/the_road_knows_his_place_gate.js** (WORLD 14's) K3 re-aimed: the seam's patterns accept the one new need and consequence.
- **tools/bohemia_world_twenty_the_road_reads_his_company_picture.js**: the VOTE picture.
- **banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json**: twelve level 10 men kept the crew screen's way (made by
  tools/bohemia_eyes_five_killers.js --company-out), test material.

## 3. Measured after (the gate, the demo upright, day 20; the real director's own step, a fresh road each pick)

| company | line (men) | picks | the four met |
|---|---|---|---|
| the recruits the demo starts with | 1.62 | 80 | 0 |
| planted: the four without their need | 1.62 | 200 | 14 |
| twelve killers of level 10 | 12.52 | 200 | 18 (all four) |

The toll card fired: the man's face, 'There's twelve of you, all carrying'; a real tap on 'Let them go.': the card gone, no fight,
the batteries the same, four men walking off the road on the glass for about five seconds.

## 4. Not done, named

- The roaming parties on the map still do not step away from a far stronger company on their own (engine/bohemia_parties.js,
  FACTIONS'): Battle Brothers' AI does. The road's scatter is an event's; the chase's scatter is BESTIARY 6's (the band stands still,
  his man says THEY RAN).
- SOUNDS: nothing plays as the band walks off.
- CONTENT may want more rows on the line (a noble's man offering a contract on the road at 12 or more, a band that offers to join).

[bb] the weaker party leaves the stronger one, and you see it go.
[analog horror] four men walking off the freeway into the dark between the towers, and none of them turns his back on you.
