# WORLD THIRTY-THREE: NO SHUTTERS, NO RED X'S (12/12/26)

VAMILY rule 620, ask row 1090. Paolo 12/12: 'And all those fucked up floating garages and signs with red X's over them to let me
know that shops are not available in the settlement. You're fucking insane for that. I need you to remove all of them from the
game.'

BUILD 12/12q - NO SHUTTERS, NO RED X'S: A SHOP A TOWN LACKS IS JUST A DARK BUILDING. TAB: RUN (walk into any town: Blues, Church
and Reds have three shops missing each).

## 1. What was on the screen

Three looks stacked on a shop the town did not roll (slices/BOHEMIA_SETTLEMENT_SCREEN.html drawTraitLooks):

- WORLD 22 (12/4, 'SHUT, NOT A RUIN'): a steel roll-down shutter a man tall, padlocked, rust running down, with the shop's own sign
  hanging dead off one hook and a red X sprayed across the picture of what it sold (drawShut, shutPicture, shutScissors, SHUT_ICON:
  seven market icons loaded for it, SHUT_PIC: a canvas cache per size and light). These are his 'floating garages'.
- WORLD 29 (12/6): a shut shop upstairs over an open one (every fortress's barber over its gun shop) had no shutter; its board
  upstairs got the red X sprayed on it instead (shutUpstairs, shutX).
- WORLD 26 (12/5): under both, the shop's own painted front laid over with COOK's render of the building before the fronts
  (deadSignsHere, deadSignDraw; one small atlas a picture). This is the dark front, and it STAYS.

And one behaviour: WORLD 24 (12/4) made a finger on a shut shop open a sheet where a neighbour said where the nearest open one was
(shutAt, shutTap, shutLine, SHUT_SAY; the map counted it for every town, townMixNear).

## 2. What it is now

Battle Brothers shows a town only the buildings it has. Ours keeps the building (it is in COOK's one picture every game shares) with
its front taken off: no sign, no props, nothing lit. Nothing is drawn over it: no shutter, no hanging sign, no red X, no new marker
(rule 608, the screens say less). A finger on it opens nothing (rule 545(c): nothing is a tap target unless the tap does something
real; the job's 'does nothing' option). Open shops keep their lit fronts and signs.

Deleted, not hidden: drawPlanks and window.__SHUT_AS_PLANKS (the planks were only the old card's BEFORE by then), SHUT_ICON, SHUT_IM,
SHUT_PIC and its let-go line, shutRand, shutScissors, shutPicture, drawShut, shutUpstairs, shutX, SHUT_SAY, shutAt, shutHours,
shutLine, shutTap, window.__SHUT_TAPPED, S.webShut, the pointer handler's shut branch, BohemiaSettlement.shut / planks / _shutAt;
the map's NEAR_SHOP and townMixNear and the place's 'near'. Two one-off VOTE card makers that only ran against the shutter
(tools/bohemia_world22_the_towns_read_true_card_12_4_26.js, tools/bohemia_world24_the_places_beside_a_town_card_12_4_26.js; both
cards retired 12/7 by vote 1). WORLD 29's card maker reads dark() now.

New test hooks: BohemiaSettlement.dark() (every shop shut here and whether its front came off this frame), _front(k) (a shop's dark
patches on the glass, shut or open, in this light), _darkAt(k) (a shut building panned to and a spot of its front clear of bodies).

The camp and the places beside a town: the camp never had a closed box (a camp opens no town mix), and the places beside a town are
named by the keeper, never drawn; with the drawing code gone there is nothing left to draw anywhere.

## 3. Measured (before and after)

Pictures: records/target/world33/BEFORE_AND_AFTER_12_12.jpg. The demo upright on a phone (390 x 844, 3x), the stranger's game, the
three towns with the fewest shops (Blues: bar and barber; Church: bar and clinic; Reds: armourer and bar), day and night, panned to
the gun shop. Before: nine shutters with nine red X signs. After: nine plain dark buildings.

THE TOWNS READ TRUE P2, on the glass, the same six views with people, door signs and glow held off: inside every shut building the
glass equals the town's own picture with that shop's dark front laid on, under the vignette: 0 pixels of 18 shut buildings off by
more than 60 (sum of RGB), 0 new red pixels; every front that has patches reads dark on 100% of the pixels where its lit front and
its dark patch differ; every open front reads lit on 100%. Planted: the old shutter and its red X drawn back over one building read
15 to 25% of the building off and 2,163 to 2,198 new red pixels; window.__DEAD_SIGNS_LIT reads every shut front 0% dark; an open shop
drawn dark reads 0.3 to 10.7% lit.

## 4. Gates

- THE TOWNS READ TRUE (re-aimed S2 and P2): 14/0.
- THE PLACES BESIDE A TOWN (re-aimed S5, P2, P3): 13/0. A real finger on each of Blues' three shut shops: nothing opened, nothing
  posted; planted, the same finger on the board opens it.
- THE YARD IS A BUILDING (re-aimed P6): 12/0. All five fortresses, phone and computer: the barber shut, the gun shop under it open,
  the barber's front (its board upstairs is inside its patches: 40 of 40 boards in the atlas list fully covered) dark.
- THE KENNEL AND THE YARD OPEN: 12/0 (unchanged; A3 the shut clinic dark still holds).
- NOT EVERY TOWN HAS THE SAME STUFF: 13/0 (wording only).
- THE NEXT THREE CHANGE THE MAP and SHIPPED TRUTH, named by the coordinator: neither reads the shutter or the X (their 'shut' is
  THE LOCKSMITH's gates and the mines; SHIPPED TRUTH's markers are other builds'); untouched.

## 5. Not done, on purpose

- FACTIONS TWO's feud line for a shop a feud shut (leaders.json shop.says.shut: 'We've been shut since the war with {other}...') was
  only ever said by the deleted shut answer. The feud still shuts the shop; the line is unheard now. FACTIONS can route it to the bar
  or the feed if they want it heard.
- No VOTE card: rule 580 (a build showing what it did, not a look choice); his look is the before and after above.
