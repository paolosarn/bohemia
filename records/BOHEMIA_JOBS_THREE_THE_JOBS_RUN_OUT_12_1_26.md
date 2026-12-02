# THE JOBS RUN OUT (JOBS 3, 12/1/26 into 12/2; BUILD 12/2p)

VAMILY rule 504 (d), with (a); ask rows 828 and 826 (JOBS' part).

Paolo 12/1: "in our game the jobs just refill, unlimited, automatically; in Battle Brothers there's 2 or 3 jobs max before you can't
get any more jobs, or I guess you could camp there for like 3 days." And: "make it clear to the player that it takes a certain
amount of time for quests to recharge... you plan your route of going to settlements, getting jobs, recruiting people."

## 1. Measured before

- Every board in the valley turned on ONE morning every 3 days (slices/bohemia_board_shelf.js, `floor(day / refresh_days)`).
- A job he took was replaced at once by the town's next: the draft filled the board back to its count, so a town never ran out.
- The boards held 2 / 3 / 4 jobs (camp / town / fortress, JOBS 2's 11/27 raise for variety).
- Nothing on the town screen or the map said when new work would come.

## 2. Battle Brothers first (rule 499(h))

The coordinator's read of the decompiled scripts (VAMILY rule 504(d)): `scripts/factions/settlement_faction.nut` offers at most the
town's size in contracts at once (small 1, medium 2, large 3) and after it hands one out offers no new one for 5, 4 or 3 days. The
scripts were not on this box (`/home/user/ninkjin` absent) and our library has no contract timing page; two web searches found none
either, so the ruling's own numbers are the source. Shops restock every 3 days (`settlement.nut`), each town on its own timer.

## 3. Built

- **One clock.** WORLD 19 shipped `engine/bohemia_town_clock.js` and `records/target/bb/town_clock.json` the same round (the men).
  This lane's jobs part is a marked section of THAT module, never a second clock: `jobsWin`, `jobsTurnsIn`, `took`, `untake`,
  `shut`, `now`, `words`, `say`, `campaign`. A town's page asks the map's copy (`master()`), so there is one store of takes.
- **A town's board turns the morning its stock does.** `jobsWin` IS ECONOMY SIX's `shopClock` at the board's days (3), so each town
  turns on its own morning and its new jobs and new stock come together.
- **The jobs run out.** The board shelf's counts are Battle Brothers' 1 / 2 / 3 (`BOHEMIA_BOARD_SHELF.json` counts, and its baker).
  Every job he takes leaves its place EMPTY for 5 / 4 / 3 days (the file's `jobs.days_before_a_new_one`), one place coming back at a
  time (a second job taken waits behind the first's). A fortress emptied on day 2 posts again on day 5, 8 and 11. A town that likes
  him still posts one more (rule 453); rule 335's "never empty" still holds for what the danger floor keeps back, never for what he
  took (504(d) is newer).
- **It is said plainly.** The board's keeper says it when the board is empty ("You took all the work this town had. The next job
  comes up in 4 days. Ride the round, come back."); one line under the board says NO JOBS LEFT HERE. THE NEXT ONE IN 4 DAYS, or NEXT
  JOB HERE IN ..., or NEW JOBS HERE IN ..., with NEW SINCE YOU WERE HERE when the work is new since his last look. His map's held
  finger on a town he has been in says it under WORLD 19's refill line: NO JOBS · NEXT IN 4 DAYS, or 2 JOBS · NEW WORK.
- **A take is counted once, on his yes.** The town screen counts it the moment he says Take it (so the board it draws next is
  already short: MEASURED, the board redrew before the map heard the take and posted a refill he then "read"), the map again when the
  job lands (the job's id makes it a no-op), and a take the map refuses is given back.
- **The day loop's minute.** A night played turns the map's day at 22:00 while its hour reads 22:00, so day x 1440 + minute ran a day
  ahead until midnight. The clock reads the day loop's own day and minute. The same arithmetic was why THE ROAD AND THE LINE R4 was
  red on main (a leg read 1529 then -1363 minutes); fixed there too.

## 4. What the small boards cost, measured, and how it was kept

At 1 / 2 / 3 a camp's one job was always its news (a sick spell, a market day) or its own person, and a town's two its news and its
own person, so the valley's pass that spreads the kinds had nowhere to put a hunt (no hunt reached a new crew by day 31) and the
Trades' own scrap road was never posted in 40 days. Now:
- a ONE-job board takes turns: its own people ask on one turn (each in turn), its news or the valley's work on the next;
- the valley's pass tries each skull level of a missing kind, not only the gentlest;
- on a one-job board the valley's pass may stand in for a news job whose kind is posted twice or more elsewhere (never a raid's,
  never the town's own person);
- at the posting, a kind posted nowhere goes up from a place's own list once its danger read says it fits.
Result on the demo (K7QM9X, a new crew of three): all nine kinds by day 4 (the hunt on day 1); every town's road and line person
within its first six turns (days 1 to 16). THE KINDS HE MEETS K3 and THE ROAD AND THE LINE R2 re-aimed to 504(d) with the reason in
each; DROP A JOB IN THE TOWN asks its swap at a fortress (a two-job town is empty once both are taken).

## 5. Rule 502's part (the handoff's)

Every human job fight hands the enemy math his strength except one: the ambush's "they knew" turn always sent 2 scouts. Now a third
of the contract's party (`n: party, share 0.34`). Beasts and the lone giants stay one by rule 389; collect is already a share.

## 6. Gates

THE JOBS RUN OUT 14/0 (new: C1 to C4 the clock, D1 to D6 the deal with a mutation, P1 to P4 on the demo by real taps). WORLD 19's
THE ROUND OF THE TOWNS 8/0 on the merged module. THE KINDS HE MEETS 7/0, THE ROAD AND THE LINE 7/0, THE BOARDS ALWAYS HAVE WORK 24/0,
DROP A JOB IN THE TOWN 9/0, A JOB HAS ONE DOOR 4/0, THE WORK SPANS HIS STRENGTH 6/0, GET IT BACK 6/0, EVERY FOE AGREES 4/0, THE NIGHT,
THE TURN AND THE BID files 7/0 (its browser half did not finish inside ten minutes on this box: NOT RUN). PATCH LAYERS: this lane's
pasted copy (campaign) removed; its R2 (the fight page's hooks) and R5 ('fill' in the bosses and camp files) are other lanes', red on
main.

## 7. Next for this lane

- The early hunt holds by four rules now; watch it on EYES' sweep.
- The town plate on the map could carry NEW WORK beside WORLD 19's NEW MEN (one line in townPlateText).
- The handoff's list: 493(c) the company's next goal on the phone; the rest of Battle Brothers' hunts; GAP 3 and GAP 4.
