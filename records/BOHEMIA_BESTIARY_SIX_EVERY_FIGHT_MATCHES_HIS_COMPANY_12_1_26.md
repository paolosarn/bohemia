# EVERY FIGHT MATCHES HIS COMPANY (BESTIARY 6, 12/1/26, VAMILY rule 502(b)(c)(f))

Paolo 11/30, playing our game, angry: 'It seems like you don't give a fuck about my company's power level every time. I'm in combat
bro like there's no scaling, there's no more enemies... I'm just getting a bunch of killers, racking them up, getting more and more,
and then I'm still facing like one or two enemies, are you fucking insane?'

BUILD 12/1d EVERY FIGHT MATCHES HIS COMPANY. Files: engine/bohemia_band_stands.js (new, the one line), slices/BOHEMIA_CITY_WORLD.html
(partyMath reads it; the road, hunt, chase, raid doors and the one door ask it), slices/BOHEMIA_FIGHT.html (partyFor: a beast band
takes the over as more animals), records/target/bb/party_math.json (roaming.stands). Gate EVERY FIGHT MATCHES HIS COMPANY 9/0
(--plant 4 red). Tools: tools/bohemia_bestiary_six_from_his_seat.js (the measure), tools/bohemia_bestiary_six_the_card.js (the VOTE card's
two frames: records/target/BESTIARY6_EVERY_FIGHT_MATCHES_HIS_COMPANY_12_1.webp).
OTHER GATES RUN: THE ENEMY GROWS WITH HIS COMPANY 9/0 (G3 re-aimed: a beast band past its most now grows), THE HEALER IS MET 13/0, A FEW
NOT TWELVE 7/0, NO CAP ON A ROAD FIGHT 7/0, A RETREAT GETS HIM AWAY 14/0, A TOWN IS ALWAYS A DOOR 7/0, DEMO BUILD 25/0, THE PATCH LAYERS:
this build adds no block, hook or copy (its reds are main's: FIGHT hooks 448 > 422 from COMBAT SEVEN, ALPHA/DEMO THE_CAMP_OPENS, the
SETTLEMENT SCREEN's THE_STARS_READ_IN_THE_HALL, pasted copy 'fill'). Red on main without this build, the same legs: MEET BEFORE YOU FIGHT
9/6 (quarantined, RUN's), EVERYONE IN THE FIGHT HOLDS E2 'drawn on him 2' (run on a worktree of d47b61c8e: the same red). MOST JOBS FIT
THE COMPANY timed out with four browsers at once (quarantined, WORLD's, ALIVE STALE); the job math is unchanged (the job door's three
counts identical before and after on every company and day).

## 1. The coordinator's first read, verified

records/BOHEMIA_COORDINATOR_WHY_KILLERS_MEET_ONE_OR_TWO_11_30_26.md said (1) the fight deals a pre-rolled band as is, skipping the
491 growth, and (2) the map's roaming bands grow 0.01 a point of company strength and are thinned by count_scale.

- (1) HALF RIGHT. The fight does deal a rolled band as is (bandOf), but the roll itself is the fight's own partyFor: every map door
  goes through the one door (cityHandOver), whose first step is BohemiaJobDanger.rollInto, which runs the fight's setup on
  {count, faction, days, over}. So the 491 growth is not skipped; it just never fires for a roaming band, because `over` is only
  set when the math wants more than the most (13), and a roaming band never does.
- (2) RIGHT, and it is the cause. A roaming band is 2 + 0.1 a day + 0.1 a block out + 0.01 a point of him: twelve killers of level 10
  (strength 386) add 3.9 men. Then the road's faction thins it to fewer, harder men: a bear is 6.7 thugs (count_scale 0.15), a hired
  gun 2.9 (0.35), a House man 1.8 (0.55). A band of 8 becomes one bear, two sloths, three hired guns.
- (3) NOT IN THE READ, FOUND: the hunt's lone man ('a crazed man', 'a lone man is one or two, never a crowd') came at any company as
  two men; a patrol he ran down was handed to the fight at whatever size it was; a beast band never grew past count x 0.15 (two bears
  at the most, whatever his company), because the beast thinning ignored the over.

## 2. Battle Brothers first (rule 499(h)), from the library (reference/library/grok/wiki/PAGES_ALL.tar.gz)

- 'Contract difficulty scales with the strength of your roster (which equals a sum of individual strengths [10 + 2*(lvl-1)] of 12
  strongest brothers), the difficulty rating (skulls)... Difficulty of non-contract locations and roaming parties scales mostly with
  distance to civilization and time. Roaming parties also scale slightly with player strength, but less so than contracts, and
  non-contract locations don't scale with player strength at all.' (bb_all/0828_Game Mechanics.txt L103-107; the dev's own words,
  bb_all/0626_Developer Posts.txt L5392.) 'Indeed, the strength of roaming parties also includes a significant random factor.' (0626 L5399)
- The contract multiplier is 0.94 x (strength / 100)^0.89, held to 0.75..5 (GROK_ASK_105, the Game Guide), already ours (job_bb).
- THE ARENA'S 12 / ROSTER: 'A multiplier of (12 / roster size) is also applied. This means you cannot get around scaling and force
  very easy fights by maintaining a small roster.' (bb_all/0131_Arena.txt L203.) Ours already reads a few strong men nearer twelve of
  them (job_bb.grows.like_men 12, the small ramp, BESTIARY 4); the line below uses the same read.
- HOW BATTLE BROTHERS KEEPS A STRONG COMPANY FROM FIGHTING TINY BANDS: it does not grow them, it keeps them away.
  - The AI avoids a stronger party: 'Running mindless into a fight you will die in is quite counter-intuitive - when you are
    protecting your home on the other hand you will probably do this. We have to advance the AI some more to make it avoid stronger
    parties' (0626 L528).
  - The map's 'weaker' / 'stronger' label is read against the player: 'Changed difficulty rating shown on the worldmap to be relative
    to the estimated strength of the player's party... If a group of orcs is now labelled 'weaker' it should actually be weaker than
    the player's party' (1415_News and Dev Blogs.txt L3048; 0626 L4048).
  - A small party is the faster one: 'worldmap speed of all parties... reduced by 1.5% per individual unit... the player has an easier
    time outrunning large armies' (1415 L2955); 'Smaller AI parties will thus be able to catch up with you in time, but you can also
    run away from larger AI parties' (0626 L3438). So a big company cannot run down a small band; the small band runs.
  - Its strong company's real fights are the contracts (tight to his strength) and the far places (not scaled at all: 'in the late
    game, these become juicier targets', 0828).
- Not in the library: Battle Brothers' exact AI thresholds and its per-unit resource costs. So the line's skulls are ours, on its own
  contract math, marked draft in the data.

## 3. Built (rule 495: one place, every door through it)

ONE LINE, ONE MODULE: engine/bohemia_band_stands.js. Read off his company the contract's way: his strength (the map's roster
strength, kit counted), the 12 / roster read, Battle Brothers' 0.94 x (strength / 100)^0.89 with no floor (a weighing, not a
contract's size).
- STANDS = job_bb.base_men at roaming.stands.from_skulls (1: four men) x that weighing. A band under it is the 'weaker' party.
- COMES = STANDS up to the men of to_skulls (2: six) x the weighing, by the band's own die (keyed on the door, so the plate, the card
  and the board agree): Battle Brothers' random factor.
- Recruits (three of level 1) read 1.3 to 1.8 men: the first hour is the same. Five killers of level 5: 4.5 to 6.7. Eight of level 7
  (read nearer twelve): 8.1 to 11.3. Twelve of level 10: 12.5 to 18.8 (over 13 rides as the over: men a rung up).

The doors, each asking the one module (no copy, no new patch block, no hook in a big page; the census unchanged):
| door | before | now |
|---|---|---|
| the road (a crew stops him: toll crew, shakedown, two crews) | the plain roaming count | comes for him: at COMES |
| the hunt (a forced event coming for him on the map) | the plain roaming count | comes for him: at COMES |
| the hunt's lone man (the crazed man) | two men at any company | under STANDS: never comes (held off, counted) |
| the chase (he runs down a map party) | fed to the fight at its size | under STANDS it scatters, and one of his men says it with his face on the map's speaking line ('They saw how many of us there are and ran. Not worth the chase.', THEY RAN, draft; past the first minute, as every voice); a caravan always stands (roaming.stands.never_runs) |
| the raid (a crew at his place's gate) | the plain roaming count | comes for him: at COMES |
| a head count with no party (a street crew, a bump) | that many brigands, never his company | the one door gives it the map's party math, as a crew that came for him |
| a job, a lair, a road event card, the boss map | partyMath('job') (491, 493) | unchanged |
| the pit, a boss's own crew, taking a base | their own design (a place does not scale with him, 0828) | unchanged |
| the plain roaming read (plates, the camp's compass) | 'slightly' | unchanged |
The fight's side (partyFor): a beast band takes the math's over as more animals (it has no rung to climb), never past its count.
Measured on the live fight: bears asked 13, 2.0 a band at over 1, 5.0 at over 2.5.

## 4. Measured from his seat (rule 502(c))

The demo and the alpha, booted through the front door by the one driver, his company swapped for killers made the crew screen's own
way (tools/bohemia_eyes_five_killers.js --company-out: late kit, a killer's perks), forty fights fought, the map's two clocks set; every
door fired by its own code; the one door caught after its roll (what the shell hands the fight, what the fight deals). Before = main
d47b61c8e; after = this build. 'Long game' = every kind met; 'never met' = BESTIARY 5's push (bears and sloths x8 until met).
Banks: banks/BOHEMIA_BESTIARY_SIX_FROM_HIS_SEAT_{BEFORE,AFTER}_12_1_26.json.

THE ROAD ACROSS THE VALLEY (a road crew at 40 cells, each its own draw): bands of one or two men, of 40, and the mean met
| company | day | long game before | after | never met before | after |
|---|---|---|---|---|---|
| 5 at level 5 (strength 111) | 50 | 3, mean 7.6 | 3, mean 7.6 | 8, mean 6.5 | 8, mean 6.5 |
| 8 at level 7 (210) | 20 | 4, mean 6.2 | 4, mean 7.5 | | |
| 8 at level 7 | 50 | 4, mean 8.1 | 4, mean 8.3 | 15, mean 6.3 | 15, mean 6.5 |
| 12 at level 10 (386) | 20 | 5, mean 7.0 | 1, mean 10.7 | | |
| 12 at level 10 | 50 | 3, mean 9.5 | 1, mean 10.7 | 7, mean 9.3 | 5, mean 9.5 |

EVERY DOOR, twelve at level 10, day 50, the demo (long game): before -> after
- the road: 11 brigands, 10 machines -> 13 asked (7 hogs, 13 coyotes)
- the hunt: 8 House -> 13 asked (7 hogs; on the alpha 5 giant lions)
- the crazed man: 2 brigands -> never comes
- the chase: 11 watch, 8 kids (and on day 20 one ground sloth) -> both scatter; caravans stand (10)
- the raid at his gate: 6 llamas -> 13 coyotes
Eight at level 7, day 20 (long game): the road 5 machines, 4 kids -> 9 brigands, 9 watch; the hunt 7 flock -> 11 brigands; a patrol of 6
and a crew of 7 he ran down -> scatter. Five at level 5: unchanged (their line, 4.5 to 6.7, is where the road already was), except
the crazed man never comes. The alpha reads the same as the demo (both load the same map and fight).

## 5. What is still wrong, measured (the next job, named, not hidden)

THE GAME'S OWN FIGHT SAYS EVERY BAND AT BATTLE BROTHERS' LINE IS A SURE WIN FOR A GEARED COMPANY. tools/bohemia_eyes_five_killers.js
(the live fight, both sides on AUTO, 12 runs): twelve at level 10 against 13 x 1.35 of bears, the House, the Block Watch, giant lions:
won 100, nobody down (0 to 0.25 a fight); eight at level 7 against 10 bears, lions, watch, brigands: won 100, 0 to 0.17 down; five at
level 5 against 6 sloths, brigands, watch, bulls: won 100, nobody down. A fair fight for the twelve is about 8 bears (over 4: won 63,
5 down) where the line asks 2 to 3; the House cannot pass 13 bodies at all (over 6: still won 100).
So the doors now size every band to his company the Battle Brothers way, and the count he sees is up and the tiny bands gone; but our
weighing reads a geared company low, and the math's top (13 bodies, one rung) is below twelve killers. Three causes, in order:
1. KIT AND PERKS WEIGH LITTLE: kit_per_armour 0.01 (JOBS 2, calibrated on nine men of level 5 in mail) reads late kit as two levels; a
   killer's perks not at all. TUNING's table: weigh what a man carries and knows, calibrated on this tool's companies.
2. THE MOST IS 13 BODIES AND ONE RUNG: past it the over sends men one rung up and no further (numbers.grows.rungs_max 1). Battle
   Brothers: 'past a budget, swap units up (Thug -> Raider -> Marauder -> Leader)'. More rungs (and the House's knight and
   man-at-arms, waiting on CHARACTER's looks) are mine; more bodies cost frames on his phone (rule 484), PLUMBER's to measure.
3. THE TOUGH BEASTS: a bear, a sloth, a lion are 0.15 (set by FACTIONS 11/3 against a new crew: 'a bull is one, two at a big crew'),
   so any band under 13 brings two of them; with BESTIARY 5's push they are 15 of 40 road crews for eight men who never met one.

## 6. Routed
- TUNING: section 5 (1), the weighing of kit and perks, with this tool's three companies.
- DIFFICULTY / PLUMBER: section 5 (2), the most, and what more bodies cost on a phone.
- WORLD: the plate's first tap could say a band is weaker and will run (Battle Brothers' label); the party drawing is WORLD's.
- EYES 2: check it as a stranger on BUILD 12/1d (rule 502(e)).
- RUN: MEET BEFORE YOU FIGHT is red 9/6 on main without this build (quarantined, RUN's, UNSURE).

[bb Battle Brothers never feeds a strong company its small bands: they run, and the fights that find you think they can win]
[analog horror: the band you chase is gone before you reach it, only the tracks and a dropped radio still talking]

## 7. ROUND TWO, BUILD 12/2a BIG COMPANY, BIG BANDS (the coordinator's routine 12/1 23:30: 'his company's weight must read his kit and perks for what they are, the band's ceiling and its men's rungs must rise with it, and the AFTER from his seat must show a geared crew of killers losing men and sometimes losing')

BATTLE BROTHERS FIRST (the library): its strength is levels only, 'Each character is valued at 10 + (level - 1) x 2' (0827_Game Guide L229),
'gear does not appear to have an impact on roster strength' (0828 L111); a man earns a perk a level, so the perks are in the level. Its
contract budget is a type base of 40 to 200 x the skulls' roll (70-85 / 95-105 / 105-135%) x 0.94 x (strength / 100)^0.89 held to 0.75..5
(0827 L214-232), and 'The maximum number and type of enemies is limited by the spawn list used' (L238); its late lists run to 'a
plethora', 14 and more (0828). It holds a strong player's gear against him by dressing its enemies by the days (BESTIARY 3's A4). The
library has no unit costs; so the ceiling and the weights are ours, measured on our own fight.

MEASURED (the live fight, both sides on AUTO, 8 to 10 runs a cell; banks/BOHEMIA_BESTIARY_SIX_BIG_COMPANY_BIG_BANDS_12_2_26.json):
- RUNGS ARE NOT ENOUGH, BODIES ARE: twelve killers of level 10 (late kit, day 90 brigands) beat 13 marauders (over 3, three rungs) 100 in 100
  with 0.9 men down; 18 brigands won 75; 24 lost 100. The House the same (18: 75, 24: 88).
- KIT MATTERS, BUT IT ALSO SETS THE DRESS: eight of level 7 in heavier armour (late -> endgame) went 63 -> 88 won against 18 of day 50; at
  kit_per_armour 0.02 the company reads 14% stronger, but its jobs are dressed for a later day: five killers of level 5 went from day 39 to
  72 and their ONE-skull job (6 brigands) from a sure win to 63 won, 38 lost; eight of level 7 lost a two-skull job 88 in 100. REJECTED:
  the kit stays 0.01 (party_math.json roster_strength.kit_bestiary6 says why). Perks: read through the level, Battle Brothers' way.
- COMBAT 8 (handoffs/COMBAT_THREE.md, the fight's side, five L8 killers): the armour by far (a padded coat and no helmet: 0.17 -> 3.42 down),
  the defensive perks stacked (all off: 0.17 -> 1.5), and the Beginner door's hit shift (+5/-5: off 0.17 -> 0.92); not the brain. The demo's
  start reads Beginner (partyMath difficulty 0) in these runs.

BUILT (each where its cause lives; no new patch block, hook or copy in a big page; census unchanged):
- THE MOST FOLLOWS HIS COMPANY: engine/bohemia_band_stands.js most(base, counted, M): 13 until his men need more, his counted men x
  party_math.json most.per_man (1.75), never past most.cap (21): twelve men 21, eight 14, five 13. partyMath reads it for the job and the
  roaming band; the in-page defaults carry it so the first second reads the same.
- TWO RUNGS: bohemia_enemies.json numbers.grows.rungs_max 1 -> 2 (Battle Brothers: 'past a budget, swap units up').
- A CREW THAT COMES FOR HIM IS DRESSED FOR HIM: partyMath('roaming', ctx.comes) wears the dress a one-skull contract for him would (the
  job's own dress), never earlier than the calendar; the hunt's contact asks it too (it had re-read the plain band and lost it).
- A BEAST BAND FOLLOWS THE DAYS (slices/BOHEMIA_FIGHT.html partyFor): the phase thinning (phaseWorth) now covers beasts: bears asked 15,
  2 on day 5 (as before), 3 on day 50, 4 on day 100 ('mostly with distance to civilization and time', 0828).

FROM HIS SEAT, AFTER (the demo and the alpha read alike; the doors' asked men, then those bands on the live fight):
| company | door | asked (dress day) | won | men down | dead |
|---|---|---|---|---|---|
| 12 at level 10, day 50 | job 1 skull | 13 (100) | 100 | 0.4 | 0.1 |
| | job 2 skulls | 19 (100) | 100 | 1.0 | 0.1 |
| | job 3 skulls | 21, over 1.19 (100) | 90 | 2.4 | 0.7 |
| | road crew, raid | 14 to 16 (100) | 100 | 0.6 to 1.0 | 0.1 |
| | bears, job 3 skulls | about 6 bears | 80 | 3.2 | 0.7 |
| 8 at level 7, day 50 | job 1 / 2 / 3 skulls | 8 / 12 / 14 (84) | 100 / 60 / 10 | 0.6 / 3.4 / 6.2 | 0.3 / 0.6 / 1.2 |
| | road crew | 9 (84) | 100 | 0.7 | 0.4 |
| 5 at level 5, day 20 | job 1 / 2 / 3 skulls | 4 / 7 / 9 (39) | 100 / 100 / 90 | 0.1 / 0.5 / 1.0 | 0 / 0 / 0.3 |
BEFORE (main 7974cffc7, the same companies): every job and road crew of the twelve topped out at 13 and was won 100 in 100 with 0 to 0.4
down. The road across the valley for the twelve, day 50: one-or-two-man bands 3 of 40 (first build) -> 1 -> 0, the mean 9.5 -> 10.7 -> 12.1.

STILL OPEN, NAMED: (1) the bulls stay soft (count_scale 0.2: 4 bulls for 19 asked, won 100, nobody down); TUNING's with FACTIONS. (2) Eight
of level 7's three-skull job wins 10 in 100 (dressed for day 84): hard, close to impossible (rule 500); it was so before this build (13 at
over 1.1); TUNING's and JOBS' to weigh (the dress ahead, job_bb.dress_ahead). (3) 33 men on one board on a phone: PLUMBER to measure
(rule 484); most.cap is the knob. (4) The Beginner hit shift (COMBAT 8's (3)) is DIFFICULTY's.
GATES: EVERY FIGHT MATCHES HIS COMPANY 12/0 (E3 the most, S7 the most and the dress, F2 the beasts follow the days); THE ENEMY GROWS 9/0;
THE HEALER IS MET 13/0; THE ROSTER SCALES THE ENEMY 6/0; A HUNT FITS THE CREW 5/0; A FEW NOT TWELVE 7/0 (5/2 with four browsers at once, 7/0
alone); DEMO BUILD 25/0. Red on main without this build: THE JOB'S STARS S4 (4/1, the same alone on a worktree of 521b9d1f1).
VOTE bestiary6-big-company-big-bands-12-2 (records/target/BESTIARY6_BIG_COMPANY_BIG_BANDS_12_2.webp: the demo, his twelve against the
three-skull job's 21, the board at the bell, and the numbers).
