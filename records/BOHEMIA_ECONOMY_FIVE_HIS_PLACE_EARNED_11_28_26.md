# ECONOMY FIVE: HIS PLACE, EARNED, PRICED (11/28/26)

VAMILY rule 497 (Paolo 11/28: 'How are buildings in my settlement unlocked... I definitely don't want it [where] you just have all
buildings unlocked at the very start of the game'), the routine's third job: what his place's earned buildings cost and give, all in
data, the rule 495 way, with HOME BASE 6. DATA ONLY, NOT WIRED: HOME BASE 6 owns the locks and the BUILD list (497(c)(e)) and reads
records/target/bb/home_worth.json. Gate HIS PLACE, EARNED, PRICED (gates/his_place_earned_worth_gate.js) 6/0, H7 reports 0 of 7 wired.

## s1 MEASURED (tools/bohemia_economy_home_worth.js, priced in the one table's units: food 2, tape 1, six rounds 1, a battery 1)

| build | cost (1 battery + tape) | worked, a day | pays back |
|---|---:|---:|---:|
| garden | 2 | 4 | half a day |
| tank | 3 | 4 | 0.8 days |
| shed | 4 | 2 | 2 days |
| pump | 4 | 4 | 1 day |
| solar | 5 | 2 | 2.5 days |
| stall | 3 | 2 | 1.5 days |
| wall, roof, yard, lookout | 3 to 5 | 0 (they do, they don't make) | - |
| forge | 5 | a press: 2 tape (2) for 6 rounds (1) | LOSES 1 every press |

- Every build is open from the first night (rule 497's own measure).
- Every build that makes goods pays for itself inside two and a half days; a worked garden in half a day. With a resident working each
  build, his place is a money tap from day one: TUNING's call (routed), not moved here.
- The forge loses value on every press: nobody who reads the prices would use it.

## s2 HOW IT WAS DONE (rule 497(d), no new reference)

Valheim: a piece opens when you bring home its material, a boss's trophy opens the next tier. Battle Brothers: a retinue follower joins
when the company meets his condition. Stardew: the place changes because of you, in the rhythm of a crop (about a week from seed to sale).

## s3 BUILT (data)

records/target/bb/home_worth.json (draft, ours, every number TUNING's):
- basic: rule 497(a)'s four, his words: a garden, a wall, a water tank, a shed (their numbers stay HOME BASE's).
- earned, each with what earns it (497(b)'s four kinds) and the line a face says (497(c), draft):
  - pump: a BOSS, THE CISTERN ('Beat the man at the cistern and the pump is ours.', his own example sentence); gives 2 water and 1 worked,
    6 a day against the tank's 4 (a pump lifts what a tank only catches)
  - solar: a MATERIAL, two panels that still take the sun
  - forge: a MATERIAL and a PERSON, an anvil and a smith; a press takes 1 tape and makes 12 rounds (+1 a press, rounds at half the stall's
    price, still a roll of tape a press: rule 478, rounds stay scarce)
  - stall: a PERSON, a trader who joins
  - yard: a PERSON, a veteran who joins
  - lookout: a JOB KIND, a patrol done
  - roof: a MATERIAL, four sheets of roofing (the one build that brings a mouth to feed)
- payback: an earned build that makes goods pays for itself inside a week (pump 0.7 d, solar 2.5 d, stall 1.5 d).
- tools/bohemia_economy_home_worth.js prints live against earned, every price read from the one table.
- records/target/bb/battery_table.json: home_worth.json's tape counts, the solar's battery and the price units named in sweep.not_batteries
  (they are tape and units, the same as home_base.json's); JOBS 2's seven new jobs (the road, the line, the coyotes) seeded. THE TABLE:
  725 numbers in 19 files, every one the table's.

## s4 ROUTED

- HOME BASE 6 (rule 497 owner): read home_worth.json for the locks, the greyed BUILD list with each line, and the earned numbers; wire
  'earned_by' on the live builds (H7 counts them).
- BOSSES: THE CISTERN hands over the pump house (draft; BOSSES' to rule, the same as THE POT's kitchen).
- STAFF 3 / CAMP: the trader, the veteran and the smith who open the stall, the yard and the forge.
- TUNING: the basics pay back in half a day to two days (a garden 2 for 4 a day worked): too fast for a place that should grow by what
  he does? The payback band (7 days) is the proposal.

## s5 CHECKED

HIS PLACE, EARNED, PRICED 6/0; THE BATTERY IS REAL (the table check) whole. No build he can see this job (data only): no VOTE card.

[bb Battle Brothers' retinue: a follower joins when the company meets his condition; ours: a building opens when the company brings home what it needs.]
[analog horror: a pump house with a dead man's padlock, an anvil carried home on a shopping cart, two panels still warm from the sun.]
