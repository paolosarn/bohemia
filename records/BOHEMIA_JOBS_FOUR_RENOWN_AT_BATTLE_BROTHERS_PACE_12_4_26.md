# JOBS 4: RENOWN AT BATTLE BROTHERS' PACE, AND THE BIG HOUSES WAIT FOR A NAME (12/4/26)

VAMILY rule 506(e) first, then 506(b). Paolo 12/1: 'do we have a renown, clout, follower equivalent, are we scaling it the same way
or is it fucked up' and 'in Battle Brothers the biggest, most important cities, the castle cities... you can't even get their quest
until your renown, your clout, is at a certain level... You can still pull up to the city, do everything else, but you're not getting
their quest because the important people don't think you're important enough to even talk to you'.
Build: BUILD 12/4zb - YOUR NAME GROWS AT BATTLE BROTHERS PACE. VOTE: jobs4-your-name-at-battle-brothers-pace-12-4 (STAND-IN: a big
house's board on the phone at 0 and at 1,100 FOLLOWERS). Gate: THE NAME AT BATTLE BROTHERS PACE.

## 1. BATTLE BROTHERS FIRST (rule 499(h)), read 12/4

- The wiki's Renown table (reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/1679_Renown): Daily Renown Decay -3, Retreat from
  Combat -15, Contract Poorly Completed -25, Failing a Contract -75, Canceling a Contract -100, Betrayal on Contract -200, Winning a
  Fight +5, Destroying a Location +10, Contract Completed +25, Ambition Completed +100. Ranks -500 to 14,000 (three below zero).
- WHEN each lands, its own decompiled scripts (ninkjin/battle-brothers-scripts, fetched to read, never pasted):
  - scripts/states/tactical_state.nut: a won fight (enemy destroyed or fled) pays ReputationOnVictory, or ReputationOnVictoryVSLocation
    when the company attacked a place: the place's +10 is IN PLACE OF the fight's +5. A fight not won with the company alive pays
    ReputationOnLoss (-15): a run for the edge and a lost fight alike.
  - scripts/states/world/asset_manager.nut: addBusinessReputation has no floor (so a company can go below zero); the daily -3 only
    while above 0 and never under it, once a day after 8:00.
  - return_item_contract.nut (the stranger's offer), escort_envoy_contract.nut (the shady man), escort_caravan_contract.nut (turning on
    the caravan for its gems or its prisoner): taking the other side's money against the employer pays ReputationOnContractBetrayal
    (-200). Return Item's town takes RelationCivilianContractFail; the caravan's RelationBetrayal.
  - scripts/factions/contracts/: break_siege_action.nut and root_out_undead_action.nut post nothing under 1,500;
    hunting_unholds_action.nut under 700, hunting_serpents_action.nut under 450, hunting_alps_action.nut under 350;
    hunting_webknechts has no floor.
  - scripts/factions/noble_faction.nut isReadyForContract: no contract held and three days since the last.
  - scripts/ambitions/ambitions/make_nobles_aware_ambition.nut: 'Become known as Professional (1050 renown) to attract the attention
    of noble houses' (offered at 800 and two ambitions).

## 2. MEASURED BEFORE

- Ours had the ranks and the slots right; the gains were RUN TWO's 10/25 'RECALL, unverified': a job done 100, done in part +50, five a
  man beaten, no retreat, no betrayal. tools/bohemia_jobs_renown_pace.js: a job (1.09 fights, the kinds' own data) was worth 121.8
  against Battle Brothers' 30.5; PROFESSIONALS after 9 jobs against its 39.
- The daily -3 (A NAME FADES, JOBS 11/20) was live; the coordinator's audit called it missing. It ran (the gate's phone legs: 260 to 245
  over five days, demo and alpha), but its number sat in job_clout.json, outside the renown table.
- A fortress's one-skull work was open to anybody, its two-skull at 250; it posted 3 jobs at once like a large town; rule 335's last
  job posted a waiting fortress job to anybody.

## 3. BUILT

RENOWN (506(e)), one table, records/target/bb/renown.json gains: civilian_contract_done 25, civilian_contract_poor -25,
fail_civilian_contract -75, cancel_contract -100, betray_contract -200, fight_won 5, place_destroyed 10, retreat -15, ambition 100,
day -3 (moved from job_clout.json, rule 495(b)).
- engine/bohemia_renown.js: fightEnd(outcome, key, {place}) is Battle Brothers' end of a fight (a pull-back from the lineup 0, rule 253;
  a walk out with their men up is not a win); gain(what, key); fightWon (five a man) is gone.
- The map (BOHEMIA_CITY_WORLD.html): the one fight-end hook asks fightEnd with FIGHT_AT_PLACE, stamped by cityHandOver from the
  hand-over's place; a seat taken hands over place: true; a kept ambition pays gain('ambition').
- The jobs (slices/bohemia_job_kinds.js): a job's place leg and a camp cleared hand over a place (the fight pays +10; a leg with no
  fight pays it itself, none today); the card's sum is the job's +25 and each fight's row; a choice marked betray in the data
  (BOHEMIA_JOB_KINDS.json: GET IT BACK's 'Sell it to him', A JOB THAT CHANGES' 'Give it back to them' with act betray_contract) is
  soldOut: the other side's money, the job lost with its town, -200 to the name; a camp or a patrol paid by the head is done whole
  (was read as done poorly whenever a man ran, now -25); the fade reads gains.day.
- Research tools moved to a fight's +5 (bohemia_economy_job_pay.js, bohemia_tuning_the_tape_price.js, bohemia_jobs_the_kinds_he_meets.js).

THE BIG HOUSES (506(b)), records/target/bb/job_clout.json: needs.fortress 1050 at every skull; kinds siege and root-out 1500; beasts
by BESTIARY's Battle Brothers source (every unhold-born 700, every serpent-born 450: bears, sloths, bison, camels, bulls, horses, goats,
stilts, llamas, longhorns, shrub oxen, mammoths 700; lions, sabres, jaguars 450); big_houses 'fortress'; the keeper's words (draft).
- slices/bohemia_board_shelf.js: needOf is the most of the tier's, the kind's and the animal's floors (BohemiaJobKinds.beastsOf,
  new); everything a big house posts is its bosses' (its news's and raid's work too; MEASURED: a market day's job took the big house's
  one slot so its own work never showed even at 1,100); rule 335's last job is never a shut big house's; waits() says shut.
- One job at a time at a big house: BOHEMIA_BOARD_SHELF.json counts.fortress 1, town_clock.json most_at_once.fortress 1, the baker.
- The town screen: at a shut big house the keeper says 'Los jefes here don't talk to a crew nobody knows. Come back when people know
  your name.' from his face, the line under the board THE BOSSES TALK AT 1050 FOLLOWERS · YOU HAVE N.
- THE VALLEY'S PASS (every kind somewhere): MEASURED on the demo, a new crew's boards fit eight of the nine kinds and the ninth was the
  same one left out every window (hunting, then clearing a camp); its scarcity now counts only what this company can be offered, and its
  order turns each window. All nine by day 4 on the demo (hunting was day 10 before this round).

## 4. MEASURED AFTER (from his seat)

- A real job on the demo and the alpha, upright and sideways, every fight on AUTO by a finger: card +30, gained +30 (EVERY FIGHT WON
  COUNTS C3). Was about +120.
- tools/bohemia_jobs_renown_pace.js (jobs and days to each rank; our pace 5.2 fights a map day, TUNING's 602 trips; Battle Brothers
  about one a day): SEEN AROUND 9 jobs (BB pace 10), PROFESSIONALS 38 (39), THE LEGEND 138 (148). In DAYS ours is still about five
  times quicker (day 8 against 43 to PROFESSIONALS), because our fights sit 5.2 times closer: that is rule 504(b)'s travel research,
  nothing changed here.
- A new company at Caravans: nobody on the board, the refusal, THE BOSSES TALK AT 1050; at 1,100 the Caravans' own driver offers one
  job, MORE WORK HERE AT 1500 (the sieges).

## 5. FINDINGS FOR THE COORDINATOR (not built)

1. Battle Brothers' renown goes BELOW ZERO (Unreliable -100, Incompetent -250, Treacherous -500) and origins start between -100 and
   200. Ours floors at 0 because the count reads as FOLLOWERS (negative followers is nonsense on the feed). A fork for him only if he
   wants failure to dig a hole: today a new crew that fails a job loses only what it had.
2. Battle Brothers' minstrel (BusinessReputationRate) multiplies the losses too (ceil(f x rate) on every add); ours raises only gains.
3. Battle Brothers' pay by renown is x1.35 to x2.6 (contract.nut getReputationToPaymentMult: pow(0.003 x renown, 0.39)); ours x1 to
   x4.5 straight by 4,000 (TUNING 10/25). With the slower climb the pay grows slower too; TUNING's to weigh.
4. Ambitions: Battle Brothers' climb leans on them (+100 each, 'Make Nobles Aware' needs two). Ours pays +100 only through the
   companion's bark (ctAmbitionBark); the company's next goal on the phone (rule 493(c)) is still this lane's NEXT.
5. The suite's fresh game (THE BOARDS ALWAYS HAVE WORK B1) read 1 person on three shut big houses; a probe of the same door read 0.
   Unexplained; measure.
