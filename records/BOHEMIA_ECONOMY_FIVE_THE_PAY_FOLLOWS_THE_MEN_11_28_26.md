# ECONOMY FIVE: THE PAY FOLLOWS THE MEN (11/28/26)

VAMILY rule 491(b) ('the work scales with his power... at least one that his best men must sweat for, paid to match'), rule 493(a),
ECONOMY FOUR's handoff job 4 (with JOBS 2). BUILD 11/28r - THE PAY FOLLOWS THE MEN. Gate THE PAY FOLLOWS THE MEN
(gates/the_pay_follows_the_men_gate.js): data 6/0; demo upright 3/0; alpha sideways 3/0. VOTE card economy5-the-pay-follows-the-men-11-28.

## s1 MEASURED BEFORE

- A job's enemies grow with his company: the map's partyMath('job') deals the skulls' base men (4, 6, 8) x Battle Brothers' contract
  multiplier 0.94 x (strength / 100)^0.89, held 0.75..5, at most 13 (records/target/bb/party_math.json job_bb, job.max). JOBS 2 put each
  man's kit into the strength (slices/bohemia_job_kinds.js strength()).
- Its pay did not. The baked base (records/target/bb/job_pay.json pays: map hours x 2.75 + fights x 26 x the skulls) is the same for a
  company of three and a company of twelve. On the demo, the Church's two-skull 'restore the chapel': three men meet 4, twelve men of
  level 7 (strength 264) meet 13, and both were offered 126.
- The pay sum lived twice: the map's loopJobPay and the town board's payShown (slices/BOHEMIA_SETTLEMENT_SCREEN.html), each multiplying
  the same five parts (rule 495(b): one thing, one place).

## s2 HOW BATTLE BROTHERS DID IT (the finding that proves the handoff wrong)

The handoff said 'the pay grows with the fight's size as Battle Brothers' contract multiplier does'. It does not. The wiki
(reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/0827_Game Guide.txt L116-139, 'How much do they pay?'): contract payment scales
with the type, a random 90 to 110 percent, the skulls (a random band raised to 1.3), renown (x1.35 to x2.7), economic difficulty and
negotiation. bb_all/0828_Game Mechanics.txt L105: the roster's strength sets the contract's DIFFICULTY; 'Renown does not factor into
contract difficulty, but it does factor heavily into contract rewards'. So in Battle Brothers a strong company meets bigger parties for
the same crowns, and is paid for its growth through renown (ours: records/target/bb/renown.json pay_mult, x1 to x4.5) and through the
loot of the bigger party.

Ours keeps both of those and adds the men: realism first, a client pays for the gang his job is. Twelve armed men on the chapel is a
bigger job than four, and the man asking knows it.

## s3 BUILT (the logic in its owning module, rule 495)

- engine/bohemia_job_pay.js
  - size(skulls, men): the men the job deals over the skulls' base men, ^ size.exp, never under 1 (a small crew is never paid less,
    rule 303), at most size.cap.
  - sized(base, id, men, skulls): a KILLING job's fight part (its baked fights x per_fight x the skulls) times the size; the time part
    is untouched; a walk never moves (it brings no men).
  - offer(base, parts): THE ONE SUM, (base + the start's add) x its multiplier x clout x standing x the valley's short.
- records/target/bb/job_pay.json size: exp 1, cap 3.25 (job.max 13 over the smallest base 4), the words 'PAID FOR ALL {men} OF THEM'
  (draft:true, WORDS'), sourced.
- slices/BOHEMIA_CITY_WORLD.html loopJobPay: the men from loopJobMen(offer) (the party math's own count) or the board's number
  (offer.size), then the engine's sized and offer; no sum of its own.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html payShown asks the map's loopJobPay (this town's bar, the short, the men handed in); alone, the
  engine's offer. sizeHere(o) rides with the take (contract.size), so what he is shown is what he is paid. The card says
  'PAID FOR ALL 13 OF THEM' under the blood word when the job is paid for more than its base.
- tools/bohemia_economy_job_pay.js --strong: the purse with the company growing (3 men to 12, a level a five days, wages 1.1 a level by
  engine/bohemia_wages.js, every job dealing the map's men; --exp / --cap try a row).

## s4 NUMBERS

The strong purse (start 290, every job won, neutral standing; three pay rules on one world):

| day | strength | men | deals 1/2/3 skulls | old rule | base | sized | over base | over old |
|----:|---------:|----:|:------------------:|---------:|-----:|------:|----------:|---------:|
| 1   | 30  | 3  | 3/5/6   | 553    | 517    | 517    | 1    | 0.93 |
| 15  | 108 | 9  | 4/6/8   | 7,673  | 9,867  | 9,867  | 1    | 1.29 |
| 20  | 126 | 9  | 5/7/9   | 11,288 | 14,326 | 14,628 | 1.02 | 1.30 |
| 30  | 198 | 12 | 7/10/13 | 18,036 | 22,949 | 26,954 | 1.17 | 1.49 |
| 40  | 246 | 12 | 8/13/13 | 23,687 | 31,055 | 40,267 | 1.30 | 1.70 |
| 50  | 294 | 12 | 10/13/13| 29,429 | 38,342 | 53,381 | 1.39 | 1.81 |

exp 0.75 gives day 50 x1.65 over the old rule, 0.5 x1.52. Linear (a head at the fight's price) stays under double the old rule every
day, so it is a raise, not an explosion; it is the realistic one, so it ships.

On the page (demo upright and alpha sideways, the same): 'restore the chapel' (two skulls) 126 for three men meeting 4, 248 for twelve
of level 7 meeting 13; the phone's board, the same two-skull bid: 90 and 182; a walk (carry the deed) 30 and 30. Taken, the map's
contract pays the card's number.

## s5 ROUTED

- JOBS 2: the board's red job (__ONE_JOB_TO_SWEAT_FOR__) is now paid for its men; its card already says them. Nothing to change.
- TUNING: size.exp and size.cap are felt numbers (the one table): exp 1 is the realistic default; the probe is the tool.
- WORDS: 'PAID FOR ALL {men} OF THEM' (draft:true).
- BESTIARY 3: the dress (the enemy's kit tier) also climbs with his strength and is NOT paid; Battle Brothers pays it in loot (job 2 of
  this round: the champions' and lairs' prizes against the price table).

## s6 CHECKED

Pre-push pass green: THE PAY FOLLOWS THE MEN data 6/0, demo phone_portrait 3/0, alpha phone_landscape 3/0; A JOB PAYS FOR THE TIME AND
THE RISK 23/0 (two of its source checks re-aimed to the one-place code: the body now runs to the next function, payShown's standing read
from its body; never loosened). Full suite unmeasured since PLUMBER's line.

[bb Battle Brothers pays a contract by its type, skulls and renown and never by the roster; the roster only sizes the enemy. Ours pays the men too.]
[analog horror: the padre names the number the way you'd read it off a receipt, and the line under it counts the men like a body count.]
