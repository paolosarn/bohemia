# THE STALL IS FOOD, AND THE DOG IS THE KENNEL'S (ECONOMY ELEVEN, 12/6/26)

Rule 556 page for VAMILY rules 544 and 550 (Paolo 12/6). Written before the build; the build commit cites it.

His words:
- 544: 'I don't want my gear to be able to be sold at the market stall where I buy the food and shit like that, bro.
  Like, it's just fucking with the UI. It's so ugly.' (screenshot: the stall's YOUR GEAR list, three pistols.)
- 550: 'Bro, why the fuck am I able to buy dogs from stalls? No, that's not correct, bro. You can only buy them when
  you see kennels.' (screenshot: the stall's A DOG FROM THE WATCH, Guard Dog, BUY 40.)

## 1. How Battle Brothers does it (rule 499(h), first)

- Battle Brothers' shop window takes anything from the stash at any shop, the marketplace included. That is where
  our 265(b) came from (FINISHER 11/2, __EVERY_STALL_BUYS__). Paolo departs from it on purpose here, newest wins.
- Its marketplace is food, trade goods and supplies first; its weaponsmith and armorer are where gear lives, and
  they stand mostly in forts (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md: armorer 71% of forts, weaponsmith
  67%, villages 17% and 10%). So a fort is the place you go to unload loot. That is the trip rule 503 wants.
- Its war dog has two doors: the KENNEL every delivery at 0.75 of the worth, and now and then the MARKET of a place
  with a stone watchtower (R 60, about 41 deliveries in 101). Paolo closes the second door: the kennel only.

## 2. How the real world does it

- A food stall or a farmers' market sells and buys food. Nobody at a taco cart takes a rifle. In the US a used gun
  goes to a licensed dealer, a gun shop or a pawn shop; body armour to a surplus store. Realism first (8/4) agrees
  with him.
- A working dog comes from a kennel or a breeder that trains it (police K9 and military dogs come from trained
  kennels, never a market). A dog at a food stall is wrong in the real world too.

## 3. Measured in our game before the build

- The stall's YOUR GEAR list (slices/BOHEMIA_SETTLEMENT_SCREEN.html stallGearLines) listed every piece in the stash.
  It also carried the meat he butchers (WORLD 27's cuts, kind 'meat', rule 522(c): ANY STALL BUYS IT). Pulling the
  list out whole would have taken the meat off the stall: the meat needs its own line.
- The stall's dog came from engine/bohemia_shelf_odds.js dogs (the market row of records/target/bb/hounds.json shops)
  drawn by slices/bohemia_dog_stall.js lines(host, 'market').
- Kennels, counted over 300 games of the map's roll: three every game (Anarchists, Homeless, Trades, always), so a dog
  is always within reach. Towns with no gun shop, armourer or smith: about 5 of 14 a game (Blues, Church, Colorful,
  Homeless, Volunteers almost always).
- The gear shops' bag pays sellBack(it), the town's one price (rule 503); the stall paid max(1, sellBack(it)), the same
  number. So no price moves.

## 4. The cooked design (what he sees)

THE STALL (food, meat, trade goods, nothing else):
- Top to bottom as before: the supplies (food, tape, the rest) with BUY and SELL, the tape count, THE GOODS. The gear
  list and the dog row are gone; the screen is shorter.
- YOUR MEAT, only when he carries a cut: one line a cut, its name already says the beast and the hours left
  ('coyote meat, fresh, 19h'), under it what it is ('FRESH COYOTE MEAT...' from the cut's own words), the SELL box red
  or green the 528 way. A turning cut pays half (ECONOMY TEN's meatPays). A sack of mystery meat at a counter that
  will not take it shows the box greyed: THE CHURCH WON'T TOUCH IT, or NO STEW POT HERE; it cannot be sold there
  (rule 522(d): the stew vendors take it quietly, the Church refuses). One tap shows it in the strip, two sell it.
- No meat, no heading: nothing empty is drawn.
- When he carries gear and taps nothing, the strip's hint names where gear sells: 'Gear sells at a gun shop, an
  armourer or a smith.' In a town that has one, it names it ('Your gear sells at the gun shop here.'). One line,
  only when he carries gear, so he is never left wondering where the three pistols go.

THE GEAR SHOPS (gun shop, armourer, smith): unchanged. Their bag sells every piece at the town's one price, SELL THE
JUNK in one tap. A stall-only town: his gear rides to the next town with a gear shop, as before 10/26.

THE KENNEL: the only door for a dog. The watch's market dog is gone from the roll (engine/bohemia_shelf_odds.js dogs),
from the data (hounds.json shops.value keeps the kennel; Battle Brothers' market row is kept beside it as bb_market, a
source, never sold from), and from the stall (slices/bohemia_dog_stall.js keeps only the kennel).

## 5. The gate

gates/the_stall_is_food_gate.js (THE STALL IS FOOD): static, the settlement screen and the dog module carry no stall
gear list and no stall dog, the roll gives no dog without a kennel; the town screen alone, a phone upright, a fortress
with a stone watchtower and a gun shop, his stash holding a pistol, an armour piece, a belt piece, a cut of meat and a
sack: THE STALL lists no weapon, armour or accessory and no dog, lists the meat; the gun shop, the armourer and the
smith each sell the pistol at sellBack's price (the stall's old price); no screen but the kennel's lists a dog to buy;
the kennel sells the Guard Dog. The old gates that bought the dog at the stall now buy it at the kennel.

[bb Battle Brothers' marketplace takes any item and its market sells a war dog near a stone watchtower 41 deliveries in 101;
ours does neither, by his word: the stall is food, and the dog is the kennel's.]
[analog horror: the stall keeper won't look at the sack. She slides it back across the plank with two fingers.]

## 6. The next fix in the same lane (rule 482): a sack nobody here takes is not sold here at all (rule 522(d))

Measured on BUILD 12/6zz's card: at the Remnants (no stew pot) the smith's bag showed the sack of mystery meat at +1 and
SELL THE JUNK would sell it there, because the town screen's meatSellBack paid the floor (1) when meatPays said 'nobody' or
'refused' (ECONOMY TEN left the floor until a screen drew the refusal; the stall now draws it). Rule 522(d) and the engine's
own words: 'only the stew vendors take it, quietly; the Church refuses it; anywhere else nobody does.'
- Battle Brothers: every shop buys every item, so it has no such case; ours departs on his word (522(d)).
- Real world: a gunsmith does not buy a sack of meat with no questions; only the stew pots that ask nothing do.
- The design: in a town that will not take it, the sack is worth nothing to sell there. Its bag tile at a gear shop says
  it, its card's sell button reads NOBODY HERE BUYS IT (greyed, 'the stew pots do'), SELL THE JUNK leaves it in the stash,
  and the stall's line stays greyed as built. At the Mob, the Homeless and the Cartel it sells as before.
- The keeper's gear line counts guns and plate only: a dog in the stash is not 'your guns and your plate'.
