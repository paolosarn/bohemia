# JOBS 2 -- GET IT BACK, AND EVERY PLAIN JOB CAN TURN (BUILD 11/30b - GET IT BACK), 11/30/26

Paolo is playing Battle Brothers from the top (records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md, VAMILY rules 499,
500). Note 6: 'across all cities and settlements, it's just a bunch of quests where I'm chasing down thugs that stole something and I need
to return it'. Note 7 (rule 500): 'it can be hard, but it doesn't have to be like impossible'. The coordinator's four for JOBS: (a) get
back what was stolen, (b) every plain job can turn, (c) the list grows with his name, (d) hard never impossible and the danger honest.

## (a) GET IT BACK, BUILT (kind stolen, records/target/BOHEMIA_JOB_KINDS.json; Battle Brothers' Return Item, bb_all/1693)
'Follow the tracks near the settlement and return the item.' Ours: the tracks read where they start, a few blocks out (half an hour on
the clock: 'Boot prints and a drag mark in the dust...'), the thieves where they end (a fight), the thing back to the client. Five
people, one and two skulls, and NO TOWN OF THEIR OWN: every town's trouble, the way every Battle Brothers town wanted its thing back
early: the pump handle, the radio, the seed tin, the clinic's antibiotics, the shop's cash box (40, 40, 40, 80, 80 by ECONOMY's bake).

## (b) EVERY PLAIN JOB CAN TURN
- GET IT BACK carries Battle Brothers' own shares: one time in seven the thieves ran to A WORSE CROWD (a second fight where the tracks
  end); one time in seven A STRANGER is waiting with a better offer: 'Sell it to him' pays half again what the town would and loses the
  job with the town (fail_civilian_contract, the town's standing); 'It goes back to the town' and the job goes on.
- Every leg-told kind that fights and had no turn of its own (13: bounty, burn, collect, big game, free, the den, follow, the farm, root
  out, break the ring, get it, the road, the watch) now meets A WORSE CROWD THAN ANYBODY SAID one time in ten. The built kinds already
  turn their own ways (QUESTS' twists: the caravan's 'the cargo is stolen', the camp's, the carry's 'stolen', the find's).
- THE ENGINE (slices/bohemia_job_kinds.js makeLegs __EVERY_PLAIN_JOB_CAN_TURN__): a kind may carry several turns, one roll for all, a
  kind with one twist plays exactly as before; a talk choice may be paid as a share of the job (pay_x). engine/bohemia_job_pay.js (a marked
  line, ECONOMY's file) counts every turn a kind carries in its risk, so a job that can turn pays for it.
- RULE 500, HONEST BEFORE YES: the turn is rolled into the plan (the job's id, the town, the day, his jobs done), so THE CARD SHOWS IT
  before he says yes: measured on the demo, 1,155 turned plans of 1,155 named the worse crowd or the stranger on the card.
MEASURED ON THE DEMO (3,900 plans of GET IT BACK at the valley's 13 towns over 60 days): the thieves 70 in 100, the worse crowd 15, the
stranger 14; the worse crowd on the other kinds 9 in 100 (2,340 plans).

## (c) THE LIST GROWS WITH HIS NAME (checked)
Battle Brothers: 'Some contracts... are only available with a certain level of Renown' (bb_all/0441). Ours, records/target/bb/
job_clout.json: a fortress's two-skull work waits for 250 FOLLOWERS and its three-skull work for 1,050; a town's and a camp's three-skull
work for 250; the board says what waits ('MORE WORK HERE AT 250 FOLLOWERS'). So a nobody is offered one- and two-skull work and the big
work opens with his name (EYES 2 measured it on the demo: at no name the boards held 16, 4 and 1 jobs of one, two and three skulls; at
1,500 13, 7 and 7). WHERE OURS DIFFERS ON PURPOSE: Battle Brothers' early boards are mostly one kind; ours mix kinds from day one,
because Paolo asked for it on 11/27 ('I haven't seen one caravan quest', rule 494); the new GET IT BACK, small and in every town, is the
plain early job his note describes, among the rest.

## (d) RULE 500: HARD, NEVER IMPOSSIBLE (checked)
- A FRESH CREW ALWAYS SEES JOBS IT CAN WIN: the day's floor (rule 255: through day 10 nothing under 0.5 is posted, one red a board at
  most) and the boards never empty (rule 335); on the demo, a new crew of three on day 1: 17 to 23 jobs green (won on AUTO) and 6 to 9 red
  (THE WORK SPANS HIS STRENGTH W4), and the coyote hunt reads 0.93 to 0.99.
- THE DANGER SHOWS BEFORE YES: the stars and the blood on every job are its own fights played on AUTO for his crew (rule 254), and now
  the turn a job will take is on its card.
- NOTE 1, WHAT A FIRST JOB'S CROWD CARRIES: Battle Brothers' early thug contracts have no shooters (his note 1). Ours carry guns from the
  first day: rule 489(a) (Paolo 11/27: 'most enemies should be having pistols... everybody is strapped') gives every armed human in a band
  at least a pistol, and its gate EVERYBODY IS STRAPPED checks 'four of him at the first day' (the rounds stay scarce, rule 478). A first
  job's two thugs each carry a pistol. THE FORK FOR THE COORDINATOR (two of his rulings meet here, never this lane's to settle): do the
  day-one crowds keep their pistols (rule 489), or do they come with clubs and knives the first days the way Battle Brothers' do (note 1,
  rule 500)?

## GATE
GET IT BACK (new, gates/get_it_back_gate.js) 5/0: G1 the data; G2 the roll and the card on the demo (above); G3 the plain way start to
end (the seed tin at the Anarchists: the tracks an hour by the clock, one fight, back, paid 71); G4 THE STRANGER'S OFFER on the demo (the
pump handle at the Caravans: the tracks, the thieves, the stranger's card on the phone, 'Sell it to him': the job lost with the town,
batteries 364 -> 463, half again the town's 66); G5 nothing threw. BACK_SHOT=file the stranger's card on a phone upright.
Also: THE ROAD AND THE LINE files 1/0, THE KINDS HE MEETS 4/0, THE NEW KINDS 6/0, THE NIGHT, THE TURN AND THE BID 7/0, EVERY FOE AGREES
4/0, A JOB HAS ONE DOOR 4/0, A JOB PAYS FOR THE TIME AND THE RISK 23/0, pay --check.

[bb Battle Brothers' plain job is plain until it isn't; three in ten of ours are not what the client said]
[analog horror: the stranger knew exactly what you were carrying before you got there]
