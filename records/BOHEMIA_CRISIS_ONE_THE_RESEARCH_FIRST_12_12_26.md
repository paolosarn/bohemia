# CRISIS ONE: THE LATE-GAME CRISIS, THE RESEARCH FIRST (VAMILY rule 612; rules 556, 499(h), 510, 526, 599, 604)

Written before the first build commit and cited by it (rule 556(b)). Part (a) of rule 612: how Battle Brothers' three
late-game crises really work, from the library first. Part (b), the translation into our world, is section 6. The
cooked design, minute by minute, is section 7. The hand-off to the nation game is its own page:
records/BOHEMIA_CRISIS_ONE_THE_HANDOFF_TO_THE_NATION_GAME_12_12_26.md (design only, nothing built, rule 612(d)).

## 0. HIS WORDS (Paolo 12/12, VAMILY rule 612)
'I'm playing Battle Brothers right now and I'm pretty burnt out on it. I'm on day 250. I did two endgame crises and it
was just so much fun, but this is around the time I would feel like OK, the max benefits, before I enter Civilization
5 mode would be awesome. I know you're supposed to do research on that.' And: 'I know we don't have endgame crisis.'

Read plainly: (1) the crises were the most fun stretch of his late game; (2) after two of them, at day 250, he is
done with the company; (3) THAT is the moment he wants to carry what he built into the nation game; (4) we have
none. His day 250 with two crises ended is, to the letter, Battle Brothers' best ending (s2.8, 'Leaving a Legacy').

## 1. SOURCES (the library first, cited, never pasted)
- reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/: 1146_Late Game Crises; 1430_Noble Houses; 0541_Defeat Civil
  War, 0543_Defeat Greenskins, 0548_Defeat Undead (the ambitions and their status words); 1234_Make Nobles Aware;
  0390_Civilwar Intro, 0397_Civilwar Warnings, 0391_Civilwar Outro, 0394_Civilwar Town Conquered; 0914/0922/0920/0916
  Greenskins Intro/Warnings/Town Destroyed/Outro; 2060/2066/2062 Undead Intro/Warnings/Outro; the war's road events
  0384 Ambush, 0385 Conscription, 0389 Hungry Hamlet, 0392 Refugees, 0393 Savagery; the crisis contracts 1793 Siege
  Fortification, 0287 Break Greenskin Siege, 0554 Defend Settlement Greenskins, 0814 Free Greenskin Prisoners, 0432
  Confront Warlord, 1705 Root Out Undead, 1089 Intercept Raiding Parties; the situations 0234 Besieged, 0437
  Conquered, 1626 Raided, 1242 Marauding Greenskins; 1692 Retirement; 0053 Ambitions; 1679 Renown.
- Grok, on main: GROK_16_LATE_TROUBLE (the first skins), GROK_124_UNDERBELLY_CRISIS, GROK_125_CRISIS_ROSTER (a player
  post's thresholds, marked as a post), GROK_LATE_GAME_CRISIS_LIST and ASKS 62/79/94 (duplicates of the wiki page),
  GROK_09_ORC_GOBLIN_SKINS and GROK_02_ROSTER_TRANSLATION (the skins), GROK_OWN_TRANSFER_FROM_BOHEMIA_TO_NATION_GAME and
  GROK_ASK_48_BOHEMIA_PROFILE_SETS_NATION (for the hand-off page). No new Grok page on crises landed this round.
- The web, light (rule 510(m)): the developer's blog #92 'Late Game Crises' and the RPG Codex thread were found by a
  search but their hosts are refused from this box (battlebrothersgame.com, moddb.com, rpgcodex.net, reddit.com); what
  the search snippets and reviews say is quoted as snippets, nothing more. The modders' 'Legends' changelog lowered
  the start threshold to 110 strength 'to make it more achievable for single characters' (a mod, not the game).

## 2. BATTLE BROTHERS' CRISES, HOW THEY REALLY WORK

### 2.1 Choosing and the clock
- At the new-campaign screen the player picks the first crisis or leaves it random (1146).
- 'Foretold around the 50th to 70th day of the campaign and start around the 80th - 100th day. There is no renown
  requirement for a crisis to start, but a certain amount of days need to have passed in your campaign, as well a
  minimum roster (determined by average level and number of men).' (1146, citing a Steam thread)
- A player post (via Grok 125, NOT the wiki): the warning tries on a random day 50 to 60, +5 on beginner, +5 on
  ironman; the warning needs a party strength of 160 and the start 180; the crisis never starts unless the company
  has had more than 6 men at some point. We use these as Battle Brothers' shape (a day floor AND a strength floor),
  never as wiki numbers.
- The developer's intent, from the search snippets: 'A late game crisis only really kicks in after some time into
  your campaign, allowing you to build up your company to a respectable level first'; a reviewer: 'their point is
  to shake up the landscape a bit while providing the player an increase in challenge.'

### 2.2 The warning (the rumours)
- Each crisis has a WARNINGS event: 'You hear one rumor about the upcoming ...'. It fires only out in the wild (5 or
  more tiles from a settlement), score 80, cooldown 3 days, so it comes back as several rumours over the 20 days
  (0397, 0922, 2066). No popup, no banner: men on the road talking.
- The INTRO fires about 20 days after the first warning, at the top of the event table (score 6000): the noble war's
  'a minstrel announces that the war of the noble houses has begun' near an allied town (0390); the greenskins'
  'goblins and orcs start working together' (0914); the undead's at NIGHT ONLY, a nightmare in camp, a man shaking
  the captain awake: refugees say the dead are rising (2060).

### 2.3 The three (plus the Holy War, a fourth from a DLC, not in his three)
WAR OF THE NOBLE HOUSES (1146, 1430, 1793, 0394)
- The houses declare war on each other and take rival settlements, which become CONQUERED (+10% buying prices, -10%
  selling, -10% food, -40% items) and change their house: 'The board has changed.' Nothing is destroyed. Sea routes
  between houses are cut. 'The war will finish with or without you.'
- Taking one side makes the other side hostile: 'while opening up opportunity to kill and pillage, locks you out of a
  significant portion of the map.' After it ends every relation below 30 is set back to 30 (0391).
- Contracts: TAKE PART IN THE GREAT BATTLE (a big set-piece fight beside your house's army); RAID enemy caravans and
  settlements; BESIEGE a fort (1793: assault the castle or hold the siege; 25% a secret way in to kill their commander
  surrounded; the town is BESIEGED during and CONQUERED for 3 days after); RELIEVE a besieged town.
- The road events (morbid on purpose, the reason it feels like a war): peasants about to ambush soldiers (help them
  or warn the soldiers), soldiers conscripting the locals, a hungry hamlet begging for your food, refugees, an
  execution in a hamlet (0384, 0385, 0389, 0392, 0393).
- The wiki calls it 'the suggested first crisis since it'll give your company more time to build up'.
GREENSKIN INVASION (1146, 0287, 0554, 0814, 0432, 0920)
- Orcs and goblins unite; new camps spawn and send raiding parties that besiege cities (siege engine camps). With
  permanent destruction on, a town can be burned to ruins forever; off, it gets RAIDED (-50% items, -50% recruits)
  or MARAUDING (-25%/-25%).
- Contracts: free prisoners from a battle site (a chain of chances: an empty camp, a pursuit, an ambush), BREAK A
  SIEGE (2 to 3 raiding parties and 1 to 2 siege engine camps), CONFRONT THE WARLORD ('destroy any greenskin parties
  and camps to lure out their warlord'), DEFEND A SETTLEMENT (up to three parties; burned outskirts cut your pay).
- 'How do you win? Kill them all. Cities surrounded by ruins are good indicators of nearby Greenskin Cities.'
UNDEAD SCOURGE (1146, 1705, 2060, 2062)
- 'An Ancient Evil gets awakened'; plenty of new undead locations, all of them send more raiders, mixed parties; dead
  humans may rise again as wiedergangers; the undead can take a settlement and make it their base, destroying it.
- Contracts: ROOT OUT (destroy the two closest locations, revealed), reclaim the artifact, kill the dead besieging a
  town, defend a town.

### 2.4 How long, and the progress
- 'A crisis can take from 30 to 100 days to finish although its possible to drag it even longer.' (1146)
- 'By destroying their raiding parties and bases you assist in the effort'; the ambition: 'Every army destroyed, and
  every contract fulfilled, will bring you closer.' (0541, 0543, 0548) The war also moves without him.
- The status is shown as words, never a number: the noble war 'Just started', 'Raging', 'Dragging On', 'Almost Over';
  the invasions 'Losing', 'Undecided', 'Winning Slightly', 'Winning' (the ambitions' panels).
- The ambition to end it (Defeat Civil War / Greenskins / Undead) needs 'Make Nobles Aware' done and 1,500 renown,
  pays 100 renown, and is not needed to finish the crisis (1146).

### 2.5 How it ends
- An OUTRO event at the top of the table (score 6000): 'The war has ended. You can choose to retire or continue':
  'The company needs their commander!' or 'It's time to retire from mercenary life. (End Campaign)' (0391, 0916). The
  undead one is a night dream with three answers, each ending on the same choice (2062).
- Continue, and after at least 50 days of peace the next crisis can start within 100 days; 'The same crisis will
  never happen twice in a row.' (1146)

### 2.6 What it pays
- Crisis contracts are the top tier of work (noble contracts, after Make Nobles Aware); the war's loot (knights'
  gear); renown; the ambition's 100 renown; and the ENDING: Retirement (1692) has five endings and the two good ones
  need crises: 'Leaving a Mark' (one crisis ended) and 'Leaving a Legacy' (renown 6,000 or more and two crises
  ended); only in those two 'the company carries on after the captain has left' and the men 'have a promising
  future'. The score is multiplied by 1.25 for every crisis ended.

### 2.7 Why players love them around day 150 to 250 (what the sources show, and what follows from it)
1. THE SANDBOX FINALLY PUSHES BACK. By day 80 to 100 a good company has stopped losing; the crisis arrives as the
   company peaks (the developer's 'build up first'; a reviewer's 'shake up the landscape... an increase in
   challenge'). It is the answer to the stale late game (his own Bohemia note 11/3, rule 351(d): 'day 20 with ten
   beat-up characters... I reached the ceiling').
2. THE MAP CHANGES WHERE HE CAN SEE IT: towns change colours, burn, get besieged; new camps; refugees on the roads.
3. A GOAL WITH A METER, the first time the sandbox has one, read as words ('Raging', 'Almost Over').
4. THE BIGGEST FIGHTS: the great battle beside an army, the siege, the warlord lured out.
5. A REAL CHOICE WITH A COST: a side, and half the map turns on you.
6. THE BEST PAY AND THE BEST LOOT.
7. CLOSURE IN A SANDBOX: an ending he earned, and the choice to stop or go on. A forum complaint names the cost:
   crises leave little time for hunting named gear (keep the legendary places open through it).
8. A veteran's note in a review: the top veterans carry a company into the crises; players rotate weak men out for
   the first one. The crisis is where the company he built is tested.

### 2.8 His day 250, measured against it
Two crises ended by day 250 is Battle Brothers' own arithmetic: the first at about day 80 to 100 lasting 30 to 100
days, 50 or more days of peace, the second inside the next 100. 'Leaving a Legacy' is exactly his state. The game's
own answer at that moment is the outro's 'retire or continue'. OURS: the same moment is the DOOR TO THE NATION GAME
(the hand-off page).

## 3. MEASURED AGAINST OUR REPO (what we had before this round)
- NO CRISIS EXISTED. `engine/bohemia_acts.js` crisis(day) / crisisStarted() unlocked the three-acts flip (rule 85) and its own
  comment says nothing calls it; rule 510 made the flip dead with the one act. `records/target/bb/war.json` +
  `engine/bohemia_war.js` hold Battle Brothers' war RULES (a war takes towns, it never burns them; siding makes the other side
  hostile), but nothing ever STARTED or ENDED a war: the canon's hostilities (Cartel and Remnants, 'permanent-war') are on from
  day one and stay on. A war that is always on is weather, not an event. That is the finding that proves us wrong: Battle
  Brothers' houses are at PEACE until the crisis, which is exactly why the crisis lands.
- OUR STRENGTH IS BATTLE BROTHERS' FORMULA (`records/target/bb/party_math.json` roster_strength: 10 a man + 2 a level past one,
  the best 12; `BohemiaJobKinds.strength()`), so its floors carry over as numbers: 160 to warn is about nine men at level 5,
  180 to start about ten at level 5.
- OUR COMPANY'S CURVE (`tools/bohemia_world_most_jobs_fit.js`, the wiki's experience table): day 20 six men at level 3 (84),
  day 50 nine at level 5 (162), day 90 twelve at level 8 (288). His own Bohemia note (11/3, rule 351): 'day 20 with ten beat-up
  characters... I reached the ceiling', about 140. So a strong company meets the strength floor by day 25 to 55, and the DAY
  floor (50 to 60) decides when it comes, the same as Battle Brothers for a good player. His own words agree (Grok 124 and the
  list: 'the first endgame crisis is around day 100', 'a 50 to 100 day ramp'; rule 85: 'around day 80 to 100').
- THE BOARD has no late-game work: the biggest jobs are 3 stars and the same kinds from day 20 on.
- THE MAP never changes owner: the fourteen seats are their houses' forever; nothing draws a siege or a taken town.

## 4. WHAT MADE THE BAD VERSIONS BAD (so ours avoids them)
- A crisis that is a number on a panel (players' complaint about mods that add 'threat meters'): Battle Brothers shows WORDS
  and the MAP, never the number. Ours: the four words from a mouth, and towns that visibly change.
- A crisis that is only harder enemies: no. Battle Brothers' is new WORK (contracts), a CHOICE (a side) and a CHANGED MAP.
- A crisis that cannot end without you (a grind): Battle Brothers' war ends on its own. Ours too (about 100 days untouched).
- A crisis that eats the loot hunt (the forum complaint): ours leaves the legendary places and the bosses open throughout.

## 5. THE TRANSLATION (part (b)): OUR THREE, IN OUR SKINS
| Battle Brothers | Ours (draft name) | Who | What it does to the map | The last fight |
|---|---|---|---|---|
| War of the Noble Houses (first) | THE DAM WAR | the two strongest houses that are not neutral, lined up: every other house behind the leader it likes better, or the nearer one; the Caravans, Volunteers and Trades stay out | sieges (3 days) and towns that change flags (JUST TAKEN); burns nothing | THE LAST FIGHT FOR THE DAM, at his side's leader's seat |
| Greenskin Invasion | THE MINES EMPTY | the HEAVIES (men in exo-suits from the mines: its orcs' lesson, they walk through your line) and the KIDS (bikes, slings, nets: its goblins' lesson) | sieges and RAIDED towns (half the shelf, half the men) | KILL THE FOREMAN (its warlord, lured out) |
| Undead Scourge | THE OLD ORDER WAKES | THE OLD ORDER (a dead security company's units walking their beat) and THE MECHANIC (the man who keeps the machines getting up: kill him first); the chipped dead get up (GROK_02's LOCKED skin) | sieges and RAIDED towns | PULL THE PLUG at the server farm (its artifact) |
- WHY THE DAM: the canon's valley has the dam at its corner (laws/BOHEMIA_ADDENDUM_VEGAS_GEOGRAPHY_7_4_26.md) and batteries are
  the money (9/4): whoever holds the line to the dam charges every battery, so the war is over the mint. Real: Lebanon's
  militias over the ports, Somalia's clans over the airstrips and the aid, a valley where everyone had to pick a side.
- MORBID REALISTIC (526), never gore, never a lecture: the war's road (Battle Brothers' five war events, in crises.json
  road_events, met on the road only while the war is live, through the road's own mouth card): boys pulled out of a block to carry rifles, a block boss with empty hands up, families
  on the freeway shoulder with batteries sewn into their coats, three men against a gas station wall for 'hoarding' (one still
  holding his receipt), locals with pipes waiting for a patrol. The towns' cards: 'New flags on the poles.'
- NEVER Battle Brothers' names on his screen; the bb fields are for the machine (the gate reads every word).

## 6. HOW IT RUNS (the numbers are party_math.json crisis, TUNING's; the kinds and words crises.json, a modder's)
- WARNED on day 50 to 60 (+5 on NEW HERE), only if the company is at 160 strength and has had more than 6 men; the rumours every
  3 days from his best man ('Heard on the road: ...'), for 20 days; it STARTS when the company is at 180.
- LIVE: the meter starts at 100; the world's own fighting takes 1 a day; every crisis job he keeps takes 5, every crisis band he
  beats 2 (the invasions). A siege every 4 to 7 days (2 at once at most), 3 days to break it or the town turns (war) or is
  raided (invasions). The four words as the meter falls (75, 45, 20). At 20 the LAST FIGHT is posted.
- ENDS: the last fight won (at his hand, his side the winner) or the meter at 0 (the world's doing, the side with more towns).
  Measured (the gate, 40 campaigns): worked like he plays, 30 days; untouched, 100. The next crisis 50 to 100 days later, never
  the same kind twice: two over by day 250 in 39 of 40 campaigns, his own day 250.
- HIS SIDE: the first war job he takes picks it; every town of the other side hears 'attacking them' and 'offensive action'
  (relations.json, -50: Hostile from the start bar). The war's jobs are only his side's after that.

## 7. THE COOKED DESIGN: WHAT HE SEES, HEARS AND DOES, MINUTE BY MINUTE
- DAY 50 OR SO, on the road: his best man's face on the glass, tag ON THE ROAD: 'Heard on the road: a lady selling cells by the
  road: they're buying up every battery in the valley, mijo. Somebody is getting ready.' The same line on the phone's FEED. Every
  three days another. Nothing else changes. Dread, not a banner.
- DAY 70 TO 80, the start: IT STARTED. 'The Remnants and the Cartel are at war for the dam.' Then WHO IS WITH WHO: 'On one side
  the Remnants, the Mob, the Network, the Reds and the Blues. On the other the Cartel, the Church, the Anarchists, the Homeless
  and the Colorful. The rest are staying out of it. Work for one and the other shoots on sight.'
- THE MAP: within days a town has the attackers' camp round its walls (tarps, fires, their flag) and the plate UNDER SIEGE. Its
  board: 'Break the siege' asks first. Walk in and the stall says food costs double, the bar says half the men are on the wall
  (Battle Brothers' Besieged: +25% buying, +100% food, -50% men). Leave it three days and the plate reads TAKEN BY THE CARTEL, a
  new flag flies over it, and his man says 'the Church town belongs to the Cartel now. The board has changed.'
- THE CHOICE: the first war job picks his side, and the other line's towns turn on him. Real cost, real map lost.
- THE WORDS as it goes: IT JUST STARTED, RAGING, DRAGGING ON, ALMOST OVER, from his man's mouth when they change.
- THE LAST FIGHT: 'Both sides are pulling every man they have to the Remnants town. This is the fight that ends it.' The board
  there posts THE LAST FIGHT FOR THE DAM, 3 stars, the top pay. Win it: 'It's over. The dam belongs to the Remnants now, and
  everybody knows who won it for them.' Then: 'We came through a war, boss. People will tell it for years. The next bad thing
  is already on its way, it always is.'
- THE SECOND: 50 to 100 days of peace, then the rumours again, and this time it is the mines or the Old Order.
- WHERE HE SEES IT WITHOUT 70 DAYS: SETTINGS (the gear), THE LATE GAME: START THE CRISIS NOW (TEST). On any new game.

## 8. ROUTED
- WORDS: every line in crises.json is draft:true, his pass.
- TUNING: party_math.json crisis, every row with its source and why.
- JOBS: the crisis's offers ride the board's loader (bohemia_board_shelf.js withMore) like the leaders' rows; their kinds are
  the map's own legs kinds (ambush, siege, bounty) with the crisis's enemy on each fight.
- WORLD: the war's armies as moving bands on the map (a siege camp is drawn now; bands walking between seats are the next round).
- DIRECTION: the siege camp, the taker's flag, the raid's smoke are drawn in the map's own pixel kit; the analog horror line:
  the dam's hum on the radio stops for a night; a town's flag changed while nobody watched.
- THE NATION HAND-OFF: records/BOHEMIA_CRISIS_ONE_THE_HANDOFF_TO_THE_NATION_GAME_12_12_26.md (design only).
