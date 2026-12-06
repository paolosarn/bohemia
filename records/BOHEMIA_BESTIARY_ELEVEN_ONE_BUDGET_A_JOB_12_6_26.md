# ONE BUDGET A JOB: THE HARD JOB IS NEVER A WALL AFTER THE TRUCK (BESTIARY ELEVEN 12/6/26; BESTIARY TEN's NEXT (1), THE GIANTS ARE ONE A6;
# VAMILY rules 517 (the hit is a truck), 502(b) (every fight matches his company), 351(d) (the threat meets the company), 499(h); rule 556's
# research and design, written before the build)

## s1 THE WALL, MEASURED (a worktree of main 8989e679e; tools/bohemia_bestiary_eleven_a6_probe.js, the live fight, both sides AUTO, 20 seeds)

BESTIARY TEN bisected THE GIANTS ARE ONE A6 to COMBAT ELEVEN's 8e3c7dde5 (rule 517: a hit is a truck both ways): eight men of level 7 on
day 50 win their three-skull job 10 in 100 (the gate's 10 fights; 25 on 20 seeds). The job asks 13 brigands DRESSED FOR DAY 84:

  as asked (13, dressed day 84)          25 won, 5.0 men down, 14.2 rounds  (4 marauders, 5 marksmen, a leader)
  the same 13 dressed for day 60         80 won, 1.8 down
  the same 13 dressed for day 50         90 won, 1.1 down
  11 dressed day 84                      60 won, 3.1 down
  10 dressed day 84                      70 won, 2.8 down
  his two-skull job (11, day 84)         50 won, 3.9 down

THE CAUSE: the job's men and the job's kit BOTH grow with his company, separately. The count is Battle Brothers' contract (base men x
the company multiplier, job_bb). The dress is the day a company that strong stands (BESTIARY 4's 'the dress reads his men', DIFFICULTY's
dress_ahead, rule 351(d)): eight level-7 men read as day 84 on day 50. So a strong company pays twice: more men AND each man a later,
heavier kind. Before the truck the second payment was soft (a marauder's armour shrugged a blow); since rule 517 every late man is a
truck, and the double payment is a wall. The brigands' worth per man by phase (the wiki's XP over their mix): first 150, early 170,
middle 207, late 263.

## s2 HOW BATTLE BROTHERS DOES IT

- ONE BUDGET: a contract's party is bought with ONE strength budget (the contract's difficulty times the company's strength), spent on the
  spawn list's units, each at its cost ('roster strength has a very significant impact on enemy troop size and composition',
  bb_all/0828_Game Mechanics.txt). A stronger company buys MORE or BETTER men, never both at full price: a band of marauders is fewer
  men than a band of thugs for the same budget.
- THE WORLD'S DAY GATES THE KIT: the Marauder's heaviest armour 'only after day 60' (bb_all/0293), the Raider's skill 'before day 40, 70
  after' (bb_all/0297): a unit's own upgrades follow the world's day.
- OUR OWN PRINCIPLE ALREADY SAYS IT: BESTIARY 8's 'ONE BUDGET A BAND' (12/4) made a road crew past his line pay for its extra men out of
  its dress (ctx.share); the job path was the one place still paying twice.
- THE REAL WORLD: a gang that can afford rifles and plate does not also field twice the men; money buys one or the other.

## s3 THE COOKED DESIGN: WHAT HE SEES

- A three-skull job for a strong company on day 50 stays a three-skull job: more men than a one-skull job and later kinds than the
  calendar (rule 351(d): the threat meets the company), but when it is dressed AHEAD of the calendar it pays for that dress out of its
  count, at the fight's own worth of a man: 13 brigands asked, dressed for day 84 on day 50, stand as 10 late men (13 x 207 / 263).
- A company that is NOT ahead of the calendar (the start crew, a typical company) meets exactly what it met: nothing changes for it.
- What the math wanted past the job's most (rule 491(a), 'over') still sends men up a rung; the budget's own men are counted once.
- The card counts what stands (the map's roll deals through the same band maker), so the board, the card and his men's mouths agree.

## s4 THE RULE, BUILT AT THE ROOT

- THE CALENDAR RIDES WITH THE PARTY: partyMath's party carries 'cal', the calendar day it was asked on, beside 'days' (the dress); the
  shell's door and the map's roll carry it whole.
- THE BAND MAKER PAYS (BOHEMIA_FIGHT.html thinOf/partyFor, BESTIARY's enemy math): a band dressed ahead of its calendar fields
  count x worth(the faction's mix on the calendar) / worth(its mix on the dress day), the fight's own worth (mixXp, the wiki's XP), and
  the rungs' 'over' reads the same budget. A beast's worth does not move with the days, so a herd is untouched. One switch in data
  (bohemia_enemies.json numbers.dress_ahead_pays), so the gate can plant the old way.

## s5 THE MEASURE AND THE GATE

THE GIANTS ARE ONE A6 (re-aimed to hand the calendar the map hands): eight L7's three-skull job at least 30 in 100 and 20 over the old
wall; five L8's road crew at least 70; the Beginner aim; and A6p PLANTED (the switch off) reads the wall again. Before and after on:
EVERY FIGHT MATCHES HIS COMPANY (S7: the ask past 13 for twelve killers stands, it is the ask), A FEW NOT TWELVE, THE ENEMY GROWS, THE
ROAD BACK, MOST JOBS FIT (WORLD's typical company: not ahead of its calendar, unchanged).

## s6 BUILT AND MEASURED

- tools/bohemia_bestiary_eleven_a6_probe.js on this build, 20 seeds: eight L7 on day 50, the three-skull job as the map asks it (13
  asked, dressed for day 84, asked on day 50: 10 stand, 13 x 207/263): 25 -> 70 won, 5.0 -> 2.8 men down, 14.2 -> 12.8 rounds; his
  two-skull job (11 asked, day 84): 50 -> 90; the same 13 dressed for the calendar: 90 (untouched).
- THE GIANTS ARE ONE 7/0: A6 (the gate's 10 seeds) 10 -> 60 won, the old wall 30, the road crew 90, the Beginner aim off 40; A6p planted
  (the switch off) 10, the wall again; A5's asks unchanged (the job's count is the ask; the band pays at the deal).
- Green with it: THE ROAD BACK 8/0, THE ROAD READS HIS COMPANY 7/0, THE ENEMY GROWS 9/0, THE HEALER IS MET 14/0, WHAT YOU ARE TOLD IS
  WHAT YOU FIGHT (no browser) 13/0, A FEW NOT TWELVE 7/0 (its P6 timed out twice with the box busy, green alone; green on main);
  EVERY FIGHT MATCHES HIS COMPANY 11/1 (S6, the same on main).
- THE FRAME (VOTE bestiary11-one-budget-a-job-12-6): the fight page at phone size handed the job's party (13 asked, day 84 dress, day 50
  calendar, seed 9100): main 13 men, now 10 in the same armour. tools/bohemia_bestiary_eleven_the_told_frames.js <tag> <seed> '<json>'.

[bb Battle Brothers buys a contract's men and their kit with one budget; a band of marauders is fewer men than a band of thugs]
[analog horror: the radio counts ten voices, not thirteen, and every one of them is wearing plate]
