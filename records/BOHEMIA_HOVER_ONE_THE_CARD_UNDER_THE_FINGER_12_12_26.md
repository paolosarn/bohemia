# HOVER ONE: THE CARD UNDER THE FINGER (12/12/26). VAMILY rule 618, ask row 1086. RESEARCH FIRST (rule 556), then the design.

HIS WORDS (12/12): 'Battle Brothers, when I'm on mouse and keyboard and I hover my mouse over one of my crew members or over a
settlement, it will show me shit, do we have anything like that in place?' Then: 'Go'.

## 1. WHAT WE HAVE (measured on main ab671b27f before a line was written)
- THE FIGHT: the mouse over a tile or a man of theirs in reach is the first tap (the walk, the aim: slices/BOHEMIA_FIGHT.html hoverAt,
  rule 164 item 16). It says it in the fight's one line; nothing about WHO a man is shows on a hover. A finger held 450 ms on a man
  opens his WEAPON's card in the drawer (weaponCard, 10/5). A man of HIS: no card on hover or hold that says his stats, nerve, wounds.
- THE CREW SCREEN: the mouse over a piece in the stash writes the comparison in the screen's line (compareLine) and lights the slot it
  goes to (paintCmp); the mouse over a perk writes its line. A finger: one tap compares, the second puts it on. No card.
- THE MAP: the mouse over a town lights its edge and turns the cursor into a hand (slices/bohemia_town_edge.js, WORLD 28). Nothing says
  what the town IS. A finger held 550 ms (or the right button) opens HIS MAP's pin menu (slices/bohemia_his_map.js), which carries the
  closest thing we have to Battle Brothers' town tooltip: what the town had when he was there, the places beside it, when the next
  men and stock come, the jobs, a big house's bosses. That is a menu with pin buttons, not a card, and it never shows on a hover.
  A band, a roaming party, the hunters, a boss, his own company: the first TAP reads them on the map's line (the second tap goes after
  them). No hover, no hold.
- A PHONE: nothing anywhere is a press-and-hold card except the fight's weapon card.

## 2. BATTLE BROTHERS FIRST (rule 499(h)): what its pointer shows (recalled from play; the library holds no tooltip page, said so)
- A SETTLEMENT on the world map: its name and its size (village, town, city; a stronghold), who owns it (the noble house's banner) and
  how they stand with you, its SITUATIONS (what is wrong or new there: a sickness, raided caravans, a festival), and the places built
  around it, which decide what it sells. A contract scroll over it when it has work.
- A PARTY on the world map: its name ('Brigand Raiders') and, when you can see it, what is in it as counted lines ('4 x Thug'), and
  where it is headed. Battle Brothers puts danger on the CONTRACT as one to three skulls, not on the party; ours already puts the skulls
  on the band (rule 604(c)), so the card says the band's skulls.
- A BROTHER (the roster and the fight): his name and title, his bars (head armour, body armour, health, morale, fatigue: the five
  progress bars of the unit tooltip, read in the Legends copy's player.nut by FIGHT SCREEN 9), his status effects and injuries with
  their penalties, and on the roster his mood (seven steps) with what moved it.
- AN ITEM: its name, what it is, its value, and its numbers (damage, against armour, through armour, condition, what it costs in
  fatigue). It does NOT compare with what he wears (mods add that); ours does, his rule 223(b): an arrow and the amount.
- THE TIMING: Battle Brothers' tooltip comes up almost at once under the mouse and goes the moment the mouse leaves (recalled). Windows'
  own hover time is 400 ms (SPI_GETMOUSEHOVERTIME); a game wants it faster than a desktop.

## 3. THE PHONE: WHAT THE BEST PHONE GAMES AND THE SYSTEMS DO WITH A HELD FINGER
- THE PATTERN: hold to look, let go to close. Slay the Spire's phone port holds a card or a relic to read it; Clash Royale and
  Hearthstone hold a card to see it big; Into the Breach holds a unit for its stats. Nobody opens a card with a tap that also does
  something, because a tap must stay a tap.
- THE NUMBERS: Android's long press is 400 ms (ViewConfiguration.getLongPressTimeout, 500 before Android 12); iOS's
  UILongPressGestureRecognizer is 0.5 s and lets a finger drift 10 points; Android's touch slop is 8 dp. So 350 ms beats both
  systems' own long press (the iOS callout and copy menu, Android's context menu), and a finger that drifts more than 10 px is a
  pan, not a hold.
- WHAT MAKES IT BAD: the card under the thumb (a finger covers what is below it, so the card goes ABOVE the finger); the card over the
  thing he is reading; a hold that ALSO fires the tap when the finger lifts; the system's own menu or a text selection fighting the
  hold (fixed in the page: -webkit-touch-callout none, user-select none, the contextmenu eaten while the card stands); a second
  finger (a pinch) read as a hold; a wall of words (Battle Brothers' own brother tooltip runs long on a big screen; a phone cannot).

## 4. THE COOKED DESIGN: WHAT HE SEES
ONE CARD, the same everywhere (slices/bohemia_hover_card.js, BohemiaHover): the camera's own on-screen words laid over a low black
GHOST (THE STANDARD's --u-tape-ghost, black at about 40%, faint scan lines, the colour a few pixels late off its sides; rule 607's
'VHS horseshit behind it at a low opacity'), the title in the label face, numbers in the number face, a line in the say face, every
word the camera's white with its black edge (rule 597(f)). About 220 px wide at NORMAL, never more than a few lines; it grows and
shrinks with the UI SIZE setting (SMALL, NORMAL, LARGE, LARGEST: bohemia.uisize.v1) and the laptop's 1.2.
- ON A COMPUTER: the mouse rests 250 ms on a thing and its card comes up beside the pointer, below and right first (Battle Brothers'
  side), flipped to stay on the glass. The mouse moves to another thing: that one's card. Off it, or a click: gone at once.
- ON A PHONE: a finger held still 350 ms on a thing brings its card up ABOVE the finger (the thumb covers below), beside the thing,
  never over it. Let go: gone. The finger drifts off (more than 10 px): gone, and the drag is a pan again. A second finger: no card
  (a pinch). A hold that showed a card never becomes a tap and never opens the system's menu.
- NEVER OVER WHAT HE LOOKS AT: the card is placed off the thing's own box, never under the phone or the top bar, inside the glass and
  its safe area.
WHAT IT SAYS (short, real, the game's own words and numbers; new words draft:true):
- A TOWN: its name and kind (CAMP, TOWN, FORTRESS); who holds it and how they stand with him (the phone's RELATIONS word and number,
  'never met'); what it sells (the shops he saw there; 'NEVER BEEN IN' keeps a town's secrets, rule 504); what is new (NEW MEN, NEW
  STOCK, NEW WORK, else when the next comes: the town clock); a big house's bosses.
- HIS COMPANY: its name, his men (of the cap), food and medicine in DAYS (the top bar's own days, the one ledger: engine/bohemia_burn.js),
  its strength (the one number, BohemiaJobKinds.strength, Battle Brothers' roster strength).
- A BAND, A ROAMING PARTY, THE HUNTERS: what it is, how many in Battle Brothers' words, what it is doing, and its SKULLS against him
  (one: fewer than his men; two: about his; three: more).
- A BOSS: his name and place, how many stand there, his skulls, beaten or not.
- ONE OF HIS MEN (the crew screen, the fight): his name and level, his NERVE FACE (the fight's own face for his nerve in a fight; his
  mood's face on the crew screen) and its word, his eight in BOHEMIAN order (rule 615: B O H E M I A N, the three letters, the number,
  his stars), his wound and its days, his scars. In a fight, a man of theirs: his name, his face, his armour and health.
- AN ITEM (the crew screen): its name and numbers, what he wears in that slot now, the difference (the arrow and amount, rule 223(b)).

## 5. WHAT IT SETTLES WITH WHAT ALREADY HOLDS A FINGER (newest wins, and said)
- THE MAP'S PIN MENU (550 ms): on a THING (a town, a band, a party, a boss, his company) the card takes the hold; the pin menu stays on
  the bare ground (where pins go) and on the computer's right button everywhere. The menu's town lines were the hold's tooltip; the
  card is that tooltip now.
- THE FIGHT'S WEAPON CARD (450 ms on a man): the card takes the hold on a man and names what he holds; the weapon's whole card stays on
  the held strike square (its other door, unchanged). The mouse over a man keeps the aim and the walk in the fight's line (164 item 16)
  and adds the card.
- THE CREW SCREEN'S HOVER COMPARE: the mouse over a piece now shows the card (the comparison in it); a tap still compares in the line
  and the second tap puts it on.

## 6. THE BUILD AND ITS PROOF
Files: slices/bohemia_hover_card.js (the card and its triggers), slices/bohemia_hover_map.js (what a thing on the map is), a block in
the crew screen and one in the fight (what a man or an item is). Gate: gates/the_card_under_the_finger_gate.js. Pictures: the card on a
town, a band, a man and an item, at phone size and on a computer (records/target/hover_one_12_12/).
[bb] the settlement, party, brother and item tooltips, the first answer to how it works.
[analog horror] the card is the camera's own caption burnt over the tape: the world stays behind it.

## 7. BUILT: BUILD 12/12o - THE CARD UNDER THE FINGER (not yet in his hands)
- slices/bohemia_hover_card.js: the card, its look (THE STANDARD's ghost over the world; a darker tape over the game's own screens,
  card.over 'ui', measured in the first pictures: on the crew screen the 40% ghost let the bright ALL and WEAPONS keys through and the
  red '-2' could not be read; rule 607's low backing is for data over the world), its type (--u-t1, --u-t2 times the UI size), its
  places (off the thing, the phone, the top bar and, on the crew screen, every key) and its triggers (250 ms, 350 ms, 10 px, a second
  finger, the click and the long press's menu eaten after a held card).
- slices/bohemia_hover_map.js on the map (towns, his company, bands, parties, the hunters, bosses, the other marks), asking the map's
  own finger. The bands' module is BohemiaWild (measured: a first draft asked for BohemiaWildBands and every band card was empty).
  Bands leave their homes on the clock: on the first morning none are out, so the gate and the pictures stand a few days on.
- The fight and the crew screen: a block each, inside each page's own code. The crew screen keeps its data in a closed scope
  (measured: a block beside it threw 'S is not defined'), so its block sits inside.
- His map's pin menu yields to a held card (one line); the fight's held finger on a man is the card (the weapon card keeps the held
  strike square); the crew screen's held finger on a man keeps his kill card (rule 316).
PICTURES: records/target/hover_one_12_12/HOVER_ONE_THE_CARD_PHONE.webp (a town, his company, a band, a man in the fight, a piece in the
stash, each held by a finger on 390 x 844) and HOVER_ONE_THE_CARD_COMPUTER.webp (the same and a man on the crew screen, under the
mouse on 1366 x 768). tools/bohemia_hover_one_shots.js retakes them.
GATE: THE CARD UNDER THE FINGER (gates/the_card_under_the_finger_gate.js, in the suite) 13/0; --plant (the click after a held card not
eaten) turns R2 red.
MEASURED ON THE NEIGHBOURS' GATES: HIS MAP's held finger lands on his crew's feet (its spot is off by the canvas's offset), so the first
company card (his whole body and 6 px under his feet) took its hold and the pin box never came: the card now answers on his body head to
knees and the ground at his feet stays the pin's; the next run its finger landed on a caravan passing by, so P1 is RE-AIMED to this
rule: it holds a block nothing answers, placed through the canvas's own box (P1, P2, P6 green on the phone and the computer). NOTHING POPS' N3 held a man to open the weapon card: re-aimed
to this rule (the hold is the card; the leg opens the weapon card by hand, as its kills card leg does).
LEFT FOR THE NEXT ROUND (handoffs/HOVER.md): the crew screen's old mouse line still says the comparison too; the town's shops, the
hire hall and the phone's crew list have no card yet; 'SHORT OF' reads the town's situations, not the economy's stall need.
