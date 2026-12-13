# FIGHT SCREEN SEVENTEEN: THE FIGHT HAS ONE LOOK (12/13/26)

The coordinator's routed list (ask row 1121), from HUNT ONE (#4, #18), ASSETS ONE (s3, s4) and SWEEP ONE (#3).
VAMILY rules 605(i)(k), 634(d), 588(a), 451(a); his standing screen laws 7, 8, 9, 15 and 16.

PAOLO 12/12: "Remove all the numbers and wavering bullshit ui text that's flooding the whole battle" (605(i)(k)).
PAOLO 12/13: "What's up with these old ass ugly assets... like when we first started off with the 3D shit" (634(d), screen law 15);
"so many things that need to be connected a lot better."

## 1. HOW IT WAS PLAYED

The demo (slices/BOHEMIA_DEMO.html) served on this box by tools/bohemia_drive_the_demo.js, a Playwright phone with real touch taps, upright
390 x 844 and sideways 844 x 390. BEFORE was played on main's own files (BOHEMIA_SERVE_OVERLAY: a folder of main 03e643f12's copies of every
file this lane changed), AFTER on this build's. Three fights start to finish:
- THE POT's boss fight, upright and sideways, from his sign to his card to his fight on AUTO to his fall and LEAVE
  (tools/bohemia_bosses_the_whole_ladder_11_26_26.js, LADDER_SHOTS=1): records/target/fight_screen_seventeen/before_pot_u|s, after_pot_u|s.
- The first road fight off the first town on AUTO, upright and sideways, every word that stood on the fight's glass recorded every 300 ms:
  records/target/fight_screen_seventeen/play_before (road_u_*, road_s_*, *_words.json).
- The opening of the same road fight measured on the glass (tile, row, man, the frame's room): before and after.

## 2. WHAT WAS FOUND, RANKED

| # | What | Where (tab) | Before | After |
|---|------|-------------|--------|-------|
| 1 | The boss's name on the board (HUNT ONE #18): "THE POT" in red with a second blood bar drawn OVER his face badge the whole fight; a lower third with his name and title at his entrance; his tip "KILL HIM FIRST: HIS COOKS BREAK" stamped mid-board at half; "THE POT" struck through with DOWN and a STOP word at his fall | RUN, every boss fight | 4 kinds of words on the board | none; the tape's tear as he comes on and at half, the tape stopping (colour drains) as he falls, their sounds |
| 2 | The fight's tiles at the opening zoom (HUNT ONE #4) | RUN, every fight, upright | while he sets his line a house tile 37.5 x 26.5 points, the man 49 (his floor), the glass's right side and lower third empty; in the fight a near miss on a 26 point row previews the wrong house | while he sets his line 43.9 x 31 points (+37% area), the man 55.9, every man framed; at the bell the fight's calm frame as before (the room is what holds the camera still); in the fight a second tap within a finger (22 points) of the previewed house walks it; sideways unchanged (66.4 x 46.9, the room kept) |
| 3 | The ten insides whose ceiling was drawn in code (ASSETS ONE s3) | RUN, a fight inside a building | justice center, mini grand prix, natural history museum, radio station, rail shops, animal shelter, speedway, storage, TV station, water plant: 'have' false, a code-drawn stand-in every time | each its own picture through the rig, 'have' true |
| 4 | The ceiling's loading race (ASSETS ONE s4) | RUN, a fight inside a building | a pictured ceiling whose picture was not in memory the frame its sheet was made wore the drawn kind for the whole fight | the sheet waits: nothing drawn until the picture is in, the picture asked again if missing; the drawn kinds deleted |
| 5 | "They are breaking. SPARE THEM, or RUN THEM DOWN." on the board, about 5 s (found playing the road fight sideways and at THE POT's fall) | RUN, every fight where they break | a line on the board while a man of his already says it with his face and the phone's buttons ask it | off the board while the phone is up; with it every line the fight ANNOUNCES (a man breaking or running, disarmed, netted, shoved, held, loaded, the mechanic down, the rout, the retreat words, the round ended, the flood's warning) |
| 6 | "THE TWO: 2 go. FIGHT when ready." / "Your line, before the fight." on the opening board (the brief's item 3) | RUN, every fight's opening | already moved into the phone by SWEEP ONE (BUILD 12/13g) | checked on the demo both ways: no line on the opening board (gate L1) |

## 3. CHECKED AND NOT A DEFECT

- The speaking cards (#call, #why: a face, a name, a line) are a mouth with a portrait (the 9/20 law): kept.
- "LOADING THE GROUND" (the fight page's own load word) is never on the glass in the game: sampled every 200 ms from ENGAGE for 20 s, the
  fight frame comes on top only after its ground is in (0 of 64 samples on top while the word showed).
- His card BEFORE the fight (the map's ENGAGE card) says his name, his title, KILL HIM FIRST and what he holds: taking his name off the
  board loses nothing (before_pot_u/01_c_his_card.jpg).
- The convention hall, the stadium, the terminal, the data hall and the warehouse (named in ASSETS ONE s3 and the brief) have had COOK FIVE's
  and COOK SIX's pictures since 11/17 to 11/20 ('have' true, the file in the folder): MEASURED FIRST (rule 12), the ten that truly had none
  are item 3.

## 4. THE FIXES

### 4a. NO NAME ON THE BOARD (slices/bohemia_boss_entrance.js __NO_NAME_ON_THE_BOARD__)
The boss module draws only pictures over the fight: the tracking tear at his entrance (two beats) and at half, the tape stop at his fall,
the set's sound and the tape's pull. No card, no name or bar over his head (rule 605(c): nothing floats over a man but his face), no tip
stamp, no struck name, no STOP word. It still records his name, title and tip (BE.last) for every checker. window.__BOSS_WORDS_ON_BOARD =
true is the old words (a before picture, a gate's plant). THE BOSS ARRIVES gate's P1 re-aimed to the newer rule (no plate, no card).

### 4b. A TILE READS AS A HOUSE (slices/BOHEMIA_FIGHT.html fitBoth __A_TILE_READS_AS_A_HOUSE__, tapAt forgiveTap __THE_SECOND_TAP_FORGIVES__)
The fight's frame holds every man and two tiles of ground behind their line (rule 515(e), his 12/5 "you don't give a lot of back room to
behind the enemy's lines"). Upright the phone is 390 points wide and the two lines with that room need about 10.5 tiles, so a tile opened at
37.5 points (the lines opened seven tiles apart in the first road fight).
FIRST TRY, MEASURED AND CHANGED: the room gave way in the fight too, to a 44 point floor. THE FIGHT CAMERA HOLDS STILL (21 men, upright) then
counted FIVE glides in six rounds (its limit four; main two): framed tighter, the camera had to move out at round 2 to about main's frame
anyway, then pan. The room behind them is what lets the camera hold still (rule 588(a), his 'the camera be moving way too much'); a 40 point
floor did the same (five). So:
- WHILE HE SETS HIS LINE (the opening, where he drags and taps his men onto houses) the ground behind them gives way first, half a tile at a
  time, until a house tile is the phone's finger: ours.the_camera_on_the_fight.open_tile_min_px, 44 (the smallest target a thumb hits,
  Apple's 44 points; TUNING's table, tuned false). Every man stays framed whatever it costs. Upright: 43.9 x 31 points, the man 55.9.
  Sideways the room fits the floor and is all kept (66.4 x 46.9).
- AT THE BELL the frame takes its whole room back in the bell's own two-beat glide (fightNow, as it always did): the fight's frame is main's,
  and the camera gate is green again (22 passed, two glides upright).
- IN THE FIGHT his walk's second tap FORGIVES: with a walk previewed, a tap within half of open_tile_min_px (22 points) of that house's
  middle walks it, whichever row the finger landed on; the next row's middle (a whole 26 point row away) previews that house as before; a
  tap on a man is a man. That is HUNT ONE #4's own complaint ('a near miss on a 25 px row previews the wrong house').
window.__CAM_FULL_ROOM (the old opening) and window.__TAP_STRICT (the old tap) are a gate's plants, never set by the game.

### 4c. THE TEN CEILINGS (tools/bohemia_fight_screen_seventeen_the_ten_ceilings_12_13_26.py)
The same pipeline and spec COOK FIVE used for the casino, the garage and the tunnels: one bay seen from below at the fight's camera, five
bays by five repeating edge to edge, through the master rig (bpy 4.2), cut to 645 x 455, the data file's ceiling entry 'have' true and
'tile' [10, 10] (KIT.mark_ceiling, the one agreed edit). Each is an earlier ceiling CALLED (REUSE-FIRST) with what that building hangs
over its floor; the analog horror at the source:
- justice: the police station's dropped grid; two camera domes in every bay, a blank courtroom placard, one hanging by one rod.
- minigp: the aquarium's black deck; a dead neon racing stripe in every bay (one still glows over a track nobody races), checker bunting.
- natmuseum: the courthouse's coffered plaster, a track of dead spots; in three bays the cables a skeleton hung from, nothing on them.
- radio: the campus's acoustic tile; a ladder tray of coax across every bay, an ON AIR lamp, one still lit.
- railshop: the truck stop's steel roof; the crane's runway beams, a sooted smoke jack over every pit, one hoist's hook hanging low.
- shelter: the steel roof; a big fan in every bay (one blade gone), a dead strip light, a leash tied to the sprinkler main, empty.
- speedway: the steel roof; an exhaust hose reel in every bay, its hose looping down, faded checker bunting.
- storage: the steel roof, and under it the units' wire mesh tops with the corridors between; a bedroll and a bag up on the mesh.
- tvstation: the aquarium's black deck and the lighting grid's pipes, the fresnels dead but one, over an empty set.
- watertreat: the steel roof, the pump hall's crane runway, two process mains with flanges and valve wheels, the stains of their sweat.
Each passes THE INSIDES WEAR FINISHED ART's ceiling legs (C1 to C5: five bays by five, bays meet, 60 steps of tone or more, a tenth of it
lines, under 80,000 bytes, no purple); the list there now holds all 43. The ten insides' PIECES are still COOK's list (ROUTED, s6).

### 4d. THE CEILING WAITS FOR ITS PICTURE (slices/BOHEMIA_FIGHT.html ceilingSheet, __THE_CEILING_WAITS_FOR_ITS_PICTURE__)
The twelve code-drawn kinds (deck, coffer, vault, truss, dome, span, tray, joist, crane, grid, screen, sky) are deleted. ceilingSheet makes a
sheet only from the picture; until it is in, no ceiling is drawn and ceilLater asks for it (fetched and decoded off the main thread, the
bake's own way); the sheet is made the frame it lands. A data file with no picture draws no ceiling, never a stand-in.

### 4e. THE FIGHT ANNOUNCES NOTHING ON THE BOARD (slices/BOHEMIA_FIGHT.html announce(), __THE_FIGHT_ANNOUNCES_NOTHING_ON_THE_BOARD__)
What the fight announces goes through announce(): with the phone up in the game it is never drawn on the board (#say.onphone, SWEEP ONE's
class) and stays in #say and the fight's log for every checker; the men's faces, their calls and the phone carry it. COMBAT's bench (no
phone) shows it as before; window.__LINE_ON_GLASS = true is the old strip.
FOUND ON THE WAY: the bar's own refresh (hud) re-read the phone's rule every frame and put the line back on the board the frame after;
an announced line now stays the phone's until the next line replaces it (UI.sayAnnounced). AFTER, the same sideways road fight played start
to finish: no word on the board but the speaking cards with a face (play_after/road_s_words.json).

## 5. THE GATE

gates/the_fight_has_one_look_gate.js (THE FIGHT HAS ONE LOOK), 19 passed, 0 failed on this tree: C1 every inside has its ceiling picture (43 of 43); C2 the drawn stand-in
gone; C3 the ceiling waits for its picture (the real page, the radio station: picture pulled and its file held, 0 frames drawn, then the
picture itself); N1 no name on the board (a boss staged through entrance, moment and fall: 0 words, the tape entrance>moment>fall); Z1 a
tile reads as a house upright while he sets his line (43.9 points, every man framed); Z2 sideways keeps its room; Z3 the bell takes the room
back; T1 the second tap forgives; L1 no line on the opening board both ways; A1 the rout off the board with the phone up, a tap's answer still
read. Planted: main's page (03e643f12) stands the drawn kind in 26 of 27 frames
(C3 red); __BOSS_WORDS_ON_BOARD (N1 red: THE POT, REC, his title, his tip); __CAM_FULL_ROOM (Z1 red: 35.7 points); __LINE_ON_GLASS (A1 red); __TAP_STRICT (T1 red).
THE FIGHT CAMERA HOLDS STILL stays green on this tree (22 passed; upright two glides, main's own).

## 5b. THE OTHER GATES ON THIS TREE

THE FIGHT CAMERA HOLDS STILL 22/0 (upright two glides, main's own); THE CAMERA ON THE MAIN FIGHT 6/0 (2.71 tiles behind them on the
phone); THE FACE, AND NO WORDS ON THE BOARD 16/0; AN INSIDE SHOWS ITS CEILING 6/0; THE INSIDES WEAR FINISHED ART 231/0 (43 ceilings);
THE BOSS ARRIVES re-aimed (P1) and read off the after walks (card false, plate null; the tape entrance>moment>fall on the staged leg), not
re-run whole (ten minutes a boss). Both after walks lost THE POT on AUTO (both before walks won): nothing in this build touches a rule of the
fight (the camera, the words, the ceiling, the taps), so the dice; the checker ended each as won.

## 6. ROUTED (seen while playing; not inside the fight, or another lane's running work)

- The phone's lane (UI SEVENTEEN / PHONE): what answers his own tap in a fight (the walk's preview "Tap again to walk 3 tiles", a refusal
  "No way there.", RELOAD, a skill's "tap a man of theirs") still reads on the board's strip (#say) during his hand turn. With the phone on
  the glass it belongs on the phone's fight page, as SWEEP ONE put the line-up's words on .lusay; the fight already keeps every word in #say
  for it to read (the line-up's way: bohemia_phone.js reads #say when it carries .onphone).
- COOK (COOK FIVE / NINE's NEXT): the ten insides' PIECES (justice, minigp, natmuseum, radio, railshop, shelter, speedway, storage,
  tvstation, watertreat) are still the fight's stand-in rig models; their ceilings are done here.
- COMBAT: in the first road fight the lines opened seven tiles apart (his column 4, theirs 11; measured both ways) where the table's
  start is five (start_cols [7, 12], Battle Brothers' 'at least 5'; a 'wide' start adds ours.place_boards.wide_extra 2, and the cut's
  roomAt and sidesMeet move them); closer lines would let an upright tile pass 44 with the room behind them kept.
- CITY ONE (HUNT ONE #17, still on main): THE KITCHEN's label and THE POT's plate on the map at his place (before_pot_u/01_d_fight_open.jpg).

[bb Battle Brothers names a champion on its hover card, never over the board; its fight opens on a frame the eye reads, and our phone's
frame gives the ground behind them while you set the line, and keeps it once the fight is on]
[analog horror: the boss comes on as the tape tears and goes off as the tape stops; the ceilings over the fights keep what was left there:
the empty cables of a skeleton that was taken down, one ON AIR lamp still lit, one light still on over an empty set]
