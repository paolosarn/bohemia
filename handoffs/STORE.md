# STORE -- the handoff block (written only by STORE; newest on top). The shop: the smith, the gun shop, the armourer, the kennel.

STORE FIVE (store-five-01gkdyuvod): 12/15 LATEST -- VAMILY rule 659 with (f), ask rows 1211, 1212, 1213, 1216, 1217 (Paolo 12/15, his laptop
recording: 'why when i click on something the whole screen like resets and shakes'; 'buy 1 or buy the max and before you buy the max it
confrims'; 'idk why there are two duct tape buttons'; 'wtf is this convaluted stew pot requiremnet'; 'the church... doesnt need to have that
notification until u get to the church'). BUILD 12/15zu - ONE ROW A GOOD, NOTHING SHAKES. BUILT, SEEN IN PICTURES FROM HIS LATE SAVE, NOT YET IN HIS HANDS.
- THE SHAKE, MEASURED: his late save, 1366 x 768, Caravans' stall with three sacks: one press, every row 32 px down and back for a quarter
  second (rows redrawn on every press; __NO_LINE_CUT_WHILE_THERE_IS_GLASS__ dropped the fitted step on the count change, a 120 ms timer gave it
  back). NOW: rows drawn once, a press paints only into its row (paintRow/paintKey), the strip and the purse; setText writes a count into UI
  THREE's count picture; the step stays while the same sheet is open; the strip one height (40 px, scrolls inside, sticky at the sheet's
  foot); the question stands over the keys' box; upright the keys sit under the name (a grid). AFTER: 0 px on nine presses, four glasses.
- ONE ROW A GOOD: food, meds, rounds, tape (one row; the stack row gone), every trade good, the field dressing roll, meat by kind. Keys BUY 1,
  BUY MAX (asks in the row YES/NO), SELL (1 or the handful, with the good's picture), SELL ALL (asks); BACK undoes the last. One tap does it;
  a second tap inside 450 ms by the finger is the same press; YES/NO ignore taps inside 450 ms of the question. BUY MAX: purse, the shelf
  (the day's climb; tape's shelf then back room), carry (records/target/bb/supply_carry.json, Battle Brothers' 300 rounds, 150 tape, 100 meds;
  goods and the roll by the stash's room). Words: slices/bohemia_shop_words.js (BohemiaShopWords.say/count, draft:true).
- MEAT (659(f)): engine/bohemia_stall_prices.js meatPays: a sack sells in every town (pot 0.35, any other stall stall_pays 0.2, hunger, half
  turning), only the Church refuses (no row there; the keeper's line 'Not here. Not that...'); carcass.json mystery_nums no longer names the
  Church or the pots (old saves refresh on the next hour); slices/bohemia_carcass.js eat() feeds the crew from the sacks too.
- Gate ONE ROW A GOOD (gates/one_row_a_good_gate.js, his late save, up/side/wide, planted reds) 27/0. Re-aimed: THE STALL IS FOOD, PRICES SWING
  HARD, THE MEAT GOES FIRST, THE SELL SAYS WHAT IT MAKES, TAPE AT EVERY STALL, THE STALL BUYS AND SELLS (quarantined; G1/G2/P1 still red, not
  the rows), THE KIT AND THE HOURS, THE FINGER SETS THE BEAT, NO LINE UNDER ANOTHER, NO LINE CUT (four supply rows). Table in the record.
- Eyes: node tools/bohemia_store_five_eyes.js <profile> <outdir> [town] (his late save, real presses, every frame measured, pictures).
- Record records/BOHEMIA_STORE_FIVE_ONE_ROW_A_GOOD_12_15_26.md; pictures records/target/store_five/.
- ROUTED: SWEEP TWO, the stall's sheet still covers the phone upright and sideways (STORE THREE's routing); the side-on stall runs past its
  box (NO LINE CUT sideways L5, red on main too).
- NEXT for whoever takes STORE: the smith's and armourer's bag could take the same in-place painting (shopStripFill still rebuilds its strip);
  the stall on its side still scrolls.
TAB: RUN (any town's stall; the Church's town for the refusal).

STORE THREE (store-three-01gkdyusha): 12/13 LATEST -- VAMILY rule 625(a)(b)(c)(d), ask rows 1099 and 1125 (Paolo 12/13, his smith: 'it just
keeps getting pushed down more and more to the bottom. The more items I have in my shit and the more items that the store has in their
shit... we can have some scrolling elements'; 12/12: 'I click it, and then like it slides back to the top of the list... I should just be
able to easily double click everything'). BUILD 12/13o - THE SHOP IS ONE SCREEN, BUILT, SEEN IN PICTURES, NOT YET IN HIS HANDS.
- MEASURED BEFORE by play: a shelf of 34 left the compare 5 px tall at the foot upright (390 x 844), its words under the glass, with a bag of
  8, 20 or 36; sideways the shelf, BUY IT and the headers drew over each other and the bag fell off the bottom.
- NOW (slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_SHOP_IS_ONE_FIXED_SCREEN__): #shopbox, one fixed screen: the keeper; the compare band
  (#shopband, its height from the glass alone, quiet until a piece is picked); THEIR SHELF in #shelfbox and YOUR BAG in #bagbox, each a
  box that scrolls inside itself; SELL THE JUNK and SORT small on the bag's own line; the mend row short at the foot. Sideways and on a
  laptop three columns, the compare its own. The sheet never scrolls. A double tap sells or buys at once (it already did; the jump made it
  useless); a piece HE marked KEEP asks once. Every redraw of the same shop keeps the shelf, the bag and the mend row where his thumb
  left them (openB wrapped: read before, put back after).
- Gate THE SHOP IS ONE FIXED SCREEN (gates/the_shop_is_one_fixed_screen_gate.js): upright 30/0, his glass 390 x 664 28/0, sideways 28/0,
  laptop 28/0, his 1920 x 1080 widescreen 28/0 (law 17: 60 px cells, 14 px prices there); PLANTED red. Neighbours re-aimed to 625(d):
  THE NARROW STRIP READS WHOLE 7/0, NO LINE CUT's L6, SCROLLING IS ILLEGAL's shop count (47/47 at every size); ONE COMPARE 68/0, THE BAG
  SORTS 9/0. Older reds proved on main's file: THE SHOP TAPS S4/S6/K1 (prices over the purse), THE PRICE AT A GLANCE G2 (the spare's
  third key), THE ITEM CARD (the retired #bwcard), SETTLEMENT SCREEN (quarantined), NO LINE CUT L5 (the stall) and its PLANT L1. tools/bohemia_no_scroll.js names the shop's boxes (data-shopbox) as allowed movers beside the hall's list.
- Record records/BOHEMIA_STORE_THREE_THE_SHOP_IS_ONE_FIXED_SCREEN_12_13_26.md (the standing screen laws line by line; ROUTED: the sheet
  covers the phone upright, laws 1 and 16, SWEEP TWO's frame; the TEACH line at 0 / 36, SWEEP TWO). Pictures records/target/store_three/.
- ROUTED: SWEEP TWO the sheet's width and the black band on 1920 x 1080 (the frame); DOGS a pistol on the kennel's shelf after a smith
  sale in the gate's walk (after_up_kennel.png).
- NEXT for whoever takes STORE: when SWEEP TWO stands the sheet beside the phone, move the compare's two keys into the phone's band
  (#shopband is one box); the stall (slices/BOHEMIA_SETTLEMENT_SCREEN.html stallSheet) is NOT on #shopbox yet and still a column.
TAB: RUN (a town's smith, gun shop, armourer or kennel).
