# HOME DAYS ONE: THE 47-DAY GARDEN (12/16/26)

Ask row 1309 (the lane's prompt called it 1306; lanes took 1306 to 1308 first). Paolo 12/16, at his place, the garden bed's card
(records/paolo_screens/PAOLO_THE_GARDEN_BED_47_DAYS_12_16_26.png): THE BEDS, GOING UP 47 DAYS. His words: '47 days for garden bed?'.
The data: rank II THE BEDS costs 100 and takes 2 days (records/target/bb/home_base.json ranks.things.garden).

## s1 What the numbers say
engine/bohemia_home.js rankUp sets `up.day = day + 2`; rankOf shows `left = up.day - day`; the map calls both with homeDay() = DAY.day.
So 47 left = his place's record and the day clock disagree by 45 days. The day clock only goes up (engine/bohemia_dayloop.js: L.day++
and restore), so either an OLDER save of the game came back under a newer place, or the place came from a game further ahead.
His own 12/15 screen (PAOLO_HIS_PLACE_THE_SLOTS_12_15_26.png) reads BOHEMIA DAY 3 at his place: his game is early, and his card
is exactly 50 - 3.

## s2 Where the two live
- The day clock rides the ONE save (the shell's two-slot CITYSAVE, `bohemia_city_save.a/.b`, citySnapshot().loop).
- His place lived in ITS OWN KEY (`bohemia.home.v1`, written by homeSave on every change), outside that save. The same class as
  __THE_PEOPLE_RIDE_THE_SAVE__ (the people lived outside the save and a rollback desynced them).

## s3 Every door, played on the demo (scratch repro, his kind of save: a place planted on day 2, a garden bed, THE BEDS paid on day 48)
| door | what came back | agrees? |
|---|---|---|
| a plain reload (the tab killed, the link again) | day 48, THE BEDS 2 days | yes |
| a NEW GAME (three taps), its rolled code | day 1, a fresh place, no rank | yes |
| the fight's redo (a road fight's bell, the page killed mid-fight) | the bell keeps the save AND the place's key (42 keys, both day 48); day 48, 2 days | yes |
| AN OLD TAB of the game (his phone keeps tabs; the link opened again is a second copy on one disk) | the old tab, left at day 3, glanced at and left: its blur posted its game, the shell counted its generation up from the disk's (gen 17 over gen 16) and it became the newest save; every reload after: DAY 3 under the place's day-48 rank: **THE BEDS GOING UP 47 DAYS** | **NO: his card, exactly** |

The old tab is the cause. BohemiaSave.save took `max(slot gens, its own) + 1`, so ANY tab's save became the newest, however old the
game in it. The place's key was not touched by the old tab (a glance writes the main save only), so it kept the newer rank.

## s4 Found on the way: the walk's house wiped his place (ask row 1315)
The map's file had TWO top-level `var HOME`: the walk's house (homeFind, 8/11) and his place's record (__HOME_BASE__, 11/8). homeFind
assigns `HOME = {x, y, door, cell}`, and phoneState() asks homeFind on the map. MEASURED from his late save: after one phoneState(),
HOME.rec and HOME.key were gone; his place would read as never planted and save under the key 'undefined'. The walk's house is now
WALK_HOME (vistaClose, REROLL and homeFind's cache with it); one HOME in the file.

## s5 The fix
1. **An old tab never writes over a newer game** (engine/bohemia_save.js, inlined verbatim in the shell): a tab knows the newest
   generation it read (until its first write) or wrote; finding a newer one on the disk, it is overtaken (`stale`) and writes nothing
   more. The shell (staleTabGoesHome) reloads it onto the newest game the moment it is on his screen: the title, CONTINUE on its day.
   Nothing pops up. Planted: window.__SAVE_OLD_TABS_WRITE.
2. **His place rides the one save** (__HIS_PLACE_RIDES_THE_SAVE__): citySnapshot carries `home`; applyRestore adopts it (held until
   the place's code has loaded, when the answer comes first); the key is its mirror; homeSave bumps HOME.rev and saveSig reads it, so a
   change to his place moves the save. Whatever brings a save back brings the place it was saved with. Planted: __HOME_RIDES_ALONE.
3. **The repair, silent** (BohemiaHome.mend(rec, day)): once the clock is the game's (the restore answered, with or without a save; a
   place read after that; the rank table landed), every timer of his place is put back inside its own length: a rank going up is at
   most its own days off and never paid after today; a place he built, the run's next dog (kennel.since), the man at the gate (gate.day,
   gate.until within its wait, gateLast), a caller's wait and the day he planted are never after today. With no rank table yet a rank
   is left for the mend after it loads (measured: a mend before the table cut THE BEDS to 1 day). His phone as it stands opens with
   THE BEDS at 2 days. Planted: __HOME_NO_MEND.
4. **The card's floor**: rankOf's `left` is never more than the rank's own days.
5. **The card says it once** (rule 661): 'Garden bed, rank I. The garden bed, we put it up. It stands. +1 food...' is now
   'Garden bed, rank I. +1 food and water a day, more when somebody works it.' A thing with no rank says 'The X. We put it up. It
   stands.'; a gift 'The X, a gift from Y. It stands.'; one going up 'The X. It goes up tonight.'

## s6 Every other timer that counts days against the clock
| timer | where | fault before | now |
|---|---|---|---|
| his place's ranks (all 13 things) | rec.ranks[id].up.day / .at | the 47 | mended; the card's floor |
| his own buildings (yard, forge, lookout...) | rec.places[].day, done when day > p.day | an older clock hid a built place until the day came | mended to today (stands tomorrow, its own one day) |
| the kennel's run | rec.kennel.since, next = every - (day - since) | 'next dog' read every + the gap | mended |
| the man at the gate | rec.gate.day / .until, rec.gateLast | waited the whole gap; no new stranger for the gap | mended inside `waits` |
| a caller from the web | rec.calls.open.day, silence is a no after wait_days | never expired for the gap | mended |
| the day he planted | rec.planted.day (the gate's first_day) | no stranger for the gap | mended |
| the stall's new stock | rec.stall.day, an equality (a new day restocks) | a clock gone back restocked once; never a long wait | left: an equality cannot run ahead |
| the shelves, the wall of names, the morning | r.ready (mornings), memLeft, lastMorning (equalities) | none | left |
| the hoard, the burned lots, the yard's lessons | day stamps only (no wait counts on them); REBUILD is a tap | none | left |
| the lots (the garden bed itself, every build) | LOT_BOOK, inside the one save already (citySnapshot().lots) | rode with the clock | unchanged |

## s7 The gate: HIS PLACE KEEPS THE DAY (gates/his_place_keeps_the_day_gate.js)
S1 mend on a record 45 days ahead (planted: the old count reads 47, red); S2 no rank of 13 things ever shows more than its own days
(156 records); S3 one disk, two tabs, the overtaken tab writes nothing (planted: old tabs write, the game a third tab opens is day 3,
red); S4 the shell's save is the engine file verbatim and the demo carries the way home; S5 the wiring. Live on the demo: L1 the old
tab (B left at day 3, A to day 48 with THE BEDS; B glanced at writes nothing and reloads onto day 48; the link again: day 48, 2 days);
L2 his phone as it stands (planted: the record before the page opens, 47 days ahead, red; opened: 2 days, mended silently); L3 the card
on the glass by a real tap; L4 the fight's redo; L5 a new game; P1 planted, the way it was on a second phone: day 3 under day 50, red.

## s8 Pictures looked at (rule 664; his late save, day 52, the rank broken 47 days the way his phone holds it, the page opened again)
records/home_days_one/garden_card_phone_portrait.png, garden_card_phone_landscape.png, garden_card_widescreen.png: DESI says
'Garden bed, rank I. +1 food and water a day, more when somebody works it.' once; THE BEDS · GOING UP 2 DAYS. Made by
tools/bohemia_home_days_one_eyes.js <profile>.
