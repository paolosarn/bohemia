# BESTIARY 7: ONE DESPERATE MAN IS A MAN, AND THE HARD JOB IS NEVER A WALL (12/4/26)

BUILD 12/4zr - ONE DESPERATE MAN IS A MAN. The coordinator's VAMILY to BESTIARY 7, BESTIARY 6's NEXT in order: the bulls are soft; five men
lose to two bears; the Beginner shift; the 8-killer three-skull jobs. Rules 500 (hard, never impossible), 502(b)(c) (every fight matches his
company, measured from his seat), 499(h) (Battle Brothers first), 495 (at the root), 480/482 (improve what we have), 117(a) (easier than
Battle Brothers), 389 (the giants, Paolo 11/4), 510 (one act: nothing in this lane's work changes). Ask rows 825, 836 (EYES 2, EYES 3).

Bank: banks/BOHEMIA_BESTIARY_SEVEN_THE_FIGHT_FITS_THE_COMPANY_12_4_26.json. VOTE: bestiary7-one-desperate-man-is-a-man-12-4
(records/target/BESTIARY7_THE_FIGHT_FITS_THE_COMPANY_12_4.webp: the demo, two real frames of the same road card, the same spot and draw,
before on the old main and after on this build, and the numbers). Gate: THE GIANTS ARE ONE (gates/the_giants_are_one_gate.js, 6 legs,
~45 s, --plant reads A2 and A3 red).

## 1. How it was measured (from his seat, rule 502(c))

tools/bohemia_bestiary_seven_bench.js. THE ASK IS THE MAP'S OWN: the text of partyMath and partyDressDay is read out of
slices/BOHEMIA_CITY_WORLD.html at run time and run on his company with engine/bohemia_band_stands.js and party_math.json (no copy of the
math), NEW HERE (the door's default pick, 'new'). THE COMPANY is the crew screen's own (tools/bohemia_eyes_five_killers.js --company-out
--company-only: manOf, grant, raise, a killer's perks, late kit). THE FIGHT is slices/BOHEMIA_FIGHT.html's rules and brain on both sides,
seeded. --pm and --fight weigh a number in memory before it is made. Two real frames on the demo: tools/bohemia_bestiary_seven_the_card.js.

## 2. Battle Brothers first (the library, reference/library/grok/wiki/PAGES_ALL.tar.gz)

- A contract is sized on the 12 strongest men's levels alone, and 'some people recommend keeping a low number of men to reduce the
  difficulty of contracts' (bb_all/0827_Game Guide.txt L236). Its skulls: 70-85% / 95-105% / 105-135% of the budget (L221-225), middles
  0.775 / 1 / 1.2.
- Its kinds come with the days and the budget swaps units up (BESTIARY 3's A4; the Marauder's heavy armour after day 60, bb_all/0293).
- Beginner: 'player hit roll = hit roll - 5, enemy hit roll = hit roll + 5', after the 5..95 clamp (bb_all/1002_Hit Chance.txt). Ours adds
  the same 5 before the clamp (slices/BOHEMIA_FIGHT.html rollShift), so their worst shot stays 5 where Battle Brothers' falls to 0: ours is the
  same rule, milder at the floor.
- The Unhold (500 hp, 15% regeneration, Fling, Sweep; an Armored Unhold late; 1.1x damage after day 90; bb_all/2071, 0146) is what our bear
  and bull stand on. Grok's sweep of the whole game (asks 53 to 55) had not landed (the grok branch stood at ask 50).

## 3. What was wrong, measured (BEFORE, main cb6701e27, NEW HERE)

| company | day | gear day | 1 skull | 2 skulls | 3 skulls | road crew |
|---|---|---|---|---|---|---|
| 5 at level 5 | 20 | 39 | 100 | 92 | 75 | 92 |
| 5 at level 8 | 40 | 90 | 92 | 17 (11 men) | 17 (13) | 75 |
| 5 at level 11 | 60 | 100 | 100 | 75 (13) | 0 (13, over 1.38) | 83 |
| 8 at level 7 | 50 | 84 | 100 | 50 (12) | 17 (14, over 1.16) | 42 |
| 12 at level 7 | 50 | 97 | 100 | 80 | 70 | |
| 12 at level 10 | 50 | 100 | 100 (nobody down) | 100 | 90 | 100 |

THE CLIFF: eight of level 7, the same 14 men: gear day 59 won 100, day 60 won 8 (the middle phase to the late, one day). In late gear eight of
level 7 win 11 men 83 in 100 and 14 men 17; five of level 8 win 9 men 83 and 11 men 17. TWELVE-man companies hold 1.75 men a man in late gear
(70 to 90 won); the small ones were sent 2.2 to 2.6 a man.

THE CAUSE (two of OUR numbers past Battle Brothers'): (1) job_bb.grows.small.exp 0.5: the few-strong-men ramp (BESTIARY 4) grew the COUNT
as if five men were more men, on top of the dress it already reads off their quality; (2) base_men 4 / 6 / 8: our three-skull was 1.33 of the
two-skull, Battle Brothers' middle is 1.2.

THE BEARS: the road's shakedown card (ROAD_PARTY scavenger_shakedown: 'His hands aren't steady', one desperate man with a pipe) asks the map
for a band that comes for him, and the fight's road roll (roadOpts) picks the band's faction from the ground, beasts included, with every
giant pushed eight times until met (BESTIARY 5). On the old main, five of level 8 on the open desert: two short-faced bears (the card's
first frame); EYES 3 saw three on the alpha and all five down, and the bounty squad came as five bulls. And Paolo's 11/4 ruling (rule 389's
default, WORLD 9 11/5, BOHEMIA_JOB_KINDS.json giants and beast_looks.pack_max): a slow lab giant is ONE animal, never a pack; the map's jobs
held it, the fight's band maker never did (twelve killers met six bears).

THE BULLS: count_scale 0.2 (FACTIONS 11/3, 'a bull is one, two at a big crew', set against a new crew): twelve of level 10 met 8 bulls on a
three-skull job and won 100 with 0.13 down. A herd is a cliff: five of level 5 beat 3 bulls with 0.2 down and lose to 4 (30 won); twelve of
level 10 beat 9 bulls and lose to 13 half the time.

THE BEGINNER AIM: measured on the job counts below, with the aim off (by_difficulty[0] = 0) eight of level 7's three-skull job falls 75 -> 17
and five of level 8's 92 -> 42; their one-skull jobs barely move (100 and 92 both ways).

## 4. Built (each at its root, rule 495; no new patch block, no hook, no copy in a page)

- THE COUNT READS HIS STRENGTH AS BATTLE BROTHERS DOES: records/target/bb/party_math.json job_bb.grows.small.exp 0.5 -> 0 (the dress still
  reads his men's quality through the ramp's t in partyMath, so a few killers still meet the late men); the why in job_bb.bestiary7.
- THE THREE-SKULL AT BATTLE BROTHERS' MIDDLE: base_men 3: 8 -> 7.2. THE ONE-SKULL STAYS 4 (rule 117(a), and rule 500): TRIED at Battle
  Brothers' middle, 4.65, WORLD's company (six of level 3 in their own kit, day 20) met 4 men in place of 3 and won 60 in place of 95. The
  same number in job_pay.json (its stated mirror of party_math's) and the map's first-second defaults.
- THE GIANTS ARE ONE (slices/BOHEMIA_FIGHT.html, above partyFor): beastFaction(f), packMax(f) and thinOf(p, f) (the thinning partyFor
  already did, now once, read by both); partyFor never fields more of a faction than pack_max; the fact lives on the bestiary's faction
  (records/target/bb/bohemia_enemies.json factions[f].pack_max: the nine giants 1, the mountain lion 2, teratorns 5, goats 6, shrub-oxen 4;
  pack_max_why), bound to the map's by the gate.
- A CARD'S PEOPLE ARE PEOPLE, AND A BIG BAND IS NEVER A LONE GIANT: roadOpts zeroes a beast faction for a party whose people are people
  (party.people) and a capped beast for a party that wants more of it than stand together (a lone bear is not the fight the math asked for;
  it is met as itself, the board's rare hunt or a small crew's road, where BESTIARY 5's healer is still met: 44 bears in 200 two-man road
  rolls). The map's two road doors say who the card's people are (roadContactFight: P.arch; the hunter that catches him: H.arch), and the
  map's roll carries it (slices/bohemia_job_danger.js roll()).
- THE BULLS ARE A HERD THAT BITES: count_scale bulls 0.2 -> 0.3 (count_scale_bulls_bestiary7).
- THE BEGINNER AIM STAYS: his ruling (117(a)), Battle Brothers' own rule, measured to be the step between the levels (section 3).

## 5. AFTER (this build's files, the same companies and days; the one-skull measured at 4.65 and the same or easier at 4)

| company | 1 skull | 2 skulls | 3 skulls | road crew | bulls 1 / 2 / 3 skulls | bears |
|---|---|---|---|---|---|---|
| 5 at level 5, day 20 | 100 | 100 (6 men) | 92 (7, 1 down) | 100 | 100 / 100 / 100 (2, 2, 3) | |
| 5 at level 8, day 40 | 92 | 67 (8) | 92 (9) | 92 (7) | 100 / 92 / 67 (3, 4, 5) | 1 bear, won 100 |
| 5 at level 11, day 60 | 100 | 100 (9) | 67 (11, 2.25 down) | 83 | 92 / 75 / 50 | |
| 8 at level 7, day 50 | 100 | 67 (11) | 75 (13, 3 down) | 83 | 100 / 100 / 67 (4, 6, 7) | |
| 12 at level 7, day 50 | 100 | 80 | 90 (19) | | 100 / 100 / 90 | |
| 12 at level 10, day 50 | 100 | 100 | 90 (21, 3 down) | 100 | 100 / 90 / 60 (8, 10, 12) | |

ON TODAY'S MAIN (re-measured after the rebase onto c137938c4: eight lanes had shipped fight changes while this round ran, COMBAT 9's
EVERY SHIELD WALLS, PERKS 3's perks, ARMORY 5's champion's named piece and named guns; every fight got harder, so the table above is the
older main's and this one is the truth now, 10 to 12 runs a cell):
| company | before (today's main) | after |
|---|---|---|
| 8 at level 7, day 50 | 2 skulls 42, 3 skulls 8 | 1 skull 100, 2 skulls 75, 3 skulls 42 (50 at 16 runs; 3.75 down, 1.3 dead), road 83 |
| 5 at level 8, day 50 | 2 skulls 33, 3 skulls 17 | 100 / 67 / 92, road 75 |
| 5 at level 11, day 60 | (the older main: 3 skulls 0) | 2 skulls 92, 3 skulls 58 |
| 5 at level 5 | | 100 / 100 |
| 12 at level 10, day 50 | | 1 skull 100, 3 skulls 80 (3.4 down); bulls: 7 won 100, 12 won 80 (4.7 down) |
THE EIGHT OF LEVEL 7 ARE STILL THE TIGHTEST: their three-skull job is a coin (42 to 50 won, a man dead a fight) where TUNING's NEW HERE
'tough' band asks 60 to 96. It is no longer a wall (8 on the same tree with the old count). Left at Battle Brothers' middle on purpose: the
next lever is the late phase's one-day step at day 60 (section 3's cliff; Battle Brothers' kit comes in small steps by day), named below.

The card (the demo, five of level 8, day 40, the open desert, the shakedown at the same seq on both trees): BEFORE two short-faced bears;
NOW eight men (a leader, five marauders, a raider, a thug), won about 9 in 10 on the bench.

## 6. Gates

THE GIANTS ARE ONE 6/0 (new, in the suite; --plant: A2 and A3 red, bears 9 and 114 beast bands in 200). EVERY FIGHT MATCHES HIS COMPANY 12/0
(E2 the line's top 13 -> 16, the one-skull base; F1 and F2 re-aimed from bears to bulls, a herd). THE ENEMY GROWS 9/0 (G1, G2 re-aimed: five
killers dressed for the late men and sized on their own strength). THE HEALER IS MET 13/0 (H5 re-aimed: the NEW GAME list grew past its
key, WORLD's town clock; it was red on main). A HUNT FITS THE CREW 5/0 (4/1 once: the alpha sideways 'the hunt was not taken', a tap; 5/0
alone). THE ROSTER SCALES THE ENEMY 6/0. A FEW NOT TWELVE 7/0. NO CAP ON A ROAD FIGHT 7/0. THE BESTIARY 10/0. THE OLD ORDER HOLDS 5/0.
DEMO BUILD 25/0. VOTE TAB 66/0.
RED THE SAME ON MAIN (measured on a worktree of cb6701e27, not this build's): THE FIGHT IS CLOSE 15/2 (P1 the shelf's prices; B1 NEW TOUGH
won 97 over 96 on both; this build moves its men down 1.17 -> 1.02 and OUTLIVED IT's tough job 60 -> 69 won, inside its band); THE BESTIARY
FLOOR 12/1 (F10: the hired duelist's party, 'a crew of 6 beats it 5 in 10, 7 without him', the same on main); MOST JOBS FIT THE COMPANY M1
(day 20's two-skull 50 and three-skull 35, the same on main; the one-skull back at 95 with the base at 4); JOBS FIT THE COMPANY T2 and T3
(wolves and hyenas thinned twice, the hand-over's anchor in slices/bohemia_job_kinds.js: neither file touched here); THE PATCH LAYERS R2, R5
and the ENGINE CENSUS (other lanes' builds, named in their own output).

## 7. Routed

- WORLD and WORDS (row 836's own line): the shakedown's card says one desperate man with a pipe; it now deals people sized to his company
  (eight men dressed for the day his strength stands at, a leader and marauders). The card's words, or the scavenger's own poor kinds (thugs,
  kids) as his crew, are WORLD's and WORDS'.
- JOBS: jobs_fit_the_company T2/T3 red on main; the job's foe can still be turned into animals by the ground (FACTIONS 11/3), only the road's
  people cards are held to people.
- TUNING: the one-skull base stays at 4 (rule 117(a)); a routine job for a big company stays clean (twelve of level 10: 0 to 0.5 down); the
  NEW TOUGH ceiling (97 over 96) is theirs, red on main.
- WORLD (most jobs fit): its bench (tools/bohemia_world_most_jobs_fit.js) caps a job at the old 13 and never reads most; its day-20 two- and
  three-skull jobs (50, 35) are red on main.
- TUNING (or the next BESTIARY): THE STEP AT DAY 60. The brigands' mix changes in one day from the middle phase to the late (thugs and
  raiders to marauders and a leader): eight of level 7 win 14 men 100 in 100 dressed for day 59 and 8 dressed for day 60. Battle Brothers'
  kit comes in small steps by day (the Raider's skill at day 40, the Marauder's armour after day 60); a mix that blends from one phase into
  the next by the day would remove the cliff. Measure the middle companies first (it would make days 20 to 59 harder).
- EYES 3: THE AFTER on BUILD 12/4zr, the same doors (card:scavenger_shakedown, card:patrols_collide, hunt:bounty_squad, five L8, both pages).

[bb Battle Brothers sizes a contract on the men's levels and lets a small roster face smaller ones; the unhold comes as a few, never a herd]
[analog horror: the card says one man with a pipe, and one man with a pipe is what the tape shows walking up the wash, his friends behind him]
