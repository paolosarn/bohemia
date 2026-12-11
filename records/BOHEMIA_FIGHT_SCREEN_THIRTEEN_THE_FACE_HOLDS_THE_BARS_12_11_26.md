# FIGHT SCREEN THIRTEEN: THE FACE HOLDS THE BARS (VAMILY rule 605; rules 591, 588, 556, 565, 499(h))

Paolo 12/11, first by voice (garbled): 'combine the smiley face with the armor and health for enemies and the armor for my
teammate... I hated that... two or three inside of the face... this is my design so it's eternally simple'. Then plainly:
'Combine face emoticon with stamina armor and health bars please'.

This record is committed BEFORE the build commit that cites it (rule 556(d)). Section 5 is filled in with the after numbers in the
build commit.

## 1. MEASURED BEFORE (main 027f228b1, the fight page, phone upright 390 x 844 at 3x, the still camera's own frame)

The driver tools/bohemia_fight_screen_the_face_holds_the_bars.js stages a real fight: six of his (YOU with the guard dog on his belt,
let go) against six brigands, every man's health, armour and wind set to a different amount, the nerve across every state.

- Over every man, TWO things: a strip of bars (armour, health, and on his men the wind under them) on a gold or rust rim, about
  18 x 13 points, and RIGHT of it a separate seven-cell face for his nerve, 14 points (rule 591's floor). 13 of 13 men: the strip and
  the face apart. The two together are about 36 points wide.
- A man is 49 points tall at this frame (manH), so the two things side by side are three quarters of a man wide, and the face of one
  man sits against the strip of the man beside him (YOU's face touches DESI's strip in the picture).
- The dog wears the same pair (DOGS ONE, rule 603).
- Picture: records/target/FIGHT_SCREEN_THIRTEEN_THE_FACE_HOLDS_THE_BARS_12_11.webp (before above, after below).

## 2. BATTLE BROTHERS FIRST (rule 499(h)): READ WHERE THE NETWORK ALLOWED

Source: the Legends copy of the game's scripts (github.com/Battle-Brothers-Legends/Legends-public at
a479c3bc82642f15e869ec9c69b177ad24ea4e8b), the vanilla behaviour it carries.

- THE HOVER CARD (read: mod_legends/hooks/entity/tactical/player.nut, getTooltip): five progress bars, in this order, each with its own
  icon and its own style: head armour ('armor-head-slim', ui/icons/armor_head.png), body armour ('armor-body-slim'), hitpoints
  ('hitpoints-slim'), MORALE as a bar ('morale-slim', its value the state, its text the state's name: Confident, Steady, Wavering,
  Breaking, Fleeing), fatigue ('fatigue-slim', counting UP what he has spent). Then the status effects as a list of icons.
- ON THE BOARD: the status sprites are the actor's (read: mod_legends/hooks/entity/tactical/enemies/zombie.nut calls
  this.addDefaultStatusSprites(), the vanilla function, compiled and not in the copy, then scales 'status_rooted'): the morale state
  is a SPRITE ON THE MAN, apart from his bars. The bars over a man on the board are the engine's: armour and hitpoints, two thin bars,
  his and theirs alike, fatigue never (recalled; FIGHT SCREEN 9's record, 12/6, read the same and found no fatigue over the men).
- So Battle Brothers keeps THREE separate things about a man (two bars over him, a morale icon on him, five bars on hover). It works
  on a big monitor with a mouse; on a phone the hover card does not exist and three small things over a man are three places to look.
- WHAT MADE IT GOOD: every bar is the same width for every man, so 'half' reads as half at a glance; armour always above hitpoints;
  the morale icon only shouts when it is not neutral. WHAT HE HATED in ours, which copied the split: two things over every man.

THE REAL WORLD: a car's dash puts fuel, temperature and speed inside ONE dial face, each its own needle and colour, because the eye
goes to one place. A security monitor's test card is a face and the signal bars at once (our analog horror line).

## 3. THE COOKED DESIGN (minute by minute, what he sees)

- The fight opens, the still camera frames it (rule 588). Over every man ONE badge: a square-ish face, rounded at the corners,
  13 x 13 cells (26 x 26 points at the still frame, never under 14), filled in his nerve's colour (green Confident, tan Steady,
  yellow Wavering, orange Breaking, red Fleeing; drafts of rule 591's), its eyes above and its mouth below, and ACROSS ITS MIDDLE a
  dark band holding the bars: the face is wearing its bars like a visor. A one-point rim round the face in his side's colour (gold his,
  rust theirs, brighter on the man acting and the man picked) and the board's ink round that, so it reads on sand and asphalt.
- HIS MEN: three bars in the band, ARMOUR (steel, head and body as one), HEALTH (green), STAMINA (blue, amber once it will not pay his
  blow, the slot dark red when nothing is left). THEIRS: two, ARMOUR and HEALTH (red), thicker. Each bar is the band's full width,
  each on its own dark track, so 'half' is half at a glance and an empty bar still shows where it was.
  ORDER: armour above health for everyone (Battle Brothers' order, and his two and their two match), stamina under them on his.
- THE FACE READS THROUGH THE BARS: the eyes in the row above the band, the mouth in the rows below it, the brows (Breaking) over the
  eyes. Grin, flat, crooked, frown under raised brows, the screaming mouth; a man with no nerve (the machines, the undead) wears the
  face with no mouth, grey. Breaking pulses on the beat, Fleeing blinks.
- KEPT: the changed face's pop (the whole badge twice the size for a beat), the broken man's scream (the shake, HIS WILL GOES, the
  state's word over him), the damage tick (what the blow took stays bright on his armour and health bars, then drains), the heal
  filling green, the first tap's blink of what the blow takes (on their bars, and on his own stamina bar).
- NOTHING ELSE FLOATS: the strip is gone and the face is no longer beside it. The small marks of other rules (how high he stands,
  a champion's skull, the shield cover, the locked door, the tent) hug the badge's edge as they hugged the strip's; the rounds' plate
  stands on the badge's top; the better enemy's chevrons over it.
- Dogs and beasts wear the same badge (rule 605(b)).

## 4. WHAT WOULD MAKE IT BAD (and the checks against it)

- Bars too thin to read inside a small face: the band is five cells tall, so three bars are two points each at the still frame
  (Battle Brothers' slim bars are about that), two bars three points. Measured off the glass, not assumed.
- A face nobody can read through the bars: the eyes and the mouth never touch the band (a face row between); read off the glass.
- A badge that eats the board: 26 x 26 at the still frame is smaller than the old pair (36 x 14 plus the gap between them).
- GATE THE FACE HOLDS THE BARS (gates/the_face_holds_the_bars_gate.js): one badge per man drawn, every man; every bar inside the
  face's box; three bars on his men who tire, two on theirs; each bar's fill as seen on the glass matches its amount; the face's
  eyes and mouth seen on the glass; never under 14 points, upright, sideways and on the cheap laptop, inside the still camera's
  frame; the damage tick and the changed face's pop still drawn; a plant (the bars drawn under the face) goes red.

## 5. AFTER (filled in by the build commit)
