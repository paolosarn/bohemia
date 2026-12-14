# SCAVENGE TWO -- EVERY LOT GIVES A TURN (12/14/26)

Ask row 1174(b). Paolo 12/14, on his laptop (1917 x 863) in Homeless: 'i try to search the lot which the minigame broke bc it didnt
allow me to play it just booted me out idk maybe there was nothing to scavenge'.

Owner of the scavenge game: SCAVENGE ONE's (634(e)); this lane only made it never close without a turn and made an empty lot say so.
Out of my system and untouched: the town screen's camera and layout (WIDE ONE, ask row 1174(a)), the cars' art (CARS ONE).

## 1. Reproduced, from his late save (tools/bohemia_coordinator_late_save_eyes.js's day-52 company), every lot at three sizes

Every place in the save: 4 of 13 have a scavenge ground (the camps: Colorful, Homeless, Trades, Volunteers; the towns and fortresses
have none, rule 634(c)). Each lot pressed with a real finger (a mouse on the laptop), the game read every 300 ms.

Every way the game opened and closed WITHOUT A TURN, found in the code and by play:

| # | The way | What he saw | Reproduced |
|---|---|---|---|
| 1 | NOTHING ON THE GLASS: the lot holds things, but every thing the board offers sits off the glass or under the phone; the page came up 'empty' and closed itself two beats later ('nothing to search') | the board flashes, closes; YOU: 'Four hours of digging, and we found jack shit.' | YES: the phone on its side (844 x 390), Trades (THE DISTRIBUTION WAREHOUSE): zero things on the glass. Upright, the same lot showed 1 of 6. |
| 2 | THE BOARD WOULD NOT BAKE: the block's own board failed or ran past 45 s; the page closed and the town searched the quick way | YOU: 'The block wouldn't come up, so I searched it the quick way. Four hours of digging, and we found jack shit.' | planted (the town's own fallback path); not met naturally on this box |
| 3 | LEAVE BEFORE ANYTHING WAS DUG (the phone's LEAVE, or its back arrow, which is LEAVE): the four hours spent | YOU: 'Four hours of digging, and we found jack shit.', the same words as 1 | YES, every size, every lot: any LEAVE with nothing dug said it |
| 2b | THE BAKE MADE WHILE HE READ RAN OUT AFTER THE PRESS: the lot's sheet bakes the block's board behind the town while he reads; MEASURED on a phone-shaped CPU (4x, this box): 34 to 47 s against the bake's own 45 s line. Pressed while it still baked, the game waited on it, it ran out, and the page closed as 2 | the same quick-search line | YES on a slowed CPU: main's own run finished at 33.8 s, mine at 43 s once and ran out twice (the timing gate THE LOT IS BAKED WHILE HE READS, read 60 s) |
| 4 | THE PAGE DID NOT ANSWER IN 15 s | the quick search, as 2 | not met; kept as the last way back (a spoken reason) |
| 5 | A LOT SEARCHED OUT | no game; YOU: 'There's nothing left on this lot. You took it all.' And it stayed empty for the rest of the game | YES (planted empty): spoken, but no WHEN, and never back |

Homeless itself on his laptop size (1917 x 863), from the town's own cell and from all eight cells around it (his party can stand on any):
the game came up every time, 5 or 6 lit things. So his exact board is not reproducible from here (it is dealt from the cell his party
stood on, in his own save), but all three things he could have met say the same sentence he read as 'maybe there was nothing to
scavenge': 1 and 2 close by themselves, 3 closes on a press of the phone's back arrow. All three are fixed.

## 2. The fix

slices/BOHEMIA_SCAVENGE.html, __EVERY_LOT_GIVES_A_TURN__:
- (1) Nothing on the glass: the view goes to the board's own things wherever they are; failing that, the crew digs heaps of rubble on
  open ground a step or two in front of them (a ground spot IS a heap of the fight's own rubble, law 13), never on a tile a house in
  front draws over, dirt before asphalt. A thin view (fewer than three things of a fuller lot on the glass) widens to more of them.
- (2) The bake made while he read runs out: his own block's board is baked again at once (the town rests under the game, 16 to 22 s at 4x).
  A board that still will not bake is dealt again on the same ground with no map cell (a template of its kind), then on the suburb,
  before the page ever gives up.
- window.__SCAV_PLANT ({noSpots}, {noBoard}, {warmDies: ms}) plants each fault for the gate.

slices/BOHEMIA_SETTLEMENT_SCREEN.html:
- (3) LEAVE before anything was dug costs nothing (the four hours given back) and YOU says 'We walked off before anybody dug, so it
  cost nothing.' Never 'jack shit' for a lot he never touched.
- (5) __THE_LOT_COMES_BACK__: real junk ground does not stay empty (people dump on it). One thing turns up again on a picked lot every
  2 of the map's days (LOT_BACK_DAYS, TUNING's number; Battle Brothers' recruits re-roll every 2 days), counted from the first thing
  taken, up to what the lot held. Picked clean: the heap is drawn picked clean before he taps (TOWN THREE's 'clean' variant, now it
  comes back), the button's face says 'back in 2 days', the sheet opens with YOU under his face: 'We took it all. People dump more
  out here all the time. Give it 2 days and there'll be something to dig for again.', and a press says 'There's nothing left on this
  lot. Give it 2 days and there'll be something to dig for again.' No game opens on an empty lot.
- The words: slices/bohemia_lot_words.js (rule 644, law 18: by id, whole sentences with slots, filled by the one line filler
  engine/bohemia_money_words.js fill). draft:true.

## 3. The gate

gates/every_lot_gives_a_turn_gate.js, registered as EVERY LOT GIVES A TURN. From his late save at 390x844, 844x390 and 1920x1080 (a
mouse): L every lot opens the game with a lit thing that stays up 3 s, a phone row sends a man, LEAVE before a dig costs nothing and
never says 'jack shit'; E one thing left; G planted no spots; B planted no board; W planted, the bake made while he read runs out after
the press: his own block's board again; Z picked clean, said with when, the days pass, back.

## 3b. Pictures (records/target/scavenge_two/)
- trades_sideways_the_game_comes_up.webp: Trades, the phone on its side, the lot that came up empty and shut before: the view went to its
  things (two houses, three heaps), the crew among them, the phone's rows.
- upright_heaps_when_nothing_is_on_the_glass.webp: planted no spots, upright: heaps of rubble on the yards in front of the crew.
- laptop_homeless_the_game.webp: Homeless on the laptop, the game up.
- laptop_picked_clean_back_in_2_days.webp and upright_picked_clean_back_in_2_days.webp: the lot drawn picked clean, YOU under his face
  saying when, the button's face BACK IN 2 DAYS.

## 3c. The pre-push pass (the final tree, on main 716ced5ea)
EVERY LOT GIVES A TURN 25/0 at each of 390x844, 844x390, 1920x1080. THE SCAVENGE GAME IS PART OF THE GAME 12/0 and SCAVENGE IS THE
RHYTHM 42/0, each run alone (run three at once on this 4-core box, their beat-timed taps missed: 11/1 and 39/3, timing only). SEARCH THE
LOT ANSWERS on the demo 31/1 then the red leg alone (S, a saved game, sideways) 16/0 on mine and 16/0 on main. DEMO BUILD 25/0. HANDOFF
10/0. PAGES PUBLISH 31/0. RED ON MAIN TOO, the same on a clean copy of main: THE LOT IS BAKED WHILE HE READS W1 (2/1: the press to the
board 2.8 to 2.9 s against its 1 s line; the bake behind the town 34 to 47 s at 4x against the bake's 45 s line, the path 2b above),
THE SETTLEMENT SCREEN (21 ok, 2 FAIL, then a shop strip timeout before its lot legs, identical on main), THE TOWN WORDS ARE WHOLE
ENGLISH 7/3, GATE REGISTRY 6/1 (older orphans).

## 4. What I could not check

His own save (his party's cell at Homeless, what he had already searched). A real laptop's GPU and memory: the bake is a hidden fight
page (ask row 1170's class, the people sheets); if it runs out on his machine the board now falls back twice before the town's quick
search.

## ROUTED
- TUNING: LOT_BACK_DAYS (2) in slices/BOHEMIA_SETTLEMENT_SCREEN.html, one line.
- WORDS: slices/bohemia_lot_words.js, every line draft:true.
- WIDE ONE: ask row 1174(a), the town comes back framed elsewhere after the lot (not touched here).
- SCAVENGE ONE: the scavenge game's own play; nothing of it changed but where the spots and the board come from when they fail.
- The lot ledger (S.scav) lives in the town page's memory: a reload of the game gives every lot back whole. WORLD's, if it should be saved.
