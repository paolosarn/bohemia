# GRIP TWO: THE END OF THE BARREL, AND THE SHIELD ON HIS ARM (12/16/26)

Lane GRIP TWO (opened by the coordinator 12/16, VAMILY rule 668's round). Ask rows 1302 (the muzzle) and 1301 (the shield).
Paolo 12/16: 'you have no idea what the end hole of a gun is you keep having muzzle flash not at the end of the gun its insane ur
breaking my fucking heart' and 'mfs dont be holding their shields correctly'. Built on GRIP ONE (BUILD 12/15zm, the weapon in his
hands, slices/rig_hold/grip_hands.json) and GUNS ONE (BUILD 12/16b/c, the shield's save); SMOOTH ONE's clocks untouched (no key count,
no timing changes). This lane owns WHERE A WEAPON AND A SHIELD SIT ON THE BODY AND WHERE A SHOT LEAVES THE GUN.
SHIPPED: BUILD 12/16n - THE FLASH LEAVES THE BARREL (s1 to s8, ask row 1302). THE SHIELD ON HIS ARM (ask row 1301) is the next build.

## s1 Measured first: where the flash was drawn

The flash at the barrel (__EVERY_SHOT_IS_FELT__, FIGHT SCREEN 11/14) was drawn at a GUESS: forward of the man's feet along the line to
his target by a share of his height (DB.shot.barrel.forward), up from his feet by another share (barrel.up), the same three numbers for
every pistol, rifle and shotgun, whatever the gun looked like, whichever key of his aim he was on, whichever way the picture faced.
The street lit by the shot (__THE_FIGHTS_WEIGHT__'s ground light) sat at another guess (a third of his height along the line). No smoke
and no line of the round is drawn in the fight: there was nothing else to move (a bullet is not seen in flight; realism first).

THE MEASURE (tools/bohemia_grip_two_the_muzzle_in_the_fight.js): his late save (day 52, 44,000 batteries, ten killers), a road fight off
the town, every man on BOTH sides handed a gun with a drawn barrel (the class pistols, rifles and shotguns, the six own guns, a revolver
behind a car door; the road's men put in every kind of look: the enemy types, the gangs' rolled men, the crew's), AUTO, 40 s; on every
frame a flash is drawn, the fight's own recorder logs where the flash leaves from, where the guess would have put it on that same
frame, and where the barrel he is drawn holding ends (below). Three road fights a glass, each its own boot and band, the kit turned by
the fight's number. Art pixels (one pixel of the man's own picture; on the phone upright one art px is about 0.57 CSS px).

| glass | flash frames measured | THE GUESS (before): mean / median / 95 in 100 / worst | NOW: mean / median / 95 in 100 / worst |
|---|---|---|---|
| phone upright 390 x 844 | 132 | 21.8 / 21.7 / 36.8 / 40.2 | 0.24 / 0.24 / 0.36 / 0.42 |
| phone sideways 844 x 390 | 146 | 20.2 / 20.6 / 36.9 / 58.4 | 0.25 / 0.24 / 0.39 / 0.45 |
| laptop 1920 x 1080 | 148 | 20.7 / 22.1 / 37.7 / 39.7 | 0.30 / 0.32 / 0.50 / 0.54 |

Of the 430 flash frames, 232 left a class gun on the grid, 168 an own gun (YOU's pictures moved onto the man), 26 a held long gun from the
knee, and 4 were a drone in a man's hands, which has no barrel (s7); 8 were hidden muzzles, drawn under the man. The guess's frames are the
same frames, so before and after are one fight each, never two.
THE PHONE'S SPEED (rule 668; tools/bohemia_coordinator_phone_fps.js, phone upright at CPU x4, pixel ratio 3, a road fight on AUTO), three
runs each, alternated: before 7.9, 8.1, 6.3 fps; after 7.3, 7.0, 6.5. The spread inside each side is larger than the gap (the map, which
this build does not touch, read 11.6 to 20.1 over the same runs), so the cost was timed inside the fight instead: muzNote and muzUnder
together took 15.2 ms over 173 frames at CPU x4 (0.09 ms a frame, the timer's own cost inside it), under a tenth of a percent of a 116 ms
frame. THE FLASH COSTS NO FRAMES (the solo frame-counting gate) went red once on this build with even its no-flash frames 20 percent
down (the box), and 5/0 on the re-run; main's fight 5/0.
By kind on the phone upright (the guess's mean, now's mean): pistols 23.1 -> 0.24, rifles 22.6 -> 0.27, the held long guns from the
knee 21.4 -> 0.22, shotguns 17.4 -> 0.19. The guess was a whole forearm to a whole gun's length off: in the air beside him, on his
chest, past the end of a short pistol, behind the hands of a long rifle.

## s2 The ruler: the end of every barrel, off its own picture (tools/bohemia_grip_two_the_muzzle.py, slices/rig_hold/gun_muzzles.json)

Every gun the fight draws is a picture of the gun alone, rendered in a man's hands with his body as a holdout (COOK's and COMBAT's guns
tools), cut into cells: the class guns on the grid (fight_rig/<look>_guns.webp, 28 sheets), the held guns (rig_hold/<look>_guns.webp: the
pistol up, the long gun from the knee), the six own guns (fight_rig/own_guns/*: YOU's pictures moved onto every man) and the shield
arm's pistol (rig_melee/you_props_s1.webp). For every picture a shot can be drawn on (the grid's Aim, the held PAim, CoverPistolAim and
CoverLongAim, the shield arm's SAim: 5,055 pictures in 647 sets of eight facings):
1. THE ART: the gun's own pixels; the muzzle is the gun pixel farthest from the gun's own middle on the side he faces (a stock or a grip
   runs back, the barrel forward), its end cap the pixels within a pixel and a half of that reach, their middle: the barrel's last
   pixel along the bore. (GRIP ONE's fist is not the reference: on the held pistol keys it sits a few pixels past the drawn hand.)
2. THE RIG: one key of one gun is one pose turned on the master rig's turntable to eight facings, so the muzzle's offset from GRIP ONE's
   fist is ONE 3-D vector seen through eight known projections (tilt 45 degrees, the height stretched by 1/cos(tilt), 45 degrees a
   facing: GRIP ONE's tool's own numbers). It is fitted by least squares to the facings where the art shows the end (a facing cut short
   by his body dropped while it misses by more than 2 px). Where both show the end they agree: median 0.31 px, 95 in 100 within 1.36.
3. WHERE BOTH ARE THERE, THE DRAWN BARREL WINS. The rig fills only what the art cannot show: a muzzle his body hides (facing away: 280
   pictures, the flash goes UNDER him, his shape against it) and a small gun seen end on (the rig's point on the gun's own pixels). A fit
   that lands in empty air past the drawn barrel loses to the barrel (the first cut let it win and the bench caught a pistol's flash
   3.6 px past its end, the caravans' pistol facing south-east).
Each entry: [mx, my, bx, by, gy] (+ [1] when hidden): the muzzle in the cell's pixels, the bore on the glass, the ground under the
muzzle. 152 KB, read once when the first gun is drawn. Its contact sheets (body, gun, fist, muzzle; hollow where the rig filled it):
python3 tools/bohemia_grip_two_the_muzzle.py sheet <out.png> [set ...].

## s3 The build (slices/BOHEMIA_FIGHT.html __THE_END_OF_THE_BARREL__)

- EVERY DRAW OF A GUN PICTURE NOTES ITS MUZZLE (muzNote): the grid's class gun (blitManCells), the held gun (holdDraw, the cell as handed
  back: CELLS.pairI, so a man held back a frame on his last cell notes that cell), each own gun (ownGunDraw), the shield arm's pistol
  (meleeDraw's lay: the own gun or the props sheet's), each through the very shift it was drawn with (GRIP ONE's fist, a gang's cell,
  YOU's picture moved onto him), in device pixels from his ground point (UI.manBase). Nothing new is drawn for it; a lookup a gun draw.
- THE FLASH LEAVES FROM IT (shotBarrel): the noted muzzle of the gun he is drawn holding on this frame (or a moment ago, 250 ms, while a
  held-back cell stands in); its tongue along the measured bore, not the line to the target; its square pixels on a grid that runs from
  the muzzle itself (it was the glass's grid, up to a pixel off). The guess stays only where no picture is noted (nothing measured off).
- A MUZZLE HIS BODY HIDES FLASHES UNDER HIM (muzUnder, in blitMan before his kept picture is laid): facing away, the flash bursts out
  round his head and shoulders from behind.
- THE STREET IS LIT UNDER THE MUZZLE (wFlareGround): the ground point under the barrel's end, from the rig.
- Plants: window.__MUZZLE_OLD (the guess), window.__MUZ_PLANT_PX (every muzzle that many art px off). window.__MUZ_REC logs every flash
  frame (the measure, the gate).

## s4 The bench (tools/bohemia_grip_two_the_bench.js): the gun's own pixels on the glass, against the flash

The fight's own page and drawing code, one man on a clean square sized to him, a shot forced: fourteen men (every way a gun is drawn:
an enemy type's class pistol, rifle and shotgun off his gang's cell; a rolled man's held pistol and long gun; the six own guns; the
shield arm's pistol, own and props), the shot's three keys standing and one from the knee, eight facings. THE PIXEL LEG IS INDEPENDENT
OF THE TABLE: the gun is drawn again ALONE through the same draw (only that one cell let through), its barrel's end found off the glass's
own pixels, and set against where the flash left from.

| glass | flashes | at a noted muzzle | visible end: mean / 95 in 100 / worst (art px) | hidden: drawn under him |
|---|---|---|---|---|
| phone upright | 448 | 448 | 0.38 / 0.74 / 2.79 | 19 / 19 |
| phone sideways | 448 | 448 | 0.36 / 0.70 / 2.98 | 19 / 19 |
| laptop | 448 | 448 | 0.39 / 0.79 / 2.61 | 19 / 19 |

The way it was on the same bench (window.__MUZZLE_OLD): worst 33.0 art px, mean 13.3. The worst now (2.6) is a snub revolver seen end
on facing north-west, a gun four pixels long whose end cap is itself a pixel and a half wide.

## s5 The gate: THE FLASH LEAVES THE BARREL (gates/the_flash_leaves_the_barrel_gate.js, in the suite)

T1 the table is the art (the tool's check: every picture, every number as measured now); B1 the bench at the three glasses (every flash
from a noted muzzle; mean under 1, 95 in 100 under 2, none over 3 art px off the barrel's end read off the glass; every hidden one under
him); F1 a real fight off his late save on AUTO, every man armed: every flash frame at the muzzle he holds, none at the guess;
P1 planted the guess (B1 red: worst 33.0), P2 planted four pixels off (B1 red: worst 4.5), P3 planted a stale table (T1 red).

## s6 Pictures (records/target/grip_two/)

- GRIP_TWO_FLASH_BEFORE_AFTER_<glass>.jpg: the flash's first frame read off the fight's own glass in the frame it was drawn, a road fight
  off his late save, eight shooters a glass: the guess (top) and now (bottom).
- GRIP_TWO_BENCH_<glass>.jpg: the bench, the flash on every facing and key (red: from the muzzle; blue: hidden, under him).
- GRIP_TWO_GLASS_<glass>.png: the whole glass at a flash, each glass.

## s7 Found on the way, not this lane's

- With men's looks swapped mid-fight (the measure's own setup, as GRIP ONE's), drawPortrait throws 'drawImage ... not of type' from the
  opening line and the bar (8 throws in 2 of the fights): seen only under the swap in these runs, not checked without it; named for
  FIGHT SCREEN, no ask row until it is seen in a fight nobody tampered with.
- A drone in a man's hands (charge_drone, scout_drone: class 'throwing', FIGHT.isGun true) fires the gun's flash and white with no barrel
  to leave from: the guess. Not a gun; the measure leaves the drones out.

## s8 Lines

- [bb the brother's sprite] Battle Brothers lays a weapon as its own sprite on the brother (GRIP ONE's line); where its handgonne's fire
  is anchored was not checked here. Ours anchors the fire on the weapon's own picture: the end of the barrel read off every picture a
  shot is drawn on, five thousand of them, the hidden ones filled from the rig.
- [analog horror] A flash hanging in the air a hand off the gun read as the tape double-printing. Now the gun and its fire are one shape on
  the tape; facing away, the fire burns round his silhouette, the shape the tape keeps.
