# CART ONE: THE BAG STARTS AT BATTLE BROTHERS' SIZE, AND SOMEBODY PUSHES THE CART (12/15/26)

VAMILY rule 656, ask rows 1201 and 1202. Paolo 12/15: 'i need you to understand how many storage spaces battle brothers starts off
with and why you are justifying it not being the same starting amount bro wtf. and if you start off someone is pushing a cart even
your main character if you are playing lone wolf throught the world map. someone has to be pushing a cart at all times bro its not
lore frienly without that. then as you recruit people or killers they will push the cart you understand?'

## 1. THE RESEARCH (rule 556): BATTLE BROTHERS' OWN NUMBERS

Read from the wiki copy in the repo (reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/), the library first (the library's
battle_brothers volume carries no stash number; the grok notes ASK 68, 83 and 98 say 'about 99, +27 a cart upgrade', unverified, and
the pages below verify them):

| What | Battle Brothers | Page (quoted) |
|---|---|---|
| The start | **99 slots** (the Donkey) | 0658_Donkey (Upgrade): "This is your donkey. You start with 99 inventory slots. More or less depending on the chosen Origin." |
| Step 1 | Cart, +27, 5,000 crowns | 0352_Cart (Upgrade): "Cost: 5.000 ... You can choose to buy a cart in order to gain 27 more inventory slots." |
| Step 2 | Wagon, +27, 10,000 crowns | 2167_Wagon (Upgrade): "Cost: 10.000 ... buy a wagon in order to gain 27 more inventory slots." |
| Step 3 | Big Wagon, +27, 20,000 crowns | 0236_Big Wagon (Upgrade): "Cost: 20.000 ... buy a big wagon in order to gain 27 more inventory slots." |
| Where | the Retinue screen, any time, for money | 0605_Dev Blog 127: "a donkey around the campfire which you can upgrade first to a cart, then to a wagon, and then to an even bigger wagon ... you can at any time just buy more inventory slots for money here." |
| Origins | Lone Wolf 90, Gladiators 90, Band of Poachers 81, Peasant Militia 108, Manhunters 108, the rest 99 | 1194_Lone Wolf: "Has only 90 instead of the usual 99 inventory slots"; 0848_Gladiators: "Has only 90 instead of 99"; 0172_Band of Poachers: "Has only 81 instead of 99"; 1533_Peasant Militia and 1239_Manhunters: "Has 108 instead of 99" |

So: 99, 126, 153, 180. Three buys, not four. At ten crowns a battery (origins.json crowns_per_battery, rule 75a): 500, 1,000, 2,000.

### What argued for a smaller start, quoted and retired

1. slices/BOHEMIA_SETTLEMENT_SCREEN.html (the 10/5 bag, RUN TWO): **"Battle Brothers' stash: 36 slots to start."** It is 99. This one
   wrong sentence is the root: every later number was built on it.
2. records/BOHEMIA_TUNING_THE_ONE_TABLE_10_17_26.md row bag.slots: **"the code's own comment: Battle Brothers' stash is 36 slots to
   start"** (TUNING copied the comment, it did not check it).
3. VAMILY.md (the 10/5 inventory line): **"Battle Brothers' bag (36 slots base)"**.
4. engine/bohemia_camp.js (RUN TWO 10/25, the camp): **"+27 slots each on its 99, the wiki; GROK ask 68), here +12 each on the stash's
   36 (the same third)"**. The camp KNEW the 99 and kept the 36 anyway, scaling the cart to a third to match the error. That is the
   'justifying' he named.
5. records/target/bb/teach_limits.json: "36 slots, 12 more a step ... four steps ... 84 at the most"; records/target/bb/loot.json:
   "its size is the same 36 everywhere".

All retired in this build: the settlement line says 99 and why it said 36; the camp's header quotes the pages; the teach line, the loot
file and the camp's CART say Battle Brothers' numbers. The TUNING record and the VAMILY line are history (records are not rewritten);
this record is the correction they point at.

## 2. WHAT IS BUILT

### The one number (rule 656(a)(c))
- engine/bohemia_camp.js: BASE_SLOTS 99; the origin's own start (STASH_BY_ORIGIN, baked from records/target/bb/origins.json `stash` by
  tools/bohemia_cart_one_bake.js); CART is Battle Brothers' three steps, +27 each, 500 / 1,000 / 2,000 batteries, each with its
  Battle Brothers name and crowns. stashSlots() is the one number.
- Every screen reads it: the crew screen's bag (STASH n/99), the shop (YOUR BAG n / 99), the loot (the end screen's cap), the bosses'
  bag room, the meat (the harvest's room, rule 655(f): HARVEST TWO reads stashSlots(), this lane owns the number), the kennel, the dog's
  belt, the teach line (rule 635: 'More room: a pickup bed at camp, 27 more for 500 batteries.'). Every typed fallback beside a read is
  99, held by the gate.
- A save from before: its four steps of 12 (hand cart, pickup bed, box truck, trailer) move down one (the hand cart is the start now);
  the bag is never touched, and every old size (most 84) is under the new start, so nothing is lost. Marked with cv:2 so it moves once.

### A full stash of 99 on his crew screen (rule 402(a): smaller, never a scroll)
UI NINE's gate (gates/the_bag_in_his_game_gate.js S1) fills the stash to its cap and asks for every piece on the glass. At 99 it went
red: 91 pieces, 29 off the glass upright, 55 sideways; the crew screen's fitter (slices/bohemia_ui_no_scroll.js) had three steps
sized for 36. Paolo's rule 402(a) is 'make things TINIER', never pages, never a scroll, so the fitter gets a fourth step for the
stash alone (stashDense, ns-d4): when the last step still runs past the glass on INVENTORY, the stash's tiles step 40, 36, 33, 30,
28, 26, 24 px, icons only (the name is the piece's card, a tap away; Battle Brothers' stash is all icons), until every piece fits.

### The stash is the cart (rule 656(b))
- The start is A SHOPPING CART (its Donkey), scrounged, ONE MAN pushes it: STAFF 2's own model (slices/fight_rig/staff_carts.json).
- A PICKUP BED (its Cart): a dead pickup's bed cut off behind the cab on its own axle, a welded A-frame tow bar to a crossbar: TWO MEN.
- A TRAILER (its Wagon): an open utility trailer, plank sides, ramp up, a long tongue to a wide crossbar: THREE MEN.
- A DEAD CAR (its Big Wagon): CARS ONE's real sedan with no engine worth the name, its bonnet gone, pulled on ropes off the front tow
  points, FOUR MEN in two staggered rows. Real history: in the Depression people who could not buy gas pulled their cars (the Hoover
  wagon).
- Modelled and rendered in the master rig's frame (tools/bohemia_cart_one_the_stash_carts.py, bpy 4.2): 8 facings, back and front
  layers, packed to slices/fight_rig/stash_carts.webp (450 KB) + stash_carts.json with each man's place at every facing. The twins
  sheet: records/target/cart_one/the_stash_carts.webp.
- WHO PUSHES (BohemiaCamp.pushers): a porter first (Battle Brothers' Caravan Hand, the man of its carts), else the lowest in the line,
  as many as the cart takes; the main man only when the line is short of hands (alone, always him). The map draws it
  (slices/BOHEMIA_CITY_WORLD.html __THE_CART_IS_THE_STASH__): alone, the cart at his feet in his frame, he pushes it; with men, the
  pushers leave his shoulders and walk behind the party at the handles, the camp's file behind the cart. Nothing is drawn until its
  picture is in (screen law 15).
- TOO FEW HANDS: pace = hands over need (half the hands, half the speed, never under a quarter), read by the road's minutes a block
  (cityStepMins). A Lone Wolf who buys the pickup bed walks at half speed until he hires a man.
- The camp's cart sheet says who moves it: 'THE STASH HOLDS 99   YOU HAVE A SHOPPING CART, ONE MAN PUSHES IT'; the buy says 'A pickup
  bed, 27 more, two men on the bar'.

## 3. CHECKED ON THE REAL SURFACE (the demo)
- His late save (day 52, ten killers), phone upright: the lowest of his line pushes the shopping cart behind the party, the other at his
  shoulder; the bag reads STASH 0/99 on the phone upright, sideways and the 1920x1080 laptop, with the teach line.
- A fresh Lone Wolf, all three glasses: the main man behind his own loaded shopping cart; his stash 90 (Battle Brothers' Lone Wolf).
- A Lone Wolf with a pickup bed: he holds one side of the bar, the other empty; a block takes 21.5 minutes against 10.75.
- A crew with the dead car: two of his men and the main man on the ropes (one hand short: pace three quarters).
- Gate: gates/the_bag_starts_at_battle_brothers_gate.js, 12 passed 0 failed, eight planted breaks each caught (the camp at 36, a step at
  12, an origin's copy off its file, a fallback of 36, a migration that does not move, the main man on with a man free, the map's cart
  off, the road not reading the pace).

- A full stash of 99 in his late save, on the crew screen: upright 99 icons round the phone, none under it, the page 844 of 844; sideways
  99 in 11 by 9, the page 390 of 390; the laptop 58 px tiles at the second step. The fitter's own 'over' still reads 4 (upright) and 49
  (sideways) px inside the bag's box while every tile is on the glass; the bag gate's S1 reads the glass and the page.
- UI NINE's gate (the_bag_in_his_game_gate.js): its filler went round its 86 rows only once, so S1 could never reach a cap of 99:
  re-aimed to go round again. Its S2 (the paper weapon card over a stash tap) and D1/D2 (the kennel's dog) are red on main too
  (the crew screen draws its own compare since UI THIRTEEN): older reds, not this build's.

## 4. NEXT (named, not done)
- A stash of 180 (the dead car, full) on a phone held sideways: the dense floor (24 px) may still leave the last rows off the glass;
  the stash's column there could take more of the width beside his doll.
- The camp scene's own carrier (engine/bohemia_camp_life.js CARRIERS: shopping cart, loaded cart, a whole pickup, a pickup and trailer by
  level) is CAMP's kit and still reads the old level meaning; it should draw the cart he has (the same pickup bed, trailer, dead car).
- A beast or fuel that pulls the cart instead of men (rule 656(b) 'until a beast or fuel says otherwise'): no lane yet.
- The ropes on the dead car are thin at the map's scale; a thicker rope reads better from far out.

[bb] Battle Brothers' Donkey 99, Cart, Wagon and Big Wagon +27 at 5,000, 10,000, 20,000; the origins' 81 to 108; ours the same.
[analog horror] the pickup bed still wears the dealer's sticker nobody can read; the dead car's plates are blank and its bonnet is gone.
