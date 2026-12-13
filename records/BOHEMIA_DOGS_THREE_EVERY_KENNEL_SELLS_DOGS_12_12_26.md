# DOGS THREE: EVERY KENNEL ON THE MAP SELLS DOGS, AND A DOG IS AN ITEM (12/12/26)

VAMILY rule 630 as corrected, ask row 1105. Paolo 12/12: "Bro, the dogs still aren't fucking fixed yet... Why can't I have dogs
yet? Why can't they just work like items do? ... I've asked you like 10 times about these fucking dogs." Then: "Bro, there are
kennels in the city... I've seen like 5, 4, 3 kennels or something like that." BUILD 12/12za - THE KENNELS SELL DOGS.

## s1 REPRODUCED BY PLAY FIRST (the demo, a fresh game, phone upright; pictures records/target/dogs_three/before_*)

Five kennels stand on the map in a fresh game (seeded valley):

| kennel | where | what happened |
|---|---|---|
| Anarchists town kennel | block 37,28 (the 'dogs' building, left of the market) | sold 1 Guard Dog (43) through its OWN list and its own two taps; no bag beside it |
| Homeless town kennel | block 86,38 | the same, 40 |
| Trades town kennel | block 39,39 | the same, 39 |
| ANIMAL SHELTER, Mojave Road | block 64,26 (real place; THE KENNEL KEEPER 'in the kennel runs') | its card offered a fight, the keeper as a man, feeding the dogs: NO DOG FOR SALE |
| THE DOGS' kennel | his lair (rung 15, a park/trailer/suburb block) | his while he stands (correct); once he falls the map draws THE KENNEL (his_map fell, falls.place) and NOTHING answered a tap on it |

No other town draws a kennel (all 14 towns checked: only the three whose roll has 'dogs' have the building).
So two of the five he sees sold nothing, and the three that sold did it through a second path (the dog stall's own list, two taps
and its own buy) instead of the shop he buys every other item in.

## s2 WHAT CHANGED

1. THE TOWN KENNEL IS THE SHOP (slices/BOHEMIA_SETTLEMENT_SCREEN.html, small edits next to STORE ONE's shop): the 'dogs' building
   opens shopSheet('kennel'): the dog on THEIR SHELF (picture, price, the shop's ▲ when a man has an empty ACCESSORY) beside YOUR
   BAG. One tap shows the compare (YOU, DESI, RAUL, what each carries in the ACCESSORY now, and one plain line of what a dog does);
   the shop's double tap (shopPick -> shopBuy) puts it in the ACCESSORY of the man the compare shows (a man with an empty one first,
   headline 'dog'), or TO THE STASH; the dog he already carries goes to the stash, never lost (wornPiece 'belt' reads the dog item).
   A dog in the bag sells back with the shop's double tap at any shop (shopSell), and sits on their shelf as his, sold, at the same
   price. The kennel mends no gear. The kennel's keeper speaks (speak 'kennel' -> the 'dogs' keeper).
2. THE DOG MODULE LOST ITS SECOND PATH (slices/bohemia_dog_stall.js): its list, its two taps and its own buy are deleted; it keeps
   the roll (kennelStock, Battle Brothers' kennel row R 0 at 0.75), the dog as an item (itemOf), the gates' door (bought ->
   window.__DOG_BOUGHT, __THE_DOG_FOR_SALE).
3. EVERY MAP KENNEL SELLS (slices/bohemia_map_kennel.js, new, loaded by the map after slices/bohemia_place_visits.js): a place whose
   data has visit.kennel carries a dog shelf at the top of its card: one or two dogs a delivery on the shops' clock, at the kennel's
   price, a double tap buys one through the road's own purse (BohemiaRoadEvents.apply bats, the way a place already sells goods) into
   the stash as one dog item. THE ANIMAL SHELTER (records/target/bb/real_places.json visit.kennel, 'HER DOGS') sells now. THE DOGS'
   kennel sells once he falls: the map's one door (loopTownAt) finds THE KENNEL and its card (records/target/bb/locations.json region
   'THE KENNEL', THE KENNEL BOY, 'HIS DOGS, MINE NOW') carries the same shelf. No new kennel was added: the five he sees sell.
4. A DOG STAYS AN ITEM AFTER: the crew screen's ACCESSORY takes it and gives it back (rule 519(b), unchanged), the fight's LET GO
   puts it on a free tile beside him and it fights as Battle Brothers' wardog (DOGS ONE's rule 603 work, unchanged and re-walked).

## s3 PROOF BY PLAY (records/target/dogs_three/after_*, gate/, fight_walk/)

- after_1 the kennel's shop; after_2 one tap: the compare on YOU, DESI, RAUL, BUY IT AND WEAR IT 43 / TO THE STASH; after_3 the
  double tap: 290 -> 247, 'You keep the Guard Dog in your ACCESSORY, and you let it loose in a fight.'
- after_4 / after_5 the ANIMAL SHELTER: HER DOGS, two Guard Dogs at 31; a double tap: 247 -> 216, one in the stash, one left.
- fight_walk/ (THE DOG FIGHTS LIKE BATTLE BROTHERS, through this shop): bought to the stash, on YOU's ACCESSORY, the lineup says
  'You carry the GUARD DOG', LET GO onto a lit free tile, its own turn, it bites, it can die and is gone for good, a man struck down
  with it on him lets it loose. 14/0 after D1 was re-aimed (D1 had asked the crew screen to jump open after a dog buy, rule 581(b)'s
  door; a bought item stays in the shop now and is seen in YOUR BAG on the same sheet).
- gate/ EVERY KENNEL SELLS A DOG 9/0: K1 all three town kennels sell a dog in the shop, K2 double tap onto YOU's ACCESSORY, K3 to
  the stash and sold back (+6, on their shelf as his), K4 the shelter sells, K5 THE DOGS' kennel nothing before, a dog after.

Checked against records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md: no new button off the phone (the kennel is a town building;
the shelf is on the place's own card, as its choices are); no new shutter or X; no pop-up (the line comes from the keeper's mouth,
or the shop's own line); words draft:true.

## s4 NOT DONE, NAMED
- Battle Brothers' kennel sells TWO rows every delivery: the wardog and the ARMOURED wardog (bb_all/1033_Hounds.txt, ARMORY FOUR's
  read). Ours sells the plain row only in town (one a delivery); the armoured dog waits on hounds.json armored_later (the fight
  already reads a dog's armour). The map kennels roll one or two plain dogs.
- The old dog gates that asked the kennel's own list (#kenneldogs) or the crew screen to jump open after a buy are re-aimed where
  they ran red; see the handoff for the list and what each says now.

[bb Battle Brothers: a kennel's dog is an item like any other: it sits on the shop's list, is bought with a right click into the
stash or onto a man's accessory slot, and sells back to any shop at a fraction]
[analog horror: THE KENNEL BOY's pups still face the gate every night for a truck that is not coming]
