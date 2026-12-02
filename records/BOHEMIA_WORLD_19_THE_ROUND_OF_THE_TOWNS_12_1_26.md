# WORLD 19 -- THE ROUND OF THE TOWNS (12/1/26)

BUILD 12/2l - THE ROUND OF THE TOWNS. Lane WORLD 19.
VAMILY rule 504(a) (Paolo 12/1: 'Battle Brothers is a game that makes me want to hit all the cities looking for recruits. So we have to
make it clear to the player that it takes a certain amount of time for quests to recharge and settlements to get new recruits... if you
do it right you're just hitting a big circle, hitting all the cities, you plan your route'). The coordinator's routine: Battle Brothers'
own scripts (scripts/entity/world/settlement.nut): recruits re-roll every 2 days, shops restock every 3 days, men for hire 3 / 5 / 7 by
size plus one per attached place; make our towns refill on that clock (one clock shared with JOBS 3 for the jobs and ECONOMY 6 for the
stock) and SHOW it plainly on the town screen and on the map, so he can plan his circle. The map's size and the travel time are NOT
touched (504(b) is TUNING 3's research).
VOTE card `world19-the-round-of-the-towns-12-1` (ui, STAND-IN). Gate: `gates/the_round_of_the_towns_gate.js` (in the suite).
Picture: `node tools/bohemia_world19_the_round_of_the_towns_card_12_1_26.js` -> `records/target/WORLD19_THE_ROUND_OF_THE_TOWNS_12_1.webp`.

## s1. Measured before

`slices/BOHEMIA_SETTLEMENT_SCREEN.html` on main 521b9d1f1:
- THE MEN: `recruitsHere()` rolled 2 / 4 / 6 men (camp / town / fortress, `POST_COUNT`) keyed on `Math.floor(day / 7)`: new men once a
  WEEK, every town on the same day.
- THE STOCK: `restockPeriod()` was `Math.floor(day / 3)`: every 3 days, every town on the same day.
- NOBODY SAID WHEN: the hall's keeper said 'Come back after the next job', the shop's 'Shelves are empty today'. The map said nothing.
  He could not plan a circle because nothing told him which town was full.

## s2. Battle Brothers first

settlement.nut (the coordinator's reading in rule 504(a)): `m.LastRosterUpdate` re-rolls the recruits every 2 days, `m.LastShopUpdate`
restocks every 3 days, each settlement on its own timer (the timers start when it is first built, so no two towns tick together); the
roster is 3 / 5 / 7 men by size (small / medium / large) plus one per attached location. Battle Brothers says none of it on the screen:
you learn it by coming back too early. Ours says it.

## s3. Ours, the same way

- `records/target/bb/town_clock.json` (draft, a modder's file): `recruits_days` 2, `men` camp 3 / town 5 / fortress 7,
  `men_per_attached` 1, and FOR JOBS 3 (504(d)) `jobs.most_at_once` 1 / 2 / 3 and `jobs.days_before_a_new_one` 5 / 4 / 3.
- THE STOCK IS ECONOMY SIX'S CLOCK. ECONOMY SIX shipped the shops' clock the same round (engine/bohemia_stall_prices.js `shopClock`
  over records/target/bb/stall_prices.json `shop_restock`: every 3 days, each place its own; the shelf rolls on it and its head says
  'NEW STOCK TOMORROW'). Rule 495(b), one clock a thing: this round's own stock clock was taken out at the merge; BohemiaTownClock
  answers 'stock' by reading ECONOMY's (the page hands its file in as `F.stall`), so the map's plate and the shelf can never disagree.
- `engine/bohemia_town_clock.js` (ONE module, rule 495(b)): `period` (which refill a day is in), `next` (the day the next comes),
  `since` (has it refilled since a day), `men` (how many by size), `when` (his words), and `of(F, place, day, last, tier)` (THE READING, UI
  FIVE's ask: men and stock `{ fresh, next: { day, min } }`, jobs `{ open, most, every, next }`). Each town keeps its own phase from its
  name with the world seed's own hash (no copy), so the towns refill on different days and his round has an order.
- THE TOWN SCREEN: the hall's men are the clock's count for the size (the situations still move it: a fair +25%, a raid -50%, a cough
  -25%), re-rolled on the town's own 2-day refill; the shelves restock on ECONOMY SIX's shop clock.
- THE HALL'S KEEPER SAYS WHEN (draft:true, in his mouth, rule 19c): 'These want work... More come looking on day 3.' / 'Nobody here
  wants work right now. New faces come tomorrow, ya sabes.' A sick town's news still comes first, and he says when after it. The
  shops' when is the shelf head's (ECONOMY SIX's 'NEW STOCK TOMORROW'); a second saying of it in the keeper's mouth was dropped at the
  merge.
- THE MAP: the town's name plate (both, far and near) reads plain until a refill comes after he was last there, then 'REDS · NEW MEN',
  'NEW STOCK', or 'NEW MEN, NEW STOCK'. A town he never walked into says nothing (it keeps its secrets).
- HIS MAP: every walk into a town is remembered (`visitedSeen`, saved with his map); a held finger on a town he knows says
  'NEW MEN IN · NEW STOCK TOMORROW' or 'NEW MEN DAY 7 · NEW STOCK IN' (rule 433: a detail when he asks; rule 438: no sign floating at rest).

## s4. Measured after (the demo, the stranger's game, VEGAS7's seed on this box)

- Anarchists (town), day 1: 5 men (main had 4), the hall 'New faces come on day 3', the shops 'New stock comes in on day 4'. Blues
  (town, a cough): 4 (5 at 0.75, rounded), new faces tomorrow. On day 3 the map plate reads 'ANARCHISTS · NEW MEN', a held finger 'NEW MEN IN · NEW STOCK
  TOMORROW'.
- Caravans (fortress): 9 men (7 and a fair), next men and stock tomorrow.
- RULE 507(d), memory in a town: twelve town visits, a hall opened each, two days apart, the page's heap after a forced collection: clock
  OFF 92.3 to 98.1 MB, clock ON 90.8 to 95.9 MB. The clock adds nothing (a 1 KB data file and a 3 KB module a town). FOR PLUMBER 11: the
  climb is there with the clock off too, about half a megabyte a town visit on the demo (the probe:
  walk twelve towns through `loopOpenTown`, `_hall()`, `loopClose()`, `HeapProfiler.collectGarbage`, `Runtime.getHeapUsage`).

## s4b. Found and fixed on the way (the old checkers that read the hall, run one by one)

- THE MIDDLE OF THE POST WAS TAKEN. The men at the post stood in an even line across the hall's front; 2, 4 or 6 never put one on
  the middle, Battle Brothers' 3, 5 or 7 put one dead on the spot a thumb taps. Tapping him opened the hall, but HE (your own man)
  walked up onto that spot, and the next tap on the hall within two seconds (the screen's 'next body under the finger') landed on
  himself and opened the crew screen. Measured in THE BEST RECRUIT AT THE TOP: 15 men in 36 halls, every town after the first
  silent. Fixed at the root: the line stands either side of the hall's tap spot, the nearest man three quarters of a step off it, as
  the even lines always did (18 of 18 halls answer the first tap).
- ONE KEY FOR THE POST: the hall, the recruiter's extra men, the rare man, a man's trait and the test hook `rareKey` all read one
  `postWeek(day)` (the town's own refill); the hook still said weeks.
- CHECKERS RE-AIMED to rule 504(a), each with the reason in a comment: SETTLEMENT SCREEN (the posts 3 / 5 / 7, market 6), THE HIRE
  PRICE IS THE FORMULA (the post changes on the town's own refill, its days read from the clock), THE RARE MAN AT THE POST and THE
  BEST RECRUIT AT THE TOP (the rare man searched on the day the hall is opened; ten weeks of halls, was six: C6's floor of a quarter
  melee sat inside one sample's luck, 23% of 167, where 600 men measure 29.7% and main 28.8%).
- SCROLLING IS ILLEGAL's fullest hall handed the town its cards as whole objects; the town takes them by name, so the fair never
  came and 'ten men or more' rested on the recruiter's roll (main: 6 and his 4). Fixed (the names). It now measures the real fullest
  hall (11 here, 12 on main) and finds a red that was always there: FOR UI, phone sideways, the fullest hall's retinue faces
  (`div.campf.retf canvas.face.rface`) stand off the glass. Main shows the same with the fair applied.
- STILL RED, NOT THIS ROUND'S (each run against main's own screen the same round): SETTLEMENT SCREEN's two (the shelf's names, the
  bar's price), WHO THE FACE IS (boss faces), THE SQUIGGLE CREEPIER (no parselmouth on this box), THE FACE IS HIS OWN FACE (a board
  client shares a face; main 2, here 3), STATS ARE BARS' fight plant, THE ROSTER AND POSTS LOOK's three, THE BEST RECRUIT's C7.
- PAGES PUBLISH: green at the ship (under 900 MB). Before the rebase main stood at about 901.7 MB (other lanes); this round adds
  0.27 MB and takes 0.14 MB back by re-packing its own three earlier sheets. FOR PLUMBER: it sits on the line.

## s5. For the lanes that read it

- JOBS 3 (504(d)): the board's cap and its days are in `town_clock.json` `jobs`, read through `BohemiaTownClock.of(...).jobs` (`most`,
  `every`); `open` and `next` are the board's to fill. One clock: do not start a second timer.
- ECONOMY 6: the stock's clock is yours (`shopClock`); the map's NEW STOCK and the held finger read it through BohemiaTownClock with
  your file. If its numbers or its phase change, the map follows with no change here.
- UI FIVE's heir (records/BOHEMIA_UI_FIVE_THE_ROUND_OF_THE_TOWNS_HOW_IT_READS_12_1_26.md): `of()` is there with F passed in (the pages
  fetch the data file once); `seen` is his map's `visitedSeen(place, day, at)`: a walk into the town is a look at all three. A per-thing
  seen (the hall opened, a shop opened, the board read) is yours to add in his map's state if the reading wants it; pass `{ men, stock }`
  days as `last` and `of()` answers per thing.

## s6. Not done, named

- ATTACHED PLACES (+1 man each) are in the clock (`men(F, tier, attached)`) but no town has attached places yet (rule 503's s6).
- THE RECRUITER'S two to four more (FINISHER 11/2) ride the town's own 2-day refill too.

[bb Battle Brothers: recruits every 2 days, stock every 3, 3 / 5 / 7 men, each town its own timer; ours the same numbers.]
[better than bb: Battle Brothers never tells you when a town refills; ours has the keeper say the day, the map name what came in since
you were there, and a held finger say when the rest comes, so the circle is planned, not guessed.]
[analog horror: 'New faces come on day 3', said by a man in a mask in a town with a cough.]
