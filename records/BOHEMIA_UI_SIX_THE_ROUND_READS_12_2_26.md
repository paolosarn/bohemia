# BOHEMIA -- THE ROUND READS AT A GLANCE (UI SIX, 12/2/26; VAMILY rule 504(a)(c)(d), 506(b); rules 433, 441, 461(c), 495)

The coordinator's routine to UI SIX: 'build that reading: on the map and the town screen, at a glance on a phone, which towns have new men,
new jobs (504(d): they run out) and new stock, and when, and the big places' bosses' jobs locked behind his clout (506).' UI FIVE's
handoff (records/BOHEMIA_UI_FIVE_THE_ROUND_OF_THE_TOWNS_HOW_IT_READS_12_1_26.md) asked for the clock's one interface and how it reads.

BUILD 12/2r - THE ROUND READS. VOTE card ui6-the-round-reads-12-2 (STAND-IN). Gate THE ROUND READS (new, in the suite).

## 1. WHAT HAPPENED THIS ROUND, HONESTLY (the clock was built three times; two of them stand)

At the start of the round (main 666f2d05c) there was no clock on main: searched engine/, slices/, records/target/bb/; WORLD 19 and JOBS 3
had no block on it. Rule 12 (a dependency is a premise, not a gate) said build, so this lane built a clock, the refills on it, the jobs
running out, the reading and a gate (28/0, plants red), and ran the jobs' and the phone's neighbours (all green or main's own reds).
WHILE IT RAN, WORLD 19 shipped the clock (612bdab43, BUILD 12/2l THE ROUND OF THE TOWNS: engine/bohemia_town_clock.js, the same file
name, the men on it, the stock on ECONOMY SIX's shopClock, the map's plate 'REDS · NEW MEN', a held finger, the keeper's words) and JOBS
3 shipped the jobs running out (3bf99c655, BUILD 12/2p: the takes on the same module, boards 1/2/3, the keeper's and the board's lines).
RULE 495 (one owner a thing): their clock, refills and run-out stand; this lane's copy of all three was thrown away unshipped (kept as a
patch in the session's scratchpad only) and the reading was rebuilt on their module. THE LESSON FOR THE FLEET: when the coordinator
hands one interface to two lanes in the same hour, the second lane to start should re-fetch main every hour; this lane fetched at the
start and at the end, and the end was two ships late.

Two things this lane's first build found that THEIR build also found and fixed the same way (so they are measured twice): the map's day
turns at 22:00 while T.min runs to midnight (T.day * 1440 + T.min jumps +1441 then -1320; the day loop's DAY.day * 1440 + DAY.min is the
one count that only goes forward; JOBS 3's now()), and the hall's week key (Math.floor(day / 7), every town on the same day).

## 2. WHAT WAS MISSING ON MAIN AFTER THEIR TWO BUILDS (measured on f15632b2d)

- AT A GLANCE IN A TOWN: nothing. The phone said the town's name; the men's day was in the hall keeper's mouth, the stock's on the shelf's
  head, the jobs' on the board's line: three buildings to open to know three things.
- THE JOBS ON THE MAP: the plate said NEW MEN and NEW STOCK; new work only in the held finger (townJobsLine).
- 506: the board's 'MORE WORK HERE AT 250 FOLLOWERS' line (JOBS 11/18) and nothing else; 506(b) itself is the next fresh JOBS's (JOBS 3's
  handoff).

## 3. WHAT IS BUILT (on their clock, never a copy)

- THE PHONE'S TOP LINE IN A TOWN (slices/bohemia_phone.js __THE_ROUND_READS__, the status line's .rd3): a man (the hall), a pinned note
  (the board) and a crate (the shops), one picture each (slices/bohemia_ui_materials.js ROUND_GLYPH: the same pixels as an SVG on the
  phone and on a canvas), the way a phone's own top bar carries its notifications.
  LIT GOLD (a beat's flash, once) when it came in since his last visit: men and stock are what his map's plate said as he walked in
  (LOOP.arrived, taken in loopOpenTown before WORLD 19's visitedSeen writes this visit down); the note is lit while the board holds people
  he has not read (JOBS 3's BohemiaBoardShelf.news). DIM with the days to the next ('2D', BohemiaTownClock.next less today) otherwise.
  The note's number is the people on the board (the same pick the board, the phone's board and the map make); run out, the hours or days
  to the next job (the board's clockOf: next, else the board's turn).
  A RED PADLOCK at a fortress whose bosses' work waits for his name (BohemiaBoardShelf.waits, the board's own CLOUT needs). 506(b)'s face
  and rank gate are JOBS's next build; the padlock reads whatever waits() says, so it follows.
  A TAP says it in words under the line for four seconds (the boss verb's paper; rule 433, a detail when he asks): 'NEW MEN DAY 3',
  townJobsLine's '2 JOBS · NEW JOBS IN 1 DAY 18 HRS', 'NEW STOCK TOMORROW', 'THE BOSSES' WORK WAITS FOR 250 FOLLOWERS'. Draft.
  His own place never wears it. The map works it out (townRound, BOHEMIA_CITY_WORLD.html) and hands it to the phone in P.state().round.
- THE MAP'S PLATE SAYS NEW WORK (townWorkNews beside WORLD 19's townNewSince): a town he has been in whose board has people he has not
  read since he read it: 'ANARCHISTS · NEW MEN, STOCK, WORK' (the plate's words shortened from 'NEW MEN, NEW STOCK' so three fit). Kept ten
  map minutes and until he takes, drops or reads a job (it is asked of every plate every frame). Words, not icons, on the map: rule 86.
- A test hook, BohemiaSettlement._sheet(k) (a building's sheet as his tap opens it), beside _hall.

## 4. THE GATE: THE ROUND READS (gates/the_round_reads_gate.js), 21/0 on the demo upright and on its side and the alpha upright

R1 three pictures inside the line; the man's and the crate's days the clock's own (BohemiaTownClock.next); the note's number the people on
that town's board when he opens it. R2 the day loop moved past the men's refill: the plate says NEW MEN and walking in the man is lit; out
and in again the same day it is dim with its days. R3 every job taken: the board shows nobody and the note shows the time (4D). R4 a read
board, past its turn: the plate says WORK; a town never visited is its bare name. R5 a fortress: the padlock, the FOLLOWERS in words. R6 a
tap: NEW MEN, its jobs, NEW STOCK. R7 nothing threw. PLANTED (demo upright, no service worker): the marks never painted (R1 red) and the
plate deaf to the board (R4 red): 2 red.

## 5. THE NEIGHBOURS, RUN ON THIS TREE (rule 13(a)); each alone when it went red under load

THE ROUND OF THE TOWNS 8/0 (its C3 counts two of the clock's readings on the map; townRound asks next(), not of()), THE JOBS RUN OUT 14/0,
THE PHONE 268/0, THE CLOCK UP TOP 22/0, THE DAYS ONCE 59 ok/0, HIS MAP 42/0 (41/1 under load, F6; main 41/1 F2 the same hour), and on the
first build (the same phone, board and map paths): THE BOARDS ALWAYS HAVE WORK 24/0, GET IT BACK 6/0, THE KINDS HE MEETS 7/0, THE ROAD AND
THE LINE 7/0, THE WORK SPANS HIS STRENGTH 6/0, A JOB HAS ONE DOOR 4/0, NOTHING POPS UP 23/0, THE NARROW STRIP READS WHOLE 7/0, THE GUNS
GROW UP 35/0, EACH SLOT ITS OWN PICTURE 29/0, THE PRICE AT A GLANCE 7/0, NOT EVERY TOWN HAS THE SAME STUFF 13/0.
RED ON MAIN, THE SAME HERE, NOT THIS LANE'S: THE TOP IS ONLY RESOURCES 65/2 (a road fight's door), ONE HUD EVERYWHERE 57/5, A NAME FADES
3/1 (N3: NEW GAME on its side keeps the old records), THE PHONE'S BOARD 7/11, THE NAMES WIRED IN (armsWord is not defined), THE BOARD'S
QUESTS ARE PEOPLE (main 12/5), THE JOBS' PART 5/3, EVERY JOB KIND 36/1.
NOT MEASURED ON MAIN: THE NEW KINDS (past ten minutes alone on main; on this lane's first tree 8/3 under load, its demo walk alone 10 of 10
jobs paid; P3 'the card tells the truth' is the fights' words, not this lane's).

[bb Battle Brothers shows none of its timers: you learn 2 days and 3 days by playing; his ask was to make them plain, so ours says them
where he already looks, the phone's top line]
[analog horror: three little status lights on a cracked phone, the kind that blink when somebody left you a message you are afraid to play]
