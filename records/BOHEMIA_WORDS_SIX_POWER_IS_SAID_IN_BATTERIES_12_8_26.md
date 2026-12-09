# WORDS SIX -- POWER IS SAID IN BATTERIES (12/8/26; VAMILY rule 598, ask row 1038)

His words, 12/7, over his screenshot of THE LAST LINEMAN on the crest road of Hoover Dam
(records/paolo_screens/BOHEMIA_PAOLO_MEGAWATTS_IN_BATTERIES_12_7_26.jpg, the card says 'Two thousand megawatts when the
river gives, mano. Most years it does not'):

> 'I don't know what 2000 megawatts is, but you do, and I think people in this world, because the currency is now
> batteries, maybe you can take that 2000 megawatts and translate it to how many batteries that would be. That would be
> awesome, and I think that's how people would speak in this world, and any other time you talk about electricity...
> they're learning about it in the game, so it's educational.'

This page is rule 556's research and design, written before the first build commit and cited by it.

## 1. THE RESEARCH (rule 556(a): the best games first, then the real world)

### 1.1 Battle Brothers first (rule 499(h))
Battle Brothers has no electricity, but it has the lesson: it never makes the player convert. Every sum is in crowns,
every supply in days ('food for 3 days'), every wage in crowns a day. The player always counts in the one thing he holds.
The lesson for us: a number he cannot hold in his hand is not information. Two thousand megawatts is a number for an
engineer; a hundred and eighty-five thousand batteries a second is a number for a man with 20,000 batteries in his bag.

### 1.2 The real world: people price everything in the money they hold
- R. A. Radford, 'The Economic Organisation of a P.O.W. Camp' (Economica, 1945): in the camps, cigarettes became the
  money, and within weeks every good, every service and every debt was quoted in cigarettes, including things that had
  nothing to do with tobacco. People did not keep two units in their heads; the money unit ate the others.
- The same in every hyperinflation and dollarised economy since: prices said in loaves, in US dollars, in the thing that
  still holds its value. A unit nobody spends dies as a word (the old unit lingers only with the people whose trade it was).
- The Bureau of Reclamation itself never sells Hoover Dam in megawatts to the public: it says the dam 'serves the annual
  electrical needs of about 1.3 million people'. Even the dam's owner translates power into something a person can
  picture. Power in human units is the standard of good science writing, not a gimmick.
- So the man who still says 'megawatt' is the man whose job it was: the lineman, the plant operator, the turbine watcher.
  Everybody else says batteries. That is exactly his rule (b): the old word may stay once, beside the new one, in the
  mouth of the man who would know it.

### 1.3 The real numbers, checked (rule 598(a); the brief's arithmetic)
- ONE BATTERY, the money, is one AA cell. An alkaline AA holds about 2.5 to 3.5 Wh depending on how hard it is drained
  (about 2,500 to 3,000 mAh at 1.2 to 1.5 V); a good rechargeable AA, 2,500 mAh at 1.2 V, holds 3.0 Wh. 'About 3 Wh' is
  the honest round number for either. **3 Wh.**
- A CAR'S 12-volt starter battery, about 50 amp-hours: 12 x 50 = 600 Wh = **200 batteries** (rule 592's number).
- 1 megawatt for 1 second = 1,000,000 joules = 277.8 Wh = 92.6 batteries.
- **2,000 MW for one second** = 2,000 x 92.6 = **185,185 batteries**: 'a hundred and eighty-five thousand a second'. CHECKS.
- **2,000 MW for one hour** = 2,000,000 kWh = 2,000,000,000 Wh / 3 = **666,666,667**: 'about six hundred and seventy
  million an hour'. CHECKS.
- **The dam's real 2,080 MW** = 192,593 a second: 'about a hundred and ninety thousand a second'. CHECKS.
- **An old house**, about 30 kWh a day (the US average is about 10,800 kWh a year, 29.6 a day, EIA 2022; Nevada's a
  little more for the air conditioning) = 30,000 Wh / 3 = **10,000 batteries a day**. CHECKS.
- **Clark Station**, 1,102 MW in 19 units (the place's own research note) = 102,037 a second: 'a hundred thousand'.
- **Lenzie Station**, about 1,100 MW = 101,852 a second: 'a hundred thousand'.
- **A powered arm**, about 19 Wh a day (the implants file's own note, the Hero Arm) = about **six batteries a night**.
- AND THE LINEMAN IS RIGHT THAT MOST YEARS IT DOES NOT: Reclamation's own figure is about 4 billion kWh a year on
  average, which is an average of about 457 MW, about 42,000 batteries a second. The 2,000 is the nameplate, the river
  rarely fills it, and lower Lake Mead makes it rarer.

### 1.4 The finding that proves us wrong (measured against our repo)
**The game already had three different answers to 'how much power is one battery', and none of them was the rule's.**
- The money table (records/target/bb/battery_table.json, ECONOMY TWO 11/18) says one AA is **2.4 Wh** (a rechargeable
  AA at the low end) and derives its money ladder from that: a car battery worth 250, a tool pack 20, a phone charge 6.
- The charge rigs (engine/bohemia_charge.js) say **3.75 Wh**, with a comment ('a AA at 1.2 V, 2500 mAh') that actually
  computes to 3.0; engine/bohemia_cells.js repeats 3.75 ('one kWh is 267 AA cells'); two gates (battery_worth_gate.js,
  people_charge_gate.js) pin the 3.75.
- Rule 592 and rule 598 (12/7, newest wins) say **3 Wh**, and a car battery is about **200**.
None of the three reaches the player today: no screen converts power to batteries anywhere. So the one conversion that
the player hears is the rule's, it lives in one data file, and the other two are named and routed (s4), not quietly
changed under the lanes that own them: the money ladder's worths are ECONOMY's (rule 592 already hands ECONOMY the
car-battery step), and the rigs' 3.75 is held by two gates of other lanes.

### 1.5 The second finding: the game barely talks about electricity at all
Swept every live data file (records/target/bb, records/target, the region's land), the seven live pages, the demo and
every script they load, for watts, kilowatts, megawatts, gigawatts, kWh, MW and GW. What a player can read: **two
strings**, both the dam (the lineman's line, and the dam's fallback line on the region map). Everything else that says a
power unit is a research note, a code label or the boss ladder's design data, and no screen draws it (s3 lists each with
the reason). So rule 598(c)'s sweep is small, and rule (b)'s 'any other time you talk about electricity' is where the
teaching can happen: the two other plant men in the valley talk about power and never said how much.

## 2. THE DESIGN (what he will see, hear and do)
1. He taps HOOVER DAM on the map (MAP tab, the region beyond the valley). The lineman's card opens, his face, his name,
   'on the crest road of HOOVER DAM'. He reads: 'When the river gives, mano, this dam fills a hundred and eighty-five
   thousand batteries a second. We used to call that two thousand megawatts. Most years it doesn't.' He has
   twenty thousand batteries in his bag; the dam makes nine of his whole fortunes every second when the river is up.
   That is the picture, and it is his money that draws it.
2. The two gas plants (CLARK STATION in the east valley, LENZIE STATION out at Apex) each say how much their plant
   filled, in batteries, once: a hundred thousand a second. Two plant men, two numbers that agree, because the plants
   are the same size in the real world; the lesson lands by repetition, not by a lecture.
3. Nobody else says it. A cook does not know what a megawatt is. The player never says it (rule 9/21: his choices are
   plain English, and none of his choices talks power).
4. The number is said in words, the way a person says it out loud, rounded to two or three figures ('a hundred and
   eighty-five thousand', never '185,185'). The old word stays once, only in the lineman's mouth ('we used to call that
   two thousand megawatts'), for the curious.
5. Never a lecture: one figure per line, one line per mouth. The rest of each line is what the man is about (who holds
   the plant, the tires in the boiler, the bearings that must not seize). Rule 552's plain voice; the lineman, an old
   worker, says 'doesn't give a damn'.

ANALOG HORROR (rule 9 of the 9/20 law): the control room at Clark still calls out the load every hour and nobody reads
it; the dam fills a hundred and eighty-five thousand batteries a second for whoever pays the guns, and the river does
not give a damn who is upstairs.

[bb] Battle Brothers never makes you convert: crowns and days, the things you hold. Ours says the dam in the money.

## 3. THE SWEEP (rule 598(c)) -- every string in the live game that says a power unit
| where | what it says | shown? | done |
|---|---|---|---|
| records/target/bb/locations.json region.HOOVER DAM.says | 'Two thousand megawatts when the river gives, mano...' | YES, THE LAST LINEMAN's card | rewritten in batteries |
| engine/BOHEMIA_REGION_LAND.json places[HOOVER DAM].what (written by tools/bohemia_world_region.py) | 'the powerhouse; 2,080 megawatts when the river gives; the one wall that never fell' | only through the fight frame ('This is {name}: {what}.') if the dam's own row were gone | rewritten in batteries at the source |
| records/target/bb/real_places.json clark_station.real | '... gas, 1,102 megawatts in 19 units ...' | no: a research note (the map reads t.real as the place's id, never this text) | named, not shown |
| records/target/bb/real_places.json lenzie_station.real | '... about 1,100 megawatts ...' | no: a research note | named, not shown |
| records/target/bb/region_bases.json region_places[hoover_dam].real | '... 2,080 megawatts when the dollar died' | no: a research note | named, not shown |
| records/target/bb/implants.json powered_arm.charge | 'about 19 Wh a day (Hero Arm ...)' | no: a research note | named; its batteries are in the conversion's worked sums for whoever voices the clinic |
| records/target/bb/battery_table.json unit.source, ladder.source, ladder rows' real | '2.4 Wh', '15 Wh', '50 Wh', '600 Wh' | no: the money table's research | named, not shown |
| engine/bohemia_ladder_data.js and its copy in slices/BOHEMIA_CITY_WORLD.html | THE DAM 'holds': 'the dam, running at a fraction of its 2GW'; an edge 'why': 'one person standing there does not bring 2GW back' | no: the boss ladder's design words (records/BOHEMIA_THE_BOSS_LADDER_v7), read by the ladder walk to seat THE DAM by its words; no screen draws them | named, not shown |
| engine/bohemia_economy.js (and its copies in the city pages) | power: {unit:'kWh'} | no: the ledger's unit label; power sits on no shelf (engine/bohemia_cells.js) | named, not shown |
| engine/bohemia_utility.js ref | 'Switch SUPERNAP ... 280 MW at full build-out' | no: a source | named, not shown |
| records/target/bb/feed_kinds.json | 'Corinne Watts', '@watts.relay' | a person's name, not a unit | named |

And the two lines that talk about a plant's power and never said how much, now saying it in batteries:
| records/target/bb/real_places.json clark_station.visit.says | THE LAST OPERATOR | 1,102 MW: 'a hundred thousand batteries a second' |
| records/target/bb/real_places.json lenzie_station.visit.says | THE TURBINE WATCHER | about 1,100 MW: 'a hundred thousand batteries a second' (and his verbless first sentence and broken 'The pipe is dry since the dollar' made whole, rule 552) |

BUILT (12/8, after the plain-talk check): the three touched lines were over WORDS FOUR's limits (60 words, 22 a sentence, no
repeated phrase) and sat on the old list; touching a line makes it new, so each was cut to pass: the lineman 59 words, the operator
59, the watcher 60, every one clean (tools/bohemia_plain_talk.py faults).

## 4. ROUTED
- ECONOMY (rule 592's owner): the money ladder derives from 2.4 Wh (a car battery worth 250); rules 592 and 598 say 3 Wh
  and 200. The ladder's worths are money and his to set; the energy of one AA for talk is now
  records/target/bb/power_in_batteries.json (one.wh). When ECONOMY sets 592's steps, read that one number.
- TUNING / the charge rigs' owner: engine/bohemia_charge.js WH_PER_CELL 3.75 (its own comment computes to 3.0), pinned by
  battery_worth_gate.js and people_charge_gate.js. Dormant (the rig table ships empty), so nothing a player sees uses it.
- WORDS FOUR / FIVE, QUEST LINES TWO: any new line that talks about an amount of electricity adds itself under 'lines'
  in power_in_batteries.json; the gate THE POWER IS SAID IN BATTERIES refuses one that names a power unit and is not
  there, or says a number the conversion does not give.
