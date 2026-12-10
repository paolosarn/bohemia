# PERKS TEN: ONE MORE PERK POINT FOR EVERYONE, AND ONE FOR HIM FROM THE COLD ROOM -- BUILT AND PLAYED (12/10/26)

VAMILY rule 601 (Paolo 12/9: "I think everyone should get one more perk point. And then maybe at some point, the first
character you start off with, maybe the main character, they can get one perk point through a main quest or something").
Research and design first (rule 556): records/BOHEMIA_PERKS_TEN_ONE_MORE_PERK_POINT_RESEARCH_12_10_26.md (committed b16bd11d8,
before this build). BUILD 12/10a - ONE MORE PERK POINT FOR EVERYONE, AND ONE FOR YOU. No VOTE card (numbers and story, not a look).

## 1. WHAT HE GETS, IN PLAIN WORDS
- Every man now has ELEVEN perk points over his career, not ten. The extra one comes at level 12, the first veteran level.
  A fresh hire is exactly as strong as before; only a man kept alive to 12 gets it.
- The main character can get ONE more, twelve in all, from the Sausage Maker main quest: after the cold room behind
  Wendell's stall, his best man tells him what reading that notebook did to him. Given once, never again, kept through
  a reload, forgotten by NEW GAME.

## 2. WHAT WAS BUILT, AND WHERE (rule 495: each in its owning place)
- THE ONE TABLE (records/target/bb/rules.json): experience.veteran_level_rules.value.perk_points_at = { "12": 1 } (Battle
  Brothers' own rule kept beside it as "bb"); experience.main_quest_perk_points = 1 (new row). perks.json's two Battle
  Brothers numbers (perk_point_per_level, perk_points_at_veteran_level 10) are now marked as the wiki's, read by nothing.
- THE ONE COUNT (engine/bohemia_roster.js): pointsFor(level) (a point a level to 11, then the veteran table), pointsAt(level)
  (all of them). levelUp gives pointsFor; the crew screen's startLevel and the punch's first save read pointsAt. The origin
  door (engine/bohemia_origin_start.js pointsAt) and the fight's fallback (slices/BOHEMIA_FIGHT.html perkPointsAt, which
  counted (lv - 1): ten at 11 and one more every veteran level) keep copies, because the alpha and the fight load no roster;
  the gate holds all three equal at every level 1 to 33.
- THE BOOK AND THE GIFT (engine/bohemia_roster.js): bohemia.perks.extra.v1 { main: { source: { day, lv } } }; grantPoint(source)
  is the one door: the main character only, the same source never twice, never past main_quest_perk_points. The point lands
  on his saved climb (found by the chair's name, the company's main, the crew list's main); a man never saved gets it from
  the book at his first build (manOf, startLevel, the punch's first save: extraOf). loadXp(base): the climbing numbers alone.
- A ROOT FIX ON THE WAY (slices/BOHEMIA_ROSTER_SCREEN.html rolledIn): a door's man came in with points minus ALL his perks,
  gifts too; the Lone Wolf's three gifts would have eaten a book point. Now only the perks his points bought (spentOf).
- THE QUEST ENGINE (engine/bohemia_quest_lines.js): a new effect { "perk_point": "you" } -> intent { perk_point: { line,
  beat, to } }; validate() refuses it on anything but "you", outside a main quest, or on a choice with no reply.
- THE MAP SIDE (slices/bohemia_quest_lines_map.js): perform() hands the intent to BohemiaRoster.grantPoint and adds the chip
  +1 PERK POINT. MEASURED IN THE DEMO: the map page loads the roster engine only on a NEW GAME's first town, so a game
  opened by CONTINUE had none and the point had nowhere to go. Now, when a line in the file can give a point, the map asks
  for the engine itself (waiting on a script tag already asking) and its climbing numbers; a choice that gives a point waits
  for them, and the line's record is saved only once the point is in (a page closed between plays the beat again).
- ALSO MEASURED IN THE DEMO: a town visit shows three people's cards. On Ines's road Ines, Doris and the best man fill it,
  so the cold room waited for his next walk into the town. Now the person who just spoke, still talking on his own thread,
  is the same conversation, not a fourth person.
- THE BEAT (records/target/BOHEMIA_QUEST_LINES.json, THE SAUSAGE MAKER): BEHIND WENDELL'S STALL's two choices now lead to
  the_rows (they used to close the thread); the_rows, the best man, says: "You stood in there and read every row, boss.
  Name, kilos, the day. Thirty-one of them, down to the kid. Your hands didn't shake. Mine still are." Both answers give the
  point and close the thread: "Somebody has to remember them." -> "Then it's you now. All thirty-one. That shit doesn't
  wash off."; "Don't tell the others." -> "I won't. They'll see it on you anyway." The story so far keeps "You came out of
  that cold room a harder man." The schema documents the effect and a beat's "why" note.
- NEW GAME (slices/BOHEMIA_ALPHA_0_9.html, the demo re-cut): forgets bohemia.perks.extra.v1, and the punch's
  bohemia.perks.taken.v1, which it never forgot before.
- THE TUNING PAGE's veteran line said "the level where perk points stop"; it says where veteran levels begin and that the
  first gives a point (the page, its seed tool and bank).

## 3. ONE CHANGE FROM THE DESIGN, SAID
The design (research s5b) put +1 PERK POINT on a card under the best man's face. In the game a card with nothing to decide
is never shown (WORLD 9, rule 398(b), Paolo 11/4: "these little pop-up events are fucking with my fast speed vibe"): his
answer is a post on the phone's feed, under his name, ending "(+1 PERK POINT)". The moment itself is said on the card by
his face, with the two choices. Newest rule wins; the feed is right.

## 4. PLAYED IN HIS GAME (the demo, upright 390 x 844 and the cheap laptop 1366 x 768; gates/one_more_perk_point_gate.js)
Both sizes 13 of 13: the road by real taps on the cards (Wendell told no twice, four days, Ines, Doris, behind the stall);
the cold room in the same visit, Desi (his best man) with his face, two choices; a real tap; the phone's feed: "DESI: Then
it's you now. All thirty-one. That shit doesn't wash off. (+1 PERK POINT)"; the book holds one beat and refuses it again
and refuses another; CREW: YOU, level 2, 2 POINTS TO SPEND (his level gave 1), Desi at the same level 1, nine perks lit;
Desi taken to 11, his ten spent, then to 12: LEVEL 12: PICK 4 TO RAISE and 1 POINT TO SPEND, row 7 open; the game opened
again on the same phone: YOU still has it, the beat behind him, a second grant refused; nothing threw.
Pictures (records/target/perks10_one_more_point_12_10/):
- phone_portrait_2_the_cold_room.webp / laptop_2_the_cold_room.webp: the moment, Desi's face, the line, two choices
- phone_portrait_3_his_answer_on_the_phone.webp / laptop_3_...: his answer on the phone's feed, (+1 PERK POINT)
- phone_portrait_4_crew_you_one_more.webp / laptop_4_...: YOU, LEVEL 2, 2 POINTS TO SPEND, row 1 lit
- phone_portrait_5_a_man_at_twelve.webp / laptop_5_...: Desi at 12, PICK 4 TO RAISE (+1 each), 1 POINT TO SPEND
- phone_portrait_1_behind_the_stall.webp / laptop_1_...: the beat before, the notebook found
No dev text (rule 569): the gate's M6 reads every line of the moment and the chip.

## 5. GATES
- NEW: ONE MORE PERK POINT 13/0 at both sizes (M1 to M6 the numbers in 2 s; G1 to G7 in his game; --plant: the veteran point
  off, the cap at 2, a second beat past the file's cap: M1 to M4 red), in the suite.
- RE-AIMED: NO PERK OFFERED DOES NOTHING N4a (Street School "none past 11" now "none more past 11 than any man gets": the
  first veteran level gives every man one) 46/0.
- PRE-PUSH: THE QUEST LINES (file legs) 11/0, THE MAN WHO PUNCHES IT OUT 32/0, A STAR DOUBLES THE ROLL 8/0, THE PERKS ARE
  LIVE 47/0, THE PERKS FIT 10/0, THE PART BRINGS ITS PERK 17/0, THE POP-UP QUESTS GO 11/0, ATTEMPT 15/0, HANDOFF 10/0, DEMO
  BUILD 25/0, DEMO IS CURRENT 16/0, PAGES PUBLISH 31/0. IN THE GAME: THE QUEST LINES (all, Q7 on his phone) 19/0, THE STARS LEAD
  THE LEVEL-UP 12/0, TWO SCREENS FOR A MAN 75/0, EVERY LEVEL WAITS 12/0.
- Red, and the same on main (named by PERKS EIGHT and NINE, and measured again on a clean main 4f0fb5b98 for the first): EVERY ORIGIN
  STARTS LIKE ITSELF 10/5 (W2 the bench's old stat table, W4, W5, W5b, W10b: the same five, the same numbers on main), CLIMBING
  (throws at line 59, the stale step), THE BEST RECRUIT AT THE TOP C7 (the computer leg) 11/1.
- Main's own reds, the same numbers on a clean main 4f0fb5b98: THE FIGHT READS ONLY SOURCED NUMBERS (91 typed, leg k, .hp =),
  THE PATCH LAYERS R1 (CITY 163 > 160), R2 (FIGHT 469 > 422), R5 (92 > 90), GATE REGISTRY (50 orphans), NO ORPHAN SCRIPT
  (bohemia_loading_screen.js). This build typed no number into the fight's rules and added no patch block or hook.

## 6. ROUTED
- QUEST LINES: THE CUT MAN is cooked, not built. When it goes in, the point moves to Ike (his HOW beat: "Forty years in the
  corner, I learned exactly where": the cut man shows the main character where to hit a man), and the cold room keeps its
  words without the effect. The cap is one, so it can never stack; ONE MORE PERK POINT M4 goes red while both beats carry
  it, which forces the move. Also yours to know: the visit's three-person rule now lets the same speaker finish (s2).
- TUNING: tools/bohemia_tuning_every_origin.js and tools/bohemia_tuning_lone_wolf.js perksFor still count (min(level, 11) - 1),
  ten for a veteran: re-aim to eleven when they next run past 11. The killer-company ceiling is measured at 11 and does not move.
- WORDS: the cold room's five lines are draft:true like the whole file; theirs to better.
- RUN: the alpha's NEW GAME list has two more keys; the demo is re-cut.

[bb Battle Brothers stops a man's perks at ten and its own players mod in a veteran's eleventh; ours is built in at 12, and
the main character's twelfth comes out of a cold room on the stew row]
[analog horror: thirty-one rows in the same neat hand; he can say them all in order now, and he never tried to learn them]
