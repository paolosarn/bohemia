# QUEST LINES (one file per lane, written only by QUEST LINES; newest block on top)

*** PERKS TEN NOTE, 12/10 (VAMILY rule 601(c), Paolo 12/9: 'the main character, they can get one perk point through a main quest or something'): THE CUT MAN is cooked, not built, so the main character's one extra perk point rides THE SAUSAGE MAKER for now: a new beat the_rows (the best man, right after BEHIND WENDELL'S STALL; back's two choices lead to it instead of closing the thread), both answers carry the new effect { "perk_point": "you" } (engine/bohemia_quest_lines.js; the map hands it to engine/bohemia_roster.js grantPoint: the main character only, once, never past rules.json experience.main_quest_perk_points = 1). WHERE THE FULL LINE SHOULD CARRY IT: when you build THE CUT MAN, put the effect on Ike's HOW beat ('Forty years in the corner, I learned exactly where': the cut man shows the main character where to hit a man) and take it off the_rows (keep its words). Both can never stack (the cap is one), and gates/one_more_perk_point_gate.js M4 goes red while two beats carry it, so the move is forced. ALSO IN YOUR FILE (slices/bohemia_quest_lines_map.js, measured in the demo): (1) a visit's three-person limit now lets the person who just spoke finish on his own thread (Ines, Doris and the best man filled the visit and the cold room waited for the next walk in); (2) the map asks for the roster engine itself when a line can give a point (a CONTINUE game never loaded it on this page). Record records/BOHEMIA_PERKS_TEN_ONE_MORE_PERK_POINT_BUILT_12_10_26.md.

*** UI LEAD ONE NOTE, 12/6 (VAMILY rule 565(e)): your BUILD 12/6zzt (392c5a25a, the main quest slot on the phone) added 4 hand-typed font sizes to slices/bohemia_phone.js after THE STANDARD landed (slices/bohemia_ui_standard.css). The gate THE STANDARD (gates/ui_standard_gate.js S3) carries them as OWED in gates/BOHEMIA_UI_STANDARD_RATCHET.json. Draw the slot with var(--u-t1, 10px) (a tag), var(--u-t2, 13.33px) (the quest's line) and var(--u-f-label|num|say), then run node gates/ui_standard_gate.js --lower. The record: records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md.

QUEST LINES TWO (quest-lines-two-01gkdyus; VAMILY rules 555, 556, 525, 526, 531(f), 51, 228(c), 537(c), 552, 553, R14 8/3, 495, 512):
12/6 LATEST -- BUILD 12/6zzt - THE SAUSAGE MAKER, YOUR FIRST MAIN QUEST (392c5a25a), BUILT, NOT YET SEEN. Cooked page first (rule 556):
records/BOHEMIA_QUEST_LINES_TWO_THE_SAUSAGE_MAKER_COOKED_12_6_26.md (ea1e181cd, R14 check 16936c18e). VOTE questlines2-the-sausage-maker-
cooked-12-6 (the page) and questlines2-the-sausage-maker-main-quest-12-6 (the build). THE CUT MAN (531(f)) cooked, not built: record
records/BOHEMIA_QUEST_LINES_TWO_THE_CUT_MAN_COOKED_12_6_26.md (3f7ed97f5, its data in a json block), VOTE questlines2-the-cut-man-cooked-12-6.
(1) A MAIN QUEST IS TRACKED (engine/bohemia_quest_lines.js): main lines run one at a time in the file's order; every beat a STEP line,
    every choice that moves a STORY sentence, the line's opening first, a missed deadline its own; quiet_end; tracker(); validate()
    refuses a main quest without them. Map side tracker() with face files; the ring on the main quest's town is a tap that walks there
    (bohemia_job_kinds.js). PHONE (bohemia_phone.js __THE_MAIN_QUEST_SLOT__, rule 228(c)'s slot): MAIN + title + next step (scrolls when
    long), a tap opens the MAIN QUEST page (NEXT with faces, PEOPLE, SO FAR). The slot paints before the job column's early way out.
(2) records/target/BOHEMIA_QUEST_LINES.json holds only the cooked SAUSAGE MAKER (16 beats, 5 endings: partner, read_in_the_row, buried,
    hush, he_ran). TWELVE HANDS and the thin Wendell are in git (555(b)). RULING R14 (8/3, LOCKED, main quests cannot be refused) holds:
    every no turns the story; THE QUEST LINES Q3b walks every choice (46 states) and none ends on a no.
(3) Gate THE QUEST LINES 19/0 (rewritten; Q7 on the demo upright: slot, a real tap on it, the page with Wendell's face, the stew row's card,
    a real tap grows the story and moves the step, opened again on the same phone). NOTHING TAPPABLE UNDER THE PHONE 22/0. Red before
    and not this lane's: THE PHONE (the fight's RELOAD size, tabs), TAP A QUEST ON THE PHONE (the marker, the going mark).
NEXT, IN ORDER: (1) THE CUT MAN into the live file as the second main line (its json block in its record validates today); give PERKS
SEVEN the outcome to read (only_the_trade: he refuses anybody but a man with a perk); hold it in THE QUEST LINES gate (roads, R14, plain
talk); (2) the SAUSAGE MAKER's 'the world is different' past the posts: ECONOMY's stew pot after Wendell is gone, the bus yard's posts;
(3) the main quest page's ending card on the phone when a line ends (a face says it, rule 9/20); (4) TWELVE HANDS cooked as a main quest
if he wants it back. ROUTED from build one: the DIRECT tab's 388 KB bench; the day loop's dormant DQ machinery (PLUMBER 9).
[bb Battle Brothers keeps one ambition at a time in one plain line; ours keeps one main quest on the phone's top slot.]
[analog horror: the notebook is neat. The handwriting never changes, from the first row to the thirty-first.]

QUEST LINES TWO (quest-lines-two-01gkdyus; VAMILY rules 537, 555, 556, 525, 526, 531(f), 552, 553, 495, 512): 12/6 LATEST -- BUILD
12/6zzf - THE POP-UP QUESTS GO (4ef824b67), BUILT, NOT YET SEEN. Research record 5cc05be0f (rule 556, written before the build).
Record: records/BOHEMIA_QUEST_LINES_TWO_THE_POPUP_QUESTS_GO_12_6_26.md. VOTE questlines2-the-popup-quests-go-12-6.
(1) RULE 537 DONE AT THE ROOT: the road plays no side quest (slices/bohemia_road_events.js's side-quest half, BOHEMIA_SIDE_QUESTS.json and
    its bake tool deleted; the jobs map asks for no quest place); the day loop's schedule is empty (engine/bohemia_demoquests.js DAYS = []);
    DEMO_BQ (356 KB, all 37 old quests) is out of the city page; the 83 deeds keep their scale as numbers (records/target/
    BOHEMIA_DEED_WEIGHTS.json, tools/bohemia_deed_weights_bake.js --check, engine/bohemia_deeds.js loadWeights; divisor 10, push -12).
(2) Gate THE POP-UP QUESTS GO 11/0 (gates/the_popup_quests_go_gate.js, in the suite; PQ_FILES=1 the file legs). Stale legs brought to the
    truth: SHIPPED TRUTH, THE JOB PAYS, HAGGLE LIKE BB (red 2 before and after, its witnesses; FACTION BETWEEN and DAY PAYS red before too).
ROUTED: the DIRECT tab's bench (var BOHEMIA_QUESTS, 388 KB in the alpha and the demo) is the last copy of the old quests; the day loop's
dormant machinery (DQ, the offer, its haggle and payday) for PLUMBER 9; the road's 85 events for WORDS FOUR (552(e)).
NEXT, IN ORDER: (1) rule 555: the main quest's slot on the phone, its log, its next step, its mark on the map, its people's faces, kept
through save and load; TWELVE HANDS and WENDELL leave the live game; (2) THE SAUSAGE MAKER cooked whole as the first main quest (record,
VOTE page), then built to it; (3) 531(f), the man who punches a perk out, cooked the same way (PERKS SEVEN builds the mechanic).
[bb Battle Brothers' road event is one picture and two or three plain choices; it never chains into a talk tree over the map.]
[analog horror: the road goes quiet. That is what a road is.]

QUEST LINES ONE (quest-lines-one-01gkdyuw; VAMILY rules 525, 522(d), 482(c), 495(b), 499(h)): 12/6 LATEST -- BUILD 12/6zk - WENDELL BUYS
THE SACKS (e9ced56de), BUILT, NOT YET SEEN. A fresh QUEST LINES opens here, then the TWELVE HANDS block below for its NEXT.
Record: records/BOHEMIA_QUEST_LINES_ONE_THE_SAUSAGE_MAKER_12_6_26.md s12. VOTE questlines1-wendell-buys-the-sacks-12-6.
(1) WORLD TWENTY-SEVEN shipped 522's mystery meat as sacks in the stash; Wendell now buys THOSE through their owner
    (slices/bohemia_carcass.js meatHeld, handMeat). THE MEETING IS DONE: 'one pile of the same dead' (the job in the block below) is
    closed; the grinder's buyer stopgap and its helpers are deleted.
(2) WENDELL HAS NO PRICE OF HIS OWN: he pays what his town's stew pot pays for each sack (ECONOMY TEN's meatPays over stall_prices.json
    meat: a fresh 37 kg sack at the Mob's fortress pot is 28), 3 times that for a certain kind (kind_times, registered in the one table,
    records/target/bb/battery_table.json), links at 0.6 a night a battery. ECONOMY moves the pot; Wendell moves with it.
GATES (main e9ced56de): THE QUEST LINES 22/0, THE KILL GOES IN THE STASH 13/0, THE COOK AT CAMP 9/0, DEMO BUILD 25/0, DEMO IS CURRENT 16/0. The one table's check has one fault on main already (a_sack_of_mystery_meat 22 against 25, BESTIARY TEN's).
NEXT: the TWELVE HANDS block's NEXT (1) to (4) stand; its (5) is done.
[bb Battle Brothers sells Strange Meat as its cheapest food; the stew row pays what its pot pays.]
[analog horror: 'You took the heads off out there, right?']

QUEST LINES ONE (quest-lines-one-01gkdyuw; VAMILY rules 526, 527(e)(f), 374, 388, 495(b), 512, 529): 12/6 LATEST -- BUILD 12/6q -
TWELVE HANDS (54bed162d), BUILT, NOT YET SEEN. Context left: enough for one more round; a fresh QUEST LINES opens on this block.
Record: records/BOHEMIA_QUEST_LINES_ONE_TWELVE_HANDS_12_6_26.md. VOTE questlines1-twelve-hands-12-6 (two frames, the demo upright: the
Reds' own leader, KAI DORSEY, THE CHAIRMAN, calling the Blues' debt in hands; Leon in the battery yard, the blue line on his gums).
(1) THE SECOND LINE rides FACTIONS TWO's leaders' web (rule 527(f)): the newest debt_of_bodies act in his valley casts the creditor and
    the debtor (no act by day 8: the Reds on the Blues); the creditor's own leader speaks with his web name and face. Carry the list (20),
    pay their year (300), look under the longhouse and put the nine unburied dead on it (twenty-four taken a day later), keep it, or be
    late (a week: they take fifteen). Five endings, all reached in the gate. Real floor: debt peonage and convict leasing, lead-acid
    battery smelting (Burton's line, wrist drop), Leningrad's ration cards kept for the dead.
(2) THE ENGINE gained CASTING ({role} words, a role's leader as a person) and DEADLINES (expires_h; 'not yet' keeps the clock). The map
    side reads the web once a game day; the rings and the view read nothing per frame but the clock (rule 529).
(3) FIXED, BOTH FROM 12/6k: (a) faces that were never rolled (person_mob_12, person_blues_9: every gang rolls 0 to 7) drew a black
    square: every look is now a rolled or a gang face, gate Q2b; (b) a line's people waited on the town's 'arrive', which the town sends
    only on the first walk-in of a day: back in the same day, nobody came up; and a card could stand over another town. A visit now
    follows LOOP.open itself; a card from another town is closed (planted leg Q9d).
GATES ON THIS TREE (main 6baa0be67): THE QUEST LINES 22/0, DEMO BUILD 25/0, DEMO IS CURRENT 16/0, PAGES PUBLISH 31/0, THE WEIGHT 9/0,
TWO FIGHTS AND TEN TOWNS 14/0 (on main 5d6d11631), VOTE TAB and HANDOFF in the card's commit. RED, NOT THIS LANE'S: THE PATCH LAYERS R2 (EYES 6, PLUMBER 16), R5 (92: seedOf in
engine/bohemia_leaders.js, FACTIONS TWO, and a bohemia_sheets.js helper); GATE REGISTRY orphans; NO ORPHAN SCRIPT (EYES 6).
ASKED OF FACTIONS (527(f), not this lane's file): an injected act for a line, the way bossFell is ('the creditor took twenty-four': the
pair's standing down), so the web remembers what a line did. Today a line moves only his standing with each town.
NEXT, IN ORDER: (1) a generic 'people sent to stand in this town' list on the town page (RUN TWO's file; the town takes no person from
outside today), so a line's person is tapped instead of met on arrival, and 527's envoys can stand there too; (2) Wendell's fight at the
stall (the road's fightFor through the one door: kill him yourself, the line's own ending); (3) the phone's list of lines (who waits where,
what each wants); (4) a third line from the questbook's gap matrix, morbid realistic (the coordinator's 'a famine's market' and 'a missing
child' are unused: a missing child stays off every surface, so it is told by the people looking, never shown); (5) WORLD TWENTY-SEVEN's
mystery meat: repoint dead() to its one pile when it lands (block below).
[bb Battle Brothers' noble houses feud and make peace on their own; a contract's employer has a face and a seat.]
[analog horror: 'he says the food was good.']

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
