# ABOUT 20% MORE JOBS, AND THE PAY AND THE DANGER ARE ONE NUMBER (JOBS NINE, 12/6/26; VAMILY rules 561 and 563; rule 556's research and design, written before the build)

PAOLO 12/6 (rule 561): "right now it's just annoyingly, just a little too hard to get jobs. So I appreciate the tiering and the idea
behind it, but it's starting to annoy me now, the lack of jobs. I would say increase the feel of it by like 20%, bro, because it's almost
good the way you have it."

PAOLO 12/6 (rule 563): "I just did a quest for the homeless, bro, and it was like 300 batteries. So that sounds like it would be fire and
fun and dangerous. But when I get to the quest, it's just like 2 rounds of 1 hyena each. It's not fucking making sense, bro."

## s1 HOW BATTLE BROTHERS DOES IT (rule 499(h): first how Battle Brothers did it)

- THE SUPPLY. A settlement offers at most its size in contracts at once (small 1, medium 2, large 3; scripts/factions/settlement_faction.nut,
  the coordinator's read in records/target/BOHEMIA_BOARD_SHELF.json counts), and after it hands one out the next comes days later. Its
  dev blog loosened the cap itself ('The number of contracts on offer in a single settlement is no longer limited to just 3', bb_all/1415),
  so a town's count is a tuning number, not a law of the game. What a player feels is how often he rides in and finds work: Battle Brothers'
  answer is MORE TOWNS WITH WORK, never one town with endless work (the round of the towns, rule 504).
- THE PAY AND THE DANGER. A contract's difficulty is ONE number (the skulls: Easy 63-81%, Medium 94-107%, Hard 120-148%, bb_all/0827
  'How much do they pay?'). The same multiplier sizes the enemy party (the party's strength budget is spent on the enemy's own cost,
  bb_all/0827 L238 'The maximum number and type of enemies is limited by the spawn list') and the pay, raised to the power 1.3. So a big
  purse IS a big fight: pay over the party's strength moves only by the multiplier to the 0.3 (about 0.91, 1.00 and 1.09 for the three
  skulls), and a type base (400 for Return Item up to 2,000) for the job's length and kind. 'More skulls means more danger, but a better
  pay' (bb_all/0441). The party also shows its kind before you meet it (BESTIARY ELEVEN's record s2), so the purse and the board agree.
- THE REAL WORLD: a client pays for the gang his job is (ECONOMY FIVE's realism, rule 491(b)): a head at the fight's price. A guard is paid
  by the danger of the post, not by how many nights it lasts or how scary the client's story sounds.

What made it great: the number on the contract never lies about the fight. What makes a bad version bad: ours, measured below.

## s2 MEASURED BEFORE

### 561: the supply (tools/bohemia_jobs9_more_jobs.js; 30 days, four valleys, four companies)
Thirty days of his play on the real boards (the real board code, the real town clock and its cooldowns, the real clout floors, the
valley's places and news, the real day's floor and rare roll), riding between the places where the demo puts them (8.5 min a block),
taking the best-paying job on the board where he stands, then a 12-hour camp (the wounds, the shop, the hall, the night):
- JOBS ON OFFER: 0.72 a town a day (camps 0.73, towns 1.08, big houses 0.42: they open only at PROFESSIONALS).
- EMPTY DAYS (a third of his waking day or more riding to work or waiting for it): 5.0 of 30. Idle with no job: 70.5 hours.
- He finished 35.4 jobs. At the fastest pace (no camp) the boards are bare: 0.33 a town a day, 27 empty days.
- The board deal is the limit, not his fights: a camp holds one job, a town two, and every take leaves its place empty for 5, 4 or 3 days.

### 563: the pay against the danger (tools/bohemia_jobs9_pay_and_danger.js; the demo; 4 companies, 3 valleys, days 1, 10, 30; 18,972 killing-job reads)
Every offer at every place that posts it, its fights as the danger reader rolls them (the band he meets), each man at his Battle Brothers
worth (the fight's own xpOf, what the followers already read, rule 523). THE RATIO, batteries for a hundred worth: median 15.25, the
middle half 10 to 22.5. THE GAPS, each a root:
1. THE SKULLS PAY, THE FIGHT DOES NOT GROW: 1 skull 10.3, 2 skulls 16.7, 3 skulls 24.5 (x2.4). A three-skull job deals a median 450 worth,
   the same as a one-skull job (the big-game rows are one beast), and the pay counts skulls x 26 a fight.
2. THE PAY COUNTS FIGHTS, THE FIGHT DEALS SHARES: a night watch pays '2.1 fights x 26 x 2' while each of its two fights deals 0.65 of the
   contract; a burn pays a whole fight for 0.4 of one; a maybe (follow, collect, turn, obtain: a fight in two) is paid as a sure one.
   follow x4.35 the median, collect x1.86, turn x1.78, night-watch x1.64; clear-crew x0.37.
3. THE PAY NEVER KNOWS WHO STANDS: a head is worth 60 (a coyote), 80 (a teratorn), 100 (a neighbor of the Watch), 150 (a brigand), 200
   (a hyena), up to 600 (a longhorn). The pay is the same for all of them.
4. THE FLOORS: a killing job never under 30 a skull or its old hand-set pay, so a small fight keeps a big purse.
5. THE SMALL CREW: the contract is held at 0.75 of the skulls' men for a small company and paid as a whole one (the size multiplier is
   never under 1): wolf 16.8, crew of 3 16.7, of 6 14.7, of 12 12.6.
HIS JOB: the tunnel watch (jb-watch-tunnel, the Homeless' Little Abe, 2 skulls): 142 base, 2.1 fights paid, x1.5 the start's full shelves
and his name: about 300 shown; its two fights 0.65 of a small company's contract each, dealt as the ground's animal: one hyena each.

## s3 THE COOKED DESIGN: WHAT HE SEES

### 561, ABOUT 20% MORE JOBS (the tiering stays)
- He rides into a camp and, one turn of its board in five, there are TWO people at the board, not one. A town, two of its turns in five,
  has THREE. A big house (once his name opens it), one turn in five, two. Every tier x1.2 on average, the order of the tiers unchanged
  (camp 1.2, town 2.4, big house 1.2), the size rolled by the place and its own turn, so a board keeps its size for its whole turn and the
  map's held finger, the keeper and the board all say the same count. A town he empties still runs out and comes back on its clock.
- THE ONE TABLE: records/target/BOHEMIA_BOARD_SHELF.json counts (and its mirror town_clock.json jobs.most_at_once, the gate holds them
  equal). The code: one function, slices/bohemia_board_shelf.js countOf, read everywhere the board's size was read.
- WHY THE SIZE AND NOT THE CLOCK: measured, a faster comeback (the cooldowns over 1.2) gives x1.09 at his pace (x1.30 at the fastest), so it
  feels different by how fast he plays; one more job sometimes on the board gives x1.20 at his pace, and it is the thing he SEES when he
  rides in. Both together overshoot (x1.29).
- MEASURED AFTER (the same 30 days): offers 0.72 -> 0.86 a town a day (x1.196), camps 0.73 -> 0.95, towns 1.08 -> 1.24, big houses
  0.42 -> 0.49; EMPTY DAYS 5.0 -> 2.4; idle 70.5 -> 57.6 hours; jobs done 35.4 -> 36.7.

### 563, THE PAY IS THE DANGER
- ONE NUMBER: a job's danger is the worth of the bands it deals him (the danger reader's own roll, the band he meets, each man at his
  Battle Brothers worth, a maybe at its chance, the road's chance fights left to the road). Its pay is its time (the map hours at what
  the crew burns, the baked row, unchanged) PLUS that danger at one price: 12 batteries a hundred worth (the measured aggregate of every
  killing job read today, 12.29, so the valley's money stays where ECONOMY TWO put it), times Battle Brothers' own skull premium (the
  difficulty to the 0.3: 0.91, 1.00, 1.09). records/target/bb/job_pay.json danger; engine/bohemia_job_pay.js fromDanger; the danger read
  is slices/bohemia_job_danger.js worth (kept a day per job, town and crew, so the number does not move while he looks).
- SO: the tunnel watch's base of 142 (300 on his board after the start's shelves and his name) would need about 900 worth of fight
  (six brigands) to be true; its two fights of one hyena each (400 worth) now pay about 48 plus its 33 of walking and waiting, two easy
  hunts' purse; the coyote job pays a coyote's purse; the giant pays a giant's. The floors go (rule 563 is
  newer than 303's and 323's killing floor); a killing job never pays under a walk's (the quiet floor, 10 a skull).
- WHERE THE DANGER IS NOT READ YET (the fight's rules still loading, a checker's page): the old sum stands until the read is in.
- THE OFFER SAYS IT (563(c)): the offer's line under the pay, on a killing job, is 'PAID FOR WHAT YOU MEET: 2 HYENAS IN 2 FIGHTS' (who and
  how many, from the same read the pay came from; draft, WORDS' to overwrite), replacing 'KILLING WORK: THE BLOOD PRICE IS IN IT' and the
  men line ('PAID FOR ALL 9 OF THEM'): one line, the truth, and it is the line the purse was worked out from. The stars on the client's
  name stay the AUTO read for his company (rule 254). Rule 554's 'who' (BESTIARY ELEVEN) makes the band read the band met: this pay
  follows whatever the fight deals, people or animals.

## s4 THE GATES
- ABOUT 20% MORE JOBS (gates/about_twenty_percent_more_jobs_gate.js): M1 the table (camp 1.2, town 2.4, fortress 1.2; the clock's mirror
  equal); M2 the 30-day play measures offers a town a day at 1.2 x the whole tiers (within 5%), every tier up, the order of the tiers
  kept; M3 empty days fall; M4 a board's size holds its whole turn and the roll is the place's own; M5 THE CAUSE planted (the whole
  counts) reads x1.00, red.
- THE PAY IS THE DANGER (gates/the_pay_is_the_danger_gate.js), as built: P1 the table and the engine (the tunnel watch with two hyenas
  pays its walk and 48); on the demo, a new crew and twelve men, two valleys, day 10: P2a every killing read paid from the danger read;
  P2b every kind's median pay over danger inside 0.75 to 1.33 of the median, a kind above it only when its purse is mostly the walk and
  under the median purse (the courier you follow: 9.3 hours of walking for a maybe-fight, purse 50); P2c no top-quarter purse over 1.5x
  the median unless 40 in 100 of it is the walk (Battle Brothers pays a delivery's distance), no top-quarter danger under half; P2d three
  skulls over one inside 1.0 to 1.3; P2e the danger paid is the danger met (the read's worth equals a fresh roll); P3 THE CAUSE planted
  (the pay sized by the men) red; P4 on his phone the offer says 'PAID FOR WHAT YOU MEET: ' and the read's who.

## s4b MEASURED AFTER (the gate's survey; 2,108 killing reads)
- Pay over danger: the middle half 12.9 to 15.1 a hundred worth (was 10 to 22.5); every kind 0.84 to 1.25 of the median but the
  courier you follow (1.80, its walk); three skulls x1.21 one skull's (was x2.4); 100 in 100 paid from the read; the read's worth the
  fresh roll's in 100 in 100.
- FOUND ON THE WAY: the danger reader's reads (the stars) were keyed without the campaign, so a new valley in the same page read the last
  valley's bands; the campaign is in the key now (slices/bohemia_job_danger.js readKey).
- ON HIS PHONE: Church's tire yard (jk-burn-tires, two men): 'PAID FOR WHAT YOU MEET: 2 MEN', 66 batteries.

## s5 WHAT MOVES
- Jobs with small fights pay less (the courier's one coyote, the collectors' maybe-kids, a three-skull giant hunt that is one beast);
  jobs with big fights pay more (the caravans' and the farms' crews, the clear-crew). The valley's total pay is level (the price is the
  measured aggregate).
- ECONOMY TWO owns the battery table: the price is one row (job_pay.json danger.price), TUNING's to move.
- BESTIARY reads it: if a door deals less than its words (a people job dealt one hyena), the purse now says so; the door's 'who' is rule 554.

[bb A Battle Brothers contract's skulls set its pay and its enemies with one multiplier; a town holds its size in contracts]
[analog horror: the board's paper says what is waiting at the mouth of the tunnel, and the purse is counted out for exactly that]
