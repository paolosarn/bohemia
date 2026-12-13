# STORE THREE: THE SHOP IS ONE FIXED SCREEN (12/13/26)

VAMILY rule 625 (a) to (d), with 583, 528, 248, 607, 626(d); standing screen law 17. Ask rows 1099 and 1125. BUILD 12/13o - THE SHOP IS ONE SCREEN.
Gate: gates/the_shop_is_one_fixed_screen_gate.js (THE SHOP IS ONE FIXED SCREEN). Pictures: records/target/store_three/.

## HIS WORDS

Paolo 12/13, with a screenshot of the smith (records/paolo_screens/BOHEMIA_PAOLO_THE_COMPARE_PUSHED_OFF_THE_BOTTOM_12_13_26.png):
"Bro, we still can't be having problems with this, bro. I don't know why it's still broken. At the bottom, I can tell that's where
you have the comparison of the current weapons and armor for our team. But it just keeps getting pushed down more and more to the
bottom. The more items I have in my shit and the more items that the store has in their shit. And you have not found a way to just
keep it simple. I don't know what's wrong with you. You know, we can have some scrolling elements."

Paolo 12/12: "You make it so fucking difficult to sell things to stores, bro... You fuck up the sizing of what's left on the screen...
I'm trying to sell an item, and then I click it, and then like it slides back to the top of the list. Bro, I should just be able to
easily double click everything without clicking it once and then it like going back to the top."

## MEASURED BEFORE (by play, the demo, the first town's smith, a shelf of 34)

| glass | bag | the compare |
|---|---|---|
| 390 x 844 upright | 8, 20, 36 | 5 px tall at y 791 to 796 of a 798 px frame; its words (796 to 840) under the glass. The sheet held 890 px in 788. |
| 844 x 390 sideways | 8, 20, 36 | 0 px tall; the shelf, BUY IT and the two headers drawn over each other; the bag at y 332 to 744 of a 346 px frame. |

WHY: every part of the shop was one column of the sheet (the mend rows, the shelf, the bag's header, junk, sort, the bag's 36
slots) and the compare was whatever height was left at the foot. UI 9's density steps and UI THIRTEEN's column (the bag the one box
that moves, min 118 px) could not hold a shelf of 34: the shelf never moved, so the shelf alone pushed the compare off. On its side
UI 9's three-column grid met a sheet that shopCols had not cut, and the pieces landed in the wrong cells.

The list jumping (625(b)): a sale, a buy, a KEEP, SELL THE JUNK, a sort and a mend all draw the sheet again (openB), and only the
sheet's own scroll was put back (shopRedo); the bag's box was new and started at the top.

Pictures: records/target/store_three/before_up_bag8_picked.png, before_up_bag20_picked.png, before_up_bag36_picked.png,
before_side_bag8_rest.png, before_side_bag36_rest.png.

## WHAT CHANGED (slices/BOHEMIA_SETTLEMENT_SCREEN.html, __THE_SHOP_IS_ONE_FIXED_SCREEN__)

1. ONE FIXED SCREEN (625(c)(d)). shopSheet builds #shopbox: the compare band (#shopband, the strip #shopstrip inside it), THEIR
   SHELF (its header, then #shelfbox, a box that scrolls inside itself, holding #shelfgrid), YOUR BAG (its header with SELL THE JUNK
   and SORT as small keys on the same line, the TEACH line under it, then #bagbox holding #baggrid), and the mend row (#shoptools,
   short, at the foot, sliding sideways if many men are broken; not on the glass when nothing is broken).
   - Upright: the keeper's line; the compare band, its height from the glass alone (clamp 250 to 280 px, 34% of the frame: the
     piece's name and numbers, two rows of his men at least, his abilities line, the two keys); the shelf box and the bag box, each
     half of what is left; the mend row.
   - Sideways and a laptop: three columns, the shelf, the bag, the compare its own column (rule 625(d)). On a glass 1600 x 900 or
     more (his 1920 x 1080 laptop, law 17) the pieces are 60 px cells with 14 px prices.
   - The sheet is as tall as its frame lets it and never scrolls. The sheet's place, its top, its close and the phone beside it
     are SWEEP TWO's and untouched.
   - Every rule names #sheet, #sbody and #shopbox, so UI 9's older shop steps (ns-d2, ns-d3, the bag's 118 px, the strip's
     --ns-man-h) cannot reach in. shopCols finds no bag at the top of the sheet and leaves it alone.
   - Inside the band: the piece's name and numbers on top, his men's rows (UI THIRTEEN's, a list that moves under a finger,
     583(e)), the piece's abilities line, the two keys at the foot, each key its words over its price, two lines at most
     ("Let it go with the junk" was cut beside SELL IT). At rest the keys are hidden (no dead BUY IT); the band holds the last
     thing said ("Sold for 24 batteries..."), whole, and the band itself is see-through (the town behind the tape, not an empty
     box); walking into another shop starts it quiet (the smith's last line never follows him into the kennel).
   - The empty bag room is faint (the coordinator's eyes 12/13, item 2: "an empty bag of 36 slots fills the middle").
   - The dead "NO JUNK IN YOUR BAG" key is not drawn (rule 569); the button keeps its words for the checkers. A live SELL THE JUNK
     key stands its words over its price, a thumb tall, beside SORT on the bag's own line.
2. DOUBLE TAP DOES IT (625(a)). It already did (shopPick, two taps inside 450 ms by the finger's own clock; a right click on a
   computer); what made it unusable was the jump. NOW a piece HE marked KEEP (keep === true, his own "Keep it") asks once: the band
   says "Marked KEEP. Tap it twice again to sell." and the next double tap sells. A piece he never marked (bought,
   or looted) sells at once. A worn piece is never in the shop's bag, so nothing else asks.
3. THE LISTS NEVER JUMP (625(b)). openB is wrapped: when the same shop is drawn again, the shelf box, the bag box and the mend row
   are read before and put back after (again on the next two frames, in case the fit moved them). The bag always draws its 36
   slots, so its height never changes and the next piece slides up into the sold one's place.

## MEASURED AFTER (the gate, real taps, the demo)

| glass | F1 on the glass | F2 never moves | F3 no page scroll | F6 two sales, scrolled | F7 a buy | F8 KEEP asks |
|---|---|---|---|---|---|---|
| 390 x 844 upright | band [10,97,380,360] | 8/2, 34/8, 34/20, 34/36, picked: same | 0 px | 68 -> 68 -> 68 px | 42 -> 42 px | once |
| 390 x 664 his glass | yes | same | 0 px | kept | kept | once |
| 844 x 390 sideways | yes | same | 0 px | kept | kept | once |
| 1366 x 768 laptop, mouse | yes | same | 0 px | every piece in sight | every piece in sight | once |
| 1920 x 1080 his widescreen, mouse | yes | same | 0 px | kept | kept | once |

THE SHOP IS ONE FIXED SCREEN: upright 30/0 (with the kennel and the plant), his glass 28/0, sideways 28/0, laptop 28/0,
widescreen 28/0. Pictures after: records/target/store_three/after_up_picked.png, after_up_sold.png, after_up_kennel.png,
after_glass_picked.png, after_side_picked.png, after_laptop_picked.png, after_wide_picked.png.
PLANTED: the layout's style off, the sheet runs 218 px past its glass: red.

## THE NEIGHBOURS (the gates that drive the shop, run on this build; the reds run again on main's shop file to see whose they are)

| gate | this build | main's shop file | whose |
|---|---|---|---|
| EVERY LIMIT SAYS HOW | 25/0 | | |
| THE SELL SAYS WHAT IT MAKES | 8/0 | | |
| ONE HAND OR TWO | 25/0 | | |
| EVERY KENNEL SELLS A DOG | 9/0 | | |
| THE BAG SORTS | 9/0 (was 8/1 on my first cut: SORT 32 px; the bag's keys are a thumb tall, 44) | | mine, fixed |
| THE TOWN'S PART | J1 to J4 (SELL THE JUNK, KEEP, LET IT GO) all ok; reds E8, E12, E30, E37, B1 (the crowd, the board, the town's width, the crew screen) | | not the shop |
| THE SHOP TAPS | 6/3: S4, S6, K1 | 6/3, the same three | OLD: the first upgrade on the armourer's shelf costs 414 and the new game holds 290; the smith's dearest is over his purse too (dearest first, rule 452). Prices, not taps. |
| THE PRICE AT A GLANCE | 6/1: G2 | 6/1, the same | OLD: G2 wants two keys; a weapon a man already holds has had a third, BUY IT AS A SPARE, since ARMORY 7 (12/6). |
| THE ITEM CARD AND THE ITEM BOX | 20/2: 'the shop ran' twice, waiting for #bwcard .bwc-more | 20/2, the same | OLD: UI THIRTEEN (12/7, rule 583) retired the floating weapon card in the shop; the gate still waits for it. |
| SETTLEMENT SCREEN | throws, waiting for an enabled key after the dearest piece | the same | OLD and quarantined (ask row 675): the smith's dearest (408) is over the purse, so BUY IT is shut. |
| THE NARROW STRIP READS WHOLE | 7/0; first cut 4/3: W2 RAUL's row 3 px past the men's list on its side; two plants could not bite | | mine: the men's list holds two rows whole (91 px, no padding), facts 50 px; the plants RE-AIMED: each first puts the strip back in a 172 px column (the only place the narrow rules act) and the 9 px plant also hits this lane's key words |
| ONE COMPARE IN THE SHOP | 68/0 (no laptop); first cut 89/1: C8 at his glass, 4 of 20 men reached (a one-row list) | | mine, fixed: the compare's floor is two men rows (band clamp 250 to 280 px) |
| NO LINE CUT WHILE THERE IS GLASS | 13/3 with --plant: L5 sideways (the stall), PLANT L1, PLANT L6 on the first cut | 13/3 with --plant: L5 sideways, PLANT L1 (and L6 upright) | L5 and PLANT L1 OLD (the stall; the pass's plant finds no cut line on main either). L6 RE-AIMED (mine): the bag carries junk so the live key is measured (with no junk no key is drawn), and L6 now also fails when YOUR BAG n / N is cut beside it; its plant hits this lane's rule |
| SCROLLING IS ILLEGAL | 12/25, quarantined (ask row 669); the shop now 47 of 47 reached at every UI size on all three glasses, the smith 48/48 on every sheet sweep | | RE-AIMED its shop count to rule 625(d): a piece in the shelf's or the bag's own moving box (data-shopbox) is reached, as the hall's list is (rule 558); tools/bohemia_no_scroll.js names those boxes. Its reds are other screens: TEACH's 9 px lines on the crew screen and the hall, the settings card, the fight's skills |

## THE STANDING SCREEN LAWS, LINE BY LINE (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)

1. EVERY BUTTON LIVES ON THE PHONE: NOT MET BY THE SHOP AS A WHOLE, AND NOT THIS LANE'S TO MOVE. The shop's keys (BUY IT, SELL IT,
   SORT, SELL THE JUNK, the mend keys) are on the sheet, and the sheet covers the phone upright (the coordinator's eyes 12/13, item 1,
   routed to SWEEP TWO for the frame and STORE THREE for the inside). The double tap is now the shop's one main action, so the keys
   are second ways; where the sheet sits beside the phone is SWEEP TWO's. ROUTED: when SWEEP TWO stands the sheet beside the phone,
   the compare's two keys can move into the phone's band; #shopband is one box and moves whole.
2. THE PHONE NEVER COVERS THE SCREEN: met (the phone stands aside while a sheet is open; SWEEP TWO's frame).
3. SMALL, CLEAN, ONE VHS LOOK: met inside the shop: the junk and sort keys 32 px on the bag's own line, the mend row 36 px, the band
   over a 35% dark backing, the dead NO JUNK key gone, the empty bag room faint.
4. THE MAP SAYS LESS: not touched.
5. NO BOSS TROPHY: not touched.
6. NO SHUTTERS: not touched.
7. THE FIGHT FACE: not touched.
8. NOTHING POPS UP: met: no sheet, no confirm; the KEEP question is a line in the band, the sale is one double tap.
9. NOTHING ON THE FIGHT SCREEN: not touched.
10. EVERY SCREEN OPENS OUT OF THE PHONE: SWEEP TWO's frame, not touched.
11. THE STATS SPELL BOHEMIAN: not touched (the compare's numbers are UI THIRTEEN's, unchanged).
12. ANALOG HORROR: no new art; the shop keeps the tape.
13. NO PLACEHOLDER: met: no box with a word stands in for anything.
14. A FEATURE IS A DESIGN: the double tap's main action and its one question are said above.
15. NO OLD ASSET: not touched.
16. ONE GAME, ONE PHONE: same as law 1, routed to SWEEP TWO.

## ROUTED (not this lane's)

- PATROL ONE's note to this lane (a27dddb43: 'a dog bought at the camp kennel: the double tap puts it straight on YOUR belt and
  nothing says whose, the bag still reads 7/36'): in a town's shop the band now says the buy's own line whole at rest after a double
  tap ('You take ... ', 'It's yours. It's in your stash now.'), in sight above the shelf; the bag's count is right (a piece worn is
  not in the bag). The CAMP's kennel is the camp's own sheet (campSheet), not walked by this lane: CAMP or DOGS to check it says whose.

- SWEEP TWO: the shop's sheet covers the phone upright (laws 1, 16; the coordinator's eyes item 1). The band is one box (#shopband)
  that can stand in the phone's band when the frame puts the sheet beside it.
- SWEEP TWO (teach timing): "More room: a hand cart at camp..." shows at 0 / 36 (the coordinator's eyes item 2, second half).
- SWEEP TWO (law 17, the coordinator's eyes round three L2 L3 L4): on his 1920 x 1080 laptop the sheet is a 1040 px column and the
  town picture stops 745 px down (a black band under it); the sheet's width and place are the frame's. Inside it the shop now fills
  its column (three columns, 60 px cells, 14 px prices).
- DOGS: in the gate's walk the kennel's shelf showed a pistol (43) after a sale at the smith (records/target/store_three/after_up_kennel.png);
  soldToShelf files a sale under its shop key, so this is the kennel's stock code's to trace (slices/bohemia_dog_stall.js kennelStock).
- UI THIRTEEN's "▼ N MORE" cue sits over the next man's second line in a one-row list (his glass, 390 x 664). Readable; the next UI
  lane may draw it under the list instead of over it.

## [bb ...]
Battle Brothers' market: two grids side by side (the shop's, your stash), each scrolling in its own frame, a tooltip that compares the
item in hand with what the selected brother wears, a right click that buys or sells at once. Ours: the same two grids, the compare a
band of its own instead of a tooltip (a finger has no hover), the double tap as the right click.

## analog horror
The compare band is a dark strip of tape over the shop's wall; the empty bag room fades like an underexposed frame.
