HOVER ONE (session_01GKDyuBYKrzm7RkzHebYBTs), opened 12/12 by the coordinator for VAMILY rule 618 (ask row 1086); written only by
this lane. 12/12 LATEST -- BUILD 12/12o - THE CARD UNDER THE FINGER. BUILT, NOT YET SEEN.
Record (research first, rule 556, pushed before the build): records/BOHEMIA_HOVER_ONE_THE_CARD_UNDER_THE_FINGER_12_12_26.md.
Pictures: records/target/hover_one_12_12/ (HOVER_ONE_THE_CARD_PHONE.webp, HOVER_ONE_THE_CARD_COMPUTER.webp; tools/bohemia_hover_one_shots.js
retakes them).

HIS WORDS: 'Battle Brothers, when I'm on mouse and keyboard and I hover my mouse over one of my crew members or over a settlement, it
will show me shit, do we have anything like that in place?' Then 'Go'.

WHAT IS LIVE:
- slices/bohemia_hover_card.js (BohemiaHover): ONE card, the same everywhere. THE STANDARD's ghost (about 40% black, scan lines, the
  colour late off its sides) over the world; a darker tape over the game's own screens (card.over 'ui', the crew screen), so it reads
  in the sun. The camera's white letters with the black edge, the label face for names, the number face for numbers. Grows with the UI
  SIZE (SMALL .92, NORMAL 1, LARGE 1.15, LARGEST 1.3) and the laptop's 1.2. A computer: the mouse rests 250 ms; onto another thing it
  swaps at once; off it, a click or the wheel, gone. A phone: a finger held still 350 ms (under Android's 400 and iOS's 500); let go,
  gone; a drift over 10 px or a second finger, gone and the gesture is the page's again. A hold that showed a card eats the click after
  it and the system's long-press menu. Placed off the thing's box, off the phone (#bohphone) and the top bar (#bmtb), inside the glass:
  below-right of the mouse first (Battle Brothers'), above the finger first on a phone.
- slices/bohemia_hover_map.js (the map, CITY_WORLD): asks the map's own BohemiaMapFinger.gather (the tap's rule). A TOWN: kind, HELD BY,
  TO YOU (the phone's RELATIONS band and number, NEVER MET), NOW (the living map's situations), SHORT OF (what they leave it short of),
  SELLS and WORK and what is new or when it comes (only once he has walked in; else 'Never been in'), a big house's bosses. HIS COMPANY
  (his crew's body): MEN of the cap, FOOD and MEDICINE as the top bar's own days, STRENGTH (BohemiaJobKinds.strength). A BAND
  (BohemiaWild), a ROAMING PARTY, THE HUNTERS: what, HOW MANY (Battle Brothers' words), AGAINST YOU (the skulls and the words), DOING,
  FROM. A BOSS: WHERE, HOW MANY, his skulls, BEATEN. The rest (a post, an envoy, a kill, a job, the raft): its name and what it is.
  His company's card answers on his body, head to knees; the ground at his feet is the pin menu's.
- slices/bohemia_his_map.js held(): the pin menu's held finger yields while a card is held (BohemiaHover.holding()); the bare ground
  and the right button open it as before (one line, WORLD's file).
- slices/BOHEMIA_FIGHT.html __THE_CARD_UNDER_THE_FINGER__: a man on the board: his name, LEVEL, the nerve face and its word (rule 605),
  ARMOUR and HEALTH bars, WIND for his men, his eight in BOHEMIAN order with his stars and HOLDS (his men only), his wounds, why his
  nerve moved. A held finger on a man is the card now (it was his weapon's card; the held strike square still opens that).
- slices/BOHEMIA_ROSTER_SCREEN.html __THE_CARD_UNDER_THE_FINGER__ (inside the page's own scope): a man under the mouse (his mood's
  face, his eight as the screen shows them, HOLDS, his wound and scars, why his mood moved, his kills); a piece in the stash or his
  slots under the mouse or a held finger (its numbers, NOW, CHANGE, every stat it moves). A finger held on a man keeps his kill card
  (rule 316, his own ruling 11/2): the card is the mouse's there.

GATES (BUILD 12/12o, rebased on SMALL TWO's 12/12n): THE CARD UNDER THE FINGER (new, gates/the_card_under_the_finger_gate.js, in the
suite) 13/0, --plant (the click after a held card not eaten) turns R2 red; DEMO BUILD 25/0; PAGES PUBLISH 31/0; MERGE DEBRIS 4/0; A TOWN'S
EDGE AND WASD 8/0; ICONS NOT NUMBERS IN THE FIGHT 8/0; NOTHING POPS, VOICES CLEAR 38/0 (N3's weapon card RE-AIMED to rule 618: a hold on
a man is the card now, so the leg opens the weapon card by its own hand as the kills card's leg does); HIS MAP: P1, P2, P6 went red on the phone (its held finger is placed as if the map's canvas
filled the frame from its corner, so it lands about 17 px off its spot: on his crew's feet one run, on a Blues caravan passing by the
next). Two fixes: his company's card is his body head to knees (the ground at his feet stays the pin's), and P1 RE-AIMED to rule 618 (a
held finger on a thing is its card, so the pin box is the bare ground's: the spot is a block nothing answers and off his body, the
finger placed through the canvas's own box). Then P1, P2, P6 green on both; computer 21/0; the phone's F2 and F4 (the dark back's shape
and the seen city's paint, painting measurements that pass one run and fail the next, nothing of the card on the glass) stay the map's;
one P5 miss on the computer did not come back on the next run. THE STANDARD 13/3,
main's three reds file for file (this lane adds no typed size: the card's letters are --u-t1/--u-t2).

NOT DONE / NEXT (if the coordinator reopens the lane):
- The crew screen's old mouse line (compareLine into #said) still says the comparison under the stash while the card shows it by the
  pointer: two places for one thing on a computer. Two gates hold the line (THE COMPANY SCREEN BATTLE BROTHERS SIMPLE 'hover', STATS ARE
  BARS C6/C8). Either the line goes on hover and those legs read the card, or the card skips pieces on a computer. His call by eye.
- The town shops (the settlement screen's stalls, the smith, the armourer) have no card yet: a piece there still answers with its own
  line and the held weapon card. Same module, one ask() in BOHEMIA_SETTLEMENT_SCREEN.html.
- The hire hall's men (the settlement screen) and the phone's crew list have no card yet.
- The town card's 'SHORT OF' reads the situations the living map rolls (sickness, refugees, raided); a town's stall need from the
  economy ledger is not read yet.
