# THE SAUSAGE MAKER: WHAT HE FINDS AFTER (MORBID ONE, 12/18/26, cooked before it is built: VAMILY rule 556)

VAMILY rule 675 (BRUTAL, OUR OWN WAY), ask row 1328; rule 674(g); rule 672 (SEE IT THROUGH). The tone is the brutal bible's
(records/BOHEMIA_MORBID_ONE_THE_BRUTAL_BIBLE_12_18_26.md). The line it extends: records/BOHEMIA_QUEST_LINES_TWO_THE_SAUSAGE_MAKER_
COOKED_12_6_26.md, live in records/target/BOHEMIA_QUEST_LINES.json. This page is written before the first build commit and cited by it.

## 1. MEASURED FIRST (main 4f953457f)
- ONE hand-made quest line is live: the_sausage_maker, 16 beats, 5 endings (partner, read_in_the_row, buried, hush, he_ran).
- EVERY ENDING STOPS THE WORLD. engine/bohemia_quest_lines.js: an 'end' empties the line's threads and here(), choose() and places()
  return nothing for an ended line. After the last choice he gets one to three feed posts and then nobody in that town ever speaks of
  it again. The phone's slot says DONE and one sentence, for good.
- THE FEED FORGETS THEM TOO: the posts go through BohemiaFeed.mouth, which keeps twelve in memory and saves none.
- NOBODY'S FATE IS DATA. Whether Wendell is alive, where Ines is, what became of Curtis: none of it is recorded anywhere.
- The step that he asked about (ask row 1000, rule 574: 'How am I supposed to do this?') still says 'tap the bundle they leave on the
  map'. Since 12/15 the way is HARVEST on the fight's end screen (the tarp on the map still works). And 'two dead fill a sack' is no
  longer true: one man is one sack of about 24 kilos (carcass.json kg_a_man 70 x meat_share 0.35, engine/bohemia_harvest.js cutsFor).

## 2. THE RESEARCH (how the best did it, and the real floor)
- BATTLE BROTHERS FIRST (reference/library/battle_brothers/, rule 499(h)): its events remember. A choice sets a flag and a later event
  reads it days on; a contract's end changes the town (a situation for a week: raided, well supplied); its dead stay dead and its
  world never explains itself. What makes it great: the consequence arrives LATE, when he has stopped thinking about the choice, and
  it arrives as a fact, not a verdict. What makes bad versions bad: an epilogue card that sums up and grades him.
- THE QUEST LIBRARY (rule 35; a turn's shape, never a story): questbook #04 (every path costs someone), #133 W3 (the exit costs
  more the later he takes it), #110 (the world runs on it as logistics). All three say the same thing about endings: the best
  ones are a place he walks back into.
- THE REAL FLOOR, from memory (this box cannot reach the web; nothing here is quoted):
  HANS GRANS, Hanover, 1924 to 1926: Fritz Haarmann's young companion, who sold the dead men's clothes. Sentenced to death as an
  accomplice; retried after Haarmann wrote that he was innocent; given about twelve years; walked free and lived on in the same city
  for decades. The courts did all three things to the same young man: death, a sentence, and a life next door. That is the hard
  choice here, and history never settled it either.
  KARL DENKE, Muensterberg, 1924: the town had eaten at his table and bought from his stall. After the ledger was found the town did
  not hold a reckoning; it wanted to stop being talked about. (Ours: the stall reopens Thursday under new paint.)
  LENINGRAD after the siege: the people who lived did not tell it, and the files stayed shut for most of a lifetime. (Ours: what the
  survivors will not say; Doris 'did not ask'.)
- CROSSED, THE TONE ONLY (rule 675, the 12/13 study L3, L4, L6): no clean choice; the survivors are the horror; a kind act has a price.

## 3. THE DESIGN: WHAT HE SEES, HEARS AND DOES
THREE DAYS AFTER ANY ENDING (a week after the two endings that pay him weekly), with no warning:
1. The Mob's town (or the Church's) gets the quest's ring on the map again, and the phone's slot stops saying DONE and says where to go.
2. He walks in. A person he already knows stops him on the road's own mouth card (a face talking, never a pop-up) and tells him what
   happened after, flat: a count, an object, what they did not ask. Two answers, both lead on.
3. A second person asks him ONE HARD THING. Two or three answers. Each costs somebody: a man's life, a weekly payment, a town's
   opinion, batteries, or a stranger in his own tent. No answer is marked good. Nobody says which was right, then or later.
4. He walks away. Hours or days later one post lands on the phone's feed from somebody on that row. It reports. It does not judge.
5. THE WORLD KEEPS IT. The next time he walks into that town, the person who is still there says one line, once; or somebody else
   says who is gone. The phone's MAIN QUEST page keeps the faces: a person who is gone is dimmed, and what became of them is written
   under the ending. If he took a man in, that man is in his crew screen with a name and numbers.

BY ENDING (every line is in the data file, draft:true):
| the ending | what he finds after | the hard choice | what each answer changes, for good |
|---|---|---|---|
| THE MOB READ THE BOOK | Doris: they made him read all thirty-one; the stall reopened Thursday, new paint, same links | Sal has Curtis, twenty-two, in the cold room: the row, the Church's spade, or your company | Curtis gone and the Mob pleased; Curtis digging in the chapel yard, the Church pleased and the Mob not; Curtis a man in your crew and the Mob not |
| THE CHURCH DUG THE ROWS | Amos: nine of thirty-one rows filled; Wendell sent real flowers; he is still open | Ines is back in his line with a kitchen knife and needs Sal looking away for one minute | Wendell dead and Ines taken by the Mob, the Mob against you; Wendell dead, Ines home, 80 batteries to Sal; Ines home and Wendell open at six |
| WENDELL PAYS YOU | Curtis with the week's money: thirty-four rows now, a grey coat is thirty-two | Curtis found his own weight on the last page and asks to come with you | Curtis in your crew and the weekly money stops; Curtis sent back and gone, the money stays; 20 batteries of bus fare and he does it again in Barstow |
| WENDELL RAN | Doris: a charging stand where his stall was; thirty-one people's clothes she cannot sell or burn | He sells links on the Caravans' lot and dares you to tell them what they ate all week | The lot burns his stall and likes you less; he pays you weekly again; or he stays and hires |
| YOU BRING HIM ONE A WEEK | Your best man: last week's man had a brother on today's bus, with a photo | Your men will not do the walk again | You do it yourself and the Church hears; you quit, the money stops, another crew starts Tuesday; you pay the brother's fare home and keep going |

WHAT IS NEVER SHOWN OR SAID (the studio's lines): no act on a body, no child harmed (every new victim is a grown man; Teo stays a
name on a row), no sexual violence, no verdict. The gate BRUTAL, OUR OWN WAY reads every one of these lines.

## 4. THE MACHINE (engine/bohemia_quest_lines.js, slices/bohemia_quest_lines_map.js; a modder's row, never code)
- after { ending: { open: [ { beat, after_h } ] } }: beats that open once the line has ended that way, counted from the ending.
- a beat marked hard: true is a hard choice (the gate holds every option of it to a real cost and a story sentence).
- new effects: fate { who, to } (a person's fate, from people.<id>.fates: gone, here at a place, or ours, with one standing line);
  man { who, bg } (that person joins his company through the road's own door, slices/bohemia_road_events.js apply);
  untithe (the weekly payments stop); then (one sentence added to the ending for good). A choice may ask room (a free place in the crew).
- an ended line with an aftermath waiting is served like a running one (here, choose, places, the tracker); it never blocks the next
  main quest; when its last thread closes it is over.

## 5. SEE IT THROUGH (rule 672): the data this reads and writes, and the old saves
READS: the line's record (localStorage bohemia.questlines.v1: outcome, ended, threads, tithes), the clock, the town he is in, his
purse, his crew's size. WRITES: the same record (after, fates, stands, then, threads, story, tithes), his purse (bats), a town's
opinion (the job system's hear), bohemia.hired.v1 (a man joins), the phone's feed.
OLD SAVES: (a) a save that already ended the line has no 'after' in its record: the first tick opens that ending's aftermath, counted
from when it ended, so a line finished long ago shows it on his next walk into that town; (b) a save mid-quest keeps every thread,
flag, thing, post and payment it had: no beat was renamed or removed, only three step lines and two waiting lines changed words;
(c) a record from before this build loads with fates and stands empty; (d) a weekly payment already running keeps its next date.
THE TABLE OF REAL NUMBERS (before and after, on his late save) is in the build's record.
