# JOBS SEVEN: MORE FOLLOWERS FOR WHAT HE DOES; THE THRESHOLDS STAY (12/6/26)

VAMILY rule 523 (Paolo 12/6, a fresh game): "I appreciate the new gameplay mechanic and I appreciate the thought of the
thresholds. I think you should probably get more followers at this rate... I feel like I could have more followers based on the
stuff that I did." His question the same hour ("what percentage are you trying to increase it by, all the math that you've
done?") was answered in 523(g). The coordinator's default A (about x3) is built; B (about x2) is his letter to give.

BUILD 12/6l - MORE FOLLOWERS. VOTE jobs7-more-followers-12-6. Gate MORE FOLLOWERS (gates/more_followers_gate.js).

## s1 MEASURED BEFORE

- records/target/bb/renown.json gains were Battle Brothers' table exactly (JOBS 4, rule 506(e)): a job done +25, a won fight
  +5 whatever stood against him, a place +10 in place of the fight's 5, -3 every day while above 0.
- 523(g)'s case, played (tools/bohemia_jobs_renown_pace.js case_g): a three-day job with one easy and one middling fight netted
  +26. The first 450 took 18 jobs (the coordinator wrote 17: 17 x 26 is 442), 1,050 took 41, 1,500 took 58.
- Nothing said what earned a follower: the bar's count moved (it flickers up), nothing on the end screen, nothing on the feed.
- A nobody lost 3 a day from his first follower.

## s2 WHAT IS BUILT (engine/bohemia_renown.js, every number in renown.json, TUNING's)

(a) A WON FIGHT PAYS BY WHAT STOOD AGAINST HIM. Size and danger in one number Battle Brothers already gives every man: his
XPValue (the wiki's enemy pages, records/target/bb/enemies.json xp), the number the fight hands each man of theirs and reports
in its end message (spoils.bodies[].xp). The shell hands them to the map (BOHEMIA_ALPHA_0_9.html nfOverIn: outcome.foes, each
{xp, champion, boss, name}); the map's fight-end hook (BohemiaRenown.fightEnd) pays wonFight(o.foes):
  one follower for each won_fight.worth_per_follower (60) of the band's whole worth, never under gains.fight_won (10) nor over
  won_fight.most (40); +15 for each champion (won_fight.champion), +50 for each boss (won_fight.boss).
  Calibrated on 523(a)/(g)'s own fights: three thugs (450) 10, six raiders (1,500) 25, ten raiders and a leader (2,875) 40.
  A place put down pays the fight's own worth and gains.place_destroyed (10) on top (Battle Brothers' tactical_state.nut pays a
  place more than a fight; ours is now on top of a worth, so a place still pays more than the same fight on a road).
  An end message that names no men pays the least (10).
(b) A JOB DONE gains.civilian_contract_done (50) and job_skulls (15) more for each skull past the first: 50 / 65 / 80
(BohemiaRenown.jobGain; slices/bohemia_job_kinds.js settle hands job.skulls, its town and its title).
(c) NO DAILY LOSS UNTIL THE FIRST RANK: the day's -3 runs only while the name is past the rank fade_from_rank names (1: SEEN
AROUND, 250) and never takes it under it (BohemiaRenown.fade, fadeFloor). No new score: the rank is the bands'.
(d) EVERY GAIN SAYS ITSELF.
  - The end screen (slices/BOHEMIA_SPOILS_SCREEN.html): '+25 FOLLOWERS' first under the result, and what earned it ('3 of them
    put down at Reds, and THUG, their champion.'). The number is the map's own (BohemiaRenown.fightSays on this fight's outcome
    and the place the hand-over stamped, BOHEMIA_ALPHA_0_9.html spoilsFollowers), the very number LEAVE pays. A run or a loss
    says what it cost (-15).
  - The phone's FEED: the company's own post (@thecrew, kind mine) through the map's feed mouth (BohemiaFeed.mouth), with where
    it happened (BohemiaFeed.where, the feed's own name for the place; a job's own town). Every deed that moves the name posts:
    a fight, a champion, a boss, a place, a job done, done poorly, failed, dropped, sold out, a run. The day's fade posts nothing.
    The words are renown.json said (draft:true).
  - The job card's 'Your name: about +N FOLLOWERS' adds the same: the job by its skulls, each fight by its band's worth (the
    danger reader's band, each man's worth from the fight's own rules: BOHEMIA_FIGHT.html exports xpOf,
    slices/bohemia_job_danger.js bandWorth), as it will be paid.
  - A follower is a whole person: the minstrel's 15% is rounded where it is paid (BohemiaRenown.paidOf), so what a screen says is
    what is added.
(e) THE THRESHOLDS DO NOT MOVE: the bands (250 ... 14,000), the follower slots (250/750/1,400/2,250/3,350), the big houses'
doors (job_clout.json: 250 a town's three-skull, 1,050 a fortress, 1,500 siege and root-out, the hunts by their animal).
The losses stay Battle Brothers' own (-25 poorly, -75 failed, -100 dropped, -200 sold out, -15 a run).

## s3 THE PACE, NOW (tools/bohemia_jobs_renown_pace.js on the file)

523(g)'s case: a three-day job, an easy fight (10) and a middling one (25):
  +85 before the first rank, +76 after (Battle Brothers' table +26: x3.3 and x2.9)
  450 in 6 jobs (was 18), 1,050 in 14 (was 41), 1,500 in 20 (was 58).
On our own map's pace (5.2 fights a day, the kinds' own fights per job), PROFESSIONALS at day 4 after 19 jobs where Battle
Brothers' table took day 8 and 38 jobs.

## s4 PROOF ON HIS PHONE

tools/bohemia_jobs7_more_followers_on_the_phone.js, the demo and the alpha upright, a new crew: a real road fight through the
map's own door (three of the toll crew, 450 worth; the band rolled no champion, so one was made champion for the picture, said:
planted); the end screen said '+25 FOLLOWERS' first, the walk working 25 out from the fight's own men; LEAVE by a tap added 25;
the FEED page opened with a finger carried '+25 FOLLOWERS. 3 of them put down at Reds, and THUG, their champion.' on the glass;
a two-skull job done +65, said on the feed; a nobody at 120 kept 120 over five days.
EVERY FIGHT WON COUNTS C3 (the demo and the alpha, upright and sideways, real jobs played on AUTO with a finger): the card said
+60 and the jobs paid +60, job after job.

## s5 GATES (foreground, this tree)

NEW: MORE FOLLOWERS 9/0 (M1 to M7, P1, P2; registered in gates/bohemia_gates.py).
RE-AIMED to 523 (newest date wins over 506(e)'s 'exactly'; never loosened, each now holds the new number):
  THE NAME AT BATTLE BROTHERS' PACE 12/0 node legs (R1 the two rows 523 moved, R2/R4 the new numbers, R5 523(g)'s case; R3 also
  read the leg fight before STAFF 7's go: param, red on main, fixed), EVERY FIGHT WON COUNTS 5/0 (C1, C2, C2b; C3 green),
  THE NAME GOES BOTH WAYS 4/0 node legs (B2's fade from 252 to 250), A NAME FADES 4/0 (N3 now reads the fade where a door can
  shut again: 1060 -> 1045 and Caravans says THE BOSSES TALK AT 1050; a nobody keeps 100. N1 was red on main since JOBS 6's
  fold of the board's line into its module: re-aimed to the module), CLOUT IS FOLLOWERS 4/0 (F2's fight +10, fade -5; F1 red on
  main since the same fold: re-aimed), THE COMPANY'S NEXT GOAL 8/0 (a place +20), THE TOWN'S BOOK 10/0 files (C1 read the bar's
  chip before JOBS 5's debt and E1 the page's old line: both red on main, re-aimed).
ALSO GREEN: THE DEMO BOOTS LIGHT 12/0, LEAVE WAITS FOR THE SCREEN 7/0, THE FIGHT'S BARS AND THE END SCREEN 6/0, DEMO BUILD
25/0, DEMO IS CURRENT 16/0, PAGES PUBLISH 31/0, VOTE TAB (after the card).
RED, NOT THIS ROUND'S (each measured red on clean main 8baf52e01): FIRST PLAY IS LIGHT P1/P2/P5/P6 (main 22.2 MB in 786 files
before first play against 20 MB; this tree 22.5 MB, the reading jitters a few hundred KB; this round adds about 12 KB of code),
THE NEW KINDS N5 (ECONOMY's pay bake), PATCH LAYERS R2/R5 (this round adds no hook line and no copy: its comments carry no
patch name on the big pages).

## s6 NOT BUILT, AND WHY

- His letter: B (about x2) is the same table with smaller numbers (job 40, a fight 7 to 28): one edit to renown.json, the gates'
  expected numbers read the file except M2/M4's fixed values, which say A.
- The ambition's +100 and the boss verbs' own clout (bohemia_bosses.js: a fade, a mark, a birth) are as they were; they say
  themselves already (DESI's GOAL KEPT line, the verb's own line).
- The bar keeps no '+N' (rule 466(c)); 523(d) asked for the end screen and the feed, which have it.

[bb Battle Brothers' tactical_state.nut pays a flat +5 a fight and its wiki prints no formula; its own XPValue is the number that
says how dangerous a man is, so ours pays by it.]
[analog horror: the post goes up before the bodies are cold; the valley counts the dead for you.]

## s7 THEN, JOBS 6's NEXT (1): THE HUNTS GO WHERE THE ANIMALS ARE (VAMILY rule 499(h)(i))

Rule 499(i): 'a beast on paper he never meets does not exist; JOBS adds Battle Brothers' beast-hunt contracts that send him to
them.' JOBS 2 built three (the bear, the sloth, two bears). Fourteen lab beasts had no hunt. Battle Brothers (bb_all/1052
Hunting Unholds: 'Kill the unholds around the settlement... unholds that exist in the hills and tundra, bog unholds that exist in
swamps'; bb_all/1698 Roaming Beasts): the hunt is posted where the animal lives.

BUILT:
- 14 hunt rows (records/target/BOHEMIA_JOB_KINDS.json offers jb-hunt-*, board_people the client with a face, two sentences, pay
  ECONOMY's bake): the slow giants one animal and rare 0.35 (the American cheetah, the camel at the tank, the jaguar in the wash,
  the long-horned bison, the sabre-tooth); the herds rare 0.6, two packs (bison, hogs, goats, horses, stilts, llamas, teratorns:
  two of each standing; the wild bulls and the shrub-oxen: one each, the fight's band maker always deals them alone).
- near: each row is posted only by the towns whose ground the animal lives on, 4% or more of its habitat (bohemia_enemies.json,
  the freeway left out) within a hunt's reach (6 to 15 blocks), MEASURED on the map (the valley is real Las Vegas: the same on two
  seeds). The jaguar and the hogs at Anarchists and Homeless (the wash), the sabre-tooth and the goats at Remnants and Trades (the
  hills), the open-desert animals at Anarchists, Caravans, Cartel, Homeless, Volunteers. slices/bohemia_board_shelf.js postsAt:
  towns (the place's own people, they ask first) and near (posted like the valley's work, never first), one test at every door.
- slices/bohemia_job_kinds.js bandPack: a row that names how many stand is met by that many: the fight's band maker thins a strong
  animal's pack (two hogs asked, one met), so it is asked again with a bigger count until the row's count stands, never past its
  most. MEASURED before: every herd hunt planned as four fights of ONE animal; now two fights of two.
- The renown floors were already Battle Brothers' (job_clout.json beasts: the unhold-born 700, the serpent-born 450); the
  cheetah, the hogs and the teratorns (direwolf, hyena, wolf sources) wait on nothing.
- Pay (the bake, never typed): a herd hunt 65 (one skull), bison, bulls, shrub-oxen 117, a giant 61. FINDING FOR ECONOMY: a lone
  giant prices at its one fight, under four hogs (65) and under the bear's held floor (80); a giant's danger is in its stars, not
  its pay. The bake was drifted on main (a camp 101 -> 103); re-baked, THE NEW KINDS N5 green.
- OWED: the mammoth fights (the trample) but has no picture on the map (BOHEMIA_JOB_KINDS.json beast_looks.mammoths): BESTIARY's.

GATES: THE HUNTS GO WHERE THE ANIMALS ARE 6/0 (new, registered: H2 half a year of boards, every new hunt posted, none outside its
near; H4 the near re-measured and every hunt planned as its animal, two at a time). GET IT BACK 6/0. THE BOARDS ALWAYS HAVE WORK
24/0 twice (its town rule re-aimed to postsAt; AND A FLAKE FOUND AND FIXED: the walk cut the keeper's sentence at 120 characters, so
a long keeper name and a 'Bueno.' put 'know your name' past the cut and a said big house read empty, 2 runs in 4 on this tree; the
names roll per game). THE BOARD'S QUESTS ARE PEOPLE 19/0. THE NEW KINDS 6/0 files (N4 re-aimed to postsAt; its phone half still
FILED on the red debt list, ask row 676: root-out waits for 1,500 since JOBS 4, so a new crew never sees it). THE KINDS HE MEETS
4/0, THE JOBS RUN OUT 10/0, THE WORK SPANS HIS STRENGTH 3/0 (files), A JOB PAYS FOR THE TIME AND THE RISK 23/0, ATTEMPT 15/0,
DIALOGUE CATALOGUE 63/0. NOT RUN: JOBS THAT FIT THE COMPANY (past ten minutes at four seeds on this box). RED, NOT THIS ROUND'S
FILES: WAY MORE QUESTS B4/B5 (red on clean main: the new kinds not dealt in a month; lions hunt alone since BESTIARY 7), LANGUAGE
(the feed's Spanglish twins 178/45 against 171/46), THE VOICE HOLDS H1/P (the town keepers' standing lines changed).
Picture: tools/bohemia_jobs7_hunts_card.js (a stand-in: the hunt put first on its town's real board for the look).
[bb Battle Brothers' Hunting Unholds: the unholds of the hills, the bog unholds of the swamps; the hunt is where the animal is.]
[analog horror: the birds come down at the pickers first; the board only says four.]
