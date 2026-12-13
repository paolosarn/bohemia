# HOME BASE TWELVE: ONE CLEAN PLAN (research first, rule 556; VAMILY rules 632 and 633)

Written 12/13 UTC, before the first build commit of this lane. Paolo 12/12: "It pretends like it's not mine. It says custom
settlement. Bro, it's my settlement... It's like disconfigured. It's like some Frankenstein ugly shit." The before pictures:
records/target/home_base_twelve/before_*_phone_portrait.jpg and before_*_phone_landscape.jpg (tools/bohemia_home_base_twelve_shots.js
--tag before: a new game on the demo, the crew's name TYPED at the door as 'LOS PERROS', his place planted, a shed, a garden and a
training yard standing, two people living there, then the map, the phone's band, the walk in, the place, an empty lot, a built lot).
Every visible word of every screen is in before_words_<profile>.json.

## 1. WHAT HE MEETS NOW, MEASURED BY PLAY (phone upright and sideways)

| screen | what it says | why it is wrong |
|---|---|---|
| map plate over his place | YOUR PLACE | his company's name (LOS PERROS) appears on NO screen of his place: 0 of 7 |
| the walk in (the arrival card) | a torn tag **CUSTOM**, *A CAMP · MARKET DAY*; **THE ELDER**: "New faces came into town for market day. A few of them want work."; **WHAT THEY THINK OF YOU: NEUTRAL** | the root of his words. His place is opened by the towns' one door (loopOpenTown), so it gets a town's arrival: the faction id 'Custom' (canon's player-faction slot, engine/bohemia_between.js MINE) printed as a name, a town's elder, and a town's relation bar at 50 = neutral. The canvas tag is why no text scan ever caught it. |
| the map's hover card (bohemia_hover_map.js townCard) | title Custom, HELD BY CUSTOM, TO YOU: (a standing) | the same id as a name; a relation to himself |
| the desk on an empty lot | speaker **YOU** ("YOUR PLACE. Any of these costs one battery and a day. What do we build?"); a chip row YOUR PLACE CAN TRADE MEND HEAL TRAIN CRAFT WATCH GRIND; a box A NIGHT (8 / 2 / 2 a day); a box LIVING HERE; NAME IT; "5 OF 16 BUILDINGS OPEN"; a 3 x 6 grid of sixteen buildings, eleven of them greyed BEAT THE X | he talks to himself; four separate widgets before the first build; sixteen choices at once is no choice; the locked eleven fill the glass |
| a built lot (the training yard) | YOU: "Who trains?" three men's rows, MAKE IT THE DRILL GROUND 150, BUILD MORE "the plan, what goes up", MOVE PAINT SIGN | works, but reads as a separate system from the desk (the ranks were bolted on in round ten) |
| the phone's band | YOUR PLACE | not his company |

THE PIECES THAT EXIST (handoffs/HOME_BASE.md, HOME BASE 1 to 10, and home_base.json): the smart ground grade and PLANT once;
twelve lot BUILDS (wall, tank, shed, pump, garden, field, seed store, vat, cold room, solar, stall, roof) through the towns' lot book;
four PLACES built a second way (yard, forge, lookout, grinder) through BohemiaHome.buildPlace; RANKS I/II/III on five things (yard,
forge, lookout, shed -> storehouse, roof -> sick bay); the STOREHOUSE (drop off / take); THE COOL PLACE (tank cellar, cold room); the
HOARD of a beaten boss at the gate; the boss PRIZES (kitchen, main, purifier) and BOSSES SEVEN's boss pieces with passives; RESIDENTS
(a man let go, a spared boss) each working a build; the MORNING (supplies in, homeMorning); the CALLER from the next town at his gate;
the GRINDER; the place's STORY told by the people who live there; MOVE / PAINT / SIGN; the NIGHT BILL; the glass flow (look for
ground, plant, go in); the phone's YOUR PLACE page. Eleven rounds, each piece with its own sheet, its own words and its own door.

## 2. HOW THE GAMES HE NAMED DID IT (only these four, each in its department)

STARDEW VALLEY (rule 343: your own place that changes because of you). Robin's shop sells one building at a time; you pick it, pick
where, and it stands the next morning, visible on the farm. Every building has a clear next (coop -> big coop -> deluxe coop), paid in
money plus what you hauled home. The morning is the reward: the night's sale is totalled on one screen, the animals have produced, and
you walk out to see it. WHAT MADE IT GREAT: every purchase changes what you SEE, there is always exactly one obvious next, and the place
pays you every morning for coming back. WHAT MAKES BAD VERSIONS BAD: a menu of everything locked from the start, upgrades that change a
number nobody sees.

BATTLE BROTHERS (the retinue, rule 497(d)). The camp-fire retinue: five chairs, and each follower is ONE line of what he fixes on the
road (the Surgeon: wounded men survive and heal; the Cook: food lasts longer and men heal faster; the Quartermaster: more ammunition and
tools; the Scout: faster over rough ground; the Lookout: you see further; the Drill Sergeant: green men learn faster; the Blacksmith:
gear mends on the march), a price in crowns and a condition to unlock. WHAT MADE IT GREAT: the chairs are SCARCE, so each pick is a
decision about the pain you feel most; each one fixes a pain you already know from the road. Ours offered sixteen at once with no
scarcity, so nothing was a choice.

VALHEIM (rule 243: the boss's drop opens the next tier at home). A boss's trophy opens the next material and the next tier of building;
the workbench grows by stations set beside it; a base near the player can be raided ("the ground is shaking") and walls and stakes are
what hold. WHAT MADE IT GREAT: what you bring home is what opens the next thing. NOT its tile-by-tile building (Paolo 11/3: "not
Valheim tile by tile, a Stardew Valley vibe").

POCKET CITY 2 (rule 409: a checklist of building kinds only). Its groups checked against ours: housing (roof), food (garden, field),
water (tank, pump), power (solar), health (sick bay: the roof's rank today), safety (wall, lookout), trade (stall), industry (forge),
storage (shed), training (yard); holes: recreation (a fire pit), transport (a motor pool), a memorial (none).

THE REAL WORLD. The Sphere humanitarian standard: 15 litres of water and 2,100 kcal of food per person per day; a camp's first need is
water, then food, then a roof, then a clinic. Real camps grow in steps: tents, then shacks of scrap, then a building taken back, then
light and power (Zaatari in Jordan went from tents to caravans in about two years). Every mouth let in is a worker and a meal; the
famine math is plain arithmetic. Places without walls get hit, and the people who held them remember the names of their dead.

THE FINDING THAT PROVES US WRONG: all four games put a PERSON or a single clear next between the player and the menu (Robin, the man at
the fire). We put a speaker named YOU and sixteen tiles. And none of them ever treat your own place as somebody else's: ours did,
because his place walks through the towns' door and wears the towns' card.

## 3. WHAT FOLDS AND WHAT GOES

FOLDS INTO THE ONE PLAN (a few lots; a lot is empty or it holds one thing with its rank and its next):
- the twelve BUILDS and the four PLACES become one list of things a lot can hold;
- the RANKS become every built lot's NEXT (the yard's drill ground, the shed's storehouse, the roof's sick bay);
- the STOREHOUSE, THE COOL PLACE, the GRINDER stay as what that lot's sheet does when you tap it;
- the HOARD, the PRIZES and BOSSES SEVEN's pieces are TROPHIES that work: shown by the gate with one line of what each does (their
  passives are BOSSES SEVEN's, untouched);
- the NIGHT BILL, the CALLER and the MORNING become what one of his people says when he walks in (632(c), 633(c));
- NAME IT, MOVE, PAINT, SIGN stay (rule 347(c): everything customizable), on HOW IT WORKS and on a built lot.

GOES FROM THE FACE OF THE DESK: the chip row YOUR PLACE CAN, the A NIGHT box, the LIVING HERE box (said by a mouth instead), the speaker
YOU, the sixteen-tile grid (an empty lot shows two or three builds that fix the pains he has now; the locked ones show only as the one
'next' teaser with the boss or thing that opens it, rule 497(c)).

## 4. THE PLAN IN PLAIN WORDS (what he sees, minute by minute)

1. He walks in. The torn tag says **LOS PERROS** (or the name he gave the place, with LOS PERROS under it) and **HOME**. No elder, no
   relation bar: one of his people (a resident if one lives there, else his best man, with a face) says one line: the first time,
   a short walk round in a few lines (what the place makes each morning, what a rank does, where a boss's piece lands, what to
   build next); after that, what came in this morning.
2. The place: his lots on his camera, each built thing standing (it already does), his colour on it.
3. Tap an empty lot: "What goes here?" and two or three builds, each a line of the pain it fixes and its price.
4. Tap a built lot: its rank, what it gives, and its NEXT with the price and the days.
5. A small HOW IT WORKS on the desk says the walk-round again, and holds NAME IT.
6. Later steps (633 (d)(e)(f)): strangers at the gate, raids heard over the radio, the place looking better as it grows.

THE PAIN LIST (633(b)), each an existing piece where one exists: SICK BAY (the roof's rank today: wounds and hard-to-get medicine),
WATER TANK (exists), GENERATOR (the solar panel his 10/1 pick: batteries), COLD ROOM (exists, earned by THE COLD: meat keeps), KENNEL
(new: breeds the dogs the towns' kennels sell), TRAINING YARD (exists: XP), LOOKOUT (exists: sees bands and raids), WALL (exists:
defense), MEMORIAL WALL (new: the names of his dead, a nerve bonus while it stands; morbid, rule 526). Numbers are shapes TUNING owns;
every word draft:true.

## 5. THE ORDER OF THE BUILDS

- BUILD A (632, first): his company's name on every screen of his place (tag, title, map plate, hover card, phone band, desk); the
  word Custom never reaches him; his place is on his side (no relation bar, HELD BY his company, TO YOU: YOURS); one of his people
  welcomes him and walks him round the first time, by a mouth with a face; HOW IT WORKS on the desk. A gate fails if Custom reaches
  player text at his place or his relation is anything but his own.
- BUILD B (633 (a)(b)(c)): the desk becomes one plan: the four widgets go; an empty lot offers the two or three builds that fix his
  pains now; a built lot shows rank and NEXT; the morning said by a mouth.
- BUILD C and on (633 (b) kennel and memorial, (d) people at the gate, (e) raids by radio, (f) the look grows): each its own round,
  proven by play.

## 6. BUILT (12/13, BUILD 12/13d, a3d6e5103)

BUILD A shipped with the first step of BUILD B: his company's name on every screen of his place (engine titleOf; the map plate, the phone's
band, the hover card, the tape label, the title, the gate sign, the camera line, the feed); at his place the arrival is his own card (his name
and HOME, YOURS, one of his people speaking, no elder, no relation bar); the walk round the first time, welcome back and the morning after; HOW
IT WORKS on the desk; an empty lot after the first build offers the three builds that fix his pains now (engine painDesk, home_base.json
pains), the old widgets behind MORE. Gate gates/your_place_is_yours_gate.js 13/0 both ways. After pictures records/target/home_base_twelve/
after_* and gate_*. Still to build, in order: the places (yard, forge, lookout, grinder) among the three and MORE trimmed; the kennel and the
memorial wall (each needs a piece on the camera); strangers at the gate; a raid heard over the radio; the look by tier.

[bb Battle Brothers' retinue: five chairs at the fire, each a man who fixes one pain of the road, so every pick is a choice]
[analog horror: the torn tag at his gate in his own crew's name; at night on the IR camera a man he let in says the morning's count]
