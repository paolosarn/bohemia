# MEMORY ONE: THE MEN FROM CAMP ARE DRAWN (12/14/26)

Lane MEMORY ONE (session_01GKDyuv6Y1b1y4z3E4UDR6k). Ask rows 1170 and 1176.
Paolo 12/14 on his iPhone: 'Anyway when i use the formation that people like showed up invisible bro was mad strange bro'.
Paolo 12/14 on his laptop (ask 1176): 'look at this invisible guy after the formation template man cmon!!!'.

## 1. THE CAUSE, FOUND AND REPRODUCED (it was not memory)

The coordinator's brief said: not reproduced off his phone; a twelve-man fight decodes about 436 MB of people sheets; an iPhone short of
memory drops pictures. 1176 then showed the same thing on his LAPTOP, which has memory to spare. Reproduced on the first try once the
fight was opened the way he plays it: on a SAVED LINE.

- A fight opens on the line he used last (engine/bohemia_formations.js `picked`; FIGHT `lineAsked`). squadOf stands that line's men and
  `campRest` takes everyone else OUT of `FIGHT.S.units` (to `S.camp`).
- The fight's start loads the body sheets (and gun sheets) of `FIGHT.S.units` only (bakeBoard: `men.push('fight_rig/' + L.file)`).
- `lineUse('everyone')`, `fromCamp(u)` (a face dragged in from CAMP) and another saved line all put men back into `FIGHT.S.units`, and
  nothing ever asked for their sheets. `blitManNow` did `const raw = sheetOf(v); if (!raw) return;`: the man is drawn as nothing, his
  face chip (rule 605) floats over an empty tile, for the whole fight. `rigLater` (the late loader) was only ever called for guns.
- MEASURED (his late save, day 52, twelve men, a road fight off the town, 390 x 844): a saved line of the main man alone, then EVERYONE:
  11 of 12 standing men with no sheet (DESI, RAUL, THE ROAD KNIGHT, THE BLADE, THE GUN FOR HIRE, OLD SARGE, WILD ONE, THE PIT, THE HUNTER,
  THE BUTCHER, THE MASON). Picture: records/target/memory_one/men_from_camp_phone_portrait_planted.webp (the old way), face chips and no
  bodies; records/target/memory_one/men_from_camp_phone_portrait.webp (fixed), every body under its chip.
- The coordinator's own check opened the fight on EVERYONE, so every man was loaded at the start; + NEW then EVERYONE only re-stood men
  already loaded. That is why it never showed.
- SEEN ONE (ask 1176) was opened on 'a man under a roof or a deck'; the laptop shot is this bug (a chip with no body), not a draw order.
  The note is in ask row 1176 so SEEN ONE can measure before it changes the draw order.

## 2. THE FIX (slices/BOHEMIA_FIGHT.html __THE_MEN_FROM_CAMP_ARE_DRAWN__)

- `blitManNow`: a man with no sheet asks for it (`rigLater`), the frame he is first drawn.
- `draw`: when the standing men change (units, line, camp), `standingSheets()` asks every standing man's body sheet and his gun's at
  once, the men off the glass too, so a man the camera glides onto is already in.
- `rigLater`: a sheet that failed to come is asked again after 1.5 s (it was asked once, ever).
- Until his sheet lands he waits invisible and appears as himself (standing screen law 15); on this box that is one or two frames.
- `window.__CAMP_SHEETS_OLD`: the old way, for the gate's plant only.

## 3. THE GATE: THE MEN FROM CAMP ARE DRAWN (gates/the_men_from_camp_are_drawn_gate.js)

On the demo, his late save, a road fight opened on a saved line of one. M1 the line stands one, eleven at camp; M2 EVERYONE: every standing
man has his sheet and the fight's own sheetOf answered for him on a drawn frame; M3 a man to camp and back, a new line of two, the same;
M4 the real picture: the glass with his men against the same glass without them (39,726 px, 3,311 a man); A1 no throw; P1 PLANTED
(`__CAMP_SHEETS_OLD`): 11 of 12 with no sheet, 305 px a man, RED. 6/0 upright (390 x 844); sideways and 1920 x 1080 in the handoff.

## 4. THE MEMORY HALF (measured first, the work continues)

tools/bohemia_memory_one_the_fight_people.js (records/target/memory_one/fight_people_phone_portrait.json): his late save, twelve men
against the road's band (23 on the board), 60 s on AUTO, every decoded picture counted in every frame:

| where | canvases | pictures (img) | bitmaps | |
|---|---|---|---|---|
| the map before the fight | 116.9 MB | 58.9 MB | 282 MB | its own people and ground, 'TWO FIGHTS AND TEN TOWNS' |
| the map under the fight | 71.7 MB | 59.8 MB | 14.9 MB | it lets its big pictures go when the fight comes |
| the fight (peak, 30 s of AUTO) | 71.2 MB | 5.4 MB | 334.9 MB | 406 MB of pictures in the fight's frame |

The fight's bitmaps after 60 s: rig_idles 95 MB, rig_hold 80 MB, fight_rig (the packed body atlases) 70 MB, rig_melee 32 MB, the ground
11 MB. Its canvases: the ring 3200 x 1979 (24 MB), the baked board 3200 x 1696 (21 MB), the glass 1170 x 2532 (11 MB), each man's kept
picture (about 0.3 MB).

THE CELLS ACTUALLY DRAWN in those 60 s, read off every draw of a sheet (the fight's sheetDraw): rig_hold held 83.8 MB, drew from 5.5 MB of
cells; rig_idles 62.3 / 3.2; fight_rig 60.8 / 5.5; rig_melee 31.9 / 3.1. About 240 MB held for 17 MB drawn: each sheet carries eight
facings of every move, and a man in a fight uses two or three facings and a few moves. The sheets are already at the fight's own pixel size
(the ruler: 98 px a 1.72 m man, the 112 box; on his 3x phone each art pixel is drawn about 3 device pixels wide), so making them smaller
would make him blur or go chunky: the saving is in holding only the cells he draws, never in fewer pixels a cell.

The coordinator's 436 MB was the sheets counted whole (3600 x 1288); the fight already holds them as packed atlases (RUN 10/25), cut to
the dead's cells (COMBAT SIX 11/27) and lets them all go when it ends (__fightLetGo). What is left is the 240 MB of hold, idle, melee and
body cells held for 17 MB drawn: the next build of this lane.
