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

Pictures: records/target/say_less_two/before_job_card_<glass>.webp and after_job_card_<glass>.webp, after_swap_card_phone_portrait.webp.
Looked at by eye on all three glasses: the card is his second screenshot plus its two buttons; nothing cut, nothing off the glass.
Seen on the laptop (WIDE TWO's, not this lane's): the card sits bottom-left at the phone's size with the buttons beside it; it reads,
but the line wraps into a narrow column of 6 rows. Routed to WIDE TWO (town framing).

## 5. Gates

- NEW: A CARD SAYS WHAT HE NEEDS (gates/a_card_says_what_he_needs_gate.js, a row in gates/bohemia_gates.py): F1 the files (the offer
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

## 7. The sweep (rule 661(c)), next

Every other card and menu (road cards, town keepers, the hall, the crew screen's panels, camp sheets, the phone's pages, the end screens,
tooltips): lines that only repeat what a mouth said, explain the system, or decorate are cut; before/after line counts per screen are
added to s4 and to after.json as each lands.
