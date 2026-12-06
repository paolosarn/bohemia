# CAMP NINE: THE WAIT (12/6/26)

VAMILY rule 567 (Paolo 12/6): 'The mechanic of having time pass and camping in a town and healing in a town is just completely
broken, bro. So fix that.' Rule 556: research first, this page, then the build; the build commits cite it. Rules 564 (no healing
without medicine), 565(d) (no claim without a real picture), 495 (one door), 499(h) (Battle Brothers first), 512 (budgets).

## 1. REPRODUCED FIRST (rule 567(c)), on main 76ff22b3b, the demo, his HEAL app tapped for real

Probe: tools/bohemia_camp9_the_wait_probe.js (phone 390 x 844 and laptop 1366 x 768, the same numbers on both). Three men hurt
(YOU 30 of 60, DESI 15 of 60 with a Ripped Ear 4 days, RAUL 45 of 60), 12 doses in the bag.

| # | what is broken | the numbers | picture |
|---|---|---|---|
| 1 | **INJURIES NEVER CLOSE WHILE HE WAITS.** The rest stops the clock the hour blood and armour are full, and a wound is neither. | town: 06:00 to 11:00, then the clock stopped; DESI's ear still 3.79 of 4 days; road: 11:10 to 16:10, the same. His man says 'Everybody's patched up', the camp says 'STOP EVERYONE WHOLE', with an open wound. | records/target/camp9/BEFORE_TOWN_PHONE.webp, BEFORE_ROAD_PHONE.webp |
| 2 | **NOTHING MAKES TIME PASS WHEN NOBODY IS HURT.** HEAL with everyone whole stops the clock the moment the rest stands; in a town the phone's PLAY key is grey. He cannot wait for morning, for a stall's delivery, for a job's hour. | town: 0 minutes in 8 s; road: 0 minutes in 30 s | BEFORE_TOWN_WHOLE_PHONE.webp |
| 3 | **NO CHOICE OF HOW LONG.** The one control is HEAL, which means 'until the blood is back'. No hour, no until morning. | - | - |
| 4 | **HE CANNOT SEE HIS MEN HEAL.** In a town the only sign is a tiny red bar over one or two heads; on the laptop the clock is 11 px in the far corner. No man's name, no wound days, nothing filling. | - | BEFORE_TOWN_LAPTOP.webp |
| 5 | **THE DOCTOR CANNOT HEAL BLOOD.** The clinic only halves a wound's days; to get blood back he must wait. | - | - |
| ok | the medicine (rule 564): 5 hours healed 90 hit points and 0.21 wound days, the bag 12 -> 8 (4.7 doses owed, 4 whole taken, 0.7 carried). The clock and the hours agree (an hour a beat, 60 minutes each); nothing double-counted; the valley's parties walked 6 steps an hour. | | |

## 2. BATTLE BROTHERS FIRST (rule 499(h); the wiki copy, reference/library/grok/wiki/PAGES_ALL.tar.gz)

- **Time on the map** (01_WORLDMAP.md, 10_UI_AND_FEEL.md): real time, PAUSE, 1x and 2x; a town's screen holds the clock.
- **Camping** (bb_all/0853, 01_WORLDMAP.md): 'the company can camp anywhere to rest, heal and repair; a camp can be attacked'. The camp
  runs until you break it or something reaches you; the game pauses itself when something needs you.
- **Hit points** (bb_all/0160_Attributes): 'lost hitpoints are recovered at a rate of 1HP/hour on march and 2HP/hour while camping';
  the Cook +33%. Ours: 5 and 10 an hour (condition.json, TUNING's measured clock) and every hit point costs medicine (rule 564).
- **Injuries** (bb_all/1936_Temporary Injuries): healed by 'medicine and time', one point of medicine a day for every injury
  (bb_all/1253); the healing is counted in DAYS, so a 4-day injury needs 4 days on the clock whatever the hit points do.
- **The temple** (bb_all/1763, 1936): 'Priests apply fresh bandages and pray for your wounded brothers to speed up their healing time
  for injuries, for a price': the time HALVED, price 20 x the town's price x the days left x (1 + 0.2 a level past one). Ours: the
  clinic, already the same, in batteries.

What makes it great: a hard fight leaves a week on the company; you choose between WAITING (time, food, medicine, the world moving
without you) and PAYING (the temple), and the camp is where you watch the week go. What makes bad versions bad: a rest that is a
button with a result (nothing seen), a rest that stops on the wrong thing (ours: blood full, wound open), and no way to just let
time go (ours: nobody hurt, no clock).

## 3. THE COOKED DESIGN (what he sees, hears and does)

**THE WAIT, ONE DOOR FOR TIME PASSING** (engine/bohemia_wait.js: what a wait is, when it stops and why, in one place, node-testable;
the map's camp hour, BOHEMIA_CITY_WORLD.html campHour, asks it every hour; nothing else decides when the clock stops):
- HEAL (the phone's red cross) in a town or on the road makes the rest, as before. The moment it stands, a strip of three tin keys
  sits under the top bar, on THE STANDARD (slices/bohemia_ui_standard.css): **1 HOUR · TILL MORNING · TILL HEALED**. The one running
  is lit gold (the standard's one way to show a pick) and its arrows step on the beat; tap it again and the clock stops.
- **TILL HEALED** starts by itself when anyone has anything to heal, as HEAL always did; under it, the math he would do himself:
  'ABOUT 3 DAYS · 7 MEDS' (red, 'YOU HAVE 4', when the bag is short). It runs until every man's blood, armour AND wounds are done.
- **1 HOUR** runs one hour; **TILL MORNING** runs to the next 06:00. Both run with nobody hurt: that is the 'just let time go'.
- **THE CLOCK ON THE TOP BAR RUNS**: an hour a beat (120 BPM), the top bar's clock and the camp's tape line move with it; in a town the
  long exposure stays.
- **THE WORLD MOVES ON** (it already did, kept): every hour the valley's parties walk six steps, the stalls' hour turns, nightfall
  bills the food and the batteries, the leaders' web reaches his gate.
- **HIS MEN, EACH ONE** (rule 567(b) 'each man's bar filling where he can see it'): under the keys, one line a man: his name, his
  blood bar red over his armour grey filling hour by hour, and a fresh wound as a red tag with its days ('EAR 3D'), going down by
  the day and gone when it closes.
- **IT STOPS ON ITS OWN AND SAYS WHY, in one plain line from one of his men's mouth with his face** (the camp's own campSay): 'One
  hour.' / 'Morning, jefe. Sun's up.' / 'Everybody's healed up, wounds and all.' / 'Bag's empty, jefe. Nobody heals till we buy
  meds.' (rule 564, kept). A crew coming is still a warning (rule 267(a), Paolo 10/26: the camp holds); a crew that reaches him is
  the meet card, which ends the rest (kept). A road card waiting holds the hour (kept).
- **THE DOCTOR HEALS FOR BATTERIES** (rule 567(b) 'when he would rather pay than wait'): the clinic keeps Battle Brothers' temple
  (half a wound's days, priced the temple's way) and adds **PATCH THEM UP**: every man's blood back now, her medicine not his, priced
  at the doses it would take from his bag times doctor_battery_per_dose (condition.json, TUNING's row, draft 3: a dose is one
  battery at the stall, so paying is three times the medicine and no time). Her line says what it is.

**FIXED AT THE ROOT** (rule 495): (1) the condition module (engine/bohemia_condition.js company()) says `healed` (blood, armour and
every fresh wound done) beside `done` (rule 278's 99 percent of blood and armour); the camp's stop reads `healed`, so 'Everybody's
patched up' is never said over an open wound; and `stuck` counts an open wound as waiting on medicine. (2) the stop rule lives in
engine/bohemia_wait.js, so the town's rest and the road's camp stop for the same reasons. (3) 'nobody hurt, nothing runs' is gone:
the clock stands until he picks a wait, and runs until it is done.

**NOT CHANGED**: the rates (TUNING's), the medicine door (CAMP EIGHT's), the camp's set-up hold (MOTION 3, PLUMBER 8), the warnings
(267(a)), a town is safe (273).

## 4. THE GATE (rule 567(d))

gates/the_wait_works_gate.js, played as he plays (the demo, phone and laptop, his HEAL tap, the strip's keys tapped): a hurt company
in a town waits 24 hours (TILL HEALED with a wound that needs a day, then TILL MORNING): the clock moves exactly the hours shown, the
hit points rise by the table's camped rate, the medicine falls by the table (a dose for 20 hit points, a dose a wound a day), each
hour's heal counted once (the module's own healed total equals the blood that came back), the clock never freezes while a wait
runs and never runs after it stops; nobody hurt, 1 HOUR moves 60 minutes and TILL MORNING lands on 06:00; the strip's man bars match
the condition; the doctor's PATCH THEM UP takes its price and gives the blood back, the bag untouched. Pictures at both sizes.

## 5. WHAT SHIPPED (BUILD 12/6zzzs THE WAIT WORKS), and what it found on the way

- **engine/bohemia_wait.js** (new, the one door): plan, check, estimate, morning, the words. Node-testable.
- **engine/bohemia_condition.js**: company() says `healed` (blood, armour and every fresh wound), `wounds`, `woundDays`, `list` (one
  line a man); `stuck` counts an open wound as waiting on medicine; `patch()` and `patchQuote()` (the doctor's own medicine,
  `cure({theirs})`); records/target/bb/condition.json `doctor_battery_per_dose` 3 (draft, TUNING's).
- **slices/BOHEMIA_CITY_WORLD.html** (the camp's own block): CAMP.wait (HEAL starts TILL HEALED), campDone asks BohemiaWait.check,
  campStopNow (the hour, the morning, his tap), campWaitPick, waitPost (BOHEMIA_WAIT to the rest's screen), the last beat of a wait
  with a time takes only what is left (TILL MORNING lands on 06:00), BohemiaMapCamp.wait/pick.
- **A SECOND BUG FOUND AND FIXED AT THE ROOT (rule 567(d) 'nothing double-counts')**: the day loop clamps a tick at 22:00 and DROPPED
  the rest of it, while advance() had already handed the whole hour to the healing, the parties, the carcass and the cool place. A
  camp started off the hour lost those minutes every night (an hour from 21:17 moved the clock 43 minutes and healed 60). advance()
  now keeps the tail and ticks it on the new day after the night's reckoning (window.__CLOCK_DROPS_TAIL: the way it was).
- **slices/bohemia_wait_strip.js** (new): the strip on THE STANDARD (u-panel, u-btn, the gold pick, t1/t2, no hand-typed type),
  three keys, the state line, the clock, each man's bar (BohemiaCondition.drawBar) with his wound in days; only the keys take a
  finger (a pinch or a pan goes through to the ground: THE CAMP READS AT A GLANCE G7 on its side caught it covering the pinch).
- **slices/BOHEMIA_SETTLEMENT_SCREEN.html**: loads the module and the strip; the clinic's PATCH THEM UP (her price at the town's
  buy multiplier; she speaks once on her sheet).
- **slices/bohemia_camp_look.js**: the tape's stop word is the stop's (MORNING, AN HOUR GONE, PAUSED, EVERYONE WHOLE).
- **slices/bohemia_phone.js**: the phone's camp word reads STOPPED for a wait he stopped or that ran out, WHOLE when healed.

THE GATE (gates/the_wait_works_gate.js, in the suite as THE WAIT WORKS): 21 of 21, phone 390 x 844 and laptop 1366 x 768, real
taps. W1 measured: DAY 1 06:17 -> DAY 2 06:17, exactly 1,440 minutes over 24 beats, one night billed, the top bar's clock
'DAY 1 09:17' -> 'DAY 1 13:17' while it ran, 90 blood back at 10 an hour, the wound 1 -> 0 days, the bag 20 -> 15 (5.5 doses owed,
5 whole taken, 0.5 carried; the module's count 5), healed counted 90, then the clock stood. --plant: the old stop and the dropped
tail turn N2 and W1 red (2 of 2). Pictures: records/target/camp9/ (CAMP_NINE_THE_WAIT.webp, the before and after on the phone;
_LAPTOP; AFTER_3_TOWN_TILL_MORNING, AFTER_5_THE_DOCTOR, AFTER_6_ROAD_HEALED).

[bb Battle Brothers: lost hit points come back 1 an hour marching, 2 camped; an injury heals by days on one medicine a day; the temple halves the days for crowns]
[analog horror: a trail camera on a motel lot, the timestamp running in the corner, three shapes on the mattresses not moving, the light going and coming back]
