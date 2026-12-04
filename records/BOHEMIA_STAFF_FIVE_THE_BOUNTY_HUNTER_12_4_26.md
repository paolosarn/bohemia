# STAFF 5 -- THE BOUNTY HUNTER WORKS (12/4/26), BUILD 12/4y - THE BOUNTY HUNTER PAYS

VAMILY rule 499(h) (Paolo 11/30: "i like what we got but we need to always think about how battle brothers did it and then we
add to it"), STAFF 4's HANDOFF READY NEXT (1): "the Bounty Hunter with COMBAT (the door hands plus('champions'), champRoll adds
it, the shell pays per champion dead)". Rules 482 and 495 on this lane's own pieces in the same round.

## HOW BATTLE BROTHERS DOES IT (read first, rule 499(h))
- bb_all/1948_The Bounty Hunter (Follower): "Significantly increases the chance of encountering Champions (+3%)" and "Pays
  between 300 and 750 crowns for every Champion slain". Cost 4,000. Requirement: "Have 3 Named or Legendary items in your
  possession".
- bb_all/0363_Champions, the chance table: every man of a band has his own base chance; the modifiers are ADDITIVE: 1 skull
  contract -99%, 3 skulls +5%, before day 90 -1%, the Bounty Hunter +3%.
- Ours already had his row (records/target/bb/retinue.json: nums champions 0.03, champPayLo 30, champPayHi 75; ten crowns a
  battery, GROK retinue page), his earn way (3 named pieces held, as Battle Brothers), and the fight's own champion roll
  (slices/BOHEMIA_FIGHT.html champRoll, bohemia_enemies.json numbers.champion: base 1, elite 2, skulls, before late -2).

## MEASURED BEFORE
- His hire was SHUT ("WORLD and COMBAT: ours.outclass reads plus('champions'), the spoils pay the head"): the hall never
  offered him, so 0 companies could ever have him.
- The fight page keeps no camp book (no engine/bohemia_camp.js in it): nothing on the board could read plus('champions').
- Nothing paid for a champion slain beyond his own pockets (the spoils' prize batteries).

## WHERE THE CAUSE WAS AND WHAT CHANGED (rule 495(e))
- engine/bohemia_camp.js (the camp book owns the followers' numbers):
  - fightPlus(): what the camp adds to a fight, { champions: 0.03 } with him, null without, for the door to hand a page that
    keeps no camp book.
  - bounty(heads, rnd): 30 to 75 batteries a head, one roll of rnd() a head; nothing without him (a dead or taken Bounty Hunter
    is out of the retinue, so he pays nothing).
- The door (slices/BOHEMIA_ALPHA_0_9.html and the demo cut from it, nfOpts): o.campPlus = BohemiaCamp.fightPlus() for every
  fight but the pit (no follower helps in the pit; Battle Brothers' arena takes no retinue either).
- The fight (champRoll): + 100 x opts.campPlus.champions points on every man's own chance, ADDED like the skulls' and the day's.
  The die is the band's own seed, so with him only the line it must beat moves; no die of the fight moves.
- The end screen (slices/BOHEMIA_SPOILS_SCREEN.html open): on a won field, every champion of theirs dead is paid
  (BohemiaCamp.bounty off the screen's own die, seed ^ 0xb0e7) into THE MONEY count, so LEAVE always pays it; the count's
  caption says "THE MONEY, N FROM THE BOUNTY HUNTER"; and under the men Marcus Bell says it with his face
  (__THE_HEADS_ARE_PAID__: "30 batteries for Diablo Ray's head."; several heads: "N batteries for K heads."; the camp's words,
  retinue.json staff.words bounty_paid and bounty_paid_more, draft).
- retinue.json: his row "shut": null and "reads" names the two places his work happens. 15 of 18 followers now do their work
  (shut: the Agent, the Alchemist, the Quartermaster).

### OURS ON TOP, AND ONE CHOICE NAMED
- Battle Brothers says "for every Champion slain". Ours pays on a field he held: the head is the proof, and our loss and
  pull-out screens already say "no pay" (realism first). The pit pays nothing (S.won is false there), as Battle Brothers' arena.
- The man who pays speaks, with his face, on the screen where it happened (the 9/20 law: text from a mouth with a portrait).

## RULE 495 ON THIS LANE'S OWN PIECES, THE SAME ROUND (rule 482: improve what we have)
- THE PASTED COPY: STAFF 4's slices/bohemia_camp_moments.js carried its own fill(), the third copy of a function in
  slices/bohemia_bosses.js and slices/bohemia_ui_materials.js (THE PATCH LAYERS ONLY GO DOWN R5 read 99 against its ratchet 98,
  "New: fill ... [STAFF 4 9db61f0f0]"). The camp's words are the camp book's, so the camp book fills them now:
  BohemiaCamp.word(key, o, fallback). The copy is gone: R5 98 of 98, green.
- THE OPENED LINE, FOUR COPIES TO ONE: "THE SCOUT: Danny Nguyen will work for you now. Find him in a town's hall." was built by
  hand in four places (the alpha's fight end, the demo's, the hall's campDeed, the map's moments), each its own chain of
  .replace(). Now BohemiaCamp.openedRows() gives the rows (id, name, look, sex, word, line, and says: the line without its word for
  a voice whose tag already says it), and all four call it. The alpha's and the demo's hook lines for __THE_CAMP_OPENS__ went with
  the copy: ALPHA 357 -> 356 and DEMO 357 -> 356 hook lines, back at their ratchet. Gate E6 re-aimed to the module (it reads the
  camp book's row word for word and that both shells hand it), never loosened.
- THE CAMP ROW'S LINE: four lines of a man's words touched each other on the phone (seen on the first shot); the row gets a line
  height (12px/1.2) and Marcus's line was cut from 52 letters to 35 so the screen does not squeeze itself a step tighter (the
  first try at 1.3 pushed the screen to its tightest step, which hides every man's LEVEL; seen, undone).

## PROOF
- gates/followers_are_earned_gate.js 13/0. E9 new: the real fight's rules headless (tools/bohemia_fight_headless.js), 150 seeded
  two-star bands on day 30: a champion 0 times without him, 31 with him; no band that had a champion lost it, no other man of any
  band changed; a head pays 30 (die 0) to 75 (die 0.999999), 0 without him; three heads 57 + 43 + 54 = 154; the doors, the roll
  and the end screen wired. E8's shut list is now agent, alchemist, quartermaster.
- A wider read of the same rules (300 bands each way, 8-man brigand bands): day 10 two stars 0.0% -> 6.0%; day 30 two stars
  0.0% -> 17.7%; day 60 two stars 8.0% -> 27.3%; three stars 33.0 -> 51.0, 25.7 -> 41.3, 43.0 -> 54.7.
- On his phone (tools/bohemia_staff_the_bounty_hunter_on_the_phone.js, upright phone, the demo and --alpha, both B1-B4 + P green):
  the door hands nothing without Marcus and {champions: 0.03} with him; a real road fight through the map's own door (day 71)
  carries it; the band's own roll made a champion, DIABLO RAY (rolled, not planted); the end screen paid 30 to 75 for his head
  into THE MONEY, captioned FROM THE BOUNTY HUNTER, Marcus's face and line under the men (the screen at its fourth fit step, every
  man's LEVEL shown); his own tap on LEAVE put it in the purse (0 -> 42 on the demo, 0 -> 45 on the alpha; seventy days of bills had
  emptied it). Shot: records/target/staff_cart/demo_upright_the_bounty_hunter_pays.png. VOTE card
  records/target/STAFF5_THE_BOUNTY_HUNTER_12_4.webp.
- THE PATCH LAYERS ONLY GO DOWN: R5 green (98); R2 still red on FIGHT, CITY_WORLD and SETTLEMENT_SCREEN from COMBAT 8, COMBAT
  SEVEN, JOBS 3 and UI SIX blocks (none of this lane's; this change adds 0 blocks and 0 hook lines anywhere, measured against
  clean main).

## A FINDING ON THIS LANE'S OWN EARLIER PROOF (named, not hidden)
- The map's advance(mins) stops at the end of a day: advance(60 x 24 x 14) moved the clock from day 1 to day 2, not to day 15
  (measured 12/4: one call, day 1 -> 2; twenty calls of a day each, day 2 -> 22). STAFF 4's
  tools/bohemia_staff_fear_guns_on_the_phone.js says "two weeks on the map's own clock first" and its own record wrote day 2
  (records/target/staff_cart/fear_guns_demo.json "day": 2). Its G1 still found guns (the bounty squad carries them on day 2), so
  its numbers stand, but the premise in its comment was false. This lane's new proof steps a day at a time. The fear-guns tool
  gets the same fix the next time it is run.

## NOT DONE, NEXT
- STAFF 4's NEXT (2) the end screen's follower row walked on the phone after a beast fight; (3) the cart turned to the gun with
  his body (CHARACTER/COMBAT's facing); (4) the Cook and the Alchemist when food has kinds and the game crafts.
- Still shut: the Agent (a town card readable from anywhere: RUN TWO/UI), the Alchemist (no crafting), the Quartermaster (no
  carry caps: engine/bohemia_stash.js carryCap is read by nothing: ECONOMY's).

## ROUTED
- COMBAT: the fight now reads opts.campPlus in champRoll (one line, the Bounty Hunter's points); a future camp effect on the fight
  rides the same object (BohemiaCamp.fightPlus), never a second door.
- HOME BASE (and PLUMBER for the quarantine list): HIS PLACE IS EARNED reads 14/8 on clean main (measured 12/4, the same with and
  without this change): D1-D5, a real tap on plot 6's build list throws "TypeError: Cannot read properties of undefined (reading '2')"
  in the settlement screen; it is not on gates/BOHEMIA_QUARANTINE.txt.
- RUN: the shell's spoilsLeave() closes the end screen without the screen's own LEAVE, so the counts are not paid on that path.
  No player tap reaches it today (his LEAVE is the screen's own); probes that call it (COMBAT 8's hour probe) never see the pay.

[bb Battle Brothers: the Bounty Hunter adds three points to every man's champion chance and pays 300 to 750 crowns a head]
[analog horror: a skip tracer's bills still in his coat, the faces on them crossed out one by one as the batteries come in]
