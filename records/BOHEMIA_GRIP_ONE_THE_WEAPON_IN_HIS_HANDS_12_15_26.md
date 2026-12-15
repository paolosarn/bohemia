# GRIP ONE: THE WEAPON IN HIS HANDS (12/15/26)

Lane GRIP ONE (opened by the coordinator 12/15, session in the commit). Ask row 1225, a bug of VAMILY rule 149 (TWO HANDS) and rule 177
(WHAT YOU EQUIP IS WHAT YOU SEE IN THE FIGHT). Paolo 12/15: 'and just like all the weapons arent connected to hands and stuff and the two
handed weapons m not seeing two handed animations man its atrocious'. SMOOTH ONE owns how things animate (keys per second, timing, the
in-betweens, the clocks); this lane owns WHERE THE WEAPON IS (its grip on every key) and the TWO-HANDED POSES. Nothing here changes a
clock, a key count or a timing: only which key of which picture is laid where.

## s1 The ruler: his two hands, read off the rig (tools/bohemia_grip_one_the_hands.py, slices/rig_hold/grip_hands.json)

Every man in the fight is the rig's man (CesiumMan's skeleton, CHARACTER's and PORTRAIT's bodies on it), posed by COMBAT's and
ANIMATION's tools (one list of keys for every look) and rendered by DIRECTION's master rig (ortho, tilted 45 degrees, 57 px a metre, the
height stretched by 1/cos(tilt), the man on a turntable). So where his fists are on every drawn key and facing is a fact of the rig, not
of a picture. The tool poses the rig's man with every clip the fight draws (COMBAT's fight poses, then ANIMATION's held and melee keys:
their own pose steps, run, never copied; 34 clips, 5 seconds in Blender 4.2's Python) and reads both wrists through the master rig's
camera: the fist a hand's breadth on from the wrist (the props tools' own grip), in art pixels from the ground point under him (a look's
cell 'foot'), for a 1.72 m man (a look of another height scales by height_m / 1.72), and which hand holds the thing on each key (the props
tools' own holds: the right fist, both hands, the left fist for a bow). Checked against his own body sheet: both fists land on the drawn
hands in all eight facings (the overlay is in s5).

## s2 Measured first (before anything changed), from his late save

Tool: tools/bohemia_grip_one_the_grip_in_his_hands.js. His late save (day 52, 44,000 batteries, ten killers), a road fight off the town,
his twelve men handed his killers' kit (greataxe, pump shotgun, lever rifle, warbrand, snub revolver with a car door, boar spear, a
cleaver with a riot shield, pike, scoped deer rifle, falchion, two-handed mace, light crossbow), the road's men put in the enemy types
(the hired gun, the water cutter, the mechanic, a runner, the heavy, a house hook, a watch neighbour, a flock faithful, a taker, a casino
doorman) each with a real weapon of every kind (a sledge, a pike, a handgonne, a greataxe, a revolver, a blade and a kite shield, a lever
rifle, a bow, a long blade, a scattergun, a cleaver), AUTO, 30 s. The fight's own recorder (__GRIP_ONE__, window.__GRIP_REC) logs every
draw of every weapon layer: the key his body is on, the key and the man the weapon was rendered on, the shift it was laid with, and the
gap between the weapon's grip and the fist that holds it (both fists for a two-hander). Art pixels (on the laptop 1 art px = 1.27 CSS px).

THE WAY IT WAS (window.__GRIP_OLD), laptop 1920 x 1080, per weapon kind: mean gap / worst gap / both hands on a two-hander:

| kind | mean | worst | both hands | where it floated |
|---|---|---|---|---|
| two-handed sledge | 7.3 | 21.9 | 569/890 | laid on his bare stance, T2Idle on Stand, W |
| long blade (claymore) | 16.2 | 22.7 | 47/235 | laid on his bare stance |
| pike, pitchfork, halberd | 8.4 | 21.1 | 575/988 | laid on his bare stance |
| greataxe, felling axe | 3.0 | 19.7 | 575/685 | in cover he ducked BARE-HANDED (CoverBare) with the axe floating at the knee's height |
| bow | 17.4 | 18.6 | - | laid on his stance from the kneeling key |
| riot shield (laid) | 31.8 | 36.5 | - | laid by his feet onto a stance whose left arm hangs |
| one-hand cleaver, machete (laid) | 0.9 to 1.9 | 6.5 to 32.6 | - | laid from YOU's one-hand low ready onto his walk |
| shotgun of the caravans' men (hired guns, water cutters) | 3.4 | 6.4 | 1/570 | cut out of the caravans' sheet in the wrong cell size |
| guns of his crew, one-handers on his own keys | 0.0 to 0.9 | under 2.5 | - | held (rendered in his hands) |

THE CAUSE, four things:
1. A TWO-HANDER ON A MAN WITH NO TWO-HANDED KEYS OF HIS OWN. Of the 214 kinds of man the fight draws, 152 have no two-handed keys of
   their own (all 76 enemy types, 54 of the valley's rolled men, the 22 bosses' bands). For them the fight returned 'as before' and LAID
   the axe, the sledge, the long blade from YOU's two-handed key onto his own fight sheet's stand and walk (the arms hanging and swinging),
   moved only by the difference of their FEET: the weapon in the air 15 to 40 pixels from either hand, never two hands.
2. HIS BARE IDLES UNDER A THING IN HIS FIST. A man standing with a thing his own keys could not hold played the bare idles (scratching,
   smoking, tugging his strap, looking about) with the thing laid over them: the hand that holds it is busy scratching.
3. THE KNEE IN COVER WAS BARE. A man in cover with a two-hander and no keys of his own ducked bare-handed (CoverBare, 'the hands tucked
   in') with the thing laid on the knee's key; a laid bow or a shield on a man who cannot kneel was laid from the kneeling key.
4. A GANG'S GUN CUT IN THE WRONG CELL. Every rolled man, enemy and boss draws his gang's (or his reference look's) gun sheet, rendered on
   that man at 1.72 m. Ten looks (the caravans' three rolled men, four water cutters, three hired guns) stand in a 147 x 166 cell while the
   caravans' gun sheet is cut in 144 x 170: their gun was cut at x = column x 147 and y = row x 166 off a sheet laid out in 144 x 170, so
   the gun came from the wrong place on the sheet, 3 to 6 px off at the low ready and worse up the sheet. And every borrowed gun sat by the
   reference man's height, not his (1.60 m to 1.86 m: up to 3 px at the shoulder).

## s3 The build (slices/BOHEMIA_FIGHT.html __GRIP_ONE__, with its hooks in __WHAT_A_MAN_HOLDS__, __WHAT_HE_CARRIES_IS_DRAWN__,
## __EVERYBODY_IDLES__ and the six guns)

- THE SHIFT INTO HIS FIST (gripShift): a layer off another man's render is laid by the difference of the two men's FISTS on those two
  keys (his body's key, the weapon's key), never of their feet: the right fist for a grip and the rear hand of a two-hander, the left for
  a shield's forearm and a bow. Whole pixels (the art stays on its grid). Every borrowed thing: the held things off his gang's or YOU's
  sheets, the shield arm's own pistol, the laid shield and bow, the gang's guns on the grid and on the held clips.
- TWO HANDS ON A MAN WITH NO TWO-HANDED KEYS (gripTwoClip): every man's fight sheet already has the long gun's two-handed keys (COMBAT's
  carry: the rear hand on the grip, the left hand on it a span on), and the two-handers' layers hold the thing on those same keys
  (Carry, CarryWalk, Aim, Hit, CoverLong, CoverHit): standing he holds it across him in both hands, walks it at the low ready, a spear or
  a pike is driven forward in both hands (Aim), a sledge, an axe or a long blade (no picture on the drive's keys) is a step in with it
  levelled in both hands, the hurt keeps it in his right fist as he is rocked, and on one knee in cover (a man with a knee of his own)
  he holds it across him. YOU's render on that key where his gang has none (YOU holds every two-hander on every key; it is in his kit for
  the open, ARMS ONE's rule). A man with no held sheets at all now goes through the same keys (it was only 'as before').
- NO BARE IDLE WITH A THING IN HIS FIST: a man holding a thing or a shield never scratches, smokes or tugs a strap with that hand; he
  stands on his own stand key, the thing in his fist.
- A STANDING BODY IS NEVER GIVEN THE KNEEL'S KEYS: a laid bow or shield on a man with no knee of his own is laid from the standing keys.
- THE GANG'S GUN IN ITS OWN CELL: cut in the cell of the sheet it is on, laid into his fist (the ten caravans' looks); the punch's flash
  is on him where the gun is borrowed.
- THE MEASURE IS IN THE FIGHT: gripBody (every body draw says its key), gripLayer (every weapon layer says whose render, which key, which
  shift), window.__GRIP_REC on: the gap per weapon kind, path, the two keys and facing. Off, it costs nothing.
- Plants: window.__GRIP_OLD (the way it was), window.__GRIP_PLANT_PX (every borrowed layer that many pixels off his fist).
- No VOTE card (rule 580: a fix, not his look or sound choice).

## s4 After (BUILD 12/15zm - THE WEAPON IS IN HIS HANDS)

THE SAME FIGHT, laptop 1920 x 1080, 30 s on AUTO, the road's men in the enemy types (records in the session's scratch, numbers here):

| kind | mean | worst | both hands on a two-hander |
|---|---|---|---|
| two-handed sledge | 0.43 | 0.5 | 1011/1036 (the 25: the hurt's keys) |
| long blade (claymore) | 0.09 | 0.1 | 1728/1765 |
| pike | 0.43 | 0.5 | 1249/1249 |
| greataxe | 0.06 | 0.6 | 1271/1274 |
| bow | 0.54 | 0.6 | - |
| riot shield | 0.5 | 0.7 | - |
| car door | 0.53 | 0.5 | - |
| one-hand cleaver, machete, spear | 0.15 to 0.41 | 0.5 | - |
| shotgun of the caravans' men | 0.3 | 0.7 | 1035/1110 (the 75: the club and the hurt) |
| lever rifle, pump shotgun, scoped deer rifle (own guns) | 0.28 to 0.43 | 0.9 | 995/1010 and up |
| snub revolver | 0.52 | 0.9 | - |
| the zip gun, the switched pistol ('dagger' row) | 0.48 | 2.4 | 2004/2004 |

THE OTHER TWO GLASSES, the same fight, 30 s on AUTO (17 weapon kinds each; on the phone upright one art px is 0.5 CSS px, sideways
about the same, on the laptop 1.27):

| glass | the way it was: worst gap, worst kinds (mean) | two-handed draws in both hands | now: worst gap | both hands |
|---|---|---|---|---|
| phone upright 390 x 844 | 41.1 art px; riot shield 28.0, bow 17.4, sledge 10.2 | 2,189 of 3,965 | 1.8 | 4,071 of 4,126 (the rest the hurt's keys) |
| phone sideways 844 x 390 | 32.6; bow 23.6, riot shield 16.5, pike 8.4 | 1,081 of 1,559 | 2.4 | 1,887 of 1,913 |
| laptop 1920 x 1080 | 36.5; riot shield 31.8, bow 17.4, long blade 16.2 | (s2) | 2.4 | as the table above |

THE BENCH (tools/bohemia_grip_one_the_bench.js: the fight's own drawing code, one man on a clean square, every facing and every move;
16 cases: the three kinds of man with every weapon kind; 1,139 weapon draws a glass): worst 2.9 art px on all three glasses; both hands
on 576 of 576 two-handed keys (the hurt's apart); 0 of 1,024 cells where the weapon drawn alone touches nothing of his body. The way it
was: worst 53.9, both hands on 189 of 544.

## s5 Pictures (records/target/grip_one/)

- GRIP_ONE_BENCH_BEFORE_AFTER_*.jpg: the bench, the way it was above now (the hired gun with a sledge, a mechanic with a long blade, a
  church man with a greataxe, the water cutter's bow), stand, walk and the blow, every facing.
- GRIP_ONE_THE_RULER_YOU.png: the rig's fists (red the right, blue the left) on his own fight sheet, eight facings, six keys.
- GRIP_ONE_FIGHT_HIS_LATE_SAVE_PORTRAIT.jpg, _LANDSCAPE.jpg, _WIDESCREEN.jpg: the real road fight off his late save on this build, AUTO,
  20 s in, on each glass (his killers' kit; the road's men in the enemy types: pikes and long guns in both hands, the riot shield on the arm).

## s6 The gate: THE WEAPON IS IN HIS HANDS (gates/the_weapon_is_in_his_hands_gate.js)

H1 the grip in his fist within 3 art px on the bench at each of the three glasses; H2 both hands on every two-handed key but the hurt's
(and a gun's club at one tile); H3 the pixels alone: every weapon drawn by itself touches his body drawn by itself; H4 a real fight on AUTO
from his late save: every kind's mean under 1 px, worst under 3, nothing laid on a bare idle; P1 planted __GRIP_OLD red; P2 planted six
pixels off red. --quick: the laptop only, half the bench. RAN on this build: 12 passed, 0 failed (H1 2.9 / 2.9 / 2.9 art px worst; H2
576/576 each glass; H3 0 floating of 1,024; H4 17 kinds, none off, none laid on an idle; P1 worst 53.9, both hands 189/544; P2 6.5).
OTHER GATES ON THIS TREE: THE THING IN HIS HAND 29/0, WHAT A MAN HOLDS 19/0, DEMO BUILD 25/0, EVERYBODY IDLES 39/2 (P1 the idles never
rendered for the enemy types and bosses, R5 four rolled men's map stills: neither touches the fight's hands; not this lane's).

## s7 What is NOT done, named (the next line of this row)

- THE HURT'S TWO KEYS keep a two-hander in the right fist as the blow rocks him (COMBAT's Hit for the long gun, the two-handers' T2Hit
  is that same key): no two-handed hurt exists on any body. Needs a new body key (the rock with both hands kept on the haft) rendered on
  every look and the things rendered on YOU's.
- THE SWING of a sledge, an axe, a long blade on the 152 kinds of man with no two-handed keys of their own is now a step in with it in
  both hands, not the overhead blow the 62 with their own keys have (T2Swing). Needs their bodies built (RUN TWO's and CHARACTER's
  build-one) and T2Swing rendered on each (3 keys x 8 facings), packed into their melee sheets.
- A GUN'S CLUB AT ONE TILE is brought down in the right fist (COMBAT's guns tool, ours.gun_club): one hand by its own art.
- THE DIE: a weapon is gone when he falls (COMBAT's ruling: only in the fall is it gone); nothing of this lane's.
- A GUN'S OWN IDLES (checking it, shifting the grip) are his own renders: in his hands by construction, their hands not on the ruler.

## s8 Lines

- [bb the brother's sprite] Battle Brothers lays the weapon and the shield as their own sprites on the body at the body's hand, per body
  and per pose, and a two-hander is drawn in both hands on every pose it has. Ours now lays every borrowed weapon by the fist, on the key
  the body is on, and a man with no two-handed keys of his own takes the long gun's two-handed keys every body has.
- [analog horror] A weapon floating a hand's breadth off a man read as a tape that slipped between two layers. Now the weapon and the hand
  are one shape on the tape, and the only thing that slips is what the tape does on purpose.
