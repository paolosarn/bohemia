# FIGHT SCREEN SIXTEEN: THE FACE IS THE BARS (12/12/26)

VAMILY rule 605(m). Ask row 1093. Session FIGHT SCREEN SIXTEEN.
His words, on his screenshot of BUILD 12/12p (records/paolo_screens/BOHEMIA_PAOLO_THE_FACE_IS_THE_BARS_12_12_26.jpg):
'Bro, why is it so hard to have like a square-like circle and the only colors are for health, armor, and stamina? Why can't you just
fill the square circle of this emoticon guy with only the 3 colors for my team and the 2 colors for the other team? You can have them at
bigger thicknesses. It's okay.'

## 1. MEASURED BEFORE (BUILD 12/12p, main 0c818ecfc)

- The face was 20 x 23 face pixels. Rows 0 to 10 (the top half) and row 22 (the chin) were one neutral bone grey #8f897b: 12 of 23 rows,
  about half the face, was a colour that meant nothing.
- The bars were three thin rows of 3 face pixels each (his) or two of 5 (theirs), across rows 11 to 21, with bone lines between them.
- His men's health was green #7fae58, theirs red #c8503a; armour a light steel grey #c3c9cd (a second grey next to the bone).
- The lost part of a bar was its colour at 55%: a muddy middle tone, not dark.
- The eyes had cream whites #e9e2cf: a third colour that was no data.
- So in his picture: grey top half, three thin stripes, grey chin. Exactly what he described.

## 2. BUILT (slices/BOHEMIA_FIGHT.html, the FACE block beside NERVE_MARK)

- THE SHAPE: the same rounded square, now 20 x 24 face pixels, one point a face pixel on his phone at the still frame (22 x 26 points
  with the outline), two from a man 98 points tall, three from 147. The dark outline (#0b0907) is drawn last, so the corners are clean.
- THE FILL IS ONLY THE DATA COLOURS: his men three bands, top to bottom STAMINA, ARMOUR, HEALTH, each 8 face pixels (a third); theirs
  two bands, ARMOUR and HEALTH, each 12 (a half). FACE_ROWS = { 3: [[0,8],[8,8],[16,8]], 2: [[0,12],[12,12]] }. No bone, no whites, no
  grey, no mood colour. The face is clipped to its own shape (faceClip), so nothing a band, a tick or a blink paints spills past it.
- THE COLOURS (drafts; three that read apart at a glance and keep the fight's dark VHS look):
  - STAMINA blue #5a8cc8 (WIND.ink, unchanged, the card's fatigue is blue too); PALE #a9c8ea when what is left will not pay his blow
    (winded; it was amber, but amber sits on top of the brass now).
  - ARMOUR brass #c39c4a (was light steel grey: a grey was the thing he hated).
  - HEALTH red #c4473a, THE SAME ON BOTH SIDES (rule 605(m)(m3)).
  - Every band colour has its channels 110 or more apart (none is a grey); the closest two of his three are 247 apart.
- WHO IS MINE: the shape tells it. His face is three bands with a blue top; theirs is two thick bands with a brass top. No side colour,
  no side frame. A man of his who never tires (the undead, the machines) wears a full stamina band, so his side always wears three.
- EACH BAND EMPTIES AS IT IS LOST, right to left: the lost part goes DARK (the band's colour at a fifth over the outline's dark, so the
  dark still hints which band it is, plus faint scan lines laid as one pattern: dead tape). A full face is all colour; a dying man's face
  is mostly dark. The filled part is lit along its top and shaded along its foot (a third of a face pixel each).
- THE EYES AND THE MOUTH are drawn on top in the outline's dark and carry the mood alone (FACE_EYES rows 0 to 11, FACE_MOUTH rows 12 to
  23, the same on both sides). Where a feature crosses the LOST part of a band it is drawn in that band's own colour (78%) instead, so it
  never sinks into the dark: a nearly dead man's scream still reads, lit in red on black.
  - Confident: brows down and in, narrowed eyes, a wide grin.
  - Steady: level brows, plain eyes, a flat mouth two pixels thick.
  - Wavering: one brow up, ringed eyes looking off (they dart on the beat), a wobbling mouth.
  - Breaking: brows up and in, hollow eyes, a tear, a frown (the eyes squeeze shut on the beat).
  - Fleeing: brows high, huge ringed eyes with pinpoint pupils (they dart on the beat), the scream (an open O, two pixels thick).
  - No nerve (machines, undead): two dead dashes, no mouth.
  Every two of the five states differ by 4 or more face pixels in the eyes AND in the mouth, on both sides.
- KEPT: the changed face's pop (twice the size for a beat), the damage tick (chipOn, on the bands), the heal filling green, the first
  tap's blink of what the blow takes (armour, health, and his stamina's price).
- FOR THE GATES: faceShape(state, n, fr) gives runs [col, row, len, band]; faceFeatInk(B, c, r) says what colour a feature cell is drawn
  in; each band carries its dead colour (b.dead, v._wind.dead); v._bar is now a point at the start of his TOP band (P.kind stamina or
  armour), the side's tell; B.fill names the band colours (one set through a break, never the mood's).
- The card's small nerve face (nerveUrl) keeps its bone under the name NERVE_BONE: that is the card, not the board's face.

## 3. JUDGED BY EYE

The sheet: records/target/FIGHT_SCREEN_SIXTEEN_THE_FACE_IS_THE_BARS_12_12.webp. The fight page on his phone (390 x 844 at 3x, then
844 x 390), the still camera's own frame, six of his and six of theirs, one at each state and one with no nerve; each FULL, HALF and
NEARLY EMPTY; every face cut off the glass at the glass's own pixels and at twice that, on the ground it stands on; his screenshot of
12/12p beside it (tools/bohemia_fight_screen_the_face_sheet.js).

What I saw: full faces are all colour and every mood reads in the eyes and mouth at phone pixels; half faces show each band's amount as a
clean split, colour left, dark right; nearly empty faces are dark boxes with the eyes and mouth lit in the band colours, still every
mood; his three bands and their two read apart at a glance, upright and sideways. Before it shipped, a scratch page tried two palettes
(blue/brass/red and green/blue/red): the second made the enemies a blue-over-red flag and moved stamina off the card's blue, so the first
won.

SAID, not mine to fix: sideways, a face at the very top of the glass sits under the top strip's see-through backing and the hint line,
which dims it (FIGHT SCREEN 15's NEXT (b), the fight's glass, not the badge).

## 4. GATES

- THE FACE, AND NO WORDS ON THE BOARD (gates/the_face_and_no_words_gate.js), re-aimed: F2 the bands are the whole face; F3 every man of
  his wears three; F5 the features are seen as drawn (dark over colour, band colour over dark); M1 THE FILL IS ONLY THE BAND COLOURS (every
  face cell no feature crosses, read off the glass, is its band's colour or its dark; no band colour a grey, a nerve's colour or the old
  bone; his armour and health are theirs); M2 the eyes and the mouth tell it (no whites now); R1 THE BANDS FILL THE FACE AND EACH EMPTIES
  AS IT IS LOST (a third or a half each, edge to edge, top to chin, as laid and as drawn; colour left of the edge, dark right; the dark a
  third as bright or less); MOOD_PLANT re-aimed (the armour band in the nerve's colour, every state the Steady face, the bands unequal);
  FACE_PLANT re-aimed (the bands drawn under the face).
- THE WIND OVER HIS MEN'S HEADS, re-aimed: winded pale, spent the band's dark.
- THE PC PLAYTEST: THE FIGHT item 17, re-aimed: who is mine is the top band (his stamina blue, their armour brass).

RESULTS ON THE LAST TREE: THE FACE, AND NO WORDS ON THE BOARD 16/0 (three plants red); THE WIND OVER HIS MEN'S HEADS 7/0 on one run
(W5, a timing leg read the moment the board opens with three browsers running at once, flips between runs: 6/1 twice, cached 0.66 to
1.22 us, fresh 3 to 27 us; the same harness alone measured windOf at 2.5 us on main's page and on this page, so it is load, not the
face); A MAN'S NERVE OVER HIM 7/0; THE NERVE MATTERS 10/0; THE HEALER IS MET 14/0; THE FIGHT CAMERA HOLDS STILL 22/0; THE WAY IN IS
CLEAR 5/0; THE PC PLAYTEST: THE FIGHT 24/3 (item 17 green on the phone and the computer; item 12 and the two roof-words legs red the
same on main's page, measured this round); DEMO BUILD 25/0; PAGES PUBLISH 31/0.

## 5. ROUTED

- FOR THE MAN'S CARD (slices/BOHEMIA_FIGHT.html #stats) and HOVER ONE's card: their bars still use the old colours (health green his,
  red theirs; armour grey). The face is the one he looks at; the cards could wear its colours (blue, brass, red) so the three read the
  same everywhere. Not this lane's.

[bb Battle Brothers puts a man's armour and hitpoints in thin bars over his head and his morale in a separate small icon; ours makes the
whole face the bars and lets the eyes and mouth be the morale]
[analog horror: a test card's colour bars with a face drawn over them; as a man dies his bars fall to black and only his expression is
left, glowing in what colour he has left]
