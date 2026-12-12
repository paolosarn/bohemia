# SMALL TWO: THE SMALL THINGS (12/12/26, VAMILY rule 619 (h) to (n))

Paolo: 'the most token efficient friendly things that don't require a lot but would drastically improve the game... I don't need
overhauls... simple but I want it to feel so good: economic apocalypse, realistic and morbid', then 'Go'. Seven items, each words, a
sound or one small rule on what exists: no new screens, no new systems. Rule 526 (morbid realistic, never gore, never a lecture);
new words are attempts, draft:true; NPCs may speak Spanglish, the player never does; analog horror at the source for every sound.

One words file for all four word items: engine/bohemia_small_things.js (draft:true, a modder's to edit). No dice: every pick is a hash
of what it names, so no fight roll moves and the same man says the same thing twice.

## BUILD 12/12k: the dead's gear, the recruits' why, the fine print

### (h) LOOT NAMED FOR WHO WORE IT
- engine/bohemia_spoils.js found(): each piece keeps which man it came off (who, his kind, champion, boss, beast), set after every die.
- slices/BOHEMIA_SPOILS_SCREEN.html itemFor (__LOOT_NAMED_FOR_WHO_WORE_IT__): the name becomes 'a valet's leather padded vest',
  'a dead pit boss's machete', 'El Tuerto's machete'. What they were BEFORE the dollar died, by the band that killed for it now
  (WAS table: the House were pit bosses, valets, dealers; the Block Watch mailmen, janitors, linemen; the Old Order cops and deputies).
  One man, one past: his hat and his vest name the same trade. One in three says 'dead' (small.loot_dead_one_in, tuning table).
  A child's piece never says dead. A beast wears nothing. A NAMED prize keeps its own name.
- The name rides into the bag (the whole item is saved), so the stash, the shops' sell grid and the bag read it too. Once a man
  WEARS it, the crew screen draws the piece from its id, so the worn name is the armoury's: honest limit, stated.
- The tile still shows the last word ('vest'), the strip 'VALET'S LEATHER PADDED VEST / OFF THUG.' (the thug was a valet once).
- Gate: gates/loot_named_for_who_wore_it_gate.js (N1 words, N2 no die moves, S1 the real spoils screen; --plant red).

### (j) WHY THEY NEED THE JOB
- WHY table: three lines for each of the hall's six trades (farmhand, messenger, butcher, brawler, thief, militia), a common pool for
  any other ('Bank took the house.', 'My kid needs insulin.'). A rare man keeps his own line.
- BOHEMIA_SETTLEMENT_SCREEN.html __WHY_THEY_NEED_THE_JOB__, a marked block over hireCard: the line on the card as .hsays (the hall's
  row, rule 558, puts a man's words on the held finger, so NOTHING on the row moved: every row is still one height, measured 103 px),
  and A TAP ON HIS FACE: he says it from his own mouth (mouth(), the town's one voice), heard under the hall as 'NAME: line'.
- Measured on the demo, phone upright: 7 of 7 men with a line, the tap heard.
- Gate: gates/why_they_need_the_job_gate.js (N1, D1, D2; --plant red).

### (k) THE FINE PRINT
- offerSpeak __THE_FINE_PRINT__: one small italic line last on the job card: 'Pays 18. Paid out there. Cash on the barrel.'
  ONLY WHAT IS TRUE: the pay the card pays, when (the board's own COME BACK / PAID THERE, comesBack()), one term by its danger
  (three stars and up: 'No burial.', 'Nobody comes looking.'; two: 'Bring your own medicine.'; one: 'No questions.').
  Paolo's example said 'Half up front': the live game has NO advance (engine/bohemia_contracts.js has one, loaded by nothing that
  plays), so no card claims it. If he wants advances, that is a rule on pay (SMALL ONE's or ECONOMY's lane), not words.
- Gate: gates/the_fine_print_gate.js (N1 all 39 shelf offers both ways, D1 a real job tapped on the demo; --plant red).

## BUILD 12/12l: the morning text, the graves where you fought

### (i) THE MORNING REPORT
- slices/bohemia_morning_report.js, ticked by the map's advance(): when the clock crosses 06:00 (the day itself turns at 22:00
  since the night is played, so dawn needed its own moment), his best man (BohemiaYourPlace.who, the camp's voice) texts one line
  through BohemiaCampMoments.tell: his face on the map when the map is quiet, the phone's FEED always.
- It reads the map's own counts: the wagon's food over the men (days), the wounded (BohemiaCondition.wounded, by the mark: 'limping',
  'arm in a sling', 'patched over one eye'), the next nightfall's bill (wages plus the food the wagon cannot give) against the batteries.
  'Four days of food. Rafa's limping. We're 200 short for payday.' word for word; 'Payday's covered. Barely.' when the purse covers
  tonight but not two (small.morning_tight_nights). Never about YOU. When the best man is the hurt one he says 'I'm limping.'
- Once a day; a wait walks the clock, so each dawn it walks through is a morning (measured: three days waited, three texts, the food
  counting down 3, 2, 1). English only: it carries what he must know (the language gate's hard rule).
- Gate: gates/the_morning_report_gate.js (N1 words, D1 at dawn on the demo, D2 once a day; --plant red).

### (l) GRAVES WHERE YOU FOUGHT
- slices/bohemia_graves.js: the fight's end (the shell's BOHEMIA_CITY_COMBAT_END) leaves small crosses on the block beside the fight:
  one for each of his men newly dead (the darker wood), one more for theirs (two for four or more), at most 4. Beasts, a withdrawal and
  the pit leave none; a man dead before this file never buried late. They stand 5 days of the map's clock, the last day fading, then go;
  at most 8 spots (small.grave_*). No text (rule 608). Each cross asks the map's cap ('graves', records/target/bb/map_ambient.json).
- Drawn at the map's scale like the carcass (smaller as he pulls out, gone far out), weathered pale wood with one lit edge and a low
  mound. Measured on the demo: 318 pixels of the canvas are theirs, 254 in the wood's colour. HONEST LIMIT: while the party stands on
  the spot its big figures cover most of them; they read once he walks off.
- Gate: gates/graves_where_you_fought_gate.js (D1 who gets a grave, D2 on the canvas, D3 the days, D4; --plant red).

## ROUTED
- The worn name is lost once equipped (the crew screen reads the id): CHARACTER/INVENTORY could keep `name` on the worn piece.
- An advance ('half up front') as a real contract term: ECONOMY or SMALL ONE.
