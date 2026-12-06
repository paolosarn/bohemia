# UI TEN: TWO SCREENS FOR A MAN, THE SMALL TREE, THE STARS IN WORDS (12/6/26)
# The research and the cooked design (VAMILY rule 556), written before the first build commit and cited by it.
# Rules: 549 (two screens, first), 543 (the tree, small), 541(c) (the stars and the range beside each roll), 542 (nothing under
# the phone, on the crew screen). Owner of slices/BOHEMIA_ROSTER_SCREEN.html this round: UI TEN.

## 1. HIS WORDS

- 549: 'I told you to make the stats and the perks one screen and then the inventory another screen. So 2 screens for anytime
  my crew or I'm checking out the inventory. They're separate and they're still combined right now, you asshole.'
- 543: 'you have the UI of the perks way too big. They don't need to be that fucking big, bro.'
- 541: 'do you even have the code set up to where the amount of stars next to a certain skill, you get more, right?'
- 542: 'Do you see how the phone is like in the way of the UI and shit?'

## 2. MEASURED BEFORE, ON HIS SURFACE (gates/two_screens_for_a_man_gate.js, main 8989e679e)

The demo on the published tree, real touches, a new game (world K7QM9X): the kennel's dog, a real fight on AUTO to its end, its
end screen's CHOOSE HIS LEVEL-UP, the phone's CREW; then his save on its side (844 x 390) and on a cheap laptop (1366 x 768) with
the C and I keys. Each door photographed on both sides of the switch. 26 passed, 36 failed. EVERY door, EVERY size:

| | LEVEL UP side (the man) | BAG side (the inventory) |
|---|---|---|
| gear slots on the glass | 8 (all of them) | 8 |
| his eight stats | 8 rows (as the picks) | 9 rows (the eight and his weight) |
| perks | 9 big cards, two to a row (the DOG door: READS YOU ... STREET SCHOOL) | 0 |
| the perk tree | none: only the ones he can take now, as cards | none |
| stars and range beside a roll | none (a star and '+3', no range, no words) | n/a |
| his name at the top | none (the phone carries it in the game's look) | none |

So he was right twice: the gear slots stood on BOTH sides and his stats stood on the BAG side; the two screens were the same
screen with the right-hand half swapped. Rule 508's gate passed because it checked that the stash's tabs were gone from the
LEVEL UP side, never what the glass showed. On the CREW door upright the BAG side's weight row (ARMOUR: LIGHT) sat under the
phone. Doors measured that do not open the crew screen: a shop's 'Buy it, X wears it' puts the piece on the man and stays at
the stall (the dog's stall is the shop door that opens it, rule 519).

## 3. HOW BATTLE BROTHERS DOES IT (first, rule 499(h); the library and recall, marked)

- THE CHARACTER SCREEN (recall, the game itself): the man on the left (his portrait, his paper doll, his attributes), and a
  right-hand panel with two tabs at its top, INVENTORY (the stash) and PERKS (the tree). One click flips the panel. His stats
  never leave the left. Paolo's split is not that: he wants the stats WITH the perks and the gear WITH the stash. We build his
  split and keep Battle Brothers' pieces inside each half (the two tabs, the whole tree on one panel, the stash grid).
- THE TREE (library, reference/library/grok/wiki/CORE_WIKITEXT.md # PAGE Perks): 'There is a total of 7 Perk rows. To unlock
  the second perk row, you need to spend one perk point. To unlock the third row you need to spend two perk points.' The whole
  tree is on one panel, row 1 at the top, every perk a small square icon; the ones he has are lit in colour, the rest grey;
  the words are a tooltip on the mouse (recall). The tree is a PLAN: the wiki sends players to two planner tools 'to visually
  calculate how you can spend your perk points', because you build toward row 6 from row 1.
- THE MISTAKE (library, same page): 'If a player decides to make some adjustment to perks already chosen, he can reset ...
  with a Potion of Oblivion.' Battle Brothers needed a potion for a misclick; on a phone with small icons the first tap must
  only show (rule 531(a)).
- THE LEVEL-UP (library, # PAGE Level and Experience and bb_all/1926_Talents): three of eight attributes rise a level; 'A
  talent increases the additional attribute points available upon level-up. 1 star increases the minimum by 1, 2 stars by 2
  and 3 stars also increase the maximum by one' (HP 2-4 / 3-4 / 4 / 4-5; Melee Skill 1-3 / 2-3 / 3 / 3-4; Initiative 3-5 /
  4-5 / 5 / 5-6). The stars sit beside the attribute's bar (recall). Ours raises four (rule 541(d)) and reads the same table
  (records/target/bb/rules.json experience.stat_gains_by_stars).

WHAT MAKES IT GREAT: one glance shows the whole man you are building (the tree is the plan); the stars beside the roll are the
reason a roll is big. WHAT MAKES BAD VERSIONS BAD (ours, measured): the perks as nine big cards show only what he can take
NOW, so he cannot plan; a roll without its range reads as random (rule 541(a): a no-star Initiative +5 outrolls a 3-star
Melee +3 and looks broken).

## 4. CYBERPUNK 2.0, FOR THE TREE ONLY (rule 509, his named reference for the perk tree)

From records/BOHEMIA_PERKS_EVERY_PERK_CHANGES_HOW_YOU_PLAY_12_2_26.md s8a: the gates are LINES you can see before you reach
them; the next thing a point opens is lit. We take that: a closed row is on the glass, dim, its gate in words ('ROW 5 · AFTER
4 PERKS'); the perks a point can take now are bright.

## 5. THE REAL WORLD

- A finger is about 44 points (Apple's human interface guidelines; Material's 48 dp). Fifty-one perks in seven rows on a phone
  392 points wide cannot be 44 each (the widest row is 12). The real-world answer when a target must be small is a two-step
  act: the first touch selects and says, the second acts (a map's pin then its card). That is rule 531(a)'s two taps, so a small
  icon costs nothing when a thumb misses: a miss only reads the neighbour.
- THE LOOK, default Y of rule 509's letter: a county skills-certification form the company kept using (the old letterhead
  struck through, the company written over it), one row a tier, a perk taken is a stamp ring; Y inks it in his people's colour.
  MEASURED: no man carries a people in the data today (records/target/bb/origins.json has no faction; the roster has none), so
  every man shows the company file's own ink until one does; the ink is one CSS value read from one place.

## 6. THE COOKED DESIGN: WHAT HE SEES AND DOES

THE SWITCH: two tabs, STATS and INVENTORY, the one he is on lit amber, STATS with a gold plus while a level or a perk waits on
the man. In the game the phone's crew page carries them (its first row, one tab each half), as it carries DONE; on a bare
screen they are in the top bar. One tap flips. Picking another man never flips the screen by itself.

SCREEN ONE, STATS (the man): the line of faces at the top as now; his name, trade, level and XP on one line under it (his face
is his lit cell in the line; DISMISS at its right); then his eight, one column, each its icon, its stars, its bar. While a level
waits the eight ARE the picks: each row says its roll and why, 'MELEE SKILL (attack) | +3 · 3 STARS: 3 TO 4', 'HITPOINTS
(health) | +2 · NO STARS: 2 TO 4'; LEVEL 3: PICK 4 TO RAISE and the RAISE THEM press head the column. Under them THE TREE, on
the form: seven rows, ROW 1 to ROW 7, every perk a square icon 26 points on a phone (its picture 24, the size of a stat's icon;
30 on a wide glass), two points apart; the ones he has stamped (lit, a ring in the ink); the ones a point can take now bright
with a thin gold edge; an open row with no point waiting plain; a closed row dim with its gate written. One tap: the icon rings
gold and the one line under the screen says it ('READS YOU · ROW 1: +10% to hit per miss... TAP AGAIN TO TAKE IT'); the second
tap takes it, the stamp goes on, the said line says so. A perk he cannot take says why in the same line ('ROW 5 OPENS AFTER 4
PERKS', 'HE HAS IT', 'NO POINT TO SPEND: HE GETS ONE A LEVEL'). The implants' perks and a wound card stay on this screen (they
are the man).

SCREEN TWO, INVENTORY: the line at the top; his name line; his paper doll (HEAD, MAIN HAND, BODY | him | BELT (DOG), OFF HAND,
AMMO; his two bags) with the camp or the town drawing him in its middle as now; the stash under it with its tabs (on the phone,
as now) and SORT, every piece with its one number; one tap compares (on his slot and in the one line), the second puts it on.
No stat row, no roll, no perk. What a piece does to him is said on his slot and in the line, the shop's way.

THE DOORS (each names its screen): the kennel's dog opens INVENTORY on the man with the dog, his belt lit; the camp's 'Open the
stash' and the I key open INVENTORY; the C key opens STATS. A door that names neither (the phone's CREW, a level after a fight, a
man tapped at camp) opens where the thing to do is: STATS while a level or a perk waits on the man it opens on, else INVENTORY
(Battle Brothers' own character screen opens on the stash). Picking another man never flips it.

THE ROOM (rule 542): on a phone upright the phone stands at the foot of the right side (measured 125 x 275 at 258, 560); the
eight and the tree run the full width above it (strip 100 + name 30 + eight 176 + tree ~214 = ~520 of the 560 above the phone);
RAISE THEM heads the eight; the said line sits beside the phone. On its side and on a laptop: two columns, the eight left and the
tree right (STATS), the doll left and the stash right (INVENTORY), the line along the foot, everything clear of the phone's
column. A fit steps the rows and the icons down a size before anything would go under the phone or off the glass.

## 7. THE GATE

gates/two_screens_for_a_man_gate.js, on the real surface, from every door, at a phone upright, on its side and a cheap laptop:
T1 the man shows no stash piece, stash tab or gear slot; T2 the inventory shows no stat row, roll or perk; T3 one tap both ways,
his name at the top of both; T4 nothing he needs under the phone or off the glass, no scroll; T5 the 51 perks in 7 rows, no box
over 30 points, taken lit, two taps take; T6 the eight rolls each with its stars and the star table's range; T7 nothing threw.
PLANTED: the inventory drawing his eight again goes red.

[bb Battle Brothers: the character screen's two tabs, INVENTORY and PERKS, over one panel; the tree is seven rows on one panel,
row n opens after n-1 perks; the stars sit beside the bar and set the roll's range]
[analog horror: a county skills form the office stopped printing years ago, still stamped every time a man levels]

## 8. BUILT AND MEASURED AFTER (BUILD 12/6zzl - TWO SCREENS FOR A MAN)

THE SAME WALK, AFTER (gates/two_screens_for_a_man_gate.js): 63 passed, 0 failed (before 26 / 36). Every door, every size:

| | STATS (the man) | INVENTORY |
|---|---|---|
| gear slots | 0 | 8 (and his body, drawn by the town or the camp) |
| his eight | 8 rows (the picks while a level waits) | 0 |
| perks | the tree: 51 squares, 7 rows (9/8/9/12/5/4/4), 26 px upright and on its side, 30 on a laptop | 0 |
| a roll | its green arrow and amount, then '· 2 STARS: ALWAYS 4' / '· NO STARS: 2 TO 4' from the star table | n/a |
| his name | one line at the top (in the game's look too) | the same line |
| under the phone | nothing (the tree ends above the phone upright; the right column stops before it on its side) | nothing (the stash's 36 go round it) |

Doors: the kennel's dog opens INVENTORY with BELT (DOG) lit; CHOOSE HIS LEVEL-UP after a real fight opens STATS on him (his level
waits); the phone's CREW opens STATS while a level waits on the man, else INVENTORY; the C key STATS; the I key and the camp's
'Open the stash' INVENTORY. Two taps on a takeable square
take it (the first rings it and says '<NAME> ROW 1: <its line> TAP AGAIN TO TAKE IT'). PLANTED: the inventory drawing his eight
again goes red.

WHERE THE CAUSE WAS (rule 495(e)): drawCard drew the paper doll on both sides of rule 508's flip and the BAG side drew his eight
(slices/BOHEMIA_ROSTER_SCREEN.html); the fit's last steps (slices/bohemia_ui_no_scroll.js placeStats, ns-d4, ns-st2, ns-pk)
existed only to cram the combined screen into a phone. Both went: drawCard draws ONE of drawDoll / drawMan, the tree replaces the
perk cards, the fit's crammed steps are retired and its STATS step counts what the phone covers. A piece compared on INVENTORY
says what it does to his numbers in its line (BohemiaStats.mark, the bars' own arrow), so rule 202(c) holds without his bars.

RETIRED: THE BAG AND THE MAN (rule 508's gate; graveyard/POSTMORTEM_THE_BAG_AND_THE_MAN_GATE_RETIRED_12_6_26.txt). RE-AIMED to the
two screens, each with its reason in the gate: THE BAG IN HIS GAME, THE PERKS FIT, THE COMPANY SCREEN BATTLE BROTHERS SIMPLE (its
count budget raised by exactly the tree: 111 -> 129 open), CLIMBING, THE FIGHT OPENS THE FIGHT, THE ROSTER AND THE POSTS LOOK,
STATS ARE BARS IN HIS ORDER, THE STAT ICONS, ROSTER SCREEN, THE CREW SCREEN READS THE STASH, THE ITEM CARD AND THE ITEM BOX,
EVERY ORIGIN STARTS LIKE ITSELF, THE SPOILS.
