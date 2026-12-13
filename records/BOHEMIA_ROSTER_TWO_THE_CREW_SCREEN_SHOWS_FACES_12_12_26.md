# ROSTER TWO: THE CREW SCREEN SHOWS FACES (VAMILY rule 624 (a) to (e), 12/12/26)

Ask rows 1098 and 1101. Paolo 12/12, two screenshots of the crew screen's FRONT/BACK line-up
(records/paolo_screens/BOHEMIA_PAOLO_THE_CREW_SCREEN_IS_TIGHT_AND_THE_HELMETS_CROP_12_12_26.jpg,
records/paolo_screens/BOHEMIA_PAOLO_THE_SLOTS_CHANGE_SIZE_12_12_26.jpg):
'Do you see how ugly and cluttered and fucking tight and ugly even my own crew's screen is selecting my characters? I don't know
if I want to see their helmets anymore, bro... it's like the top of their helmets for some of the portraits, but not their full
face.' And: 'why do the slots that the characters can go into when I'm in my formation, why do they change size? Why do they get
smaller and bigger? Why isn't it just fucking clean and static, bro?'

## What was wrong, measured (BEFORE, records/target/roster_two/before_*.png)
- Every tile drew the whole 128 portrait into a 46 px square, then laid on top of it: the helmet (BohemiaWear.face, a riot helmet
  is a dome over the whole head), the name plate over the bottom third (the chin and mouth), the mood face top left, the
  knockdown beads under it, the days chip or the gold plus top right. What was left showing was the top of a helmet.
- The portraits are framed differently from each other (measured below: the eyes sit anywhere from y 41 to y 96 of 128, the
  eyes 31 to 92 px across), so a same-size draw put each man's face somewhere else.
- The slots: `.cell.full{flex:0 1 46px}` and `.cell:not(.full){flex:1 1 14px}`. An empty place took what was left over, so on his
  phone upright the boxes were 46, 31.8 and 22.4 px wide at once, and every man placed or taken out re-flowed the row.

## Battle Brothers first ([bb formation])
Battle Brothers' formation is two battle lines of nine places with the reserve under them; every place is the same fixed square
whether a brother stands in it or not, the portrait sits in it, and where he stands is where he deploys. We keep exactly that
shape: FRONT and BACK, nine places each (the fight reads the place: the hand-over passes front[9] and back[9]), KEPT under them.
Our twist, on his words: the face bare and framed on the eyes, the name under the face, at most one mark.

## Why nine a line stays (the brief said 'fewer per row'; measured, not argued)
Nine across his 390 phone is 37.7 px a tile. Folding a line into 5 + 4 needs four rows; the screen has 100 to 140 px spare under
the stash upright (INVENTORY ends at 696 of 844, STATS' hint line at 741), so four rows fit only at 42 px a tile, 4 px wider than
nine across, and a line folded in two no longer reads as one line of men. The space went to the face instead: the crop makes a
37.7 px tile show the eyes about 15 px across, where the old 46 px tile showed them 12.6 px across under a name plate and a helmet.
Tiles: 37.7 x 45.2 on his phone upright (5:6), 41.3 x 41.3 on its side (square, so the strip is no taller than the old 87 px
one and the stash stays on the glass), up to 76 px wide on a computer.

## What shipped (AFTER, records/target/roster_two/after_*.png)
1. THE FACE, NOT THE HELMET (624(a)). slices/bohemia_crew_tile.js, ONE function any screen may call (`BohemiaCrewTile.fill(el,
   man, {mark})`): the man's own fresh portrait, bare-headed, his marks for life still on it (an eye patch is his face, a helmet is
   not), breathing on the one clock, cropped on his eyes: the eye line at 0.42 of the face box, the box 3.2 eye-widths across
   (head and shoulders), the same crop for every man. The helmet still shows on his body in the fight, on the figure on his card
   and in his HEAD slot; nothing there was touched.
2. WHERE THE EYES ARE IS MEASURED, NOT GUESSED: tools/bohemia_roster_two_eyes.py reads PORTRAIT's own rendered '_look_l' frame
   (the eyes turned left, a patch laid over the 128 face) out of every wound atlas: 174 portraits measured exactly. 44 have no
   such frame (the 22 bosses, 22 rare or newer hires) and take their group's median; they are listed by name under `est` in
   slices/bohemia_crew_tile_eyes.js (a data file a modder can edit). YOU's made face uses 'you''s measurement.
3. CLEAN (624(b)): the face, the first name in a slim band under the eyes, and at most ONE mark: a wound's days left, else a level
   or perk waiting (+). The wound wins when both, because it decides whether he stands in the next fight. RETIRED from the tile and
   kept on his own sheet: the mood face (his mood line on his card, rule 591(c)), the knockdown beads (an injury is a mark on his
   HITPOINTS bar, rule 582).
4. STATIC SLOTS (624(e)): FRONT, BACK, KEPT and LAID UP are one CSS grid each, `repeat(9, minmax(0,1fr))`, every cell a portrait's
   5:6 by `aspect-ratio` (square on a phone on its side), everything inside it absolutely placed, so no content can size a box.
   Empty places are a faint outline.
5. THE GATE: gates/the_crew_screen_shows_faces_gate.js, in the suite as THE CREW SCREEN SHOWS FACES.

## Proof (gate, this round)
THE CREW SCREEN SHOWS FACES 40 / 0 on his phone upright (390 x 844), a 360 phone and his phone on its side (844 x 390): all 174
measured portraits frame their eyes inside 0.34 to 0.50; on the glass every man's eye line at 0.42, spread 0.000; every tile the
bare portrait through its crop (ten wear a helmet, all bare); max one mark (OSO days, TITO days, DESI plus); 18 slots one box
(37.67 x 45.20 upright, 41.34 x 41.34 sideways), and after a REAL pointer drag from FRONT into an empty BACK place every box is
where it was (0.0 px moved); the picked man talks on his tile and after his line it is the bare crop again (0.0% off).
`--plant` (content-sized empties, a second mark, a top-of-head crop, the old talk) turns 8 legs red.
A 360 px phone holds nine across at 34 px; the gate holds 36 on his 390 phone and 33 on a 360 one.
A BUG CAUGHT ON THE WAY: the picked man's tile 'talks' (his line, the mouth on the beat), and the old talk repainted the WHOLE
portrait with his helmet over the tile, uncropped, so the helmet came back the moment he was picked. The tile has its own talk
now (the same four mouths, through the crop, bare-headed), and one-pass painting makes the tile exact to the portrait.

## His standing screen laws, checked line by line (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)
1 buttons on the phone: no new button; the tiles are the line itself, pressed where they stand as before. 2 the phone never covers
the screen: unchanged. 3 small, clean, one VHS look: tiles smaller, one mark, the name over a dark tape band inside the tile, no
box over the world. 4, 5, 6, 7, 9 (map, trophies, shutters, fight face, fight screen): not this screen. 8 nothing pops up:
nothing new pops. 10 opens out of the phone: unchanged. 11 BOHEMIAN: no stat on the tile. 12 analog horror: the faces are the
game's own renders, nothing added.

## Analog horror line
The tile is the photograph on a crew list: the face, the name, nothing else; the dark band under the eyes is the tape's own label.

## Re-aimed, by the ruling that replaced what it guarded
- gates/no_face_from_a_body_gate.js (already QUARANTINED, STALE on other screens): its crew-screen leg compares a tile to the
  portrait THROUGH the tile's crop (rule 624(a)), still pixel for pixel, still refusing a body crop.
- Others the batch named are in the handoff block (handoffs/ROSTER.md) with their numbers.

## The old floors, named where the newer ruling replaced them
tools/bohemia_no_scroll.js (the sweep SCROLLING IS ILLEGAL reads) gets two named exceptions, each with its ruling: the crew line's
places are one fixed grid of nine at every glass (rule 624(e)), never under 33 x 33, in place of the 44 px press floor; and the
first name and the one mark on a crew tile are a label and a badge (rule 624(b), 607 'I like it smaller than you do'), 6 px or more,
in place of the 11 px word floor. The town's man picker keeps 11 px names (its sheets are held to the floor).

## Routed
- PHONE ONE: the fight's line-up moving into the phone can draw each man with `BohemiaCrewTile.fill(el, man)` (load
  slices/bohemia_crew_tile_eyes.js and slices/bohemia_crew_tile.js after engine/bohemia_crew_faces.js); the box is yours to size.
- PORTRAIT: 44 portraits have no '_look_l' frame (named in the eyes file's `est`); render one and re-run
  tools/bohemia_roster_two_eyes.py and they become measured.
