# EXACT ONE: HE COMES BACK EXACTLY (12/17/26)

VAMILY rule 670(h), ask row 1324. Paolo 12/17, after BUILD 12/17a rebuilt his two fault veterans' numbers: 'Why cant their stats stay
exactly the same??? Moving forward man wtf'. A MAN LET GO COMES BACK WITH EXACTLY THE NUMBERS HE LEFT WITH.

## s1 MEASURED FIRST, on his late save, the code as it was (BUILD 12/17a)

tools/bohemia_exact_one_let_go_and_back.js on the demo from his late save (day 52, 44,000 batteries, nine hired veterans): THE ROAD
KNIGHT made a whole man (a perk bought, XP, a scar for life, a trait, his mood moved, the knife a post hire holds in his hire row, a
rondel dagger, a noble tunic and a hunter's hat on him), DISMISS, NOTHING on the phone, one night, another town's hall (the Mob; his
line was the Church's), TAKE BACK, the crew screen:

| field | before he was let go | after TAKE BACK (BUILD 12/17a) |
|---|---|---|
| HP | 68 | 67 (the hunger: a point a night) |
| END | 105 | 104 (the same) |
| main hand | rondel_dagger | dagger (the knife his hire row held at the post, made from nothing; his rondel dagger sat in the stash) |
| body | noble_tunic | nothing (left in the stash) |
| head | hunter_s_hat | nothing (left in the stash) |
| every other field | | the same |

And in the code: his hire row after the take-back carried no perks and no scars, so a fight started before the crew screen kept him
(engine/bohemia_hire_lock.js company, the fight's crewUnit) would pick him perks of its own (pickPerks) and hand him the hire row's
knife. And the crew screen's record (bohemia.climb.v1) never kept a man's STARS: a man whose stars the screen rolls by his place in the
list got new ones when a man ahead of him left (measured on the late save with hires that carry no face of their own: every open
renamed them and re-rolled their stars; a real post hire carries his face and his stars, the origin's men do not carry stars).

## s2 WHAT CHANGED

- engine/bohemia_shelter_line.js: thin() is gone, the hunger is gone from the engine's copies (OLD_HUNGER stays only to give it back);
  rebuild() gives a kept man every number exactly as he left it; the hire row says the same man (his perks, his scars, the gear on him
  by id); fromStash() puts the pieces the let-go put in the stash back on him (the same piece, else the same kind; a piece the company
  sold or gave away stays gone; nothing doubled); takeBack() records the take-back on his row (backFrom: nights, owes, day, town) and the
  keeper adds 'He took his gear back out of the stash.' when he did; thinOwed() and markThinBack() give an old take-back's hunger back
  once; faultBack() never counts a man whose record rode back as owed levels.
- slices/BOHEMIA_ROSTER_SCREEN.html: the let-go keeps what went to the stash, slot by slot, as each piece was (kept.stashed); the lay-on
  puts every slot back as his record says (an empty hand stays empty); the record keeps his stars and the repair's mark
  (saveClimb/loadClimb); __THE_HUNGER_GIVEN_BACK__ runs the repair once on load, the record first, then the hire row; keep in the
  screen's API.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html: the hall's card has no 'Thinner: health -N, endurance -N' line.
- records/target/bb/shelter_line.json: no hunger numbers, no 'thin' word; back_gear added (draft:true). The price (2 plus 2 a night) and
  the 10-night limit unchanged.

## s3 SEE IT THROUGH (rule 672(c))

THE DATA IT READS AND WRITES: bohemia.walked.v1 (the let-go row: kept, kept.stashed, hiredRow, line), bohemia.hired.v1 (the hire row: stats,
stars, trait, level, perks, marks, gear ids, climb, back, backFrom, thinBack), bohemia.climb.v1 (the crew screen's record: stats, stars,
level, xp, points, perks, gear, hurt, mark, marks, rolls, tally, taken, thinBack), bohemia.bag.v1 (the stash), bohemia.company.v1 and
bohemia.company.line.v1 (the hand-over the crew screen writes), bohemia.mood.v1 (his mood, by name, untouched while he waits),
bohemia.book.v1 (read: his last fight), bohemia.fight.start.v1 (read: a copy of him from before he left), the map's purse (read: a
shelter line).

THE OLD SAVES IT REPAIRS: a man BUILD 12/16q to 12/17a took back from a shelter line came back a point of health and of endurance
lighter a night (six at most). On the crew screen's next load he gets it back ONCE, read from (1) the purse's 'shelter:<name>' line (the
price says the nights), else (2) a copy of him from before he left (the bell's copy of the crew screen or the hand-over: the same level,
the six other numbers the same, health and endurance down by the same number: the exact difference), else (3) the nights from his last
fight in the company book to the day he was taken back; the mark rides in his record, then his hire row (whose numbers are made whole
too), so it never runs twice. Measured on the code: the hall's payment syncs a balance to the map and does not write the purse's
'shelter:' line there (the ledger read empty on every walk), the feed and the day's notes are not saved, and the let-go row is deleted
at the take-back, so (2) and (3) are what an old save really has. His two fault veterans came back fresh (the fault's line never thinned
them) and are not touched; STATS BACK ONE's level-ups stay paid once. NOT REPAIRED, on purpose: a knife an old take-back put on an empty
hand from his hire row stays on him (it is a piece he has, never a number he lost; taking a piece out of his hand is not ours to do).

THE NUMBERS, every field read on the crew screen before he was let go, after TAKE BACK, after the crew screen closed and opened again,
and after the game saved and opened again on the same phone through CONTINUE (tools/bohemia_exact_one_let_go_and_back.js, the phone
upright, his late save, BUILD 12/17b's code):

### 0 nights, another town's hall, the stash with room (his gear goes in it)

The hall: Mob line Church card THE ROAD KNIGHT LEVEL 9 · FIRST NIGHT · CHURCH Owes the shelter 2 batteries. TAKE BACK 2 batteries, paid 2

| field | before he was let go | after TAKE BACK | opened again | saved, opened again (CONTINUE) |
|---|---|---|---|---|
| HP | 68 | 68 | same | 68 |
| END | 105 | 105 | same | 105 |
| NRV | 42 | 42 | same | 42 |
| INI | 98 | 98 | same | 98 |
| OFF | 65 | 65 | same | 65 |
| MRK | 36 | 36 | same | 36 |
| BLK | 7 | 7 | same | 7 |
| AVD | 4 | 4 | same | 4 |
| stars | {initiative:1, ranged_defense:2, resolve:1} | {initiative:1, ranged_defense:2, resolve:1} | same | {initiative:1, ranged_defense:2, resolve:1} |
| level | 9 | 9 | same | 9 |
| XP | 9333 | 9333 | same | 9333 |
| perks | [dodge] | [dodge] | same | [dodge] |
| points | 7 | 7 | same | 7 |
| trait | Iron Jaw | Iron Jaw | same | Iron Jaw |
| wound | - | - | same | - |
| scar | [{id:broken_knee, name:Broken Knee}] | [{id:broken_knee, name:Broken Knee}] | same | [{id:broken_knee, name:Broken Knee}] |
| mood | 73 | 73 | same | 73 |
| main hand | rondel_dagger | rondel_dagger | same | rondel_dagger |
| off hand | - | - | same | - |
| body | noble_tunic | noble_tunic | same | noble_tunic |
| head | hunter_s_hat | hunter_s_hat | same | hunter_s_hat |
| look | person_reds_0 | person_reds_0 | same | person_reds_0 |
| tally | {fights:12, kills:9} | {fights:12, kills:9} | same | {fights:12, kills:9} |

the stash (pieces): {"before":0,"left":3,"after":0}; the rest of the company moved: nobody

### 1 night, his own town's hall, the stash with room (his gear goes in it)

The hall: Church line Church card THE ROAD KNIGHT LEVEL 9 · ONE NIGHT · HERE Owes the shelter 4 batteries. TAKE BACK 4 batteries, paid 4

| field | before he was let go | after TAKE BACK | opened again | saved, opened again (CONTINUE) |
|---|---|---|---|---|
| HP | 68 | 68 | same | 68 |
| END | 105 | 105 | same | 105 |
| NRV | 42 | 42 | same | 42 |
| INI | 98 | 98 | same | 98 |
| OFF | 65 | 65 | same | 65 |
| MRK | 36 | 36 | same | 36 |
| BLK | 7 | 7 | same | 7 |
| AVD | 4 | 4 | same | 4 |
| stars | {initiative:1, ranged_defense:2, resolve:1} | {initiative:1, ranged_defense:2, resolve:1} | same | {initiative:1, ranged_defense:2, resolve:1} |
| level | 9 | 9 | same | 9 |
| XP | 9333 | 9333 | same | 9333 |
| perks | [dodge] | [dodge] | same | [dodge] |
| points | 7 | 7 | same | 7 |
| trait | Iron Jaw | Iron Jaw | same | Iron Jaw |
| wound | - | - | same | - |
| scar | [{id:broken_knee, name:Broken Knee}] | [{id:broken_knee, name:Broken Knee}] | same | [{id:broken_knee, name:Broken Knee}] |
| mood | 73 | 73 | same | 73 |
| main hand | rondel_dagger | rondel_dagger | same | rondel_dagger |
| off hand | - | - | same | - |
| body | noble_tunic | noble_tunic | same | noble_tunic |
| head | hunter_s_hat | hunter_s_hat | same | hunter_s_hat |
| look | person_reds_0 | person_reds_0 | same | person_reds_0 |
| tally | {fights:12, kills:9} | {fights:12, kills:9} | same | {fights:12, kills:9} |

the stash (pieces): {"before":0,"left":3,"after":0}; the rest of the company moved: nobody

### 1 night, another town's hall, the stash full (he walks off in his gear)

The hall: Mob line Church card THE ROAD KNIGHT LEVEL 9 · ONE NIGHT · CHURCH Owes the shelter 4 batteries. TAKE BACK 4 batteries, paid 4

| field | before he was let go | after TAKE BACK | opened again | saved, opened again (CONTINUE) |
|---|---|---|---|---|
| HP | 68 | 68 | same | 68 |
| END | 105 | 105 | same | 105 |
| NRV | 42 | 42 | same | 42 |
| INI | 98 | 98 | same | 98 |
| OFF | 65 | 65 | same | 65 |
| MRK | 36 | 36 | same | 36 |
| BLK | 7 | 7 | same | 7 |
| AVD | 4 | 4 | same | 4 |
| stars | {initiative:1, ranged_defense:2, resolve:1} | {initiative:1, ranged_defense:2, resolve:1} | same | {initiative:1, ranged_defense:2, resolve:1} |
| level | 9 | 9 | same | 9 |
| XP | 9333 | 9333 | same | 9333 |
| perks | [dodge] | [dodge] | same | [dodge] |
| points | 7 | 7 | same | 7 |
| trait | Iron Jaw | Iron Jaw | same | Iron Jaw |
| wound | - | - | same | - |
| scar | [{id:broken_knee, name:Broken Knee}] | [{id:broken_knee, name:Broken Knee}] | same | [{id:broken_knee, name:Broken Knee}] |
| mood | 73 | 73 | same | 73 |
| main hand | rondel_dagger | rondel_dagger | same | rondel_dagger |
| off hand | - | - | same | - |
| body | noble_tunic | noble_tunic | same | noble_tunic |
| head | hunter_s_hat | hunter_s_hat | same | hunter_s_hat |
| look | person_reds_0 | person_reds_0 | same | person_reds_0 |
| tally | {fights:12, kills:9} | {fights:12, kills:9} | same | {fights:12, kills:9} |

the stash (pieces): {"before":99,"left":99,"after":99}; the rest of the company moved: nobody

### 9 nights, another town's hall, the stash with room (his gear goes in it)

The hall: Mob line Church card THE ROAD KNIGHT LEVEL 9 · 9 NIGHTS · CHURCH Owes the shelter 20 batteries. TAKE BACK 20 batteries, paid 20

| field | before he was let go | after TAKE BACK | opened again | saved, opened again (CONTINUE) |
|---|---|---|---|---|
| HP | 68 | 68 | same | 68 |
| END | 105 | 105 | same | 105 |
| NRV | 42 | 42 | same | 42 |
| INI | 98 | 98 | same | 98 |
| OFF | 65 | 65 | same | 65 |
| MRK | 36 | 36 | same | 36 |
| BLK | 7 | 7 | same | 7 |
| AVD | 4 | 4 | same | 4 |
| stars | {initiative:1, ranged_defense:2, resolve:1} | {initiative:1, ranged_defense:2, resolve:1} | same | {initiative:1, ranged_defense:2, resolve:1} |
| level | 9 | 9 | same | 9 |
| XP | 9333 | 9333 | same | 9333 |
| perks | [dodge] | [dodge] | same | [dodge] |
| points | 7 | 7 | same | 7 |
| trait | Iron Jaw | Iron Jaw | same | Iron Jaw |
| wound | - | - | same | - |
| scar | [{id:broken_knee, name:Broken Knee}] | [{id:broken_knee, name:Broken Knee}] | same | [{id:broken_knee, name:Broken Knee}] |
| mood | 73 | 73 | same | 73 |
| main hand | rondel_dagger | rondel_dagger | same | rondel_dagger |
| off hand | - | - | same | - |
| body | noble_tunic | noble_tunic | same | noble_tunic |
| head | hunter_s_hat | hunter_s_hat | same | hunter_s_hat |
| look | person_reds_0 | person_reds_0 | same | person_reds_0 |
| tally | {fights:12, kills:9} | {fights:12, kills:9} | same | {fights:12, kills:9} |

the stash (pieces): {"before":0,"left":3,"after":0}; the rest of the company moved: nobody

And 0 nights and 9 nights from his own town's hall, run before the hires on the test save had faces of their own (so the rest of
the company was renamed between opens and could not be compared): every field of him the same after TAKE BACK, opened again and after
CONTINUE (diffs empty), 2 and 20 batteries paid.

THE GATE'S OWN WALKS (gates/he_comes_back_exactly_gate.js, live, one case per glass):

| glass | case | L1 every field | L2 opened again | L3 CONTINUE | L4 nobody else | L5 card and price | L6 stash | L7 thrown | gate |
|---|---|---|---|---|---|---|---|---|---|
| phone upright 390x844 | 0 nights, his own hall, stash with room | same | same | same | nobody moved | no 'Thinner', 2 paid | 3 pieces out, on him | none | 39 passed, 0 failed |
| phone on its side 844x390 | 1 night, another hall, stash full (99/99) | same | same | same | nobody moved | no 'Thinner', 4 paid | walked off in them, back in them, stash 99 | none | 39 passed, 0 failed |
| laptop 1920x1080 | 9 nights, another hall, stash with room | same | same | same | nobody moved | no 'Thinner', 20 paid | 3 pieces out, on him | none | 39 passed, 0 failed |

L8 THE OLD SAVE, the phone upright: NICO ARRIAGA taken back the old way (hire row back on day 52, his record thinned to HP 58, END 97, his
last fight on day 49): the crew screen gave back 3 on each (HP 61, END 100), the six others untouched, read from 'the company book: his
last fight on day 49, taken back on day 52'; his hire row marked and made whole; opened again, never twice; nothing thrown.

## s4 EVERY OTHER WAY A MAN LEAVES AND COMES BACK, OR IS REBUILT

| path | what was checked | before | now |
|---|---|---|---|
| the crew screen opening | his numbers, stars, everything, closed and opened again | his stars could re-roll when a man ahead of him left (never saved) | every field the same (L2 on three glasses); stars kept in his record |
| a reload | the game's own save, the link opened again, CONTINUE, the crew screen | (untested) | every field the same (L3) |
| the fight's hand-over | the company list the map hands the fight before the crew screen keeps him (engine/bohemia_hire_lock.js company) | no perks (the fight picked him some), no scars, his post's knife | his numbers, level, perks, scars and gear by id (E5) |
| the bell | bohemia.fight.start.v1 is a copy of the keys at a fight's start, put back whole on a refresh; this build only reads it (a copy of him from before he left) | | nothing here writes it |
| a heir | engine/bohemia_heirs.js, bohemia_heir.js, bohemia_family.js read and write no crew record (0 reads of climb, hired or company) | | no path to a man's numbers |
| the rest of the company | every other man's stars, numbers, level, XP, perks, points across his let-go and take-back | | nobody moved (L4) |
| a man the road or the bill walked | in no line (THE SHELTER LINE H4) | | unchanged |
| the fault's veterans | STATS BACK ONE's level-ups paid once; a fault man let go again comes back with his record (never 'owed' again) | a fault man with a record could be seen as owed by the flag on his row | faultBack needs no record riding |

## s5 THE GATE

gates/he_comes_back_exactly_gate.js (HE COMES BACK EXACTLY), registered in gates/bohemia_gates.py. Headless E1 to E5 (every field at 0,
1 and 9 nights from his own and another town's hall; the stash; no thinning anywhere; the old save repaired once from each source and
never for a man this build took back, a fault's man, a found man; the fight's hand-over). Live L1 to L8 on the phone upright (0 nights,
his own hall), on its side (1 night, another hall, the stash full) and 1920x1080 (9 nights, another hall), and the old save on the
phone. PLANTED: P1 a field changed by the trip (__PLANT_KEPT_TRIP_CHANGES): E1 red; P2 the thinning back (__PLANT_THIN_BACK): E1, E3, E5
and live L1 red; P3 the repair's mark ignored (__PLANT_THIN_TWICE): E4 red.
Updated where they expected thinning: THE SHELTER LINE (H1, H2, H3, H6), ANY HALL SENDS FOR HIM (A3, live L4), HIS STATS COME BACK (H4).

## s6 LOOKED AT, THREE GLASSES (rule 664: against the slop list)

- The crew screen after TAKE BACK (records/target/exact_one/phone_portrait_crew_0_own.jpg, phone_landscape_crew_1_other.jpg,
  widescreen_crew_9_other.jpg): THE ROAD KNIGHT, ROAD KNIGHT, LEVEL 9, EAGER: WON A FIGHT, BLK 7, OFF 65, HP 68, END 105, MRK 36, INI 98,
  AVD 4, NRV 42, 7 POINTS TO SPEND, Iron Jaw, 9 kills, the same numbers on all three; nothing stepped, nothing new on the glass.
- The hall's card (records/target/exact_one/phone_portrait_hall_card.jpg, phone_landscape_hall_card.jpg, widescreen_hall_card.jpg): AT
  THE SHELTER, MINH ABERNATHY, LEVEL 7 · 3 NIGHTS · HERE, 'Owes the shelter 8 batteries.', TAKE BACK 8, his line from his own mouth; no
  'Thinner' line. After TAKE BACK the keeper says 'THE ROAD KNIGHT is back with you. You paid the shelter 4 batteries. He took his gear
  back out of the stash.' when he did.
- Seen, not mine: on that throwaway save with 0 followers, the hall opens with YOU saying 'No place by the fire for him. At 250
  followers another opens.' over the top of the hall (FOLLOWERS ARE EARNED, red on main before this build); the test name THE ROAD
  KNIGHT reads 'THE'S PERKS' (a real man's first name reads 'MINH'S PERKS').

## s7 THE PHONE (rule 668)

No per-frame code: the repair runs once when the crew screen loads, the stash pull once at a take-back. tools/bohemia_coordinator_phone_fps.js,
phone upright, CPU x4, pixel ratio 3, after the build, twice: MAP standing 20.6 then 22.5 fps, dragged 10.2 then 11.4; FIGHT on AUTO 9.5
then 11.1 (the coordinator's hourly before it, 12/17 05:50 UTC: 19.5, 9, 9.7).

## s8 GATES RUN FOR THIS SHIP

HE COMES BACK EXACTLY: headless 32/0 (plants bite); live 39/0 on each of the three glasses; the old save and the live plant 37/0.
THE SHELTER LINE: headless 11/0, live on the phone 21/0. ANY HALL SENDS FOR HIM: headless 11/0, live on the phone 20/0. HIS STATS COME
BACK: headless 22/0, live on the phone 27/0 (Garrett still HP 80, OFF 86, BLK 17, AVD 19). NO TWO MEN SHARE A NAME 9/0. A STAR DOUBLES
THE ROLL 8/0. INLINED FRESH 3/0. NOBODY IS LET GO BY ACCIDENT live on the phone 15/0. ONE COMPANY, A MAN LET GO IS GONE 3/2: the same 2 reds (O3 LET GO AT
CAMP, 'the legs ran') on main's files without this change, run alone.
Reds not mine, the same on main's files: DERIVED FRESHNESS 1 (the alpha drifts from tools/bohemia_city_chunk_tile_bank.py), GATE
REGISTRY 1 (gates/the_teratorn_is_one_more_beast_fight.js unregistered).
