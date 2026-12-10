# PERKS TEN: ONE MORE PERK POINT FOR EVERYONE, AND ONE MORE FOR HIM FROM A MAIN QUEST -- THE RESEARCH AND THE DESIGN (12/10/26)

VAMILY rule 601 (Paolo 12/9: "I think everyone should get one more perk point. And then maybe at some point, the first
character you start off with, maybe the main character, they can get one perk point through a main quest or something").
Rule 556: research and design first, this page is written and committed before the first build commit, which cites it.
Rules read with it: 22 (data a modder edits), 495 (no duct tape: one thing, one place), 499(h) (Battle Brothers first, then
we add), 526 (morbid realistic), 531(f) (the man who punches a perk out, his line), 541 and 577 (the level-up), 555 (a main
quest is hand-made, tracked, cooked first), 565 (wow him, nothing claimed that is not seen), 569 (no dev text).

## 1. WHAT WE HAVE (measured on main 4f0fb5b98)

- records/target/bb/rules.json experience.per_level.value.perk_points = 1, one point a level from 2 to 11: TEN in all,
  Battle Brothers' own (bb_all/1165_Level and Experience: "With each level your brothers gain they receive a perk point").
- experience.veteran_level_rules.value = { perk_point: false, max_per_stat: 1, stats: 4, max_level: 33 }: past 11 a level
  gives +1 on four stats and NO perk point (the wiki: "there is NO perk point awarded").
- The one extra point today: STREET SCHOOL (Battle Brothers' Student), a point back at 11 (engine/bohemia_roster.js levelUp).
- The perk tree has SEVEN rows (perks.json tiers 1-7); row n opens after n-1 points spent (perkChoices). Ten points spend
  six to open row 7 and leave four for it and the rows below.
- The count "a point a level to 11" is written in four places, not one: engine/bohemia_roster.js levelUp and punchOut's
  first save ((min(lv, 11) - 1) x 1), engine/bohemia_origin_start.js rollMan (the same), slices/BOHEMIA_ROSTER_SCREEN.html
  startLevel (the same). The fight's fallback for a man handed no perks (slices/BOHEMIA_FIGHT.html makeUnit) counts
  (lv - 1), which is ten at 11 and wrong past it.
- THE MAIN QUEST ENGINE (engine/bohemia_quest_lines.js) has no effect that touches a man. THE CUT MAN (rule 531(f)) is
  COOKED, NOT BUILT (records/BOHEMIA_QUEST_LINES_TWO_THE_CUT_MAN_COOKED_12_6_26.md: "Nothing of this line is built this
  round"). The one live main quest is THE SAUSAGE MAKER (records/target/BOHEMIA_QUEST_LINES.json).

## 2. BATTLE BROTHERS FIRST (rule 499(h))

- Battle Brothers: ten points, levels 2 to 11. Veterans (12 to 33): +1 on three stats, no perk. The only way past ten is
  Student (a point back at 11) and Gifted (a free level-up's stats, not a point). No quest, event or ambition ever gives a
  brother a perk point.
- What its own players do about it: the long-running "Veteran Perks" mods. One Nexus mod gives a bonus perk at veteran
  levels 14, 17, 20 and on, with an optional file for one every 5 veteran levels; the itch.io Veteran Perks Mod went from
  perks at 20/30/40 (v1.0) to one every 5 veteran levels (v1.1, "recommended difficulty: ironman + expert"); Nexus 677 lets
  the player pick the interval. (nexusmods.com/battlebrothers/mods/672 and /677, zeros-90.itch.io/veteran-perks-mod; search
  excerpts, the pages themselves not opened from this box.) THE LESSON: the players who love the game most wanted the
  veteran levels to mean something more than +1s, and every one of them put the extra perk ON A VETERAN LEVEL, never on a
  fresh man. That is the coordinator's pick, exactly.
- WHY LEVEL 12, NOT LEVEL 2 OR A LEVEL IN THE MIDDLE: a point at level 2 would make every hire stronger the day he is hired
  (a level-3 recruit at the post would walk in with three points, not two) and would shift every origin's door, the posts'
  prices and TUNING's killer-company ceiling, which is measured at 11. A point at 12 changes nothing a player meets before a
  man is a veteran: the posts, the doors and the ceiling at 11 stay exactly as TUNING sized them. Level 12 costs 15,000 XP,
  Battle Brothers' hardest earned moment, the one its own fans reward. In a game where a struck-down man dies one time in
  five (rule 9/27), a man who lives to 12 has earned it.
- THE TREE: with eleven points a man can open row 7 (six spent) and still take five perks from the rows he likes, one more
  than before. Row 7 gets used more, as the coordinator asked.

## 3. THE MAIN CHARACTER'S POINT: HOW THE BEST GAMES GIVE ONE

- THE WITCHER 3's places of power: the first time Geralt draws from one he gains one ability point, and never again from
  that stone (game8, gamerguides' marker database, pcgamer). What makes it work: the point is tied to a PLACE and a MOMENT,
  it is given ONCE, and the game says so in the world, not in a menu. What makes it weak: 30 stones read as a checklist.
  Ours is one moment in a whole quest line, never a checklist.
- THE QUEST LIBRARY (rule 35): questbook/BOHEMIA_QUESTBOOK_110_THE_CANNIBAL_CAGE.md W9, "THE WORST THING THAT HAPPENED TO
  YOU BECOMES AN UPGRADE": in Kenshi the leg the cannibals took comes back as a prosthetic better than the one you lost.
  The TURN we borrow (never the story): the hero is made stronger by the worst thing he went through, and the game never
  calls it a reward. And questbook/BOHEMIA_QUESTBOOK_133_THE_TASTE_OF_DEATH.md W10 (the cut man's page): what a man carries
  is a door that stays open.
- WHAT MADE BAD VERSIONS BAD: a "+1 SKILL POINT!" banner over a quest's end screen; a point for fetching a thing; a reward
  that reads as the game patting you on the head for doing good. Rule 9/20 kills the banner; rule 526 kills the pat.

## 4. THE REAL FLOOR (morbid realistic, never gore)

- FEAR SETS A MEMORY DEEPER. James McGaugh's work on the amygdala (from the 1990s on): stress hormones at the time of an
  event make the memory of it stronger and longer-lasting; it is why people remember where they stood on the worst day of
  their lives. This is the same science the cut man stands on from the other side: Ribot's law (1882), a blow takes the
  newest thing first and the deepest goes last (the Cut Man's page). What the main character saw behind the stall is set as
  deep as a thing can be set.
- POST-TRAUMATIC GROWTH (Richard Tedeschi and Lawrence Calhoun, the Posttraumatic Growth Inventory, 1996): people who
  live through the worst things often report new strength afterwards, alongside the damage, never instead of it.
- KARL DENKE'S LEDGER (Muensterberg, 1924), the Sausage Maker's own floor: names and body weights, written neatly. The men
  who searched that house and read that book are real; they did the reading so the names were not lost.

## 5. THE DESIGN: WHAT HE SEES, HEARS AND DOES

### 5a. Everyone gets eleven (rule 601(b))
- DATA (TUNING's one table, rules.json experience.veteran_level_rules): value.perk_points_at = { "12": 1 } (a modder adds
  "20": 1 and veterans get a point at 20 too); Battle Brothers' own rule kept beside it as "bb".
- ONE COUNT, held equal: BohemiaRoster.pointsAt(level) (a point a level to 11, then the veteran table), and every first
  build of a man reads it: the crew screen's startLevel, punchOut's first save, the origin door's roll (its own copy, as
  MEN_FOR is held: the gate holds the copies equal at every level 1 to 33), and the fight's fallback (the same).
- IN PLAY: his man reaches 12 after a fight. The level-up shows his four +1s and, like at every level from 2 to 11, the
  crew screen says 1 POINT TO SPEND and the tree lights the perks he can take. Nothing new on screen, nothing to explain
  (rule 569): it is a perk point like the other ten.

### 5b. The main character gets one more, from a main quest (rule 601(c))
- WHERE: THE CUT MAN is not built, so the grant goes in the nearest live main-quest step that fits (the coordinator's
  brief): THE SAUSAGE MAKER, right after BEHIND WENDELL'S STALL, the moment every road but one passes through (the
  partner road, selling the boy, never looks behind the stall; that man does not get it, and nothing says why).
- THE BEAT, hand-made, said by a face (the best man, who went in first), never a pop-up:
    BEHIND WENDELL'S STALL, the best man, after he picks what to do with the notebook:
    "You stood in there and read every row, boss. Name, kilos, the day. Thirty-one of them, down to the kid. Your hands
     didn't shake. Mine still are."
      "Somebody has to remember them."  -> "Then it's you now. All thirty-one. That shit doesn't wash off."
         story: You read every row in Wendell's notebook, down to Teo. You will remember all thirty-one. You came out
         of that cold room a harder man.
      "Don't tell the others."          -> "I won't. They'll see it on you anyway."
         story: You read every row in Wendell's notebook, down to Teo, and told your best man to keep it quiet. You
         came out of that cold room a harder man.
  Both answers give the point; the card under the best man's face carries one chip, +1 PERK POINT, like every chip a
  choice carries (+30 BATTERIES, +1 MAN). The story so far on the phone keeps the sentence.
- THE MECHANISM: one new effect a line can carry, { "perk_point": "you" } (a modder's line can give one too). The engine
  hands it to the map; the map hands it to BohemiaRoster.grantPoint(source), the one door: the main character only, the
  number he can ever get this way is rules.json experience.main_quest_perk_points (1), the same source never twice; the
  point lands on his saved record (bohemia.climb.v1, made if the crew screen never saved him, as the punch does) and in
  the book of what was given (bohemia.perks.extra.v1), which NEW GAME forgets and every first build of him reads.
- IN PLAY: the card goes, he opens CREW, YOU has 1 POINT TO SPEND, his tree lights. A hire at the same level has one
  fewer. A reload changes nothing; the same beat played twice gives nothing twice.
- THE CUT MAN, WHEN IT IS BUILT: its natural home for the point is Ike himself ("Forty years in the corner, I learned
  exactly where"): the cut man shows the main character where to hit a man. When QUEST LINES builds the line, the point
  moves to Ike's beat and the cold room keeps its words without the chip; the cap of one makes stacking impossible either
  way. Written into handoffs/QUEST_LINES.md.

## 6. THE GATE (to build with it)
ONE MORE PERK POINT: (1) a man reaching 12 gets an eleventh point, through grant() and on the crew screen; (2) pointsAt is
one count: roster, origin door, crew screen and fight agree at every level 1 to 33; (3) the main character after the beat
has one more point than a hire at the same level; (4) given once: the beat replayed, the effect fired twice, another
source, a hire as the target: no second point; (5) it survives a reload (the climb and the book), NEW GAME forgets it;
(6) the beat in the live file validates and every choice still walks (R14); (7) no dev text on the card or the crew screen.

[bb Battle Brothers gives ten and its own players mod in a veteran's eleventh; ours is built in at 12, and the main
character's twelfth is a cold room on the stew row]
[analog horror: thirty-one rows in the same neat hand; he can say them all in order now, and he never tried to learn them]
