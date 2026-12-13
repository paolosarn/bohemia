# SAY LESS ONE (12/13/26): SAY LESS AND LET HIM SCROLL, ONE REST BUTTON

VAMILY rules 643 and 642, ask row 1160. TAB: RUN (any town: the clinic, the hall, the smith, the bar, the barber, the stall, the yard,
the lot; and your camp).

PAOLO 12/13, a screenshot of the clinic after one tap on the doc: 'See look at this bro I just clicked the doctor one time and the UI
still like that shit that I hate bro so much description for nothing a bunch of icons and UI garbage for nothing when in doubt allow
me to scroll down, bro I'm so confused why it's so difficult for you to understand this for all you guys for all stores for everything
in the settlement.'
His VOTE tab notes 12/13: 'I dont like the additional camp ui bro remove that 1 hour til morning til healed' and 'Nah i hate this ui
addition it will stop time when ur fully healed. Click the heal button at the bottom right again and it goes until next morning of
something it only stops every morning'.

## 1. HOW IT WAS MEASURED (rule 643's 'measure first')

tools/bohemia_say_less_measure.js on HIS LATE SAVE (tools/bohemia_coordinator_late_save_eyes.js's: day 52, 44,000 batteries, ten
killers), three of his men struck down with a fresh wound each and scars from two older fights (his screenshot's shape), then EVERY
screen a settlement opens in six towns of every size (Church, Caravans, Colorful, Anarchists, Blues, the Cartel) and his camp, on the
phone upright (390 x 844), on its side (844 x 390) and his widescreen (1920 x 1080) (standing screen law 17). For each sheet: every
word, every box (anything with a fill, a border or a shadow), every button, every picture, every line cut with '...' (an ellipsis, a
clamp, or the dots), the keeper's line (its words, its sentences, cut or whole), what scrolls, and every word under the glass where
nothing scrolls. The full lists (every word of every sheet, before and after) are the JSON files in records/target/say_less_one/
(before/<size>.json, after/<size>.json). The BEFORE at the two other sizes was taken from a clean copy of main 6cc7c682d, so no edit of
this round is in it.

## 2. WHAT WAS WRONG, BY MEASUREMENT

- THE CLINIC was the worst screen in the game: 244 words and 15 boxes for three hurt men; the doc's line cut with '...'; and 25 lines
  (34 on his phone sideways, 12 on the laptop) UNDER THE GLASS WHERE NO FINGER COULD REACH: the sheet was locked. Per man a riveted card:
  the wound's id in capitals (PIERCED_CHEST: the name table never answered), a bead a day, NO PENALTY / 4 DAYS / CLINIC > / NO PENALTY /
  2 DAYS, SCARS FOR LIFE and a bead a knockdown, '-5 MAX HP FOR GOOD. NEXT ONE: -1 OR -2 MORE.', 'Scars cost nothing in a fight. The
  clinic cannot touch them.', the price, then 'Treat X: 4 days to 2, half the wound' and the price again. Exactly his screenshot.
- WHY NOTHING SCROLLED: slices/bohemia_ui_no_scroll.js (UI 9, rule 402, 11/7: 'scrolling is fucking illegal') dresses every town sheet
  dense and, when it still does not fit, takes words off in two more steps (ns-d2, ns-d3), clamps the keeper's line to one line, LOCKS
  the sheet (overflow hidden) and puts its scroll back to the top on every move. A sheet longer than that simply lost its bottom.
  Rule 643(c) (12/13) is newer and says the opposite for every screen of a settlement: newest date wins.
- EVERY KEEPER said two or three sentences (the town's news, then where the men came from, then the clock).
- THE CAMP told him what he was watching: 'AN HOUR A BEAT WHILE YOU REST', 'YOU BINDS A CUT BY THE FIRE / DESI CLEANS A GUN', 'THE NIGHT
  COSTS 41 BATTERIES   677 NIGHTS LEFT LIKE THIS'; its follower grid cut eleven trades with '...' (PAYMAS..., BLACKS..., CARTOG...) and
  put a dead NOT YET box under every follower not earned yet.
- THE LIMIT LINES ('More room: a hand cart at camp, 12 more for 100 batteries.' with a bag of 0 of 36; '8 more can join. Hire at a town
  hall.' said IN the hall) explained a limit he was nowhere near.
- THE WAIT MENU (1 HOUR, TILL MORNING, TILL HEALED) was off the glass since rule 606 but still in the game, hidden, a switch away.

## 3. WHAT CHANGED

RULE 643 (slices/BOHEMIA_SETTLEMENT_SCREEN.html, slices/bohemia_ui_no_scroll.js, engine/bohemia_implant_clinic.js, the words files):
- THE CLINIC (__SAY_LESS_THE_CLINIC__, clinicRow): one row a man: his face (the crew's own, slices/bohemia_crew_tile.js; no stand-in
  head where his face is not known, law 15), HIS NAME, the wound's plain name ('Pierced chest'), '4 days to 2', and TREAT with the
  price. Nothing it cannot treat: no scars, no beads, no boxes, no rule said. What the wound costs him now and after the clinic
  (every penalty halved) is ONE TAP on the row's words away, a single line under it, and only when it costs him anything. The patch is
  one button: 'Patch them up  +187 blood' and its price. The parts shelf: 'PARTS' over the five boxes; the hint paragraph and 'NO PARTS
  HERE. A PLACE THIS SIZE NEVER GETS THEM' are gone (a clinic with no parts shows no shelf). The doc says one sentence. The riveted
  card is deleted from the clinic (the crew screen's marks, rule 582, still read the same injuryOf).
- THE SHEET SCROLLS (643(c)): a settlement's sheet takes the dense dress and no step past it; when its rows do not fit, it scrolls, and
  its scroll is his (never put back to the top). No word is taken off, no line clamped. The shop's fixed screen (rule 625(d), STORE
  THREE) is untouched: its shelf and bag scroll inside themselves as before.
- THE KEEPER'S ONE SENTENCE (643(d)): the keeper's line is never clamped; every town's news is its first sentence (firstSaid); the bar's
  news down the road the same; the board's keeper the same (his replies stay whole); the hall says who wants work and when more come in
  ONE sentence ('Men from the dye works and the winery want work, more come looking on day 54.'; a place beside the town that burned
  keeps its own short line); the barber 'Who are you becoming?'; the lot 'We search the block.'; the yard 'Pick one and my veterans will
  drill the shit out of him.'; the stall 'I buy and I sell, no haggling, mijo.'; a shop its first sentence, 'My shelves are empty.'
- NO EXPLANATION (643(b)): the bar's 'The crew's spirits come up a step. X likes you a little more.' after a round; the stall's 'TRADE
  GOODS: BUY WHERE IT IS MADE, SELL WHERE IT IS NOT' (now 'TRADE GOODS') and 'More in the back, dearer.'; the barber's mirror's
  'your skin, your cut, your colour, your beard'; the hall's 'MELEE' / 'GUN' beside a weapon that says it. The limit line under a
  limit is said only AT the limit (a full bag, a full company, every follower's place taken), which is 635(b)'s own example.
- THE RETINUE (the hall's and the camp's): a follower's row says one thing (one not earned yet his count, '0 OF 4 CARAVANS'; one earned
  the first thing he does, 'The crew eats for less'); all of it is a tap on his face away. The camp's grid: wide enough that every trade
  stands whole, no dead NOT YET box (a follower not earned yet is his face, dimmed).
- THE CAMP: 'We rest here.', 'The hurt need the rest.', 'Everything we own rides on this cart.'; the clock line without 'AN HOUR A BEAT
  WHILE YOU REST'; '41 BATTERIES A NIGHT   677 NIGHTS LEFT'; no list of what each man does (it is on the ground in front of him).
- A SERVICE A TOWN LACKS IS SIMPLY NOT THERE (his vote, ask row 1154): no shelf and no sign for parts a clinic lacks; the sick town's
  line never says 'we have no doctor'. The shut shops' shutters and red X's (his 'floating garages') went with WORLD 33 (rule 620,
  12/12); measured again here: none on any town of the six.

RULE 642 (engine/bohemia_wait.js, slices/BOHEMIA_CITY_WORLD.html __ONE_REST_BUTTON__):
- The wait strip (slices/bohemia_wait_strip.js) is DELETED, file and include, and 1 HOUR with it. The map's strip plumbing (waitPost,
  BOHEMIA_WAIT_PICK, campWaitPick) is deleted.
- His ONE heal button (the phone's, bottom right; T on a keyboard), campHealPress: not resting, a tap makes camp (or rests in the town)
  and the hours run TILL HEALED, stopping by themselves the moment every man's hit points are back; stopped, a tap runs on TILL MORNING
  (TILL HEALED again while a man is still down); while the hours run, a tap stops them (his man says so; the phone's HIT THE ROAD is the
  way back). LEFT ALONE, EVERY WAIT STOPS AT THE MORNING: TILL HEALED stops at the next 06:00 if the hit points are not back by then
  (found and fixed on the way: the camp's healing check never asked the wait engine, so past 06:00 the clock crept a minute a beat).

## 4. BEFORE AND AFTER (words / boxes / lines cut / lines lost under the glass)

AFTER_TABLE

## 5. GATES

- NEW: SAY LESS AND LET HIM SCROLL (gates/say_less_and_let_him_scroll_gate.js, in the suite): his late save at the three sizes, three
  towns and the camp: S1 nothing cut, S2 nothing lost, S3 the keeper's one sentence, S4 the clinic's row, S5 the camp says less, S6 no
  wait menu, S7 a service a town lacks is simply not there, S8 nothing threw. --plant puts the old squeeze back and goes red.
- RE-AIMED to the newer rule, each with its reason in the file: THE CLINIC HALVES BOTH (C2 is the row, the halving a tap away; 12/0),
  THE WAIT WORKS (rule 642: N1 the two waits, W3 the second tap, W4 and W5 the heal button, W6 no wait menu, W11 left alone it stops at
  morning, W10 gone), THE RETINUE R6 (the list scrolls, never a trade cut; no dead button), THE PLACES BESIDE A TOWN and THE ROUND OF THE
  TOWNS (their source checks of the hall's one sentence; 13/0, 8/0), THE KENNEL AND THE YARD OPEN S4/A4 (no 'no doctor').

GATES_LINE

## 6. ROUTED, NOT DONE HERE

- THE YARDS (his votes 12/13, ask rows 1153 and 1154: 'it gave more personality'; 'sometimes the before and sometimes the after'):
  NOT DONE THIS ROUND. WORLD 29 (12/6) rewrote COOK EIGHT's yard() in tools/bohemia_cook8_the_shops_read_12_4_26.py into the container
  gym and re-rendered the Network, the Remnants, Caravans, the Mob and the Cartel with it; main's history before 12/13 is gone (the root
  commit), so the outdoor pictures cannot be checked out. THE WAY: bring COOK EIGHT's open pen back as yard_open() beside the gym (its
  look is in the tool's own header, lines 24 and 25: a sand square in a post-and-rail fence open to the street, tyre dummies with arms,
  a tyre run, a pull-up frame, the man-shaped target on its stand, a rack of practice poles, the dummy with a television for a head);
  render the Network, the Remnants and the Cartel with it (wide and tall, day and night: WORLD 29's HOW in handoffs/WORLD_FOURTEEN.md,
  about 11 to 23 minutes a town on this box), then ship, then the dead-signs build; for Caravans and the Mob render BOTH and let the
  town screen pick one per game from the save's seed (the Mob's pictures carry ARENA THREE's pit, so its 'before' is a new render with
  the open pen, never the old file). Owner: WORLD (or a YARDS ONE lane).
- THE HALL'S ROW still says a weapon's reach ('1 TILE', '1-6 TILES · 1 RD') and the trait's amount ('-10' beside the stat that already
  shows it), and its tile carries the first name beside the full name: four gates (THE HIRE SHOWS THE WHOLE MAN, THE TRAIT BEFORE YOU
  HIRE, STATS ARE BARS IN HIS ORDER, HIS STARS PLAINLY) hold those pieces to earlier rulings; SWEEP THREE and UI own the hall row.
- THE BOARD's client rows ('COME BACK', 'PAID THERE', the client's long title 'WHO RUNS THE CHURCH'S SOUP LINE') and 'Held: 0 of 2
  contracts.' (read by nine gates): JOBS.
- HIS PLACE: YOUR PLACE ONE is rebuilding it now (rule 645); not touched.

[bb Battle Brothers' temple: a list of the wounded, each a portrait, the injury and its price, one button; its market and its hiring
screen a short list of pictures and prices you scroll. Nothing explains itself on the row; a held finger shows the tooltip.]
[analog horror: less paper on the glass leaves the town's own picture and the VHS tape in sight; the doc's row reads like a ward's
clipboard, a name and a wound, nothing more]
