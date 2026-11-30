# HIS STARS, PLAINLY (CHARACTER 6, 11/30/26; VAMILY rule 499(j))

## HIS WORDS
Note 11 (records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md): 'his background is a wild man. Strong stats all
around. And stars in melee defense, melee offense, and health. Ideally, I would want him to have stars in fatigue.' Note 1: he
boosts 'his stamina, his confidence, whatever that one is, and his speed in battle'. The coordinator: show each man's stars plainly
on his card, on the level-up pick and where he hires, readable on a phone; name the stats in Battle Brothers' words with his beside
them (FATIGUE = stamina, RESOLVE = confidence, INITIATIVE = speed).

## BATTLE BROTHERS FIRST (the library, reference/library/grok/wiki PAGES_ALL bb_all/1926_Talents, 0160_Attributes)
A new brother has stars next to three of his attributes (one star 60%, two 30%, three 10%); a star raises the level-up roll on that
attribute (one star: the low end +1; two: +2; three: also the top +1). Battle Brothers' character screen draws each attribute as its
icon, a bar with the number, and the stars beside the bar; the name is a tooltip under the mouse. OURS HAD THE SAME PIECES
(engine/bohemia_roster.js rolls the stars at 60/30/10 on three of eight; engine/bohemia_stats.js draws icon, stars, bar), so this
round adds what a phone has no mouse for: the words. (From memory, not in the library: Battle Brothers itself keeps a recruit's stars
hidden until he is hired, and players mod the hire screen to see them; ours shows them at the hall, which is what he asked for.)

## MEASURED BEFORE (main d100429b0, his phone upright, 390 x 844)
1. No stat was named in words on the crew card, the level-up or the hall: an icon, its stars, a bar. A tap said the name in Battle
   Brothers' word alone ('RESOLVE 42').
2. The hall as the game lays it (UI 9's dense row, #sheet.ns-d1): a man's stars were 5 px marks stacked in a 5 px column after the
   number (slices/bohemia_ui_no_scroll.js .bst-st{flex-direction:column;width:5px}), so two stars read as an arrow ('110' and a
   tick up) and three ran off the 15 px row onto the bar.

## BUILT
1. ONE TABLE (engine/bohemia_stats.js, __HIS_WORDS_BESIDE_THEIRS__): HIS = health, stamina, attack, attack, (none), (none),
   confidence, speed; say(k) = 'FATIGUE (stamina)'; starWords(stars) = 'Stars in FATIGUE (stamina) 2 stars, ...'. The defences carry
   no word of his (he says them as Battle Brothers does). Battle Brothers' own STAT_NAME in engine/bohemia_roster.js is untouched.
2. THE NAME ON THE BAR: row(k, {name}) puts the stat's short name after the number on the same see-through tag, his word in brackets
   as the tag's own ::after (so the number tag stays the number alone, as every gate reads it), 11 px (the floor every word on his
   glass holds), under the tick so his ceiling still shows. A bar too short for both drops his word (under 150 px); too short for
   the name drops the name (under 105 px). Container queries on the named bar only; no word is ever cut.
3. THE CREW CARD: a STARRED stat's bar says its name (a man has at most three), so he reads 'RANGED SKILL (attack)' beside ***.
   THE LEVEL-UP: all eight picks named, so stamina, confidence and speed are found by word. A tap on any stat row says both words
   and its stars ('INITIATIVE (speed) 82 ... 1 star: it climbs faster'); RAISE THEM says both words.
4. THE HALL (slices/BOHEMIA_SETTLEMENT_SCREEN.html, __THE_STARS_READ_IN_THE_HALL__, a marked block wrapping hireCard after UI THREE's):
   upright, a man's stars are the kit's one 7 px star (rule 146(e): seven cells on seven, crisp) side by side ON TOP of their stat,
   in a 10 px strip above the row; the row's cells keep their size and place. A held finger on a stat names it in both words (its
   title is say(); slices/bohemia_ui_nothing_pops.js reads it).

## WHAT IS NOT DONE, SAID
- THE HALL ON ITS SIDE keeps UI 9's marks. MEASURED: a small town's hall at the last step on its side (ns-d3) fills the glass to the
  pixel (#sbody 257 of 257); the strip's 18 px sent it to UI FOUR's tight step, which puts the followers' lines (STAFF 3's FOLLOWERS
  ARE EARNED) on a held finger. That trade is not mine to make; the strip is upright only.
- THE CREW CARD ON ITS SIDE: its bars are 70 px, so the names are not drawn there (the icon, the stars and a tap, as before). The
  level-up on its side shows the names without his word (110 px bars).
- THE COUNT: the crew screen's thing-count gate (gates/the_company_screen_battle_brothers_simple_gate.js) held 105 open and 130 with
  the third man; it measured 104 and 124. The names are +3 open and +8 on the level-up (107, 132). Its BUDGET is raised to 108 and
  133 with the reason beside it, still far under the 10/25 screen's 132 and 169. UI owns that screen's look: a NOTE on UI's board.
- He FEELS each stat in a fight (note 1, item 2's second half) is COMBAT's (rule 499(j): COMBAT makes the shield real).

## NUMBERS
Names at 11 px on his phone upright: the longest, RANGED SKILL (ATTACK), 122 px beside a 21 px number on a 168 px level-up bar;
the crew card's bars 264 px. The hall: 4 men, 17 stars, every star 7 x 7, side by side, their bottom over their number's top.

## PROOF
New gate HIS STARS, PLAINLY (gates/his_stars_plainly_gate.js, in the suite with --plant): 8/0 on the build, 13/0 with five planted
defects (every row named, 10 px names, UI 9's stacked marks back, the hall's title Battle Brothers' word alone, his words gone from the
table), each turning its leg red. Pre-push pass, his phone and a computer: STATS ARE BARS IN HIS ORDER 38/0, THE COMPANY SCREEN, BATTLE
BROTHERS SIMPLE 48/0 (budget as above), NO LINE CUT WHILE THERE IS GLASS 12/0, THE ROSTER SCREEN 15/0, EVERY LEVEL WAITS 12/0, CARD FOLD
18/0, THE PERKS FIT 10/0, THE STAT ICONS 5/0, THE ARMOUR HE WEARS SHOWS 18/0, HEAVY ARMOUR COSTS A TILE 8/0. Red on main the same way
before this change (run on a clean checkout of d100429b0, not mine): SCROLLING IS ILLEGAL 36/1 (N3 the board on its side), CLIMBING
(throws at line 59), THE ROSTER AND THE POSTS LOOK 25/3, THE SETTLEMENT SCREEN 72/3 (the hall's follower button now waits to be earned,
STAFF 3), THE MAN'S SHEET 6/1; THE SHOP SAYS WHAT IT DOES is on the quarantine list.

## THE VOTE CARD
character6-his-stars-plainly-11-30: records/target/character/his_stars/CHARACTER_SIX_HIS_STARS_PLAINLY.webp, made by
tools/bohemia_character_six_his_stars_card.js --before <a checkout of d100429b0> (the crew card, the level-up and the hall, before
beside now, his phone upright at 2).

## BUILD 11/30r: A NEW GAME'S CLOSE-UP SAYS HIS STARS IN WORDS
The first place he meets his men's stars is the tape that opens a new game (RUN THREE's slices/bohemia_the_squad_up_close.js, rule
236(a)): it wrote them as three-letter codes on one line ('MDF ** MSK * HP ***'), letters he never learned. NOW (a marked block,
__HIS_STARS_IN_WORDS__): a line a starred stat, most stars first, the stars in one column and say()'s words beside them ('*** HITPOINTS
(health)', '** MELEE DEFENCE', '* MELEE SKILL (attack)'); the one table is loaded in the tape's quiet second beside the faces (a page
without it writes the whole name); the kit's drawn star where the page has it, the glyph where it does not. The old code table is gone.
Gate leg Q in HIS STARS, PLAINLY (and a sixth plant: the words not from the table): 9/0, 15/0. THE GAME STARTS IN A TOWN 15/0; MAKE YOUR
MAIN GUY is on the quarantine list (RUN's, STALE; its three reds are the main man's record and the map's lead, not the stars).
VOTE character6-the-close-up-says-his-stars-11-30: records/target/character/his_stars/CHARACTER_SIX_THE_CLOSE_UP_SAYS_HIS_STARS.webp
(tools/bohemia_character_six_his_stars_card.js --before <checkout> --squad).

[bb Battle Brothers draws a brother's talents as stars beside the attribute bar and names it under the mouse; a phone has no mouse,
so ours writes the name on the bar.]
[analog horror: the stars are stamped, not lit; the names sit on the same yellowed tag as the number, like a label typed onto a
personnel file thirty years ago.]
