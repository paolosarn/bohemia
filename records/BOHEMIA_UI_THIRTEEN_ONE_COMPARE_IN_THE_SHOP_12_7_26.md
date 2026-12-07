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
