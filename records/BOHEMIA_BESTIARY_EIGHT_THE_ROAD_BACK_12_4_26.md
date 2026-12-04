# BESTIARY 8: THE ROAD BACK, AND THE DAYS BRING THE KINDS A FEW AT A TIME (12/4/26)

BUILD 12/4zzr - THE ROAD BACK. The coordinator's VAMILY to BESTIARY 8: BESTIARY 7's NEXT in order, and EYES 4's ask row 864 (rule 500(c);
records/BOHEMIA_EYES_FOUR_THE_WHOLE_GAME_12_04_26.md s2): 'after one lost road card, a five-man crew is one man for a month and loses 4
fights in a row... the road's cards are the killer. Find the cause at the root. Check how Battle Brothers handles a lost fight and the
road's encounters, and make it hard, never impossible. Measure it from his seat, before and after.' Rules read: 480, 482, 495, 499(h), 500,
502, 510 to 512. Rule 512: nothing here grows a budget (THE WEIGHT 7/0: the site 857.4 MB of its 870 line, the door 9.0 of 9.6).

Tools: tools/bohemia_bestiary_eight_the_road_back.js (new: THE ROAD BACK FROM HIS SEAT, the demo through THE STRANGER'S KIT);
tools/bohemia_bestiary_seven_bench.js (BESTIARY 7's bench, two small additions: --dist, a road crew out from a town; a hired man with no
gear list). Gate: THE ROAD BACK (gates/the_road_back_gate.js, ECONOMY FIVE's rule-500 gate) takes four new legs, M1 to M4.
Bank: banks/BOHEMIA_BESTIARY_EIGHT_THE_ROAD_BACK_12_4_26.json (both tables, both walks) and banks/BOHEMIA_BESTIARY_EIGHT_THE_ROAD_BACK_GATE_12_4_26.json.
VOTE: bestiary8-the-road-back-12-4 (records/target/BESTIARY8_THE_ROAD_BACK_12_4.webp).

## 0. IN ONE LINE

A lost road card was not the dead end; three of OUR numbers past Battle Brothers' made it one. The card's crew took its size from the
road (10 men out from a town) and its kit from his contract (dressed for day 90 on day 40), a band neither of Battle Brothers' readings
ever makes; the one man the wipe left was dressed for as if he were twelve (every job three men in day-67 kit, 38 in 100 won at his
full blood); and his men's rescue handed the fight 'brigands', the map's word for 'not rolled yet', so the road rolled bison, a giant
sloth and a bear. Each is fixed where it lives. On the demo, from his seat: BEFORE, the card wiped five killers and the rescue took three
tries and three days against animals; AFTER, the card still bites (it was lost once on AUTO), and he got his men back on the first try,
the same hour, against the brigands who took them.

## 1. HOW IT WAS MEASURED (from his seat, rule 502(c))

- THE WALK (tools/bohemia_bestiary_eight_the_road_back.js): the demo, upright, a new game through the door; EYES' own swap (five killers of
  level 8 in late kit, records/eyes_every_door_12_01/crew5_L8_late.json; day 40; FOLLOWERS 500); the shakedown card through the map's own
  roadContactFight, its meet card ENGAGED, AUTO at 4x; if it is won, the toll crew's card with his men STANDING STILL (STAGED, said in the
  row: every turn of his passed, the way a man who cannot fight loses); then what the wipe left him (the map's __WIPE_WOKE, his blood, his
  batteries, what partyMath asks of him now) and the rescue through its own door (he stands on its spot, loopArrived, ENGAGED, AUTO), at
  once and then after 24 hours camped each try. BEFORE on a worktree of main 52bceb697, AFTER on this build.
- THE BENCH (tools/bohemia_bestiary_seven_bench.js): the map's own partyMath and partyDressDay read out of the page with
  engine/bohemia_band_stands.js and party_math.json, the live fight both sides on AUTO, 24 seeds a cell, NEW HERE; companies the crew
  screen makes (tools/bohemia_eyes_five_killers.js --company-only).

## 2. BATTLE BROTHERS FIRST (rule 499(h); reference/library/grok/wiki/PAGES_ALL.tar.gz)

- A LOST FIGHT: a man struck down 'has a chance of surviving with a random permanent injury'; 'surviving is not possible if... the character
  was retreating' (bb_all/1540_Permanent Injuries.txt), and 'struck down without being killed, and the player retreats from battle, leaving
  them to die' (bb_all/1415_News and Dev Blogs.txt L859): Battle Brothers loses the struck men of a lost fight for good. 'Move your guys to
  the edge of the map and hit retreat, everyone on the edge will safely do so' (bb_all/0626_Developer Posts.txt L2815). A temporary injury
  heals in days and never benches a man (bb_all/1084_Injuries.txt: Broken Arm 5 to 7). Ours is kinder by his rulings and stays so: the main
  man never dies, the wipe wakes in town (rule 143(e)), the struck are TAKEN, not lost, and a rescue brings them home; a struck man is in
  the fights at one hit point (rule 234).
- THE ROAD BACK: 'Contract difficulty scales with the strength of your roster... Roster strength has a very significant impact on enemy
  troop size and composition' (bb_all/0828_Game Mechanics.txt), with 'a min and max scaling from 0.75 to 5' (bb_all/0131_Arena.txt): a
  company cut to one man meets contracts at the floor, bought from the spawn list with the floor's budget, the cheapest band; 'some people
  recommend keeping a low number of men to reduce the difficulty of contracts' (bb_all/0827_Game Guide.txt L236). The Lone Wolf, a hedge
  knight of level 4 in great kit, meets thugs (bb_all/1194_Lone Wolf.txt; Paolo's note 1: one against seven thugs).
- THE ROAD'S BANDS: 'non-contract locations and roaming parties scale mostly with distance to civilization and time... slightly with player
  strength' (bb_all/0828). ONE reading a band: a contract's count and kinds by his roster, a roaming party's by distance and time.
- THE DAYS: 'In the early game Brigand groups usually consist of Thugs and sometimes Raiders. Later, Raiders become more common, ranged
  attackers appear... armored Marauders can spawn. In the late game you will usually see a Brigand Leader' (bb_all/0299_Brigands.txt); 'the
  maximum number and type of enemies is limited by the spawn list used' (bb_all/0827 L238): kinds move a template at a time.

## 3. WHAT WAS WRONG, MEASURED (BEFORE, main 52bceb697)

THE WALK, TWICE (records/bestiary8/before/: back_first_walk.json and back.json, stills at the bell):
- the shakedown card: 10 brigands dressed for day 90 (a leader, 4 marauders, 4 marksmen, a thug) against five killers: LOST, 1 dead, 4
  down (EYES 4's card, the same), both walks.
- the wipe left him: ONE man, 26 of 99 blood, 290 batteries, three men taken, the rescue held ('Get your men back from The road crew').
  What the map asked of him now: one-skull 3 men, two-skull 5, three-skull 5, all dressed for DAY 67 on day 40; a road crew 6 dressed d67.
- the rescue: first walk, at once 2 ANCIENT BISON against his 26 blood: lost; 24 hours camped, a GROUND SLOTH: lost; 24 more, a SHORT-FACED
  BEAR: won. Second walk: a SHORT-FACED BEAR (his own line at the bell: 'That thing needs a lot of meat, and I am a lot of meat'): lost; a
  GROUND SLOTH: lost; 2 FERAL BULLS: won. Both times three tries and three days, against animals, never the crew that took his men.

THE FOUR CAUSES, each OURS past Battle Brothers':
1. THE CARD'S CREW, TWO READINGS AT ONCE (slices/BOHEMIA_CITY_WORLD.html partyMath, the road door's 'comes'): its count was the road's (the
   days plus the distance from a town: 10 men 30 blocks out) and its kit his contract's (BESTIARY 6's lift: dressed for day 90). On the live
   fight five killers of level 8 win 10 men dressed for day 40 100 in 100, 7 dressed for day 90 96 in 100, and 10 dressed for day 90 46:
   the band the card dealt, a band Battle Brothers never makes.
2. A MAN ALONE DRESSED FOR AS TWELVE (the dress ramp, BESTIARY 4, rule 491(a)): a few strong men are dressed for a company of twelve like
   them ((12 / his men)^t, from 20 to 30 strength a man); left alone, one man of level 8 reads as twelve (dressed d67), while the count sits
   on the 0.75 floor (3 men where his strength asks 1.2). Three men of his quality against one: the lone man won his one-skull job 38 in
   100, his two-skull 4, a road crew 4; two men of level 8 met d76 (79 / 25 / 17). Rule 491(b) asks 'some easy, most a fair fight'.
3. THE RESCUE FORGOT WHO TOOK THEM (wipeWake, loopArrived): the job handed the fight 'brigands', the map's word for a band not yet rolled,
   so the fight's road roll (roadOpts) drew from the ground and the act: bison, sloths, bears. AND the shell (the demo's and the alpha's
   door into the fight) copied the party field by field and dropped BESTIARY 7's party.people, so 'a card's people stay people' reached
   the fight only when the meet card's roll had already carried the band.
4. THE DAY STEPS (BESTIARY 7's NEXT (1)): the band was drawn from the middle mix on day 59 and the late on day 60 (marauders 1 in 11 to 3 in
   10, a leader): eight of level 7 against the same 12 won 100 on day 59 and 58 on day 60 (3.9 down); with the middle mix kept at day 60
   they won 100 again: the mix was the step. The same at day 20: three of level 3 against 5 won 100 on day 19 and 67 on day 20.

WHAT IT WAS NOT: the 30 to 40 days. Since 10/26 (rule 234) a struck man is never benched; EYES' 'one man for a month' was his men TAKEN by
the wipe (rule 143(e)), held until the rescue. The four losses in a row were EYES' tool chasing bands with one man at a quarter of his
blood; the game let him (Battle Brothers does too), but the only way home it gave him was the rescue above.

## 4. BUILT (each at its root, rule 495; no new patch block, no hook, no copy in a page)

- engine/bohemia_band_stands.js dress() (NEW, the one module that reads his company): the strength a job's dress is read at, moved from
  the page's own line (rule 495(b)) and given Battle Brothers' floor: THE RAMP as before (a few strong men dressed for their kind,
  rule 491(a)), and THE FLOOR'S MEN ARE THE FLOOR'S KINDS: where the 0.75 floor holds the count up, the dress is read at the ramped strength
  x (asked / 0.75), the way the top's over rides as better men (the fight's growUp). Every company of five and more is dressed as before.
- slices/BOHEMIA_CITY_WORLD.html partyMath: the job's dress asks dress(); ONE BUDGET A BAND: a road crew that comes for him and is already
  past his line pays for its extra men out of its kit (ctx.share = the line's men / the band's, on the job's dress strength), never under
  the calendar's dress; a band the line lifts comes in the contract's kit as before (BESTIARY 6).
- wipeWake: the rescue names its takers (job.faction, the fight's own wipeInfo.by); loopArrived hands them (party.faction, party.who).
- slices/BOHEMIA_FIGHT.html roadOpts: a band that is somebody (party.who) is met as itself, never rolled. TIERMIX (new, beside tierPhase):
  a phase's day stays its gate and from that day its kinds come in over the phase's blend_days days while the earlier phase's go out (each
  mix as shares); partyFor draws from it; phaseWorth (the thinning) reads it, so the other factions move with the brigands a day at a time.
- records/target/bb/ours.json enemy_tiers: phases middle blend_days 6, late 10 (blend_days_why; TUNING's); the first week's thugs keep none
  (rule 120(a)).
- slices/bohemia_job_danger.js roll(), slices/BOHEMIA_DEMO.html and slices/BOHEMIA_ALPHA_0_9.html (the door's party copy): party.who and
  BESTIARY 7's party.people ride to the fight with the rest.

## 5. AFTER (this build; the same companies, days and seeds)

The bench, BEFORE (main 52bceb697) -> AFTER (this build), the same companies, days and seeds, 24 fights a cell, won in 100 ('d' is the day
the band is dressed for; the job's day on the calendar in the first column). Every company of five and more meets the same jobs as before;
the change is the one or two men a wipe leaves, a road crew past his line, and days 20 to 25 and 60 to 69.

| company | 1 skull BEFORE -> AFTER | 2 skulls | 3 skulls | road crew |
|---|---|---|---|---|
| 1L4 (the Lone Wolf grown to level 4, early kit (day 20)) | 3 men d1: 88 -> 88 | 5 men d1: 42 -> 42 |  | 4 men d20: 42 -> 58 |
| 1L8 (the one man a wipe leaves of five killers of level 8 (day 40)) | 3 men d67: 38 -> 3 men d21: 83 | 5 men d67: 4 -> 5 men d21: 63 | 5 men d67: 4 -> 5 men d21: 58 | 6 men d67: 4 -> 6 men d40: 33 |
| 1L8_far (the same, a road crew 30 blocks out) |  |  |  | 9 men d67: 0 -> 9 men d40: 8 |
| 2L8 (two of the five (day 40)) | 3 men d76: 79 -> 3 men d57: 100 | 5 men d76: 25 -> 5 men d57: 83 | 5 men d76: 17 -> 5 men d57: 79 | 6 men d76: 13 -> 6 men d40: 67 |
| 3L3 (three of level 3 (day 20)) | 3 men d10: 100 -> 3 men d4: 100 | 5 men d10: 100 -> 5 men d4: 100 | 5 men d10: 96 -> 5 men d4: 100 | 4 men d20: 83 -> 100 |
| 5L5 (five of level 5 (day 20)) | 4 men d39: 100 -> 100 | 6 men d39: 100 -> 100 | 7 men d39: 100 -> 100 | 6 men d39: 100 -> 100 |
| 5L8 (five killers of level 8, EYES' crew (day 40)) | 5 men d90: 100 -> 100 | 8 men d90: 79 -> 79 | 9 men d90: 79 -> 79 | 7 men d90: 96 -> 96 |
| 5L8_far (the same, a road crew 30 blocks out) |  |  |  | 10 men d90: 46 -> 10 men d64: 88 |
| 8L7 (eight of level 7 (day 50)) | 7 men d84: 100 -> 100 | 11 men d84: 71 -> 71 | 13 men d84: 50 -> 50 | 11 men d84: 83 -> 83 |
| 5L11 (five of level 11 (day 60)) | 6 men d100: 100 -> 100 | 9 men d100: 96 -> 96 | 11 men d100: 63 -> 63 | 10 men d100: 79 -> 10 men d93: 79 |
| 12L10 (twelve of level 10 (day 50)) | 13 men d100: 100 -> 100 | 19 men d100: 96 -> 96 | 21 men d100: 88 -> 88 | 18 men d100: 100 -> 100 |

THE WALK, TWICE (records/bestiary8/after/): first (back_lost_on_auto.json), the shakedown card 30 blocks out, 9 brigands dressed d73 (the
band's die paying for its extra men): LOST on AUTO, 2 dead, 3 taken: the card still bites. Second, on the rebased tree (back.json), 10
dressed d67: won (1 dead, 2 down), so the loss was STAGED on the toll crew's card (his men stood still). Both times the wipe left him one man
at 26 of 99 and 290 batteries, and the map now asks of him one-skull 3 men dressed d21, two- and three-skull 5 dressed d21, a road crew 6
dressed for the calendar's day 40. THE RESCUE, AT ONCE, at his 26 blood: the crew that took them, brigands dressed d21 (3 thugs; then a
poacher and 2 thugs, the poacher at the bell: 'They paid you to clear this road, and we still need it'): WON both times, his men home the same
hour. No page error on any of the demo's four walks.
STILL HARD (rule 500: hard is welcome): a road crew of 6 to 9 men for one man wins 33 and 8 in 100 (the card offers pay, scare and
drop, and the fight a way out); he wakes at a quarter of his blood, and a fight taken before the camp heals him is a fight at 26.

## 6. GATES

- THE ROAD BACK (ECONOMY FIVE's, rule 500's gate) 8/0, four legs new: M1 one budget a band (five killers' crew 0 / 10 / 20 / 30 blocks
  out: 7 d78 / 8 d69 / 9 d61 / 10 d55, never more men in the same kit); M2 the man left alone wins his one-skull job 81 in 100 at his full
  blood (at least 70); M3 a named crew is never rolled (named: brigands; unnamed: bulls, coyotes, the House, hogs and seven more); M4 the
  road back from a lost card, alone and hiring: 32 of 32 home inside six tries and ten days (alone: 1 try, 2 days every seed; main: 1 to 4
  tries, up to 5 days). On main 52bceb697 the same gate reads M1, M2, M3 red (10 men in day-90 kit at every distance; 31 in 100; the named
  crew rolled into eleven factions).
- THE ENEMY GROWS WITH HIS COMPANY 9/0 (G2's anchor re-aimed at the engine module, where the ramp's line now lives: rule 495(a), the check
  back to the truth); THE GIANTS ARE ONE 6/0; GUNS FROM THE FIRST FIGHT 13/0; THE WEIGHT 7/0; EVERYBODY IS STRAPPED (pass).
- On the merged tree (rebased onto main 5e772f374, BUILD 12/4zzp): THE ROAD BACK 8/0; THE ENEMY GROWS 9/0; THE GIANTS ARE ONE 6/0; GUNS FROM
  THE FIRST FIGHT 13/0; THE WEIGHT 7/0; EVERY FIGHT MATCHES HIS COMPANY 12/0; A FEW, NOT TWELVE 7/0 (alone; P6 waited out its 15 s under a
  loaded box once); DEMO BUILD 25/0 (the demo cut by tools/bohemia_cut_the_demo.js, not by hand); ALPHA LOADS 20/0; VOTE TAB 66/0; HANDOFF 10/0;
  MOST JOBS FIT 4/1 (M4 re-aimed at the module: the job's dress is the module's, with the floor (a new crew: day 1, the plain table's day 4);
  M2 green; M1's one red is day 90, WORLD's typical company's two-skull job won 50 of the 60 it asks: main reads 45 there, and main's day-20
  three-skull job won 20, here 85). Before the rebase, on this build: THE ROAD READS HIS COMPANY 7/0, THE ROSTER SCALES THE ENEMY 6/0, NO CAP ON
  A ROAD FIGHT 7/0, THE HEALER IS MET 13/0.
- NOT MEASURED: THE JOB TELLS THE TRUTH, IN BLOOD (200 jobs, 100 fights each) ran past its 15 minutes on this box twice, once alone; no line
  here says it is green (rule 13).
- Red the same on main and here (not this build's): THE WIPE WAKES IN TOWN W5b (a held man says a teaching line after the wipe: main
  'teach:DESI, teach:DESI'), THE JOB'S STARS S4 (the town's board's star), THE PATCH LAYERS R2 (others' hooks, identical counts), ENGINE CENSUS
  (three new orphans, not engine/bohemia_band_stands.js), THE BESTIARY's SIZED TO THE CREW (kids 6: 9 of 20, identical).
- Red on main and the same here (not this build's): THE PATCH LAYERS R2 (others' hooks, identical counts on main), ENGINE CENSUS (three new
  orphans, not engine/bohemia_band_stands.js), THE BESTIARY's SIZED TO THE CREW (kids 6: 9 of 20, identical on main).

## 7. ROUTED

- WORDS and RUN (the wipe's face, rule 143(e)): he wakes at a quarter of his blood and the face says 'Go get them'; a stranger goes at once.
  The line could say rest first and that the hall has men (Battle Brothers says nothing; ours speaks, rule 9/20).
- WORLD and WORDS (row 836, BESTIARY 7's s7): the shakedown's card still says one desperate man with a pipe and deals a crew.
- TUNING: blend_days 6 and 10 are ours: days 20 to 25 and 60 to 69 are now a little easier than they were (the step became a slope from its
  gate on, never before it); a small company under the floor (two or three men under strength 78) now meets plainer kinds, Battle
  Brothers' cheapest band (three of level 3: dressed d10 -> d4, the jobs won 100 either way).
- THE FIGHT IS CLOSE (TUNING's ceilings): 16/1, the same as main (P1 the shop's prices, red on main too): every band green, within a few points of main's (the tough jobs won 94 / 93 / 70 by level, main 93 / 95 / 73; the hardest start 50 to 100, main 60 to 100)
- BESTIARY (the next round): THE BESTIARY FLOOR F10 (the hired duelist's party: 5 in 10 with him, 7 without, red on main), then BESTIARY 7's
  list.

[bb Battle Brothers buys every band with one budget, its men and their kit together; a company cut to one man meets the floor's cheapest
band, and the crew he goes back for is the crew that beat him]
[analog horror: the tape picks up at the edge of town where he came to, the radio still giving the crew's call sign, and it is the same
three voices when he walks back out to them]
