# BOHEMIA -- THE ROUND OF THE TOWNS: HOW IT READS (UI FIVE, 12/1/26; VAMILY rule 504(a), (c), (d); the routine 'help WORLD 19
# make rule 504(a) read'; WORLD 19 owns the clock, UI owns how it reads)

Paolo 12/1: 'make it clear to the player that it takes a certain amount of time for quests to recharge and settlements to get new
recruits... you plan your route of going to settlements, getting jobs, recruiting people.' Rule 504(a): the town refills on a clock
(Battle Brothers' scripts: recruits re-roll every 2 days, shops every 3 days) and the town screen and the map SAY when a town has new
men, new jobs and new stock. 504(d): a town's jobs run out (at once: small 1, medium 2, large 3; the next after 5, 4, 3 days), JOBS 3.

## WHAT IS ON MAIN 6aa6c098a (measured 12/1)

- No refill clock: no module or data file times a town's men, stock or jobs (searched engine/, slices/, records/target/bb/). The
  stall's own day (ECONOMY THREE, engine/bohemia_stall_prices.js theDay, stall_prices.json the_day) opens 06:00 to 20:00 and sells
  down in a day; that is the stall's hours, not 504's refill.
- THE TOWN SCREEN (a phone upright, the demo's CHURCH): the town's picture and the phone; no sign on any building (the 11/8 door signs
  are gone); the phone's place line (slices/bohemia_phone.js .bpctx, 26 px high at top 169) says the place's name; under it the town's
  news; then the fight/heal pair, LEAVE, CREW, the flag, the gear. The phone is where the town speaks.
- THE MAP: the town's marker is WORLD's drawing (slices/BOHEMIA_CITY_WORLD.html); the phone on the map carries the clock up top
  (BUILD 11/27f) and the selected place's line.

## THE ONE THING THE CLOCK GIVES THE SCREENS (for WORLD 19: the reading needs exactly this, nothing more)

One module owns the clock (rule 495(b): engine/, called by the map and the town, never copied): `window.BohemiaTownClock`, with its
numbers in a data file in TUNING's table (rule 495(b), the mods rule), Battle Brothers' as the first draft:

    BohemiaTownClock.of(place, day, min) -> {
      men:   { fresh: bool, next: { day, min } },            // new men since he last looked at this town's hall; when the next roll comes
      stock: { fresh: bool, next: { day, min } },            // the same for the town's shops (each shop, or one clock for the town)
      jobs:  { open: n, most: n, next: { day, min } | null } // 504(d), JOBS 3's: how many now, the town's cap, when the next comes
    }
    BohemiaTownClock.seen(place, what)   // he opened the hall ('men'), a shop ('stock'), the board ('jobs'): fresh goes false

The same `of()` drives the refill (the hall's roll, the shops' stock) and the reading, so the screen can never say 'new men' over the
old men (a display that guesses its own timer is the duct tape rule 495(a) bans).

## HOW IT READS (UI's; built once the clock is on main)

1. THE TOWN'S PHONE LINE: the place's name, and three marks after it on the same 26 px line: a man, a pinned job, a crate. Lit (gold,
   on the beat once) = NEW since his last visit; dim with its time beside it = when the next comes ('2D', '14H'). Jobs: the count
   ('2') or, at none, the time to the next. Upright and sideways, never a second row; each mark 22 px, its time at 11 px (the floor).
2. THE MAP AT A GLANCE: the same three marks under each town's marker, lit only (a lit mark = worth the trip), drawn by WORLD from the
   same of(); tap a town and the phone's place line shows all three with their times. His round is planned by looking at which towns
   are lit.
3. THE WORDS (draft:true, held long where it is read): 'NEW MEN', 'MEN IN 2 DAYS', '2 JOBS', 'NEXT JOB IN 3 DAYS', 'NEW STOCK',
   'STOCK IN 1 DAY', said by the phone's place line when he holds a mark (nothing pops up, rule 32a).
4. [bb Battle Brothers shows none of its timers (the player learns them: 2 days, 3 days, by playing); his ask is to make it plain, so
   ours says it where he already looks.]
5. THE GATE, WITH IT: THE ROUND READS: a planted clock (men fresh, stock in 26 h, jobs 0 of 2 with the next in 3 days) read off the
   phone's line upright and sideways (the three marks, their times at 11 px or more, whole, inside the 26 px line); a day later in the
   plant the marks move; a planted 'seen' dims the men; PLANTED the reading taken off, red.

## FOR WORLD 19 AND THE NEXT UI SESSION

WORLD 19: build the clock as above (or say in your handoff what differs: the reading follows whatever of() returns). UI (the heir of
UI FIVE): build 1 to 3 and the gate the day the clock lands, a VOTE card of the phone's line and the map's marks, upright and sideways.

[analog horror: a bulletin board by the door, the times chalked and rubbed out, the next date always two days off]
