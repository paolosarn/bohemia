# THE MAN WHO PUNCHES IT OUT OF YOU, BUILT (PERKS EIGHT, 12/6/26; VAMILY rule 531(b)-(e), with 543's tree data for UI TEN)

His words (12/6): "I accidentally picked a perk I didn't want, that happens sometimes, and this is basically Iron Man mode so I
can't go back to a previous save... maybe there's someone in town that can reset your perks... they just punch you in the face,
and depending on how long you've had a perk, that's how many more batteries it takes for this guy... and maybe you have a debuff
for one day... and maybe we introduce this in a quest line, like the cannibal sausage stuff."

Rule 556: the research and the cooked design came first and are PERKS SEVEN's, on main before this build:
records/BOHEMIA_PERKS_SEVEN_THE_MAN_WHO_PUNCHES_IT_OUT_12_6_26.md (Battle Brothers' one undo is the Potion of Oblivion: rare,
total, a door's free perks never refunded; a punch is a concussion's door; a habit sets on a curve, Lally et al. 2010) and
records/BOHEMIA_PERKS_SEVEN_THE_TREE_IN_THE_ENGINE_12_6_26.md (the tree's data). This record is what was built against them,
what the real game showed on the way, and where the build differs from the design and why.

His QUEST LINE (531(f)) is a MAIN quest (rule 555): QUEST LINES TWO cooks it and builds it. This builds only the mechanic and
the hook the line will use.

## 1. WHAT HE SEES, IN HIS GAME

He walks into the Mob's town (the Strip). In the building where the man stands (the bar; this game's town mix gave the Mob no
bar, so the yard) there is one more row under the keeper's: a face, SUNNY CARRASCO, OLD PRIZEFIGHTER, "KNOCKS OUT A PERK TAKEN
BY MISTAKE". One tap on him opens his own sheet: his face, his line ("Point at the thing you learned wrong. One punch and it's
gone. The longer you've had it, the more it costs."), and every one of his people who has a perk of his own, each perk a small
square with its icon and its price. One tap on a perk: it lights gold and he says the trade ("KNOWS THE BLOCK out of Desi? That's
10 batteries. Desi is slow for a day after. Tap it again and I swing."), and one card says the perk, how long the man has had it,
what it does, the day slow (Ripped Ear, -15% Initiative) and that the point comes back. A second tap: the batteries go, the perk
is gone from the man everywhere the game reads him, the point is back to spend on the crew screen's tree, and the man carries a
one-day Ripped Ear that the fight reads. A perk his door gave him (the Lone Wolf's three) shows dead: "Nobody taught you that one."

## 2. WHAT WAS BUILT, AND WHERE IT LIVES (rule 495: one thing, one place)

- engine/bohemia_roster.js (the one owner of a man's perks), THE TREE AND THE PUNCH:
  - THE BOOK: bohemia.perks.taken.v1, the map's day and his level when he took each perk. takePerk(m, id[, today]) stamps it
    (no day handed in: the map's day, mapDay(), read up the frames the way the crew door reads it).
  - THE GIFTS: giftsOf(m): a perk his door gave with no point (origins.json gift_perks) opens no row and no punch takes it.
    engine/bohemia_origin_start.js now keeps `gifts` on the roll and mends a roll kept before this once its file is read.
  - perkChoices now opens rows by POINTS spent (Battle Brothers' wiki: 'To unlock the second perk row, you need to spend one perk
    point'). MEASURED BEFORE: the Lone Wolf's six perks counted as six spent, three of them gifts, so at level 5 his one point
    could buy a row-7 perk; now his rows 1 to 4 are open and his point buys row 4 at most.
  - perkTree(m, today) (rule 543, for UI TEN): { rows: 7 x { tier, open, needs, perks: [{ id, name, says, icon, tier, state:
    taken|can|open|shut, and for a taken one day, held, free, punch: { price, why } }] }, points, spent, free, parts, today }.
  - undoPerk(m, id) / undoWhy: the perk off, exactly one point back, the stars untouched; Natural's raise still waiting goes with
    it; refused: a gift ('free'), Natural once its raise was taken ('used': the stats stay, so the point would be a second raise),
    Street School once it paid its point back at level 11 ('paid'); a part's perk is never in his perks ('none').
  - punchPrice(m, id, today): ours.json perk_punch_out: 10 + 290 x (1 - e^(-days/22)): 10 the day he took it, 89 a week, 226 a
    month, 286 at 66 days, 300 at most; a perk the book never saw is priced as held since day 1.
  - punchOut(man, id, today): the undo on his SAVED record, where every screen reads him: the crew screen's climb
    (bohemia.climb.v1), the fight's hand-over (bohemia.company.v1) and the bench (bohemia.company.line.v1).
  - punchable(man, today): what the town's sheet offers, as he is saved, with the price and why one cannot go.
- engine/bohemia_the_punch.js (new): his row in his building and his own sheet ('punch') in the town screen, in THE STANDARD's
  pieces (slices/bohemia_ui_standard.css: the head with his face, the label, the press, the price, red when short, gold when
  lit). The town screen hands what it borrows (PUNCH_OUT in slices/BOHEMIA_SETTLEMENT_SCREEN.html: one host object, one script
  tag, one call at the foot of every building's sheet; no patch block, no hook marker).
- records/target/bb/the_punch.json (new, draft:true): where he stands (stands: the Mob's town, the first of bar, train, clinic its
  mix opened), the quest hook (needs_quest: null now; QUEST LINES TWO names its quest here and he stands only after it), who he
  is (a role; his face is one of the valley's rolled men of that town, his name rolled like a keeper's), the daze's row, and all
  his words (plain talk, rule 537(c)).
- records/target/bb/ours.json perk_punch_out (the price curve and the daze's days; ECONOMY's and TUNING's to tune) and the one
  battery table carries the floor and the rise (band: a job's pay).
- gates/the_man_who_punches_it_out_gate.js, THE MAN WHO PUNCHES IT OUT, in the suite: 32/0 (D1, E1-E6 in node; A1-A11 on the
  town screen at 390 x 844 and 1366 x 768 by a real finger; A9 the crew screen; --plant E3 and E4 red).
- gates/the_doctor_fits_the_part_gate.js A6 (this lane's gate, PERKS SIX's) re-aimed: it opened the crew screen on the stash, where
  UI TEN's two screens (rule 549) no longer draw the man's card; red on a clean main, measured; it opens his STATS screen now (19/0).
- tools/bohemia_perks8_the_punch_in_play.js: his game through the alpha's own door, the map's door into the Mob's town, a
  finger on his building, his row, his sheet, two taps; the pictures in the VOTE card come from it.

## 3. MEASURED IN HIS GAME ON THE WAY (each changed the build)

1. THE MOB ROLLED NO BAR. In a fresh game on the game's own seed the Mob's town mix is smith, armourer, yard. The design's
   fallback (the first of bar, yard, clinic the mix opened) is why he is there at all: he stands in the yard, and his label says
   IN THE CORNER OF THE YARD (each building its own words).
2. NO SHEET SCROLLS (Paolo 11/4: 'scrolling is fucking illegal'; slices/bohemia_ui_no_scroll.js locks every sheet). The first
   build hung his whole panel under the keeper's sheet: on his glass in the alpha the yard's sheet was 504 tall holding 726, and
   his perk squares sat at 509 to 917 on a 739 glass: below the bottom, unreachable by a finger. The standalone gate had passed
   because it scrolled the sheet by code. NOW the building carries one row for him and his own sheet holds the trade, whole:
   254 in 254 on his phone in the alpha, 272 and 392 (card filled) in the gate; the gate's A11 fails any scroll, and every press
   in the gate is a finger, never a scroll.
3. NOTHING IS SAVED UNTIL CREW IS FIRST OPENED. A fresh game has no climb record; the town holds his door's men with no level.
   punchOut writes a man the crew screen never saved as it would first save him, at his ROLL's level (a Lone Wolf is level 4),
   never 1 (the first build would have reset him to level 1).
4. THE DAZE: Broken Nose (the design's row) has one effect, fatigue_recovery_per_turn, and slices/BOHEMIA_FIGHT.html reads it
   nowhere: a daze on the card that does nothing in a fight. Ripped Ear (-15% Initiative, which the fight reads; a hook splits an
   ear) is the row, one word in the_punch.json; Broken Nose is truer the day the fight reads fatigue recovery (ROUTED below).
5. A WOMAN'S FACE ON THE MAN: the town's speaker roll can hand a woman's head; his face is the first of the town's rolled people
   whose body reads as a man (the keepers' own test).

## 4. THE PICTURES (rule 565(d))

records/target/perks8_the_punch_12_6/THE_PUNCH.webp: his game (the alpha, a fresh company, the game's own seed), his phone
upright 390 x 844 at 2x and the cheap laptop 1366 x 768: his row in the Mob's yard, his sheet, one tap (the trade), two taps
(done). SAID PLAINLY: a fresh game's men have taken no perk, so the tool gave two of them perks the way the crew screen keeps
them, after opening CREW once as he does; it is day 1, so every price is the floor (10). Everything after is the game's own path.

## 5. ROUTED

- UI TEN (the crew screen, rule 549(e)): draw the tree from BohemiaRoster.perkTree(m, S.today) (its rows' open, its states);
  the screen's own `spent = m.perks.length` opens the Lone Wolf's rows early (gifts are not points); call
  C.takePerk(m, id, S.today) so the book has the day without the frame walk; rolledIn subtracts his gifts from his points
  (`man.points - m.perks.length`; the paid count is BohemiaRoster.spentOf(m)).
- QUEST LINES TWO (531(f), rule 555): his main quest, cooked first (rule 556); name its id in the_punch.json needs_quest and he
  stands only after it.
- COMBAT: the fight reads no fatigue_recovery_per_turn (Broken Nose, Split Nose, Pierced Cheek, Crushed Windpipe's first half do
  nothing in a fight); when it does, the daze is broken_nose.
- CHARACTER (531(g)): his face (today a rolled man of the town); WORDS: his lines (draft); ECONOMY: the curve (ours.json);
  SOUNDS: the punch posts the 'hit' event; a real punch recording.
- WORLD: he can be moved in one word (the_punch.json stands).

[bb Battle Brothers' only undo is the Potion of Oblivion: rare, total, every point back, a door's free perks kept; ours is one
perk, one punch, priced by how long he carried it, the door's gifts kept the same way]
[analog horror: he keeps a ledger of every jaw he has broken since the dollar died, in a casino's comp book; the ear he splits
is the one he aims for, so the man hears the bell for a day]
