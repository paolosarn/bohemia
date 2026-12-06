# UI NINE: THE SELL SAYS WHAT IT MAKES (12/6/26)

VAMILY rule 528(a)(c) (Paolo 12/6, with his screenshot records/paolo_screens/BOHEMIA_PAOLO_TRADE_GOODS_SELL_IN_GREEN_AT_A_LOSS_12_6_26.jpg:
'these plus numbers should be red as fuck as long as you are not making the same amount you paid, or more; if it's the same amount
or less than when you originally bought it, it's a big red... if it's gonna be positive, it has to really feel great, instantly; I
don't want the +1, +4 profit; just show me red until it's really making a buck'; 'I bought the bottle of pharmacy stock for like 75').
Rules 495 (one arithmetic, one place), 499(h), 512. Build: BUILD 12/6p - THE SELL SAYS WHAT IT MAKES. VOTE card
ui9-the-sell-says-what-it-makes-12-6 (ui, STAND-IN: his screenshot, his case now, a real buck now).

## s1 MEASURED

The stall's SELL box drew '+' and the sale price in green, always: '+52' on the pharmacy stock he paid about 75 for (a loss of
about 23 drawn as a win), '+33' on BACK (a sale back at cost, even). The carried good already remembered what he paid
(engine/bohemia_stall_prices.js tradeItem: paid, from, day); no screen read it. Gear bought at a shop remembered nothing. The same
'+price' stood on the stall's gear lines, the smith's and the armourer's bag tiles and their strip, and on the crew screen's
'BEST: TOWN +price' for a good. The spoils screen sells nothing (measured: its pieces go to the stash; they are sold at the shops,
where they now read as finds).

## s2 BATTLE BROTHERS FIRST (rule 499(h))

Battle Brothers' market shows the price it pays and keeps nothing of what you paid: the player does the sum in his head, and
trade goods are its one place where buying low and selling high is the whole point (Game Guide: buying price 150 percent where it is
not made, selling price 110 percent; where it is made 100 and 15). Ours keeps its prices and does the sum for him, in the colour he
asked for.

## s3 BUILT

- engine/bohemia_stall_prices.js sellRead(file, paid, got, worth): gain = got - paid; GREEN only when the gain is at least
  file.sell_green_at of what he paid (a real buck), RED for a loss, even or a thin gain. A piece he never paid for (a find off a
  fight, his first kit) makes its whole price, and the bar is the same share of what it is WORTH: his first pistol sold for 3 is +3
  and red, it is worth 40. A file with no number reads nothing green (no screen guesses).
- records/target/bb/stall_prices.json sell_green_at: 0.25, the coordinator's default (rule 528(a)), with its source and why;
  ECONOMY moves it (rule 528(d)). The one table's number; no screen types a share.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_SELL_SAYS_WHAT_IT_MAKES__: the goods' SELL and BACK boxes (what it makes big, red or
  green; the word and the sale price small under it), the stall's gear lines, the smith's and armourer's bag tiles (what it makes,
  the sale price beside it, data-sells), the strip's Sell it, the words after a sale ('Sold for 9 batteries, 74 under what you
  paid'), the trade strip ('They pay 48 for a bottle of pharmacy stock, 27 under what you paid'), and the buy side ahead of time
  where his map knows a better town ('Best you know: CARAVANS pays 30, +5: not a real buck', red or green). tradeSellPiece: the stall
  sells the very piece its box read. A piece bought at a shop remembers what it cost (shopBuy: paid, from); the dog too.
- slices/BOHEMIA_ROSTER_SCREEN.html: the crew screen's good line names each town by what it makes him and its price, small; the
  second town only while the line stays inside the 33 letters the phone leaves it. engine/bohemia_stall_prices.js is loaded there;
  the table is read the first time a good is tapped.
- Words draft:true.

## s4 ON THE PAGE, MEASURED

- his case (Mob's stall, pharmacy stock paid 75, Mob pays 48): '-27' red, 'SELL 48' small under it.
- paid 30: '+18' green.
- BACK on a good bought here: '0' red, 'BACK 15'.
- the smith: a goedendag bought for 83 reads '-74' (sells for 9) red; the strip 'Sell it -74 · 9 batteries'.
- the demo (a new game): mountain timber bought at Anarchists for 25, carried to Caravans: '+5' red (20 percent, under the bar);
  his first pistol at Caravans' stall '+3' red (worth 40); the crew screen 'BEST: CARAVANS +5 30' with +5 red.

## s5 THE GATE

gates/the_sell_says_what_it_makes_gate.js, THE SELL SAYS WHAT IT MAKES, in the suite (~40 s): R1 the table and the arithmetic,
R2 one place, P1 his case, P2 a real buck, P3 BACK, P4 the smith's bag and strip and the sale's words, P5 nothing threw; PLANTED the
old box: P1 red. RE-AIMED with reasons (rule 528(a)): TRADE GOODS CARRIED (quarantined: the box's sale price and gain, the shop
tile's data-sells, the crew line), EVERY SHOP DEAREST FIRST (the bag's order by data-sells).

## s6 NAMED FOR OTHERS

- ECONOMY (rule 528(b)(d)): the swings and the threshold; sell_green_at is theirs to move.
- WORLD: the map's sell marks (mapSellMarks) still show each town's price; they could show what it makes him the same way.
- Pieces bought before this build carry no paid: they read as finds, judged by their worth.

## s7 AFTER EYES 7's WALK 4 (12/6v)

EYES 7 walked 12/6p as a stranger: '0' red after the buy, '+4' red for a 16 percent gain (SEEN FIXED for trade goods), and a lead: the
supply rows (tape, food, meds, rounds) still read '+price'. They are one pooled count, so no unit knows what he paid, and a stall never
pays what the same costs there (rule 265(b)): their SELL now says the price with no plus, and the words after are 'Sold for N
batteries'. Held by THE SELL SAYS WHAT IT MAKES R2.

[bb Battle Brothers: the market shows what it pays and the player keeps the sum in his head; ours does the sum]
[analog horror: a pawn ticket with what you paid stamped in red ink, and what they offer under it in pencil]
