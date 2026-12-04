# FIXES EIGHT 12/4 -- THE WALK IS DONE, AND MAIN'S REDS AT THE ROOT

The coordinator's ask (VAMILY, FIXES 7's NEXT, rules 480, 482, 495, 507, 510; 461(c) amended: nothing that waits for a tap, gates
in the foreground with a timeout): (1) finish the full test run from FIXES 7's book (620 of about 1,278 answered); (2) fix main's
reds at the root. Session: session_01GKDyuwTvfaUpCqmoLUEK4Z.

## 1. THE SUITE LINE (rule 13), the walk in steps, done

The walk began on main cb6701e27 and took about 90 steps of 578 s (each under the 10-minute foreground window), main moving under
it (the line is a walk across main from cb6701e27 to 184365410, the way FIXES 6 and 7 walked). The book:
records/BOHEMIA_FIXES_SEVEN_SUITE_DONE_12_2_26.jsonl (slim: name, ok, secs, started, cut, alone, note; a later line is the verdict).

| | |
|---|---|
| the table when the walk ended | 1,342 gates (1,344 now: THE BANDS KEEP CLEAR and THE PLACES BESIDE A TOWN registered after, not run) |
| ANSWERED | 1,298 = GREEN 872 + RED 426 |
| RED, quarantined (they never decide a ship) | 327 |
| RED, new (not on the quarantine) | 99, every one walked alone or named below |
| QUARANTINED BUT RAN GREEN (CAN LIFT) | 16, listed in section 4 |
| OVER THE WINDOW (cannot finish in a 10-minute step, never red or green) | 44, listed in section 5 |
| NEVER RAN | 0 of the 1,342 |

## 2. THE WALK'S OWN TOOL, FIXED AT THE ROOT (gates/bohemia_gates.py _run_all, BOHEMIA_SUITE_STEP; SUITE HONESTY 36/0)

Measured first: step 1 and 2 answered 6 gates each, step 8 answered 0. A gate the times file never saw is guessed at a minute (60 s
pure, 240 s browser; a gate whose file the runner cannot read is guessed a browser), so ten-minute gates sorted among the quick
ones and held all three browser slots for whole steps. Three changes, each with its leg in SUITE HONESTY A23:
- A CUT REMEMBERS HOW LONG IT RAN: a step that cuts a gate writes {name, cut: seconds}; the next step never guesses under it, so it
  sorts behind the quick ones (steps went from 6 to 15-30 answered). Leg: a cut of 400 s in a 300 s step is OVER and never started;
  CONTROL without the line, it starts and answers; the step writes the line.
- A CUT GATE NEEDS MORE THAN IT RAN: THE FIRST THREE BOSSES was cut at 577.9 s of a 578 s step and the next step compared 577.9 to
  the 577.9 it had left, so it was neither started nor named. Now the time is the cut plus one second, and the OVER filter compares
  against what is LEFT of the step, not its length. Leg: 299.9 s of a 300 s step is OVER (red on the old _expect, 34/1, planted
  by hand).
- A CUT GATE IS JUDGED BY ITS TIME, NOT BY HOW OFTEN IT STARTED: EVERY JOB KIND was cut at 244 s and 306 s, each time started late,
  and the started-twice count named it over a window it might fit. With a cut line the time only climbs (a retry starts only with
  more left than its last cut), so the filter names it once it passes what a step has left. A start with no cut line (the step
  itself killed) still counts (A22). Leg: twice started, cut at 100 s of a 300 s step, is started again and answers.
CPU measured inside a step: 89% user, 9% system, 1% idle with three browser slots, so a fourth slot would only invent load reds.

## 3. MAIN'S REDS, AT THE ROOT

| red | where the cause was | the fix | proof |
|---|---|---|---|
| OPTIMIZE LOOT ('townSellMult is not defined') | ECONOMY SIX's rule 503 (12/1) put the place's size (Battle Brothers' settlement level: camp 95%, town 102%, fortress 110%) into the shop's sellBack; engine/bohemia_spoils.js sellBack, the price OPTIMIZE LOOT sorts by and the end screen shows, never took it | engine sellBack multiplies at.town in the shop's order; the spoils screen reads o.sell.town; the gate's P4 cut is handed each test town's size | 20/0; CONTROL the old formula reads 1,388 of 2,400 pieces equal to the shop's |
| WHO YOU HIRE FIGHTS ('BohemiaMoneyWords is not defined') | the gate runs BOH_START, cut from the demo, on a bare page; ECONOMY SEVEN 12/4 made BOH_START call engine/bohemia_money_words.js, which the shell loads in its head first (the demo's line 7). The game was right | the gate (and GEAR NEVER VANISHES, the same harness) loads every engine module the demo's own head loads before BOH_START, read off the demo | then a second, older race, measured 2 runs in 3: the crew door keeps the closing frame on the page up to 2.5 s and the leg read its old company; now it reads only the frame its click opened. 21/0 four runs in four |
| THE WHY LINE W7 and EVERY TYPE THROUGH A FIGHT E5 | BESTIARY 5's Old Order (11/30, kinds oo_*) is dealt by the fight but was in neither of the fight's name tables: records/target/bb/fight_reasons.json who (its bands were 'nobody') and BOHEMIA_FIGHT.html THEY_ARE (a loss to them said 'The road crew keep the field') | both carry it, the data's own name (factions.old_order.name), draft:true | THE WHY LINE 20/0 (was 18/2); E5 38 of 38 named, its plant still bites. The VOTE card shows the end card before and now |

Green alone on main now (load in the pack, or fixed under the walk by their owners): THE START SCREEN 12/0, TAPE AT EVERY STALL 8/0,
and 31 more by the confirm walk (section 6).

## 4. QUARANTINED BUT RAN GREEN (CAN LIFT; PLUMBER keeps the debt, the ratchet only goes down)
DROP A JOB RIGHT IN THE TOWN; EVERY FIGHT HANDS HIM BACK; EVERY ITEM HAS AN ICON; FATIGUE COMES BACK EVERY TURN; MEET BEFORE YOU
FIGHT; NO OVERLAP; SETTLEMENT PEOPLE (ORPHAN); THE BLOOD IS CRASHBOX; THE FIGHT DRIVES THE MUSIC; THE FIGHTS MUSIC YOU CAN HEAR;
THE FIRST BOSS CHANGES THE MAP; THE FIRST FIGHT TEACHES; THE SONGS GO IN; THE TAP CHANGES THE MAP; THE TOWN AND THE HIRE; WEAPON
SHAPES. (Ran green in the pack; strike each line in gates/BOHEMIA_QUARANTINE.txt and lower gates/BOHEMIA_RED_DEBT_RATCHET.json.)

## 5. OVER THE WINDOW (44; their owners split them, as THE BOSS ARRIVES was split)
Cut at the whole step (578 s, under the pack's load): EVERY JOB KIND, THE JOB TELLS THE TRUTH IN BLOOD, MOST JOBS FIT THE COMPANY,
JOBS THAT FIT THE COMPANY, THE NIGHT THE TURN AND THE BID (JOBS); EVERY FIGHT WON COUNTS, THE DANGER RAMPS TO DAY FIFTY, THE KILL
CAMS, THE FIGHT HOLDS THE WHOLE GRID, THE REBUILT FIGHT PLAYS, BEAT ON A PHONE (COMBAT and its heirs); FACTION ARC; THE MAP PAINTS ON
EVERY CORE and NEVER CHOPPY (THE FRAME WALK) (PLUMBER, solo); THE FIRST THREE BOSSES and the whole next-three family, sixteen rows of
gates/the_next_three_change_the_map_gate.js (THE BURN to THE MIDWIFE: each walks every boss before it, both ways, so it grows down
the ladder; BOSSES: one way a row would halve each); THE BESTIARY FLOOR; THE BIG INSIDES, TWO, THREE; THE MAN'S CARD ON THE PHONE;
SCAVENGE IS THE RHYTHM; SEARCH THE LOT ANSWERS; THE STAFF FIGHT TOO. Started twice before cut lines existed: THE FIGHT IS CLOSE,
TILES ARE LEGOS, THE NEW ENEMIES, TWENTY FIGHTS NO CRASH, NO BOSS A SURE WIN, THE BANDS KEEP CLEAR, THE PLACES BESIDE A TOWN.

## 6. THE 99 NEW REDS, CONFIRMED ALONE (one at a time on main 184365410 and after; the confirm book is this lane's scratch)
Fixed this round: 3 (section 3). Green alone (load, or fixed by their owner under the walk): 33. RED ALONE, by owner (the
first failing line is in the walk's book under each name):
- RUN TWO: EQUIP FROM THE STASH, ONE FILE LOOP (TimeoutError), ROSTER HURT, THE FACE IS HIS OWN FACE, A TWO-HANDER WEARS ITS OWN
  NAME (the fight hands him a dagger, not the warfork), A FEW WOMEN AT THE POST (407 in 10,000 against 400 within 4)
- UI / UI THREE / UI FIVE: THE COMPANY SCREEN BATTLE BROTHERS SIMPLE, THE STAT ICONS, STATS ARE BARS IN HIS ORDER, HIS FINGER ON THE
  DOOR
- FIGHT SCREEN: THE MAN'S SHEET, EVERY SHOT IS FELT; COMBAT: THE FIGHT DRAWS WHAT HE WEARS (173 of 184 looks carry the door and the
  pistol), THE FORMATION IS KEPT; COMBAT TWO: THE OLD LAYOUT THE NEW HOUSES; COMBAT FOUR: A MAN IS DRAWN ONCE
- SOUNDS / THREE / FOUR: ONE SONG ONLY (REPO MAN's machine party 0 hits), THE DOG AND THE BIG BLADE HEARD (no earlier sprite), THE
  WATER HEARD
- WORLD THIRTEEN: THE MAP NEVER WAITS ON THE GLASS (borders 128 strokes a frame); COOK: THE STRIP READS AS THE STRIP (0.04% of the
  glass the marquees' paint); JOBS 4: THE NAME AT BATTLE BROTHERS PACE; WORDS TWO: THE VOICE IS HIS WORDS
- PEOPLE (archived lane; the walked street): CREDITOR STANDS, CREDITOR WAITS, WHO YOU WERE -- read the dead walk, re-aim or retire
- ANIMATION: THE CREW SCREEN SEES THE FIGHT; MOTION 3: THE UI MORPHS EVERYWHERE; PLUMBER 8: THE LOT IS BAKED WHILE HE READS;
  PLUMBER 9 and COMBAT 8: THE PATCH LAYERS ONLY GO DOWN; WORLD 16's heir: BLOCK STRIKES; EYES: EYES (text wider than its box)
- FIXES (this lane, NEXT): THE FOURTEEN EYES FOUND THREE -- F554 the post's keeper and retinue lines cut on the phone ('These want
  work. Look them ove'), F553 YOUR PLACE's card says 'NO PLACE YET Your crew shows you good ground on the map.' where it gave the
  block's own reason (its plant reads the same, so the card's flow moved: HOME BASE's YOUR PLACE IS EASY, 11/27, first suspect);
  THE FOURTEEN EYES FOUND FIVE (1 leg)
NOT YET CONFIRMED ALONE (27, the slow ones; the next FIXES walks them with the confirm book): THE CARD READS CLEAN, THE PLACE IN THE
DARK, THE SEED, AUTO AT 4X NEVER CRASHES, THE BOARDS ALWAYS HAVE WORK, THE PHONE, EACH SLOT ITS OWN PICTURE, FIRST PLAY IS LIGHT,
THE CAMP COMES ALIVE, THE CAMP LOADS IN ONE GO, THE FIGHT IS READ WHILE HE READS THE CARD, YOUR PLACE PLANTED, THE FOURTEEN EYES
FOUND TWO, SIX, SEVEN, THE LAIRS ARE WORTH IT, EVERY WEAPON HAS ITS RANGE BANDS, ONE PACE ON THE BEAT, THE UI HOLDS ITS FRAMES, ONE
HAND OR TWO, AUTO NEVER WASTES A TURN, HIS PLACE HIS WAY, THE PLACES WEAR THEIR OWN PIECE, THE NEW BUILDS THE IPHONE'S WAY, TWENTY
FIGHTS HOLD MEMORY FLAT (UPRIGHT, SIDEWAYS), THE FLASH COSTS NO FRAMES. (The iPhone ones are PLUMBER 13's rule 507 work.)

## 7. HOW TO WALK A CONFIRM PASS (the next FIXES)
A done file with every gate but the targets marked answered, then the same step: BOHEMIA_JOBS=1 BOHEMIA_BROWSER_JOBS=1
BOHEMIA_CONFIRM_BUDGET=0 BOHEMIA_SUITE_DONE=<confirm.jsonl> BOHEMIA_SUITE_STEP=578 BOHEMIA_SUITE_TIMES=<the walk's book>
timeout -k 5 593 python3 gates/bohemia_gates.py. One gate at a time is 'alone'; 3 to 22 a step.

[bb Battle Brothers names who beat you on the defeat screen: a loss is to somebody]
[analog horror: the card still says the road crew while the drones that took your men stand in the static]
