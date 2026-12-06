# THE STARS LEAD THE LEVEL-UP (PERKS SEVEN, 12/6/26; VAMILY rule 541(a)(b)(e))

His words (12/6): "I'm leveling up the 4 skills that I want for them... do you even have the code set up to where the amount of
stars next to a certain skill, you get more, right?... sometimes it can happen on a rare roll... but if there's someone with a
3-star on stamina or 2-star on melee... for the most part the skills with no stars go up by like 1 or 2, or not as much as if they
were starred... you have this completely broken."

Rule 556: this record is the research and the design, written before the build commit that cites it.

## 1. HOW BATTLE BROTHERS DOES IT (rule 499(h), first)

- Every recruit is born with talents: three of the eight attributes get one to three stars, 60% one star, 30% two, 10% three
  (the wiki's Talents page, rules.json experience.talent_star_odds; GROK_EXPERIENCE_LEVEL_UP_RULES 10/24 agrees). They are rolled
  ONCE, when the man is made, and never change. A few backgrounds are barred from some talents (the wiki names only one case; a
  player list names more, unverified: GROK_129, not built here).
- On each level up every attribute rolls its own range; a star raises the floor: one star +1 to the minimum, two stars +2, three
  stars +2 to the minimum and +1 to the maximum (rules.json experience.stat_gains_by_stars, bb_all/1926_Talents):
  HP, Fatigue, Resolve, Ranged Skill, Ranged Defense 2-4 / 3-4 / 4 / 4-5; Melee Skill, Melee Defense 1-3 / 2-3 / 3 / 3-4;
  Initiative 3-5 / 4-5 / 5 / 5-6.
- The player sees the roll before he picks: the character screen shows each attribute's stars and, on a level up, the amount
  each one rolled beside it; he picks three (we pick four, TUNING 10/25).
- The community's reading of it (Steam forum, a build guide, both cited by search 12/6): "each talent star increases the average
  gain of that attribute by 0.5 points per level up... every talent star is equivalent to an additional 5 points in that
  attribute by the time you hit level 11"; the odds of the top roll grow with the stars.
- WHY IT CAN LOOK BROKEN EVEN WHEN IT IS NOT (the finding that proves the coordinator's on-paper reading half right): each stat
  has its own range, so a no-star Initiative (+3 to 5, middle 4) out-rolls a three-star Melee Skill (+3 to 4, middle 3.5); and a
  no-star roll ties a starred one on a single level about a third of the time. Battle Brothers players learn this by staring at the
  screen; a player who does not know the table reads it as random.

## 2. THE REAL WORLD

Talent is a raised floor, not a ceiling: in training studies the gifted improve faster on average from the same practice, but a
single session's gain overlaps heavily with everyone else's. A star is a better average, not a guarantee. That is the table above.

## 3. MEASURED IN A REAL GAME (tools/bohemia_perks7_the_stars_in_play.js)

Every man came through the door a player uses, every level through the crew screen's own path, read off the glass:
- ORIGIN: the new-game door's once-a-game roll (BohemiaOriginStart.company, what BOH_START.picks() hands every screen), the crew
  door (engine/bohemia_crew_door.js), every origin with a door block.
- HIRED: the town's hall, each card's stars read off its own rows, a real tap on its Hire button.
- ROAD: a road event's man joining (BohemiaRoadEvents.apply({man}), the one path every 'a man joins' row takes).
- RELOAD: the tab closed, the link opened again on the same phone, the crew door again.
- Each level: the next level's XP the way a fight's recap brings it (afterFight), the LEVEL UP view read off the glass (each
  pick's data-stars and its rolled amount), four picks and RAISE THEM pressed.

First run (quick: three origins, two halls, three road men, one reload; 354 level-ups):

| stat | no star | 1 star | 2 stars | 3 stars | (table middles) |
|---|---|---|---|---|---|
| HP | 2.96 | 3.54 | 4.00 | - | 3 / 3.5 / 4 / 4.5 |
| Fatigue | 3.14 | 3.53 | 4.00 | 4.57 | 3 / 3.5 / 4 / 4.5 |
| Resolve | 2.92 | 3.56 | 4.00 | - | 3 / 3.5 / 4 / 4.5 |
| Initiative | 3.99 | 4.49 | 5.00 | 5.60 | 4 / 4.5 / 5 / 5.5 |
| Melee Skill | 1.99 | 2.53 | 3.00 | 3.53 | 2 / 2.5 / 3 / 3.5 |
| Ranged Skill | 2.89 | 3.53 | 4.00 | 4.34 | 3 / 3.5 / 4 / 4.5 |
| Melee Def | 1.93 | 2.56 | 3.00 | 3.43 | 2 / 2.5 / 3 / 3.5 |
| Ranged Def | 3.02 | 3.52 | 4.00 | 4.48 | 3 / 3.5 / 4 / 4.5 |

- The roll is Battle Brothers' own and the stars lead it: every stat's mean rises with its stars, on the table's middle.
- Shown equals rolled: 0 of 354 x 8 picks showed stars other than the ones his record rolled on; 0 rolls fell outside the column
  of the stars shown beside them.
- Origin men (19), hired men (11, card = kept = crew screen) and the reload (17 men, stars the same after) all hold.
- **THE BREAK: A MAN WHO JOINS ON THE ROAD HAS NO STARS AT ALL.** slices/bohemia_road_events.js manIn wrote `stars: {}` on his
  record, and the crew screen honours a record's stars, so a road man climbs like nobody, forever: every stat on the no-star
  column. That is exactly "the skills with no stars go up by like 1 or 2": a road man's melee is 1 to 3 every level, and it can
  never be anything else. Battle Brothers never makes a man without his three talents.

## 4. THE COOKED DESIGN

- AT THE ROOT (rule 495): the one place a man's talents are rolled is the engine's (engine/bohemia_roster.js talents(R): three of
  the eight at rules.json talent_star_odds; manOf, the crew's own men, now calls it instead of its inline copy). The road's door
  rolls his three with it the moment he joins, and they are kept on his record (bohemia.hired.v1) like a hire's: rolled once,
  his for life (rule 531(b): the stars never change).
- AN OLD GAME IS MENDED, ONCE: a road man already in a save with no stars gets his three on the next crew screen open
  (engine/bohemia_hire_lock.js repair(), the one place an old game is mended before the hired are read), rolled off his own id so
  the same game always gives the same three, and written back. Only the road's men: no other door ever made a starless man.
- THE GATE (rule 541(e)), gates/the_stars_lead_the_level_up_gate.js: (E) in the engine, many seeded level-ups through grant():
  every stat's mean on its column's middle and rising with the stars, every roll inside its column; one talent roll for every
  door (roster and origin start agree on the odds, always three stats); (G) the real pages, the tool above: hundreds of
  level-ups from every door, shown = rolled, none outside its shown column, every door's stars kept to the crew screen and
  through a reload, every man three starred stats. --plant: the road's old empty stars, a level-up that ignores the stars, a
  level-up screen that shows other stars: each turns a leg red.
- WHAT HE SEES (541(c)) is UI TEN's, on the crew screen this round: next to each pick its stars and its range in plain words
  ('MELEE +3 · 3 STARS: 3 TO 4'). The engine hands it: BohemiaRoster.rollRange(k, stars) gives the column's low and high, so the
  screen never keeps its own copy of the table.

## 5. NOT BUILT, SAID

- Background talent bars (Battle Brothers bars a few backgrounds from some talents): the wiki does not list them; the only list is
  a player's, unverified (GROK_129). Not built.
- The level-up's words (541(c)) are UI TEN's screen; routed with the engine's rollRange.

[bb Battle Brothers rolls a man's three talents once, when he is made, and every level reads them; a man with none does not exist]
[analog horror: the star is a stamp on his intake card, three ink rings from a county office that closed; the road man's card came
back blank because nobody was left to stamp it]
