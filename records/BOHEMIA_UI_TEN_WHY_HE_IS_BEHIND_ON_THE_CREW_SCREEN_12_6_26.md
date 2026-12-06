# UI TEN: WHY HE IS BEHIND, ON THE CREW SCREEN (12/6/26)

Rule 562(a), Paolo 12/6, his crew-screen screenshot records/paolo_screens/BOHEMIA_PAOLO_YOU_LEVEL_SLOWER_12_6_26.jpg:
"the player that I started with is taking forever to get past level 5, but the other players are getting past level 5 past him.
It's so confusing." COMBAT THIRTEEN measured the cause and handed the crew screen one call (handoffs/UI_FOUR.md, its note on top;
records/BOHEMIA_COMBAT_THIRTEEN_THE_BIG_SWING_AND_HIS_LEVELS_12_6_26.md s2): engine/bohemia_kill_tally.js BohemiaKillTally.behind(men)
returns { name: line } for the men a level or more under the crew's middle, and nothing for the rest.

## 1. Research (rule 556: Battle Brothers first, then the real world)
- BATTLE BROTHERS: a fight's experience is split, most of it shared by everyone on the field, a slice to whoever lands the killing blow
  (bb_all/1165), and the Student perk is more experience until level 11. The game never says any of this on the sheet: the XP bar fills
  slower and the player has to know the wiki. That silence is exactly his "so confusing". The sheet's one strength we keep: the reason
  sits on the man, beside his level and his bar, never in a pop-up.
- THE REAL WORLD: a pay stub or a report card says the number AND the reason in one line ("ABSENT 3 OF 12 DAYS"). A coach's board says
  "fewer reps", not a formula. One plain line, the number he can change, under the bar it explains.

## 2. Cooked design
- WHERE: on his card's head, the line right under his name, his level and his XP bar (the screenshot's row), ON STATS: screen one is
  the man, his levels, his level-up and his tree (rule 549), so the reason his level is behind lives there. MEASURED at his glass
  (390 x 664): on INVENTORY the line wraps to two rows and the stash runs 729 of 664, five pieces off the glass; on STATS the page
  stays 664 of 664 with it. So INVENTORY's head stays the one name-and-bar line.
- WHAT: the engine's words, verbatim, draft:true (WORDS may better them): 'FEWER KILLS: 3 IN 12 FIGHTS. THE CREW'S BEST HAS 19.' or
  'NO STREET SCHOOL: THE MEN AHEAD LEARN A FIFTH FASTER.' Nothing for a man level with the crew or with no fights yet.
- LOOK: the small capitals of the kill line (11 px, the no-scroll floor; the standard's tag face), a warm warning ink, never gold
  (gold means picked and nothing else). One line; it wraps on a narrow glass rather than cut.
- ONE PLACE: the screen asks the engine once per draw with its own crew rows; the screen never does the arithmetic.

## 3. The gate
The real demo at his glass (390 x 664), his save, the phone's CREW, a crew with one man three levels under
and few kills: on STATS his head carries the engine's own line, whole, on the glass and not under the phone, and both screens still
fit (nothing he needs under the phone or off the glass); INVENTORY's head has no line; a man level with the crew carries none; PLANTED
(behind() answering nothing) goes red. It is leg T8 of gates/two_screens_for_a_man_gate.js, walked at his glass in the real demo.
