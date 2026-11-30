# WHY A CREW OF KILLERS STILL MEETS ONE OR TWO MEN (coordinator's first read, 11/30, for VAMILY rule 502)

Paolo 11/30 (rule 502): 'I'm just getting a bunch of killers, racking them up, getting more and more, and then I'm still facing
like one or two enemies.' The 11/27-11/28 scaling (rules 491, 493) was built and measured for JOBS. This is a first read of the
other doors into a fight, for the lane that fixes it (BESTIARY 6, fresh on BESTIARY 5's handoff). NOT YET MEASURED FROM HIS SEAT.

1. THE FIGHT TAKES WHAT THE MAP HANDS IT. slices/BOHEMIA_FIGHT.html bandOf(): a party the map already rolled (p.band) or a list of
   ids is dealt AS IS; only {faction, count} goes through partyFor() and the 491 growth (p.over); with no party at all it falls back
   to bandFor(men) or ours.first_band. Every door that hands a pre-rolled band or ids skips the growth.
2. THE MAP'S ROAMING BANDS BARELY SEE HIM. records/target/bb/party_math.json roaming: base 2, +0.1 a day, +0.1 a block from town,
   +0.01 per point of company strength (roster_strength: 10 a man + 2 a level), min 2, max 13. Five killers at level 5 are 100
   points = +1 man. Near town early, that is 2 to 4 men, and partyFor's count_scale then THINS a tougher faction further. That is
   the one or two he meets.
3. BATTLE BROTHERS' OWN ANSWER (bb_all/0828_Game Mechanics: 'roaming parties scale mostly with distance to civilization and time...
   also slightly with player strength, but less so than contracts'): the small roaming band stays small, BUT a strong company is
   not fed them as its fights: its real fights are contracts, lairs and the far map, which scale hard. The lane checks in the
   library how Battle Brothers keeps a strong company from fighting tiny bands (on the map they avoid a company far stronger than
   them) and does that first (rule 499(h)), then makes every door's band read his company's strength.
4. MEASURE FROM HIS SEAT (rule 502(c)): a company like his (5 to 12 killers) through the map, the road, a job, a lair and an event,
   in the alpha and the demo: the count and strength met, before and after, written down. EYES 2 checks it as a stranger.
