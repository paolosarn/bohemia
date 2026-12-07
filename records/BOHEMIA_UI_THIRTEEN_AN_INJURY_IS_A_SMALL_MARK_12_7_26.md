# UI THIRTEEN -- AN INJURY IS A SMALL MARK, NEVER A PANEL (VAMILY rule 582, ask row 1008; research first, rule 556)

Paolo 12/7, his screenshot of TOBIAS PIKE on the crew screen (records/paolo_screens/BOHEMIA_PAOLO_THE_HURT_PANEL_IS_HUGE_12_7_26.png):
'Why is this hurt shit so fucking large, why does it take any UI, wtf, no one gives a fuck.'

## s1 MEASURED BEFORE (the demo as published, 390 x 844, a new game, the second man struck down twice through the fight's own
end call, engine/bohemia_condition.js afterFight; the phone's CREW; scratch walk, picture kept for the VOTE card)
- The card 'HURT, STILL FIGHTING' is 366 x 248 CSS px: 29% of the glass's height and 94% of its width, between his eight stats
  and his perk tree. His own picture: about a third of the screen.
- It says, in 9 pieces: the head, the wound's name, a row of day beads, two boxes (NOW and AFTER THE CLINIC, each a stat icon,
  a red arrow and a clock with the days), 'CLINIC >', 'SCARS FOR LIFE: ...', the knockdown beads, '-3 MAX HP FOR GOOD. NEXT
  ONE: -1 OR -2 MORE.', 'Scars cost nothing in a fight. The clinic cannot touch them.', and the clinic's price line.
- On the line above, his face's cell carries the knockdown beads and '-3 HP' laid OVER his name (his picture: 'T▮-3 HP' where
  TOBIAS should read; ours: 'DE▮3 HP').

## s2 BATTLE BROTHERS FIRST (rule 499(h))
- An injury in Battle Brothers is a status effect: a small icon in the row of icons on the man's card, the same size as his trait
  icons, beside his portrait and his bars. Nothing else on the screen changes size for it. The name, what it does and how long it
  takes to heal live in the tooltip under the mouse; a permanent injury is the same kind of small icon. (From the game as played.
  The wiki and the dev blog were not reachable from this session: battlebrothers.fandom.com and indiedb.com were refused by the
  network. The repo's own wiki extraction, records/target/bb/injuries.json, 59 rows, carries exactly what that tooltip holds:
  the name, the effects, the heal days.)
- Camp heals faster, a temple heals more; the screen never sells the temple from the man's card.
- What made the bad versions bad (ours, rules 234(d), 241(c), 304 and its 11/3 redo): the card was built to explain the clinic's
  trade and the knockdown rule, so it grew a box for every fact. A player reads a man's card to decide who fights; the injury
  answers 'is he hurt, how long', and nothing more.

## s3 THE COOKED DESIGN (what he sees and does)
- STATS: his HITPOINTS bar carries the marks at its right end, on the bar itself, like a tag: a fresh wound is a drop of dried
  blood with its days left as a number ('6'); every lasting scar is a small stitched-scar mark, no number. A mark is 14 px tall
  on a 14 px bar (16 on a laptop): never bigger than a stat icon (24).
- One tap on a mark says it in one plain line, in the screen's own line (#said), the way a stat's icon says its name:
  'Pierced chest: 6 days, wind -10%.' / 'Broken elbow joint: a scar for life.' Nothing else opens.
- The hitpoints already show what the knockdowns took for good (the number is his true max); a tap on HITPOINTS says it:
  'Hitpoints 53, 3 gone for good.'
- His face on the line: the wound's days ('6d') stay where they were; the knockdown beads move off his name to sit under the days.
  No '-3 HP' over the face.
- Gone, with nothing standing in their place: the HURT, STILL FIGHTING card, its two boxes, CLINIC >, the scar sentence, the
  knockdown rule sentence, 'Scars cost nothing...', the clinic's price line (rule 569: no how-it-works text). The clinic's own
  screen in town keeps its card (the town's clinic is where the trade is made; rule 241 stands there).
- One place (rule 495(b)): the marks are drawn by the injury module that already draws the clinic's card
  (slices/bohemia_injury_card.js marks()), from the same injuryOf; the crew screen only places them.

## s4 THE GATE (rule 582(c)), AN INJURY IS A SMALL MARK
On the published tree, at a phone's size and a laptop's: a man struck down twice by the fight's own end call, the crew screen
from the phone's CREW (and on the laptop the C key), STATS:
M1 no injury panel on the glass (no .hurtbox, no .injc on the crew screen), on STATS and INVENTORY;
M2 his wound is one mark on his HITPOINTS row with the wound's days, and each scar one mark, every mark no bigger than his
   stat icon; M3 one tap on a mark says one plain line with the wound's name and its days (a scar: 'for life'), and the line is
   on the glass, not under the phone; M4 no dev text in it (rule 569); M5 his face's beads are not over his name.
PLANTED: the old card put back turns M1 red.

[bb Battle Brothers: an injury is a status icon on the man's card; the tooltip says what and how long]
[analog horror: a field medic's tag stapled to the edge of a chart, one word and a number in grease pencil]

## s5 THE RESULT (built after s1 to s4 were committed, 74f2c8c33)
- slices/bohemia_injury_card.js: marks(doc, inj) and line(inj, id), from the injuryOf the clinic reads (one place; the clinic's own
  card untouched). A wound is a 12 px drop of dried blood and its days as a number; a scar a 12 px stitched cut. Measured at 390 x 844:
  the wound's mark 19 x 12 px, each scar 12 x 12, on a 14 px bar; his stat icon is 24.
- slices/BOHEMIA_ROSTER_SCREEN.html: hurtMarks() puts the tag at the end of his HITPOINTS bar, on STATS and on the level-up's pick
  (a tap on the mark says its line and never picks the stat: measured, the level-up's picks unchanged after the tap); the card, its
  clinic line, clinicPrice() and besidePhone() are gone; a tap on HITPOINTS says what his knockdowns took ('Hitpoints 47, 3 gone for
  good'); his face's beads sit under the wound's days, the name label now '.cell>b' (the same in slices/bohemia_ui_materials.js) so
  the beads keep their red; the crew screen links THE STANDARD for the marks' tokens.
- The lines, as he reads them: 'Pierced chest: 6 days, wind -20%.' / 'Broken elbow joint: a scar for life.' (draft:true).
- AFTER, the same walk: no panel at a phone, his glass (390 x 664) and a laptop; the board
  records/target/UI13_AN_INJURY_IS_A_SMALL_MARK_12_7.webp (before at a phone and a laptop, after at all three).
- Gate AN INJURY IS A SMALL MARK in the suite (see its file for the legs); re-aimed: ROSTER HURT, THE CLINIC HALVES BOTH C4,
  STRUCK DOWN's picture. ROSTER HURT's own setup is red the same on untouched main (its fight's struck man is not on the standalone
  crew screen), named for RUN TWO.
