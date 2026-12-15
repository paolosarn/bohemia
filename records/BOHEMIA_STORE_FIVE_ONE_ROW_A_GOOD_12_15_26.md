# STORE FIVE: ONE ROW A GOOD, NOTHING SHAKES, MEAT SELLS ANYWHERE BUT THE CHURCH (12/15/26)

VAMILY rule 659 with (f); ask rows 1211, 1212, 1213, 1216, 1217; read with rules 625, 249, 531(a), 656 and 388. The lane is STORE
(slices/BOHEMIA_SETTLEMENT_SCREEN.html, the stall). Build: BUILD 12/15zu - ONE ROW A GOOD, NOTHING SHAKES.

His words, 12/15: 'watch this bro like why when i click on something the whole screen like resets and shakes like that bro??? so ass'
(his laptop recording, records/paolo_screens/shop_shake_12_15_26/); 'every good ductape medicine food should have the option to buy 1
or buy the max and before you buy the max it confrims type shit man'; 'idk why there are two duct tape buttons ive ben meaning to tell
you that for a while now'; 'bro wtf is this convaluted stew pot requiremnet man. maybe the church doesnt want it okay whatever' (his
screen records/paolo_screens/PAOLO_NO_STEW_POT_12_15_26.png); 'yeah maybe the church wont buy it but it oesnt need to have that
notification until u get to the church probably'.

## 1. THE SHAKE, MEASURED (ask row 1211)

His frames: every fourth frame (each press) the whole list stands lower and taller: the first five rows 26, 31, 34, 30 px apart
become 32, 36, 39, 34, and everything under them 25 px lower; the next frame it is back.

Reproduced from HIS LATE SAVE (day 52, 44,000 batteries, ten killers; the coordinator's own seeding) on a 1366 x 768 laptop, Caravans'
stall with three sacks, a bison cut and a copper spool, every animation frame recorded around one press: **every row jumped 32 px and
back, for about a quarter of a second** (frames 211 ms to 469 ms after the press). On the 1920 x 1080 widescreen with a short stall the
same press moved nothing, which is why nobody saw it: it needs a stall long enough to take the fitted step.

THE CAUSE, in three parts:
1. Every press redrew its rows (`ln.replaceWith(stallLine(r))`, the trade goods and the meat the same), and a row's count of pieces
   changes with what it says (a BACK box, a sell read red or green, THEY NEED IT coming and going).
2. UI THREE's __NO_LINE_CUT_WHILE_THERE_IS_GLASS__ watches the sheet's count of pieces; when it changes it takes the sheet's fitted
   step (ui4-tight: on a wide glass every stall row loses its 4 px of air top and bottom) away AT ONCE and only puts it back on a 120 ms
   timer. So for a quarter of a second the sheet stood unfitted: every row 8 px taller, the list sliding down, then back. That is
   exactly his frames.
3. UI THREE's __EVERY_COUNT_A_PICTURE__ redresses 'YOU HAVE 41' and '59 rolls on the shelf' as pictures a frame after any rewrite of
   those words, which changes the count of pieces again a frame later.

And on the phones, two more things that moved under the finger once the first was fixed: the strip under the rows grew and shrank with
its said line (the sheet stands on the glass's foot, so it rose and fell 15 to 58 px), and a row's question was wider than its keys,
so asking squeezed the row's name and the row grew.

THE FIX:
- The stall's rows are DRAWN ONCE when the stall opens. A press writes words, numbers and marks into the parts each row already has
  (`paintRow`, `paintKey`), never adds or takes away a piece; a row whose good is all sold keeps its place (NONE LEFT, its keys off)
  until the stall closes (rule 625(b)).
- A count that changes inside a picture is written into the picture's own number (`setText`), so the picture is never taken off and
  put back.
- __NO_LINE_CUT_WHILE_THERE_IS_GLASS__ keeps the fitted step while the SAME sheet stays open (only its lines' whole-or-cut is looked at
  again) and measures again in the same moment, before anything is painted; a different sheet or a turned glass starts over as before.
- The strip under the rows is one height in every fit (40 px, two lines, scrolling inside itself for a longer language, law 18); a
  supply row keeps the line its THEY NEED IT stands on; the question stands over the keys' own box and never sizes it; on a narrow
  phone the keys stand under the name.

MEASURED AFTER, from his late save, every frame of nine presses on each glass (BUY 1 twice, BUY MAX and YES, BACK, a sack's SELL 1, SELL
ALL and YES, a good's BUY MAX and NO): **0 px on the phone upright (390 x 844), 0 px on its side (844 x 390), 0 px on the 1366 x 768
laptop and 0 px on his 1920 x 1080 widescreen**; the sheet's scroll never moved; the fitted step never came off.

## 2. ONE ROW A GOOD (rule 659(a) to (e); ask rows 1212, 1213)

Battle Brothers sells a supply as one bundle a click (bb_all/2018_Trade: tools 'Base worth: 200 for 20') and caps what the company can
carry of each (below); ours keeps one row a good and gives the thumb both ends in two keys, and the stack of 20 as a second row is gone.

Every good the stall sells by count is ONE row: its picture, its name, what he has, and four keys in one place:
- **BUY 1**: one of the row's unit on one tap (a dose, a night of food and water, six rounds, a roll, a good, a field dressing roll).
  It never asks. Two quick taps on it are still one press (rule 625(a): his double tap buys one, never two).
- **BUY MAX**: the most he can pay for, the stall has, and he can carry, priced unit by unit (the day's shelf climbs as it empties,
  tape's shelf then its back room at twice). It ASKS FIRST, in the row itself: 'Buy 109 for 159 batteries?' YES / NO. A tap that lands
  on YES within 450 ms of the question opening (the second tap of the double tap that asked) never answers; NO puts it away; any other
  press puts it away; if the most changed under the question it is put away, never answered for him.
- **SELL 1** (or the smallest handful a battery buys, 'SELL [the good's picture] 2'): on one tap.
- **SELL ALL**: everything of it he has, asks first the same way. A sale of food that leaves the men less than tonight's food asks
  too ('Sell 21 for 7 batteries? Your men go hungry tonight.', rule 242(a)).
- **BACK** (rule 249(c)): after a buy, the SELL key says BACK and sells exactly that buy back at what it cost; after a sale, BUY says
  BACK at what they paid.

WHAT HE CAN CARRY (rule 659(b) with 656): a good and the field dressing roll take a stash slot each, so BUY MAX stops at the stash's
room. The pooled supplies take no slot, so they carry Battle Brothers' own numbers, written in records/target/bb/supply_carry.json
(new, draft): rounds 300 (bb_all/0055_Ammunition: '300 - for Veteran, Expert'), tape 150 (bb_all/2014_Tools and Supplies: '150 - for
Veteran and Expert'), meds 100 (bb_all/1253_Medical Supplies: '100 - for Veteran, Expert'). Food has no carry of its own (Battle
Brothers' provisions take slots; ours is one count), so the day's shelf stops it. BUY 1 says FULL at the carry. Without the carry, BUY
MAX on tape with his 44,000 batteries would have bought about 22,000 rolls from the back room.

Measured from his late save at Caravans (a fortress): food BUY MAX 84 batteries for the day's shelf, meds 18, rounds 24, tape 160 for
110 rolls (60 off the shelf at 1, 50 from the back at 2) up to the carry of 150; with the purse cut to 9 batteries, BUY MAX on meds
bought 7 for 8 and then said no more.

The words: every word of the rows, keys, questions and strip is by id in slices/bohemia_shop_words.js (new, draft:true; law 18: one
whole sentence with slots, a count by its own one/many id).

## 3. MEAT SELLS ANYWHERE BUT THE CHURCH (rule 659(f); ask rows 1216, 1217)

MEASURED BEFORE: a sack sold only in the three stew-pot towns (the Mob, the Homeless, the Cartel); in every other town its key read
NO STEW POT, greyed, and every sack's own line said 'The stew pots buy it and don't ask. The Church won't touch it.'

NOW:
- engine/bohemia_stall_prices.js meatPays: a sack is bought in every town; the stew pot pays best (mystery.pays 0.35 of its worth), any
  other counter its own share (mystery.stall_pays 0.2, new in stall_prices.json, draft: a stall pays a beast's cut about half what the
  pot does, 0.25 against 0.45, and the sack the same way), a hungry town more (the food need card, never past twice), half once it
  turns. A 40 kg sack: 16 at a town's stall, 18 at Caravans' fortress stall, 31 at the Mob's fortress pot. Only the Church refuses
  (refused_by); 'nobody' no longer happens.
- One row per kind of meat (the sacks one row, each beast's cuts one row): SELL 1 sells the one that turns first, SELL ALL asks then
  sells them all. Its line says how many and when the first turns, nothing about any stew pot or Church.
- At the Church's town the sacks are not offered at all (no row, no greyed key) and the keeper's own line refuses them: 'Not here. Not
  that. Take it away from my door.' (the data's own refusal, now by id). Its beast cuts still sell there.
- A sack's own card words (records/target/bb/carcass.json mystery_nums) are 'MEAT IN A SACK. IT TURNS IN ABOUT A DAY.'; an old save's
  sack takes the new words with its next hour on the clock.
- He can still eat it (rule 659(f), 'it counts as food'): slices/bohemia_carcass.js eat() feeds the crew from the sacks like any cut,
  the one that turns first first; the night's line says 'The crew ate the meat in the sack before it turned.', never what is in it
  (rule 388: creepy, not shameful; never gore).
- The gear shops' 'No sale' for a sack now only happens at the Church and says 'not here'; it never names a stew pot.

## 4. THE GATE AND THE NEIGHBOURS

gates/one_row_a_good_gate.js (NEW, from his late save, three glasses, real presses, every frame measured):
S1 nothing moves (up, side, wide), R1 one row a good, R2 BUY 1 never asks (a double tap is one), R3a BUY MAX asks first, R3b YES buys
the most he can carry, R3c a thin purse buys what it can, R4 SELL ALL asks then sells all, M1 meat sells at Caravans with no stew pot
and no STEW or CHURCH on a row, M2 only the Church says no, W1 every word by id. PLANTED: a second tape row (R1 red), the old shake put
back (S1 red), a BUY MAX answered for him (R3a red), the Church's line on a Caravans row (M1 red).
Result: 27 passed, 0 failed (its own run on this tree; the planted reds all went red).

Re-aimed to rule 659 (their own legs said the old way): THE STALL IS FOOD (G1, G2, G5: the sack sells outside the Church), PRICES
SWING HARD (S10: every town buys a sack, the pot best; S9: one tap sells and the strip says why first), THE MEAT GOES FIRST (the sack is
eaten in its turn, a new M5), THE SELL SAYS WHAT IT MAKES (the key's parts; its plant re-aimed to paintKey), TAPE AT EVERY STALL (one
tape row; S3 BUY MAX, YES and BACK), THE STALL BUYS AND SELLS (quarantined: four keys, one tap does it, the hungry sale asks), THE KIT
AND THE HOURS (K8 reads the row, not the keys' box).

Measured here, mine against main's own run of the same gate (the same box, three at a time):

| gate | main | here |
|---|---|---|
| ONE ROW A GOOD | (new) | 27/0 |
| THE STALL IS FOOD | 10/0 | 10/0 (plant red) |
| PRICES SWING HARD | 13/0 | 13/0 |
| THE MEAT GOES FIRST | 5/0 | 6/0 (M5 new) |
| THE SELL SAYS WHAT IT MAKES | 8/0 | 8/0 (plant red) |
| THE FINGER SETS THE BEAT | 5/0 | 5/0 |
| TAPE AT EVERY STALL | 6/2 | 7/1 (S5, the Mob's shelf, red on both) |
| THE KIT AND THE HOURS | 9/1 | 10/0 (K8 was red on main: two taps bought nothing) |
| NO LINE UNDER ANOTHER | 1/2 | 3/0 |
| NO LINE CUT WHILE THERE IS GLASS | 11/1 | 11/1 (sideways L5 red on both: the side-on stall runs past its box) |
| THE STALL BUYS AND SELLS (quarantined) | 7/7 | 10/4 (G1, G2, P1: his gear on the armourer's shelf and the phone's corner, not the stall's rows) |
| THE PRICE AT A GLANCE | 6/1 | 6/1 (G2, the smith's strip, red on both) |
| EVERY COUNT A PICTURE | 10/5 | 10/5 (the same five legs) |
| TRADE GOODS CARRIED | 25/1 | 25/1 (L7 phone, the crew screen's second tap, red on both) |
| EVERY SHOP DEAREST FIRST | 10/0 | 10/0 |
| THE QUEST LINES | 19/0 | 19/0 |
| HIS PLACE TELLS THE TRUTH | 3/20 | 3/20 (the same legs) |
| THE STALL'S DAY, THE VALLEY AT THE STALL (data) | 8/0, 8/0 | 8/0, 8/0 |
| ENGINE SYNC | holds | holds (19 modules) |

## 5. HIS STANDING SCREEN LAWS, LINE BY LINE (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)

1, 2, 10, 16 (the phone): the stall sheet still covers the phone upright and sideways on the demo, as STORE THREE routed to SWEEP TWO
(the sheet's frame, not the stall's rows); nothing here moved it. 3 (small, clean, VHS): keys 50 px on a phone, 60 on a widescreen,
the stall's own dark keys kept. 6: no shutter, no red X. 8: the Church's refusal is from the keeper's mouth; nothing pops up; the
question is in the row. 13: no placeholder. 17: checked upright, sideways, the 1366 laptop and the 1920 widescreen from his late save
(pictures in records/target/store_five/: before_after_laptop, three_glasses_and_the_church, and each glass alone; made by tools/bohemia_store_five_eyes.js). 18: every new word by id in slices/bohemia_shop_words.js, sentences with slots, the strip and
the question boxes survive longer words (the strip scrolls inside itself, the question wraps in its box).

## 6. ROUTED, NOT FIXED HERE

- SWEEP TWO (as STORE THREE routed): the stall's sheet covers the phone upright and sideways.
- TAPE AT EVERY STALL S5 is red on main and here alike: the Mob's shelf reads 28 against the file's own floor reading (the gate's).
- THE STALL BUYS AND SELLS G1, G2, P1 stay red as on main (the armourer's shelf of his gear and the phone's corner; not the stall's
  rows).

TAB: RUN (any town's stall; the Church's town for the refusal).
