# FIGHT SCREEN FOURTEEN: THE FACE, AND NO WORDS ON THE BOARD (VAMILY rule 605(h)(i)(k) with 607; ask rows 1056, 1057, 1062)

Paolo 12/12, right after 12/11e's big face was reverted ('Bro are you fucking insane', his screenshot
records/paolo_screens/BOHEMIA_PAOLO_THE_BIG_FACE_IS_INSANE_12_12_26.jpg):

- 'Like have there be 2-3 rows of the data colors in there and have the mouth even inside of those colors doing the mouth things.'
- 'Remove all the numbers and wavering bullshit ui text that's flooding the whole battle too i hate it. The faces will show, no one
  gives a fuck about the numbers fr.'
- 'during combat I don't even wanna see anything other than the proper emoticon face with the three bars in them looking fun, unique,
  no game has had UI like this ever before.'

BUILD 12/12d. The fight page (slices/BOHEMIA_FIGHT.html); TAB: every fight (COMBAT), the demo's road fights.

## 1. MEASURED BEFORE (tools/bohemia_fight_screen_the_face.js, a staged fight, both sides hurt and tired, his phone upright 390 x 844 at 3x)

- 12/12a (main 242feaa6f, the revert): over every man a strip of bars, 25 x 13 points (armour, health, and on his men stamina), and a
  separate seven-cell nerve face right of it, 14 points: two things a man, about 36 points across. 13 of 13 men.
- 12/11e (9010ecec3, the face he called insane): one badge, 30 x 30 points at the still frame and growing with the man to 52 at a close
  camera; a lime face (the Confident colour #a8d08a at full strength), a dark band across its middle holding three equal stripes that
  read as a flag, the mouth under the band, apart from the bars.
- WORDS AND NUMBERS OVER THE BOARD on 12/12a: on the staged board his name tag (YOU); on the first tap the receipt (HIT 79% -75) and a
  hurt tag over every man a swing catches; on a blow the landed number (-armour -health with pictures); a nerve change its word
  (WAVERING, BREAKING); a quiet turn its word (HOLDS, RELOADS, WINDED, HELD); the breath back (+15) and taken (-12 HIT); a beast's heal
  (+30); on the tiles the tape's words and figures (HIGH, COVER, ONLY 2, -10, 60%). The hint line over the bar: '79% to hit. A hit: -75
  health, -0 armour.' on a paper receipt; the talking card and the bottom bar solid panels.

## 2. HOW BATTLE BROTHERS DOES IT (rule 499(h); read by FIGHT SCREEN 13 in the Legends copy, a479c3bc8, and kept)

Two thin bars over a man on the board (armour, hitpoints), the morale state a separate sprite on him, five bars on a hover card a phone
does not have; damage floats as a number off the struck man and the combat log keeps every line. What made it good: every bar the
same width, armour over hitpoints, the morale icon quiet unless it is not neutral. What he hated in ours, which copied it: two things
over every man, and the numbers. Battle Brothers is the floor; his design goes past it: ONE thing over a man, no number on the board.

THE REAL WORLD (the analog horror line, a genre, never a new reference game): a test card puts a face and the signal bars in one
picture; a dead channel is scan lines and a dim colour. So the empty part of a bar is dead tape, not black.

## 3. THE COOKED DESIGN (what he sees)

- Over every man, dog and beast ONE small face, 22 points wide and 24 tall at the still frame on his phone (the old strip was 25 wide;
  12/11e was 30), three cells a face pixel at most when he pinches in close (32 points; 12/11e grew to 52). Its foot sits on the top of
  his box, over his painted head, never on it.
- A bone face with a dark outline and a cell of ink under it (it reads on sand and on asphalt), two tall eyes, its skin the nerve's
  colour MUTED (sage, bone, ochre, orange, red: never the lime of 12/11e).
- Its lower half is a little screen of his bars, framed in his side's colour (gold his, rust theirs, brighter on the man acting or
  picked: WHO IS MINE AT A GLANCE): his men STAMINA, ARMOUR, HEALTH, two face pixels a row; theirs ARMOUR, HEALTH, three a row. Each row
  empties from the right as he loses it, the empty part his colour dimmed with scan lines through it (dead tape), so where it was still
  shows and half reads as half, to the device pixel.
- THE MOUTH IS DRAWN INSIDE THE ROWS, its dark pixels cutting through the colours: Confident a wide grin under angry brows (mean),
  Steady a flat line, Wavering a zigzag with the eyes looking off to one side, Breaking a frown under worried brows (the skin pulsing on
  the beat), Fleeing a screaming O with wide eyes (the skin blinking). A man with no nerve (the machines, the undead) has no mouth at all.
- Kept from the strip and the old face: the changed face pops twice the size for a beat; the damage tick (what a blow took stays bright
  on the rows, then drains); a heal fills the health row green; the first tap blinks what the blow will take on the target's rows and
  what it costs on his own stamina row.
- NO WORDS ON THE BOARD: every tag over a man is off (the name, the receipt, the hurt tags, the landed number, the nerve's word, the quiet
  turn's word, the breath, the heal). Each is still worked out and kept (UI.hurtShown, UI.pickSaid, UI.idles, UI.helds, UI.nerveTags,
  UI.winds, UI.healLog, the fight's words for the end screen), so a tap on a man still opens his card with numbers. The tiles' tape says
  it in pictures: an arrow up for high ground, a shield for cover, tally strokes for how many can reach him, the aim's ring where his
  shot is worse, an arrow down where his damage falls off. The red tiles of a big swing stay.
- THE FIGHT SAYS LESS (605(k) with 607): the talking cards, the hint line, the top strip and the bottom bar stand on a see-through tape
  backing (a third dark, scan lines through it), the letters pale with a black edge; the talking cards a size down (the photo 52 to 40,
  the line 14 to 12); the hint line 11 to 10 and no longer a paper receipt; the bar's tape strips gone. The phone (in the demo) is UI
  SIXTEEN's sweep and was not touched.

## 4. WHAT WOULD MAKE IT BAD (and the checks against it)

- Another big face: held by the gate (never wider than the old strip at his size, never more than three cells a face pixel).
- A flag: the bars are inset in a frame inside the face (skin on both cheeks and the chin), and the mouth cuts through them.
- A mouth lost in an empty bar: the dead part is dimmed colour with scan lines, never the mouth's ink; read off the glass.
- A word sneaking back: every look at the board (the staged frame, the first tap, the blow, a man breaking, AUTO for up to nine rounds)
  counts the page's tags and anything written on the board's canvas; a plant that wakes the words goes red.
- GATE: THE FACE, AND NO WORDS ON THE BOARD (gates/the_face_and_no_words_gate.js; F1 to F7, W1, K1, two plants).

## 5. AFTER (BUILD 12/12d)

- 13 of 13 men upright, sideways and on the laptop wear one face; 25 of 25 against the beasts and the machines; the dog too.
- Every bar drawn true and seen true on the glass: upright 33 of 33, sideways 33 of 33, laptop 33 of 33, beasts 64 of 64.
- Every mouth cell and eye seen on the glass on every face (the machines: no mouth, 4 of 4 eye cells).
- 22 x 24 points upright and sideways (k 2), 32 x 35 on the laptop (k 3); the old strip was 26 and 47 there.
- Words over the board: 0 at every look on every surface, 161 looks over five rounds of AUTO; the tape: HIGH > arrow, COVER > shield,
  ONLY 2 > two strokes, the aim > the ring, 60% > arrow down.
- The backings: hint line 0.34, top strip 0.30, bar 0.36, talking cards 0.34 (rule 607: 0.2 to 0.4).
- The real demo (a road fight off the town, his phone on): every face drawn, no word over the board, the talking card see-through.
- Pictures: records/target/FIGHT_SCREEN_FOURTEEN_THE_FACE_12_12.webp (12/11e, 12/12a, 12/12d side by side, upright and sideways, and
  the faces close).
