# QUEST LINES ONE: THE SAUSAGE MAKER, AND THE MACHINE EVERY LINE RUNS ON (12/6/26)
# VAMILY rules 525, 526 (LOCKED), 527, 388, 456, 469, 522(d), 355, 455, 495, 499(h), 510(h), 512. BUILD 12/6g - THE SAUSAGE MAKER.
# A new building lane (rule 526(f)). Every line a player reads is draft:true, his to change.

## 1. HIS WORDS
- Rule 525 (12/6): 'quest line idea, the ability to make human sausages or whatever, some crazy shit like that, that's a quest line idea for sure.'
- Rule 526 (12/6, LOCKED): 'I want all these quests very morbid, the radiant is fun and bubbly enough. I'm so happy with all the radiant
  stuff we've been doing... we haven't even done any quest line stuff... We have a file of the top RPG quests of all time ready to be
  inspired by... now it's about to get MORBID REALISTIC.'
- Rule 388 (11/4, and its two amendments): the mystery meat, more accepted than taboo, 'they fed us'; the line people still feel is HOW the
  meat was got.

## 2. MEASURED BEFORE A LINE WAS WRITTEN
- No quest line existed anywhere on the map. The road's side quests (slices/bohemia_road_events.js, CONTENT 11/2) are one-time .bq
  conversations met on the road: no town people, no days between steps, no goods asked for, no threads at once.
- The town screen (slices/BOHEMIA_SETTLEMENT_SCREEN.html) has no way for a module to stand a person in it: every visitor there is
  hard-wired. The only face-with-choices piece the map has is the road's mouth card, which sits over an open town (z 72 over 60).
- The grinder (HOME BASE 3, engine/bohemia_grinder.js) already keeps the dead a won fight carries home, with their minute of death and a
  day before they turn, but ONLY if he has built a grinder at his place. A player with no grinder had no dead to sell anybody.
- Rule 522's mystery meat (WORLD TWENTY-SEVEN, ECONOMY TEN) is not on main. 'Stew vendor' appears nowhere in the live code.

## 3. WHAT IS BUILT
- records/target/BOHEMIA_QUEST_LINES.json: every word, person, place and number of every line (a modder edits it). Its schema is in the file.
- engine/bohemia_quest_lines.js (pure, node and browser): a line starts by itself (never before day 2), runs THREADS at once, each at one
  BEAT (a person, a place, a line, two or three choices); a beat shows when he is in that town and its hours have passed; a beat that
  NEEDS something (the dead he carries, a thing, a flag) says its waiting line once; a choice runs its effects (sell the dead, batteries,
  food, a town's opinion by Battle Brothers' relations acts, flags, things, posts now or later, open or close a thread, an outcome, the end,
  a weekly payment) and moves its thread; validate() is the check every line must pass.
- slices/bohemia_quest_lines_map.js (the map's side, owns no words): the road's mouth card on walking into the town (the town's own
  arrival line first, one person at a time, a chip on each choice saying what it gives); a line with nothing to decide is a post on the
  phone's feed (rule 398(b)); pay, food and standing through the road's apply; posts through BohemiaFeed.mouth; the map's ring through the
  jobs map; saved under one key stamped with the campaign.
- engine/bohemia_grinder.js freshDead / hand: the freshest people in the pile inside the hours, handed to a buyer as they are.
- slices/BOHEMIA_CITY_WORLD.html __THE_GRINDER__ grindFightHome: ONE condition widened: the dead come home when he has a grinder OR when a
  quest line wants them. Two script tags.
- slices/bohemia_job_kinds.js draw: one line beside the side quests' line: a town where somebody of a line waits is ringed.
- slices/BOHEMIA_ALPHA_0_9.html forget(): NEW GAME forgets bohemia.questlines.v1. Demo re-cut.
- gates/the_quest_lines_gate.js (THE QUEST LINES, 16 legs, registered).

## 4. THE SAUSAGE MAKER, BEAT BY BEAT
WENDELL, 'the sausage man on the stew row; the line calls him Papa Wendell', at WENDELL'S LINKS on the Mob's stew row (the Mob sells the
stew, rule 388). Five threads run at once.
| thread | beat | who | the turn |
|---|---|---|---|
| wendell | meet | WENDELL | 'Bring me your dead inside a day, before they turn, and I'll pay you for every one.' Yes, or not now (asked once more three days on) |
| wendell | first_sale | WENDELL | needs a fresh body: 'The heads go in the drum, never the grinder.' Batteries or links |
| wendell | more | WENDELL | 'I sold out by noon... Every fight you do, bring them all.' Yes, or walk away (the tunnels' thread opens either way) |
| wendell | more_sale | WENDELL | repeats until three sold |
| wendell | fresher | WENDELL | 'Six hours, tops.' |
| wendell | fresher_sale | WENDELL | needs a body under six hours |
| wendell | certain_kind | WENDELL | THE TURN: 'People want young ones. Lean. From out of town, so nobody comes around asking... I'll pay you triple.' Deal / tell the Mob / out |
| wendell | partner_sale | WENDELL | triple, every time; the links sell everywhere (feed); the Church's thread opens |
| church | church_turns | BROTHER AMOS | 'Then the heads got young... Don't you come to our doors.' The Church -50 in public, or -20 and 30 batteries in the box |
| sal | sal_hears, sal_done | SAL (the Mob) | 'Found is food. Taken is murder.' A day later the stall is closed; 40 batteries, or give it to the tunnels |
| ines | ines_asks | INES | her son Teo, nineteen, went to stand in Wendell's line with their water money |
| look | rack | DORIS | the green jacket with the patch, 'Wendell's helper drops a bag off every week' |
| look | back | his best man | 'It's a school notebook. Names and weights... The last name on the page is Teo. Sixty-one kilos.' |
| ines | ines_reads | INES | 'He was so proud he put weight on this winter. What are you gonna do with that book?' The Mob / the Church / sell it back |
| sal / church / wendell | sal_book, amos_book, blackmail | | the endings |
SEVEN ENDINGS, each reached in the gate by his own choices: REFUSED ('Somebody else said yes'), WALKED AWAY, PARTNER (the Church turns),
TURNED IN (the Mob), THE ROW SAW IT (the book to the Mob, 80), THE CHURCH BURIED THEM (thirty-one short rows, bread and beans), FAMILY
(Wendell pays 6 or 12 a week; Ines goes missing three days later on the feed). A refusal never stops him: the tunnels' thread opens anyway.
Nothing is shown: the drum, the casings, the queue, the jacket, the notebook, the apron hung on the stall, the short rows.

## 5. THE NUMBERS (each with its why in the file; ECONOMY TEN's to move)
A body is 62 kg x 0.27 meat x 0.8 kept / 0.5 kg a night = 26.8 nights of food; the stall pays half its price of 2 (27); he still salts,
smokes, cases and pays the Mob, so he gives half: 13 a body (8 FOOD in links). Triple: 39 (24). The Mob: 40 for a name, 80 for the book.
The jacket 30. The Church's box 30, its bread 6. Weekly: 6 or 12. The gate recomputes 13 from the grinder's and the stall's own files.

## 6. THE REAL FLOOR (research only; nothing of it is named in the game)
- Karl Denke, Muensterberg, 1924: 'Papa Denke', trusted, an organ-blower at his church; took in drifters; a ledger of names and body
  weights was found. Our notebook.
- Fritz Haarmann, Hanover, 1918-24: the hunger after the war and the 1923 hyperinflation (the money died); black-market meat and clothes;
  a police informant; young men from the station, from out of town; their clothes sold at the market. Our rack. (The meat is rumour.)
- Georg Grossmann, Berlin, 1921: meat at the railway station (rumour). The shape is the fact.
- Leningrad's Haymarket, 1941-44: patties of no stated kind, stalls people knew not to buy from; the NKVD's two kinds, corpse-eating and
  person-eating. Rule 3 of the stew: found is food, taken is murder (records/BOHEMIA_DYNASTY_THE_MYSTERY_MEAT_11_6_26.md).

## 7. THE TURNS BORROWED (526(c): a turn's shape, never a story, a name or a word)
- questbook #02 Beyond the Beef: W2 the branch-router NPC (Wendell's 'a certain kind' forks the line), W5 the villain route fully built
  (partner and the book sold back are whole roads), W7 the ending is a branch (the Mob's money or the tunnels' thanks).
- questbook #148 Deadly Delights: W1 the fee locks before the truth (he has sold Wendell three bodies before the ask turns), W7 no reform
  on sale (Wendell never promises to stop).
- The ask that grows (his own steps in 525): more, then fresher, then a certain kind.

## 8. A RULE READ, NOT DECIDED
The brief said 'the people speak Spanglish'. Rule 355 (11/3, LOCKED) says no new Spanglish line is written by any lane, and THE VOICE's
rule 20 says the same. Newest wins: every line here is plain English, and the gate (Q2) refuses Spanish words in any line of the file.

## 9. NOT BUILT (honest)
- Wendell standing in the town as a person you tap: the town page takes no people from outside (no registry). The card comes up as he
  walks onto the stew row instead. A generic 'people sent to stand in this town' list on the town page would serve rule 527's envoys too.
- A fight at the stall (kill him yourself), the Mob's later word on a partner, the shakes from a careless partner's batch.
- The phone's list of lines (where each person waits): the feed and the map's ring say it today.

## 10. ROUTED: WHERE WE MEET (the coordinator adds the rows)
- WORLD TWENTY-SEVEN (522(a)(b)(d)): when a won fight gives MYSTERY MEAT, keep ONE pile of the same dead: either the grinder's own
  (engine/bohemia_grinder.js pile, kind 'man', kg, min), or, if it goes in the stash as a trade good, give it the id meat_mystery with
  its kilos and minute of death and repoint ONE reader, slices/bohemia_quest_lines_map.js dead(); the engine asks only for [{ min }].
  When 522's BUTCHER on the end screen lands it IS the carry: delete grindFightHome's widened condition in the same commit. The stew row
  is one of 522(d)'s stew vendors: Wendell already buys at 13 a body; the Church refuses.
- ECONOMY TEN (522(c), 525 the sausage's price, 528): the line's numbers keep their why; if they move into the one table, the gate's Q4
  recomputes 13 from home_base.json and stall_prices.json, so change both together. Wendell's links sold at the stew row are the grinder's
  own sausage as food (BohemiaGrinder.bought); 528(b)'s swings can carry the line's posts ('sold out by noon') as a why a price moved.

## 11. GATES ON THIS TREE
THE QUEST LINES 16/0 (new), DEMO BUILD 25/0, DEMO IS CURRENT 16/0, YOUR PLACE, PLANTED (home_base_gate, the grinder) 254/0, THE WEIGHT
9/0, PAGES PUBLISH 31/0, ALPHA LOADS 20/0. Red and not this round's (on main before it, none name these files): GATE REGISTRY (the
orphans on main), NO ORPHAN SCRIPT (bohemia_loading_screen.js, EYES 6 b2bdae1d8), THE PATCH LAYERS R2 and R5 (EYES 6, PLUMBER 16).
TWO FIGHTS AND TEN TOWNS: see the handoff block. Full suite unmeasured since main dd90bf72f.

[bb Battle Brothers' events remember a choice and come back days later; a contract's fee is set before the truth.]
[analog horror: the notebook is neat. That is the worst thing in it.]

## 12. BUILD THREE (12/6, the same session): WENDELL BUYS THE MYSTERY MEAT; ONE PILE OF THE SAME DEAD
- WHAT CHANGED ON MAIN: WORLD TWENTY-SEVEN shipped rule 522's mystery meat (BUILD 12/6m, ed1b6aea8): a won fight against people leaves
  one bundle under a tarp; one tap and an hour bag it as sacks of mystery meat in the stash (about 48 kg a sack, two or three a fight),
  each with its own day before it turns; worth 8 a sack (carcass.json people.stash, ECONOMY TEN's), refused by the Church, sold best
  to the Mob. That left two piles of the same dead: theirs in the stash and this lane's stopgap (the grinder carrying bodies home for a
  buyer). Rule 525 says it plainly: the sausage maker 'buys mystery meat'.
- NOW: Wendell buys the sacks. The carcass module (their owning module) gained meatHeld(meat) and handMeat(meat, n, maxAge); the
  line's map side reads and hands through them. The stopgap is gone at the root: grindFightHome asks only for a grinder again, and the
  grinder's freshDead/hand (only this line used them) are deleted (rule 482(c)). WENDELL HAS NO PRICE OF HIS OWN: while this build was
  in the gates ECONOMY TEN moved mystery meat to a price by the kilo (stall_prices.json meat.mystery: 2 a kilo, a stew vendor pays 0.35,
  the town's size on top, half once it turns, the Church refuses it) and BESTIARY TEN made a man's meat leaner. So Wendell pays exactly
  what his town's stew pot pays for each sack (engine/bohemia_stall_prices.js meatPays, the one place; a fresh 37 kg sack at the Mob's
  fortress pot is 28, turning 14), 3 times that for 'a certain kind' (kind_times, in the one table), links at 0.6 a night a battery.
  His words: 'Bag them up after a fight and bring me the meat inside a day'; 'You took the heads off out there, right? The heads go in
  the drum, never the grinder.'
- GATES: THE QUEST LINES 22/0 (Q4 THE NUMBERS ARE THE ECONOMY'S: every sale says pay 'stew', the pot's price from meatPays, the Church
  refuses; Q5 ONE PILE; Q7f a real people-fight bundle bagged in one tap; Q7g/h the chip and the purse equal the pot's own price for the
  sacks held), THE KILL GOES IN THE STASH, THE COOK AT CAMP, YOUR PLACE, PLANTED, THE BATTERY IS REAL T2 (the one table holds kind_times).
  The table's own check names one fault that is on main already: the worked sum a_sack_of_mystery_meat (22 against 25, BESTIARY TEN's
  leaner man; ECONOMY's to re-seed).
