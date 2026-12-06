# WORLD TWENTY-SEVEN: THE MEAT SELLS FRESH (12/6/26)

VAMILY rule 522(a)(b)(d), with 392, 426(e), 388, 526; his 11/6 NO on carts and clocks on the map stands. Build: BUILD 12/6k - THE MEAT
SELLS FRESH. Module slices/bohemia_carcass.js (WORLD 12's, grown); data records/target/bb/carcass.json (meat_stash, people, words, all
draft); icons slices/market_icons/g_meat.png, g_mystery_meat.png (pack tiles as-is). Gate THE KILL GOES IN THE STASH re-aimed (14/0 with
its plants). Picture tool tools/bohemia_world_twenty_seven_the_meat_sells_fresh_picture.js. VOTE world27-the-meat-sells-fresh-12-6.

## His words (12/6)
'when you kill animals or you kill humans you can get their meat, but you have to sell it very quickly before it goes bad... maybe you
have like a day before the meat expires... for animals always you have that option... maybe getting meat takes an hour or something'.

## What was there (WORLD 12, 11/7)
A won beast fight left the kill on the map; one tap put its meat in the company's FOOD and its hide in the stash; gone after two days.
No sale, no spoiling, no hour, no people.

## Built
- (a) EVERY ANIMAL KILL GIVES MEAT: one tap on the kill (or the crew walks to it, still one tap) is ONE HOUR on the map's own clock
  (advance: the world steps with it), then the meat goes in the STASH as cuts beside the hides: a cut about 40 kg of meat, 3 at most
  (a coyote pack one, two bison three), each its own stash item worth 10 (Battle Brothers' ham and venison, 95, ten to one; ECONOMY TEN's
  to set), sold at any stall (the stall's own sell of a priced item), junk by default so the one-tap SELL JUNK takes it. A stash with no
  room takes nothing and spends no hour; the line says the stash is full.
- (b) IT SPOILS IN ABOUT A DAY: each cut keeps its own minutes (24 hours), counted on the clock's own steps (never T.day x 1440, which
  jumps at 22:00). Its NAME on the stash tile is the mark: 'bison meat, fresh, 18h', then under 6 hours 'bison meat, turning, 4h'; at
  nought it is gone and his phone line says so ('The meat turned in the heat. 5 cuts went in the ditch.').
- (d) PEOPLE TOO: a won fight against people leaves ONE bundle under a tarp beside the fight (no blood, no face, a shape and its ropes;
  one to three shapes); one tap, the same hour, gives MYSTERY MEAT: 'meat in a sack', worth 8, its card says the stew pots buy it and
  the Church won't touch it (refused_by Church, sold_best Mob in the data, for ECONOMY to wire). The words: 'An hour nobody talks about.'
- BUTCHER from the fight's end screen: the module listens for { type: 'BOHEMIA_BUTCHER' } and takes the newest kill where it lies, the
  same hour. The button is FIGHT SCREEN's.
- The kill on the map is unchanged: no plate, no words, no clock (his 11/6 NO), no vultures (431).

## Measured on the demo
Two bison and two men: the bison gave 3 cuts and 3 rolls of hides, the men 2 sacks; the two taps took 2 hours (10:00 to 12:00); 19
hours later every cut read 'turning'; 6 hours after that the 5 cuts were gone and the line said so; the hides stayed.

## Gates
THE KILL GOES IN THE STASH 14/0 with plants: K2 re-aimed (an hour with the knives, the cuts fresh in the stash, the food untouched,
the hide as before), K4 (cuts from three blocks off), K5 (stash full: nothing taken, no hour). An 'eat' helper of mine was refused by K3
(his 11/6 NO on EAT IT on the kill) and taken out: the company eating a cut (522(c)) is CAMP's and STAFF's cook's.
Re-aimed one line each, not run this round (they play every beast's fight, over an hour each): BESTIARY's
gates/the_bestiary_every_type_fight.js (the take now puts cuts in the stash, not food) and gates/the_bestiary_floor_fight.js (records
the cuts).

## Routed
- ECONOMY TEN: the worth (10 a cut, 8 a sack), the Church refusing the sack and the Mob's stew pots paying best (refused_by, sold_best
  on the item), the stall's line for meat; the company eating a cut (522(c)).
- BESTIARY TEN: the meat per beast (meat_share and the kinds' kg in carcass.json; the people's kg_a_man).
- FIGHT SCREEN: the BUTCHER button on the end screen posts BOHEMIA_BUTCHER.
- RUN TWO / UI: the stash tile shows its picture only for trade goods and dogs (iconTile); one token (|| it.kind === 'meat') and the
  cut shows its steak and the sack its sack; today it shows the glyph and its name with the hours.
- COOK / DIRECTION: the steak is a cooked plate from the pack (a stand-in): a raw cut in paper is the right picture.
- CAMP and STAFF: 522(e), the cook butchers it faster at camp.

[bb] Battle Brothers' provisions spoil on a clock (ham and venison 12 days, bb_all/1608_Provisions.txt); its hunters' events bring
venison. Ours is fresh, in the Mojave, so a day.
[analog horror] a bundle under a tarp by the road nobody claims; a sack the stew vendor weighs without opening.
