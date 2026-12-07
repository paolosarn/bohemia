# UI THIRTEEN -- ONE COMPARE IN THE SHOP, EVERY TIME (VAMILY rule 583, ask row 1009; research first, rule 556)

Paolo 12/7, his screenshot of NOLAN BLACKWOOD, THE SMITH (records/paolo_screens/BOHEMIA_PAOLO_THE_SHOP_COMPARE_IS_BROKEN_12_7_26.png):
'every time I shop to compare how it is compared to the other items on my team, it's always fucked up on the bottom of the
screen. Sometimes it's not, sometimes it is. You have the UI shit so fucked up from the shop's items, my items.'

## s1 MEASURED BEFORE
His picture (390 x 844 at 3x, six men): a TWO-HANDED card (GOOD RIFLE 567, HITS, REACHES, STAFF, MORE) floats over the shelf's
second row and the bag; under the bag a second strip says TWO-HANDED Good rifle again; the six faces are squeezed into one row
46 px a man, so two-word names run into each other ('OTIS HATCHERBRAMBLEAGUILAR'), and the box is a fixed 100 px with its
overflow cut, so every man whose name took two lines lost his difference under the cut: only PAOLO's (-32) shows.
Ours (the demo as published, 390 x 844, Anarchists' smith, three men, the extension cord tapped):
- TWO DRAWINGS OF ONE ITEM: the weapon card (#bwcard, slices/bohemia_ui_weapon_card.js) 374 x 187 px over the bag, placed in
  'the half of the glass the finger is not in', so it lands on top or bottom by where he tapped (one cause of 'sometimes it
  is, sometimes it's not'); and the strip (#shopstrip) under the bag with the same hand word and name.
- The strip's three buttons ran off the right edge ('IN YOUR B...').
- 'ON YOU, it suits him best': words that say less than the gold rim already does.
- The second cause of 'sometimes': the strip is pinned to the sheet's foot (position:sticky) until the town fitter's first step
  makes it static in the page's flow (slices/bohemia_ui_no_scroll.js TOWN_CSS); at his 664 px glass the static strip sits under
  the fold, at the bottom of a sheet that scrolls.

## s2 BATTLE BROTHERS FIRST (rule 499(h))
- In Battle Brothers' shop the stock and your stash sit side by side and the selected brother's paperdoll stays on the screen,
  so what he holds in that slot is in view while you look at the piece; the piece's numbers are one tooltip, drawn once, and a
  right click buys. Nothing is drawn twice and nothing jumps around between visits: the screen is the same frame every time.
  (From the game as played; the wiki was not reachable from this session, its host refused by the network.)
- Games that do 'compare to each of your party' well (the comparison beside the item, a row per character, the gain coloured)
  share three habits: every name whole, every character's number shown at once, the panel in one fixed place. The bad ones
  (forum complaints about Pillars of Eternity's merchant compare: 'which character's gear is this compared to?') hide who the
  number belongs to, or show only one character.
- Our own rulings that stand: rule 477 (the hand word first, the shop says less, the long card one tap deeper), rule 397 (a
  weapon says its blows), rule 210/250(c) (a tap on a man shows it on him and BUY puts it on him), rule 433 (nothing shows until
  he taps), rule 542 (nothing under the phone), rule 565 (THE STANDARD), rule 569 (no dev text).

## s3 THE COOKED DESIGN (what he sees and does)
- He taps a piece on the shelf (or in his bag). Nothing floats. The strip at the foot of the sheet, always in the same place, is
  THE ONE COMPARE:
  1 the hand word first, the name, and for a weapon a small MORE (the long card, his explicit tap, rule 477(b));
  2 the piece's own numbers in one row (how hard it hits, how far it reaches; armour's armour and weight), as before;
  3 HIS MEN, one row each, two to a line on a phone upright, more on a laptop: his face, his whole name (two lines if it needs
    them, never cut, never run into the next), the piece he holds in that slot now as its small picture, and his difference in
    green (▲) or red (▼), or '·' for the same and '×' for a man who cannot take it. The man it goes on wears the gold rim; a tap
    on another man moves the rim and BUY goes on him;
  4 one line for the man with the rim: what else changes on him (fatigue, initiative, what goes to the stash), and for a weapon
    its special blows by name;
  5 the buttons, whole.
- The weapon card stands down wherever a screen draws its own compare (data-own-compare on the shop's shelf, bag and strip); it
  still answers everywhere else (the crew screen, the loot), and MORE still opens it from the shop.
- The strip keeps one height for the whole visit (the company does not change while he browses): the fitter reserves the rows
  for every man.

## s4 THE GATE (rule 583(c)), ONE COMPARE IN THE SHOP
The published tree, a phone (390 x 844, and his glass 390 x 664) and a laptop (1366 x 768), a company of six, every shop in the
town (smith, gun shop, armourer where the town has them), a piece tapped on each shelf:
C1 one compare: no floating card on the glass, the item's name drawn once;
C2 no shelf or bag tile covered by the compare (or anything else);
C3 every man has his own row, his name whole (no row's name wider than its box, no two names touching);
C4 every man shows his difference (an arrow and a number, '·' or '×'), on the glass;
C5 the compare and its buttons whole on the glass and not under the phone;
C6 the same box at every tap and every visit (the strip's height the same for three pieces and a second visit);
C7 nothing threw. PLANTED: the floating card put back turns C1 red.

[bb Battle Brothers: the shop's stock beside the stash, the brother's paperdoll in view, one tooltip, a right click buys]
[analog horror: a pawn ticket under the counter glass, each of your names typed down its edge with a plus or a minus]

## s5 THE RESULT (built after s1 to s4 were committed, 7a184c344)
- THE ONE COMPARE (slices/BOHEMIA_SETTLEMENT_SCREEN.html shopRow, onMan, shopStripFill): every man his own row (his face, his whole
  name, what he holds in that slot now, his difference: ▲ green, ▼ red, · the same, × he cannot take it), two to a line upright, three
  on a laptop; the gold rim on the man BUY puts it on; the rows stand at rest too (hidden), so the first tap moves nothing. The 'ON YOU,
  it suits him best' line is gone (the rim says it).
- What the card said is in the compare once: the hand word first, the name, hits and reach, the price on the buy keys, a weapon's
  special blows on a key that opens the long card on purpose (rule 397, his tap, one deeper), and a two-hander's 'Staff can't carry
  it.' (rule 471(b)).
- The weapon card (slices/bohemia_ui_weapon_card.js) and the resting tip (slices/bohemia_ui_nothing_pops.js) stand down inside
  [data-own-compare]: the shop's shelf, bag and strip. Everywhere else (the crew screen, the loot) the card answers as before.
- THE BOTTOM OF THE SCREEN: upright, a shop's sheet is a column (slices/bohemia_ui_no_scroll.js, the fitter that owns its fit): the
  keeper and the shelf stay put, the compare stands whole at the foot, the bag is the one box a finger moves and only when the glass
  cannot hold it (data-bagmoves, the sweep's named exception beside the hall's list, tools/bohemia_no_scroll.js). A wide glass keeps
  its side-by-side layout (it fit already). The man box's height is read from the rows (manHeight), one line more where the shop
  sells armour.
- THE KEYS: with three keys each stacks its words over its price in an equal third; the spare's line 'SWAP, 4 AP'.
- MEASURED AFTER (the demo on the published tree, six men, the smith, three pieces and a second visit): at 390 x 844 the compare
  10..380 x 450..753 inside a sheet 8..761; at his glass 390 x 664, 270..573 inside 8..581 (before: 543..846, cut at 581); on a laptop
  489..1145 x 428..680; one box all visit (303, 303, 303 px upright; 252 on a laptop); no card, no tip; every name whole; every
  difference shown. The board: records/target/UI13_ONE_COMPARE_IN_THE_SHOP_12_7.webp.
- Gate ONE COMPARE IN THE SHOP in the suite; re-aimed: ONE HAND OR TWO H1/H3 (and its plant), A WEAPON TELLS YOU WHAT IT CAN DO W4,
  A SPARE IN HIS BAG B1, THE UI MORPHS EVERYWHERE P1(a).

## s6 583(e): EVERY MAN REACHED, UPRIGHT, ON ITS SIDE, ON A LAPTOP (the coordinator's note of 12/7 07:20, his words from the live demo:
'the weapon comparison is even more offscreen now, for my team members'; on its side 'I could finally see the top three people, but
I couldn't scroll down to see more... it's like you don't even see it')
- MEASURED BEFORE on the live build with a crew of twenty (the board's BEFORE pictures): upright the faces ran in rows of six with the
  names into each other and the rows below the sheet's hidden edge; on its side the compare was a 172 px column, the weapon card over
  the shelf, three men a row and the rest cut, nothing moved under a finger; on a laptop the sheet held 928 px in 680.
- MEASURED with my first build: the men's list could never move: a fitter rule from the faces' day ('.fstrip{overflow:visible
  !important}', slices/bohemia_ui_no_scroll.js) beat the list's own overflow, so a finger drag moved nothing and the last rows ran under
  the blows key. That rule is gone at its root (the comment says why).
- NOW, at every size (slices/bohemia_ui_no_scroll.js, the shop's sheet a column the height of the glass it may take): the shelf whole;
  the bag gives its room first down to its header, its junk key and one row of pieces (it moves inside itself); the compare whole at
  the foot; his men a list that moves under a finger when the crew is bigger than the room, its foot saying how many are below
  ('▼ 16 MORE', recounted as it moves: slices/BOHEMIA_SETTLEMENT_SCREEN.html cmpMore). On its side the compare takes the wide middle
  column (its three keys in one row) and the bag the narrow right one (three across, its junk key's two parts stacked); the old
  sideways rule that stacked the keys three high now holds only for a strip truly 300 px or less. With nothing broken, the smith's
  'MEND YOUR GEAR / Nothing of yours is broken.' folds away (45 px to say nothing; the line stays in the page for THE SMITH MENDS).
  What goes to the stash and 'Staff can't carry it.' read as one block beside the blows key.
- MEASURED AFTER, a crew of twenty, the smith, real touches: upright 390 x 844 twelve men on the glass, the rest by one finger drag; his
  glass 390 x 664 four on the glass ('▼ 16 MORE'), all twenty by slow drags; on its side 844 x 390 four on the glass, all twenty by
  drags; a laptop eighteen on the glass, the last two by one turn of the wheel. Every name whole, every difference shown, the keys
  whole, nothing covered, nothing under the phone, the same box for three pieces and a second visit: ONE COMPARE IN THE SHOP 90/0 at
  the four sizes (C8 the leg he asked for: every man's row brought whole into the list's view by a real drag that really moves it).
- The board records/target/UI13_ONE_COMPARE_IN_THE_SHOP_12_7.webp: BEFORE (the live build, three men and twenty) and AFTER at the four
  sizes, with the last man reached on his glass.
