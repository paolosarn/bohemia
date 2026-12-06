# QUEST LINES ONE, THE SECOND LINE: TWELVE HANDS (12/6/26)
# VAMILY rules 526 (LOCKED, morbid realistic), 527(a)(b)(e)(f) (the leaders' web; 'a deal can be a debt of bodies'; QUEST LINES owns
# 'a line that rides a feud'), 374, 388, 9/4 (batteries are the money), 495(b), 512. Every line a player reads is draft:true.

## 1. THE BRIEF AND HIS WORDS
- The coordinator's brief for this lane: a second line of my own choosing, morbid realistic, from real history ('a famine's market, a
  missing child, a debt paid in bodies'), riding the leaders' feuds of rule 527 where it can.
- Rule 527 (Paolo 12/6): 'I wanna see them really interact with each other more, like the leaders of settlements interacting with each
  other... I want the world to feel like it's interacting with each other too'; 527(e): 'a deal can be a debt of bodies'.
- Rule 526 (LOCKED): 'now it's about to get MORBID REALISTIC'.

## 2. MEASURED FIRST
- FACTIONS TWO shipped the leaders' web the same hour (BUILD 12/6h, engine/bohemia_leaders.js, records/target/bb/leaders.json,
  slices/bohemia_leaders_live.js): every town's leader has a face and a name, and about once a day two leaders act; one act is
  debt_of_bodies ('the poorer town sends its men to work off what it owes, and nobody says when they come back'), a work gang on the road.
  The web says it happened; nobody in it has a face you meet about it, and nothing he does changes it.
- In this demo valley the web rolled no debt of bodies in the first eight days (the gate's Q9a reads it), so the line needs a fallback.

## 3. WHAT IS BUILT
- engine/bohemia_quest_lines.js: CASTING. A line with 'cast' names roles that are towns; it opens on the newest act of the web it names
  (inside ten days), the roles cast from the act's two towns; with none by fallback_day, its fallback towns. Its places, people, words,
  posts and moods say {role} ({debtor} 'the Blues', {Debtor}, {debtor_name}, {debtor_low}, {DEBTOR}, {debtor_leader}). A person with
  'leader' speaks with that town's own leader's name and face from the web. DEADLINES: a beat with expires_h moves on without him.
- slices/bohemia_quest_lines_map.js: hands the engine the web (the acts of the last twelve days, each town's leader, the valley's towns),
  read once a game day; the map's rings and the view read only the clock and the leaders' names (nothing per frame reads the purse or the
  pile: rule 529, never choppy).
- records/target/BOHEMIA_QUEST_LINES.json: the line, and the schema's cast and deadline.
- FIXED FROM BUILD 12/6k: two faces were ids the valley's people mix does not have (Doris person_mob_12, Leon person_blues_9: every gang
  rolls 0 to 7), so their cards had a black square for a face. Doris and Ines now wear rolled faces that exist; Nadia and Leon wear the
  debtor's own gang's faces; the gate's new Q2b fails any face id that would not draw, for every town a cast can name.

- FIXED FROM BUILD 12/6k, FOUND BY THIS BUILD'S OWN GATE: a line's people came up only after the town's 'arrive' message, and the town
  sends it only on the first walk-in of a day (its own arrival line). Walk out with LEAVE and back in the same day carrying the dead, and
  Wendell never came up. And when the game moved him to another town without his LEAVE, a card of a line could stand over the new town
  (the gate caught Wendell's card over the Reds' counting house). THE CAUSE: the visit hung on the town's messages. NOW a visit follows
  the open town itself (the map's LOOP.open: a new open is a new visit); if the town is saying its arrival line the people wait for it to
  finish, if it says nothing they wait 2.5 s; a card of ours from another town is closed. THE QUEST LINES Q9d plants the move and holds it.

## 4. TWELVE HANDS, BEAT BY BEAT
THE CREDITOR'S LEADER at THE COUNTING HOUSE (in the demo: KAI DORSEY, THE CHAIRMAN of the Reds): 'The Blues ran their water pumps on our
batteries the whole famine winter. With the interest, they owe us more than they'll ever have. So they pay in hands. Twelve of them, a
year in our battery yard. Go get me their list and I'll give you twenty.'
| thread | beat | who | the turn |
|---|---|---|---|
| reds | ashby_offer | the creditor's leader | carry the list for 20, or not (the list comes to you anyway two days on) |
| yard | leon | LEON | 'That blue line, right there, that's the lead... My hands don't lift at the wrist no more. They feed you good, though.' |
| blues | nadia_list | NADIA | 'They sat up all night picking names. Twelve. Mine isn't on it, so I'm the one who has to hand it over.' Take it / pay it off / 'What's under the floor?' |
| look | coldroom | his best man | 'Nine of them down here, laid out in the cold, never buried. Their names are still in the water book... The dead are feeding the living.' |
| blues | nadia_dead | NADIA | only if he looked: put the dead on the list, or send the twelve |
| reds | ashby_waits | the creditor's leader | a week to bring it, then he goes himself |
| reds | ashby_counted | the creditor's leader | 'Nine of your twelve have been dead since the winter. The dead don't work. So the debt doubled, and I went and took twenty-four. Interest.' |
| reds | ashby_buyout | the creditor's leader | 300 for this year's twelve; 'not yet' keeps the clock; five days, then he takes them |
| reds | ashby_took | the creditor's leader | 'You took too long, so I went and got them myself. Fifteen, for the trouble.' |
FIVE ENDINGS, each reached in the gate by his own choices: THE TWELVE WENT (20 batteries; ten days later: 'one of the twelve came home.
blue line on his gums. can't lift his hands. he says the food was good'), THE DEAD ON THE LIST (twenty-four taken), BOUGHT THEM OUT (300;
the debtor +30; a week later the ledger posts 'interest resumes with the spring'), KEPT THE LIST (they bring their own and take fifteen),
THEY TOOK FIFTEEN (he never came back). Nothing is shown: the gums, the wrist, the cold room, the water book.

## 5. THE NUMBERS (why in the file; ECONOMY's and TUNING's to move)
Carrying the list: 20 (two quiet legs at the board's quiet floor of 10). The buy-out: 300 (Ashby's price for looking away a year: about
three three-skull board jobs, so mercy costs days of his own work, questbook #149 W6).

## 6. THE REAL FLOOR (research only; nothing of it named in the game)
- Debt peonage and convict leasing in the American South after 1865: debts that could not be paid, worked off in mines and camps;
  Alabama leased prisoners to its coal mines until 1928 and many died there (Douglas Blackmon, Slavery by Another Name, 2008).
- Lead: Burton's line (blue at the gums) and wrist drop, the textbook signs of lead poisoning; informal lead-acid battery recycling
  still poisons whole neighbourhoods (Thiaroye-sur-Mer, Senegal, 2008; Owino Uhuru, Kenya). The money here is batteries; somebody melts it.
- Leningrad, winter 1941 to 1942: families kept their dead at home through the month to go on drawing the dead's bread ration (Anna Reid,
  Leningrad, 2011). The cold room and the water book.

## 7. THE TURNS BORROWED
questbook #149 The Sad Saint: W5 (redemption gated on intimacy: the third way exists only if he looked under the floor), W6 (the clean exit
costs his own coin: 300), W7 (false mercy is the worst branch: the dead on the list doubles it), W9 (the verdict arrives as world-state:
the feed). questbook #02 Beyond the Beef W10 (the delayed consequence: the trick at the gate comes back a day later). And the world does not
wait (the deadline): a list nobody carries is carried anyway.

## 8. NOT BUILT
- The line moves the towns' standing with HIM, never the two leaders' standing with each other: the web takes injected acts only for a
  boss's fall (BohemiaLeaders.bossFell). Asked of FACTIONS (the handoff): an injected act for a line ('the creditor took twenty-four': the
  pair's standing down, a feud more likely), so the web remembers what the line did.
- The work gang the web sends on the road (its debt_of_bodies party) is not yet the twelve of this line by name.

## 9. GATES ON THIS TREE
THE QUEST LINES 21/0 (Q2b every face draws, Q8 the five endings and the casting, Q9 on his phone: the Reds' own leader with his face,
Leon with his, the map's ring on the Blues). The ship commit names the rest.

[bb Battle Brothers' noble houses feud and make peace on their own; a contract's employer is somebody with a face and a seat.]
[analog horror: 'he says the food was good.']
