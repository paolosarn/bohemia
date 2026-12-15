# SAY LESS TWO (VAMILY rule 661 with 642 and 643; ask row 1223), 12/15/26

Session session_01GKDyutyHdTH4uSDrMes6hYr. Lane SAY LESS TWO. TAB: RUN (any town, the board, a person; then every card and menu).

## 1. His words and his two screens

Paolo 12/15, over MS. ADAEZE NWOSU's job card (records/paolo_screens/PAOLO_THE_JOB_CARD_TOO_MUCH_12_15_26.png: her line, COME BACK /
THE OLD SCHOOL / ABOUT 2 HOURS, then a four-step list, PAID FOR WHAT YOU MEET: 1 HIRED GUN, A FRIEND'S PRICE: +8% PAY and a pay
sentence): 'look bro this is a prime example of way too much extra bullshit text no one wants to see or asking for the second
screenshot is all i want to see you dont have to make menus large asf to give information NOBODY FUCKING GIVES A SHIT ABOUT'.
His second screen (PAOLO_THE_JOB_CARD_ALL_I_WANT_12_15_26.png) is the card cut at the face, the name, the line and the one tag row.

## 2. Measured before (main 73b75ca54, his late save: day 52, 44,000 batteries, ten killers; Church's board, its first person)

tools/bohemia_say_less_two_card.js <profile> <outdir>: real taps on the board's building and on the person; the card read part by part;
lines = the rows of text his eye reads, box by box (the name, the line, each tag row, each button's label, the close button).

The card under the line carried, on every glass: the tag row; the STOP LIST (3 stops: 'THE PURES' FIRST HOUSE: root out, a fight with
10 men', 'THE PURES' SECOND HOUSE: root out, a fight with 9 kids', 'Back to Church to be paid'); the PURSE LINE ('PAID FOR WHAT YOU
MEET: 10 MEN, THEN 9 KIDS'); the FINE PRINT ('Pays 261. Paid when you get back. Bring your own medicine.', the pay said a second time:
the mouth already says '261 batteries', the tag row already says COME BACK). In a friendly town the FRIEND'S PRICE line too, and on a
job paid for a bigger crew the BIGGER CREW line. With two jobs held, a paragraph explaining that two is the most.

## 3. What changed (BUILD 12/15y, the job card first)

- slices/BOHEMIA_SETTLEMENT_SCREEN.html offerSpeak: the card is the face, the name and who they are (with its red stars), the line in
  their mouth, ONE tag row (COME BACK or PAID THERE / the place / about how long), then the buttons. Cut from the card: the stop list
  (rules 425, 482), the purse line (563(c)), killing work or walking pay (323), the friend's price (ECONOMY 2), the bigger crew
  (491(b)), the fine print (619(k)). Their CSS is deleted (.say .trip.asks, #sbody .swap), never hidden.
- Everything still works (rule 661(b)): every number rides with the contract on Take it (standing, short, size, danger: the pay he is
  shown is the pay he is paid); the stops are still read (his mouth's count {n}, the map's legs, the test hook) and never drawn; the map
  says the next step when a leg is done ('Next: <act> at <place>.', slices/bohemia_job_kinds.js legDone) and the pay when he is paid
  ('Paid 261 batteries.', legsPaid).
- The yes and the no side by side on one row (the smallest size that reads, a thumb each): the card on the phone upright went from
  415 px tall to 224 px.
- THE SWAP (two jobs held, a third person): no paragraph explaining two is the most; the buttons are the question, each 'Drop <the job>,
  take this one' with what dropping it costs under it, and 'Not now'.
- Words by id (rule 644, screen law 18): slices/bohemia_card_words.js (card.job.take, card.job.later, card.job.swap; draft:true).
- The fine print's words (engine/bohemia_small_things.js fine(), TERMS) deleted; the gate THE FINE PRINT retired to
  graveyard/the_fine_print_retired_12_15_26/ with graveyard/POSTMORTEM_THE_FINE_PRINT_RETIRED_12_15_26.txt.

## 4. Before and after, line counts per screen (rows of text his eye reads; records/target/say_less_two/after.json holds the after)

| screen | glass | before lines | after lines | before height | after height |
|---|---|---|---|---|---|
| the job card (Church, Hermana Luz Ocampo) | phone upright 390x844 | 19 | 11 | 415 px | 224 px |
| the job card | phone sideways 844x390 | 12 | 7 | 265 px | 160 px |
| the job card | laptop 1920x1080 | 22 | 13 | 422 px | 241 px |
| the swap card (two held, Hermano Julio) | phone upright | (paragraph + 3 buttons) | 13 | | 330 px |

The sweep's screens are in s7.

Pictures: records/target/say_less_two/before_job_card_<glass>.webp and after_job_card_<glass>.webp, after_swap_card_phone_portrait.webp.
Looked at by eye on all three glasses: the card is his second screenshot plus its two buttons; nothing cut, nothing off the glass.
Seen on the laptop (WIDE TWO's, not this lane's): the card sits bottom-left at the phone's size with the buttons beside it; it reads,
but the line wraps into a narrow column of 6 rows. Routed to WIDE TWO (town framing).

## 5. Gates

- NEW: A CARD SAYS WHAT HE NEEDS (gates/a_card_says_what_he_needs_gate.js, a row in gates/bohemia_gates.py; round two of the sweep adds F2 the road's chips over all 85 events with a planted identity caught, W1 W2 W3 the sweep's screens on the three glasses against after.json's screens, W0 the screens as main drew them before judged by the same check: red): F1 the files (the offer
  draws none of the old lines, the fine print gone, the words by id and loaded); C1 C2 C3 his late save on the three glasses, real taps:
  a face, one name, one line, at most one tag row, nothing else in the sheet but the buttons, nothing repeats the mouth (its pay or
  mostly its words), nothing off the glass, lines at or under after.json; S1 the swap; P1 the old lines planted back EVERY RUN and
  caught (extra on the card, the pay again, lines over). 6/0. --plant runs C1 planted: red.
- RE-AIMED to rule 661, each with its reason in its header: THE CARD READS CLEAN (C1 the stops read, never drawn; its stale export
  regex fixed, it was red on main for JOBS 5's says: between the exports; C1 1/1), THE PAY IS THE DANGER (P4: no purse line, the mouth
  says the priced pay; the tool bohemia_jobs9_pay_picture.js ok:true on Church's tire yard, 66 batteries), A JOB PAYS FOR THE TIME AND
  THE RISK (23/0: no standing or violence word on the card, the number still rides), THE PAY FOLLOWS THE MEN (P2 never the bigger-crew
  words), DROP A JOB RIGHT IN THE TOWN (9/0: D7 and D3 read the swap's buttons, no paragraph), THE UI MORPHS (its take-button regex
  knows the swap's words). ONE TRUE COUNT 6/0 (its hook now hands the stops from the read).
- RED, NOT THIS DIFF: THE CARD READS CLEAN C2 and C3 ('the board did not open' at Caravans on every glass, before any person is
  tapped; this diff touches only the offer's card). Run on an untouched main checkout to confirm: see s7.

## 6. Routed

- WIDE TWO: the laptop's town sheet is a phone-sized strip bottom-left; the job line wraps to six rows there.
- STORE FOUR, CUSTOM ONE: not touched (the shop's rows, the fillers).

## 7. The sweep, round one (rule 661(c); BUILD 12/15z)

MEASURED first, every settlement sheet and the camp on his late save (tools/bohemia_say_less_measure.js, SAY LESS ONE's), a road card
fired on the map, then each cut screen re-measured on an untouched main checkout and on this tree at the three glasses
(tools/bohemia_say_less_two_card.js --screens). What was cut, and why:

- THE ROAD CARD (slices/bohemia_road_events.js card): 'ON THE ROAD' over every card went (it only decorated; a job's talk keeps its job's
  name). A choice's chip no longer says what the choice already says (__A_CHIP_NEVER_REPEATS_ITS_CHOICE__, tagSaid): 'LIFT THE TRUCK. ONE
  HOUR.' wore '1 H', 'SELL HER THE TIME: TEN BATTERIES.' wore '+10 BAT · 1 H' (now '1 H', the hours the words do not say). 21 of 156
  chips over the 85 road events were saying their choice twice; what the choice does not say stays (a town that hears it, a wound,
  food, a place). The effects are untouched.
- THE BOARD (BOHEMIA_SETTLEMENT_SCREEN.html openB board): 'WHAT THEY THINK OF YOU: NEUTRAL 50' with its rail and marks went (a modifier:
  the bar still sizes the board and bends every pay; the arrival card says it when he walks in); 'Held: 0 of 2 contracts.' went (it
  explained the system: held jobs stand on top as ON THE JOB, a full board's person asks the swap on their own card); each row names the
  person without their role ('HERMANA LUZ OCAMPO', not '..., WHO RUNS THE CHURCH'S SOUP LINE': who they are is said once, on their card).
  Their CSS deleted.
- THE CAMP'S TENT AND FIRE: the clock line went ('DAY 52 10:00   DAY' under the top bar's own clock; measured it even said 'DAY 1 06:00'
  on day 52); 'N NIGHTS LEFT' went (the top bar's days under the batteries say it); the per-night cost stays (he decides to rest on it).
  The tent's sheet is still rebuilt only when what it says changes.
- THE RETINUE: 'FOLLOWERS 2700   THE CREW EVERYBODY KNOWS' went from its line (the top bar says FOLLOWERS and the number; the band's name
  only decorated); '0 OF 4 PLACES   THE NEXT AT 3350' stays.

| screen | glass | before rows | after rows | before height | after height |
|---|---|---|---|---|---|
| the board (Church) | phone upright | 20 | 19 | 440 px | 331 px |
| the board | phone sideways | 20 | 19 | 274 px | 236 px |
| the board | laptop | 18 | 17 | 313 px | 258 px |
| a road card (Doña Pili) | phone upright | 13 | 11 | 393 px | 379 px |
| a road card | phone sideways | 14 | 10 | 210 px | 196 px |
| a road card | laptop | 13 | 11 | 393 px | 379 px |
| the camp's tent | phone upright | 8 | 7 | 227 px | 196 px |
| the camp's tent | phone sideways | 8 | 7 | 227 px | 196 px |
| the camp's tent | laptop | 8 | 7 | 199 px | 164 px |
| the retinue | phone upright | 27 | 26 | 575 px | 575 px |
| the retinue | phone sideways | 8 | 8 | 338 px | 338 px |
| the retinue | laptop | 26 | 26 | 410 px | 410 px |

(The board's rows fell less than its height: a row's role tail sat on the same row as the name, so the row stays one row and gets
shorter. The retinue's eighteen tiles are its rows; the cut is one line's words, not its rows.)
Pictures: records/target/say_less_two/before_<screen>_phone_portrait.webp and after_<screen>_phone_portrait.webp.

LOOKED AT AND LEFT, with the reason: the hall (every number on a hire row is a decision: price, ceiling, weapon, trait, stats; SAY LESS
ONE's next (2) holds the reach and trait amount for SWEEP THREE / UI); the smith, the armourer, the stall and the kennel (STORE FOUR's
rows, not this lane's); the clinic (SAY LESS ONE already cut it to a man a row); the yard ('PICK SOMEBODY' is the button's own empty
state, not a repeat); 'NEW JOBS HERE IN 18 HRS' (he can act on it: wait or ride on).

## 8. Next (the sweep, round two)

The phone's pages, the crew screen's panels, the fight's end screens, the hover card and tooltips: the same measure (rows before/after on
the three glasses), the same three tests (repeats a mouth, explains the system, decorates).
