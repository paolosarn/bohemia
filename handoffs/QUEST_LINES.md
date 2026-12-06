# QUEST LINES (one file per lane, written only by QUEST LINES; newest block on top)

QUEST LINES ONE (quest-lines-one-01gkdyuw; VAMILY rules 525, 526, 527, 388, 469, 522(d), 355, 455, 495(b), 512): 12/6 LATEST -- BUILD
12/6k - THE SAUSAGE MAKER (e64ece282), BUILT, NOT YET SEEN. Context left: plenty.
Record: records/BOHEMIA_QUEST_LINES_ONE_THE_SAUSAGE_MAKER_12_6_26.md. VOTE questlines1-the-sausage-maker-12-6 (three frames, the demo
upright: Wendell's offer on the stew row, the sale with its price chips, his answer on the phone's feed).
(1) THE MACHINE every later line runs on: records/target/BOHEMIA_QUEST_LINES.json (all words, people, places, numbers; its schema is in
    the file), engine/bohemia_quest_lines.js (pure: lines start on their own, never before day 2; threads at once; beats with needs and
    a waiting line said once; choices with effects; deadlines; validate()), slices/bohemia_quest_lines_map.js (the road's mouth card on
    walking into the town; a line with nothing to decide is a feed post; pay/food/standing through BohemiaRoadEvents.apply; posts
    through BohemiaFeed.mouth; the jobs map's ring; saved under the campaign, bohemia.questlines.v1, forgotten by NEW GAME).
(2) THE SAUSAGE MAKER (rule 525): Wendell on the Mob's stew row; 13 a body, then more, then fresher (six hours), then 'young ones,
    lean, from out of town' at triple. Partner (the Church turns, -50 in public), tell the Mob (40), or find out (Ines's son Teo, the
    green jacket on the rack, the notebook of names and weights): the book to the Mob (80), to the Church (thirty-one short rows),
    or sold back to Wendell (6 or 12 a week; Ines goes missing). Seven endings, all reached in the gate.
(3) THE DEAD COME HOME FOR A BUYER: the grinder's carry (BOHEMIA_CITY_WORLD.html grindFightHome) asked only for a grinder of his own;
    now also when a line wants the dead (one condition). engine/bohemia_grinder.js freshDead/hand hand them over as they are.
(4) A RULE READ: the brief said the people speak Spanglish; rule 355 (11/3, LOCKED) says no new Spanglish is written; newest wins,
    every line is plain English and the gate refuses Spanish words.
GATES ON THIS TREE (rebased on main 2ccf5321b): THE QUEST LINES 16/0 (new, registered), DEMO BUILD 25/0, DEMO IS CURRENT 16/0, YOUR
PLACE, PLANTED (the grinder) 254/0, THE WEIGHT 9/0, PAGES PUBLISH 31/0, ALPHA LOADS 20/0, TWO FIGHTS AND TEN TOWNS 14/0 (twice, the
second on main 8c06ec63a), VOTE TAB 66/0. RED, NOT THIS LANE'S (on main before, none name these files): GATE REGISTRY
(orphans), NO ORPHAN SCRIPT (bohemia_loading_screen.js, EYES 6), THE PATCH LAYERS R2 (EYES 6, PLUMBER 16) and R5 (seedOf in
engine/bohemia_leaders.js, FACTIONS TWO). Full suite unmeasured since main 2ccf5321b.
WHERE WE MEET (the coordinator adds the rows; record s10):
- WORLD TWENTY-SEVEN (522(a)(b)(d)): ONE pile of the same dead. When a won fight gives MYSTERY MEAT, either keep it in the grinder's
  pile (engine/bohemia_grinder.js, kind 'man', kg, min) or, if it goes in the stash as a trade good, give it the id meat_mystery with
  its kilos and minute of death and repoint ONE reader, slices/bohemia_quest_lines_map.js dead() (the engine asks only for [{ min }]).
  When 522's BUTCHER on the end screen lands it IS the carry: delete grindFightHome's widened condition in the same commit. The stew
  row is a 522(d) stew vendor: Wendell buys at 13 a body; the Church refuses.
- ECONOMY TEN (522(c), 525's price, 528): the line's numbers keep their why; if they move into the one table, THE QUEST LINES Q4
  recomputes 13 from home_base.json and stall_prices.json, so change both together. Wendell's links sold on the row are the
  grinder's own sausage as food (BohemiaGrinder.bought); 528(b)'s swings can name the line's posts as a why.
NEXT, IN ORDER: (1) the second line, TWELVE HANDS (a debt paid in bodies, riding FACTIONS TWO's leaders' web: its debt_of_bodies act
casts the creditor and the debtor; the creditor's own leader speaks; Leningrad's dead kept on the ration book; the lead in the battery
yard); (2) a generic 'people sent to stand in this town' list on the town page (RUN TWO's file) so a line's person is tapped, not met on
arrival, and 527's envoys can use it; (3) Wendell's fight at the stall (the road's fightFor through the one door); (4) the phone's list of
lines.
TOOLS: node gates/the_quest_lines_gate.js (QL_FILES=1 node legs only, QL_SHOT=dir the three pictures). The card:
records/target/QUEST_LINES_ONE_THE_SAUSAGE_MAKER_12_6.webp, laid from the gate's QL_SHOT pictures.
[bb Battle Brothers' events remember a choice and come back days later; a contract's fee is set before the truth.]
[analog horror: the notebook is neat. That is the worst thing in it.]
