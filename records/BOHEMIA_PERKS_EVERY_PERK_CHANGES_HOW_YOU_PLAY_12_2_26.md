# BOHEMIA -- EVERY PERK CHANGES HOW YOU PLAY: CYBERPUNK 2.0'S PERK TREE, OURS AGAINST IT, AND THE LOOK FOR EACH OF OUR PEOPLES
# (PERKS, research lane, 12/2/26; VAMILY rule 509 (a) to (d), ask rows 839 and 840; RESEARCH ONLY: no game file changed)

PAOLO 12/2: 'how awesome Cyberpunk, after the most recent update, really impacts the game. Each perk impacts the game. A lot
of games, their perk points are just percentage increases... maybe even in the beginning Cyberpunk was kind of like that. But
after 2.5 or something... it's 2027, this game came out in 2020... do research on how their perk tree is and what we could
learn from it, and how we have our perk tree and the aesthetic of it for all of our peoples.' And: 'research the lessons
learned' (rule 509(d)).

THE REFERENCE RULE: Cyberpunk 2077 is named for THE PERK TREE ONLY here (rule 509(a); its vibe and running economy are rule
485's). Nothing of its fight, its first-person play, its art or its other systems is taken. The games CD Projekt studied are
THEIR references, never ours. Battle Brothers stays the floor and comes first (rule 499(h)): FIRST how Battle Brothers did it,
THEN we add to it.

THE TWO VOTE CARDS: perks-the-tree-12-2 (A / B / C) and perks-the-look-12-2 (X / Y / Z). Pictures:
records/target/perks_the_tree_12_2/the_tree.webp and the_look.webp (drawn by tools/bohemia_perks_the_tree_cards_12_2_26.js from
the audit bank, our perk icons, the fight's own sheets and the measured people colours). Draft bank (never in the game):
banks/BOHEMIA_PERKS_THE_TREE_12_2_26.json.

## 0. THE ANSWER, SHORT

1. Cyberpunk 2.0 threw out a tree of small percent bumps and rebuilt it around BIG perks that each give you a new thing to do,
   with small perks hanging under each big one that tune it, gated by the attribute number (4, 9, 15, 20). [IN FLIGHT, the web study of Cyberpunk 2.0 lands in the next commit: cp short]
2. OURS, MEASURED: of our 51 perks, 25 change what a man does (8 a new move, 17 change how he plays) and 26 are only a number.
   Row 2 is the worst: 1 of 8 does something. 4 of the 51 are offered on his phone and do NOTHING (STREET SCHOOL, NATURAL,
   SHAKES IT OFF, LIGHT ON HIS FEET).
3. OUR SCREEN: the level-up shows nine buttons from row 1. No tree, no rows, nothing that shows what comes next. Cyberpunk and
   Battle Brothers both show the whole tree.
4. WHERE OURS ALREADY BEATS A PERCENT: Battle Brothers' fifty were already better than Cyberpunk's old tree (8 buttons, and the
   weapon masteries each change a rule); ours added DECOY (his own perk, a cardboard cutout) and turned the dagger into PISTOL
   WORK (a third shot a turn). 47 of the 51 are read by the fight.
5. HIS DECISION, two cards: THE TREE (A Battle Brothers' seven rows with every perk given a job; B Cyberpunk's gates on our
   numbers; C A plus a short branch his people teach) and THE LOOK (X one company file; Y the same file in his people's colour;
   Z each people keeps its own kind of record).

[IN FLIGHT, the web study of Cyberpunk 2.0 lands in the next commit: cp sections]

## 4. BATTLE BROTHERS FIRST: HOW IT DID IT (rule 499(h), from our own library)

- 50 perks in 7 rows. One perk point a level to level 11 (10 points, 11 with Student), none after. Row 2 opens after 1 point is
  spent, row 3 after 2, and so on (records/target/bb/perks.json rules, from the wiki's Perks page). Every man of every
  background sees the same tree; backgrounds change stats and stars, never the perks.
- What a point buys is mixed: 8 perks unlock a new skill button (Adrenaline, Recover, Rotation, Rally, Taunt, Footwork,
  Indomitable; Decoy is ours), the weapon masteries each cut fatigue by a quarter AND change that weapon's rule (Dagger Mastery:
  stabs at 3 AP for an extra attack; Spear Mastery: the spearwall keeps holding; Polearm Mastery: 5 AP and no adjacent
  penalty), and the rest are numbers (Colossus +25% hitpoints, Fortified Mind +25% resolve, Student +20% XP).
- ITS SCREEN: the man on one side (body, gear, stats), a toggle on the other between the stash and the perk tree; the tree is a
  grid of seven rows of icons, the unreachable rows dark; a tooltip gives the words (UI SIX's record of 12/2, rule 508).
- What Paolo enjoys in it (records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md): stars decide what a man
  becomes; he boosts stamina, confidence and speed; 'certified killers only'; the Lone Wolf's fight is ONE MOVE done right.
  Perks matter to him as what a man CAN DO, which is Cyberpunk 2.0's point too.

## 5. THE REAL WORLD: A SKILL IS PERMISSION TO DO SOMETHING (realism first)

- A real qualification is a gate to an ACTION, not a percent. OSHA's forklift rule: only a trained and evaluated operator may
  drive one; the record names the operator, the training date, the evaluation date and who trained him; it is re-checked every
  three years and retrained after unsafe driving (OSHA 1910.178(l), its eTool and interpretations).
- The US Army's marksmanship badge has three grades (Marksman, Sharpshooter, Expert) set by hits out of 40 on the rifle (23,
  30, 36), and a BAR per weapon hangs from it: the badge says HOW GOOD, the bars say WHAT HE IS QUALIFIED ON. That is Battle
  Brothers' masteries in the real world, and it is the Remnants' look in Z.
- People who had nothing kept their records on walls: Depression-era travellers chalked about fifty signs on posts and fences
  (food here, danger, work), taught by mouth, meant to fade (NSA's National Cryptologic Museum). Atlas Obscura warns much of the
  'hobo code' chart lore traces to one writer, Leon Ray Livingston, so Z's Homeless marks are our own strokes in that way of
  marking, never a copied chart.
- THE LESSON FOR A PERK: in the real world, getting better at something mostly means you are ALLOWED or ABLE to do a new
  thing (drive the forklift, carry the man, stop the bleeding), and the record of it is kept by whoever gave it to you. A
  perk that is 'a new thing he can do, recorded by his people' is the realistic one; '+10%' is the game-y one.

## 6. OURS, MEASURED (main a1b6721dd)

THE DATA: records/target/bb/perks.json, 51 rows (Battle Brothers' 50 + DECOY, Paolo 11/3, rule 367); our names and one-line
skins in records/target/bb/perk_translation.json (draft, WORDS' voice); offered by engine/bohemia_roster.js perkChoices (every
row whose row number is at most the perks taken + 1); read by the fight in slices/BOHEMIA_FIGHT.html's fight-rules (checked by
gates/the_perks_are_live_gate.js, which proves each live perk against its own number in the fight).

THE TEST (Paolo's, from Cyberpunk): does taking it change what he DOES, or is it only a number? Three marks:
A NEW MOVE (a button he did not have), CHANGES HOW HE PLAYS (no button, but where he stands, what he carries or when he
strikes changes), ONLY A NUMBER (a bigger number, flat or conditional, and no choice of his changes).

THE COUNT: 8 a new move, 17 change how he plays, 26 only a number. 25 of 51 change what he does (49%).

| row | perks | change what he does |
|---|---|---|
| 1 | 9 | 5 |
| 2 | 8 | **1** |
| 3 | 9 | 5 |
| 4 | 12 | 5 |
| 5 | 5 | 4 |
| 6 | 4 | 3 |
| 7 | 4 | 2 |

THE FINDING THAT PROVES US WRONG: **4 of the 51 are offered on his phone and do nothing.** STREET SCHOOL (Student, +20% XP) and
NATURAL (Gifted, a max-roll level-up) are read nowhere in the game (the fight only draws their icons; engine/bohemia_roster.js
and the crew screen never read them); SHAKES IT OFF (Resilient) and LIGHT ON HIS FEET (Nimble) are held in the translation
('waiting on the formula') yet still offered by perkChoices. STREET SCHOOL is on the first screen of nine a new man sees (row 1;
measured on the demo, 390 x 844: READS YOU, LEAVES A MARK, BUILT LIKE A DOOR, ALLEY CAT, CARGO POCKETS, KNOWS THE BLOCK, FIRST
OUT THE DOOR, CATCH YOUR BREATH, STREET SCHOOL). A perk that does nothing is worse than a percent. Routed to CHARACTER 7.

THE SECOND FINDING: our screen hides the tree. After RAISE THEM, LEVEL UP shows the perks he may take NOW as nine buttons, two
to a row; the rows, the locked rows and what the next point opens are not on screen. Cyberpunk 2.0 and Battle Brothers both
show the whole tree so a point is a plan.

EVERY PERK (the bank holds the same with a draft fix for each of the 26):

| row | ours (Battle Brothers') | mark | why | the fight reads it | the fix, if it is only a number (draft) |
|---|---|---|---|---|---|
| 1 | FIRST OUT THE DOOR (Adrenaline) | A NEW MOVE | a button: he goes first next round | yes |  |
| 1 | CARGO POCKETS (Bags and Belts) | CHANGES HOW HE PLAYS | he carries a second weapon and the bottles; the kit changes | yes |  |
| 1 | BUILT LIKE A DOOR (Colossus) | ONLY A NUMBER | +25% hitpoints | yes | ADD: he can carry a downed friend off the board (half speed) |
| 1 | LEAVES A MARK (Crippling Strikes) | ONLY A NUMBER | injures with a third less damage | yes | ADD: he picks the limb: a leg hit costs the man a tile of walk, an arm hit 10% to hit |
| 1 | READS YOU (Fast Adaptation) | ONLY A NUMBER | +10% to hit after each miss; nothing he chooses changes | yes | ADD: after a miss, the same attack on the same man costs 1 AP less |
| 1 | ALLEY CAT (Nine Lives) | CHANGES HOW HE PLAYS | he can take the risky step: the first killing hit leaves him standing | yes |  |
| 1 | KNOWS THE BLOCK (Pathfinder) | CHANGES HOW HE PLAYS | he takes the rubble and the yards the others go around | yes |  |
| 1 | CATCH YOUR BREATH (Recover) | A NEW MOVE | a button: a turn spent breathing for half his fatigue back | yes |  |
| 1 | STREET SCHOOL (Student) | ONLY A NUMBER | +20% XP; a free point at level 11 | **NO** | KEEP: growing, not fighting; but it must do what it says (today it does nothing) |
| 2 | THREADS THE NEEDLE (Bullseye) | ONLY A NUMBER | a blocked shot costs 50% not 75% | yes | FOLD: PISTOL WORK and RIFLE WORK |
| 2 | SLIPPERY (Dodge) | ONLY A NUMBER | 15% of initiative added to defense | yes | FOLD: SIDESTEP (footwork) |
| 2 | FINISHER (Executioner) | ONLY A NUMBER | +20% damage to the injured | yes | FOLD: LEAVES A MARK (crippling strikes) |
| 2 | NOTHING SCARES HIM (Fortified Mind) | ONLY A NUMBER | +25% resolve | yes | FOLD: ON ME (rally) |
| 2 | NATURAL (Gifted) | ONLY A NUMBER | one level-up at the top of every roll | **NO** | KEEP: growing, not fighting; but it must do what it says (today it does nothing) |
| 2 | QUICK HANDS (Quick Hands) | CHANGES HOW HE PLAYS | pistol then pipe in one turn: the swap is free once | yes |  |
| 2 | SHAKES IT OFF (Resilient) | ONLY A NUMBER | bad effects last one turn | **NO** | ADD: once a fight, his first AP shakes off one bad effect right now |
| 2 | HARD HEAD (Steel Brow) | ONLY A NUMBER | no extra damage to the head | yes | FOLD: BUILT LIKE A DOOR (colossus) |
| 3 | SEES IT COMING (Anticipation) | ONLY A NUMBER | more ranged defense the farther the shooter | yes | ADD: hit the deck: once a round, when a shooter aims from 3 or more tiles, he drops flat (the shot is harder, he loses 2 AP next turn) |
| 3 | PILE ON (Backstabber) | CHANGES HOW HE PLAYS | the company gangs up: every friend on his man counts double | yes |  |
| 3 | CARRIES THE WEIGHT (Brawny) | ONLY A NUMBER | armour costs 30% less fatigue and initiative | yes | FOLD: PLATED (battle forged) |
| 3 | DECOY (Decoy) | A NEW MOVE | a button: the cardboard cutout draws the fire (ours, Paolo 11/3) | yes |  |
| 3 | ON ME (Rally the Troops) | A NEW MOVE | a button: a shout that pulls the runners back | yes |  |
| 3 | NO QUIT (Relentless) | ONLY A NUMBER | tiredness costs half the initiative | yes | FOLD: FIRST OUT THE DOOR (adrenaline) |
| 3 | SWAP OUT (Rotation) | A NEW MOVE | a button: trade places with a friend in trouble | yes |  |
| 3 | DOOR MAN (Shield Expert) | ONLY A NUMBER | +25% shield defense | yes | ADD: he holds the car door for the man behind him: that friend gets his shield against shots |
| 3 | COME AT ME (Taunt) | A NEW MOVE | a button: the man in front has to pick him | yes |  |
| 4 | AXE WORK (Axe Mastery) | ONLY A NUMBER | 25% less fatigue, shields split 50% faster | yes | ADD: a swing with all his AP splits a shield outright |
| 4 | BOW WORK (Bow Mastery) | ONLY A NUMBER | 25% less fatigue, one tile farther | yes | ADD: quiet: a bow kill does not wake the next man |
| 4 | CLEAVER WORK (Cleaver Mastery) | ONLY A NUMBER | 25% less fatigue, bleed 10 not 5 | yes | ADD: a cut man who walks bleeds double, so they hold still |
| 4 | RIFLE WORK (Crossbow and Firearms Mastery) | ONLY A NUMBER | +20% through armour, the shotgun reloads at 6 | yes | ADD: braced: a shot from cover he did not leave this turn reaches one tile farther |
| 4 | PISTOL WORK (Dagger Mastery) | CHANGES HOW HE PLAYS | the pistol fires at 3 AP: a third shot a turn | yes |  |
| 4 | CHAIN WORK (Flail Mastery) | CHANGES HOW HE PLAYS | the chain goes round the shield: he picks the shield man | yes |  |
| 4 | SLEDGE WORK (Hammer Mastery) | ONLY A NUMBER | 25% less fatigue, +33% to armour | yes | ADD: a sledge hit on a door or a fence breaks it and opens the way |
| 4 | PIPE WORK (Mace Mastery) | CHANGES HOW HE PLAYS | a knockout always stuns: a plan, not a roll | yes |  |
| 4 | POLE WORK (Polearm Mastery) | CHANGES HOW HE PLAYS | the pole hits up close and costs 5: he can stand in front | yes |  |
| 4 | SPEAR WORK (Spear Mastery) | CHANGES HOW HE PLAYS | the spear wall stays a wall after one gets through | yes |  |
| 4 | MACHETE WORK (Sword Mastery) | ONLY A NUMBER | 25% less fatigue, wide swings +10% | yes | ADD: when a swing at him misses, he cuts back for free |
| 4 | BOTTLE WORK (Throwing Mastery) | ONLY A NUMBER | +30% at two tiles, +20% at three | yes | ADD: a bottle can go on a tile, not just a man: the ground burns a turn |
| 5 | SIDESTEP (Footwork) | A NEW MOVE | a button: walk out of reach with no free hit | yes |  |
| 5 | LONE WOLF (Lone Wolf) | CHANGES HOW HE PLAYS | he stands apart on purpose: nobody within three houses | yes |  |
| 5 | GETS THERE FIRST (Overwhelm) | CHANGES HOW HE PLAYS | he hits the men who have not moved yet, first | yes |  |
| 5 | KEEPS YOU OUT (Reach Advantage) | ONLY A NUMBER | +5 melee defense a hit, up to +25 | yes | ADD: a two-hander hit shoves the man back a tile when there is room |
| 5 | BACK TO THE WALL (Underdog) | CHANGES HOW HE PLAYS | he can be the one in the middle | yes |  |
| 6 | PLATED (Battle Forged) | CHANGES HOW HE PLAYS | it decides what he wears: the heaviest plate | yes |  |
| 6 | SEES RED (Berserk) | CHANGES HOW HE PLAYS | kill first, then act again: the turn is planned around the kill | yes |  |
| 6 | HEADHUNTER (Head Hunter) | ONLY A NUMBER | after a head hit the next one is on the head too | yes | ADD: the dial's head zone opens wider for him: he calls the head |
| 6 | LIGHT ON HIS FEET (Nimble) | CHANGES HOW HE PLAYS | it decides what he wears: light kit or nothing | **NO** |  |
| 7 | ONE ON ONE (Duelist) | CHANGES HOW HE PLAYS | he drops the shield: a free other hand is the perk | yes |  |
| 7 | THE NAME THEY WHISPER (Fearsome) | ONLY A NUMBER | any blood he draws makes them check their nerve | yes | ADD: a shout (1 AP): every enemy within two tiles checks his nerve against this man |
| 7 | IMMOVABLE (Indomitable) | A NEW MOVE | a button: plant his feet, half damage until his turn | yes |  |
| 7 | BLOOD UP (Killing Frenzy) | ONLY A NUMBER | a kill: +25% damage for two turns | yes | FOLD: SEES RED (berserk) |

THE FIXES, COUNTED: 16 get a new thing to do (ADD), 8 fold as the small perk under a big one, Cyberpunk's way (FOLD), 2 are
about growing, not fighting, and stay, but must finally do what they say (KEEP). Every fix is an attempt (draft); TUNING owns
the numbers, COMBAT the rules, WORDS the words.

## 7. WHAT WE LEARN (for Bohemia, in order)

[IN FLIGHT, the web study of Cyberpunk 2.0 lands in the next commit: lessons]

## 8. THE LOOK

### 8a. How Cyberpunk's tree looks and reads

[IN FLIGHT, the web study of Cyberpunk 2.0 lands in the next commit: cp look]

### 8b. How ours should look, for each of our peoples

THE BAR: analog horror (an ordinary record from an institution that should not still be running, one thing wrong, never a
filter; laws/BOHEMIA_LAW_ANALOG_HORROR_FOR_EVERY_PIXEL_AND_EVERY_SOUND_9_20_26.md), COLOUR IS TERRITORY (a people's colour says
whose; the hexes are MEASURED off the wardrobe, BOHEMIA_FACTION_COLOURS), the runway law (the man in the frame is dressed;
the tree never covers him: rule 508's toggle keeps him in view), on a phone upright (390 x 844) and sideways, no scrolling.
'Our peoples' are the thirteen selectable gangs (engine/BOHEMIA_faction_graph.json). Backgrounds keep Battle Brothers' rule:
they change a man's stats and stars, not his perks (and not his tree's look); the look follows the PEOPLE a man is from.

THE THREE WAYS (card 2, perks-the-look-12-2):
- X, ONE COMPANY FILE FOR EVERYONE: a dead county skills form the company kept using (the old letterhead struck out, the
  company's name written over it); a perk taken is a rubber stamp; locked rows are empty boxes. The wrong detail: the office
  shut years ago and the stamps keep coming. One look to make.
- Y, THE SAME FILE IN HIS PEOPLE'S COLOUR: the same form; his people's measured colour is the ink, the band and its words (the
  Blues: blue ink, 'voted by the block', a PASSED stamp). Thirteen inks, one layout.
- Z, EACH PEOPLE KEEPS ITS OWN KIND OF RECORD: what that people would really keep. 13 looks to make, the most identity.

| people (measured colour) | who they are (faction graph) | their record in Z |
|---|---|---|
| Remnants #4d5339 | military and police survivors | a qualification board: a badge, a bar per weapon, ribbons, stencil |
| Church #f8d565 | the best crisis organization | a hymn board: black felt, white letters, a number per perk |
| Homeless #746d69 (drab) | the tunnels under the King Hobo | chalk marks on the tunnel wall, our own strokes |
| Network #369985 | the manufactured protection, the feed | an app, too clean, too calm; one line drawn twice |
| Mob #433f40 | the Strip: ownership, tribute, honour | a casino marker book: each perk a chip on the felt |
| Cartel #3f3d3f | organized predation | a debt ledger, black on black, a name crossed out per perk |
| Reds #63322a | the economic engine, compound interest | a passbook: a perk is a stamped deposit line |
| Blues #3860a3 | environmentalist, decides together | the co-op's minutes: a perk is a motion carried, hands counted |
| Anarchists #513a27 | anti-establishment, culturally huge | a photocopied flyer wall: a perk is a sticker slapped on |
| Trades #553e2a | the skilled-worker guild | a union card with punched holes, the journeyman's ladder |
| Caravans #6d5c42 | neutral outside trade | a road atlas: a perk is a stamp from a town on the route |
| Volunteers #7a756c (drab) | healthcare, education, food | a clipboard checklist with a first-aid card clipped on |
| Colorful #689c46 | community, the smallest | a jacket of sewn patches: a perk is a patch |

## 9. THE OPTIONS FOR HIS DECISION (shown on the cards, not as text)

CARD 1, perks-the-tree-12-2, THE TREE (records/target/perks_the_tree_12_2/the_tree.webp: NOW, Cyberpunk's shape, A, B, C):
- A, BATTLE BROTHERS' TREE, EVERY PERK DOES SOMETHING (leads: Battle Brothers first, rule 499(h), and the smallest change): keep
  the seven rows and the point a level; LEVEL UP shows the whole tree (the rows he cannot reach yet dark); each of the 26 that
  are only a number gets a job (16 ADD, 8 FOLD, 2 KEEP and finally work); the perk's card plays two seconds of it in the fight.
- B, CYBERPUNK'S GATES ON OUR NUMBERS: five branches tied to the numbers he raises at a level (MUSCLE hitpoints, NERVE resolve,
  HANDS melee, EYE ranged, QUICK initiative); a band opens when he has raised that number 2, 4, 6, 8 times; a big perk per band
  and a small one under it. The level-up's four raises become the road to the perks (it fits how he plays Battle Brothers: the
  stars decide what a man becomes). The biggest change: Battle Brothers' rows go.
- C, A, PLUS A BRANCH HIS PEOPLE TEACH: A's tree, and a short branch (2 or 3 perks) only his people have, earned by working for
  them (an attempt: a point for every 3 jobs for that people), not by level; each a new move grounded in who they are (the
  Church's LAY HANDS, the Homeless' THE DRAINS, the Mob's MAKE HIM AN OFFER; all 13 in the bank). Cyberpunk's Relic tree was
  earned through its story the same way.
CARD 2, perks-the-look-12-2, THE LOOK (records/target/perks_the_tree_12_2/the_look.webp): X, Y or Z above.
Defaults if he says nothing: A and Y (Battle Brothers first; one layout, his people's colour, the cheapest that still says
whose). Neither is built before his letter (rule 509(b)).

## 10. ROUTED (research only: the owners build, after his letters)

- CHARACTER 7 (the level-up, engine/bohemia_roster.js perkChoices / takePerk): the 4 offered perks that do nothing (STREET
  SCHOOL and NATURAL read nowhere; SHAKES IT OFF and LIGHT ON HIS FEET held yet offered). Either wire them or stop offering
  them. This is a bug, not a vote.
- UI SIX (the crew screen's LEVEL UP side, rule 508): whatever he picks, the tree is shown whole (rows, locked rows, what the
  next point opens), and a perk's card can play its clip; the man stays in view.
- COMBAT (the fight's rules) and TUNING (the numbers): the 16 ADD fixes in the bank, after A or C.
- WORDS: every name and line in the bank is an attempt.
- COOK THREE / DIRECTION: the X / Y / Z looks after his letter; the clip per perk is 2 seconds of the fight's own sheet.
- FACTIONS: C's thirteen branches, after his letter.

## 11. SOURCES

[IN FLIGHT, the web study of Cyberpunk 2.0 lands in the next commit: sources]
Real world: OSHA 1910.178(l) https://www.osha.gov/laws-regs/interlinking/standards/1910.178(l)/all and its eTool
https://www.osha.gov/etools/powered-industrial-trucks/training ; US marksmanship badges
https://en.wikipedia.org/wiki/Marksmanship_badges_(United_States) and https://www.military.com/join-armed-forces/army-weapons-qualification-course.html ;
hobo signs, NSA National Cryptologic Museum https://www.nsa.gov/History/National-Cryptologic-Museum/Exhibits-Artifacts/Exhibit-View/Article/2718897/hobo-communications-a-brief-history-of-hobos-and-their-signs/
and Atlas Obscura's caveat https://www.atlasobscura.com/articles/hobo-code (search excerpts; not fetched).
Ours: records/target/bb/perks.json, perk_translation.json, rules.json; engine/bohemia_roster.js; slices/BOHEMIA_ROSTER_SCREEN.html;
slices/BOHEMIA_FIGHT.html fight-rules; engine/BOHEMIA_faction_graph.json; BOHEMIA_FACTION_COLOURS in slices/BOHEMIA_CITY_WORLD.html;
records/BOHEMIA_UI_SIX_THE_BAG_AND_THE_MAN_12_2_26.md; records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md.

[bb Battle Brothers' fifty were already half verbs: 8 buttons and a rule per weapon mastery; ours keeps that floor and asks the
other half to earn a job]
[analog horror: the skills card is a dead county form the company kept using; the office shut years ago and the stamps keep coming]
