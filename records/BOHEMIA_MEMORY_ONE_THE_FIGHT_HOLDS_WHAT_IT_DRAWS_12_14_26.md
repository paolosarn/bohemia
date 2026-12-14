# MEMORY ONE: THE FIGHT HOLDS WHAT IT DRAWS (12/14/26)

Lane MEMORY ONE (session_01GKDyuv6Y1b1y4z3E4UDR6k). Ask row 1170, the memory half (the bug half was BUILD 12/14d, THE MEN FROM CAMP
ARE DRAWN: records/BOHEMIA_MEMORY_ONE_THE_MEN_FROM_CAMP_12_14_26.md).
Paolo 12/14 on his iPhone: 'when i use the formation that people like showed up invisible bro was mad strange'.
The coordinator's brief: measure a full company's fight; every people sheet the size the fight draws a man and only the moves a man uses;
release what a fight loaded when it ends; never decode what is not on the glass; a gate under a budget set from the measurement (aim well
under half), planted red with the old sheets; nothing may look worse, compared side by side in real pictures.

## 1. MEASURED FIRST (tools/bohemia_memory_one_the_fight_people.js)

His late save (day 52, twelve men, the coordinator's seeding), a road fight off the town against the road's band (23 on the board), the
real fight page on the demo, 390 x 844, 60 s on AUTO; every decoded picture of every frame counted (the crash hunt's counters armed before
the page), every draw of a sheet read through the fight's sheetDraw.

THE OLD WAY (--whole): the fight's frame peaked at 414 MB of pictures (bitmaps 346, canvases 69). At the end of the minute: idle sheets
100 MB, held (pistol, cover, reload) sheets 68, the body atlases (fight_rig, already packed) 62, melee sheets 24, the ground 11. The map
under the fight: 147 MB (canvases 72, pictures 60, bitmaps 15).

WHAT THE MEN DREW in that minute: from 17 MB of cells out of about 240 MB of those sheets (the held sheets 5.5 of 84, the idles 3.2 of 62,
the bodies 5.5 of 61, the melee 3.1 of 32). Each of those sheets is EIGHT FACINGS of every move a look has; a man in a fight faces two or
three ways.

THE PIXEL SIZE IS ALREADY RIGHT. The sheets are at the fight's own pixel (the ruler: 98 px a 1.72 m man, the 112 box); on his 3x phone the
fight draws each art pixel about 3 device pixels wide (rigScale), on a 1x laptop about 1. A smaller sheet would draw him blurred or chunky.
So nothing was resized: the saving is in holding only the cells he draws.

ALREADY DONE BY EARLIER LANES (checked, kept): the body sheets are packed atlases (RUN 10/25); a dead man's look is cut to the cells he lies
in (COMBAT SIX 11/27); held and melee sheets not drawn for 20 s are closed (COMBAT 10); every bitmap and canvas the fight made is let go
when it ends (__fightLetGo, before the frame is emptied). The coordinator's 436 MB was the sheets counted whole (3600 x 1288 each).

## 2. THE BUILD (slices/BOHEMIA_FIGHT.html __THE_FIGHT_HOLDS_WHAT_IT_DRAWS__, engine/bohemia_idles.js)

- The held (rig_hold), melee (rig_melee) and idle (rig_idles) sheets are held as PACKED SHEETS OF THE FACINGS a man of that look has been
  drawn in: the file decoded off the glass, the cells of the wanted facings copied into a small atlas, the file's picture let go. Every move
  of a facing comes with it, so a new move in a facing he holds is already there.
- Each cell keeps one place for the whole fight (its slot of a grid), so every reader that already knows the fight's packed sheets (the
  night, the hurt, his armour's line, a named piece's finish, the red flash) reads it unchanged; a grown sheet carries the night's id, so a
  night cell made once stays its answer.
- A cell not held yet: HIS LAST CELL FOR A MOMENT (up to 400 ms; he turns a few frames late, never pops), one answer for the whole man in
  a frame (his body held back holds his gun and his things with it); with no last cell, the caller draws him AS BEFORE (his still, his
  carry, the fight sheet's own clip), the way every man has been drawn until these sheets came in since they were made.
- HE TURNS: his new facing is asked at once on every sheet he has been drawn from and on his held sheet and its guns; the facing he stands
  in stays held while he faces it. A sheet a man is waiting on goes before one asked ahead; six decodes at a time.
- ONE FACING FOR THE WHOLE MAN: a new facing is his only once every sheet he was drawn from a moment ago has it too (else his last cells
  hold), so his body and his gun or his thing are never drawn in two facings at once.
- The end screen sweeps the cells every frame it rests, so a facing that was on its way when it came up goes as it lands (THE FIGHT HOLDS
  WHAT IT SHOWS H6 caught four left the first time).
- The copy of a facing's cells into its small sheet is the one part on the page's own thread: timed (window.__CELLS.ms, msMax).
- A facing not drawn in 10 s goes at its sheet's next decode; a sheet not drawn in 12 s goes; every one goes under the end screen.
- engine/bohemia_idles.js asks root.BOHEMIA_IDLES_CELL for a cell when a page hands it one (only the fight does); every other page reads
  its idles as before.
- window.__SHEETS_HELD_WHOLE = true is the old way (the gate's plant).

## 3. AFTER (the gate's own run, the same late save, the same road fight, 23 men, AUTO, 390 x 844)

| | the whole sheets (old) | held cells (new) |
|---|---|---|
| people's pictures at the peak | 307 MB (bodies 90, idles 93, held 91, melee 33) | 177 MB (bodies 94, held 50, idles 18, melee 16) |
| the fight's frame, all pictures, at the peak (the tool, 60 s) | 414 MB | 244 to 269 MB |
| a man with no body sheet, after 8 s | 0 | 0 (20 samples) |
| drawn as before (a man-layer on a frame), after 8 s | 226 a minute | 412 a minute, and 172 held back on his last cell instead |
| the same frame, held cells against whole sheets | | 0 pixels differ outside the frame's own noise (a torn man's static) |

THE LAST RUN on the shipped code (the gate, 390 x 844): the people's pictures 165.8 MB at the peak (bodies 93.8, held 44.9, idles 12.1,
melee 14.8) against 333.2 MB the whole sheets in the same fight: 50%. Drawn as before 360 a minute against the whole sheets' 278 (1.3
times), 160 held back on his last cell; 296 facings built, none failed; the copy on the page's thread 548 ms over the 40 s (1.9 ms a
build, the longest 15.2 ms); the same glass to the pixel (0 outside the frame's noise); no man without his body.

The first run's people's pictures were at 58% of the old peak; the held, idle and melee sheets alone at 25% (84 MB against 217). The bodies (94 MB,
whole, the fallback every other sheet draws him from) are the rest: section 5. Drawn as before about twice as often as the old way: the old
way met each held, melee and idle sheet's first use (and each again after 20 s unused) as before; the held cells meet each first use of a
FACING as before, unless his last cell is there to hold (most are). The tool's runs, 60 s each: 150 to 190 a minute against about 140.
Pictures side by side (held left, whole right, the same frame drawn back to back): records/target/memory_one/held_vs_whole_phone_portrait.webp,
held_vs_whole_phone_landscape.webp, held_vs_whole_widescreen.webp (the only pixels that differ are a torn man's static, new every draw).

THE OTHER FIGHT GATES, run on this build and on main's own fight: A MAN IS DRAWN ONCE 14/3 both (M2, M3, M2n red on main too); THE DEAD
FALL WITH THEIR ARMOUR ON 15/5 both; EVERY WEAPON SHOWS 8/7 both; THE FIGHT DRAWS WHAT HE WEARS 16/4 both (P5 'main 0/8' and H2 red on
main too); THE FIGHT HOLDS WHAT IT SHOWS 13/0; THE MEN FROM CAMP ARE DRAWN 6/0.

## 4. THE GATE: THE FIGHT HOLDS WHAT IT DRAWS (gates/the_fight_holds_what_it_draws_gate.js), 6/0 on 390 x 844

G1 THE BUDGET 200 MB (165.8 held, 333.2 the whole sheets in the same run); G2 NEVER AS NOTHING (0 in 20 samples); G2 RARELY AS BEFORE
(at most 3 times the whole sheets' own rate in the same fight, 300 a minute allowed: 360 against 278); G3 AS SHARP (0 pixels); A1 no
throw; P1 PLANTED (__SHEETS_HELD_WHOLE): 333.2 MB, red. The budget is 200 MB, not half: half waits on the bodies (section 5), and the gate's budget
comes down with them.

RE-AIMED with it (their own words kept; each now counts the held cells where it counted the whole held sheets): A MAN IS DRAWN ONCE M4 (a
held sheet in hand is a bitmap), AUTO AT 4X NEVER CRASHES A4 (the night of a held sheet's cells, the same pixels as the whole darkened
sheet), THE FIGHT HOLDS WHAT IT SHOWS (the men's pictures in the fight and at rest), EVERY WEAPON SHOWS (its walk names a thing by its
cell's place on the file, so it draws from the whole sheets, the same pixels by G3). The fight's own report FIGHT_PICS counts the cells as
pose sheets, a swept cell sheet as one let go.

AUTO AT 4X NEVER CRASHES, run on this build and on main's own fight (the driver's BOHEMIA_SERVE_OVERLAY, the same box, alone): A2, A3
and A6 are red on BOTH the same way (the frames' middle 33.3 ms against its 20 ms, AUTO's think 164 to 237 ms against 150: this box at 4x,
pre-existing, not this build); the pictures the fight held are lower on this build in every one: A2 285.5 MB against 352, A3 317 against
374, A6 255.6 against 336.9, and the tab at the fight's peak 1,830 MB against 1,970. A4 (the night of a held sheet, now its cells) the
same pixels, 0 channels differ.

## 5. WHAT IS LEFT (named, not done)

- The body atlases (fight_rig, 62 to 70 MB) are the universal fallback every other sheet draws him from while a cell comes; holding them by
  facing needs a man never drawn as nothing on a turn (his last body cell held until it lands), and every reader of UI.imgs['fight_rig/...']
  (the dead's cut, his fall's line, the camp laying the dead, the made man) taught it. Next.
- The board's two baked canvases (the ring 3200 x 1979, 24 MB; the board 3200 x 1696, 21 MB) are COMBAT's ground; the glass shows them
  only zoomed out, at about a third of their pixels on his phone.
- The map under the fight (147 MB) is WORLD's (ask row 751).
