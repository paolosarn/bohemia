# CAMP EIGHT: THE MEAT GOES FIRST (12/6/26)

VAMILY rule 522(c) (Paolo 12/6: 'when you kill animals... you can get their meat, but you have to sell it very quickly before it goes
bad'; (c): 'ANY STALL BUYS IT... or the company eats it (its FOOD, as now)'), CAMP SEVEN's NEXT (1). Rule 556: research first, this
page, then the build; the build commit cites it.

## MEASURED (main 4c7639eb0)
A beast cut in the stash (slices/bohemia_carcass.js cutItem, kind 'meat') has `fresh` minutes left and spoils at zero (a day). At
nightfall the map's bill (slices/BOHEMIA_CITY_WORLD.html crewBillNight) feeds the crew from the wagon's FOOD and buys the rest in
batteries; it never looks at the stash. So a crew carrying three cuts of coyote buys food at nightfall and lets the meat rot. The
company 'eats it' only when the cook smokes a turning cut at camp (CAMP SEVEN, smoke(): 5 nights a cut into the wagon).

## BATTLE BROTHERS FIRST (rule 499(h))
bb_all/1608 Provisions (and records/target/bb/stash_rates.json foodSpoilDaysExtended): every provision has its own days before it
spoils, and the company always eats the food that spoils soonest first. Fresh meat goes first; the hardtack waits. Nobody picks it;
it simply happens at the day's meal, and the stack that would rot is the one that feeds them.

## THE REAL WORLD
A crew on the road with fresh meat and canned food eats the meat first, every time: meat turns in a day in heat, cans keep for years.
Field cooks plan the meal around what will go off first.

## THE COOKED DESIGN
- At nightfall, before the wagon, the crew eats the beast meat in the stash: the cut with the fewest minutes left first.
- A cut feeds meat_stash.smoked.nights_a_cut men a night (5, the cook's smoking's own count, value-level with selling it); what is
  left of a cut stays on it for the next night (it.left); an eaten cut leaves the stash.
- Only what the wagon and the meat cannot cover is bought in batteries, as before. The FOOD count on the bar falls only by what the
  wagon gave (its days stay honest); the meat is the stash's.
- The sacks of people are never eaten by the bill (rule 522(d): sold quietly to the stew vendors; eating them is his call, never a
  default).
- The night's line says it: 'The crew ate the coyote before it turned.' (draft:true).

## ROUTED
- RUN TWO: crewBillNight asks BohemiaCarcass.eat(crew) first; billFood() for the display still counts the wagon only (conservative).
- ECONOMY / TUNING: nights_a_cut is one number for smoked and eaten.

[bb Battle Brothers: the provisions that spoil first are always eaten first]
[analog horror: a cooler lid propped open on the cart at dusk, the last of the meat gone, the cans still stacked untouched]
