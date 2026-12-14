# SEEN ONE: EVERY MAN IS SEEN (12/14/26)

Ask rows 1170 and 1176. Lane SEEN ONE (opened by the coordinator 12/14; this session's link is in the commit).
BUILD 12/14g - EVERY MAN IS SEEN. Gate EVERY MAN IS SEEN (gates/every_man_is_seen_gate.js, in the suite after THE MEN FROM CAMP ARE DRAWN).

## s1 What he said

- Row 1170, his iPhone: 'Anyway when i use the formation that people like showed up invisible bro was mad strange bro'
- Row 1176, his laptop, a picture of two of his men's face chips side by side on a freeway board, the right one over his body, the left one
  over nothing: 'look at this invisible guy after the formation template man cmon!!!'

The coordinator's brief named two suspects: a man stood by a saved line on a tile the board draws something over (the freeway's deck, a wall,
one of FIGHT SCREEN SEVENTEEN's ten ceilings), or on a tile off his side's zone.

## s2 The cause, measured (and who fixed what)

Reproduced from his late save (tools/bohemia_coordinator_late_save_eyes.js's seed; this lane's copy drives the demo), 1920 x 1080, a road fight
on THE UNDERPASS: a saved line of the main man alone picked before the fight, then EVERYONE tapped. Eleven face chips stood on the board over
nothing, for good (waited 5 s: never). Every one of the eleven had no body sheet in the fight's pictures (UI.imgs), none had been asked for.

THE CAUSE: a fight opens on the line he used last. squadOf / campRest send the men that line does not stand to camp, out of FIGHT.S.units,
BEFORE bakeBoard builds its list of people sheets from FIGHT.S.units. So the camp's men were never loaded. Bringing them in (another line,
EVERYONE, a face from CAMP) stood them on the board; sheetOf found no sheet and returned nothing, and nothing ever asked for it. The face chip
is drawn from code (rule 605's pixel face), not from a sheet, so it floated alone: exactly his picture.

It was not a roof, a deck or a wall (s4 measures every board), and it was not the phone's memory (a laptop has memory to spare).

MEMORY ONE found and fixed the same cause in the same hour (BUILD 12/14d - THE MEN FROM CAMP ARE DRAWN, f8518d39e: a man drawn with no sheet
asks for it, a change of the standing men asks for all their sheets at once, a failed sheet is asked again). This lane had built the same
cure a second way (the camp's sheets loaded before turn one and let go at the bell); that version was dropped unshipped when 12/14d landed,
because MEMORY ONE owns the people sheets' memory and its way loads nothing a fight does not stand. What this lane ships is what 12/14d left:

## s3 What this lane built

1. THE FACE WAITS WITH ITS BODY (slices/BOHEMIA_FIGHT.html drawMan, __EVERY_MAN_IS_SEEN__). With 12/14d a missing sheet is asked for, but
   until it lands his face chip still floated alone over the board. Measured on the bare fight at 1920 x 1080 with the face's old rule
   (window.__SEEN_PLANT): THE ONE, then EVERYONE: 104 faces drawn over no body in 175 frames. Now a man's face (and the outclass mark over an
   enemy) is drawn only while his body's sheet is in: he waits, face and all, and appears once, as himself (his standing screen law 15, 'it
   waits, invisible, and appears once, as itself'). Measured after: 0 faces over no body in 219 frames upright (156 man-frames waited) and 212
   frames sideways (165 waited); all 12 drawn by the end.
2. THE GATE MEASURES A MAN ON THE GLASS, not in the data: the fight's own canvas is read with him drawn and again with only his body left out
   (window.__SEEN_HIDE, a gate's hook), three pairs; the pixels that change all three times are his body as the glass shows it, after every
   roof, deck, wall, car, ceiling and man in front of him. Seen = at least 3 percent of his box (healthy men read 4.3 to 33.7 percent; a man
   with no body reads 0). His face must be drawn the same frame, centred over him. A man off the glass is counted, not failed (the camera's
   business). The first measure (one pair, noise subtracted) flaked 8 of 80 when something crossed a man's box between frames (the drag
   hint); three pairs: 84 of 84, three runs in a row.
3. Planted reds: P (MEMORY ONE's __CAMP_SHEETS_OLD with __SEEN_PLANT: the fight as it was) 11 of 12 men not on the glass, his picture;
   C (__SEEN_PLANT alone) the floating face caught, 104 frames.

## s4 Roofs, decks, walls and ceilings: measured, none hides a man

Every saved line on eleven boards on his laptop (1920 x 1080) and three on his phone upright (390 x 844): the fight opens on THE ONE (the main
man alone); THE THREE; THE SPREAD (eight men placed from seven rows above to seven below the middle, so the fight must find each one ground);
EVERYONE; THE ONE again with two men in from CAMP; plus the crew screen's formation with empty front slots (opts.formation), and a fight
opened on THE THREE with EVERYONE tapped.

Boards: the freeway's four (THE DECK, THE UNDERPASS, THE OVERPASS, THE INTERCHANGE: his picture was a freeway), THE PARKING GARAGE, THE FLOOD
TUNNELS, THE CASINO FLOOR, THE HOSPITAL, THE DISTRIBUTION WAREHOUSE, THE MALL (FIGHT SCREEN SEVENTEEN's ceilings), a suburb street.

Result: every man on the glass under his face, every step, both glasses. The thinnest a man ever read was 4.3 percent of his box (a man in the
second row half behind the man in front of him, as any line). The insides' ceilings are drawn at 10 percent (CEILING_MOST 0.14 caps them):
they never hide anyone. deployCrew already refuses a roof, a wall or a tile off the fight's one piece of ground (free(): passable, no man,
level 0, meets), and the gate now holds that on the glass: a board that ever stands a man where he cannot be seen turns it red.

FOUND, NOT MINE (for FIGHT SCREEN / WIDE ONE, named not fixed): the bare fight page held sideways (844 x 390, no shell around it) squeezes the
board under its old bottom bar to zoom 0.13, where a man's face chip (rule 605's size) covers the body of the man standing in the row behind
him: 7 of 12 read under 3 percent there. His game does not lay the fight out that way (through the demo, his late save sideways: all 12 bodies
plain, picture below), so the gate runs only leg C sideways on the bare page. If he ever pinches a dense line that far out in the real game,
the faces would cover the men behind them the same way.

## s5 The three glasses, through the demo, from his late save

THE UNDERPASS, a saved line of the main man alone, then EVERYONE (tools: the late save's seed, this lane's driver copy):
- laptop 1920 x 1080: before 11 of 13 standing men with no sheet (2 had one: YOU and his look's twin); after 13 of 13 drawn.
- phone upright 390 x 844 and sideways 844 x 390: after, every man drawn under his face.
Pictures: records/target/seen_one/SEEN_ONE_LATE_SAVE_BEFORE_LAPTOP.jpg (his picture, eleven faces over nothing),
SEEN_ONE_LATE_SAVE_AFTER_LAPTOP.jpg, SEEN_ONE_LATE_SAVE_AFTER_PHONE.jpg, SEEN_ONE_LATE_SAVE_AFTER_PHONE_SIDEWAYS.jpg.

## s6 Lines

- [bb the overhead bar] Battle Brothers draws a brother's overhead bars as part of his sprite on the tactical map: there is never a bar
  without a man under it, and a brother off the field has no bar. Ours now does the same: no face without his body.
- [analog horror] A face hanging over an empty tile read as a glitch the game did not mean. The man now arrives whole, like a frame of tape
  that lands all at once; when we want an empty face on the board it will be on purpose.
- No VOTE card (rule 580: a fix, not his look or sound choice).
- Pre-push pass: see the commit.
