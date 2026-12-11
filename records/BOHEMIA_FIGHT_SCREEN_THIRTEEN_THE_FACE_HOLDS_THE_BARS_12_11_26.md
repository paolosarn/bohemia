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

BUILT (slices/BOHEMIA_FIGHT.html, drawBadge and its rows beside NERVE_MARK; drawMan calls it where the strip was):
- ONE BADGE: BADGE_ROWS (13 x 13 cells, the band on rows 4 to 8, a face row each side of it), BADGE_FACE (each state's brows,
  eyes and mouth over them; 'None' the face with no mouth), BADGE (the band's dark, each bar's track, the grey of no nerve, the
  armour's steel, the health's green and red, the size step, Steady's quieter face). A cell steps up one size every 36 points of
  man (badgeK): 26 x 26 points at the still frame on the phone (the man 49 tall), 39 on the laptop's staged fight, 52 at a close
  camera (the man 133 tall). Measured first at one step every 24 points: 78 points on the close laptop camera, too much glass.
- THE BARS IN THE BAND: armour, health and (his men who tire) stamina, in device pixels, each on its own dark track the band's full
  width (20 points at the still frame); three bars 2 points tall each on the phone at 3x, two bars 3.3 points.
- KEPT: the changed face's pop (the whole badge twice the size for a beat), Breaking's pulse and Fleeing's blink on the beat, the
  damage tick (chipOn now draws on the badge's own bars), the heal filling green, the first tap's blink (their armour and health;
  his own stamina's price).
- THE STILL CAMERA HOLDS THE BADGE (rule 588 with 605(c)): measured, the top man's badge stood 52 points over the top of the
  glass on the laptop when the fight was framed close. badgeRise(z): the frame (fitBoth) and its measures (stillOff, allFramed)
  count the badge over his head as his.
- NOTHING NEW A FRAME (rule 512): the badge, its bars, the rim point, the nerve and the wind marks are kept on the man and written
  over each frame. Measured why: with a fresh object per bar per frame the wind gate's windOf timing read 1.02 and 1.47 us under
  the gate's load (its line is 1; main 0.77); written over, 0.54. windOf is asked half as often (barsTop no longer asks it).
- THE TAGS: a name tag, the state's word and the rest stand over the badge's ink (tagOver reads v._badge.top); the rounds' plate
  stands on it (barsTop is the badge's top); the better enemy's chevrons over it; the marks of other rules hug its sides.
- THE OLD 'WHO IS MINE' POINT (v._bar) is a point on the badge's top rim, left of the middle: no man in front reaches it and the
  rounds' plate stands on its ink. The pixel test of rule 164 item 17 was red on main (his 4 of 6: a man in front covered the
  old rim point); it is green on this build (6 of 6, 6 of 6).

## 5. AFTER (the same driver, the same staged fight)

- 13 of 13 men wear one badge, the dog too; the beasts' fight 13 of 13; the machines' four robots the grey face with no mouth.
  Upright, sideways and on the cheap laptop: every bar inside its face's box, under the eyes and over the mouth; 33 of 33 bars
  drawn to their amount and seen on the glass to a point and a half on each surface (64 of 64 with the beasts and machines);
  every face's colour seen, every feature seen upright and on the laptop; sideways, where the men stand closer than a badge is
  wide, 7 of 11 to 13 of 13 (a neighbour's badge over the edge of one).
- Smallest badge 26 points (upright and sideways), 39 (the laptop's staged fight); every badge wholly on the glass.
- The tick: a hit shows 4 points of health and 3 of armour bright on the bars; the pop: the badge at 2 and then 4 cells a cell
  for a beat; Breaking's three inks on the beat; the scream: one shake and HIS WILL GOES.
- The real demo, a road fight off the town, his turn: his three wear three bars, their three wear two, 26 points each.
- Picture: records/target/FIGHT_SCREEN_THIRTEEN_THE_FACE_HOLDS_THE_BARS_12_11.webp (before, after, a close look at his men, the
  demo).

GATE THE FACE HOLDS THE BARS 9/0 (new, gates/the_face_holds_the_bars_gate.js, in the suite, about 3 min; driver
tools/bohemia_fight_screen_the_face_holds_the_bars.js staged|beasts phone|side|laptop <out>; BADGE_PLANT: the bars drawn under the
face, F2 red). RE-AIMED: THE WIND OVER HIS MEN'S HEADS (W1, W2 in device pixels from v._wind; W3 the badge's top), A MAN'S NERVE
OVER HIM's auto leg (a dog wears his nerve: DOGS ONE's rule 603 and 605(b)) and its N4 (the phone's card read as soon as it shows
the state: a man set FLEEING runs on his own and his turn passed on at about 0.7 s, so one read at 700 ms raced it).
OTHER GATES ON THE LAST TREE: THE WIND OVER HIS MEN'S HEADS 7/0, A MAN'S NERVE OVER HIM 7/0, THE NERVE MATTERS 10/0, THE FIGHT
CAMERA HOLDS STILL 22/0, THE PC PLAYTEST: THE FIGHT 24/3 (ITEM 17 green here, red on main 4/6; the two roof-words legs red the same on
main; ITEM 12 red one run in two, a timing read), DEMO BUILD 25/0, PAGES PUBLISH 31/0. Pre-push pass green; full suite unmeasured
since this sha.

NO VOTE CARD (rule 580(d)): this is his own design built to his words, not an open look choice; it shows itself in this record,
the build stamp and the fight.
