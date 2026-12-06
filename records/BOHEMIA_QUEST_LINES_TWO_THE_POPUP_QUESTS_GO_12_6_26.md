# THE POP-UP QUESTS GO (QUEST LINES TWO, 12/6/26)

VAMILY rule 537 (Paolo 12/6, his screenshot `records/paolo_screens/BOHEMIA_PAOLO_THE_POPUP_QUESTS_GO_12_6_26.jpg`, S12 THE LAST GOOD DOCTOR):
"There's a bunch of like pop-up quests like this that like have so awkward fucking human conversation talking about the counts and
repeat it to me and bullshit that need to fucking go. It like, this makes no fucking sense."
Also cited: 495 (no duct tape, at the root), 512 (small, light), 526 (the radiant stays light, the quest lines are morbid), 555 (his lines
are main quests), 556 (research and a record before the build; this is the record, written before the build commit).

## 1. WHAT IS IN THE GAME NOW (measured on main 8989e679e, the demo upright)

There are TWO doors through which the old .bq quests (written by the old QUESTS lane 7/26 to 9/27, not his writing) reach him:

| door | what fires | from | when |
|---|---|---|---|
| the ROAD's director (`slices/bohemia_road_events.js`) | 15 of them: S01 S04 S07 S10 S11 S12 S14 S17, A01 A02 A03 A05 A06 A07, D013 | `records/target/BOHEMIA_SIDE_QUESTS.json`, baked by `tools/bohemia_side_quests_bake.js` | a 6% chance a block after 22 blocks, weight 3 to 6 against the 85 road events; THE LAST GOOD DOCTOR is `meet: any, any time, day 1` |
| the DAY LOOP (`engine/bohemia_demoquests.js` DAYS) | 5 of them, one a day round and round: S01 S09 S02 S22 S25 | `DEMO_BQ` inlined in `slices/BOHEMIA_CITY_WORLD.html` | rung as an offer on the city's phone every morning (measured: OFFER = The Meter Reader, The Back Door, The Same Crate Twice, The Cold Room, The Pressure Goes Backward on days 1 to 5), opened on every reload of a save |

The day loop's choice card is refused on screen since 9/20 (nothing pops up), so the doctor reached him through the road. Both doors go.

The city page also carried all 37 (S01 to S27, A01 to A07, D001, D002, D013) as `DEMO_BQ`, 356 KB of text, to read deed weights out
of them at every boot: 83 faction deeds, largest 20, rung step 2, divisor 10 (weight = delta / 10), the haggle's push cost -12 (the
median of the negative #reckless deltas), so pushing the price weighs -1.2.

## 2. HOW THE BEST GAMES DO IT (the research, short)

- **Battle Brothers** (rule 499(h), the first answer): nothing on the road is a quest chain. A road EVENT is one picture, a few plain
  sentences and two or three choices with a cost, then it is over (some come back days later). Contracts are taken from a person at a
  settlement. There is no talk tree that pops over the map. That is the shape the road keeps (85 road events, WORDS FOUR's to rewrite
  plain under rule 552).
- **The quest library** (rule 35; `questbook/`, the Bloody Baron kind): every great one is ATTACHED to a person and a place the player
  chose to walk to; none of the remembered ones ambushes the player with a monologue. A quest a player did not choose and cannot place
  reads as noise, which is what he said.
- What made the old ones bad, in his words: "the counts" (a doctor doing arithmetic aloud), "repeat it to me" (the speech that says its
  own point twice), a riddle where a sentence should be. Rule 537(c): people talk short, plain, one point a line.

## 3. THE CUT (at the root, rule 495)

1. **The road** plays no side quest: the side-quest half of `slices/bohemia_road_events.js` is deleted (the file load, the director's
   quest candidates, the scavenge meet that only met a quest, questBegin / node / pick / after / goTo / done, the quest places on the map);
   `slices/bohemia_job_kinds.js` no longer asks the road for a quest place; `records/target/BOHEMIA_SIDE_QUESTS.json` and its bake tool
   are deleted (git keeps them). The road's own 85 events, its mouth card and apply() stay (the quest lines borrow them).
2. **The day loop's schedule is empty** where it lives (`engine/bohemia_demoquests.js` DAYS = []): no offer rings, nothing opens on a new
   day or a reload. The module asks for the text of a quest through `DQ.source(file)` (one owner) and is handed none.
3. **The text leaves, the scale stays.** `DEMO_BQ` is deleted from the city page (5,272,681 -> 4,924,485 bytes, 348 KB lighter for every
   game that opens the map). The 83 deeds are baked as numbers only (quest, stage, faction, delta, clout; no words) into
   `records/target/BOHEMIA_DEED_WEIGHTS.json` by `tools/bohemia_deed_weights_bake.js`, read through `engine/bohemia_deeds.js`
   `loadWeights` with the SAME formula as `loadCorpus` (one function, `weigh`), inlined in the city as `CT_DEED_TABLE` so it exists at
   the same moment DEMO_BQ did.

## 4. THE SCALE, BEFORE AND AFTER (nothing he has earned moves)

| | before (37 .bq texts) | after (the numbers) |
|---|---|---|
| deeds | 83 | 83 |
| largest deed | 20 | 20 |
| rung step | 2 | 2 (the live `RUNG_STEP`, read from `BohemiaStanding.RUNGS`) |
| divisor | 10 | 10 |
| push cost | -12 | -12 |
| pushed_the_price | -1.2 | -1.2 |
| every one of the 83 kinds | delta / 10 | the same, to the last decimal |

The quest files on disk and the inlined copy gave the same 83 deltas (15 of the 37 texts differed in words, none in a deed).
A deed of an old quest in an old save still weighs what it weighed. What no longer happens: the quest's @LOG line is no longer the
'why they feel that way' sentence (`sayWhy` says nothing for a quest that no longer plays; null is the honest empty).

## 5. THE GATE

`gates/the_popup_quests_go_gate.js` (THE POP-UP QUESTS GO, in the suite): G1 the road, G2 the schedule, G3 no line of the 37 in the
city page, any slices/engine code or any records/target JSON the game reads, G3b the alpha and demo's only copy is the DIRECT tab's
bench, G4 the scale before and after, P1 planted, G5 on his phone (no DEMO_BQ, the scale in his table, five days with no day job, the
doctor asked for by name does not come, a road told to stop him every chance meets 12 road events and no quest). Stale legs of other
gates brought back to the truth (rule 495(a)): SHIPPED TRUTH ('DEMO_BQ=' -> '__THE_DEED_SCALE__'), THE JOB PAYS and HAGGLE LIKE BB (the
meter reader's history file handed in; the divisor from the table).

## 6. ROUTED

- **The DIRECT tab's bench** (`var BOHEMIA_QUESTS` in the alpha, 388 KB, and the same in the demo): the director's editor lists the 27
  quests to edit and can play one in the tab. It is not the game and never fires, but it is 388 KB of dead quest text in the first
  download of both links (rule 512). Its owner can retire the quests mode (direct_gate.js and direct_quests_gate.js hold it today).
- **The day loop's machinery** (DQ, the offer, the haggle on the offer, the payday on a quest, the witness): dormant with an empty
  schedule. PLUMBER 9 (rule 495(d)) can fold it away when no lane is editing the city page's day loop.
- **WORDS FOUR** (rule 552(e)): the road's 85 events read against 537(c).
